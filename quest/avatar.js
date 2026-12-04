/* 내 3D 캐릭터 · 코인 지갑 · 뽑기 · 인벤토리 (모든 게임 공용) */
(function(){
const RAR={N:{n:'일반',c:'#9aa3b5',p:60,pt:2},R:{n:'레어',c:'#4a9dff',p:28,pt:5},E:{n:'에픽',c:'#a35bff',p:10,pt:10},L:{n:'레전더리',c:'#ffb020',p:2,pt:18}};
const SLOT={hd:{n:'아바타',e:'🙂',st:'luck'},o:{n:'옷',e:'👕',st:'hp'},s:{n:'신발',e:'👟',st:'focus'},h:{n:'모자',e:'🎩',st:'luck'},w:{n:'무기',e:'🗡️',st:'atk'},k:{n:'날개·망토',e:'🪽',st:'atk'}};
const STAT={atk:['⚔️','공격'],hp:['❤️','체력'],luck:['🍀','행운'],focus:['⏳','집중']};
// [id, 이름, 등급, (추가 능력치)]
const ITEMS=[
 ['hd0','갈색 짧은 머리','N'],['hd1','검정 짧은 머리','N'],['hd2','갈색 양갈래','N'],['hd3','검정 양갈래','N'],['hd4','노랑 머리','R'],['hd5','주황 양갈래','R'],['hd6','은빛 머리','E'],['hd7','분홍 양갈래','E'],['hd8','파랑 머리','R'],['hd9','초록 양갈래','L'],
 ['o0','빨강 티셔츠','N'],['o1','하늘 티셔츠','N'],['o2','초록 티셔츠','N'],['o3','분홍 티셔츠','N'],['o4','교복','R'],['o5','색동 한복','R'],['o6','공룡 잠옷','E'],['o7','기사 갑옷','E',{atk:4}],['o8','마법사 로브','E',{focus:4}],['o9','히어로 슈트','L',{atk:6}],['o10','우주복','L',{focus:6}],['o11','요리사 옷','R'],
 ['s0','빨강 운동화','N'],['s1','파랑 운동화','N'],['s2','노랑 장화','R'],['s3','방울 구두','R'],['s4','모험가 부츠','E'],['s5','기사 철신','E',{hp:4}],['s6','황금 운동화','L',{luck:6}],['s7','로켓 신발','L',{atk:4}],
 ['h0','노랑 모자','N'],['h10','파랑 모자','N'],['h1','털실 비니','N'],['h2','밀짚모자','R'],['h3','헤드폰','R'],['h4','고양이 귀','R'],['h5','꽃 화관','E'],['h6','기사 투구','E',{hp:5}],['h7','해적 모자','E',{atk:3}],['h8','마법사 모자','L',{focus:6}],['h9','황금 왕관','L',{hp:6}],
 ['w0','나뭇가지','N'],['w1','뿅망치','N'],['w2','연필 검','R'],['w3','자 검','R'],['w4','막대 사탕','E'],['w5','별 마법봉','E',{luck:4}],['w6','번개 검','L',{focus:4}],['w7','용의 검','L',{hp:6}],
 ['k0','빨강 망토','R'],['k4','보라 망토','R'],['k1','나비 날개','E',{luck:4}],['k2','천사 날개','L',{hp:6}],['k3','로켓 배낭','L',{focus:6}]];
const IT={};ITEMS.forEach(([id,n,r,x])=>{const slot=id.replace(/\d+/g,'');IT[id]={id,n,r,slot,x:x||{}}});
const MACH=[{k:'hd',n:'아바타 뽑기',slots:['hd'],c:'#ff8fc0'},{k:'h',n:'모자 뽑기',slots:['h'],c:'#ffc928'},{k:'w',n:'무기 뽑기',slots:['w'],c:'#ff6a7e'},{k:'s',n:'신발 뽑기',slots:['s'],c:'#5bc0eb'},{k:'o',n:'옷·날개 뽑기',slots:['o','k'],c:'#7ed05e'}];
const PRICE={one:50,ten:450},PITY=30;
const KEY='av-data';
const DEF={coins:200,inv:{hd0:1,hd2:1,o0:1,s0:1},look:{hd:'hd0',o:'o0',s:'s0',h:'',w:'',k:''},pity:{},log:[],coupons:[],spent:0,earned:200};
let D;try{D=JSON.parse(localStorage.getItem(KEY))}catch(e){}D=Object.assign(JSON.parse(JSON.stringify(DEF)),D||{});
const save=()=>{try{D.pw=power();localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}dispatchEvent(new Event('av-change'))};
function itemStats(id){const it=IT[id];if(!it)return{};const lv=D.inv[id]||1;const m=1+(Math.min(lv,5)-1)*0.2;const o={};o[SLOT[it.slot].st]=Math.round(RAR[it.r].pt*m);for(const k in it.x)o[k]=(o[k]||0)+Math.round(it.x[k]*m);return o}
function stats(){const s={atk:0,hp:0,luck:0,focus:0};Object.values(D.look).forEach(id=>{if(!id)return;const st=itemStats(id);for(const k in st)s[k]+=st[k]});return s}
function power(){const s=stats();return s.atk*3+s.hp*2+s.luck*2+s.focus*2}
// 코인
function add(n,why){n=Math.round(n);if(!n)return;D.coins+=n;D.earned=(D.earned||0)+n;D.log.unshift({t:Date.now(),n,why});D.log=D.log.slice(0,40);save();toast(`🪙 +${n} 코인${why?' · '+why:''}`)}
function spend(n){if(D.coins<n)return false;D.coins-=n;D.spent=(D.spent||0)+n;save();return true}
// 뽑기
function roll(m,guar){const pool=ITEMS.map(i=>IT[i[0]]).filter(i=>m.slots.includes(i.slot));
  D.pity[m.k]=(D.pity[m.k]||0)+1;let r;const x=Math.random()*100;
  if(D.pity[m.k]>=PITY)r=Math.random()<.2?'L':'E';else r=x<RAR.L.p?'L':x<RAR.L.p+RAR.E.p?'E':x<RAR.L.p+RAR.E.p+RAR.R.p?'R':'N';
  if(guar&&r==='N')r='R';if(r==='E'||r==='L')D.pity[m.k]=0;
  let c=pool.filter(i=>i.r===r);if(!c.length)c=pool;const it=c[Math.floor(Math.random()*c.length)];
  const isNew=!D.inv[it.id];D.inv[it.id]=Math.min(5,(D.inv[it.id]||0)+1);return{it,isNew,lv:D.inv[it.id]}}
function gacha(mk,ten){const m=MACH.find(x=>x.k===mk);const cost=ten?PRICE.ten:PRICE.one;if(!spend(cost))return null;const out=[];for(let i=0;i<(ten?10:1);i++)out.push(roll(m,ten&&i===9));save();return out}
function equip(id){const it=IT[id];if(!it||!D.inv[id])return;D.look[it.slot]=D.look[it.slot]===id&&!['hd','o','s'].includes(it.slot)?'':id;save()}
// 그리기: 레이어 순서
const BASE=((document.currentScript&&document.currentScript.src)||'').replace(/[^/]*$/,'');
const ORD={f:['k','o','s','hd','h','w'],b:['o','s','hd','h','w','k']};
function layers(look,v){look=look||D.look;v=v||'f';return ORD[v].map(sl=>look[sl]).filter(Boolean).map(id=>`${BASE}art/av/${id}_${v}.webp`)}
function dom(look,v,cls){return `<span class="av3 ${cls||''}">${layers(look,v).map(s=>`<img src="${s}" alt="">`).join('')}</span>`}
const cache={};
function canvas(v,look){const ls=layers(look,v);const key=ls.join('|');if(cache[key])return cache[key];const c=document.createElement('canvas');c.width=c.height=384;const cx=c.getContext('2d');
  cache[key]=c;let i=0;const next=()=>{if(i>=ls.length)return;const im=new Image();im.onload=()=>{cx.drawImage(im,0,0,384,384);i++;next()};im.onerror=()=>{i++;next()};im.src=ls[i]};next();return c}
function toast(t){let w=document.getElementById('avtoast');if(!w){w=document.createElement('div');w.id='avtoast';document.body.appendChild(w)}const d=document.createElement('div');d.textContent=t;w.appendChild(d);setTimeout(()=>d.remove(),2600)}
const css=`.av3{position:relative;display:inline-block;width:120px;aspect-ratio:1}.av3 img{position:absolute;inset:0;width:100%;height:100%}
#avtoast{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:200;display:flex;flex-direction:column;gap:6px;align-items:center;pointer-events:none}
#avtoast div{background:linear-gradient(#ffd75e,#f0a91d);color:#4a2c00;font-family:Jua,sans-serif;font-size:18px;border-radius:999px;padding:7px 18px;box-shadow:0 5px 0 #a06a00,0 8px 18px #0005;animation:avt .35s cubic-bezier(.3,1.6,.6,1)}
@keyframes avt{from{transform:translateY(20px) scale(.7);opacity:0}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
window.AV={BASE,RAR,SLOT,STAT,IT,ITEMS,MACH,PRICE,PITY,get data(){return D},stats,itemStats,power,add,spend,gacha,equip,layers,dom,canvas,toast,save};
})();
