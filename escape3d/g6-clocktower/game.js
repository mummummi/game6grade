/* 6학년 「솔빛초 백 년 시계탑」 — 방 3개 (중앙 현관 홀 ↔ 과학실 자유 왕래 → 시계탑 한 방향)
   2월, 밤새 함박눈이 내린 맑은 아침. 새 건물로 옮기기 전 마지막인 제100회 졸업식 날.
   나는 졸업생 대표: 전통대로 오전 10시 정각에 시계탑 종이 열 번 울릴 때 졸업장 상자를 들고 입장해야 해요.
   그런데 학교의 모든 시계(시계탑 어미 시계를 따라가는 아들 시계)가 3시 14분에 멈췄고, 현관 자동문이 잠겼고,
   교무실의 졸업장 상자와 종탑 열쇠가 사라졌어요. 야간 경비 아저씨: “새벽 3시 14분, 시계탑 창에 하얀 유령이 서 있었고 종이 딱 한 번 울렸어.”
   중앙 현관 홀: 8 m 높이로 트인 큰 홀, 가운데 큰 계단으로 2층 전시 난간(100주년 사진·트로피장·시계탑 문)에 오르내려요. 서쪽 문은 과학실.
   과학실: 창밖 안마당에 해시계와 시계탑이 보여요. 쌍안경으로 해시계를 읽어요.
   시계탑: 기계실(뒤에서 본 네 개의 시계판, 톱니·추·진자) → 사다리 → 종탑(종·종지기 인형) → ‘졸업 축하 짚라인’으로 운동장에!
   반전 ① 하얀 유령 = 얼어붙은 100년 된 나무 종지기 인형 ‘솔이’ (기름이 얼어 굳어 3시 종을 치러 나오다 한 번 치고 멈춤)
   반전 ② 졸업장 ‘도둑’ = 주무관 박종수 님 (새벽에 교무실 수도관이 얼어 터지자 졸업장을 가장 마르고 높은 시계탑으로 옮겨 놓고 수도를 고치러 감)
   마지막 메타 퍼즐: 방마다 하나씩 찾은 둥근 동판 조각 3개(4~8시 · 8~12시 · 12~4시) → 동판 자리에 맞춰 12시부터 시곗바늘 방향으로 읽기
   교과: 수학(원그래프와 백분율 / 축척 1:50과 원주 = 지름 × 3.14 / 비례식과 톱니바퀴 12:1 / 시각 읽기) ·
         과학(식물의 증산 작용 / 에너지 전환 / 계절과 태양·그림자(해시계) / 물이 얼면 부피가 늘어남) · 사회(4·19 혁명·서울 올림픽·한일 월드컵 시대 순서) */
const TXT = (g, s, x, y, size, col = '#333', al = 'center') => { g.font = `${size}px Jua, sans-serif`; if (g.measureText && g.canvas) { const mw = g.canvas.width * .94; let z = size; while (z > 8 && g.measureText(s).width > mw) { z -= 2; g.font = `${z}px Jua, sans-serif`; } } g.fillStyle = col; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const label = (c, w, h, text, bg, fg, size) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(512, Math.round(512 * h / w), (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); TXT(g, text, W / 2, H / 2, size * 2, fg); }) }));
const screen = (c, w, h, pw, ph, draw, extra = {}) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(pw, ph, draw), ...extra }));
const plane = (c, w, h, m, x, y, z, ry = 0) => { const p = new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.y = ry; return p; };
const sm = (e, t0, t1) => { const u = Math.min(1, Math.max(0, (e - t0) / (t1 - t0))); return u * u * (3 - 2 * u); };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const redraw = (tex, draw) => { const cv = tex && tex.image; if (!cv || !cv.getContext) return; draw(cv.getContext('2d'), cv.width, cv.height); tex.needsUpdate = true; };
function rod(c, a, b, r, m, seg = 7, r2) { const { THREE } = c; const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b); const d = B.clone().sub(A); const L = d.length(); const me = new THREE.Mesh(new THREE.CylinderGeometry(r2 ?? r, r, L, seg), m); me.position.copy(A).add(B).multiplyScalar(.5); me.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return me; }
const glowTex = (c, rgb = '255,240,180') => c.ctex(64, 64, g => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, `rgba(${rgb},1)`); r.addColorStop(.35, `rgba(${rgb},.55)`); r.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
const yawTo = (dx, dz) => Math.atan2(-dx, -dz);
let SEED = 7; const rr = () => { SEED = (SEED * 16807) % 2147483647; return (SEED - 1) / 2147483646; };
const sprite = (c, tex, s, op = 1, add = true) => { const { THREE } = c; const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: op, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending })); sp.scale.set(s, s, 1); return sp; };
const shade = (rgb, v) => rgb.map(x => Math.max(0, Math.min(255, x + v | 0)));
function plankTex(c, rep, base = [176, 124, 78], o = {}) {
  const n = o.n || 8, vert = !!o.vert;
  return c.ctex(256, 256, (g, w, h) => { const bw = (vert ? w : h) / n;
    for (let i = 0; i < n; i++) { const v = (rr() - .5) * 34; g.fillStyle = `rgb(${shade(base, v)})`; if (vert) g.fillRect(i * bw, 0, bw, h); else g.fillRect(0, i * bw, w, bw);
      g.strokeStyle = `rgba(${shade(base, -60)},.35)`; g.lineWidth = 1; for (let k = 0; k < 5; k++) { g.beginPath(); const o2 = i * bw + 3 + rr() * (bw - 6); if (vert) { g.moveTo(o2, 0); g.bezierCurveTo(o2 + 4, h * .3, o2 - 4, h * .6, o2 + 2, h); } else { g.moveTo(0, o2); g.bezierCurveTo(w * .3, o2 + 4, w * .6, o2 - 4, w, o2 + 2); } g.stroke(); }
      g.fillStyle = `rgba(${shade(base, -80)},.8)`; if (vert) g.fillRect(i * bw, 0, 2, h); else g.fillRect(0, i * bw, w, 2);
      if (!o.noJoint) { g.fillStyle = `rgba(${shade(base, -80)},.7)`; const j = rr() * (vert ? h : w); if (vert) g.fillRect(i * bw, j, bw, 2); else g.fillRect(j, i * bw, 2, bw); } }
  }, rep);
}
function noiseTex(c, rep, base, amp = 24, n = 2200, sz = 3) {
  return c.ctex(256, 256, (g, w, h) => { g.fillStyle = `rgb(${base})`; g.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${shade(base, (rr() - .5) * amp * 2)},.6)`; g.fillRect(rr() * w, rr() * h, 1 + rr() * sz, 1 + rr() * sz); } }, rep);
}
const at3 = (o, x, y, z) => { o.position.set(x, y, z); return o; };
function person(c, o = {}) {
  const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const inner = new THREE.Group(); inner.scale.setScalar(o.s || 1); g.add(inner);
  const skin = M(o.skin ?? 0xf6d2b0, { r: .75 }), top = M(o.top ?? 0xe9e3d3, { r: .85, map: o.topMap || null }), bot = M(o.bot ?? 0x7b8fa6, { r: .85 }), hairM = M(o.hair ?? 0x1c1815, { r: .9 });
  let hip = .8;
  if (o.sit) { hip = .46; for (const k of [-1, 1]) { inner.add(at(box(.14, .14, .42, bot), k * .085, hip + .02, .2)); inner.add(at(box(.13, .44, .14, bot), k * .085, .24, .38)); inner.add(at(box(.15, .07, .22, M(o.shoe ?? 0x2b2b2b, { r: .6 })), k * .085, .035, .44)); } }
  else if (o.skirt) { inner.add(at(cyl(.17, .27, .46, M(o.skirt, { r: .85 }), 16), 0, .62, 0)); for (const k of [-1, 1]) { inner.add(at(box(.1, .42, .1, M(o.sock ?? 0xffffff, { r: .8 })), k * .085, .25, 0)); inner.add(at(box(.14, .08, .22, M(o.shoe ?? 0xe53935, { r: .6 })), k * .085, .04, .04)); } }
  else for (const k of [-1, 1]) { inner.add(at(box(.15, .74, .17, bot), k * .085, .45, 0)); inner.add(at(box(.16, .08, .25, M(o.shoe ?? 0xf5f5f5, { r: .6 })), k * .085, .04, .04)); }
  inner.add(at(cyl(.16, .21, .62, top, 16), 0, hip + .31, 0));
  if (o.buttons) for (let i = 0; i < 3; i++) inner.add(at(sph(.022, M(0xffd54f, { r: .3, m: .4 }), 8), 0, hip + .2 + i * .14, .2 - i * .012));
  if (o.collar) { const cl = at(box(.12, .14, .03, M(o.collar, { r: .6 })), 0, hip + .54, .165); cl.rotation.z = Math.PI / 4; inner.add(cl); }
  inner.add(at(cyl(.06, .06, .1, skin, 8), 0, hip + .66, 0));
  const head = new THREE.Group(); head.position.y = hip + .84; inner.add(head);
  head.add(sph(.17, skin, 18));
  const cap = new THREE.Mesh(new THREE.SphereGeometry(.179, 18, 10, 0, Math.PI * 2, 0, o.bob ? 1.75 : 1.25), hairM); cap.rotation.x = -.28; head.add(cap);
  if (o.bob) head.add(at(box(.38, .2, .2, hairM), 0, -.06, -.07));
  if (o.pony) { head.add(at(sph(.08, hairM, 10), 0, .06, -.2)); const pt = at(cyl(.05, .02, .26, hairM, 8), 0, -.08, -.26); pt.rotation.x = .3; head.add(pt); head.add(at(sph(.03, M(o.pony, { r: .6 }), 8), 0, .07, -.25)); }
  if (o.grey) { for (const k of [-1, 1]) head.add(at(sph(.07, M(0xdedede, { r: .9 }), 10), k * .15, -.02, -.02)); }
  if (o.beard) { const bm = M(o.beard, { r: .9 }); for (const k of [-1, 1]) { const ms = at(box(.09, .022, .025, bm), k * .045, -.06, .16); ms.rotation.z = k * -.25; head.add(ms); } }
  if (o.glasses) { const gm = M(0x3e2723, { r: .4 }); for (const k of [-1, 1]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(.04, .007, 6, 16), gm); ring.position.set(k * .06, .005, .165); head.add(ring); } head.add(at(box(.04, .007, .007, gm), 0, .005, .17)); }
  if (o.sleep) for (const k of [-1, 1]) head.add(at(box(.05, .012, .01, M(0x212121)), k * .06, 0, .163));
  else for (const k of [-1, 1]) head.add(at(sph(.022, M(0x212121, { r: .4 }), 8), k * .06, 0, .155));
  const eyeOpen = o.sleep ? at(sph(.02, M(0x212121, { r: .4 }), 8), .06, .004, .158) : null; if (eyeOpen) { eyeOpen.visible = false; head.add(eyeOpen); }
  for (const k of [-1, 1]) head.add(at(sph(.024, M(0xff9e80, { r: .9 }), 8), k * .1, -.05, .13));
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(.035, .01, 6, 10, Math.PI), M(0xb71c1c)); mouth.position.set(0, -.075, .155); mouth.rotation.z = Math.PI; head.add(mouth);
  if (o.cap) { const cm = M(o.cap, { r: .6 }); const crown = at(cyl(.2, .18, .1, cm, 20), 0, .17, -.01); head.add(crown); const top2 = at(cyl(.215, .2, .03, cm, 20), 0, .23, -.01); head.add(top2); const band = at(cyl(.182, .182, .035, M(0xffc107, { r: .3, m: .3 }), 20), 0, .14, -.01); head.add(band); const brim = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .015, 16, 1, false, -Math.PI / 2, Math.PI), M(0x111111, { r: .3 })); brim.position.set(0, .13, .1); brim.rotation.x = .18; head.add(brim); head.add(at(sph(.025, M(0xffd54f, { r: .3, m: .4 }), 8), 0, .19, .19)); }
  const party = null;
  const arms = [-1, 1].map(k => { const p = new THREE.Group(); p.position.set(k * .23, hip + .56, 0); inner.add(p); p.add(at(box(.1, .5, .11, top), 0, -.24, 0)); p.add(at(sph(.055, skin, 10), 0, -.51, 0)); return p; });
  return { g, arms, head, mouth, inner, eyeOpen, party };
}
function grassTuft(c, col = 0x7c8f3a) { const { THREE, M } = c; const g = new THREE.Group(); const m = M(col, { r: .9, side: THREE.DoubleSide }); for (let i = 0; i < 5; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(.06, .35 + rr() * .2), m); p.position.set((rr() - .5) * .2, .17, (rr() - .5) * .2); p.rotation.set((rr() - .5) * .4, rr() * 3, (rr() - .5) * .5); g.add(p); } return g; }
function mountainRing(c, r, hgt, cols, seed, alphaTop = 1, dots = ['rgba(60,110,50,.35)', 'rgba(90,140,60,.35)', 'rgba(40,80,40,.3)', 'rgba(110,150,80,.3)']) {
  const { THREE } = c; SEED = seed;
  const tex = c.ctex(2048, 256, (g, w, h) => { g.clearRect(0, 0, w, h); const N = 90; const pts = []; for (let i = 0; i <= N; i++) { const x = i / N * w; const y = h * (.28 + .32 * Math.abs(Math.sin(i * .37 + seed)) + .14 * Math.sin(i * 1.3 + seed * 2) + .06 * rr()); pts.push([x, y]); } pts[N][1] = pts[0][1];
    const gr = g.createLinearGradient(0, 0, 0, h); cols.forEach((cc, i) => gr.addColorStop(i / (cols.length - 1), cc)); g.fillStyle = gr; g.beginPath(); g.moveTo(0, h); pts.forEach(([x, y]) => g.lineTo(x, y)); g.lineTo(w, h); g.closePath(); g.fill();
    for (let i = 0; i < 900; i++) { const x = rr() * w; const k = Math.min(N, Math.round(x / w * N)); const top = pts[k][1]; const y = top + 6 + rr() * (h - top); g.fillStyle = dots[i % 4]; g.beginPath(); g.arc(x, y, 2 + rr() * 5, 0, 7); g.fill(); } });
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, hgt, 64, 1, true), new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.BackSide, depthWrite: false, opacity: alphaTop, fog: false }));
  m.renderOrder = -1; return m;
}
/* ---------- 기차 (바깥 모습) — 앞이 -x, 바닥 y=0, 레일 윗면 y=-1.1 ---------- */
/* ---------- 바위·동굴 ---------- */
const nz3 = (x, y, z) => Math.sin(x * 1.7 + y * .3) * Math.cos(z * 1.3 - x * .4) * .5 + Math.sin(y * 2.3 + z * .9) * .3 + Math.sin(x * 3.1 - z * 2.7 + y) * .2;
function boulder(c, s, m, seed = 1) { const { THREE } = c; const geo = new THREE.IcosahedronGeometry(s, 1); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const k = 1 + .22 * nz3(x * 3 + seed, y * 3, z * 3 - seed); p.setXYZ(i, x * k, y * k * .75, z * k); } geo.computeVertexNormals(); return new THREE.Mesh(geo, m); }
function roundTree(c, h, rad, col, trunkCol = 0x5d4037) { const { THREE, M, cyl, at } = c; const g = new THREE.Group(); g.add(at(cyl(rad * .12, rad * .16, h * .45, M(trunkCol, { r: .9 }), 7), 0, h * .22, 0)); const lm = M(col, { r: .85 }); for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(rad * (.62 + rr() * .3), 1), lm); b.position.set((rr() - .5) * rad * .8, h * .55 + rr() * h * .3, (rr() - .5) * rad * .8); g.add(b); } return g; }
function house(c, w, d, wallM, roofM, o = {}) { const { THREE, box, at } = c; const h = new THREE.Group(); h.add(at(box(w, 1.9, d, wallM), 0, .95, 0)); const rf = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * .78, 1.1, 4), roofM); rf.rotation.y = Math.PI / 4; rf.scale.set(w / Math.max(w, d), 1, d / Math.max(w, d)); rf.position.y = 2.45; h.add(rf); if (o.winM) for (const k of [-.45, .45]) h.add(at(box(.5, .5, .02, o.winM), k * w * .7, 1.1, d / 2 + .02)); return h; }
const HITM = { m: null }; function hit(c, g, w, h, d, x = 0, y = 0, z = 0) { if (!HITM.m) HITM.m = new c.THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }); const m = new c.THREE.Mesh(new c.THREE.BoxGeometry(w, h, d), HITM.m); m.position.set(x, y, z); g.add(m); return m; }
/* ---------- 하늘 · 눈 ---------- */
function skySphere(c, tex, r = 56) { const { THREE } = c; const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 24), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, depthWrite: false, fog: false })); m.renderOrder = -2; return m; }
function skyWinter(c) {
  return c.ctex(1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h * .5); gr.addColorStop(0, '#3f7fd0'); gr.addColorStop(.6, '#8fbde8'); gr.addColorStop(1, '#e4f0f8'); g.fillStyle = gr; g.fillRect(0, 0, w, h * .5);
    const lg = g.createLinearGradient(0, h * .5, 0, h); lg.addColorStop(0, '#eef4f8'); lg.addColorStop(.1, '#dfe8ee'); lg.addColorStop(1, '#c9d5dc'); g.fillStyle = lg; g.fillRect(0, h * .5, w, h * .5);
    for (let i = 0; i < 22; i++) { const x = rr() * w, y = h * (.08 + rr() * .3); for (let j = 0; j < 4; j++) { g.fillStyle = `rgba(255,255,255,${.3 + rr() * .3})`; g.beginPath(); g.ellipse(x + (rr() - .5) * 70, y + (rr() - .5) * 8, 26 + rr() * 50, 6 + rr() * 9, 0, 0, 7); g.fill(); } }
    const sg = g.createRadialGradient(w * .6, h * .28, 0, w * .6, h * .28, 70); sg.addColorStop(0, 'rgba(255,255,245,1)'); sg.addColorStop(.25, 'rgba(255,250,220,.7)'); sg.addColorStop(1, 'rgba(255,250,220,0)'); g.fillStyle = sg; g.fillRect(0, 0, w, h * .5); });
}
function snowTex(c, rep) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#f3f7fa'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2200; i++) { g.fillStyle = `rgba(${rr() < .5 ? '170,190,210' : '255,255,255'},${.15 + rr() * .3})`; g.fillRect(rr() * w, rr() * h, 2, 2); } for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(190,205,222,.18)'; g.beginPath(); g.ellipse(rr() * w, rr() * h, 20 + rr() * 30, 6 + rr() * 8, rr() * 3, 0, 7); g.fill(); } }, rep); }
const SV = (vb, w, inner, bg = '#fffdf6') => `<svg viewBox="${vb}" width="${w}" style="max-width:100%;display:block;margin:6px auto;background:${bg};border-radius:10px">${inner}</svg>`;
/* ---------- 벽·바닥 무늬 ---------- */
function brickTex(c, rep, base = [150, 70, 52]) {
  return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#b9b2a6'; g.fillRect(0, 0, w, h); const bh = 16, bw = 48;
    for (let y = 0, r = 0; y < h; y += bh, r++) for (let x = (r % 2) * -bw / 2; x < w; x += bw) { g.fillStyle = `rgb(${shade(base, (rr() - .5) * 40)})`; g.fillRect(x + 2, y + 2, bw - 4, bh - 4); g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(x + 2, y + bh - 5, bw - 4, 3); } }, rep);
}
function tileTex(c, rep, a = '#d9dcd8', b = '#cfd3cf', line = 'rgba(120,130,125,.5)') {
  return c.ctex(256, 256, (g, w, h) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? a : b; g.fillRect(x * 64, y * 64, 64, 64); }
    for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(${rr() < .5 ? '90,100,95' : '255,255,255'},.12)`; g.fillRect(rr() * w, rr() * h, 2, 2); }
    g.strokeStyle = line; g.lineWidth = 2; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, h); g.moveTo(0, i * 64); g.lineTo(w, i * 64); g.stroke(); } }, rep);
}
function stoneTex(c, rep, base = [150, 146, 136]) {
  return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#6b6a62'; g.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { const x = rr() * w, y = rr() * h, r = 12 + rr() * 22; g.fillStyle = `rgb(${shade(base, (rr() - .5) * 40)})`; g.beginPath(); g.ellipse(x, y, r, r * (.6 + rr() * .4), rr() * 3, 0, 7); g.fill(); }
    for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rr() < .5 ? '60,60,50' : '235,235,228'},.15)`; g.fillRect(rr() * w, rr() * h, 2, 2); } }, rep);
}
function parquetTex(c, rep, base = [150, 104, 62]) { return c.ctex(256, 256, (g, w, h) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 2; x++) { const off = (y % 2) * 64; g.fillStyle = `rgb(${shade(base, (rr() - .5) * 34)})`; g.fillRect(x * 128 + off - (off ? 128 : 0), y * 32, 128, 32); g.fillStyle = `rgb(${shade(base, (rr() - .5) * 34)})`; g.fillRect(x * 128 + off, y * 32, 128, 32); }
  for (let i = 0; i < 300; i++) { g.strokeStyle = `rgba(80,50,25,${.08 + rr() * .1})`; g.beginPath(); const x = rr() * w, y = rr() * h; g.moveTo(x, y); g.lineTo(x + 20 + rr() * 40, y + (rr() - .5) * 2); g.stroke(); } g.strokeStyle = 'rgba(60,35,15,.45)'; g.lineWidth = 2; for (let y = 0; y <= 8; y++) { g.beginPath(); g.moveTo(0, y * 32); g.lineTo(w, y * 32); g.stroke(); } }, rep); }
/* ---------- 눈 덮인 바깥 ---------- */
function snowPine(c, h) { const { THREE, M, cyl, at } = c; const g = new THREE.Group(); g.add(at(cyl(h * .03, h * .05, h * .3, M(0x5d4037, { r: .9 }), 6), 0, h * .15, 0)); const gm = M(0x2f5a3a, { r: .85 }), sm2 = M(0xf6fafc, { r: .7 });
  for (let i = 0; i < 4; i++) { const r = h * (.3 - i * .06), y = h * (.25 + i * .18); const cn = new THREE.Mesh(new THREE.ConeGeometry(r, h * .3, 9), gm); cn.position.y = y + h * .15; g.add(cn); const sn = new THREE.Mesh(new THREE.ConeGeometry(r * .82, h * .12, 9), sm2); sn.position.y = y + h * .24; g.add(sn); } return g; }
function bareTree(c, h) { const { THREE, M } = c; const g = new THREE.Group(); const bm = M(0x5a4636, { r: .9 }), sm2 = M(0xf4f8fb, { r: .7 });
  const branch = (p, d, len, r, lv) => { const q = p.clone().add(d.clone().multiplyScalar(len)); g.add(rod(c, p.toArray(), q.toArray(), r, bm, 5, r * .7)); if (lv > 0 && d.y > .2) { const sn = rod(c, [p.x, p.y + r, p.z], [q.x, q.y + r * .7, q.z], r * .55, sm2, 4); g.add(sn); } if (lv <= 0) return; for (let i = 0; i < 3; i++) { const nd = d.clone().add(new THREE.Vector3((rr() - .5) * 1.4, .35 + rr() * .4, (rr() - .5) * 1.4)).normalize(); branch(q, nd, len * .68, r * .62, lv - 1); } };
  branch(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 1, 0), h * .38, h * .03, 3); return g; }
/* 붉은 벽돌 학교 건물 (바깥) — 앞면 +z, 바닥 y=0 */
function schoolBlock(c, w, h, d, o = {}) { const { THREE, M, box, at } = c; const g = new THREE.Group(); const bt = brickTex(c, [w / 2.5, h / 2.5]);
  g.add(at(box(w, h, d, M(0xffffff, { r: .9, map: bt })), 0, h / 2, 0)); const roofM = M(0x4a5560, { r: .8 }), snM = M(0xf5f9fb, { r: .7 });
  const rf = new THREE.Mesh(new THREE.CylinderGeometry(.01, d * .62, w + .4, 4, 1), roofM); rf.rotation.z = Math.PI / 2; rf.rotation.x = Math.PI / 4; rf.scale.set(1, 1, .5); rf.position.y = h + d * .2; g.add(rf);
  const sn = new THREE.Mesh(new THREE.CylinderGeometry(.01, d * .64, w + .5, 4, 1), snM); sn.rotation.z = Math.PI / 2; sn.rotation.x = Math.PI / 4; sn.scale.set(1, 1, .44); sn.position.y = h + d * .23; g.add(sn);
  const wm = M(0x9fc4dc, { r: .15, e: o.lit ? 0x3a3010 : 0x000000, ei: .4 }), fm = M(0xf2ece0, { r: .6 }); const rows = o.rows || 2;
  for (let r = 0; r < rows; r++) for (let x = -w / 2 + 1.2; x < w / 2 - .6; x += 2.2) { const y = 1.4 + r * (h - 1.2) / rows; g.add(at(box(1.25, 1.5, .06, fm), x, y, d / 2 + .02)); g.add(at(box(1.05, 1.3, .07, wm), x, y, d / 2 + .03)); g.add(at(box(1.3, .1, .2, snM), x, y - .78, d / 2 + .08)); }
  return g; }
/* 시계판 그림 (바깥에서 보는 시계, 바늘까지) */
function clockFace(g, w, h, hh, mm, o = {}) { const cx = w / 2, cy = h / 2, R = w * .47, ink = o.ink || '#2b2b2b'; g.fillStyle = o.bg || '#f6efdc'; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill(); g.strokeStyle = ink; g.lineWidth = w * .03; g.stroke();
  const RN = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']; g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${w * .085}px serif`;
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.fillText(RN[i], cx + Math.sin(a) * R * .76, cy - Math.cos(a) * R * .76); }
  for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2; const r0 = R * (i % 5 ? .93 : .88); g.lineWidth = i % 5 ? w * .006 : w * .014; g.beginPath(); g.moveTo(cx + Math.sin(a) * r0, cy - Math.cos(a) * r0); g.lineTo(cx + Math.sin(a) * R * .97, cy - Math.cos(a) * R * .97); g.stroke(); }
  if (hh !== undefined) { const ha = ((hh % 12) + mm / 60) / 12 * Math.PI * 2, ma = mm / 60 * Math.PI * 2; g.lineCap = 'round'; g.lineWidth = w * .035; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(ha) * R * .5, cy - Math.cos(ha) * R * .5); g.stroke(); g.lineWidth = w * .022; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(ma) * R * .8, cy - Math.cos(ma) * R * .8); g.stroke(); g.beginPath(); g.arc(cx, cy, w * .03, 0, 7); g.fill(); } }
/* 시계탑 (바깥) — 바닥 y=0, 앞(+z)에 종지기 문 */
function towerOut(c, o = {}) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const bt = brickTex(c, [2, 7]); const W = 6.4, H = 14;
  g.add(at(box(W, H, W, M(0xffffff, { r: .9, map: bt })), 0, H / 2, 0)); const trim = M(0xefe6d2, { r: .7 });
  for (const y of [H, H - 4.2]) g.add(at(box(W + .3, .3, W + .3, trim), 0, y, 0));
  const ft = c.ctex(256, 256, (gg, w, h) => clockFace(gg, w, h, 3, 14)); const fm = new THREE.MeshBasicMaterial({ map: ft });
  for (let k = 0; k < 4; k++) { const f = new THREE.Mesh(new THREE.CircleGeometry(1.15, 40), fm); const a = k * Math.PI / 2; f.position.set(Math.sin(a) * (W / 2 + .03), H - 2.1, Math.cos(a) * (W / 2 + .03)); f.rotation.y = a; g.add(f); }
  const bf = new THREE.Group(); bf.position.y = H + .15; g.add(bf); for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) bf.add(at(box(1.0, 3.4, 1.0, M(0xffffff, { r: .9, map: bt })), x * (W / 2 - .5), 1.7, z * (W / 2 - .5)));
  bf.add(at(box(W + .2, .5, W + .2, trim), 0, 3.55, 0)); const rf = new THREE.Mesh(new THREE.ConeGeometry(W * .78, 3.6, 4), M(0x3f4a54, { r: .8 })); rf.rotation.y = Math.PI / 4; rf.position.y = 5.6; bf.add(rf); const sn = new THREE.Mesh(new THREE.ConeGeometry(W * .7, 2.8, 4), M(0xf5f9fb, { r: .7 })); sn.rotation.y = Math.PI / 4; sn.position.y = 5.95; bf.add(sn);
  bf.add(at(box(W - .6, .2, W - .6, M(0x5d4037)), 0, .1, 0)); const bl = bell(c, .75, M(0xb8862e, { r: .35, m: .5 })); bl.position.y = 1.4; bf.add(bl);
  if (o.ghost) { const gh = jackDoll(c); gh.g.position.set(.6, .2, W / 2 - .45); gh.g.scale.setScalar(o.gs || 1.1); gh.arm.rotation.x = -1.0; bf.add(gh.g); const fr = sprite(c, glowTex(c, '235,245,255'), 2.2, .35, false); fr.position.set(.6, 1.3, W / 2 - .3); bf.add(fr); }
  return g; }
/* ---------- 시계탑 속 ---------- */
function gear(c, R, n, th, m, hole = .25) { const { THREE } = c; const sh = new THREE.Shape(); const t = Math.min(R * .16, .09), s = Math.PI * 2 / n;
  for (let i = 0; i < n; i++) { const a = i * s; const P = (r, b) => [Math.cos(b) * r, Math.sin(b) * r]; const pts = [P(R, a), P(R + t, a + s * .22), P(R + t, a + s * .5), P(R, a + s * .72)]; pts.forEach(([x, y], k) => (i === 0 && k === 0) ? sh.moveTo(x, y) : sh.lineTo(x, y)); }
  sh.closePath(); const hp = new THREE.Path(); hp.absarc(0, 0, R * hole, 0, Math.PI * 2, true); sh.holes.push(hp);
  if (R > .25) for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4; const p = new THREE.Path(); p.absarc(Math.cos(a) * R * .6, Math.sin(a) * R * .6, R * .2, 0, Math.PI * 2, true); sh.holes.push(p); }
  const geo = new THREE.ExtrudeGeometry(sh, { depth: th, bevelEnabled: false, curveSegments: 6 }); geo.translate(0, 0, -th / 2); return new THREE.Mesh(geo, m); }
function bell(c, r, m) { const { THREE } = c; const P = [[0, 1.05], [.22, 1.04], [.32, .98], [.36, .85], [.37, .65], [.41, .42], [.5, .22], [.6, .08], [.66, 0], [.6, .03], [.5, .12], [.42, .3], [.34, .6], [.3, .9], [0, .95]].map(([x, y]) => new THREE.Vector2(x * r / .66, y * r / .66 * .95));
  const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.LatheGeometry(P, 32), m); b.material.side = THREE.DoubleSide; g.add(b); g.add(at3(c.sph(r * .12, c.M(0x6d5530, { r: .5, m: .4 }), 10), 0, r * .18, 0)); return g; }
/* 종지기 인형 ‘솔이’ (하얀 나무 자동 인형, 망치를 든 팔) */
function jackDoll(c) { const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const wh = M(0xf4efe4, { r: .55 }), bl = M(0x2c5aa0, { r: .5 }), rd = M(0xc62828, { r: .5 }), dk = M(0x3e2723, { r: .6 });
  g.add(at(cyl(.32, .34, .12, dk, 18), 0, .06, 0)); g.add(at(cyl(.2, .28, .7, wh, 16), 0, .47, 0)); g.add(at(cyl(.21, .21, .08, bl, 16), 0, .62, 0));
  const head = new THREE.Group(); head.position.y = 1.02; g.add(head); head.add(sph(.18, wh, 16)); head.add(at(new THREE.Mesh(new THREE.ConeGeometry(.2, .32, 14), bl), 0, .22, 0)); head.add(at(sph(.04, rd, 8), 0, .4, 0));
  for (const k of [-1, 1]) { head.add(at(sph(.022, dk, 8), k * .06, .02, .16)); head.add(at(sph(.03, M(0xf48fb1, { r: .8 }), 8), k * .1, -.04, .13)); } const mo = new THREE.Mesh(new THREE.TorusGeometry(.04, .01, 6, 10, Math.PI), rd); mo.rotation.z = Math.PI; mo.position.set(0, -.06, .16); head.add(mo);
  g.add(at(cyl(.06, .06, .1, wh, 8), 0, .86, 0)); const armL = new THREE.Group(); armL.position.set(-.24, .74, 0); g.add(armL); armL.add(at(box(.08, .34, .08, wh), 0, -.15, 0));
  const arm = new THREE.Group(); arm.position.set(.24, .74, 0); g.add(arm); arm.add(at(box(.08, .08, .36, wh), 0, 0, .16)); const hm = new THREE.Group(); hm.position.z = .34; arm.add(hm); hm.add(at(cyl(.02, .02, .4, dk, 6), 0, .16, 0)); hm.add(at(box(.18, .1, .1, M(0x8d8d8d, { m: .4, r: .4 })), 0, .36, 0));
  return { g, arm, head }; }
/* 계단 (앞이 +z 방향으로 내려와요) */
function stairs(c, w, n, rise, run, m, sm2) { const { THREE, box, at } = c; const g = new THREE.Group(); for (let i = 0; i < n; i++) { g.add(at(box(w, rise * (i + 1), run, m), 0, rise * (i + 1) / 2, -i * run)); if (sm2) g.add(at(box(w + .02, .03, run * .98, sm2), 0, rise * (i + 1) + .015, -i * run)); } return g; }
function railing(c, len, h, m, n) { const { THREE, box, at } = c; const g = new THREE.Group(); g.add(at(box(len, .08, .1, m), 0, h, 0)); const k = n || Math.max(2, Math.round(len / .35)); for (let i = 0; i <= k; i++) g.add(at(box(.04, h, .04, m), -len / 2 + len * i / k, h / 2, 0)); return g; }
function frameBox(c, w, h, tex, fcol = 0x6d4c41) { const { THREE, M, box, at } = c; const g = new THREE.Group(); g.add(at(box(w + .1, h + .1, .04, M(fcol, { r: .6 })), 0, 0, 0)); const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), M(0xffffff, { r: .85, map: tex })); p.position.z = .025; g.add(p); return g; }
function trophy(c, col, s = 1) { const { THREE, M, cyl, at } = c; const g = new THREE.Group(); const m = M(col, { r: .3, m: .4 }); g.add(at(cyl(.08 * s, .1 * s, .05 * s, M(0x3e2723), 10), 0, .025 * s, 0)); g.add(at(cyl(.02 * s, .03 * s, .12 * s, m, 8), 0, .1 * s, 0));
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(.09 * s, .04 * s, .14 * s, 14, 1, true), m); cup.material.side = THREE.DoubleSide; cup.position.y = .23 * s; g.add(cup); for (const k of [-1, 1]) { const h = new THREE.Mesh(new THREE.TorusGeometry(.04 * s, .008 * s, 5, 10), m); h.position.set(k * .1 * s, .24 * s, 0); h.rotation.y = Math.PI / 2; g.add(h); } return g; }
/* 과학실 실험대 (검은 상판·개수대) */
function labBench(c, w = 2.2, d = 1.1) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const wd = M(0xffffff, { r: .8, map: plankTex(c, [1, 1], [160, 112, 70]) });
  g.add(at(box(w, .78, d, wd), 0, .39, 0)); g.add(at(box(w + .06, .05, d + .06, M(0x263238, { r: .4 })), 0, .8, 0)); g.add(at(box(.36, .02, .3, M(0x90a4ae, { m: .4, r: .3 })), w / 2 - .32, .82, 0)); g.add(rod(c, [w / 2 - .32, .82, -.2], [w / 2 - .32, 1.05, -.2], .015, M(0xb0bec5, { m: .5 })));
  g.add(rod(c, [w / 2 - .32, 1.05, -.2], [w / 2 - .32, 1.05, -.05], .015, M(0xb0bec5, { m: .5 }))); for (let i = 0; i < 4; i++) g.add(at(box(.02, .3, .02, M(0x5d4037)), -w / 2 + .3 + i * (w - .6) / 3, .4, d / 2 + .01)); return g; }
function stool(c) { const { THREE, M, cyl, at } = c; const g = new THREE.Group(); g.add(at(cyl(.17, .17, .05, M(0x8d6e63), 14), 0, .6, 0)); for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + .4; g.add(rod(c, [Math.cos(a) * .1, .58, Math.sin(a) * .1], [Math.cos(a) * .17, 0, Math.sin(a) * .17], .015, M(0x455a64))); } return g; }
function skeleton(c) { const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const b = M(0xf3eedf, { r: .6 }); g.add(at(cyl(.2, .22, .04, M(0x455a64), 14), 0, .02, 0)); g.add(rod(c, [0, 0, 0], [0, 1.8, -.02], .015, M(0x455a64)));
  g.add(at(sph(.12, b, 12), 0, 1.62, .02)); g.add(at(new THREE.Mesh(new THREE.ConeGeometry(.08, .2, 12), M(0xec407a, { r: .6 })), 0, 1.82, .02)); for (let i = 0; i < 10; i++) g.add(at(box(.06, .04, .05, b), 0, 1.45 - i * .05, -.03)); for (let i = 0; i < 6; i++) { const rb = new THREE.Mesh(new THREE.TorusGeometry(.13 - i * .006, .012, 4, 16, Math.PI * 1.6), b); rb.rotation.set(Math.PI / 2, 0, -Math.PI * .3); rb.position.set(0, 1.4 - i * .055, .0); g.add(rb); }
  g.add(at(box(.3, .1, .12, b), 0, .95, 0)); for (const k of [-1, 1]) { g.add(rod(c, [k * .1, .92, 0], [k * .11, .5, 0], .022, b)); g.add(rod(c, [k * .11, .5, 0], [k * .11, .1, 0], .02, b)); g.add(rod(c, [k * .18, 1.42, 0], [k * .24, 1.1, 0], .018, b)); g.add(rod(c, [k * .24, 1.1, 0], [k * .26, .82, .05], .016, b)); } return g; }
function sundial(c) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const sm2 = M(0xc9c2b4, { r: .9 }); g.add(at(cyl(.45, .55, .9, sm2, 8), 0, .45, 0)); g.add(at(cyl(.62, .62, .06, M(0xb08d57, { r: .4, m: .4 }), 32), 0, .93, 0));
  const gn = new THREE.Mesh(new THREE.BufferGeometry(), M(0x6d5a3a, { m: .4, r: .4, side: THREE.DoubleSide })); gn.geometry.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, .45, 0, 0, -.1, 0, .5, -.1], 3)); gn.geometry.computeVertexNormals(); gn.position.y = .96; g.add(gn); return g; }
function plantBag(c, leaves) { const { THREE, M, cyl, sph, at } = c; const g = new THREE.Group(); g.add(at(cyl(.12, .09, .18, M(0xc0663a, { r: .8 }), 12), 0, .09, 0)); g.add(rod(c, [0, .18, 0], [0, .52, 0], .012, M(0x7cb342)));
  if (leaves) { for (let i = 0; i < 8; i++) { const a = i * 2.3; const lf = sph(.06, M(0x558b2f, { r: .7 }), 8); lf.scale.set(1.4, .35, .7); lf.position.set(Math.cos(a) * .07, .24 + i * .035, Math.sin(a) * .07); lf.rotation.y = a; g.add(lf); } for (let i = 0; i < 3; i++) g.add(at(sph(.025, M(0xec407a), 6), Math.cos(i * 2) * .05, .4 + i * .04, Math.sin(i * 2) * .05)); }
  const bag = new THREE.Mesh(new THREE.SphereGeometry(.16, 14, 10, 0, Math.PI * 2, 0, Math.PI * .62), M(0xe3f2fd, { t: true, op: .32, r: .1, side: THREE.DoubleSide })); bag.material.depthWrite = false; bag.scale.set(1, 2.2, 1); bag.position.y = .2; g.add(bag);
  if (leaves) for (let i = 0; i < 26; i++) { const a = rr() * 6.28, y = .2 + rr() * .32; const d = at(sph(.008, M(0xffffff, { t: true, op: .8, r: .05 }), 5), Math.cos(a) * .13 * (1 - (y - .2) * .8), y, Math.sin(a) * .13 * (1 - (y - .2) * .8)); g.add(d); }
  return g; }
function mcyl(c, lv) { const { THREE, M, cyl, at } = c; const g = new THREE.Group(); const gl = M(0xe0f2f1, { t: true, op: .3, r: .05 }); gl.depthWrite = false; g.add(at(cyl(.045, .045, .36, gl, 12), 0, .2, 0)); g.add(at(cyl(.07, .07, .02, M(0x90a4ae), 12), 0, .01, 0)); g.add(at(cyl(.04, .04, .32 * lv, M(0x81d4fa, { t: true, op: .7, r: .1 }), 12), 0, .03 + .16 * lv, 0)); return g; }
/* ---------- 카메라 직접 다루기 (엔진은 onFrame 바로 전에 S로 카메라를 놓아요) ---------- */
function heroesOf(r) { const sc = r.P && r.P.parent; if (!sc || !sc.isScene) return []; if (!r._hs) r._hs = sc.children.filter(o => o.isGroup && (o.userData.legs || (o.children[0] && o.children[0].material && o.children[0].material.alphaTest > 0))); return r._hs; }
/* cam = {x,z,yaw,pitch} 이면 그 자리·방향으로 (연출), lift = 눈높이에 더할 높이 */
function camApply(r, a, cam, lift = 0) {
  const S = a.S, hasS = S && typeof S.x === 'number', C = r.camR; const third = heroesOf(r).some(h => h.visible);
  if (cam) { r.cam = { x: cam.x, z: cam.z, yaw: cam.yaw, pitch: cam.pitch, y: 1.45 + lift }; if (hasS) { S.x = cam.x; S.z = cam.z; S.yaw = cam.yaw; S.pitch = cam.pitch; } if (C && !third) { C.position.x = cam.x; C.position.z = cam.z; C.rotation.set(cam.pitch, cam.yaw, 0); } }
  else r.cam = undefined;
  if (lift) { if (C) C.position.y += lift; for (const h of heroesOf(r)) if (h.visible) h.position.y += lift; }
}
/* 눈앞을 까맣게 덮는 막 (사다리 올라갈 때 잠깐) */
function fader(c) { const { THREE } = c; const m = new THREE.Mesh(new THREE.SphereGeometry(.3, 12, 8), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0, side: THREE.BackSide, depthTest: false, depthWrite: false, fog: false })); m.renderOrder = 999; m.visible = false; return m; }
function fadeTo(r, op) { const f = r.fade; if (!f) return; f.material.opacity = op; f.visible = op > .01; if (r.camR) f.position.copy(r.camR.position); }
/* ---------- 동판 (둥근 개교 기념 동판, 조각 3개) ---------- */
const PLATE = [
  { k: 'plA', h0: 0, h1: 4, nums: [[1, '1']], txt: ['솔빛 보통학교와'] },
  { k: 'plB', h0: 4, h1: 8, nums: [[5, '9'], [7, '2']], txt: ['종지기 솔이가', '태어난 해'] },
  { k: 'plC', h0: 8, h1: 12, nums: [[10, '6']], txt: ['12시부터', '시곗바늘 방향으로'] },
];
function plateSVG(have, w = 300) {
  const cx = 160, cy = 160, R = 138; const pt = (hr, r) => [cx + Math.sin(hr / 12 * Math.PI * 2) * r, cy - Math.cos(hr / 12 * Math.PI * 2) * r];
  let s = `<defs><radialGradient id="brz" cx="45%" cy="40%" r="70%"><stop offset="0" stop-color="#e0a463"/><stop offset=".6" stop-color="#b0712f"/><stop offset="1" stop-color="#7a4a1c"/></radialGradient></defs>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#bbb" stroke-width="2" stroke-dasharray="6 6"/>`;
  for (const p of PLATE) { if (!have.includes(p.k)) continue; const [x0, y0] = pt(p.h0, R), [x1, y1] = pt(p.h1, R);
    s += `<path d="M${cx},${cy} L${x0.toFixed(1)},${y0.toFixed(1)} A${R},${R} 0 0 1 ${x1.toFixed(1)},${y1.toFixed(1)} Z" fill="url(#brz)" stroke="#5d3a1a" stroke-width="3" stroke-linejoin="round"/>`;
    for (let h = p.h0; h <= p.h1; h++) { const [a0, b0] = pt(h, R * .9), [a1, b1] = pt(h, R * .98); s += `<line x1="${a0.toFixed(1)}" y1="${b0.toFixed(1)}" x2="${a1.toFixed(1)}" y2="${b1.toFixed(1)}" stroke="#4e2c10" stroke-width="${h % 3 ? 2 : 4}"/>`; }
    if (p.h0 === 0) { const [sx, sy] = pt(0, R * .8); s += `<text x="${sx}" y="${sy + 9}" font-size="24" text-anchor="middle" fill="#4e2c10">★</text>`; }
    for (const [h, n] of p.nums) { const [x, y] = pt(h, R * .74); s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="19" fill="#f3d39a" stroke="#4e2c10" stroke-width="2"/><text x="${x.toFixed(1)}" y="${(y + 10).toFixed(1)}" font-size="28" text-anchor="middle" fill="#3e2410" font-weight="bold">${n}</text>`; }
    const mid = (p.h0 + p.h1) / 2; const [tx, ty] = pt(mid, R * .42); p.txt.forEach((t, i) => { s += `<text x="${tx.toFixed(1)}" y="${(ty + i * 19 - (p.txt.length - 1) * 9 + 5).toFixed(1)}" font-size="15" text-anchor="middle" fill="#3e2410">${t}</text>`; }); }
  return SV('0 0 320 320', w, s, '#f7f1e3');
}
/* ---------- 눈 덮인 바깥 세상 (운동장·강당·관중) ---------- */
function playground(c, P0, o = {}) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group();
  const snowM = M(0xffffff, { r: .9, map: snowTex(c, [12, 12]) }); const gr = new THREE.Mesh(new THREE.PlaneGeometry(130, 130), snowM); gr.rotation.x = -Math.PI / 2; g.add(gr);
  const trk = new THREE.Mesh(new THREE.RingGeometry(9, 10.4, 48, 1), M(0xe8d9cf, { r: .9 })); trk.rotation.x = -Math.PI / 2; trk.scale.set(1.8, 1, 1); trk.position.set(P0[0], .02, P0[1]); g.add(trk);
  const crowd = []; const cols = [0xe53935, 0x1e88e5, 0xfdd835, 0x43a047, 0x8e24aa, 0xfb8c00, 0x6d4c41, 0x3949ab, 0xd81b60, 0x00897b];
  for (let i = 0; i < (o.n || 34); i++) { const a = rr() * Math.PI - Math.PI, rad = 3.2 + rr() * 4.5; const kid = rr() < .55; const p = person(c, { top: cols[i % 10], bot: 0x37474f, s: kid ? .75 : 1, hair: rr() < .3 ? 0x5d4037 : 0x1c1815, cap: rr() < .25 ? cols[(i + 3) % 10] : undefined }); p.g.position.set(P0[0] + Math.cos(a) * rad * 1.3, 0, P0[1] + 2.4 + Math.sin(a) * rad * .8); p.g.rotation.y = yawTo(o.look ? o.look[0] - p.g.position.x : 0, o.look ? o.look[1] - p.g.position.z : -1) + Math.PI; g.add(p.g); crowd.push(p); }
  /* 도착 무대와 현수막 */
  g.add(at(box(5, .6, 3.4, M(0x8d6e63, { r: .8 })), P0[0], .3, P0[1])); g.add(at(box(5.2, .08, 3.6, M(0xc62828, { r: .7 })), P0[0], .62, P0[1]));
  for (const k of [-1, 1]) g.add(at(cyl(.07, .07, 3.4, M(0xeeeeee), 8), P0[0] + k * 2.6, 1.7, P0[1] + 1.6));
  const bn = label(c, 5, .8, '🎓 졸업 축하해요! 제100회 솔빛초 졸업식', '#c62828', '#fff8e1', 20); bn.position.set(P0[0], 3.0, P0[1] + 1.62); bn.rotation.y = Math.PI; g.add(bn); const bn2 = bn.clone(); bn2.rotation.y = 0; bn2.position.z = P0[1] + 1.58; g.add(bn2);
  /* 흰 천막 두 개 */
  for (const k of [-1, 1]) { const t = new THREE.Group(); t.position.set(P0[0] + k * 8.5, 0, P0[1] + 3); g.add(t); t.add(at(new THREE.Mesh(new THREE.ConeGeometry(3.3, 1.4, 4), M(0xffffff, { r: .7 })), 0, 3.0, 0)); t.children[0].rotation.y = Math.PI / 4; for (const [x, z] of [[-1.9, -1.9], [1.9, -1.9], [-1.9, 1.9], [1.9, 1.9]]) t.add(at(cyl(.05, .05, 2.3, M(0x9e9e9e), 6), x, 1.15, z)); }
  /* 강당 (운동장 건너편) */
  const gym = new THREE.Group(); gym.position.set(P0[0] - 4, 0, P0[1] + 18); g.add(gym); gym.add(at(box(24, 9, 12, M(0xffffff, { r: .9, map: brickTex(c, [8, 3], [160, 82, 60]) })), 0, 4.5, 0));
  const arc = new THREE.Mesh(new THREE.CylinderGeometry(6.4, 6.4, 24.6, 28, 1, false, 0, Math.PI), M(0x5c6d7a, { r: .7 })); arc.rotation.z = Math.PI / 2; arc.scale.set(1, 1, .45); arc.position.y = 9; gym.add(arc); const arcS = new THREE.Mesh(new THREE.CylinderGeometry(6.45, 6.45, 24.7, 28, 1, false, .25, Math.PI - .5), M(0xf7fafc, { r: .7 })); arcS.rotation.z = Math.PI / 2; arcS.scale.set(1, 1, .46); arcS.position.y = 9.05; gym.add(arcS);
  const gl = label(c, 6, 1, '솔빛 강당', '#fff8e1', '#5d4037', 30); gl.position.set(0, 7.4, -6.02); gl.rotation.y = Math.PI; gym.add(gl);
  for (let i = 0; i < 4; i++) { const d = at(box(2, 2.6, .1, M(0x6d4c41, { r: .6 })), -6 + i * 4, 1.3, -6.02); gym.add(d); }
  /* 눈사람·소나무 */
  for (let i = 0; i < 22; i++) { const t = snowPine(c, 5 + rr() * 4); const a = rr() * Math.PI * 2, rad = 30 + rr() * 16; const pz = P0[1] + Math.sin(a) * rad; if (o.minZ !== undefined && pz < o.minZ) continue; t.position.set(P0[0] + Math.cos(a) * rad, 0, pz); g.add(t); }
  for (const [x, z, s] of o.snowmen || []) g.add(at(snowman(c, s), x, 0, z));
  return { g, crowd }; }
function snowman(c, s = 1) { const { THREE, M, sph, cyl, at } = c; const g = new THREE.Group(); const w = M(0xffffff, { r: .7 }); g.add(at(sph(.45 * s, w, 16), 0, .4 * s, 0)); g.add(at(sph(.32 * s, w, 16), 0, .98 * s, 0)); g.add(at(sph(.22 * s, w, 14), 0, 1.42 * s, 0));
  const bk = M(0x212121); for (const k of [-1, 1]) g.add(at(sph(.03 * s, bk, 6), k * .08 * s, 1.47 * s, .19 * s)); const nose = new THREE.Mesh(new THREE.ConeGeometry(.04 * s, .18 * s, 8), M(0xff7043)); nose.rotation.x = Math.PI / 2; nose.position.set(0, 1.42 * s, .27 * s); g.add(nose);
  g.add(at(cyl(.24 * s, .26 * s, .08 * s, M(0xc62828, { r: .7 }), 14), 0, 1.24 * s, 0)); const hat = at(cyl(.13 * s, .15 * s, .26 * s, M(0x1a237e), 12), 0, 1.72 * s, 0); g.add(hat); g.add(at(cyl(.22 * s, .22 * s, .03 * s, M(0x1a237e), 14), 0, 1.6 * s, 0)); return g; }
/* ================= 방 1: 중앙 현관 홀 ================= */
const PIE = [['선생님', 30, '#ef5350'], ['과학자', 25, '#42a5f5'], ['운동선수', 20, '#66bb6a'], ['요리사', 15, '#ffb300'], ['유튜버', 10, '#ab47bc']];
const pieSVG = () => { const cx = 170, cy = 185, R = 120; let a0 = -Math.PI / 2, s = '';
  for (const [n, p, col] of PIE) { const a1 = a0 + p / 100 * Math.PI * 2; const Q = a => [(cx + R * Math.cos(a)).toFixed(1), (cy + R * Math.sin(a)).toFixed(1)]; const [x0, y0] = Q(a0), [x1, y1] = Q(a1);
    s += `<path d="M${cx},${cy} L${x0},${y0} A${R},${R} 0 0 1 ${x1},${y1} Z" fill="${col}" stroke="#fff" stroke-width="3"/>`; const am = (a0 + a1) / 2, tx = cx + R * .62 * Math.cos(am), ty = cy + R * .62 * Math.sin(am);
    s += `<text x="${tx.toFixed(1)}" y="${(ty - 3).toFixed(1)}" font-size="15" text-anchor="middle" fill="#fff">${n}</text><text x="${tx.toFixed(1)}" y="${(ty + 16).toFixed(1)}" font-size="17" text-anchor="middle" fill="#fff" font-weight="bold">${p}%</text>`; a0 = a1; }
  return SV('0 0 540 330', 480, `<rect width="540" height="330" fill="#fffdf6"/><text x="270" y="34" font-size="21" text-anchor="middle" fill="#bf360c">🎓 6학년 3반 장래 희망 조사 (모두 20명)</text>${s}
  <g font-size="16" fill="#37474f">${PIE.map(([n, p, col], i) => `<rect x="336" y="${78 + i * 34}" width="20" height="20" rx="4" fill="${col}"/><text x="364" y="${94 + i * 34}">${n} ${p}%</text>`).join('')}</g>
  <text x="336" y="262" font-size="13" fill="#78909c">원그래프: 전체를 100 %로 보고</text><text x="336" y="280" font-size="13" fill="#78909c">부분의 비율을 부채꼴로 나타내요.</text>`); };
/* 백 년 사진 카드 (140×110) */
const PHOTO = {
  old: ['흑백 한복 졸업 사진', `<rect width="140" height="110" fill="#cfcfcf"/><path d="M14,44 L70,22 L126,44 Z" fill="#555"/><rect x="24" y="44" width="92" height="26" fill="#8a8a8a"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<circle cx="${22 + i * 16}" cy="74" r="5" fill="#333"/><path d="M${15 + i * 16},96 L${22 + i * 16},79 L${29 + i * 16},96 Z" fill="#f2f2f2"/>`).join('')}<rect x="3" y="3" width="134" height="104" fill="none" stroke="#fff" stroke-width="5"/><path d="M30,8 L44,40 M100,60 L118,100" stroke="#e8e8e8" stroke-width="1"/>`],
  r419: ['4·19 혁명 행진', `<rect width="140" height="110" fill="#c9a77a"/><rect x="0" y="70" width="140" height="40" fill="#a98656"/><rect x="18" y="30" width="104" height="20" fill="#f4ead6" stroke="#6b4f2a"/><text x="70" y="45" font-size="13" text-anchor="middle" fill="#4a3520">민주주의를 지키자</text>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${12 + i * 16}" cy="62" r="5" fill="#3e2c18"/><rect x="${8 + i * 16}" y="67" width="9" height="20" fill="#4a3520"/>`).join('')}<path d="M18,50 L18,62 M122,50 L122,62" stroke="#4a3520" stroke-width="2"/><rect x="3" y="3" width="134" height="104" fill="none" stroke="#efe2c8" stroke-width="5"/>`],
  olym: ['호돌이와 서울 올림픽', `<rect width="140" height="110" fill="#bfe0ee"/><rect x="0" y="74" width="140" height="36" fill="#c9d9b0"/><rect x="58" y="14" width="74" height="18" fill="#fff" stroke="#e57373"/><text x="95" y="27" font-size="11" text-anchor="middle" fill="#c62828">서울 올림픽</text><circle cx="40" cy="58" r="22" fill="#ffb74d"/><path d="M26,44 L22,30 L34,38 Z M54,44 L58,30 L46,38 Z" fill="#ffb74d"/><path d="M28,50 h6 M46,50 h6 M30,62 h4 M46,62 h4" stroke="#5d4037" stroke-width="3"/><circle cx="34" cy="54" r="3" fill="#333"/><circle cx="46" cy="54" r="3" fill="#333"/><path d="M34,66 Q40,72 46,66" stroke="#5d4037" stroke-width="2" fill="none"/><path d="M30,36 Q40,22 52,34 Q66,10 74,30" stroke="#455a64" stroke-width="3" fill="none"/>${[0, 1, 2, 3, 4].map(i => `<circle cx="${80 + i * 11}" cy="66" r="5" fill="${['#ef9a9a', '#90caf9', '#fff59d', '#a5d6a7', '#ce93d8'][i]}"/><rect x="${76 + i * 11}" y="71" width="8" height="16" fill="#90a4ae"/>`).join('')}<rect x="3" y="3" width="134" height="104" fill="none" stroke="#fff" stroke-width="5"/>`],
  cup: ['붉은 악마 응원', `<rect width="140" height="110" fill="#e3f2fd"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<circle cx="${10 + i * 15}" cy="${70 - (i % 2) * 6}" r="6" fill="#ffcc80"/><rect x="${4 + i * 15}" y="${76 - (i % 2) * 6}" width="12" height="26" fill="#e53935"/><path d="M${2 + i * 15},${80 - (i % 2) * 6} l-4,-14 M${18 + i * 15},${80 - (i % 2) * 6} l4,-14" stroke="#e53935" stroke-width="3"/>`).join('')}<path d="M70,10 h60 a8,8 0 0 1 8,8 v16 a8,8 0 0 1 -8,8 h-40 l-10,10 l2,-10 h-12 a8,8 0 0 1 -8,-8 v-16 a8,8 0 0 1 8,-8 Z" fill="#fff" stroke="#c62828" stroke-width="2"/><text x="102" y="31" font-size="13" text-anchor="middle" fill="#c62828">대~한민국!</text><circle cx="26" cy="26" r="12" fill="#fff" stroke="#333" stroke-width="2"/><path d="M26,18 l6,5 -2,7 h-8 l-2,-7 Z" fill="#333"/><rect x="3" y="3" width="134" height="104" fill="none" stroke="#fff" stroke-width="5"/>`],
  future: ['하늘 나는 학교 버스 (그림)', `<rect width="140" height="110" fill="#fffef5"/><path d="M10,30 q10,-12 22,0 q10,-10 18,2" stroke="#90caf9" stroke-width="5" fill="none"/><rect x="34" y="50" width="76" height="30" rx="8" fill="#ffd54f" stroke="#f57f17" stroke-width="3"/><path d="M50,50 L30,30 L72,48 M90,50 L118,24 L100,52" stroke="#4fc3f7" stroke-width="6" fill="none"/><circle cx="52" cy="84" r="7" fill="#424242"/><circle cx="94" cy="84" r="7" fill="#424242"/>${[0, 1, 2].map(i => `<rect x="${44 + i * 20}" y="56" width="13" height="11" fill="#e1f5fe" stroke="#f57f17"/>`).join('')}<text x="70" y="104" font-size="11" text-anchor="middle" fill="#ef6c00">미래의 우리 학교 버스!</text>`],
};
const photoSVG = k => `<svg viewBox="0 0 140 110" width="120">${PHOTO[k][1]}</svg>`;
const modelSVG = () => SV('0 0 540 330', 480, `<rect width="540" height="330" fill="#eef3f6"/><rect x="20" y="258" width="380" height="46" fill="#ffffff" stroke="#b0bec5"/>
  <rect x="40" y="196" width="340" height="66" fill="#b5654a"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${54 + i * 40}" y="214" width="20" height="26" fill="#cfe8f5" stroke="#f3eadb" stroke-width="2"/>`).join('')}<path d="M32,196 L210,170 L388,196 Z" fill="#59656f"/>
  <rect x="172" y="70" width="76" height="126" fill="#b0573f"/><rect x="166" y="40" width="88" height="30" fill="#f3eadb"/><path d="M160,40 L210,6 L260,40 Z" fill="#4a5560"/><circle cx="210" cy="114" r="22" fill="#fffde7" stroke="#333" stroke-width="2"/><path d="M210,114 L210,100 M210,114 L218,118" stroke="#333" stroke-width="2"/>
  <rect x="258" y="92" width="22" height="44" fill="#ffe082" stroke="#8d6e63"/>${[0, 1, 2, 3, 4].map(i => `<line x1="258" y1="${92 + i * 11}" x2="${i % 2 ? 266 : 270}" y2="${92 + i * 11}" stroke="#5d4037" stroke-width="1.5"/><text x="284" y="${96 + i * 11}" font-size="10" fill="#5d4037">${i}</text>`).join('')}
  <path d="M188,92 h-14 M188,136 h-14" stroke="#e53935" stroke-width="1.5"/><path d="M180,92 v44" stroke="#e53935" stroke-width="1.5" marker-end="none"/><text x="150" y="118" font-size="13" text-anchor="end" fill="#c62828">시계판 지름 4 cm</text>
  <rect x="392" y="40" width="132" height="112" rx="8" fill="#fff" stroke="#795548" stroke-width="2"/><text x="458" y="66" font-size="15" text-anchor="middle" fill="#4e342e">솔빛초 백 년 모형</text><text x="458" y="98" font-size="24" text-anchor="middle" fill="#bf360c">축척 1 : 50</text><text x="458" y="124" font-size="12" text-anchor="middle" fill="#6d4c41">(모형 1 cm는</text><text x="458" y="140" font-size="12" text-anchor="middle" fill="#6d4c41">실제로 50 cm)</text>
  <text x="210" y="290" font-size="15" text-anchor="middle" fill="#455a64">시계탑 시계판은 동서남북 네 면에 하나씩!</text>`);
const officeSVG = () => SV('0 0 520 300', 480, `<rect width="520" height="300" fill="#dfe9ef"/><rect x="0" y="230" width="520" height="70" fill="#7fb3d5" opacity=".8"/><path d="M0,236 q40,-6 80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0" stroke="#e3f2fd" stroke-width="3" fill="none"/>
  <rect x="0" y="14" width="520" height="16" fill="#90a4ae"/><rect x="250" y="10" width="40" height="24" fill="#607d8b"/><path d="M262,34 l-4,30 M270,34 l0,46 M278,34 l4,26" stroke="#e1f5fe" stroke-width="6" stroke-linecap="round"/><path d="M244,26 l-10,-8 M296,26 l10,-10" stroke="#455a64" stroke-width="3"/><text x="300" y="58" font-size="14" fill="#c62828">‘펑!’ 얼어 터진 수도관과 고드름</text>
  <rect x="40" y="150" width="170" height="80" fill="#a1887f"/><rect x="60" y="130" width="96" height="22" fill="none" stroke="#c62828" stroke-dasharray="6 4" stroke-width="3"/><text x="108" y="124" font-size="14" text-anchor="middle" fill="#c62828">졸업장 상자 자리 (텅 빔)</text>
  <rect x="360" y="90" width="130" height="110" fill="#8d6e63"/><text x="425" y="110" font-size="14" text-anchor="middle" fill="#fff">열쇠 걸이</text>${['교실', '강당', '과학실', '종탑', '창고', '방송실'].map((t, i) => `<circle cx="${380 + (i % 3) * 44}" cy="${132 + Math.floor(i / 3) * 40}" r="4" fill="#ffd54f"/><text x="${380 + (i % 3) * 44}" y="${150 + Math.floor(i / 3) * 40}" font-size="11" text-anchor="middle" fill="#fff">${t}</text>${t === '종탑' ? '' : `<path d="M${380 + (i % 3) * 44},${136 + Math.floor(i / 3) * 40} v8" stroke="#ffd54f" stroke-width="3"/>`}`).join('')}
  <path d="M468,284 l20,-6 l-4,12 Z M430,266 l20,-6 l-4,12 Z" fill="#455a64" opacity=".7"/><text x="250" y="292" font-size="13" text-anchor="middle" fill="#0d47a1">물웅덩이 위로 큰 장화 발자국이 현관 쪽으로 이어져요</text>`);

const rot = (o, x = 0, y = 0, z = 0) => { o.rotation.set(x, y, z); return o; };
const UPF = a => a.flag('up');
const busy1 = r => !!r && ((r.cl !== undefined && r.cl < 4.4) || (r.dn !== undefined && r.dn < 3.9) || r.go !== undefined);
function needGround(a) { if (UPF(a)) { a.toast('그건 1층에 있어요. 큰 계단으로 내려가요.', 1700); return true; } return false; }
function needUp(a) { if (!UPF(a)) { a.toast('그건 2층 전시 난간에 있어요. 가운데 큰 계단으로 올라가요!', 1900); return true; } return false; }
/* 벽: 구멍(문·창) 뚫린 판. holes: [x0,x1,y0,y1,arch?] (벽 판의 왼→오른 x) */
function holeWall(c, w, h, holes, mat) { const { THREE } = c; const sh = new THREE.Shape(); sh.moveTo(-w / 2, -.3); sh.lineTo(w / 2, -.3); sh.lineTo(w / 2, h); sh.lineTo(-w / 2, h); sh.closePath();
  for (const [x0, x1, yy0, y1, arch] of holes) { const y0 = yy0 <= 0 ? -.15 : yy0; const p = new THREE.Path(); p.moveTo(x0, y0); p.lineTo(x1, y0); p.lineTo(x1, y1); if (arch) p.absarc((x0 + x1) / 2, y1, (x1 - x0) / 2, 0, Math.PI, false); else p.lineTo(x0, y1); p.lineTo(x0, y0); sh.holes.push(p); }
  return new THREE.Mesh(new THREE.ShapeGeometry(sh, 20), mat); }
function archGlass(c, w, h, mat) { const { THREE } = c; const sh = new THREE.Shape(); sh.moveTo(-w / 2, 0); sh.lineTo(w / 2, 0); sh.lineTo(w / 2, h); sh.absarc(0, h, w / 2, 0, Math.PI, false); sh.lineTo(-w / 2, 0); return new THREE.Mesh(new THREE.ShapeGeometry(sh, 20), mat); }
function terrazzoTex(c, rep) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#d8d2c6'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { const v = rr(); g.fillStyle = v < .3 ? 'rgba(90,80,70,.5)' : v < .55 ? 'rgba(160,110,90,.45)' : v < .75 ? 'rgba(250,248,240,.8)' : 'rgba(120,130,120,.4)'; const s = 1 + rr() * 3.5; g.fillRect(rr() * w, rr() * h, s, s * (.6 + rr() * .6)); }
  g.strokeStyle = 'rgba(150,120,80,.6)'; g.lineWidth = 2; g.strokeRect(1, 1, w - 2, h - 2); }, rep); }
function plasterTex(c, rep, base = '#efe6d2') { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(${rr() < .5 ? '170,150,120' : '255,255,250'},.09)`; g.fillRect(rr() * w, rr() * h, 3, 3); } }, rep); }
function phCanvas(c, k) { return c.ctex(140, 110, (g, w, h) => { const bg = { old: '#cfcfcf', r419: '#c9a77a', olym: '#bfe0ee', cup: '#e3f2fd' }[k]; g.fillStyle = bg; g.fillRect(0, 0, w, h);
  if (k === 'old') { g.fillStyle = '#555'; g.beginPath(); g.moveTo(14, 44); g.lineTo(70, 22); g.lineTo(126, 44); g.fill(); g.fillStyle = '#8a8a8a'; g.fillRect(24, 44, 92, 26); for (let i = 0; i < 7; i++) { g.fillStyle = '#333'; g.beginPath(); g.arc(22 + i * 16, 74, 5, 0, 7); g.fill(); g.fillStyle = '#f2f2f2'; g.beginPath(); g.moveTo(15 + i * 16, 96); g.lineTo(22 + i * 16, 79); g.lineTo(29 + i * 16, 96); g.fill(); } }
  if (k === 'r419') { g.fillStyle = '#a98656'; g.fillRect(0, 70, w, 40); g.fillStyle = '#f4ead6'; g.fillRect(18, 30, 104, 20); TXT(g, '민주주의를 지키자', 70, 40, 12, '#4a3520'); for (let i = 0; i < 8; i++) { g.fillStyle = '#3e2c18'; g.beginPath(); g.arc(12 + i * 16, 62, 5, 0, 7); g.fill(); g.fillRect(8 + i * 16, 67, 9, 20); } }
  if (k === 'olym') { g.fillStyle = '#c9d9b0'; g.fillRect(0, 74, w, 36); g.fillStyle = '#ffb74d'; g.beginPath(); g.arc(40, 58, 22, 0, 7); g.fill(); g.fillStyle = '#333'; g.beginPath(); g.arc(34, 54, 3, 0, 7); g.arc(46, 54, 3, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillRect(58, 14, 74, 18); TXT(g, '서울 올림픽', 95, 23, 11, '#c62828'); ['#ef9a9a', '#90caf9', '#fff59d', '#a5d6a7', '#ce93d8'].forEach((cc, i) => { g.fillStyle = cc; g.beginPath(); g.arc(80 + i * 11, 66, 5, 0, 7); g.fill(); }); }
  if (k === 'cup') { for (let i = 0; i < 9; i++) { g.fillStyle = '#ffcc80'; g.beginPath(); g.arc(10 + i * 15, 70 - (i % 2) * 6, 6, 0, 7); g.fill(); g.fillStyle = '#e53935'; g.fillRect(4 + i * 15, 76 - (i % 2) * 6, 12, 26); } g.fillStyle = '#fff'; g.fillRect(66, 10, 70, 30); TXT(g, '대~한민국!', 101, 25, 12, '#c62828'); }
  g.strokeStyle = '#fff'; g.lineWidth = 5; g.strokeRect(2, 2, w - 4, h - 4); }); }
function bootPrint(c) { return c.ctex(64, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(70,90,110,.55)'; g.beginPath(); g.ellipse(32, 40, 20, 30, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(32, 100, 16, 20, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(200,225,245,.35)'; for (let y = 18; y < 70; y += 9) g.fillRect(14, y, 36, 3); }); }

const room1 = {
  id: 'hall', name: '중앙 현관 홀',
  bounds: { type: 'rect', hw: 8, hd: 6 },
  start: { x: 0, z: 4.3, yaw: 0 },
  backStart: { x: -6.7, z: -1.4, yaw: -Math.PI / 2 },
  bg: 0xdfe8f0, exposure: 1.2, models: [], decoys: ['door', 'umb', 'stove', 'down'],
  sparkY: { icom: 2.0, model: 1.75, board: 2.75, sci: 2.75, office: 2.65, prints: .45, shoes: 1.95, lost: 1.05, stairs: 1.3, tdoor: 6.0, photos: 6.0, trophy: 6.2 },
  intro: '쿵! 등 뒤에서 현관문이 저절로 잠겼어요. 현관 위 시계는 3시 14분에 멈춰 있어요. 인터폰이 지지직거려요!',
  hints: [
    '인터폰으로 교감 선생님 이야기를 들어요. 졸업 게시판의 원그래프로 과학실 문을, 2층 ‘백 년 사진 길’로 트로피장 열쇠를 얻어요. 시계탑 문제는 학교 모형과 과학실 칠판에 답이 있어요.',
    '과학실 번호 = 20명 중 과학자(25 %) 수, 선생님(30 %) 수. 사진은 흑백 한복 사진 → 4·19 혁명(1960) → 서울 올림픽(1988) → 한일 월드컵(2002). 모형은 축척 1 : 50, 모형 시계판 지름 4 cm. 원주 = 지름 × 3.14.',
    '과학실 56. 사진: 한복 → 4·19 행진 → 호돌이 → 붉은 악마 → 🗝️ 트로피장 열쇠 + 동판 조각. 트로피장 → 🔧 태엽 손잡이·🔭 쌍안경. 분실물 상자 → 🔥 손난로. 시계탑 문: 4 cm × 50 = 200 cm = 2 m, 2 × 3.14 = 6.28.',
  ],
  build(c) {
    const { THREE, scene, camera, M, box, cyl, sph, at, ctex, obj } = c; SEED = 211;
    const P = scene; const W = new THREE.Group(); P.add(W); const H = 8, MZ = 3.6;
    const sky = skySphere(c, skyWinter(c), 56); P.add(sky);
    P.add(new THREE.HemisphereLight(0xe6eef8, 0x8a7a66, 1.0)); P.add(new THREE.AmbientLight(0xffffff, .45));
    const sun = new THREE.DirectionalLight(0xfff0d8, 1.4); sun.position.set(-5, 9, 14); P.add(sun); P.add(sun.target);
    for (const [x, y, z, i] of [[-4.5, 5.8, 1, 8], [4.5, 5.8, 1, 8], [0, 6.2, -4.8, 7], [0, 2.6, 3.4, 5], [-6, 2.4, -1.5, 4], [6, 2.4, -1.2, 4]]) { const L = new THREE.PointLight(0xfff1dc, i, 16, 1.2); L.position.set(x, y, z); P.add(L); }
    const fade = fader(c); P.add(fade);
    /* 바닥: 테라초 + 가장자리 띠 + 붉은 카펫 */
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), M(0xffffff, { r: .32, map: terrazzoTex(c, [4, 3]) })); fl.rotation.x = -Math.PI / 2; W.add(fl);
    const bandM = M(0x5d4a3a, { r: .5 }); for (const [x, z, w, d] of [[0, -5.8, 16, .4], [0, 5.8, 16, .4], [-7.8, 0, .4, 12], [7.8, 0, .4, 12]]) { const b = new THREE.Mesh(new THREE.PlaneGeometry(w, d), bandM); b.rotation.x = -Math.PI / 2; b.position.set(x, .004, z); W.add(b); }
    const carM = M(0xb71c1c, { r: .85 }), carEdge = M(0xffc107, { r: .5, m: .2 });
    W.add(at(box(1.6, .02, 5.0, carM), 0, .011, 3.3)); for (const k of [-1, 1]) W.add(at(box(.06, .022, 5.0, carEdge), k * .78, .012, 3.3));
    /* 벽 */
    const plaster = M(0xffffff, { r: .9, map: plasterTex(c, [.5, .5]) }); const wainM = M(0xffffff, { r: .6, map: plankTex(c, [1, 1], [104, 70, 50], { n: 6, vert: true }) }); const trimM = M(0xf6efe0, { r: .6 }), darkM = M(0x4e342e, { r: .55 });
    const wallN = holeWall(c, 16, H, [[-.75, .75, MZ, 5.8, 1]], plaster); wallN.position.z = -6; W.add(wallN);
    const wallS = holeWall(c, 16, H, [[-1.2, 1.2, 0, 3.0, 1], [-6.4, -3.2, 1.25, 5.4, 1], [3.2, 6.4, 1.25, 5.4, 1]], plaster); wallS.rotation.y = Math.PI; wallS.position.z = 6; W.add(wallS);
    const wallW = holeWall(c, 12, H, [[.8, 2.0, 0, 2.4]], plaster); wallW.rotation.y = Math.PI / 2; wallW.position.x = -8; W.add(wallW);
    const wallE = holeWall(c, 12, H, [[-2.0, .6, 1.25, 2.35], [-3.9, -2.8, 0, 2.3]], plaster); wallE.rotation.y = -Math.PI / 2; wallE.position.x = 8; W.add(wallE);
    /* 굽도리 판벽 (아래 1.2 m 나무) */
    const wain = (x0, x1, place) => { if (x1 - x0 < .05) return; const g2 = new THREE.Group(); g2.add(at(box(x1 - x0, 1.2, .05, wainM), (x0 + x1) / 2, .6, .025)); g2.add(at(box(x1 - x0, .07, .09, darkM), (x0 + x1) / 2, 1.22, .04)); g2.add(at(box(x1 - x0, .14, .07, darkM), (x0 + x1) / 2, .07, .035)); place(g2); W.add(g2); };
    wain(-8, -1.2, g2 => { g2.rotation.y = Math.PI; g2.position.z = 6; }); wain(1.2, 8, g2 => { g2.rotation.y = Math.PI; g2.position.z = 6; });
    wain(-6, .8, g2 => { g2.rotation.y = Math.PI / 2; g2.position.x = -8; }); wain(2.0, 6, g2 => { g2.rotation.y = Math.PI / 2; g2.position.x = -8; });
    wain(-6, -3.9, g2 => { g2.rotation.y = -Math.PI / 2; g2.position.x = 8; }); wain(-2.8, 6, g2 => { g2.rotation.y = -Math.PI / 2; g2.position.x = 8; });
    /* 기둥 장식(벽기둥) */
    for (const x of [-7.2, -2.2, 2.2, 7.2]) { W.add(at(box(.36, H, .14, trimM), x, H / 2, 5.92)); }
    for (const z of [-2.8, 4.2]) { W.add(at(box(.14, H - MZ, .36, trimM), -7.93, MZ + (H - MZ) / 2, z)); W.add(at(box(.14, H - MZ, .36, trimM), 7.93, MZ + (H - MZ) / 2, z)); }
    W.add(at(box(16, .25, .2, trimM), 0, H - .12, 5.9)); W.add(at(box(16, .25, .2, trimM), 0, H - .12, -5.9)); W.add(at(box(.2, .25, 12, trimM), -7.9, H - .12, 0)); W.add(at(box(.2, .25, 12, trimM), 7.9, H - .12, 0));
    /* 천장 + 채광창 */
    const ceSh = new THREE.Shape(); ceSh.moveTo(-8, -6); ceSh.lineTo(8, -6); ceSh.lineTo(8, 6); ceSh.lineTo(-8, 6); ceSh.closePath(); const ceH = new THREE.Path(); ceH.moveTo(-3, -1.5); ceH.lineTo(3, -1.5); ceH.lineTo(3, 2.5); ceH.lineTo(-3, 2.5); ceH.closePath(); ceSh.holes.push(ceH);
    const ce = new THREE.Mesh(new THREE.ShapeGeometry(ceSh), M(0xf4efe6, { r: .9 })); ce.rotation.x = Math.PI / 2; ce.position.y = H; W.add(ce);
    const skyL = new THREE.Mesh(new THREE.PlaneGeometry(6, 4), new THREE.MeshBasicMaterial({ map: ctex(256, 170, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#f4f9ff'); gr.addColorStop(1, '#d4e6f7'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(rr() * w, rr() * h * .4, 40 + rr() * 40, 10 + rr() * 10, 0, 0, 7); g.fill(); } }) }));
    skyL.rotation.x = Math.PI / 2; skyL.position.set(0, H + .35, .5); W.add(skyL);
    for (let i = 0; i <= 6; i++) W.add(at(box(.07, .1, 4, darkM), -3 + i, H + .3, .5)); for (let i = 0; i <= 4; i++) W.add(at(box(6, .1, .07, darkM), 0, H + .3, -1.5 + i)); for (const [x, z, w, d] of [[0, -1.5, 6.2, .1], [0, 2.5, 6.2, .1], [-3, .5, .1, 4.2], [3, .5, .1, 4.2]]) W.add(at(box(w, .36, d, trimM), x, H + .16, z));
    const skyGlow = new THREE.PointLight(0xdfeaff, 6, 14, 1.2); skyGlow.position.set(0, 7, .5); P.add(skyGlow);
    /* 매달린 젖빛 등 */
    for (const [x, z] of [[-4.5, -1], [4.5, -1], [-4.5, 3.2], [4.5, 3.2]]) { W.add(at(cyl(.008, .008, 2.2, darkM, 4), x, H - 1.1, z)); W.add(at(sph(.28, M(0xfffbe8, { e: 0xffe9b0, ei: .9, r: .3 }), 16), x, H - 2.4, z)); W.add(at(cyl(.12, .2, .12, M(0x8d6e63, { m: .3 }), 12), x, H - 2.12, z)); }

    /* ---- 남쪽: 현관문·큰 아치 창·시계 ---- */
    const glassM = M(0xcfe6f5, { t: true, op: .18, r: .05 }); glassM.depthWrite = false;
    for (const sx of [-1, 1]) { const gl = archGlass(c, 3.2, 4.15, glassM); gl.position.set(sx * 4.8, 1.25, 5.97); gl.rotation.y = Math.PI; W.add(gl);
      for (let i = 1; i < 4; i++) W.add(at(box(.07, 4.15, .08, trimM), sx * 4.8 - 1.6 + i * .8, 3.325, 5.96)); for (let j = 1; j < 5; j++) W.add(at(box(3.2, .07, .08, trimM), sx * 4.8, 1.25 + j * .83, 5.96));
      const arcF = new THREE.Mesh(new THREE.TorusGeometry(1.6, .08, 6, 24, Math.PI), trimM); arcF.position.set(sx * 4.8, 5.4, 5.96); W.add(arcF); for (let k = 1; k < 4; k++) { const sp = box(.06, 1.6, .06, trimM); sp.geometry.translate(0, .8, 0); sp.position.set(sx * 4.8, 5.4, 5.96); sp.rotation.z = Math.PI / 2 - k * Math.PI / 4; W.add(sp); }
      W.add(at(box(3.5, .1, .35, trimM), sx * 4.8, 1.23, 5.82));
      /* 라디에이터 */ const rad = new THREE.Group(); rad.position.set(sx * 4.8, 0, 5.72); W.add(rad); for (let i = 0; i < 14; i++) rad.add(at(box(.09, .7, .16, M(0xd7ccc8, { r: .5, m: .2 })), -1.0 + i * .155, .45, 0)); rad.add(at(box(2.2, .05, .05, M(0xbcaaa4)), 0, .14, 0)); }
    const doorM = M(0xffffff, { r: .6, map: plankTex(c, [1, 1], [120, 74, 44], { n: 5, vert: true }) });
    const frontDoor = new THREE.Group(); frontDoor.position.set(0, 0, 5.96); W.add(frontDoor);
    for (const k of [-1, 1]) { const lf = new THREE.Group(); lf.position.x = k * .6; frontDoor.add(lf); lf.add(at(box(1.16, 2.96, .08, doorM), 0, 1.48, 0)); for (const y of [1.9, 2.55]) lf.add(at(box(.86, .5, .09, glassM), 0, y, 0)); lf.add(at(box(.05, .5, .1, M(0xc9a227, { m: .5, r: .3 })), -k * .45, 1.15, -.05)); }
    const fan = archGlass(c, 2.4, 0, glassM); fan.position.set(0, 3.0, 5.97); fan.rotation.y = Math.PI; W.add(fan); for (let k = 0; k < 5; k++) { const sp = box(.05, 1.2, .05, trimM); sp.geometry.translate(0, .6, 0); sp.position.set(0, 3.0, 5.95); sp.rotation.z = Math.PI / 2 - k * Math.PI / 4; W.add(sp); }
    const lockLamp = at(sph(.05, M(0xff1744, { e: 0xff1744, ei: 1 }), 8), .9, 1.5, 5.88); W.add(lockLamp);
    hit(c, frontDoor, 2.4, 3, .3, 0, 1.5, -.1); obj('door', frontDoor, [0, 5.0], '현관문', 1.5);
    const clT = ctex(256, 256, (g, w, h) => clockFace(g, w, h, 3, 14, { bg: '#fffaf0' })); const clk = new THREE.Mesh(new THREE.CircleGeometry(.5, 40), M(0xffffff, { r: .6, map: clT })); clk.position.set(0, 5.25, 5.93); clk.rotation.y = Math.PI; W.add(clk); const clR = new THREE.Mesh(new THREE.TorusGeometry(.52, .05, 8, 36), M(0x6d4c41, { r: .4 })); clR.position.copy(clk.position); W.add(clR);
    /* 인터폰 */
    const icG = new THREE.Group(); icG.position.set(2.15, 1.45, 5.93); icG.rotation.y = Math.PI; W.add(icG); icG.add(at(box(.26, .4, .06, M(0xeceff1, { r: .4 })), 0, 0, 0)); icG.add(at(box(.18, .12, .02, M(0x263238)), 0, .08, .035)); const icL = at(sph(.022, M(0x76ff03, { e: 0x76ff03, ei: 1 }), 8), .08, -.14, .04); icG.add(icL); for (let i = 0; i < 3; i++) icG.add(at(box(.14, .012, .01, M(0x90a4ae)), 0, -.06 - i * .03, .035));
    hit(c, icG, .4, .5, .2, 0, 0, .05); obj('icom', icG, [2.15, 5.0], '인터폰 (교감 선생님)', 1.4);
    /* 우산꽂이 */
    const umG = new THREE.Group(); umG.position.set(-1.9, 0, 5.4); W.add(umG); umG.add(at(cyl(.2, .18, .55, M(0x546e7a, { m: .4, r: .4 }), 14), 0, .28, 0)); for (const [dx, col] of [[-.05, 0x1e88e5], [.06, 0xfdd835], [0, 0xe53935]]) { const u = at(cyl(.025, .02, .9, M(col, { r: .6 }), 6), dx, .62, dx * .5); u.rotation.z = dx * 2; umG.add(u); umG.add(at(new THREE.Mesh(new THREE.TorusGeometry(.05, .012, 5, 10, Math.PI), M(0x3e2723)), dx + .05, 1.07, dx * .5)); }
    hit(c, umG, .5, 1.1, .5, 0, .55, 0); obj('umb', umG, [-1.9, 4.6], '우산꽂이', 1.3);

    /* ---- 큰 계단 (18칸) ---- */
    const RUN = 4.6 / 18, stM = M(0xd9d4ca, { r: .45, map: stoneTex(c, [1, .4], [205, 200, 190]) }), riserM = M(0xc8c2b6, { r: .5 });
    for (let i = 0; i < 18; i++) { const zf = .8 - i * RUN, top = (i + 1) * .2; W.add(at(box(3.2, top, RUN, stM), 0, top / 2, zf - RUN / 2)); W.add(at(box(1.6, .02, RUN, carM), 0, top + .01, zf - RUN / 2)); W.add(at(box(1.6, .2, .02, carM), 0, top - .1, zf + .005)); W.add(rot(at(cyl(.012, .012, 1.64, carEdge, 6), 0, top + .015, zf - .02), 0, 0, Math.PI / 2)); }
    const slope = Math.atan2(3.6, 4.6), sLen = Math.hypot(3.6, 4.6);
    for (const k of [-1, 1]) { const x = k * 1.66;
      const strG = new THREE.Shape(); strG.moveTo(.8 + .05, 0); strG.lineTo(.8 + .05, .42); strG.lineTo(-3.8, 3.6 + .42); strG.lineTo(-3.8, 3.25); strG.lineTo(.8 - .2, 0); const str = new THREE.Mesh(new THREE.ShapeGeometry(strG), M(0x5d4037, { r: .55, side: THREE.DoubleSide })); str.rotation.y = -Math.PI / 2; str.position.x = x; W.add(str);
      W.add(rod(c, [x, 1.05, .78], [x, 4.65, -3.82], .045, M(0x4e342e, { r: .35 })));
      for (let i = 0; i < 18; i++) { const zf = .8 - i * RUN - RUN / 2, top = (i + 1) * .2; W.add(at(cyl(.022, .022, .9, M(0xf5f0e6, { r: .5 }), 6), x, top + .45, zf)); }
      const nw = new THREE.Group(); nw.position.set(x, 0, .72); W.add(nw); nw.add(at(box(.2, 1.15, .2, M(0x4e342e, { r: .45 })), 0, .58, 0)); nw.add(at(sph(.13, M(0x4e342e, { r: .35 }), 12), 0, 1.25, 0)); }
    /* 계단 앞 화환 */
    for (const k of [-1, 1]) { const fw = new THREE.Group(); fw.position.set(k * 3.0, 0, .4); fw.rotation.y = k * -.3; W.add(fw); for (const d of [-.25, .25]) fw.add(rod(c, [d, 0, 0], [d * .4, 1.5, 0], .015, M(0x8d6e63)));
      const ring = new THREE.Mesh(new THREE.TorusGeometry(.42, .13, 8, 20), M(0xffffff, { r: .8 })); ring.position.y = 1.75; fw.add(ring); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; fw.add(at(sph(.08, M([0xf48fb1, 0xfff176, 0xe1bee7, 0xffffff][i % 4], { r: .7 }), 8), Math.cos(a) * .42, 1.75 + Math.sin(a) * .42, .1)); }
      const rb = label(c, .22, .9, '축 졸업', '#ffffff', '#c62828', 26); rb.position.set(0, 1.0, .02); fw.add(rb); }
    const stG = new THREE.Group(); stG.position.set(0, .2, .95); W.add(stG); hit(c, stG, 3.2, .6, .6, 0, .1, 0); obj('stairs', stG, [0, 1.65], '큰 계단 (2층으로)', 1.3);

    /* ---- 2층 전시 난간 (메자닌) ---- */
    W.add(at(box(16, .35, 2.2, M(0xe9e1d0, { r: .8 })), 0, MZ - .175, -4.9)); const mzF = new THREE.Mesh(new THREE.PlaneGeometry(16, 2.2), M(0xffffff, { r: .55, map: parquetTex(c, [8, 1]) })); mzF.rotation.x = -Math.PI / 2; mzF.position.set(0, MZ + .003, -4.9); W.add(mzF);
    W.add(at(box(16, .3, .12, darkM), 0, MZ - .14, -3.78)); W.add(at(box(16, .06, .16, trimM), 0, MZ - .32, -3.78));
    for (const [x0, x1] of [[-8, -1.66], [1.66, 8]]) { const L = x1 - x0, cx = (x0 + x1) / 2; const rl = railing(c, L, 1.0, M(0xf5f0e6, { r: .5 }), Math.round(L / .22)); rl.position.set(cx, MZ, -3.85); W.add(rl); W.add(at(box(L, .08, .14, M(0x4e342e, { r: .35 })), cx, MZ + 1.02, -3.85)); }
    for (const x of [-5.2, -2.1, 2.1, 5.2]) { W.add(at(box(.34, MZ - .35, .34, trimM), x, (MZ - .35) / 2, -3.97)); W.add(at(box(.42, .3, .42, darkM), x, .15, -3.97)); W.add(at(box(.44, .14, .44, trimM), x, MZ - .42, -3.97)); }
    /* 메자닌 아래 방화 셔터 */
    const shT = ctex(128, 256, (g, w, h) => { g.fillStyle = '#9ea7ad'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 8) { g.fillStyle = 'rgba(60,70,80,.35)'; g.fillRect(0, y, w, 2); g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(0, y + 3, w, 1); } for (let x = 0; x < w; x += 16) { g.fillStyle = x % 32 ? '#fbc02d' : '#212121'; g.fillRect(x, h - 14, 16, 14); } }, [3, 1]);
    for (const k of [-1, 1]) { const sh = new THREE.Mesh(new THREE.PlaneGeometry(6.34, MZ - .35), M(0xffffff, { r: .6, m: .2, map: shT })); sh.position.set(k * 4.83, (MZ - .35) / 2, -4.35); W.add(sh); const sl = label(c, 1.4, .3, '방화 셔터 — 닫힘', '#c62828', '#fff', 26); sl.position.set(k * 4.83, 2.2, -4.33); W.add(sl); }
    /* 시계탑 문 (아치, 철띠) + 졸업생 대표 시험 상자 */
    const tdG = new THREE.Group(); tdG.position.set(0, MZ, -5.96); W.add(tdG); const stoneM = M(0xcfc6b4, { r: .8, map: stoneTex(c, [1, 1], [200, 192, 176]) });
    for (const k of [-1, 1]) tdG.add(at(box(.3, 2.2, .2, stoneM), k * .9, 1.1, .05)); const tArc = new THREE.Mesh(new THREE.TorusGeometry(.9, .15, 8, 24, Math.PI), stoneM); tArc.position.set(0, 2.2, .05); tdG.add(tArc);
    const leaf = new THREE.Group(); leaf.position.set(-.75, 0, .02); tdG.add(leaf); const leafSh = new THREE.Shape(); leafSh.moveTo(0, 0); leafSh.lineTo(1.5, 0); leafSh.lineTo(1.5, 2.2); leafSh.absarc(.75, 2.2, .75, 0, Math.PI, false); leafSh.lineTo(0, 0);
    const lfM = new THREE.Mesh(new THREE.ExtrudeGeometry(leafSh, { depth: .07, bevelEnabled: false, curveSegments: 16 }), M(0xffffff, { r: .6, map: plankTex(c, [.6, .4], [92, 58, 36], { n: 6, vert: true }) })); leaf.add(lfM);
    for (const y of [.4, 1.3, 2.2]) leaf.add(at(box(1.46, .07, .02, M(0x37474f, { m: .5, r: .4 })), .75, y, .08)); leaf.add(at(new THREE.Mesh(new THREE.TorusGeometry(.08, .015, 6, 14), M(0x37474f, { m: .5 })), 1.3, 1.15, .1));
    const well = new THREE.Group(); well.position.set(0, MZ, -6.9); W.add(well); const wellM = M(0x3e3430, { r: .9, side: THREE.BackSide }); well.add(at(box(1.9, 3.2, 1.8, wellM), 0, 1.6, 0)); for (let i = 0; i < 6; i++) { const st = at(box(.9, .1, .4, M(0x6d5a48, { r: .8 })), -.3 + i * .1, .2 + i * .22, .4 - i * .25); st.rotation.y = i * .35; well.add(st); } const wl = new THREE.PointLight(0xffc77a, 3, 4, 1.4); wl.position.set(0, 2.4, 0); well.add(wl);
    const kpG = new THREE.Group(); kpG.position.set(1.32, MZ + 1.35, -5.93); W.add(kpG); kpG.add(at(box(.34, .48, .07, M(0xb08d57, { m: .4, r: .35 })), 0, 0, 0)); const kpT = ctex(128, 96, (g, w, h) => { g.fillStyle = '#0d1b12'; g.fillRect(0, 0, w, h); TXT(g, '시계판 한 바퀴', w / 2, 30, 18, '#a5d6a7'); TXT(g, '= ? m', w / 2, 66, 26, '#fff59d'); }); kpG.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.26, .18), new THREE.MeshBasicMaterial({ map: kpT })), 0, .1, .04)); for (let i = 0; i < 9; i++) kpG.add(at(box(.05, .04, .02, M(0xf5f5f5)), -.07 + (i % 3) * .07, -.06 - Math.floor(i / 3) * .055, .04));
    const tdL = label(c, 1.7, .32, '시계탑 — 졸업생 대표만', '#3e2723', '#ffe082', 24); tdL.position.set(0, MZ + 3.25, -5.92); W.add(tdL);
    hit(c, tdG, 1.8, 3.0, .4, 0, 1.5, .1); obj('tdoor', tdG, [0, -5.15], '시계탑 문', 1.3);
    /* 백 년 사진 길 (사진 타임라인) */
    const phG = new THREE.Group(); phG.position.set(-4.8, MZ, -5.94); W.add(phG); phG.add(at(box(4.4, 1.5, .05, M(0x37474f, { r: .7 })), 0, 1.65, 0));
    const phTitle = label(c, 2.8, .26, '백 년 사진 길 — 오래된 것부터!', '#37474f', '#ffe082', 24); phTitle.position.set(0, 2.25, .035); phG.add(phTitle); phG.add(at(box(4.0, .03, .02, M(0xffe082)), 0, 1.25, .04));
    const phFrames = []; for (let i = 0; i < 4; i++) { const fx = -1.5 + i; const fr = new THREE.Group(); fr.position.set(fx, 1.55, .04); phG.add(fr); fr.add(at(box(.78, .62, .03, M(0xd7ccc8)), 0, 0, 0)); const pic = new THREE.Mesh(new THREE.PlaneGeometry(.66, .5), M(0xffffff, { r: .8, map: phCanvas(c, ['old', 'r419', 'olym', 'cup'][i]) })); pic.position.z = .02; fr.add(pic); pic.visible = false; phFrames.push(pic); const nl = label(c, .3, .16, `${i + 1}`, '#ffe082', '#37474f', 30); nl.position.set(0, -.43, .02); fr.add(nl); }
    phG.add(at(box(1.6, .06, .5, M(0x8d6e63)), 0, .78, .25)); for (const k of [-1, 1]) phG.add(at(box(.05, .78, .05, M(0x5d4037)), k * .72, .39, .45)); const cbox = new THREE.Group(); cbox.position.set(-.3, .81, .28); phG.add(cbox); cbox.add(at(box(.5, .12, .36, M(0xffcc80, { r: .7 })), 0, .06, 0)); for (let i = 0; i < 5; i++) cbox.add(at(box(.14, .005, .11, M([0xbdbdbd, 0xc9a77a, 0x90caf9, 0xef9a9a, 0xfff59d][i])), -.16 + i * .08, .125 + i * .002, (i % 2) * .04));
    const phDrw = at(box(.9, .14, .44, M(0x6d4c41, { r: .6 })), .4, .68, .25); phG.add(phDrw);
    for (let i = 0; i < 12; i++) { const fx = -7.4 + (i % 6) * 1.0, fy = 6.0 + Math.floor(i / 6) * .75; if (Math.abs(fx) < 1.4) continue; const pf = frameBox(c, .7, .5, ctex(64, 48, (g, w, h) => { g.fillStyle = ['#9e9e9e', '#bcaaa4', '#b0bec5', '#c5e1a5'][i % 4]; g.fillRect(0, 0, w, h); for (let k = 0; k < 7; k++) { g.fillStyle = 'rgba(40,40,40,.6)'; g.beginPath(); g.arc(6 + k * 8.5, 26 + (k % 2) * 6, 3.5, 0, 7); g.fill(); } }), 0x5d4037); pf.position.set(fx + (fx > 0 ? 0 : 0), fy, -5.95); W.add(pf); }
    hit(c, phG, 4.4, 2.2, .7, 0, 1.3, .2); obj('photos', phG, [-4.8, -5.1], '백 년 사진 길', 1.0);
    /* 트로피장 */
    const tcG = new THREE.Group(); tcG.position.set(4.8, MZ, -5.72); W.add(tcG); const tcM = M(0x5d4037, { r: .5 }); tcG.add(at(box(3.0, .1, .5, tcM), 0, .05, 0)); tcG.add(at(box(3.0, .1, .5, tcM), 0, 2.25, 0)); for (const k of [-1, 1]) tcG.add(at(box(.08, 2.2, .5, tcM), k * 1.46, 1.15, 0)); tcG.add(at(box(3.0, 2.2, .04, M(0x8d6e63)), 0, 1.15, -.22));
    for (const y of [.75, 1.45]) tcG.add(at(box(2.9, .03, .44, M(0xffffff, { t: true, op: .5 })), 0, y, 0));
    const trC = [0xffd54f, 0xcfd8dc, 0xd7a86e, 0xffd54f, 0xcfd8dc, 0xffd54f]; for (let i = 0; i < 6; i++) { const t = trophy(c, trC[i], .9 + (i % 3) * .25); t.position.set(-1.1 + (i % 3) * .55 + (i > 2 ? .2 : 0), i > 2 ? 1.47 : .77, -.05); tcG.add(t); }
    const bino = new THREE.Group(); bino.position.set(.85, .78, .02); tcG.add(bino); for (const k of [-1, 1]) { const tb = cyl(.045, .05, .2, M(0x263238, { r: .4 }), 10); tb.rotation.x = Math.PI / 2; tb.position.x = k * .06; bino.add(tb); }
    const crank = new THREE.Group(); crank.position.set(.5, 1.5, 0); tcG.add(crank); crank.add(rod(c, [0, 0, 0], [.32, 0, 0], .018, M(0x8d6e63, { m: .5, r: .35 }))); crank.add(rod(c, [.32, 0, 0], [.32, .16, 0], .018, M(0x8d6e63, { m: .5 }))); crank.add(at(cyl(.03, .03, .12, M(0x3e2723), 8), .32, .22, 0));
    const pen = label(c, .5, .2, '과학 탐구 금상', '#1565c0', '#fff', 26); pen.position.set(-1.0, 1.9, -.19); tcG.add(pen); const tcl = label(c, 1.6, .22, '트로피장 · 시계탑 유물', '#ffe082', '#4e342e', 24); tcl.position.set(0, 2.42, .26); tcG.add(tcl);
    const tcDoors = [-1, 1].map(k => { const h = new THREE.Group(); h.position.set(k * 1.46, 1.15, .25); tcG.add(h); h.add(at(box(1.44, 2.1, .02, M(0xd6ecf5, { t: true, op: .28, r: .05 })), -k * .72, 0, 0)); h.add(at(box(1.44, .05, .04, tcM), -k * .72, 1.03, 0)); h.add(at(box(1.44, .05, .04, tcM), -k * .72, -1.03, 0)); return h; });
    tcG.add(at(box(.06, .1, .03, M(0xc9a227, { m: .5 })), 0, 1.15, .27));
    hit(c, tcG, 3.0, 2.3, .6, 0, 1.15, .1); obj('trophy', tcG, [4.8, -5.1], '트로피장', 1.0);
    const dnG = new THREE.Group(); dnG.position.set(0, MZ, -3.95); W.add(dnG); hit(c, dnG, 3.0, .3, .3, 0, .1, 0); obj('down', dnG, [0, -4.25], '계단 (1층으로)', 1.0);
    /* 현수막·졸업 사진 액자 */
    const ban = label(c, 7.2, .9, '축  제100회 졸업  ·  솔빛초등학교', '#c62828', '#fff8e1', 20); ban.position.set(0, 7.15, -5.95); W.add(ban); for (let i = 0; i < 14; i++) W.add(at(sph(.09, M([0xf48fb1, 0xfff176, 0x90caf9][i % 3], { r: .7 }), 8), -3.4 + i * .52, 6.62 + Math.sin(i) * .04, -5.9));

    /* ---- 1층: 서쪽 (과학실 문 · 졸업 게시판 · 옛 난로) ---- */
    const sdG = new THREE.Group(); sdG.position.set(-7.97, 0, -1.4); sdG.rotation.y = Math.PI / 2; W.add(sdG); for (const k of [-1, 1]) sdG.add(at(box(.1, 2.5, .16, darkM), k * .65, 1.25, 0)); sdG.add(at(box(1.4, .12, .16, darkM), 0, 2.46, 0));
    const sDoor = new THREE.Group(); sDoor.position.set(-.6, 0, .02); sdG.add(sDoor); sDoor.add(at(box(1.2, 2.38, .05, M(0xffffff, { r: .6, map: plankTex(c, [1, 1], [176, 128, 82], { n: 4, vert: true }) })), .6, 1.19, 0)); sDoor.add(at(box(.5, .6, .06, glassM), .6, 1.7, 0)); sDoor.add(rot(at(cyl(.03, .03, .12, M(0xc9a227, { m: .5 }), 8), 1.05, 1.05, .06), Math.PI / 2));
    sdG.add(at(box(1.5, 2.6, 1.8, M(0x8fa89a, { r: 1, side: THREE.BackSide })), 0, 1.3, -1.0)); const sLt = new THREE.PointLight(0xe8fff4, 2.5, 3, 1.4); sLt.position.set(0, 2.0, -1.2); sdG.add(sLt); sdG.add(at(box(.9, .05, .5, M(0x263238)), .1, .85, -1.4));
    const sci = label(c, .9, .26, '🧪 과학실', '#00695c', '#ffffff', 30); sci.position.set(0, 2.72, .1); sdG.add(sci); const sKp = new THREE.Group(); sKp.position.set(.82, 1.25, .1); sdG.add(sKp); sKp.add(at(box(.16, .24, .04, M(0x263238)), 0, 0, 0)); const sKpL = at(sph(.018, M(0xff1744, { e: 0xff1744, ei: 1 }), 6), 0, .08, .025); sKp.add(sKpL);
    const note = new THREE.Mesh(new THREE.PlaneGeometry(.22, .22), M(0xfff59d, { r: .9 })); note.position.set(.6, 1.35, .035); note.rotation.z = .06; sDoor.add(note);
    hit(c, sdG, 1.4, 2.5, .3, 0, 1.25, .1); obj('sci', sdG, [-6.95, -1.4], '과학실 문', 1.5);
    const bdG = new THREE.Group(); bdG.position.set(-7.94, 1.75, 2.5); bdG.rotation.y = Math.PI / 2; W.add(bdG); bdG.add(at(box(2.6, 1.5, .05, M(0xc8a165, { r: .9 })), 0, 0, 0)); bdG.add(at(box(2.7, 1.6, .03, darkM), 0, 0, -.02));
    const pieT = ctex(256, 160, (g, w, h) => { g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, h); TXT(g, '6학년 3반 장래 희망', w / 2, 16, 16, '#bf360c'); let a0 = -Math.PI / 2; for (const [, p, col] of PIE) { const a1 = a0 + p / 100 * Math.PI * 2; g.fillStyle = col; g.beginPath(); g.moveTo(80, 92); g.arc(80, 92, 58, a0, a1); g.closePath(); g.fill(); a0 = a1; } PIE.forEach(([n, p, col], i) => { g.fillStyle = col; g.fillRect(156, 40 + i * 22, 12, 12); TXT(g, `${n} ${p}%`, 210, 47 + i * 22, 14, '#333'); }); });
    const pieP = new THREE.Mesh(new THREE.PlaneGeometry(.95, .6), M(0xffffff, { r: .9, map: pieT })); pieP.position.set(-.6, .15, .035); bdG.add(pieP);
    for (let i = 0; i < 7; i++) { const pp = new THREE.Mesh(new THREE.PlaneGeometry(.26, .2), M([0xfff59d, 0xf8bbd0, 0xb3e5fc, 0xc8e6c9][i % 4], { r: .9 })); pp.position.set(.35 + (i % 3) * .32, .42 - Math.floor(i / 3) * .36, .035); pp.rotation.z = (rr() - .5) * .2; bdG.add(pp); }
    const bdl = label(c, 1.6, .22, '🎓 졸업 축하 게시판', '#ffffff', '#c62828', 26); bdl.position.set(0, .9, .03); bdG.add(bdl);
    hit(c, bdG, 2.6, 1.6, .3, 0, 0, .1); obj('board', bdG, [-6.9, 2.5], '졸업 축하 게시판', 1.5);
    const svG = new THREE.Group(); svG.position.set(-4.4, 0, 3.6); W.add(svG); svG.add(at(box(1.1, .12, 1.1, M(0x9e9e9e, { r: .8 })), 0, .06, 0)); svG.add(at(cyl(.32, .36, .7, M(0x37474f, { r: .55, m: .3 }), 16), 0, .5, 0)); svG.add(at(cyl(.36, .32, .08, M(0x263238, { m: .3 }), 16), 0, .89, 0));
    svG.add(rod(c, [0, .9, 0], [0, 2.5, 0], .07, M(0x455a64, { m: .3, r: .5 }))); svG.add(rod(c, [0, 2.5, 0], [-.9, 2.9, 0], .07, M(0x455a64, { m: .3, r: .5 }))); for (let i = 0; i < 4; i++) svG.add(at(box(.3, .08, .2, M(0xcfd8dc, { m: .6, r: .3 })), (i % 2) * .06 - .03, .98 + i * .085, (i % 2) * .03));
    const svl = label(c, 1.0, .3, '그 시절 교실 난로', '#5d4037', '#fff8e1', 24); svl.position.set(0, .3, .56); svG.add(svl); hit(c, svG, 1.1, 1.3, 1.1, 0, .6, 0); obj('stove', svG, [-4.4, 2.75], '옛날 교실 난로', 1.3);

    /* ---- 1층: 동쪽 (교무실 창 · 문 · 신발장 · 분실물 상자 · 학교 모형) ---- */
    const ofG = new THREE.Group(); ofG.position.set(7.98, 1.8, -.7); ofG.rotation.y = -Math.PI / 2; W.add(ofG); ofG.add(at(box(2.7, .1, .14, trimM), 0, -.58, 0)); ofG.add(at(box(2.7, .1, .14, trimM), 0, .58, 0)); for (const k of [-1, 0, 1]) ofG.add(at(box(.08, 1.2, .12, trimM), k * 1.3, 0, 0));
    const ofGl = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.1), new THREE.MeshBasicMaterial({ map: ctex(256, 128, (g, w, h) => { g.clearRect(0, 0, w, h); const gr = g.createRadialGradient(w / 2, h / 2, h * .3, w / 2, h / 2, w * .6); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(235,245,252,.85)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.arc(rr() * w, rr() < .5 ? rr() * 20 : h - rr() * 20, 2 + rr() * 4, 0, 7); g.fill(); } }), transparent: true, depthWrite: false })); ofGl.position.z = -.01; ofG.add(ofGl);
    const ofl = label(c, .9, .24, '교무실', '#37474f', '#ffffff', 30); ofl.position.set(0, .82, .02); ofG.add(ofl);
    /* 교무실 안 (창 너머) */
    const OF = new THREE.Group(); OF.position.set(8, 0, -.7); W.add(OF); const ofWallM = M(0xe8e4da, { r: .9, side: THREE.BackSide }); OF.add(at(box(4, 3, 5.2, ofWallM), 2, 1.5, -.6));
    const water = new THREE.Mesh(new THREE.PlaneGeometry(4, 5.2), M(0x7fb3d5, { t: true, op: .75, r: .05, m: .1 })); water.rotation.x = -Math.PI / 2; water.position.set(2, .08, -.6); OF.add(water); OF.add(rot(at(new THREE.Mesh(new THREE.PlaneGeometry(4, 5.2), M(0x8d7b68, { r: .9 })), 2, .01, -.6), -Math.PI / 2));
    for (const [x, z] of [[1.2, .6], [1.2, -1.2], [2.8, .6], [2.8, -1.2]]) { OF.add(at(box(1.2, .75, .7, M(0x8d6e63, { r: .6 })), x, .38, z)); OF.add(at(box(.5, .02, .35, M(0xffffff)), x - .2, .76, z)); }
    const emptyL = label(c, .6, .14, '졸업장 상자 자리', '#ffffff', '#c62828', 26); emptyL.rotation.x = -Math.PI / 2; emptyL.position.set(1.2, .77, .45); OF.add(emptyL);
    OF.add(at(box(4, .12, .12, M(0x90a4ae, { m: .4, r: .4 })), 2, 2.85, -.2)); for (let i = 0; i < 9; i++) { const ic = new THREE.Mesh(new THREE.ConeGeometry(.04 + rr() * .03, .25 + rr() * .5, 6), M(0xe3f2fd, { t: true, op: .85, r: .1 })); ic.rotation.x = Math.PI; ic.position.set(1.4 + i * .14, 2.6 - rr() * .1, -.2); OF.add(ic); }
    const kb = new THREE.Group(); kb.position.set(3.95, 1.6, -1.6); kb.rotation.y = -Math.PI / 2; OF.add(kb); kb.add(at(box(.9, .6, .04, M(0x8d6e63)), 0, 0, 0)); for (let i = 0; i < 6; i++) { kb.add(rot(at(cyl(.012, .012, .06, M(0xffd54f, { m: .5 }), 5), -.3 + (i % 3) * .3, .12 - Math.floor(i / 3) * .26, .04), Math.PI / 2)); if (i !== 3) kb.add(at(box(.03, .09, .01, M(0xffd54f, { m: .5 })), -.3 + (i % 3) * .3, .06 - Math.floor(i / 3) * .26, .05)); }
    const ofLt = new THREE.PointLight(0xdfeaff, 4, 6, 1.3); ofLt.position.set(2, 2.5, -.6); OF.add(ofLt);
    hit(c, ofG, 2.7, 1.2, .3, 0, 0, .05); obj('office', ofG, [6.95, -.7], '교무실 창', 1.5);
    const odG = new THREE.Group(); odG.position.set(7.97, 0, -3.35); odG.rotation.y = -Math.PI / 2; W.add(odG); odG.add(at(box(1.1, 2.3, .05, M(0xdfe6ea, { r: .4 })), 0, 1.15, 0)); odG.add(at(box(.7, 1.0, .06, M(0xf4f8fb, { t: true, op: .7 })), 0, 1.5, 0)); odG.add(rot(at(cyl(.03, .03, .1, M(0x9e9e9e, { m: .5 }), 8), .4, 1.05, .05), Math.PI / 2));
    const pud = new THREE.Mesh(new THREE.CircleGeometry(.7, 24), M(0x9cc3dd, { t: true, op: .55, r: .05 })); pud.rotation.x = -Math.PI / 2; pud.scale.set(1, .6, 1); pud.position.set(7.4, .006, -3.35); W.add(pud);
    /* 젖은 장화 발자국: 교무실 문 → 계단 → 2층 → 시계탑 문 */
    const bpT = bootPrint(c); const bpM = new THREE.MeshBasicMaterial({ map: bpT, transparent: true, depthWrite: false });
    const fp = (x, y, z, yaw) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.14, .3), bpM); m.rotation.order = 'YXZ'; m.rotation.set(-Math.PI / 2, yaw, 0); m.position.set(x, y + .008, z); W.add(m); };
    const path = [[7.0, -3.2], [5.6, -2.6], [4.2, -1.6], [3.0, -.4], [2.2, .9], [1.0, 1.4]]; for (let i = 0; i < path.length - 1; i++) { const [x0, z0] = path[i], [x1, z1] = path[i + 1]; const yaw = Math.atan2(-(x1 - x0), -(z1 - z0)); const n = Math.round(Math.hypot(x1 - x0, z1 - z0) / .55); for (let k = 0; k < n; k++) { const u = k / n, s = (k % 2 ? 1 : -1) * .12; fp(x0 + (x1 - x0) * u + Math.cos(yaw) * s, 0, z0 + (z1 - z0) * u - Math.sin(yaw) * s, yaw); } }
    for (let i = 1; i < 18; i += 2) fp(.55 + (i % 4 ? .14 : -.04), (i + 1) * .2, .8 - i * RUN - RUN / 2, 0); for (const z of [-4.3, -4.8, -5.3]) fp(.3 + (z === -4.8 ? -.2 : 0), MZ, z, 0);
    const prG = new THREE.Group(); prG.position.set(4.4, 0, -1.4); W.add(prG); hit(c, prG, 2.4, .2, 1.4, 0, .05, 0); obj('prints', prG, [4.6, -.6], '젖은 장화 발자국', 1.3);
    const shG = new THREE.Group(); shG.position.set(7.68, 0, 3.6); W.add(shG); const shM = M(0xffffff, { r: .6, map: plankTex(c, [1, 1], [190, 150, 104], { n: 6 }) }); shG.add(at(box(.6, 1.7, 3.0, shM), 0, .85, 0));
    for (let r2 = 0; r2 < 5; r2++) for (let k = 0; k < 6; k++) { const y = .18 + r2 * .32, z = -1.25 + k * .5; shG.add(at(box(.04, .26, .42, M(0x4e342e, { r: .8 })), -.29, y + .12, z)); if ((r2 * 7 + k * 3) % 4 !== 0) shG.add(at(box(.24, .08, .14, M([0xffffff, 0xe53935, 0x1e88e5, 0xfdd835, 0x43a047][(r2 + k) % 5], { r: .6 })), -.2, y + .04, z)); }
    const shl = label(c, 1.2, .2, '신발장', '#5d4037', '#fff8e1', 26); shl.position.set(-.31, 1.78, 0); shl.rotation.y = -Math.PI / 2; shG.add(shl); hit(c, shG, .7, 1.7, 3.0, 0, .85, 0); obj('shoes', shG, [6.75, 3.6], '신발장', 1.4);
    const lsG = new THREE.Group(); lsG.position.set(6.7, 0, 5.35); W.add(lsG); lsG.add(at(box(.7, .5, .5, M(0xc19a6b, { r: .9 })), 0, .25, 0)); const lsl = label(c, .6, .14, '분실물 상자', '#ffffff', '#5d4037', 28); lsl.position.set(0, .34, -.26); lsl.rotation.y = Math.PI; lsG.add(lsl);
    lsG.add(rot(at(box(.18, .22, .05, M(0xe53935, { r: .9 })), -.15, .55, 0), 0, 0, .4)); lsG.add(rod(c, [.05, .45, -.05], [.3, .7, .1], .02, M(0xfff8e1))); lsG.add(at(box(.3, .06, .2, M(0x3949ab, { r: .9 })), .1, .52, .08));
    hit(c, lsG, .7, .7, .5, 0, .3, 0); obj('lost', lsG, [5.9, 5.0], '분실물 상자', 1.3);
    /* 학교 모형 (유리 상자) */
    const mdG = new THREE.Group(); mdG.position.set(4.2, 0, 1.8); W.add(mdG); mdG.add(at(box(1.9, .85, 1.3, M(0x6d4c41, { r: .55 })), 0, .425, 0));
    const mgl = M(0xe3f2fd, { t: true, op: .16, r: .05 }); mgl.depthWrite = false; mdG.add(at(box(1.8, .7, 1.2, mgl), 0, 1.2, 0));
    const mod = new THREE.Group(); mod.position.set(0, .86, 0); mdG.add(mod); mod.add(at(box(1.4, .02, .9, M(0xffffff, { r: .9 })), 0, .01, 0)); mod.add(at(box(1.2, .16, .24, M(0xffffff, { r: .9, map: brickTex(c, [2, .4]) })), 0, .1, .05)); mod.add(at(box(1.25, .03, .3, M(0x5d6b77)), 0, .195, .05)); mod.add(at(box(.24, .5, .22, M(0xffffff, { r: .9, map: brickTex(c, [.5, 1]) })), 0, .27, -.15)); mod.add(rot(at(new THREE.Mesh(new THREE.ConeGeometry(.2, .16, 4), M(0x4a5560)), 0, .6, -.15), 0, Math.PI / 4));
    const mcf = new THREE.Mesh(new THREE.CircleGeometry(.035, 16), M(0xfffde7)); mcf.position.set(0, .42, -.035); mod.add(mcf); const rul = at(box(.025, .12, .004, M(0xffe082)), .08, .42, -.03); mod.add(rul);
    const mcard = label(c, .36, .18, '축척 1 : 50', '#ffffff', '#bf360c', 30); mcard.rotation.x = -.6; mcard.position.set(.5, .1, .34); mod.add(mcard);
    for (let i = 0; i < 6; i++) mod.add(at(cyl(.02, .03, .07, M(0x2f5a3a), 6), -.6 + i * .24, .04, .38));
    hit(c, mdG, 1.9, 1.6, 1.3, 0, .8, 0); obj('model', mdG, [4.2, 3.0], '학교 모형 (유리 상자)', 1.6);

    /* ---- 창밖: 눈 덮인 앞마당과 운동장 (짚라인이 보여요) ---- */
    const PG = playground(c, [3, -37], { n: 34, look: [3, -50], minZ: -55 }); PG.g.position.set(0, -.03, 71); W.add(PG.g);
    const yard = new THREE.Group(); yard.position.z = 6; W.add(yard); yard.add(at(box(3, .02, 16, M(0x9e9e9e, { r: .9 })), 0, .0, 8)); for (const k of [-1, 1]) { yard.add(at(box(.6, .5, 14, M(0xffffff, { r: .8 })), k * 1.9, .1, 9)); for (let i = 0; i < 3; i++) { const t = snowPine(c, 3 + rr()); t.position.set(k * (5 + i * 3.5), 0, 4 + i * 4); yard.add(t); } yard.add(at(cyl(.05, .05, 3.2, M(0x37474f), 6), k * 2.6, 1.6, 12)); yard.add(at(sph(.18, M(0xfff8e1, { e: 0xffe082, ei: .6 }), 10), k * 2.6, 3.25, 12)); }
    yard.add(at(snowman(c, 1.1), -4.5, 0, 9)); yard.add(at(cyl(.06, .06, 9, M(0xcfd8dc, { m: .4 }), 8), 7, 4.5, 6)); 
    const ZT = [2.4, 20.5, -6.9], ZB = [3, 2.7, 34]; W.add(rod(c, ZT, ZB, .025, M(0x37474f, { m: .5, r: .4 }), 5));
    const mtn = mountainRing(c, 62, 16, ['#eef4f8', '#c4d3df', '#97aabb'], 5, 1, ['rgba(255,255,255,.5)', 'rgba(200,215,228,.5)', 'rgba(120,140,160,.35)', 'rgba(250,250,255,.4)']); mtn.position.y = 6; P.add(mtn);
    const TW = towerOut(c, { ghost: false }); TW.position.set(0, 4, -9.6); W.add(TW);
    /* 햇살 기둥과 먼지 */
    const shaftT = ctex(64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,244,214,.9)'); gr.addColorStop(1, 'rgba(255,244,214,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
    const shafts = []; for (const sx of [-1, 1]) { const geo = new THREE.BufferGeometry(); const x0 = sx * 4.8 - 1.5, x1 = sx * 4.8 + 1.5; geo.setAttribute('position', new THREE.Float32BufferAttribute([x0, 6.4, 5.9, x1, 6.4, 5.9, x1 + .8, 0, .6, x0 + .8, 0, .6], 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 1, 1, 1, 1, 0, 0, 0], 2)); geo.setIndex([0, 1, 2, 0, 2, 3]);
      const sm2 = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: shaftT, transparent: true, opacity: .16, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); W.add(sm2); shafts.push(sm2);
      const patch = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 3.0), new THREE.MeshBasicMaterial({ map: glowTex(c, '255,236,190'), transparent: true, opacity: .45, depthWrite: false, blending: THREE.AdditiveBlending })); patch.rotation.x = -Math.PI / 2; patch.scale.set(1, 1.5, 1); patch.position.set(sx * 4.8 + .8, .01, 1.6); W.add(patch); }
    const motes = []; const mT = glowTex(c, '255,250,230'); for (let i = 0; i < 46; i++) { const sp = sprite(c, mT, .05 + rr() * .04, .8); sp.position.set((rr() < .5 ? -1 : 1) * (3.6 + rr() * 2.6), .4 + rr() * 5.4, 1 + rr() * 4.6); W.add(sp); motes.push([sp, rr() * 6]); }
    return { P, W, camR: camera, fade, sky, leaf, sDoor, sKpL, tcDoors, bino, crank, phFrames, phDrw, lockLamp, icL, shafts, motes, crowd: PG.crowd, kpT };
  },
  objects: {
    icom(a) {
      if (needGround(a)) return;
      if (!a.flag('ic1')) { a.setFlag('ic1'); a.done('icom'); a.look('📞 인터폰 — 교감 선생님', '<div class="paper" style="line-height:1.75">“치직— 졸업생 대표구나! 교감 선생님이야, 지금 현관 밖이란다. 큰일 났어. 학교 시계가 <b>전부 3시 14분</b>에 멈췄어. 우리 학교 시계는 모두 시계탑의 <b>어미 시계</b>를 따라 움직이고, 현관 자동문도 어미 시계가 <b>10시 종</b>을 쳐야 열리거든.<br>게다가 새벽에 <b>교무실 수도관</b>이 터져서 물바다인데, 거기 있던 <b>졸업장 상자</b>랑 <b>종탑 열쇠</b>가 감쪽같이 없어졌어! 주무관님은 새벽부터 연락이 안 되고… 야간 경비 아저씨는 <b>새벽 3시 14분</b>에 시계탑 창에 <b>하얀 유령</b>이 서 있는 걸 봤대. 종도 딱 <b>한 번</b> ‘땡—’ 울렸다나.<br>전통대로 <b>10시 정각</b>, 종이 열 번 울릴 때 졸업생 대표가 졸업장 상자를 들고 들어와야 졸업식이 시작돼. 시계탑 문은 <b>2층 전시 난간 가운데</b>에 있고, ‘졸업생 대표 시험’ 문제를 풀어야 열려. 아, 오늘 깜짝 순서인 <b>졸업 축하 짚라인</b> 도르래는 과학 선생님이 <b>과학실 도구장</b>에 넣어 두셨대!”</div>', 'icom'); return; }
      let m;
      if (!a.flag('sciOpen')) m = a.flag('board') ? '“원그래프는 모두 20명이야. 25 %는 20명 중 몇 명일까? 백분율을 사람 수로 바꿔 봐!”' : '“과학 선생님이 과학실 문 번호를 <b>졸업 축하 게시판</b>에 숨겨 두셨대.”';
      else if (!a.flag('photos')) m = '“2층 ‘백 년 사진 길’은 너희 반이 만든 전시잖아. 사진을 <b>오래된 것부터</b> 걸면 서랍이 열리지!”';
      else if (!a.flag('trophy')) m = '“사진 서랍에서 나온 열쇠는 2층 <b>트로피장</b> 열쇠야. 옛 시계탑 유물이 들어 있어.”';
      else if (!a.flag('sun')) m = '“과학실 창으로 안마당 <b>해시계</b>가 보여. 쌍안경으로 보면 지금 시각을 알 수 있을 거야!”';
      else if (!a.has('woil') && !a.flag('woilUsed')) m = '“이렇게 추우면 기계 기름도 꿀처럼 굳어. <b>따뜻하게</b> 데울 방법이 없을까? 분실물 상자에 손난로가 있던데.”';
      else if (!a.flag('tdoor')) m = '“시계판 <b>한 바퀴</b>의 길이! 학교 모형의 <b>축척</b>과 과학실 칠판의 <b>원주율</b>을 함께 봐.”';
      else m = '“어서 시계탑으로! 10시까지 얼마 안 남았어!”';
      a.toast(`📞 ${m}`, 4300);
    },
    door(a, sel) { if (needGround(a)) return; if (sel) { a.toast('현관 자동문은 열쇠 구멍이 없어요. 시계탑 어미 시계가 10시 종을 쳐야 열린대요.', 2400); return; } a.toast('유리문 밖에 눈 덮인 앞마당이 보여요. 문은 꿈쩍도 안 해요. 문 위 시계는 <b>3시 14분</b>에 멈춰 있어요.', 2800); },
    umb(a) { if (needGround(a)) return; a.toast('우산꽂이예요. 어젯밤 눈 때문에 우산이 가득… 우산 끝에서 녹은 물이 똑똑 떨어져요.', 2400); },
    stove(a) { if (needGround(a)) return; a.toast('‘그 시절 교실 난로’ 전시예요. 옛날에는 난로 위에 양은 도시락을 쌓아 데워 먹었대요. 지금은 불이 없어 차가워요.', 3000); },
    board(a) { if (needGround(a)) return; a.setFlag('board'); a.look('🎓 졸업 축하 게시판', `${pieSVG()}<p>게시판 가득 롤링 페이퍼와 사진이 붙어 있어요. “우리 반 꿈 지도” 원그래프도 있어요.</p>`, 'pie'); },
    sci(a, sel) {
      if (needGround(a)) return; const r = a.refsOf(0); if (busy1(r)) return;
      if (a.flag('sciOpen')) { a.toast('과학실로 들어가요.', 900); setTimeout(() => a.goRoom(1), 300); return; }
      if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '과학실 문 번호', intro: '<p>문에 붙은 노란 쪽지: “이번 주 과학실 번호는 현관 <b>졸업 축하 게시판</b>에 숨겨 뒀지! 원그래프에서 <b>과학자</b>가 꿈인 친구 수, <b>선생님</b>이 꿈인 친구 수를 차례로 눌러요. — 과학 선생님 🧪”</p>', placeholder: '두 자리 수', max: 4, answer: '56',
        wrong: v => { v = String(v).replace(/\D/g, ''); return v === '2530' ? '백분율(%)을 그대로 눌렀어요. 20명 중에 몇 명인지로 바꿔요. (25 % = 100명 중 25명)' : v === '65' ? '순서가 바뀌었어요. 과학자 수를 먼저!' : v === '5' || v === '6' ? '두 사람 수를 차례로 이어서 눌러요.' : v === '2030' || v === '3025' ? '백분율이 아니라 사람 수로 바꿔요.' : v === '46' || v === '54' || v === '45' ? '다시 계산해요: 20 × 0.25, 20 × 0.30' : null; },
        ok: '삐리릭! 과학실 문이 열렸어요.', onSolve: () => { a.setFlag('sciOpen'); a.done('sci'); const r2 = a.refsOf(0); if (r2) r2.sd = 0; setTimeout(() => a.goRoom(1), 1500); } });
    },
    office(a, sel) { if (needGround(a)) return; if (sel) { a.toast('창이 꽉 닫혀 있어요. 교무실 안은 물바다라 들어갈 수 없어요.', 2000); return; } a.setFlag('office'); a.look('교무실 창 너머', `${officeSVG()}<p>천장의 <b>수도관이 터져</b> 고드름이 매달리고 바닥은 물바다예요. 물은 얼면 <b>부피가 늘어나서</b> 꽁꽁 언 밤에 수도관을 터뜨리기도 해요.<br>책상의 <b>졸업장 상자 자리</b>는 텅 비었고, 열쇠 걸이의 <b>종탑</b> 고리도 비었어요. 젖은 장화 발자국이 교무실 문에서 나와 있어요.</p>`, 'office'); },
    prints(a) { if (needGround(a)) return; a.setFlag('prints'); a.done('prints'); a.toast('큰 장화 발자국(어른 발이에요)이 교무실 문 앞 물웅덩이에서 나와 <b>큰 계단 위</b>로 이어져요. 2층 시계탑 문 쪽으로 간 것 같아요!', 3400); },
    shoes(a) { if (needGround(a)) return; a.setFlag('shoes'); a.done('shoes'); a.toast('신발장 맨 위 칸 ‘주무관 박종수’ 칸에 <b>실내화</b>만 놓여 있어요. 늘 신는 <b>장화</b>는 없어요… 주무관님이 장화를 신고 어디 가셨을까요?', 3400); },
    lost(a) { if (needGround(a)) return; if (a.flag('lost')) { a.toast('분실물 상자에는 장갑 한 짝, 리코더, 줄넘기만 남았어요.', 1800); return; } a.setFlag('lost'); a.done('lost'); a.give('warmer', '뜯지 않은 흔드는 손난로예요. 흔들면 철가루가 산소와 만나 따뜻해져요.'); },
    model(a) { if (needGround(a)) return; a.setFlag('model'); a.look('솔빛초 백 년 모형', `${modelSVG()}<p>유리 상자 속 학교 모형이에요. 시계탑 모형의 시계판 옆에 작은 자가 세워져 있어요. 모형 시계판의 지름은 <b>4 cm</b>, 모형의 축척은 <b>1 : 50</b>이에요.</p>`, 'model'); },
    stairs(a) {
      const r = a.refsOf(0); if (busy1(r)) return; if (UPF(a)) { a.toast('지금은 2층이에요.', 1000); return; }
      a.setFlag('stairs'); a.setFlag('up'); if (r) { r.cl = 0; r.dn = undefined; const S = a.S; r.y0 = S && typeof S.yaw === 'number' ? S.yaw : 0; r.x0 = S && typeof S.x === 'number' ? S.x : 0; r.z0 = S && typeof S.z === 'number' ? S.z : 1.6; }
      a.toast('붉은 카펫이 깔린 큰 계단을 올라가요. 젖은 발자국도 위로 이어져요…', 2200);
    },
    down(a) { const r = a.refsOf(0); if (busy1(r)) return; if (!UPF(a)) return; a.setFlag('up', false); if (r) { r.dn = 0; r.cl = undefined; const S = a.S; r.y0 = S && typeof S.yaw === 'number' ? S.yaw : 0; r.x0 = S && typeof S.x === 'number' ? S.x : 0; r.z0 = S && typeof S.z === 'number' ? S.z : -4.5; } a.toast('계단을 내려가요.', 1200); },
    photos(a, sel) {
      if (needUp(a)) return; const r = a.refsOf(0); if (busy1(r)) return;
      if (a.flag('photos')) { a.look('백 년 사진 길', `<div style="display:flex;gap:4px;flex-wrap:wrap;justify-content:center">${['old', 'r419', 'olym', 'cup'].map(k => photoSVG(k)).join('')}</div><p>1회부터 100회까지, 솔빛초의 백 년이 이어져요.</p>`, 'photos'); return; }
      if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'order', title: '백 년 사진 길', intro: '<p>6학년 3반이 만든 졸업 전시예요. 상자 속 사진 카드를 <b>오래된 것부터</b> 차례로 걸면 아래 서랍이 열려요.</p><p class="small">잠깐! 사진이 아닌 것도 하나 섞여 있대요.</p>',
        items: Object.keys(PHOTO).map(k => ({ k, n: PHOTO[k][0], svg: photoSVG(k) })), order: ['old', 'r419', 'olym', 'cup'],
        ok: '딸깍! 사진이 모두 걸리자 아래 서랍이 스르륵 열려요.', onSolve: () => { a.setFlag('photos'); a.done('photos'); const r2 = a.refsOf(0); if (r2) r2.ph = 0; a.give('tkey', '‘트로피장’ 이름표가 달린 작은 열쇠예요.');
          setTimeout(() => { a.give('plB', '전시 준비 때 창고에서 찾은 옛 동판 조각이래요. 원래 어디 있던 건지 아무도 몰라요.'); setTimeout(() => a.look('🥉 동판 조각 (4시~8시 부분)', `${plateSVG(['plB'])}<p>둥근 동판의 <b>아래쪽 조각</b>이에요. 테두리에 시계처럼 눈금이 있고, <b>5시 자리에 9</b>, <b>7시 자리에 2</b>가 새겨져 있어요. 가운데 글씨: “…종지기 솔이가 태어난 해”</p>`, 'plB'), 1300); }, 900); } });
    },
    trophy(a, sel) {
      if (needUp(a)) return;
      if (a.flag('trophy')) { a.toast('트로피장 문이 열려 있어요. 금빛 트로피가 반짝여요.', 1500); return; }
      if (sel === 'tkey') { a.take('tkey'); a.setFlag('trophy'); a.done('trophy'); const r = a.refsOf(0); if (r) r.tc = 0; a.give('crank', '시계탑 시계의 추를 감아 올리는 옛 태엽 손잡이예요. 이름표: ‘1926 시계탑 유물’');
        setTimeout(() => a.give('bino', '‘1985 과학 탐구 대회 금상’ 상품 쌍안경이에요. 멀리 있는 것을 크게 볼 수 있어요.'), 1600); return; }
      if (sel) { a.wrongItem(); return; }
      a.toast('유리문 트로피장이 잠겨 있어요. 안에 트로피와 <b>쌍안경</b>, 그리고 ‘시계탑 유물’ 이름표가 붙은 <b>태엽 손잡이</b>가 보여요.', 3000);
    },
    tdoor(a, sel) {
      if (needUp(a)) return; const r = a.refsOf(0); if (busy1(r)) return;
      if (a.flag('tdoor')) {
        const miss = []; if (!a.has('crank')) miss.push('태엽 손잡이'); if (!a.has('pulley')) miss.push('짚라인 도르래'); if (!a.has('plB') || !a.has('plC')) miss.push('동판 조각 2개'); if (!a.has('woil') && !(a.has('oil') && a.has('warmer'))) miss.push('얼지 않게 데운 기계 기름'); if (!a.flag('sun')) miss.push('지금 시각(해시계 보기)');
        if (miss.length) { a.toast(`잠깐! 시계탑 문은 닫히면 저절로 잠겨서 돌아올 수 없어요. 아직 챙기지 않은 것: <b>${miss.join(', ')}</b>`, 3800); return; }
        a.done('tdoor'); if (r) r.go = 0; a.toast('좁은 나선 계단을 빙글빙글 올라가요… 시계탑 기계실로!', 2600); setTimeout(() => { const r3 = a.refsOf(2); if (r3) r3.ar = 0; a.goRoom(2); }, 2600); return; }
      if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'text', title: '졸업생 대표 시험', intro: '<p>문 옆 놋쇠 상자: “백 년 전통! 졸업생 대표만 이 문을 열 수 있다. <b>우리 학교 시계탑 시계판 한 바퀴(둘레)의 길이는 몇 m인가?</b>”</p><p class="small">소수로 써요. 시계판은 동그라미예요. 크기는 1층 학교 모형에서 찾아봐요.</p>', placeholder: '예) 1.23', max: 8, answer: ['6.28', '6.28m'],
        wrong: v => { v = String(v).replace(/\s|m$/gi, ''); return v === '12.56' ? '지름을 4로 계산했어요. 모형의 4 cm는 진짜 크기의 1/50이에요. 진짜 지름부터 구해요!' : v === '0.1256' || v === '1256' || v === '0.12' ? '모형 크기로 계산했어요. 축척 1 : 50으로 진짜 지름을 먼저 구해요.' : v === '628' ? 'cm로 계산했어요. 답은 m로!' : v === '314' || v === '3.14' ? '지름이 1 m일 때의 둘레예요. 진짜 지름은 몇 m일까요?' : v === '200' || v === '2' ? '그건 시계판의 지름이에요. 한 바퀴(원주) = 지름 × 원주율!' : v === '6.3' || v === '6' || v === '6.2' ? '원주율 3.14로 끝까지 계산해요.' : v === '1.57' ? '반지름이 아니라 지름에 원주율을 곱해요.' : null; },
        ok: '덜커덩! 놋쇠 상자가 열리며 시계탑 문 빗장이 풀렸어요.', onSolve: () => { a.setFlag('tdoor'); const r2 = a.refsOf(0); if (r2) r2.td = 0; setTimeout(() => a.toast('문 너머로 좁은 나선 계단이 위로 이어져요. 젖은 발자국도요! 준비가 되면 다시 문을 눌러 올라가요.', 3600), 1300); } });
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0); if (!r || !r.W) return; const S = a.S, hasS = S && typeof S.x === 'number';
    for (const [sp, ph] of r.motes) { sp.position.y += Math.sin(tt * .5 + ph) * .002; sp.position.x += Math.cos(tt * .3 + ph) * .0015; }
    r.shafts.forEach((s, i) => { s.material.opacity = .14 + .03 * Math.sin(tt * .7 + i * 2); });
    r.icL.visible = !a.flag('ic1') ? Math.sin(tt * 5) > 0 : true;
    r.crowd.forEach((p, i) => { if (i % 3 === 0) p.arms[1].rotation.z = 2.4 + Math.sin(tt * 4 + i) * .4; });
    if (a.flag('sciOpen')) { if (r.sd === undefined) r.sd = 40; r.sd += dt; r.sDoor.rotation.y = 1.45 * sm(r.sd, 0, 1.0); r.sKpL.material.color.set(0x00e676); r.sKpL.material.emissive.set(0x00e676); }
    if (a.flag('photos')) { if (r.ph === undefined) r.ph = 40; r.ph += dt; r.phFrames.forEach((p, i) => { p.visible = r.ph > .3 + i * .35; }); r.phDrw.position.z = .25 + .3 * sm(r.ph, 1.5, 2.3); }
    if (a.flag('trophy')) { if (r.tc === undefined) r.tc = 40; r.tc += dt; const u = sm(r.tc, 0, 1); r.tcDoors[0].rotation.y = -1.5 * u; r.tcDoors[1].rotation.y = 1.5 * u; r.crank.visible = r.tc < 1.2; r.bino.visible = r.tc < 2.6; }
    if (a.flag('tdoor')) { if (r.td === undefined) r.td = 40; r.td += dt; r.leaf.rotation.y = 1.6 * sm(r.td, 0, 1.4); }
    /* 2층 오르내리기 */
    const MZ = 3.6, RUN = 4.6 / 18; const liftAt = z => MZ * clamp((.85 - z) / 4.65, 0, 1);
    let cam = null, lift = UPF(a) ? MZ : 0;
    const ease = (y0, y1, u) => { let d = y1 - y0; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return y0 + d * u; };
    if (r.cl !== undefined && r.cl < 4.4) { r.cl += dt; const e = r.cl; const u0 = sm(e, 0, .7); const zz = e < .7 ? r.z0 + (1.65 - r.z0) * u0 : 1.65 + (-4.8 - 1.65) * sm(e, .7, 4.2); const xx = e < .7 ? r.x0 * (1 - u0) : 0;
      cam = { x: xx, z: zz, yaw: ease(r.y0, 0, u0), pitch: .1 * sm(e, .5, 1.2) * (1 - sm(e, 3.6, 4.3)) }; lift = liftAt(zz); }
    else if (r.dn !== undefined && r.dn < 3.9) { r.dn += dt; const e = r.dn; const u0 = sm(e, 0, .7); const zz = e < .7 ? r.z0 + (-4.45 - r.z0) * u0 : -4.45 + (1.75 + 4.45) * sm(e, .7, 3.7); const xx = e < .7 ? r.x0 * (1 - u0) : 0;
      cam = { x: xx, z: zz, yaw: ease(r.y0, Math.PI, u0), pitch: -.22 * sm(e, .4, 1.0) * (1 - sm(e, 3.0, 3.8)) }; lift = liftAt(zz); }
    else if (r.go !== undefined) { r.go += dt; cam = { x: 0, z: -5.0 - .9 * sm(r.go, .3, 2.4), yaw: 0, pitch: .1 }; lift = MZ; fadeTo(r, sm(r.go, 1.6, 2.5)); }
    else if (hasS) { /* 자유롭게 걸을 때: 층마다 다른 벽·물건 */
      let x = S.x, z = S.z; const push = (cx, cz, rad) => { const dx = x - cx, dz = z - cz, d = Math.hypot(dx, dz); if (d < rad && d > 1e-4) { x = cx + dx / d * rad; z = cz + dz / d * rad; } };
      const rect = (x0, x1, z0, z1) => { if (x > x0 && x < x1 && z > z0 && z < z1) { const m = [x - x0, x1 - x, z - z0, z1 - z], k = m.indexOf(Math.min(...m)); if (k === 0) x = x0; else if (k === 1) x = x1; else if (k === 2) z = z0; else z = z1; } };
      if (UPF(a)) { if (z > -4.12) z = -4.12; rect(3.0, 6.6, -6.2, -5.2); rect(-5.8, -3.8, -6.2, -5.25); }
      else { rect(-1.95, 1.95, -9, 1.1); z = Math.max(z, -4.02); for (const xx of [-5.2, -2.1, 2.1, 5.2]) push(xx, -3.97, .52); rect(2.95, 5.45, .85, 2.75); push(-4.4, 3.6, .9); push(3.0, .4, .62); push(-3.0, .4, .62); rect(7.0, 9, 1.9, 5.3); push(6.7, 5.35, .75); push(-1.9, 5.4, .5); rect(3.1, 6.5, 5.38, 9); rect(-6.5, -3.1, 5.38, 9); }
      if (x !== S.x || z !== S.z) { S.x = x; S.z = z; if (r.camR && !heroesOf(r).some(h => h.visible)) { r.camR.position.x = x; r.camR.position.z = z; } } }
    camApply(r, a, cam, lift);
    if (r.go === undefined) fadeTo(r, 0);
  },
};
/* ================= 방 2: 옛 과학실 ================= */
const chalkSVG = () => SV('0 0 560 330', 500, `<rect width="560" height="330" fill="#2f5d4a"/><rect x="0" y="318" width="560" height="12" fill="#8d6e63"/>
  <text x="280" y="34" font-size="21" text-anchor="middle" fill="#fffde7">✏️ 졸업 전 마지막 복습 (6학년)</text>
  <text x="22" y="72" font-size="17" fill="#fff59d">① 원주율 = 원주 ÷ 지름 = 3.14…</text><text x="48" y="96" font-size="17" fill="#ffffff">→ 원주(한 바퀴) = 지름 × <tspan fill="#ffab91" font-size="20">3.14</tspan></text>
  <circle cx="470" cy="84" r="34" fill="none" stroke="#fff" stroke-width="2"/><path d="M436,84 h68" stroke="#80deea" stroke-width="2"/><text x="470" y="78" font-size="12" text-anchor="middle" fill="#80deea">지름</text>
  <text x="22" y="138" font-size="17" fill="#fff59d">② 맞물린 톱니바퀴: 잇수가 많을수록 천천히 돌아요.</text><text x="48" y="162" font-size="16" fill="#ffffff">잇수 10 : 30 → 도는 횟수는 거꾸로 3 : 1</text>
  <text x="22" y="200" font-size="17" fill="#fff59d">③ 시계 속 톱니: 분침이 <tspan fill="#ffab91">12바퀴</tspan> 돌 때 시침은 1바퀴 (12 : 1)</text>
  <text x="22" y="240" font-size="17" fill="#fff59d">④ 해시계: 막대 그림자 끝이 가리키는 눈금이 지금 시각!</text><text x="48" y="264" font-size="16" fill="#ffffff">큰 눈금 = 1시간, 사이의 작은 금 = 10분</text>
  <text x="380" y="300" font-size="18" fill="#f8bbd0">졸업 축하해! 🌸 — 과학쌤</text>
  <rect x="22" y="282" width="150" height="28" rx="4" fill="#263238"/><text x="97" y="302" font-size="14" text-anchor="middle" fill="#ff8a80">벽시계 3:14 멈춤</text>`, '#2f5d4a');
const gearSVG = () => { const g2 = (cx, cy, R, n, col) => { let d = ''; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, s = Math.PI * 2 / n; const P = (r, b) => `${(cx + Math.cos(b) * r).toFixed(1)},${(cy + Math.sin(b) * r).toFixed(1)}`; d += `${i ? 'L' : 'M'}${P(R, a)} L${P(R + 9, a + s * .22)} L${P(R + 9, a + s * .5)} L${P(R, a + s * .72)} `; } return `<path d="${d}Z" fill="${col}" stroke="#5d4037" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="${R * .22}" fill="#fff"/>`; };
  return SV('0 0 520 300', 480, `<rect width="520" height="300" fill="#fff8e1"/>${g2(140, 150, 34, 10, '#ffcc80')}${g2(262, 150, 96, 30, '#90caf9')}<text x="140" y="250" font-size="17" text-anchor="middle" fill="#e65100">작은 톱니 10개</text><text x="262" y="282" font-size="17" text-anchor="middle" fill="#1565c0">큰 톱니 30개</text>
  <text x="380" y="60" font-size="16" fill="#4e342e">작은 톱니가</text><text x="380" y="84" font-size="16" fill="#4e342e"><tspan fill="#e65100">3바퀴</tspan> 돌면</text><text x="380" y="108" font-size="16" fill="#4e342e">큰 톱니는 <tspan fill="#1565c0">1바퀴</tspan>!</text>
  <text x="380" y="150" font-size="14" fill="#6d4c41">잇수의 비 10 : 30</text><text x="380" y="172" font-size="14" fill="#6d4c41">= 1 : 3</text><text x="380" y="194" font-size="14" fill="#6d4c41">도는 횟수의 비</text><text x="380" y="216" font-size="14" fill="#6d4c41">= 3 : 1</text>`); };
const balsamSVG = () => { const cyl2 = (x, left, wet, leaves, nm) => `<rect x="${x}" y="110" width="56" height="170" rx="6" fill="#e3f2fd" stroke="#78909c" stroke-width="2"/><rect x="${x + 3}" y="${280 - left * 7.5}" width="50" height="${left * 7.5 - 3}" fill="#81d4fa"/>${[0, 5, 10, 15, 20].map(v => `<line x1="${x}" y1="${280 - v * 7.5}" x2="${x + 14}" y2="${280 - v * 7.5}" stroke="#455a64"/><text x="${x - 6}" y="${284 - v * 7.5}" font-size="11" text-anchor="end" fill="#455a64">${v}</text>`).join('')}
    <path d="M${x + 28},110 v-70" stroke="#689f38" stroke-width="4"/>${leaves ? [0, 1, 2, 3, 4, 5].map(i => `<ellipse cx="${x + 28 + (i % 2 ? 16 : -16)}" cy="${50 + i * 10}" rx="16" ry="6" fill="#558b2f" transform="rotate(${i % 2 ? -25 : 25} ${x + 28 + (i % 2 ? 16 : -16)} ${50 + i * 10})"/>`).join('') + `<circle cx="${x + 28}" cy="36" r="6" fill="#ec407a"/>` : ''}
    <path d="M${x - 14},112 Q${x - 20},10 ${x + 28},6 Q${x + 76},10 ${x + 70},112 Z" fill="${wet ? 'rgba(225,245,254,.5)' : 'rgba(240,240,240,.35)'}" stroke="#90a4ae" stroke-dasharray="4 3"/>${wet ? [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<circle cx="${x - 6 + (i * 37) % 76}" cy="${24 + (i * 23) % 80}" r="3" fill="#4fc3f7"/>`).join('') : ''}
    <text x="${x + 28}" y="300" font-size="15" text-anchor="middle" fill="#37474f">${nm}</text>`;
  return SV('0 0 520 320', 480, `<rect width="520" height="320" fill="#fafafa"/><text x="260" y="24" font-size="17" text-anchor="middle" fill="#33691e">봉선화 증산 실험 (이틀 전 물 20 mL씩)</text>${cyl2(110, 2, true, true, '(가) 잎이 있는 것')}${cyl2(330, 17, false, false, '(나) 잎을 모두 딴 것')}
  <text x="190" y="196" font-size="15" fill="#0277bd">남은 물</text><text x="190" y="216" font-size="20" fill="#0277bd">2 mL</text><text x="410" y="196" font-size="15" fill="#0277bd">남은 물</text><text x="410" y="216" font-size="20" fill="#0277bd">17 mL</text>`); };
const sundialSVG = () => { const cx = 260, cy = 250, R = 190; let s = '';
  for (let h = 6; h <= 18; h++) { const a = Math.PI + (h - 6) / 12 * Math.PI; const x1 = cx + Math.cos(a) * R, y1 = cy + Math.sin(a) * R * .62; s += `<line x1="${cx}" y1="${cy}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="#6d4c41" stroke-width="2"/><text x="${(cx + Math.cos(a) * (R + 16)).toFixed(1)}" y="${(cy + Math.sin(a) * (R + 16) * .62 + 6).toFixed(1)}" font-size="17" text-anchor="middle" fill="#3e2723" font-weight="bold">${h > 12 ? h - 12 : h}</text>`;
    if (h < 18) for (let k = 1; k < 6; k++) { const b = a + k / 6 / 12 * Math.PI; s += `<line x1="${(cx + Math.cos(b) * R * .84).toFixed(1)}" y1="${(cy + Math.sin(b) * R * .84 * .62).toFixed(1)}" x2="${(cx + Math.cos(b) * R).toFixed(1)}" y2="${(cy + Math.sin(b) * R * .62).toFixed(1)}" stroke="#8d6e63" stroke-width="1.5"/>`; } }
  const sa = Math.PI + (9 + 50 / 60 - 6) / 12 * Math.PI; const sx = cx + Math.cos(sa) * R * .97, sy = cy + Math.sin(sa) * R * .97 * .62;
  return SV('0 0 520 300', 480, `<rect width="520" height="300" fill="#f2f6f9"/><ellipse cx="${cx}" cy="${cy}" rx="${R + 26}" ry="${(R + 26) * .62}" fill="#d7c29a" stroke="#8d6e63" stroke-width="3"/>${s}
  <path d="M${cx},${cy} L${sx.toFixed(1)},${sy.toFixed(1)}" stroke="rgba(40,40,60,.55)" stroke-width="9" stroke-linecap="round"/><path d="M${cx},${cy} L${cx},${cy - 70} L${cx + 6},${cy}" fill="#5d4037"/><text x="${cx}" y="${cy + 30}" font-size="15" text-anchor="middle" fill="#4e342e">솔빛 해시계 (1926)</text>
  <text x="20" y="24" font-size="15" fill="#455a64">🔭 쌍안경으로 본 안마당 해시계 — 눈 위에서도 그림자가 또렷해요</text>`); };
const SCI_Q = [
  ['봉선화 실험(창가 그림)에서 <b>잎 때문에 더</b> 줄어든 물은 몇 mL일까요?', ['3 mL', '15 mL', '18 mL', '21 mL'], 1],
  ['(가)의 비닐봉지 안쪽에 물방울이 맺힌 까닭은?', ['뿌리에서 흡수한 물이 잎의 <b>기공</b>을 통해 수증기로 빠져나왔기 때문', '비닐봉지 밖의 공기가 안으로 들어왔기 때문', '봉선화가 스스로 물을 만들어 냈기 때문'], 0],
  ['<b>증산 작용</b>이 하는 일이 <b>아닌</b> 것은?', ['뿌리에서 흡수한 물을 잎까지 끌어 올리도록 도와요', '식물의 온도를 알맞게 조절해요', '꽃가루를 옮겨 씨를 만들어요'], 2],
];
const room2 = {
  id: 'sci', name: '옛 과학실',
  bounds: { type: 'rect', hw: 6, hd: 4.5 },
  start: { x: 4.75, z: 2.4, yaw: Math.PI / 2 },
  bg: 0xcfdde6, exposure: 1.2, models: [], decoys: ['skel', 'micro', 'globe'],
  sparkY: { chalk: 2.75, desk: 1.2, window: 2.8, plants: 1.6, cab: 2.55, gears: 1.45 },
  intro: '오래된 나무 냄새가 나는 과학실이에요. 칠판 위 시계도 3시 14분. 북쪽 창으로 눈 덮인 안마당과 시계탑이 보여요!',
  hints: [
    '칠판에 원주율·톱니바퀴·해시계 읽는 법이 있어요. 도구장 퀴즈는 창가의 봉선화 실험을 보면 풀려요. 선생님 책상 서랍은 에너지 전환 짝 맞추기예요. 창밖 해시계는 쌍안경이 있어야 보여요.',
    '잎 있는 것은 18 mL, 잎 딴 것은 3 mL 줄었어요. 추가 내려오면 위치 → 운동, 손난로는 화학 → 열, 태양 전지는 빛 → 전기. 굳은 기름은 따뜻하게 데우면 묽어져요.',
    '퀴즈: 15 mL → 기공으로 수증기 → ‘꽃가루를 옮겨요’ → 🛢️ 기름통 + 🛞 도르래. 🛢️ + 🔥 손난로 = 따뜻한 기름통. 서랍: 추(위치→운동)·손난로(화학→열)·태양 전지판(빛→전기)·선풍기(전기→운동)·형광등(전기→빛) → 동판 조각. 🔭 쌍안경으로 창밖 해시계: 9시 50분.',
  ],
  build(c) {
    const { THREE, scene, camera, M, box, cyl, sph, at, ctex, obj } = c; SEED = 377;
    const P = scene; const W = new THREE.Group(); P.add(W); const H = 3.4;
    P.add(skySphere(c, skyWinter(c), 56)); P.add(new THREE.HemisphereLight(0xe8f0f8, 0x7a6a58, 1.0)); P.add(new THREE.AmbientLight(0xffffff, .48));
    for (const [x, z, i] of [[-3, -1.5, 7], [2.5, -1.5, 7], [-3, 2, 6], [2.5, 2, 6]]) { const L = new THREE.PointLight(0xf4f8ff, i, 9, 1.25); L.position.set(x, 3.0, z); P.add(L); }
    const nl = new THREE.PointLight(0xdfeeff, 6, 9, 1.2); nl.position.set(0, 2.2, -3.6); P.add(nl);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(12, 9), M(0xffffff, { r: .7, map: plankTex(c, [4, 3], [160, 112, 70], { n: 8 }) })); fl.rotation.x = -Math.PI / 2; W.add(fl);
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(12, 9), M(0xf7f5ef, { r: .9 })); ce.rotation.x = Math.PI / 2; ce.position.y = H; W.add(ce);
    for (const [x, z] of [[-3, -1.5], [2.5, -1.5], [-3, 2], [2.5, 2]]) { W.add(at(box(1.3, .06, .3, M(0xffffff, { e: 0xf3f8ff, ei: .9 })), x, H - .04, z)); W.add(at(box(1.4, .03, .4, M(0xb0bec5)), x, H - .01, z)); }
    const plM = M(0xffffff, { r: .9, map: plasterTex(c, [.5, .5], '#f1ead8') }); const wainM2 = M(0x7fb8a4, { r: .7 }), trim2 = M(0x5d4037, { r: .5 });
    const wN = holeWall(c, 12, H, [[-5.0, -2.6, 1.0, 2.9], [-1.2, 1.2, 1.0, 2.9], [2.6, 5.0, 1.0, 2.9]], plM); wN.position.z = -4.5; W.add(wN);
    const wS = holeWall(c, 12, H, [], plM); wS.rotation.y = Math.PI; wS.position.z = 4.5; W.add(wS);
    const wW = holeWall(c, 9, H, [], plM); wW.rotation.y = Math.PI / 2; wW.position.x = -6; W.add(wW);
    const wE = holeWall(c, 9, H, [[1.8, 3.0, 0, 2.3]], plM); wE.rotation.y = -Math.PI / 2; wE.position.x = 6; W.add(wE);
    const wn = (len, place) => { const g2 = new THREE.Group(); g2.add(at(box(len, .95, .04, wainM2), 0, .475, .02)); g2.add(at(box(len, .06, .08, trim2), 0, .96, .04)); place(g2); W.add(g2); };
    wn(12, g2 => { g2.position.z = -4.5; }); wn(12, g2 => { g2.rotation.y = Math.PI; g2.position.z = 4.5; }); wn(9, g2 => { g2.rotation.y = Math.PI / 2; g2.position.x = -6; });
    const wnE = new THREE.Group(); wnE.rotation.y = -Math.PI / 2; wnE.position.x = 6; W.add(wnE); for (const [z0, z1] of [[-4.5, 1.8], [3.0, 4.5]]) { wnE.add(at(box(z1 - z0, .95, .04, wainM2), (z0 + z1) / 2, .475, .02)); wnE.add(at(box(z1 - z0, .06, .08, trim2), (z0 + z1) / 2, .96, .04)); }
    /* 북쪽 창 (나무 창틀) */
    const glM = M(0xd6ecf7, { t: true, op: .14, r: .05 }); glM.depthWrite = false;
    for (const x of [-3.8, 0, 3.8]) { W.add(at(box(2.4, 1.9, .02, glM), x, 1.95, -4.5)); for (const k of [-1, 0, 1]) W.add(at(box(.07, 1.9, .1, trim2), x + k * 1.2, 1.95, -4.48)); for (const y of [1.0, 1.95, 2.9]) W.add(at(box(2.48, .07, .1, trim2), x, y, -4.48)); W.add(at(box(2.6, .06, .32, M(0xefe6d2)), x, .99, -4.36)); }
    /* 창밖: 눈 덮인 안마당 · 해시계 · 시계탑(하얀 형체) */
    const yd = new THREE.Mesh(new THREE.PlaneGeometry(90, 60), M(0xffffff, { r: .9, map: snowTex(c, [14, 10]) })); yd.rotation.x = -Math.PI / 2; yd.position.set(4, -.05, -34); W.add(yd);
    const sd = sundial(c); sd.position.set(1.2, 0, -11); sd.scale.setScalar(1.3); W.add(sd); const sdSh = new THREE.Mesh(new THREE.PlaneGeometry(.07, .55), new THREE.MeshBasicMaterial({ color: 0x404858, transparent: true, opacity: .6, depthWrite: false })); sdSh.rotation.order = 'YXZ'; sdSh.rotation.set(-Math.PI / 2, .57, 0); sdSh.position.set(.99, 1.27, -11.33); W.add(sdSh);
    W.add(at(snowman(c, 1.0), -3.5, 0, -9)); for (const [x, z, h] of [[-8, -14, 5], [6, -16, 6], [-2, -20, 5.5], [11, -12, 4.5]]) { const t = bareTree(c, h); t.position.set(x, 0, z); W.add(t); }
    for (let i = 0; i < 4; i++) { const b = at(box(1.6, .45, .5, M(0x6d4c41)), -6 + i * 4, .22, -14.5 - i * .3); W.add(b); W.add(at(box(1.6, .12, .5, M(0xffffff, { r: .7 })), -6 + i * 4, .5, -14.5 - i * .3)); }
    const wingN = schoolBlock(c, 40, 7.5, 9, { rows: 2 }); wingN.position.set(2, 0, -32); W.add(wingN); const wingW = schoolBlock(c, 24, 7.5, 9, { rows: 2 }); wingW.rotation.y = Math.PI / 2; wingW.position.set(-17, 0, -16); W.add(wingW);
    const TW2 = towerOut(c, { ghost: true, gs: 1.5 }); TW2.position.set(13, 0, -22); TW2.rotation.y = -.35; W.add(TW2);
        const mtn = mountainRing(c, 60, 14, ['#eef4f8', '#c4d3df', '#97aabb'], 9, 1, ['rgba(255,255,255,.5)', 'rgba(200,215,228,.5)', 'rgba(120,140,160,.35)', 'rgba(250,250,255,.4)']); mtn.position.y = 4; P.add(mtn);
    const winG = new THREE.Group(); winG.position.set(3.8, 1.95, -4.45); W.add(winG); hit(c, winG, 2.4, 1.9, .2, 0, 0, 0); obj('window', winG, [3.6, -3.4], '북쪽 창 (안마당·시계탑)', 1.6);
    /* 칠판 + 시계 */
    const bT = ctex(1024, 300, (g, w, h) => { g.fillStyle = '#2f5d4a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2000; i++) { g.fillStyle = 'rgba(255,255,255,.04)'; g.fillRect(rr() * w, rr() * h, 3, 1); }
      g.font = '30px Jua, sans-serif'; g.fillStyle = '#fffde7'; g.textAlign = 'left'; g.fillText('① 원주 = 지름 × 3.14', 30, 56); g.fillText('② 톱니 10 : 30 → 도는 횟수 3 : 1', 30, 112); g.fillText('③ 분침 12바퀴 = 시침 1바퀴', 30, 168); g.fillText('④ 해시계: 그림자 끝 = 지금 시각', 30, 224);
      g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.arc(850, 110, 70, 0, 7); g.stroke(); g.strokeStyle = '#80deea'; g.beginPath(); g.moveTo(780, 110); g.lineTo(920, 110); g.stroke(); g.fillStyle = '#f8bbd0'; g.fillText('졸업 축하해! 🌸', 700, 270); });
    const bd = new THREE.Group(); bd.position.set(-5.96, 1.65, 0); bd.rotation.y = Math.PI / 2; W.add(bd); bd.add(at(box(5.4, 1.5, .04, trim2), 0, 0, 0)); const bP = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 1.36), M(0xffffff, { r: .9, map: bT })); bP.position.z = .025; bd.add(bP); bd.add(at(box(5.2, .05, .1, trim2), 0, -.72, .06)); for (let i = 0; i < 4; i++) bd.add(at(box(.08, .02, .02, M([0xffffff, 0xfff59d, 0xf8bbd0, 0xffffff][i])), -2 + i * .2, -.69, .08));
    const ckT = ctex(256, 256, (g, w, h) => clockFace(g, w, h, 3, 14, { bg: '#ffffff' })); const ck = new THREE.Mesh(new THREE.CircleGeometry(.24, 32), M(0xffffff, { r: .6, map: ckT })); ck.position.set(0, 1.05, .03); bd.add(ck); const ckR = new THREE.Mesh(new THREE.TorusGeometry(.25, .025, 6, 28), M(0x37474f)); ckR.position.set(0, 1.05, .03); bd.add(ckR);
    hit(c, bd, 5.4, 1.6, .2, 0, 0, .05); obj('chalk', bd, [-4.85, -1.2], '칠판', 1.6);
    /* 선생님 책상 (서랍: 에너지 짝 맞추기 자물쇠) */
    const dk = new THREE.Group(); dk.position.set(-4.0, 0, 1.6); W.add(dk); const dkM = M(0xffffff, { r: .6, map: plankTex(c, [1, 1], [140, 96, 60], { n: 5 }) });
    dk.add(at(box(.8, .06, 1.7, dkM), 0, .76, 0)); dk.add(at(box(.76, .7, .5, dkM), 0, .38, -.58)); for (const z of [.75]) for (const x of [-.35, .35]) dk.add(at(box(.05, .73, .05, M(0x4e342e)), x, .37, z));
    const dDrw = new THREE.Group(); dDrw.position.set(-.4, .56, -.58); dk.add(dDrw); dDrw.add(at(box(.04, .2, .44, M(0x8d6e63)), 0, 0, 0)); for (let i = 0; i < 5; i++) dDrw.add(at(box(.02, .08, .06, M([0xffd54f, 0x90caf9, 0xa5d6a7, 0xef9a9a, 0xce93d8][i])), -.03, .0, -.16 + i * .08));
    dk.add(at(box(.3, .2, .02, M(0xfff8e1)), .1, .87, .3)); dk.add(at(cyl(.05, .05, .12, M(0x1e88e5), 10), -.2, .85, .5)); const dkL = label(c, .5, .12, '과학 선생님', '#ffffff', '#00695c', 26); dkL.position.set(.41, .65, 0); dkL.rotation.y = Math.PI / 2; dk.add(dkL);
    hit(c, dk, .9, .9, 1.8, 0, .45, 0); obj('desk', dk, [-5.05, 1.3], '선생님 책상 서랍', 1.3); c.col(-4.0, 1.15, .45); c.col(-4.0, 2.05, .45);
    /* 실험대 4개 + 의자 */
    for (const [x, z] of [[-1.4, -1.4], [2.6, -1.4], [-1.4, 1.4], [2.6, 1.4]]) { const b = labBench(c, 2.4, 1.1); b.position.set(x, 0, z); W.add(b); for (const dx of [-.8, 0, .8]) for (const dz of [-.8, .8]) { const st = stool(c); st.position.set(x + dx, 0, z + dz); W.add(st); } for (const dx of [-.8, .8]) c.col(x + dx, z, .62); c.col(x, z, .62); }
    /* 현미경 (실험대 위) */
    const mc = new THREE.Group(); mc.position.set(-1.4, .83, -1.5); W.add(mc); mc.add(at(box(.2, .03, .26, M(0x263238)), 0, .015, 0)); mc.add(rod(c, [0, .03, -.1], [0, .32, -.06], .025, M(0x37474f))); mc.add(rod(c, [0, .32, -.06], [0, .3, .06], .03, M(0xeceff1))); mc.add(at(box(.14, .02, .14, M(0x455a64)), 0, .12, .02));
    hit(c, mc, .3, .4, .3, 0, .2, 0); obj('micro', mc, [-1.4, -.45], '현미경', 1.3);
    /* 톱니바퀴 모형 */
    const gm = new THREE.Group(); gm.position.set(2.6, .83, -1.5); W.add(gm); gm.add(at(box(.7, .05, .3, M(0x6d4c41)), 0, .025, 0)); gm.add(at(box(.04, .5, .04, M(0x4e342e)), -.2, .27, -.05)); gm.add(at(box(.04, .5, .04, M(0x4e342e)), .14, .27, -.05));
    const gS = gear(c, .07, 10, .03, M(0xffb74d, { r: .4, m: .3 })); gS.position.set(-.2, .42, -.02); gm.add(gS); const gB = gear(c, .2, 30, .03, M(0x64b5f6, { r: .4, m: .3 })); gB.position.set(.08, .42, -.02); gm.add(gB);
    const gl1 = label(c, .5, .12, '톱니 10 : 30', '#fff8e1', '#4e342e', 26); gl1.position.set(0, .1, .16); gl1.rotation.x = -.5; gm.add(gl1);
    hit(c, gm, .7, .7, .4, 0, .35, 0); obj('gears', gm, [2.6, -.45], '톱니바퀴 모형', 1.3);
    /* 창가 봉선화 실험 */
    const pl = new THREE.Group(); pl.position.set(-3.8, 1.02, -4.3); W.add(pl); const pA = plantBag(c, true); pA.position.set(-.35, .36, 0); pl.add(pA); const pB = plantBag(c, false); pB.position.set(.35, .36, 0); pl.add(pB); const cA = mcyl(c, .12); cA.position.set(-.35, 0, 0); pl.add(cA); const cB = mcyl(c, .85); cB.position.set(.35, 0, 0); pl.add(cB);
    const plL = label(c, .7, .12, '봉선화 증산 실험', '#ffffff', '#33691e', 26); plL.position.set(0, -.02, .18); pl.add(plL);
    hit(c, pl, 1.0, .9, .4, 0, .4, 0); obj('plants', pl, [-3.8, -3.45], '창가의 봉선화 실험', 1.3);
    /* 남쪽 실험 도구장 (복습 퀴즈 자물쇠) */
    const cb = new THREE.Group(); cb.position.set(-.5, 0, 4.22); W.add(cb); const cbM = M(0xe8e0cc, { r: .6 }); cb.add(at(box(6.2, 2.2, .52, cbM), 0, 1.1, 0));
    for (let i = 0; i < 6; i++) { const dx = -2.6 + i * 1.04; cb.add(at(box(.96, 1.2, .02, M(0xd6ecf5, { t: true, op: .3, r: .05 })), dx, 1.5, -.27)); for (let j = 0; j < 4; j++) { const ccol = [0x81d4fa, 0xa5d6a7, 0xffcc80, 0xce93d8, 0xfff59d][(i + j) % 5]; cb.add(at(cyl(.05, .07, .18, M(ccol, { t: true, op: .7, r: .1 }), 10), dx - .32 + j * .21, 1.27 + (j % 2) * .02, -.08)); } for (let j = 0; j < 3; j++) cb.add(at(cyl(.04, .04, .22, M(0xeceff1, { t: true, op: .6 }), 8), dx - .25 + j * .25, 1.82, -.08)); cb.add(at(box(.96, .03, .4, cbM), dx, 1.6, 0)); }
    cb.add(at(box(6.2, .03, .04, trim2), 0, .9, -.27)); for (let i = 0; i < 6; i++) cb.add(at(box(.9, .8, .02, M(0xd7ccc8, { r: .6 })), -2.6 + i * 1.04, .45, -.27));
    const qp = new THREE.Group(); qp.position.set(0, 1.05, -.29); cb.add(qp); qp.add(at(box(.36, .2, .03, M(0x263238)), 0, 0, 0)); const qT = ctex(128, 64, (g, w, h) => { g.fillStyle = '#102027'; g.fillRect(0, 0, w, h); TXT(g, '복습 퀴즈', w / 2, 22, 20, '#80cbc4'); TXT(g, '3문제', w / 2, 46, 18, '#fff59d'); }); qp.add(rot(at(new THREE.Mesh(new THREE.PlaneGeometry(.3, .15), new THREE.MeshBasicMaterial({ map: qT })), 0, 0, -.02), 0, Math.PI));
    const cbl = label(c, 1.6, .2, '실험 도구장 (준비물)', '#ffffff', '#4e342e', 26); cbl.position.set(0, 2.35, -.27); cbl.rotation.y = Math.PI; cb.add(cbl);
    const cbDoor = new THREE.Group(); cbDoor.position.set(-.52, 1.5, -.29); cb.add(cbDoor); cbDoor.add(at(box(1.0, 1.22, .03, M(0xd6ecf5, { t: true, op: .32, r: .05 })), .52, 0, 0)); cbDoor.add(at(box(1.0, .05, .05, trim2), .52, .6, 0));
    const oilC = new THREE.Group(); oilC.position.set(-.1, 1.4, -.05); cb.add(oilC); oilC.add(at(cyl(.08, .08, .2, M(0x455a64, { m: .4, r: .4 }), 12), 0, 0, 0)); oilC.add(at(cyl(.02, .02, .1, M(0xffc107), 6), .04, .13, 0));
    const pulC = new THREE.Group(); pulC.position.set(.25, 1.36, -.05); cb.add(pulC); pulC.add(rot(at(cyl(.09, .09, .05, M(0xe53935, { r: .4 }), 16), 0, 0, 0), Math.PI / 2)); pulC.add(rod(c, [0, 0, 0], [0, .2, 0], .015, M(0x9e9e9e, { m: .5 })));
    cb.rotation.y = 0; hit(c, cb, 6.2, 2.2, .6, 0, 1.1, 0); obj('cab', cb, [-.5, 3.45], '실험 도구장', 1.6); for (let i = 0; i < 6; i++) c.col(-3.1 + i * 1.05, 4.2, .4);
    /* 인체 골격 모형 · 지구본 */
    const sk = skeleton(c); sk.position.set(-5.3, 0, 3.7); sk.rotation.y = Math.PI / 2 + .5; W.add(sk); hit(c, sk, .6, 1.9, .5, 0, .95, 0); obj('skel', sk, [-4.7, 3.0], '인체 골격 모형', 1.3); c.col(-5.3, 3.7, .35);
    const gb = new THREE.Group(); gb.position.set(4.2, 0, 3.8); W.add(gb); gb.add(at(box(.6, .75, .6, M(0x8d6e63)), 0, .375, 0)); gb.add(at(cyl(.08, .12, .1, M(0x6d4c41), 10), 0, .8, 0)); const glT = ctex(256, 128, (g, w, h) => { g.fillStyle = '#4fa3e0'; g.fillRect(0, 0, w, h); for (let i = 0; i < 14; i++) { g.fillStyle = ['#8bc34a', '#cddc39', '#a1887f'][i % 3]; g.beginPath(); g.ellipse(rr() * w, 20 + rr() * 88, 10 + rr() * 24, 6 + rr() * 14, rr() * 3, 0, 7); g.fill(); } });
    const glb = new THREE.Mesh(new THREE.SphereGeometry(.22, 24, 16), M(0xffffff, { r: .5, map: glT })); glb.position.y = 1.08; glb.rotation.z = .41; gb.add(glb); const mer = new THREE.Mesh(new THREE.TorusGeometry(.25, .012, 6, 24, Math.PI), M(0xc9a227, { m: .5 })); mer.position.y = 1.08; mer.rotation.set(0, Math.PI / 2, .41 + Math.PI / 2); gb.add(mer);
    hit(c, gb, .6, 1.3, .6, 0, .65, 0); obj('globe', gb, [4.2, 3.0], '지구본', 1.3); c.col(4.2, 3.8, .45);
    /* 동쪽: 개수대 · 소화기 · 포스터 · 출입문 */
    const sk2 = new THREE.Group(); sk2.position.set(5.65, 0, -2.6); W.add(sk2); sk2.add(at(box(.6, .85, 1.2, M(0xeceff1, { r: .5 })), 0, .425, 0)); sk2.add(at(box(.5, .05, 1.0, M(0x90a4ae, { m: .4 })), 0, .86, 0)); sk2.add(rod(c, [.2, .86, 0], [.2, 1.15, 0], .02, M(0xb0bec5, { m: .5 }))); sk2.add(rod(c, [.2, 1.15, 0], [.05, 1.15, 0], .02, M(0xb0bec5, { m: .5 }))); c.col(5.65, -2.6, .7);
    W.add(at(cyl(.09, .09, .5, M(0xd32f2f, { r: .4 }), 12), 5.8, .25, -.9)); const ps = label(c, 1.0, .7, '🧪 실험실 안전 약속', '#fff3e0', '#e65100', 18); ps.position.set(5.97, 1.7, -.6); ps.rotation.y = -Math.PI / 2; W.add(ps);
    const ps2 = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .8), M(0xffffff, { r: .9, map: ctex(256, 190, (g, w, h) => { g.fillStyle = '#f1f8e9'; g.fillRect(0, 0, w, h); TXT(g, '식물의 구조와 기능', w / 2, 22, 22, '#33691e'); g.strokeStyle = '#558b2f'; g.lineWidth = 5; g.beginPath(); g.moveTo(128, 170); g.lineTo(128, 60); g.stroke(); g.fillStyle = '#7cb342'; for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(128 + (i % 2 ? 30 : -30), 70 + i * 22, 28, 10, i % 2 ? -.4 : .4, 0, 7); g.fill(); } TXT(g, '뿌리 → 줄기 → 잎 → 기공', w / 2, 180, 18, '#33691e'); }) })); ps2.position.set(-1.5, 1.9, 4.48); ps2.rotation.y = Math.PI; W.add(ps2);
    const dr = new THREE.Group(); dr.position.set(5.97, 0, 2.4); dr.rotation.y = -Math.PI / 2; W.add(dr); dr.add(at(box(1.3, 2.4, .08, trim2), 0, 1.2, -.02)); const drL = new THREE.Group(); drL.position.set(.6, 0, 0); dr.add(drL); drL.add(at(box(1.2, 2.3, .04, M(0xffffff, { r: .6, map: plankTex(c, [1, 1], [176, 128, 82], { n: 4, vert: true }) })), -.6, 1.15, 0)); drL.rotation.y = -1.2;
    dr.add(at(box(1.6, 2.6, 1.6, M(0xd8d0c0, { r: 1, side: THREE.BackSide })), 0, 1.3, -.9)); const drLt = new THREE.PointLight(0xfff1dc, 3, 3, 1.3); drLt.position.set(0, 2, -.9); dr.add(drLt); const drS = label(c, .9, .24, '중앙 현관 홀 →', '#37474f', '#ffffff', 26); drS.position.set(0, 2.55, .07); dr.add(drS);
    hit(c, dr, 1.3, 2.4, .3, 0, 1.2, 0); obj('back', dr, [4.95, 2.4], '현관 홀로 돌아가기', 1.4);
    return { P, W, gS, gB, oilC, pulC, cbDoor, dDrw, glb, camR: camera };
  },
  objects: {
    chalk(a) { a.setFlag('board2'); a.done('chalk'); a.look('칠판', `${chalkSVG()}<p>과학 선생님이 졸업 전 마지막 복습을 칠판 가득 적어 두셨어요.</p>`, 'chalk'); },
    gears(a) { a.setFlag('gearsSeen'); a.done('gears'); a.look('톱니바퀴 모형', `${gearSVG()}<p>손잡이를 돌리자 작은 주황 톱니가 빠르게, 큰 파란 톱니가 천천히 돌아요. 맞물린 톱니바퀴는 <b>잇수의 비</b>와 <b>도는 횟수의 비</b>가 거꾸로예요.</p>`, 'gears'); const r = a.refsOf(1); if (r) r.gt = 0; },
    plants(a) { a.setFlag('plants'); a.done('plants'); a.look('창가의 봉선화 실험', `${balsamSVG()}<p>이틀 전, 눈금실린더에 물을 20 mL씩 넣고 봉선화를 꽂은 뒤 비닐봉지를 씌워 둔 실험이에요.</p>`, 'balsam'); },
    window(a, sel) {
      if (sel === 'bino') { a.setFlag('sun'); a.done('window'); a.look('🔭 쌍안경으로 본 창밖', `${sundialSVG()}<p>멈춘 시계들과 달리 <b>해시계</b>는 지금 시각을 정확히 알려 줘요. 그림자 끝이 가리키는 눈금을 읽어 봐요(작은 금 하나 = 10분).<br>쌍안경을 시계탑으로 돌리자… 종탑 아치에 서 있는 <b>하얀 형체</b>가 보여요. 꼼짝도 하지 않아요. 고깔모자를 쓴 것 같은데…?</p>`, 'sun'); return; }
      if (sel) { a.wrongItem(); return; }
      a.setFlag('win0'); a.toast('눈 덮인 안마당 한가운데 <b>해시계</b>가 있어요. 너무 멀어 눈금은 안 보여요. 오른쪽 시계탑 꼭대기 종탑 아치에… <b>하얀 사람 모양</b>이 꼼짝 않고 서 있어요! 멀리 있는 걸 크게 볼 물건이 있으면 좋을 텐데.', 4200);
    },
    cab(a, sel) {
      if (a.flag('cab')) { a.toast('도구장 문이 열려 있어요. 비커와 플라스크가 가지런해요.', 1500); return; }
      if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'quiz', title: '실험 도구장 — 복습 퀴즈 자물쇠', intro: '<p>자물쇠 화면: “졸업 전 마지막 복습! 세 문제를 모두 맞히면 열려요. — 과학쌤”</p>', qs: SCI_Q,
        ok: '딩동댕! 도구장 문이 열렸어요.', onSolve: () => { a.setFlag('cab'); a.done('cab'); const r = a.refsOf(1); if (r) r.cbo = 0; a.give('oil', '시계 기계용 기름통이에요. 그런데 차가워서 꿀처럼 걸쭉하게 굳어 있어요.');
          setTimeout(() => a.give('pulley', '빨간 짚라인 도르래! 쪽지: “졸업 축하 짚라인용 — 시계탑 출발대에 걸어요.”'), 1700); } });
    },
    desk(a, sel) {
      if (a.flag('desk')) { a.toast('서랍 안에는 분필과 실험 관찰 기록장뿐이에요.', 1500); return; }
      if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'match', title: '서랍 자물쇠 — 에너지 전환 짝 맞추기', intro: '<p>서랍에 붙은 쪽지: “에너지는 모습을 바꿔요. 알맞은 짝을 모두 맞혀야 열려요!”</p>',
        left: ['🕰️ 시계탑의 무거운 추가 천천히 내려오며 톱니를 돌려요', '🔥 손난로를 흔들면 따뜻해져요', '☀️ 운동장 태양 전지판이 전기를 만들어요', '🌀 선풍기 날개가 빙글빙글 돌아요', '💡 교실 형광등이 환하게 켜져요'],
        right: ['전기 에너지 → 빛에너지', '위치 에너지 → 운동 에너지', '빛에너지 → 전기 에너지', '화학 에너지 → 열에너지', '전기 에너지 → 운동 에너지'], answer: [1, 3, 2, 4, 0],
        no: '틀린 짝이 있어요. 무엇이 무엇으로 바뀌는지 차례로 떠올려 봐요. 높은 곳의 추는 위치 에너지, 손난로 속 철가루는 화학 에너지를 가지고 있어요.',
        ok: '철컥! 서랍이 열렸어요.', onSolve: () => { a.setFlag('desk'); a.done('desk'); const r = a.refsOf(1); if (r) r.dko = 0; a.give('plC', '서랍 속 청동 조각. 이름표: “금속 표본 — 청동(구리+주석). 1987년 과학반이 시계탑 아래 화단에서 주움”');
          setTimeout(() => a.look('🥉 동판 조각 (8시~12시 부분)', `${plateSVG(['plC'])}<p>둥근 동판의 <b>왼쪽 위 조각</b>이에요. <b>10시 자리에 6</b>이 새겨져 있고, 가운데 글씨는 “12시부터 시곗바늘 방향으로…”</p>`, 'plC'), 1500); } });
    },
    skel(a) { a.toast('인체 골격 모형 ‘뼈다귀 씨’예요. 누가 졸업 축하 고깔모자를 씌워 놨어요. 🎉', 2200); },
    micro(a) { a.toast('현미경 아래 양파 표피 세포 표본이 그대로 있어요. 세포가 벽돌처럼 줄지어 있어요.', 2400); },
    globe(a) { a.toast('지구본이 23.5° 기울어져 있어요. 지구가 기울어진 채 태양 둘레를 돌아서 계절이 바뀌지요.', 2600); },
    back(a) { a.toast('중앙 현관 홀로 돌아가요.', 900); setTimeout(() => a.goRoom(0), 300); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); if (!r || !r.W) return;
    if (r.gt !== undefined && r.gt < 6) { r.gt += dt; r.gS.rotation.z -= dt * 3; r.gB.rotation.z += dt * 1; }
    if (a.flag('cab')) { if (r.cbo === undefined) r.cbo = 40; r.cbo += dt; r.cbDoor.rotation.y = 1.5 * sm(r.cbo, 0, .8); r.oilC.visible = r.cbo < .9; r.pulC.visible = r.cbo < 2.4; }
    if (a.flag('desk')) { if (r.dko === undefined) r.dko = 40; r.dko += dt; r.dDrw.position.x = -.4 - .3 * sm(r.dko, 0, .7); }
    r.glb.rotation.y = tt * .05;
  },
};
/* ================= 방 3: 시계탑 (기계실 → 종탑) ================= */
const BZ = -16, ZX = 1.0;   /* 종탑 가운데 z (장면 좌표). 기계실은 원점, 종탑은 따로 떨어져 있고 사다리로 오가요 */
const GEARN = [24, 30, 32, 36, 40];
const gearIcon = n => { const R = 10 + n * .55, cx = 46, cy = 46; let d = ''; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, s = Math.PI * 2 / n; const P = (r, b) => `${(cx + Math.cos(b) * r).toFixed(1)},${(cy + Math.sin(b) * r).toFixed(1)}`; d += `${i ? 'L' : 'M'}${P(R, a)} L${P(R + 6, a + s * .22)} L${P(R + 6, a + s * .5)} L${P(R, a + s * .72)} `; }
  return `<svg viewBox="0 0 92 92" width="76"><path d="${d}Z" fill="#e6b85c" stroke="#6d4c1f" stroke-width="1.5"/><circle cx="${cx}" cy="${cy}" r="6" fill="#fff"/></svg>`; };
const trainSVG = () => SV('0 0 540 250', 500, `<rect width="540" height="250" fill="#fdf6e3"/>
  <circle cx="70" cy="120" r="22" fill="#e6b85c" stroke="#6d4c1f" stroke-width="2"/><text x="70" y="126" font-size="15" text-anchor="middle" fill="#3e2723">10</text><text x="70" y="168" font-size="14" text-anchor="middle" fill="#bf360c">분침 축</text><text x="70" y="186" font-size="13" text-anchor="middle" fill="#6d4c41">작은 톱니 10개</text>
  <path d="M96,120 h40" stroke="#6d4c41" stroke-width="3" marker-end="url(#ar)"/><defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#6d4c41"/></marker></defs>
  <circle cx="210" cy="120" r="62" fill="#f0c977" stroke="#6d4c1f" stroke-width="2"/><text x="210" y="96" font-size="15" text-anchor="middle" fill="#3e2723">30</text><circle cx="210" cy="130" r="18" fill="#d9a441" stroke="#6d4c1f" stroke-width="2"/><text x="210" y="136" font-size="14" text-anchor="middle" fill="#3e2723">8</text>
  <text x="210" y="206" font-size="14" text-anchor="middle" fill="#6d4c41">가운데 축: 큰 톱니 30개</text><text x="210" y="224" font-size="13" text-anchor="middle" fill="#6d4c41">+ 같은 축에 붙은 작은 톱니 8개</text>
  <path d="M290,124 h44" stroke="#6d4c41" stroke-width="3" marker-end="url(#ar)"/>
  <circle cx="410" cy="124" r="56" fill="none" stroke="#c62828" stroke-width="3" stroke-dasharray="8 6"/><text x="410" y="134" font-size="34" text-anchor="middle" fill="#c62828">?</text><text x="410" y="204" font-size="14" text-anchor="middle" fill="#c62828">시침 축: 빠진 톱니</text>
  <rect x="20" y="10" width="500" height="34" rx="8" fill="#fff" stroke="#bcaaa4"/><text x="270" y="33" font-size="16" text-anchor="middle" fill="#4e342e">분침이 <tspan fill="#c62828">12바퀴</tspan> 돌 때 시침은 꼭 <tspan fill="#c62828">1바퀴</tspan>만 돌아야 해요 (12 : 1)</text>`);
function plateCanvas(c) { return c.ctex(256, 256, (g, w, h) => { const cx = 128, cy = 128, R = 124; const gr = g.createRadialGradient(cx - 30, cy - 30, 10, cx, cy, R); gr.addColorStop(0, '#e6ad6c'); gr.addColorStop(.6, '#b0712f'); gr.addColorStop(1, '#7a4a1c'); g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
  const pt = (hr, r) => [cx + Math.sin(hr / 12 * Math.PI * 2) * r, cy - Math.cos(hr / 12 * Math.PI * 2) * r]; g.strokeStyle = '#4e2c10'; for (let hr = 0; hr < 12; hr++) { const [a0, b0] = pt(hr, R * .88), [a1, b1] = pt(hr, R * .97); g.lineWidth = hr % 3 ? 2 : 4; g.beginPath(); g.moveTo(a0, b0); g.lineTo(a1, b1); g.stroke(); }
  g.fillStyle = '#4e2c10'; g.font = '20px serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; const [sx, sy] = pt(0, R * .78); g.fillText('★', sx, sy);
  for (const p of PLATE) for (const [hr, n] of p.nums) { const [x, y] = pt(hr, R * .72); g.fillStyle = '#f3d39a'; g.beginPath(); g.arc(x, y, 17, 0, 7); g.fill(); g.fillStyle = '#3e2410'; g.font = 'bold 24px sans-serif'; g.fillText(n, x, y + 1); }
  g.fillStyle = '#3e2410'; g.font = '12px Jua, sans-serif'; for (const p of PLATE) { const [tx, ty] = pt((p.h0 + p.h1) / 2, R * .4); p.txt.forEach((t, i) => g.fillText(t, tx, ty + i * 14 - (p.txt.length - 1) * 7)); }
  g.strokeStyle = 'rgba(60,30,10,.8)'; g.lineWidth = 3; for (const hr of [0, 4, 8]) { const [x, y] = pt(hr, R); g.beginPath(); g.moveTo(cx, cy); g.lineTo(x, y); g.stroke(); } }); }
function drawBack(g, w, h, hh, mm) { g.clearRect(0, 0, w, h); const cx = w / 2, cy = h / 2, R = w / 2; const gr = g.createRadialGradient(cx, cy, 0, cx, cy, R); gr.addColorStop(0, '#fff8e2'); gr.addColorStop(.7, '#f8e2b0'); gr.addColorStop(1, '#d9b46e'); g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
  g.save(); g.translate(w, 0); g.scale(-1, 1); g.globalAlpha = .5; clockFace(g, w, h, hh, mm, { bg: 'rgba(0,0,0,0)', ink: '#5a3d1e' }); g.restore();
  g.strokeStyle = 'rgba(55,40,25,.85)'; g.lineWidth = 7; for (const k of [.97, .64]) { g.beginPath(); g.arc(cx, cy, R * k, 0, 7); g.stroke(); } g.lineWidth = 5; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 + Math.PI / 12; g.beginPath(); g.moveTo(cx + Math.cos(a) * R * .64, cy + Math.sin(a) * R * .64); g.lineTo(cx + Math.cos(a) * R * .97, cy + Math.sin(a) * R * .97); g.stroke(); } }
const busy3 = r => !!r && ((r.lc !== undefined && r.lc < 3.4) || (r.ld !== undefined && r.ld < 3.0) || (r.fn !== undefined && r.fn < 17) || r.zr !== undefined);
const inBF = a => a.flag('bf');
const clockHM = (r, a) => { if (!a.flag('set')) return [3, 14]; if (r.t10) return [10, 0]; if (r.t959) return [9, 59]; return [9, Math.min(58, 50 + Math.floor((r.runT || 0) / 30))]; };

const room3 = {
  id: 'tower', name: '시계탑 (기계실 · 종탑)',
  bounds: { type: 'rect', hw: 4, hd: 20 },
  start: { x: 2.15, z: 2.6, yaw: .69 },
  bg: 0x1b1612, exposure: 1.25, models: [], decoys: ['face', 'lantern', 'tools', 'bell', 'nest', 'down'],
  sparkY: { dbox: 1.3, move: 1.75, wind: 1.55, set: 1.02, hatch: 2.7, jack: 2.2, plaque: 2.72, zip: 2.5 },
  intro: '좁은 나선 계단 끝, 시계탑 기계실이에요! 네 개의 커다란 시계판이 뒤에서 햇빛을 받아 노랗게 빛나요. 그런데 째깍 소리 하나 없이 조용해요…',
  hints: [
    '벤치 위 졸업장 상자와 쪽지부터 봐요. 얼어붙은 톱니에 따뜻한 기름 → 빠진 톱니 끼우기 → 태엽 손잡이로 추 감기 → 지금 시각 맞추기 → 종탑 열쇠로 사다리 뚜껑문 → 동판 맞추기 → 솔이 태엽 상자 → 짚라인!',
    '시계 톱니는 모두 합쳐 12 : 1이어야 해요. 10 → 30이면 벌써 1 : 3, 그럼 8짜리 톱니와 맞물릴 톱니는 8의 몇 배? 시각은 과학실 창으로 본 해시계 시각. 동판 숫자는 ★(12시)부터 시곗바늘 방향으로 읽어요.',
    '🫕 따뜻한 기름 → 톱니 32개(8 × 4) → 🔧 태엽 손잡이로 추 감기 → 다이얼 9시 50분 → 🔑 종탑 열쇠 → 동판 조각 세 개를 솔이 집 문 위에 → 1시 1, 5시 9, 7시 2, 10시 6 = 1926 → 종이 열 번 울린 뒤 짚라인 출발대에 🛞 도르래.',
  ],
  build(c) {
    const { THREE, scene, camera, M, box, cyl, sph, at, ctex, obj } = c; SEED = 913;
    const P = scene; const W = new THREE.Group(); P.add(W); const MR = new THREE.Group(); W.add(MR); const BF = new THREE.Group(); BF.position.z = BZ; W.add(BF); const H = 3.6;
    const hemi = new THREE.HemisphereLight(0xe8eef6, 0x6d5a48, .5); P.add(hemi); const amb = new THREE.AmbientLight(0xffffff, .3); P.add(amb);
    const sun = new THREE.DirectionalLight(0xfff2dc, 0); sun.position.set(-8, 14, BZ + 16); sun.target.position.set(0, 0, BZ); P.add(sun); P.add(sun.target);
    const fade = fader(c); P.add(fade);
    /* ===== 기계실 ===== */
    const brick = M(0xffffff, { r: .9, map: brickTex(c, [3, 1.6], [128, 62, 46]) }); const wood = M(0xffffff, { r: .8, map: plankTex(c, [3, 3], [120, 86, 58], { n: 10 }) }); const iron = M(0x2e4a3a, { r: .5, m: .3 }); const brass = M(0xc9a227, { r: .35, m: .5 }); const dkw = M(0x4e342e, { r: .7 });
    const mfl = new THREE.Mesh(new THREE.PlaneGeometry(7, 7), wood); mfl.rotation.x = -Math.PI / 2; MR.add(mfl);
    for (const [x, z, ry] of [[0, -3.5, 0], [0, 3.5, Math.PI], [-3.5, 0, Math.PI / 2], [3.5, 0, -Math.PI / 2]]) { const wl = new THREE.Mesh(new THREE.PlaneGeometry(7, H), brick); wl.position.set(x, H / 2, z); wl.rotation.y = ry; MR.add(wl); }
    const mce = new THREE.Mesh(new THREE.PlaneGeometry(7, 7), M(0xffffff, { r: .9, map: plankTex(c, [2, 2], [96, 70, 48], { n: 8 }) })); mce.rotation.x = Math.PI / 2; mce.position.y = H; MR.add(mce);
    for (const z of [-2, 0, 2]) MR.add(at(box(7, .22, .2, dkw), 0, H - .11, z));
    /* 뒤에서 본 시계판 네 개 (같은 그림, 거울처럼 뒤집힌 숫자) */
    const backT = ctex(512, 512, (g, w, h) => drawBack(g, w, h, 3, 14)); const backM = new THREE.MeshBasicMaterial({ map: backT }); const ringM = M(0x3e2f22, { r: .5, m: .3 });
    for (const [x, z, ry] of [[0, -3.47, 0], [0, 3.47, Math.PI], [-3.47, 0, Math.PI / 2], [3.47, 0, -Math.PI / 2]]) { const f = new THREE.Mesh(new THREE.CircleGeometry(1.0, 48), backM); f.position.set(x, 2.0, z); f.rotation.y = ry; MR.add(f); const rg = new THREE.Mesh(new THREE.TorusGeometry(1.02, .06, 8, 48), ringM); rg.position.copy(f.position); rg.rotation.y = ry; MR.add(rg);
      const L = new THREE.PointLight(0xffd9a0, 3.2, 4.5, 1.3); L.position.set(x * .72, 2.0, z * .72); MR.add(L); const mw = at(box(.26, .26, .2, iron), x * .94, 2.0, z * .94); MR.add(mw); }
    /* 가운데 시계 기계 (무브먼트): 쇠 받침대 위에 톱니가 줄지어 보이는 '평상형' 탑시계 */
    const mv = new THREE.Group(); MR.add(mv); for (const [x, z] of [[-.75, -.38], [.75, -.38], [-.75, .38], [.75, .38]]) { mv.add(at(box(.09, .88, .09, iron), x, .44, z)); mv.add(at(box(.16, .06, .16, iron), x, .03, z)); }
    for (const z of [-.36, .36]) mv.add(at(box(1.7, .09, .09, iron), 0, .9, z)); for (const x of [-.8, 0, .8]) mv.add(at(box(.09, .09, .8, iron), x, .9, 0));
    const gearM = M(0xd9dde0, { r: .5, m: .3 });
    const TR = [[.5, 1.32, .3, 48], [.02, 1.38, .2, 36], [-.31, 1.31, .12, 24]];
    const G = TR.map(([x, y, R, n]) => { const g2 = gear(c, R, n, .05, gearM); g2.position.set(x, y, .06); mv.add(g2); mv.add(rod(c, [x, y, -.24], [x, y, .16], .018, iron, 6)); mv.add(at(box(.07, y - .9, .06, iron), x, (y + .9) / 2, -.24)); return g2; });
    mv.add(rod(c, [-.6, 1.27, -.24], [-.6, 1.27, .16], .018, iron, 6)); mv.add(at(box(.07, .37, .06, iron), -.6, 1.085, -.24)); const newG = gear(c, .17, 32, .05, brass); newG.position.set(-.6, 1.27, .06); newG.visible = false; mv.add(newG);
    const emptyR = new THREE.Mesh(new THREE.TorusGeometry(.17, .008, 4, 32), M(0xff8a65, { e: 0xff5722, ei: .5, t: true, op: .7 })); emptyR.position.set(-.6, 1.27, .06); mv.add(emptyR);
    const esc = gear(c, .09, 15, .03, brass); esc.position.set(0, 1.72, -.05); mv.add(esc); mv.add(at(box(.06, .82, .06, iron), .12, 1.31, -.2)); mv.add(at(box(.3, .05, .06, iron), 0, 1.74, -.2));
    const anchor = new THREE.Group(); anchor.position.set(0, 1.86, -.08); mv.add(anchor); anchor.add(at(box(.3, .03, .03, iron), 0, -.06, 0)); for (const k of [-1, 1]) anchor.add(at(box(.02, .1, .03, iron), k * .14, -.11, 0));
    const pend = new THREE.Group(); pend.position.set(0, 1.85, -.5); mv.add(pend); pend.add(at(cyl(.012, .012, 1.4, M(0x9e9e9e, { m: .5, r: .4 }), 6), 0, -.7, 0)); pend.add(rot(at(cyl(.16, .16, .05, brass, 24), 0, -1.45, 0), Math.PI / 2)); mv.add(rod(c, [0, 1.85, -.5], [0, 1.86, -.08], .015, iron, 5));
    const drum = new THREE.Group(); drum.position.set(1.0, 1.08, 0); mv.add(drum); drum.add(rot(at(cyl(.14, .14, .3, M(0x6d5a48, { r: .6 }), 16), 0, 0, 0), 0, 0, Math.PI / 2)); drum.add(rot(at(cyl(.145, .145, .26, M(0x8d8d8d, { m: .5, r: .4, map: ctex(32, 64, (g, w, h) => { g.fillStyle = '#8d8d8d'; g.fillRect(0, 0, w, h); g.strokeStyle = '#555'; for (let y = 0; y < h; y += 4) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y + 2); g.stroke(); } }) }), 16), 0, 0, 0), 0, 0, Math.PI / 2));
    for (const k of [-1, 1]) mv.add(at(box(.06, .2, .3, iron), 1.0 + k * .17, 1.0, 0)); mv.add(rod(c, [.5, 1.32, -.1], [.83, 1.08, -.1], .02, iron, 5));
    mv.add(at(box(.07, .07, .07, iron), 1.2, 1.08, 0)); const crankM = new THREE.Group(); crankM.position.set(1.24, 1.08, 0); mv.add(crankM); crankM.add(rod(c, [0, 0, 0], [0, .3, 0], .02, M(0x8d6e63, { m: .5 }))); crankM.add(rod(c, [0, .3, 0], [.15, .3, 0], .02, M(0x8d6e63, { m: .5 }))); crankM.add(rot(at(cyl(.03, .03, .12, M(0x3e2723), 8), .2, .3, 0), 0, 0, Math.PI / 2)); crankM.visible = false;
    const setT = ctex(256, 256, (g, w, h) => clockFace(g, w, h, 3, 14, { bg: '#fdf6e3' })); const setP = new THREE.Group(); setP.position.set(.3, .72, .42); mv.add(setP); setP.add(at(box(.36, .36, .03, iron), 0, 0, -.02)); setP.add(at(box(.05, .2, .03, iron), 0, .2, -.02)); const setD = new THREE.Mesh(new THREE.CircleGeometry(.15, 32), M(0xffffff, { r: .5, map: setT })); setD.position.z = .002; setP.add(setD); setP.add(new THREE.Mesh(new THREE.TorusGeometry(.155, .014, 6, 24), brass));
    mv.add(rod(c, [0, 1.38, -.02], [0, 2.0, -.02], .025, iron, 6)); MR.add(at(box(.24, .2, .24, iron), 0, 2.0, 0)); for (const [x, z] of [[0, -3.3], [0, 3.3], [-3.3, 0], [3.3, 0]]) MR.add(rod(c, [0, 2.0, 0], [x, 2.0, z], .022, iron, 6));
    const mvL = label(c, .62, .12, '시계탑 어미 시계 · 1926', '#3e2723', '#ffe082', 24); mvL.position.set(-.42, .75, .42); mv.add(mvL);
    MR.add(at(box(1.9, .05, 1.1, M(0x5d4a3a, { r: .9 })), 0, .025, 0));
    c.col(-.45, 0, .55); c.col(.45, 0, .55); c.col(1.1, 0, .3); c.col(0, -.55, .32);
    /* 추 구멍 (북동쪽) */
    MR.add(at(box(.75, .02, .75, M(0x080604)), 2.9, .012, -2.9)); for (const [x, z] of [[2.55, -2.55], [3.25, -2.55], [2.55, -3.25]]) MR.add(at(box(.07, H, .07, dkw), x, H / 2, z)); MR.add(at(box(.75, .07, .75, dkw), 2.9, H - .2, -2.9));
    const pul = new THREE.Mesh(new THREE.TorusGeometry(.12, .03, 6, 16), brass); pul.position.set(2.9, H - .32, -2.9); MR.add(pul);
    MR.add(rod(c, [1.0, 1.18, 0], [2.86, H - .3, -2.86], .012, M(0x777777, { m: .5 }), 4)); const wcab = rod(c, [2.95, H - .32, -2.9], [2.95, 0, -2.9], .012, M(0x777777, { m: .5 }), 4); MR.add(wcab);
    const wgt = new THREE.Group(); wgt.position.set(2.95, -1.2, -2.9); MR.add(wgt); wgt.add(at(cyl(.17, .17, .55, M(0x3c3c3c, { m: .4, r: .5 }), 16), 0, .28, 0)); wgt.add(at(cyl(.04, .04, .1, M(0x3c3c3c), 6), 0, .6, 0)); c.col(2.9, -2.9, .5);
    const wl2 = label(c, .7, .14, '추 (끝까지 내려감)', '#ffe082', '#3e2723', 26); wl2.position.set(2.9, 1.0, -2.52); MR.add(wl2);
    /* 사다리 + 뚜껑문 (북서쪽) */
    const HX = -2.4; const hole = at(box(1.0, .02, 1.0, M(0x0a0806)), HX, H - .005, HX); MR.add(hole);
    const lid = new THREE.Group(); lid.position.set(HX - .5, H - .03, HX); MR.add(lid); lid.add(at(box(1.0, .06, 1.0, M(0xffffff, { r: .8, map: plankTex(c, [1, 1], [110, 78, 52], { n: 5 }) })), .5, 0, 0)); const lock3 = new THREE.Group(); lock3.position.set(.92, -.12, 0); lid.add(lock3); lock3.add(at(box(.1, .12, .05, M(0x8d8d8d, { m: .5 })), 0, 0, 0)); lock3.add(at(new THREE.Mesh(new THREE.TorusGeometry(.04, .01, 6, 12, Math.PI), M(0x8d8d8d, { m: .5 })), 0, .07, 0));
    const lad = new THREE.Group(); MR.add(lad); for (const k of [-1, 1]) lad.add(rod(c, [HX + k * .25, 0, HX + .55], [HX + k * .25, H + .05, HX], .03, dkw)); for (let i = 1; i < 12; i++) { const u = i / 12; lad.add(rod(c, [HX - .25, u * H, HX + .55 - u * .55], [HX + .25, u * H, HX + .55 - u * .55], .018, dkw)); } c.col(HX, HX + .3, .45);
    /* 벤치: 졸업장 상자 · 쪽지 · 보온병 */
    const bn = new THREE.Group(); bn.position.set(-3.0, 0, 1.5); MR.add(bn); bn.add(at(box(.5, .06, 1.6, M(0x8d6e63, { r: .7 })), 0, .45, 0)); for (const z of [-.7, .7]) bn.add(at(box(.45, .42, .06, M(0x6d4c41)), 0, .21, z));
    const dbx = new THREE.Group(); dbx.position.set(0, .48, -.25); bn.add(dbx); dbx.add(at(box(.42, .22, .55, M(0x1e3a8a, { r: .7 })), 0, .11, 0)); dbx.add(at(box(.44, .03, .08, M(0xffd54f, { r: .4, m: .3 })), 0, .2, 0)); dbx.add(at(box(.08, .03, .57, M(0xffd54f, { r: .4, m: .3 })), 0, .2, 0)); dbx.add(at(sph(.05, M(0xffd54f, { r: .4 }), 8), 0, .23, 0));
    const nt = new THREE.Mesh(new THREE.PlaneGeometry(.18, .24), M(0xfffdf0, { r: .9 })); nt.rotation.x = -Math.PI / 2; nt.rotation.z = .3; nt.position.set(0, .485, .45); bn.add(nt); const plOn = at(rot(at(new THREE.Mesh(new THREE.CircleGeometry(.09, 12, 0, Math.PI * 2 / 3), M(0xb0712f, { r: .4, m: .4 })), 0, 0, 0), -Math.PI / 2), .05, .72, -.2); bn.add(plOn);
    bn.add(at(cyl(.05, .05, .26, M(0xc62828, { r: .4 }), 10), .12, .61, .62)); bn.add(at(box(.12, .03, .16, M(0xfdd835, { r: .9 })), -.1, .49, .7)); c.col(-3.0, 1.1, .42); c.col(-3.0, 1.9, .42);
    const dbG = new THREE.Group(); dbG.position.set(-3.0, 0, 1.5); MR.add(dbG); hit(c, dbG, .6, 1.0, 1.7, 0, .5, 0); obj('dbox', dbG, [-2.2, 1.4], '졸업장 상자와 쪽지', 1.4);
    /* 공구 상자 · 등불 · 들어온 문 */
    const tb = new THREE.Group(); tb.position.set(2.85, 0, 1.4); MR.add(tb); tb.add(at(box(.55, .3, .3, M(0xc62828, { r: .5, m: .2 })), 0, .15, 0)); tb.add(rod(c, [-.15, .3, 0], [.15, .3, 0], .02, M(0x9e9e9e, { m: .5 }))); tb.add(rot(at(box(.25, .04, .05, M(0x9e9e9e, { m: .5 })), .1, .33, .05), 0, .4)); hit(c, tb, .6, .5, .4, 0, .2, 0); obj('tools', tb, [2.1, 1.4], '공구 상자', 1.2); c.col(2.85, 1.4, .35);
    const ln = new THREE.Group(); ln.position.set(3.4, 1.75, -1.7); MR.add(ln); ln.add(at(box(.05, .05, .2, iron), -.05, .15, 0)); ln.add(at(cyl(.08, .1, .22, M(0xfff3c4, { t: true, op: .6, e: 0x553300, ei: .2 }), 10), -.12, 0, 0)); ln.add(at(cyl(.06, .1, .06, iron, 10), -.12, .14, 0)); hit(c, ln, .3, .4, .3, -.12, 0, 0); obj('lantern', ln, [2.65, -1.7], '석유 등불', 1.2);
    const ent = new THREE.Group(); ent.position.set(2.2, 0, 3.47); MR.add(ent); ent.add(at(box(1.2, 2.2, 1.6, M(0x2a221c, { r: 1, side: THREE.BackSide })), 0, 1.1, .8)); for (let i = 0; i < 5; i++) ent.add(rot(at(box(.8, .08, .35, wood), -.1 + i * .08, -.05 - i * .22, .5 + i * .18), 0, i * .3)); const entL = new THREE.PointLight(0xffc77a, 1.5, 2.5, 1.5); entL.position.set(0, 1.2, .8); ent.add(entL);
    const faceG = new THREE.Group(); faceG.position.set(0, 2.0, -3.45); MR.add(faceG); hit(c, faceG, 2.0, 2.0, .2, 0, 0, 0); obj('face', faceG, [0, -2.45], '시계판 (뒤쪽)', 1.3);
    const mG = new THREE.Group(); MR.add(mG); mG.position.set(-.45, 0, .2); hit(c, mG, .8, .7, .3, 0, 1.3, 0); obj('move', mG, [-.55, 1.3], '톱니바퀴 (빠진 톱니 자리)', 1.1);
    const wG = new THREE.Group(); MR.add(wG); wG.position.set(1.15, 0, 0); hit(c, wG, .3, .5, .4, 0, 1.08, 0); obj('wind', wG, [1.8, .1], '태엽 감는 곳 (추)', 1.3);
    const sG = new THREE.Group(); MR.add(sG); sG.position.set(.3, 0, .45); hit(c, sG, .4, .45, .1, 0, .72, 0); obj('set', sG, [.4, 1.3], '시각 맞추기 다이얼', 1.0);
    const hG = new THREE.Group(); MR.add(hG); hG.position.set(HX, 0, HX + .2); hit(c, hG, .8, 3.6, .8, 0, 1.8, 0); obj('hatch', hG, [-1.65, -1.55], '사다리와 뚜껑문', 1.2);
    const bulb = new THREE.PointLight(0xffd59a, 2.0, 6, 1.3); bulb.position.set(0, 3.1, 1.5); MR.add(bulb); MR.add(at(sph(.06, M(0xfff3c4, { e: 0xffd59a, ei: .8 }), 8), 0, 3.25, 1.5));
    const dusts = []; const dT = glowTex(c, '255,240,200'); for (let i = 0; i < 36; i++) { const sp = sprite(c, dT, .04 + rr() * .03, .7); sp.position.set((rr() - .5) * 6, .4 + rr() * 3, (rr() - .5) * 6); MR.add(sp); dusts.push([sp, rr() * 6]); }

    /* ===== 종탑 (BF, 장면 z = BZ) ===== */
    const brk2 = M(0xffffff, { r: .9, map: brickTex(c, [3, 2], [150, 72, 54]), side: THREE.DoubleSide }); const stone = M(0xd8d0c0, { r: .85 }); const snowM = M(0xffffff, { r: .7 });
    const bfl = new THREE.Mesh(new THREE.PlaneGeometry(7, 7), M(0xffffff, { r: .8, map: plankTex(c, [2, 2], [128, 96, 66], { n: 9 }) })); bfl.rotation.x = -Math.PI / 2; BF.add(bfl);
    const BH = 4.6; const ironR = M(0x263238, { r: .5, m: .3 });
    for (const [x, z, ry] of [[0, -3.5, 0], [0, 3.5, Math.PI], [-3.5, 0, Math.PI / 2], [3.5, 0, -Math.PI / 2]]) { const south = z > 0; const wl = holeWall(c, 7, BH, [[-1.8, 1.8, south ? 0 : .55, 2.7, 1]], brk2); wl.position.set(x, 0, z); wl.rotation.y = ry; BF.add(wl);
      const fr = new THREE.Group(); fr.position.set(x * .985, 0, z * .985); fr.rotation.y = ry; BF.add(fr); const ar = new THREE.Mesh(new THREE.TorusGeometry(1.84, .1, 6, 24, Math.PI), stone); ar.position.y = 2.7; fr.add(ar); for (const k of [-1, 1]) fr.add(at(box(.18, 2.7, .4, stone), k * 1.86, 1.35, 0));
      /* 낮은 난간벽(.55 m) + 쇠 난간(1 m). 남쪽은 짚라인 출발 자리만 비워 둬요 */
      const segs = south ? [[-1.8, -ZX - .55], [-ZX + .55, 1.8]] : [[-1.8, 1.8]];
      for (const [a0, a1] of segs) { const w = a1 - a0, cx = (a0 + a1) / 2; fr.add(at(box(w, .55, .42, stone), cx, .275, 0)); fr.add(at(box(w, .1, .46, snowM), cx, .6, 0)); fr.add(at(box(w, .05, .05, ironR), cx, 1.0, 0)); for (let xx = a0 + .1; xx < a1 - .05; xx += .24) fr.add(at(box(.025, .45, .025, ironR), xx, .78, 0)); }
      if (south) for (const k of [-1, 1]) { fr.add(at(box(.08, 1.1, .08, M(0xd32f2f, { r: .4 })), -ZX + k * .55, .55, 0)); } 
      for (let i = 0; i < 7; i++) { const ic = new THREE.Mesh(new THREE.ConeGeometry(.03 + rr() * .03, .2 + rr() * .4, 5), M(0xe3f2fd, { t: true, op: .85 })); ic.rotation.x = Math.PI; ic.position.set(-1.2 + i * .4, 4.3 - Math.abs(-1.2 + i * .4) * .4 - .2, -.3); fr.add(ic); } }
    for (const [x, z] of [[-3.2, -3.2], [3.2, -3.2], [-3.2, 3.2], [3.2, 3.2]]) { BF.add(at(box(.6, BH, .6, brk2), x, BH / 2, z)); if (x < 0 && z < 0) continue; const mound = at(sph(.5, snowM, 10), x * .82, .05, z * .82); mound.scale.set(1, .35, 1); BF.add(mound); }
    const bce = new THREE.Mesh(new THREE.PlaneGeometry(7, 7), M(0xffffff, { r: .9, map: plankTex(c, [2, 2], [90, 64, 44], { n: 8 }), side: THREE.DoubleSide })); bce.rotation.x = Math.PI / 2; bce.position.y = BH; BF.add(bce);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(5.6, 3.8, 4), M(0x3f4a54, { r: .8 })); roof.rotation.y = Math.PI / 4; roof.position.y = BH + 1.9; BF.add(roof); const roofS = new THREE.Mesh(new THREE.ConeGeometry(5.0, 3.0, 4), snowM); roofS.rotation.y = Math.PI / 4; roofS.position.y = BH + 2.35; BF.add(roofS);
    /* 종 */
    const beam = at(box(8.9, .3, .3, M(0x8d6e63, { r: .8 })), 0, 2.83, 0); beam.rotation.y = -Math.PI / 4; BF.add(beam); for (const k of [-1, 1]) { const br = at(box(.9, .5, .32, M(0x795548, { r: .8 })), k * 2.55, 2.53, k * 2.55); br.rotation.y = -Math.PI / 4; BF.add(br); }
    const bellP = new THREE.Group(); bellP.position.set(0, 2.7, 0); bellP.rotation.y = Math.PI / 4; BF.add(bellP); const bl = bell(c, .75, M(0xb8862e, { r: .32, m: .55 })); bl.position.y = -1.2; bellP.add(bl); bellP.add(at(box(.5, .14, .14, iron), 0, -.05, 0)); const clap = rod(c, [0, -.15, 0], [0, -1.0, 0], .02, iron); bellP.add(clap); bellP.add(at(sph(.07, iron, 8), 0, -1.02, 0));
    /* 솔이 집 (남서쪽) · 레일 · 동판 자리 */
    const BOOTH = [-2.25, 2.3], HOME = [-2.25, 2.25], STRIKE = [-.68, .68], FROZE = [-1.6, 1.6];
    const bo = new THREE.Group(); bo.position.set(BOOTH[0], 0, BOOTH[1]); BF.add(bo); const boM = M(0x3f6fb5, { r: .6 }), boT = M(0xf5f0e6, { r: .6 });
    const BHH = 2.62; bo.add(at(box(1.3, BHH, .06, boM), 0, BHH / 2, .58)); for (const k of [-1, 1]) bo.add(at(box(.06, BHH, 1.2, boM), k * .62, BHH / 2, 0)); bo.add(at(box(1.3, BHH - 1.97, .06, boM), 0, (BHH + 1.97) / 2, -.58)); for (const k of [-1, 1]) bo.add(at(box(.25, 1.97, .06, boM), k * .525, .985, -.58)); bo.add(at(box(1.4, .08, 1.3, boT), 0, BHH + .02, 0)); for (const k of [-1, 1]) bo.add(at(box(.05, 1.97, .08, boT), k * .4, .985, -.6)); bo.add(at(box(.85, .05, .08, boT), 0, 1.97, -.6));
    const broof = new THREE.Mesh(new THREE.ConeGeometry(1.05, .55, 4), M(0xc62828, { r: .6 })); broof.rotation.y = Math.PI / 4; broof.position.y = BHH + .33; bo.add(broof); bo.add(at(box(1.0, .05, .9, boT), 0, .02, 0));
    const bDoors = [-1, 1].map(k => { const h = new THREE.Group(); h.position.set(k * .4, 0, -.63); bo.add(h); h.add(at(box(.4, 1.93, .04, M(0x2c5aa0, { r: .6 })), -k * .2, .985, 0)); h.add(at(box(.3, .5, .01, M(0x5c8bd6, { r: .6 })), -k * .2, 1.4, -.025)); h.add(at(sph(.025, brass, 6), -k * .35, 1.0, -.03)); return h; });
    const pq = new THREE.Group(); pq.position.set(0, 2.29, -.62); bo.add(pq); pq.add(rot(at(new THREE.Mesh(new THREE.CircleGeometry(.29, 32), M(0x1c140e, { r: .9 })), 0, 0, 0), 0, Math.PI)); pq.add(rot(at(new THREE.Mesh(new THREE.TorusGeometry(.3, .022, 6, 32), brass), 0, 0, -.005), 0, Math.PI));
    const plTex = plateCanvas(c); const plM = M(0xffffff, { r: .45, m: .35, map: plTex }); const sector = {};
    for (const p of PLATE) { const f0 = p.h0 / 12 * Math.PI * 2, f1 = p.h1 / 12 * Math.PI * 2; const m = new THREE.Mesh(new THREE.CircleGeometry(.275, 16, Math.PI / 2 - f1, f1 - f0), plM); m.rotation.y = Math.PI; m.position.z = -.012; m.visible = false; pq.add(m); sector[p.k] = m; }
    const railM = M(0x8d8d8d, { m: .5, r: .4 }); for (const s2 of [-.12, .12]) { const dx = STRIKE[0] - HOME[0], dz = STRIKE[1] - HOME[1], L = Math.hypot(dx, dz), nx = -dz / L, nz = dx / L; BF.add(rod(c, [HOME[0] + nx * s2, .03, HOME[1] + nz * s2], [STRIKE[0] + nx * s2, .03, STRIKE[1] + nz * s2], .02, railM, 5)); }
    const jk = jackDoll(c); jk.g.scale.set(-1.3, 1.3, 1.3); BF.add(jk.g); const jkFrost = sprite(c, glowTex(c, '235,245,255'), 2.0, .55, false); BF.add(jkFrost); const jkIce = new THREE.Group(); jk.g.add(jkIce); for (let i = 0; i < 7; i++) { const ic = new THREE.Mesh(new THREE.ConeGeometry(.02, .12 + rr() * .1, 5), M(0xe3f2fd, { t: true, op: .9 })); ic.rotation.x = Math.PI; ic.position.set(-.25 + (i % 4) * .17, .7 + (i > 3 ? .52 : 0), .2); jkIce.add(ic); }
    const wbox = at(box(.2, .2, .1, brass), 0, .55, -.26); jk.g.add(wbox); jk.g.add(at(cyl(.03, .03, .06, brass, 8), 0, .55, -.33));
    const placeJack = (p, yawToBell = true) => { jk.g.position.set(p[0], .03, p[1]); jk.g.rotation.y = Math.atan2(-p[0], -p[1]); jkFrost.position.set(p[0], 1.2, p[1]); };
    placeJack(FROZE); jk.arm.rotation.x = -1.3;
    /* 짚라인 출발대 (남쪽 아치 동쪽) */
    const zp = new THREE.Group(); zp.position.set(ZX, 0, 2.75); BF.add(zp); zp.add(at(box(1.0, .45, .8, M(0x8d6e63, { r: .7 })), 0, .225, 0)); for (const k of [-1, 1]) zp.add(rod(c, [k * .5, .45, .3], [0, 2.6, .55], .04, M(0xd32f2f, { m: .3, r: .4 }))); zp.add(at(box(.3, .12, .3, M(0x555555, { m: .5 })), 0, 2.6, .55));
    const zl = label(c, .9, .17, '🎓 졸업 축하 짚라인 출발', '#c62828', '#ffffff', 26); zl.position.set(0, 2.2, .44); zl.rotation.y = Math.PI; zp.add(zl);
    const ZA = [ZX, 2.6, 3.3], ZB = [ZX, -14.8, 41.6]; BF.add(rod(c, ZA, ZB, .022, M(0x37474f, { m: .5, r: .4 }), 5));
    /* 비둘기 둥지 · 내려가는 구멍 */
    const ns = new THREE.Group(); ns.position.set(2.75, 3.2, -2.75); BF.add(ns); ns.add(at(new THREE.Mesh(new THREE.TorusGeometry(.2, .08, 6, 14), M(0x8d6e63, { r: 1 })), 0, 0, 0)); ns.children[0].rotation.x = Math.PI / 2; for (let i = 0; i < 3; i++) ns.add(at(sph(.04, M(0xfafafa), 8), (i - 1) * .06, .03, 0)); BF.add(at(box(.8, .12, .8, brk2), 2.75, 3.08, -2.75));
    BF.add(at(box(1.0, .02, 1.0, M(0x0a0806)), -2.4, .012, -2.4)); const bLid = new THREE.Group(); bLid.position.set(-2.9, 0, -2.4); BF.add(bLid); bLid.add(at(box(1.0, .06, 1.0, M(0xffffff, { r: .8, map: plankTex(c, [1, 1], [110, 78, 52], { n: 5 }) })), .5, 0, 0)); bLid.rotation.z = 1.45; for (const k of [-1, 1]) BF.add(at(box(.06, .9, .06, dkw), -2.4 + k * .25, .45, -1.95));
    /* 바깥: 시계탑 몸통 · 학교 · 운동장 · 마을 (종탑 바닥이 땅에서 18 m) */
    const GY = -18; const OUT = new THREE.Group(); BF.add(OUT);
    OUT.add(at(box(7.2, 18, 7.2, M(0xffffff, { r: .9, map: brickTex(c, [3, 7], [150, 72, 54]) })), 0, -9.05, 0)); for (const y of [-.1, -3.9]) OUT.add(at(box(7.5, .3, 7.5, stone), 0, y, 0));
    const frontT = ctex(256, 256, (g, w, h) => clockFace(g, w, h, 3, 14)); const frontM = new THREE.MeshBasicMaterial({ map: frontT });
    for (const [x, z, ry] of [[0, 3.62, 0], [0, -3.62, Math.PI], [3.62, 0, Math.PI / 2], [-3.62, 0, -Math.PI / 2]]) { const f = new THREE.Mesh(new THREE.CircleGeometry(1.0, 40), frontM); f.position.set(x, -1.95, z); f.rotation.y = ry; OUT.add(f); }
    const hall = new THREE.Group(); hall.position.set(0, GY, 9.6); OUT.add(hall); hall.add(at(box(16, 9, 12, M(0xffffff, { r: .9, map: brickTex(c, [6, 3], [160, 82, 60]) })), 0, 4.5, 0)); hall.add(at(box(16.6, .5, 12.6, M(0x5c6d7a)), 0, 9.2, 0)); hall.add(at(box(16.2, .25, 12.2, snowM), 0, 9.55, 0)); hall.add(at(box(6.2, .5, 4.2, M(0xcfe6f5, { e: 0x223344, ei: .2 })), 0, 9.7, -.5));
    for (const k of [-1, 1]) { hall.add(at(box(3.2, 5.6, .1, M(0xa7c8de, { r: .2 })), k * 4.8, 3.6, 6.02)); } hall.add(at(box(2.4, 3.6, .1, M(0x6d4c41)), 0, 1.8, 6.02)); hall.add(at(box(3.4, .3, 1.6, snowM), 0, 4.0, 6.8));
    for (const k of [-1, 1]) { const wg = schoolBlock(c, 30, 7.5, 9, { rows: 2 }); wg.position.set(k * 23, GY, 10.1); OUT.add(wg); } const wgN = schoolBlock(c, 46, 7.5, 9, { rows: 2 }); wgN.position.set(0, GY, -16); OUT.add(wgN);
    const sd2 = sundial(c); sd2.position.set(4, GY, -8); sd2.scale.setScalar(1.3); OUT.add(sd2); OUT.add(at(snowman(c, 1.0), -3.5, GY, -9)); for (const [x, z] of [[-7, -7], [8, -9]]) { const t = bareTree(c, 5); t.position.set(x, GY, z); OUT.add(t); }
    const PG = playground(c, [ZX, 40], { n: 36, look: [ZX, 40], minZ: 22 }); PG.g.position.y = GY; OUT.add(PG.g);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(150, 48), M(0xf1f5f9, { r: .95 })); disc.rotation.x = -Math.PI / 2; disc.position.y = GY - .1; OUT.add(disc);
    const yard = new THREE.Group(); yard.position.y = GY; OUT.add(yard); yard.add(at(box(3, .03, 8, M(0x9e9e9e, { r: .9 })), 0, .02, 19.6)); for (const k of [-1, 1]) for (let i = 0; i < 3; i++) { const t = snowPine(c, 3.5 + rr()); t.position.set(k * (6 + i * 4), 0, 18 + i * 1.5); yard.add(t); }
    for (let i = 0; i < 16; i++) { const a = rr() * Math.PI * 2, rad = 48 + rr() * 14; const x = Math.cos(a) * rad, z = Math.sin(a) * rad + 6; if (z > 15 && Math.abs(x) < 30 && z < 64) continue; const hs = house(c, 4 + rr() * 2, 4 + rr() * 2, M([0xd7ccc8, 0xbcaaa4, 0xf5f5f5, 0xffe0b2][i % 4], { r: .9 }), snowM); hs.scale.setScalar(1.6); hs.position.set(x, GY, z); hs.rotation.y = rr() * 3; OUT.add(hs); }
    for (let i = 0; i < 18; i++) { const a = rr() * Math.PI * 2, rad = 34 + rr() * 22; const t = snowPine(c, 5 + rr() * 4); t.position.set(Math.cos(a) * rad, GY, Math.sin(a) * rad - 8); if (t.position.z > 14 && Math.abs(t.position.x) < 26) continue; OUT.add(t); }
    const skyB = skySphere(c, skyWinter(c), 56); skyB.position.z = BZ; P.add(skyB); const mtn = mountainRing(c, 64, 26, ['#eef4f8', '#c4d3df', '#97aabb'], 13, 1, ['rgba(255,255,255,.5)', 'rgba(200,215,228,.5)', 'rgba(120,140,160,.35)', 'rgba(250,250,255,.4)']); mtn.position.set(0, -11, BZ); P.add(mtn);
    const rideP = new THREE.Group(); P.add(rideP); rideP.add(rot(at(cyl(.11, .11, .06, M(0xe53935, { r: .4 }), 16), 0, 0, 0), Math.PI / 2)); rideP.add(rod(c, [0, 0, 0], [0, -.55, 0], .015, M(0x9e9e9e, { m: .5 }))); rideP.add(rot(at(cyl(.02, .02, .6, M(0x212121), 6), 0, -.55, 0), 0, 0, Math.PI / 2)); rideP.visible = false;
    /* 종탑 물건 (반짝이 자리를 맞추려고 W에 바로, 장면 좌표로) */
    const jkG = new THREE.Group(); jkG.position.set(FROZE[0], 0, BZ + FROZE[1]); W.add(jkG); hit(c, jkG, .8, 1.9, .8, 0, .95, 0); obj('jack', jkG, [-.7, BZ + 2.2], '종지기 인형 ‘솔이’', 1.3);
    const pqG = new THREE.Group(); pqG.position.set(BOOTH[0], 0, BZ + BOOTH[1] - .62); W.add(pqG); hit(c, pqG, .8, .8, .3, 0, 2.29, 0); obj('plaque', pqG, [-2.25, BZ + .8], '동판 자리 (솔이 집 문 위)', 1.3);
    const blG = new THREE.Group(); blG.position.set(0, 0, BZ); W.add(blG); hit(c, blG, 1.6, 1.2, 1.6, 0, 2.05, 0); obj('bell', blG, [1.1, BZ - 1.0], '종', 1.2);
    const zpG = new THREE.Group(); zpG.position.set(ZX, 0, BZ + 2.75); W.add(zpG); hit(c, zpG, 1.1, 2.6, 1.0, 0, 1.3, 0); obj('zip', zpG, [ZX - .2, BZ + 1.8], '짚라인 출발대', 1.3);
    const nsG = new THREE.Group(); nsG.position.set(2.75, 0, BZ - 2.75); W.add(nsG); hit(c, nsG, .8, .6, .8, 0, 3.2, 0); obj('nest', nsG, [2.0, BZ - 2.0], '비둘기 둥지', 1.3);
    const dnG = new THREE.Group(); dnG.position.set(-2.4, 0, BZ - 2.4); W.add(dnG); hit(c, dnG, 1.0, .9, 1.0, 0, .45, 0); obj('down', dnG, [-1.65, BZ - 1.65], '사다리 (기계실로)', 1.1);
    c.col(0, BZ, 1.05); c.col(BOOTH[0], BZ + BOOTH[1], .78); c.col(FROZE[0], BZ + FROZE[1], .3); c.col(ZX, BZ + 2.75, .55); c.col(-2.4, BZ - 2.4, .6); for (const [x, z] of [[3.2, -3.2], [-3.2, 3.2], [3.2, 3.2]]) c.col(x, BZ + z, .45);
    BF.visible = false;
    return { P, W, MR, BF, emptyR, camR: camera, fade, hemi, amb, sun, backT, setT, frontT, G, newG, gearM, esc, anchor, pend, drum, crankM, wgt, wl2, lid, lock3, dusts, bellP, clap, bDoors, sector, jk, jkFrost, jkIce, placeJack, HOME, STRIKE, FROZE, crowd: PG.crowd, rideP, ZA, ZB, mtn };
  },
  objects: {
    dbox(a) {
      if (inBF(a)) return; const r = a.refsOf(2); if (busy3(r)) return;
      const noteHTML = '<div class="paper" style="line-height:1.75">📝 “새벽 5시, 교무실 천장 <b>수도관이 꽁꽁 얼었다가 ‘펑!’</b> 터졌어요. (물은 얼면 부피가 늘어나서 관을 터뜨려요.) 물이 <b>졸업장 상자</b> 쪽으로 번지기에, 학교에서 가장 높고 마른 곳인 <b>시계탑 기계실</b>로 옮겨 둡니다. 물바다가 된 열쇠 걸이의 <b>종탑 열쇠</b>도 함께 둡니다.<br>시계는 3시 14분에 멈춰 있네요. 톱니 기름이 추위에 <b>꿀처럼 굳었고</b>, 시침 톱니 하나는 이가 나가서 빼 두었어요(새 톱니는 공구 서랍에). 추도 끝까지 내려와 있고요.<br>저는 수도 본관을 잠그고 배관 기사님을 모시러 갑니다. 졸업생 대표에게 — <b>10시 종</b>, 부탁해요!<br>— 주무관 박종수<br>추신: 기계실 바닥 틈에서 <b>동판 조각</b>을 하나 주웠어요. 상자 위에 둡니다.”</div>';
      if (a.flag('dbox')) { a.look('📝 주무관님의 쪽지', noteHTML, 'note'); return; }
      a.setFlag('dbox'); a.done('dbox'); a.give('dip', '파란 천에 금빛 리본, 제100회 졸업장 상자예요. 하나도 젖지 않았어요!');
      setTimeout(() => a.give('bkey', '‘종탑’ 이름표가 달린 열쇠예요.'), 900); setTimeout(() => a.give('plA', '둥근 동판의 오른쪽 위 조각이에요.'), 1800);
      setTimeout(() => a.look('📝 졸업장 ‘도둑’의 정체!', `${noteHTML}<p>졸업장 도둑은 없었어요. 주무관님이 <b>터진 수도관</b>에서 졸업장을 지켜 낸 거였어요! 젖은 장화 발자국도 주무관님 것이었지요.</p>${plateSVG(['plA'])}<p>함께 둔 동판 조각: <b>1시 자리에 1</b>, 12시 자리에 ★, 가운데 글씨 “솔빛 보통학교와…”</p>`, 'note'), 2900);
    },
    move(a, sel) {
      if (inBF(a)) return; const r = a.refsOf(2); if (busy3(r)) return;
      if (!a.flag('oiled')) {
        if (sel === 'woil') { a.take('woil'); a.setFlag('oiled'); a.setFlag('woilUsed'); a.good(); a.toast('따뜻하게 데운 기름을 톱니마다 똑똑 떨어뜨렸어요. 굳은 기름이 녹아 톱니가 부드럽게 움직여요! 그런데 맨 왼쪽 축에 <b>톱니 하나가 빠져</b> 있어요.', 3600); return; }
        if (sel === 'oil') { a.toast('기름이 너무 차가워서 꿀처럼 걸쭉해요. 병을 기울여도 나오지 않아요. <b>따뜻하게</b> 데울 방법이 없을까요?', 3000); return; }
        if (sel === 'warmer') { a.toast('손난로로 톱니를 하나하나 데우기엔 너무 커요. 차라리 <b>기름</b>을 데워 볼까요?', 2600); return; }
        if (sel) { a.wrongItem(); return; }
        a.toast('놋쇠 톱니바퀴들이 하얗게 굳은 기름에 얼어붙어 꿈쩍도 안 해요. 맨 왼쪽 축에는 톱니 하나가 빠져 있어요.', 3200); return; }
      if (a.flag('gear')) { a.toast('새 톱니(32개)가 꼭 맞게 끼워졌어요. 분침 12바퀴에 시침 1바퀴!', 2000); return; }
      if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'pick', title: '빠진 시침 톱니 끼우기', intro: `${trainSVG()}<p>공구 서랍의 새 톱니 다섯 개 중 <b>시침 축</b>에 맞는 톱니 하나를 골라요. (가운데 축의 작은 톱니 8개와 맞물려요.)</p>`,
        items: GEARN.map(n => ({ k: 'g' + n, n: `톱니 ${n}개`, svg: gearIcon(n) })), need: ['g32'],
        ok: '철컥! 새 톱니가 꼭 맞게 맞물렸어요.', onSolve: () => { a.setFlag('gear'); a.done('move'); a.toast('10 → 30에서 1 : 3, 8 → 32에서 1 : 4. 모두 합쳐 1 : 12! 이제 추만 감으면 돼요.', 3200); } });
    },
    wind(a, sel) {
      if (inBF(a)) return; const r = a.refsOf(2); if (busy3(r)) return;
      if (a.flag('wound')) { a.toast('추가 천장 가까이 감겨 있어요. 추가 천천히 내려오며 톱니를 돌려요(위치 에너지 → 운동 에너지).', 2600); return; }
      if (sel === 'crank') { if (!a.flag('oiled')) { a.toast('손잡이를 끼웠지만 기름이 굳어서 꿈쩍도 안 해요.', 2200); return; } if (!a.flag('gear')) { a.toast('톱니 하나가 빠져 있어서 감아도 헛돌아요. 빠진 톱니부터!', 2200); return; }
        a.take('crank'); a.setFlag('wound'); a.done('wind'); if (r) r.wd = 0; a.toast('끼익 끼익— 태엽 손잡이를 돌리자 무거운 추가 바닥 구멍에서 천장까지 올라와요!', 3000); return; }
      if (sel) { a.wrongItem(); return; }
      a.toast('시계를 움직이는 무거운 추가 바닥 구멍 아래 끝까지 내려가 있어요. 감는 축 끝에 네모난 꼭지가 있어요. 손잡이를 끼울 수 있을 것 같아요.', 3200);
    },
    set(a, sel) {
      if (inBF(a)) return; const r = a.refsOf(2); if (busy3(r)) return;
      if (a.flag('set')) { const [h, m] = clockHM(r, a); a.toast(`째깍째깍… 시계가 ${h}시 ${String(m).padStart(2, '0')}분을 가리키며 가고 있어요.`, 2000); return; }
      if (!a.flag('oiled') || !a.flag('gear') || !a.flag('wound')) { a.toast('시각을 맞추려면 먼저 시계가 움직일 수 있어야 해요. (기름 → 빠진 톱니 → 추 감기)', 2800); return; }
      if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'dial', title: '시각 맞추기 다이얼', intro: '<p>작은 다이얼을 돌리면 네 시계판 바늘이 함께 돌아가요. <b>지금 시각</b>에 맞추고 진자를 밀면 시계가 다시 가요. (분은 5분 단위)</p>', wheels: [['3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '1', '2'], ['15', '20', '25', '30', '35', '40', '45', '50', '55', '00', '05', '10']], answer: ['9', '50'],
        no: '바늘이 멈칫해요. 멈춘 시계 말고 진짜 지금 시각! 과학실 창으로 본 해시계 그림자를 떠올려 봐요. (작은 금 하나 = 10분)',
        ok: '째깍, 째깍! 진자가 흔들리며 시계가 다시 가요!', onSolve: () => { a.setFlag('set'); a.done('set'); const r2 = a.refsOf(2); if (r2) r2.runT = 0; setTimeout(() => a.toast('네 시계판 바늘이 모두 9시 50분! 학교의 아들 시계들도 같이 움직이기 시작했을 거예요. 10시 종까지 10분!', 3600), 1300); } });
    },
    hatch(a, sel) {
      if (inBF(a)) return; const r = a.refsOf(2); if (busy3(r)) return;
      if (!a.flag('hatchOpen')) { if (sel === 'bkey') { a.take('bkey'); a.setFlag('hatchOpen'); if (r) r.lo = 0; a.toast('철컥! 자물쇠가 열리고 뚜껑문이 위로 열렸어요. 종탑으로 올라갈 수 있어요!', 2600); return; } if (sel) { a.wrongItem(); return; } a.toast('사다리 꼭대기 뚜껑문에 자물쇠가 걸려 있어요. 이름표: ‘종탑’.', 2200); return; }
      a.setFlag('bf'); a.done('hatch'); if (r) { r.lc = 0; r.ld = undefined; const S = a.S; r.x0 = S && typeof S.x === 'number' ? S.x : -1.9; r.z0 = S && typeof S.z === 'number' ? S.z : -1.9; r.y0 = S && typeof S.yaw === 'number' ? S.yaw : 0; } a.toast('사다리를 타고 종탑으로 올라가요!', 1600);
    },
    down(a) { if (!inBF(a)) return; const r = a.refsOf(2); if (busy3(r) || a.flag('jack')) { if (a.flag('jack')) a.toast('이제 내려갈 필요 없어요. 짚라인으로!', 1500); return; } a.setFlag('bf', false); if (r) { r.ld = 0; r.lc = undefined; const S = a.S; r.x0 = S && typeof S.x === 'number' ? S.x : -1.9; r.z0 = S && typeof S.z === 'number' ? S.z : BZ - 1.9; r.y0 = S && typeof S.yaw === 'number' ? S.yaw : 0; } a.toast('사다리를 타고 기계실로 내려가요.', 1400); },
    face(a) { if (inBF(a)) return; const [h, m] = clockHM(a.refsOf(2) || {}, a); a.toast(`시계판을 뒤에서 보니 숫자가 거울처럼 뒤집혀 보여요. 바늘 그림자는 ${h}시 ${String(m).padStart(2, '0')}분. 우윳빛 유리 너머로 햇빛이 들어와요.`, 3000); },
    lantern(a) { if (inBF(a)) return; a.toast('옛날 석유 등불이에요. 기름은 다 말랐어요.', 1800); },
    tools(a) { if (inBF(a)) return; a.toast('빨간 공구 상자. 렌치, 기름 솔… 공구 서랍의 새 톱니들은 기계 옆에 꺼내 두었어요.', 2400); },
    bell(a) { if (!inBF(a)) return; if (a.flag('jack')) { a.toast('솔이가 친 종이 아직도 웅— 울리고 있어요.', 1600); return; } a.toast('거대한 청동 종이에요. 표면에 소나무 무늬와 ‘솔빛’ 글씨. 종은 종지기 인형 솔이가 쳐야 해요.', 2600); },
    nest(a) { if (!inBF(a)) return; a.toast('기둥 꼭대기에 비둘기 둥지. 알 세 개가 옹기종기… 조용히 지나가요.', 2000); },
    plaque(a, sel) {
      if (!inBF(a)) return; const r = a.refsOf(2); if (busy3(r)) return;
      const have = ['plA', 'plB', 'plC'].filter(k => a.flag('m_' + k));
      if (['plA', 'plB', 'plC'].includes(sel)) { a.take(sel); a.setFlag('m_' + sel); a.good(); const nw = ['plA', 'plB', 'plC'].filter(k => a.flag('m_' + k));
        if (nw.length === 3) { a.setFlag('plate'); a.done('plaque'); setTimeout(() => a.look('🥉 개교 기념 동판 완성!', `${plateSVG(['plA', 'plB', 'plC'])}<p>세 조각이 딱 맞았어요! 가운데 글씨를 이어 읽으면 “솔빛 보통학교와 종지기 솔이가 태어난 해 — 12시부터 시곗바늘 방향으로”.<br>★가 있는 12시 자리부터 시곗바늘이 도는 방향으로 숫자를 읽어 봐요.</p>`, 'plate'), 600); }
        else a.toast(`딸깍! 조각이 동판 자리에 쏙 들어갔어요. (${nw.length} / 3)`, 1800); return; }
      if (sel) { a.wrongItem(); return; }
      if (have.length === 3) { a.look('🥉 개교 기념 동판', `${plateSVG(['plA', 'plB', 'plC'])}`, 'plate'); return; }
      a.toast(`솔이 집 문 위에 둥근 동판이 있던 자리가 비어 있어요. 볼트 구멍만 남았고 부채꼴 자국이 셋. (${have.length} / 3)`, 2800);
    },
    jack(a, sel) {
      if (!inBF(a)) return; const r = a.refsOf(2); if (busy3(r)) return;
      if (a.flag('jack')) { a.toast('솔이가 집에 돌아가 쉬고 있어요. 고마워, 솔이!', 1600); return; }
      if (!a.flag('jackSeen')) { a.setFlag('jackSeen'); a.look('👻 하얀 유령의 정체!', '<div class="paper" style="line-height:1.75">종탑에 서 있던 하얀 형체는… <b>100년 된 나무 종지기 인형 ‘솔이’</b>였어요! 매시 정각이 되면 작은 집에서 레일을 따라 나와 망치로 종을 쳐요.<br>어젯밤 너무 추워서 시계탑 기름이 굳어 버렸고, 3시 종을 치러 천천히 나오던 솔이는 ‘땡—’ <b>딱 한 번</b> 치고 <b>3시 14분</b>에 반쯤 나온 채 얼어붙었어요. 달빛에 하얀 솔이가 아치 창가에 서 있는 모습이 유령처럼 보였던 거예요.<br>솔이 등에는 놋쇠 <b>태엽 상자</b>가 있어요. 글씨: “솔이가 <b>태어난 해</b>를 맞히면 태엽이 풀린다.”</div>', 'jack'); return; }
      if (!a.flag('set')) { a.toast('태엽 상자 손잡이가 꿈쩍도 안 해요. 솔이는 아래 기계실 시계와 막대로 이어져 있대요. 시계를 먼저 움직여야 해요!', 3200); return; }
      if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '솔이의 태엽 상자', intro: '<p>놋쇠 상자 글씨: “솔이가 태어난 해 — 개교 기념 동판에 새겨 두었다.”</p><p class="small">동판 조각은 솔이 집 문 위 동판 자리에 끼울 수 있어요.</p>', placeholder: '네 자리 수', max: 4, answer: '1926',
        wrong: v => { v = String(v).replace(/\D/g, ''); return v === '9261' || v === '9216' || v === '6192' ? '조각을 찾은 차례가 아니라, 동판 위 자리 차례로 읽어요. ★ 12시 자리부터!' : v === '6291' ? '반대로 돌았어요. 시곗바늘이 도는 방향(오른쪽으로 도는 방향)으로!' : v === '2026' || v === '1927' || v === '1925' || v === '2027' ? '짐작 말고 동판에 새겨진 숫자로 맞혀요. 동판 조각 셋을 동판 자리에 끼워 봐요.' : v.length === 4 && v.split('').sort().join('') === '1269' ? '숫자는 맞는데 차례가 달라요. 12시 → 1시 → … 시곗바늘 방향으로 만나는 차례대로!' : null; },
        ok: '딸깍! 태엽 상자가 열리며 태엽이 풀렸어요!', onSolve: () => { a.setFlag('jack'); a.done('jack'); a.done('plaque'); a.done('bell'); const r2 = a.refsOf(2); if (r2) { r2.fn = 0; r2.fe = {}; } } });
    },
    zip(a, sel) {
      if (!inBF(a)) return; const r = a.refsOf(2); if (busy3(r)) return;
      if (!a.flag('jack')) { if (sel === 'pulley') { a.toast('아직은 안 돼요! 10시 종이 울리는 순간 입장해야 해요. 먼저 종을 울려요.', 2600); return; } if (sel) { a.wrongItem(); return; } a.toast('‘졸업 축하 짚라인’ 출발대예요. 줄이 저 아래 운동장 무대까지 이어져요. 관중이 보여요! 10시 종이 울리면 출발!', 3200); return; }
      if (sel !== 'pulley') { if (sel) { a.wrongItem(); return; } a.toast('출발 준비 끝! 소지품에서 🛞 짚라인 도르래를 골라 출발대에 걸어요.', 2600); return; }
      a.take('pulley'); a.setFlag('ride'); a.done('zip'); if (r) r.zr = 0; a.toast('도르래를 줄에 걸고 졸업장 상자를 꼭 안았어요. 하나, 둘, 셋— 출발!', 2600);
    },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(2); if (!r || !r.W) return; const S = a.S, hasS = S && typeof S.x === 'number';
    const ease = (y0, y1, u) => { let d = y1 - y0; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return y0 + d * u; };
    /* 시계 상태 */
    if (a.flag('set')) r.runT = (r.runT || 0) + dt;
    const [hh, mm] = clockHM(r, a); const key = hh * 100 + mm; if (r.key !== key) { r.key = key; redraw(r.backT, (g, w, h) => drawBack(g, w, h, hh, mm)); redraw(r.setT, (g, w, h) => clockFace(g, w, h, hh, mm, { bg: '#fdf6e3' })); redraw(r.frontT, (g, w, h) => clockFace(g, w, h, hh, mm)); }
    if (a.flag('oiled') && !r.oilDone) { r.oilDone = 1; r.gearM.color.set(0xc9a227); r.gearM.metalness = .5; r.gearM.roughness = .35; }
    r.newG.visible = a.flag('gear'); r.emptyR.visible = !a.flag('gear') && Math.sin(tt * 5) > -.3;
    const run = a.flag('set'); if (run) { const sw = Math.sin(tt * Math.PI) * .16; r.pend.rotation.z = sw; r.anchor.rotation.z = sw * .8; r.G[0].rotation.z -= dt * .05; r.G[1].rotation.z += dt * .15; r.G[2].rotation.z -= dt * .45; r.newG.rotation.z += dt * .1; r.esc.rotation.z = -Math.floor(tt) * (Math.PI * 2 / 15); }
    if (a.flag('wound')) { if (r.wd === undefined) r.wd = 40; r.wd += dt; const u = sm(r.wd, 0, 3); r.wgt.position.y = -1.2 + 3.3 * u - (run ? Math.min(.4, (r.runT || 0) * .002) : 0); r.crankM.visible = true; r.crankM.rotation.x = r.wd < 3 ? r.wd * 6 : r.crankM.rotation.x; r.drum.rotation.x = r.wd < 3 ? r.wd * 3 : r.drum.rotation.x; if (!r.wlab) { r.wlab = 1; r.wl2.visible = false; } }
    if (a.flag('hatchOpen')) { if (r.lo === undefined) r.lo = 40; r.lo += dt; r.lid.rotation.z = 1.5 * sm(r.lo, 0, 1.0); r.lock3.visible = false; }
    for (const [sp, ph] of r.dusts) { sp.position.y += Math.sin(tt * .4 + ph) * .0015; }
    /* 동판 · 솔이 */
    for (const k of ['plA', 'plB', 'plC']) r.sector[k].visible = a.flag('m_' + k);
    let jpos = r.FROZE, armX = -1.3, doorU = 1, frost = a.flag('jack') ? 0 : 1, swing = 0; const REST = 1.0;
    /* 끝 장면: 태엽 → 집으로 쏙 → 10시 → 다시 나와 열 번 종 → 집으로 */
    if (a.flag('jack')) { if (r.fn === undefined) r.fn = 40; r.fn += dt; const e = r.fn; const fe = r.fe || (r.fe = {});
      const lerp2 = (p, q, u) => [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u], lin = (x0, x1, u) => x0 + (x1 - x0) * u;
      frost = 1 - sm(e, 0, 1.2); doorU = e < 3.2 ? 1 - sm(e, 2.2, 2.8) : e < 16.4 ? sm(e, 3.4, 4.0) : 1 - sm(e, 16.6, 17.0);
      if (e < 4.0) { jpos = lerp2(r.FROZE, r.HOME, sm(e, .4, 2.0)); armX = lin(-1.3, REST, sm(e, .2, 1.0)); }
      else if (e < 15.2) { jpos = lerp2(r.HOME, r.STRIKE, sm(e, 4.0, 5.4)); armX = REST; const k = Math.floor((e - 5.6) / .95), ph = (e - 5.6) - k * .95;
        if (e >= 5.6 && k < 10) { armX = ph < .5 ? lin(k ? -.3 : REST, -1.5, sm(ph, 0, .45)) : lin(-1.5, -.3, sm(ph, .5, .62)); if (!fe['s' + k] && ph > .6) { fe['s' + k] = 1; r.hit = e; if (a.beep) { a.beep(392, 1.4, 'sine', .14); a.beep(785, .9, 'sine', .05); a.beep(1180, .5, 'triangle', .02); } } }
        else if (e >= 5.6) armX = lin(-.3, REST, sm(e, 15.1, 15.2)); }
      else { jpos = lerp2(r.STRIKE, r.HOME, sm(e, 15.2, 16.6)); armX = REST; }
      if (r.hit !== undefined) swing = Math.sin((e - r.hit) * 6) * .06 * Math.exp(-(e - r.hit) * 1.2);
      r.t959 = e > 2.2; r.t10 = e > 4.0;
      if (!fe.t1 && e > .1) { fe.t1 = 1; a.toast('딸깍— 태엽이 풀리자 솔이 몸의 서리가 우수수 떨어지고, 솔이가 제집으로 쏙 들어가요!', 2600); }
      if (!fe.t2 && e > 2.3) { fe.t2 = 1; a.toast('째깍… 째깍… 9시 59분…', 1600); }
      if (!fe.t3 && e > 4.0) { fe.t3 = 1; a.toast('🕙 10시 정각! 솔이 집 문이 활짝 열려요!', 2000); }
      if (!fe.t4 && e > 15.4) { fe.t4 = 1; a.toast('땡— 열 번! 운동장에서 와아아— 함성과 박수가 터져요! 현관 자동문도 열렸대요. 이제 졸업장 상자를 안고 짚라인으로!', 4200); }
      if (e > 15.4) r.crowd.forEach((p, i) => { p.arms[0].rotation.z = -2.5 - Math.sin(tt * 6 + i) * .3; p.arms[1].rotation.z = 2.5 + Math.sin(tt * 6 + i + 1) * .3; p.g.position.y = Math.max(0, Math.sin(tt * 7 + i)) * .12; }); }
    r.jk.g.position.set(jpos[0], .03, jpos[1]); r.jk.g.rotation.y = Math.atan2(-jpos[0], -jpos[1]); r.jk.arm.rotation.x = armX; r.jkFrost.position.set(jpos[0], 1.2, jpos[1]); r.jkFrost.material.opacity = .55 * frost; r.jkFrost.visible = frost > .02; r.jkIce.visible = frost > .5;
    r.bDoors[0].rotation.y = 1.6 * doorU; r.bDoors[1].rotation.y = -1.6 * doorU; r.bellP.rotation.z = swing; r.clap.rotation.z = -swing * 2;
    /* 사다리 오르내리기 · 짚라인 · 자유 이동 */
    let cam = null, lift = 0, area = inBF(a) ? 'bf' : 'mr', fadeV = 0;
    if (r.ar === undefined) r.ar = 40; if (r.ar < 1.8) { r.ar += dt; cam = { x: 2.15, z: 2.6, yaw: .69, pitch: .05 }; lift = -1.0 * (1 - sm(r.ar, 0, 1.6)); }
    if (r.lc !== undefined && r.lc < 3.4) { r.lc += dt; const e = r.lc;
      if (e < 2.0) { area = 'mr'; const u = sm(e, 0, .6), v = sm(e, .6, 2.0); cam = { x: r.x0 + (-2.4 - r.x0) * u, z: r.z0 + (-1.55 - r.z0) * u - .6 * v, yaw: ease(r.y0, 0, u), pitch: .9 * sm(e, .5, 1.5) }; lift = 2.0 * v; fadeV = sm(e, 1.5, 2.0); }
      else { area = 'bf'; const u = sm(e, 2.6, 3.4); cam = { x: -2.4 + .75 * u, z: BZ - 2.4 + .75 * u, yaw: -2.36, pitch: .25 * (1 - sm(e, 2.0, 3.0)) }; lift = -1.15 * (1 - sm(e, 2.0, 2.9)); fadeV = 1 - sm(e, 2.0, 2.5); } }
    else if (r.ld !== undefined && r.ld < 3.0) { r.ld += dt; const e = r.ld;
      if (e < 1.6) { area = 'bf'; const u = sm(e, 0, .5); cam = { x: r.x0 + (-2.4 - r.x0) * u, z: r.z0 + (BZ - 1.75 - r.z0) * u, yaw: ease(r.y0, 0, u), pitch: -.8 * sm(e, .3, 1.1) }; lift = -1.1 * sm(e, .5, 1.6); fadeV = sm(e, 1.15, 1.6); }
      else { area = 'mr'; const u = sm(e, 2.2, 3.0); cam = { x: -2.4 + .7 * u, z: -1.55 + .3 * u, yaw: -2.36, pitch: -.35 * (1 - sm(e, 1.6, 2.7)) }; lift = 1.8 * (1 - sm(e, 1.6, 2.6)); fadeV = 1 - sm(e, 1.6, 2.1); } }
    else if (r.fn !== undefined && r.fn < 17) { area = 'bf'; cam = { x: 1.9, z: BZ + 2.1, yaw: 1.1, pitch: .12 }; }
    else if (a.flag('ride')) { if (r.zr === undefined) r.zr = 40; r.zr += dt; const e = r.zr; area = 'bf'; const E0 = [ZX, 1.9, BZ + 2.95], E1 = [ZX, -15.75, BZ + 39.7]; const u = sm(e, 1.2, 10.5);
      if (!r.zDone) { r.zDone = 1; for (const id of ['dbox', 'move', 'wind', 'set', 'hatch', 'jack', 'plaque', 'zip']) a.done(id); }
      const st = sm(e, 0, 1.0); cam = { x: 1.9 + (ZX - 1.9) * st, z: BZ + 2.1 + .85 * st, yaw: e < 10.4 ? ease(1.1, Math.PI, st) : ease(Math.PI, 0, sm(e, 10.4, 12.2)), pitch: -.12 - .2 * sm(e, 1.2, 4) + .2 * sm(e, 8.5, 10.4) + .26 * sm(e, 10.6, 12.2) }; lift = .45 * st;
      r.W.position.set(E0[0] - (E0[0] + (E1[0] - E0[0]) * u), E0[1] - (E0[1] + (E1[1] - E0[1]) * u), E0[2] - (E0[2] + (E1[2] - E0[2]) * u)); r.rideP.visible = e > 1.0; r.rideP.position.set(cam.x, 1.45 + lift + .62, cam.z + .12); r.mtn.position.y = -11 + r.W.position.y;
      if (e > 10) r.crowd.forEach((p, i) => { p.arms[0].rotation.z = -2.5 - Math.sin(tt * 6 + i) * .3; p.arms[1].rotation.z = 2.5 + Math.sin(tt * 6 + i + 1) * .3; });
      if (!r.zt && e > 10.6) { r.zt = 1; a.toast('사뿐! 운동장 무대에 내렸어요. 뒤돌아보니 시계탑 바늘이 10시를 가리키고 있어요. 졸업장 상자 무사 도착!', 2800); }
      if (!r.won && e > 13.2) { r.won = 1; a.win(); } }
    else if (hasS) { let x = S.x, z = S.z; if (area === 'bf') { x = clamp(x, -2.85, 2.85); z = clamp(z, BZ - 2.85, BZ + 2.85); } else { x = clamp(x, -3.12, 3.12); z = clamp(z, -3.12, 3.12); }
      if (x !== S.x || z !== S.z) { S.x = x; S.z = z; if (r.camR && !heroesOf(r).some(h => h.visible)) { r.camR.position.x = x; r.camR.position.z = z; } } }
    r.MR.visible = area === 'mr'; r.BF.visible = area === 'bf';
    if (!r.sps) r.sps = r.P.children.filter(o => o.isSprite); for (const sp of r.sps) if (Math.abs(sp.position.z - (area === 'bf' ? BZ : 0)) > 6) sp.visible = false;
    const bfL = area === 'bf'; r.hemi.intensity = bfL ? 1.0 : .5; r.amb.intensity = bfL ? .5 : .3; r.sun.intensity = bfL ? 1.3 : 0;
    camApply(r, a, cam, lift); fadeTo(r, fadeV);
  },
};

/* ================= 내보내기 ================= */
export default {
  id: 'g6-clocktower-3d', title: '솔빛초 백 년 시계탑', emoji: '🕰️', subtitle: '6학년 · 수학 · 과학 · 사회', grade: 6, homeUrl: '../../', sparkles: true,
  theme: { gold: '#ffd180', night: '#1a2238', panel: 'rgba(26,34,56,.93)', box1: '#5c6bc0', box2: '#3949ab', line: 'rgba(255,209,128,.45)' },
  story: '<p>2월, 밤새 함박눈이 내린 맑은 아침. 백 년 된 <b>솔빛초등학교</b>가 새 건물로 옮기기 전 마지막 졸업식, <b>제100회 졸업식</b> 날이에요. 나는 <b>졸업생 대표</b>! 전통대로 <b>오전 10시 정각</b>, 시계탑 종이 열 번 울릴 때 졸업장 상자를 들고 입장해야 해요.</p><p>그런데 중앙 현관에 들어서자 등 뒤에서 문이 잠겼어요. 학교의 모든 시계는 <b>3시 14분</b>에 멈췄고, 교무실에서는 <b>졸업장 상자</b>와 <b>종탑 열쇠</b>가 사라졌대요. 야간 경비 아저씨 말로는 새벽 3시 14분, 시계탑 창에 <b>하얀 유령</b>이 서 있었고 종이 딱 한 번 울렸다는데…</p><p>10시 종을 울리고 졸업장 상자를 찾아 줘! 물건은 소지품에서 <b>골라서</b> 쓰고, 두 물건을 <b>합칠</b> 수도 있어요. 반짝이는 곳을 눌러 보고, 막히면 💡 힌트!</p>',
  winText: '<p>쉬이이잉— 짚라인을 타고 눈 덮인 운동장 무대에 사뿐히 내리자 박수가 쏟아졌어요. 졸업장 상자는 하나도 젖지 않았어요. 제100회 졸업식 시작!</p><p><b>하얀 유령</b>은 추위에 기름이 굳어 3시 종을 치다 멈춘 <b>100년 된 종지기 인형 ‘솔이’</b>였고, <b>졸업장 도둑</b>은 터진 수도관에서 졸업장을 지켜 낸 <b>주무관 박종수 님</b>이었어요. 🕰️</p><p>교감 선생님: “원그래프, 원주율과 축척, 톱니바퀴 비례식, 해시계, 증산 작용과 에너지 전환, 우리 역사까지… 역시 우리 졸업생 대표야!”</p>',
  titles: ['🕰️ 시계탑 수리공', '🔭 해시계 탐정', '🔔 백 년 종지기', '🎓 졸업생 대표'],
  items: {
    warmer: { n: '손난로', e: '🔥', d: '흔드는 손난로예요. 철가루가 산소와 만나면 열이 나요(화학 에너지 → 열에너지).' },
    tkey: { n: '트로피장 열쇠', e: '🗝️', d: '‘트로피장’ 이름표가 달린 작은 열쇠예요.' },
    plB: { n: '동판 조각 (4~8시)', e: '🥉', d: '둥근 동판의 아래쪽 조각. <b>5시 자리에 9</b>, <b>7시 자리에 2</b>. 글씨 “…종지기 솔이가 태어난 해”' },
    crank: { n: '태엽 손잡이', e: '🔧', d: '시계탑 추를 감아 올리는 옛 손잡이. 이름표: ‘1926 시계탑 유물’' },
    bino: { n: '쌍안경', e: '🔭', d: '멀리 있는 것을 크게 볼 수 있어요. 창밖을 볼 때 골라 써요.' },
    oil: { n: '굳은 기계 기름', e: '🛢️', d: '시계 기계용 기름. 차가워서 꿀처럼 걸쭉하게 굳었어요. 따뜻하게 데우면 묽어질 거예요.' },
    pulley: { n: '짚라인 도르래', e: '🛞', d: '빨간 짚라인 도르래. 쪽지: “졸업 축하 짚라인용 — 시계탑 출발대에 걸어요.”' },
    woil: { n: '따뜻한 기름', e: '🫕', d: '손난로로 데워 묽어진 기계 기름이에요. 얼어붙은 톱니에 떨어뜨려요.' },
    plC: { n: '동판 조각 (8~12시)', e: '🥉', d: '둥근 동판의 왼쪽 위 조각. <b>10시 자리에 6</b>. 글씨 “12시부터 시곗바늘 방향으로”' },
    dip: { n: '졸업장 상자', e: '📜', d: '제100회 졸업장이 든 파란 상자. 주무관님 덕분에 하나도 젖지 않았어요!' },
    bkey: { n: '종탑 열쇠', e: '🔑', d: '‘종탑’ 이름표가 달린 열쇠. 기계실 사다리 꼭대기 뚜껑문 자물쇠에 맞을 것 같아요.' },
    plA: { n: '동판 조각 (12~4시)', e: '🥉', d: '둥근 동판의 오른쪽 위 조각. 12시 자리에 ★, <b>1시 자리에 1</b>. 글씨 “솔빛 보통학교와”' },
  },
  combos: [['oil', 'warmer', 'woil', '손난로를 흔들어 기름통을 감쌌어요. 걸쭉하던 기름이 묽어졌어요! 🫕 따뜻한 기름 완성!']],
  rooms: [room1, room2, room3],
};
