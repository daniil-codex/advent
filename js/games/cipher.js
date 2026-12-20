function gCipher(day,door){
var LEVELS = [
    {
        w:4,h:5,
        blocks:[
            {id:1,x:0,y:1,w:2,h:2,big:1,color:'#ef4444'},
            {id:2,x:1,y:3,w:1,h:2,color:'#3b82f6'},
            {id:3,x:0,y:0,w:2,h:1,color:'#8b5cf6'},
            {id:4,x:2,y:0,w:2,h:1,color:'#8b5cf6'},
            {id:5,x:2,y:1,w:2,h:1,color:'#8b5cf6'},
            {id:6,x:0,y:3,w:1,h:1,color:'#f59e0b'},
            {id:7,x:0,y:4,w:1,h:1,color:'#f59e0b'},
            {id:8,x:2,y:4,w:1,h:1,color:'#10b981'},
            {id:9,x:3,y:4,w:1,h:1,color:'#10b981'}
        ]
    },
    {
        w:4,h:5,
        blocks:[
            {id:1,x:1,y:1,w:2,h:2,big:1,color:'#ef4444'},
            {id:2,x:0,y:0,w:1,h:2,color:'#3b82f6'},
            {id:3,x:3,y:3,w:1,h:2,color:'#3b82f6'},
            {id:4,x:1,y:0,w:2,h:1,color:'#8b5cf6'},
            {id:5,x:1,y:4,w:2,h:1,color:'#8b5cf6'},
            {id:6,x:3,y:0,w:1,h:1,color:'#f59e0b'},
            {id:7,x:3,y:1,w:1,h:1,color:'#f59e0b'},
            {id:8,x:3,y:2,w:1,h:1,color:'#10b981'},
            {id:9,x:2,y:3,w:1,h:1,color:'#10b981'}
        ]
    },
    {
        w:4,h:5,
        blocks:[
            {id:1,x:1,y:0,w:2,h:2,big:1,color:'#ef4444'},
            {id:2,x:3,y:1,w:1,h:2,color:'#3b82f6'},
            {id:3,x:0,y:2,w:1,h:2,color:'#3b82f6'},
            {id:4,x:1,y:2,w:1,h:2,color:'#3b82f6'},
            {id:5,x:3,y:3,w:1,h:2,color:'#3b82f6'},
            {id:6,x:0,y:4,w:2,h:1,color:'#8b5cf6'},
            {id:7,x:2,y:3,w:1,h:1,color:'#f59e0b'},
            {id:8,x:3,y:0,w:1,h:1,color:'#f59e0b'},
            {id:9,x:2,y:4,w:1,h:1,color:'#10b981'}
        ]
    }
];
var round=0;
var s=hud([['r','уровень','1 / 3','info'],['m','ходы','0','info']]);
function startRound(){
clearRound();
var L=LEVELS[round],W=L.w,H=L.h;
var blocks=L.blocks.map(function(b){ return {id:b.id,x:b.x,y:b.y,w:b.w,h:b.h,big:!!b.big,color:b.color}; });
var moves=0,sel=null,done=false;
s.set('r',(round+1)+' / '+LEVELS.length);
s.set('m',0);
var b=board();
var cs=fit(W,H,{max:80,gap:0,reserve:80});
var wrap=mk('div');
wrap.style.cssText='position:relative;width:'+(W*cs)+'px;height:'+(H*cs)+'px;margin:0 auto;background:#111827;border:2px solid #374151;border-radius:12px;overflow:hidden;touch-action:none;';
b.appendChild(wrap);
var exitLine = mk('div');
exitLine.style.cssText =
    'position:absolute;bottom:0;left:'+cs+'px;'+
    'width:'+(cs*2)+'px;height:5px;'+
    'background:#fbbf24;z-index:20;'+
    'border-radius:4px;pointer-events:none;';

wrap.appendChild(exitLine);

var exitLabel = mk('div');
exitLabel.style.cssText =
    'width:'+(cs*2)+'px;margin:4px auto 0;'+
    'text-align:center;color:#fbbf24;'+
    'font-size:14px;font-weight:bold;';

exitLabel.innerHTML = 'ВЫХОД';
b.appendChild(exitLabel);
var grid=mk('div');
grid.style.cssText='position:absolute;inset:0;display:grid;grid-template-columns:repeat('+W+','+cs+'px);grid-auto-rows:'+cs+'px;';
for(var i=0;i<W*H;i++){
var c=mk('div');
c.style.cssText='border:1px solid #1f2937;';
if(i>=W*(H-1)+1 && i<=W*(H-1)+2){
c.style.background='rgba(251,191,36,.12)';
}
grid.appendChild(c);
}
wrap.appendChild(grid);
var nodes={};
blocks.forEach(function(bl){
var e=mk('div');
e.style.cssText='position:absolute;left:'+(bl.x*cs+2)+'px;top:'+(bl.y*cs+2)+'px;width:'+(bl.w*cs-4)+'px;height:'+(bl.h*cs-4)+'px;border-radius:8px;background:'+bl.color+';display:flex;align-items:center;justify-content:center;cursor:pointer;transition:left .15s,top .15s,box-shadow .15s;font-weight:bold;color:#fff;font-size:'+Math.floor(cs*.32)+'px;box-shadow:inset 0 -4px 0 rgba(0,0,0,.25);';
if(bl.big){
e.innerHTML='<i class="fa-solid fa-sleigh" style="font-size:'+Math.floor(cs*.45)+'px"></i>';
}else{
e.textContent=bl.id;
}
bind(e,'click',function(){
if(done) return;
sel=bl;
render();
});
wrap.appendChild(e);
bl.el=e;
});
function occupied(bl,nx,ny){
var occ={};
blocks.forEach(function(o){
if(o===bl) return;
for(var y=o.y;y<o.y+o.h;y++)for(var x=o.x;x<o.x+o.w;x++) occ[y*W+x]=1;
});
for(var y=ny;y<ny+bl.h;y++)for(var x=nx;x<nx+bl.w;x++){
if(x<0||x>=W||y<0||y>=H) return true;
if(occ[y*W+x]) return true;
}
return false;
}
function move(dx,dy){
if(done||!sel) return;
var nx=sel.x+dx,ny=sel.y+dy;
if(occupied(sel,nx,ny)){ say('Не протолкнуть','warn'); return; }
sel.x=nx; sel.y=ny; moves++;
s.set('m',moves);
render();
if(sel.big&&sel.y===H-2&&sel.x===1){
done=true;
say('Сани выехали!','ok');
if(round>=LEVELS.length-1) gameTimeout(function(){ finishDay(day,door); },850);
else nextBtn(stage,function(){ round++; startRound(); });
}
}
dpad(b,move);
arrowKeys(move);
var ctr=mk('div','g-row g-mt');
var reset=btn('Заново','g-sm ghost'); reset.style.flex='1';
ctr.appendChild(reset);
b.appendChild(ctr);
bind(reset,'click',function(){ if(done) return; startRound(); });
function render(){
blocks.forEach(function(bl){
bl.el.style.left=(bl.x*cs+2)+'px';
bl.el.style.top=(bl.y*cs+2)+'px';
bl.el.style.boxShadow=(sel===bl?'0 0 0 3px #fbbf24,inset 0 -4px 0 rgba(0,0,0,.25)':'inset 0 -4px 0 rgba(0,0,0,.25)');
});
}
render(); say('Нажми на блок, чтобы выбрать, и двигай его стрелками или кнопками. Выведи сани к золотым клеткам внизу.');
}
startRound();
}