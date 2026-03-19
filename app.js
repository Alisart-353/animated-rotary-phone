// ===== COUNTRY DATABASE =====
const countriesData = {
    venezuela: {
        name: "Venezuela",
        capital: "Caracas",
        flag: "🇻🇪",
        continent: "América del Sur",
        language: "Español",
        currency: "Bolívar",
        population: "28 millones",
        position: { top: "45%", left: "25%" },
        landmarks: [
            {
                icon: "🏛️",
                name: "Plaza Bolívar",
                description: "La plaza principal donde está la estatua de Simón Bolívar, el Libertador de Venezuela"
            },
            {
                icon: "💧",
                name: "Salto Ángel",
                description: "¡La cascada más alta del mundo! Tiene 979 metros de altura"
            },
            {
                icon: "🏔️",
                name: "Los Andes",
                description: "Montañas altísimas donde hay nieve y hace mucho frío"
            },
            {
                icon: "🏜️",
                name: "Desierto",
                description: "En San Juan de los Morros hay un hermoso desierto con dunas de arena"
            },
            {
                icon: "🏖️",
                name: "Playas de Morrocoy",
                description: "Playas hermosas con agua cristalina y arena blanca"
            }
        ],
        facts: [
            { icon: "🗣️", text: "En Venezuela se habla español" },
            { icon: "🍽️", text: "La comida típica es la arepa, el pabellón y las hallacas" },
            { icon: "⚽", text: "El deporte más popular es el béisbol" },
            { icon: "🎵", text: "La música tradicional incluye el joropo y la gaita" },
            { icon: "🦜", text: "El ave nacional es el turpial" }
        ],
        games: [
            { id: "memory-flags", icon: "🎴", name: "Memoria: Banderas", type: "memory" },
            { id: "memory-capitals", icon: "🏛️", name: "Memoria: Capitales", type: "memory" },
            { id: "maze", icon: "🧩", name: "Laberinto del Ángel", type: "maze" },
            { id: "search", icon: "🔍", name: "¿Dónde está?", type: "search" },
            { id: "puzzle", icon: "🗺️", name: "Puzzle del Mapa", type: "puzzle" },
            { id: "trivia", icon: "❓", name: "Trivia Venezolana", type: "trivia" }
        ]
    },
    mexico: {
        name: "México",
        capital: "Ciudad de México",
        flag: "🇲🇽",
        continent: "América del Norte",
        language: "Español",
        currency: "Peso",
        population: "128 millones",
        position: { top: "35%", left: "15%" },
        landmarks: [
            {
                icon: "🏛️",
                name: "Chichén Itzá",
                description: "Una pirámide maya antigua que es una de las 7 maravillas del mundo"
            },
            {
                icon: "🏖️",
                name: "Cancún",
                description: "Playas hermosas con agua turquesa del Mar Caribe"
            },
            {
                icon: "🌮",
                name: "Mercado",
                description: "Mercados coloridos llenos de comida deliciosa y artesanías"
            }
        ],
        facts: [
            { icon: "🗣️", text: "En México se habla español y también lenguas indígenas" },
            { icon: "🌮", text: "Los tacos, enchiladas y tamales son comidas típicas" },
            { icon: "🎨", text: "México tiene pintores famosos como Frida Kahlo y Diego Rivera" },
            { icon: "🦅", text: "El símbolo nacional es el águila devorando una serpiente" }
        ],
        games: [
            { id: "memory-flags", icon: "🎴", name: "Memoria: Banderas", type: "memory" },
            { id: "memory-capitals", icon: "🏛️", name: "Memoria: Capitales", type: "memory" },
            { id: "maze", icon: "🧩", name: "Laberinto Maya", type: "maze" },
            { id: "search", icon: "🔍", name: "Busca el Sombrero", type: "search" }
        ]
    },
    brasil: {
        name: "Brasil",
        capital: "Brasilia",
        flag: "🇧🇷",
        continent: "América del Sur",
        language: "Portugués",
        currency: "Real",
        population: "215 millones",
        position: { top: "50%", left: "32%" },
        landmarks: [
            {
                icon: "🗿",
                name: "Cristo Redentor",
                description: "Una estatua gigante de Jesús en Río de Janeiro"
            },
            {
                icon: "🌳",
                name: "Amazonas",
                description: "El bosque tropical más grande del mundo lleno de animales"
            },
            {
                icon: "🏖️",
                name: "Copacabana",
                description: "Una playa famosa en Río de Janeiro"
            }
        ],
        facts: [
            { icon: "🗣️", text: "En Brasil se habla portugués, no español" },
            { icon: "⚽", text: "Brasil ha ganado la Copa del Mundo 5 veces" },
            { icon: "🎉", text: "El Carnaval de Río es la fiesta más grande del mundo" },
            { icon: "🦜", text: "En el Amazonas viven tucanes, jaguares y delfines rosados" }
        ],
        games: [
            { id: "memory-flags", icon: "🎴", name: "Memoria: Banderas", type: "memory" },
            { id: "maze", icon: "🧩", name: "Laberinto Amazónico", type: "maze" },
            { id: "search", icon: "🔍", name: "Encuentra al Tucán", type: "search" }
        ]
    },
    espana: {
        name: "España",
        capital: "Madrid",
        flag: "🇪🇸",
        continent: "Europa",
        language: "Español",
        currency: "Euro",
        population: "47 millones",
        position: { top: "25%", left: "48%" },
        landmarks: [
            {
                icon: "🏰",
                name: "La Sagrada Familia",
                description: "Una iglesia increíble en Barcelona diseñada por Gaudí"
            },
            {
                icon: "🏛️",
                name: "La Alhambra",
                description: "Un palacio árabe hermoso en Granada"
            },
            {
                icon: "🎨",
                name: "Museo del Prado",
                description: "Un museo con pinturas de artistas famosos como Velázquez"
            }
        ],
        facts: [
            { icon: "🗣️", text: "En España se habla español, catalán, gallego y vasco" },
            { icon: "🥘", text: "La paella y las tapas son comidas típicas" },
            { icon: "⚽", text: "El fútbol es el deporte más popular" },
            { icon: "💃", text: "El flamenco es un baile tradicional muy famoso" }
        ],
        games: [
            { id: "memory-flags", icon: "🎴", name: "Memoria: Banderas", type: "memory" },
            { id: "maze", icon: "🧩", name: "Laberinto del Palacio", type: "maze" },
            { id: "trivia", icon: "❓", name: "Trivia Española", type: "trivia" }
        ]
    },
    japon: {
        name: "Japón",
        capital: "Tokio",
        flag: "🇯🇵",
        continent: "Asia",
        language: "Japonés",
        currency: "Yen",
        population: "125 millones",
        position: { top: "30%", left: "82%" },
        landmarks: [
            {
                icon: "🗼",
                name: "Torre de Tokio",
                description: "Una torre altísima con vistas increíbles de la ciudad"
            },
            {
                icon: "🏯",
                name: "Monte Fuji",
                description: "Una montaña sagrada con forma perfecta de volcán"
            },
            {
                icon: "🌸",
                name: "Jardines de Cerezo",
                description: "Jardines llenos de árboles con flores rosadas llamadas sakura"
            }
        ],
        facts: [
            { icon: "🗣️", text: "En Japón se habla japonés y usan tres sistemas de escritura" },
            { icon: "🍱", text: "El sushi, ramen y tempura son comidas típicas" },
            { icon: "🥋", text: "Las artes marciales como karate y judo son de Japón" },
            { icon: "🤖", text: "Japón es famoso por su tecnología y robots" }
        ],
        games: [
            { id: "memory-flags", icon: "🎴", name: "Memoria: Banderas", type: "memory" },
            { id: "search", icon: "🔍", name: "Encuentra el Origami", type: "search" },
            { id: "trivia", icon: "❓", name: "Trivia Japonesa", type: "trivia" }
        ]
    },
    egipto: {
        name: "Egipto",
        capital: "El Cairo",
        flag: "🇪🇬",
        continent: "África",
        language: "Árabe",
        currency: "Libra egipcia",
        population: "104 millones",
        position: { top: "35%", left: "52%" },
        landmarks: [
            {
                icon: "🔺",
                name: "Pirámides de Giza",
                description: "Pirámides gigantes construidas hace más de 4,500 años"
            },
            {
                icon: "🗿",
                name: "La Esfinge",
                description: "Una estatua enorme con cuerpo de león y cabeza humana"
            },
            {
                icon: "🏛️",
                name: "Templos de Luxor",
                description: "Templos antiguos con columnas gigantes y jeroglíficos"
            }
        ],
        facts: [
            { icon: "🗣️", text: "En Egipto se habla árabe" },
            { icon: "🏺", text: "Los antiguos egipcios crearon las momias y los jeroglíficos" },
            { icon: "🐪", text: "Los camellos son animales importantes en el desierto" },
            { icon: "🌊", text: "El río Nilo es el más largo del mundo" }
        ],
        games: [
            { id: "memory-flags", icon: "🎴", name: "Memoria: Banderas", type: "memory" },
            { id: "maze", icon: "🧩", name: "Laberinto de la Pirámide", type: "maze" },
            { id: "search", icon: "🔍", name: "Busca la Momia", type: "search" }
        ]
    }
};

// ===== GLOBAL STATE =====
let gameState = {
    currentCountry: null,
    currentLandmarkIndex: 0,
    visitedCountries: new Set(),
    totalPoints: 0,
    gamesCompleted: [],
    achievements: [],
    currentScreen: 'welcome',
    playerProgress: {}
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    loadGameState();
    setupEventListeners();
    initializeApp();
});

function initializeApp() {
    setTimeout(() => {
        document.getElementById('loadingScreen').classList.add('hidden');
        document.getElementById('mainContainer').classList.remove('hidden');
    }, 2000);
}

function loadGameState() {
    const saved = localStorage.getItem('mapamundiGameState');
    if (saved) {
        const parsed = JSON.parse(saved);
        gameState.visitedCountries = new Set(parsed.visitedCountries || []);
        gameState.totalPoints = parsed.totalPoints || 0;
        gameState.gamesCompleted = parsed.gamesCompleted || [];
        gameState.achievements = parsed.achievements || [];
        updatePointsDisplay();
    }
}

function saveGameState() {
    const toSave = {
        visitedCountries: Array.from(gameState.visitedCountries),
        totalPoints: gameState.totalPoints,
        gamesCompleted: gameState.gamesCompleted,
        achievements: gameState.achievements
    };
    localStorage.setItem('mapamundiGameState', JSON.stringify(toSave));
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
    // Welcome screen
    document.getElementById('startJourneyBtn').addEventListener('click', showMapScreen);
    
    // Map screen
    document.getElementById('randomCountryBtn').addEventListener('click', selectRandomCountry);
    document.getElementById('viewPassportMapBtn').addEventListener('click', openPassportModal);
    
    // Header buttons
    document.getElementById('passportBtn').addEventListener('click', openPassportModal);
    document.getElementById('aiAgentBtn').addEventListener('click', openAIAgent);
    
    // Exploration screen
    document.getElementById('landmarkPrev').addEventListener('click', () => navigateLandmarks(-1));
    document.getElementById('landmarkNext').addEventListener('click', () => navigateLandmarks(1));
    document.getElementById('closeExplorationBtn').addEventListener('click', showMapScreen);
    document.getElementById('completeCountryBtn').addEventListener('click', completeCountry);
    
    // Game screen
    document.getElementById('exitGameBtn').addEventListener('click', returnToExploration);
    
    // Modals
    document.getElementById('closePassportModal').addEventListener('click', closePassportModal);
    document.getElementById('closeAiModal').addEventListener('click', closeAIModal);
    document.getElementById('nextCountryBtn').addEventListener('click', () => {
        closeCelebrationModal();
        showMapScreen();
    });
    document.getElementById('viewPassportBtn').addEventListener('click', () => {
        closeCelebrationModal();
        openPassportModal();
    });
    
    // AI Chat
    document.getElementById('sendChatBtn').addEventListener('click', sendChatMessage);
    document.getElementById('chatInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendChatMessage();
    });
    
    // Suggestion buttons
    document.querySelectorAll('.suggestion-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.getElementById('chatInput').value = e.target.textContent;
            sendChatMessage();
        });
    });
}

// ===== SCREEN MANAGEMENT =====
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
    gameState.currentScreen = screenId;
}

function showMapScreen() {
    showScreen('mapScreen');
    renderWorldMap();
}

function showFlightScreen(countryId) {
    showScreen('flightScreen');
    const country = countriesData[countryId];
    document.getElementById('flightDestination').textContent = `Volando hacia ${country.name} ${country.flag}`;
    
    setTimeout(() => {
        document.getElementById('flightStatus').textContent = 'En el aire...';
    }, 1000);
    
    setTimeout(() => {
        document.getElementById('flightStatus').textContent = 'Preparando aterrizaje...';
    }, 3000);
    
    setTimeout(() => {
        showExplorationScreen(countryId);
    }, 5000);
}

function showExplorationScreen(countryId) {
    showScreen('explorationScreen');
    gameState.currentCountry = countryId;
    gameState.currentLandmarkIndex = 0;
    const country = countriesData[countryId];
    
    // Update header
    document.getElementById('countryFlag').textContent = country.flag;
    document.getElementById('countryName').textContent = country.name;
    document.getElementById('countryCapital').textContent = `Capital: ${country.capital}`;
    
    // Render landmarks
    renderLandmarks(country);
    
    // Render games
    renderGames(country);
    
    // Render facts
    renderFacts(country);
}

// ===== WORLD MAP =====
function renderWorldMap() {
    const mapElement = document.getElementById('worldMap');
    mapElement.innerHTML = '<h3 style="color: white; text-align: center;">🗺️ Haz clic en un país para viajar</h3>';
    
    Object.keys(countriesData).forEach(countryId => {
        const country = countriesData[countryId];
        const marker = document.createElement('div');
        marker.className = 'country-marker';
        if (gameState.visitedCountries.has(countryId)) {
            marker.classList.add('visited');
        }
        marker.style.top = country.position.top;
        marker.style.left = country.position.left;
        marker.textContent = country.flag;
        marker.title = country.name;
        
        marker.addEventListener('click', () => selectCountry(countryId));
        marker.addEventListener('mouseenter', (e) => showCountryTooltip(e, country));
        marker.addEventListener('mouseleave', hideCountryTooltip);
        
        mapElement.appendChild(marker);
    });
}

function showCountryTooltip(e, country) {
    const tooltip = document.getElementById('countryTooltip');
    tooltip.innerHTML = `
        <strong>${country.flag} ${country.name}</strong><br>
        Capital: ${country.capital}<br>
        Continente: ${country.continent}
    `;
    tooltip.style.left = e.pageX + 'px';
    tooltip.style.top = e.pageY + 'px';
    tooltip.classList.add('show');
}

function hideCountryTooltip() {
    document.getElementById('countryTooltip').classList.remove('show');
}

function selectCountry(countryId) {
    playSound('click');
    showFlightScreen(countryId);
}

function selectRandomCountry() {
    const countryIds = Object.keys(countriesData);
    const randomId = countryIds[Math.floor(Math.random() * countryIds.length)];
    selectCountry(randomId);
}

// ===== LANDMARKS =====
function renderLandmarks(country) {
    const display = document.getElementById('landmarkDisplay');
    display.innerHTML = '';
    
    country.landmarks.forEach((landmark, index) => {
        const item = document.createElement('div');
        item.className = 'landmark-item';
        if (index === 0) item.classList.add('active');
        
        item.innerHTML = `
            <div class="landmark-icon">${landmark.icon}</div>
            <h3 class="landmark-name">${landmark.name}</h3>
            <p class="landmark-description">${landmark.description}</p>
        `;
        
        display.appendChild(item);
    });
}

function navigateLandmarks(direction) {
    const country = countriesData[gameState.currentCountry];
    const landmarks = document.querySelectorAll('.landmark-item');
    
    landmarks[gameState.currentLandmarkIndex].classList.remove('active');
    
    gameState.currentLandmarkIndex += direction;
    
    if (gameState.currentLandmarkIndex < 0) {
        gameState.currentLandmarkIndex = landmarks.length - 1;
    } else if (gameState.currentLandmarkIndex >= landmarks.length) {
        gameState.currentLandmarkIndex = 0;
    }
    
    landmarks[gameState.currentLandmarkIndex].classList.add('active');
}

// ===== GAMES =====
function renderGames(country) {
    const grid = document.getElementById('gamesGrid');
    grid.innerHTML = '';
    
    country.games.forEach(game => {
        const card = document.createElement('div');
        card.className = 'game-card';
        
        const gameKey = `${gameState.currentCountry}-${game.id}`;
        if (gameState.gamesCompleted.includes(gameKey)) {
            card.classList.add('completed');
        }
        
        card.innerHTML = `
            <div class="game-icon">${game.icon}</div>
            <h4 class="game-name">${game.name}</h4>
            <p class="game-description">¡Toca para jugar!</p>
        `;
        
        card.addEventListener('click', () => startGame(game));
        grid.appendChild(card);
    });
}

function startGame(game) {
    showScreen('gameScreen');
    document.getElementById('gameTitle').textContent = game.name;
    
    const content = document.getElementById('gameContent');
    content.innerHTML = '';
    
    switch(game.type) {
        case 'memory':
            if (game.id === 'memory-flags') {
                initMemoryFlagsGame(content);
            } else if (game.id === 'memory-capitals') {
                initMemoryCapitalsGame(content);
            }
            break;
        case 'maze':
            initMazeGame(content);
            break;
        case 'search':
            initSearchGame(content);
            break;
        case 'puzzle':
            initPuzzleGame(content);
            break;
        case 'trivia':
            initTriviaGame(content);
            break;
    }
}

// Memory Game: Flags
function initMemoryFlagsGame(container) {
    const countries = ['🇻🇪', '🇲🇽', '🇧🇷', '🇪🇸', '🇯🇵', '🇪🇬'];
    const cards = [...countries, ...countries].sort(() => Math.random() - 0.5);
    
    let flippedCards = [];
    let matchedPairs = 0;
    
    const grid = document.createElement('div');
    grid.className = 'memory-grid';
    
    cards.forEach((flag, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.dataset.flag = flag;
        card.dataset.index = index;
        card.textContent = '?';
        
        card.addEventListener('click', () => {
            if (flippedCards.length < 2 && !card.classList.contains('flipped') && !card.classList.contains('matched')) {
                card.classList.add('flipped');
                card.textContent = flag;
                flippedCards.push(card);
                
                if (flippedCards.length === 2) {
                    setTimeout(() => checkMatch(), 800);
                }
            }
        });
        
        grid.appendChild(card);
    });
    
    function checkMatch() {
        const [card1, card2] = flippedCards;
        
        if (card1.dataset.flag === card2.dataset.flag) {
            card1.classList.add('matched');
            card2.classList.add('matched');
            matchedPairs++;
            playSound('success');
            
            if (matchedPairs === countries.length) {
                setTimeout(() => {
                    completeGame(100);
                }, 500);
            }
        } else {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            card1.textContent = '?';
            card2.textContent = '?';
            playSound('error');
        }
        
        flippedCards = [];
    }
    
    container.appendChild(grid);
}

// Memory Game: Capitals
function initMemoryCapitalsGame(container) {
    const pairs = [
        { country: 'Venezuela', capital: 'Caracas' },
        { country: 'México', capital: 'CDMX' },
        { country: 'Brasil', capital: 'Brasilia' },
        { country: 'España', capital: 'Madrid' },
        { country: 'Japón', capital: 'Tokio' },
        { country: 'Egipto', capital: 'El Cairo' }
    ];
    
    const allCards = [];
    pairs.forEach(pair => {
        allCards.push({ text: pair.country, value: pair.country });
        allCards.push({ text: pair.capital, value: pair.country });
    });
    
    allCards.sort(() => Math.random() - 0.5);
    
    let flippedCards = [];
    let matchedPairs = 0;
    
    const grid = document.createElement('div');
    grid.className = 'memory-grid';
    
    allCards.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.dataset.value = item.value;
        card.textContent = '?';
        
        card.addEventListener('click', () => {
            if (flippedCards.length < 2 && !card.classList.contains('flipped') && !card.classList.contains('matched')) {
                card.classList.add('flipped');
                card.textContent = item.text;
                flippedCards.push({ card, item });
                
                if (flippedCards.length === 2) {
                    setTimeout(() => checkMatch(), 800);
                }
            }
        });
        
        grid.appendChild(card);
    });
    
    function checkMatch() {
        const [obj1, obj2] = flippedCards;
        
        if (obj1.item.value === obj2.item.value) {
            obj1.card.classList.add('matched');
            obj2.card.classList.add('matched');
            matchedPairs++;
            playSound('success');
            
            if (matchedPairs === pairs.length) {
                setTimeout(() => {
                    completeGame(150);
                }, 500);
            }
        } else {
            obj1.card.classList.remove('flipped');
            obj2.card.classList.remove('flipped');
            obj1.card.textContent = '?';
            obj2.card.textContent = '?';
            playSound('error');
        }
        
        flippedCards = [];
    }
    
    container.appendChild(grid);
}

// Maze Game
function initMazeGame(container) {
    const maze = [
        [0, 0, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 1, 0, 1],
        [1, 1, 1, 0, 0, 0, 1],
        [1, 0, 0, 0, 1, 0, 1],
        [1, 0, 1, 1, 1, 0, 0],
        [1, 0, 0, 0, 0, 1, 3],
    ];
    
    let playerPos = { row: 0, col: 0 };
    
    const mazeContainer = document.createElement('div');
    mazeContainer.className = 'maze-container';
    
    const instructions = document.createElement('p');
    instructions.textContent = '🎮 Usa las flechas del teclado para moverte hasta la meta 🏆';
    instructions.style.textAlign = 'center';
    instructions.style.fontSize = '1.2rem';
    instructions.style.marginBottom = '20px';
    
    const grid = document.createElement('div');
    grid.className = 'maze-grid';
    grid.style.gridTemplateColumns = `repeat(${maze[0].length}, 1fr)`;
    
    function renderMaze() {
        grid.innerHTML = '';
        maze.forEach((row, r) => {
            row.forEach((cell, c) => {
                const cellDiv = document.createElement('div');
                cellDiv.className = 'maze-cell';
                
                if (cell === 1) {
                    cellDiv.classList.add('wall');
                } else if (r === playerPos.row && c === playerPos.col) {
                    cellDiv.classList.add('player');
                    cellDiv.textContent = '🧒';
                } else if (cell === 3) {
                    cellDiv.classList.add('goal');
                    cellDiv.textContent = '🏆';
                }
                
                grid.appendChild(cellDiv);
            });
        });
    }
    
    function movePlayer(dr, dc) {
        const newRow = playerPos.row + dr;
        const newCol = playerPos.col + dc;
        
        if (newRow >= 0 && newRow < maze.length && 
            newCol >= 0 && newCol < maze[0].length &&
            maze[newRow][newCol] !== 1) {
            
            playerPos.row = newRow;
            playerPos.col = newCol;
            
            if (maze[newRow][newCol] === 3) {
                playSound('success');
                setTimeout(() => completeGame(200), 500);
            }
            
            renderMaze();
        }
    }
    
    document.addEventListener('keydown', (e) => {
        if (gameState.currentScreen !== 'gameScreen') return;
        
        switch(e.key) {
            case 'ArrowUp': movePlayer(-1, 0); break;
            case 'ArrowDown': movePlayer(1, 0); break;
            case 'ArrowLeft': movePlayer(0, -1); break;
            case 'ArrowRight': movePlayer(0, 1); break;
        }
    });
    
    renderMaze();
    mazeContainer.appendChild(instructions);
    mazeContainer.appendChild(grid);
    container.appendChild(mazeContainer);
}

// Search Game
function initSearchGame(container) {
    const items = ['🏛️', '🌳', '🏖️', '🏔️', '🦜', '🐪', '🌮', '🍱', '🎭', '🎨', '⚽', '🎵'];
    const targetIndex = Math.floor(Math.random() * items.length);
    const target = items[targetIndex];
    
    const scene = document.createElement('div');
    scene.className = 'search-scene';
    
    const targetDisplay = document.createElement('div');
    targetDisplay.className = 'search-target';
    targetDisplay.innerHTML = `<strong>🔍 Encuentra:</strong> <span style="font-size: 3rem">${target}</span>`;
    
    const itemsGrid = document.createElement('div');
    itemsGrid.className = 'search-items';
    
    const allItems = [...items, ...items, ...items].sort(() => Math.random() - 0.5);
    
    allItems.forEach((item, index) => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'search-item';
        itemDiv.textContent = item;
        
        itemDiv.addEventListener('click', () => {
            if (item === target) {
                playSound('success');
                itemDiv.style.transform = 'scale(1.5)';
                itemDiv.style.background = 'gold';
                setTimeout(() => completeGame(80), 800);
            } else {
                playSound('error');
                itemDiv.style.opacity = '0.3';
            }
        });
        
        itemsGrid.appendChild(itemDiv);
    });
    
    scene.appendChild(targetDisplay);
    scene.appendChild(itemsGrid);
    container.appendChild(scene);
}

// Puzzle Game
function initPuzzleGame(container) {
    const message = document.createElement('div');
    message.style.textAlign = 'center';
    message.style.fontSize = '1.5rem';
    message.style.padding = '40px';
    message.innerHTML = `
        <h3>🗺️ Rompecabezas del Mapa</h3>
        <p style="margin: 30px 0;">Arrastra las piezas para completar el mapa de ${countriesData[gameState.currentCountry].name}</p>
        <button class="btn-primary" onclick="completeGame(120)">Completar Puzzle</button>
    `;
    container.appendChild(message);
}

// Trivia Game
function initTriviaGame(container) {
    const country = countriesData[gameState.currentCountry];
    const questions = [
        {
            question: `¿Cuál es la capital de ${country.name}?`,
            options: [country.capital, 'París', 'Londres', 'Roma'],
            correct: 0
        },
        {
            question: `¿Qué idioma se habla en ${country.name}?`,
            options: [country.language, 'Francés', 'Alemán', 'Italiano'],
            correct: 0
        },
        {
            question: `¿En qué continente está ${country.name}?`,
            options: [country.continent, 'Europa', 'Asia', 'Oceanía'],
            correct: 0
        }
    ];
    
    let currentQuestion = 0;
    let correctAnswers = 0;
    
    function showQuestion() {
        container.innerHTML = '';
        
        if (currentQuestion >= questions.length) {
            container.innerHTML = `
                <div style="text-align: center; padding: 40px;">
                    <h2>🎉 ¡Completaste la trivia!</h2>
                    <p style="font-size: 1.5rem; margin: 20px 0;">Respuestas correctas: ${correctAnswers}/${questions.length}</p>
                    <button class="btn-primary" onclick="completeGame(${correctAnswers * 50})">Continuar</button>
                </div>
            `;
            return;
        }
        
        const q = questions[currentQuestion];
        const shuffled = [...q.options].sort(() => Math.random() - 0.5);
        
        const triviaDiv = document.createElement('div');
        triviaDiv.style.padding = '40px';
        triviaDiv.style.textAlign = 'center';
        
        triviaDiv.innerHTML = `
            <h3 style="margin-bottom: 30px; font-size: 1.8rem;">${q.question}</h3>
            <div style="display: grid; gap: 15px; max-width: 500px; margin: 0 auto;">
                ${shuffled.map((option, i) => `
                    <button class="trivia-option btn-secondary" data-option="${option}" style="padding: 20px; font-size: 1.2rem;">
                        ${option}
                    </button>
                `).join('')}
            </div>
            <p style="margin-top: 20px; font-size: 1.2rem;">Pregunta ${currentQuestion + 1} de ${questions.length}</p>
        `;
        
        container.appendChild(triviaDiv);
        
        document.querySelectorAll('.trivia-option').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const selected = e.target.dataset.option;
                if (selected === q.options[q.correct]) {
                    correctAnswers++;
                    playSound('success');
                    e.target.style.background = 'green';
                } else {
                    playSound('error');
                    e.target.style.background = 'red';
                }
                
                setTimeout(() => {
                    currentQuestion++;
                    showQuestion();
                }, 1000);
            });
        });
    }
    
    showQuestion();
}

function completeGame(points) {
    gameState.totalPoints += points;
    const gameKey = `${gameState.currentCountry}-${document.getElementById('gameTitle').textContent}`;
    if (!gameState.gamesCompleted.includes(gameKey)) {
        gameState.gamesCompleted.push(gameKey);
    }
    saveGameState();
    updatePointsDisplay();
    playSound('success');
    
    alert(`🎉 ¡Ganaste ${points} puntos! Total: ${gameState.totalPoints}`);
    returnToExploration();
}

function returnToExploration() {
    showExplorationScreen(gameState.currentCountry);
}

// ===== FACTS =====
function renderFacts(country) {
    const list = document.getElementById('factsList');
    list.innerHTML = '';
    
    country.facts.forEach(fact => {
        const item = document.createElement('div');
        item.className = 'fact-item';
        item.innerHTML = `
            <div class="fact-icon">${fact.icon}</div>
            <div class="fact-text">${fact.text}</div>
        `;
        list.appendChild(item);
    });
}

// ===== COUNTRY COMPLETION =====
function completeCountry() {
    gameState.visitedCountries.add(gameState.currentCountry);
    gameState.totalPoints += 200;
    saveGameState();
    updatePointsDisplay();
    showCelebrationModal();
    checkAchievements();
}

function showCelebrationModal() {
    const country = countriesData[gameState.currentCountry];
    document.getElementById('celebrationText').textContent = `¡Has completado tu viaje por ${country.name}!`;
    document.getElementById('stampEarned').textContent = country.flag;
    document.getElementById('pointsEarned').textContent = '200';
    
    const modal = document.getElementById('celebrationModal');
    modal.classList.add('show');
}

function closeCelebrationModal() {
    document.getElementById('celebrationModal').classList.remove('show');
}

// ===== PASSPORT MODAL =====
function openPassportModal() {
    document.getElementById('countriesVisited').textContent = gameState.visitedCountries.size;
    document.getElementById('totalStars').textContent = gameState.totalPoints;
    document.getElementById('gamesCompleted').textContent = gameState.gamesCompleted.length;
    
    renderStamps();
    renderAchievements();
    
    document.getElementById('passportModal').classList.add('show');
}

function closePassportModal() {
    document.getElementById('passportModal').classList.remove('show');
}

function renderStamps() {
    const grid = document.getElementById('stampsGrid');
    grid.innerHTML = '';
    
    if (gameState.visitedCountries.size === 0) {
        grid.innerHTML = '<p style="text-align: center; grid-column: 1/-1;">¡Aún no has visitado ningún país! 🌍</p>';
        return;
    }
    
    gameState.visitedCountries.forEach(countryId => {
        const country = countriesData[countryId];
        const stamp = document.createElement('div');
        stamp.className = 'stamp-card';
        stamp.innerHTML = `
            <div class="stamp-flag">${country.flag}</div>
            <div class="stamp-country">${country.name}</div>
            <div class="stamp-date">${new Date().toLocaleDateString()}</div>
        `;
        grid.appendChild(stamp);
    });
}

function renderAchievements() {
    const grid = document.getElementById('achievementsGrid');
    grid.innerHTML = '';
    
    const achievements = [
        { icon: '✈️', name: 'Primer Viaje', unlocked: gameState.visitedCountries.size >= 1 },
        { icon: '🌍', name: 'Explorador', unlocked: gameState.visitedCountries.size >= 3 },
        { icon: '🏆', name: 'Maestro Viajero', unlocked: gameState.visitedCountries.size >= 6 },
        { icon: '⭐', name: 'Coleccionista', unlocked: gameState.totalPoints >= 500 },
        { icon: '🎮', name: 'Gamer', unlocked: gameState.gamesCompleted.length >= 5 },
        { icon: '🧠', name: 'Genio', unlocked: gameState.gamesCompleted.length >= 10 }
    ];
    
    achievements.forEach(achievement => {
        const card = document.createElement('div');
        card.className = 'achievement-card';
        if (!achievement.unlocked) card.classList.add('locked');
        
        card.innerHTML = `
            <div class="achievement-icon">${achievement.icon}</div>
            <div class="achievement-name">${achievement.name}</div>
        `;
        grid.appendChild(card);
    });
}

function checkAchievements() {
    // Check for new achievements and notify player
    const newAchievements = [];
    
    if (gameState.visitedCountries.size === 1 && !gameState.achievements.includes('first-trip')) {
        newAchievements.push('✈️ ¡Primer Viaje!');
        gameState.achievements.push('first-trip');
    }
    
    if (gameState.visitedCountries.size === 3 && !gameState.achievements.includes('explorer')) {
        newAchievements.push('🌍 ¡Explorador!');
        gameState.achievements.push('explorer');
    }
    
    if (newAchievements.length > 0) {
        saveGameState();
    }
}

// ===== AI AGENT =====
function openAIAgent() {
    document.getElementById('aiAgentModal').classList.add('show');
}

function closeAIModal() {
    document.getElementById('aiAgentModal').classList.remove('show');
}

function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    addChatMessage(message, 'user');
    input.value = '';
    
    setTimeout(() => {
        const response = generateAIResponse(message);
        addChatMessage(response, 'agent');
    }, 1000);
}

function addChatMessage(text, sender) {
    const messagesDiv = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    const avatar = sender === 'user' ? '👧' : '🤖';
    
    messageDiv.innerHTML = `
        <div class="message-avatar">${avatar}</div>
        <div class="message-content">${text}</div>
    `;
    
    messagesDiv.appendChild(messageDiv);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function generateAIResponse(question) {
    const q = question.toLowerCase();
    const country = gameState.currentCountry ? countriesData[gameState.currentCountry] : null;
    
    if (q.includes('idioma')) {
        return country ? `En ${country.name} se habla ${country.language}. ¡Es muy interesante aprender otros idiomas!` : 
            '¡Depende del país que visites! Cada país tiene su propio idioma especial.';
    }
    
    if (q.includes('comen') || q.includes('comida')) {
        return country ? `La comida típica de ${country.name} es deliciosa. ${country.facts.find(f => f.icon === '🍽️')?.text || 'Tienen platos muy especiales'}` :
            'Cada país tiene comidas típicas únicas. ¡Cuando viajes a un país, aprenderás sobre su gastronomía!';
    }
    
    if (q.includes('capital')) {
        return country ? `La capital de ${country.name} es ${country.capital}. Es la ciudad más importante del país.` :
            '¡Cada país tiene una capital! Es la ciudad donde está el gobierno.';
    }
    
    if (q.includes('divertido') || q.includes('curiosidad')) {
        return country && country.facts.length > 0 ? country.facts[Math.floor(Math.random() * country.facts.length)].text :
            '¡El mundo está lleno de cosas divertidas! Viaja por diferentes países para descubrirlas.';
    }
    
    return '¡Qué pregunta interesante! Viaja por el mundo y descubrirás muchas cosas increíbles. ¿Qué país quieres visitar?';
}

// ===== UTILITY FUNCTIONS =====
function updatePointsDisplay() {
    document.getElementById('totalPoints').textContent = gameState.totalPoints;
}

function playSound(type) {
    // Sound functionality (can be expanded with actual audio files)
    console.log(`Playing sound: ${type}`);
}

// Make completeGame globally accessible for inline onclick
window.completeGame = completeGame;

// ===== WELCOME MESSAGE =====
console.log(`
🌍 Mi Primer Mapamundi Inteligente
✈️ ¡Bienvenido pequeño explorador!
🎮 Prepárate para viajar por el mundo

Desarrollado con ❤️ para niños curiosos
`);
