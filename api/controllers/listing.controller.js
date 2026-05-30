// import Listing from '../models/listing.model.js';
// import { errorHandler } from '../utils/error.js';

// export const createListing = async (req, res, next) => {
//   try {
//     const listing = await Listing.create(req.body);
//     return res.status(201).json(listing);
//   } catch (error) {
//     next(error);
//   }
// };

// export const deleteListing = async (req, res, next) => {
//   const listing = await Listing.findById(req.params.id);
//   if (!listing) return next(errorHandler(404, 'Listing not found!'));
//   if (req.user.id !== listing.userRef)
//     return next(errorHandler(401, 'You can only delete your own listings!'));
//   try {
//     await Listing.findByIdAndDelete(req.params.id);
//     res.status(200).json('Listing has been deleted!');
//   } catch (error) {
//     next(error);
//   }
// };

// export const updateListing = async (req, res, next) => {
//   const listing = await Listing.findById(req.params.id);
//   if (!listing) return next(errorHandler(404, 'Listing not found!'));
//   if (req.user.id !== listing.userRef)
//     return next(errorHandler(401, 'You can only update your own listings!'));
//   try {
//     const updatedListing = await Listing.findByIdAndUpdate(req.params.id, req.body, { new: true });
//     res.status(200).json(updatedListing);
//   } catch (error) {
//     next(error);
//   }
// };

// export const getListing = async (req, res, next) => {
//   try {
//     const listing = await Listing.findById(req.params.id);
//     if (!listing) return next(errorHandler(404, 'Listing not found!'));
//     // Increment view count
//     await Listing.findByIdAndUpdate(req.params.id, { $inc: { viewCount: 1 } });
//     res.status(200).json(listing);
//   } catch (error) {
//     next(error);
//   }
// };

// export const getListings = async (req, res, next) => {
//   try {
//     const limit = parseInt(req.query.limit) || 9;
//     const startIndex = parseInt(req.query.startIndex) || 0;

//     // Standard filters
//     let offer = req.query.offer;
//     if (offer === undefined || offer === 'false') offer = { $in: [false, true] };

//     let furnished = req.query.furnished;
//     if (furnished === undefined || furnished === 'false') furnished = { $in: [false, true] };

//     let parking = req.query.parking;
//     if (parking === undefined || parking === 'false') parking = { $in: [false, true] };

//     let type = req.query.type;
//     if (type === undefined || type === 'all') type = { $in: ['sale', 'rent'] };

//     const searchTerm = req.query.searchTerm || '';
//     const sort = req.query.sort || 'createdAt';
//     const order = req.query.order || 'desc';

//     // ── NEST FINDER: extended filters ────────────────────────────────────────
//     const extraFilters = {};

//     if (req.query.nearGanga === 'true') extraFilters.nearGanga = true;
//     if (req.query.pureVegetarian === 'true') extraFilters.pureVegetarian = true;
//     if (req.query.nearTemple === 'true') extraFilters.nearTemple = true;
//     if (req.query.peacefulArea === 'true') extraFilters.peacefulArea = true;
//     if (req.query.sharedRoomAvailable === 'true') extraFilters.sharedRoomAvailable = true;
//     if (req.query.allowsSoloTravelers === 'true') extraFilters.allowsSoloTravelers = true;
//     if (req.query.verifiedPilgrimHost === 'true') extraFilters.verifiedPilgrimHost = true;
//     if (req.query.authorityVerified === 'true') extraFilters.authorityVerified = true;

//     if (req.query.budgetCategory && req.query.budgetCategory !== 'all') {
//       extraFilters.budgetCategory = req.query.budgetCategory;
//     }

//     if (req.query.pilgrimGroupType && req.query.pilgrimGroupType !== 'all') {
//       extraFilters.pilgrimGroupType = req.query.pilgrimGroupType;
//     }

//     if (req.query.availabilityStatus && req.query.availabilityStatus !== 'all') {
//       extraFilters.availabilityStatus = req.query.availabilityStatus;
//     }

//     // Price range filter
//     if (req.query.minPrice || req.query.maxPrice) {
//       extraFilters.regularPrice = {};
//       if (req.query.minPrice) extraFilters.regularPrice.$gte = parseInt(req.query.minPrice);
//       if (req.query.maxPrice) extraFilters.regularPrice.$lte = parseInt(req.query.maxPrice);
//     }

//     // Max distance from ghat (km)
//     if (req.query.maxDistanceFromGhat) {
//       extraFilters.distanceFromGhat = { $lte: parseFloat(req.query.maxDistanceFromGhat) };
//     }

//     // Tags filter
//     if (req.query.tags) {
//       const tagList = req.query.tags.split(',').map(t => t.trim());
//       extraFilters.tags = { $in: tagList };
//     }

//     const listings = await Listing.find({
//       name: { $regex: searchTerm, $options: 'i' },
//       offer,
//       furnished,
//       parking,
//       type,
//       ...extraFilters,
//     })
//       .sort({ [sort]: order })
//       .limit(limit)
//       .skip(startIndex);

//     return res.status(200).json(listings);
//   } catch (error) {
//     next(error);
//   }
// };

// // ── NEST FINDER: Personalized recommendations ─────────────────────────────
// export const getRecommendations = async (req, res, next) => {
//   try {
//     const { type, budgetCategory, nearGanga, sharedRoomAvailable, limit: lim = 6 } = req.query;
//     const filter = { availabilityStatus: { $ne: 'booked' } };
//     if (type && type !== 'all') filter.type = type;
//     if (budgetCategory && budgetCategory !== 'all') filter.budgetCategory = budgetCategory;
//     if (nearGanga === 'true') filter.nearGanga = true;
//     if (sharedRoomAvailable === 'true') filter.sharedRoomAvailable = true;

//     // Score: (bookingCount * 2 + viewCount) as a proxy for popularity
//     const listings = await Listing.find(filter)
//       .sort({ bookingCount: -1, viewCount: -1, createdAt: -1 })
//       .limit(parseInt(lim));

//     res.status(200).json(listings);
//   } catch (error) {
//     next(error);
//   }
// };

// // ── NEST FINDER: Budget optimizer ─────────────────────────────────────────
// export const getBudgetOptions = async (req, res, next) => {
//   try {
//     const { maxBudget, stayDays = 1, nearTemple } = req.query;
//     const filter = { availabilityStatus: { $ne: 'booked' } };
//     if (nearTemple === 'true') filter.nearTemple = true;

//     let listings = await Listing.find(filter).sort({ regularPrice: 1 }).limit(20);

//     // Apply staywise pricing
//     listings = listings.map(l => {
//       const days = parseInt(stayDays);
//       let effectivePrice = l.regularPrice;
//       if (days >= 30 && l.monthlyDiscount > 0) {
//         effectivePrice = l.regularPrice * (1 - l.monthlyDiscount / 100);
//       } else if (days >= 7 && l.weeklyDiscount > 0) {
//         effectivePrice = l.regularPrice * (1 - l.weeklyDiscount / 100);
//       }
//       return { ...l.toObject(), effectivePrice: Math.round(effectivePrice) };
//     });

//     if (maxBudget) {
//       listings = listings.filter(l => l.effectivePrice <= parseInt(maxBudget));
//     }

//     res.status(200).json(listings);
//   } catch (error) {
//     next(error);
//   }
// };

// // ── NEST FINDER: Offline data for a single listing ─────────────────────────
// export const getOfflineData = async (req, res, next) => {
//   try {
//     const listing = await Listing.findById(req.params.id).select(
//       'name address latitude longitude offlineMapData imageUrls regularPrice discountPrice offer type bedrooms bathrooms'
//     );
//     if (!listing) return next(errorHandler(404, 'Listing not found!'));
//     res.status(200).json(listing);
//   } catch (error) {
//     next(error);
//   }
// };


import Listing from '../models/listing.model.js';
import { errorHandler } from '../utils/error.js';

// ── Compute accuracy score from filled fields ─────────────────────────────────
function computeAccuracyScore(data) {
  let score = 0;
  const checks = [
    [data.name?.trim().length > 10, 10],
    [data.description?.trim().length > 50, 10],
    [data.address?.trim().length > 10, 10],
    [data.imageUrls?.length > 0, 10],
    [data.imageUrls?.length >= 3, 5],
    [data.latitude && data.longitude, 15],
    [data.registrationNumber, 10],
    [data.distanceFromGhat !== null && data.distanceFromGhat !== undefined, 5],
    [data.subType && data.subType !== 'apartment', 5],
    [data.regularPrice > 0, 5],
    [Object.values(data.transport || {}).some(Boolean), 5],
    [Object.values(data.diningOptions || {}).some(Boolean), 5],
    [data.tags?.length > 0, 5],
  ];
  checks.forEach(([cond, pts]) => { if (cond) score += pts; });
  return Math.min(score, 100);
}

export const createListing = async (req, res, next) => {
  try {
    req.body.accuracyScore = computeAccuracyScore(req.body);
    const listing = await Listing.create(req.body);
    return res.status(201).json(listing);
  } catch (error) { next(error); }
};

export const deleteListing = async (req, res, next) => {
  const listing = await Listing.findById(req.params.id);
  if (!listing) return next(errorHandler(404, 'Listing not found!'));
  if (req.user.id !== listing.userRef)
    return next(errorHandler(401, 'You can only delete your own listings!'));
  try {
    await Listing.findByIdAndDelete(req.params.id);
    res.status(200).json('Listing has been deleted!');
  } catch (error) { next(error); }
};

export const updateListing = async (req, res, next) => {
  const listing = await Listing.findById(req.params.id);
  if (!listing) return next(errorHandler(404, 'Listing not found!'));
  if (req.user.id !== listing.userRef)
    return next(errorHandler(401, 'You can only update your own listings!'));
  try {
    req.body.accuracyScore = computeAccuracyScore(req.body);
    const updatedListing = await Listing.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updatedListing);
  } catch (error) { next(error); }
};

export const getListing = async (req, res, next) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return next(errorHandler(404, 'Listing not found!'));
    await Listing.findByIdAndUpdate(req.params.id, { $inc: { viewCount: 1 } });
    res.status(200).json(listing);
  } catch (error) { next(error); }
};

export const getListings = async (req, res, next) => {
  try {
    const limit      = parseInt(req.query.limit) || 9;
    const startIndex = parseInt(req.query.startIndex) || 0;
    const searchTerm = req.query.searchTerm || '';
    const sort       = req.query.sort  || 'createdAt';
    const order      = req.query.order || 'desc';

    // ── Boolean helpers ───────────────────────────────────────────────────────
    const boolFilter = (val) =>
      val === 'true' ? true : val === 'false' ? false : undefined;

    // ── Standard filters ──────────────────────────────────────────────────────
    let offer     = req.query.offer;
    let furnished = req.query.furnished;
    let parking   = req.query.parking;
    let type      = req.query.type;

    if (!offer     || offer     === 'false') offer     = { $in: [false, true] };
    if (!furnished || furnished === 'false') furnished = { $in: [false, true] };
    if (!parking   || parking   === 'false') parking   = { $in: [false, true] };
    if (!type      || type      === 'all')   type      = { $in: ['sale', 'rent'] };

    // Only apply strict boolean when explicitly 'true'
    if (req.query.offer     === 'true') offer     = true;
    if (req.query.furnished === 'true') furnished = true;
    if (req.query.parking   === 'true') parking   = true;

    // ── Extra filters object ──────────────────────────────────────────────────
    const extra = {};

    // Boolean fields
    const boolFields = [
      'nearGanga', 'pureVegetarian', 'nearTemple', 'peacefulArea',
      'sharedRoomAvailable', 'allowsSoloTravelers', 'verifiedPilgrimHost',
      'authorityVerified',
      // transport
      'transport.parateBoat', 'transport.riksha', 'transport.yatraBus',
      // dining
      'diningOptions.breakfastIncluded', 'diningOptions.lunchIncluded',
      'diningOptions.dinnerIncluded',   'diningOptions.allMealsIncluded',
    ];
    boolFields.forEach((field) => {
      const val = req.query[field];
      if (val === 'true') extra[field] = true;
    });

    // Enum fields
    if (req.query.budgetCategory && req.query.budgetCategory !== 'all')
      extra.budgetCategory = req.query.budgetCategory;

    if (req.query.pilgrimGroupType && req.query.pilgrimGroupType !== 'all')
      extra.pilgrimGroupType = req.query.pilgrimGroupType;

    if (req.query.availabilityStatus && req.query.availabilityStatus !== 'all')
      extra.availabilityStatus = req.query.availabilityStatus;

    // Sub-type filter (new)
    if (req.query.subType && req.query.subType !== 'all')
      extra.subType = req.query.subType;

    // Price range
    if (req.query.minPrice || req.query.maxPrice) {
      extra.regularPrice = {};
      if (req.query.minPrice) extra.regularPrice.$gte = parseInt(req.query.minPrice);
      if (req.query.maxPrice) extra.regularPrice.$lte = parseInt(req.query.maxPrice);
    }

    // Distance from ghat
    if (req.query.maxDistanceFromGhat)
      extra.distanceFromGhat = { $lte: parseFloat(req.query.maxDistanceFromGhat) };

    // Minimum accuracy score
    if (req.query.minAccuracy)
      extra.accuracyScore = { $gte: parseInt(req.query.minAccuracy) };

    // Tags
    if (req.query.tags) {
      const tagList = req.query.tags.split(',').map(t => t.trim());
      extra.tags = { $in: tagList };
    }

    const listings = await Listing.find({
      name: { $regex: searchTerm, $options: 'i' },
      offer,
      furnished,
      parking,
      type,
      ...extra,
    })
      .sort({ [sort]: order })
      .limit(limit)
      .skip(startIndex);

    return res.status(200).json(listings);
  } catch (error) { next(error); }
};

// ── Recommendations ───────────────────────────────────────────────────────────
export const getRecommendations = async (req, res, next) => {
  try {
    const { type, budgetCategory, nearGanga, sharedRoomAvailable, limit: lim = 6 } = req.query;
    const filter = { availabilityStatus: { $ne: 'booked' } };
    if (type && type !== 'all') filter.type = type;
    if (budgetCategory && budgetCategory !== 'all') filter.budgetCategory = budgetCategory;
    if (nearGanga === 'true') filter.nearGanga = true;
    if (sharedRoomAvailable === 'true') filter.sharedRoomAvailable = true;
    const listings = await Listing.find(filter)
      .sort({ bookingCount: -1, viewCount: -1, createdAt: -1 })
      .limit(parseInt(lim));
    res.status(200).json(listings);
  } catch (error) { next(error); }
};

// ── Budget Optimizer ──────────────────────────────────────────────────────────
export const getBudgetOptions = async (req, res, next) => {
  try {
    const { maxBudget, stayDays = 1, nearTemple } = req.query;
    const filter = { availabilityStatus: { $ne: 'booked' } };
    if (nearTemple === 'true') filter.nearTemple = true;
    let listings = await Listing.find(filter).sort({ regularPrice: 1 }).limit(20);
    listings = listings.map(l => {
      const days = parseInt(stayDays);
      let effectivePrice = l.regularPrice;
      if (days >= 30 && l.monthlyDiscount > 0)
        effectivePrice = l.regularPrice * (1 - l.monthlyDiscount / 100);
      else if (days >= 7 && l.weeklyDiscount > 0)
        effectivePrice = l.regularPrice * (1 - l.weeklyDiscount / 100);
      return { ...l.toObject(), effectivePrice: Math.round(effectivePrice) };
    });
    if (maxBudget) listings = listings.filter(l => l.effectivePrice <= parseInt(maxBudget));
    res.status(200).json(listings);
  } catch (error) { next(error); }
};

// ── Offline data ──────────────────────────────────────────────────────────────
export const getOfflineData = async (req, res, next) => {
  try {
    const listing = await Listing.findById(req.params.id).select(
      'name address latitude longitude offlineMapData imageUrls regularPrice discountPrice offer type bedrooms bathrooms subType transport diningOptions'
    );
    if (!listing) return next(errorHandler(404, 'Listing not found!'));
    res.status(200).json(listing);
  } catch (error) { next(error); }
};

// ── Admin: all listings with accuracy stats ───────────────────────────────────
export const getListingsAdmin = async (req, res, next) => {
  try {
    const listings = await Listing.find({})
      .select('name address subType accuracyScore authorityVerified availabilityStatus latitude longitude createdAt')
      .sort({ createdAt: -1 });
    res.status(200).json(listings);
  } catch (error) { next(error); }
};

// ── Admin: update accuracy score manually ─────────────────────────────────────
export const setAccuracyScore = async (req, res, next) => {
  try {
    const { score } = req.body;
    if (score < 0 || score > 100) return next(errorHandler(400, 'Score must be 0-100'));
    const updated = await Listing.findByIdAndUpdate(
      req.params.id,
      { accuracyScore: score },
      { new: true }
    );
    if (!updated) return next(errorHandler(404, 'Listing not found'));
    res.status(200).json({ _id: updated._id, accuracyScore: updated.accuracyScore });
  } catch (error) { next(error); }
};

// ── AI-assisted price suggestion ──────────────────────────────────────────────
// POST /api/listing/suggest-price
// Body: { subType, bedrooms, bathrooms, budgetCategory, nearGanga, nearTemple,
//         pureVegetarian, furnished, distanceFromGhat, type }
export const suggestPrice = async (req, res, next) => {
  try {
    const {
      subType = 'apartment', bedrooms = 1, bathrooms = 1,
      budgetCategory = 'mid', nearGanga = false, nearTemple = false,
      pureVegetarian = false, furnished = false,
      distanceFromGhat = null, type = 'rent',
    } = req.body;

    /* ── Step 1: pull comparable listings from DB ────────────────────────── */
    const filter = { availabilityStatus: { $ne: 'booked' }, type };
    if (subType)         filter.subType         = subType;
    if (budgetCategory)  filter.budgetCategory   = budgetCategory;

    const comps = await Listing.find(filter)
      .select('regularPrice pricePerNight bedrooms bathrooms nearGanga nearTemple distanceFromGhat subType accuracyScore')
      .sort({ accuracyScore: -1 })
      .limit(15);

    /* ── Step 2: weighted median of comp prices ─────────────────────────── */
    const prices = comps.map(c => c.regularPrice).filter(Boolean).sort((a, b) => a - b);
    const median = prices.length
      ? prices[Math.floor(prices.length / 2)]
      : (budgetCategory === 'budget' ? 800 : budgetCategory === 'premium' ? 5000 : 2000);

    /* ── Step 3: adjust for amenity premiums ─────────────────────────────── */
    let suggested = median;
    if (nearGanga)       suggested *= 1.15;
    if (nearTemple)      suggested *= 1.08;
    if (pureVegetarian)  suggested *= 1.05;
    if (furnished)       suggested *= 1.10;
    if (bedrooms > 1)    suggested *= (1 + (bedrooms - 1) * 0.12);
    if (distanceFromGhat !== null && distanceFromGhat <= 0.5) suggested *= 1.12;

    suggested = Math.round(suggested / 50) * 50; // round to nearest ₹50

    const weeklyDiscount  = type === 'rent' ? 10 : 5;
    const monthlyDiscount = type === 'rent' ? 22 : 12;

    res.status(200).json({
      suggestedRegularPrice: suggested,
      suggestedPricePerNight: Math.round(suggested / 30 / 10) * 10,
      weeklyDiscount,
      monthlyDiscount,
      basedOnComps: comps.length,
      explanation: `Based on ${comps.length} comparable ${subType} listing(s) in the ${budgetCategory} category. Amenity premiums applied for: ${[nearGanga && 'Ganga proximity', nearTemple && 'temple proximity', pureVegetarian && 'pure veg', furnished && 'furnished'].filter(Boolean).join(', ') || 'none'}.`,
    });
  } catch (error) { next(error); }
};