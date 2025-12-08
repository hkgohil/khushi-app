# Step-by-Step Guide: Deploy to Vercel

This guide will walk you through deploying your Khushi blouse website to Vercel.

## Prerequisites

1. ✅ Your project is ready (images are in place)
2. ✅ You have a GitHub account (free)
3. ✅ You have a Vercel account (free)

---

## Method 1: Deploy via Vercel Dashboard (Recommended for Beginners)

### Step 1: Push Your Code to GitHub

1. **Open Terminal/Command Prompt** in your project folder (`D:\khushi\khushi`)

2. **Initialize Git** (if not already done):
   ```bash
   git init
   ```

3. **Add all files**:
   ```bash
   git add .
   ```

4. **Create your first commit**:
   ```bash
   git commit -m "Initial commit - Khushi blouse website"
   ```

5. **Create a new repository on GitHub**:
   - Go to https://github.com/new
   - Name it (e.g., `khushi-blouse-website`)
   - Don't initialize with README (you already have code)
   - Click "Create repository"

6. **Connect and push to GitHub**:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```
   *(Replace YOUR_USERNAME and YOUR_REPO_NAME with your actual GitHub username and repository name)*

### Step 2: Deploy to Vercel

1. **Go to Vercel**: https://vercel.com

2. **Sign up/Login**:
   - Click "Sign Up" or "Log In"
   - Choose "Continue with GitHub" (easiest option)

3. **Import Your Project**:
   - Click "Add New..." → "Project"
   - You'll see your GitHub repositories
   - Find and click "Import" next to your `khushi-blouse-website` repository

4. **Configure Project**:
   - **Framework Preset**: Vercel will auto-detect "Next.js" ✅
   - **Root Directory**: Leave as default (or set to `khushi` if your project is in a subfolder)
   - **Build Command**: `npm run build` (auto-filled)
   - **Output Directory**: `.next` (auto-filled)
   - **Install Command**: `npm install` (auto-filled)

5. **Deploy**:
   - Click "Deploy" button
   - Wait 2-3 minutes for build to complete
   - 🎉 Your site will be live!

6. **Get Your Live URL**:
   - After deployment, you'll see a URL like: `https://your-project-name.vercel.app`
   - This is your live website!

---

## Method 2: Deploy via Vercel CLI (For Advanced Users)

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Login to Vercel

```bash
vercel login
```

### Step 3: Deploy

Navigate to your project folder and run:

```bash
cd D:\khushi\khushi
vercel
```

Follow the prompts:
- Set up and deploy? **Yes**
- Which scope? (Select your account)
- Link to existing project? **No** (for first time)
- Project name? (Press Enter for default or type a name)
- Directory? (Press Enter for current directory)
- Override settings? **No**

### Step 4: Production Deploy

For production deployment:

```bash
vercel --prod
```

---

## Important Notes

### ✅ Before Deploying - Checklist

- [x] All images are in `public/` folder
- [x] Image paths in `blouse-gallery.tsx` match actual filenames
- [x] No errors when running `npm run build` locally
- [x] Code is pushed to GitHub

### 🔧 Build Test (Run Before Deploying)

Test your build locally first:

```bash
npm run build
```

If this succeeds without errors, you're ready to deploy!

### 📝 After Deployment

1. **Custom Domain** (Optional):
   - Go to your project settings on Vercel
   - Click "Domains"
   - Add your custom domain

2. **Environment Variables** (If needed):
   - If you add any `.env` variables later
   - Go to Project Settings → Environment Variables
   - Add them there

3. **Automatic Deployments**:
   - Every time you push to GitHub, Vercel will automatically redeploy
   - You can see deployment history in Vercel dashboard

---

## Troubleshooting

### Build Fails?

1. **Check build logs** in Vercel dashboard
2. **Test locally**: Run `npm run build` to see errors
3. **Common issues**:
   - Missing dependencies → Run `npm install`
   - TypeScript errors → Fix in your code
   - Image path errors → Check image filenames match exactly

### Images Not Showing?

1. Make sure images are in `public/` folder
2. Check image paths start with `/` (e.g., `/image1.jpeg`)
3. Verify filenames match exactly (case-sensitive)

### Need Help?

- Vercel Docs: https://vercel.com/docs
- Vercel Support: https://vercel.com/support

---

## Quick Reference Commands

```bash
# Test build locally
npm run build

# Start local server
npm run dev

# Deploy to Vercel (CLI method)
vercel

# Production deploy (CLI method)
vercel --prod
```

---

**That's it! Your website will be live on Vercel in minutes! 🚀**

