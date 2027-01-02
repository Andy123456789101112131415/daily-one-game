function init_gdde7cd56_8(container) {
function initGame(container) {
  if (!container) return;
  var wrap = document.createElement('div');
  wrap.className = 'nm-wrap';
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
  var wrongTimer = null;

  function loadBest() {
    try {
      var v = window.localStorage.getItem('nm-best');
      best = v ? parseInt(v, 10) : 0;
      if (isNaN(best) || best < 0) best = 0;
    } catch (err) {
      best = 0;
    }
  }

  function saveBest() {
    try {
      window.localStorage.setItem('nm-best', String(best));
    } catch (err) {}
  }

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
    if (!a || !b) return false;
    var dr = Math.abs(a.r - b.r);
    var dc = Math.abs(a.c - b.c);
    return (dr + dc) === 1;
  }

  function clearHint() {
    if (hintTimer) {
      clearTimeout(hintTimer);
      hintTimer = null;
    }
    if (hintCell && hintCell.parentNode) {
      hintCell.classList.remove('nm-hint');
    }
    hintCell = null;
  }

  function clearWrong() {
    if (wrongTimer) {
      clearTimeout(wrongTimer);
      wrongTimer = null;
    }
    var wrongs = gridEl.querySelectorAll('.nm-wrong');
    for (var i = 0; i < wrongs.length; i++) {
      wrongs[i].classList.remove('nm-wrong');
    }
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

  function showOverlay(title, text) {
    overlayEl.innerHTML = '<div class="nm-overlay-box"><div class="nm-overlay-title">' + title + '</div><div class="nm-overlay-text">' + text + '</div><button class="nm-btn nm-primary" id="nm-overlay-restart">再来一局</button></div>';
    overlayEl.classList.add('nm-show');
    var btn = overlayEl.querySelector('#nm-overlay-restart');
    if (btn) btn.addEventListener('click', restart);
  }

  function hideOverlay() {
    overlayEl.classList.remove('nm-show');
    overlayEl.innerHTML = '';
  }

  function finishGame() {
    gameOver = true;
    clearHint();
    clearWrong();
    if (best === 0 || moves < best) {
      best = moves;
      saveBest();
    }
    render();
    msgEl.textContent = '完成！共 ' + moves + ' 步';
    showOverlay('🎉 恭喜完成！', '你用了 ' + moves + ' 步，最高纪录 ' + best + ' 步');
  }

  function handleClick(e) {
    if (gameOver) return;
    var cell = e.target.closest('.nm-cell');
    if (!cell || !gridEl.contains(cell)) return;
    var r = parseInt(cell.dataset.r, 10);
    var c = parseInt(cell.dataset.c, 10);
    if (isNaN(r) || isNaN(c) || r < 0 || r >= size || c < 0 || c >= size) return;
    var num = grid[r][c];
    if (num === currentIndex) return;
    if (num !== currentIndex + 1) {
      clearWrong();
      cell.classList.add('nm-wrong');
      wrongTimer = setTimeout(function () {
        cell.classList.remove('nm-wrong');
        wrongTimer = null;
      }, 300);
      msgEl.textContent = '需要点击数字 ' + (currentIndex + 1);
      return;
    }
    var curPos = findPos(currentIndex);
    if (!isAdjacent(curPos, { r: r, c: c })) {
      clearWrong();
      cell.classList.add('nm-wrong');
      wrongTimer = setTimeout(function () {
        cell.classList.remove('nm-wrong');
        wrongTimer = null;
      }, 300);
      msgEl.textContent = '必须点击相邻的格子';
      return;
    }
    clearHint();
    clearWrong();
    currentIndex = num;
    moves++;
    msgEl.textContent = '下一步：' + (currentIndex + 1);
    if (currentIndex === totalCells - 1) {
      finishGame();
    } else {
      render();
    }
  }

  function showHint() {
    if (gameOver) return;
    clearHint();
    var next = currentIndex + 1;
    if (next > totalCells - 1) return;
    var pos = findPos(next);
    if (!pos) return;
    var cells = gridEl.querySelectorAll('.nm-cell');
    for (var i = 0; i < cells.length; i++) {
      if (parseInt(cells[i].dataset.r, 10) === pos.r && parseInt(cells[i].dataset.c, 10) === pos.c) {
        hintCell = cells[i];
        hintCell.classList.add('nm-hint');
        break;
      }
    }
    hintTimer = setTimeout(function () {
      clearHint();
    }, 1500);
  }

  function restart() {
    clearHint();
    clearWrong();
    hideOverlay();
    gameOver = false;
    currentIndex = 0;
    moves = 0;
    generateGrid();
    msgEl.textContent = '按数字顺序点击相邻格子';
    render();
  }

  gridEl.addEventListener('click', handleClick);
  restartBtn.addEventListener('click', restart);
  hintBtn.addEventListener('click', showHint);

  loadBest();
  restart();

  return function destroy() {
    clearHint();
    clearWrong();
    gridEl.removeEventListener('click', handleClick);
    restartBtn.removeEventListener('click', restart);
    hintBtn.removeEventListener('click', showHint);
    if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
  };
}
}