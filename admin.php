<?php
session_start();
include "db.php";
header("content-type:text/html");

if(isset($_GET['logout'])){
  session_destroy();
  header("Location: admin.php");
  exit;
}

// DELETE USER
if(isset($_GET['delete_user'])){
  $conn->query("DELETE FROM users WHERE id='".$_GET['delete_user']."'");
  header("Location: admin.php"); exit;
}
// DELETE TRIP
if(isset($_GET['delete_trip'])){
  $conn->query("DELETE FROM trips WHERE id='".$_GET['delete_trip']."'");
  header("Location: admin.php"); exit;
}

// UPDATE USER
if(isset($_POST['update_user'])){
  $conn->query("UPDATE users SET name='".$_POST['name']."', email='".$_POST['email']."' WHERE id='".$_POST['id']."'");
  header("Location: admin.php"); exit;
}
// UPDATE TRIP
if(isset($_POST['update_trip'])){
  $conn->query("UPDATE trips SET email='".$_POST['email']."', departure='".$_POST['departure']."', destination='".$_POST['destination']."', budget='".$_POST['budget']."' WHERE id='".$_POST['id']."'");
  header("Location: admin.php"); exit;
}

// ADMIN LOGIN
if(isset($_POST['email'])){
  if($_POST['email'] == 'admin@tripcraft.com' && $_POST['pass'] == 'admin123'){
    $_SESSION['admin'] = 'admin';
    header("Location: admin.php"); exit;
  } else { $error = "Wrong Email or Password!"; }
}

if(!isset($_SESSION['admin'])){
?>
<!DOCTYPE html>
<html><head><title>Admin Login</title></head>
<body style="font-family:Arial;background:#f5f5f5;display:flex;justify-content:center;padding-top:100px">
<div style="background:#fff;padding:30px;border-radius:12px;width:300px;text-align:center">
<h2>Admin Login</h2>
<?php if(isset($error)) echo "<p style='color:red'>$error</p>"; ?>
<form method="POST">
<input type="email" name="email" placeholder="Admin Email" required style="width:100%;padding:10px;margin:8px 0"><br>
<input type="password" name="pass" placeholder="Password" required style="width:100%;padding:10px;margin:8px 0"><br>
<button style="width:100%;padding:10px;background:#00a8b5;color:#fff;border:none;border-radius:8px">Login</button>
</form>
<p style="font-size:12px">admin@tripcraft.com / admin123</p>
</div></body></html>
<?php exit; } ?>

<!DOCTYPE html>
<html><head><title>Admin Panel</title></head>
<body style="font-family:Arial;padding:20px;background:#f5f5f5">
<a href="?logout=1" style="float:right;background:red;color:#fff;padding:8px 15px;text-decoration:none;border-radius:8px">Logout</a>
<h1>Admin Panel - Tripcraft</h1>

<?php
// EDIT USER FORM
if(isset($_GET['edit_user'])){
  $u = $conn->query("SELECT * FROM users WHERE id='".$_GET['edit_user']."'")->fetch_assoc();
  echo "<div style='background:#e0f7fa;padding:20px;border-radius:12px;margin-bottom:20px'>
  <h3>Edit User - ID ".$u['id']."</h3>
  <form method='POST'>
  <input type='hidden' name='id' value='".$u['id']."'>
  Name: <input type='text' name='name' value='".$u['name']."' required style='padding:8px;margin:5px'>
  Email: <input type='email' name='email' value='".$u['email']."' required style='padding:8px;margin:5px'>
  <button name='update_user' style='padding:8px 15px;background:#00a8b5;color:#fff;border:none;border-radius:8px'>Update</button>
  <a href='admin.php' style='padding:8px 15px;background:gray;color:#fff;text-decoration:none;border-radius:8px'>Cancel</a>
  </form></div>";
}
// EDIT TRIP FORM
if(isset($_GET['edit_trip'])){
  $t = $conn->query("SELECT * FROM trips WHERE id='".$_GET['edit_trip']."'")->fetch_assoc();
  echo "<div style='background:#fff3cd;padding:20px;border-radius:12px;margin-bottom:20px'>
  <h3>Edit Trip - ID ".$t['id']."</h3>
  <form method='POST'>
  <input type='hidden' name='id' value='".$t['id']."'>
  Email: <input type='email' name='email' value='".$t['email']."' required style='padding:8px;margin:5px'>
  From: <input type='text' name='departure' value='".$t['departure']."' required style='padding:8px;margin:5px'>
  To: <input type='text' name='destination' value='".$t['destination']."' required style='padding:8px;margin:5px'>
  Budget: <input type='number' name='budget' value='".$t['budget']."' required style='padding:8px;margin:5px'>
  <button name='update_trip' style='padding:8px 15px;background:#00a8b5;color:#fff;border:none;border-radius:8px'>Update</button>
  <a href='admin.php' style='padding:8px 15px;background:gray;color:#fff;text-decoration:none;border-radius:8px'>Cancel</a>
  </form></div>";
}
?>

<h2>All Users</h2>
<table border="1" cellpadding="10" style="background:#fff;width:100%">
<tr><th>ID</th><th>Name</th><th>Email</th><th>Action</th></tr>
<?php
$r = $conn->query("SELECT * FROM users");
if($r){ while($row = $r->fetch_assoc()){
  echo "<tr><td>".$row['id']."</td><td>".$row['name']."</td><td>".$row['email']."</td><td>
  <a href='?edit_user=".$row['id']."' style='background:#00a8b5;color:#fff;padding:5px 10px;text-decoration:none;border-radius:5px'>Edit</a>
  <a href='?delete_user=".$row['id']."' onclick=\"return confirm('Are you sure?')\" style='background:red;color:#fff;padding:5px 10px;text-decoration:none;border-radius:5px'>Delete</a>
  </td></tr>";
} }
?>
</table>

<h2>All Trips</h2>
<table border="1" cellpadding="10" style="background:#fff;width:100%">
<tr><th>ID</th><th>Email</th><th>From</th><th>To</th><th>Budget</th><th>Action</th></tr>
<?php
$r2 = $conn->query("SELECT * FROM trips");
if($r2){ while($row = $r2->fetch_assoc()){
  echo "<tr><td>".$row['id']."</td><td>".$row['email']."</td><td>".$row['departure']."</td><td>".$row['destination']."</td><td>".$row['budget']."</td><td>
  <a href='?edit_trip=".$row['id']."' style='background:#00a8b5;color:#fff;padding:5px 10px;text-decoration:none;border-radius:5px'>Edit</a>
  <a href='?delete_trip=".$row['id']."' onclick=\"return confirm('Are you sure?')\" style='background:red;color:#fff;padding:5px 10px;text-decoration:none;border-radius:5px'>Delete</a>
  </td></tr>";
} }
?>
</table>
</body></html>