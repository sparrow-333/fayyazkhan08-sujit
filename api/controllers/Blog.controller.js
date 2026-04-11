import Blog from '../models/Blog.model.js';
import User from '../models/user.model.js';
import { errorHandler } from '../utils/error.js';

export const createBlog = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('username avatar');
    const blog = await Blog.create({
      ...req.body,
      authorRef:   req.user.id,
      authorName:  user?.username || '',
      authorAvatar:user?.avatar  || '',
      metaDescription: req.body.description?.slice(0, 160) || '',
    });
    res.status(201).json(blog);
  } catch (err) { next(err); }
};

export const getBlogs = async (req, res, next) => {
  try {
    const limit      = parseInt(req.query.limit) || 12;
    const startIndex = parseInt(req.query.startIndex) || 0;
    const category   = req.query.category;
    const searchTerm = req.query.searchTerm || '';

    const filter = { published: true };
    if (category && category !== 'all') filter.category = category;
    if (searchTerm) filter.title = { $regex: searchTerm, $options: 'i' };

    const [blogs, total] = await Promise.all([
      Blog.find(filter)
        .select('title slug description imageUrls authorName authorAvatar category tags createdAt viewCount')
        .sort({ createdAt: -1 })
        .skip(startIndex)
        .limit(limit),
      Blog.countDocuments(filter),
    ]);

    res.status(200).json({ blogs, total });
  } catch (err) { next(err); }
};

export const getBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug, published: true });
    if (!blog) return next(errorHandler(404, 'Post not found'));
    await Blog.findByIdAndUpdate(blog._id, { $inc: { viewCount: 1 } });
    res.status(200).json(blog);
  } catch (err) { next(err); }
};

export const updateBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return next(errorHandler(404, 'Post not found'));
    if (blog.authorRef !== req.user.id && req.user.role !== 'admin')
      return next(errorHandler(403, 'Not authorized'));
    const updated = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updated);
  } catch (err) { next(err); }
};

export const deleteBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return next(errorHandler(404, 'Post not found'));
    if (blog.authorRef !== req.user.id && req.user.role !== 'admin')
      return next(errorHandler(403, 'Not authorized'));
    await Blog.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Deleted' });
  } catch (err) { next(err); }
};

export const getUserBlogs = async (req, res, next) => {
  try {
    const blogs = await Blog.find({ authorRef: req.user.id })
      .select('title slug category published createdAt viewCount')
      .sort({ createdAt: -1 });
    res.status(200).json(blogs);
  } catch (err) { next(err); }
};