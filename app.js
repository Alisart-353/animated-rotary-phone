// Aplicación principal - Mi Primer Mapamundi Inteligente
class MapamundiApp {
    constructor() {
        this.init();
    }

    init() {
        // Simular carga inicial
        setTimeout(() => {
            this.showMainMap();
        }, 2000);

        // Configurar event listeners
        this.setupEventListeners();
        
        // Actualizar display de estrellas
        progressManager.updateStarsDisplay();
    }

    setupEventListeners() {
        // Botón de viaje aleatorio
        document.getElementById('start-journey-btn').addEventListener('click', () => {
            const randomCountry = travelManager.selectRandomCountry();
            travelManager.travelToCountry(randomCountry);
        });

        // Países en el mapa
        document.querySelectorAll('.country').forEach(countryEl => {
            countryEl.addEventListener('click', () => {
                const countryId = countryEl.dataset.country;
                travelManager.travelToCountry(countryId);
            });
        });

        // Botón de pasaporte
        document.getElementById('passport-btn').addEventListener('click', () => {
            this.showPassport();
        });

        // Botón de chat
        document.getElementById('chat-btn').addEventListener('click', () => {
            this.showChat();
        });

        // Volver al mapa desde exploración
        document.getElementById('back-to-map').addEventListener('click', () => {
            travelManager.showScreen('map-screen');
        });

        // Salir del juego
        document.getElementById('exit-game').addEventListener('click', () => {
            gameEngine.stopTimer();
            gameEngine.currentGame = null;
            travelManager.showScreen('explore-screen');
        });

        // Cerrar modales
        document.querySelectorAll('.close-modal').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.target.closest('.modal').classList.remove('active');
            });
        });

        // Modal de victoria
        document.getElementById('continue-exploring').addEventListener('click', () => {
            document.getElementById('victory-modal').classList.remove('active');
            travelManager.showScreen('explore-screen');
            
            // Actualizar estrellas del país
            const stars = progressManager.getCountryStars(gameEngine.currentCountry);
            document.getElementById('country-stars').textContent = stars;
            
            // Actualizar tarjetas de juegos
            const country = COUNTRIES_DATA[gameEngine.currentCountry];
            travelManager.loadGames(gameEngine.currentCountry, country);
        });

        document.getElementById('new-country').addEventListener('click', () => {
            document.getElementById('victory-modal').classList.remove('active');
            travelManager.showScreen('map-screen');
        });

        // Chat input
        document.getElementById('send-chat').addEventListener('click', () => {
            const input = document.getElementById('chat-input');
            if (input.value.trim()) {
                aiAgent.askQuestion(input.value.trim());
            }
        });

        document.getElementById('chat-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const input = document.getElementById('chat-input');
                if (input.value.trim()) {
                    aiAgent.askQuestion(input.value.trim());
                }
            }
        });

        // Cerrar modales al hacer clic fuera
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('active');
                }
            });
        });
    }

    showMainMap() {
        travelManager.showScreen('map-screen');
    }

    showPassport() {
        const modal = document.getElementById('passport-modal');
        
        // Actualizar estadísticas
        const stats = progressManager.getStats();
        document.getElementById('countries-visited').textContent = stats.countriesVisited;
        document.getElementById('total-games').textContent = stats.gamesCompleted;
        document.getElementById('total-achievements').textContent = stats.achievements;

        // Cargar sellos
        const stampsGrid = document.getElementById('stamps-grid');
        stampsGrid.innerHTML = '';
        
        const stamps = progressManager.getStamps();
        if (stamps.length === 0) {
            stampsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #999;">Aún no has visitado ningún país. ¡Comienza tu aventura!</p>';
        } else {
            stamps.forEach(stamp => {
                const stampEl = document.createElement('div');
                stampEl.className = 'stamp';
                stampEl.innerHTML = `
                    <div class="stamp-icon">${stamp.flag}</div>
                    <div class="stamp-name">${stamp.name}</div>
                    <div style="font-size: 0.7rem; margin-top: 0.25rem;">⭐ ${stamp.stars}</div>
                `;
                stampsGrid.appendChild(stampEl);
            });
        }

        // Cargar logros
        const achievementsList = document.getElementById('achievements-list');
        achievementsList.innerHTML = '';
        
        ACHIEVEMENTS.forEach(achievement => {
            const unlocked = progressManager.data.achievements.includes(achievement.id);
            const achEl = document.createElement('div');
            achEl.className = `achievement ${unlocked ? 'unlocked' : ''}`;
            achEl.innerHTML = `
                <div class="achievement-icon">${unlocked ? achievement.icon : '🔒'}</div>
                <div class="achievement-info">
                    <h4>${achievement.name}</h4>
                    <p>${achievement.description}</p>
                </div>
            `;
            achievementsList.appendChild(achEl);
        });

        modal.classList.add('active');
    }

    showChat() {
        const modal = document.getElementById('chat-modal');
        
        // Actualizar preguntas rápidas según el contexto
        aiAgent.updateQuickQuestions();
        
        modal.classList.add('active');
    }
}

// Iniciar aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    const app = new MapamundiApp();
    
    // Mensaje de bienvenida en consola
    console.log('%c🌍 Mi Primer Mapamundi Inteligente', 'font-size: 20px; color: #4ECDC4; font-weight: bold;');
    console.log('%c✈️ Versión 1.0 - Aventura Educativa', 'font-size: 14px; color: #FF6B6B;');
    console.log('%cDesarrollado con amor para niños curiosos', 'font-size: 12px; color: #666;');
});
