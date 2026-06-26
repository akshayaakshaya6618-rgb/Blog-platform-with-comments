import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineHeart, HiOutlineChatAlt, HiOutlineClock, HiOutlineEye, HiOutlineArrowRight } from 'react-icons/hi';
import { formatDateShort, formatNumber, truncateText, stripHtml } from '../utils/helpers';

const BlogCard = ({ blog, index = 0 }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="card-hover group overflow-hidden"
    >
      {/* Cover Image */}
      <NavLink to={`/blogs/${blog.id}`} className="block relative overflow-hidden aspect-[16/9]">
        <img
          src={blog.coverImage}
          alt={blog.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 left-3">
          <span className="badge-primary text-xs">{blog.category}</span>
        </div>
      </NavLink>

      {/* Content */}
      <div className="p-5">
        {/* Meta */}
        <div className="flex items-center gap-3 text-xs text-dark-500 dark:text-dark-400 mb-3">
          <span className="flex items-center gap-1">
            <HiOutlineClock className="w-3.5 h-3.5" />
            {blog.readingTime} min read
          </span>
          <span>{formatDateShort(blog.publishedAt || blog.createdAt)}</span>
        </div>

        {/* Title */}
        <NavLink to={`/blogs/${blog.id}`}>
          <h3 className="text-lg font-semibold text-dark-900 dark:text-white mb-2 line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
            {blog.title}
          </h3>
        </NavLink>

        {/* Excerpt */}
        <p className="text-sm text-dark-500 dark:text-dark-400 line-clamp-2 mb-4">
          {truncateText(stripHtml(blog.excerpt || blog.content), 120)}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-dark-800">
          {/* Author */}
          <NavLink
            to={`/author/${blog.authorId}`}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <img
              src={blog.authorAvatar}
              alt={blog.authorName}
              className="w-7 h-7 rounded-full object-cover bg-primary-100"
            />
            <span className="text-xs font-medium text-dark-700 dark:text-dark-300">{blog.authorName}</span>
          </NavLink>

          {/* Stats */}
          <div className="flex items-center gap-3 text-xs text-dark-400 dark:text-dark-500">
            <span className="flex items-center gap-1">
              <HiOutlineHeart className="w-3.5 h-3.5" />
              {formatNumber(blog.likeCount || 0)}
            </span>
            <span className="flex items-center gap-1">
              <HiOutlineChatAlt className="w-3.5 h-3.5" />
              {formatNumber(blog.commentCount || 0)}
            </span>
            <span className="flex items-center gap-1">
              <HiOutlineEye className="w-3.5 h-3.5" />
              {formatNumber(blog.views || 0)}
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default BlogCard;
