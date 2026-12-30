/* 꾸미기 모음: 문제와 상관없는 작은 장식과 움직이는 배경이에요.
   걷는 길을 막지 않고(noCol), 누를 수도 없어요(raycast 끔). decorate(방, c => [움직임 함수…]) 로 써요. */
const PI = Math.PI, TAU = PI * 2;
export function decorate(room, make) {
  const build = room.build, frame = room.onFrame; let steps = [];
  room.build = function (c) {
    const refs = build.call(this, c); const root = new c.THREE.Group(); c.scene.add(root);
    steps = make({ ...c, root, add: (o, x = 0, y = 0, z = 0, ry = 0) => { o.position.set(x, y, z); o.rotation.y = ry; root.add(o); return o; } }).flat().filter(f => typeof f === 'function');
    root.traverse(o => { o.userData.noCol = true; if (o.isMesh || o.isPoints || o.isSprite) o.raycast = () => { }; });
    return refs;
  };
  room.onFrame = function (dt, tt, a) { if (frame) frame.call(this, dt, tt, a); for (const f of steps) f(tt, dt); };
  return room;
}

const wingGeo = (c, pts) => { const g = new c.THREE.BufferGeometry(); g.setAttribute('position', new c.THREE.Float32BufferAttribute(pts, 3)); g.computeVertexNormals(); return g; };
function flapper(c, col, body, wing) { const g = new c.THREE.Group(), m = new c.THREE.MeshBasicMaterial({ color: col, side: c.THREE.DoubleSide }); g.add(new c.THREE.Mesh(wingGeo(c, body), m)); const w = [-1, 1].map(k => { const p = new c.THREE.Group(); const me = new c.THREE.Mesh(wingGeo(c, wing.map((v, i) => i % 3 === 0 ? v * k : v)), m); p.add(me); g.add(p); return p; }); return { g, w }; }

/* 하늘을 빙빙 도는 새 떼 */
export function birds(c, { n = 5, x = 0, y = 12, z = 0, r = 14, s = 1, sp = .16, col = 0x2b2f3a }) {
  const B = Array.from({ length: n }, (_, i) => { const b = flapper(c, col, [0, .02, .32, -.05, 0, -.3, .05, 0, -.3], [0, 0, .14, 0, 0, -.12, .62, .02, -.1]); b.g.scale.setScalar(s * (.85 + (i * 37 % 10) / 30)); c.root.add(b.g); return b; });
  return tt => B.forEach((b, i) => { const a = tt * sp + i * .23 + (i % 2) * .1, R = r + (i % 3) * 1.6; b.g.position.set(x + Math.cos(a) * R, y + Math.sin(tt * .5 + i) * .6 + (i % 3) * .5, z + Math.sin(a) * R); b.g.rotation.set(0, -a, 0); if (sp < 0) b.g.rotation.y += PI; const glide = Math.sin(tt * .7 + i * 1.7) > .35; const f = glide ? .12 : Math.sin(tt * 9 + i) * .6; b.w[0].rotation.z = -f; b.w[1].rotation.z = f; });
}
/* 꽃밭 나비 */
export function butterflies(c, { n = 6, area, y = .9, cols = [0xffd54f, 0xffffff, 0xff8a65, 0x81d4fa] }) {
  const [x0, z0, x1, z1] = area; const B = Array.from({ length: n }, (_, i) => { const b = flapper(c, cols[i % cols.length], [0, 0, .05, -.008, 0, -.05, .008, 0, -.05], [0, 0, .05, 0, 0, -.05, .1, 0, -.02, 0, 0, .05, .1, 0, -.02, .09, 0, .07]); c.root.add(b.g); return b; });
  return tt => B.forEach((b, i) => { const q = tt * .22 + i * 2.4; const px = x0 + (x1 - x0) * (.5 + .5 * Math.sin(q + i)), pz = z0 + (z1 - z0) * (.5 + .5 * Math.sin(q * .73 + i * 1.9)); b.g.rotation.y = Math.atan2(px - b.g.position.x, pz - b.g.position.z); b.g.position.set(px, y + Math.sin(tt * 1.6 + i * 2) * .35, pz); const f = .2 + Math.abs(Math.sin(tt * 11 + i)) * 1.1; b.w[0].rotation.z = -f; b.w[1].rotation.z = f; });
}
/* 떠다니는 작은 알갱이: 먼지, 불티, 얼음 가루, 꽃잎 */
export function motes(c, { n = 60, box: [w, h, d], x = 0, y = 0, z = 0, col = 0xfff2cc, size = .05, vy = .1, sway = .5, op = .7, add = true }) {
  const { THREE } = c; const P = new Float32Array(n * 3), S = Array.from({ length: n }, () => [(Math.random() - .5) * w, Math.random() * h, (Math.random() - .5) * d, Math.random() * TAU]);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); const tex = c.ctex(32, 32, k => { const r = k.createRadialGradient(16, 16, 0, 16, 16, 15); r.addColorStop(0, '#ffffffff'); r.addColorStop(.5, '#ffffff99'); r.addColorStop(1, '#ffffff00'); k.fillStyle = r; k.fillRect(0, 0, 32, 32); });
  const p = new THREE.Points(g, new THREE.PointsMaterial({ color: col, map: tex, size, transparent: true, opacity: op, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending })); p.frustumCulled = false; c.root.add(p);
  return tt => { S.forEach((s, i) => { P[i * 3] = x + s[0] + Math.sin(tt * .4 + s[3]) * sway; P[i * 3 + 1] = y + (((s[1] + tt * vy) % h) + h) % h; P[i * 3 + 2] = z + s[2] + Math.cos(tt * .33 + s[3]) * sway; }); g.attributes.position.needsUpdate = true; };
}
/* 청사초롱 길: 빨강·파랑 비단 등이 흔들려요 */
export function lanterns(c, pts, h = 1.75) {
  const { M, box, cyl, at, THREE } = c, wood = M(0x4a3526, { r: .9 }); const glow = c.ctex(64, 64, g => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 31); r.addColorStop(0, 'rgba(255,190,110,.9)'); r.addColorStop(1, 'rgba(255,150,70,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  const L = pts.map(([x, z, ry = 0]) => { const g = c.add(new THREE.Group(), x, 0, z, ry); g.add(at(cyl(.035, .045, h, wood, 7), 0, h / 2, 0)); g.add(at(box(.5, .04, .04, wood), .2, h, 0)); const s = new THREE.Group(); s.position.set(.4, h, 0); g.add(s); s.add(at(cyl(.008, .008, .12, wood, 5), 0, -.06, 0)); s.add(at(cyl(.14, .14, .2, new THREE.MeshBasicMaterial({ color: 0xff6a55 }), 14), 0, -.22, 0)); s.add(at(cyl(.14, .14, .16, new THREE.MeshBasicMaterial({ color: 0x4f7fe0 }), 14), 0, -.4, 0)); for (const y of [-.12, -.32, -.48]) s.add(at(cyl(.15, .15, .02, wood, 14), 0, y, 0)); s.add(at(cyl(.012, .03, .16, M(0xf5c542), 6), 0, -.57, 0)); const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .8 })); sp.scale.setScalar(1.5); sp.position.y = -.3; s.add(sp); const f = new THREE.Mesh(new THREE.CircleGeometry(1.5, 20), new THREE.MeshBasicMaterial({ map: glow, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .4 })); f.rotation.x = -PI / 2; f.position.set(.4, .03, 0); g.add(f); return { s, sp }; });
  return tt => L.forEach((l, i) => { l.s.rotation.z = Math.sin(tt * 1.2 + i * 1.3) * .09; l.sp.material.opacity = .72 + Math.sin(tt * 5 + i * 2) * .08; });
}
/* 쪼르르 달리다 멈칫하는 도마뱀 */
export function lizard(c, a, b, seed = 0, col = 0x7d9a4a) {
  const { M, box, cyl, sph, at, THREE } = c, m = M(col, { r: .8 }), g = new THREE.Group(); const bd = sph(.06, m, 10); bd.scale.set(.8, .55, 1.9); g.add(at(bd, 0, .05, 0)); const hd = sph(.045, m, 8); hd.scale.set(.9, .7, 1.3); g.add(at(hd, 0, .065, .14)); const tl = cyl(.028, .004, .26, m, 6); tl.rotation.x = PI / 2; g.add(at(tl, 0, .045, -.22)); for (const k of [-1, 1]) for (const q of [-.06, .07]) g.add(at(box(.09, .015, .02, m), k * .07, .025, q)); for (const k of [-1, 1]) g.add(at(sph(.009, M(0x111111), 5), k * .03, .085, .165)); c.root.add(g);
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), T = L / 2.2 + 5;
  return tt => { const q = (tt + seed) / T, back = Math.floor(q) % 2, f = Math.min(1, (q % 1) * T / (T - 5)); const step = Math.min(1, (Math.floor(f * 3) + Math.min(1, ((f * 3) % 1) * 1.6)) / 3), u = back ? 1 - step : step; g.position.set(a[0] + (b[0] - a[0]) * u, 0, a[1] + (b[1] - a[1]) * u); g.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1]) + (back ? PI : 0) + (f < 1 ? Math.sin(tt * 18) * .12 : 0); };
}
/* 작은 소품들 */
export const cone = (c, x, z, s = 1) => { const { M, box, cyl, at, THREE } = c, g = new THREE.Group(), o = M(0xf4702a, { r: .7 }); g.add(at(box(.34, .035, .34, o), 0, .018, 0)); g.add(at(cyl(.03, .13, .46, o, 14), 0, .26, 0)); g.add(at(cyl(.073, .098, .11, M(0xffffff, { r: .6 }), 14), 0, .28, 0)); g.scale.setScalar(s); return c.add(g, x, 0, z); };
export const drum = (c, x, z, col = 0x2f6fb5) => { const { M, cyl, at, THREE } = c, g = new THREE.Group(), m = M(col, { r: .5, m: .3 }); g.add(at(cyl(.27, .27, .82, m, 20), 0, .41, 0)); for (const y of [.02, .28, .55, .81]) g.add(at(cyl(.283, .283, .03, m, 20), 0, y, 0)); g.add(at(cyl(.045, .045, .03, M(0xd0d4d8, { m: .6, r: .3 }), 10), .13, .83, .05)); return c.add(g, x, 0, z); };
export const bucket = (c, x, z, col = 0x3b82c4, y = 0) => { const { M, cyl, at, THREE } = c, g = new THREE.Group(), m = M(col, { r: .6 }); g.add(at(cyl(.16, .12, .26, m, 16), 0, .13, 0)); g.add(at(cyl(.168, .168, .02, M(0xe6e9ec), 16), 0, .26, 0)); g.add(at(cyl(.145, .145, .01, M(0x2a3138), 16), 0, .272, 0)); const h = new THREE.Mesh(new THREE.TorusGeometry(.16, .008, 5, 18, PI), M(0xb0b6bc, { m: .5 })); h.position.y = .26; h.rotation.x = .9; g.add(h); return c.add(g, x, y, z); };
export const crate = (c, x, z, s = .5, y = 0, ry = 0) => { const { M, box, at, THREE } = c, g = new THREE.Group(), w = M(0xb98a55, { r: .9 }), d = M(0x8a6238, { r: .9 }); g.add(at(box(s, s, s, w), 0, s / 2, 0)); for (const k of [-1, 1]) { for (const yy of [.06, .94]) { g.add(at(box(s * 1.04, s * .12, .025, d), 0, s * yy, k * s * .51)); g.add(at(box(.025, s * .12, s * 1.04, d), k * s * .51, s * yy, 0)); } const b = at(box(s * .1, s * 1.12, .02, d), 0, s / 2, k * s * .51); b.rotation.z = .8; g.add(b); } return c.add(g, x, y, z, ry); };
export const plant = (c, x, z, s = 1, pot = 0xd97b4a) => { const { M, cyl, at, THREE } = c, g = new THREE.Group(), lf = M(0x3f8f4f, { r: .8, side: THREE.DoubleSide }), l2 = M(0x5fae5f, { r: .8, side: THREE.DoubleSide }); g.add(at(cyl(.2, .14, .32, M(pot, { r: .8 }), 18), 0, .16, 0)); g.add(at(cyl(.185, .185, .02, M(0x4a3425), 16), 0, .32, 0)); for (let i = 0; i < 11; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(.09, 8, 6), i % 2 ? lf : l2); p.scale.set(.85, .12, 2.6); const a = i / 11 * TAU * 2.6, t = .35 + (i % 4) * .22; p.position.set(Math.cos(a) * .16, .55 + (i % 4) * .1, Math.sin(a) * .16); p.rotation.set(-t, -a + PI / 2, 0, 'YXZ'); g.add(p); } g.scale.setScalar(s); return c.add(g, x, 0, z); };
export const paperBall = (c, x, z, y = 0) => { const { M, THREE } = c, m = new THREE.Mesh(new THREE.IcosahedronGeometry(.055, 0), M(0xf6f1e2, { r: .95, flat: true })); m.scale.set(1, .85, 1.1); return c.add(m, x, y + .045, z, x * 7); };
export const helmet = (c, x, y, z, col = 0xf5c518, ry = 0) => { const { M, cyl, THREE } = c, g = new THREE.Group(), m = M(col, { r: .4 }); const d = new THREE.Mesh(new THREE.SphereGeometry(.14, 18, 9, 0, TAU, 0, PI / 2), m); d.scale.set(1, .95, 1.15); g.add(d); const b = cyl(.165, .165, .012, m, 20); b.scale.z = 1.25; b.position.z = .03; g.add(b); return c.add(g, x, y, z, ry); };
export const boots = (c, x, z, col = 0xe2572b, ry = 0) => { const { M, box, cyl, at, THREE } = c, g = new THREE.Group(), m = M(col, { r: .7 }), s = M(0x24282e); for (const k of [-.09, .09]) { g.add(at(cyl(.065, .06, .28, m, 12), k, .18, 0)); g.add(at(box(.11, .1, .24, m), k, .08, .05)); g.add(at(box(.12, .035, .26, s), k, .018, .05)); g.add(at(cyl(.075, .075, .05, M(0xf4f4f0), 12), k, .32, 0)); } return c.add(g, x, 0, z, ry); };
/* 밤하늘을 지나가는 비행기 불빛 */
export function airplane(c, { y = 40, z = -120, span = 260, T = 46 } = {}) { const { THREE } = c, mk = col => { const s = new THREE.Mesh(new THREE.SphereGeometry(.55, 8, 6), new THREE.MeshBasicMaterial({ color: col, fog: false })); c.root.add(s); return s; }; const r = mk(0xff5544), w = mk(0xffffff), g = mk(0x55ff88); return tt => { const u = (tt / T) % 1, x = -span / 2 + span * u, yy = y + u * 8; r.position.set(x, yy, z); g.position.set(x + 3, yy, z); w.position.set(x + 1.5, yy + .3, z); w.visible = tt % 1.2 < .16; }; }
/* 이야기 창을 조금 뒤에 띄우기: 그사이 다른 창을 열었다면 덮어쓰지 않고 닫힐 때까지 기다려요 */
export function later(f, ms) { const go = () => document.getElementById('modal')?.classList.contains('on') ? setTimeout(go, 400) : f(); setTimeout(go, ms); }
