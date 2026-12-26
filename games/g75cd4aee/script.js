function init_g75cd4aee(container) {
const size = 4; const total = size * size; let grid = []; let selected = null; let moves = 0; let gameOver = false; let startTime = 0; let timerInterval = null;

function shuffle() {
  grid = Array.from({length: total}, (_, i) => i);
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
  if (!container) return;
  const gridEl = container.querySelector('.ns-grid');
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
  const movesEl = container.querySelector('.ns-moves');
  if (movesEl) movesEl.textContent = moves;
  const timeEl = container.querySelector('.ns-time');
  if (timeEl) {
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    timeEl.textContent = elapsed + 's';
  }
}

function handleClick(idx) {
  if (gameOver) return;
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
    clearInterval(timerInterval);
    const msgEl = container.querySelector('.ns-msg');
    if (msgEl) {
      msgEl.textContent = '完成！用了 ' + moves + ' 步';
      msgEl.classList.add('ns-win');
    }
    const gameEl = container.querySelector('.ns-game');
    if (gameEl) gameEl.classList.add('ns-win-anim');
    setTimeout(() => { if (gameEl) gameEl.classList.remove('ns-win-anim'); }, 1000);
  }
}

function initGame() {
  shuffle();
  selected = null;
  moves = 0;
  gameOver = false;
  startTime = Date.now();
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    if (!gameOver) {
      const timeEl = container.querySelector('.ns-time');
      if (timeEl) {
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        timeEl.textContent = elapsed + 's';
      }
    }
  }, 1000);
  render();
  const msgEl = container.querySelector('.ns-msg');
  if (msgEl) {
    msgEl.textContent = '点击两个数字交换位置，按顺序排好';
    msgEl.classList.remove('ns-win', 'ns-lose');
  }
}

function buildUI() {
  if (!container) return;
  container.innerHTML = '';
  const gameEl = document.createElement('div');
  gameEl.className = 'ns-game';
  gameEl.innerHTML = '<div class="ns-header"><div class="ns-stats"><span>步数</span><span class="ns-moves">0</span><span>时间</span><span class="ns-time">0s</span></div><button class="ns-btn ns-restart">重新开始</button></div><div class="ns-grid"></div><div class="ns-msg">点击两个数字交换位置，按顺序排好</div>';
  container.appendChild(gameEl);
  const restartBtn = gameEl.querySelector('.ns-restart');
  if (restartBtn) restartBtn.addEventListener('click', initGame);
  initGame();
}

buildUI();

container.addEventListener('keydown', (e) => {
  if (e.key === 'r' || e.key === 'R') {
    initGame();
  }
});
container.tabIndex = 0;
}