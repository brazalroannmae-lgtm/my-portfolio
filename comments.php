<?php
// Works with XAMPP as is. Creates the database and table by itself.
header('Content-Type: application/json; charset=utf-8');
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
try {
    $db = new mysqli('localhost', 'root', '');
    $db->query('CREATE DATABASE IF NOT EXISTS amek_portfolio');
    $db->select_db('amek_portfolio');
    $db->set_charset('utf8mb4');
    $db->query('CREATE TABLE IF NOT EXISTS portfolio_comments (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(80) NOT NULL,
        comment VARCHAR(1500) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) DEFAULT CHARSET=utf8mb4');

    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $name = trim($_POST['name'] ?? '');
        $text = trim($_POST['comment'] ?? '');
        if ($name === '' || $text === '') {
            http_response_code(422);
            exit(json_encode(['error' => 'Please fill in both boxes.']));
        }
        $save = $db->prepare('INSERT INTO portfolio_comments (name, comment) VALUES (?, ?)');
        $save->bind_param('ss', $name, $text);
        $save->execute();
    }
    $rows = $db->query('SELECT name, comment FROM portfolio_comments ORDER BY id DESC LIMIT 60');
    echo json_encode($rows->fetch_all(MYSQLI_ASSOC));
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}
