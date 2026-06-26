import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

const CategoryCard = ({ category, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <NavLink
        to={`/blogs?category=${category.slug}`}
        className="card-hover p-5 flex items-center gap-4 group"
      >
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
          style={{ backgroundColor: `${category.color}15` }}
        >
          {category.icon}
        </div>
        <div className="min-w-0">
          <h3 className="font-semibold text-dark-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
            {category.name}
          </h3>
          <p className="text-sm text-dark-500 dark:text-dark-400">
            {category.blogCount || 0} articles
          </p>
        </div>
      </NavLink>
    </motion.div>
  );
};

export default CategoryCard;
