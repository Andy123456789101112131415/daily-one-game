function init_g35efe7db(container) {
var COLS = 4, ROWS = 4, TOTAL = 16;
var SYMBOLS = ['A','B','C','D','E','F','G','H'];
var state = null;
var timerId = null;
var lock = false;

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
  var card = state.cards[idx];
  if(card.open || card.done) return;
  if(!state.started){ state.started = true; startTimer(); }
  card.open = true;
  cardEl.classList.add('mm-open');
  state.opened.push(idx);
  if(state.opened.length === 2){
    state.moves++;
    updateStats();
    var a = state.cards[state.opened[0]];
    var b = state.cards[state.opened[1]];
    if(a.sym === b.sym){
      a.done = true; b.done = true;
      state.matched++;
      updateStats();
      var els = boardEl.querySelectorAll('.mm-card');
      els[state.opened[0]].classList.remove('mm-open');
      els[state.opened[1]].classList.remove('mm-open');
      els[state.opened[0]].classList.add('mm-done');
      els[state.opened[1]].classList.add('mm-done');
      state.opened = [];
      if(state.matched === TOTAL/2){ winGame(); }
    } else {
      lock = true;
      var self = state;
      var pair = state.opened.slice();
      state.opened = [];
      var els2 = boardEl.querySelectorAll('.mm-card');
      els2[pair[0]].classList.add('mm-wrong');
      els2[pair[1]].classList.add('mm-wrong');
      setTimeout(function(){
        if(!self || self !== state) return;
        var e3 = boardEl.querySelectorAll('.mm-card');
        for(var k=0;k<pair.length;k++){
          var ci = pair[k];
          if(!self.cards[ci].done){
            self.cards[ci].open = false;
            e3[ci].classList.remove('mm-open');
          }
          e3[ci].classList.remove('mm-wrong');
        }
        lock = false;
      }, 620);
    }
  }
}

function winGame(){
  state.finished = true;
  clearTimer();
  msgEl.textContent = '全部配对成功！';
  msgEl.className = 'mm-msg mm-win';
  var ov = document.createElement('div');
  ov.className = 'mm-overlay';
  var best = Math.max(0, 100 - state.moves * 4 - state.time);
  ov.innerHTML = '<h3>胜利！</h3><p>用时 ' + state.time + ' 秒 · 步数 ' + state.moves + ' · 得分 ' + best + '</p>';
  var btn = document.createElement('button');
  btn.className = 'mm-btn mm-primary';
  btn.textContent = '再来一局';
  btn.addEventListener('click', initGame);
  ov.appendChild(btn);
  wrapEl.appendChild(ov);
  spawnConfetti();
}

function spawnConfetti(){
  var colors = ['#7c3aed','#06b6d4','#10b981','#f59e0b','#ef4444'];
  for(var i=0;i<24;i++){
    var c = document.createElement('div');
    c.className = 'mm-confetti';
    c.style.background = colors[i % colors.length];
    c.style.left = (Math.random()*100) + '%';
    c.style.top = '0px';
    c.style.animationDelay = (Math.random()*0.4) + 's';
    wrapEl.appendChild(c);
    (function(el){ setTimeout(function(){ if(el.parentNode) el.parentNode.removeChild(el); }, 1600); })(c);
  }
}

function initGame(){
  clearTimer();
  lock = false;
  var old = wrapEl.querySelector('.mm-overlay');
  if(old && old.parentNode) old.parentNode.removeChild(old);
  var deck = [];
  for(var i=0;i<TOTAL/2;i++){
    deck.push({sym: SYMBOLS[i], open:false, done:false});
    deck.push({sym: SYMBOLS[i], open:false, done:false});
  }
  shuffle(deck);
  state = {cards: deck, opened: [], moves: 0, matched: 0, time: 0, start: 0, started: false, finished: false};
  movesEl.textContent = '0';
  pairsEl.textContent = '0/' + (TOTAL/2);
  timeEl.textContent = '0s';
  msgEl.textContent = '翻开卡片，找出所有配对';
  msgEl.className = 'mm-msg';
  buildBoard();
}

root.querySelector('#mm-restart').addEventListener('click', initGame);
container.addEventListener('keydown', function(e){
  if(e.key === 'r' || e.key === 'R'){ initGame(); }
});
initGame();
}