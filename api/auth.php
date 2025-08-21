<?php
// auth.php - Authentication endpoints

require_once 'config.php';

$pdo = getDbConnection();
$method = $_SERVER['REQUEST_METHOD'];
$path = $_GET['path'] ?? '';

switch ($method) {
    case 'POST':
        if ($path === 'login') {
            handleLogin($pdo);
        } elseif ($path === 'logout') {
            handleLogout();
        }
        break;
    
    case 'GET':
        if ($path === 'check') {
            checkSession();
        }
        break;
    
    default:
        http_response_code(405);
        sendResponse(false, null, 'Method not allowed');
}

function handleLogin($pdo) {
    $data = getRequestBody();
    validateRequired($data, ['username', 'password']);
    
    $username = trim($data['username']);
    $password = $data['password'];
    
    // Query admin user
    $stmt = $pdo->prepare("
        SELECT id, username, email, full_name, role, password_hash, is_active 
        FROM admin_users 
        WHERE username = ? AND is_active = 1
    ");
    $stmt->execute([$username]);
    $user = $stmt->fetch();
    
    if (!$user || !password_verify($password, $user['password_hash'])) {
        http_response_code(401);
        sendResponse(false, null, 'Invalid credentials');
    }
    
    // Create session
    $_SESSION['admin_user_id'] = $user['id'];
    $_SESSION['admin_username'] = $user['username'];
    $_SESSION['admin_role'] = $user['role'];
    
    // Update last login
    $stmt = $pdo->prepare("UPDATE admin_users SET last_login = NOW() WHERE id = ?");
    $stmt->execute([$user['id']]);
    
    // Return user data (without password)
    unset($user['password_hash']);
    sendResponse(true, $user, 'Login successful');
}

function handleLogout() {
    session_destroy();
    sendResponse(true, null, 'Logout successful');
}

function checkSession() {
    if (isset($_SESSION['admin_user_id'])) {
        sendResponse(true, [
            'id' => $_SESSION['admin_user_id'],
            'username' => $_SESSION['admin_username'],
            'role' => $_SESSION['admin_role']
        ]);
    } else {
        http_response_code(401);
        sendResponse(false, null, 'Not authenticated');
    }
}
?>
