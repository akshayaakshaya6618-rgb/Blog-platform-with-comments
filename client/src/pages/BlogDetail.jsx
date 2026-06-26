import { useState, useEffect } from 'react';
import { useParams, NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  HiOutlineHeart,
  HiHeart,
  HiOutlineBookmark,
  HiBookmark,
  HiOutlineEye,
  HiOutlineClock,
  HiOutlineChatAlt,
  HiOutlineArrowLeft,
  HiOutlineArrowRight,
  HiOutlinePencilAlt,
  HiOutlineTrash,
} from 'react-icons/hi';
import blogService from '../services/blog.service';
import { useAuth } from '../context/AuthContext';
import CommentSection from '../components/CommentSection';
import ShareButtons from '../components/ShareButtons';
import Loader from '../components/Loader';
import toast from 'react-hot-toast';
import { formatDate } from '../utils/helpers';

const BlogDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [liking, setLiking] = useState(false);
  const [bookmarking, setBookmarking] = useState(false);

  useEffect(() => {
    const fetchBlogDetails = async () => {
      try {
        setLoading(true);
        const { data: blogData } = await blogService.getOne(id);
        setData(blogData);
        // Increment view count asynchronously
        blogService.incrementView(blogData.blog.id).catch((err) => console.error('Failed to increment views', err));
      } catch (error) {
        console.error('Error fetching blog:', error);
        toast.error('Failed to load blog post');
        navigate('/blogs');
      } finally {
        setLoading(false);
      }
    };

    fetchBlogDetails();
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <Loader size="lg" text="Loading article..." />
      </div>
    );
  }

  if (!data || !data.blog) return null;

  const { blog, relatedBlogs, prevBlog, nextBlog } = data;
  const isOwner = user?.id === blog.authorId;
  const isAdmin = user?.role === 'admin';

  const handleLike = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to like this post');
      navigate('/login');
      return;
    }

    try {
      setLiking(true);
      const { data: likeData } = await blogService.toggleLike(blog.id);
      setData((prev) => ({
        ...prev,
        blog: {
          ...prev.blog,
          isLiked: likeData.liked,
          likeCount: likeData.likeCount,
        },
      }));
      if (likeData.liked) {
        toast.success('Liked!');
      }
    } catch (error) {
      toast.error('Failed to toggle like');
    } finally {
      setLiking(false);
    }
  };

  const handleBookmark = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to bookmark this post');
      navigate('/login');
      return;
    }

    try {
      setBookmarking(true);
      const { data: bookmarkData } = await blogService.toggleBookmark(blog.id);
      setData((prev) => ({
        ...prev,
        blog: {
          ...prev.blog,
          isBookmarked: bookmarkData.bookmarked,
        },
      }));
      toast.success(bookmarkData.bookmarked ? 'Bookmarked!' : 'Removed bookmark');
    } catch (error) {
      toast.error('Failed to toggle bookmark');
    } finally {
      setBookmarking(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this post? This cannot be undone.')) return;

    try {
      await blogService.delete(blog.id);
      toast.success('Post deleted successfully');
      navigate('/blogs');
    } catch (error) {
      toast.error('Failed to delete post');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 pb-16">
      {/* Back Button and Controls */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="btn-ghost text-sm font-semibold gap-1.5 hover:text-primary-600 dark:hover:text-primary-400"
        >
          <HiOutlineArrowLeft className="w-4 h-4" />
          Back
        </button>

        {(isOwner || isAdmin) && (
          <div className="flex items-center gap-2">
            <NavLink to={`/edit/${blog.id}`} className="btn-secondary text-sm gap-1.5 py-2">
              <HiOutlinePencilAlt className="w-4 h-4" />
              Edit
            </NavLink>
            <button onClick={handleDelete} className="btn-secondary text-sm gap-1.5 py-2 border-red-200 dark:border-red-900/50 hover:bg-red-50 dark:hover:bg-red-950/20 text-red-600 dark:text-red-400">
              <HiOutlineTrash className="w-4 h-4" />
              Delete
            </button>
          </div>
        )}
      </div>

      {/* Blog Article */}
      <article className="space-y-8">
        {/* Category and Title */}
        <div className="space-y-4 text-center md:text-left">
          <span className="badge-primary px-3 py-1 text-sm">{blog.category}</span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-dark-900 dark:text-white leading-tight">
            {blog.title}
          </h1>

          {/* Metadata */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-dark-500 dark:text-dark-400 pt-2">
            <NavLink
              to={`/author/${blog.authorId}`}
              className="flex items-center gap-2 font-medium text-dark-800 dark:text-dark-200 hover:text-primary-600 dark:hover:text-primary-400"
            >
              <img
                src={blog.author?.avatar}
                alt={blog.author?.username}
                className="w-7 h-7 rounded-full object-cover"
              />
              <span>{blog.author?.firstName} {blog.author?.lastName}</span>
            </NavLink>
            <span>•</span>
            <span className="flex items-center gap-1">
              <HiOutlineClock className="w-4 h-4" />
              {blog.readingTime} min read
            </span>
            <span>•</span>
            <span>{formatDate(blog.publishedAt || blog.createdAt)}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <HiOutlineEye className="w-4 h-4" />
              {blog.views || 0} views
            </span>
          </div>
        </div>

        {/* Cover Image */}
        <div className="overflow-hidden rounded-3xl aspect-[21/9] shadow-md border border-gray-100 dark:border-dark-800">
          <img
            src={blog.coverImage}
            alt={blog.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Floating / Inline Controls */}
        <div className="flex items-center justify-between py-4 border-y border-gray-100 dark:border-dark-800">
          <div className="flex items-center gap-4">
            <button
              onClick={handleLike}
              disabled={liking}
              className={`flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-full transition-all ${
                blog.isLiked
                  ? 'bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400'
                  : 'bg-gray-50 dark:bg-dark-900 text-dark-600 dark:text-dark-400 hover:bg-gray-100 dark:hover:bg-dark-800'
              }`}
            >
              {blog.isLiked ? <HiHeart className="w-5 h-5" /> : <HiOutlineHeart className="w-5 h-5" />}
              <span>{blog.likeCount || 0}</span>
            </button>

            <button
              onClick={handleBookmark}
              disabled={bookmarking}
              className={`flex items-center justify-center p-2.5 rounded-full transition-all ${
                blog.isBookmarked
                  ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                  : 'bg-gray-50 dark:bg-dark-900 text-dark-600 dark:text-dark-400 hover:bg-gray-100 dark:hover:bg-dark-800'
              }`}
              title={blog.isBookmarked ? 'Remove bookmark' : 'Bookmark article'}
            >
              {blog.isBookmarked ? <HiBookmark className="w-5 h-5" /> : <HiOutlineBookmark className="w-5 h-5" />}
            </button>
          </div>

          <ShareButtons title={blog.title} />
        </div>

        {/* Blog Content */}
        <div
          className="prose prose-lg dark:prose-invert max-w-none prose-primary"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />
      </article>

      {/* Author Bio Card */}
      <div className="card p-6 md:p-8 bg-gray-50 dark:bg-dark-900/40 border border-gray-100 dark:border-dark-800/80 flex flex-col md:flex-row gap-6 items-center md:items-start text-center md:text-left">
        <NavLink to={`/author/${blog.authorId}`}>
          <img
            src={blog.author?.avatar}
            alt={blog.author?.username}
            className="w-16 h-16 rounded-full object-cover hover:scale-105 transition-transform"
          />
        </NavLink>
        <div className="space-y-2 flex-1">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-2">
            <div>
              <NavLink
                to={`/author/${blog.authorId}`}
                className="text-lg font-bold text-dark-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400"
              >
                {blog.author?.firstName} {blog.author?.lastName}
              </NavLink>
              <p className="text-xs text-dark-500">@{blog.author?.username}</p>
            </div>
            <NavLink to={`/author/${blog.authorId}`} className="btn-secondary text-xs py-1.5 px-3">
              View Profile
            </NavLink>
          </div>
          <p className="text-sm text-dark-600 dark:text-dark-300 max-w-xl">
            {blog.author?.bio || "This author hasn't written a biography yet."}
          </p>
        </div>
      </div>

      {/* Navigation: Prev / Next */}
      <div className="grid grid-cols-2 gap-4 border-t border-gray-100 dark:border-dark-800 pt-8">
        <div>
          {prevBlog && (
            <NavLink
              to={`/blogs/${prevBlog.id}`}
              className="flex flex-col gap-1 text-left group"
            >
              <span className="text-xs text-dark-400 dark:text-dark-500 font-semibold flex items-center gap-1">
                <HiOutlineArrowLeft className="w-3 h-3" /> PREVIOUS
              </span>
              <span className="text-sm font-semibold text-dark-800 dark:text-dark-200 group-hover:text-primary-600 dark:group-hover:text-primary-400 line-clamp-1">
                {prevBlog.title}
              </span>
            </NavLink>
          )}
        </div>
        <div className="text-right">
          {nextBlog && (
            <NavLink
              to={`/blogs/${nextBlog.id}`}
              className="flex flex-col gap-1 text-right group"
            >
              <span className="text-xs text-dark-400 dark:text-dark-500 font-semibold flex items-center gap-1 justify-end">
                NEXT <HiOutlineArrowRight className="w-3 h-3" />
              </span>
              <span className="text-sm font-semibold text-dark-800 dark:text-dark-200 group-hover:text-primary-600 dark:group-hover:text-primary-400 line-clamp-1">
                {nextBlog.title}
              </span>
            </NavLink>
          )}
        </div>
      </div>

      {/* Comments Section */}
      <div className="border-t border-gray-100 dark:border-dark-800 pt-10">
        <CommentSection blogId={blog.id} />
      </div>

      {/* Related Blogs Section */}
      {relatedBlogs && relatedBlogs.length > 0 && (
        <div className="border-t border-gray-100 dark:border-dark-800 pt-10 space-y-6">
          <h3 className="text-xl font-bold text-dark-900 dark:text-white">Related Articles</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedBlogs.map((rBlog) => (
              <div key={rBlog.id} className="card overflow-hidden group">
                <NavLink to={`/blogs/${rBlog.id}`} className="block relative aspect-[16/10] overflow-hidden">
                  <img
                    src={rBlog.coverImage}
                    alt={rBlog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-350"
                  />
                </NavLink>
                <div className="p-4 space-y-2">
                  <span className="badge-primary text-[10px]">{rBlog.category}</span>
                  <NavLink to={`/blogs/${rBlog.id}`}>
                    <h4 className="font-semibold text-dark-900 dark:text-white text-sm line-clamp-2 hover:text-primary-600 dark:hover:text-primary-400">
                      {rBlog.title}
                    </h4>
                  </NavLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default BlogDetail;
