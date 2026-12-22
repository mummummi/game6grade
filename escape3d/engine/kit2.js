/* 공통 도구 모음 (새 버전 3D 방탈출용) — 별똥별 서커스에서 가져와 모았어요 */
let SEED = 7;
const rr = () => { SEED = (SEED * 16807) % 2147483647; return (SEED - 1) / 2147483646; };
export { rr }; export const setSeed = n => { SEED = n; };
const HITM = { m: null };
export function hit(c, g, w, h, d, x = 0, y = 0, z = 0) { if (!HITM.m) HITM.m = new c.THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }); const m = new c.THREE.Mesh(new c.THREE.BoxGeometry(w, h, d), HITM.m); m.position.set(x, y, z); g.add(m); return m; }
export const TXT = (g, s, x, y, size, col = '#333', al = 'center') => { g.font = `${size}px Jua, sans-serif`; if (g.measureText && g.canvas) { const mw = g.canvas.width * .94; let z = size; while (z > 8 && g.measureText(s).width > mw) { z -= 2; g.font = `${z}px Jua, sans-serif`; } } g.fillStyle = col; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
export const label = (c, w, h, text, bg, fg, size) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(512, Math.round(512 * h / w), (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); TXT(g, text, W / 2, H / 2, size * 2, fg); }) }));
export const screen = (c, w, h, pw, ph, draw, extra = {}) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(pw, ph, draw), ...extra }));
export const plane = (c, w, h, m, x, y, z, ry = 0) => { const p = new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.y = ry; return p; };
export const sm = (e, t0, t1) => { const u = Math.min(1, Math.max(0, (e - t0) / (t1 - t0))); return u * u * (3 - 2 * u); };
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const redraw = (tex, draw) => { const cv = tex && tex.image; if (!cv || !cv.getContext) return; draw(cv.getContext('2d'), cv.width, cv.height); tex.needsUpdate = true; };
export function rod(c, a, b, r, m, seg = 7, r2) { const { THREE } = c; const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b); const d = B.clone().sub(A); const L = d.length(); const me = new THREE.Mesh(new THREE.CylinderGeometry(r2 ?? r, r, L, seg), m); me.position.copy(A).add(B).multiplyScalar(.5); me.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return me; }
export const glowTex = (c, rgb = '255,240,180') => c.ctex(64, 64, g => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, `rgba(${rgb},1)`); r.addColorStop(.35, `rgba(${rgb},.55)`); r.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
export const yawTo = (dx, dz) => Math.atan2(-dx, -dz);
export const sprite = (c, tex, s, op = 1, add = true) => { const { THREE } = c; const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: op, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending })); sp.scale.set(s, s, 1); return sp; };
export const shade = (rgb, v) => rgb.map(x => Math.max(0, Math.min(255, x + v | 0)));
export function plankTex(c, rep, base = [176, 124, 78], o = {}) {
  const n = o.n || 8, vert = !!o.vert;
  return c.ctex(256, 256, (g, w, h) => { const bw = (vert ? w : h) / n;
    for (let i = 0; i < n; i++) { const v = (rr() - .5) * 34; g.fillStyle = `rgb(${shade(base, v)})`; if (vert) g.fillRect(i * bw, 0, bw, h); else g.fillRect(0, i * bw, w, bw);
      g.strokeStyle = `rgba(${shade(base, -60)},.35)`; g.lineWidth = 1; for (let k = 0; k < 5; k++) { g.beginPath(); const o2 = i * bw + 3 + rr() * (bw - 6); if (vert) { g.moveTo(o2, 0); g.bezierCurveTo(o2 + 4, h * .3, o2 - 4, h * .6, o2 + 2, h); } else { g.moveTo(0, o2); g.bezierCurveTo(w * .3, o2 + 4, w * .6, o2 - 4, w, o2 + 2); } g.stroke(); }
      g.fillStyle = `rgba(${shade(base, -80)},.8)`; if (vert) g.fillRect(i * bw, 0, 2, h); else g.fillRect(0, i * bw, w, 2);
      if (!o.noJoint) { g.fillStyle = `rgba(${shade(base, -80)},.7)`; const j = rr() * (vert ? h : w); if (vert) g.fillRect(i * bw, j, bw, 2); else g.fillRect(j, i * bw, 2, bw); } }
  }, rep);
}
export function noiseTex(c, rep, base, amp = 24, n = 2200, sz = 3) {
  return c.ctex(256, 256, (g, w, h) => { g.fillStyle = `rgb(${base})`; g.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${shade(base, (rr() - .5) * amp * 2)},.6)`; g.fillRect(rr() * w, rr() * h, 1 + rr() * sz, 1 + rr() * sz); } }, rep);
}
export const at3 = (o, x, y, z) => { o.position.set(x, y, z); return o; };
export function person(c, o = {}) {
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
  if (c.dress) c.dress(inner); return { g, arms, head, mouth, inner, eyeOpen, party };
}
export function grassTuft(c, col = 0x7c8f3a) { const { THREE, M } = c; const g = new THREE.Group(); const m = M(col, { r: .9, side: THREE.DoubleSide }); for (let i = 0; i < 5; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(.06, .35 + rr() * .2), m); p.position.set((rr() - .5) * .2, .17, (rr() - .5) * .2); p.rotation.set((rr() - .5) * .4, rr() * 3, (rr() - .5) * .5); g.add(p); } return g; }
export function mountainRing(c, r, hgt, cols, seed, alphaTop = 1, dots = ['rgba(60,110,50,.35)', 'rgba(90,140,60,.35)', 'rgba(40,80,40,.3)', 'rgba(110,150,80,.3)']) {
  const { THREE } = c; SEED = seed;
  const tex = c.ctex(2048, 256, (g, w, h) => { g.clearRect(0, 0, w, h); const N = 90; const pts = []; for (let i = 0; i <= N; i++) { const x = i / N * w; const y = h * (.28 + .32 * Math.abs(Math.sin(i * .37 + seed)) + .14 * Math.sin(i * 1.3 + seed * 2) + .06 * rr()); pts.push([x, y]); } pts[N][1] = pts[0][1];
    const gr = g.createLinearGradient(0, 0, 0, h); cols.forEach((cc, i) => gr.addColorStop(i / (cols.length - 1), cc)); g.fillStyle = gr; g.beginPath(); g.moveTo(0, h); pts.forEach(([x, y]) => g.lineTo(x, y)); g.lineTo(w, h); g.closePath(); g.fill();
    for (let i = 0; i < 900; i++) { const x = rr() * w; const k = Math.min(N, Math.round(x / w * N)); const top = pts[k][1]; const y = top + 6 + rr() * (h - top); g.fillStyle = dots[i % 4]; g.beginPath(); g.arc(x, y, 2 + rr() * 5, 0, 7); g.fill(); } });
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, hgt, 64, 1, true), new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.BackSide, depthWrite: false, opacity: alphaTop, fog: false }));
  m.renderOrder = -1; return m;
}
export const nz3 = (x, y, z) => Math.sin(x * 1.7 + y * .3) * Math.cos(z * 1.3 - x * .4) * .5 + Math.sin(y * 2.3 + z * .9) * .3 + Math.sin(x * 3.1 - z * 2.7 + y) * .2;
export function boulder(c, s, m, seed = 1) { if (c.nat) return c.nat.rock(s, m, seed); const { THREE } = c; const geo = new THREE.IcosahedronGeometry(s, 1); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const k = 1 + .22 * nz3(x * 3 + seed, y * 3, z * 3 - seed); p.setXYZ(i, x * k, y * k * .75, z * k); } geo.computeVertexNormals(); return new THREE.Mesh(geo, m); }
export function roundTree(c, h, rad, col, trunkCol = 0x5d4037) { const { THREE, M, cyl, at } = c; if (c.nat) return c.nat.tree(h, rad, M(col, { r: .85 }), M(trunkCol, { r: .9 }), rr); const g = new THREE.Group(); g.add(at(cyl(rad * .12, rad * .16, h * .45, M(trunkCol, { r: .9 }), 7), 0, h * .22, 0)); const lm = M(col, { r: .85 }); for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(rad * (.62 + rr() * .3), 1), lm); b.position.set((rr() - .5) * rad * .8, h * .55 + rr() * h * .3, (rr() - .5) * rad * .8); g.add(b); } return g; }
export function house(c, w, d, wallM, roofM, o = {}) { const { THREE, box, at } = c; const h = new THREE.Group(); h.add(at(box(w, 1.9, d, wallM), 0, .95, 0)); const rf = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * .78, 1.1, 4), roofM); rf.rotation.y = Math.PI / 4; rf.scale.set(w / Math.max(w, d), 1, d / Math.max(w, d)); rf.position.y = 2.45; h.add(rf); if (o.winM) for (const k of [-.45, .45]) h.add(at(box(.5, .5, .02, o.winM), k * w * .7, 1.1, d / 2 + .02)); return h; }
export function skySphere(c, tex, r = 56) { const { THREE } = c; const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 24), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, depthWrite: false, fog: false })); m.renderOrder = -2; return m; }
export const SV = (vb, w, inner, bg = '#fffdf6') => `<svg viewBox="${vb}" width="${w}" style="max-width:100%;display:block;margin:6px auto;background:${bg};border-radius:10px">${inner}</svg>`;
export function railing(c, len, h, m, n) { const { THREE, box, at } = c; const g = new THREE.Group(); g.add(at(box(len, .08, .1, m), 0, h, 0)); const k = n || Math.max(2, Math.round(len / .35)); for (let i = 0; i <= k; i++) g.add(at(box(.04, h, .04, m), -len / 2 + len * i / k, h / 2, 0)); return g; }
export function frameBox(c, w, h, tex, fcol = 0x6d4c41) { const { THREE, M, box, at } = c; const g = new THREE.Group(); g.add(at(box(w + .1, h + .1, .04, M(fcol, { r: .6 })), 0, 0, 0)); const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), M(0xffffff, { r: .85, map: tex })); p.position.z = .025; g.add(p); return g; }
export function fader(c) { const { THREE } = c; const m = new THREE.Mesh(new THREE.SphereGeometry(.3, 12, 8), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0, side: THREE.BackSide, depthTest: false, depthWrite: false, fog: false })); m.renderOrder = 999; m.visible = false; return m; }
export function fadeTo(r, op) { const f = r.fade; if (!f) return; f.material.opacity = op; f.visible = op > .01; if (r.camR) f.position.copy(r.camR.position); }
export function flatten(c, root, skip) {
  const { THREE } = c; root.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const byMat = new Map(), keep = []; const skipSet = new Set(skip || []);
  (function walk(o) { for (const ch of o.children) { if (skipSet.has(ch)) { keep.push(ch); continue; } if (ch.isMesh && !Array.isArray(ch.material) && !ch.material.vertexColors && !ch.isInstancedMesh && !ch.isSkinnedMesh && ch.geometry && ch.geometry.attributes.position) { const mt = ch.material, key = [mt.type, mt.color && mt.color.getHex(), mt.emissive && mt.emissive.getHex(), mt.emissiveIntensity, mt.roughness, mt.metalness, mt.map && mt.map.uuid, mt.alphaMap && mt.alphaMap.uuid, mt.alphaTest, mt.transparent, mt.opacity, mt.side, mt.depthWrite, mt.depthTest, mt.blending, mt.fog, mt.polygonOffset, ch.renderOrder].join('|'); if (!byMat.has(key)) byMat.set(key, []); byMat.get(key).push(ch); } else if (ch.isMesh || ch.isSprite || ch.isLight || ch.isPoints || ch.isLine) { keep.push(ch); continue; } walk(ch); } })(root);
  const out = new THREE.Group(); out.position.copy(root.position); out.quaternion.copy(root.quaternion); out.scale.copy(root.scale);
  const v = new THREE.Vector3(), M4 = new THREE.Matrix4(), N3 = new THREE.Matrix3();
  for (const [, list] of byMat) { const mat = list[0].material;
    const hasUV = list.every(m => m.geometry.attributes.uv), hasN = list.every(m => m.geometry.attributes.normal); const pos = [], nor = [], uv = [], idx = []; let base = 0;
    for (const m of list) { M4.multiplyMatrices(inv, m.matrixWorld); N3.getNormalMatrix(M4); const g = m.geometry, p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv;
      for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(M4); pos.push(v.x, v.y, v.z); if (hasN) { v.fromBufferAttribute(n, i).applyMatrix3(N3).normalize(); nor.push(v.x, v.y, v.z); } if (hasUV) uv.push(u.getX(i), u.getY(i)); }
      if (g.index) for (let i = 0; i < g.index.count; i++) idx.push(g.index.getX(i) + base); else for (let i = 0; i < p.count; i++) idx.push(i + base); base += p.count; }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); if (hasN) geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); else geo.computeVertexNormals(); if (hasUV) geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeBoundingSphere();
    const mm = new THREE.Mesh(geo, mat); mm.renderOrder = list[0].renderOrder; out.add(mm); }
  for (const o of keep) { o.updateMatrixWorld(true); M4.multiplyMatrices(inv, o.matrixWorld); M4.decompose(o.position, o.quaternion, o.scale); out.add(o); }
  return out;
}
export function hexa(c, P, m) { const { THREE } = c; const g = new THREE.BoxGeometry(1, 1, 1); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const k = (p.getX(i) > 0 ? 'p' : 'n') + (p.getY(i) > 0 ? 'p' : 'n') + (p.getZ(i) > 0 ? 'p' : 'n'); const q = P[k]; p.setXYZ(i, q[0], q[1], q[2]); }
  g.computeVertexNormals(); return new THREE.Mesh(g, m); }
export function screenTint(c, col = 0xff2a1a) { const { THREE } = c; const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false })); m.renderOrder = 997; m.visible = false; return m; }
export function tintUpdate(m, cam, op) { if (!m || !cam) return; m.visible = op > .005; if (!m.visible) return; m.material.opacity = op; const d = .12, h = 2 * d * Math.tan((cam.fov || 70) * Math.PI / 360) * 1.1, w = h * (cam.aspect || 1.6) * 1.1; m.position.copy(cam.position); m.quaternion.copy(cam.quaternion); m.translateZ(-d); m.scale.set(w, h, 1); }
export const hitBox = (c, w, h, d) => { const m = new c.THREE.Mesh(new c.THREE.BoxGeometry(w, h, d), new c.THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })); m.position.y = h / 2; return m; };
export const modalOn = () => { try { const m = document.getElementById('modal'); return !!(m && m.classList.contains('on')); } catch (e) { return false; } };
export function stripeTex(c, n, a = '#c62828', b = '#fff3e0') { return c.ctex(1024, 128, (g, w, h) => { const sw = w / (n * 2); for (let i = 0; i < n * 2; i++) { g.fillStyle = i % 2 ? b : a; g.fillRect(Math.floor(i * sw), 0, Math.ceil(sw) + 1, h); } g.strokeStyle = 'rgba(90,30,20,.22)'; g.lineWidth = 2; for (let i = 0; i <= n * 2; i++) { g.beginPath(); g.moveTo(i * sw, 0); g.lineTo(i * sw, h); g.stroke(); } const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,255,255,.06)'); gr.addColorStop(1, 'rgba(0,0,0,.14)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }); }
export function starSkyTex(c, seed = 2801) { SEED = seed; return c.ctex(2048, 1024, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#060a22'); gr.addColorStop(.38, '#101a44'); gr.addColorStop(.5, '#2b3566'); gr.addColorStop(.52, '#1a1f3a'); gr.addColorStop(1, '#0c0e18'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 1500; i++) { const y = Math.pow(rr(), 1.25) * h * .49, x = rr() * w, s = rr() < .06 ? 2.2 : rr() < .3 ? 1.4 : .9; g.fillStyle = `rgba(${rr() < .2 ? '255,236,190' : '235,240,255'},${.35 + rr() * .65})`; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); }
  for (let i = 0; i < 9; i++) { const x = rr() * w, y = rr() * h * .38; g.fillStyle = 'rgba(255,255,240,.95)'; g.beginPath(); g.arc(x, y, 2.6, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,230,.5)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x - 9, y); g.lineTo(x + 9, y); g.moveTo(x, y - 9); g.lineTo(x, y + 9); g.stroke(); } }); }
export function grassTex(c, rep, base = [58, 92, 50]) { return noiseTex(c, rep, base, 22, 2600, 3); }
export function paveTex(c, rep) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#9c8f82'; g.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const v = 140 + Math.floor(rr() * 30); g.fillStyle = `rgb(${v},${v - 8},${v - 16})`; g.fillRect(i * 64 + 2, j * 64 + 2, 60, 60); } for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(60,50,40,${rr() * .18})`; g.fillRect(rr() * w, rr() * h, 2, 2); } }, rep); }
export function starShape(c, r1, r2, n = 5) { const s = new c.THREE.Shape(); for (let i = 0; i <= n * 2; i++) { const a = Math.PI / 2 + i * Math.PI / n, r = i % 2 ? r2 : r1; const x = Math.cos(a) * r, y = Math.sin(a) * r; i ? s.lineTo(x, y) : s.moveTo(x, y); } return s; }
export function starMesh(c, r1, m, depth = .02) { const { THREE } = c; const geo = depth ? new THREE.ExtrudeGeometry(starShape(c, r1, r1 * .45), { depth, bevelEnabled: false }) : new THREE.ShapeGeometry(starShape(c, r1, r1 * .45)); return new THREE.Mesh(geo, m); }
export function sagAt(a, b, t, sag) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - sag * 4 * t * (1 - t), a[2] + (b[2] - a[2]) * t]; }
export function bulbString(c, a, b, n, sag, cols, wireM) { const { THREE, M, sph, at } = c; const g = new THREE.Group(); const mats = cols.map(col => M(col, { r: .4, e: col, ei: .05 })); const wm = wireM || M(0x222222, { r: .8 });
  let prev = a; for (let i = 1; i <= 12; i++) { const p = sagAt(a, b, i / 12, sag); g.add(rod(c, prev, p, .012, wm, 4)); prev = p; }
  for (let i = 0; i < n; i++) { const p = sagAt(a, b, (i + .5) / n, sag); g.add(at(sph(.075, mats[i % mats.length], 8), p[0], p[1] - .09, p[2])); }
  return { g, mats }; }
export function pennants(c, a, b, cols, sag) { const { THREE, M } = c; const g = new THREE.Group(); const wm = M(0xeeeeee, { r: .8 }); let prev = a; for (let i = 1; i <= 14; i++) { const p = sagAt(a, b, i / 14, sag); g.add(rod(c, prev, p, .012, wm, 4)); prev = p; }
  const n = cols.length; const ang = Math.atan2(b[2] - a[2], b[0] - a[0]);
  cols.forEach((col, i) => { if (col == null) return; const t0 = (i + .12) / n, t1 = (i + .88) / n; const p0 = sagAt(a, b, t0, sag), p1 = sagAt(a, b, t1, sag); const tm = sagAt(a, b, (i + .5) / n, sag);
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute([p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], tm[0], tm[1] - .75, tm[2]], 3)); geo.computeVertexNormals(); g.add(new THREE.Mesh(geo, M(col, { r: .7, side: THREE.DoubleSide }))); });
  return g; }
export function fence(c, len, h = 1.2, m) { const { THREE, box, at } = c; const g = new THREE.Group(); const fm = m || c.M(0x8d6e63, { r: .85 }); for (const y of [.35, h - .2]) g.add(at(box(len, .1, .06, fm), 0, y, 0)); const n = Math.round(len / .32); for (let i = 0; i <= n; i++) { const p = at(box(.12, h, .04, fm), -len / 2 + i * len / n, h / 2, .05); g.add(p); } return g; }
export function lampPost(c, h = 3.6) { const { THREE, M, cyl, sph, at } = c; const g = new THREE.Group(); g.add(at(cyl(.06, .09, h, M(0x263238, { r: .6, m: .3 }), 8), 0, h / 2, 0)); g.add(at(sph(.22, M(0xffffff, { e: 0xffe3a3, ei: 2.2 }), 12), 0, h + .15, 0)); return g; }
export function townRing(c, r, h, seed) { const { THREE } = c; SEED = seed; const tex = c.ctex(2048, 256, (g, w, hh) => { g.clearRect(0, 0, w, hh); let x = 0; while (x < w) { const bw = 20 + rr() * 50, bh = 30 + rr() * 130; g.fillStyle = `rgb(${18 + rr() * 14},${20 + rr() * 14},${38 + rr() * 20})`; g.fillRect(x, hh - bh, bw, bh); for (let yy = hh - bh + 8; yy < hh - 6; yy += 12) for (let xx = x + 4; xx < x + bw - 5; xx += 9) if (rr() < .42) { g.fillStyle = rr() < .8 ? 'rgba(255,214,140,.95)' : 'rgba(170,220,255,.9)'; g.fillRect(xx, yy, 4, 5); } x += bw + rr() * 6; } });
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 64, 1, true), new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.BackSide, depthWrite: false, fog: false })); m.renderOrder = -1; return m; }
export function moonSprite(c, s = 7) { const { THREE } = c; const t = c.ctex(256, 256, (g, w, h) => { const gr = g.createRadialGradient(128, 128, 30, 128, 128, 128); gr.addColorStop(0, 'rgba(255,250,220,.55)'); gr.addColorStop(1, 'rgba(255,250,220,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#fffbe6'; g.beginPath(); g.arc(128, 128, 44, 0, 7); g.fill(); g.fillStyle = 'rgba(200,195,170,.5)'; for (const [x, y, r] of [[112, 116, 9], [140, 140, 7], [134, 108, 5], [118, 146, 5]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } });
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, fog: false })); sp.scale.setScalar(s); sp.renderOrder = -1; return sp; }
export function confetti(c, n = 160) { const { THREE } = c; const cols = [0xff5252, 0xffeb3b, 0x40c4ff, 0x69f0ae, 0xe040fb, 0xffffff]; const g = new THREE.Group(); const geo = new THREE.PlaneGeometry(.12, .08); const ms = cols.map(col => new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide })); const P = []; SEED = 4401; for (let i = 0; i < n; i++) { const m = new THREE.Mesh(geo, ms[i % ms.length]); g.add(m); P.push({ m, v: new THREE.Vector3((rr() - .5) * 6, 4 + rr() * 6, (rr() - .5) * 6), s: rr() * 6 }); } g.visible = false; return { g, P }; }
export function confBurst(cf, p, up, spread) { SEED = 4400 + Math.floor(p.z * 7 + p.y * 3) % 900; cf.g.visible = true; cf.P.forEach(o => { o.m.position.set(p.x + (rr() - .5) * .6, p.y + (rr() - .5) * .6, p.z + (rr() - .5) * .6); o.v.set((rr() - .5) * spread, up * (.5 + rr()), (rr() - .5) * spread); o.s = rr() * 6; }); }
export function confStep(cf, dt) { if (!cf.g.visible) return; cf.P.forEach(o => { o.v.y -= 3.2 * dt; o.v.multiplyScalar(1 - Math.min(.5, 1.1 * dt)); if (o.v.y < -1.2) o.v.y = -1.2; o.m.position.addScaledVector(o.v, dt); o.s += dt * 5; o.m.rotation.set(o.s, o.s * .7, o.s * 1.3); }); }
export function fireworks(c) { const { THREE } = c; const tex = glowTex(c, '255,255,255'); const g = new THREE.Group(); const B = [];
  const spec = [[-7, 22, -3, 0xff5252], [6, 24, -1, 0x40c4ff], [0, 26.5, -5, 0xffeb3b], [-3, 24.5, 2, 0x69f0ae], [8, 21.5, -6, 0xe040fb], [-9, 25, -7, 0xffffff]];
  SEED = 5501; spec.forEach(([x, y, z, col], i) => { const n = 80; const pos = new Float32Array(n * 3); const vel = []; for (let k = 0; k < n; k++) { const u = rr() * 2 - 1, th = rr() * Math.PI * 2, s = Math.sqrt(1 - u * u); vel.push(new THREE.Vector3(s * Math.cos(th), u, s * Math.sin(th)).multiplyScalar(3.6 + rr() * 1.4)); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const m = new THREE.PointsMaterial({ color: col, size: 1.0, map: tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }); const p = new THREE.Points(geo, m); p.position.set(x, y, z); p.visible = false; p.frustumCulled = false; g.add(p); B.push({ p, vel, t0: i * .5 }); });
  return { g, B }; }
export function fwStep(F, e, live, a) { F.B.forEach((b, i) => { const t = e - b.t0; if (t < 0 || t > 2.8) { b.p.visible = false; return; } if (!b.p.visible && live) a.beep(70 + i * 7, .35, 'sawtooth', .05); b.p.visible = true; const at2 = b.p.geometry.attributes.position; const k = 1 - Math.exp(-2.4 * t); for (let j = 0; j < b.vel.length; j++) { const v = b.vel[j]; at2.setXYZ(j, v.x * k, v.y * k - .8 * t * t, v.z * k); } at2.needsUpdate = true; b.p.material.opacity = 1 - sm(t, 1.5, 2.8); }); }
export function heroesOf(r) { const sc = r.P && r.P.parent; if (!sc || !sc.isScene) return []; if (!r._hs) r._hs = sc.children.filter(o => o.isGroup && (o.userData.legs || (o.children[0] && o.children[0].material && o.children[0].material.alphaTest > 0))); return r._hs; }
export function camApply(r, a, cam, lift = 0) {
  const S = a.S, hasS = S && typeof S.x === 'number', C = r.camR; const third = heroesOf(r).some(h => h.visible);
  if (cam) { r.cam = { x: cam.x, z: cam.z, yaw: cam.yaw, pitch: cam.pitch, y: 1.45 + lift }; if (hasS) { S.x = cam.x; S.z = cam.z; S.yaw = cam.yaw; S.pitch = cam.pitch; } if (C && !third) { C.position.x = cam.x; C.position.z = cam.z; C.rotation.set(cam.pitch, cam.yaw, 0); } }
  else r.cam = undefined;
  if (lift) { if (C) C.position.y += lift; for (const h of heroesOf(r)) if (h.visible) h.position.y += lift; }
}
/* 블렌더로 만든 불꽃(flame.glb)을 놓아요. 모델이 없으면 빛 스프라이트로 대신해요. 정면(+z)이 늘 카메라를 보도록 flameStep에서 돌려요. */
export function flameAt(c, P, x, y, z, s = 1) { const m = c.MD ? c.MD('flame') : null; const g = m || sprite(c, glowTex(c, '255,150,40'), s * 1.2, .95); if (m) { g.traverse(o => { if (o.isMesh) { o.castShadow = false; if (o.material) o.material.toneMapped = false; } }); } g.position.set(x, y, z); P.add(g); return { g, s, x, y, z, o: rr() * 9, mesh: !!m }; }
export function flameStep(F, tt, cam, k = 1) { const f = 1 + Math.sin(tt * 11 + F.o) * .08 + Math.sin(tt * 17 + F.o * 2) * .05; if (F.mesh) { F.g.scale.set(F.s * (2 - f) * k, F.s * f * k, F.s * k); if (cam) { const p = cam.getWorldPosition ? cam.getWorldPosition(new cam.position.constructor()) : cam.position; const w = F.g.parent ? F.g.parent.worldToLocal(p.clone()) : p; F.g.rotation.y = Math.atan2(w.x - F.g.position.x, w.z - F.g.position.z); } } else { F.g.scale.setScalar(F.s * 1.2 * f * k); } F.g.visible = k > .02; }
