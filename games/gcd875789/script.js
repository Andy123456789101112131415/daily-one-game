function init_gcd875789(container) {
let numbers=[],nextNum=1,total=0,timeLeft=60,timerId=null,started=false,score=0,baseTime=60;
const root=container;
root.innerHTML='<div class="nt-root"><div class="nt-header"><div class="nt-title"><svg viewBox="0 0 28 28"><circle cx="9" cy="9" r="7" fill="#7c3aed"/><text x="9" y="12" text-anchor="middle" font-size="9" fill="#fff" font-weight="bold">1</text><circle cx="20" cy="20" r="7" fill="#06b6d4"/><text x="20" y="23" text-anchor="middle" font-size="9" fill="#fff" font-weight="bold">2</text></svg>数字连点</div><div class="nt-stats"><span>得分 <b class="nt-score">0</b></span><span>时间 <b class="nt-time">60</b>s</span></div></div><div class="nt-board"><div class="nt-overlay nt-start-overlay"><h2>数字连点</h2><p>按 1,2,3… 顺序点击数字</p><p>限时 60 秒，点错会扣分</p><button class="nt-btn nt-start-btn">开始游戏</button></div></div><div class="nt-timebar"><div class="nt-timebar-in"></div></div><div class="nt-footer"><div class="nt-progress">进度 <b class="nt-progress-text">0/0</b></div><button class="nt-reset"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 4v6h6M23 20v-6h-6"/><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"/></svg>重来</button></div></div>';
const board=root.querySelector('.nt-board');
const scoreEl=root.querySelector('.nt-score');
const timeEl=root.querySelector('.nt-time');
const progressEl=root.querySelector('.nt-progress-text');
const timeBar=root.querySelector('.nt-timebar-in');
const startOverlay=root.querySelector('.nt-start-overlay');
const startBtn=root.querySelector('.nt-start-btn');
const resetBtn=root.querySelector('.nt-reset');
const colors=['#7c3aed','#06b6d4','#10b981','#f59e0b','#ef4444','#8b5cf6','#14b8a6','#f97316'];
function shuffle(arr){for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=arr[i];arr[i]=arr[j];arr[j]=t;}return arr;}
function clearTimer(){if(timerId!==null){clearInterval(timerId);timerId=null;}}
function clearBoard(){board.querySelectorAll('.nt-num').forEach(el=>el.remove());}
function updateTimeUI(){timeEl.textContent=Math.max(0,timeLeft);const pct=baseTime>0?Math.max(0,Math.min(100,timeLeft/baseTime*100)):0;timeBar.style.width=pct+'%';}
function generateNumbers(){const w=board.clientWidth||600,h=board.clientHeight||420;const count=Math.min(20,Math.max(10,Math.floor(w*h/1800)));numbers=shuffle(Array.from({length:count},(_,i)=>i+1));total=count;nextNum=1;score=0;scoreEl.textContent='0';progressEl.textContent='0/'+total;}
function layoutNumbers(){const w=board.clientWidth||600,h=board.clientHeight||420;const pad=30;const size=44;const maxX=Math.max(pad,w-pad-size);const maxY=Math.max(pad,h-pad-size);const placed=[];numbers.forEach(num=>{let x=pad,y=pad,tries=0;do{x=pad+Math.random()*Math.max(0,maxX-pad);y=pad+Math.random()*Math.max(0,maxY-pad);tries++;}while(tries<200&&placed.some(p=>Math.hypot(p.x-x,p.y-y)<size*1.1));placed.push({x,y});const btn=document.createElement('button');btn.type='button';btn.className='nt-num';btn.textContent=num;btn.dataset.num=num;btn.style.left=x+'px';btn.style.top=y+'px';btn.style.background=colors[(num-1)%colors.length];btn.addEventListener('click',()=>handleClick(btn,num));board.appendChild(btn);});}
function handleClick(btn,num){if(!started)return;if(num===nextNum){btn.classList.add('nt-done');score+=10;scoreEl.textContent=score;nextNum++;progressEl.textContent=(nextNum-1)+'/'+total;if(nextNum>total){endGame(true);}}else{score=Math.max(0,score-5);scoreEl.textContent=score;btn.classList.add('nt-wrong');setTimeout(()=>btn.classList.remove('nt-wrong'),300);}}
function endGame(win){started=false;clearTimer();const overlay=document.createElement('div');overlay.className='nt-overlay nt-end-overlay';overlay.innerHTML='<h2>'+(win?'挑战成功！':'时间到！')+'</h2><p>最终得分：'+score+'</p><p>完成进度：'+(nextNum-1)+'/'+total+'</p><button class="nt-btn nt-again-btn">再玩一次</button>';board.appendChild(overlay);overlay.querySelector('.nt-again-btn').addEventListener('click',()=>{overlay.remove();startGame();});}
function startGame(){clearTimer();clearBoard();const oldOverlay=board.querySelector('.nt-end-overlay');if(oldOverlay)oldOverlay.remove();if(startOverlay)startOverlay.style.display='none';started=true;timeLeft=baseTime;updateTimeUI();generateNumbers();layoutNumbers();timerId=setInterval(()=>{timeLeft--;updateTimeUI();if(timeLeft<=0){endGame(false);}},1000);}
function resetGame(){clearTimer();started=false;clearBoard();const oldOverlay=board.querySelector('.nt-end-overlay');if(oldOverlay)oldOverlay.remove();numbers=[];nextNum=1;total=0;score=0;timeLeft=baseTime;scoreEl.textContent='0';progressEl.textContent='0/0';updateTimeUI();if(startOverlay)startOverlay.style.display='flex';}
if(startBtn)startBtn.addEventListener('click',startGame);
if(resetBtn)resetBtn.addEventListener('click',resetGame);
updateTimeUI();
}