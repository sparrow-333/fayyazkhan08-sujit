import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMessageSquare, FiX, FiSend, FiMinimize2 } from 'react-icons/fi';
import { FaRobot } from 'react-icons/fa';

/**
 * Floating AI chatbot.
 * Props:
 *   propertyContext {object} — optional listing object to give the bot context
 */
export default function Chatbot({ propertyContext = null }) {
  const [open, setOpen] = useState(false);
  const [minimized, setMin] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: propertyContext
        ? `Hi! I'm your NestFinder assistant 🏠 I can answer questions about **${propertyContext.name}**. Ask me anything!`
        : `Hi! I'm your NestFinder assistant 🏠 How can I help you find the perfect stay?`,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    if (open && !minimized) endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open, minimized]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg = { role: 'user', content: text };
    const history = [...messages, userMsg];
    setMessages(history);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: history.map(m => ({ role: m.role, content: m.content })),
          propertyContext,
        }),
      });

      const data = await res.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply || 'Sorry, I couldn\'t process that.' }]);
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, something went wrong. Please try again.' }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <>
      {/* Trigger button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          setOpen(true);
          setMin(false);
        }}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 text-white flex items-center justify-center shadow-2xl ${open ? 'hidden' : 'flex'}`}
        aria-label="Open chat"
      >
        <FiMessageSquare className="text-2xl" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white animate-pulse" />
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="fixed bottom-6 right-6 z-50 w-[340px] sm:w-[380px] bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden"
            style={{ maxHeight: minimized ? 56 : 520 }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white flex-shrink-0">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <FaRobot className="text-sm" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm leading-none">NestFinder AI</p>
                <p className="text-xs text-orange-100 mt-0.5 truncate">
                  {propertyContext ? propertyContext.name : 'Property Assistant'}
                </p>
              </div>
              <button
                onClick={() => setMin(m => !m)}
                className="w-7 h-7 rounded-full hover:bg-white/20 flex items-center justify-center transition"
                aria-label="Minimize"
              >
                <FiMinimize2 className="text-sm" />
              </button>
              <button
                onClick={() => setOpen(false)}
                className="w-7 h-7 rounded-full hover:bg-white/20 flex items-center justify-center transition"
                aria-label="Close"
              >
                <FiX className="text-sm" />
              </button>
            </div>

            {!minimized && (
              <>
                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50" style={{ minHeight: 0 }}>
                  {messages.map((m, i) => (
                    <div
                      key={i}
                      className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                          m.role === 'user'
                            ? 'bg-orange-500 text-white rounded-br-none'
                            : 'bg-white text-gray-800 shadow-sm border border-gray-100 rounded-bl-none'
                        }`}
                      >
                        {/* Render **bold** markdown */}
                        {m.content.split(/(\*\*[^*]+\*\*)/).map((part, pi) =>
                          part.startsWith('**') && part.endsWith('**')
                            ? <strong key={pi}>{part.slice(2, -2)}</strong>
                            : part
                        )}
                      </div>
                    </div>
                  ))}

                  {loading && (
                    <div className="flex justify-start">
                      <div className="bg-white shadow-sm border border-gray-100 px-4 py-2 rounded-2xl rounded-bl-none">
                        <div className="flex gap-1 items-center h-5">
                          <span className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                          <span className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: '120ms' }} />
                          <span className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: '240ms' }} />
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={endRef} />
                </div>

                {/* Suggested quick prompts (first message only) */}
                {messages.length === 1 && (
                  <div className="px-3 pb-2 flex flex-wrap gap-1.5 bg-gray-50 flex-shrink-0">
                    {(propertyContext
                      ? ['Is it near Ganga?', 'What\'s the price?', 'Is parking available?']
                      : ['Find budget stays', 'Near Ganga ghats', 'How to list my property?']
                    ).map(q => (
                      <button
                        key={q}
                        onClick={() => {
                          setInput(q);
                        }}
                        className="text-xs px-2.5 py-1 rounded-full bg-orange-50 text-orange-600 border border-orange-200 hover:bg-orange-100 transition"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                )}

                {/* Input */}
                <div className="flex items-end gap-2 px-3 py-3 border-t border-gray-100 bg-white flex-shrink-0">
                  <textarea
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={handleKey}
                    rows={1}
                    placeholder="Ask me anything…"
                    className="flex-1 resize-none rounded-xl border border-gray-200 px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-400 max-h-24 bg-gray-50"
                    style={{ lineHeight: '1.4' }}
                  />
                  <button
                    onClick={send}
                    disabled={!input.trim() || loading}
                    className="w-9 h-9 rounded-xl bg-orange-500 text-white flex items-center justify-center hover:bg-orange-600 transition disabled:opacity-40 flex-shrink-0"
                    aria-label="Send"
                  >
                    <FiSend className="text-sm" />
                  </button>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}