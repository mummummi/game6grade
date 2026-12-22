/* 6학년 「멈춘 로봇 공장」 (새 버전) — 방 3개 (설계실 ↔ 연소 실험실 ↔ 로봇 창고)
   로봇 공학 캠프 견학 날, ‘R-6 로봇 공장’. 갑자기 쾅! 비상벨과 함께 정전, 모든 문이 잠겼어요.
   유리창 너머 공장 바닥을 쪼르르 지나가는 수상한 그림자, 연소 실험실에서는 나무 상자에 불이!
   방 1 설계실(16 × 12 m, 제도대·설계도 벽·로봇 모형·공장 바닥이 내려다보이는 유리벽)
     쌓기나무(number 5 + 3 + 1 = 9) → 설계도 왼쪽 + 🟦 5 · 설계 책상(number 축척 1 : 50, 4 cm → 200) → 볼록 렌즈
     도형 금고(match 오각기둥 면 7 / 사각뿔 모서리 8 / 삼각기둥 꼭짓점 6) → 설계도 오른쪽 · 두 조각 → 설계도 → 문(50 × 2 = 100)
   방 2 연소 실험실(16 × 12 m, 불붙은 나무 상자·연기·햇빛 드는 창·촛불 실험대·소화기 보관함)
     창가 빛 센서 + 볼록 렌즈 → 소화기 · 불 + 소화기(quiz 산소 차단 / 탈 물질) → 불이 꺼지고 🟥 8
     반전 ① 수상한 그림자 = 청소 로봇 ‘쓱싹이’. 불을 보고 비상 정지 단추를 눌러 공장을 잠근 건 바로 쓱싹이
     촛불 실험대(quiz 큰 병 · 산소) → 실험 기록(3 : 12 = 5 : □) → 문(20)
   방 3 로봇 창고(30 × 22 m 격납고, 무릎 꿇은 거대 로봇 R-6, 움직이는 크레인, 지게차, 부품 통, 생태 수조, 큰 철문)
     부품 통(pick 원기둥: 음료 캔·두루마리 휴지·원통 건전지) → 에너지 코어 · 생태 수조(order 벼 → 메뚜기 → 개구리 → 뱀 → 매) → 🟩 3
     R-6 + 코어 → 가슴판(🟦 🟥 🟩 → 583) → R-6이 일어나요! 반전 ② R-6은 전투 로봇이 아니라 공장장 할머니가 만든 소방·구조 로봇
     R-6이 나를 손바닥에 태우고 큰 철문을 열어 노을 진 마당으로 — 캠프 친구들의 환호
   교과: 수학(쌓기나무, 비와 비율 · 축척, 각기둥과 각뿔, 비례식, 원기둥) · 과학(볼록 렌즈, 연소와 소화, 생태계 먹이 사슬) */
import { flameAt, flameStep, TXT, label, screen, plane, sm, clamp, rod, glowTex, sprite, plankTex, noiseTex, person, skySphere, mountainRing, SV, fader, fadeTo, flatten, hitBox, modalOn, confetti, confBurst, confStep, camApply, rr, setSeed } from '../engine/kit2.js?v=23';
const put = (p, o) => (p.add(o), o);
const stackSvg = () => { const L = [[[0, 0], [1, 0], [2, 0], [0, 1], [1, 1]], [[0, 0], [1, 0], [0, 1]], [[0, 0]]]; return `<svg viewBox="0 0 300 110" style="width:100%;max-width:360px;display:block;margin:6px auto">${L.map((cells, i) => `<g transform="translate(${10 + i * 100},10)"><text x="0" y="12" font-size="13" font-family="Jua" fill="#ffc85a">${i + 1}층</text>${cells.map(([x, y]) => `<rect x="${x * 24}" y="${20 + y * 24}" width="22" height="22" fill="#90caf9" stroke="#1e3a5f"/>`).join('')}</g>`).join('')}</svg>`; };
const blueprintSvg = () => `<svg viewBox="0 0 320 150" style="width:100%;background:#0d3b66;border-radius:12px;border:3px solid #9fd8ff"><g stroke="#cfe9ff" fill="none" stroke-width="2"><rect x="130" y="20" width="60" height="40" rx="8"/><rect x="115" y="62" width="90" height="56" rx="8"/><line x1="140" y1="118" x2="140" y2="140"/><line x1="180" y1="118" x2="180" y2="140"/></g><text x="160" y="96" text-anchor="middle" fill="#ffe082" font-size="16" font-family="Jua">시동 코드 = 설계도 축척의 분모 × 2</text><text x="160" y="16" text-anchor="middle" fill="#cfe9ff" font-size="12" font-family="Jua">로봇 R-6 설계도 · 축척 1 : 50</text></svg>`;
const FOOD = [['rice', '벼', '🌾'], ['grass', '메뚜기', '🦗'], ['frog', '개구리', '🐸'], ['snake', '뱀', '🐍'], ['eagle', '매', '🦅']];
const PARTS = [['can', '음료 캔', '🥫'], ['ball', '구슬', '🔮'], ['cone', '고깔', '🎉'], ['roll', '두루마리 휴지', '🧻'], ['battery', '원통 건전지', '🔋'], ['dice', '주사위', '🎲']];

function concreteTex(c, rep) { return noiseTex(c, rep, [150, 152, 156], 18, 2200, 3); }
function hazard(c, w, h) { return c.ctex(256, 64, (g, W, H) => { g.fillStyle = '#ffc107'; g.fillRect(0, 0, W, H); g.fillStyle = '#212121'; for (let x = -64; x < W; x += 48) { g.beginPath(); g.moveTo(x, H); g.lineTo(x + 24, H); g.lineTo(x + 64, 0); g.lineTo(x + 40, 0); g.fill(); } }, [w, h]); }
function factoryWall(c, rep) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#cfd8dc'; g.fillRect(0, 0, w, h); g.fillStyle = '#b0bec5'; for (let x = 0; x < w; x += 64) g.fillRect(x, 0, 3, h); g.fillStyle = '#90a4ae'; g.fillRect(0, h * .72, w, h * .28); g.fillStyle = '#1565c0'; g.fillRect(0, h * .7, w, 6); }, rep); }
function sweeper(c) { const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); g.add(at(cyl(.38, .42, .28, M(0x42a5f5, { r: .4 }), 20), 0, .2, 0)); g.add(at(cyl(.3, .3, .06, M(0x1e88e5), 20), 0, .37, 0)); const head = new THREE.Group(); head.position.y = .55; g.add(head); head.add(at(box(.34, .22, .26, M(0xeceff1, { r: .4 })), 0, 0, 0)); const eyeM = M(0x80deea, { e: 0x4dd0e1, ei: 1.2 }); for (const k of [-1, 1]) head.add(at(sph(.04, eyeM, 8), k * .08, .02, .13)); head.add(at(cyl(.01, .01, .25, M(0x90a4ae), 4), 0, .22, 0)); const bulb = M(0xff5252, { e: 0xff1744, ei: 1 }); head.add(at(sph(.04, bulb, 8), 0, .35, 0)); const brush = new THREE.Group(); brush.position.set(0, .08, .4); g.add(brush); for (let i = 0; i < 6; i++) { const b = at(box(.02, .02, .18, M(0xffeb3b)), 0, 0, .09); const bg = new THREE.Group(); bg.rotation.y = i * Math.PI / 3; bg.add(b); brush.add(bg); } return { g, head, brush, bulb }; }
function giantRobot(c) {
  const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const red = M(0xd32f2f, { r: .4, m: .3 }), wht = M(0xeceff1, { r: .35, m: .3 }), dk = M(0x37474f, { r: .4, m: .5 }), ylw = M(0xffc107, { r: .4, m: .3 });
  const hips = new THREE.Group(); hips.position.y = 3.4; g.add(hips); hips.add(at(box(2.6, 1.0, 1.6, dk), 0, 0, 0));
  const legs = [-1, 1].map(k => { const th = new THREE.Group(); th.position.set(k * .9, -.2, 0); hips.add(th); th.add(at(box(.9, 1.8, 1.0, red), 0, -.9, 0)); const kn = new THREE.Group(); kn.position.y = -1.8; th.add(kn); kn.add(at(sph(.5, dk, 12), 0, 0, 0)); kn.add(at(box(.85, 1.6, .95, wht), 0, -.8, 0)); kn.add(at(box(1.0, .35, 1.5, dk), 0, -1.65, .2)); return { th, kn }; });
  const torso = new THREE.Group(); torso.position.y = .5; hips.add(torso); torso.add(at(box(3.4, 2.6, 2.0, red), 0, 1.3, 0)); torso.add(at(box(2.2, 1.4, .1, wht), 0, 1.5, 1.02));
  const chest = new THREE.Group(); chest.position.set(0, 1.5, 1.08); torso.add(chest); const chipM = [0x1e88e5, 0xe53935, 0x43a047].map(cc => M(cc, { e: cc, ei: .05 })); chipM.forEach((m, i) => chest.add(at(box(.4, .4, .06, m), -.55 + i * .55, .25, 0))); const coreM = M(0x80deea, { e: 0x00e5ff, ei: .05, r: .2 }); put(chest, at(cyl(.32, .32, .1, coreM, 24), 0, -.35, .02)).rotation.x = Math.PI / 2;
  for (const k of [-1, 1]) torso.add(at(box(1.0, .4, 2.1, ylw), k * 1.2, 2.55, 0));
  const head = new THREE.Group(); head.position.y = 2.9; torso.add(head); head.add(at(box(1.4, 1.1, 1.3, wht), 0, .5, 0)); const visor = M(0x102030, { e: 0x00e5ff, ei: .05 }); head.add(at(box(1.1, .32, .05, visor), 0, .55, .66)); head.add(at(box(.15, .5, .15, red), 0, 1.25, 0)); put(head, at(cyl(.15, .15, .2, dk, 10), .75, .5, 0)).rotation.z = Math.PI / 2; put(head, at(cyl(.15, .15, .2, dk, 10), -.75, .5, 0)).rotation.z = Math.PI / 2;
  const arms = [-1, 1].map(k => { const sh = new THREE.Group(); sh.position.set(k * 2.1, 2.2, 0); torso.add(sh); sh.add(at(sph(.6, dk, 14), 0, 0, 0)); sh.add(at(box(.8, 1.8, .8, wht), 0, -1.0, 0)); const el = new THREE.Group(); el.position.y = -1.9; sh.add(el); el.add(at(box(.75, 1.6, .75, red), 0, -.8, 0)); const hand = new THREE.Group(); hand.position.y = -1.75; el.add(hand); hand.add(at(box(1.1, .3, 1.2, dk), 0, 0, .1)); for (let i = 0; i < 3; i++) hand.add(at(box(.2, .5, .2, dk), -.35 + i * .35, -.3, .55)); return { sh, el, hand }; });
  const nozzle = at(cyl(.2, .3, .7, ylw, 12), 0, -.2, .7); arms[1].hand.add(nozzle); nozzle.rotation.x = Math.PI / 2;
  const lbl = label(c, 1.4, .5, 'R-6', '#d32f2f', '#ffffff', 50); lbl.position.set(1.0, 1.2, 1.02); torso.add(lbl); const lb2 = label(c, 1.4, .34, '🚒 소방·구조', '#ffffff', '#d32f2f', 30); lb2.position.set(-1.0, .55, 1.02); torso.add(lb2); lb2.visible = false;
  return { g, hips, legs, torso, head, arms, visor, chipM, coreM, lb2 };
}
function crane(c, span) { const { THREE, M, box, at } = c; const g = new THREE.Group(); const y = M(0xffc107, { r: .4, m: .4 }); g.add(at(box(.5, .6, span, y), 0, 0, 0)); const trolley = new THREE.Group(); g.add(trolley); trolley.add(at(box(1.0, .5, 1.0, M(0x37474f)), 0, -.5, 0)); const cable = at(box(.04, 3, .04, M(0x212121)), 0, -2.2, 0); trolley.add(cable); const hook = at(box(.4, .3, .4, M(0x546e7a, { m: .6 })), 0, -3.8, 0); trolley.add(hook); const load = at(box(1.4, 1.0, 1.4, M(0x8d6e63)), 0, -4.5, 0); trolley.add(load); return { g, trolley }; }
/* 블렌더 모델 (파일이 없으면 예전 도형) */
function forklift(c) { const m = c.MD && c.MD('forklift'); if (!m) return forkliftOld(c); const g = new c.THREE.Group(); m.rotation.y = Math.PI; g.add(m); return g; }
function forkliftOld(c) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); g.add(at(box(1.4, .9, 2.2, M(0xff9800, { r: .5 })), 0, .75, 0)); g.add(at(box(1.3, 1.2, .9, M(0x37474f)), 0, 1.6, -.4)); for (const z of [-.7, .7]) for (const s of [-1, 1]) { const w = at(cyl(.35, .35, .25, M(0x212121), 14), s * .72, .35, z); w.rotation.z = Math.PI / 2; g.add(w); } for (const s of [-1, 1]) g.add(at(box(.1, 2.6, .1, M(0x546e7a)), s * .45, 1.3, 1.2)); for (const s of [-1, 1]) g.add(at(box(.12, .06, 1.1, M(0x546e7a)), s * .3, .2, 1.75)); return g; }
function fireFx(c, P, n, cx, cz, w) { const { THREE } = c; const T = glowTex(c, '255,150,40'), Sm = glowTex(c, '70,70,70'); const fl = [], sm2 = []; for (let i = 0; i < n; i++) { const s = sprite(c, T, .8, .9); P.add(s); fl.push({ s, o: rr(), x: cx + (rr() - .5) * w, z: cz + (rr() - .5) * w }); } for (let i = 0; i < n; i++) { const s = sprite(c, Sm, 1.4, .5, false); P.add(s); sm2.push({ s, o: rr(), x: cx + (rr() - .5) * w, z: cz + (rr() - .5) * w }); } const L = new THREE.PointLight(0xff7a1a, 14, 10, 1.4); L.position.set(cx, 1.2, cz); P.add(L); const fm = []; for (const [dx, y, dz, s] of [[-.9, .95, .1, .5], [0, 1.85, 0, .55], [.9, .95, -.1, .45], [-.4, 1.0, .45, .35], [.45, 1.9, .3, .3]]) fm.push(flameAt(c, P, cx + dx, y, cz + dz, s)); return { fl, sm: sm2, L, fm, cam: c.camera }; }
function fireStep(F, tt, k) { F.fl.forEach(o => { const q = (tt * 1.3 + o.o) % 1; o.s.position.set(o.x + Math.sin(tt * 7 + o.o * 9) * .08, .5 + q * 1.6, o.z); o.s.material.opacity = .5 * (1 - q) * k; o.s.scale.setScalar((.9 - q * .5) * (.5 + k * .5)); }); F.sm.forEach(o => { const q = (tt * .25 + o.o) % 1; o.s.position.set(o.x + q * .8, 1.6 + q * 3.2, o.z - q * .4); o.s.material.opacity = .45 * (1 - q) * k; o.s.scale.setScalar(1 + q * 2.6); }); F.L.intensity = (12 + Math.sin(tt * 17) * 3) * k; F.fm.forEach(f => flameStep(f, tt, F.cam, k)); }

/* ===================== 방 1: 설계실 ===================== */
const room1 = {
  id: 'design', name: '설계실',
  bounds: { type: 'rect', hw: 7.8, hd: 5.6 },
  start: { x: 5.4, z: 4.2, yaw: .6 }, backStart: { x: -5.4, z: -4.2, yaw: 2.4 },
  bg: 0x0c1220, exposure: 1.15, models: ['forklift'], decoys: ['models', 'whiteboard', 'glass'],
  sparkY: { shelf: 2.4, desk: 1.6, safe: 1.8, door: 3.0, alarm: 2.6, glass: 2.6 },
  intro: '📐 <b>설계실</b><br>쾅! 비상벨이 울리고 불이 꺼졌어요. 모든 문이 잠겨 버렸어요! 유리창 너머 공장 바닥에서 <b>무언가 쪼르르</b> 지나가요…',
  hints: ['북쪽 벽 <b>비상 안내판</b>을 먼저 읽어요. <b>책장 상자</b>의 쌓기나무, <b>설계 책상</b>의 축척 문제, <b>도형 금고</b>를 풀면 설계도 조각 두 개와 렌즈가 나와요.', '쌓기나무는 1층·2층·3층을 각각 세어 더해요. 축척 1 : 50은 실제가 설계도의 50배라는 뜻이에요. 두 설계도 조각을 소지품에서 차례로 누르면 합쳐져요.', '쌓기나무 5 + 3 + 1 = <b>9</b>. 축척: 4 × 50 = <b>200</b> cm. 금고: 오각기둥 면 7, 사각뿔 모서리 8, 삼각기둥 꼭짓점 6. 문 = 50 × 2 = <b>100</b>.'],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(6401);
    const r = { P, camR: c.camera }; const S = new THREE.Group(); const H = 5.0;
    r.hemi = new THREE.HemisphereLight(0xd6e4ff, 0x20242e, .6); P.add(r.hemi); P.add(new THREE.AmbientLight(0x4a5470, .35));
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(15.8, 11.4), M(0xffffff, { r: .6, map: c.ctex(256, 256, (g) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? '#37474f' : '#455a64'; g.fillRect(x * 64, y * 64, 64, 64); } }, [6, 4]) })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const wM = M(0xffffff, { r: .9, map: factoryWall(c, [5, 1]) });
    S.add(plane(c, 15.8, H, wM, 0, H / 2, -5.8, 0)); S.add(plane(c, 11.6, H, wM, -8.0, H / 2, 0, Math.PI / 2)); S.add(plane(c, 11.6, H, wM, 8.0, H / 2, 0, -Math.PI / 2)); S.add(plane(c, 15.8, 1.2, wM, 0, .6, 5.8, Math.PI)); S.add(plane(c, 15.8, .8, wM, 0, H - .4, 5.8, Math.PI));
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(15.8, 11.6), M(0x263238, { r: 1 })); ce.rotation.x = Math.PI / 2; ce.position.y = H; S.add(ce);
    r.alarmM = M(0x550000, { e: 0xff1744, ei: 1 }); for (const [x, z] of [[-7.9, -3], [7.9, -3], [0, -5.7]]) S.add(at(sph(.16, r.alarmM, 10), x, 4.4, z)); r.alarmL = new THREE.PointLight(0xff2a2a, 6, 16, 1.3); r.alarmL.position.set(0, 4, 0); P.add(r.alarmL);
    for (const [x, z] of [[-3.6, -1], [3.6, -1], [0, 3]]) { const L = new THREE.PointLight(0xe8f0ff, 7, 12, 1.3); L.position.set(x, 4.4, z); P.add(L); S.add(at(box(1.6, .06, .4, M(0xffffff, { e: 0xffffff, ei: .9 })), x, H - .04, z)); }
    /* 남쪽 유리벽 너머 공장 바닥(아래층) */
    S.add(at(box(15.8, 3.0, .05, M(0xb3e5fc, { t: true, op: .12, r: .05 })), 0, 2.7, 5.8)); for (let x = -7.5; x <= 7.5; x += 2.5) S.add(at(box(.12, 3.0, .12, M(0x546e7a)), x, 2.7, 5.78)); S.add(at(box(15.8, .12, .3, M(0x546e7a)), 0, 1.2, 5.7)); for (let x = -7.6; x <= 7.6; x += .6) col(x, 5.6, .3);
    const below = new THREE.Group(); below.position.set(0, -6, 14); P.add(below); const bf = new THREE.Mesh(new THREE.PlaneGeometry(40, 20), M(0xffffff, { r: .9, map: concreteTex(c, [10, 5]) })); bf.rotation.x = -Math.PI / 2; below.add(bf); below.add(plane(c, 40, 16, M(0xffffff, { r: .9, map: factoryWall(c, [8, 1]) }), 0, 8, 9, Math.PI));
    r.belt = []; below.add(at(box(30, .6, 1.6, M(0x263238)), 0, .9, 0)); for (let i = 0; i < 14; i++) { const b = put(below, at(box(.8, .6, .8, M([0xd32f2f, 0x1e88e5, 0xffc107][i % 3], { r: .5 })), 0, 1.5, 0)); r.belt.push(b); }
    r.arms = []; for (const x of [-8, 0, 8]) { const ag = new THREE.Group(); ag.position.set(x, 0, -2); below.add(ag); ag.add(at(cyl(.5, .6, .6, M(0xff9800), 14), 0, .3, 0)); const up = new THREE.Group(); up.position.y = .6; ag.add(up); up.add(at(box(.3, 2.4, .3, M(0xff9800)), 0, 1.2, 0)); const fo = new THREE.Group(); fo.position.y = 2.4; up.add(fo); fo.add(at(box(.25, 2.0, .25, M(0xffb74d)), 0, 1.0, 0)); r.arms.push([up, fo]); }
    for (const x of [-12, 12]) { const L = new THREE.PointLight(0xffe0b0, 20, 30, 1.2); L.position.set(x, 6, 0); below.add(L); }
    r.sw = sweeper(c); r.sw.g.scale.setScalar(1.6); below.add(r.sw.g);
    const glH = new THREE.Group(); glH.position.set(0, 0, 5.5); P.add(glH); glH.add(hitBox(c, 15, 3, .3)); obj('glass', glH, [0, 4.2], '유리벽(아래층 공장)', 2.6);
    /* 북쪽: 설계도 벽 + 비상 안내판 */
    const bw = screen(c, 6.0, 2.6, 600, 260, (g, w, h) => { g.fillStyle = '#0d3b66'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(159,216,255,.3)'; for (let x = 0; x < w; x += 20) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 20) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } g.strokeStyle = '#cfe9ff'; g.lineWidth = 3; g.strokeRect(250, 30, 100, 90); g.strokeRect(230, 120, 140, 70); g.strokeRect(180, 120, 50, 110); g.strokeRect(370, 120, 50, 110); g.strokeRect(240, 190, 50, 60); g.strokeRect(310, 190, 50, 60); TXT(g, 'R-6 전체 설계도 (일부 분실)', w / 2, 16, 18, '#9fd8ff'); }); bw.position.set(-1.5, 2.8, -5.78); S.add(bw);
    const al = new THREE.Group(); al.position.set(3.6, 0, -5.75); P.add(al); const als = screen(c, 1.4, 1.0, 280, 200, (g, w, h) => { g.fillStyle = '#ffeb3b'; g.fillRect(0, 0, w, h); g.fillStyle = '#212121'; g.fillRect(8, 8, w - 16, 40); TXT(g, '⚠ 비상 잠금 중', w / 2, 28, 26, '#ffeb3b'); TXT(g, '화재 감지 → 비상 정지', w / 2, 90, 22, '#212121'); TXT(g, '누가 단추를 눌렀나요?', w / 2, 140, 20, '#c62828'); }); als.position.set(0, 2.6, .02); al.add(als); put(al, hitBox(c, 1.4, 1.2, .2)).position.y = 2.6; obj('alarm', al, [3.6, -4.2], '비상 안내판', 2.0);
    /* 책장 상자(서쪽) */
    const sh = new THREE.Group(); sh.position.set(-7.5, 0, -1.6); sh.rotation.y = Math.PI / 2; P.add(sh); for (let i = 0; i < 4; i++) sh.add(at(box(3.0, .08, .7, M(0x8d6e63)), 0, .4 + i * .7, 0)); for (const x of [-1.5, 1.5]) sh.add(at(box(.08, 2.6, .7, M(0x6d4c41)), x, 1.3, 0)); for (let i = 0; i < 9; i++) { const cube = at(box(.25, .25, .25, M(0xffb74d, { r: .6 })), -1.0 + (i % 5) * .3, 1.24 + Math.floor(i / 5) * .27, 0); sh.add(cube); } sh.add(at(box(.7, .5, .5, M(0x1565c0, { r: .5 })), .9, 1.37, 0));
    col(-7.5, -1.6, 1.5); obj('shelf', sh, [-6.0, -1.6], '책장 상자(쌓기나무)', 2.2);
    /* 제도대들 + 설계 책상 */
    for (const [x, z, ry] of [[-2.8, 1.6, .2], [1.0, 1.6, -.2]]) { const dt2 = new THREE.Group(); dt2.position.set(x, 0, z); dt2.rotation.y = ry; S.add(dt2); dt2.add(at(box(1.8, .06, 1.2, M(0xeceff1)), 0, 1.0, 0)); dt2.children[0].rotation.x = -.3; for (const s of [-1, 1]) dt2.add(at(box(.08, 1.0, .08, M(0x546e7a)), s * .8, .5, 0)); col(x, z, .9); }
    const dk = new THREE.Group(); dk.position.set(5.6, 0, -2.4); P.add(dk); dk.add(at(box(2.6, .1, 1.2, M(0x5d4037)), 0, .85, 0)); for (const [x, z] of [[-1.2, -.5], [1.2, -.5], [-1.2, .5], [1.2, .5]]) dk.add(at(box(.08, .85, .08, M(0x37474f)), x, .42, z)); r.drw = new THREE.Group(); r.drw.position.set(.6, .7, .55); dk.add(r.drw); r.drw.add(at(box(.9, .2, .1, M(0x6d4c41)), 0, 0, 0)); const bp = screen(c, .8, .55, 200, 138, (g, w, h) => { g.fillStyle = '#0d3b66'; g.fillRect(0, 0, w, h); g.strokeStyle = '#cfe9ff'; g.lineWidth = 3; g.strokeRect(30, 50, 140, 16); TXT(g, '로봇 팔 4 cm', w / 2, 30, 20, '#9fd8ff'); TXT(g, '축척 1 : 50', w / 2, 100, 22, '#ffeb3b'); }); bp.rotation.x = -Math.PI / 2; bp.position.set(-.5, .91, 0); dk.add(bp);
    col(5.6, -2.4, 1.2); obj('desk', dk, [5.6, -.8], '설계 책상', 2.2);
    /* 도형 금고(동쪽) */
    const sf = new THREE.Group(); sf.position.set(7.4, 0, 2.2); sf.rotation.y = -Math.PI / 2; P.add(sf); sf.add(at(box(1.2, 1.4, .9, M(0x37474f, { r: .35, m: .6 })), 0, .7, 0)); r.sfDoor = new THREE.Group(); r.sfDoor.position.set(-.58, 0, .46); sf.add(r.sfDoor); r.sfDoor.add(at(box(1.16, 1.3, .06, M(0x455a64, { m: .6 })), .58, .7, 0)); for (const [k, sx] of [[0, -.3], [1, 0], [2, .3]]) { const m = new THREE.Mesh(k === 0 ? new THREE.CylinderGeometry(.1, .1, .2, 5) : k === 1 ? new THREE.ConeGeometry(.12, .2, 4) : new THREE.CylinderGeometry(.1, .1, .2, 3), M(0xffc107, { m: .5 })); m.position.set(.58 + sx, .95, .06); r.sfDoor.add(m); }
    col(7.4, 2.2, .8); obj('safe', sf, [6.0, 2.2], '도형 금고', 2.0);
    /* 로봇 모형 진열대·화이트보드 */
    const md = new THREE.Group(); md.position.set(-5.6, 0, 3.8); P.add(md); md.add(at(box(2.4, .9, .9, M(0xeceff1)), 0, .45, 0)); for (let i = 0; i < 3; i++) { const rb = new THREE.Group(); rb.position.set(-.8 + i * .8, .9, 0); md.add(rb); rb.add(at(box(.3, .4, .2, M([0xd32f2f, 0x1e88e5, 0x43a047][i])), 0, .3, 0)); rb.add(at(box(.2, .18, .18, M(0xeceff1)), 0, .6, 0)); } col(-5.6, 3.8, 1.2); obj('models', md, [-5.6, 2.4], '로봇 모형 진열대', 2.0);
    const wb = new THREE.Group(); wb.position.set(7.95, 0, -4.4); wb.rotation.y = -Math.PI / 2; P.add(wb); wb.add(at(box(2.4, 1.4, .05, M(0xffffff, { r: .3 })), 0, 2.2, 0)); obj('whiteboard', wb, [6.6, -4.4], '화이트보드', 1.8);
    /* 문(북서쪽) */
    r.dg = new THREE.Group(); r.dg.position.set(-5.6, 0, -5.75); P.add(r.dg); r.dg.add(at(box(2.4, 3.2, .1, M(0x263238)), 0, 1.6, 0)); r.dl = new THREE.Group(); r.dg.add(r.dl); r.dl.add(at(box(2.0, 3.0, .08, M(0x546e7a, { r: .4, m: .4 })), 0, 1.5, .06)); r.dl.add(at(box(2.0, .3, .09, new THREE.MeshBasicMaterial({ map: hazard(c, 3, 1) })), 0, .3, .07)); r.dl.add(at(box(.4, .26, .1, M(0x000000, { e: 0x69f0ae, ei: .6 })), .7, 1.6, .08));
    const dl = label(c, 2.2, .34, '🔥 연소 실험실', '#263238', '#ffab40', 28); dl.position.set(0, 3.42, .06); r.dg.add(dl); obj('door', r.dg, [-5.6, -4.2], '설계실 문(시동 코드)', 2.2);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    alarm(a) { a.done('alarm'); a.look('⚠️ 비상 안내판', '<div class="paper" style="line-height:1.8"><b>R-6 로봇 공장 비상 잠금 중</b><br>연소 실험실에서 <b>화재 감지</b> → 누군가 <b>비상 정지 단추</b>를 눌러 모든 문이 잠겼습니다.<br>문을 열려면 방마다 <b>시동 코드</b>를 입력하세요. 마지막 문은 창고의 <b>R-6</b>만 열 수 있습니다.</div><p class="small">누가 비상 정지 단추를 눌렀을까요? 유리벽 너머 그림자와 관계가 있을까요?</p>', 'alarm'); },
    glass(a) { a.done('glass'); a.look('🪟 아래층 공장', '<div class="paper">유리벽 너머 아래층 공장 바닥이 보여요. 멈춘 컨베이어와 로봇 팔 사이로 <b>작고 동그란 그림자</b>가 쪼르르 지나가요. 등에서 <b>빨간 불</b>이 깜빡깜빡!</div>', 'shadow'); },
    shelf(a, sel) {
      if (a.flag('shelf')) { a.toast('상자는 비었어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '🧊 쌓기나무 상자', intro: `<p>상자 뚜껑에 쌓기나무 문제가 있어요.</p>${stackSvg()}<div class="paper">층별로 위에서 내려다본 모양이에요. 쌓기나무는 <b>모두 몇 개</b>일까요?</div>`, placeholder: '몇 개?', max: 2, answer: '9', wrong: v => { const s = String(v).trim(); return s === '5' ? '1층만 세었어요. 2층, 3층도 더해요!' : s === '8' || s === '6' ? '층마다 다시 세어 봐요. 5, 3, 1!' : null; },
        ok: '딸깍! 상자 속에 설계도 조각과 파란 칩이 있어요.', onSolve: () => { a.setFlag('shelf'); a.done('shelf'); a.give('bpA', '로봇 설계도의 왼쪽 조각이에요.'); setTimeout(() => a.give('chip1', '칩 뒷면에 숫자 <b>5</b>가 있어요.'), 1300); } });
    },
    desk(a, sel) {
      if (a.flag('desk')) { a.toast('서랍은 이미 열었어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '📏 설계 책상 서랍', intro: '<div class="paper">로봇 팔 설계도는 <b>축척 1 : 50</b>로 그렸어요. 설계도에서 팔 길이는 <b>4 cm</b>예요.<br>“실제 로봇 팔 길이(cm)를 쓰면 서랍이 열린다.”</div>', placeholder: 'cm', max: 4, answer: '200', wrong: v => { const s = String(v).trim(); return s === '54' ? '더하지 말고 곱해요. 실제는 설계도의 50배!' : s === '12.5' || s === '0.08' ? '나누는 게 아니라 곱해요. 실제가 더 길어요!' : s === '2' ? '단위가 cm예요. 2 m는 몇 cm?' : null; },
        ok: '서랍이 열렸어요! 볼록 렌즈가 들어 있어요.', onSolve: () => { a.setFlag('desk'); a.done('desk'); a.give('lens', '가운데가 볼록해서 빛을 한곳에 모아요.'); } });
    },
    safe(a, sel) {
      if (a.flag('safe')) { a.toast('금고는 비었어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'match', title: '🔐 도형 금고', intro: '<div class="paper">“입체도형의 수를 맞게 짝지어라.”</div>', left: ['오각기둥의 면의 수', '사각뿔의 모서리의 수', '삼각기둥의 꼭짓점의 수'], right: ['6', '8', '7'], answer: [2, 1, 0],
        ok: '금고가 열렸어요! 설계도 조각이 들어 있어요.', onSolve: () => { a.setFlag('safe'); a.done('safe'); a.give('bpB', '로봇 설계도의 오른쪽 조각이에요.'); } });
    },
    door(a, sel) {
      if (a.flag('door1')) { a.toast('연소 실험실로 가요.', 900); setTimeout(() => a.goRoom(1), 400); return; } if (sel && sel !== 'blueprint') { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '🚪 설계실 문', intro: `<p>“로봇 시동 코드를 입력하세요.”</p>${a.has('blueprint') ? blueprintSvg() : '<p class="small">시동 코드는 로봇 설계도에 적혀 있대요. 설계도 조각 두 개를 소지품에서 차례로 눌러 합쳐요.</p>'}`, placeholder: '코드', max: 4, answer: '100', wrong: v => (String(v).trim() === '52' ? '더하지 말고 곱해요. 50 × 2' : null),
        ok: '삐빅! 시동 코드 확인. 문이 열려요!', onSolve: () => { a.setFlag('door1'); a.done('door'); setTimeout(() => a.goRoom(1), 1300); } });
    },
    models(a) { a.toast('R-1부터 R-5까지 로봇 모형이에요. R-6은 아주 커서 창고에 있대요.', 1800); },
    whiteboard(a) { a.toast('“R-6 시험 운전: 내일 오후” — 공장장 할머니 글씨예요.', 1800); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0); if (!r || !r.P) return;
    r.alarmM.emissiveIntensity = .3 + Math.max(0, Math.sin(tt * 4)) * 1.5; r.alarmL.intensity = 1 + Math.max(0, Math.sin(tt * 4)) * 6;
    r.belt.forEach((b, i) => b.position.x = ((i * 2.2 + tt * .0) % 30) - 15); r.arms.forEach(([u, f], i) => { u.rotation.z = Math.sin(tt * .7 + i) * .15; f.rotation.z = -.6 + Math.sin(tt * .9 + i) * .2; });
    const ph = (tt * .09) % 1; r.sw.g.position.set(-14 + ph * 28, 0, 3.4 + Math.sin(ph * 12) * .6); r.sw.g.rotation.y = Math.PI / 2; r.sw.brush.rotation.y += dt * 12; r.sw.bulb.emissiveIntensity = Math.max(0, Math.sin(tt * 6)) * 1.5;
    if (a.flag('desk')) r.drw.position.z = Math.min(.9, r.drw.position.z + dt); if (a.flag('safe')) r.sfDoor.rotation.y = Math.max(-1.5, r.sfDoor.rotation.y - dt * 1.5);
    if (a.flag('door1')) { if (r.dT === undefined) r.dT = 0; r.dT += dt; r.dl.position.x = 2.2 * sm(r.dT, 0, 1.2); }
  },
};

/* ===================== 방 2: 연소 실험실 ===================== */
const FX = -4.2, FZ = -4.0;
const room2 = {
  id: 'burnlab', name: '연소 실험실',
  bounds: { type: 'rect', hw: 7.8, hd: 5.6 },
  start: { x: 5.6, z: 4.2, yaw: .7 }, backStart: { x: 5.6, z: 4.2, yaw: .7 },
  bg: 0x120c0a, exposure: 1.15, models: ['flame', 'forklift'], decoys: ['sink2', 'shower', 'tools2'],
  sparkY: { sensor: 2.6, ext: 2.0, fire: 2.4, candle: 1.6, door: 3.0, back: 2.8, sweeper: 1.2 },
  intro: '🔥 <b>연소 실험실</b><br>앗! 북쪽 문 앞 나무 상자에 <b>불</b>이 붙었어요! 연기가 천장으로 올라가요. 안전하게 불을 끄고 나가야 해요.',
  hints: ['서쪽 <b>창가 빛 센서</b>에 빛을 모으면 <b>소화기 보관함</b>이 열린대요. 설계실에서 가져온 물건 중 빛을 모으는 게 있어요.', '볼록 렌즈를 골라 빛 센서에 써요. 소화기를 골라 불에 쓰면 소화 원리 퀴즈가 나와요. <b>촛불 실험대</b>도 풀어 봐요.', '소화: 덮으면 <b>산소</b>가 차단, 밸브를 잠그면 <b>탈 물질</b>이 없어짐. 촛불: 큰 병(산소가 많아서). 문: 3 : 12 = 5 : □ → <b>20</b>.'],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(6501);
    const r = { P, camR: c.camera }; const S = new THREE.Group(); const H = 5.0;
    r.hemi = new THREE.HemisphereLight(0xffe0c8, 0x2a1a14, .55); P.add(r.hemi); P.add(new THREE.AmbientLight(0x604a40, .3));
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(15.8, 11.4), M(0xffffff, { r: .7, map: c.ctex(256, 256, (g) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? '#eceff1' : '#cfd8dc'; g.fillRect(x * 64, y * 64, 64, 64); } }, [6, 4]) })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const wM = M(0xffffff, { r: .9, map: factoryWall(c, [5, 1]) });
    S.add(plane(c, 15.8, H, wM, 0, H / 2, -5.8, 0)); S.add(plane(c, 15.8, H, wM, 0, H / 2, 5.8, Math.PI)); S.add(plane(c, 11.6, H, wM, 8.0, H / 2, 0, -Math.PI / 2)); S.add(plane(c, 11.6, 1.2, wM, -8.0, .6, 0, Math.PI / 2)); S.add(plane(c, 11.6, 1.0, wM, -8.0, H - .5, 0, Math.PI / 2)); S.add(plane(c, 3.8, 2.8, wM, -8.0, 2.6, -3.9, Math.PI / 2)); S.add(plane(c, 3.8, 2.8, wM, -8.0, 2.6, 3.9, Math.PI / 2));
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(15.8, 11.6), M(0x263238, { r: 1 })); ce.rotation.x = Math.PI / 2; ce.position.y = H; S.add(ce);
    /* 서쪽 창: 햇빛 */
    const X = new THREE.Group(); P.add(X); X.add(skySphere(c, c.ctex(64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#64b5f6'); gr.addColorStop(.5, '#e3f2fd'); gr.addColorStop(1, '#9e9e9e'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }), 60));
    S.add(at(box(.05, 2.8, 4.0, M(0xe3f2fd, { t: true, op: .15 })), -8.0, 2.6, 0)); for (const z of [-2, 0, 2]) S.add(at(box(.15, 2.8, .12, M(0x546e7a)), -7.95, 2.6, z));
    const sunL = new THREE.DirectionalLight(0xfff3d0, .9); sunL.position.set(-20, 10, 0); P.add(sunL); r.sunBeam = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 1, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff8e1, transparent: true, opacity: .1, depthWrite: false })); r.sunBeam.rotation.z = Math.PI / 2; r.sunBeam.scale.y = 3; r.sunBeam.position.set(-6.4, 2.2, 0); P.add(r.sunBeam);
    const sn = new THREE.Group(); sn.position.set(-6.6, 0, .8); P.add(sn); sn.add(at(cyl(.08, .1, 1.6, M(0x546e7a), 8), 0, .8, 0)); sn.add(at(box(.5, .5, .2, M(0x263238)), 0, 1.8, 0)); r.senM = M(0x550000, { e: 0xff1744, ei: .8 }); sn.add(at(sph(.08, r.senM, 8), 0, 2.15, 0)); r.lensM = put(sn, at(cyl(.3, .3, .04, M(0xb3e5fc, { t: true, op: .7 }), 20), .6, 1.8, 0)); r.lensM.rotation.z = Math.PI / 2; r.lensM.visible = false; r.focus = sprite(c, glowTex(c, '255,240,180'), .5, 0); r.focus.position.set(.05, 1.8, 0); sn.add(r.focus);
    col(-6.6, .8, .5); obj('sensor', sn, [-5.2, .8], '창가 빛 센서', 2.0);
    /* 소화기 보관함(서쪽 벽 남쪽) */
    const eb = new THREE.Group(); eb.position.set(-7.75, 0, 4.6); eb.rotation.y = Math.PI / 2; P.add(eb); eb.add(at(box(1.0, 1.6, .4, M(0xc62828, { r: .5 })), 0, 1.4, 0)); r.ebDoor = new THREE.Group(); r.ebDoor.position.set(-.5, 0, .21); eb.add(r.ebDoor); r.ebDoor.add(at(box(.98, 1.5, .04, M(0xe3f2fd, { t: true, op: .5 })), .49, 1.4, 0)); r.extM = at(cyl(.15, .15, .7, M(0xd32f2f, { r: .4 }), 12), 0, 1.25, 0); eb.add(r.extM); const ebl = label(c, .9, .2, '소화기', '#ffffff', '#c62828', 30); ebl.position.set(0, 2.32, .21); eb.add(ebl);
    obj('ext', eb, [-6.4, 4.6], '소화기 보관함', 2.0);
    /* 불붙은 나무 상자(북쪽 문 앞) */
    const cr = new THREE.Group(); cr.position.set(FX, 0, FZ); P.add(cr); for (let i = 0; i < 3; i++) { const b = at(box(1.1, .9, 1.0, M(0x8d6e63, { r: .9 })), (i - 1) * .9, .45 + (i === 1 ? .9 : 0), 0); cr.add(b); } r.charM = M(0x3e2723, { r: 1 }); cr.add(at(box(2.8, .05, 1.4, r.charM), 0, .02, 0)); r.fire = fireFx(c, P, 14, FX, FZ, 1.8); col(FX, FZ, 1.6); obj('fire', cr, [FX + 1.4, FZ + 2.2], '불붙은 나무 상자', 2.6);
    r.foam = []; const foT = glowTex(c, '255,255,255'); for (let i = 0; i < 16; i++) { const s = sprite(c, foT, .7, 0, false); P.add(s); r.foam.push(s); }
    /* 촛불 실험대(동쪽) */
    const cb = new THREE.Group(); cb.position.set(6.8, 0, -1.6); cb.rotation.y = -Math.PI / 2; P.add(cb); cb.add(at(box(3.0, 1.0, 1.0, M(0x37474f, { r: .5 })), 0, .5, 0)); cb.add(at(box(3.1, .06, 1.1, M(0x263238)), 0, 1.03, 0)); r.flm = []; for (const [x, sc] of [[-.6, .5], [.6, 1]]) { cb.add(at(cyl(.06, .06, .3, M(0xfff8e1), 10), x, 1.2, 0)); const f = sprite(c, glowTex(c, '255,180,60'), .25, 1); f.position.set(x, 1.42, 0); cb.add(f); r.flm.push(f); const jar = at(cyl(.18 * sc + .1, .18 * sc + .1, .5 * sc + .2, M(0xe3f2fd, { t: true, op: .3 }), 16), x, 1.06 + (.5 * sc + .2) / 2, 0); cb.add(jar); }
    col(6.8, -1.6, 1.2); obj('candle', cb, [5.2, -1.6], '촛불 실험대', 2.0);
    /* 비상 샤워·세척대·공구 */
    const shw = new THREE.Group(); shw.position.set(3.0, 0, -5.4); P.add(shw); shw.add(at(cyl(.06, .06, 3.0, M(0x43a047), 8), 0, 1.5, 0)); shw.add(at(cyl(.35, .2, .2, M(0x43a047), 14), 0, 3.0, .3)); const shl = label(c, 1.2, .26, '비상 샤워', '#43a047', '#ffffff', 26); shl.position.set(0, 2.2, .08); shw.add(shl); obj('shower', shw, [3.0, -4.0], '비상 샤워', 1.8);
    const sk = new THREE.Group(); sk.position.set(7.2, 0, 3.4); sk.rotation.y = -Math.PI / 2; P.add(sk); sk.add(at(box(2.2, 1.0, .9, M(0xeceff1)), 0, .5, 0)); col(7.2, 3.4, 1.0); obj('sink2', sk, [5.8, 3.4], '세척대', 1.8);
    const tl = new THREE.Group(); tl.position.set(1.0, 0, 5.2); P.add(tl); tl.add(at(box(2.4, 1.0, .9, M(0x795548)), 0, .5, 0)); tl.add(at(box(.5, .3, .3, M(0xe53935)), -.6, 1.15, 0)); col(1.0, 5.2, 1.0); obj('tools2', tl, [1.0, 3.8], '실험 도구 상자', 1.8);
    /* 쓱싹이(불이 꺼지면 나와요) */
    r.sw = sweeper(c); r.sw.g.position.set(1.6, 0, -2.0); r.sw.g.visible = false; P.add(r.sw.g); const swH = new THREE.Group(); swH.position.set(1.6, 0, -2.0); P.add(swH); swH.add(hitBox(c, 1.2, 1, 1.2)); obj('sweeper', swH, [1.6, -.4], '청소 로봇 쓱싹이', 2.0);
    /* 문: 북쪽(창고), 남쪽(설계실) */
    r.dg = new THREE.Group(); r.dg.position.set(FX, 0, -5.75); P.add(r.dg); r.dg.add(at(box(2.4, 3.2, .1, M(0x263238)), 0, 1.6, 0)); r.dl = new THREE.Group(); r.dg.add(r.dl); r.dl.add(at(box(2.0, 3.0, .08, M(0x546e7a, { r: .4, m: .4 })), 0, 1.5, .06)); r.dl.add(at(box(2.0, .3, .09, new THREE.MeshBasicMaterial({ map: hazard(c, 3, 1) })), 0, .3, .07)); const dl = label(c, 2.0, .34, '🤖 로봇 창고', '#263238', '#ffab40', 28); dl.position.set(0, 3.42, .06); r.dg.add(dl); obj('door', r.dg, [FX + 1.8, -4.6], '비례식 자물쇠 문', 2.4);
    const bk = new THREE.Group(); bk.position.set(5.6, 0, 5.75); bk.rotation.y = Math.PI; P.add(bk); bk.add(at(box(2.2, 3.0, .1, M(0x546e7a)), 0, 1.5, 0)); const bkl = label(c, 1.4, .3, '설계실', '#263238', '#9fd8ff', 28); bkl.position.set(0, 3.2, .06); bk.add(bkl); obj('back', bk, [5.6, 4.4], '설계실로 가는 문', 2.0);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    back(a) { a.toast('설계실로 가요.', 900); setTimeout(() => a.goRoom(0), 400); },
    sensor(a, sel) {
      if (a.flag('sensor')) { a.toast('빛 센서에 초록 불이 켜져 있어요.', 1200); return; }
      if (sel === 'lens') { a.take('lens'); a.setFlag('sensor'); a.done('sensor'); const r = a.refsOf(1); if (r) r.sT = 0; a.good(); a.toast('🔍 볼록 렌즈로 햇빛을 한 점에 모았더니 센서에 초록 불! 소화기 보관함이 열렸어요!', 3000); return; } if (sel) { a.wrongItem(); return; }
      a.look('☀️ 창가 빛 센서', '<p>창문으로 햇빛이 들어오지만 센서에 닿는 빛이 너무 약해요.</p><div class="paper">“빛을 <b>한곳에 모으면</b> 소화기 보관함이 열립니다.”</div>');
    },
    ext(a, sel) {
      if (a.flag('ext')) { a.toast('소화기 보관함은 비었어요.', 1200); return; } if (sel) { a.wrongItem(); return; }
      if (!a.flag('sensor')) { a.toast('소화기 보관함이 잠겨 있어요. “빛 센서와 연결됨”이라고 적혀 있어요.', 2200); return; }
      a.setFlag('ext'); a.done('ext'); a.give('extinguisher', '불을 끌 때 써요. 안전핀을 뽑고 불 아래쪽을 향해 뿌려요.');
    },
    fire(a, sel) {
      if (a.flag('fire')) { a.toast('불이 완전히 꺼졌어요. 휴~', 1200); return; }
      if (sel !== 'extinguisher') { if (sel) { a.wrongItem(); return; } a.toast('🔥 불이 붙어서 가까이 갈 수 없어요! 불을 끌 도구가 필요해요.', 2400); return; }
      a.lock({ type: 'quiz', title: '🧯 불 끄기', intro: '<p>소화기를 들고 안전핀을 뽑았어요! 불을 끄는 원리를 맞혀야 제대로 뿌릴 수 있어요.</p>', qs: [['소화기 가루나 모래로 불을 덮으면 불이 꺼지는 까닭은?', ['탈 물질이 늘어나서', '산소가 차단되어서', '온도가 올라가서'], 1], ['가스레인지 불을 끌 때 <b>중간 밸브를 잠그는 것</b>은 어떤 조건을 없앤 걸까요?', ['탈 물질', '산소', '발화점 이상의 온도'], 0]],
        ok: '치이익—! 하얀 가루가 불을 덮었어요. 불이 꺼졌어요!', onSolve: () => { a.setFlag('fire'); a.done('fire'); const r = a.refsOf(1); if (r) r.fT = 0; a.take('extinguisher');
          setTimeout(() => a.look('🤖 수상한 그림자의 정체!', '<div class="paper" style="line-height:1.8">연기가 걷히자 실험대 밑에서 동그란 청소 로봇이 쪼르르 나와요. 등의 빨간 불이 깜빡깜빡 — 바로 그 그림자예요!<br>화면에 글씨가 떠요: <i>“삐빅! 저는 청소 로봇 <b>쓱싹이</b>. 나무 상자에 불이 붙은 걸 보고 제가 <b>비상 정지 단추</b>를 눌렀어요. 불이 공장 전체로 번지지 않게요! 그래서 문이 모두 잠긴 거예요. 놀라게 해서 미안해요.”</i><br>쓱싹이가 가슴 칸을 열자 <b>빨간 칩</b>이 있어요. <i>“불 속에서 이것만은 꼭 지켰어요!”</i></div>', 'sweeper'), 2600);
          setTimeout(() => a.give('chip2', '칩 뒷면에 숫자 <b>8</b>이 있어요.'), 3000); } });
    },
    sweeper(a) { if (!a.flag('fire')) { a.toast('실험대 밑이 연기로 자욱해요.', 1400); return; } a.toast('쓱싹이: “삐빅! 창고의 R-6을 깨우면 큰 문을 열 수 있어요!”', 2200); },
    candle(a, sel) {
      if (a.flag('candle')) { a.look('📝 실험 기록', '<div class="paper">“로봇 <b>3대</b>를 만드는 데 나사가 <b>12개</b> 필요했다. 로봇 <b>5대</b>를 만들려면 나사가 몇 개 필요할까? 그 수가 창고 문 비밀번호!”</div>', 'ratio'); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'quiz', title: '🕯️ 촛불 실험대', intro: '<p>크기가 같은 초 두 개에 <b>작은 병</b>과 <b>큰 병</b>을 덮었어요.</p>', qs: [['어느 초가 더 오래 탈까요?', ['작은 병을 덮은 초', '큰 병을 덮은 초', '똑같다'], 1], ['그 까닭은?', ['큰 병 안에 산소가 더 많아서', '큰 병이 더 무거워서', '작은 병이 더 차가워서'], 0]],
        ok: '실험대 서랍이 열렸어요! 실험 기록 쪽지가 있어요.', onSolve: () => { a.setFlag('candle'); a.done('candle'); setTimeout(() => a.look('📝 실험 기록', '<div class="paper">“로봇 <b>3대</b>를 만드는 데 나사가 <b>12개</b> 필요했다. 로봇 <b>5대</b>를 만들려면 나사가 몇 개 필요할까? 그 수가 창고 문 비밀번호!”</div>', 'ratio'), 1300); } });
    },
    door(a, sel) {
      if (a.flag('door2')) { a.toast('로봇 창고로 가요.', 900); setTimeout(() => a.goRoom(2), 400); return; } if (sel) { a.wrongItem(); return; }
      if (!a.flag('fire')) { a.toast('🔥 문 앞에 불이 붙어 있어서 다가갈 수 없어요!', 2000); return; }
      a.lock({ type: 'number', title: '🚪 비례식 자물쇠 문', intro: '<div class="paper" style="text-align:center;font-size:24px">3 : 12 = 5 : □</div>', placeholder: '□', max: 3, answer: '20', wrong: v => { const s = String(v).trim(); return s === '14' ? '12 − 3 = 9를 더한 게 아니에요. 12는 3의 몇 배일까요?' : s === '60' ? '5에 12를 곱했어요. 3 : 12처럼 4배!' : null; },
        ok: '딸깍! 문이 열렸어요. 로봇 창고로!', onSolve: () => { a.setFlag('door2'); a.done('door'); setTimeout(() => a.goRoom(2), 1300); } });
    },
    shower(a) { a.toast('몸에 불이 붙거나 약품이 묻었을 때 쓰는 비상 샤워예요.', 1800); },
    sink2(a) { a.toast('실험 도구를 씻는 세척대예요.', 1300); },
    tools2(a) { a.toast('비커, 집기병, 성냥… 실험 도구가 가득해요.', 1500); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); if (!r || !r.P) return;
    const out = a.flag('fire'); if (out && r.fT === undefined) r.fT = 9; if (r.fT !== undefined) r.fT += dt; const k = out ? 1 - sm(r.fT, 0, 1.6) : 1; fireStep(r.fire, tt, k);
    r.foam.forEach((s, i) => { if (!out || r.fT > 4) { s.material.opacity = 0; return; } const q = ((r.fT * 1.5 + i / 16) % 1); s.position.set(FX + 2.6 - q * 2.6 + Math.sin(i) * .3, 1.4 - q * .8 + Math.cos(i * 2) * .2, FZ + 2.0 - q * 2.0); s.material.opacity = .7 * (1 - q) * (1 - sm(r.fT, 2.5, 4)); s.scale.setScalar(.4 + q * 1.2); });
    r.flm.forEach((f, i) => f.scale.setScalar(.25 * (.8 + .25 * Math.sin(tt * 13 + i)) * (a.flag('candle') && i === 0 ? .2 : 1)));
    if (a.flag('sensor')) { r.senM.emissive.setHex(0x00e676); r.lensM.visible = true; r.focus.material.opacity = .6 + .3 * Math.sin(tt * 6); if (r.sT === undefined) r.sT = 9; r.sT += dt; r.ebDoor.rotation.y = -1.5 * sm(r.sT, .5, 1.5); } r.extM.visible = !a.flag('ext');
    const S2 = r.sw; if (out) { S2.g.visible = true; const t = r.fT; const u = sm(t, 2.0, 4.0); S2.g.position.set(1.6 - (1 - u) * 1.2, 0, -2.0 + Math.sin(tt * 2) * .05 * u); S2.g.rotation.y = Math.sin(tt * 1.4) * .5; S2.brush.rotation.y += dt * 10; S2.bulb.emissiveIntensity = Math.max(0, Math.sin(tt * 6)) * 1.5; S2.head.rotation.z = Math.sin(tt * 3) * .15; }
    if (a.flag('door2')) { if (r.dT === undefined) r.dT = 0; r.dT += dt; r.dl.position.x = 2.2 * sm(r.dT, 0, 1.2); }
  },
};

/* ===================== 방 3: 로봇 창고 ===================== */
const RX = 0, RZ = -6.0;
const room3 = {
  id: 'hangar', far: 600, name: '로봇 창고',
  bounds: { type: 'rect', hw: 14.0, hd: 10.0 },
  start: { x: 9.6, z: 8.4, yaw: .75 },
  bg: 0x0e1218, exposure: 1.15, models: ['forklift'], decoys: ['fork', 'crane', 'bigdoor'],
  sparkY: { parts: 2.0, tank: 2.6, robot: 5.0, plate: 4.8, back: 2.8 },
  intro: '🤖 <b>로봇 창고</b><br>천장이 아득히 높은 격납고! 한가운데 <b>집채만 한 로봇 R-6</b>이 무릎을 꿇고 잠들어 있어요. 저 로봇이 깨어나면… 무섭지 않을까요?',
  hints: ['서쪽 <b>부품 통</b>에서 원기둥 모양만 고르면 <b>에너지 코어</b>가 나와요. 동쪽 <b>생태 수조</b>도 살펴봐요.', '에너지 코어를 골라 <b>R-6</b>에게 써요. 생태 수조는 먹히는 쪽부터 먹이 사슬 차례로 이어요. 칩 세 개의 숫자를 가슴판 그림 순서대로 넣어요.', '원기둥: <b>음료 캔·두루마리 휴지·원통 건전지</b>. 먹이 사슬: 벼 → 메뚜기 → 개구리 → 뱀 → 매. 가슴판: 🟦 5 · 🟥 8 · 🟩 3 → <b>583</b>.'],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; setSeed(6601);
    const r = { P, camR: c.camera }; const S = new THREE.Group(); const H = 13;
    r.hemi = new THREE.HemisphereLight(0xdfe8ff, 0x2a2f38, .6); P.add(r.hemi); P.add(new THREE.AmbientLight(0x50607a, .35));
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(30, 22), M(0xffffff, { r: .8, map: concreteTex(c, [8, 6]) })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const hz = new THREE.MeshBasicMaterial({ map: hazard(c, 8, 1) }); for (const [w, x, z, ry] of [[10, RX, RZ + 4.2, 0], [10, RX, RZ - 2.6, 0]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, .4), hz); p.rotation.x = -Math.PI / 2; p.rotation.z = ry; p.position.set(x, .01, z); S.add(p); }
    const wM = M(0xffffff, { r: .9, map: c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#78909c'; g.fillRect(0, 0, w, h); g.fillStyle = '#607d8b'; for (let x = 0; x < w; x += 16) g.fillRect(x, 0, 6, h); }, [8, 3]) });
    S.add(plane(c, 22, H, wM, -15, H / 2, 0, Math.PI / 2)); S.add(plane(c, 22, H, wM, 15, H / 2, 0, -Math.PI / 2)); S.add(plane(c, 30, H, wM, 0, H / 2, 11, Math.PI)); S.add(plane(c, 9, H, wM, -10.5, H / 2, -11, 0)); S.add(plane(c, 9, H, wM, 10.5, H / 2, -11, 0)); S.add(plane(c, 12, H - 8, wM, 0, 8 + (H - 8) / 2, -11, 0));
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(30, 22), M(0x37474f, { r: 1 })); ce.rotation.x = Math.PI / 2; ce.position.y = H; S.add(ce); for (let x = -12; x <= 12; x += 4) S.add(at(box(.4, .6, 22, M(0x455a64, { m: .4 })), x, H - .4, 0));
    for (const [x, z] of [[-8, -3], [8, -3], [-8, 5], [8, 5], [0, 2]]) { S.add(at(cyl(.6, .9, .4, M(0x263238), 16), x, H - 1.2, z)); const L = new THREE.PointLight(0xfff3e0, 22, 26, 1.2); L.position.set(x, H - 1.8, z); P.add(L); }
    /* 큰 철문(북쪽, 위로 말려 올라가요) + 바깥 노을 */
    r.door = new THREE.Group(); r.door.position.set(0, 0, -10.9); P.add(r.door); for (let i = 0; i < 10; i++) r.door.add(at(box(12, .78, .2, M(i % 2 ? 0x90a4ae : 0x78909c, { m: .4, r: .5 })), 0, .4 + i * .8, 0)); const dlb = label(c, 4.0, .6, '🚪 출구 — R-6 전용', '#ffc107', '#212121', 34); dlb.position.set(0, 8.8, .12); P.add(dlb); dlb.position.z = -10.85;
    const out = new THREE.Group(); P.add(out); out.add(skySphere(c, c.ctex(64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3a2a6a'); gr.addColorStop(.38, '#ff8a65'); gr.addColorStop(.5, '#ffcc80'); gr.addColorStop(.52, '#6d8a5a'); gr.addColorStop(1, '#3a4a30'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }), 80)); const og = new THREE.Mesh(new THREE.PlaneGeometry(80, 50), M(0xffffff, { r: 1, map: noiseTex(c, [16, 10], [104, 140, 80], 18, 2200, 3) })); og.rotation.x = -Math.PI / 2; og.position.set(0, -.02, -36); out.add(og); const mt = mountainRing(c, 70, 14, ['#5a4a7a', '#3a3050'], 41); mt.position.y = 4; out.add(mt);
    r.kids = []; for (let i = 0; i < 8; i++) { const p = person(c, { top: [0xe53935, 0x1e88e5, 0x43a047, 0xffb300, 0x8e24aa, 0x00897b, 0xf06292, 0x3949ab][i], bot: 0x37474f, hair: [0x3e2723, 0x212121, 0x5d4037][i % 3], s: .82, cap: i % 3 === 0 ? 0xffc107 : null }); p.g.position.set(-5 + i * 1.4, 0, -19 - (i % 2)); out.add(p.g); r.kids.push(p); } r.boss = person(c, { top: 0xff7043, bot: 0x455a64, hair: 0xe0e0e0, grey: true, glasses: true }); r.boss.g.position.set(6.5, 0, -18); out.add(r.boss.g); r.boss.g.rotation.y = 0;
    /* 거대 로봇 R-6(무릎 꿇은 자세) */
    r.R = giantRobot(c); r.R.g.position.set(RX, 0, RZ); P.add(r.R.g); r.R.g.scale.setScalar(1.15); col(RX - 2, RZ, 2.4); col(RX + 2, RZ, 2.4); col(RX, RZ - 1.5, 2.4);
    const rH = new THREE.Group(); rH.position.set(RX, 0, RZ + 1.2); P.add(rH); rH.add(hitBox(c, 5, 6, 2)); obj('robot', rH, [RX, RZ + 4.0], '거대 로봇 R-6', 3.2);
    const pH = new THREE.Group(); pH.position.set(RX, 0, RZ + 1.6); P.add(pH); put(pH, hitBox(c, 1.6, 1.2, .4)).position.y = 3.6; obj('plate', pH, [RX + 1.6, RZ + 4.0], 'R-6 가슴판', 3.2);
    /* 크레인(움직여요) */
    r.cr = crane(c, 20); r.cr.g.position.set(-6, H - 1.6, 0); P.add(r.cr.g); obj('crane', r.cr.g, [-6, 2], '천장 크레인', 3);
    /* 부품 통(서쪽) */
    const pb = new THREE.Group(); pb.position.set(-12.4, 0, 3.6); pb.rotation.y = Math.PI / 2; P.add(pb); for (let i = 0; i < 3; i++) { pb.add(at(box(1.6, 1.0, 1.2, M([0x1e88e5, 0xffc107, 0x43a047][i], { r: .5 })), -1.8 + i * 1.8, .5, 0)); } pb.add(at(cyl(.12, .12, .3, M(0xb0bec5, { m: .6 }), 10), -1.8, 1.15, 0)); pb.add(at(sph(.12, M(0xce93d8, { t: true, op: .7 }), 10), -1.5, 1.1, .2)); pb.add(at(new THREE.Mesh(new THREE.ConeGeometry(.15, .3, 10), M(0xff7043)), 0, 1.15, 0)); pb.add(at(cyl(.14, .14, .2, M(0xffffff), 12), .3, 1.1, -.2)); pb.add(at(cyl(.06, .06, .25, M(0x212121), 10), 1.8, 1.12, 0)); pb.add(at(box(.18, .18, .18, M(0xffffff)), 2.1, 1.1, .2));
    r.coreBox = new THREE.Group(); r.coreBox.position.set(0, 0, 1.2); pb.add(r.coreBox); r.coreBox.add(at(box(1.0, .7, .7, M(0x263238, { m: .5 })), 0, .35, 0)); r.coreLid = new THREE.Group(); r.coreLid.position.set(0, .7, -.35); r.coreBox.add(r.coreLid); r.coreLid.add(at(box(1.02, .08, .72, M(0x37474f)), 0, .04, .36)); const cbl = label(c, 1.4, .26, '에너지 코어', '#263238', '#80deea', 26); cbl.position.set(0, .45, .36); r.coreBox.add(cbl);
    col(-12.4, 1.8, 1.0); col(-12.4, 3.6, 1.0); col(-12.4, 5.4, 1.0); col(-11.2, 3.6, .6); obj('parts', pb, [-10.4, 3.6], '부품 통', 2.4);
    /* 생태 수조(동쪽) */
    const tk = new THREE.Group(); tk.position.set(12.8, 0, 2.6); tk.rotation.y = -Math.PI / 2; P.add(tk); tk.add(at(box(4.0, .9, 1.6, M(0x5d4037)), 0, .45, 0)); tk.add(at(box(3.9, 1.8, 1.5, M(0xb3e5fc, { t: true, op: .25, r: .05 })), 0, 1.8, 0)); tk.add(at(box(3.8, .4, 1.4, M(0x6d8a5a)), 0, 1.1, 0)); for (let i = 0; i < 12; i++) { const gs = at(box(.05, .4 + rr() * .4, .05, M(0x7cb342)), -1.7 + rr() * 3.4, 1.4, -.5 + rr()); tk.add(gs); }
    r.frog = at(sph(.14, M(0x43a047), 10), 0, 1.4, .2); tk.add(r.frog); r.bug = at(sph(.06, M(0x9ccc65), 8), 1, 1.5, 0); tk.add(r.bug); const tkl = label(c, 2.4, .32, '🐸 생태 수조', '#ffffff', '#2e7d32', 28); tkl.position.set(0, 2.9, .76); tk.add(tkl);
    col(12.8, 1.0, 1.1); col(12.8, 2.6, 1.1); col(12.8, 4.2, 1.1); obj('tank', tk, [10.8, 2.6], '생태 수조', 2.4);
    /* 지게차·쌓인 상자 */
    const fk = forklift(c); fk.position.set(8.6, 0, -6.4); fk.rotation.y = -.6; P.add(fk); col(8.6, -6.4, 1.4); obj('fork', fk, [7.0, -4.6], '지게차', 2.2);
    for (const [x, z, n] of [[-11, -7, 3], [-9.4, -8.4, 2], [11.6, 7.8, 2], [-11.8, 8.4, 3]]) { for (let i = 0; i < n; i++) S.add(at(box(1.4, 1.2, 1.4, M(0x8d6e63, { r: .9 })), x + (i % 2) * .2, .6 + i * 1.2, z)); col(x, z, 1.0); }
    const dH = new THREE.Group(); dH.position.set(0, 0, -10.6); P.add(dH); dH.add(hitBox(c, 12, 4, .4)); obj('bigdoor', dH, [0, -8.0], '큰 철문', 2.6);
    /* 문(남쪽: 연소 실험실) */
    const bk = new THREE.Group(); bk.position.set(10.4, 0, 10.9); bk.rotation.y = Math.PI; P.add(bk); bk.add(at(box(2.4, 3.2, .1, M(0x546e7a)), 0, 1.6, 0)); const bkl = label(c, 1.8, .3, '연소 실험실', '#263238', '#ffab40', 28); bkl.position.set(0, 3.4, .06); bk.add(bkl); obj('back', bk, [10.4, 9.2], '연소 실험실로 가는 문', 2.0);
    r.sw = sweeper(c); r.sw.g.position.set(7.0, 0, 5.0); P.add(r.sw.g);
    r.water = []; const wT = glowTex(c, '200,230,255'); for (let i = 0; i < 20; i++) { const s = sprite(c, wT, .5, 0, false); P.add(s); r.water.push(s); }
    r.fade = fader(c); P.add(r.fade); r.conf = confetti(c, 160); r.conf.g.visible = false; P.add(r.conf.g);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    back(a) { if (a.flag('exit')) return; a.toast('연소 실험실로 가요.', 900); setTimeout(() => a.goRoom(1), 400); },
    parts(a, sel) {
      if (a.flag('parts')) { a.toast('부품 통 옆 코어 상자는 비었어요.', 1300); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'pick', title: '🧰 부품 통', intro: '<div class="paper">“에너지 코어 상자는 <b>원기둥 모양</b> 부품을 모두 넣어야 열린다.”</div><p class="small">원기둥: 두 밑면이 서로 평행하고 합동인 원, 옆면은 굽은 면</p>', items: PARTS.map(([k, n, e]) => ({ k, n, e })), need: ['can', 'roll', 'battery'],
        ok: '치익~ 코어 상자가 열리고 푸른 에너지 코어가 빛나요!', onSolve: () => { a.setFlag('parts'); a.done('parts'); a.give('core', '로봇의 에너지원이에요. 푸르게 빛나요.'); } });
    },
    tank(a, sel) {
      if (a.flag('tank')) { a.toast('수조 속 생물들이 평화로워 보여요.', 1300); return; } if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'order', title: '🐸 생태 수조', intro: '<div class="paper">“먹고 먹히는 관계를 <b>먹히는 쪽부터</b> 차례로 이어라.”</div>', items: FOOD.map(([k, n, e]) => ({ k, n, e })), order: FOOD.map(f => f[0]),
        ok: '수조 아래 서랍이 열렸어요! 초록 칩이 있어요.', onSolve: () => { a.setFlag('tank'); a.done('tank'); a.give('chip3', '칩 뒷면에 숫자 <b>3</b>이 있어요.'); } });
    },
    robot(a, sel) {
      if (a.flag('core')) { a.toast(a.flag('exit') ? 'R-6이 깨어났어요!' : 'R-6 가슴판의 칩 칸 세 개가 깜빡여요. 칩 숫자를 넣어요!', 1800); return; }
      if (sel === 'core') { a.take('core'); a.setFlag('core'); a.done('robot'); a.toast('에너지 코어를 끼웠어요! 우우웅… R-6 가슴에서 푸른 빛이!', 2400); return; } if (sel) { a.wrongItem(); return; }
      a.look('🤖 거대 로봇 R-6', '<div class="paper">높이가 3층 건물만 한 로봇이 무릎을 꿇고 잠들어 있어요. 빨간 몸, 커다란 손… 한쪽 팔 끝에 이상한 <b>노란 통</b>이 달려 있어요.<br>가슴 한가운데 <b>에너지 코어 자리</b>가 비어 있고, 그 위로 🟦 🟥 🟩 <b>칩 칸</b> 세 개가 있어요.</div><p class="small">무시무시한 전투 로봇일까요?</p>', 'robot0');
    },
    plate(a, sel) {
      if (a.flag('exit')) return; if (sel) { a.wrongItem(); return; }
      if (!a.flag('core')) { a.toast('가슴판이 깜깜해요. 먼저 <b>에너지 코어</b>를 넣어야 해요.', 1800); return; }
      const n = ['chip1', 'chip2', 'chip3'].filter(k => a.has(k)).length;
      a.lock({ type: 'number', title: '🤖 R-6 가슴판', intro: `<div class="paper" style="text-align:center;font-size:32px">🟦 🟥 🟩</div><p class="small">“칩 뒷면의 숫자를 그림 순서대로.” · 가진 칩 ${n}/3 (소지품을 눌러 숫자 확인)</p>`, placeholder: '세 자리', max: 3, answer: '583', wrong: v => (String(v).trim() === '16' ? '더하지 말고 차례로 늘어놓아요.' : null),
        ok: '삐빅— 시동 완료! R-6이 깨어나요!', onSolve: () => { a.setFlag('exit'); a.done('plate'); const r = a.refsOf(2); if (r) r.eT = 0; } });
    },
    fork(a) { a.toast('무거운 상자를 옮기는 지게차예요. 열쇠가 없어요.', 1500); },
    crane(a) { a.toast('천장 크레인이 혼자 상자를 옮기고 있어요. 공장 자동 운전 중!', 1800); },
    bigdoor(a) { a.toast('커다란 철문이에요. “R-6 전용 출구” — 사람 힘으로는 열 수 없어요.', 1800); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(2); if (!r || !r.P) return; const S = a.S || {}; const live = !!(S.started && !S.won && S.room === 2);
    r.cr.trolley.position.z = Math.sin(tt * .25) * 7; r.cr.g.position.x = -6 + Math.sin(tt * .12) * 4; r.frog.position.y = 1.4 + Math.abs(Math.sin(tt * 2)) * .15; r.bug.position.x = 1 + Math.sin(tt * 3) * .4;
    if (a.flag('parts')) r.coreLid.rotation.x = Math.max(-1.6, r.coreLid.rotation.x - dt * 2);
    const sw = r.sw; if (!a.flag('exit')) { const ph = tt * .3; sw.g.position.set(7 + Math.cos(ph) * 2.5, 0, 4 + Math.sin(ph) * 2.0); sw.g.rotation.y = -ph; } sw.brush.rotation.y += dt * 10; sw.bulb.emissiveIntensity = Math.max(0, Math.sin(tt * 6)) * 1.5;
    const R = r.R; const core = a.flag('core'); R.coreM.emissiveIntensity = core ? 1.4 + Math.sin(tt * 3) * .4 : .05;
    /* 무릎 꿇은 기본 자세 */
    const kneel = 1 - (a.flag('exit') ? sm(r.eT || 0, 3.0, 6.0) : 0); R.hips.position.y = 3.4 - 1.6 * kneel; R.legs.forEach((l, i) => { l.th.rotation.x = -1.2 * kneel; l.kn.rotation.x = 1.9 * kneel; }); R.torso.rotation.x = .25 * kneel; R.head.rotation.x = .35 * kneel;
    if (!a.flag('exit')) { R.arms.forEach((ar, i) => { ar.sh.rotation.x = -.2; ar.el.rotation.x = -.3; }); R.visor.emissiveIntensity = core ? .3 + Math.sin(tt * 2) * .2 : .05; }
    else { if (r.eT === undefined) r.eT = 0; r.eT += dt; const t = r.eT;
      R.chipM.forEach((m, i) => m.emissiveIntensity = t > i * .4 ? 1.5 : .05); R.visor.emissiveIntensity = sm(t, 1.2, 2.0) * 2.5; R.lb2.visible = t > 6;
      if (live && t > 1.2 && !r.b1) { r.b1 = 1; a.beep(220, .4, 'sawtooth', .05); setTimeout(() => a.beep(330, .5, 'sawtooth', .05), 400); }
      if (t > 2.0 && !r.m1 && !modalOn()) { r.m1 = 1; a.toast('우우우웅— R-6의 눈에 불이 켜지고, 커다란 몸이 천천히 일어나요!', 2800); }
      /* 손바닥을 내밀어요 → 나를 태워요 */
      const reach = sm(t, 6.2, 8.0); R.arms[0].sh.rotation.x = -.2 - reach * .9; R.arms[0].el.rotation.x = -.3 - reach * .9; R.arms[0].sh.rotation.z = reach * .25;
      if (t > 7 && !r.m2) { r.m2 = 1; a.toast('R-6이 커다란 손바닥을 내밀어요. “삐빅! 타세요, 꼬마 엔지니어!”', 2800); }
      R.arms[1].sh.rotation.x = -.2 - sm(t, 9, 10) * 1.0; R.arms[1].el.rotation.x = -.3;
      const sp = t > 9.5 && t < 12.5; r.water.forEach((s, i) => { if (!sp) { s.material.opacity = 0; return; } const q = ((t * 1.6 + i / 20) % 1); s.position.set(RX + 2.6 + q * 4, 5 + q * 2 - q * q * 5, RZ + 2 - q * 8); s.material.opacity = .6 * (1 - q); s.scale.setScalar(.4 + q * 1.4); });
      if (t > 9.5 && !r.m3) { r.m3 = 1; a.toast('치이익— R-6 팔 끝 노란 통에서 물이 뿜어져 나와요! 혹시 남은 불씨까지 꼼꼼히!', 3000); }
      r.door.position.y = sm(t, 11, 14) * 8.5; if (live && t > 11 && t < 14 && Math.floor(t * 4) !== r.dr) { r.dr = Math.floor(t * 4); a.beep(70, .2, 'square', .03); }
      /* 카메라: 손바닥 위로 → 들려 올라가 → 문 밖으로 */
      if (t > 1.0 && !modalOn()) { const lift = sm(t, 8.2, 10.5) * 4.2; const fwd = sm(t, 14, 19); const x0 = r.x0 ?? (r.x0 = S.x ?? 1.6), z0 = r.z0 ?? (r.z0 = S.z ?? -2); const u = sm(t, 7.6, 8.4); const cx = x0 + (RX - 2.6 - x0) * u, cz = z0 + (RZ + 3.2 - z0) * u - fwd * 14; camApply(r, a, { x: cx, z: cz, yaw: u > .5 ? 0 + Math.sin(tt * .4) * .05 : Math.atan2(-(RX - cx), -(RZ - cz)), pitch: t < 8 ? .45 * sm(t, 1, 3) : .05 - fwd * .05 }, lift); R.g.position.z = RZ - fwd * 14; R.legs.forEach((l, i) => { l.th.rotation.x += fwd > 0 && fwd < 1 ? Math.sin(tt * 3 + i * Math.PI) * .3 : 0; }); }
      if (t > 16 && !r.m4) { r.m4 = 1; confBurst(r.conf, { x: 0, y: 4, z: -20 }, 4, 6); a.toast('노을 진 마당에서 캠프 친구들과 공장장 할머니가 손을 흔들어요! “R-6은 우리 공장 소방·구조 로봇이란다!”', 3600); }
      r.kids.forEach((p, i) => { p.arms[i % 2].rotation.x = -2.6 + Math.sin(tt * 6 + i) * .4; p.g.position.y = t > 15 ? Math.abs(Math.sin(tt * 5 + i)) * .12 : 0; }); r.boss.arms[1].rotation.x = -2.4 + Math.sin(tt * 4) * .3;
      confStep(r.conf, dt); fadeTo(r, sm(t, 20, 21.5)); if (t > 21.7 && !r.wonT) { r.wonT = 1; if (!(S && S.won)) a.win(); } }
    if (!a.flag('exit')) camApply(r, a, null);
  },
};

export default {
  id: 'g6-robot-3d', saveVer: 2, title: '멈춘 로봇 공장', emoji: '🤖', subtitle: '6학년 · 수학 · 과학', grade: 6, homeUrl: '../../', sparkles: true,
  theme: { gold: '#ffab40', night: '#121820', panel: 'rgba(20,28,40,.92)', box1: '#263238', box2: '#1b252c', line: 'rgba(255,171,64,.45)' },
  story: `<p>로봇 공학 캠프 견학 날, <b>R-6 로봇 공장</b>. 설계실을 구경하던 중 갑자기 <b>쾅!</b> 비상벨과 함께 정전, 모든 문이 잠겨 버렸어요.</p><p>유리창 너머 공장 바닥에는 <b>수상한 그림자</b>가 쪼르르 지나가고, 연소 실험실에서는 나무 상자에 <b>불</b>이 붙었대요. 창고에는 잠들어 있는 <b>거대 로봇 R-6</b>…</p><p><b>설계실 ↔ 연소 실험실 ↔ 로봇 창고</b>를 지나 R-6을 깨우고 공장 밖으로 나가요. 물건은 <b>골라서</b> 쓰거나 <b>두 개를 합칠</b> 수 있어요. 막히면 💡 힌트!</p>`,
  winText: `<p>R-6이 나를 손바닥에 태우고 큰 철문 밖으로 성큼성큼! 노을 진 마당에서 캠프 친구들이 환호해요. 🤖🌅</p><p>공장장 할머니: <i>“쌓기나무, 축척, 입체도형, 볼록 렌즈, 연소와 소화, 비례식, 원기둥, 먹이 사슬까지! R-6은 불을 끄고 사람을 구하는 로봇이란다. 그 첫 시동을 우리 꼬마 엔지니어가 걸었구나!”</i></p>`,
  titles: ['🏆 천재 로봇 엔지니어', '🔧 공장 구조대장', '🧯 침착한 소방관', '🤖 R-6의 친구'],
  items: {
    bpA: { n: '설계도 조각', e: '📄', d: '로봇 설계도의 왼쪽 조각이에요.' },
    bpB: { n: '설계도 조각', e: '📄', d: '로봇 설계도의 오른쪽 조각이에요.' },
    blueprint: { n: '로봇 설계도', e: '🗺️', d: '시동 코드 = 축척의 분모 × 2 (축척 1 : 50)' },
    chip1: { n: '파란 칩', e: '🟦', d: '칩 뒷면에 숫자 <b>5</b>가 있어요.' },
    lens: { n: '볼록 렌즈', e: '🔍', d: '가운데가 볼록해서 빛을 한곳에 모아요.' },
    extinguisher: { n: '소화기', e: '🧯', d: '불을 끌 때 써요.' },
    chip2: { n: '빨간 칩', e: '🟥', d: '칩 뒷면에 숫자 <b>8</b>이 있어요.' },
    core: { n: '에너지 코어', e: '🔋', d: '로봇의 에너지원이에요.' },
    chip3: { n: '초록 칩', e: '🟩', d: '칩 뒷면에 숫자 <b>3</b>이 있어요.' },
  },
  combos: [['bpA', 'bpB', 'blueprint', '두 조각을 맞추니 로봇 설계도가 완성됐어요!', a => a.note('blueprint', '🗺️ 로봇 설계도', blueprintSvg())]],
  rooms: [room1, room2, room3],
};
