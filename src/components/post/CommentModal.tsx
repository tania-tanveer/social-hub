import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Smile } from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { formatRelativeTime } from '../../utils/helpers';
import { useAuthStore } from '../../store/authStore';
import toast from 'react-hot-toast';

interface Comment {
    id: string;
    user: {
        id: string;
        name: string;
        username: string;
        avatar?: string;
    };
    content: string;
    likes: number;
    createdAt: string;
}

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

interface CommentModalProps {
    post: Post;
    isOpen: boolean;
    onClose: () => void;
}

export const CommentModal: React.FC<CommentModalProps> = ({ post, isOpen, onClose }) => {
    const { profile, user } = useAuthStore();
    const [comments, setComments] = useState<Comment[]>([
        {
            id: '1',
            user: {
                id: '2',
                name: 'John Doe',
                username: 'johndoe',
                avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
            },
            content: 'Great post! Love this! 🚀',
            likes: 5,
            createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
        },
        {
            id: '2',
            user: {
                id: '3',
                name: 'Jane Smith',
                username: 'janesmith',
                avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
            },
            content: 'This is amazing! Thanks for sharing 💡',
            likes: 3,
            createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        },
    ]);
    const [commentText, setCommentText] = useState('');
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);

    const emojis = ['😀', '😂', '😍', '🤔', '😎', '🚀', '💯', '👍', '❤️', '🎉', '🔥', '✨', '💡', '🌟', '😘', '🥳'];

    const addEmoji = (emoji: string) => {
        setCommentText(commentText + emoji);
        setShowEmojiPicker(false);
    };

    const handlePostComment = () => {
        if (!commentText.trim()) {
            toast.error('Please write a comment');
            return;
        }

        const newComment: Comment = {
            id: Date.now().toString(),
            user: {
                id: user?.id || '1',
                name: profile?.full_name || 'Anonymous',
                username: profile?.username || 'user',
                avatar: profile?.avatar_url || '',
            },
            content: commentText.trim(),
            likes: 0,
            createdAt: new Date().toISOString(),
        };

        setComments([newComment, ...comments]);
        setCommentText('');
        toast.success('Comment posted!');
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.95, opacity: 0 }}
                        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-screen overflow-hidden flex flex-col"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Comments</h2>
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                            >
                                <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                            </button>
                        </div>

                        {/* Post Preview */}
                        <div className="p-4 bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700">
                            <div className="flex gap-3">
                                <Avatar src={post.user.avatar} size="sm" />
                                <div className="flex-1">
                                    <div className="font-semibold text-gray-900 dark:text-white">
                                        {post.user.name}
                                    </div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">@{post.user.username}</p>
                                    <p className="text-gray-900 dark:text-white mt-2 text-sm">{post.content}</p>
                                </div>
                            </div>
                        </div>

                        {/* Comments List */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {comments.length === 0 ? (
                                <div className="text-center py-8">
                                    <p className="text-gray-500 dark:text-gray-400">No comments yet. Be the first!</p>
                                </div>
                            ) : (
                                comments.map((comment) => (
                                    <div key={comment.id} className="flex gap-3">
                                        <Avatar src={comment.user.avatar} size="sm" />
                                        <div className="flex-1">
                                            <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-3">
                                                <div className="font-semibold text-sm text-gray-900 dark:text-white">
                                                    {comment.user.name}
                                                </div>
                                                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                                                    @{comment.user.username}
                                                </p>
                                                <p className="text-gray-900 dark:text-white text-sm">{comment.content}</p>
                                            </div>
                                            <div className="flex items-center gap-3 mt-1 text-xs text-gray-500 dark:text-gray-400">
                                                <span>{formatRelativeTime(comment.createdAt)}</span>
                                                <button className="hover:text-red-500 transition-colors">♥ {comment.likes}</button>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Comment Input */}
                        <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
                            <div className="flex gap-3">
                                <Avatar src={profile?.avatar_url} size="sm" />
                                <div className="flex-1 relative">
                                    <div className="flex items-center gap-2 bg-white dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 p-2">
                                        <input
                                            type="text"
                                            value={commentText}
                                            onChange={(e) => setCommentText(e.target.value)}
                                            onKeyPress={(e) => {
                                                if (e.key === 'Enter') {
                                                    handlePostComment();
                                                }
                                            }}
                                            placeholder="Write a comment..."
                                            className="flex-1 bg-transparent text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none"
                                        />
                                        <div className="relative">
                                            <button
                                                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                                                className="p-1 hover:bg-gray-100 dark:hover:bg-gray-600 rounded transition-colors"
                                            >
                                                <Smile className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                                            </button>
                                            {showEmojiPicker && (
                                                <motion.div
                                                    initial={{ opacity: 0, scale: 0.9 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    className="absolute bottom-full right-0 mb-2 bg-white dark:bg-gray-600 rounded-lg shadow-xl border border-gray-200 dark:border-gray-500 p-2 grid grid-cols-4 gap-1 w-max"
                                                >
                                                    {emojis.map((emoji) => (
                                                        <button
                                                            key={emoji}
                                                            onClick={() => addEmoji(emoji)}
                                                            className="text-xl hover:scale-125 transition-transform"
                                                        >
                                                            {emoji}
                                                        </button>
                                                    ))}
                                                </motion.div>
                                            )}
                                        </div>
                                        <button
                                            onClick={handlePostComment}
                                            disabled={!commentText.trim()}
                                            className="p-1 text-blue-500 hover:text-blue-600 disabled:opacity-50 transition-colors"
                                        >
                                            <Send className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
