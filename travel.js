// Sistema de animación de viaje
class TravelManager {
    travelToCountry(countryId) {
        const country = COUNTRIES_DATA[countryId];
        
        // Mostrar pantalla de viaje
        this.showScreen('travel-screen');
        
        // Actualizar destino
        document.getElementById('travel-destination').textContent = 
            `Volando a ${country.name} ${country.flag}`;
        
        // Registrar visita
        progressManager.visitCountry(countryId);
        
        // Después de la animación, mostrar exploración
        setTimeout(() => {
            this.arriveAtCountry(countryId);
        }, 3500);
    }

    arriveAtCountry(countryId) {
        const country = COUNTRIES_DATA[countryId];
        
        // Actualizar pantalla de exploración
        document.getElementById('country-name').textContent = 
            `${country.flag} ${country.name}`;
        
        // Actualizar estrellas del país
        const stars = progressManager.getCountryStars(countryId);
        document.getElementById('country-stars').textContent = stars;
        
        // Cargar lugares
        this.loadPlaces(country);
        
        // Cargar juegos
        this.loadGames(countryId, country);
        
        // Mostrar pantalla de exploración
        this.showScreen('explore-screen');
    }

    loadPlaces(country) {
        const grid = document.getElementById('places-grid');
        grid.innerHTML = '';
        
        country.places.forEach(place => {
            const card = document.createElement('div');
            card.className = 'place-card';
            card.innerHTML = `
                <div class="place-image">${place.icon}</div>
                <div class="place-info">
                    <h3>${place.name}</h3>
                    <p>${place.description}</p>
                    <p style="margin-top: 0.5rem; font-style: italic; color: #4ECDC4;">
                        <strong>Dato curioso:</strong> ${place.fact}
                    </p>
                </div>
            `;
            
            card.addEventListener('click', () => {
                this.showPlaceDetail(place);
            });
            
            grid.appendChild(card);
        });
    }

    loadGames(countryId, country) {
        const grid = document.getElementById('games-grid');
        grid.innerHTML = '';
        
        const games = [
            { id: 'memory-flags', name: 'Memoria: Banderas', icon: '🎴' },
            { id: 'memory-capitals', name: 'Memoria: Capitales', icon: '🧠' },
            { id: 'maze', name: 'Laberinto', icon: '🌀' },
            { id: 'search', name: 'Búsqueda Visual', icon: '🔍' },
            { id: 'trivia', name: 'Trivia', icon: '❓' },
            { id: 'puzzle', name: 'Puzzle del Mapa', icon: '🧩' }
        ];
        
        games.forEach(game => {
            const card = document.createElement('div');
            card.className = 'game-card';
            
            if (progressManager.isGameCompleted(countryId, game.id)) {
                card.classList.add('completed');
            }
            
            card.innerHTML = `
                <div class="game-icon">${game.icon}</div>
                <div class="game-name">${game.name}</div>
            `;
            
            card.addEventListener('click', () => {
                this.startGame(countryId, game.id);
            });
            
            grid.appendChild(card);
        });
    }

    startGame(countryId, gameId) {
        this.showScreen('game-screen');
        gameEngine.startGame(countryId, gameId);
    }

    showPlaceDetail(place) {
        alert(`${place.icon} ${place.name}\n\n${place.description}\n\n${place.fact}`);
    }

    showScreen(screenId) {
        // Ocultar todas las pantallas
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        // Mostrar la pantalla solicitada
        document.getElementById(screenId).classList.add('active');
    }

    selectRandomCountry() {
        const countries = Object.keys(COUNTRIES_DATA);
        const randomIndex = Math.floor(Math.random() * countries.length);
        return countries[randomIndex];
    }
}

// Instancia global
const travelManager = new TravelManager();
