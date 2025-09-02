# SKS Business Solutions - Backend

This is the backend API for SKS Business Solutions CMS.

## Quick Deploy to Render

1. Upload this entire folder to GitHub
2. Connect to Render.com
3. Set environment variables:
   ```
   DATABASE_URL=postgresql://postgres.hcumhuxszvsqwkkipwic:TMqlqN0k9knHAaOE@aws-1-ap-south-1.pooler.supabase.com:6543/postgres
   SESSION_SECRET=supersecretkey123456789012345678901234567890
   NODE_ENV=production
   ```
4. Deploy with:
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`

## API Endpoints

- `GET /health` - Health check
- `GET /api/public/projects` - Get all projects
- `GET /api/public/vacancies` - Get all vacancies
- `POST /api/contact` - Submit contact form
- `GET /admin` - Admin panel (admin/SKS@2025!Admin)

## Database

Connected to Supabase PostgreSQL database with all project data.

## Features

- 16 authentic company projects
- Admin CMS for content management
- Contact form submissions
- Session-based authentication
- CORS configured for frontend