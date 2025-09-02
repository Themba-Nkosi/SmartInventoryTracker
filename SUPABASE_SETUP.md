# Supabase Database Setup Guide

## Step 1: Create Supabase Account

1. Go to [supabase.com](https://supabase.com)
2. Click "Start your project"
3. Sign up with GitHub or email

## Step 2: Create New Project

1. Click "New Project"
2. Choose your organization
3. Fill in project details:
   - **Project Name**: `sks-business-solutions`
   - **Database Password**: Create a strong password (save this!)
   - **Region**: Choose closest to your users
   - **Pricing Plan**: Free tier (500MB database, perfect for CMS)

## Step 3: Get Database Connection String

1. Once project is created, go to **Settings** → **Database**
2. Scroll down to **Connection Pooling**
3. Copy the **Transaction** connection string (not Session)
4. It looks like: `postgresql://postgres.xxxxx:[YOUR-PASSWORD]@aws-0-us-west-1.pooler.supabase.com:6543/postgres`
5. Replace `[YOUR-PASSWORD]` with your actual database password

## Step 4: Configure Render Backend

In your Render service environment variables:

```bash
DATABASE_URL=postgresql://postgres.xxxxx:your_password@aws-0-us-west-1.pooler.supabase.com:6543/postgres
SESSION_SECRET=your_super_secret_session_key_minimum_32_characters
NODE_ENV=production
```

## Step 5: Deploy and Initialize

1. Deploy your backend to Render
2. Your backend will automatically create the necessary tables
3. Access your admin panel at `your-domain.com/admin`
4. Login with: `admin` / `admin123`

## Supabase Features You Can Use

### Real-time Updates (Optional)
If you want real-time updates in your CMS, you can enable Supabase realtime:

```sql
-- In Supabase SQL Editor
ALTER PUBLICATION supabase_realtime ADD TABLE projects;
ALTER PUBLICATION supabase_realtime ADD TABLE vacancies;
ALTER PUBLICATION supabase_realtime ADD TABLE contact_submissions;
```

### Row Level Security (Recommended)
Enable RLS for additional security:

```sql
-- Enable RLS on tables
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE vacancies ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Allow public read access to projects and vacancies
CREATE POLICY "Public read access" ON projects FOR SELECT USING (true);
CREATE POLICY "Public read access" ON vacancies FOR SELECT USING (true);
```

### Backup & Recovery
Supabase automatically backs up your database daily. You can also:

1. Go to **Settings** → **Database**
2. Use **Database Backups** for manual backups
3. Download backups as needed

### Monitoring
Monitor your database usage:

1. Go to **Reports** in Supabase dashboard
2. Check database size, API requests, and performance
3. Free tier includes 500MB storage and 2GB bandwidth

## Free Tier Limits

- **Database Size**: 500MB
- **Projects**: Up to 2 projects
- **API Requests**: 50,000 monthly
- **Bandwidth**: 2GB
- **Real-time**: 200 concurrent connections

Perfect for your SKS Business Solutions CMS!

## Troubleshooting

### Connection Issues
- Ensure you're using the **Transaction pooler** URL
- Verify your password is correct
- Check your IP isn't blocked (Supabase allows all by default)

### Performance
- Free tier may pause after 1 week of inactivity
- Simply make a request to wake it up
- Consider upgrading for production use

### Support
- Supabase has excellent documentation
- Active community on Discord
- GitHub issues for bugs

Your CMS is now powered by Supabase with professional PostgreSQL features!