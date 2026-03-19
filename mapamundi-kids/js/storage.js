// 🌍 Storage.js - Sistema de almacenamiento local y gestión de progreso

const storage = {
    // Claves de almacenamiento
    keys: {
        PROGRESS: 'mapamundi_progress',
        SETTINGS: 'mapamundi_settings',
        ACHIEVEMENTS: 'mapamundi_achievements'
    },
    
    // Inicializar progreso del jugador
    initProgress() {
        const defaultProgress = {
            playerName: 'Explorador',
            level: 1,
            totalPoints: 0,
            countriesVisited: [],
            currentCountry: null,
            
            // Estadísticas de juegos
            gamesPlayed: {
                memory: 0,
                maze: 0,
                findIt: 0,
                puzzle: 0,
                trivia: 0
            },
            
            gamesCompleted: {
                memory: 0,
                maze: 0,
                findIt: 0,
                puzzle: 0,
                trivia: 0
            },
            
            // Logros específicos
            triviaCorrect: 0,
            triviaTotal: 0,
            objectsFound: 0,
            perfectGames: 0,
            
            // Sellos de países
            stamps: [],
            
            // Logros desbloqueados
            unlockedAchievements: [],
            
            // Configuración
            soundEnabled: true,
            musicEnabled: true,
            difficulty: 'normal', // easy, normal, hard
            
            // Fecha de creación
            createdAt: new Date().toISOString(),
            lastPlayed: new Date().toISOString()
        };
        
        const saved = this.getProgress();
        return saved || this.saveProgress(defaultProgress);
    },
    
    // Obtener progreso
    getProgress() {
        try {
            const data = localStorage.getItem(this.keys.PROGRESS);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Error loading progress:', error);
            return null;
        }
    },
    
    // Guardar progreso
    saveProgress(progress) {
        try {
            progress.lastPlayed = new Date().toISOString();
            localStorage.setItem(this.keys.PROGRESS, JSON.stringify(progress));
            return progress;
        } catch (error) {
            console.error('Error saving progress:', error);
            return progress;
        }
    },
    
    // Actualizar progreso
    updateProgress(updates) {
        const current = this.getProgress() || this.initProgress();
        const updated = { ...current, ...updates };
        return this.saveProgress(updated);
    },
    
    // Agregar puntos
    addPoints(points) {
        const progress = this.getProgress();
        progress.totalPoints += points;
        
        // Calcular nivel basado en puntos
        progress.level = Math.floor(progress.totalPoints / 1000) + 1;
        
        return this.saveProgress(progress);
    },
    
    // Marcar país como visitado
    visitCountry(countryId) {
        const progress = this.getProgress();
        
        if (!progress.countriesVisited.includes(countryId)) {
            progress.countriesVisited.push(countryId);
            
            // Agregar sello
            progress.stamps.push({
                countryId,
                date: new Date().toISOString(),
                emoji: countriesData[countryId].emoji
            });
            
            // Puntos por visitar nuevo país
            progress.totalPoints += 200;
        }
        
        progress.currentCountry = countryId;
        
        return this.saveProgress(progress);
    },
    
    // Registrar juego completado
    completeGame(gameType, score, perfect = false) {
        const progress = this.getProgress();
        
        progress.gamesPlayed[gameType] = (progress.gamesPlayed[gameType] || 0) + 1;
        progress.gamesCompleted[gameType] = (progress.gamesCompleted[gameType] || 0) + 1;
        
        if (perfect) {
            progress.perfectGames += 1;
        }
        
        progress.totalPoints += score;
        
        this.saveProgress(progress);
        this.checkAchievements();
        
        return progress;
    },
    
    // Verificar y desbloquear logros
    checkAchievements() {
        const progress = this.getProgress();
        const newAchievements = [];
        
        achievements.forEach(achievement => {
            // Si ya está desbloqueado, saltar
            if (progress.unlockedAchievements.includes(achievement.id)) {
                return;
            }
            
            // Verificar condición
            if (achievement.condition(progress)) {
                progress.unlockedAchievements.push(achievement.id);
                progress.totalPoints += achievement.points;
                newAchievements.push(achievement);
            }
        });
        
        if (newAchievements.length > 0) {
            this.saveProgress(progress);
            
            // Mostrar notificación de logros
            newAchievements.forEach(achievement => {
                game.showNotification(
                    `🏆 ¡Logro Desbloqueado!\n${achievement.name}\n+${achievement.points} puntos`,
                    'success'
                );
            });
        }
        
        return newAchievements;
    },
    
    // Obtener logros desbloqueados
    getUnlockedAchievements() {
        const progress = this.getProgress();
        return achievements.filter(a => 
            progress.unlockedAchievements.includes(a.id)
        );
    },
    
    // Obtener logros bloqueados
    getLockedAchievements() {
        const progress = this.getProgress();
        return achievements.filter(a => 
            !progress.unlockedAchievements.includes(a.id)
        );
    },
    
    // Verificar si un país está desbloqueado
    isCountryUnlocked(countryId) {
        const progress = this.getProgress();
        const country = countriesData[countryId];
        
        // El primer país siempre está desbloqueado
        if (country.unlocked) return true;
        
        // Desbloquear países según progreso
        const visitedCount = progress.countriesVisited.length;
        const countryIndex = Object.keys(countriesData).indexOf(countryId);
        
        // Desbloquear un país nuevo cada 2 países visitados
        return countryIndex <= Math.floor(visitedCount / 2) + 1;
    },
    
    // Resetear progreso (para desarrollo/testing)
    resetProgress() {
        if (confirm('¿Estás seguro de que quieres borrar todo tu progreso?')) {
            localStorage.removeItem(this.keys.PROGRESS);
            localStorage.removeItem(this.keys.ACHIEVEMENTS);
            location.reload();
        }
    },
    
    // Exportar progreso (para respaldo)
    exportProgress() {
        const progress = this.getProgress();
        const dataStr = JSON.stringify(progress, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `mapamundi_backup_${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        URL.revokeObjectURL(url);
    },
    
    // Importar progreso
    importProgress(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const progress = JSON.parse(e.target.result);
                this.saveProgress(progress);
                alert('¡Progreso importado exitosamente!');
                location.reload();
            } catch (error) {
                alert('Error al importar el archivo. Verifica que sea válido.');
                console.error(error);
            }
        };
        reader.readAsText(file);
    },
    
    // Obtener estadísticas del jugador
    getStats() {
        const progress = this.getProgress();
        
        return {
            totalGames: Object.values(progress.gamesPlayed).reduce((a, b) => a + b, 0),
            totalCompleted: Object.values(progress.gamesCompleted).reduce((a, b) => a + b, 0),
            successRate: progress.triviaTotal > 0 
                ? Math.round((progress.triviaCorrect / progress.triviaTotal) * 100) 
                : 0,
            explorationRate: Math.round(
                (progress.countriesVisited.length / Object.keys(countriesData).length) * 100
            ),
            achievementRate: Math.round(
                (progress.unlockedAchievements.length / achievements.length) * 100
            )
        };
    }
};

// Inicializar storage al cargar
document.addEventListener('DOMContentLoaded', () => {
    storage.initProgress();
});
