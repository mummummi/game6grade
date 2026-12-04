/* 우리 반 게임 교실 · 코인 보상 — 게임을 끝까지 깨면 코인이 들어와요 (뽑기·학급 상점에 써요) */
(function(){
'use strict';
var T0=Date.now(),last={},LVB={easy:30,normal:50,hard:80};
var CAP=5; /* 같은 게임은 하루 5번까지 보상 */
function rd(k,d){try{var v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}}
function wr(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function today(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
var G=Storage.prototype.getItem;
Storage.prototype.getItem=function(k){
  try{if(this===window.localStorage&&typeof k==='string'&&k.indexOf('class-done-skip-')===0)hit(k.slice(16))}catch(e){}
  return G.apply(this,arguments)};
function hit(id){
  var now=Date.now(),prev=last[id];last[id]=now;
  if(now-T0<15000)return;            /* 페이지를 열자마자(이전에 깬 화면을 다시 연 경우)는 보상 없음 */
  if(prev&&now-prev<6000)return;     /* 끝난 화면에서 반복 확인하는 경우 */
  var lv=(id.split('@')[1])||'normal';var base=LVB[lv]||40;
  var done=rd('class-done',{})||{};var first=!done[id];
  var day=rd('coin-daily',{});if(day.d!==today())day={d:today(),c:{}};var n=day.c[id]||0;
  if(n>=CAP){toast('🪙 오늘 이 게임 코인은 다 받았어요! 다른 게임에 도전해 보세요',1);return}
  day.c[id]=n+1;wr('coin-daily',day);
  var amt=base*(first?2:1);give(amt,(first?'🎉 첫 클리어 2배! ':'')+'게임 완료 보상');}
function give(n,why){var D=rd('av-data',null);if(!D)D={coins:200,earned:200,log:[]};D.coins=(+D.coins||0)+n;D.earned=(+D.earned||0)+n;D.log=(D.log||[]);D.log.unshift({t:Date.now(),n:n,why:why});D.log=D.log.slice(0,40);wr('av-data',D);
  try{dispatchEvent(new Event('av-change'))}catch(e){}toast('🪙 +'+n+' 코인! '+why)}
function base(){var s=document.currentScript;return ''}
function toast(t,quiet){var w=document.getElementById('cointoast');
  if(!w){w=document.createElement('div');w.id='cointoast';w.style.cssText='position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:99999;display:flex;flex-direction:column;gap:6px;align-items:center;pointer-events:none';document.body.appendChild(w);
    var st=document.createElement('style');st.textContent='@keyframes ctin{0%{transform:translateY(-30px) scale(.6);opacity:0}60%{transform:translateY(4px) scale(1.06)}}#cointoast a{pointer-events:auto}';document.head.appendChild(st)}
  var d=document.createElement('div');d.style.cssText='background:'+(quiet?'#23204acc;color:#fff':'linear-gradient(#ffd75e,#f0a91d);color:#4a2c00')+';font-family:Jua,sans-serif;font-size:19px;border-radius:999px;padding:9px 20px;box-shadow:0 5px 0 #0004,0 10px 24px #0005;animation:ctin .5s;text-align:center';
  d.innerHTML=t+(quiet?'':' <a href="quest/mychar.html" style="margin-left:8px;color:#4a2c00;background:#fff8;border-radius:999px;padding:2px 10px;text-decoration:none;font-size:15px">🎰 뽑기 하러 가기</a>');
  w.appendChild(d);setTimeout(function(){d.style.transition='opacity .5s';d.style.opacity=0},quiet?2600:5200);setTimeout(function(){d.remove()},quiet?3200:5800)}
window.COIN={give:give};
})();
