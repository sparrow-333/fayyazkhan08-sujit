import express from 'express';
import {
  createBlog, getBlogs, getBlog, updateBlog, deleteBlog, getUserBlogs,
} from '../controllers/Blog.controller.js';
import { verifyToken } from '../utils/verifyUser.js';

const router = express.Router();

router.post('/create',        verifyToken, createBlog);
router.get('/get',                         getBlogs);
router.get('/my',             verifyToken, getUserBlogs);
router.get('/get/:slug',                   getBlog);
router.post('/update/:id',    verifyToken, updateBlog);
router.delete('/delete/:id',  verifyToken, deleteBlog);

export default router;