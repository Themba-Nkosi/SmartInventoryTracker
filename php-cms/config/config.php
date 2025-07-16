<?php
// Configuration file for SKS Business Solutions CMS
define('ADMIN_USERNAME', 'admin');
define('ADMIN_PASSWORD', 'sks_admin_2025'); // Change this password
define('CONTENT_DIR', __DIR__ . '/../content/');
define('SITE_NAME', 'SKS Business Solutions');

// Start session
session_start();

// Create content directory if it doesn't exist
if (!file_exists(CONTENT_DIR)) {
    mkdir(CONTENT_DIR, 0755, true);
}

// Function to check if user is logged in
function isLoggedIn() {
    return isset($_SESSION['admin_logged_in']) && $_SESSION['admin_logged_in'] === true;
}

// Function to require login
function requireLogin() {
    if (!isLoggedIn()) {
        header('Location: login.php');
        exit;
    }
}

// Function to sanitize input
function sanitizeInput($input) {
    return htmlspecialchars(trim($input), ENT_QUOTES, 'UTF-8');
}

// Function to load content from JSON file
function loadContent($filename) {
    $filepath = CONTENT_DIR . $filename;
    if (file_exists($filepath)) {
        $content = file_get_contents($filepath);
        return json_decode($content, true);
    }
    return [];
}

// Function to save content to JSON file
function saveContent($filename, $data) {
    $filepath = CONTENT_DIR . $filename;
    return file_put_contents($filepath, json_encode($data, JSON_PRETTY_PRINT));
}
?>