import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import blogService from '../services/blog.service';
import BlogCard from '../components/BlogCard';
import BlogSkeleton from '../components/BlogSkeleton';
import EmptyState from '../components/EmptyState';
import toast from 'react-hot-toast';

const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSearchResults = async () => {
      try {
        setLoading(true);
        const { data } = await blogService.getAll({ search: query, limit: 20 });
        setBlogs(data.blogs || data);
      } catch (error) {
        console.error('Error fetching search results:', error);
        toast.error('Search failed');
      } finally {
        setLoading(false);
      }
    };

    if (query) {
      fetchSearchResults();
    } else {
      setBlogs([]);
      setLoading(false);
    }
  }, [query]);

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-dark-900 dark:text-white">
          Search Results
        </h1>
        <p className="text-dark-500 dark:text-dark-400 text-sm mt-1">
          {query ? `Showing results for "${query}"` : 'Enter a query in the search bar above.'}
        </p>
      </div>

      {loading ? (
        <BlogSkeleton count={6} />
      ) : !query ? (
        <EmptyState title="Search something" description="Type your search query in the navbar search bar to find articles." />
      ) : blogs.length === 0 ? (
        <EmptyState
          title="No results found"
          description={`We couldn't find any articles matching "${query}". Try searching for other keywords.`}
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

export default Search;
