const modes = [
  { id: 'adventure', label: 'ADVENTURE', coins: 320 },
  { id: 'battle', label: 'BATTLE ROYALE', coins: 420 },
  { id: 'coop', label: 'CO-OP QUEST', coins: 360 },
  { id: 'speed', label: 'SPEED RUN', coins: 260 },
];

const diffs = [
  { id: 'easy', label: 'EASY', mult: 1 },
  { id: 'normal', label: 'NORMAL', mult: 1.25 },
  { id: 'hard', label: 'HARD', mult: 1.6 },
  { id: 'legend', label: 'LEGENDARY', mult: 2.2 },
];

const themeToggle = document.getElementById('theme-toggle');
const heroEyebrow = document.getElementById('hero-eyebrow');
const heroTitle = document.getElementById('hero-title');
const heroText = document.getElementById('hero-text');
const worldLabel = document.getElementById('world-label');
const coinLabel = document.getElementById('coin-label');
const timeLabel = document.getElementById('time-label');
const playerNameInput = document.getElementById('player-name');
const gameModeSelect = document.getElementById('game-mode');
const difficultySelect = document.getElementById('difficulty');
const partySizeInput = document.getElementById('party-size');
const partyValue = document.getElementById('party-value');
const summaryPlayer = document.getElementById('summary-player');
const summaryMode = document.getElementById('summary-mode');
const summaryDiff = document.getElementById('summary-diff');
const summaryParty = document.getElementById('summary-party');
const summaryLives = document.getElementById('summary-lives');
const totalCost = document.getElementById('total-cost');
const bookBtn = document.getElementById('book-btn');

function updateUI() {
  const theme = document.documentElement.getAttribute('data-theme') || 'a';
  const mode = modes.find((item) => item.id === gameModeSelect.value) || modes[0];
  const diff = diffs.find((item) => item.id === difficultySelect.value) || diffs[1];
  const players = Number(partySizeInput.value);
  const total = Math.round((mode.coins + players * 90) * diff.mult);

  if (theme === 'a') {
    heroEyebrow.textContent = '';
    heroTitle.textContent = 'MOONLIT OVERWORLD, PIXEL BY PIXEL';
    heroText.textContent = 'The same overworld after dark — lanterns on, stars out, and the pipe still waiting. Book a night run and chase coins under the moon.';
    worldLabel.textContent = 'WORLD N-1';
    timeLabel.textContent = 'NIGHT';
  } else {
    heroEyebrow.textContent = '> INSERT COIN TO CONTINUE';
    heroTitle.textContent = 'RETRO ARENA, BUILT ONE PIXEL AT A TIME';
    heroText.textContent = 'Book a station, pick your run, and drop into hand-crafted 8-bit worlds. Local co-op, global ladders, and loot that actually matters.';
    worldLabel.textContent = 'WORLD 1-1';
    timeLabel.textContent = 'TIME 400';
  }

  coinLabel.textContent = `COINS × ${String(total).padStart(3, '0')}`;
  partyValue.textContent = `${'█'.repeat(players)}${'░'.repeat(8 - players)} ${players}P`;
  summaryPlayer.textContent = (playerNameInput.value || 'GUEST').toUpperCase();
  summaryMode.textContent = mode.label;
  summaryDiff.textContent = diff.label;
  summaryParty.textContent = `${players}P`;
  summaryLives.textContent = diff.id === 'legend' ? '♥' : '♥♥♥';
  totalCost.textContent = `${total} ¢`;
}

[playerNameInput, gameModeSelect, difficultySelect, partySizeInput].forEach((element) => {
  element.addEventListener('input', updateUI);
  element.addEventListener('change', updateUI);
});

bookBtn.addEventListener('click', () => {
  bookBtn.textContent = '✓ SAVED! LEVEL UP';
  setTimeout(() => {
    bookBtn.textContent = '▶ CONFIRM BOOKING';
  }, 2200);
});

updateUI();
