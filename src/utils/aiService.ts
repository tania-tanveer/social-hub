// AI Service for various AI-powered features
// In production, this should call your backend API that securely handles API keys

export interface AIGeneratePostParams {
  topic?: string;
  tone?: 'professional' | 'casual' | 'funny' | 'inspiring';
  length?: 'short' | 'medium' | 'long';
}

export interface AICaptionParams {
  context: string;
  style?: 'creative' | 'simple' | 'engaging';
}

// Simulated AI responses (replace with actual OpenAI API calls in production)
const mockAIResponses = {
  postIdeas: [
    "Just achieved a major milestone in my coding journey! 🚀 Remember, every expert was once a beginner. Keep pushing forward! #coding #motivation",
    "Excited to share my latest project with you all! Working on something amazing that will change how we interact with technology. Stay tuned! 💡 #innovation",
    "Coffee, code, and creativity – the perfect recipe for a productive day! ☕️ What's your go-to productivity formula? #devlife #productivity",
    "Learning never stops in tech. Just completed an amazing course on AI and machine learning. The future is here! 🤖 #AI #learning",
  ],
  captions: [
    "Every moment counts. Make them memorable! ✨",
    "Living my best life, one day at a time 🌟",
    "Creating memories that will last forever 📸",
    "Chasing dreams and catching moments 💫",
  ],
  hashtags: [
    ['#motivation', '#success', '#inspiration', '#goals'],
    ['#technology', '#innovation', '#future', '#tech'],
    ['#lifestyle', '#happiness', '#wellness', '#mindfulness'],
    ['#creativity', '#art', '#design', '#inspiration'],
  ],
};

export const generateAIPost = async (_params: AIGeneratePostParams): Promise<string> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const randomIndex = Math.floor(Math.random() * mockAIResponses.postIdeas.length);
  return mockAIResponses.postIdeas[randomIndex];
};

export const generateAICaption = async (_params: AICaptionParams): Promise<string> => {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const randomIndex = Math.floor(Math.random() * mockAIResponses.captions.length);
  return mockAIResponses.captions[randomIndex];
};

export const generateHashtags = async (_content: string): Promise<string[]> => {
  await new Promise((resolve) => setTimeout(resolve, 800));

  const randomIndex = Math.floor(Math.random() * mockAIResponses.hashtags.length);
  return mockAIResponses.hashtags[randomIndex];
};

export const analyzeContentSentiment = async (content: string): Promise<{
  sentiment: 'positive' | 'neutral' | 'negative';
  score: number;
}> => {
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Simple mock sentiment analysis
  const positiveWords = ['great', 'amazing', 'wonderful', 'excellent', 'love', 'awesome'];
  const negativeWords = ['bad', 'terrible', 'awful', 'hate', 'worst'];

  const lowerContent = content.toLowerCase();
  const positiveCount = positiveWords.filter((word) => lowerContent.includes(word)).length;
  const negativeCount = negativeWords.filter((word) => lowerContent.includes(word)).length;

  if (positiveCount > negativeCount) {
    return { sentiment: 'positive', score: 0.8 };
  } else if (negativeCount > positiveCount) {
    return { sentiment: 'negative', score: 0.3 };
  }
  return { sentiment: 'neutral', score: 0.5 };
};

export const suggestCommentReplies = async (_comment: string): Promise<string[]> => {
  await new Promise((resolve) => setTimeout(resolve, 700));

  return [
    "Thanks for sharing your thoughts! 🙏",
    "I completely agree with you!",
    "That's a great perspective! 💡",
    "Appreciate your feedback!",
  ];
};

export const getTrendingTopics = async (): Promise<string[]> => {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return [
    '#AI',
    '#WebDevelopment',
    '#MachineLearning',
    '#Technology',
    '#Innovation',
    '#Coding',
    '#DigitalTransformation',
    '#FutureOfWork',
  ];
};

// AI Chatbot Assistant
export const chatWithAI = async (_message: string): Promise<string> => {
  await new Promise((resolve) => setTimeout(resolve, 1200));

  const responses = [
    "That's an interesting question! I'm here to help you create better content and engage with your audience.",
    "Great! I can help you generate posts, captions, and hashtags. What would you like to create?",
    "I'm your AI assistant for social media. I can help with content creation, engagement strategies, and more!",
    "Let me help you with that! I can generate creative content tailored to your needs.",
  ];

  const randomIndex = Math.floor(Math.random() * responses.length);
  return responses[randomIndex];
};
