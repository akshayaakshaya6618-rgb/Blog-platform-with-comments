import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { formatRelativeTime } from '../utils/helpers';
import { HiOutlinePencil, HiOutlineTrash, HiOutlineCheck, HiOutlineX } from 'react-icons/hi';
import toast from 'react-hot-toast';
import commentService from '../services/comment.service';

const CommentCard = ({ comment, onUpdate, onDelete }) => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(comment.content);
  const [isDeleting, setIsDeleting] = useState(false);

  const isOwner = user?.id === comment.userId;
  const isAdmin = user?.role === 'admin';

  const handleUpdate = async () => {
    if (!editContent.trim()) return;
    try {
      await commentService.update(comment.id, { content: editContent });
      onUpdate(comment.id, editContent);
      setIsEditing(false);
      toast.success('Comment updated');
    } catch (error) {
      toast.error('Failed to update comment');
    }
  };

  const handleDelete = async () => {
    try {
      setIsDeleting(true);
      await commentService.delete(comment.id);
      onDelete(comment.id);
      toast.success('Comment deleted');
    } catch (error) {
      toast.error('Failed to delete comment');
      setIsDeleting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="flex gap-3 py-4"
    >
      <img
        src={comment.userAvatar}
        alt={comment.username}
        className="w-9 h-9 rounded-full object-cover flex-shrink-0 bg-primary-100 mt-0.5"
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm font-semibold text-dark-900 dark:text-white">
            {comment.username}
          </span>
          <span className="text-xs text-dark-400 dark:text-dark-500">
            {formatRelativeTime(comment.createdAt)}
          </span>
          {comment.createdAt !== comment.updatedAt && (
            <span className="text-xs text-dark-400 dark:text-dark-500 italic">(edited)</span>
          )}
        </div>

        {isEditing ? (
          <div className="space-y-2">
            <textarea
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              className="input-field text-sm min-h-[80px] resize-none"
              autoFocus
            />
            <div className="flex gap-2">
              <button onClick={handleUpdate} className="btn-primary text-xs py-1.5 px-3 gap-1">
                <HiOutlineCheck className="w-3.5 h-3.5" /> Save
              </button>
              <button onClick={() => { setIsEditing(false); setEditContent(comment.content); }} className="btn-ghost text-xs py-1.5 px-3 gap-1">
                <HiOutlineX className="w-3.5 h-3.5" /> Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="text-sm text-dark-600 dark:text-dark-300 leading-relaxed">
              {comment.content}
            </p>

            {(isOwner || isAdmin) && (
              <div className="flex items-center gap-1 mt-2">
                {isOwner && (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="flex items-center gap-1 text-xs text-dark-400 hover:text-primary-600 transition-colors px-2 py-1 rounded-lg hover:bg-gray-50 dark:hover:bg-dark-800"
                  >
                    <HiOutlinePencil className="w-3.5 h-3.5" />
                    Edit
                  </button>
                )}
                <button
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="flex items-center gap-1 text-xs text-dark-400 hover:text-red-500 transition-colors px-2 py-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/10"
                >
                  <HiOutlineTrash className="w-3.5 h-3.5" />
                  Delete
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </motion.div>
  );
};

export default CommentCard;
