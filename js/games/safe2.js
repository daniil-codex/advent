function gSafe2(day,door){
var LEVELS=[
{
equations:[
"❄️ + ❄️ + ❄️ = 18",
"🎄 + 🎄 + ❄️ = 26",
"🎁 + 🎄 + 🎁 = 24"
],
question:"🎁 + ❄️ + 🎄 = ?",
answer:23
},
{
equations:[
"🔔 + 🔔 + 🔔 = 24",
"🎄 + 🎄 − 🔔 = 16",
"🎁 + 🎄 + 🔔 = 27",
"⛄ + 🎁 − 🔔 = 10"
],
question:"⛄ + 🎁 × 🔔 = ?",
answer:67
},
{
equations:[
"⭐ + ⭐ + ⭐ = 27",
"🎄 × ⭐ − ⭐ = 45",
"🎁 + 🎄 × 🎄 = 48",
"🔔 × 🎁 ÷ 🎄 = 14",
"⛄ + 🔔 − ⭐ = 13"
],
question:"(⛄ + 🔔) × 🎁 = ?",
answer:264
}
];
var round=0,locked=false;
var s=hud([['r','раунд','1 / 3','info']]);
function startRound(){
clearRound();
locked=false;
var L=LEVELS[round];
s.set('r',(round+1)+' / 3');
var b=board();
var desc=mk('div','g-msg','Найди значения символов и реши последний пример.');
b.appendChild(desc);
L.equations.forEach(function(eq){
var row=mk('div','',eq);
row.style.cssText='padding:10px 4px;text-align:center;font-size:clamp(16px,5vw,22px);font-weight:600;white-space:nowrap;background:rgba(128,128,128,.08);border:1px solid rgba(128,128,128,.18);border-radius:12px;margin-bottom:6px;';
b.appendChild(row);
});
var q=mk('div','',L.question);
q.style.cssText='padding:14px 4px;text-align:center;font-size:clamp(19px,6vw,26px);font-weight:700;margin-top:8px;';
b.appendChild(q);
var input=mk('input');
input.type='text';
input.inputMode='numeric';
input.autocomplete='off';
input.placeholder='Введи ответ';
input.maxLength=6;
input.style.cssText='display:block;width:100%;box-sizing:border-box;padding:12px;border-radius:12px;border:1px solid #374151;background:#111827;color:#f8fafc;font:inherit;font-size:22px;text-align:center;';
b.appendChild(input);
var ctr=mk('div','g-row g-mt');
var check=mk('button','btn green','Проверить');
check.type='button';
check.style.width='100%';
ctr.appendChild(check);
b.appendChild(ctr);
var msg=mk('div','g-msg','');
msg.style.minHeight='22px';
b.appendChild(msg);
function verify(){
if(locked) return;
var v=input.value.trim();
if(!/^-?\d+$/.test(v)){
msg.textContent='Введи числовой ответ';
msg.className='g-msg warn';
return;
}
if(Number(v)!==L.answer){
msg.textContent='Неверно. Попробуй ещё раз!';
msg.className='g-msg bad';
input.select();
return;
}
locked=true;
input.disabled=true;
msg.textContent='Правильно!';
msg.className='g-msg ok';
if(round<LEVELS.length-1){
check.textContent='Следующий раунд';
}else{
check.style.display='none';
gameTimeout(function(){ finishDay(day,door); },850);
}
}
function action(){
if(!locked){ verify(); return; }
if(round<LEVELS.length-1){ round++; startRound(); }
}
check.onclick=action;
input.addEventListener('input',function(){
input.value=input.value.replace(/[^0-9-]/g,'');
if(!locked){ msg.textContent=''; msg.className='g-msg'; }
});
input.addEventListener('keydown',function(e){
if(e.key==='Enter'){ e.preventDefault(); action(); }
});
say('');
scheduleFit();
}
startRound();
}