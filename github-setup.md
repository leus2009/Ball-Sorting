# GitHub Repository Setup Guide

## Step 1: Create a New Repository on GitHub

1. Go to [GitHub.com](https://github.com) and sign in to your account
2. Click the "+" icon in the top right corner and select "New repository"
3. Fill in the repository details:
   - **Repository name**: `ball-sort-puzzle`
   - **Description**: `A fun puzzle game where you sort colored balls into test tubes`
   - **Visibility**: Choose Public or Private (your preference)
   - **Do NOT** initialize with README, .gitignore, or license (we already have these)
4. Click "Create repository"

## Step 2: Connect Your Local Repository to GitHub

After creating the repository, GitHub will show you commands to connect your local repo. Run these commands in your terminal:

```bash
# Add the remote repository (replace YOUR_USERNAME with your actual GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/ball-sort-puzzle.git

# Push your code to GitHub
git branch -M main
git push -u origin main
```

## Step 3: Verify the Upload

1. Go to your repository page on GitHub
2. You should see all your files: `index.html`, `styles.css`, `script.js`, and `README.md`
3. The game should be playable directly from GitHub Pages

## Step 4: Enable GitHub Pages (Optional)

To make your game playable online:

1. Go to your repository settings
2. Scroll down to "Pages" section
3. Under "Source", select "Deploy from a branch"
4. Choose "main" branch and "/ (root)" folder
5. Click "Save"
6. Your game will be available at: `https://YOUR_USERNAME.github.io/ball-sort-puzzle/`

## Files Included

- `index.html` - Main game page with test tube design
- `styles.css` - Styling with realistic test tube shapes and no ball overlap
- `script.js` - Game logic with extra tube functionality
- `README.md` - Project documentation
- `github-setup.md` - This setup guide

## Game Features

✅ **Test tube design** - Realistic test tube shapes with narrow necks
✅ **No ball overlap** - Properly spaced balls for better visibility
✅ **Add extra tubes** - Click "Add Tube" button for more strategic options
✅ **Responsive design** - Works on all devices
✅ **Modern UI** - Beautiful gradients and animations
