import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import blogService from '../services/blog.service';
import StatsCard from '../components/StatsCard';
import Loader from '../components/Loader';
import {
  HiOutlineDocumentText,
  HiOutlineHeart,
  HiOutlineChatAlt,
  HiOutlineEye,
  HiOutlinePencilAlt,
  HiOutlineUserCircle,
  HiOutlineShieldCheck,
  HiOutlineBookmark,
} from 'react-icons/hi';
import { formatDateShort } from '../utils/helpers';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user, stats, refreshStats } = useAuth();
  const [recentBlogs, setRecentBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!user) return;
      try {
        setLoading(true);
        // Refresh the user stats to get latest data from backend
        await refreshStats();
        
        // Fetch user's blogs
        const { data } = await blogService.getUserBlogs(user.id);
        // Take top 4 recent blogs
        setRecentBlogs((data.blogs || data).slice(0, 4));
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        toast.error('Failed to load recent posts');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user, refreshStats]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[40vh]">
        <Loader size="md" text="Loading dashboard..." />
      </div>
    );
  }

  // Fallback stats values if undefined
  const totalBlogs = stats?.totalBlogs || 0;
  const totalViews = stats?.totalViews || 0;
  const totalLikes = stats?.totalLikes || 0;
  const totalComments = stats?.totalComments || 0;
  const publishedBlogs = stats?.publishedBlogs || 0;
  const draftBlogs = stats?.draftBlogs || 0;

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-dark-900 dark:text-white">
          Welcome back, {user?.firstName}!
        </h1>
        <p className="text-dark-500 dark:text-dark-400 text-sm mt-1">
          Here is how your articles are performing.
        </p>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          label="Total Posts"
          value={totalBlogs}
          icon={HiOutlineDocumentText}
          color="primary"
        />
        <StatsCard
          label="Total Views"
          value={totalViews}
          icon={HiOutlineEye}
          color="blue"
        />
        <StatsCard
          label="Total Likes"
          value={totalLikes}
          icon={HiOutlineHeart}
          color="red"
        />
        <StatsCard
          label="Total Comments"
          value={totalComments}
          icon={HiOutlineChatAlt}
          color="green"
        />
      </div>

      {/* Main Grid: Actions & Recent Posts */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Posts List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold text-dark-900 dark:text-white">Recent Posts</h2>
            <NavLink
              to="/dashboard/posts"
              className="text-xs font-semibold text-primary-600 dark:text-primary-400 hover:underline"
            >
              Manage all posts
            </NavLink>
          </div>

          {recentBlogs.length === 0 ? (
            <div className="card p-8 text-center bg-white dark:bg-dark-900 border border-gray-100 dark:border-dark-800">
              <p className="text-dark-500 dark:text-dark-400 text-sm mb-4">
                You haven't written any posts yet.
              </p>
              <NavLink to="/create" className="btn-primary text-sm gap-2">
                <HiOutlinePencilAlt className="w-4 h-4" />
                Write Your First Post
              </NavLink>
            </div>
          ) : (
            <div className="space-y-3">
              {recentBlogs.map((blog) => (
                <div
                  key={blog.id}
                  className="card p-4 flex gap-4 items-center bg-white dark:bg-dark-900 border border-gray-100 dark:border-dark-800"
                >
                  <img
                    src={blog.coverImage}
                    alt={blog.title}
                    className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1">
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
                    </div>
                    <NavLink to={`/blogs/${blog.id}`}>
                      <h3 className="font-semibold text-sm text-dark-900 dark:text-white truncate hover:text-primary-600 transition-colors">
                        {blog.title}
                      </h3>
                    </NavLink>
                    <p className="text-xs text-dark-500 mt-0.5">
                      Created {formatDateShort(blog.createdAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-dark-400 dark:text-dark-500 font-medium">
                    <span className="flex items-center gap-1">
                      <HiOutlineEye className="w-3.5 h-3.5" />
                      {blog.views || 0}
                    </span>
                    <span className="flex items-center gap-1">
                      <HiOutlineHeart className="w-3.5 h-3.5" />
                      {blog.likeCount || 0}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar Actions & Summary */}
        <div className="space-y-6">
          <div className="card p-6 space-y-4">
            <h2 className="text-sm font-bold text-dark-900 dark:text-white uppercase tracking-wider">
              Quick Actions
            </h2>
            <div className="grid gap-2">
              <NavLink to="/create" className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-dark-800 text-sm font-semibold text-dark-700 dark:text-dark-300 border border-gray-100 dark:border-dark-800 transition-all">
                <HiOutlinePencilAlt className="w-5 h-5 text-primary-500" />
                Write New Post
              </NavLink>
              <NavLink to="/dashboard/profile" className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-dark-800 text-sm font-semibold text-dark-700 dark:text-dark-300 border border-gray-100 dark:border-dark-800 transition-all">
                <HiOutlineUserCircle className="w-5 h-5 text-indigo-500" />
                Edit Profile Settings
              </NavLink>
              <NavLink to="/dashboard/bookmarks" className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-dark-800 text-sm font-semibold text-dark-700 dark:text-dark-300 border border-gray-100 dark:border-dark-800 transition-all">
                <HiOutlineBookmark className="w-5 h-5 text-rose-500" />
                Saved Bookmarks
              </NavLink>
              {user?.role === 'admin' && (
                <NavLink to="/dashboard/admin" className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-dark-800 text-sm font-semibold text-dark-700 dark:text-dark-300 border border-gray-100 dark:border-dark-800 transition-all bg-primary-500/5">
                  <HiOutlineShieldCheck className="w-5 h-5 text-emerald-500" />
                  Admin Controls
                </NavLink>
              )}
            </div>
          </div>

          {/* Quick breakdown card */}
          <div className="card p-6 bg-gradient-to-br from-indigo-900 to-dark-950 text-white space-y-4">
            <h3 className="font-bold text-sm uppercase tracking-wider text-indigo-200">
              Status Summary
            </h3>
            <div className="flex justify-between items-center">
              <span className="text-xs text-indigo-100/70 font-semibold">Published Blogs</span>
              <span className="text-lg font-bold text-white">{publishedBlogs}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-indigo-100/70 font-semibold">Draft Blogs</span>
              <span className="text-lg font-bold text-white">{draftBlogs}</span>
            </div>
            <div className="h-px bg-white/10 my-2" />
            <div className="text-[11px] text-indigo-200/60 leading-relaxed">
              * To change status of a post, edit it and switch between draft/publish status before saving.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
