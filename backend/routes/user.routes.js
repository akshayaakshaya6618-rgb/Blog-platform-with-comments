import { Router } from 'express';
import {
  getUsers,
  getUser,
  updateUser,
  deleteUser,
  getUserBookmarks,
  getAdminStats,
} from '../controllers/user.controller.js';
import { authenticate } from '../middleware/auth.js';
import { isAdmin } from '../middleware/admin.js';
import { upload } from '../middleware/upload.js';

const router = Router();

// GET /api/users/admin/stats
router.get('/admin/stats', authenticate, isAdmin, getAdminStats);

// GET /api/users
router.get('/', authenticate, isAdmin, getUsers);

// GET /api/users/:id/bookmarks
router.get('/:id/bookmarks', authenticate, getUserBookmarks);

// GET /api/users/:id
router.get('/:id', getUser);

// PUT /api/users/:id
router.put('/:id', authenticate, updateUser);

// DELETE /api/users/:id
router.delete('/:id', authenticate, isAdmin, deleteUser);

export default router;
