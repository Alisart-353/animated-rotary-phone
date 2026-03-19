const appState = {
  currentCountry: "venezuela",
  points: 0,
  level: 1,
  visited: [],
  achievements: [],
  lastGameIndex: 0,
};

const countries = {
  venezuela: {
    name: "Venezuela",
    flag: "🇻🇪",
    capital: "Caracas",
    region: "Sudamérica",
    languages: ["Español"],
    funFacts: [
      "Tiene el salto de agua más alto del mundo: Salto Ángel.",
      "En Los Andes hay nieve y picos altísimos.",
      "Su comida famosa: arepas y tequeños.",
    ],
    highlights: [
      {
        title: "Plaza Bolívar",
        detail: "El corazón histórico de Caracas.",
      },
      {
        title: "Salto Ángel",
        detail: "Una cascada gigante en la selva.",
      },
      {
        title: "Mérida y los Andes",
        detail: "Montañas con nieve y teleférico.",
      },
      {
        title: "Los Roques",
        detail: "Playas turquesa y peces de colores.",
      },
    ],
    animals: ["Delfín rosado", "Oso frontino", "Guacamaya"],
    food: ["Arepa", "Pabellón", "Cachapa"],
    music: ["Joropo", "Tambor"],
    monuments: ["Monumento a Simón Bolívar", "Parque Canaima"],
    puzzles: ["Coloca los Andes", "Ubica Caracas", "Arma el mapa"],
    trivia: [
      { question: "¿Capital de Venezuela?", answer: "Caracas" },
      { question: "¿Idioma principal?", answer: "Español" },
    ],
  },
};

const elements = {
  points: document.getElementById("points"),
  level: document.getElementById("level"),
  passportCount: document.getElementById("passport-count"),
  countrySelect: document.getElementById("country-select"),
  countryTitle: document.getElementById("country-title"),
  countryInfo: document.getElementById("country-info"),
  exploreGrid: document.getElementById("explore-grid"),
  countryBadges: document.getElementById("country-badges"),
  gameStage: document.getElementById("game-stage"),
  plane: document.getElementById("plane"),
  countryHighlight: document.getElementById("country-highlight"),
  passportStamps: document.getElementById("passport-stamps"),
  passportAchievements: document.getElementById("passport-achievements"),
  chatWindow: document.getElementById("chat-window"),
  chatForm: document.getElementById("chat-form"),
  chatInput: document.getElementById("chat-input"),
  startTrip: document.getElementById("start-trip"),
  randomTrip: document.getElementById("random-trip"),
  nextGame: document.getElementById("next-game"),
  newCountry: document.getElementById("new-country"),
};

const games = [
  {
    title: "🧠 Memoria: bandera y país",
    description: "Encuentra las parejas correctas.",
    build: buildFlagMemory,
  },
  {
    title: "🧩 Puzzle del mapa",
    description: "Completa el mapa del país.",
    build: buildPuzzle,
  },
  {
    title: "🎯 Trivia rápida",
    description: "Responde preguntas exprés.",
    build: buildTrivia,
  },
  {
    title: "🎧 Juego de sonidos",
    description: "Elige el sonido típico.",
    build: buildSoundGame,
  },
  {
    title: "🧭 Ruta del avión",
    description: "Guía el avión a su destino.",
    build: buildRouteGame,
  },
  {
    title: "👕 Vestir personaje",
    description: "Elige el atuendo cultural.",
    build: buildDressGame,
  },
  {
    title: "🔎 Búsqueda visual",
    description: "Encuentra el monumento en la escena.",
    build: buildSeekGame,
  },
];

const chatResponses = {
  idioma: "En Venezuela hablamos español y hay palabras muy alegres.",
  comida: "Comemos arepas, cachapas y pabellón. ¡Son deliciosos!",
  bolivar: "Simón Bolívar fue un héroe que ayudó a liberar varios países.",
  nieve: "En los Andes hay montañas muy altas y hace frío, por eso hay nieve.",
  default:
    "¡Qué buena pregunta! Venezuela tiene naturaleza, música y aventuras increíbles.",
};

function init() {
  loadCountryOptions();
  updateCountry(appState.currentCountry);
  renderGame();
  renderPassport();
  pushChatMessage(
    "Hola explorador. Estoy listo para viajar contigo. ¿Qué quieres descubrir?",
    "bot"
  );
  bindEvents();
}

function bindEvents() {
  elements.startTrip.addEventListener("click", () => {
    startTrip(elements.countrySelect.value || appState.currentCountry);
  });
  elements.randomTrip.addEventListener("click", () => {
    const keys = Object.keys(countries);
    const random = keys[Math.floor(Math.random() * keys.length)];
    startTrip(random);
  });
  elements.nextGame.addEventListener("click", () => {
    appState.lastGameIndex = (appState.lastGameIndex + 1) % games.length;
    renderGame();
  });
  elements.newCountry.addEventListener("click", () => {
    const keys = Object.keys(countries);
    const next = keys[(keys.indexOf(appState.currentCountry) + 1) % keys.length];
    startTrip(next);
  });
  elements.chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const question = elements.chatInput.value.trim();
    if (!question) return;
    pushChatMessage(question, "user");
    elements.chatInput.value = "";
    respondToChat(question);
  });
}

function loadCountryOptions() {
  elements.countrySelect.innerHTML = Object.entries(countries)
    .map(
      ([key, value]) =>
        `<option value="${key}">${value.flag} ${value.name}</option>`
    )
    .join("");
}

function startTrip(countryKey) {
  animatePlane();
  updateCountry(countryKey);
  addPoints(20);
  addAchievement("Primer vuelo", "¡Tu primer viaje aéreo!");
}

function animatePlane() {
  elements.plane.style.transform = "translate(220px, 120px)";
  setTimeout(() => {
    elements.plane.style.transform = "translate(40px, 10px)";
  }, 1500);
}

function updateCountry(countryKey) {
  const country = countries[countryKey];
  appState.currentCountry = countryKey;
  elements.countryTitle.textContent = `${country.flag} ${country.name}`;
  elements.countryHighlight.textContent = country.name;
  elements.countryInfo.innerHTML = `
    <div><strong>Capital:</strong> ${country.capital}</div>
    <div><strong>Región:</strong> ${country.region}</div>
    <div><strong>Idiomas:</strong> ${country.languages.join(", ")}</div>
  `;
  elements.countryBadges.innerHTML = [
    `⭐ Música: ${country.music.join(" / ")}`,
    `🍲 Comida: ${country.food.join(" / ")}`,
    `🦜 Animales: ${country.animals.join(" / ")}`,
  ]
    .map((item) => `<span class="badge">${item}</span>`)
    .join("");
  elements.exploreGrid.innerHTML = country.highlights
    .map(
      (spot) => `
      <article class="explore-card">
        <h4>${spot.title}</h4>
        <p>${spot.detail}</p>
      </article>`
    )
    .join("");

  if (!appState.visited.includes(countryKey)) {
    appState.visited.push(countryKey);
    renderPassport();
  }
}

function renderGame() {
  const game = games[appState.lastGameIndex];
  elements.gameStage.innerHTML = `
    <h3>${game.title}</h3>
    <p>${game.description}</p>
  `;
  game.build(countries[appState.currentCountry]);
}

function buildFlagMemory(country) {
  const cards = [
    `${country.flag}`,
    `${country.name}`,
    "🇧🇷",
    "Brasil",
    "🇨🇴",
    "Colombia",
  ];
  const shuffled = cards.sort(() => Math.random() - 0.5);
  const grid = document.createElement("div");
  grid.className = "game-card-grid";
  let first = null;
  shuffled.forEach((card) => {
    const cardEl = document.createElement("button");
    cardEl.className = "memory-card";
    cardEl.textContent = "?";
    cardEl.addEventListener("click", () => {
      if (cardEl.classList.contains("active")) return;
      cardEl.classList.add("active");
      cardEl.textContent = card;
      if (!first) {
        first = cardEl;
      } else {
        const match =
          (first.textContent === country.flag && card === country.name) ||
          (first.textContent === country.name && card === country.flag);
        if (match) {
          addPoints(10);
          addAchievement("Memoria brillante", "¡Encontraste una pareja!");
        } else {
          setTimeout(() => {
            first.classList.remove("active");
            cardEl.classList.remove("active");
            first.textContent = "?";
            cardEl.textContent = "?";
          }, 600);
        }
        first = null;
      }
    });
    grid.appendChild(cardEl);
  });
  elements.gameStage.appendChild(grid);
}

function buildPuzzle(country) {
  const puzzle = document.createElement("div");
  puzzle.className = "progress-list";
  country.puzzles.forEach((piece) => {
    const item = document.createElement("div");
    item.className = "progress-item";
    item.innerHTML = `<span>🧩 ${piece}</span><button class="secondary">Colocar</button>`;
    item.querySelector("button").addEventListener("click", () => {
      item.innerHTML = `<span>✅ ${piece} listo</span><span>+5 pts</span>`;
      addPoints(5);
    });
    puzzle.appendChild(item);
  });
  elements.gameStage.appendChild(puzzle);
}

function buildTrivia(country) {
  const list = document.createElement("div");
  list.className = "progress-list";
  country.trivia.forEach((item) => {
    const row = document.createElement("div");
    row.className = "progress-item";
    row.innerHTML = `
      <span>${item.question}</span>
      <button class="primary">Responder</button>
    `;
    row.querySelector("button").addEventListener("click", () => {
      row.innerHTML = `<span>${item.answer}</span><span>⭐ +8 pts</span>`;
      addPoints(8);
    });
    list.appendChild(row);
  });
  elements.gameStage.appendChild(list);
}

function buildSoundGame(country) {
  const list = document.createElement("div");
  list.className = "progress-list";
  const options = ["Joropo", "Rock", "Pop"];
  options.forEach((option) => {
    const row = document.createElement("div");
    row.className = "progress-item";
    row.innerHTML = `
      <span>🎵 ${option}</span>
      <button class="secondary">Escuchar</button>
    `;
    row.querySelector("button").addEventListener("click", () => {
      const correct = country.music.includes(option);
      row.innerHTML = correct
        ? `<span>✅ ${option} es típico</span><span>+6 pts</span>`
        : `<span>❌ ${option} no es típico</span>`;
      if (correct) addPoints(6);
    });
    list.appendChild(row);
  });
  elements.gameStage.appendChild(list);
}

function buildRouteGame(country) {
  const container = document.createElement("div");
  container.className = "progress-list";
  const route = document.createElement("div");
  route.className = "progress-item";
  route.innerHTML = `
    <span>✈️ Ruta segura hacia ${country.capital}</span>
    <button class="primary">Guiar avión</button>
  `;
  route.querySelector("button").addEventListener("click", () => {
    route.innerHTML = `<span>✅ Aterrizaje perfecto</span><span>+12 pts</span>`;
    addPoints(12);
  });
  container.appendChild(route);
  elements.gameStage.appendChild(container);
}

function buildDressGame(country) {
  const outfits = ["Sombrero llanero", "Vestido andino", "Traje de playa"];
  const list = document.createElement("div");
  list.className = "progress-list";
  outfits.forEach((outfit, index) => {
    const row = document.createElement("div");
    row.className = "progress-item";
    row.innerHTML = `<span>👕 ${outfit}</span><button class="secondary">Probar</button>`;
    row.querySelector("button").addEventListener("click", () => {
      const correct = index === 0;
      row.innerHTML = correct
        ? `<span>✅ ${outfit} es típico</span><span>+7 pts</span>`
        : `<span>❌ Ese traje es de otra región</span>`;
      if (correct) addPoints(7);
    });
    list.appendChild(row);
  });
  elements.gameStage.appendChild(list);
}

function buildSeekGame(country) {
  const list = document.createElement("div");
  list.className = "progress-list";
  const items = ["Monumento a Simón Bolívar", "Salto Ángel", "Guacamaya"];
  items.forEach((item) => {
    const row = document.createElement("div");
    row.className = "progress-item";
    row.innerHTML = `
      <span>🔎 Encuentra: ${item}</span>
      <button class="primary">Encontrado</button>
    `;
    row.querySelector("button").addEventListener("click", () => {
      row.innerHTML = `<span>✅ ${item} localizado</span><span>+5 pts</span>`;
      addPoints(5);
    });
    list.appendChild(row);
  });
  elements.gameStage.appendChild(list);
}

function addPoints(amount) {
  appState.points += amount;
  if (appState.points >= appState.level * 50) {
    appState.level += 1;
  }
  updateHud();
}

function updateHud() {
  elements.points.textContent = appState.points;
  elements.level.textContent = appState.level;
  elements.passportCount.textContent = appState.visited.length;
}

function renderPassport() {
  elements.passportStamps.innerHTML = appState.visited
    .map((key) => {
      const country = countries[key];
      return `<div class="stamp">${country.flag} ${country.name}</div>`;
    })
    .join("");
  elements.passportAchievements.innerHTML = appState.achievements
    .map(
      (achievement) => `
      <div class="achievement">
        <span>${achievement.title}</span>
        <span>${achievement.detail}</span>
      </div>`
    )
    .join("");
  updateHud();
}

function addAchievement(title, detail) {
  const exists = appState.achievements.some(
    (achievement) => achievement.title === title
  );
  if (!exists) {
    appState.achievements.push({ title, detail });
    renderPassport();
  }
}

function pushChatMessage(message, type) {
  const bubble = document.createElement("div");
  bubble.className = `chat-bubble ${type}`;
  bubble.textContent = message;
  elements.chatWindow.appendChild(bubble);
  elements.chatWindow.scrollTop = elements.chatWindow.scrollHeight;
}

function respondToChat(question) {
  const lower = question.toLowerCase();
  let response = chatResponses.default;
  if (lower.includes("idioma")) response = chatResponses.idioma;
  if (lower.includes("comen") || lower.includes("comida"))
    response = chatResponses.comida;
  if (lower.includes("bolívar") || lower.includes("bolivar"))
    response = chatResponses.bolivar;
  if (lower.includes("nieve") || lower.includes("andes"))
    response = chatResponses.nieve;
  setTimeout(() => pushChatMessage(response, "bot"), 400);
}

init();
