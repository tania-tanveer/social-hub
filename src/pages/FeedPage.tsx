import React, { useEffect, useState } from 'react';
import { TrendingUp, Users, Sparkles } from 'lucide-react';
import { CreatePost } from '../components/post/CreatePost';
import { PostCard } from '../components/post/PostCard';
import { CommentModal } from '../components/post/CommentModal';
import { ShareModal } from '../components/post/ShareModal';
import { Avatar } from '../components/ui/Avatar';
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

// Mock data
const STORAGE_KEY_POSTS = 'social_posts';

const mockPosts: Post[] = [
  {
    id: '1',
    user: {
      id: '1',
      name: 'Sarah Johnson',
      username: 'sarahj',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    },
    content: 'Just launched my new project! 🚀 Excited to share this with you all. Check it out and let me know what you think! #webdev #innovation',
    images: ['https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800'],
    likes: 234,
    comments: 45,
    shares: 12,
    isLiked: false,
    isSaved: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    user: {
      id: '2',
      name: 'Mike Chen',
      username: 'mikechen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    },
    content: 'Amazing day at the tech conference! Met so many inspiring people and learned about cutting-edge AI technologies. The future is here! 🤖✨',
    images: [
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400',
      'https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=400',
    ],
    likes: 567,
    comments: 89,
    shares: 34,
    isLiked: true,
    isSaved: false,
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '3',
    user: {
      id: '3',
      name: 'Emma Wilson',
      username: 'emmaw',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    },
    content: 'Coffee, code, and creativity ☕️💻\n\nStarting the day with some productive coding. What are you working on today?',
    likes: 189,
    comments: 23,
    shares: 8,
    isLiked: false,
    isSaved: true,
    createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
  },
];

const suggestedUsers = [
  {
    id: '1',
    name: 'Alex Turner',
    username: 'alexturner',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    isFollowing: false,
  },
  {
    id: '2',
    name: 'Lisa Anderson',
    username: 'lisaa',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
    isFollowing: false,
  },
  {
    id: '3',
    name: 'David Kim',
    username: 'davidk',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
    isFollowing: false,
  },
];

const trendingTopics = [
  { tag: '#AI', posts: '1.2M' },
  { tag: '#WebDevelopment', posts: '856K' },
  { tag: '#Innovation', posts: '623K' },
  { tag: '#Technology', posts: '2.1M' },
  { tag: '#Design', posts: '445K' },
];

const loadStoredPosts = (): Post[] => {
  if (typeof window === 'undefined') return mockPosts;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY_POSTS);
    if (!stored) return mockPosts;
    return JSON.parse(stored) as Post[];
  } catch {
    return mockPosts;
  }
};

export const FeedPage: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>(loadStoredPosts);
  const [commentingPostId, setCommentingPostId] = useState<string | null>(null);
  const [sharingPostId, setSharingPostId] = useState<string | null>(null);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY_POSTS, JSON.stringify(posts));
  }, [posts]);

  const handlePostCreated = (newPost: Post) => {
    setPosts((prev) => [newPost, ...prev]);
  };

  const handleLike = (postId: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
            ...post,
            isLiked: !post.isLiked,
            likes: post.isLiked ? post.likes - 1 : post.likes + 1,
          }
          : post
      )
    );
    toast.success('Post liked!');
  };

  const handleSave = (postId: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId ? { ...post, isSaved: !post.isSaved } : post
      )
    );
    toast.success('Post saved!');
  };

  const currentPost = posts.find((p) => p.id === commentingPostId);
  const sharePost = posts.find((p) => p.id === sharingPostId);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Feed */}
          <div className="lg:col-span-8 space-y-6">
            <CreatePost onPostCreated={handlePostCreated} />

            <div className="space-y-6">
              {posts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onLike={() => handleLike(post.id)}
                  onComment={() => setCommentingPostId(post.id)}
                  onShare={() => setSharingPostId(post.id)}
                  onSave={() => handleSave(post.id)}
                  onEdit={() => toast('Edit functionality coming soon!')}
                  onDelete={() => toast('Delete functionality coming soon!')}
                />
              ))}
            </div>

            {/* Load More */}
            <div className="text-center py-8">
              <button className="px-6 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <span className="text-gray-700 dark:text-gray-300 font-medium">
                  Load More Posts
                </span>
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            {/* Trending Topics */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-blue-500" />
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                  Trending Topics
                </h2>
              </div>
              <div className="space-y-3">
                {trendingTopics.map((topic, index) => (
                  <div
                    key={index}
                    className="p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-blue-500">
                        {topic.tag}
                      </span>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {topic.posts} posts
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Suggested Users */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-5 h-5 text-purple-500" />
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                  Suggested For You
                </h2>
              </div>
              <div className="space-y-4">
                {suggestedUsers.map((user) => (
                  <div key={user.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar src={user.avatar} size="sm" />
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white text-sm">
                          {user.name}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          @{user.username}
                        </p>
                      </div>
                    </div>
                    <button className="px-4 py-1.5 bg-blue-500 text-white text-sm font-medium rounded-lg hover:bg-blue-600 transition-colors">
                      Follow
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Assistant Promo */}
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-lg p-6 text-white">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-6 h-6" />
                <h2 className="text-lg font-bold">AI Assistant</h2>
              </div>
              <p className="text-sm text-white/90 mb-4">
                Get help creating engaging content with our AI-powered assistant!
              </p>
              <button className="w-full px-4 py-2 bg-white text-blue-600 font-medium rounded-lg hover:bg-gray-100 transition-colors">
                Try AI Assistant
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {currentPost && (
        <CommentModal
          post={currentPost}
          isOpen={commentingPostId !== null}
          onClose={() => setCommentingPostId(null)}
        />
      )}
      {sharePost && (
        <ShareModal
          post={sharePost}
          isOpen={sharingPostId !== null}
          onClose={() => setSharingPostId(null)}
        />
      )}
    </div>
  );
};
