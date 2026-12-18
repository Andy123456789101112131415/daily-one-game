function init_ga6d7b8a5(container) {
const COLORS=[{name:'红',hex:'#ef4444'},{name:'蓝',hex:'#3b82f6'},{name:'绿',hex:'#10b981'},{name:'黄',hex:'#f59e0b'},{name:'紫',hex:'#7c3aed'},{name:'青',hex:'#06b6d4'}];
const state={score:0,best:0,round:0,timeLeft:100,word:null,wordColor:null,opts:[],running:false,locked:false,timerId:null,rounds:0};

container.innerHTML='<div class="cm-wrap">'
+ '<div class="cm-head">'
+ '<div class="cm-stats">'
+ '<div class="cm-stat">得分 <b class="cm-s-score">0</b></div>'
+ '<div class="cm-stat">最高 <b class="cm-s-best">0</b></div>'
+ '<div class="cm-stat">连击 <b class="cm-s-combo">0</b></div>'
+ '</div>'
+ '<button class="cm-btn cm-restart" type="button">&#8635; 重来</button>'
+ '</div>'
+ '<div class="cm-bar"><div class="cm-bar-fill"></div></div>'
+ '<div class="cm-board">'
+ '<div class="cm-card">'
+ '<div class="cm-word">红</div>'
+ '<div class="cm-hint">选择文字所呈现的颜色（不是字面意思）</div>'
+ '<div class="cm-opts"></div>'
+ '</div>'
+ '<div class="cm-over" style="display:none"></div>'
+ '</div>'
+ '<div class="cm-foot"><span class="cm-hint" style="margin:0">键盘 1-4 作答</span><span class="cm-hint" style="margin:0">限时 30 秒 · 答对 +10 分，连击额外加分</span></div>'
+ '</div>';

const wrap=container.querySelector('.cm-wrap');
const elScore=container.querySelector('.cm-s-score');
const elBest=container.querySelector('.cm-s-best');
const elCombo=container.querySelector('.cm-s-combo');
const elBar=container.querySelector('.cm-bar-fill');
const elWord=container.querySelector('.cm-word');
const elOpts=container.querySelector('.cm-opts');
const elBoard=container.querySelector('.cm-board');
const elOver=container.querySelector('.cm-over');
const btnRestart=container.querySelector('.cm-restart');

function shuffle(arr){const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=a[i];a[i]=a[j];a[j]=t;}return a;}

function updateHud(){
  elScore.textContent=state.score;
  elBest.textContent=state.best;
  elCombo.textContent=state.round;
  elBar.style.width=Math.max(0,state.timeLeft)+'%';
  elBar.classList.toggle('cm-low',state.timeLeft<30);
}

function nextRound(){
  if(!state.running)return;
  state.locked=false;
  const w=COLORS[Math.floor(Math.random()*COLORS.length)];
  let c=COLORS[Math.floor(Math.random()*COLORS.length)];
  if(COLORS.length>1&&Math.random()<0.65){c=w;}
  state.word=w;state.wordColor=c;
  elWord.textContent=w.name;
  elWord.style.color=c.hex;
  elWord.classList.remove('cm-pop');
  void elWord.offsetWidth;
  elWord.classList.add('cm-pop');
  const others=shuffle(COLORS.filter(x=>x.name!==c.name)).slice(0,3);
  const list=shuffle([c,...others]);
  state.opts=list;
  elOpts.innerHTML='';
  list.forEach((col,i)=>{
    const b=document.createElement('button');
    b.type='button';b.className='cm-opt';b.dataset.name=col.name;
    b.innerHTML='<span class="cm-key">'+(i+1)+'</span><span class="cm-dot" style="background:'+col.hex+'"></span><span>'+col.name+'</span>';
    b.addEventListener('click',()=>answer(col.name,b));
    elOpts.appendChild(b);
  });
}

function spawnFloat(text,positive){
  const f=document.createElement('div');
  f.className='cm-float '+(positive?'cm-plus':'cm-minus');
  f.textContent=text;
  f.style.left='50%';f.style.top='42%';f.style.transform='translateX(-50%)';
  elBoard.appendChild(f);
  setTimeout(()=>{if(f.parentNode)f.parentNode.removeChild(f);},720);
}

function answer(name,btn){
  if(!state.running||state.locked)return;
  state.locked=true;
  const correct=state.wordColor.name;
  const ok=name===correct;
  const allBtns=elOpts.querySelectorAll('.cm-opt');
  allBtns.forEach(b=>{
    if(b.dataset.name===correct)b.classList.add('cm-right');
    else if(b===btn)b.classList.add('cm-wrong');
  });
  if(ok){
    state.round++;
    const gain=10+Math.min(30,(state.round-1)*2);
    state.score+=gain;
    spawnFloat('+'+gain,true);
    if(state.round>state.best)state.best=state.round;
    if(state.round>1&&state.round%5===0){elWord.classList.remove('cm-pop');void elWord.offsetWidth;elWord.classList.add('cm-pop');}
    updateHud();
    setTimeout(()=>{if(state.running){nextRound();}},180);
  }else{
    state.round=0;
    state.score=Math.max(0,state.score-5);
    state.timeLeft=Math.max(0,state.timeLeft-4);
    spawnFloat('-5',false);
    updateHud();
    if(state.timeLeft<=0){endGame();return;}
    setTimeout(()=>{if(state.running){nextRound();}},420);
  }
}

function celebrate(){
  const c=document.createElement('div');
  c.className='cm-celebrate';
  const cols=['#7c3aed','#06b6d4','#10b981','#f59e0b','#ef4444'];
  for(let i=0;i<36;i++){
    const p=document.createElement('div');
    p.className='cm-confetti';
    p.style.left=(Math.random()*100)+'%';
    p.style.top=(-Math.random()*40)+'px';
    p.style.background=cols[Math.floor(Math.random()*cols.length)];
    p.style.animationDuration=(0.9+Math.random()*0.9)+'s';
    p.style.animationDelay=(Math.random()*0.4)+'s';
    c.appendChild(p);
  }
  elBoard.appendChild(c);
  setTimeout(()=>{if(c.parentNode)c.parentNode.removeChild(c);},2200);
}

function endGame(){
  state.running=false;
  if(state.timerId){clearInterval(state.timerId);state.timerId=null;}
  const isWin=state.score>=100;
  elOver.style.display='flex';
  elOver.innerHTML='<h3>'+(isWin?'挑战成功！':'时间到')+'</h3>'
    +'<div class="cm-big">'+state.score+'</div>'
    +'<p>最高连击 '+state.best+' 次</p>'
    +'<button class="cm-btn cm-primary cm-again" type="button">再来一局</button>';
  const again=elOver.querySelector('.cm-again');
  again.addEventListener('click',startGame);
  if(isWin)celebrate();
}

function startGame(){
  if(state.timerId){clearInterval(state.timerId);state.timerId=null;}
  state.score=0;state.best=0;state.round=0;state.timeLeft=100;state.running=true;state.locked=false;
  elOver.style.display='none';elOver.innerHTML='';
  updateHud();
  nextRound();
  state.timerId=setInterval(()=>{
    if(!state.running)return;
    state.timeLeft-=1;
    if(state.timeLeft<=0){state.timeLeft=0;updateHud();endGame();return;}
    updateHud();
  },300);
}

function onKey(e){
  if(!state.running)return;
  const k=e.key;
  if(k>='1'&&k<='4'){
    const idx=parseInt(k,10)-1;
    const btns=elOpts.querySelectorAll('.cm-opt');
    if(btns[idx]){e.preventDefault();btns[idx].click();}
  }
}

btnRestart.addEventListener('click',startGame);
container.addEventListener('keydown',onKey);
wrap.tabIndex=0;
wrap.addEventListener('click',()=>{wrap.focus();});

startGame();
}