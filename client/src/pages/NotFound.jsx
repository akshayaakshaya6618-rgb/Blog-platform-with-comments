import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineArrowLeft, HiOutlineHome } from 'react-icons/hi';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-950 flex flex-col items-center justify-center p-6 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md space-y-6"
      >
        {/* Animated 404 Graphic */}
        <h1 className="text-9xl font-extrabold text-primary-600 dark:text-primary-400 tracking-widest drop-shadow-md">
          404
        </h1>

        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-dark-900 dark:text-white">Page Not Found</h2>
          <p className="text-sm text-dark-500 dark:text-dark-400">
            The page you are looking for doesn't exist or has been moved.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
          <NavLink to="/" className="btn-primary text-sm gap-2 py-3 px-6 shadow-sm">
            <HiOutlineHome className="w-5 h-5" />
            Back to Home
          </NavLink>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;
