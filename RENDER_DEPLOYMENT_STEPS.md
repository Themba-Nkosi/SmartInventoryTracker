# Render Deployment - Step by Step

## Step 1: Prepare Your GitHub Repository

1. **Create New Repository on GitHub**:
   - Go to github.com and create a new repository
   - Name it: `sks-backend` 
   - Make it public or private (your choice)

2. **Upload Backend Code**:
   - Download the entire `backend-render` folder from your project
   - Upload all files to your GitHub repository
   - Or use Git commands if you prefer

## Step 2: Deploy to Render

1. **Go to Render.com**:
   - Visit [render.com](https://render.com)
   - Sign up with GitHub account

2. **Create Web Service**:
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select the repository you just created
   - Choose the root directory (since backend-render is the main folder)

3. **Configure Service Settings**:
   ```
   Name: sks-backend
   Environment: Node
   Region: Oregon (US West) or closest to you
   Branch: main
   Build Command: npm install && npm run build
   Start Command: npm start
   Instance Type: Free
   ```

## Step 3: Set Environment Variables

In your Render service dashboard, go to "Environment" tab and add:

```bash
DATABASE_URL=postgresql://postgres.hcumhuxszvsqwkkipwic:TMqlqN0k9knHAaOE@aws-1-ap-south-1.pooler.supabase.com:6543/postgres
SESSION_SECRET=supersecretkey123456789012345678901234567890
NODE_ENV=production
PORT=10000
```

## Step 4: Deploy

1. Click "Create Web Service"
2. Render will automatically:
   - Clone your repository
   - Install dependencies (`npm install`)
   - Build your app (`npm run build`)
   - Start your server (`npm start`)

## Step 5: Get Your Backend URL

After successful deployment, you'll get a URL like:
`https://sks-backend-xyz123.onrender.com`

**Save this URL - you'll need it for the frontend!**

## Step 6: Test Your Backend

1. **Health Check**: Visit `https://your-backend-url.onrender.com/health`
2. **API Test**: Visit `https://your-backend-url.onrender.com/api/public/projects`
3. **Admin Panel**: Visit `https://your-backend-url.onrender.com/admin`

## Deployment Status

- ✅ Supabase database configured
- ✅ Backend code ready
- ⏳ **NEXT: Deploy to Render** ← You are here
- ⏳ Configure frontend with backend URL
- ⏳ Deploy frontend to cPanel

## Troubleshooting

**Build Fails**:
- Check that `package.json` is in the root
- Verify all dependencies are listed
- Check build logs in Render dashboard

**Database Connection**:
- Verify DATABASE_URL is correct
- Check Supabase allows connections
- Ensure password is correct

**Environment Variables**:
- All variables must be set in Render dashboard
- No quotes needed around values
- SESSION_SECRET must be at least 32 characters

Ready to deploy? Follow the steps above and let me know when you need help with the next step!