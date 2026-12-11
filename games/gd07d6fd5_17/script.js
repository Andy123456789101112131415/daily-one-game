function init_gd07d6fd5_17(container) {
function initGame(container) {
  let size = 4;
  let tiles = [];
  let emptyIndex = 15;
  let moves = 0;
  let startTime = null;
  let timerInterval = null;
  let gameWon = false;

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
    tiles = Array.from({ length: size * size }, (_, i) => i);
    do {
      for (let i = tiles.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
      }
    } while (!isSolvable() || isSolved());
    emptyIndex = tiles.indexOf(size * size - 1);
  }

  function isSolvable() {
    let inversions = 0;
    const arr = tiles.filter(v => v !== size * size - 1);
    for (let i = 0; i < arr.length; i++) {
      for (let j = i + 1; j < arr.length; j++) {
        if (arr[i] > arr[j]) inversions++;
      }
    }
    if (size % 2 === 1) return inversions % 2 === 0;
    const emptyRow = Math.floor(tiles.indexOf(size * size - 1) / size);
    return (inversions + emptyRow) % 2 === 1;
  }

  function isSolved() {
    for (let i = 0; i < tiles.length - 1; i++) {
      if (tiles[i] !== i + 1) return false;
    }
    return tiles[tiles.length - 1] === size * size - 1;
  }

  function renderBoard() {
    const tileSize = Math.min(80, Math.floor((container.clientWidth - 40) / size) - 8);
    boardEl.style.gridTemplateColumns = `repeat(${size}, ${tileSize}px)`;
    boardEl.innerHTML = '';
    tiles.forEach((val, idx) => {
      const tileEl = document.createElement('div');
      tileEl.className = 'ns-tile' + (val === size * size - 1 ? ' empty' : '');
      tileEl.style.width = tileSize + 'px';
      tileEl.style.height = tileSize + 'px';
      tileEl.dataset.val = val + 1;
      tileEl.textContent = val === size * size - 1 ? '' : val + 1;
      if (val !== size * size - 1) {
        tileEl.addEventListener('click', () => moveTile(idx));
      }
      boardEl.appendChild(tileEl);
    });
  }

  function moveTile(index) {
    if (gameWon) return;
    const row = Math.floor(index / size);
    const col = index % size;
    const emptyRow = Math.floor(emptyIndex / size);
    const emptyCol = emptyIndex % size;
    if (Math.abs(row - emptyRow) + Math.abs(col - emptyCol) === 1) {
      [tiles[index], tiles[emptyIndex]] = [tiles[emptyIndex], tiles[index]];
      emptyIndex = index;
      moves++;
      movesSpan.textContent = moves;
      if (!startTime) startTimer();
      renderBoard();
      if (isSolved()) {
        gameWon = true;
        stopTimer();
        messageEl.textContent = '🎉 恭喜！你完成了！';
        messageEl.className = 'ns-message win';
        setTimeout(() => messageEl.classList.remove('win'), 600);
      }
    } else {
      messageEl.textContent = '只能滑动相邻的方块';
      messageEl.className = 'ns-message hint';
      setTimeout(() => {
        if (!gameWon) {
          messageEl.textContent = '点击数字或使用方向键滑动方块';
          messageEl.className = 'ns-message';
        }
      }, 1500);
    }
  }

  function moveEmpty(direction) {
    if (gameWon) return;
    const emptyRow = Math.floor(emptyIndex / size);
    const emptyCol = emptyIndex % size;
    let targetRow = emptyRow;
    let targetCol = emptyCol;
    switch (direction) {
      case 'up': targetRow = emptyRow - 1; break;
      case 'down': targetRow = emptyRow + 1; break;
      case 'left': targetCol = emptyCol - 1; break;
      case 'right': targetCol = emptyCol + 1; break;
    }
    if (targetRow >= 0 && targetRow < size && targetCol >= 0 && targetCol < size) {
      const targetIndex = targetRow * size + targetCol;
      moveTile(targetIndex);
    }
  }

  function handleKeydown(e) {
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
      e.preventDefault();
    }
    switch (e.key) {
      case 'ArrowUp': moveEmpty('down'); break;
      case 'ArrowDown': moveEmpty('up'); break;
      case 'ArrowLeft': moveEmpty('right'); break;
      case 'ArrowRight': moveEmpty('left'); break;
    }
  }

  function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    startTime = Date.now();
    timerInterval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTime) / 1000);
      const mins = String(Math.floor(elapsed / 60)).padStart(2, '0');
      const secs = String(elapsed % 60).padStart(2, '0');
      timeSpan.textContent = `${mins}:${secs}`;
    }, 1000);
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function resetGame() {
    stopTimer();
    gameWon = false;
    moves = 0;
    movesSpan.textContent = '0';
    timeSpan.textContent = '00:00';
    messageEl.textContent = '点击数字或使用方向键滑动方块';
    messageEl.className = 'ns-message';
    shuffle();
    renderBoard();
    startTime = null;
  }

  restartBtn.addEventListener('click', resetGame);
  container.addEventListener('keydown', handleKeydown);
  container.setAttribute('tabindex', '0');
  container.style.outline = 'none';

  resetGame();
  container.focus();
}
}