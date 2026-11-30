function gIce(day,door){
var N=7,round=0;
var s=hud([['r','лабиринт','1 / 3','info'],['m','ходы','0','info'],['p','лимит','—','bad']]);
function startRound(){
clearRound();
var cfg=ICE_MAZES[round],M=cfg.m,LIMIT=cfg.par;
var px=0,py=0,moves=0,done=false,hist=[];
s.set('r',(round+1)+' / 3');
s.set('m',0);
s.set('p',LIMIT);
var b=board();
var size=fit(N,N,{max:46,reserve:104});
var gr=mk('div','g-grid');
gr.style.gridTemplateColumns='repeat('+N+','+size+'px)';
gr.style.gap='3px';
b.appendChild(gr);
var cells=[];
for(var i=0;i<N*N;i++){
var d=mk('div','g-cell flat');
d.style.cssText='width:'+size+'px;height:'+size+'px;font-size:'+Math.floor(size*.56)+'px';
gr.appendChild(d); cells.push(d);
}
dpad(b,move);
arrowKeys(move);
var ctr=mk('div','g-row g-mt');
var undo=btn('Отменить','g-sm ghost'); undo.style.flex='1';
var reset=btn('Заново','g-sm ghost'); reset.style.flex='1';
ctr.appendChild(undo); ctr.appendChild(reset);
b.appendChild(ctr);
bind(undo,'click',function(){
if(!hist.length||done) return;
var p=hist.pop();
px=p[0]; py=p[1]; moves--;
s.set('m',moves); render(); say('');
});
bind(reset,'click',function(){
if(done) return;
px=0; py=0; moves=0; hist.length=0;
s.set('m',0); render(); say('');
});
function move(dx,dy){
if(done) return;
if(moves>=LIMIT){ say('Лимит исчерпан','bad'); return; }
var nx=px,ny=py;
for(;;){
var tx=nx+dx,ty=ny+dy;
if(tx<0||tx>=N||ty<0||ty>=N||M[ty][tx]===1) break;
nx=tx; ny=ty;
}
if(nx===px&&ny===py){ say('Стена','warn'); return; }
hist.push([px,py]);
px=nx; py=ny; moves++;
s.set('m',moves); render();
if(M[py][px]===2){
done=true; say('Пройдено!','ok');
if(round>=2) gameTimeout(function(){ finishDay(day,door); },800);
else nextBtn(stage,function(){ round++; startRound(); });
return;
}
if(moves>=LIMIT) say('Лимит исчерпан','bad');
else say('');
}
function render(){
cells.forEach(function(d,i){
var x=i%N,y=Math.floor(i/N),v=M[y][x];
d.style.background=v===1?'#374151':(v===2?'#064e3b':'#111827');
if(x===px&&y===py) d.textContent='🦌';
else if(v===1) d.textContent='🧊';
else if(v===2) d.textContent='🎄';
else d.textContent='';
});
}
render(); say('');
}
startRound();
}
/* 9 — сосуды */
