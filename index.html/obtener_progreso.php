<?php
session_start();
include 'config.php';

if (!isset($_SESSION['usuario_id'])) {
    echo json_encode(['error' => 'No autenticado']);
    exit();
}

$usuario_id = $_SESSION['usuario_id'];

// Consulta 
$stmt = mysqli_prepare($conexion, "SELECT * FROM progreso_usuario WHERE usuario_id = ?");
mysqli_stmt_bind_param($stmt, "i", $usuario_id);
mysqli_stmt_execute($stmt);
$resultado = mysqli_stmt_get_result($stmt);
$progreso = mysqli_fetch_assoc($resultado);

echo json_encode($progreso);
mysqli_stmt_close($stmt);
?>