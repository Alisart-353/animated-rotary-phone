import { CountryData } from './modules/countryData.js';
import { GameEngine } from './modules/gameEngine.js';
import { AIPersonality } from './modules/aiPersonality.js';
import { StorageManager } from './modules/storage.js';
import { AudioManager } from './modules/audio.js';
import { MapRenderer } from './modules/mapRenderer.js';
import { TravelSystem } from './modules/travelSystem.js';
import { PassportSystem } from './modules/passportSystem.js';

class MiPrimerMapamundi {
    constructor() {
        this.currentScreen = null;
        this.currentCountry = null;
        this.player = null;
        this.gameEngine = null;
        this.ai = null;
        this.storage = null;
        this.audio = null;
        this.mapRenderer = null;
        this.travelSystem = null;
        this.passport = null;
        this.selectedRegion = 'all';
        this.soundEnabled = true;
        this.musicEnabled = true;
        this.difficulty = 'medium';
        this.avatar = '🧒';
        
        this.init();
    }

    async init() {
        this.storage = new StorageManager();
        this.audio = new AudioManager();
        this.ai = new AIPersonality();
        this.gameEngine = new GameEngine(this);
        this.travelSystem = new TravelSystem(this);
        this.passport = new PassportSystem(this);
        
        this.loadSettings();
        this.bindEvents();
        
        await this.showScreen('loading');
        
        setTimeout(() => {
            this.showScreen('welcome');
            this.checkExistingPlayer();
        }, 2000);
    }

    loadSettings() {
        const settings = this.storage.getSettings();
        this.soundEnabled = settings.sound;
        this.musicEnabled = settings.music;
        this.difficulty = settings.difficulty;
        this.avatar = settings.avatar || '🧒';
    }

    saveSettings() {
        this.storage.saveSettings({
            sound: this.soundEnabled,
            music: this.musicEnabled,
            difficulty: this.difficulty,
            avatar: this.avatar
        });
    }

    checkExistingPlayer() {
        const player = this.storage.getPlayer();
        if (player && player.name) {
            document.getElementById('player-name').value = player.name;
            document.getElementById('continue-adventure').style.display = 'flex';
        }
    }

    bindEvents() {
        document.getElementById('start-adventure').addEventListener('click', () => this.startAdventure());
        document.getElementById('continue-adventure').addEventListener('click', () => this.continueAdventure());
        document.getElementById('player-name').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.startAdventure();
        });

        document.getElementById('back-to-menu').addEventListener('click', () => this.showScreen('main-menu'));
        document.getElementById('random-trip-btn').addEventListener('click', () => this.randomTrip());
        document.getElementById('explore-btn').addEventListener('click', () => this.showWorldMap('all'));

        document.querySelectorAll('.region-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const region = btn.dataset.region;
                this.showWorldMap(region);
            });
        });

        document.getElementById('travel-btn').addEventListener('click', () => this.travelToCountry());
        document.getElementById('back-from-exploration').addEventListener('click', () => this.showScreen('world-map'));

        document.getElementById('start-exploring').addEventListener('click', () => this.showCategories());
        document.getElementById('back-to-categories').addEventListener('click', () => this.showCategoriesPanel());

        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const category = btn.dataset.category;
                this.showCategoryDetail(category);
            });
        });

        document.getElementById('play-game-btn').addEventListener('click', () => this.startRandomGame());

        document.getElementById('exit-game').addEventListener('click', () => this.exitGame());

        document.getElementById('ai-assistant-btn').addEventListener('click', () => this.openAIChat());
        document.getElementById('close-chat').addEventListener('click', () => this.closeAIChat());
        document.getElementById('send-chat').addEventListener('click', () => this.sendChatMessage());
        document.getElementById('chat-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendChatMessage();
        });

        document.querySelectorAll('.suggestion-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.getElementById('chat-input').value = btn.textContent;
                this.sendChatMessage();
            });
        });

        document.getElementById('passport-btn').addEventListener('click', () => this.openPassport());
        document.getElementById('close-passport').addEventListener('click', () => this.closeModal('passport-modal'));

        document.getElementById('settings-btn').addEventListener('click', () => this.openSettings());
        document.getElementById('close-settings').addEventListener('click', () => this.closeModal('settings-modal'));

        document.getElementById('sound-toggle').addEventListener('change', (e) => {
            this.soundEnabled = e.target.checked;
            this.saveSettings();
        });

        document.getElementById('music-toggle').addEventListener('change', (e) => {
            this.musicEnabled = e.target.checked;
            this.saveSettings();
        });

        document.getElementById('difficulty-select').addEventListener('change', (e) => {
            this.difficulty = e.target.value;
            this.saveSettings();
        });

        document.querySelectorAll('.avatar-option').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.avatar-option').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                this.avatar = btn.dataset.avatar;
                this.saveSettings();
                document.getElementById('avatar-display').textContent = this.avatar;
            });
        });

        document.getElementById('reset-progress').addEventListener('click', () => this.resetProgress());
        document.getElementById('view-passport-btn').addEventListener('click', () => {
            this.closeModal('completion-modal');
            this.openPassport();
        });
        document.getElementById('continue-travel-btn').addEventListener('click', () => {
            this.closeModal('completion-modal');
            this.showScreen('main-menu');
        });

        document.getElementById('replay-game').addEventListener('click', () => this.replayGame());
        document.getElementById('next-action').addEventListener('click', () => this.nextAction());
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });

        const screen = document.getElementById(screenId);
        if (screen) {
            screen.classList.add('active');
            this.currentScreen = screenId;
        }
    }

    async startAdventure() {
        const nameInput = document.getElementById('player-name');
        const name = nameInput.value.trim() || 'Explorador';

        this.player = {
            name: name,
            countriesVisited: [],
            totalPoints: 0,
            gamesPlayed: 0,
            achievements: [],
            avatar: this.avatar,
            createdAt: new Date().toISOString()
        };

        this.storage.savePlayer(this.player);
        this.playSound('click');
        await this.showScreen('main-menu');
        this.updateMainMenu();
    }

    continueAdventure() {
        this.player = this.storage.getPlayer();
        this.playSound('click');
        this.showScreen('main-menu');
        this.updateMainMenu();
    }

    updateMainMenu() {
        document.getElementById('player-greeting').textContent = `¡Hola, ${this.player.name}!`;
        document.getElementById('countries-visited').textContent = this.player.countriesVisited.length;
        document.getElementById('total-points').textContent = this.player.totalPoints;
        document.getElementById('avatar-display').textContent = this.player.avatar || this.avatar;

        this.updateRecentVisits();
    }

    updateRecentVisits() {
        const grid = document.getElementById('recent-grid');
        const recent = this.player.countriesVisited.slice(-6).reverse();

        if (recent.length === 0) {
            grid.innerHTML = '<p style="text-align:center;opacity:0.6;grid-column:1/-1;">Aún no has visitado ningún país. ¡Empieza tu aventura!</p>';
            return;
        }

        grid.innerHTML = recent.map(countryId => {
            const country = CountryData.getCountry(countryId);
            if (!country) return '';
            return `
                <div class="recent-item" onclick="app.visitCountry('${countryId}')">
                    <span class="recent-flag">${country.flag}</span>
                    <span class="recent-name">${country.name}</span>
                </div>
            `;
        }).join('');
    }

    visitCountry(countryId) {
        this.currentCountry = CountryData.getCountry(countryId);
        this.showWorldMapDetails();
    }

    showWorldMap(region = 'all') {
        this.selectedRegion = region;
        this.showScreen('world-map');

        const regionNames = {
            'americas': 'América',
            'europe': 'Europa',
            'asia': 'Asia',
            'africa': 'África',
            'oceania': 'Oceanía',
            'all': 'El Mundo'
        };

        document.getElementById('region-title').textContent = regionNames[region] || 'El Mundo';

        if (!this.mapRenderer) {
            this.mapRenderer = new MapRenderer(this);
        }
        this.mapRenderer.render(region);
    }

    showWorldMapDetails() {
        if (!this.currentCountry) return;

        const panel = document.getElementById('country-info-panel');
        document.getElementById('panel-flag').textContent = this.currentCountry.flag;
        document.getElementById('panel-country-name').textContent = this.currentCountry.name;
        document.getElementById('panel-capital').textContent = this.currentCountry.capital;
        document.getElementById('panel-language').textContent = this.currentCountry.language;
        document.getElementById('panel-currency').textContent = this.currentCountry.currency;

        panel.classList.add('show');
    }

    async travelToCountry() {
        if (!this.currentCountry) return;

        const isNewVisit = !this.player.countriesVisited.includes(this.currentCountry.id);
        
        this.playSound('airplane');
        await this.travelSystem.animate(this.currentCountry);

        if (isNewVisit) {
            this.player.countriesVisited.push(this.currentCountry.id);
            this.storage.savePlayer(this.player);
        }

        this.showCountryExploration();
    }

    randomTrip() {
        const allCountries = CountryData.getAllCountries();
        const unvisited = allCountries.filter(c => !this.player.countriesVisited.includes(c.id));
        
        const pool = unvisited.length > 0 ? unvisited : allCountries;
        const random = pool[Math.floor(Math.random() * pool.length)];
        
        this.currentCountry = random;
        this.travelToCountry();
    }

    showCountryExploration() {
        if (!this.currentCountry) return;

        this.showScreen('country-exploration');

        document.getElementById('explore-flag').textContent = this.currentCountry.flag;
        document.getElementById('explore-country-name').textContent = this.currentCountry.name;
        document.getElementById('intro-flag').textContent = this.currentCountry.flag;
        document.getElementById('intro-title').textContent = `¡Bienvenido a ${this.currentCountry.name}!`;

        const facts = this.currentCountry.funFacts || [];
        document.getElementById('intro-facts').textContent = facts[0] || 
            `${this.currentCountry.name} es un país incrível con mucha historia y cultura por descubrir.`;

        document.getElementById('explore-points').textContent = this.getCountryPoints();
        
        this.showIntroCard();
        this.updateCategoryStatuses();
    }

    getCountryPoints() {
        return this.player.totalPoints || 0;
    }

    showIntroCard() {
        document.getElementById('intro-card').style.display = 'block';
        document.getElementById('exploration-categories').style.display = 'none';
        document.getElementById('category-detail').style.display = 'none';
    }

    showCategories() {
        document.getElementById('intro-card').style.display = 'none';
        document.getElementById('exploration-categories').style.display = 'block';
        document.getElementById('category-detail').style.display = 'none';
    }

    showCategoriesPanel() {
        document.getElementById('exploration-categories').style.display = 'block';
        document.getElementById('category-detail').style.display = 'none';
    }

    showCategoryDetail(category) {
        document.getElementById('exploration-categories').style.display = 'none';
        document.getElementById('category-detail').style.display = 'block';

        const categoryInfo = {
            monuments: { icon: '🏛️', title: 'Monumentos', color: 'purple' },
            nature: { icon: '🌿', title: 'Naturaleza', color: 'success' },
            food: { icon: '🍽️', title: 'Comida Típica', color: 'orange' },
            culture: { icon: '🎭', title: 'Cultura', color: 'pink' },
            animals: { icon: '🐾', title: 'Animales', color: 'teal' },
            games: { icon: '🎮', title: '¡Juegos!', color: 'accent' }
        };

        const info = categoryInfo[category];
        document.getElementById('detail-icon').textContent = info.icon;
        document.getElementById('detail-title').textContent = info.title;

        const content = document.getElementById('detail-content');
        const data = this.currentCountry[category] || [];

        if (category === 'games') {
            document.getElementById('play-game-btn').style.display = 'flex';
            content.innerHTML = this.getGamesPreview();
        } else if (data.length > 0) {
            document.getElementById('play-game-btn').style.display = 'none';
            content.innerHTML = data.map(item => `
                <div class="detail-card">
                    <div class="detail-card-image">${item.emoji || '🌟'}</div>
                    <div class="detail-card-title">${item.name}</div>
                    <div class="detail-card-desc">${item.description || ''}</div>
                </div>
            `).join('');
        } else {
            content.innerHTML = '<p style="text-align:center;opacity:0.6;grid-column:1/-1;">Contenido próximamente...</p>';
            document.getElementById('play-game-btn').style.display = 'none';
        }

        this.markCategoryViewed(category);
    }

    getGamesPreview() {
        const games = [
            { name: 'Memoria', icon: '🧠', desc: 'Encuentra las parejas' },
            { name: 'Trivia', icon: '❓', desc: 'Responde preguntas' },
            { name: 'Puzzle', icon: '🧩', desc: 'Arma las piezas' },
            { name: 'Buscar', icon: '🔍', desc: 'Encuentra el objeto' }
        ];

        return games.map(game => `
            <div class="detail-card">
                <div class="detail-card-image">${game.icon}</div>
                <div class="detail-card-title">${game.name}</div>
                <div class="detail-card-desc">${game.desc}</div>
            </div>
        `).join('');
    }

    updateCategoryStatuses() {
        const categories = ['monuments', 'nature', 'food', 'culture', 'animals', 'games'];
        categories.forEach(cat => {
            const status = document.getElementById(`status-${cat}`);
            if (status) {
                status.textContent = '🔓';
            }
        });
    }

    markCategoryViewed(category) {
        // Mark as viewed in session
    }

    startRandomGame() {
        const games = ['memory', 'quiz', 'puzzle', 'match', 'dragdrop'];
        const randomGame = games[Math.floor(Math.random() * games.length)];
        this.gameEngine.startGame(randomGame, this.currentCountry);
    }

    exitGame() {
        this.showScreen('country-exploration');
    }

    replayGame() {
        this.gameEngine.replayLastGame();
    }

    nextAction() {
        this.closeModal('completion-modal');
        this.showSouvenirModal();
    }

    showSouvenirModal() {
        const modal = document.getElementById('souvenir-modal');
        document.getElementById('souvenir-photo').textContent = this.currentCountry.flag;
        document.getElementById('souvenir-text').textContent = `¡Recuerdo de ${this.currentCountry.name}!`;
        document.getElementById('souvenir-date').textContent = new Date().toLocaleDateString('es-ES', {
            year: 'numeric', month: 'long', day: 'numeric'
        });
        modal.classList.add('active');
    }

    openAIChat() {
        const modal = document.getElementById('ai-chat-modal');
        modal.classList.add('active');
        this.updateChatSuggestions();
    }

    closeAIChat() {
        this.closeModal('ai-chat-modal');
    }

    updateChatSuggestions() {
        if (!this.currentCountry) return;
        
        const suggestions = [
            `¿Qué idioma hablan en ${this.currentCountry.name}?`,
            `¿Cuál es la comida típica de ${this.currentCountry.name}?`,
            `¿Hay lugares turísticos en ${this.currentCountry.name}?`
        ];

        const container = document.getElementById('chat-suggestions');
        container.innerHTML = suggestions.map(s => 
            `<button class="suggestion-btn">${s}</button>`
        ).join('');

        container.querySelectorAll('.suggestion-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.getElementById('chat-input').value = btn.textContent;
                this.sendChatMessage();
            });
        });
    }

    async sendChatMessage() {
        const input = document.getElementById('chat-input');
        const message = input.value.trim();
        if (!message) return;

        this.addChatMessage(message, 'user');
        input.value = '';

        const response = await this.ai.getResponse(message, this.currentCountry);
        this.addChatMessage(response, 'ai');
    }

    addChatMessage(text, type) {
        const container = document.getElementById('chat-messages');
        const avatar = type === 'ai' ? '🤖' : this.player.avatar;
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `message message-${type}`;
        messageDiv.innerHTML = `
            <span class="msg-avatar">${avatar}</span>
            <div class="msg-bubble"><p>${text}</p></div>
        `;
        
        container.appendChild(messageDiv);
        container.scrollTop = container.scrollHeight;
    }

    openPassport() {
        this.passport.render();
        document.getElementById('passport-modal').classList.add('active');
    }

    openSettings() {
        document.getElementById('sound-toggle').checked = this.soundEnabled;
        document.getElementById('music-toggle').checked = this.musicEnabled;
        document.getElementById('difficulty-select').value = this.difficulty;
        
        document.querySelectorAll('.avatar-option').forEach(btn => {
            btn.classList.toggle('selected', btn.dataset.avatar === this.avatar);
        });

        document.getElementById('settings-modal').classList.add('active');
    }

    closeModal(modalId) {
        document.getElementById(modalId).classList.remove('active');
    }

    resetProgress() {
        if (confirm('¿Estás seguro de que quieres reiniciar todo tu progreso?')) {
            this.storage.clearAll();
            location.reload();
        }
    }

    addPoints(amount, source) {
        this.player.totalPoints += amount;
        this.storage.savePlayer(this.player);
        document.getElementById('total-points').textContent = this.player.totalPoints;
        document.getElementById('countries-visited').textContent = this.player.countriesVisited.length;
        
        this.checkAchievements();
    }

    completeCountryVisit() {
        const points = 100;
        this.addPoints(points, 'country_visit');
        
        const achievement = this.passport.checkForAchievement();
        
        document.getElementById('completion-icon').textContent = '🎊';
        document.getElementById('completion-title').textContent = '¡Felicidades!';
        document.getElementById('completion-message').textContent = `Has explorado ${this.currentCountry.name}`;
        document.getElementById('reward-points').textContent = `+${points}`;

        const newAchieveDiv = document.getElementById('new-achievement');
        if (achievement) {
            newAchieveDiv.style.display = 'flex';
            document.getElementById('achievement-name').textContent = achievement.name;
        } else {
            newAchieveDiv.style.display = 'none';
        }

        this.openModal('completion-modal');
    }

    checkAchievements() {
        const achievements = this.passport.checkForAchievement();
        // Handle new achievements
    }

    playSound(type) {
        if (!this.soundEnabled) return;
        this.audio.play(type);
    }

    openModal(modalId) {
        document.getElementById(modalId).classList.add('active');
    }
}

window.MiPrimerMapamundi = MiPrimerMapamundi;
const app = new MiPrimerMapamundi();
window.app = app;
