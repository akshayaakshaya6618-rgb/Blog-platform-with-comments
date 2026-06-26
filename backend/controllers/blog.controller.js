import { nanoid } from 'nanoid';
import db from '../database/db.js';

const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

// GET /api/blogs
export const getBlogs = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      search = '',
      category = '',
      tag = '',
      author = '',
      sort = 'newest',
      status = 'published',
    } = req.query;

    let blogs = [...db.data.blogs];

    // Filter by status (only admins and owners can see drafts)
    if (status === 'published') {
      blogs = blogs.filter(b => b.status === 'published');
    } else if (req.user) {
      blogs = blogs.filter(b => b.authorId === req.user.id);
    }

    // Search
    if (search) {
      const s = search.toLowerCase();
      blogs = blogs.filter(b =>
        b.title.toLowerCase().includes(s) ||
        b.excerpt.toLowerCase().includes(s) ||
        b.authorName.toLowerCase().includes(s) ||
        b.category.toLowerCase().includes(s) ||
        b.tags.some(t => t.toLowerCase().includes(s))
      );
    }

    // Filter by category
    if (category) {
      blogs = blogs.filter(b => b.category.toLowerCase() === category.toLowerCase() || b.categoryId === category);
    }

    // Filter by tag
    if (tag) {
      blogs = blogs.filter(b => b.tags.some(t => t.toLowerCase() === tag.toLowerCase()));
    }

    // Filter by author
    if (author) {
      blogs = blogs.filter(b => b.authorId === author);
    }

    // Add like & comment counts
    blogs = blogs.map(blog => ({
      ...blog,
      likeCount: db.data.likes.filter(l => l.blogId === blog.id).length,
      commentCount: db.data.comments.filter(c => c.blogId === blog.id).length,
    }));

    // Sort
    switch (sort) {
      case 'oldest':
        blogs.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      case 'popular':
        blogs.sort((a, b) => b.likeCount - a.likeCount);
        break;
      case 'views':
        blogs.sort((a, b) => (b.views || 0) - (a.views || 0));
        break;
      case 'comments':
        blogs.sort((a, b) => b.commentCount - a.commentCount);
        break;
      case 'newest':
      default:
        blogs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
    }

    // Pagination
    const total = blogs.length;
    const totalPages = Math.ceil(total / parseInt(limit));
    const currentPage = parseInt(page);
    const startIndex = (currentPage - 1) * parseInt(limit);
    const endIndex = startIndex + parseInt(limit);
    const paginatedBlogs = blogs.slice(startIndex, endIndex);

    res.json({
      blogs: paginatedBlogs,
      pagination: {
        currentPage,
        totalPages,
        total,
        hasMore: currentPage < totalPages,
      },
    });
  } catch (error) {
    console.error('GetBlogs error:', error);
    res.status(500).json({ error: 'Server error fetching blogs.' });
  }
};

// GET /api/blogs/featured
export const getFeaturedBlogs = async (req, res) => {
  try {
    let blogs = db.data.blogs.filter(b => b.status === 'published');

    blogs = blogs.map(blog => ({
      ...blog,
      likeCount: db.data.likes.filter(l => l.blogId === blog.id).length,
      commentCount: db.data.comments.filter(c => c.blogId === blog.id).length,
    }));

    // Featured: top by views
    const featured = [...blogs].sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 3);

    // Trending: top by likes
    const trending = [...blogs].sort((a, b) => b.likeCount - a.likeCount).slice(0, 6);

    // Latest
    const latest = [...blogs].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 6);

    res.json({ featured, trending, latest });
  } catch (error) {
    console.error('GetFeaturedBlogs error:', error);
    res.status(500).json({ error: 'Server error.' });
  }
};

// GET /api/blogs/:id
export const getBlog = async (req, res) => {
  try {
    const blog = db.data.blogs.find(b => b.id === req.params.id || b.slug === req.params.id);
    if (!blog) {
      return res.status(404).json({ error: 'Blog not found.' });
    }

    // Get author info
    const author = db.data.users.find(u => u.id === blog.authorId);
    const authorInfo = author ? {
      id: author.id,
      firstName: author.firstName,
      lastName: author.lastName,
      username: author.username,
      avatar: author.avatar,
      bio: author.bio,
    } : null;

    // Get counts
    const likeCount = db.data.likes.filter(l => l.blogId === blog.id).length;
    const commentCount = db.data.comments.filter(c => c.blogId === blog.id).length;

    // Check if current user liked/bookmarked
    let isLiked = false;
    let isBookmarked = false;
    if (req.user) {
      isLiked = db.data.likes.some(l => l.blogId === blog.id && l.userId === req.user.id);
      isBookmarked = db.data.bookmarks.some(b => b.blogId === blog.id && b.userId === req.user.id);
    }

    // Get related blogs (same category, excluding current)
    const relatedBlogs = db.data.blogs
      .filter(b => b.categoryId === blog.categoryId && b.id !== blog.id && b.status === 'published')
      .slice(0, 3)
      .map(b => ({
        ...b,
        likeCount: db.data.likes.filter(l => l.blogId === b.id).length,
        commentCount: db.data.comments.filter(c => c.blogId === b.id).length,
      }));

    // Get prev/next blogs
    const publishedBlogs = db.data.blogs
      .filter(b => b.status === 'published')
      .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    const currentIndex = publishedBlogs.findIndex(b => b.id === blog.id);
    const prevBlog = currentIndex > 0 ? { id: publishedBlogs[currentIndex - 1].id, title: publishedBlogs[currentIndex - 1].title } : null;
    const nextBlog = currentIndex < publishedBlogs.length - 1 ? { id: publishedBlogs[currentIndex + 1].id, title: publishedBlogs[currentIndex + 1].title } : null;

    res.json({
      blog: {
        ...blog,
        likeCount,
        commentCount,
        isLiked,
        isBookmarked,
        author: authorInfo,
      },
      relatedBlogs,
      prevBlog,
      nextBlog,
    });
  } catch (error) {
    console.error('GetBlog error:', error);
    res.status(500).json({ error: 'Server error fetching blog.' });
  }
};

// POST /api/blogs
export const createBlog = async (req, res) => {
  try {
    const { title, content, excerpt, coverImage, categoryId, tags, status } = req.body;

    const category = db.data.categories.find(c => c.id === categoryId);
    const user = db.data.users.find(u => u.id === req.user.id);

    const wordCount = content.replace(/<[^>]*>/g, '').split(/\s+/).length;
    const readingTime = Math.max(1, Math.ceil(wordCount / 200));

    const newBlog = {
      id: `blog-${nanoid(10)}`,
      title,
      slug: slugify(title) + '-' + nanoid(6),
      content,
      excerpt: excerpt || title,
      coverImage: coverImage || '',
      categoryId: categoryId || '',
      category: category ? category.name : '',
      tags: tags || [],
      authorId: req.user.id,
      authorName: user ? `${user.firstName} ${user.lastName}` : req.user.username,
      authorAvatar: user ? user.avatar : '',
      status: status || 'draft',
      readingTime,
      views: 0,
      publishedAt: status === 'published' ? new Date().toISOString() : null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    db.data.blogs.push(newBlog);
    await db.write();

    res.status(201).json({
      message: 'Blog created successfully',
      blog: {
        ...newBlog,
        likeCount: 0,
        commentCount: 0,
      },
    });
  } catch (error) {
    console.error('CreateBlog error:', error);
    res.status(500).json({ error: 'Server error creating blog.' });
  }
};

// PUT /api/blogs/:id
export const updateBlog = async (req, res) => {
  try {
    const blogIndex = db.data.blogs.findIndex(b => b.id === req.params.id);
    if (blogIndex === -1) {
      return res.status(404).json({ error: 'Blog not found.' });
    }

    const blog = db.data.blogs[blogIndex];

    // Check ownership
    if (blog.authorId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized to edit this blog.' });
    }

    const { title, content, excerpt, coverImage, categoryId, tags, status } = req.body;
    const category = categoryId ? db.data.categories.find(c => c.id === categoryId) : null;

    const wordCount = (content || blog.content).replace(/<[^>]*>/g, '').split(/\s+/).length;
    const readingTime = Math.max(1, Math.ceil(wordCount / 200));

    const updatedBlog = {
      ...blog,
      title: title || blog.title,
      slug: title ? slugify(title) + '-' + nanoid(6) : blog.slug,
      content: content || blog.content,
      excerpt: excerpt || blog.excerpt,
      coverImage: coverImage !== undefined ? coverImage : blog.coverImage,
      categoryId: categoryId || blog.categoryId,
      category: category ? category.name : blog.category,
      tags: tags || blog.tags,
      status: status || blog.status,
      readingTime,
      publishedAt: status === 'published' && !blog.publishedAt ? new Date().toISOString() : blog.publishedAt,
      updatedAt: new Date().toISOString(),
    };

    db.data.blogs[blogIndex] = updatedBlog;
    await db.write();

    res.json({
      message: 'Blog updated successfully',
      blog: updatedBlog,
    });
  } catch (error) {
    console.error('UpdateBlog error:', error);
    res.status(500).json({ error: 'Server error updating blog.' });
  }
};

// DELETE /api/blogs/:id
export const deleteBlog = async (req, res) => {
  try {
    const blogIndex = db.data.blogs.findIndex(b => b.id === req.params.id);
    if (blogIndex === -1) {
      return res.status(404).json({ error: 'Blog not found.' });
    }

    const blog = db.data.blogs[blogIndex];

    // Check ownership or admin
    if (blog.authorId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized to delete this blog.' });
    }

    // Remove blog
    db.data.blogs.splice(blogIndex, 1);

    // Remove associated comments, likes, bookmarks
    db.data.comments = db.data.comments.filter(c => c.blogId !== req.params.id);
    db.data.likes = db.data.likes.filter(l => l.blogId !== req.params.id);
    db.data.bookmarks = db.data.bookmarks.filter(b => b.blogId !== req.params.id);

    await db.write();

    res.json({ message: 'Blog deleted successfully' });
  } catch (error) {
    console.error('DeleteBlog error:', error);
    res.status(500).json({ error: 'Server error deleting blog.' });
  }
};

// POST /api/blogs/:id/like
export const toggleLike = async (req, res) => {
  try {
    const blog = db.data.blogs.find(b => b.id === req.params.id);
    if (!blog) {
      return res.status(404).json({ error: 'Blog not found.' });
    }

    const existingLikeIndex = db.data.likes.findIndex(
      l => l.blogId === req.params.id && l.userId === req.user.id
    );

    let isLiked;
    if (existingLikeIndex > -1) {
      db.data.likes.splice(existingLikeIndex, 1);
      isLiked = false;
    } else {
      db.data.likes.push({
        id: `like-${nanoid(10)}`,
        userId: req.user.id,
        blogId: req.params.id,
        createdAt: new Date().toISOString(),
      });
      isLiked = true;
    }

    await db.write();

    const likeCount = db.data.likes.filter(l => l.blogId === req.params.id).length;

    res.json({ isLiked, likeCount });
  } catch (error) {
    console.error('ToggleLike error:', error);
    res.status(500).json({ error: 'Server error.' });
  }
};

// POST /api/blogs/:id/bookmark
export const toggleBookmark = async (req, res) => {
  try {
    const blog = db.data.blogs.find(b => b.id === req.params.id);
    if (!blog) {
      return res.status(404).json({ error: 'Blog not found.' });
    }

    const existingIndex = db.data.bookmarks.findIndex(
      b => b.blogId === req.params.id && b.userId === req.user.id
    );

    let isBookmarked;
    if (existingIndex > -1) {
      db.data.bookmarks.splice(existingIndex, 1);
      isBookmarked = false;
    } else {
      db.data.bookmarks.push({
        id: `bookmark-${nanoid(10)}`,
        userId: req.user.id,
        blogId: req.params.id,
        createdAt: new Date().toISOString(),
      });
      isBookmarked = true;
    }

    await db.write();

    res.json({ isBookmarked });
  } catch (error) {
    console.error('ToggleBookmark error:', error);
    res.status(500).json({ error: 'Server error.' });
  }
};

// POST /api/blogs/:id/view
export const incrementView = async (req, res) => {
  try {
    const blogIndex = db.data.blogs.findIndex(b => b.id === req.params.id);
    if (blogIndex === -1) {
      return res.status(404).json({ error: 'Blog not found.' });
    }

    db.data.blogs[blogIndex].views = (db.data.blogs[blogIndex].views || 0) + 1;
    await db.write();

    res.json({ views: db.data.blogs[blogIndex].views });
  } catch (error) {
    console.error('IncrementView error:', error);
    res.status(500).json({ error: 'Server error.' });
  }
};

// GET /api/blogs/categories
export const getCategories = async (req, res) => {
  try {
    const categories = db.data.categories.map(cat => {
      const blogCount = db.data.blogs.filter(
        b => b.categoryId === cat.id && b.status === 'published'
      ).length;
      return { ...cat, blogCount };
    });

    res.json({ categories });
  } catch (error) {
    console.error('GetCategories error:', error);
    res.status(500).json({ error: 'Server error.' });
  }
};

// GET /api/blogs/user/:userId
export const getUserBlogs = async (req, res) => {
  try {
    const { status = 'all' } = req.query;
    let blogs = db.data.blogs.filter(b => b.authorId === req.params.userId);

    if (status !== 'all') {
      blogs = blogs.filter(b => b.status === status);
    }

    blogs = blogs
      .map(blog => ({
        ...blog,
        likeCount: db.data.likes.filter(l => l.blogId === blog.id).length,
        commentCount: db.data.comments.filter(c => c.blogId === blog.id).length,
      }))
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json({ blogs });
  } catch (error) {
    console.error('GetUserBlogs error:', error);
    res.status(500).json({ error: 'Server error.' });
  }
};
