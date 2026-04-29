const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");
const tabOpeners = document.querySelectorAll("[data-open-tab]");

function openTab(tabName) {
  tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.tab === tabName));
  panels.forEach((panel) => panel.classList.toggle("active", panel.dataset.panel === tabName));
  window.location.hash = tabName;
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => openTab(tab.dataset.tab));
});

tabOpeners.forEach((button) => {
  button.addEventListener("click", () => openTab(button.dataset.openTab));
});

const cardValues = ["A", "B", "Smile", "Dream", "Hope", "Care"];
const board = document.querySelector("#gameBoard");
const movesEl = document.querySelector("#moves");
const matchesEl = document.querySelector("#matches");
const messageEl = document.querySelector("#gameMessage");
const restartBtn = document.querySelector("#restartGame");
let flipped = [];
let lockBoard = false;
let moves = 0;
let matches = 0;

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function renderGame() {
  board.innerHTML = "";
  flipped = [];
  lockBoard = false;
  moves = 0;
  matches = 0;
  movesEl.textContent = moves;
  matchesEl.textContent = matches;
  messageEl.textContent = "Tap two cards. Match all pairs to unlock a secret message.";

  shuffle([...cardValues, ...cardValues]).forEach((value, index) => {
    const card = document.createElement("button");
    card.className = "memory-card";
    card.type = "button";
    card.dataset.value = value;
    card.dataset.index = index;
    card.setAttribute("aria-label", "Hidden memory card");
    card.textContent = value;
    card.addEventListener("click", () => flipCard(card));
    board.appendChild(card);
  });
}

function flipCard(card) {
  if (lockBoard || card.classList.contains("flipped") || card.classList.contains("matched")) {
    return;
  }

  card.classList.add("flipped");
  flipped.push(card);

  if (flipped.length !== 2) {
    return;
  }

  moves += 1;
  movesEl.textContent = moves;
  lockBoard = true;

  const [first, second] = flipped;
  if (first.dataset.value === second.dataset.value) {
    first.classList.add("matched");
    second.classList.add("matched");
    matches += 1;
    matchesEl.textContent = matches;
    flipped = [];
    lockBoard = false;

    if (matches === cardValues.length) {
      messageEl.textContent = "You found every memory. Secret: Biswajit hopes Asima remembers this smile.";
      launchConfetti();
    }
    return;
  }

  setTimeout(() => {
    first.classList.remove("flipped");
    second.classList.remove("flipped");
    flipped = [];
    lockBoard = false;
  }, 780);
}

function launchConfetti() {
  for (let i = 0; i < 34; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = ["#d64b72", "#ff7657", "#0ea98f", "#4967d8", "#d9a441"][i % 5];
    piece.style.animationDelay = `${Math.random() * 0.4}s`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 1800);
  }
}

document.querySelector("#revealBtn").addEventListener("click", () => {
  document.querySelector("#hiddenMessage").classList.add("show");
});

restartBtn.addEventListener("click", renderGame);

if (window.location.hash) {
  const hashTab = window.location.hash.replace("#", "");
  if ([...tabs].some((tab) => tab.dataset.tab === hashTab)) {
    openTab(hashTab);
  }
}

renderGame();
