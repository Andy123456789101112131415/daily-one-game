function init_g7836f25a_9(container) {
var size=4,grid=[],score=0,best=0,over=false,tiles=[];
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
function pos(i){var gap=8;var w=(gridEl.clientWidth-gap*(size-1))/size;var x=(i%size)*(w+gap);var y=Math.floor(i/size)*(w+gap);return {x:x,y:y,w:w}}
function renderCells(){gridEl.innerHTML='';for(var i=0;i<size*size;i++){var p=pos(i);var c=document.createElement('div');c.className='m2048-cell';c.style.left=p.x+'px';c.style.top=p.y+'px';c.style.width=p.w+'px';c.style.height=p.w+'px';gridEl.appendChild(c)}}
function renderTiles(newIdx,mergedIdx){var old=gridEl.querySelectorAll('.m2048-tile');for(var k=0;k<old.length;k++){old[k].remove()}
for(var i=0;i<size*size;i++){if(!grid[i])continue;var p=pos(i);var t=document.createElement('div');t.className='m2048-tile';var v=grid[i];var col=colors[v]||['#e0e7ff','#7c3aed'];t.style.left=p.x+'px';t.style.top=p.y+'px';t.style.width=p.w+'px';t.style.height=p.w+'px';t.style.background=col[0];t.style.color=col[1];var fs=Math.max(12,Math.floor(p.w*(v>=1024?0.3:v>=128?0.36:0.44)));t.style.fontSize=fs+'px';t.textContent=v;if(newIdx===i){t.classList.add('new')}else if(mergedIdx&&mergedIdx.indexOf(i)>=0){t.classList.add('merged')}gridEl.appendChild(t)}}
function emptyIdx(){var r=[];for(var i=0;i<size*size;i++){if(!grid[i])r.push(i)}return r}
function addRandom(){var e=emptyIdx();if(!e.length)return -1;var i=e[Math.floor(Math.random()*e.length)];grid[i]=Math.random()<0.9?2:4;return i}
function slide(dir){var merged=[];var moved=false;var newGrid=[];for(var i=0;i<size*size;i++)newGrid[i]=0;
var lines=[];
for(var r=0;r<size;r++){var line=[];for(var c=0;c<size;c++){var idx;if(dir==='left')idx=r*size+c;else if(dir==='right')idx=r*size+(size-1-c);else if(dir==='up')idx=c*size+r;else idx=(size-1-c)*size+r;line.push({v:grid[idx],i:idx})}lines.push(line)}
for(var li=0;li<lines.length;li++){var line=lines[li];var vals=[];for(var j=0;j<line.length;j++){if(line[j].v)vals.push(line[j])}var res=[];var k=0;while(k<vals.length){if(k+1<vals.length&&vals[k].v===vals[k+1].v){var nv=vals[k].v*2;res.push({v:nv,merge:true});score+=nv;merged.push(true);k+=2}else{res.push({v:vals[k].v,merge:false});k++}}
for(var m=0;m<line.length;m++){var cell=line[m];var val=m<res.length?res[m].v:0;if(val!==cell.v)moved=true;if(val)newGrid[cell.i]=val}}
grid=newGrid;return {moved:moved,merged:merged}}
function checkOver(){if(emptyIdx().length)return false;for(var r=0;r<size;r++){for(var c=0;c<size;c++){var v=grid[r*size+c];if(c<size-1&&grid[r*size+c+1]===v)return false;if(r<size-1&&grid[(r+1)*size+c]===v)return false}}return true}
function doMove(dir){if(over)return;var res=slide(dir);if(!res.moved)return;var ni=addRandom();renderTiles(ni);updateScore();if(checkOver()){over=true;showOver()}else if(grid.indexOf(2048)>=0&&!window.m2048win){window.m2048win=true;showWin()}}
function showOver(){var d=document.createElement('div');d.className='m2048-over';d.innerHTML='<h3>游戏结束</h3><p>得分 '+score+' 分</p>';var b=document.createElement('button');b.className='m2048-btn';b.textContent='再来一局';b.onclick=function(){newGame()};d.appendChild(b);board.appendChild(d)}
function showWin(){var d=document.createElement('div');d.className='m2048-over';d.innerHTML='<h3>达成 2048!</h3><p>继续挑战更高分</p>';var b=document.createElement('button');b.className='m2048-btn';b.textContent='继续';b.onclick=function(){d.remove()};d.appendChild(b);board.appendChild(d)}
function newGame(){window.m2048win=false;over=false;score=0;grid=[];for(var i=0;i<size*size;i++)grid[i]=0;gridEl.innerHTML='';var old=board.querySelector('.m2048-over');if(old)old.remove();renderCells();addRandom();addRandom();renderTiles();updateScore()}
function keyHandler(e){var k=e.key;var dir=null;if(k==='ArrowLeft'||k==='a'||k==='A')dir='left';else if(k==='ArrowRight'||k==='d'||k==='D')dir='right';else if(k==='ArrowUp'||k==='w'||k==='W')dir='up';else if(k==='ArrowDown'||k==='s'||k==='S')dir='down';if(dir){e.preventDefault();doMove(dir)}}
var sx=0,sy=0;
board.addEventListener('touchstart',function(e){var t=e.touches[0];sx=t.clientX;sy=t.clientY},{passive:true});
board.addEventListener('touchend',function(e){var t=e.changedTouches[0];var dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)<20&&Math.abs(dy)<20)return;if(Math.abs(dx)>Math.abs(dy)){doMove(dx>0?'right':'left')}else{doMove(dy>0?'down':'up')}},{passive:true});
wrap.addEventListener('keydown',keyHandler);
btnR.addEventListener('click',newGame);
window.addEventListener('resize',function(){renderCells();renderTiles()});
newGame()
}