import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Compass,
  Hash,
  Search,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { Avatar } from '../components/ui/Avatar';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { PostCard } from '../components/post/PostCard';
import { CommentModal } from '../components/post/CommentModal';
import { ShareModal } from '../components/post/ShareModal';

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
  category: string;
  tags: string[];
}

interface Creator {
  id: string;
  name: string;
  username: string;
  avatar: string;
  role: string;
  followers: string;
  isFollowing: boolean;
  topics: string[];
}

const categories = ['All', 'AI', 'Design', 'Startups', 'Development', 'Marketing'];

const explorePosts: Post[] = [
  {
    id: 'explore-1',
    user: {
      id: 'creator-1',
      name: 'Nora Patel',
      username: 'norabuilds',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    },
    content:
      'Testing a faster content calendar workflow today. Draft, score, schedule, repeat. The biggest win is seeing weak hooks before they go live. #AI #Marketing',
    images: ['https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900'],
    likes: 824,
    comments: 91,
    shares: 37,
    isLiked: false,
    isSaved: false,
    createdAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    category: 'AI',
    tags: ['AI', 'Marketing', 'Workflow'],
  },
  {
    id: 'explore-2',
    user: {
      id: 'creator-2',
      name: 'Leo Martins',
      username: 'leodesigns',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    },
    content:
      'Small interface rule that keeps paying off: make the default state useful before adding empty-state copy. Good product surfaces should start helping immediately. #Design',
    images: ['https://images.unsplash.com/photo-1559028012-481c04fa702d?w=900'],
    likes: 641,
    comments: 58,
    shares: 22,
    isLiked: true,
    isSaved: false,
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    category: 'Design',
    tags: ['Design', 'Product', 'UX'],
  },
  {
    id: 'explore-3',
    user: {
      id: 'creator-3',
      name: 'Maya Chen',
      username: 'mayaships',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
    },
    content:
      'Launch notes from week one: talk to users daily, keep analytics boringly clear, and fix onboarding friction before adding more features. #Startups #Development',
    likes: 492,
    comments: 46,
    shares: 19,
    isLiked: false,
    isSaved: true,
    createdAt: new Date(Date.now() - 7 * 60 * 60 * 1000).toISOString(),
    category: 'Startups',
    tags: ['Startups', 'Development', 'Growth'],
  },
  {
    id: 'explore-4',
    user: {
      id: 'creator-4',
      name: 'Omar Reed',
      username: 'omarcode',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    },
    content:
      'Refactoring tip: write the migration path before touching shared components. It keeps the team calm and the diff easier to review. #Development',
    images: ['https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=900'],
    likes: 1_034,
    comments: 113,
    shares: 51,
    isLiked: false,
    isSaved: false,
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    category: 'Development',
    tags: ['Development', 'Engineering', 'React'],
  },
];

const creators: Creator[] = [
  {
    id: 'creator-1',
    name: 'Nora Patel',
    username: 'norabuilds',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    role: 'AI content strategist',
    followers: '48.2K',
    isFollowing: false,
    topics: ['AI', 'Marketing', 'Automation'],
  },
  {
    id: 'creator-2',
    name: 'Leo Martins',
    username: 'leodesigns',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    role: 'Product designer',
    followers: '31.7K',
    isFollowing: true,
    topics: ['Design', 'UX', 'Systems'],
  },
  {
    id: 'creator-3',
    name: 'Maya Chen',
    username: 'mayaships',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
    role: 'Startup operator',
    followers: '22.4K',
    isFollowing: false,
    topics: ['Startups', 'Growth', 'Product'],
  },
];

const trendingTags = [
  { tag: 'AI', posts: '1.2M', velocity: '+18%' },
  { tag: 'Design', posts: '445K', velocity: '+9%' },
  { tag: 'Development', posts: '856K', velocity: '+14%' },
  { tag: 'Startups', posts: '318K', velocity: '+7%' },
  { tag: 'Marketing', posts: '276K', velocity: '+11%' },
];

type ExploreTab = 'top' | 'posts' | 'people' | 'tags';

export const ExplorePage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeTab, setActiveTab] = useState<ExploreTab>('top');
  const [posts, setPosts] = useState(explorePosts);
  const [people, setPeople] = useState(creators);
  const [commentingPostId, setCommentingPostId] = useState<string | null>(null);
  const [sharingPostId, setSharingPostId] = useState<string | null>(null);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
      const searchable = [
        post.content,
        post.user.name,
        post.user.username,
        post.category,
        ...post.tags,
      ]
        .join(' ')
        .toLowerCase();

      return matchesCategory && (!normalizedQuery || searchable.includes(normalizedQuery));
    });
  }, [activeCategory, normalizedQuery, posts]);

  const filteredPeople = useMemo(() => {
    return people.filter((person) => {
      const matchesCategory =
        activeCategory === 'All' || person.topics.includes(activeCategory);
      const searchable = [person.name, person.username, person.role, ...person.topics]
        .join(' ')
        .toLowerCase();

      return matchesCategory && (!normalizedQuery || searchable.includes(normalizedQuery));
    });
  }, [activeCategory, normalizedQuery, people]);

  const filteredTags = useMemo(() => {
    return trendingTags.filter((topic) => {
      const matchesCategory = activeCategory === 'All' || topic.tag === activeCategory;
      return matchesCategory && (!normalizedQuery || topic.tag.toLowerCase().includes(normalizedQuery));
    });
  }, [activeCategory, normalizedQuery]);

  const currentPost = posts.find((post) => post.id === commentingPostId);
  const sharePost = posts.find((post) => post.id === sharingPostId);

  const toggleFollow = (personId: string) => {
    setPeople((current) =>
      current.map((person) =>
        person.id === personId ? { ...person, isFollowing: !person.isFollowing } : person
      )
    );
  };

  const handleLike = (postId: string) => {
    setPosts((current) =>
      current.map((post) =>
        post.id === postId
          ? {
              ...post,
              isLiked: !post.isLiked,
              likes: post.isLiked ? post.likes - 1 : post.likes + 1,
            }
          : post
      )
    );
  };

  const handleSave = (postId: string) => {
    setPosts((current) =>
      current.map((post) =>
        post.id === postId ? { ...post, isSaved: !post.isSaved } : post
      )
    );
  };

  const visiblePosts = activeTab === 'people' || activeTab === 'tags' ? [] : filteredPosts;
  const showPeople = activeTab === 'top' || activeTab === 'people';
  const showTags = activeTab === 'top' || activeTab === 'tags';

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          <section className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg p-5 sm:p-6">
            <div className="flex flex-col lg:flex-row lg:items-end gap-5">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <Compass className="w-6 h-6 text-blue-500" />
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                    Explore
                  </h1>
                </div>
                <Input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search posts, people, or topics"
                  icon={<Search className="w-5 h-5" />}
                  className="pr-10"
                />
              </div>

              <div className="flex items-center gap-3">
                {query && (
                  <Button
                    type="button"
                    variant="ghost"
                    icon={<X className="w-4 h-4" />}
                    onClick={() => setQuery('')}
                  >
                    Clear
                  </Button>
                )}
                <Button
                  type="button"
                  variant="outline"
                  icon={<SlidersHorizontal className="w-4 h-4" />}
                  onClick={() => toast('More discovery filters coming soon!')}
                >
                  Filters
                </Button>
              </div>
            </div>

            <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`shrink-0 px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                    activeCategory === category
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { id: 'top', label: 'Top', icon: Sparkles },
              { id: 'posts', label: 'Posts', icon: Compass },
              { id: 'people', label: 'People', icon: Users },
              { id: 'tags', label: 'Tags', icon: Hash },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as ExploreTab)}
                className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border font-semibold transition-colors ${
                  activeTab === tab.id
                    ? 'bg-gray-900 text-white border-gray-900 dark:bg-white dark:text-gray-900 dark:border-white'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <main className="lg:col-span-8 space-y-6">
              {visiblePosts.length > 0 && (
                <div className="space-y-6">
                  {visiblePosts.map((post) => (
                    <PostCard
                      key={post.id}
                      post={post}
                      onLike={() => handleLike(post.id)}
                      onComment={() => setCommentingPostId(post.id)}
                      onShare={() => setSharingPostId(post.id)}
                      onSave={() => handleSave(post.id)}
                    />
                  ))}
                </div>
              )}

              {activeTab === 'people' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {filteredPeople.map((person) => (
                    <CreatorCard key={person.id} person={person} onFollow={toggleFollow} />
                  ))}
                </div>
              )}

              {activeTab === 'tags' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {filteredTags.map((topic) => (
                    <TopicCard key={topic.tag} topic={topic} />
                  ))}
                </div>
              )}

              {visiblePosts.length === 0 &&
                (activeTab === 'top' || activeTab === 'posts') && (
                  <EmptyState query={query} />
                )}
            </main>

            <aside className="lg:col-span-4 space-y-6">
              {showTags && (
                <section className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="w-5 h-5 text-green-500" />
                    <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                      Trending Topics
                    </h2>
                  </div>
                  <div className="space-y-3">
                    {filteredTags.map((topic) => (
                      <TopicRow
                        key={topic.tag}
                        topic={topic}
                        onSelect={() => {
                          setQuery(topic.tag);
                          setActiveTab('posts');
                        }}
                      />
                    ))}
                  </div>
                </section>
              )}

              {showPeople && (
                <section className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Users className="w-5 h-5 text-purple-500" />
                    <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                      Creators To Watch
                    </h2>
                  </div>
                  <div className="space-y-4">
                    {filteredPeople.map((person) => (
                      <CompactCreator
                        key={person.id}
                        person={person}
                        onFollow={toggleFollow}
                      />
                    ))}
                  </div>
                </section>
              )}
            </aside>
          </div>
        </div>
      </div>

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

const CreatorCard: React.FC<{
  person: Creator;
  onFollow: (personId: string) => void;
}> = ({ person, onFollow }) => (
  <motion.article
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg p-5"
  >
    <div className="flex items-start justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <Avatar src={person.avatar} size="md" />
        <div className="min-w-0">
          <h3 className="font-bold text-gray-900 dark:text-white truncate">{person.name}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
            @{person.username}
          </p>
        </div>
      </div>
      <Button
        type="button"
        size="sm"
        variant={person.isFollowing ? 'secondary' : 'primary'}
        onClick={() => onFollow(person.id)}
      >
        {person.isFollowing ? 'Following' : 'Follow'}
      </Button>
    </div>
    <p className="mt-4 text-sm text-gray-700 dark:text-gray-300">{person.role}</p>
    <p className="mt-2 text-sm font-semibold text-gray-900 dark:text-white">
      {person.followers} followers
    </p>
    <div className="mt-4 flex flex-wrap gap-2">
      {person.topics.map((topic) => (
        <span
          key={topic}
          className="px-3 py-1 rounded-lg bg-gray-100 dark:bg-gray-700 text-xs font-semibold text-gray-700 dark:text-gray-300"
        >
          {topic}
        </span>
      ))}
    </div>
  </motion.article>
);

const CompactCreator: React.FC<{
  person: Creator;
  onFollow: (personId: string) => void;
}> = ({ person, onFollow }) => (
  <div className="flex items-center justify-between gap-3">
    <div className="flex items-center gap-3 min-w-0">
      <Avatar src={person.avatar} size="sm" />
      <div className="min-w-0">
        <p className="font-semibold text-gray-900 dark:text-white text-sm truncate">
          {person.name}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
          {person.role}
        </p>
      </div>
    </div>
    <Button
      type="button"
      size="sm"
      variant={person.isFollowing ? 'secondary' : 'primary'}
      onClick={() => onFollow(person.id)}
    >
      {person.isFollowing ? 'Added' : 'Follow'}
    </Button>
  </div>
);

const TopicRow: React.FC<{
  topic: { tag: string; posts: string; velocity: string };
  onSelect: () => void;
}> = ({ topic, onSelect }) => (
  <button
    type="button"
    onClick={onSelect}
    className="w-full text-left p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
  >
    <div className="flex items-center justify-between gap-3">
      <div>
        <p className="font-bold text-blue-500">#{topic.tag}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">{topic.posts} posts</p>
      </div>
      <span className="text-sm font-semibold text-green-600 dark:text-green-400">
        {topic.velocity}
      </span>
    </div>
  </button>
);

const TopicCard: React.FC<{
  topic: { tag: string; posts: string; velocity: string };
}> = ({ topic }) => (
  <motion.article
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg p-5"
  >
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-2xl font-bold text-gray-900 dark:text-white">#{topic.tag}</p>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">{topic.posts} posts</p>
      </div>
      <span className="px-3 py-1 rounded-lg bg-green-50 dark:bg-green-900/30 text-sm font-semibold text-green-700 dark:text-green-300">
        {topic.velocity}
      </span>
    </div>
  </motion.article>
);

const EmptyState: React.FC<{ query: string }> = ({ query }) => (
  <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg p-8 text-center">
    <Search className="w-10 h-10 text-gray-400 mx-auto mb-3" />
    <h2 className="text-xl font-bold text-gray-900 dark:text-white">
      No results found
    </h2>
    <p className="mt-2 text-gray-600 dark:text-gray-400">
      {query ? `Nothing matched "${query}".` : 'Try another category or search term.'}
    </p>
  </div>
);
