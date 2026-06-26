import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import {
  HiOutlineHome,
  HiOutlineDocumentText,
  HiOutlineBookmark,
  HiOutlineUser,
  HiOutlineCog,
  HiOutlineLogout,
  HiOutlinePencilAlt,
  HiOutlineShieldCheck,
} from 'react-icons/hi';

const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { to: '/dashboard', icon: HiOutlineHome, label: 'Dashboard', end: true },
    { to: '/dashboard/posts', icon: HiOutlineDocumentText, label: 'My Posts' },
    { to: '/dashboard/bookmarks', icon: HiOutlineBookmark, label: 'Bookmarks' },
    { to: '/dashboard/profile', icon: HiOutlineUser, label: 'Edit Profile' },
  ];

  if (user?.role === 'admin') {
    navItems.push({ to: '/dashboard/admin', icon: HiOutlineShieldCheck, label: 'Admin Panel' });
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-950">
      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-dark-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-dark-800">
        <div className="container-custom flex items-center justify-between h-16">
          <NavLink to="/" className="text-xl font-bold gradient-text">
            BlogVerse
          </NavLink>
          <div className="flex items-center gap-3">
            <NavLink to="/create" className="btn-primary text-sm gap-2">
              <HiOutlinePencilAlt className="w-4 h-4" />
              <span className="hidden sm:inline">New Post</span>
            </NavLink>
            <NavLink to="/" className="btn-ghost text-sm">
              View Site
            </NavLink>
          </div>
        </div>
      </header>

      <div className="container-custom py-6 lg:py-8">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {/* Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="card p-4 lg:sticky lg:top-24">
              {/* User info */}
              <div className="flex items-center gap-3 p-3 mb-4">
                <img
                  src={user?.avatar}
                  alt={user?.username}
                  className="w-10 h-10 rounded-full object-cover bg-primary-100"
                />
                <div className="min-w-0">
                  <p className="font-semibold text-sm text-dark-900 dark:text-white truncate">
                    {user?.firstName} {user?.lastName}
                  </p>
                  <p className="text-xs text-dark-500 dark:text-dark-400 truncate">@{user?.username}</p>
                </div>
              </div>

              {/* Nav */}
              <nav className="space-y-1">
                {navItems.map(({ to, icon: Icon, label, end }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={end}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                        isActive
                          ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300'
                          : 'text-dark-600 dark:text-dark-400 hover:bg-gray-100 dark:hover:bg-dark-800'
                      }`
                    }
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    {label}
                  </NavLink>
                ))}

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-all duration-200 w-full"
                >
                  <HiOutlineLogout className="w-5 h-5 flex-shrink-0" />
                  Logout
                </button>
              </nav>
            </div>
          </aside>

          {/* Main content */}
          <motion.main
            className="flex-1 min-w-0"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Outlet />
          </motion.main>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
