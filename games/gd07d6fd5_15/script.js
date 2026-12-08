function init_gd07d6fd5_15(container) {
const N = 4;
let board = [];
let emptyPos = { r: N - 1, c: N - 1 };
let moves = 0;
let score = 0;
let gameOver = false;
let tileEls = [];
const colors = ['#7c3aed', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316', '#6366f1', '#84cc16', '#e11d48', '#0ea5e9', '#d946ef', '#22c55e'];

const container = arguments[0];
container.innerHTML = '';

const gameDiv = document.createElement('div');
gameDiv.className = 'ns-game';
container.appendChild(gameDiv);

const header = document.createElement('div');
header.className = 'ns-header';
gameDiv.appendChild(header);

const scoreDiv = document.createElement('div');
scoreDiv.className = 'ns-score';
scoreDiv.innerHTML = '得分<span>0</span>';
header.appendChild(scoreDiv);

const movesDiv = document.createElement('div');
movesDiv.className = 'ns-moves';
movesDiv.innerHTML = '步数 <span>0</span>';
header.appendChild(movesDiv);

const boardDiv = document.createElement('div');
boardDiv.className = 'ns-board';
gameDiv.appendChild(boardDiv);

const controls = document.createElement('div');
controls.className = 'ns-controls';
gameDiv.appendChild(controls);

const resetBtn = document.createElement('button');
resetBtn.className = 'ns-btn';
resetBtn.textContent = '🔄 重来';
controls.appendChild(resetBtn);

const solveBtn = document.createElement('button');
solveBtn.className = 'ns-btn ns-secondary';
solveBtn.textContent = '提示';
controls.appendChild(solveBtn);

const msgDiv = document.createElement('div');
msgDiv.className = 'ns-msg';
gameDiv.appendChild(msgDiv);

const footer = document.createElement('div');
footer.className = 'ns-footer';
footer.textContent = '使用方向键或点击方块移动';
gameDiv.appendChild(footer);

const scoreSpan = scoreDiv.querySelector('span');
const movesSpan = movesDiv.querySelector('span');

function getColor(num) {
  return colors[(num - 1) % colors.length];
}

function isSolvable(arr) {
  let inversions = 0;
  const tiles = arr.filter(v => v !== 0);
  for (let i = 0; i < tiles.length; i++) {
    for (let j = i + 1; j < tiles.length; j++) {
      if (tiles[i] > tiles[j]) inversions++;
    }
  }
  const emptyRowFromBottom = N - Math.floor(arr.indexOf(0) / N);
  if (N % 2 === 1) return inversions % 2 === 0;
  return (inversions + emptyRowFromBottom) % 2 === 1;
}

function createBoard() {
  let nums;
  do {
    nums = [];
    for (let i = 1; i < N * N; i++) nums.push(i);
    nums.push(0);
    for (let i = nums.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [nums[i], nums[j]] = [nums[j], nums[i]];
    }
  } while (!isSolvable(nums) || isSolvedArray(nums));

  board = [];
  for (let r = 0; r < N; r++) {
    board[r] = [];
    for (let c = 0; c < N; c++) {
      board[r][c] = nums[r * N + c];
      if (board[r][c] === 0) emptyPos = { r, c };
    }
  }
}

function isSolvedArray(arr) {
  for (let i = 0; i < N * N - 1; i++) {
    if (arr[i] !== i + 1) return false;
  }
  return arr[N * N - 1] === 0;
}

function isSolved() {
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      const expected = r * N + c + 1;
      if (r === N - 1 && c === N - 1) {
        if (board[r][c] !== 0) return false;
      } else if (board[r][c] !== expected) {
        return false;
      }
    }
  }
  return true;
}

function canMove(r, c) {
  return (Math.abs(r - emptyPos.r) + Math.abs(c - emptyPos.c)) === 1;
}

function renderBoard() {
  boardDiv.innerHTML = '';
  tileEls = [];
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      const val = board[r][c];
      const el = document.createElement('div');
      el.className = 'ns-tile';
      if (val === 0) {
        el.classList.add('ns-empty');
      } else {
        el.textContent = val;
        el.style.background = getColor(val);
        if (val === r * N + c + 1) el.classList.add('ns-correct');
        el.addEventListener('click', () => moveTile(r, c));
      }
      boardDiv.appendChild(el);
      tileEls.push(el);
    }
  }
}

function moveTile(r, c) {
  if (gameOver) return false;
  if (!canMove(r, c)) {
    const el = tileEls[r * N + c];
    if (el) {
      el.classList.add('ns-shake');
      setTimeout(() => el.classList.remove('ns-shake'), 300);
    }
    return false;
  }
  board[emptyPos.r][emptyPos.c] = board[r][c];
  board[r][c] = 0;
  emptyPos = { r, c };
  moves++;
  movesSpan.textContent = moves;
  score = Math.max(0, 1000 - moves * 5);
  scoreSpan.textContent = score;
  renderBoard();
  if (isSolved()) {
    gameOver = true;
    msgDiv.textContent = '🎉 恭喜完成！';
  }
  return true;
}

function moveByDirection(dr, dc) {
  const r = emptyPos.r + dr;
  const c = emptyPos.c + dc;
  if (r < 0 || r >= N || c < 0 || c >= N) return;
  moveTile(r, c);
}

function resetGame() {
  moves = 0;
  score = 0;
  gameOver = false;
  movesSpan.textContent = '0';
  scoreSpan.textContent = '0';
  msgDiv.textContent = '';
  createBoard();
  renderBoard();
}

function hint() {
  if (gameOver) return;
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      if (board[r][c] !== 0 && canMove(r, c)) {
        const el = tileEls[r * N + c];
        if (el) {
          el.style.outline = '3px solid #7c3aed';
          setTimeout(() => { el.style.outline = ''; }, 800);
        }
        return;
      }
    }
  }
}

function onKeyDown(e) {
  const keyMap = {
    ArrowUp: [1, 0],
    ArrowDown: [-1, 0],
    ArrowLeft: [0, 1],
    ArrowRight: [0, -1]
  };
  const dir = keyMap[e.key];
  if (!dir) return;
  e.preventDefault();
  moveByDirection(dir[0], dir[1]);
}

resetBtn.addEventListener('click', resetGame);
solveBtn.addEventListener('click', hint);
document.addEventListener('keydown', onKeyDown);

resetGame();
}