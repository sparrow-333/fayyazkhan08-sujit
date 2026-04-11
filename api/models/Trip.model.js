import mongoose from 'mongoose';

const tripSchema = new mongoose.Schema(
  {
    userRef:     { type: String, required: true },
    listingRef:  { type: mongoose.Schema.Types.ObjectId, ref: 'Listing', required: true },
    checkIn:     { type: Date, required: true },
    checkOut:    { type: Date, required: true },
    guests:      { type: Number, default: 1, min: 1 },
    totalPrice:  { type: Number, required: true },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'active', 'completed', 'cancelled'],
      default: 'pending',
    },
    // Pilgrim-specific
    pilgrimGroupType: {
      type: String,
      enum: ['family', 'solo', 'group', 'mixed'],
      default: 'solo',
    },
    notes:         { type: String, default: '' },
    // Offline snapshot of listing for offline access
    offlineSnapshot: { type: Object, default: null },
  },
  { timestamps: true }
);

tripSchema.index({ userRef: 1, status: 1 });
tripSchema.index({ listingRef: 1 });

const Trip = mongoose.model('Trip', tripSchema);
export default Trip;