function init_g7836f25a_9(container) {
var size=4,grid=[],score=0,best=0,over=false,won=false;
var colors={2:['#ede9fe','#7c3aed'],4:['#cffafe','#06b6d4'],8:['#d1fae5','#10b981'],16:['#fef3c7','#f59e0b'],32:['#fee2e2','#ef4444'],64:['#f3e8ff','#7c3aed'],128:['#ccfbf1','#06b6d4'],256:['#dcfce7','#10b981'],512:['#fef9c3','#f59e0b'],1024:['#ffe4e6','#ef4444'],2048:['#e0e7ff','#7c3aed']};
var wrap=document.createElement('div');wrap.className='m2048-wrap';
var head=document.createElement('div');head.className='m2048-head';
var title=document.createElement('div');title.className='m2048-title';title.textContent='数字合并 2048';
var scores=document.createElement('div');scores.className='m2048-scores';
var boxS=document.createElement('div');boxS.className='m2048-box';boxS.innerHTML='<span>分数</span><b>0</b>';
var boxB=document.createElement('div');boxB.className='m2048-box';boxB.innerHTML='<span>最高</span><b>0</b>';
var btnR=document.createElement('button');btnR.className='m2048-btn';btnR.textContent='重来';
scores.appendChild(boxS);scores.appendChild(boxB);
head.appendChild(title);head.appendChild(scores);head.appendChild(btnR);
var board=document.createElement('div');board.className='m2048-board';
var gridEl=document.createElement('div');gridEl.className='m2048-grid';
board.appendChild(gridEl);
var tip=document.createElement('div');tip.className='m2048-tip';tip.textContent='方向键或WASD滑动合并 · 手机可滑动屏幕';
wrap.appendChild(head);wrap.appendChild(board);wrap.appendChild(tip);
container.appendChild(wrap);
function pad(n){return n<10?'0'+n:''+n}
function fmt(n){return n>=100000?(n/1000).toFixed(0)+'k':''+n}
function updateScore(){boxS.querySelector('b').textContent=fmt(score);if(score>best){best=score}boxB.querySelector('b').textContent=fmt(best)}
function pos(i){var gap=8;var cw=gridEl.clientWidth||0;var w=(cw-gap*(size-1))/size;if(w<0)w=0;var x=(i%size)*(w+gap);var y=Math.floor(i/size)*(w+gap);return {x:x,y:y,w:w}}
function renderCells(){gridEl.innerHTML='';for(var i=0;i<size*size;i++){var p=pos(i);var c=document.createElement('div');c.className='m2048-cell';c.style.left=p.x+'px';c.style.top=p.y+'px';c.style.width=p.w+'px';c.style.height=p.w+'px';gridEl.appendChild(c)}}
function renderTiles(newIdx,mergedIdx){var old=gridEl.querySelectorAll('.m2048-tile');for(var k=0;k<old.length;k++){old[k].remove()}
for(var i=0;i<size*size;i++){if(!grid[i])continue;var p=pos(i);var t=document.createElement('div');t.className='m2048-tile';var v=grid[i];var col=colors[v]||['#e0e7ff','#7c3aed'];t.style.left=p.x+'px';t.style.top=p.y+'px';t.style.width=p.w+'px';t.style.height=p.w+'px';t.style.background=col[0];t.style.color=col[1];var fs=Math.max(12,Math.floor(p.w*(v>=1024?0.3:v>=128?0.36:0.44)));t.style.fontSize=fs+'px';t.textContent=v;if(newIdx===i){t.classList.add('new')}else if(mergedIdx&&mergedIdx.indexOf(i)>=0){t.classList.add('merged')}gridEl.appendChild(t)}}
function emptyIdx(){var r=[];for(var i=0;i<size*size;i++){if(!grid[i])r.push(i)}return r}
function addRandom(){var e=emptyIdx();if(!e.length)return -1;var i=e[Math.floor(Math.random()*e.length)];grid[i]=Math.random()<0.9?2:4;return i}
function canMove(){if(emptyIdx().length)return true;for(var r=0;r<size;r++){for(var c=0;c<size;c++){var v=grid[r*size+c];if(c<size-1&&v===grid[r*size+c+1])return true;if(r<size-1&&v===grid[(r+1)*size+c])return true}}return false}
function slide(line){var arr=line.filter(function(v){return v});var res=[],merged=[];for(var i=0;i<arr.length;i++){if(i<arr.length-1&&arr[i]===arr[i+1]){var nv=arr[i]*2;res.push(nv);merged.push(nv);score+=nv;if(nv===2048)won=true;i++}else{res.push(arr[i])}}while(res.length<size)res.push(0);return {line:res,merged:merged}}
function move(dir){if(over)return;var moved=false;var mergedVals=[];var newGrid=grid.slice();for(var i=0;i<size;i++){var line=[];for(var j=0;j<size;j++){var idx;if(dir==='left')idx=i*size+j;else if(dir==='right')idx=i*size+(size-1-j);else if(dir==='up')idx=j*size+i;else idx=(size-1-j)*size+i;line.push(grid[idx])}var r=slide(line);for(var j=0;j<size;j++){var idx2;if(dir==='left')idx2=i*size+j;else if(dir==='right')idx2=i*size+(size-1-j);else if(dir==='up')idx2=j*size+i;else idx2=(size-1-j)*size+i;if(newGrid[idx2]!==r.line[j])moved=true;newGrid[idx2]=r.line[j]}for(var m=0;m<r.merged.length;m++)mergedVals.push(r.merged[m])}
if(!moved)return;grid=newGrid;var ni=addRandom();renderTiles(ni,null);updateScore();if(!canMove()){over=true;showOver()}}
function showOver(){var o=document.createElement('div');o.className='m2048-over';var p=document.createElement('p');p.textContent=won?'恭喜达成 2048！':'游戏结束';var b=document.createElement('button');b.className='m2048-btn';b.textContent='再来一局';b.addEventListener('click',reset);o.appendChild(p);o.appendChild(b);board.appendChild(o)}
function reset(){over=false;won=false;score=0;grid=[];for(var i=0;i<size*size;i++)grid.push(0);var o=board.querySelector('.m2048-over');if(o)o.remove();addRandom();addRandom();renderCells();renderTiles(-1,null);updateScore()}
function keyHandler(e){var k=e.key;var dir=null;if(k==='ArrowLeft'||k==='a'||k==='A')dir='left';else if(k==='ArrowRight'||k==='d'||k==='D')dir='right';else if(k==='ArrowUp'||k==='w'||k==='W')dir='up';else if(k==='ArrowDown'||k==='s'||k==='S')dir='down';if(dir){e.preventDefault();move(dir)}}
document.addEventListener('keydown',keyHandler);
var sx=0,sy=0,touching=false;
board.addEventListener('touchstart',function(e){if(e.touches.length!==1)return;touching=true;sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
board.addEventListener('touchend',function(e){if(!touching)return;touching=false;var t=e.changedTouches[0];if(!t)return;var dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)<20&&Math.abs(dy)<20)return;if(Math.abs(dx)>Math.abs(dy))move(dx>0?'right':'left');else move(dy>0?'down':'up')},{passive:true});
btnR.addEventListener('click',reset);
window.addEventListener('resize',function(){renderCells();renderTiles(-1,null)});
reset();
}