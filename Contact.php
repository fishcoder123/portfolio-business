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
    $template_choice = filter_var(trim($_POST['template_choice'] ?? ''), FILTER_SANITIZE_FULL_SPECIAL_CHARS);

    // 3. Validate required fields
    if (empty($name) || empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo "Please complete all required fields correctly.";
        exit;
    }

    // 4. Construct email message recipient & headers
    $to      = "stahltechinc@gmail.com"; // <-- Replace with your real email address
    $subject = "New Project Request from " . $name;

    $email_body = "You have received a new contact submission:\n\n";
    $email_body .= "Name: " . $name . "\n";
    $email_body .= "Business/Store Name: " . $business_name . "\n";
    $email_body .= "Email: " . $email . "\n";
    $email_body .= "Current Website: " . $website . "\n";
    $email_body .= "Service Tier Selected: " . $service_tier . "\n\n";
    $email_body .= "Design Selected: " . $template_choice . "\n";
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
