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
+ '<div class="cm-foot"><span class="cm-hint">键盘 1-4 作答</span><span class="cm-hint">限时 30 秒 · 答对 +10 分，连击额外加分</span></div>'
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
  elBar.style.width=Math.max(0,Math.min(100,state.timeLeft))+'%';
  elBar.classList.toggle('cm-low',state.timeLeft<30);
}

function clearTimer(){
  if(state.timerId!==null){clearInterval(state.timerId);state.timerId=null;}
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

function answer(name,btn){
  if(!state.running||state.locked)return;
  state.locked=true;
  const correct=state.wordColor&&name===state.wordColor.name;
  const buttons=Array.from(elOpts.querySelectorAll('.cm-opt'));
  buttons.forEach(b=>{b.disabled=true;});
  if(correct){
    state.round+=1;
    state.score+=10+Math.max(0,state.round-1)*2;
    if(state.score>state.best)state.best=state.score;
    if(btn)btn.classList.add('cm-right');
    updateHud();
    setTimeout(()=>{if(state.running)nextRound();},220);
  }else{
    state.round=0;
    if(btn)btn.classList.add('cm-wrong');
    buttons.forEach(b=>{if(b.dataset.name===state.wordColor.name)b.classList.add('cm-right');});
    updateHud();
    setTimeout(()=>{if(state.running)nextRound();},420);
  }
}

function endGame(){
  state.running=false;
  state.locked=true;
  clearTimer();
  elOver.style.display='flex';
  elOver.innerHTML='<h3>时间到</h3><p>本局得分 '+state.score+' · 最高 '+state.best+'</p><button class="cm-btn cm-again" type="button">再来一局</button>';
  const again=elOver.querySelector('.cm-again');
  if(again)again.addEventListener('click',startGame);
}

function startGame(){
  clearTimer();
  state.score=0;state.round=0;state.timeLeft=100;state.running=true;state.locked=false;
  elOver.style.display='none';
  elOver.innerHTML='';
  updateHud();
  nextRound();
  state.timerId=setInterval(()=>{
    if(!state.running)return;
    state.timeLeft-=1;
    if(state.timeLeft<=0){state.timeLeft=0;updateHud();endGame();return;}
    updateHud();
  },300);
}

btnRestart.addEventListener('click',startGame);

function onKey(e){
  if(e.key>='1'&&e.key<='4'){
    const idx=Number(e.key)-1;
    const b=elOpts.querySelectorAll('.cm-opt')[idx];
    if(b&&!b.disabled){e.preventDefault();b.click();}
  }
}
document.addEventListener('keydown',onKey);

startGame();
}