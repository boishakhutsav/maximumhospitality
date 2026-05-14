# GitHub Setup Instructions

## Quick Start

To push this Maximum Hospitality project to GitHub, follow these steps:

### Step 1: Create a GitHub Repository

1. Go to https://github.com/new
2. Repository name: `maximum-hospitality`
3. Description: "Maximum Hospitality - Hotel Booking Website for Kolkata"
4. Choose Public (recommended for portfolio)
5. DO NOT initialize with README, .gitignore, or license (we already have these)
6. Click "Create repository"

### Step 2: Get Your Repository URL

After creating, you'll see a page with your repository URL. It looks like:
```
https://github.com/YOUR_USERNAME/maximum-hospitality.git
```

Copy this URL.

### Step 3: Push to GitHub

Run these commands in your project terminal:

```bash
# Configure git (if not already done)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/maximum-hospitality.git

# Stage all files
git add .

# Create initial commit
git commit -m "Initial commit: Maximum Hospitality website - React, Tailwind CSS, responsive design"

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

### Step 4: Verify

1. Go to your GitHub repository URL
2. You should see all your files and the README.md displayed

## Project Files Included

✅ **React Components**
- Navbar with mobile menu
- Hero section with Kolkata imagery
- About section with statistics
- Brands showcase
- Properties grid (3 hotels)
- Services section
- Why Us section
- Contact form
- Footer

✅ **Configuration Files**
- `vite.config.ts` - Vite configuration
- `tailwind.config.ts` - Tailwind CSS setup
- `tsconfig.json` - TypeScript configuration
- `package.json` - Dependencies and scripts

✅ **Documentation**
- `README.md` - Project overview
- `DEPLOYMENT.md` - Deployment guides
- `.gitignore` - Git ignore rules
- `.env.example` - Environment variables template

## Next Steps

### Option A: Deploy to GitHub Pages (Free)
See `DEPLOYMENT.md` for GitHub Actions setup

### Option B: Deploy to Vercel (Recommended)
1. Go to https://vercel.com
2. Connect your GitHub account
3. Import this repository
4. Vercel auto-deploys on every push to main

### Option C: Deploy to Netlify
1. Go to https://netlify.com
2. Connect your GitHub account
3. Select this repository
4. Netlify auto-deploys on every push

## Project Statistics

- **Components**: 9 (Navbar, Hero, About, Brands, Properties, Services, WhyUs, Contact, Footer)
- **Pages**: 1 (HotelLanding)
- **Images**: 5 generated (Hero + 3 Property rooms + Logo SVG)
- **Lines of Code**: ~2000+
- **Dependencies**: 30+ packages

## Key Features Implemented

✅ Responsive design (mobile, tablet, desktop)
✅ Smooth scroll animations
✅ Sticky navigation bar
✅ Mobile hamburger menu
✅ Contact form
✅ Hotel property showcase
✅ Services grid
✅ Brand integration
✅ Tailwind CSS styling
✅ TypeScript support

## Troubleshooting

### "fatal: remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/maximum-hospitality.git
```

### "Permission denied (publickey)"
You need to set up SSH keys:
1. Generate SSH key: `ssh-keygen -t ed25519 -C "your.email@example.com"`
2. Add to GitHub: Settings → SSH and GPG keys → New SSH key
3. Or use HTTPS with personal access token instead

### "fatal: not a git repository"
Run: `git init` in the project root

## Support

For more help:
- GitHub Docs: https://docs.github.com
- Vite Docs: https://vitejs.dev
- React Docs: https://react.dev
- Tailwind CSS: https://tailwindcss.com
