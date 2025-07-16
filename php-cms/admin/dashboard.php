<?php
require_once '../config/config.php';
requireLogin();

// Handle form submissions
if ($_POST) {
    $action = $_POST['action'] ?? '';
    
    if ($action === 'save_homepage') {
        $data = [
            'hero_title' => sanitizeInput($_POST['hero_title'] ?? ''),
            'hero_subtitle' => sanitizeInput($_POST['hero_subtitle'] ?? ''),
            'company_description' => sanitizeInput($_POST['company_description'] ?? ''),
            'services_intro' => sanitizeInput($_POST['services_intro'] ?? ''),
            'contact_phone' => sanitizeInput($_POST['contact_phone'] ?? ''),
            'contact_email' => sanitizeInput($_POST['contact_email'] ?? ''),
            'contact_address' => sanitizeInput($_POST['contact_address'] ?? '')
        ];
        
        if (saveContent('homepage.json', $data)) {
            $success = 'Homepage content saved successfully!';
        } else {
            $error = 'Error saving homepage content.';
        }
    }
    
    if ($action === 'save_about') {
        $data = [
            'page_title' => sanitizeInput($_POST['page_title'] ?? ''),
            'mission_statement' => sanitizeInput($_POST['mission_statement'] ?? ''),
            'vision_statement' => sanitizeInput($_POST['vision_statement'] ?? ''),
            'company_legacy' => sanitizeInput($_POST['company_legacy'] ?? ''),
            'empowerment_text' => sanitizeInput($_POST['empowerment_text'] ?? ''),
            'core_values' => [
                'care' => sanitizeInput($_POST['care_value'] ?? ''),
                'honour' => sanitizeInput($_POST['honour_value'] ?? ''),
                'impact' => sanitizeInput($_POST['impact_value'] ?? '')
            ]
        ];
        
        if (saveContent('about.json', $data)) {
            $success = 'About page content saved successfully!';
        } else {
            $error = 'Error saving about page content.';
        }
    }
}

// Load current content
$homepage = loadContent('homepage.json');
$about = loadContent('about.json');

// Set default values if content doesn't exist
$homepage = array_merge([
    'hero_title' => 'SKS Business Solutions',
    'hero_subtitle' => 'Building Excellence for 20 Years',
    'company_description' => 'Your trusted partner in construction and maintenance services.',
    'services_intro' => 'Comprehensive solutions for all your construction needs.',
    'contact_phone' => '011 674-0922',
    'contact_email' => 'info@sksbusiness.co.za',
    'contact_address' => '1 Frans Venter Street, C/O Eitemal Avenue, Florida, 1709'
], $homepage);

$about = array_merge([
    'page_title' => 'About SKS Business Solutions',
    'mission_statement' => 'To Work Safe, Flawlessly, Clean and Provide Quality Workmanship by Using SABS Approved Material and Skilled Personnel Always.',
    'vision_statement' => 'To be a Preferred Service Provider and a Power House in General and Maintenance, Civil, Electrical and Construction Both in the Private and Public Sector.',
    'company_legacy' => 'Founded in June 2005 by the late Siphiwe Zwane in the township of Soweto, SKS Business Solutions has grown from humble beginnings to become a trusted name in construction and maintenance services.',
    'empowerment_text' => 'As a 100% black-owned, township-based company, SKS demonstrates that disability is not a barrier to success.',
    'core_values' => [
        'care' => 'Make Things Better',
        'honour' => 'Keep Your Word',
        'impact' => 'Perform in the Best Way'
    ]
], $about);
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard - <?php echo SITE_NAME; ?> CMS</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Arial', sans-serif;
            background: #f5f5f5;
            line-height: 1.6;
        }
        
        .header {
            background: #333;
            color: white;
            padding: 1rem 0;
            box-shadow: 0 2px 5px rgba(0,0,0,0.1);
        }
        
        .header-content {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 1rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .logo h1 {
            color: #F37022;
            font-size: 1.5rem;
        }
        
        .nav a {
            color: white;
            text-decoration: none;
            margin-left: 2rem;
            padding: 0.5rem 1rem;
            border-radius: 5px;
            transition: background 0.3s;
        }
        
        .nav a:hover {
            background: #F37022;
        }
        
        .container {
            max-width: 1200px;
            margin: 2rem auto;
            padding: 0 1rem;
        }
        
        .tabs {
            background: white;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            overflow: hidden;
        }
        
        .tab-buttons {
            display: flex;
            background: #f8f9fa;
            border-bottom: 1px solid #dee2e6;
        }
        
        .tab-button {
            flex: 1;
            padding: 1rem;
            background: none;
            border: none;
            cursor: pointer;
            font-size: 1rem;
            transition: all 0.3s;
        }
        
        .tab-button.active {
            background: #F37022;
            color: white;
        }
        
        .tab-content {
            display: none;
            padding: 2rem;
        }
        
        .tab-content.active {
            display: block;
        }
        
        .form-group {
            margin-bottom: 1.5rem;
        }
        
        label {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: bold;
            color: #333;
        }
        
        input[type="text"],
        input[type="email"],
        textarea {
            width: 100%;
            padding: 0.75rem;
            border: 2px solid #ddd;
            border-radius: 5px;
            font-size: 1rem;
            transition: border-color 0.3s;
        }
        
        input[type="text"]:focus,
        input[type="email"]:focus,
        textarea:focus {
            outline: none;
            border-color: #F37022;
        }
        
        textarea {
            min-height: 100px;
            resize: vertical;
        }
        
        .btn {
            background: #F37022;
            color: white;
            padding: 0.75rem 1.5rem;
            border: none;
            border-radius: 5px;
            font-size: 1rem;
            cursor: pointer;
            transition: background 0.3s;
        }
        
        .btn:hover {
            background: #e55d0f;
        }
        
        .success {
            background: #d4edda;
            color: #155724;
            padding: 1rem;
            border-radius: 5px;
            margin-bottom: 1rem;
            border: 1px solid #c3e6cb;
        }
        
        .error {
            background: #f8d7da;
            color: #721c24;
            padding: 1rem;
            border-radius: 5px;
            margin-bottom: 1rem;
            border: 1px solid #f5c6cb;
        }
        
        .grid-2 {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1rem;
        }
        
        @media (max-width: 768px) {
            .grid-2 {
                grid-template-columns: 1fr;
            }
            
            .tab-buttons {
                flex-direction: column;
            }
        }
    </style>
</head>
<body>
    <header class="header">
        <div class="header-content">
            <div class="logo">
                <h1>SKS CMS</h1>
            </div>
            <nav class="nav">
                <a href="../index.php" target="_blank">View Site</a>
                <a href="logout.php">Logout</a>
            </nav>
        </div>
    </header>
    
    <div class="container">
        <?php if (isset($success)): ?>
            <div class="success"><?php echo $success; ?></div>
        <?php endif; ?>
        
        <?php if (isset($error)): ?>
            <div class="error"><?php echo $error; ?></div>
        <?php endif; ?>
        
        <div class="tabs">
            <div class="tab-buttons">
                <button class="tab-button active" onclick="showTab('homepage')">Homepage Content</button>
                <button class="tab-button" onclick="showTab('about')">About Page Content</button>
            </div>
            
            <div id="homepage" class="tab-content active">
                <h2>Homepage Content</h2>
                <form method="POST">
                    <input type="hidden" name="action" value="save_homepage">
                    
                    <div class="form-group">
                        <label for="hero_title">Hero Title:</label>
                        <input type="text" id="hero_title" name="hero_title" value="<?php echo htmlspecialchars($homepage['hero_title']); ?>" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="hero_subtitle">Hero Subtitle:</label>
                        <input type="text" id="hero_subtitle" name="hero_subtitle" value="<?php echo htmlspecialchars($homepage['hero_subtitle']); ?>" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="company_description">Company Description:</label>
                        <textarea id="company_description" name="company_description" required><?php echo htmlspecialchars($homepage['company_description']); ?></textarea>
                    </div>
                    
                    <div class="form-group">
                        <label for="services_intro">Services Introduction:</label>
                        <textarea id="services_intro" name="services_intro" required><?php echo htmlspecialchars($homepage['services_intro']); ?></textarea>
                    </div>
                    
                    <h3 style="margin: 2rem 0 1rem 0;">Contact Information</h3>
                    
                    <div class="grid-2">
                        <div class="form-group">
                            <label for="contact_phone">Phone:</label>
                            <input type="text" id="contact_phone" name="contact_phone" value="<?php echo htmlspecialchars($homepage['contact_phone']); ?>" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="contact_email">Email:</label>
                            <input type="email" id="contact_email" name="contact_email" value="<?php echo htmlspecialchars($homepage['contact_email']); ?>" required>
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label for="contact_address">Address:</label>
                        <textarea id="contact_address" name="contact_address" required><?php echo htmlspecialchars($homepage['contact_address']); ?></textarea>
                    </div>
                    
                    <button type="submit" class="btn">Save Homepage Content</button>
                </form>
            </div>
            
            <div id="about" class="tab-content">
                <h2>About Page Content</h2>
                <form method="POST">
                    <input type="hidden" name="action" value="save_about">
                    
                    <div class="form-group">
                        <label for="page_title">Page Title:</label>
                        <input type="text" id="page_title" name="page_title" value="<?php echo htmlspecialchars($about['page_title']); ?>" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="mission_statement">Mission Statement:</label>
                        <textarea id="mission_statement" name="mission_statement" required><?php echo htmlspecialchars($about['mission_statement']); ?></textarea>
                    </div>
                    
                    <div class="form-group">
                        <label for="vision_statement">Vision Statement:</label>
                        <textarea id="vision_statement" name="vision_statement" required><?php echo htmlspecialchars($about['vision_statement']); ?></textarea>
                    </div>
                    
                    <div class="form-group">
                        <label for="company_legacy">Company Legacy:</label>
                        <textarea id="company_legacy" name="company_legacy" required><?php echo htmlspecialchars($about['company_legacy']); ?></textarea>
                    </div>
                    
                    <div class="form-group">
                        <label for="empowerment_text">Empowerment Text:</label>
                        <textarea id="empowerment_text" name="empowerment_text" required><?php echo htmlspecialchars($about['empowerment_text']); ?></textarea>
                    </div>
                    
                    <h3 style="margin: 2rem 0 1rem 0;">Core Values</h3>
                    
                    <div class="grid-2">
                        <div class="form-group">
                            <label for="care_value">Care Value:</label>
                            <input type="text" id="care_value" name="care_value" value="<?php echo htmlspecialchars($about['core_values']['care']); ?>" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="honour_value">Honour Value:</label>
                            <input type="text" id="honour_value" name="honour_value" value="<?php echo htmlspecialchars($about['core_values']['honour']); ?>" required>
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label for="impact_value">Impact Value:</label>
                        <input type="text" id="impact_value" name="impact_value" value="<?php echo htmlspecialchars($about['core_values']['impact']); ?>" required>
                    </div>
                    
                    <button type="submit" class="btn">Save About Content</button>
                </form>
            </div>
        </div>
    </div>
    
    <script>
        function showTab(tabName) {
            // Hide all tab contents
            const tabContents = document.querySelectorAll('.tab-content');
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Remove active class from all buttons
            const tabButtons = document.querySelectorAll('.tab-button');
            tabButtons.forEach(button => button.classList.remove('active'));
            
            // Show selected tab content
            document.getElementById(tabName).classList.add('active');
            
            // Add active class to clicked button
            event.target.classList.add('active');
        }
    </script>
</body>
</html>