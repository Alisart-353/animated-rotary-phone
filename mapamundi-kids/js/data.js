// 🌍 Data.js - Base de datos de países y contenido educativo

const countriesData = {
    venezuela: {
        id: 'venezuela',
        name: 'Venezuela',
        capital: 'Caracas',
        continent: 'América del Sur',
        language: 'Español',
        flag: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600"%3E%3Cpath fill="%23cf142b" d="M0 0h900v600H0z"/%3E%3Cpath fill="%23003893" d="M0 0h900v400H0z"/%3E%3Cpath fill="%23fcdd09" d="M0 0h900v200H0z"/%3E%3C/svg%3E',
        emoji: '🇻🇪',
        unlocked: true,
        
        places: [
            { id: 'bolivar', name: 'Monumento a Bolívar', icon: '🗿', description: 'El Libertador de América' },
            { id: 'angel', name: 'Salto Ángel', icon: '🌊', description: 'La cascada más alta del mundo' },
            { id: 'andes', name: 'Los Andes', icon: '⛰️', description: 'Montañas con nieve eterna' },
            { id: 'plazabolivar', name: 'Plaza Bolívar', icon: '🏛️', description: 'Corazón de Caracas' },
            { id: 'beach', name: 'Playas Caribeñas', icon: '🏖️', description: 'Hermosas costas tropicales' },
            { id: 'roraima', name: 'Monte Roraima', icon: '🏔️', description: 'Tepuy milenario' }
        ],
        
        facts: {
            food: ['Arepas', 'Pabellón Criollo', 'Tequeños', 'Cachapas'],
            animals: ['Jaguar', 'Oso Frontino', 'Cóndor', 'Turpial'],
            culture: ['Joropo', 'Gaita', 'Diablada', 'San Juan'],
            landmarks: ['Salto Ángel', 'Los Roques', 'Canaima', 'Mérida']
        },
        
        trivia: [
            {
                question: '¿Cuál es la cascada más alta del mundo?',
                options: ['Salto Ángel', 'Cataratas del Niágara', 'Salto del Tequendama', 'Iguazú'],
                correct: 0,
                explanation: '¡Correcto! El Salto Ángel en Venezuela tiene 979 metros de altura.'
            },
            {
                question: '¿Qué comida típica venezolana es un pan redondo de maíz?',
                options: ['Taco', 'Arepa', 'Empanada', 'Tortilla'],
                correct: 1,
                explanation: '¡Muy bien! La arepa es el pan tradicional venezolano hecho de maíz.'
            },
            {
                question: '¿Quién fue Simón Bolívar?',
                options: ['Un cantante', 'El Libertador', 'Un científico', 'Un pintor'],
                correct: 1,
                explanation: '¡Exacto! Simón Bolívar liberó a Venezuela y otros países de América del Sur.'
            },
            {
                question: '¿En qué continente está Venezuela?',
                options: ['Europa', 'Asia', 'América del Sur', 'África'],
                correct: 2,
                explanation: '¡Perfecto! Venezuela está en América del Sur.'
            },
            {
                question: '¿Cuál es la capital de Venezuela?',
                options: ['Maracaibo', 'Valencia', 'Caracas', 'Mérida'],
                correct: 2,
                explanation: '¡Genial! Caracas es la capital de Venezuela.'
            }
        ],
        
        music: 'joropo',
        color: '#FCDD09'
    },
    
    brazil: {
        id: 'brazil',
        name: 'Brasil',
        capital: 'Brasilia',
        continent: 'América del Sur',
        language: 'Portugués',
        flag: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 504"%3E%3Cpath fill="%23009b3a" d="M0 0h720v504H0z"/%3E%3Cpath fill="%23fedf00" d="M360 12L695 252 360 492 25 252z"/%3E%3Ccircle cx="360" cy="252" r="108" fill="%23002776"/%3E%3C/svg%3E',
        emoji: '🇧🇷',
        unlocked: false,
        
        places: [
            { id: 'cristoredentor', name: 'Cristo Redentor', icon: '🗿', description: 'Símbolo de Río de Janeiro' },
            { id: 'amazonas', name: 'Amazonas', icon: '🌳', description: 'El pulmón del planeta' },
            { id: 'copacabana', name: 'Copacabana', icon: '🏖️', description: 'Playa famosa mundial' },
            { id: 'iguazu', name: 'Cataratas del Iguazú', icon: '🌊', description: 'Impresionantes cascadas' }
        ],
        
        facts: {
            food: ['Feijoada', 'Brigadeiro', 'Açaí', 'Pão de Queijo'],
            animals: ['Jaguar', 'Tucán', 'Perezoso', 'Delfín Rosado'],
            culture: ['Carnaval', 'Samba', 'Capoeira', 'Bossa Nova'],
            landmarks: ['Cristo Redentor', 'Amazonas', 'Iguazú', 'Pan de Azúcar']
        },
        
        trivia: [
            {
                question: '¿Qué idioma se habla en Brasil?',
                options: ['Español', 'Portugués', 'Inglés', 'Francés'],
                correct: 1,
                explanation: '¡Correcto! En Brasil se habla portugués.'
            },
            {
                question: '¿Cuál es la selva más grande del mundo?',
                options: ['Congo', 'Amazonas', 'Borneo', 'Taiga'],
                correct: 1,
                explanation: '¡Exacto! La Amazonía es la selva tropical más grande del mundo.'
            }
        ],
        
        music: 'samba',
        color: '#009B3A'
    },
    
    spain: {
        id: 'spain',
        name: 'España',
        capital: 'Madrid',
        continent: 'Europa',
        language: 'Español',
        flag: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 750 500"%3E%3Cpath fill="%23c60b1e" d="M0 0h750v500H0z"/%3E%3Cpath fill="%23ffc400" d="M0 125h750v250H0z"/%3E%3C/svg%3E',
        emoji: '🇪🇸',
        unlocked: false,
        
        places: [
            { id: 'sagradafamilia', name: 'Sagrada Familia', icon: '⛪', description: 'Obra maestra de Gaudí' },
            { id: 'alhambra', name: 'La Alhambra', icon: '🏰', description: 'Palacio árabe en Granada' },
            { id: 'prado', name: 'Museo del Prado', icon: '🖼️', description: 'Arte español clásico' },
            { id: 'plazamayor', name: 'Plaza Mayor', icon: '🏛️', description: 'Corazón de Madrid' }
        ],
        
        facts: {
            food: ['Paella', 'Tapas', 'Gazpacho', 'Churros'],
            animals: ['Toro', 'Lince Ibérico', 'Flamenco', 'Águila Imperial'],
            culture: ['Flamenco', 'Fútbol', 'Fiesta', 'Siesta'],
            landmarks: ['Sagrada Familia', 'Alhambra', 'Plaza Mayor', 'Park Güell']
        },
        
        trivia: [
            {
                question: '¿Quién diseñó la Sagrada Familia?',
                options: ['Picasso', 'Dalí', 'Gaudí', 'Velázquez'],
                correct: 2,
                explanation: '¡Muy bien! Antoni Gaudí diseñó esta famosa basílica.'
            }
        ],
        
        music: 'flamenco',
        color: '#C60B1E'
    },
    
    japan: {
        id: 'japan',
        name: 'Japón',
        capital: 'Tokio',
        continent: 'Asia',
        language: 'Japonés',
        flag: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600"%3E%3Crect fill="%23fff" width="900" height="600"/%3E%3Ccircle fill="%23bc002d" cx="450" cy="300" r="180"/%3E%3C/svg%3E',
        emoji: '🇯🇵',
        unlocked: false,
        
        places: [
            { id: 'fujisan', name: 'Monte Fuji', icon: '🗻', description: 'Montaña sagrada de Japón' },
            { id: 'tokyo', name: 'Tokio', icon: '🏙️', description: 'Ciudad futurista' },
            { id: 'templos', name: 'Templos', icon: '⛩️', description: 'Arquitectura tradicional' },
            { id: 'sakura', name: 'Cerezos', icon: '🌸', description: 'Flores de cerezo' }
        ],
        
        facts: {
            food: ['Sushi', 'Ramen', 'Tempura', 'Onigiri'],
            animals: ['Macaco', 'Grulla', 'Tanuki', 'Koi'],
            culture: ['Manga', 'Anime', 'Karate', 'Origami'],
            landmarks: ['Monte Fuji', 'Tokio Tower', 'Fushimi Inari', 'Osaka Castle']
        },
        
        trivia: [
            {
                question: '¿Cuál es la montaña más famosa de Japón?',
                options: ['Monte Everest', 'Monte Fuji', 'Monte Kilimanjaro', 'Monte McKinley'],
                correct: 1,
                explanation: '¡Correcto! El Monte Fuji es el símbolo de Japón.'
            }
        ],
        
        music: 'traditional',
        color: '#BC002D'
    },
    
    egypt: {
        id: 'egypt',
        name: 'Egipto',
        capital: 'El Cairo',
        continent: 'África',
        language: 'Árabe',
        flag: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600"%3E%3Cpath d="M0 0h900v600H0z"/%3E%3Cpath fill="%23fff" d="M0 0h900v400H0z"/%3E%3Cpath fill="%23ce1126" d="M0 0h900v200H0z"/%3E%3C/svg%3E',
        emoji: '🇪🇬',
        unlocked: false,
        
        places: [
            { id: 'pyramids', name: 'Pirámides de Giza', icon: '🔺', description: 'Maravilla antigua' },
            { id: 'sphinx', name: 'Gran Esfinge', icon: '🗿', description: 'Guardián misterioso' },
            { id: 'nilo', name: 'Río Nilo', icon: '🌊', description: 'El río más largo' },
            { id: 'luxor', name: 'Templo de Luxor', icon: '🏛️', description: 'Ciudad antigua' }
        ],
        
        facts: {
            food: ['Koshari', 'Falafel', 'Ful Medames', 'Baklava'],
            animals: ['Camello', 'Halcón', 'Cobra', 'Ibis'],
            culture: ['Faraones', 'Jeroglíficos', 'Momias', 'Papiro'],
            landmarks: ['Pirámides', 'Esfinge', 'Abu Simbel', 'Valle de los Reyes']
        },
        
        trivia: [
            {
                question: '¿Cuántas pirámides hay en Giza?',
                options: ['1', '2', '3', '4'],
                correct: 2,
                explanation: '¡Muy bien! Hay tres grandes pirámides en Giza.'
            }
        ],
        
        music: 'arabic',
        color: '#CE1126'
    }
};

// Logros desbloqueables
const achievements = [
    {
        id: 'first_country',
        name: 'Primer Viaje',
        description: 'Visita tu primer país',
        icon: '✈️',
        points: 100,
        condition: (progress) => progress.countriesVisited >= 1
    },
    {
        id: 'explorer',
        name: 'Explorador',
        description: 'Visita 5 países diferentes',
        icon: '🌍',
        points: 500,
        condition: (progress) => progress.countriesVisited >= 5
    },
    {
        id: 'world_traveler',
        name: 'Viajero Mundial',
        description: 'Visita 10 países',
        icon: '🌎',
        points: 1000,
        condition: (progress) => progress.countriesVisited >= 10
    },
    {
        id: 'memory_master',
        name: 'Maestro de Memoria',
        description: 'Completa 10 juegos de memoria',
        icon: '🧠',
        points: 300,
        condition: (progress) => progress.gamesPlayed.memory >= 10
    },
    {
        id: 'quiz_expert',
        name: 'Experto en Trivia',
        description: 'Responde 50 preguntas correctamente',
        icon: '❓',
        points: 400,
        condition: (progress) => progress.triviaCorrect >= 50
    },
    {
        id: 'maze_runner',
        name: 'Corredor de Laberintos',
        description: 'Completa 5 laberintos',
        icon: '🗺️',
        points: 250,
        condition: (progress) => progress.gamesPlayed.maze >= 5
    },
    {
        id: 'sharp_eye',
        name: 'Ojo Agudo',
        description: 'Encuentra 100 objetos escondidos',
        icon: '🔍',
        points: 350,
        condition: (progress) => progress.objectsFound >= 100
    },
    {
        id: 'puzzle_solver',
        name: 'Resolvedor de Puzzles',
        description: 'Completa 10 puzzles',
        icon: '🧩',
        points: 300,
        condition: (progress) => progress.gamesPlayed.puzzle >= 10
    },
    {
        id: 'point_collector',
        name: 'Coleccionista de Puntos',
        description: 'Consigue 5000 puntos',
        icon: '⭐',
        points: 0,
        condition: (progress) => progress.totalPoints >= 5000
    },
    {
        id: 'perfect_game',
        name: 'Juego Perfecto',
        description: 'Completa un juego sin errores',
        icon: '💯',
        points: 200,
        condition: (progress) => progress.perfectGames >= 1
    }
];

// Datos para juegos de memoria
const memoryPairs = {
    flags: [
        { country: 'Venezuela', flag: '🇻🇪' },
        { country: 'Brasil', flag: '🇧🇷' },
        { country: 'España', flag: '🇪🇸' },
        { country: 'Japón', flag: '🇯🇵' },
        { country: 'Egipto', flag: '🇪🇬' },
        { country: 'Francia', flag: '🇫🇷' },
        { country: 'Italia', flag: '🇮🇹' },
        { country: 'México', flag: '🇲🇽' }
    ],
    capitals: [
        { country: 'Venezuela', capital: 'Caracas' },
        { country: 'Brasil', capital: 'Brasilia' },
        { country: 'España', capital: 'Madrid' },
        { country: 'Japón', capital: 'Tokio' },
        { country: 'Egipto', capital: 'El Cairo' },
        { country: 'Francia', capital: 'París' },
        { country: 'Italia', capital: 'Roma' },
        { country: 'México', capital: 'Ciudad de México' }
    ]
};
