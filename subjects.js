/* 여러 교과 문제 내기 — 고른 과목에서 골고루, 이 기기에서 아직 안 나온 문제부터 무작위로 뽑아요.
   ASK.next({short:true}) → NK.math()와 같은 모양 {q,plain,ch,str,ok}
   먼저 불러올 것: neo-kit.js, quest/qb_ko.js, qb_facts.js, qb_etc.js, qbank.js, qb_plus.js */
(function(){'use strict';
const G=GRADE,lvN=()=>LV==='easy'?1:LV==='hard'?3:2;
const EMO={수학:'🔢',국어:'📖',통합:'🌈',안전:'🦺',사회:'🌏',과학:'🔬',영어:'🔤',도덕:'💗',예체능:'🎨',음악:'🎵',미술:'🎨',체육:'⚽',실과:'🛠️'};
/* [과목 버튼 이름, 이모지, 들어가는 과목들, 나오는 비율] */
const SUB=G<=2?[['수학','🔢',['수학'],3],['국어','📖',['국어'],3],['통합·안전','🌈',['통합','안전'],3]]
  :[['수학','🔢',['수학'],3],['국어','📖',['국어'],2],['사회','🌏',['사회'],2],['과학','🔬',['과학'],2],['영어','🔤',['영어'],2],[G>=5?'도덕·실과·예체능':'도덕·예체능','🎨',['도덕','실과','예체능','음악','미술','체육'],1]];
const KEY_ON='subj-on',KEY_SEEN='subj-seen';
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36)};
const id=it=>hash(it.q+'|'+it.a);
const J={'은(는)':['은','는'],'이(가)':['이','가'],'을(를)':['을','를'],'와(과)':['과','와'],'과(와)':['과','와'],'(으)로':['으로','로']};
const josa=t=>t.replace(/([\s\S])([’”)\]]?)(은\(는\)|이\(가\)|을\(를\)|와\(과\)|과\(와\)|\(으\)로)/g,(m,c,q,j)=>{const k=c.charCodeAt(0);let b;if(k>=0xAC00&&k<=0xD7A3){b=(k-0xAC00)%28;if(j==='(으)로'&&b===8)b=0}else if(/[0-9]/.test(c))b='013678'.includes(c)?1:0;else return m;return c+q+J[j][b?0:1]}).replace(/([가-힣])’라는 뜻/g,(m,c)=>(c.charCodeAt(0)-0xAC00)%28?c+'’이라는 뜻':m);
/* 문제가 제대로 된 것인지 (예전 은행에서 보기가 헷갈리는 문제는 빼요. ‘배’는 과일이면서 탈것) */
const SKIP=/중 먼저 일어난 일은|용수철에 매단 물체가|직렬로 많이 연결/;
const good=it=>it&&it.q&&it.a&&it.w&&it.w.length===3&&new Set([it.a,...it.w]).size===4&&it.w.every(Boolean)&&!SKIP.test(it.q)&&it.a!=='배';
const fits=(it,short)=>!short||it.q.length<=32&&[it.a,...it.w].every(x=>x.length<=13);

/* 손으로 쓴 문제 은행 (예전 은행 + 새 은행), 과목별 */
let BANK=null;
function bank(){if(BANK)return BANK;BANK={};const seen=new Set();
  const add=(s,q,a,w,lv)=>{const it={s,q:josa(q),a,w,lv};if(!good(it))return;const k=id(it);if(seen.has(k))return;seen.add(k);it.id=k;(BANK[s]=BANK[s]||[]).push(it)};
  if(window.QPLUS){QPLUS.bank(G).forEach(x=>add(x.s,x.q,x.a,x.w,1));
    QPLUS.pairs(G).forEach(p=>{const mk=(tp,i,o)=>p.L.forEach(x=>{const w=shuffle([...new Set(p.L.map(y=>y[o]))].filter(v=>v!==x[o])).slice(0,3);add(p.s,tp.replace('%',x[i]),x[o],w,1)});if(p.fw)mk(p.fw,0,1);if(p.bw)mk(p.bw,1,0)})}
  if(window.QB)(QB.B[G]||[]).forEach(x=>x[0]!=='수학'&&add(x[0],x[1],x[2],x.slice(3,6),1));
  if(window.QETC)(QETC.E[G]||[]).forEach(x=>add(x[0],x[1],x[2],x.slice(3,6),x[6]||1));
  return BANK}
/* 낱말표로 그때그때 만드는 문제 */
const MAKE={국어:()=>window.QKO&&QKO.gen(G,lvN()),영어:()=>window.QFACT&&QFACT.en(G,lvN()),사회:()=>window.QFACT&&QFACT.soc(G,lvN()),과학:()=>window.QFACT&&QFACT.sci(G,lvN())};

/* 나온 문제 기억: 은행 문제는 다 나올 때까지, 만든 문제는 최근 200개 */
let SEEN=read(KEY_SEEN,{b:{},m:[]});if(!SEEN.b||!Array.isArray(SEEN.m))SEEN={b:{},m:[]};
function fromBank(s,names,short){const all=[].concat(...names.map(n=>bank()[n]||[])).filter(x=>x.lv<=lvN()+1&&fits(x,short));if(!all.length)return null;
  let used=new Set(SEEN.b[s]||[]),left=all.filter(x=>!used.has(x.id));
  if(!left.length){const ids=new Set(all.map(x=>x.id));SEEN.b[s]=(SEEN.b[s]||[]).filter(i=>!ids.has(i));left=all}
  const it=NK.pick(left);(SEEN.b[s]=SEEN.b[s]||[]).push(it.id);return it}
function fromMake(s,short){if(!MAKE[s])return null;for(let i=0;i<40;i++){let it=null;try{it=MAKE[s]()}catch(e){}if(!it||it.lv===1&&G>=5&&LV!=='easy'&&Math.random()<.7)continue;it={s,q:josa(it.q),a:String(it.a),w:(it.w||[]).map(String)};if(!good(it)||!fits(it,short))continue;const k=id(it);if(SEEN.m.includes(k)||(SEEN.b[s]||[]).includes(k))continue;SEEN.m.push(k);if(SEEN.m.length>200)SEEN.m.shift();return it}return null}

/* 고른 과목 */
let ON=read(KEY_ON,null);const names=SUB.map(x=>x[0]);ON=Array.isArray(ON)?ON.filter(x=>names.includes(x)):[];if(!ON.length)ON=names.slice();
let bag=[],last='';
function subject(){if(!bag.length){SUB.filter(x=>ON.includes(x[0])).forEach(x=>{for(let i=0;i<x[3];i++)bag.push(x)});bag=shuffle(bag)}
  let i=bag.findIndex(x=>x[0]!==last);if(i<0)i=0;const s=bag.splice(i,1)[0];last=s[0];return s}

const size=n=>n<=5?'':n<=9?' m':' l';
const tag=s=>`<span class="sbj">${EMO[s]||'📚'} ${s}</span>`;
function wrap(it){const ch=shuffle([it.a,...it.w]),big=Math.max(...ch.map(x=>x.length));
  return{sub:it.s,q:`${tag(it.s)}<span class="sq${it.q.length>22?' l':it.q.length>12?' m':''}">${esc(it.q)}</span>`,plain:it.q,ch:ch.map(c=>`<span class="sa${size(big)}">${esc(c)}</span>`),str:ch,ok:ch.indexOf(it.a)}}
/* 수학 문장의 ‘18은(는)’, ‘(분수)은(는)’도 자연스럽게 */
const josaMath=t=>josa(t.replace(/<i>(\d+)<\/i><i>(\d+)<\/i><\/span>(은\(는\)|이\(가\)|을\(를\)|와\(과\)|과\(와\))/g,(m,n,d,j)=>m.slice(0,-j.length)+josa(n+j).slice(n.length)));
function math(){let Q;for(let i=0;i<20;i++){Q=NK.math(4);const k=hash(String(Q.plain));if(!SEEN.m.includes(k)){SEEN.m.push(k);if(SEEN.m.length>200)SEEN.m.shift();break}}return Object.assign({},Q,{sub:'수학',q:(ON.length>1?tag('수학'):'')+`<span class="sw">${josaMath(Q.q)}</span>`})}
function next(o){o=o||{};try{const s=subject();if(s[0]==='수학')return math();
    const key=s[2][0];let it=Math.random()<.65?fromBank(s[0],s[2],o.short):fromMake(key,o.short);it=it||fromBank(s[0],s[2],o.short)||fromMake(key,o.short);
    if(it)return wrap(it)}catch(e){console.warn(e)}finally{write(KEY_SEEN,SEEN)}return NK.math(4)}

/* 시작 화면 과목 고르기 */
function ui(el){if(!el)return;const draw=()=>{const all=ON.length===names.length;el.className='subj';el.innerHTML=`<b>📚 어떤 과목 문제를 풀까요?</b><div><button type="button" data-s="" class="${all?'on':''}" aria-pressed="${all}">🎲 골고루</button>${SUB.map(x=>{const on=!all&&ON.includes(x[0]);return`<button type="button" data-s="${x[0]}" class="${on?'on':''}" aria-pressed="${on}">${x[1]} ${x[0]}</button>`}).join('')}</div>`;
    el.querySelectorAll('button').forEach(b=>b.onclick=()=>{const s=b.dataset.s;if(!s)ON=names.slice();else if(ON.length===names.length)ON=[s];else if(ON.includes(s))ON=ON.length>1?ON.filter(x=>x!==s):names.slice();else ON=names.filter(x=>ON.includes(x)||x===s);bag=[];write(KEY_ON,ON);draw()})};draw()}

const css=document.createElement('style');css.textContent=`
.sbj{display:block;width:fit-content;margin:0 auto 6px;background:#e6ecff;color:#3a4a9a;border-radius:99px;padding:2px 14px;font-size:17px;line-height:1.5}
.sq,.sw{word-break:keep-all;overflow-wrap:anywhere}.sq{line-height:1.3;width:100%}.sq.m{font-size:.8em}.sq.l{font-size:.66em}
.sa{display:inline-block;word-break:keep-all;overflow-wrap:anywhere;line-height:1.2}.sa.m{font-size:.78em}.sa.l{font-size:.7em}
.dfqt:has(.sbj){flex-direction:column;flex-wrap:nowrap}
@media(max-aspect-ratio:1/1){.dfa:has(.sa){grid-template-columns:1fr 1fr}.sbj{font-size:14px;margin-bottom:2px}}
.subj{margin:12px auto;text-align:center;font-family:Jua,sans-serif;max-width:760px}.subj>b{display:block;font-weight:400;font-size:20px;margin-bottom:8px}.subj>div{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.subj button{font:400 18px Jua,sans-serif;min-height:46px;padding:6px 16px;border-radius:99px;border:3px solid #9db4ff;background:#fff;color:#1b1f4a;cursor:pointer}.subj button.on{background:#ffb01f;border-color:#ff7a1f;box-shadow:0 0 0 3px #fff6}
`;document.head.appendChild(css);
window.ASK={next,ui,bank,count:()=>{const b=bank();return Object.fromEntries(Object.keys(b).map(k=>[k,b[k].length]))}};
})();
