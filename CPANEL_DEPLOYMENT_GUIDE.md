# cPanel Deployment Guide - Complete Setup

## Overview
Deploy your full-stack SKS Business Solutions website to cPanel hosting with Node.js support.

## Prerequisites
- cPanel hosting with Node.js support (most shared hosting providers support this)
- SSH/File Manager access to your hosting account
- Your Supabase database connection string

## Step 1: Prepare Your Files

1. **Download the `cpanel-deployment` folder** from your project
2. **Zip the entire folder** for easy upload

## Step 2: Upload to cPanel

### Method A: File Manager (Recommended)
1. Login to cPanel
2. Open **File Manager**
3. Navigate to `public_html` (or your domain folder)
4. Upload the zip file
5. Extract it
6. Move all contents from `cpanel-deployment` to your web root

### Method B: FTP/SSH
1. Use FTP client or SSH
2. Upload all files from `cpanel-deployment` to `public_html`

## Step 3: Configure Node.js Application

1. In cPanel, find **Node.js App** or **Node.js Selector**
2. Click **Create Application**
3. Configure:
   ```
   Node.js Version: 18.x or higher
   Application Mode: Production
   Application Root: public_html (or your domain folder)
   Application URL: your-domain.com
   Application Startup File: app.js
   ```

## Step 4: Set Environment Variables

In the Node.js app settings, add these environment variables:

```bash
DATABASE_URL=postgresql://postgres.hcumhuxszvsqwkkipwic:TMqlqN0k9knHAaOE@aws-1-ap-south-1.pooler.supabase.com:6543/postgres
SESSION_SECRET=supersecretkey123456789012345678901234567890
NODE_ENV=production
PORT=3000
```

## Step 5: Install Dependencies and Build

1. In cPanel Node.js app, click **Run NPM Install**
2. Or via SSH terminal:
   ```bash
   cd public_html
   npm install
   npm run build
   ```

## Step 6: Start the Application

1. In cPanel Node.js settings, click **Start App**
2. Your website will be live at your domain!

## File Structure After Deployment

```
public_html/
├── backend/          # Backend API files
│   ├── server/       # Express server
│   ├── shared/       # Database schemas
│   ├── data/         # Fallback data
│   └── dist/         # Built backend
├── frontend/         # Frontend source
├── public/           # Built frontend files
├── app.js           # Node.js entry point
├── .htaccess        # URL rewriting rules
└── package.json     # Dependencies
```

## Testing Your Deployment

1. **Frontend**: Visit `https://your-domain.com`
2. **API**: Visit `https://your-domain.com/api/public/projects`
3. **Admin**: Visit `https://your-domain.com/admin` (admin/SKS@2025!Admin)
4. **Health**: Visit `https://your-domain.com/api/health`

## Important cPanel Configuration

### .htaccess File
Already included - handles routing for React app and API calls.

### Node.js Settings
- **Startup File**: `app.js`
- **Environment**: Production
- **Auto-restart**: Enabled

### Database Connection
Your Supabase database will work from cPanel hosting. All tables are already created.

## Admin Panel Access

- **URL**: `https://your-domain.com/admin`
- **Username**: `admin`
- **Password**: `admin123`

**Important**: Change the admin credentials after first login!

## Updating Your Website

### Code Updates:
1. Modify files in cPanel File Manager
2. Or re-upload changed files via FTP
3. Restart Node.js app if needed

### Content Updates:
1. Use the admin panel at `/admin`
2. Add/edit projects and vacancies
3. Changes are saved to Supabase database

## Troubleshooting

### App Won't Start:
- Check Node.js version (18.x+)
- Verify startup file is `app.js`
- Check environment variables are set
- Review error logs in cPanel

### Database Errors:
- Verify DATABASE_URL is correct
- Check Supabase connection
- Ensure database tables exist

### Frontend Not Loading:
- Check if build completed successfully
- Verify files are in `public` folder
- Check .htaccess is configured

### API Calls Failing:
- Test API endpoints directly
- Check backend logs
- Verify routes are working

## Performance Tips

1. **Enable Gzip**: Most cPanel hosts enable this automatically
2. **CDN**: Consider using Cloudflare for better performance
3. **Caching**: Enable browser caching in cPanel
4. **SSL**: Ensure SSL certificate is installed

## Security

1. **Change Admin Password**: First priority after deployment
2. **SSL Certificate**: Enable HTTPS
3. **Database**: Supabase handles security
4. **Backups**: Regular cPanel backups recommended

## Support

- **cPanel Documentation**: Check your host's Node.js documentation
- **Supabase**: Database hosting and management
- **Application**: All endpoints documented in the code

Your SKS Business Solutions website is now live with full CMS functionality!