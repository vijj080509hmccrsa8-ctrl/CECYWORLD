// ========== CÓDIGO LIMPIO Y FUNCIONAL ==========
document.addEventListener('DOMContentLoaded', function() {
    
    // ========== VARIABLES GLOBALES ==========
    let datosUsuario = null;
    let datosProgreso = null;
    
    // Variables para lecciones
    let currentQuestionIndex = 0;
    let correctAnswers = 0;
    let currentLanguage = '';
    let selectedAnswer = null;
    let totalQuestions = 10;
    let hintUsed = false;
    let lives = 3;
    
    let userStats = {
        streak: 7,
        totalXP: 1250,
        completedLessons: 0
    };
    
    // ========== SISTEMA DE VOZ ==========
    let speechSynthesis = window.speechSynthesis;
    let currentUtterance = null;
    
    const voiceLanguages = {
        'english': 'en-US',
        'french': 'fr-FR',
        'italian': 'it-IT',
        'portuguese': 'pt-BR',
        'german': 'de-DE',
        'japanese': 'ja-JP'
    };
    
    // ========== OBTENER SECCIONES ==========
    const inicioSection = document.querySelector('.welcome-section');
    const languageSection = document.querySelector('.language-selection');
    const leccionesSection = document.getElementById('lesson-container');
    const progresoSection = document.createElement('section');
    const perfilSection = document.createElement('section');
    
    // Configurar secciones vacías
    progresoSection.id = 'progreso';
    progresoSection.className = 'content-section';
    progresoSection.innerHTML = '<div class="section-container"><h1>⏳ Cargando progreso...</h1></div>';
    
    perfilSection.id = 'perfil';
    perfilSection.className = 'content-section';
    perfilSection.innerHTML = '<div class="section-container"><h1>⏳ Cargando perfil...</h1></div>';
    
    // Insertar secciones
    const main = document.querySelector('main');
    main.appendChild(progresoSection);
    main.appendChild(perfilSection);
    
    // Ocultar secciones excepto inicio
    languageSection.style.display = 'none';
    leccionesSection.style.display = 'none';
    progresoSection.style.display = 'none';
    perfilSection.style.display = 'none';
    
    // ========== BASE DE DATOS DE PREGUNTAS ====================
    const questionsDB = {
        english: [
            {
                question: "How do you say 'Hola' in English?",
                options: ["Hello", "Goodbye", "Thank you", "Please"],
                correct: 0,
                explanation: "'Hello' is the most common greeting in English."
            },
            {
                question: "What is 'Adiós' in English?",
                options: ["Hello", "Goodbye", "Thanks", "Sorry"],
                correct: 1,
                explanation: "'Goodbye' means 'adiós' in English."
            },
            {
                question: "Translate 'Gracias' to English:",
                options: ["Please", "Sorry", "Thank you", "Welcome"],
                correct: 2,
                explanation: "'Thank you' is 'gracias' in English."
            },
            {
                question: "How do you say 'Por favor' in English?",
                options: ["Thank you", "Sorry", "Welcome", "Please"],
                correct: 3,
                explanation: "'Please' means 'por favor' in English."
            },
            {
                question: "What does 'Good morning' mean?",
                options: ["Buenos días", "Buenas tardes", "Buenas noches", "Hola"],
                correct: 0,
                explanation: "'Good morning' means 'buenos días'."
            },
            {
                question: "Translate 'I love you':",
                options: ["Te odio", "Te quiero", "Te extraño", "Te necesito"],
                correct: 1,
                explanation: "'I love you' means 'te quiero' in Spanish."
            },
            {
                question: "What is 'Water' in Spanish?",
                options: ["Fuego", "Tierra", "Agua", "Aire"],
                correct: 2,
                explanation: "'Water' is 'agua' in Spanish."
            },
            {
                question: "How do you say 'Comida' in English?",
                options: ["Drink", "House", "Food", "Car"],
                correct: 2,
                explanation: "'Food' means 'comida' in English."
            },
            {
                question: "Translate 'Friend' to Spanish:",
                options: ["Enemigo", "Amigo", "Familia", "Vecino"],
                correct: 1,
                explanation: "'Friend' is 'amigo' in Spanish."
            },
            {
                question: "What does 'Beautiful' mean?",
                options: ["Feo", "Grande", "Hermoso", "Pequeño"],
                correct: 2,
                explanation: "'Beautiful' means 'hermoso' in Spanish."
            }
        ],
        french: [
            {
                question: "Comment dit-on 'Hola' en français?",
                options: ["Bonjour", "Au revoir", "Merci", "S'il vous plaît"],
                correct: 0,
                explanation: "'Bonjour' est 'hola' en français."
            },
            {
                question: "Qu'est-ce que 'Adiós' en français?",
                options: ["Bonjour", "Au revoir", "Merci", "Pardon"],
                correct: 1,
                explanation: "'Au revoir' signifie 'adiós'."
            },
            {
                question: "Traduire 'Gracias' en français:",
                options: ["S'il vous plaît", "Pardon", "Merci", "Bienvenue"],
                correct: 2,
                explanation: "'Merci' est 'gracias' en français."
            },
            {
                question: "Comment dit-on 'Por favor' en français?",
                options: ["Merci", "Pardon", "Bienvenue", "S'il vous plaît"],
                correct: 3,
                explanation: "'S'il vous plaît' signifie 'por favor'."
            },
            {
                question: "Que signifie 'Je t'aime'?",
                options: ["Te odio", "Te quiero", "Te extraño", "Te necesito"],
                correct: 1,
                explanation: "'Je t'aime' signifie 'te quiero'."
            },
            {
                question: "Traduire 'Eau' en espagnol:",
                options: ["Fuego", "Tierra", "Agua", "Aire"],
                correct: 2,
                explanation: "'Eau' est 'agua' en espagnol."
            },
            {
                question: "Comment dit-on 'Comida' en français?",
                options: ["Boisson", "Maison", "Nourriture", "Voiture"],
                correct: 2,
                explanation: "'Nourriture' signifie 'comida'."
            },
            {
                question: "Traduire 'Ami' en espagnol:",
                options: ["Enemigo", "Amigo", "Familia", "Vecino"],
                correct: 1,
                explanation: "'Ami' est 'amigo' en espagnol."
            },
            {
                question: "Que signifie 'Beau/Belle'?",
                options: ["Feo", "Grande", "Hermoso", "Pequeño"],
                correct: 2,
                explanation: "'Beau/Belle' signifie 'hermoso'."
            },
            {
                question: "Comment dit-on 'Buenas noches' en français?",
                options: ["Bonjour", "Bon après-midi", "Bonne nuit", "Au revoir"],
                correct: 2,
                explanation: "'Bonne nuit' est 'buenas noches'."
            }
        ],
        italian: [
            {
                question: "Come si dice 'Hola' in italiano?",
                options: ["Ciao", "Arrivederci", "Grazie", "Per favore"],
                correct: 0,
                explanation: "'Ciao' è sia 'hola' che 'adiós' in italiano."
            },
            {
                question: "Cosa significa 'Adiós' in italiano?",
                options: ["Ciao", "Arrivederci", "Grazie", "Scusa"],
                correct: 1,
                explanation: "'Arrivederci' significa 'adiós'."
            },
            {
                question: "Traduci 'Gracias' in italiano:",
                options: ["Per favore", "Scusa", "Grazie", "Prego"],
                correct: 2,
                explanation: "'Grazie' significa 'gracias'."
            },
            {
                question: "Come si dice 'Por favor' in italiano?",
                options: ["Grazie", "Scusa", "Prego", "Per favore"],
                correct: 3,
                explanation: "'Per favore' significa 'por favor'."
            },
            {
                question: "Cosa significa 'Ti amo'?",
                options: ["Te odio", "Te quiero", "Te extraño", "Te necesito"],
                correct: 1,
                explanation: "'Ti amo' significa 'te quiero'."
            },
            {
                question: "Traduci 'Acqua' in spagnolo:",
                options: ["Fuego", "Tierra", "Agua", "Aire"],
                correct: 2,
                explanation: "'Acqua' è 'agua' in spagnolo."
            },
            {
                question: "Come si dice 'Comida' in italiano?",
                options: ["Bevanda", "Casa", "Cibo", "Auto"],
                correct: 2,
                explanation: "'Cibo' significa 'comida'."
            },
            {
                question: "Traduci 'Amico' in spagnolo:",
                options: ["Enemigo", "Amigo", "Familia", "Vecino"],
                correct: 1,
                explanation: "'Amico' è 'amigo' in spagnolo."
            },
            {
                question: "Cosa significa 'Bello/Bella'?",
                options: ["Feo", "Grande", "Hermoso", "Pequeño"],
                correct: 2,
                explanation: "'Bello/Bella' significa 'hermoso'."
            },
            {
                question: "Come si dice 'Buona notte' in spagnolo?",
                options: ["Buenos días", "Buenas tardes", "Buenas noches", "Adiós"],
                correct: 2,
                explanation: "'Buona notte' è 'buenas noches'."
            }
        ],
        portuguese: [
            {
                question: "Como se diz 'Hola' em português?",
                options: ["Olá", "Tchau", "Obrigado", "Por favor"],
                correct: 0,
                explanation: "'Olá' é 'hola' em português."
            },
            {
                question: "O que significa 'Adiós' em português?",
                options: ["Olá", "Tchau", "Obrigado", "Desculpe"],
                correct: 1,
                explanation: "'Tchau' significa 'adiós'."
            },
            {
                question: "Traduza 'Gracias' para português:",
                options: ["Por favor", "Desculpe", "Obrigado", "De nada"],
                correct: 2,
                explanation: "'Obrigado' é 'gracias' em português."
            },
            {
                question: "Como se diz 'Por favor' em português?",
                options: ["Obrigado", "Desculpe", "De nada", "Por favor"],
                correct: 3,
                explanation: "'Por favor' significa lo mismo en portugués."
            },
            {
                question: "O que significa 'Eu te amo'?",
                options: ["Te odio", "Te quiero", "Te extraño", "Te necesito"],
                correct: 1,
                explanation: "'Eu te amo' significa 'te quiero'."
            },
            {
                question: "Traduza 'Água' para espanhol:",
                options: ["Fuego", "Tierra", "Agua", "Aire"],
                correct: 2,
                explanation: "'Água' é 'agua' em espanhol."
            },
            {
                question: "Como se diz 'Comida' em português?",
                options: ["Bebida", "Casa", "Comida", "Carro"],
                correct: 2,
                explanation: "'Comida' significa lo mismo en portugués."
            },
            {
                question: "Traduza 'Amigo' para espanhol:",
                options: ["Enemigo", "Amigo", "Familia", "Vecino"],
                correct: 1,
                explanation: "'Amigo' significa lo mismo en español."
            },
            {
                question: "O que significa 'Bonito/Bonita'?",
                options: ["Feo", "Grande", "Hermoso", "Pequeño"],
                correct: 2,
                explanation: "'Bonito/Bonita' significa 'hermoso'."
            },
            {
                question: "Como se diz 'Boa noite' em espanhol?",
                options: ["Buenos días", "Buenas tardes", "Buenas noches", "Adiós"],
                correct: 2,
                explanation: "'Boa noite' é 'buenas noches'."
            }
        ],
        german: [
            {
                question: "Wie sagt man 'Hola' auf Deutsch?",
                options: ["Hallo", "Auf Wiedersehen", "Danke", "Bitte"],
                correct: 0,
                explanation: "'Hallo' ist 'hola' auf Deutsch."
            },
            {
                question: "Was bedeutet 'Adiós' auf Deutsch?",
                options: ["Hallo", "Auf Wiedersehen", "Danke", "Entschuldigung"],
                correct: 1,
                explanation: "'Auf Wiedersehen' bedeutet 'adiós'."
            },
            {
                question: "Übersetze 'Gracias' ins Deutsche:",
                options: ["Bitte", "Entschuldigung", "Danke", "Gern geschehen"],
                correct: 2,
                explanation: "'Danke' ist 'gracias' auf Deutsch."
            },
            {
                question: "Wie sagt man 'Por favor' auf Deutsch?",
                options: ["Danke", "Entschuldigung", "Gern geschehen", "Bitte"],
                correct: 3,
                explanation: "'Bitte' bedeutet 'por favor'."
            },
            {
                question: "Was bedeutet 'Ich liebe dich'?",
                options: ["Te odio", "Te quiero", "Te extraño", "Te necesito"],
                correct: 1,
                explanation: "'Ich liebe dich' bedeutet 'te quiero'."
            },
            {
                question: "Übersetze 'Wasser' ins Spanische:",
                options: ["Fuego", "Tierra", "Agua", "Aire"],
                correct: 2,
                explanation: "'Wasser' ist 'agua' auf Spanisch."
            },
            {
                question: "Wie sagt man 'Comida' auf Deutsch?",
                options: ["Getränk", "Haus", "Essen", "Auto"],
                correct: 2,
                explanation: "'Essen' bedeutet 'comida'."
            },
            {
                question: "Übersetze 'Freund' ins Spanische:",
                options: ["Enemigo", "Amigo", "Familia", "Vecino"],
                correct: 1,
                explanation: "'Freund' ist 'amigo' auf Spanisch."
            },
            {
                question: "Was bedeutet 'Schön'?",
                options: ["Feo", "Grande", "Hermoso", "Pequeño"],
                correct: 2,
                explanation: "'Schön' bedeutet 'hermoso'."
            },
            {
                question: "Wie sagt man 'Gute Nacht' auf Spanisch?",
                options: ["Buenos días", "Buenas tardes", "Buenas noches", "Adiós"],
                correct: 2,
                explanation: "'Gute Nacht' ist 'buenas noches'."
            }
        ],
        japanese: [
            {
                question: "'Amigo' はスペイン語で何と言う？",
                questionHelp: "Pista: Es una palabra de afecto común",
                options: ["Enemigo", "Amigo", "Familia", "Vecino"],
                correct: 1,
                explanation: "'友達' (tomodachi) es 'amigo' en español."
            },
            {
                question: "¿Cómo se dice 'Hola' en japonés?",
                questionHelp: "Saludo común durante el día",
                options: ["こんにちは (Konnichiwa)", "さようなら (Sayonara)", "ありがとう (Arigatou)", "お願いします (Onegaishimasu)"],
                correct: 0,
                explanation: "'こんにちは' (Konnichiwa) es 'hola' en japonés."
            },
            {
                question: "¿Qué significa 'さようなら' (Sayonara)?",
                questionHelp: "Se usa al despedirse",
                options: ["Hola", "Adiós", "Gracias", "Perdón"],
                correct: 1,
                explanation: "'さようなら' (Sayonara) significa 'adiós'."
            },
            {
                question: "Traduce 'Gracias' al japonés:",
                questionHelp: "Expresión de agradecimiento",
                options: ["お願いします", "すみません", "ありがとう", "どういたしまして"],
                correct: 2,
                explanation: "'ありがとう' (Arigatou) es 'gracias' en japonés."
            },
            {
                question: "¿Cómo se dice 'Por favor' en japonés?",
                questionHelp: "Se usa al hacer una petición",
                options: ["ありがとう", "すみません", "どういたしまして", "お願いします"],
                correct: 3,
                explanation: "'お願いします' (Onegaishimasu) significa 'por favor'."
            },
            {
                question: "¿Qué significa '愛してる' (Aishiteru)?",
                questionHelp: "Expresión muy fuerte de sentimiento",
                options: ["Te odio", "Te quiero/amo", "Te extraño", "Te necesito"],
                correct: 1,
                explanation: "'愛してる' (Aishiteru) significa 'te amo' (muy formal)."
            },
            {
                question: "Traduce 'Agua' al japonés:",
                questionHelp: "Líquido vital transparente",
                options: ["火 (Fuego)", "土 (Tierra)", "水 (Agua)", "空気 (Aire)"],
                correct: 2,
                explanation: "'水' (Mizu) es 'agua' en japonés."
            },
            {
                question: "¿Cómo se dice 'Comida' en japonés?",
                questionHelp: "Lo que comes diariamente",
                options: ["飲み物", "家", "食べ物", "車"],
                correct: 2,
                explanation: "'食べ物' (Tabemono) significa 'comida'."
            },
            {
                question: "¿Qué significa '美しい' (Utsukushii)?",
                questionHelp: "Adjetivo positivo de apariencia",
                options: ["Feo", "Grande", "Hermoso/Bello", "Pequeño"],
                correct: 2,
                explanation: "'美しい' (Utsukushii) significa 'hermoso' o 'bello'."
            },
            {
                question: "Traduce 'Buenas noches' al japonés:",
                questionHelp: "Saludo antes de dormir",
                options: ["おはよう (Buenos días)", "こんにちは (Buenas tardes)", "おやすみなさい (Buenas noches)", "さようなら (Adiós)"],
                correct: 2,
                explanation: "'おやすみなさい' (Oyasuminasai) es 'buenas noches'."
            }
        ]
    };
    
    // ========== FUNCIONES DE AUDIO ==========
    function stopAllAudio() {
        if (speechSynthesis.speaking) {
            speechSynthesis.cancel();
        }
        
        const mainBtn = document.getElementById('audio-main-btn');
        if (mainBtn) mainBtn.classList.remove('playing');
        
        document.querySelectorAll('.option-audio-btn').forEach(btn => {
            btn.classList.remove('playing');
        });
    }
    
    function speakText(text, language, callback) {
        stopAllAudio();
        
        currentUtterance = new SpeechSynthesisUtterance(text);
        currentUtterance.lang = voiceLanguages[language] || 'en-US';
        currentUtterance.rate = 0.85;
        currentUtterance.pitch = 1;
        currentUtterance.volume = 1;
        
        currentUtterance.onend = function() {
            if (callback) callback();
        };
        
        currentUtterance.onerror = function(e) {
            console.error('Error de voz:', e);
            if (callback) callback();
        };
        
        speechSynthesis.speak(currentUtterance);
    }
    
    function playQuestionAudio() {
        const questionText = document.getElementById('question-text');
        const audioBtn = document.getElementById('audio-main-btn');
        
        if (!questionText || !currentLanguage) return;
        
        audioBtn.classList.add('playing');
        
        speakText(questionText.textContent, currentLanguage, function() {
            audioBtn.classList.remove('playing');
        });
    }
    
    function playOptionAudio(optionIndex) {
        const questions = questionsDB[currentLanguage];
        const question = questions[currentQuestionIndex];
        const optionText = question.options[optionIndex];
        
        const audioBtn = document.querySelector(`.option-audio-btn[data-audio="${optionIndex}"]`);
        if (audioBtn) {
            audioBtn.classList.add('playing');
        }
        
        speakText(optionText, currentLanguage, function() {
            if (audioBtn) {
                audioBtn.classList.remove('playing');
            }
        });
    }
    
    // ========== FUNCIÓN MOSTRAR PISTA ==========
    function showHint() {
        const questions = questionsDB[currentLanguage];
        const question = questions[currentQuestionIndex];
        
        const hintPanel = document.getElementById('hint-panel');
        const hintText = document.getElementById('hint-text');
        const hintBtn = document.getElementById('hint-btn');
        
        if (hintUsed) return;
        
        let hintMessage = question.explanation || 'Piensa en el contexto de la pregunta.';
        
        if (question.explanation) {
            hintMessage = question.explanation;
        } else {
            const correctOption = question.options[question.correct];
            hintMessage = `La respuesta comienza con "${correctOption.charAt(0)}"...`;
        }
        
        hintText.textContent = hintMessage;
        hintPanel.style.display = 'block';
        
        hintBtn.classList.add('used');
        hintBtn.disabled = true;
        hintUsed = true;
        
        hintBtn.style.animation = 'bounce 0.5s ease';
        setTimeout(() => {
            hintBtn.style.animation = '';
        }, 500);
    }
    
    // ========== SISTEMA DE VIDAS ==========
    function loseLife() {
        if (lives > 0) {
            lives--;
            const lifeElements = document.querySelectorAll('.life');
            if (lifeElements[lives]) {
                lifeElements[lives].classList.add('lost');
                lifeElements[lives].style.animation = 'shake 0.5s ease';
            }
            
            if (lives === 0) {
                setTimeout(() => {
                    mostrarNotificacion('😢 Te quedaste sin vidas. Intenta de nuevo.');
                    setTimeout(() => {
                        goBackToLanguageSelection();
                    }, 2000);
                }, 1000);
            }
        }
    }
    
    function resetLives() {
        lives = 3;
        const lifeElements = document.querySelectorAll('.life');
        lifeElements.forEach(life => {
            life.classList.remove('lost');
        });
    }
    
    // ========== FUNCIÓN DE NOTIFICACIÓN ==========
    function mostrarNotificacion(mensaje) {
        const notificacion = document.createElement('div');
        notificacion.textContent = mensaje;
        notificacion.style.cssText = `
            position: fixed; top: 100px; right: 20px;
            background: linear-gradient(135deg, #4a5a94 0%, #3f4b7e 100%);
            color: white; padding: 1rem 1.5rem; border-radius: 10px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
            z-index: 10000; animation: slideIn 0.3s ease; font-weight: 500;
        `;
        
        if (!document.getElementById('notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                @keyframes slideIn {
                    from { transform: translateX(400px); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOut {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(400px); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
        
        document.body.appendChild(notificacion);
        
        setTimeout(() => {
            notificacion.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notificacion.remove(), 300);
        }, 3000);
    }
    
    // ========== FUNCIONES DE CARGA ==========
    function cargarProgreso() {
        fetch('obtener_progreso.php')
            .then(response => response.json())
            .then(data => {
                if (data.error) {
                    console.error('Error:', data.error);
                    progresoSection.innerHTML = '<div class="section-container"><h1>❌ Error al cargar progreso</h1><p>' + data.error + '</p></div>';
                    return;
                }
                
                datosProgreso = data;
                
                progresoSection.innerHTML = `
                    <div class="section-container">
                        <h1>📊 Tu Progreso</h1>
                        <div class="progress-cards">
                            <div class="progress-card">
                                <div class="progress-icon">🔥</div>
                                <h3>Racha Actual</h3>
                                <p class="progress-number">${data.racha_dias || 0} días</p>
                                <p class="progress-description">¡Sigue así!</p>
                            </div>
                            <div class="progress-card">
                                <div class="progress-icon">⭐</div>
                                <h3>Total XP</h3>
                                <p class="progress-number">${Number(data.total_xp || 0).toLocaleString()} XP</p>
                                <p class="progress-description">Nivel intermedio</p>
                            </div>
                            <div class="progress-card">
                                <div class="progress-icon">📚</div>
                                <h3>Lecciones Completadas</h3>
                                <p class="progress-number">${data.lecciones_completadas || 0}</p>
                                <p class="progress-description">De 100 totales</p>
                            </div>
                            <div class="progress-card">
                                <div class="progress-icon">🎯</div>
                                <h3>Precisión</h3>
                                <p class="progress-number">${data.precision_porcentaje || 0}%</p>
                                <p class="progress-description">¡Excelente!</p>
                            </div>
                        </div>
                        <div class="chart-container">
                            <h2>Actividad Semanal</h2>
                            <div class="weekly-chart" id="weekly-chart">
                                <p>Cargando actividad...</p>
                            </div>
                        </div>
                    </div>
                `;
                
                const streakElement = document.getElementById('streak-count');
                const xpElement = document.getElementById('xp-count');
                if (streakElement) streakElement.textContent = data.racha_dias || 0;
                if (xpElement) xpElement.textContent = Number(data.total_xp || 0).toLocaleString();
                
                cargarActividadSemanal();
            })
            .catch(error => {
                console.error('Error al cargar progreso:', error);
                progresoSection.innerHTML = '<div class="section-container"><h1>❌ Error de conexión</h1></div>';
            });
    }
    
    function cargarActividadSemanal() {
        fetch('obtener_actividad_semanal.php')
            .then(response => response.json())
            .then(data => {
                const chartContainer = document.getElementById('weekly-chart');
                if (!chartContainer) return;
                
                const dias = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
                chartContainer.innerHTML = '';
                
                dias.forEach((dia, index) => {
                    const actividad = data[index] || { actividad_porcentaje: 0 };
                    const bar = document.createElement('div');
                    bar.className = 'chart-bar';
                    bar.style.height = `${actividad.actividad_porcentaje}%`;
                    bar.innerHTML = `<span>${dia}</span>`;
                    chartContainer.appendChild(bar);
                });
            })
            .catch(error => console.error('Error al cargar actividad:', error));
    }
    
    function cargarPerfil() {
        fetch('obtener_perfil.php')
            .then(response => response.json())
            .then(data => {
                if (data.error) {
                    console.error('Error:', data.error);
                    perfilSection.innerHTML = '<div class="section-container"><h1>❌ Error al cargar perfil</h1><p>' + data.error + '</p></div>';
                    return;
                }
                
                datosUsuario = data;
                
                let idiomasHTML = '';
                if (data.idiomas && data.idiomas.length > 0) {
                    data.idiomas.forEach(idioma => {
                        const bandera = obtenerBandera(idioma.idioma);
                        idiomasHTML += `
                            <div class="learning-card">
                                <span class="learning-flag">${bandera}</span>
                                <div class="learning-info">
                                    <h3>${idioma.idioma}</h3>
                                    <div class="learning-progress-bar">
                                        <div class="learning-progress-fill" style="width: ${idioma.porcentaje_completado}%"></div>
                                    </div>
                                    <p>${idioma.porcentaje_completado}% completado</p>
                                </div>
                            </div>
                        `;
                    });
                } else {
                    idiomasHTML = '<p>Aún no has seleccionado idiomas para aprender.</p>';
                }
                
                perfilSection.innerHTML = `
                    <div class="section-container">
                        <h1>👤 Mi Perfil</h1>
                        <div class="profile-card">
                            <div class="profile-avatar">
                                <span class="avatar-emoji">😊</span>
                            </div>
                            <h2>${data.usuario.usuario}</h2>
                            <p class="profile-email">Rol: ${data.usuario.rol || 'Usuario'}</p>
                            <div class="profile-stats">
                                <div class="profile-stat-item">
                                    <strong>Usuario ID</strong>
                                    <p>#${data.usuario.id}</p>
                                </div>
                                <div class="profile-stat-item">
                                    <strong>Idiomas aprendiendo</strong>
                                    <p>${data.idiomas.length} idiomas</p>
                                </div>
                                <div class="profile-stat-item">
                                    <strong>Nivel general</strong>
                                    <p>Intermedio</p>
                                </div>
                            </div>
                        </div>
                        <div class="languages-learning">
                            <h2>Idiomas que estás aprendiendo</h2>
                            <div class="learning-grid">
                                ${idiomasHTML}
                            </div>
                        </div>
                    </div>
                `;
            })
            .catch(error => {
                console.error('Error al cargar perfil:', error);
                perfilSection.innerHTML = '<div class="section-container"><h1>❌ Error de conexión</h1></div>';
            });
    }
    
    function obtenerBandera(idioma) {
        const banderas = {
            'Inglés': '🇺🇸', 'Francés': '🇫🇷', 'Italiano': '🇮🇹',
            'Portugués': '🇧🇷', 'Alemán': '🇩🇪', 'Japonés': '🇯🇵'
        };
        return banderas[idioma] || '🌍';
    }
    
    // ========== NAVEGACIÓN ==========
    const navLinks = document.querySelectorAll('.nav-link');
    
    function mostrarSeccion(seccion) {
        inicioSection.style.display = 'none';
        languageSection.style.display = 'none';
        leccionesSection.style.display = 'none';
        progresoSection.style.display = 'none';
        perfilSection.style.display = 'none';
        
        const resultContainer = document.getElementById('result-container');
        if (resultContainer) resultContainer.style.display = 'none';
        
        switch(seccion) {
            case 'inicio':
                inicioSection.style.display = 'block';
                break;
            case 'lecciones':
                languageSection.style.display = 'block';
                break;
            case 'progreso':
                progresoSection.style.display = 'block';
                if (!datosProgreso) cargarProgreso();
                break;
            case 'perfil':
                perfilSection.style.display = 'block';
                if (!datosUsuario) cargarPerfil();
                break;
        }
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            const target = this.getAttribute('href').replace('#', '');
            mostrarSeccion(target);
        });
    });
    
    // ========== FUNCIONES DE LECCIÓN ==========
    function startLesson(language) {
        currentLanguage = language;
        currentQuestionIndex = 0;
        correctAnswers = 0;
        selectedAnswer = null;
        hintUsed = false;
        
        resetLives();
        
        const currentQuestions = questionsDB[currentLanguage];
        if (!currentQuestions || currentQuestions.length === 0) {
            mostrarNotificacion('❌ No hay preguntas disponibles para este idioma');
            return;
        }
        
        totalQuestions = Math.min(10, currentQuestions.length);
        shuffleArray(currentQuestions);
        
        // Ocultar footer durante la lección
        const footer = document.querySelector('footer');
        if (footer) footer.style.display = 'none';
        
        languageSection.style.opacity = '0';
        
        setTimeout(() => {
            languageSection.style.display = 'none';
            leccionesSection.style.display = 'block';
            leccionesSection.style.opacity = '0';
            
            setTimeout(() => {
                leccionesSection.style.opacity = '1';
                loadQuestion();
            }, 100);
        }, 300);
    }
    
    function loadQuestion() {
        const questions = questionsDB[currentLanguage];
        if (!questions || currentQuestionIndex >= questions.length || currentQuestionIndex >= totalQuestions) {
            showResults();
            return;
        }
        
        const question = questions[currentQuestionIndex];
        
        stopAllAudio();
        
        const questionContainer = document.querySelector('.question-container');
        questionContainer.style.opacity = '0';
        questionContainer.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            document.getElementById('question-text').textContent = question.question;
            
            // Agregar pista visual si existe
            if (question.questionHelp) {
                document.getElementById('question-text').innerHTML = `
                    ${question.question}
                    <div style="font-size: 0.9rem; color: #666; margin-top: 0.5rem; font-style: italic;">
                        💡 ${question.questionHelp}
                    </div>
                `;
            }
            
            document.getElementById('question-counter').textContent = `${currentQuestionIndex + 1}/${totalQuestions}`;
            
            const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;
            document.getElementById('progress-bar').style.width = `${progress}%`;
            
            const optionsContainer = document.getElementById('options-container');
            optionsContainer.innerHTML = '';
            
            question.options.forEach((option, index) => {
                const letter = String.fromCharCode(65 + index);
                const button = document.createElement('button');
                button.className = 'option-btn';
                button.setAttribute('data-option', index);
                button.innerHTML = `
                    <span class="option-number">${letter}</span>
                    <span class="option-text">${option}</span>
                    <button class="option-audio-btn" data-audio="${index}">
                        <span>🔊</span>
                    </button>
                `;
                button.disabled = false;
                optionsContainer.appendChild(button);
            });
            
            document.getElementById('next-btn').style.display = 'none';
            document.getElementById('answer-feedback').style.display = 'none';
            document.getElementById('hint-panel').style.display = 'none';
            
            const hintBtn = document.getElementById('hint-btn');
            if (hintBtn) {
                hintBtn.classList.remove('used');
                hintBtn.disabled = false;
            }
            
            selectedAnswer = null;
            hintUsed = false;
            
            questionContainer.style.opacity = '1';
            questionContainer.style.transform = 'translateY(0)';
            
            setTimeout(() => {
                playQuestionAudio();
            }, 800);
            
        }, 200);
    }
    
    function checkAnswer(selectedOption) {
        if (selectedAnswer !== null) return;
        
        const questions = questionsDB[currentLanguage];
        const question = questions[currentQuestionIndex];
        
        selectedAnswer = selectedOption;
        
        const optionButtons = document.querySelectorAll('.option-btn');
        const feedbackContainer = document.getElementById('answer-feedback');
        const feedbackIcon = feedbackContainer.querySelector('.feedback-icon');
        const feedbackTitle = document.getElementById('feedback-title');
        const feedbackExplanation = document.getElementById('feedback-explanation');
        
        // NO HACER SCROLL - Mantener posición
        const currentScrollY = window.scrollY;
        
        optionButtons.forEach((button, index) => {
            button.disabled = true;
            button.style.pointerEvents = 'none';
            
            if (index === question.correct) {
                setTimeout(() => {
                    button.classList.add('correct');
                }, 200);
            } 
            else if (index === selectedOption && index !== question.correct) {
                setTimeout(() => {
                    button.classList.add('incorrect');
                }, 200);
            } 
            else {
                button.style.opacity = '0.5';
            }
        });
        
        setTimeout(() => {
            feedbackContainer.style.display = 'block';
            
            if (selectedOption === question.correct) {
                correctAnswers++;
                feedbackContainer.classList.remove('incorrect');
                feedbackContainer.classList.add('correct');
                feedbackIcon.textContent = '✓';
                feedbackTitle.textContent = '¡Excelente!';
                feedbackExplanation.textContent = question.explanation || '¡Respuesta correcta!';
                
                mostrarNotificacion('✅ ¡Correcto! +10 XP');
                
            } else {
                feedbackContainer.classList.remove('correct');
                feedbackContainer.classList.add('incorrect');
                feedbackIcon.textContent = '✗';
                feedbackTitle.textContent = 'Incorrecto';
                feedbackExplanation.textContent = question.explanation || `La respuesta correcta es: ${question.options[question.correct]}`;
                
                loseLife();
                mostrarNotificacion('❌ Respuesta incorrecta');
            }
            
            document.getElementById('next-btn').style.display = 'inline-block';
            
            // RESTAURAR scroll position
            window.scrollTo(0, currentScrollY);
            
        }, 600);
    }
    
    function nextQuestion() {
        currentQuestionIndex++;
        
        if (currentQuestionIndex < totalQuestions && currentQuestionIndex < questionsDB[currentLanguage].length) {
            loadQuestion();
        } else {
            showResults();
        }
    }
    
    function showResults() {
        const lessonContainer = document.getElementById('lesson-container');
        const resultContainer = document.getElementById('result-container');
        
        stopAllAudio();
        
        lessonContainer.style.opacity = '0';
        
        setTimeout(() => {
            lessonContainer.style.display = 'none';
            resultContainer.style.display = 'block';
            resultContainer.style.opacity = '0';
            
            const accuracy = Math.round((correctAnswers / totalQuestions) * 100);
            const xpEarned = correctAnswers * 10;
            
            // FORZAR actualización de las estadísticas
            const correctAnswersEl = document.getElementById('correct-answers');
            const xpEarnedEl = document.getElementById('xp-earned');
            const accuracyEl = document.getElementById('accuracy');
            
            if (correctAnswersEl) correctAnswersEl.textContent = correctAnswers;
            if (xpEarnedEl) xpEarnedEl.textContent = xpEarned;
            if (accuracyEl) accuracyEl.textContent = accuracy + '%';
            
            // Log para debug
            console.log('Resultados:', {
                correctas: correctAnswers,
                xp: xpEarned,
                precision: accuracy + '%'
            });
            
            setTimeout(() => {
                resultContainer.style.opacity = '1';
            }, 100);
        }, 300);
        
        const xpElement = document.getElementById('xp-count');
        if (xpElement) {
            const currentXP = parseInt(xpElement.textContent.replace(/,/g, '')) || 0;
            xpElement.textContent = (currentXP + xpEarned).toLocaleString();
        }
        
        userStats.totalXP += xpEarned;
        userStats.completedLessons++;
        
        if (accuracy >= 80) {
            const streakElement = document.getElementById('streak-count');
            if (streakElement) {
                const currentStreak = parseInt(streakElement.textContent) || 0;
                streakElement.textContent = currentStreak + 1;
                userStats.streak = currentStreak + 1;
            }
        }
    }
    
    function goBackToLanguageSelection() {
        const lessonContainer = document.getElementById('lesson-container');
        const resultContainer = document.getElementById('result-container');
        const languageSelection = document.querySelector('.language-selection');
        
        stopAllAudio();
        
        lessonContainer.style.opacity = '0';
        resultContainer.style.opacity = '0';
        
        setTimeout(() => {
            lessonContainer.style.display = 'none';
            resultContainer.style.display = 'none';
            
            languageSelection.style.display = 'block';
            languageSelection.style.opacity = '0';
            
            setTimeout(() => {
                languageSelection.style.opacity = '1';
            }, 100);
        }, 300);
        
        document.querySelectorAll('.language-card').forEach(card => {
            card.classList.remove('selected');
            card.style.transform = 'translateY(0) scale(1)';
        });
        
        currentLanguage = '';
        currentQuestionIndex = 0;
        correctAnswers = 0;
        selectedAnswer = null;
    }
    
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }
    
    // ========== EVENT LISTENERS ==========
    
    // Stats click
    const streakEl = document.querySelector('.streak');
    const xpEl = document.querySelector('.xp');
    
    if (streakEl) {
        streakEl.addEventListener('click', function() {
            this.style.transform = 'scale(1.1)';
            setTimeout(() => this.style.transform = 'scale(1)', 200);
            const dias = document.getElementById('streak-count').textContent;
            mostrarNotificacion(`🔥 ¡Racha de ${dias} días!`);
        });
    }
    
    if (xpEl) {
        xpEl.addEventListener('click', function() {
            this.style.transform = 'scale(1.1)';
            setTimeout(() => this.style.transform = 'scale(1)', 200);
            const xp = document.getElementById('xp-count').textContent;
            mostrarNotificacion(`⭐ ¡Tienes ${xp} XP!`);
        });
    }
    
    // Language cards
    const languageCards = document.querySelectorAll('.language-card');
    languageCards.forEach(card => {
        card.addEventListener('click', function() {
            const languageName = this.querySelector('.language-name').textContent;
            const language = this.getAttribute('data-language');
            this.style.transform = 'scale(0.95)';
            setTimeout(() => this.style.transform = 'scale(1)', 150);
            mostrarNotificacion(`🎯 Iniciando curso de ${languageName}...`);
            
            setTimeout(() => {
                startLesson(language);
            }, 500);
        });
    });
    
    // Logo
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('click', function() {
            navLinks.forEach(l => l.classList.remove('active'));
            document.querySelector('.nav-link[href="#inicio"]').classList.add('active');
            mostrarSeccion('inicio');
        });
    }
    
    // Botones empezar
    const btnEmpezar = document.getElementById('btn-empezar');
    if (btnEmpezar) {
        btnEmpezar.addEventListener('click', function() {
            navLinks.forEach(l => l.classList.remove('active'));
            document.querySelector('.nav-link[href="#lecciones"]').classList.add('active');
            mostrarSeccion('lecciones');
            mostrarNotificacion('🚀 ¡Vamos a aprender!');
        });
    }
    
    const btnEmpezar2 = document.getElementById('btn-empezar-2');
    if (btnEmpezar2) {
        btnEmpezar2.addEventListener('click', function() {
            navLinks.forEach(l => l.classList.remove('active'));
            document.querySelector('.nav-link[href="#lecciones"]').classList.add('active');
            mostrarSeccion('lecciones');
            mostrarNotificacion('🚀 ¡Vamos a aprender!');
        });
    }
    
    // Back button
    const backBtn = document.getElementById('back-btn');
    if (backBtn) {
        backBtn.addEventListener('click', function(e) {
            e.preventDefault();
            goBackToLanguageSelection();
        });
    }
    
    // Options container (delegación) - ARREGLADO
    const optionsContainer = document.getElementById('options-container');
    if (optionsContainer) {
        optionsContainer.addEventListener('click', function(e) {
            // Buscar el botón padre si se clickea el texto o número
            const optionBtn = e.target.closest('.option-btn');
            
            if (optionBtn && !optionBtn.disabled) {
                const selectedOption = parseInt(optionBtn.getAttribute('data-option'));
                checkAnswer(selectedOption);
            }
        });
    }
    
    // Next button
    const nextBtn = document.getElementById('next-btn');
    if (nextBtn) {
        nextBtn.addEventListener('click', function(e) {
            e.preventDefault();
            nextQuestion();
        });
    }
    
    // Continue button
    const continueBtn = document.getElementById('continue-btn');
    if (continueBtn) {
        continueBtn.addEventListener('click', function(e) {
            e.preventDefault();
            goBackToLanguageSelection();
        });
    }
    
    // Audio main button
    document.addEventListener('click', function(e) {
        if (e.target.id === 'audio-main-btn' || e.target.closest('#audio-main-btn')) {
            e.stopPropagation();
            playQuestionAudio();
        }
    });
    
    // Audio option buttons
    document.addEventListener('click', function(e) {
        const audioBtn = e.target.closest('.option-audio-btn');
        if (audioBtn) {
            e.stopPropagation();
            const optionIndex = parseInt(audioBtn.getAttribute('data-audio'));
            playOptionAudio(optionIndex);
        }
    });
    
    // Hint button
    document.addEventListener('click', function(e) {
        if (e.target.id === 'hint-btn' || e.target.closest('#hint-btn')) {
            e.stopPropagation();
            showHint();
        }
    });
    
    // Newsletter
    const newsletterForm = document.querySelector('.newsletter-form');
    const newsletterInput = document.querySelector('.newsletter-input');
    const newsletterBtn = document.querySelector('.newsletter-btn');
    
    if (newsletterBtn && newsletterInput) {
        newsletterBtn.addEventListener('click', function() {
            const email = newsletterInput.value.trim();
            
            if (!email) {
                mostrarNotificacion('❌ Por favor ingresa tu email');
                newsletterInput.focus();
                return;
            }
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                mostrarNotificacion('❌ Email inválido');
                newsletterInput.focus();
                return;
            }
            
            newsletterBtn.textContent = 'Enviando...';
            newsletterBtn.disabled = true;
            
            setTimeout(() => {
                mostrarNotificacion('✅ ¡Suscripción exitosa! Revisa tu email');
                newsletterInput.value = '';
                newsletterBtn.textContent = 'Suscribirse';
                newsletterBtn.disabled = false;
            }, 1500);
        });
        
        newsletterInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                newsletterBtn.click();
            }
        });
    }
    
    // Footer language links
    const footerLangLinks = document.querySelectorAll('.footer-column a[data-lang]');
    footerLangLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const lang = this.getAttribute('data-lang');
            const langName = this.textContent.trim();
            
            mostrarNotificacion(`🌍 Iniciando ${langName}...`);
            
            setTimeout(() => {
                navLinks.forEach(l => l.classList.remove('active'));
                document.querySelector('.nav-link[href="#lecciones"]').classList.add('active');
                mostrarSeccion('lecciones');
                
                setTimeout(() => {
                    startLesson(lang);
                }, 500);
            }, 800);
        });
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        const lessonContainer = document.getElementById('lesson-container');
        if (lessonContainer.style.display === 'none') return;
        
        if (e.code === 'Space' && e.target.tagName !== 'BUTTON') {
            e.preventDefault();
            playQuestionAudio();
        }
        
        if (e.key === 'h' || e.key === 'H') {
            e.preventDefault();
            showHint();
        }
        
        if (e.code === 'Enter') {
            const nextBtn = document.getElementById('next-btn');
            if (nextBtn && nextBtn.style.display !== 'none') {
                nextBtn.click();
            }
        }
        
        if (['1', '2', '3', '4'].includes(e.key) && selectedAnswer === null) {
            const optionIndex = parseInt(e.key) - 1;
            const optionBtn = document.querySelector(`.option-btn[data-option="${optionIndex}"]`);
            if (optionBtn && !optionBtn.disabled) {
                checkAnswer(optionIndex);
            }
        }
    });
    
    console.log('✅ JavaScript cargado correctamente');
    console.log('🔊 Sistema de audio activado');
    console.log('⌨️ Atajos: Espacio=Audio, H=Pista, Enter=Continuar, 1-4=Responder');
    
});

// ========== MENÚ HAMBURGUESA MEJORADO ==========
document.addEventListener('DOMContentLoaded', function() {
    // Crear botón hamburguesa si no existe
    const nav = document.querySelector('nav');
    
    // Verificar si ya existe el botón
    if (!document.querySelector('.hamburger')) {
        const hamburger = document.createElement('button');
        hamburger.className = 'hamburger';
        hamburger.setAttribute('aria-label', 'Menú de navegación');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.innerHTML = '<span></span><span></span><span></span>';
        
        // Insertar el botón después del logo
        const logo = document.querySelector('.logo');
        if (logo && logo.parentNode) {
            logo.parentNode.insertBefore(hamburger, logo.nextSibling);
        }
    }
    
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const body = document.body;
    
    if (!hamburger || !navLinks) {
        console.log('No se encontró el menú hamburguesa o los enlaces de navegación');
        return;
    }
    
    // Toggle del menú
    hamburger.addEventListener('click', function(e) {
        e.stopPropagation();
        
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
        body.classList.toggle('menu-open');
        
        // Actualizar aria-expanded
        const isExpanded = hamburger.classList.contains('active');
        hamburger.setAttribute('aria-expanded', isExpanded);
        
        console.log('Menú hamburguesa:', isExpanded ? 'ABIERTO' : 'CERRADO');
    });
    
    // Cerrar menú al hacer click en un enlace
    const allNavLinks = document.querySelectorAll('.nav-link');
    allNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
                body.classList.remove('menu-open');
                hamburger.setAttribute('aria-expanded', 'false');
            }
        });
    });
    
    // Cerrar menú al hacer click fuera (en el overlay)
    document.addEventListener('click', function(event) {
        if (window.innerWidth <= 768 && navLinks.classList.contains('active')) {
            const isClickInsideNav = nav.contains(event.target);
            const isClickOnHamburger = hamburger.contains(event.target);
            
            // Cerrar solo si el click es fuera del nav y no es en el hamburger
            if (!isClickInsideNav && !isClickOnHamburger) {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
                body.classList.remove('menu-open');
                hamburger.setAttribute('aria-expanded', 'false');
            }
        }
    });
    
    // Ajustar menú al cambiar tamaño de ventana
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            if (window.innerWidth > 768) {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
                body.classList.remove('menu-open');
                hamburger.setAttribute('aria-expanded', 'false');
            }
        }, 250);
    });
    
    // Tecla ESC para cerrar menú
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && navLinks.classList.contains('active')) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            body.classList.remove('menu-open');
            hamburger.setAttribute('aria-expanded', 'false');
        }
    });
    
    console.log('✅ Menú hamburguesa inicializado correctamente');
});