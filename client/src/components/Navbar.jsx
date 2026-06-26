import { useState, useRef, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import DarkModeToggle from './DarkModeToggle';
import {
  HiOutlineSearch,
  HiOutlineMenu,
  HiOutlineX,
  HiOutlinePencilAlt,
  HiOutlineUser,
  HiOutlineLogout,
  HiOutlineCog,
  HiOutlineBookmark,
  HiOutlineShieldCheck,
  HiOutlineViewGrid,
} from 'react-icons/hi';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const profileRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setIsMenuOpen(false);
    }
  };

  const handleLogout = () => {
    logout();
    setIsProfileOpen(false);
    navigate('/');
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/80 dark:bg-dark-900/80 backdrop-blur-xl shadow-soft border-b border-gray-100 dark:border-dark-800'
          : 'bg-white dark:bg-dark-950'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <NavLink to="/" className="text-2xl font-extrabold gradient-text flex-shrink-0">
            BlogVerse
          </NavLink>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive ? 'text-primary-600 bg-primary-50 dark:bg-primary-900/20' : 'text-dark-600 dark:text-dark-300 hover:bg-gray-100 dark:hover:bg-dark-800'
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/blogs"
              className={({ isActive }) =>
                `px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive ? 'text-primary-600 bg-primary-50 dark:bg-primary-900/20' : 'text-dark-600 dark:text-dark-300 hover:bg-gray-100 dark:hover:bg-dark-800'
                }`
              }
            >
              Explore
            </NavLink>
          </nav>

          {/* Desktop Search */}
          <form onSubmit={handleSearch} className="hidden lg:flex items-center flex-1 max-w-sm mx-6">
            <div className="relative w-full">
              <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
              <input
                type="text"
                placeholder="Search blogs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-all duration-200"
              />
            </div>
          </form>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <DarkModeToggle />

            {isAuthenticated ? (
              <>
                <NavLink to="/create" className="btn-primary text-sm gap-2">
                  <HiOutlinePencilAlt className="w-4 h-4" />
                  Write
                </NavLink>

                {/* Profile Dropdown */}
                <div className="relative" ref={profileRef}>
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center gap-2 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-dark-800 transition-all duration-200"
                  >
                    <img
                      src={user?.avatar}
                      alt={user?.username}
                      className="w-8 h-8 rounded-full object-cover border-2 border-gray-200 dark:border-dark-700"
                    />
                  </button>

                  <AnimatePresence>
                    {isProfileOpen && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 5 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 5 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 top-12 w-56 card shadow-soft-lg p-2"
                      >
                        <div className="px-3 py-2 border-b border-gray-100 dark:border-dark-800 mb-1">
                          <p className="font-semibold text-sm">{user?.firstName} {user?.lastName}</p>
                          <p className="text-xs text-dark-500 dark:text-dark-400">@{user?.username}</p>
                        </div>
                        <NavLink
                          to="/dashboard"
                          onClick={() => setIsProfileOpen(false)}
                          className="flex items-center gap-3 px-3 py-2 text-sm text-dark-600 dark:text-dark-300 hover:bg-gray-50 dark:hover:bg-dark-800 rounded-lg transition-colors"
                        >
                          <HiOutlineViewGrid className="w-4 h-4" />
                          Dashboard
                        </NavLink>
                        <NavLink
                          to="/dashboard/posts"
                          onClick={() => setIsProfileOpen(false)}
                          className="flex items-center gap-3 px-3 py-2 text-sm text-dark-600 dark:text-dark-300 hover:bg-gray-50 dark:hover:bg-dark-800 rounded-lg transition-colors"
                        >
                          <HiOutlinePencilAlt className="w-4 h-4" />
                          My Posts
                        </NavLink>
                        <NavLink
                          to="/dashboard/bookmarks"
                          onClick={() => setIsProfileOpen(false)}
                          className="flex items-center gap-3 px-3 py-2 text-sm text-dark-600 dark:text-dark-300 hover:bg-gray-50 dark:hover:bg-dark-800 rounded-lg transition-colors"
                        >
                          <HiOutlineBookmark className="w-4 h-4" />
                          Bookmarks
                        </NavLink>
                        <NavLink
                          to="/dashboard/profile"
                          onClick={() => setIsProfileOpen(false)}
                          className="flex items-center gap-3 px-3 py-2 text-sm text-dark-600 dark:text-dark-300 hover:bg-gray-50 dark:hover:bg-dark-800 rounded-lg transition-colors"
                        >
                          <HiOutlineUser className="w-4 h-4" />
                          Profile
                        </NavLink>
                        {user?.role === 'admin' && (
                          <NavLink
                            to="/dashboard/admin"
                            onClick={() => setIsProfileOpen(false)}
                            className="flex items-center gap-3 px-3 py-2 text-sm text-dark-600 dark:text-dark-300 hover:bg-gray-50 dark:hover:bg-dark-800 rounded-lg transition-colors"
                          >
                            <HiOutlineShieldCheck className="w-4 h-4" />
                            Admin
                          </NavLink>
                        )}
                        <div className="border-t border-gray-100 dark:border-dark-800 mt-1 pt-1">
                          <button
                            onClick={handleLogout}
                            className="flex items-center gap-3 px-3 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-colors w-full"
                          >
                            <HiOutlineLogout className="w-4 h-4" />
                            Logout
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <NavLink to="/login" className="btn-ghost text-sm">
                  Sign In
                </NavLink>
                <NavLink to="/register" className="btn-primary text-sm">
                  Get Started
                </NavLink>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <DarkModeToggle />
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-dark-800 transition-colors"
            >
              {isMenuOpen ? <HiOutlineX className="w-6 h-6" /> : <HiOutlineMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-t border-gray-100 dark:border-dark-800 bg-white dark:bg-dark-900 overflow-hidden"
          >
            <div className="container-custom py-4 space-y-3">
              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="relative">
                <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
                <input
                  type="text"
                  placeholder="Search blogs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30"
                />
              </form>

              <nav className="space-y-1">
                <NavLink to="/" onClick={() => setIsMenuOpen(false)} className="block px-4 py-2.5 rounded-xl text-sm font-medium text-dark-700 dark:text-dark-200 hover:bg-gray-50 dark:hover:bg-dark-800">
                  Home
                </NavLink>
                <NavLink to="/blogs" onClick={() => setIsMenuOpen(false)} className="block px-4 py-2.5 rounded-xl text-sm font-medium text-dark-700 dark:text-dark-200 hover:bg-gray-50 dark:hover:bg-dark-800">
                  Explore
                </NavLink>

                {isAuthenticated ? (
                  <>
                    <NavLink to="/create" onClick={() => setIsMenuOpen(false)} className="block px-4 py-2.5 rounded-xl text-sm font-medium text-dark-700 dark:text-dark-200 hover:bg-gray-50 dark:hover:bg-dark-800">
                      Write Post
                    </NavLink>
                    <NavLink to="/dashboard" onClick={() => setIsMenuOpen(false)} className="block px-4 py-2.5 rounded-xl text-sm font-medium text-dark-700 dark:text-dark-200 hover:bg-gray-50 dark:hover:bg-dark-800">
                      Dashboard
                    </NavLink>
                    <NavLink to="/dashboard/bookmarks" onClick={() => setIsMenuOpen(false)} className="block px-4 py-2.5 rounded-xl text-sm font-medium text-dark-700 dark:text-dark-200 hover:bg-gray-50 dark:hover:bg-dark-800">
                      Bookmarks
                    </NavLink>
                    <button onClick={handleLogout} className="block w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10">
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <NavLink to="/login" onClick={() => setIsMenuOpen(false)} className="block px-4 py-2.5 rounded-xl text-sm font-medium text-dark-700 dark:text-dark-200 hover:bg-gray-50 dark:hover:bg-dark-800">
                      Sign In
                    </NavLink>
                    <NavLink to="/register" onClick={() => setIsMenuOpen(false)} className="block px-4 py-2.5 rounded-xl text-sm font-medium text-primary-600">
                      Get Started
                    </NavLink>
                  </>
                )}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
