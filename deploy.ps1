# PowerShell Deployment Script
Write-Host "🚀 Preparing to deploy to GitHub..." -ForegroundColor Green

# Check if git is initialized
if (-not (Test-Path ".git")) {
    Write-Host "Initializing git repository..." -ForegroundColor Yellow
    git init
    git branch -M main
}

# Add all files
Write-Host "Adding files to git..." -ForegroundColor Yellow
git add .

# Commit changes
Write-Host "Committing changes..." -ForegroundColor Yellow
$commitMessage = "Deploy Hello Kitty romantic website $(Get-Date -Format 'yyyy-MM-dd HH:mm')"
git commit -m $commitMessage

# Add remote if not exists
$remoteExists = git remote | Select-String "origin"
if (-not $remoteExists) {
    Write-Host "Adding GitHub remote..." -ForegroundColor Yellow
    git remote add origin https://github.com/MikiyasKifleTech/maya-.git
}

# Push to GitHub
Write-Host "Pushing to GitHub..." -ForegroundColor Yellow
git push -u origin main

Write-Host ""
Write-Host "✅ Code pushed to GitHub!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Next steps:" -ForegroundColor Cyan
Write-Host "1. Go to GitHub repo: https://github.com/MikiyasKifleTech/maya-"
Write-Host "2. Go to Settings → Pages"
Write-Host "3. Set Source to 'GitHub Actions'"
Write-Host "4. Your site will be live at: https://mikiyaskifletech.github.io/maya-/"
Write-Host ""
Write-Host "🌐 Alternative: Deploy to Vercel (easier):" -ForegroundColor Cyan
Write-Host "- Go to https://vercel.com"
Write-Host "- Sign in with GitHub"
Write-Host "- Import your repository"
Write-Host "- Click 'Deploy'"
Write-Host ""
Write-Host "💖 Your romantic website is ready to share!" -ForegroundColor Magenta