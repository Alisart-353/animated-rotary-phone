// ========================================
// APLICACIÓN PRINCIPAL - MI AVENTURA POR EL MUNDO
// ========================================

class GameApp {
    constructor() {
        this.currentScreen = 'homeScreen';
        this.currentCountry = null;
        this.currentGame = null;
        this.gameScore = 0;
        this.totalPoints = 0;
        this.visitedCountries = [];
        this.completedGames = [];
        this.achievements = [];
        this.musicEnabled = true;
        
        this.init();
    }

    init() {
        // Cargar datos guardados
        this.loadGameData();
        
        // Inicializar event listeners
        this.initEventListeners();
        
        // Actualizar UI
        this.updateUI();
        
        // Inicializar audio
        if (this.musicEnabled && window.audioManager) {
            audioManager.playBackground();
        }

        console.log('🌍 Mi Aventura por el Mundo - Iniciada');
    }

    initEventListeners() {
        // Event listeners para los marcadores de países
        document.querySelectorAll('.country-marker').forEach(marker => {
            marker.addEventListener('click', (e) => {
                const country = e.currentTarget.dataset.country;
                this.selectCountry(country);
            });
        });

        // Eventos de teclado
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.handleEscape();
            }
        });
    }

    // ========================================
    // NAVEGACIÓN DE PANTALLAS
    // ========================================

    showScreen(screenId) {
        // Ocultar pantalla actual
        const currentScreen = document.getElementById(this.currentScreen);
        if (currentScreen) {
            currentScreen.classList.remove('active');
        }

        // Mostrar nueva pantalla
        const newScreen = document.getElementById(screenId);
        if (newScreen) {
            newScreen.classList.add('active');
            this.currentScreen = screenId;
            
            // Efectos de sonido
            if (window.audioManager) {
                audioManager.playClick();
            }

            // Actualizar contenido según la pantalla
            if (screenId === 'passportScreen') {
                this.updatePassport();
            } else if (screenId === 'achievementsScreen') {
                this.updateAchievements();
            } else if (screenId === 'mapScreen') {
                this.updateMap();
            }
        }
    }

    handleEscape() {
        if (this.currentScreen === 'gameScreen') {
            this.exitGame();
        } else if (this.currentScreen === 'countryExploreScreen') {
            this.exitCountry();
        } else if (this.currentScreen !== 'homeScreen') {
            this.showScreen('homeScreen');
        }
    }

    // ========================================
    // SELECCIÓN Y EXPLORACIÓN DE PAÍSES
    // ========================================

    async selectCountry(countryId) {
        const countryData = countriesData[countryId];
        
        if (!countryData) {
            console.error('País no encontrado:', countryId);
            return;
        }

        this.currentCountry = countryId;
        
        // Mostrar animación del avión
        await this.playPlaneAnimation();
        
        // Mostrar pantalla de exploración
        this.showCountryExplore(countryData);
    }

    async playPlaneAnimation() {
        return new Promise((resolve) => {
            const planeAnim = document.getElementById('planeAnimation');
            planeAnim.classList.add('active');
            
            if (window.audioManager) {
                audioManager.playPlane();
            }

            setTimeout(() => {
                planeAnim.classList.remove('active');
                resolve();
            }, 3000);
        });
    }

    showCountryExplore(countryData) {
        // Actualizar header
        document.getElementById('countryName').textContent = countryData.name;
        document.getElementById('countryFlag').textContent = countryData.flag;

        // Llenar lugares
        this.fillPlaces(countryData.places);
        
        // Llenar cultura
        this.fillCulture(countryData.culture);
        
        // Llenar naturaleza
        this.fillNature(countryData.nature);
        
        // Llenar datos
        this.fillFacts(countryData.facts);

        // Mostrar pantalla
        this.showScreen('countryExploreScreen');

        // Registrar visita
        this.registerCountryVisit(this.currentCountry, countryData);
    }

    fillPlaces(places) {
        const grid = document.getElementById('placesGrid');
        grid.innerHTML = '';

        places.forEach(place => {
            const card = document.createElement('div');
            card.className = 'place-card';
            card.innerHTML = `
                <div class="place-icon">${place.icon}</div>
                <div class="place-name">${place.name}</div>
                <div class="place-description">${place.description}</div>
            `;
            grid.appendChild(card);
        });
    }

    fillCulture(culture) {
        const content = document.getElementById('cultureContent');
        content.innerHTML = `
            <div class="culture-info">
                <h4>🗣️ Idioma</h4>
                <p>${culture.language}</p>
                
                <h4>🍽️ Comida Típica</h4>
                <p>${culture.food}</p>
                
                <h4>🎭 Tradiciones</h4>
                <p>${culture.traditions}</p>
                
                <h4>🎵 Música</h4>
                <p>${culture.music}</p>
            </div>
        `;
    }

    fillNature(nature) {
        const content = document.getElementById('natureContent');
        content.innerHTML = `
            <div class="nature-info">
                <h4>🦁 Animales Típicos</h4>
                <p>${nature.animals.join(', ')}</p>
                
                <h4>🌿 Flora</h4>
                <p>${nature.plants.join(', ')}</p>
                
                <h4>🏔️ Geografía</h4>
                <p>${nature.geography}</p>
                
                <h4>☀️ Clima</h4>
                <p>${nature.climate}</p>
            </div>
        `;
    }

    fillFacts(facts) {
        const content = document.getElementById('factsContent');
        content.innerHTML = `
            <div class="facts-info">
                <h4>🏛️ Capital</h4>
                <p>${facts.capital}</p>
                
                <h4>👥 Población</h4>
                <p>${facts.population}</p>
                
                <h4>💰 Moneda</h4>
                <p>${facts.currency}</p>
                
                <h4>📚 Dato Curioso</h4>
                <p>${facts.funFact}</p>
                
                <h4>🌟 Importancia</h4>
                <p>${facts.importance}</p>
            </div>
        `;
    }

    showTab(tabName) {
        // Desactivar todas las tabs
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });

        // Activar tab seleccionada
        event.target.classList.add('active');
        document.getElementById(tabName + 'Tab').classList.add('active');
    }

    exitCountry() {
        this.showScreen('mapScreen');
        this.currentCountry = null;
    }

    // ========================================
    // SISTEMA DE JUEGOS
    // ========================================

    startGame(gameType) {
        this.currentGame = gameType;
        this.gameScore = 0;
        
        const gameTitle = document.getElementById('gameTitle');
        const gameContainer = document.getElementById('gameContainer');
        
        // Configurar juego según tipo
        switch(gameType) {
            case 'memory-flags':
                gameTitle.textContent = '🧠 Memoria: Banderas';
                if (window.memoryFlagsGame) {
                    memoryFlagsGame.init(gameContainer, this.currentCountry);
                }
                break;
                
            case 'memory-capitals':
                gameTitle.textContent = '🏙️ Memoria: Capitales';
                if (window.memoryCapitalsGame) {
                    memoryCapitalsGame.init(gameContainer, this.currentCountry);
                }
                break;
                
            case 'maze':
                gameTitle.textContent = '🌀 Laberinto';
                if (window.mazeGame) {
                    mazeGame.init(gameContainer, this.currentCountry);
                }
                break;
                
            case 'find-it':
                gameTitle.textContent = '🔍 ¿Dónde está?';
                if (window.findItGame) {
                    findItGame.init(gameContainer, this.currentCountry);
                }
                break;
                
            case 'puzzle':
                gameTitle.textContent = '🧩 Rompecabezas del Mapa';
                if (window.puzzleGame) {
                    puzzleGame.init(gameContainer, this.currentCountry);
                }
                break;
                
            case 'trivia':
                gameTitle.textContent = '❓ Trivia Rápida';
                if (window.triviaGame) {
                    triviaGame.init(gameContainer, this.currentCountry);
                }
                break;
                
            case 'sounds':
                gameTitle.textContent = '🎵 Adivina el Sonido';
                if (window.soundsGame) {
                    soundsGame.init(gameContainer, this.currentCountry);
                }
                break;
                
            case 'dress-up':
                gameTitle.textContent = '👗 Vestir Personaje';
                if (window.dressUpGame) {
                    dressUpGame.init(gameContainer, this.currentCountry);
                }
                break;
                
            default:
                gameContainer.innerHTML = '<p>Juego en desarrollo...</p>';
        }
        
        this.showScreen('gameScreen');
        this.startGameTimer();
    }

    startGameTimer() {
        let seconds = 0;
        const timerDisplay = document.getElementById('gameTime');
        
        if (this.gameTimer) {
            clearInterval(this.gameTimer);
        }
        
        this.gameTimer = setInterval(() => {
            seconds++;
            timerDisplay.textContent = seconds;
        }, 1000);
    }

    stopGameTimer() {
        if (this.gameTimer) {
            clearInterval(this.gameTimer);
            this.gameTimer = null;
        }
    }

    updateGameScore(points) {
        this.gameScore += points;
        document.getElementById('gameScore').textContent = this.gameScore;
    }

    gameCompleted(score, stars = 3) {
        this.stopGameTimer();
        
        // Añadir puntos totales
        this.totalPoints += score;
        
        // Registrar juego completado
        this.registerGameCompletion(this.currentCountry, this.currentGame, score);
        
        // Mostrar pantalla de victoria
        this.showVictory(score, stars);
    }

    showVictory(score, stars) {
        const victoryScreen = document.getElementById('victoryScreen');
        document.getElementById('victoryMessage').textContent = 
            `¡Has completado el juego con ${stars} ${stars === 1 ? 'estrella' : 'estrellas'}!`;
        document.getElementById('pointsEarned').textContent = `+${score} puntos`;
        
        // Verificar medallas nuevas
        const newBadge = this.checkNewBadges();
        if (newBadge) {
            document.getElementById('badgeEarned').textContent = `¡${newBadge.name}!`;
        } else {
            document.getElementById('badgeEarned').textContent = 'Sigue así';
        }
        
        victoryScreen.classList.add('active');
        
        if (window.audioManager) {
            audioManager.playWin();
        }
    }

    exitGame() {
        this.stopGameTimer();
        this.showScreen('countryExploreScreen');
        this.currentGame = null;
    }

    restartGame() {
        if (this.currentGame) {
            this.startGame(this.currentGame);
        }
    }

    showHint() {
        // Implementar sistema de pistas
        alert('💡 Pista: Observa bien los detalles');
    }

    playAgain() {
        document.getElementById('victoryScreen').classList.remove('active');
        this.restartGame();
    }

    nextCountry() {
        document.getElementById('victoryScreen').classList.remove('active');
        this.showScreen('mapScreen');
    }

    // ========================================
    // MAPA Y FILTROS
    // ========================================

    updateMap() {
        // Actualizar puntos totales
        document.getElementById('totalPoints').textContent = this.totalPoints;
        
        // Actualizar marcadores visitados
        this.updateCountryMarkers();
    }

    updateCountryMarkers() {
        document.querySelectorAll('.country-marker').forEach(marker => {
            const countryId = marker.dataset.country;
            if (this.visitedCountries.includes(countryId)) {
                marker.classList.add('visited');
                marker.style.opacity = '0.7';
            }
        });
    }

    filterByContinent(continent) {
        const markers = document.querySelectorAll('.country-marker');
        
        markers.forEach(marker => {
            const countryId = marker.dataset.country;
            const countryData = countriesData[countryId];
            
            if (continent === 'all' || (countryData && countryData.continent === continent)) {
                marker.style.display = 'block';
            } else {
                marker.style.display = 'none';
            }
        });
    }

    randomCountry() {
        const availableCountries = Object.keys(countriesData);
        const randomIndex = Math.floor(Math.random() * availableCountries.length);
        const randomCountryId = availableCountries[randomIndex];
        
        this.selectCountry(randomCountryId);
    }

    // ========================================
    // PASAPORTE Y PROGRESO
    // ========================================

    registerCountryVisit(countryId, countryData) {
        if (!this.visitedCountries.includes(countryId)) {
            this.visitedCountries.push(countryId);
            
            // Añadir sello
            this.addStamp(countryId, countryData);
            
            // Guardar progreso
            this.saveGameData();
        }
    }

    registerGameCompletion(countryId, gameType, score) {
        const completion = {
            country: countryId,
            game: gameType,
            score: score,
            date: new Date().toISOString()
        };
        
        this.completedGames.push(completion);
        this.saveGameData();
        
        // Verificar logros
        this.checkAchievements();
    }

    addStamp(countryId, countryData) {
        const stampsGrid = document.getElementById('stampsGrid');
        const emptyStamps = stampsGrid.querySelector('.empty-stamps');
        
        if (emptyStamps) {
            emptyStamps.remove();
        }
        
        const stamp = document.createElement('div');
        stamp.className = 'stamp';
        stamp.innerHTML = `
            <div class="stamp-flag">${countryData.flag}</div>
            <div class="stamp-country">${countryData.name}</div>
            <div class="stamp-date">${new Date().toLocaleDateString()}</div>
        `;
        
        stampsGrid.appendChild(stamp);
    }

    updatePassport() {
        // Actualizar estadísticas
        document.getElementById('countriesVisited').textContent = this.visitedCountries.length;
        document.getElementById('totalStamps').textContent = this.visitedCountries.length;
        
        const uniqueContinents = new Set(
            this.visitedCountries.map(id => countriesData[id]?.continent).filter(Boolean)
        );
        document.getElementById('continentsVisited').textContent = uniqueContinents.size;
        
        // Actualizar lista de países visitados
        this.updateVisitedCountriesList();
    }

    updateVisitedCountriesList() {
        const list = document.getElementById('visitedCountriesList');
        list.innerHTML = '';
        
        if (this.visitedCountries.length === 0) {
            list.innerHTML = '<p class="empty-stamps">Aún no has visitado ningún país.</p>';
            return;
        }
        
        this.visitedCountries.forEach(countryId => {
            const countryData = countriesData[countryId];
            if (!countryData) return;
            
            const gamesCompleted = this.completedGames.filter(g => g.country === countryId).length;
            
            const item = document.createElement('div');
            item.className = 'visited-country-item';
            item.innerHTML = `
                <div class="visited-country-flag">${countryData.flag}</div>
                <div class="visited-country-info">
                    <div class="visited-country-name">${countryData.name}</div>
                    <div class="visited-country-stats">
                        🎮 ${gamesCompleted} juegos completados | 🏆 Puntos ganados
                    </div>
                </div>
            `;
            
            list.appendChild(item);
        });
    }

    // ========================================
    // LOGROS Y MEDALLAS
    // ========================================

    checkAchievements() {
        if (!window.achievementsData) return;
        
        achievementsData.forEach(achievement => {
            if (this.achievements.includes(achievement.id)) return;
            
            if (this.checkAchievementCondition(achievement)) {
                this.unlockAchievement(achievement);
            }
        });
    }

    checkAchievementCondition(achievement) {
        switch(achievement.type) {
            case 'countries':
                return this.visitedCountries.length >= achievement.requirement;
                
            case 'games':
                return this.completedGames.length >= achievement.requirement;
                
            case 'points':
                return this.totalPoints >= achievement.requirement;
                
            case 'continent':
                const continentCountries = this.visitedCountries.filter(id => 
                    countriesData[id]?.continent === achievement.continent
                );
                return continentCountries.length >= achievement.requirement;
                
            default:
                return false;
        }
    }

    unlockAchievement(achievement) {
        this.achievements.push(achievement.id);
        this.saveGameData();
        
        // Mostrar notificación
        this.showAchievementNotification(achievement);
    }

    showAchievementNotification(achievement) {
        // Crear notificación temporal
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            padding: 20px;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            z-index: 10000;
            animation: slideIn 0.5s ease;
        `;
        notification.innerHTML = `
            <div style="font-size: 2rem;">${achievement.icon}</div>
            <div style="font-weight: bold; margin-top: 10px;">¡Logro Desbloqueado!</div>
            <div>${achievement.name}</div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    checkNewBadges() {
        // Verificar si hay medallas nuevas
        const recentAchievement = this.achievements[this.achievements.length - 1];
        if (recentAchievement && window.achievementsData) {
            return achievementsData.find(a => a.id === recentAchievement);
        }
        return null;
    }

    updateAchievements() {
        // Actualizar resumen
        document.getElementById('totalAchievements').textContent = this.achievements.length;
        document.getElementById('totalPointsDisplay').textContent = this.totalPoints;
        
        // Calcular racha (simplificado)
        document.getElementById('streakDays').textContent = this.visitedCountries.length > 0 ? '1' : '0';
        
        // Actualizar grid de medallas
        this.updateBadgesGrid();
        
        // Actualizar lista de desbloqueables
        this.updateUnlockablesList();
    }

    updateBadgesGrid() {
        const grid = document.getElementById('badgesGrid');
        grid.innerHTML = '';
        
        if (!window.achievementsData) {
            grid.innerHTML = '<p>Cargando logros...</p>';
            return;
        }
        
        achievementsData.forEach(achievement => {
            const isUnlocked = this.achievements.includes(achievement.id);
            
            const badge = document.createElement('div');
            badge.className = `badge ${isUnlocked ? '' : 'locked'}`;
            badge.innerHTML = `
                <div class="badge-icon">${achievement.icon}</div>
                <div class="badge-name">${achievement.name}</div>
                <div class="badge-description">${achievement.description}</div>
            `;
            
            grid.appendChild(badge);
        });
    }

    updateUnlockablesList() {
        const list = document.getElementById('unlockablesList');
        list.innerHTML = '';
        
        if (!window.achievementsData) return;
        
        const lockedAchievements = achievementsData.filter(a => !this.achievements.includes(a.id));
        
        lockedAchievements.slice(0, 5).forEach(achievement => {
            const progress = this.calculateAchievementProgress(achievement);
            
            const item = document.createElement('div');
            item.className = 'unlockable-item';
            item.innerHTML = `
                <div class="unlockable-icon">${achievement.icon}</div>
                <div class="unlockable-info">
                    <div class="unlockable-name">${achievement.name}</div>
                    <div class="unlockable-progress">${achievement.description}</div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${progress}%"></div>
                    </div>
                </div>
            `;
            
            list.appendChild(item);
        });
    }

    calculateAchievementProgress(achievement) {
        let current = 0;
        
        switch(achievement.type) {
            case 'countries':
                current = this.visitedCountries.length;
                break;
            case 'games':
                current = this.completedGames.length;
                break;
            case 'points':
                current = this.totalPoints;
                break;
        }
        
        return Math.min(100, (current / achievement.requirement) * 100);
    }

    // ========================================
    // CHAT CON AGENTE IA
    // ========================================

    async sendMessage() {
        const input = document.getElementById('chatInput');
        const message = input.value.trim();
        
        if (!message) return;
        
        // Añadir mensaje del usuario
        this.addChatMessage(message, 'user');
        
        // Limpiar input
        input.value = '';
        
        // Obtener respuesta del agente
        const response = await this.getAgentResponse(message);
        
        // Añadir respuesta del bot
        setTimeout(() => {
            this.addChatMessage(response, 'bot');
        }, 500);
    }

    askQuestion(question) {
        document.getElementById('chatInput').value = question;
        this.sendMessage();
    }

    addChatMessage(text, sender) {
        const messagesContainer = document.getElementById('chatMessages');
        
        const message = document.createElement('div');
        message.className = `message ${sender}-message`;
        message.innerHTML = `
            <div class="message-avatar">${sender === 'bot' ? '🤖' : '👦'}</div>
            <div class="message-content">${text}</div>
        `;
        
        messagesContainer.appendChild(message);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    async getAgentResponse(message) {
        // Integración con ChatGPT Agent
        if (window.chatAgent) {
            return await chatAgent.getResponse(message, this.currentCountry);
        }
        
        // Respuesta por defecto
        return this.getDefaultResponse(message);
    }

    getDefaultResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        if (lowerMessage.includes('idioma')) {
            return `En ${this.getCurrentCountryName()}, el idioma principal es ${this.getCurrentCountryLanguage()}. ¿Te gustaría aprender algunas palabras? 😊`;
        } else if (lowerMessage.includes('comida') || lowerMessage.includes('comen')) {
            return `La comida típica de ${this.getCurrentCountryName()} es deliciosa. Tienen platos como ${this.getCurrentCountryFood()}. ¿Te gustaría probarlos? 🍽️`;
        } else if (lowerMessage.includes('famoso') || lowerMessage.includes('importante')) {
            return `${this.getCurrentCountryName()} es famoso por muchas cosas increíbles. ¡Explora los lugares y aprenderás mucho! 🌟`;
        } else {
            return `¡Qué buena pregunta! Te invito a explorar más sobre ${this.getCurrentCountryName()} en las diferentes pestañas. ¿Qué te gustaría descubrir? 🌍`;
        }
    }

    getCurrentCountryName() {
        if (this.currentCountry && countriesData[this.currentCountry]) {
            return countriesData[this.currentCountry].name;
        }
        return 'este país';
    }

    getCurrentCountryLanguage() {
        if (this.currentCountry && countriesData[this.currentCountry]) {
            return countriesData[this.currentCountry].culture.language;
        }
        return 'un idioma interesante';
    }

    getCurrentCountryFood() {
        if (this.currentCountry && countriesData[this.currentCountry]) {
            return countriesData[this.currentCountry].culture.food;
        }
        return 'platos deliciosos';
    }

    // ========================================
    // AUDIO Y CONFIGURACIÓN
    // ========================================

    toggleMusic() {
        this.musicEnabled = !this.musicEnabled;
        
        const icon = document.querySelector('.settings-icon');
        icon.textContent = this.musicEnabled ? '🔊' : '🔇';
        
        if (window.audioManager) {
            if (this.musicEnabled) {
                audioManager.playBackground();
            } else {
                audioManager.stopBackground();
            }
        }
        
        this.saveGameData();
    }

    // ========================================
    // ALMACENAMIENTO
    // ========================================

    saveGameData() {
        const gameData = {
            totalPoints: this.totalPoints,
            visitedCountries: this.visitedCountries,
            completedGames: this.completedGames,
            achievements: this.achievements,
            musicEnabled: this.musicEnabled,
            lastPlayed: new Date().toISOString()
        };
        
        if (window.storageManager) {
            storageManager.save('gameProgress', gameData);
        } else {
            localStorage.setItem('mapamundiGameData', JSON.stringify(gameData));
        }
    }

    loadGameData() {
        let gameData;
        
        if (window.storageManager) {
            gameData = storageManager.load('gameProgress');
        } else {
            const saved = localStorage.getItem('mapamundiGameData');
            gameData = saved ? JSON.parse(saved) : null;
        }
        
        if (gameData) {
            this.totalPoints = gameData.totalPoints || 0;
            this.visitedCountries = gameData.visitedCountries || [];
            this.completedGames = gameData.completedGames || [];
            this.achievements = gameData.achievements || [];
            this.musicEnabled = gameData.musicEnabled !== false;
        }
    }

    updateUI() {
        // Actualizar puntos en la UI
        const pointsDisplays = document.querySelectorAll('[id="totalPoints"]');
        pointsDisplays.forEach(el => {
            el.textContent = this.totalPoints;
        });
    }

    resetGame() {
        if (confirm('¿Estás seguro de que quieres reiniciar todo el progreso?')) {
            this.totalPoints = 0;
            this.visitedCountries = [];
            this.completedGames = [];
            this.achievements = [];
            this.saveGameData();
            this.updateUI();
            alert('Progreso reiniciado. ¡Comienza tu aventura de nuevo! 🌍');
        }
    }
}

// Inicializar la aplicación cuando el DOM esté listo
let gameApp;

document.addEventListener('DOMContentLoaded', () => {
    gameApp = new GameApp();
    console.log('🎮 Aplicación cargada exitosamente');
});
