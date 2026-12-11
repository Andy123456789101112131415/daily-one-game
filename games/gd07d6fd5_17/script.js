function init_gd07d6fd5_17(container) {
function initGame(container) {
  let size = 4;
  let tiles = [];
  let emptyIndex = 15;
  let moves = 0;
  let startTime = null;
  let timerInterval = null;
  let gameWon = false;
  let tileEls = [];

  const boardEl = document.createElement('div');
  boardEl.className = 'ns-board';
  container.appendChild(boardEl);

  const headerEl = document.createElement('div');
  headerEl.className = 'ns-header';
  headerEl.innerHTML = '<div class="ns-title"><div class="ns-thumb"><svg viewBox="0 0 56 56" xmlns="http://www.w3.org/2000/svg"><rect width="56" height="56" rx="8" fill="#f8f9fc"/><rect x="6" y="6" width="44" height="44" rx="4" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/><rect x="8" y="8" width="12" height="12" rx="2" fill="#7c3aed"/><rect x="22" y="8" width="12" height="12" rx="2" fill="#06b6d4"/><rect x="36" y="8" width="12" height="12" rx="2" fill="#10b981"/><rect x="8" y="22" width="12" height="12" rx="2" fill="#f59e0b"/><rect x="22" y="22" width="12" height="12" rx="2" fill="#ef4444"/><rect x="36" y="22" width="12" height="12" rx="2" fill="#7c3aed"/><rect x="8" y="36" width="12" height="12" rx="2" fill="#06b6d4"/><rect x="22" y="36" width="12" height="12" rx="2" fill="#10b981"/><rect x="36" y="36" width="12" height="12" rx="2" fill="#f59e0b"/></svg></div><div class="ns-info"><h2>数字华容道</h2><div class="ns-tag">滑动拼图挑战</div></div></div><div class="ns-stats">步数 <span id="ns-moves">0</span> | 时间 <span id="ns-time">00:00</span></div>';
  container.insertBefore(headerEl, boardEl);

  const controlsEl = document.createElement('div');
  controlsEl.className = 'ns-controls';
  controlsEl.innerHTML = '<button class="ns-btn" id="ns-restart">🔄 重来</button>';
  container.appendChild(controlsEl);

  const messageEl = document.createElement('div');
  messageEl.className = 'ns-message';
  messageEl.textContent = '点击数字或使用方向键滑动方块';
  container.appendChild(messageEl);

  const movesSpan = headerEl.querySelector('#ns-moves');
  const timeSpan = headerEl.querySelector('#ns-time');
  const restartBtn = controlsEl.querySelector('#ns-restart');

  function shuffle() {
    tiles = Array.from({ length: size * size }, (_, i) => i + 1);
    tiles[tiles.length - 1] = 0;
    do {
      for (let i = tiles.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
      }
    } while (!isSolvable() || isSolved());
    emptyIndex = tiles.indexOf(0);
  }

  function isSolvable() {
    let inversions = 0;
    const arr = tiles.filter(v => v !== 0);
    for (let i = 0; i < arr.length; i++) {
      for (let j = i + 1; j < arr.length; j++) {
        if (arr[i] > arr[j]) inversions++;
      }
    }
    if (size % 2 === 1) return inversions % 2 === 0;
    const emptyRow = Math.floor(tiles.indexOf(0) / size);
    return (inversions + emptyRow) % 2 === 1;
  }

  function isSolved() {
    for (let i = 0; i < tiles.length - 1; i++) {
      if (tiles[i] !== i + 1) return false;
    }
    return tiles[tiles.length - 1] === 0;
  }

  function formatTime(ms) {
    const total = Math.floor(ms / 1000);
    const m = String(Math.floor(total / 60)).padStart(2, '0');
    const s = String(total % 60).padStart(2, '0');
    return m + ':' + s;
  }

  function startTimer() {
    if (timerInterval) return;
    startTime = Date.now();
    timerInterval = setInterval(() => {
      timeSpan.textContent = formatTime(Date.now() - startTime);
    }, 250);
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function render() {
    boardEl.style.gridTemplateColumns = 'repeat(' + size + ', 1fr)';
    boardEl.innerHTML = '';
    tileEls = [];
    for (let i = 0; i < tiles.length; i++) {
      const val = tiles[i];
      const el = document.createElement('div');
      el.className = 'ns-tile' + (val === 0 ? ' empty' : '');
      if (val !== 0) {
        el.dataset.val = String(val);
        el.textContent = String(val);
      }
      el.dataset.index = String(i);
      boardEl.appendChild(el);
      tileEls.push(el);
    }
  }

  function updateStats() {
    movesSpan.textContent = String(moves);
  }

  function tryMove(index) {
    if (gameWon) return;
    if (index < 0 || index >= tiles.length) return;
    const r = Math.floor(index / size);
    const c = index % size;
    const er = Math.floor(emptyIndex / size);
    const ec = emptyIndex % size;
    if (Math.abs(r - er) + Math.abs(c - ec) !== 1) return;
    tiles[emptyIndex] = tiles[index];
    tiles[index] = 0;
    emptyIndex = index;
    moves++;
    updateStats();
    if (!startTime) startTimer();
    render();
    if (isSolved()) {
      gameWon = true;
      stopTimer();
      messageEl.textContent = '🎉 恭喜完成！步数：' + moves + '，用时：' + timeSpan.textContent;
      messageEl.classList.add('win');
    }
  }

  function handleBoardClick(e) {
    const target = e.target.closest('.ns-tile');
    if (!target || !boardEl.contains(target)) return;
    const idx = parseInt(target.dataset.index, 10);
    if (Number.isNaN(idx)) return;
    tryMove(idx);
  }

  function handleKeydown(e) {
    if (gameWon) return;
    const er = Math.floor(emptyIndex / size);
    const ec = emptyIndex % size;
    let target = -1;
    if (e.key === 'ArrowUp') {
      if (er + 1 < size) target = (er + 1) * size + ec;
    } else if (e.key === 'ArrowDown') {
      if (er - 1 >= 0) target = (er - 1) * size + ec;
    } else if (e.key === 'ArrowLeft') {
      if (ec + 1 < size) target = er * size + (ec + 1);
    } else if (e.key === 'ArrowRight') {
      if (ec - 1 >= 0) target = er * size + (ec - 1);
    } else {
      return;
    }
    e.preventDefault();
    if (target >= 0) tryMove(target);
  }

  function reset() {
    stopTimer();
    gameWon = false;
    moves = 0;
    startTime = null;
    updateStats();
    timeSpan.textContent = '00:00';
    messageEl.textContent = '点击数字或使用方向键滑动方块';
    messageEl.classList.remove('win');
    shuffle();
    render();
  }

  boardEl.addEventListener('click', handleBoardClick);
  document.addEventListener('keydown', handleKeydown);
  restartBtn.addEventListener('click', reset);

  reset();

  return function destroy() {
    stopTimer();
    boardEl.removeEventListener('click', handleBoardClick);
    document.removeEventListener('keydown', handleKeydown);
    restartBtn.removeEventListener('click', reset);
  };
}
}