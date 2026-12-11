<?php
error_reporting(0);
include "db.php";
header("Content-Type: application/json");
$data = json_decode(file_get_contents("php://input"), true);
$name = $data['name'] ?? '';
$email = $data['email'] ?? '';
$password = $data['password'] ?? '';

if($email == '' || $password == ''){
  echo json_encode(["success"=>false,"message"=>"Email / Password khali hai"]);
  exit;
}

$check = $conn->query("SELECT * FROM users WHERE email='$email'");
if($check->num_rows>0){
  echo json_encode(["success"=>false,"message"=>"email already login! Login karo."]);
  exit;
}
if($conn->query("INSERT INTO users (name,email,password) VALUES ('$name','$email','$password')")){
  echo json_encode(["success"=>true,"message"=>"Signup Success!"]);
} else {
  echo json_encode(["success"=>false,"message"=>"Error"]);
}
?>