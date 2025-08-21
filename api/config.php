<?php
// config.php - Database configuration for cPanel hosting

// Database configuration
define('DB_HOST', 'localhost'); // Usually localhost on cPanel
define('DB_NAME', 'your_database_name'); // Your cPanel database name
define('DB_USER', 'your_database_user'); // Your cPanel database user
define('DB_PASS', 'your_database_password'); // Your cPanel database password

// Error reporting (disable in production)
error_reporting(E_ALL);
ini_set('display_errors', 1);

// CORS headers for React frontend
header('Access-Control-Allow-Origin: http://localhost:5173'); // Update for production
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Allow-Credentials: true');
header('Content-Type: application/json');

// Handle preflight OPTIONS requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Database connection
function getDbConnection() {
    try {
        $pdo = new PDO(
            "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4",
            DB_USER,
            DB_PASS,
            [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
            ]
        );
        return $pdo;
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Database connection failed']);
        exit();
    }
}

// Session configuration
session_start();
session_set_cookie_params([
    'lifetime' => 86400, // 24 hours
    'path' => '/',
    'domain' => '', // Set your domain in production
    'secure' => false, // Set to true in production with HTTPS
    'httponly' => true,
    'samesite' => 'Lax'
]);

// Helper function to send JSON response
function sendResponse($success, $data = null, $message = null) {
    $response = ['success' => $success];
    if ($data !== null) $response['data'] = $data;
    if ($message !== null) $response['message'] = $message;
    echo json_encode($response);
    exit();
}

// Helper function to validate admin session
function requireAuth() {
    if (!isset($_SESSION['admin_user_id'])) {
        http_response_code(401);
        sendResponse(false, null, 'Authentication required');
    }
    return $_SESSION['admin_user_id'];
}

// Helper function to get request body as array
function getRequestBody() {
    $json = file_get_contents('php://input');
    return json_decode($json, true);
}

// Helper function to validate required fields
function validateRequired($data, $required_fields) {
    foreach ($required_fields as $field) {
        if (!isset($data[$field]) || empty($data[$field])) {
            http_response_code(400);
            sendResponse(false, null, "Missing required field: $field");
        }
    }
}
?>
