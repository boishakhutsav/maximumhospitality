# Deployment Guide - Maximum Hospitality

## GitHub Setup

### 1. Create Repository on GitHub

1. Go to [GitHub](https://github.com/new)
2. Create a new repository named `maximum-hospitality`
3. Do NOT initialize with README (we already have one)
4. Copy the repository URL

### 2. Push to GitHub

From the project root directory, run:

```bash
# Set the remote repository
git remote add origin https://github.com/YOUR_USERNAME/maximum-hospitality.git

# Or if remote already exists, update it
git remote set-url origin https://github.com/YOUR_USERNAME/maximum-hospitality.git

# Stage all changes
git add .

# Create initial commit
git commit -m "Initial commit: Maximum Hospitality website with React, Tailwind CSS, and responsive design"

# Push to GitHub
git branch -M main
git push -u origin main
```

## GitHub Pages Deployment

### Option 1: Automatic with GitHub Actions

1. In your GitHub repository, go to **Settings → Pages**
2. Under "Build and deployment", select **GitHub Actions** as the source
3. Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
      
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

4. Push this file to GitHub
5. GitHub Actions will automatically deploy on every push to main

### Option 2: Manual Deployment

```bash
# Build the project
npm run build

# Deploy using gh-pages package (if installed)
npm run deploy
```

## Vercel Deployment (Recommended)

### 1. Connect to Vercel

1. Go to [Vercel](https://vercel.com)
2. Sign in with GitHub
3. Click "New Project"
4. Select your GitHub repository
5. Click "Import"

### 2. Configure Build Settings

- **Framework**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Node Version**: 18.x

### 3. Deploy

Vercel will automatically deploy on every push to main branch.

## Netlify Deployment

### 1. Connect to Netlify

1. Go to [Netlify](https://netlify.com)
2. Click "New site from Git"
3. Connect your GitHub account
4. Select the repository
5. Click "Deploy site"

### 2. Build Settings

- **Build command**: `npm run build`
- **Publish directory**: `dist`

## Environment Variables

Create a `.env.local` file in the root (for local development):

```
VITE_APP_NAME=Maximum Hospitality
```

For production deployment, set these in your hosting platform's environment variables section.

## Production Checklist

- [ ] Update external links in components (BookMeriHotel, BookMeriStay URLs)
- [ ] Test all forms and links
- [ ] Verify responsive design on mobile devices
- [ ] Check SEO meta tags in index.html
- [ ] Test contact form functionality
- [ ] Verify image loading and optimization
- [ ] Test navigation and smooth scrolling
- [ ] Check browser compatibility
- [ ] Optimize images for web
- [ ] Set up analytics (Google Analytics, etc.)

## Monitoring

After deployment:

1. Monitor site performance using Lighthouse
2. Set up error tracking (e.g., Sentry)
3. Monitor user analytics
4. Check Core Web Vitals

## Future Enhancements

- [ ] Add backend API for contact form submissions
- [ ] Implement email notifications
- [ ] Add WhatsApp chat widget
- [ ] Create admin dashboard for property management
- [ ] Add booking system integration
- [ ] Implement user reviews/ratings
- [ ] Add multi-language support
- [ ] Implement SEO optimization
