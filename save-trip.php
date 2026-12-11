<?php
// Save Trip API - Returns JSON response
error_reporting(0);
include "db.php";
header("Content-Type: application/json");

// Get JSON data safely - if no data, use empty array
$data = json_decode(file_get_contents("php://input"), true);
if(!is_array($data)){ $data = []; }

// Get all fields safely - no warning will come now
$user_id = $data['user_id'] ?? '';
$email = $data['email'] ?? '';
$destination = $data['destination'] ?? '';
$departure = $data['departure'] ?? '';
$startDate = $data['startDate'] ?? '';
$days = $data['days'] ?? 0;
$travelers = $data['travelers'] ?? 1;
$budget = $data['budget'] ?? 0;
$driver = $data['driver'] ?? '';
$needTransport = $data['needTransport'] ?? 0;

// Interests is array - handle safely, this was the Fatal Error line
$interests = $data['interests'] ?? [];
if(!is_array($interests)){ $interests = []; }
$interests_str = implode(",", $interests);

// Validate
if($destination == '' || $departure == ''){
  echo json_encode(["success"=>false,"message"=>"Please fill departure and destination"]);
  exit;
}

$sql = "INSERT INTO trips (user_id,email,destination,departure,startDate,days,travelers,budget,driver_name,needTransport,preferences) VALUES ('$user_id','$email','$destination','$departure','$startDate','$days','$travelers','$budget','$driver','$needTransport','$interests_str')";

if($conn->query($sql)){
  echo json_encode(["success"=>true,"message"=>"Trip Saved Successfully!"]);
} else {
  echo json_encode(["success"=>false,"message"=>"Error: ".$conn->error]);
}
?>