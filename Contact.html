<!DOCTYPE html> 
<html lang="en"> 
<head> 
    <meta charset="UTF-8"> 
    <meta name="viewport" content="width=device-width, initial-scale=1.0"> 
    <title>Stahl Tech | Full-Stack Web Development</title> 
    <!-- Unified Agency Font Pairing --> 
    <link href="https://googleapis.com" rel="stylesheet"> 
    <link rel="stylesheet" href="contactstyle.css"> 
</head> 

<?php
// 1. Check if the form was submitted via POST
if ($_SERVER["REQUEST_METHOD"] === "POST") {

    // 2. Capture and sanitize user inputs
    $name          = filter_var(trim($_POST['name'] ?? ''), FILTER_SANITIZE_FULL_SPECIAL_CHARS);
    $business_name = filter_var(trim($_POST['business_name'] ?? ''), FILTER_SANITIZE_FULL_SPECIAL_CHARS);
    $email         = filter_var(trim($_POST['email'] ?? ''), FILTER_SANITIZE_EMAIL);
    $website       = filter_var(trim($_POST['website'] ?? ''), FILTER_SANITIZE_URL);
    $service_tier  = filter_var(trim($_POST['service_tier'] ?? ''), FILTER_SANITIZE_FULL_SPECIAL_CHARS);
    $message       = filter_var(trim($_POST['message'] ?? ''), FILTER_SANITIZE_FULL_SPECIAL_CHARS);

    // 3. Validate required fields
    if (empty($name) || empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo "Please complete all required fields correctly.";
        exit;
    }

    // 4. Construct email message recipient & headers
    $to      = "your-email@stahltech.com"; // <-- Replace with your real email address
    $subject = "New Project Request from " . $name;

    $email_body = "You have received a new contact submission:\n\n";
    $email_body .= "Name: " . $name . "\n";
    $email_body .= "Business/Store Name: " . $business_name . "\n";
    $email_body .= "Email: " . $email . "\n";
    $email_body .= "Current Website: " . $website . "\n";
    $email_body .= "Service Tier Selected: " . $service_tier . "\n\n";
    $email_body .= "Business Goals & System Needs:\n" . $message . "\n";

    $headers = "From: webmaster@stahltech.com\r\n";
    $headers .= "Reply-To: " . $email . "\r\n";
    $headers .= "X-Mailer: PHP/" . phpversion();

    // 5. Send the email and provide feedback
    if (mail($to, $subject, $email_body, $headers)) {
        // Redirect or display success message
        echo "Thank you! Your project request has been submitted.";
    } else {
        http_response_code(500);
        echo "Server error: Unable to send your message. Please try again later.";
    }

} else {
    // Return 403 Forbidden if accessed directly without POST
    http_response_code(403);
    echo "There was a problem with your submission, please try again.";
}
?>
<body> 

    <!-- 1. Header Navigation Bar --> 
    <nav class="navbar"> 
        <div class="nav-container"> 
            <a href="#" class="nav-logo">STAHL<span>TECH</span></a> 
            <div class="nav-links"> 
                <a href="index.html" class="nav-item">Home</a> 
                <a href="business.html" class="nav-item">Business</a> 
                <a href="Contact.html" class="nav-btn">Contact</a> 
            </div> 
        </div> 
    </nav> 

    <!-- 2. Hero Section / Primary Value Proposition --> 
    <header class="hero-section"> 
        <div class="hero-container"> 
            <div class="hero-badge">// END-TO-END WEB ARCHITECTURE</div> 
            <h1 class="hero-title">From Pixel to Database. Built Complete.</h1> 
            <p class="hero-subtitle">Stahl Tech engineers high-performance web environments. We bridge the gap between seamless responsive user interfaces and highly secure backend engine rooms.</p> 
            <div class="hero-actions"> 
                <a href="#contact" class="btn-primary">Initialize Project</a> 
                <a href="#stack" class="btn-secondary">Explore Our Layers</a> 
            </div> 
        </div> 
    </header> 

    <!-- Main Workspace Container --> 
    <main class="main-container"> 

        <!-- 3. Full-Stack Layer Grid Section --> 
        <section id="stack" class="stack-section"> 
            <div class="section-header"> 
                <span class="section-tag">System Layers</span> 
                <h2 class="section-title">Our Development Workspace</h2> 
            </div> 
            <div class="services-grid"> 
                <!-- Layer 1 --> 
                <div class="service-card"> 
                    <div class="card-icon">&lt; website build /&gt;</div> 
                    <h3>benefits</h3> 
                    <p>"I am offering complimentary, end-to-end web design services to help businesses establish a powerful online presence. I will build a fully customized, responsive website tailored entirely to your unique brand identity and visual preferences at zero cost. From initial concept to a launch-ready platform, I handle the entire process to deliver a bespoke digital experience built exactly to your liking."</p> 
                </div> 
                <!-- Layer 2 --> 
                <div class="service-card"> 
                    <div class="card-icon">{ hosting }</div> 
                    <h3>benefits</h3> 
                    <p>"I am currently offering a complimentary, fully customized website build when you sign up for my premium hosting and management services. For $300 per month, your website will receive reliable hosting, top-tier security, and dedicated maintenance support available Monday through Friday from 8:00 AM to 5:00 PM Central Time. I will handle the entire end-to-end design process to match your unique style, ensuring your completed platform remains fast, secure, and fully supported during your business hours with zero hassle on your end."</p> 
                </div> 
                <!-- Layer 3 --> 
                <div class="service-card"> 
                    <div class="card-icon">[ complete makeover ]</div> 
                    <h3>benefits</h3> 
                    <p>"I offer comprehensive website redesign and optimization services at a rate of $50 per hour to help your business stand out in the digital landscape. My approach combines modern design principles with technical excellence to create a visually stunning and high-performing online presence that drives results. Whether you need a visual overhaul or enhanced performance, I provide transparent hourly pricing to deliver measurable improvements for your brand."</p> 
                </div> 
            </div> 
        </section> 

        <!-- 4. Client Intake / Business Contact Form Section --> 
        <section id="contact" class="contact-section"> 
            <div class="contact-card"> 
                <!-- Simulated IDE Window Header --> 
                <div class="form-window-header"> 
                    <span class="form-dot red"></span> 
                    <span class="form-dot yellow"></span> 
                    <span class="form-dot green"></span> 
                    <span class="form-window-title">initialize_project.sh</span> 
                </div> 
                <div class="form-body"> 
                    <div class="form-intro"> 
                        <h2 class="form-title">Let's Build Your Project</h2> 
                        <p class="form-subtitle">Whether you are an established small business or a local mom-and-pop shop, leave your project metrics below. Let's engineer your digital platform.</p> 
                        <div class="quick-stats"> 
                            <div class="stat-item"><span>✓</span> Phase 1: Tech Discovery</div> 
                            <div class="stat-item"><span>✓</span> Phase 2: Full-Stack Architecture</div> 
                            <div class="stat-item"><span>✓</span> Phase 3: Secure Deployment</div> 
                        </div> 
                    </div> 

                    <!-- The Business Intake Form with Tiered Pricing --> 
                    <form action="#" method="POST" class="intake-form"> 
                        <div class="form-grid"> 
                            <div class="input-group"> 
                                <label for="client-name">Your Name</label> 
                                <input type="text" id="client-name" name="name" placeholder="John Doe" required> 
                            </div> 
                            <div class="input-group"> 
                                <label for="business-name">Business / Store Name</label> 
                                <input type="text" id="business-name" name="business" placeholder="Main Street Bakery LLC" required> 
                            </div> 
                            <div class="input-group"> 
                                <label for="client-email">Business Email</label> 
                                <input type="email" id="client-email" name="email" placeholder="john@yourstore.com" required> 
                            </div> 
                            <div class="input-group"> 
                                <label for="current-site">Current Website (If any)</label> 
                                <input type="url" id="current-site" name="website" placeholder="https://example.com"> 
                            </div> 
                            <div class="input-group full-width"> 
                                <label for="project-type">Select Your Service & Tier</label> 
                                <select id="project-type" name="project_type" required> 
                                    <option value="" disabled selected>Select service package...</option> 
                                    <option value="free-build">1. Core Website Build ($0 Down / Free Build)</option> 
                                    <option value="hosting">2. Managed Cloud Hosting & Maintenance ($300/mo)</option> 
                                    <option value="makeover">3. Complete Website Makeover & Redesign ($50/hr)</option> 
                                    <option value="troubleshoot">4. Emergency Troubleshooting & Technical Fix ($75/hr)</option> 
                                </select> 
                            </div> 
                            <div class="input-group full-width"> 
                                <label for="project-desc">Tell us about your business goals & system needs</label> 
                                <textarea id="project-desc" name="description" rows="5" placeholder="Please provide your store parameters or describe the exact technical errors you need troubleshooting..." required></textarea> 
                            </div> 
                            <div class="form-actions full-width"> 
                                <button type="submit" class="btn-submit">submit request</button> 
                            </div> 
                        </div> 
                    </form> 
                </div> 
            </div> 
        </section> 
    </main> 

    <!-- 5. Corporate Engineering Footer --> 
    <footer class="site-footer"> 
        <div class="footer-container"> 
            <div class="footer-brand"> 
                <span class="footer-logo">STAHL<span>TECH</span></span> 
                <p class="footer-tagline">Complete full-stack ecosystems managed and engineered end-to-end.</p> 
                <p class="footer-copy">© 2026 Stahl Tech. All rights reserved.</p> 
            </div> 
            <div class="footer-navigation"> 
                <div class="footer-column"> 
                    <h4>The Layers</h4> 
                    <a href="#stack">Frontend Engineering</a> 
                    <a href="#stack">Backend Systems</a> 
                    <a href="#stack">Database Architecture</a> 
                </div> 
                <div class="footer-column"> 
                    <h4>Operations</h4> 
                    <a href="#contact">Hire Agency</a> 
                    <a href="#contact">Contact Stack</a> 
                    <a href="#">System Privacy</a> 
                </div> 
            </div> 
        </div> 
    </footer> 
</body> 
</html>
