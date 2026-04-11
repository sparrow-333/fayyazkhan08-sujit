import Trip from '../models/Trip.model.js';
import Listing from '../models/listing.model.js';
import { errorHandler } from '../utils/error.js';

export const createTrip = async (req, res, next) => {
  try {
    const listing = await Listing.findById(req.body.listingRef);
    if (!listing) return next(errorHandler(404, 'Listing not found'));

    const nights = Math.max(
      1,
      Math.ceil(
        (new Date(req.body.checkOut) - new Date(req.body.checkIn)) / (1000 * 60 * 60 * 24)
      )
    );
    const totalPrice = (listing.offer ? listing.discountPrice : listing.regularPrice) * nights;

    // Snapshot key fields for offline access
    const offlineSnapshot = {
      name:      listing.name,
      address:   listing.address,
      latitude:  listing.latitude,
      longitude: listing.longitude,
      imageUrls: listing.imageUrls.slice(0, 2),
      type:      listing.type,
      subType:   listing.subType,
      transport: listing.transport,
    };

    const trip = await Trip.create({
      ...req.body,
      userRef: req.user.id,
      totalPrice,
      offlineSnapshot,
    });

    // Increment listing booking count
    await Listing.findByIdAndUpdate(req.body.listingRef, { $inc: { bookingCount: 1 } });

    res.status(201).json(trip);
  } catch (err) { next(err); }
};

export const getUserTrips = async (req, res, next) => {
  try {
    const now = new Date();
    const trips = await Trip.find({ userRef: req.user.id })
      .populate('listingRef', 'name address imageUrls subType latitude longitude')
      .sort({ checkIn: -1 });

    // Separate active/upcoming vs history
    const active  = trips.filter(t => ['pending','confirmed','active'].includes(t.status) && new Date(t.checkOut) >= now);
    const history = trips.filter(t => t.status === 'completed' || t.status === 'cancelled' || new Date(t.checkOut) < now);

    res.status(200).json({ active, history });
  } catch (err) { next(err); }
};

export const updateTripStatus = async (req, res, next) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip) return next(errorHandler(404, 'Trip not found'));
    if (trip.userRef !== req.user.id && req.user.role !== 'admin')
      return next(errorHandler(403, 'Not authorized'));
    const updated = await Trip.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.status(200).json(updated);
  } catch (err) { next(err); }
};

export const cancelTrip = async (req, res, next) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip) return next(errorHandler(404, 'Trip not found'));
    if (trip.userRef !== req.user.id) return next(errorHandler(403, 'Not authorized'));
    if (['completed','cancelled'].includes(trip.status))
      return next(errorHandler(400, 'Trip cannot be cancelled'));
    const updated = await Trip.findByIdAndUpdate(req.params.id, { status: 'cancelled' }, { new: true });
    res.status(200).json(updated);
  } catch (err) { next(err); }
};