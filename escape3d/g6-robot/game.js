/* 6학년 「멈춘 로봇 공장」 — 방 3개
   설계실(쌓기나무·비율과 축척·각기둥과 각뿔) → 연소 실험실(볼록 렌즈·연소와 소화·비례식) → 로봇 창고(원기둥·먹이사슬·메타 칩) */
import { woodTex, wallTex, makeDoor, openDoor, lampAt } from '../engine/kit.js';

function pendants(c, H, spots) { const { THREE, MD, at, cyl, M } = c; for (const [x, z] of spots) { let p = MD('pendant'); if (!p) { p = new THREE.Group(); p.add(at(cyl(.25, .35, .2, M(0x37474f)), 0, 0, 0)); } p.position.set(x, H - 1.0, z); c.scene.add(p); const L = new THREE.PointLight(0xfff1d0, 7, 7, 2); L.position.set(x, H - 1.3, z); c.scene.add(L); } }
const stackSvg = () => { const L = [[[0, 0], [1, 0], [2, 0], [0, 1], [1, 1]], [[0, 0], [1, 0], [0, 1]], [[0, 0]]]; return `<svg viewBox="0 0 300 110" style="width:100%;max-width:360px;display:block;margin:6px auto">${L.map((cells, i) => `<g transform="translate(${10 + i * 100},10)"><text x="0" y="12" font-size="13" font-family="Jua" fill="#ffc85a">${i + 1}층</text>${cells.map(([x, y]) => `<rect x="${x * 24}" y="${20 + y * 24}" width="22" height="22" fill="#90caf9" stroke="#1e3a5f"/>`).join('')}</g>`).join('')}</svg>`; };
const blueprintSvg = () => `<svg viewBox="0 0 320 150" style="width:100%;background:#0d3b66;border-radius:12px;border:3px solid #9fd8ff"><g stroke="#cfe9ff" fill="none" stroke-width="2"><rect x="130" y="20" width="60" height="40" rx="8"/><rect x="115" y="62" width="90" height="56" rx="8"/><line x1="140" y1="118" x2="140" y2="140"/><line x1="180" y1="118" x2="180" y2="140"/></g><text x="160" y="96" text-anchor="middle" fill="#ffe082" font-size="16" font-family="Jua">시동 코드 = 설계도 축척의 분모 × 2</text><text x="160" y="16" text-anchor="middle" fill="#cfe9ff" font-size="12" font-family="Jua">로봇 R-6 설계도 · 축척 1 : 50</text></svg>`;
const FOOD = [['rice', '벼', '🌾'], ['grass', '메뚜기', '🦗'], ['frog', '개구리', '🐸'], ['snake', '뱀', '🐍'], ['eagle', '매', '🦅']];

/* ---------- 방 1 : 설계실 ---------- */
const HW1 = 4.2, HD1 = 3.6, H1 = 3.2;
const room1 = {
  id: 'design', name: '설계실', bounds: { type: 'rect', hw: HW1, hd: HD1 }, start: { x: 0, z: 2.3, yaw: 0 }, backStart: { x: 1.6, z: -HD1 + 1.4, yaw: Math.PI }, bg: 0x0f1a2a, exposure: 1.15,
  models: ['workbench', 'shelf', 'safe', 'desk', 'chair', 'lamp', 'door'],
  decoys: ['chair'],
  intro: '📐 <b>설계실</b><br>공장 전기가 나가 모든 문이 잠겼어요! 로봇 설계도를 찾아 시동 코드를 알아내요.',
  hints: ['책장 쌓기나무는 층별 그림을 보고 모두 더해요. 책상 서랍은 축척 문제, 금고는 각기둥·각뿔의 면·모서리·꼭짓점 수를 짝지어요.', '설계도 조각 두 개를 소지품에서 차례로 누르면 합쳐져요. 완성된 설계도의 시동 코드를 문에 넣어요.', '쌓기나무 5+3+1 = <b>9</b>. 축척 1:50, 4 cm → <b>200</b> cm. 오각기둥 면 7, 사각뿔 모서리 8, 삼각기둥 꼭짓점 6. 문 = 50 × 2 = <b>100</b>.'],
  build(c) {
    const { THREE, scene, M, box, at, faceTo, ctex, rnd, MD, byName, col, obj } = c;
    const grid = ctex(256, 256, (g, w) => { g.fillStyle = '#16324f'; g.fillRect(0, 0, w, w); g.strokeStyle = '#2d5a86'; g.lineWidth = 2; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32, w); g.moveTo(0, i * 32); g.lineTo(w, i * 32); g.stroke(); } }, [6, 6]);
    c.rectRoom({ hw: HW1, hd: HD1, h: H1, floor: woodTex(ctex, rnd, 210), wall: wallTex(ctex, rnd, '#1e3a5f', '#13263f', '#37474f'), ceil: grid });
    scene.add(new THREE.HemisphereLight(0xb3d4ff, 0x1a1a2a, .7)); scene.add(new THREE.AmbientLight(0x304060, .35));
    const door = makeDoor(c, 1.6, -HD1 + .06, 1.6, 0, false); obj('door', door.d, [1.6, -HD1 + 1.1], '설계실 문');
    let wb = MD('workbench'), gears = null; if (wb) gears = byName(wb, 'gears'); else { wb = new THREE.Group(); wb.add(at(box(1.6, .9, .7, M(0x5d4037)), 0, .45, 0)); }
    faceTo(wb, -1.4, -HD1 + .45, -1.4, 0); scene.add(wb); obj('bench', wb, [-1.4, -HD1 + 1.5], '작은 로봇 작업대', 1.7); col(-2.1, -HD1 + .45, .5); col(-.7, -HD1 + .45, .5);
    let sh = MD('shelf'); if (!sh) { sh = new THREE.Group(); sh.add(at(box(1.9, 2.3, .45, M(0x4a2c1a)), 0, 1.15, 0)); }
    faceTo(sh, HW1 - .3, .4, 0, .4); scene.add(sh); obj('shelf', sh, [HW1 - 1.3, .4], '설계 책장', 1.8); col(HW1 - .3, -.3, .5); col(HW1 - .3, 1.1, .5);
    let dk = MD('desk'); if (!dk) { dk = new THREE.Group(); dk.add(at(box(1.8, .08, .85, M(0x7a4a2a)), 0, .78, 0)); }
    const dL = new THREE.PointLight(0xffe0a0, 4, 3.5, 2); dL.position.set(-.5, 1.3, 0); dk.add(dL);
    faceTo(dk, -HW1 + .5, .6, 0, .6); scene.add(dk); obj('desk', dk, [-HW1 + 1.5, .6], '설계 책상'); col(-HW1 + .5, 0, .55); col(-HW1 + .5, 1.2, .55);
    let ch = MD('chair'); if (ch) { faceTo(ch, -2.4, 2.0, -HW1, 2.0); scene.add(ch); obj('chair', ch, [-1.8, 2.0], '의자', 1.4); col(-2.4, 2.0, .3); }
    let sf = MD('safe'), sDoor = null; if (sf) sDoor = byName(sf, 'safe_door'); else { sf = new THREE.Group(); sf.add(at(box(.9, .9, .7, M(0x455a64, { m: .6 })), 0, .45, 0)); }
    faceTo(sf, HW1 - .6, HD1 - .6, 0, 0); scene.add(sf); obj('safe', sf, [HW1 - 1.5, HD1 - 1.4], '도형 금고', 1.7); col(HW1 - .6, HD1 - .6, .55);
    lampAt(c, -HW1 + .5, HD1 - .5, 7); lampAt(c, .2, -HD1 + .5, 5);
    return { door, gears, sDoor, sY: sDoor ? sDoor.rotation.y : 0 };
  },
  objects: {
    chair(a) { a.toast('바퀴 달린 의자가 빙글 돌아가요. 아무것도 없어요.'); },
    bench(a) { a.toast('작은 로봇 모형이 멈춰 있어요. “전기가… 없어… 큰 로봇을… 깨워 줘…”', 2800); },
    shelf(a) {
      if (a.flag('shelf')) return a.toast('책장에 설계 책들이 꽂혀 있어요.');
      a.lock({ type: 'number', title: '🧊 쌓기나무 책', intro: `책장의 상자 뚜껑에 쌓기나무 문제가 있어요.${stackSvg()}<div class="paper">층별로 위에서 내려다본 모양이에요. 쌓기나무는 <b>모두 몇 개</b>일까요?</div>`, placeholder: '개수', max: 3, answer: '9',
        ok: '상자가 열렸어요! 설계도 조각과 칩이 들어 있어요.', onSolve: () => { a.setFlag('shelf'); a.give('bpA', '로봇 설계도의 왼쪽 조각이에요.'); setTimeout(() => a.give('chip1', '칩 뒷면에 숫자가 있어요.'), 1500); } });
    },
    desk(a) {
      if (a.flag('desk')) return a.toast('책상 서랍은 비어 있어요.');
      a.lock({ type: 'number', title: '📏 설계 책상 서랍', intro: '<div class="paper">로봇 팔 설계도는 <b>축척 1 : 50</b>로 그렸어요. 설계도에서 팔 길이는 <b>4 cm</b>예요.<br>“실제 로봇 팔 길이(cm)를 쓰면 서랍이 열린다.”</div>', placeholder: '몇 cm?', max: 5, answer: '200', wrong: v => (String(v).trim() === '54' ? '더하는 게 아니라, 50배가 실제 길이예요!' : null),
        ok: '서랍이 열렸어요! 볼록 렌즈가 있어요.', onSolve: () => { a.setFlag('desk'); a.give('lens', '가운데가 볼록한 렌즈예요. 빛을 모을 수 있어요.'); } });
    },
    safe(a) {
      if (a.flag('safe')) return a.toast('금고는 비어 있어요.');
      a.lock({ type: 'match', title: '🔐 도형 금고', intro: '<div class="paper">“입체도형의 수를 맞게 짝지어라.”</div>', left: ['오각기둥의 면의 수', '사각뿔의 모서리의 수', '삼각기둥의 꼭짓점의 수'], right: ['6', '8', '7'], answer: [2, 1, 0],
        ok: '금고가 열렸어요! 설계도 조각이 들어 있어요.', onSolve: () => { a.setFlag('safe'); a.give('bpB', '로봇 설계도의 오른쪽 조각이에요.'); } });
    },
    door(a) {
      if (a.flag('door1')) return a.next();
      a.lock({ type: 'number', title: '🚪 설계실 문', intro: `<p>“로봇 시동 코드를 입력하세요.”</p>${a.has('blueprint') ? blueprintSvg() : '<p class="small">시동 코드는 로봇 설계도에 적혀 있대요.</p>'}`, placeholder: '숫자', max: 4, answer: '100', ok: '삐빅! 문이 열렸어요. 연소 실험실로!', onSolve: () => { a.setFlag('door1'); setTimeout(() => a.next(), 1300); } });
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(0); if (r.gears) r.gears.rotation.y += dt * .3; if (a.flag('safe') && r.sDoor) r.sDoor.rotation.y = Math.max(r.sY - 1.5, r.sDoor.rotation.y - dt * 1.5); if (a.flag('door1')) openDoor(r.door, dt); },
};

/* ---------- 방 2 : 연소 실험실 ---------- */
const HW2 = 4.4, HD2 = 3.8, H2 = 3.2;
const room2 = {
  id: 'fire', name: '연소 실험실', bounds: { type: 'rect', hw: HW2, hd: HD2 }, start: { x: 0, z: HD2 - 1.3, yaw: 0 }, backStart: { x: -1.6, z: -HD2 + 1.6, yaw: Math.PI }, bg: 0x1a1010, exposure: 1.15,
  models: ['burntable', 'beakerbench', 'extinguisher', 'crates', 'pendant', 'door'],
  intro: '🔥 <b>연소 실험실</b><br>앗, 문 앞 나무 상자에 불이 붙었어요! 안전하게 불을 끄고 나가야 해요.',
  hints: ['창가의 빛 센서에 설계실의 <b>볼록 렌즈</b>를 쓰면 햇빛이 모여 소화기 보관함이 열려요.', '소화기를 골라 불에 쓰면 소화 퀴즈가 나와요. 촛불 실험대와 부품 상자도 풀어 보세요.', '촛불: 큰 병을 덮은 초가 더 오래 탄다(산소가 많아서). 소화: 모래로 덮기=산소 차단, 연료 차단은 탈 물질 없애기. 문: 3 : 12 = 5 : □ → <b>20</b>.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, MD, col, obj } = c;
    const tile = ctex(256, 256, (g, w) => { g.fillStyle = '#cfd8dc'; g.fillRect(0, 0, w, w); g.strokeStyle = '#90a4ae'; g.lineWidth = 4; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, w); g.moveTo(0, i * 64); g.lineTo(w, i * 64); g.stroke(); } }, [5, 4]);
    c.rectRoom({ hw: HW2, hd: HD2, h: H2, floor: tile, wall: wallTex(ctex, rnd, '#4e342e', '#3e2723', '#455a64'), ceil: 0x2a2a2a });
    scene.add(new THREE.HemisphereLight(0xffe0c0, 0x2a1a10, .7)); scene.add(new THREE.AmbientLight(0x503028, .3)); pendants(c, H2, [[-1.8, .4], [1.8, .4]]);
    const door = makeDoor(c, -1.6, -HD2 + .06, -1.6, 0, false); obj('door', door.d, [-1.6, -HD2 + 1.6], '비례식 자물쇠 문');
    const back = makeDoor(c, 0, HD2 - .06, 0, 0, true); obj('back', back.d, [0, HD2 - 1.1], '설계실로 돌아가기');
    const fireG = new THREE.Group(); fireG.add(at(box(.8, .5, .6, M(0x8d6e63)), 0, .25, 0)); const flames = []; for (let i = 0; i < 6; i++) { const f = new THREE.Mesh(new THREE.ConeGeometry(.12, .5, 8), new THREE.MeshBasicMaterial({ color: i % 2 ? 0xff9800 : 0xff5722, transparent: true, opacity: .85 })); f.position.set(rnd(-.3, .3), .7, rnd(-.2, .2)); fireG.add(f); flames.push(f); }
    const fireL = new THREE.PointLight(0xff7a2a, 6, 5, 2); fireL.position.set(0, 1, 0); fireG.add(fireL); fireG.position.set(-1.6, 0, -HD2 + 1.0); scene.add(fireG); col(-1.6, -HD2 + 1.0, .5); obj('fire', fireG, [-1.6, -HD2 + 2.0], '불붙은 나무 상자', 1.8);
    let bt = MD('burntable'); if (!bt) { bt = new THREE.Group(); bt.add(at(box(1.4, .9, .7, M(0x37474f)), 0, .45, 0)); }
    faceTo(bt, -HW2 + .45, 1.0, 0, 1.0); scene.add(bt); obj('candle', bt, [-HW2 + 1.5, 1.0], '촛불 실험대'); col(-HW2 + .45, .5, .45); col(-HW2 + .45, 1.5, .45);
    let ex = MD('extinguisher'); if (!ex) { ex = new THREE.Group(); ex.add(at(box(.5, .9, .3, M(0xeeeeee)), 0, 1.15, 0)); ex.add(at(cyl(.1, .1, .55, M(0xd32f2f)), 0, 1.05, 0)); }
    faceTo(ex, HW2 - .02, -1.6, 0, -1.6); scene.add(ex); obj('extbox', ex, [HW2 - 1.1, -1.6], '소화기 보관함', 1.6);
    const sensor = new THREE.Group(); sensor.add(at(box(.08, .9, .9, M(0x5d4037)), 0, 1.8, 0)); { const w = at(new THREE.Mesh(new THREE.PlaneGeometry(.8, .8), new THREE.MeshBasicMaterial({ color: 0xfff3b0 })), -.05, 1.8, 0); w.rotation.y = -Math.PI / 2; sensor.add(w); }
    const sens = at(sph(.08, M(0x263238, { e: 0x000000 })), -.3, 1.2, 0); sensor.add(at(box(.3, .3, .3, M(0x546e7a)), -.3, 1.0, 0)); sensor.add(sens);
    sensor.position.set(HW2 - .05, 0, 1.2); scene.add(sensor); obj('sensor', sensor, [HW2 - 1.2, 1.2], '창가 빛 센서', 1.6); col(HW2 - .35, 1.2, .3);
    let cr = MD('crates'); if (!cr) { cr = new THREE.Group(); cr.add(at(box(.8, .8, .8, M(0x9c6b3a)), 0, .4, 0)); }
    faceTo(cr, 2.2, -HD2 + .6, 2.2, 0); scene.add(cr); obj('beaker', cr, [2.2, -HD2 + 1.7], '실험 기록 상자', 1.6); col(2.2, -HD2 + .6, .8);
    return { door, back, fireG, flames, fireL, sens };
  },
  objects: {
    back(a) { a.back(); },
    sensor(a, sel) {
      if (a.flag('sensor')) return a.toast('빛 센서에 초록 불이 켜져 있어요.');
      if (sel !== 'lens') return a.look('☀️ 창가 빛 센서', '<p>창문으로 햇빛이 들어오지만 센서에 닿는 빛이 너무 약해요.</p><div class="paper">“빛을 <b>한곳에 모으면</b> 소화기 보관함이 열립니다.”</div>');
      a.setFlag('sensor'); a.good(); a.toast('🔍 볼록 렌즈로 햇빛을 모았더니 센서에 초록 불이 켜지고 소화기 보관함이 열렸어요!', 3000);
    },
    extbox(a) {
      if (!a.flag('sensor')) return a.toast('소화기 보관함이 잠겨 있어요. “빛 센서와 연결됨”이라고 적혀 있어요.', 2600);
      if (a.flag('ext')) return a.toast('보관함이 비어 있어요.');
      a.setFlag('ext'); a.toast('소화기를 꺼냈어요!', 1600); setTimeout(() => a.give('extinguisher', '불을 끌 때 써요.'), 300);
    },
    fire(a, sel) {
      if (a.flag('fire')) return a.toast('불이 완전히 꺼졌어요. 휴~');
      if (sel !== 'extinguisher') return a.toast('🔥 불이 붙어서 가까이 갈 수 없어요! 불을 끌 도구가 필요해요.', 2600);
      a.lock({ type: 'quiz', title: '🧯 불 끄기', intro: '소화기를 들고 안전핀을 뽑았어요! 불을 끄는 원리를 맞혀야 제대로 뿌릴 수 있어요.', qs: [['소화기 가루나 모래로 불을 덮으면 불이 꺼지는 까닭은?', ['탈 물질이 늘어나서', '산소가 차단되어서', '온도가 올라가서'], 1], ['가스레인지 불을 끌 때 <b>중간 밸브를 잠그는 것</b>은 어떤 조건을 없앤 걸까요?', ['탈 물질', '산소', '발화점 이상의 온도'], 0]],
        ok: '치이익— 불이 꺼졌어요! 상자 안에서 칩이 보여요.', onSolve: () => { a.setFlag('fire'); a.take('extinguisher'); a.give('chip2', '칩 뒷면에 숫자가 있어요.'); } });
    },
    candle(a) {
      if (a.flag('candle')) return a.toast('촛불 실험이 끝났어요.');
      a.lock({ type: 'quiz', title: '🕯️ 촛불 실험대', intro: '크기가 같은 초 두 개에 <b>작은 병</b>과 <b>큰 병</b>을 덮었어요.', qs: [['어느 초가 더 오래 탈까요?', ['작은 병을 덮은 초', '큰 병을 덮은 초', '똑같다'], 1], ['그 까닭은?', ['큰 병 안에 산소가 더 많아서', '큰 병이 더 무거워서', '작은 병이 더 차가워서'], 0]],
        ok: '실험대 서랍이 열렸어요! 실험 기록 쪽지가 있어요.', onSolve: () => { a.setFlag('candle'); setTimeout(() => a.look('📝 실험 기록', '<div class="paper">“로봇 <b>3대</b>를 만드는 데 나사가 <b>12개</b> 필요했다. 로봇 <b>5대</b>를 만들려면 나사가 몇 개 필요할까? 그 수가 문 비밀번호!”</div>', 'ratio'), 1300); } });
    },
    beaker(a) { a.look('📦 실험 기록 상자', '<div class="paper">연소의 조건: <b>탈 물질</b>, <b>산소</b>, <b>발화점 이상의 온도</b><br>소화: 이 중 하나 이상을 없애면 불이 꺼진다.</div>', 'burn'); },
    door(a) {
      if (a.flag('door2')) return a.next();
      if (!a.flag('fire')) return a.toast('🔥 문 앞에 불이 붙어 있어서 다가갈 수 없어요!', 2200);
      a.lock({ type: 'number', title: '🚪 비례식 자물쇠 문', intro: '<div class="paper" style="text-align:center;font-size:22px">3 : 12 = 5 : □</div>', placeholder: '□', max: 3, answer: '20', ok: '문이 열렸어요! 로봇 창고로!', onSolve: () => { a.setFlag('door2'); setTimeout(() => a.next(), 1300); } });
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(1); const on = !a.flag('fire'); r.flames.forEach((f, i) => { f.visible = on; f.scale.y = 1 + Math.sin(tt * 9 + i) * .25; }); r.fireL.intensity = on ? 5 + Math.sin(tt * 13) * 1.5 : 0; if (r.sens.material && r.sens.material.emissive) r.sens.material.emissive.set(a.flag('sensor') ? 0x00e676 : 0x000000); if (a.flag('door2')) openDoor(r.door, dt); openDoor(r.back, 0); },
};

/* ---------- 방 3 : 로봇 창고 ---------- */
const HW3 = 4.6, HD3 = 4.2, H3 = 3.8;
const PARTS = [['can', '음료 캔', '🥫'], ['ball', '구슬', '🔮'], ['cone', '고깔', '🎉'], ['roll', '두루마리 휴지', '🧻'], ['battery', '원통 건전지', '🔋'], ['dice', '주사위', '🎲']];
const room3 = {
  id: 'garage', name: '로봇 창고', bounds: { type: 'rect', hw: HW3, hd: HD3 }, start: { x: 0, z: HD3 - 1.3, yaw: 0 }, bg: 0x10141c, exposure: 1.15,
  models: ['bigrobot', 'beakerbench', 'crates', 'pendant', 'door'],
  intro: '🤖 <b>로봇 창고</b><br>거대 로봇 R-6이 잠들어 있어요. 로봇을 깨우면 공장 문이 열린대요!',
  hints: ['부품 통에서 <b>원기둥 모양</b>만 고르면 에너지 코어가 나와요. 코어를 골라 로봇에게 써요.', '생태 수조의 먹이 사슬을 순서대로 놓으면 칩이 나와요. 칩 세 개를 모아 로봇 가슴판 그림 순서대로 숫자를 넣어요.', '원기둥: 음료 캔·두루마리 휴지·원통 건전지. 먹이 사슬: 벼 → 메뚜기 → 개구리 → 뱀 → 매. 로봇: 🟦 🟥 🟩 → <b>583</b>.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, MD, byName, col, obj } = c;
    const steel = ctex(256, 256, (g, w) => { g.fillStyle = '#455a64'; g.fillRect(0, 0, w, w); g.fillStyle = '#546e7a'; for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) if ((i + j) % 3 === 0) g.fillRect(i * 16 + 4, j * 16 + 4, 6, 2); }, [6, 6]);
    c.rectRoom({ hw: HW3, hd: HD3, h: H3, floor: steel, wall: wallTex(ctex, rnd, '#263238', '#1c262b', '#ffb300'), ceil: 0x1c262b });
    scene.add(new THREE.HemisphereLight(0xcfe8ff, 0x1a1a1a, .75)); scene.add(new THREE.AmbientLight(0x40505a, .3)); pendants(c, H3, [[-2, 0], [2, 0], [0, -2]]);
    for (let i = 0; i < 6; i++) scene.add(at(box(.6, .02, .3, M(i % 2 ? 0x212121 : 0xffb300)), -1.5 + i * .6, .01, -HD3 + 1.0));
    const door = makeDoor(c, 0, -HD3 + .06, 0, 0, false); obj('door', door.d, [0, -HD3 + 1.1], '공장 출구');
    const back = makeDoor(c, 0, HD3 - .06, 0, 0, true); obj('back', back.d, [0, HD3 - 1.1], '실험실로 돌아가기');
    let rb = MD('bigrobot'), eyes = null, head = null; if (rb) { eyes = byName(rb, 'br_eyes'); head = byName(rb, 'br_head'); } else { rb = new THREE.Group(); rb.add(at(box(1.1, 1.8, .65, M(0x3f7be0)), 0, .9, 0)); head = new THREE.Group(); head.add(at(box(.7, .5, .55, M(0xeef2f7)), 0, 2.3, 0)); rb.add(head); }
    const plate = ctex(256, 64, (g, w, h) => { g.fillStyle = '#eef2f7'; g.fillRect(0, 0, w, h); g.font = '42px sans-serif'; g.textAlign = 'center'; g.fillText('🟦🟥🟩', w / 2, 48); });
    rb.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.5, .13), M(0xffffff, { map: plate })), 0, 1.84, .34));
    faceTo(rb, 2.4, -1.2, 0, 1); scene.add(rb); obj('robot', rb, [1.6, -.2], '거대 로봇 R-6', 1.9); col(2.4, -1.2, .75);
    let tk = MD('beakerbench'); if (!tk) { tk = new THREE.Group(); tk.add(at(box(1.4, .9, .6, M(0x455a64)), 0, .45, 0)); }
    const tank = new THREE.Group(); tank.add(at(box(1.0, .5, .45, M(0xb3e5fc, { t: true, op: .35, r: .05 })), 0, 1.2, 0)); tank.add(at(box(.98, .12, .43, M(0x6d4c41)), 0, 1.0, 0)); for (let i = 0; i < 5; i++) tank.add(at(cyl(.01, .02, .3, M(0x66bb6a), 5), -.4 + i * .2, 1.2, rnd(-.1, .1))); tk.add(tank);
    faceTo(tk, -HW3 + .4, .2, 0, .2); scene.add(tk); obj('tank', tk, [-HW3 + 1.4, .2], '생태 수조'); col(-HW3 + .4, -.3, .45); col(-HW3 + .4, .7, .45);
    let cr = MD('crates'); if (!cr) { cr = new THREE.Group(); cr.add(at(box(.8, .8, .8, M(0x9c6b3a)), 0, .4, 0)); }
    faceTo(cr, -2.6, -HD3 + .8, 0, 0); scene.add(cr); obj('parts', cr, [-1.8, -HD3 + 1.8], '부품 통', 1.6); col(-2.6, -HD3 + .8, .8);
    const core = at(cyl(.1, .1, .2, M(0x40c4ff, { e: 0x00b0ff, ei: 1.5 }), 16), 0, 1.12, .36); core.rotation.x = Math.PI / 2; core.visible = false; rb.add(core);
    return { door, back, eyes, head, core };
  },
  objects: {
    back(a) { a.back(); },
    parts(a) {
      if (a.flag('parts')) return a.toast('부품 통에 잡동사니가 남아 있어요.');
      a.lock({ type: 'pick', title: '🧰 부품 통', intro: '<div class="paper">“에너지 코어 상자는 <b>원기둥 모양</b> 부품을 모두 넣어야 열린다.”</div>', items: PARTS.map(([k, n, e]) => ({ k, n, e })), need: ['can', 'roll', 'battery'],
        ok: '상자가 열리고 푸르게 빛나는 에너지 코어가 나왔어요!', onSolve: () => { a.setFlag('parts'); a.give('core', '로봇의 에너지원이에요.'); } });
    },
    tank(a) {
      if (a.flag('tank')) return a.toast('생태 수조 속 생물들이 평화로워요.');
      a.lock({ type: 'order', title: '🐸 생태 수조', intro: '<div class="paper">“먹고 먹히는 관계를 <b>먹히는 쪽부터</b> 차례로 이어라.”</div>', items: FOOD.map(([k, n, e]) => ({ k, n, e })), order: FOOD.map(f => f[0]),
        ok: '수조 아래 서랍에서 칩이 나왔어요!', onSolve: () => { a.setFlag('tank'); a.give('chip3', '칩 뒷면에 숫자가 있어요.'); } });
    },
    robot(a, sel) {
      if (a.flag('robot')) return;
      if (!a.flag('coreIn')) { if (sel === 'core') { a.take('core'); a.setFlag('coreIn'); a.toast('⚡ 에너지 코어를 끼웠어요! 로봇 눈이 깜빡여요. 이제 칩 코드를 넣어요.', 3000); return; } return a.look('🤖 거대 로봇 R-6', '<p>로봇이 잠들어 있어요. 배 가운데 <b>둥근 구멍</b>이 비어 있고, 가슴판에는 색깔 칩 그림이 붙어 있어요.</p>'); }
      const n = ['chip1', 'chip2', 'chip3'].filter(a.has).length;
      a.lock({ type: 'number', title: '🤖 로봇 가슴판', intro: `<div class="paper" style="text-align:center;font-size:32px">🟦 🟥 🟩</div><p class="small">“칩 뒷면의 숫자를 그림 순서대로.” · 가진 칩 ${n}/3 (소지품을 눌러 숫자 확인)</p>`, placeholder: '세 자리 숫자', max: 3, answer: '583',
        ok: '삐-빅! R-6이 깨어났어요! “고마워! 출구를 열어 줄게!”', onSolve: () => { a.setFlag('robot'); setTimeout(() => a.win(), 1500); } });
    },
    door(a) { if (!a.flag('robot')) return a.toast('공장 출구는 로봇 R-6만 열 수 있대요.', 2200); },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(2); r.core.visible = a.flag('coreIn'); if (r.eyes) r.eyes.visible = a.flag('coreIn') ? (a.flag('robot') || Math.sin(tt * 6) > -.6) : false; if (r.head && a.flag('robot')) r.head.rotation.y = Math.sin(tt * 1.5) * .3; if (a.flag('robot')) openDoor(r.door, dt); openDoor(r.back, 0); },
};

export default {
  id: 'g6-robot-3d', title: '멈춘 로봇 공장', emoji: '🤖', subtitle: '6학년 · 수학 · 과학', grade: 6, homeUrl: '../../',
  theme: { gold: '#7dd3fc', night: '#0b1420', panel: 'rgba(14,26,42,.9)', box1: '#16263d', box2: '#0f1b2c', line: 'rgba(125,211,252,.4)', btnink: '#062033', btnshadow: '#2a7fb0' },
  story: `<p>로봇 공장 견학 중에 전기가 나가 모든 문이 잠겼어요! <b>설계실 → 연소 실험실 → 로봇 창고</b>를 지나 거대 로봇 R-6을 깨워야 해요.</p><p>앞 방에서 얻은 물건이 뒤 방에서 필요해요. <b>소지품을 골라 쓰거나 두 개를 합쳐요.</b> 막히면 💡 힌트!</p>`,
  winText: `<p>R-6이 커다란 손으로 출구 셔터를 들어 올려요. <i>“쌓기나무, 축척, 입체도형, 렌즈, 연소와 소화, 비례식, 먹이 사슬까지! 너는 최고의 꼬마 엔지니어야!”</i></p>`,
  titles: ['🏆 전설의 로봇 공학자', '🛠️ 수석 엔지니어', '🔧 꼬마 엔지니어', '🔩 견습 정비사'],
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
