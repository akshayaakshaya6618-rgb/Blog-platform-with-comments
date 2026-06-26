import { Router } from 'express';
import { body } from 'express-validator';
import {
  getBlogs,
  getBlog,
  createBlog,
  updateBlog,
  deleteBlog,
  toggleLike,
  toggleBookmark,
  incrementView,
  getFeaturedBlogs,
  getCategories,
  getUserBlogs,
} from '../controllers/blog.controller.js';
import { authenticate, optionalAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();

// GET /api/blogs/featured
router.get('/featured', getFeaturedBlogs);

// GET /api/blogs/categories
router.get('/categories', getCategories);

// GET /api/blogs/user/:userId
router.get('/user/:userId', getUserBlogs);

// GET /api/blogs
router.get('/', optionalAuth, getBlogs);

// GET /api/blogs/:id
router.get('/:id', optionalAuth, getBlog);

// POST /api/blogs
router.post(
  '/',
  authenticate,
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('content').trim().notEmpty().withMessage('Content is required'),
    validate,
  ],
  createBlog
);

// PUT /api/blogs/:id
router.put('/:id', authenticate, updateBlog);

// DELETE /api/blogs/:id
router.delete('/:id', authenticate, deleteBlog);

// POST /api/blogs/:id/like
router.post('/:id/like', authenticate, toggleLike);

// POST /api/blogs/:id/bookmark
router.post('/:id/bookmark', authenticate, toggleBookmark);

// POST /api/blogs/:id/view
router.post('/:id/view', incrementView);

export default router;
