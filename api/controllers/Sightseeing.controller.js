import Sightseeing from '../models/Sightseeing.model.js';
import { errorHandler } from '../utils/error.js';

// Haversine — returns distance in km
function haversine(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export const createSightseeing = async (req, res, next) => {
  try {
    const place = await Sightseeing.create({ ...req.body, addedBy: req.user.id });
    res.status(201).json(place);
  } catch (err) { next(err); }
};

export const getNearbySightseeing = async (req, res, next) => {
  try {
    const { lat, lng, radius = 10, category, limit = 20 } = req.query;

    if (!lat || !lng)
      return next(errorHandler(400, 'lat and lng query params are required'));

    const userLat = parseFloat(lat);
    const userLng = parseFloat(lng);
    const km      = parseFloat(radius);

    // Rough bounding box for DB pre-filter (1° ≈ 111 km)
    const delta = km / 111;
    const filter = {
      latitude:  { $gte: userLat - delta, $lte: userLat + delta },
      longitude: { $gte: userLng - delta, $lte: userLng + delta },
    };
    if (category && category !== 'all') filter.category = category;

    const places = await Sightseeing.find(filter).limit(parseInt(limit) * 3);

    // Exact Haversine filter + enrich with distance
    const enriched = places
      .map(p => ({ ...p.toObject(), distanceKm: haversine(userLat, userLng, p.latitude, p.longitude) }))
      .filter(p => p.distanceKm <= km)
      .sort((a, b) => a.distanceKm - b.distanceKm)
      .slice(0, parseInt(limit));

    res.status(200).json(enriched);
  } catch (err) { next(err); }
};

export const getSightseeing = async (req, res, next) => {
  try {
    const place = await Sightseeing.findById(req.params.id);
    if (!place) return next(errorHandler(404, 'Place not found'));
    await Sightseeing.findByIdAndUpdate(req.params.id, { $inc: { viewCount: 1 } });
    res.status(200).json(place);
  } catch (err) { next(err); }
};

export const updateSightseeing = async (req, res, next) => {
  try {
    const place = await Sightseeing.findById(req.params.id);
    if (!place) return next(errorHandler(404, 'Place not found'));
    if (place.addedBy !== req.user.id && req.user.role !== 'admin')
      return next(errorHandler(403, 'Not authorized'));
    const updated = await Sightseeing.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updated);
  } catch (err) { next(err); }
};

export const deleteSightseeing = async (req, res, next) => {
  try {
    const place = await Sightseeing.findById(req.params.id);
    if (!place) return next(errorHandler(404, 'Place not found'));
    if (place.addedBy !== req.user.id && req.user.role !== 'admin')
      return next(errorHandler(403, 'Not authorized'));
    await Sightseeing.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Deleted' });
  } catch (err) { next(err); }
};