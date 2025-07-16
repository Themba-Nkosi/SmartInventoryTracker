# SKS Business Solutions - PHP CMS

A simple, file-based Content Management System built specifically for SKS Business Solutions. This CMS allows easy content editing through a web interface and works perfectly on shared hosting with cPanel.

## Features

- **Secure Admin Panel**: Password-protected dashboard for content management
- **File-Based Storage**: Uses JSON files for content (no database required)
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **SEO Optimized**: Proper meta tags and Open Graph support
- **Shared Hosting Ready**: Works with PHP 7+ on any shared hosting
- **Easy cPanel Upload**: Simple drag-and-drop installation

## Installation

### Option 1: cPanel File Manager
1. Download all files from the `php-cms` folder
2. Log into your cPanel account
3. Open File Manager
4. Navigate to `public_html` (or your domain folder)
5. Upload all files and folders
6. Set permissions for the `content` folder to 755

### Option 2: FTP Upload
1. Download all files from the `php-cms` folder
2. Connect to your hosting via FTP
3. Upload all files to your website root directory
4. Set permissions for the `content` folder to 755

## Default Login Credentials

- **Username**: admin
- **Password**: sks_admin_2025

⚠️ **Important**: Change the password in `config/config.php` after installation for security.

## File Structure

```
/
├── config/
│   └── config.php          # Configuration and functions
├── admin/
│   ├── login.php          # Admin login page
│   ├── dashboard.php      # Content management dashboard
│   └── logout.php         # Logout functionality
├── content/               # Content storage (auto-created)
│   ├── homepage.json      # Homepage content
│   └── about.json         # About page content
├── index.php             # Homepage
├── about.php             # About page
├── .htaccess             # Apache configuration
└── README.md             # This file
```

## Usage

### Accessing the Admin Panel
1. Visit your website: `https://yourdomain.com/admin/login.php`
2. Enter your credentials
3. Start editing content from the dashboard

### Editing Content
- **Homepage Tab**: Edit hero section, company description, services intro, and contact info
- **About Page Tab**: Edit mission, vision, company legacy, and core values
- All changes are saved to JSON files in the `content` folder

### Content Management
- Content is automatically loaded from JSON files
- If files don't exist, default content is displayed
- All user input is sanitized for security
- Changes take effect immediately after saving

## Security Features

- Session-based authentication
- Input sanitization and validation
- Protected content directory
- Blocked access to configuration files
- HTTPS recommended for production

## Customization

### Changing Admin Credentials
Edit `config/config.php`:
```php
define('ADMIN_USERNAME', 'your_username');
define('ADMIN_PASSWORD', 'your_secure_password');
```

### Adding New Content Fields
1. Update the dashboard form in `admin/dashboard.php`
2. Add the new fields to the save logic
3. Update the respective page (index.php or about.php) to display the content

### Styling Changes
- Edit the `<style>` sections in each PHP file
- All CSS is embedded for simplicity
- Responsive design uses CSS Grid and Flexbox

## Requirements

- PHP 7.0 or higher
- Apache web server (with mod_rewrite)
- Write permissions on the content directory

## Support

This CMS is specifically designed for SKS Business Solutions. For technical support or customization requests, contact your web developer.

## Backup

Regularly backup the `content` folder containing your JSON files. These files contain all your customized content.

## Version History

- **v1.0** (2025): Initial release with homepage and about page management