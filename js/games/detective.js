function gDetective(day,door){
var scenes=[
{title:'Следы в мастерской',targets:['🔧','🧸','🎁','🧦','🔔','🕯️'],items:['🔧','🧸','🎁','🧦','🔔','🕯️','🧹','🪵','🧤','🧵','🍪','🪑','📦','🪓','🧣','🪙','🧦','🧸','🎀','🪄','🧁','🧦','🪁','🧯','🧴','🧷','🧵','🪆','🧩','🧦','🛷','🪭','🪄','🪑','🪙','🪴']},
{title:'Тайна исчезнувшей звезды',targets:['⭐','🗝️','🧤','🧵','🕰️','🧭'],items:['⭐','🗝️','🧤','🧵','🕰️','🧭','🪄','🧸','🍎','🧦','🎄','🪵','🕯️','📜','🎀','🔔','🪑','🪙','🧴','🧹','🪆','🛷','🧁','🧷','🪴','🧩','🧯','🪭','🪁','📦','🪓','🧣','🧦','🧸','🪄','🍪']},
{title:'Кто забрал печенье?',targets:['🍪','🥛','👣','🎩','🧻','🧺'],items:['🍪','🥛','👣','🎩','🧻','🧺','🧤','🔑','🧦','🎁','🧸','🪑','🧹','🪵','⭐','📦','🪄','🪙','🧴','🧷','🧁','🪴','🧩','🧯','🪭','🪁','🛷','🕰️','🎀','🕯️','🧭','🪓','🧣','🪆','🔔','🍎']}
];
var limits=[16,14,12],scene=0,found=[],miss=0,timeLeft=0,timer=null;
var s=hud([['r','раунд','1 / 3','info'],['f','улики','0 / 6','ok'],['t','время','16','warn']]);
function stopTimer(){if(timer!==null){clearInterval(timer);timer=null;}}
function show(){stopTimer();stage.innerHTML='';found=[];miss=0;timeLeft=limits[scene];s.set('r',(scene+1)+' / 3');s.set('f','0 / 6');s.set('t',timeLeft);
var b=board();var h=mk('div','g-pill',scenes[scene].title);h.style.marginBottom='8px';b.appendChild(h);
var clue=mk('div','detective-clues','');clue.textContent='Найди все 6 предметов: '+scenes[scene].targets.join(' ');b.appendChild(clue);
var grid=mk('div','detective-grid');b.appendChild(grid);var targets=scenes[scene].targets;
shuffle(scenes[scene].items).forEach(function(item,i){var c=mk('button','detective-item',item);c.setAttribute('aria-label','Предмет '+(i+1));c.onclick=function(){if(c.disabled)return;if(targets.indexOf(item)>=0&&found.indexOf(item)<0){found.push(item);c.classList.add('found');c.disabled=true;s.set('f',found.length+' / 6');say('Улика найдена!','ok');if(found.length===targets.length){stopTimer();say('Все улики собраны!','ok');gameTimeout(function(){scene++;if(scene>=scenes.length)finishDay(day,door);else show();},700);}}else{miss++;s.set('m',miss);c.classList.add('miss');say('Это не нужная улика.','bad');gameTimeout(function(){c.classList.remove('miss');},400);}};grid.appendChild(c);});
say('Успей найти предметы до окончания времени.');timer=gameInterval(function(){timeLeft--;s.set('t',timeLeft);if(timeLeft<=0){stopTimer();stage.innerHTML='<h3>Время вышло!</h3>';retryBtn(day,door);}},1000);scheduleFit();}
show();}
