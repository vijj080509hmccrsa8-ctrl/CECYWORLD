// Cambiar entre Login y Registro con animación de imagen
function mostrarRegistro() {
    document.getElementById('loginContainer').classList.add('hidden');
    document.getElementById('registroContainer').classList.remove('hidden');
    
    // Mover ilustración al lado derecho
    document.getElementById('leftSide').classList.add('move-right');
    
    limpiarMensajes();
}

function mostrarLogin() {
    document.getElementById('registroContainer').classList.add('hidden');
    document.getElementById('loginContainer').classList.remove('hidden');
    
    // Regresar ilustración al lado izquierdo
    document.getElementById('leftSide').classList.remove('move-right');
    
    limpiarMensajes();
}

function limpiarMensajes() {
    document.getElementById('mensaje-error').classList.remove('show', 'success', 'error');
    document.getElementById('mensaje-registro').classList.remove('show', 'success', 'error');
}

// Función para mostrar/ocultar contraseña
function togglePassword(inputId, button) {
    const input = document.getElementById(inputId);
    const eyeIcon = button.querySelector('.eye-icon');
    
    if (input.type === 'password') {
        input.type = 'text';
        eyeIcon.innerHTML = `
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
            <line x1="1" y1="1" x2="23" y2="23"></line>
        `;
    } else {
        input.type = 'password';
        eyeIcon.innerHTML = `
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
            <circle cx="12" cy="12" r="3"></circle>
        `;
    }
}

// Manejo del Login
document.getElementById('form-login').addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(this);

    fetch('login.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        const mensajeDiv = document.getElementById('mensaje-error');
        mensajeDiv.classList.add('show');
        
        if (data.success) {
            mensajeDiv.classList.remove('error');
            mensajeDiv.classList.add('success');
            mensajeDiv.textContent = '✓ Inicio de sesión exitoso. Redirigiendo...';

            setTimeout(() => {
                if(data.rol === 'admin') {
                    window.location.href = 'admin.php';
                } else {
                    window.location.href = 'index.php';
                }
            }, 1000);
        } else {
            mensajeDiv.classList.remove('success');
            mensajeDiv.classList.add('error');
            mensajeDiv.textContent = '✕ ' + data.message;
        }
    })
    .catch(() => {
        const mensajeDiv = document.getElementById('mensaje-error');
        mensajeDiv.classList.add('show', 'error');
        mensajeDiv.classList.remove('success');
        mensajeDiv.textContent = '✕ Error de conexión. Intenta de nuevo.';
    });
});

// Manejo del Registro
document.getElementById('form-registro').addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(this);

    fetch('register.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        const mensajeDiv = document.getElementById('mensaje-registro');
        mensajeDiv.classList.add('show');
        
        if (data.success) {
            mensajeDiv.classList.remove('error');
            mensajeDiv.classList.add('success');
            mensajeDiv.textContent = '✓ ' + data.message;
            
            setTimeout(() => {
                mostrarLogin();
                document.getElementById('form-registro').reset();
            }, 2000);
        } else {
            mensajeDiv.classList.remove('success');
            mensajeDiv.classList.add('error');
            mensajeDiv.textContent = '✕ ' + data.message;
        }
    })
    .catch(() => {
        const mensajeDiv = document.getElementById('mensaje-registro');
        mensajeDiv.classList.add('show', 'error');
        mensajeDiv.classList.remove('success');
        mensajeDiv.textContent = '✕ Error de conexión. Intenta de nuevo.';
    });
});