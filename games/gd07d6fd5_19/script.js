function init_gd07d6fd5_19(container) {
const size = 3;
const total = size * size;
let board = [];
let emptyIdx = total - 1;
let moves = 0;
let startTime = 0;
let timerId = null;
let solved = false;

const root = document.createElement('div');
root.className = 'ns-root';
container.innerHTML = '';
container.appendChild(root);

const header = document.createElement('div');
header.className = 'ns-header';
const title = document.createElement('div');
title.className = 'ns-title';
title.textContent = '数字华容道';
const stats = document.createElement('div');
stats.className = 'ns-stats';
const statMoves = document.createElement('div');
statMoves.className = 'ns-stat';
statMoves.innerHTML = '步数 <b id="ns-moves">0</b>';
const statTime = document.createElement('div');
statTime.className = 'ns-stat';
statTime.innerHTML = '时间 <b id="ns-time">0s</b>';
stats.appendChild(statMoves);
stats.appendChild(statTime);
header.appendChild(title);
header.appendChild(stats);
root.appendChild(header);

const boardEl = document.createElement('div');
boardEl.className = 'ns-board';
boardEl.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
boardEl.style.gridTemplateRows = `repeat(${size}, 1fr)`;
root.appendChild(boardEl);

const controls = document.createElement('div');
controls.className = 'ns-controls';
const shuffleBtn = document.createElement('button');
shuffleBtn.className = 'ns-btn ns-primary';
shuffleBtn.textContent = '🔄 重新开始';
const hintBtn = document.createElement('button');
hintBtn.className = 'ns-btn';
hintBtn.textContent = '提示一步';
controls.appendChild(shuffleBtn);
controls.appendChild(hintBtn);
root.appendChild(controls);

const overlay = document.createElement('div');
overlay.className = 'ns-win-overlay';
const winCard = document.createElement('div');
winCard.className = 'ns-win-card';
winCard.innerHTML = '<h2>恭喜完成！</h2><div class="ns-score" id="ns-final-moves">0</div><div class="ns-sub">步数 · <span id="ns-final-time">0s</span></div><p>再来一局挑战更少步数吧</p>';
const againBtn = document.createElement('button');
againBtn.className = 'ns-btn ns-primary';
againBtn.textContent = '再来一局';
winCard.appendChild(againBtn);
overlay.appendChild(winCard);
root.appendChild(overlay);

const colors = ['#7c3aed','#06b6d4','#10b981','#f59e0b','#ef4444','#64748b','#8b5cf6','#14b8a6'];

function getRowCol(idx) {
  return [Math.floor(idx / size), idx % size];
}

function isSolved() {
  for (let i = 0; i < total - 1; i++) {
    if (board[i] !== i) return false;
  }
  return board[total - 1] === total - 1;
}

function isSolvable(arr) {
  const flat = arr.slice();
  const n = size;
  let inversions = 0;
  for (let i = 0; i < flat.length; i++) {
    if (flat[i] === total - 1) continue;
    for (let j = i + 1; j < flat.length; j++) {
      if (flat[j] === total - 1) continue;
      if (flat[i] > flat[j]) inversions++;
    }
  }
  if (n % 2 === 1) return inversions % 2 === 0;
  const emptyRowFromBottom = n - Math.floor(flat.indexOf(total - 1) / n);
  return (inversions + emptyRowFromBottom) % 2 === 1;
}

function shuffleBoard() {
  let attempts = 0;
  do {
    board = Array.from({ length: total }, (_, i) => i);
    for (let i = total - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [board[i], board[j]] = [board[j], board[i]];
    }
    attempts++;
  } while ((isSolved() || !isSolvable(board)) && attempts < 1000);
  emptyIdx = board.indexOf(total - 1);
}

function canMove(idx) {
  if (idx < 0 || idx >= total) return false;
  const [r, c] = getRowCol(idx);
  const [er, ec] = getRowCol(emptyIdx);
  return Math.abs(r - er) + Math.abs(c - ec) === 1;
}

function moveTile(idx) {
  if (solved) return;
  if (!canMove(idx)) return;
  board[emptyIdx] = board[idx];
  board[idx] = total - 1;
  emptyIdx = idx;
  moves++;
  updateStats();
  renderBoard();
  if (isSolved()) winGame();
}

function updateStats() {
  const m = root.querySelector('#ns-moves');
  if (m) m.textContent = String(moves);
  const t = root.querySelector('#ns-time');
  if (t) t.textContent = getElapsedSeconds() + 's';
}

function getElapsedSeconds() {
  if (!startTime) return 0;
  return Math.floor((Date.now() - startTime) / 1000);
}

function startTimer() {
  if (timerId !== null) return;
  startTime = Date.now();
  timerId = setInterval(() => {
    const t = root.querySelector('#ns-time');
    if (t) t.textContent = getElapsedSeconds() + 's';
  }, 250);
}

function stopTimer() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
}

function renderBoard() {
  boardEl.innerHTML = '';
  for (let i = 0; i < total; i++) {
    const val = board[i];
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'ns-tile';
    if (val === total - 1) {
      tile.classList.add('ns-empty');
      tile.setAttribute('aria-hidden', 'true');
      tile.tabIndex = -1;
    } else {
      tile.textContent = String(val + 1);
      tile.style.background = colors[val % colors.length];
      if (val === i) tile.classList.add('ns-correct');
      tile.setAttribute('aria-label', `数字 ${val + 1}`);
      tile.addEventListener('click', () => moveTile(i));
    }
    boardEl.appendChild(tile);
  }
}

function winGame() {
  solved = true;
  stopTimer();
  const fm = root.querySelector('#ns-final-moves');
  const ft = root.querySelector('#ns-final-time');
  if (fm) fm.textContent = String(moves);
  if (ft) ft.textContent = getElapsedSeconds() + 's';
  overlay.classList.add('ns-show');
}

function resetGame() {
  stopTimer();
  solved = false;
  moves = 0;
  startTime = 0;
  overlay.classList.remove('ns-show');
  shuffleBoard();
  updateStats();
  renderBoard();
}

function hintMove() {
  if (solved) return;
  const candidates = [];
  for (let i = 0; i < total; i++) {
    if (i !== emptyIdx && canMove(i)) candidates.push(i);
  }
  if (!candidates.length) return;
  let best = candidates[0];
  let bestScore = Infinity;
  for (const idx of candidates) {
    const val = board[idx];
    const [r, c] = getRowCol(idx);
    const [tr, tc] = getRowCol(val);
    const score = Math.abs(r - tr) + Math.abs(c - tc);
    if (score < bestScore) {
      bestScore = score;
      best = idx;
    }
  }
  moveTile(best);
}

function handleKeydown(e) {
  if (solved) return;
  const [er, ec] = getRowCol(emptyIdx);
  let target = -1;
  if (e.key === 'ArrowUp') target = (er + 1 < size) ? (er + 1) * size + ec : -1;
  else if (e.key === 'ArrowDown') target = (er - 1 >= 0) ? (er - 1) * size + ec : -1;
  else if (e.key === 'ArrowLeft') target = (ec + 1 < size) ? er * size + (ec + 1) : -1;
  else if (e.key === 'ArrowRight') target = (ec - 1 >= 0) ? er * size + (ec - 1) : -1;
  if (target >= 0) {
    e.preventDefault();
    moveTile(target);
  }
}

shuffleBtn.addEventListener('click', resetGame);
againBtn.addEventListener('click', resetGame);
hintBtn.addEventListener('click', hintMove);
document.addEventListener('keydown', handleKeydown);

resetGame();
startTimer();
}