/* 6학년 「피라미드 탐험대」 (새 버전) — 방 3개 (입구 회랑 ↔ 보물방 ↔ 파라오의 방)
   고고학자 한 박사님과 함께한 피라미드 탐험. 모래 폭풍에 입구가 쿵! 무너져 막혔어요.
   어둠 속에서 번쩍이는 두 눈, 벽의 긁힌 자국, 바람 따라 들려오는 “우우우—” 소리… 파라오의 저주일까요?
   방 1 입구 회랑(20 × 12 m, 기둥 두 줄, 무너진 입구 틈으로 들어오는 햇빛·모래)
     파피루스 화분(match 뿌리·줄기·잎) → 지도 왼쪽 · 금화 상자(quiz 35개 3 : 4 → 15·20) → 성냥
     꺼진 횃불 + 성냥(quiz 산소·이산화 탄소) → 💛 5 + 벽 글씨(3/4 ÷ 1/8) → 돌문(6)
   방 2 보물방(20 × 16 m, 금화 더미·항아리·원기둥 받침 고양이 석상·바람 구멍)
     원기둥 받침(number 지름 10 cm → 31.4) → 지도 오른쪽 · 보물 상자(원그래프 보석 20 %) → 💚 2
     바람 구멍: “우우우” 소리의 정체는 피라미드 환기 통로로 부는 바람
     반전 ① 항아리 속 두 눈의 정체 = 사막여우 ‘모래’. 횃불을 넘어뜨리고 벽을 긁은 건 여우였어요
     지도 두 조각 → 화살표 돌문(➡ ⬆ ⬆ ⬅)
   방 3 파라오의 방(20 × 20 m, 높이 9 m, 별이 그려진 천장, 계단 위 황금 관, 별빛이 드는 환기 통로)
     밧줄 기둥(7.2 ÷ 0.9 = 8) → 💙 7 · 황금 관(💛 💚 💙 → 527)
     반전 ② 관 속 보물은 금이 아니라 씨앗 항아리와 별자리·농사 기록. 진짜 보물은 ‘지식’
     북쪽 벽이 가라앉고 별빛 쏟아지는 밤 사막으로 — 낙타와 모닥불 곁에서 박사님이 손을 흔들어요
   교과: 과학(식물의 구조와 기능, 여러 가지 기체) · 수학(비례배분, 분수의 나눗셈, 원주, 원그래프, 소수의 나눗셈) */
import { flameAt, flameStep, TXT, label, screen, plane, sm, sprite, glowTex, noiseTex, person, skySphere, starSkyTex, moonSprite, fader, fadeTo, flatten, hitBox, modalOn, camApply, rr, setSeed } from '../engine/kit2.js?v=23';
const put = (p, o) => (p.add(o), o);

const sandTex = (c, a, b, rep) => c.ctex(512, 512, (g, w, h) => { g.fillStyle = a; g.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) { g.strokeStyle = b; g.lineWidth = 4; g.strokeRect(x * 128 + (y % 2) * 64, y * 64, 128, 64); } for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(120,90,40,${.05 + rr() * .12})`; g.fillRect(rr() * w, rr() * h, 3, 3); } }, rep);
const glyphTex = (c, rep) => c.ctex(512, 512, (g, w, h) => { g.fillStyle = '#c9a463'; g.fillRect(0, 0, w, h); g.strokeStyle = '#a8834a'; g.lineWidth = 4; for (let y = 0; y < 4; y++) g.strokeRect(4, y * 128 + 4, w - 8, 120); const rows = ['𓂀 𓆣 𓋹 𓃠 𓇳 𓅓', '𓊝 𓆓 𓂻 𓁹 𓄿 𓇋', '𓏏 𓈖 𓆑 𓃀 𓂋 𓅱', '𓆣 𓇳 𓋹 𓂀 𓃭 𓊪']; g.fillStyle = '#5a3d1a'; g.font = '54px serif'; rows.forEach((l, i) => g.fillText(l, 24, 88 + i * 128)); g.fillStyle = 'rgba(160,40,30,.35)'; g.fillRect(0, 122, w, 8); g.fillStyle = 'rgba(30,90,140,.35)'; g.fillRect(0, 250, w, 8); }, rep);
const starCeil = (c, rep) => c.ctex(512, 512, (g, w, h) => { g.fillStyle = '#16264a'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd54f'; for (let i = 0; i < 40; i++) { const x = rr() * w, y = rr() * h, s = 6 + rr() * 8; g.beginPath(); for (let k = 0; k < 10; k++) { const ang = k * Math.PI / 5 - Math.PI / 2, rad = k % 2 ? s * .4 : s; g.lineTo(x + Math.cos(ang) * rad, y + Math.sin(ang) * rad); } g.fill(); } }, rep);
const pieSvg = () => { const D = [['금', 40, '#ffd54f'], ['은', 25, '#cfd8dc'], ['보석', 20, '#4fc3f7'], ['기타', 15, '#a1887f']]; let a0 = -Math.PI / 2, s = ''; D.forEach(([n, v, col], i) => { const a1 = a0 + v / 100 * Math.PI * 2; const big = v > 50 ? 1 : 0; s += `<path d="M60 60 L${60 + 50 * Math.cos(a0)} ${60 + 50 * Math.sin(a0)} A50 50 0 ${big} 1 ${60 + 50 * Math.cos(a1)} ${60 + 50 * Math.sin(a1)} Z" fill="${col}" stroke="#5a3d1a"/>`; const am = (a0 + a1) / 2; s += `<text x="${60 + 30 * Math.cos(am)}" y="${64 + 30 * Math.sin(am)}" text-anchor="middle" font-size="9" font-family="Jua" fill="#3b2a12">${n}${i === 2 ? ' ?%' : ' ' + v + '%'}</text>`; a0 = a1; }); return `<svg viewBox="0 0 120 120" style="width:200px;display:block;margin:6px auto">${s}</svg>`; };
function pillar(c, P, x, z, h) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); g.position.set(x, 0, z); P.add(g); const m = M(0xd8b77a, { r: .9 }); g.add(at(box(1.1, .4, 1.1, m), 0, .2, 0)); g.add(at(cyl(.42, .48, h - .9, m, 14), 0, (h - .9) / 2 + .4, 0)); const cap = at(cyl(.7, .42, .5, M(0x6d9b5a, { r: .8 }), 14), 0, h - .25, 0); g.add(cap); for (let i = 0; i < 3; i++) g.add(at(cyl(.49, .49, .08, M([0xb23a2a, 0x2a6ab2, 0xd8b77a][i], { r: .8 }), 14), 0, h - 1.2 - i * .3, 0)); c.col(x, z, .6); return g; }
function torchFx(c, P, x, y, z, on) { const { THREE } = c; const s = sprite(c, glowTex(c, '255,170,60'), .7, on ? .95 : 0); s.position.set(x, y, z); P.add(s); const L = new THREE.PointLight(0xffa040, on ? 7 : 0, 11, 1.4); L.position.set(x, y + .1, z); P.add(L); const f = flameAt(c, P, x, y - .28, z, .26); f.k = on ? 1 : 0; (P.userData.fl || (P.userData.fl = [])).push(f); s.scale.setScalar(.45); return { s, L, f }; }
function wallTorch(c, P, x, z, ry) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; P.add(g); g.add(at(box(.18, .5, .14, M(0x6d4c41)), 0, 2.2, .07)); g.add(at(cyl(.12, .06, .35, M(0x4e342e), 8), 0, 2.55, .2)); return g; }
function fox(c) { const fm = c.MD ? c.MD('fox') : null; if (fm) { const g = new c.THREE.Group(); g.add(fm); const B = n => c.byName(fm, n) || new c.THREE.Group(); return { g, head: B('fox_head'), legs: [0, 1, 2, 3].map(i => B('fox_leg' + i)), tail: B('fox_tail') }; } const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const fur = M(0xe6b878, { r: .9 }), pale = M(0xfff3e0, { r: .9 }), dk = M(0x3e2723); const body = at(sph(.22, fur, 14), 0, .3, 0); body.scale.set(1, .85, 1.5); g.add(body); const head = new THREE.Group(); head.position.set(0, .5, .32); g.add(head); head.add(at(sph(.15, fur, 14), 0, 0, 0)); const snout = at(sph(.07, pale, 10), 0, -.04, .14); snout.scale.set(1, .8, 1.4); head.add(snout); head.add(at(sph(.025, dk, 6), 0, -.02, .23)); const eyeM = M(0x1b1b1b, { e: 0x000000 }); for (const k of [-1, 1]) { head.add(at(sph(.026, eyeM, 8), k * .06, .03, .12)); const ear = new THREE.Mesh(new THREE.ConeGeometry(.08, .3, 8), fur); ear.position.set(k * .09, .2, -.02); ear.rotation.z = -k * .35; head.add(ear); const inr = new THREE.Mesh(new THREE.ConeGeometry(.05, .22, 8), M(0xf8bbd0)); inr.position.set(k * .09, .19, .01); inr.rotation.z = -k * .35; head.add(inr); } const legs = []; for (const [x, z] of [[-.1, .18], [.1, .18], [-.1, -.18], [.1, -.18]]) { const l = new THREE.Group(); l.position.set(x, .22, z); g.add(l); l.add(at(cyl(.035, .03, .22, fur, 6), 0, -.11, 0)); legs.push(l); } const tail = new THREE.Group(); tail.position.set(0, .35, -.3); g.add(tail); const tl = at(sph(.1, fur, 10), 0, 0, -.18); tl.scale.set(.9, .9, 2.2); tail.add(tl); tail.add(at(sph(.07, dk, 8), 0, 0, -.42)); tail.rotation.x = .5; return { g, head, legs, tail }; }
function foxStep(F, tt, run) { F.legs.forEach((l, i) => l.rotation.x = run ? Math.sin(tt * 18 + (i % 2 ? Math.PI : 0) + (i > 1 ? Math.PI / 2 : 0)) * .7 : 0); F.tail.rotation.y = Math.sin(tt * (run ? 10 : 2.5)) * .4; F.head.rotation.y = run ? 0 : Math.sin(tt * .8) * .5; }
function eyesGlow(c) { const { THREE } = c; const g = new THREE.Group(); for (const k of [-1, 1]) { const s = sprite(c, glowTex(c, '255,230,120'), .14, 1); s.position.x = k * .08; g.add(s); } return g; }
function sandFall(c, P, x, z, h) { const T = glowTex(c, '230,200,140'); const arr = []; for (let i = 0; i < 14; i++) { const s = sprite(c, T, .25, .6, false); P.add(s); arr.push({ s, o: rr(), dx: (rr() - .5) * .5 }); } return { arr, x, z, h }; }
function sandStep(F, tt) { F.arr.forEach(o => { const q = (tt * .7 + o.o) % 1; o.s.position.set(F.x + o.dx, F.h * (1 - q), F.z + Math.sin(o.o * 9) * .2); o.s.material.opacity = .55 * Math.min(1, (1 - q) * 3); }); }
function dustMotes(c, P, cx, cz, w, d, hgt, n) { const T = glowTex(c, '255,235,190'); const arr = []; for (let i = 0; i < n; i++) { const s = sprite(c, T, .08, .5, false); P.add(s); arr.push({ s, x: cx + (rr() - .5) * w, z: cz + (rr() - .5) * d, y: .5 + rr() * hgt, o: rr() * 9 }); } return arr; }
function moteStep(arr, tt) { arr.forEach(m => { m.s.position.set(m.x + Math.sin(tt * .3 + m.o) * .3, m.y + Math.sin(tt * .5 + m.o) * .25, m.z + Math.cos(tt * .25 + m.o) * .3); }); }
function lightBeam(c, P, from, to, rad, col, op) { const { THREE } = c; const a = new THREE.Vector3(...from), b = new THREE.Vector3(...to); const len = a.distanceTo(b); const m = new THREE.Mesh(new THREE.CylinderGeometry(rad * .6, rad, len, 16, 1, true), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })); m.position.copy(a.clone().add(b).multiplyScalar(.5)); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), a.clone().sub(b).normalize()); P.add(m); return m; }
function goldPile(c, P, x, z, s) { const { THREE, M, cyl, sph, at } = c; const g = new THREE.Group(); g.position.set(x, 0, z); P.add(g); const mound = at(sph(.9 * s, M(0xe0b23a, { m: .2, r: .45, e: 0x3a2800, ei: .5 }), 16), 0, 0, 0); mound.scale.set(1.3, .5, 1.1); g.add(mound); const cm = M(0xffd54f, { m: .2, r: .45, e: 0x3a2800, ei: .5 }); for (let i = 0; i < 18; i++) { const co = at(cyl(.07, .07, .015, cm, 10), (rr() - .5) * 2.2 * s, .05 + rr() * .35 * s, (rr() - .5) * 1.8 * s); co.rotation.set(rr() * 3, 0, rr() * 3); g.add(co); } const gem = [0xe53935, 0x1e88e5, 0x43a047]; for (let i = 0; i < 4; i++) g.add(at(sph(.08, M(gem[i % 3], { e: gem[i % 3], ei: .3, r: .1 }), 6), (rr() - .5) * 1.4 * s, .35 * s, (rr() - .5) * 1.2 * s)); return g; }
function jar(c, col, h) { const { THREE, M } = c; const pts = []; for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push(new THREE.Vector2(.12 + Math.sin(t * Math.PI) * .26 + (t > .9 ? .05 : 0), t * h)); } const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 16), M(col, { r: .85 })); return m; }
/* 블렌더 모델 (파일이 없으면 예전 도형) */
function camel(c) { const m = c.MD && c.MD('camelStand'); if (!m) return camelOld(c); const g = new c.THREE.Group(); g.add(m); return g; }
function camelOld(c) { const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const f = M(0xc49a5a, { r: .9 }); const b = at(sph(.6, f, 14), 0, 1.6, 0); b.scale.set(.8, .7, 1.5); g.add(b); g.add(at(sph(.35, f, 12), 0, 2.1, -.1)); for (const [x, z] of [[-.25, .6], [.25, .6], [-.25, -.6], [.25, -.6]]) g.add(at(cyl(.07, .06, 1.3, f, 6), x, .65, z)); const nk = at(cyl(.12, .15, .9, f, 8), 0, 2.0, .95); nk.rotation.x = .6; g.add(nk); const hd = at(sph(.2, f, 10), 0, 2.4, 1.25); hd.scale.set(.8, .8, 1.4); g.add(hd); g.add(at(box(.9, .12, .9, M(0xc62828, { r: .8 })), 0, 2.15, .05)); return g; }
function pyramidMesh(c, s, col) { const { THREE, M } = c; const m = new THREE.Mesh(new THREE.ConeGeometry(s, s * .95, 4), M(col, { r: .95 })); m.rotation.y = Math.PI / 4; m.position.y = s * .475; return m; }

/* ===================== 방 1: 입구 회랑 ===================== */
const room1 = {
  id: 'hall', name: '입구 회랑',
  bounds: { type: 'rect', hw: 9.6, hd: 5.6 },
  start: { x: 0, z: 4.4, yaw: 0 }, backStart: { x: 0, z: -4.2, yaw: Math.PI },
  bg: 0x120c06, exposure: 1.2, models: ['fox', 'flame', 'chest', 'catstatue', 'camelStand'], decoys: ['statue', 'entry', 'scratch'],
  sparkY: { papyrus: 1.6, chest: 1.2, torch: 2.6, door: 3.0, statue: 1.6, entry: 2.4, scratch: 1.8 },
  intro: '🏺 <b>입구 회랑</b><br>쿠르릉! 모래 폭풍에 입구가 무너져 막혔어요. 앞서 간 <b>한 박사님</b>은 어디에? 어둠 저편에서 <b>두 눈</b>이 번쩍…!',
  hints: ['<b>파피루스 화분</b>과 <b>금화 상자</b>부터 풀어요. 상자에서 나온 물건으로 동쪽 벽의 <b>꺼진 횃불</b>을 밝혀요.', '성냥을 소지품에서 골라 횃불에 써요. 횃불이 켜지면 벽에 숨은 글씨(문 비밀번호 식)가 나타나요.', '뿌리 = 물 흡수, 줄기 = 물이 이동하는 통로, 잎 = 광합성. 35개를 3 : 4 → 15개·20개. 불을 돕는 기체 = 산소, 석회수 = 이산화 탄소. 문: 3/4 ÷ 1/8 = <b>6</b>.'],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj, MD, byName, faceTo } = c; const P = c.scene; setSeed(7101);
    const r = { P, camR: c.camera }; const S = new THREE.Group(); const H = 6.5;
    P.add(new THREE.HemisphereLight(0xffe0a0, 0x2a1a08, .5)); P.add(new THREE.AmbientLight(0x5a4020, .35));
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(20, 12), M(0xffffff, { r: .95, map: sandTex(c, '#c9a463', '#b08c4f', [5, 3]) })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const gM = M(0xffffff, { r: .95, map: glyphTex(c, [5, 1.5]) }), sM = M(0xffffff, { r: .95, map: sandTex(c, '#d4b06d', '#b8924c', [5, 2]) });
    S.add(plane(c, 20, H, gM, 0, H / 2, -6, 0)); S.add(plane(c, 12, H, gM, -10, H / 2, 0, Math.PI / 2)); S.add(plane(c, 12, H, gM, 10, H / 2, 0, -Math.PI / 2)); S.add(plane(c, 20, H, sM, 0, H / 2, 6, Math.PI));
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(20, 12), M(0x3b2a12, { r: 1 })); ce.rotation.x = Math.PI / 2; ce.position.y = H; S.add(ce); for (let x = -8; x <= 8; x += 4) S.add(at(box(.6, .5, 12, M(0xb8924c, { r: .9 })), x, H - .25, 0));
    for (const x of [-6, -2, 2, 6]) for (const z of [-2.6, 2.4]) pillar(c, S, x, z, H);
    /* 무너진 입구(남쪽): 바위 더미 + 틈으로 드는 햇빛·모래 */
    const ent = new THREE.Group(); ent.position.set(0, 0, 5.6); P.add(ent); for (let i = 0; i < 9; i++) { const rk = at(new THREE.Mesh(new THREE.DodecahedronGeometry(.5 + rr() * .5, 0), M(0xa88a5a, { r: 1 })), -2 + rr() * 4, .4 + Math.floor(i / 3) * .7, rr() * .4); rk.rotation.set(rr() * 3, rr() * 3, 0); ent.add(rk); } const sp = new THREE.Mesh(new THREE.SphereGeometry(1.8, 14, 8), M(0xd9b878, { r: 1 })); sp.scale.set(1.6, .45, .8); sp.position.set(0, 0, -.4); ent.add(sp); for (let x = -2.4; x <= 2.4; x += .8) col(x, 5.4, .6);
    obj('entry', ent, [0, 4.0], '무너진 입구', 2.4); r.beam = lightBeam(c, P, [.6, 5.6, 5.9], [-.2, 0, 3.4], .5, 0xfff1c0, .14); r.sand = sandFall(c, P, .4, 5.4, 5.2); r.motes = dustMotes(c, P, 0, 3.5, 3, 3, 4, 26);
    /* 파피루스 화분(서쪽) */
    const pot = new THREE.Group(); pot.position.set(-8.6, 0, 3.2); P.add(pot); pot.add(at(cyl(.45, .35, .7, M(0x8d5a3a, { r: .9 }), 16), 0, .35, 0)); r.pap = []; for (let i = 0; i < 7; i++) { const st = new THREE.Group(); st.rotation.set((rr() - .5) * .5, rr() * 6, (rr() - .5) * .5); st.position.y = .65; pot.add(st); st.add(at(cyl(.02, .025, 1.4, M(0x6a8f3a), 5), 0, .7, 0)); const tuft = new THREE.Mesh(new THREE.SphereGeometry(.22, 8, 6), M(0x9ccc65, { r: .9 })); tuft.scale.set(1, .35, 1); tuft.position.y = 1.45; st.add(tuft); r.pap.push(st); } col(-8.6, 3.2, .6); obj('papyrus', pot, [-7.2, 3.2], '파피루스 화분', 2.0);
    /* 금화 상자(동쪽) */
    let ch = MD('chest'); r.lid = null; if (ch) r.lid = byName(ch, 'chest_lid'); else { ch = new THREE.Group(); ch.add(at(box(1.0, .5, .6, M(0x6b3d22)), 0, .25, 0)); } ch.scale.setScalar(1.3); faceTo(ch, 8.6, 3.2, 0, 3.2); P.add(ch); r.lidX = r.lid ? r.lid.rotation.x : 0; col(8.6, 3.2, .8); obj('chest', ch, [7.2, 3.2], '금화 상자', 2.0); goldPile(c, S, 8.8, 4.8, .5);
    /* 꺼진 횃불(동쪽 벽) + 숨은 글씨 */
    const tg = wallTorch(c, P, 9.95, -.2, -Math.PI / 2); obj('torch', tg, [8.4, -.2], '꺼진 횃불', 2.2); r.tf = torchFx(c, P, 9.75, 2.85, -.2, false);
    r.secret = screen(c, 2.6, 1.0, 360, 140, (g, w, h) => { g.fillStyle = 'rgba(0,0,0,0)'; g.clearRect(0, 0, w, h); TXT(g, '돌문 비밀번호', w / 2, 32, 30, '#7a1e10'); TXT(g, '3/4 ÷ 1/8', w / 2, 96, 56, '#7a1e10'); }); r.secret.material.transparent = true; r.secret.position.set(9.97, 2.2, -2.4); r.secret.rotation.y = -Math.PI / 2; r.secret.visible = false; P.add(r.secret);
    for (const [x, z, ry] of [[-9.95, -.2, Math.PI / 2], [-9.95, -4, Math.PI / 2]]) { wallTorch(c, S, x, z, ry); torchFx(c, P, x + .2, 2.85, z, true); }
    /* 고양이 석상·긁힌 자국 */
    let st = MD('catstatue'); if (!st) { st = new THREE.Group(); st.add(at(cyl(.3, .3, .5, M(0xd8b77a)), 0, .25, 0)); st.add(at(sph(.2, M(0x1c1a18)), 0, .8, 0)); } st.scale.setScalar(1.6); faceTo(st, -8.6, -4.6, 0, 0); P.add(st); col(-8.6, -4.6, .6); obj('statue', st, [-7.2, -4.0], '고양이 석상', 2.0);
    const scr = screen(c, 1.2, .8, 200, 140, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(70,40,15,.85)'; g.lineWidth = 6; g.lineCap = 'round'; for (let s = 0; s < 3; s++) { g.beginPath(); g.moveTo(40 + s * 40, 20); g.lineTo(70 + s * 40, 120); g.stroke(); } }); scr.material.transparent = true; scr.position.set(-4, 1.0, -5.97); P.add(scr); const scH = new THREE.Group(); scH.position.set(-4, 0, -5.8); P.add(scH); put(scH, hitBox(c, 1.4, 1.2, .3)).position.y = 1; obj('scratch', scH, [-4, -4.4], '벽의 긁힌 자국', 1.8);
    /* 번쩍이는 두 눈(북동쪽 구석) */
    r.eyes = eyesGlow(c); r.eyes.position.set(8.6, .55, -5.2); P.add(r.eyes); r.fx = fox(c); r.fx.g.visible = false; P.add(r.fx.g);
    /* 돌문(북쪽) */
    r.dg = new THREE.Group(); r.dg.position.set(0, 0, -5.95); P.add(r.dg); r.dg.add(at(box(3.6, .5, .6, M(0xb8924c)), 0, 3.85, 0)); for (const k of [-1, 1]) r.dg.add(at(box(.5, 3.6, .6, M(0xb8924c)), k * 1.55, 1.8, 0)); r.slab = new THREE.Group(); r.dg.add(r.slab); r.slab.add(at(box(2.6, 3.6, .3, M(0x9c7a44, { r: .9 })), 0, 1.8, .1)); const sl = label(c, 2.2, .7, '𓂀 ? 𓂀', '#5a3d1a', '#f2c14e', 52); sl.position.set(0, 2.4, .27); r.slab.add(sl);
    obj('door', r.dg, [0, -4.4], '돌문', 2.4);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    entry(a) { a.done('entry'); a.toast('바위와 모래로 꽉 막혔어요. 틈으로 햇빛만 조금 들어와요. 다른 출구를 찾아야 해요!', 2400); },
    statue(a) { a.toast('검은 고양이 석상이에요. 눈이 반짝… 아니, 석상 눈은 아니었어요. 아까 그 눈은 어디서?', 2200); },
    scratch(a) { a.done('scratch'); a.look('🐾 벽의 긁힌 자국', '<div class="paper">벽에 세 줄로 깊게 긁힌 자국이 있어요. 바닥에는 <b>작고 동그란 발자국</b>이 점점이…<br>“파라오의 저주”일까요? 아니면 누군가 여기 <b>살고</b> 있는 걸까요?</div>', 'scratch'); },
    papyrus(a, sel) {
      if (a.flag('papyrus')) { a.toast('파피루스가 무성하게 자라 있어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'match', title: '🌿 파피루스 화분', intro: '<div class="paper">“식물의 각 부분이 하는 일을 짝지어라.”</div>', left: ['🌱 뿌리', '🎋 줄기', '🍃 잎'], right: ['빛을 받아 양분을 만든다(광합성)', '땅속의 물을 흡수한다', '물이 이동하는 통로가 된다'], answer: [1, 2, 0],
        ok: '화분 흙 속에서 둘둘 말린 지도 조각이 나왔어요!', onSolve: () => { a.setFlag('papyrus'); a.done('papyrus'); a.give('mapA', '보물방 지도의 왼쪽 조각이에요.'); } });
    },
    chest(a, sel) {
      if (a.flag('chest')) { a.toast('금화 상자는 비어 있어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'quiz', title: '💰 금화 상자', intro: '<div class="paper">“금화 <b>35개</b>를 탐험대장과 대원이 <b>3 : 4</b>로 나누어 가져라.”</div>', qs: [['탐험대장은 금화를 몇 개 가질까요?', ['12개', '15개', '20개'], 1], ['대원은 금화를 몇 개 가질까요?', ['20개', '23개', '28개'], 0]],
        ok: '뚜껑이 열리고 금화 사이에서 성냥이 나왔어요!', onSolve: () => { a.setFlag('chest'); a.done('chest'); a.give('matches', '불을 붙일 수 있어요.'); } });
    },
    torch(a, sel) {
      if (a.flag('torch')) { a.look('🔥 횃불 옆 벽', '<div class="paper" style="text-align:center;font-size:26px">돌문 비밀번호 = 3/4 ÷ 1/8</div>', 'secret'); return; }
      if (sel !== 'matches') { if (sel) { a.wrongItem(); return; } a.toast('벽의 횃불이 꺼져 있어요. 누가 넘어뜨린 듯 받침이 비뚤어졌어요. 불을 붙일 게 있으면…', 2400); return; }
      a.lock({ type: 'quiz', title: '🔥 횃불 붙이기', intro: '<p>성냥을 그었는데 불꽃이 자꾸 약해져요. 횃불 받침에 기체 퀴즈가 새겨져 있어요.</p>', qs: [['다른 물질이 <b>잘 타도록 도와주는</b> 기체는?', ['산소', '이산화 탄소', '질소'], 0], ['석회수를 뿌옇게 만들고 불을 끄는 데 쓰이는 기체는?', ['산소', '이산화 탄소', '수소'], 1]],
        ok: '화르륵! 횃불이 켜지자 벽에 숨은 글씨가 나타났어요!', onSolve: () => { a.setFlag('torch'); a.done('torch'); a.take('matches'); const r = a.refsOf(0); if (r) r.tT = 0; setTimeout(() => a.give('scarab3', '풍뎅이 배에 숫자 <b>5</b>가 있어요.'), 1200); setTimeout(() => a.look('🔥 횃불 옆 벽', '<div class="paper" style="text-align:center;font-size:26px">돌문 비밀번호 = 3/4 ÷ 1/8</div><p class="small">불빛에 놀란 작은 그림자가 기둥 사이로 쏜살같이 달아났어요! 노란 털, 커다란 귀…?</p>', 'secret'), 2400); } });
    },
    door(a, sel) {
      if (a.flag('door1')) { a.toast('보물방으로 가요.', 900); setTimeout(() => a.goRoom(1), 400); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '🚪 돌문', intro: '<p>돌문에 숫자를 새겨 넣는 자리가 있어요.</p>', placeholder: '숫자', max: 3, answer: '6', wrong: v => (['3/32', '0.09'].includes(String(v).trim()) ? '나누는 분수를 뒤집어 곱해요!' : null),
        ok: '쿠구궁— 돌문이 내려가요. 보물방으로!', onSolve: () => { a.setFlag('door1'); a.done('door'); setTimeout(() => a.goRoom(1), 1600); } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0); if (!r || !r.P) return; (r.P.userData.fl || []).forEach(f => flameStep(f, tt, r.camR, f.k));
    sandStep(r.sand, tt); moteStep(r.motes, tt); r.beam.material.opacity = .12 + Math.sin(tt * .7) * .03; r.pap.forEach((p, i) => p.rotation.z = Math.sin(tt * 1.2 + i) * .06);
    const on = a.flag('torch'); r.tf.f.k = on ? 1 : 0; r.tf.s.material.opacity = on ? .6 : 0; r.tf.s.scale.setScalar(.6 * (1 + Math.sin(tt * 11) * .12)); r.tf.L.intensity = on ? 7 + Math.sin(tt * 13) * 1.5 : 0; r.secret.visible = on;
    if (a.flag('chest') && r.lid) r.lid.rotation.x = Math.max(r.lidX - 1.2, r.lid.rotation.x - dt * 2);
    if (!on) { r.eyes.visible = Math.sin(tt * .9) > -.2 && (tt % 4) > .25; }
    else { r.eyes.visible = false; if (r.tT === undefined) r.tT = 9; r.tT += dt; const q = sm(r.tT, .4, 2.6); r.fx.g.visible = r.tT < 2.8; r.fx.g.position.set(8.6 - q * 17, 0, -5.0 + Math.sin(q * 6) * .6); r.fx.g.rotation.y = -Math.PI / 2; foxStep(r.fx, tt, true); }
    if (a.flag('door1')) { if (r.dT === undefined) r.dT = 0; r.dT += dt; r.slab.position.y = -3.7 * sm(r.dT, 0, 1.4); }
  },
};

/* ===================== 방 2: 보물방 ===================== */
const room2 = {
  id: 'treasure', name: '보물방',
  bounds: { type: 'rect', hw: 9.6, hd: 7.6 },
  start: { x: 0, z: 6.2, yaw: 0 }, backStart: { x: 0, z: 6.2, yaw: 0 },
  bg: 0x140e06, exposure: 1.2, models: ['fox', 'flame', 'goldchest', 'catstatue', 'camelStand'], decoys: ['jars', 'shaft', 'mural'],
  sparkY: { statue: 2.4, gold: 1.4, jars: 1.4, shaft: 3.4, door: 3.0, back: 2.8, mural: 2.6 },
  intro: '💎 <b>보물방</b><br>와! 금화와 보석이 산더미예요! 그런데 어디선가 <b>“우우우—”</b> 낮은 소리가 들려요. 지도를 완성해야 파라오의 방으로 갈 수 있대요.',
  hints: ['<b>고양이 석상의 원기둥 받침</b>과 <b>보물 상자</b>의 원그래프를 풀어요. “우우우” 소리가 나는 곳과 항아리도 살펴봐요.', '원기둥 옆면을 펼치면 직사각형이고, 가로는 밑면 원의 둘레(원주)와 같아요. 지도 두 조각을 소지품에서 차례로 눌러 합쳐요.', '원주 = 지름 × 3.14 = 10 × 3.14 = <b>31.4</b>. 보석 = 100 − 40 − 25 − 15 = <b>20</b>%. 문: ➡ ⬆ ⬆ ⬅.'],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj, MD, byName, faceTo } = c; const P = c.scene; setSeed(7201);
    const r = { P, camR: c.camera }; const S = new THREE.Group(); const H = 6.5;
    P.add(new THREE.HemisphereLight(0xffe0a0, 0x2a1a08, .55)); P.add(new THREE.AmbientLight(0x5a4020, .35));
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(20, 16), M(0xffffff, { r: .95, map: sandTex(c, '#c9a463', '#b08c4f', [5, 4]) })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const gM = M(0xffffff, { r: .95, map: glyphTex(c, [5, 1.5]) }), gM2 = M(0xffffff, { r: .95, map: glyphTex(c, [4, 1.5]) });
    S.add(plane(c, 20, H, gM, 0, H / 2, -8, 0)); S.add(plane(c, 20, H, gM, 0, H / 2, 8, Math.PI)); S.add(plane(c, 16, H, gM2, -10, H / 2, 0, Math.PI / 2)); S.add(plane(c, 16, H, gM2, 10, H / 2, 0, -Math.PI / 2));
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(20, 16), M(0x3b2a12, { r: 1 })); ce.rotation.x = Math.PI / 2; ce.position.y = H; S.add(ce);
    for (const [x, z] of [[-7, -5], [7, -5], [-7, 3.5], [7, 3.5]]) pillar(c, S, x, z, H);
    for (const [x, z, ry] of [[-9.95, -2, Math.PI / 2], [9.95, -2, -Math.PI / 2], [-9.95, 4, Math.PI / 2], [9.95, 4, -Math.PI / 2]]) { wallTorch(c, S, x, z, ry); torchFx(c, P, x + Math.sign(-x) * .2, 2.85, z, true); }
    for (const [x, z, s] of [[-4.5, 5.4, .8], [4.2, -6.2, .7], [-3.6, -5.8, .55], [5.2, 5.6, .6]]) { goldPile(c, S, x, z, s); col(x, z, 1.1 * s + .3); }
    /* 원기둥 받침 고양이 석상(가운데) */
    const sg = new THREE.Group(); sg.position.set(-1.6, 0, -1.2); P.add(sg); sg.add(at(cyl(.8, .8, 1.0, M(0xd8b77a, { r: .9 }), 32), 0, .5, 0)); sg.add(at(cyl(.82, .82, .08, M(0xb23a2a), 32), 0, .96, 0)); r.base = sg; let st = MD('catstatue'); if (!st) { st = new THREE.Group(); st.add(at(sph(.3, M(0x1c1a18)), 0, .5, 0)); } st.scale.setScalar(2.2); st.position.y = 1.0; sg.add(st); col(-1.6, -1.2, 1.0); obj('statue', sg, [-1.6, .6], '원기둥 받침 석상', 2.2);
    /* 보물 상자(동쪽) */
    let gc = MD('goldchest'); r.gcLid = null; if (gc) r.gcLid = byName(gc, 'gc_lid'); else { gc = new THREE.Group(); gc.add(at(box(1.0, .5, .62, M(0x7b2d26)), 0, .25, 0)); } gc.scale.setScalar(1.4); faceTo(gc, 8.6, .4, 0, .4); P.add(gc); r.gcY = r.gcLid ? r.gcLid.rotation.x : 0; col(8.6, .4, .9); obj('gold', gc, [7.0, .4], '보물 상자', 2.0);
    /* 항아리들(서쪽) — 사막여우가 숨어 있어요 */
    const jg = new THREE.Group(); jg.position.set(-8.4, 0, .4); P.add(jg); r.jars = []; [[0, 0, 1.2, 0xb5653a], [.7, .6, .9, 0xc98a4a], [-.6, .7, 1.0, 0x9c5a32], [.4, -.8, .8, 0xd0a060], [-.5, -.7, 1.1, 0xa86a3a]].forEach(([x, z, h, cc]) => { const j = jar(c, cc, h); j.position.set(x, 0, z); jg.add(j); r.jars.push(j); }); col(-8.4, .4, 1.3); obj('jars', jg, [-6.6, .4], '커다란 항아리들', 2.2);
    r.eyes = eyesGlow(c); r.eyes.position.set(-7.8, .95, .9); P.add(r.eyes); r.fx = fox(c); r.fx.g.visible = false; P.add(r.fx.g);
    /* 바람 구멍(북쪽 벽 위) */
    const sh = new THREE.Group(); sh.position.set(-5, 4.2, -7.95); P.add(sh); sh.add(at(box(1.0, 1.0, .1, M(0x1a1208)), 0, 0, 0)); sh.add(at(box(1.3, .15, .2, M(0xb8924c)), 0, .58, .05)); r.wind = []; const wT = glowTex(c, '230,210,170'); for (let i = 0; i < 12; i++) { const s = sprite(c, wT, .2, 0, false); P.add(s); r.wind.push({ s, o: rr() }); } const shH = new THREE.Group(); shH.position.set(-5, 0, -7.7); P.add(shH); shH.add(hitBox(c, 1.6, 6, .4)); obj('shaft', shH, [-5, -6.2], '벽 위의 바람 구멍', 2.6);
    /* 벽화(북쪽) */
    const mu = screen(c, 4.0, 2.0, 480, 240, (g, w, h) => { g.fillStyle = '#d8b77a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#5a3d1a'; g.lineWidth = 4; g.strokeRect(6, 6, w - 12, h - 12); g.fillStyle = '#3a6a2a'; for (let i = 0; i < 9; i++) { g.fillRect(40 + i * 18, 120, 6, 70); g.beginPath(); g.ellipse(43 + i * 18, 116, 9, 14, 0, 0, 7); g.fill(); } g.fillStyle = '#1e4a8a'; g.fillRect(30, 196, 200, 14); g.fillStyle = '#f2c14e'; for (const [x, y] of [[300, 50], [340, 70], [380, 40], [420, 80], [360, 110]]) { g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); } g.strokeStyle = '#f2c14e'; g.lineWidth = 2; g.beginPath(); g.moveTo(300, 50); g.lineTo(340, 70); g.lineTo(380, 40); g.moveTo(340, 70); g.lineTo(360, 110); g.lineTo(420, 80); g.stroke(); TXT(g, '나일 강 · 씨앗 · 별', w / 2, 30, 22, '#5a3d1a'); }); mu.position.set(4.6, 3.0, -7.95); P.add(mu); const muH = new THREE.Group(); muH.position.set(4.6, 0, -7.8); P.add(muH); put(muH, hitBox(c, 4, 4, .3)).position.y = 2.5; obj('mural', muH, [4.6, -6.2], '벽화', 2.6);
    /* 화살표 돌문(북쪽 가운데) */
    r.dg = new THREE.Group(); r.dg.position.set(0, 0, -7.95); P.add(r.dg); r.dg.add(at(box(3.6, .5, .6, M(0xb8924c)), 0, 3.85, 0)); for (const k of [-1, 1]) r.dg.add(at(box(.5, 3.6, .6, M(0xb8924c)), k * 1.55, 1.8, 0)); r.slab = new THREE.Group(); r.dg.add(r.slab); r.slab.add(at(box(2.6, 3.6, .3, M(0x9c7a44, { r: .9 })), 0, 1.8, .1)); const ar = label(c, 2.2, .6, '⬜ ⬜ ⬜ ⬜', '#5a3d1a', '#f2c14e', 44); ar.position.set(0, 2.2, .27); r.slab.add(ar);
    obj('door', r.dg, [0, -6.4], '화살표 돌문', 2.4);
    const bk = new THREE.Group(); bk.position.set(0, 0, 7.95); bk.rotation.y = Math.PI; P.add(bk); bk.add(at(box(2.6, 3.6, .2, M(0x2a1c0a)), 0, 1.8, 0)); const bkl = label(c, 1.8, .34, '입구 회랑', '#5a3d1a', '#f2c14e', 28); bkl.position.set(0, 3.9, .12); bk.add(bkl); obj('back', bk, [0, 6.6], '입구 회랑으로 가는 문', 2.0);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    back(a) { a.toast('입구 회랑으로 가요.', 900); setTimeout(() => a.goRoom(0), 400); },
    mural(a) { a.done('mural'); a.look('🖼️ 벽화', '<div class="paper">강가에서 씨앗을 뿌리는 사람들, 그리고 하늘의 별 무리가 그려져 있어요.<br>옆에 작은 글씨: <i>“파라오가 가장 아낀 보물은 <b>황금보다 귀한 것</b>.”</i></div>', 'mural'); },
    shaft(a) { a.done('shaft'); const r = a.refsOf(1); if (r) r.wT = 0; a.look('🌬️ 바람 구멍', '<div class="paper">벽 높은 곳의 네모난 구멍에서 모래 먼지가 솔솔 날려요. 귀를 대니 <b>“우우우—”</b>!<br>저주의 목소리가 아니라 <b>바람</b>이었어요. 피라미드에는 바깥 공기가 드나드는 <b>환기 통로</b>가 있대요. 이 통로는 위쪽, 바깥으로 이어져 있을 거예요.</div>', 'wind'); },
    jars(a) {
      if (a.flag('fox')) { a.toast('사막여우 ‘모래’가 항아리 사이에서 꼬리를 살랑살랑 흔들어요.', 1800); return; }
      a.setFlag('fox'); a.done('jars'); const r = a.refsOf(1); if (r) r.fT = 0;
      setTimeout(() => a.look('🦊 두 눈의 정체!', '<div class="paper" style="line-height:1.8">항아리를 기울이자 노란 털에 귀가 아주 커다란 동물이 폴짝 튀어나왔어요. <b>사막여우</b>예요!<br>목에 걸린 가죽 끈에 <b>‘모래’</b>라고 적혀 있어요. 한 박사님이 돌보는 여우래요!<br>횃불을 넘어뜨리고 벽을 긁은 건 <b>파라오의 저주가 아니라 이 장난꾸러기</b>였어요. 모래는 어둠 속에서도 길을 잘 찾는 듯 북쪽 돌문 쪽으로 쪼르르 달려가요.</div>', 'fox'), 900);
    },
    statue(a, sel) {
      if (a.flag('statue')) { a.toast('석상 받침이 빙글 돌아가 있어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '🐈‍⬛ 원기둥 받침', intro: '<div class="paper">석상의 받침은 <b>밑면의 지름이 10 cm</b>인 원기둥 모형을 크게 만든 것이래요.<br>“받침의 옆면을 펼친 직사각형의 <b>가로 길이</b>(cm)를 새겨라.” (원주율 3.14)</div>', placeholder: 'cm', max: 6, answer: ['31.4'], wrong: v => (String(v).trim() === '15.7' ? '반지름이 아니라 지름에 3.14를 곱해요!' : String(v).trim() === '314' ? '그건 다른 값이에요. 원의 둘레를 구해요!' : null),
        ok: '받침이 빙글 돌더니 지도 조각이 튀어나왔어요!', onSolve: () => { a.setFlag('statue'); a.done('statue'); a.give('mapB', '보물방 지도의 오른쪽 조각이에요.'); } });
    },
    gold(a, sel) {
      if (a.flag('gold')) { a.toast('보물 상자가 활짝 열려 있어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '💎 보물 상자', intro: `<div class="paper">상자 뚜껑의 원그래프는 이 방 보물의 비율이에요. <b>보석</b>은 전체의 몇 %일까요?</div>${pieSvg()}`, placeholder: '%', max: 3, answer: '20', wrong: v => (String(v).trim() === '80' ? '나머지를 모두 더한 값이에요. 100에서 빼 봐요!' : null),
        ok: '상자가 열렸어요! 초록 풍뎅이가 반짝여요.', onSolve: () => { a.setFlag('gold'); a.done('gold'); a.give('scarab1', '풍뎅이 배에 숫자 <b>2</b>가 있어요.'); } });
    },
    door(a, sel) {
      if (a.flag('door2')) { a.toast('파라오의 방으로 가요.', 900); setTimeout(() => a.goRoom(2), 400); return; } if (sel && sel !== 'map') { a.wrongItem(); return; }
      a.lock({ type: 'dir', title: '🚪 화살표 돌문', intro: `<p>문에 화살표 돌 네 개를 끼우는 자리가 있어요.</p>${a.has('map') ? '<div class="paper" style="text-align:center;font-size:28px">지도의 길: ➡ ⬆ ⬆ ⬅</div>' : '<p class="small">완성된 지도에 길이 그려져 있대요. 지도 조각 두 개를 소지품에서 차례로 눌러 합쳐요.</p>'}`, answer: ['right', 'up', 'up', 'left'],
        ok: '쿠구궁— 돌문이 내려가요. 파라오의 방으로!', onSolve: () => { a.setFlag('door2'); a.done('door'); setTimeout(() => a.goRoom(2), 1600); } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); if (!r || !r.P) return; (r.P.userData.fl || []).forEach(f => flameStep(f, tt, r.camR, f.k));
    if (a.flag('gold') && r.gcLid) r.gcLid.rotation.x = Math.max(r.gcY - 1.3, r.gcLid.rotation.x - dt * 2);
    if (a.flag('statue')) r.base.rotation.y = Math.min(Math.PI, r.base.rotation.y + dt * 2);
    r.wind.forEach(o => { const q = (tt * .35 + o.o) % 1; o.s.position.set(-5 + Math.sin(o.o * 20) * .4, 4.2 - q * 2.5, -7.8 + q * 3.5); o.s.material.opacity = .45 * (1 - q); o.s.scale.setScalar(.2 + q * .6); });
    const F = r.fx; if (!a.flag('fox')) { r.eyes.visible = (tt % 3.2) > .2; r.jars[1].rotation.z = Math.sin(tt * 7) * .03 * (Math.sin(tt * .7) > .6 ? 1 : 0); }
    else { r.eyes.visible = false; if (r.fT === undefined) r.fT = 9; r.fT += dt; const t = r.fT; F.g.visible = true; r.jars[1].rotation.z = Math.max(-.5, -t * 1.2) * (t < 1.5 ? 1 : 0) + (t >= 1.5 ? -.0 : 0);
      if (t < 1.0) { const q = sm(t, 0, 1); F.g.position.set(-7.8 + q * 1.2, Math.sin(q * Math.PI) * .6, .9 + q * .3); F.g.rotation.y = Math.PI / 2; foxStep(F, tt, false); }
      else if (t < 4.5) { const q = sm(t, 2.6, 4.5); F.g.position.set(-6.6 + q * 5.6, 0, 1.2 - q * 6.8); F.g.rotation.y = q > 0 && q < 1 ? Math.atan2(5.6, -6.8) : Math.PI / 2; foxStep(F, tt, q > 0 && q < 1); }
      else { F.g.position.set(-1.0 + Math.sin(tt * .5) * .3, 0, -5.6); F.g.rotation.y = Math.PI + Math.sin(tt * .5) * .4; foxStep(F, tt, false); } }
    if (a.flag('door2')) { if (r.dT === undefined) r.dT = 0; r.dT += dt; r.slab.position.y = -3.7 * sm(r.dT, 0, 1.4); }
  },
};

/* ===================== 방 3: 파라오의 방 ===================== */
const room3 = {
  id: 'pharaoh', far: 600, name: '파라오의 방',
  bounds: { type: 'rect', hw: 9.6, hd: 9.6 },
  start: { x: 0, z: 8.2, yaw: 0 },
  bg: 0x0e0a06, exposure: 1.2, models: ['fox', 'flame', 'camelStand'], decoys: ['rocks', 'anubis', 'boat'],
  sparkY: { coffin: 2.4, rope: 2.4, rocks: 1.6, anubis: 3.2, boat: 1.6, back: 2.8 },
  intro: '👑 <b>파라오의 방</b><br>천장 가득 금빛 별이 그려진 거대한 방! 계단 위에 <b>황금 관</b>이 놓여 있어요. 풍뎅이 세 마리를 끼우면 탈출 통로가 열린대요.',
  hints: ['동쪽 <b>밧줄 기둥</b>에서 마지막 풍뎅이를 찾아요. 풍뎅이 세 마리를 모으면 <b>황금 관</b>으로!', '밧줄 문제는 소수의 나눗셈이에요. 황금 관에는 그림 순서대로 풍뎅이 배의 숫자를 넣어요. 소지품을 눌러 숫자를 확인해요.', '7.2 ÷ 0.9 = <b>8</b>. 관: 💛 5 · 💚 2 · 💙 7 → <b>527</b>.'],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(7301);
    const r = { P, camR: c.camera }; const S = new THREE.Group(); const H = 9;
    P.add(new THREE.HemisphereLight(0xffe0a0, 0x2a1a08, .5)); P.add(new THREE.AmbientLight(0x5a4020, .35));
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), M(0xffffff, { r: .95, map: sandTex(c, '#b8924c', '#9c7a3a', [5, 5]) })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const gM = M(0xffffff, { r: .95, map: glyphTex(c, [5, 2]) });
    S.add(plane(c, 20, H, gM, 0, H / 2, 10, Math.PI)); S.add(plane(c, 20, H, gM, -10, H / 2, 0, Math.PI / 2)); S.add(plane(c, 20, H, gM, 10, H / 2, 0, -Math.PI / 2)); S.add(plane(c, 7, H, gM, -6.5, H / 2, -10, 0)); S.add(plane(c, 7, H, gM, 6.5, H / 2, -10, 0)); S.add(plane(c, 6, H - 4.5, gM, 0, 4.5 + (H - 4.5) / 2, -10, 0));
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), M(0xffffff, { r: 1, map: starCeil(c, [4, 4]), e: 0x0a1430, ei: .4 })); ce.rotation.x = Math.PI / 2; ce.position.y = H; S.add(ce);
    for (const [x, z] of [[-6, -6], [6, -6], [-6, 2], [6, 2]]) pillar(c, S, x, z, H);
    for (const [x, z, ry] of [[-9.95, -3, Math.PI / 2], [9.95, -3, -Math.PI / 2], [-9.95, 5, Math.PI / 2], [9.95, 5, -Math.PI / 2]]) { wallTorch(c, S, x, z, ry); torchFx(c, P, x + Math.sign(-x) * .2, 2.85, z, true); }
    /* 계단과 황금 관 */
    for (let i = 0; i < 3; i++) S.add(at(box(7 - i * 1.4, .3, 5.2 - i * 1.0, M(0xc9a463, { r: .9 })), 0, .15 + i * .3, -3.6));
    const cf = new THREE.Group(); cf.position.set(0, .9, -3.6); P.add(cf); { const gold = M(0xe0b03a, { m: .2, r: .45, e: 0x3a2800, ei: .5 }), gold2 = M(0xffd54f, { m: .2, r: .45, e: 0x3a2800, ei: .5 }), blue = M(0x1e4f9c, { r: .5 }), dark = M(0x2a1c0a, { r: .9 }); cf.add(at(box(1.6, .2, 3.4, dark), 0, .1, 0)); cf.add(at(box(1.3, .9, 3.0, gold), 0, .65, 0)); for (let i = 0; i < 5; i++) cf.add(at(box(1.32, .06, .04, blue), 0, .65, -1.2 + i * .6)); cf.add(at(box(.3, .3, .02, M(0x43a047, { e: 0x2e7d32, ei: .3 })), 0, .65, 1.51)); r.lid = new THREE.Group(); r.lid.position.y = 1.1; cf.add(r.lid); r.lid.add(at(box(1.34, .22, 3.04, gold2), 0, 0, 0)); const body = at(sph(.55, gold2, 16), 0, .18, -.2); body.scale.set(1.05, .35, 2.4); r.lid.add(body); const head = new THREE.Group(); head.position.set(0, .3, 1.05); r.lid.add(head); const nemes = at(sph(.42, blue, 16), 0, .02, 0); nemes.scale.set(1.25, .6, 1.0); head.add(nemes); for (let i = 0; i < 4; i++) head.add(at(box(.9, .03, .04, gold2), 0, .2 - i * .03, -.25 + i * .15)); const face = at(sph(.26, gold2, 14), 0, .15, .2); face.scale.set(1, .7, .9); head.add(face); for (const k of [-1, 1]) head.add(at(box(.08, .03, .02, M(0x111111)), k * .09, .25, .43)); head.add(at(box(.07, .03, .25, blue), 0, .14, .38)); const beard = at(cyl(.04, .05, .25, blue, 8), 0, .12, .5); beard.rotation.x = Math.PI / 2; head.add(beard); for (const k of [-1, 1]) { const arm = at(box(.16, .1, .9, gold), k * .22, .32, .1); arm.rotation.y = k * .5; r.lid.add(arm); } r.lid.add(at(box(.5, .04, .4, M(0xb23a2a, { r: .6 })), 0, .4, .35)); }
    const plate = label(c, .9, .26, '💛 💚 💙', '#3a2a12', '#ffffff', 40); plate.position.set(0, .75, 1.53); cf.add(plate);
    { const cl = new THREE.PointLight(0xffd27a, 12, 14, 1.2); cl.position.set(0, 5.5, -.8); P.add(cl); } r.glow = new THREE.PointLight(0x9cff7a, 0, 8, 1.3); r.glow.position.set(0, 2.2, -3.6); P.add(r.glow); r.seeds = []; const sT = glowTex(c, '170,255,140'); for (let i = 0; i < 18; i++) { const s = sprite(c, sT, .15, 0, false); P.add(s); r.seeds.push({ s, o: rr(), a: rr() * 6 }); }
    col(0, -3.6, 2.2); col(-1.4, -3.6, 1.6); col(1.4, -3.6, 1.6); obj('coffin', cf, [0, -.2], '황금 관', 2.8);
    /* 밧줄 기둥(동쪽) */
    const rp = new THREE.Group(); rp.position.set(8.2, 0, 5.8); P.add(rp); rp.add(at(cyl(.35, .4, 3.0, M(0xd8b77a, { r: .9 }), 12), 0, 1.5, 0)); for (let i = 0; i < 16; i++) put(rp, at(new THREE.Mesh(new THREE.TorusGeometry(.42, .05, 6, 16), M(0xa1784a, { r: 1 })), 0, .6 + i * .12, 0)).rotation.x = Math.PI / 2; col(8.2, 5.8, .6); obj('rope', rp, [6.8, 5.8], '밧줄 기둥', 2.0);
    /* 아누비스 석상·태양의 배·돌무더기 */
    const an = new THREE.Group(); an.position.set(-8.4, 0, -7.4); an.rotation.y = .7; P.add(an); an.add(at(box(1.2, .6, 1.6, M(0xc9a463)), 0, .3, 0)); an.add(at(box(.8, 1.8, .9, M(0x1c1a18, { r: .6 })), 0, 1.5, 0)); an.add(at(sph(.34, M(0x1c1a18, { r: .6 }), 12), 0, 2.7, .1)); const sn = at(box(.18, .18, .5, M(0x1c1a18)), 0, 2.62, .45); an.add(sn); for (const k of [-1, 1]) { const e = new THREE.Mesh(new THREE.ConeGeometry(.1, .45, 6), M(0x1c1a18)); e.position.set(k * .16, 3.05, 0); an.add(e); } an.add(at(box(.9, .18, .95, M(0xf2c14e, { m: .7 })), 0, 2.25, 0)); col(-8.4, -7.4, 1.0); obj('anubis', an, [-7.0, -6.0], '아누비스 석상', 2.2);
    const bt = new THREE.Group(); bt.position.set(-7.4, 0, 6.0); P.add(bt); const hull = new THREE.Mesh(new THREE.CylinderGeometry(.6, .6, 3.6, 16, 1, false, 0, Math.PI), M(0x8d5a3a, { r: .9 })); hull.rotation.z = Math.PI / 2; hull.rotation.y = 0; hull.position.y = .7; bt.add(hull); bt.add(at(cyl(.05, .05, 2.2, M(0x6d4c41), 6), 0, 1.8, 0)); bt.add(at(box(.04, 1.2, 1.4, M(0xf5e6c8)), 0, 2.0, 0)); col(-7.4, 6.0, 1.6); obj('boat', bt, [-5.6, 6.0], '태양의 배 모형', 2.0);
    const rk = new THREE.Group(); rk.position.set(8.0, 0, -7.6); P.add(rk); for (let i = 0; i < 7; i++) { const b = at(new THREE.Mesh(new THREE.DodecahedronGeometry(.4 + rr() * .4, 0), M(0x8a6a44, { r: 1 })), (rr() - .5) * 1.8, .3 + rr() * .4, (rr() - .5) * 1.6); b.rotation.set(rr() * 3, rr() * 3, 0); rk.add(b); } col(8.0, -7.6, 1.3); obj('rocks', rk, [6.6, -6.2], '무너진 돌무더기', 2.0);
    /* 별빛 환기 통로 */
    r.beam = lightBeam(c, P, [-3, 9.0, -9.6], [-1.2, 0, -5.4], .6, 0xbfd8ff, .1); r.motes = dustMotes(c, P, -2, -7, 3, 3, 6, 20);
    /* 북쪽 출구 벽(가라앉아요) + 바깥 밤 사막 */
    r.ex = new THREE.Group(); r.ex.position.set(0, 0, -10); P.add(r.ex); r.ex.add(at(box(6, 4.5, .4, M(0xb8924c, { r: .9 })), 0, 2.25, 0)); const exl = screen(c, 4, 1.2, 400, 120, (g, w, h) => { g.fillStyle = '#b8924c'; g.fillRect(0, 0, w, h); TXT(g, '𓇳 별을 향한 길 𓇳', w / 2, h / 2, 40, '#5a3d1a'); }); exl.position.set(0, 3.2, .21); r.ex.add(exl); for (let x = -2.8; x <= 2.8; x += .7) col(x, -9.7, .5);
    const out = new THREE.Group(); P.add(out); out.add(skySphere(c, starSkyTex(c, 7301), 90)); const mn = moonSprite(c, 8); mn.position.set(18, 30, -70); out.add(mn); const dn = new THREE.Mesh(new THREE.PlaneGeometry(160, 120), M(0xffffff, { r: 1, map: noiseTex(c, [20, 16], [150, 120, 80], 18, 2200, 3) })); dn.rotation.x = -Math.PI / 2; dn.position.set(0, -.01, -70); out.add(dn);
    for (const [x, z, s] of [[-30, -60, 22], [10, -80, 30], [40, -55, 16]]) { const pm = pyramidMesh(c, s, 0xb8945a); pm.position.x = x; pm.position.z = z; out.add(pm); }
    r.prof = person(c, { top: 0xf5e6c8, bot: 0x8d6e63, hair: 0x5d4037, glasses: true, cap: 0xd7b88a }); r.prof.g.position.set(1.6, 0, -17); r.prof.g.rotation.y = 0; out.add(r.prof.g); const cm = camel(c); cm.position.set(4.2, 0, -18.5); cm.rotation.y = -.6; out.add(cm);
    const fire = new THREE.Group(); fire.position.set(-1.2, 0, -16.4); out.add(fire); for (let i = 0; i < 5; i++) put(fire, at(cyl(.06, .06, .9, M(0x5d4037), 5), 0, .12, 0)).rotation.set(Math.PI / 2, i * 1.25, 0); r.cfire = sprite(c, glowTex(c, '255,160,50'), 1.0, .95); r.cfire.position.set(-1.2, .5, -16.4); out.add(r.cfire); r.cL = new THREE.PointLight(0xff9a40, 8, 12, 1.4); r.cL.position.set(-1.2, 1.0, -16.4); out.add(r.cL);
    r.fx = fox(c); r.fx.g.visible = false; P.add(r.fx.g);
    const bk = new THREE.Group(); bk.position.set(0, 0, 9.95); bk.rotation.y = Math.PI; P.add(bk); bk.add(at(box(2.6, 3.6, .2, M(0x2a1c0a)), 0, 1.8, 0)); const bkl = label(c, 1.6, .34, '보물방', '#5a3d1a', '#f2c14e', 28); bkl.position.set(0, 3.9, .12); bk.add(bkl); obj('back', bk, [0, 8.6], '보물방으로 가는 문', 2.0);
    r.fade = fader(c); P.add(r.fade);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    back(a) { if (a.flag('coffin')) return; a.toast('보물방으로 가요.', 900); setTimeout(() => a.goRoom(1), 400); },
    rocks(a) { a.toast('무너진 돌무더기예요. 함부로 건드리면 위험해요!', 1500); },
    anubis(a) { a.toast('자칼 머리의 아누비스 석상이 관을 지키고 있어요. 받침에 “별을 향한 길”이라고 새겨져 있어요.', 2200); },
    boat(a) { a.toast('나일 강을 건너던 ‘태양의 배’ 모형이에요. 배 안에 씨앗 자루가 가득 실려 있어요.', 2000); },
    rope(a, sel) {
      if (a.flag('rope')) { a.toast('밧줄이 가지런히 잘려 있어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '🪢 밧줄 기둥', intro: '<div class="paper">기둥에 감긴 밧줄은 <b>7.2 m</b>예요. 이 밧줄을 <b>0.9 m</b>씩 자르면 몇 도막이 될까요?</div>', placeholder: '도막', max: 3, answer: '8', wrong: v => (String(v).trim() === '0.8' || String(v).trim() === '80' ? '소수점을 옮겨 72 ÷ 9로 생각해 봐요!' : null),
        ok: '마지막 도막을 자르자 파란 풍뎅이가 떨어졌어요!', onSolve: () => { a.setFlag('rope'); a.done('rope'); a.give('scarab2', '풍뎅이 배에 숫자 <b>7</b>이 있어요.'); } });
    },
    coffin(a, sel) {
      if (a.flag('coffin')) return; if (sel) { a.wrongItem(); return; }
      const n = ['scarab1', 'scarab2', 'scarab3'].filter(k => a.has(k)).length;
      a.lock({ type: 'number', title: '👑 황금 관', intro: `<p>관 앞에 풍뎅이 구멍 세 개와 그림판이 있어요.</p><div class="paper" style="text-align:center;font-size:32px">💛 💚 💙</div><p class="small">“풍뎅이 배의 숫자를 그림 순서대로.” · 가진 풍뎅이 ${n}/3 (소지품을 눌러 숫자 확인)</p>`, placeholder: '세 자리 숫자', max: 3, answer: '527', wrong: v => (String(v).trim() === '257' ? '그림 순서를 다시 봐요. 💛 → 💚 → 💙' : String(v).trim() === '14' ? '더하지 말고 차례로 늘어놓아요.' : null),
        ok: '풍뎅이 세 마리가 딸깍! 황금 관 뚜껑이 스르르 열려요…', onSolve: () => { a.setFlag('coffin'); a.done('coffin'); const r = a.refsOf(2); if (r) r.eT = 0; } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(2); if (!r || !r.P) return; (r.P.userData.fl || []).forEach(f => flameStep(f, tt, r.camR, f.k)); const S = a.S || {}; const live = !!(S.started && !S.won && S.room === 2);
    moteStep(r.motes, tt); r.beam.material.opacity = .09 + Math.sin(tt * .5) * .02; r.cfire.scale.setScalar(1.0 * (1 + Math.sin(tt * 11) * .12)); r.cL.intensity = 7 + Math.sin(tt * 13) * 1.5;
    r.prof.arms[1].rotation.x = a.flag('coffin') ? -2.5 + Math.sin(tt * 5) * .4 : 0;
    if (!a.flag('coffin')) { camApply(r, a, null); return; }
    if (r.eT === undefined) r.eT = 0; r.eT += dt; const t = r.eT;
    if (r.lid) { r.lid.position.z = (r.lidZ ?? (r.lidZ = r.lid.position.z)) + sm(t, .3, 2.2) * 1.4; r.lid.position.y = (r.lidY ?? (r.lidY = r.lid.position.y)) + Math.sin(sm(t, .3, 2.2) * Math.PI) * .15; }
    r.glow.intensity = sm(t, 1.5, 3) * 9; r.seeds.forEach(o => { const q = ((t * .25 + o.o) % 1); o.s.position.set(Math.cos(o.a + t * .4) * .5 * (1 + q), 1.8 + q * 3, -3.6 + Math.sin(o.a + t * .4) * .5 * (1 + q)); o.s.material.opacity = t > 1.6 ? .8 * (1 - q) : 0; });
    if (t > 2.4 && !r.m1 && !modalOn()) { r.m1 = 1; a.look('🌱 파라오의 진짜 보물', '<div class="paper" style="line-height:1.8">관 속에는… 금이 아니라 <b>씨앗이 담긴 작은 항아리</b>들과 <b>파피루스 두루마리</b>가 가득해요! 씨앗들이 초록빛으로 은은하게 빛나요.<br>두루마리에는 나일 강이 넘치는 때, 씨앗 뿌리는 날, 그리고 <b>별자리</b>가 빼곡히 적혀 있어요.<br><i>“가장 귀한 보물은 사람들이 굶지 않게 하는 지식이다.”</i><br>그 순간, 북쪽 벽이 쿠구궁 흔들려요!</div>', 'truth'); }
    if (!modalOn()) r.ex.position.y = -4.6 * sm(t, 3.5, 7); if (live && t > 3.5 && t < 7 && Math.floor(t * 4) !== r.dr) { r.dr = Math.floor(t * 4); a.beep(60, .2, 'square', .03); }
    if (t > 7.2 && !r.m2) { r.m2 = 1; a.toast('벽 너머로 별빛이 쏟아져요! 사막여우 모래가 먼저 달려 나가요. 따라가요!', 3000); }
    const F = r.fx; if (t > 7) { F.g.visible = true; const q = sm(t, 7, 10.5); F.g.position.set(.6, 0, -6 - q * 9.5); F.g.rotation.y = Math.PI; foxStep(F, tt, q < 1); if (q >= 1) { F.g.position.set(.2, 0, -16.6); F.g.rotation.y = .4; } }
    if (t > 7.6) { const x0 = r.x0 ?? (r.x0 = S.x ?? 0), z0 = r.z0 ?? (r.z0 = S.z ?? -.2); const u = sm(t, 7.6, 13); const cx = x0 * (1 - u), cz = z0 + (-14.2 - z0) * u; camApply(r, a, { x: cx, z: cz, yaw: Math.sin(tt * .3) * .04, pitch: .02 + sm(t, 12, 15) * .25 }); } else if (t > .2 && !modalOn()) { camApply(r, a, { x: S.x ?? 0, z: S.z ?? -.2, yaw: Math.atan2(-(0 - (S.x ?? 0)), -(-3.6 - (S.z ?? -.2))), pitch: -.15 }); }
    if (t > 13 && !r.m3) { r.m3 = 1; a.toast('한 박사님: “여기야, 꼬마 탐험대! 모래가 길을 안내했구나. 무사해서 다행이다!”', 3400); }
    fadeTo(r, sm(t, 16, 17.5)); if (t > 17.7 && !r.wonT) { r.wonT = 1; if (!(S && S.won)) a.win(); }
  },
};

export default {
  id: 'g6-pyramid-3d', saveVer: 2, title: '피라미드 탐험대', emoji: '🏺', subtitle: '6학년 · 수학 · 과학', grade: 6, homeUrl: '../../', sparkles: true,
  theme: { gold: '#f2c14e', night: '#1a1208', panel: 'rgba(42,30,12,.92)', box1: '#3a2a12', box2: '#24190a', line: 'rgba(242,193,78,.42)', btnink: '#2a1c00', btnshadow: '#a87512' },
  story: `<p>고고학자 <b>한 박사님</b>과 함께 떠난 피라미드 탐험. 박사님이 먼저 안으로 들어간 사이, <b>모래 폭풍</b>이 몰아쳐 입구가 쿠르릉! 무너져 버렸어요.</p><p>어둠 속에서 번쩍이는 두 눈, 벽의 긁힌 자국, 어디선가 들려오는 <b>“우우우—”</b> 소리… 설마 <b>파라오의 저주</b>?</p><p><b>입구 회랑 ↔ 보물방 ↔ 파라오의 방</b>을 지나 황금 관의 비밀을 풀고 탈출 통로를 찾아요. 물건은 <b>골라서</b> 쓰거나 <b>두 개를 합칠</b> 수 있어요. 막히면 💡 힌트!</p>`,
  winText: `<p>별빛 쏟아지는 밤 사막! 모닥불 곁에서 한 박사님과 낙타, 그리고 사막여우 모래가 반겨 줘요. 🐪✨</p><p>한 박사님: <i>“식물의 구조, 비례배분, 기체, 분수와 소수의 나눗셈, 원주, 원그래프까지! 저주 따위는 없었지? 파라오의 진짜 보물, 씨앗과 지식을 찾아낸 최고의 탐험대장이다!”</i></p>`,
  titles: ['🏆 전설의 탐험대장', '🧭 수석 고고학자', '🏺 꼬마 고고학자', '🦊 모래의 친구'],
  items: {
    mapA: { n: '지도 조각', e: '📜', d: '보물방 지도의 왼쪽 조각이에요.' },
    mapB: { n: '지도 조각', e: '📜', d: '보물방 지도의 오른쪽 조각이에요.' },
    map: { n: '보물방 지도', e: '🗺️', d: '지도의 길: ➡ ⬆ ⬆ ⬅' },
    matches: { n: '성냥', e: '🔥', d: '불을 붙일 수 있어요.' },
    scarab1: { n: '초록 풍뎅이', e: '💚', d: '풍뎅이 배에 숫자 <b>2</b>가 있어요.' },
    scarab2: { n: '파란 풍뎅이', e: '💙', d: '풍뎅이 배에 숫자 <b>7</b>이 있어요.' },
    scarab3: { n: '노란 풍뎅이', e: '💛', d: '풍뎅이 배에 숫자 <b>5</b>가 있어요.' },
  },
  combos: [['mapA', 'mapB', 'map', '두 조각을 맞추니 보물방 지도가 완성됐어요!', a => a.note('map', '🗺️ 보물방 지도', '<div class="paper" style="text-align:center;font-size:28px">➡ ⬆ ⬆ ⬅</div>')]],
  rooms: [room1, room2, room3],
};
