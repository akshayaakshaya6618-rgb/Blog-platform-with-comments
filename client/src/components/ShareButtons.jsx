import { FaTwitter, FaFacebook, FaLinkedin, FaLink } from 'react-icons/fa';
import toast from 'react-hot-toast';

const ShareButtons = ({ title, url }) => {
  const shareUrl = url || window.location.href;
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title || '');

  const copyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    toast.success('Link copied to clipboard!');
  };

  return (
    <div className="flex items-center gap-2">
      <a
        href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
        target="_blank"
        rel="noopener noreferrer"
        className="p-2.5 rounded-xl bg-gray-100 dark:bg-dark-800 text-dark-500 dark:text-dark-400 hover:bg-blue-50 hover:text-blue-500 dark:hover:bg-blue-900/20 dark:hover:text-blue-400 transition-all duration-200"
        title="Share on Twitter"
      >
        <FaTwitter className="w-4 h-4" />
      </a>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="p-2.5 rounded-xl bg-gray-100 dark:bg-dark-800 text-dark-500 dark:text-dark-400 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-900/20 dark:hover:text-blue-400 transition-all duration-200"
        title="Share on Facebook"
      >
        <FaFacebook className="w-4 h-4" />
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="p-2.5 rounded-xl bg-gray-100 dark:bg-dark-800 text-dark-500 dark:text-dark-400 hover:bg-blue-50 hover:text-blue-700 dark:hover:bg-blue-900/20 dark:hover:text-blue-400 transition-all duration-200"
        title="Share on LinkedIn"
      >
        <FaLinkedin className="w-4 h-4" />
      </a>
      <button
        onClick={copyLink}
        className="p-2.5 rounded-xl bg-gray-100 dark:bg-dark-800 text-dark-500 dark:text-dark-400 hover:bg-primary-50 hover:text-primary-600 dark:hover:bg-primary-900/20 dark:hover:text-primary-400 transition-all duration-200"
        title="Copy link"
      >
        <FaLink className="w-4 h-4" />
      </button>
    </div>
  );
};

export default ShareButtons;
