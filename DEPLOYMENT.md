# Deployment Guide

## Prerequisites

1. **Supabase Account**: Create a free account at https://supabase.com
2. **Vercel Account**: Create a free account at https://vercel.com
3. **GitHub Account**: For code repository

## Step 1: Set up Supabase

### 1.1 Create a New Project
1. Go to https://app.supabase.com
2. Click "New Project"
3. Fill in project details:
   - Name: socialhub (or your choice)
   - Database Password: Generate a strong password
   - Region: Choose closest to your users
4. Wait for project to be created (~2 minutes)

### 1.2 Get API Keys
1. Go to Project Settings > API
2. Copy the following:
   - Project URL (VITE_SUPABASE_URL)
   - anon/public key (VITE_SUPABASE_ANON_KEY)

### 1.3 Run Database Schema
1. Go to SQL Editor in your Supabase dashboard
2. Copy the entire SQL schema from README.md
3. Click "Run" to execute

### 1.4 Configure Authentication
1. Go to Authentication > Providers
2. Enable Email provider
3. Configure email templates (optional)
4. Set up redirect URLs:
   - Site URL: https://yourdomain.com
   - Redirect URLs: https://yourdomain.com/**, http://localhost:5173/**

### 1.5 Set up Storage
1. Go to Storage
2. Buckets should be created automatically by SQL schema
3. Verify these buckets exist:
   - avatars
   - covers
   - posts

## Step 2: Deploy to Vercel

### 2.1 Push Code to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/socialhub.git
git push -u origin main
```

### 2.2 Import to Vercel
1. Go to https://vercel.com
2. Click "New Project"
3. Import your GitHub repository
4. Configure project:
   - Framework Preset: Vite
   - Root Directory: ./
   - Build Command: `npm run build`
   - Output Directory: `dist`

### 2.3 Add Environment Variables
In Vercel project settings, add:
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 2.4 Deploy
1. Click "Deploy"
2. Wait for deployment to complete
3. Your site will be live at: https://your-project.vercel.app

## Step 3: Post-Deployment Configuration

### 3.1 Update Supabase Redirect URLs
1. Go to Supabase Authentication settings
2. Add your Vercel domain to redirect URLs:
   - https://your-project.vercel.app/**

### 3.2 Test the Application
1. Visit your deployed site
2. Test user registration
3. Test login/logout
4. Create a test post
5. Test all major features

## Step 4: Custom Domain (Optional)

### 4.1 Add Domain in Vercel
1. Go to Project Settings > Domains
2. Add your custom domain
3. Follow DNS configuration instructions

### 4.2 Update Supabase
1. Add custom domain to Supabase redirect URLs

## Environment Variables Reference

```env
# Required
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Optional (for production AI features)
VITE_OPENAI_API_KEY=sk-...
```

## Troubleshooting

### Build Failures
- Ensure all dependencies are in package.json
- Check that environment variables are set correctly
- Review build logs in Vercel

### Authentication Issues
- Verify Supabase URL and keys are correct
- Check redirect URLs are properly configured
- Ensure email templates are set up

### Database Errors
- Verify SQL schema was executed successfully
- Check Row Level Security policies
- Ensure tables exist

### Storage Issues
- Verify storage buckets exist
- Check storage policies
- Ensure public access is enabled where needed

## Performance Optimization

1. **Enable Vercel Analytics**
   - Go to Project Settings > Analytics
   - Enable Web Analytics

2. **Configure Caching**
   - Vercel automatically handles caching
   - Configure cache headers if needed

3. **Image Optimization**
   - Use Vercel Image Optimization
   - Compress images before upload

## Security Best Practices

1. **Never commit .env files**
2. **Use environment variables for all secrets**
3. **Enable Row Level Security in Supabase**
4. **Set up proper CORS policies**
5. **Regular security updates**

## Monitoring

1. **Vercel Dashboard**
   - Monitor deployments
   - Check analytics
   - Review logs

2. **Supabase Dashboard**
   - Monitor database usage
   - Check API usage
   - Review auth logs

## Continuous Deployment

Every push to main branch will automatically deploy to Vercel:

```bash
git add .
git commit -m "Update feature"
git push origin main
```

## Rollback

If something goes wrong:
1. Go to Vercel deployments
2. Find the last working deployment
3. Click "..." menu
4. Select "Promote to Production"

## Support

For issues:
- Check Vercel documentation: https://vercel.com/docs
- Check Supabase documentation: https://supabase.com/docs
- Review project README.md

---

**Deployment Checklist:**
- [ ] Supabase project created
- [ ] Database schema executed
- [ ] Storage buckets configured
- [ ] Environment variables set
- [ ] Code pushed to GitHub
- [ ] Vercel project created
- [ ] Environment variables added to Vercel
- [ ] First deployment successful
- [ ] Authentication tested
- [ ] All features working
- [ ] Custom domain configured (optional)

Congratulations! Your SocialHub platform is now live! 🎉
