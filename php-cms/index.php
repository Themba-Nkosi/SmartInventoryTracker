<?php
require_once 'config/config.php';

// Load homepage content
$content = loadContent('homepage.json');

// Set default values if content doesn't exist
$content = array_merge([
    'hero_title' => 'SKS Business Solutions',
    'hero_subtitle' => 'Building Excellence for 20 Years',
    'company_description' => 'Your trusted partner in construction and maintenance services across South Africa. With two decades of excellence, we deliver quality workmanship in civil engineering, electrical services, general building, and vegetation management.',
    'services_intro' => 'Comprehensive solutions for all your construction and maintenance needs.',
    'contact_phone' => '011 674-0922',
    'contact_email' => 'info@sksbusiness.co.za',
    'contact_address' => '1 Frans Venter Street, C/O Eitemal Avenue, Florida, 1709'
], $content);
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo htmlspecialchars($content['hero_title']); ?> - Construction & Maintenance Services</title>
    <meta name="description" content="<?php echo htmlspecialchars($content['company_description']); ?>">
    
    <!-- Open Graph tags -->
    <meta property="og:title" content="<?php echo htmlspecialchars($content['hero_title']); ?>">
    <meta property="og:description" content="<?php echo htmlspecialchars($content['company_description']); ?>">
    <meta property="og:type" content="website">
    
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Arial', sans-serif;
            line-height: 1.6;
            color: #333;
        }
        
        .header {
            background: linear-gradient(135deg, #F37022 0%, #e55d0f 100%);
            color: white;
            padding: 1rem 0;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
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
            font-size: 1.8rem;
            font-weight: bold;
        }
        
        .nav a {
            color: white;
            text-decoration: none;
            margin-left: 2rem;
            padding: 0.5rem 1rem;
            border-radius: 5px;
            transition: background 0.3s;
        }
        
        .nav a:hover,
        .nav a.active {
            background: rgba(255,255,255,0.2);
        }
        
        .hero {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            text-align: center;
            padding: 4rem 1rem;
        }
        
        .hero h1 {
            font-size: 3rem;
            margin-bottom: 1rem;
            font-weight: bold;
        }
        
        .hero h2 {
            font-size: 1.5rem;
            margin-bottom: 2rem;
            opacity: 0.9;
        }
        
        .hero p {
            font-size: 1.2rem;
            max-width: 800px;
            margin: 0 auto;
            opacity: 0.8;
        }
        
        .section {
            padding: 4rem 1rem;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
        }
        
        .section-title {
            text-align: center;
            font-size: 2.5rem;
            margin-bottom: 3rem;
            color: #333;
        }
        
        .services-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
            margin-bottom: 3rem;
        }
        
        .service-card {
            background: white;
            padding: 2rem;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.1);
            text-align: center;
            transition: transform 0.3s;
        }
        
        .service-card:hover {
            transform: translateY(-5px);
        }
        
        .service-icon {
            width: 80px;
            height: 80px;
            background: #F37022;
            border-radius: 50%;
            margin: 0 auto 1rem auto;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 2rem;
            color: white;
        }
        
        .contact {
            background: #f8f9fa;
        }
        
        .contact-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 2rem;
            text-align: center;
        }
        
        .contact-item {
            background: white;
            padding: 2rem;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        
        .contact-icon {
            width: 60px;
            height: 60px;
            background: #F37022;
            border-radius: 50%;
            margin: 0 auto 1rem auto;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.5rem;
            color: white;
        }
        
        .footer {
            background: #333;
            color: white;
            text-align: center;
            padding: 2rem 1rem;
        }
        
        .admin-link {
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: #F37022;
            color: white;
            padding: 0.75rem 1rem;
            border-radius: 25px;
            text-decoration: none;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            transition: all 0.3s;
        }
        
        .admin-link:hover {
            background: #e55d0f;
            transform: translateY(-2px);
        }
        
        @media (max-width: 768px) {
            .hero h1 {
                font-size: 2rem;
            }
            
            .hero h2 {
                font-size: 1.2rem;
            }
            
            .section-title {
                font-size: 2rem;
            }
            
            .header-content {
                flex-direction: column;
                gap: 1rem;
            }
            
            .nav a {
                margin: 0 0.5rem;
            }
        }
    </style>
</head>
<body>
    <header class="header">
        <div class="header-content">
            <div class="logo">
                <h1>SKS Business Solutions</h1>
            </div>
            <nav class="nav">
                <a href="#" class="active">Home</a>
                <a href="about.php">About</a>
                <a href="#services">Services</a>
                <a href="#contact">Contact</a>
            </nav>
        </div>
    </header>
    
    <section class="hero">
        <div class="container">
            <h1><?php echo htmlspecialchars($content['hero_title']); ?></h1>
            <h2><?php echo htmlspecialchars($content['hero_subtitle']); ?></h2>
            <p><?php echo htmlspecialchars($content['company_description']); ?></p>
        </div>
    </section>
    
    <section id="services" class="section">
        <div class="container">
            <h2 class="section-title">Our Services</h2>
            <p style="text-align: center; font-size: 1.2rem; margin-bottom: 3rem; color: #666;">
                <?php echo htmlspecialchars($content['services_intro']); ?>
            </p>
            
            <div class="services-grid">
                <div class="service-card">
                    <div class="service-icon">🏗️</div>
                    <h3>Civil Engineering</h3>
                    <p>Comprehensive civil engineering solutions including infrastructure development, road construction, and earthworks.</p>
                </div>
                
                <div class="service-card">
                    <div class="service-icon">⚡</div>
                    <h3>Electrical Services</h3>
                    <p>Professional electrical installations, maintenance, and repairs for residential, commercial, and industrial projects.</p>
                </div>
                
                <div class="service-card">
                    <div class="service-icon">🏢</div>
                    <h3>General Building</h3>
                    <p>Quality construction services from residential homes to commercial buildings with attention to detail.</p>
                </div>
                
                <div class="service-card">
                    <div class="service-icon">🌿</div>
                    <h3>Vegetation Management</h3>
                    <p>Environmental vegetation clearing and management services for infrastructure and development projects.</p>
                </div>
            </div>
        </div>
    </section>
    
    <section id="contact" class="section contact">
        <div class="container">
            <h2 class="section-title">Contact Us</h2>
            
            <div class="contact-grid">
                <div class="contact-item">
                    <div class="contact-icon">📞</div>
                    <h3>Phone</h3>
                    <p><?php echo htmlspecialchars($content['contact_phone']); ?></p>
                </div>
                
                <div class="contact-item">
                    <div class="contact-icon">✉️</div>
                    <h3>Email</h3>
                    <p><?php echo htmlspecialchars($content['contact_email']); ?></p>
                </div>
                
                <div class="contact-item">
                    <div class="contact-icon">📍</div>
                    <h3>Address</h3>
                    <p><?php echo nl2br(htmlspecialchars($content['contact_address'])); ?></p>
                </div>
            </div>
        </div>
    </section>
    
    <footer class="footer">
        <div class="container">
            <p>&copy; 2025 SKS Business Solutions. All rights reserved. | Celebrating 20 Years of Excellence</p>
        </div>
    </footer>
    
    <a href="admin/login.php" class="admin-link">Admin</a>
</body>
</html>