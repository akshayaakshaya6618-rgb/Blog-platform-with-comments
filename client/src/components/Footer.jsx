import { NavLink } from 'react-router-dom';
import { HiOutlineHeart, HiOutlineMail } from 'react-icons/hi';
import { FaGithub, FaTwitter, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-50 dark:bg-dark-900 border-t border-gray-200 dark:border-dark-800">
      <div className="container-custom py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <NavLink to="/" className="text-2xl font-extrabold gradient-text">
              BlogVerse
            </NavLink>
            <p className="mt-3 text-sm text-dark-500 dark:text-dark-400 leading-relaxed">
              A modern blogging platform for developers and tech enthusiasts. Share your knowledge, learn from others.
            </p>
            <div className="flex items-center gap-3 mt-4">
              <a href="#" className="p-2 rounded-lg bg-gray-100 dark:bg-dark-800 text-dark-500 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                <FaTwitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-gray-100 dark:bg-dark-800 text-dark-500 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                <FaGithub className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-gray-100 dark:bg-dark-800 text-dark-500 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                <FaLinkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-dark-900 dark:text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              <li><NavLink to="/" className="text-sm text-dark-500 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Home</NavLink></li>
              <li><NavLink to="/blogs" className="text-sm text-dark-500 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Explore Blogs</NavLink></li>
              <li><NavLink to="/create" className="text-sm text-dark-500 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Write a Post</NavLink></li>
              <li><NavLink to="/search" className="text-sm text-dark-500 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Search</NavLink></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold text-dark-900 dark:text-white mb-4">Categories</h3>
            <ul className="space-y-2.5">
              <li><NavLink to="/blogs?category=technology" className="text-sm text-dark-500 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Technology</NavLink></li>
              <li><NavLink to="/blogs?category=ai" className="text-sm text-dark-500 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Artificial Intelligence</NavLink></li>
              <li><NavLink to="/blogs?category=web-development" className="text-sm text-dark-500 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Web Development</NavLink></li>
              <li><NavLink to="/blogs?category=programming" className="text-sm text-dark-500 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Programming</NavLink></li>
              <li><NavLink to="/blogs?category=career" className="text-sm text-dark-500 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Career</NavLink></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-dark-900 dark:text-white mb-4">Stay Updated</h3>
            <p className="text-sm text-dark-500 dark:text-dark-400 mb-3">Get the latest articles delivered to your inbox.</p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-3 py-2 bg-white dark:bg-dark-800 border border-gray-200 dark:border-dark-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/30"
              />
              <button type="submit" className="px-3 py-2 bg-primary-600 text-white rounded-lg text-sm hover:bg-primary-700 transition-colors">
                <HiOutlineMail className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-dark-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-dark-500 dark:text-dark-400">
            © {new Date().getFullYear()} BlogVerse. Made with <HiOutlineHeart className="w-4 h-4 inline text-red-500" /> by developers.
          </p>
          <div className="flex items-center gap-4 text-sm text-dark-500 dark:text-dark-400">
            <a href="#" className="hover:text-primary-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary-600 transition-colors">Terms</a>
            <a href="#" className="hover:text-primary-600 transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
