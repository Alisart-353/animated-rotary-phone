// ===================================
// DATOS DE PAÍSES
// ===================================

const countriesData = {
    venezuela: {
        name: 'Venezuela',
        flag: '🇻🇪',
        capital: 'Caracas',
        language: 'Español',
        continent: 'América del Sur',
        unlocked: true,
        places: [
            {
                icon: '🗿',
                name: 'Monumento a Simón Bolívar',
                description: 'El Libertador de Venezuela y otros países de América del Sur. Un héroe nacional.'
            },
            {
                icon: '🏛️',
                name: 'Plaza Bolívar',
                description: 'El corazón de Caracas, donde los venezolanos se reúnen y celebran.'
            },
            {
                icon: '💧',
                name: 'Salto Ángel',
                description: '¡La cascada más alta del mundo! Con 979 metros de altura.'
            },
            {
                icon: '🏔️',
                name: 'Los Andes',
                description: 'Montañas con nieve en Venezuela. ¡Sí, hay nieve en el trópico!'
            },
            {
                icon: '🏜️',
                name: 'Médanos de Coro',
                description: 'Un desierto hermoso con dunas de arena dorada.'
            },
            {
                icon: '🌴',
                name: 'Los Roques',
                description: 'Islas paradisíacas con playas de arena blanca y agua cristalina.'
            }
        ],
        food: ['Arepas', 'Pabellón Criollo', 'Tequeños', 'Cachapas'],
        animals: ['Jaguar', 'Anaconda', 'Guacamaya', 'Capibara'],
        funFacts: [
            'Venezuela tiene la cascada más alta del mundo',
            'El nombre Venezuela significa "pequeña Venecia"',
            'Tiene playas, montañas, desiertos y selvas',
            'El chocolate venezolano es famoso en todo el mundo'
        ],
        music: 'Joropo, Gaita',
        pointsValue: 100
    },
    mexico: {
        name: 'México',
        flag: '🇲🇽',
        capital: 'Ciudad de México',
        language: 'Español',
        continent: 'América del Norte',
        unlocked: false,
        requiredPoints: 100,
        places: [
            {
                icon: '🏛️',
                name: 'Chichén Itzá',
                description: 'Una pirámide maya antigua, una de las 7 maravillas del mundo moderno.'
            },
            {
                icon: '🌮',
                name: 'Mercado de Comida',
                description: 'Tacos, quesadillas y muchas delicias mexicanas.'
            },
            {
                icon: '🎭',
                name: 'Día de Muertos',
                description: 'Una celebración colorida para recordar a los seres queridos.'
            },
            {
                icon: '🏖️',
                name: 'Cancún',
                description: 'Playas hermosas con agua turquesa del Caribe.'
            },
            {
                icon: '🌵',
                name: 'Desierto de Sonora',
                description: 'Cactus gigantes y paisajes del desierto.'
            }
        ],
        food: ['Tacos', 'Quesadillas', 'Mole', 'Churros'],
        animals: ['Jaguar', 'Quetzal', 'Ajolote', 'Mariposa Monarca'],
        funFacts: [
            'México tiene más de 30 sitios Patrimonio de la Humanidad',
            'El chocolate viene de México',
            'Los mayas y aztecas vivieron aquí hace mucho tiempo',
            'México tiene volcanes activos'
        ],
        music: 'Mariachi, Ranchera',
        pointsValue: 120
    },
    brasil: {
        name: 'Brasil',
        flag: '🇧🇷',
        capital: 'Brasília',
        language: 'Portugués',
        continent: 'América del Sur',
        unlocked: false,
        requiredPoints: 220,
        places: [
            {
                icon: '🗿',
                name: 'Cristo Redentor',
                description: 'Una estatua gigante de Jesús en Río de Janeiro.'
            },
            {
                icon: '🌳',
                name: 'Amazonas',
                description: 'La selva tropical más grande del mundo, el pulmón del planeta.'
            },
            {
                icon: '⚽',
                name: 'Estadio Maracaná',
                description: 'Brasil es el país del fútbol. ¡Han ganado 5 Copas del Mundo!'
            },
            {
                icon: '🎉',
                name: 'Carnaval de Río',
                description: 'La fiesta más grande y colorida del mundo.'
            },
            {
                icon: '💧',
                name: 'Cataratas de Iguazú',
                description: 'Cascadas impresionantes en la frontera con Argentina.'
            }
        ],
        food: ['Feijoada', 'Brigadeiro', 'Açaí', 'Pão de Queijo'],
        animals: ['Tucán', 'Jaguar', 'Perezoso', 'Delfín Rosado'],
        funFacts: [
            'Brasil es el país más grande de América del Sur',
            'Hablan portugués, no español',
            'El Amazonas tiene más de 40,000 especies de plantas',
            'Brasil tiene las playas más famosas del mundo'
        ],
        music: 'Samba, Bossa Nova',
        pointsValue: 140
    },
    espana: {
        name: 'España',
        flag: '🇪🇸',
        capital: 'Madrid',
        language: 'Español',
        continent: 'Europa',
        unlocked: false,
        requiredPoints: 360,
        places: [
            {
                icon: '🏰',
                name: 'La Alhambra',
                description: 'Un palacio árabe hermoso en Granada.'
            },
            {
                icon: '🏛️',
                name: 'Sagrada Familia',
                description: 'Una iglesia increíble diseñada por Gaudí en Barcelona.'
            },
            {
                icon: '🎨',
                name: 'Museo del Prado',
                description: 'Pinturas famosas de artistas como Velázquez y Goya.'
            },
            {
                icon: '🏖️',
                name: 'Playas de Ibiza',
                description: 'Islas mediterráneas con playas hermosas.'
            },
            {
                icon: '⚔️',
                name: 'Castillos Medievales',
                description: 'Castillos de caballeros y princesas de hace mucho tiempo.'
            }
        ],
        food: ['Paella', 'Tapas', 'Churros', 'Jamón Ibérico'],
        animals: ['Toro', 'Lince Ibérico', 'Flamenco', 'Cabra Montés'],
        funFacts: [
            'España tiene más de 8,000 kilómetros de playas',
            'El español se habla en más de 20 países',
            'España tiene 47 sitios Patrimonio de la Humanidad',
            'Los Reyes Católicos enviaron a Colón a América'
        ],
        music: 'Flamenco, Sevillanas',
        pointsValue: 160
    },
    francia: {
        name: 'Francia',
        flag: '🇫🇷',
        capital: 'París',
        language: 'Francés',
        continent: 'Europa',
        unlocked: false,
        requiredPoints: 520,
        places: [
            {
                icon: '🗼',
                name: 'Torre Eiffel',
                description: 'El monumento más famoso de París, con 324 metros de altura.'
            },
            {
                icon: '🏰',
                name: 'Palacio de Versalles',
                description: 'El palacio donde vivían los reyes de Francia.'
            },
            {
                icon: '🎨',
                name: 'Museo del Louvre',
                description: 'Aquí está la Mona Lisa de Leonardo da Vinci.'
            },
            {
                icon: '🏔️',
                name: 'Los Alpes',
                description: 'Montañas con nieve perfectas para esquiar.'
            },
            {
                icon: '🌊',
                name: 'Costa Azul',
                description: 'Playas hermosas en el sur de Francia.'
            }
        ],
        food: ['Croissant', 'Queso', 'Baguette', 'Crêpes'],
        animals: ['Gallo', 'Zorro', 'Jabalí', 'Lince'],
        funFacts: [
            'Francia es el país más visitado del mundo',
            'Inventaron el cine los hermanos Lumière',
            'Tienen más de 400 tipos de queso',
            'La Torre Eiffel se construyó en solo 2 años'
        ],
        music: 'Chanson, Música Clásica',
        pointsValue: 180
    },
    egipto: {
        name: 'Egipto',
        flag: '🇪🇬',
        capital: 'El Cairo',
        language: 'Árabe',
        continent: 'África',
        unlocked: false,
        requiredPoints: 700,
        places: [
            {
                icon: '🔺',
                name: 'Pirámides de Giza',
                description: 'Construcciones de hace 4,500 años. ¡Una de las 7 maravillas antiguas!'
            },
            {
                icon: '🗿',
                name: 'La Esfinge',
                description: 'Una estatua gigante con cuerpo de león y cabeza humana.'
            },
            {
                icon: '🏛️',
                name: 'Templo de Karnak',
                description: 'Templos antiguos de los faraones egipcios.'
            },
            {
                icon: '🚣',
                name: 'Río Nilo',
                description: 'El río más largo del mundo, vital para Egipto.'
            },
            {
                icon: '🏜️',
                name: 'Desierto del Sahara',
                description: 'El desierto más grande del mundo.'
            }
        ],
        food: ['Koshari', 'Falafel', 'Ful Medames', 'Baklava'],
        animals: ['Camello', 'Cobra', 'Halcón', 'Escorpión'],
        funFacts: [
            'Los egipcios inventaron el papel (papiro)',
            'Cleopatra fue la última faraona de Egipto',
            'Las pirámides se construyeron sin máquinas modernas',
            'Los gatos eran sagrados en el antiguo Egipto'
        ],
        music: 'Música Árabe, Shaabi',
        pointsValue: 200
    },
    japon: {
        name: 'Japón',
        flag: '🇯🇵',
        capital: 'Tokio',
        language: 'Japonés',
        continent: 'Asia',
        unlocked: false,
        requiredPoints: 900,
        places: [
            {
                icon: '🗾',
                name: 'Monte Fuji',
                description: 'El volcán más famoso de Japón, sagrado y hermoso.'
            },
            {
                icon: '🏯',
                name: 'Castillos Samurái',
                description: 'Castillos de los guerreros samurái antiguos.'
            },
            {
                icon: '🌸',
                name: 'Jardines de Cerezo',
                description: 'En primavera, los cerezos florecen y todo se vuelve rosado.'
            },
            {
                icon: '🏙️',
                name: 'Tokio',
                description: 'Una ciudad futurista con tecnología increíble.'
            },
            {
                icon: '⛩️',
                name: 'Templos Sintoístas',
                description: 'Templos tradicionales japoneses muy hermosos.'
            }
        ],
        food: ['Sushi', 'Ramen', 'Tempura', 'Mochi'],
        animals: ['Macaco Japonés', 'Grulla', 'Tanuki', 'Ciervo'],
        funFacts: [
            'Japón tiene más de 6,800 islas',
            'Inventaron el karaoke y los emojis',
            'Hay más de 5 millones de máquinas expendedoras',
            'El tren bala puede ir a 320 km/h'
        ],
        music: 'J-Pop, Música Tradicional',
        pointsValue: 220
    },
    australia: {
        name: 'Australia',
        flag: '🇦🇺',
        capital: 'Canberra',
        language: 'Inglés',
        continent: 'Oceanía',
        unlocked: false,
        requiredPoints: 1120,
        places: [
            {
                icon: '🏛️',
                name: 'Ópera de Sídney',
                description: 'Un edificio con forma de velas de barco, muy famoso.'
            },
            {
                icon: '🏖️',
                name: 'Gran Barrera de Coral',
                description: 'El arrecife de coral más grande del mundo, visible desde el espacio.'
            },
            {
                icon: '🏜️',
                name: 'Uluru (Ayers Rock)',
                description: 'Una roca gigante sagrada en el desierto.'
            },
            {
                icon: '🌊',
                name: 'Playas de Surf',
                description: 'Las mejores playas del mundo para surfear.'
            },
            {
                icon: '🌳',
                name: 'Bosques de Eucalipto',
                description: 'Donde viven los koalas comiendo hojas.'
            }
        ],
        food: ['Vegemite', 'Meat Pie', 'Lamington', 'Pavlova'],
        animals: ['Canguro', 'Koala', 'Ornitorrinco', 'Wombat'],
        funFacts: [
            'Australia es un país y un continente',
            'Tiene más ovejas que personas',
            'Los animales más venenosos del mundo viven aquí',
            'El 80% de los animales solo existen en Australia'
        ],
        music: 'Rock, Pop',
        pointsValue: 240
    }
};

// ===================================
// SISTEMA DE LOGROS
// ===================================

const achievementsData = [
    {
        id: 'first_trip',
        name: 'Primer Viaje',
        description: 'Visita tu primer país',
        icon: '✈️',
        points: 50,
        condition: (progress) => progress.countriesVisited.length >= 1
    },
    {
        id: 'explorer',
        name: 'Explorador',
        description: 'Visita 3 países diferentes',
        icon: '🌍',
        points: 100,
        condition: (progress) => progress.countriesVisited.length >= 3
    },
    {
        id: 'world_traveler',
        name: 'Viajero Mundial',
        description: 'Visita 5 países diferentes',
        icon: '🌎',
        points: 200,
        condition: (progress) => progress.countriesVisited.length >= 5
    },
    {
        id: 'game_master',
        name: 'Maestro de Juegos',
        description: 'Completa 10 juegos',
        icon: '🎮',
        points: 150,
        condition: (progress) => progress.gamesCompleted >= 10
    },
    {
        id: 'memory_expert',
        name: 'Experto en Memoria',
        description: 'Completa 5 juegos de memoria',
        icon: '🧠',
        points: 100,
        condition: (progress) => progress.memoryGamesCompleted >= 5
    },
    {
        id: 'trivia_champion',
        name: 'Campeón de Trivia',
        description: 'Responde correctamente 20 preguntas',
        icon: '🏆',
        points: 150,
        condition: (progress) => progress.triviaCorrect >= 20
    },
    {
        id: 'points_collector',
        name: 'Coleccionista de Puntos',
        description: 'Acumula 500 puntos',
        icon: '⭐',
        points: 100,
        condition: (progress) => progress.totalPoints >= 500
    },
    {
        id: 'points_master',
        name: 'Maestro de Puntos',
        description: 'Acumula 1000 puntos',
        icon: '💫',
        points: 200,
        condition: (progress) => progress.totalPoints >= 1000
    },
    {
        id: 'curious_mind',
        name: 'Mente Curiosa',
        description: 'Haz 10 preguntas al agente',
        icon: '🤔',
        points: 75,
        condition: (progress) => progress.questionsAsked >= 10
    },
    {
        id: 'continent_master',
        name: 'Maestro Continental',
        description: 'Visita países de 3 continentes diferentes',
        icon: '🗺️',
        points: 250,
        condition: (progress) => {
            const continents = new Set();
            progress.countriesVisited.forEach(country => {
                if (countriesData[country]) {
                    continents.add(countriesData[country].continent);
                }
            });
            return continents.size >= 3;
        }
    }
];

// ===================================
// PREGUNTAS DE TRIVIA POR PAÍS
// ===================================

const triviaQuestions = {
    venezuela: [
        {
            question: '¿Cuál es la capital de Venezuela?',
            options: ['Caracas', 'Maracaibo', 'Valencia', 'Barquisimeto'],
            correct: 0
        },
        {
            question: '¿Cómo se llama la cascada más alta del mundo en Venezuela?',
            options: ['Salto del Ángel', 'Cataratas del Niágara', 'Salto Grande', 'Cascada Azul'],
            correct: 0
        },
        {
            question: '¿Qué idioma se habla en Venezuela?',
            options: ['Español', 'Portugués', 'Inglés', 'Francés'],
            correct: 0
        },
        {
            question: '¿Quién fue Simón Bolívar?',
            options: ['El Libertador', 'Un cantante', 'Un futbolista', 'Un pintor'],
            correct: 0
        },
        {
            question: '¿Qué comida típica venezolana es redonda y se rellena?',
            options: ['Arepa', 'Taco', 'Pizza', 'Hamburguesa'],
            correct: 0
        }
    ],
    mexico: [
        {
            question: '¿Cuál es la capital de México?',
            options: ['Ciudad de México', 'Guadalajara', 'Monterrey', 'Cancún'],
            correct: 0
        },
        {
            question: '¿Qué civilización antigua construyó Chichén Itzá?',
            options: ['Los Mayas', 'Los Incas', 'Los Egipcios', 'Los Romanos'],
            correct: 0
        },
        {
            question: '¿Qué comida mexicana es famosa en todo el mundo?',
            options: ['Tacos', 'Sushi', 'Pizza', 'Hamburguesa'],
            correct: 0
        },
        {
            question: '¿Qué celebración mexicana honra a los difuntos?',
            options: ['Día de Muertos', 'Halloween', 'Navidad', 'Año Nuevo'],
            correct: 0
        }
    ],
    brasil: [
        {
            question: '¿Qué idioma se habla en Brasil?',
            options: ['Portugués', 'Español', 'Inglés', 'Francés'],
            correct: 0
        },
        {
            question: '¿Cómo se llama la selva más grande del mundo en Brasil?',
            options: ['Amazonas', 'Congo', 'Taiga', 'Bosque Negro'],
            correct: 0
        },
        {
            question: '¿Cuál es el deporte más popular en Brasil?',
            options: ['Fútbol', 'Béisbol', 'Baloncesto', 'Tenis'],
            correct: 0
        },
        {
            question: '¿Qué estatua famosa está en Río de Janeiro?',
            options: ['Cristo Redentor', 'Estatua de la Libertad', 'David', 'La Esfinge'],
            correct: 0
        }
    ],
    espana: [
        {
            question: '¿Cuál es la capital de España?',
            options: ['Madrid', 'Barcelona', 'Sevilla', 'Valencia'],
            correct: 0
        },
        {
            question: '¿Qué famoso arquitecto diseñó la Sagrada Familia?',
            options: ['Gaudí', 'Picasso', 'Dalí', 'Velázquez'],
            correct: 0
        },
        {
            question: '¿Qué plato español tiene arroz, mariscos y azafrán?',
            options: ['Paella', 'Gazpacho', 'Tortilla', 'Churros'],
            correct: 0
        }
    ],
    francia: [
        {
            question: '¿Cuál es la capital de Francia?',
            options: ['París', 'Lyon', 'Marsella', 'Niza'],
            correct: 0
        },
        {
            question: '¿Cómo se llama la torre más famosa de París?',
            options: ['Torre Eiffel', 'Torre de Pisa', 'Big Ben', 'Torre de Tokio'],
            correct: 0
        },
        {
            question: '¿Dónde está la pintura de la Mona Lisa?',
            options: ['Museo del Louvre', 'Museo del Prado', 'British Museum', 'MoMA'],
            correct: 0
        }
    ],
    egipto: [
        {
            question: '¿Cuál es la capital de Egipto?',
            options: ['El Cairo', 'Alejandría', 'Luxor', 'Asuán'],
            correct: 0
        },
        {
            question: '¿Qué construcciones antiguas son famosas en Egipto?',
            options: ['Pirámides', 'Castillos', 'Rascacielos', 'Puentes'],
            correct: 0
        },
        {
            question: '¿Cómo se llama el río más largo del mundo?',
            options: ['Nilo', 'Amazonas', 'Yangtsé', 'Misisipi'],
            correct: 0
        }
    ],
    japon: [
        {
            question: '¿Cuál es la capital de Japón?',
            options: ['Tokio', 'Kioto', 'Osaka', 'Hiroshima'],
            correct: 0
        },
        {
            question: '¿Cómo se llama el volcán más famoso de Japón?',
            options: ['Monte Fuji', 'Monte Everest', 'Kilimanjaro', 'Vesubio'],
            correct: 0
        },
        {
            question: '¿Qué comida japonesa es famosa con pescado crudo?',
            options: ['Sushi', 'Pizza', 'Hamburguesa', 'Taco'],
            correct: 0
        }
    ],
    australia: [
        {
            question: '¿Cuál es la capital de Australia?',
            options: ['Canberra', 'Sídney', 'Melbourne', 'Brisbane'],
            correct: 0
        },
        {
            question: '¿Qué animal salta y lleva a sus crías en una bolsa?',
            options: ['Canguro', 'Koala', 'Wombat', 'Dingo'],
            correct: 0
        },
        {
            question: '¿Cómo se llama el arrecife de coral más grande del mundo?',
            options: ['Gran Barrera de Coral', 'Arrecife Mesoamericano', 'Arrecife Rojo', 'Arrecife Azul'],
            correct: 0
        }
    ]
};
