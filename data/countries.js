// ================================
// MI PRIMER MAPAMUNDI - COUNTRIES DATA
// ================================

const COUNTRIES_DATA = {
    venezuela: {
        id: 'venezuela',
        name: 'Venezuela',
        flag: '🇻🇪',
        capital: 'Caracas',
        continent: 'Sudamérica',
        language: 'Español',
        currency: 'Bolívar',
        population: '28 millones',
        area: '916,445 km²',
        description: 'Un país lleno de naturaleza increíble, desde las tierras bajas del Caribe hasta los Andes nevados.',
        monuments: [
            { name: 'Monumento a Simón Bolívar', icon: '🗿', description: 'El Libertador de Latinoamérica' },
            { name: 'Plaza Bolívar', icon: '⛪', description: 'El corazón de las ciudades venezolanas' },
            { name: 'Teleférico de Mérida', icon: '🚡', description: 'El más alto del mundo' },
            { name: 'Edificio Park Hotel', icon: '🏨', description: 'El primer rascacielos de Venezuela' }
        ],
        places: [
            { name: 'Salto Ángel', icon: '💧', description: 'La cascada más alta del mundo', region: 'Bolívar' },
            { name: 'Los Roques', icon: '🏝️', description: 'Paraiso de aguas cristalinas', region: 'Caribbean' },
            { name: 'Canaima', icon: '🌿', description: 'Selva y tepuyes antiguos', region: 'Bolívar' },
            { name: 'Choroní', icon: '🏖️', description: 'Playas famosas de Aruba', region: 'Aragua' },
            { name: 'Mérida', icon: '🏔️', description: 'La ciudad de los nidos', region: 'Andes' }
        ],
        nature: [
            { name: 'Los Andes', icon: '⛰️', description: 'Montañas nevadas en el oeste' },
            { name: 'Delta del Orinoco', icon: '🌊', description: 'El gran río se divide' },
            { name: 'Llanos', icon: '🌾', description: 'Sabanas enormes con animales' },
            { name: 'Selva Amazónica', icon: '🌴', description: 'Selva tropical en el sur' }
        ],
        culture: {
            food: ['Arepas', 'Hallacas', 'Pabellón criollo', 'Tequeños', 'Cachapas'],
            traditions: ['La Diablada', 'Toros coleados', 'Gaitas zulianas', 'Danzas indígenas'],
            music: ['Joropo', 'Gaita', 'Calipso', 'Salsa'],
            symbols: ['Águila harpía', 'Araguaney', 'Ontored', 'Flamboyán']
        },
        trivia: [
            { question: '¿Cuál es la capital de Venezuela?', options: ['Caracas', 'Maracaibo', 'Valencia', 'Barquisimeto'], correct: 0 },
            { question: '¿Cuál es la cascada más alta del mundo?', options: ['Salto Laja', 'Salto Ángel', 'Cataratas del Iguazú', 'Salto Ocano'], correct: 1 },
            { question: '¿Qué tipo de clima tiene la zona de Los Andes?', options: ['Cálido', 'Tropical', 'Frío de montaña', 'Seco'], correct: 2 },
            { question: '¿Cuál es el río más importante de Venezuela?', options: ['Río Orinoco', 'Río Apure', 'Río Magdalena', 'Río Amazonas'], correct: 0 },
            { question: '¿Qué significa Venezuela?', options: ['Tierra grande', 'Venezia pequeña', 'Agua verde', 'Tierras nuevas'], correct: 1 }
        ],
        ai_responses: {
            default: '¡Qué bueno que preguntes! Venezuela es un país increíble lleno de cosas fascinantes. ¿Qué te gustaría saber más?',
            about_language: 'En Venezuela hablamos español, ¡el mismo idioma que tú! Pero también hay comunidades indígenas que hablan sus propias lenguas como el wayuu, pemón y warao.',
            about_food: '¡La comida venezolana es deliciosa! Prueba las arepas (como tortillas rellenas), hallacas (navidad), tequeños (queso frito) y cachapas (tortillas de maíz dulce). ¡Te van a encantar!',
            about_weather: 'Venezuela tiene muchos climas diferentes. En los Andes hace frío y hasta nieva. En Caracas el clima es fresco, y en los llanos hace mucho calor. ¡Venezuela tiene de todo!',
            about_bolivar: '¡Simón Bolívar fue un héroe muy importante! Él liberó a muchos países de Sudamérica de la domination española. Por eso le llaman "El Libertador". ¡Su estatua está en muchos lugares de Venezuela!',
            about_angel_falls: '¡El Salto Ángel es la cascada más alta del mundo! Tiene casi 1 kilómetro de altura. Está en medio de la selva, en un lugar llamado Canaima. ¡Es tan alta que el agua se convierte en niebla antes de llegar abajo!',
            about_animals: 'Venezuela tiene animales increíbles: el águila harpía (el ave nacional), delfines rosados en el Orinoco, perezosos, tucanes y muchísimas especies de reptiles. ¡Es un paraíso para los animales!'
        },
        games: {
            memory: {
                type: 'flags',
                pairs: 6,
                items: [
                    { front: '🇻🇪', back: 'Venezuela' },
                    { front: '🇧🇷', back: 'Brasil' },
                    { front: '🇨🇴', back: 'Colombia' },
                    { front: '🇵🇪', back: 'Perú' },
                    { front: '🇦🇷', back: 'Argentina' },
                    { front: '🇪🇨', back: 'Ecuador' }
                ]
            },
            puzzle: {
                image: 'map',
                pieces: 9
            },
            trivia: 'trivia'
        },
        mapColor: '#FF6B6B'
    },
    usa: {
        id: 'usa',
        name: 'Estados Unidos',
        flag: '🇺🇸',
        capital: 'Washington D.C.',
        continent: 'Norteamérica',
        language: 'Inglés',
        currency: 'Dólar',
        population: '331 millones',
        area: '9.8 millones km²',
        description: 'Un país enorme con ciudades increíbles, naturaleza diversa y la Estatua de la Libertad.',
        monuments: [
            { name: 'Estatua de la Libertad', icon: '🗽', description: 'Símbolo de libertad y bienvenida' },
            { name: 'Monumento a Washington', icon: '🏛️', description: 'Una columna enorme en forma de obelisco' },
            { name: 'Puente Golden Gate', icon: '🌉', description: 'El puente más famoso de San Francisco' },
            { name: 'Monte Rushmore', icon: '🗻', description: 'Rostros de Presidentes tallados en piedra' }
        ],
        places: [
            { name: 'Gran Cañón', icon: '🏜️', description: 'Una herida enorme en la tierra', region: 'Arizona' },
            { name: 'Disney World', icon: '🎢', description: 'Tierra de fantasía y aventura', region: 'Florida' },
            { name: 'Times Square', icon: '🌃', description: 'Luces y colores en Nueva York', region: 'Nueva York' },
            { name: 'Hollywood', icon: '🎬', description: 'Donde se hacen las películas', region: 'California' }
        ],
        nature: [
            { name: 'Yellowstone', icon: '🌋', description: 'Geysers y géiseres calientes' },
            { name: 'Everglades', icon: '🐊', description: 'Pantanos con cocodrilos' },
            { name: 'Yosemite', icon: '🏔️', description: 'Parque con cascadas enormes' }
        ],
        culture: {
            food: ['Hamburguesas', 'Hot dogs', 'Pizza', 'Nuggets', 'Apple pie'],
            traditions: ['Día de Acción de Gracias', 'Independencia el 4 de julio', 'Super Bowl'],
            music: ['Jazz', 'Blues', 'Country', 'Rock', 'Hip hop'],
            symbols: ['Águila calva', 'Barras y estrellas', 'Libertad']
        },
        trivia: [
            { question: '¿En qué ciudad está la Estatua de la Libertad?', options: ['Los Ángeles', 'Nueva York', 'Miami', 'Houston'], correct: 1 },
            { question: '¿Cuántos estados tiene Estados Unidos?', options: ['50', '48', '52', '49'], correct: 0 },
            { question: '¿Cuál es la capital de Estados Unidos?', options: ['Nueva York', 'Los Ángeles', 'Washington D.C.', 'Chicago'], correct: 2 }
        ],
        ai_responses: {
            default: '¡Estados Unidos es un país mega grande! Tiene de todo: ciudades enormes, playas, montañas y hasta desiertos.',
            about_food: 'La comida americana es muy variada. Desde hamburguesas y hot dogs hasta pizza y tacos. ¡Y no te olvides delapple pie de postre!',
            about_statue: '¡La Estatua de la Libertad fue un regalo de Francia! La sostienen una antorcha en la mano y una tablilla que dice la fecha de independencia de Estados Unidos.'
        },
        games: {
            memory: {
                type: 'flags',
                pairs: 6,
                items: [
                    { front: '🇺🇸', back: 'EE.UU.' },
                    { front: '🇨🇦', back: 'Canadá' },
                    { front: '🇲🇽', back: 'México' },
                    { front: '🇬🇹', back: 'Guatemala' },
                    { front: '🇨🇺', back: 'Cuba' },
                    { front: '🇵🇦', back: 'Panamá' }
                ]
            },
            puzzle: {
                image: 'map',
                pieces: 9
            },
            trivia: 'trivia'
        },
        mapColor: '#4ECDC4'
    },
    brazil: {
        id: 'brazil',
        name: 'Brasil',
        flag: '🇧🇷',
        capital: 'Brasilia',
        continent: 'Sudamérica',
        language: 'Portugués',
        currency: 'Real',
        population: '213 millones',
        area: '8.5 millones km²',
        description: 'El país más grande de Sudamérica, famoso por el fútbol, el Carnaval y la Amazonía.',
        monuments: [
            { name: 'Cristo Redentor', icon: '✝️', description: 'Una estatua enorme mirando la ciudad' },
            { name: 'Cerro del Pan de Azúcar', icon: '⛰️', description: 'Una montaña con forma de pan' },
            { name: 'Monumento a Brasil', icon: '🏛️', description: 'En la nueva capital' }
        ],
        places: [
            { name: 'Amazonas', icon: '🌳', description: 'La selva más grande del mundo', region: 'Norte' },
            { name: 'Cataratas del Iguazú', icon: '💧', description: 'Cascadas impresionantes', region: 'Paraná' },
            { name: 'Copacabana', icon: '🏖️', description: 'Playa famosa de Río', region: 'Río de Janeiro' },
            { name: 'Carnaval', icon: '🎭', description: 'La fiesta más grande del mundo', region: 'Río' }
        ],
        culture: {
            food: ['Feijoada', 'Acarajé', 'Brigadeiro', 'Coxinha', 'Churrasco'],
            traditions: ['Carnaval', 'Partido de fútbol', 'Festa Junina'],
            music: ['Samba', 'Bossa Nova', 'Forró', 'Pagode'],
            symbols: ['Colibrí', 'Palo de rosa', 'Bandeira nacional']
        },
        trivia: [
            { question: '¿En qué idioma hablan en Brasil?', options: ['Español', 'Inglés', 'Portugués', 'Francés'], correct: 2 },
            { question: '¿Cuál es el río más largo de Brasil?', options: ['Orinoco', 'Amazonas', 'Nilo', 'Misisipi'], correct: 1 },
            { question: '¿Qué estatua famosa hay en Río de Janeiro?', options: ['Estatua de la Libertad', 'Cristo Redentor', 'David de Miguel Ángel', 'Monumento a la Revolución'], correct: 1 }
        ],
        ai_responses: {
            default: '¡Brasil es el rey del fútbol y del Carnaval! También tiene la selva amazónica, que es el pulmon verde del planeta.',
            about_carnival: '¡El Carnaval de Río es la fiesta más grande del mundo! Hay desfiles con carrozas enormes, disfraces espectaculares y samba día y noche.',
            about_amazon: '¡La Amazonía es increíble! Es tan grande que cabrían muchos países adentro. Allí viven animales como jaguares, perezosos y miles de especies de pájaros.'
        },
        games: {
            memory: { type: 'flags', pairs: 6 },
            puzzle: { image: 'map', pieces: 9 },
            trivia: 'trivia'
        },
        mapColor: '#FFE66D'
    },
    france: {
        id: 'france',
        name: 'Francia',
        flag: '🇫🇷',
        capital: 'París',
        continent: 'Europa',
        language: 'Francés',
        currency: 'Euro',
        population: '67 millones',
        area: '643,801 km²',
        description: 'El país del amor, la moda y la Torre Eiffel. ¡Y de las croissants!',
        monuments: [
            { name: 'Torre Eiffel', icon: '🗼', description: 'La torre de hierro más famosa' },
            { name: 'Arco del Triunfo', icon: '🏛️', description: 'Monumento a los soldados' },
            { name: 'Catedral de Notre Dame', icon: '⛪', description: 'Una iglesia gótica impresionante' },
            { name: 'Museo del Louvre', icon: '🏛️', description: 'Donde está la Mona Lisa' }
        ],
        places: [
            { name: 'Disneyland París', icon: '🏰', description: 'El parque mágico europeo', region: 'París' },
            { name: 'Costa Azul', icon: '🏖️', description: 'Playas de famosos', region: 'Sur' },
            { name: 'Castillos del Loira', icon: '🏰', description: 'Castillos de princesas', region: 'Centro' },
            { name: 'Montaña Mont Blanc', icon: '🏔️', description: 'La montaña más alta de Europa', region: 'Alps' }
        ],
        culture: {
            food: ['Croissant', 'Baguette', 'Queso', 'Crepes', 'Escargot'],
            traditions: ['Bastille Day', 'Tour de Francia', 'Gastronomía'],
            music: ['Can-can', 'Chanson', 'Música clásica'],
            symbols: ['Gallo', 'Lirio', 'Tricolor']
        },
        trivia: [
            { question: '¿Cuál es la capital de Francia?', options: ['Lyon', 'Marsella', 'París', 'Niza'], correct: 2 },
            { question: '¿Qué alimento francés es famoso?', options: ['Tacos', 'Sushi', 'Croissant', 'Pizza'], correct: 2 },
            { question: '¿Qué torre famosa está en París?', options: ['Torre CN', 'Torre Eiffel', 'Torre inclinada', 'Torre de Pisa'], correct: 1 }
        ],
        ai_responses: {
            default: '¡Francia es el país del amor, la moda y la buena comida! Paris es una ciudad llena de arte e historia.',
            about_food: '¡La comida francesa es mundial! Croissants para el desayuno, queso para acompañar, y no te olvides de los crepes dulces. ¡Delicioso!'
        },
        games: {
            memory: { type: 'flags', pairs: 6 },
            puzzle: { image: 'map', pieces: 9 },
            trivia: 'trivia'
        },
        mapColor: '#74B9FF'
    },
    japan: {
        id: 'japan',
        name: 'Japón',
        flag: '🇯🇵',
        capital: 'Tokio',
        continent: 'Asia',
        language: 'Japonés',
        currency: 'Yen',
        population: '126 millones',
        area: '377,975 km²',
        description: 'Un país de tecnología, tradiciones antiguas, templos y sakura (flores de cerezo).',
        monuments: [
            { name: 'Monte Fuji', icon: '🗻', description: 'El volcán más famoso del mundo' },
            { name: 'Templo Senso-ji', icon: '⛩️', description: 'El templo más antiguo de Tokio' },
            { name: 'Castillo de Himeji', icon: '🏯', description: 'Un castillo de princesas de verdad' },
            { name: 'Torre de Tokio', icon: '🗼', description: 'Como la Torre Eiffel pero japonesa' }
        ],
        places: [
            { name: 'Disneyland Tokio', icon: '🏰', description: 'El Disney más visitado del mundo', region: 'Tokio' },
            { name: 'Kioto', icon: '🏯', description: 'Ciudad de templos antiguos', region: 'Kansai' },
            { name: 'Akihabara', icon: '🎮', description: 'El paraíso de los videojuegos', region: 'Tokio' },
            { name: 'Nara', icon: '🦌', description: 'Ciervos libres por todas partes', region: 'Kansai' }
        ],
        culture: {
            food: ['Sushi', 'Ramen', 'Tempura', 'Onigiri', 'Dango'],
            traditions: ['Hanami (ver sakura)', 'Anime y manga', 'Ceremonia del té'],
            music: ['J-Pop', 'Música tradicional', 'Video game music'],
            symbols: ['Cerezo (sakura)', 'Grulla', 'Sol naciente']
        },
        trivia: [
            { question: '¿Cuál es la capital de Japón?', options: ['Osaka', 'Kioto', 'Tokio', 'Hiroshima'], correct: 2 },
            { question: '¿Qué montaña es símbolo de Japón?', options: ['Everest', 'Monte Fuji', 'K2', 'Alps'], correct: 1 },
            { question: '¿Qué comida japonesa es famosa?', options: ['Tacos', 'Pizza', 'Sushi', 'Hamburguesas'], correct: 2 }
        ],
        ai_responses: {
            default: '¡Japón es un país fascinante! Combina tecnología de punta con tradiciones milenarias.',
            about_food: '¡La comida japonesa es healthiest del mundo! Sushi con pescado crudo, ramen con caldo caliente, y onigiri que son triángulos de arroz con alga. ¡倭好吃 (Wǒ hǎo chī - está delicioso)!',
            about_sakura: '¡Los japoneses aman los cerezos en flor! Cuando florecen en primavera, la gente hace "hanami" que es mirar las flores con amigos y familia. Es muy bonito.'
        },
        games: {
            memory: { type: 'flags', pairs: 6 },
            puzzle: { image: 'map', pieces: 9 },
            trivia: 'trivia'
        },
        mapColor: '#FD79A8'
    },
    australia: {
        id: 'australia',
        name: 'Australia',
        flag: '🇦🇺',
        capital: 'Canberra',
        continent: 'Oceanía',
        language: 'Inglés',
        currency: 'Dólar australiano',
        population: '26 millones',
        area: '7.7 millones km²',
        description: 'La tierra de los canguros, koalas y la Gran Barrera de Coral.',
        monuments: [
            { name: 'Ópera de Sídney', icon: '🎭', description: 'Un edificio con forma de velas' },
            { name: 'Puente del Puerto', icon: '🌉', description: 'Un puente enorme en Sídney' },
            { name: 'Uluru', icon: '🪨', description: 'Una roca roja gigante en el desierto' }
        ],
        places: [
            { name: 'Gran Barrera de Coral', icon: '🪸', description: 'El arrecife más grande del mundo', region: 'Queensland' },
            { name: 'Sídney', icon: '🏙️', description: 'La ciudad más grande', region: 'Nueva Gales del Sur' },
            { name: 'Melbourne', icon: '🎨', description: 'Capital de arte y café', region: 'Victoria' },
            { name: 'Outback', icon: '🏜️', description: 'El desierto rojo gigante', region: 'Centro' }
        ],
        culture: {
            food: ['Vegemite', 'Pavlova', 'Tim Tam', 'Barramundi', 'Meat pie'],
            traditions: ['Día de Australia', 'Surfing', 'Barbie (barbacoa)'],
            music: ['AC/DC', 'Kylie Minogue', 'Men at Work'],
            symbols: ['Kanguro', 'Koala', 'Ornitorrinco', 'Plátano']
        },
        trivia: [
            { question: '¿Qué animal es símbolo de Australia?', options: ['León', 'Kanguro', 'Elefante', 'Jirafa'], correct: 1 },
            { question: '¿Qué hay en la Gran Barrera de Coral?', options: ['Ratas', 'Corales y peces', 'Camellos', 'Osos polares'], correct: 1 },
            { question: '¿Cuál es la capital de Australia?', options: ['Sídney', 'Melbourne', 'Canberra', 'Brisbane'], correct: 2 }
        ],
        ai_responses: {
            default: '¡Australia es un continente entero! Tiene de todo: playas increíbles, desierto rojo, selva tropical y hastapingüinos.',
            about_animals: '¡Australia tiene animales que no existen en ningún otro lugar! Canguros que saltan, koalas que duermen todo el día, y ornitorrincos que son mitad mammal mitad reptil.',
            about_coral: '¡La Gran Barrera de Coral es tan grande que se puede ver desde el espacio! Tiene miles de tipos de corales, peces de todos los colores, tortugas y tiburones-ballena.'
        },
        games: {
            memory: { type: 'flags', pairs: 6 },
            puzzle: { image: 'map', pieces: 9 },
            trivia: 'trivia'
        },
        mapColor: '#55EFC4'
    },
    egypt: {
        id: 'egypt',
        name: 'Egipto',
        flag: '🇪🇬',
        capital: 'El Cairo',
        continent: 'África',
        language: 'Árabe',
        currency: 'Libra egipcia',
        population: '102 millones',
        area: '1,001,450 km²',
        description: 'Tierra de faraones, pirámides antiguas y el río Nilo.',
        monuments: [
            { name: 'Pirámides de Giza', icon: '🧱', description: 'Las pirámides más famosas del mundo' },
            { name: 'Gran Esfinge', icon: '🦁', description: 'Una esfinge con cuerpo de león' },
            { name: 'Templo de Luxor', icon: '🏛️', description: 'Un templo de hace 3000 años' },
            { name: 'Valle de los Reyes', icon: '⛏️', description: 'Tumbas de faraones' }
        ],
        places: [
            { name: 'Nilo', icon: '🚢', description: 'El río más largo del mundo', region: 'Norte' },
            { name: 'Desierto del Sahara', icon: '🏜️', description: 'El desierto más grande', region: 'Oeste' },
            { name: 'Sharm el-Sheikh', icon: '🏖️', description: 'Playas del Mar Rojo', region: 'Sinai' },
            { name: 'Alejandría', icon: '📚', description: 'Ciudad costera histórica', region: 'Mediterráneo' }
        ],
        culture: {
            food: ['Koshari', 'Falafel', 'Molokhia', 'Fiteer', 'Umm Ali'],
            traditions: ['Ramadán', 'Fiesta de la cosecha', 'Danza del vientre'],
            music: ['Música árabe', 'Pop egipcio', 'Shaabi'],
            symbols: ['Ojo de Horus', 'Escarabajo', 'Lotus', 'Nilo']
        },
        trivia: [
            { question: '¿Qué hay en las Pirámides de Giza?', options: ['Oro', 'Reyes antiguos llamados faraones', 'Dinosaurios', 'Tesoros de ladrones'], correct: 1 },
            { question: '¿Qué río atraviesa Egipto?', options: ['Amazonas', 'Nilo', 'Tigres', 'Eufrates'], correct: 1 },
            { question: '¿Qué tiene cuerpo de león y cara humana?', options: ['León', 'Esfinge', 'Gato', 'Perro'], correct: 1 }
        ],
        ai_responses: {
            default: '¡Egipto es uno de los países más antiguos del mundo! Los faraones construyeron pirámides hace más de 4000 años.',
            about_pyramids: '¡Las pirámides son increíbles! Fueron construidas como tumbas para los faraones, que eran como reyes dioses. ¡Se tardaron décadas en construirlas y aún siguen en pie!',
            about_mummies: 'Los egipcios creían en la vida después de la muerte. Por eso embalsamaban a los faraones para conservar sus cuerpos. ¡Se han encontrado momias de más de 3000 años!'
        },
        games: {
            memory: { type: 'flags', pairs: 6 },
            puzzle: { image: 'map', pieces: 9 },
            trivia: 'trivia'
        },
        mapColor: '#FDCB6E'
    },
    china: {
        id: 'china',
        name: 'China',
        flag: '🇨🇳',
        capital: 'Pekín',
        continent: 'Asia',
        language: 'Mandarín',
        currency: 'Yuan',
        population: '1,400 millones',
        area: '9.6 millones km²',
        description: 'El país más poblado del mundo, con la Gran Muralla y miles de años de historia.',
        monuments: [
            { name: 'Gran Muralla China', icon: '🏯', description: 'Muros de miles de kilómetros' },
            { name: 'Ciudad Prohibida', icon: '🏛️', description: 'Palacio de emperadores' },
            { name: 'Templo del Cielo', icon: '⛩️', description: 'Un templo circular especial' },
            { name: 'Ejército de Terracota', icon: '⚔️', description: 'Miles de soldados de arcilla' }
        ],
        places: [
            { name: 'Shanghái', icon: '🌃', description: 'Ciudad futurista con rascacielos', region: 'Costa' },
            { name: 'Guilin', icon: '🏔️', description: 'Montañas de karst increíbles', region: 'Sur' },
            { name: 'Tíbet', icon: '🙏', description: 'La región más alta del mundo', region: 'Suroeste' },
            { name: 'Hangzhou', icon: '🌸', description: 'Ciudad del lago West', region: 'Este' }
        ],
        culture: {
            food: ['Dumplings', 'Arroz frito', 'Fideos', 'Pato a la Pekinesa', 'Bubble tea'],
            traditions: ['Año Nuevo Chino', 'Festival de la Luna', 'Kung Fu'],
            music: ['Música tradicional', 'Erhu', 'Guzheng'],
            symbols: ['Dragón', 'Fénix', ' panda', 'Loto']
        },
        trivia: [
            { question: '¿Qué estructura人造 es la más larga del mundo?', options: ['Torre Eiffel', 'Gran Muralla China', 'Puente Golden Gate', 'Piramides'], correct: 1 },
            { question: '¿Cuántas personas viven en China?', options: ['100 mil', '10 millones', '1,400 millones', '500 millones'], correct: 2 },
            { question: '¿Qué animal es símbolo de China?', options: ['León', 'Panda', 'Kanguro', 'Águila'], correct: 1 }
        ],
        ai_responses: {
            default: '¡China es un país impresionante! Tiene más de 5000 años de historia y es el país más poblado del mundo.',
            about_wall: '¡La Gran Muralla China es TAN larga que si la extendieras, daría la vuelta a la Tierra casi dos veces! Tarda meses caminar toda la muralla.',
            about_panda: '¡Los pandas gigantes solo viven en China! Son negros y blancos, comen bambú todo el día y son super juguetones.'
        },
        games: {
            memory: { type: 'flags', pairs: 6 },
            puzzle: { image: 'map', pieces: 9 },
            trivia: 'trivia'
        },
        mapColor: '#FF7675'
    },
    india: {
        id: 'india',
        name: 'India',
        flag: '🇮🇳',
        capital: 'Nueva Delhi',
        continent: 'Asia',
        language: 'Hindi e Inglés',
        currency: 'Rupia',
        population: '1,380 millones',
        area: '3.3 millones km²',
        description: 'Un país de colores, especias, el Taj Mahal y la Madre Teresa.',
        monuments: [
            { name: 'Taj Mahal', icon: '🕌', description: 'Un palacio de mármol blanco' },
            { name: 'Templo Dorado', icon: '🛕', description: 'Un templo brillando en oro' },
            { name: 'Fuerte Rojo', icon: '🏰', description: 'Un fuerte de arena roja' },
            { name: 'Torre Qutub Minar', icon: '🗼', description: 'Una torre muy alta' }
        ],
        places: [
            { name: 'Agra', icon: '🏛️', description: 'Donde está el Taj Mahal', region: 'Norte' },
            { name: 'Jaipur', icon: '🏘️', description: 'Ciudad rosa y rosa', region: 'Rajastán' },
            { name: 'Kerala', icon: '🚣', description: 'Tierra de backwaters', region: 'Sur' },
            { name: 'Varanasi', icon: '🕉️', description: 'Ciudad sagrada en el Ganges', region: 'Norte' }
        ],
        culture: {
            food: ['Curry', 'Samosa', 'Naan', 'Biryani', 'Mango lassi'],
            traditions: ['Festival de colores (Holi)', 'Diwali', 'Yoga'],
            music: ['Música clásica india', 'Bollywood', 'Bhangra'],
            symbols: ['Tigre bengalí', 'Loto', 'Pavo real', 'Elefante']
        },
        trivia: [
            { question: '¿Qué palacio famoso está en Agra?', options: ['Disneyland', 'Taj Mahal', 'Pirámides', 'Castillo'], correct: 1 },
            { question: '¿Qué festival de colores celebran en India?', options: ['Navidad', 'Holi', 'Ramadán', 'Año Nuevo'], correct: 1 },
            { question: '¿Qué animal es sagrado en India?', options: ['León', 'Tigre', 'Vaca', 'Elefante'], correct: 2 }
        ],
        ai_responses: {
            default: '¡India es un país de mil colores, olores y sabores! Es uno de los países más antiguos y diversos del mundo.',
            about_tajmahal: '¡El Taj Mahal es uno de los edificios más bonitos del mundo! Lo construyó un emperador para su esposa amada. Está hecho de mármol blanco y cambia de color según la luz del sol.',
            about_festival: '¡El Holi es el festival más colorido del mundo! La gente se tira polvos de colores, lanza agua y celebra la llegada de la primavera.'
        },
        games: {
            memory: { type: 'flags', pairs: 6 },
            puzzle: { image: 'map', pieces: 9 },
            trivia: 'trivia'
        },
        mapColor: '#A66CFF'
    },
    uk: {
        id: 'uk',
        name: 'Reino Unido',
        flag: '🇬🇧',
        capital: 'Londres',
        continent: 'Europa',
        language: 'Inglés',
        currency: 'Libra esterlina',
        population: '67 millones',
        area: '242,495 km²',
        description: 'País de castillos, la Familia Real, autobús rojos y Big Ben.',
        monuments: [
            { name: 'Big Ben', icon: '🕰️', description: 'El reloj más famoso del mundo' },
            { name: 'Torre de Londres', icon: '🏰', description: 'Un castillo con 900 años' },
            { name: 'Puente de la Torre', icon: '🌉', description: 'Un puente que se abre' },
            { name: 'Palacio de Buckingham', icon: '👑', description: 'Casa de los reyes' }
        ],
        places: [
            { name: 'Londres', icon: '🎡', description: 'La capital con de todo', region: 'Inglaterra' },
            { name: 'Edimburgo', icon: '🏴', description: 'Ciudad medieval escocesa', region: 'Escocia' },
            { name: 'Stonehenge', icon: '🗿', description: 'Piedras misteriosas antiguas', region: 'Inglaterra' },
            { name: 'Cambridge', icon: '🎓', description: 'Ciudad universitaria famosa', region: 'Inglaterra' }
        ],
        culture: {
            food: ['Fish and chips', 'Full English breakfast', 'Afternoon tea', 'Bangers and mash', 'Scones'],
            traditions: ['Cambio de guardia', 'Royaume', 'Copa de fútbol'],
            music: ['The Beatles', 'Rock', 'Pop británico'],
            symbols: ['León', 'Rosa', 'GBP', 'Bus de dos pisos']
        },
        trivia: [
            { question: '¿Cuál es la capital del Reino Unido?', options: ['Manchester', 'Liverpool', 'Londres', 'Birmingham'], correct: 2 },
            { question: '¿Qué reloj famoso está en Londres?', options: ['Torre Eiffel', 'Big Ben', 'Reloj de cuco', 'N/A'], correct: 1 },
            { question: '¿En qué país está Stonehenge?', options: ['Francia', 'España', 'Reino Unido', 'Alemania'], correct: 2 }
        ],
        ai_responses: {
            default: '¡El Reino Unido es un país lleno de historia! Tiene reyes y reinas, castillos antiguos y la ciudad de Londres con el Big Ben.',
            about_royalty: '¡La Familia Real británica es famosa en todo el mundo! El palacio de Buckingham tiene 775 habitaciones y la corona tiene miles de diamantes.'
        },
        games: {
            memory: { type: 'flags', pairs: 6 },
            puzzle: { image: 'map', pieces: 9 },
            trivia: 'trivia'
        },
        mapColor: '#636E72'
    },
    germany: {
        id: 'germany',
        name: 'Alemania',
        flag: '🇩🇪',
        capital: 'Berlín',
        continent: 'Europa',
        language: 'Alemán',
        currency: 'Euro',
        population: '83 millones',
        area: '357,022 km²',
        description: 'País de cerveza, órganos, autos increíbles y bosques encantados.',
        monuments: [
            { name: 'Puerta de Brandeburgo', icon: '🚪', description: 'Símbolo de la reunificación' },
            { name: 'Neuschwanstein', icon: '🏰', description: 'El castillo de Walt Disney' },
            { name: 'Catedral de Colonia', icon: '⛪', description: 'Una catedral gigante' },
            { name: 'Plaza de Marienplatz', icon: '⛲', description: 'Con el conmemorie glockenspiel' }
        ],
        places: [
            { name: 'Berlín', icon: '🎨', description: 'Ciudad de arte y historia', region: 'Este' },
            { name: 'Múnich', icon: '🍺', description: 'Ciudad de la cerveza', region: 'Baviera' },
            { name: 'Selva Negra', icon: '🌲', description: 'Bosques oscuros y misteriosos', region: 'Suroeste' },
            { name: 'Baviera', icon: '🏔️', description: 'Montañas y Alpes', region: 'Sur' }
        ],
        culture: {
            food: ['Currywurst', 'Pretzel', 'Chucrut', 'Weisswurst', 'Torta Schwarzwälder'],
            traditions: ['Oktoberfest', 'Navidad (Mercadillos)', 'Carnaval'],
            music: ['Beethoven', 'Bach', 'Techno', 'Kraftwerk'],
            symbols: ['Águila negra', 'Copa de Navidad', 'Osito de peluche']
        },
        trivia: [
            { question: '¿Cuál es la capital de Alemania?', options: ['Múnich', 'Berlín', 'Hamburgo', 'Frankfurt'], correct: 1 },
            { question: '¿Qué festival famoso de cerveza tienen?', options: ['Oktoberfest', 'Mardi Gras', 'San Fermín', 'La Tomatina'], correct: 0 },
            { question: '¿Qué castillo bávaro inspiró Disney?', options: ['Neuschwanstein', 'Hohenzollern', 'Pfalz', 'N/A'], correct: 0 }
        ],
        ai_responses: {
            default: '¡Alemania es un país de innovación y tradición! Son famous por sus automóviles, su música clásica y sus festivals.',
            about_oktoberfest: '¡El Oktoberfest es la fiesta de cerveza más grande del mundo! Millones de personas van a Múnich cada año a beber cerveza, comer pretzels gigantes y Vestirse con trajes tradicionales.'
        },
        games: {
            memory: { type: 'flags', pairs: 6 },
            puzzle: { image: 'map', pieces: 9 },
            trivia: 'trivia'
        },
        mapColor: '#2D3436'
    },
    spain: {
        id: 'spain',
        name: 'España',
        flag: '🇪🇸',
        capital: 'Madrid',
        continent: 'Europa',
        language: 'Español',
        currency: 'Euro',
        population: '47 millones',
        area: '505,990 km²',
        description: 'País del flamenco, corridas de toros, paella y jugadores de fútbol famosos.',
        monuments: [
            { name: 'Sagrada Familia', icon: '⛪', description: 'La iglesia inacabada de Gaudí' },
            { name: 'Alhambra', icon: '🏰', description: 'Palacio árabe hermoso' },
            { name: 'Camp Nou', icon: '⚽', description: 'El estadio del Barcelona' },
            { name: 'Plaza de Toros', icon: '🐂', description: 'La plaza más famosa' }
        ],
        places: [
            { name: 'Barcelona', icon: '🏙️', description: 'Ciudad de Gaudí y playa', region: 'Cataluña' },
            { name: 'Madrid', icon: '🎨', description: 'Capital con museos increíbles', region: 'Centro' },
            { name: 'Sevilla', icon: '💃', description: 'Ciudad del flamenco', region: 'Andalucía' },
            { name: 'Mallorca', icon: '🏖️', description: 'Isla de playas bonitas', region: 'Islas Baleares' }
        ],
        culture: {
            food: ['Paella', 'Tapas', 'Jamón serrano', 'Churros con chocolate', 'Gazpacho'],
            traditions: ['San Fermín (encierro)', 'La Tomatina', 'Semana Santa'],
            music: ['Flamenco', 'Pop español', 'Rumba'],
            symbols: ['Toro', 'Castaño', 'Garza real']
        },
        trivia: [
            { question: '¿Cuál es la capital de España?', options: ['Barcelona', 'Sevilla', 'Madrid', 'Valencia'], correct: 2 },
            { question: '¿Qué edificio inacabado diseñó Gaudí?', options: ['Torre Eiffel', 'Sagrada Familia', 'Alhambra', 'N/A'], correct: 1 },
            { question: '¿Qué comida española es famosa?', options: ['Sushi', 'Hamburguesa', 'Paella', 'Pizza'], correct: 2 }
        ],
        ai_responses: {
            default: '¡España es un país soleado con mucha historia! Tiene playa, montañas y ciudades llenas de arte.',
            about_food: '¡La comida española es deliciosa! Paella con azafrán, tapas para compartir, churros con chocolate... ¡Te vas a enamorar!'
        },
        games: {
            memory: { type: 'flags', pairs: 6 },
            puzzle: { image: 'map', pieces: 9 },
            trivia: 'trivia'
        },
        mapColor: '#E17055'
    },
    italy: {
        id: 'italy',
        name: 'Italia',
        flag: '🇮🇹',
        capital: 'Roma',
        continent: 'Europa',
        language: 'Italiano',
        currency: 'Euro',
        population: '60 millones',
        area: '301,340 km²',
        description: 'País de la pizza, la pasta, el gelato y el Coliseo romano.',
        monuments: [
            { name: 'Coliseo', icon: '🏛️', description: 'El anfiteatro romano más famoso' },
            { name: 'Torre de Pisa', icon: '🗼', description: 'Una torre que se inclina' },
            { name: 'Fuente de Trevi', icon: '⛲', description: 'Fuente mágica de Roma' },
            { name: 'Duomo de Florencia', icon: '⛪', description: 'La catedral más bella' }
        ],
        places: [
            { name: 'Roma', icon: '🏛️', description: 'La ciudad eterna', region: 'Centro' },
            { name: 'Venecia', icon: '🚣', description: 'Ciudad de canales y góndolas', region: 'Norte' },
            { name: 'Florencia', icon: '🎨', description: 'Cuna del Renacimiento', region: 'Toscana' },
            { name: 'Milán', icon: '🛍️', description: 'Capital de la moda', region: 'Lombardía' }
        ],
        culture: {
            food: ['Pizza', 'Pasta', 'Gelato', 'Tiramisú', 'Risotto'],
            traditions: ['Carnaval de Venecia', 'Feria de瓷器', 'Pallavolo'],
            music: ['Ópera', 'Pop italiano', 'Jazz'],
            symbols: ['León', 'Coliseo', 'Vespa']
        },
        trivia: [
            { question: '¿Cuál es la capital de Italia?', options: ['Milán', 'Venecia', 'Roma', 'Nápoles'], correct: 2 },
            { question: '¿Qué construcción romana está en Roma?', options: ['Torre Eiffel', 'Coliseo', 'Big Ben', 'N/A'], correct: 1 },
            { question: '¿Qué país inventó la pizza?', options: ['Francia', 'Italia', 'España', 'Grecia'], correct: 1 }
        ],
        ai_responses: {
            default: '¡Italia es la tierra de la pizza, la pasta y el arte! Tiene ruinas romanas, ciudades flotantes y montañas impresionantes.',
            about_coliseum: '¡El Coliseo es increíbles! Era un estadio donde los romanos veían luchas de gladiadores hace 2000 años. Podía holds 50,000 personas.',
            about_food: '¡La comida italiana es la mejor! Pizza napolitana con mozzarella fresco, pasta carbonara con huevo y queso, y gelato (helado) de todos los sabores.'
        },
        games: {
            memory: { type: 'flags', pairs: 6 },
            puzzle: { image: 'map', pieces: 9 },
            trivia: 'trivia'
        },
        mapColor: '#00B894'
    },
    southafrica: {
        id: 'south-africa',
        name: 'Sudáfrica',
        flag: '🇿🇦',
        capital: 'Pretoria',
        continent: 'África',
        language: '11 idiomas oficiales',
        currency: 'Rand',
        population: '59 millones',
        area: '1,219,090 km²',
        description: 'País de safaris, pingüinos, el Robben Island y la naturaleza salvaje.',
        monuments: [
            { name: 'Mesa de la Montaña', icon: '🏔️', description: 'Una montaña plana enorme' },
            { name: 'Robben Island', icon: '🏝️', description: 'Donde estuvo Mandela preso' },
            { name: 'Ciudad del Cabo', icon: '🌍', description: 'Donde se unen dos océanos' },
            { name: 'Puente de la Bahía', icon: '🌉', description: 'Un puente con diseño único' }
        ],
        places: [
            { name: 'Parque Nacional Kruger', icon: '🦁', description: 'Safari con los 5 grandes', region: 'Noreste' },
            { name: 'Ciudad del Cabo', icon: '🏙️', description: 'Ciuda moderna y hermosa', region: 'Suroeste' },
            { name: 'Pinguinos en Boulders', icon: '🐧', description: 'Playas con pingüinos', region: 'Cabo Peninsula' },
            { name: 'Johannesburgo', icon: '🏭', description: 'Ciudad del oro', region: 'Interior' }
        ],
        culture: {
            food: ['Bobotie', 'Biltong', 'Vetkoek', 'Braai', 'Melktert'],
            traditions: ['Ubuntu', 'Música isicathamiya', 'Baile tradicional'],
            music: ['Miriam Makeba', 'Ladysmith', 'Jazz sudafricano'],
            symbols: ['Springbok', 'Protea', 'Águila pescado']
        },
        trivia: [
            { question: '¿Qué animal puedes ver en un safari?', options: ['Pingüinos', 'Leones y elefantes', 'Canguros', 'Pandas'], correct: 1 },
            { question: '¿En qué prisión estuvo Nelson Mandela?', options: ['Robben Island', 'Isla de pascua', 'Alcatraz', 'N/A'], correct: 0 },
            { question: '¿Qué tipo de animal hay en las playas de Sudáfrica?', options: ['Leones', 'Pingüinos', 'Osos', 'N/A'], correct: 1 }
        ],
        ai_responses: {
            default: '¡Sudáfrica es un país incrível! Tiene de todo: ciudades modernas, playas con pingüinos y safaris donde puedes ver leones, elefantes y rinocerontes.',
            about_safari: '¡Un safari es la aventura de tu vida! Puedes ver a los "Big Five": león, leopardo, elefante, rinoceronte y búfalo en su habitat natural.'
        },
        games: {
            memory: { type: 'flags', pairs: 6 },
            puzzle: { image: 'map', pieces: 9 },
            trivia: 'trivia'
        },
        mapColor: '#09814A'
    }
};

// Available achievements
const ACHIEVEMENTS = [
    {
        id: 'first_trip',
        name: 'Primer Viaje',
        description: 'Visita tu primer país',
        icon: '✈️',
        condition: (stats) => stats.countriesVisited >= 1
    },
    {
        id: 'explorer_5',
        name: 'Explorador',
        description: 'Visita 5 países',
        icon: '🧭',
        condition: (stats) => stats.countriesVisited >= 5
    },
    {
        id: 'world_traveler',
        name: 'Viajero del Mundo',
        description: 'Visita 10 países',
        icon: '🌍',
        condition: (stats) => stats.countriesVisited >= 10
    },
    {
        id: 'memory_master',
        name: 'Maestro de la Memoria',
        description: 'Completa 5 juegos de memoria',
        icon: '🧠',
        condition: (stats) => stats.memoryGamesCompleted >= 5
    },
    {
        id: 'trivia_champion',
        name: 'Campeón de Trivia',
        description: 'Completa 5 trivias',
        icon: '❓',
        condition: (stats) => stats.triviaCompleted >= 5
    },
    {
        id: 'star_collector',
        name: 'Coleccionista de Estrellas',
        description: 'Consigue 50 estrellas',
        icon: '⭐',
        condition: (stats) => stats.totalStars >= 50
    },
    {
        id: 'perfect_memory',
        name: 'Memoria Perfecta',
        description: 'Completa un juego de memoria sin errores',
        icon: '🎯',
        condition: (stats) => stats.perfectGames >= 1
    },
    {
        id: 'quiz_whiz',
        name: 'Genio de los Quiz',
        description: 'Obtén 100% en una trivia',
        icon: '🏆',
        condition: (stats) => stats.perfectTrivia >= 1
    }
];

// Export for use in app.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { COUNTRIES_DATA, ACHIEVEMENTS };
}
