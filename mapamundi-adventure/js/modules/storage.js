/**
 * STORAGE MODULE
 * Manages localStorage for game progress, player data, and achievements
 */

const StorageManager = {
    // Storage keys
    KEYS: {
        PLAYER: 'mapamundi_player',
        PROGRESS: 'mapamundi_progress',
        ACHIEVEMENTS: 'mapamundi_achievements',
        SETTINGS: 'mapamundi_settings'
    },

    /**
     * Initialize default data structure
     */
    initialize() {
        if (!this.getPlayer()) {
            this.setPlayer({
                name: 'Explorador',
                avatar: 'default',
                age: '7-8',
                createdAt: new Date().toISOString()
            });
        }

        if (!this.getProgress()) {
            this.setProgress({
                visitedCountries: [],
                currentCountry: null,
                totalPoints: 0,
                stamps: [],
                gamesCompleted: []
            });
        }

        if (!this.getAchievements()) {
            this.setAchievements([]);
        }

        if (!this.getSettings()) {
            this.setSettings({
                sound: true,
                music: true,
                animations: true,
                volume: 0.7
            });
        }
    },

    /**
     * Get player data
     */
    getPlayer() {
        try {
            const data = localStorage.getItem(this.KEYS.PLAYER);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            console.error('Error getting player data:', e);
            return null;
        }
    },

    /**
     * Set player data
     */
    setPlayer(playerData) {
        try {
            localStorage.setItem(this.KEYS.PLAYER, JSON.stringify(playerData));
            return true;
        } catch (e) {
            console.error('Error setting player data:', e);
            return false;
        }
    },

    /**
     * Update player name
     */
    updatePlayerName(name) {
        const player = this.getPlayer();
        if (player) {
            player.name = name;
            this.setPlayer(player);
        }
    },

    /**
     * Get progress data
     */
    getProgress() {
        try {
            const data = localStorage.getItem(this.KEYS.PROGRESS);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            console.error('Error getting progress:', e);
            return null;
        }
    },

    /**
     * Set progress data
     */
    setProgress(progressData) {
        try {
            localStorage.setItem(this.KEYS.PROGRESS, JSON.stringify(progressData));
            return true;
        } catch (e) {
            console.error('Error setting progress:', e);
            return false;
        }
    },

    /**
     * Add visited country
     */
    addVisitedCountry(countryId) {
        const progress = this.getProgress();
        if (progress && !progress.visitedCountries.includes(countryId)) {
            progress.visitedCountries.push(countryId);
            this.setProgress(progress);
        }
    },

    /**
     * Add points
     */
    addPoints(points) {
        const progress = this.getProgress();
        if (progress) {
            progress.totalPoints += points;
            this.setProgress(progress);
            return progress.totalPoints;
        }
        return 0;
    },

    /**
     * Add stamp to passport
     */
    addStamp(countryId, countryName, flag) {
        const progress = this.getProgress();
        if (progress) {
            const stamp = {
                countryId,
                countryName,
                flag,
                date: new Date().toISOString()
            };
            progress.stamps.push(stamp);
            this.setProgress(progress);
        }
    },

    /**
     * Record completed game
     */
    addCompletedGame(countryId, gameId, score) {
        const progress = this.getProgress();
        if (progress) {
            progress.gamesCompleted.push({
                countryId,
                gameId,
                score,
                completedAt: new Date().toISOString()
            });
            this.setProgress(progress);
        }
    },

    /**
     * Get achievements
     */
    getAchievements() {
        try {
            const data = localStorage.getItem(this.KEYS.ACHIEVEMENTS);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            console.error('Error getting achievements:', e);
            return null;
        }
    },

    /**
     * Set achievements
     */
    setAchievements(achievements) {
        try {
            localStorage.setItem(this.KEYS.ACHIEVEMENTS, JSON.stringify(achievements));
            return true;
        } catch (e) {
            console.error('Error setting achievements:', e);
            return false;
        }
    },

    /**
     * Unlock achievement
     */
    unlockAchievement(achievementId) {
        const achievements = this.getAchievements();
        if (achievements) {
            const achievement = {
                id: achievementId,
                unlockedAt: new Date().toISOString()
            };
            achievements.push(achievement);
            this.setAchievements(achievements);
            return true;
        }
        return false;
    },

    /**
     * Check if achievement is unlocked
     */
    isAchievementUnlocked(achievementId) {
        const achievements = this.getAchievements();
        return achievements ? achievements.some(a => a.id === achievementId) : false;
    },

    /**
     * Get settings
     */
    getSettings() {
        try {
            const data = localStorage.getItem(this.KEYS.SETTINGS);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            console.error('Error getting settings:', e);
            return null;
        }
    },

    /**
     * Set settings
     */
    setSettings(settings) {
        try {
            localStorage.setItem(this.KEYS.SETTINGS, JSON.stringify(settings));
            return true;
        } catch (e) {
            console.error('Error setting settings:', e);
            return false;
        }
    },

    /**
     * Update specific setting
     */
    updateSetting(key, value) {
        const settings = this.getSettings();
        if (settings) {
            settings[key] = value;
            this.setSettings(settings);
        }
    },

    /**
     * Export all data
     */
    exportData() {
        return {
            player: this.getPlayer(),
            progress: this.getProgress(),
            achievements: this.getAchievements(),
            settings: this.getSettings(),
            exportedAt: new Date().toISOString()
        };
    },

    /**
     * Import data
     */
    importData(data) {
        try {
            if (data.player) this.setPlayer(data.player);
            if (data.progress) this.setProgress(data.progress);
            if (data.achievements) this.setAchievements(data.achievements);
            if (data.settings) this.setSettings(data.settings);
            return true;
        } catch (e) {
            console.error('Error importing data:', e);
            return false;
        }
    },

    /**
     * Reset all data
     */
    resetAll() {
        if (confirm('¿Estás seguro de que quieres borrar todo tu progreso? Esta acción no se puede deshacer.')) {
            Object.values(this.KEYS).forEach(key => {
                localStorage.removeItem(key);
            });
            this.initialize();
            return true;
        }
        return false;
    }
};

// Initialize storage on load
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        StorageManager.initialize();
    });
}
