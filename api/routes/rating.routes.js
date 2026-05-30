import express from 'express';
import {
  upsertRating,
  getRatings,
  deleteRating,
  adminDeleteRating,
} from '../controllers/rating.controller.js';
import { verifyToken, verifyAdmin } from '../utils/verifyUser.js';

const router = express.Router();

router.post('/:listingId',          verifyToken, upsertRating);
router.get('/:listingId',                        getRatings);
router.delete('/:listingId',        verifyToken, deleteRating);
router.delete('/admin/:id',         verifyAdmin, adminDeleteRating);

export default router;