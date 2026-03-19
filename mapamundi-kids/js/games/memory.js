// 🎴 Memory.js - Juegos de Memoria (Banderas y Capitales)

const games = {
    memory: {
        currentGame: null,
        flippedCards: [],
        matchedPairs: 0,
        moves: 0,
        timer: null,
        startTime: null,
        
        // Iniciar juego de memoria de banderas
        startFlagsGame(countryId) {
            this.currentGame = 'flags';
            this.reset();
            
            // Seleccionar 6 países (incluyendo el actual)
            const currentCountry = countriesData[countryId];
            const otherCountries = memoryPairs.flags
                .filter(p => p.country !== currentCountry.name)
                .sort(() => Math.random() - 0.5)
                .slice(0, 5);
            
            const selectedPairs = [
                { country: currentCountry.name, flag: currentCountry.emoji },
                ...otherCountries
            ];
            
            // Crear pares de cartas
            const cards = [];
            selectedPairs.forEach((pair, index) => {
                cards.push(
                    { id: index * 2, type: 'flag', content: pair.flag, match: index },
                    { id: index * 2 + 1, type: 'country', content: pair.country, match: index }
                );
            });
            
            // Mezclar cartas
            cards.sort(() => Math.random() - 0.5);
            
            this.renderMemoryGrid(cards, 'memoryGrid');
            this.startTimer('memoryTime');
            
            game.showScreen('memoryFlagsScreen');
        },
        
        // Iniciar juego de memoria de capitales
        startCapitalsGame(countryId) {
            this.currentGame = 'capitals';
            this.reset();
            
            // Seleccionar 6 países
            const currentCountry = countriesData[countryId];
            const otherCountries = memoryPairs.capitals
                .filter(p => p.country !== currentCountry.name)
                .sort(() => Math.random() - 0.5)
                .slice(0, 5);
            
            const selectedPairs = [
                { country: currentCountry.name, capital: currentCountry.capital },
                ...otherCountries
            ];
            
            // Crear pares de cartas
            const cards = [];
            selectedPairs.forEach((pair, index) => {
                cards.push(
                    { id: index * 2, type: 'country', content: pair.country, match: index },
                    { id: index * 2 + 1, type: 'capital', content: pair.capital, match: index }
                );
            });
            
            cards.sort(() => Math.random() - 0.5);
            
            this.renderMemoryGrid(cards, 'capitalGrid');
            this.startTimer('capitalTime');
            
            game.showScreen('memoryCapitalsScreen');
        },
        
        // Renderizar grid de memoria
        renderMemoryGrid(cards, gridId) {
            const grid = document.getElementById(gridId);
            grid.innerHTML = '';
            
            cards.forEach(card => {
                const cardElement = document.createElement('div');
                cardElement.className = 'memory-card';
                cardElement.dataset.id = card.id;
                cardElement.dataset.match = card.match;
                
                cardElement.innerHTML = `
                    <div class="card-front">❓</div>
                    <div class="card-back">
                        ${card.type === 'flag' 
                            ? `<div style="font-size: 3rem">${card.content}</div>`
                            : `<div class="card-text">${card.content}</div>`
                        }
                    </div>
                `;
                
                cardElement.addEventListener('click', () => this.flipCard(cardElement, card));
                grid.appendChild(cardElement);
            });
        },
        
        // Voltear carta
        flipCard(cardElement, cardData) {
            // No permitir más de 2 cartas volteadas
            if (this.flippedCards.length >= 2) return;
            
            // No permitir voltear carta ya volteada
            if (cardElement.classList.contains('flipped')) return;
            
            // No permitir voltear carta ya emparejada
            if (cardElement.classList.contains('matched')) return;
            
            // Voltear carta
            cardElement.classList.add('flipped');
            this.flippedCards.push({ element: cardElement, data: cardData });
            
            // Si hay 2 cartas volteadas, verificar match
            if (this.flippedCards.length === 2) {
                this.moves++;
                this.updateMoves();
                
                setTimeout(() => this.checkMatch(), 800);
            }
        },
        
        // Verificar si hay match
        checkMatch() {
            const [card1, card2] = this.flippedCards;
            
            if (card1.data.match === card2.data.match) {
                // ¡Match!
                card1.element.classList.add('matched');
                card2.element.classList.add('matched');
                
                this.matchedPairs++;
                
                // Sonido de éxito
                game.playSound('success');
                
                // Verificar si completó el juego
                if (this.matchedPairs === 6) {
                    setTimeout(() => this.completeGame(), 500);
                }
            } else {
                // No match, voltear de vuelta
                card1.element.classList.remove('flipped');
                card2.element.classList.remove('flipped');
                
                game.playSound('error');
            }
            
            this.flippedCards = [];
        },
        
        // Completar juego
        completeGame() {
            clearInterval(this.timer);
            
            const timeElapsed = Math.floor((Date.now() - this.startTime) / 1000);
            
            // Calcular puntuación
            const baseScore = 100;
            const timeBonus = Math.max(0, 100 - timeElapsed);
            const movesBonus = Math.max(0, 50 - this.moves * 5);
            const totalScore = baseScore + timeBonus + movesBonus;
            
            // Verificar si es perfecto (mínimo de movimientos = 6)
            const isPerfect = this.moves === 6;
            
            // Guardar progreso
            storage.completeGame('memory', totalScore, isPerfect);
            
            // Mostrar resultado
            game.showNotification(
                `🎉 ¡Completado!\n⭐ ${totalScore} puntos\n⏱️ ${timeElapsed}s\n🎯 ${this.moves} movimientos`,
                'success'
            );
            
            setTimeout(() => {
                game.exitGame();
            }, 2000);
        },
        
        // Actualizar contador de movimientos
        updateMoves() {
            const screenId = this.currentGame === 'flags' ? 'memoryMoves' : 'capitalMoves';
            document.getElementById(screenId).textContent = this.moves;
        },
        
        // Iniciar temporizador
        startTimer(elementId) {
            this.startTime = Date.now();
            this.timer = setInterval(() => {
                const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
                document.getElementById(elementId).textContent = elapsed;
            }, 1000);
        },
        
        // Resetear juego
        reset() {
            this.flippedCards = [];
            this.matchedPairs = 0;
            this.moves = 0;
            if (this.timer) clearInterval(this.timer);
            this.startTime = null;
        }
    }
};
