import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiSearch, HiChevronDown } from 'react-icons/hi';
import blogService from '../services/blog.service';
import BlogCard from '../components/BlogCard';
import BlogSkeleton from '../components/BlogSkeleton';
import Pagination from '../components/Pagination';
import EmptyState from '../components/EmptyState';
import toast from 'react-hot-toast';

const BlogList = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 9,
    total: 0,
    totalPages: 1,
  });

  // Filters state initialized from searchParams
  const searchVal = searchParams.get('search') || '';
  const categoryVal = searchParams.get('category') || '';
  const sortVal = searchParams.get('sort') || 'newest';
  const pageVal = parseInt(searchParams.get('page') || '1', 10);

  const [searchInput, setSearchInput] = useState(searchVal);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await blogService.getCategories();
        setCategories(data.categories || data);
      } catch (err) {
        console.error('Error fetching categories:', err);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const params = {
          page: pageVal,
          limit: pagination.limit,
          search: searchVal,
          category: categoryVal,
          sort: sortVal,
        };
        const { data } = await blogService.getAll(params);
        setBlogs(data.blogs || data);
        setPagination((prev) => ({
          ...prev,
          page: data.page || pageVal,
          totalPages: data.totalPages || 1,
          total: data.total || (data.blogs || data).length,
        }));
      } catch (err) {
        console.error('Error fetching blogs:', err);
        toast.error('Failed to load articles');
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, [pageVal, searchVal, categoryVal, sortVal]);

  const updateFilters = (newFilters) => {
    const nextParams = new URLSearchParams(searchParams);
    
    // Reset to page 1 on filter changes unless changing page directly
    if (!newFilters.page) {
      nextParams.set('page', '1');
    }

    Object.entries(newFilters).forEach(([key, val]) => {
      if (val === null || val === '') {
        nextParams.delete(key);
      } else {
        nextParams.set(key, val);
      }
    });

    setSearchParams(nextParams);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    updateFilters({ search: searchInput });
  };

  const handleCategorySelect = (slug) => {
    const currentCategory = categoryVal;
    const nextCategory = currentCategory === slug ? '' : slug;
    updateFilters({ category: nextCategory });
  };

  const clearFilters = () => {
    setSearchInput('');
    setSearchParams({});
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-dark-900 dark:text-white">All Articles</h1>
        <p className="text-dark-500 dark:text-dark-400 mt-2">Explore our collection of articles, tutorials, and thoughts.</p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
        {/* Search form */}
        <form onSubmit={handleSearchSubmit} className="relative flex-grow max-w-md">
          <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400 w-5 h-5" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search articles, tags, authors..."
            className="w-full pl-12 pr-4 py-2.5 rounded-2xl bg-white dark:bg-dark-900 border border-gray-200 dark:border-dark-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white"
          />
        </form>

        {/* Sort Select */}
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-dark-500 dark:text-dark-400 whitespace-nowrap">Sort by</span>
          <div className="relative">
            <select
              value={sortVal}
              onChange={(e) => updateFilters({ sort: e.target.value })}
              className="appearance-none bg-white dark:bg-dark-900 border border-gray-200 dark:border-dark-800 rounded-2xl pl-4 pr-10 py-2.5 text-sm font-medium focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white cursor-pointer"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="popular">Most Liked</option>
              <option value="views">Most Viewed</option>
            </select>
            <HiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-400 pointer-events-none w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap items-center gap-2 overflow-x-auto pb-2 border-b border-gray-100 dark:border-dark-800">
        <button
          onClick={() => updateFilters({ category: '' })}
          className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
            !categoryVal
              ? 'bg-primary-600 text-white'
              : 'bg-white dark:bg-dark-900 text-dark-600 dark:text-dark-400 hover:bg-gray-100 dark:hover:bg-dark-800 border border-gray-200 dark:border-dark-800'
          }`}
        >
          All Topics
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleCategorySelect(cat.slug)}
            className={`px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
              categoryVal === cat.slug
                ? 'bg-primary-600 text-white'
                : 'bg-white dark:bg-dark-900 text-dark-600 dark:text-dark-400 hover:bg-gray-100 dark:hover:bg-dark-800 border border-gray-200 dark:border-dark-800'
            }`}
          >
            <span>{cat.icon}</span>
            <span>{cat.name}</span>
          </button>
        ))}

        {(searchVal || categoryVal) && (
          <button
            onClick={clearFilters}
            className="text-xs font-semibold text-red-500 hover:text-red-600 flex items-center gap-1 ml-auto"
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* Blog Cards Grid */}
      {loading ? (
        <BlogSkeleton count={9} />
      ) : blogs.length === 0 ? (
        <EmptyState
          title="No articles found"
          description="Try adjusting your filters, searching for something else, or clearing your filters."
          action={{
            label: "Reset Filters",
            onClick: clearFilters
          }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog, idx) => (
            <BlogCard key={blog.id} blog={blog} index={idx} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {!loading && blogs.length > 0 && (
        <div className="flex justify-center pt-8">
          <Pagination
            currentPage={pageVal}
            totalPages={pagination.totalPages}
            onPageChange={(page) => updateFilters({ page })}
          />
        </div>
      )}
    </div>
  );
};

export default BlogList;
