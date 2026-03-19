// Base de datos de países con información completa
const COUNTRIES_DATA = {
    venezuela: {
        id: 'venezuela',
        name: 'Venezuela',
        flag: '🇻🇪',
        continent: 'América del Sur',
        capital: 'Caracas',
        language: 'Español',
        currency: 'Bolívar',
        population: '28 millones',

        // Coordenadas en el mapa SVG (aproximadas)
        mapCoordinates: {
            x: 300,
            y: 320
        },

        // Lugares emblemáticos para explorar
        places: [
            {
                id: 'bolivar-monument',
                name: 'Monumento a Simón Bolívar',
                icon: '🗽',
                description: 'El libertador de América, un héroe venezolano que liberó 5 países.',
                type: 'monumento',
                visited: false
            },
            {
                id: 'plaza-bolivar',
                name: 'Plaza Bolívar',
                icon: '🏛️',
                description: 'El corazón de Caracas, donde los venezolanos se reúnen.',
                type: 'lugar',
                visited: false
            },
            {
                id: 'angel-falls',
                name: 'Salto Ángel',
                icon: '🏔️',
                description: 'La cascada más alta del mundo con 979 metros de altura.',
                type: 'naturaleza',
                visited: false
            },
            {
                id: 'andes-mountains',
                name: 'Andes Venezolanos',
                icon: '⛰️',
                description: 'Montañas con nieve donde puedes ver paisajes increíbles.',
                type: 'naturaleza',
                visited: false
            },
            {
                id: 'los-roques',
                name: 'Los Roques',
                icon: '🏝️',
                description: 'Playas paradisíacas con agua cristalina y arenas blancas.',
                type: 'naturaleza',
                visited: false
            },
            {
                id: 'medanos-coro',
                name: 'Médanos de Coro',
                icon: '🏜️',
                description: 'Un desierto mágico con dunas de arena en medio de Venezuela.',
                type: 'naturaleza',
                visited: false
            }
        ],

        // Juegos disponibles para este país
        games: [
            {
                id: 'memory-flags',
                name: 'Memoria: Banderas',
                icon: '🧠',
                type: 'memory',
                difficulty: 'Fácil',
                description: 'Encuentra las parejas de banderas de países sudamericanos',
                points: 100
            },
            {
                id: 'memory-capitals',
                name: 'Memoria: Capitales',
                icon: '🏙️',
                type: 'memory',
                difficulty: 'Medio',
                description: 'Relaciona cada país con su capital',
                points: 150
            },
            {
                id: 'maze-angel',
                name: 'Laberinto del Salto Ángel',
                icon: '🎯',
                type: 'maze',
                difficulty: 'Medio',
                description: 'Ayuda al explorador a llegar al Salto Ángel',
                points: 200
            },
            {
                id: 'find-bolivar',
                name: 'Encuentra a Bolívar',
                icon: '🔍',
                type: 'search',
                difficulty: 'Fácil',
                description: 'Busca al libertador en la multitud de la Plaza Bolívar',
                points: 100
            },
            {
                id: 'puzzle-map',
                name: 'Rompecabezas de Venezuela',
                icon: '🧩',
                type: 'puzzle',
                difficulty: 'Difícil',
                description: 'Arma el mapa de Venezuela',
                points: 250
            },
            {
                id: 'trivia-venezuela',
                name: 'Trivia Venezolana',
                icon: '❓',
                type: 'trivia',
                difficulty: 'Medio',
                description: 'Demuestra cuánto sabes sobre Venezuela',
                points: 150
            },
            {
                id: 'capital-location',
                name: 'Ubica la Capital',
                icon: '📍',
                type: 'location',
                difficulty: 'Fácil',
                description: 'Señala dónde está Caracas en el mapa',
                points: 100
            },
            {
                id: 'sounds-game',
                name: 'Sonidos de Venezuela',
                icon: '🎵',
                type: 'sounds',
                difficulty: 'Medio',
                description: 'Identifica música y sonidos típicos venezolanos',
                points: 150
            }
        ],

        // Datos curiosos sobre el país
        funFacts: [
            '🏔️ Venezuela tiene el Salto Ángel, la cascada más alta del mundo con 979 metros.',
            '⚡ El nombre Venezuela significa "pequeña Venecia" porque las casas sobre el agua recordaban a Venecia.',
            '🎂 Se dice que el brownie fue inventado en Venezuela por una confusión en una receta.',
            '⚾ El béisbol es el deporte más popular de Venezuela.',
            '🌺 Venezuela tiene todos los climas: playas, montañas con nieve, llanuras y desiertos.',
            '🦜 En Venezuela vive el ave nacional: el turpial, con colores amarillo, negro y blanco.',
            '🍫 Venezuela produce uno de los mejores cacaos del mundo para hacer chocolate.',
            '🎭 El Sistema de Orquestas Juveniles de Venezuela es famoso en todo el mundo.'
        ],

        // Preguntas para trivia
        triviaQuestions: [
            {
                question: '¿Cuál es la capital de Venezuela?',
                options: ['Caracas', 'Maracaibo', 'Valencia', 'Barquisimeto'],
                correct: 0
            },
            {
                question: '¿Qué cascada venezolana es la más alta del mundo?',
                options: ['Salto Ángel', 'Salto del Niágara', 'Salto Pará', 'Salto Kukenán'],
                correct: 0
            },
            {
                question: '¿Quién fue el libertador de Venezuela?',
                options: ['Simón Bolívar', 'Francisco de Miranda', 'Antonio José de Sucre', 'José Antonio Páez'],
                correct: 0
            },
            {
                question: '¿Qué idioma se habla en Venezuela?',
                options: ['Español', 'Portugués', 'Inglés', 'Francés'],
                correct: 0
            },
            {
                question: '¿Qué deporte es más popular en Venezuela?',
                options: ['Béisbol', 'Fútbol', 'Baloncesto', 'Tenis'],
                correct: 0
            },
            {
                question: '¿Cuál es el ave nacional de Venezuela?',
                options: ['Turpial', 'Águila', 'Loro', 'Flamenco'],
                correct: 0
            },
            {
                question: '¿Qué significa el nombre "Venezuela"?',
                options: ['Pequeña Venecia', 'Tierra de gracia', 'País hermoso', 'Tierra del oro'],
                correct: 0
            },
            {
                question: '¿Dónde están los Médanos de Coro?',
                options: ['En Venezuela', 'En Brasil', 'En Colombia', 'En Perú'],
                correct: 0
            }
        ],

        // Datos para el juego de memoria de banderas
        memoryFlags: [
            { id: 1, country: 'Venezuela', flag: '🇻🇪' },
            { id: 2, country: 'Colombia', flag: '🇨🇴' },
            { id: 3, country: 'Brasil', flag: '🇧🇷' },
            { id: 4, country: 'Argentina', flag: '🇦🇷' },
            { id: 5, country: 'Chile', flag: '🇨🇱' },
            { id: 6, country: 'Perú', flag: '🇵🇪' },
            { id: 7, country: 'Ecuador', flag: '🇪🇨' },
            { id: 8, country: 'Uruguay', flag: '🇺🇾' }
        ],

        // Datos para el juego de memoria de capitales
        memoryCapitals: [
            { id: 1, country: 'Venezuela', capital: 'Caracas' },
            { id: 2, country: 'Colombia', capital: 'Bogotá' },
            { id: 3, country: 'Brasil', capital: 'Brasilia' },
            { id: 4, country: 'Argentina', capital: 'Buenos Aires' },
            { id: 5, country: 'Chile', capital: 'Santiago' },
            { id: 6, country: 'Perú', capital: 'Lima' }
        ],

        // Música/sonidos típicos
        sounds: [
            { id: 1, name: 'Joropo', description: 'Música folclórica venezolana', emoji: '🎵' },
            { id: 2, name: 'Gaita', description: 'Música navideña del Zulia', emoji: '🎶' },
            { id: 3, name: 'Arpa', description: 'Instrumento típico de los llanos', emoji: '🎻' }
        ],

        color: '#FFD700', // Color representativo (amarillo de la bandera)
        unlocked: true, // Si está desbloqueado desde el inicio
        completed: false, // Si el usuario completó todos los juegos
        stars: 0, // Estrellas ganadas (máximo 3)
        visitDate: null // Fecha de visita
    },

    // Plantilla para agregar más países fácilmente
    colombia: {
        id: 'colombia',
        name: 'Colombia',
        flag: '🇨🇴',
        continent: 'América del Sur',
        capital: 'Bogotá',
        language: 'Español',
        mapCoordinates: { x: 280, y: 300 },
        places: [
            { id: 'cartagena', name: 'Cartagena', icon: '🏰', description: 'Ciudad amurallada histórica', type: 'monumento' },
            { id: 'coffee-zone', name: 'Zona Cafetera', icon: '☕', description: 'Donde se cultiva el mejor café del mundo', type: 'naturaleza' }
        ],
        games: [
            { id: 'trivia-colombia', name: 'Trivia Colombiana', icon: '❓', type: 'trivia', difficulty: 'Medio', points: 150 }
        ],
        funFacts: [
            '☕ Colombia es el tercer productor de café del mundo.',
            '🦋 Colombia tiene la mayor cantidad de especies de mariposas del mundo.'
        ],
        triviaQuestions: [
            { question: '¿Cuál es la capital de Colombia?', options: ['Bogotá', 'Medellín', 'Cali', 'Cartagena'], correct: 0 }
        ],
        color: '#FFD700',
        unlocked: false,
        completed: false,
        stars: 0,
        visitDate: null
    },

    brasil: {
        id: 'brasil',
        name: 'Brasil',
        flag: '🇧🇷',
        continent: 'América del Sur',
        capital: 'Brasília',
        language: 'Portugués',
        mapCoordinates: { x: 380, y: 340 },
        places: [
            { id: 'cristo-redentor', name: 'Cristo Redentor', icon: '⛪', description: 'Estatua icónica en Río de Janeiro', type: 'monumento' },
            { id: 'amazon', name: 'Amazonas', icon: '🌳', description: 'El pulmón del planeta', type: 'naturaleza' }
        ],
        games: [
            { id: 'trivia-brasil', name: 'Trivia Brasileña', icon: '❓', type: 'trivia', difficulty: 'Medio', points: 150 }
        ],
        funFacts: [
            '⚽ Brasil ha ganado 5 Copas del Mundo de fútbol.',
            '🌳 La selva amazónica produce el 20% del oxígeno del mundo.'
        ],
        triviaQuestions: [
            { question: '¿Cuál es la capital de Brasil?', options: ['Brasília', 'Río de Janeiro', 'São Paulo', 'Salvador'], correct: 0 }
        ],
        color: '#009739',
        unlocked: false,
        completed: false,
        stars: 0,
        visitDate: null
    },

    mexico: {
        id: 'mexico',
        name: 'México',
        flag: '🇲🇽',
        continent: 'América del Norte',
        capital: 'Ciudad de México',
        language: 'Español',
        mapCoordinates: { x: 180, y: 280 },
        places: [
            { id: 'chichen-itza', name: 'Chichén Itzá', icon: '🏛️', description: 'Pirámide maya, una de las 7 maravillas', type: 'monumento' },
            { id: 'cancun', name: 'Cancún', icon: '🏖️', description: 'Playas paradisíacas del Caribe', type: 'naturaleza' }
        ],
        games: [
            { id: 'trivia-mexico', name: 'Trivia Mexicana', icon: '❓', type: 'trivia', difficulty: 'Medio', points: 150 }
        ],
        funFacts: [
            '🌮 México es el origen de los tacos, chocolate y aguacate.',
            '🏛️ Los mayas inventaron el concepto del número cero.'
        ],
        triviaQuestions: [
            { question: '¿Cuál es la capital de México?', options: ['Ciudad de México', 'Guadalajara', 'Monterrey', 'Cancún'], correct: 0 }
        ],
        color: '#006847',
        unlocked: false,
        completed: false,
        stars: 0,
        visitDate: null
    },

    argentina: {
        id: 'argentina',
        name: 'Argentina',
        flag: '🇦🇷',
        continent: 'América del Sur',
        capital: 'Buenos Aires',
        language: 'Español',
        mapCoordinates: { x: 320, y: 420 },
        places: [
            { id: 'iguazu', name: 'Cataratas del Iguazú', icon: '💦', description: 'Impresionantes cascadas compartidas con Brasil', type: 'naturaleza' },
            { id: 'glaciar-perito', name: 'Glaciar Perito Moreno', icon: '🧊', description: 'Glaciar gigante en la Patagonia', type: 'naturaleza' }
        ],
        games: [
            { id: 'trivia-argentina', name: 'Trivia Argentina', icon: '❓', type: 'trivia', difficulty: 'Medio', points: 150 }
        ],
        funFacts: [
            '⚽ Argentina ganó 3 Copas del Mundo con Maradona y Messi.',
            '💃 El tango nació en Buenos Aires.'
        ],
        triviaQuestions: [
            { question: '¿Cuál es la capital de Argentina?', options: ['Buenos Aires', 'Córdoba', 'Rosario', 'Mendoza'], correct: 0 }
        ],
        color: '#74ACDF',
        unlocked: false,
        completed: false,
        stars: 0,
        visitDate: null
    }
};

// Mapa mundial simplificado en SVG (puntos para cada país)
const WORLD_MAP_PATHS = {
    venezuela: 'M 300,320 l 20,-5 l 15,10 l 10,15 l -15,10 l -20,0 z',
    colombia: 'M 280,300 l 15,-10 l 15,5 l 5,15 l -10,10 l -15,5 l -10,-10 z',
    brasil: 'M 380,340 l 40,-20 l 30,10 l 20,30 l -10,40 l -30,30 l -40,10 l -30,-20 l -10,-40 z',
    mexico: 'M 180,280 l 30,-15 l 25,5 l 15,15 l -10,20 l -25,10 l -30,-10 z',
    argentina: 'M 320,420 l 25,-15 l 20,10 l 10,35 l -5,30 l -20,20 l -25,-10 l -10,-30 z',
    // Más países se pueden agregar aquí
};

// Configuración de logros
const ACHIEVEMENTS = [
    { id: 'first-flight', name: 'Primer Vuelo', icon: '✈️', description: 'Visita tu primer país', requirement: 'visit', count: 1 },
    { id: 'explorer', name: 'Explorador', icon: '🗺️', description: 'Visita 5 países', requirement: 'visit', count: 5 },
    { id: 'world-traveler', name: 'Viajero Mundial', icon: '🌍', description: 'Visita 10 países', requirement: 'visit', count: 10 },
    { id: 'game-master', name: 'Maestro de Juegos', icon: '🎮', description: 'Completa 10 juegos', requirement: 'games', count: 10 },
    { id: 'trivia-expert', name: 'Experto en Trivia', icon: '🧠', description: 'Responde 50 preguntas correctamente', requirement: 'trivia', count: 50 },
    { id: 'perfect-score', name: 'Puntuación Perfecta', icon: '💯', description: 'Obtén 3 estrellas en un país', requirement: 'stars', count: 3 },
    { id: 'south-america', name: 'Sudamérica Completa', icon: '🌎', description: 'Visita todos los países de Sudamérica', requirement: 'continent', continent: 'América del Sur' },
    { id: 'memory-champion', name: 'Campeón de Memoria', icon: '🏆', description: 'Completa 5 juegos de memoria', requirement: 'memory', count: 5 },
    { id: 'curious-mind', name: 'Mente Curiosa', icon: '💡', description: 'Haz 20 preguntas al agente', requirement: 'questions', count: 20 },
    { id: 'speed-runner', name: 'Corredor Veloz', icon: '⚡', description: 'Completa un juego en menos de 30 segundos', requirement: 'speed', time: 30 }
];

// Niveles y experiencia
const LEVELS = [
    { level: 1, xpRequired: 0, title: 'Viajero Novato' },
    { level: 2, xpRequired: 500, title: 'Aventurero Junior' },
    { level: 3, xpRequired: 1200, title: 'Explorador' },
    { level: 4, xpRequired: 2000, title: 'Viajero Experimentado' },
    { level: 5, xpRequired: 3000, title: 'Maestro Viajero' },
    { level: 6, xpRequired: 4500, title: 'Explorador Global' },
    { level: 7, xpRequired: 6500, title: 'Capitán del Mundo' },
    { level: 8, xpRequired: 9000, title: 'Leyenda Viajera' },
    { level: 9, xpRequired: 12000, title: 'Embajador Mundial' },
    { level: 10, xpRequired: 15000, title: 'Maestro del Planeta' }
];

// Exportar para uso global
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { COUNTRIES_DATA, WORLD_MAP_PATHS, ACHIEVEMENTS, LEVELS };
}
