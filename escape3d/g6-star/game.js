import { woodTex, wallTex, makeDoor, lampAt, openDoor } from '../engine/kit.js';
/* 6학년 「천문대의 비밀」 — 방 3개
   서재(달의 위상·계절) → 빛의 실험실(산과 염기·전기회로·빛의 굴절) → 천문대 돔(태양계·원의 넓이·메타 금고) */

/* ---------- 그림 도우미 ---------- */
function moonSvg(k) { const r = 30, c = 36; let lit = ''; if (k === 'full') lit = `<circle cx="${c}" cy="${c}" r="${r}" fill="#fff3c4"/>`; else if (k === 'first') lit = `<path d="M${c} ${c - r}A${r} ${r} 0 0 1 ${c} ${c + r}Z" fill="#fff3c4"/>`; else if (k === 'last') lit = `<path d="M${c} ${c - r}A${r} ${r} 0 0 0 ${c} ${c + r}Z" fill="#fff3c4"/>`; else if (k === 'cres') lit = `<path d="M${c} ${c - r}A${r} ${r} 0 0 1 ${c} ${c + r}A${r * .62} ${r} 0 0 0 ${c} ${c - r}Z" fill="#fff3c4"/>`; else lit = `<path d="M${c} ${c - r}A${r} ${r} 0 0 0 ${c} ${c + r}A${r * .62} ${r} 0 0 1 ${c} ${c - r}Z" fill="#fff3c4"/>`; return `<svg viewBox="0 0 72 72"><rect width="72" height="72" rx="10" fill="#10163a"/><circle cx="${c}" cy="${c}" r="${r}" fill="#3a3f5c"/>${lit}</svg>`; }
const CONS = [[5, '①', [[30, 40], [60, 25], [85, 45], [110, 22], [135, 42]]], [7, '②', [[200, 30], [225, 45], [250, 40], [275, 55], [290, 85], [320, 80], [330, 50]]], [3, '③', [[60, 140], [90, 120], [120, 140]]], [4, '④', [[220, 130], [260, 115], [295, 140], [255, 160]]]];
function starMapSvg(half) {
  const s = CONS.map(([n, lab, pts], i) => { if (half === 'A' && i % 2) return ''; if (half === 'B' && !(i % 2)) return ''; return `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="#9fb4ff" stroke-width="2"/>${pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#fff6c8"/>`).join('')}<text x="${pts[0][0] - 8}" y="${pts[0][1] - 10}" fill="#ffc85a" font-size="18" font-family="Jua">${lab}</text>`; }).join('');
  return `<svg viewBox="0 0 360 190" style="width:100%;background:#0e1638;border-radius:12px;border:3px solid #ffc85a"><text x="180" y="182" text-anchor="middle" fill="#ffc85a99" font-size="13" font-family="Jua">별지기의 별지도 — 문 비밀번호는 ①②③④ 별자리의 별 개수</text>${s}</svg>`;
}
const SWATCH = c => `<svg viewBox="0 0 72 40"><rect width="72" height="40" rx="8" fill="#2a2f55"/><text x="36" y="27" text-anchor="middle" fill="#fff" font-size="16" font-family="Jua">?</text></svg>`;

/* ---------- 방 1 : 별지기의 서재 ---------- */
const HW1 = 4.2, HD1 = 4.2, H1 = 3.4;
const room1 = {
  id: 'study', name: '별지기의 서재', bounds: { type: 'rect', hw: HW1, hd: HD1 }, start: { x: 0, z: 2.6, yaw: 0 }, backStart: { x: 0, z: -HD1 + 1.5, yaw: Math.PI }, bg: 0x0d1130, exposure: 1.15,
  models: ['desk', 'chair', 'cabinet', 'shelf', 'globe', 'lamp', 'door', 'chest'],
  intro: '📚 <b>별지기의 서재</b><br>북쪽 문은 별지도로 잠겨 있대요. 방을 꼼꼼히 조사해 보세요.',
  hints: ['책상 위 관측 일기와 서랍장의 그림 자물쇠는 짝이에요. 달이 보이는 순서를 맞혀 보세요. 서랍에서 나온 물건은 어두운 곳에 써요.', '별지도 조각은 두 개예요. 하나는 책장에, 하나는 어두운 구석의 상자 안에 있어요. 소지품에서 두 조각을 차례로 누르면 합쳐져요.', '완성한 별지도에서 ①②③④ 별자리의 별 개수를 세면 5, 7, 3, 4 → 문 비밀번호는 <b>5734</b>. 지구의(계절)를 풀면 별 조각도 얻어요.'],
  build(c) {
    const { THREE, scene, M, box, cyl, at, faceTo, ctex, rnd, MD, byName, col, obj } = c;
    c.rectRoom({ hw: HW1, hd: HD1, h: H1, floor: woodTex(ctex, rnd), wall: wallTex(ctex, rnd, '#1b2457', '#141a42', '#5a3a22'), ceil: 0x10163a });
    scene.add(new THREE.HemisphereLight(0x8d9bff, 0x2a1a10, .75)); scene.add(new THREE.AmbientLight(0x404a80, .35));
    lampAt(c, -HW1 + .5, 2.4); lampAt(c, 1.2, -HD1 + .5, 6);
    const rug = new THREE.Mesh(new THREE.CircleGeometry(1.9, 40), M(0xffffff, { map: ctex(256, 256, (g, w) => { g.fillStyle = '#5b1f2e'; g.fillRect(0, 0, w, w); for (let r = 120; r > 8; r -= 18) { g.strokeStyle = r % 36 ? '#d9a441' : '#8e3446'; g.lineWidth = 6; g.beginPath(); g.arc(w / 2, w / 2, r, 0, 7); g.stroke(); } }) })); rug.rotation.x = -Math.PI / 2; rug.position.set(0, .005, .3); scene.add(rug);
    /* 문 (북) */
    const door = makeDoor(c, 0, -HD1 + .06, 0, 0, false); obj('door', door.d, [0, -HD1 + 1.1], '별지도 문');
    /* 책상 + 관측 일기 (서) */
    let desk = MD('desk'); if (!desk) { desk = new THREE.Group(); desk.add(at(box(1.8, .08, .85, M(0x7a4a2a)), 0, .78, 0)); for (const [x, z] of [[-.82, -.36], [.82, -.36], [-.82, .36], [.82, .36]]) desk.add(at(box(.08, .78, .08, M(0x4a2c1a)), x, .39, z)); }
    const diary = ctex(256, 180, (g, w, h) => { g.fillStyle = '#f5ecd2'; g.fillRect(0, 0, w, h); g.fillStyle = '#5a3a22'; g.font = '26px Jua, sans-serif'; g.fillText('달 관측 일기', 50, 40); g.strokeStyle = '#c8b48a'; for (let y = 60; y < h; y += 24) { g.beginPath(); g.moveTo(16, y); g.lineTo(w - 16, y); g.stroke(); } });
    { const pp = at(new THREE.Mesh(new THREE.PlaneGeometry(.42, .3), M(0xffffff, { map: diary })), -.3, .825, .05); pp.rotation.x = -Math.PI / 2; desk.add(pp); }
    const dL = new THREE.PointLight(0xffd59a, 4, 3.5, 2); dL.position.set(-.5, 1.3, .1); desk.add(dL);
    faceTo(desk, -HW1 + .5, -.4, 0, -.4); scene.add(desk); obj('desk', desk, [-HW1 + 1.5, -.4], '책상 위 관측 일기'); col(-HW1 + .5, -1.0, .55); col(-HW1 + .5, .2, .55);
    let chair = MD('chair'); if (!chair) { chair = new THREE.Group(); chair.add(at(box(.5, .06, .5, M(0x7a4a2a)), 0, .48, 0)); chair.add(at(box(.5, .6, .06, M(0x7a4a2a)), 0, .8, -.22)); }
    faceTo(chair, -2.5, .9, -HW1, .9); scene.add(chair); obj('chair', chair, [-1.8, .9], '의자', 1.5); col(-2.5, .9, .32);
    /* 서랍장 (북서) */
    let cab = MD('cabinet'), drawer, torchMesh; if (cab) { drawer = byName(cab, 'drawer'); torchMesh = byName(cab, 'torch'); } else { cab = new THREE.Group(); cab.add(at(box(1.1, 1.15, .55, M(0x4a2c1a)), 0, .58, 0)); drawer = new THREE.Group(); drawer.add(at(box(.96, .3, .5, M(0x7a4a2a)), 0, 0, 0)); drawer.position.set(0, .82, .04); cab.add(drawer); }
    const lockTex = ctex(256, 96, (g, w, h) => { g.fillStyle = '#10163a'; g.fillRect(0, 0, w, h); ['cres', 'first', 'full', 'last'].forEach((k, i) => { g.strokeStyle = '#ffc85a'; g.lineWidth = 3; g.strokeRect(10 + i * 60, 18, 52, 60); g.fillStyle = '#ffc85a'; g.font = '28px Jua'; g.fillText('?', 28 + i * 60, 58); }); });
    cab.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.5, .19), M(0xffffff, { map: lockTex, e: 0x222244, ei: .3 })), 0, .45, .3));
    faceTo(cab, -2.2, -HD1 + .4, -2.2, 0); scene.add(cab); obj('cab', cab, [-2.2, -HD1 + 1.3], '그림 자물쇠 서랍장'); col(-2.2, -HD1 + .4, .62);
    /* 책장 (동) */
    let shelf = MD('shelf'); if (!shelf) { shelf = new THREE.Group(); shelf.add(at(box(1.9, 2.3, .45, M(0x4a2c1a)), 0, 1.15, -.02)); }
    faceTo(shelf, HW1 - .3, .2, 0, .2); scene.add(shelf); obj('shelf', shelf, [HW1 - 1.3, .2], '책장', 1.9); col(HW1 - .3, -.5, .5); col(HW1 - .3, .9, .5);
    /* 지구의 (북동) */
    const gt = ctex(256, 128, (g, w, h) => { g.fillStyle = '#2b6cb0'; g.fillRect(0, 0, w, h); g.fillStyle = '#48a868'; for (let i = 0; i < 14; i++) { g.beginPath(); g.ellipse(rnd(0, w), rnd(20, h - 20), rnd(10, 34), rnd(8, 22), rnd(0, 3), 0, 7); g.fill(); } });
    let globe = MD('globe'), ball; if (globe) { ball = byName(globe, 'globe_ball'); if (ball) ball.material = M(0xffffff, { map: gt, r: .45 }); } else { globe = new THREE.Group(); globe.add(at(c.cyl(.03, .03, .7, M(0xc9953e), 8), 0, .42, 0)); ball = at(new THREE.Mesh(new THREE.SphereGeometry(.3, 28, 18), M(0xffffff, { map: gt })), 0, 1.0, 0); ball.rotation.z = .41; globe.add(ball); }
    globe.position.set(2.9, 0, -HD1 + .8); globe.rotation.y = -.6; scene.add(globe); obj('globe', globe, [2.3, -HD1 + 1.7], '계절 지구의', 1.7); col(2.9, -HD1 + .8, .4);
    /* 어두운 구석 상자 (남동, 불빛 없음) */
    let chest = MD('chest'), lid = null; if (chest) lid = byName(chest, 'chest_lid'); else { chest = new THREE.Group(); chest.add(at(box(1.0, .5, .6, M(0x6b3d22)), 0, .25, 0)); lid = new THREE.Group(); lid.position.set(0, .5, -.3); lid.add(at(box(1.0, .12, .6, M(0x7a4a2a)), 0, .06, .3)); chest.add(lid); }
    faceTo(chest, HW1 - .8, HD1 - .7, 0, 0); scene.add(chest); obj('chest', chest, [HW1 - 1.6, HD1 - 1.5], '어두운 구석 상자', 1.7); col(HW1 - .8, HD1 - .7, .6);
    const shade = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: .55, depthWrite: false })); shade.rotation.x = -Math.PI / 2; shade.position.set(HW1 - 1.1, .01, HD1 - 1.1); scene.add(shade);
    /* 장식 스탠드 (헛다리) */
    const deco = lampAt(c, HW1 - .5, -HD1 + .5, 5); obj('lamp', deco, [HW1 - 1.3, -HD1 + 1.3], '스탠드', 1.5);
    return { door, drawer, drawerZ0: drawer ? drawer.position.z : 0, torchMesh, ball, lid, lidX0: lid ? lid.rotation.x : 0 };
  },
  objects: {
    desk(a) { a.look('📖 달 관측 일기', `<div class="paper">음력 <b>3일</b> — 해 진 뒤 서쪽 하늘, <b>오른쪽</b>이 눈썹처럼 가늘게 빛남<br>음력 <b>7~8일</b> — 남쪽 하늘, <b>오른쪽 반</b>이 밝음<br>음력 <b>15일</b> — 동쪽에서 떠오르는 <b>둥근</b> 달<br>음력 <b>22~23일</b> — 한밤중에 뜨는 <b>왼쪽 반</b>이 밝은 달</div><p class="small">일기장 맨 끝에 “서랍 자물쇠는 달이 보이는 날짜 순서!”라고 적혀 있어요.</p>`, 'diary'); },
    chair(a) { a.toast('의자 방석을 들춰 봤지만 먼지뿐이에요.'); },
    lamp(a) { a.toast('따뜻한 불빛의 스탠드예요. 특별한 건 없어 보여요.'); },
    cab(a) {
      if (a.flag('cab')) return a.toast('서랍은 이미 열려 있어요.');
      a.lock({ type: 'order', title: '🗄️ 그림 자물쇠 서랍장', intro: '서랍에 달 그림 버튼 5개가 있어요. 그런데 칸은 4개뿐이에요.', items: [['cres', '초승달'], ['first', '상현달'], ['full', '보름달'], ['last', '하현달'], ['wane', '그믐달']].map(([k, n]) => ({ k, n, svg: moonSvg(k) })), order: ['cres', 'first', 'full', 'last'],
        ok: '딸깍! 서랍이 스르르 열렸어요.', onSolve: () => { a.setFlag('cab'); a.give('torch', '어두운 곳을 비출 수 있겠어요.'); } });
    },
    shelf(a) {
      const html = `<div class="paper"><b>『계절은 왜 바뀔까?』</b><br>지구는 자전축이 기울어진 채 태양 둘레를 돌아요. 그래서 <b>여름</b>에는 태양의 남중 고도가 <b>가장 높고</b> 낮이 길며, <b>겨울</b>에는 남중 고도가 <b>가장 낮고</b> 낮이 짧아요. <b>봄·가을</b>에는 그 <b>중간</b>쯤이에요.</div>`;
      if (!a.flag('mapA')) { a.setFlag('mapA'); a.look('📚 책장', html + '<p>책 사이에서 종이 한 장이 툭 떨어졌어요!</p>', 'seasonbook'); setTimeout(() => a.give('mapA', '찢어진 별지도의 반쪽이에요.'), 400); }
      else a.look('📚 책장', html, 'seasonbook');
    },
    globe(a) {
      if (a.flag('globe')) return a.toast('지구의가 천천히 돌고 있어요.');
      a.lock({ type: 'match', title: '🌍 계절 지구의', intro: '받침대에 이름표 세 칸이 있어요. 계절마다 맞는 설명을 골라 끼워야 해요.', left: ['☀️ 여름', '❄️ 겨울', '🌸 봄 · 🍂 가을'], right: ['남중 고도가 가장 낮고 낮이 짧다', '남중 고도가 중간쯤이다', '남중 고도가 가장 높고 낮이 길다'], answer: [2, 0, 1],
        ok: '지구의가 빙글 돌더니 받침대에서 무언가 떨어졌어요!', onSolve: () => { a.setFlag('globe'); a.give('star1', '뒷면에 숫자가 새겨져 있어요.'); } });
    },
    chest(a, sel) {
      if (a.flag('chest')) return a.toast('상자는 비어 있어요.');
      if (sel !== 'torch' && sel !== 'uv') return a.toast('너무 어두워서 상자 안이 하나도 안 보여요.<br><small>빛이 있으면 좋겠어요…</small>', 3000);
      a.setFlag('chest'); a.look('🔦 상자 안을 비추니…', '<p>상자 바닥에 찢어진 종이가 붙어 있어요. 별 그림이 그려져 있어요!</p>'); setTimeout(() => a.give('mapB', '찢어진 별지도의 다른 반쪽이에요.'), 400);
    },
    door(a) {
      if (a.flag('door1')) return a.next();
      if (!a.has('starmap')) return a.look('🚪 별지도 문', `<p>문에 네 자리 숫자 자물쇠가 있고, 옆에 이렇게 새겨져 있어요.</p><div class="paper">“완성된 별지도를 가진 자만 이 문의 숫자를 안다.”</div>${a.has('mapA') || a.has('mapB') ? '<p class="small">별지도 조각은 아래 소지품에서 두 조각을 차례로 누르면 합쳐져요.</p>' : ''}`);
      a.lock({ type: 'number', title: '🚪 별지도 문', intro: starMapSvg(), placeholder: '네 자리 숫자', max: 4, answer: '5734', ok: '철컥! 문이 열렸어요. 다음 방으로!', onSolve: () => { a.setFlag('door1'); setTimeout(() => a.next(), 1300); } });
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(0); if (a.flag('cab') && r.drawer) { r.drawer.position.z = Math.min(r.drawerZ0 + .35, r.drawer.position.z + dt); if (r.torchMesh) r.torchMesh.visible = false; } if (r.ball) r.ball.rotation.y += dt * (a.flag('globe') ? 1.2 : .05); if (a.flag('chest') && r.lid) r.lid.rotation.x = Math.max(r.lidX0 - 1.2, r.lid.rotation.x - dt * 2); if (a.flag('door1')) openDoor(r.door, dt); },
};

/* ---------- 방 2 : 빛의 실험실 ---------- */
const HW2 = 4.6, HD2 = 3.8, H2 = 3.3;
const RAINBOW = [['red', '빨강', '#e53935'], ['orange', '주황', '#fb8c00'], ['yellow', '노랑', '#fdd835'], ['green', '초록', '#43a047'], ['blue', '파랑', '#1e88e5'], ['indigo', '남색', '#3949ab'], ['violet', '보라', '#8e24aa']];
const ARROWS = ['up', 'right', 'up', 'left', 'down'];
function boardCanvas(lit) { return (g, w, h) => { g.fillStyle = '#23412f'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8d6e63'; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14); g.fillStyle = '#e8f5e9cc'; g.font = '30px Jua, sans-serif'; g.fillText('실험 노트', 30, 50); g.font = '22px Jua, sans-serif'; g.fillText('1. 산성 용액 → 푸른 리트머스 종이가 붉게', 30, 95); g.fillText('2. 빛은 프리즘을 지나면 여러 색으로 나뉜다', 30, 130); g.fillText('3. 비밀 메모는 보이지 않는 잉크로!', 30, 165); if (lit) { g.fillStyle = '#d8b4ff'; g.shadowColor = '#b388ff'; g.shadowBlur = 20; g.font = '54px sans-serif'; g.fillText('⬆  ➡  ⬆  ⬅  ⬇', 70, 240); g.font = '22px Jua, sans-serif'; g.fillText('실험실 문 화살표 순서', 150, 275); g.shadowBlur = 0; } }; }
const room2 = {
  id: 'lab', name: '빛의 실험실', bounds: { type: 'rect', hw: HW2, hd: HD2 }, start: { x: 0, z: HD2 - 1.3, yaw: 0 }, backStart: { x: 1.6, z: -HD2 + 1.4, yaw: Math.PI }, bg: 0x0e1a1a, exposure: 1.1,
  models: ['circuit', 'burntable', 'prismshelf', 'workbench', 'door', 'pendant'],
  intro: '🧪 <b>빛의 실험실</b><br>문은 화살표 자물쇠예요. 이 방 실험을 차례로 해결해 보세요. 서재에서 가져온 물건도 쓸모가 있어요!',
  hints: ['실험대 용액 중 <b>산성</b>(식초·레몬즙·탄산수)만 고르면 건전지를 얻어요. 건전지를 골라 회로판에 쓰세요.', '선반의 보라 셀로판지와 서재에서 가져온 손전등을 소지품에서 차례로 누르면 <b>자외선 손전등</b>이 돼요. 그걸 골라 작업대 위 칠판을 비춰 보세요.', '칠판의 숨은 화살표: ⬆ ➡ ⬆ ⬅ ⬇. 회로판에서 얻은 프리즘은 창문에 쓰고, 무지개 순서는 빨주노초파남보예요.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, MD, byName, col, obj } = c;
    const tile = ctex(256, 256, (g, w) => { g.fillStyle = '#cfd8dc'; g.fillRect(0, 0, w, w); g.strokeStyle = '#90a4ae'; g.lineWidth = 4; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, w); g.moveTo(0, i * 64); g.lineTo(w, i * 64); g.stroke(); } }, [5, 4]);
    c.rectRoom({ hw: HW2, hd: HD2, h: H2, floor: tile, wall: wallTex(ctex, rnd, '#2e4a4a', '#1f3333', '#37474f'), ceil: 0x1f2a2a });
    scene.add(new THREE.HemisphereLight(0xb2ebf2, 0x263238, .8)); scene.add(new THREE.AmbientLight(0x406060, .3));
    for (const [x, z] of [[-2, 0], [2, 0]]) { let p = MD('pendant'); if (!p) { p = new THREE.Group(); p.add(at(cyl(.25, .35, .2, M(0x37474f)), 0, 0, 0)); } p.position.set(x, H2 - 1.0, z); scene.add(p); const L = new THREE.PointLight(0xfff1d0, 7, 7, 2); L.position.set(x, H2 - 1.3, z); scene.add(L); }
    const door = makeDoor(c, 1.6, -HD2 + .06, 1.6, 0, false); obj('door', door.d, [1.6, -HD2 + 1.1], '화살표 자물쇠 문');
    const back = makeDoor(c, 0, HD2 - .06, 0, 0, true); obj('back', back.d, [0, HD2 - 1.1], '서재로 돌아가기');
    /* 회로판 (북) */
    let ci = MD('circuit'), bulbs = null; if (ci) bulbs = byName(ci, 'bulbs'); else { ci = new THREE.Group(); ci.add(at(box(1.6, 1.1, .08, M(0x263238)), 0, 1.6, 0)); bulbs = new THREE.Group(); for (const x of [-.35, .35]) bulbs.add(at(sph(.07, M(0xfff7d6, { e: 0xfff2b0, ei: .05 }), 12), x, 1.78, .07)); ci.add(bulbs); }
    const prismBox = new THREE.Group(); prismBox.add(at(box(.3, .2, .25, M(0x8d6e63)), 0, 0, 0)); const pbLid = at(box(.32, .04, .27, M(0xa1887f)), 0, .12, 0); prismBox.add(pbLid); prismBox.position.set(.62, 1.05, .14); ci.add(prismBox);
    faceTo(ci, -1.4, -HD2 + .05, -1.4, 0); scene.add(ci); obj('circuit', ci, [-1.4, -HD2 + 1.1], '전기 회로판');
    /* 실험대 (서) */
    let bt = MD('burntable'); if (!bt) { bt = new THREE.Group(); bt.add(at(box(1.4, .06, .7, M(0x37474f)), 0, .9, 0)); bt.add(at(box(1.3, .87, .6, M(0x455a64)), 0, .44, 0)); }
    [0xfff59d, 0xffe082, 0xe1f5fe, 0xf8bbd0, 0xeceff1, 0x80deea].forEach((col2, i) => bt.add(at(cyl(.05, .05, .2, M(col2, { t: true, op: .8, r: .1 }), 12), -.5 + i * .2, 1.03, .18)));
    faceTo(bt, -HW2 + .45, -1.0, 0, -1.0); scene.add(bt); obj('burn', bt, [-HW2 + 1.4, -1.0], '용액 실험대'); col(-HW2 + .45, -1.5, .45); col(-HW2 + .45, -.5, .45);
    /* 프리즘 선반 (동) */
    let ps = MD('prismshelf'); if (!ps) { ps = new THREE.Group(); ps.add(at(box(1.3, .9, .5, M(0x7a4a2a)), 0, .45, 0)); }
    const film = at(box(.3, .01, .2, M(0x9c27b0, { t: true, op: .7, e: 0x4a148c, ei: .4 })), -.3, .92, .1); ps.add(film);
    faceTo(ps, HW2 - .35, -1.4, 0, -1.4); scene.add(ps); obj('prism', ps, [HW2 - 1.3, -1.4], '빛 실험 선반'); col(HW2 - .35, -1.9, .4); col(HW2 - .35, -.9, .4);
    /* 창문 (동쪽 벽) + 프리즘 받침 */
    const win = new THREE.Group(); win.add(at(box(.08, 1.3, 1.3, M(0x5d4037)), 0, 1.7, 0)); { const pp = at(new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1), new THREE.MeshBasicMaterial({ color: 0xbfe3ff })), -.05, 1.7, 0); pp.rotation.y = -Math.PI / 2; win.add(pp); }
    const stand = at(cyl(.12, .16, 1.0, M(0x546e7a)), -.6, .5, 0); win.add(stand);
    const prismMesh = at(new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, .26, 3), M(0xe0f7fa, { t: true, op: .7, r: .05, m: .2 })), -.6, 1.13, 0); prismMesh.rotation.z = Math.PI / 2; prismMesh.visible = false; win.add(prismMesh);
    win.position.set(HW2 - .05, 0, 1.6); scene.add(win); obj('window', win, [HW2 - 1.2, 1.6], '달빛 창문', 1.7); col(HW2 - .65, 1.6, .25);
    const beam = new THREE.Mesh(new THREE.PlaneGeometry(HW2 * 2 - 1, .1), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .25 })); beam.position.set(0, 1.4, 1.2); beam.visible = false; scene.add(beam);
    const rbTex = ctex(256, 64, (g, w, h) => RAINBOW.forEach(([, , cc], i) => { g.fillStyle = cc; g.fillRect(0, i * h / 7, w, h / 7 + 1); }));
    const rainbow = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .6), new THREE.MeshBasicMaterial({ map: rbTex, transparent: true, opacity: .9 })); rainbow.position.set(-HW2 + .03, 2.45, .2); rainbow.rotation.y = Math.PI / 2; rainbow.visible = false; scene.add(rainbow);
    /* 작업대 + 칠판 (서) */
    let wb = MD('workbench'), gears = null; if (wb) gears = byName(wb, 'gears'); else { wb = new THREE.Group(); wb.add(at(box(1.6, .08, .7, M(0x8d6e63)), 0, .9, 0)); wb.add(at(box(1.5, .86, .6, M(0x5d4037)), 0, .43, 0)); gears = new THREE.Group(); gears.add(at(cyl(.15, .15, .04, M(0xb0bec5, { m: .8 }), 12), .4, .96, 0)); wb.add(gears); }
    faceTo(wb, -HW2 + .45, 2.0, 0, 2.0); scene.add(wb); obj('bench', wb, [-HW2 + 1.4, 2.5], '작업대 톱니바퀴', 1.6); col(-HW2 + .45, 1.3, .5); col(-HW2 + .45, 2.7, .5);
    const bPlain = ctex(512, 300, boardCanvas(false)), bLit = ctex(512, 300, boardCanvas(true)); const bMat = M(0xffffff, { map: bPlain, r: .9 });
    const board = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.0), bMat); board.position.set(-HW2 + .03, 2.15, 2.0); board.rotation.y = Math.PI / 2;
    const bg = new THREE.Group(); bg.add(board); scene.add(bg); obj('board', bg, [-HW2 + 1.4, 1.5], '작업대 위 칠판', 1.8);
    return { door, back, bulbs, pbLid, film, prismMesh, beam, rainbow, gears, bMat, bLit };
  },
  objects: {
    back(a) { a.back(); },
    burn(a) {
      if (a.flag('burn')) return a.toast('실험이 끝난 용액들이에요.');
      const items = [['vin', '식초', '🍶'], ['lem', '레몬즙', '🍋'], ['soda', '탄산수', '🫧'], ['soap', '비눗물', '🧼'], ['lime', '석회수', '🥛'], ['clean', '유리 세정제', '🧴']].map(([k, n, e]) => ({ k, n, e }));
      a.lock({ type: 'pick', title: '🧪 용액 실험대', intro: '실험대 상자에 쪽지가 있어요.<div class="paper">“<b>푸른 리트머스 종이를 붉게 바꾸는</b> 용액만 <b>모두</b> 골라 상자에 넣어라. 그러면 상자가 열린다.”</div>', items, need: ['vin', 'lem', 'soda'],
        ok: '상자가 덜컥 열렸어요!', onSolve: () => { a.setFlag('burn'); a.give('battery', '회로에 끼울 수 있겠어요.'); } });
    },
    circuit(a, sel) {
      if (a.flag('circuit')) return a.toast('전구 두 개가 환하게 켜져 있어요.');
      if (!a.flag('bat')) { if (sel === 'battery') { a.take('battery'); a.setFlag('bat'); a.toast('🔋 건전지를 끼웠어요. 이제 전선을 연결해 봐요!'); return; } return a.look('🔌 전기 회로판', '<p>전구 두 개와 전선이 있는데 <b>전지 끼우는 곳이 비어 있어요.</b> 옆에 작은 상자가 잠겨 있어요.</p><p class="small">전구가 켜지면 상자가 열린대요.</p>'); }
      a.lock({ type: 'quiz', title: '🔌 전선 연결하기', intro: '회로판의 스위치를 맞게 올려야 해요. 두 문제를 연달아 맞혀야 불이 켜져요.', qs: [['전지 2개로 전구를 <b>더 밝게</b> 켜려면 전지를 어떻게 연결할까요?', ['전지 2개를 직렬로 연결', '전지 2개를 병렬로 연결', '전지 1개만 연결'], 0], ['전구 2개 중 하나를 빼도 <b>나머지 전구가 계속 켜져 있으려면</b> 전구를 어떻게 연결할까요?', ['전구를 직렬로 연결', '전구를 병렬로 연결', '전구를 하나로 합치기'], 1]],
        ok: '번쩍! 전구가 켜지고 상자가 열렸어요.', onSolve: () => { a.setFlag('circuit'); a.give('prism', '빛을 여러 색으로 나누는 유리예요.'); } });
    },
    prism(a) {
      if (!a.flag('film')) { a.setFlag('film'); a.look('🔬 빛 실험 선반', '<div class="paper">빛 실험 메모: 보라 셀로판지를 <b>손전등</b>에 씌우면 보이지 않는 잉크 글씨를 볼 수 있다.</div><p>선반 위 보라색 셀로판지를 챙겼어요.</p>', 'filmmemo'); setTimeout(() => a.give('film', '손전등과 합칠 수 있을 것 같아요.'), 400); return; }
      a.look('🔬 빛 실험 선반', '<div class="paper">빛 실험 메모: 보라 셀로판지를 <b>손전등</b>에 씌우면 보이지 않는 잉크 글씨를 볼 수 있다.</div><p>돋보기, 거울, 볼록 렌즈가 놓여 있어요. 지금 필요한 건 없어 보여요.</p>');
    },
    window(a, sel) {
      if (a.flag('rainbow')) return a.toast('서쪽 벽에 무지개가 떠 있어요.');
      if (!a.flag('prismSet')) { if (sel === 'prism') { a.take('prism'); a.setFlag('prismSet'); a.toast('🔺 받침대에 프리즘을 올렸어요. 달빛이 프리즘을 지나 반대쪽 벽에 비쳐요!', 3200); return; } return a.toast('창문으로 하얀 달빛이 들어와요. 앞에 빈 받침대가 있어요.'); }
      a.lock({ type: 'order', title: '🌈 무지개 이름표', intro: '반대쪽 벽에 무지개가 생겼는데 색 이름표가 바닥에 떨어져 있어요. <b>위에서부터</b> 차례대로 붙여 주세요. (7칸)', items: RAINBOW.map(([k, n]) => ({ k, n, e: '🏷️' })), order: RAINBOW.map(r => r[0]),
        ok: '무지개가 반짝이더니 벽 틈에서 별 조각이 떨어졌어요!', onSolve: () => { a.setFlag('rainbow'); a.give('star2', '뒷면에 숫자가 새겨져 있어요.'); } });
    },
    bench(a) { if (!a.flag('gear')) { a.setFlag('gear'); a.toast('작업대에서 반짝이는 <b>톱니바퀴</b>를 하나 챙겼어요. 어딘가 빠진 곳에 끼울 수 있겠어요.', 3200); setTimeout(() => a.give('gear', '무언가의 빠진 부품 같아요.'), 300); return; } a.toast('작업대 위에 공구들이 놓여 있어요.'); },
    board(a, sel) {
      if (sel === 'uv' || a.flag('uvSeen')) { const first = !a.flag('uvSeen'); a.setFlag('uvSeen'); return a.look('🔮 숨은 글씨', `<div class="paper" style="background:#1b1030;color:#e1bee7;text-align:center;font-size:30px">⬆ ➡ ⬆ ⬅ ⬇<br><small style="font-size:16px">실험실 문 화살표 순서</small></div>${first ? '<p>자외선 빛을 비추니 보라색 글씨가 나타났어요!</p>' : ''}`, 'arrows'); }
      if (sel === 'torch') return a.toast('그냥 손전등으로는 아무것도 안 보여요. 보이지 않는 잉크라던데…');
      a.look('📋 실험 노트 칠판', '<div class="paper">1. 산성 용액 → 푸른 리트머스 종이가 붉게<br>2. 빛은 프리즘을 지나면 여러 색으로 나뉜다<br>3. 비밀 메모는 <b>보이지 않는 잉크</b>로!</div><p class="small">칠판 아래쪽이 비어 있는데, 왠지 무언가 적혀 있을 것 같아요.</p>');
    },
    door(a) {
      if (a.flag('door2')) return a.next();
      a.lock({ type: 'dir', title: '🚪 화살표 자물쇠', intro: '화살표 버튼을 순서대로 눌러야 열리는 문이에요. 실험실 어딘가에 순서가 숨겨져 있대요.', answer: ARROWS, ok: '찰칵! 문이 열렸어요. 천문대로!', onSolve: () => { a.setFlag('door2'); setTimeout(() => a.next(), 1300); } });
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(1); const pw = a.flag('circuit'); if (r.bulbs) r.bulbs.traverse(o => { if (o.isMesh && o.material && o.material.emissiveIntensity !== undefined) o.material.emissiveIntensity = pw ? 6 : .05; }); if (pw && r.pbLid) r.pbLid.rotation.x = Math.max(-1.4, r.pbLid.rotation.x - dt * 2); if (r.film) r.film.visible = !a.flag('film'); r.prismMesh.visible = a.flag('prismSet'); r.beam.visible = a.flag('prismSet'); r.rainbow.visible = a.flag('prismSet'); if (r.gears) { r.gears.visible = true; r.gears.rotation.y += dt * (pw ? 2 : 0); } if (a.flag('uvSeen') && r.bMat.map !== r.bLit) { r.bMat.map = r.bLit; r.bMat.needsUpdate = true; } if (a.flag('door2')) openDoor(r.door, dt); openDoor(r.back, 0); },
};

/* ---------- 방 3 : 천문대 돔 ---------- */
const R3 = 5.5, H3 = 4;
const PLANETS = [['mer', '수성', '🟤'], ['ven', '금성', '🟡'], ['ear', '지구', '🌍'], ['mar', '화성', '🔴'], ['jup', '목성', '🟠']];
const room3 = {
  id: 'dome', name: '천문대 돔', bounds: { type: 'circle', r: R3 }, start: { x: 0, z: R3 - 1.4, yaw: 0 }, bg: 0x05081a, exposure: 1.15,
  models: ['telescope', 'orrery', 'desk', 'safe', 'lamp', 'door', 'shelf', 'chair'],
  intro: '🔭 <b>천문대 돔</b><br>마지막 방이에요! 별 조각 4개가 모두 있어야 금고를 열 수 있대요.',
  hints: ['실험실에서 가져온 톱니바퀴를 골라 태양계 모형에 쓰세요. 태양에서 가까운 행성부터: 수성 → 금성 → 지구 → 화성 → 목성.', '망원경 렌즈 덮개는 렌즈 <b>넓이</b>를 물어요. 책상 메모에 렌즈 <b>지름</b>이 있어요. 반지름 = 지름 ÷ 2, 넓이 = 반지름 × 반지름 × 3.14.', '렌즈 넓이는 10 × 10 × 3.14 = <b>314</b>. 금고는 화면의 그림 순서대로 별 조각 숫자를 쓰면 돼요 (🔭 🌙 🪐 🌈). 소지품의 별 조각을 눌러 숫자를 확인하세요.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, MD, byName, col, obj } = c;
    const floor = new THREE.Mesh(new THREE.CircleGeometry(R3, 64), M(0xffffff, { map: woodTex(ctex, rnd, 30) })); floor.rotation.x = -Math.PI / 2; scene.add(floor);
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(R3, R3, H3, 64, 1, true), M(0xffffff, { map: wallTex(ctex, rnd, '#1b2457', '#141a42', '#5a3a22'), side: THREE.BackSide })); wall.material.map.wrapS = THREE.RepeatWrapping; wall.material.map.repeat.set(8, 1); wall.position.y = H3 / 2; scene.add(wall);
    const sky = ctex(1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#05081a'); gr.addColorStop(1, '#16205a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(255,255,255,${rnd(.2, .95)})`; const s = Math.random() < .06 ? 2.4 : 1.1; g.fillRect(rnd(0, w), rnd(0, h), s, s); } });
    const dome = new THREE.Mesh(new THREE.SphereGeometry(R3, 48, 20, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ map: sky, side: THREE.BackSide })); dome.position.y = H3; scene.add(dome);
    const brass = M(0xc9953e, { r: .35, m: .8 }); for (let i = 0; i < 4; i++) { const rib = new THREE.Mesh(new THREE.TorusGeometry(R3 - .04, .05, 8, 48, Math.PI), brass); rib.position.y = H3; rib.rotation.y = i * Math.PI / 4; scene.add(rib); }
    scene.add(new THREE.HemisphereLight(0x8d9bff, 0x2a1a10, .85)); scene.add(new THREE.AmbientLight(0x404a80, .4));
    lampAt(c, -3.6, 3.4); lampAt(c, 3.7, 3.2); lampAt(c, 3.4, -3.4, 6);
    const door = makeDoor(c, 0, -R3 + .1, 0, 0, false); obj('door', door.d, [0, -R3 + 1.2], '천문대 큰 문');
    const back = makeDoor(c, 0, R3 - .1, 0, 0, true); obj('back', back.d, [0, R3 - 1.2], '실험실로 돌아가기');
    /* 망원경 */
    let tel = MD('telescope'); if (!tel) { tel = new THREE.Group(); tel.add(at(cyl(.55, .7, .25, M(0x26305f)), 0, .12, 0)); tel.add(at(cyl(.22, .3, 1.1, M(0x26305f)), 0, .75, 0)); const tube = new THREE.Group(); tube.name = 't_tube'; tube.add(at(cyl(.24, .3, 2.8, M(0x3a4fa8)), 0, .35, 0)); tube.position.y = 1.6; tube.rotation.x = -.84; tel.add(tube); }
    const cap = at(cyl(.32, .32, .06, M(0x8e3446, { r: .4 }), 24), 0, 1.95, 0); (byName(tel, 't_tube') || tel).add(cap);
    tel.position.set(0, 0, -.6); scene.add(tel); obj('tel', tel, [0, .7], '큰 망원경', 2.0); col(0, -.6, .85);
    /* 태양계 모형 */
    let orr = MD('orrery'), arms = null; if (orr) arms = byName(orr, 'orrery_arms'); else { orr = new THREE.Group(); orr.add(at(cyl(.3, .4, .8, M(0x4a2c1a)), 0, .4, 0)); arms = new THREE.Group(); arms.add(at(sph(.14, M(0xffc107, { e: 0xffa000, ei: .6 })), 0, 1.0, 0)); [.35, .55, .75].forEach((r, i) => arms.add(at(sph(.05, M([0x90caf9, 0xef9a9a, 0xffcc80][i])), r, 1.0, 0))); orr.add(arms); }
    orr.position.set(-3.3, 0, -2.3); scene.add(orr); obj('orrery', orr, [-2.5, -1.6], '멈춘 태양계 모형', 1.7); col(-3.3, -2.3, .55);
    /* 책상 + 메모 */
    let desk = MD('desk'); if (!desk) { desk = new THREE.Group(); desk.add(at(box(1.8, .08, .85, M(0x7a4a2a)), 0, .78, 0)); }
    const memo = ctex(256, 160, (g, w, h) => { g.fillStyle = '#fff8e1'; g.fillRect(0, 0, w, h); g.fillStyle = '#5d4037'; g.font = '24px Jua, sans-serif'; g.fillText('망원경 정비 메모', 30, 40); g.font = '20px Jua, sans-serif'; g.fillText('렌즈 지름 : 20 cm', 30, 85); g.fillText('원주율 : 3.14', 30, 120); });
    { const pp = at(new THREE.Mesh(new THREE.PlaneGeometry(.36, .23), M(0xffffff, { map: memo })), .3, .825, .05); pp.rotation.x = -Math.PI / 2; desk.add(pp); }
    faceTo(desk, -R3 + .9, 1.2, 0, 1.2); scene.add(desk); obj('desk', desk, [-R3 + 2.0, 1.2], '책상 위 메모'); col(-R3 + .9, .6, .55); col(-R3 + .9, 1.8, .55);
    let chair = MD('chair'); if (chair) { faceTo(chair, -3.4, 2.7, -R3, 2.7); scene.add(chair); obj('chair', chair, [-2.8, 2.7], '의자', 1.4); col(-3.4, 2.7, .3); }
    /* 책장 (헛다리) */
    let shelf = MD('shelf'); if (!shelf) { shelf = new THREE.Group(); shelf.add(at(box(1.9, 2.3, .45, M(0x4a2c1a)), 0, 1.15, 0)); }
    faceTo(shelf, R3 - .55, .8, 0, .8); scene.add(shelf); obj('shelf', shelf, [R3 - 1.7, .8], '별자리 책장', 1.8); col(R3 - .6, .2, .5); col(R3 - .6, 1.4, .5);
    /* 금고 */
    let sf = MD('safe'), sDoor = null, sScreen = null; if (sf) { sDoor = byName(sf, 'safe_door'); sScreen = byName(sf, 'safe_screen'); } else { sf = new THREE.Group(); sf.add(at(box(.9, 1.1, .8, M(0x455a64, { m: .6 })), 0, .55, 0)); }
    const sTex = ctex(256, 96, (g, w, h) => { g.fillStyle = '#0d1b2a'; g.fillRect(0, 0, w, h); g.font = '50px sans-serif'; g.textAlign = 'center'; g.fillText('🔭🌙🪐🌈', w / 2, 66); });
    const plate = at(new THREE.Mesh(new THREE.PlaneGeometry(.7, .26), M(0xffffff, { map: sTex, e: 0x223355, ei: .4 })), 0, 1.08, .22); sf.add(plate);
    faceTo(sf, 3.0, -3.8, 0, 0); scene.add(sf); obj('safe', sf, [2.3, -2.9], '별 조각 금고', 1.7); col(3.0, -3.8, .55);
    const moonGlow = new THREE.PointLight(0xbfd4ff, 0, 6, 2); moonGlow.position.set(0, 3.5, -2); scene.add(moonGlow);
    return { door, back, arms, cap, sDoor, sDoorY0: sDoor ? sDoor.rotation.y : 0, sScreen, moonGlow };
  },
  objects: {
    back(a) { a.back(); },
    chair(a) { a.toast('천문대 의자예요. 앉아서 쉬고 싶지만 시간이 없어요!'); },
    shelf(a) { a.look('📚 별자리 책장', '<div class="paper">『별자리 이야기』 — 북두칠성은 일곱 개의 별, 카시오페이아는 W 모양 다섯 개의 별로 이루어져 있어요.</div><p class="small">재미있는 책이지만 지금 필요한 단서는 아닌 것 같아요.</p>'); },
    desk(a) { a.look('📝 망원경 정비 메모', '<div class="paper">렌즈 <b>지름</b> : 20 cm<br>원주율 : 3.14<br><small>※ 렌즈 덮개는 렌즈 넓이를 알아야 열린다.</small></div>', 'lensmemo'); },
    orrery(a, sel) {
      if (a.flag('orrery')) return a.toast('행성들이 태양 둘레를 빙글빙글 돌고 있어요.');
      if (!a.flag('gearIn')) { if (sel === 'gear') { a.take('gear'); a.setFlag('gearIn'); a.toast('⚙️ 톱니바퀴를 끼웠어요! 이제 행성 구슬을 제자리에 놓아 봐요.', 3000); return; } return a.look('🪐 멈춘 태양계 모형', '<p>태양계 모형이 멈춰 있어요. 받침대 속 <b>톱니바퀴 하나가 빠져 있어요.</b> 바닥에는 행성 구슬들이 흩어져 있어요.</p>'); }
      a.lock({ type: 'order', title: '🪐 행성 구슬 놓기', intro: '태양에서 <b>가까운 행성부터</b> 차례대로 구슬을 끼워요.', items: PLANETS.map(([k, n, e]) => ({ k, n, e })), order: PLANETS.map(p => p[0]),
        ok: '태양계 모형이 돌기 시작하더니 받침대 서랍이 열렸어요!', onSolve: () => { a.setFlag('orrery'); a.give('star3', '뒷면에 숫자가 새겨져 있어요.'); } });
    },
    tel(a) {
      if (a.flag('tel')) return a.look('🔭 망원경 속 하늘', `<div style="text-align:center">${moonSvg('full')}</div><p>둥근 보름달이 환하게 보여요.</p>`);
      a.lock({ type: 'number', title: '🔭 렌즈 덮개 자물쇠', intro: '망원경 렌즈에 덮개가 씌워져 있고 숫자 자물쇠가 달려 있어요.<div class="paper">“렌즈의 <b>넓이</b>(cm²)를 입력하시오.”</div>', placeholder: '넓이 (숫자만)', max: 6, answer: ['314', '314.0'], wrong: v => (String(v).trim() === '1256' ? '1256? 지름을 반지름으로 쓴 건 아닐까요?' : String(v).trim() === '62.8' ? '그건 원주(둘레)예요. 넓이를 구해요!' : null),
        ok: '덮개가 열렸어요! 망원경 받침대에서 별 조각이 반짝여요.', onSolve: () => { a.setFlag('tel'); a.give('star4', '뒷면에 숫자가 새겨져 있어요.'); } });
    },
    safe(a) {
      if (a.flag('safe')) return a.toast('금고는 비어 있어요. 열쇠를 가지고 큰 문으로!');
      const n = ['star1', 'star2', 'star3', 'star4'].filter(a.has).length;
      a.lock({ type: 'number', title: '🔐 별 조각 금고', intro: `<p>금고 화면에 그림 네 개가 떠 있어요.</p><div class="paper" style="text-align:center;font-size:34px">🔭 🌙 🪐 🌈</div><p class="small">“별 조각 뒷면의 숫자를 그림 순서대로.” · 가진 별 조각 ${n}/4 (소지품을 눌러 숫자 확인)</p>`, placeholder: '네 자리 숫자', max: 4, answer: '4792',
        ok: '금고가 열렸어요! 안에 커다란 열쇠가 있어요.', onSolve: () => { a.setFlag('safe'); a.give('key', '천문대 큰 문의 열쇠예요!'); } });
    },
    door(a, sel) {
      if (a.flag('exit')) return;
      if (sel !== 'key') return a.toast(a.has('key') ? '🗝️ 열쇠를 아래 소지품에서 골라서 문을 눌러 봐요!' : '커다란 열쇠 구멍이 있는 문이에요. 열쇠가 필요해요.', 2600);
      a.take('key'); a.setFlag('exit'); a.good(); a.toast('철커덕… 천문대 문이 열렸어요!', 2000); a.win();
    },
  },
  onFrame(dt, tt, a) { const r = a.refsOf(2); if (r.arms) r.arms.rotation.y += dt * (a.flag('orrery') ? .8 : 0); if (a.flag('tel') && r.cap) { r.cap.visible = false; r.moonGlow.intensity = 4; } if (a.flag('safe') && r.sDoor) r.sDoor.rotation.y = Math.max(r.sDoorY0 - 1.6, r.sDoor.rotation.y - dt * 1.5); if (r.sScreen && a.flag('safe')) r.sScreen.material.emissive?.set(0x5aff8a); if (a.flag('exit')) openDoor(r.door, dt); openDoor(r.back, 0); },
};

export default {
  id: 'g6-star-3d', title: '천문대의 비밀', emoji: '🔭', subtitle: '6학년 · 과학 · 수학', grade: 6, homeUrl: '../../',
  theme: {},
  story: `<p>별지기 할머니의 천문대에 놀러 왔다가 문이 모두 잠겨 버렸어요! 탈출하려면 <b>서재 → 빛의 실험실 → 천문대 돔</b>을 차례로 지나야 해요.</p><p>방마다 물건을 조사하고, 얻은 <b>소지품을 골라 다른 물건에 쓰거나 서로 합쳐야</b> 해요. 앞 방에서 얻은 물건이 뒤 방에서 필요할 수도 있어요. 막히면 💡 힌트를 열 수 있지만 기록에 남아요!</p>`,
  winText: `<p>새벽빛이 천문대 돔으로 쏟아져요. 별지기 할머니가 웃으며 말해요. <i>“달의 모양, 계절, 산과 염기, 전기, 빛, 태양계, 원의 넓이까지… 진짜 별지기가 다 됐구나!”</i></p>`,
  firstToast: '방 안의 물건을 조사해 단서를 찾아요. 📒 수첩에 단서가 모여요!',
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
    key: { n: '천문대 열쇠', e: '🗝️', d: '천문대 큰 문의 열쇠예요!' },
  },
  combos: [
    ['mapA', 'mapB', 'starmap', '두 조각을 맞추니 별지도가 완성됐어요!', a => a.note('starmap', '🗺️ 완성된 별지도', starMapSvg())],
    ['torch', 'film', 'uv', '손전등에 보라 셀로판지를 씌웠어요!'],
  ],
  rooms: [room1, room2, room3],
};
