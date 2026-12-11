/* 6학년 「피라미드 탐험대」 — 방 3개
   입구 회랑(식물의 구조·비례배분·여러 가지 기체·분수의 나눗셈) → 보물방(원기둥 전개도·원그래프) → 파라오의 방(소수의 나눗셈·메타 풍뎅이) */
import { makeDoor, openDoor, lantern } from '../engine/kit.js';

const sandTex = (c, a = '#d8b77a', b = '#c9a463', rep) => c.ctex(512, 512, (g, w, h) => { g.fillStyle = a; g.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) { g.strokeStyle = b; g.lineWidth = 4; g.strokeRect(x * 128 + (y % 2) * 64, y * 64, 128, 64); } for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(120,90,40,${c.rnd(.05, .15)})`; g.fillRect(c.rnd(0, w), c.rnd(0, h), 3, 3); } }, rep);
const glyphTex = (c, lines) => c.ctex(512, 256, (g, w, h) => { g.fillStyle = '#c9a463'; g.fillRect(0, 0, w, h); g.fillStyle = '#5a3d1a'; g.font = '46px sans-serif'; ['𓂀 𓆣 𓋹 𓃠 𓇳', '𓅓 𓊝 𓆓 𓂻 𓁹', '𓄿 𓇋 𓏏 𓈖 𓆑'].forEach((l, i) => g.fillText(l, 30, 70 + i * 70)); });
function pillars(c, spots) { const { THREE, MD, at, cyl, M } = c; for (const [x, z] of spots) { let p = MD('egpillar'); if (!p) { p = new THREE.Group(); p.add(at(cyl(.26, .28, 3.6, M(0xd8b77a)), 0, 1.8, 0)); } p.position.set(x, 0, z); c.scene.add(p); c.col(x, z, .35); } }
const pieSvg = () => { const D = [['금', 40, '#ffd54f'], ['은', 25, '#cfd8dc'], ['보석', 20, '#4fc3f7'], ['기타', 15, '#a1887f']]; let a0 = -Math.PI / 2, s = ''; D.forEach(([n, v, col], i) => { const a1 = a0 + v / 100 * Math.PI * 2; const big = v > 50 ? 1 : 0; s += `<path d="M60 60 L${60 + 50 * Math.cos(a0)} ${60 + 50 * Math.sin(a0)} A50 50 0 ${big} 1 ${60 + 50 * Math.cos(a1)} ${60 + 50 * Math.sin(a1)} Z" fill="${col}" stroke="#5a3d1a"/>`; const am = (a0 + a1) / 2; s += `<text x="${60 + 30 * Math.cos(am)}" y="${64 + 30 * Math.sin(am)}" text-anchor="middle" font-size="9" font-family="Jua" fill="#3b2a12">${n}${i === 2 ? ' ?%' : ' ' + v + '%'}</text>`; a0 = a1; }); return `<svg viewBox="0 0 120 120" style="width:170px;display:block;margin:6px auto">${s}</svg>`; };

/* ---------- 방 1 : 입구 회랑 ---------- */
const HW1 = 3.6, HD1 = 4.6, H1 = 3.8;
const room1 = {
  id: 'hall', name: '입구 회랑', bounds: { type: 'rect', hw: HW1, hd: HD1 }, start: { x: 0, z: 3.4, yaw: 0 }, backStart: { x: 0, z: -HD1 + 1.4, yaw: Math.PI }, bg: 0x1a1208, exposure: 1.2,
  models: ['egpillar', 'chest', 'catstatue', 'lantern', 'door'],
  decoys: ['statue'],
  intro: '🏺 <b>입구 회랑</b><br>피라미드 안에 들어오자 입구가 쿵! 닫혔어요. 어두운 벽의 횃불부터 밝혀 볼까요?',
  hints: ['파피루스 화분은 뿌리·줄기·잎이 하는 일을 짝지어요. 금화 상자는 35개를 3 : 4로 나눠요.', '상자에서 나온 성냥을 골라 꺼진 횃불에 쓰면 기체 퀴즈가 나와요. 횃불이 켜지면 벽에 문 비밀번호가 보여요.', '뿌리=물 흡수, 줄기=물이 이동하는 통로, 잎=광합성. 비례배분 15개·20개. 불을 돕는 기체=산소. 문: 3/4 ÷ 1/8 = <b>6</b>.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, MD, byName, col, obj } = c;
    c.rectRoom({ hw: HW1, hd: HD1, h: H1, floor: sandTex(c, '#c9a463', '#b08c4f', [3, 3]), wall: sandTex(c), ceil: 0x3b2a12, wallRep: 3 });
    scene.add(new THREE.HemisphereLight(0xffe0a0, 0x2a1a08, .45)); scene.add(new THREE.AmbientLight(0x50381a, .3));
    lantern(c, 0, H1 - .6, 1.6, 5);
    pillars(c, [[-HW1 + .7, -1.4], [HW1 - .7, -1.4], [-HW1 + .7, 1.6], [HW1 - .7, 1.6]]);
    const glyph = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.1), M(0xffffff, { map: glyphTex(c) })); glyph.position.set(-HW1 + .02, 1.9, 0); glyph.rotation.y = Math.PI / 2; scene.add(glyph);
    const door = makeDoor(c, 0, -HD1 + .06, 0, 0, false); obj('door', door.d, [0, -HD1 + 1.1], '돌문');
    const torch = new THREE.Group(); torch.add(at(box(.1, .5, .1, M(0x5d4037)), 0, 1.7, 0)); torch.add(at(cyl(.09, .06, .14, M(0x3e2723)), 0, 2.0, 0)); const flame = at(new THREE.Mesh(new THREE.ConeGeometry(.1, .3, 8), new THREE.MeshBasicMaterial({ color: 0xff9800 })), 0, 2.2, 0); flame.visible = false; torch.add(flame); const tL = new THREE.PointLight(0xffa040, 0, 6, 2); tL.position.set(.3, 2.2, 0); torch.add(tL);
    torch.position.set(HW1 - .05, 0, -.2); scene.add(torch); obj('torch', torch, [HW1 - 1.0, -.2], '꺼진 횃불', 1.6);
    const secret = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .5), new THREE.MeshBasicMaterial({ map: ctex(256, 100, (g, w, h) => { g.fillStyle = '#ffcc66'; g.font = '36px Jua, sans-serif'; g.textAlign = 'center'; g.fillText('3/4 ÷ 1/8', w / 2, 62); }), transparent: true })); secret.position.set(HW1 - .03, 2.7, -.2); secret.rotation.y = -Math.PI / 2; secret.visible = false; scene.add(secret);
    const pot = new THREE.Group(); pot.add(at(cyl(.28, .2, .5, M(0xa1662f)), 0, .25, 0)); for (let i = 0; i < 7; i++) { const st = at(cyl(.012, .012, 1.2, M(0x558b2f), 5), rnd(-.1, .1), 1.0, rnd(-.1, .1)); st.rotation.z = rnd(-.25, .25); pot.add(st); const lf = at(sph(.12, M(0x7cb342), 8), st.position.x + st.rotation.z * -.6, 1.6, st.position.z); lf.scale.set(1, .4, 1); pot.add(lf); }
    pot.position.set(-HW1 + 1.0, 0, 3.0); scene.add(pot); obj('papyrus', pot, [-HW1 + 1.9, 3.0], '파피루스 화분', 1.6); col(-HW1 + 1.0, 3.0, .35);
    let ch = MD('chest'), lid = null; if (ch) lid = byName(ch, 'chest_lid'); else { ch = new THREE.Group(); ch.add(at(box(1.0, .5, .6, M(0x6b3d22)), 0, .25, 0)); }
    faceTo(ch, HW1 - .8, 3.0, 0, 3.0); scene.add(ch); obj('chest', ch, [HW1 - 1.8, 3.0], '금화 상자', 1.7); col(HW1 - .8, 3.0, .6);
    let st = MD('catstatue'); if (!st) { st = new THREE.Group(); st.add(at(cyl(.3, .3, .5, M(0xd8b77a)), 0, .25, 0)); st.add(at(sph(.2, M(0x1c1a18)), 0, .8, 0)); }
    faceTo(st, -HW1 + .8, -3.4, 0, 0); scene.add(st); obj('statue', st, [-HW1 + 1.7, -2.8], '고양이 석상', 1.5); col(-HW1 + .8, -3.4, .35);
    return { door, flame, tL, secret, lid, lidX: lid ? lid.rotation.x : 0 };
  },
  objects: {
    statue(a) { a.toast('검은 고양이 석상이 노려보는 것 같아요… 하지만 아무 일도 일어나지 않아요.'); },
    papyrus(a) {
      if (a.flag('papyrus')) return a.toast('파피루스가 무성하게 자라 있어요.');
      a.lock({ type: 'match', title: '🌿 파피루스 화분', intro: '<div class="paper">“식물의 각 부분이 하는 일을 짝지어라.”</div>', left: ['🌱 뿌리', '🎋 줄기', '🍃 잎'], right: ['빛을 받아 양분을 만든다(광합성)', '땅속의 물을 흡수한다', '물이 이동하는 통로가 된다'], answer: [1, 2, 0],
        ok: '화분 흙 속에서 둘둘 말린 지도 조각이 나왔어요!', onSolve: () => { a.setFlag('papyrus'); a.give('mapA', '보물방 지도의 왼쪽 조각이에요.'); } });
    },
    chest(a) {
      if (a.flag('chest')) return a.toast('금화 상자는 비어 있어요.');
      a.lock({ type: 'quiz', title: '💰 금화 상자', intro: '<div class="paper">“금화 <b>35개</b>를 탐험대장과 대원이 <b>3 : 4</b>로 나누어 가져라.”</div>', qs: [['탐험대장은 금화를 몇 개 가질까요?', ['12개', '15개', '20개'], 1], ['대원은 금화를 몇 개 가질까요?', ['20개', '23개', '28개'], 0]],
        ok: '뚜껑이 열리고 금화 사이에서 성냥이 나왔어요!', onSolve: () => { a.setFlag('chest'); a.give('matches', '불을 붙일 수 있어요.'); } });
    },
    torch(a, sel) {
      if (a.flag('torch')) return a.look('🔥 횃불 옆 벽', '<div class="paper" style="text-align:center;font-size:26px">돌문 비밀번호 = 3/4 ÷ 1/8</div>', 'secret');
      if (sel !== 'matches') return a.toast('벽에 꺼진 횃불이 꽂혀 있어요. 불을 붙일 게 있으면…', 2200);
      a.lock({ type: 'quiz', title: '🔥 횃불 붙이기', intro: '성냥을 그었는데 불꽃이 자꾸 약해져요. 횃불 받침에 기체 퀴즈가 새겨져 있어요.', qs: [['다른 물질이 <b>잘 타도록 도와주는</b> 기체는?', ['산소', '이산화 탄소', '질소'], 0], ['석회수를 뿌옇게 만들고 불을 끄는 데 쓰이는 기체는?', ['산소', '이산화 탄소', '수소'], 1]],
        ok: '화르륵! 횃불이 켜지자 벽에 숨은 글씨가 나타났어요. 받침에서 노란 풍뎅이도 떨어졌어요!', onSolve: () => { a.setFlag('torch'); a.take('matches'); a.give('scarab3', '풍뎅이 배에 숫자가 있어요.'); setTimeout(() => a.look('🔥 횃불 옆 벽', '<div class="paper" style="text-align:center;font-size:26px">돌문 비밀번호 = 3/4 ÷ 1/8</div>', 'secret'), 1300); } });
    },
    door(a) {
      if (a.flag('door1')) return a.next();
      a.lock({ type: 'number', title: '🚪 돌문', intro: '<p>돌문에 숫자를 새겨 넣는 자리가 있어요.</p>', placeholder: '숫자', max: 3, answer: '6', wrong: v => (['3/32', '0.09'].includes(String(v).trim()) ? '나누는 분수를 뒤집어 곱해요!' : null), ok: '쿠구궁— 돌문이 열렸어요. 보물방으로!', onSolve: () => { a.setFlag('door1'); setTimeout(() => a.next(), 1300); } });
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(0); const on = a.flag('torch'); r.flame.visible = on; r.flame.scale.y = 1 + Math.sin(tt * 10) * .2; r.tL.intensity = on ? 5 + Math.sin(tt * 13) : 0; r.secret.visible = on; if (a.flag('chest') && r.lid) r.lid.rotation.x = Math.max(r.lidX - 1.2, r.lid.rotation.x - dt * 2); if (a.flag('door1')) openDoor(r.door, dt); },
};

/* ---------- 방 2 : 보물방 ---------- */
const HW2 = 4.2, HD2 = 4.0, H2 = 3.8;
const room2 = {
  id: 'treasure', name: '보물방', bounds: { type: 'rect', hw: HW2, hd: HD2 }, start: { x: 0, z: HD2 - 1.3, yaw: 0 }, backStart: { x: 2.0, z: -HD2 + 1.4, yaw: Math.PI }, bg: 0x1a1208, exposure: 1.2,
  models: ['goldchest', 'catstatue', 'crates', 'egpillar', 'lantern', 'door'],
  decoys: ['crates'],
  intro: '💎 <b>보물방</b><br>보물이 가득해요! 지도를 완성해야 파라오의 방으로 가는 길을 알 수 있대요.',
  hints: ['고양이 석상 받침은 원기둥이에요. 옆면을 펼친 직사각형의 가로는 밑면 원의 둘레와 같아요.', '지도 조각 두 개를 합치면 길이 보여요. 보물 상자는 원그래프의 빈칸 비율을 구해요.', '원주 = 지름 × 3.14 = 10 × 3.14 = <b>31.4</b>. 보석 = 100 − 40 − 25 − 15 = <b>20</b>%. 문: ➡ ⬆ ⬆ ⬅.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, MD, byName, col, obj } = c;
    c.rectRoom({ hw: HW2, hd: HD2, h: H2, floor: sandTex(c, '#c9a463', '#b08c4f', [3, 3]), wall: sandTex(c, '#d4b06d', '#b8924c'), ceil: 0x3b2a12, wallRep: 3 });
    scene.add(new THREE.HemisphereLight(0xffe0a0, 0x2a1a08, .55)); scene.add(new THREE.AmbientLight(0x50381a, .3));
    lantern(c, -1.6, H2 - .6, 0, 6); lantern(c, 1.8, H2 - .6, .8, 6);
    pillars(c, [[-HW2 + .7, -HD2 + .7], [HW2 - .7, HD2 - .7]]);
    for (let i = 0; i < 30; i++) { const coin = at(cyl(.06, .06, .015, M(0xffd54f, { m: .9, r: .25 }), 12), -2.6 + rnd(-.6, .6), .01 + rnd(0, .1), 2.4 + rnd(-.5, .5)); coin.rotation.set(rnd(-.5, .5), 0, rnd(-.5, .5)); scene.add(coin); }
    const door = makeDoor(c, 2.0, -HD2 + .06, 2.0, 0, false); obj('door', door.d, [2.0, -HD2 + 1.1], '화살표 돌문');
    const back = makeDoor(c, 0, HD2 - .06, 0, 0, true); obj('back', back.d, [0, HD2 - 1.1], '회랑으로 돌아가기');
    let st = MD('catstatue'); if (!st) { st = new THREE.Group(); st.add(at(cyl(.3, .3, .5, M(0xd8b77a)), 0, .25, 0)); }
    st.scale.setScalar(1.3); faceTo(st, -1.2, -1.6, 0, 1); scene.add(st); obj('statue', st, [-1.2, -.6], '원기둥 받침 석상', 1.6); col(-1.2, -1.6, .45);
    let gc = MD('goldchest'), gcLid = null; if (gc) gcLid = byName(gc, 'gc_lid'); else { gc = new THREE.Group(); gc.add(at(box(1.0, .5, .62, M(0x7b2d26)), 0, .25, 0)); }
    faceTo(gc, HW2 - .6, .4, 0, .4); scene.add(gc); obj('gold', gc, [HW2 - 1.6, .4], '보물 상자', 1.7); col(HW2 - .6, .4, .6);
    let cr = MD('crates'); if (!cr) { cr = new THREE.Group(); cr.add(at(box(.8, .8, .8, M(0x9c6b3a)), 0, .4, 0)); }
    faceTo(cr, -HW2 + .8, 1.0, 0, 1.0); scene.add(cr); obj('crates', cr, [-HW2 + 1.9, 1.0], '항아리 상자', 1.6); col(-HW2 + .8, 1.0, .8);
    return { door, back, gcLid, gcY: gcLid ? gcLid.rotation.x : 0 };
  },
  objects: {
    back(a) { a.back(); },
    crates(a) { a.toast('항아리마다 모래만 가득 들어 있어요.'); },
    statue(a) {
      if (a.flag('statue')) return a.toast('석상 받침이 빙글 돌아가 있어요.');
      a.lock({ type: 'number', title: '🐈‍⬛ 원기둥 받침', intro: '<div class="paper">석상의 받침은 <b>밑면의 지름이 10 cm</b>인 원기둥이에요.<br>“받침의 옆면을 펼친 직사각형의 <b>가로 길이</b>(cm)를 새겨라.” (원주율 3.14)</div>', placeholder: 'cm', max: 6, answer: ['31.4'], wrong: v => (String(v).trim() === '15.7' ? '반지름이 아니라 지름에 3.14를 곱해요!' : String(v).trim() === '314' ? '그건 다른 값이에요. 원의 둘레를 구해요!' : null),
        ok: '받침이 빙글 돌더니 지도 조각이 튀어나왔어요!', onSolve: () => { a.setFlag('statue'); a.give('mapB', '보물방 지도의 오른쪽 조각이에요.'); } });
    },
    gold(a) {
      if (a.flag('gold')) return a.toast('보물 상자가 활짝 열려 있어요.');
      a.lock({ type: 'number', title: '💎 보물 상자', intro: `<div class="paper">상자 뚜껑의 원그래프는 이 방 보물의 비율이에요. <b>보석</b>은 전체의 몇 %일까요?</div>${pieSvg()}`, placeholder: '%', max: 3, answer: '20',
        ok: '상자가 열렸어요! 초록 풍뎅이가 반짝여요.', onSolve: () => { a.setFlag('gold'); a.give('scarab1', '풍뎅이 배에 숫자가 있어요.'); } });
    },
    door(a) {
      if (a.flag('door2')) return a.next();
      a.lock({ type: 'dir', title: '🚪 화살표 돌문', intro: `<p>문에 화살표 돌 네 개를 끼우는 자리가 있어요.</p>${a.has('map') ? '<div class="paper" style="text-align:center;font-size:28px">지도의 길: ➡ ⬆ ⬆ ⬅</div>' : '<p class="small">완성된 지도에 길이 그려져 있대요.</p>'}`, answer: ['right', 'up', 'up', 'left'], ok: '돌문이 열렸어요! 파라오의 방으로!', onSolve: () => { a.setFlag('door2'); setTimeout(() => a.next(), 1300); } });
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(1); if (a.flag('gold') && r.gcLid) r.gcLid.rotation.x = Math.max(r.gcY - 1.3, r.gcLid.rotation.x - dt * 2); if (a.flag('door2')) openDoor(r.door, dt); openDoor(r.back, 0); },
};

/* ---------- 방 3 : 파라오의 방 ---------- */
const HW3 = 4.4, HD3 = 4.4, H3 = 4.2;
const room3 = {
  id: 'pharaoh', name: '파라오의 방', bounds: { type: 'rect', hw: HW3, hd: HD3 }, start: { x: 0, z: HD3 - 1.3, yaw: 0 }, bg: 0x140e06, exposure: 1.2,
  models: ['sarcophagus', 'egpillar', 'stalagmites', 'lantern', 'door'],
  decoys: ['rocks'],
  intro: '👑 <b>파라오의 방</b><br>황금 관에 풍뎅이 세 마리를 끼우면 탈출 통로가 열린대요!',
  hints: ['밧줄 기둥 문제는 소수의 나눗셈이에요. 몇 도막이 나오는지 구해요.', '풍뎅이 3마리를 모으면 황금 관의 그림 순서대로 풍뎅이 숫자를 넣어요. 소지품을 눌러 숫자를 확인해요.', '7.2 ÷ 0.9 = <b>8</b>. 관: 💛 💚 💙 → <b>527</b>.'],
  build(c) {
    const { THREE, scene, M, box, cyl, at, faceTo, ctex, rnd, MD, byName, col, obj } = c;
    c.rectRoom({ hw: HW3, hd: HD3, h: H3, floor: sandTex(c, '#b8924c', '#9c7a3a', [3, 3]), wall: glyphTex(c), ceil: 0x2a1c0a, wallRep: 2.5 });
    scene.add(new THREE.HemisphereLight(0xffe0a0, 0x2a1a08, .5)); scene.add(new THREE.AmbientLight(0x50381a, .3));
    lantern(c, -2, H3 - .6, -1, 6); lantern(c, 2, H3 - .6, -1, 6);
    pillars(c, [[-2.4, -2.2], [2.4, -2.2], [-2.4, 1.6]]);
    const exit = makeDoor(c, 0, -HD3 + .06, 0, 0, false); obj('exitdoor', exit.d, [0, -HD3 + 1.1], '탈출 통로');
    const back = makeDoor(c, 0, HD3 - .06, 0, 0, true); obj('back', back.d, [0, HD3 - 1.1], '보물방으로 돌아가기');
    let sc = MD('sarcophagus'), lid = null; if (sc) lid = byName(sc, 'sc_lid'); else { sc = new THREE.Group(); sc.add(at(box(.8, .6, 2.0, M(0xe0b03a, { m: .8 })), 0, .45, 0)); }
    const plate = ctex(256, 64, (g, w, h) => { g.fillStyle = '#1c1a18'; g.fillRect(0, 0, w, h); g.font = '42px sans-serif'; g.textAlign = 'center'; g.fillText('💛💚💙', w / 2, 48); });
    sc.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.5, .13), M(0xffffff, { map: plate, e: 0x221a08, ei: .3 })), 0, .9, 1.03));
    faceTo(sc, 0, -1.0, 0, 3); scene.add(sc); obj('coffin', sc, [0, .5], '황금 관', 1.9); col(0, -1.6, .5); col(0, -.4, .5);
    const rope = new THREE.Group(); rope.add(at(cyl(.2, .2, 1.2, M(0x8d6e63)), 0, .6, 0)); for (let i = 0; i < 8; i++) rope.add(at(new THREE.Mesh(new THREE.TorusGeometry(.21, .03, 6, 16), M(0xd7ccc8)), 0, .2 + i * .12, 0)).children.at(-1).rotation.x = Math.PI / 2;
    rope.position.set(HW3 - 1.0, 0, 2.0); scene.add(rope); obj('rope', rope, [HW3 - 2.0, 2.0], '밧줄 기둥', 1.6); col(HW3 - 1.0, 2.0, .3);
    let rk = MD('stalagmites'); if (!rk) { rk = new THREE.Group(); rk.add(at(box(1, .6, 1, M(0x6d5a4a)), 0, .3, 0)); }
    rk.position.set(-HW3 + 1.0, 0, 3.2); scene.add(rk); obj('rocks', rk, [-HW3 + 2.0, 3.0], '무너진 돌무더기', 1.6); col(-HW3 + 1.0, 3.2, .8);
    return { exit, back, lid };
  },
  objects: {
    back(a) { a.back(); },
    rocks(a) { a.toast('무너진 돌무더기예요. 함부로 건드리면 위험해요!'); },
    rope(a) {
      if (a.flag('rope')) return a.toast('밧줄이 가지런히 잘려 있어요.');
      a.lock({ type: 'number', title: '🪢 밧줄 기둥', intro: '<div class="paper">기둥에 감긴 밧줄은 <b>7.2 m</b>예요. 이 밧줄을 <b>0.9 m</b>씩 자르면 몇 도막이 될까요?</div>', placeholder: '도막', max: 3, answer: '8', wrong: v => (String(v).trim() === '0.8' || String(v).trim() === '80' ? '소수점을 옮겨 72 ÷ 9로 생각해 봐요!' : null),
        ok: '마지막 도막을 자르자 파란 풍뎅이가 떨어졌어요!', onSolve: () => { a.setFlag('rope'); a.give('scarab2', '풍뎅이 배에 숫자가 있어요.'); } });
    },
    coffin(a) {
      if (a.flag('coffin')) return a.toast('황금 관 뚜껑이 열려 있어요.');
      const n = ['scarab1', 'scarab2', 'scarab3'].filter(a.has).length;
      a.lock({ type: 'number', title: '👑 황금 관', intro: `<p>관 앞에 풍뎅이 구멍 세 개와 그림판이 있어요.</p><div class="paper" style="text-align:center;font-size:32px">💛 💚 💙</div><p class="small">“풍뎅이 배의 숫자를 그림 순서대로.” · 가진 풍뎅이 ${n}/3 (소지품을 눌러 숫자 확인)</p>`, placeholder: '세 자리 숫자', max: 3, answer: '527',
        ok: '관 뚜껑이 열리고 탈출 통로의 문이 쿠구궁 열려요!', onSolve: () => { a.setFlag('coffin'); setTimeout(() => a.win(), 1500); } });
    },
    exitdoor(a) { if (!a.flag('coffin')) return a.toast('탈출 통로는 황금 관과 연결되어 있대요.', 2000); },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(2); if (a.flag('coffin')) { if (r.lid) r.lid.rotation.z = Math.max(-1.1, r.lid.rotation.z - dt); openDoor(r.exit, dt); } openDoor(r.back, 0); },
};

export default {
  id: 'g6-pyramid-3d', title: '피라미드 탐험대', emoji: '🏺', subtitle: '6학년 · 수학 · 과학', grade: 6, homeUrl: '../../',
  theme: { gold: '#f2c14e', night: '#1a1208', panel: 'rgba(42,30,12,.9)', box1: '#3a2a12', box2: '#24190a', line: 'rgba(242,193,78,.42)', btnink: '#2a1c00', btnshadow: '#a87512' },
  story: `<p>피라미드 탐험 중에 입구가 쿵! 닫혀 버렸어요. <b>입구 회랑 → 보물방 → 파라오의 방</b>을 지나 황금 관의 비밀을 풀고 탈출 통로를 열어요.</p><p>앞 방에서 얻은 물건이 뒤 방에서 필요해요. <b>소지품을 골라 쓰거나 합쳐요.</b> 막히면 💡 힌트!</p>`,
  winText: `<p>모래 바람을 뚫고 사막의 햇빛 속으로 나왔어요! <i>“식물의 구조, 비례배분, 기체, 분수와 소수의 나눗셈, 원기둥, 원그래프까지! 최고의 탐험대장이다!”</i></p>`,
  titles: ['🏆 전설의 탐험대장', '🧭 수석 고고학자', '🏺 꼬마 고고학자', '🐪 낙타 몰이꾼'],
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
