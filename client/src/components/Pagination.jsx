import { HiOutlineChevronLeft, HiOutlineChevronRight } from 'react-icons/hi';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let end = Math.min(totalPages, start + maxVisible - 1);

    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <div className="flex items-center justify-center gap-2 mt-8">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="p-2 rounded-xl border border-gray-200 dark:border-dark-700 text-dark-600 dark:text-dark-300 hover:bg-gray-50 dark:hover:bg-dark-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <HiOutlineChevronLeft className="w-5 h-5" />
      </button>

      {getPageNumbers().map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`w-10 h-10 rounded-xl text-sm font-medium transition-all duration-200 ${
            page === currentPage
              ? 'bg-primary-600 text-white shadow-sm'
              : 'text-dark-600 dark:text-dark-300 hover:bg-gray-50 dark:hover:bg-dark-800 border border-gray-200 dark:border-dark-700'
          }`}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="p-2 rounded-xl border border-gray-200 dark:border-dark-700 text-dark-600 dark:text-dark-300 hover:bg-gray-50 dark:hover:bg-dark-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <HiOutlineChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
};

export default Pagination;
