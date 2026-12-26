function init_g75cd4aee(container) {
const size = 4;
const total = size * size;
let grid = [];
let selected = null;
let moves = 0;
let gameOver = false;
let startTime = 0;
let timerInterval = null;
let container = null;

function getContainer() {
  if (!container) container = document.querySelector('.ns-game');
  return container;
}

function shuffle() {
  grid = Array.from({ length: total }, (_, i) => i);
  for (let i = total - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [grid[i], grid[j]] = [grid[j], grid[i]];
  }
  if (isSolved()) shuffle();
}

function isSolved() {
  for (let i = 0; i < total; i++) {
    if (grid[i] !== i) return false;
  }
  return true;
}

function getColor(num) {
  const colors = ['#7c3aed', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];
  return colors[num % colors.length];
}

function render() {
  const root = getContainer();
  if (!root) return;
  const gridEl = root.querySelector('.ns-grid');
  if (!gridEl) return;
  gridEl.innerHTML = '';
  for (let i = 0; i < total; i++) {
    const cell = document.createElement('div');
    cell.className = 'ns-cell';
    cell.dataset.index = i;
    const val = grid[i];
    if (val === total - 1) {
      cell.classList.add('ns-empty');
      cell.textContent = '';
    } else {
      cell.textContent = val + 1;
      cell.style.background = getColor(val);
      if (selected === i) cell.classList.add('ns-selected');
      if (val === i) cell.classList.add('ns-correct');
    }
    cell.addEventListener('click', () => handleClick(i));
    gridEl.appendChild(cell);
  }
  const movesEl = root.querySelector('.ns-moves');
  if (movesEl) movesEl.textContent = moves;
  const timeEl = root.querySelector('.ns-time');
  if (timeEl) {
    const elapsed = startTime ? Math.floor((Date.now() - startTime) / 1000) : 0;
    timeEl.textContent = elapsed + 's';
  }
}

function handleClick(idx) {
  if (gameOver) return;
  if (idx < 0 || idx >= total) return;
  const val = grid[idx];
  if (val === total - 1) return;
  if (selected === null) {
    selected = idx;
    render();
    return;
  }
  if (selected === idx) {
    selected = null;
    render();
    return;
  }
  const val2 = grid[selected];
  if (val2 === total - 1) {
    selected = idx;
    render();
    return;
  }
  [grid[selected], grid[idx]] = [grid[idx], grid[selected]];
  moves++;
  selected = null;
  render();
  if (isSolved()) {
    gameOver = true;
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    const root = getContainer();
    if (!root) return;
    const msgEl = root.querySelector('.ns-msg');
    if (msgEl) {
      msgEl.textContent = '完成！用了 ' + moves + ' 步';
      msgEl.classList.remove('ns-lose');
      msgEl.classList.add('ns-win');
    }
    const gameEl = root.querySelector('.ns-game') || root;
    if (gameEl) gameEl.classList.add('ns-win-anim');
    setTimeout(() => {
      if (gameEl) gameEl.classList.remove('ns-win-anim');
    }, 1000);
  }
}

function initGame() {
  const root = getContainer();
  if (!root) return;
  shuffle();
  selected = null;
  moves = 0;
  gameOver = false;
  startTime = Date.now();
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  const msgEl = root.querySelector('.ns-msg');
  if (msgEl) {
    msgEl.textContent = '';
    msgEl.classList.remove('ns-win', 'ns-lose');
  }
  render();
  timerInterval = setInterval(() => {
    if (gameOver) return;
    const timeEl = root.querySelector('.ns-time');
    if (timeEl) {
      const elapsed = Math.floor((Date.now() - startTime) / 1000);
      timeEl.textContent = elapsed + 's';
    }
  }, 1000);
}

function bindEvents() {
  const root = getContainer();
  if (!root) return;
  const restartBtn = root.querySelector('.ns-restart');
  if (restartBtn) {
    restartBtn.addEventListener('click', initGame);
  }
}

function startGame() {
  bindEvents();
  initGame();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startGame, { once: true });
} else {
  startGame();
}
}