
<?php

header('Content-Type: application/json; charset=utf-8');

$servername = "localhost";
$dbname = "portfolio";
$dbuser = "root";
$dbpassword = "";

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

try {

    // CONNECT TO DATABASE
    $conn = new mysqli(
        $servername,
        $dbuser,
        $dbpassword,
        $dbname
    );

    $conn->set_charset("utf8mb4");

    // GET: LOAD ALL COMMENTS
    if ($_SERVER['REQUEST_METHOD'] === 'GET') {

        $sql = "SELECT id, username, topic, message, created_at
                FROM comments
                ORDER BY id DESC";

        $result = $conn->query($sql);

        $comments = [];

        while ($row = $result->fetch_assoc()) {
            $comments[] = $row;
        }

        echo json_encode([
            'success' => true,
            'comments' => $comments
        ]);

        exit;
    }

    // POST: SAVE NEW COMMENT
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {

        $data = json_decode(file_get_contents('php://input'), true);

        $username = trim($data['username'] ?? '');
        $email = trim($data['email'] ?? '');
        $topic = trim($data['topic'] ?? '');
        $message = trim($data['message'] ?? '');

        if (
            $username === '' ||
            $email === '' ||
            $topic === '' ||
            $message === ''
        ) {
            http_response_code(422);

            echo json_encode([
                'success' => false,
                'message' => 'Please complete all fields.'
            ]);

            exit;
        }

        // INSERT COMMENT SECURELY
        $stmt = $conn->prepare(
            "INSERT INTO comments
            (username, email, topic, message)
            VALUES (?, ?, ?, ?)"
        );

        $stmt->bind_param(
            "ssss",
            $username,
            $email,
            $topic,
            $message
        );

        $stmt->execute();

        $newId = $conn->insert_id;

        // GET THE SAVED COMMENT
        $stmt = $conn->prepare(
            "SELECT id, username, topic, message, created_at
             FROM comments
             WHERE id = ?"
        );

        $stmt->bind_param("i", $newId);
        $stmt->execute();

        $comment = $stmt->get_result()->fetch_assoc();

        echo json_encode([
            'success' => true,
            'message' => 'Comment posted successfully!',
            'comment' => $comment
        ]);

        exit;
    }

    http_response_code(405);

    echo json_encode([
        'success' => false,
        'message' => 'Method not allowed.'
    ]);

} catch (Throwable $e) {

    error_log($e->getMessage());

    http_response_code(500);

    echo json_encode([
        'success' => false,
        'message' => 'Database error. Please try again.'
    ]);
}

?>
