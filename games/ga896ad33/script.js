function init_ga896ad33(container) {
const NC_ROWS = 4;
const NC_COLS = 4;
const NC_PAIRS = 8;
let ncBoard = [];
let ncSelected = [];
let ncScore = 0;
let ncMoves = 0;
let ncMatched = 0;
let ncGameOver = false;
let ncLocked = false;
let ncWrongTimer = null;

const ncGrid = container.querySelector('.nc-board');
const ncScoreEl = container.querySelector('.nc-score');
const ncMovesEl = container.querySelector('.nc-moves');
const ncMsgEl = container.querySelector('.nc-message');
const ncRestartBtn = container.querySelector('.nc-btn-primary');

function ncInit() {
  if (ncWrongTimer) { clearTimeout(ncWrongTimer); ncWrongTimer = null; }
  ncBoard = [];
  ncSelected = [];
  ncScore = 0;
  ncMoves = 0;
  ncMatched = 0;
  ncGameOver = false;
  ncLocked = false;
  ncScoreEl.textContent = '0';
  ncMovesEl.textContent = '0';
  ncMsgEl.textContent = '';
  ncMsgEl.className = 'nc-message';

  const nums = [];
  for (let i = 1; i <= NC_PAIRS; i++) nums.push(i, i);
  for (let i = nums.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [nums[i], nums[j]] = [nums[j], nums[i]];
  }
  for (let r = 0; r < NC_ROWS; r++) {
    const row = [];
    for (let c = 0; c < NC_COLS; c++) row.push(nums[r * NC_COLS + c]);
    ncBoard.push(row);
  }
  ncRender();
}

function ncRender() {
  ncGrid.innerHTML = '';
  ncGrid.style.gridTemplateColumns = `repeat(${NC_COLS}, 1fr)`;
  for (let r = 0; r < NC_ROWS; r++) {
    for (let c = 0; c < NC_COLS; c++) {
      const cell = document.createElement('div');
      cell.className = 'nc-cell';
      cell.dataset.row = r;
      cell.dataset.col = c;
      const val = ncBoard[r][c];
      if (val === null) {
        cell.classList.add('nc-empty');
        cell.textContent = '';
      } else {
        cell.textContent = val;
      }
      if (ncSelected.some(s => s.row === r && s.col === c)) cell.classList.add('nc-selected');
      cell.addEventListener('click', () => ncHandleClick(r, c));
      ncGrid.appendChild(cell);
    }
  }
}

function ncHandleClick(r, c) {
  if (ncGameOver || ncLocked) return;
  if (ncBoard[r][c] === null) return;
  if (ncSelected.length >= 2) return;

  if (ncSelected.some(s => s.row === r && s.col === c)) {
    ncSelected = ncSelected.filter(s => !(s.row === r && s.col === c));
    ncRender();
    return;
  }

  ncSelected.push({ row: r, col: c });
  ncRender();

  if (ncSelected.length === 2) {
    ncMoves++;
    ncMovesEl.textContent = ncMoves;
    const [a, b] = ncSelected;
    if (ncBoard[a.row][a.col] === ncBoard[b.row][b.col] && ncCanConnect(a, b)) {
      ncBoard[a.row][a.col] = null;
      ncBoard[b.row][b.col] = null;
      ncMatched++;
      ncScore += 10;
      ncScoreEl.textContent = ncScore;
      ncSelected = [];
      ncRender();
      if (ncMatched === NC_PAIRS) {
        ncGameOver = true;
        ncMsgEl.textContent = '🎉 恭喜！你赢了！';
        ncMsgEl.className = 'nc-message nc-win';
      }
    } else {
      ncLocked = true;
      const cells = ncGrid.querySelectorAll('.nc-cell');
      cells.forEach(cell => {
        const rr = parseInt(cell.dataset.row, 10);
        const cc = parseInt(cell.dataset.col, 10);
        if ((rr === a.row && cc === a.col) || (rr === b.row && cc === b.col)) cell.classList.add('nc-wrong');
      });
      ncWrongTimer = setTimeout(() => {
        ncWrongTimer = null;
        ncSelected = [];
        ncLocked = false;
        ncRender();
      }, 400);
    }
  }
}

function ncCanConnect(p1, p2) {
  if (p1.row === p2.row && p1.col === p2.col) return false;
  if (ncBoard[p1.row][p1.col] === null || ncBoard[p2.row][p2.col] === null) return false;
  if (ncBoard[p1.row][p1.col] !== ncBoard[p2.row][p2.col]) return false;

  const R = NC_ROWS, C = NC_COLS;
  const empty = (r, c) => r >= 0 && r < R && c >= 0 && c < C && ncBoard[r][c] === null;
  const clearH = (r, c1, c2) => {
    const lo = Math.min(c1, c2), hi = Math.max(c1, c2);
    for (let c = lo + 1; c < hi; c++) if (!empty(r, c)) return false;
    return true;
  };
  const clearV = (c, r1, r2) => {
    const lo = Math.min(r1, r2), hi = Math.max(r1, r2);
    for (let r = lo + 1; r < hi; r++) if (!empty(r, c)) return false;
    return true;
  };

  if (p1.row === p2.row && clearH(p1.row, p1.col, p2.col)) return true;
  if (p1.col === p2.col && clearV(p1.col, p1.row, p2.row)) return true;

  if (empty(p1.row, p2.col) && clearH(p1.row, p1.col, p2.col) && clearV(p2.col, p1.row, p2.row)) return true;
  if (empty(p2.row, p1.col) && clearH(p2.row, p1.col, p2.col) && clearV(p1.col, p1.row, p2.row)) return true;

  for (let c = 0; c < C; c++) {
    if (c === p1.col || c === p2.col) continue;
    if (empty(p1.row, c) && empty(p2.row, c) && clearH(p1.row, p1.col, c) && clearH(p2.row, p2.col, c) && clearV(c, p1.row, p2.row)) return true;
  }
  for (let r = 0; r < R; r++) {
    if (r === p1.row || r === p2.row) continue;
    if (empty(r, p1.col) && empty(r, p2.col) && clearV(p1.col, p1.row, r) && clearV(p2.col, p2.row, r) && clearH(r, p1.col, p2.col)) return true;
  }
  return false;
}

if (ncRestartBtn) ncRestartBtn.addEventListener('click', ncInit);
ncInit();
}