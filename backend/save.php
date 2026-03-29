<?php
/**
 * Simple PHP script to save the base64 image server-side.
 * This is an optional feature for the "Photo Booth Web App".
 */

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    if (isset($data['image']) && !empty($data['image'])) {
        $img = $data['image'];
        $img = str_replace('data:image/png;base64,', '', $img);
        $img = str_replace(' ', '+', $img);
        
        $fileData = base64_decode($img);
        
        // Ensure directory exists
        $uploadDir = '../uploads/';
        if (!file_exists($uploadDir)) {
            mkdir($uploadDir, 0777, true);
        }
        
        $fileName = 'capture_' . time() . '.png';
        $filePath = $uploadDir . $fileName;
        
        if (file_put_contents($filePath, $fileData)) {
            echo json_encode(['success' => true, 'file' => $fileName]);
        } else {
            echo json_encode(['success' => false, 'error' => 'Could not save file.']);
        }
    } else {
        echo json_encode(['success' => false, 'error' => 'No image data.']);
    }
} else {
    echo json_encode(['success' => false, 'error' => 'Invalid request method.']);
}
?>
