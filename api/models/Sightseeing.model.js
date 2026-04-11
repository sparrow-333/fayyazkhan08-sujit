import mongoose from 'mongoose';

const sightseeingSchema = new mongoose.Schema(
  {
    name:        { type: String, required: true, trim: true },
    description: { type: String, required: true },
    latitude:    { type: Number, required: true },
    longitude:   { type: Number, required: true },
    address:     { type: String, default: '' },
    category: {
      type: String,
      enum: ['temple', 'ghat', 'monument', 'market', 'nature', 'museum', 'other'],
      default: 'other',
    },
    imageUrls:   { type: [String], default: [] },
    videoUrls:   { type: [String], default: [] },
    addedBy:     { type: String, required: true },   // userRef
    isVerified:  { type: Boolean, default: false },
    entryFee:    { type: Number, default: 0 },
    openHours:   { type: String, default: '' },
    tags:        { type: [String], default: [] },
    viewCount:   { type: Number, default: 0 },
  },
  { timestamps: true }
);

sightseeingSchema.index({ latitude: 1, longitude: 1 });
sightseeingSchema.index({ category: 1 });

const Sightseeing = mongoose.model('Sightseeing', sightseeingSchema);
export default Sightseeing;