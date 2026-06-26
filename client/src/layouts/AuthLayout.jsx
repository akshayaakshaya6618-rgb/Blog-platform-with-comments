import { Outlet, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import DarkModeToggle from '../components/DarkModeToggle';

const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-purple-50 dark:from-dark-950 dark:via-dark-900 dark:to-dark-950 flex items-center justify-center p-4">
      <div className="absolute top-4 right-4">
        <DarkModeToggle />
      </div>
      <motion.div
        className="w-full max-w-md"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        <div className="text-center mb-8">
          <NavLink to="/" className="text-3xl font-bold gradient-text">
            BlogVerse
          </NavLink>
          <p className="mt-2 text-dark-500 dark:text-dark-400">Your gateway to knowledge</p>
        </div>
        <div className="card p-8 shadow-soft-xl">
          <Outlet />
        </div>
      </motion.div>
    </div>
  );
};

export default AuthLayout;
