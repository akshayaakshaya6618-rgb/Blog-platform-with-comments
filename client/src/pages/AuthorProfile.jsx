import { useState, useEffect } from 'react';
import { useParams, useNavigate, NavLink } from 'react-router-dom';
import userService from '../services/user.service';
import BlogCard from '../components/BlogCard';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import {
  HiOutlineGlobeAlt,
  HiOutlineMap,
  HiOutlineBookOpen,
  HiOutlineHeart,
  HiOutlineEye,
  HiOutlineChatAlt,
  HiOutlineArrowLeft,
} from 'react-icons/hi';
import { FaTwitter as FaTwitterIcon, FaGithub as FaGithubIcon } from 'react-icons/fa';
import toast from 'react-hot-toast';

const AuthorProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAuthorProfile = async () => {
      try {
        setLoading(true);
        const { data: profileData } = await userService.getOne(id);
        setData(profileData);
      } catch (error) {
        console.error('Error fetching author profile:', error);
        toast.error('Failed to load author profile');
        navigate('/');
      } finally {
        setLoading(false);
      }
    };
    fetchAuthorProfile();
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <Loader size="lg" text="Loading profile..." />
      </div>
    );
  }

  if (!data || !data.user) return null;

  const { user, blogs, stats } = data;

  return (
    <div className="space-y-8 pb-16">
      {/* Back Button */}
      <div>
        <button
          onClick={() => navigate(-1)}
          className="btn-ghost text-sm font-semibold gap-1.5 hover:text-primary-600 dark:hover:text-primary-400"
        >
          <HiOutlineArrowLeft className="w-4 h-4" />
          Back
        </button>
      </div>

      {/* Profile Header */}
      <div className="card p-6 md:p-8 bg-white dark:bg-dark-900 border border-gray-100 dark:border-dark-800 space-y-6">
        <div className="flex flex-col md:flex-row gap-6 items-center md:items-start text-center md:text-left">
          <img
            src={user.avatar}
            alt={user.username}
            className="w-24 h-24 rounded-full object-cover border-4 border-gray-100 dark:border-dark-850 shadow-sm bg-primary-100 flex-shrink-0"
          />
          <div className="space-y-3 flex-grow min-w-0">
            <div>
              <h1 className="text-2xl font-bold text-dark-900 dark:text-white">
                {user.firstName} {user.lastName}
              </h1>
              <p className="text-sm text-dark-500 dark:text-dark-400">@{user.username}</p>
            </div>

            <p className="text-sm text-dark-700 dark:text-dark-300 max-w-2xl">
              {user.bio || "This author hasn't written a biography yet."}
            </p>

            {/* Socials & Location */}
            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-xs font-semibold text-dark-500 dark:text-dark-400 pt-1">
              {user.location && (
                <span className="flex items-center gap-1">
                  <HiOutlineMap className="w-4 h-4 text-dark-400" />
                  {user.location}
                </span>
              )}
              {user.website && (
                <a
                  href={user.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  <HiOutlineGlobeAlt className="w-4 h-4 text-dark-400" />
                  Website
                </a>
              )}
              {user.twitter && (
                <a
                  href={`https://twitter.com/${user.twitter}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  <FaTwitterIcon className="w-3.5 h-3.5 text-dark-400" />
                  Twitter
                </a>
              )}
              {user.github && (
                <a
                  href={`https://github.com/${user.github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  <FaGithubIcon className="w-3.5 h-3.5 text-dark-400" />
                  GitHub
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-gray-100 dark:border-dark-800/80">
          <div className="text-center md:text-left">
            <p className="text-xs text-dark-500 dark:text-dark-400 uppercase tracking-wider font-semibold">Articles</p>
            <p className="text-2xl font-bold text-dark-900 dark:text-white mt-1">{stats?.totalBlogs || 0}</p>
          </div>
          <div className="text-center md:text-left">
            <p className="text-xs text-dark-500 dark:text-dark-400 uppercase tracking-wider font-semibold">Likes Received</p>
            <p className="text-2xl font-bold text-dark-900 dark:text-white mt-1">{stats?.totalLikes || 0}</p>
          </div>
          <div className="text-center md:text-left">
            <p className="text-xs text-dark-500 dark:text-dark-400 uppercase tracking-wider font-semibold">Comments</p>
            <p className="text-2xl font-bold text-dark-900 dark:text-white mt-1">{stats?.totalComments || 0}</p>
          </div>
          <div className="text-center md:text-left">
            <p className="text-xs text-dark-500 dark:text-dark-400 uppercase tracking-wider font-semibold">Total Views</p>
            <p className="text-2xl font-bold text-dark-900 dark:text-white mt-1">{stats?.totalViews || 0}</p>
          </div>
        </div>
      </div>

      {/* Author Blogs list */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold text-dark-900 dark:text-white">Articles by {user.firstName}</h2>

        {blogs.length === 0 ? (
          <EmptyState
            title="No articles published"
            description="This author hasn't published any articles yet. Check back later!"
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((blog, idx) => (
              <BlogCard key={blog.id} blog={blog} index={idx} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthorProfile;
