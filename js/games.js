// ===================================
// MOTOR DE JUEGOS
// ===================================

class GameEngine {
    constructor() {
        this.currentGame = null;
        this.currentCountry = null;
        this.gameScore = 0;
    }

    // Iniciar un juego
    startGame(gameType, country) {
        this.currentGame = gameType;
        this.currentCountry = country;
        this.gameScore = 0;
        
        const gameContainer = document.getElementById('game-container');
        const gameTitle = document.getElementById('game-title');
        
        switch(gameType) {
            case 'memory-flags':
                gameTitle.textContent = '🧠 Memoria: Banderas y Países';
                this.createMemoryGame('flags');
                break;
            case 'memory-capitals':
                gameTitle.textContent = '🧠 Memoria: Países y Capitales';
                this.createMemoryGame('capitals');
                break;
            case 'search':
                gameTitle.textContent = '🔍 Búsqueda Visual';
                this.createSearchGame();
                break;
            case 'trivia':
                gameTitle.textContent = '❓ Trivia Cultural';
                this.createTriviaGame();
                break;
            case 'puzzle':
                gameTitle.textContent = '🧩 Puzzle del Mapa';
                this.createPuzzleGame();
                break;
            case 'match-food':
                gameTitle.textContent = '🍽️ Comidas Típicas';
                this.createMatchGame('food');
                break;
            case 'match-animals':
                gameTitle.textContent = '🦁 Animales del País';
                this.createMatchGame('animals');
                break;
        }
    }

    // Juego de Memoria
    createMemoryGame(type) {
        const container = document.getElementById('game-container');
        const countries = Object.keys(countriesData).slice(0, 8);
        
        let cards = [];
        
        if (type === 'flags') {
            countries.forEach(country => {
                const data = countriesData[country];
                cards.push({ id: country, content: data.flag, type: 'flag' });
                cards.push({ id: country, content: data.name, type: 'name' });
            });
        } else {
            countries.forEach(country => {
                const data = countriesData[country];
                cards.push({ id: country, content: data.name, type: 'country' });
                cards.push({ id: country, content: data.capital, type: 'capital' });
            });
        }
        
        // Mezclar cartas
        cards = this.shuffleArray(cards);
        
        const gameHTML = `
            <div class="memory-game" id="memory-grid">
                ${cards.map((card, index) => `
                    <div class="memory-card" data-id="${card.id}" data-index="${index}">
                        <div class="card-back">❓</div>
                        <div class="card-front" style="display: none;">${card.content}</div>
                    </div>
                `).join('')}
            </div>
        `;
        
        container.innerHTML = gameHTML;
        
        let flippedCards = [];
        let matchedPairs = 0;
        
        document.querySelectorAll('.memory-card').forEach(card => {
            card.addEventListener('click', () => {
                if (flippedCards.length < 2 && !card.classList.contains('flipped') && !card.classList.contains('matched')) {
                    card.classList.add('flipped');
                    card.querySelector('.card-back').style.display = 'none';
                    card.querySelector('.card-front').style.display = 'flex';
                    flippedCards.push(card);
                    
                    if (flippedCards.length === 2) {
                        const card1Id = flippedCards[0].dataset.id;
                        const card2Id = flippedCards[1].dataset.id;
                        
                        if (card1Id === card2Id) {
                            // ¡Match!
                            flippedCards.forEach(c => c.classList.add('matched'));
                            matchedPairs++;
                            this.gameScore += 10;
                            this.updateGameScore();
                            playSound('success');
                            
                            if (matchedPairs === cards.length / 2) {
                                setTimeout(() => this.endGame(true), 500);
                            }
                            
                            flippedCards = [];
                        } else {
                            // No match
                            setTimeout(() => {
                                flippedCards.forEach(c => {
                                    c.classList.remove('flipped');
                                    c.querySelector('.card-back').style.display = 'flex';
                                    c.querySelector('.card-front').style.display = 'none';
                                });
                                flippedCards = [];
                            }, 1000);
                        }
                    }
                }
            });
        });
    }

    // Juego de Búsqueda
    createSearchGame() {
        const container = document.getElementById('game-container');
        const countryData = countriesData[this.currentCountry];
        
        // Crear escena con elementos
        const targetAnimal = countryData.animals[Math.floor(Math.random() * countryData.animals.length)];
        const allItems = [...countryData.animals, ...countryData.food];
        const shuffledItems = this.shuffleArray(allItems).slice(0, 15);
        
        if (!shuffledItems.includes(targetAnimal)) {
            shuffledItems[0] = targetAnimal;
        }
        
        const gameHTML = `
            <div class="search-game">
                <div class="search-prompt">
                    🔍 Encuentra: <strong>${targetAnimal}</strong>
                </div>
                <div class="search-scene">
                    <div class="search-items">
                        ${shuffledItems.map(item => `
                            <div class="search-item" data-item="${item}">
                                ${this.getEmojiForItem(item)}
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
        
        container.innerHTML = gameHTML;
        
        document.querySelectorAll('.search-item').forEach(item => {
            item.addEventListener('click', () => {
                if (item.dataset.item === targetAnimal) {
                    this.gameScore += 20;
                    this.updateGameScore();
                    playSound('success');
                    item.style.transform = 'scale(1.5)';
                    item.style.background = '#95E1D3';
                    setTimeout(() => this.endGame(true), 1000);
                } else {
                    item.style.background = '#ffcccb';
                    setTimeout(() => {
                        item.style.background = '';
                    }, 500);
                }
            });
        });
    }

    // Juego de Trivia
    createTriviaGame() {
        const container = document.getElementById('game-container');
        const questions = triviaQuestions[this.currentCountry] || [];
        
        if (questions.length === 0) {
            container.innerHTML = '<p>No hay preguntas disponibles para este país.</p>';
            return;
        }
        
        let currentQuestion = 0;
        let correctAnswers = 0;
        
        const showQuestion = () => {
            if (currentQuestion >= questions.length) {
                this.gameScore = correctAnswers * 10;
                this.updateGameScore();
                setTimeout(() => this.endGame(true), 1000);
                return;
            }
            
            const q = questions[currentQuestion];
            const gameHTML = `
                <div class="trivia-game">
                    <div class="trivia-question">
                        Pregunta ${currentQuestion + 1} de ${questions.length}<br><br>
                        ${q.question}
                    </div>
                    <div class="trivia-options">
                        ${q.options.map((option, index) => `
                            <button class="trivia-option" data-index="${index}">
                                ${option}
                            </button>
                        `).join('')}
                    </div>
                </div>
            `;
            
            container.innerHTML = gameHTML;
            
            document.querySelectorAll('.trivia-option').forEach(btn => {
                btn.addEventListener('click', () => {
                    const selectedIndex = parseInt(btn.dataset.index);
                    
                    if (selectedIndex === q.correct) {
                        btn.classList.add('correct');
                        correctAnswers++;
                        playSound('success');
                        if (window.progressManager) {
                            window.progressManager.incrementTriviaCorrect();
                        }
                    } else {
                        btn.classList.add('incorrect');
                        document.querySelectorAll('.trivia-option')[q.correct].classList.add('correct');
                    }
                    
                    document.querySelectorAll('.trivia-option').forEach(b => b.disabled = true);
                    
                    setTimeout(() => {
                        currentQuestion++;
                        showQuestion();
                    }, 1500);
                });
            });
        };
        
        showQuestion();
    }

    // Juego de Puzzle
    createPuzzleGame() {
        const container = document.getElementById('game-container');
        const size = 3;
        let tiles = [];
        
        for (let i = 0; i < size * size - 1; i++) {
            tiles.push(i + 1);
        }
        tiles.push(0); // Espacio vacío
        
        tiles = this.shuffleArray(tiles);
        
        const gameHTML = `
            <div class="puzzle-game">
                <div class="puzzle-grid" id="puzzle-grid">
                    ${tiles.map((num, index) => `
                        <div class="puzzle-piece ${num === 0 ? 'empty' : ''}" data-number="${num}" data-position="${index}">
                            ${num === 0 ? '' : num}
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        
        container.innerHTML = gameHTML;
        
        const checkWin = () => {
            const pieces = Array.from(document.querySelectorAll('.puzzle-piece'));
            const numbers = pieces.map(p => parseInt(p.dataset.number));
            const isSolved = numbers.every((num, index) => {
                if (index === numbers.length - 1) return num === 0;
                return num === index + 1;
            });
            
            if (isSolved) {
                this.gameScore = 30;
                this.updateGameScore();
                playSound('success');
                setTimeout(() => this.endGame(true), 1000);
            }
        };
        
        document.querySelectorAll('.puzzle-piece').forEach(piece => {
            piece.addEventListener('click', () => {
                const position = parseInt(piece.dataset.position);
                const emptyPiece = document.querySelector('.puzzle-piece.empty');
                const emptyPosition = parseInt(emptyPiece.dataset.position);
                
                const row = Math.floor(position / size);
                const col = position % size;
                const emptyRow = Math.floor(emptyPosition / size);
                const emptyCol = emptyPosition % size;
                
                const isAdjacent = (Math.abs(row - emptyRow) === 1 && col === emptyCol) ||
                                 (Math.abs(col - emptyCol) === 1 && row === emptyRow);
                
                if (isAdjacent) {
                    // Intercambiar
                    const tempNumber = piece.dataset.number;
                    piece.dataset.number = emptyPiece.dataset.number;
                    emptyPiece.dataset.number = tempNumber;
                    
                    piece.textContent = emptyPiece.dataset.number === '0' ? '' : emptyPiece.dataset.number;
                    emptyPiece.textContent = tempNumber === '0' ? '' : tempNumber;
                    
                    piece.classList.toggle('empty');
                    emptyPiece.classList.toggle('empty');
                    
                    playSound('click');
                    checkWin();
                }
            });
        });
    }

    // Juego de Emparejar
    createMatchGame(type) {
        const container = document.getElementById('game-container');
        const countryData = countriesData[this.currentCountry];
        const items = type === 'food' ? countryData.food : countryData.animals;
        
        const gameHTML = `
            <div class="search-game">
                <div class="search-prompt">
                    ${type === 'food' ? '🍽️' : '🦁'} Selecciona las ${type === 'food' ? 'comidas' : 'animales'} de ${countryData.name}
                </div>
                <div class="search-scene">
                    <div class="search-items">
                        ${items.map(item => `
                            <div class="search-item match-item" data-item="${item}" data-correct="true">
                                ${this.getEmojiForItem(item)}
                                <div style="font-size: 0.8rem; margin-top: 5px;">${item}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <button class="primary-btn" onclick="gameEngine.checkMatchGame()" style="margin-top: 20px;">
                    Verificar Respuestas
                </button>
            </div>
        `;
        
        container.innerHTML = gameHTML;
        
        document.querySelectorAll('.match-item').forEach(item => {
            item.addEventListener('click', () => {
                item.classList.toggle('selected');
                item.style.background = item.classList.contains('selected') ? '#4ECDC4' : '';
            });
        });
    }

    checkMatchGame() {
        const selected = document.querySelectorAll('.match-item.selected');
        const correct = document.querySelectorAll('.match-item[data-correct="true"]');
        
        if (selected.length === correct.length) {
            let allCorrect = true;
            selected.forEach(item => {
                if (item.dataset.correct !== 'true') {
                    allCorrect = false;
                }
            });
            
            if (allCorrect) {
                this.gameScore = 25;
                this.updateGameScore();
                playSound('success');
                setTimeout(() => this.endGame(true), 1000);
            }
        }
    }

    // Actualizar puntuación del juego
    updateGameScore() {
        document.getElementById('game-score').textContent = this.gameScore;
    }

    // Finalizar juego
    endGame(won) {
        if (won && window.progressManager) {
            window.progressManager.completeGame(this.currentGame, this.currentCountry, this.gameScore);
            
            // Incrementar contador específico
            if (this.currentGame.includes('memory')) {
                window.progressManager.incrementMemoryGames();
            }
        }
        
        setTimeout(() => {
            switchScreen('exploration-screen');
        }, 1500);
    }

    // Utilidades
    shuffleArray(array) {
        const newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    }

    getEmojiForItem(item) {
        const emojiMap = {
            // Animales
            'Jaguar': '🐆',
            'Anaconda': '🐍',
            'Guacamaya': '🦜',
            'Capibara': '🦫',
            'Quetzal': '🦜',
            'Ajolote': '🦎',
            'Mariposa Monarca': '🦋',
            'Tucán': '🦜',
            'Perezoso': '🦥',
            'Delfín Rosado': '🐬',
            'Toro': '🐂',
            'Lince Ibérico': '🐱',
            'Flamenco': '🦩',
            'Cabra Montés': '🐐',
            'Gallo': '🐓',
            'Zorro': '🦊',
            'Jabalí': '🐗',
            'Lince': '🐱',
            'Camello': '🐪',
            'Cobra': '🐍',
            'Halcón': '🦅',
            'Escorpión': '🦂',
            'Macaco Japonés': '🐵',
            'Grulla': '🦢',
            'Tanuki': '🦝',
            'Ciervo': '🦌',
            'Canguro': '🦘',
            'Koala': '🐨',
            'Ornitorrinco': '🦆',
            'Wombat': '🦫',
            // Comidas
            'Arepas': '🫓',
            'Pabellón Criollo': '🍛',
            'Tequeños': '🧀',
            'Cachapas': '🌽',
            'Tacos': '🌮',
            'Quesadillas': '🫔',
            'Mole': '🍛',
            'Churros': '🍩',
            'Feijoada': '🍲',
            'Brigadeiro': '🍫',
            'Açaí': '🫐',
            'Pão de Queijo': '🧀',
            'Paella': '🥘',
            'Tapas': '🍢',
            'Jamón Ibérico': '🥓',
            'Croissant': '🥐',
            'Queso': '🧀',
            'Baguette': '🥖',
            'Crêpes': '🥞',
            'Koshari': '🍛',
            'Falafel': '🧆',
            'Ful Medames': '🫘',
            'Baklava': '🥮',
            'Sushi': '🍣',
            'Ramen': '🍜',
            'Tempura': '🍤',
            'Mochi': '🍡',
            'Vegemite': '🍯',
            'Meat Pie': '🥧',
            'Lamington': '🧁',
            'Pavlova': '🍰'
        };
        
        return emojiMap[item] || '❓';
    }
}

// Instancia global del motor de juegos
const gameEngine = new GameEngine();
