<?php
// fee-structures.php - Fee structure management endpoints

require_once 'config.php';

$pdo = getDbConnection();
$method = $_SERVER['REQUEST_METHOD'];
$id = $_GET['id'] ?? null;

switch ($method) {
    case 'GET':
        if ($id) {
            getFeeStructure($pdo, $id);
        } else {
            getAllFeeStructures($pdo);
        }
        break;
    
    case 'PUT':
        requireAuth();
        if ($id) {
            updateFeeStructure($pdo, $id);
        }
        break;
    
    case 'POST':
        requireAuth();
        createFeeStructure($pdo);
        break;
    
    case 'DELETE':
        requireAuth();
        if ($id) {
            deleteFeeStructure($pdo, $id);
        }
        break;
    
    default:
        http_response_code(405);
        sendResponse(false, null, 'Method not allowed');
}

function getAllFeeStructures($pdo) {
    $stmt = $pdo->query("
        SELECT ci.*, i.display_name as institution_name, i.code as institution_code
        FROM content_items ci
        JOIN institutions i ON ci.institution_id = i.id
        JOIN content_types ct ON ci.content_type_id = ct.id
        WHERE ct.slug = 'fee-structure' AND ci.status = 'published'
        ORDER BY i.id, ci.title
    ");
    
    $feeStructures = $stmt->fetchAll();
    sendResponse(true, $feeStructures);
}

function getFeeStructure($pdo, $id) {
    $stmt = $pdo->prepare("
        SELECT ci.*, i.display_name as institution_name, i.code as institution_code
        FROM content_items ci
        JOIN institutions i ON ci.institution_id = i.id
        JOIN content_types ct ON ci.content_type_id = ct.id
        WHERE ci.id = ? AND ct.slug = 'fee-structure'
    ");
    $stmt->execute([$id]);
    
    $feeStructure = $stmt->fetch();
    if (!$feeStructure) {
        http_response_code(404);
        sendResponse(false, null, 'Fee structure not found');
    }
    
    sendResponse(true, $feeStructure);
}

function updateFeeStructure($pdo, $id) {
    $data = getRequestBody();
    validateRequired($data, ['title', 'data']);
    
    $stmt = $pdo->prepare("
        UPDATE content_items 
        SET title = ?, data = ?, updated_by = ?, updated_at = NOW()
        WHERE id = ?
    ");
    
    $result = $stmt->execute([
        $data['title'],
        json_encode($data['data']),
        $_SESSION['admin_user_id'],
        $id
    ]);
    
    if ($result) {
        sendResponse(true, null, 'Fee structure updated successfully');
    } else {
        http_response_code(500);
        sendResponse(false, null, 'Failed to update fee structure');
    }
}

function createFeeStructure($pdo) {
    $data = getRequestBody();
    validateRequired($data, ['institution_id', 'title', 'slug', 'data']);
    
    // Get content type ID for fee structure
    $stmt = $pdo->prepare("SELECT id FROM content_types WHERE slug = 'fee-structure'");
    $stmt->execute();
    $contentType = $stmt->fetch();
    
    if (!$contentType) {
        http_response_code(400);
        sendResponse(false, null, 'Fee structure content type not found');
    }
    
    $stmt = $pdo->prepare("
        INSERT INTO content_items (institution_id, content_type_id, title, slug, data, status, created_by, updated_by)
        VALUES (?, ?, ?, ?, ?, 'published', ?, ?)
    ");
    
    $result = $stmt->execute([
        $data['institution_id'],
        $contentType['id'],
        $data['title'],
        $data['slug'],
        json_encode($data['data']),
        $_SESSION['admin_user_id'],
        $_SESSION['admin_user_id']
    ]);
    
    if ($result) {
        $newId = $pdo->lastInsertId();
        sendResponse(true, ['id' => $newId], 'Fee structure created successfully');
    } else {
        http_response_code(500);
        sendResponse(false, null, 'Failed to create fee structure');
    }
}

function deleteFeeStructure($pdo, $id) {
    $stmt = $pdo->prepare("DELETE FROM content_items WHERE id = ?");
    $result = $stmt->execute([$id]);
    
    if ($result) {
        sendResponse(true, null, 'Fee structure deleted successfully');
    } else {
        http_response_code(500);
        sendResponse(false, null, 'Failed to delete fee structure');
    }
}
?>
