/* 멈뭄미 게임교실 · 공통 게임 새 화면 (규칙·문제는 그대로, 표지·연출만 새로) */
(function(){'use strict';
if(window.__neoArc)return;window.__neoArc=1;
var FILE=(location.pathname.split('/').pop()||'').replace('.html','');
var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
var $=function(s,r){return(r||document).querySelector(s)},mk=function(t,c,h){var d=document.createElement(t);d.className=c||'';if(h!=null)d.innerHTML=h;return d};
var dark=(function(){var m=(getComputedStyle(document.body).color.match(/[\d.]+/g)||[0,0,0]).map(Number);return m[0]+m[1]+m[2]>420})();
var COV='sort tug race defense story idle code landgame island city tteok farm shelter park memory ox balloon survivor tteokrush'.split(' ').indexOf(FILE)<0?'bg':'cover';
var css=mk('style');css.textContent=`
body{background:${dark?'#12142a':'#eaf3ff'}!important}
#nabg{position:fixed;inset:0;z-index:-1;background:url(art/bg_${FILE}.webp) center/cover;overflow:hidden}.ncov #nabg{background-image:url(art/${COV}_${FILE}.webp),url(art/bg_${FILE}.webp)}
#nabg:after{content:'';position:absolute;inset:0;background:${dark?'linear-gradient(#0b0d2066,#0b0d20a6)':'linear-gradient(#ffffff8c,#ffffffbf)'};transition:opacity .4s}
.ncov #nabg{animation:nkb 24s ease-in-out infinite alternate}.ncov #nabg:after{opacity:0}
@keyframes nkb{from{transform:scale(1.01)}to{transform:scale(1.1) translate(-1.4%,-1.2%)}}
.hud,.top:not(.wrap .top){${dark?'background:#0d1020d9!important;border-bottom:0!important;box-shadow:0 4px 18px #0006':'background:#ffffffe6!important;border-bottom:0!important;box-shadow:0 4px 16px #2a3a6630'}}
.chip{border:0!important;font-size:18px}
.btn{border-radius:18px!important;font-weight:400;font-family:Jua,'Gowun Dodum',sans-serif!important}
/* 표지 */
.ncov .wrap{max-width:1200px!important}
.ncv{position:relative;max-width:860px!important;width:100%;min-height:calc(100vh - 90px);margin:0 auto!important;padding:14px 16px 26px!important;flex-direction:column;align-items:center;justify-content:flex-end;gap:8px;text-align:center;background:none!important;border:0!important;box-shadow:none!important;animation:none!important;color:#fff!important}
.ncv:not(.hide):not(.hidden):not([hidden]):not([style*="none"]){display:flex!important}
.ncv>br{display:none}
.ncv>*{animation:naup .5s both;position:relative;z-index:1}
@keyframes naup{from{opacity:0;transform:translateY(24px)}}
.ncov #app:before,.ncov #home:before,.ncov #panel:before{content:'';position:fixed;left:0;right:0;bottom:0;height:78%;background:linear-gradient(#0000,#070a1c8f 45%,#070a1ce0);pointer-events:none}
.ncv .big:not(button),.ncv .nico,.ncv .bot,.ncv>.e{font-size:92px!important;line-height:1!important;margin:0!important;filter:drop-shadow(0 10px 14px #0008);animation:nabob 2.4s ease-in-out infinite!important}
.ncv .big img,.ncv .nico img{height:96px!important;width:auto}
@keyframes nabob{50%{transform:translateY(-9px) rotate(-3deg)}}
.ncv h1{font-family:Jua,'Black Han Sans',sans-serif!important;font-weight:400;font-size:clamp(40px,7.4vw,76px)!important;line-height:1.08!important;margin:0!important;color:#fff!important;-webkit-text-stroke:10px #1b1f4a;paint-order:stroke fill;text-shadow:0 7px 0 #1b1f4a,0 16px 30px #000a!important}
.ncv p,.ncv .muted,.ncv .story{margin:0!important;color:#fff!important;opacity:1!important;font-size:18px!important;line-height:1.55!important;text-shadow:0 1px 2px #000,0 2px 10px #000;max-width:720px;background:none!important}
.ncv h3{color:#fff;margin:4px 0 0!important;text-shadow:0 2px 6px #000}
.ncv .nst{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;align-items:center;margin-top:4px}
.ncv .nst .btn,.ncv .btn.nmain{font-size:26px!important;padding:16px 38px!important;border-radius:22px!important;border:4px solid #fff!important;color:#2b1a00!important;background:linear-gradient(#ffe27a,#ffb01f)!important;box-shadow:0 7px 0 #b06a00,0 16px 30px #0008!important;text-shadow:0 1px 0 #fff8!important;animation:napl 1.8s ease-in-out infinite}
.ncv .nst .btn:active{transform:translateY(6px);box-shadow:0 1px 0 #b06a00!important}
.ncv .nst .btn.ghost{background:linear-gradient(#8fd6ff,#3d9bff)!important;color:#fff!important;text-shadow:0 2px 0 #0a4a94!important;box-shadow:0 7px 0 #1a5bab,0 16px 30px #0008!important;animation:none}
@keyframes napl{50%{filter:brightness(1.1);transform:scale(1.04)}}
.nhow{background:#ffffffe8;color:#1b1f4a;border:0;border-radius:999px;padding:10px 20px;font:400 18px Jua,sans-serif;box-shadow:0 4px 0 #0005;cursor:pointer}.nhow:active{transform:translateY(3px)}
.nhow.nw:after{content:'처음이면 꼭!';margin-left:8px;background:#ff4d79;color:#fff;border-radius:99px;padding:2px 9px;font-size:13px}
.ncv input{border:4px solid #fff!important;border-radius:16px!important;background:#fff!important;color:#1b1f4a!important;font-size:18px!important}
.nrl{display:none!important}
#nsheet{position:fixed;inset:0;z-index:98;background:#060818b0;display:flex;align-items:center;justify-content:center;padding:16px}
#nsheet .in{background:#fff;color:#20243f;border-radius:28px;max-width:720px;width:100%;max-height:86vh;overflow:auto;padding:22px 26px;box-shadow:0 24px 70px #000a;animation:nash .35s cubic-bezier(.2,1.2,.4,1);font-size:18px;line-height:1.85;text-align:left}
@keyframes nash{from{opacity:0;transform:translateY(50px) scale(.92)}}
#nsheet h2{margin:0 0 8px;font:400 28px Jua,sans-serif;color:#2c4bd8;text-align:center}#nsheet .bd,#nsheet .bd *{color:#20243f!important}#nsheet .bd>*{display:block!important;background:#f1f5ff!important;border:0!important;box-shadow:none!important;border-radius:18px;padding:14px 18px;margin:8px 0!important;max-width:none!important;animation:none!important;text-shadow:none!important}
#nsheet .bd .how{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;background:none!important;padding:0!important}#nsheet .bd .how>div{background:#f1f5ff!important;border-radius:16px;padding:12px;text-align:center}
#nsheet button{display:block;margin:14px auto 0;font:400 22px Jua,sans-serif;border:0;border-radius:18px;padding:12px 40px;background:#3d7bff;color:#fff;box-shadow:0 5px 0 #1f4fbd}
.ncv .map{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin:2px 0!important}.ncv .mp{background:#ffffffee!important;border:0!important;border-radius:18px!important;color:#1b1f4a!important;padding:8px 12px!important;min-width:104px}.ncv .mp *{color:#1b1f4a!important}
.ncv .lvp,.ncv .lvpill{margin:0!important}.ncv .lvp,.ncv .lvp *{color:#fff!important}.ncv .lvp{background:#1b1f4acc!important}
.ncv .spk{margin:0!important}.ncv .hero{display:contents}.ncv>.roles,.ncv>.grid2{margin:6px 0 0!important}.ncv .role,.ncv .grid2>button{background:#fffffff0!important;color:#1b1f4a!important;border:0!important;border-radius:24px!important;box-shadow:0 7px 0 #0006!important}.ncv .role *,.ncv .grid2 *{color:#1b1f4a!important;text-shadow:none!important}
.ncv .roles,.ncv .grid2{width:100%}
.nhide #panel{background:none!important;box-shadow:none!important;border:0!important;padding:0!important}.ncov.nhide #scene,.ncov .center>#reset{display:none!important}
.ncov .wrap>.top{position:relative;z-index:2}.ncov .wrap>.top .brand{color:#fff!important;text-shadow:0 2px 6px #000}
.ncv .hero>*{position:relative;z-index:1}
.ncov #home:before{height:100%!important;background:linear-gradient(#070a1c38,#070a1cb3 55%)!important}.ncv .hero p{font-size:17px!important}
/* 결과 창 */
.modal{background:#070a1cc9!important;overflow:hidden}
.modal>.panel{position:relative;z-index:1;background:linear-gradient(#fff,#eef3ff)!important;color:#20243f!important;border:0!important;border-radius:30px!important;box-shadow:0 26px 80px #000b!important;max-height:92vh;overflow:auto}
.modal>.panel .muted{color:#4b5278}.modal>.panel .btn.ghost{background:#e4eaff!important;color:#24308a!important;box-shadow:0 5px 0 #b3c0ee!important;border:0!important}
.modal>.panel .wrongnote{background:#fff3da!important;color:#4a3410}.modal>.panel .wrongnote .wn b{color:#c2570c}.modal>.panel .wrongnote>b{color:#c2570c}
.modal.nwin:before{content:'';position:absolute;left:50%;top:50%;width:150vmax;height:150vmax;margin:-75vmax;background:repeating-conic-gradient(#ffd54f38 0 10deg,#0000 10deg 20deg);animation:naspin 26s linear infinite}@keyframes naspin{to{transform:rotate(360deg)}}
.stars{filter:drop-shadow(0 4px 0 #c98a00)}
/* 연출 */
.nab{position:fixed;z-index:120;pointer-events:none;width:12px;height:12px;border-radius:4px}
.nac{position:fixed;left:50%;top:24%;z-index:119;pointer-events:none;font-family:Jua,sans-serif;font-size:60px;color:#ffe04a;-webkit-text-stroke:10px #3a1a6b;paint-order:stroke fill;white-space:nowrap;animation:nacb .95s both}
@keyframes nacb{0%{opacity:0;transform:translate(-50%,0) scale(.3) rotate(-10deg)}22%{opacity:1;transform:translate(-50%,0) scale(1.18) rotate(3deg)}35%,70%{opacity:1;transform:translate(-50%,0)}100%{opacity:0;transform:translate(-50%,-60px) scale(.9)}}
.nav{position:fixed;inset:0;z-index:118;pointer-events:none;box-shadow:inset 0 0 90px 18px #ff3355;animation:nav .45s both}@keyframes nav{to{opacity:0}}
@media(max-height:740px){.ncv .big:not(button),.ncv .nico,.ncv .bot,.ncv .hero>.e{font-size:64px!important}.ncv .big img,.ncv .nico img{height:66px!important}.ncv h1{font-size:clamp(36px,6.4vw,62px)!important}}@media(max-height:560px){.ncv .big,.ncv .nico{font-size:56px!important}.ncv h1{font-size:40px!important}}
@media (prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.01s!important;animation-iteration-count:1!important}}`;
var EX={landgame:`
.bwrap{max-width:1080px!important}.board{gap:6px!important;grid-template-rows:repeat(6,minmax(0,1fr))!important;height:calc(100vh - 78px);min-height:520px}
.tile{background:linear-gradient(#fff,#f3f0e4);color:#20243f;border:0;border-radius:14px;box-shadow:0 5px 0 #0005;padding:22px 3px 4px;overflow:hidden}
.tile:before{content:'';position:absolute;left:0;right:0;top:0;height:17px;background:#4aa8ff}.tile:nth-child(4n+1):before{background:#ff6b7d}.tile:nth-child(4n+2):before{background:#ffb930}.tile:nth-child(4n+3):before{background:#43c97c}
.tile .tn{font-size:clamp(14px,1.9vw,20px)!important}.tile .tp{font-size:15px!important;font-family:Jua;opacity:1!important;color:#8a5a00}
.tile.start{background:linear-gradient(#b5f5c5,#62d488)}.tile.chance{background:linear-gradient(#ffc9ef,#e58bd9)}.tile.gift{background:linear-gradient(#ffeaa0,#ffc94a)}.pc{font-size:32px!important}.tile[style*='background'],.tile[style*='background'] .tp{color:#fff!important;text-shadow:0 1px 3px #000}
.mid{background:linear-gradient(#0b0d2059,#0b0d20b8),url(art/cover_landgame.webp) center/cover!important;border:5px solid #fff;border-radius:26px!important;color:#fff;text-shadow:0 2px 5px #000}.pl{background:#0d1020cc;font-size:18px!important}.rd{font-size:26px!important}.blog{font-size:16px!important;opacity:1!important}`,
code:`.grid7{border:6px solid #fff!important;border-radius:22px!important;background:#8edb7c!important;box-shadow:0 12px 30px #0006}.cell{border:1px solid #ffffff59!important}.cell:nth-child(odd){background:#ffffff26}.cell.wall{background:linear-gradient(#b98a5a,#8c6239)!important;box-shadow:inset 0 5px 0 #ffffff40,inset 0 -6px 0 #0003;border-radius:10px;margin:2px}
.pb{font-size:18px!important;padding:13px 4px!important;border-radius:16px!important;background:linear-gradient(#6fd98a,#25a556)!important;box-shadow:0 5px 0 #14703a!important}.pb.loop{background:linear-gradient(#ffbe5c,#f08319)!important;box-shadow:0 5px 0 #a8540a!important}.pb:active{transform:translateY(4px)}
.prog{background:#fffef6f2!important;color:#20243f;border:5px solid #4fd6e8!important;border-radius:20px!important}.tk{color:#fff;border-radius:12px!important;padding:6px 14px!important;font-family:Jua}.chead{background:#0d1020cc;border-radius:18px;padding:6px 14px;color:#fff}.cmsg{background:#0d1020cc;border-radius:14px;padding:4px 14px}.stg{background:#fffffff0!important;color:#20243f!important;border-radius:20px!important;box-shadow:0 5px 0 #0005}`,
idle:`.iwrap .panel{background:#fffdf4!important;color:#20243f;border:0!important}body .iwrap .ich button{color:#fff!important;border:0!important;border-radius:20px!important;min-height:62px;font-size:30px!important;text-shadow:0 2px 0 #0004}body .iwrap .ich button:nth-child(1){background:linear-gradient(#ff8f8f,#e2434f)!important}body .iwrap .ich button:nth-child(2){background:linear-gradient(#7fc0ff,#2f7df0)!important}body .iwrap .ich button:nth-child(3){background:linear-gradient(#ffd766,#ec9510)!important}body .iwrap .ich button:nth-child(4){background:linear-gradient(#83e39a,#23a857)!important}
body .iwrap .ich button.good{background:#1fbf63!important;outline:5px solid #b8ffd2}body .iwrap .ich button.bad{background:#7a1f2c!important}.bitem{background:#eef2ff!important;border:3px solid #ccd6ff!important;color:#20243f}.bitem .bc{color:#a86400!important}.bitem.sch{background:#e2f4ff!important}.bitem.cas{background:#ffeec0!important;border-color:#ffb01f!important}.bitem:not(:disabled){box-shadow:0 4px 0 #b9c5f5}.cbar{color:#fff;text-shadow:0 1px 4px #000}`};
['village','arcade','dragplay','toyland','cook','zoo','town'].forEach(function(k){EX[k]='body #app .scene:has(*){background:linear-gradient(#ffffff94,#ffffff94),url(art/bg_'+k+'.webp) center/cover!important;height:min(60vh,460px)!important;border:5px solid #fff;box-shadow:0 12px 30px #2a3a6640!important}body #app .scene .e3d{filter:drop-shadow(0 0 3px #fff) drop-shadow(0 0 3px #fff) drop-shadow(0 5px 5px #0006)}.stagehead{color:#1b1f4a;text-shadow:0 0 6px #fff,0 0 12px #fff}'});
['ox','balloon'].forEach(function(k){EX[k]='body #app .panel.qbox,body #app .qbox{background:#fff!important;color:#1b1f4a!important;border:5px solid #ffb01f!important;border-radius:24px!important;box-shadow:0 6px 0 #0005!important}'});
if(EX[FILE])css.textContent+=EX[FILE];
document.head.appendChild(css);
var bg=mk('div');bg.id='nabg';document.body.appendChild(bg);
function sheet(els){var s=mk('div');s.id='nsheet';var i=mk('div','in','<h2>❓ 게임 방법</h2><div class="bd"></div><button>알겠어요!</button>'),b=$('.bd',i);els.forEach(function(e){var c=e.cloneNode(true);c.removeAttribute('id');c.classList.remove('nrl');b.appendChild(c)});var x=function(){s.remove()};$('button',i).onclick=x;s.onclick=function(e){if(e.target===s)x()};s.appendChild(i);document.body.appendChild(s)}
function cover(box,start){
 box.classList.add('ncv');document.body.classList.add('ncov');if($('#scene')&&$('#panel'))document.body.classList.add('nhide');
 var h1=$('h1',box),f=box.firstElementChild;if(f&&f!==h1&&!f.className&&!f.querySelector('input'))f.className='nico';
 if($('.scene',box)&&f===$('.scene',box))f.classList.add('nrl');
 var rules=[].filter.call(box.children,function(e){return e.matches('.rules,.how,.hint')||(e.tagName==='DIV'&&!e.className&&!e.id&&e.textContent.trim().length>90&&!e.querySelector('button,input'))});
 var hint=[].filter.call(rules,function(e){return e.matches('.hint')});rules=rules.filter(function(e){return hint.indexOf(e)<0});
 rules.forEach(function(e){e.classList.add('nrl')});
 var sp=$('.spk',box);if(!start){row0(box,rules);return}var row=start.closest('.row')||start.closest('p')||start;if(row===start||row.tagName==='P'||row.querySelector('input')){var w=mk('div','nst');row===start?start.before(w):row.after(w);w.appendChild(start);if(row.tagName==='P')row.remove();row=w}else row.classList.add('nst');
 box.appendChild(row);
 if(sp)row.insertBefore(sp,row.firstChild);row0(box,rules)}
function row0(box,rules){
 if(rules.length){var k='neo-how-'+FILE,nw=0;try{nw=!localStorage.getItem(k)}catch(e){}var b=mk('button','nhow'+(nw?' nw':''),'❓ 게임 방법');b.type='button';b.onclick=function(){b.classList.remove('nw');try{localStorage.setItem(k,'1')}catch(e){}sheet(rules)};box.appendChild(b)}
 [].forEach.call(box.children,function(e,i){e.style.animationDelay=Math.min(.4,i*.06)+'s'})}
var SEL='#startRow button,#go,#start,#startBtn';
function scan(){var c=$('.ncv');if(c&&c.offsetParent){document.body.classList.add('ncov');return}
 var st=[].filter.call(document.querySelectorAll(SEL),function(e){return e.offsetParent})[0],h=st?st.closest('.intro,.card'):($('#app .intro')||$('#home')),ok=h&&$('h1',h)&&!h.closest('.modal');
 if(ok&&h.offsetParent){cover(h,st);return}
 document.body.classList.remove('ncov','nhide')}
/* 연출 */
var lx=innerWidth/2,ly=innerHeight/2;addEventListener('pointerdown',function(e){lx=e.clientX;ly=e.clientY},true);
var COL=['#ffd54f','#ff7aa8','#6ee7b7','#7cc7ff','#c4a5ff','#ffffff'];
function burst(x,y,n,far){if(calm||!document.body.animate)return;for(var i=0;i<n;i++)(function(i){var d=mk('div','nab');d.style.cssText='left:'+x+'px;top:'+y+'px;background:'+COL[i%6]+(i%3?'':';border-radius:50%');document.body.appendChild(d);var a=Math.random()*6.28,r=(far||140)*(.35+Math.random()),dx=Math.cos(a)*r,dy=Math.sin(a)*r-50;d.animate([{transform:'translate(-50%,-50%)',opacity:1},{transform:'translate('+dx+'px,'+dy+'px) rotate(300deg)',opacity:1,offset:.55},{transform:'translate('+dx*1.15+'px,'+(dy+170)+'px) rotate(600deg) scale(.4)',opacity:0}],{duration:750+Math.random()*450,easing:'cubic-bezier(.15,.7,.4,1)'}).onfinish=function(){d.remove()}})(i)}
var combo=0,own=/^(race|defense|ox|balloon|survivor|tteokrush|memory|sort|tug)$/.test(FILE);
function pop(t){var e=mk('div','nac',t);document.body.appendChild(e);setTimeout(function(){e.remove()},960)}
window.NEO={burst:burst,pop:pop,calm:calm};
try{if(typeof SND!=='undefined'&&SND.good){var g=SND.good,b=SND.bad,w=SND.win;SND.good=function(){g.apply(this,arguments);if(own)return;combo++;burst(lx,ly,12);if(combo>=3)pop(combo+'콤보!')};SND.bad=function(){b&&b.apply(this,arguments);if(own)return;combo=0;if(calm)return;var v=mk('div','nav');document.body.appendChild(v);setTimeout(function(){v.remove()},460)};if(w)SND.win=function(){w.apply(this,arguments);for(var i=0;i<3;i++)setTimeout(function(){burst(innerWidth*(.2+Math.random()*.6),innerHeight*(.2+Math.random()*.3),18,200)},i*260)}}}catch(e){}
var q=0,ask=function(){if(q)return;q=1;Promise.resolve().then(function(){q=0;scan()})};
['app','home','panel'].forEach(function(i){var e=document.getElementById(i);if(e)new MutationObserver(ask).observe(e,{childList:true})});
new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.classList&&n.classList.contains('modal')&&/🏆|🥇|🥈|🥉|⭐|🎉/.test(n.textContent)&&!/아쉬|무너/.test(n.textContent))n.classList.add('nwin')})})}).observe(document.body,{childList:true});
document.addEventListener('click',ask);scan();
})();
