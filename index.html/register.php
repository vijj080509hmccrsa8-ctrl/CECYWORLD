<?php
include 'config.php';
header('Content-Type: application/json');

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $usuario = trim($_POST['usuario']);
    $contraseña = $_POST['contraseña'];
    
    // Verificar si el usuario ya existe
    $sql_check = "SELECT id FROM usuarios WHERE usuario = ?";
    $stmt_check = $conexion->prepare($sql_check);
    $stmt_check->bind_param("s", $usuario);
    $stmt_check->execute();
    $resultado = $stmt_check->get_result();
    
    if ($resultado->num_rows > 0) {
        echo json_encode([
            'success' => false,
            'message' => 'El usuario ya existe. Elige otro nombre.'
        ]);
    } else {
        $contraseña_hash = password_hash($contraseña, PASSWORD_DEFAULT);
        
        $sql = "INSERT INTO usuarios (usuario, contraseña) VALUES (?, ?)";
        $stmt = $conexion->prepare($sql);
        $stmt->bind_param("ss", $usuario, $contraseña_hash);

        if ($stmt->execute()) {
            $nuevo_usuario_id = $stmt->insert_id;
            
            // Crear progreso inicial
            $sql_progreso = "INSERT INTO progreso_usuario (usuario_id, racha_dias, total_xp, lecciones_completadas, precision_porcentaje) 
                             VALUES (?, 0, 0, 0, 0)";
            $stmt_progreso = $conexion->prepare($sql_progreso);
            $stmt_progreso->bind_param("i", $nuevo_usuario_id);
            $stmt_progreso->execute();
            
            echo json_encode([
                'success' => true,
                'message' => 'Usuario registrado correctamente.'
            ]);
        } else {
            echo json_encode([
                'success' => false,
                'message' => 'Error al registrar usuario.'
            ]);
        }
    }
} else {
    echo json_encode([
        'success' => false,
        'message' => 'Acceso no válido'
    ]);
}
?>