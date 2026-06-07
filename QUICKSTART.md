# Quick Start Guide - SocialHub

Get your SocialHub platform running in 5 minutes!

## 🚀 Prerequisites

Before you begin, make sure you have:
- Node.js 18+ installed
- npm or yarn package manager
- A Supabase account (free tier works!)
- Git installed

## ⚡ Quick Setup (5 Minutes)

### Step 1: Clone & Install (1 minute)

```bash
# Clone the repository
git clone <your-repo-url>
cd socialhub

# Install dependencies
npm install
```

### Step 2: Supabase Setup (2 minutes)

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project (takes ~2 minutes)
3. Go to **Settings** → **API** and copy:
   - Project URL
   - anon/public key

### Step 3: Environment Setup (30 seconds)

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=your-project-url-here
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### Step 4: Database Setup (1 minute)

1. In your Supabase dashboard, go to **SQL Editor**
2. Copy all content from `supabase-schema.sql`
3. Paste and click **Run**
4. Wait for "Success" message

### Step 5: Run the App (30 seconds)

```bash
npm run dev
```

Visit: `http://localhost:5173`

## 🎉 You're Done!

Your social media platform is now running locally!

## 📋 What You Can Do Now

### Create Your First Account
1. Click "Get Started" or "Sign Up"
2. Fill in your details
3. Check your email for verification (if enabled)
4. Login and explore!

### Test Features
- ✅ Create a post
- ✅ Upload images
- ✅ Try the AI Assistant
- ✅ Generate AI content
- ✅ Like and comment
- ✅ Toggle dark mode
- ✅ Edit your profile

## 🛠️ Development Tips

### Hot Reload
The app supports hot module replacement - changes appear instantly!

### Check Logs
- Browser console for frontend errors
- Supabase logs for backend issues
- Network tab for API calls

### Database
View your data in Supabase:
- **Table Editor**: See all your data
- **Authentication**: Manage users
- **Storage**: View uploaded files

## 📦 Build for Production

```bash
# Build the app
npm run build

# Preview production build
npm run preview
```

## 🚀 Deploy to Vercel (Optional - 2 minutes)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variables when prompted
```

Or use the Vercel dashboard:
1. Import your GitHub repo
2. Add environment variables
3. Click Deploy!

## 🐛 Troubleshooting

### "Authentication Error"
- Check your Supabase URL and key in `.env`
- Make sure they match your project settings

### "Database Error"
- Verify the SQL schema ran successfully
- Check table creation in Supabase Table Editor

### "Cannot Upload Images"
- Ensure storage buckets were created
- Check storage policies in Supabase

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📚 Learn More

- [Full README](./README.md) - Complete documentation
- [Features List](./FEATURES.md) - All features explained
- [Deployment Guide](./DEPLOYMENT.md) - Production deployment

## 🆘 Need Help?

Common issues:
1. **Port 5173 already in use**: Kill the process or use a different port
2. **Module not found**: Run `npm install` again
3. **Supabase connection**: Verify your credentials

## 🎯 Next Steps

### Customize Your Platform
1. Update branding in `src/pages/LandingPage.tsx`
2. Modify colors in Tailwind config
3. Add your logo
4. Customize features

### Add Real AI
1. Get OpenAI API key
2. Update `src/utils/aiService.ts`
3. Replace mock functions with real API calls

### Configure Email
1. In Supabase → Authentication → Email Templates
2. Customize verification emails
3. Set up SMTP (optional)

### Enable Real-time Features
1. Messages: Use Supabase Realtime
2. Notifications: Set up subscriptions
3. Live updates: Configure channels

## 🔐 Production Checklist

Before going live:
- [ ] Update environment variables
- [ ] Configure custom domain
- [ ] Set up SSL/HTTPS
- [ ] Enable email verification
- [ ] Configure storage limits
- [ ] Set up error tracking
- [ ] Add analytics
- [ ] Test all features
- [ ] Security audit
- [ ] Performance optimization

## 💡 Pro Tips

### Development
- Use React DevTools browser extension
- Install the Supabase CLI for local development
- Enable dark mode while coding (easier on eyes!)

### Testing
- Test on multiple devices
- Try different screen sizes
- Test with slow internet
- Clear cache between tests

### Performance
- Use Lighthouse for audits
- Check bundle size: `npm run build`
- Monitor Supabase usage
- Optimize images before upload

## 🎨 Customization Ideas

Easy changes to make it yours:
1. Change color scheme (primary, secondary colors)
2. Update fonts in Tailwind config
3. Modify the landing page hero
4. Add your own features
5. Change navigation structure
6. Customize post card design

## 📱 Mobile Development

Want a mobile app?
- Use React Native with same backend
- Share business logic
- Reuse Supabase integration
- Build for iOS and Android

---

**Need something not covered here?**
Check the full [README.md](./README.md) or [DEPLOYMENT.md](./DEPLOYMENT.md)

Happy coding! 🚀
