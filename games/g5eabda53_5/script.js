function init_g5eabda53_5(container) {
const size = 4;
const total = size * size;
let tiles = [];
let emptyIdx = total - 1;
let moves = 0;
let startTime = 0;
let timerId = null;
let solved = false;
let bestTime = null;
let bestMoves = null;

const container = document.querySelector('.ns-game');
const grid = container.querySelector('.ns-grid');
const movesEl = container.querySelector('.ns-moves');
const timeEl = container.querySelector('.ns-time');
const bestEl = container.querySelector('.ns-best');
const winOverlay = container.querySelector('.ns-win');
const winSub = container.querySelector('.ns-win-sub');
const restartBtn = container.querySelector('.ns-restart');
const winRestartBtn = container.querySelector('.ns-win-restart');

function isSolved() {
  for (let i = 0; i < total - 1; i++) {
    if (tiles[i] !== i) return false;
  }
  return tiles[total - 1] === -1;
}

function shuffle() {
  let attempts = 0;
  do {
    tiles = Array.from({ length: total }, (_, i) => i);
    tiles[total - 1] = -1;
    for (let i = total - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
    }
    emptyIdx = tiles.indexOf(-1);
    attempts++;
  } while (isSolved() && attempts < 100);
}

function render() {
  grid.innerHTML = '';
  grid.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
  grid.style.gridTemplateRows = `repeat(${size}, 1fr)`;
  for (let i = 0; i < total; i++) {
    const val = tiles[i];
    const el = document.createElement('div');
    el.className = 'ns-tile';
    if (val === -1) {
      el.classList.add('ns-empty');
      el.textContent = '';
    } else {
      el.textContent = val + 1;
      if (val === i) el.classList.add('ns-correct');
    }
    el.dataset.index = i;
    el.addEventListener('click', () => handleClick(i));
    grid.appendChild(el);
  }
}

function handleClick(idx) {
  if (solved || idx < 0 || idx >= total) return;
  const er = Math.floor(emptyIdx / size);
  const ec = emptyIdx % size;
  const r = Math.floor(idx / size);
  const c = idx % size;
  if (Math.abs(er - r) + Math.abs(ec - c) === 1) {
    const tmp = tiles[idx];
    tiles[idx] = tiles[emptyIdx];
    tiles[emptyIdx] = tmp;
    emptyIdx = idx;
    moves++;
    movesEl.textContent = moves;
    render();
    if (isSolved()) win();
  }
}

function startTimer() {
  stopTimer();
  startTime = Date.now();
  timerId = setInterval(() => {
    const sec = Math.floor((Date.now() - startTime) / 1000);
    timeEl.textContent = sec + 's';
  }, 200);
}

function stopTimer() {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
}

function win() {
  solved = true;
  stopTimer();
  const sec = Math.floor((Date.now() - startTime) / 1000);
  timeEl.textContent = sec + 's';
  winSub.textContent = `步数: ${moves} · 用时: ${sec}s`;
  if (bestTime === null || sec < bestTime) {
    bestTime = sec;
    bestMoves = moves;
  }
  bestEl.textContent = `${bestTime}s / ${bestMoves}步`;
  winOverlay.style.display = 'flex';
}

function reset() {
  solved = false;
  moves = 0;
  movesEl.textContent = '0';
  timeEl.textContent = '0s';
  winOverlay.style.display = 'none';
  shuffle();
  render();
  startTimer();
}

function bindKeys() {
  container.addEventListener('keydown', (e) => {
    if (solved) return;
    const key = e.key;
    let dr = 0, dc = 0;
    if (key === 'ArrowUp') dr = 1;
    else if (key === 'ArrowDown') dr = -1;
    else if (key === 'ArrowLeft') dc = 1;
    else if (key === 'ArrowRight') dc = -1;
    else return;
    e.preventDefault();
    const er = Math.floor(emptyIdx / size);
    const ec = emptyIdx % size;
    const tr = er + dr;
    const tc = ec + dc;
    if (tr < 0 || tr >= size || tc < 0 || tc >= size) return;
    const targetIdx = tr * size + tc;
    handleClick(targetIdx);
  });
}

if (restartBtn) restartBtn.addEventListener('click', reset);
if (winRestartBtn) winRestartBtn.addEventListener('click', reset);

container.setAttribute('tabindex', '0');
bindKeys();
reset();
}