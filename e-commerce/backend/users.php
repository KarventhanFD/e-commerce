<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS, PUT, DELETE");

header("Content-Type: application/json");
include "db.php";

$data = json_decode(file_get_contents("php://input"), true);
$id = $data['id'];
$newEmail = $data['email'];

$stmt = $conn->prepare("UPDATE users SET email=?, isModified=NOW() WHERE id=? AND isDeleted=0");
$stmt->bind_param("si", $newEmail, $id);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "User updated"]);
} else {
    echo json_encode(["success" => false, "message" => "Error: " . $stmt->error]);
}
$stmt->close();
$conn->close();
?>
