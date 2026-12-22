(function(){
var SHOP_ITEMS=[
{id:'ball1',icon:'fa-circle',color:'#ef4444',cost:1},
{id:'ball2',icon:'fa-circle',color:'#3b82f6',cost:1},
{id:'ball3',icon:'fa-circle',color:'#fbbf24',cost:2},
{id:'star1',icon:'fa-star',color:'#fbbf24',cost:2},
{id:'bell1',icon:'fa-bell',color:'#f59e0b',cost:3},
{id:'gift1',icon:'fa-gift',color:'#ec4899',cost:3},
{id:'snow1',icon:'fa-snowflake',color:'#38bdf8',cost:4},
{id:'tree1',icon:'fa-tree',color:'#10b981',cost:5}
];
var UNLOCKED_KEY='adventShopUnlocked';
var TREE_KEY='adventTreeDecor';
function getStars(){ return earnedStars.length; }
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
btn.innerHTML='Магазин игрушек <span class="shop-timer">Открыто!</span>';
btn.disabled=false;
}else{
var now=new Date();
var year=now.getFullYear();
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
document.getElementById('shopPanel').classList.add('on');
renderShop();
});
document.getElementById('closeShop').addEventListener('click',function(){
document.getElementById('shopPanel').classList.remove('on');
});
function renderShop(){
var unlocked=getUnlocked(),stars=getStars();
var items=document.getElementById('shopItems');
items.innerHTML='';
SHOP_ITEMS.forEach(function(it){
var d=document.createElement('button');
d.className='shop-item'+(unlocked.indexOf(it.id)>=0?' unlocked':'')+(stars>=it.cost?'':' locked');
d.innerHTML='<span class="item-icon" style="color:'+it.color+'"><i class="fa-solid '+it.icon+'"></i></span><span class="item-cost">'+(unlocked.indexOf(it.id)>=0?'открыто':it.cost+' ★')+'</span>';
d.onclick=function(){
if(unlocked.indexOf(it.id)>=0){
toggleDecor(it.id);
return;
}
if(stars<it.cost){
showShopMsg('Не хватает звёзд!','bad');
return;
}
unlocked.push(it.id);
saveUnlocked(unlocked);
renderShop();
showShopMsg('Игрушка открыта!','ok');
};
items.appendChild(d);
});
renderTree();
}
function toggleDecor(id){
var tree=getTree(),unlocked=getUnlocked();
if(unlocked.indexOf(id)<0) return;
var pos=tree.indexOf(id);
if(pos>=0) tree.splice(pos,1);
else tree.push(id);
saveTree(tree);
renderTree();
renderShop();
}
function renderTree(){
var tree=getTree();
var host=document.getElementById('shopTree');
host.innerHTML='<div class="tree-top">⭐</div>';
var rows=[[0,1],[2,3,4],[5,6,7,8],[9,10,11,12,13]];
rows.forEach(function(r){
var row=document.createElement('div');
row.className='tree-row';
r.forEach(function(slot){
var d=document.createElement('div');
d.className='tree-item';
var id=tree[slot];
if(id){
var it=SHOP_ITEMS.filter(function(q){ return q.id===id; })[0];
if(it){
d.classList.add('on');
d.innerHTML='<i class="fa-solid '+it.icon+'" style="color:'+it.color+'"></i>';
}
}
row.appendChild(d);
});
host.appendChild(row);
});
}
function showShopMsg(t,c){
var m=document.getElementById('shopMsg');
m.textContent=t;
m.className='shop-msg'+(c?' '+c:'');
}
document.getElementById('shopDone').style.display='none';
})();