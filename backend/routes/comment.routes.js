import { Router } from 'express';
import {
  getComments,
  createComment,
  updateComment,
  deleteComment,
} from '../controllers/comment.controller.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

// These are mounted under /api/comments
// But blog-specific comment routes are also available under /api/blogs/:id/comments

// PUT /api/comments/:id
router.put('/:id', authenticate, updateComment);

// DELETE /api/comments/:id
router.delete('/:id', authenticate, deleteComment);

export default router;
