import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import blogService from '../services/blog.service';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import {
  HiOutlinePencilAlt,
  HiOutlineTrash,
  HiOutlineEye,
  HiOutlineHeart,
  HiOutlineChatAlt,
  HiPlus,
} from 'react-icons/hi';
import { formatDateShort } from '../utils/helpers';
import toast from 'react-hot-toast';

const MyPosts = () => {
  const { user } = useAuth();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all'); // all, published, draft

  const fetchBlogs = async () => {
    if (!user) return;
    try {
      setLoading(true);
      const params = activeTab !== 'all' ? { status: activeTab } : {};
      const { data } = await blogService.getUserBlogs(user.id, params);
      setBlogs(data.blogs || data);
    } catch (error) {
      console.error('Error fetching user blogs:', error);
      toast.error('Failed to load your posts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, [user, activeTab]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this article? This action is permanent.')) return;

    try {
      await blogService.delete(id);
      toast.success('Article deleted successfully');
      setBlogs(blogs.filter((b) => b.id !== id));
    } catch (error) {
      toast.error('Failed to delete post');
    }
  };

  const tabs = [
    { id: 'all', label: 'All Posts' },
    { id: 'published', label: 'Published' },
    { id: 'draft', label: 'Drafts' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-dark-900 dark:text-white">My Posts</h1>
          <p className="text-dark-500 dark:text-dark-400 text-sm mt-0.5">Manage your stories, drafts, and publication status.</p>
        </div>
        <NavLink to="/create" className="btn-primary text-sm gap-1.5 py-2.5 px-4 shadow-sm">
          <HiPlus className="w-4 h-4" />
          Create Post
        </NavLink>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 dark:border-dark-800">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2.5 border-b-2 text-sm font-semibold transition-all ${
              activeTab === tab.id
                ? 'border-primary-600 text-primary-600 dark:text-primary-400'
                : 'border-transparent text-dark-500 dark:text-dark-400 hover:text-dark-700 hover:border-gray-300 dark:hover:text-dark-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* List */}
      {loading ? (
        <div className="flex justify-center items-center min-h-[30vh]">
          <Loader size="md" text="Loading posts..." />
        </div>
      ) : blogs.length === 0 ? (
        <EmptyState
          title={`No ${activeTab === 'all' ? '' : activeTab} posts found`}
          description="Ready to share your stories with the world? Create a new blog post now!"
          action={{
            label: 'Create Post',
            onClick: () => (window.location.href = '/create'),
          }}
        />
      ) : (
        <div className="space-y-4">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="card p-5 flex flex-col md:flex-row gap-5 items-stretch md:items-center bg-white dark:bg-dark-900 border border-gray-100 dark:border-dark-800"
            >
              {/* Cover */}
              <img
                src={blog.coverImage}
                alt={blog.title}
                className="w-full md:w-28 h-36 md:h-20 rounded-xl object-cover flex-shrink-0"
              />

              {/* Body */}
              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="badge-primary text-[10px] py-0.5 px-2">{blog.category}</span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      blog.status === 'published'
                        ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/30'
                        : 'bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 border border-amber-100 dark:border-amber-900/30'
                    }`}
                  >
                    {blog.status}
                  </span>
                  <span className="text-[11px] text-dark-400 dark:text-dark-500">
                    Created {formatDateShort(blog.createdAt)}
                  </span>
                </div>
                <NavLink to={`/blogs/${blog.id}`}>
                  <h3 className="font-bold text-base text-dark-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors line-clamp-1">
                    {blog.title}
                  </h3>
                </NavLink>
                <div className="flex items-center gap-4 text-xs text-dark-500 dark:text-dark-400 font-medium">
                  <span className="flex items-center gap-1">
                    <HiOutlineEye className="w-4 h-4 text-dark-400" />
                    {blog.views || 0} views
                  </span>
                  <span className="flex items-center gap-1">
                    <HiOutlineHeart className="w-4 h-4 text-dark-400" />
                    {blog.likeCount || 0} likes
                  </span>
                  <span className="flex items-center gap-1">
                    <HiOutlineChatAlt className="w-4 h-4 text-dark-400" />
                    {blog.commentCount || 0} comments
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 flex-wrap md:flex-nowrap border-t md:border-t-0 pt-4 md:pt-0 border-gray-100 dark:border-dark-800">
                <NavLink
                  to={`/edit/${blog.id}`}
                  className="btn-secondary flex-1 md:flex-initial text-xs gap-1.5 py-2 px-3 justify-center"
                >
                  <HiOutlinePencilAlt className="w-4 h-4" />
                  Edit
                </NavLink>
                <button
                  onClick={() => handleDelete(blog.id)}
                  className="btn-secondary flex-1 md:flex-initial text-xs gap-1.5 py-2 px-3 text-red-600 border-red-100 dark:border-red-950/20 hover:bg-red-50 dark:hover:bg-red-950/10 justify-center"
                >
                  <HiOutlineTrash className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyPosts;
