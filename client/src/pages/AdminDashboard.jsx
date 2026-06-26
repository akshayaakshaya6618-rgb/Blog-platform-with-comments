import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import userService from '../services/user.service';
import blogService from '../services/blog.service';
import StatsCard from '../components/StatsCard';
import Loader from '../components/Loader';
import {
  HiOutlineUsers,
  HiOutlineDocumentText,
  HiOutlineChatAlt,
  HiOutlineHeart,
  HiOutlineEye,
  HiOutlineShieldCheck,
  HiOutlineTrash,
  HiOutlineExternalLink,
} from 'react-icons/hi';
import { formatDateShort } from '../utils/helpers';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview'); // overview, users, posts
  const [adminData, setAdminData] = useState(null);
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      const { data } = await userService.getAdminStats();
      setAdminData(data);

      if (activeTab === 'users') {
        const { data: usersRes } = await userService.getAll();
        setUsers(usersRes.users || usersRes);
      } else if (activeTab === 'posts') {
        const { data: postsRes } = await blogService.getAll({ limit: 100 });
        setPosts(postsRes.blogs || postsRes);
      }
    } catch (error) {
      console.error('Error fetching admin data:', error);
      toast.error('Failed to load admin dashboard');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, [activeTab]);

  const handleDeleteUser = async (id, username) => {
    if (username === 'admin') {
      toast.error('Cannot delete the primary admin user');
      return;
    }
    if (!window.confirm(`Are you sure you want to delete the user @${username}? All their blogs and comments will be permanently deleted.`)) return;

    try {
      await userService.delete(id);
      toast.success('User deleted successfully');
      setUsers(users.filter((u) => u.id !== id));
    } catch (error) {
      toast.error('Failed to delete user');
    }
  };

  const handleDeletePost = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete the post: "${title}"?`)) return;

    try {
      await blogService.delete(id);
      toast.success('Article deleted successfully');
      setPosts(posts.filter((p) => p.id !== id));
    } catch (error) {
      toast.error('Failed to delete article');
    }
  };

  if (loading && !adminData) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <Loader size="lg" text="Loading admin center..." />
      </div>
    );
  }

  const { stats, recentBlogs, recentComments, recentUsers } = adminData || {};

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-dark-900 dark:text-white flex items-center gap-2">
          <HiOutlineShieldCheck className="w-8 h-8 text-primary-600 dark:text-primary-400" />
          Admin Dashboard
        </h1>
        <p className="text-dark-500 dark:text-dark-400 text-sm mt-1">
          Monitor system metrics, review articles, and manage user accounts.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 dark:border-dark-800">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-6 py-3 border-b-2 text-sm font-semibold transition-all ${
            activeTab === 'overview'
              ? 'border-primary-600 text-primary-600 dark:text-primary-400'
              : 'border-transparent text-dark-500 dark:text-dark-400 hover:text-dark-700 hover:border-gray-300'
          }`}
        >
          Overview
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`px-6 py-3 border-b-2 text-sm font-semibold transition-all ${
            activeTab === 'users'
              ? 'border-primary-600 text-primary-600 dark:text-primary-400'
              : 'border-transparent text-dark-500 dark:text-dark-400 hover:text-dark-700 hover:border-gray-300'
          }`}
        >
          Manage Users
        </button>
        <button
          onClick={() => setActiveTab('posts')}
          className={`px-6 py-3 border-b-2 text-sm font-semibold transition-all ${
            activeTab === 'posts'
              ? 'border-primary-600 text-primary-600 dark:text-primary-400'
              : 'border-transparent text-dark-500 dark:text-dark-400 hover:text-dark-700 hover:border-gray-300'
          }`}
        >
          Manage Articles
        </button>
      </div>

      {/* Tab Contents */}
      {activeTab === 'overview' && stats && (
        <div className="space-y-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            <StatsCard label="Total Users" value={stats.totalUsers} icon={HiOutlineUsers} color="primary" />
            <StatsCard label="Published Blogs" value={stats.totalBlogs} icon={HiOutlineDocumentText} color="green" />
            <StatsCard label="Draft Blogs" value={stats.totalDrafts} icon={HiOutlineDocumentText} color="amber" />
            <StatsCard label="Total Views" value={stats.totalViews} icon={HiOutlineEye} color="blue" />
            <StatsCard label="Total Comments" value={stats.totalComments} icon={HiOutlineChatAlt} color="purple" />
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Recent Signups */}
            <div className="card p-6 space-y-4">
              <h3 className="font-bold text-sm text-dark-900 dark:text-white uppercase tracking-wider">
                Recent Signups
              </h3>
              <div className="divide-y divide-gray-100 dark:divide-dark-800">
                {recentUsers?.map((u) => (
                  <div key={u.id} className="flex justify-between items-center py-3 first:pt-0 last:pb-0">
                    <div className="flex items-center gap-3">
                      <img src={u.avatar} alt={u.username} className="w-8 h-8 rounded-full object-cover" />
                      <div>
                        <p className="text-sm font-semibold text-dark-900 dark:text-white">
                          {u.firstName} {u.lastName}
                        </p>
                        <p className="text-xs text-dark-500">@{u.username}</p>
                      </div>
                    </div>
                    <span className="text-[10px] text-dark-400">Joined {formatDateShort(u.createdAt)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Publications */}
            <div className="card p-6 space-y-4">
              <h3 className="font-bold text-sm text-dark-900 dark:text-white uppercase tracking-wider">
                Recent Publications
              </h3>
              <div className="divide-y divide-gray-100 dark:divide-dark-800">
                {recentBlogs?.map((b) => (
                  <div key={b.id} className="flex justify-between items-center py-3 first:pt-0 last:pb-0 gap-4">
                    <div className="min-w-0 flex-1">
                      <NavLink
                        to={`/blogs/${b.id}`}
                        className="text-sm font-semibold text-dark-900 dark:text-white hover:text-primary-600 line-clamp-1"
                      >
                        {b.title}
                      </NavLink>
                      <p className="text-xs text-dark-500">by {b.authorName} in {b.category}</p>
                    </div>
                    <span className="text-[10px] text-dark-400 whitespace-nowrap">{formatDateShort(b.createdAt)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 dark:bg-dark-900/50 border-b border-gray-100 dark:border-dark-800 text-xs font-bold text-dark-500 uppercase tracking-wider">
                  <th className="p-4">User</th>
                  <th className="p-4">Username</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Role</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-dark-800 text-sm">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-gray-50/50 dark:hover:bg-dark-900/10">
                    <td className="p-4 flex items-center gap-3">
                      <img src={u.avatar} alt={u.username} className="w-8 h-8 rounded-full object-cover" />
                      <span className="font-semibold text-dark-900 dark:text-white">
                        {u.firstName} {u.lastName}
                      </span>
                    </td>
                    <td className="p-4 text-dark-600 dark:text-dark-300">@{u.username}</td>
                    <td className="p-4 text-dark-600 dark:text-dark-300">{u.email}</td>
                    <td className="p-4">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          u.role === 'admin'
                            ? 'bg-purple-50 dark:bg-purple-950/20 text-purple-600 dark:text-purple-400 border border-purple-100 dark:border-purple-900/30'
                            : 'bg-gray-100 dark:bg-dark-800 text-dark-600 dark:text-dark-400'
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleDeleteUser(u.id, u.username)}
                        disabled={u.role === 'admin'}
                        className="text-red-500 hover:text-red-600 p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/20 transition-all disabled:opacity-30 disabled:pointer-events-none"
                        title="Delete User"
                      >
                        <HiOutlineTrash className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'posts' && (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 dark:bg-dark-900/50 border-b border-gray-100 dark:border-dark-800 text-xs font-bold text-dark-500 uppercase tracking-wider">
                  <th className="p-4">Article</th>
                  <th className="p-4">Author</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Views / Likes</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-dark-800 text-sm">
                {posts.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50/50 dark:hover:bg-dark-900/10">
                    <td className="p-4">
                      <NavLink
                        to={`/blogs/${p.id}`}
                        className="font-semibold text-dark-900 dark:text-white hover:text-primary-600 line-clamp-1 flex items-center gap-1.5"
                      >
                        {p.title}
                        <HiOutlineExternalLink className="w-4 h-4 text-dark-400" />
                      </NavLink>
                      <span className="text-[10px] text-dark-400">Created {formatDateShort(p.createdAt)}</span>
                    </td>
                    <td className="p-4 text-dark-600 dark:text-dark-300">{p.authorName}</td>
                    <td className="p-4">
                      <span className="badge-primary text-[10px] py-0.5 px-2">{p.category}</span>
                    </td>
                    <td className="p-4 text-dark-600 dark:text-dark-300 font-medium">
                      {p.views || 0} views / {p.likeCount || 0} likes
                    </td>
                    <td className="p-4">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          p.status === 'published'
                            ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border border-emerald-100'
                            : 'bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 border border-amber-100'
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleDeletePost(p.id, p.title)}
                        className="text-red-500 hover:text-red-600 p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/20 transition-all"
                        title="Delete Article"
                      >
                        <HiOutlineTrash className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
