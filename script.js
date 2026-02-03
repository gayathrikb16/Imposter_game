// ==========================
// Game State
// ==========================
let players = [];
let currentPlayerIndex = 0;
let revealed = false;

// ==========================
// Input Elements
// ==========================
const playerInput = document.getElementById("players");
const imposterInput = document.getElementById("imposters");
const startBtn = document.getElementById("startGame");

// ==========================
// Dynamic Imposter Limit Logic
// ==========================
function updateImposterLimit() {
  const playerCount = parseInt(playerInput.value) || 0;
  const maxImposters = Math.floor(playerCount / 2);

  // Set max attribute dynamically
  imposterInput.max = maxImposters;

  // Auto-correct if user exceeds max
  if (parseInt(imposterInput.value) > maxImposters) {
    imposterInput.value = maxImposters;
  }

  // Disable start button if invalid
  startBtn.disabled =
    playerCount < 3 || imposterInput.value < 1 || imposterInput.value > maxImposters;
}

// Listen for changes
playerInput.addEventListener("input", updateImposterLimit);
imposterInput.addEventListener("input", updateImposterLimit);

// Run once on load
updateImposterLimit();

// ==========================
// Start button
// ==========================
startBtn.addEventListener("click", startGame);

// ==========================
// Utility: Shuffle Array
// ==========================
function shuffleArray(arr) {
  let copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// ==========================
// Start Game
// ==========================
function startGame() {
  const playerCount = parseInt(playerInput.value);
  const imposterCount = parseInt(imposterInput.value);
  const imposterGetsWord = document.getElementById("imposterWord").checked;

  // Backup validation (safety net)
  if (imposterCount > Math.floor(playerCount / 2)) {
    alert("Imposters cannot be more than half of the total players!");
    return;
  }

  // Pick a random word pool
  const roundPool = WORDS[Math.floor(Math.random() * WORDS.length)];

  // Shuffle pool so any word can be main
  const shuffledPool = shuffleArray(roundPool.pool);

  const mainWord = shuffledPool[0];
  const relatedWords = shuffledPool.slice(1);

  // Pick imposters
  const imposterIndexes = new Set();
  while (imposterIndexes.size < imposterCount) {
    imposterIndexes.add(Math.floor(Math.random() * playerCount));
  }

  // Imposter word logic
  let imposterWord = "You are the Imposter";
  if (imposterGetsWord && relatedWords.length > 0) {
    imposterWord =
      relatedWords[Math.floor(Math.random() * relatedWords.length)];
  }

  // Assign words to players
  players = [];
  for (let i = 0; i < playerCount; i++) {
    players.push({
      id: i + 1,
      word: imposterIndexes.has(i) ? imposterWord : mainWord
    });
  }

  currentPlayerIndex = 0;
  revealed = false;

  document.querySelector(".setup").classList.add("hidden");
  document.querySelector(".game").classList.remove("hidden");

  updateGameUI();
}

// ==========================
// Game UI Logic
// ==========================
const card = document.getElementById("card");
const playerLabel = document.getElementById("playerLabel");
const nextBtn = document.getElementById("nextBtn");

card.addEventListener("click", toggleReveal);
nextBtn.addEventListener("click", toggleReveal);

function updateGameUI() {
  playerLabel.textContent = `Player ${players[currentPlayerIndex].id}`;
  card.textContent = "Tap to Reveal";
  nextBtn.textContent = "Reveal";
  revealed = false;
}

function toggleReveal() {
  if (!revealed) {
    card.textContent = players[currentPlayerIndex].word;
    nextBtn.textContent = "Hide & Pass";
    revealed = true;
  } else {
    currentPlayerIndex++;

    if (currentPlayerIndex >= players.length) {
      endRound();
    } else {
      updateGameUI();
    }
  }
}

// ==========================
// End Round
// ==========================
function endRound() {
  document.querySelector(".game").innerHTML = `
    <h2>All players have seen their words</h2>
    <p>Start discussion and find the imposter 👀</p>
    <button onclick="location.reload()">Next Round</button>
  `;
}
