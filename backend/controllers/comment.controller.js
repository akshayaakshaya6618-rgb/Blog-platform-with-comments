import { nanoid } from 'nanoid';
import db from '../database/db.js';
import { sanitizeInput } from '../middleware/validate.js';

// GET /api/blogs/:id/comments
export const getComments = async (req, res) => {
  try {
    const comments = db.data.comments
      .filter(c => c.blogId === req.params.id)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json({ comments });
  } catch (error) {
    console.error('GetComments error:', error);
    res.status(500).json({ error: 'Server error fetching comments.' });
  }
};

// POST /api/blogs/:id/comments
export const createComment = async (req, res) => {
  try {
    const blog = db.data.blogs.find(b => b.id === req.params.id);
    if (!blog) {
      return res.status(404).json({ error: 'Blog not found.' });
    }

    const user = db.data.users.find(u => u.id === req.user.id);
    const { content } = req.body;

    if (!content || content.trim().length === 0) {
      return res.status(400).json({ error: 'Comment content is required.' });
    }

    const newComment = {
      id: `comment-${nanoid(10)}`,
      blogId: req.params.id,
      userId: req.user.id,
      username: user ? user.username : req.user.username,
      userAvatar: user ? user.avatar : '',
      content: sanitizeInput(content.trim()),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    db.data.comments.push(newComment);
    await db.write();

    res.status(201).json({
      message: 'Comment added successfully',
      comment: newComment,
    });
  } catch (error) {
    console.error('CreateComment error:', error);
    res.status(500).json({ error: 'Server error creating comment.' });
  }
};

// PUT /api/comments/:id
export const updateComment = async (req, res) => {
  try {
    const commentIndex = db.data.comments.findIndex(c => c.id === req.params.id);
    if (commentIndex === -1) {
      return res.status(404).json({ error: 'Comment not found.' });
    }

    const comment = db.data.comments[commentIndex];

    // Check ownership
    if (comment.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized to edit this comment.' });
    }

    const { content } = req.body;
    if (!content || content.trim().length === 0) {
      return res.status(400).json({ error: 'Comment content is required.' });
    }

    db.data.comments[commentIndex] = {
      ...comment,
      content: sanitizeInput(content.trim()),
      updatedAt: new Date().toISOString(),
    };

    await db.write();

    res.json({
      message: 'Comment updated successfully',
      comment: db.data.comments[commentIndex],
    });
  } catch (error) {
    console.error('UpdateComment error:', error);
    res.status(500).json({ error: 'Server error updating comment.' });
  }
};

// DELETE /api/comments/:id
export const deleteComment = async (req, res) => {
  try {
    const commentIndex = db.data.comments.findIndex(c => c.id === req.params.id);
    if (commentIndex === -1) {
      return res.status(404).json({ error: 'Comment not found.' });
    }

    const comment = db.data.comments[commentIndex];

    // Check ownership or admin
    if (comment.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized to delete this comment.' });
    }

    db.data.comments.splice(commentIndex, 1);
    await db.write();

    res.json({ message: 'Comment deleted successfully' });
  } catch (error) {
    console.error('DeleteComment error:', error);
    res.status(500).json({ error: 'Server error deleting comment.' });
  }
};
