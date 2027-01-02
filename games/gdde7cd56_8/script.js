function init_gdde7cd56_8(container) {
function initGame(container) {
  var wrap = document.createElement('div');
  wrap.className = 'nm-wrap';
  wrap.style.position = 'relative';
  wrap.innerHTML = '<div class="nm-header"><div class="nm-title">数字迷宫</div><div class="nm-stats"><div>步数 <span id="nm-moves">0</span></div><div>最高 <span id="nm-best">0</span></div></div></div><div class="nm-msg" id="nm-msg">按数字顺序点击相邻格子</div><div class="nm-grid" id="nm-grid"></div><div class="nm-footer"><button class="nm-btn nm-primary" id="nm-restart">重新开始</button><button class="nm-btn" id="nm-hint">提示</button></div><div class="nm-overlay" id="nm-overlay"></div>';
  container.appendChild(wrap);

  var gridEl = wrap.querySelector('#nm-grid');
  var movesEl = wrap.querySelector('#nm-moves');
  var bestEl = wrap.querySelector('#nm-best');
  var msgEl = wrap.querySelector('#nm-msg');
  var overlayEl = wrap.querySelector('#nm-overlay');
  var restartBtn = wrap.querySelector('#nm-restart');
  var hintBtn = wrap.querySelector('#nm-hint');

  var size = 4;
  var totalCells = size * size;
  var grid = [];
  var currentIndex = 0;
  var moves = 0;
  var best = 0;
  var gameOver = false;
  var hintTimer = null;
  var hintCell = null;

  function generateGrid() {
    var nums = [];
    for (var i = 0; i < totalCells; i++) nums.push(i);
    for (var i = nums.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = nums[i]; nums[i] = nums[j]; nums[j] = t;
    }
    grid = [];
    for (var r = 0; r < size; r++) {
      var row = [];
      for (var c = 0; c < size; c++) {
        row.push(nums[r * size + c]);
      }
      grid.push(row);
    }
  }

  function findPos(num) {
    for (var r = 0; r < size; r++) {
      for (var c = 0; c < size; c++) {
        if (grid[r][c] === num) return { r: r, c: c };
      }
    }
    return null;
  }

  function isAdjacent(a, b) {
    var dr = Math.abs(a.r - b.r);
    var dc = Math.abs(a.c - b.c);
    return (dr + dc) === 1;
  }

  function render() {
    gridEl.innerHTML = '';
    gridEl.style.gridTemplateColumns = 'repeat(' + size + ', 1fr)';
    for (var r = 0; r < size; r++) {
      for (var c = 0; c < size; c++) {
        var cell = document.createElement('div');
        cell.className = 'nm-cell';
        cell.textContent = grid[r][c];
        cell.dataset.r = r;
        cell.dataset.c = c;
        if (grid[r][c] === 0) cell.classList.add('nm-start');
        if (grid[r][c] === totalCells - 1) cell.classList.add('nm-end');
        if (grid[r][c] === currentIndex) {
          if (gameOver) cell.classList.add('nm-done');
          else cell.classList.add('nm-current');
        } else if (grid[r][c] < currentIndex) {
          cell.classList.add('nm-visited');
        }
        gridEl.appendChild(cell);
      }
    }
    movesEl.textContent = moves;
    bestEl.textContent = best;
  }

  function handleClick(e) {
    if (gameOver) return;
    var cell = e.target.closest('.nm-cell');
    if (!cell) return;
    var r = parseInt(cell.dataset.r, 10);
    var c = parseInt(cell.dataset.c, 10);
    var num = grid[r][c];
    var curPos = findPos(currentIndex);
    if (num === currentIndex + 1 && isAdjacent(curPos, { r: r, c: c })) {
      currentIndex++;
      moves++;
      if (currentIndex === totalCells - 1) {
        gameOver = true;
        if (best === 0 || moves < best) best = moves;
        msgEl.textContent = '通关！用了 ' + moves + ' 步';
        msgEl.className = 'nm-msg nm-win';
        showOverlay('胜利！', 'nm-win-text');
      } else {
        msgEl.textContent = '下一步：' + (currentIndex + 1);
        msgEl.className = 'nm-msg';
      }
      render();
    } else if (num === currentIndex + 1) {
      cell.classList.add('nm-wrong');
      setTimeout(function () { cell.classList.remove('nm-wrong'); }, 350);
      msgEl.textContent = '必须点击相邻的格子';
    } else {
      cell.classList.add('nm-wrong');
      setTimeout(function () { cell.classList.remove('nm-wrong'); }, 350);
      msgEl.textContent = '请点击数字 ' + (currentIndex + 1);
    }
  }

  function showOverlay(text, cls) {
    overlayEl.textContent = text;
    overlayEl.className = 'nm-overlay nm-show ' + cls;
  }

  function hideOverlay() {
    overlayEl.className = 'nm-overlay';
  }

  function hint() {
    if (gameOver) return;
    if (hintCell) {
      hintCell.classList.remove('nm-hint');
      hintCell = null;
    }
    var target = currentIndex + 1;
    var pos = findPos(target);
    if (!pos) return;
    var curPos = findPos(currentIndex);
    if (!isAdjacent(curPos, pos)) {
      msgEl.textContent = '目标不在相邻位置，请重新开始';
      return;
    }
    var cells = gridEl.querySelectorAll('.nm-cell');
    for (var i = 0; i < cells.length; i++) {
      var r = parseInt(cells[i].dataset.r, 10);
      var c = parseInt(cells[i].dataset.c, 10);
      if (r === pos.r && c === pos.c) {
        cells[i].classList.add('nm-hint');
        hintCell = cells[i];
        break;
      }
    }
    if (hintTimer) clearTimeout(hintTimer);
    hintTimer = setTimeout(function () {
      if (hintCell) {
        hintCell.classList.remove('nm-hint');
        hintCell = null;
      }
    }, 2000);
  }

  function reset() {
    gameOver = false;
    currentIndex = 0;
    moves = 0;
    if (hintCell) { hintCell.classList.remove('nm-hint'); hintCell = null; }
    if (hintTimer) { clearTimeout(hintTimer); hintTimer = null; }
    hideOverlay();
    msgEl.textContent = '按数字顺序点击相邻格子';
    msgEl.className = 'nm-msg';
    generateGrid();
    render();
  }

  gridEl.addEventListener('click', handleClick);
  restartBtn.addEventListener('click', reset);
  hintBtn.addEventListener('click', hint);

  reset();
}
}