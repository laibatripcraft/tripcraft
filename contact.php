<?php
// Contact API - Returns JSON response
error_reporting(0);
include "db.php";
header("Content-Type: application/json");

// Get JSON data from request
$data = json_decode(file_get_contents("php://input"), true);
$name = $data['name'] ?? '';
$email = $data['email'] ?? '';
$message = $data['message'] ?? '';

// Validate required fields
if($name == '' || $email == '' || $message == ''){
  echo json_encode(["success"=>false,"message"=>"Please fill all fields"]);
  exit;
}

// Insert message into contact table
if($conn->query("INSERT INTO contact (name,email,message) VALUES ('$name','$email','$message')")){
  echo json_encode(["success"=>true,"message"=>"Message Sent! We will reply within 24 hours."]);
} else {
  echo json_encode(["success"=>false,"message"=>"Error"]);
}
?>