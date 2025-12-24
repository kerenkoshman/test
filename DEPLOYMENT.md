# Deployment Guide

This guide covers deploying the AI Hub to production. We'll use **Vercel** for the frontend and **Railway** or **Render** for the backend API.

## Option 1: Vercel (Recommended - Full Stack)

Vercel can host both frontend and backend in one deployment.

### Prerequisites
- GitHub account
- Vercel account (sign up at https://vercel.com)

### Steps

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to https://vercel.com/new
   - Import your GitHub repository
   - Vercel will auto-detect the configuration
   - Add environment variables:
     - `NODE_ENV=production`
     - `PORT=5000` (optional, Vercel handles this)
   - Click "Deploy"

3. **Configure Build Settings**
   - Root Directory: `/`
   - Build Command: `cd client && npm install && npm run build`
   - Output Directory: `client/build`

4. **Environment Variables**
   Add these in Vercel dashboard:
   - `REACT_APP_API_URL=https://your-app.vercel.app/api`
   - `JWT_SECRET=your-secret-key-here`

## Option 2: Separate Frontend & Backend

### Frontend: Vercel
### Backend: Railway or Render

#### Deploy Backend to Railway

1. **Sign up at Railway** (https://railway.app)
2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Select your repository

3. **Configure Service**
   - Root Directory: `/`
   - Build Command: `npm install`
   - Start Command: `npm run server`

4. **Environment Variables**
   - `NODE_ENV=production`
   - `PORT=5000`
   - `JWT_SECRET=your-secret-key`

5. **Get Backend URL**
   - Railway provides a URL like: `https://your-app.railway.app`

#### Deploy Frontend to Vercel

1. **Create `vercel.json`** (already created)
2. **Deploy to Vercel**
   - Import GitHub repo
   - Root Directory: `client`
   - Build Command: `npm run build`
   - Output Directory: `build`

3. **Environment Variables**
   - `REACT_APP_API_URL=https://your-backend.railway.app/api`

## Option 3: Render (Full Stack)

1. **Sign up at Render** (https://render.com)
2. **Create Web Service**
   - Connect GitHub repository
   - Build Command: `npm install && cd client && npm install && npm run build`
   - Start Command: `npm run server`
   - Environment: Node

3. **Environment Variables**
   - `NODE_ENV=production`
   - `REACT_APP_API_URL=https://your-app.onrender.com/api`
   - `JWT_SECRET=your-secret-key`

## Post-Deployment Checklist

- [ ] Update CORS settings if needed
- [ ] Verify environment variables are set
- [ ] Test API endpoints
- [ ] Test file uploads (ensure uploads directory exists)
- [ ] Set up custom domain (optional)
- [ ] Enable HTTPS
- [ ] Set up monitoring/logging
- [ ] Configure backups for data files

## Environment Variables Reference

### Backend
- `NODE_ENV` - Set to `production`
- `PORT` - Server port (usually auto-set by platform)
- `JWT_SECRET` - Secret for JWT tokens

### Frontend
- `REACT_APP_API_URL` - Backend API URL

## Custom Domain Setup

### Vercel
1. Go to Project Settings → Domains
2. Add your domain
3. Update DNS records as instructed

### Railway/Render
1. Go to Settings → Custom Domain
2. Add your domain
3. Update DNS records

## Data Persistence

**Important:** The current setup uses JSON files for data storage. For production, consider:

1. **Migrate to Database:**
   - PostgreSQL (recommended)
   - MongoDB
   - Supabase (free tier available)

2. **File Storage:**
   - AWS S3 for uploaded files
   - Cloudinary for media
   - Railway/Render volumes for persistent storage

## Troubleshooting

### Build Fails
- Check Node.js version (should be 14+)
- Verify all dependencies are in package.json
- Check build logs for errors

### API Not Working
- Verify `REACT_APP_API_URL` is correct
- Check CORS settings
- Verify backend is running

### File Uploads Not Working
- Ensure uploads directory has write permissions
- Consider using cloud storage (S3, etc.)

## Quick Deploy Commands

### Vercel CLI
```bash
npm i -g vercel
vercel login
vercel
```

### Railway CLI
```bash
npm i -g @railway/cli
railway login
railway init
railway up
```

