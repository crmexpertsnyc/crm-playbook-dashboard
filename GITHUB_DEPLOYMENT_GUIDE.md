# GitHub Pages Deployment Guide

## CRM Experts Online - Sales Playbook Dashboard

This guide will help you deploy your interactive Sales Playbook Dashboard to GitHub Pages in just a few minutes!

---

## 📋 Quick Deployment Steps

### Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com) and log in
2. Click the **"+"** icon in the top right → **"New repository"**
3. Repository settings:
   - **Name**: `crm-playbook-dashboard` (or any name you prefer)
   - **Visibility**: Choose **Public** (required for free GitHub Pages)
   - **DO NOT** initialize with README, .gitignore, or license
4. Click **"Create repository"**

### Step 2: Upload Your Code

**Option A: Using GitHub Web Interface (Easiest)**

1. On your new repository page, click **"uploading an existing file"**
2. Drag and drop ALL files from this project folder
3. Add commit message: "Initial commit - Sales Playbook Dashboard"
4. Click **"Commit changes"**

**Option B: Using Git Command Line**

```bash
cd /path/to/crm-playbook-v4
git remote add origin https://github.com/YOUR_USERNAME/crm-playbook-dashboard.git
git branch -M main
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **"Settings"** tab
3. Click **"Pages"** in the left sidebar
4. Under **"Build and deployment"**:
   - **Source**: Select **"GitHub Actions"**
5. The deployment will start automatically!

### Step 4: Access Your Live Dashboard

After 2-3 minutes, your dashboard will be live at:

```
https://YOUR_USERNAME.github.io/crm-playbook-dashboard/
```

You can find the exact URL in **Settings → Pages** after deployment completes.

---

## 🎯 What's Included

Your dashboard includes:

### 8 Interactive Sections:
1. **Overview** - Annual targets, quota progression, ARR growth
2. **Compensation** - Year-by-year breakdown with commission structure
3. **Products & Services** - 4 software products + 6 professional services
4. **Sales Channels** - Channel mix and lead scoring framework
5. **Performance** - KPIs and conference strategy
6. **Strategy** - Growth framework and team structure
7. **Cadence** - Daily activity targets including **5 Upwork proposals per day**
8. **Outreach** - Complete sales sequences for all lead types

### Interactive Features:
- ✅ Year filtering (Year 1, 2, 3)
- ✅ Tab navigation
- ✅ Animated charts (bar, line, area, pie, radar)
- ✅ Hover effects and animations
- ✅ Fully responsive design
- ✅ Professional gradient styling

---

## 🔄 Automatic Updates

The included GitHub Actions workflow (`.github/workflows/deploy.yml`) will automatically:
- Build your project
- Deploy to GitHub Pages
- Update your live site

Every time you push changes to the `main` branch!

---

## 🛠️ Making Updates

To update your dashboard:

1. Make changes to the code
2. Commit and push to GitHub
3. GitHub Actions will automatically rebuild and redeploy
4. Your live site updates in 2-3 minutes!

---

## 📁 Project Structure

```
crm-playbook-v4/
├── src/
│   ├── App.jsx          # Main dashboard component
│   └── App.css          # Styles
├── dist/                # Built files (ready to deploy)
├── .github/
│   └── workflows/
│       └── deploy.yml   # Automatic deployment workflow
├── package.json         # Dependencies
└── vite.config.js       # Build configuration
```

---

## 💡 Tips

- **Custom Domain**: You can add a custom domain in Settings → Pages
- **Private Repository**: Requires GitHub Pro for GitHub Pages
- **Build Time**: First deployment takes 2-3 minutes
- **Updates**: Subsequent deployments are faster (1-2 minutes)

---

## 🆘 Troubleshooting

**Deployment Failed?**
- Check **Actions** tab for error details
- Ensure repository is **Public**
- Verify **Pages** is set to **GitHub Actions** source

**Site Not Loading?**
- Wait 2-3 minutes after first deployment
- Check the URL in Settings → Pages
- Clear browser cache (Ctrl+Shift+R)

**Need Help?**
- Check GitHub Actions logs in the **Actions** tab
- Verify all files were uploaded correctly
- Ensure `dist/` folder contains built files

---

## ✅ Success!

Once deployed, share your dashboard URL with your team!

**Your Dashboard**: `https://YOUR_USERNAME.github.io/crm-playbook-dashboard/`

---

*Dashboard created with React + Vite + Recharts*
*Deployed with GitHub Pages + GitHub Actions*

