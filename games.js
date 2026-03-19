// ===================================
// MOTOR DE JUEGOS
// ===================================

class GameEngine {
    constructor() {
        this.currentGame = null;
        this.currentCountry = null;
        this.gamePoints = 0;
    }

    // Iniciar un juego
    startGame(gameType, country) {
        this.currentCountry = country;
        this.gamePoints = 0;
        this.updateGamePoints();

        const gameContainer = document.getElementById('game-container');
        gameContainer.innerHTML = '';

        switch(gameType) {
            case 'memory-flags':
                this.createMemoryGame('flags');
                break;
            case 'memory-capitals':
                this.createMemoryGame('capitals');
                break;
            case 'maze':
                this.createMazeGame();
                break;
            case 'search':
                this.createSearchGame();
                break;
            case 'puzzle':
                this.createPuzzleGame();
                break;
            case 'trivia':
                this.createTriviaGame();
                break;
            case 'map-quiz':
                this.createMapQuiz();
                break;
            case 'sound-game':
                this.createSoundGame();
                break;
        }
    }

    // Juego de Memoria - Banderas y Países
    createMemoryGame(type) {
        const container = document.getElementById('game-container');
        
        let cards = [];
        if (type === 'flags') {
            // Crear pares de banderas y nombres de países
            const countries = Object.keys(countriesData).slice(0, 6);
            countries.forEach(countryKey => {
                const country = countriesData[countryKey];
                cards.push({ id: countryKey, content: country.flag, type: 'flag' });
                cards.push({ id: countryKey, content: country.name, type: 'name' });
            });
        } else {
            // Crear pares de países y capitales
            const countries = Object.keys(countriesData).slice(0, 6);
            countries.forEach(countryKey => {
                const country = countriesData[countryKey];
                cards.push({ id: countryKey, content: country.name, type: 'country' });
                cards.push({ id: countryKey, content: country.capital, type: 'capital' });
            });
        }

        // Mezclar cartas
        cards = this.shuffleArray(cards);

        const grid = document.createElement('div');
        grid.className = 'memory-grid';
        
        let flippedCards = [];
        let matchedPairs = 0;

        cards.forEach((card, index) => {
            const cardElement = document.createElement('div');
            cardElement.className = 'memory-card';
            cardElement.dataset.id = card.id;
            cardElement.dataset.index = index;
            
            const cardBack = document.createElement('div');
            cardBack.className = 'card-back';
            cardBack.textContent = '?';
            cardBack.style.fontSize = '4rem';
            
            const cardFront = document.createElement('div');
            cardFront.className = 'card-front';
            cardFront.textContent = card.content;
            cardFront.style.display = 'none';
            
            cardElement.appendChild(cardBack);
            cardElement.appendChild(cardFront);
            
            cardElement.addEventListener('click', () => {
                if (flippedCards.length < 2 && !cardElement.classList.contains('flipped') && !cardElement.classList.contains('matched')) {
                    // Voltear carta
                    cardElement.classList.add('flipped');
                    cardBack.style.display = 'none';
                    cardFront.style.display = 'flex';
                    flippedCards.push({ element: cardElement, data: card });
                    
                    if (flippedCards.length === 2) {
                        setTimeout(() => {
                            if (flippedCards[0].data.id === flippedCards[1].data.id) {
                                // ¡Match!
                                flippedCards.forEach(fc => fc.element.classList.add('matched'));
                                matchedPairs++;
                                this.addPoints(20);
                                
                                if (matchedPairs === cards.length / 2) {
                                    setTimeout(() => {
                                        this.gameComplete(100);
                                    }, 500);
                                }
                            } else {
                                // No match
                                flippedCards.forEach(fc => {
                                    fc.element.classList.remove('flipped');
                                    fc.element.querySelector('.card-back').style.display = 'flex';
                                    fc.element.querySelector('.card-front').style.display = 'none';
                                });
                            }
                            flippedCards = [];
                        }, 1000);
                    }
                }
            });
            
            grid.appendChild(cardElement);
        });
        
        container.appendChild(grid);
    }

    // Juego de Laberinto
    createMazeGame() {
        const container = document.getElementById('game-container');
        
        const mazeDiv = document.createElement('div');
        mazeDiv.className = 'maze-container';
        
        const instructions = document.createElement('p');
        instructions.textContent = '¡Usa las flechas del teclado para llegar al monumento!';
        instructions.style.textAlign = 'center';
        instructions.style.fontSize = '1.2rem';
        instructions.style.marginBottom = '20px';
        instructions.style.color = 'white';
        
        const size = 10;
        const maze = this.generateMaze(size);
        
        const grid = document.createElement('div');
        grid.className = 'maze-grid';
        grid.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
        
        let playerPos = { x: 0, y: 0 };
        const goalPos = { x: size - 1, y: size - 1 };
        
        const renderMaze = () => {
            grid.innerHTML = '';
            for (let y = 0; y < size; y++) {
                for (let x = 0; x < size; x++) {
                    const cell = document.createElement('div');
                    cell.className = 'maze-cell';
                    
                    if (maze[y][x] === 1) {
                        cell.classList.add('wall');
                    }
                    if (x === playerPos.x && y === playerPos.y) {
                        cell.classList.add('player');
                        cell.textContent = '😊';
                    }
                    if (x === goalPos.x && y === goalPos.y) {
                        cell.classList.add('goal');
                        cell.textContent = countriesData[this.currentCountry].places[0].icon;
                    }
                    
                    grid.appendChild(cell);
                }
            }
        };
        
        const movePlayer = (dx, dy) => {
            const newX = playerPos.x + dx;
            const newY = playerPos.y + dy;
            
            if (newX >= 0 && newX < size && newY >= 0 && newY < size && maze[newY][newX] === 0) {
                playerPos.x = newX;
                playerPos.y = newY;
                renderMaze();
                
                if (playerPos.x === goalPos.x && playerPos.y === goalPos.y) {
                    this.gameComplete(100);
                }
            }
        };
        
        document.addEventListener('keydown', (e) => {
            if (this.currentGame === 'maze') {
                switch(e.key) {
                    case 'ArrowUp': movePlayer(0, -1); break;
                    case 'ArrowDown': movePlayer(0, 1); break;
                    case 'ArrowLeft': movePlayer(-1, 0); break;
                    case 'ArrowRight': movePlayer(1, 0); break;
                }
            }
        });
        
        mazeDiv.appendChild(instructions);
        mazeDiv.appendChild(grid);
        container.appendChild(mazeDiv);
        renderMaze();
    }

    // Generar laberinto simple
    generateMaze(size) {
        const maze = Array(size).fill().map(() => Array(size).fill(0));
        
        // Agregar algunos muros aleatorios
        for (let i = 0; i < size * 2; i++) {
            const x = Math.floor(Math.random() * size);
            const y = Math.floor(Math.random() * size);
            if ((x !== 0 || y !== 0) && (x !== size - 1 || y !== size - 1)) {
                maze[y][x] = 1;
            }
        }
        
        return maze;
    }

    // Juego de Búsqueda Visual
    createSearchGame() {
        const container = document.getElementById('game-container');
        
        const gameDiv = document.createElement('div');
        gameDiv.className = 'search-game';
        
        const country = countriesData[this.currentCountry];
        const targetItem = country.places[Math.floor(Math.random() * country.places.length)];
        
        const instructions = document.createElement('h3');
        instructions.textContent = `¡Encuentra: ${targetItem.name} ${targetItem.icon}!`;
        instructions.style.color = 'var(--primary-color)';
        
        const scene = document.createElement('div');
        scene.className = 'search-scene';
        
        // Agregar items aleatorios
        const allIcons = ['🌳', '🏠', '👤', '🚗', '🌸', '🦋', '🐦', '☁️', '⭐', '🌙'];
        for (let i = 0; i < 20; i++) {
            const item = document.createElement('div');
            item.className = 'search-item';
            item.textContent = allIcons[Math.floor(Math.random() * allIcons.length)];
            item.style.left = Math.random() * 90 + '%';
            item.style.top = Math.random() * 90 + '%';
            scene.appendChild(item);
        }
        
        // Agregar el item objetivo
        const target = document.createElement('div');
        target.className = 'search-item target';
        target.textContent = targetItem.icon;
        target.style.left = Math.random() * 80 + 10 + '%';
        target.style.top = Math.random() * 80 + 10 + '%';
        target.addEventListener('click', () => {
            target.classList.add('celebrate');
            this.addPoints(50);
            setTimeout(() => {
                this.gameComplete(50);
            }, 1000);
        });
        scene.appendChild(target);
        
        gameDiv.appendChild(instructions);
        gameDiv.appendChild(scene);
        container.appendChild(gameDiv);
    }

    // Juego de Puzzle
    createPuzzleGame() {
        const container = document.getElementById('game-container');
        
        const puzzleDiv = document.createElement('div');
        puzzleDiv.className = 'puzzle-container';
        
        const instructions = document.createElement('h3');
        instructions.textContent = '¡Ordena las piezas del mapa!';
        instructions.style.textAlign = 'center';
        instructions.style.color = 'white';
        instructions.style.marginBottom = '20px';
        
        const country = countriesData[this.currentCountry];
        const pieces = [
            { id: 1, label: 'Capital', value: country.capital },
            { id: 2, label: 'Idioma', value: country.language },
            { id: 3, label: 'Continente', value: country.continent },
            { id: 4, label: 'Moneda', value: country.currency },
            { id: 5, label: 'Bandera', value: country.flag },
            { id: 6, label: 'País', value: country.name }
        ];
        
        const shuffled = this.shuffleArray([...pieces]);
        
        const grid = document.createElement('div');
        grid.className = 'puzzle-grid';
        grid.style.gridTemplateColumns = 'repeat(3, 1fr)';
        
        let selectedPiece = null;
        
        shuffled.forEach((piece, index) => {
            const pieceElement = document.createElement('div');
            pieceElement.className = 'puzzle-piece';
            pieceElement.dataset.id = piece.id;
            pieceElement.innerHTML = `<div style="font-size: 0.9rem; margin-bottom: 5px;">${piece.label}</div><div style="font-size: 1.5rem;">${piece.value}</div>`;
            
            pieceElement.addEventListener('click', () => {
                if (!selectedPiece) {
                    selectedPiece = { element: pieceElement, index: index };
                    pieceElement.style.transform = 'scale(1.1)';
                    pieceElement.style.background = 'var(--primary-color)';
                } else {
                    // Intercambiar piezas
                    const temp = shuffled[selectedPiece.index];
                    shuffled[selectedPiece.index] = shuffled[index];
                    shuffled[index] = temp;
                    
                    selectedPiece.element.style.transform = 'scale(1)';
                    selectedPiece.element.style.background = 'var(--secondary-color)';
                    selectedPiece = null;
                    
                    // Re-renderizar
                    grid.innerHTML = '';
                    shuffled.forEach((p, i) => {
                        const pe = document.createElement('div');
                        pe.className = 'puzzle-piece';
                        pe.dataset.id = p.id;
                        pe.innerHTML = `<div style="font-size: 0.9rem; margin-bottom: 5px;">${p.label}</div><div style="font-size: 1.5rem;">${p.value}</div>`;
                        pe.addEventListener('click', arguments.callee);
                        grid.appendChild(pe);
                    });
                    
                    // Verificar si está ordenado
                    const isOrdered = shuffled.every((p, i) => p.id === pieces[i].id);
                    if (isOrdered) {
                        setTimeout(() => {
                            this.gameComplete(100);
                        }, 500);
                    }
                }
            });
            
            grid.appendChild(pieceElement);
        });
        
        puzzleDiv.appendChild(instructions);
        puzzleDiv.appendChild(grid);
        container.appendChild(puzzleDiv);
    }

    // Juego de Trivia
    createTriviaGame() {
        const container = document.getElementById('game-container');
        
        const triviaDiv = document.createElement('div');
        triviaDiv.className = 'search-game';
        triviaDiv.style.maxWidth = '600px';
        triviaDiv.style.margin = '0 auto';
        
        const country = countriesData[this.currentCountry];
        
        const questions = [
            {
                question: `¿Cuál es la capital de ${country.name}?`,
                options: [country.capital, 'París', 'Londres', 'Roma'],
                correct: country.capital
            },
            {
                question: `¿Qué idioma se habla en ${country.name}?`,
                options: [country.language, 'Inglés', 'Francés', 'Alemán'],
                correct: country.language
            },
            {
                question: `¿En qué continente está ${country.name}?`,
                options: [country.continent, 'Asia', 'África', 'Oceanía'],
                correct: country.continent
            }
        ];
        
        let currentQuestion = 0;
        let correctAnswers = 0;
        
        const renderQuestion = () => {
            triviaDiv.innerHTML = '';
            
            if (currentQuestion >= questions.length) {
                const result = document.createElement('div');
                result.innerHTML = `
                    <h2 style="color: white; margin-bottom: 20px;">¡Completado!</h2>
                    <p style="color: white; font-size: 1.5rem;">Respuestas correctas: ${correctAnswers}/${questions.length}</p>
                `;
                triviaDiv.appendChild(result);
                this.gameComplete(correctAnswers * 30);
                return;
            }
            
            const q = questions[currentQuestion];
            const shuffledOptions = this.shuffleArray([...q.options]);
            
            const questionEl = document.createElement('h3');
            questionEl.textContent = q.question;
            questionEl.style.color = 'white';
            questionEl.style.marginBottom = '30px';
            
            triviaDiv.appendChild(questionEl);
            
            shuffledOptions.forEach(option => {
                const btn = document.createElement('button');
                btn.textContent = option;
                btn.className = 'btn-primary';
                btn.style.display = 'block';
                btn.style.width = '100%';
                btn.style.marginBottom = '15px';
                
                btn.addEventListener('click', () => {
                    if (option === q.correct) {
                        btn.style.background = 'green';
                        correctAnswers++;
                        this.addPoints(30);
                    } else {
                        btn.style.background = 'red';
                    }
                    
                    setTimeout(() => {
                        currentQuestion++;
                        renderQuestion();
                    }, 1000);
                });
                
                triviaDiv.appendChild(btn);
            });
        };
        
        renderQuestion();
        container.appendChild(triviaDiv);
    }

    // Quiz del Mapa
    createMapQuiz() {
        const container = document.getElementById('game-container');
        
        const quizDiv = document.createElement('div');
        quizDiv.className = 'search-game';
        
        const instructions = document.createElement('h3');
        instructions.textContent = '¡Haz clic en la ubicación correcta de la capital!';
        instructions.style.color = 'white';
        
        const mapArea = document.createElement('div');
        mapArea.style.width = '100%';
        mapArea.style.height = '400px';
        mapArea.style.background = 'white';
        mapArea.style.borderRadius = '15px';
        mapArea.style.position = 'relative';
        mapArea.style.cursor = 'crosshair';
        mapArea.style.marginTop = '20px';
        
        const country = countriesData[this.currentCountry];
        const correctX = Math.random() * 60 + 20;
        const correctY = Math.random() * 60 + 20;
        
        mapArea.addEventListener('click', (e) => {
            const rect = mapArea.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            
            const distance = Math.sqrt(Math.pow(x - correctX, 2) + Math.pow(y - correctY, 2));
            
            const marker = document.createElement('div');
            marker.style.position = 'absolute';
            marker.style.left = x + '%';
            marker.style.top = y + '%';
            marker.style.fontSize = '2rem';
            
            if (distance < 15) {
                marker.textContent = '✅';
                this.addPoints(100);
                setTimeout(() => {
                    this.gameComplete(100);
                }, 1000);
            } else {
                marker.textContent = '❌';
                setTimeout(() => {
                    marker.remove();
                }, 1000);
            }
            
            mapArea.appendChild(marker);
        });
        
        quizDiv.appendChild(instructions);
        quizDiv.appendChild(mapArea);
        container.appendChild(quizDiv);
    }

    // Juego de Sonidos
    createSoundGame() {
        const container = document.getElementById('game-container');
        
        const soundDiv = document.createElement('div');
        soundDiv.className = 'search-game';
        
        const country = countriesData[this.currentCountry];
        
        const title = document.createElement('h3');
        title.textContent = '¡Adivina el idioma!';
        title.style.color = 'white';
        title.style.marginBottom = '30px';
        
        const info = document.createElement('p');
        info.textContent = `En ${country.name} se habla: ${country.language}`;
        info.style.color = 'white';
        info.style.fontSize = '1.5rem';
        info.style.marginBottom = '30px';
        
        const musicInfo = document.createElement('p');
        musicInfo.textContent = `🎵 Música típica: ${country.music}`;
        musicInfo.style.color = 'white';
        musicInfo.style.fontSize = '1.2rem';
        musicInfo.style.marginBottom = '30px';
        
        const completeBtn = document.createElement('button');
        completeBtn.textContent = '¡Entendido!';
        completeBtn.className = 'btn-primary';
        completeBtn.addEventListener('click', () => {
            this.gameComplete(50);
        });
        
        soundDiv.appendChild(title);
        soundDiv.appendChild(info);
        soundDiv.appendChild(musicInfo);
        soundDiv.appendChild(completeBtn);
        container.appendChild(soundDiv);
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

    addPoints(points) {
        this.gamePoints += points;
        this.updateGamePoints();
    }

    updateGamePoints() {
        const pointsEl = document.getElementById('game-points');
        if (pointsEl) {
            pointsEl.textContent = this.gamePoints;
        }
    }

    gameComplete(bonusPoints) {
        this.addPoints(bonusPoints);
        
        // Actualizar estadísticas globales
        if (window.gameApp) {
            window.gameApp.addPoints(this.gamePoints);
            window.gameApp.stats.gamesCompleted++;
            window.gameApp.saveProgress();
        }
        
        setTimeout(() => {
            alert(`¡Juego completado! 🎉\nPuntos ganados: ${this.gamePoints}`);
            document.getElementById('exit-game-btn').click();
        }, 500);
    }
}

// Instancia global del motor de juegos
const gameEngine = new GameEngine();
