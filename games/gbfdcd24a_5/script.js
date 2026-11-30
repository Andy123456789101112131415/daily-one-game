function init_gbfdcd24a_5(container) {
const size=4;let grid=[],score=0,best=0,over=false,won=false,tileMap={},tileId=0;
const board=container.querySelector('#g2048-board');
const tilesEl=container.querySelector('#g2048-tiles');
const gridEl=container.querySelector('#g2048-grid');
const scoreEl=container.querySelector('#g2048-score');
const bestEl=container.querySelector('#g2048-best');
const msg=container.querySelector('#g2048-msg');
const msgTitle=container.querySelector('#g2048-msg-title');
const msgText=container.querySelector('#g2048-msg-text');
const msgBtn=container.querySelector('#g2048-msg-btn');
const restartBtn=container.querySelector('#g2048-btn');
for(let i=0;i<size*size;i++){const c=document.createElement('div');c.className='g2048-cell';gridEl.appendChild(c)}
function emptyGrid(){const g=[];for(let r=0;r<size;r++){g.push([]);for(let c=0;c<size;c++)g[r].push(0)}return g}
function addRandom(){const empties=[];for(let r=0;r<size;r++)for(let c=0;c<size;c++)if(grid[r][c]===0)empties.push([r,c]);if(!empties.length)return null;const [r,c]=empties[Math.floor(Math.random()*empties.length)];const v=Math.random()<0.9?2:4;grid[r][c]=v;return {r,c,v,id:++tileId}}
function cellPos(r,c){const gap=8;const w=board.clientWidth-16;const cell=(w-gap*3)/4;return {left:c*(cell+gap),top:r*(cell+gap),size:cell}}
function render(newTiles){tilesEl.innerHTML='';tileMap={};for(let r=0;r<size;r++)for(let c=0;c<size;c++){const v=grid[r][c];if(!v)continue;const p=cellPos(r,c);const d=document.createElement('div');d.className='g2048-tile '+(v<=2048?'s'+v:'sbig');d.textContent=v;d.style.left=p.left+'px';d.style.top=p.top+'px';d.style.width=p.size+'px';d.style.height=p.size+'px';tilesEl.appendChild(d);tileMap[r+','+c]=d}if(newTiles&&newTiles.length){newTiles.forEach(t=>{const p=cellPos(t.r,t.c);const d=document.createElement('div');d.className='g2048-tile '+(t.v<=2048?'s'+t.v:'sbig')+' g2048-pop';d.textContent=t.v;d.style.left=p.left+'px';d.style.top=p.top+'px';d.style.width=p.size+'px';d.style.height=p.size+'px';tilesEl.appendChild(d)})}}
function updateScore(){scoreEl.textContent=score;if(score>best){best=score;bestEl.textContent=best}}
function canMove(){for(let r=0;r<size;r++)for(let c=0;c<size;c++){if(grid[r][c]===0)return true;if(c<size-1&&grid[r][c]===grid[r][c+1])return true;if(r<size-1&&grid[r][c]===grid[r+1][c])return true}return false}
function slide(row){const arr=row.filter(v=>v);for(let i=0;i<arr.length-1;i++){if(arr[i]===arr[i+1]){arr[i]*=2;score+=arr[i];if(arr[i]===2048&&!won)won=true;arr.splice(i+1,1)}}while(arr.length<size)arr.push(0);return arr}
function move(dir){if(over)return;let moved=false;const newTiles=[];const oldGrid=grid.map(r=>r.slice());if(dir==='left'||dir==='right'){for(let r=0;r<size;r++){let row=grid[r].slice();if(dir==='right')row.reverse();const res=slide(row);if(dir==='right')res.reverse();for(let c=0;c<size;c++){if(grid[r][c]!==res[c])moved=true;grid[r][c]=res[c]}}}else{for(let c=0;c<size;c++){let col=[];for(let r=0;r<size;r++)col.push(grid[r][c]);if(dir==='down')col.reverse();const res=slide(col);if(dir==='down')res.reverse();for(let r=0;r<size;r++){if(grid[r][c]!==res[r])moved=true;grid[r][c]=res[r]}}}
if(!moved)return;const added=addRandom();if(added)newTiles.push(added);updateScore();render(newTiles);if(won&&!over){over=true;showMsg('恭喜通关！','你合成了 2048！','继续挑战');}else if(!canMove()){over=true;showMsg('游戏结束','没有可移动的方块了','重新开始');}}
function showMsg(title,text,btnText){msgTitle.textContent=title;msgText.textContent=text;msgBtn.textContent=btnText;msg.classList.add('show')}
function hideMsg(){msg.classList.remove('show')}
function reset(){grid=emptyGrid();score=0;over=false;won=false;tileMap={};tileId=0;hideMsg();addRandom();addRandom();updateScore();render()}
function handleKey(e){const k=e.key;let dir=null;if(k==='ArrowLeft'||k==='a'||k==='A')dir='left';else if(k==='ArrowRight'||k==='d'||k==='D')dir='right';else if(k==='ArrowUp'||k==='w'||k==='W')dir='up';else if(k==='ArrowDown'||k==='s'||k==='S')dir='down';if(dir){e.preventDefault();move(dir)}}
let touchStartX=0,touchStartY=0;
function handleTouchStart(e){if(!e.touches.length)return;touchStartX=e.touches[0].clientX;touchStartY=e.touches[0].clientY}
function handleTouchEnd(e){if(!e.changedTouches.length)return;const dx=e.changedTouches[0].clientX-touchStartX;const dy=e.changedTouches[0].clientY-touchStartY;const absX=Math.abs(dx),absY=Math.abs(dy);if(Math.max(absX,absY)<20)return;if(absX>absY)move(dx>0?'right':'left');else move(dy>0?'down':'up')}
function handleResize(){render()}
document.addEventListener('keydown',handleKey);
board.addEventListener('touchstart',handleTouchStart,{passive:true});
board.addEventListener('touchend',handleTouchEnd,{passive:true});
window.addEventListener('resize',handleResize);
if(restartBtn)restartBtn.addEventListener('click',reset);
if(msgBtn)msgBtn.addEventListener('click',reset);
reset();
}