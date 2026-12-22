/* 멈뭄미 게임교실 · 그림 방탈출 새 화면 (문제·규칙은 그대로, 화면과 연출만 새로) */
(function(){'use strict';
if(window.__neoRoom)return;window.__neoRoom=1;
var FILE=(location.pathname.split('/').pop()||'').replace('.html',''),app=document.getElementById('app');if(!app)return;
var art=function(i){return 'art/'+FILE+'_'+i+'.webp'},calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
var $=function(s,r){return(r||document).querySelector(s)},el=function(c,h){var d=document.createElement('div');d.className=c;if(h!=null)d.innerHTML=h;return d};
var l=document.createElement('link');l.rel='stylesheet';l.href='https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-dynamic-subset.min.css';document.head.appendChild(l);
var css=document.createElement('style');css.textContent=`
:root{--nr:20px;--ease:cubic-bezier(.2,.9,.25,1.15)}
body{font-family:Pretendard,'Gowun Dodum',system-ui,sans-serif!important;background:#0c0e16!important;overflow-x:hidden}
#nbg{position:fixed;inset:-30px;z-index:-2;background-size:cover;background-position:center;filter:blur(18px) brightness(.42) saturate(1.25);transition:background-image .6s}
#nbg:after{content:'';position:absolute;inset:0;background:radial-gradient(120% 90% at 50% 0,transparent 30%,#0008 100%)}
header{background:#0d1020c9;border:1px solid #ffffff1f;border-radius:18px;padding:8px 12px!important;box-shadow:0 6px 22px #0006}
.brand{font-size:19px!important;color:#fff!important;font-weight:400}
.pill,.stats .ghost,.brand a{background:#ffffff14!important;border:1px solid #ffffff22!important;color:#fff!important;font-weight:700}
.pill.lv{background:var(--gold)!important;color:#1a1300!important;border:0!important}
.btn{background:linear-gradient(180deg,color-mix(in srgb,var(--gold) 78%,#fff),var(--gold))!important;color:#1b1400!important;border-radius:16px!important;box-shadow:0 5px 0 color-mix(in srgb,var(--gold) 55%,#000),0 12px 26px color-mix(in srgb,var(--gold) 35%,transparent);transition:transform .12s,box-shadow .12s;font-weight:800!important}
.btn:active{transform:translateY(4px);box-shadow:0 1px 0 color-mix(in srgb,var(--gold) 55%,#000)}
.ghost{background:#ffffff17!important;color:#fff!important;border:1px solid #ffffff2b!important;border-radius:14px!important;font-weight:700}
.ghost:active{transform:scale(.95)}
/* 시작 화면 */
.wrap.nc{max-width:1180px!important}
.neo-cover{position:relative;overflow:hidden;border:0!important;padding:0!important;border-radius:28px!important;min-height:min(74vh,640px);display:flex;flex-direction:column;justify-content:flex-end;box-shadow:0 24px 70px #000a;background:#11131f!important;text-align:left!important}
.neo-cover .na{position:absolute;inset:0;background-size:cover;background-position:center;animation:nkb 22s ease-in-out infinite alternate}
@keyframes nkb{from{transform:scale(1.02)}to{transform:scale(1.13) translate(-1.6%,-1.4%)}}
.neo-cover .ns{position:absolute;inset:0;background:linear-gradient(180deg,#0000 0,#0002 34%,#070912d9 72%,#070912f7 100%),linear-gradient(90deg,#070912a6,#0709120d 72%)}
.neo-cover .nb{position:relative;padding:26px clamp(18px,4vw,44px) 28px}
.neo-cover .big,.neo-cover .big-emoji{display:inline-flex;width:76px;height:76px;align-items:center;justify-content:center;font-size:44px!important;line-height:1;border-radius:24px;background:#fff;box-shadow:0 10px 26px #0007;margin:0 0 10px;animation:npop .6s var(--ease) both}
.neo-cover .big img,.neo-cover .big-emoji img{width:52px;height:52px}
.neo-cover h1{font-size:clamp(34px,6vw,62px)!important;line-height:1.08;margin:0 0 8px!important;color:#fff!important;text-shadow:0 3px 0 color-mix(in srgb,var(--gold) 70%,#000),0 8px 30px #000c!important;animation:nup .55s .08s both}
.neo-cover .muted{color:#dfe3f5!important;font-weight:700;animation:nup .5s .14s both}
.neo-cover .story{background:none!important;border:0!important;padding:0!important;margin:10px 0 14px!important;color:#eef1ff;font-size:17px;line-height:1.65!important;max-width:820px;text-shadow:0 1px 6px #000;animation:nup .5s .2s both}
.neo-cover .steps{display:flex!important;flex-wrap:wrap;gap:8px!important;margin:0 0 16px!important;animation:nup .5s .26s both}
.neo-cover .steps div{display:flex;align-items:center;gap:7px;background:#ffffff1c!important;border:1px solid #ffffff26;border-radius:999px!important;padding:6px 13px!important;font-size:14px!important;color:#fff;font-weight:600}
.neo-cover .steps b{font-size:18px!important;display:inline!important}
.neo-cover #startBtn{font-size:24px!important;padding:15px 42px!important;border-radius:20px!important;animation:nup .5s .32s both,npulse 1.9s 1s ease-in-out infinite}
@keyframes npulse{50%{filter:brightness(1.12);transform:translateY(-3px) scale(1.025)}}
@keyframes nup{from{opacity:0;transform:translateY(22px)}}@keyframes npop{from{opacity:0;transform:scale(.3) rotate(-14deg)}}
.nrooms{position:absolute;right:clamp(14px,3vw,30px);top:20px;display:flex;gap:10px;z-index:2}
.nrooms i{width:104px;height:62px;border-radius:14px;border:3px solid #fff;background-size:cover;background-position:center;box-shadow:0 8px 20px #0008;position:relative;font-style:normal;overflow:hidden;animation:npop .5s var(--ease) both}
.nrooms i.lk:after{content:'🔒';position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:22px;background:#0a0c18b8}
.nrooms i span{position:absolute;left:5px;top:3px;font-size:12px;font-weight:800;color:#fff;text-shadow:0 1px 3px #000}
/* 방 화면 */
.roombar h2{color:#fff;font-size:24px!important;text-shadow:0 2px 10px #000}
.scene{border:0!important;border-radius:24px!important;box-shadow:0 0 0 4px #ffffffe6,0 20px 60px #000b!important}
.scene.nin{animation:nroom .7s cubic-bezier(.2,.8,.2,1) both}@keyframes nroom{from{opacity:0;transform:scale(.94)}}
.nfx{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.nfx i{position:absolute;border-radius:50%;background:radial-gradient(circle,#fff,#fff0 70%);opacity:0;animation:ndust linear infinite}
@keyframes ndust{0%{opacity:0;transform:translate(0,0)}15%,70%{opacity:.55}100%{opacity:0;transform:translate(38px,-170px)}}
.nstep{display:flex;gap:7px;align-items:center;margin:0 4px}.nstep i{width:30px;height:9px;border-radius:9px;background:#ffffff33}.nstep i.on{background:var(--gold);box-shadow:0 0 12px var(--gold)}.nstep i.cl{background:#5fe3a1}
.inv{background:#0d1020d9!important;border:1px solid #ffffff26!important;border-radius:22px!important;padding:10px 14px!important;min-height:78px!important;gap:10px!important}
.item{flex-direction:column;gap:1px!important;min-width:76px;background:linear-gradient(180deg,#fff,#e8ecfb)!important;color:#20243a!important;border:3px solid #fff!important;border-radius:18px!important;padding:6px 10px!important;font-size:13px!important;font-weight:800;box-shadow:0 5px 0 #0005;transition:transform .16s var(--ease)}
.item b,.item span:first-child{font-size:30px!important;line-height:1.15}.item b img,.item span img{width:34px;height:34px}
.item.sel{border-color:var(--gold)!important;transform:translateY(-10px) scale(1.06)!important;box-shadow:0 0 0 4px color-mix(in srgb,var(--gold) 45%,transparent),0 14px 22px #0007!important}
.item.nnew{animation:npop .55s var(--ease)}
#app>p.muted{color:#cfd5ef!important;text-align:center}
/* 창 */
.ov,.modal{background:#05060fc4!important}
.ov:not(.hide) .mcard,.modal.show .card{animation:nsheet .42s cubic-bezier(.2,.95,.3,1.08) both}@keyframes nsheet{from{opacity:0;transform:translateY(60px) scale(.94)}}
.mcard,.modal .card{border-radius:26px!important;border:1px solid #ffffff26!important;background:linear-gradient(180deg,#262b46,#191c2e)!important;box-shadow:0 30px 90px #000c!important}
.mx,.x{background:#ffffff1c!important;color:#fff!important;width:42px;height:42px;border-radius:50%!important;padding:0!important;font-size:18px!important}
.opt{background:#fff!important;color:#20243a!important;border:0!important;border-radius:18px!important;box-shadow:0 5px 0 #aab3d6;font-weight:800!important;transition:transform .1s,box-shadow .1s}.opt:hover{filter:brightness(1.03)}.opt:active{transform:translateY(4px);box-shadow:0 1px 0 #aab3d6}
.pad button:not(.c),.dial button{background:#fff!important;color:#20243a!important;border:0!important;border-radius:14px!important;box-shadow:0 4px 0 #aab3d6}.pad button:active{transform:translateY(3px)}
.lockform input{background:#fff!important;color:#20243a!important;border:0!important;border-radius:16px!important;box-shadow:inset 0 3px 0 #0002;font-weight:800}
.toast{background:#fff!important;color:#20243a!important;border:0!important;font-weight:800;box-shadow:0 14px 34px #0009;padding:12px 24px!important;font-size:18px!important}
.nburst{position:fixed;z-index:120;pointer-events:none;width:12px;height:12px;border-radius:4px}
.ndoor{position:fixed;inset:0;z-index:90;pointer-events:none;display:flex;align-items:center;justify-content:center;overflow:hidden}
.ndoor:before,.ndoor:after{content:'';position:absolute;top:0;bottom:0;width:51%;background:linear-gradient(90deg,#141830,#20264a);animation:ndl 1.5s cubic-bezier(.7,0,.2,1) both}
.ndoor:before{left:0;border-right:5px solid var(--gold)}.ndoor:after{right:0;border-left:5px solid var(--gold);animation-name:ndr}
@keyframes ndl{0%,45%{transform:none}100%{transform:translateX(-104%)}}@keyframes ndr{0%,45%{transform:none}100%{transform:translateX(104%)}}
.ndoor div{position:relative;z-index:2;background:#141830;border:5px solid var(--gold);border-radius:28px;padding:18px 44px;box-shadow:0 18px 50px #000a;text-align:center;color:#fff;font-family:'Black Han Sans',Pretendard;font-size:clamp(28px,6vw,54px);animation:ndt 1.5s both}.ndoor small{display:block;color:var(--gold);font-size:.5em;margin-bottom:4px}@keyframes ndt{0%{opacity:0;transform:scale(.7)}22%,48%{opacity:1;transform:none}75%,100%{opacity:0;transform:scale(1.25)}}
.nget{position:fixed;inset:0;z-index:95;pointer-events:none;display:flex;align-items:center;justify-content:center}.nget div{text-align:center;color:#fff;font-weight:800;font-size:22px;text-shadow:0 2px 10px #000;animation:nget 1.35s both}.nget b{display:flex;width:130px;height:130px;margin:0 auto 8px;align-items:center;justify-content:center;font-size:74px;border-radius:36px;background:radial-gradient(circle at 50% 35%,#fff,#ffe9a8);box-shadow:0 0 70px var(--gold)}.nget b img{width:84px;height:84px}@keyframes nget{0%{opacity:0;transform:scale(.2) rotate(-20deg)}25%{opacity:1;transform:scale(1.08)}35%,65%{opacity:1;transform:none}100%{opacity:0;transform:translateY(38vh) scale(.3)}}
.neo-end .nstars{font-size:58px;letter-spacing:8px;margin:6px 0}.neo-end .nstars span{display:inline-block;animation:npop .6s var(--ease) both;filter:drop-shadow(0 0 16px #ffd54f)}.neo-end .nstars span.off{filter:grayscale(1) brightness(.6)}
.neo-end .btn,.neo-end .ghost{padding:13px 24px!important;font-size:19px}.neo-end{text-align:center!important}.neo-end .story{margin-inline:auto!important}
#nmute{position:fixed;right:12px;bottom:12px;z-index:40;width:44px;height:44px;border-radius:50%;padding:0;background:#0d1020d9;color:#fff;border:1px solid #ffffff33;font-size:19px}
@media (max-width:760px){.nrooms i{width:66px;height:42px}.neo-cover .steps div{font-size:12.5px!important}.neo-cover{min-height:78vh}.brand a{display:none}}
@media (prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.01s!important;animation-iteration-count:1!important}}`;
document.head.appendChild(css);
var bg=document.createElement('div');bg.id='nbg';document.body.appendChild(bg);var setBg=function(i){bg.style.backgroundImage='url('+art(i)+')'};
/* 소리 */
var ac,mute=false;try{mute=localStorage.getItem('neo-mute')==='1'}catch(e){}
function beep(list,type,v){if(mute)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();var t=ac.currentTime;list.forEach(function(n){var o=ac.createOscillator(),g=ac.createGain();o.type=type||'sine';o.frequency.setValueAtTime(n[0],t+n[1]);if(n[3])o.frequency.exponentialRampToValueAtTime(n[3],t+n[1]+n[2]);g.gain.setValueAtTime(0,t+n[1]);g.gain.linearRampToValueAtTime(v||.12,t+n[1]+.012);g.gain.exponentialRampToValueAtTime(.0008,t+n[1]+n[2]);o.connect(g);g.connect(ac.destination);o.start(t+n[1]);o.stop(t+n[1]+n[2]+.02)})}catch(e){}}
var snd={tap:function(){beep([[620,0,.07,820]],'sine',.07)},get:function(){beep([[660,0,.12],[880,.09,.12],[1320,.18,.3]],'triangle',.13)},bad:function(){beep([[220,0,.18,150],[180,.12,.24,110]],'sawtooth',.05)},ok:function(){beep([[784,0,.14],[1046,.1,.16],[1568,.2,.34]],'triangle',.12)},door:function(){beep([[130,0,.5,70],[392,.35,.2],[523,.5,.2],[784,.65,.45]],'triangle',.12)}};
var mb=document.createElement('button');mb.id='nmute';mb.setAttribute('aria-label','소리 켜고 끄기');mb.textContent=mute?'🔇':'🔊';mb.onclick=function(){mute=!mute;mb.textContent=mute?'🔇':'🔊';try{localStorage.setItem('neo-mute',mute?'1':'0')}catch(e){}snd.tap()};document.body.appendChild(mb);
var lx=innerWidth/2,ly=innerHeight/2;document.addEventListener('pointerdown',function(e){lx=e.clientX;ly=e.clientY;if(e.target.closest&&e.target.closest('button,.hot,.item,a'))snd.tap()},true);
var COL=['#ffd54f','#ff7aa8','#6ee7b7','#7cc7ff','#c4a5ff','#ffffff'];
function burst(x,y,n,far){if(calm||!document.body.animate)return;for(var i=0;i<n;i++){var d=document.createElement('div');d.className='nburst';d.style.cssText='left:'+x+'px;top:'+y+'px;background:'+COL[i%6]+(i%3?'':';border-radius:50%');document.body.appendChild(d);var a=Math.random()*6.28,r=(far||150)*(.35+Math.random()),dx=Math.cos(a)*r,dy=Math.sin(a)*r-60;(function(d){d.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:'translate('+dx+'px,'+dy+'px) rotate('+(Math.random()*540)+'deg) scale(1)',opacity:1,offset:.55},{transform:'translate('+dx*1.15+'px,'+(dy+190)+'px) rotate(720deg) scale(.4)',opacity:0}],{duration:900+Math.random()*600,easing:'cubic-bezier(.15,.7,.4,1)'}).onfinish=function(){d.remove()}})(d)}}
var room=null,played=false,inv=null;
function door(n,name){var d=el('ndoor','<div><small>'+n+'</small>'+name+'</div>');document.body.appendChild(d);snd.door();setTimeout(function(){d.remove()},1550)}
function fit(){var s=$('.scene',app),w=$('.wrap');if(!w)return;if(!s){w.classList.add('nc');w.style.maxWidth='';return}w.classList.remove('nc');var v=$('svg',s),vb=v&&v.viewBox&&v.viewBox.baseVal,r=vb&&vb.width?vb.width/vb.height:16/9;var h=Math.max(300,innerHeight-($('.brand')&&innerWidth<760?280:244));w.style.maxWidth=Math.round(Math.min(1240,Math.max(560,h*r+24)))+'px'}
function cover(card){card.classList.add('neo-cover');var m=(card.textContent.match(/방\s*(\d)\s*개/)||[])[1]||3;var b=el('nb');while(card.firstChild)b.appendChild(card.firstChild);var a=el('na');a.style.backgroundImage='url('+art(1)+')';card.appendChild(a);card.appendChild(el('ns'));if(!calm)card.appendChild(dust(12));card.appendChild(b);var rs=el('nrooms');for(var i=1;i<=m;i++){var t=document.createElement('i');t.innerHTML='<span>방 '+i+'</span>';t.style.backgroundImage='url('+art(i)+')';t.style.animationDelay=(.25+i*.1)+'s';if(i>1)t.className='lk';rs.appendChild(t)}card.appendChild(rs);setBg(1)}
function dust(n){var f=el('nfx');for(var i=0;i<n;i++){var p=document.createElement('i'),s=4+Math.random()*9;p.style.cssText='width:'+s+'px;height:'+s+'px;left:'+Math.random()*100+'%;top:'+(30+Math.random()*70)+'%;animation-duration:'+(7+Math.random()*8)+'s;animation-delay:-'+Math.random()*12+'s';f.appendChild(p)}return f}
function end(card){card.classList.add('neo-cover','neo-end');var tx=card.textContent,h=+((tx.match(/힌트\s*(\d+)/)||[])[1]||0),st=h===0?3:h<=4?2:1;var b=el('nb');while(card.firstChild)b.appendChild(card.firstChild);var s=el('nstars');for(var i=0;i<3;i++){var q=document.createElement('span');q.textContent='⭐';if(i>=st)q.className='off';q.style.animationDelay=(.4+i*.25)+'s';s.appendChild(q)}var h1=$('h1',b);if(h1)h1.after(s);var n=room||1;var a=el('na');a.style.backgroundImage='url('+art(n)+')';card.append(a,el('ns'),b);if(played)for(i=0;i<5;i++)setTimeout(function(){burst(innerWidth*(.15+Math.random()*.7),innerHeight*(.2+Math.random()*.3),26,230)},i*330)}
function onRender(){var sb=$('#startBtn',app),sc=$('.scene',app),card=$('.card',app);
 if(sb&&card&&!card.classList.contains('neo-cover')){cover(card);room=null}
 else if(sc){played=true;var h=$('.roombar h2',app),m=h&&h.textContent.match(/방\s*(\d+)\s*\/\s*(\d+)\s*·?\s*(.*)/);if(m){var n=+m[1],N=+m[2];if(!$('.nstep',app)){var st=el('nstep');for(var i=1;i<=N;i++){var q=document.createElement('i');q.className=i<n?'cl':i===n?'on':'';st.appendChild(q)}h.after(st)}if(room!==n){setBg(n);sc.classList.add('nin');if(!calm)door('방 '+n+' / '+N,m[3]);else snd.door();room=n;inv=null}}if(!calm)sc.appendChild(dust(9));invent()}
 else if(card&&!sb&&!card.classList.contains('neo-cover')&&/\d\d:\d\d|기록/.test(card.textContent))end(card);
 fit()}
function invent(){var v=$('#inv',app);if(!v)return;var items=[].slice.call(v.querySelectorAll('.item')),ids=items.map(function(e){return e.dataset.i||e.dataset.id||e.textContent});if(inv)items.forEach(function(e,i){if(inv.indexOf(ids[i])<0){e.classList.add('nnew');got(e)}});inv=ids}
function got(e){var ic=e.firstElementChild,nm=e.textContent.replace(ic?ic.textContent:'','').replace('🔍','').trim();snd.get();if(calm)return;var g=el('nget','<div><b>'+(ic?ic.innerHTML:'🎁')+'</b>'+nm+' 획득!</div>');document.body.appendChild(g);setTimeout(function(){burst(innerWidth/2,innerHeight/2,16,170)},230);setTimeout(function(){g.remove()},1380)}
var busy=0;new MutationObserver(function(ms){var a=0,b=0;ms.forEach(function(m){if(m.target===app)a=1;else if(m.target.id==='inv')b=1});if(a)onRender();else if(b)invent()}).observe(app,{childList:true,subtree:true});
/* 정답·오답 연출 */
var body=document.getElementById('mbody');if(body)new MutationObserver(function(){var g=body.querySelector('.msg.good:not([data-n])');if(g&&g.textContent.trim()){g.dataset.n=1;snd.ok();var r=g.getBoundingClientRect();burst(r.left+r.width/2,r.top,24,190)}var x=body.querySelector('.msg.bad');if(x&&x.textContent.trim()&&x.dataset.n!==x.textContent+busy){var k=Date.now();if(!x._t||k-x._t>350){x._t=k;snd.bad();if(navigator.vibrate)try{navigator.vibrate(60)}catch(e){}}}}).observe(body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class']});
addEventListener('resize',fit);onRender();
})();
