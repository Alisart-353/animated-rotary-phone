const state = {
  selectedCountry: null,
  points: 0,
  visited: [],
  achievements: [],
  gamesCompleted: {},
  progressByCountry: {},
};

const countries = {
  venezuela: {
    name: "Venezuela",
    tagline: "¡Ríos, montañas y el salto de agua más alto del mundo!",
    highlights: [
      { icon: "🏛️", text: "Monumento a Simón Bolívar" },
      { icon: "🌿", text: "Salto Ángel" },
      { icon: "🏔️", text: "Andes con nieve" },
      { icon: "🏜️", text: "Desierto de Los Médanos" },
    ],
    games: [
      {
        id: "memory-flag",
        title: "Memoria: Banderas",
        description: "Empareja la bandera con el país.",
        reward: 20,
      },
      {
        id: "memory-capital",
        title: "Memoria: País y capital",
        description: "Encuentra la capital correcta (Caracas).",
        reward: 20,
      },
      {
        id: "maze",
        title: "Laberinto del Salto Ángel",
        description: "Guía al avión por el río y llega al salto.",
        reward: 30,
      },
      {
        id: "find-it",
        title: "¿Dónde está?",
        description: "Encuentra el monumento a Bolívar en la plaza.",
        reward: 15,
      },
      {
        id: "puzzle-map",
        title: "Puzzle del mapa",
        description: "Arma el mapa de Venezuela arrastrando piezas.",
        reward: 25,
      },
      {
        id: "capital-pin",
        title: "Ubica la capital",
        description: "Arrastra el pin hasta Caracas.",
        reward: 20,
      },
      {
        id: "trivia",
        title: "Trivia rápida",
        description: "¿Qué se come en Venezuela?",
        reward: 15,
      },
      {
        id: "sounds",
        title: "Juego de sonidos",
        description: "Identifica el joropo venezolano.",
        reward: 15,
      },
      {
        id: "dress-up",
        title: "Vestir personaje típico",
        description: "Elige el traje llanero.",
        reward: 20,
      },
      {
        id: "flight-route",
        title: "Ruta del avión",
        description: "Lleva el avión por los Andes hasta el Caribe.",
        reward: 25,
      },
    ],
    agentScript: [
      "Hola explorador, ¡bienvenido a Venezuela!",
      "Aquí hablamos español y bailamos joropo 🎶.",
      "¿Sabías que el Salto Ángel es la cascada más alta del mundo?",
    ],
    passportStamp: "Sello del Caribe",
    music: "🎵 Música alegre caribeña",
  },
};

const elements = {
  startTripBtn: document.getElementById("startTripBtn"),
  randomCountryBtn: document.getElementById("randomCountryBtn"),
  openPassportBtn: document.getElementById("openPassportBtn"),
  exploreBtn: document.getElementById("exploreBtn"),
  playGamesBtn: document.getElementById("playGamesBtn"),
  nextCountryBtn: document.getElementById("nextCountryBtn"),
  countryName: document.getElementById("countryName"),
  countryTagline: document.getElementById("countryTagline"),
  countryHighlights: document.getElementById("countryHighlights"),
  gamesContainer: document.getElementById("gamesContainer"),
  points: document.getElementById("points"),
  agentMessages: document.getElementById("agentMessages"),
  agentInput: document.getElementById("agentInput"),
  agentSendBtn: document.getElementById("agentSendBtn"),
  passportContent: document.getElementById("passportContent"),
  achievements: document.getElementById("achievements"),
  modal: document.getElementById("modal"),
  modalTitle: document.getElementById("modalTitle"),
  modalBody: document.getElementById("modalBody"),
  modalClose: document.getElementById("modalClose"),
  map: document.getElementById("map"),
  plane: document.getElementById("plane"),
};

function init() {
  attachMapListeners();
  hydrateProgress();
  renderAchievements();
  renderPassport();
  elements.startTripBtn.addEventListener("click", () => startTrip("venezuela"));
  elements.randomCountryBtn.addEventListener("click", () => startTrip("venezuela"));
  elements.openPassportBtn.addEventListener("click", togglePassport);
  elements.exploreBtn.addEventListener("click", exploreCountry);
  elements.playGamesBtn.addEventListener("click", renderGames);
  elements.nextCountryBtn.addEventListener("click", () => startTrip("venezuela"));
  elements.agentSendBtn.addEventListener("click", handleAgentSend);
  elements.modalClose.addEventListener("click", closeModal);
  elements.agentInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
      handleAgentSend();
    }
  });

  updateAgentMessages();
}

function attachMapListeners() {
  elements.map.querySelectorAll(".map-pin").forEach((pin) => {
    pin.addEventListener("click", () => {
      if (pin.classList.contains("locked")) {
        showModal("País bloqueado", "¡Completa más viajes para desbloquear este destino!");
        return;
      }
      startTrip(pin.dataset.country);
    });
  });
}

function startTrip(countryKey) {
  const country = countries[countryKey];
  if (!country) return;

  state.selectedCountry = countryKey;
  elements.countryName.textContent = country.name;
  elements.countryTagline.textContent = country.tagline;
  elements.exploreBtn.disabled = false;
  elements.playGamesBtn.disabled = false;
  elements.nextCountryBtn.disabled = false;
  renderHighlights(country);
  animatePlane();
  updateAgentMessages();
  showModal("¡Aterrizaje exitoso!", `Llegaste a ${country.name}. ${country.music}`);
}

function renderHighlights(country) {
  elements.countryHighlights.innerHTML = "";
  country.highlights.forEach((highlight) => {
    const card = document.createElement("div");
    card.className = "highlight-card";
    card.innerHTML = `<span class="highlight-icon">${highlight.icon}</span><div>${highlight.text}</div>`;
    elements.countryHighlights.appendChild(card);
  });
}

function exploreCountry() {
  const country = countries[state.selectedCountry];
  if (!country) return;

  addPoints(15);
  markVisited(country.name);
  showModal(
    "Exploración completada",
    `Descubriste nuevos lugares en ${country.name}. Ganaste 15 puntos.`
  );
}

function renderGames() {
  const country = countries[state.selectedCountry];
  if (!country) return;

  elements.gamesContainer.innerHTML = "";
  country.games.forEach((game) => {
    const card = document.createElement("div");
    card.className = "game-card";
    const completed = state.gamesCompleted[game.id];
    card.innerHTML = `
      <h4>${game.title}</h4>
      <div class="game-meta">${game.description}</div>
      <button class="primary" ${completed ? "disabled" : ""}>
        ${completed ? "✅ Completado" : `Jugar (+${game.reward})`}
      </button>
    `;
    card.querySelector("button").addEventListener("click", () => completeGame(game));
    elements.gamesContainer.appendChild(card);
  });
}

function completeGame(game) {
  if (state.gamesCompleted[game.id]) return;
  state.gamesCompleted[game.id] = true;
  addPoints(game.reward);
  updateAchievements(game);
  renderGames();
  showModal("¡Juego completado!", `Ganaste ${game.reward} puntos.`);
}

function addPoints(points) {
  state.points += points;
  elements.points.textContent = state.points;
  persistProgress();
}

function markVisited(countryName) {
  if (!state.visited.includes(countryName)) {
    state.visited.push(countryName);
    state.progressByCountry[countryName] = {
      games: Object.keys(state.gamesCompleted).length,
      points: state.points,
    };
    renderPassport();
  }
}

function updateAchievements(game) {
  if (!state.achievements.includes("primer-juego")) {
    state.achievements.push("primer-juego");
  }
  if (Object.keys(state.gamesCompleted).length >= 5 && !state.achievements.includes("super-jugador")) {
    state.achievements.push("super-jugador");
  }
  if (game.id === "puzzle-map" && !state.achievements.includes("explorador")) {
    state.achievements.push("explorador");
  }
  renderAchievements();
  persistProgress();
}

function renderAchievements() {
  const achievements = [
    {
      id: "primer-juego",
      title: "Primer juego",
      description: "¡Completaste tu primer juego!",
    },
    {
      id: "super-jugador",
      title: "Súper jugador",
      description: "Completa 5 juegos del país.",
    },
    {
      id: "explorador",
      title: "Explorador",
      description: "Armaste el puzzle del mapa.",
    },
  ];

  elements.achievements.innerHTML = "";
  achievements.forEach((achievement) => {
    const achieved = state.achievements.includes(achievement.id);
    const card = document.createElement("div");
    card.className = `achievement ${achieved ? "badge" : ""}`;
    card.innerHTML = `
      <div>
        <strong>${achievement.title}</strong>
        <p>${achievement.description}</p>
      </div>
      <span>${achieved ? "🏅" : "🔒"}</span>
    `;
    elements.achievements.appendChild(card);
  });
}

function renderPassport() {
  elements.passportContent.innerHTML = "";
  if (state.visited.length === 0) {
    elements.passportContent.innerHTML = "<p>Tu pasaporte está listo para sellos.</p>";
    return;
  }
  state.visited.forEach((countryName) => {
    const stamp = document.createElement("div");
    stamp.className = "passport-stamp";
    stamp.innerHTML = `<span>${countryName}</span><em>${countries.venezuela.passportStamp}</em>`;
    elements.passportContent.appendChild(stamp);
  });
}

function togglePassport() {
  const panel = document.getElementById("passportPanel");
  panel.scrollIntoView({ behavior: "smooth" });
}

function updateAgentMessages() {
  const country = countries[state.selectedCountry] || countries.venezuela;
  elements.agentMessages.innerHTML = "";
  country.agentScript.forEach((line) => {
    appendMessage(line, "agent");
  });
}

function handleAgentSend() {
  const question = elements.agentInput.value.trim();
  if (!question) return;
  appendMessage(question, "user");
  elements.agentInput.value = "";
  respondAsAgent(question);
}

function respondAsAgent(question) {
  const responseMap = [
    {
      match: ["idioma", "hablan"],
      response: "Aquí hablamos español, pero también hay lenguas indígenas como el wayúu.",
    },
    {
      match: ["comen", "comida"],
      response: "Las arepas, las empanadas y el pabellón criollo son deliciosos.",
    },
    {
      match: ["Simón", "Bolívar"],
      response: "Simón Bolívar fue un héroe que ayudó a liberar varios países de América.",
    },
    {
      match: ["nieve", "Andes"],
      response: "En los Andes hace mucho frío porque están muy altos, ¡cerca del cielo!",
    },
  ];

  const answer = responseMap.find((item) =>
    item.match.some((keyword) => question.toLowerCase().includes(keyword.toLowerCase()))
  );

  if (answer) {
    appendMessage(answer.response, "agent");
    return;
  }

  appendMessage(
    "¡Qué buena pregunta! Estoy aprendiendo más datos para contarte pronto.",
    "agent"
  );
}

function appendMessage(text, type) {
  const message = document.createElement("div");
  message.className = `message ${type}`;
  message.textContent = text;
  elements.agentMessages.appendChild(message);
  elements.agentMessages.scrollTop = elements.agentMessages.scrollHeight;
}

function showModal(title, body) {
  elements.modalTitle.textContent = title;
  elements.modalBody.textContent = body;
  elements.modal.classList.remove("hidden");
}

function closeModal() {
  elements.modal.classList.add("hidden");
}

function animatePlane() {
  const positions = [
    { x: -80, y: 30 },
    { x: 40, y: 20 },
    { x: 120, y: -10 },
  ];
  const target = positions[Math.floor(Math.random() * positions.length)];
  elements.plane.style.transform = `translate(${target.x}px, ${target.y}px)`;
}

function persistProgress() {
  const data = {
    points: state.points,
    visited: state.visited,
    achievements: state.achievements,
    gamesCompleted: state.gamesCompleted,
  };
  localStorage.setItem("mapamundi-progress", JSON.stringify(data));
}

function hydrateProgress() {
  const data = JSON.parse(localStorage.getItem("mapamundi-progress"));
  if (!data) return;
  state.points = data.points || 0;
  state.visited = data.visited || [];
  state.achievements = data.achievements || [];
  state.gamesCompleted = data.gamesCompleted || {};
  elements.points.textContent = state.points;
}

init();
