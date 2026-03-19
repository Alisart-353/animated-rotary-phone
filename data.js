// ========================================
// BASE DE DATOS DE PAÍSES
// ========================================

const countriesData = {
    venezuela: {
        name: "Venezuela",
        capital: "Caracas",
        flag: "🇻🇪",
        continent: "América del Sur",
        language: "Español",
        currency: "Bolívar",
        population: "28 millones",

        // Coordenadas en el mapa SVG (se ajustarán)
        coordinates: { x: 300, y: 350 },

        // Información cultural
        culture: {
            comidaTipica: {
                title: "🍽️ Comida Típica",
                content: "Arepas, pabellón criollo, hallacas, tequeños"
            },
            musica: {
                title: "🎵 Música",
                content: "Joropo, gaita, salsa venezolana"
            },
            festividades: {
                title: "🎉 Festividades",
                content: "Carnaval, Feria del Sol, Diablos Danzantes"
            },
            idioma: {
                title: "🗣️ Idioma",
                content: "Español (con modismos venezolanos como 'chévere', 'pana')"
            }
        },

        // Lugares icónicos para explorar
        places: [
            {
                name: "Salto Ángel",
                icon: "🌊",
                description: "La cascada más alta del mundo con 979 metros de altura. ¡Parece que el agua cae del cielo!",
                type: "naturaleza",
                funFact: "Es 15 veces más alta que las Cataratas del Niágara"
            },
            {
                name: "Los Andes",
                icon: "🏔️",
                description: "Hermosas montañas con nieve, donde puedes ver el pico más alto de Venezuela: el Pico Bolívar.",
                type: "naturaleza",
                funFact: "Aquí puedes encontrar nieve en un país tropical"
            },
            {
                name: "Plaza Bolívar",
                icon: "🏛️",
                description: "Una plaza histórica dedicada a Simón Bolívar, el libertador de Venezuela y otros países.",
                type: "monumento",
                funFact: "Casi todas las ciudades de Venezuela tienen una Plaza Bolívar"
            },
            {
                name: "Monumento a Simón Bolívar",
                icon: "🗿",
                description: "Estatua del héroe nacional que liberó a Venezuela de España.",
                type: "monumento",
                funFact: "Simón Bolívar es llamado 'El Libertador'"
            },
            {
                name: "Los Médanos de Coro",
                icon: "🏜️",
                description: "Un desierto de dunas de arena que parecen sacadas de África, ¡pero están en Venezuela!",
                type: "naturaleza",
                funFact: "Las dunas pueden moverse hasta 20 metros al año"
            },
            {
                name: "Los Roques",
                icon: "🏝️",
                description: "Islas paradisíacas con playas de arena blanca y agua cristalina llena de peces de colores.",
                type: "naturaleza",
                funFact: "Tiene algunas de las playas más hermosas del Caribe"
            },
            {
                name: "Teleférico de Mérida",
                icon: "🚡",
                description: "El teleférico más alto y largo del mundo que sube a la montaña.",
                type: "atraccion",
                funFact: "Sube desde el clima caliente hasta la nieve"
            },
            {
                name: "Catatumbo",
                icon: "⚡",
                description: "Un lugar mágico donde hay rayos en el cielo casi todas las noches. ¡El espectáculo de luz natural más grande del mundo!",
                type: "naturaleza",
                funFact: "Puede haber más de 250 rayos por hora"
            }
        ],

        // Animales típicos
        animals: ["🦜", "🐊", "🦎", "🐒", "🦥", "🐆"],

        // Datos curiosos
        funFacts: [
            "Venezuela tiene la cascada más alta del mundo",
            "Aquí puedes encontrar playas, montañas nevadas y desiertos",
            "El chocolate venezolano es uno de los mejores del mundo",
            "Venezuela tiene las mayores reservas de petróleo del planeta"
        ]
    },

    mexico: {
        name: "México",
        capital: "Ciudad de México",
        flag: "🇲🇽",
        continent: "América del Norte",
        language: "Español",
        currency: "Peso mexicano",
        population: "128 millones",
        coordinates: { x: 200, y: 280 },

        culture: {
            comidaTipica: {
                title: "🍽️ Comida Típica",
                content: "Tacos, enchiladas, mole, guacamole, quesadillas"
            },
            musica: {
                title: "🎵 Música",
                content: "Mariachi, ranchera, norteña"
            },
            festividades: {
                title: "🎉 Festividades",
                content: "Día de Muertos, Cinco de Mayo, Grito de Independencia"
            },
            idioma: {
                title: "🗣️ Idioma",
                content: "Español y más de 60 lenguas indígenas"
            }
        },

        places: [
            {
                name: "Pirámides de Teotihuacán",
                icon: "🔺",
                description: "Antiguas pirámides gigantes construidas hace más de 2000 años.",
                type: "monumento",
                funFact: "La Pirámide del Sol es una de las más grandes del mundo"
            },
            {
                name: "Chichén Itzá",
                icon: "🏛️",
                description: "Una de las maravillas del mundo moderno, construida por los mayas.",
                type: "monumento",
                funFact: "Durante los equinoccios, parece que una serpiente baja por la pirámide"
            },
            {
                name: "Playas de Cancún",
                icon: "🏖️",
                description: "Hermosas playas de arena blanca con agua turquesa.",
                type: "naturaleza",
                funFact: "Cancún significa 'nido de serpientes' en maya"
            },
            {
                name: "Cenotes",
                icon: "🕳️",
                description: "Piscinas naturales en cuevas, sagradas para los mayas.",
                type: "naturaleza",
                funFact: "Hay más de 6000 cenotes en México"
            }
        ],

        animals: ["🦅", "🐍", "🦎", "🐆", "🦜"],

        funFacts: [
            "México es el lugar de origen del chocolate",
            "Los mayas y aztecas crearon calendarios muy precisos",
            "México tiene 35 sitios considerados Patrimonio de la Humanidad"
        ]
    },

    brasil: {
        name: "Brasil",
        capital: "Brasília",
        flag: "🇧🇷",
        continent: "América del Sur",
        language: "Portugués",
        currency: "Real brasileño",
        population: "214 millones",
        coordinates: { x: 400, y: 400 },

        culture: {
            comidaTipica: {
                title: "🍽️ Comida Típica",
                content: "Feijoada, coxinha, brigadeiro, açaí"
            },
            musica: {
                title: "🎵 Música",
                content: "Samba, bossa nova, forró"
            },
            festividades: {
                title: "🎉 Festividades",
                content: "Carnaval de Río, Festival de Parintins"
            },
            idioma: {
                title: "🗣️ Idioma",
                content: "Portugués brasileño (diferente al de Portugal)"
            }
        },

        places: [
            {
                name: "Cristo Redentor",
                icon: "⛪",
                description: "Estatua gigante de Jesús con los brazos abiertos sobre Río de Janeiro.",
                type: "monumento",
                funFact: "Es una de las siete maravillas del mundo moderno"
            },
            {
                name: "Amazonas",
                icon: "🌳",
                description: "La selva tropical más grande del mundo, hogar de millones de animales.",
                type: "naturaleza",
                funFact: "Produce el 20% del oxígeno del planeta"
            },
            {
                name: "Cataratas del Iguazú",
                icon: "🌊",
                description: "275 cascadas impresionantes en la frontera con Argentina.",
                type: "naturaleza",
                funFact: "Son más grandes que las Cataratas del Niágara"
            },
            {
                name: "Copacabana",
                icon: "🏖️",
                description: "Una de las playas más famosas del mundo en Río de Janeiro.",
                type: "naturaleza",
                funFact: "Tiene 4 kilómetros de arena blanca"
            }
        ],

        animals: ["🦜", "🐆", "🐒", "🐍", "🦥", "🐊"],

        funFacts: [
            "Brasil es el país más grande de América del Sur",
            "El Carnaval de Río es la fiesta más grande del mundo",
            "Brasil ha ganado 5 veces la Copa Mundial de Fútbol"
        ]
    },

    españa: {
        name: "España",
        capital: "Madrid",
        flag: "🇪🇸",
        continent: "Europa",
        language: "Español",
        currency: "Euro",
        population: "47 millones",
        coordinates: { x: 500, y: 250 },

        culture: {
            comidaTipica: {
                title: "🍽️ Comida Típica",
                content: "Paella, tapas, jamón ibérico, tortilla española"
            },
            musica: {
                title: "🎵 Música",
                content: "Flamenco, sevillanas, jota"
            },
            festividades: {
                title: "🎉 Festividades",
                content: "La Tomatina, San Fermín, Semana Santa"
            },
            idioma: {
                title: "🗣️ Idioma",
                content: "Español, catalán, gallego, vasco"
            }
        },

        places: [
            {
                name: "Sagrada Familia",
                icon: "⛪",
                description: "Iglesia impresionante en Barcelona que lleva más de 140 años en construcción.",
                type: "monumento",
                funFact: "Diseñada por Antoni Gaudí, aún no está terminada"
            },
            {
                name: "Alhambra",
                icon: "🏰",
                description: "Palacio árabe maravilloso en Granada con jardines hermosos.",
                type: "monumento",
                funFact: "Fue construida por los árabes hace más de 700 años"
            },
            {
                name: "Plaza Mayor",
                icon: "🏛️",
                description: "Plaza histórica en Madrid donde se celebran eventos importantes.",
                type: "monumento",
                funFact: "Tiene 237 balcones que rodean la plaza"
            },
            {
                name: "La Rambla",
                icon: "🌳",
                description: "Calle famosa de Barcelona llena de artistas y flores.",
                type: "atraccion",
                funFact: "Es uno de los paseos más famosos del mundo"
            }
        ],

        animals: ["🐂", "🦅", "🐗", "🦎"],

        funFacts: [
            "España tiene más de 8000 kilómetros de playas",
            "El español es el segundo idioma más hablado del mundo",
            "España produce la mitad del aceite de oliva mundial"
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
        coordinates: { x: 850, y: 280 },

        culture: {
            comidaTipica: {
                title: "🍽️ Comida Típica",
                content: "Sushi, ramen, tempura, takoyaki"
            },
            musica: {
                title: "🎵 Música",
                content: "J-pop, música tradicional con shamisen"
            },
            festividades: {
                title: "🎉 Festividades",
                content: "Hanami (festival de las flores), Obon, Año Nuevo"
            },
            idioma: {
                title: "🗣️ Idioma",
                content: "Japonés (con 3 sistemas de escritura: hiragana, katakana, kanji)"
            }
        },

        places: [
            {
                name: "Monte Fuji",
                icon: "🗻",
                description: "La montaña más alta y sagrada de Japón, un volcán perfecto.",
                type: "naturaleza",
                funFact: "Es un volcán activo que no ha erupcionado desde 1707"
            },
            {
                name: "Templo Dorado",
                icon: "⛩️",
                description: "Templo budista cubierto de oro en Kioto.",
                type: "monumento",
                funFact: "Está cubierto con láminas de oro puro"
            },
            {
                name: "Shibuya Crossing",
                icon: "🚦",
                description: "El cruce peatonal más transitado del mundo en Tokio.",
                type: "atraccion",
                funFact: "Hasta 3000 personas cruzan al mismo tiempo"
            },
            {
                name: "Bosque de Bambú",
                icon: "🎋",
                description: "Bosque mágico de bambú gigante en Arashiyama.",
                type: "naturaleza",
                funFact: "El viento hace que el bambú suene como música"
            }
        ],

        animals: ["🐵", "🦌", "🐻", "🦅"],

        funFacts: [
            "Japón tiene más de 6800 islas",
            "Los trenes bala pueden ir a 320 km/h",
            "Japón tiene la esperanza de vida más alta del mundo"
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
        coordinates: { x: 550, y: 320 },

        culture: {
            comidaTipica: {
                title: "🍽️ Comida Típica",
                content: "Koshari, falafel, ful medames, baklava"
            },
            musica: {
                title: "🎵 Música",
                content: "Música árabe tradicional"
            },
            festividades: {
                title: "🎉 Festividades",
                content: "Ramadán, Eid al-Fitr"
            },
            idioma: {
                title: "🗣️ Idioma",
                content: "Árabe egipcio"
            }
        },

        places: [
            {
                name: "Pirámides de Giza",
                icon: "🔺",
                description: "Pirámides gigantes construidas hace 4500 años por los faraones.",
                type: "monumento",
                funFact: "Son la única maravilla antigua del mundo que aún existe"
            },
            {
                name: "La Esfinge",
                icon: "🗿",
                description: "Estatua enorme con cuerpo de león y cabeza humana.",
                type: "monumento",
                funFact: "Tiene más de 4500 años de antigüedad"
            },
            {
                name: "Río Nilo",
                icon: "🌊",
                description: "El río más largo del mundo que atraviesa Egipto.",
                type: "naturaleza",
                funFact: "Sin el Nilo, Egipto sería completamente un desierto"
            },
            {
                name: "Templo de Karnak",
                icon: "🏛️",
                description: "Templo gigante con columnas enormes dedicado a los dioses egipcios.",
                type: "monumento",
                funFact: "Es uno de los templos más grandes jamás construidos"
            }
        ],

        animals: ["🐪", "🐍", "🦎", "🦅", "🐊"],

        funFacts: [
            "Los antiguos egipcios inventaron el papel (papiro)",
            "Las pirámides se construyeron sin maquinaria moderna",
            "Los egipcios momificaban a sus muertos para la vida después de la muerte"
        ]
    }
};

// ========================================
// DEFINICIÓN DE JUEGOS
// ========================================

const gamesDefinitions = {
    memoryFlags: {
        name: "Memoria: Banderas",
        icon: "🏴",
        description: "Encuentra las parejas de banderas y países",
        difficulty: "fácil",
        stars: 3
    },
    memoryCapitals: {
        name: "Memoria: Capitales",
        icon: "🏛️",
        description: "Empareja países con sus capitales",
        difficulty: "medio",
        stars: 3
    },
    maze: {
        name: "Laberinto",
        icon: "🧩",
        description: "Ayuda al explorador a encontrar el monumento",
        difficulty: "medio",
        stars: 3
    },
    search: {
        name: "¿Dónde está?",
        icon: "🔍",
        description: "Encuentra el objeto escondido en la escena",
        difficulty: "fácil",
        stars: 2
    },
    puzzle: {
        name: "Puzzle del Mapa",
        icon: "🗺️",
        description: "Completa el mapa del país",
        difficulty: "medio",
        stars: 3
    },
    trivia: {
        name: "Trivia Cultural",
        icon: "❓",
        description: "Responde preguntas sobre el país",
        difficulty: "fácil",
        stars: 2
    },
    soundGame: {
        name: "Juego de Sonidos",
        icon: "🔊",
        description: "Identifica el idioma o música típica",
        difficulty: "medio",
        stars: 2
    },
    dressUp: {
        name: "Vestir Típico",
        icon: "👗",
        description: "Viste al personaje con ropa tradicional",
        difficulty: "fácil",
        stars: 2
    },
    route: {
        name: "Ruta del Avión",
        icon: "✈️",
        description: "Lleva el avión al destino correcto",
        difficulty: "fácil",
        stars: 2
    },
    placeCapital: {
        name: "Ubica la Capital",
        icon: "📍",
        description: "Señala dónde está la capital en el mapa",
        difficulty: "medio",
        stars: 3
    }
};

// ========================================
// LOGROS Y ACHIEVEMENTS
// ========================================

const achievementsDefinitions = [
    {
        id: "first_trip",
        name: "Primer Viaje",
        icon: "✈️",
        description: "Visitaste tu primer país",
        condition: (stats) => stats.countriesVisited >= 1
    },
    {
        id: "explorer",
        name: "Explorador",
        icon: "🗺️",
        description: "Visitaste 5 países diferentes",
        condition: (stats) => stats.countriesVisited >= 5
    },
    {
        id: "world_traveler",
        name: "Viajero Mundial",
        icon: "🌍",
        description: "Visitaste todos los continentes",
        condition: (stats) => stats.continentsVisited >= 5
    },
    {
        id: "game_master",
        name: "Maestro de Juegos",
        icon: "🎮",
        description: "Completaste 10 juegos",
        condition: (stats) => stats.gamesCompleted >= 10
    },
    {
        id: "perfect_score",
        name: "Puntuación Perfecta",
        icon: "⭐",
        description: "Obtuviste 3 estrellas en un juego",
        condition: (stats) => stats.perfectGames >= 1
    },
    {
        id: "curious_mind",
        name: "Mente Curiosa",
        icon: "🤖",
        description: "Hiciste 10 preguntas al asistente",
        condition: (stats) => stats.questionsAsked >= 10
    },
    {
        id: "star_collector",
        name: "Coleccionista de Estrellas",
        icon: "🌟",
        description: "Ganaste 50 estrellas",
        condition: (stats) => stats.totalStars >= 50
    },
    {
        id: "points_champion",
        name: "Campeón de Puntos",
        icon: "🏆",
        description: "Acumulaste 1000 puntos",
        condition: (stats) => stats.totalPoints >= 1000
    }
];

// ========================================
// COORDENADAS DEL MAPA
// ========================================

// Coordenadas simplificadas para el mapa SVG
const mapCoordinates = {
    venezuela: { x: 300, y: 380 },
    mexico: { x: 180, y: 320 },
    brasil: { x: 380, y: 420 },
    españa: { x: 490, y: 280 },
    japon: { x: 820, y: 300 },
    egipto: { x: 560, y: 340 }
};

// ========================================
// PREGUNTAS DE TRIVIA POR PAÍS
// ========================================

const triviaQuestions = {
    venezuela: [
        {
            question: "¿Cuál es la cascada más alta del mundo?",
            options: ["Salto Ángel", "Cataratas del Niágara", "Cataratas Victoria", "Iguazú"],
            correct: 0,
            explanation: "¡Correcto! El Salto Ángel en Venezuela es la cascada más alta del mundo con 979 metros."
        },
        {
            question: "¿Qué significa 'chévere' en Venezuela?",
            options: ["Feo", "Genial/Bueno", "Triste", "Cansado"],
            correct: 1,
            explanation: "¡Exacto! 'Chévere' significa algo genial o bueno en Venezuela."
        },
        {
            question: "¿Cuál es la comida venezolana más famosa?",
            options: ["Pizza", "Arepa", "Sushi", "Hamburguesa"],
            correct: 1,
            explanation: "¡Sí! La arepa es el plato más típico y querido de Venezuela."
        }
    ],
    mexico: [
        {
            question: "¿Qué civilización construyó Chichén Itzá?",
            options: ["Incas", "Mayas", "Aztecas", "Egipcios"],
            correct: 1,
            explanation: "¡Correcto! Los mayas construyeron Chichén Itzá, una de las maravillas del mundo."
        },
        {
            question: "¿De dónde es originario el chocolate?",
            options: ["Suiza", "Bélgica", "México", "Francia"],
            correct: 2,
            explanation: "¡Exacto! El chocolate es originario de México, donde los aztecas lo usaban."
        }
    ],
    brasil: [
        {
            question: "¿Qué idioma se habla en Brasil?",
            options: ["Español", "Inglés", "Portugués", "Francés"],
            correct: 2,
            explanation: "¡Correcto! En Brasil se habla portugués, no español como en otros países de Sudamérica."
        },
        {
            question: "¿Cuántas veces ha ganado Brasil la Copa Mundial?",
            options: ["3", "5", "2", "7"],
            correct: 1,
            explanation: "¡Sí! Brasil ha ganado 5 Copas Mundiales, más que cualquier otro país."
        }
    ]
};
