import express from 'express';
import {
  createSightseeing, getNearbySightseeing, getSightseeing,
  updateSightseeing, deleteSightseeing,
} from '../controllers/Sightseeing.controller.js';
import { verifyToken } from '../utils/verifyUser.js';

const router = express.Router();

router.post('/create',        verifyToken, createSightseeing);
router.get('/nearby',                      getNearbySightseeing);
router.get('/get/:id',                     getSightseeing);
router.post('/update/:id',   verifyToken,  updateSightseeing);
router.delete('/delete/:id', verifyToken,  deleteSightseeing);

export default router;