/* 새 게임 공용: 학년 선택, 퀴즈 패널, 효과음, 과목별 평가 리포트 */
(function(){
const P=new URLSearchParams(location.search);
const G=Math.min(6,Math.max(1,+(window.NG_GRADE||P.get('g')||localStorage.getItem('ng-grade')||3)));
try{localStorage.setItem('ng-grade',G)}catch(e){}
const recent=[];
// 난이도 자동 조절: 1 기본 → 2 응용 → 3 심화 (연속 3번 맞히면 올라가고, 2번 틀리면 내려감)
const LVN=['','기본','응용','심화'];let LV=1,streak=0,miss=0;
function next(opt){const o=Object.assign({lv:LV},opt||{});for(let i=0;i<25;i++){const q=QB.make(G,o);if(!recent.includes(q.q)){recent.push(q.q);if(recent.length>60)recent.shift();return q}}return QB.make(G,o)}
// 효과음
let AC=null;function tone(f,d=0.12,type='sine',v=0.15){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,AC.currentTime);g.gain.exponentialRampToValueAtTime(0.001,AC.currentTime+d);o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}}
const SND={good:()=>{tone(660,.1,'triangle');setTimeout(()=>tone(990,.14,'triangle'),90)},bad:()=>tone(160,.25,'sawtooth',.1),coin:()=>{tone(1200,.06,'square',.06);setTimeout(()=>tone(1600,.08,'square',.06),50)},pop:()=>tone(520,.08,'triangle'),win:()=>[523,659,784,1046].forEach((f,i)=>setTimeout(()=>tone(f,.18,'triangle'),i*120))};
// 읽어 주기 (1~2학년 기본 켜짐)
let TTS=G<=2;function say(t){if(!TTS||!window.speechSynthesis)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t.replace(/[□]/g,'네모').replace(/×/g,'곱하기').replace(/÷/g,'나누기').replace(/−/g,'빼기'));u.lang='ko-KR';u.rate=.95;speechSynthesis.speak(u)}catch(e){}}
// 기록
const stat={};function rec(s,ok){stat[s]=stat[s]||{o:0,n:0};stat[s].n++;if(ok)stat[s].o++;
  if(ok){streak++;miss=0;if(streak>=3&&LV<3){LV++;streak=0;lvToast()}}else{streak=0;miss++;if(miss>=2&&LV>1){LV--;miss=0;lvToast()}}}
function lvToast(){try{const d=document.createElement('div');d.className='ng-lv-toast';d.textContent=['','🌱 기본 문제로!','🔥 응용 문제 도전!','⚡ 심화 문제 도전!'][LV];document.body.appendChild(d);setTimeout(()=>d.remove(),1600)}catch(e){}}
function report(){const rows=Object.entries(stat).sort((a,b)=>b[1].n-a[1].n);if(!rows.length)return'<p class="ng-muted">아직 푼 문제가 없어요.</p>';
  let tot=0,ok=0;rows.forEach(([s,v])=>{tot+=v.n;ok+=v.o});
  return `<div class="ng-rep"><div class="ng-rep-h">📊 과목별 정답률 <b>${Math.round(ok/tot*100)}%</b> (${ok}/${tot})</div>`+rows.map(([s,v])=>{const p=Math.round(v.o/v.n*100);return `<div class="ng-row"><span>${QB.SUBJ_EMOJI[s]||'📘'} ${s}</span><i><u style="width:${p}%;background:${p>=80?'#3ed47a':p>=50?'#ffc928':'#ff6a7e'}"></u></i><b>${v.o}/${v.n}</b></div>`}).join('')+'</div>'}
// 퀴즈 패널: 콜백(ok, q)
function ask(opt,cb){
  const q=next(opt);const wrap=document.createElement('div');wrap.className='ng-ask';
  const n=opt&&opt.n||4;let ch=q.ch.slice(0,4);if(n<4){ch=[q.a,...q.ch.filter(x=>x!==q.a).slice(0,n-1)].sort(()=>Math.random()-.5)}
  wrap.innerHTML=`<div class="ng-card ng-pop"><div class="ng-subj">${QB.SUBJ_EMOJI[q.s]||'📘'} ${q.s} <span class="ng-lv l${q.lv||1}">${LVN[q.lv||1]}</span></div><div class="ng-q">${q.q}</div>${opt&&opt.time?'<div class="ng-tbar"><i></i></div>':''}<div class="ng-ch">${ch.map(c=>`<button>${c}</button>`).join('')}</div></div>`;
  document.body.appendChild(wrap);say(q.q);
  let done=false,timer=null;
  const fin=(ok,btn)=>{if(done)return;done=true;clearTimeout(timer);rec(q.s,ok);
    wrap.querySelectorAll('.ng-ch button').forEach(b=>{if(b.textContent===q.a)b.classList.add('ok');b.disabled=true});
    if(!ok&&btn)btn.classList.add('no');ok?SND.good():SND.bad();
    setTimeout(()=>{wrap.remove();cb(ok,q)},ok?380:1100)};
  wrap.querySelectorAll('.ng-ch button').forEach(b=>b.onclick=()=>fin(b.textContent===q.a,b));
  if(opt&&opt.time){const bar=wrap.querySelector('.ng-tbar i');bar.style.transition=`width ${opt.time}s linear`;requestAnimationFrame(()=>requestAnimationFrame(()=>bar.style.width='0%'));timer=setTimeout(()=>fin(false,null),opt.time*1000)}
  const key=e=>{if(done){removeEventListener('keydown',key);return}const k=+e.key;if(k>=1&&k<=ch.length){wrap.querySelectorAll('.ng-ch button')[k-1].click()}};addEventListener('keydown',key);
  return q;
}
function gradeBar(title){const d=document.createElement('div');d.className='ng-top';
  d.innerHTML=`<a href="${window.NG_HOME||(window.NG_GRADE?'../index.html':'index.html')}" class="ng-home">🏠${window.NG_GRADE?' <small style="font-size:14px">'+(window.NG_HOME?'처음으로':'방탈출 모음집')+'</small>':''}</a><b>${title}</b><span class="ng-sp"></span>${window.AV?`<a href="mychar.html" class="ng-me" title="내 캐릭터">${AV.dom(null,'f')}<span id="ngcoin">🪙 ${AV.data.coins}</span></a>`:''}${window.NG_GRADE?'':`<span class="ng-gr">${[1,2,3,4,5,6].map(g=>`<a href="?g=${g}" class="${g===G?'on':''}">${g}학년</a>`).join('')}</span>`}<button class="ng-tts" title="문제 읽어 주기">${TTS?'🔊':'🔈'}</button>`;
  document.body.prepend(d);if(window.AV)addEventListener('av-change',()=>{const c=document.getElementById('ngcoin');if(c)c.textContent='🪙 '+AV.data.coins});d.querySelector('.ng-tts').onclick=e=>{TTS=!TTS;e.target.textContent=TTS?'🔊':'🔈'}}
const css=`
.ng-top{position:sticky;top:0;z-index:50;display:flex;align-items:center;gap:8px;padding:8px 12px;background:#0d1030dd;backdrop-filter:blur(8px);color:#fff;font-family:Jua,sans-serif;border-bottom:2px solid #ffffff22}
.ng-top b{font-size:20px}.ng-sp{flex:1}.ng-home{text-decoration:none;font-size:20px}
.ng-gr a{color:#fff;text-decoration:none;font-size:14px;padding:3px 9px;border-radius:999px;background:#ffffff18;margin-left:3px}.ng-gr a.on{background:#ffc928;color:#3a2a00}
.ng-me{display:flex;align-items:center;gap:4px;text-decoration:none;color:#4a2c00;background:linear-gradient(#ffd75e,#f0a91d);border-radius:999px;padding:0 12px 0 2px;height:36px;font-size:16px;box-shadow:0 3px 0 #a06a00}.ng-me .av3{width:44px;margin-top:-10px}
.ng-tts{background:#ffffff18;border:none;border-radius:50%;width:34px;height:34px;font-size:17px;cursor:pointer}
.ng-ask{position:fixed;inset:0;z-index:90;background:#0a0c22aa;display:flex;align-items:center;justify-content:center;padding:14px;backdrop-filter:blur(3px)}
.ng-card{width:min(620px,100%);background:linear-gradient(#ffffff,#f1f3ff);border-radius:28px;padding:20px 18px 18px;box-shadow:0 10px 0 #b9b6e8,0 18px 40px #0007;text-align:center;font-family:Jua,sans-serif;color:#23204a;border:4px solid #fff}
.ng-lv{display:inline-block;margin-left:6px;border-radius:999px;padding:0 8px;font-size:13px;background:#fff;color:#2f9e44}.ng-lv.l2{color:#e8590c}.ng-lv.l3{color:#d6336c}.ng-lv-toast{position:fixed;left:50%;top:18%;transform:translateX(-50%);z-index:99999;background:#23204a;color:#ffe066;font:22px Jua,sans-serif;padding:10px 22px;border-radius:999px;white-space:nowrap;box-shadow:0 6px 20px #0006;animation:ngpop .3s}.ng-subj{display:inline-block;background:#7048e8;color:#fff;border-radius:999px;padding:3px 14px;font-size:16px;margin-bottom:6px}
.ng-q{font-size:clamp(22px,4vw,32px);line-height:1.35;margin:6px 0 12px;word-break:keep-all}
.ng-tbar{height:10px;background:#e2e0f5;border-radius:99px;overflow:hidden;margin:0 0 12px}.ng-tbar i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#ff6a7e,#ffc928)}
.ng-ch{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.ng-ch button{font-family:Jua,sans-serif;font-size:clamp(17px,3vw,24px);padding:14px 8px;border-radius:18px;border:3px solid #c9c4f0;background:linear-gradient(#fff,#f3f1ff);box-shadow:0 6px 0 #c9c4f0;cursor:pointer;color:#23204a;word-break:keep-all}
.ng-ch button:hover{transform:translateY(-2px)}.ng-ch button:active{transform:translateY(4px);box-shadow:0 2px 0 #c9c4f0}
.ng-ch button.ok{background:linear-gradient(#5ee89a,#2fbf6c);border-color:#a8ffc8;color:#fff;box-shadow:0 6px 0 #1f8a4c}
.ng-ch button.no{background:linear-gradient(#ff8a9a,#e8485e);border-color:#ffc0c8;color:#fff;box-shadow:0 6px 0 #a02a3c;animation:ngshake .35s}
@keyframes ngshake{25%,75%{transform:translateX(-6px)}50%{transform:translateX(6px)}}
.ng-pop{animation:ngpop .35s cubic-bezier(.3,1.6,.6,1)}@keyframes ngpop{from{transform:scale(.6);opacity:0}}
.ng-rep{background:#fff;border-radius:20px;padding:12px 14px;color:#23204a;text-align:left;margin:10px 0}
.ng-rep-h{font-size:18px;margin-bottom:6px}.ng-row{display:grid;grid-template-columns:110px 1fr 54px;gap:8px;align-items:center;margin:4px 0;font-size:15px}
.ng-row i{height:12px;background:#eee;border-radius:9px;overflow:hidden}.ng-row u{display:block;height:100%;text-decoration:none}
.ng-muted{opacity:.7}
.ng-btn{font-family:Jua,sans-serif;font-size:22px;border:none;border-radius:18px;padding:12px 26px;background:linear-gradient(#ffd75e,#f0a91d);color:#4a2c00;box-shadow:0 6px 0 #a06a00,0 10px 18px #0004;cursor:pointer}
.ng-btn:active{transform:translateY(4px);box-shadow:0 2px 0 #a06a00}
.ng-btn.blue{background:linear-gradient(#7aa8ff,#4a6fe8);color:#fff;box-shadow:0 6px 0 #2a45a8,0 10px 18px #0004}
`;const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const fl=document.createElement('link');fl.rel='stylesheet';fl.href='https://fonts.googleapis.com/css2?family=Jua&display=swap';document.head.appendChild(fl);
window.NG={G,ask,next,rec,report,SND,say,gradeBar,stat,get lv(){return LV}};
})();
