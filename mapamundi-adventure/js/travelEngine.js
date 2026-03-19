/**
 * ✈️ Motor de Viajes
 * Gestiona las animaciones de viaje entre países
 */

class TravelEngine {
    constructor() {
        this.currentCountry = null;
        this.isAnimating = false;
    }

    // Viajar a un país con animación
    travelTo(countryId, countryData) {
        if (this.isAnimating) return;
        
        this.isAnimating = true;
        this.currentCountry = countryId;
        
        // Mostrar pantalla de viaje
        this.showTravelScreen(countryData);
        
        // Después de la animación, mostrar el país
        setTimeout(() => {
            this.arriveAtCountry(countryId, countryData);
        }, 4000);
    }

    // Mostrar pantalla de viaje
    showTravelScreen(countryData) {
        const travelScreen = document.getElementById('travelScreen');
        const destination = document.getElementById('travelDestination');
        const fact = document.getElementById('travelFact');
        
        // Actualizar contenido
        destination.innerHTML = `Viajando a ${countryData.flag} ${countryData.name}`;
        fact.textContent = countryData.funFact;
        
        // Cambiar a pantalla de viaje
        this.switchScreen('travelScreen');
        
        // Reproducir sonido de avión (si está habilitado)
        this.playSound('plane');
    }

    // Llegar al país
    arriveAtCountry(countryId, countryData) {
        // Cambiar a pantalla del país
        this.switchScreen('countryScreen');
        
        // Cargar información del país
        this.loadCountryData(countryData);
        
        // Marcar como visitado
        if (window.progressSystem) {
            window.progressSystem.visitCountry(countryId, countryData);
            window.progressSystem.addPoints(50, `¡Llegaste a ${countryData.name}!`);
        }
        
        this.isAnimating = false;
        
        // Reproducir sonido de aterrizaje
        this.playSound('landing');
        
        // Mostrar mensaje de bienvenida
        this.showWelcomeMessage(countryData);
    }

    // Cargar datos del país en la interfaz
    loadCountryData(country) {
        // Información básica
        document.getElementById('countryName').textContent = country.name;
        document.getElementById('countryCapital').textContent = `Capital: ${country.capital}`;
        document.getElementById('countryFlag').textContent = country.flag;
        document.getElementById('countryLanguage').textContent = country.language;
        document.getElementById('countryCurrency').textContent = country.currency;
        document.getElementById('countryPopulation').textContent = country.population;
        document.getElementById('countryFunFact').textContent = country.funFact;
        
        // Lugares emblemáticos
        const landmarksGrid = document.getElementById('landmarksGrid');
        landmarksGrid.innerHTML = '';
        
        country.landmarks.forEach(landmark => {
            const card = document.createElement('div');
            card.className = 'landmark-card';
            card.innerHTML = `
                <div class="landmark-emoji">${landmark.emoji}</div>
                <h3>${landmark.name}</h3>
                <p>${landmark.description}</p>
                <div class="landmark-fact">💡 ${landmark.fact}</div>
            `;
            
            // Agregar sonido al hacer clic
            card.addEventListener('click', () => {
                this.playSound('click');
                this.showLandmarkDetail(landmark);
            });
            
            landmarksGrid.appendChild(card);
        });
        
        // Cultura
        this.loadCulture(country.culture);
        
        // Resetear puntos del país
        document.getElementById('countryPoints').textContent = '0 pts';
    }

    // Cargar información cultural
    loadCulture(culture) {
        // Comida
        const foodContainer = document.getElementById('countryFood');
        foodContainer.innerHTML = '';
        foodContainer.className = 'culture-tags';
        
        culture.food.forEach(food => {
            const tag = document.createElement('span');
            tag.className = 'culture-tag';
            tag.textContent = food;
            foodContainer.appendChild(tag);
        });
        
        // Música
        const musicContainer = document.getElementById('countryMusic');
        musicContainer.innerHTML = `
            <div class="culture-tags">
                <span class="culture-tag">🎵 ${culture.music}</span>
                <span class="culture-tag">💃 ${culture.dance}</span>
            </div>
        `;
        
        // Animales
        const animalsContainer = document.getElementById('countryAnimals');
        animalsContainer.innerHTML = '';
        animalsContainer.className = 'culture-tags';
        
        culture.animals.forEach(animal => {
            const tag = document.createElement('span');
            tag.className = 'culture-tag';
            tag.textContent = animal;
            animalsContainer.appendChild(tag);
        });
    }

    // Mostrar detalle de un lugar emblemático
    showLandmarkDetail(landmark) {
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-content" style="max-width: 600px;">
                <button class="modal-close">&times;</button>
                <div style="text-align: center;">
                    <div style="font-size: 8rem; margin-bottom: 20px;">${landmark.emoji}</div>
                    <h2 style="font-size: 2rem; color: var(--primary); margin-bottom: 15px;">${landmark.name}</h2>
                    <p style="font-size: 1.3rem; color: var(--text-dark); margin-bottom: 20px;">${landmark.description}</p>
                    <div style="background: var(--accent); padding: 20px; border-radius: 20px; font-size: 1.2rem; font-weight: 600;">
                        💡 ${landmark.fact}
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        modal.querySelector('.modal-close').addEventListener('click', () => {
            modal.classList.remove('active');
            setTimeout(() => modal.remove(), 300);
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                setTimeout(() => modal.remove(), 300);
            }
        });
    }

    // Mostrar mensaje de bienvenida
    showWelcomeMessage(country) {
        const welcome = document.createElement('div');
        welcome.className = 'welcome-overlay';
        welcome.innerHTML = `
            <div class="welcome-content">
                <div class="welcome-flag">${country.flag}</div>
                <h1>¡Bienvenido a ${country.name}!</h1>
                <p>Explora los lugares increíbles de este país</p>
                <button class="btn-primary" onclick="this.parentElement.parentElement.remove()">
                    ¡Comenzar a explorar!
                </button>
            </div>
        `;
        
        document.body.appendChild(welcome);
        
        setTimeout(() => {
            welcome.classList.add('show');
        }, 100);
    }

    // Cambiar entre pantallas
    switchScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        document.getElementById(screenId).classList.add('active');
    }

    // Reproducir sonido
    playSound(type) {
        // Verificar si el sonido está habilitado
        if (window.progressSystem && !window.progressSystem.data.preferences.soundEnabled) {
            return;
        }
        
        // Por ahora usamos Web Audio API para generar sonidos simples
        // En producción, se usarían archivos de audio reales
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        switch(type) {
            case 'plane':
                oscillator.frequency.value = 200;
                gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 1);
                break;
                
            case 'landing':
                oscillator.frequency.value = 400;
                gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.3);
                break;
                
            case 'click':
                oscillator.frequency.value = 800;
                gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.1);
                break;
                
            case 'success':
                oscillator.frequency.value = 600;
                gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.5);
                break;
        }
    }

    // Obtener país actual
    getCurrentCountry() {
        return this.currentCountry;
    }

    // Seleccionar país aleatorio
    getRandomCountry(countries, exclude = []) {
        const available = Object.keys(countries).filter(id => !exclude.includes(id));
        if (available.length === 0) return null;
        
        const randomIndex = Math.floor(Math.random() * available.length);
        return available[randomIndex];
    }
}

// Agregar estilos para el overlay de bienvenida
const welcomeStyles = document.createElement('style');
welcomeStyles.textContent = `
.welcome-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.8);
    backdrop-filter: blur(10px);
    z-index: 10000;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.5s ease;
}

.welcome-overlay.show {
    opacity: 1;
}

.welcome-content {
    background: white;
    padding: 60px;
    border-radius: 30px;
    text-align: center;
    box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    animation: welcomeSlide 0.5s ease;
}

@keyframes welcomeSlide {
    from {
        transform: translateY(50px) scale(0.9);
        opacity: 0;
    }
    to {
        transform: translateY(0) scale(1);
        opacity: 1;
    }
}

.welcome-flag {
    font-size: 10rem;
    margin-bottom: 20px;
    animation: flagWave 1s ease infinite;
}

@keyframes flagWave {
    0%, 100% { transform: rotate(-5deg); }
    50% { transform: rotate(5deg); }
}

.welcome-content h1 {
    font-size: 3rem;
    color: var(--primary);
    margin-bottom: 15px;
}

.welcome-content p {
    font-size: 1.5rem;
    color: var(--text-light);
    margin-bottom: 30px;
}
`;
document.head.appendChild(welcomeStyles);
