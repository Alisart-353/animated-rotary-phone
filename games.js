// Sistema de juegos educativos
class GameEngine {
    constructor() {
        this.currentGame = null;
        this.currentCountry = null;
        this.gameTimer = null;
        this.gameTime = 0;
    }

    startGame(countryId, gameType) {
        this.currentCountry = countryId;
        this.currentGame = gameType;
        this.gameTime = 0;
        
        const country = COUNTRIES_DATA[countryId];
        const gameContainer = document.getElementById('game-container');
        const gameTitle = document.getElementById('game-title');
        
        // Actualizar título
        const gameTitles = {
            'memory-flags': 'Memoria: Banderas y Países',
            'memory-capitals': 'Memoria: Países y Capitales',
            'maze': 'Laberinto Cultural',
            'search': 'Búsqueda Visual',
            'trivia': 'Trivia del País',
            'puzzle': 'Puzzle del Mapa'
        };
        gameTitle.textContent = gameTitles[gameType] || 'Juego';
        
        // Limpiar contenedor
        gameContainer.innerHTML = '';
        
        // Iniciar temporizador
        this.startTimer();
        
        // Cargar juego específico
        switch(gameType) {
            case 'memory-flags':
                this.loadMemoryGame(country, 'flags');
                break;
            case 'memory-capitals':
                this.loadMemoryGame(country, 'capitals');
                break;
            case 'maze':
                this.loadMazeGame(country);
                break;
            case 'search':
                this.loadSearchGame(country);
                break;
            case 'trivia':
                this.loadTriviaGame(country);
                break;
            case 'puzzle':
                this.loadPuzzleGame(country);
                break;
        }
    }

    startTimer() {
        const timerDisplay = document.getElementById('game-time');
        this.gameTimer = setInterval(() => {
            this.gameTime++;
            timerDisplay.textContent = this.gameTime;
        }, 1000);
    }

    stopTimer() {
        if (this.gameTimer) {
            clearInterval(this.gameTimer);
            this.gameTimer = null;
        }
    }

    completeGame() {
        this.stopTimer();
        progressManager.completeGame(this.currentCountry, this.currentGame);
        this.showVictory();
    }

    showVictory() {
        const modal = document.getElementById('victory-modal');
        const message = document.getElementById('victory-message');
        message.textContent = `¡Completaste el juego en ${this.gameTime} segundos!`;
        modal.classList.add('active');
    }

    // ===== JUEGO DE MEMORIA =====
    loadMemoryGame(country, type) {
        const container = document.getElementById('game-container');
        const grid = document.createElement('div');
        grid.className = 'memory-grid';
        
        let pairs = [];
        if (type === 'flags') {
            // Crear pares de banderas y países
            const countries = Object.values(COUNTRIES_DATA).slice(0, 6);
            pairs = countries.flatMap(c => [
                { id: c.name + '_flag', content: c.flag, match: c.name },
                { id: c.name + '_name', content: c.name, match: c.name }
            ]);
        } else if (type === 'capitals') {
            // Crear pares de países y capitales
            const countries = Object.values(COUNTRIES_DATA).slice(0, 6);
            pairs = countries.flatMap(c => [
                { id: c.name + '_country', content: c.name, match: c.capital },
                { id: c.name + '_capital', content: c.capital, match: c.capital }
            ]);
        }
        
        // Mezclar
        pairs = this.shuffle(pairs);
        
        let flipped = [];
        let matched = [];
        
        pairs.forEach((pair, index) => {
            const card = document.createElement('div');
            card.className = 'memory-card';
            card.dataset.id = index;
            card.dataset.match = pair.match;
            card.textContent = '?';
            
            card.addEventListener('click', () => {
                if (flipped.length < 2 && !card.classList.contains('flipped') && !card.classList.contains('matched')) {
                    card.classList.add('flipped');
                    card.textContent = pair.content;
                    flipped.push({ card, match: pair.match });
                    
                    if (flipped.length === 2) {
                        setTimeout(() => {
                            if (flipped[0].match === flipped[1].match) {
                                flipped[0].card.classList.add('matched');
                                flipped[1].card.classList.add('matched');
                                matched.push(...flipped);
                                
                                if (matched.length === pairs.length) {
                                    setTimeout(() => this.completeGame(), 500);
                                }
                            } else {
                                flipped[0].card.classList.remove('flipped');
                                flipped[1].card.classList.remove('flipped');
                                flipped[0].card.textContent = '?';
                                flipped[1].card.textContent = '?';
                            }
                            flipped = [];
                        }, 1000);
                    }
                }
            });
            
            grid.appendChild(card);
        });
        
        container.appendChild(grid);
    }

    // ===== JUEGO DE LABERINTO =====
    loadMazeGame(country) {
        const container = document.getElementById('game-container');
        const mazeData = country.maze;
        
        const mazeContainer = document.createElement('div');
        mazeContainer.className = 'maze-container';
        
        const instructions = document.createElement('p');
        instructions.textContent = 'Usa las flechas del teclado para llegar a la meta';
        instructions.style.textAlign = 'center';
        instructions.style.marginBottom = '1rem';
        mazeContainer.appendChild(instructions);
        
        const grid = document.createElement('div');
        grid.className = 'maze-grid';
        grid.style.gridTemplateColumns = `repeat(${mazeData.size}, 1fr)`;
        
        let playerPos = { ...mazeData.start };
        
        // Crear celdas
        for (let y = 0; y < mazeData.size; y++) {
            for (let x = 0; x < mazeData.size; x++) {
                const cell = document.createElement('div');
                cell.className = 'maze-cell';
                cell.dataset.x = x;
                cell.dataset.y = y;
                
                // Verificar si es pared
                if (mazeData.walls.some(w => w[0] === x && w[1] === y)) {
                    cell.classList.add('wall');
                }
                
                // Posición inicial
                if (x === playerPos.x && y === playerPos.y) {
                    cell.classList.add('player');
                    cell.textContent = '😊';
                }
                
                // Meta
                if (x === mazeData.goal.x && y === mazeData.goal.y) {
                    cell.classList.add('goal');
                    cell.textContent = '🎯';
                }
                
                grid.appendChild(cell);
            }
        }
        
        // Controles
        const movePlayer = (dx, dy) => {
            const newX = playerPos.x + dx;
            const newY = playerPos.y + dy;
            
            // Verificar límites
            if (newX < 0 || newX >= mazeData.size || newY < 0 || newY >= mazeData.size) return;
            
            // Verificar pared
            if (mazeData.walls.some(w => w[0] === newX && w[1] === newY)) return;
            
            // Mover
            const oldCell = grid.querySelector(`[data-x="${playerPos.x}"][data-y="${playerPos.y}"]`);
            oldCell.classList.remove('player');
            oldCell.textContent = '';
            
            playerPos.x = newX;
            playerPos.y = newY;
            
            const newCell = grid.querySelector(`[data-x="${newX}"][data-y="${newY}"]`);
            newCell.classList.add('player');
            
            // Verificar victoria
            if (newX === mazeData.goal.x && newY === mazeData.goal.y) {
                newCell.textContent = '🎉';
                setTimeout(() => this.completeGame(), 500);
            } else {
                newCell.textContent = '😊';
            }
        };
        
        document.addEventListener('keydown', (e) => {
            if (!this.currentGame) return;
            
            switch(e.key) {
                case 'ArrowUp': movePlayer(0, -1); break;
                case 'ArrowDown': movePlayer(0, 1); break;
                case 'ArrowLeft': movePlayer(-1, 0); break;
                case 'ArrowRight': movePlayer(1, 0); break;
            }
        });
        
        mazeContainer.appendChild(grid);
        container.appendChild(mazeContainer);
    }

    // ===== JUEGO DE BÚSQUEDA =====
    loadSearchGame(country) {
        const container = document.getElementById('game-container');
        const searchData = country.searchGame;
        
        const scene = document.createElement('div');
        scene.className = 'search-scene';
        
        const instructions = document.createElement('h3');
        instructions.textContent = `Encuentra ${searchData.count} ${searchData.targetName}`;
        instructions.style.textAlign = 'center';
        scene.appendChild(instructions);
        
        const itemsGrid = document.createElement('div');
        itemsGrid.className = 'search-items';
        
        let found = 0;
        const items = searchData.scene.match(/./gu); // Soporte para emojis
        
        items.forEach((item, index) => {
            const itemEl = document.createElement('div');
            itemEl.className = 'search-item';
            itemEl.textContent = item;
            
            if (item === searchData.target) {
                itemEl.addEventListener('click', () => {
                    if (!itemEl.classList.contains('found')) {
                        itemEl.classList.add('found');
                        found++;
                        
                        if (found === searchData.count) {
                            setTimeout(() => this.completeGame(), 500);
                        }
                    }
                });
            }
            
            itemsGrid.appendChild(itemEl);
        });
        
        scene.appendChild(itemsGrid);
        container.appendChild(scene);
    }

    // ===== JUEGO DE TRIVIA =====
    loadTriviaGame(country) {
        const container = document.getElementById('game-container');
        const triviaContainer = document.createElement('div');
        triviaContainer.className = 'trivia-container';
        
        let currentQuestion = 0;
        let correctAnswers = 0;
        
        const showQuestion = () => {
            if (currentQuestion >= country.trivia.length) {
                this.completeGame();
                return;
            }
            
            const q = country.trivia[currentQuestion];
            triviaContainer.innerHTML = '';
            
            const questionDiv = document.createElement('div');
            questionDiv.className = 'trivia-question';
            
            const questionText = document.createElement('h3');
            questionText.textContent = q.question;
            questionDiv.appendChild(questionText);
            
            const optionsDiv = document.createElement('div');
            optionsDiv.className = 'trivia-options';
            
            q.options.forEach((option, index) => {
                const btn = document.createElement('button');
                btn.className = 'trivia-option';
                btn.textContent = option;
                
                btn.addEventListener('click', () => {
                    if (index === q.correct) {
                        btn.classList.add('correct');
                        correctAnswers++;
                        progressManager.incrementTriviaCorrect();
                    } else {
                        btn.classList.add('incorrect');
                        optionsDiv.children[q.correct].classList.add('correct');
                    }
                    
                    // Deshabilitar todos los botones
                    Array.from(optionsDiv.children).forEach(b => b.disabled = true);
                    
                    setTimeout(() => {
                        currentQuestion++;
                        showQuestion();
                    }, 1500);
                });
                
                optionsDiv.appendChild(btn);
            });
            
            questionDiv.appendChild(optionsDiv);
            triviaContainer.appendChild(questionDiv);
        };
        
        showQuestion();
        container.appendChild(triviaContainer);
    }

    // ===== JUEGO DE PUZZLE =====
    loadPuzzleGame(country) {
        const container = document.getElementById('game-container');
        
        const puzzle = document.createElement('div');
        puzzle.innerHTML = `
            <div style="text-align: center; padding: 2rem;">
                <h3>Ubica la capital en el mapa</h3>
                <p style="font-size: 1.5rem; margin: 2rem 0;">
                    ¿Dónde está <strong>${country.capital}</strong>?
                </p>
                <div style="background: white; padding: 2rem; border-radius: 15px; max-width: 400px; margin: 0 auto;">
                    <div style="font-size: 5rem; margin-bottom: 1rem;">${country.flag}</div>
                    <p style="font-size: 1.2rem; color: #666;">Haz clic en la ubicación correcta</p>
                    <button class="cta-button" style="margin-top: 2rem;" onclick="gameEngine.completeGame()">
                        Confirmar Ubicación
                    </button>
                </div>
            </div>
        `;
        
        container.appendChild(puzzle);
    }

    // Utilidad: mezclar array
    shuffle(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }
}

// Instancia global
const gameEngine = new GameEngine();
