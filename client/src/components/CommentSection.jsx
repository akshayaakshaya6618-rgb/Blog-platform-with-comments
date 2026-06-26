import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import CommentCard from './CommentCard';
import commentService from '../services/comment.service';
import toast from 'react-hot-toast';
import { HiOutlineChatAlt } from 'react-icons/hi';

const CommentSection = ({ blogId }) => {
  const { user, isAuthenticated } = useAuth();
  const [comments, setComments] = useState([]);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchComments();
  }, [blogId]);

  const fetchComments = async () => {
    try {
      const { data } = await commentService.getByBlog(blogId);
      setComments(data.comments);
    } catch (error) {
      console.error('Failed to fetch comments');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    try {
      setSubmitting(true);
      const { data } = await commentService.create(blogId, { content: content.trim() });
      setComments([data.comment, ...comments]);
      setContent('');
      toast.success('Comment added!');
    } catch (error) {
      toast.error('Failed to add comment');
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdate = (commentId, newContent) => {
    setComments(comments.map(c =>
      c.id === commentId ? { ...c, content: newContent, updatedAt: new Date().toISOString() } : c
    ));
  };

  const handleDelete = (commentId) => {
    setComments(comments.filter(c => c.id !== commentId));
  };

  return (
    <div id="comments">
      <h3 className="text-xl font-bold text-dark-900 dark:text-white mb-6 flex items-center gap-2">
        <HiOutlineChatAlt className="w-6 h-6" />
        Comments ({comments.length})
      </h3>

      {/* Comment Form */}
      {isAuthenticated ? (
        <form onSubmit={handleSubmit} className="mb-8">
          <div className="flex gap-3">
            <img
              src={user?.avatar}
              alt={user?.username}
              className="w-9 h-9 rounded-full object-cover flex-shrink-0 bg-primary-100 mt-1"
            />
            <div className="flex-1">
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Share your thoughts..."
                className="input-field text-sm min-h-[100px] resize-none"
                rows={3}
              />
              <div className="flex justify-end mt-2">
                <button
                  type="submit"
                  disabled={!content.trim() || submitting}
                  className="btn-primary text-sm"
                >
                  {submitting ? 'Posting...' : 'Post Comment'}
                </button>
              </div>
            </div>
          </div>
        </form>
      ) : (
        <div className="card p-6 text-center mb-8">
          <p className="text-dark-500 dark:text-dark-400 mb-3">
            Sign in to join the conversation
          </p>
          <NavLink to="/login" className="btn-primary text-sm">
            Sign In
          </NavLink>
        </div>
      )}

      {/* Comments List */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="flex gap-3 animate-pulse">
              <div className="w-9 h-9 rounded-full bg-gray-200 dark:bg-dark-800 flex-shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-24 bg-gray-200 dark:bg-dark-800 rounded" />
                <div className="h-3 w-full bg-gray-100 dark:bg-dark-800/50 rounded" />
                <div className="h-3 w-3/4 bg-gray-100 dark:bg-dark-800/50 rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : comments.length > 0 ? (
        <div className="divide-y divide-gray-100 dark:divide-dark-800">
          <AnimatePresence>
            {comments.map(comment => (
              <CommentCard
                key={comment.id}
                comment={comment}
                onUpdate={handleUpdate}
                onDelete={handleDelete}
              />
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-dark-400 dark:text-dark-500">No comments yet. Be the first to comment!</p>
        </div>
      )}
    </div>
  );
};

export default CommentSection;
