# 🚀 Deployment Guide for Hello Kitty Romantic Website

Choose one of these free hosting options:

## **Option 1: Vercel (Easiest & Recommended)**
**Time:** 5 minutes
**Live at:** `maya-*.vercel.app`

### Steps:
1. **Go to [vercel.com](https://vercel.com)**
2. **Sign up with GitHub**
3. **Click "New Project"**
4. **Import repository:** `MikiyasKifleTech/maya-`
5. **Configure:**
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. **Click "Deploy"**

### Benefits:
✅ Free custom domain (yourproject.vercel.app)  
✅ Automatic SSL certificates  
✅ Automatic deployments on push  
✅ Global CDN  
✅ Custom domain support  

---

## **Option 2: Netlify**
**Time:** 5 minutes  
**Live at:** `maya-*.netlify.app`

### Steps:
1. **Go to [netlify.com](https://netlify.com)**
2. **Sign up with GitHub**
3. **Click "Add new site" → "Import an existing project"**
4. **Select repository:** `MikiyasKifleTech/maya-`
5. **Configure:**
   - Build command: `npm run build`
   - Publish directory: `dist`
6. **Click "Deploy site"**

### Benefits:
✅ Free SSL  
✅ Forms and serverless functions  
✅ Split testing  
✅ Automatic deploys  

---

## **Option 3: GitHub Pages (Already Set Up)**
**Time:** 2 minutes (after push)  
**Live at:** `https://mikiyaskifletech.github.io/maya-/`

### Steps already done:
✅ GitHub Actions workflow created (`.github/workflows/deploy.yml`)  
✅ Vite configured for GitHub Pages  
✅ Ready for automatic deployment  

### To deploy:
1. **Push your code to GitHub:**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```
2. **Check GitHub Actions:**
   - Go to your repo → "Actions" tab
   - Watch the deployment workflow run
3. **Enable GitHub Pages:**
   - Go to repo → Settings → Pages
   - Source: "GitHub Actions"
4. **Your site will be live at:** `https://mikiyaskifletech.github.io/maya-/`

### Benefits:
✅ Free hosting with GitHub  
✅ Custom domain support  
✅ SSL certificates  
✅ Integrated with your repository  

---

## **📦 Files Needed for Your Music:**

Before deploying, make sure your music files are in:
```
public/music/
├── our-song.mp3          (Your special song)
└── album-cover.jpg       (Album cover image)
```

## **🔧 Quick Test Before Deployment:**

1. **Build locally:**
   ```bash
   npm run build
   ```

2. **Preview:**
   ```bash
   npm run preview
   ```

3. **Visit:** `http://localhost:4173`

## **🌐 Custom Domain (Optional):**

All platforms support custom domains:

1. **Buy a domain** (Namecheap, Google Domains, etc.)
2. **In your hosting platform:**
   - Vercel/Netlify: Domain settings → Add custom domain
   - GitHub Pages: Repo settings → Pages → Custom domain
3. **Update DNS records** (A/CNAME records)

## **🚨 Troubleshooting:**

### **404 Errors:**
- Check if `vite.config.ts` has `base: './'`
- Ensure all file paths use relative URLs (`/music/our-song.mp3` not `music/our-song.mp3`)

### **Build Errors:**
- Run `npm install` to ensure all dependencies
- Check Node.js version (18+ required)

### **Missing Images/Music:**
- Files must be in `public/` folder
- Check file paths in components

## **📞 Support:**
- **Vercel:** https://vercel.com/docs
- **Netlify:** https://docs.netlify.com
- **GitHub Pages:** https://docs.github.com/en/pages

Your website is now ready to share with your special someone! 💖