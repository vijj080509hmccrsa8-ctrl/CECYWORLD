<?php
session_start();
include 'config.php';

if (!isset($_SESSION['usuario_id'])) {
    echo json_encode(['error' => 'No autenticado']);
    exit();
}

$usuario_id = $_SESSION['usuario_id'];

//  Obtener datos del usuario (usando 'usuario' no 'nombre')
$query = "SELECT id, usuario, rol FROM usuarios WHERE id = ?";
$stmt = mysqli_prepare($conexion, $query);
mysqli_stmt_bind_param($stmt, "i", $usuario_id);
mysqli_stmt_execute($stmt);
$resultado = mysqli_stmt_get_result($stmt);
$usuario = mysqli_fetch_assoc($resultado);

if (!$usuario) {
    echo json_encode(['error' => 'Usuario no encontrado']);
    exit();
}

// Obtener idiomas que estudia
$query_idiomas = "SELECT * FROM idiomas_usuario WHERE usuario_id = ?";
$stmt_idiomas = mysqli_prepare($conexion, $query_idiomas);
mysqli_stmt_bind_param($stmt_idiomas, "i", $usuario_id);
mysqli_stmt_execute($stmt_idiomas);
$resultado_idiomas = mysqli_stmt_get_result($stmt_idiomas);
$idiomas = [];
while ($idioma = mysqli_fetch_assoc($resultado_idiomas)) {
    $idiomas[] = $idioma;
}

$respuesta = [
    'usuario' => $usuario,
    'idiomas' => $idiomas
];

echo json_encode($respuesta);
?>