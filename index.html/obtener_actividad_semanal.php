<?php
session_start();
include 'config.php';

if (!isset($_SESSION['usuario_id'])) {
    echo json_encode(['error' => 'No autenticado']);
    exit();
}

$usuario_id = $_SESSION['usuario_id'];

// Obtener actividad semanal ordenada por día
$query = "SELECT dia_semana, actividad_porcentaje 
          FROM actividad_semanal 
          WHERE usuario_id = $usuario_id 
          ORDER BY dia_semana";
$resultado = mysqli_query($conexion, $query);

$actividad = [];
while ($dia = mysqli_fetch_assoc($resultado)) {
    $actividad[] = $dia;
}

echo json_encode($actividad);
?>