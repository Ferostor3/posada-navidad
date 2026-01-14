// Variables globales
let audio;
let isMusicPlaying = false;
let currentVolume = 0.5;

// Inicializar cuando el DOM esté cargado
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

// Función principal de inicialización
function initApp() {
    createSnowflakes();
    initCountdown();
    initMusicPlayer();
    initEventListeners();
    updateCountdown(); // Llamada inicial para evitar retraso
    
    // Iniciar música automáticamente al cargar la invitación
    setTimeout(() => {
        if (!isMusicPlaying) {
            playMusic();
        }
    }, 1000);
}

// Crear efecto de nieve
function createSnowflakes() {
    const snowflakesContainer = document.getElementById('snowflakes');
    const snowflakeCount = 80;
    
    for (let i = 0; i < snowflakeCount; i++) {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        
        // Tamaño aleatorio
        const size = Math.random() * 12 + 5;
        snowflake.style.width = `${size}px`;
        snowflake.style.height = `${size}px`;
        
        // Posición inicial aleatoria
        snowflake.style.left = `${Math.random() * 100}%`;
        snowflake.style.top = `-${size}px`;
        
        // Opacidad aleatoria
        snowflake.style.opacity = Math.random() * 0.8 + 0.2;
        
        // Color aleatorio (algunos copos dorados)
        if (Math.random() > 0.8) {
            snowflake.style.backgroundColor = '#FFD700';
        }
        
        // Duración de la animación aleatoria
        const duration = Math.random() * 10 + 10;
        snowflake.style.animation = `fall ${duration}s linear infinite`;
        
        // Retraso aleatorio
        snowflake.style.animationDelay = `${Math.random() * 5}s`;
        
        snowflakesContainer.appendChild(snowflake);
    }
}

// Inicializar cuenta regresiva
function initCountdown() {
    // Actualizar cada segundo
    setInterval(updateCountdown, 1000);
}

// Actualizar cuenta regresiva - FECHA ACTUALIZADA: 20 de diciembre de 2025
function updateCountdown() {
    const eventDate = new Date('December 20, 2025 19:00:00').getTime();
    const now = new Date().getTime();
    const timeLeft = eventDate - now;
    
    // Si el evento ya pasó
    if (timeLeft < 0) {
        document.getElementById('countdown').innerHTML = `
            <div class="countdown-item" style="min-width: 100%;">
                <div class="countdown-number">¡La posada está en marcha!</div>
                <div class="countdown-label">¡Ven a disfrutar!</div>
            </div>
        `;
        return;
    }
    
    // Calcular días, horas, minutos y segundos
    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
    
    // Actualizar elementos del DOM
    document.getElementById('days').innerHTML = days.toString().padStart(2, '0');
    document.getElementById('hours').innerHTML = hours.toString().padStart(2, '0');
    document.getElementById('minutes').innerHTML = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').innerHTML = seconds.toString().padStart(2, '0');
}

// Inicializar reproductor de música
function initMusicPlayer() {
    // Crear elemento de audio
    audio = document.getElementById('background-music');
    audio.volume = currentVolume;
    
    // Configurar botón de control
    const musicToggleBtn = document.getElementById('musicToggleBtn');
    const musicStatusText = document.getElementById('musicStatusText');
    
    // Event listener para botón de música
    musicToggleBtn.addEventListener('click', toggleMusic);
    
    // Actualizar estado de la música
    updateMusicStatus();
}

// Alternar música (activar/desactivar)
function toggleMusic() {
    if (isMusicPlaying) {
        pauseMusic();
    } else {
        playMusic();
    }
}

// Reproducir música
function playMusic() {
    if (audio) {
        const playPromise = audio.play();
        
        if (playPromise !== undefined) {
            playPromise.then(_ => {
                isMusicPlaying = true;
                updateMusicStatus();
                
                // Efecto visual
                const musicToggleBtn = document.getElementById('musicToggleBtn');
                musicToggleBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
                setTimeout(() => {
                    musicToggleBtn.innerHTML = '<i class="fas fa-music"></i>';
                }, 1000);
            }).catch(error => {
                console.log("Error al reproducir música:", error);
                // Si hay error, mostrar mensaje
                document.getElementById('musicStatusText').innerHTML = 'Error';
                document.getElementById('musicStatusText').style.cursor = 'pointer';
                document.getElementById('musicStatusText').addEventListener('click', playMusic);
            });
        }
    }
}

// Pausar música
function pauseMusic() {
    if (audio && isMusicPlaying) {
        audio.pause();
        isMusicPlaying = false;
        updateMusicStatus();
        
        // Efecto visual
        const musicToggleBtn = document.getElementById('musicToggleBtn');
        musicToggleBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
        setTimeout(() => {
            musicToggleBtn.innerHTML = '<i class="fas fa-music"></i>';
        }, 1000);
    }
}

// Actualizar estado de la música
function updateMusicStatus() {
    const musicStatusText = document.getElementById('musicStatusText');
    
    if (isMusicPlaying) {
        musicStatusText.innerHTML = 'Activada';
        musicStatusText.style.color = '#25D366';
    } else {
        musicStatusText.innerHTML = 'Desactivada';
        musicStatusText.style.color = '#FF6B6B';
    }
}

// Inicializar event listeners adicionales
function initEventListeners() {
    // Botón de confirmación de WhatsApp
    const whatsappBtn = document.getElementById('whatsapp-confirm-btn');
    
    // ENLACES DE WHATSAPP - CON TUS DATOS REALES
    // Enlace del grupo principal (directo)
    const whatsappGroupLink = "https://chat.whatsapp.com/BT3x61fUZ8xInse89UepTe";
    
    // Número del anfitrión con código de país
    const whatsappNumber = "5521997737";
    
    // Mensaje predefinido para el anfitrión
    const confirmationMessage = encodeURIComponent("Confirmo asistencia a la posada navideña 🎄");
    
    whatsappBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Mostrar modal para seleccionar el grupo de WhatsApp
        showWhatsAppModal(whatsappGroupLink, whatsappNumber, confirmationMessage);
    });
    
    // Efecto de confeti al hacer clic en el título
    const title = document.querySelector('h1');
    title.addEventListener('click', createChristmasConfetti);
    
    // Efecto de brillo en los elementos de detalles
    const detailItems = document.querySelectorAll('.detail-item');
    detailItems.forEach(item => {
        item.addEventListener('mouseover', function() {
            this.style.boxShadow = '0 0 10px #FFD700';
        });
        
        item.addEventListener('mouseout', function() {
            this.style.boxShadow = 'none';
        });
    });
    
    // Crear efecto de luces parpadeantes en el encabezado
    createTwinklingLights();
}

// Mostrar modal de selección de WhatsApp (solo grupo principal y mensaje directo)
function showWhatsAppModal(groupLink, phoneNumber, message) {
    // Crear modal
    const modalHTML = `
        <div class="modal-overlay" id="whatsappModal">
            <div class="modal-content">
                <h3 class="modal-title">Confirmar Asistencia</h3>
                <p class="modal-instruction">Selecciona cómo quieres confirmar tu asistencia:</p>
                
                <div class="whatsapp-options">
                    <a href="${groupLink}" class="whatsapp-option" target="_blank" id="groupOption">
                        <div class="option-icon">
                            <i class="fab fa-whatsapp"></i>
                        </div>
                        <div class="option-text">
                            <div class="option-title">Grupo Principal</div>
                            <div class="option-description">Mirar al grupo principal de la posada</div>
                        </div>
                    </a>
                    
                    <a href="https://wa.me/${phoneNumber}?text=${message}" class="whatsapp-option" target="_blank" id="directOption">
                        <div class="option-icon">
                            <i class="fas fa-user"></i>
                        </div>
                        <div class="option-text">
                            <div class="option-title">Mensaje al Anfitrión</div>
                            <div class="option-description">Envía confirmación directamente al anfitrión</div>
                        </div>
                    </a>
                </div>
                
                <div class="modal-buttons">
                    <button class="modal-btn modal-btn-secondary" id="closeModalBtn">
                        <i class="fas fa-times"></i> Cancelar
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // Añadir modal al cuerpo
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Mostrar modal
    const modal = document.getElementById('whatsappModal');
    modal.style.display = 'flex';
    
    // Event listener para cerrar modal
    document.getElementById('closeModalBtn').addEventListener('click', function() {
        document.body.removeChild(modal);
    });
    
    // Cerrar modal al hacer clic fuera
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
    
    // Event listeners para las opciones (solo para tracking, ya que los enlaces ya están configurados)
    const groupOption = document.getElementById('groupOption');
    const directOption = document.getElementById('directOption');
    
    groupOption.addEventListener('click', function() {
        // Redirigir a WhatsApp (ya está configurado en el href)
        // Cerrar modal después de un breve retraso
        setTimeout(() => {
            if (document.body.contains(modal)) {
                document.body.removeChild(modal);
            }
        }, 300);
    });
    
    directOption.addEventListener('click', function() {
        // Redirigir a WhatsApp (ya está configurado en el href)
        // Cerrar modal después de un breve retraso
        setTimeout(() => {
            if (document.body.contains(modal)) {
                document.body.removeChild(modal);
            }
        }, 300);
    });
}

// Crear efecto de confeti navideño
function createChristmasConfetti() {
    const colors = ['#FFD700', '#b22222', '#0b2c14', '#FFFFFF', '#FF8C00'];
    const symbols = ['❄️', '🎄', '🎅', '🎁', '🌟', '🔔', '🦌'];
    
    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement('div');
        
        // Decidir si es un emoji o un círculo de color
        if (Math.random() > 0.5) {
            // Emoji
            confetti.textContent = symbols[Math.floor(Math.random() * symbols.length)];
            confetti.style.fontSize = `${Math.random() * 20 + 15}px`;
            confetti.style.color = colors[Math.floor(Math.random() * colors.length)];
        } else {
            // Círculo de color
            confetti.style.width = '15px';
            confetti.style.height = '15px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = '50%';
        }
        
        confetti.style.position = 'fixed';
        confetti.style.left = `${Math.random() * 100}%`;
        confetti.style.top = '0';
        confetti.style.zIndex = '9999';
        confetti.style.pointerEvents = 'none';
        confetti.style.userSelect = 'none';
        document.body.appendChild(confetti);
        
        // Animación
        const animation = confetti.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(${window.innerHeight}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }
        ], {
            duration: 2000 + Math.random() * 2000,
            easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
        });
        
        // Eliminar elemento después de la animación
        animation.onfinish = () => confetti.remove();
    }
}

// Crear luces parpadeantes
function createTwinklingLights() {
    const header = document.querySelector('.christmas-header');
    
    for (let i = 0; i < 20; i++) {
        const light = document.createElement('div');
        light.className = 'twinkling-light';
        
        // Posición aleatoria
        light.style.left = `${Math.random() * 100}%`;
        light.style.top = `${Math.random() * 100}%`;
        
        // Tamaño aleatorio
        const size = Math.random() * 10 + 5;
        light.style.width = `${size}px`;
        light.style.height = `${size}px`;
        
        // Color aleatorio
        const colors = ['#FF0000', '#00FF00', '#FFFF00', '#FF8C00'];
        light.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        light.style.borderRadius = '50%';
        light.style.position = 'absolute';
        light.style.opacity = '0.7';
        light.style.boxShadow = `0 0 10px ${light.style.backgroundColor}`;
        
        // Animación de parpadeo
        light.style.animation = `twinkle ${Math.random() * 2 + 1}s infinite alternate`;
        
        header.appendChild(light);
    }
    
    // Añadir animación de twinkle al CSS si no existe
    if (!document.querySelector('#twinkle-animation')) {
        const style = document.createElement('style');
        style.id = 'twinkle-animation';
        style.innerHTML = `
            @keyframes twinkle {
                0% { opacity: 0.2; transform: scale(0.8); }
                100% { opacity: 1; transform: scale(1.2); }
            }
        `;
        document.head.appendChild(style);
    }
}