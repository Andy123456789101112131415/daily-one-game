function init_g35efe7db(container) {
var COLS = 4, ROWS = 4, TOTAL = 16;
var SYMBOLS = ['A','B','C','D','E','F','G','H'];
var state = null;
var timerId = null;
var lock = false;
var flipTimer = null;

var root = document.createElement('div');
root.className = 'mm-root';
root.innerHTML = '<div class="mm-bar"><div class="mm-stats"><div class="mm-chip">步数<b id="mm-moves">0</b></div><div class="mm-chip">配对<b id="mm-pairs">0/8</b></div><div class="mm-chip">时间<b id="mm-time">0s</b></div></div><button class="mm-btn" id="mm-restart">重新开始</button></div><div class="mm-wrap"><div class="mm-board" id="mm-board"></div></div><div class="mm-msg" id="mm-msg">翻开卡片，找出所有配对</div>';
container.appendChild(root);

var boardEl = root.querySelector('#mm-board');
var movesEl = root.querySelector('#mm-moves');
var pairsEl = root.querySelector('#mm-pairs');
var timeEl = root.querySelector('#mm-time');
var msgEl = root.querySelector('#mm-msg');
var wrapEl = root.querySelector('.mm-wrap');
var restartBtn = root.querySelector('#mm-restart');

function shuffle(arr){
  for(var i=arr.length-1;i>0;i--){
    var j=Math.floor(Math.random()*(i+1));
    var t=arr[i];arr[i]=arr[j];arr[j]=t;
  }
  return arr;
}

function clearTimer(){
  if(timerId){clearInterval(timerId);timerId=null;}
}

function clearFlipTimer(){
  if(flipTimer){clearTimeout(flipTimer);flipTimer=null;}
}

function startTimer(){
  clearTimer();
  state.start = Date.now();
  timerId = setInterval(function(){
    if(!state||state.finished) return;
    state.time = Math.floor((Date.now()-state.start)/1000);
    timeEl.textContent = state.time + 's';
  }, 250);
}

function updateStats(){
  movesEl.textContent = state.moves;
  pairsEl.textContent = state.matched + '/' + (TOTAL/2);
}

function buildBoard(){
  boardEl.innerHTML = '';
  boardEl.style.gridTemplateColumns = 'repeat(' + COLS + ', 1fr)';
  for(var i=0;i<TOTAL;i++){
    var card = document.createElement('div');
    card.className = 'mm-card';
    card.setAttribute('data-index', String(i));
    var sp = document.createElement('span');
    sp.textContent = state.cards[i].sym;
    card.appendChild(sp);
    card.addEventListener('click', onCardClick);
    boardEl.appendChild(card);
  }
}

function onCardClick(e){
  if(lock || !state || state.finished) return;
  var cardEl = e.currentTarget;
  var idx = parseInt(cardEl.getAttribute('data-index'),10);
  if(isNaN(idx) || idx < 0 || idx >= TOTAL) return;
  var card = state.cards[idx];
  if(!card || card.open || card.done) return;
  if(!state.started){ state.started = true; startTimer(); }
  card.open = true;
  cardEl.classList.add('mm-open');
  state.opened.push(idx);
  if(state.opened.length === 2){
    state.moves++;
    updateStats();
    var i1 = state.opened[0], i2 = state.opened[1];
    var a = state.cards[i1];
    var b = state.cards[i2];
    var els = boardEl.querySelectorAll('.mm-card');
    if(a.sym === b.sym){
      a.done = true; b.done = true;
      state.matched++;
      updateStats();
      els[i1].classList.remove('mm-open');
      els[i2].classList.remove('mm-open');
      els[i1].classList.add('mm-done');
      els[i2].classList.add('mm-done');
      state.opened = [];
      if(state.matched === TOTAL/2){ winGame(); }
    } else {
      lock = true;
      els[i1].classList.add('mm-wrong');
      els[i2].classList.add('mm-wrong');
      clearFlipTimer();
      flipTimer = setTimeout(function(){
        if(!state) return;
        a.open = false; b.open = false;
        els[i1].classList.remove('mm-open','mm-wrong');
        els[i2].classList.remove('mm-open','mm-wrong');
        state.opened = [];
        lock = false;
        flipTimer = null;
      }, 600);
    }
  }
}

function winGame(){
  state.finished = true;
  clearTimer();
  clearFlipTimer();
  lock = false;
  msgEl.textContent = '恭喜完成！用时 ' + state.time + 's，步数 ' + state.moves;
}

function resetGame(){
  clearTimer();
  clearFlipTimer();
  lock = false;
  var deck = [];
  for(var i=0;i<SYMBOLS.length;i++){
    deck.push({sym: SYMBOLS[i], open:false, done:false});
    deck.push({sym: SYMBOLS[i], open:false, done:false});
  }
  shuffle(deck);
  state = {
    cards: deck,
    opened: [],
    moves: 0,
    matched: 0,
    time: 0,
    started: false,
    finished: false,
    start: 0
  };
  movesEl.textContent = '0';
  pairsEl.textContent = '0/' + (TOTAL/2);
  timeEl.textContent = '0s';
  msgEl.textContent = '翻开卡片，找出所有配对';
  buildBoard();
}

restartBtn.addEventListener('click', resetGame);
resetGame();
}