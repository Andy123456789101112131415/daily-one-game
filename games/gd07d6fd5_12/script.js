function init_gd07d6fd5_12(container) {
function init(container) {
  var size = 4;
  var tileCount = size * size - 1;
  var tiles = [];
  var emptyIndex = tileCount;
  var moves = 0;
  var isWin = false;

  var gridEl = container.querySelector('.ns-grid');
  var movesEl = container.querySelector('#ns-moves');
  var messageEl = container.querySelector('.ns-message');
  var restartBtn = container.querySelector('#ns-restart');

  if (!gridEl || !movesEl || !messageEl || !restartBtn) {
    return;
  }

  function getNeighbors(index) {
    var row = Math.floor(index / size);
    var col = index % size;
    var result = [];
    if (row > 0) result.push(index - size);
    if (row < size - 1) result.push(index + size);
    if (col > 0) result.push(index - 1);
    if (col < size - 1) result.push(index + 1);
    return result;
  }

  function isSolved() {
    for (var i = 0; i < tileCount; i++) {
      if (tiles[i] !== i + 1) return false;
    }
    return tiles[tileCount] === 0;
  }

  function shuffle() {
    tiles = [];
    for (var i = 0; i < tileCount; i++) {
      tiles.push(i + 1);
    }
    tiles.push(0);
    emptyIndex = tileCount;

    var prevEmpty = -1;
    for (var j = 0; j < 200; j++) {
      var neighbors = getNeighbors(emptyIndex);
      var valid = neighbors.filter(function(idx) { return idx !== prevEmpty; });
      if (valid.length === 0) valid = neighbors;
      var pick = valid[Math.floor(Math.random() * valid.length)];
      tiles[emptyIndex] = tiles[pick];
      tiles[pick] = 0;
      prevEmpty = emptyIndex;
      emptyIndex = pick;
    }
    if (isSolved()) {
      shuffle();
    }
  }

  function render() {
    gridEl.innerHTML = '';
    for (var i = 0; i < tiles.length; i++) {
      var val = tiles[i];
      var tile = document.createElement('div');
      tile.className = 'ns-tile';
      if (val === 0) {
        tile.classList.add('ns-empty');
      } else {
        tile.textContent = val;
        if (val === i + 1) {
          tile.classList.add('ns-correct');
        }
        (function(index) {
          tile.addEventListener('click', function() {
            tryMove(index);
          });
        })(i);
      }
      gridEl.appendChild(tile);
    }
    movesEl.textContent = moves;
  }

  function tryMove(index) {
    if (isWin) return;
    if (index < 0 || index >= tiles.length) return;
    if (tiles[index] === 0) return;
    var neighbors = getNeighbors(emptyIndex);
    if (neighbors.indexOf(index) === -1) return;
    tiles[emptyIndex] = tiles[index];
    tiles[index] = 0;
    emptyIndex = index;
    moves++;
    render();
    checkWin();
  }

  function checkWin() {
    if (isSolved()) {
      isWin = true;
      messageEl.textContent = '🎉 恭喜你完成拼图！';
      messageEl.classList.add('ns-win');
      setTimeout(function() {
        messageEl.classList.remove('ns-win');
      }, 1000);
    }
  }

  function reset() {
    isWin = false;
    moves = 0;
    messageEl.textContent = '';
    messageEl.classList.remove('ns-win');
    shuffle();
    render();
  }

  function handleKeyDown(e) {
    if (isWin) return;
    var key = e.key;
    var row = Math.floor(emptyIndex / size);
    var col = emptyIndex % size;
    var target = -1;
    if (key === 'ArrowUp' && row < size - 1) target = emptyIndex + size;
    else if (key === 'ArrowDown' && row > 0) target = emptyIndex - size;
    else if (key === 'ArrowLeft' && col < size - 1) target = emptyIndex + 1;
    else if (key === 'ArrowRight' && col > 0) target = emptyIndex - 1;
    if (target !== -1) {
      e.preventDefault();
      tryMove(target);
    }
  }

  restartBtn.addEventListener('click', reset);
  document.addEventListener('keydown', handleKeyDown);

  reset();
}
}