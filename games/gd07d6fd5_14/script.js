function init_gd07d6fd5_14(container) {
const container = document.querySelector('.ns-game');
const board = container.querySelector('.ns-board');
const movesDisplay = container.querySelector('.ns-moves');
const timeDisplay = container.querySelector('.ns-time');
const resetBtn = container.querySelector('.ns-reset');
const winOverlay = container.querySelector('.ns-win-overlay');
const winText = container.querySelector('.ns-win-text');
const winSub = container.querySelector('.ns-win-sub');
let tiles = [];
let emptyIndex = 15;
let moves = 0;
let time = 0;
let timer = null;
let gameWon = false;
let confettiInterval = null;
const size = 4;
const total = size * size;

function formatTime(sec) {
  const m = Math.floor(sec / 60).toString().padStart(2, '0');
  const s = (sec % 60).toString().padStart(2, '0');
  return m + ':' + s;
}

function updateStats() {
  movesDisplay.textContent = moves;
  timeDisplay.textContent = formatTime(time);
}

function startTimer() {
  if (timer) return;
  timer = setInterval(() => {
    if (!gameWon) {
      time++;
      updateStats();
    }
  }, 1000);
}

function stopTimer() {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
}

function createTiles() {
  tiles = [];
  for (let i = 1; i < total; i++) {
    tiles.push(i);
  }
  tiles.push(0);
  emptyIndex = total - 1;
}

function getNeighbors(idx) {
  const row = Math.floor(idx / size);
  const col = idx % size;
  const n = [];
  if (row > 0) n.push(idx - size);
  if (row < size - 1) n.push(idx + size);
  if (col > 0) n.push(idx - 1);
  if (col < size - 1) n.push(idx + 1);
  return n;
}

function swap(a, b) {
  const tmp = tiles[a];
  tiles[a] = tiles[b];
  tiles[b] = tmp;
}

function shuffle() {
  for (let i = 0; i < 200; i++) {
    const neighbors = getNeighbors(emptyIndex);
    const rand = neighbors[Math.floor(Math.random() * neighbors.length)];
    swap(emptyIndex, rand);
    emptyIndex = rand;
  }
}

function render() {
  board.innerHTML = '';
  tiles.forEach((val, idx) => {
    const tile = document.createElement('div');
    tile.className = 'ns-tile';
    if (val === 0) {
      tile.classList.add('ns-empty');
    } else {
      tile.textContent = val;
      if (val === idx + 1) {
        tile.classList.add('ns-correct');
      }
    }
    tile.dataset.index = idx;
    tile.addEventListener('click', onTileClick);
    board.appendChild(tile);
  });
}

function onTileClick(e) {
  if (gameWon) return;
  const tile = e.currentTarget;
  const idx = parseInt(tile.dataset.index);
  const row = Math.floor(idx / size);
  const col = idx % size;
  const emptyRow = Math.floor(emptyIndex / size);
  const emptyCol = emptyIndex % size;
  if ((row === emptyRow && Math.abs(col - emptyCol) === 1) ||
      (col === emptyCol && Math.abs(row - emptyRow) === 1)) {
    swap(idx, emptyIndex);
    emptyIndex = idx;
    moves++;
    updateStats();
    render();
    checkWin();
  }
}

function checkWin() {
  for (let i = 0; i < total - 1; i++) {
    if (tiles[i] !== i + 1) return;
  }
  gameWon = true;
  stopTimer();
  winText.textContent = '恭喜完成！';
  winSub.textContent = `步数 ${moves} · 时间 ${formatTime(time)}`;
  winOverlay.classList.add('ns-show');
  createConfetti();
}

function createConfetti() {
  const colors = ['#7c3aed', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];
  confettiInterval = setInterval(() => {
    for (let i = 0; i < 5; i++) {
      const c = document.createElement('div');
      c.className = 'ns-confetti';
      c.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      c.style.left = Math.random() * 100 + '%';
      c.style.top = '-10px';
      c.style.width = (6 + Math.random() * 8) + 'px';
      c.style.height = c.style.width;
      c.style.opacity = 0.8;
      c.style.transform = `rotate(${Math.random() * 360}deg)`;
      c.style.transition = 'top 2s linear, opacity 2s ease-out';
      container.appendChild(c);
      setTimeout(() => {
        c.style.top = '100%';
        c.style.opacity = 0;
      }, 10);
      setTimeout(() => {
        c.remove();
      }, 2000);
    }
  }, 300);
}

function resetGame() {
  stopTimer();
  if (confettiInterval) {
    clearInterval(confettiInterval);
    confettiInterval = null;
  }
  container.querySelectorAll('.ns-confetti').forEach(el => el.remove());
  gameWon = false;
  moves = 0;
  time = 0;
  updateStats();
  winOverlay.classList.remove('ns-show');
  createTiles();
  shuffle();
  render();
  startTimer();
}

resetBtn.addEventListener('click', resetGame);
resetGame();
}