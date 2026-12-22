/* 6학년 「천문대의 비밀」 (새 버전) — 방 3개 (서재 ↔ 빛의 실험실 ↔ 천문대 돔)
   겨울 방학 별 관측 캠프의 밤, 산꼭대기 ‘별지기 천문대’. 별지기 할아버지는 편지 한 장만 남기고 보이지 않아요.
   “오늘 밤 열두 시, 백 년 만의 쌍둥이 유성우가 내린다. 돔 지붕을 열어 다오.”
   그런데 천문대 창문마다 파르스름한 ‘유령 빛’이 둥둥 떠다녀요!
   방 1 별지기의 서재(2층 높이 책장, 나선 계단, 벽난로, 큰 창의 달)
     관측 일기 → 달 서랍(order 초승달 → 상현달 → 보름달 → 하현달) → 손전등 · 책장 → 별지도 반쪽 · 어두운 상자 + 손전등 → 다른 반쪽
     두 조각 → 별지도 → 문(5734) · 계절 지구의(match) → 🌙 7
   방 2 빛의 실험실(긴 실험대, 천장 레일의 거울들, 달빛이 들어오는 창)
     용액(pick 산성) → 건전지 → 회로판(quiz 직렬·병렬) → 프리즘, 불이 켜져요 · 셀로판지 + 손전등 → 자외선 손전등 → 칠판(⬆ ➡ ⬆ ⬅ ⬇)
     창 + 프리즘 → 무지개(order) → 🌈 2 · 작업대 → 톱니바퀴 · 반전 ① 유령 빛 = 할아버지가 거울과 프리즘으로 천문대 곳곳에 보내던 달빛
   방 3 천문대 돔(지름 20 m, 거대한 망원경, 천장의 태양계 모형)
     태양계 모형 + 톱니(order 수 금 지 화 목) → 🪐 9 · 렌즈 덮개(지름 20 → 10 × 10 × 3.14 = 314) → 🔭 4 · 금고(🔭 🌙 🪐 🌈 → 4792) → 돔 열쇠
     돔 지붕을 열면 유성우! 반전 ② 할아버지와 마을 아이들이 마당에서 등불을 흔들어요 — 오늘의 첫 관측자는 나
   교과: 과학(달의 위상, 계절, 산과 염기, 전기 회로, 빛의 굴절, 태양계) · 수학(원의 넓이) */
import { TXT, label, screen, plane, sm, clamp, rod, glowTex, sprite, plankTex, noiseTex, person, roundTree, skySphere, mountainRing, SV, fader, fadeTo, flatten, hitBox, modalOn, starSkyTex, moonSprite, confetti, confBurst, confStep, camApply, rr, setSeed } from '../engine/kit2.js?v=23';
const put = (p, o) => (p.add(o), o);
function moonSvg(k) { const r = 30, c = 36; let lit = ''; if (k === 'full') lit = `<circle cx="${c}" cy="${c}" r="${r}" fill="#fff3c4"/>`; else if (k === 'first') lit = `<path d="M${c} ${c - r}A${r} ${r} 0 0 1 ${c} ${c + r}Z" fill="#fff3c4"/>`; else if (k === 'last') lit = `<path d="M${c} ${c - r}A${r} ${r} 0 0 0 ${c} ${c + r}Z" fill="#fff3c4"/>`; else if (k === 'cres') lit = `<path d="M${c} ${c - r}A${r} ${r} 0 0 1 ${c} ${c + r}A${r * .62} ${r} 0 0 0 ${c} ${c - r}Z" fill="#fff3c4"/>`; else lit = `<path d="M${c} ${c - r}A${r} ${r} 0 0 0 ${c} ${c + r}A${r * .62} ${r} 0 0 1 ${c} ${c - r}Z" fill="#fff3c4"/>`; return `<svg viewBox="0 0 72 72"><rect width="72" height="72" rx="10" fill="#10163a"/><circle cx="${c}" cy="${c}" r="${r}" fill="#3a3f5c"/>${lit}</svg>`; }
const CONS = [[5, '①', [[30, 40], [60, 25], [85, 45], [110, 22], [135, 42]]], [7, '②', [[200, 30], [225, 45], [250, 40], [275, 55], [290, 85], [320, 80], [330, 50]]], [3, '③', [[60, 140], [90, 120], [120, 140]]], [4, '④', [[220, 130], [260, 115], [295, 140], [255, 160]]]];
function starMapSvg(half) {
  const s = CONS.map(([n, lab, pts], i) => { if (half === 'A' && i % 2) return ''; if (half === 'B' && !(i % 2)) return ''; return `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="#9fb4ff" stroke-width="2"/>${pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#fff6c8"/>`).join('')}<text x="${pts[0][0] - 8}" y="${pts[0][1] - 10}" fill="#ffc85a" font-size="18" font-family="Jua">${lab}</text>`; }).join('');
  return `<svg viewBox="0 0 360 190" style="width:100%;background:#0e1638;border-radius:12px;border:3px solid #ffc85a"><text x="180" y="182" text-anchor="middle" fill="#ffc85a99" font-size="13" font-family="Jua">별지기의 별지도 — 문 비밀번호는 ①②③④ 별자리의 별 개수</text>${s}</svg>`;
}
const RAINBOW = [['red', '빨강', '#e53935'], ['orange', '주황', '#fb8c00'], ['yellow', '노랑', '#fdd835'], ['green', '초록', '#43a047'], ['blue', '파랑', '#1e88e5'], ['indigo', '남색', '#3949ab'], ['violet', '보라', '#8e24aa']];
const ARROWS = ['up', 'right', 'up', 'left', 'down'];
const PLANETS = [['mer', '수성', '🟤'], ['ven', '금성', '🟡'], ['ear', '지구', '🌍'], ['mar', '화성', '🔴'], ['jup', '목성', '🟠']];

function woodWall(c, rep) { return plankTex(c, rep, [92, 60, 40], { n: 6, vert: true }); }
function bookTex(c) { return c.ctex(512, 256, (g, w, h) => { g.fillStyle = '#3e2418'; g.fillRect(0, 0, w, h); for (let row = 0; row < 4; row++) { let x = 6; const y0 = row * 64 + 6; while (x < w - 8) { const bw = 8 + rr() * 14, bh = 40 + rr() * 16; g.fillStyle = ['#8e2b2b', '#2b4a8e', '#2e6b3a', '#a07a2a', '#5a2b6b', '#6b4a2b'][Math.floor(rr() * 6)]; g.fillRect(x, y0 + 56 - bh, bw, bh); g.fillStyle = 'rgba(255,220,140,.5)'; g.fillRect(x + 2, y0 + 56 - bh + 6, bw - 4, 2); x += bw + 1; } g.fillStyle = '#2a160e'; g.fillRect(0, y0 + 56, w, 8); } }, [3, 1]); }
function ghost(c) { const { THREE } = c; const g = new THREE.Group(); const s1 = sprite(c, glowTex(c, '140,200,255'), 1.6, .8); g.add(s1); const s2 = sprite(c, glowTex(c, '220,240,255'), .5, 1); g.add(s2); const L = new THREE.PointLight(0x8fc8ff, 3, 6, 1.4); g.add(L); return g; }
function teleModel(c) { const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const w = M(0xeceff1, { r: .35, m: .3 }); g.add(at(cyl(1.2, 1.6, 1.6, M(0x37474f, { r: .5, m: .4 }), 20), 0, .8, 0)); const yoke = new THREE.Group(); yoke.position.y = 1.8; g.add(yoke); for (const k of [-1, 1]) yoke.add(at(box(.3, 2.0, .8, M(0x546e7a, { r: .4, m: .4 })), k * 1.2, .9, 0)); const tube = new THREE.Group(); tube.position.y = 1.9; yoke.add(tube); tube.add(put(new THREE.Group(), at(cyl(.85, .85, 6.4, w, 28), 0, 0, 0))); tube.add(at(cyl(.9, .9, .3, M(0x263238), 28), 0, 3.2, 0)); tube.add(at(cyl(.9, .9, .3, M(0x263238), 28), 0, -1.6, 0)); const cap = at(cyl(.86, .86, .08, M(0xb71c1c, { r: .5 }), 28), 0, 3.38, 0); tube.add(cap); const lens = at(cyl(.8, .8, .04, M(0x4fc3f7, { e: 0x0288d1, ei: .3, r: .05 }), 28), 0, 3.33, 0); tube.add(lens); tube.add(at(cyl(.15, .15, 1.2, w, 10), .95, 1.8, 0)); return { g, yoke, tube, cap, lens }; }
function bigSafe(c) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); g.add(at(box(1.4, 1.6, 1.0, M(0x37474f, { r: .35, m: .6 })), 0, .8, 0)); const door = new THREE.Group(); door.position.set(-.68, 0, .52); g.add(door); door.add(at(box(1.34, 1.5, .08, M(0x455a64, { r: .3, m: .6 })), .67, .8, 0)); put(door, put(new THREE.Group(), at(cyl(.22, .22, .08, M(0xffc107, { m: .7, r: .3 }), 20), .67, .95, .06))).rotation.x = Math.PI / 2; door.add(at(box(.5, .18, .05, M(0x000000, { e: 0x69f0ae, ei: .7 })), .67, .5, .05)); return { g, door }; }

/* ===================== 방 1: 별지기의 서재 ===================== */
const room1 = {
  id: 'study', name: '별지기의 서재',
  bounds: { type: 'rect', hw: 8.4, hd: 6.4 },
  start: { x: 3.6, z: 5.0, yaw: .5 }, backStart: { x: -6.0, z: -4.6, yaw: 2.4 },
  bg: 0x0b0f24, exposure: 1.15, models: [], decoys: ['fire', 'scope', 'stairs', 'chair'],
  sparkY: { letter: 1.6, desk: 1.6, cab: 1.6, shelf: 3.6, chest: 1.2, globe: 2.2, door: 3.0, window: 3.0 },
  intro: '📚 <b>별지기의 서재</b><br>벽난로 불빛이 일렁이는 2층 높이의 서재. 별지기 할아버지는 보이지 않고, 큰 창밖으로 <b>파르스름한 빛</b>이 둥둥 떠다녀요… 유령?!',
  hints: ['벽난로 위 <b>할아버지 편지</b>와 책상 위 <b>관측 일기</b>부터 읽어요. 일기와 <b>서랍장</b>의 달 그림 자물쇠는 짝이에요. 서랍에서 나온 물건은 어두운 곳에 써요.', '별지도 조각은 두 개예요. 하나는 <b>책장</b>에, 하나는 계단 밑 <b>어두운 상자</b>에 있어요. 두 조각을 소지품에서 차례로 누르면 합쳐져요. <b>지구의</b>는 책장의 계절 이야기를 보고 풀어요.', '달: 초승달 → 상현달 → 보름달 → 하현달(그믐달은 빼요). 별지도의 별 개수 5, 7, 3, 4 → 북쪽 문 <b>5734</b>. 지구의: 여름=가장 높고, 겨울=가장 낮고, 봄·가을=중간.'],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(6101);
    const r = { P, camR: c.camera }; const S = new THREE.Group(); const H = 7.2;
    P.add(new THREE.HemisphereLight(0xffe2c0, 0x3a2a3a, .85)); P.add(new THREE.AmbientLight(0x6a5a80, .4)); for (const [x, z] of [[-3, -1.5], [3, 2]]) { const L = new THREE.PointLight(0xffd9a0, 10, 14, 1.3); L.position.set(x, 5.6, z); P.add(L); }
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(17.2, 13.2), M(0xffffff, { r: .6, map: plankTex(c, [4, 3], [120, 78, 48], { n: 8 }) })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const rug = new THREE.Mesh(new THREE.PlaneGeometry(6, 4), M(0xffffff, { r: 1, map: c.ctex(256, 170, (g, w, h) => { g.fillStyle = '#5a1e2a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#d8a84a'; g.lineWidth = 6; g.strokeRect(10, 10, w - 20, h - 20); g.fillStyle = '#d8a84a'; for (let i = 0; i < 9; i++) { const x = 30 + i * 25, y = 85 + Math.sin(i) * 30; g.beginPath(); for (let k = 0; k < 10; k++) { const an = k * Math.PI / 5 - Math.PI / 2, q = k % 2 ? 4 : 9; g.lineTo(x + Math.cos(an) * q, y + Math.sin(an) * q); } g.fill(); } }) })); rug.rotation.x = -Math.PI / 2; rug.position.set(0, .01, .6); S.add(rug);
    const wW = M(0xffffff, { r: .85, map: woodWall(c, [6, 1]) }), wB = M(0xffffff, { r: .9, map: c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#1e2a4a'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,214,120,.5)'; for (let i = 0; i < 26; i++) { const x = rr() * w, y = rr() * h; g.beginPath(); g.arc(x, y, 1.5 + rr() * 2, 0, 7); g.fill(); } }, [5, 2]) });
    S.add(plane(c, 17.2, H, wB, 0, H / 2, -6.6, 0)); S.add(plane(c, 17.2, H, wB, 0, H / 2, 6.6, Math.PI)); S.add(plane(c, 13.2, H, wB, -8.6, H / 2, 0, Math.PI / 2)); S.add(plane(c, 13.2, 1.6, wW, 8.6, .8, 0, -Math.PI / 2)); S.add(plane(c, 13.2, 1.8, wW, 8.6, H - .9, 0, -Math.PI / 2)); S.add(plane(c, 3.2, 3.8, wW, 8.6, 3.5, -5.0, -Math.PI / 2)); S.add(plane(c, 3.2, 3.8, wW, 8.6, 3.5, 5.0, -Math.PI / 2));
    for (const [w, x, z, ry] of [[17.2, 0, -6.58, 0], [17.2, 0, 6.58, Math.PI], [13.2, -8.58, 0, Math.PI / 2]]) S.add(plane(c, w, 1.2, wW, x, .6, z, ry));
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(17.2, 13.2), M(0x1a1228, { r: 1 })); ce.rotation.x = Math.PI / 2; ce.position.y = H; S.add(ce); for (const x of [-6, -2, 2, 6]) S.add(at(box(.35, .35, 13.2, M(0x4e342e)), x, H - .18, 0));
    /* 동쪽 큰 창: 달·산·떠다니는 유령 빛 */
    const X = new THREE.Group(); P.add(X); X.add(skySphere(c, starSkyTex(c, 6111), 60)); const mn = moonSprite(c, 8); mn.position.set(40, 16, -6); X.add(mn); const mt = mountainRing(c, 50, 10, ['#0f1a36', '#060a18'], 31, 1, ['rgba(40,60,90,.3)', 'rgba(30,50,80,.3)', 'rgba(50,70,100,.3)', 'rgba(20,40,70,.3)']); mt.position.y = -2; X.add(mt);
    for (const z of [-3.4, 0, 3.4]) S.add(at(box(.2, 3.8, .2, M(0x4e342e)), 8.55, 3.5, z)); S.add(at(box(.3, .2, 6.9, M(0x4e342e)), 8.5, 1.6, 0)); S.add(at(box(.3, .2, 6.9, M(0x4e342e)), 8.5, 5.4, 0)); S.add(at(box(.05, 3.8, 6.8, M(0x9fc8ff, { t: true, op: .1, r: .05 })), 8.6, 3.5, 0));
    const wH = new THREE.Group(); wH.position.set(8.3, 0, 0); P.add(wH); wH.add(hitBox(c, .4, 4, 6.8)); obj('window', wH, [7.0, 0], '큰 창(떠다니는 빛)', 2.6);
    r.ghost = ghost(c); P.add(r.ghost);
    const sc = new THREE.Group(); sc.position.set(7.4, 0, 2.6); P.add(sc); for (let i = 0; i < 3; i++) { const an = i * 2.09; sc.add(rod(c, [Math.cos(an) * .4, 0, Math.sin(an) * .4], [0, 1.2, 0], .025, M(0x5d4037))); } const st = put(sc, at(cyl(.12, .16, 1.3, M(0xd7a86e, { m: .5, r: .3 }), 12), .2, 1.5, 0)); st.rotation.z = .8; col(7.4, 2.6, .6); obj('scope', sc, [6.2, 2.6], '작은 망원경', 1.8);
    /* 북쪽: 2층 높이 책장 + 난간 */
    const bk = M(0xffffff, { r: .9, map: bookTex(c) }); for (const x of [-5.4, 0, 5.4]) { S.add(at(box(5.2, 3.0, .7, M(0x4e342e, { r: .7 })), x, 1.5, -6.2)); S.add(at(box(5.0, 2.8, .02, bk), x, 1.5, -5.84)); S.add(at(box(5.2, 2.6, .7, M(0x4e342e, { r: .7 })), x, 5.4, -6.2)); S.add(at(box(5.0, 2.4, .02, bk), x, 5.4, -5.84)); } S.add(at(box(17, .2, 1.6, M(0x3e2418)), 0, 3.6, -5.8)); S.add(at(box(17, .1, .1, M(0xd8a84a, { m: .6 })), 0, 4.6, -5.02)); for (let x = -8; x <= 8; x += .6) S.add(at(box(.05, 1.0, .05, M(0xd8a84a, { m: .6 })), x, 4.1, -5.02));
    for (let x = -7.6; x <= 7.6; x += 1.2) col(x, -6.0, .7);
    const shH = new THREE.Group(); shH.position.set(5.4, 0, -5.9); P.add(shH); shH.add(hitBox(c, 5, 3, .4)); obj('shelf', shH, [5.4, -4.4], '책장', 2.4);
    /* 나선 계단(북서쪽) + 계단 밑 상자 */
    const sp = new THREE.Group(); sp.position.set(-6.6, 0, -3.4); P.add(sp); sp.add(at(cyl(.15, .15, 4.2, M(0x3e2418), 10), 0, 2.1, 0)); for (let i = 0; i < 14; i++) { const an = i * .45; const s = at(box(1.3, .1, .45, M(0x6d4c41, { r: .7 })), Math.cos(an) * .7, .2 + i * .27, Math.sin(an) * .7); s.rotation.y = -an; sp.add(s); } col(-6.6, -3.4, 1.4); obj('stairs', sp, [-5.0, -2.6], '나선 계단', 2.0);
    const ch = new THREE.Group(); ch.position.set(-7.6, 0, -.8); ch.rotation.y = Math.PI / 2; P.add(ch); ch.add(at(box(1.2, .7, .8, M(0x5d4037, { r: .7 })), 0, .35, 0)); r.lid = new THREE.Group(); r.lid.position.set(0, .7, -.4); ch.add(r.lid); r.lid.add(at(box(1.24, .14, .84, M(0x4e342e)), 0, .07, .42)); for (const x of [-.4, .4]) ch.add(at(box(.08, .72, .82, M(0xd8a84a, { m: .6 })), x, .36, 0)); r.chestDark = new THREE.Mesh(new THREE.PlaneGeometry(4, 3.8), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: .55, depthWrite: false })); r.chestDark.position.set(-8.4, 1.9, -1.2); r.chestDark.rotation.y = Math.PI / 2; P.add(r.chestDark); col(-7.6, -.8, .7); obj('chest', ch, [-6.2, -.8], '계단 밑 어두운 상자', 2.0);
    /* 벽난로(서쪽) + 할아버지 편지 */
    const fp = new THREE.Group(); fp.position.set(-8.3, 0, 3.0); fp.rotation.y = Math.PI / 2; P.add(fp); fp.add(at(box(3.0, 2.6, .8, M(0x8d6e63, { r: .9, map: noiseTex(c, [2, 2], [140, 110, 96], 30, 1500, 4) })), 0, 1.3, 0)); fp.add(at(box(1.6, 1.2, .82, M(0x1a0d08)), 0, .7, .01)); fp.add(at(box(3.4, .2, 1.0, M(0x4e342e)), 0, 2.7, .1)); r.fireM = M(0xff7a1a, { e: 0xff5a00, ei: 1.6, t: true, op: .9 }); r.flames = []; for (let i = 0; i < 4; i++) { const f = new THREE.Mesh(new THREE.ConeGeometry(.16, .55, 8), r.fireM); f.position.set(-.45 + i * .3, .45, .3); fp.add(f); r.flames.push(f); }
    r.fireL = new THREE.PointLight(0xff8a3d, 9, 10, 1.4); r.fireL.position.set(-7.2, 1.0, 3.0); P.add(r.fireL); const lt = screen(c, .5, .34, 160, 108, (g, w, h) => { g.fillStyle = '#fff3d6'; g.fillRect(0, 0, w, h); g.fillStyle = '#b71c1c'; g.beginPath(); g.arc(w / 2, h / 2, 14, 0, 7); g.fill(); TXT(g, '별지기', w / 2, 20, 18, '#5d4037'); }); lt.position.set(.4, 2.98, .2); lt.rotation.x = -.6; fp.add(lt); col(-8.0, 3.0, 1.4); obj('fire', fp, [-6.6, 4.6], '벽난로', 1.8);
    const lH = new THREE.Group(); lH.position.set(-7.9, 2.9, 2.6); P.add(lH); lH.add(hitBox(c, .6, .6, .8)); obj('letter', lH, [-6.6, 2.6], '할아버지 편지(벽난로 위)', 2.0);
    /* 가운데 책상·의자 */
    const dk = new THREE.Group(); dk.position.set(0, 0, .4); P.add(dk); dk.add(at(box(2.8, .1, 1.4, M(0x5d4037, { r: .5 })), 0, .85, 0)); for (const [x, z] of [[-1.3, -.6], [1.3, -.6], [-1.3, .6], [1.3, .6]]) dk.add(at(box(.1, .85, .1, M(0x4e342e)), x, .42, z));
    const dy = screen(c, .6, .42, 256, 180, (g, w, h) => { g.fillStyle = '#f5ecd2'; g.fillRect(0, 0, w, h); TXT(g, '달 관측 일기', w / 2, 30, 26, '#5a3a22'); g.strokeStyle = '#c8b48a'; for (let y = 60; y < h; y += 24) { g.beginPath(); g.moveTo(16, y); g.lineTo(w - 16, y); g.stroke(); } }); dy.rotation.x = -Math.PI / 2; dy.position.set(-.5, .91, .1); dk.add(dy);
    dk.add(at(cyl(.12, .16, .05, M(0xd8a84a, { m: .6 }), 12), 1.0, .92, -.3)); dk.add(rod(c, [1.0, .92, -.3], [1.0, 1.5, -.3], .015, M(0xd8a84a))); dk.add(at(new THREE.Mesh(new THREE.ConeGeometry(.22, .25, 14, 1, true), M(0x2e7d32, { side: THREE.DoubleSide })), 1.0, 1.55, -.3)); const dL = new THREE.PointLight(0xffd9a0, 4, 5, 1.5); dL.position.set(1.0, 1.4, .1); P.add(dL);
    col(-.9, .4, .9); col(.9, .4, .9); obj('desk', dk, [0, 2.0], '관측 일기(책상)', 2.2);
    const chr = new THREE.Group(); chr.position.set(0, 0, -.9); P.add(chr); chr.add(at(box(.7, .1, .7, M(0x8e2b2b)), 0, .5, 0)); chr.add(at(box(.7, .9, .1, M(0x4e342e)), 0, .95, -.32)); obj('chair', chr, [0, -2.0], '의자', 1.6);
    /* 달 서랍장(동쪽 벽 남쪽) */
    const cb = new THREE.Group(); cb.position.set(7.9, 0, -4.4); cb.rotation.y = -Math.PI / 2; P.add(cb); cb.add(at(box(2.0, 1.4, .8, M(0x6d4c41, { r: .6 })), 0, .7, 0)); r.drawer = new THREE.Group(); r.drawer.position.set(0, 1.05, 0); cb.add(r.drawer); r.drawer.add(at(box(1.8, .36, .82, M(0x5d4037)), 0, 0, 0)); for (let i = 0; i < 4; i++) { const m = at(box(.24, .24, .02, M(0x10163a, { e: 0x3a4a8a, ei: .4 })), -.55 + i * .37, 0, .42); r.drawer.add(m); } cb.add(at(box(1.8, .36, .82, M(0x5d4037)), 0, .55, .01)); r.torchM = at(cyl(.05, .06, .3, M(0x263238), 8), 0, .1, 0); r.drawer.add(r.torchM); r.torchM.rotation.z = Math.PI / 2;
    col(7.9, -4.4, 1.0); obj('cab', cb, [6.2, -4.4], '달 그림 서랍장', 2.0);
    /* 계절 지구의(남동쪽) */
    const gl = new THREE.Group(); gl.position.set(5.6, 0, 4.4); P.add(gl); gl.add(at(cyl(.4, .5, .9, M(0x4e342e), 12), 0, .45, 0)); const rg = put(gl, new THREE.Mesh(new THREE.TorusGeometry(.75, .03, 6, 32, Math.PI), M(0xd8a84a, { m: .7 }))); rg.position.y = 1.6; rg.rotation.z = .41; r.ball = new THREE.Group(); r.ball.position.y = 1.6; r.ball.rotation.z = .41; gl.add(r.ball); r.ball.add(new THREE.Mesh(new THREE.SphereGeometry(.68, 28, 16), M(0xffffff, { r: .45, map: c.ctex(256, 128, (g, w, h) => { g.fillStyle = '#2a6ab0'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8d49a'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(rr() * w, 20 + rr() * 90, 14 + rr() * 22, 8 + rr() * 16, rr(), 0, 7); g.fill(); } }) })));
    col(5.6, 4.4, .7); obj('globe', gl, [4.2, 3.6], '계절 지구의', 2.0);
    /* 북쪽 문(서쪽 끝) */
    r.dg = new THREE.Group(); r.dg.position.set(-4.0, 0, -6.55); P.add(r.dg); r.dg.add(at(box(2.2, 3.2, .1, M(0x3e2418)), 0, 1.6, 0)); r.dleaf = new THREE.Group(); r.dleaf.position.set(-.9, 0, .06); r.dg.add(r.dleaf); r.dleaf.add(at(box(1.8, 3.0, .1, M(0x6d4c41, { r: .5 })), .9, 1.5, 0)); const dmap = screen(c, 1.2, .64, 360, 190, () => {}); dmap.material.map = null; dmap.material.color.setHex(0x0e1638); dmap.position.set(.9, 2.1, .06); r.dleaf.add(dmap); for (let i = 0; i < 4; i++) r.dleaf.add(at(box(.14, .14, .03, M(0xffc85a, { m: .6 })), .55 + i * .23, 1.35, .07));
    const dl = label(c, 2.0, .34, '★ 빛의 실험실 ★', '#0e1638', '#ffc85a', 28); dl.position.set(0, 3.42, .06); r.dg.add(dl); obj('door', r.dg, [-4.0, -4.6], '별지도 문', 2.2);
    r.fade = fader(c); P.add(r.fade);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    letter(a) { a.done('letter'); a.look('✉️ 별지기 할아버지의 편지', '<div class="paper" style="line-height:1.8">“꼬마 별지기에게. 오늘 밤 <b>열두 시</b>, 백 년 만의 <b>쌍둥이 유성우</b>가 내린단다. 돔 지붕을 여는 열쇠는 천문대 돔의 <b>별 조각 금고</b>에 넣어 두었어.<br>별 조각은 서재와 실험실과 돔에 하나씩 숨겨 놓았지. 문들은 모두 <b>별과 빛의 수수께끼</b>로 잠가 두었고.<br>참, 창밖에 <b>푸른 빛</b>이 보이면 놀라지 말고 따라가 보렴. 허허.”</div>', 'letter'); },
    window(a) { a.done('window0'); a.look('👻 떠다니는 푸른 빛', '<div class="paper">창밖 어둠 속에서 파르스름한 빛 덩어리가 <b>둥실둥실</b> 떠다녀요. 가만 보니 빛은 항상 <b>달 쪽</b>에서 시작해서, 천문대 벽을 따라 <b>실험실 창</b> 쪽으로 미끄러지듯 움직여요.</div><p class="small">유령일까요? 아니면…</p>', 'ghost'); },
    desk(a) { a.done('desk'); a.look('📖 달 관측 일기', '<div class="paper">음력 <b>3일</b> — 해 진 뒤 서쪽 하늘, <b>오른쪽</b>이 눈썹처럼 가늘게 빛남<br>음력 <b>7~8일</b> — 남쪽 하늘, <b>오른쪽 반</b>이 밝음<br>음력 <b>15일</b> — 동쪽에서 떠오르는 <b>둥근</b> 달<br>음력 <b>22~23일</b> — 한밤중에 뜨는 <b>왼쪽 반</b>이 밝은 달</div><p class="small">일기장 맨 끝에 “서랍 자물쇠는 달이 보이는 날짜 순서!”</p>', 'diary'); },
    cab(a, sel) {
      if (a.flag('cab')) { a.toast('서랍은 이미 열려 있어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'order', title: '🗄️ 달 그림 서랍장', intro: '<p>서랍에 달 그림 버튼 5개가 있어요. 그런데 칸은 4개뿐이에요.</p>', items: [['cres', '초승달'], ['first', '상현달'], ['full', '보름달'], ['last', '하현달'], ['wane', '그믐달']].map(([k, n]) => ({ k, n, svg: moonSvg(k) })), order: ['cres', 'first', 'full', 'last'],
        ok: '딸깍! 서랍이 스르르 열렸어요. 손전등이 있어요!', onSolve: () => { a.setFlag('cab'); a.done('cab'); a.give('torch', '골라 놓으면 앞을 환하게 비춰요.'); } });
    },
    shelf(a) {
      const html = '<div class="paper"><b>『계절은 왜 바뀔까?』</b><br>지구는 자전축이 기울어진 채 태양 둘레를 돌아요. 그래서 <b>여름</b>에는 태양의 남중 고도가 <b>가장 높고</b> 낮이 길며, <b>겨울</b>에는 남중 고도가 <b>가장 낮고</b> 낮이 짧아요. <b>봄·가을</b>에는 그 <b>중간</b>쯤이에요.</div>';
      if (!a.flag('mapA')) { a.setFlag('mapA'); a.done('shelf'); a.look('📚 책장', html + '<p>책 사이에서 종이 한 장이 툭 떨어졌어요!</p>', 'seasonbook'); setTimeout(() => a.give('mapA', '①과 ③ 별자리가 그려진 반쪽이에요.'), 400); } else a.look('📚 책장', html, 'seasonbook');
    },
    chest(a, sel) {
      if (a.flag('chest')) { a.toast('상자는 비어 있어요.', 1200); return; }
      if (sel !== 'torch' && sel !== 'uv') { a.toast('계단 밑이 너무 어두워서 상자 안이 하나도 안 보여요. 빛이 있으면 좋겠어요…', 2400); return; }
      a.setFlag('chest'); a.done('chest'); a.look('🔦 상자 안을 비추니…', '<p>상자 바닥에 찢어진 종이가 붙어 있어요. 별 그림이 그려져 있어요!</p>'); setTimeout(() => a.give('mapB', '②와 ④ 별자리가 그려진 반쪽이에요.'), 400);
    },
    globe(a, sel) {
      if (a.flag('globe')) { a.toast('지구의가 천천히 돌고 있어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'match', title: '🌍 계절 지구의', intro: '<p>받침대에 이름표 세 칸이 있어요. 계절마다 맞는 설명을 골라 끼워요.</p>', left: ['☀️ 여름', '❄️ 겨울', '🌸 봄 · 🍂 가을'], right: ['남중 고도가 가장 낮고 낮이 짧다', '남중 고도가 중간쯤이다', '남중 고도가 가장 높고 낮이 길다'], answer: [2, 0, 1],
        ok: '지구의가 빙글 돌더니 받침대에서 별 조각이 떨어졌어요!', onSolve: () => { a.setFlag('globe'); a.done('globe'); a.give('star1', '뒷면에 숫자 <b>7</b>이 새겨져 있어요.'); } });
    },
    door(a, sel) {
      if (a.flag('door1')) { a.toast('빛의 실험실로 가요.', 900); setTimeout(() => a.goRoom(1), 400); return; } if (sel && sel !== 'starmap') { a.wrongItem(); return; }
      if (!a.has('starmap')) { a.look('🚪 별지도 문', `<p>문에 네 자리 숫자 자물쇠가 있고, 옆에 이렇게 새겨져 있어요.</p><div class="paper">“완성된 별지도를 가진 자만 이 문의 숫자를 안다.”</div>${a.has('mapA') || a.has('mapB') ? '<p class="small">별지도 조각은 소지품에서 두 조각을 차례로 누르면 합쳐져요.</p>' : ''}`); return; }
      a.lock({ type: 'number', title: '🚪 별지도 문', intro: starMapSvg(), placeholder: '네 자리 숫자', max: 4, answer: '5734', ok: '철컥! 문이 열렸어요.', onSolve: () => { a.setFlag('door1'); a.done('door'); setTimeout(() => a.goRoom(1), 1300); } });
    },
    fire(a) { a.toast('따뜻한 벽난로. 탁탁 장작 타는 소리가 나요.', 1500); },
    scope(a) { a.toast('작은 망원경으로 보니 달의 운석 구덩이가 또렷해요. 하늘이 아주 맑아요!', 2000); },
    stairs(a) { a.toast('나선 계단 위 2층 난간에는 책뿐이에요.', 1500); },
    chair(a) { a.toast('할아버지 의자에 담요가 걸쳐져 있어요. 아직 따뜻해요…?', 1800); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0); if (!r || !r.P) return;
    r.flames.forEach((f, i) => f.scale.y = .8 + .3 * Math.sin(tt * 11 + i * 2)); r.fireM.emissiveIntensity = 1.4 + Math.sin(tt * 9) * .3; r.fireL.intensity = 8 + Math.sin(tt * 13) * 1.5;
    const ph = (tt * .12) % 1; r.ghost.position.set(11 + Math.sin(ph * Math.PI * 2) * 1.5, 3 + Math.sin(tt * .9) * .8, -8 + ph * 16); r.ghost.children[0].material.opacity = .5 + .3 * Math.sin(tt * 2);
    if (a.flag('cab')) { r.drawer.position.z = Math.min(.45, r.drawer.position.z + dt); r.torchM.visible = false; } r.ball.rotation.y += dt * (a.flag('globe') ? 1.2 : .08);
    if (a.flag('chest')) r.lid.rotation.x = Math.max(-1.3, r.lid.rotation.x - dt * 2); r.chestDark.material.opacity = a.sel === 'torch' || a.sel === 'uv' || a.flag('chest') ? .1 : .55;
    if (a.flag('door1')) { if (r.dT === undefined) r.dT = 0; r.dT += dt; r.dleaf.rotation.y = -1.5 * sm(r.dT, 0, 1); }
  },
};

/* ===================== 방 2: 빛의 실험실 ===================== */
const room2 = {
  id: 'lab', name: '빛의 실험실',
  bounds: { type: 'rect', hw: 8.6, hd: 6.0 },
  start: { x: -6.8, z: 4.4, yaw: -.8 }, backStart: { x: 4.2, z: -4.4, yaw: 2.4 },
  bg: 0x0a0f22, exposure: 1.15, models: [], decoys: ['tools', 'sink'],
  sparkY: { sol: 1.6, circuit: 1.8, prism: 1.8, board: 2.6, window: 2.8, bench: 1.6, door: 3.0, back: 2.8, mirrors: 4.4 },
  intro: '🧪 <b>빛의 실험실</b><br>정전인지 어두컴컴해요. 그런데 천장의 <b>거울</b>들 사이로 푸른 빛이 휙휙 지나가요. 유령 빛이 여기까지 들어온 걸까요?',
  hints: ['<b>용액 실험대</b>에서 산성 용액만 골라 건전지를 얻고, <b>회로판</b>에 끼워요. <b>빛 실험 선반</b>의 셀로판지와 손전등을 합치면 특별한 손전등이 돼요. 천장의 <b>거울</b>들도 살펴봐요.', '자외선 손전등을 골라 <b>칠판</b>을 비추면 문 화살표 순서가 나와요. 회로판에서 얻은 <b>프리즘</b>은 동쪽 창 받침대에 올려요.', '산성: 식초·레몬즙·탄산수. 회로: 직렬로 연결해야 더 밝고, 병렬로 연결해야 하나를 빼도 켜져요. 무지개: 빨주노초파남보. 문: ⬆ ➡ ⬆ ⬅ ⬇.'],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(6201);
    const r = { P, camR: c.camera }; const S = new THREE.Group(); const H = 5.6;
    r.hemi = new THREE.HemisphereLight(0xcfe0ff, 0x1a1a2a, .35); P.add(r.hemi); P.add(new THREE.AmbientLight(0x3a4060, .3));
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(17.6, 12.4), M(0xffffff, { r: .5, map: c.ctex(256, 256, (g) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? '#2a3046' : '#353c58'; g.fillRect(x * 64, y * 64, 64, 64); } }, [7, 5]) })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const wM = M(0xffffff, { r: .9, map: c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#e8eef6'; g.fillRect(0, 0, w, h); g.fillStyle = '#b0bfd4'; g.fillRect(0, h * .66, w, h * .34); g.strokeStyle = 'rgba(80,100,140,.25)'; g.lineWidth = 2; for (let x = 0; x < w; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h * .66); g.stroke(); } }, [5, 1]) });
    S.add(plane(c, 17.6, H, wM, 0, H / 2, -6.2, 0)); S.add(plane(c, 17.6, H, wM, 0, H / 2, 6.2, Math.PI)); S.add(plane(c, 12.4, H, wM, -8.8, H / 2, 0, Math.PI / 2)); S.add(plane(c, 12.4, 1.4, wM, 8.8, .7, 0, -Math.PI / 2)); S.add(plane(c, 12.4, 1.2, wM, 8.8, H - .6, 0, -Math.PI / 2)); S.add(plane(c, 4.2, 3.0, wM, 8.8, 2.9, -4.1, -Math.PI / 2)); S.add(plane(c, 4.2, 3.0, wM, 8.8, 2.9, 4.1, -Math.PI / 2));
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(17.6, 12.4), M(0x2a2f44, { r: 1 })); ce.rotation.x = Math.PI / 2; ce.position.y = H; S.add(ce);
    r.lamps = []; for (const [x, z] of [[-4, -2], [2, -2], [-4, 3], [2, 3]]) { const m = M(0xffffff, { e: 0xfff6e0, ei: .05 }); S.add(at(box(1.8, .08, .5, m), x, H - .05, z)); r.lamps.push(m); const L = new THREE.PointLight(0xfff6e0, 0, 12, 1.3); L.position.set(x, H - .6, z); P.add(L); r.lamps.push(L); }
    /* 동쪽 창 + 달빛 + 프리즘 받침 */
    const X = new THREE.Group(); P.add(X); X.add(skySphere(c, starSkyTex(c, 6211), 60)); const mn = moonSprite(c, 8); mn.position.set(40, 14, 2); X.add(mn);
    S.add(at(box(.2, 3.0, 4.0, M(0x9fc8ff, { t: true, op: .1 })), 8.8, 2.9, 0)); for (const z of [-2.0, 0, 2.0]) S.add(at(box(.2, 3.0, .15, M(0x455a64)), 8.75, 2.9, z));
    r.beamIn = new THREE.Mesh(new THREE.CylinderGeometry(.25, .25, 1, 10, 1, true), new THREE.MeshBasicMaterial({ color: 0xdfe9ff, transparent: true, opacity: .25, depthWrite: false })); r.beamIn.rotation.z = Math.PI / 2; r.beamIn.scale.y = 2.2; r.beamIn.position.set(7.5, 2.3, 0); P.add(r.beamIn);
    const ps = new THREE.Group(); ps.position.set(6.2, 0, 0); P.add(ps); ps.add(at(cyl(.3, .4, 2.1, M(0x455a64, { m: .4 }), 12), 0, 1.05, 0)); r.prismM = put(ps, new THREE.Mesh(new THREE.CylinderGeometry(.32, .32, .5, 3), M(0xe1f5fe, { t: true, op: .7, r: .05 }))); r.prismM.position.y = 2.35; r.prismM.rotation.x = Math.PI / 2; r.prismM.visible = false; col(6.2, 0, .5); obj('window', ps, [4.8, 0], '창가 프리즘 받침대', 2.2);
    r.rainbow = new THREE.Group(); r.rainbow.position.set(-8.7, 2.6, 0); r.rainbow.rotation.y = Math.PI / 2; P.add(r.rainbow); RAINBOW.forEach(([k, n, cc], i) => { const b = new THREE.Mesh(new THREE.PlaneGeometry(3.6, .28), new THREE.MeshBasicMaterial({ color: new THREE.Color(cc), transparent: true, opacity: .85, depthWrite: false })); b.position.y = .9 - i * .3; r.rainbow.add(b); }); r.rainbow.visible = false;
    r.beamOut = new THREE.Mesh(new THREE.CylinderGeometry(.08, 1.0, 1, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .12, depthWrite: false })); r.beamOut.rotation.z = Math.PI / 2; r.beamOut.scale.y = 14.6; r.beamOut.position.set(-1.1, 2.45, 0); r.beamOut.visible = false; P.add(r.beamOut);
    /* 천장 거울 레일(유령 빛의 비밀) */
    r.mirrors = []; for (let i = 0; i < 5; i++) { const mg = new THREE.Group(); mg.position.set(-6 + i * 3, H - .7, -5.6 + (i % 2) * .4); P.add(mg); mg.add(at(cyl(.02, .02, .6, M(0x90a4ae), 4), 0, .35, 0)); const mm = put(mg, at(box(.7, .7, .04, M(0xe3f2fd, { m: 1, r: .02 })), 0, 0, 0)); mm.rotation.y = .6; r.mirrors.push(mg); } S.add(at(box(16, .08, .08, M(0x90a4ae, { m: .5 })), 0, H - .3, -5.6));
    r.ghost = ghost(c); r.ghost.scale.setScalar(.6); P.add(r.ghost); const mrH = new THREE.Group(); mrH.position.set(0, 3.8, -5.5); P.add(mrH); mrH.add(hitBox(c, 14, 1.4, .6)); obj('mirrors', mrH, [0, -3.8], '천장 거울 레일', 2.8);
    /* 용액 실험대(북쪽 가운데) */
    const so = new THREE.Group(); so.position.set(-2.2, 0, -5.2); P.add(so); so.add(at(box(4.4, 1.0, 1.4, M(0x37474f, { r: .5 })), 0, .5, 0)); so.add(at(box(4.6, .08, 1.6, M(0x263238, { r: .3 })), 0, 1.04, 0)); const sc2 = [0xfff59d, 0xffee58, 0xb3e5fc, 0xe1bee7, 0xc8e6c9, 0xffffff, 0xffcdd2]; for (let i = 0; i < 7; i++) { so.add(at(cyl(.14, .16, .45, M(sc2[i], { t: true, op: .7, r: .05 }), 12), -1.8 + i * .6, 1.3, -.1)); } so.add(at(box(.6, .02, .1, M(0x2196f3)), 1.4, 1.1, .4)); so.add(at(box(.6, .02, .1, M(0xe53935)), 1.4, 1.1, .55));
    for (let x = -4.0; x <= -.4; x += .9) col(x, -5.2, .8); obj('sol', so, [-2.2, -3.6], '용액 실험대', 2.4);
    /* 회로판(서쪽) */
    const cb = new THREE.Group(); cb.position.set(-8.4, 0, -1.6); cb.rotation.y = Math.PI / 2; P.add(cb); cb.add(at(box(3.0, 2.0, .2, M(0x5d4037, { r: .7 })), 0, 2.0, 0)); r.bulbs = []; for (let i = 0; i < 4; i++) { const m = M(0xfff59d, { e: 0xffeb3b, ei: .02, t: true, op: .9 }); cb.add(at(sph(.16, m, 12), -1.0 + i * .66, 2.5, .2)); r.bulbs.push(m); cb.add(rod(c, [-1.0 + i * .66, 2.3, .15], [-1.0 + i * .66, 1.6, .15], .015, M(0xc62828), 4)); } cb.add(at(box(.5, .3, .2, M(0x263238)), 0, 1.4, .15)); r.pbLid = new THREE.Group(); r.pbLid.position.set(1.1, 1.2, .2); cb.add(r.pbLid); r.pbLid.add(at(box(.5, .4, .06, M(0x8d6e63)), 0, .2, 0));
    col(-8.2, -1.6, 1.4); obj('circuit', cb, [-6.8, -1.6], '전기 회로판', 2.2);
    /* 빛 실험 선반(남서쪽) */
    const lp = new THREE.Group(); lp.position.set(-6.2, 0, 5.6); lp.rotation.y = Math.PI; P.add(lp); for (let i = 0; i < 3; i++) lp.add(at(box(2.6, .08, .6, M(0x8d6e63)), 0, .8 + i * .7, 0)); for (const x of [-1.3, 1.3]) lp.add(at(box(.08, 2.4, .6, M(0x6d4c41)), x, 1.2, 0)); r.film = at(box(.4, .02, .4, M(0x8e24aa, { t: true, op: .7 })), -.6, 1.55, 0); lp.add(r.film); lp.add(at(sph(.15, M(0xb3e5fc, { t: true, op: .5 }), 12), .6, 1.0, 0)); lp.add(at(box(.3, .4, .04, M(0xe3f2fd, { m: 1, r: .02 })), 0, 2.4, 0));
    col(-6.2, 5.6, 1.2); obj('prism', lp, [-6.2, 4.0], '빛 실험 선반', 2.0);
    /* 칠판(남쪽) */
    const bd = new THREE.Group(); bd.position.set(0, 0, 6.15); bd.rotation.y = Math.PI; P.add(bd); bd.add(at(box(4.4, 2.0, .08, M(0x2e4a3a, { r: .9 })), 0, 2.4, 0)); bd.add(at(box(4.6, .1, .2, M(0x8d6e63)), 0, 1.35, .05)); const btx = screen(c, 4.2, 1.8, 420, 180, (g, w, h) => { g.fillStyle = '#2e4a3a'; g.fillRect(0, 0, w, h); TXT(g, '1. 산성 → 푸른 리트머스가 붉게', w / 2, 34, 22, '#e8f5e9'); TXT(g, '2. 프리즘 → 빛이 여러 색으로', w / 2, 74, 22, '#e8f5e9'); TXT(g, '3. 비밀 메모는 보이지 않는 잉크로!', w / 2, 114, 22, '#fff59d'); }); btx.position.set(0, 2.4, .05); bd.add(btx);
    r.uvT = screen(c, 2.6, .6, 260, 60, (g, w, h) => { g.clearRect(0, 0, w, h); TXT(g, '⬆ ➡ ⬆ ⬅ ⬇', w / 2, h / 2, 40, '#e040fb'); }, { transparent: true }); r.uvT.position.set(0, 1.7, .06); r.uvT.material.opacity = 0; bd.add(r.uvT); obj('board', bd, [0, 4.6], '실험 노트 칠판', 2.2);
    /* 작업대(가운데) */
    const wb = new THREE.Group(); wb.position.set(.6, 0, .6); P.add(wb); wb.add(at(box(4.0, .9, 1.6, M(0x795548, { r: .6 })), 0, .45, 0)); wb.add(at(box(4.2, .08, 1.8, M(0x5d4037)), 0, .94, 0)); r.gearM = put(wb, new THREE.Mesh(new THREE.TorusGeometry(.18, .06, 6, 12), M(0xffc107, { m: .7 }))); r.gearM.position.set(1.2, 1.02, 0); r.gearM.rotation.x = Math.PI / 2; wb.add(at(box(.5, .3, .3, M(0xe53935)), -1.2, 1.12, .2)); put(wb, at(cyl(.05, .05, .5, M(0x9e9e9e)), -.4, 1.0, .3)).rotation.z = Math.PI / 2;
    col(-.6, .6, .9); col(1.8, .6, .9); obj('bench', wb, [.6, 2.4], '작업대', 2.2);
    /* 문: 북동(천문대 돔), 북서(서재) */
    r.dg = new THREE.Group(); r.dg.position.set(5.2, 0, -6.15); P.add(r.dg); r.dg.add(at(box(2.2, 3.3, .12, M(0x263238)), 0, 1.65, 0)); r.dleaf = new THREE.Group(); r.dleaf.position.set(-.9, 0, .07); r.dg.add(r.dleaf); r.dleaf.add(at(box(1.8, 3.1, .08, M(0x37474f, { r: .4, m: .3 })), .9, 1.55, 0)); for (let i = 0; i < 4; i++) r.dleaf.add(at(box(.24, .24, .03, M(0x000000, { e: 0x40c4ff, ei: .4 })), .45 + i * .3, 1.6, .06)); const dl = label(c, 2.0, .32, '🔭 천문대 돔', '#0e1638', '#ffc85a', 28); dl.position.set(0, 3.5, .07); r.dg.add(dl); obj('door', r.dg, [5.2, -4.6], '화살표 자물쇠 문', 2.2);
    const bk = new THREE.Group(); bk.position.set(-7.0, 0, -6.15); P.add(bk); bk.add(at(box(2.0, 3.1, .1, M(0x6d4c41)), 0, 1.55, 0)); const bkl = label(c, 1.4, .3, '서재', '#3e2418', '#ffc85a', 28); bkl.position.set(0, 3.3, .06); bk.add(bkl); obj('back', bk, [-7.0, -4.6], '서재로 가는 문', 2.0);
    const sk = new THREE.Group(); sk.position.set(5.2, 0, 5.6); P.add(sk); sk.add(at(box(2.4, 1.0, 1.0, M(0xeceff1, { r: .4 })), 0, .5, 0)); sk.add(at(box(1.0, .1, .6, M(0x90a4ae, { m: .5 })), 0, 1.02, 0)); col(5.2, 5.6, 1.1); obj('sink', sk, [5.2, 4.2], '세척대', 1.8);
    const tl = new THREE.Group(); tl.position.set(2.8, 0, 5.8); P.add(tl); tl.add(at(box(1.4, 1.8, .5, M(0xc62828, { r: .5 })), 0, .9, 0)); col(2.8, 5.8, .8); obj('tools', tl, [2.8, 4.4], '공구 상자', 1.8);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    back(a) { a.toast('서재로 가요.', 900); setTimeout(() => a.goRoom(0), 400); },
    mirrors(a) { a.done('mirrors'); a.look('🪞 천장 거울 레일', '<div class="paper">천장 레일에 거울 다섯 장이 비스듬히 매달려 있어요. 거울마다 작은 이름표: <b>“달빛 길잡이 1~5번 — 별지기”</b>.<br>창으로 들어온 달빛이 거울에서 거울로 <b>반사</b>되며 천문대 곳곳으로 퍼져 나가요. 그래서 창밖에서는 빛 덩어리가 둥둥 떠다니는 것처럼 보였던 거예요!</div><p class="small">‘유령 빛’의 정체는 할아버지가 거울로 길을 만들어 보낸 <b>달빛</b>이었어요. 빛은 거울에서 반사돼요.</p>', 'mirrors'); },
    sol(a, sel) {
      if (a.flag('sol')) { a.toast('용액 상자는 비었어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'pick', title: '🧪 용액 실험대', intro: '<div class="paper">“<b>푸른 리트머스 종이를 붉게 바꾸는</b> 용액만 <b>모두</b> 골라 상자에 넣어라.”</div>', items: [['vin', '식초', '🍶'], ['lem', '레몬즙', '🍋'], ['soap', '비눗물', '🫧'], ['soda', '탄산수', '🥤'], ['lime', '석회수', '🥛'], ['bake', '베이킹 소다 용액', '🧂']].map(([k, n, e]) => ({ k, n, e })), need: ['vin', 'lem', 'soda'],
        ok: '딸깍! 상자가 열리고 건전지가 나왔어요.', onSolve: () => { a.setFlag('sol'); a.done('sol'); a.give('battery', '전기 회로에 끼울 수 있어요.'); } });
    },
    circuit(a, sel) {
      if (a.flag('circuit')) { a.toast('전구가 환하게 켜져 있어요.', 1200); return; }
      if (!a.flag('batIn')) { if (sel === 'battery') { a.take('battery'); a.setFlag('batIn'); a.toast('🔋 건전지를 끼웠어요! 이제 스위치를 맞게 올려요.', 2000); return; } if (sel) { a.wrongItem(); return; } a.toast('회로판에 건전지 자리가 비어 있어요.', 1800); return; }
      if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'quiz', title: '🔌 전선 연결하기', intro: '<p>회로판의 스위치를 맞게 올려야 해요. 두 문제를 연달아 맞혀요.</p>', qs: [['전지 2개로 전구를 <b>더 밝게</b> 켜려면 전지를 어떻게 연결할까요?', ['전지 2개를 직렬로 연결', '전지 2개를 병렬로 연결', '전지 1개만 연결'], 0], ['전구 2개 중 하나를 빼도 <b>나머지 전구가 계속 켜져 있으려면</b> 전구를 어떻게 연결할까요?', ['전구를 직렬로 연결', '전구를 병렬로 연결', '전구를 하나로 합치기'], 1]],
        ok: '반짝! 실험실 불이 켜지고 회로판 상자가 열렸어요. 프리즘이 있어요!', onSolve: () => { a.setFlag('circuit'); a.done('circuit'); const r = a.refsOf(1); if (r) r.pT = 0; a.give('prism', '빛을 여러 색으로 나누는 삼각기둥 유리예요.'); } });
    },
    prism(a) {
      if (!a.flag('film')) { a.setFlag('film'); a.done('prism'); a.look('🔬 빛 실험 선반', '<div class="paper">빛 실험 메모: 보라 셀로판지를 <b>손전등</b>에 씌우면 보이지 않는 잉크 글씨를 볼 수 있다.</div><p>선반 위 보라색 셀로판지를 챙겼어요.</p>', 'filmmemo'); setTimeout(() => a.give('film', '손전등과 합칠 수 있을 것 같아요.'), 400); return; }
      a.look('🔬 빛 실험 선반', '<div class="paper">빛 실험 메모: 보라 셀로판지를 <b>손전등</b>에 씌우면 보이지 않는 잉크 글씨를 볼 수 있다.</div><p>돋보기, 거울, 볼록 렌즈가 놓여 있어요.</p>');
    },
    board(a, sel) {
      if (sel === 'uv' || a.flag('uvSeen')) { const first = !a.flag('uvSeen'); a.setFlag('uvSeen'); a.done('board'); a.look('🔮 숨은 글씨', `<div class="paper" style="background:#1b1030;color:#e1bee7;text-align:center;font-size:30px">⬆ ➡ ⬆ ⬅ ⬇<br><small style="font-size:16px">천문대 돔 문 화살표 순서</small></div>${first ? '<p>자외선 빛을 비추니 보라색 글씨가 나타났어요!</p>' : ''}`, 'arrows'); return; }
      if (sel === 'torch') { a.toast('그냥 손전등으로는 아무것도 안 보여요. 보이지 않는 잉크라던데…', 2000); return; } if (sel) { a.wrongItem(); return; }
      a.look('📋 실험 노트 칠판', '<div class="paper">1. 산성 용액 → 푸른 리트머스 종이가 붉게<br>2. 빛은 프리즘을 지나면 여러 색으로 나뉜다<br>3. 비밀 메모는 <b>보이지 않는 잉크</b>로!</div><p class="small">칠판 아래쪽이 비어 있는데, 왠지 무언가 적혀 있을 것 같아요.</p>');
    },
    window(a, sel) {
      if (a.flag('rainbow')) { a.toast('서쪽 벽에 무지개가 떠 있어요.', 1200); return; }
      if (!a.flag('prismSet')) { if (sel === 'prism') { a.take('prism'); a.setFlag('prismSet'); a.toast('🔺 받침대에 프리즘을 올렸어요! 달빛이 프리즘을 지나 반대쪽 벽에 비쳐요!', 3000); return; } if (sel) { a.wrongItem(); return; } a.toast('창으로 하얀 달빛이 쏟아져 들어와요. 앞에 빈 받침대가 있어요.', 2000); return; }
      if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'order', title: '🌈 무지개 이름표', intro: '<p>서쪽 벽에 무지개가 생겼는데 색 이름표가 바닥에 떨어져 있어요. <b>위에서부터</b> 차례대로 붙여요. (7칸)</p>', items: RAINBOW.map(([k, n]) => ({ k, n, e: '🏷️' })), order: RAINBOW.map(x => x[0]),
        ok: '무지개가 반짝이더니 벽 틈에서 별 조각이 떨어졌어요!', onSolve: () => { a.setFlag('rainbow'); a.done('window'); a.give('star2', '뒷면에 숫자 <b>2</b>가 새겨져 있어요.'); } });
    },
    bench(a) { if (!a.flag('gear')) { a.setFlag('gear'); a.done('bench'); a.toast('작업대에서 반짝이는 <b>톱니바퀴</b>를 챙겼어요. 어딘가 빠진 곳에 끼울 수 있겠어요.', 2600); setTimeout(() => a.give('gear', '무언가의 빠진 부품 같아요.'), 300); return; } a.toast('작업대 위에 공구들이 놓여 있어요.', 1300); },
    door(a, sel) {
      if (a.flag('door2')) { a.toast('천문대 돔으로 올라가요.', 900); setTimeout(() => a.goRoom(2), 400); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'dir', title: '🚪 화살표 자물쇠', intro: '<p>화살표 버튼을 순서대로 눌러야 열리는 문이에요. 실험실 어딘가에 순서가 숨겨져 있대요.</p>', answer: ARROWS, ok: '찰칵! 문이 열렸어요. 천문대 돔으로!', onSolve: () => { a.setFlag('door2'); a.done('door'); setTimeout(() => a.goRoom(2), 1300); } });
    },
    tools(a) { a.toast('드라이버, 펜치, 전선… 회로판을 만들 때 쓴 공구예요.', 1600); },
    sink(a) { a.toast('실험 도구를 씻는 세척대예요.', 1300); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); if (!r || !r.P) return;
    const pw = a.flag('circuit'); if (pw && r.pT === undefined) r.pT = 9; if (r.pT !== undefined) r.pT += dt; const k = r.pT === undefined ? 0 : sm(r.pT, 0, 1.4);
    r.lamps.forEach(o => { if (o.isLight) o.intensity = 12 * k; else o.emissiveIntensity = .05 + 1.2 * k; }); r.hemi.intensity = .35 + .45 * k; r.bulbs.forEach((m, i) => m.emissiveIntensity = pw ? 2 + Math.sin(tt * 5 + i) * .3 : (a.flag('batIn') ? .1 : .02)); if (pw) r.pbLid.rotation.x = Math.max(-1.4, r.pbLid.rotation.x - dt * 2);
    r.film.visible = !a.flag('film'); r.gearM.visible = !a.flag('gear'); r.gearM.rotation.z += dt;
    const set = a.flag('prismSet'); r.prismM.visible = set; r.prismM.rotation.y += dt * .3; r.beamOut.visible = set; r.rainbow.visible = set; r.rainbow.children.forEach((b, i) => b.material.opacity = .6 + .25 * Math.sin(tt * 2 + i));
    r.uvT.material.opacity = a.sel === 'uv' || a.flag('uvSeen') ? .95 : 0;
    const ph = (tt * .25) % 1; const seg = ph * 4, i0 = Math.floor(seg), f = seg - i0; const A = r.mirrors[i0].position, B = r.mirrors[i0 + 1].position; r.ghost.position.set(A.x + (B.x - A.x) * f, A.y - .1, A.z + (B.z - A.z) * f + .3); r.mirrors.forEach((m, i) => m.rotation.y = Math.sin(tt * .5 + i) * .1);
  },
};

/* ===================== 방 3: 천문대 돔 ===================== */
const DR3 = 10.0;
const room3 = {
  id: 'dome', name: '천문대 돔',
  bounds: { type: 'circle', r: 9.0 },
  start: { x: -5.8, z: 6.0, yaw: -.7 },
  bg: 0x050814, exposure: 1.15, models: [], decoys: ['chart', 'desk2'],
  sparkY: { orrery: 6.6, tele: 4.0, safe: 2.0, lever: 2.2, desk: 1.6, back: 2.8 },
  intro: '🔭 <b>천문대 돔</b><br>지름 20 m의 둥근 돔! 가운데에 집채만 한 <b>망원경</b>, 천장에는 <b>태양계 모형</b>이 매달려 있어요. 열두 시까지 얼마 남지 않았어요!',
  hints: ['실험실에서 가져온 <b>톱니바퀴</b>를 골라 천장의 <b>태양계 모형</b>(조종대)에 써요. 망원경 <b>렌즈 덮개</b>는 책상의 정비 메모를 봐요.', '행성은 태양에서 <b>가까운 것부터</b>: 수성 → 금성 → 지구 → 화성 → 목성. 렌즈 넓이 = 반지름 × 반지름 × 3.14, 반지름 = 지름 ÷ 2.', '렌즈: 10 × 10 × 3.14 = <b>314</b>. 금고: 🔭 4 · 🌙 7 · 🪐 9 · 🌈 2 → <b>4792</b>. 돔 열쇠를 골라 <b>지붕 레버</b>에 써요.'],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(6301);
    const r = { P, camR: c.camera }; const S = new THREE.Group();
    P.add(new THREE.HemisphereLight(0xbcd0ff, 0x1a1a2a, .5)); P.add(new THREE.AmbientLight(0x404a70, .3));
    r.sky = skySphere(c, starSkyTex(c, 6311), 70); P.add(r.sky);
    const fl = new THREE.Mesh(new THREE.CircleGeometry(DR3, 64), M(0xffffff, { r: .6, map: plankTex(c, [5, 5], [100, 70, 50], { n: 10 }) })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const wl = new THREE.Mesh(new THREE.CylinderGeometry(DR3, DR3, 3.2, 64, 1, true), M(0x37474f, { r: .6, side: THREE.BackSide })); wl.position.y = 1.6; S.add(wl);
    /* 돔(두 쪽: 슬릿이 열려요) */
    r.domeG = new THREE.Group(); r.domeG.position.y = 3.2; P.add(r.domeG); const dm = M(0xcfd8dc, { r: .45, m: .3, side: THREE.DoubleSide }); r.halves = [0, 1].map(i => { const h = new THREE.Mesh(new THREE.SphereGeometry(DR3, 48, 20, i ? Math.PI / 2 + .25 : -Math.PI / 2 + .25, Math.PI - .5, 0, Math.PI / 2), dm); h.rotation.y = i ? 0 : 0; r.domeG.add(h); return h; }); r.slit = new THREE.Group(); r.domeG.add(r.slit); r.slitL = new THREE.Mesh(new THREE.SphereGeometry(DR3 - .05, 24, 20, Math.PI / 2 - .25, .5, 0, Math.PI / 2), dm); r.slit.add(r.slitL);
    r.slitR = new THREE.Mesh(new THREE.SphereGeometry(DR3 - .05, 24, 20, -Math.PI / 2 - .25, .5, 0, Math.PI / 2), dm); r.slit.add(r.slitR);
    for (let i = 0; i < 12; i++) { const an = i * Math.PI / 6; const pts = []; for (let k = 0; k <= 10; k++) { const th = k / 10 * Math.PI / 2; pts.push(new THREE.Vector3(Math.cos(an) * Math.cos(th) * (DR3 - .1), Math.sin(th) * (DR3 - .1), Math.sin(an) * Math.cos(th) * (DR3 - .1))); } r.domeG.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, .08, 5), M(0x546e7a, { m: .5 }))); }
    put(S, at(new THREE.Mesh(new THREE.TorusGeometry(DR3 - .05, .15, 6, 64), M(0x263238, { m: .5 })), 0, 3.2, 0)).rotation.x = Math.PI / 2;
    for (let i = 0; i < 16; i++) { const an = i * Math.PI / 8; const m = M(0xff8a65, { e: 0xff7043, ei: .8 }); S.add(at(sph(.08, m, 6), Math.cos(an) * (DR3 - .15), 3.0, Math.sin(an) * (DR3 - .15))); } const rl = new THREE.PointLight(0xff9e7a, 6, 22, 1.2); rl.position.set(0, 2.8, 0); P.add(rl);
    /* 망원경 */
    r.tel = teleModel(c); r.tel.g.position.set(0, 0, -.6); P.add(r.tel.g); r.tel.tube.rotation.x = -.6; col(0, -.6, 1.8); const tH = new THREE.Group(); tH.position.set(0, 0, -.6); P.add(tH); tH.add(hitBox(c, 3.6, 4, 3.6)); obj('tele', tH, [0, 2.6], '거대한 망원경(렌즈 덮개)', 2.6);
    const tg = new THREE.Group(); tg.position.set(0, 0, -.6); P.add(tg); for (let i = 0; i < 3; i++) { const st = at(box(2.4, .18, .7, M(0x6d4c41)), 0, .09 + i * .18, 2.0 - i * .3); tg.add(st); }
    /* 천장 태양계 모형 + 조종대 */
    r.orr = new THREE.Group(); r.orr.position.set(0, 7.0, 0); P.add(r.orr); r.orr.add(rod(c, [0, 3, 0], [0, 0, 0], .03, M(0x90a4ae), 4)); r.orr.add(sph(.6, M(0xffca28, { e: 0xffa000, ei: 1.2 }), 20)); r.planets = []; PLANETS.forEach(([k, n], i) => { const pg = new THREE.Group(); r.orr.add(pg); const rd = 1.4 + i * .9; pg.add(rod(c, [0, -.05, 0], [rd, -.05, 0], .015, M(0xb0bec5), 3)); const pl = at(sph([.16, .22, .24, .19, .42][i], M([0x9e8e7e, 0xe6c27a, 0x3f8fd8, 0xc4583a, 0xd9a066][i], { r: .6 }), 14), rd, -.2, 0); pg.add(pl); pl.visible = i !== 2; r.planets.push([pg, pl]); });
    const oc = new THREE.Group(); oc.position.set(6.6, 0, -4.4); oc.rotation.y = -.9; P.add(oc); oc.add(at(box(1.6, 1.1, .8, M(0x455a64, { r: .4 })), 0, .55, 0)); oc.add(at(new THREE.Mesh(new THREE.TorusGeometry(.2, .06, 6, 12), M(0x263238)), 0, 1.15, .1)); const ol = label(c, 1.6, .3, '🪐 태양계 모형 조종대', '#ffffff', '#37474f', 24); ol.position.set(0, 1.4, .41); oc.add(ol); col(6.6, -4.4, .9); obj('orrery', oc, [5.2, -3.2], '태양계 모형 조종대', 2.2);
    /* 정비 책상·금고·지붕 레버 */
    const dk = new THREE.Group(); dk.position.set(-6.4, 0, -3.6); dk.rotation.y = .9; P.add(dk); dk.add(at(box(2.2, .1, 1.0, M(0x5d4037)), 0, .85, 0)); for (const [x, z] of [[-1, -.4], [1, -.4], [-1, .4], [1, .4]]) dk.add(at(box(.08, .85, .08, M(0x4e342e)), x, .42, z)); const mm = screen(c, .5, .36, 200, 144, (g, w, h) => { g.fillStyle = '#fffde7'; g.fillRect(0, 0, w, h); TXT(g, '정비 메모', w / 2, 26, 22, '#5d4037'); TXT(g, '렌즈 지름 20 cm', w / 2, 76, 22, '#c62828'); TXT(g, '원주율 3.14', w / 2, 116, 20, '#333'); }); mm.rotation.x = -Math.PI / 2; mm.position.set(-.4, .91, 0); dk.add(mm); col(-6.4, -3.6, 1.1); obj('desk', dk, [-5.0, -2.4], '망원경 정비 책상', 2.0);
    r.safe = bigSafe(c); r.safe.g.position.set(-7.4, 0, 2.0); r.safe.g.rotation.y = 1.9; P.add(r.safe.g); col(-7.4, 2.0, .9); obj('safe', r.safe.g, [-5.8, 1.6], '별 조각 금고', 2.0);
    const lv = new THREE.Group(); lv.position.set(7.6, 0, 3.4); lv.rotation.y = -2.0; P.add(lv); lv.add(at(box(1.0, 1.4, .6, M(0x546e7a, { r: .4 })), 0, .7, 0)); r.lever = new THREE.Group(); r.lever.position.set(0, 1.4, .1); lv.add(r.lever); r.lever.add(at(cyl(.05, .05, .7, M(0xb0bec5, { m: .7 }), 8), 0, .35, 0)); r.lever.add(at(sph(.1, M(0xe53935), 10), 0, .72, 0)); r.lever.rotation.x = .6; lv.add(at(box(.2, .2, .05, M(0x263238)), .3, 1.0, .31)); const lvl = label(c, 1.4, .3, '돔 지붕 열기', '#ffffff', '#c62828', 26); lvl.position.set(0, 1.9, .31); lv.add(lvl); col(7.6, 3.4, .7); obj('lever', lv, [6.2, 2.6], '돔 지붕 레버', 2.0);
    const ch2 = new THREE.Group(); ch2.position.set(0, 0, 9.6); ch2.rotation.y = Math.PI; P.add(ch2); ch2.add(at(box(3.6, 2.0, .05, M(0x0e1638)), 0, 1.9, 0)); const cht = screen(c, 3.4, 1.8, 340, 180, (g, w, h) => { g.fillStyle = '#0e1638'; g.fillRect(0, 0, w, h); for (let i = 0; i < 80; i++) { g.fillStyle = 'rgba(255,246,200,.8)'; g.fillRect(rr() * w, rr() * h, 2, 2); } TXT(g, '쌍둥이자리 유성우 — 자정!', w / 2, h - 20, 22, '#ffc85a'); }); cht.position.z = .03; ch2.add(cht); obj('chart', ch2, [0, 7.8], '별자리 지도', 1.8);
    const bk = new THREE.Group(); bk.position.set(-3.4, 0, 9.4); bk.rotation.y = Math.PI + .35; P.add(bk); bk.add(at(box(2.0, 3.0, .1, M(0x37474f)), 0, 1.5, 0)); const bkl = label(c, 1.6, .3, '빛의 실험실', '#263238', '#80deea', 26); bkl.position.set(0, 3.2, .06); bk.add(bkl); obj('back', bk, [-3.0, 7.8], '실험실로 가는 문', 2.0);
    /* 바깥: 마을과 사람들(지붕이 열리면 보여요) + 유성 */
    r.meteors = []; for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(.02, .12, 5, 6), new THREE.MeshBasicMaterial({ color: 0xfff6d0, transparent: true, opacity: 0, depthWrite: false, fog: false })); P.add(m); r.meteors.push({ m, t0: rr() * 6, x: (rr() - .5) * 50, z: -10 - rr() * 40 }); }
    r.lanterns = []; for (let i = 0; i < 12; i++) { const s = sprite(c, glowTex(c, '255,200,120'), .9, 0); s.position.set(-8 + i * 1.5, 14 + Math.sin(i) * .4, -14 - (i % 3)); P.add(s); r.lanterns.push(s); }
    r.fade = fader(c); P.add(r.fade); r.conf = confetti(c, 120); r.conf.g.visible = false; P.add(r.conf.g);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    back(a) { if (a.flag('exit')) return; a.toast('실험실로 내려가요.', 900); setTimeout(() => a.goRoom(1), 400); },
    desk(a) { a.done('desk'); a.look('📝 망원경 정비 메모', '<div class="paper">렌즈 <b>지름</b> : 20 cm<br>원주율 : 3.14<br><small>※ 렌즈 덮개는 렌즈 <b>넓이</b>를 알아야 열린다.</small></div>', 'lensmemo'); },
    chart(a) { a.toast('오늘 밤 유성우가 쏟아질 하늘이 그려진 별자리 지도예요.', 1600); },
    orrery(a, sel) {
      if (a.flag('orrery')) { a.toast('태양계 모형이 천천히 돌아가요.', 1300); return; }
      if (!a.flag('gearIn')) { if (sel === 'gear') { a.take('gear'); a.setFlag('gearIn'); a.toast('⚙️ 톱니바퀴를 끼웠어요! 그런데 행성 구슬이 뒤죽박죽이에요.', 2400); return; } if (sel) { a.wrongItem(); return; } a.toast('태양계 모형 조종대예요. 톱니바퀴 하나가 빠져서 움직이지 않아요.', 2000); return; }
      if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'order', title: '🪐 행성 구슬 놓기', intro: '<p>태양에서 <b>가까운 행성부터</b> 차례대로 구슬을 끼워요.</p>', items: PLANETS.map(([k, n, e]) => ({ k, n, e })), order: PLANETS.map(p => p[0]),
        ok: '위이잉~ 태양계 모형이 돌기 시작하더니 별 조각이 떨어졌어요!', onSolve: () => { a.setFlag('orrery'); a.done('orrery'); a.give('star3', '뒷면에 숫자 <b>9</b>가 새겨져 있어요.'); } });
    },
    tele(a, sel) {
      if (a.flag('lens')) { a.toast('렌즈 덮개가 열렸어요. 지붕을 열면 별을 볼 수 있어요!', 1600); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '🔭 렌즈 덮개 자물쇠', intro: '<p>망원경 렌즈에 덮개가 씌워져 있고 숫자 자물쇠가 달려 있어요.</p><div class="paper">“렌즈의 <b>넓이</b>(cm²)를 입력하시오.”</div>', placeholder: 'cm²', max: 5, answer: ['314', '314.0'], wrong: v => { const s = String(v).trim(); return s === '1256' || s === '1256.0' ? '지름 20을 그대로 썼어요. 반지름 = 지름 ÷ 2!' : s === '62.8' ? '그건 원주(둘레)예요. 넓이는 반지름 × 반지름 × 3.14' : s === '31.4' ? '반지름을 두 번 곱해요. 10 × 10 × 3.14' : null; },
        ok: '덜컹! 렌즈 덮개가 열리고 별 조각이 굴러 나왔어요.', onSolve: () => { a.setFlag('lens'); a.done('tele'); a.give('star4', '뒷면에 숫자 <b>4</b>가 새겨져 있어요.'); } });
    },
    safe(a, sel) {
      if (a.flag('safe')) { a.toast('금고는 비었어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      const n = ['star1', 'star2', 'star3', 'star4'].filter(k => a.has(k)).length;
      a.lock({ type: 'number', title: '🔐 별 조각 금고', intro: `<p>금고 화면에 그림 네 개가 떠 있어요.</p><div class="paper" style="text-align:center;font-size:34px">🔭 🌙 🪐 🌈</div><p class="small">“별 조각 뒷면의 숫자를 그림 순서대로.” · 가진 별 조각 ${n}/4 (소지품을 눌러 숫자 확인)</p>`, placeholder: '네 자리 숫자', max: 4, answer: '4792',
        ok: '철컥! 금고 문이 열렸어요. 돔 열쇠예요!', onSolve: () => { a.setFlag('safe'); a.done('safe'); const r = a.refsOf(2); if (r) r.sT = 0; a.give('key', '천문대 돔 지붕을 여는 열쇠예요!'); } });
    },
    lever(a, sel) {
      if (a.flag('exit')) return;
      if (sel === 'key') { a.take('key'); a.setFlag('exit'); a.done('lever'); const r = a.refsOf(2); if (r) r.eT = 0; a.toast('열쇠를 돌리고 레버를 힘껏 당겼어요! 그르르릉…', 2200); return; } if (sel) { a.wrongItem(); return; }
      a.toast(a.has('key') ? '🗝️ 돔 열쇠를 골라 레버를 눌러요!' : '돔 지붕 레버에 열쇠 구멍이 있어요. 열쇠는 금고 속에 있대요.', 2000);
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(2); if (!r || !r.P) return; const S = a.S || {}; const live = !!(S.started && !S.won && S.room === 2);
    r.orr.rotation.y += dt * (a.flag('orrery') ? .5 : 0); r.planets.forEach(([pg, pl], i) => { pl.visible = a.flag('orrery') || i !== 2; if (a.flag('orrery')) pg.rotation.y += dt * (1.2 - i * .2); });
    if (a.flag('lens')) r.tel.cap.rotation.x = Math.min(1.6, r.tel.cap.rotation.x + dt * 2);
    if (a.flag('safe')) { if (r.sT === undefined) r.sT = 9; r.sT += dt; r.safe.door.rotation.y = -1.5 * sm(r.sT, 0, 1); }
    if (a.flag('exit')) { if (r.eT === undefined) r.eT = 0; r.eT += dt; const t = r.eT;
      r.lever.rotation.x = .6 - 1.2 * sm(t, 0, .6); const op = sm(t, 1.0, 5.0); r.slitL.rotation.y = -op * .9; r.slitR.rotation.y = op * .9; r.tel.tube.rotation.x = -.6 - sm(t, 3, 6) * .4; r.tel.yoke.rotation.y = sm(t, 3, 6) * .4;
      if (live && t < 5 && Math.floor(t * 4) !== r.rb) { r.rb = Math.floor(t * 4); a.beep(60 + (r.rb % 3) * 6, .2, 'sawtooth', .03); }
      if (t > .8 && !modalOn()) camApply(r, a, { x: 0, z: 4.6, yaw: Math.sin(tt * .2) * .2 * sm(t, 8, 12), pitch: .3 + sm(t, 4, 8) * .55 }, 0);
      r.meteors.forEach((o, i) => { const q = ((t - 5 - o.t0 + 20) % 2.6); const on = t > 5 + o.t0 * .5; o.m.material.opacity = on && q < 1.1 ? .9 * (1 - q / 1.1) : 0; o.m.position.set(o.x + q * 14, 34 - q * 12, o.z); o.m.rotation.z = -1.0; });
      r.lanterns.forEach((s, i) => { s.material.opacity = sm(t, 8 + i * .1, 9 + i * .1) * (.7 + .3 * Math.sin(tt * 3 + i)); s.position.y = 8 + sm(t, 8, 14) * 9 + Math.sin(tt * 2 + i) * .3; });
      if (t > 7 && !r.m1) { r.m1 = 1; a.toast('슈욱— 슉! 유성이 쏟아져요! 💫', 2400); } if (t > 9.5 && !r.m2) { r.m2 = 1; confBurst(r.conf, { x: 0, y: 4, z: 3 }, 3, 4); a.toast('마당에서 할아버지와 마을 아이들이 풍등을 날리며 외쳐요. “오늘의 첫 관측자, 최고야!”', 3600); } confStep(r.conf, dt);
      fadeTo(r, sm(t, 13.5, 14.8)); if (t > 15 && !r.wonT) { r.wonT = 1; if (!(S && S.won)) a.win(); } }
    else camApply(r, a, null);
  },
};

export default {
  id: 'g6-star-3d', saveVer: 2, title: '천문대의 비밀', emoji: '🔭', subtitle: '6학년 · 과학 · 수학', grade: 6, homeUrl: '../../', sparkles: true,
  theme: { gold: '#ffc85a', night: '#0e1638', panel: 'rgba(14,22,56,.92)', box1: '#1b2a5c', box2: '#0e1638', line: 'rgba(255,200,90,.45)' },
  story: `<p>겨울 방학 별 관측 캠프의 밤, 산꼭대기 <b>별지기 천문대</b>. 별지기 할아버지는 편지 한 장만 남기고 보이지 않아요.</p><p><i>“오늘 밤 열두 시, 백 년 만의 쌍둥이 유성우가 내린다. 돔 지붕을 열어 다오.”</i></p><p>그런데 천문대 창문마다 파르스름한 <b>유령 빛</b>이 둥둥 떠다녀요! <b>서재 ↔ 빛의 실험실 ↔ 천문대 돔</b>을 오가며 별 조각 네 개를 모아 지붕을 열어요. 물건은 <b>골라서</b> 쓰거나 <b>두 개를 합칠</b> 수 있어요. 막히면 💡 힌트!</p>`,
  winText: `<p>그르르릉— 돔 지붕이 열리자 밤하늘 가득 유성우가 쏟아져요! 💫 저 아래 마당에서는 할아버지와 마을 아이들이 등불을 흔들어요.</p><p>할아버지: <i>“달의 위상, 계절, 산과 염기, 전기, 빛, 태양계, 원의 넓이까지! 거울 길을 따라온 꼬마 별지기, 오늘 밤의 첫 관측자는 바로 너란다.”</i></p>`,
  titles: ['🏆 전설의 별지기', '🔭 천문대장', '💫 유성우 관측자', '🌙 달빛 탐정'],
  items: {
    torch: { n: '손전등', e: '🔦', d: '골라 놓으면 앞을 환하게 비춰요.' },
    mapA: { n: '별지도 조각', e: '🧩', d: '①과 ③ 별자리가 그려진 반쪽이에요.' },
    mapB: { n: '별지도 조각', e: '🧩', d: '②와 ④ 별자리가 그려진 반쪽이에요.' },
    starmap: { n: '별지도', e: '🗺️', d: '①②③④ 별자리가 모두 그려져 있어요.' },
    star1: { n: '달 별 조각', e: '🌙', d: '뒷면에 숫자 <b>7</b>이 새겨져 있어요.' },
    film: { n: '보라 셀로판지', e: '🟪', d: '손전등에 씌울 수 있을 것 같아요.' },
    uv: { n: '자외선 손전등', e: '🔮', d: '보이지 않는 잉크 글씨를 비춰 볼 수 있어요.' },
    battery: { n: '건전지', e: '🔋', d: '전기 회로에 끼울 수 있어요.' },
    prism: { n: '프리즘', e: '🔺', d: '빛을 여러 색으로 나누는 삼각기둥 유리예요.' },
    star2: { n: '무지개 별 조각', e: '🌈', d: '뒷면에 숫자 <b>2</b>가 새겨져 있어요.' },
    gear: { n: '톱니바퀴', e: '⚙️', d: '무언가의 빠진 부품 같아요.' },
    star3: { n: '행성 별 조각', e: '🪐', d: '뒷면에 숫자 <b>9</b>가 새겨져 있어요.' },
    star4: { n: '망원경 별 조각', e: '🔭', d: '뒷면에 숫자 <b>4</b>가 새겨져 있어요.' },
    key: { n: '돔 열쇠', e: '🗝️', d: '천문대 돔 지붕을 여는 열쇠예요!' },
  },
  combos: [
    ['mapA', 'mapB', 'starmap', '두 조각을 맞추니 별지도가 완성됐어요!', a => a.note('starmap', '🗺️ 완성된 별지도', starMapSvg())],
    ['torch', 'film', 'uv', '손전등에 보라 셀로판지를 씌웠어요!'],
  ],
  rooms: [room1, room2, room3],
};
