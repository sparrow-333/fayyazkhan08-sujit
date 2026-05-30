import mongoose from 'mongoose';

const ratingSchema = new mongoose.Schema(
  {
    listingId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Listing',
      required: true,
      index: true,
    },
    userId:   { type: String, required: true },
    username: { type: String, required: true },
    avatar:   { type: String, default: '' },

    // Overall + sub-scores (1–5)
    rating:        { type: Number, required: true, min: 1, max: 5 },
    cleanliness:   { type: Number, min: 1, max: 5, default: null },
    location:      { type: Number, min: 1, max: 5, default: null },
    valueForMoney: { type: Number, min: 1, max: 5, default: null },

    comment: { type: String, required: true, minlength: 10, maxlength: 600 },
  },
  { timestamps: true }
);

// One review per user per listing
ratingSchema.index({ listingId: 1, userId: 1 }, { unique: true });

const Rating = mongoose.model('Rating', ratingSchema);
export default Rating;