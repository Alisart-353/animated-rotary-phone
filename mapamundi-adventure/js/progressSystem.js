/**
 * 📊 Sistema de Progreso y Logros
 * Gestiona el progreso del usuario, puntos, países visitados y logros
 */

class ProgressSystem {
    constructor() {
        this.data = this.loadProgress();
        this.trophies = this.initializeTrophies();
    }

    // Inicializar datos de progreso
    loadProgress() {
        const saved = localStorage.getItem('mapamundi_progress');
        if (saved) {
            return JSON.parse(saved);
        }
        
        return {
            totalPoints: 0,
            countriesVisited: [],
            gamesCompleted: [],
            stamps: [],
            achievements: [],
            currentStreak: 0,
            lastVisit: null,
            preferences: {
                difficulty: 'medium',
                soundEnabled: true,
                musicEnabled: true
            }
        };
    }

    // Guardar progreso
    saveProgress() {
        localStorage.setItem('mapamundi_progress', JSON.stringify(this.data));
    }

    // Agregar puntos
    addPoints(points, reason = '') {
        this.data.totalPoints += points;
        this.saveProgress();
        this.checkAchievements();
        
        // Mostrar feedback visual
        this.showPointsAnimation(points, reason);
    }

    // Marcar país como visitado
    visitCountry(countryId, countryData) {
        if (!this.data.countriesVisited.includes(countryId)) {
            this.data.countriesVisited.push(countryId);
            
            // Agregar sello al pasaporte
            this.data.stamps.push({
                country: countryId,
                flag: countryData.flag,
                name: countryData.name,
                date: new Date().toISOString(),
                points: 0
            });
            
            this.saveProgress();
            this.checkAchievements();
        }
    }

    // Completar juego
    completeGame(countryId, gameName, score) {
        const gameId = `${countryId}_${gameName}`;
        
        if (!this.data.gamesCompleted.find(g => g.id === gameId)) {
            this.data.gamesCompleted.push({
                id: gameId,
                country: countryId,
                game: gameName,
                score: score,
                date: new Date().toISOString()
            });
        }
        
        // Actualizar puntos del país
        const stamp = this.data.stamps.find(s => s.country === countryId);
        if (stamp) {
            stamp.points += score;
        }
        
        this.addPoints(score, `¡${gameName} completado!`);
        this.saveProgress();
    }

    // Obtener estadísticas
    getStats() {
        return {
            totalPoints: this.data.totalPoints,
            countriesVisited: this.data.countriesVisited.length,
            gamesCompleted: this.data.gamesCompleted.length,
            achievements: this.data.achievements.length,
            currentStreak: this.data.currentStreak
        };
    }

    // Inicializar logros/trofeos
    initializeTrophies() {
        return [
            {
                id: 'first_country',
                name: 'Primer Viaje',
                description: 'Visita tu primer país',
                icon: '🌍',
                condition: () => this.data.countriesVisited.length >= 1,
                points: 50
            },
            {
                id: 'explorer',
                name: 'Explorador',
                description: 'Visita 5 países',
                icon: '🗺️',
                condition: () => this.data.countriesVisited.length >= 5,
                points: 200
            },
            {
                id: 'world_traveler',
                name: 'Trotamundos',
                description: 'Visita 10 países',
                icon: '✈️',
                condition: () => this.data.countriesVisited.length >= 10,
                points: 500
            },
            {
                id: 'first_game',
                name: 'Primer Juego',
                description: 'Completa tu primer juego',
                icon: '🎮',
                condition: () => this.data.gamesCompleted.length >= 1,
                points: 30
            },
            {
                id: 'game_master',
                name: 'Maestro de Juegos',
                description: 'Completa 20 juegos',
                icon: '🏆',
                condition: () => this.data.gamesCompleted.length >= 20,
                points: 300
            },
            {
                id: 'point_collector',
                name: 'Coleccionista',
                description: 'Alcanza 1000 puntos',
                icon: '⭐',
                condition: () => this.data.totalPoints >= 1000,
                points: 100
            },
            {
                id: 'super_star',
                name: 'Súper Estrella',
                description: 'Alcanza 5000 puntos',
                icon: '🌟',
                condition: () => this.data.totalPoints >= 5000,
                points: 500
            },
            {
                id: 'memory_expert',
                name: 'Experto en Memoria',
                description: 'Completa 10 juegos de memoria',
                icon: '🧠',
                condition: () => this.data.gamesCompleted.filter(g => g.game.includes('memory')).length >= 10,
                points: 150
            },
            {
                id: 'trivia_master',
                name: 'Maestro del Trivia',
                description: 'Completa 15 trivias',
                icon: '❓',
                condition: () => this.data.gamesCompleted.filter(g => g.game === 'trivia').length >= 15,
                points: 200
            },
            {
                id: 'perfect_score',
                name: 'Puntuación Perfecta',
                description: 'Obtén 100 puntos en un juego',
                icon: '💯',
                condition: () => this.data.gamesCompleted.some(g => g.score >= 100),
                points: 100
            }
        ];
    }

    // Verificar y desbloquear logros
    checkAchievements() {
        let newAchievements = [];
        
        this.trophies.forEach(trophy => {
            if (!this.data.achievements.includes(trophy.id) && trophy.condition()) {
                this.data.achievements.push(trophy.id);
                newAchievements.push(trophy);
                this.addPoints(trophy.points, `¡Logro desbloqueado: ${trophy.name}!`);
            }
        });
        
        if (newAchievements.length > 0) {
            this.saveProgress();
            this.showAchievementUnlocked(newAchievements);
        }
    }

    // Mostrar animación de puntos
    showPointsAnimation(points, reason) {
        const animation = document.createElement('div');
        animation.className = 'points-animation';
        animation.innerHTML = `
            <div class="points-popup">
                <div class="points-value">+${points}</div>
                ${reason ? `<div class="points-reason">${reason}</div>` : ''}
            </div>
        `;
        
        document.body.appendChild(animation);
        
        setTimeout(() => {
            animation.remove();
        }, 2000);
    }

    // Mostrar logro desbloqueado
    showAchievementUnlocked(achievements) {
        achievements.forEach((achievement, index) => {
            setTimeout(() => {
                const notification = document.createElement('div');
                notification.className = 'achievement-notification';
                notification.innerHTML = `
                    <div class="achievement-content">
                        <div class="achievement-icon">${achievement.icon}</div>
                        <div class="achievement-text">
                            <div class="achievement-title">¡Logro Desbloqueado!</div>
                            <div class="achievement-name">${achievement.name}</div>
                            <div class="achievement-desc">${achievement.description}</div>
                        </div>
                    </div>
                `;
                
                document.body.appendChild(notification);
                
                setTimeout(() => {
                    notification.classList.add('show');
                }, 100);
                
                setTimeout(() => {
                    notification.classList.remove('show');
                    setTimeout(() => notification.remove(), 300);
                }, 4000);
            }, index * 500);
        });
    }

    // Obtener nivel basado en puntos
    getLevel() {
        const points = this.data.totalPoints;
        if (points < 100) return { level: 1, name: 'Explorador Novato', next: 100 };
        if (points < 500) return { level: 2, name: 'Viajero Curioso', next: 500 };
        if (points < 1000) return { level: 3, name: 'Aventurero', next: 1000 };
        if (points < 2500) return { level: 4, name: 'Trotamundos', next: 2500 };
        if (points < 5000) return { level: 5, name: 'Explorador Experto', next: 5000 };
        return { level: 6, name: 'Maestro Mundial', next: null };
    }

    // Reiniciar progreso (para desarrollo/testing)
    reset() {
        if (confirm('¿Estás seguro de que quieres reiniciar todo tu progreso?')) {
            localStorage.removeItem('mapamundi_progress');
            this.data = this.loadProgress();
            location.reload();
        }
    }

    // Exportar progreso (para compartir o backup)
    export() {
        const dataStr = JSON.stringify(this.data, null, 2);
        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `mapamundi_progreso_${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        
        URL.revokeObjectURL(url);
    }

    // Importar progreso
    import(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const imported = JSON.parse(e.target.result);
                this.data = imported;
                this.saveProgress();
                alert('¡Progreso importado exitosamente!');
                location.reload();
            } catch (error) {
                alert('Error al importar el progreso. Verifica el archivo.');
            }
        };
        reader.readAsText(file);
    }
}

// Agregar estilos para las animaciones
const styles = document.createElement('style');
styles.textContent = `
.points-animation {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 9999;
    pointer-events: none;
}

.points-popup {
    background: linear-gradient(135deg, #FFE66D 0%, #FFD93D 100%);
    padding: 20px 40px;
    border-radius: 20px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.3);
    animation: pointsPop 2s ease-out forwards;
    text-align: center;
}

.points-value {
    font-size: 3rem;
    font-weight: 700;
    color: #2D3142;
}

.points-reason {
    font-size: 1.2rem;
    font-weight: 600;
    color: #2D3142;
    margin-top: 10px;
}

@keyframes pointsPop {
    0% {
        opacity: 0;
        transform: scale(0.5) translateY(0);
    }
    50% {
        opacity: 1;
        transform: scale(1.2) translateY(-20px);
    }
    100% {
        opacity: 0;
        transform: scale(0.8) translateY(-100px);
    }
}

.achievement-notification {
    position: fixed;
    top: 20px;
    right: -400px;
    z-index: 9999;
    transition: right 0.3s ease;
}

.achievement-notification.show {
    right: 20px;
}

.achievement-content {
    background: linear-gradient(135deg, #A28CE8 0%, #8B7AC7 100%);
    padding: 20px;
    border-radius: 20px;
    display: flex;
    gap: 15px;
    align-items: center;
    box-shadow: 0 8px 32px rgba(0,0,0,0.3);
    color: white;
    min-width: 300px;
}

.achievement-icon {
    font-size: 3rem;
    background: rgba(255,255,255,0.2);
    width: 70px;
    height: 70px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
}

.achievement-text {
    flex: 1;
}

.achievement-title {
    font-size: 0.9rem;
    opacity: 0.9;
    margin-bottom: 5px;
}

.achievement-name {
    font-size: 1.3rem;
    font-weight: 700;
    margin-bottom: 5px;
}

.achievement-desc {
    font-size: 0.9rem;
    opacity: 0.8;
}
`;
document.head.appendChild(styles);
