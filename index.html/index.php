<?php
session_start();
if (!isset($_SESSION['usuario_id'])) {
    header("Location: login.html");
    exit();
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="icon" href="imagenes/CECYTEMGLISH.png">
    <title>CECYWORLD - Aprende Idiomas</title>
    <link rel="stylesheet" type="text/css" href="estilos.css">
</head>
<body>
    
    <header>
        <nav>
            <div class="logo">
                <span class="logo-icon">🌍</span>
                <span class="logo-text">CECYWORLD</span>
            </div>
            <ul class="nav-links">
                <li><a href="#inicio" class="nav-link active">Inicio</a></li>
                <li><a href="#lecciones" class="nav-link">Lecciones</a></li>
                <li><a href="#progreso" class="nav-link">Progreso</a></li>
                <li><a href="#perfil" class="nav-link">Perfil</a></li>
                
            </ul>
            <div class="user-stats">
                <div class="streak">
                    <span class="stat-icon">🔥</span>
                    <span id="streak-count">13</span>
                </div>          
                <div class="xp">
                    <span class="stat-icon">⭐</span>
                    <span id="xp-count">2660</span>
                    <span class="xp-label">XP</span>
                </div>
            </div>
        </nav>
    </header>

    <main>
    
        <!-- ==================== SECCIÓN INICIO ==================== -->
        <section class="welcome-section fade-in" id="inicio">
            <div class="hero-section">
                <h1 class="main-title">¡Bienvenido a CECYWORLD!</h1>
                <p class="hero-subtitle">La plataforma más divertida para aprender idiomas</p>
                <button class="btn-start-hero" id="btn-empezar">
                    Empezar ahora
                    <span class="arrow">→</span>
                </button>
            </div>

           

            <!-- Estadísticas -->
            <div class="stats-section">
                <div class="stat-box">
                    <div class="stat-number">6</div>
                    <div class="stat-label">Idiomas</div>
                </div>
                <div class="stat-box">
                    <div class="stat-number">100+</div>
                    <div class="stat-label">Lecciones</div>
                </div>
                <div class="stat-box">
                    <div class="stat-number">50K+</div>
                    <div class="stat-label">Estudiantes</div>
                </div>
                <div class="stat-box">
                    <div class="stat-number">95%</div>
                    <div class="stat-label">Satisfacción</div>
                </div>
            </div>

            <!-- Características principales -->
            <div class="features-section">
                <h2 class="section-title">¿Por qué elegir CECYWORLD?</h2>
                <div class="intro-content">
                    <div class="intro-card">
                        <div class="intro-icon">📚</div>
                        <h3>Aprende a tu ritmo</h3>
                        <p>Lecciones diseñadas para que aprendas de manera efectiva y sin presión</p>
                    </div>
                    
                    <div class="intro-card">
                        <div class="intro-icon">🌍</div>
                        <h3>6 Idiomas disponibles</h3>
                        <p>Inglés, Francés, Italiano, Portugués, Alemán y Japonés</p>
                    </div>
                    
                    <div class="intro-card">
                        <div class="intro-icon">🎯</div>
                        <h3>Tests interactivos</h3>
                        <p>Pon a prueba tus conocimientos con ejercicios prácticos</p>
                    </div>
                    
                    <div class="intro-card">
                        <div class="intro-icon">🏆</div>
                        <h3>Sigue tu progreso</h3>
                        <p>Gana XP, mantén rachas y desbloquea logros</p>
                    </div>
                </div>
            </div><!-- Galería de idiomas -->
<div class="languages-preview">
    <h2 class="section-title">Idiomas que puedes aprender</h2>
    <div class="language-flags">
        <div class="flag-item" onclick="openModal('english')">
            <div class="flag-circle">🇺🇸</div>
            <p>Inglés</p>
        </div>
        <div class="flag-item" onclick="openModal('french')">
            <div class="flag-circle">🇫🇷</div>
            <p>Francés</p>
        </div>
        <div class="flag-item" onclick="openModal('italian')">
            <div class="flag-circle">🇮🇹</div>
            <p>Italiano</p>
        </div>
        <div class="flag-item" onclick="openModal('portuguese')">
            <div class="flag-circle">🇧🇷</div>
            <p>Portugués</p>
        </div>
        <div class="flag-item" onclick="openModal('german')">
            <div class="flag-circle">🇩🇪</div>
            <p>Alemán</p>
        </div>
        <div class="flag-item" onclick="openModal('japanese')">
            <div class="flag-circle">🇯🇵</div>
            <p>Japonés</p>
        </div>
    </div>
</div>

<!-- Modales para cada idioma -->

<!-- Modal Inglés -->
<div id="modal-english" class="language-modal">
    <div class="modal-content">
        <span class="close-modal" onclick="closeModal('english')">&times;</span>
        <div class="modal-header">
            <div class="modal-flag">🇺🇸</div>
            <h2>Inglés (English)</h2>
        </div>
        <div class="modal-body">
            <div class="info-section">
                <h3>📚 ¿Qué aprenderás?</h3>
                <p>El inglés es el idioma más hablado del mundo y esencial para los negocios internacionales, viajes y tecnología.</p>
            </div>
            
            <div class="info-section">
                <h3>🎯 Temas que cubrimos:</h3>
                <ul>
                    <li><strong>Saludos básicos:</strong> Hello, Goodbye, Good morning</li>
                    <li><strong>Expresiones de cortesía:</strong> Thank you, Please, Sorry</li>
                    <li><strong>Vocabulario esencial:</strong> Water, Food, Friend</li>
                    <li><strong>Expresiones comunes:</strong> I love you, Beautiful</li>
                </ul>
            </div>
            
            <div class="info-section">
                <h3>📊 Contenido del curso:</h3>
                <div class="stats-grid">
                    <div class="stat-item">
                        <div class="stat-number">10</div>
                        <div class="stat-label">Preguntas</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number">Básico</div>
                        <div class="stat-label">Nivel</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number">5-10min</div>
                        <div class="stat-label">Duración</div>
                    </div>
                </div>
            </div>
            
            <button class="start-quiz-btn" onclick="startQuiz('english')">
                Comenzar Quiz 🚀
            </button>
        </div>
    </div>
</div>

<!-- Modal Francés -->
<div id="modal-french" class="language-modal">
    <div class="modal-content">
        <span class="close-modal" onclick="closeModal('french')">&times;</span>
        <div class="modal-header">
            <div class="modal-flag">🇫🇷</div>
            <h2>Francés (Français)</h2>
        </div>
        <div class="modal-body">
            <div class="info-section">
                <h3>📚 ¿Qué aprenderás?</h3>
                <p>El francés es el idioma del amor y la cultura. Se habla en 5 continentes y es uno de los idiomas oficiales de la ONU.</p>
            </div>
            
            <div class="info-section">
                <h3>🎯 Temas que cubrimos:</h3>
                <ul>
                    <li><strong>Saludos básicos:</strong> Bonjour, Au revoir, Bonne nuit</li>
                    <li><strong>Expresiones de cortesía:</strong> Merci, S'il vous plaît, Pardon</li>
                    <li><strong>Vocabulario esencial:</strong> Eau, Nourriture, Ami</li>
                    <li><strong>Expresiones comunes:</strong> Je t'aime, Beau/Belle</li>
                </ul>
            </div>
            
            <div class="info-section">
                <h3>📊 Contenido del curso:</h3>
                <div class="stats-grid">
                    <div class="stat-item">
                        <div class="stat-number">10</div>
                        <div class="stat-label">Preguntas</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number">Básico</div>
                        <div class="stat-label">Nivel</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number">5-10min</div>
                        <div class="stat-label">Duración</div>
                    </div>
                </div>
            </div>
            
            <button class="start-quiz-btn" onclick="startQuiz('french')">
                Comenzar Quiz 🚀
            </button>
        </div>
    </div>
</div>

<!-- Modal Italiano -->
<div id="modal-italian" class="language-modal">
    <div class="modal-content">
        <span class="close-modal" onclick="closeModal('italian')">&times;</span>
        <div class="modal-header">
            <div class="modal-flag">🇮🇹</div>
            <h2>Italiano (Italiano)</h2>
        </div>
        <div class="modal-body">
            <div class="info-section">
                <h3>📚 ¿Qué aprenderás?</h3>
                <p>El italiano es uno de los idiomas más melódicos y es fundamental para el arte, la música y la gastronomía.</p>
            </div>
            
            <div class="info-section">
                <h3>🎯 Temas que cubrimos:</h3>
                <ul>
                    <li><strong>Saludos básicos:</strong> Ciao, Arrivederci, Buona notte</li>
                    <li><strong>Expresiones de cortesía:</strong> Grazie, Per favore, Scusa</li>
                    <li><strong>Vocabulario esencial:</strong> Acqua, Cibo, Amico</li>
                    <li><strong>Expresiones comunes:</strong> Ti amo, Bello/Bella</li>
                </ul>
            </div>
            
            <div class="info-section">
                <h3>📊 Contenido del curso:</h3>
                <div class="stats-grid">
                    <div class="stat-item">
                        <div class="stat-number">10</div>
                        <div class="stat-label">Preguntas</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number">Básico</div>
                        <div class="stat-label">Nivel</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number">5-10min</div>
                        <div class="stat-label">Duración</div>
                    </div>
                </div>
            </div>
            
            <button class="start-quiz-btn" onclick="startQuiz('italian')">
                Comenzar Quiz 🚀
            </button>
        </div>
    </div>
</div>

<!-- Modal Portugués -->
<div id="modal-portuguese" class="language-modal">
    <div class="modal-content">
        <span class="close-modal" onclick="closeModal('portuguese')">&times;</span>
        <div class="modal-header">
            <div class="modal-flag">🇧🇷</div>
            <h2>Portugués (Português)</h2>
        </div>
        <div class="modal-body">
            <div class="info-section">
                <h3>📚 ¿Qué aprenderás?</h3>
                <p>El portugués es hablado por más de 250 millones de personas en el mundo, especialmente en Brasil y Portugal.</p>
            </div>
            
            <div class="info-section">
                <h3>🎯 Temas que cubrimos:</h3>
                <ul>
                    <li><strong>Saludos básicos:</strong> Olá, Tchau, Boa noite</li>
                    <li><strong>Expresiones de cortesía:</strong> Obrigado, Por favor, Desculpe</li>
                    <li><strong>Vocabulario esencial:</strong> Água, Comida, Amigo</li>
                    <li><strong>Expresiones comunes:</strong> Eu te amo, Bonito/Bonita</li>
                </ul>
            </div>
            
            <div class="info-section">
                <h3>📊 Contenido del curso:</h3>
                <div class="stats-grid">
                    <div class="stat-item">
                        <div class="stat-number">10</div>
                        <div class="stat-label">Preguntas</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number">Básico</div>
                        <div class="stat-label">Nivel</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number">5-10min</div>
                        <div class="stat-label">Duración</div>
                    </div>
                </div>
            </div>
            
            <button class="start-quiz-btn" onclick="startQuiz('portuguese')">
                Comenzar Quiz 🚀
            </button>
        </div>
    </div>
</div>

<!-- Modal Alemán -->
<div id="modal-german" class="language-modal">
    <div class="modal-content">
        <span class="close-modal" onclick="closeModal('german')">&times;</span>
        <div class="modal-header">
            <div class="modal-flag">🇩🇪</div>
            <h2>Alemán (Deutsch)</h2>
        </div>
        <div class="modal-body">
            <div class="info-section">
                <h3>📚 ¿Qué aprenderás?</h3>
                <p>El alemán es el idioma más hablado de Europa y fundamental para negocios, ingeniería y filosofía.</p>
            </div>
            
            <div class="info-section">
                <h3>🎯 Temas que cubrimos:</h3>
                <ul>
                    <li><strong>Saludos básicos:</strong> Hallo, Auf Wiedersehen, Gute Nacht</li>
                    <li><strong>Expresiones de cortesía:</strong> Danke, Bitte, Entschuldigung</li>
                    <li><strong>Vocabulario esencial:</strong> Wasser, Essen, Freund</li>
                    <li><strong>Expresiones comunes:</strong> Ich liebe dich, Schön</li>
                </ul>
            </div>
            
            <div class="info-section">
                <h3>📊 Contenido del curso:</h3>
                <div class="stats-grid">
                    <div class="stat-item">
                        <div class="stat-number">10</div>
                        <div class="stat-label">Preguntas</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number">Básico</div>
                        <div class="stat-label">Nivel</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number">5-10min</div>
                        <div class="stat-label">Duración</div>
                    </div>
                </div>
            </div>
            
            <button class="start-quiz-btn" onclick="startQuiz('german')">
                Comenzar Quiz 🚀
            </button>
        </div>
    </div>
</div>

<!-- Modal Japonés -->
<div id="modal-japanese" class="language-modal">
    <div class="modal-content">
        <span class="close-modal" onclick="closeModal('japanese')">&times;</span>
        <div class="modal-header">
            <div class="modal-flag">🇯🇵</div>
            <h2>Japonés (日本語)</h2>
        </div>
        <div class="modal-body">
            <div class="info-section">
                <h3>📚 ¿Qué aprenderás?</h3>
                <p>El japonés es la puerta de entrada a una cultura milenaria, tecnología de punta y entretenimiento único.</p>
            </div>
            
            <div class="info-section">
                <h3>🎯 Temas que cubrimos:</h3>
                <ul>
                    <li><strong>Saludos básicos:</strong> こんにちは (Konnichiwa), さようなら (Sayonara)</li>
                    <li><strong>Expresiones de cortesía:</strong> ありがとう (Arigatou), お願いします (Onegaishimasu)</li>
                    <li><strong>Vocabulario esencial:</strong> 水 (Mizu), 食べ物 (Tabemono), 友達 (Tomodachi)</li>
                    <li><strong>Expresiones comunes:</strong> 愛してる (Aishiteru), 美しい (Utsukushii)</li>
                </ul>
            </div>
            
            <div class="info-section">
                <h3>📊 Contenido del curso:</h3>
                <div class="stats-grid">
                    <div class="stat-item">
                        <div class="stat-number">10</div>
                        <div class="stat-label">Preguntas</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number">Básico</div>
                        <div class="stat-label">Nivel</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number">5-10min</div>
                        <div class="stat-label">Duración</div>
                    </div>
                </div>
            </div>
            
            <button class="start-quiz-btn" onclick="startQuiz('japanese')">
                Comenzar Quiz 🚀
            </button>
        </div>
    </div>
</div>

<script>
// Funciones para los modales
function openModal(language) {
    document.getElementById('modal-' + language).style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevenir scroll del body
}

function closeModal(language) {
    document.getElementById('modal-' + language).style.display = 'none';
    document.body.style.overflow = 'auto'; // Restaurar scroll
}

function startQuiz(language) {
    closeModal(language);
    // Aquí puedes agregar la lógica para iniciar el quiz
    // Por ejemplo, redirigir a la página del quiz:
    // window.location.href = 'quiz.php?lang=' + language;
    alert('Iniciando quiz de ' + language + '...');
}

// Cerrar modal al hacer clic fuera de él
window.onclick = function(event) {
    if (event.target.classList.contains('language-modal')) {
        event.target.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}
</script>

            <!-- Testimonios -->
            <div class="testimonials-section">
                <h2 class="section-title">Lo que dicen nuestros estudiantes</h2>
                <div class="testimonials-grid">
                    <div class="testimonial-card">
                        <div class="testimonial-avatar">😊</div>
                        <p class="testimonial-text">"¡Increíble plataforma! Aprendí francés en solo 3 meses."</p>
                        <p class="testimonial-author">- María G.</p>
                    </div>
                    <div class="testimonial-card">
                        <div class="testimonial-avatar">🤓</div>
                        <p class="testimonial-text">"Las lecciones son muy dinámicas y divertidas."</p>
                        <p class="testimonial-author">- Carlos R.</p>
                    </div>
                    <div class="testimonial-card">
                        <div class="testimonial-avatar">😄</div>
                        <p class="testimonial-text">"Perfecta para aprender japonés desde cero."</p>
                        <p class="testimonial-author">- Ana L.</p>
                    </div>
                </div>
            </div>

            <!-- Call to action final -->
            <div class="cta-section">
                <h2>¿Listo para comenzar tu viaje?</h2>
                <p>Únete a miles de estudiantes que ya están aprendiendo</p>
              
            </div>
        </section>

        <!-- ==================== SECCIÓN LECCIONES (6 idiomas) ==================== -->
        <section class="language-selection" id="lecciones" style="display: none;">
            <div class="language-grid">
                <div class="language-card" data-language="english">
                    <div class="language-header">
                        <div class="language-code">US</div>
                    </div>
                    <div class="language-info">
                        <div class="language-name-big">US</div>
                        <div class="language-name">Inglés</div>
                        <div class="language-level">Principiante</div>
                    </div>
                </div>
                
                <div class="language-card" data-language="french">
                    <div class="language-header">
                        <div class="language-code">FR</div>
                    </div>
                    <div class="language-info">
                        <div class="language-name-big">FR</div>
                        <div class="language-name">Francés</div>
                        <div class="language-level">Principiante</div>
                    </div>
                </div>
                
                <div class="language-card" data-language="italian">
                    <div class="language-header">
                        <div class="language-code">IT</div>
                    </div>
                    <div class="language-info">
                        <div class="language-name-big">IT</div>
                        <div class="language-name">Italiano</div>
                        <div class="language-level">Principiante</div>
                    </div>
                </div>
                
                <div class="language-card" data-language="portuguese">
                    <div class="language-header">
                        <div class="language-code">BR</div>
                    </div>
                    <div class="language-info">
                        <div class="language-name-big">BR</div>
                        <div class="language-name">Portugués</div>
                        <div class="language-level">Principiante</div>
                    </div>
                </div>
                
                <div class="language-card" data-language="german">
                    <div class="language-header">
                        <div class="language-code">DE</div>
                    </div>
                    <div class="language-info">
                        <div class="language-name-big">DE</div>
                        <div class="language-name">Alemán</div>
                        <div class="language-level">Principiante</div>
                    </div>
                </div>
                
                <div class="language-card" data-language="japanese">
                    <div class="language-header">
                        <div class="language-code">JP</div>
                    </div>
                    <div class="language-info">
                        <div class="language-name-big">JP</div>
                        <div class="language-name">Japonés</div>
                        <div class="language-level">Principiante</div>
                    </div>
                </div>
            </div>
        </section>

 <!-- ==================== SECCIÓN DE TESTS ==================== -->
<section class="lesson-container" id="lesson-container" style="display: none;">
    <div class="lesson-header">
        <button class="btn btn-secondary" id="back-btn">← VOLVER</button>
        <div class="lesson-progress">
            <div class="progress-bar" id="progress-bar"></div>
        </div>
        <div class="lesson-stats">
            <div id="question-counter">1/10</div>
            <div class="lives-container" id="lives-container">
                <span class="life">❤️</span>
                <span class="life">❤️</span>
                <span class="life">❤️</span>
            </div>
        </div>
    </div>

    <div class="question-container">
        <!-- Botón de audio principal -->
        <div class="audio-main-container">
            <button class="audio-main-btn" id="audio-main-btn" title="Escuchar pregunta">
                <span class="audio-icon">🔊</span>
                <span class="audio-waves">
                    <span class="wave"></span>
                    <span class="wave"></span>
                    <span class="wave"></span>
                </span>
            </button>
        </div>

        <!-- Pregunta -->
        <div class="question-text" id="question-text">¿Cómo se dice "Hello" en español?</div>
        <div class="question-prompt" id="question-prompt">Selecciona la respuesta correcta</div>
        
        <!-- Botón de ayuda -->
        <button class="hint-btn" id="hint-btn" title="Ver pista">
            💡 <span>Pista</span>
        </button>

        <!-- Panel de pista (oculto por defecto) -->
        <div class="hint-panel" id="hint-panel" style="display: none;">
            <div class="hint-content">
                <span class="hint-icon">💡</span>
                <p id="hint-text">La respuesta es un saludo común...</p>
            </div>
        </div>
        
        <!-- Opciones -->
        <div class="options-container" id="options-container">
            <button class="option-btn" data-option="0">
                <span class="option-number">A</span>
                <span class="option-text">Hola</span>
                <button class="option-audio-btn" data-audio="0">
                    <span>🔊</span>
                </button>
            </button>
            <button class="option-btn" data-option="1">
                <span class="option-number">B</span>
                <span class="option-text">Adiós</span>
                <button class="option-audio-btn" data-audio="1">
                    <span>🔊</span>
                </button>
            </button>
            <button class="option-btn" data-option="2">
                <span class="option-number">C</span>
                <span class="option-text">Gracias</span>
                <button class="option-audio-btn" data-audio="2">
                    <span>🔊</span>
                </button>
            </button>
            <button class="option-btn" data-option="3">
                <span class="option-number">D</span>
                <span class="option-text">Por favor</span>
                <button class="option-audio-btn" data-audio="3">
                    <span>🔊</span>
                </button>
            </button>
        </div>

        <!-- Feedback de respuesta -->
        <div class="answer-feedback" id="answer-feedback" style="display: none;">
            <div class="feedback-content">
                <span class="feedback-icon">✓</span>
                <div class="feedback-text">
                    <h3 id="feedback-title">¡Correcto!</h3>
                    <p id="feedback-explanation">Excelente trabajo</p>
                </div>
            </div>
        </div>
    </div>

    <div class="controls">
        <button class="btn btn-primary" id="next-btn" style="display: none;">
            Continuar →
        </button>
    </div>
</section>

     <!-- ==================== SECCIÓN DE RESULTADOS ==================== -->
<section id="result-container" class="result-container" style="display: none;">
    <div class="section-container">
        <div class="result-header">
            <div class="celebration-icon">🎉</div>
            <h1>¡Lección Completada!</h1>
            <p>¡Excelente trabajo! Sigue así para mejorar tu nivel</p>
        </div>
        
        <div class="result-stats">
            <div class="stat-card correctas">
                <div class="stat-icon">✅</div>
                <div class="stat-label">CORRECTAS</div>
                <div class="stat-value" id="correct-answers">0</div>
            </div>
            
            <div class="stat-card xp">
                <div class="stat-icon">⭐</div>
                <div class="stat-label">XP GANADOS</div>
                <div class="stat-value" id="xp-earned">0</div>
            </div>
            
            <div class="stat-card precision">
                <div class="stat-icon">🎯</div>
                <div class="stat-label">PRECISIÓN</div>
                <div class="stat-value" id="accuracy">0%</div>
            </div>
        </div>
        
        <div class="result-actions">
            <button id="continue-btn" class="btn-continue">
                Continuar Aprendiendo
            </button>
        </div>
    </div>
</section>

        <!-- ==================== SECCIÓN PROGRESO ==================== -->
        <section id="progreso" class="content-section" style="display: none;">
            <div class="section-container">
                <h1>📊 Tu Progreso</h1>
                <p>Aquí verás tus estadísticas y avances</p>
            </div>
        </section>

        <!-- ==================== SECCIÓN PERFIL ==================== -->
        <section id="perfil" class="content-section" style="display: none;">
            <div class="section-container">
                <h1>👤 Tu Perfil</h1>
                <p>Configura tu cuenta y preferencias</p>
            </div>
        </section>
        
    </main>

    <footer>
    <div class="footer-content">
        <div class="footer-brand">
            <div class="footer-logo">
                <span class="logo-icon">🌍</span>
                <span class="logo-text">CECYWORLD</span>
            </div>
            <p class="footer-description">Tu plataforma integral para dominar nuevos idiomas. Aprende de forma divertida, efectiva y a tu propio ritmo.</p>
            <div class="footer-social">
                <a href="#" class="social-link" title="Facebook">📘</a>
                <a href="#" class="social-link" title="Twitter">🐦</a>
                <a href="#" class="social-link" title="Instagram">📷</a>
                <a href="#" class="social-link" title="YouTube">🎥</a>
            </div>
        </div>
        
        <div class="footer-links-container">
            <div class="footer-column">
                <h4>🎓 Recursos</h4>
                <a href="#lecciones">Lecciones interactivas</a>
                <a href="#progreso">Mi progreso</a>
                <a href="#perfil">Mi perfil</a>
                <a href="#certificados">Certificados</a>
                <a href="#foro">Comunidad</a>
            </div>
            
            <div class="footer-column">
                <h4>🌐 Idiomas</h4>
                <a href="#" data-lang="english">Inglés 🇺🇸</a>
                <a href="#" data-lang="french">Francés 🇫🇷</a>
                <a href="#" data-lang="italian">Italiano 🇮🇹</a>
                <a href="#" data-lang="portuguese">Portugués 🇧🇷</a>
                <a href="#" data-lang="german">Alemán 🇩🇪</a>
                <a href="#" data-lang="japanese">Japonés 🇯🇵</a>
            </div>
            
            <div class="footer-column">
                <h4>ℹ️ Ayuda</h4>
                <a href="#faq">Preguntas frecuentes</a>
                <a href="#soporte">Centro de soporte</a>
                <a href="#guias">Guías de estudio</a>
                <a href="#contacto">Contacto</a>
                <a href="#feedback">Enviar feedback</a>
            </div>
            
            <div class="footer-column">
                <h4>⚖️ Legal</h4>
                <a href="#privacidad">Política de privacidad</a>
                <a href="#terminos">Términos de servicio</a>
                <a href="#cookies">Política de cookies</a>
                <a href="#licencias">Licencias</a>
            </div>
        </div>
    </div>
    
    <div class="footer-newsletter">
        <div class="newsletter-content">
            <h3>📬 Recibe consejos semanales de aprendizaje</h3>
            <p>Suscríbete a nuestro boletín y obtén recursos exclusivos</p>
            <div class="newsletter-form">
                <input type="email" placeholder="tu@email.com" class="newsletter-input">
                <button class="newsletter-btn">Suscribirse</button>
            </div>
        </div>
    </div>
    
    <div class="footer-bottom">
        <div class="footer-bottom-content">
            <p>&copy; 2025 CECYWORLD. Todos los derechos reservados.</p>
            <div class="footer-badges">
                <span class="badge">✓ Certificado SSL</span>
                <span class="badge">⭐ 4.8/5 en reseñas</span>
                <span class="badge">👥 +10,000 estudiantes</span>
            </div>
        </div>
    </div>
</footer>

    <script src="index.js"></script>
</body>
</html>