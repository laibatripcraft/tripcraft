<?php
// Login API - Returns JSON response
error_reporting(0);
include "db.php";
header("Content-Type: application/json");

// Get JSON data safely - if no data, use empty array
$data = json_decode(file_get_contents("php://input"), true);
if(!is_array($data)){ $data = []; }

// Get fields safely - no warning will come now
$email = $data['email'] ?? '';
$password = $data['password'] ?? '';

// Validate
if($email == '' || $password == ''){
  echo json_encode(["success"=>false,"message"=>"Please fill email and password"]);
  exit;
}

$result = $conn->query("SELECT * FROM users WHERE email='$email'");

if(!$result || $result->num_rows == 0){
  echo json_encode(["success"=>false,"message"=>"This email is not registered! Please signup first."]);
  exit;
}

$user = $result->fetch_assoc();

if($user['password'] == $password){
  echo json_encode(["success"=>true,"message"=>"Welcome Back, ".$user['name']."!","user"=>["id"=>$user['id'],"name"=>$user['name'],"email"=>$user['email']]]);
} else {
  echo json_encode(["success"=>false,"message"=>"Wrong Password! Please try again."]);
}
?>