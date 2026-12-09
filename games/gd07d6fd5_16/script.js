function init_gd07d6fd5_16(container) {
const size = 4;
let board = [];
let emptyPos = { row: size-1, col: size-1 };
let moves = 0;
let timer = null;
let seconds = 0;
let gameWon = false;

const boardEl = container.querySelector('.ns-board');
const movesEl = container.querySelector('#ns-moves');
const timeEl = container.querySelector('#ns-time');
const winMsgEl = container.querySelector('.ns-win-message');

function initBoard() {
  board = [];
  for (let i = 0; i < size; i++) {
    board[i] = [];
    for (let j = 0; j < size; j++) {
      board[i][j] = i * size + j + 1;
    }
  }
  board[size-1][size-1] = 0;
  emptyPos = { row: size-1, col: size-1 };
}

function shuffleBoard() {
  const totalTiles = size * size - 1;
  const shuffleMoves = 200;
  let lastDir = null;
  for (let i = 0; i < shuffleMoves; i++) {
    const neighbors = getNeighbors(emptyPos.row, emptyPos.col);
    const validMoves = neighbors.filter(n => {
      if (lastDir === 'up' && n.row === emptyPos.row - 1 && n.col === emptyPos.col) return false;
      if (lastDir === 'down' && n.row === emptyPos.row + 1 && n.col === emptyPos.col) return false;
      if (lastDir === 'left' && n.row === emptyPos.row && n.col === emptyPos.col - 1) return false;
      if (lastDir === 'right' && n.row === emptyPos.row && n.col === emptyPos.col + 1) return false;
      return true;
    });
    if (validMoves.length === 0) continue;
    const move = validMoves[Math.floor(Math.random() * validMoves.length)];
    swapTiles(emptyPos.row, emptyPos.col, move.row, move.col);
    if (move.row < emptyPos.row) lastDir = 'up';
    else if (move.row > emptyPos.row) lastDir = 'down';
    else if (move.col < emptyPos.col) lastDir = 'left';
    else if (move.col > emptyPos.col) lastDir = 'right';
    emptyPos = { row: move.row, col: move.col };
  }
  if (isSolved()) {
    shuffleBoard();
  }
}

function getNeighbors(row, col) {
  const neighbors = [];
  if (row > 0) neighbors.push({ row: row-1, col });
  if (row < size-1) neighbors.push({ row: row+1, col });
  if (col > 0) neighbors.push({ row, col: col-1 });
  if (col < size-1) neighbors.push({ row, col: col+1 });
  return neighbors;
}

function swapTiles(r1, c1, r2, c2) {
  const temp = board[r1][c1];
  board[r1][c1] = board[r2][c2];
  board[r2][c2] = temp;
}

function isSolved() {
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      if (i === size-1 && j === size-1) {
        if (board[i][j] !== 0) return false;
      } else {
        if (board[i][j] !== i * size + j + 1) return false;
      }
    }
  }
  return true;
}

function renderBoard() {
  boardEl.innerHTML = '';
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      const val = board[i][j];
      const tile = document.createElement('div');
      tile.className = 'ns-tile';
      if (val === 0) {
        tile.classList.add('ns-tile-empty');
      } else {
        tile.textContent = val;
        if (val === i * size + j + 1) {
          tile.classList.add('ns-tile-correct');
        }
        tile.dataset.row = i;
        tile.dataset.col = j;
        tile.addEventListener('click', onTileClick);
      }
      boardEl.appendChild(tile);
    }
  }
}

function onTileClick(e) {
  if (gameWon) return;
  const row = parseInt(e.currentTarget.dataset.row);
  const col = parseInt(e.currentTarget.dataset.col);
  tryMove(row, col);
}

function tryMove(row, col) {
  if (gameWon) return;
  const dr = Math.abs(row - emptyPos.row);
  const dc = Math.abs(col - emptyPos.col);
  if ((dr === 1 && dc === 0) || (dr === 0 && dc === 1)) {
    swapTiles(row, col, emptyPos.row, emptyPos.col);
    emptyPos = { row, col };
    moves++;
    movesEl.textContent = moves;
    renderBoard();
    if (isSolved()) {
      winGame();
    }
  }
}

function winGame() {
  gameWon = true;
  clearInterval(timer);
  winMsgEl.textContent = `恭喜！你完成了！步数: ${moves}，时间: ${formatTime(seconds)}`;
  winMsgEl.classList.add('show');
  container.querySelectorAll('.ns-tile').forEach(t => {
    if (t.textContent) t.classList.add('ns-tile-correct');
  });
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

function startTimer() {
  clearInterval(timer);
  seconds = 0;
  timeEl.textContent = formatTime(seconds);
  timer = setInterval(() => {
    seconds++;
    timeEl.textContent = formatTime(seconds);
  }, 1000);
}

function resetGame() {
  gameWon = false;
  moves = 0;
  movesEl.textContent = '0';
  winMsgEl.classList.remove('show');
  winMsgEl.textContent = '';
  initBoard();
  shuffleBoard();
  renderBoard();
  startTimer();
}

function handleKeyDown(e) {
  if (gameWon) return;
  const key = e.key;
  let targetRow = emptyPos.row;
  let targetCol = emptyPos.col;
  if (key === 'ArrowUp') targetRow = emptyPos.row + 1;
  else if (key === 'ArrowDown') targetRow = emptyPos.row - 1;
  else if (key === 'ArrowLeft') targetCol = emptyPos.col + 1;
  else if (key === 'ArrowRight') targetCol = emptyPos.col - 1;
  else return;
  if (targetRow >= 0 && targetRow < size && targetCol >= 0 && targetCol < size) {
    e.preventDefault();
    tryMove(targetRow, targetCol);
  }
}

container.querySelector('.ns-btn-refresh').addEventListener('click', resetGame);
document.addEventListener('keydown', handleKeyDown);

resetGame();
}