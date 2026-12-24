function init_gf47aeca1(container) {
const root = container;
root.innerHTML = '';
const wrap = document.createElement('div');
wrap.className = 'st-root';
wrap.innerHTML = `
  <div class="st-card st-head">
    <div class="st-thumb">${THUMB_SVG}</div>
    <div>
      <div class="st-title">数字华容道</div>
      <div class="st-tag">3x3 滑块拼图</div>
    </div>
    <div class="st-stats">
      <div class="st-stat st-moves"><b id="st-moves">0</b><span>步数</span></div>
      <div class="st-stat st-time"><b id="st-time">0:00</b><span>用时</span></div>
    </div>
  </div>
  <div class="st-card">
    <div class="st-board-wrap">
      <div class="st-board" id="st-board"></div>
    </div>
    <div class="st-actions">
      <button class="st-btn st-btn-primary" id="st-restart">重新开始</button>
      <button class="st-btn" id="st-hint">提示</button>
    </div>
    <div class="st-msg" id="st-msg">点击与空格相邻的数字，或用方向键移动</div>
  </div>
`;
wrap.querySelector('.st-thumb').innerHTML = THUMB_SVG;
root.appendChild(wrap);
const boardEl = wrap.querySelector('#st-board');
const movesEl = wrap.querySelector('#st-moves');
const timeEl = wrap.querySelector('#st-time');
const msgEl = wrap.querySelector('#st-msg');
const restartBtn = wrap.querySelector('#st-restart');
const hintBtn = wrap.querySelector('#st-hint');
const COLORS = ['#7c3aed','#06b6d4','#10b981','#f59e0b','#ef4444','#7c3aed','#06b6d4','#10b981'];
const N = 3;
const TOTAL = N * N;
let tiles = [];
let blankIdx = TOTAL - 1;
let moves = 0;
let startTime = 0;
let timerId = null;
let solved = false;
let hintTimer = null;
function shuffle() {
  const arr = [];
  for (let i = 0; i < TOTAL; i++) arr.push(i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
  }
  return arr;
}
function isSolvable(arr) {
  let inv = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === TOTAL - 1) continue;
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] === TOTAL - 1) continue;
      if (arr[i] > arr[j]) inv++;
    }
  }
  const blankRow = Math.floor(arr.indexOf(TOTAL - 1) / N);
  const fromBottom = N - blankRow;
  if (N % 2 === 1) return inv % 2 === 0;
  return (inv + fromBottom) % 2 === 0;
}
function newGame() {
  if (timerId) { clearInterval(timerId); timerId = null; }
  if (hintTimer) { clearTimeout(hintTimer); hintTimer = null; }
  solved = false;
  moves = 0;
  movesEl.textContent = '0';
  timeEl.textContent = '0:00';
  startTime = Date.now();
  do {
    tiles = shuffle();
  } while (!isSolvable(tiles) || isSolved());
  blankIdx = tiles.indexOf(TOTAL - 1);
  boardEl.classList.remove('st-win');
  render();
  msgEl.textContent = '点击与空格相邻的数字，或用方向键移动';
  timerId = setInterval(updateTimer, 500);
}
function updateTimer() {
  if (solved) return;
  const sec = Math.floor((Date.now() - startTime) / 1000);
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  timeEl.textContent = m + ':' + (s < 10 ? '0' : '') + s;
}
function isSolved() {
  for (let i = 0; i < TOTAL - 1; i++) {
    if (tiles[i] !== i) return false;
  }
  return tiles[TOTAL - 1] === TOTAL - 1;
}
function render() {
  boardEl.innerHTML = '';
  for (let i = 0; i < TOTAL; i++) {
    const val = tiles[i];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'st-tile';
    btn.dataset.index = String(i);
    if (val === TOTAL - 1) {
      btn.classList.add('st-empty');
      btn.setAttribute('aria-label', '空格');
      btn.tabIndex = -1;
    } else {
      btn.textContent = String(val + 1);
      btn.style.background = COLORS[val % COLORS.length];
      btn.setAttribute('aria-label', '数字 ' + (val + 1));
    }
    boardEl.appendChild(btn);
  }
}
function canMove(idx) {
  if (solved) return false;
  const br = Math.floor(blankIdx / N), bc = blankIdx % N;
  const r = Math.floor(idx / N), c = idx % N;
  return Math.abs(br - r) + Math.abs(bc - c) === 1;
}
function moveTile(idx) {
  if (!canMove(idx)) {
    boardEl.classList.add('st-shake');
    setTimeout(() => boardEl.classList.remove('st-shake'), 300);
    return;
  }
  const tmp = tiles[blankIdx];
  tiles[blankIdx] = tiles[idx];
  tiles[idx] = tmp;
  blankIdx = idx;
  moves++;
  movesEl.textContent = String(moves);
  render();
  if (isSolved()) win();
}
function win() {
  solved = true;
  if (timerId) { clearInterval(timerId); timerId = null; }
  updateTimer();
  boardEl.classList.add('st-win');
  msgEl.textContent = '恭喜完成！用时 ' + timeEl.textContent + '，共 ' + moves + ' 步';
}
function moveByDirection(dir) {
  const br = Math.floor(blankIdx / N), bc = blankIdx % N;
  let r = br, c = bc;
  if (dir === 'ArrowUp') r = br + 1;
  else if (dir === 'ArrowDown') r = br - 1;
  else if (dir === 'ArrowLeft') c = bc + 1;
  else if (dir === 'ArrowRight') c = bc - 1;
  if (r < 0 || r >= N || c < 0 || c >= N) return;
  moveTile(r * N + c);
}
function showHint() {
  if (solved) return;
  const br = Math.floor(blankIdx / N), bc = blankIdx % N;
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
  const candidates = [];
  for (const d of dirs) {
    const r = br + d[0], c = bc + d[1];
    if (r >= 0 && r < N && c >= 0 && c < N) {
      const idx = r * N + c;
      if (tiles[idx] !== TOTAL - 1) candidates.push(idx);
    }
  }
  if (!candidates.length) return;
  const pick = candidates[Math.floor(Math.random() * candidates.length)];
  const el = boardEl.querySelector('[data-index="' + pick + '"]');
  if (el) {
    el.classList.add('st-hint');
    if (hintTimer) clearTimeout(hintTimer);
    hintTimer = setTimeout(() => el.classList.remove('st-hint'), 900);
  }
}
boardEl.addEventListener('click', (e) => {
  const target = e.target.closest('.st-tile');
  if (!target) return;
  const idx = parseInt(target.dataset.index, 10);
  if (!isNaN(idx)) moveTile(idx);
});
function onKey(e) {
  if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)) {
    e.preventDefault();
    moveByDirection(e.key);
  }
}
wrap.addEventListener('keydown', onKey);
wrap.tabIndex = 0;
wrap.addEventListener('click', () => wrap.focus());
restartBtn.addEventListener('click', newGame);
hintBtn.addEventListener('click', showHint);
newGame();
wrap.focus();
}