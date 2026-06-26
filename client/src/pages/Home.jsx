import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineArrowRight, HiOutlineMail, HiOutlineArrowUp } from 'react-icons/hi';
import blogService from '../services/blog.service';
import BlogCard from '../components/BlogCard';
import CategoryCard from '../components/CategoryCard';
import BlogSkeleton from '../components/BlogSkeleton';
import toast from 'react-hot-toast';
import { formatDateShort } from '../utils/helpers';

const Home = () => {
  const [featuredBlogs, setFeaturedBlogs] = useState([]);
  const [latestBlogs, setLatestBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setLoading(true);
        const [featuredRes, latestRes, categoriesRes] = await Promise.all([
          blogService.getFeatured(),
          blogService.getAll({ limit: 6 }),
          blogService.getCategories(),
        ]);
        setFeaturedBlogs(featuredRes.data.featured || featuredRes.data);
        setLatestBlogs(latestRes.data.blogs || latestRes.data);
        setCategories(categoriesRes.data.categories || categoriesRes.data);
      } catch (error) {
        console.error('Error fetching home data:', error);
        toast.error('Failed to load home page content');
      } finally {
        setLoading(false);
      }
    };
    fetchHomeData();
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    toast.success('Successfully subscribed to newsletter!');
    setEmail('');
  };

  const featured = featuredBlogs[0] || latestBlogs[0];

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-900 via-indigo-900 to-dark-950 text-white p-8 md:p-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(99,102,241,0.15),transparent)] pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-6">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 backdrop-blur-md text-primary-200 border border-white/10"
          >
            ✨ The Future of Blogging
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold leading-tight tracking-tight"
          >
            Share Your Stories, <br />
            <span className="bg-gradient-to-r from-primary-400 via-pink-400 to-indigo-200 bg-clip-text text-transparent">
              Inspire the World
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-indigo-100/80 max-w-xl"
          >
            Discover deep-dives on development, design, tech, and productivity. Built for builders, writers, and thinkers.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <NavLink to="/blogs" className="btn-primary bg-white text-indigo-950 hover:bg-indigo-50 border-none px-6 py-3">
              Explore Articles
              <HiOutlineArrowRight className="w-4 h-4 text-indigo-950" />
            </NavLink>
            <NavLink to="/create" className="btn-secondary border-white/20 text-white hover:bg-white/10 px-6 py-3">
              Write a Post
            </NavLink>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-dark-900 dark:text-white">Popular Categories</h2>
            <p className="text-dark-500 dark:text-dark-400 text-sm mt-1">Browse articles by your favorite topic</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {loading
            ? Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="animate-pulse bg-gray-100 dark:bg-dark-800 h-24 rounded-2xl" />
              ))
            : categories.map((cat, i) => (
                <CategoryCard key={cat.id || cat.slug} category={cat} index={i} />
              ))}
        </div>
      </section>

      {/* Featured Post */}
      {!loading && featured && (
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-dark-900 dark:text-white">Featured Post</h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="group card overflow-hidden grid md:grid-cols-12 gap-0 border border-gray-100 dark:border-dark-800"
          >
            <div className="md:col-span-7 relative overflow-hidden aspect-[16/10] md:aspect-auto">
              <img
                src={featured.coverImage}
                alt={featured.title}
                className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4">
                <span className="badge-primary">{featured.category}</span>
              </div>
            </div>
            <div className="md:col-span-5 p-6 md:p-10 flex flex-col justify-between space-y-6 bg-white dark:bg-dark-900">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-xs text-dark-500 dark:text-dark-400">
                  <span>{featured.readingTime} min read</span>
                  <span>•</span>
                  <span>{formatDateShort(featured.publishedAt || featured.createdAt)}</span>
                </div>
                <NavLink to={`/blogs/${featured.id}`}>
                  <h3 className="text-xl md:text-3xl font-bold text-dark-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-3">
                    {featured.title}
                  </h3>
                </NavLink>
                <p className="text-dark-600 dark:text-dark-300 text-sm line-clamp-3">
                  {featured.excerpt || (featured.content && featured.content.replace(/<[^>]*>/g, '').substring(0, 180) + '...')}
                </p>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-gray-100 dark:border-dark-800">
                <NavLink to={`/author/${featured.authorId}`} className="flex items-center gap-3">
                  <img
                    src={featured.authorAvatar}
                    alt={featured.authorName}
                    className="w-9 h-9 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold text-dark-900 dark:text-white">{featured.authorName}</p>
                    <p className="text-xs text-dark-500">Author</p>
                  </div>
                </NavLink>
                <NavLink to={`/blogs/${featured.id}`} className="btn-primary text-sm gap-1.5 py-2">
                  Read More
                  <HiOutlineArrowRight className="w-4 h-4" />
                </NavLink>
              </div>
            </div>
          </motion.div>
        </section>
      )}

      {/* Latest Articles */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-dark-900 dark:text-white">Latest Articles</h2>
            <p className="text-dark-500 dark:text-dark-400 text-sm mt-1">Fresh articles straight from the press</p>
          </div>
          <NavLink to="/blogs" className="btn-ghost text-sm font-semibold gap-1 text-primary-600 dark:text-primary-400">
            View All
            <HiOutlineArrowRight className="w-4 h-4" />
          </NavLink>
        </div>

        {loading ? (
          <BlogSkeleton count={6} />
        ) : latestBlogs.length === 0 ? (
          <div className="text-center py-12 card">
            <p className="text-dark-500">No blogs found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestBlogs.map((blog, idx) => (
              <BlogCard key={blog.id} blog={blog} index={idx} />
            ))}
          </div>
        )}
      </section>

      {/* Newsletter */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-50 to-primary-50 dark:from-dark-900/50 dark:to-primary-950/20 border border-indigo-100/50 dark:border-dark-800 p-8 md:p-12 text-center max-w-4xl mx-auto">
        <div className="absolute -top-12 -left-12 w-48 h-48 bg-primary-200/20 dark:bg-primary-900/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-indigo-200/20 dark:bg-indigo-900/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-xl mx-auto space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold text-dark-900 dark:text-white">Keep Up to Date</h2>
          <p className="text-dark-600 dark:text-dark-300 text-sm md:text-base">
            Get the latest articles, guides, and tools sent right to your inbox. No spam, unsubscribe anytime.
          </p>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 pt-2">
            <div className="relative flex-grow">
              <HiOutlineMail className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400 w-5 h-5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white dark:bg-dark-900 border border-gray-200 dark:border-dark-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white"
              />
            </div>
            <button type="submit" className="btn-primary py-3 px-6 rounded-2xl flex-shrink-0">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
