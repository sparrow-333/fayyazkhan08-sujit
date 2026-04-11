import express from 'express';
import { createTrip, getUserTrips, updateTripStatus, cancelTrip } from '../controllers/Trip.controller.js';
import { verifyToken } from '../utils/verifyUser.js';

const router = express.Router();

router.post('/create',           verifyToken, createTrip);
router.get('/my',                verifyToken, getUserTrips);
router.post('/status/:id',       verifyToken, updateTripStatus);
router.post('/cancel/:id',       verifyToken, cancelTrip);

export default router;