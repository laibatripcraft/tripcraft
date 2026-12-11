<?php
$conn = new mysqli("localhost", "root", "", "tripcraft_db");
if ($conn->connect_error) { die(json_encode(["success"=>false, "message"=>"Connection Failed"])); }
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
?>