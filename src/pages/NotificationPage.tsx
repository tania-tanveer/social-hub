import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Share2, UserPlus, X } from 'lucide-react';
import { Avatar } from '../components/ui/Avatar';
import { formatRelativeTime } from '../utils/helpers';

interface Notification {
    id: string;
    type: 'like' | 'comment' | 'share' | 'follow';
    user: {
        id: string;
        name: string;
        username: string;
        avatar?: string;
    };
    content?: string;
    postId?: string;
    createdAt: string;
    isRead: boolean;
}

const STORAGE_KEY_NOTIFICATIONS = 'social_notifications';

const defaultNotifications: Notification[] = [
    {
        id: '1',
        type: 'like',
        user: {
            id: '2',
            name: 'Sarah Johnson',
            username: 'sarahj',
            avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
        },
        content: 'liked your post',
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        isRead: false,
    },
    {
        id: '2',
        type: 'comment',
        user: {
            id: '3',
            name: 'Mike Chen',
            username: 'mikechen',
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
        },
        content: 'Great post! Love this! 🚀',
        createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
        isRead: false,
    },
    {
        id: '3',
        type: 'follow',
        user: {
            id: '4',
            name: 'Emma Wilson',
            username: 'emmaw',
            avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
        },
        content: 'started following you',
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        isRead: true,
    },
    {
        id: '4',
        type: 'share',
        user: {
            id: '5',
            name: 'John Doe',
            username: 'johndoe',
            avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
        },
        content: 'shared your post',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        isRead: true,
    },
    {
        id: '5',
        type: 'like',
        user: {
            id: '6',
            name: 'Lisa Anderson',
            username: 'lisaa',
            avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
        },
        content: 'liked your post',
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        isRead: true,
    },
];

const loadStoredNotifications = (): Notification[] => {
    if (typeof window === 'undefined') return defaultNotifications;
    try {
        const stored = window.localStorage.getItem(STORAGE_KEY_NOTIFICATIONS);
        if (!stored) return defaultNotifications;
        return JSON.parse(stored) as Notification[];
    } catch {
        return defaultNotifications;
    }
};

export const NotificationPage: React.FC = () => {
    const [notifications, setNotifications] = useState<Notification[]>(loadStoredNotifications);

    useEffect(() => {
        window.localStorage.setItem(STORAGE_KEY_NOTIFICATIONS, JSON.stringify(notifications));
    }, [notifications]);

    const markAsRead = (id: string) => {
        setNotifications((prev) =>
            prev.map((notif) =>
                notif.id === id ? { ...notif, isRead: true } : notif
            )
        );
    };

    const markAllAsRead = () => {
        setNotifications((prev) =>
            prev.map((notif) => ({ ...notif, isRead: true }))
        );
    };

    const deleteNotification = (id: string) => {
        setNotifications((prev) => prev.filter((notif) => notif.id !== id));
    };

    const getNotificationIcon = (type: string) => {
        switch (type) {
            case 'like':
                return <Heart className="w-5 h-5 text-red-500" />;
            case 'comment':
                return <MessageCircle className="w-5 h-5 text-blue-500" />;
            case 'share':
                return <Share2 className="w-5 h-5 text-green-500" />;
            case 'follow':
                return <UserPlus className="w-5 h-5 text-purple-500" />;
            default:
                return null;
        }
    };

    const unreadCount = notifications.filter((n) => !n.isRead).length;

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            Notifications
                        </h1>
                        {unreadCount > 0 && (
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                You have {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
                            </p>
                        )}
                    </div>
                    {unreadCount > 0 && (
                        <button
                            onClick={markAllAsRead}
                            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium"
                        >
                            Mark all as read
                        </button>
                    )}
                </div>

                {/* Notifications List */}
                <div className="space-y-2">
                    {notifications.length === 0 ? (
                        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-12 text-center">
                            <p className="text-gray-600 dark:text-gray-400 text-lg">
                                No notifications yet. Check back later!
                            </p>
                        </div>
                    ) : (
                        notifications.map((notification) => (
                            <motion.div
                                key={notification.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                onClick={() => markAsRead(notification.id)}
                                className={`bg-white dark:bg-gray-800 rounded-xl border transition-all cursor-pointer ${notification.isRead
                                    ? 'border-gray-200 dark:border-gray-700'
                                    : 'border-blue-200 dark:border-blue-900 bg-blue-50 dark:bg-blue-900/20'
                                    } p-4 hover:shadow-lg`}
                            >
                                <div className="flex items-start gap-4">
                                    {/* Avatar */}
                                    <Avatar src={notification.user.avatar} size="md" />

                                    {/* Content */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between gap-2">
                                            <div>
                                                <p className="font-semibold text-gray-900 dark:text-white">
                                                    {notification.user.name}
                                                </p>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                                    @{notification.user.username}
                                                </p>
                                            </div>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    deleteNotification(notification.id);
                                                }}
                                                className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
                                            >
                                                <X className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                                            </button>
                                        </div>

                                        {/* Notification Message */}
                                        <div className="flex items-center gap-2 mt-2">
                                            {getNotificationIcon(notification.type)}
                                            <p className="text-gray-700 dark:text-gray-300 text-sm">
                                                <span className="font-medium">{notification.user.name}</span>{' '}
                                                {notification.content}
                                            </p>
                                        </div>

                                        {/* Timestamp */}
                                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                                            {formatRelativeTime(notification.createdAt)}
                                        </p>
                                    </div>

                                    {/* Read Indicator */}
                                    {!notification.isRead && (
                                        <div className="flex-shrink-0">
                                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};
