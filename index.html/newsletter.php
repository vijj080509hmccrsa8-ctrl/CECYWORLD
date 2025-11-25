<?php
// Configuración de seguridad
header('Content-Type: application/json');

// Permitir solo POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Método no permitido']);
    exit;
}

// Obtener el email del POST
$data = json_decode(file_get_contents('php://input'), true);
$email = isset($data['email']) ? trim($data['email']) : '';

// Validar email
if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['success' => false, 'message' => 'Email inválido']);
    exit;
}

// ========== GUARDAR EN BASE DE DATOS ==========
try {
    // Conexión a la base de datos 
    $host = 'localhost';
    $dbname = 'cecyworld'; //Base de datos
    $username = 'root'; // Usuario
    $password = ''; // Contraseña
    
    $conn = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Verificar si el email ya existe
    $stmt = $conn->prepare("SELECT id FROM newsletter WHERE email = :email");
    $stmt->execute(['email' => $email]);
    
    if ($stmt->fetch()) {
        echo json_encode(['success' => false, 'message' => 'Este email ya está suscrito']);
        exit;
    }
    
    $stmt = $conn->prepare("INSERT INTO newsletter (email, fecha_suscripcion) VALUES (:email, NOW())");
    $stmt->execute(['email' => $email]);
    
    // ==========  ENVIAR EMAIL DE CONFIRMACIÓN ==========
    $asunto = "¡Bienvenido a CECYWORLD! 🌍";
    $mensaje = "
    <html>
    <head>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #f8f9fa; }
            .header { background: linear-gradient(135deg, #819A91 0%, #6d8578 100%); 
                      color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: white; padding: 30px; border-radius: 0 0 10px 10px; }
            .button { background: #819A91; color: white; padding: 15px 30px; 
                     text-decoration: none; border-radius: 5px; display: inline-block; margin: 20px 0; }
            .footer { text-align: center; padding: 20px; color: #7F8C8D; font-size: 12px; }
        </style>
    </head>
    <body>
        <div class='container'>
            <div class='header'>
                <h1>🌍 ¡Bienvenido a CECYWORLD!</h1>
            </div>
            <div class='content'>
                <h2>¡Gracias por suscribirte!</h2>
                <p>Hola,</p>
                <p>Estamos emocionados de tenerte en nuestra comunidad de aprendizaje. Ahora recibirás:</p>
                <ul>
                    <li>✅ Consejos semanales de aprendizaje</li>
                    <li>✅ Recursos exclusivos gratuitos</li>
                    <li>✅ Novedades de nuevos idiomas</li>
                    <li>✅ Descuentos especiales</li>
                </ul>
                <a href='https://tudominio.com' class='button'>Comenzar a Aprender</a>
                <p>¡Nos vemos en las lecciones!</p>
                <p><strong>El equipo de CECYWORLD</strong></p>
            </div>
            <div class='footer'>
                <p>Si no te suscribiste, puedes ignorar este email.</p>
                <p>&copy; 2025 CECYWORLD - Todos los derechos reservados</p>
            </div>
        </div>
    </body>
    </html>
    ";
    
    // Headers para email HTML
    $headers = "MIME-Version: 1.0\r\n";
    $headers .= "Content-type: text/html; charset=UTF-8\r\n";
    $headers .= "From: CECYWORLD <noreply@cecyworld.com>\r\n";
    $headers .= "Reply-To: soporte@cecyworld.com\r\n";
    
    // Enviar email
    $emailEnviado = mail($email, $asunto, $mensaje, $headers);
    
    if ($emailEnviado) {
        echo json_encode([
            'success' => true, 
            'message' => '¡Suscripción exitosa! Revisa tu email 📧'
        ]);
    } else {
        echo json_encode([
            'success' => true, 
            'message' => '¡Suscripción exitosa! (Email pendiente)'
        ]);
    }
    
} catch(PDOException $e) {
    echo json_encode(['success' => false, 'message' => 'Error en el servidor']);
    error_log("Error newsletter: " . $e->getMessage());
}
?>