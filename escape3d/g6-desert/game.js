/* 6학년 「사막 피라미드와 여왕의 저주」 — 방 3개 (캠프 ↔ 대회랑은 줄사다리로 자유롭게 오가고, 여왕의 방은 한 방향)
   한낮 사막 발굴 캠프 → 모래 엘리베이터(돌판째 가라앉기) → 높고 좁은 피라미드 대회랑 → 내림돌을 올리고 기어서 → 여왕의 방
   → 석관 밑 비밀 물길에서 ‘태양의 배’를 타고 노을 진 나일강으로 탈출
   반전: 여왕의 저주 = 바닥에 고인 이산화 탄소 / 붕대 감은 미라 = 다친 이모
   교과: 수학(각기둥과 각뿔, 직육면체의 부피, 소수의 나눗셈, 비례배분, 쌓기나무 위·앞·옆 모양)
         과학(빛과 렌즈: 볼록렌즈로 햇빛 모으기·빛의 굴절 / 여러 가지 기체: 석회수·이산화 탄소 / 연소와 소화: 연소의 조건)
         사회(세계 여러 나라의 기후와 생활 모습, 건조 기후의 오아시스) */

const TXT = (g, s, x, y, size, col = '#333', al = 'center') => { g.font = `${size}px Jua, sans-serif`; if (g.measureText && g.canvas) { const mw = g.canvas.width * .94; let z = size; while (z > 8 && g.measureText(s).width > mw) { z -= 2; g.font = `${z}px Jua, sans-serif`; } } g.fillStyle = col; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const label = (c, w, h, text, bg, fg, size) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(512, Math.round(512 * h / w), (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); TXT(g, text, W / 2, H / 2, size * 2, fg); }) }));
const screen = (c, w, h, pw, ph, draw, extra = {}) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(pw, ph, draw), ...extra }));
const plane = (c, w, h, m, x, y, z, ry = 0) => { const p = new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.y = ry; return p; };
const sm = (e, t0, t1) => { const u = Math.min(1, Math.max(0, (e - t0) / (t1 - t0))); return u * u * (3 - 2 * u); };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const redraw = (tex, draw) => { const cv = tex && tex.image; if (!cv || !cv.getContext) return; draw(cv.getContext('2d'), cv.width, cv.height); tex.needsUpdate = true; };
/* ---------- 사람 ---------- */
function person(c, o = {}) {
  const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const inner = new THREE.Group(); inner.scale.setScalar(o.s || 1); g.add(inner);
  const skin = M(o.skin ?? 0xf6d2b0, { r: .75 }), top = M(o.top ?? 0xe9e3d3, { r: .85, map: o.topMap || null }), bot = M(o.bot ?? 0x7b8fa6, { r: .85 }), hairM = M(o.hair ?? 0x1c1815, { r: .9 });
  let hip = .8;
  if (o.sit) { hip = .46; for (const k of [-1, 1]) { inner.add(at(box(.14, .14, .42, bot), k * .085, hip + .02, .2)); inner.add(at(box(.13, .44, .14, bot), k * .085, .24, .38)); inner.add(at(box(.15, .07, .22, M(0x2b2b2b, { r: .6 })), k * .085, .035, .44)); } }
  else if (o.robe) inner.add(at(cyl(.2, .33, .84, top, 16), 0, .44, 0));
  else for (const k of [-1, 1]) { inner.add(at(box(.15, .74, .17, bot), k * .085, .45, 0)); inner.add(at(box(.16, .08, .25, M(o.shoe ?? 0xf5f5f5, { r: .6 })), k * .085, .04, .04)); }
  inner.add(at(cyl(.16, .21, .62, top, 16), 0, hip + .31, 0));
  if (o.belt) inner.add(at(cyl(.215, .215, .07, M(o.belt, { r: .6 }), 16), 0, hip + .12, 0));
  if (o.collar) { const cl = at(box(.12, .14, .03, M(o.collar, { r: .6 })), 0, hip + .54, .165); cl.rotation.z = Math.PI / 4; inner.add(cl); }
  if (o.emblem) { const em = at(cyl(.1, .1, .02, M(0xffca28, { r: .3, m: .3, e: 0x6d4c00, ei: .4 }), 20), 0, hip + .36, .19); em.rotation.x = Math.PI / 2; inner.add(em); }
  inner.add(at(cyl(.06, .06, .1, skin, 8), 0, hip + .66, 0));
  const head = new THREE.Group(); head.position.y = hip + .84; inner.add(head);
  head.add(sph(.17, skin, 18));
  const cap = new THREE.Mesh(new THREE.SphereGeometry(.179, 18, 10, 0, Math.PI * 2, 0, 1.25), hairM); cap.rotation.x = -.28; head.add(cap);
  if (o.braid) { head.add(at(box(.07, .5, .05, hairM), 0, -.32, -.15)); head.add(at(box(.08, .1, .06, M(0xd32f2f, { r: .7 })), 0, -.6, -.15)); }
  if (o.gat) { const gm = M(0x141414, { r: .5, t: true, op: .9 }); head.add(at(cyl(.31, .31, .012, gm, 28), 0, .12, 0)); head.add(at(cyl(.095, .105, .18, gm, 16), 0, .22, 0)); for (const k of [-1, 1]) for (let i = 0; i < 6; i++) head.add(at(sph(.012, M(0x8d6e63), 6), k * (.16 - i * .022), .08 - i * .06, .05 + i * .015)); }
  if (o.jeon) { const jm = M(0x1a1a1a, { r: .6 }); head.add(at(cyl(.25, .25, .015, jm, 24), 0, .1, 0)); const dm = new THREE.Mesh(new THREE.SphereGeometry(.13, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), jm); dm.position.y = .1; head.add(dm); head.add(at(sph(.03, M(0xe53935), 8), 0, .24, 0)); }
  if (o.ik) { const km = M(0x161616, { r: .5 }); head.add(at(cyl(.15, .16, .16, km, 16), 0, .16, -.01)); head.add(at(cyl(.11, .12, .12, km, 16), 0, .25, -.06)); for (const k of [-1, 1]) { const ear = at(box(.08, .12, .015, km), k * .07, .33, -.12); ear.rotation.z = k * .35; head.add(ear); } }
  if (o.beard) { const bm = M(o.beard, { r: .9 }); const bd = at(cyl(.07, .015, .16, bm, 10), 0, -.2, .11); bd.rotation.x = -.25; head.add(bd); for (const k of [-1, 1]) { const ms = at(box(.08, .018, .02, bm), k * .045, -.055, .16); ms.rotation.z = k * -.3; head.add(ms); } }
  if (o.sleep) for (const k of [-1, 1]) head.add(at(box(.05, .012, .01, M(0x212121)), k * .06, 0, .163));
  else for (const k of [-1, 1]) head.add(at(sph(.022, M(0x212121, { r: .4 }), 8), k * .06, 0, .155));
  for (const k of [-1, 1]) head.add(at(sph(.024, M(0xff9e80, { r: .9 }), 8), k * .1, -.05, .13));
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(.035, .01, 6, 10, Math.PI), M(0xb71c1c)); mouth.position.set(0, -.075, .155); mouth.rotation.z = Math.PI; head.add(mouth);
  const arms = [-1, 1].map(k => { const p = new THREE.Group(); p.position.set(k * .23, hip + .56, 0); inner.add(p); p.add(at(box(o.robe ? .14 : .1, .5, o.robe ? .15 : .11, top), 0, -.24, 0)); p.add(at(sph(.055, skin, 10), 0, -.51, 0)); return p; });
  if (c.dress) c.dress(inner); return { g, arms, head, mouth, inner };
}
/* 위가 뚫린 그릇 */
function cup(c, rt, rb, h, m, seg = 24) { const { THREE } = c; const g = new THREE.Group(); const mm = m.clone(); mm.side = THREE.DoubleSide; g.add(new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg, 1, true), mm)); const bt = new THREE.Mesh(new THREE.CircleGeometry(rb, seg), m); bt.rotation.x = -Math.PI / 2; bt.position.y = -h / 2 + .005; g.add(bt); return g; }

/* ---------- 무늬 ---------- */
function blockTex(c, col = [214, 190, 140], rows = 8, cols = 4, rep) {
  return c.ctex(512, 512, (g, w, h) => {
    g.fillStyle = `rgb(${col[0] - 70},${col[1] - 66},${col[2] - 56})`; g.fillRect(0, 0, w, h);
    const rh = h / rows, cw = w / cols;
    for (let r = 0; r < rows; r++) { const off = (r % 2) * cw / 2; for (let k = -1; k <= cols; k++) { const v = c.rnd(-18, 12); g.fillStyle = `rgb(${col[0] + v | 0},${col[1] + v | 0},${col[2] + v * .8 | 0})`; g.fillRect(k * cw + off + 2, r * rh + 2, cw - 4, rh - 4); } }
    for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(${c.rnd(70, 130) | 0},${c.rnd(55, 95) | 0},40,${c.rnd(.05, .2)})`; g.fillRect(c.rnd(0, w), c.rnd(0, h), c.rnd(1, 4), c.rnd(1, 3)); }
  }, rep);
}
function graniteTex(c, rep, base = [150, 82, 72]) {
  return c.ctex(512, 512, (g, w, h) => {
    g.fillStyle = `rgb(${base})`; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 5200; i++) { const k = Math.random(); g.fillStyle = k < .35 ? `rgba(40,30,30,${c.rnd(.3, .8)})` : k < .7 ? `rgba(225,190,180,${c.rnd(.3, .7)})` : `rgba(${base[0] + 30},${base[1] + 10},${base[2] + 10},.6)`; const s = c.rnd(1, 5); g.fillRect(c.rnd(0, w), c.rnd(0, h), s, s * c.rnd(.6, 1.4)); }
    g.strokeStyle = 'rgba(30,18,16,.55)'; g.lineWidth = 3; g.strokeRect(0, 0, w, h); g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke();
  }, rep);
}
function sandTex(c, rep) {
  return c.ctex(512, 512, (g, w, h) => {
    g.fillStyle = '#e4c48c'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 9) { g.strokeStyle = `rgba(${y % 2 ? '255,236,196' : '176,132,78'},.35)`; g.lineWidth = 2.5; g.beginPath(); for (let x = 0; x <= w; x += 16) { const yy = y + Math.sin(x * .03 + y * .2) * 3; x ? g.lineTo(x, yy) : g.moveTo(x, yy); } g.stroke(); }
    for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${c.rnd(150, 255) | 0},${c.rnd(110, 210) | 0},${c.rnd(60, 140) | 0},.35)`; g.fillRect(c.rnd(0, w), c.rnd(0, h), 2, 2); }
  }, rep);
}
/* 상형 표시 4가지: eye 눈 · scarab 풍뎅이 · ankh 앙크 · sun 태양 */
function glyphDraw(g, k, x, y, s, col = '#2b1a0c') {
  g.save(); g.translate(x, y); g.scale(s / 100, s / 100); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 9; g.lineCap = 'round'; g.lineJoin = 'round';
  if (k === 'eye') { g.beginPath(); g.moveTo(-46, 0); g.quadraticCurveTo(0, -38, 46, 0); g.quadraticCurveTo(0, 30, -46, 0); g.stroke(); g.beginPath(); g.arc(0, -2, 13, 0, 7); g.fill(); g.beginPath(); g.moveTo(-8, 16); g.lineTo(-14, 44); g.stroke(); g.beginPath(); g.moveTo(10, 14); g.quadraticCurveTo(26, 40, 44, 34); g.stroke(); g.beginPath(); g.moveTo(-40, -24); g.quadraticCurveTo(0, -48, 44, -22); g.stroke(); }
  else if (k === 'scarab') { g.beginPath(); g.ellipse(0, 8, 24, 32, 0, 0, 7); g.stroke(); g.beginPath(); g.moveTo(0, -18); g.lineTo(0, 40); g.stroke(); g.beginPath(); g.arc(0, -30, 13, 0, 7); g.stroke(); for (const sx of [-1, 1]) for (const yy of [-6, 12, 30]) { g.beginPath(); g.moveTo(sx * 22, yy); g.lineTo(sx * 42, yy + (yy < 0 ? -16 : 10)); g.stroke(); } }
  else if (k === 'ankh') { g.beginPath(); g.ellipse(0, -26, 16, 22, 0, 0, 7); g.stroke(); g.beginPath(); g.moveTo(-36, 0); g.lineTo(36, 0); g.moveTo(0, -4); g.lineTo(0, 46); g.stroke(); }
  else { g.beginPath(); g.arc(0, 0, 20, 0, 7); g.stroke(); g.beginPath(); g.arc(0, 0, 6, 0, 7); g.fill(); for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4; g.beginPath(); g.moveTo(Math.cos(t) * 30, Math.sin(t) * 30); g.lineTo(Math.cos(t) * 44, Math.sin(t) * 44); g.stroke(); } }
  g.restore();
}
function glyphSVG(k, s = 34, col = '#3e2510') {
  const st = `fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"`;
  let b = '';
  if (k === 'eye') b = `<path d="M-46 0 Q0 -38 46 0 Q0 30 -46 0" ${st}/><circle cx="0" cy="-2" r="13" fill="${col}"/><path d="M-8 16 L-14 44 M10 14 Q26 40 44 34 M-40 -24 Q0 -48 44 -22" ${st}/>`;
  else if (k === 'scarab') { b = `<ellipse cx="0" cy="8" rx="24" ry="32" ${st}/><path d="M0 -18 L0 40" ${st}/><circle cx="0" cy="-30" r="13" ${st}/>`; for (const sx of [-1, 1]) for (const yy of [-6, 12, 30]) b += `<path d="M${sx * 22} ${yy} L${sx * 42} ${yy + (yy < 0 ? -16 : 10)}" ${st}/>`; }
  else if (k === 'ankh') b = `<ellipse cx="0" cy="-26" rx="16" ry="22" ${st}/><path d="M-36 0 L36 0 M0 -4 L0 46" ${st}/>`;
  else { b = `<circle r="20" ${st}/><circle r="6" fill="${col}"/>`; for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4; b += `<path d="M${(Math.cos(t) * 30).toFixed(1)} ${(Math.sin(t) * 30).toFixed(1)} L${(Math.cos(t) * 44).toFixed(1)} ${(Math.sin(t) * 44).toFixed(1)}" ${st}/>`; } }
  return `<svg viewBox="-55 -55 110 110" width="${s}" height="${s}" style="vertical-align:middle">${b}</svg>`;
}
/* 상형 문자 띠 무늬 */
function friezeTex(c, bg = '#d9bd86', ink = '#6b3f1d', rep) {
  return c.ctex(1024, 256, (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = ink; g.fillRect(0, 6, w, 6); g.fillRect(0, h - 12, w, 6);
    const cols = ['#6b3f1d', '#1f5f8b', '#a8321e', '#2f7d4f'];
    for (let x = 24, i = 0; x < w - 30; x += 64, i++) {
      g.strokeStyle = ink; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 32, 20); g.lineTo(x + 32, h - 20); g.stroke();
      for (let j = 0; j < 3; j++) { const y = 52 + j * 74, k = (i * 3 + j * 5) % 9, cc = cols[(i + j) % 4]; g.fillStyle = cc; g.strokeStyle = cc; g.lineWidth = 5; g.lineCap = 'round';
        if (k === 0) { g.beginPath(); g.ellipse(x, y, 13, 9, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(x + 8, y - 4); g.lineTo(x + 20, y - 12); g.moveTo(x - 4, y + 8); g.lineTo(x - 6, y + 22); g.moveTo(x + 4, y + 8); g.lineTo(x + 6, y + 22); g.stroke(); }
        else if (k === 1) { g.beginPath(); for (let t = 0; t < 3; t++) { g.moveTo(x - 18, y - 12 + t * 12); for (let q = 0; q < 6; q++) g.lineTo(x - 18 + q * 7 + 3.5, y - 12 + t * 12 + (q % 2 ? -5 : 5)); } g.stroke(); }
        else if (k === 2) { g.beginPath(); g.moveTo(x, y + 24); g.lineTo(x, y - 18); g.stroke(); g.beginPath(); g.ellipse(x - 5, y - 18, 8, 13, -.4, 0, 7); g.fill(); }
        else if (k === 3) glyphDraw(g, 'eye', x, y, 40, cc);
        else if (k === 4) glyphDraw(g, 'ankh', x, y, 44, cc);
        else if (k === 5) { g.beginPath(); g.arc(x, y - 16, 7, 0, 7); g.fill(); g.beginPath(); g.moveTo(x, y - 8); g.lineTo(x, y + 10); g.moveTo(x - 12, y - 2); g.lineTo(x + 12, y - 6); g.moveTo(x, y + 10); g.lineTo(x - 9, y + 26); g.moveTo(x, y + 10); g.lineTo(x + 9, y + 26); g.stroke(); }
        else if (k === 6) { g.beginPath(); g.arc(x, y, 14, 0, 7); g.stroke(); g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); }
        else if (k === 7) { g.fillRect(x - 18, y - 4, 36, 9); g.beginPath(); g.arc(x - 10, y - 12, 6, 0, 7); g.fill(); }
        else glyphDraw(g, 'scarab', x, y, 40, cc); }
    }
  }, rep);
}
/* 정사각뿔 (UV: 밑변 0~1, 꼭대기 0.5,1) */
function pyramidGeo(THREE, s, h) {
  const a = s / 2, C = [[-a, a], [a, a], [a, -a], [-a, -a]], pos = [], uv = [];
  for (let i = 0; i < 4; i++) { const p = C[i], q = C[(i + 1) % 4]; pos.push(p[0], 0, p[1], q[0], 0, q[1], 0, h, 0); uv.push(0, 0, 1, 0, .5, 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); return g;
}
/* 야자나무 */
function palm(c, h = 5, lean = .2, dates = false) {
  const { THREE, M, cyl, sph, at } = c; const g = new THREE.Group(); const tM = M(0x8a6a44, { r: .95 }), lM = M(0x3f8f3a, { r: .8, side: THREE.DoubleSide }), lM2 = M(0x2f7a32, { r: .8, side: THREE.DoubleSide });
  const n = 7; let x = 0, y = 0; const top = new THREE.Group();
  for (let i = 0; i < n; i++) { const sh = h / n; const s = at(cyl(.15 - i * .01, .17 - i * .01, sh * 1.04, tM, 9), x + Math.sin(lean) * sh / 2, y + sh / 2, 0); s.rotation.z = -lean * (i / n); g.add(s); x += Math.sin(lean * i / n) * sh; y += sh * Math.cos(lean * i / n); g.add(at(cyl(.19 - i * .01, .19 - i * .01, .06, M(0x6e5234, { r: 1 }), 9), x, y - .02, 0)); }
  top.position.set(x, y, 0); g.add(top);
  const fm = frondMat(c);
  for (let i = 0; i < 10; i++) { const L = 2.1 + (i % 3) * .35; const f = new THREE.Mesh(frondGeo(THREE, L, 1.0, .2 + (i % 2) * .25), fm); f.rotation.y = i * Math.PI * 2 / 10 + .2; f.rotation.x = (i % 2 ? .12 : -.1); top.add(f); }
  if (dates) for (let i = 0; i < 4; i++) { const cl = new THREE.Group(); cl.position.set(Math.cos(i * 1.6) * .3, -.45, Math.sin(i * 1.6) * .3); top.add(cl); for (let k = 0; k < 9; k++) cl.add(at(sph(.055, M(k % 3 ? 0xa0521d : 0xc8742c, { r: .5 }), 8), c.rnd(-.12, .12), -k * .05, c.rnd(-.12, .12))); }
  g.userData.top = top; return g;
}
function frondGeo(THREE, L, Wd, lift) { const g = new THREE.PlaneGeometry(L, Wd, 10, 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const t = (p.getX(i) + L / 2) / L, y = p.getY(i); p.setXYZ(i, t * L, lift * t * 2 - 1.25 * t * t * L / 2.4, y * (1 - t * .55)); } g.computeVertexNormals(); return g; }
let _frondM = null;
function frondMat(c) { if (_frondM) return _frondM; const t = c.ctex(256, 64, (g, w, h) => { g.clearRect(0, 0, w, h); g.lineCap = 'round'; for (let x = 4; x < w - 6; x += 6) { const a = (1 - x / w * .75) * 28; for (const s of [-1, 1]) { g.strokeStyle = (x / 6) % 2 ? '#3f9a3a' : '#2c7a2e'; g.lineWidth = 3.2; g.beginPath(); g.moveTo(x, 32); g.lineTo(x + 12, 32 + s * a); g.stroke(); } } g.strokeStyle = '#6b8e23'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 32); g.lineTo(w, 32); g.stroke(); }); const m = c.M(0xffffff, { r: .8, map: t, side: c.THREE.DoubleSide }); m.alphaTest = .4; _frondM = m; return m; }
function plankTex(c, rep) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#8a6238'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 32) { g.fillStyle = `rgb(${150 + c.rnd(-15, 15) | 0},${110 + c.rnd(-12, 12) | 0},${68 + c.rnd(-10, 10) | 0})`; g.fillRect(0, y + 2, w, 28); g.strokeStyle = 'rgba(80,50,25,.35)'; g.lineWidth = 1.5; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(0, y + 6 + k * 6); g.bezierCurveTo(w * .3, y + 4 + k * 6, w * .6, y + 9 + k * 6, w, y + 6 + k * 6); g.stroke(); } } g.strokeStyle = '#5d3d20'; g.lineWidth = 14; g.strokeRect(0, 0, w, h); g.lineWidth = 10; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, h); g.stroke(); }, rep); }
/* 무릎 꿇은 단봉낙타 */
/* 블렌더 모델 (파일이 없으면 예전 도형) */
function camel(c) { const m = c.MD && c.MD('camelSit'); if (!m) return camelOld(c); const g = new c.THREE.Group(); m.rotation.y = Math.PI / 2; g.add(m); return { g, head: c.byName(m, 'head'), neck: new c.THREE.Group() }; }
function camelOld(c) {
  const { THREE, M, box, cyl, sph, at, ctex } = c; const g = new THREE.Group(); const fur = M(0xc99a5b, { r: .95 }), dk = M(0x8d6236, { r: .95 });
  const body = sph(.55, fur, 20); body.scale.set(1.55, .78, .9); body.position.set(0, .62, 0); g.add(body);
  const hump = sph(.42, fur, 16); hump.scale.set(1.1, .9, .85); hump.position.set(-.05, 1.05, 0); g.add(hump);
  const rug = ctex(256, 64, (q, w, h) => { const C = ['#b71c1c', '#f9a825', '#1565c0', '#2e7d32']; for (let i = 0; i < 8; i++) { q.fillStyle = C[i % 4]; q.fillRect(i * w / 8, 0, w / 8, h); } q.fillStyle = '#fff'; for (let i = 0; i < 16; i++) { q.beginPath(); q.moveTo(i * 16, h); q.lineTo(i * 16 + 8, h - 12); q.lineTo(i * 16 + 16, h); q.fill(); } });
  for (const s of [-1, 1]) { const bag = at(box(.5, .42, .14, M(0xffffff, { r: .9, map: rug })), .35, .62, s * .55); g.add(bag); }
  g.add(at(box(.9, .05, 1.0, M(0xffffff, { r: .9, map: rug })), .15, 1.18, 0));
  for (const s of [-1, 1]) for (const x of [-.55, .5]) { const lg = at(box(.5, .16, .18, dk), x + .1, .1, s * .38); g.add(lg); }
  const neck = new THREE.Group(); neck.position.set(.7, .75, 0); g.add(neck);
  const n1 = at(cyl(.15, .2, .9, fur, 12), .22, .32, 0); n1.rotation.z = -.55; neck.add(n1);
  const head = new THREE.Group(); head.position.set(.5, .78, 0); neck.add(head);
  const hd = sph(.17, fur, 14); hd.scale.set(1.5, .9, .85); head.add(hd); head.add(at(sph(.1, fur, 10), .27, -.05, 0));
  for (const s of [-1, 1]) { head.add(at(sph(.032, M(0x1a1a1a), 8), .1, .07, s * .12)); const ear = at(cyl(.02, .04, .12, fur, 6), -.08, .16, s * .08); ear.rotation.x = s * .4; head.add(ear); }
  head.add(at(box(.12, .02, .1, dk), .32, -.1, 0));
  const tail = at(cyl(.025, .02, .45, dk, 6), -.86, .55, 0); tail.rotation.z = .5; g.add(tail);
  return { g, head, neck };
}
/* 앉은 고양이 */
/* 블렌더 모델 (파일이 없으면 예전 도형) */
function catMesh(c, col = 0xd9a35f) { const m = c.MD && c.MD('catSit'); if (!m) return catMeshOld(c, col); const g = new c.THREE.Group(); g.add(m); return { g, head: c.byName(m, 'head'), tail: new c.THREE.Group() }; }
function catMeshOld(c, col = 0xd9a35f) {
  const { THREE, M, cyl, sph, at } = c; const g = new THREE.Group(); const f = M(col, { r: .9 }), dk = M(0x8a5a2b, { r: .9 });
  const b = sph(.16, f, 14); b.scale.set(.9, 1.15, 1.2); b.position.set(0, .17, 0); g.add(b);
  const head = new THREE.Group(); head.position.set(0, .4, .1); g.add(head); head.add(sph(.1, f, 14));
  for (const s of [-1, 1]) { const ear = at(cyl(0, .045, .09, f, 4), s * .055, .1, -.01); ear.rotation.z = -s * .25; head.add(ear); head.add(at(sph(.018, M(0x2e7d32, { r: .3, e: 0x1b5e20, ei: .4 }), 8), s * .035, .015, .085)); }
  head.add(at(sph(.012, M(0xd81b60), 6), 0, -.02, .098));
  const tail = new THREE.Mesh(new THREE.TorusGeometry(.17, .025, 6, 14, Math.PI * 1.1), dk); tail.rotation.set(Math.PI / 2, 0, .6); tail.position.set(.03, .03, -.05); g.add(tail);
  for (const s of [-1, 1]) g.add(at(cyl(.03, .035, .16, f, 6), s * .06, .08, .14));
  return { g, head, tail };
}
/* 투명 입체 모형 */
function solidModel(c, geo, tint = 0xbfeaff) {
  const { THREE, M } = c; const g = new THREE.Group();
  const m = new THREE.Mesh(geo, M(tint, { r: .1, t: true, op: .45 })); m.material.depthWrite = false; g.add(m);
  const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: 0x0d47a1 })); g.add(e);
  return g;
}
/* 입체도형 그림 (투명 모형이라 모든 모서리가 보임) */
function solidSVG(n, prism, glyph) {
  const cx = 60, rx = 38, ry = 13, yb = 112, yt = 34, P = [];
  for (let i = 0; i < n; i++) { const t = Math.PI / 2 + i * Math.PI * 2 / n + (n === 4 ? Math.PI / 4 : 0); P.push([cx + Math.cos(t) * rx, Math.sin(t) * ry]); }
  let s = `<svg viewBox="0 0 120 140" width="112" height="130"><rect width="120" height="140" rx="10" fill="#eaf6ff"/>`;
  const pt = (p, y) => `${p[0].toFixed(1)},${(y + p[1]).toFixed(1)}`;
  s += `<polygon points="${P.map(p => pt(p, yb)).join(' ')}" fill="rgba(120,190,240,.25)" stroke="#0d47a1" stroke-width="2"/>`;
  if (prism) { s += `<polygon points="${P.map(p => pt(p, yt + 14)).join(' ')}" fill="rgba(120,190,240,.25)" stroke="#0d47a1" stroke-width="2"/>`; P.forEach(p => s += `<line x1="${p[0].toFixed(1)}" y1="${(yb + p[1]).toFixed(1)}" x2="${p[0].toFixed(1)}" y2="${(yt + 14 + p[1]).toFixed(1)}" stroke="#0d47a1" stroke-width="2"/>`); }
  else P.forEach(p => s += `<line x1="${p[0].toFixed(1)}" y1="${(yb + p[1]).toFixed(1)}" x2="${cx}" y2="${yt - 16}" stroke="#0d47a1" stroke-width="2"/>`);
  return `<div style="display:inline-block;text-align:center;margin:3px">${s}</svg><br>${glyphSVG(glyph, 30)}</div>`;
}
/* 쌓기나무 (뒷줄→앞줄, 왼쪽→오른쪽) */
const HGT = [[2, 1, 0], [3, 1, 1], [1, 0, 1]];
function viewSVG(kind) {
  const s = 24, ox = 18, oy = 26; let cells = [], cap = '', sub = '';
  if (kind === 'top') { for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) if (HGT[r][k]) cells.push([k, r]); cap = '위에서 본 모양'; sub = '▼ 앞'; }
  else if (kind === 'front') { [0, 1, 2].forEach(k => { const m = Math.max(...HGT.map(row => row[k])); for (let j = 0; j < m; j++) cells.push([k, 2 - j]); }); cap = '앞에서 본 모양'; sub = '왼쪽 ↔ 오른쪽'; }
  else { [2, 1, 0].forEach((r, k) => { const m = Math.max(...HGT[r]); for (let j = 0; j < m; j++) cells.push([k, 2 - j]); }); cap = '오른쪽 옆에서 본 모양'; sub = '앞줄 ↔ 뒷줄'; }
  let o = `<svg viewBox="0 0 110 132" width="104" height="125"><rect width="110" height="132" rx="8" fill="#f3e4c0"/><text x="55" y="16" font-size="11" text-anchor="middle" fill="#5d4037">${cap}</text>`;
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) o += `<rect x="${ox + i * s}" y="${oy + j * s}" width="${s}" height="${s}" fill="none" stroke="#c9b48a" stroke-dasharray="2 2"/>`;
  for (const [i, j] of cells) o += `<rect x="${ox + i * s + 1}" y="${oy + j * s + 1}" width="${s - 2}" height="${s - 2}" fill="#d7a75c" stroke="#5d4037" stroke-width="2"/>`;
  if (kind !== 'top') o += `<line x1="${ox - 4}" y1="${oy + 3 * s}" x2="${ox + 3 * s + 4}" y2="${oy + 3 * s}" stroke="#5d4037" stroke-width="2"/>`;
  return o + `<text x="55" y="${oy + 3 * s + 18}" font-size="10" text-anchor="middle" fill="#8d6e63">${sub}</text></svg>`;
}
const VIEWS_HTML = (ks = ['top', 'front', 'side']) => `<div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:6px 0">${ks.map(k => viewSVG(k)).join('')}</div>`;

/* ---------- 방 1 : 사막 발굴 캠프 ---------- */
const PZ = -6.8;
const room0 = {
  id: 'camp', name: '사막 발굴 캠프', bounds: { type: 'rect', hw: 9.5, hd: 8 }, start: { x: 0, z: 6.3, yaw: 0 }, backStart: { x: .9, z: -5.0, yaw: Math.PI }, bg: 0x9fd0f2, exposure: 1.0,
  models: ['catSit', 'camelSit'],
  decoys: ['jeep', 'barrels', 'trench'],
  intro: '🏜️ <b>사막 발굴 캠프</b><br>햇볕이 쨍쨍한 한낮이에요. 바로 앞에 <b>네페르카 여왕의 피라미드</b>가 우뚝 서 있어요. 원래 입구는 모래에 막혔대요. 카림 아저씨와 이모의 물건들을 살펴 다른 길을 찾아요!',
  hints: [
    '카림 아저씨, 무전기, 이모 수첩을 먼저 살펴봐요. 장비 상자 자물쇠의 표시 세 개는 탁자 위 <b>투명 모형</b> 받침의 표시와 같아요. 이모 <b>지도 통</b>은 기후와 집을 짝짓는 문제예요.',
    '<b>n각뿔</b>: 모서리 = n × 2, 면 = n + 1, 꼭짓점 = n + 1 / <b>n각기둥</b>: 면 = n + 2, 모서리 = n × 3, 꼭짓점 = n × 2. 낙타 사라는 <b>대추야자</b>를 좋아해요. 돌판 옆 밀랍 마개는 <b>돋보기(볼록렌즈)</b>로 햇빛을 모아 녹여요(손전등도 꼭 챙겨요).',
    '장비 상자 <b>1275</b> (육각뿔 모서리 12 · 오각기둥 면 7 · 사각뿔 꼭짓점 5). 지도 통: 건조→흙벽돌집, 열대→높이 띄운 집, 온대→대청마루·온돌, 냉대→통나무집, 한대→얼음집. 야자나무 → 사라에게 대추야자 → 돋보기를 골라 돌판에 써요.',
  ],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, ctex, rnd, col, obj } = c;
    const W = new THREE.Group(); scene.add(W);
    // 하늘과 해
    const sky = new THREE.Mesh(new THREE.SphereGeometry(58, 32, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, map: ctex(1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2a78d6'); gr.addColorStop(.3, '#5fa8ea'); gr.addColorStop(.47, '#cfe6f5'); gr.addColorStop(.5, '#f2e2c0'); gr.addColorStop(1, '#e2c28a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(rnd(0, w), rnd(h * .3, h * .42), rnd(40, 90), rnd(5, 10), 0, 0, 7); g.fill(); } }) }));
    scene.add(sky);
    const sun = new THREE.Mesh(new THREE.CircleGeometry(3.2, 32), new THREE.MeshBasicMaterial({ color: 0xfffbe8 })); sun.position.set(20, 44, 24); sun.lookAt(0, 0, 0); scene.add(sun);
    const halo = new THREE.Mesh(new THREE.CircleGeometry(10, 32), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: ctex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 8, 64, 64, 64); gr.addColorStop(0, 'rgba(255,250,220,.9)'); gr.addColorStop(1, 'rgba(255,250,220,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); }) })); halo.position.copy(sun.position).multiplyScalar(.99); halo.lookAt(0, 0, 0); scene.add(halo);
    scene.add(new THREE.HemisphereLight(0xd6ecff, 0xd9b27a, 1.0)); scene.add(new THREE.AmbientLight(0xfff3df, .3));
    const sL = new THREE.DirectionalLight(0xfff1d6, 2.3); sL.position.set(18, 40, 22); scene.add(sL);
    // 모래 바닥 (돌판 자리에 구멍)
    const shp = new THREE.Shape(); shp.moveTo(-70, -70); shp.lineTo(70, -70); shp.lineTo(70, 70); shp.lineTo(-70, 70); shp.lineTo(-70, -70);
    const hl = new THREE.Path(); hl.moveTo(-1, -1); hl.lineTo(-1, 1); hl.lineTo(1, 1); hl.lineTo(1, -1); hl.lineTo(-1, -1); shp.holes.push(hl);
    const gr = new THREE.Mesh(new THREE.ShapeGeometry(shp), M(0xffffff, { r: 1, map: sandTex(c, [.22, .22]) })); gr.rotation.x = -Math.PI / 2; gr.position.set(0, 0, PZ); W.add(gr);
    const sandM = M(0xe2bf84, { r: 1 });
    [[-30, -14, 9], [32, -8, 8], [-40, 18, 12], [36, 26, 11], [8, 40, 14], [-14, 44, 10], [-52, -30, 16], [50, -34, 14]].forEach(([x, z, r]) => { const d = sph(r, sandM, 24); d.scale.y = .16; d.position.set(x, -.4, z); W.add(d); });
    // 피라미드 (여왕의 피라미드 + 멀리 큰 피라미드들)
    const pyT = blockTex(c, [222, 196, 146], 8, 4, [3, 1.2]);
    const py = new THREE.Mesh(pyramidGeo(THREE, 22, 14), M(0xffffff, { r: .95, map: pyT })); py.position.set(0, 0, -21); W.add(py);
    [[-30, -64, 46, 29, 0xe6cf9f], [24, -72, 38, 24, 0xe9d5a8], [52, -56, 16, 10, 0xe2c896]].forEach(([x, z, s, h, cc]) => { const p = new THREE.Mesh(pyramidGeo(THREE, s, h), M(cc, { r: 1 })); p.position.set(x, 0, z); p.rotation.y = .1; W.add(p); });
    // 원래 입구 (모래로 막힘)
    const blocked = new THREE.Group(); blocked.position.set(-4.6, 0, -7.7); W.add(blocked);
    const th = Math.atan2(14, 11); const door = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.7), M(0x2a1d12, { r: 1 })); door.position.set(0, .95, -2.3 - .95 / Math.tan(th) + .03); door.rotation.x = -(Math.PI / 2 - th); blocked.add(door);
    const lint = at(box(1.7, .3, .5, M(0xcdb489, { r: 1 })), 0, 1.95, -3.1); lint.rotation.x = -(Math.PI / 2 - th); blocked.add(lint);
    const heap = sph(1.4, sandM, 18); heap.scale.set(1.3, .55, 1.0); heap.position.set(0, 0, -1.9); blocked.add(heap);
    const shovel = new THREE.Group(); shovel.position.set(.7, .5, -1.2); shovel.rotation.z = -.35; blocked.add(shovel); shovel.add(at(cyl(.025, .025, 1.1, M(0x8d6e63), 6), 0, .3, 0)); shovel.add(at(box(.22, .28, .03, M(0x90a4ae, { r: .5, m: .3 })), 0, -.32, 0));
    col(-4.6, -9.3, 1.5);
    obj('blocked', blocked, [-4.0, -6.5], '막힌 원래 입구');
    // 모래 엘리베이터: 돌 테두리, 굴 벽, 돌판(밖), 밀랍 마개
    const rimM = M(0xcbb084, { r: .95, map: blockTex(c, [205, 180, 130], 2, 2) });
    for (const [x, z, w, d] of [[0, PZ - 1.2, 2.8, .4], [0, PZ + 1.2, 2.8, .4], [-1.2, PZ, .4, 2.0], [1.2, PZ, .4, 2.0]]) W.add(at(box(w, .14, d, rimM), x, .07, z));
    const shT = blockTex(c, [176, 150, 108], 6, 3, [1, 2]); const shM = M(0xffffff, { r: 1, map: shT, side: THREE.DoubleSide });
    for (const [x, z, ry] of [[0, PZ - 1.0, 0], [0, PZ + 1.0, 0], [-1.0, PZ, Math.PI / 2], [1.0, PZ, Math.PI / 2]]) { const p = plane(c, 2.0, 5.0, shM, x, -2.5, z, ry); W.add(p); }
    const slabT = ctex(256, 256, (g, w, h) => { g.fillStyle = '#cdb68c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8a6d45'; g.lineWidth = 8; g.strokeRect(10, 10, w - 20, h - 20); glyphDraw(g, 'sun', w / 2, h / 2, 150, '#7a5530'); });
    const slab = new THREE.Group(); slab.position.set(0, 0, PZ); scene.add(slab);
    slab.add(at(box(1.94, .3, 1.94, [M(0xc3a978, { r: .9 }), M(0xc3a978, { r: .9 }), M(0xffffff, { r: .9, map: slabT }), M(0xc3a978), M(0xc3a978), M(0xc3a978)]), 0, -.15, 0));
    const seal = new THREE.Group(); seal.position.set(1.62, 0, PZ); W.add(seal);
    seal.add(at(box(.5, .55, .5, rimM), 0, .275, 0));
    const sealT = ctex(128, 128, (g, w, h) => { g.fillStyle = '#cdb68c'; g.fillRect(0, 0, w, h); glyphDraw(g, 'sun', w / 2, h / 2, 90, '#7a5530'); });
    seal.add(at(box(.02, .4, .4, M(0xffffff, { r: .9, map: sealT })), .26, .3, 0));
    const wax = at(cyl(.15, .17, .07, M(0x9c3d1c, { r: .35, e: 0x3a0d00, ei: .3 }), 20), 0, .585, 0); seal.add(wax);
    seal.add(at(box(.36, .06, .12, rimM), -.36, .03, 0));
    const lensG = new THREE.Group(); lensG.position.set(0, 1.05, 0); lensG.visible = false; seal.add(lensG);
    const lr = new THREE.Mesh(new THREE.TorusGeometry(.13, .018, 8, 24), M(0x5d4037, { r: .5 })); lr.rotation.x = Math.PI / 2; lensG.add(lr);
    const lg = new THREE.Mesh(new THREE.SphereGeometry(.13, 20, 8), M(0xd8f4ff, { r: .05, t: true, op: .5 })); lg.scale.y = .16; lensG.add(lg);
    lensG.add(at(cyl(.015, .015, .28, M(0x5d4037), 6), .25, 0, 0)).rotation; lensG.children[2].rotation.z = Math.PI / 2;
    const beam = new THREE.Mesh(new THREE.ConeGeometry(.13, .44, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff3b0, transparent: true, opacity: .35, depthWrite: false, side: THREE.DoubleSide })); beam.rotation.x = Math.PI; beam.position.y = -.24; lensG.add(beam);
    const spot = new THREE.Mesh(new THREE.SphereGeometry(.03, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff })); spot.position.set(0, .63, 0); spot.visible = false; seal.add(spot);
    const smoke = []; for (let i = 0; i < 5; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(.05, 8, 6), new THREE.MeshBasicMaterial({ color: 0xeeeeee, transparent: true, opacity: 0, depthWrite: false })); seal.add(s); smoke.push(s); }
    obj('pit', seal, [1.75, -5.55], '모래 엘리베이터 돌판');
    // 모래 흘러내림 (돌판 둘레)
    const N = 260, sp = new Float32Array(N * 3); for (let i = 0; i < N; i++) { const side = i % 4, t = rnd(-.95, .95); sp[i * 3] = side < 2 ? t : (side === 2 ? -.99 : .99); sp[i * 3 + 2] = PZ + (side < 2 ? (side === 0 ? -.99 : .99) : t); sp[i * 3 + 1] = rnd(-4, 0); }
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
    const sand = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xe0b870, size: .06 })); sand.visible = false; scene.add(sand);
    // 내려간 뒤: 널빤지 덮개와 줄사다리
    const after = new THREE.Group(); after.visible = false; W.add(after);
    const plM = M(0x8d6e4a, { r: .9 }); for (const z of [-.7, -.25, .2]) after.add(at(box(2.3, .06, .4, plM), 0, .06, PZ + z));
    const fr = new THREE.Group(); fr.position.set(0, 0, PZ + .75); after.add(fr); for (const s of [-1, 1]) { const p = at(cyl(.05, .05, 1.6, plM, 6), s * .5, .75, 0); p.rotation.z = s * .15; fr.add(p); } fr.add(at(cyl(.05, .05, 1.2, plM, 6), 0, 1.5, 0)).children; fr.children[2].rotation.z = Math.PI / 2;
    for (const s of [-1, 1]) fr.add(at(cyl(.015, .015, 1.6, M(0xd7ccc8), 4), s * .2, .7, 0));
    // 카림 아저씨
    const kr = person(c, { robe: true, top: 0xf3f0e6, skin: 0xb98058, hair: 0x221a14, beard: 0x2a221c });
    kr.g.position.set(-1.9, 0, -5.7); kr.g.rotation.y = .75; W.add(kr.g);
    const tb = new THREE.Mesh(new THREE.TorusGeometry(.15, .07, 8, 18), M(0xffffff, { r: .9 })); tb.rotation.x = Math.PI / 2; tb.position.y = .1; kr.head.add(tb); kr.head.add(at(sph(.13, M(0xffffff, { r: .9 }), 12), 0, .15, -.01));
    kr.arms[0].rotation.x = -.5; kr.arms[0].rotation.z = .25; col(-1.9, -5.7, .35);
    obj('karim', kr.g, [-1.35, -4.55], '카림 아저씨');
    // 차양 천막과 탁자
    const strip = ctex(256, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#f3e7cf' : '#b8432c'; g.fillRect(i * w / 8, 0, w / 8, h); } g.fillStyle = '#1f4e79'; g.fillRect(0, 0, w, 18); g.fillRect(0, h - 18, w, 18); });
    const pM = M(0x6d4c33, { r: .8 });
    for (const [x, z, hh] of [[3.3, -1.7, 2.9], [8.0, -1.7, 2.9], [3.3, 2.3, 2.45], [8.0, 2.3, 2.45]]) { W.add(at(cyl(.05, .05, hh, pM, 8), x, hh / 2, z)); col(x, z, .12); }
    const cn = new THREE.Mesh(new THREE.PlaneGeometry(5.1, 4.3), M(0xffffff, { r: .9, map: strip, side: THREE.DoubleSide })); cn.rotation.set(-Math.PI / 2 + .105, 0, 0); cn.position.set(5.65, 2.7, .3); W.add(cn);
    const tbM = M(0x9b7a52, { r: .8 });
    const tab = new THREE.Group(); tab.position.set(5.4, 0, 0); W.add(tab); tab.add(at(box(2.4, .06, 1.0, tbM), 0, .8, 0)); for (const sx of [-1.1, 1.1]) for (const sz of [-.42, .42]) tab.add(at(box(.06, .8, .06, tbM), sx, .4, sz));
    col(4.8, 0, .65); col(6.0, 0, .65);
    // 투명 입체 모형 4개
    const mg = new THREE.Group(); mg.position.set(4.85, 0, 0); W.add(mg);
    const SOL = [['eye', new THREE.ConeGeometry(.12, .26, 6)], ['scarab', new THREE.CylinderGeometry(.1, .1, .2, 5)], ['ankh', new THREE.ConeGeometry(.13, .22, 4)], ['sun', new THREE.CylinderGeometry(.11, .11, .2, 3)]];
    SOL.forEach(([k, geo], i) => { const x = -.6 + i * .38; const st = at(box(.26, .05, .26, M(0x263238, { r: .6 })), x, .855, .12); mg.add(st); const sm1 = solidModel(c, geo); sm1.position.set(x, .88 + (geo.parameters.height / 2), .12); sm1.rotation.y = .3 + i * .2; mg.add(sm1);
      const tg = new THREE.Mesh(new THREE.PlaneGeometry(.17, .17), new THREE.MeshBasicMaterial({ map: ctex(128, 128, (g, w, h) => { g.fillStyle = '#f5e6c4'; g.fillRect(0, 0, w, h); glyphDraw(g, k, w / 2, h / 2, 100, '#3e2510'); }) })); tg.position.set(x, .9, .4); tg.rotation.x = -.6; mg.add(tg); });
    obj('models', mg, [4.85, 1.15], '투명 입체 모형');
    // 이모 수첩
    const nb = new THREE.Group(); nb.position.set(6.1, 0, 0); W.add(nb);
    const nbT = ctex(256, 128, (g, w, h) => { g.fillStyle = '#fbf3df'; g.fillRect(0, 0, w, h); g.strokeStyle = '#a1887f'; g.lineWidth = 2; for (let y = 20; y < h; y += 14) { g.beginPath(); g.moveTo(12, y); g.lineTo(w / 2 - 10, y); g.moveTo(w / 2 + 10, y); g.lineTo(w - 12, y); g.stroke(); } g.fillStyle = '#5d4037'; g.fillRect(w / 2 - 2, 0, 4, h); g.strokeStyle = '#c62828'; g.lineWidth = 3; g.beginPath(); g.moveTo(150, 40); g.lineTo(200, 40); g.lineTo(175, 90); g.closePath(); g.stroke(); });
    const nbm = new THREE.Mesh(new THREE.PlaneGeometry(.5, .25), M(0xffffff, { r: .9, map: nbT })); nbm.rotation.x = -Math.PI / 2; nbm.position.set(0, .835, .15); nbm.rotation.z = .15; nb.add(nbm);
    nb.add(at(box(.3, .02, .06, M(0x37474f)), .2, .84, -.15));
    obj('notebook', nb, [6.2, 1.15], '이모의 발굴 수첩');
    // 상자 위 무전기 · 구급상자
    const crM = M(0xffffff, { r: .9, map: plankTex(c) });
    W.add(at(box(1.3, .6, .7, crM), 7.85, .3, -1.0)); col(7.85, -1.0, .75);
    const rd = new THREE.Group(); rd.position.set(7.45, 0, -1.0); W.add(rd); rd.add(at(box(.34, .22, .16, M(0x37474f, { r: .5 })), 0, .71, 0)); rd.add(at(cyl(.008, .008, .5, M(0x9e9e9e), 5), .12, 1.05, 0));
    const rdS = new THREE.Mesh(new THREE.PlaneGeometry(.14, .07), new THREE.MeshBasicMaterial({ color: 0x7cfc9a })); rdS.position.set(-.05, .75, .081); rd.add(rdS); rd.add(at(cyl(.035, .035, .02, M(0x212121), 12), .09, .7, .08)).children; rd.children[3].rotation.x = Math.PI / 2;
    obj('radio', rd, [7.3, .05], '이모의 무전기');
    const fa = new THREE.Group(); fa.position.set(8.25, 0, -1.0); W.add(fa); fa.add(at(box(.36, .2, .26, M(0xf5f5f5, { r: .6 })), 0, .7, 0));
    const crs = ctex(64, 64, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#d32f2f'; g.fillRect(24, 10, 16, 44); g.fillRect(10, 24, 44, 16); }); fa.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.14, .14), new THREE.MeshBasicMaterial({ map: crs })), 0, .7, .131));
    obj('firstaid', fa, [8.45, .05], '구급상자');
    // 장비 상자
    const ch = new THREE.Group(); ch.position.set(4.0, 0, 1.75); W.add(ch);
    ch.add(at(box(.9, .5, .55, M(0x3e5a3c, { r: .55, m: .2 })), 0, .25, 0)); const lid = new THREE.Group(); lid.position.set(0, .5, -.275); ch.add(lid); lid.add(at(box(.92, .1, .57, M(0x46663f, { r: .5, m: .2 })), 0, .05, .285));
    ch.add(at(box(.16, .14, .03, M(0xc0a062, { r: .3, m: .5 })), 0, .4, .29)); for (const s of [-1, 1]) ch.add(at(box(.04, .5, .57, M(0x2b3a2a)), s * .3, .25, 0));
    const ins = new THREE.Group(); ins.visible = false; ch.add(ins); ins.add(at(cyl(.04, .04, .22, M(0xffc107, { r: .4 }), 10), -.2, .46, 0)).children; ins.children[0].rotation.z = Math.PI / 2; ins.add(at(cyl(.05, .05, .2, M(0xe3f2fd, { r: .1, t: true, op: .7 }), 10), .15, .5, 0));
    col(4.0, 1.75, .5);
    obj('chest', ch, [4.0, 2.8], '이모의 장비 상자');
    // 지도 통
    const mt = new THREE.Group(); mt.position.set(2.4, 0, .2); W.add(mt); mt.add(at(box(.6, .5, .5, crM), 0, .25, 0));
    const tube = at(cyl(.08, .08, .7, M(0x6d3b1f, { r: .6 }), 14), 0, .6, 0); tube.rotation.z = Math.PI / 2; tube.rotation.y = .3; mt.add(tube);
    for (const k of [-.25, .25]) { const bd = at(cyl(.085, .085, .04, M(0xc9a227, { r: .3, m: .5 }), 14), k * Math.cos(.3), .6, -k * Math.sin(.3)); bd.rotation.z = Math.PI / 2; bd.rotation.y = .3; mt.add(bd); }
    col(2.4, .2, .45);
    obj('maptube', mt, [2.4, 1.25], '이모의 지도 통');
    // 오아시스: 연못, 야자나무, 우물, 낙타
    const pond = new THREE.Mesh(new THREE.CircleGeometry(1.7, 32), M(0x2f8fb0, { r: .15, m: .1 })); pond.rotation.x = -Math.PI / 2; pond.position.set(-6.8, .03, 2.8); W.add(pond); col(-6.8, 2.8, 1.7);
    const pr = new THREE.Mesh(new THREE.RingGeometry(1.7, 2.1, 32), M(0x8bbf5a, { r: 1 })); pr.rotation.x = -Math.PI / 2; pr.position.set(-6.8, .02, 2.8); W.add(pr);
    for (let i = 0; i < 14; i++) { const t = i / 14 * 6.28; W.add(at(cyl(.01, .02, rnd(.4, .8), M(0x6b8e23), 4), -6.8 + Math.cos(t) * 1.8, .25, 2.8 + Math.sin(t) * 1.8)); }
    const palms = [];
    for (const [x, z, h, l] of [[-8.6, .6, 6.2, .25], [-8.4, 5.4, 5.4, -.2], [-6.1, 6.7, 6.6, .15], [-7.5, -2.2, 5.0, .3], [9.6, 7.6, 5.8, -.2]]) { const p = palm(c, h, l); p.position.set(x, 0, z); p.rotation.y = rnd(0, 6); W.add(p); palms.push(p); if (Math.abs(x) < 9.4 && Math.abs(z) < 7.9) col(x, z, .3); }
    const dp = palm(c, 3.0, .12, true); dp.position.set(-5.0, 0, -.2); dp.rotation.y = 2.2; W.add(dp); palms.push(dp); col(-5.0, -.2, .3);
    obj('palm', dp, [-3.9, .25], '대추야자나무');
    const wl = new THREE.Group(); wl.position.set(-4.4, 0, 2.7); W.add(wl);
    const wellM = M(0xbfa77d, { r: .95, map: blockTex(c, [196, 172, 126], 3, 6) }); const wc = cup(c, .62, .66, .8, wellM, 20); wc.position.y = .4; wl.add(wc);
    const wtop = at(cyl(.6, .6, .02, M(0x0b2b3a, { r: .2 }), 20), 0, .3, 0); wl.add(wtop);
    for (const s of [-1, 1]) wl.add(at(cyl(.05, .05, 1.6, pM, 6), s * .6, .8, 0)); const ax = at(cyl(.045, .045, 1.3, pM, 8), 0, 1.55, 0); ax.rotation.z = Math.PI / 2; wl.add(ax);
    wl.add(at(cyl(.005, .005, .5, M(0xd7ccc8), 4), 0, 1.28, 0)); wl.add(at(cup(c, .11, .09, .18, M(0x795548, { r: .8 }), 12), 0, .96, 0));
    col(-4.4, 2.7, .7);
    obj('well', wl, [-3.35, 3.05], '오아시스 우물');
    const cm = camel(c); cm.g.position.set(-3.0, 0, 5.3); cm.g.rotation.y = -.5; W.add(cm.g); col(-3.0, 5.3, .95);
    obj('camel', cm.g, [-1.95, 4.15], '낙타 사라');
    // 지프 (헛다리)
    const jp = new THREE.Group(); jp.position.set(4.4, 0, 5.6); jp.rotation.y = .12; W.add(jp); const jM = M(0x8a8a5c, { r: .6, m: .1 });
    jp.add(at(box(3.4, .7, 1.6, jM), 0, .75, 0)); jp.add(at(box(1.6, .55, 1.5, jM), -.5, 1.35, 0)); jp.add(at(box(.05, .45, 1.4, M(0x9ec8e0, { r: .1, t: true, op: .6 })), .32, 1.35, 0));
    for (const sx of [-1.1, 1.1]) for (const sz of [-.8, .8]) { const w = at(cyl(.38, .38, .3, M(0x212121, { r: .8 }), 16), sx, .32, sz); w.rotation.x = Math.PI / 2; jp.add(w); }
    const spare = at(cyl(.36, .36, .25, M(0x212121, { r: .8 }), 16), -1.85, .95, 0); spare.rotation.z = Math.PI / 2; jp.add(spare);
    col(3.6, 5.5, .9); col(5.2, 5.7, .9);
    obj('jeep', jp, [4.4, 3.95], '이모의 지프');
    // 물통 (헛다리)
    const br = new THREE.Group(); br.position.set(8.0, 0, 5.0); W.add(br); [[0, 0, 0x1565c0], [.55, .2, 0x2e7d32], [-.2, .6, 0x1565c0], [.4, .75, 0xbf360c]].forEach(([x, z, cc]) => br.add(at(cyl(.27, .27, .85, M(cc, { r: .5 }), 14), x, .425, z)));
    col(8.15, 5.35, .8);
    obj('barrels', br, [7.2, 4.0], '물통');
    // 발굴 구덩이 (헛다리)
    const tr = new THREE.Group(); tr.position.set(-1.4, 0, -1.6); W.add(tr);
    tr.add(at(box(2.0, .02, 1.3, M(0xa07a48, { r: 1 })), 0, .01, 0)); for (const [x, z, w, d] of [[0, -.68, 2.1, .08], [0, .68, 2.1, .08], [-1.02, 0, .08, 1.4], [1.02, 0, .08, 1.4]]) tr.add(at(box(w, .12, d, sandM), x, .06, z));
    for (const x of [-.5, 0, .5]) tr.add(at(box(.01, .01, 1.3, M(0xffffff)), x, .14, 0)); tr.add(at(box(2.0, .01, .01, M(0xffffff)), 0, .14, 0));
    for (const [x, z] of [[-1, -.65], [1, -.65], [-1, .65], [1, .65]]) tr.add(at(cyl(.02, .02, .3, M(0x8d6e63), 4), x, .15, z));
    tr.add(at(box(.2, .03, .06, M(0xbcaaa4)), .6, .04, .3)); col(-1.4, -1.6, .8);
    obj('trench', tr, [-1.4, -.35], '발굴 구덩이');
    return { W, slab, wax, lensG, spot, smoke, sand, after, palms, cam: cm, kr, lid, ins, sky };
  },
  objects: {
    karim(a) {
      if (!a.flag('k1')) { a.setFlag('k1'); return a.look('🧔🏽 카림 아저씨', '<div class="paper">“왔구나! 큰일 났어. 이모가 아침 일찍 혼자 피라미드에 들어갔는데, 원래 입구가 <b>모래에 와르르 무너져</b> 꽉 막혀 버렸어. 무전도 뚝 끊겼고…<br>이건 분명 <b>여왕의 저주</b>야! 옛날 도굴꾼들도 그 방에만 들어가면 <b>픽픽 쓰러졌대</b>.<br>…아, 그런데 이모가 어제 <b>수첩</b>에 다른 길이 있다고 적는 걸 봤어!”</div>', 'karim'); }
      if (a.flag('down')) return a.toast(!a.has('water') && !a.flag('basin') ? '카림: “줄사다리 단단히 묶어 놨어! 뭐가 필요하면 언제든 올라와. 우물물은 시원하단다.”' : '카림: “줄사다리 단단히 묶어 놨어! 이모를 꼭 찾아 줘!”', 2600);
      if (!a.flag('chest')) return a.toast('카림: “안은 깜깜할 거야. 이모 <b>장비 상자</b>에 손전등이 있을걸? 비밀번호는… 이모가 <b>탁자 위 모형</b>으로 정했다던데.”', 2800);
      if (!a.has('lens')) return a.toast('카림: “이모 돋보기? 낙타 <b>사라</b> 가방에 있어. 그런데 사라는 배고프면 아무도 못 건드려. <b>대추야자</b>라면 사족을 못 쓰지!”', 2800);
      return a.toast('카림: “돌판 옆 <b>밀랍 마개</b>를 녹이면 모래가 빠져서 돌판이 내려간대. 해가 쨍쨍한 지금이 기회야!”', 2800);
    },
    radio(a) { a.setFlag('radio'); a.look('📻 이모의 마지막 무전 (오늘 아침)', '<div class="paper" style="line-height:1.8">“치익… 여기는 대회랑… 끝에 낮은 통로… 들어가 볼게… <b>쿵!</b> …(지지직)… 내림돌이…<br>…여왕의 방이야… 이상해, <b>바닥에 둔 촛불이 먼저</b> 꺼졌어… <b>높은 곳 촛불</b>은 아직… 머리가… 어지러… 저주…? 아니, 이건 <b>공기</b>가… <b>별 구멍</b>을… 치이이익…”</div>', 'radio'); },
    notebook(a) { a.setFlag('note'); a.look('📒 이모의 발굴 수첩', '<div class="paper" style="line-height:1.7">· 새 통로 발견! 피라미드 앞 <b>모래 엘리베이터</b>: 돌판 아래 모래가 빠지면 돌판이 천천히 내려간다(옛 일꾼들의 기술!). 모래 마개는 <b>밀랍</b>으로 봉해져 있음 → 한낮에 <b>돋보기</b>로 햇빛을 한 점에 모으면 녹일 수 있을 듯.<br>· 돋보기는 사라 가방에. (사라 또 삐짐. 간식으로 달래기)<br>· 닫힌 방에 들어갈 땐 <b>공기 검사</b>! 석회수·성냥·손전등은 <b>장비 상자</b>에. 비번은 탁자 위 모형으로 바꿔 둠.<br>· 우리 조카 오면 <b>지도 통</b> 문제 내 줘야지 ㅎㅎ</div>', 'imonote'); },
    firstaid(a) { a.setFlag('aid'); a.look('🩹 구급상자', '<div class="paper">반창고와 소독약은 그대로 있는데 <b>붕대 칸이 텅</b> 비어 있어요. 이모가 아침에 붕대를 몽땅 챙겨 간 걸까요?</div>', 'aid'); },
    models(a) { a.setFlag('models'); a.look('🔷 투명 입체 모형', `<div class="paper">이모가 만든 투명 아크릴 모형이에요. 투명해서 뒤쪽 모서리까지 다 보여요. 받침마다 표시가 하나씩 붙어 있어요.<div style="text-align:center">${solidSVG(6, false, 'eye')}${solidSVG(5, true, 'scarab')}${solidSVG(4, false, 'ankh')}${solidSVG(3, true, 'sun')}</div></div>`, 'models'); },
    chest(a) {
      if (a.flag('chest')) return a.toast('장비 상자는 비었어요.', 1300);
      a.lock({ type: 'number', title: '🔒 이모의 장비 상자', intro: `<div class="paper">자물쇠 판에 이렇게 새겨져 있어요.<br><div style="text-align:center;font-size:17px;line-height:2">${glyphSVG('eye')} 의 <b>모서리</b> 수 · ${glyphSVG('scarab')} 의 <b>면</b> 수 · ${glyphSVG('ankh')} 의 <b>꼭짓점</b> 수</div><small>세 수를 차례로 이어 쓰면 비밀번호!</small></div>`, placeholder: '네 자리 수', max: 4, answer: '1275',
        wrong: v => { const s = String(v).trim(); return s === '1265' ? '풍뎅이 모형을 다시 봐요. 위와 아래가 똑같은 오각형이에요. 각뿔일까요, 각기둥일까요?' : s === '1274' ? '앙크 모형의 꼭짓점을 다시 세어 봐요. 뾰족한 꼭대기도 꼭짓점이에요!' : s === '1875' ? '눈 모형은 위가 한 점으로 뾰족하게 모여요. 각기둥이 아니에요.' : s === '675' ? '눈 모형의 모서리를 다시 세어 봐요. 밑면의 모서리와 꼭대기로 올라가는 모서리가 모두 있어요.' : null; },
        ok: '딸깍! 장비 상자가 열렸어요.', onSolve: () => { a.setFlag('chest'); a.done('chest'); a.give('torch', '손전등이에요. 골라 들면 어두운 곳을 비춰요.'); a.give('match', '성냥이에요.'); a.give('lime', '맑은 석회수가 든 병이에요.'); setTimeout(() => a.look('🧰 이모의 장비 상자', '<div class="paper">육각뿔의 모서리 <b>12</b>, 오각기둥의 면 <b>7</b>, 사각뿔의 꼭짓점 <b>5</b> → 1275!<br>상자 안에 <b>손전등</b>, <b>성냥</b>, <b>석회수 병</b>이 들어 있어요. 쪽지: <i>“닫힌 방에 들어가면 꼭 공기부터 검사! — 이모”</i></div>'), 1200); } });
    },
    maptube(a) {
      if (a.flag('tube')) return a.toast('지도 통은 비었어요.', 1300);
      a.lock({ type: 'match', title: '🗺️ 이모의 지도 통', intro: '<div class="paper">뚜껑에 이모 글씨가 있어요. <i>“우리 조카에게! 이모가 다녀온 발굴지 다섯 곳의 <b>기후</b>와 그곳 사람들의 <b>집</b>을 짝지어 봐. 다 맞히면 열려!”</i></div>',
        left: ['🏜️ 건조 기후 · <small>이집트 사막</small>', '🌴 열대 기후 · <small>인도네시아</small>', '🍂 온대 기후 · <small>우리나라</small>', '🌲 냉대 기후 · <small>러시아 시베리아</small>', '🧊 한대 기후 · <small>캐나다 북쪽 끝</small>'],
        right: ['눈과 얼음 덩어리로 쌓은 둥근 집', '바닥을 땅에서 높이 띄운 나무 집', '흙벽돌로 벽은 두껍게, 창은 작게 지은 집', '대청마루와 온돌이 함께 있는 집', '굵은 통나무를 쌓아 지은 집'],
        answer: [2, 1, 3, 4, 0], ok: '뽁! 지도 통 뚜껑이 열렸어요.', no: '뚜껑이 안 열려요. 그곳 날씨를 떠올려 봐요. 더우면? 비가 많으면? 아주 추우면?',
        onSolve: () => { a.setFlag('tube'); a.done('maptube'); a.give('topv', '오래된 파피루스 그림이에요.'); setTimeout(() => a.look('📜 지도 통 속 파피루스', `<div class="paper">사막은 비가 적고 낮엔 뜨거워 흙벽돌로 벽을 두껍게, 비가 많은 열대는 땅에서 띄운 집, 아주 추운 곳은 얼음집이나 통나무집이에요.<br>통 안에서 오래된 <b>파피루스</b>가 나왔어요. <i>“여왕의 길을 여는 돌 더미”</i>라는 글과 함께 그림이 있어요.${VIEWS_HTML(['top'])}이모 메모: <i>“일꾼 마을에서 발굴! 같은 돌 더미의 <b>앞</b>·<b>옆</b> 그림도 피라미드 안 어딘가에 있을 것.”</i></div>`, 'topv'), 1200); } });
    },
    palm(a) {
      if (a.has('dates') || a.flag('fed')) return a.toast('야자나무 그늘이 시원해요. 오아시스에는 물이 있어 대추야자를 길러 먹어요.', 2200);
      a.give('dates', '달콤한 대추야자를 한 송이 땄어요.'); a.toast('낮은 가지에 주렁주렁 달린 <b>대추야자</b>를 한 송이 땄어요! 비가 적은 사막에서도 오아시스 둘레에서는 대추야자를 길러요.', 3000);
    },
    camel(a, sel) {
      if (a.flag('fed')) return a.toast('사라가 되새김질을 하며 꾸벅꾸벅 졸아요.', 1600);
      if (sel === 'dates') { a.take('dates'); a.setFlag('fed'); a.done('camel'); a.give('lens', '이모의 돋보기(볼록렌즈)예요.'); return a.look('🐫 낙타 사라', '<div class="paper">사라가 대추야자를 냠냠 맛있게 먹더니 기분이 좋아져 고개를 끄덕여요. 가방 속에서 이모의 <b>돋보기</b>를 찾았어요! 가운데가 볼록한 <b>볼록렌즈</b>라서 햇빛을 한 점에 모을 수 있어요.</div>'); }
      if (sel) return a.toast('사라가 “푸르릉!” 고개를 홱 돌려요. 그건 먹는 게 아니잖아요!', 2000);
      a.toast('사라가 고개를 홱 돌리고 “푸르릉!” 콧김을 뿜어요. 가방에 손도 못 대게 해요. 배가 고파 심술이 났나 봐요.', 2600);
    },
    well(a) {
      if (!a.has('water') && !a.flag('basin')) { a.give('water', '시원한 우물물을 항아리에 담았어요.'); return a.toast('두레박으로 시원한 <b>우물물</b>을 길어 항아리에 담았어요. 오아시스는 사막에서 물이 솟아나는 곳이에요.', 2800); }
      a.toast('깊고 시원한 우물이에요.', 1400);
    },
    pit(a, sel) {
      if (a.flag('down')) { a.toast('줄사다리를 타고 피라미드 안으로 내려가요.', 1800); return a.goRoom(1); }
      if (a.flag('sink')) return;
      if (!a.has('lens')) return a.toast('피라미드 앞 네모난 돌판이에요. 옆 돌기둥 위에 모래 구멍을 막은 <b>밀랍 마개</b>가 단단히 굳어 있어요. 손으로는 꿈쩍도 안 해요. 녹일 방법이 없을까요?', 3000);
      if (sel !== 'lens') return a.toast('밀랍 마개… 돋보기를 <b>골라</b> 써 봐요.', 1800);
      if (!a.has('torch')) return a.toast('카림: “잠깐! 안은 깜깜할 거야. 이모 장비 상자에서 <b>손전등</b>부터 챙기렴!”', 2600);
      a.setFlag('sink'); a.done('pit'); a.take('lens');
      a.toast('돋보기로 햇빛을 한 점에 모으자 밀랍에서 연기가 모락모락… 스르르 녹아요! 볼록렌즈가 빛을 모아 온도가 높아졌어요.', 3200);
      setTimeout(() => a.toast('쏴아아— 돌판 밑으로 모래가 빠지며 돌판이 천천히 가라앉아요! 카림: “조심해! 줄사다리는 내가 내려 줄게!”', 3400), 2600);
      setTimeout(() => a.goRoom(1), 6800);
      setTimeout(() => a.setFlag('down'), 7400);
    },
    blocked(a) { a.toast('원래 입구는 무너진 모래로 꽉 막혔어요. 카림 아저씨가 삽으로 파 봤지만 파도 파도 모래가 흘러내려요.', 2600); },
    jeep(a) { a.toast('이모의 낡은 지프예요. 바퀴가 모래에 반쯤 빠졌어요. 안에는 빈 물병과 모자뿐이에요.', 2200); },
    barrels(a) { a.toast('물통과 기름통이 줄지어 있어요. 사막 캠프에서 물은 아주 소중해요.', 2000); },
    trench(a) { a.toast('실로 네모 칸을 나눈 발굴 구덩이. 붓과 모종삽이 놓여 있지만 이번 일과는 상관없어 보여요.', 2200); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0); if (!r || !r.W) return;
    r.palms.forEach((p, i) => { const t = p.userData.top; if (t) t.rotation.z = Math.sin(tt * .9 + i) * .03; });
    r.cam.head.rotation.z = Math.sin(tt * 2.6) * .05; r.cam.neck.rotation.z = a.flag('fed') ? -.15 : Math.sin(tt * .7) * .05;
    r.kr.head.rotation.y = Math.sin(tt * .5) * .3;
    if (a.flag('chest')) { r.lid.rotation.x = Math.max(-1.9, r.lid.rotation.x - dt * 2.5); r.ins.visible = true; }
    const down = a.flag('down');
    if (a.flag('sink') && !down) {
      r.se = (r.se || 0) + dt; const e = r.se;
      r.lensG.visible = e < 2.2; r.spot.visible = e > .3 && e < 2.1; r.spot.scale.setScalar(.6 + sm(e, .3, 1.5) * 1.6);
      const mu = sm(e, .7, 2.0); r.wax.scale.set(1 - mu * .95, Math.max(.05, 1 - mu), 1 - mu * .95); r.wax.visible = mu < .99;
      r.smoke.forEach((s, i) => { const u = ((e * .8 + i / 5) % 1); s.position.set(Math.sin(i * 3 + e) * .05, .65 + u * .5, 0); s.material.opacity = e > .5 && e < 2.6 ? .4 * (1 - u) : 0; s.scale.setScalar(1 + u * 2); });
      if (a.S) { if (!r.tp) { r.tp = 1; a.S.pitch = -.42; } a.S.x = 0; a.S.z = PZ; a.S.yaw = -Math.PI / 2 + sm(e, 2.4, 3.6) * Math.PI / 2; if (e > 2.4) a.S.pitch = -.42 + sm(e, 2.4, 3.6) * .52; }
      r.sand.visible = e > 2.2; if (r.sand.visible) { const p = r.sand.geometry.attributes.position; for (let i = 0; i < p.count; i++) { let y = p.getY(i) - dt * (2 + (i % 7) * .3); if (y < -4.2) y = 0; p.setY(i, y); } p.needsUpdate = true; }
      r.W.position.y = sm(e, 2.6, 6.6) * 4.4;
      if (e > 9 && !r.fb) { r.fb = 1; a.setFlag('down'); a.goRoom && a.goRoom(1); }
    } else if (down) { r.W.position.y = 0; r.slab.visible = false; r.sand.visible = false; r.wax.visible = false; r.lensG.visible = false; r.spot.visible = false; r.smoke.forEach(s => s.material.opacity = 0); r.after.visible = true; }
  },
};

/* ---------- 방 2 : 피라미드 대회랑 (높고 좁은 돌 복도, 캠프와 줄사다리로 오감) ---------- */
const GH = 1.7;
function bandageTex(c) { return c.ctex(64, 128, (g, w, h) => { g.fillStyle = '#efe8d8'; g.fillRect(0, 0, w, h); for (let y = -20; y < h + 20; y += 9) { g.strokeStyle = y % 2 ? 'rgba(150,130,100,.55)' : 'rgba(255,255,255,.8)'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y + 14); g.stroke(); } }); }
function storeSVG() {
  return `<svg viewBox="0 0 320 210" width="100%" style="max-width:360px"><rect width="320" height="210" rx="10" fill="#3b2a1a"/>
  <polygon points="60,80 200,80 260,40 120,40" fill="#e0bf7e" stroke="#fff3d6" stroke-width="2"/><polygon points="60,80 200,80 200,170 60,170" fill="#a9824e" stroke="#fff3d6" stroke-width="2"/><polygon points="200,80 260,40 260,130 200,170" fill="#8a6a3e" stroke="#fff3d6" stroke-width="2"/>
  <text x="130" y="192" font-size="16" fill="#fff8e1" text-anchor="middle">가로 3 m</text><text x="248" y="160" font-size="16" fill="#fff8e1" text-anchor="middle" transform="rotate(-34 248 160)">세로 2 m</text><text x="30" y="130" font-size="16" fill="#fff8e1" text-anchor="middle">높이</text><text x="30" y="150" font-size="16" fill="#fff8e1" text-anchor="middle">1.5 m</text>
  <text x="160" y="24" font-size="14" fill="#ffe082" text-anchor="middle">모래 창고 (직육면체) · 모래가 꼭대기까지 가득</text></svg>`;
}
function carvingSVG() {
  let s = '<svg viewBox="0 0 340 220" width="100%" style="max-width:380px"><rect width="340" height="220" rx="10" fill="#d8bc86"/><rect x="8" y="8" width="324" height="204" rx="6" fill="none" stroke="#6b3f1d" stroke-width="3"/>';
  s += '<rect x="20" y="36" width="300" height="10" fill="#6b3f1d"/>';
  [[60, 2], [170, 3], [280, 4]].forEach(([x, n], i) => {
    for (let k = 0; k < n; k++) s += `<line x1="${x - (n - 1) * 7 + k * 14}" y1="16" x2="${x - (n - 1) * 7 + k * 14}" y2="32" stroke="#a8321e" stroke-width="5" stroke-linecap="round"/>`;
    const sh = 60 + i * 18; s += `<rect x="${x - 26}" y="${150 - sh / 2}" width="52" height="${sh}" fill="#9e4b3a" stroke="#4e2a1a" stroke-width="3"/>`;
    s += `<line x1="${x}" y1="${150 - sh / 2}" x2="${x}" y2="46" stroke="#4e2a1a" stroke-width="2"/><circle cx="${x + 14}" cy="41" r="7" fill="#8d6e4a"/><line x1="${x + 21}" y1="41" x2="${x + 21}" y2="${118}" stroke="#4e2a1a" stroke-width="2"/>`;
    s += `<path d="M${x + 8} 118 h26 l-4 22 h-18 z" fill="#c49a5a" stroke="#4e2a1a" stroke-width="2"/><text x="${x + 21}" y="135" font-size="11" text-anchor="middle" fill="#4e2a1a">자루</text>`;
  });
  s += '<text x="170" y="204" font-size="12" text-anchor="middle" fill="#4e2a1a">무거운 내림돌일수록 막대 눈금이 많아요</text>';
  return s + '</svg>';
}
const room1 = {
  id: 'gallery', name: '피라미드 대회랑', bounds: { type: 'rect', hw: 1.65, hd: 7.6 }, start: { x: -.3, z: 6.6, yaw: 0 }, bg: 0x140d07, exposure: 1.3,
  models: ['catSit', 'camelSit'],
  decoys: ['anubis', 'jars'],
  intro: '🔺 <b>피라미드 대회랑</b><br>천장이 까마득히 높고 폭은 좁은 돌 복도예요. 벽이 계단처럼 한 칸씩 안으로 좁아져요. 저 끝 큰 계단 위 낮은 통로는 <b>내림돌</b>로 막혀 있어요. 뒤쪽 줄사다리로 언제든 캠프에 올라갈 수 있어요.',
  hints: [
    '미우와 발자국, 내림돌 아래 틈을 살펴봐요. <b>모래 창고</b>의 크기와 <b>높은 벽 그림</b>(손전등을 골라 비추기)을 보면 바구니마다 넣을 자루 수를 알 수 있어요. <b>돌 대야</b>는 무언가를 부어야 바닥이 보여요. 줄사다리로 캠프에 다시 올라갈 수 있어요.',
    '모래 부피 = 가로 × 세로 × 높이, 자루 수 = 부피 ÷ 0.25. 벽 그림의 눈금 수(2 : 3 : 4)대로 자루를 <b>비례배분</b>해요. 대야에는 캠프 <b>우물물</b>을 부어요. 내림돌 너머는 돌아오기 어려우니, 이모 지도 통 속 그림도 챙겨 가요.',
    '3 × 2 × 1.5 = 9 ㎥ → 9 ÷ 0.25 = 36자루 → 36 × 2/9 = 8, 36 × 3/9 = 12, 36 × 4/9 = 16. 바구니: <b>8 · 12 · 16</b>.',
  ],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, ctex, rnd, col, obj } = c;
    const W = new THREE.Group(); scene.add(W);
    scene.add(new THREE.HemisphereLight(0x9a7a55, 0x2a1d10, .6)); scene.add(new THREE.AmbientLight(0x4a3a2a, .45));
    const stT = blockTex(c, [214, 190, 142], 6, 3, [4, 1]); const stM = M(0xffffff, { r: .95, map: stT });
    const stT2 = blockTex(c, [214, 190, 142], 6, 3, [1, 1]); const stM2 = M(0xffffff, { r: .95, map: stT2 });
    // 바닥 · 남쪽 벽
    const flT = blockTex(c, [190, 168, 124], 8, 4, [2, 10]); W.add(at(box(3.4, .1, 16.5, M(0xffffff, { r: .95, map: flT })), 0, -.05, -.35));
    W.add(at(box(3.4, 8.4, .3, stM2), 0, 4.2, 8.05));
    // 긴 돌 의자(경사로) · 아래 벽 · 상형 문자 띠
    const fz = friezeTex(c, '#d9bd86', '#6b3f1d', [5, 1]); const fzM = M(0xffffff, { r: .9, map: fz });
    const fz2 = friezeTex(c, '#d9bd86', '#6b3f1d', [2, 1]); const fzM2 = M(0xffffff, { r: .9, map: fz2 });
    for (const s of [-1, 1]) {
      const segs = s < 0 ? [[-7.4, -1.7], [1.7, 7.9]] : [[-7.4, 7.9]];
      for (const [z0, z1] of segs) { const L = z1 - z0, zc = (z0 + z1) / 2; W.add(at(box(.5, .55, L, stM), s * 1.45, .275, zc)); for (let z = z0 + .5; z < z1 - .3; z += 1.0) W.add(at(box(.18, .02, .3, M(0x5a4430, { r: 1 })), s * 1.45, .56, z)); }
      const wsegs = s < 0 ? [[-8.4, -1.7], [1.7, 7.9]] : [[-8.4, 7.9]];
      for (const [z0, z1] of wsegs) { const L = z1 - z0, zc = (z0 + z1) / 2; W.add(at(box(.3, 2.4, L, stM), s * (GH + .15), 1.2, zc)); const fp = new THREE.Mesh(new THREE.PlaneGeometry(L, .7), L > 10 ? fzM : fzM2); fp.position.set(s * (GH - .005), 1.45, zc); fp.rotation.y = -s * Math.PI / 2; W.add(fp); }
      // 내쌓기 벽 (위로 갈수록 안쪽으로)
      for (let k = 1; k <= 6; k++) { const xin = GH - .12 * k; W.add(at(box(.4, 1.0, 16.3, stM), s * (xin + .2), 2.4 + (k - .5) * 1.0, -.25)); }
    }
    W.add(at(box(2.2, .2, 14.4, stM), 0, 8.5, -1.2));
    // 남쪽 끝: 돌판이 내려온 굴 (위에서 햇빛)
    for (const s of [-1, 1]) W.add(at(box(.2, 6, 1.9, stM2), s * 1.08, 11.4, 7.0)); W.add(at(box(2.2, 6, .2, stM2), 0, 11.4, 6.0)); W.add(at(box(2.2, 6, .2, stM2), 0, 11.4, 8.0));
    const skyq = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ color: 0xcfeaff })); skyq.rotation.x = Math.PI / 2; skyq.position.set(0, 14.3, 7.0); W.add(skyq);
    const sunL = new THREE.SpotLight(0xfff1d0, 60, 20, .32, .6, 1.2); sunL.position.set(0, 14, 7.0); sunL.target.position.set(0, 0, 7.0); W.add(sunL); W.add(sunL.target);
    const shaft = new THREE.Mesh(new THREE.BoxGeometry(1.7, 14, 1.7), new THREE.MeshBasicMaterial({ color: 0xfff1c0, transparent: true, opacity: .07, depthWrite: false })); shaft.position.set(0, 7, 7.0); W.add(shaft);
    const slabT = ctex(256, 256, (g, w, h) => { g.fillStyle = '#cdb68c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8a6d45'; g.lineWidth = 8; g.strokeRect(10, 10, w - 20, h - 20); glyphDraw(g, 'sun', w / 2, h / 2, 150, '#7a5530'); });
    W.add(at(box(1.94, .06, 1.94, [M(0xc3a978), M(0xc3a978), M(0xffffff, { r: .9, map: slabT }), M(0xc3a978), M(0xc3a978), M(0xc3a978)]), 0, .03, 7.0));
    // 줄사다리
    const lad = new THREE.Group(); lad.position.set(.62, 0, 7.6); W.add(lad); const rpM = M(0xcdb38a, { r: 1 });
    for (const s of [-1, 1]) lad.add(at(cyl(.02, .02, 14, rpM, 5), s * .22, 7, .17)); for (let y = .3; y < 13.8; y += .35) { const rg = at(cyl(.025, .025, .46, M(0x8d6e4a), 5), 0, y, .17); rg.rotation.z = Math.PI / 2; lad.add(rg); }
    obj('ladder', lad, [.72, 6.95], '줄사다리 (캠프로)');
    // 북쪽 끝: 큰 계단, 낮은 통로, 내림돌 3장, 앞방
    W.add(at(box(3.4, .9, 1.0, stM2), 0, .45, -7.9));
    W.add(at(box(1.15, 7.5, .3, stM2), -1.125, 4.65, -8.55)); W.add(at(box(1.15, 7.5, .3, stM2), 1.125, 4.65, -8.55)); W.add(at(box(1.1, 6.4, .3, stM2), 0, 5.2, -8.55));
    const grT = graniteTex(c, [1, 1], [140, 72, 62]); const grM = M(0xffffff, { r: .7, map: grT });
    W.add(at(box(1.1, .1, 4.4, stM2), 0, .85, -10.6));
    for (const s of [-1, 1]) W.add(at(box(.2, 1.3, 4.4, stM2), s * .65, 1.55, -10.6)); W.add(at(box(1.5, .2, 4.4, stM2), 0, 2.1, -10.6));
    W.add(at(box(2.4, .1, 1.8, stM2), 0, .85, -13.4)); W.add(at(box(2.4, 1.8, .2, stM2), 0, 1.8, -14.3)); for (const s of [-1, 1]) W.add(at(box(.2, 1.8, 1.8, stM2), s * 1.2, 1.8, -13.4)); W.add(at(box(2.4, .2, 1.8, stM2), 0, 2.7, -13.4));
    const slabs = [-9.1, -9.7, -10.3].map(z => { const sl = at(box(1.1, 1.5, .24, grM), 0, 1.9, z); W.add(sl); return sl; });
    const lant = new THREE.Group(); lant.position.set(.3, .9, -13.2); W.add(lant); lant.add(at(cyl(.08, .1, .25, M(0x5d4037), 8), 0, .13, 0)); lant.add(at(sph(.07, M(0xffcc80, { e: 0xffa040, ei: 2 }), 10), 0, .3, 0));
    const aL = new THREE.PointLight(0xffb060, 4, 6, 1.2); aL.position.set(.3, 1.3, -12.6); W.add(aL);
    // 붕대 감은 발 (틈으로 슬쩍)
    const bT = bandageTex(c); const bM = M(0xffffff, { r: .9, map: bT });
    const feet = new THREE.Group(); feet.position.set(-.8, .9, -9.35); feet.visible = false; W.add(feet);
    const legs = [-1, 1].map(k => { const lg = new THREE.Group(); lg.position.set(0, .55, k * .05); feet.add(lg); lg.add(at(cyl(.07, .06, .55, bM, 10), 0, -.27, 0)); lg.add(at(box(.1, .07, .2, bM), .05, -.53, 0)).rotation; lg.children[1].rotation.y = Math.PI / 2; return lg; });
    const gapG = new THREE.Group(); gapG.position.set(.5, 0, -7.55); W.add(gapG);
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(1.0, .22), new THREE.MeshBasicMaterial({ color: 0xffb060, transparent: true, opacity: .55 })); glow.position.set(-.5, 1.03, -1.95); gapG.add(glow);
    gapG.add(at(box(.3, .05, .3, stM2), -.5, .93, -.25));
    obj('gap', gapG, [.55, -6.85], '내림돌 아래 틈');
    // 도르래 틀과 바구니 3개
    const cw = new THREE.Group(); cw.position.set(0, 0, -6.9); W.add(cw); const wdM = M(0x7a5a3a, { r: .85 });
    const beamC = at(box(3.2, .22, .22, wdM), 0, 3.4, 0); cw.add(beamC);
    const baskets = [], ropes = [], sacks = [];
    [-.8, 0, .8].forEach((x, i) => {
      const lg = at(cyl(.1, .1, .3, wdM, 10), x, 3.62, 0); lg.rotation.x = Math.PI / 2; cw.add(lg);
      const rp1 = at(cyl(.015, .015, 1, rpM, 4), x + .1, 2.8, .12); cw.add(rp1); ropes.push(rp1);
      const bk = new THREE.Group(); bk.position.set(x, 1.85, .12); cw.add(bk); const bc = cup(c, .2, .15, .3, M(0xb8935a, { r: 1 }), 12); bk.add(bc);
      const sk = new THREE.Group(); sk.visible = false; bk.add(sk); for (let k = 0; k < 3 + i; k++) sk.add(at(sph(.08, M(0xc9a66b, { r: 1 }), 8), rnd(-.08, .08), -.05 + k * .05, rnd(-.08, .08)));
      baskets.push(bk); sacks.push(sk);
      const r2 = at(cyl(.012, .012, 2.6, rpM, 4), x, 2.6, -.85); r2.rotation.x = .55; cw.add(r2);
    });
    obj('counter', cw, [0, -5.85], '내림돌 바구니');
    // 모래 창고 (서쪽 벽감)
    const sr = new THREE.Group(); sr.position.set(-1.6, 0, 0); W.add(sr);
    sr.add(at(box(2.4, .1, 3.4, M(0xffffff, { r: .95, map: flT })), -1.1, -.05, 0)); sr.add(at(box(.3, 2.4, 3.6, stM2), -2.45, 1.2, 0)); for (const s of [-1, 1]) sr.add(at(box(2.4, 2.4, .3, stM2), -1.1, 1.2, s * 1.85)); sr.add(at(box(2.4, .3, 3.6, stM2), -1.1, 2.55, 0));
    const binM = M(0xb39060, { r: .95 }); sr.add(at(box(2.0, 1.5, .1, binM), -1.2, .75, 1.5)); sr.add(at(box(2.0, 1.5, .1, binM), -1.2, .75, -1.5)); sr.add(at(box(.1, 1.5, 3.1, binM), -.25, .75, 0)); sr.add(at(box(1.9, .02, 2.9, M(0xe0bf7e, { r: 1 })), -1.2, 1.42, 0));
    const chalk = ctex(512, 256, (g, w, h) => { g.fillStyle = '#b39060'; g.fillRect(0, 0, w, h); g.strokeStyle = '#fbfbf5'; g.fillStyle = '#fbfbf5'; g.lineWidth = 5; g.beginPath(); g.moveTo(30, 215); g.lineTo(480, 215); g.stroke(); TXT(g, '가로 3 m', w / 2, 180, 52, '#fbfbf5'); TXT(g, '높이 1.5 m', w / 2, 80, 52, '#fbfbf5'); TXT(g, '세로 2 m (안쪽으로)', w / 2, 30, 34, '#fbfbf5'); });
    const ch1 = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 1.4), new THREE.MeshBasicMaterial({ map: chalk })); ch1.position.set(-.19, .75, 0); ch1.rotation.y = Math.PI / 2; sr.add(ch1);
    for (let i = 0; i < 4; i++) { const sk = at(sph(.2, M(0xc9a66b, { r: 1 }), 10), .1 + i * .02, .12, -1.2 + i * .3); sk.scale.set(1, .45, .7); sr.add(sk); }
    const tag = label(c, .34, .16, '자루 하나 = 0.25 ㎥', '#f3e2bd', '#4e342e', 40); tag.position.set(.3, .3, -.75); tag.rotation.set(-1.2, Math.PI / 2, 0); sr.add(tag);
    obj('storeroom', sr, [-.45, .1], '모래 창고');
    // 높은 벽 그림 (손전등으로)
    const cv = new THREE.Group(); cv.position.set(-1.57, 0, -3.5); W.add(cv);
    const cT = ctex(512, 340, (g, w, h) => { g.fillStyle = '#c9ab74'; g.fillRect(0, 0, w, h); g.strokeStyle = '#6b3f1d'; g.lineWidth = 6; g.strokeRect(8, 8, w - 16, h - 16); g.fillStyle = '#6b3f1d'; g.fillRect(30, 60, w - 60, 12);
      [[90, 2], [256, 3], [420, 4]].forEach(([x, n], i) => { g.strokeStyle = '#a8321e'; g.lineWidth = 9; g.lineCap = 'round'; for (let k = 0; k < n; k++) { const xx = x - (n - 1) * 11 + k * 22; g.beginPath(); g.moveTo(xx, 20); g.lineTo(xx, 50); g.stroke(); } const sh = 90 + i * 30; g.fillStyle = '#9e4b3a'; g.fillRect(x - 40, 250 - sh / 2, 80, sh); g.strokeStyle = '#4e2a1a'; g.lineWidth = 4; g.strokeRect(x - 40, 250 - sh / 2, 80, sh); g.beginPath(); g.moveTo(x, 250 - sh / 2); g.lineTo(x, 72); g.stroke(); g.fillStyle = '#c49a5a'; g.fillRect(x + 25, 170, 36, 34); g.beginPath(); g.moveTo(x + 43, 72); g.lineTo(x + 43, 170); g.stroke(); }); });
    const cp = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.26), M(0xffffff, { r: .9, map: cT })); cp.position.set(0, 2.95, 0); cp.rotation.y = Math.PI / 2; cv.add(cp);
    obj('carving', cv, [-.3, -3.2], '높은 벽 그림');
    // 돌 대야 (빛의 굴절)
    const bs = new THREE.Group(); bs.position.set(1.45, 0, 1.8); W.add(bs);
    bs.add(at(cyl(.32, .25, .5, M(0xb8a27a, { r: .95 }), 24), 0, .8, 0)); const rim = new THREE.Mesh(new THREE.TorusGeometry(.3, .03, 8, 28), M(0xa89068, { r: .95 })); rim.rotation.x = Math.PI / 2; rim.position.y = 1.05; bs.add(rim);
    const hole = new THREE.Mesh(new THREE.CircleGeometry(.28, 24), new THREE.MeshBasicMaterial({ color: 0x140c06 })); hole.rotation.x = -Math.PI / 2; hole.position.y = 1.052; bs.add(hole);
    const water = new THREE.Mesh(new THREE.CircleGeometry(.28, 24), new THREE.MeshBasicMaterial({ map: ctex(128, 128, (g, w, h) => { g.fillStyle = '#3f8fb0'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(64, 64, 10 + i * 10, 0, 7); g.fill(); } g.fillStyle = '#d7a75c'; g.strokeStyle = '#3e2a14'; g.lineWidth = 4; for (const [x, y] of [[34, 26], [34, 50], [34, 74], [58, 74], [82, 74]]) { g.fillRect(x, y, 22, 22); g.strokeRect(x, y, 22, 22); } }) })); water.rotation.x = -Math.PI / 2; water.position.y = 1.055; water.visible = false; bs.add(water);
    const note = label(c, .3, .12, '물을 부으면 보인다!', '#8f7a55', '#ffffff', 34); note.position.set(-.33, .78, 0); note.rotation.y = -Math.PI / 2; bs.add(note);
    obj('basin', bs, [.45, 1.95], '돌 대야');
    // 발자국과 빨간 실
    const pr = new THREE.Group(); pr.position.set(.25, 0, 3.3); W.add(pr);
    const fpT = ctex(64, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(90,60,30,.7)'; g.beginPath(); g.ellipse(32, 44, 18, 30, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(32, 100, 14, 18, 0, 0, 7); g.fill(); });
    const drT = ctex(64, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(90,60,30,.55)'; g.fillRect(16, 0, 32, h); });
    for (let i = 0; i < 6; i++) { const z = 3.2 - i * 1.3; const f = new THREE.Mesh(new THREE.PlaneGeometry(.16, .3), new THREE.MeshBasicMaterial({ map: fpT, transparent: true, depthWrite: false })); f.rotation.x = -Math.PI / 2; f.position.set(-.12, .006, z); pr.add(f); const d = new THREE.Mesh(new THREE.PlaneGeometry(.14, .6), new THREE.MeshBasicMaterial({ map: drT, transparent: true, depthWrite: false })); d.rotation.x = -Math.PI / 2; d.position.set(.14, .006, z - .55); pr.add(d); }
    const th = at(cyl(.006, .006, .5, M(0xd32f2f, { e: 0x7f0000, ei: .4 }), 4), .95, .75, -.3); th.rotation.z = .9; pr.add(th);
    obj('prints', pr, [.1, 4.25], '먼지 위 발자국');
    // 미우 (고양이)
    const ct = catMesh(c); ct.g.position.set(-1.45, .55, 4.9); ct.g.rotation.y = 1.2; W.add(ct.g);
    obj('cat', ct.g, [-.5, 4.85], '고양이 미우');
    // 아누비스 상 (헛다리)
    const an = new THREE.Group(); an.position.set(1.45, .55, -1.4); W.add(an); const blk = M(0x1d1d22, { r: .45 }), gld = M(0xd4a73a, { r: .35, m: .4 });
    an.add(at(box(.44, .36, .9, blk), 0, .18, 0)); for (const y of [.04, .33]) an.add(at(box(.46, .04, .92, gld), 0, y, 0)); for (const z of [-.3, 0, .3]) an.add(at(box(.46, .14, .03, gld), 0, .18, z));
    const bd = sph(.15, blk, 16); bd.scale.set(.85, .75, 2.0); bd.position.set(0, .5, -.06); an.add(bd);
    for (const s of [-1, 1]) an.add(at(box(.06, .06, .3, blk), s * .07, .4, .3));
    const hd = new THREE.Group(); hd.position.set(0, .7, .22); an.add(hd); const hs = sph(.085, blk, 14); hs.scale.set(1, .95, 1.1); hd.add(hs); const sn = at(cyl(.022, .05, .2, blk, 8), 0, -.03, .14); sn.rotation.x = Math.PI / 2; hd.add(sn);
    for (const s of [-1, 1]) { const ear = at(cyl(.005, .04, .16, blk, 4), s * .045, .12, -.02); hd.add(ear); hd.add(at(sph(.013, gld, 6), s * .04, .02, .07)); }
    an.add(at(box(.18, .03, .03, gld), 0, .62, .17)); const tl = at(cyl(.02, .015, .3, blk, 6), 0, .4, -.42); tl.rotation.x = 1.3; an.add(tl);
    obj('anubis', an, [.5, -1.3], '자칼 머리 조각상');
    // 항아리 (헛다리)
    const jr = new THREE.Group(); jr.position.set(1.45, .55, -4.6); W.add(jr); [[0, 0, .2], [0, .32, .16], [0, -.3, .17]].forEach(([x, z, r]) => { const j = sph(r, M(0xa0603a, { r: .9 }), 14); j.scale.y = 1.4; j.position.set(x, r * 1.3, z); jr.add(j); jr.add(at(cyl(r * .45, r * .55, .08, M(0x8a4f2e), 10), x, r * 2.6, z)); });
    obj('jars', jr, [.55, -4.6], '흙 항아리');
    // 이모의 등잔
    const lamps = [];
    for (const [x, z] of [[1.45, 4.4], [-1.45, -2.0], [1.45, -5.9], [-1.45, 2.4]]) { const l = new THREE.Group(); l.position.set(x, .55, z); W.add(l); l.add(at(cyl(.07, .09, .18, M(0x37474f, { r: .5 }), 8), 0, .09, 0)); l.add(at(sph(.06, M(0xffe0a0, { e: 0xffb040, ei: 2 }), 8), 0, .23, 0)); const L = new THREE.PointLight(0xffb868, 7, 10, 1.25); L.position.set(x * .8, 1.1, z); W.add(L); lamps.push(L); }
    return { W, feet, legs, glow, baskets, ropes, sacks, slabs, water, cat: ct, lamps, aL };
  },
  objects: {
    ladder(a) { a.toast('줄사다리를 타고 캠프로 올라가요.', 1600); a.goRoom(0); },
    cat(a) {
      if (!a.flag('miu')) { a.setFlag('miu'); return a.look('🐱 고양이 미우', '<div class="paper">“야옹!” 이모네 고양이 <b>미우</b>예요. 아침에 이모를 따라 들어왔나 봐요. 미우가 저 끝 <b>내림돌</b> 쪽을 보며 꼬리를 살랑살랑 흔들어요. 무서워하기는커녕 반가운 표정이에요.</div>', 'miu'); }
      if (!a.flag('storeroom')) return a.toast('미우가 <b>모래 창고</b> 앞에서 앞발로 모래를 톡톡 쳐요.', 2000);
      if (!a.flag('carving')) return a.toast('미우가 <b>높은 벽</b>을 올려다봐요. 깜깜해서 손전등으로 비춰 봐야 할 것 같아요.', 2200);
      if (!a.flag('basin')) return a.toast('미우가 물 없는 <b>돌 대야</b> 가장자리를 핥아요. 대야에 무언가를 부어 볼까요?', 2200);
      if (!a.flag('tube')) return a.toast('미우가 줄사다리를 보며 “야옹” 해요. 캠프에 아직 챙길 게 남았나 봐요. (이모의 지도 통!)', 2400);
      a.toast('미우가 바구니 앞에 얌전히 앉아 기다려요.', 1600);
    },
    prints(a) { a.setFlag('prints'); a.look('🐾 먼지 위 발자국', '<div class="paper">한쪽 발자국은 또렷한데, 다른 쪽은 <b>질질 끌린 자국</b>이에요. 다리를 다친 걸까요? 발자국은 저 끝 내림돌 쪽으로 이어져요.<br>돌 의자 모서리에는 <b>빨간 실</b>이 걸려 있어요. 이모가 늘 두르는 빨간 목도리 색이에요.</div>', 'prints'); },
    gap(a) {
      a.setFlag('gapseen');
      a.look('🕯️ 내림돌 아래 틈', `<div class="paper">무거운 화강암 <b>내림돌</b>이 낮은 통로를 막고 있어요. 아래쪽 한 뼘 틈으로 따뜻한 불빛이 새어 나와요.${a.flag('glimpse') ? '<br>아까 그 틈으로 <b>붕대를 칭칭 감은 발</b>이 한쪽 발을 질질 끌며 지나갔어요! “으으… 아야야…” 설마 <b>미라</b>?! 그런데 미우는 하나도 안 무서워하고 가르랑거려요.' : ''}<br>내림돌마다 밧줄이 위로 이어져 앞쪽 <b>바구니</b>에 매달려 있어요.</div>`, 'gap');
    },
    storeroom(a) { a.setFlag('storeroom'); a.look('🏺 모래 창고', `<div class="paper">벽감 안에 직육면체 모양의 모래 창고가 있어요. 이모가 분필로 크기를 적어 두었어요.${storeSVG()}빈 자루 꼬리표: <b>“자루 하나에 모래 0.25 ㎥”</b></div>`, 'store'); },
    carving(a, sel) {
      if (sel !== 'torch' && !a.flag('carving')) return a.toast('높은 벽에 무언가 새겨져 있는데 너무 어두워서 안 보여요. <b>손전등</b>을 골라 비춰 봐요.', 2400);
      a.setFlag('carving'); a.look('🔦 높은 벽 그림', `<div class="paper">손전등으로 비추니 그림이 또렷해요.${carvingSVG()}옆에 이모가 연필로 번역해 두었어요: <i>“모래 창고의 모래를 <b>모두</b> 자루에 담아, 내림돌 <b>무게의 비</b>대로 나누어 바구니에 넣으면 세 내림돌이 함께 올라간다.”</i></div>`, 'carving');
    },
    basin(a, sel) {
      if (a.flag('basin')) return a.look('💧 돌 대야', `<div class="paper">물속 바닥 그림이 또렷이 보여요. 베낀 그림은 소지품에 있어요.${VIEWS_HTML(['front'])}</div>`);
      if (sel !== 'water') return a.toast('대야가 깊어서 바닥이 대야 벽에 가려 안 보여요. 그런데 옆에 이모 분필 글씨: <b>“물을 부으면 보인다!”</b>', 2800);
      a.take('water'); a.setFlag('basin'); a.done('basin'); a.give('frontv', '대야 바닥 그림을 베껴 그렸어요.');
      a.look('💧 물을 붓자…', `<div class="paper">물을 붓자 대야 벽에 가려 있던 바닥 그림이 <b>떠오르듯</b> 보여요! 바닥에서 오는 빛이 물에서 공기로 나올 때 <b>꺾이기(빛의 굴절)</b> 때문이에요. 컵 속 동전 실험과 같아요.<br>바닥에 새겨진 것은 돌 더미를 <b>앞에서 본 모양</b>! 이모 수첩 종이에 똑같이 베껴 그렸어요.${VIEWS_HTML(['front'])}</div>`, 'frontv');
    },
    counter(a) {
      if (a.flag('lift')) return;
      if (!a.flag('storeroom') || !a.flag('carving')) return a.toast('내림돌 세 장에 밧줄로 이어진 빈 바구니 세 개예요. 바구니마다 모래 자루를 몇 개씩 넣어야 할까요? <b>모래 창고</b>와 <b>높은 벽 그림</b>부터 살펴봐요.', 3000);
      if (!a.flag('basin')) return a.toast('미우가 바구니 앞을 막고 “야옹!” 해요. 내림돌 너머로 가면 돌아오기 어려워요. <b>돌 대야</b> 바닥 그림을 아직 못 봤어요.', 2800);
      if (!a.flag('tube')) return a.toast('미우가 줄사다리 쪽을 보며 울어요. 캠프에 아직 챙길 그림이 있어요. <b>이모의 지도 통</b>!', 2600);
      a.lock({ type: 'dial', title: '⚖️ 내림돌 바구니', intro: '<div class="paper">첫째(왼쪽)·둘째(가운데)·셋째(오른쪽) 내림돌 바구니에 넣을 <b>모래 자루 수</b>를 맞춰요. 모래 창고의 모래를 남김없이 써야 해요.</div>',
        wheels: [['4', '6', '8', '9', '10', '12', '14', '16', '18'], ['4', '6', '8', '9', '10', '12', '14', '16', '18'], ['4', '6', '8', '9', '10', '12', '14', '16', '18']], answer: ['8', '12', '16'],
        ok: '끼이익… 바구니가 내려가며 내림돌이 올라가요!', no: '바구니가 기우뚱… 내림돌이 꿈쩍도 안 해요. 자루가 모두 몇 개인지, 어떤 비로 나눠야 하는지 다시 확인해요.',
        onSolve: () => { a.setFlag('lift'); a.done('counter'); a.toast('9 ㎥ ÷ 0.25 ㎥ = 36자루, 2 : 3 : 4로 나누면 8 · 12 · 16! 쿠르릉… 내림돌 세 장이 올라가요. 낮은 통로로 <b>기어서</b> 들어가요!', 3800); setTimeout(() => a.next(), 7800); } });
    },
    anubis(a) { a.toast('자칼 머리를 한 수호신 조각상이에요. 무덤을 지킨다고 믿었대요. 받침에는 아무것도 없어요.', 2200); },
    jars(a) { a.toast('커다란 흙 항아리들. 안에는 말라붙은 곡식 찌꺼기뿐이에요. 피라미드를 쌓은 일꾼들의 식량이었을까요?', 2400); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); if (!r || !r.W) return;
    r.lamps.forEach((L, i) => L.intensity = 7 * (1 + Math.sin(tt * 9 + i * 2) * .06 + Math.sin(tt * 23 + i) * .03)); r.aL.intensity = 4 * (1 + Math.sin(tt * 7) * .08);
    r.cat.tail.rotation.z = .6 + Math.sin(tt * 2.2) * .25; r.cat.head.rotation.y = Math.sin(tt * .7) * .4;
    r.water.visible = a.flag('basin'); r.baskets.forEach((b, i) => { const L = 3.55 - (b.position.y + .15); r.ropes[i].scale.y = L; r.ropes[i].position.y = 3.55 - L / 2; });
    if (!a.flag('glimpse')) {
      r.gt = (r.gt || 0) + dt; const e = r.gt;
      r.feet.visible = e > 2.5 && e < 6.5; if (r.feet.visible) { const u = (e - 2.5) / 4; r.feet.position.x = -.8 + u * 1.6; r.legs[0].rotation.z = Math.sin(e * 6) * .3; r.legs[1].rotation.z = -.15 + Math.sin(e * 6 + 1) * .05; r.feet.position.y = .9 + Math.abs(Math.sin(e * 6)) * .02; }
      r.glow.material.opacity = e > 2.5 && e < 6.5 ? .35 + Math.sin(e * 6) * .2 : .55;
      if (e > 6.6) { a.setFlag('glimpse'); a.toast('“…으으… 아야야…” 방금 내림돌 아래 <b>틈</b>으로 <b>붕대를 칭칭 감은 발</b>이 질질 끌리며 지나갔어요!! 미…미라?!', 3600); }
    } else r.feet.visible = false;
    if (a.flag('lift')) {
      r.le = (r.le || 0) + dt; const e = r.le;
      r.sacks.forEach((s, i) => s.visible = e > .3 + i * .3);
      const d = sm(e, 1.2, 3.0); r.baskets.forEach(b => b.position.y = 1.85 - d * .9);
      r.slabs.forEach((s, i) => s.position.y = 1.9 + sm(e, 1.4 + i * .25, 3.4 + i * .25) * .95);
      if (e > 3.8) {
        if (a.S) { if (!r.tp) { r.tp = 1; a.S.yaw = 0; a.S.pitch = -.1; } a.S.x = 0; a.S.z = -5.85; }
        const u = e - 3.8, z = -5.85 - Math.min(5.8, u * 1.45);
        const bump = z < -7.0 && z > -8.0 ? Math.sin((-7.0 - z) * Math.PI) * .25 : 0;
        r.W.position.set(0, -bump + Math.sin(u * 7) * .02, -(z + 5.85));
      }
      if (e > 11 && !r.fb) { r.fb = 1; a.next && a.next(); }
    }
  },
};

/* ---------- 방 3 : 여왕의 방 → 석관 밑 물길 → 노을 진 나일강 ---------- */
const QW = 5.2, QD = 2.6, QH = 5.8;
const PL = [-1.0, -1.7];  // 쌓기나무 받침
const RIDE = [[-1.0, -.55, 0], [-2.6, 0, 0], [-2.95, 0, 0], [-6.3, 0, -3.0], [-7.6, 0, -3.0], [-50, 0, -3.0]];
const RIDE_T = [0, 1.1, .5, 3.0, 1.2, 10];
function ridePos(t) { let k = 1, acc = 0; while (k < RIDE.length && t > acc + RIDE_T[k]) { acc += RIDE_T[k]; k++; } if (k >= RIDE.length) return RIDE[RIDE.length - 1].slice(); const A = RIDE[k - 1], B = RIDE[k], u = Math.max(0, (t - acc) / RIDE_T[k]); const s = k === RIDE.length - 1 ? u * u * (1.6 - .6 * u) / 1.0 : sm(u, 0, 1); return [A[0] + (B[0] - A[0]) * s, A[1] + (B[1] - A[1]) * s, A[2] + (B[2] - A[2]) * s]; }
function boat(c) {
  const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const wM = M(0xb8874f, { r: .8 }), dM = M(0x8a5a2e, { r: .8 }), gM = M(0xd4a73a, { r: .35, m: .3 });
  const hull = at(box(4.6, .45, 1.15, wM), 0, -.22, 0); g.add(hull); g.add(at(box(4.4, .04, 1.0, dM), 0, .01, 0));
  for (const s of [-1, 1]) { g.add(at(box(4.6, .12, .08, gM), 0, .02, s * .58)); const post = at(cyl(.12, .2, 1.5, wM, 10), s * 2.55, .35, 0); post.rotation.z = -s * .75; g.add(post); const um = at(cyl(.28, .05, .4, M(0x2e7d32, { r: .7 }), 12), s * 3.05, .95, 0); um.rotation.z = -s * .75; g.add(um); }
  const cab = new THREE.Group(); cab.position.set(.4, 0, 0); g.add(cab); for (const x of [-.55, .55]) for (const z of [-.5, .5]) cab.add(at(cyl(.035, .035, 2.1, gM, 6), x, 1.05, z));
  cab.add(at(box(1.3, .05, 1.1, M(0xf3e7cf, { r: .9, side: THREE.DoubleSide })), 0, 2.1, 0)); for (const z of [-.55, .55]) cab.add(at(box(1.3, .16, .04, M(0x1f5f8b, { r: .8 })), 0, 2.02, z));
  for (const s of [-1, 1]) for (const x of [-1.4, -.6, 1.6]) { const o = at(cyl(.025, .025, 1.6, dM, 6), x, .05, s * .85); o.rotation.x = s * 1.1; g.add(o); }
  const eye = new THREE.Mesh(new THREE.PlaneGeometry(.4, .25), new THREE.MeshBasicMaterial({ transparent: true, map: c.ctex(128, 80, (q, w, h) => { q.clearRect(0, 0, w, h); glyphDraw(q, 'eye', w / 2, h / 2 + 6, 90, '#1a237e'); }) }));
  for (const s of [-1, 1]) { const e = eye.clone(); e.position.set(-1.9, -.15, s * .58); e.rotation.y = s > 0 ? 0 : Math.PI; g.add(e); }
  return g;
}
const room2 = {
  id: 'queen', name: '여왕의 방', bounds: { type: 'rect', hw: QW, hd: QD }, start: { x: 4.4, z: 1.3, yaw: Math.PI / 2 }, bg: 0x0a0605, exposure: 1.35,
  models: ['catSit', 'camelSit'],
  decoys: ['beams', 'basket'],
  intro: '👑 <b>여왕의 방</b><br>붉은 화강암 방이에요. 공기가 무겁고 숨이 조금 답답해요. 바닥 촛불은 꺼져 있고 석관 위 촛불만 가물가물… 이모는 어디 있을까요? (손전등을 골라 비춰 봐요)',
  hints: [
    '두 <b>촛불</b>을 비교하고, 이모 <b>실험 가방</b>에 석회수를 써 봐요. 기록지를 채우면 ‘저주’의 정체를 알 수 있어요. 벽의 <b>별 구멍</b>도 살펴봐요.',
    '석회수가 뿌옇게 → 이산화 탄소! 공기보다 무거워 바닥에 고이고 불을 꺼요. 별 구멍 마개 <b>두 개</b>를 열어 환기한 뒤 <b>성냥</b>으로 바닥 촛불을 켜요. 그림 세 장(위·앞·옆)을 소지품에서 합쳐 받침에 쌓을 돌 수를 구해요.',
    '기록지: 이산화 탄소 / 공기보다 무거워 바닥에 고여서 / 바깥 공기가 들어오게 환기. 쌓기나무: 앞 그림의 가운데·오른쪽 줄은 1층, 옆 그림의 앞줄도 1층 → 3층은 가운데 줄 왼쪽, 2층은 뒷줄 왼쪽 → 2 + 1 + 3 + 1 + 1 + 1 + 1 = <b>10</b>.',
  ],
  build(c) {
    const { THREE, scene, M, box, cyl, sph, at, ctex, rnd, col, obj } = c;
    const W = new THREE.Group(); scene.add(W);
    // 노을 하늘 · 해 (W 밖)
    const sky = new THREE.Mesh(new THREE.SphereGeometry(55, 32, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, map: ctex(1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2b2a5e'); gr.addColorStop(.28, '#7b4a8c'); gr.addColorStop(.42, '#f08a5d'); gr.addColorStop(.5, '#ffd08a'); gr.addColorStop(.56, '#c86a4a'); gr.addColorStop(1, '#3a2030'); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 9; i++) { g.fillStyle = 'rgba(255,170,120,.35)'; g.beginPath(); g.ellipse(rnd(0, w), rnd(h * .3, h * .46), rnd(50, 120), rnd(4, 9), 0, 0, 7); g.fill(); } }) }));
    scene.add(sky);
    const sun = new THREE.Mesh(new THREE.CircleGeometry(3.4, 32), new THREE.MeshBasicMaterial({ color: 0xffe2a0 })); sun.position.set(-48, 6.5, 7.5); sun.lookAt(0, 0, 0); scene.add(sun);
    const halo = new THREE.Mesh(new THREE.CircleGeometry(12, 32), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: ctex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 6, 64, 64, 64); gr.addColorStop(0, 'rgba(255,200,120,.9)'); gr.addColorStop(1, 'rgba(255,160,100,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); }) })); halo.position.set(-47.6, 6.5, 7.45); halo.lookAt(0, 0, 0); scene.add(halo);
    const dusk = new THREE.DirectionalLight(0xffb070, 0); dusk.position.set(-40, 10, -4); scene.add(dusk);
    const hemi = new THREE.HemisphereLight(0x8a6050, 0x2a1410, .75); scene.add(hemi); const amb = new THREE.AmbientLight(0x4a3428, .5); scene.add(amb);
    // 방: 화강암 벽·바닥(석관 자리 구멍)·별 천장
    const gT = graniteTex(c, [3, 2]); const gM = M(0xffffff, { r: .55, map: gT });
    const shp = new THREE.Shape(); shp.moveTo(-QW, -QD); shp.lineTo(QW, -QD); shp.lineTo(QW, QD); shp.lineTo(-QW, QD); shp.lineTo(-QW, -QD);
    const hl = new THREE.Path(); hl.moveTo(-5.0, -.45); hl.lineTo(-5.0, .45); hl.lineTo(-2.8, .45); hl.lineTo(-2.8, -.45); hl.lineTo(-5.0, -.45); shp.holes.push(hl);
    const flT = graniteTex(c, [.5, .5], [110, 66, 58]); const fl = new THREE.Mesh(new THREE.ShapeGeometry(shp), M(0xffffff, { r: .5, map: flT })); fl.rotation.x = -Math.PI / 2; W.add(fl);
    const wallN = at(box(QW * 2 + .6, QH, .3, gM), 0, QH / 2, -QD - .15); W.add(wallN);
    const sW = [[-QW - .3, -2.0], [-1.15, .19], [.41, QW + .3]];
    for (const [x0, x1] of sW) W.add(at(box(x1 - x0, QH, .3, gM), (x0 + x1) / 2, QH / 2, QD + .15));
    W.add(at(box(.85, QH - 1.75, .3, gM), -1.575, 1.75 + (QH - 1.75) / 2, QD + .15)); W.add(at(box(.22, QH - 1.02, .3, gM), .3, 1.02 + (QH - 1.02) / 2, QD + .15)); W.add(at(box(.22, .8, .3, gM), .3, .4, QD + .15));
    W.add(at(box(.3, QH, QD * 2, gM), -QW - .15, QH / 2, 0));
    W.add(at(box(.3, QH - 1.1, QD * 2, gM), QW + .15, 1.1 + (QH - 1.1) / 2, 0)); W.add(at(box(.3, 1.1, 3.45, gM), QW + .15, .55, -.875));
    W.add(at(box(.3, 1.1, .65, gM), QW + .15, .55, 2.275));
    W.add(at(box(1.6, .1, 1.1, M(0x1a100c)), QW + .95, .0, 1.4)); W.add(at(box(1.6, 1.2, .1, M(0x1a100c)), QW + .95, .55, .85)); W.add(at(box(1.6, 1.2, .1, M(0x1a100c)), QW + .95, .55, 1.95)); W.add(at(box(1.6, .1, 1.1, M(0x1a100c)), QW + .95, 1.12, 1.4));
    const ceilT = ctex(512, 256, (g, w, h) => { g.fillStyle = '#16306b'; g.fillRect(0, 0, w, h); g.fillStyle = '#f5c842'; for (let i = 0; i < 70; i++) { const x = rnd(8, w - 8), y = rnd(8, h - 8), s = rnd(5, 9); g.beginPath(); for (let k = 0; k < 10; k++) { const t = k * Math.PI / 5 - Math.PI / 2, rr = k % 2 ? s * .42 : s; g.lineTo(x + Math.cos(t) * rr, y + Math.sin(t) * rr); } g.fill(); } g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 3; for (let x = 0; x < w; x += w / 9) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } }, [1, 1]);
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(QW * 2, QD * 2), M(0xffffff, { r: .9, map: ceilT })); ce.rotation.x = Math.PI / 2; ce.position.y = QH; W.add(ce);
    const bmG = new THREE.Group(); bmG.position.set(1.2, 0, 0); W.add(bmG); for (let i = 0; i < 9; i++) bmG.add(at(box(.08, .18, QD * 2, M(0x5a2e26, { r: .6 })), -QW - 1.2 + (i + .5) * QW * 2 / 9, QH - .09, 0));
    obj('beams', bmG, [1.2, .25], '천장 들보');
    // 이산화 탄소 아지랑이 · 먼지
    const haze = new THREE.Mesh(new THREE.PlaneGeometry(QW * 2, QD * 2), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, opacity: .13, color: 0xc8d8b8, map: ctex(256, 128, (g, w, h) => { g.clearRect(0, 0, w, h); for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(220,230,210,${rnd(.08, .2)})`; g.beginPath(); g.ellipse(rnd(0, w), rnd(0, h), rnd(14, 40), rnd(6, 16), 0, 0, 7); g.fill(); } }) })); haze.rotation.x = -Math.PI / 2; haze.position.y = .32; W.add(haze);
    const haze2 = haze.clone(); haze2.position.y = .12; W.add(haze2);
    const DN = 160, dp = new Float32Array(DN * 3); for (let i = 0; i < DN; i++) { dp[i * 3] = rnd(-QW, QW); dp[i * 3 + 1] = rnd(.05, 2.2); dp[i * 3 + 2] = rnd(-QD, QD); }
    const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(dp, 3)); const dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: 0xffe0b0, size: .03, transparent: true, opacity: .55, depthWrite: false, map: ctex(32, 32, (g) => { const gr = g.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 32, 32); }) })); W.add(dust);
    // 석관 (뚜껑 없음) + 고양이 + 높은 촛불
    const cof = new THREE.Group(); cof.position.set(-3.9, 0, 0); W.add(cof); const cM = M(0xffffff, { r: .45, map: graniteTex(c, [1, 1], [92, 56, 50]) });
    cof.add(at(box(2.3, .14, 1.0, cM), 0, .07, 0)); for (const s of [-1, 1]) { cof.add(at(box(2.3, 1.05, .14, cM), 0, .525, s * .43)); cof.add(at(box(.14, 1.05, 1.0, cM), s * 1.08, .525, 0)); }
    const ct = catMesh(c); ct.g.position.set(1.06, 1.05, -.36); ct.g.rotation.y = .9; cof.add(ct.g);
    const hc = new THREE.Group(); hc.position.set(1.06, 1.05, .36); cof.add(hc); hc.add(at(cyl(.035, .04, .14, M(0xf5f0e0, { r: .6 }), 10), 0, .07, 0));
    const hf = new THREE.Mesh(new THREE.ConeGeometry(.018, .06, 8), new THREE.MeshBasicMaterial({ color: 0xffc04a })); hf.position.y = .18; hc.add(hf);
    const hL = new THREE.PointLight(0xffb060, 3, 9, 1.3); hL.position.set(-2.8, 1.5, .36); W.add(hL);
    col(-3.9, -.25, .62); col(-3.9, .25, .62); col(-3.1, 0, .55); col(-4.7, 0, .55);
    obj('coffin', cof, [-2.2, .5], '석관');
    const catG = new THREE.Group(); catG.position.set(-2.84, 0, -.36); W.add(catG); catG.add(at(box(.05, .05, .05, M(0x3a2020)), 0, .02, 0));
    obj('cat', catG, [-2.3, -1.25], '고양이 미우');
    // 바닥 촛불
    const cd = new THREE.Group(); cd.position.set(2.4, 0, -1.9); W.add(cd); cd.add(at(cyl(.1, .12, .03, M(0x8d6e63, { r: .4, m: .3 }), 14), 0, .015, 0)); cd.add(at(cyl(.045, .05, .2, M(0xf5f0e0, { r: .6 }), 12), 0, .12, 0)); cd.add(at(cyl(.006, .006, .04, M(0x212121), 4), 0, .24, 0));
    const ff = new THREE.Mesh(new THREE.ConeGeometry(.03, .1, 8), new THREE.MeshBasicMaterial({ color: 0xffc04a })); ff.position.y = .3; ff.visible = false; cd.add(ff);
    const cL = new THREE.PointLight(0xffb060, 0, 11, 1.25); cL.position.set(2.4, .8, -1.6); W.add(cL);
    obj('candle', cd, [2.4, -.85], '바닥 촛불');
    // 이모의 실험 가방
    const kt = new THREE.Group(); kt.position.set(3.3, 0, 1.95); W.add(kt);
    kt.add(at(box(.5, .4, .28, M(0xa0522d, { r: .8 })), 0, .2, 0)); kt.add(at(box(.46, .14, .3, M(0x8b4513, { r: .8 })), 0, .4, -.02));
    const paper = new THREE.Mesh(new THREE.PlaneGeometry(.32, .22), M(0xffffff, { r: .9, map: ctex(128, 96, (g, w, h) => { g.fillStyle = '#fbf3df'; g.fillRect(0, 0, w, h); g.strokeStyle = '#90a4ae'; for (let y = 16; y < h; y += 12) { g.beginPath(); g.moveTo(8, y); g.lineTo(w - 8, y); g.stroke(); } TXT(g, '공기 검사 기록지', w / 2, 9, 12, '#5d4037'); }) })); paper.rotation.x = -Math.PI / 2; paper.position.set(-.45, .005, .2); kt.add(paper);
    const tube = at(cyl(.025, .025, .14, M(0xe3f2fd, { r: .1, t: true, op: .7 }), 8), .3, .07, .25); kt.add(tube);
    const limeV = at(cyl(.022, .022, .08, M(0xf0f4f4, { r: .8 }), 8), .3, .05, .25); limeV.visible = false; kt.add(limeV);
    obj('kit', kt, [3.3, .95], '이모의 실험 가방');
    // 별 구멍 (환기구) 두 개
    const shaftObj = (z, s) => {
      const g = new THREE.Group(); g.position.set(.3, 0, z); W.add(g);
      g.add(at(box(.42, .42, .02, M(0xcdb68c, { r: .9 })), 0, .91, s * .002)); g.add(at(box(.24, .24, .02, M(0x050303)), 0, .91, -s * .006));
      const star = new THREE.Mesh(new THREE.PlaneGeometry(.05, .05), new THREE.MeshBasicMaterial({ color: 0xbfe0ff })); star.position.set(0, .91, -s * .012); if (s > 0) star.rotation.y = Math.PI; star.visible = false; g.add(star);
      const plug = new THREE.Group(); plug.position.set(0, .91, -s * .02); g.add(plug); plug.add(at(box(.22, .22, .1, M(0xb59a72, { r: .9 })), 0, 0, 0)); for (const k of [-1, 1]) { const h = new THREE.Mesh(new THREE.TorusGeometry(.035, .012, 6, 12), M(0xd08040, { r: .35, m: .2, e: 0x4a2000, ei: .5 })); h.position.set(k * .06, 0, -s * .06); plug.add(h); }
      return { g, plug, star };
    };
    const sN = shaftObj(-QD + .05, -1), sS = shaftObj(QD - .05, 1);
    obj('shaftN', sN.g, [.3, -1.55], '북쪽 별 구멍');
    obj('shaftS', sS.g, [.3, 1.55], '남쪽 별 구멍');
    // 도굴꾼 굴 (남쪽 벽) + 이모(미라)
    const tn = new THREE.Group(); tn.position.set(-2.3, 0, 2.5); W.add(tn);
    const tnM = M(0x1a0f0b, { r: 1 }); tn.add(at(box(.85, .05, 2.0, tnM), .7, .0, 1.2)); for (const k of [-1, 1]) tn.add(at(box(.08, 1.8, 2.0, tnM), .7 + k * .45, .9, 1.2)); tn.add(at(box(.9, .08, 2.0, tnM), .7, 1.8, 1.2)); tn.add(at(box(.9, 1.8, .08, tnM), .7, .9, 2.2));
    for (let i = 0; i < 8; i++) tn.add(at(sph(rnd(.06, .14), gM, 7), .7 + rnd(-.55, .55), rnd(.05, .15), rnd(-.25, .05)));
    obj('tunnel', tn, [-2.4, 1.4], '도굴꾼 굴');
    const bT = bandageTex(c);
    const imo = person(c, { top: 0xffffff, topMap: bT, bot: 0xece4d2, skin: 0xf1c9a5, hair: 0x2a1a12, shoe: 0x6d4c41 });
    const im = new THREE.Group(); im.position.set(-1.45, 0, 1.75); W.add(im); const imv = new THREE.Group(); imv.rotation.y = Math.PI - .5; im.add(imv); imv.add(imo.g);
    const bM = M(0xffffff, { r: .9, map: bT }); for (let i = 0; i < 3; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(.172, .025, 6, 18), bM); t.rotation.x = Math.PI / 2 + (i - 1) * .3; t.position.y = .05 + i * .06 - .06; imo.head.add(t); }
    const scarf = new THREE.Mesh(new THREE.TorusGeometry(.12, .045, 8, 16), M(0xd32f2f, { r: .8 })); scarf.rotation.x = Math.PI / 2; scarf.position.y = .8 + .66; imo.inner.add(scarf); imo.inner.add(at(box(.08, .3, .03, M(0xd32f2f, { r: .8 })), .06, 1.28, .17));
    imo.head.add(at(cyl(.04, .04, .03, M(0xfff59d, { e: 0xffee58, ei: .6 }), 10), 0, .08, .17)).children; imo.head.children[imo.head.children.length - 1].rotation.x = Math.PI / 2;
    obj('imo', im, [-1.0, .65], '붕대 감은 누군가');
    // 쌓기나무 받침 + 정육면체 돌
    const pl = new THREE.Group(); pl.position.set(PL[0], 0, PL[1]); W.add(pl);
    pl.add(at(box(1.1, .25, 1.1, cM), 0, .125, 0));
    const grid = new THREE.Mesh(new THREE.PlaneGeometry(.92, .92), M(0xffffff, { r: .6, map: ctex(128, 128, (g, w, h) => { g.fillStyle = '#5c3a30'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e0b070'; g.lineWidth = 4; for (let i = 0; i <= 3; i++) { g.beginPath(); g.moveTo(4 + i * 40, 4); g.lineTo(4 + i * 40, 124); g.stroke(); g.beginPath(); g.moveTo(4, 4 + i * 40); g.lineTo(124, 4 + i * 40); g.stroke(); } }) })); grid.rotation.x = -Math.PI / 2; grid.position.y = .252; pl.add(grid);
    const plq = label(c, .9, .2, '위·앞·옆 그림을 가진 자만이 길을 연다', '#5c3a30', '#f5d49a', 26); plq.position.set(0, .13, .552); pl.add(plq);
    const cubeM = M(0xdcc08a, { r: .85, map: blockTex(c, [220, 196, 146], 1, 1) });
    const cubes = []; HGT.forEach((row, r) => row.forEach((h, k) => { for (let j = 0; j < h; j++) { const cb = at(box(.29, .29, .29, cubeM), (k - 1) * .3, .25 + .145 + j * .3, (r - 1) * .3); cb.visible = false; pl.add(cb); cubes.push(cb); } }));
    cubes.sort((p, q) => p.position.y - q.position.y);
    col(PL[0], PL[1], .7);
    obj('plinth', pl, [-1.0, -.55], '돌 받침');
    const pile = new THREE.Group(); pile.position.set(-1.9, 0, -2.2); W.add(pile); for (let i = 0; i < 9; i++) { const cb = at(box(.29, .29, .29, cubeM), (i % 3) * .3 - .3, .145 + Math.floor(i / 6) * .3, (Math.floor(i / 3) % 2) * .3 - .15); cb.rotation.y = rnd(-.1, .1); pile.add(cb); }
    // 도굴꾼 바구니 (헛다리)
    const bk = new THREE.Group(); bk.position.set(4.6, 0, -2.15); W.add(bk); const bc = cup(c, .25, .2, .35, M(0x9c7a4a, { r: 1 }), 12); bc.position.y = .175; bc.rotation.z = .3; bk.add(bc);
    obj('basket', bk, [3.9, -1.4], '낡은 바구니');
    // 계단 · 물길 · 나일강
    const stM = M(0xffffff, { r: .9, map: blockTex(c, [190, 160, 120], 4, 2) });
    for (let i = 0; i < 12; i++) { const x = -2.85 - i * .28, y = -(i + 1) * .25; W.add(at(box(.3, .25, .9, stM), x - .14, y + .125, 0)); }
    for (const s of [-1, 1]) W.add(at(box(3.9, 3.4, .1, gM), -4.5, -1.7, s * .5)); W.add(at(box(1.4, .1, 1.0, gM), -5.85, -.05, 0));
    W.add(at(box(.8, .1, 3.4, stM), -6.6, -3.05, 0));
    const tunM = M(0xffffff, { r: .95, map: blockTex(c, [150, 126, 92], 4, 4, [8, 1]) });
    for (const s of [-1, 1]) W.add(at(box(34, 3.2, .3, tunM), -23.3, -1.85, s * 1.85)); W.add(at(box(34, .3, 4.0, tunM), -23.3, -.3, 0)); for (const s of [-1, 1]) W.add(at(box(.2, 3.5, 1.35, tunM), -6.2, -1.7, s * 1.175)); W.add(at(box(.1, 3.4, 1.0, gM), -2.55, -1.7, 0));
    const river = new THREE.Mesh(new THREE.PlaneGeometry(160, 140), M(0x3a7a90, { r: .34, m: .05, e: 0x603018, ei: .35 })); river.rotation.x = -Math.PI / 2; river.position.set(-80, -3.35, 0); W.add(river);
    const clM = M(0xb89a6a, { r: 1, map: blockTex(c, [196, 162, 112], 6, 3, [6, 4]) });
    for (const s of [-1, 1]) W.add(at(box(1.0, 30, 18.3, clM), -40.8, 11.6, s * 10.85)); W.add(at(box(1.0, 27, 3.4, clM), -40.8, 13.35, 0));
    const bankM = M(0xd6b47a, { r: 1 });
    for (const s of [-1, 1]) { W.add(at(box(120, .5, 40, bankM), -100, -3.3, s * 33)); }
    const palms = [];
    for (let i = 0; i < 16; i++) { const s = i % 2 ? 1 : -1; const p = palm(c, rnd(4.5, 7), rnd(-.3, .3)); p.position.set(-46 - i * 4.2 - rnd(0, 2), -3.05, s * rnd(13.5, 17)); W.add(p); palms.push(p); }
    [[-95, -40, 30, 19], [-110, -18, 22, 14], [-85, -55, 14, 9]].forEach(([x, z, s, h]) => { const p = new THREE.Mesh(pyramidGeo(THREE, s, h), M(0x9c6a52, { r: 1 })); p.position.set(x, -3.1, z); W.add(p); });
    const sailM = M(0xfff3e0, { r: .9, side: THREE.DoubleSide });
    [[-72, 7], [-96, -5], [-84, 10]].forEach(([x, z]) => { const f = new THREE.Group(); f.position.set(x, -3.35, z); W.add(f); f.add(at(box(2.4, .3, .7, M(0x6d4c41)), 0, .1, 0)); f.add(at(cyl(.03, .03, 3.2, M(0x5d4037), 5), .3, 1.8, 0)); const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute([.3, .4, 0, .3, 3.4, 0, -1.4, .5, 0], 3)); sg.computeVertexNormals(); f.add(new THREE.Mesh(sg, sailM)); });
    const kr = person(c, { robe: true, top: 0xf3f0e6, skin: 0xb98058, hair: 0x221a14, beard: 0x2a221c }); W.add(at(box(7, .4, 7, bankM), -66.5, -3.25, -10.5)); kr.g.position.set(-66, -3.05, -8.6); kr.g.rotation.y = 1.2; W.add(kr.g);
    const tb = new THREE.Mesh(new THREE.TorusGeometry(.15, .07, 8, 18), M(0xffffff, { r: .9 })); tb.rotation.x = Math.PI / 2; tb.position.y = .1; kr.head.add(tb); kr.head.add(at(sph(.13, M(0xffffff, { r: .9 }), 12), 0, .15, -.01));
    const cm = camel(c); cm.g.position.set(-67.8, -3.05, -11.0); cm.g.rotation.y = 1.0; W.add(cm.g);
    // 물길 횃불
    const torches = [];
    for (let i = 0; i < 4; i++) { const x = -11 - i * 8, s = i % 2 ? 1 : -1; const t = new THREE.Group(); t.position.set(x, -1.5, s * 1.68); W.add(t); t.add(at(cyl(.04, .05, .5, M(0x4e342e), 6), 0, 0, 0)); const f = new THREE.Mesh(new THREE.ConeGeometry(.08, .22, 8), new THREE.MeshBasicMaterial({ color: 0xffa040 })); f.position.y = .35; t.add(f); const L = new THREE.PointLight(0xffa050, 0, 9, 1.3); L.position.set(x, -1.0, s * 1.2); W.add(L); torches.push(L); }
    // 태양의 배 (이모·미우 함께)
    const bt = boat(c); bt.position.set(-9.6, -3.1, 0); W.add(bt);
    const imo2 = person(c, { top: 0xffffff, topMap: bT, bot: 0xece4d2, skin: 0xf1c9a5, hair: 0x2a1a12, shoe: 0x6d4c41 }); imo2.g.position.set(-1.7, .03, -.2); imo2.g.rotation.y = -Math.PI / 2 + .9; bt.add(imo2.g);
    const sc2 = new THREE.Mesh(new THREE.TorusGeometry(.12, .045, 8, 16), M(0xd32f2f, { r: .8 })); sc2.rotation.x = Math.PI / 2; sc2.position.y = 1.46; imo2.inner.add(sc2);
    const ct2 = catMesh(c); ct2.g.position.set(-2.1, .03, .3); ct2.g.rotation.y = -Math.PI / 2; bt.add(ct2.g);
    imo2.arms[1].rotation.x = -2.6;
    bt.visible = false;
    return { W, haze, haze2, dust, cof, hf, hL, ff, cL, limeV, sN, sS, imo, im, imv, cubes, bt, imo2, torches, dusk, hemi, amb, kr, sky, cat: ct };
  },
  objects: {
    candle(a, sel) {
      if (a.flag('lit')) return a.toast('바닥 촛불이 환하게 타요.', 1300);
      if (sel === 'match') {
        if (!a.flag('vent')) return a.toast('성냥을 그어 바닥 촛불에 대자… 불꽃이 파르르 떨다가 <b>금방 꺼져요</b>! 바닥 근처에는 불이 타는 데 꼭 필요한 무언가가 모자라요.', 3200);
        a.setFlag('lit'); a.done('candle');
        a.look('🔥 촛불이 다시 타요!', '<div class="paper">불이 붙었어요! 물질이 타려면 <b>① 탈 물질</b>(초) <b>② 산소</b> <b>③ 발화점 이상의 온도</b>(성냥 불꽃)가 모두 있어야 해요. 별 구멍으로 산소가 든 바깥 공기가 들어와서 이제는 바닥에서도 촛불이 환하게 타요.</div>');
        setTimeout(() => { a.setFlag('imoOut'); a.toast('스르륵… 쿵… 도굴꾼 굴에서 <b>붕대를 칭칭 감은 미라</b>가 팔을 앞으로 뻗고 걸어 나와요!!', 3600); }, 2400);
        return;
      }
      a.setFlag('candles'); a.look('🕯️ 두 촛불', '<div class="paper"><b>바닥</b>에 둔 촛불은 꺼졌는데, 녹은 촛농이 아직 말랑해요. <b>석관 위 높은 곳</b>의 촛불은 아직 작게 가물가물 타요.<br>이모 무전처럼 <b>바닥 촛불이 먼저</b> 꺼졌어요. 왜 낮은 곳의 촛불만 먼저 꺼졌을까요?</div>', 'candles');
    },
    kit(a, sel) {
      if (a.flag('quiz')) return a.look('📋 공기 검사 기록지', '<div class="paper">결론: 이 방 바닥에는 <b>이산화 탄소</b>가 고여 있었다. 저주가 아니다! → 별 구멍 두 개를 열어 <b>환기</b>할 것.</div>');
      if (!a.flag('lime')) {
        if (sel === 'lime') { a.take('lime'); a.setFlag('lime'); a.done('kitlime'); return a.look('🧪 공기 검사', '<div class="paper">바닥 가까이에서 석회수 병을 열고 이 방 공기를 넣어 흔들었더니… 맑던 석회수가 <b>뿌옇게</b> 흐려졌어요!<br>이제 이모의 <b>공기 검사 기록지</b>를 채워 봐요. (가방을 한 번 더 눌러요)</div>', 'lime'); }
        return a.toast('이모의 실험 가방. <b>공기 검사 기록지</b>가 펼쳐져 있는데 아직 비어 있어요. 검사 도구 자리 하나가 비었어요. <b>석회수</b>가 있으면 바닥 공기를 검사할 수 있어요.', 3000);
      }
      a.lock({ type: 'quiz', title: '📋 이모의 공기 검사 기록지', intro: '<div class="paper">빈칸을 채우면 이 방 ‘저주’의 정체가 밝혀져요. (틀리면 처음부터)</div>',
        qs: [['석회수가 뿌옇게 흐려졌어요. 바닥 가까이에 많이 모여 있는 기체는?', ['산소', '이산화 탄소', '수소', '질소'], 1],
          ['바닥 촛불이 높은 곳 촛불보다 먼저 꺼진 까닭은?', ['이산화 탄소가 공기보다 무거워 바닥에 고였기 때문', '높은 곳이 더 따뜻해서', '바닥 촛불의 심지가 더 짧아서', '여왕의 저주 때문'], 0],
          ['꺼진 촛불을 다시 켜고 숨을 편히 쉬려면?', ['방을 꼭 닫아 둔다', '바깥 공기(산소)가 들어오게 환기한다', '촛불을 더 많이 켠다', '석회수를 바닥에 뿌린다'], 1]],
        ok: '기록지를 다 채웠어요!',
        onSolve: () => { a.setFlag('quiz'); a.done('kit'); setTimeout(() => a.look('😮 저주의 정체', '<div class="paper"><b>여왕의 저주가 아니었어요!</b><br>땅속 틈에서 새어 나온 <b>이산화 탄소</b>가 3천 년 동안 닫혀 있던 이 방 바닥에 고여 있었던 거예요. 이산화 탄소는 공기보다 무거워 낮은 곳에 모이고, <b>불을 끄는 성질</b>이 있어요. 많이 마시면 머리가 어지러워요. 옛날 도굴꾼들이 이 방에서 ‘저주’로 쓰러진 까닭도 바로 이것!<br>벽의 <b>별 구멍</b>(환기구) 두 개를 열어 바깥 공기를 들여보내요.</div>', 'twist1'), 1200); } });
    },
    shaftN(a) { shaft(a, 'N'); },
    shaftS(a) { shaft(a, 'S'); },
    tunnel(a, sel) {
      if (a.flag('imoOut')) return a.toast('이모가 숨어 있던 도굴꾼 굴이에요. 안쪽 벽에 돌 더미 그림이 새겨져 있어요.', 2200);
      a.setFlag('tunnelseen');
      a.toast(sel === 'torch' ? '손전등으로 비추니 굴 안쪽에… <b>하얀 무언가</b>가 웅크리고 있어요! 새근새근 숨소리도 들려요?!' : '벽 아래를 거칠게 뚫은 <b>도굴꾼 굴</b>이에요. 안쪽에서 <b>새근새근</b> 숨소리 같은 게 들려요…', 2800);
    },
    imo(a) {
      if (!a.flag('imoOut')) return a.toast('도굴꾼 굴 안쪽이 깜깜해요. 무언가 하얀 게 보이는 것 같기도…', 2000);
      if (a.flag('meet')) return a.toast(a.has('plan') ? '이모: “설계도를 다 맞췄구나! 받침 위에 돌을 몇 개 쌓아야 할까?”' : '이모: “위·앞·옆 그림 세 장을 소지품에서 하나로 합쳐 보렴. 그다음 받침에 쌓을 돌 수를 생각해 보자!”', 2800);
      a.setFlag('meet'); a.done('imo'); a.give('sidev', '이모가 굴 벽에서 베낀 그림이에요.');
      a.look('🧟 미라…가 아니라!', `<div class="paper">“으으… 끄응…” 붕대 감은 미라가 다가오더니… <b>“얘! 나야, 이모야!”</b><br>미라가 아니라 <b>이모</b>였어요! 좁은 도굴꾼 굴에서 넘어져 팔다리가 까져서 구급상자 <b>붕대</b>를 몽땅 칭칭 감았대요. 목에는 그 <b>빨간 목도리</b>, 한쪽 다리는 살짝 절뚝.<br>“바닥 공기가 이상해서 조금 높은 굴로 피했다가 깜빡 잠들었지 뭐야. 공기가 통하니 이제 살 것 같아! 그리고 이거, 굴 벽에서 베낀 <b>옆에서 본 그림</b>이야. 위·앞·옆 그림이 다 모이면 여왕의 길이 열린대!”${VIEWS_HTML(['side'])}</div>`, 'sidev');
    },
    plinth(a) {
      if (a.flag('final')) return;
      if (!a.flag('meet')) return a.toast('네모난 돌 받침에 3 × 3 칸이 새겨져 있어요. 옆에는 정육면체 돌이 쌓여 있어요. 받침 글: <b>“위·앞·옆 그림을 가진 자만이 길을 연다.”</b> 그림이 아직 다 모이지 않았어요.', 3200);
      if (!a.has('plan')) return a.toast('그림 세 장(위·앞·옆)을 소지품에서 <b>하나로 합쳐</b> 봐요. 그림 하나를 고른 뒤 다른 그림을 누르면 돼요.', 2800);
      a.lock({ type: 'number', title: '🧊 여왕의 돌 받침', intro: '<div class="paper">받침 글: <i>“세 그림과 똑같은 모양이 되도록 정육면체 돌을 쌓아라. 쌓을 돌의 수를 말하는 자에게 여왕의 길이 열린다.”</i></div>', q: VIEWS_HTML(), placeholder: '쌓을 돌의 수', max: 2, answer: '10',
        wrong: v => { const s = String(v).trim(); return s === '7' ? '위에서 본 칸 수만 셌어요. 칸마다 몇 층으로 쌓였는지도 생각해요.' : s === '5' ? '앞에서 본 모양의 칸만 셌어요. 세 그림을 함께 봐야 해요.' : s === '6' ? '옆에서 본 모양의 칸만 셌어요. 세 그림을 함께 봐야 해요.' : s === '11' ? '앞과 옆 그림의 칸을 더하기만 했어요. 위 그림의 칸마다 몇 층인지 따져 봐요.' : s === '9' ? '거의 다 왔어요! 뒷줄 왼쪽 칸이 몇 층인지 옆 그림을 다시 봐요.' : (+s > 11 ? '너무 많아요. 앞에서 본 가운데·오른쪽 줄은 1층뿐이에요.' : null); },
        ok: '쿠르르릉…!', onSolve: () => { a.setFlag('final'); a.done('plinth'); a.take('plan'); a.toast('정육면체 돌이 하나씩 받침 위로 쌓여요… 10개! 석관이 스르르 밀려나요!', 3400);
          setTimeout(() => a.toast('석관 밑에 <b>돌계단</b>이! 이모: “여왕의 비밀 물길이야! 다 같이 내려가자!”', 3400), 6000);
          setTimeout(() => a.toast('계단 끝 물길에 반짝이는 배가… <b>태양의 배</b>예요! 이모와 미우와 함께 배에 올라요.', 3600), 10400);
          setTimeout(() => a.toast('어두운 물길 끝에 붉은 빛이… 나일강이에요! 강가에서 카림 아저씨와 사라가 손을 흔들어요!', 4000), 19400);
          setTimeout(() => a.win(), 23500); } });
    },
    coffin(a) { a.setFlag('coffin'); a.toast(a.flag('final') ? '석관이 밀려난 자리에 돌계단이 있어요.' : '뚜껑 없는 커다란 화강암 석관. 안은 텅 비었어요. 여왕은 여기 묻히지 않았나 봐요. 석관 밑 바닥 틈으로 서늘한 바람… 물소리가 들리는 것 같기도 해요.', 2800); },
    cat(a) { a.toast(a.flag('vent') ? '미우가 이모 쪽을 보며 가르랑거려요. 바닥 공기도 이제 괜찮아요.' : '미우가 <b>바닥에는 안 내려오고</b> 석관 위에만 앉아 있어요. 고양이는 바닥 공기가 이상하다는 걸 알았나 봐요.', 2400); },
    beams(a) { a.toast('천장에 커다란 화강암 들보 아홉 개가 걸쳐 있어요. 파랗게 칠한 천장에 노란 별이 가득해요.', 2200); },
    basket(a) { a.toast('옛날 도굴꾼이 두고 간 낡은 바구니예요. 구멍이 숭숭 나 있고 텅 비었어요.', 2000); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(2); if (!r || !r.W) return;
    const vent = a.flag('vent'), lit = a.flag('lit');
    r.hf.scale.set(1, .7 + Math.sin(tt * 13) * .2, 1); r.hL.intensity = (vent ? 4.5 : 3) * (1 + Math.sin(tt * 11) * .12);
    r.ff.visible = lit; r.ff.scale.set(1, 1 + Math.sin(tt * 12) * .15, 1); r.cL.intensity = lit ? 7 * (1 + Math.sin(tt * 10) * .08) : 0;
    r.hemi.intensity = lit ? 1.05 : .75; r.amb.intensity = lit ? .6 : .5;
    r.limeV.visible = a.flag('lime');
    if (vent) { r.vt = (r.vt || 0) + dt; const u = sm(r.vt, 0, 4); r.haze.material.opacity = .13 * (1 - u); r.haze2.material.opacity = .13 * (1 - u); }
    const p = r.dust.geometry.attributes.position; for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); if (vent) { z += dt * (i % 2 ? .35 : -.35); x += Math.sin(tt + i) * dt * .1; if (z > QD) z = -QD; if (z < -QD) z = QD; } else { y += Math.sin(tt * .5 + i) * dt * .02; } p.setXYZ(i, x, y, z); } p.needsUpdate = true;
    for (const [k, s] of [['N', r.sN], ['S', r.sS]]) { const o = a.flag('shaft' + k); s.star.visible = o; if (o) { s.oe = (s.oe || 0) + dt; const u = sm(s.oe, 0, 1.2); const dir = k === 'N' ? -1 : 1; s.plug.position.z = -dir * (.02 + u * .5); s.plug.position.y = .91 - sm(s.oe, .9, 1.6) * .82; } }
    r.cat.tail.rotation.z = .6 + Math.sin(tt * 2) * .25;
    // 이모(미라) 등장
    if (a.flag('imoOut')) {
      r.ie = (r.ie || 0) + dt; const up = sm(r.ie, 0, 1.0), u = sm(r.ie, 1.0, 4.2);
      r.imv.position.set(-.1 * (1 - u), .18 * (1 - up), 1.2 * (1 - u)); r.imo.g.rotation.set(-Math.PI / 2 * (1 - up), 0, Math.sin(r.ie * 5) * .06 * (1 - u * .5));
      if (!a.flag('meet')) { r.imo.arms.forEach(A => A.rotation.x = -1.45); } else { r.mt = (r.mt || 0) + dt; r.imo.arms[0].rotation.x = 0; r.imo.arms[1].rotation.x = -2.6 + Math.sin(r.mt * 6) * .25; r.imo.g.rotation.z = 0; }
    } else { r.imv.position.set(-.1, .18, 1.2); r.imo.g.rotation.set(-Math.PI / 2, 0, 0); r.imo.arms.forEach(A => A.rotation.x = -.2); }
    // 마지막: 돌 쌓기 → 석관 밀림 → 계단 → 배 타고 나일강으로
    if (a.flag('final')) {
      r.fe = (r.fe || 0) + dt; const e = r.fe;
      r.cubes.forEach((cb, i) => { const t0 = .4 + i * .28; cb.visible = e > t0; if (cb.visible) { const u = sm(e, t0, t0 + .25); cb.scale.setScalar(.4 + u * .6); } });
      r.cof.position.z = -sm(e, 3.6, 5.6) * 1.25;
      if (e > 5.8) {
        const t = e - 5.8, P = ridePos(t);
        if (a.S) { if (!r.tp) { r.tp = 1; a.S.pitch = -.15; } a.S.x = RIDE[0][0]; a.S.z = RIDE[0][1]; a.S.yaw = Math.PI / 2; if (t > 1.6 && t < 4.6) a.S.pitch = -.3; else if (t >= 4.6) a.S.pitch = -.05; }
        r.W.position.set(-(P[0] - RIDE[0][0]), -P[2] + Math.sin(t * 3) * (t > 5.8 ? .03 : 0), -(P[1] - RIDE[0][1]));
        r.bt.visible = true; r.im.visible = t < 2;
        const bx = Math.min(0, P[0] - RIDE[4][0]); r.bt.position.x = -9.6 + (t > 5.4 ? bx : 0);
        r.torches.forEach(L => L.intensity = 5 * (1 + Math.sin(tt * 9 + L.position.x) * .1));
        const out = sm(-P[0], 36, 46); r.dusk.intensity = out * 1.8; r.hemi.color.setHex(0xffa070); r.hemi.intensity = .45 + out * .6;
        r.kr.arms[1].rotation.x = -2.6 + Math.sin(tt * 6) * .3;
      }
      if (e > 26.5 && !r.fb) { r.fb = 1; a.win && a.win(); }
    }
  },
};
function shaft(a, k) {
  const id = 'shaft' + k, other = 'shaft' + (k === 'N' ? 'S' : 'N');
  if (a.flag(id)) return a.toast('별 구멍으로 바람이 솔솔 들어와요.', 1400);
  if (!a.flag('quiz')) { a.setFlag('shaftseen'); return a.toast('벽에 손바닥만 한 네모 구멍이 있는데 작은 돌 마개로 막혀 있어요. 마개에 <b>구리 손잡이</b> 두 개. 이모 무전 속 <b>‘별 구멍’</b>일까요? 열기 전에 이 방 공기에 무슨 일이 있는지부터 알아봐요.', 3200); }
  a.setFlag(id); a.done(id);
  if (a.flag(other)) { a.setFlag('vent'); a.toast('휘이잉— 두 별 구멍으로 바람이 통해요! 바닥에 고인 공기가 밀려 나가고 숨쉬기가 한결 편해졌어요. 이제 불을 켤 수 있을 거예요!', 3600); }
  else a.toast('구리 손잡이를 잡고 힘껏 당기자 돌 마개가 쑥! 구멍 저 끝에 작은 하늘빛이 보여요. 바람이 지나가려면 <b>반대쪽</b> 구멍도 열어야 해요.', 3000);
}

/* ---------- 설정 ---------- */
export default {
  id: 'g6-pyramid-3d', title: '사막 피라미드와 여왕의 저주', emoji: '🐫', subtitle: '6학년 · 수학 · 과학 · 사회', grade: 6, homeUrl: '../../', sparkles: false,
  theme: { gold: '#f5b942', night: '#1c1208', panel: 'rgba(42,26,12,.94)', box1: '#6b4520', box2: '#472c12', line: 'rgba(245,185,66,.45)' },
  story: '<p>겨울 방학, 이집트 사막에서 피라미드를 발굴하는 <b>고고학자 이모</b>를 만나러 왔어요. 어제 이모는 3천 년 동안 닫혀 있던 <b>‘네페르카 여왕의 피라미드’</b>에서 새 통로를 찾았대요.</p><p>그런데 오늘 아침, 혼자 피라미드에 들어간 이모의 무전이 <i>“쿵! …촛불이… 꺼져… 머리가 어지러워… 저주…”</i> 하고 뚝 끊겼어요. 게다가 원래 입구는 모래가 무너져 꽉 막혀 버렸어요.</p><p>안내인 <b>카림 아저씨</b>는 “여왕의 저주야!” 하며 벌벌 떨어요. 이모가 남긴 수첩과 장비로 다른 길을 찾아 피라미드 안으로 들어가요!</p><p class="small">🏜️ 캠프와 피라미드 안 대회랑은 줄사다리로 오르내릴 수 있어요. 마지막 방은 한 번 들어가면 돌아올 수 없어요.</p>',
  winText: '<p>석관이 밀려난 자리의 돌계단 끝, 비밀 물길에는 3천 년 동안 기다린 <b>여왕의 ‘태양의 배’</b>가 떠 있었어요.</p><p>이모와 미우와 함께 배를 타고 어두운 물길을 미끄러져 나가자, 눈앞에 붉은 노을이 물든 <b>나일강</b>이 펼쳐졌어요. 강가에서 카림 아저씨가 낙타 사라와 함께 손을 흔들어요. “저주가 아니라 <b>이산화 탄소</b>였다니! 그리고… 미라가 이모였어?!”</p><p>붕대를 칭칭 감은 이모가 웃으며 말했어요. <i>“이 배가 바로 여왕의 진짜 보물이야. 그리고 날 찾아낸 우리 조카는 더 큰 보물이고!”</i></p>',
  titles: ['🏆 피라미드 으뜸 탐험가', '🔺 모래 속 수학자', '🧪 꼬마 공기 탐정', '🐫 사막 길잡이'],
  items: {
    torch: { n: '손전등', e: '🔦', d: '이모 장비 상자에서 꺼냈어요. 골라 들면 어두운 곳을 비춰요.' },
    match: { n: '성냥', e: '🔥', d: '불을 붙일 때 써요. 이모 장비 상자에 있던 거예요.' },
    lime: { n: '석회수 병', e: '🧪', d: '맑은 석회수예요. 이산화 탄소를 만나면 뿌옇게 흐려져요.' },
    dates: { n: '대추야자', e: '🌴', d: '오아시스 야자나무에서 딴 달콤한 열매예요.' },
    lens: { n: '돋보기 (볼록렌즈)', e: '🔍', d: '가운데가 두꺼운 볼록렌즈예요. 햇빛을 한 점에 모을 수 있어요.' },
    water: { n: '우물물 항아리', e: '🏺', d: '오아시스 우물에서 길은 시원한 물이에요.' },
    topv: { n: '위에서 본 그림', e: '📜', d: '일꾼 마을에서 나온 파피루스. ‘여왕의 길을 여는 돌 더미’를 위에서 본 모양이에요.' },
    frontv: { n: '앞에서 본 그림', e: '📜', d: '돌 대야 바닥 그림을 베꼈어요. 같은 돌 더미를 앞에서 본 모양이에요.' },
    sidev: { n: '옆에서 본 그림', e: '📜', d: '이모가 도굴꾼 굴 벽에서 베낀 그림. 같은 돌 더미를 오른쪽 옆에서 본 모양이에요.' },
    tf: { n: '그림 두 장 (위·앞)', e: '📜', d: '위·앞 그림을 겹쳐 모았어요. 옆 그림이 모자라요.' },
    ts: { n: '그림 두 장 (위·옆)', e: '📜', d: '위·옆 그림을 겹쳐 모았어요. 앞 그림이 모자라요.' },
    fs: { n: '그림 두 장 (앞·옆)', e: '📜', d: '앞·옆 그림을 겹쳐 모았어요. 위 그림이 모자라요.' },
    plan: { n: '돌 더미 설계도 (위·앞·옆)', e: '🗺️', d: '위·앞·옆 그림이 다 모였어요! 여왕의 방 돌 받침에 쌓을 돌의 수를 구해요.' },
  },
  combos: [
    ['topv', 'frontv', 'tf', '위·앞 그림을 모았어요. 옆 그림만 있으면 돼요.'],
    ['tf', 'sidev', 'plan', '세 그림이 다 모였어요! 🗺️', a => { a.setFlag('combined'); a.look('🗺️ 돌 더미 설계도', `<div class="paper">같은 돌 더미를 세 방향에서 본 그림이에요.${VIEWS_HTML()}</div>`, 'plan'); }],
    ['topv', 'sidev', 'ts', '위·옆 그림을 모았어요. 앞 그림만 있으면 돼요.'],
    ['ts', 'frontv', 'plan', '세 그림이 다 모였어요! 🗺️', a => { a.setFlag('combined'); a.look('🗺️ 돌 더미 설계도', `<div class="paper">같은 돌 더미를 세 방향에서 본 그림이에요.${VIEWS_HTML()}</div>`, 'plan'); }],
    ['frontv', 'sidev', 'fs', '앞·옆 그림을 모았어요. 위 그림만 있으면 돼요.'],
    ['fs', 'topv', 'plan', '세 그림이 다 모였어요! 🗺️', a => { a.setFlag('combined'); a.look('🗺️ 돌 더미 설계도', `<div class="paper">같은 돌 더미를 세 방향에서 본 그림이에요.${VIEWS_HTML()}</div>`, 'plan'); }],
  ],
  rooms: [room0, room1, room2],
};
