import { errorHandler } from '../utils/error.js';

const ANTHROPIC_API = 'https://api.anthropic.com/v1/messages';

/** POST /api/chat  — property-aware chatbot */
export const chat = async (req, res, next) => {
  try {
    const { messages, propertyContext } = req.body;

    if (!Array.isArray(messages) || messages.length === 0)
      return next(errorHandler(400, 'messages array is required'));

    if (!process.env.ANTHROPIC_API_KEY)
      return next(errorHandler(500, 'Chat service not configured'));

    const systemPrompt = propertyContext
      ? `You are a helpful real-estate assistant for NestFinder, a property platform for Kumbh Mela pilgrims in Prayagraj.
The user is currently viewing this property:
---
Name: ${propertyContext.name || 'N/A'}
Address: ${propertyContext.address || 'N/A'}
Type: ${propertyContext.type || 'N/A'} | Sub-type: ${propertyContext.subType || 'N/A'}
Price: ₹${propertyContext.regularPrice || 0}${propertyContext.type === 'rent' ? '/month' : ''}
Bedrooms: ${propertyContext.bedrooms || 'N/A'} | Bathrooms: ${propertyContext.bathrooms || 'N/A'}
Near Ganga: ${propertyContext.nearGanga ? 'Yes' : 'No'} | Near Temple: ${propertyContext.nearTemple ? 'Yes' : 'No'}
Availability: ${propertyContext.availabilityStatus || 'N/A'}
Registration#: ${propertyContext.registrationNumber || 'Not provided'}
Authority Verified: ${propertyContext.authorityVerified ? 'Yes' : 'No'}
---
Answer questions about this property helpfully. For booking or contact, direct the user to the Contact Host button on the page. Keep responses concise (under 150 words). Respond in the same language the user writes in.`
      : `You are a helpful real-estate assistant for NestFinder — a property platform serving Kumbh Mela pilgrims in Prayagraj. Help users find properties, understand pricing, and navigate the platform. Keep answers concise.`;

    const anthropicRes = await fetch(ANTHROPIC_API, {
      method: 'POST',
      headers: {
        'Content-Type':      'application/json',
        'x-api-key':         process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model:      'claude-haiku-4-5-20251001',
        max_tokens: 400,
        system:     systemPrompt,
        messages:   messages.slice(-10), // keep last 10 turns for context window
      }),
    });

    if (!anthropicRes.ok) {
      const err = await anthropicRes.text();
      console.error('Anthropic error:', err);
      return next(errorHandler(502, 'Chat service unavailable'));
    }

    const data = await anthropicRes.json();
    const reply = data.content?.find(b => b.type === 'text')?.text || '';
    res.status(200).json({ reply });
  } catch (err) { next(err); }
};