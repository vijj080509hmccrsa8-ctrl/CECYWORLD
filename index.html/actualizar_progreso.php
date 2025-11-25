<?php
session_start();
include 'config.php';

if (!isset($_SESSION['usuario_id'])) {
    echo json_encode(['error' => 'No autenticado']);
    exit();
}

$usuario_id = $_SESSION['usuario_id'];

// Obtener datos enviados
$nuevo_xp = isset($_POST['xp']) ? intval($_POST['xp']) : 0;
$nuevas_lecciones = isset($_POST['lecciones']) ? intval($_POST['lecciones']) : 0;

// Actualizar progreso
$query = "UPDATE progreso_usuario 
          SET total_xp = $nuevo_xp, 
              lecciones_completadas = $nuevas_lecciones,
              fecha_ultima_actividad = NOW()
          WHERE usuario_id = $usuario_id";

if (mysqli_query($conexion, $query)) {
    echo json_encode(['success' => true, 'mensaje' => 'Progreso actualizado']);
} else {
    echo json_encode(['error' => 'Error al actualizar: ' . mysqli_error($conexion)]);
}
?>