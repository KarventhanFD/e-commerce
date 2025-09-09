<?php
$host = "sql204.infinityfree.com"; 
$user = "if0_39886981";              
$pass = "karventhan123";      
$db   = "if0_39886981_mydb";         

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    die(json_encode([
        "success" => false, 
        "message" => "DB connection failed: " . $conn->connect_error
    ]));
}
?>
