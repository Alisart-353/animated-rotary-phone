// ===================================
// DATOS DE PAÍSES
// ===================================

const countriesData = {
    venezuela: {
        name: "Venezuela",
        flag: "🇻🇪",
        capital: "Caracas",
        language: "Español",
        population: "28 millones",
        continent: "América del Sur",
        currency: "Bolívar",
        places: [
            {
                name: "Salto Ángel",
                icon: "🏞️",
                description: "La cascada más alta del mundo con 979 metros de altura",
                funFact: "¡Es 15 veces más alta que las Cataratas del Niágara!"
            },
            {
                name: "Los Andes Venezolanos",
                icon: "🏔️",
                description: "Montañas con nieve y el pico más alto de Venezuela",
                funFact: "Aquí puedes ver nieve en un país tropical"
            },
            {
                name: "Los Roques",
                icon: "🏝️",
                description: "Islas paradisíacas con playas de arena blanca",
                funFact: "El agua es tan clara que puedes ver los peces desde arriba"
            },
            {
                name: "Plaza Bolívar",
                icon: "🏛️",
                description: "Plaza histórica en honor a Simón Bolívar",
                funFact: "Simón Bolívar liberó 5 países de América"
            },
            {
                name: "Médanos de Coro",
                icon: "🏜️",
                description: "Dunas de arena como un desierto junto al mar",
                funFact: "¡Parece el desierto del Sahara pero está en Venezuela!"
            },
            {
                name: "Catatumbo",
                icon: "⚡",
                description: "Relámpagos que brillan casi todas las noches",
                funFact: "Es el lugar con más relámpagos del mundo"
            }
        ],
        food: ["Arepas", "Pabellón Criollo", "Tequeños", "Cachapas"],
        animals: ["Jaguar", "Anaconda", "Guacamaya", "Capibara"],
        music: "Joropo, Gaita",
        famousPeople: ["Simón Bolívar - Libertador", "Teresa Carreño - Pianista"],
        colors: {
            primary: "#FFD700",
            secondary: "#0033A0"
        }
    },
    mexico: {
        name: "México",
        flag: "🇲🇽",
        capital: "Ciudad de México",
        language: "Español",
        population: "128 millones",
        continent: "América del Norte",
        currency: "Peso Mexicano",
        places: [
            {
                name: "Chichén Itzá",
                icon: "🏛️",
                description: "Pirámide maya antigua y maravilla del mundo",
                funFact: "Los mayas eran expertos en astronomía"
            },
            {
                name: "Playa del Carmen",
                icon: "🏖️",
                description: "Playas hermosas del Caribe mexicano",
                funFact: "El agua es color turquesa brillante"
            },
            {
                name: "Teotihuacán",
                icon: "🗿",
                description: "Ciudad antigua con pirámides del Sol y la Luna",
                funFact: "Fue construida hace más de 2000 años"
            },
            {
                name: "Cenotes",
                icon: "💧",
                description: "Piscinas naturales subterráneas",
                funFact: "Los mayas creían que eran puertas al inframundo"
            }
        ],
        food: ["Tacos", "Enchiladas", "Guacamole", "Churros"],
        animals: ["Jaguar", "Quetzal", "Ajolote", "Mariposa Monarca"],
        music: "Mariachi, Ranchera",
        famousPeople: ["Frida Kahlo - Pintora", "Benito Juárez - Presidente"],
        colors: {
            primary: "#006847",
            secondary: "#CE1126"
        }
    },
    spain: {
        name: "España",
        flag: "🇪🇸",
        capital: "Madrid",
        language: "Español",
        population: "47 millones",
        continent: "Europa",
        currency: "Euro",
        places: [
            {
                name: "La Sagrada Familia",
                icon: "⛪",
                description: "Iglesia única diseñada por Gaudí",
                funFact: "Lleva más de 140 años en construcción"
            },
            {
                name: "La Alhambra",
                icon: "🏰",
                description: "Palacio árabe en Granada",
                funFact: "Tiene jardines mágicos y fuentes hermosas"
            },
            {
                name: "Playa de Barcelona",
                icon: "🏖️",
                description: "Playas urbanas del Mediterráneo",
                funFact: "Puedes ver arte de Gaudí cerca de la playa"
            },
            {
                name: "Plaza Mayor",
                icon: "🏛️",
                description: "Plaza histórica en el corazón de Madrid",
                funFact: "Aquí se celebraban fiestas reales"
            }
        ],
        food: ["Paella", "Tapas", "Churros con Chocolate", "Jamón"],
        animals: ["Toro", "Lince Ibérico", "Flamenco"],
        music: "Flamenco, Sevillanas",
        famousPeople: ["Pablo Picasso - Pintor", "Miguel de Cervantes - Escritor"],
        colors: {
            primary: "#AA151B",
            secondary: "#F1BF00"
        }
    },
    france: {
        name: "Francia",
        flag: "🇫🇷",
        capital: "París",
        language: "Francés",
        population: "67 millones",
        continent: "Europa",
        currency: "Euro",
        places: [
            {
                name: "Torre Eiffel",
                icon: "🗼",
                description: "Torre de hierro más famosa del mundo",
                funFact: "Tiene 324 metros de altura y brilla de noche"
            },
            {
                name: "Museo del Louvre",
                icon: "🖼️",
                description: "Museo con la Mona Lisa",
                funFact: "Es el museo más visitado del mundo"
            },
            {
                name: "Campos de Lavanda",
                icon: "💜",
                description: "Campos morados de flores aromáticas",
                funFact: "Huelen delicioso y parecen un mar morado"
            },
            {
                name: "Mont Saint-Michel",
                icon: "🏰",
                description: "Castillo en una isla que se inunda",
                funFact: "Cuando sube la marea, queda rodeado de agua"
            }
        ],
        food: ["Croissant", "Queso", "Baguette", "Macarons"],
        animals: ["Gallo", "Caballo Camargués"],
        music: "Chanson Française",
        famousPeople: ["Napoleón Bonaparte - Emperador", "Marie Curie - Científica"],
        colors: {
            primary: "#0055A4",
            secondary: "#EF4135"
        }
    },
    italy: {
        name: "Italia",
        flag: "🇮🇹",
        capital: "Roma",
        language: "Italiano",
        population: "60 millones",
        continent: "Europa",
        currency: "Euro",
        places: [
            {
                name: "Coliseo Romano",
                icon: "🏛️",
                description: "Anfiteatro donde luchaban gladiadores",
                funFact: "Podía albergar 50,000 espectadores"
            },
            {
                name: "Torre de Pisa",
                icon: "🗼",
                description: "Torre inclinada famosa",
                funFact: "Está inclinada porque el suelo es blando"
            },
            {
                name: "Canales de Venecia",
                icon: "🚤",
                description: "Ciudad construida sobre el agua",
                funFact: "Se viaja en góndolas en lugar de autos"
            },
            {
                name: "Volcán Vesubio",
                icon: "🌋",
                description: "Volcán que destruyó Pompeya",
                funFact: "Todavía está activo"
            }
        ],
        food: ["Pizza", "Pasta", "Gelato", "Risotto"],
        animals: ["Lobo Italiano", "Águila Real"],
        music: "Ópera, Tarantella",
        famousPeople: ["Leonardo da Vinci - Inventor", "Marco Polo - Explorador"],
        colors: {
            primary: "#009246",
            secondary: "#CE2B37"
        }
    },
    egypt: {
        name: "Egipto",
        flag: "🇪🇬",
        capital: "El Cairo",
        language: "Árabe",
        population: "102 millones",
        continent: "África",
        currency: "Libra Egipcia",
        places: [
            {
                name: "Pirámides de Giza",
                icon: "🔺",
                description: "Pirámides antiguas y la Esfinge",
                funFact: "Fueron construidas hace más de 4,500 años"
            },
            {
                name: "Río Nilo",
                icon: "🏞️",
                description: "El río más largo del mundo",
                funFact: "Los egipcios antiguos dependían de él para vivir"
            },
            {
                name: "Valle de los Reyes",
                icon: "⚱️",
                description: "Tumbas de faraones antiguos",
                funFact: "Aquí encontraron la tumba de Tutankamón"
            },
            {
                name: "Templo de Karnak",
                icon: "🏛️",
                description: "Templo gigante con columnas enormes",
                funFact: "Es más grande que muchos estadios"
            }
        ],
        food: ["Falafel", "Koshari", "Ful Medames", "Baklava"],
        animals: ["Camello", "Cobra", "Halcón", "Escarabajo"],
        music: "Música Árabe",
        famousPeople: ["Cleopatra - Faraona", "Tutankamón - Faraón"],
        colors: {
            primary: "#CE1126",
            secondary: "#000000"
        }
    },
    japan: {
        name: "Japón",
        flag: "🇯🇵",
        capital: "Tokio",
        language: "Japonés",
        population: "125 millones",
        continent: "Asia",
        currency: "Yen",
        places: [
            {
                name: "Monte Fuji",
                icon: "🗻",
                description: "Montaña sagrada y volcán",
                funFact: "Es el símbolo más famoso de Japón"
            },
            {
                name: "Templos de Kioto",
                icon: "⛩️",
                description: "Templos antiguos y jardines zen",
                funFact: "Hay más de 2,000 templos en Kioto"
            },
            {
                name: "Shibuya Crossing",
                icon: "🚦",
                description: "El cruce peatonal más transitado del mundo",
                funFact: "Miles de personas cruzan al mismo tiempo"
            },
            {
                name: "Bosque de Bambú",
                icon: "🎋",
                description: "Bosque mágico de bambú gigante",
                funFact: "El viento hace música con el bambú"
            }
        ],
        food: ["Sushi", "Ramen", "Tempura", "Mochi"],
        animals: ["Macaco Japonés", "Grulla", "Ciervo de Nara"],
        music: "J-Pop, Música Tradicional",
        famousPeople: ["Hayao Miyazaki - Animador", "Hokusai - Artista"],
        colors: {
            primary: "#BC002D",
            secondary: "#FFFFFF"
        }
    },
    china: {
        name: "China",
        flag: "🇨🇳",
        capital: "Pekín",
        language: "Mandarín",
        population: "1,400 millones",
        continent: "Asia",
        currency: "Yuan",
        places: [
            {
                name: "Gran Muralla China",
                icon: "🏯",
                description: "Muralla que se ve desde el espacio",
                funFact: "Tiene más de 21,000 kilómetros de largo"
            },
            {
                name: "Ciudad Prohibida",
                icon: "🏛️",
                description: "Palacio imperial gigante",
                funFact: "Tiene 9,999 habitaciones"
            },
            {
                name: "Guerreros de Terracota",
                icon: "🗿",
                description: "Ejército de estatuas de arcilla",
                funFact: "Cada guerrero tiene cara diferente"
            },
            {
                name: "Montañas de Zhangjiajie",
                icon: "⛰️",
                description: "Montañas flotantes de Avatar",
                funFact: "Inspiraron la película Avatar"
            }
        ],
        food: ["Dim Sum", "Pato Laqueado", "Arroz Frito", "Dumplings"],
        animals: ["Panda Gigante", "Dragón de Komodo", "Tigre"],
        music: "Música Tradicional China",
        famousPeople: ["Confucio - Filósofo", "Bruce Lee - Artista Marcial"],
        colors: {
            primary: "#DE2910",
            secondary: "#FFDE00"
        }
    },
    australia: {
        name: "Australia",
        flag: "🇦🇺",
        capital: "Canberra",
        language: "Inglés",
        population: "26 millones",
        continent: "Oceanía",
        currency: "Dólar Australiano",
        places: [
            {
                name: "Ópera de Sídney",
                icon: "🎭",
                description: "Edificio con forma de velas",
                funFact: "Es uno de los edificios más fotografiados del mundo"
            },
            {
                name: "Gran Barrera de Coral",
                icon: "🐠",
                description: "El arrecife de coral más grande del mundo",
                funFact: "Se puede ver desde el espacio"
            },
            {
                name: "Uluru (Ayers Rock)",
                icon: "🪨",
                description: "Roca sagrada gigante en el desierto",
                funFact: "Cambia de color con el sol"
            },
            {
                name: "Playa Bondi",
                icon: "🏄",
                description: "Playa famosa para surfear",
                funFact: "Tiene olas perfectas todo el año"
            }
        ],
        food: ["Vegemite", "Meat Pie", "Lamington", "Barramundi"],
        animals: ["Canguro", "Koala", "Ornitorrinco", "Wombat"],
        music: "Rock Australiano",
        famousPeople: ["Steve Irwin - Conservacionista", "Hugh Jackman - Actor"],
        colors: {
            primary: "#00008B",
            secondary: "#FFFFFF"
        }
    },
    brazil: {
        name: "Brasil",
        flag: "🇧🇷",
        capital: "Brasília",
        language: "Portugués",
        population: "214 millones",
        continent: "América del Sur",
        currency: "Real",
        places: [
            {
                name: "Cristo Redentor",
                icon: "🗽",
                description: "Estatua gigante de Jesús",
                funFact: "Tiene 30 metros de altura y abraza la ciudad"
            },
            {
                name: "Amazonas",
                icon: "🌳",
                description: "La selva tropical más grande del mundo",
                funFact: "Produce el 20% del oxígeno del planeta"
            },
            {
                name: "Cataratas de Iguazú",
                icon: "💦",
                description: "275 cascadas impresionantes",
                funFact: "Son más grandes que las del Niágara"
            },
            {
                name: "Playa de Copacabana",
                icon: "🏖️",
                description: "Playa icónica de Río de Janeiro",
                funFact: "Tiene 4 kilómetros de arena blanca"
            }
        ],
        food: ["Feijoada", "Brigadeiro", "Açaí", "Pão de Queijo"],
        animals: ["Jaguar", "Tucán", "Capibara", "Anaconda"],
        music: "Samba, Bossa Nova",
        famousPeople: ["Pelé - Futbolista", "Ayrton Senna - Piloto"],
        colors: {
            primary: "#009739",
            secondary: "#FEDD00"
        }
    }
};

// ===================================
// LOGROS Y ACHIEVEMENTS
// ===================================

const achievements = [
    {
        id: "first_trip",
        name: "Primer Viaje",
        description: "Visitaste tu primer país",
        icon: "✈️",
        condition: (stats) => stats.countriesVisited >= 1
    },
    {
        id: "explorer",
        name: "Explorador",
        description: "Visitaste 3 países diferentes",
        icon: "🗺️",
        condition: (stats) => stats.countriesVisited >= 3
    },
    {
        id: "world_traveler",
        name: "Viajero Mundial",
        description: "Visitaste 5 países diferentes",
        icon: "🌍",
        condition: (stats) => stats.countriesVisited >= 5
    },
    {
        id: "globe_trotter",
        name: "Trotamundos",
        description: "Visitaste todos los países disponibles",
        icon: "🏆",
        condition: (stats) => stats.countriesVisited >= 10
    },
    {
        id: "game_master",
        name: "Maestro de Juegos",
        description: "Completaste 10 juegos",
        icon: "🎮",
        condition: (stats) => stats.gamesCompleted >= 10
    },
    {
        id: "memory_champion",
        name: "Campeón de Memoria",
        description: "Ganaste 5 juegos de memoria",
        icon: "🧠",
        condition: (stats) => stats.memoryGamesWon >= 5
    },
    {
        id: "point_collector",
        name: "Coleccionista de Puntos",
        description: "Acumulaste 1000 puntos",
        icon: "⭐",
        condition: (stats) => stats.totalPoints >= 1000
    },
    {
        id: "curious_mind",
        name: "Mente Curiosa",
        description: "Hiciste 20 preguntas al asistente IA",
        icon: "🤖",
        condition: (stats) => stats.aiQuestions >= 20
    }
];

// ===================================
// SISTEMA DE PUNTOS
// ===================================

const pointsSystem = {
    visitCountry: 100,
    completeGame: 50,
    perfectGame: 100,
    askAI: 5,
    explorePlace: 20,
    unlockAchievement: 200
};
