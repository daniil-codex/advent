function gMail(day,door){
var rounds=[
{letter:'У меня морковный нос, тело из снега, а вместо волос — шапка.',answer:'Снеговик',options:['Снеговик','Олень','Эльф','Санта'],hint:'Ищи персонажа, которого лепят из снега.'},
{letter:'Я живу в мастерской и помогаю делать игрушки к празднику.',answer:'Эльф',options:['Олень','Эльф','Снеговик','Санта'],hint:'Это маленький помощник Санты.'},
{letter:'Я живу на Северном полюсе и развожу подарки детям в новогоднюю ночь.',answer:'Санта',options:['Санта','Эльф','Снеговик','Северный ветер'],hint:'Главный адресат праздничной почты.'},
{letter:'Я тяну сани, у меня есть рога, а мой нос может быть красным.',answer:'Олень',options:['Снеговик','Олень','Эльф','Санта'],hint:'Ищи животное из упряжки.'},
{letter:'Я круглый, холодный, сделан из снега и часто лежу во дворе после снегопада.',answer:'Снежок',options:['Санта','Эльф','Олень','Снежок'],hint:'Это небольшой ком снега.'}
];
var index=0,errors=0,locked=false;
var s=hud([['r','письма','1 / 5','info'],['e','ошибки','0 / 2','warn']]);
function show(){stage.innerHTML='';locked=false;s.set('r',(index+1)+' / '+rounds.length);s.set('e',errors+' / 2');
var b=board();var title=mk('div','g-pill','✉ Письмо '+(index+1)+' / '+rounds.length);title.style.marginBottom='8px';b.appendChild(title);
var letter=mk('div','mail-letter',rounds[index].letter);b.appendChild(letter);
var choices=mk('div','g-row mail-options');shuffle(rounds[index].options).forEach(function(option){
var c=chip('<i class="fa-solid fa-envelope"></i> '+option);c.classList.add('mail-choice');
c.onclick=function(){if(locked)return;locked=true;if(option===rounds[index].answer){c.classList.add('ok');say('Письмо доставлено!','ok');gameTimeout(function(){index++;if(index>=rounds.length)finishDay(day,door);else show();},650);}else{c.classList.add('bad');errors++;s.set('e',errors+' / 2');say(rounds[index].hint,'warn');if(errors>=2){gameTimeout(function(){stage.innerHTML='<h3>Почта перепутана!</h3>';retryBtn(day,door);},650);}else gameTimeout(function(){locked=false;c.classList.remove('bad');},850);}};
choices.appendChild(c);});b.appendChild(choices);say('Прочитай письмо и выбери адресата.');scheduleFit();}
show();}
