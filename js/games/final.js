function gFinal(day,door){
var ROUNDS=[
{items:[
{id:'tree',icon:'fa-tree',color:'#10b981',label:'Ёлка'},
{id:'star',icon:'fa-star',color:'#fbbf24',label:'Звезда'},
{id:'gifts',icon:'fa-gift',color:'#ef4444',label:'Подарки'},
{id:'clock',icon:'fa-clock',color:'#3b82f6',label:'Куранты'},
{id:'salute',icon:'fa-wand-magic-sparkles',color:'#ec4899',label:'Салют'}],
clues:[
{t:'Салют — последним',f:function(p){ return p.salute===4; }},
{t:'Ёлка зажигается первой',f:function(p){ return p.tree===0; }},
{t:'Звезда — сразу после ёлки',f:function(p){ return p.star===p.tree+1; }},
{t:'Подарки раньше курантов',f:function(p){ return p.gifts<p.clock; }}]},
{items:[
{id:'garland',icon:'fa-lightbulb',color:'#f59e0b',label:'Гирлянда'},
{id:'candles',icon:'fa-fire',color:'#f97316',label:'Свечи'},
{id:'tree',icon:'fa-tree',color:'#10b981',label:'Ёлка'},
{id:'star',icon:'fa-star',color:'#fbbf24',label:'Звезда'},
{id:'chimes',icon:'fa-bell',color:'#8b5cf6',label:'Куранты'},
{id:'salute',icon:'fa-wand-magic-sparkles',color:'#ec4899',label:'Салют'}],
clues:[
{t:'Салют завершает праздник',f:function(p){ return p.salute===5; }},
{t:'Куранты прямо перед салютом',f:function(p){ return p.chimes===p.salute-1; }},
{t:'Звезда — сразу после ёлки',f:function(p){ return p.star===p.tree+1; }},
{t:'Свечи раньше ёлки, но не первыми',f:function(p){ return p.candles<p.tree&&p.candles!==0; }},
{t:'Гирлянда раньше свечей',f:function(p){ return p.garland<p.candles; }}]},
{items:[
{id:'sled',icon:'fa-sleigh',color:'#ef4444',label:'Сани'},
{id:'mail',icon:'fa-envelope',color:'#38bdf8',label:'Письмо'},
{id:'dress',icon:'fa-shirt',color:'#a78bfa',label:'Костюм'},
{id:'boots',icon:'fa-shoe-prints',color:'#f59e0b',label:'Сапоги'},
{id:'bag',icon:'fa-sack-dollar',color:'#10b981',label:'Мешок'},
{id:'door',icon:'fa-door-open',color:'#ec4899',label:'Выход'}],
clues:[
{t:'Сани — не первыми и не последними',f:function(p){ return p.sled>0&&p.sled<5; }},
{t:'Письмо ровно посередине (3-е)',f:function(p){ return p.mail===2; }},
{t:'Костюм сразу перед сапогами',f:function(p){ return p.boots===p.dress+1; }},
{t:'Мешок позже саней, но раньше выхода',f:function(p){ return p.bag>p.sled&&p.bag<p.door; }},
{t:'Выход — последним',f:function(p){ return p.door===5; }}]},
{items:[
{id:'snow',icon:'fa-snowflake',color:'#38bdf8',label:'Снег'},
{id:'ice',icon:'fa-icicles',color:'#60a5fa',label:'Лёд'},
{id:'fog',icon:'fa-smog',color:'#94a3b8',label:'Туман'},
{id:'wind',icon:'fa-wind',color:'#a78bfa',label:'Ветер'},
{id:'frost',icon:'fa-temperature-low',color:'#22d3ee',label:'Мороз'},
{id:'blizzard',icon:'fa-wind',color:'#e2e8f0',label:'Вьюга'},
{id:'thaw',icon:'fa-sun',color:'#fbbf24',label:'Оттепель'}],
clues:[
{t:'Оттепель — строго последняя',f:function(p){ return p.thaw===6; }},
{t:'Вьюга прямо перед оттепелью',f:function(p){ return p.blizzard===p.thaw-1; }},
{t:'Снег идёт первым',f:function(p){ return p.snow===0; }},
{t:'Лёд сразу после снега',f:function(p){ return p.ice===p.snow+1; }},
{t:'Мороз раньше ветра, но после тумана',f:function(p){ return p.frost>p.fog&&p.frost<p.wind; }},
{t:'Ветер где-то в середине (4-й или 5-й)',f:function(p){ return p.wind===3||p.wind===4; }}]}
];
var round=0;
var s=hud([['r','раунд','1 / 4','info']]);
function boom(host){
host.style.position='relative';
for(var i=0;i<14;i++){
var sp=mk('span','fw',pick(['🎆','✨','🎇','⭐']));
sp.style.left=ri(4,88)+'%';
sp.style.top=ri(4,80)+'%';
sp.style.fontSize=ri(18,32)+'px';
sp.style.animationDelay=(i*70)+'ms';
host.appendChild(sp);
}
}
function startRound(){
clearRound();
var cfg=ROUNDS[round],order=[],done=false;
s.set('r',(round+1)+' / '+ROUNDS.length);
var b=board();
var track=mk('div','g-row');
track.style.gap='6px';
b.appendChild(track);
var slots=[];
cfg.items.forEach(function(it,k){
var d=mk('div');
d.style.cssText='width:50px;height:60px;border:1px dashed #374151;border-radius:10px;background:#111827;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;cursor:pointer;transition:.15s';
d.innerHTML='<span style="font-size:.65rem;color:#94a3b8">'+(k+1)+'</span><span class="ic" style="font-size:1.25rem"></span>';
bind(d,'click',function(){
if(done||!order[k]) return;
order.splice(k,1);
resetStatuses();
render();
});
track.appendChild(d);
slots.push(d);
});
var pool=mk('div','g-row g-mt');
b.appendChild(pool);
var chips={};
shuffle(cfg.items).forEach(function(it){
var t=chip('<i class="fa-solid '+it.icon+'" style="color:'+it.color+'"></i> '+it.label);
t.style.fontSize='.86rem';
bind(t,'click',function(){
if(done||order.indexOf(it.id)>=0||order.length>=cfg.items.length) return;
order.push(it.id);
resetStatuses();
render();
});
pool.appendChild(t);
chips[it.id]=t;
});
var clueWrap=mk('div');
clueWrap.style.cssText='display:flex;flex-direction:column;gap:5px;margin-top:8px';
b.appendChild(clueWrap);
var clueNodes=cfg.clues.map(function(c){
var d=mk('div','clue-card','<i class="fa-solid fa-circle-question" style="color:#94a3b8"></i><span>'+c.t+'</span>');
clueWrap.appendChild(d);
return d;
});
var r2=mk('div','g-row g-mt');
var reset=btn('Сбросить','g-sm ghost'); reset.style.flex='1';
var go=btn('Проверить','g-sm warm'); go.style.flex='2'; go.disabled=true;
r2.appendChild(reset); r2.appendChild(go);
b.appendChild(r2);
bind(reset,'click',function(){
if(done) return;
order=[];
resetStatuses();
render();
});
bind(go,'click',function(){
if(done||order.length!==cfg.items.length) return;
var pos={};
order.forEach(function(id,k){ pos[id]=k; });
var allOk=true;
cfg.clues.forEach(function(c,k){
var good=c.f(pos);
if(!good) allOk=false;
clueNodes[k].classList.toggle('ok',good);
clueNodes[k].classList.toggle('bad',!good);
var ic=clueNodes[k].querySelector('i');
ic.className='fa-solid '+(good?'fa-circle-check':'fa-circle-xmark');
ic.style.color=good?'#10b981':'#ef4444';
});
if(allOk){
done=true;
go.style.display='none';
if(round>=ROUNDS.length-1){
say('Новый год зажжён!','ok');
boom(b);
b.appendChild(mk('div','','<h2 style="color:#fbbf24;font-size:1.4rem;margin:10px 0 4px">С Новым Годом!</h2>'));
gameTimeout(function(){ finishDay(day,door); },1500);
} else {
say('Порядок верный!','ok');
nextBtn(stage,function(){ round++; startRound(); });
}
} else {
track.style.animation='shake .4s ease';
gameTimeout(function(){ if(alive(track)) track.style.animation=''; },400);
say('Не все подсказки сошлись','bad');
}
});
function resetStatuses(){
clueNodes.forEach(function(d){
d.classList.remove('ok','bad');
var ic=d.querySelector('i');
ic.className='fa-solid fa-circle-question';
ic.style.color='#94a3b8';
});
}
function render(){
slots.forEach(function(d,k){
var id=order[k],ic=d.querySelector('.ic');
if(id){
var it=null;
cfg.items.forEach(function(q){ if(q.id===id) it=q; });
ic.innerHTML='<i class="fa-solid '+it.icon+'" style="color:'+it.color+'"></i>';
d.style.borderStyle='solid';
d.style.borderColor='#6366f1';
} else {
ic.innerHTML='';
d.style.borderStyle='dashed';
d.style.borderColor='#374151';
}
});
cfg.items.forEach(function(it){ chips[it.id].disabled=order.indexOf(it.id)>=0; });
go.disabled=order.length!==cfg.items.length;
}
render(); say('');
}
startRound();
}