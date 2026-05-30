// import express from 'express';
// import {
//   createListing,
//   deleteListing,
//   updateListing,
//   getListing,
//   getListings,
//   getRecommendations,
//   getBudgetOptions,
//   getOfflineData,
// } from '../controllers/listing.controller.js';
// import { verifyToken } from '../utils/verifyUser.js';

// const router = express.Router();

// router.post('/create', verifyToken, createListing);
// router.delete('/delete/:id', verifyToken, deleteListing);
// router.post('/update/:id', verifyToken, updateListing);
// router.get('/get/:id', getListing);
// router.get('/get', getListings);
// router.get('/recommendations', getRecommendations);
// router.get('/budget-options', getBudgetOptions);
// router.get('/offline/:id', getOfflineData);

// export default router;


import express from 'express';
import {
  createListing, deleteListing, updateListing, getListing,
  getListings, getRecommendations, getBudgetOptions, getOfflineData,
  getListingsAdmin, setAccuracyScore, suggestPrice,
} from '../controllers/listing.controller.js';
import { verifyToken, verifyManager } from '../utils/verifyUser.js';

const router = express.Router();

router.post('/create',          verifyToken,   createListing);
router.delete('/delete/:id',    verifyToken,   deleteListing);
router.post('/update/:id',      verifyToken,   updateListing);
router.get('/get/:id',                         getListing);
router.get('/get',                             getListings);
router.get('/recommendations',                 getRecommendations);
router.get('/budget-options',                  getBudgetOptions);
router.get('/offline/:id',                     getOfflineData);
router.post('/suggest-price',   verifyToken,   suggestPrice);

// Admin / Manager
router.get('/admin/all',                verifyManager, getListingsAdmin);
router.post('/admin/accuracy/:id',      verifyManager, setAccuracyScore);

export default router;