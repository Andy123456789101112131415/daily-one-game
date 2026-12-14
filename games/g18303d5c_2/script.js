function init_g18303d5c_2(container) {
(function(){
  var container = document.getElementById('mf-game');
  if(!container) return;
  var COLS = 4;
  var ROWS = 4;
  var ICONS = ['A','B','C','D','E','F','G','H'];
  var COLORS = ['#7c3aed','#06b6d4','#10b981','#f59e0b','#ef4444','#3b82f6','#ec4899','#8b5cf6'];
  var state = { cards: [], first: null, second: null, lock: false, moves: 0, matched: 0, startTime: 0, timer: null, elapsed: 0, won: false };

  container.innerHTML =
    '<div class="mf-top">' +
      '<div class="mf-stats">' +
        '<div class="mf-stat"><b id="mf-moves">0</b><span>步数</span></div>' +
        '<div class="mf-stat"><b id="mf-pairs">0/8</b><span>配对</span></div>' +
        '<div class="mf-stat"><b id="mf-time">0s</b><span>用时</span></div>' +
      '</div>' +
      '<button class="mf-btn" id="mf-restart" type="button">\u21bb 重新开始</button>' +
    '</div>' +
    '<div class="mf-board" id="mf-board"></div>' +
    '<div class="mf-win" id="mf-win" style="display:none;"></div>';

  var boardEl = container.querySelector('#mf-board');
  var movesEl = container.querySelector('#mf-moves');
  var pairsEl = container.querySelector('#mf-pairs');
  var timeEl = container.querySelector('#mf-time');
  var restartBtn = container.querySelector('#mf-restart');
  var winEl = container.querySelector('#mf-win');

  function shuffle(arr){
    var a = arr.slice(), i, j, t;
    for(i = a.length - 1; i > 0; i--){
      j = Math.floor(Math.random() * (i + 1));
      t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function buildDeck(){
    var deck = [], i;
    for(i = 0; i < ICONS.length; i++){
      deck.push({ id: i, icon: ICONS[i], color: COLORS[i] });
      deck.push({ id: i, icon: ICONS[i], color: COLORS[i] });
    }
    return shuffle(deck);
  }

  function updateStats(){
    movesEl.textContent = state.moves;
    pairsEl.textContent = state.matched + '/' + ICONS.length;
  }

  function startTimer(){
    state.startTime = Date.now();
    clearInterval(state.timer);
    state.timer = setInterval(function(){
      state.elapsed = Math.floor((Date.now() - state.startTime) / 1000);
      timeEl.textContent = state.elapsed + 's';
    }, 250);
  }

  function stopTimer(){ clearInterval(state.timer); state.timer = null; }

  function onCardClick(cardEl){
    if(state.lock || state.won) return;
    if(cardEl.classList.contains('mf-flipped') || cardEl.classList.contains('mf-matched')) return;
    var idx = parseInt(cardEl.getAttribute('data-index'), 10);
    if(isNaN(idx) || idx < 0 || idx >= state.cards.length) return;
    if(!state.timer && state.moves === 0 && state.matched === 0) startTimer();

    cardEl.classList.add('mf-flipped');
    if(state.first === null){ state.first = idx; return; }
    if(state.first === idx) return;

    state.second = idx;
    state.moves++;
    updateStats();

    var a = state.cards[state.first];
    var b = state.cards[state.second];
    var firstEl = boardEl.querySelector('[data-index="' + state.first + '"]');
    var secondEl = cardEl;

    if(a.id === b.id){
      state.lock = true;
      setTimeout(function(){
        if(firstEl) firstEl.classList.add('mf-matched');
        if(secondEl) secondEl.classList.add('mf-matched');
        state.matched++;
        updateStats();
        state.first = null;
        state.second = null;
        state.lock = false;
        if(state.matched === ICONS.length){
          state.won = true;
          stopTimer();
          winEl.style.display = 'block';
          winEl.textContent = '\uD83C\uDF89 恭喜通关！用时 ' + state.elapsed + ' 秒，共 ' + state.moves + ' 步';
        }
      }, 350);
    } else {
      state.lock = true;
      if(firstEl) firstEl.classList.add('mf-wrong');
      if(secondEl) secondEl.classList.add('mf-wrong');
      setTimeout(function(){
        if(firstEl){ firstEl.classList.remove('mf-flipped','mf-wrong'); }
        if(secondEl){ secondEl.classList.remove('mf-flipped','mf-wrong'); }
        state.first = null;
        state.second = null;
        state.lock = false;
      }, 700);
    }
  }

  function renderBoard(){
    boardEl.innerHTML = '';
    boardEl.style.gridTemplateColumns = 'repeat(' + COLS + ', minmax(0, 1fr))';
    var i, card, el;
    for(i = 0; i < state.cards.length; i++){
      card = state.cards[i];
      el = document.createElement('div');
      el.className = 'mf-card';
      el.setAttribute('data-index', String(i));
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
      el.setAttribute('aria-label', '卡片 ' + (i + 1));
      el.innerHTML =
        '<div class="mf-face mf-back"></div>' +
        '<div class="mf-face mf-front" style="color:' + card.color + '">' + card.icon + '</div>';
      el.addEventListener('click', function(ev){ onCardClick(ev.currentTarget); });
      el.addEventListener('keydown', function(ev){
        if(ev.key === 'Enter' || ev.key === ' ' || ev.key === 'Spacebar'){
          ev.preventDefault();
          onCardClick(ev.currentTarget);
        }
      });
      boardEl.appendChild(el);
    }
  }

  function resetGame(){
    stopTimer();
    state.cards = buildDeck();
    state.first = null;
    state.second = null;
    state.lock = false;
    state.moves = 0;
    state.matched = 0;
    state.startTime = 0;
    state.elapsed = 0;
    state.won = false;
    timeEl.textContent = '0s';
    winEl.style.display = 'none';
    winEl.textContent = '';
    updateStats();
    renderBoard();
  }

  restartBtn.addEventListener('click', resetGame);

  resetGame();
})();
}