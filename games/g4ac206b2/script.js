function init_g4ac206b2(container) {
const S=4;let grid=[];let score=0;let best=0;let over=false;let won=false;let keepGoing=false;let mergedMap=[];let addedMap=[];let timer=null;
try{best=parseInt(localStorage.getItem('gm2048_best')||'0',10)||0}catch(e){best=0}
const root=document.createElement('div');root.className='gm2048-root';
root.innerHTML='<div class="gm2048-head"><div class="gm2048-title">数字合成 2048</div><div class="gm2048-scores"><div class="gm2048-box"><b id="gm2048-score">0</b><span>分数</span></div><div class="gm2048-box"><b id="gm2048-best">0</b><span>最高</span></div></div></div><div class="gm2048-ctrl"><button class="gm2048-btn gm2048-primary" id="gm2048-restart">重新开始</button><button class="gm2048-btn" id="gm2048-undo">撤销一步</button></div><div class="gm2048-board" id="gm2048-board"><div class="gm2048-grid" id="gm2048-grid"></div><div class="gm2048-mask" id="gm2048-mask"></div></div><div class="gm2048-tip">方向键 / WASD 滑动方块，相同数字合并。手机可上下左右滑动。</div>';
container.appendChild(root);
const gridEl=root.querySelector('#gm2048-grid');
const boardEl=root.querySelector('#gm2048-board');
const maskEl=root.querySelector('#gm2048-mask');
const scoreEl=root.querySelector('#gm2048-score');
const bestEl=root.querySelector('#gm2048-best');
let history=[];
function makeGrid(){const g=[];for(let i=0;i<S;i++){const row=[];for(let j=0;j<S;j++){row.push(0)}g.push(row)}return g}
function cloneGrid(g){return g.map(r=>r.slice())}
function addTile(){const empty=[];for(let i=0;i<S;i++){for(let j=0;j<S;j++){if(grid[i][j]===0)empty.push([i,j])}}if(!empty.length)return;const p=empty[Math.floor(Math.random()*empty.length)];grid[p[0]][p[1]]=Math.random()<0.9?2:4;addedMap[p[0]][p[1]]=true}
function render(animatePop){gridEl.innerHTML='';for(let i=0;i<S;i++){for(let j=0;j<S;j++){const v=grid[i][j];const d=document.createElement('div');d.className='gm2048-cell';if(v===0){d.classList.add('gm2048-empty')}else{d.textContent=v;if(v<=2048){d.classList.add('gm2048-v'+v)}else{d.classList.add('gm2048-vbig')}if(addedMap[i]&&addedMap[i][j])d.classList.add('gm2048-new');if(animatePop&&mergedMap[i]&&mergedMap[i][j])d.classList.add('gm2048-pop')}gridEl.appendChild(d)}}scoreEl.textContent=score;bestEl.textContent=best}
function resetMaps(){mergedMap=[];addedMap=[];for(let i=0;i<S;i++){mergedMap.push(new Array(S).fill(false));addedMap.push(new Array(S).fill(false))}}
function slide(dir){if(over||(won&&!keepGoing))return;let moved=false;resetMaps();const before=cloneGrid(grid);const beforeScore=score;let line=[];const coords=[];let reverse=dir==='right'||dir==='down';let horizontal=dir==='left'||dir==='right';
for(let a=0;a<S;a++){line=[];coords=[];for(let b=0;b<S;b++){const idx=reverse?S-1-b:b;const i=horizontal?a:idx;const j=horizontal?idx:a;line.push(grid[i][j]);coords.push([i,j])}
const res=[];const resCoords=[];for(let k=0;k<line.length;k++){const val=line[k];if(val===0)continue;if(res.length&&res[res.length-1]===val){res[res.length-1]=val*2;score+=val*2;resCoords[resCoords.length-1].push(coords[k]);mergedMap[resCoords[resCoords.length-1][0][0]][resCoords[resCoords.length-1][0][1]]=true}else{res.push(val);resCoords.push([coords[k]])}}
let p=0;const newLine=new Array(S).fill(0);for(let k=0;k<res.length;k++){const pos=reverse?k:S-1-k;newLine[pos]=res[k]}for(let b=0;b<S;b++){const idx=reverse?S-1-b:b;const i=horizontal?a:idx;const j=horizontal?idx:a;grid[i][j]=newLine[b]}}
for(let i=0;i<S;i++){for(let j=0;j<S;j++){if(grid[i][j]!==before[i][j])moved=true}}
if(moved){history.push({grid:before,score:beforeScore});if(history.length>10)history.shift();addTile();if(best<score){best=score;try{localStorage.setItem('gm2048_best',String(best))}catch(e){}}render(true)}checkEnd()}
function hasMoves(){for(let i=0;i<S;i++){for(let j=0;j<S;j++){if(grid[i][j]===0)return true;if(i<S-1&&grid[i][j]===grid[i+1][j])return true;if(j<S-1&&grid[i][j]===grid[i][j+1])return true}}return false}
function checkEnd(){for(let i=0;i<S;i++){for(let j=0;j<S;j++){if(grid[i][j]>=2048&&!won){won=true;showMask('win');return}}}if(!hasMoves()){over=true;showMask('lose')}}
function showMask(type){maskEl.innerHTML='';const h=document.createElement('h3');const p=document.createElement('p');const btn=document.createElement('button');btn.className='gm2048-btn';if(type==='win'){h.className='gm2048-win';h.textContent='合成 2048！';p.textContent='分数 '+score+'，继续挑战更高数字？';btn.textContent='继续游戏';btn.onclick=()=>{keepGoing=true;maskEl.classList.remove('gm2048-show');confetti()} }else{h.className='gm2048-lose';h.textContent='游戏结束';p.textContent='最终分数 '+score+'，再来一局吧';btn.textContent='重新开始';btn.onclick=()=>initGame()}maskEl.appendChild(h);maskEl.appendChild(p);maskEl.appendChild(btn);maskEl.classList.add('gm2048-show')}
function confetti(){const colors=['#7c3aed','#06b6d4','#10b981','#f59e0b','#ef4444'];for(let i=0;i<26;i++){const c=document.createElement('div');c.className='gm2048-confetti';c.style.left=(Math.random()*100)+'%';c.style.background=colors[i%colors.length];c.style.animationDelay=(Math.random()*0.4)+'s';boardEl.appendChild(c);setTimeout(()=>{if(c.parentNode)c.parentNode.removeChild(c)},1900)}}
function initGame(){clearTimeout(timer);grid=makeGrid();score=0;over=false;won=false;keepGoing=false;history=[];resetMaps();addTile();addTile();render(false);maskEl.classList.remove('gm2048-show')}
function undo(){if(!history.length||over)return;const st=history.pop();grid=cloneGrid(st.grid);score=st.score;resetMaps();render(false)}
function onKey(e){const k=e.key;let dir=null;if(k==='ArrowLeft'||k==='a'||k==='A')dir='left';else if(k==='ArrowRight'||k==='d'||k==='D')dir='right';else if(k==='ArrowUp'||k==='w'||k==='W')dir='up';else if(k==='ArrowDown'||k==='s'||k==='S')dir='down';if(dir){e.preventDefault();slide(dir)}}
let touchX=0,touchY=0;
function onTouchStart(e){const t=e.touches[0];touchX=t.clientX;touchY=t.clientY}
function onTouchEnd(e){const t=e.changedTouches[0];const dx=t.clientX-touchX;const dy=t.clientY-touchY;if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;if(Math.abs(dx)>Math.abs(dy)){slide(dx>0?'right':'left')}else{slide(dy>0?'down':'up')}}
root.querySelector('#gm2048-restart').addEventListener('click',initGame);
root.querySelector('#gm2048-undo').addEventListener('click',undo);
document.addEventListener('keydown',onKey);
boardEl.addEventListener('touchstart',onTouchStart,{passive:true});
boardEl.addEventListener('touchend',onTouchEnd,{passive:true});
initGame()
}