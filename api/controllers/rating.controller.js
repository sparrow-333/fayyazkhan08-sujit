import mongoose from 'mongoose';
import Rating from '../models/Rating.model.js';
import Listing from '../models/listing.model.js';
import { errorHandler } from '../utils/error.js';

/** Recompute avg + count on the parent listing */
async function syncListingRating(listingId) {
  const [agg] = await Rating.aggregate([
    { $match: { listingId: new mongoose.Types.ObjectId(listingId) } },
    { $group: { _id: null, avg: { $avg: '$rating' }, count: { $sum: 1 } } },
  ]);
  const avg   = agg ? +agg.avg.toFixed(1) : 0;
  const count = agg ? agg.count : 0;
  await Listing.findByIdAndUpdate(listingId, { avgRating: avg, ratingCount: count });
}

/** POST /api/rating/:listingId  — create or overwrite the caller's review */
export const upsertRating = async (req, res, next) => {
  try {
    const { rating, comment, cleanliness, location, valueForMoney } = req.body;

    if (!rating || !comment)
      return next(errorHandler(400, 'Rating (1–5) and comment are required'));

    if (comment.length < 10)
      return next(errorHandler(400, 'Comment must be at least 10 characters'));

    const listing = await Listing.findById(req.params.listingId).select('_id');
    if (!listing) return next(errorHandler(404, 'Listing not found'));

    const doc = await Rating.findOneAndUpdate(
      { listingId: req.params.listingId, userId: req.user.id },
      {
        $set: {
          username: req.user.username,
          avatar:   req.user.avatar || '',
          rating:   Number(rating),
          comment,
          cleanliness:   cleanliness   ? Number(cleanliness)   : null,
          location:      location      ? Number(location)      : null,
          valueForMoney: valueForMoney ? Number(valueForMoney) : null,
        },
      },
      { upsert: true, new: true, setDefaultsOnInsert: true, runValidators: true }
    );

    await syncListingRating(req.params.listingId);
    res.status(200).json(doc);
  } catch (err) { next(err); }
};

/** GET /api/rating/:listingId */
export const getRatings = async (req, res, next) => {
  try {
    const ratings = await Rating
      .find({ listingId: req.params.listingId })
      .sort({ createdAt: -1 })
      .limit(30);

    const count = ratings.length;
    const avg   = count
      ? +(ratings.reduce((s, r) => s + r.rating, 0) / count).toFixed(1)
      : 0;

    // Sub-score averages (only from reviews that have the field)
    const sub = (field) => {
      const filled = ratings.filter(r => r[field]);
      return filled.length
        ? +(filled.reduce((s, r) => s + r[field], 0) / filled.length).toFixed(1)
        : null;
    };

    res.status(200).json({
      ratings,
      average: avg,
      count,
      cleanliness:   sub('cleanliness'),
      location:      sub('location'),
      valueForMoney: sub('valueForMoney'),
    });
  } catch (err) { next(err); }
};

/** DELETE /api/rating/:listingId  — caller can only delete their own review */
export const deleteRating = async (req, res, next) => {
  try {
    const deleted = await Rating.findOneAndDelete({
      listingId: req.params.listingId,
      userId:    req.user.id,
    });
    if (!deleted) return next(errorHandler(404, 'Review not found'));
    await syncListingRating(req.params.listingId);
    res.status(200).json({ message: 'Review deleted' });
  } catch (err) { next(err); }
};

/** DELETE /api/rating/admin/:id  — admin can delete any review */
export const adminDeleteRating = async (req, res, next) => {
  try {
    const deleted = await Rating.findByIdAndDelete(req.params.id);
    if (!deleted) return next(errorHandler(404, 'Review not found'));
    await syncListingRating(deleted.listingId.toString());
    res.status(200).json({ message: 'Review removed by admin' });
  } catch (err) { next(err); }
};