// Base de datos de países con información educativa completa
const COUNTRIES_DATA = {
    venezuela: {
        name: 'Venezuela',
        capital: 'Caracas',
        flag: '🇻🇪',
        language: 'Español',
        currency: 'Bolívar',
        continent: 'América del Sur',
        
        places: [
            {
                id: 'salto-angel',
                name: 'Salto Ángel',
                icon: '🏞️',
                description: 'La cascada más alta del mundo con 979 metros de altura',
                fact: 'Es 15 veces más alta que las Cataratas del Niágara'
            },
            {
                id: 'plaza-bolivar',
                name: 'Plaza Bolívar',
                icon: '🏛️',
                description: 'Plaza histórica dedicada a Simón Bolívar, el Libertador',
                fact: 'Cada ciudad venezolana tiene su Plaza Bolívar'
            },
            {
                id: 'los-andes',
                name: 'Los Andes',
                icon: '🏔️',
                description: 'Montañas con nieve en el trópico, hogar del Pico Bolívar',
                fact: 'Aquí puedes ver nieve aunque estés cerca del Ecuador'
            },
            {
                id: 'los-llanos',
                name: 'Los Llanos',
                icon: '🦜',
                description: 'Inmensas llanuras con fauna increíble',
                fact: 'Hogar de anacondas, caimanes y capibaras gigantes'
            },
            {
                id: 'playa-morrocoy',
                name: 'Morrocoy',
                icon: '🏖️',
                description: 'Playas paradisíacas con aguas cristalinas',
                fact: 'Sus cayos tienen arena blanca y agua turquesa'
            }
        ],
        
        culture: {
            food: ['Arepa', 'Pabellón Criollo', 'Hallaca', 'Tequeños'],
            music: ['Joropo', 'Gaita', 'Salsa'],
            animals: ['Jaguar', 'Anaconda', 'Capibara', 'Guacamaya'],
            heroes: ['Simón Bolívar', 'Francisco de Miranda']
        },
        
        trivia: [
            {
                question: '¿Cuál es la capital de Venezuela?',
                options: ['Maracaibo', 'Caracas', 'Valencia', 'Mérida'],
                correct: 1
            },
            {
                question: '¿Qué idioma se habla en Venezuela?',
                options: ['Portugués', 'Inglés', 'Español', 'Francés'],
                correct: 2
            },
            {
                question: '¿Cuál es la cascada más alta del mundo?',
                options: ['Niágara', 'Iguazú', 'Salto Ángel', 'Victoria'],
                correct: 2
            },
            {
                question: '¿Quién fue Simón Bolívar?',
                options: ['Un cantante', 'El Libertador', 'Un pintor', 'Un científico'],
                correct: 1
            },
            {
                question: '¿Qué comida típica venezolana está hecha de maíz?',
                options: ['Pizza', 'Arepa', 'Sushi', 'Hamburguesa'],
                correct: 1
            }
        ],
        
        memoryPairs: [
            { id: 1, content: '🇻🇪', type: 'flag' },
            { id: 2, content: 'Venezuela', type: 'country' },
            { id: 3, content: '🏛️', type: 'monument' },
            { id: 4, content: 'Plaza Bolívar', type: 'place' },
            { id: 5, content: '🏞️', type: 'nature' },
            { id: 6, content: 'Salto Ángel', type: 'landmark' }
        ],
        
        searchGame: {
            scene: '🏛️🌳👨‍👩‍👧‍👦🐕🚗🌳🏛️🌺🦜🌳👨‍👩‍👧🌳🏛️🌳🐕🌺🦜🌳👨‍👩‍👧‍👦🌳🏛️🌺🐕🦜🌳👨‍👩‍👧🌳🏛️🌳🐕🌺🦜🌳👨‍👩‍👧‍👦🌳🏛️',
            target: '🦜',
            targetName: 'Guacamaya',
            count: 5
        },
        
        maze: {
            size: 10,
            start: { x: 0, y: 0 },
            goal: { x: 9, y: 9 },
            walls: [
                [1,1], [1,2], [1,3], [2,3], [3,3], [3,4], [3,5],
                [4,5], [5,5], [5,4], [5,3], [6,3], [7,3], [7,4],
                [7,5], [7,6], [6,6], [5,6], [4,6], [3,6], [2,6],
                [1,6], [1,7], [1,8], [2,8], [3,8], [4,8], [5,8]
            ]
        }
    },
    
    spain: {
        name: 'España',
        capital: 'Madrid',
        flag: '🇪🇸',
        language: 'Español',
        currency: 'Euro',
        continent: 'Europa',
        
        places: [
            {
                id: 'sagrada-familia',
                name: 'Sagrada Familia',
                icon: '⛪',
                description: 'Basílica única diseñada por Antoni Gaudí',
                fact: 'Lleva más de 140 años en construcción'
            },
            {
                id: 'alhambra',
                name: 'La Alhambra',
                icon: '🏰',
                description: 'Palacio árabe en Granada',
                fact: 'Sus paredes tienen poemas escritos en árabe'
            },
            {
                id: 'plaza-mayor',
                name: 'Plaza Mayor',
                icon: '🏛️',
                description: 'Plaza histórica en el corazón de Madrid',
                fact: 'Aquí se celebraban corridas de toros hace siglos'
            }
        ],
        
        culture: {
            food: ['Paella', 'Tortilla Española', 'Jamón Ibérico', 'Churros'],
            music: ['Flamenco', 'Pasodoble'],
            animals: ['Toro', 'Lince Ibérico'],
            heroes: ['Miguel de Cervantes', 'Pablo Picasso']
        },
        
        trivia: [
            {
                question: '¿Cuál es la capital de España?',
                options: ['Barcelona', 'Madrid', 'Sevilla', 'Valencia'],
                correct: 1
            },
            {
                question: '¿Qué plato español lleva arroz y mariscos?',
                options: ['Pizza', 'Paella', 'Sushi', 'Tacos'],
                correct: 1
            }
        ],
        
        memoryPairs: [
            { id: 1, content: '🇪🇸', type: 'flag' },
            { id: 2, content: 'España', type: 'country' },
            { id: 3, content: '⛪', type: 'monument' },
            { id: 4, content: 'Sagrada Familia', type: 'place' }
        ],
        
        searchGame: {
            scene: '⛪🌳👨‍👩‍👧‍👦🐂🚗🌳⛪🌺💃🌳👨‍👩‍👧🌳⛪🌳🐂🌺💃🌳👨‍👩‍👧‍👦🌳⛪🌺🐂💃🌳👨‍👩‍👧🌳⛪🌳🐂🌺💃🌳👨‍👩‍👧‍👦🌳⛪',
            target: '💃',
            targetName: 'Bailaora de Flamenco',
            count: 4
        },
        
        maze: {
            size: 8,
            start: { x: 0, y: 0 },
            goal: { x: 7, y: 7 },
            walls: [[1,1], [2,2], [3,3], [4,4], [5,5]]
        }
    },
    
    japan: {
        name: 'Japón',
        capital: 'Tokio',
        flag: '🇯🇵',
        language: 'Japonés',
        currency: 'Yen',
        continent: 'Asia',
        
        places: [
            {
                id: 'monte-fuji',
                name: 'Monte Fuji',
                icon: '🗻',
                description: 'Volcán sagrado y montaña más alta de Japón',
                fact: 'Es un símbolo nacional y aparece en muchas obras de arte'
            },
            {
                id: 'templo-dorado',
                name: 'Templo Dorado',
                icon: '⛩️',
                description: 'Pabellón cubierto de oro en Kioto',
                fact: 'Se refleja perfectamente en el lago que lo rodea'
            },
            {
                id: 'shibuya',
                name: 'Cruce de Shibuya',
                icon: '🚦',
                description: 'El cruce peatonal más transitado del mundo',
                fact: 'Miles de personas cruzan al mismo tiempo'
            }
        ],
        
        culture: {
            food: ['Sushi', 'Ramen', 'Tempura', 'Onigiri'],
            music: ['J-Pop', 'Taiko'],
            animals: ['Macaco Japonés', 'Grulla'],
            heroes: ['Miyamoto Musashi', 'Hokusai']
        },
        
        trivia: [
            {
                question: '¿Cuál es la capital de Japón?',
                options: ['Kioto', 'Osaka', 'Tokio', 'Hiroshima'],
                correct: 2
            },
            {
                question: '¿Cómo se llama el volcán más famoso de Japón?',
                options: ['Monte Fuji', 'Monte Everest', 'Kilimanjaro', 'Vesubio'],
                correct: 0
            }
        ],
        
        memoryPairs: [
            { id: 1, content: '🇯🇵', type: 'flag' },
            { id: 2, content: 'Japón', type: 'country' },
            { id: 3, content: '🗻', type: 'monument' },
            { id: 4, content: 'Monte Fuji', type: 'place' }
        ],
        
        searchGame: {
            scene: '⛩️🌸👘🐱🚗🌸⛩️🍜🗻🌸👘🌸⛩️🌸🐱🍜🗻🌸👘🌸⛩️🍜🐱🗻🌸👘🌸⛩️🌸🐱🍜🗻🌸👘🌸⛩️',
            target: '🗻',
            targetName: 'Monte Fuji',
            count: 4
        },
        
        maze: {
            size: 8,
            start: { x: 0, y: 0 },
            goal: { x: 7, y: 7 },
            walls: [[1,2], [2,3], [3,4], [4,5], [5,6]]
        }
    },
    
    egypt: {
        name: 'Egipto',
        capital: 'El Cairo',
        flag: '🇪🇬',
        language: 'Árabe',
        currency: 'Libra Egipcia',
        continent: 'África',
        
        places: [
            {
                id: 'piramides',
                name: 'Pirámides de Giza',
                icon: '🔺',
                description: 'Tumbas monumentales de los faraones',
                fact: 'Son las únicas maravillas antiguas que aún existen'
            },
            {
                id: 'esfinge',
                name: 'La Esfinge',
                icon: '🦁',
                description: 'Estatua con cuerpo de león y cabeza humana',
                fact: 'Tiene más de 4,500 años de antigüedad'
            },
            {
                id: 'nilo',
                name: 'Río Nilo',
                icon: '🏞️',
                description: 'El río más largo del mundo',
                fact: 'La civilización egipcia nació gracias a este río'
            }
        ],
        
        culture: {
            food: ['Koshari', 'Falafel', 'Ful Medames'],
            music: ['Música Árabe'],
            animals: ['Camello', 'Cocodrilo del Nilo', 'Cobra'],
            heroes: ['Cleopatra', 'Tutankamón']
        },
        
        trivia: [
            {
                question: '¿Cuál es la capital de Egipto?',
                options: ['Alejandría', 'El Cairo', 'Luxor', 'Asuán'],
                correct: 1
            },
            {
                question: '¿Cómo se llama el río más largo del mundo?',
                options: ['Amazonas', 'Yangtsé', 'Nilo', 'Misisipi'],
                correct: 2
            }
        ],
        
        memoryPairs: [
            { id: 1, content: '🇪🇬', type: 'flag' },
            { id: 2, content: 'Egipto', type: 'country' },
            { id: 3, content: '🔺', type: 'monument' },
            { id: 4, content: 'Pirámides', type: 'place' }
        ],
        
        searchGame: {
            scene: '🔺🌴🐪👳🚗🌴🔺🦁🏺🌴👳🌴🔺🌴🐪🦁🏺🌴👳🌴🔺🦁🐪🏺🌴👳🌴🔺🌴🐪🦁🏺🌴👳🌴🔺',
            target: '🐪',
            targetName: 'Camello',
            count: 4
        },
        
        maze: {
            size: 8,
            start: { x: 0, y: 0 },
            goal: { x: 7, y: 7 },
            walls: [[2,2], [3,3], [4,4], [5,5]]
        }
    }
};

// Logros disponibles
const ACHIEVEMENTS = [
    {
        id: 'first-country',
        name: 'Primer Viaje',
        description: 'Visita tu primer país',
        icon: '✈️',
        condition: (progress) => progress.countriesVisited.length >= 1
    },
    {
        id: 'explorer',
        name: 'Explorador',
        description: 'Visita 3 países diferentes',
        icon: '🌍',
        condition: (progress) => progress.countriesVisited.length >= 3
    },
    {
        id: 'world-traveler',
        name: 'Viajero Mundial',
        description: 'Visita todos los países disponibles',
        icon: '🌎',
        condition: (progress) => progress.countriesVisited.length >= Object.keys(COUNTRIES_DATA).length
    },
    {
        id: 'memory-master',
        name: 'Maestro de Memoria',
        description: 'Completa 5 juegos de memoria',
        icon: '🧠',
        condition: (progress) => progress.gamesCompleted.filter(g => g.includes('memory')).length >= 5
    },
    {
        id: 'trivia-expert',
        name: 'Experto en Trivia',
        description: 'Responde correctamente 20 preguntas',
        icon: '🎓',
        condition: (progress) => progress.triviaCorrect >= 20
    },
    {
        id: 'maze-runner',
        name: 'Corredor de Laberintos',
        description: 'Completa 3 laberintos',
        icon: '🏃',
        condition: (progress) => progress.gamesCompleted.filter(g => g.includes('maze')).length >= 3
    },
    {
        id: 'star-collector',
        name: 'Coleccionista de Estrellas',
        description: 'Consigue 50 estrellas',
        icon: '⭐',
        condition: (progress) => progress.totalStars >= 50
    },
    {
        id: 'curious-mind',
        name: 'Mente Curiosa',
        description: 'Haz 10 preguntas al guía',
        icon: '❓',
        condition: (progress) => progress.questionsAsked >= 10
    }
];
