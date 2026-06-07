import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Smile, Image, Search, Plus } from 'lucide-react';
import { Avatar } from '../components/ui/Avatar';
import { formatRelativeTime } from '../utils/helpers';

interface Message {
    id: string;
    sender: string;
    content: string;
    timestamp: string;
    isOwn: boolean;
}

interface Conversation {
    id: string;
    user: {
        id: string;
        name: string;
        username: string;
        avatar?: string;
        isOnline: boolean;
    };
    messages: Message[];
    lastMessage: string;
    lastMessageTime: string;
    unreadCount: number;
}

export const MessagePage: React.FC = () => {
    const [conversations, setConversations] = useState<Conversation[]>([
        {
            id: '1',
            user: {
                id: '2',
                name: 'Sarah Johnson',
                username: 'sarahj',
                avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
                isOnline: true,
            },
            messages: [
                {
                    id: '1',
                    sender: 'Sarah',
                    content: 'Hey! How are you doing?',
                    timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
                    isOwn: false,
                },
                {
                    id: '2',
                    sender: 'You',
                    content: 'I\'m doing great! Just working on a new project 🚀',
                    timestamp: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
                    isOwn: true,
                },
                {
                    id: '3',
                    sender: 'Sarah',
                    content: 'That\'s awesome! I\'d love to hear more about it',
                    timestamp: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
                    isOwn: false,
                },
            ],
            lastMessage: 'That\'s awesome! I\'d love to hear more about it',
            lastMessageTime: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
            unreadCount: 1,
        },
        {
            id: '2',
            user: {
                id: '3',
                name: 'Mike Chen',
                username: 'mikechen',
                avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
                isOnline: false,
            },
            messages: [
                {
                    id: '1',
                    sender: 'Mike',
                    content: 'Thanks for the advice earlier!',
                    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
                    isOwn: false,
                },
                {
                    id: '2',
                    sender: 'You',
                    content: 'You\'re welcome! Let me know if you need anything else',
                    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
                    isOwn: true,
                },
            ],
            lastMessage: 'You\'re welcome! Let me know if you need anything else',
            lastMessageTime: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
            unreadCount: 0,
        },
        {
            id: '3',
            user: {
                id: '4',
                name: 'Emma Wilson',
                username: 'emmaw',
                avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
                isOnline: true,
            },
            messages: [
                {
                    id: '1',
                    sender: 'Emma',
                    content: 'Are you coming to the meetup on Saturday?',
                    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
                    isOwn: false,
                },
            ],
            lastMessage: 'Are you coming to the meetup on Saturday?',
            lastMessageTime: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
            unreadCount: 1,
        },
    ]);

    const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(
        conversations[0]
    );
    const [messageInput, setMessageInput] = useState('');
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);

    const emojis = ['😀', '😂', '😍', '🤔', '😎', '🚀', '💯', '👍', '❤️', '🎉', '🔥', '✨', '💡', '🌟', '😘', '🥳'];

    const handleSendMessage = () => {
        if (!messageInput.trim() || !selectedConversation) return;

        const newMessage: Message = {
            id: Date.now().toString(),
            sender: 'You',
            content: messageInput.trim(),
            timestamp: new Date().toISOString(),
            isOwn: true,
        };

        setConversations((prev) =>
            prev.map((conv) =>
                conv.id === selectedConversation.id
                    ? {
                        ...conv,
                        messages: [...conv.messages, newMessage],
                        lastMessage: newMessage.content,
                        lastMessageTime: newMessage.timestamp,
                        unreadCount: 0,
                    }
                    : conv
            )
        );

        // Update selected conversation
        setSelectedConversation((prev) =>
            prev
                ? {
                    ...prev,
                    messages: [...prev.messages, newMessage],
                    lastMessage: newMessage.content,
                    lastMessageTime: newMessage.timestamp,
                    unreadCount: 0,
                }
                : null
        );

        setMessageInput('');
        setShowEmojiPicker(false);
    };

    const addEmoji = (emoji: string) => {
        setMessageInput(messageInput + emoji);
        setShowEmojiPicker(false);
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
            {/* Conversations List */}
            <div className="w-full md:w-96 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col">
                {/* Header */}
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between mb-4">
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Messages</h1>
                        <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                            <Plus className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                        </button>
                    </div>

                    {/* Search */}
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search conversations..."
                            className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>

                {/* Conversations */}
                <div className="flex-1 overflow-y-auto space-y-1 p-2">
                    {conversations.map((conversation) => (
                        <motion.button
                            key={conversation.id}
                            onClick={() => setSelectedConversation(conversation)}
                            className={`w-full p-3 rounded-lg transition-colors text-left ${selectedConversation?.id === conversation.id
                                    ? 'bg-blue-100 dark:bg-blue-900/30'
                                    : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                                }`}
                        >
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <Avatar src={conversation.user.avatar} size="md" />
                                    {conversation.user.isOnline && (
                                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-gray-800"></div>
                                    )}
                                </div>

                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between">
                                        <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                                            {conversation.user.name}
                                        </h3>
                                        <span className="text-xs text-gray-500 dark:text-gray-400 flex-shrink-0">
                                            {formatRelativeTime(conversation.lastMessageTime)}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                                        {conversation.lastMessage}
                                    </p>
                                </div>

                                {conversation.unreadCount > 0 && (
                                    <div className="flex-shrink-0 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                                        <span className="text-xs text-white font-semibold">
                                            {conversation.unreadCount}
                                        </span>
                                    </div>
                                )}
                            </div>
                        </motion.button>
                    ))}
                </div>
            </div>

            {/* Chat Area */}
            {selectedConversation ? (
                <div className="hidden md:flex md:flex-1 flex-col bg-white dark:bg-gray-800">
                    {/* Chat Header */}
                    <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <Avatar src={selectedConversation.user.avatar} size="lg" />
                                {selectedConversation.user.isOnline && (
                                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-gray-800"></div>
                                )}
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                                    {selectedConversation.user.name}
                                </h2>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    {selectedConversation.user.isOnline ? 'Active now' : 'Offline'}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-4">
                        {selectedConversation.messages.map((message) => (
                            <motion.div
                                key={message.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-xs px-4 py-2 rounded-lg ${message.isOwn
                                            ? 'bg-blue-500 text-white'
                                            : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                                        }`}
                                >
                                    <p className="text-sm">{message.content}</p>
                                    <p
                                        className={`text-xs mt-1 ${message.isOwn ? 'text-blue-100' : 'text-gray-500 dark:text-gray-400'
                                            }`}
                                    >
                                        {formatRelativeTime(message.timestamp)}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Input */}
                    <div className="p-6 border-t border-gray-200 dark:border-gray-700">
                        <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 rounded-lg p-2">
                            <button className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors">
                                <Image className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                            </button>

                            <input
                                type="text"
                                value={messageInput}
                                onChange={(e) => setMessageInput(e.target.value)}
                                onKeyPress={(e) => {
                                    if (e.key === 'Enter') {
                                        handleSendMessage();
                                    }
                                }}
                                placeholder="Type a message..."
                                className="flex-1 bg-transparent text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none"
                            />

                            <div className="relative">
                                <button
                                    onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                                    className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors"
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
                                onClick={handleSendMessage}
                                disabled={!messageInput.trim()}
                                className="p-2 text-blue-500 hover:text-blue-600 disabled:opacity-50 transition-colors"
                            >
                                <Send className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="hidden md:flex md:flex-1 flex-col items-center justify-center bg-gray-50 dark:bg-gray-900">
                    <p className="text-gray-600 dark:text-gray-400">Select a conversation to start messaging</p>
                </div>
            )}
        </div>
    );
};
