// Control de música de fondo estilo Spotify
// Control de música de fondo estilo Spotify
// Control de música de fondo estilo Spotify
const backgroundMusic = document.getElementById('backgroundMusic');
let musicPlaying = false;

// Crear reproductor de música estilo Spotify
const spotifyPlayer = document.createElement('div');
spotifyPlayer.className = 'spotify-player';
spotifyPlayer.innerHTML = `
    <div class="spotify-info">
        <div class="spotify-cover">
            <span class="music-icon">🎵</span>
        </div>
        <div class="spotify-details">
            <div class="song-title">Música Relajante</div>
            <div class="artist-name">Ferretería Brayan</div>
        </div>
    </div>
    <div class="spotify-controls">
        <button class="control-btn prev-btn">⏮️</button>
        <button class="control-btn play-btn">▶️</button>
        <button class="control-btn next-btn">⏭️</button>
    </div>
    <div class="spotify-progress">
        <div class="progress-bar">
            <div class="progress-fill"></div>
        </div>
        <div class="time-display">0:00 / 0:00</div>
    </div>
    <div class="spotify-volume">
        <span class="volume-icon">🔊</span>
        <input type="range" class="volume-slider" min="0" max="1" step="0.1" value="0.3">
    </div>
`;
document.body.appendChild(spotifyPlayer);

// Estilos para el reproductor estilo Spotify
const spotifyStyle = document.createElement('style');
spotifyStyle.textContent = `
    .spotify-player {
        position: fixed;
        top: 0;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(to right, #1db954, #191414);
        padding: 6px 15px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        z-index: 1000;
        box-shadow: 0 4px 20px rgba(0,0,0,0.4);
        border-radius: 0 0 8px 8px;
        max-width: 500px;
        width: 90%;
    }
    .spotify-info {
        display: flex;
        align-items: center;
        gap: 8px;
        flex: 1;
    }
    .spotify-cover {
        width: 28px;
        height: 28px;
        background: linear-gradient(135deg, #4749e9, #3431e7);
        border-radius: 4px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 14px;
    }
    .spotify-details {
        color: white;
    }
    .song-title {
        font-weight: bold;
        font-size: 11px;
        margin-bottom: 1px;
    }
    .artist-name {
        font-size: 9px;
        color: rgba(255,255,255,0.7);
    }
    .spotify-controls {
        display: flex;
        align-items: center;
        gap: 8px;
        flex: 0 0 auto;
    }
    .control-btn {
        background: none;
        border: none;
        font-size: 16px;
        cursor: pointer;
        color: white;
        transition: transform 0.2s, color 0.2s;
    }
    .control-btn:hover {
        transform: scale(1.2);
        color: #1db954;
    }
    .play-btn {
        font-size: 18px;
        background: white;
        border-radius: 50%;
        width: 28px;
        height: 28px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #191414;
    }
    .play-btn:hover {
        transform: scale(1.1);
        color: #191414;
    }
    .spotify-progress {
        display: flex;
        align-items: center;
        gap: 8px;
        flex: 1;
        max-width: 120px;
    }
    .progress-bar {
        flex: 1;
        height: 3px;
        background: rgba(255,255,255,0.3);
        border-radius: 2px;
        cursor: pointer;
        position: relative;
    }
    .progress-fill {
        height: 100%;
        background: white;
        border-radius: 2px;
        width: 0%;
        transition: width 0.1s linear;
    }
    .progress-bar:hover .progress-fill {
        background: #1db954;
    }
    .time-display {
        color: rgba(255,255,255,0.7);
        font-size: 9px;
        min-width: 50px;
    }
    .spotify-volume {
        display: none;
    }
    @media (max-width: 768px) {
        .spotify-player {
            flex-direction: column;
            gap: 10px;
            padding: 10px 15px;
        }
        .spotify-info, .spotify-controls, .spotify-progress, .spotify-volume {
            flex: none;
            width: 100%;
            justify-content: center;
        }
        .spotify-progress {
            max-width: 100%;
        }
        .time-display {
            display: none;
        }
    }
`;
document.head.appendChild(spotifyStyle);

// Control de reproducción de música
const playBtn = spotifyPlayer.querySelector('.play-btn');
const volumeSlider = spotifyPlayer.querySelector('.volume-slider');
const progressBar = spotifyPlayer.querySelector('.progress-bar');
const progressFill = spotifyPlayer.querySelector('.progress-fill');
const timeDisplay = spotifyPlayer.querySelector('.time-display');

playBtn.addEventListener('click', () => {
    if (musicPlaying) {
        backgroundMusic.pause();
        playBtn.textContent = '▶️';
    } else {
        backgroundMusic.play();
        playBtn.textContent = '⏸️';
    }
    musicPlaying = !musicPlaying;
});

// Control de volumen
volumeSlider.addEventListener('input', (e) => {
    backgroundMusic.volume = e.target.value;
});

// Actualizar barra de progreso
backgroundMusic.addEventListener('timeupdate', () => {
    const progress = (backgroundMusic.currentTime / backgroundMusic.duration) * 100;
    progressFill.style.width = progress + '%';
    
    const currentMinutes = Math.floor(backgroundMusic.currentTime / 60);
    const currentSeconds = Math.floor(backgroundMusic.currentTime % 60);
    const durationMinutes = Math.floor(backgroundMusic.duration / 60) || 0;
    const durationSeconds = Math.floor(backgroundMusic.duration % 60) || 0;
    
    timeDisplay.textContent = `${currentMinutes}:${currentSeconds.toString().padStart(2, '0')} / ${durationMinutes}:${durationSeconds.toString().padStart(2, '0')}`;
});

// Click en barra de progreso
progressBar.addEventListener('click', (e) => {
    const rect = progressBar.getBoundingClientRect();
    const clickPosition = (e.clientX - rect.left) / rect.width;
    backgroundMusic.currentTime = clickPosition * backgroundMusic.duration;
});

// Configurar volumen bajo para música de fondo
backgroundMusic.volume = 0.3;

// Intentar reproducir música y mensaje de bienvenida automáticamente al cargar
window.addEventListener('load', function() {
    // Intentar reproducir música de fondo
    backgroundMusic.play().then(() => {
        musicPlaying = true;
        playBtn.textContent = '⏸️';
    }).catch(err => {
        console.log('Autoplay de música bloqueado por el navegador');
    });
    
    // Intentar reproducir mensaje de bienvenida
    playWelcomeMessage();
});

// Fallback: intentar reproducir con la primera interacción si autoplay fue bloqueado
document.addEventListener('click', function enableAudio() {
    if (!musicPlaying) {
        backgroundMusic.play().then(() => {
            musicPlaying = true;
            playBtn.textContent = '⏸️';
        }).catch(err => {
            console.log('Autoplay bloqueado por el navegador');
        });
    }
    
    // Reproducir mensaje de bienvenida si no se ha reproducido
    playWelcomeMessage();
    
    document.removeEventListener('click', enableAudio);
}, { once: true });

// Función para reproducir mensaje de bienvenida
function playWelcomeMessage() {
    if ('speechSynthesis' in window) {
        const welcomeMessage = new SpeechSynthesisUtterance('Bienvenido a Ferretería Brayan');
        welcomeMessage.lang = 'es-ES';
        welcomeMessage.rate = 0.9;
        welcomeMessage.pitch = 1;
        welcomeMessage.volume = 0.8;
        
        // Buscar una voz en español
        const voices = window.speechSynthesis.getVoices();
        const spanishVoice = voices.find(voice => voice.lang.startsWith('es'));
        if (spanishVoice) {
            welcomeMessage.voice = spanishVoice;
        }
        
        window.speechSynthesis.speak(welcomeMessage);
    }
}

// Toggle menú móvil
const menuToggle = document.getElementById('menuToggle');
const nav = document.querySelector('nav ul');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
    });
}

// Smooth scroll para enlaces de navegación
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth'
            });
            
            // Cerrar menú móvil en dispositivos pequeños
            if (window.innerWidth <= 768) {
                nav.classList.remove('active');
            }
        }
    });
});

// Manejo del formulario de contacto
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Obtener valores del formulario
        const nombre = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const telefono = this.querySelector('input[type="tel"]').value;
        const mensaje = this.querySelector('textarea').value;
        
        // Validación básica
        if (nombre && email && mensaje) {
            // Simular envío del formulario
            alert(`¡Gracias ${nombre}! Tu mensaje ha sido enviado correctamente.\n\nTe contactaremos pronto al: ${email}`);
            
            // Limpiar formulario
            this.reset();
        } else {
            alert('Por favor, completa todos los campos requeridos.');
        }
    });
}

// Animación de aparición al hacer scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Aplicar animación a las tarjetas de productos y servicios
document.querySelectorAll('.producto-card, .servicio-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Header con efecto al hacer scroll
let lastScroll = 0;
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.2)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
    
    lastScroll = currentScroll;
});

// Efecto hover en imágenes de productos
document.querySelectorAll('.producto-card img').forEach(img => {
    img.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
        this.style.transition = 'transform 0.3s ease';
    });
    
    img.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Contador animado para estadísticas (opcional)
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        element.textContent = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Mensaje de bienvenida al cargar la página
window.addEventListener('load', () => {
    console.log('¡Bienvenido a Ferretería El Constructor!');
    console.log('Página cargada correctamente con HTML, CSS y JavaScript');
});
