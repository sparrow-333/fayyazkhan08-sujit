// import mongoose from 'mongoose';

// const listingSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true },
//     description: { type: String, required: true },
//     address: { type: String, required: true },
//     regularPrice: { type: Number, required: true },
//     discountPrice: { type: Number, required: true },
//     bathrooms: { type: Number, required: true },
//     bedrooms: { type: Number, required: true },
//     furnished: { type: Boolean, required: true },
//     parking: { type: Boolean, required: true },
//     type: { type: String, required: true },
//     offer: { type: Boolean, required: true },
//     imageUrls: { type: Array, required: true },
//     userRef: { type: String, required: true },

//     // RITUAL-FRIENDLY FEATURES
//     nearGanga: { type: Boolean, default: false },
//     pureVegetarian: { type: Boolean, default: false },
//     nearTemple: { type: Boolean, default: false },
//     distanceFromGhat: { type: Number, default: null },

//     // DYNAMIC BUDGET OPTIMIZER
//     pricePerNight: { type: Number, default: null },
//     weeklyDiscount: { type: Number, default: 0 },
//     monthlyDiscount: { type: Number, default: 0 },
//     budgetCategory: { type: String, enum: ['budget', 'mid', 'premium'], default: 'mid' },
//     peacefulArea: { type: Boolean, default: false },

//     // SHARED PILGRIM BOOKING
//     sharedRoomAvailable: { type: Boolean, default: false },
//     totalBeds: { type: Number, default: null },
//     availableBeds: { type: Number, default: null },
//     verifiedPilgrimHost: { type: Boolean, default: false },
//     allowsSoloTravelers: { type: Boolean, default: false },
//     pilgrimGroupType: { type: String, enum: ['family', 'solo', 'group', 'mixed'], default: 'mixed' },

//     // LOCATION & MAP DATA
//     latitude: { type: Number, default: null },
//     longitude: { type: Number, default: null },
//     offlineMapData: { type: String, default: null },

//     // AUTHORITY / CENTRALIZED CONTROL
//     authorityVerified: { type: Boolean, default: false },
//     registrationNumber: { type: String, default: null },
//     availabilityStatus: { type: String, enum: ['available', 'limited', 'booked'], default: 'available' },

//     // PERSONALISATION
//     tags: { type: [String], default: [] },
//     viewCount: { type: Number, default: 0 },
//     bookingCount: { type: Number, default: 0 },
//   },
//   { timestamps: true }
// );

// listingSchema.index({ latitude: 1, longitude: 1 });
// listingSchema.index({ availabilityStatus: 1, type: 1 });

// const Listing = mongoose.model('Listing', listingSchema);
// export default Listing;


import mongoose from 'mongoose';

const listingSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    address: { type: String, required: true },
    regularPrice: { type: Number, required: true },
    discountPrice: { type: Number, required: true },
    bathrooms: { type: Number, required: true },
    bedrooms: { type: Number, required: true },
    furnished: { type: Boolean, required: true },
    parking: { type: Boolean, required: true },
    type: { type: String, required: true },   // rent | sale
    offer: { type: Boolean, required: true },
    imageUrls: { type: Array, required: true },
    userRef: { type: String, required: true },

    // ── PROPERTY SUB-TYPE ─────────────────────────────────────────────────────
    // dharamshala | gupta | tent | guesthouse | apartment | house | hotel
    subType: {
      type: String,
      enum: ['dharamshala', 'gupta', 'tent', 'guesthouse', 'apartment', 'house', 'hotel'],
      default: 'apartment',
    },

    // ── DINING PATTERN (Dining Pattu) ─────────────────────────────────────────
    diningOptions: {
      breakfastIncluded: { type: Boolean, default: false },
      lunchIncluded:     { type: Boolean, default: false },
      dinnerIncluded:    { type: Boolean, default: false },
      allMealsIncluded:  { type: Boolean, default: false },
    },

    // ── TRANSPORT NEARBY ──────────────────────────────────────────────────────
    transport: {
      parateBoat:  { type: Boolean, default: false },  // Parate / boat ghat nearby
      riksha:      { type: Boolean, default: false },  // E-riksha / cycle riksha
      yatraBus:    { type: Boolean, default: false },  // Yatra / pilgrim special bus
      autoRickshaw:{ type: Boolean, default: false },
    },

    // ── LISTING ACCURACY SCORE ────────────────────────────────────────────────
    // 0–100, auto-computed from filled fields; can also be set by manager
    accuracyScore: { type: Number, default: 0, min: 0, max: 100 },

    // ── RITUAL-FRIENDLY FEATURES ──────────────────────────────────────────────
    nearGanga:         { type: Boolean, default: false },
    pureVegetarian:    { type: Boolean, default: false },
    nearTemple:        { type: Boolean, default: false },
    distanceFromGhat:  { type: Number,  default: null  },
    peacefulArea:      { type: Boolean, default: false },

    // ── DYNAMIC BUDGET OPTIMIZER ──────────────────────────────────────────────
    pricePerNight:   { type: Number, default: null },
    weeklyDiscount:  { type: Number, default: 0 },
    monthlyDiscount: { type: Number, default: 0 },
    budgetCategory:  { type: String, enum: ['budget', 'mid', 'premium'], default: 'mid' },

    // ── SHARED PILGRIM BOOKING ────────────────────────────────────────────────
    sharedRoomAvailable:  { type: Boolean, default: false },
    totalBeds:            { type: Number,  default: null  },
    availableBeds:        { type: Number,  default: null  },
    verifiedPilgrimHost:  { type: Boolean, default: false },
    allowsSoloTravelers:  { type: Boolean, default: false },
    pilgrimGroupType: {
      type: String,
      enum: ['family', 'solo', 'group', 'mixed'],
      default: 'mixed',
    },

    // ── LOCATION & MAP ────────────────────────────────────────────────────────
    latitude:       { type: Number, default: null },
    longitude:      { type: Number, default: null },
    offlineMapData: { type: String, default: null },

    // ── AUTHORITY / CENTRALIZED CONTROL ──────────────────────────────────────
    authorityVerified: { type: Boolean, default: false },
    // Every listed property MUST carry a govt registration / permit number
    registrationNumber: {
      type:     String,
      required: [true, 'Government registration / permit number is required'],
      trim:     true,
    },
    availabilityStatus: {
      type: String,
      enum: ['available', 'limited', 'booked'],
      default: 'available',
    },

    // ── PERSONALISATION ───────────────────────────────────────────────────────
    tags:         { type: [String], default: [] },
    viewCount:    { type: Number,   default: 0 },
    bookingCount: { type: Number,   default: 0 },

    // ── RATINGS (auto-synced by rating controller) ────────────────────────────
    avgRating:   { type: Number, default: 0, min: 0, max: 5 },
    ratingCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

listingSchema.index({ latitude: 1, longitude: 1 });
listingSchema.index({ availabilityStatus: 1, type: 1 });
listingSchema.index({ subType: 1 });
listingSchema.index({ accuracyScore: -1 });

const Listing = mongoose.model('Listing', listingSchema);
export default Listing;