# SKS Business Solutions - Deployment Guide

This guide will help you deploy your frontend to cPanel and backend to Render, removing Notion dependency for a simpler architecture.

## Architecture Overview

- **Frontend**: Static React build deployed to cPanel shared hosting
- **Backend**: Node.js API deployed to Render
- **Database**: PostgreSQL (Neon or any PostgreSQL provider)
- **CMS**: Admin panel for managing content through the backend

## Part 1: Backend Deployment to Render

### 1. Prepare Backend Files

1. Upload the `backend-render` folder to your GitHub repository
2. The folder contains:
   - `server/` - API routes and logic
   - `shared/` - Database schemas
   - `data/` - JSON fallback data
   - `package.json` - Dependencies
   - `render.yaml` - Render configuration

### 2. Create Render Account & Deploy

1. Go to [Render.com](https://render.com) and sign up
2. Connect your GitHub account
3. Click "New +" → "Web Service"
4. Select your repository and the `backend-render` folder
5. Configure:
   - **Name**: `sks-backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Instance Type**: `Free` (upgrade as needed)

### 3. Set Environment Variables in Render

In your Render dashboard, go to Environment tab and add:

```bash
DATABASE_URL=your_postgresql_connection_string
SESSION_SECRET=your_super_secret_session_key_minimum_32_characters
NODE_ENV=production
PORT=10000
```

### 4. Get Your Backend URL

After deployment, Render will provide a URL like:
`https://sks-backend-xyz123.onrender.com`

**Save this URL - you'll need it for the frontend!**

## Part 2: Frontend Deployment to cPanel

### 1. Build the Frontend

1. Navigate to the `frontend-build` folder
2. Create a `.env` file:
   ```bash
   VITE_API_URL=https://your-render-backend.onrender.com
   ```
   Replace with your actual Render backend URL

3. Install dependencies and build:
   ```bash
   npm install
   npm run build
   ```
   This creates a `dist` folder with your static files

### 2. Upload to cPanel

1. Log into your cPanel account
2. Open "File Manager"
3. Navigate to `public_html` (or your domain folder)
4. Upload all contents from the `dist` folder to your web root
5. Extract files if uploaded as a ZIP

### 3. Configure Frontend CORS

Update your backend's CORS settings in `backend-render/server/index.ts`:

```typescript
app.use(cors({
  origin: [
    'https://your-actual-domain.com', // Replace with your cPanel domain
    'http://localhost:3000',
    'http://localhost:5173'
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
```

Redeploy your backend after this change.

## Part 3: Database Setup

### Supabase Database Setup (Recommended)

1. Go to [Supabase.com](https://supabase.com) and create account
2. Create a new project
3. Go to Settings → Database
4. Copy the connection string from "Connection pooling"
5. Replace `[YOUR-PASSWORD]` with your database password
6. Update `DATABASE_URL` in your Render environment variables

**Important**: Use the Transaction pooler connection string, not the Session pooler.

### Alternative PostgreSQL Providers

You can also use Railway, Neon, or any other PostgreSQL provider and update the `DATABASE_URL`.

## Part 4: Admin Panel Access

### 1. Create Admin User

The system will automatically create database tables. To create an admin user:

1. Access your backend URL: `https://your-backend.onrender.com/health`
2. Use your admin panel at: `https://your-domain.com/admin`
3. Default credentials: `admin` / `admin123`

### 2. Update Admin Credentials

For security, update the credentials in `backend-render/server/adminRoutes.ts`:

```typescript
const ADMIN_USERNAME = 'your_new_username';
const ADMIN_PASSWORD = 'your_secure_password';
```

## Part 5: Content Management

### Adding Projects

1. Log into admin panel: `https://your-domain.com/admin`
2. Go to "Projects" section
3. Add/edit projects through the web interface
4. Changes are stored in the database

### Adding Vacancies

1. In admin panel, go to "Vacancies" section
2. Create job postings
3. Set `isActive: true` for published vacancies

### Adding Gallery Images

1. Admin panel → "Gallery" section
2. Upload images with categories
3. Images are served through the backend

## File Structure After Deployment

```
Backend (Render):
├── server/
│   ├── index.ts (main server)
│   ├── routes.ts (API routes)
│   ├── adminRoutes.ts (admin panel)
│   ├── publicApiRoutes.ts (public API)
│   └── storage.ts (database logic)
├── shared/schema.ts (database schemas)
├── data/ (JSON fallback data)
└── package.json

Frontend (cPanel):
├── index.html
├── assets/
│   ├── css files
│   ├── js files
│   └── images
└── static assets
```

## Testing Your Deployment

1. **Backend Health Check**: Visit `https://your-backend.onrender.com/health`
2. **Frontend**: Visit your cPanel domain
3. **API Connection**: Check if projects load on your website
4. **Admin Panel**: Test login at `/admin`

## Troubleshooting

### Common Issues:

1. **CORS Errors**: Update backend CORS configuration with correct frontend domain
2. **API Not Loading**: Check `VITE_API_URL` in frontend environment
3. **Database Connection**: Verify `DATABASE_URL` in Render environment
4. **Admin Login**: Check credentials in `adminRoutes.ts`

### Logs:

- **Backend Logs**: Available in Render dashboard
- **Frontend Logs**: Browser console (F12)

## Maintenance

### Updating Content:
- Use the admin panel at `/admin`
- Changes are immediately reflected

### Updating Code:
- **Backend**: Push to GitHub, Render auto-deploys
- **Frontend**: Rebuild and re-upload to cPanel

### Backups:
- Database: Export from your PostgreSQL provider
- Files: Download from cPanel File Manager

## Cost Breakdown

- **Render**: Free tier (can upgrade for better performance)
- **cPanel Hosting**: Your existing hosting cost
- **Database**: Supabase free tier (500MB storage, 2 projects)
- **Total**: $0-5/month depending on usage

## Security Recommendations

1. Change default admin credentials
2. Use strong `SESSION_SECRET`
3. Enable HTTPS on both frontend and backend
4. Regularly update dependencies
5. Monitor access logs

Your SKS Business Solutions website is now deployed with a scalable, maintainable architecture!