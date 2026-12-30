
"use strict";

const database = [
  {
    name: "Catan",
    category: "Stratégie",
    players: "3-4 joueurs",
    duration: "60-90 min",
    age: "10+",
    icon: "🏝️",
    description: "Développez votre civilisation sur une île.",
    rules: "Collectez des ressources, construisez des routes et des colonies. Le premier joueur à atteindre 10 points de victoire gagne."
  },
  {
    name: "Dixit",
    category: "Ambiance",
    players: "3-8 joueurs",
    duration: "30 min",
    age: "8+",
    icon: "🎨",
    description: "Un jeu d'imagination et d'interprétation.",
    rules: "Le conteur donne un indice sur une carte. Les autres joueurs choisissent une carte qui pourrait correspondre. Il faut retrouver la bonne carte."
  },
  {
    name: "UNO",
    category: "Cartes",
    players: "2-10 joueurs",
    duration: "15-30 min",
    age: "7+",
    icon: "🃏",
    description: "Débarrassez-vous de vos cartes.",
    rules: "Jouez une carte de même couleur ou de même valeur que celle de la défausse. Utilisez les cartes spéciales pour changer le cours de la partie."
  },
  {
    name: "Échecs",
    category: "Réflexion",
    players: "2 joueurs",
    duration: "Variable",
    age: "6+",
    icon: "♟️",
    description: "Le grand classique de la stratégie.",
    rules: "Déplacez vos pièces selon leurs règles et tentez de mettre le roi adverse échec et mat."
  },
  {
    name: "Monopoly",
    category: "Stratégie",
    players: "2-6 joueurs",
    duration: "60-180 min",
    age: "8+",
    icon: "🏠",
    description: "Achetez et développez des propriétés.",
    rules: "Achetez des propriétés, construisez des maisons et hôtels, et gérez votre argent pour être le dernier joueur encore solvable."
  },
  {
    name: "Codenames",
    category: "Ambiance",
    players: "2-8+ joueurs",
    duration: "15 min",
    age: "10+",
    icon: "🕵️",
    description: "Faites deviner des mots à votre équipe.",
    rules: "Les maîtres-espions donnent des indices pour permettre à leurs équipes de retrouver leurs mots secrets."
  },
  {
    name: "Pandemic",
    category: "Coopératif",
    players: "2-4 joueurs",
    duration: "45 min",
    age: "8+",
    icon: "🌍",
    description: "Unissez vos forces pour sauver le monde.",
    rules: "Collaborez, voyagez entre les villes, traitez les maladies et découvrez les remèdes avant que la situation ne devienne incontrôlable."
  },
  {
    name: "Azul",
    category: "Stratégie",
    players: "2-4 joueurs",
    duration: "30-45 min",
    age: "8+",
    icon: "🟦",
    description: "Décorez un palais avec des tuiles.",
    rules: "Sélectionnez des tuiles colorées et placez-les sur votre plateau afin de marquer le plus de points."
  },
  {
    name: "Skyjo",
    category: "Cartes",
    players: "2-8 joueurs",
    duration: "30 min",
    age: "8+",
    icon: "🌌",
    description: "Obtenez le moins de points possible.",
    rules: "Révélez et échangez vos cartes afin de réduire le total de votre grille."
  },
  {
    name: "7 Wonders",
    category: "Stratégie",
    players: "3-7 joueurs",
    duration: "30 min",
    age: "10+",
    icon: "🏛️",
    description: "Développez une civilisation antique.",
    rules: "Choisissez des cartes pour construire votre civilisation, développer votre science et votre puissance militaire."
  }
];

const grid = document.getElementById("gameGrid");
const search = document.getElementById("searchInput");
const count = document.getElementById("gameCount");
const results = document.getElementById("resultsCount");
const modal = document.getElementById("gameModal");

let activeCategory = "Tous";

function renderGames() {
  const query = search.value.toLowerCase().trim();

  const filtered = database.filter(game => {
    const matchesCategory =
      activeCategory === "Tous" ||
      game.category === activeCategory;

    const matchesSearch =
      game.name.toLowerCase().includes(query) ||
      game.category.toLowerCase().includes(query) ||
      game.description.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  grid.replaceChildren();

  filtered.forEach(game => {
    const card = document.createElement("article");
    card.className = "game-card";

    const art = document.createElement("div");
    art.className = "game-art";
    art.textContent = game.icon;

    const body = document.createElement("div");
    body.className = "game-body";

    const title = document.createElement("h3");
    title.textContent = game.name;

    const description = document.createElement("p");
    description.textContent = game.description;

    const tags = document.createElement("div");
    tags.className = "game-tags";

    [game.category, game.players, game.duration, game.age]
      .forEach(value => {
        const tag = document.createElement("span");
        tag.textContent = value;
        tags.appendChild(tag);
      });

    const button = document.createElement("button");
    button.className = "details-button";
    button.textContent = "Consulter la fiche →";
    button.addEventListener("click", () => openGame(game));

    body.append(title, description, tags, button);
    card.append(art, body);
    grid.appendChild(card);
  });

  count.textContent = database.length;
  results.textContent = `${filtered.length} résultats`;
}

function openGame(game) {
  document.getElementById("modalTitle").textContent =
    game.icon + " " + game.name;

  document.getElementById("modalDescription").textContent =
    game.description;

  document.getElementById("modalInfo").textContent =
    `${game.category} • ${game.players} • ${game.duration} • ${game.age}`;

  document.getElementById("modalRules").textContent =
    game.rules;

  modal.style.display = "flex";
}

function closeGame() {
  modal.style.display = "none";
}

document.getElementById("closeModal")
  .addEventListener("click", closeGame);

modal.addEventListener("click", event => {
  if (event.target === modal) closeGame();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeGame();
});

search.addEventListener("input", renderGames);

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter")
      .forEach(item => item.classList.remove("active"));

    button.classList.add("active");
    activeCategory = button.dataset.category;

    renderGames();
  });
});

document.getElementById("themeButton")
  .addEventListener("click", () => {
    document.body.classList.toggle("light");
  });

renderGames();
