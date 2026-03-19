/**
 * SOUND MODULE
 * Manages audio effects and background music
 */

const SoundManager = {
    sounds: {},
    music: null,
    settings: null,

    /**
     * Initialize sound manager
     */
    init() {
        this.settings = StorageManager.getSettings();
        
        // Get audio elements
        this.sounds = {
            click: document.getElementById('soundClick'),
            success: document.getElementById('soundSuccess'),
            fail: document.getElementById('soundFail'),
            travel: document.getElementById('soundTravel')
        };

        this.music = document.getElementById('backgroundMusic');

        // Set initial volumes
        this.updateVolumes();

        // Start background music if enabled
        if (this.settings.music) {
            this.playMusic();
        }
    },

    /**
     * Update volumes based on settings
     */
    updateVolumes() {
        const volume = this.settings?.volume || 0.7;
        
        Object.values(this.sounds).forEach(sound => {
            if (sound) sound.volume = volume;
        });

        if (this.music) {
            this.music.volume = volume * 0.5; // Background music quieter
        }
    },

    /**
     * Play sound effect
     */
    play(soundName) {
        if (!this.settings?.sound) return;
        
        const sound = this.sounds[soundName];
        if (sound) {
            sound.currentTime = 0;
            sound.play().catch(e => console.log('Sound play failed:', e));
        }
    },

    /**
     * Play click sound
     */
    playClick() {
        this.play('click');
    },

    /**
     * Play success sound
     */
    playSuccess() {
        this.play('success');
    },

    /**
     * Play fail sound
     */
    playFail() {
        this.play('fail');
    },

    /**
     * Play travel sound
     */
    playTravel() {
        this.play('travel');
    },

    /**
     * Play background music
     */
    playMusic() {
        if (!this.settings?.music || !this.music) return;
        
        this.music.play().catch(e => {
            console.log('Music play failed (user interaction required):', e);
        });
    },

    /**
     * Pause background music
     */
    pauseMusic() {
        if (this.music) {
            this.music.pause();
        }
    },

    /**
     * Toggle sound effects
     */
    toggleSound(enabled) {
        this.settings.sound = enabled;
        StorageManager.updateSetting('sound', enabled);
    },

    /**
     * Toggle background music
     */
    toggleMusic(enabled) {
        this.settings.music = enabled;
        StorageManager.updateSetting('music', enabled);
        
        if (enabled) {
            this.playMusic();
        } else {
            this.pauseMusic();
        }
    },

    /**
     * Set volume (0-1)
     */
    setVolume(volume) {
        this.settings.volume = Math.max(0, Math.min(1, volume));
        StorageManager.updateSetting('volume', this.settings.volume);
        this.updateVolumes();
    }
};

// Initialize on load
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        SoundManager.init();
    });
}
