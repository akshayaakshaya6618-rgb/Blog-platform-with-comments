import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import userService from '../services/user.service';
import BlogCard from '../components/BlogCard';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import toast from 'react-hot-toast';

const Bookmarks = () => {
  const { user } = useAuth();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookmarks = async () => {
      if (!user) return;
      try {
        setLoading(true);
        const { data } = await userService.getBookmarks(user.id);
        setBlogs(data.blogs || data);
      } catch (error) {
        console.error('Error fetching bookmarked blogs:', error);
        toast.error('Failed to load bookmarks');
      } finally {
        setLoading(false);
      }
    };
    fetchBookmarks();
  }, [user]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-dark-900 dark:text-white">Bookmarks</h1>
        <p className="text-dark-500 dark:text-dark-400 text-sm mt-0.5 font-medium">Articles you saved to read later.</p>
      </div>

      {loading ? (
        <div className="flex justify-center items-center min-h-[30vh]">
          <Loader size="md" text="Loading saved articles..." />
        </div>
      ) : blogs.length === 0 ? (
        <EmptyState
          title="No bookmarked articles"
          description="Browse articles and save them to read them later when you have time."
          action={{
            label: 'Explore Articles',
            onClick: () => (window.location.href = '/blogs'),
          }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog, idx) => (
            <BlogCard key={blog.id} blog={blog} index={idx} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Bookmarks;
