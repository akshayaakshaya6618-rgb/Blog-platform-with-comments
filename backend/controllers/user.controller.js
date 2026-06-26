import bcrypt from 'bcryptjs';
import db from '../database/db.js';

const safeUser = (user) => {
  const { password, ...safe } = user;
  return safe;
};

// GET /api/users
export const getUsers = async (req, res) => {
  try {
    const users = db.data.users.map(user => {
      const blogs = db.data.blogs.filter(b => b.authorId === user.id && b.status === 'published');
      return {
        ...safeUser(user),
        blogCount: blogs.length,
        totalViews: blogs.reduce((sum, b) => sum + (b.views || 0), 0),
      };
    });

    res.json({ users });
  } catch (error) {
    console.error('GetUsers error:', error);
    res.status(500).json({ error: 'Server error.' });
  }
};

// GET /api/users/:id
export const getUser = async (req, res) => {
  try {
    const user = db.data.users.find(u => u.id === req.params.id || u.username === req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found.' });
    }

    const blogs = db.data.blogs.filter(b => b.authorId === user.id && b.status === 'published');
    const totalLikes = db.data.likes.filter(l => blogs.some(b => b.id === l.blogId)).length;
    const totalComments = db.data.comments.filter(c => blogs.some(b => b.id === c.blogId)).length;
    const totalViews = blogs.reduce((sum, b) => sum + (b.views || 0), 0);

    const blogsWithCounts = blogs
      .map(blog => ({
        ...blog,
        likeCount: db.data.likes.filter(l => l.blogId === blog.id).length,
        commentCount: db.data.comments.filter(c => c.blogId === blog.id).length,
      }))
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json({
      user: safeUser(user),
      blogs: blogsWithCounts,
      stats: {
        totalBlogs: blogs.length,
        totalLikes,
        totalComments,
        totalViews,
      },
    });
  } catch (error) {
    console.error('GetUser error:', error);
    res.status(500).json({ error: 'Server error.' });
  }
};

// PUT /api/users/:id
export const updateUser = async (req, res) => {
  try {
    const userIndex = db.data.users.findIndex(u => u.id === req.params.id);
    if (userIndex === -1) {
      return res.status(404).json({ error: 'User not found.' });
    }

    // Check ownership
    if (req.user.id !== req.params.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized to edit this profile.' });
    }

    const { firstName, lastName, bio, avatar, website, location, twitter, github, currentPassword, newPassword } = req.body;

    const user = db.data.users[userIndex];
    const updates = {};

    if (firstName) updates.firstName = firstName;
    if (lastName) updates.lastName = lastName;
    if (bio !== undefined) updates.bio = bio;
    if (avatar) updates.avatar = avatar;
    if (website !== undefined) updates.website = website;
    if (location !== undefined) updates.location = location;
    if (twitter !== undefined) updates.twitter = twitter;
    if (github !== undefined) updates.github = github;

    // Handle password change
    if (currentPassword && newPassword) {
      const isMatch = await bcrypt.compare(currentPassword, user.password);
      if (!isMatch) {
        return res.status(400).json({ error: 'Current password is incorrect.' });
      }
      const salt = await bcrypt.genSalt(10);
      updates.password = await bcrypt.hash(newPassword, salt);
    }

    updates.updatedAt = new Date().toISOString();

    db.data.users[userIndex] = { ...user, ...updates };

    // Update author info on blogs if name changed
    if (firstName || lastName) {
      const newName = `${updates.firstName || user.firstName} ${updates.lastName || user.lastName}`;
      db.data.blogs.forEach((blog, i) => {
        if (blog.authorId === user.id) {
          db.data.blogs[i].authorName = newName;
          if (updates.avatar) {
            db.data.blogs[i].authorAvatar = updates.avatar;
          }
        }
      });
    }

    await db.write();

    res.json({
      message: 'Profile updated successfully',
      user: safeUser(db.data.users[userIndex]),
    });
  } catch (error) {
    console.error('UpdateUser error:', error);
    res.status(500).json({ error: 'Server error updating profile.' });
  }
};

// DELETE /api/users/:id (admin only)
export const deleteUser = async (req, res) => {
  try {
    const userIndex = db.data.users.findIndex(u => u.id === req.params.id);
    if (userIndex === -1) {
      return res.status(404).json({ error: 'User not found.' });
    }

    // Remove user's blogs, comments, likes, bookmarks
    db.data.blogs = db.data.blogs.filter(b => b.authorId !== req.params.id);
    db.data.comments = db.data.comments.filter(c => c.userId !== req.params.id);
    db.data.likes = db.data.likes.filter(l => l.userId !== req.params.id);
    db.data.bookmarks = db.data.bookmarks.filter(b => b.userId !== req.params.id);
    db.data.users.splice(userIndex, 1);

    await db.write();

    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('DeleteUser error:', error);
    res.status(500).json({ error: 'Server error deleting user.' });
  }
};

// GET /api/users/:id/bookmarks
export const getUserBookmarks = async (req, res) => {
  try {
    if (req.user.id !== req.params.id) {
      return res.status(403).json({ error: 'Not authorized.' });
    }

    const bookmarkIds = db.data.bookmarks
      .filter(b => b.userId === req.params.id)
      .map(b => b.blogId);

    const blogs = db.data.blogs
      .filter(b => bookmarkIds.includes(b.id) && b.status === 'published')
      .map(blog => ({
        ...blog,
        likeCount: db.data.likes.filter(l => l.blogId === blog.id).length,
        commentCount: db.data.comments.filter(c => c.blogId === blog.id).length,
        isBookmarked: true,
      }));

    res.json({ blogs });
  } catch (error) {
    console.error('GetUserBookmarks error:', error);
    res.status(500).json({ error: 'Server error.' });
  }
};

// GET /api/users/admin/stats
export const getAdminStats = async (req, res) => {
  try {
    const totalUsers = db.data.users.length;
    const totalBlogs = db.data.blogs.filter(b => b.status === 'published').length;
    const totalComments = db.data.comments.length;
    const totalLikes = db.data.likes.length;
    const totalViews = db.data.blogs.reduce((sum, b) => sum + (b.views || 0), 0);
    const totalDrafts = db.data.blogs.filter(b => b.status === 'draft').length;

    // Recent activity
    const recentBlogs = db.data.blogs
      .filter(b => b.status === 'published')
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);

    const recentComments = db.data.comments
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);

    const recentUsers = db.data.users
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5)
      .map(safeUser);

    res.json({
      stats: {
        totalUsers,
        totalBlogs,
        totalComments,
        totalLikes,
        totalViews,
        totalDrafts,
      },
      recentBlogs,
      recentComments,
      recentUsers,
    });
  } catch (error) {
    console.error('GetAdminStats error:', error);
    res.status(500).json({ error: 'Server error.' });
  }
};
