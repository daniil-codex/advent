(function(){
var SHOP_ITEMS=[
{id:'ball1',icon:'fa-circle',color:'#ff3b3b',cost:1},
{id:'ball2',icon:'fa-circle',color:'#3b9eff',cost:2},
{id:'ball3',icon:'fa-circle',color:'#ffd600',cost:3},
{id:'ball4',icon:'fa-circle',color:'#b06bff',cost:4},
{id:'star1',icon:'fa-star',color:'#ffd600',cost:5},
{id:'bell1',icon:'fa-bell',color:'#ffb300',cost:7},
{id:'snow1',icon:'fa-snowflake',color:'#4dd0ff',cost:9},
{id:'gift1',icon:'fa-gift',color:'#ff4d9e',cost:11},
{id:'cane1',icon:'fa-candy-cane',color:'#ff3b3b',cost:13},
{id:'crown1',icon:'fa-crown',color:'#ffd600',cost:15},
{id:'magic1',icon:'fa-wand-magic-sparkles',color:'#ff4d9e',cost:17},
{id:'fire1',icon:'fa-fire',color:'#ff7a00',cost:19},
{id:'mug1',icon:'fa-mug-hot',color:'#e05a00',cost:21},
{id:'cookie1',icon:'fa-cookie-bite',color:'#f0a000',cost:23},
{id:'ice1',icon:'fa-ice-cream',color:'#ff7acc',cost:25},
{id:'sleigh1',icon:'fa-sleigh',color:'#ff3b3b',cost:27},
{id:'ribbon1',icon:'fa-ribbon',color:'#1de08a',cost:28},
{id:'glasses1',icon:'fa-champagne-glasses',color:'#ffd600',cost:29},
{id:'mitten1',icon:'fa-mitten',color:'#4dd0ff',cost:30},
{id:'gifts1',icon:'fa-gifts',color:'#ffffff',cost:31},
{id:'secretBall',icon:'fa-trophy',color:'#ffd700',cost:33,secret:true}
];

var SLOTS=[
[115,655],[190,655],[265,660],[335,660],[410,655],[485,655],
[145,545],[222,545],[300,550],[378,545],[455,545],
[175,435],[258,440],[342,440],[425,435],
[200,330],[300,335],[400,330],
[245,230],[355,230]
];

var UNLOCKED_KEY='adventShopUnlocked';
var TREE_KEY='adventTreeDecor';

function getStars(){ return getTotalStars(); }
function getUnlocked(){
  try{ return JSON.parse(localStorage.getItem(UNLOCKED_KEY))||[]; }catch(e){ return []; }
}
function saveUnlocked(a){
  try{ localStorage.setItem(UNLOCKED_KEY,JSON.stringify(a)); }catch(e){}
}
function getTree(){
  try{ return JSON.parse(localStorage.getItem(TREE_KEY))||[]; }catch(e){ return []; }
}
function saveTree(a){
  try{ localStorage.setItem(TREE_KEY,JSON.stringify(a)); }catch(e){}
}
function isShopOpen(){
  var now=new Date();
  if(now.getMonth()===0) return true;
  if(now.getMonth()===11&&now.getDate()>=24) return true;
  return false;
}
function updateShopBtn(){
  var btn=document.getElementById('shopBtn');
  if(!btn) return;
  if(isShopOpen()){
    btn.textContent='Магазин игрушек';
    btn.disabled=false;
  }else{
    var now=new Date(),year=now.getFullYear();
    var openDate=new Date(year,11,24,0,0,0);
    var diff=openDate-now;
    if(diff<0) diff=0;
    var days=Math.floor(diff/864e5),h=Math.floor(diff/36e5)%24,m=Math.floor(diff/6e4)%60,s=Math.floor(diff/1e3)%60;
    function p(v){ return String(v).padStart(2,'0'); }
    btn.innerHTML='Магазин игрушек <span class="shop-timer">Откроется через '+days+' д '+p(h)+':'+p(m)+':'+p(s)+'</span>';
    btn.disabled=true;
  }
}
setInterval(updateShopBtn,1000);
updateShopBtn();

document.getElementById('shopBtn').addEventListener('click',function(){
  if(!isShopOpen()) return;
  var shopPage=document.getElementById('shopPage');
  if(shopPage){
    shopPage.classList.add('active');
    document.body.classList.add('shop-open');
    renderShop();
  }
});

function closeShopPage(){
  var shopPage=document.getElementById('shopPage');
  if(shopPage) shopPage.classList.remove('active');
  document.body.classList.remove('shop-open');
}
window.closeShopPage=closeShopPage;

var selectedItem=null;

function itemIcon(it) {
    return '<i class="fa-solid '+it.icon+'"></i>';
}

function renderShop() {

    var unlocked = getUnlocked();
    var stars = getStars();

    var st = document.getElementById('shopStars');

    if (st) {
        st.innerHTML = 'Собрано звёзд: <b>'+stars+'</b>';
    }

    var items = document.getElementById('shopItems');

    items.innerHTML = '';

    SHOP_ITEMS.forEach(function (it) {

        var obtained = unlocked.indexOf(it.id) >= 0;
        var hidden = it.secret && !obtained;

        var d = document.createElement('button');

        d.className = 'shop-item'
            + (obtained ? ' unlocked' : '')
            + (!obtained && stars < it.cost ? ' locked' : '')
            + (selectedItem === it.id ? ' selected' : '')
            + (it.secret ? ' secret-item' : '');

        var icon = hidden
            ? '<span class="secret-question">???</span>'
            : itemIcon(it);

        var label = obtained
            ? 'открыто'
            : it.secret
                ? 'Получить'
                : it.cost + ' ★';

        d.innerHTML =
            '<span class="item-icon" style="color:'+it.color+'">'
            + icon +
            '</span><span class="item-cost">'
            + label +
            '</span>';

        d.onclick = function () {

            if (obtained) {

                selectedItem = it.id;

                renderShop();

                showShopMsg('Выбери слот на ёлке', 'ok');

                return;
            }

            if (getStars() < it.cost) {

                showShopMsg('Недостаточно звёзд!', 'bad');

                return;
            }

            unlocked.push(it.id);

            saveUnlocked(unlocked);

            selectedItem = it.id;

            renderShop();

            showShopMsg(
                it.secret
                    ? 'Золотой кубок открыт! Выбери слот на ёлке'
                    : 'Игрушка открыта! Выбери слот на ёлке',
                'ok'
            );
        };

        items.appendChild(d);
    });

    renderTree();
}

function renderTree(){
  var tree=getTree();
  var host=document.getElementById('shopTree');
  host.innerHTML='';
  var wrap=document.createElement('div');
  wrap.style.cssText='position:relative;width:100%;max-width:420px;margin:0 auto;';
  host.appendChild(wrap);
  var cv=document.createElement('canvas');
  cv.width=600;
  cv.height=760;
  cv.style.cssText='width:100%;height:auto;display:block;';
  wrap.appendChild(cv);
  var g=cv.getContext('2d');
  g.clearRect(0,0,600,760);
  var bg=g.createLinearGradient(0,0,0,760);
  bg.addColorStop(0,'#071524');
  bg.addColorStop(1,'#0b0f19');
  g.fillStyle=bg;
  g.fillRect(0,0,600,760);
  g.fillStyle='#4a2f17';
  g.beginPath();
  g.moveTo(270,740);
  g.lineTo(330,740);
  g.lineTo(315,660);
  g.lineTo(285,660);
  g.closePath();
  g.fill();
  function tier(cx,cy,w,h,col){
    g.fillStyle=col;
    g.beginPath();
    g.moveTo(cx,cy-h);
    g.quadraticCurveTo(cx+w*.65,cy-h*.2,cx+w,cy);
    g.quadraticCurveTo(cx+w*.4,cy+h*.08,cx,cy+h*.06);
    g.quadraticCurveTo(cx-w*.4,cy+h*.08,cx-w,cy);
    g.quadraticCurveTo(cx-w*.65,cy-h*.2,cx,cy-h);
    g.closePath();
    g.fill();
    g.strokeStyle='rgba(255,255,255,.06)';
    g.lineWidth=2;
    g.stroke();
  }
  tier(300,680,260,190,'#033b2c');
  tier(300,570,230,175,'#044635');
  tier(300,460,195,160,'#05573e');
  tier(300,350,160,145,'#066a4a');
  tier(300,245,120,130,'#077a55');

  var star=document.createElement('div');
  var starSize=window.innerWidth<600?36:56;
  star.style.cssText='position:absolute;left:50%;top:13.5%;transform:translate(-50%,-50%);font-size:'+starSize+'px;line-height:1;color:#ffd700;pointer-events:none;';
  star.innerHTML='<i class="fa-solid fa-star"></i>';
  wrap.appendChild(star);

  SLOTS.forEach(function(sp,idx){
    var occupied=!!tree[idx];
    if(!occupied){
      g.beginPath();
      g.arc(sp[0],sp[1],24,0,6.28);
      g.fillStyle='rgba(255,255,255,.06)';
      g.fill();
      g.strokeStyle='rgba(255,255,255,.2)';
      g.lineWidth=2;
      g.setLineDash([4,4]);
      g.stroke();
      g.setLineDash([]);
    }
  });

  var size=window.innerWidth<600?24:34;
  SLOTS.forEach(function(sp,idx){
    var id=tree[idx];
    if(!id) return;
    var it=SHOP_ITEMS.filter(function(q){ return q.id===id; })[0];
    if(!it) return;
    var d=document.createElement('div');
    d.style.cssText='position:absolute;left:'+(sp[0]/600*100)+'%;top:'+(sp[1]/760*100)+'%;transform:translate(-50%,-50%);font-size:'+size+'px;line-height:1;color:'+it.color+';pointer-events:none;';
    d.innerHTML=itemIcon(it);
    wrap.appendChild(d);
  });

  cv.addEventListener('click',function(e){
    var r=cv.getBoundingClientRect();
    var k=600/r.width;
    var mx=(e.clientX-r.left)*k;
    var my=(e.clientY-r.top)*k;
    var t=getTree();
    for(var i=0;i<SLOTS.length;i++){
      var sp=SLOTS[i];
      if(Math.hypot(mx-sp[0],my-sp[1])<26){
        if(t[i]){
          t[i]=null;
          saveTree(t);
          renderTree();
          renderShop();
          showShopMsg('Игрушка снята','ok');
          return;
        }
        if(!selectedItem){
          showShopMsg('Сначала выбери игрушку в списке','warn');
          return;
        }
        t[i]=selectedItem;
        saveTree(t);
        selectedItem=null;
        renderTree();
        renderShop();
        showShopMsg('Игрушка повешена!','ok');
        return;
      }
    }
  });
}

function showShopMsg(t,c){
  var m=document.getElementById('shopMsg');
  m.textContent=t;
  m.className='shop-msg'+(c?' '+c:'');
}
})();