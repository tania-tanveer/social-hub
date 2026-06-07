import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  MoreHorizontal,
  Trash2,
  Edit,
} from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { formatRelativeTime } from '../../utils/helpers';

interface Post {
  id: string;
  user: {
    id: string;
    name: string;
    username: string;
    avatar?: string;
  };
  content: string;
  images?: string[];
  likes: number;
  comments: number;
  shares: number;
  isLiked: boolean;
  isSaved: boolean;
  createdAt: string;
}

interface PostCardProps {
  post: Post;
  onLike?: () => void;
  onComment?: () => void;
  onShare?: () => void;
  onSave?: () => void;
  onDelete?: () => void;
  onEdit?: () => void;
}

export const PostCard: React.FC<PostCardProps> = ({
  post,
  onLike,
  onComment,
  onShare,
  onSave,
  onDelete,
  onEdit,
}) => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden"
    >
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Avatar src={post.user.avatar} size="md" />
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">
                {post.user.name}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                @{post.user.username} · {formatRelativeTime(post.createdAt)}
              </p>
            </div>
          </div>

          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              <MoreHorizontal className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>

            {showMenu && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden z-10"
              >
                {onEdit && (
                  <button
                    onClick={() => {
                      onEdit();
                      setShowMenu(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <Edit className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                    <span className="text-gray-900 dark:text-white">Edit Post</span>
                  </button>
                )}
                {onDelete && (
                  <button
                    onClick={() => {
                      onDelete();
                      setShowMenu(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-red-600 dark:text-red-400"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Delete Post</span>
                  </button>
                )}
              </motion.div>
            )}
          </div>
        </div>

        {/* Content */}
        <p className="text-gray-900 dark:text-white whitespace-pre-wrap mb-4">
          {post.content}
        </p>

        {/* Images */}
        {post.images && post.images.length > 0 && (
          <div
            className={`grid gap-2 ${
              post.images.length === 1
                ? 'grid-cols-1'
                : post.images.length === 2
                ? 'grid-cols-2'
                : post.images.length === 3
                ? 'grid-cols-2'
                : 'grid-cols-2'
            }`}
          >
            {post.images.map((img, index) => (
              <div
                key={index}
                className={`${
                  post.images!.length === 3 && index === 0 ? 'col-span-2' : ''
                } overflow-hidden rounded-xl`}
              >
                <img
                  src={img}
                  alt={`Post image ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onLike}
            className="flex items-center gap-2 group"
          >
            <Heart
              className={`w-5 h-5 transition-colors ${
                post.isLiked
                  ? 'fill-red-500 text-red-500'
                  : 'text-gray-600 dark:text-gray-400 group-hover:text-red-500'
              }`}
            />
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400 group-hover:text-red-500">
              {post.likes}
            </span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onComment}
            className="flex items-center gap-2 group"
          >
            <MessageCircle className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-blue-500 transition-colors" />
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400 group-hover:text-blue-500">
              {post.comments}
            </span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onShare}
            className="flex items-center gap-2 group"
          >
            <Share2 className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-green-500 transition-colors" />
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400 group-hover:text-green-500">
              {post.shares}
            </span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onSave}
          >
            <Bookmark
              className={`w-5 h-5 transition-colors ${
                post.isSaved
                  ? 'fill-blue-500 text-blue-500'
                  : 'text-gray-600 dark:text-gray-400 hover:text-blue-500'
              }`}
            />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};
