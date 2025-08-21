<?php
// index.php - Main API router

require_once 'config.php';

// Parse the request path
$request_uri = $_SERVER['REQUEST_URI'];
$path = parse_url($request_uri, PHP_URL_PATH);
$path = trim($path, '/');

// Remove 'api' from path if present
if (strpos($path, 'api/') === 0) {
    $path = substr($path, 4);
}

// Extract the endpoint and any additional path info
$segments = explode('/', $path);
$endpoint = $segments[0] ?? '';

// Route to appropriate handler
switch ($endpoint) {
    case 'auth':
        $_GET['path'] = $segments[1] ?? '';
        include 'auth.php';
        break;
    
    case 'institutions':
        $_GET['id'] = $segments[1] ?? null;
        include 'institutions.php';
        break;
    
    case 'fee-structures':
        $_GET['id'] = $segments[1] ?? null;
        include 'fee-structures.php';
        break;
    
    case 'stationery-lists':
        $_GET['id'] = $segments[1] ?? null;
        include 'stationery-lists.php';
        break;
    
    case 'features':
        $_GET['id'] = $segments[1] ?? null;
        include 'features.php';
        break;
    
    case 'gallery':
        $_GET['id'] = $segments[1] ?? null;
        $_GET['action'] = $segments[2] ?? null;
        include 'gallery.php';
        break;
    
    case 'content':
        $_GET['type'] = $segments[1] ?? null;
        $_GET['id'] = $segments[2] ?? null;
        include 'content.php';
        break;
    
    case 'media':
        $_GET['action'] = $segments[1] ?? null;
        include 'media.php';
        break;
    
    case 'settings':
        include 'settings.php';
        break;
    
    case '':
        // API info endpoint
        sendResponse(true, [
            'name' => 'Little Bee & MEMIS API',
            'version' => '1.0.0',
            'endpoints' => [
                'auth' => ['login', 'logout', 'check'],
                'institutions' => ['GET', 'PUT'],
                'fee-structures' => ['GET', 'POST', 'PUT', 'DELETE'],
                'stationery-lists' => ['GET', 'POST', 'PUT', 'DELETE'],
                'features' => ['GET', 'POST', 'PUT', 'DELETE'],
                'gallery' => ['GET', 'POST', 'PUT', 'DELETE'],
                'content' => ['GET', 'POST', 'PUT', 'DELETE'],
                'media' => ['GET', 'POST'],
                'settings' => ['GET', 'PUT']
            ]
        ]);
        break;
    
    default:
        http_response_code(404);
        sendResponse(false, null, 'Endpoint not found');
}
?>
