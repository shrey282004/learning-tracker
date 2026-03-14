# Vercel Deployment Guide 🚀

A step-by-step guide to deploy your Daily Learning Streak Tracker to Vercel.

## Prerequisites ✅
- GitHub account (free)
- Vercel account (free)
- Your project pushed to GitHub

## Step 1: Initialize Git Repository

```bash
cd "c:\Users\kunal\OneDrive\Desktop\New folder"

# Initialize git
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Daily Learning Streak Tracker"

# Rename to main branch (if needed)
git branch -M main
```

## Step 2: Create GitHub Repository

1. Go to [GitHub](https://github.com/new)
2. Create a new repository named `streak-tracker`
3. **Do NOT** initialize with README (you already have one)
4. Click "Create repository"

## Step 3: Push Code to GitHub

After creating the repository, GitHub will show you these commands. Run them:

```bash
git remote add origin https://github.com/YOUR-USERNAME/streak-tracker.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your actual GitHub username.

## Step 4: Deploy to Vercel

### Option A: Web Dashboard (Easiest)

1. Go to [Vercel](https://vercel.com/signup) and sign up with GitHub
2. Click "New Project"
3. Select your `streak-tracker` repository
4. Accept default settings
   - Framework: Next.js
   - Root Directory: ./
   - Build Command: `npm run build`
   - Start Command: `npm run start`
5. Click "Deploy"

**That's it!** Vercel will automatically build and deploy your app.

### Option B: Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Deploy from project directory
cd "c:\Users\kunal\OneDrive\Desktop\New folder"
vercel

# Follow the prompts and connect your GitHub
```

## Step 5: Access Your Live App

After deployment, Vercel will give you a URL like:
```
https://streak-tracker-xxx.vercel.app
```

### Share Your Deployment Links

You'll need to submit:
1. **GitHub Repository URL**: `https://github.com/YOUR-USERNAME/streak-tracker`
2. **Vercel Live Link**: `https://your-streak-tracker.vercel.app`

## Environment Configuration

Your app uses local JSON file storage. For Vercel:
- ✅ Works great with `/tmp` directory (Vercel's serverless functions)
- Consider upgrading to database later for production

## Handling Data Persistence

Since Vercel is serverless:

### Current Setup (Development)
- Uses JSON file in project root
- Works locally and on Vercel
- Data resets on Vercel redeploys

### For Production (Optional)
Consider adding a database:
- **Option 1**: Use Vercel KV (Redis) - easiest
- **Option 2**: PostgreSQL with Prisma
- **Option 3**: MongoDB Atlas

## Troubleshooting

### "Build failed" error
- Check build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Run `npm run build` locally to test

### Data not persisting
- Vercel's file system is temporary
- Current app uses `/tmp` for data
- Consider switching to a database for production

### Port Issues
- Vercel handles port automatically
- No configuration needed

## Auto-Deployment

After connecting to Vercel:
- Every push to GitHub **automatically** triggers a new deploy
- Check "Deployments" tab in Vercel dashboard

## Undoing Deployment

To rollback to a previous version:
1. Go to Vercel Dashboard
2. Click on the project
3. Go to "Deployments"
4. Click "Promote to Production" on an older deployment

## Local Development After Deployment

```bash
# Latest changes are on GitHub
git pull origin main

# Test locally
npm run dev

# Make changes and push
git add .
git commit -m "Your changes"
git push origin main

# Vercel auto-deploys!
```

## Monitoring Your Deployment

In Vercel Dashboard:
- **Deployments**: See all deployment history
- **Analytics**: Track page performance
- **Logs**: View server logs
- **Settings**: Configure environment variables

## Next Steps

1. ✅ Deploy to Vercel
2. ✅ Test the live app
3. ✅ Share links with instructor
4. 📱 Optional: Add more features (users, database, etc.)

---

**Congratulations! Your app is now live on the internet! 🎉**

For support: [Vercel Docs](https://vercel.com/docs)
