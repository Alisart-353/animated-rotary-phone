/**
 * ANIMATIONS MODULE
 * Manages screen transitions and animated elements
 */

const AnimationManager = {
    currentScreen: 'homeScreen',
    animationsEnabled: true,

    /**
     * Initialize animation manager
     */
    init() {
        const settings = StorageManager.getSettings();
        this.animationsEnabled = settings?.animations !== false;
    },

    /**
     * Show screen with animation
     */
    showScreen(screenId) {
        // Hide current screen
        const currentScreen = document.getElementById(this.currentScreen);
        if (currentScreen) {
            currentScreen.classList.remove('active');
        }

        // Show new screen
        const newScreen = document.getElementById(screenId);
        if (newScreen) {
            setTimeout(() => {
                newScreen.classList.add('active');
            }, this.animationsEnabled ? 100 : 0);
        }

        this.currentScreen = screenId;
        SoundManager.playClick();
    },

    /**
     * Animate airplane travel
     */
    animateAirplaneTravel(startX, startY, endX, endY, callback) {
        const airplane = document.getElementById('airplane');
        if (!airplane) return;

        airplane.classList.remove('hidden');
        airplane.style.left = startX + '%';
        airplane.style.top = startY + '%';

        SoundManager.playTravel();

        // Calculate angle for rotation
        const angle = Math.atan2(endY - startY, endX - startX) * (180 / Math.PI);
        airplane.style.transform = `rotate(${angle}deg)`;

        // Animate to destination
        setTimeout(() => {
            airplane.style.left = endX + '%';
            airplane.style.top = endY + '%';

            setTimeout(() => {
                airplane.classList.add('hidden');
                if (callback) callback();
            }, 1500);
        }, 100);
    },

    /**
     * Show loading screen
     */
    showLoading() {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.classList.remove('hidden');
        }
    },

    /**
     * Hide loading screen
     */
    hideLoading() {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
            }, 1000);
        }
    },

    /**
     * Bounce animation
     */
    bounce(element) {
        if (!this.animationsEnabled) return;
        
        if (typeof element === 'string') {
            element = document.getElementById(element);
        }
        
        if (element) {
            element.classList.add('bounce');
            setTimeout(() => {
                element.classList.remove('bounce');
            }, 1000);
        }
    },

    /**
     * Shake animation (for errors)
     */
    shake(element) {
        if (!this.animationsEnabled) return;
        
        if (typeof element === 'string') {
            element = document.getElementById(element);
        }
        
        if (element) {
            element.classList.add('shake');
            setTimeout(() => {
                element.classList.remove('shake');
            }, 500);
        }
    },

    /**
     * Pulse animation
     */
    pulse(element) {
        if (!this.animationsEnabled) return;
        
        if (typeof element === 'string') {
            element = document.getElementById(element);
        }
        
        if (element) {
            element.classList.add('pulse');
        }
    },

    /**
     * Stop pulse animation
     */
    stopPulse(element) {
        if (typeof element === 'string') {
            element = document.getElementById(element);
        }
        
        if (element) {
            element.classList.remove('pulse');
        }
    },

    /**
     * Toggle animations setting
     */
    toggleAnimations(enabled) {
        this.animationsEnabled = enabled;
        StorageManager.updateSetting('animations', enabled);
    },

    /**
     * Confetti animation for achievements
     */
    showConfetti() {
        if (!this.animationsEnabled) return;
        
        // Simple confetti effect using emojis
        const emojis = ['🎉', '⭐', '🎊', '✨', '🌟'];
        const container = document.body;

        for (let i = 0; i < 20; i++) {
            const confetti = document.createElement('div');
            confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-50px';
            confetti.style.fontSize = '2rem';
            confetti.style.zIndex = '10000';
            confetti.style.pointerEvents = 'none';
            confetti.style.animation = `fall ${2 + Math.random() * 2}s linear`;
            
            container.appendChild(confetti);

            setTimeout(() => {
                confetti.remove();
            }, 4000);
        }
    }
};

// Add CSS for confetti animation
if (typeof document !== 'undefined') {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fall {
            to {
                transform: translateY(100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    document.addEventListener('DOMContentLoaded', () => {
        AnimationManager.init();
    });
}
