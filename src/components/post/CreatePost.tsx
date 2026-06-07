import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image, Smile, Sparkles, X, Loader } from 'lucide-react';
import { Button } from '../ui/Button';
import { Avatar } from '../ui/Avatar';
import { useAuthStore } from '../../store/authStore';
import { generateAIPost, generateHashtags } from '../../utils/aiService';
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

interface CreatePostProps {
  onPostCreated?: (post: Post) => void;
}

export const CreatePost: React.FC<CreatePostProps> = ({ onPostCreated }) => {
  const { profile, user } = useAuthStore();
  const [content, setContent] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isAIGenerating, setIsAIGenerating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const handleAIGenerate = async () => {
    setIsAIGenerating(true);
    try {
      const aiContent = await generateAIPost({
        tone: 'professional',
        length: 'medium',
      });
      setContent(aiContent);
      toast.success('AI content generated!');
    } catch (error) {
      toast.error('Failed to generate AI content');
    } finally {
      setIsAIGenerating(false);
    }
  };

  const handleGenerateHashtags = async () => {
    if (!content) {
      toast.error('Please write some content first');
      return;
    }

    try {
      const hashtags = await generateHashtags(content);
      setContent(content + '\n\n' + hashtags.join(' '));
      toast.success('Hashtags added!');
    } catch (error) {
      toast.error('Failed to generate hashtags');
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImages((prev) => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (!content.trim() && images.length === 0) {
      toast.error('Please add some content or images');
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Create new post object
      const newPost: Post = {
        id: Date.now().toString(),
        user: {
          id: user?.id || '1',
          name: profile?.full_name || 'Anonymous',
          username: profile?.username || 'user',
          avatar: profile?.avatar_url || '',
        },
        content: content.trim(),
        images: images.length > 0 ? images : undefined,
        likes: 0,
        comments: 0,
        shares: 0,
        isLiked: false,
        isSaved: false,
        createdAt: new Date().toISOString(),
      };

      toast.success('Post created successfully!');
      setContent('');
      setImages([]);
      setIsExpanded(false);
      onPostCreated?.(newPost);
    } catch (error) {
      toast.error('Failed to create post');
    } finally {
      setIsSubmitting(false);
    }
  };

  const emojis = ['😀', '😂', '😍', '🤔', '😎', '🚀', '💯', '👍', '❤️', '🎉', '🔥', '✨', '💻', '🌟', '😘', '🥳'];

  const addEmoji = (emoji: string) => {
    setContent(content + emoji);
    setShowEmojiPicker(false);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex gap-4">
        <Avatar src={profile?.avatar_url} size="md" />

        <div className="flex-1">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onFocus={() => setIsExpanded(true)}
            placeholder="What's on your mind?"
            className="w-full bg-transparent text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 resize-none focus:outline-none"
            rows={isExpanded ? 4 : 1}
          />

          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 space-y-4"
              >
                {/* Image Preview */}
                {images.length > 0 && (
                  <div className="grid grid-cols-2 gap-2">
                    {images.map((img, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={img}
                          alt={`Upload ${index + 1}`}
                          className="w-full h-32 object-cover rounded-lg"
                        />
                        <button
                          onClick={() => removeImage(index)}
                          className="absolute top-2 right-2 p-1 bg-black/50 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* AI Tools */}
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={handleAIGenerate}
                    disabled={isAIGenerating}
                    className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50"
                  >
                    {isAIGenerating ? (
                      <Loader className="w-4 h-4 animate-spin" />
                    ) : (
                      <Sparkles className="w-4 h-4" />
                    )}
                    <span className="text-sm font-medium">Generate with AI</span>
                  </button>

                  <button
                    onClick={handleGenerateHashtags}
                    className="flex items-center gap-2 px-3 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
                  >
                    <span className="text-sm font-medium"># Add Hashtags</span>
                  </button>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex gap-2 relative">
                    <label className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg cursor-pointer transition-colors">
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                      <Image className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    </label>
                    <button
                      onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                      className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                    >
                      <Smile className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    </button>

                    {/* Emoji Picker */}
                    {showEmojiPicker && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="absolute bottom-full left-0 mb-2 bg-white dark:bg-gray-700 rounded-lg shadow-xl border border-gray-200 dark:border-gray-600 p-3 grid grid-cols-4 gap-2 w-max"
                      >
                        {emojis.map((emoji) => (
                          <button
                            key={emoji}
                            onClick={() => addEmoji(emoji)}
                            className="text-2xl hover:scale-125 transition-transform"
                          >
                            {emoji}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setIsExpanded(false);
                        setContent('');
                        setImages([]);
                        setShowEmojiPicker(false);
                      }}
                    >
                      Cancel
                    </Button>
                    <Button
                      size="sm"
                      onClick={handleSubmit}
                      isLoading={isSubmitting}
                      disabled={!content.trim() && images.length === 0}
                    >
                      Post
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
