# Admin Password Management Guide

## Current Admin Credentials

**Username**: `admin`  
**Password**: `admin123`

## Method 1: Change via Admin Panel (Recommended)

1. **Login to Admin Panel**:
   - Go to `https://your-domain.com/admin`
   - Login with current credentials

2. **Change Password**:
   - Once logged in, look for "Change Password" option
   - Enter current password and new password
   - Save changes

## Method 2: Direct Database Update

I've created a script that directly updates the admin password in your Supabase database.

### Using the Script:

1. **Save the script**: `change-admin-password.js` 
2. **Run the script**:
   ```bash
   node change-admin-password.js
   ```

### What the script does:
- Connects to your Supabase database
- Creates a new admin user: `sksadmin` with password: `SKS@2025!Admin`
- Or updates existing admin password

## Method 3: Manual Database Update

If you prefer to change it manually in Supabase:

1. **Login to Supabase**:
   - Go to [supabase.com](https://supabase.com)
   - Open your project

2. **Access SQL Editor**:
   - Go to SQL Editor in sidebar
   - Run this query:
   ```sql
   UPDATE users 
   SET password = 'your_new_password_here', updated_at = NOW()
   WHERE username = 'admin';
   ```

3. **Or create a new admin user**:
   ```sql
   INSERT INTO users (username, password, is_admin, created_at, updated_at)
   VALUES ('your_new_username', 'your_new_password', true, NOW(), NOW());
   ```

## Security Recommendations

### Strong Password Guidelines:
- At least 12 characters long
- Include uppercase and lowercase letters
- Include numbers and special characters
- Example: `SKS@2025!Admin` or `BuildGrow&Inspire2025!`

### After Changing Password:
1. **Test the new credentials** immediately
2. **Update any documentation** with new credentials
3. **Store credentials securely** (password manager recommended)
4. **Remove old credentials** from any notes

## Troubleshooting

### Can't Login After Change:
1. Check you're using the correct username
2. Verify password was updated in database
3. Try the database script method
4. Check browser isn't auto-filling old password

### Script Doesn't Work:
1. Ensure you have Node.js installed
2. Install postgres package: `npm install postgres`
3. Check your database connection string
4. Verify Supabase allows connections

## Admin Panel Features

Once logged in with new credentials, you can:

- ✅ **Manage Projects**: Add, edit, delete company projects
- ✅ **Manage Vacancies**: Post and manage job openings  
- ✅ **View Contact Forms**: See customer inquiries
- ✅ **Gallery Management**: Upload and organize images
- ✅ **CSI Initiatives**: Manage community projects

## Your Updated Admin Access

After using the script, your new credentials will be:

**Username**: `sksadmin`  
**Password**: `SKS@2025!Admin`

**Important**: Change this password to something only you know after first login!