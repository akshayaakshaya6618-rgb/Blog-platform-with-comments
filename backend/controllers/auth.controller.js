import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { nanoid } from 'nanoid';
import db from '../database/db.js';

// Generate JWT Token
const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

// Strip password from user object
const safeUser = (user) => {
  const { password, ...safe } = user;
  return safe;
};

// POST /api/auth/register
export const register = async (req, res) => {
  try {
    const { firstName, lastName, username, email, password } = req.body;

    // Check duplicate email
    const existingEmail = db.data.users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existingEmail) {
      return res.status(400).json({ error: 'Email already registered.' });
    }

    // Check duplicate username
    const existingUsername = db.data.users.find(u => u.username.toLowerCase() === username.toLowerCase());
    if (existingUsername) {
      return res.status(400).json({ error: 'Username already taken.' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = {
      id: `user-${nanoid(10)}`,
      firstName,
      lastName,
      username: username.toLowerCase(),
      email: email.toLowerCase(),
      password: hashedPassword,
      bio: '',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`,
      role: 'user',
      website: '',
      location: '',
      twitter: '',
      github: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    db.data.users.push(newUser);
    await db.write();

    const token = generateToken(newUser.id);

    res.status(201).json({
      message: 'Registration successful',
      token,
      user: safeUser(newUser),
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ error: 'Server error during registration.' });
  }
};

// POST /api/auth/login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = db.data.users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      return res.status(400).json({ error: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Invalid email or password.' });
    }

    const token = generateToken(user.id);

    res.json({
      message: 'Login successful',
      token,
      user: safeUser(user),
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Server error during login.' });
  }
};

// GET /api/auth/me
export const getMe = async (req, res) => {
  try {
    const user = db.data.users.find(u => u.id === req.user.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found.' });
    }

    // Get user stats
    const blogs = db.data.blogs.filter(b => b.authorId === user.id);
    const publishedBlogs = blogs.filter(b => b.status === 'published');
    const draftBlogs = blogs.filter(b => b.status === 'draft');
    const totalLikes = db.data.likes.filter(l => publishedBlogs.some(b => b.id === l.blogId)).length;
    const totalComments = db.data.comments.filter(c => publishedBlogs.some(b => b.id === c.blogId)).length;
    const totalViews = publishedBlogs.reduce((sum, b) => sum + (b.views || 0), 0);

    res.json({
      user: safeUser(user),
      stats: {
        totalBlogs: blogs.length,
        publishedBlogs: publishedBlogs.length,
        draftBlogs: draftBlogs.length,
        totalLikes,
        totalComments,
        totalViews,
      },
    });
  } catch (error) {
    console.error('GetMe error:', error);
    res.status(500).json({ error: 'Server error.' });
  }
};
