// import express from 'express';
// import { deleteUser, test, updateUser,  getUserListings, getUser} from '../controllers/user.controller.js';
// import { verifyToken } from '../utils/verifyUser.js';


// const router = express.Router();

// router.get('/test', test);
// router.post('/update/:id', verifyToken, updateUser)
// router.delete('/delete/:id', verifyToken, deleteUser)
// // router.get('/listings/:id', verifyToken, getUserListings)
// router.get('/listings', verifyToken, getUserListings);

// router.get('/:id', verifyToken, getUser)

// export default router;

import express from 'express';
import {
  deleteUser, test, updateUser, getUserListings, getUser,
  updateUserRole, getZoneListings, verifyListing, getAdminStats, getAllUsers,
} from '../controllers/user.controller.js';
import { verifyToken, verifyManager, verifyAdmin } from '../utils/verifyUser.js';

const router = express.Router();

router.get('/test', test);
router.post('/update/:id', verifyToken, updateUser);
router.delete('/delete/:id', verifyToken, deleteUser);
router.get('/listings', verifyToken, getUserListings);
router.get('/:id', verifyToken, getUser);

// ── Role Management ──────────────────────────────────────────────────────────
router.post('/role/:id', verifyAdmin, updateUserRole);       // Admin sets role
router.get('/admin/all-users', verifyAdmin, getAllUsers);    // Admin: all users
router.get('/admin/stats', verifyAdmin, getAdminStats);     // Admin: dashboard stats

// ── Manager / Admin ──────────────────────────────────────────────────────────
router.get('/manager/listings', verifyManager, getZoneListings);                // zone listings
router.post('/manager/verify/:listingId', verifyManager, verifyListing);        // verify listing

export default router;