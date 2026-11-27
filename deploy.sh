#!/bin/bash

# Deploy script for Hello Kitty Romantic Website
echo "🚀 Preparing to deploy to GitHub..."

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "Initializing git repository..."
    git init
    git branch -M main
fi

# Add all files
echo "Adding files to git..."
git add .

# Commit changes
echo "Committing changes..."
git commit -m "Deploy Hello Kitty romantic website $(date)"

# Add remote if not exists
REMOTE_EXISTS=$(git remote | grep -c origin)
if [ $REMOTE_EXISTS -eq 0 ]; then
    echo "Adding GitHub remote..."
    git remote add origin https://github.com/MikiyasKifleTech/maya-.git
fi

# Push to GitHub
echo "Pushing to GitHub..."
git push -u origin main

echo ""
echo "✅ Code pushed to GitHub!"
echo ""
echo "📋 Next steps:"
echo "1. Go to GitHub repo: https://github.com/MikiyasKifleTech/maya-"
echo "2. Go to Settings → Pages"
echo "3. Set Source to 'GitHub Actions'"
echo "4. Your site will be live at: https://mikiyaskifletech.github.io/maya-/"
echo ""
echo "🌐 Alternative: Deploy to Vercel (easier):"
echo "- Go to https://vercel.com"
echo "- Sign in with GitHub"
echo "- Import your repository"
echo "- Click 'Deploy'"