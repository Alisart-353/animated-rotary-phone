// Sistema de progreso y persistencia
class ProgressManager {
    constructor() {
        this.data = this.loadProgress();
    }

    loadProgress() {
        const saved = localStorage.getItem('mapamundi_progress');
        if (saved) {
            return JSON.parse(saved);
        }
        
        return {
            countriesVisited: [],
            gamesCompleted: [],
            totalStars: 0,
            triviaCorrect: 0,
            questionsAsked: 0,
            achievements: [],
            countryProgress: {}
        };
    }

    saveProgress() {
        localStorage.setItem('mapamundi_progress', JSON.stringify(this.data));
    }

    visitCountry(countryId) {
        if (!this.data.countriesVisited.includes(countryId)) {
            this.data.countriesVisited.push(countryId);
            this.saveProgress();
            this.checkAchievements();
        }
    }

    completeGame(countryId, gameId) {
        const gameKey = `${countryId}_${gameId}`;
        if (!this.data.gamesCompleted.includes(gameKey)) {
            this.data.gamesCompleted.push(gameKey);
            this.addStars(1);
            this.saveProgress();
            this.checkAchievements();
        }
    }

    addStars(amount) {
        this.data.totalStars += amount;
        this.saveProgress();
        this.updateStarsDisplay();
    }

    updateStarsDisplay() {
        const display = document.getElementById('total-stars');
        if (display) {
            display.textContent = this.data.totalStars;
        }
    }

    incrementTriviaCorrect() {
        this.data.triviaCorrect++;
        this.saveProgress();
        this.checkAchievements();
    }

    incrementQuestionsAsked() {
        this.data.questionsAsked++;
        this.saveProgress();
        this.checkAchievements();
    }

    getCountryStars(countryId) {
        return this.data.gamesCompleted.filter(g => g.startsWith(countryId)).length;
    }

    isGameCompleted(countryId, gameId) {
        return this.data.gamesCompleted.includes(`${countryId}_${gameId}`);
    }

    checkAchievements() {
        ACHIEVEMENTS.forEach(achievement => {
            if (!this.data.achievements.includes(achievement.id)) {
                if (achievement.condition(this.data)) {
                    this.unlockAchievement(achievement.id);
                }
            }
        });
    }

    unlockAchievement(achievementId) {
        this.data.achievements.push(achievementId);
        this.saveProgress();
        this.showAchievementNotification(achievementId);
    }

    showAchievementNotification(achievementId) {
        const achievement = ACHIEVEMENTS.find(a => a.id === achievementId);
        if (!achievement) return;

        const notification = document.createElement('div');
        notification.className = 'achievement-notification';
        notification.innerHTML = `
            <div class="achievement-popup">
                <div class="achievement-icon">${achievement.icon}</div>
                <div class="achievement-details">
                    <h4>Logro Desbloqueado</h4>
                    <p>${achievement.name}</p>
                </div>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 500);
        }, 3000);
    }

    getStats() {
        return {
            countriesVisited: this.data.countriesVisited.length,
            gamesCompleted: this.data.gamesCompleted.length,
            achievements: this.data.achievements.length,
            totalStars: this.data.totalStars
        };
    }

    getStamps() {
        return this.data.countriesVisited.map(countryId => {
            const country = COUNTRIES_DATA[countryId];
            return {
                id: countryId,
                name: country.name,
                flag: country.flag,
                stars: this.getCountryStars(countryId)
            };
        });
    }

    getUnlockedAchievements() {
        return ACHIEVEMENTS.filter(a => this.data.achievements.includes(a.id));
    }
}

// CSS para notificaciones de logros
const achievementStyles = document.createElement('style');
achievementStyles.textContent = `
    .achievement-notification {
        position: fixed;
        top: 100px;
        right: -400px;
        z-index: 10000;
        transition: right 0.5s ease;
    }
    
    .achievement-notification.show {
        right: 20px;
    }
    
    .achievement-popup {
        background: linear-gradient(135deg, #FFE66D, #FF6B6B);
        padding: 1.5rem;
        border-radius: 15px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        gap: 1rem;
        min-width: 300px;
        color: white;
    }
    
    .achievement-icon {
        font-size: 3rem;
    }
    
    .achievement-details h4 {
        margin: 0 0 0.25rem 0;
        font-size: 0.9rem;
        opacity: 0.9;
    }
    
    .achievement-details p {
        margin: 0;
        font-size: 1.2rem;
        font-weight: bold;
    }
`;
document.head.appendChild(achievementStyles);

// Instancia global
const progressManager = new ProgressManager();
