# SocialHub - AI-Powered Social Media Platform

A modern, full-stack social media platform built with React, Vite, Tailwind CSS, and Supabase. Features AI-powered content generation, real-time messaging, and a beautiful responsive UI.

## 🚀 Features

### Authentication
- ✅ User Registration with Email Verification
- ✅ Secure Login/Logout
- ✅ Password Reset
- ✅ JWT Authentication
- ✅ Protected Routes

### User Profile
- ✅ Profile Picture & Cover Photo Upload
- ✅ Bio, Skills, and Interests
- ✅ Followers and Following System
- ✅ Edit Profile
- ✅ User Search

### Social Features
- ✅ Create Text Posts
- ✅ Upload Multiple Images
- ✅ Edit & Delete Posts
- ✅ Like, Comment, Share
- ✅ Save/Bookmark Posts
- ✅ Hashtag Support
- ✅ Infinite Scrolling Feed

### AI Features
- ✅ AI Post Generator
- ✅ AI Caption Generator
- ✅ AI Hashtag Recommendations
- ✅ AI Chatbot Assistant
- ✅ Content Suggestions
- ✅ Trending Topic Analysis

### UI/UX
- ✅ Modern Glassmorphism Design
- ✅ Dark Mode & Light Mode
- ✅ Smooth Animations & Transitions
- ✅ Fully Responsive (Mobile, Tablet, Desktop)
- ✅ Beautiful Landing Page
- ✅ Loading States & Skeletons
- ✅ Toast Notifications

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 4
- **Backend**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage
- **State Management**: Zustand
- **Routing**: React Router v6
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Date Formatting**: date-fns

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd socialhub
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   
   Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   VITE_OPENAI_API_KEY=your-openai-api-key (optional)
   ```

4. **Set up Supabase**

   Run the following SQL in your Supabase SQL Editor:

   ```sql
   -- Enable UUID extension
   CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

   -- Profiles table
   CREATE TABLE profiles (
     id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
     user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
     username TEXT UNIQUE NOT NULL,
     full_name TEXT NOT NULL,
     bio TEXT,
     avatar_url TEXT,
     cover_url TEXT,
     skills TEXT[],
     interests TEXT[],
     is_admin BOOLEAN DEFAULT FALSE,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Posts table
   CREATE TABLE posts (
     id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
     user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
     content TEXT NOT NULL,
     images TEXT[],
     hashtags TEXT[],
     likes_count INTEGER DEFAULT 0,
     comments_count INTEGER DEFAULT 0,
     shares_count INTEGER DEFAULT 0,
     is_ai_generated BOOLEAN DEFAULT FALSE,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Comments table
   CREATE TABLE comments (
     id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
     post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
     user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
     content TEXT NOT NULL,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Likes table
   CREATE TABLE likes (
     id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
     post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
     user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     UNIQUE(post_id, user_id)
   );

   -- Followers table
   CREATE TABLE followers (
     id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
     follower_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
     following_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     UNIQUE(follower_id, following_id)
   );

   -- Messages table
   CREATE TABLE messages (
     id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
     sender_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
     receiver_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
     content TEXT NOT NULL,
     is_read BOOLEAN DEFAULT FALSE,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Notifications table
   CREATE TABLE notifications (
     id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
     user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
     type TEXT NOT NULL,
     content TEXT NOT NULL,
     from_user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
     post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
     is_read BOOLEAN DEFAULT FALSE,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Saved Posts table
   CREATE TABLE saved_posts (
     id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
     user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
     post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     UNIQUE(user_id, post_id)
   );

   -- Reports table
   CREATE TABLE reports (
     id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
     reporter_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
     reported_user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
     post_id UUID REFERENCES posts(id) ON DELETE SET NULL,
     reason TEXT NOT NULL,
     status TEXT DEFAULT 'pending',
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Enable Row Level Security
   ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
   ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
   ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
   ALTER TABLE likes ENABLE ROW LEVEL SECURITY;
   ALTER TABLE followers ENABLE ROW LEVEL SECURITY;
   ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
   ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
   ALTER TABLE saved_posts ENABLE ROW LEVEL SECURITY;
   ALTER TABLE reports ENABLE ROW LEVEL SECURITY;

   -- Profiles Policies
   CREATE POLICY "Public profiles are viewable by everyone" ON profiles
     FOR SELECT USING (true);

   CREATE POLICY "Users can update own profile" ON profiles
     FOR UPDATE USING (auth.uid() = user_id);

   -- Posts Policies
   CREATE POLICY "Posts are viewable by everyone" ON posts
     FOR SELECT USING (true);

   CREATE POLICY "Users can create posts" ON posts
     FOR INSERT WITH CHECK (auth.uid() = user_id);

   CREATE POLICY "Users can update own posts" ON posts
     FOR UPDATE USING (auth.uid() = user_id);

   CREATE POLICY "Users can delete own posts" ON posts
     FOR DELETE USING (auth.uid() = user_id);

   -- Comments Policies
   CREATE POLICY "Comments are viewable by everyone" ON comments
     FOR SELECT USING (true);

   CREATE POLICY "Users can create comments" ON comments
     FOR INSERT WITH CHECK (auth.uid() = user_id);

   CREATE POLICY "Users can delete own comments" ON comments
     FOR DELETE USING (auth.uid() = user_id);

   -- Likes Policies
   CREATE POLICY "Likes are viewable by everyone" ON likes
     FOR SELECT USING (true);

   CREATE POLICY "Users can like posts" ON likes
     FOR INSERT WITH CHECK (auth.uid() = user_id);

   CREATE POLICY "Users can unlike posts" ON likes
     FOR DELETE USING (auth.uid() = user_id);

   -- Create Storage Buckets
   INSERT INTO storage.buckets (id, name, public) VALUES ('avatars', 'avatars', true);
   INSERT INTO storage.buckets (id, name, public) VALUES ('covers', 'covers', true);
   INSERT INTO storage.buckets (id, name, public) VALUES ('posts', 'posts', true);

   -- Storage Policies
   CREATE POLICY "Avatar images are publicly accessible" ON storage.objects
     FOR SELECT USING (bucket_id = 'avatars');

   CREATE POLICY "Users can upload their own avatar" ON storage.objects
     FOR INSERT WITH CHECK (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);

   CREATE POLICY "Users can update their own avatar" ON storage.objects
     FOR UPDATE USING (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Build for production**
   ```bash
   npm run build
   ```

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Environment Variables for Vercel

```
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-anon-key
```

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/
│   │   └── Navbar.tsx
│   ├── post/
│   │   ├── CreatePost.tsx
│   │   └── PostCard.tsx
│   └── ui/
│       ├── Avatar.tsx
│       ├── Button.tsx
│       ├── Input.tsx
│       └── Modal.tsx
├── config/
│   └── supabase.ts
├── pages/
│   ├── LandingPage.tsx
│   ├── LoginPage.tsx
│   ├── RegisterPage.tsx
│   ├── FeedPage.tsx
│   └── AIAssistantPage.tsx
├── store/
│   ├── authStore.ts
│   └── themeStore.ts
├── utils/
│   ├── aiService.ts
│   ├── cn.ts
│   └── helpers.ts
├── App.tsx
├── main.tsx
└── index.css
```

## 🎨 Features Showcase

### AI-Powered Content
- Generate engaging posts with one click
- Smart hashtag suggestions
- AI chatbot for content assistance
- Sentiment analysis

### Beautiful UI
- Glassmorphism design
- Smooth animations and transitions
- Dark/Light mode toggle
- Responsive design

### Social Interactions
- Like, comment, and share posts
- Follow/unfollow users
- Real-time notifications
- Direct messaging

## 🔐 Security

- Row Level Security (RLS) enabled
- JWT authentication
- Secure password hashing
- Protected API routes
- XSS protection

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Supabase for the backend infrastructure
- Tailwind CSS for the styling system
- Framer Motion for animations
- Lucide for beautiful icons

## 📧 Support

For support, email support@socialhub.com or open an issue in the repository.

---

Built with ❤️ using React, Vite, Tailwind CSS, and Supabase
