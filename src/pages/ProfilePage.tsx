import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Camera, MapPin, Link as LinkIcon, Calendar, Edit3, Share2, MessageCircle } from 'lucide-react';
import { Avatar } from '../components/ui/Avatar';
import { Button } from '../components/ui/Button';
import { useAuthStore } from '../store/authStore';
import { PostCard } from '../components/post/PostCard';

const mockUserPosts = [
    {
        id: '1',
        user: {
            id: '1',
            name: 'Your Name',
            username: 'yourname',
            avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
        },
        content: 'My first post on this platform! 🎉 Excited to be here and connect with amazing people.',
        images: ['https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800'],
        likes: 25,
        comments: 5,
        shares: 2,
        isLiked: false,
        isSaved: false,
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: '2',
        user: {
            id: '1',
            name: 'Your Name',
            username: 'yourname',
            avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
        },
        content: 'Working on an amazing new project! Can\'t wait to share more about it soon. 💻✨',
        likes: 42,
        comments: 8,
        shares: 3,
        isLiked: false,
        isSaved: false,
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
];

export const ProfilePage: React.FC = () => {
    const { profile, isLoading } = useAuthStore();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<'posts' | 'likes' | 'saved'>('posts');

    const stats = [
        { label: 'Posts', value: '24' },
        { label: 'Followers', value: '1.2K' },
        { label: 'Following', value: '456' },
    ];

    if (!profile && isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
                <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg border border-gray-200 dark:border-gray-700 p-10 text-center">
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">Loading profile...</p>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">Please wait while we load your profile data.</p>
                </div>
            </div>
        );
    }

    if (!profile) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
                <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg border border-gray-200 dark:border-gray-700 p-10 text-center">
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">Profile not available</p>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">Refresh the page or sign out and sign back in.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            {/* Cover Photo */}
            <div className="h-64 bg-gradient-to-r from-blue-500 to-purple-600 relative">
                <button className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-lg backdrop-blur-sm transition-colors">
                    <Camera className="w-5 h-5 text-white" />
                </button>
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
                {/* Profile Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-6 -mt-32 relative z-10 mb-6"
                >
                    <div className="flex flex-col md:flex-row md:items-end gap-6 mb-6">
                        {/* Avatar */}
                        <div className="relative">
                            <Avatar src={profile?.avatar_url} size="lg" />
                            <button className="absolute bottom-0 right-0 p-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors">
                                <Camera className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Profile Info */}
                        <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                                        {profile?.full_name || 'User Profile'}
                                    </h1>
                                    <p className="text-lg text-gray-600 dark:text-gray-400">
                                        @{profile?.username || 'username'}
                                    </p>
                                </div>
                                <div className="flex gap-2">
                                    <Button variant="ghost" onClick={() => navigate('/settings')}>
                                        <Edit3 className="w-4 h-4 mr-2" />
                                        Edit Profile
                                    </Button>
                                    <Button variant="ghost">
                                        <Share2 className="w-4 h-4 mr-2" />
                                        Share
                                    </Button>
                                    <Button variant="ghost">
                                        <MessageCircle className="w-4 h-4 mr-2" />
                                        Message
                                    </Button>
                                </div>
                            </div>

                            {/* Bio */}
                            <p className="text-gray-600 dark:text-gray-300 mb-4">
                                {profile?.bio || 'Welcome to my profile! I\'m passionate about technology and connecting with amazing people.'}
                            </p>

                            {/* Location & Links */}
                            <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
                                <div className="flex items-center gap-1">
                                    <MapPin className="w-4 h-4" />
                                    San Francisco, CA
                                </div>
                                <div className="flex items-center gap-1">
                                    <LinkIcon className="w-4 h-4" />
                                    <a href="#" className="text-blue-500 hover:underline">
                                        mywebsite.com
                                    </a>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Calendar className="w-4 h-4" />
                                    Joined March 2024
                                </div>
                            </div>

                            {/* Stats */}
                            <div className="flex gap-8">
                                {stats.map((stat) => (
                                    <div key={stat.label} className="text-center">
                                        <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                            {stat.value}
                                        </p>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            {stat.label}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Tabs */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 mb-6">
                    <div className="flex border-b border-gray-200 dark:border-gray-700">
                        {(['posts', 'likes', 'saved'] as const).map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`flex-1 py-4 font-semibold capitalize transition-colors ${activeTab === tab
                                    ? 'text-blue-500 border-b-2 border-blue-500'
                                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    {/* Posts List */}
                    <div className="p-6 space-y-6">
                        {activeTab === 'posts' && mockUserPosts.length > 0 ? (
                            mockUserPosts.map((post) => (
                                <PostCard
                                    key={post.id}
                                    post={post}
                                    onLike={() => { }}
                                    onComment={() => { }}
                                    onShare={() => { }}
                                    onSave={() => { }}
                                    onEdit={() => { }}
                                    onDelete={() => { }}
                                />
                            ))
                        ) : (
                            <div className="text-center py-12">
                                <p className="text-gray-600 dark:text-gray-400">
                                    {activeTab === 'posts' && 'No posts yet. Create one to get started!'}
                                    {activeTab === 'likes' && 'No liked posts yet.'}
                                    {activeTab === 'saved' && 'No saved posts yet.'}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
