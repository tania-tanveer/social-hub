import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, Share2, Mail, MessageCircle, Link2, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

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

interface ShareModalProps {
    post: Post;
    isOpen: boolean;
    onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ post, isOpen, onClose }) => {
    const [copied, setCopied] = useState(false);

    const shareUrl = `${window.location.origin}/post/${post.id}`;
    const shareText = `Check out this post: "${post.content.substring(0, 50)}..."`;

    const handleCopyLink = () => {
        navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        toast.success('Link copied to clipboard!');
        setTimeout(() => setCopied(false), 2000);
    };

    const handleShareVia = (platform: string) => {
        let url = '';
        switch (platform) {
            case 'twitter':
                url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
                break;
            case 'facebook':
                url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
                break;
            case 'linkedin':
                url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
                break;
            case 'whatsapp':
                url = `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`;
                break;
            default:
                break;
        }
        if (url) {
            window.open(url, '_blank', 'width=600,height=400');
            toast.success(`Shared to ${platform}!`);
        }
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
                        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Share Post</h2>
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                            >
                                <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="p-6 space-y-4">
                            {/* Share Options */}
                            <div className="space-y-3">
                                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">Share via:</h3>

                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        onClick={() => handleShareVia('twitter')}
                                        className="flex items-center gap-2 p-3 bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/40 rounded-lg transition-colors"
                                    >
                                        <Share2 className="w-4 h-4 text-blue-500" />
                                        <span className="text-sm font-medium text-blue-700 dark:text-blue-400">Twitter</span>
                                    </button>

                                    <button
                                        onClick={() => handleShareVia('facebook')}
                                        className="flex items-center gap-2 p-3 bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/40 rounded-lg transition-colors"
                                    >
                                        <Share2 className="w-4 h-4 text-blue-600" />
                                        <span className="text-sm font-medium text-blue-700 dark:text-blue-400">Facebook</span>
                                    </button>

                                    <button
                                        onClick={() => handleShareVia('linkedin')}
                                        className="flex items-center gap-2 p-3 bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/40 rounded-lg transition-colors"
                                    >
                                        <Share2 className="w-4 h-4 text-blue-700" />
                                        <span className="text-sm font-medium text-blue-700 dark:text-blue-400">LinkedIn</span>
                                    </button>

                                    <button
                                        onClick={() => handleShareVia('whatsapp')}
                                        className="flex items-center gap-2 p-3 bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/40 rounded-lg transition-colors"
                                    >
                                        <MessageCircle className="w-4 h-4 text-green-500" />
                                        <span className="text-sm font-medium text-green-700 dark:text-green-400">WhatsApp</span>
                                    </button>
                                </div>
                            </div>

                            {/* Copy Link */}
                            <div>
                                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Copy Link:</h3>
                                <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 rounded-lg p-3">
                                    <Link2 className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                                    <input
                                        type="text"
                                        value={shareUrl}
                                        readOnly
                                        className="flex-1 bg-transparent text-sm text-gray-900 dark:text-white focus:outline-none"
                                    />
                                    <button
                                        onClick={handleCopyLink}
                                        className={`p-2 rounded transition-colors ${copied
                                                ? 'text-green-500 bg-green-50 dark:bg-green-900/20'
                                                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                                            }`}
                                    >
                                        {copied ? (
                                            <CheckCircle className="w-4 h-4" />
                                        ) : (
                                            <Copy className="w-4 h-4" />
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Share Message */}
                            <div>
                                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Share Message:</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-700 p-3 rounded-lg italic">
                                    "{shareText}"
                                </p>
                            </div>

                            {/* Close Button */}
                            <button
                                onClick={onClose}
                                className="w-full py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-white rounded-lg font-medium transition-colors mt-4"
                            >
                                Close
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
