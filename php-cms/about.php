<?php
require_once 'config/config.php';

// Load about page content
$content = loadContent('about.json');

// Set default values if content doesn't exist
$content = array_merge([
    'page_title' => 'About SKS Business Solutions',
    'mission_statement' => 'To Work Safe, Flawlessly, Clean and Provide Quality Workmanship by Using SABS Approved Material and Skilled Personnel Always.',
    'vision_statement' => 'To be a Preferred Service Provider and a Power House in General and Maintenance, Civil, Electrical and Construction Both in the Private and Public Sector.',
    'company_legacy' => 'Founded in June 2005 by the late Siphiwe Zwane in the township of Soweto, SKS Business Solutions has grown from humble beginnings to become a trusted name in construction and maintenance services. Now led by Zama Zwane, who worked closely with her father since inception, we continue to honor his legacy while maintaining our family-owned values and commitment to excellence.',
    'empowerment_text' => 'As a 100% black-owned, township-based company, SKS demonstrates that disability is not a barrier to success. We proudly employ women, youth, and persons with disabilities, having created over 100 jobs since our inception while contributing to township and rural economy revitalization.',
    'core_values' => [
        'care' => 'Make Things Better',
        'honour' => 'Keep Your Word',
        'impact' => 'Perform in the Best Way'
    ]
], $content);
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo htmlspecialchars($content['page_title']); ?> - SKS Business Solutions</title>
    <meta name="description" content="Learn about SKS Business Solutions - a 100% black-owned construction company founded in 2005, celebrating 20 years of excellence in South Africa.">
    
    <!-- Open Graph tags -->
    <meta property="og:title" content="<?php echo htmlspecialchars($content['page_title']); ?>">
    <meta property="og:description" content="<?php echo htmlspecialchars($content['empowerment_text']); ?>">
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
        
        .page-hero {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            text-align: center;
            padding: 3rem 1rem;
        }
        
        .page-hero h1 {
            font-size: 2.5rem;
            margin-bottom: 1rem;
            font-weight: bold;
        }
        
        .section {
            padding: 3rem 1rem;
        }
        
        .section:nth-child(even) {
            background: #f8f9fa;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
        }
        
        .section-title {
            font-size: 2rem;
            margin-bottom: 2rem;
            color: #F37022;
            font-weight: bold;
        }
        
        .mission-vision {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
            gap: 3rem;
            margin-bottom: 3rem;
        }
        
        .mission-card,
        .vision-card {
            background: white;
            padding: 2rem;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.1);
            border-left: 5px solid #F37022;
        }
        
        .values-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 2rem;
            margin-top: 2rem;
        }
        
        .value-card {
            background: white;
            padding: 2rem;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.1);
            text-align: center;
            transition: transform 0.3s;
        }
        
        .value-card:hover {
            transform: translateY(-5px);
        }
        
        .value-icon {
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
        
        .legacy-section {
            background: white;
            padding: 3rem;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            margin: 2rem 0;
        }
        
        .empowerment-highlight {
            background: linear-gradient(135deg, #F37022 0%, #e55d0f 100%);
            color: white;
            padding: 2rem;
            border-radius: 10px;
            margin: 2rem 0;
            font-size: 1.1rem;
            font-style: italic;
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
            .page-hero h1 {
                font-size: 2rem;
            }
            
            .mission-vision {
                grid-template-columns: 1fr;
            }
            
            .header-content {
                flex-direction: column;
                gap: 1rem;
            }
            
            .nav a {
                margin: 0 0.5rem;
            }
            
            .legacy-section {
                padding: 2rem;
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
                <a href="index.php">Home</a>
                <a href="#" class="active">About</a>
                <a href="index.php#services">Services</a>
                <a href="index.php#contact">Contact</a>
            </nav>
        </div>
    </header>
    
    <section class="page-hero">
        <div class="container">
            <h1><?php echo htmlspecialchars($content['page_title']); ?></h1>
        </div>
    </section>
    
    <section class="section">
        <div class="container">
            <div class="mission-vision">
                <div class="mission-card">
                    <h2 class="section-title">Our Mission</h2>
                    <p style="font-size: 1.1rem; font-style: italic;">
                        "<?php echo htmlspecialchars($content['mission_statement']); ?>"
                    </p>
                </div>
                
                <div class="vision-card">
                    <h2 class="section-title">Our Vision</h2>
                    <p style="font-size: 1.1rem;">
                        <?php echo htmlspecialchars($content['vision_statement']); ?>
                    </p>
                </div>
            </div>
        </div>
    </section>
    
    <section class="section">
        <div class="container">
            <div class="legacy-section">
                <h2 class="section-title">Our Legacy</h2>
                <p style="font-size: 1.1rem; margin-bottom: 2rem;">
                    <?php echo htmlspecialchars($content['company_legacy']); ?>
                </p>
                
                <div class="empowerment-highlight">
                    <?php echo htmlspecialchars($content['empowerment_text']); ?>
                </div>
            </div>
        </div>
    </section>
    
    <section class="section">
        <div class="container">
            <h2 class="section-title" style="text-align: center; margin-bottom: 3rem;">Our Core Values</h2>
            
            <div class="values-grid">
                <div class="value-card">
                    <div class="value-icon">❤️</div>
                    <h3 style="color: #F37022; margin-bottom: 1rem; font-size: 1.5rem;">Care</h3>
                    <p style="font-size: 1.1rem;"><?php echo htmlspecialchars($content['core_values']['care']); ?></p>
                </div>
                
                <div class="value-card">
                    <div class="value-icon">🤝</div>
                    <h3 style="color: #F37022; margin-bottom: 1rem; font-size: 1.5rem;">Honour</h3>
                    <p style="font-size: 1.1rem;"><?php echo htmlspecialchars($content['core_values']['honour']); ?></p>
                </div>
                
                <div class="value-card">
                    <div class="value-icon">⚡</div>
                    <h3 style="color: #F37022; margin-bottom: 1rem; font-size: 1.5rem;">Impact</h3>
                    <p style="font-size: 1.1rem;"><?php echo htmlspecialchars($content['core_values']['impact']); ?></p>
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