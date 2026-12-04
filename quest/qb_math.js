/* 수학 문제 생성기 — 학년·난이도(1 기본, 2 응용, 3 심화)별 */
(function(){
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const P=a=>a[Math.floor(Math.random()*a.length)];
const gcd=(a,b)=>b?gcd(b,a%b):a, lcm=(a,b)=>a/gcd(a,b)*b;
const fr=(n,d)=>{const g=gcd(Math.abs(n),d);n/=g;d/=g;return d===1?String(n):n>d?`${Math.floor(n/d)}과 ${n%d}/${d}`:`${n}/${d}`};
const frs=(n,d)=>{const g=gcd(Math.abs(n),d);return `${n/g}/${d/g}`}; // 가분수 그대로
const num=n=>Number.isInteger(n)?String(n):String(+n.toFixed(4));
function near(a,k){const s=new Set();let t=0;while(s.size<3&&t<80){t++;const d=R(1,Math.max(2,k))*(Math.random()<.5?-1:1);const v=a+d;if(v!==a&&v>=0)s.add(v)}let x=1;while(s.size<3){if(a+x!==a)s.add(a+x);x++}return[...s]}
function nearDec(a,step){const s=new Set();let t=0;while(s.size<3&&t<80){t++;const v=+(a+R(1,5)*step*(Math.random()<.5?-1:1)).toFixed(3);if(v!==a&&v>=0)s.add(v)}return[...s].map(num)}
const Q=(q,a,w,lv)=>({q,a:String(a),w:w.map(String),lv});
const QN=(q,a,lv,k)=>Q(q,a,near(a,k||Math.max(3,Math.round(Math.abs(a)*.15))),lv);
const NAMES=['지우','서아','지호','수아','하리','유나','도희','세아','채아','주호','시우','예나'];
const T={};
// ---------- 1학년 ----------
T[1]=[
 lv=>{const m=lv===1?9:lv===2?18:30;const a=R(1,m),b=R(1,Math.min(9,m));return QN(`${a} + ${b} = ?`,a+b,lv,3)},
 lv=>{const m=lv===1?10:lv===2?19:40;const a=R(3,m),b=R(1,Math.min(a,9));return QN(`${a} − ${b} = ?`,a-b,lv,3)},
 lv=>{const t=R(2,10),a=R(1,t-1);return QN(`${t}은(는) ${a}와(과) 몇으로 가를 수 있나요?`,t-a,lv,2)},
 lv=>{const a=R(1,lv>1?99:50);return Q(`${a}보다 1 큰 수는?`,a+1,[a-1,a+2,a+10],lv)},
 lv=>{const a=R(10,lv>1?99:50);return Q(`10개씩 묶음 ${Math.floor(a/10)}개와 낱개 ${a%10}개인 수는?`,a,near(a,10),lv)},
 lv=>{const a=R(10,99),b=R(10,99);if(a===b)return null;return Q(`${a}와(과) ${b} 중 더 큰 수는?`,Math.max(a,b),[Math.min(a,b),Math.max(a,b)+10,Math.min(a,b)-1],lv)},
 lv=>{const h=R(1,12),half=lv>1&&Math.random()<.5;return Q(`짧은바늘이 ${h}${half?'과 '+(h%12+1)+' 사이':''}, 긴바늘이 ${half?6:12}을 가리키면?`,`${h}시${half?' 30분':''}`,[`${h%12+1}시`,`${half?h:h%12+1}시 30분`,`${(h+10)%12+1}시`],lv)},
 lv=>{const a=R(2,9),b=R(2,9),c=R(1,9);return lv===3?QN(`${a} + ${b} + ${c} = ?`,a+b+c,lv,3):QN(`${a} + ${b} = ?`,a+b,lv,2)},
 lv=>{const n=P(NAMES),a=R(3,9),b=R(1,a-1);return QN(`${n}는 사탕 ${a}개 중 ${b}개를 먹었어요. 남은 사탕은 몇 개?`,a-b,lv,2)},
 lv=>{const n=P(NAMES),a=R(2,9),b=R(2,9);return QN(`${n}는 구슬 ${a}개, 동생은 ${b}개 있어요. 모두 몇 개?`,a+b,lv,3)},
 lv=>{const s=R(1,20),d=P([1,2,5,10]);const arr=[0,1,2,3].map(i=>s+i*d);return QN(`규칙에 맞게 □에 알맞은 수: ${arr.slice(0,3).join(', ')}, □`,arr[3],lv,d)},
 lv=>{const sh=P([['삼각형(세모)',3],['사각형(네모)',4]]);return QN(`${sh[0]}의 꼭짓점은 몇 개?`,sh[1],lv,2)},
];
// ---------- 2학년 ----------
T[2]=[
 lv=>{const a=R(100,999);const d=P([['백',100],['십',10],['일',1]]);return Q(`${a}에서 ${d[0]}의 자리 숫자는?`,Math.floor(a/d[1])%10,[0,1,2,3,4,5,6,7,8,9].filter(x=>x!==Math.floor(a/d[1])%10).sort(()=>Math.random()-.5).slice(0,3),lv)},
 lv=>{const a=R(lv>1?25:10,lv>2?99:69),b=R(10,lv>1?89:29);return QN(`${a} + ${b} = ?`,a+b,lv,10)},
 lv=>{const a=R(40,99),b=R(10,a-5);return QN(`${a} − ${b} = ?`,a-b,lv,10)},
 lv=>{const a=R(2,9),b=R(lv>1?2:1,9);return QN(`${a} × ${b} = ?`,a*b,lv,a)},
 lv=>{const a=R(2,9),b=R(2,9);return QN(`${a} × □ = ${a*b}`,b,lv,2)},
 lv=>{const m=R(1,5),c=R(1,99);return Q(`${m}m ${c}cm는 몇 cm인가요?`,m*100+c,[m*10+c,m*100+c+10,m*1000+c],lv)},
 lv=>{const h=R(1,11),mi=P([5,10,15,20,25,35,40,45,50,55]);return Q(`긴바늘이 ${mi/5}을 가리키고 짧은바늘이 ${h}과 ${h+1} 사이면?`,`${h}시 ${mi}분`,[`${h+1}시 ${mi}분`,`${h}시 ${mi/5}분`,`${h}시 ${60-mi}분`],lv)},
 lv=>{const w=R(1,4);return QN(`${w}주일은 며칠인가요?`,w*7,lv,3)},
 lv=>{const n=P(NAMES),a=R(3,9),b=R(2,8);return QN(`한 봉지에 ${a}개씩 ${b}봉지에 든 귤은 모두 몇 개?`,a*b,lv,a)},
 lv=>{const n=P(NAMES),a=R(25,60),b=R(10,30),c=R(5,15);return lv===3?QN(`${n}는 딱지 ${a}장에서 ${b}장을 주고 ${c}장을 받았어요. 몇 장?`,a-b+c,lv,5):QN(`${n}는 딱지 ${a}장 중 ${b}장을 줬어요. 몇 장 남았나요?`,a-b,lv,5)},
 lv=>{const s=R(2,50),d=R(2,lv>2?15:9);return QN(`규칙: ${s}, ${s+d}, ${s+2*d}, ${s+3*d}, □`,s+4*d,lv,d)},
 lv=>{const a=R(100,900);return Q(`${a}보다 100 큰 수는?`,a+100,[a+10,a+1,a+1000],lv)},
 lv=>{const a=R(2,9);const b=a+R(1,4)*(Math.random()<.5?0:0);return QN(`사각형 ${R(2,6)}개의 변은 모두 몇 개? (사각형 1개는 변 4개)`,null,lv)},
];
T[2][12]=lv=>{const k=R(2,8);return QN(`사각형 ${k}개의 변은 모두 몇 개인가요?`,k*4,lv,4)};
// ---------- 3학년 ----------
T[3]=[
 lv=>{const a=R(lv>1?300:100,999),b=R(100,lv>1?899:500);return QN(`${a} + ${b} = ?`,a+b,lv,100)},
 lv=>{const a=R(400,999),b=R(100,a-50);return QN(`${a} − ${b} = ?`,a-b,lv,100)},
 lv=>{const b=R(2,9),q=R(2,lv>1?15:9);return QN(`${b*q} ÷ ${b} = ?`,q,lv,3)},
 lv=>{const a=R(lv>1?21:11,99),b=R(2,9);return QN(`${a} × ${b} = ?`,a*b,lv,b*3)},
 lv=>{const a=R(11,lv>2?99:40),b=R(11,lv>2?99:30);return QN(`${a} × ${b} = ?`,a*b,lv,20)},
 lv=>{const b=R(3,9),q=R(3,15),r=R(1,b-1);return lv>1?Q(`${b*q+r} ÷ ${b}의 몫과 나머지는?`,`몫 ${q}, 나머지 ${r}`,[`몫 ${q+1}, 나머지 ${r}`,`몫 ${q}, 나머지 ${(r+1)%b||b-1}`,`몫 ${q-1}, 나머지 ${r+b}`],lv):QN(`${b*q} ÷ ${b} = ?`,q,lv,3)},
 lv=>{const d=R(3,12),a=R(1,d-1),b=R(1,d-1);if(a===b)return null;return Q(`${a}/${d}와(과) ${b}/${d} 중 더 큰 분수는?`,`${Math.max(a,b)}/${d}`,[`${Math.min(a,b)}/${d}`,`${Math.max(a,b)}/${d+1}`,`${d}/${Math.max(a,b)}`],lv)},
 lv=>{const a=R(1,9);return Q(`0.1이 ${a+10*R(0,2)}개인 수는?`,num((a+0)/10+0),[],lv)},
 lv=>{const cm=R(1,9),mm=R(1,9);return Q(`${cm}cm ${mm}mm는 몇 mm?`,cm*10+mm,[cm*100+mm,cm+mm,cm*10+mm+10],lv)},
 lv=>{const km=R(1,9),m=R(100,999);return Q(`${km}km ${m}m는 몇 m?`,km*1000+m,[km*100+m,km*1000+m+100,km*10000+m],lv)},
 lv=>{const l=R(1,9),ml=R(100,900);return Q(`${l}L ${ml}mL는 몇 mL?`,l*1000+ml,[l*100+ml,l*1000+ml-100,l*10+ml],lv)},
 lv=>{const kg=R(1,9),g=R(100,900);return Q(`${kg}kg ${g}g은 몇 g?`,kg*1000+g,[kg*100+g,kg*1000+g+10,kg*10000+g],lv)},
 lv=>{const r=R(2,15);return Math.random()<.5?QN(`반지름이 ${r}cm인 원의 지름은 몇 cm?`,r*2,lv,3):QN(`지름이 ${r*2}cm인 원의 반지름은 몇 cm?`,r,lv,3)},
 lv=>{const m1=R(10,40),s1=R(10,50),m2=R(5,15),s2=R(10,50);let s=s1+s2,m=m1+m2;if(s>=60){s-=60;m++}return Q(`${m1}분 ${s1}초 + ${m2}분 ${s2}초 = ?`,`${m}분 ${s}초`,[`${m-1}분 ${s+(s<50?10:0)}초`,`${m1+m2}분 ${s1+s2}초`,`${m+1}분 ${s}초`].filter((x,i,a)=>x!==`${m}분 ${s}초`),lv)},
 lv=>{const n=P(NAMES),b=R(3,8),q=R(4,12);return QN(`색종이 ${b*q}장을 ${b}명이 똑같이 나누면 한 명이 몇 장?`,q,lv,3)},
 lv=>{const n=P(NAMES),p=R(12,48),k=R(3,9),m=R(30,120);return lv===3?QN(`한 상자에 ${p}개씩 든 공 ${k}상자에서 ${m}개를 팔았어요. 남은 공은?`,p*k-m,lv,20):QN(`한 상자에 ${p}개씩 ${k}상자면 공은 모두 몇 개?`,p*k,lv,15)},
 lv=>{const n=P(NAMES),d=R(3,8),a=R(1,d-1);return Q(`피자 한 판을 ${d}조각으로 똑같이 나눠 ${a}조각을 먹었어요. 먹은 양은 전체의 몇 분의 몇?`,`${a}/${d}`,[`${d}/${a}`,`${d-a}/${d}`,`${a}/${d+1}`],lv)},
];
T[3][7]=lv=>{const a=R(1,9),b=R(0,3);const v=b+a/10;return Q(`0.1이 ${b*10+a}개인 수는?`,num(v),nearDec(v,.1),lv)};
// ---------- 4학년 ----------
T[4]=[
 lv=>{const n=R(10000,99999999);const d=P([['만',10000],['십만',100000],['백만',1000000],['천',1000]]);if(n<d[1])return null;return Q(`${n.toLocaleString()}에서 ${d[0]}의 자리 숫자는?`,Math.floor(n/d[1])%10,[0,1,2,3,4,5,6,7,8,9].filter(x=>x!==Math.floor(n/d[1])%10).sort(()=>Math.random()-.5).slice(0,3),lv)},
 lv=>{const k=R(1,99);return Q(`10000이 ${k}개인 수는?`,`${k}만`,[`${k}천`,`${k*10}만`,`${k}억`],lv)},
 lv=>{const a=R(100,999),b=R(lv>1?21:11,lv>1?99:40);return QN(`${a} × ${b} = ?`,a*b,lv,200)},
 lv=>{const b=R(11,lv>1?60:30),q=R(3,lv>1?30:12);return QN(`${b*q} ÷ ${b} = ?`,q,lv,3)},
 lv=>{const b=R(12,40),q=R(5,25),r=R(1,b-1);return Q(`${b*q+r} ÷ ${b}의 몫과 나머지는?`,`몫 ${q}, 나머지 ${r}`,[`몫 ${q+1}, 나머지 ${r}`,`몫 ${q}, 나머지 ${r+1<b?r+1:r-1}`,`몫 ${q-1}, 나머지 ${r}`],lv)},
 lv=>{const a=R(20,80),b=R(20,140-a);return QN(`삼각형의 두 각이 ${a}°, ${b}°일 때 나머지 한 각은?`,180-a-b,lv,10)},
 lv=>{const a=R(50,120),b=R(50,120),c=R(40,110);if(a+b+c>=350)return null;return QN(`사각형의 세 각이 ${a}°, ${b}°, ${c}°일 때 나머지 한 각은?`,360-a-b-c,lv,10)},
 lv=>{const a=R(30,170),b=R(10,lv>1?150:60);return Math.random()<.5?QN(`${a}° + ${b}° = ?°`,a+b,lv,10):(a>b?QN(`${a}° − ${b}° = ?°`,a-b,lv,10):null)},
 lv=>{const d=R(4,12),a=R(1,d-1),b=R(1,d-1);return a+b<d?Q(`${a}/${d} + ${b}/${d} = ?`,`${a+b}/${d}`,[`${a+b}/${d*2}`,`${a+b+1}/${d}`,`${Math.abs(a-b)}/${d}`],lv):Q(`${a}/${d} + ${b}/${d} = ?`,fr(a+b,d).replace(/(\d+)과 (\d+)\/(\d+)/,'$1과 $2/$3'),[`${a+b}/${d*2}`,`${a+b-1}/${d}`,`1과 ${(a+b)%d+1}/${d}`],lv)},
 lv=>{const d=R(3,9),w1=R(2,6),n1=R(1,d-1),w2=R(1,w1-1),n2=R(1,n1);return Q(`${w1}과 ${n1}/${d} − ${w2}과 ${n2}/${d} = ?`,n1-n2===0?`${w1-w2}`:`${w1-w2}과 ${n1-n2}/${d}`,[`${w1-w2+1}과 ${n1-n2}/${d}`,`${w1-w2}과 ${n1+n2}/${d}`,`${w1+w2}과 ${n1-n2}/${d}`],lv)},
 lv=>{const a=R(10,99)/10,b=R(10,99)/10;return Math.random()<.5?Q(`${num(a)} + ${num(b)} = ?`,num(a+b),nearDec(a+b,.1),lv):(a>b?Q(`${num(a)} − ${num(b)} = ?`,num(a-b),nearDec(a-b,.1),lv):null)},
 lv=>{const a=R(100,999)/100,b=R(100,999)/100;return Q(`${num(a)} + ${num(b)} = ?`,num(+(a+b).toFixed(2)),nearDec(+(a+b).toFixed(2),.01),lv)},
 lv=>{const p=P([['삼각형',3],['사각형',4],['오각형',5],['육각형',6],['칠각형',7],['팔각형',8]]);return QN(`${p[0]}의 변은 몇 개?`,p[1],lv,2)},
 lv=>{const n=P([5,6,8,10]);return QN(`정${['','','','','','오','육','','팔','','십'][n]}각형의 한 변이 ${R(3,12)}cm일 때 둘레는?`,null,lv)},
 lv=>{const n=P(NAMES),p=R(120,480),k=R(12,35);return QN(`한 개에 ${p}원인 연필 ${k}자루의 값은 몇 원?`,p*k,lv,p)},
 lv=>{const n=P(NAMES),b=R(12,25),q=R(8,30),r=R(1,b-1);return QN(`사탕 ${b*q+r}개를 ${b}개씩 봉지에 담으면 봉지는 몇 개 되고, 남는 사탕은 몇 개인지 중 '남는 사탕'은?`,r,lv,3)},
];
T[4][13]=lv=>{const n=P([[5,'오'],[6,'육'],[8,'팔']]);const s=R(3,12);return QN(`정${n[1]}각형의 한 변이 ${s}cm일 때 둘레는 몇 cm?`,n[0]*s,lv,s)};
// ---------- 5학년 ----------
T[5]=[
 lv=>{const a=R(2,9),b=R(2,9),c=R(2,9),d=R(1,9);const t=R(0,2);if(t===0)return QN(`${a} + ${b} × ${c} = ?`,a+b*c,lv,5);if(t===1)return QN(`(${a} + ${b}) × ${c} = ?`,(a+b)*c,lv,6);return a*b>d?QN(`${a} × ${b} − ${d} ÷ 1 = ?`,a*b-d,lv,4):null},
 lv=>{const a=R(12,60);const ds=[];for(let i=1;i<=a;i++)if(a%i===0)ds.push(i);return QN(`${a}의 약수는 모두 몇 개인가요?`,ds.length,lv,2)},
 lv=>{const a=R(2,12)*R(1,4),b=R(2,12)*R(1,4);if(a===b)return null;return QN(`${a}와(과) ${b}의 최대공약수는?`,gcd(a,b),lv,3)},
 lv=>{const a=R(2,15),b=R(2,15);if(a===b)return null;return QN(`${a}와(과) ${b}의 최소공배수는?`,lcm(a,b),lv,6)},
 lv=>{const d=R(3,12),n=R(1,d-1),k=R(2,5);const g=gcd(n,d);return Q(`${n*k}/${d*k}를 기약분수로 나타내면?`,`${n/g}/${d/g}`,[`${n*k/2|0||1}/${d*k/2|0}`,`${n/g+1}/${d/g}`,`${n/g}/${d/g+1}`].filter(x=>x!==`${n/g}/${d/g}`),lv)},
 lv=>{const d1=R(2,8),d2=R(2,8);if(d1===d2)return null;const n1=R(1,d1-1),n2=R(1,d2-1);const N=n1*d2+n2*d1,D=d1*d2;return Q(`${n1}/${d1} + ${n2}/${d2} = ?`,fr(N,D),[fr(N+gcd(N,D),D),`${n1+n2}/${d1+d2}`,fr(N,D*2)].filter(x=>x!==fr(N,D)),lv)},
 lv=>{const d1=R(2,8),d2=R(2,8);if(d1===d2)return null;const n1=R(1,d1-1),n2=R(1,d2-1);let N=n1*d2-n2*d1;const D=d1*d2;if(N<=0)return null;return Q(`${n1}/${d1} − ${n2}/${d2} = ?`,fr(N,D),[fr(N+gcd(N,D),D),`${Math.abs(n1-n2)}/${Math.abs(d1-d2)||1}`,fr(N,D*2)].filter(x=>x!==fr(N,D)),lv)},
 lv=>{const d=R(3,9),n=R(1,d-1),k=R(2,9);return Q(`${n}/${d} × ${k} = ?`,fr(n*k,d),[fr(n*k+1,d),`${n*k}/${d*k}`,fr(n,d*k)].filter(x=>x!==fr(n*k,d)),lv)},
 lv=>{const d1=R(2,9),d2=R(2,9),n1=R(1,d1-1),n2=R(1,d2-1);return Q(`${n1}/${d1} × ${n2}/${d2} = ?`,fr(n1*n2,d1*d2),[fr(n1+n2,d1+d2),fr(n1*n2+1,d1*d2),fr(n1*d2,d1*n2)].filter(x=>x!==fr(n1*n2,d1*d2)),lv)},
 lv=>{const a=R(11,99)/10,b=R(2,9);return Q(`${num(a)} × ${b} = ?`,num(+(a*b).toFixed(2)),nearDec(+(a*b).toFixed(2),.1),lv)},
 lv=>{const a=R(11,99)/10,b=R(11,99)/10;return Q(`${num(a)} × ${num(b)} = ?`,num(+(a*b).toFixed(2)),nearDec(+(a*b).toFixed(2),.01),lv)},
 lv=>{const w=R(3,15),h=R(2,12);return QN(`가로 ${w}cm, 세로 ${h}cm인 직사각형의 넓이(cm²)는?`,w*h,lv,w)},
 lv=>{const b=R(3,15),h=R(2,12);return QN(`밑변 ${b}cm, 높이 ${h}cm인 평행사변형의 넓이(cm²)는?`,b*h,lv,b)},
 lv=>{const b=R(2,14)*2,h=R(2,12);return QN(`밑변 ${b}cm, 높이 ${h}cm인 삼각형의 넓이(cm²)는?`,b*h/2,lv,h)},
 lv=>{const a=R(2,10),b=a+R(2,10),h=R(1,6)*2;return QN(`윗변 ${a}cm, 아랫변 ${b}cm, 높이 ${h}cm인 사다리꼴의 넓이(cm²)는?`,(a+b)*h/2,lv,h)},
 lv=>{const a=R(2,12)*2,b=R(2,12);return QN(`두 대각선이 ${a}cm, ${b}cm인 마름모의 넓이(cm²)는?`,a*b/2,lv,b)},
 lv=>{const s=R(3,20);return QN(`한 변이 ${s}cm인 정사각형의 둘레는 몇 cm?`,s*4,lv,4)},
 lv=>{const k=R(3,5);const arr=Array.from({length:k},()=>R(60,100));const sum=arr.reduce((a,b)=>a+b,0);const fix=k-(sum%k);arr[0]+=fix===k?0:fix;const s2=arr.reduce((a,b)=>a+b,0);return QN(`점수 ${arr.join(', ')}점의 평균은 몇 점?`,s2/k,lv,3)},
 lv=>{const n=R(1000,9999);const t=P([['올림','백',100,'u'],['버림','백',100,'d'],['반올림','백',100,'r'],['반올림','십',10,'r'],['올림','천',1000,'u']]);const v=t[3]==='u'?Math.ceil(n/t[2])*t[2]:t[3]==='d'?Math.floor(n/t[2])*t[2]:Math.round(n/t[2])*t[2];return Q(`${n}을(를) ${t[0]}하여 ${t[1]}의 자리까지 나타내면?`,v,[...new Set([Math.ceil(n/t[2])*t[2],Math.floor(n/t[2])*t[2],Math.round(n/t[2])*t[2],v+t[2],v-t[2]])].filter(x=>x!==v).slice(0,3),lv)},
 lv=>{const n=P(NAMES),k=R(3,6),a=R(2,6),b=R(2,9);return QN(`${n}는 ${k}일 동안 매일 ${a}쪽씩 읽고, 마지막 날 ${b}쪽을 더 읽었어요. 모두 몇 쪽?`,k*a+b,lv,4)},
 lv=>{const n=P(NAMES),w=R(4,12),h=R(3,10),cw=R(1,3),ch=R(1,2);return QN(`가로 ${w}m, 세로 ${h}m인 밭에서 가로 ${cw}m, 세로 ${ch}m 화단을 뺀 넓이(m²)는?`,w*h-cw*ch,lv,4)},
];
// ---------- 6학년 ----------
T[6]=[
 lv=>{const d=R(2,9),n=R(1,d-1),k=R(2,9);return Q(`${n}/${d} ÷ ${k} = ?`,fr(n,d*k),[fr(n*k,d),fr(n,d+k),fr(k,d*n)].filter(x=>x!==fr(n,d*k)),lv)},
 lv=>{const d1=R(2,9),d2=R(2,9),n1=R(1,d1-1),n2=R(1,d2-1);return Q(`${n1}/${d1} ÷ ${n2}/${d2} = ?`,fr(n1*d2,d1*n2),[fr(n1*n2,d1*d2),fr(d1*n2,n1*d2),fr(n1*d2+1,d1*n2)].filter(x=>x!==fr(n1*d2,d1*n2)),lv)},
 lv=>{const b=R(2,9),q=R(11,99)/10;const a=+(b*q).toFixed(1);return Q(`${num(a)} ÷ ${b} = ?`,num(q),nearDec(q,.1),lv)},
 lv=>{const b=R(2,9)/10,q=R(2,40);const a=+(b*q).toFixed(1);return QN(`${num(a)} ÷ ${num(b)} = ?`,q,lv,3)},
 lv=>{const a=R(2,9),b=R(2,9);return Q(`${a} : ${b}에서 비율을 분수로 나타내면?`,fr(a,b).includes('과')?`${a}/${b}`:frs(a,b),[frs(b,a),`${a}/${a+b}`,`${b}/${a+b}`],lv)},
 lv=>{const p=P([5,10,12,15,20,25,30,40,50,60,75]),n=P([20,40,60,80,120,200,300,400]);if(n*p%100)return null;return QN(`${n}의 ${p}%는?`,n*p/100,lv,5)},
 lv=>{const a=R(1,9),b=P([2,4,5,10,20,25]);if(a>=b)return null;return Q(`${a}/${b}을(를) 백분율로 나타내면?`,`${a*100/b}%`,[`${a*10/b}%`,`${a*100/b+10}%`,`${b*100/a|0}%`],lv)},
 lv=>{const a=R(2,9),b=R(2,9),k=R(2,8);return QN(`${a} : ${b} = ${a*k} : □`,b*k,lv,b)},
 lv=>{const a=R(1,5),b=R(1,5),k=R(2,10);if(a===b)return null;const tot=(a+b)*k;return QN(`${tot}을(를) ${a} : ${b}로 나누면 앞의 몫은?`,a*k,lv,k)},
 lv=>{const r=R(1,10);return Q(`반지름 ${r}cm인 원의 둘레는? (원주율 3.14)`,num(+(2*r*3.14).toFixed(2)),[num(+(r*3.14).toFixed(2)),num(+(r*r*3.14).toFixed(2)),num(+(2*r*3).toFixed(2))].filter(x=>x!==num(+(2*r*3.14).toFixed(2))),lv)},
 lv=>{const r=R(1,10);return Q(`반지름 ${r}cm인 원의 넓이(cm²)는? (원주율 3.14)`,num(+(r*r*3.14).toFixed(2)),[num(+(2*r*3.14).toFixed(2)),num(+(r*r*3).toFixed(2)),num(+(r*3.14).toFixed(2))].filter(x=>x!==num(+(r*r*3.14).toFixed(2))),lv)},
 lv=>{const a=R(2,10),b=R(2,10),c=R(2,10);return QN(`가로 ${a}cm, 세로 ${b}cm, 높이 ${c}cm인 직육면체의 부피(cm³)는?`,a*b*c,lv,a*b)},
 lv=>{const a=R(2,10),b=R(2,10),c=R(2,10);return QN(`가로 ${a}cm, 세로 ${b}cm, 높이 ${c}cm인 직육면체의 겉넓이(cm²)는?`,2*(a*b+b*c+a*c),lv,a*b)},
 lv=>{const s=R(2,9);return QN(`한 모서리가 ${s}cm인 정육면체의 부피(cm³)는?`,s*s*s,lv,s*s)},
 lv=>{const n=R(3,8),nm=['','','','삼','사','오','육','칠','팔'][n];const t=P([['각기둥','면',n+2],['각기둥','모서리',n*3],['각기둥','꼭짓점',n*2],['각뿔','면',n+1],['각뿔','모서리',n*2],['각뿔','꼭짓점',n+1]]);return QN(`${nm}${t[0]}의 ${t[1]}은(는) 몇 개?`,t[2],lv,2)},
 lv=>{const tot=P([20,25,40,50,200]),p=P([10,20,25,30,40]);if(tot*p%100)return null;return QN(`전체 ${tot}명 중 ${p}%가 축구를 좋아해요. 축구를 좋아하는 학생은 몇 명?`,tot*p/100,lv,2)},
 lv=>{const pr=R(2,30)*1000,p=P([10,20,25,30,40,50]);return QN(`${pr}원짜리 물건을 ${p}% 할인하면 얼마?`,pr*(100-p)/100,lv,pr/10)},
 lv=>{const sp=R(40,90),h=R(2,5);return QN(`시속 ${sp}km로 ${h}시간 동안 간 거리는 몇 km?`,sp*h,lv,sp)},
 lv=>{const n=P(NAMES),a=R(2,5),b=R(2,5),tot=(a+b)*R(3,9)*100;if(a===b)return null;return QN(`${tot}원을 ${n}와 동생이 ${a} : ${b}로 나누면 ${n}는 얼마?`,tot*a/(a+b),lv,100)},
];
// 난이도별 문제 하나 뽑기
function make(g,lv){const L=T[g]||T[3];for(let i=0;i<30;i++){const f=L[Math.floor(Math.random()*L.length)];let q=null;try{q=f(lv||1)}catch(e){}if(q&&q.a!=='null'&&q.a!=='undefined'&&q.a!=='NaN'&&q.w.length>=3&&!q.w.includes(q.a)){q.w=[...new Set(q.w)].filter(x=>x!==q.a).slice(0,3);if(q.w.length===3)return q}}return null}
window.QMATH={make,count:g=>(T[g]||[]).length};
})();
