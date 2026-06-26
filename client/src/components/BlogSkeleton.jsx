const BlogSkeleton = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="card overflow-hidden animate-pulse">
          <div className="aspect-[16/9] bg-gray-200 dark:bg-dark-800" />
          <div className="p-5">
            <div className="flex gap-3 mb-3">
              <div className="h-4 w-16 bg-gray-200 dark:bg-dark-800 rounded" />
              <div className="h-4 w-20 bg-gray-200 dark:bg-dark-800 rounded" />
            </div>
            <div className="h-5 w-full bg-gray-200 dark:bg-dark-800 rounded mb-2" />
            <div className="h-5 w-3/4 bg-gray-200 dark:bg-dark-800 rounded mb-3" />
            <div className="h-4 w-full bg-gray-100 dark:bg-dark-800/50 rounded mb-1" />
            <div className="h-4 w-2/3 bg-gray-100 dark:bg-dark-800/50 rounded mb-4" />
            <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-dark-800">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-gray-200 dark:bg-dark-800" />
                <div className="h-3 w-20 bg-gray-200 dark:bg-dark-800 rounded" />
              </div>
              <div className="flex gap-3">
                <div className="h-3 w-8 bg-gray-200 dark:bg-dark-800 rounded" />
                <div className="h-3 w-8 bg-gray-200 dark:bg-dark-800 rounded" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BlogSkeleton;
