/* 6학년 「비밀 요원 본부」 — 방 3개 (앞으로 나아가되, 뒤 방으로 돌아갈 수도 있는 구조)
   달빛 문방구(위장 가게) → 스티커 사진기 승강기 → 육각형 작전 상황실 → 레이저 문 → 요원 의무실과 비밀 차고 → 요원 자동차로 터널 탈출
   교과: 비와 비율(할인율·백분율, 가로에 대한 세로의 비율, 걸린 시간에 대한 간 거리의 비율), 원기둥·원뿔·구(밑면 둘레, 돌려 만든 입체도형),
         전기의 이용(전지 직렬·병렬, 전자석), 우리 몸(기관의 위치, 자극이 전달되는 과정)
   메타: 작전실 터널 지도(비밀 잉크로 쓴 길이) + 차고 주행 기록(걸린 시간)으로 갈림길마다 더 빠른 터널을 골라 탈출해요. */

/* ---------- 공통 도우미 ---------- */
const TXT = (g, s, x, y, size, col = '#333', al = 'center') => { g.font = `${size}px Jua, sans-serif`; g.fillStyle = col; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const label = (c, w, h, text, bg, fg, size) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(256, Math.round(256 * h / w), (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); TXT(g, text, W / 2, H / 2, size, fg); }) }));
const basic = (c, col, op = 1, add = false) => new c.THREE.MeshBasicMaterial({ color: col, transparent: op < 1 || add, opacity: op, depthWrite: !(op < 1 || add), blending: add ? c.THREE.AdditiveBlending : c.THREE.NormalBlending, side: c.THREE.DoubleSide });
const screen = (c, w, h, pw, ph, draw) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(pw, ph, draw) }));
const glowTxt = (c, w, h, pw, ph, draw) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(pw, ph, (g, W, H) => { g.clearRect(0, 0, W, H); draw(g, W, H); }), transparent: true, depthWrite: false, blending: c.THREE.AdditiveBlending }));
const plane = (c, w, h, m, x, y, z, ry = 0) => { const p = new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.y = ry; return p; };
const limbAt = (c, g, a, b, r1, r2, mat) => { const { THREE } = c; const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b); const m = new THREE.Mesh(new THREE.CylinderGeometry(r2, r1, A.distanceTo(B), 10), mat); m.position.copy(A).add(B).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); g.add(m); return m; };

/* ---------- 스티커 사진기 (문방구와 본부에 하나씩) ---------- */
function photoBooth(c, sign) {
  const { THREE, M, box, at } = c; const g = new THREE.Group();
  const body = M(0xf06292, { r: .5 }), dark = M(0x2a1630, { r: .8 });
  g.add(at(box(1.5, 2.3, .08, body), 0, 1.15, -.62)); for (const s of [-1, 1]) g.add(at(box(.08, 2.3, 1.3, body), s * .71, 1.15, 0)); g.add(at(box(1.5, .1, 1.3, body), 0, 2.3, 0));
  g.add(at(box(1.34, .02, 1.2, dark), 0, .02, 0)); g.add(at(box(1.34, 2.2, .02, dark), 0, 1.15, -.57));
  g.add(at(box(.5, .45, .06, M(0x111111)), 0, 1.55, -.52)); g.add(at(sph2(c, .08, M(0x333333, { m: .6, r: .3 })), 0, 1.85, -.52));
  g.add(at(box(.5, .06, .3, M(0x5d4037)), 0, .5, -.3));
  const curtain = new THREE.Group(); curtain.position.set(-.67, 0, .66); g.add(curtain);
  const ct = new THREE.Mesh(new THREE.PlaneGeometry(1.34, 1.75), new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: .9, map: c.ctex(128, 128, (gg, w, h) => { for (let i = 0; i < 8; i++) { gg.fillStyle = i % 2 ? '#ec407a' : '#fce4ec'; gg.fillRect(i * 16, 0, 16, h); } }) }));
  ct.position.set(.67, 1.3, 0); curtain.add(ct); curtain.scale.x = .32;
  g.add(at(box(1.5, .04, .04, M(0xbdbdbd, { m: .7 })), 0, 2.2, .66));
  g.add(at(label(c, 1.5, .34, sign, '#311b92', '#ff80ab', 34), 0, 2.55, .58));
  const neon = at(box(1.45, .04, .04, M(0xff4081, { e: 0xff4081, ei: 1.6 })), 0, 2.36, .67); g.add(neon);
  g.add(at(box(.16, .3, .1, M(0x263238, { m: .5 })), .82, 1.2, .5)); g.add(at(box(.1, .02, .02, M(0x111)), .82, 1.28, .56));
  const led = at(sph2(c, .025, M(0xff3030, { e: 0xff3030, ei: 1.5 })), .82, 1.12, .56); g.add(led);
  for (let i = 0; i < 4; i++) g.add(at(box(.2, .26, .01, M([0xfff59d, 0x80deea, 0xffab91, 0xce93d8][i], { e: 0x222222 })), .755, 1.8 - (i % 2) * .3, -.25 + Math.floor(i / 2) * .3)), g.children[g.children.length - 1].rotation.y = Math.PI / 2;
  const L = new THREE.PointLight(0xff5fa2, 3, 4, 1.5); L.position.set(0, 2.0, 1.0); g.add(L);
  return { g, curtain, led, L };
}
function sph2(c, r, m) { return new c.THREE.Mesh(new c.THREE.SphereGeometry(r, 12, 10), m); }

/* ---------- 방 1 : 달빛 문방구 ---------- */
const HW0 = 4.2, HD0 = 3.4, H0 = 2.8;
const SALE = [['🖍️', '색연필', 4000, 3000], ['📒', '공책', 2000, 1200], ['🧽', '지우개', 500, 450], ['✏️', '필통', 8000, 6400], ['🎨', '스케치북', 3000, 2100]];
const FRAMES = [['a', 4, 5], ['b', 6, 8], ['c', 8, 10], ['d', 10, 12], ['e', 12, 15], ['f', 9, 12]];
const frameSVG = (w, h) => { const s = 5; return `<svg viewBox="0 0 90 90" width="78"><rect x="${45 - w * s / 2 * .7}" y="${45 - h * s / 2 * .7}" width="${w * s * .7}" height="${h * s * .7}" fill="#fff8e1" stroke="#ad1457" stroke-width="3" rx="3"/><circle cx="45" cy="${45 - h * s * .7 * .12}" r="${w * s * .7 * .18}" fill="#f8bbd0"/></svg>`; };
const room1 = {
  id: 'shop', name: '달빛 문방구', bounds: { type: 'rect', hw: HW0 - .5, hd: HD0 - .5 }, start: { x: -.6, z: 2.2, yaw: -.35 }, backStart: { x: 2.9, z: -1.3, yaw: 2.6 }, bg: 0x120c08, exposure: 1.25,
  models: ['agentCar'],
  decoys: ['shutter', 'candy', 'photo'],
  intro: '🏪 <b>달빛 문방구</b><br>알록달록 학용품이 빼곡한 작은 문방구. 주인 할머니는 안 보이고, 계산대 위 낡은 TV가 지지직거려요. 구석에는 분홍빛 <b>스티커 사진기</b>가…',
  hints: ['계산대의 <b>TV 영상</b>을 먼저 봐요. 회전 진열대의 <b>비밀 펜</b>은 건전지가 없어요. 계산대에서 <b>건전지</b>를 구해 소지품에서 차례로 눌러 합쳐요.', '<b>자외선 비밀 펜</b>을 골라 <b>할인 게시판</b>을 비추면 뽑기 기계 암호 규칙이 나타나요. 할인 <b>금액</b>이 아니라 할인 <b>율</b>을 비교해요. 사진기에서는 요원 카드를 고른 뒤, 가로에 대한 세로의 비율이 1.25인 사진틀만 골라요.', '뽑기: 공책 (2000 − 1200) ÷ 2000 = 0.4 → <b>공책 · 40%</b> (필통은 1600원 깎았지만 20%). 사진틀: 세로 ÷ 가로 = 1.25 → <b>4×5, 8×10, 12×15</b>.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, col, obj } = c;
    // 벽지, 바닥, 천장
    const paper = ctex(256, 256, (g, w, h) => { g.fillStyle = '#fbefd6'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 32) { g.fillStyle = 'rgba(240,150,150,.18)'; g.fillRect(x, 0, 12, h); } for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(255,200,80,.25)'; TXT(g, '★', rnd(0, w), rnd(0, h), 14, 'rgba(230,160,60,.35)'); } }, [4, 1]);
    for (const [x, z, ry, w] of [[0, -HD0, 0, HW0 * 2], [0, HD0, Math.PI, HW0 * 2], [-HW0, 0, Math.PI / 2, HD0 * 2], [HW0, 0, -Math.PI / 2, HD0 * 2]]) { scene.add(plane(c, w, H0, M(0xffffff, { map: paper, r: .9 }), x, H0 / 2, z, ry)); }
    const wainM = M(0x8d5a3b, { r: .6 });
    for (const [x, z, w, d] of [[0, -HD0 + .03, HW0 * 2, .06], [0, HD0 - .03, HW0 * 2, .06], [-HW0 + .03, 0, .06, HD0 * 2], [HW0 - .03, 0, .06, HD0 * 2]]) { scene.add(at(box(w, .85, d, wainM), x, .43, z)); scene.add(at(box(w + .02, .05, d + .04, M(0x6d4c41)), x, .87, z)); scene.add(at(box(w + .02, .1, d + .04, M(0xfff3e0)), x, H0 - .05, z)); }
    const planks = ctex(256, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = `hsl(${28 + rnd(-3, 3)},${45 + rnd(-6, 6)}%,${46 + rnd(-6, 6)}%)`; g.fillRect(0, i * 32, w, 32); g.fillStyle = 'rgba(60,30,10,.45)'; g.fillRect(0, i * 32, w, 2); g.fillRect((i * 97) % w, i * 32, 2, 32); } }, [3, 3]);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(HW0 * 2, HD0 * 2), M(0xffffff, { map: planks, r: .7 })); fl.rotation.x = -Math.PI / 2; scene.add(fl);
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(HW0 * 2, HD0 * 2), M(0xfff8ec, { r: .95 })); ce.rotation.x = Math.PI / 2; ce.position.y = H0; scene.add(ce);
    for (const x of [-1.8, 1.4]) { scene.add(at(box(1.3, .06, .22, M(0xeeeeee)), x, H0 - .05, 0)); scene.add(at(box(1.2, .04, .08, M(0xffffff, { e: 0xfff6e0, ei: 1.4 })), x, H0 - .1, 0)); const L = new THREE.PointLight(0xfff1dc, 7, 8, 1.2); L.position.set(x, H0 - .35, 0); scene.add(L); }
    // 천장 삼각 깃발 줄
    for (const [z, x1, x2] of [[-1.2, -4, 4], [1.0, -4, 4]]) { const n = 14; for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = x1 + (x2 - x1) * t, y = H0 - .15 - Math.sin(t * Math.PI) * .25; const f = new THREE.Mesh(new THREE.ConeGeometry(.09, .2, 3), M([0xef5350, 0xffca28, 0x66bb6a, 0x42a5f5, 0xab47bc][i % 5], { r: .8 })); f.rotation.x = Math.PI; f.position.set(x, y - .1, z); scene.add(f); } }
    scene.add(new THREE.HemisphereLight(0xfff2dc, 0x5a4030, 1.0)); scene.add(new THREE.AmbientLight(0x4a3a30, .45));
    // 북쪽 벽 진열장 (학용품 빼곡)
    const shelf = new THREE.Group(); const sw = 2.6, sh = 2.2; shelf.add(at(box(sw, sh, .05, M(0x6d4c41)), 0, sh / 2, -.22)); for (const s of [-1, 1]) shelf.add(at(box(.05, sh, .45, M(0x6d4c41)), s * sw / 2, sh / 2, 0));
    for (let lv = 0; lv < 4; lv++) { const y = .1 + lv * .52; shelf.add(at(box(sw, .04, .45, M(0x795548)), 0, y, 0)); let x = -sw / 2 + .06; while (x < sw / 2 - .15) { const w = rnd(.08, .22), h = rnd(.18, .42); const bx = at(box(w, h, rnd(.2, .34), M(new THREE.Color().setHSL(rnd(0, 1), .6, .55).getHex(), { r: .7 })), x + w / 2, y + .02 + h / 2, rnd(-.05, .05)); shelf.add(bx); x += w + .02; } }
    shelf.position.set(-2.75, 0, -HD0 + .26); scene.add(shelf); col(-3.6, -HD0 + .3, .45); col(-2.75, -HD0 + .3, .45); col(-1.9, -HD0 + .3, .45);
    // 뽑기 기계 두 대
    const gc = new THREE.Group(); const caps = [];
    for (const s of [-1, 1]) { const m = new THREE.Group(); m.position.x = s * .42; m.add(at(box(.6, .9, .55, M(s < 0 ? 0xe53935 : 0x1e88e5, { r: .45 })), 0, .45, 0)); const dome = at(sph(.3, M(0xffffff, { t: true, op: .25, r: .05 }), 18), 0, 1.2, 0); m.add(dome); m.add(at(cyl(.31, .31, .06, M(s < 0 ? 0xe53935 : 0x1e88e5)), 0, .93, 0));
      for (let i = 0; i < 16; i++) { const a = rnd(0, 6.28), r = rnd(0, .2); const cp = at(sph(.06, M([0xffeb3b, 0xff7043, 0x66bb6a, 0xab47bc, 0x29b6f6][i % 5], { r: .4 }), 8), Math.cos(a) * r, 1.0 + rnd(.02, .25), Math.sin(a) * r); m.add(cp); caps.push(cp); }
      const dial = at(cyl(.09, .09, .05, M(0xeeeeee, { m: .4 }), 14), 0, .62, .29); dial.rotation.x = Math.PI / 2; m.add(dial); m.add(at(box(.14, .03, .02, M(0x9e9e9e)), 0, .62, .32)); m.add(at(box(.2, .16, .04, M(0x212121)), 0, .25, .28)); m.add(at(label(c, .5, .12, s < 0 ? '🎁 행운 뽑기' : '🕶️ 요원 뽑기', '#fff', '#c62828', 30), 0, .82, .28)); gc.add(m); }
    const capOut = at(sph(.07, M(0xffd54f, { r: .3 }), 12), .42, .2, .32); capOut.visible = false; gc.add(capOut);
    gc.add(at(label(c, 1.4, .26, '한 번에 500원 · 다이얼 2개', '#fffde7', '#5d4037', 30), 0, 1.75, -.2));
    faceTo(gc, .5, -HD0 + .35, .5, 0); scene.add(gc); obj('gacha', gc, [.5, -1.8], '뽑기 기계'); col(.1, -HD0 + .4, .38); col(.9, -HD0 + .4, .38);
    // 스티커 사진기 (북동쪽 구석) = 본부로 내려가는 승강기
    const bt = photoBooth(c, '📸 스티커 사진'); faceTo(bt.g, 3.15, -2.55, 3.15, 0); scene.add(bt.g); obj('booth', bt.g, [3.1, -1.1], '스티커 사진기', 2.0); col(2.7, -2.7, .55); col(3.6, -2.7, .55); col(3.15, -3.0, .55);
    // 회전 진열대 (비밀 펜)
    const sp = new THREE.Group(); sp.add(at(cyl(.3, .32, .05, M(0x9e9e9e, { m: .5 }), 16), 0, .03, 0)); sp.add(at(cyl(.025, .025, 1.75, M(0xbdbdbd, { m: .7 }), 8), 0, .9, 0)); const spin = new THREE.Group(); spin.position.y = 1.0; sp.add(spin);
    for (let i = 0; i < 4; i++) { const face = new THREE.Group(); face.rotation.y = i * Math.PI / 2; spin.add(face); face.add(at(box(.42, 1.1, .02, M(0xd7ccc8)), 0, 0, .16)); for (let k = 0; k < 6; k++) { const isPen = i === 0 && k === 1; const card = at(box(.15, .24, .03, M(isPen ? 0x212121 : new THREE.Color().setHSL(rnd(0, 1), .55, .6).getHex(), { r: .6 })), -.09 + (k % 2) * .18, .34 - Math.floor(k / 2) * .34, .19); face.add(card); if (isPen) { face.add(at(box(.03, .17, .03, M(0xffd54f, { m: .5 })), .09, .34, .22)); face.add(at(label(c, .13, .05, '🕶️ 비밀 펜', '#212121', '#ffd54f', 40), .09, .45, .206)); } } }
    sp.position.set(-2.2, 0, -1.1); scene.add(sp); obj('pens', sp, [-2.2, 0], '회전 진열대'); col(-2.2, -1.1, .4);
    // 계산대 + TV + 건전지
    const ct = new THREE.Group(); ct.add(at(box(.7, .95, 2.8, M(0xa1887f, { r: .6 })), 0, .48, 0)); ct.add(at(box(.8, .05, 2.9, M(0x6d4c41)), 0, .97, 0)); ct.add(at(box(.02, .7, 2.6, M(0xffecb3)), -.36, .5, 0));
    ct.position.set(3.45, 0, .75); scene.add(ct); for (const z of [-.4, .4, 1.2, 2.0]) col(3.45, z, .45);
    const tvG = new THREE.Group(); tvG.add(at(box(.62, .5, .5, M(0x5d4037, { r: .5 })), 0, .25, 0)); tvG.add(at(box(.08, .2, .08, M(0x333)), -.2, .58, -.1)); tvG.add(at(box(.08, .2, .08, M(0x333)), .2, .58, -.1));
    const tvS = screen(c, .44, .34, 256, 200, (g, w, h) => { g.fillStyle = '#0d2b2b'; g.fillRect(0, 0, w, h); g.fillStyle = '#163f3f'; g.beginPath(); g.arc(w / 2, h * .42, 34, 0, 7); g.fill(); g.fillRect(w / 2 - 60, h * .62, 120, 80); g.strokeStyle = '#ffd54f'; g.lineWidth = 4; for (const s of [-1, 1]) { g.beginPath(); g.arc(w / 2 + s * 15, h * .4, 11, 0, 7); g.stroke(); } g.fillStyle = '#c62828'; g.fillRect(0, h - 34, w, 34); TXT(g, '긴급 · 부엉이 국장', w / 2, h - 17, 22, '#fff'); for (let y = 0; y < h; y += 4) { g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, y, w, 1); } });
    tvS.position.set(0, .26, .255); tvG.add(tvS); faceTo(tvG, 3.35, -.25, 0, -.25); tvG.position.y = 1.0; scene.add(tvG); obj('tv', tvG, [2.3, -.25], '낡은 TV');
    const btG = new THREE.Group(); btG.add(at(box(.36, .3, .16, M(0xffca28, { r: .5 })), 0, .15, 0)); for (let i = 0; i < 6; i++) { const b = at(cyl(.025, .025, .1, M(i % 2 ? 0x212121 : 0xe53935, { m: .3 }), 8), -.12 + (i % 3) * .12, .28 + Math.floor(i / 3) * .0, .02 - Math.floor(i / 3) * .05); btG.add(b); } btG.add(at(label(c, .34, .08, '🔋 건전지 500원', '#fff', '#c62828', 34), 0, .16, .085));
    const reg = at(box(.34, .2, .3, M(0x455a64, { m: .3 })), 0, 1.1, 1.6); scene.add(reg); reg.position.x = 3.45;
    faceTo(btG, 3.3, 1.0, 0, 1.0); btG.position.y = .995; scene.add(btG); obj('batt', btG, [2.3, 1.0], '건전지 진열대');
    const pig = at(sph(.1, M(0xf48fb1, { r: .4 }), 12), 3.5, 1.08, 2.0); pig.scale.set(1.3, 1, 1); scene.add(pig);
    // 사진 액자 (헛다리, 사실은 복선)
    const ph = new THREE.Group(); ph.add(at(box(.6, .72, .04, M(0x8d6e63)), 0, 0, 0)); ph.add(at(screen(c, .5, .62, 200, 248, (g, w, h) => { g.fillStyle = '#f3e5d0'; g.fillRect(0, 0, w, h); g.fillStyle = '#9e9e9e'; g.beginPath(); g.arc(w / 2, 70, 44, Math.PI, 0); g.fill(); g.fillStyle = '#f1c9a5'; g.beginPath(); g.arc(w / 2, 96, 42, 0, 7); g.fill(); g.strokeStyle = '#5d4037'; g.lineWidth = 5; for (const s of [-1, 1]) { g.beginPath(); g.arc(w / 2 + s * 17, 92, 13, 0, 7); g.stroke(); } g.fillStyle = '#7e57c2'; g.fillRect(w / 2 - 60, 140, 120, 80); TXT(g, '달빛 할머니', w / 2, 232, 22, '#5d4037'); }), 0, 0, .025));
    faceTo(ph, HW0 - .03, -1.6, 0, -1.6); ph.position.y = 1.85; scene.add(ph); obj('photo', ph, [2.4, -1.6], '벽의 사진 액자');
    // 할인 게시판 (서쪽 벽)
    const sb = new THREE.Group(); sb.add(at(box(1.9, 1.15, .05, M(0x8d6e63)), 0, 0, 0));
    sb.add(at(screen(c, 1.8, 1.05, 720, 420, (g, w, h) => { g.fillStyle = '#c8a46b'; g.fillRect(0, 0, w, h); for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(90,60,20,${rnd(.05, .15)})`; g.fillRect(rnd(0, w), rnd(0, h), 3, 3); } TXT(g, '🏷️ 오늘의 할인!', w / 2, 40, 40, '#b71c1c'); SALE.forEach(([e, n, a, b], i) => { const x = 20 + i * 140, y = 90; g.fillStyle = '#fffde7'; g.fillRect(x, y, 128, 250); g.fillStyle = '#e53935'; g.fillRect(x, y, 128, 10); TXT(g, e, x + 64, y + 52, 46); TXT(g, n, x + 64, y + 110, 26, '#333'); TXT(g, `${a}원`, x + 64, y + 160, 26, '#777'); g.strokeStyle = '#c62828'; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 22, y + 162); g.lineTo(x + 106, y + 158); g.stroke(); TXT(g, '↓', x + 64, y + 190, 22, '#c62828'); TXT(g, `${b}원`, x + 64, y + 222, 30, '#c62828'); }); TXT(g, '(할머니 손글씨: 공책이 제일 싸요~)', w / 2, 384, 22, '#4e342e'); }), 0, 0, .03));
    const sbUV = glowTxt(c, 1.7, .26, 680, 104, (g, w, h) => { TXT(g, '★ 요원 뽑기 암호: 할인율이 가장 큰 물건 · 그 할인율(%) ★', w / 2, h / 2, 30, '#d18cff'); }); sbUV.position.set(0, -.36, .04); sbUV.visible = false; sb.add(sbUV);
    faceTo(sb, -HW0 + .04, .55, 0, .55); sb.position.y = 1.55; scene.add(sb); obj('sale', sb, [-3.0, .55], '할인 게시판');
    // 과자 진열대 (헛다리)
    const cd = new THREE.Group(); cd.add(at(box(1.2, .7, .6, M(0x8d6e63)), 0, .35, 0)); for (let i = 0; i < 6; i++) { const j = at(cyl(.11, .11, .26, M(0xe3f2fd, { t: true, op: .4, r: .05 }), 12), -.42 + (i % 3) * .42, .84, -.14 + Math.floor(i / 3) * .28); cd.add(j); for (let k = 0; k < 5; k++) cd.add(at(sph(.035, M([0xff5252, 0xffeb3b, 0x69f0ae, 0x40c4ff, 0xe040fb][(i + k) % 5]), 6), j.position.x + rnd(-.05, .05), .76 + k * .03, j.position.z + rnd(-.05, .05))); cd.add(at(cyl(.12, .12, .03, M(0xd32f2f), 12), j.position.x, .98, j.position.z)); }
    cd.position.set(-3.3, 0, 2.5); scene.add(cd); obj('candy', cd, [-2.3, 2.2], '추억의 과자 진열대'); col(-3.3, 2.5, .6);
    // 앞문 + 셔터 (헛다리)
    const dr = new THREE.Group(); dr.add(at(box(1.4, 2.3, .06, M(0x90a4ae, { m: .4 })), 0, 1.15, -.03)); dr.add(at(box(1.2, 2.0, .02, M(0x0b1020)), 0, 1.1, .01)); dr.add(at(new THREE.Mesh(new THREE.PlaneGeometry(1.2, 2.0), M(0xffffff, { r: .6, map: ctex(64, 128, (g, w, h) => { g.fillStyle = '#5c6670'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 8) { g.fillStyle = '#48525a'; g.fillRect(0, y, w, 2); } }) })), 0, 1.1, .005)); dr.add(at(label(c, 1.0, .2, '달빛 문방구 · 문 닫았어요', '#fff8e1', '#5d4037', 28), 0, 1.55, .03));
    faceTo(dr, .8, HD0 - .02, .8, 0); scene.add(dr); obj('shutter', dr, [.8, 2.35], '앞문');
    // 간판 등
    scene.add(at(label(c, 2.0, .4, '🌙 달빛 문방구', '#1a237e', '#ffe082', 40), -.8, 2.45, -HD0 + .03));
    return { bt, sbUV, capOut, spin };
  },
  objects: {
    shutter(a) { a.toast('앞문 밖은 셔터가 내려져 있어요. 밖으로 나가는 게 아니라 안으로 들어가야 해요!', 2400); },
    candy(a) { a.toast('추억의 알록달록 사탕이에요. 맛있겠지만… 지금은 임무 중!', 2000); },
    photo(a) { a.toast('‘달빛 할머니’ 사진이에요. 동그란 안경이 꼭 부엉이 눈 같아요. 🦉', 2400); },
    tv(a) {
      a.done('tv');
      a.look('📺 긴급 영상 — 부엉이 국장', '<div class="paper">화면 속에 동그란 안경을 쓴 사람의 그림자가 보여요. 지지직…<br><i>“후보생, 잘 왔다. 나는 별똥별 요원단의 <b>부엉이 국장</b>이다. 이 문방구 아래 우리 본부에 <b>변장의 달인 ‘카멜레온’</b>이 숨어들어 봉쇄를 걸었다. 요원들은 모두 갇혔어. 밖에 있던 너만 들어올 수 있다.<br>본부 입구는 저 <b>스티커 사진기</b>다.<br>① 너의 <b>요원 카드</b>는 <b>뽑기 기계</b> 속에 넣어 두었다. 뽑기 암호는 <b>보이지 않는 글씨</b>로 써 두었으니, 요원의 필수품 <b>비밀 펜</b>으로 찾아라.<br>② 사진기에서는 <b>요원 규격 사진틀</b>을 모두 골라야 한다. 요원 증명사진은 <b>가로에 대한 세로의 비율이 1.25</b>다.<br>행운을 빈다!”</i> …지지직.</div>', 'tv');
    },
    pens(a) {
      if (a.flag('pens')) return a.toast('회전 진열대가 빙글빙글. 비밀 펜 자리는 비었어요.');
      a.setFlag('pens'); a.give('pen', '건전지가 있어야 불빛이 켜져요.');
      a.look('🖊️ 회전 진열대', '<div class="paper">빙글 돌리자 까만 포장 하나에 별 스티커가! <b>“요원용 비밀 펜 — 보이지 않는 잉크 + 자외선 불빛 (건전지 별매)”</b><br>비밀 펜을 챙겼어요. 그런데 불빛을 켜려면 <b>건전지</b>가 있어야 해요.</div>');
    },
    batt(a) {
      if (a.flag('batt')) return a.toast('건전지 진열대예요. 할머니께 드릴 쪽지는 남겨 두었어요.');
      a.setFlag('batt'); a.give('cell', '작은 건전지 한 개.');
      a.toast('‘건전지 500원’… 쪽지에 “할머니, 내일 꼭 드릴게요!”라고 써 두고 하나 집었어요. 🔋', 2600);
    },
    sale(a, sel) {
      if (sel === 'uv' || a.flag('saleuv')) {
        a.setFlag('saleuv'); a.done('sale');
        return a.look('🏷️ 할인 게시판 (자외선)', `<div class="paper">보랏빛 불빛을 비추자 게시판 아래에 숨은 글씨가 떠올라요!<br><b style="color:#7b1fa2">★ 요원 뽑기 암호: 할인율이 가장 큰 물건 · 그 할인율(%) ★</b><br><br>${SALE.map(([e, n, x, y]) => `${e} ${n}: ${x}원 → <b>${y}원</b>`).join('<br>')}</div>`, 'sale');
      }
      a.look('🏷️ 할인 게시판', `<div class="paper">${SALE.map(([e, n, x, y]) => `${e} ${n}: <s>${x}원</s> → <b>${y}원</b>`).join('<br>')}<br><small>게시판 아래쪽이 이상하게 비어 있어요. 무언가 보이지 않게 적혀 있는 걸까요?</small></div>`);
    },
    gacha(a) {
      if (a.flag('gacha')) return a.toast('요원 뽑기 기계는 이제 비었어요.');
      if (!a.flag('saleuv')) return a.toast('파란 ‘요원 뽑기’ 기계에 다이얼이 두 개(물건 이름, %)! 옆에 작은 글씨: “암호는 보이지 않는 잉크로 할인 게시판에.”', 2800);
      a.lock({ type: 'dial', title: '🕶️ 요원 뽑기 기계', intro: '<div class="paper">게시판의 숨은 글씨: <b>할인율이 가장 큰 물건 · 그 할인율(%)</b><br><small>할인율 = 깎아 준 금액 ÷ 원래 값</small></div>', wheels: [['색연필', '지우개', '필통', '스케치북', '공책'], ['10%', '20%', '25%', '30%', '40%']], answer: ['공책', '40%'],
        ok: '드르륵… 통! 캡슐이 굴러 나왔어요!', onSolve: () => { a.setFlag('gacha'); setTimeout(() => a.look('🟡 요원 캡슐', '<div class="paper">캡슐을 열자 <b>요원 카드</b>(사진 칸은 비어 있음)와 글자가 적힌 긴 <b>암호 띠</b>가 들어 있어요.<br>띠: <b>사 비 호 일 물 밀 는 사 함 번 삼 일</b><br>띠 끝에 작게: <i>“글자 사이 3.1cm · 한 바퀴 = 글자 4칸”</i></div>', 'strip'), 1300); setTimeout(() => { a.give('agentcard', '사진 칸이 비어 있는 요원 카드예요.'); a.give('strip', '원기둥에 감으면 읽을 수 있대요.'); }, 1700); } });
    },
    booth(a, sel) {
      if (a.flag('booth')) return a.next();
      if (sel !== 'agentcard') return a.toast(a.has('agentcard') ? '💳 요원 카드를 골라 카드 투입구에 넣어 봐요!' : '스티커 사진기 옆 투입구에 ‘요원 카드를 넣으세요’라고 적혀 있어요. 커튼 안은 깜깜해요.', 2400);
      a.lock({ type: 'pick', title: '📸 요원 사진 등록', intro: '<div class="paper">화면: <b>“요원 카드 확인. 요원 규격 사진틀을 <u>모두</u> 고르세요.”</b><br><small>규격은 국장님 영상에서 말해 줬어요. (가로 × 세로, 단위 cm)</small></div>',
        items: FRAMES.map(([k, w, h]) => ({ k, n: `가로 ${w} × 세로 ${h}`, svg: frameSVG(w, h) })), need: ['a', 'c', 'e'],
        ok: '찰칵! 플래시가 번쩍!', onSolve: () => { a.setFlag('booth'); a.done('booth'); setTimeout(() => a.look('📸 찰칵!', '<div class="paper">요원 카드에 내 사진이 쏙 들어갔어요. 화면: <b>“후보생 확인. 본부로 내려갑니다.”</b><br>커튼이 스르륵 닫히고… 덜컹! 사진기 바닥이 승강기처럼 아래로 아래로 내려가요!</div>'), 1300); setTimeout(() => a.next(), 4200); } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0);
    r.sbUV.visible = a.flag('saleuv'); r.sbUV.material.opacity = .75 + Math.sin(tt * 3) * .25;
    r.capOut.visible = a.flag('gacha');
    r.spin.rotation.y = a.flag('pens') ? r.spin.rotation.y + dt * .4 : Math.sin(tt * .3) * .2;
    const b = r.bt; b.led.material.emissive.set(a.flag('booth') ? 0x40ff70 : 0xff3030);
    b.curtain.scale.x = a.flag('booth') ? Math.min(1, b.curtain.scale.x + dt * .8) : .32;
    if (a.flag('booth')) { b.L.intensity = 3 + (Math.sin(tt * 20) > .6 ? 6 : 0); b.g.position.y = Math.sin(tt * 40) * .006; }
  },
};

/* ---------- 방 2 : 육각형 작전 상황실 ---------- */
const AP = 6.3, RR = AP / Math.cos(Math.PI / 6), H1 = 5.4;
const wpos = (deg, s = 0, d = 0) => { const p = deg * Math.PI / 180; return [AP * Math.sin(p) + s * Math.cos(p) - d * Math.sin(p), -AP * Math.cos(p) + s * Math.sin(p) + d * Math.cos(p)]; };
const onWall = (c, g, deg, s, y, d = .06) => { const [x, z] = wpos(deg, s, d), [tx, tz] = wpos(deg, s, d + 1); c.faceTo(g, x, z, tx, tz); g.position.y = y; c.scene.add(g); };
const STRIP = '사비호일물밀는사함번삼일';
const wrapTable = k => { let s = '<table style="margin:6px auto;border-collapse:collapse;font-size:20px">'; for (let r = 0; r * k < STRIP.length; r++) { s += '<tr>'; for (let j = 0; j < k; j++) s += `<td style="border:1px solid #bbb;width:30px;text-align:center;padding:2px">${STRIP[r * k + j] || ''}</td>`; s += '</tr>'; } return s + '</table>'; };
const readCols = k => { let o = ''; for (let j = 0; j < k; j++) for (let i = j; i < STRIP.length; i += k) o += STRIP[i]; return o; };
function circuitSVG() {
  const cell = (x, y, flip) => `<rect x="${x}" y="${y - 7}" width="18" height="14" fill="#ffd54f" stroke="#333"/><rect x="${flip ? x - 4 : x + 18}" y="${y - 3}" width="4" height="6" fill="#333"/><text x="${flip ? x + 13 : x + 5}" y="${y + 4}" font-size="10">+</text>`;
  const bulb = (x, y, on) => `<circle cx="${x}" cy="${y}" r="8" fill="${on ? '#fff59d' : '#eee'}" stroke="#333"/>`;
  const P = (i, t, inner) => `<g transform="translate(${(i % 3) * 118},${Math.floor(i / 3) * 96})"><rect x="2" y="2" width="112" height="90" rx="8" fill="#f5f7fb" stroke="#90a4ae"/><text x="10" y="18" font-size="13" font-weight="bold">${t}</text>${inner}</g>`;
  const loop = '<path d="M20 70 V36 H96 V70" fill="none" stroke="#555" stroke-width="2"/>';
  return '<svg viewBox="0 0 356 196" width="100%" style="max-width:420px">'
    + P(0, '㉠', loop + bulb(58, 36) + `<line x1="20" y1="70" x2="96" y2="70" stroke="#555" stroke-width="2"/>${cell(32, 70)}${cell(58, 70)}`)
    + P(1, '㉡', loop + bulb(58, 36) + `<path d="M20 70 H96 M34 70 V84 H82 V70" fill="none" stroke="#555" stroke-width="2"/>${cell(46, 70)}${cell(46, 84)}`)
    + P(2, '㉢', loop + bulb(58, 36) + `<line x1="20" y1="70" x2="96" y2="70" stroke="#555" stroke-width="2"/>${cell(48, 70)}`)
    + P(3, '㉣', loop + bulb(58, 36) + `<line x1="20" y1="70" x2="96" y2="70" stroke="#555" stroke-width="2"/>${cell(32, 70)}${cell(62, 70, true)}<text x="54" y="88" font-size="9" fill="#c62828">거꾸로</text>`)
    + P(4, '㉤', '<path d="M20 74 V28 H96 V74 M20 44 H96" fill="none" stroke="#555" stroke-width="2"/>' + bulb(58, 28) + bulb(58, 44) + `<line x1="20" y1="74" x2="96" y2="74" stroke="#555" stroke-width="2"/>${cell(48, 74)}`)
    + '</svg>';
}
const SHAPES = [
  ['a', '직사각형 · 가로 3, 세로 5', '<svg viewBox="0 0 90 80" width="80"><rect x="30" y="10" width="27" height="45" fill="#b3e5fc" stroke="#01579b" stroke-width="2"/><line x1="30" y1="2" x2="30" y2="66" stroke="#d50000" stroke-dasharray="4 3" stroke-width="2"/><text x="40" y="74" font-size="11">3</text><text x="60" y="36" font-size="11">5</text></svg>'],
  ['b', '직사각형 · 가로 6, 세로 5', '<svg viewBox="0 0 90 80" width="80"><rect x="20" y="10" width="54" height="45" fill="#b3e5fc" stroke="#01579b" stroke-width="2"/><line x1="20" y1="2" x2="20" y2="66" stroke="#d50000" stroke-dasharray="4 3" stroke-width="2"/><text x="44" y="74" font-size="11">6</text><text x="77" y="36" font-size="11">5</text></svg>'],
  ['c', '직각삼각형 · 밑변 4, 높이 6', '<svg viewBox="0 0 90 80" width="80"><polygon points="30,8 30,62 62,62" fill="#ffe0b2" stroke="#e65100" stroke-width="2"/><line x1="30" y1="2" x2="30" y2="72" stroke="#d50000" stroke-dasharray="4 3" stroke-width="2"/><text x="44" y="76" font-size="11">4</text><text x="16" y="38" font-size="11">6</text></svg>'],
  ['d', '직각삼각형 · 밑변 8, 높이 6', '<svg viewBox="0 0 90 80" width="80"><polygon points="14,8 14,62 78,62" fill="#ffe0b2" stroke="#e65100" stroke-width="2"/><line x1="14" y1="2" x2="14" y2="72" stroke="#d50000" stroke-dasharray="4 3" stroke-width="2"/><text x="44" y="76" font-size="11">8</text><text x="2" y="38" font-size="11">6</text></svg>'],
  ['e', '반원 · 반지름 5', '<svg viewBox="0 0 90 80" width="80"><path d="M40 10 A30 30 0 0 1 40 70 Z" fill="#e1bee7" stroke="#6a1b9a" stroke-width="2"/><line x1="40" y1="2" x2="40" y2="78" stroke="#d50000" stroke-dasharray="4 3" stroke-width="2"/><line x1="40" y1="40" x2="70" y2="40" stroke="#6a1b9a"/><text x="50" y="36" font-size="11">5</text></svg>'],
  ['f', '반원 · 반지름 10', '<svg viewBox="0 0 90 80" width="80"><path d="M14 2 A38 38 0 0 1 14 78 Z" fill="#e1bee7" stroke="#6a1b9a" stroke-width="2"/><line x1="14" y1="0" x2="14" y2="80" stroke="#d50000" stroke-dasharray="4 3" stroke-width="2"/><line x1="14" y1="40" x2="52" y2="40" stroke="#6a1b9a"/><text x="28" y="36" font-size="11">10</text></svg>'],
];
const TUN = { 가: [120, 40], 나: [200, 50], 다: [240, 40], 라: [150, 30], 마: [180, 30], 바: [200, 40] };
function mapSVG(showLen, showTime) {
  const lab = k => `${k}${showLen ? ` ${TUN[k][0]}m` : ' ?m'}${showTime ? ` · ${TUN[k][1]}초` : ''}`;
  const pair = (y0, kl, kr, n) => { const y1 = y0 - 70; let o = ''; for (const [k, sd] of [[kl, -1], [kr, 1]]) { const x = 150 + sd * 85; o += `<path d="M150 ${y0} C ${x} ${y0 - 8}, ${x} ${y1 + 8}, 150 ${y1}" fill="none" stroke="#4dd0e1" stroke-width="5"/><text x="${sd < 0 ? 6 : 216}" y="${y0 - 31}" font-size="14" fill="#004d5a" font-weight="bold">${lab(k)}</text>`; } return o + `<circle cx="150" cy="${y0}" r="7" fill="#00838f"/><text x="150" y="${y0 + 4}" font-size="10" fill="#fff" text-anchor="middle">${n}</text>`; };
  return '<svg viewBox="0 0 300 330" width="100%" style="max-width:340px;background:#e0f7fa;border-radius:8px">'
    + '<text x="150" y="16" font-size="14" text-anchor="middle" fill="#004d5a">⬆ 출구 → 달빛 문방구 뒷골목</text>'
    + '<path d="M150 22 V40 M150 110 V122 M150 192 V204 M150 274 V300" stroke="#4dd0e1" stroke-width="5"/>'
    + pair(110, '마', '바', '③') + pair(192, '다', '라', '②') + pair(274, '가', '나', '①')
    + '<text x="150" y="322" font-size="13" text-anchor="middle" fill="#004d5a">🚗 차고에서 출발</text></svg>';
}
const room2 = {
  id: 'ops', name: '작전 상황실', bounds: { type: 'circle', r: 5.7 }, start: { x: .8, z: 3.9, yaw: .1 }, backStart: { x: .7, z: -4.0, yaw: Math.PI }, bg: 0x03060c, exposure: 1.3,
  models: ['agentCar'],
  decoys: ['roster', 'gadgets'],
  intro: '🛰️ <b>작전 상황실</b><br>벽이 여섯 개인 커다란 육각형 방! 그런데 <b>봉쇄</b> 때문에 빨간 경고등만 빙글빙글 돌고, 북쪽 문은 <b>레이저</b>로 막혀 있어요. 먼저 전기를 살려야 해요.',
  hints: ['북동쪽 <b>비상 전원판</b>부터 켜요. 전지를 한 줄로(직렬) 이으면 더 밝고, 나란히(병렬) 이으면 하나일 때와 비슷해요. 전원이 켜지면 가운데 <b>홀로그램 반디</b>의 이야기를 들어요.', '<b>암호 띠</b>를 골라 남동쪽 <b>암호봉 거치대</b>에 써요. 한 바퀴 둘레가 글자 4칸(3.1cm × 4)인 암호봉을 찾아요. 전자석은 <b>볼트 + 에나멜선</b>, 그다음 <b>+ 전지 끼우개</b>로 합쳐요. 북서쪽 <b>터널 지도</b>는 비밀 펜으로 비춰 길이를 알아 둬요(마지막 방에서 써요).', '전원판: ㉠ 아주 밝다, ㉡ ㉢ ㉤ 비슷하다, ㉣ 안 켜진다. 암호봉: 둘레 <b>12.4</b> → 사물함 <b>3 1 4 1</b>. 전자석 퀴즈: <b>전류가 흐를 때만 / 직렬로 더 연결 / 극이 바뀐다</b>. 레이저 문: <b>직사각형 3×5, 직각삼각형 4×6, 반원 반지름 5</b>.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, col, obj } = c;
    const wallT = ctex(512, 512, (g, w, h) => { g.fillStyle = '#16213a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#0b1324'; g.lineWidth = 6; for (let x = 0; x <= w; x += 128) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y <= h; y += 170) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(120,180,255,.06)'; g.fillRect(rnd(0, w), rnd(0, h), rnd(10, 60), 3); } }, [2, 1]);
    for (let k = 0; k < 6; k++) { const g = new THREE.Group(); g.rotation.y = -k * Math.PI / 3; g.add(at(new THREE.Mesh(new THREE.PlaneGeometry(RR, H1), M(0xffffff, { map: wallT, r: .7, m: .2 })), 0, H1 / 2, -AP)); g.add(at(box(RR, .06, .06, M(0x00e5ff, { e: 0x00e5ff, ei: 1.2 })), 0, .25, -AP + .05)); g.add(at(box(RR, .06, .06, M(0x00e5ff, { e: 0x00e5ff, ei: 1.2 })), 0, H1 - .3, -AP + .05)); scene.add(g); }
    for (let k = 0; k < 6; k++) { const p = (k * 60 + 30) * Math.PI / 180; const pc = at(box(.35, H1, .35, M(0x0d1526, { m: .4 })), RR * Math.sin(p) * .97, H1 / 2, -RR * Math.cos(p) * .97); scene.add(pc); }
    const hexT = ctex(512, 512, (g, w, h) => { g.fillStyle = '#0a1120'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(0,229,255,.35)'; g.lineWidth = 2; const s = 32, hh = s * Math.sqrt(3); for (let row = -1; row < h / hh + 1; row++) for (let colm = -1; colm < w / (s * 3) + 1; colm++) for (const off of [0, 1]) { const cx = colm * s * 3 + off * s * 1.5, cy = row * hh + off * hh / 2; g.beginPath(); for (let i = 0; i <= 6; i++) { const an = i * Math.PI / 3; g.lineTo(cx + s * Math.cos(an), cy + s * Math.sin(an)); } g.stroke(); } }, [3, 3]);
    const fl = new THREE.Mesh(new THREE.CircleGeometry(RR, 6), M(0xffffff, { map: hexT, r: .45, m: .3 })); fl.rotation.x = -Math.PI / 2; scene.add(fl);
    const ce = new THREE.Mesh(new THREE.CircleGeometry(RR, 6), M(0x0a0f1c, { r: .9 })); ce.rotation.x = Math.PI / 2; ce.position.y = H1; scene.add(ce);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(3.2, .06, 8, 6), M(0xffffff, { e: 0xbfefff, ei: 0 })); ring.rotation.x = Math.PI / 2; ring.rotation.z = Math.PI / 6; ring.position.y = H1 - .25; scene.add(ring);
    // 조명: 봉쇄(빨강) ↔ 전원(파랑)
    const hemi = new THREE.HemisphereLight(0xb0c4ff, 0x302028, .6); scene.add(hemi); const amb = new THREE.AmbientLight(0x302030, .35); scene.add(amb);
    const reds = [], blues = [], beacons = [];
    for (const deg of [60, 180, 300]) { const [x, z] = wpos(deg, 0, .4); const L = new THREE.PointLight(0xff2020, 6, 9, 1.3); L.position.set(x, 3.6, z); scene.add(L); reds.push(L); const bc = new THREE.Group(); bc.position.set(x, 4.3, z); bc.add(at(cyl(.12, .15, .2, M(0xff1744, { e: 0xff1744, ei: 1.5, t: true, op: .9 }), 12), 0, 0, 0)); const beam = new THREE.Mesh(new THREE.ConeGeometry(.5, 2.2, 16, 1, true), basic(c, 0xff3030, .18, true)); beam.rotation.z = Math.PI / 2; beam.position.x = 1.1; bc.add(beam); scene.add(bc); beacons.push(bc); }
    for (let k = 0; k < 6; k++) { const [x, z] = wpos(k * 60, 0, 1.5); const L = new THREE.PointLight(0x9fe8ff, 0, 10, 1.2); L.position.set(x, 4.2, z); scene.add(L); blues.push(L); }
    const topL = new THREE.PointLight(0xffffff, 0, 12, 1.1); topL.position.set(0, H1 - .6, 0); scene.add(topL); blues.push(topL);
    // 가운데 홀로그램 테이블 + 반딧불 AI ‘반디’
    const tb = new THREE.Group(); tb.add(at(cyl(1.0, 1.25, .85, M(0x1a2438, { m: .5, r: .4 }), 6), 0, .43, 0)); tb.children[0].rotation.y = Math.PI / 6;
    const top = at(cyl(1.3, 1.3, .06, M(0x0b3a4a, { e: 0x00bcd4, ei: .1, r: .1, m: .2 }), 6), 0, .88, 0); top.rotation.y = Math.PI / 6; tb.add(top);
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(.25, 1.0, 1.4, 24, 1, true), basic(c, 0x4dd0ff, .12, true)); cone.position.y = 1.62; tb.add(cone);
    const fly = new THREE.Group(); fly.position.y = 1.7; tb.add(fly); fly.add(at(sph(.1, M(0xd4ff70, { e: 0xd4ff70, ei: 2 }), 14), 0, 0, 0)); const head2 = at(sph(.07, M(0x37474f), 10), 0, .08, .1); fly.add(head2); for (const s of [-1, 1]) { const wg = new THREE.Mesh(new THREE.CircleGeometry(.14, 12), basic(c, 0xb3e5fc, .45, true)); wg.position.set(s * .12, .1, 0); wg.rotation.y = s * .6; wg.scale.y = .55; fly.add(wg); } const flyL = new THREE.PointLight(0xd4ff70, 0, 4, 1.5); fly.add(flyL);
    scene.add(tb); obj('ai', tb, [0, 1.9], '홀로그램 테이블', 2.0); col(0, 0, 1.35);
    // 북쪽: 레이저 문 (커다란 화면 벽이 양옆으로 갈라짐)
    const ld = new THREE.Group(); const doorM = M(0xffffff, { map: ctex(256, 256, (g, w, h) => { g.fillStyle = '#1c2a44'; g.fillRect(0, 0, w, h); g.strokeStyle = '#4dd0e1'; g.lineWidth = 4; g.strokeRect(10, 10, w - 20, h - 20); TXT(g, '⭐', w / 2, h / 2 - 20, 80); TXT(g, '별똥별', w / 2, h / 2 + 50, 34, '#80deea'); }), r: .5, m: .3 });
    ld.add(at(screen(c, 3.2, 3.2, 320, 320, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#f4fbfb'); gr.addColorStop(1, '#cfe3e3'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.strokeStyle = '#9fbcbc'; g.lineWidth = 2; for (let i = 0; i <= 10; i++) { g.beginPath(); g.moveTo(w / 2 + (i - 5) * 6, h * .55); g.lineTo(w / 2 + (i - 5) * 64, h); g.stroke(); } for (const y of [.62, .7, .8, .93]) { g.beginPath(); g.moveTo(0, h * y); g.lineTo(w, h * y); g.stroke(); } g.fillStyle = '#80cbc4'; g.fillRect(w / 2 - 34, h * .3, 68, h * .25); TXT(g, '🏥', w / 2, h * .2, 40); }), 0, 1.6, -.05));
    const panels = []; for (const s of [-1, 1]) { const p = at(box(1.6, 3.2, .12, doorM), s * .8, 1.6, 0); ld.add(p); panels.push(p); }
    ld.add(at(box(3.6, .3, .3, M(0x0d1526)), 0, 3.35, 0)); for (const s of [-1, 1]) ld.add(at(box(.2, 3.4, .3, M(0x0d1526)), s * 1.75, 1.7, 0));
    const lasers = new THREE.Group(); ld.add(lasers); for (let i = 0; i < 7; i++) { const y = .3 + i * .42; const bm = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, 3.3, 6), basic(c, 0xff1744, .9, true)); bm.rotation.z = Math.PI / 2; bm.position.set(0, y, .75); lasers.add(bm); const bm2 = bm.clone(); bm2.rotation.z = Math.PI / 2 + (i % 2 ? .25 : -.25); bm2.position.y = y + .2; lasers.add(bm2); }
    for (const s of [-1, 1]) ld.add(at(box(.12, 3.2, .12, M(0x212121, { m: .6 })), s * 1.7, 1.6, .75)); const lL = new THREE.PointLight(0xff1744, 3, 4, 1.5); lL.position.set(0, 1.4, 1.2); ld.add(lL);
    const keyP = new THREE.Group(); keyP.position.set(2.2, 0, .6); keyP.add(at(box(.14, 1.1, .14, M(0x37474f, { m: .5 })), 0, .55, 0)); keyP.add(at(box(.4, .3, .1, M(0x263238)), 0, 1.2, 0)); keyP.add(at(cyl(.04, .04, .04, M(0xd4af37, { m: .8 }), 10), 0, 1.2, .06)); keyP.children[keyP.children.length - 1].rotation.x = Math.PI / 2; ld.add(keyP);
    const holo = new THREE.Group(); holo.position.set(0, 3.95, .7); ld.add(holo); const hm = basic(c, 0x4dd0ff, .55, true); hm.wireframe = true;
    const h1 = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .5, 16, 1), hm); h1.position.x = -.9; const h2 = new THREE.Mesh(new THREE.ConeGeometry(.4, .6, 16), hm); const h3 = new THREE.Mesh(new THREE.SphereGeometry(.38, 14, 10), hm); h3.position.x = .95; holo.add(h1, h2, h3);
    holo.add(at(glowTxt(c, 2.8, .2, 560, 40, (g, w, h) => { TXT(g, '원기둥 지름 6·높이 5     원뿔 지름 8·높이 6     구 지름 10', w / 2, h / 2, 22, '#9fe8ff'); }), 0, -.5, 0));
    onWall(c, ld, 0, 0, 0, .1); obj('laser', ld, [0, -4.4], '레이저 문', 2.0); for (let x = -1.6; x <= 1.61; x += .4) col(x, -AP + .85, .25);
    // 북동쪽: 비상 전원판 + 요원 명단(헛다리)
    const pw = new THREE.Group(); pw.add(at(box(1.8, 1.3, .2, M(0x455a64, { m: .5, r: .4 })), 0, 0, 0)); pw.add(at(label(c, 1.6, .22, '⚡ 비상 전원판', '#263238', '#ffeb3b', 34), 0, .8, .02));
    pw.add(at(screen(c, 1.2, .66, 480, 264, (g, w, h) => { g.fillStyle = '#eceff1'; g.fillRect(0, 0, w, h); for (let i = 0; i < 5; i++) { const x = 16 + i * 92; g.strokeStyle = '#607d8b'; g.lineWidth = 3; g.strokeRect(x, 30, 80, 200); TXT(g, '㉠㉡㉢㉣㉤'[i], x + 40, 58, 30, '#263238'); g.fillStyle = '#ffd54f'; for (let k = 0; k < (i === 2 || i === 4 ? 1 : 2); k++) g.fillRect(x + 20 + k * 22, 150, 18, 34); g.strokeStyle = '#333'; g.beginPath(); g.arc(x + 40, 110, 14, 0, 7); g.stroke(); } }), -.15, .05, .11));
    const lever = new THREE.Group(); lever.position.set(.72, 0, .12); pw.add(lever); lever.add(at(box(.08, .5, .08, M(0xd32f2f)), 0, .2, 0)); lever.add(at(sph(.07, M(0x212121), 10), 0, .45, 0)); lever.rotation.x = -.6;
    const pled = at(sph(.05, M(0x330000, { e: 0xff1744, ei: 1.5 }), 8), .72, .5, .12); pw.add(pled);
    onWall(c, pw, 60, -1.3, 1.6, .14); obj('power', pw, wpos(60, -1.3, 1.5), '비상 전원판');
    const ro = new THREE.Group(); ro.add(at(screen(c, 1.7, 1.0, 510, 300, (g, w, h) => { g.fillStyle = '#0d1b2a'; g.fillRect(0, 0, w, h); TXT(g, '👥 요원 명단', w / 2, 30, 30, '#80deea'); ['🦊 여우', '🐻 곰', '🦅 독수리', '🐢 거북'].forEach((n, i) => { const x = 18 + i * 124; g.fillStyle = '#1b2a40'; g.fillRect(x, 60, 110, 150); TXT(g, n.split(' ')[0], x + 55, 110, 56); TXT(g, n.split(' ')[1] + ' 요원', x + 55, 172, 22, '#e0f7fa'); g.fillStyle = '#c62828'; g.fillRect(x, 222, 110, 34); TXT(g, '봉쇄로 갇힘', x + 55, 239, 18, '#fff'); }); }), 0, 0, .02));
    onWall(c, ro, 60, 1.8, 2.2); obj('roster', ro, wpos(60, 1.8, 1.4), '요원 명단 화면');
    // 남동쪽: 암호봉 거치대 + 장비 카트
    const rk = new THREE.Group(); rk.add(at(box(1.6, .08, .45, M(0x6d4c41)), 0, 0, 0)); rk.add(at(box(1.6, 1.0, .04, M(0x4e342e)), 0, .5, -.2)); const rods = [];
    [[.05, '㉮'], [.067, '㉯'], [.083, '㉰']].forEach(([r, n], i) => { const rod = at(cyl(r, r, .5, M(0xd7a86e, { r: .6 }), 20), -.5 + i * .5, .29, 0); rk.add(at(cyl(r * 1.6, r * 1.6, .03, M(0x4e342e), 16), -.5 + i * .5, .055, 0)); rk.add(rod); rods.push(rod); rk.add(at(label(c, .3, .14, n, '#fff8e1', '#4e342e', 60), -.5 + i * .5, -.1, .23)); });
    rk.add(at(screen(c, 1.5, .34, 600, 136, (g, w, h) => { g.fillStyle = '#fff8e1'; g.fillRect(0, 0, w, h); TXT(g, '🌀 암호봉 거치대 (스키테일)', w / 2, 28, 28, '#4e342e'); TXT(g, '반지름  ㉮ 1.5cm   ㉯ 2cm   ㉰ 2.5cm   · 원주율 3.1', w / 2, 76, 24, '#333'); TXT(g, '띠를 감으면 한 바퀴마다 같은 줄에 글자가 모여요', w / 2, 112, 20, '#6d4c41'); }), 0, 1.15, -.17));
    const wrapped = new THREE.Mesh(new THREE.CylinderGeometry(.071, .071, .42, 20, 1, true), M(0xffffff, { map: ctex(128, 128, (g, w, h) => { g.fillStyle = '#f5e6c8'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8d6e63'; for (let y = 0; y < h; y += 16) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y + 16); g.stroke(); } }), r: .8 })); wrapped.position.set(0, .3, 0); wrapped.visible = false; rk.add(wrapped);
    onWall(c, rk, 120, .9, .9, .3); obj('rack', rk, wpos(120, .9, 1.5), '암호봉 거치대');
    const tc = new THREE.Group(); tc.add(at(box(.8, .7, .5, M(0xc62828, { r: .4, m: .2 })), 0, .5, 0)); for (let i = 0; i < 3; i++) tc.add(at(box(.7, .02, .02, M(0xeeeeee, { m: .6 })), 0, .32 + i * .2, .26)); tc.add(at(box(.82, .04, .52, M(0x9e9e9e, { m: .6 })), 0, .87, 0)); for (const [x, z] of [[-.35, -.2], [.35, -.2], [-.35, .2], [.35, .2]]) { const w2 = at(cyl(.06, .06, .04, M(0x212121), 10), x, .06, z); w2.rotation.x = Math.PI / 2; tc.add(w2); }
    for (let i = 0; i < 5; i++) tc.add(at(cyl(.025, .025, .12, M(0x9e9e9e, { m: .8, r: .3 }), 6), -.25 + i * .12, .95, -.1)); tc.add(at(box(.2, .1, .1, M(0x1565c0)), .25, .95, .12));
    tc.position.set(3.6, 0, 1.0); tc.rotation.y = -.5; scene.add(tc); obj('tools', tc, [2.6, 1.6], '장비 카트'); col(3.6, 1.0, .5);
    // 남서쪽: 사물함 + 장비 진열장(헛다리)
    const lk = new THREE.Group(); for (let i = 0; i < 3; i++) lk.add(at(box(.55, 2.0, .5, M(0x546e7a, { m: .4, r: .4 })), -.58 + i * .58, 1.0, 0)); const lkDoor = new THREE.Group(); lkDoor.position.set(.3, 0, .26); lk.add(lkDoor); lkDoor.add(at(box(.54, 1.96, .03, M(0x78909c, { m: .4, r: .4 })), -.27, 1.0, 0)); lkDoor.add(at(box(.18, .22, .04, M(0x212121)), -.42, 1.1, .03)); for (let i = 0; i < 4; i++) lkDoor.add(at(box(.03, .06, .02, M(0xffffff)), -.48 + i * .04, 1.12, .06));
    for (let i = 0; i < 3; i++) for (let k = 0; k < 3; k++) lk.add(at(box(.3, .02, .02, M(0x263238)), -.58 + i * .58, 1.75 - k * .05, .26)); lk.add(at(label(c, .5, .12, '⭐ 장비 3번', '#263238', '#ffeb3b', 30), 0, 1.7, .28));
    const cellIn = at(box(.25, .15, .12, M(0xffd54f)), .0, .9, 0); lk.add(cellIn);
    onWall(c, lk, 240, 1.4, 0, .3); obj('locker', lk, wpos(240, 1.4, 1.5), '장비 사물함');
    const gd = new THREE.Group(); gd.add(at(box(1.5, .9, .5, M(0x263238)), 0, .45, 0)); gd.add(at(box(1.5, 1.0, .5, M(0xb3e5fc, { t: true, op: .15, r: .05 })), 0, 1.4, 0)); const shoe = at(box(.28, .12, .1, M(0x3e2723)), -.45, 1.0, 0); gd.add(shoe); const umb = at(cyl(.02, .02, .7, M(0x212121), 6), 0, 1.3, 0); umb.rotation.z = .4; gd.add(umb); gd.add(at(new THREE.Mesh(new THREE.ConeGeometry(.2, .3, 8), M(0x1a237e)), .12, 1.6, 0)); gd.add(at(box(.24, .06, .02, M(0x111)), .45, 1.05, 0));
    onWall(c, gd, 240, -1.5, 0, .3); obj('gadgets', gd, wpos(240, -1.5, 1.4), '비밀 장비 진열장');
    // 북서쪽: 터널 지도 화면
    const mp = new THREE.Group(); mp.add(at(box(2.4, 1.9, .08, M(0x0d1526)), 0, 0, -.04));
    const mpOff = screen(c, 2.2, 1.7, 440, 340, (g, w, h) => { g.fillStyle = '#05080f'; g.fillRect(0, 0, w, h); TXT(g, '— 화면 꺼짐 —', w / 2, h / 2, 26, '#455a64'); }); mpOff.position.z = .01; mp.add(mpOff);
    const mpOn = screen(c, 2.2, 1.7, 440, 340, (g, w, h) => { g.fillStyle = '#062029'; g.fillRect(0, 0, w, h); TXT(g, '🗺️ 비상 탈출 터널 지도', w / 2, 24, 24, '#80deea'); g.strokeStyle = '#4dd0e1'; g.lineWidth = 7; const seg = (y, side) => { g.beginPath(); g.moveTo(w / 2, y + 80); g.bezierCurveTo(w / 2 + side * 110, y + 70, w / 2 + side * 110, y + 10, w / 2, y); g.stroke(); }; for (const y of [48, 138, 228]) { seg(y, -1); seg(y, 1); } ['마', '다', '가'].forEach((k, i) => TXT(g, k, w / 2 - 120, 88 + i * 90, 26, '#e0f7fa')); ['바', '라', '나'].forEach((k, i) => TXT(g, k, w / 2 + 120, 88 + i * 90, 26, '#e0f7fa')); TXT(g, '🚗', w / 2, 322, 24); TXT(g, '출구', w / 2, 40, 18, '#ffe082'); }); mpOn.position.z = .012; mpOn.visible = false; mp.add(mpOn);
    const mpUV = glowTxt(c, 2.2, 1.7, 440, 340, (g, w, h) => { ['마', '다', '가'].forEach((k, i) => TXT(g, `${TUN[k][0]}m`, w / 2 - 150, 110 + i * 90, 22, '#d18cff')); ['바', '라', '나'].forEach((k, i) => TXT(g, `${TUN[k][0]}m`, w / 2 + 150, 110 + i * 90, 22, '#d18cff')); }); mpUV.position.z = .02; mpUV.visible = false; mp.add(mpUV);
    onWall(c, mp, 300, 0, 2.2); obj('map', mp, wpos(300, 0, 1.5), '터널 지도 화면');
    // 바닥 환기구 (열쇠가 반짝)
    const vt = new THREE.Group(); vt.add(at(box(1.0, .01, .7, M(0x020202)), 0, .004, 0)); const vkey = new THREE.Group(); vkey.position.set(.1, .012, .05); vkey.add(at(box(.18, .01, .04, M(0xd4af37, { m: .8, e: 0x5a4a10, ei: .6 })), 0, 0, 0)); vkey.add(at(cyl(.05, .05, .01, M(0xd4af37, { m: .8, e: 0x5a4a10, ei: .6 }), 12), -.12, 0, 0)); vt.add(vkey);
    const grate = new THREE.Mesh(new THREE.BoxGeometry(1.06, .04, .76), new THREE.MeshStandardMaterial({ metalness: .6, roughness: .4, color: 0x90a4ae, alphaTest: .5, map: ctex(128, 96, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#fff'; g.fillRect(0, 0, w, 6); g.fillRect(0, h - 6, w, 6); g.fillRect(0, 0, 6, h); g.fillRect(w - 6, 0, 6, h); for (let x = 6; x < w; x += 14) g.fillRect(x, 0, 5, h); }), transparent: false })); grate.position.y = .03; vt.add(grate);
    vt.position.set(-2.3, 0, 1.9); vt.rotation.y = .3; scene.add(vt); obj('vent', vt, [-2.0, 3.0], '바닥 환기구');
    // 에나멜선 감개
    const rl = new THREE.Group(); for (const s of [-1, 1]) { const d = at(cyl(.38, .38, .05, M(0x8d6e63, { r: .7 }), 20), 0, .4, s * .2); d.rotation.x = Math.PI / 2; rl.add(d); } const core = at(cyl(.24, .24, .38, M(0xd84315, { m: .7, r: .35 }), 20), 0, .4, 0); core.rotation.x = Math.PI / 2; rl.add(core); rl.add(at(label(c, .4, .12, '에나멜선', '#fff', '#bf360c', 34), 0, .82, 0));
    rl.position.set(-4.0, 0, .3); rl.rotation.y = .9; scene.add(rl); obj('reel', rl, [-3.0, .9], '에나멜선 감개'); col(-4.0, .3, .45);
    // 남쪽: 도착한 스티커 사진기(승강기)
    const bt = photoBooth(c, '⬆ 문방구로'); faceTo(bt.g, 0, 5.45, 0, 0); scene.add(bt.g); obj('lift', bt.g, [0, 4.3], '사진기 승강기', 2.0); col(-.45, 5.3, .5); col(.45, 5.3, .5);
    return { hemi, amb, reds, blues, beacons, top, cone, fly, flyL, ring, panels, lasers, lL, holo, lever, pled, wrapped, lkDoor, cellIn, mpOff, mpOn, mpUV, vkey };
  },
  objects: {
    lift(a) { a.toast('사진기 승강기를 타고 문방구로 올라가요.', 1200); setTimeout(() => a.goRoom(0), 700); },
    roster(a) { a.toast('요원 명단: 여우, 곰, 독수리, 거북 요원… 모두 ‘봉쇄로 갇힘’이에요. 얼른 구해야 해요!', 2400); },
    gadgets(a) { a.toast('구두 전화기, 우산 헬리콥터, 거울 안경… 멋진 장비지만 유리장이 꽉 잠겨 있어요.', 2400); },
    power(a) {
      if (a.flag('power')) return a.toast('비상 전원이 들어와 있어요. 작전실이 파랗게 반짝여요.');
      a.lock({ type: 'match', title: '⚡ 비상 전원판', intro: `<div class="paper">전원판의 회로 다섯 개에 전구가 달려 있어요. 각 회로의 전구가 어떻게 될지 모두 맞히면 비상 전원이 들어와요.<br>${circuitSVG()}<small>㉠ 전지 2개를 한 줄로 · ㉡ 전지 2개를 나란히 · ㉢ 전지 1개 · ㉣ 전지 2개를 한 줄로, 하나는 거꾸로 · ㉤ 전지 1개에 전구 2개를 나란히 (전구 하나의 밝기)</small></div>`,
        left: ['㉠ 전지 2개 직렬', '㉡ 전지 2개 병렬', '㉢ 전지 1개', '㉣ 직렬인데 하나는 거꾸로', '㉤ 전구 2개 병렬'], right: ['아주 밝다', '전지 1개일 때와 비슷하다', '켜지지 않는다'], answer: [0, 1, 1, 2, 1],
        ok: '위이잉— 전원이 들어왔어요!', onSolve: () => { a.setFlag('power'); setTimeout(() => a.toast('빨간 경고등이 꺼지고 작전실에 파란 불이 들어와요. 가운데 홀로그램 테이블이 깨어나요! ✨', 2800), 900); } });
    },
    ai(a) {
      if (!a.flag('power')) return a.toast('홀로그램 테이블이 꺼져 있어요. 봉쇄 때문에 전기가 끊겼나 봐요.', 2200);
      a.done('ai');
      a.look('✨ 홀로그램 반디', '<div class="paper">반딧불 모양 홀로그램이 반짝 켜져요.<br><i>“삐빅! 안녕, 후보생! 나는 본부 도우미 <b>반디</b>야. 카멜레온이 달아나다가 <b>레이저 문 열쇠</b>를 바닥 <b>환기구</b>에 빠뜨렸어. 쇠로 된 열쇠라서 <b>자석</b>만 있으면 꺼낼 수 있을 텐데… 장비 카트, 에나멜선 감개, 장비 사물함을 뒤져 봐. 사물함 비밀번호는 국장님이 <b>암호 띠</b>로 보내셨을 거야.<br>그리고 꼭 기억해! 본부를 빠져나가려면 요원 자동차로 <b>비상 탈출 터널</b>을 달려야 해. 북서쪽 <b>터널 지도</b>의 길이는 <b>비밀 잉크</b>로 적혀 있어.”</i></div>', 'ai');
    },
    rack(a, sel) {
      if (a.flag('rack')) return a.look('🌀 암호봉에 감은 띠', `<div class="paper">${wrapTable(4)}세로로 읽으면: <b>사물함 비밀번호는 삼일사일</b></div>`);
      if (sel !== 'strip') return a.toast(a.has('strip') ? '🎗️ 암호 띠를 골라 암호봉에 감아 봐요!' : '굵기가 다른 원기둥 암호봉 세 개. 띠를 감아 비밀 글을 읽는 옛날 요원 도구래요.', 2400);
      a.lock({ type: 'text', title: '🌀 암호봉 고르기', intro: `<div class="paper">암호 띠: <b>${STRIP.split('').join(' ')}</b><br>띠 끝: <i>“글자 사이 3.1cm · 한 바퀴 = 글자 4칸”</i><br>암호봉 반지름: ㉮ 1.5cm, ㉯ 2cm, ㉰ 2.5cm (원주율 3.1)<br>띠를 감을 암호봉의 <b>밑면 둘레(cm)</b>를 넣으면 그 암호봉에 띠를 감아요.</div>`, placeholder: '둘레 (cm) 예: 10.5', max: 8, answer: ['12.4', '12.4cm'],
        wrong: v => { const s = String(v).trim().replace(/\s*cm$/, ''); return s === '9.3' ? `㉮에 감았더니 한 바퀴에 3글자씩…${wrapTable(3)}세로로 읽으면 “${readCols(3)}” 뒤죽박죽!` : s === '15.5' ? `㉰에 감았더니 한 바퀴에 5글자씩…${wrapTable(5)}세로로 읽으면 “${readCols(5)}” 뒤죽박죽!` : s === '6.2' || s === '4.65' || s === '7.75' ? '원의 둘레 = 지름 × 원주율이에요. 반지름 × 2 = 지름!' : s === '12' || s === '12.56' ? '원주율은 3.1로 계산해요.' : s === '4' ? '지름이 아니라 둘레(cm)를 넣어요.' : null; },
        ok: '착착착… 띠가 암호봉에 딱 맞게 감겼어요!', onSolve: () => { a.setFlag('rack'); a.take('strip'); setTimeout(() => a.look('🌀 비밀 글이 나타났어요!', `<div class="paper">㉯ 암호봉(지름 4cm, 둘레 4 × 3.1 = 12.4cm)에 감으니 한 바퀴에 꼭 4글자!${wrapTable(4)}세로 줄을 위에서 아래로 읽으면…<br><b style="font-size:20px">사물함 / 비밀번 / 호는삼 / 일사일</b><br>→ <b>“사물함 비밀번호는 삼일사일”</b></div>`, 'rack'), 1300); } });
    },
    tools(a) {
      if (a.flag('tools')) return a.toast('장비 카트에는 이제 쓸 만한 게 없어요.');
      a.setFlag('tools'); a.give('bolt', '쇠로 된 굵은 볼트예요.'); a.toast('장비 카트 서랍에서 굵은 <b>둥근머리 볼트</b>를 찾았어요. 🔩', 2200);
    },
    reel(a) {
      if (a.flag('reel')) return a.toast('에나멜선 감개예요. 필요한 만큼 잘라 왔어요.');
      a.setFlag('reel'); a.give('wire', '겉에 얇은 막이 입혀진 구리선이에요.'); a.toast('구리색 <b>에나멜선</b>을 넉넉히 잘라 왔어요. 🧵', 2200);
    },
    locker(a) {
      if (a.flag('locker')) return a.toast('사물함은 비었어요.');
      a.lock({ type: 'dial', title: '🔒 장비 사물함', intro: '<div class="paper">⭐ 장비 3번 사물함. 숫자 다이얼 네 개짜리 자물쇠예요.</div>', wheels: [['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'], ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'], ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'], ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']], answer: ['3', '1', '4', '1'],
        ok: '딸깍! 사물함이 열렸어요.', onSolve: () => { a.setFlag('locker'); a.give('cells', '전지 두 개를 직렬로 끼우는 상자와 스위치예요.'); setTimeout(() => a.toast('사물함 안에 <b>전지 끼우개</b>(전지 2개 + 스위치)가 있어요. 3.141… 원주율이네요! 😉', 2800), 900); } });
    },
    vent(a, sel) {
      if (a.flag('vent')) return a.toast('환기구는 비었어요.');
      if (sel !== 'emag') return a.toast(a.has('emag') ? '🧲 전자석을 골라 환기구 철망에 대 봐요!' : a.has('coil') || a.has('bolt') ? '철망 아래 쇠 열쇠가 반짝! 전자석을 완성해야 해요. 볼트·에나멜선·전지를 모두 합쳐 봐요.' : '철망 아래 쇠 열쇠가 반짝! 철망 틈이 좁아 손가락이 안 들어가요. 자석이 있다면…', 2600);
      a.lock({ type: 'quiz', title: '🧲 전자석으로 열쇠 꺼내기', intro: '<div class="paper">전자석을 철망 틈으로 내려 보내요. 반디: <i>“전자석의 성질을 알아야 열쇠를 끝까지 끌어올릴 수 있어!”</i></div>',
        qs: [['전자석이 열쇠를 끌어당기는 때는 언제일까요?', ['스위치를 끈 뒤에도 언제나', '전류가 흐를 때만', '볼트가 뜨거울 때만', '전지를 뺐을 때'], 1], ['열쇠가 무거워 자꾸 떨어져요. 전자석을 더 세게 만들려면?', ['전지를 나란히(병렬) 더 연결한다', '에나멜선을 덜 감는다', '전지를 한 줄로(직렬) 더 연결한다', '볼트를 빼낸다'], 2], ['전지를 반대로 끼우면 전자석은 어떻게 될까요?', ['N극과 S극이 바뀐다', '자석 성질이 영영 사라진다', '두 배로 세진다', '전구처럼 빛이 난다'], 0]],
        ok: '철컥! 열쇠가 전자석에 딱 붙어 올라왔어요!', onSolve: () => { a.setFlag('vent'); a.give('laserkey', '레이저 문 열쇠 구멍에 맞을 것 같아요.'); setTimeout(() => a.toast('스위치를 끄자 열쇠가 손바닥에 톡! 전류가 끊기면 자석 성질도 사라져요. 🧲', 2600), 900); } });
    },
    laser(a, sel) {
      if (a.flag('laser')) return a.goRoom(2);
      if (!a.flag('laserkeyin')) {
        if (sel !== 'laserkey') return a.toast(a.has('laserkey') ? '🔑 레이저 문 열쇠를 골라 옆 기둥의 열쇠 구멍에 꽂아 봐요!' : '빨간 레이저가 문을 막고 있어요! 옆 기둥에 열쇠 구멍이 있고, 문 위에는 도형 홀로그램 세 개가 빙글빙글…', 2600);
        a.take('laserkey'); a.setFlag('laserkeyin'); a.toast('열쇠를 돌리자 홀로그램 화면이 켜져요!', 1500);
      }
      a.lock({ type: 'pick', title: '🔴 레이저 문 해제', intro: '<div class="paper">화면: <b>“문 위의 홀로그램 입체도형 세 개를 만들어라. 평면도형을 빨간 점선(축)을 중심으로 한 바퀴 돌려서!”</b><br>홀로그램: <b>원기둥</b>(밑면 지름 6, 높이 5) · <b>원뿔</b>(밑면 지름 8, 높이 6) · <b>구</b>(지름 10)<br>알맞은 평면도형 카드 세 장을 고르세요.</div>',
        items: SHAPES.map(([k, n, svg]) => ({ k, n, svg })), need: ['a', 'c', 'e'],
        ok: '삐빅! 레이저가 꺼졌어요!', onSolve: () => { a.setFlag('laser'); setTimeout(() => a.look('🔓 레이저 문이 열렸어요', '<div class="paper">레이저가 하나씩 꺼지고, 별똥별 무늬 벽이 양옆으로 쓰윽 갈라져요. 그 너머로 하얀 <b>요원 의무실</b>과 어두운 <b>비밀 차고</b>가 보여요!<br>반디: <i>“조심해, 후보생. 카멜레온은 변장의 달인이야. 사람처럼 생긴 건 뭐든 의심해!”</i></div>'), 1300); setTimeout(() => a.goRoom(2), 5200); } });
    },
    map(a, sel) {
      if (!a.flag('power')) return a.toast('화면이 꺼져 있어요. 전기가 들어와야 켜질 것 같아요.', 2000);
      if (sel === 'uv') a.setFlag('mapuv');
      a.done('map');
      a.look('🗺️ 비상 탈출 터널 지도', `<div class="paper">${mapSVG(a.flag('mapuv'), false)}<br>${a.flag('mapuv') ? '비밀 펜을 비추자 터널마다 <b>길이</b>가 보랏빛으로 떠올랐어요!' : '터널 이름은 있는데 길이 칸이 비어 있어요. <b>비밀 잉크</b>로 적혀 있는 걸까요?'}<br><small>출발하면 갈림길 ①, ②, ③을 차례로 지나요.</small></div>`, 'map');
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); const on = a.flag('power');
    r.hemi.intensity = on ? 1.0 : .6; r.amb.intensity = on ? .5 : .45; r.amb.color.set(on ? 0x2a3a4a : 0x301818);
    r.reds.forEach((L, i) => { L.intensity = on ? 0 : 8 + Math.sin(tt * 4 + i * 2) * 4; }); r.beacons.forEach(b => { b.visible = !on; b.rotation.y += dt * 3; });
    r.blues.forEach(L => { L.intensity = on ? (L.color.r > .9 ? 8 : 6) : 0; }); r.ring.material.emissiveIntensity = on ? 1.6 : 0;
    r.top.material.emissiveIntensity = on ? .3 : .05; r.cone.visible = on; r.flyL.intensity = on ? 2 : 0; r.fly.visible = on; r.fly.position.y = 1.7 + Math.sin(tt * 2) * .08; r.fly.rotation.y = tt * .7;
    r.lever.rotation.x = on ? .6 : -.6; r.pled.material.emissive.set(on ? 0x40ff70 : 0xff1744);
    r.mpOff.visible = !on; r.mpOn.visible = on; r.mpUV.visible = on && a.flag('mapuv');
    r.wrapped.visible = a.flag('rack'); r.lkDoor.rotation.y = a.flag('locker') ? Math.min(1.6, r.lkDoor.rotation.y + dt * 1.5) : 0; r.cellIn.visible = !a.flag('locker');
    r.vkey.visible = !a.flag('vent'); r.vkey.children.forEach(m => { m.material.emissiveIntensity = .3 + Math.max(0, Math.sin(tt * 2.5)) * 1.2; });
    r.holo.rotation.y = 0; r.holo.children.slice(0, 3).forEach((m, i) => { m.rotation.y = tt * (.6 + i * .2); m.rotation.x = .3; });
    if (a.flag('laser')) { r.lasers.visible = false; r.lL.intensity = 0; r.panels.forEach((p, i) => { const s = i ? 1 : -1; p.position.x = s * Math.min(2.4, Math.abs(p.position.x) + dt * .8); }); }
    else { r.lasers.children.forEach((m, i) => { m.material.opacity = .6 + Math.sin(tt * 9 + i) * .3; }); }
  },
};

/* ---------- 방 3 : 요원 의무실과 비밀 차고 ---------- */
const HW2 = 7.5, HD2 = 4.6, H2 = 4.6, PX = -1.5;
function anatomy(c, fake, spy) {
  const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group();
  const skin = M(0xf1c9a5, { r: .7 }), mus = M(0xb84a3e, { r: .6 }), cav = M(0x4a1414, { r: .9 });
  for (const s of [-1, 1]) { limbAt(c, g, [s * .11, 1.0, 0], [s * .11, .14, .01], .09, .075, s < 0 ? skin : mus); g.add(at(box(.12, .07, .22, s < 0 ? skin : mus), s * .11, .12, .05)); }
  g.add(at(box(.36, .2, .21, skin), 0, 1.02, 0)); g.add(at(box(.46, .68, .2, skin), 0, 1.44, -.03)); g.add(at(box(.4, .62, .02, cav), 0, 1.44, .075));
  for (const s of [-1, 1]) { const l = at(sph(.1, M(0xf48fb1, { r: .6 }), 14), s * .105, 1.57, .095); l.scale.set(.85, 1.35, .45); g.add(l); }
  const heart = at(sph(.06, M(0xc62828, { r: .4 }), 12), fake ? -.075 : .05, 1.47, .13); heart.scale.set(1, 1.15, .7); g.add(heart);
  const liver = at(sph(.1, M(0x6d2c22, { r: .5 }), 14), fake ? .085 : -.085, 1.35, .11); liver.scale.set(1.35, .6, .45); g.add(liver);
  const st = at(sph(.07, M(0xffab91, { r: .5 }), 12), .11, fake ? 1.25 : 1.3, .125); st.scale.set(1.2, .9, .5); g.add(st);
  for (let i = 0; i < 3; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(.065 - i * .012, .02, 8, 18), M(0xf8bbd0, { r: .5 })); t.position.set(-.01 + i * .01, 1.17 + i * .025, .1 + i * .01); g.add(t); }
  for (const s of [-1, 1]) { const k = at(sph(.04, M(0x6a1b4d, { r: .5 }), 10), fake ? s * .175 : s * .13, fake ? 1.69 : 1.2, fake ? .1 : .06); k.scale.set(.75, 1.2, .5); g.add(k); }
  g.add(at(cyl(.05, .055, .1, skin, 10), 0, 1.8, 0));
  g.add(at(sph(.125, skin, 16), 0, 1.93, 0)); const half = new THREE.Mesh(new THREE.SphereGeometry(.128, 16, 12, 0, Math.PI), mus); half.position.y = 1.93; half.rotation.y = Math.PI / 2; g.add(half);
  const lids = []; for (const s of [-1, 1]) { g.add(at(sph(.022, M(0xffffff), 8), s * .045, 1.95, .108)); g.add(at(sph(.011, M(0x111111), 6), s * .045, 1.95, .127)); const lid = at(box(.05, .03, .02, s < 0 ? skin : mus), s * .045, 1.97, .12); lid.scale.y = .1; g.add(lid); lids.push(lid); }
  for (const s of [-1, 1]) { limbAt(c, g, [s * .27, 1.7, 0], [s * .31, 1.1, .03], .058, .048, s < 0 ? skin : mus); g.add(at(sph(.05, spy ? M(0x43a047, { r: .5 }) : (s < 0 ? skin : mus), 8), s * .31, 1.07, .03)); }
  if (spy) { const tail = new THREE.Mesh(new THREE.TorusGeometry(.12, .035, 8, 18, Math.PI * 1.7), M(0x43a047, { r: .5 })); tail.position.set(0, .95, -.2); tail.rotation.y = Math.PI / 2; g.add(tail); g.add(at(box(.2, .045, .03, M(0x111111, { m: .5, r: .2 })), 0, 1.955, .125)); g.add(at(box(.22, .16, .02, M(0x43a047)), 0, 1.15, -.14)); }
  return { g, lids };
}
/* 블렌더 모델 (파일이 없으면 예전 도형) */
function agentCar(c) { const m = c.MD && c.MD('agentCar'); if (!m) return agentCarOld(c); const { THREE, M, box, at } = c; const g = new THREE.Group(); g.add(m); const heads = [], beams = [];
  for (const s of [-1, 1]) { const h = at(c.sph(.1, M(0xffffff, { e: 0xfff8e1, ei: .2 }), 14), 1.93, .6, s * .4); h.scale.set(.6, .8, 1.3); g.add(h); heads.push(h); g.add(at(box(.05, .08, .3, M(0xff1744, { e: 0xff1744, ei: .8 })), -1.97, .58, s * .36)); const sp = new THREE.SpotLight(0xfff4d6, 0, 25, .45, .5, 1.2); sp.position.set(2.2, .55, s * .5); sp.target.position.set(10, .2, s * .5); g.add(sp); g.add(sp.target); beams.push(sp); }
  return { g, heads, beams }; }
function agentCarOld(c) {
  const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const blk = M(0x15181f, { m: .55, r: .28 });
  g.add(at(box(3.2, .42, 1.55, blk), 0, .5, 0)); g.add(at(box(.7, .3, 1.5, blk), 1.85, .44, 0)); g.add(at(box(.3, .34, 1.5, blk), -1.72, .52, 0));
  g.add(at(box(1.5, .44, 1.32, M(0x1d3557, { m: .5, r: .1, t: true, op: .88 })), -.25, .93, 0)); g.add(at(box(1.52, .05, 1.34, blk), -.25, 1.16, 0));
  g.add(at(box(3.9, .02, .16, M(0xffc107, { m: .6, r: .3 })), .1, .73, 0)); g.add(at(box(.06, .3, 1.6, blk), -1.95, .95, 0)); for (const s of [-1, 1]) g.add(at(box(.06, .25, .06, blk), -1.95, .78, s * .6));
  const star = at(label(c, .34, .34, '⭐', 'rgba(0,0,0,0)', '#ffc107', 200), 1.3, .722, 0); star.rotation.x = -Math.PI / 2; star.material.transparent = true; g.add(star);
  for (const [x, z] of [[1.15, .78], [-1.1, .78], [1.15, -.78], [-1.1, -.78]]) { const w = at(cyl(.3, .3, .22, M(0x111111, { r: .8 }), 18), x, .3, z); w.rotation.x = Math.PI / 2; g.add(w); const rim = at(cyl(.16, .16, .23, M(0xc0c0c0, { m: .9, r: .2 }), 12), x, .3, z); rim.rotation.x = Math.PI / 2; g.add(rim); }
  const heads = []; for (const s of [-1, 1]) { const h = at(box(.06, .1, .3, M(0xffffff, { e: 0xfff8e1, ei: .2 })), 2.2, .5, s * .52); g.add(h); heads.push(h); g.add(at(box(.04, .08, .3, M(0xff1744, { e: 0xff1744, ei: .8 })), -1.62, .6, s * .55)); }
  const beams = []; for (const s of [-1, 1]) { const sp = new THREE.SpotLight(0xfff4d6, 0, 25, .45, .5, 1.2); sp.position.set(2.2, .55, s * .5); sp.target.position.set(10, .2, s * .5); g.add(sp); g.add(sp.target); beams.push(sp); }
  return { g, heads, beams };
}
const room3 = {
  id: 'garage', name: '의무실과 비밀 차고', bounds: { type: 'rect', hw: HW2 - .5, hd: HD2 - .5 }, start: { x: -6.0, z: .7, yaw: -Math.PI / 2 }, bg: 0x050505, exposure: 1.3,
  models: ['agentCar'],
  decoys: ['treadmill', 'toolwall'],
  intro: '🏥 <b>요원 의무실과 비밀 차고</b><br>하얀 의무실 너머 유리벽 건너편에 까만 <b>요원 자동차</b>가 보여요! 차고로 가려면 <b>반사 신경 테스트 게이트</b>를 지나야 해요. 그런데… 구석의 인체 모형이 방금 눈을 깜빡인 것 같은데?',
  hints: ['의무실 <b>인체 구조 포스터</b>와 <b>인체 모형</b>을 꼼꼼히 비교해요. 장기 여섯 개가 모두 제자리에 있나요?', '게이트는 요원 카드를 고른 뒤, 자극이 <b>감각 기관 → 감각 신경 → 뇌 → 운동 신경 → 운동 기관</b>으로 전달되는 순서로 카드를 놓아요. 쇠 열쇠는 <b>전자석</b>으로 끌어당겨요. 자동차 길 찾기에는 작전실 <b>터널 지도</b>(길이)와 차고 <b>주행 기록</b>(걸린 시간)이 함께 필요해요.', '모형 점검: 심장·간·콩팥 <b>자리가 틀렸어요</b>, 폐·위·작은창자 <b>제자리</b>. 게이트: <b>눈 → 감각 신경 → 뇌 → 운동 신경 → 팔 근육</b>. 터널(1초에 가는 거리): 가 3m · 나 4m → <b>➡️</b>, 다 6m · 라 5m → <b>⬅️</b>, 마 6m · 바 5m → <b>⬅️</b>.'],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, faceTo, ctex, rnd, col, obj } = c;
    const tile = ctex(256, 256, (g, w, h) => { g.fillStyle = '#eef3f3'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9d6d6'; g.lineWidth = 3; for (let i = 0; i <= w; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } g.fillStyle = '#80cbc4'; g.fillRect(0, h - 40, w, 14); }, [3, 1]);
    const metal = ctex(256, 256, (g, w, h) => { g.fillStyle = '#3a3d42'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 16) { g.fillStyle = 'rgba(255,255,255,.05)'; g.fillRect(x, 0, 6, h); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x + 10, 0, 3, h); } for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(120,80,40,${rnd(.05, .15)})`; g.fillRect(rnd(0, w), rnd(0, h), rnd(3, 12), rnd(3, 30)); } }, [3, 1]);
    const LW = HW2 + PX, GW = HW2 - PX; // 의무실 폭 6, 차고 폭 9
    const tw = (w, h) => { const t = tile.clone(); t.needsUpdate = true; t.repeat.set(w / 2, h / 2.3); return t; };
    scene.add(plane(c, LW, H2, M(0xffffff, { map: tw(LW, H2), r: .5 }), -HW2 + LW / 2, H2 / 2, -HD2)); scene.add(plane(c, LW, H2, M(0xffffff, { map: tw(LW, H2), r: .5 }), -HW2 + LW / 2, H2 / 2, HD2, Math.PI)); scene.add(plane(c, HD2 * 2, H2, M(0xffffff, { map: tw(HD2 * 2, H2), r: .5 }), -HW2, H2 / 2, 0, Math.PI / 2));
    const mw = (w, h) => { const t = metal.clone(); t.needsUpdate = true; t.repeat.set(w / 3, 1); return t; };
    scene.add(plane(c, GW, H2, M(0xffffff, { map: mw(GW, H2), r: .6, m: .2 }), PX + GW / 2, H2 / 2, -HD2)); scene.add(plane(c, GW, H2, M(0xffffff, { map: mw(GW, H2), r: .6, m: .2 }), PX + GW / 2, H2 / 2, HD2, Math.PI));
    const OZ0 = -.9, OZ1 = 2.5, OH = 2.8; // 동쪽 터널 입구
    scene.add(plane(c, OZ0 + HD2, H2, M(0xffffff, { map: mw(3.7, H2), r: .6, m: .2 }), HW2, H2 / 2, (-HD2 + OZ0) / 2, -Math.PI / 2)); scene.add(plane(c, HD2 - OZ1, H2, M(0xffffff, { map: mw(2.1, H2), r: .6, m: .2 }), HW2, H2 / 2, (OZ1 + HD2) / 2, -Math.PI / 2)); scene.add(plane(c, OZ1 - OZ0, H2 - OH, M(0xffffff, { map: mw(3.4, 1.8), r: .6, m: .2 }), HW2, (H2 + OH) / 2, (OZ0 + OZ1) / 2, -Math.PI / 2));
    const fl1 = new THREE.Mesh(new THREE.PlaneGeometry(LW, HD2 * 2), M(0xffffff, { map: ctex(128, 128, (g, w) => { g.fillStyle = '#dfe7e7'; g.fillRect(0, 0, w, w); g.strokeStyle = '#b8c6c6'; g.strokeRect(0, 0, w, w); }, [6, 9]), r: .35 })); fl1.rotation.x = -Math.PI / 2; fl1.position.set(-HW2 + LW / 2, 0, 0); scene.add(fl1);
    const fl2 = new THREE.Mesh(new THREE.PlaneGeometry(GW, HD2 * 2), M(0xffffff, { map: ctex(512, 512, (g, w, h) => { g.fillStyle = '#4a4a48'; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(0,0,0,${rnd(.03, .1)})`; g.fillRect(rnd(0, w), rnd(0, h), 4, 4); } g.save(); g.translate(w * .41, h * .59); g.strokeStyle = '#ffc107'; g.lineWidth = 10; g.setLineDash([30, 20]); g.beginPath(); g.arc(0, 0, 150, 0, 7); g.stroke(); g.restore(); for (let x = w * .78; x < w; x += 28) { g.fillStyle = '#ffc107'; g.fillRect(x, h * .42, 14, h * .36); } }), r: .8 })); fl2.rotation.x = -Math.PI / 2; fl2.position.set(PX + GW / 2, 0, 0); scene.add(fl2);
    const ce1 = new THREE.Mesh(new THREE.PlaneGeometry(LW, HD2 * 2), M(0xf5f7f7, { r: .9 })); ce1.rotation.x = Math.PI / 2; ce1.position.set(-HW2 + LW / 2, H2, 0); scene.add(ce1);
    const ce2 = new THREE.Mesh(new THREE.PlaneGeometry(GW, HD2 * 2), M(0x222428, { r: .9 })); ce2.rotation.x = Math.PI / 2; ce2.position.set(PX + GW / 2, H2, 0); scene.add(ce2);
    scene.add(new THREE.HemisphereLight(0xeef4ff, 0x40403a, 1.0)); scene.add(new THREE.AmbientLight(0x404448, .45));
    for (const [x, z] of [[-5.6, -1.8], [-3.2, 1.8], [-5.6, 2.2], [-3.2, -2.4]]) { scene.add(at(box(1.0, .05, .5, M(0xffffff, { e: 0xf0fbff, ei: 1.3 })), x, H2 - .03, z)); } for (const [x, z] of [[-4.4, -1.5], [-4.4, 2]]) { const L = new THREE.PointLight(0xf0fbff, 9, 9, 1.2); L.position.set(x, H2 - .5, z); scene.add(L); }
    for (const [x, z] of [[1.0, -2.2], [5.4, -2.2], [1.0, 3.0], [5.4, 3.0]]) { scene.add(at(cyl(.02, .02, .8, M(0x222), 4), x, H2 - .4, z)); const sh = at(new THREE.Mesh(new THREE.ConeGeometry(.35, .3, 16, 1, true), M(0x37474f, { m: .5, side: THREE.DoubleSide })), x, H2 - .9, z); scene.add(sh); scene.add(at(sph(.09, M(0xfff3c4, { e: 0xffe08a, ei: 2 }), 8), x, H2 - 1.0, z)); const L = new THREE.PointLight(0xffe0a8, 7, 9, 1.3); L.position.set(x, H2 - 1.1, z); scene.add(L); }
    const carSpot = new THREE.SpotLight(0xffffff, 30, 10, .6, .5, 1.3); carSpot.position.set(3.2, H2 - .2, .8); carSpot.target.position.set(3.2, 0, .8); scene.add(carSpot); scene.add(carSpot.target);
    // 터널 (셔터 너머)
    const tun = new THREE.Group(); tun.add(at(box(34, .05, 3.4, M(0x2b2b2b, { r: .9 })), 24.5, -.02, .8)); for (const s of [-1, 1]) tun.add(at(box(34, OH, .05, M(0x3a3a3a, { r: .9 })), 24.5, OH / 2, .8 + s * 1.7)); tun.add(at(box(34, .05, 3.4, M(0x1e1e1e)), 24.5, OH, .8)); for (let x = 9; x < 41; x += 3) { tun.add(at(box(.8, .04, .12, M(0xffffff, { e: 0xffd27a, ei: 1.6 })), x, OH - .05, .8)); tun.add(at(box(.6, .02, .1, M(0xffeb3b, { e: 0x665500, ei: .6 })), x, .01, .8)); } scene.add(tun);
    const shut = new THREE.Group(); shut.add(at(new THREE.Mesh(new THREE.PlaneGeometry(3.4, OH), M(0xffffff, { r: .6, m: .3, map: ctex(256, 212, (g, w, h) => { g.fillStyle = '#6b7178'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 10) { g.fillStyle = '#555b61'; g.fillRect(0, y, w, 3); } for (let x = -h; x < w; x += 40) { g.fillStyle = '#ffc107'; g.beginPath(); g.moveTo(x, h); g.lineTo(x + 20, h); g.lineTo(x + 40, h - 22); g.lineTo(x + 20, h - 22); g.fill(); } TXT(g, '🚨 비상 탈출 터널', w / 2, h / 2 - 10, 26, '#fff'); }) })), 0, OH / 2, 0)); faceTo(shut, HW2 - .03, .8, 0, .8); scene.add(shut);
    // 유리 칸막이 + 반사 신경 게이트
    const glass = M(0xbfe6ff, { t: true, op: .18, r: .05 }); for (const [z0, z1] of [[-HD2, -.95], [.95, HD2]]) { scene.add(at(box(.06, H2, z1 - z0, glass), PX, H2 / 2, (z0 + z1) / 2)); scene.add(at(box(.1, .1, z1 - z0, M(0xeceff1, { m: .5 })), PX, 2.6, (z0 + z1) / 2)); }
    for (const z of [-.95, .95]) scene.add(at(box(.16, H2, .16, M(0xffc107, { m: .3 })), PX, H2 / 2, z)); scene.add(at(box(.18, .3, 2.0, M(0x263238)), PX, 2.75, 0));
    for (const s of [-1, 1]) { const lb = label(c, 1.8, .26, '🚗 비밀 차고 · 요원 전용', '#263238', '#ffeb3b', 26); lb.position.set(PX + s * .1, 2.75, 0); lb.rotation.y = s < 0 ? -Math.PI / 2 : Math.PI / 2; scene.add(lb); }
    for (let z = 1.15; z <= HD2 - .4; z += .45) { col(PX, z, .3); col(PX, -z, .3); }
    const gt = new THREE.Group(); const leaves = []; for (const s of [-1, 1]) { const lf = new THREE.Group(); lf.position.x = s * .45; gt.add(lf); lf.add(at(box(.86, 2.2, .05, M(0xbfe6ff, { t: true, op: .35, r: .05 })), 0, 1.1, 0)); lf.add(at(box(.86, .08, .07, M(0xffc107)), 0, 2.2, 0)); lf.add(at(box(.08, 2.2, .07, M(0xffc107)), -s * .41, 1.1, 0)); leaves.push(lf); }
    const post = new THREE.Group(); post.position.set(-1.25, 0, .45); gt.add(post); post.add(at(box(.12, 1.2, .12, M(0x37474f, { m: .5 })), 0, .6, 0)); post.add(at(box(.5, .38, .06, M(0x263238)), 0, 1.35, .04));
    post.add(at(screen(c, .44, .32, 220, 160, (g, w, h) => { g.fillStyle = '#0b1d2b'; g.fillRect(0, 0, w, h); TXT(g, '🧠 반사 신경', w / 2, 36, 26, '#80deea'); TXT(g, '테스트 게이트', w / 2, 72, 24, '#e0f7fa'); TXT(g, '💳 요원 카드 →', w / 2, 120, 22, '#ffeb3b'); }), 0, 1.35, .075));
    const gled = at(sph(.03, M(0x330000, { e: 0xff1744, ei: 1.5 }), 8), .18, 1.08, .08); post.add(gled);
    faceTo(gt, PX, 0, -5, 0); scene.add(gt); obj('gate', gt, [-2.6, -.2], '반사 신경 게이트', 2.0);
    // 작전실로 가는 문 (서쪽)
    const bk = new THREE.Group(); bk.add(at(box(2.0, 2.8, .1, M(0x1c2a44, { m: .3 })), 0, 1.4, 0)); bk.add(at(label(c, 1.4, .26, '◀ 작전 상황실', '#0d1526', '#80deea', 30), 0, 3.0, .06)); faceTo(bk, -HW2 + .06, 0, 0, 0); scene.add(bk); obj('back', bk, [-6.4, -.9], '작전실로');
    // 인체 구조 포스터 (정답 그림)
    const ps = new THREE.Group(); ps.add(at(box(1.3, 1.75, .03, M(0x00897b)), 0, 0, 0));
    ps.add(at(screen(c, 1.2, 1.65, 420, 578, (g, w, h) => { g.fillStyle = '#fffef7'; g.fillRect(0, 0, w, h); TXT(g, '인체 구조 (앞에서 본 모습)', w / 2, 30, 26, '#00695c'); const cx = w / 2; g.fillStyle = '#fde3cf'; g.strokeStyle = '#c9a28a'; g.lineWidth = 3; g.beginPath(); g.arc(cx, 92, 42, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(cx - 95, 150); g.lineTo(cx + 95, 150); g.lineTo(cx + 85, 450); g.lineTo(cx - 85, 450); g.closePath(); g.fill(); g.stroke();
      const E = (x, y, rx, ry, col2) => { g.fillStyle = col2; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); };
      E(cx - 45, 225, 38, 62, '#f48fb1'); E(cx + 45, 225, 38, 62, '#f48fb1'); E(cx + 18, 262, 22, 26, '#c62828'); E(cx - 40, 318, 58, 26, '#6d2c22'); E(cx + 48, 330, 32, 24, '#ffab91');
      g.strokeStyle = '#ec407a'; g.lineWidth = 9; for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(cx - 2 + i * 3, 392 - i * 6, 34 - i * 8, 20 - i * 5, 0, 0, 7); g.stroke(); }
      g.setLineDash([5, 4]); g.lineWidth = 2; g.strokeStyle = '#6a1b4d'; for (const s of [-1, 1]) { g.fillStyle = 'rgba(106,27,77,.35)'; g.beginPath(); g.ellipse(cx + s * 62, 372, 13, 22, 0, 0, 7); g.fill(); g.stroke(); } g.setLineDash([]);
      const L = (t, x1, y1, x2, y2, al) => { g.strokeStyle = '#555'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); TXT(g, t, x2 + (al === 'left' ? 4 : -4), y2, 20, '#222', al); };
      L('폐', cx - 60, 200, 30, 190, 'left'); L('심장', cx + 25, 262, w - 30, 236, 'right'); L('간', cx - 70, 318, 30, 318, 'left'); L('위', cx + 60, 330, w - 30, 320, 'right'); L('작은창자', cx - 10, 395, 30, 470, 'left'); L('콩팥(등 쪽)', cx + 62, 380, w - 30, 470, 'right'); TXT(g, '※ 왼쪽·오른쪽은 그림을 보는 내 쪽 기준', w / 2, h - 22, 16, '#777'); }), 0, 0, .02));
    faceTo(ps, -4.8, -HD2 + .03, -4.8, 0); ps.position.y = 1.75; scene.add(ps); obj('poster', ps, [-4.8, -3.2], '인체 구조 포스터');
    // 인체 모형 (사실은 카멜레온)
    const mbase = at(cyl(.32, .36, .08, M(0x37474f, { m: .4 }), 18), -2.7, .04, -3.4); scene.add(mbase); scene.add(at(label(c, .5, .1, '인체 모형', '#fff', '#00695c', 40), -2.7, .09, -3.06)); scene.children[scene.children.length - 1].rotation.x = -Math.PI / 2;
    const md = anatomy(c, true, false); md.g.position.y = .08; const mdl = new THREE.Group(); mdl.add(md.g); faceTo(mdl, -2.7, -3.4, -3.6, -1.9); scene.add(mdl); obj('model', mdl, [-3.4, -2.3], '인체 모형'); col(-2.7, -3.4, .4);
    const sp = anatomy(c, true, true); const spy = new THREE.Group(); spy.add(sp.g); faceTo(spy, 2.6, -.85, 2.6, 5); spy.visible = false; scene.add(spy); obj('spy', spy, [1.4, -1.5], '운전석 쪽');
    // 의무실 꾸밈: 침대, 엑스레이, 러닝머신(헛다리)
    const bed = new THREE.Group(); bed.add(at(box(2.0, .5, .9, M(0xeceff1, { m: .3 })), 0, .45, 0)); bed.add(at(box(1.9, .12, .85, M(0xb2dfdb, { r: .8 })), 0, .76, 0)); bed.add(at(box(.4, .12, .6, M(0xffffff)), -.75, .86, 0)); bed.position.set(-6.3, 0, -3.5); scene.add(bed); col(-6.6, -3.5, .55); col(-5.9, -3.5, .55);
    const xr = new THREE.Group(); xr.add(at(box(1.2, .8, .06, M(0xeceff1)), 0, 0, 0)); xr.add(at(screen(c, 1.1, .7, 330, 210, (g, w, h) => { g.fillStyle = '#0d1a24'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e3f2fd'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(40, 60); g.lineTo(170, 90); g.lineTo(290, 150); g.stroke(); g.lineWidth = 6; g.beginPath(); g.moveTo(40, 80); g.lineTo(170, 108); g.stroke(); TXT(g, '팔뼈 엑스레이', w / 2, h - 18, 20, '#90caf9'); }), 0, 0, .035)); faceTo(xr, -3.6, HD2 - .03, -3.6, 0); xr.position.y = 1.8; scene.add(xr);
    const tm = new THREE.Group(); tm.add(at(box(.8, .15, 1.8, M(0x263238)), 0, .1, 0)); tm.add(at(box(.7, .02, 1.6, M(0x111111)), 0, .19, 0)); for (const s of [-1, 1]) tm.add(at(box(.05, 1.1, .05, M(0x9e9e9e, { m: .6 })), s * .38, .7, -.75)); tm.add(at(box(.8, .3, .1, M(0x37474f)), 0, 1.3, -.75)); tm.add(at(screen(c, .5, .2, 200, 80, (g, w, h) => { g.fillStyle = '#001a0d'; g.fillRect(0, 0, w, h); TXT(g, '💓 맥박 72 → 120', w / 2, h / 2, 24, '#69f0ae'); }), 0, 1.3, -.69));
    tm.position.set(-5.5, 0, 3.0); scene.add(tm); obj('treadmill', tm, [-5.0, 1.6], '러닝머신'); col(-5.5, 2.6, .5); col(-5.5, 3.5, .5);
    // 차고: 턴테이블 + 요원 자동차
    const tt0 = at(cyl(2.4, 2.4, .04, M(0x5a5d62, { m: .5, r: .4 }), 40), 3.2, .02, .8); scene.add(tt0);
    const car = agentCar(c); car.g.position.set(3.2, .04, .8); scene.add(car.g); obj('car', car.g, [3.0, 2.75], '요원 자동차', 2.0); for (const x of [1.8, 3.2, 4.6]) col(x, .8, .85);
    // 주행 기록 화면 (남쪽 벽)
    const lg = new THREE.Group(); lg.add(at(box(1.9, 1.3, .06, M(0x111111)), 0, 0, 0)); lg.add(at(screen(c, 1.8, 1.2, 540, 360, (g, w, h) => { g.fillStyle = '#0b1a12'; g.fillRect(0, 0, w, h); TXT(g, '📋 요원 자동차 시험 주행 기록', w / 2, 34, 28, '#a5d6a7'); TXT(g, '터널별 걸린 시간 (어제, 국장님이 직접 운전)', w / 2, 72, 18, '#c8e6c9'); Object.entries(TUN).forEach(([k, v], i) => { const x = i % 2 ? w * .72 : w * .28, y = 120 + Math.floor(i / 2) * 70; g.fillStyle = '#16301f'; g.fillRect(x - 110, y - 26, 220, 52); TXT(g, `${k} 터널 · ${v[1]}초`, x, y, 28, '#e8f5e9'); }); TXT(g, '※ 같은 빠르기로 쭉 달렸음', w / 2, h - 22, 18, '#81c784'); }), 0, 0, .035));
    faceTo(lg, 5.6, HD2 - .04, 5.6, 0); lg.position.y = 1.7; scene.add(lg); obj('carlog', lg, [5.6, 3.3], '주행 기록 화면');
    // 공구 벽(헛다리) + 타이어 더미, 드럼통
    const tw2 = new THREE.Group(); tw2.add(at(box(2.4, 1.4, .05, M(0x8d6e63, { r: .8 })), 0, 0, 0)); for (let i = 0; i < 9; i++) { const tl = at(box(.06, rnd(.3, .55), .04, M([0xd32f2f, 0x1976d2, 0x9e9e9e][i % 3], { m: .4 })), -1.0 + i * .25, rnd(-.2, .2), .05); tw2.add(tl); }
    faceTo(tw2, 5.2, -HD2 + .04, 5.2, 0); tw2.position.y = 1.7; scene.add(tw2); obj('toolwall', tw2, [5.2, -3.3], '공구 벽');
    for (let i = 0; i < 3; i++) { const t = at(cyl(.38, .38, .25, M(0x111111, { r: .9 }), 18), .6, .13 + i * .26, -3.8); scene.add(t); } col(.6, -3.8, .45);
    const drum = at(cyl(.3, .3, .9, M(0x1565c0, { m: .4, r: .5 }), 16), 6.7, .45, 3.7); scene.add(drum); col(6.7, 3.7, .4);
    return { mdl, md, spy, sp, leaves, gled, shut, car, carSpot };
  },
  objects: {
    back(a) { a.goRoom(1); },
    treadmill(a) { a.toast('러닝머신 화면: “맥박 72 → 120”. 달리면 온몸에 산소가 더 필요해서 심장이 빨리 뛰어요. 지금은 달릴 때가 아니에요!', 2800); },
    toolwall(a) { a.toast('렌치, 드라이버, 망치… 자동차 정비 공구예요. 지금 필요한 건 없어 보여요.', 2200); },
    poster(a) { a.done('poster'); a.look('🩺 인체 구조 포스터', '<div class="paper">앞에서 본 우리 몸속 기관들의 자리예요.<br>· <b>폐</b>: 가슴 양쪽에 하나씩<br>· <b>심장</b>: 두 폐 사이, 그림에서 <b>오른쪽</b>으로 조금 치우침<br>· <b>간</b>: 폐 바로 아래, 그림에서 <b>왼쪽</b>에 크게<br>· <b>위</b>: 그림에서 <b>오른쪽</b>, 간 옆<br>· <b>작은창자</b>: 배 한가운데에 구불구불<br>· <b>콩팥</b>: <b>허리 높이</b> 등 쪽에 두 개 (강낭콩 모양)<br><small>※ 왼쪽·오른쪽은 그림을 보는 내 쪽 기준이에요. 인체 모형도 나를 보고 서 있어요.</small></div>', 'poster'); },
    model(a, sel) {
      if (a.flag('reveal')) return a.toast('인체 모형이 서 있던 받침대만 덩그러니 남았어요.');
      if (sel === 'uv') return a.toast('비밀 펜 불빛을 비추자 모형 등 쪽에서 <b>지퍼 자국</b>이 보랏빛으로 번쩍! 수상해요…', 2600);
      a.lock({ type: 'match', title: '🩺 인체 모형 점검표', intro: '<div class="paper">모형 받침대에 점검표가 붙어 있어요: <i>“새로 들어온 모형입니다. 포스터와 비교해 장기 자리를 점검해 주세요.”</i><br>모형을 잘 보고, 각 장기가 <b>제자리</b>인지 <b>자리가 틀렸는지</b> 표시해요.</div>',
        left: ['❤️ 심장', '🫁 폐', '간', '위', '작은창자', '콩팥'], right: ['제자리예요', '자리가 틀렸어요'], answer: [1, 0, 1, 0, 0, 1],
        ok: '점검 완료! 그런데 모형이…', onSolve: () => { a.setFlag('reveal'); const open = a.flag('gate'); setTimeout(() => a.look('🤧 에… 에취!', `<div class="paper">점검표를 다 채우는 순간, 인체 모형이 <b>“에… 에취!”</b> 하고 재채기를 해요!<br>심장은 반대쪽, 간도 반대쪽, 콩팥은 가슴 위에… 진짜 모형일 리가 없죠. 모형 옷을 뒤집어쓴 <b>변장의 달인 카멜레온</b>이었어요!<br>“들켰다!” 카멜레온이 ${open ? '열려 있는 게이트로' : '게이트를 억지로 밀고'} 비밀 차고로 후다닥 달아나요. ${open ? '' : '게이트가 다시 철컥 잠겼어요!'} 녀석이 요원 자동차를 훔쳐 달아나려나 봐요!</div>`, 'reveal'), 1300); } });
    },
    gate(a, sel) {
      if (a.flag('gate')) return a.toast('게이트가 열려 있어요. 차고로 지나갈 수 있어요.');
      if (sel !== 'agentcard') return a.toast(a.has('agentcard') ? '💳 요원 카드를 골라 게이트 화면에 대 봐요!' : '게이트 화면: “요원 전용 — 요원 카드를 대고 반사 신경 테스트를 통과하세요.”', 2400);
      a.lock({ type: 'order', title: '🧠 반사 신경 테스트', intro: '<div class="paper">화면: <b>“날아오는 공을 보고 팔로 막기까지, 자극이 전달되는 순서대로 카드를 놓으세요!”</b></div>',
        items: [{ k: 'eye', n: '눈 (감각 기관)', e: '👁️' }, { k: 'sn', n: '감각 신경', e: '〰️' }, { k: 'br', n: '뇌', e: '🧠' }, { k: 'mn', n: '운동 신경', e: '⚡' }, { k: 'arm', n: '팔 근육 (운동 기관)', e: '💪' }], order: ['eye', 'sn', 'br', 'mn', 'arm'],
        ok: '반사 신경 합격! 게이트가 열려요.', onSolve: () => { a.setFlag('gate'); a.done('gate'); } });
    },
    spy(a, sel) {
      if (!a.flag('reveal')) return a.toast('운전석 문이 잠겨 있어요.');
      if (a.flag('caught')) return a.toast('카멜레온: “흥, 열쇠만 있었으면…” 게이트에 막혀 꼼짝 못 하고 시무룩하게 앉아 있어요.', 2600);
      if (sel !== 'emag') return a.toast(a.has('emag') ? '🧲 전자석을 골라 카멜레온 주머니 쪽에 대 봐요!' : '카멜레온이 운전석 문을 열려고 낑낑! 주머니에서 <b>쇠로 된 자동차 열쇠</b>가 삐죽 나와 있어요. 손으로 잡기엔 너무 재빨라요. 쇠를 끌어당기는 걸로…?', 2800);
      a.setFlag('caught'); a.take('emag');
      a.look('🧲 열쇠를 낚아챘어요!', '<div class="paper">전자석 스위치를 딸깍 켜자… 카멜레온 주머니 속 <b>쇠 자동차 열쇠</b>가 쏙 빠져나와 전자석에 철컥 붙었어요! 스위치를 끄자 열쇠가 손바닥에 톡.<br>카멜레온: <i>“으악, 내 열쇠!”</i> 달아나려 했지만 반사 신경 게이트는 요원 카드 없이는 열리지 않아요. 품에서 떨어진 <b>X 파일</b>도 되찾았어요!</div>', 'caught');
      setTimeout(() => a.give('carkey', '별똥별 무늬가 새겨진 자동차 열쇠예요.'), 600);
    },
    carlog(a) { a.done('carlog'); a.look('📋 시험 주행 기록', `<div class="paper">요원 자동차가 어제 각 터널을 지나는 데 걸린 시간이에요. (같은 빠르기로 쭉 달렸음)<br>${Object.entries(TUN).map(([k, v]) => `<b>${k}</b> 터널: ${v[1]}초`).join(' · ')}</div>`, 'carlog'); },
    car(a, sel) {
      if (a.flag('exit')) return;
      if (!a.flag('carkeyin')) {
        if (sel !== 'carkey') return a.toast(a.has('carkey') ? '🚗 자동차 열쇠를 골라 꽂아 봐요!' : '까맣게 빛나는 요원 자동차! 열쇠 구멍이 비어 있어요.', 2400);
        a.take('carkey'); a.setFlag('carkeyin'); a.toast('부릉! 시동이 걸리고 운전대 화면이 켜져요.', 1600);
      }
      a.lock({ type: 'dir', title: '🚗 자동 운전 — 비상 탈출 터널', intro: `<div class="paper">화면: <b>“봉쇄 셔터가 닫히기 전에 빠져나가려면, 갈림길마다 더 빠른 터널로 가야 합니다.”</b><br>더 빠른 터널 = <b>걸린 시간에 대한 간 거리의 비율</b>이 더 큰 터널.<br>갈림길 ①, ②, ③에서 핸들을 꺾을 방향을 차례로 넣으세요.${mapSVG(false, false)}<small>터널 길이는 작전실 터널 지도(비밀 잉크), 걸린 시간은 차고 주행 기록에 있어요.</small></div>`, answer: ['right', 'left', 'left'],
        ok: '경로 입력 완료! 출발!', onSolve: () => { a.setFlag('exit'); a.done('car'); setTimeout(() => a.look('🚗 출동!', '<div class="paper">운전석에 올라타 안전띠를 딸깍! 전조등이 번쩍 켜지고 <b>비상 탈출 터널</b> 셔터가 드르르 올라가요.<br>➡️ 나 터널(1초에 4m) → ⬅️ 다 터널(1초에 6m) → ⬅️ 마 터널(1초에 6m)!<br>가장 빠른 길로 쌩쌩~ 뒤에서 카멜레온이 “거기 서!” 외치지만 게이트에 막혀 발만 동동 굴러요. 😆</div>'), 2400); setTimeout(() => a.win(), 7000); } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(2); const P = a.S;
    if (P && typeof P.x === 'number' && !a.flag('gate') && P.x > PX - .35) P.x = PX - .35;
    const rev = a.flag('reveal');
    if (!rev) { const b = (tt % 6) < .15; r.md.lids.forEach(l => { l.scale.y = b ? 1 : .1; }); }
    let gateOpen = a.flag('gate') ? 1 : 0;
    if (rev) {
      r.rt = (r.rt || 0) + dt; const t = r.rt;
      const path = [[-2.7, -3.4], [-2.3, -.3], [-1.0, 0], [1.2, -.6], [2.6, -.85]]; const T = 3.2;
      if (t < T + .6) { const f = Math.max(0, t - .8) / T * (path.length - 1), i = Math.min(path.length - 2, Math.floor(f)), u = Math.min(1, f - i); const x = path[i][0] + (path[i + 1][0] - path[i][0]) * u, z = path[i][1] + (path[i + 1][1] - path[i][1]) * u; r.mdl.position.set(x, t > .8 ? Math.abs(Math.sin(t * 14)) * .06 : 0, z); if (t > .8) r.mdl.rotation.y = Math.atan2(path[i + 1][0] - path[i][0], path[i + 1][1] - path[i][1]); else r.mdl.rotation.y += Math.sin(t * 40) * .02; if (Math.abs(x - PX) < 1.2) gateOpen = 1; }
      else { r.mdl.visible = false; r.spy.visible = true; }
      if (r.spy.visible && !a.flag('caught')) { r.sp.g.rotation.z = Math.sin(tt * 18) * .03; r.sp.g.position.x = Math.sin(tt * 9) * .02; } else r.sp.g.rotation.z = 0;
      if (a.flag('caught')) { r.sp.g.position.y = -.35; r.sp.g.rotation.x = -.15; }
    }
    r.leaves.forEach((lf, i) => { const s = i ? 1 : -1, target = s * (.45 + gateOpen * .85); lf.position.x += (target - lf.position.x) * Math.min(1, dt * 4); });
    r.gled.material.emissive.set(a.flag('gate') ? 0x40ff70 : 0xff1744);
    if (a.flag('exit')) {
      r.ex = (r.ex || 0) + dt; const e = r.ex;
      r.car.heads.forEach(h => { h.material.emissiveIntensity = 2.5; }); r.car.beams.forEach(b => { b.intensity = 40; });
      r.shut.position.y = Math.min(2.9, Math.max(0, e - .6) * 1.4);
      if (e > 2.8) { r.cv = Math.min(14, (r.cv || 0) + dt * 6); r.car.g.position.x += r.cv * dt; r.car.g.position.z += (.8 - r.car.g.position.z) * dt; }
    }
  },
};

/* ---------- 게임 설정 ---------- */
export default {
  id: 'g6-agent-3d', title: '비밀 요원 본부', emoji: '🕶️', subtitle: '6학년 · 수학 · 과학', grade: 6, homeUrl: '../../', sparkles: false,
  theme: { gold: '#4ee6c8', night: '#05070d', panel: 'rgba(10,16,28,.93)', box1: '#162238', box2: '#0d1626', line: 'rgba(78,230,200,.42)' },
  story: '<p>6학년인 너에게 이상한 엽서가 왔어요. <b>“축하합니다. 당신은 ‘별똥별 요원단’ 신입 요원 후보입니다. 오늘 저녁 7시, 달빛 문방구로 오세요.”</b></p><p>문방구에 가 보니 주인 할머니는 보이지 않고, 낡은 TV가 저절로 켜져요. 문방구 아래 비밀 요원 본부에 <b>변장의 달인 ‘카멜레온’</b>이 숨어들어 본부를 봉쇄했대요! 요원들은 모두 갇혔고, 밖에 있던 <b>너만</b> 본부에 들어갈 수 있어요.</p><p>앞 방에서 얻은 물건을 뒤 방에서 써야 할 때가 많아요. 찾은 물건은 소지품에서 <b>골라서 쓰거나, 두 개를 차례로 눌러 합칠</b> 수 있어요. 막히면 💡 힌트!</p>',
  winText: '<p>요원 자동차가 가장 빠른 터널을 쌩쌩 달려 문방구 뒷골목으로 튀어나와요! 그곳에서 기다리던 사람은… <b>달빛 문방구 할머니</b>? 할머니가 동그란 <b>부엉이 안경</b>을 쓱 올리며 웃어요. <i>“합격이다, 신입 요원! 내가 바로 부엉이 국장이란다.”</i></p><p>봉쇄가 풀리자 요원들이 달려가 차고에 갇힌 <b>카멜레온</b>을 붙잡았어요. 인체 모형인 척했지만 심장, 간, 콩팥 자리까지 속일 수는 없었지요! 아, 할머니께 건전지 값 500원 드리는 것도 잊지 마요. 🕶️⭐</p>',
  titles: ['🏆 전설의 비밀 요원', '🕶️ 별똥별 정식 요원', '🔍 꼬마 탐정 요원', '⭐ 신입 요원 후보'],
  items: {
    pen: { n: '비밀 펜 (건전지 없음)', e: '🖊️', d: '보이지 않는 잉크 펜. 자외선 불빛이 달렸는데 건전지가 없어요.' },
    cell: { n: '건전지', e: '🔋', d: '작은 건전지 한 개.' },
    uv: { n: '자외선 비밀 펜', e: '🔦', d: '골라서 비추면 보이지 않는 글씨가 보여요.' },
    agentcard: { n: '요원 카드', e: '💳', d: '별똥별 요원단 후보생 카드예요.' },
    strip: { n: '암호 띠', e: '🎗️', d: '사 비 호 일 물 밀 는 사 함 번 삼 일 · 글자 사이 3.1cm · 한 바퀴 = 글자 4칸' },
    bolt: { n: '둥근머리 볼트', e: '🔩', d: '쇠로 된 굵은 볼트예요.' },
    wire: { n: '에나멜선', e: '🧵', d: '겉에 얇은 막이 입혀진 구리선이에요.' },
    coil: { n: '에나멜선 감은 볼트', e: '🌀', d: '볼트에 에나멜선을 촘촘히 감았어요. 전기만 흐르면…' },
    cells: { n: '전지 끼우개', e: '🔋', d: '전지 두 개를 직렬로 끼우는 상자와 스위치예요.' },
    emag: { n: '전자석', e: '🧲', d: '스위치를 켜면 자석이 돼요. 쇠붙이를 끌어당겨요.' },
    laserkey: { n: '레이저 문 열쇠', e: '🔑', d: '레이저 문 옆 열쇠 구멍에 맞을 것 같아요.' },
    carkey: { n: '요원 자동차 열쇠', e: '🚗', d: '별똥별 무늬가 새겨진 자동차 열쇠예요.' },
  },
  combos: [
    ['pen', 'cell', 'uv', '비밀 펜에 건전지를 넣었어요. 딸깍! 펜 끝에서 보랏빛 자외선 불빛이 나와요.'],
    ['bolt', 'wire', 'coil', '볼트에 에나멜선을 한 방향으로 촘촘히 감았어요. 이제 전지만 이으면…'],
    ['coil', 'cells', 'emag', '에나멜선 끝을 전지 끼우개와 스위치에 이었어요. 전자석 완성! 🧲'],
  ],
  rooms: [room1, room2, room3],
};
