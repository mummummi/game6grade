/* 6학년 「동짓날 막차와 달무리역의 하얀 아이」 — 방 3개 (막차 2호차 → 달무리역 승강장(허브) ↔ 계단 위 옛 대합실, 객차도 다시 오갈 수 있어요 → 손잡이 궤도차로 탈출)
   12월 21일 동짓날 밤, 무인 경전철 막차에서 잠든 나. 단짝 하루와는 졸업 공연 노래 때문에 싸워 다른 칸에 탔어요. 가방에는 할머니 팥죽 보온병.
   눈을 뜨니 열차가 1991년에 문 닫은 ‘달무리역’에 멈춰 있어요. 소문: 하얀 아이 유령, 보랏빛 도깨비불.
   막차 2호차(경전철 객차 2칸, 불 꺼짐·비상등): 안내 화면(시속 36 km, 23:57→0:00) + 노선도(장미—달무리 1.8 km—은하수) → 비상 인터폰(number 1800 m) → 비상 문 열림 손잡이
     비상 용품함 → 손전등 · 내 자리 → 팥죽 보온병 · 1호차 창의 분필 반달
   달무리역 승강장(60 m 섬식, 1991년 그대로. 서쪽 선로에 막차, 동쪽 선로 남쪽 끝에 철망 궤도차 창고):
     ‘우리 경제가 걸어온 길’ 포스터 → 개통 기념 진열장(order: 가발·옷 → 제철소·배 → 자동차·TV → 반도체) → 금빛 선로 못
     손전등으로 선로 바닥 → 깨진 분홍 손전등(반달 스티커, 쨍그랑의 정체) · 손전등으로 창고 문 빗장 상자 → ‘전자석 빗장, 빗장 끝 N극’
     손 전자석을 빗장에 대기(dial 200번 · 직렬 2개 · 빗장 쪽 끝 S극) → 창고 문이 열려요
     기둥의 분필 화살표(반달) · 캐비닛 뒤 깜깜한 구석의 하얀 아이 “오지 마! 검은 유령!” → 팥죽을 건네면 하루
   옛 대합실(28×20 m, 천장 3.4 m. 1991년 개찰구·셔터, 서쪽 역무실, 동쪽 유리벽 너머 지하 스마트팜):
     역무실: 작업 일정표(00:00~04:00 단전) · 궤도차 안내서(만약/아니면, 1:20000 7 cm) · 열쇠함(창고 문 단추·쪽지, 분홍 털실) · 전기 수리함 → 에나멜선 · 역무 일지(역장 윤달수)
     빛 시간표(동지 해 뜸 07:43 · 해 짐 17:17) → 유리문(number 1426 = 밤의 길이 14시간 26분)
     농장 조종판(pick 빛·물·이산화 탄소) → 흰빛 작업 모드 → 공구함 건전지 끼우개 · CCTV 녹화 · 알림판의 분홍 분필 글씨(보랏빛 속에서는 안 보임)
     선로 못 + 에나멜선 = 코일 감은 못, 코일 + 건전지 = 손 전자석
   탈출: 하루와 함께 궤도차 안전 점검(quiz) → “하나, 둘!” 번갈아 눌러 달무리 터널(오르막) → 강 위 철교, 하늘의 달무리와 첫눈 → 은하수역 고가 승강장
   반전 ① 하얀 아이 유령 = 1호차에서 먼저 깬 단짝 하루 ② 검은 그림자 유령 = 막 깨어 일어선 나(CCTV) ③ 보랏빛 도깨비불 = 지하 스마트팜 LED ④ 마지막 역장 윤달수 = 하루의 할아버지
   교과: 수학(속력과 거리, 비례식과 축척, 시간 계산) · 과학(전자석의 세기와 극, 광합성, 계절에 따른 낮의 길이, 빛의 굴절·달무리) · 사회(우리 경제의 성장) · 실과(조건문) */
const put = (p, o) => (p.add(o), o);
const TXT = (g, s, x, y, size, col = '#333', al = 'center') => { g.font = `${size}px Jua, sans-serif`; if (g.measureText && g.canvas) { const mw = g.canvas.width * .94; let z = size; while (z > 8 && g.measureText(s).width > mw) { z -= 2; g.font = `${z}px Jua, sans-serif`; } } g.fillStyle = col; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const label = (c, w, h, text, bg, fg, size) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(512, Math.round(512 * h / w), (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); TXT(g, text, W / 2, H / 2, size * 2, fg); }) }));
const screen = (c, w, h, pw, ph, draw, extra = {}) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(pw, ph, draw), ...extra }));
const plane = (c, w, h, m, x, y, z, ry = 0) => { const p = new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.y = ry; return p; };
const sm = (e, t0, t1) => { const u = Math.min(1, Math.max(0, (e - t0) / (t1 - t0))); return u * u * (3 - 2 * u); };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function rod(c, a, b, r, m, seg = 7, r2) { const { THREE } = c; const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b); const d = B.clone().sub(A); const L = d.length(); const me = new THREE.Mesh(new THREE.CylinderGeometry(r2 ?? r, r, L, seg), m); me.position.copy(A).add(B).multiplyScalar(.5); me.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return me; }
const glowTex = (c, rgb = '255,240,180') => c.ctex(64, 64, g => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, `rgba(${rgb},1)`); r.addColorStop(.35, `rgba(${rgb},.55)`); r.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
let SEED = 7; const rr = () => { SEED = (SEED * 16807) % 2147483647; return (SEED - 1) / 2147483646; };
const sprite = (c, tex, s, op = 1, add = true) => { const { THREE } = c; const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: op, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending })); sp.scale.set(s, s, 1); return sp; };
const shade = (rgb, v) => rgb.map(x => Math.max(0, Math.min(255, x + v | 0)));
function noiseTex(c, rep, base, amp = 24, n = 2200, sz = 3) {
  return c.ctex(256, 256, (g, w, h) => { g.fillStyle = `rgb(${base})`; g.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${shade(base, (rr() - .5) * amp * 2)},.6)`; g.fillRect(rr() * w, rr() * h, 1 + rr() * sz, 1 + rr() * sz); } }, rep);
}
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
  if (c.dress) c.dress(inner); return { g, arms, head, mouth, inner, eyeOpen, party };
}
function grassTuft(c, col = 0x7c8f3a) { const { THREE, M } = c; const g = new THREE.Group(); const m = M(col, { r: .9, side: THREE.DoubleSide }); for (let i = 0; i < 5; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(.06, .35 + rr() * .2), m); p.position.set((rr() - .5) * .2, .17, (rr() - .5) * .2); p.rotation.set((rr() - .5) * .4, rr() * 3, (rr() - .5) * .5); g.add(p); } return g; }
const nz3 = (x, y, z) => Math.sin(x * 1.7 + y * .3) * Math.cos(z * 1.3 - x * .4) * .5 + Math.sin(y * 2.3 + z * .9) * .3 + Math.sin(x * 3.1 - z * 2.7 + y) * .2;
function boulder(c, s, m, seed = 1) { if (c.nat) return c.nat.rock(s, m, seed); const { THREE } = c; const geo = new THREE.IcosahedronGeometry(s, 1); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const k = 1 + .22 * nz3(x * 3 + seed, y * 3, z * 3 - seed); p.setXYZ(i, x * k, y * k * .75, z * k); } geo.computeVertexNormals(); return new THREE.Mesh(geo, m); }
function roundTree(c, h, rad, col, trunkCol = 0x5d4037) { const { THREE, M, cyl, at } = c; if (c.nat) return c.nat.tree(h, rad, M(col, { r: .85 }), M(trunkCol, { r: .9 }), rr); const g = new THREE.Group(); g.add(at(cyl(rad * .12, rad * .16, h * .45, M(trunkCol, { r: .9 }), 7), 0, h * .22, 0)); const lm = M(col, { r: .85 }); for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(rad * (.62 + rr() * .3), 1), lm); b.position.set((rr() - .5) * rad * .8, h * .55 + rr() * h * .3, (rr() - .5) * rad * .8); g.add(b); } return g; }
function house(c, w, d, wallM, roofM, o = {}) { const { THREE, box, at } = c; const h = new THREE.Group(); h.add(at(box(w, 1.9, d, wallM), 0, .95, 0)); const rf = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * .78, 1.1, 4), roofM); rf.rotation.y = Math.PI / 4; rf.scale.set(w / Math.max(w, d), 1, d / Math.max(w, d)); rf.position.y = 2.45; h.add(rf); if (o.winM) for (const k of [-.45, .45]) h.add(at(box(.5, .5, .02, o.winM), k * w * .7, 1.1, d / 2 + .02)); return h; }
const HITM = { m: null }; function hit(c, g, w, h, d, x = 0, y = 0, z = 0) { if (!HITM.m) HITM.m = new c.THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }); const m = new c.THREE.Mesh(new c.THREE.BoxGeometry(w, h, d), HITM.m); m.position.set(x, y, z); g.add(m); return m; }
function skySphere(c, tex, r = 56) { const { THREE } = c; const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 24), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, depthWrite: false, fog: false })); m.renderOrder = -2; return m; }
const SV = (vb, w, inner, bg = '#fffdf6') => `<svg viewBox="${vb}" width="${w}" style="max-width:100%;display:block;margin:6px auto;background:${bg};border-radius:10px">${inner}</svg>`;
function snowPine(c, h) { const { THREE, M, cyl, at } = c; if (c.nat) return c.nat.pine(h, M(0x2f5a3a, { r: .85 }), M(0xf6fafc, { r: .7 }), M(0x5d4037, { r: .9 })); const g = new THREE.Group(); g.add(at(cyl(h * .03, h * .05, h * .3, M(0x5d4037, { r: .9 }), 6), 0, h * .15, 0)); const gm = M(0x2f5a3a, { r: .85 }), sm2 = M(0xf6fafc, { r: .7 });
  for (let i = 0; i < 4; i++) { const r = h * (.3 - i * .06), y = h * (.25 + i * .18); const cn = new THREE.Mesh(new THREE.ConeGeometry(r, h * .3, 9), gm); cn.position.y = y + h * .15; g.add(cn); const sn = new THREE.Mesh(new THREE.ConeGeometry(r * .82, h * .12, 9), sm2); sn.position.y = y + h * .24; g.add(sn); } return g; }
function railing(c, len, h, m, n) { const { THREE, box, at } = c; const g = new THREE.Group(); g.add(at(box(len, .08, .1, m), 0, h, 0)); const k = n || Math.max(2, Math.round(len / .35)); for (let i = 0; i <= k; i++) g.add(at(box(.04, h, .04, m), -len / 2 + len * i / k, h / 2, 0)); return g; }
function frameBox(c, w, h, tex, fcol = 0x6d4c41) { const { THREE, M, box, at } = c; const g = new THREE.Group(); g.add(at(box(w + .1, h + .1, .04, M(fcol, { r: .6 })), 0, 0, 0)); const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), M(0xffffff, { r: .85, map: tex })); p.position.z = .025; g.add(p); return g; }
function heroesOf(r) { const sc = r.P && r.P.parent; if (!sc || !sc.isScene) return []; if (!r._hs) r._hs = sc.children.filter(o => o.isGroup && (o.userData.legs || (o.children[0] && o.children[0].material && o.children[0].material.alphaTest > 0))); return r._hs; }
function fader(c) { const { THREE } = c; const m = new THREE.Mesh(new THREE.SphereGeometry(.3, 12, 8), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0, side: THREE.BackSide, depthTest: false, depthWrite: false, fog: false })); m.renderOrder = 999; m.visible = false; return m; }
function fadeTo(r, op) { const f = r.fade; if (!f) return; f.material.opacity = op; f.visible = op > .01; if (r.camR) f.position.copy(r.camR.position); }
function flatten(c, root, skip) {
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
function pointsAt(c, pts, col, size) { const { THREE } = c; const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pts.flat(), 3)); const p = new THREE.Points(geo, new THREE.PointsMaterial({ color: col, size, sizeAttenuation: false, map: glowTex(c, '255,255,255'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); p.frustumCulled = false; return p; }
/* ===================== A34 공통: 좌표 · 그림(텍스처) · 모형 ===================== */
/* 승강장(방 2) 좌표가 기준이에요. 북쪽 −z(장미역 쪽), 남쪽 +z(은하수역 쪽), 동쪽 +x, 서쪽 −x. 승강장 바닥 높이 = 0.
   섬식 승강장(너비 10 m, 길이 60 m) 양옆에 선로. 서쪽 선로에 막차(2량)가 서 있고, 동쪽 선로 남쪽 끝에 손잡이 궤도차 창고.
   객차(방 1) 좌표 = 승강장 좌표 + (6.8, 0, 0): 객차 가운데 통로가 x = 0. 2호차(내 칸)는 z −19.8~−0.3, 1호차(하루 칸)는 z 0.3~19.8. */
const TX = 6.8, PE = 5.0, RB = -1.1, CEIL = 4.2, PHD = 30;      // 선로 중심 |x| · 승강장 끝 |x| · 선로 바닥 높이 · 천장 · 승강장 반 길이
const CARS = [{ z0: -19.8, z1: -.3, n: 2 }, { z0: .3, z1: 19.8, n: 1 }];
const CAR_HW = 1.6, CAR_IN = 1.45, CAR_H = 2.25;                  // 객차 바깥 반너비 · 안 반너비 · 안 천장
const DOOR_DZ = [-6.2, 0, 6.2], MY_DOOR = -10.05;                 // 문 자리(객차 가운데 기준) · 내가 나가는 문
const R1X = 6.8;
const STAIR = { x0: -2.2, x1: 2.2, z0: -25, z1: -16 };            // 대합실 계단(아래 끝 z −16, 북쪽으로 올라가요)
const SHED = { x0: 5.15, x1: 9.4, z0: 22.4, z1: 30, gate: 24.6 }; // 궤도차 창고(동쪽 선로 남쪽 끝 철망 우리)
const KEY_P = { x: 6.2, z: 20.7 };                                 // 선로에 떨어진 열쇠
const HARU_HIDE = { x: 3.6, z: 28.6 };

/* ---------- 그림 ---------- */
function tileTex(c, rep, o = {}) { return c.ctex(256, 256, (g, w, h) => {
  const n = o.n || 8, s = w / n; SEED = o.seed || 3411;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const v = (rr() - .5) * 14; const b = o.base || [232, 224, 200]; g.fillStyle = `rgb(${b.map(x => clamp(x + v | 0, 0, 255)).join(',')})`; g.fillRect(i * s, j * s, s, s); }
  g.strokeStyle = o.grout || 'rgba(120,110,95,.55)'; g.lineWidth = 2; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, h); g.stroke(); g.beginPath(); g.moveTo(0, i * s); g.lineTo(w, i * s); g.stroke(); }
  for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(90,80,60,${.04 + rr() * .08})`; g.fillRect(rr() * w, rr() * h, 1 + rr() * 6, 1 + rr() * 2); }
}, rep); }
function platFloorTex(c, rep) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#b9b2a4'; g.fillRect(0, 0, w, h); SEED = 3412; for (let i = 0; i < 2600; i++) { const v = rr(); g.fillStyle = v < .3 ? 'rgba(80,72,64,.5)' : v < .6 ? 'rgba(230,224,210,.55)' : 'rgba(150,120,90,.4)'; g.fillRect(rr() * w, rr() * h, 1 + rr() * 3, 1 + rr() * 2); } g.strokeStyle = 'rgba(90,82,70,.5)'; g.lineWidth = 2; g.strokeRect(0, 0, w, h); for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(60,50,40,${.05 + rr() * .08})`; g.beginPath(); g.ellipse(rr() * w, rr() * h, 10 + rr() * 30, 6 + rr() * 16, rr() * 3, 0, 7); g.fill(); } }, rep); }
function tactileTex(c, rep) { return c.ctex(64, 64, (g, w, h) => { g.fillStyle = '#d6a91c'; g.fillRect(0, 0, w, h); g.fillStyle = '#b48a10'; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.beginPath(); g.arc(8 + i * 16, 8 + j * 16, 4, 0, 7); g.fill(); } g.fillStyle = 'rgba(70,60,40,.25)'; for (let i = 0; i < 60; i++) g.fillRect(Math.random() * w, Math.random() * h, 2, 2); }, rep); }
function trackBedTex(c, rep) { return noiseTex(c, rep, [78, 74, 70], 26, 2600, 4); }
function carFloorTex(c, rep) { return c.ctex(128, 128, (g, w, h) => { g.fillStyle = '#8a9096'; g.fillRect(0, 0, w, h); SEED = 3413; for (let i = 0; i < 900; i++) { g.fillStyle = rr() < .5 ? 'rgba(60,64,70,.35)' : 'rgba(200,205,210,.35)'; g.fillRect(rr() * w, rr() * h, 1.5, 1.5); } }, rep); }
function seatTex(c, rep) { return c.ctex(64, 64, (g, w, h) => { g.fillStyle = '#2f5fa8'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(120,170,230,.35)'; g.lineWidth = 2; for (let i = -64; i < 64; i += 8) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 64, h); g.stroke(); } g.fillStyle = 'rgba(255,214,90,.5)'; for (let i = 0; i < 8; i++) g.fillRect((i * 13) % w, (i * 29) % h, 3, 3); }, rep); }
function concFloorTex(c, rep) { return c.ctex(256, 256, (g, w, h) => { const s = w / 4; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? '#c9b48e' : '#8f6d4a'; g.fillRect(i * s, j * s, s, s); } SEED = 3414; for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(${rr() < .5 ? '40,30,20' : '255,245,225'},${.05 + rr() * .1})`; g.fillRect(rr() * w, rr() * h, 1 + rr() * 2, 1); } g.strokeStyle = 'rgba(60,45,30,.5)'; g.lineWidth = 1.5; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, h); g.stroke(); g.beginPath(); g.moveTo(0, i * s); g.lineTo(w, i * s); g.stroke(); } }, rep); }
function ceilPanelTex(c, rep, col = '#5d5a55') { return c.ctex(128, 128, (g, w, h) => { g.fillStyle = col; g.fillRect(0, 0, w, h); SEED = 3415; for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(0,0,0,${.05 + rr() * .1})`; g.fillRect(rr() * w, rr() * h, 2, 2); } g.strokeStyle = 'rgba(20,20,20,.6)'; g.lineWidth = 3; g.strokeRect(0, 0, w, h); }, rep); }

/* 역 이름판 */
function nameBoard(c, w, h, main, sub, o = {}) { return screen(c, w, h, 1024, Math.round(1024 * h / w), (q, W, H) => {
  q.fillStyle = o.bg || '#f4efe2'; q.fillRect(0, 0, W, H); q.fillStyle = o.band || '#e08a1e'; q.fillRect(0, H * .78, W, H * .22); q.fillStyle = '#2a2520'; q.font = `bold ${H * .42}px sans-serif`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(main, W / 2, H * .36);
  q.font = `${H * .15}px sans-serif`; q.fillText(sub || '', W / 2, H * .64); if (o.left) { q.textAlign = 'left'; q.fillStyle = '#fff'; q.font = `bold ${H * .13}px sans-serif`; q.fillText('◀ ' + o.left, 20, H * .89); } if (o.right) { q.textAlign = 'right'; q.fillStyle = '#fff'; q.font = `bold ${H * .13}px sans-serif`; q.fillText(o.right + ' ▶', W - 20, H * .89); }
  q.strokeStyle = '#3a332a'; q.lineWidth = 8; q.strokeRect(4, 4, W - 8, H - 8); }); }

/* 1991년 광고·포스터(바랜 색) */
function oldPoster(c, w, h, kind) { const img = new Image(); const pw = w > h ? 720 : 480, ph = Math.round(pw * h / w); const draw = (q, W, H) => {
  const P = {
    tv: ['#1f3a5f', '컬러 텔레비전', '온 가족이 총천연색으로!', '별빛전자 1991', '#ffd54f'],
    rice: ['#6d8b3a', '우리 쌀 우리 힘', '아침밥 꼭 먹어요', '1991 농촌 사랑', '#fff8e1'],
    space: ['#0d1b3d', '어린이 우주 과학전', '1991. 12. 24 ~ 1. 31', '별빛 과학관', '#90caf9'],
    safety: ['#b71c1c', '안전선 밖으로!', '열차가 들어올 때는 노란 선 뒤에', '별빛시 지하철공사', '#fff'],
    farm: ['#2e7d32', '땅속에서 자란 딸기', '달무리 팜 · 지하 스마트팜', '흙 대신 물, 해 대신 LED', '#ffcdd2'],
    school: ['#4a148c', '중학교 입학을 축하해요', '새 교복 맞춤 · 별빛 교복', '2027년 3월', '#e1bee7'],
  }[kind];
  /* 제미나이로 그린 광고 그림(img/ad_*.webp) + 글자. 그림이 아직 없으면 글자만 있는 예전 모습 */
  if (img.complete && img.naturalWidth) { q.fillStyle = P[0]; q.fillRect(0, 0, W, H);
    if (W > H) { const s = H * 1.45; q.drawImage(img, 0, img.naturalHeight * .15, img.naturalWidth, img.naturalHeight * .69, 0, 0, s, H); const gr = q.createLinearGradient(s * .82, 0, s, 0); gr.addColorStop(0, P[0] + '00'); gr.addColorStop(1, P[0]); q.fillStyle = gr; q.fillRect(s * .8, 0, s * .21, H); const cx = s + (W - s) / 2, tw = W - s - 14; const T = (x, y, z, cl) => TXT(q, x, cx, y, Math.min(z, tw / x.length * 1.25), cl); T(P[1], H * .3, 46, P[4]); T(P[2], H * .57, 28, '#fff'); T(P[3], H * .82, 20, 'rgba(255,255,255,.85)'); }
    else { q.drawImage(img, 0, 0, W, W); q.fillStyle = P[0]; q.fillRect(0, W * .93, W, H); q.fillStyle = P[4]; q.fillRect(0, W * .93, W, 5); const b = W * .93, d = H - b; TXT(q, P[1], W / 2, b + d * .33, Math.min(54, W / P[1].length * 1.25), P[4]); TXT(q, P[2], W / 2, b + d * .62, Math.min(26, W / P[2].length * 1.4), '#fff'); TXT(q, P[3], W / 2, b + d * .85, 19, 'rgba(255,255,255,.85)'); }
    q.fillStyle = 'rgba(120,100,60,.12)'; q.fillRect(0, 0, W, H); return; }
  q.fillStyle = P[0]; q.fillRect(0, 0, W, H); q.fillStyle = 'rgba(255,255,255,.08)'; for (let i = 0; i < 40; i++) q.fillRect(Math.random() * W, Math.random() * H, 2, 2);
  TXT(q, P[1], W / 2, H * .3, Math.min(34, W / P[1].length * 1.3), P[4]); TXT(q, P[2], W / 2, H * .52, Math.min(18, W / P[2].length * 1.6), '#fff'); TXT(q, P[3], W / 2, H * .82, 14, 'rgba(255,255,255,.8)');
  if (kind === 'farm') { q.fillStyle = '#e53935'; for (let i = 0; i < 5; i++) { q.beginPath(); q.arc(W * (.25 + i * .12), H * .68, 8, 0, 7); q.fill(); } q.fillStyle = '#d070ff'; q.fillRect(W * .2, H * .6, W * .6, 3); }
  if (kind === 'space') { q.fillStyle = '#fff'; q.beginPath(); q.moveTo(W * .5, H * .62); q.lineTo(W * .56, H * .74); q.lineTo(W * .44, H * .74); q.fill(); }
  q.fillStyle = 'rgba(120,100,60,.18)'; q.fillRect(0, 0, W, H); }; const o = screen(c, w, h, pw, ph, draw); img.onload = () => { const tx = o.material.map, cv = tx.image; draw(cv.getContext('2d'), cv.width, cv.height); tx.needsUpdate = true; }; img.src = `img/ad_${kind}.webp`; return o; }

/* ---------- 선로(레일 두 줄 + 침목) ---------- */
function rails(c, len, o = {}) {
  const { THREE, M, box, at } = c; const g = new THREE.Group(); const rm = M(0x8a8f96, { m: .8, r: .35 }), sm2 = M(o.sleeper || 0x6b6259, { r: .9 });
  for (const x of [-.75, .75]) { g.add(at(box(.07, .16, len, rm), x, .08, 0)); g.add(at(box(.15, .03, len, M(0x4a4440, { r: .7, m: .3 })), x, .015, 0)); }
  const st = o.step || .7; for (let z = -len / 2 + .3; z < len / 2; z += st) g.add(at(box(2.3, .1, .24, sm2), 0, -.03, z));
  return g;
}

/* ---------- 경전철 객차 바깥(승강장에서 보이는 모습) ---------- */
function carOuter(c, z0, z1, o = {}) {
  const { THREE, M, box, at } = c; const g = new THREE.Group(); const L = z1 - z0, zc = (z0 + z1) / 2; const R = { doors: [] };
  const body = M(0xeef1f4, { r: .45, m: .15 }), band = M(0x29a3d8, { r: .4 }), dk = M(0x2a2f35, { r: .6 }), win = M(0x0f1620, { r: .1, m: .2, e: o.lit ? 0x1a2633 : 0x05080c, ei: 1 });
  g.add(at(box(2 * CAR_HW, .35, L, M(0x3a3f45, { r: .7 })), 0, -.3, zc));                // 바닥 틀
  for (const s of [-1, 1]) {
    const x = s * (CAR_HW - .02);
    /* 벽을 문 사이 조각으로 */ const dz = DOOR_DZ.map(d => zc + d); let zz = z0; const segs = []; for (const d of dz) { segs.push([zz, d - .7]); zz = d + .7; } segs.push([zz, z1]);
    for (const [a, b] of segs) { const w = b - a, m = (a + b) / 2; g.add(at(box(.06, .85, w, body), x, .28, m)); g.add(at(box(.06, .9, w, win), x + s * .005, 1.15, m)); g.add(at(box(.07, .5, w, body), x, 1.85, m)); g.add(at(box(.065, .14, w, band), x + s * .004, .62, m)); }
    for (const d of dz) { const pr = []; for (const k of [-1, 1]) { const p = new THREE.Group(); p.position.set(x, 0, d + k * .325); g.add(p); p.add(at(box(.05, 2.05, .64, M(0xdfe3e7, { r: .4, m: .2 })), 0, 1.02, 0)); p.add(at(box(.055, .8, .4, win), s * .003, 1.35, 0)); pr.push({ p, k, z: d + k * .325 }); }
      R.doors.push({ side: s, z: d, panels: pr }); }
  }
  g.add(at(box(2 * CAR_HW, .3, L, body), 0, 2.27, zc)); g.add(at(box(2 * CAR_HW - .4, .25, L - 1, M(0xb0b8c0, { r: .5, m: .3 })), 0, 2.5, zc));
  /* 끝 면(앞·뒤 유리) */ for (const [zE, s] of [[z0, -1], [z1, 1]]) { if (o.noEnd && o.noEnd.includes(s)) continue; g.add(at(box(2 * CAR_HW, 2.4, .08, body), 0, 1.0, zE)); if (o.front === s) { g.add(at(box(2.6, 1.0, .09, win), 0, 1.35, zE + s * .01)); g.add(at(box(2.8, .18, .1, band), 0, .55, zE + s * .01)); for (const k of [-1, 1]) g.add(at(box(.3, .12, .1, M(0xffffff, { e: s > 0 ? 0xfff6d0 : 0xff2a1a, ei: o.lit ? 1.4 : .25 })), k * 1.15, .3, zE + s * .02)); } }
  /* 바퀴 뭉치 */ for (const bz of [z0 + 3, z1 - 3]) { g.add(at(box(2.4, .45, 2.4, dk), 0, -.65, bz)); for (const dz of [-.8, .8]) for (const k of [-1, 1]) { const w = c.cyl(.38, .38, .12, dk, 16); w.rotation.z = Math.PI / 2; w.position.set(k * .75, -.72, bz + dz); g.add(w); } }
  /* 옆 글씨 */ const lg = label(c, 1.8, .26, '별빛 경전철 2호선', '#eef1f4', '#1f6fb2', 15); lg.position.set(CAR_HW + .04, 2.0, zc - 3.1); lg.rotation.y = Math.PI / 2; g.add(lg);
  return { g, R };
}

/* ---------- 승강장 껍데기(방 2 전체, 방 1 창밖에는 lite) ---------- */
function platformShell(c, o = {}) {
  const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const R = {}; const lite = !!o.lite;
  const pf = M(0xffffff, { r: .85, map: platFloorTex(c, [5, 30]) });
  const slab = new THREE.Mesh(new THREE.PlaneGeometry(2 * PE, 2 * PHD), pf); slab.rotation.x = -Math.PI / 2; g.add(slab);
  for (const s of [-1, 1]) {
    g.add(at(box(.5, .06, 2 * PHD, M(0xd9d4c8, { r: .6 })), s * (PE - .25), .03, 0));                                     // 승강장 끝 돌
    const tp = new THREE.Mesh(new THREE.PlaneGeometry(.35, 2 * PHD), M(0xffffff, { r: .7, map: tactileTex(c, [1, 120]) })); tp.rotation.x = -Math.PI / 2; tp.position.set(s * (PE - .8), .062, 0); g.add(tp);
    g.add(at(box(.08, 1.1, 2 * PHD, M(0x6d655a, { r: .9 })), s * PE, -.55, 0));                                        // 승강장 옆벽(선로 쪽)
    const bed = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 2 * PHD + 20), M(0xffffff, { r: .95, map: trackBedTex(c, [3, 40]) })); bed.rotation.x = -Math.PI / 2; bed.position.set(s * (TX + .3), RB, 0); g.add(bed);
    const rl = rails(c, 2 * PHD + 20, { step: lite ? 1.4 : .7 }); rl.position.set(s * TX, RB, 0); g.add(rl);
    /* 선로 건너 벽(타일) */ const wt = M(0xffffff, { r: .7, map: tileTex(c, [30, 3], { base: [226, 214, 186] }) });
    g.add(plane(c, 2 * PHD, CEIL - RB, wt, s * 9.6, (CEIL + RB) / 2, 0, -s * Math.PI / 2));
    g.add(at(box(.04, .5, 2 * PHD, M(0xd9801c, { r: .6 })), s * 9.57, 2.6, 0));                                       // 주황 띠
    for (const z of [-18, 0, 18]) { const nb = nameBoard(c, 4.2, 1.1, '달무리', 'Dalmuri · 1984', { left: s < 0 ? '은하수' : '장미', right: s < 0 ? '장미' : '은하수' }); nb.position.set(s * 9.52, 1.55, z); nb.rotation.y = -s * Math.PI / 2; g.add(nb); }
  }
  /* 천장 + 형광등 */
  const ceM = M(0xffffff, { r: .95, map: ceilPanelTex(c, [10, 30]) }); const OZ0 = STAIR.z0 - .2, OZ1 = -19;       /* 계단 위 천장은 뚫려 있어요 */
  for (const [x0, x1, z0, z1] of [[-9.6, STAIR.x0 - .2, -PHD, PHD], [STAIR.x1 + .2, 9.6, -PHD, PHD], [STAIR.x0 - .2, STAIR.x1 + .2, OZ1, PHD], [STAIR.x0 - .2, STAIR.x1 + .2, -PHD, OZ0]]) { const ce = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), ceM); ce.rotation.x = Math.PI / 2; ce.position.set((x0 + x1) / 2, CEIL, (z0 + z1) / 2); g.add(ce); }
  const uw = M(0xffffff, { r: .85, map: tileTex(c, [3, 2], { base: [200, 190, 168] }) }); const UH = 8;
  for (const x of [STAIR.x0 - .2, STAIR.x1 + .2]) g.add(at(box(.1, UH - CEIL, OZ1 - OZ0, uw), x, (UH + CEIL) / 2, (OZ0 + OZ1) / 2));
  g.add(at(box(STAIR.x1 - STAIR.x0 + .5, UH - CEIL, .1, uw), 0, (UH + CEIL) / 2, OZ0)); g.add(at(box(STAIR.x1 - STAIR.x0 + .5, UH - CEIL - 1.0, .1, uw), 0, (UH + CEIL + 1.0) / 2 + .5, OZ1));
  const uc = new THREE.Mesh(new THREE.PlaneGeometry(STAIR.x1 - STAIR.x0 + .4, OZ1 - OZ0), M(0x3a2a4a, { e: 0x9a40ff, ei: .5 })); uc.rotation.x = Math.PI / 2; uc.position.set(0, UH, (OZ0 + OZ1) / 2); g.add(uc);
  R.tubes = []; const tubeOn = M(0xffffff, { e: 0xfff1d6, ei: 1.2 }), tubeOff = M(0x9a968e, { r: .5 });
  for (let z = -27; z <= 27; z += 6) for (const x of [-3.6, 3.6]) { const on = !(Math.abs(z - 9) < 1 && x > 0) && !(z === -21 && x < 0) && z < 24; const t = at(box(.16, .07, 2.4, on ? tubeOn : tubeOff), x, CEIL - .2, z); g.add(t); g.add(at(box(.3, .08, 2.5, M(0x6b6660, { r: .6 })), x, CEIL - .14, z)); if (on) R.tubes.push(t); }
  /* 기둥 */ const pm = M(0xffffff, { r: .7, map: tileTex(c, [1, 5], { base: [212, 196, 160], n: 6 }) });
  R.pillars = []; for (let z = -27; z <= 27; z += 6) for (const x of [-3.1, 3.1]) { if (z === -21 || z === -27) continue; const p = at(box(.6, CEIL, .6, pm), x, CEIL / 2, z); g.add(p); R.pillars.push([x, z]); g.add(at(box(.64, .25, .64, M(0xd9801c, { r: .6 })), x, 2.6, z)); }
  /* 양 끝 벽 + 터널 입구 */
  R.tEnds = new THREE.Group(); g.add(R.tEnds);
  for (const s of [-1, 1]) { const ez = s * PHD; g.add(at(box(2 * PE, CEIL, .2, M(0xffffff, { r: .8, map: tileTex(c, [5, 2], { base: [214, 204, 180] }) })), 0, CEIL / 2, ez + s * .1));
    for (const x of [-TX, TX]) { const tm = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 30, 20, 1, true, 0, Math.PI), M(0x2b2926, { r: .95, side: THREE.BackSide })); tm.rotation.set(Math.PI / 2, 0, -Math.PI / 2); tm.position.set(x, RB + .5, ez + s * 15); if (!lite || s < 0) (s > 0 ? R.tEnds : g).add(tm); g.add(at(box(4.8, CEIL - RB - 2.9, .3, M(0xc9bfa8, { r: .8 })), x, CEIL - (CEIL - RB - 2.9) / 2, ez + s * .15)); }
    for (const x of [-TX, TX]) { const dark = at(box(4.6, 3.1, .05, M(0x000000, { r: 1 })), x, RB + 1.55, ez + s * 29.5); (s > 0 ? R.tEnds : g).add(dark); } }
  /* 계단 둘레(아래쪽은 막혀 있고 위로 보랏빛) */
  const sw = M(0xffffff, { r: .8, map: tileTex(c, [4, 2], { base: [214, 204, 180] }) });
  for (const x of [STAIR.x0 - .1, STAIR.x1 + .1]) g.add(at(box(.2, CEIL, STAIR.z1 - STAIR.z0, sw), x, CEIL / 2, (STAIR.z0 + STAIR.z1) / 2));
  g.add(at(box(STAIR.x1 - STAIR.x0 + .4, CEIL, .2, sw), 0, CEIL / 2, STAIR.z0 - .1));
  const stM = M(0xb9b2a4, { r: .8 }), noseM = M(0xd6a91c, { r: .6 }); const nSt = 20; for (let i = 0; i < nSt; i++) { const z = STAIR.z1 - (i + .5) * (STAIR.z1 - STAIR.z0) / nSt, y = (i + 1) * (CEIL + .6) / nSt; g.add(at(box(STAIR.x1 - STAIR.x0, .06, (STAIR.z1 - STAIR.z0) / nSt + .02, stM), 0, y - .03, z)); g.add(at(box(STAIR.x1 - STAIR.x0, y, .05, stM), 0, y / 2, z + (STAIR.z1 - STAIR.z0) / nSt / 2)); g.add(at(box(STAIR.x1 - STAIR.x0, .02, .06, noseM), 0, y + .005, z + (STAIR.z1 - STAIR.z0) / nSt / 2 - .03)); }
  for (const x of [STAIR.x0 + .05, STAIR.x1 - .05]) g.add(rod(c, [x, 1.0, STAIR.z1], [x, CEIL + 1.6, STAIR.z0], .03, M(0x9e9e9e, { m: .6, r: .4 }), 6));
  /* 계단 꼭대기 층계참 */ g.add(at(box(STAIR.x1 - STAIR.x0, .1, 1.2, stM), 0, CEIL + .55, OZ0 + .6));
  const sl = label(c, 2.6, .4, '대합실 · 나가는 곳 ▲', '#2a2520', '#ffe0b2', 15); sl.position.set(0, 3.2, STAIR.z1 + .02); g.add(sl);
  g.add(at(box(STAIR.x1 - STAIR.x0 + .4, CEIL - 2.6, .1, sw), 0, 2.6 + (CEIL - 2.6) / 2, STAIR.z1));
  /* 의자 */ if (!lite) for (const z of [-9, 3, 15]) for (const x of [-3.1, 3.1]) { const b = new THREE.Group(); b.position.set(x, 0, z + 3); g.add(b); b.add(at(box(.5, .06, 1.9, M(0x2e7d6b, { r: .6 })), 0, .45, 0)); b.add(at(box(.08, .5, 1.9, M(0x2e7d6b, { r: .6 })), x > 0 ? .24 : -.24, .72, 0)); for (const dz of [-.8, .8]) b.add(at(box(.4, .45, .06, M(0x555555, { m: .5 })), 0, .22, dz)); }
  return { g, R };
}

/* ---------- 손잡이 궤도차(두 사람이 시소처럼 눌러 움직여요) — 원점 = 바퀴 바닥(레일 위) ---------- */
function handcar(c) {
  const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const R = {};
  const hm = c.MD ? c.MD('handcar') : null; if (hm) { g.add(hm); R.beam = c.byName(hm, 'beam'); R.lamp = at(cyl(.115, .115, .05, M(0xffffff, { e: 0xfff2c0, ei: 0 }), 18), 0, .75, 1.36); R.lamp.rotation.x = Math.PI / 2; g.add(R.lamp); const nl = label(c, .9, .17, '달무리 2호 · 1984', '#b3342a', '#fff', 13); nl.position.set(0, .555, 1.432); g.add(nl); return { g, R }; }
  const wd = M(0x7a5233, { r: .8 }), fr = M(0x3f4a54, { r: .5, m: .5 }), rd = M(0xb3342a, { r: .5, m: .2 }), ye = M(0xf2b705, { r: .5 });
  g.add(at(box(2.1, .12, 2.6, wd), 0, .62, 0)); for (const z of [-1.2, 1.2]) g.add(at(box(2.2, .16, .14, ye), 0, .56, z)); g.add(at(box(.14, .16, 2.6, fr), -.95, .5, 0)); g.add(at(box(.14, .16, 2.6, fr), .95, .5, 0));
  for (const z of [-.85, .85]) for (const x of [-.75, .75]) { const w = cyl(.3, .3, .1, M(0x2b2f33, { m: .6, r: .4 }), 18); w.rotation.z = Math.PI / 2; w.position.set(x, .3, z); g.add(w); }
  /* 기둥 + 시소 손잡이(가로) */ g.add(at(box(.18, 1.0, .18, rd), 0, 1.15, 0)); g.add(at(box(.5, .12, .4, fr), 0, .74, 0));
  const beam = new THREE.Group(); beam.position.set(0, 1.68, 0); g.add(beam); R.beam = beam; beam.add(at(box(1.5, .1, .12, rd), 0, 0, 0)); for (const x of [-.7, .7]) { const h = cyl(.03, .03, .7, M(0xd9d9d9, { m: .2, r: .45 }), 8); h.rotation.x = Math.PI / 2; h.position.set(x, 0, 0); beam.add(h); }
  /* 앞등 · 이름판 */ R.lamp = at(cyl(.12, .12, .1, M(0xffffff, { e: 0xfff2c0, ei: 0 }), 14), 0, .75, 1.32); R.lamp.rotation.x = Math.PI / 2; g.add(R.lamp);
  const nl = label(c, .9, .2, '달무리 2호 · 1984', '#b3342a', '#fff', 13); nl.position.set(0, .56, 1.28); g.add(nl);
  /* 손잡이 브레이크 */ g.add(at(box(.06, .7, .06, fr), -.85, .98, -1.0)); g.add(at(cyl(.06, .06, .14, M(0xf2b705), 8), -.85, 1.33, -1.0));
  return { g, R };
}

/* ---------- 지하 스마트팜 선반(4층, LED) ---------- */
function farmRack(c, len, o = {}) {
  const { THREE, M, box, sph, at } = c; const g = new THREE.Group(); const R = { leds: [] };
  const fm = M(0xc9ced3, { m: .6, r: .35 }); const tray = M(0xf5f5f5, { r: .5 });
  for (const z of [-len / 2, len / 2]) for (const x of [-.4, .4]) g.add(at(box(.05, 2.4, .05, fm), x, 1.2, z));
  const leaf = M(o.leaf ?? 0x4caf50, { r: .8 }), berry = M(0xe53935, { r: .5 });
  for (let k = 0; k < 4; k++) { const y = .35 + k * .55; g.add(at(box(.86, .05, len, tray), 0, y, 0)); const led = at(box(.6, .03, len - .1, M(0xffffff, { e: 0xc040ff, ei: 1.6 })), 0, y + .48, 0); g.add(led); R.leds.push(led);
    for (let z = -len / 2 + .25; z < len / 2; z += .32) for (const x of [-.2, .2]) { const s = .09 + (Math.sin(z * 7 + k + x * 9) + 1) * .02; const l = at(sph(s, leaf, 7), x, y + .07, z); l.scale.y = .6; g.add(l); if (o.berry && (Math.round(z * 5 + k) % 3 === 0)) g.add(at(sph(.035, berry, 6), x + .06, y + .05, z + .05)); } }
  return { g, R };
}

/* ---------- 2D 단서 그림 ---------- */
function routeSVG() { return SV('0 0 420 150', 400, `<rect x="0" y="0" width="420" height="150" fill="#f7f9fb"/><text x="210" y="20" font-size="14" text-anchor="middle" fill="#1f6fb2" font-weight="bold">별빛 경전철 2호선</text>
<line x1="30" y1="70" x2="390" y2="70" stroke="#29a3d8" stroke-width="8" stroke-linecap="round"/>
${[[30, '해바라기'], [110, '장미'], [330, '은하수'], [390, '차량기지']].map(([x, n]) => `<circle cx="${x}" cy="70" r="9" fill="#fff" stroke="#1f6fb2" stroke-width="3"/><text x="${x}" y="100" font-size="13" text-anchor="middle" fill="#263238">${n}</text>`).join('')}
<rect x="200" y="58" width="44" height="24" rx="4" fill="#ffe082" stroke="#b28704"/><text x="222" y="74" font-size="10" text-anchor="middle" fill="#6d4c41">스티커</text>
<line x1="110" y1="118" x2="330" y2="118" stroke="#607d8b" stroke-width="1.5"/><line x1="110" y1="112" x2="110" y2="124" stroke="#607d8b"/><line x1="330" y1="112" x2="330" y2="124" stroke="#607d8b"/><text x="220" y="138" font-size="12" text-anchor="middle" fill="#455a64">장미 ↔ 은하수 3.2 km</text>
<text x="222" y="50" font-size="10" text-anchor="middle" fill="#8d6e63">(스티커 밑에 무언가 가려져 있어요)</text>`); }
function ledSVG() { return SV('0 0 420 120', 400, `<rect x="0" y="0" width="420" height="120" rx="8" fill="#0b0f0b"/><text x="16" y="30" font-size="15" fill="#ff9f1c" font-family="monospace">회송 · 차량기지행 (승객은 내려 주세요)</text><text x="16" y="58" font-size="15" fill="#7CFF8A" font-family="monospace">장미역 출발 23:57:00</text><text x="16" y="82" font-size="15" fill="#7CFF8A" font-family="monospace">비상 정지  00:00:00  (전차선 단전)</text><text x="16" y="106" font-size="15" fill="#7CFF8A" font-family="monospace">평균 속력  시속 36 km</text>`); }

/* ===================== 방 1: 막차 객차(2량) — 방 좌표 = 승강장 좌표 + (6.8, 0, 0) ===================== */
function carInner(c, z0, z1, o = {}) {
  const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const L = z1 - z0, zc = (z0 + z1) / 2; const R = { doors: [] };
  const wallM = M(0xe9ecef, { r: .55 }), dkM = M(0x9aa3ab, { r: .5, m: .3 }), glass = new THREE.MeshStandardMaterial({ color: 0xbcd0e0, roughness: .05, metalness: .1, transparent: true, opacity: .12, depthWrite: false });
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(2 * CAR_IN, L), M(0xffffff, { r: .7, map: carFloorTex(c, [2, 10]) })); fl.rotation.x = -Math.PI / 2; fl.position.z = zc; g.add(fl);
  g.add(at(box(.5, .01, L, M(0xd9a61a, { r: .6 })), 0, .006, zc));
  const ce = new THREE.Mesh(new THREE.PlaneGeometry(2 * CAR_IN, L), M(0xf2f4f6, { r: .6 })); ce.rotation.x = Math.PI / 2; ce.position.set(0, CAR_H, zc); g.add(ce);
  R.ceilLights = []; for (const x of [-.7, .7]) { const l = at(box(.18, .03, L - .6, M(0xffffff, { e: 0xeaf4ff, ei: 0 })), x, CAR_H - .02, zc); g.add(l); R.ceilLights.push(l); }
  const seatM = M(0xffffff, { r: .85, map: seatTex(c, [6, 1]) });
  for (const s of [-1, 1]) { const x = s * CAR_IN; const dz = DOOR_DZ.map(d => zc + d); let zz = z0; const segs = []; for (const d of dz) { segs.push([zz, d - .7]); zz = d + .7; } segs.push([zz, z1]);
    for (const [a, b] of segs) { const w = b - a, m = (a + b) / 2; g.add(plane(c, w, .85, wallM, x, .425, m, -s * Math.PI / 2)); g.add(plane(c, w, CAR_H - 1.75, wallM, x, (1.75 + CAR_H) / 2, m, -s * Math.PI / 2)); const gp = plane(c, w - .2, .9, glass, x + s * .02, 1.3, m, -s * Math.PI / 2); gp.renderOrder = 2; g.add(gp);
      for (const k of [a + .1, b - .1]) g.add(at(box(.05, .9, .08, dkM), x - s * .01, 1.3, k)); g.add(at(box(.06, .05, w, dkM), x - s * .02, .85, m)); g.add(at(box(.06, .05, w, dkM), x - s * .02, 1.75, m));
      if (w > 2.4) { g.add(at(box(.48, .1, w - .5, seatM), x - s * .3, .45, m)); g.add(at(box(.1, .45, w - .5, seatM), x - s * .06, .72, m)); g.add(at(box(.44, .35, w - .5, M(0x7a828a, { r: .5, m: .4 })), x - s * .3, .22, m)); g.add(at(box(.05, .9, .05, M(0xc0c6cc, { m: .7, r: .3 })), x - s * .55, .9, a + .3)); g.add(at(box(.05, .9, .05, M(0xc0c6cc, { m: .7, r: .3 })), x - s * .55, .9, b - .3)); }
      /* 광고 액자 */ if (w > 3) { const kinds = ['safety', 'school', 'farm', 'tv', 'space']; const kd = kinds[Math.abs(Math.round(m * 1.7 + s * 3)) % kinds.length]; const ad = oldPoster(c, 1.1, .34, o.ads ? o.ads(m, s) || kd : kd); ad.position.set(x - s * .02, 2.0, m); ad.rotation.y = -s * Math.PI / 2; g.add(ad); } }
    for (const d of dz) { const pr = []; for (const k of [-1, 1]) { const p = new THREE.Group(); p.position.set(x - s * .03, 0, d + k * .325); g.add(p); p.add(at(box(.04, 2.0, .64, M(0xd6dbe0, { r: .4, m: .2 })), 0, 1.0, 0)); const dg = plane(c, .4, .8, glass, -s * .025, 1.35, 0, -s * Math.PI / 2); p.add(dg); p.add(at(box(.045, .04, .64, M(0xf2b705)), 0, .04, 0)); pr.push({ p, k, z: d + k * .325 }); }
      g.add(at(box(.06, .1, 1.4, M(0x5a6168, { r: .5 })), x - s * .03, 2.05, d)); const rm = screen(c, 1.1, .2, 440, 80, (q, w, h) => { q.fillStyle = '#f7f9fb'; q.fillRect(0, 0, w, h); q.strokeStyle = '#29a3d8'; q.lineWidth = 8; q.beginPath(); q.moveTo(20, h / 2); q.lineTo(w - 20, h / 2); q.stroke(); for (const u of [.1, .32, .5, .78, .95]) { q.fillStyle = u === .5 ? '#ffe082' : '#fff'; q.strokeStyle = '#1f6fb2'; q.lineWidth = 3; q.beginPath(); q.arc(20 + u * (w - 40), h / 2, 9, 0, 7); q.fill(); q.stroke(); } }); rm.position.set(x - s * .05, 2.13, d); rm.rotation.y = -s * Math.PI / 2; g.add(rm);
      R.doors.push({ side: s, z: d, panels: pr }); } }
  /* 손잡이 기둥 · 손잡이 끈 */ const pm = M(0xc0c6cc, { m: .7, r: .3 }); for (const d of DOOR_DZ) for (const k of [-1, 1]) g.add(at(cyl(.02, .02, CAR_H, pm, 8), k * .4, CAR_H / 2, zc + d + k * .0));
  for (const x of [-.75, .75]) { g.add(at(cyl(.015, .015, L - .4, pm, 6), x, CAR_H - .12, zc)).children; g.children[g.children.length - 1].rotation.x = Math.PI / 2; for (let z = z0 + .8; z < z1 - .6; z += .55) { if (DOOR_DZ.some(d => Math.abs(zc + d - z) < .8)) continue; g.add(at(box(.012, .22, .012, M(0x37474f)), x, CAR_H - .25, z)); g.add(at(new THREE.Mesh(new THREE.TorusGeometry(.06, .01, 5, 12), M(0xf5f5f5, { r: .5 })), x, CAR_H - .41, z)); } }
  return { g, R };
}

const room1 = {
  id: 'car', name: '막차 객차',
  bounds: { type: 'rect', hw: .95, hd: 19.35 },
  start: { x: -.2, z: -14.2, yaw: -Math.PI / 2 },
  backStart: { x: .72, z: MY_DOOR + .3, yaw: Math.PI / 2 },
  bg: 0x05070a, exposure: 1.25, models: ['handcar'], decoys: ['rearwin', 'frontwin', 'ads'],
  intro: '딩동— 딩동— 문 닫히는 소리에 번쩍 깼어요. 열차가 멈춰 있고, 불이 꺼졌어요. 창밖에는… 먼지 덮인 낡은 승강장?',
  hints: [
    '문 위 <b>노선도</b>와 천장의 <b>안내 화면</b>을 읽어 봐요. 내 자리 옆 <b>비상 인터폰</b>이 열차가 선 곳을 물어요. 뒤쪽 끝 <b>비상 용품함</b>도 열어 봐요.',
    '안내 화면: 장미역에서 23:57에 떠나 00:00에 멈췄고, 평균 속력은 시속 36 km. 3분은 1시간의 몇 분의 몇일까요? 간 거리 = 속력 × 걸린 시간, 답은 m로!',
    '시속 36 km × 3/60시간 = 1.8 km = <b>1800</b> m. 인터폰에 1800을 넣고 옆 <b>문 손잡이</b>를 당겨요. 비상 용품함의 <b>손전등</b>도 꼭 챙겨요.',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; SEED = 3431;
    const r = { P, camR: c.camera };
    P.add(new THREE.HemisphereLight(0x9fb4c8, 0x2a2e33, .32)); P.add(new THREE.AmbientLight(0x3a4250, .3));
    r.emL = []; for (const z of [-15, -5, 5, 15]) { const L = new THREE.PointLight(0xcfe0ff, 2.2, 7, 1.4); L.position.set(0, 2.0, z); P.add(L); r.emL.push(L); }
    const pl = new THREE.PointLight(0xffe3b0, 26, 26, 1.2); pl.position.set(R1X + 1.5, 3.6, -6); P.add(pl); const pl2 = new THREE.PointLight(0xffe3b0, 18, 22, 1.2); pl2.position.set(R1X + 1.5, 3.6, 12); P.add(pl2);
    const pu = new THREE.PointLight(0xb050ff, 10, 14, 1.3); pu.position.set(R1X, 6, -22); P.add(pu);
    const S = new THREE.Group();
    /* 창밖 승강장(가볍게) */ const ps = platformShell(c, { lite: true }); ps.g.position.x = R1X; S.add(ps.g);
    /* 두 칸 */ r.cars = CARS.map(cr => { const k = carInner(c, cr.z0, cr.z1, { ads: (m, s) => (cr.n === 1 && s < 0 && m > 12) ? 'farm' : null }); S.add(k.g); return k.R; });
    for (const cr of CARS) for (const d of DOOR_DZ) for (const k of [-1, 1]) col(k * .4, (cr.z0 + cr.z1) / 2 + d, .12);
    for (const L of r.emL) S.add(at(box(.5, .04, .16, M(0xffffff, { e: 0xcfe0ff, ei: 1.4 })), 0, CAR_H - .02, L.position.z));
    r.doors = r.cars.flatMap(k => k.doors);
    /* 사이 통로(주름막) */ for (const s of [-1, 1]) S.add(at(box(.08, CAR_H, .7, M(0x3a3f45, { r: .9 })), s * .95, CAR_H / 2, 0)); S.add(at(box(1.9, .3, .7, M(0x3a3f45, { r: .9 })), 0, CAR_H - .15, 0));
    for (const s of [-1, 1]) S.add(at(box(CAR_IN - .95, CAR_H, .12, M(0xe9ecef, { r: .55 })), s * (CAR_IN + .95) / 2, CAR_H / 2, -.28)), S.add(at(box(CAR_IN - .95, CAR_H, .12, M(0xe9ecef, { r: .55 })), s * (CAR_IN + .95) / 2, CAR_H / 2, .28));
    /* 맨 앞·맨 뒤 큰 창(무인 열차라 운전실이 없어요) */
    const glass = new THREE.MeshStandardMaterial({ color: 0xbcd0e0, roughness: .05, metalness: .1, transparent: true, opacity: .1, depthWrite: false });
    for (const [zE, s] of [[-19.8, -1], [19.8, 1]]) { S.add(at(box(2 * CAR_IN, .9, .08, M(0xe9ecef, { r: .55 })), 0, .45, zE)); S.add(at(box(2 * CAR_IN, .45, .08, M(0xe9ecef, { r: .55 })), 0, CAR_H - .22, zE)); const gp = plane(c, 2 * CAR_IN, .9, glass, 0, 1.35, zE - s * .02, s > 0 ? Math.PI : 0); gp.renderOrder = 2; P.add(gp); S.add(at(box(2 * CAR_IN, .06, .3, M(0x5a6168)), 0, .9, zE - s * .15)); }
    /* 터널(앞·뒤 창밖) + 신호등 */ for (const s of [-1, 1]) { const tn = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 40, 18, 1, true, 0, Math.PI), M(0x26231f, { r: .95, side: THREE.BackSide })); tn.rotation.set(Math.PI / 2, 0, -Math.PI / 2); tn.position.set(0, RB + .5, s * 40); S.add(tn); const bed = plane(c, 4.6, 40, M(0x1b1a18, { r: 1 }), 0, RB, s * 40, 0); bed.rotation.x = -Math.PI / 2; S.add(bed); const rl = rails(c, 40, { step: 1.4 }); rl.position.set(0, RB, s * 40); S.add(rl); }
    r.sig = at(sph(.09, M(0x330000, { e: 0xff1a1a, ei: 2 }), 10), -1.6, 1.4, 34); P.add(r.sig); S.add(at(box(.3, .7, .2, M(0x222222)), -1.6, 1.3, 34.12));
    for (let z = 24; z < 58; z += 8) S.add(at(box(.15, .1, .4, M(0x111111, { e: 0x335577, ei: .4 })), -2.0, 1.8, z));
    /* 비상 인터폰 + 문 손잡이(2호차 가운데 동쪽 문 옆) */
    const ic = new THREE.Group(); ic.position.set(CAR_IN - .03, 0, MY_DOOR - 1.0); P.add(ic); ic.add(at(box(.06, .42, .3, M(0xd32f2f, { r: .5 })), 0, 1.35, 0)); r.icScr = screen(c, .2, .1, 120, 60, (q, w, h) => { q.fillStyle = '#1a0f00'; q.fillRect(0, 0, w, h); TXT(q, '배터리 모드', w / 2, h / 2, 14, '#ffb300'); }); r.icScr.position.set(-.035, 1.44, 0); r.icScr.rotation.y = -Math.PI / 2; ic.add(r.icScr); ic.add(at(sph(.03, M(0xfafafa), 8), -.04, 1.27, 0));
    const icl = label(c, .32, .07, '비상 인터폰', '#d32f2f', '#fff', 13); icl.position.set(-.04, 1.62, 0); icl.rotation.y = -Math.PI / 2; ic.add(icl); obj('intercom', ic, [.4, MY_DOOR - 1.0], '비상 인터폰', 1.4);
    const rh = new THREE.Group(); rh.position.set(CAR_IN - .03, 0, MY_DOOR + .95); P.add(rh); rh.add(at(box(.06, .3, .24, M(0xf2b705, { r: .5 })), 0, .95, 0)); r.handle = at(box(.08, .05, .16, M(0xd32f2f, { r: .4 })), -.05, .95, 0); rh.add(r.handle); const rhl = label(c, .3, .06, '비상 문 열림', '#f2b705', '#3e2723', 12); rhl.position.set(-.04, 1.15, 0); rhl.rotation.y = -Math.PI / 2; rh.add(rhl); obj('mydoor', rh, [.4, MY_DOOR + .8], '비상 문 열림 손잡이', 1.4);
    /* 문 위 노선도(2호차 서쪽 가운데 문) */ const mp = new THREE.Group(); mp.position.set(-CAR_IN + .05, 0, MY_DOOR); P.add(mp); hit(c, mp, .1, .3, 1.2, 0, 2.13, 0); obj('map', mp, [0, MY_DOOR + .4], '노선도', 1.6);
    /* 안내 화면(2호차 천장) */ const ld = new THREE.Group(); ld.position.set(0, CAR_H - .16, -6.5); P.add(ld); ld.add(at(box(.08, .2, 1.2, M(0x222222)), 0, 0, 0)); for (const s of [-1, 1]) { const sc = screen(c, 1.1, .16, 440, 64, (q, w, h) => { q.fillStyle = '#060906'; q.fillRect(0, 0, w, h); TXT(q, '회송 · 평균 속력 36 km/h · 00:00 정차', w / 2, h / 2, 22, '#ff9f1c'); }); sc.position.set(s * .045, 0, 0); sc.rotation.y = s * Math.PI / 2; ld.add(sc); } obj('led', ld, [0, -6.5], '안내 화면', 1.8);
    /* 비상 용품함(2호차 뒤 끝) */ const kb = new THREE.Group(); kb.position.set(-1.0, 0, -19.6); P.add(kb); kb.add(at(box(.6, .5, .16, M(0xef6c00, { r: .5 })), 0, 1.9 - .7, 0)); r.kbDoor = new THREE.Group(); r.kbDoor.position.set(-.3, 1.2, .09); kb.add(r.kbDoor); r.kbDoor.add(at(box(.6, .5, .02, M(0xff9800, { r: .5 })), .3, 0, 0)); const kl = label(c, .5, .1, '비상 용품', '#ff9800', '#fff', 13); kl.position.set(.3, .12, .015); r.kbDoor.add(kl); r.torchM = at(cyl(.035, .045, .22, M(0x37474f, { r: .4, m: .5 }), 10), 0, 1.15, .02); r.torchM.rotation.z = Math.PI / 2; kb.add(r.torchM); obj('kit', kb, [-.4, -18.0], '비상 용품함', 1.4);
    /* 내 자리(가방) · 하루 자리 */ const ms = new THREE.Group(); ms.position.set(CAR_IN - .35, .5, -14.2); P.add(ms); ms.add(at(box(.3, .35, .2, M(0x263238, { r: .8 })), 0, .17, 0)); ms.add(at(cyl(.06, .06, .22, M(0xc62828, { r: .4, m: .3 }), 12), 0, .12, .25)); obj('myseat', ms, [.4, -14.2], '내 자리', 1.4);
    const hs = new THREE.Group(); hs.position.set(-CAR_IN + .05, 0, 14.0); P.add(hs); const moon = screen(c, .5, .4, 200, 160, (q, w, h) => { q.clearRect(0, 0, w, h); q.strokeStyle = 'rgba(255,255,255,.85)'; q.lineWidth = 7; q.beginPath(); q.arc(100, 80, 50, Math.PI * .5, Math.PI * 1.5); q.quadraticCurveTo(70, 80, 100, 130); q.stroke(); }, { transparent: true }); moon.position.set(.04, 1.35, 0); moon.rotation.y = Math.PI / 2; hs.add(moon); hs.add(at(box(.08, .015, .015, M(0xffffff, { r: .9 })), .35, .51, .2)); hit(c, hs, .6, 1.2, 1.4, .3, .9, 0); obj('haruseat', hs, [-.4, 14.0], '창에 그린 반달', 1.6);
    const hd = new THREE.Group(); hd.position.set(CAR_IN - .05, 0, 10.05); P.add(hd); hd.add(at(box(.06, .3, .24, M(0xf2b705, { r: .5 })), 0, .95, .95)); hd.add(at(box(.08, .05, .16, M(0xd32f2f, { r: .4 })), -.05, .82, .95)); hit(c, hd, .1, 2, 1.6, 0, 1, 0); obj('harudoor', hd, [0, 9.7], '1호차 문', 1.5);
    /* 맨 앞 창 · 맨 뒤 창 · 광고 */ const fw = new THREE.Group(); fw.position.set(0, 0, 19.7); P.add(fw); hit(c, fw, 2.8, 1, .1, 0, 1.35, 0); obj('frontwin', fw, [0, 18.6], '맨 앞 창', 1.6);
    const bw = new THREE.Group(); bw.position.set(.5, 0, -19.7); P.add(bw); hit(c, bw, 1.6, 1, .1, 0, 1.35, 0); obj('rearwin', bw, [.4, -18.6], '맨 뒤 창', 1.6);
    const adg = new THREE.Group(); adg.position.set(-CAR_IN + .05, 0, 13.0); P.add(adg); hit(c, adg, .1, .4, 1.2, 0, 2.0, 0); obj('ads', adg, [-.4, 13.0], '광고판', 1.8);
    /* 하얀 그림자(창밖 승강장에서 남쪽으로 달아나요) */ const hp = person(c, { top: 0xf5f5f5, bot: 0x37474f, hair: 0x1c1815, bob: true, shoe: 0xffffff }); hp.g.position.set(R1X - 1.5, 0, -8); hp.g.rotation.y = 0; P.add(hp.g); r.ghost = hp; hp.g.visible = false;
    P.add(flatten(c, S, [...r.doors.flatMap(d => d.panels.map(pp => pp.p)), ...r.cars.flatMap(k => k.ceilLights)]));
    return r;
  },
  objects: {
    intercom(a) { if (a.flag('rel')) return a.look('📞 비상 인터폰', '<p>“확인: 1800 m — 옛 <b>달무리역</b> 승강장. 비상 문 열림 손잡이 잠금을 풀었습니다. 승강장 쪽 문만 여세요.”</p><p>관제실과는 여전히 연결이 안 돼요. 지지직…</p>');
      a.lock({ type: 'number', title: '📞 비상 인터폰 (배터리 모드)', intro: '<p>지지직… “관제실 연결 실패. <b>자동 안내</b>로 바꿉니다.”</p><p>“비상 문 열림 전에 열차가 선 곳을 확인합니다. 열차는 <b>장미역에서 몇 m</b> 와서 멈췄나요? 승강장에 선 경우에만 문 잠금을 풉니다.”</p>', answer: '1800', max: 6, placeholder: 'm',
        wrong: v => { const n = +v.replace(/[^0-9.]/g, ''); if (n === 1.8) return '단위를 m로 바꿔요. 1 km = 1000 m!'; if (n === 108 || n === 108000) return '그건 3시간 동안 가는 거리예요. 3분은 1시간의 몇 분의 몇일까요?'; if (n === 600) return '그건 1분 동안 가는 거리예요. 3분 동안은?'; if (n === 180 || n === 18000) return '자릿수를 다시 세어 봐요. 1.8 km는 몇 m?'; if (n === 12) return '속력은 시속 36 km예요. 나누기가 아니라 속력 × 걸린 시간!'; if (n === 3200) return '그건 장미역에서 은하수역까지 거리예요. 열차는 그 전에 멈췄어요.'; return '“확인할 수 없는 위치입니다.” 간 거리 = 속력 × 걸린 시간이에요.'; },
        ok: '삑! 위치 확인 — 1800 m, 옛 달무리역 승강장.', onSolve: () => { a.setFlag('rel'); a.done('intercom'); setTimeout(() => a.toast('딸깍! 옆의 <b>비상 문 열림 손잡이</b> 잠금이 풀렸어요.', 2600), 1300); } }); },
    mydoor(a) { if (a.flag('myDoorOpen')) return a.goRoom(1);
      if (!a.flag('rel')) return a.toast('🔒 손잡이가 꿈쩍도 안 해요. “비상 인터폰으로 위치를 먼저 확인하세요.”', 2600);
      a.setFlag('myDoorOpen'); a.done('mydoor'); a.toast('끼이익— 손잡이를 당기자 문이 스르르 열렸어요. 찬 바람과 먼지 냄새…', 2600); setTimeout(() => a.goRoom(1), 2200); },
    map(a) { a.look('🗺️ 문 위 노선도', `${routeSVG()}<p>장미역과 은하수역 사이에 노란 스티커가 붙어 있어요. 손톱으로 살짝 들추니 아래에 <b>‘달무리 (1991년 폐역)’</b>. 장미역에서 은하수역 쪽으로 <b>1.8 km</b> 되는 곳이래요.</p>`, 'n_map'); a.done('map'); },
    led(a) { a.look('🖥️ 안내 화면', `${ledSVG()}<p>열차는 장미역에서 23시 57분에 떠나 <b>0시 0분</b>에 멈췄어요. 그동안 평균 속력은 <b>시속 36 km</b>. 자정부터는 선로 작업 때문에 전차선 전기를 끊는대요.</p><p class="small">무인 열차라 기관사가 없어요. 회송(빈 열차로 차량기지에 가기) 안내가 나왔는데, 나는 깜빡 잠들어 못 들었나 봐요…</p>`, 'n_led'); a.done('led'); },
    kit(a) { if (a.flag('torchTaken')) return a.look('🧰 비상 용품함', '<p>안내문: “열차가 멈추면 ① 승강장 쪽 문만 여세요 ② 선로에 절대 내려가지 마세요 ③ 손전등을 쓰세요.”</p>');
      a.setFlag('torchTaken'); a.done('kit'); r1(a).kbDoor.rotation.y = -1.6; r1(a).torchM.visible = false; a.give('torch', '비상 용품함의 손전등. 골라 들면 앞을 비춰요.'); setTimeout(() => a.look('🧰 비상 용품함', '<p>손전등을 꺼냈어요. 안내문: “열차가 멈추면 ① 승강장 쪽 문만 여세요 ② <b>선로에 절대 내려가지 마세요</b> ③ 손전등을 쓰세요.”</p><p class="small">손전등은 소지품에서 골라 들면 켜져요.</p>', 'n_kit'), 1400); },
    myseat(a) { a.look('🎒 내 자리', '<p>내 검은 패딩 가방이에요. 할머니가 싸 주신 <b>동지 팥죽 보온병</b>이 아직 따뜻해요. 쪽지: “동짓날엔 팥죽! 팥의 붉은 기운이 나쁜 것을 쫓아 준단다. 친구랑 나눠 먹으렴. — 할머니”</p><p>필통에는 <b>반달 스티커</b>. 단짝 <b>하루</b>가 붙여 준 거예요. 오늘 졸업 공연 노래 때문에 크게 싸웠어요. 하루도 이 막차를 탔는데… 나는 일부러 다른 칸에 탔어요.</p><p class="small">휴대 전화는 꺼져 있어요(배터리 0%).</p>', 'n_seat'); a.done('myseat'); },
    haruseat(a) { a.look('🌗 창에 그린 반달', '<p>1호차 창에 하얀 분필로 그린 <b>반달 ☾</b>이 있어요. 의자 위에는 부러진 분필 한 토막.</p><p>누군가 이 자리에 앉아 있었어요. 반달… 어디서 많이 본 모양인데?</p>', 'n_haruseat'); a.done('haruseat'); },
    harudoor(a) { a.look('🚪 1호차 문', '<p>이 문 옆 비상 손잡이는 이미 <b>당겨져</b> 있어요. 누군가 먼저 내렸어요! 그런데 전기가 잠깐 들어오며 “딩동” 할 때 문이 다시 닫혔나 봐요. 손잡이가 끝까지 내려가서 다시는 안 움직여요.</p>'); a.done('harudoor'); },
    frontwin(a) { a.look('🚇 맨 앞 창', '<p>무인 열차라 운전실이 없어요. 맨 앞 창으로 깜깜한 터널과 <b>빨간 신호등</b>이 보여요. 전기가 끊겨 열차가 멈춘 거래요.</p>'); },
    rearwin(a) { a.look('🚇 맨 뒤 창', '<p>지나온 터널이 까맣게 이어져요. 장미역 불빛은 보이지 않아요.</p>'); },
    ads(a) { a.look('🪧 광고판', '<p>“<b>땅속에서 자란 딸기</b> — 달무리 팜 · 지하 스마트팜. 흙 대신 물, 해 대신 LED!”</p><p>그 옆엔 “중학교 입학을 축하해요” 교복 광고. 곧 졸업이구나…</p>'); },
  },
  onFrame(dt, tt, a) {
    const r = a.refs; if (!r || !r.P) return; const C = r.camR; if (C && C.far !== 120) { C.far = 120; C.updateProjectionMatrix(); }
    if (a.S && a.S.started && !a.flag('patjuk0')) { a.setFlag('patjuk0'); setTimeout(() => a.give('patjuk', '할머니가 싸 주신 동지 팥죽. 아직 따뜻해요.'), 2600); }
    r.sig.material.emissiveIntensity = 1.4 + Math.sin(tt * 2) * .6;
    r.emL.forEach((L, i) => L.intensity = 2.2 * (Math.sin(tt * 13 + i * 2) > .97 ? .3 : 1));
    /* 처음: 창밖 하얀 그림자 */ if (a.S && a.S.started && !a.flag('ghost1')) { if (r.gT === undefined) r.gT = 0; r.gT += dt; const t = r.gT, hp = r.ghost; hp.g.visible = t > .8 && t < 6.5; if (hp.g.visible) { const u = sm(t, 1.6, 6.3); hp.g.position.set(R1X - 1.5 + u * 3, 0, -8 + 36 * u); hp.g.rotation.y = 0; const sw = Math.sin(t * 14) * .7 * (u > 0 && u < 1 ? 1 : 0); hp.arms[0].rotation.x = sw; hp.arms[1].rotation.x = -sw; if (t < 1.6) hp.g.rotation.y = -Math.PI / 2 - .3; }
      if (t > 1.7 && !r.g1) { r.g1 = 1; a.toast('창밖 승강장에… <b>하얀 옷을 입은 아이</b>? 나를 보더니 남쪽 어둠 속으로 달아났어요!', 3400); a.beep(180, .5, 'sine', .04); }
      if (t > 5.6 && !r.g2) { r.g2 = 1; setTimeout(() => a.toast('쨍그랑…! 어둠 속에서 쇠붙이가 떨어지는 소리. 학교에서 들은 소문이 떠올라요. “동짓날 막차는 문 닫은 달무리역에 선대. <b>하얀 아이 유령</b>이 터널로 데려간대…”', 4400), 300); }
      if (t > 6.6) a.setFlag('ghost1'); }
    /* 문 열기 */ if (a.flag('myDoorOpen')) { if (r.dT === undefined) r.dT = a.flag('myDoorShown') ? 9 : 0; r.dT += dt; const u = sm(r.dT, 0, 1.6); const d = r.doors.find(d => d.side > 0 && Math.abs(d.z - MY_DOOR) < .1); d.panels.forEach(pp => pp.p.position.z = pp.z + pp.k * .62 * u); if (r.dT > 2 && !a.flag('myDoorShown')) a.setFlag('myDoorShown'); r.handle.rotation.z = -.8; }
  },
};
function r1(a) { return a.refs; }

/* ---------- 2D 단서 그림(승강장) ---------- */
const ERA = {
  light: ['🧵 가발 · 옷 · 신발', '#8d6e63', '공장마다 사람들이 손으로 가발과 옷, 신발을 만들어요. 가볍고 작은 물건을 많이 만들어 바다 건너로 팔았어요.'],
  heavy: ['⚙️ 제철소 · 큰 배', '#455a64', '쇠를 녹이는 커다란 용광로와 바다에 띄우는 큰 배. 무겁고 큰 것을 만드는 공장이 바닷가에 섰어요.'],
  car: ['🚗 자동차 · 컬러텔레비전', '#1565c0', '우리가 만든 자동차가 배에 실려 다른 나라로! 집집마다 컬러텔레비전. 우리 도시에는 지하철이 놓였어요.'],
  chip: ['💾 반도체 칩 · 컴퓨터', '#6a1b9a', '손톱만 한 칩 하나에 수많은 회로! 앞으로 우리를 이끌 산업이래요.'],
};
function eraIcon(k) { const I = { light: '<circle cx="40" cy="30" r="14" fill="#5d4037"/><rect x="22" y="44" width="36" height="22" rx="4" fill="#ef9a9a"/><rect x="18" y="66" width="18" height="8" fill="#795548"/><rect x="44" y="66" width="18" height="8" fill="#795548"/>',
  heavy: '<rect x="10" y="20" width="22" height="40" fill="#78909c"/><path d="M14 20 h14 l-3 -10 h-8 z" fill="#ff7043"/><path d="M36 54 h40 l-6 12 h-28 z" fill="#37474f"/><rect x="50" y="40" width="10" height="14" fill="#90a4ae"/>',
  car: '<rect x="14" y="40" width="52" height="16" rx="5" fill="#1e88e5"/><rect x="24" y="30" width="30" height="12" rx="4" fill="#64b5f6"/><circle cx="26" cy="58" r="6" fill="#263238"/><circle cx="54" cy="58" r="6" fill="#263238"/><rect x="60" y="16" width="16" height="12" fill="#ffca28"/>',
  chip: '<rect x="24" y="24" width="32" height="32" fill="#4a148c"/><rect x="30" y="30" width="20" height="20" fill="#ce93d8"/>' + [0, 1, 2, 3].map(i => `<rect x="${28 + i * 7}" y="16" width="3" height="8" fill="#bdbdbd"/><rect x="${28 + i * 7}" y="56" width="3" height="8" fill="#bdbdbd"/><rect x="16" y="${28 + i * 7}" width="8" height="3" fill="#bdbdbd"/><rect x="56" y="${28 + i * 7}" width="8" height="3" fill="#bdbdbd"/>`).join('') }[k];
  return `<svg viewBox="0 0 80 80" width="70" height="70">${I}</svg>`; }
function historyHTML() { return `<p>북쪽 끝 벽 ‘<b>우리 경제가 걸어온 길</b>’(1991년 전시). 포스터 네 장이 뒤죽박죽 붙어 있고, 연도는 다 지워졌어요.</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">${['car', 'light', 'chip', 'heavy'].map(k => `<div style="background:${ERA[k][1]};color:#fff;border-radius:8px;padding:6px;font-size:13px"><div style="text-align:center">${eraIcon(k)}</div><b>${ERA[k][0]}</b><br>${ERA[k][2]}</div>`).join('')}</div>`; }
function magnetSVG() { return SV('0 0 360 150', 340, `<rect x="40" y="60" width="200" height="22" rx="4" fill="#ffd54f" stroke="#8d6e63"/>${Array.from({ length: 16 }, (_, i) => `<ellipse cx="${60 + i * 11}" cy="71" rx="5" ry="16" fill="none" stroke="#b7410e" stroke-width="3"/>`).join('')}
<line x1="60" y1="88" x2="60" y2="120" stroke="#b7410e" stroke-width="2"/><line x1="225" y1="88" x2="225" y2="120" stroke="#b7410e" stroke-width="2"/><rect x="100" y="108" width="40" height="22" fill="#455a64"/><rect x="150" y="108" width="40" height="22" fill="#455a64"/><text x="145" y="146" font-size="12" text-anchor="middle" fill="#263238">건전지 끼우개(2칸)</text>
<rect x="262" y="62" width="70" height="18" rx="3" fill="#90a4ae" stroke="#455a64"/><rect x="262" y="62" width="16" height="18" fill="#e53935"/><text x="270" y="75" font-size="11" text-anchor="middle" fill="#fff">N</text><text x="300" y="54" font-size="12" text-anchor="middle" fill="#263238">빗장(끝은 N극 자석)</text><text x="248" y="75" font-size="13" text-anchor="middle" fill="#b3342a">?</text><text x="140" y="40" font-size="13" text-anchor="middle" fill="#263238">금빛 선로 못 + 에나멜선 코일</text>`, '#f5f5f0'); }

/* ===================== 방 2: 달무리역 승강장(허브) ===================== */
const room2 = {
  id: 'platform', name: '달무리역 승강장',
  bounds: { type: 'rect', hw: 4.7, hd: 29.6 },
  start: { x: -4.2, z: MY_DOOR, yaw: -2.6 },
  backStart: { x: 0, z: -14.6, yaw: Math.PI },
  bg: 0x050505, exposure: 1.3, models: ['handcar'], decoys: ['bench', 'vending', 'ephone', 'mural', 'clock', 'ntunnel'],
  intro: '1991년에 문을 닫은 달무리역 승강장이에요. 먼지 냄새, 깜빡이는 형광등. 계단 위쪽에서 보랏빛이 새어 나와요…',
  hints: [
    '북쪽 끝 <b>우리 경제가 걸어온 길</b> 포스터와 <b>진열장</b>을 살펴봐요. 남쪽 끝 <b>궤도차 창고 문</b>의 빗장 상자를 손전등으로 비춰 봐요. 계단 위 <b>대합실</b>도 가 봐요.',
    '포스터: 사람 손으로 만드는 가벼운 물건 → 무겁고 큰 쇠·배 → 자동차·가전 → 손톱만 한 칩. 창고 문은 열쇠 대신 <b>전자석 빗장</b>. 못 + 에나멜선 + 건전지로 전자석을 만들어 대 봐요. 빗장 끝은 N극 — 어느 극이 끌어당길까요? 어둠 속 하얀 아이에게는 따뜻한 것을…',
    '진열장: <b>가발·옷 → 제철소·배 → 자동차·텔레비전 → 반도체 칩</b> → 금빛 선로 못. 전자석: <b>200번 · 2개 직렬 · 빗장 쪽 끝 S극</b>(다른 극끼리 끌어당겨요). 구석의 아이에게 <b>팥죽</b>을 골라 건네고, 창고 문을 연 뒤 궤도차 안전 점검을 해요.',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; SEED = 3441;
    const r = { P, camR: c.camera };
    r.hemi = new THREE.HemisphereLight(0xffe6c0, 0x2a241e, .5); P.add(r.hemi); P.add(new THREE.AmbientLight(0x50463c, .45));
    r.pl = []; for (const [z, I] of [[-12, 22], [2, 20], [16, 14]]) { const L = new THREE.PointLight(0xffe3b0, I, 24, 1.2); L.position.set(0, 3.7, z); P.add(L); r.pl.push(L); }
    const pu = new THREE.PointLight(0xb050ff, 16, 16, 1.3); pu.position.set(0, 6.6, -22); P.add(pu);
    r.carL = new THREE.PointLight(0xfff0c0, 0, 26, 1.2); P.add(r.carL);          // 궤도차 앞등(탈 때)
    const S = new THREE.Group();
    const ps = platformShell(c, {}); S.add(ps.g); r.tubes = ps.R.tubes;
    /* 열차(서쪽 선로) */ r.train = CARS.map((cr, i) => { const k = carOuter(c, cr.z0, cr.z1, { front: i === 1 ? 1 : -1, noEnd: i === 0 ? [1] : [-1] }); k.g.position.x = -TX; S.add(k.g); return k.R; });
    r.myDoor = r.train[0].doors.find(d => d.side > 0 && Math.abs(d.z - MY_DOOR) < .1);
    const tdoor = new THREE.Group(); tdoor.position.set(-PE, 0, MY_DOOR); P.add(tdoor); hit(c, tdoor, .2, 2, 1.4, -.2, 1, 0); obj('traindoor', tdoor, [-3.9, MY_DOOR], '열차 문(2호차)', 1.6);
    /* 계단 */ const st = new THREE.Group(); st.position.set(0, 0, STAIR.z1); P.add(st); hit(c, st, 4.2, 2.4, .3, 0, 1.2, -.3); obj('stairs', st, [0, -15.2], '대합실로 올라가는 계단', 1.8);
    for (let z = STAIR.z0 + .4; z <= STAIR.z1 - .3; z += 1) for (const x of [-1.2, 1.2]) col(x, z, 1.25);
    for (const [x, z] of ps.R.pillars) col(x, z, .45);
    /* 북쪽 끝: 우리 경제가 걸어온 길 + 진열장 */
    const hw = new THREE.Group(); hw.position.set(0, 0, -PHD + .02); P.add(hw); const hb = screen(c, 9, .5, 900, 50, (q, w, h) => { q.fillStyle = '#3e2723'; q.fillRect(0, 0, w, h); TXT(q, '우리 경제가 걸어온 길 · 1991', w / 2, h / 2, 28, '#ffe0b2'); }); hb.position.set(0, 3.1, .02); hw.add(hb);
    ['car', 'light', 'chip', 'heavy'].forEach((k, i) => { const pp = screen(c, 1.7, 1.25, 340, 250, (q, w, h) => { q.fillStyle = ERA[k][1]; q.fillRect(0, 0, w, h); q.fillStyle = 'rgba(255,255,255,.12)'; q.fillRect(10, 10, w - 20, h - 80); TXT(q, ERA[k][0].slice(3), w / 2, h - 48, 26, '#fff'); TXT(q, '(연도가 지워졌어요)', w / 2, h - 18, 15, 'rgba(255,255,255,.7)'); q.font = '90px serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(ERA[k][0].slice(0, 2), w / 2, h / 2 - 30); }); pp.position.set(-3.45 + i * 2.3, 1.95, .03); hw.add(pp); hw.add(at(box(1.8, 1.35, .03, M(0x3e2723)), -3.45 + i * 2.3, 1.95, .01)); });
    hit(c, hw, 9, 1.6, .2, 0, 1.95, .1); obj('history', hw, [-1.2, -28.0], '우리 경제가 걸어온 길', 2.2);
    const cs = new THREE.Group(); cs.position.set(0, 0, -28.2); P.add(cs); cs.add(at(box(1.2, .9, .7, M(0x5d4037, { r: .6 })), 0, .45, 0)); const cg = new THREE.MeshStandardMaterial({ color: 0xd0e4f0, roughness: .05, transparent: true, opacity: .2, depthWrite: false }); r.caseLid = new THREE.Group(); r.caseLid.position.set(0, .9, -.35); cs.add(r.caseLid); r.caseLid.add(at(box(1.16, .5, .66, cg), 0, .25, .35));
    r.spike = at(box(.5, .05, .05, M(0xd4af37, { m: .7, r: .3 })), 0, .95, 0); cs.add(r.spike); cs.add(at(box(.08, .07, .07, M(0xd4af37, { m: .7, r: .3 })), -.26, .96, 0)); const csl = label(c, 1.1, .14, '달무리역 개통 기념 · 1984', '#3e2723', '#ffe0b2', 13); csl.position.set(0, .7, .36); cs.add(csl); col(0, -28.2, .75); obj('case', cs, [0, -27.0], '개통 기념 진열장', 1.6);
    /* 자판기 · 비상 전화 · 시계 · 벽화 · 의자 */
    const vd = new THREE.Group(); vd.position.set(2.85, 0, -20); vd.rotation.y = Math.PI / 2; P.add(vd); vd.add(at(box(1.0, 1.8, .7, M(0xc62828, { r: .5 })), 0, .9, 0)); const vs = screen(c, .8, .9, 160, 180, (q, w, h) => { q.fillStyle = '#e3f2fd'; q.fillRect(0, 0, w, h); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { q.fillStyle = ['#ff7043', '#ffd54f', '#66bb6a', '#42a5f5'][j]; q.fillRect(12 + i * 48, 14 + j * 40, 34, 28); } TXT(q, '100원', w / 2, h - 8, 14, '#333'); }); vs.position.set(0, 1.15, .36); vd.add(vs); col(2.85, -20, .55); obj('vending', vd, [3.9, -20], '1991년 자판기', 1.6);
    const ep = new THREE.Group(); ep.position.set(3.1, 0, -2.69); P.add(ep); ep.add(at(box(.3, .45, .12, M(0xff9800, { r: .5 })), 0, 1.4, 0)); ep.add(at(box(.08, .2, .06, M(0x212121)), -.07, 1.42, .08)); obj('ephone', ep, [3.4, -1.6], '비상 전화', 1.5);
    const ck = new THREE.Group(); ck.position.set(0, 3.45, -4); P.add(ck); for (const s of [-1, 1]) { const f = screen(c, .7, .7, 140, 140, (q, w, h) => { q.fillStyle = '#fafafa'; q.beginPath(); q.arc(70, 70, 66, 0, 7); q.fill(); q.strokeStyle = '#333'; q.lineWidth = 5; q.stroke(); for (let i = 0; i < 12; i++) { const an = i / 12 * Math.PI * 2; q.fillStyle = '#333'; q.fillRect(70 + Math.sin(an) * 54 - 2, 70 - Math.cos(an) * 54 - 2, 4, 4); } q.lineWidth = 6; q.beginPath(); q.moveTo(70, 70); q.lineTo(70, 26); q.stroke(); q.lineWidth = 4; q.beginPath(); q.moveTo(70, 70); q.lineTo(70, 16); q.stroke(); }, { transparent: true }); f.position.z = s * .03; if (s < 0) f.rotation.y = Math.PI; ck.add(f); } ck.add(at(cyl(.36, .36, .05, M(0x3e2723), 24), 0, 0, 0)).children; ck.children[ck.children.length - 1].rotation.x = Math.PI / 2; ck.add(at(box(.03, .5, .03, M(0x333333)), 0, .5, 0)); obj('clock', ck, [1.5, -4], '멈춘 시계', 3.2);
    const mu = new THREE.Group(); mu.position.set(9.52, 0, 9); mu.rotation.y = -Math.PI / 2; P.add(mu); const mm = screen(c, 5, 2.4, 750, 360, (q, w, h) => { const t = 20; for (let i = 0; i < w; i += t) for (let j = 0; j < h; j += t) { const dx = i - w * .32, dy = j - h * .42; const inMoon = dx * dx + dy * dy < 130 * 130; const rb = Math.hypot(i - w * .34, j - h * .52) < 70 || Math.hypot(i - w * .34, j - h * .3) < 34 || (Math.abs(i - w * .3) < 10 && j > h * .08 && j < h * .3) || (Math.abs(i - w * .38) < 10 && j > h * .06 && j < h * .3); const mortar = Math.abs(i - w * .62) < 60 && j > h * .58 && j < h * .85; let col2 = '#1a2448'; if (inMoon) col2 = '#f3d36b'; if (rb) col2 = '#fafafa'; if (mortar) col2 = '#8d6e63'; if (!inMoon && !rb && !mortar && ((i * 7 + j * 3) % 97 < 3)) col2 = '#fff59d'; q.fillStyle = col2; q.fillRect(i + 1, j + 1, t - 2, t - 2); } TXT(q, '달토끼 떡방아 · 1984', w * .75, h * .2, 26, '#ffe0b2'); q.strokeStyle = 'rgba(255,255,255,.25)'; q.lineWidth = 3; q.beginPath(); q.arc(w * .32, h * .42, 160, 0, 7); q.stroke(); }); mm.position.set(0, 1.9, .02); mu.add(mm); obj('mural', mu, [3.9, 9], '달토끼 타일 벽화', 6);
    const bn = new THREE.Group(); bn.position.set(-3.1, 0, 6); P.add(bn); hit(c, bn, .6, .8, 1.9, 0, .4, 0); obj('bench', bn, [-3.9, 7.0], '나무 의자', 1.4);
    for (const z of [-6, 6, 18]) for (const x of [-3.1, 3.1]) col(x, z, .55);
    const nt = new THREE.Group(); nt.position.set(-4.0, 0, -PHD + .5); P.add(nt); hit(c, nt, 1, 2, .3, 0, 1, 0); obj('ntunnel', nt, [-4.0, -28.6], '북쪽 터널', 2.4);
    /* 분필 화살표(기둥) */ const chalkM = (txt) => screen(c, .5, .5, 160, 160, (q, w, h) => { q.clearRect(0, 0, w, h); q.strokeStyle = 'rgba(255,255,255,.9)'; q.fillStyle = 'rgba(255,255,255,.9)'; q.lineWidth = 7; q.lineCap = 'round'; q.beginPath(); q.moveTo(80, 120); q.lineTo(80, 30); q.moveTo(50, 60); q.lineTo(80, 30); q.lineTo(110, 60); q.stroke(); q.font = 'bold 30px sans-serif'; q.textAlign = 'center'; q.fillText(txt, 80, 150); q.lineWidth = 5; q.beginPath(); q.arc(132, 26, 16, Math.PI * .5, Math.PI * 1.5); q.quadraticCurveTo(122, 26, 132, 42); q.stroke(); }, { transparent: true });
    for (const [x, z, t, ry] of [[3.1, 3, '창고', Math.PI], [-3.1, 9, '창고', Math.PI], [3.1, 15, '창고', Math.PI], [-3.1, -9, '대합실', 0], [3.1, -3, '대합실', 0]]) { const ch = chalkM(t); ch.position.set(x, 1.3, z + (ry ? .31 : -.31)); ch.rotation.y = ry; S.add(ch); }
    const chk = new THREE.Group(); chk.position.set(-3.1, 0, 9.31); P.add(chk); hit(c, chk, .62, .9, .1, 0, 1.3, 0); obj('chalk', chk, [-3.1, 10.4], '기둥의 분필 화살표', 1.5);
    /* 남쪽 끝: 궤도차 창고(철망 우리) · 캐비닛 · 하루 */
    const fenceT = c.ctex(128, 128, (q, w, h) => { q.clearRect(0, 0, w, h); q.strokeStyle = 'rgba(170,175,180,1)'; q.lineWidth = 3; for (let i = -128; i < 256; i += 16) { q.beginPath(); q.moveTo(i, 0); q.lineTo(i + 128, h); q.stroke(); q.beginPath(); q.moveTo(i + 128, 0); q.lineTo(i, h); q.stroke(); } }, [4, 1]); fenceT.colorSpace = THREE.NoColorSpace;
    const fm = new THREE.MeshStandardMaterial({ color: 0xb0b6bc, metalness: .6, roughness: .4, alphaMap: fenceT, transparent: true, alphaTest: .4, side: THREE.DoubleSide });
    const fpost = M(0x6d7782, { m: .5, r: .4 });
    const fenceSeg = (x0, z0, x1, z1, y0, y1) => { const L = Math.hypot(x1 - x0, z1 - z0); const p = new THREE.Mesh(new THREE.PlaneGeometry(L, y1 - y0), fm); p.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); p.rotation.y = Math.atan2(-(z1 - z0), x1 - x0); S.add(p); };
    fenceSeg(PE + .05, SHED.z0, PE + .05, SHED.gate - .6, 0, 2.6); fenceSeg(PE + .05, SHED.gate + .6, PE + .05, SHED.z1, 0, 2.6); fenceSeg(PE + .05, SHED.gate - .6, PE + .05, SHED.gate + .6, 2.2, 2.6); fenceSeg(PE, SHED.z0, SHED.x1, SHED.z0, RB, 2.6);
    for (const z of [SHED.z0, SHED.gate - .6, SHED.gate + .6, SHED.z1]) S.add(at(box(.08, 2.7, .08, fpost), PE + .05, 1.3, z)); for (const x of [7, SHED.x1]) S.add(at(box(.08, 3.8, .08, fpost), x, RB + 1.9, SHED.z0));
    r.gate = new THREE.Group(); r.gate.position.set(PE + .05, 0, SHED.gate - .6); P.add(r.gate); const gp = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 2.15), fm); gp.position.set(0, 1.08, .6); gp.rotation.y = Math.PI / 2; r.gate.add(gp); r.gate.add(at(box(.05, .05, 1.2, fpost), 0, 2.15, .6)); r.gate.add(at(box(.05, .05, 1.2, fpost), 0, .05, .6));
    r.lock = new THREE.Group(); r.lock.position.set(-.06, 1.1, .95); r.gate.add(r.lock); r.lock.add(at(box(.07, .16, .26, M(0xf2b705, { r: .5 })), 0, 0, 0)); r.bolt = cyl(.024, .024, .3, M(0x9e9e9e, { m: .7, r: .3 }), 10); r.bolt.rotation.x = Math.PI / 2; r.bolt.position.set(0, 0, .22); r.lock.add(r.bolt); r.lock.add(at(box(.05, .05, .05, M(0xe53935)), 0, 0, .37 - .15)); const ltl = label(c, .24, .06, '전자석 빗장', '#f2b705', '#222', 10); ltl.position.set(-.04, .12, 0); ltl.rotation.y = -Math.PI / 2; r.lock.add(ltl);
    const gl = label(c, 1.1, .2, '궤도차 창고 · 관계자 외 출입 금지', '#b3342a', '#fff', 12); gl.position.set(PE - .02, 2.4, SHED.gate); gl.rotation.y = -Math.PI / 2; S.add(gl);
    obj('gate', r.gate, [3.9, SHED.gate], '궤도차 창고 문', 1.5);
    /* 창고 안 계단(선로로) */ for (let i = 0; i < 4; i++) S.add(at(box(.9, .06, .35, M(0x8d8d8d, { m: .4 })), PE + .5 + i * .25, -.28 * (i + 1), SHED.gate + .2));
    const hc = handcar(c); hc.g.position.set(TX, RB + .16, 27.2); P.add(hc.g); r.hc = hc; const hcH = new THREE.Group(); hcH.position.set(TX, RB, 27.2); P.add(hcH); hit(c, hcH, 2.4, 2.4, 2.8, 0, 1.2, 0); obj('handcar', hcH, [3.9, 25.6], '손잡이 궤도차 ‘달무리 2호’', 3.0);
    /* 선로 바닥: 하루가 떨어뜨린 손전등 */ r.key = new THREE.Group(); r.key.position.set(KEY_P.x, RB + .2, KEY_P.z); r.key.rotation.y = .6; P.add(r.key); const ft = cyl(.035, .03, .2, M(0xf48fb1, { r: .5 }), 10); ft.rotation.z = Math.PI / 2; r.key.add(ft); const fl = cyl(.045, .045, .03, M(0xe0f7fa, { m: .3, r: .1 }), 10); fl.rotation.z = Math.PI / 2; fl.position.x = .11; r.key.add(fl);
    r.glint = sprite(c, glowTex(c, '255,236,150'), .5, .9); r.glint.position.set(KEY_P.x, RB + .3, KEY_P.z); r.glint.visible = false; P.add(r.glint);
    const pit = new THREE.Group(); pit.position.set(KEY_P.x, RB, KEY_P.z); P.add(pit); hit(c, pit, 2.4, 1.2, 2.4, 0, .6, 0); obj('pit', pit, [3.9, KEY_P.z], '선로 바닥', 2.6);
    r.mag = new THREE.Group(); r.mag.visible = false; P.add(r.mag); r.mag.add(at(box(.36, .06, .06, M(0xd4af37, { m: .7, r: .3 })), 0, 0, 0)); r.mag.add(at(cyl(.05, .05, .24, M(0xb7410e, { m: .5, r: .4 }), 12), 0, 0, 0)).children; r.mag.children[1].rotation.z = Math.PI / 2; r.magLine = at(box(.008, 1, .008, M(0x222222)), 0, .5, 0); r.mag.add(r.magLine);
    const cab = new THREE.Group(); cab.position.set(3.4, 0, 27.6); P.add(cab); cab.add(at(box(1.4, 2.1, .7, M(0x6d7d5a, { r: .7, m: .2 })), 0, 1.05, 0)); cab.add(at(box(.02, 1.8, .02, M(0x333333)), 0, 1.05, .36)); const cbl = label(c, 1.1, .16, '보선 장비함', '#6d7d5a', '#fff', 13); cbl.position.set(0, 1.9, .36); cab.add(cbl); col(3.4, 27.6, .75);
    r.haru = person(c, { top: 0xf5f5f5, bot: 0x37474f, hair: 0x1c1815, bob: true, shoe: 0xffffff }); r.haru.g.position.set(HARU_HIDE.x, 0, HARU_HIDE.z + .4); r.haru.inner.scale.set(1, .62, 1); r.haru.g.rotation.y = Math.PI; P.add(r.haru.g);
    r.scarf = at(cyl(.2, .2, .1, M(0xf48fb1, { r: .8 }), 14), 0, 1.38, 0); r.haru.inner.add(r.scarf);
    const cn = new THREE.Group(); cn.position.set(3.6, 0, 29.0); P.add(cn); hit(c, cn, 2.2, 1.6, 1.4, 0, .8, 0); obj('corner', cn, [2.3, 28.9], '캐비닛 뒤 깜깜한 구석', 2.2);
    /* ---------- 탈출: 터널 → 철교 → 은하수역 ---------- */
    r.X = buildRide(c); r.X.g.visible = false; P.add(r.X.g);
    r.fade = fader(c); P.add(r.fade);
    r.tEnds = ps.R.tEnds; P.add(flatten(c, S, [ps.R.tEnds]));
    return r;
  },
  objects: {
    traindoor(a) { a.goRoom(0); },
    stairs(a) { a.goRoom(2); },
    history(a) { a.look('🖼️ 우리 경제가 걸어온 길', historyHTML(), 'n_history'); a.done('history'); },
    case(a) { if (a.flag('caseOpen')) { if (!a.flag('spikeTaken')) { a.setFlag('spikeTaken'); a.refs.spike.visible = false; return a.give('spike', '달무리역 개통 때 박은 기념 선로 못. 금빛 칠 아래는 쇠예요!'); } return a.look('🗄️ 개통 기념 진열장', '<p>진열장이 비었어요. 명판: “1984. 12. 21. 동짓날, 마지막 선로 못을 박아 달무리역이 문을 열다.”</p>'); }
      a.lock({ type: 'order', title: '🗄️ 개통 기념 진열장', intro: '<p>“우리 경제가 걸어온 길 — 포스터를 <b>시간이 흐른 차례대로</b> 누르면 진열장이 열립니다.”</p>', items: Object.keys(ERA).map(k => ({ k, n: ERA[k][0].slice(3), svg: eraIcon(k) })), order: ['light', 'heavy', 'car', 'chip'], ok: '딸깍! 유리 뚜껑이 열렸어요.',
        onSolve: () => { a.setFlag('caseOpen'); a.done('case'); setTimeout(() => { a.setFlag('spikeTaken'); a.refs.spike.visible = false; a.give('spike', '달무리역 개통 때 박은 기념 선로 못. 금빛 칠 아래는 쇠예요!'); }, 1300); } }); },
    pit(a, used) {
      if (used === 'torch' || a.sel === 'torch') { a.setFlag('torchSeen'); a.done('pit'); return a.look('🔦 선로 바닥', '<p>손전등으로 비추자 레일 사이에서 무언가 <b>반짝!</b> 분홍색 작은 손전등이 깨진 채 떨어져 있어요. 손잡이에 <b>반달 ☾ 스티커</b>.</p><p>아까 쨍그랑— 하던 소리가 이거였나 봐요. 선로에는 <b>절대</b> 내려가면 안 돼요(비상 용품함 안내문). 이 손전등 주인은 어디로 갔을까?</p>', 'n_pit'); }
      if (used) return a.wrongItem();
      a.look('🛤️ 선로 바닥', '<p>승강장 아래 선로 바닥이 너무 깜깜해서 아무것도 안 보여요. 불빛이 있으면 좋겠어요.</p>'); },
    gate(a, used) { const R = a.refs; if (a.flag('gateOpen')) return a.look('🚪 궤도차 창고', '<p>문이 열려 있어요. 작은 계단으로 내려가면 손잡이 궤도차 ‘달무리 2호’가 있어요.</p>');
      if (R.latchT !== undefined) return;
      if (used === 'magnet') { if (!a.flag('latchSeen')) return a.toast('빗장 상자 쪽이 깜깜해서 어디에 어떻게 대야 할지 모르겠어요. 손전등으로 먼저 비춰 봐요.', 2800);
        return a.lock({ type: 'dial', title: '🧲 전자석 빗장 열기', intro: `${magnetSVG()}<p>빗장 상자 옆에 전자석을 대요. 녹슨 빗장을 끌어당길 만큼 <b>가장 세게</b> 만들고, 빗장 끝의 <b>N극 자석</b>을 밀어내지 말고 <b>끌어당기도록</b> 전자석 끝의 극을 맞춰요.</p>`, wheels: [['감은 횟수 50번', '감은 횟수 100번', '감은 횟수 200번'], ['건전지 1개', '건전지 2개 병렬', '건전지 2개 직렬'], ['빗장 쪽 끝: N극', '빗장 쪽 끝: S극']], answer: ['감은 횟수 200번', '건전지 2개 직렬', '빗장 쪽 끝: S극'], no: '덜컹… 빗장이 꿈쩍도 안 하거나 오히려 밀려 들어가요. 가장 센 전자석으로, 빗장 끝 N극을 끌어당기려면 어느 극?',
          ok: '척! 빗장이 전자석에 끌려 쏙 빠졌어요!', onSolve: () => { a.done('gate'); R.latchT = 0; } }); }
      if (used && used !== 'torch') return a.wrongItem();
      if (used === 'torch' || a.sel === 'torch') { a.setFlag('latchSeen'); return a.look('🔦 전자석 빗장 상자', '<p>노란 상자 옆 금속판: “<b>전자석 빗장</b>(1984) — 역무실 단추를 누르면 전자석이 빗장을 끌어당겨 열려요. 빗장 끝은 <b>N극 영구 자석</b>. 정전 때는 전자석을 따로 만들어 이 자리에 대고 빗장을 끌어당기세요.”</p><p>열쇠 구멍은 없어요. 단전 중이라 역무실 단추도 안 될 거예요.</p>', 'n_latch'); }
      a.look('🚪 궤도차 창고 문', '<p>철망 우리 안에 빨간 <b>손잡이 궤도차</b>가 서 있어요. 문에는 열쇠 구멍이 없고 노란 <b>빗장 상자</b>만 붙어 있어요. 옆의 작은 금속판은 너무 어두워 글씨가 안 보여요.</p>'); },
    corner(a, used) { const R = a.refs;
      if (a.flag('friends')) return a.look('🤍 하루', '<p>하루가 팥죽 보온병을 두 손으로 감싸 쥐고 웃어요. “궤도차는 두 사람이 번갈아 눌러야 움직인대. 같이 가자!”</p>');
      if (used === 'patjuk') { a.take('patjuk'); a.setFlag('friends'); a.done('corner'); R.hT = 0;
        return setTimeout(() => a.look('🤍 하얀 아이의 정체', '<p>“…하루야, 나야. 팥죽 먹을래? 할머니가 친구랑 나눠 먹으래.”</p><p>캐비닛 뒤에서 하얀 패딩이 천천히 일어나요. 반달 머리핀, 분홍 목도리, 눈물 자국. <b>하루</b>예요!</p><p>“너였어…? 나는 네가 <b>검은 그림자 유령</b>인 줄 알았어. 1호차에서 먼저 깨서 대합실까지 갔다 왔는데, 열차 불이 번쩍 하더니 창 안에 검은 게 벌떡 일어나잖아. 너무 놀라서 손전등을 떨어뜨리고(쨍그랑!) 여기 숨었어. 창고 문은 전자석 빗장이라 혼자서는 못 열고….”</p><p>“기둥의 분필 화살표는 길을 잃지 않으려고 내가 그린 거야. 반달은… 우리 졸업 공연 노래 ‘반달’.” 하루가 팥죽을 후후 불며 말해요. “아까는 미안해. 네 말도 맞았어.” “아니, 내가 미안. 그 노래, 같이 하자.”</p><p>하얀 아이 유령은 <b>하루</b>, 검은 그림자 유령은 바로 <b>나</b>였어요!</p>', 'n_haru'), 600); }
      if (used && used !== 'torch') return a.wrongItem();
      const knows = a.flag('harunote') || a.flag('cctv');
      a.look('🌑 캐비닛 뒤 깜깜한 구석', `<p>깜깜한 구석에서 하얀 것이 움찔…! 다가가자 떨리는 목소리가 들려요. “<b>오, 오지 마! 검은 유령!</b>”</p><p>${knows ? '이 목소리… 반달 그림… 혹시 <b>하루</b>? 하루는 겁이 나면 아무 말도 안 들어요. 따뜻한 걸 건네며 말을 걸어 볼까?' : '유령이… 나더러 유령이래요?? 하얀 아이는 꼭꼭 숨어서 나오지 않아요.'}</p>`); a.setFlag('heardHaru'); },
    handcar(a) { if (!a.flag('gateOpen')) return a.look('🚃 손잡이 궤도차', '<p>철망 너머 빨간 궤도차. 가운데 시소 같은 손잡이가 있고 이름판에 ‘달무리 2호 · 1984’. 창고 문이 잠겨 있어요.</p>');
      if (a.flag('ride')) return;
      if (!a.flag('friends')) return a.toast('손잡이를 눌러 봤지만 꿈쩍도 안 해요. 이건 <b>두 사람</b>이 번갈아 눌러야 움직이는 궤도차예요.', 3000);
      a.lock({ type: 'quiz', title: '🚃 출발 전 안전 점검 (궤도차 안내서)', intro: '<p>하루와 함께 안내서를 펼쳐 하나씩 확인해요.</p>', qs: [
        ['① “만약 전차선에 전기가 흐르면 → 절대 출발하지 않는다. 아니면 → 출발해도 된다.” 역무실 표시판은 “00:00~04:00 전차선 단전(작업 중)”, 지금은 0시 40분. 우리는?', ['출발해도 된다', '절대 출발하지 않는다', '전기가 다시 들어올 때까지 기다린다'], 0],
        ['② 안내서 선로도의 축척은 1 : 20000. 달무리역에서 은하수역까지 지도에서 7 cm예요. 실제 거리는?', ['140 m', '1.4 km', '14 km'], 1],
        ['③ 궤도차를 움직이는 방법은?', ['한 사람이 손잡이를 아주 세게 누른다', '마주 보고 “하나(내가)·둘(하루가)”를 번갈아 누르기를 정지 표지가 보일 때까지 되풀이한다', '둘이 같은 쪽 손잡이를 동시에 누른다'], 1],
        ['④ 달리는 동안 지킬 것은?', ['몸을 밖으로 내밀어 앞을 본다', '손잡이를 꼭 잡고, 정지 표지가 보이면 브레이크를 당긴다', '터널에서는 앞등을 끈다'], 1],
      ], ok: '점검 끝! 하루와 눈이 마주쳤어요. “하나, 둘!”', onSolve: () => { a.setFlag('ride'); a.done('handcar'); if (a.has('torch')) a.take('torch'); } }); },
    chalk(a) { a.look('✏️ 기둥의 분필 화살표', '<p>기둥마다 하얀 분필로 그린 화살표. 남쪽을 가리키며 “<b>창고</b>”, 북쪽을 가리키며 “<b>대합실</b>”. 화살표 끝마다 작은 <b>반달 ☾</b>이 그려져 있어요.</p><p>1호차 창에 있던 반달과 똑같아요. 유령이… 길 표시를 해 두었나?</p>', 'n_chalk'); a.done('chalk'); },
    bench(a) { a.look('🪑 나무 의자', '<p>먼지가 뽀얗게 앉은 초록 나무 의자. 누가 앉았던 자국이 하나 있어요. 작은 엉덩이 자국…</p>'); },
    vending(a) { a.look('🥤 1991년 자판기', '<p>“모든 음료 100원”. 전기가 끊겨 불이 꺼졌어요.</p>'); },
    ephone(a) { a.look('☎️ 비상 전화', '<p>수화기를 들어 봤지만 아무 소리도 안 나요. 1991년에 선이 끊겼대요.</p>'); },
    mural(a) { a.look('🐇 달토끼 타일 벽화', '<p>선로 건너편 벽에 작은 타일로 만든 큰 그림. 둥근 달에서 하얀 토끼가 떡방아를 찧어요. 달 둘레에 희미한 동그라미 고리.</p><p class="small">“달무리역” — 달 둘레에 생기는 둥근 빛 고리 ‘달무리’에서 따온 이름이래요.</p>'); },
    clock(a) { a.look('🕛 멈춘 시계', '<p>바늘이 <b>12시</b>에 멈춰 있어요. 역이 문을 닫던 1991년 동짓날 밤 자정이래요.</p>'); },
    ntunnel(a) { a.look('🚇 북쪽 터널', '<p>장미역 쪽 터널이에요. 깜깜하고 바람 소리만 웅웅. 걸어서 가는 건 너무 위험해요.</p>'); },
  },
  onFrame(dt, tt, a) {
    const r = a.refs; if (!r || !r.P) return; const THREE = a.THREE, C = r.camR;
    if (!a.flag('ride') && C && C.far !== 120) { C.far = 120; C.updateProjectionMatrix(); }
    r.tubes.forEach((t, i) => { if (i % 7 === 3) t.material.emissiveIntensity = Math.sin(tt * 17 + i) > .8 ? .2 : 1.2; }); r.pl[1].intensity = 20 * (Math.sin(tt * 9) > .93 ? .5 : 1);
    /* 열차 문 */ if (a.flag('myDoorOpen') && r.myDoor) r.myDoor.panels.forEach(pp => pp.p.position.z = pp.z + pp.k * .62);
    /* 진열장 · 선로의 손전등 반짝 */ r.caseLid.rotation.x = a.flag('caseOpen') ? -1.2 : 0;
    const near = C && Math.hypot(C.position.x - KEY_P.x, C.position.z - KEY_P.z) < 7;
    r.glint.visible = (a.sel === 'torch' || a.flag('torchSeen')) && near; if (r.glint.visible) r.glint.material.opacity = .5 + .4 * Math.abs(Math.sin(tt * 4));
    /* 전자석 빗장 연출 */ if (r.latchT !== undefined && !a.flag('gateOpen')) { r.latchT += dt; const t = r.latchT; r.mag.visible = true; r.magLine.visible = false; r.mag.position.set(PE - .3 + .12 * sm(t, 0, .5), 1.1, SHED.gate + .35); r.bolt.position.z = .22 - .2 * sm(t, .6, 1.3);
      if (t > 1.9) { r.latchT = undefined; r.mag.visible = false; a.take('magnet'); a.setFlag('gateOpen'); a.good(); a.toast('딸깍! 빗장이 빠지고 철망 문이 끼이익 열렸어요.', 2400); if (!a.flag('friends')) setTimeout(() => a.toast('그때 캐비닛 뒤 깜깜한 구석에서 떨리는 목소리… “누, 누구야…? 검은 그림자 유령…?”', 3800), 2600); } }
    /* 창고 문 */ r.gate.rotation.y = a.flag('gateOpen') ? -1.6 * Math.min(1, (r.gO = (r.gO || 0) + dt)) : 0; if (a.flag('gateOpen')) r.bolt.position.z = .02;
    /* 하루 */ const h = r.haru;
    if (!a.flag('friends')) { h.g.position.set(HARU_HIDE.x, 0, HARU_HIDE.z + .4); h.inner.scale.set(1, .62, 1); h.g.rotation.y = Math.PI + Math.sin(tt * .7) * .2; }
    else if (!a.flag('ride')) { if (r.hT === undefined) r.hT = 9; r.hT += dt; const u = sm(r.hT, 1, 4); h.inner.scale.set(1, .62 + .38 * sm(r.hT, 0, .8), 1); const p0 = [HARU_HIDE.x, HARU_HIDE.z + .4], p1 = [4.1, SHED.gate + 1.4]; h.g.position.set(p0[0] + (p1[0] - p0[0]) * u, 0, p0[1] + (p1[1] - p0[1]) * u); h.g.rotation.y = u > 0 && u < 1 ? Math.atan2(p1[0] - p0[0], p1[1] - p0[1]) : (C ? Math.atan2(C.position.x - h.g.position.x, C.position.z - h.g.position.z) : 0); const sw = u > 0 && u < 1 ? Math.sin(tt * 10) * .6 : 0; h.arms[0].rotation.x = sw; h.arms[1].rotation.x = -sw; }
    /* 타고 가기 */ if (a.flag('ride')) rideFrame(dt, tt, a, r);
  },
};


/* ===== 탈출: 손잡이 궤도차 ‘달무리 2호’ — 달무리 터널 → 강 위 철교(달무리·첫눈) → 은하수역 ===== */
const BX = 17.6, BY = RB + 4.1, BZ0 = 130, BZ1 = 300, WATER = -8, GND = -1, STOP_Z = 340, PLAT_Y = BY + 1.0;
const MOON = { az: .95, el: .36, D: 420 };
const RIDE_P = [[TX, 0, 27.2], [TX, 0, 40], [7.6, .3, 58], [10.6, 1.4, 76], [14.2, 2.8, 92], [16.8, 3.8, 106], [BX, 4.1, 120], [BX, 4.1, BZ0], [BX, 4.1, BZ1], [BX, 4.1, 358]];
function moonDir(THREE) { return new THREE.Vector3(Math.sin(MOON.az) * Math.cos(MOON.el), Math.sin(MOON.el), Math.cos(MOON.az) * Math.cos(MOON.el)); }
function rideAt(X, s) { const u = clamp(s / X.L, 0, 1); const p = X.curve.getPointAt(u), t = X.curve.getTangentAt(u); const h = Math.hypot(t.x, t.z) || 1; return { p, t, lx: t.z / h, lz: -t.x / h, yaw: Math.atan2(t.x, t.z), pitch: Math.atan2(t.y, h) }; }
function rideSAtZ(X, z) { let lo = 0, hi = X.L; for (let i = 0; i < 44; i++) { const m = (lo + hi) / 2; if (X.curve.getPointAt(m / X.L).z < z) lo = m; else hi = m; } return lo; }
/* 길을 따라 늘인 띠(단면에서 (o0,y0) → (o1,y1)) */
function rideRibbon(THREE, X, s0, s1, ds, o0, o1, y0, y1, vr, mat) {
  const n = Math.max(2, Math.ceil((s1 - s0) / ds) + 1), pos = new Float32Array(n * 6), uv = new Float32Array(n * 4), idx = [];
  for (let i = 0; i < n; i++) { const s = s0 + (s1 - s0) * i / (n - 1), F = rideAt(X, s), p = F.p;
    pos.set([p.x + F.lx * o0, p.y + y0, p.z + F.lz * o0, p.x + F.lx * o1, p.y + y1, p.z + F.lz * o1], i * 6); uv.set([0, s / vr, 1, s / vr], i * 4);
    if (i) { const a = (i - 1) * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return new THREE.Mesh(g, mat);
}
function windowTex(c) { return c.ctex(256, 256, (q, w, h) => { q.fillStyle = '#0e121a'; q.fillRect(0, 0, w, h); const cw = w / 8, ch = h / 8; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const v = rr(); q.fillStyle = v < .33 ? ['#ffd27a', '#ffe7b0', '#fff2d0', '#bcd8ff'][(rr() * 4) | 0] : (v < .5 ? '#2a2f3a' : '#171c26'); q.fillRect(i * cw + cw * .18, j * ch + ch * .25, cw * .64, ch * .5); } }); }
function bldGeo(THREE, w, h, d) { const g = new THREE.BoxGeometry(w, h, d); const uv = g.attributes.uv; for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; if (f === 2 || f === 3) { uv.setXY(i, .01, .01); continue; } const span = f < 2 ? d : w; uv.setXY(i, uv.getX(i) * span / 16, uv.getY(i) * h / 22.4); } return g; }
function nightSkyTex(c) { return c.ctex(1024, 512, (q, w, h) => { const g = q.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#02040c'); g.addColorStop(.3, '#060c22'); g.addColorStop(.44, '#111a3a'); g.addColorStop(.485, '#2e2a48'); g.addColorStop(.5, '#4f3c40'); g.addColorStop(.52, '#0b0b10'); g.addColorStop(1, '#050507'); q.fillStyle = g; q.fillRect(0, 0, w, h);
  for (let i = 0; i < 300; i++) { const y = rr() * h * .42; q.fillStyle = `rgba(255,255,240,${.12 + rr() * .55 * (1 - y / (h * .42)) ** .5})`; const z = rr() < .08 ? 2 : 1; q.fillRect(rr() * w, y, z, z); } }); }
function moonTex(c) { return c.ctex(256, 256, (q, w, h) => { const g = q.createRadialGradient(128, 128, 30, 128, 128, 128); g.addColorStop(0, 'rgba(255,250,225,.6)'); g.addColorStop(.35, 'rgba(255,245,215,.2)'); g.addColorStop(1, 'rgba(255,245,215,0)'); q.fillStyle = g; q.fillRect(0, 0, w, h); q.fillStyle = '#fffbe8'; q.beginPath(); q.arc(128, 128, 44, 0, 7); q.fill(); q.fillStyle = 'rgba(200,195,170,.6)'; for (const [x, y, r] of [[112, 112, 12], [140, 120, 9], [124, 146, 10], [146, 144, 6], [104, 136, 6]]) { q.beginPath(); q.arc(x, y, r, 0, 7); q.fill(); } }); }
function haloTex(c) { return c.ctex(512, 512, (q, w, h) => { const R = 218; const g = q.createRadialGradient(256, 256, R - 26, 256, 256, R + 38); g.addColorStop(0, 'rgba(255,160,120,0)'); g.addColorStop(.3, 'rgba(255,185,140,.5)'); g.addColorStop(.42, 'rgba(255,248,235,.72)'); g.addColorStop(.62, 'rgba(200,215,255,.3)'); g.addColorStop(1, 'rgba(160,180,255,0)'); q.fillStyle = g; q.beginPath(); q.arc(256, 256, R + 38, 0, Math.PI * 2); q.moveTo(256 + R - 26, 256); q.arc(256, 256, R - 26, 0, Math.PI * 2, true); q.fill();
  const g2 = q.createRadialGradient(256, 256, 0, 256, 256, R - 22); g2.addColorStop(0, 'rgba(200,210,240,.1)'); g2.addColorStop(1, 'rgba(200,210,240,.02)'); q.fillStyle = g2; q.beginPath(); q.arc(256, 256, R - 22, 0, 7); q.fill(); }); }
function glitterTex(c) { return c.ctex(128, 512, (q, w, h) => { q.clearRect(0, 0, w, h); for (let i = 0; i < 900; i++) { const y = rr() * h; const spread = 8 + 52 * (y / h); const x = w / 2 + (rr() + rr() + rr() - 1.5) * spread; const a = (.25 + rr() * .6) * Math.min(1, y / (h * .12)) * Math.min(1, (h - y) / (h * .3)); q.fillStyle = `rgba(255,240,205,${a})`; q.fillRect(x, y, 2 + rr() * 8, 1 + rr() * 1.5); } }); }
function bankReflTex(c) { return c.ctex(1024, 64, (q, w, h) => { q.clearRect(0, 0, w, h); for (let i = 0; i < 260; i++) { const x = rr() * w, L = h * (.3 + rr() * .7); const col = rr() < .8 ? '255,214,140' : '190,215,255'; const g = q.createLinearGradient(0, 0, 0, L); g.addColorStop(0, `rgba(${col},${.25 + rr() * .4})`); g.addColorStop(1, `rgba(${col},0)`); q.fillStyle = g; q.fillRect(x, 0, 1 + rr() * 3, L); } }); }

function buildRide(c) {
  const { THREE, M, box, cyl, sph, at } = c; SEED = 9123;
  const X = { g: new THREE.Group() }; const XS = new THREE.Group(); X.g.add(XS);
  X.curve = new THREE.CatmullRomCurve3(RIDE_P.map(([x, y, z]) => new THREE.Vector3(x, RB + y, z)), false, 'centripetal'); X.curve.arcLengthDivisions = 2400; X.L = X.curve.getLength();
  X.s30 = rideSAtZ(X, 30.2); X.sPortal = rideSAtZ(X, 103.5); X.sB0 = rideSAtZ(X, BZ0); X.sB1 = rideSAtZ(X, BZ1); X.sStop = rideSAtZ(X, STOP_Z);
  X.lookK = s => sm(s, X.sB0 + 18, X.sB0 + 30) * (1 - sm(s, X.sB0 + 76, X.sB0 + 90));
  const sEnd = X.L - .5;
  /* 선로: 자갈 · 침목 · 레일 */
  const gv = c.ctex(128, 128, (q, w, h) => { q.fillStyle = '#3f3c39'; q.fillRect(0, 0, w, h); for (let i = 0; i < 1100; i++) { const v = 48 + rr() * 70 | 0; q.fillStyle = `rgb(${v},${v - 3},${v - 7})`; q.beginPath(); q.arc(rr() * w, rr() * h, 1 + rr() * 2.2, 0, 7); q.fill(); } }, [1, 1]);
  XS.add(rideRibbon(THREE, X, X.s30, sEnd, 1, -1.8, 1.8, -.05, -.05, 3.6, new THREE.MeshStandardMaterial({ map: gv, roughness: 1, side: THREE.DoubleSide })));
  XS.add(rideRibbon(THREE, X, X.s30, X.sPortal + 1, 1, -2.7, -1.8, -.12, -.05, 3, M(0x34312e, { r: 1, side: THREE.DoubleSide })));
  XS.add(rideRibbon(THREE, X, X.s30, X.sPortal + 1, 1, 1.8, 2.7, -.05, -.12, 3, M(0x34312e, { r: 1, side: THREE.DoubleSide })));
  const railTop = M(0xc4c8ce, { m: .85, r: .28, side: THREE.DoubleSide }), railSide = M(0x5b5450, { m: .4, r: .6, side: THREE.DoubleSide });
  for (const o of [-.75, .75]) { XS.add(rideRibbon(THREE, X, X.s30, sEnd, .8, o - .035, o + .035, .16, .16, 4, railTop)); XS.add(rideRibbon(THREE, X, X.s30, sEnd, .8, o - .035, o - .035, .02, .16, 4, railSide)); XS.add(rideRibbon(THREE, X, X.s30, sEnd, .8, o + .035, o + .035, .16, .02, 4, railSide)); }
  { const ns = Math.floor((sEnd - X.s30) / .7); const im = new THREE.InstancedMesh(new THREE.BoxGeometry(2.3, .1, .24), M(0x5e564e, { r: .9 }), ns); const d = new THREE.Object3D(); d.rotation.order = 'YXZ';
    for (let i = 0; i < ns; i++) { const F = rideAt(X, X.s30 + .3 + i * .7); d.position.set(F.p.x, F.p.y - .02, F.p.z); d.rotation.set(-F.pitch, F.yaw, 0); d.updateMatrix(); im.setMatrixAt(i, d.matrix); } X.g.add(im); }
  /* 전차선(단전 중) */ { const pts = []; for (let s = X.s30; s <= sEnd; s += 2) { const F = rideAt(X, s); pts.push(F.p.x, F.p.y + 3.4 + .9 * sm(s, X.sPortal, X.sPortal + 12), F.p.z); } const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); X.g.add(new THREE.Line(lg, new THREE.LineBasicMaterial({ color: 0x2a2a2a }))); }
  /* 터널(관 모양, 안쪽 면) */
  { const tp = []; for (let s = X.s30 - .4; s <= X.sPortal + 1.2; s += 2) { const F = rideAt(X, s); tp.push(new THREE.Vector3(F.p.x, F.p.y + 1.2, F.p.z)); } const tc = new THREE.CatmullRomCurve3(tp); const tl = tc.getLength();
    const tt = c.ctex(256, 256, (q, w, h) => { q.fillStyle = '#58554f'; q.fillRect(0, 0, w, h); for (let i = 0; i < 1500; i++) { const v = 66 + rr() * 44 | 0; q.fillStyle = `rgba(${v},${v - 2},${v - 6},.5)`; q.fillRect(rr() * w, rr() * h, 2, 2); } q.fillStyle = '#2a2826'; q.fillRect(0, 0, 6, h); for (const y of [.2, .235, .76]) { q.fillStyle = '#1b1a18'; q.fillRect(0, y * h, w, 5); } q.fillStyle = 'rgba(30,28,25,.3)'; for (let i = 0; i < 7; i++) q.fillRect(rr() * w, h * .55, 3, h * .45); }, [Math.round(tl / 2.6), 1]);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(tc, Math.round(tl / 1.2), 2.7, 18, false), new THREE.MeshStandardMaterial({ map: tt, roughness: .95, side: THREE.BackSide })); XS.add(tube);
    /* 벽 등(번갈아) + 빛 번짐 */ const lampM = M(0xffffff, { e: 0xffd8a0, ei: 2.2 }), gl = glowTex(c, '255,214,150'); let k = 0;
    for (let s = X.s30 + 6; s < X.sPortal - 3; s += 8, k++) { const F = rideAt(X, s); const sd = k % 2 ? 1 : -1; const p = new THREE.Vector3(F.p.x + F.lx * 2.45 * sd, F.p.y + 2.0, F.p.z + F.lz * 2.45 * sd); const lb = at(box(.12, .12, .7, lampM), p.x, p.y, p.z); lb.rotation.y = F.yaw; XS.add(lb); const sp = sprite(c, gl, 1.6, .55); sp.position.copy(p); X.g.add(sp); }
    /* 표지판 */ const sign = (s, side, w, h, draw) => { const F = rideAt(X, s); const m = screen(c, w, h, Math.round(256 * w / h), 256, draw); m.position.set(F.p.x + F.lx * 2.3 * side, F.p.y + 2.1, F.p.z + F.lz * 2.3 * side); m.rotation.y = F.yaw + Math.PI + side * .55; XS.add(m); };
    sign(X.s30 + 10, 1, 1.4, .7, (q, w, h) => { q.fillStyle = '#f2b705'; q.fillRect(0, 0, w, h); q.strokeStyle = '#222'; q.lineWidth = 10; q.strokeRect(6, 6, w - 12, h - 12); TXT(q, '⚡ 전차선 단전', w / 2, h * .36, 60, '#222'); TXT(q, '00:00 ~ 04:00 작업 중', w / 2, h * .72, 40, '#222'); });
    sign(X.s30 + 30, -1, 1.2, .5, (q, w, h) => { q.fillStyle = '#1b8f3a'; q.fillRect(0, 0, w, h); TXT(q, '비상구 ◀ 달무리역', w / 2, h / 2, 58, '#fff'); });
    sign(X.sPortal - 9, 1, 1.4, .6, (q, w, h) => { q.fillStyle = '#fafafa'; q.fillRect(0, 0, w, h); q.strokeStyle = '#b3342a'; q.lineWidth = 12; q.strokeRect(6, 6, w - 12, h - 12); TXT(q, '철교 · 바람 주의', w / 2, h / 2, 64, '#b3342a'); });
    /* 터널 입구(바깥) */ const F = rideAt(X, X.sPortal + .6); const pg = new THREE.Group(); pg.position.set(F.p.x, F.p.y, F.p.z); pg.rotation.y = F.yaw; XS.add(pg); const cm = M(0x8d8a84, { r: .9 });
    for (const s of [-1, 1]) pg.add(at(box(1.6, 5.4, 1.2, cm), s * 3.5, 1.6, 0)); pg.add(at(box(8.6, 1.6, 1.2, cm), 0, 4.7, 0)); const pl = label(c, 3, .5, '달무리 터널 · 1984', '#5d5a55', '#f4efe2', 15); pl.position.set(0, 4.7, .62); pg.add(pl);
    for (const s of [-1, 1]) { const wg = at(box(.6, 3.2, 9, cm), s * 4.6, .4, -4.5); wg.rotation.y = s * .5; pg.add(wg); } }
  /* 언덕(터널을 품은) */ { const hm = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 20), new THREE.MeshStandardMaterial({ color: 0x1b2420, roughness: 1, flatShading: true })); hm.scale.set(110, 28, 75); hm.position.set(0, -10, 44); XS.add(hm); }
  /* 땅 · 강 · 강둑 */
  const gm = M(0x15171b, { r: 1 });
  const flat = (x0, x1, z0, z1, y, m) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), m); p.rotation.x = -Math.PI / 2; p.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); XS.add(p); };
  flat(-900, -25, -400, 128, GND, gm); flat(45, 900, -400, 128, GND, gm); flat(-25, 45, 104, 128, GND, gm); flat(-900, 900, 302, 1000, GND, gm);
  for (const [z0, z1, y0, y1] of [[128, 134, GND, WATER], [296, 302, WATER, GND]]) { const L = Math.hypot(z1 - z0, y1 - y0); const p = new THREE.Mesh(new THREE.PlaneGeometry(1800, L), M(0x23262a, { r: 1 })); p.rotation.x = Math.atan2(-(z1 - z0), -(y1 - y0)); p.position.set(0, (y0 + y1) / 2, (z0 + z1) / 2); XS.add(p); }
  X.water = new THREE.Mesh(new THREE.PlaneGeometry(2000, 180), new THREE.MeshStandardMaterial({ color: 0x0a1526, roughness: .3, metalness: .5, emissive: 0x081428, emissiveIntensity: .6 })); X.water.rotation.x = -Math.PI / 2; X.water.position.set(0, WATER, 215); X.g.add(X.water);
  { const rt = bankReflTex(c); rt.wrapS = THREE.RepeatWrapping; rt.repeat.set(3, 1); for (const [z, flip] of [[138, false], [292, true]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(1800, 22), new THREE.MeshBasicMaterial({ map: rt, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); p.rotation.x = -Math.PI / 2; if (flip) p.rotation.z = Math.PI; p.position.set(0, WATER + .05, z + (flip ? -11 : 11)); X.g.add(p); } }
  /* 철교(아래쪽 상자 거더 · 난간 · 가로등 · 전차선 기둥) */
  const con = M(0x6f6c68, { r: .9 }), dk = M(0x2e3236, { r: .7, m: .3 }), blueLED = M(0xffffff, { e: 0x5ab0ff, ei: 1.6 });
  XS.add(at(box(6.6, 2.2, BZ1 - BZ0, con), BX, BY - .1 - 1.1, (BZ0 + BZ1) / 2)); XS.add(at(box(6.7, .14, BZ1 - BZ0, blueLED), BX, BY - 1.9, (BZ0 + BZ1) / 2));
  for (const s of [-1, 1]) { XS.add(at(box(.22, .9, BZ1 - BZ0, M(0x9a958e, { r: .8 })), BX + s * 3.15, BY + .35, (BZ0 + BZ1) / 2)); XS.add(at(box(.3, .06, BZ1 - BZ0, dk), BX + s * 3.15, BY + .83, (BZ0 + BZ1) / 2)); }
  for (const z of [172.5, 215, 257.5]) { XS.add(at(cyl(1.7, 2.0, BY - 2.3 - WATER + 1, con, 16), BX, (BY - 2.3 + WATER - 1) / 2, z)); XS.add(at(box(7, 1.2, 4, con), BX, BY - 2.6, z)); }
  for (const z of [BZ0, BZ1]) XS.add(at(box(8, BY - GND, 6, con), BX, (BY + GND) / 2 - .2, z));
  const lampHead = M(0xffffff, { e: 0xffe2b0, ei: 2.5 }), gl2 = glowTex(c, '255,220,160'); X.bLamps = [];
  for (let z = BZ0 + 12; z < BZ1; z += 24) for (const s of [-1, 1]) { XS.add(at(cyl(.07, .1, 5.2, dk, 8), BX + s * 3.35, BY + 2.6, z)); XS.add(at(box(.7, .08, .2, dk), BX + s * 3.0, BY + 5.15, z)); XS.add(at(box(.36, .1, .22, lampHead), BX + s * 2.75, BY + 5.08, z)); const sp = sprite(c, gl2, 3.2, .5); sp.position.set(BX + s * 2.75, BY + 4.95, z); X.g.add(sp); }
  for (let z = BZ0 + 24; z < BZ1; z += 24) { XS.add(at(box(.18, 5.0, .18, dk), BX - 3.0, BY + 2.5, z)); XS.add(at(box(3.0, .1, .1, dk), BX - 1.5, BY + 4.8, z)); }
  /* 북쪽 고가(터널 입구 → 철교) */ for (let s = X.sPortal + 1.5; s < X.sB0; s += 4) { const F = rideAt(X, s); const b = at(box(5.6, 1.4, 4.2, con), F.p.x, F.p.y - .8, F.p.z); b.rotation.y = F.yaw; XS.add(b); }
  { const F = rideAt(X, (X.sPortal + X.sB0) / 2); XS.add(at(box(1.6, F.p.y - GND, 1.6, con), F.p.x, (F.p.y + GND) / 2 - .7, F.p.z)); }
  /* 남쪽 고가 + 은하수역(승강장 서쪽) */
  XS.add(at(box(12.6, 1.8, 60, con), BX - 2.4, BY - 1.0, 330)); for (let z = 306; z < 360; z += 13) for (const x of [12, 20]) XS.add(at(cyl(.6, .6, BY - 1.9 - GND, con, 10), x, (BY - 1.9 + GND) / 2, z));
  const plat = M(0xb9b4aa, { r: .8 }); XS.add(at(box(5.4, 1.0, 40, plat), BX - 5.3, BY + .5, 338)); XS.add(at(box(.36, .012, 40, M(0xf2c200, { r: .6 })), BX - 2.86, PLAT_Y + .006, 338));
  XS.add(at(box(12.4, .3, 40, M(0x40464d, { r: .6 })), BX - 2.6, PLAT_Y + 3.7, 338)); for (let z = 320; z <= 356; z += 9) XS.add(at(box(.3, 3.7, .3, M(0x8a9099, { m: .4, r: .4 })), BX - 7.4, PLAT_Y + 1.85, z));
  const panel = M(0xffffff, { e: 0xf4f8ff, ei: 1.4 }); for (const x of [BX - 5, BX - 1]) XS.add(at(box(.4, .05, 36, panel), x, PLAT_Y + 3.53, 338));
  XS.add(at(box(5.4, 2.2, .08, new THREE.MeshStandardMaterial({ color: 0xbfe0ff, transparent: true, opacity: .25, roughness: .1 })), BX - 5.3, PLAT_Y + 1.1, 357.9));
  XS.add(at(box(2.6, 1.2, .6, M(0xc62828, { r: .6 })), BX, BY + .6, 357.6)); XS.add(at(box(2.62, .2, .62, M(0xfafafa)), BX, BY + .9, 357.6));
  for (const z of [330, 347]) { const nb = nameBoard(c, 3.4, .85, '은하수역', 'Eunhasu · 2027년 봄 개통 예정', { left: '달무리', right: '샛별' }); nb.position.set(BX - 4.6, PLAT_Y + 2.7, z); nb.rotation.y = Math.PI / 2; XS.add(nb); XS.add(at(box(.06, .85, 3.4, M(0x333333)), BX - 4.64, PLAT_Y + 2.7, z)); }
  { const st = screen(c, .9, .9, 256, 256, (q, w, h) => { q.clearRect(0, 0, w, h); q.fillStyle = '#fff'; q.beginPath(); q.arc(128, 128, 124, 0, 7); q.fill(); q.fillStyle = '#d32f2f'; q.beginPath(); q.arc(128, 128, 110, 0, 7); q.fill(); TXT(q, '정지', 128, 120, 86, '#fff'); TXT(q, 'STOP', 128, 190, 38, '#fff'); }, { transparent: true }); st.position.set(BX - 2.95, PLAT_Y + 1.6, STOP_Z + 3); st.rotation.y = Math.PI; XS.add(st); XS.add(at(box(.06, 1.6, .06, M(0x999999, { m: .5 })), BX - 2.95, PLAT_Y + .8, STOP_Z + 3.04)); }
  /* 도시(창문 불빛) */
  { const wt = windowTex(c); wt.wrapS = wt.wrapT = THREE.RepeatWrapping; const bm = new THREE.MeshStandardMaterial({ color: 0x8d96a8, map: wt, emissive: 0xffffff, emissiveMap: wt, emissiveIntensity: .9, roughness: .9 }); const B = []; const tops = [];
    for (let x = -760; x < 760; x += 26 + rr() * 30) { if (x > -40 && x < 64) continue; B.push([x, 322 + rr() * 22, 18 + rr() * 30, 12 + rr() * 6, 18 + rr() * 40]); }
    for (let row = 0; row < 4; row++) for (let x = -780; x < 780; x += 30 + rr() * 32) { const z = 380 + row * 58 + rr() * 26; if (row === 0 && x > -30 && x < 60) continue; const tall = rr() < .35; B.push([x, z, tall ? 22 + rr() * 16 : 34 + rr() * 26, tall ? 22 + rr() * 10 : 12 + rr() * 4, tall ? 70 + rr() * 90 : 38 + rr() * 45]); }
    for (let row = 0; row < 3; row++) for (let x = -780; x < 780; x += 30 + rr() * 34) { if (Math.abs(x - 5) < 140) continue; const z = 112 - row * 52 - rr() * 18; B.push([x, z, 30 + rr() * 26, 12 + rr() * 5, 28 + rr() * 56]); }
    for (const [x, z, w, d, h] of B) { const m = new THREE.Mesh(bldGeo(THREE, w, h, d), bm); m.position.set(x, GND + h / 2, z); XS.add(m); if (h > 60) tops.push(x, GND + h + .6, z); }
    const tg = new THREE.BufferGeometry(); tg.setAttribute('position', new THREE.Float32BufferAttribute(tops, 3)); X.redTops = new THREE.Points(tg, new THREE.PointsMaterial({ color: 0xff3030, size: 3, map: glowTex(c, '255,255,255'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); X.g.add(X.redTops); }
  /* 멀리 다른 다리 둘 · 강변 가로등(점) */
  { const P2 = [], C2 = []; const add = (x, y, z, col) => { P2.push(x, y, z); C2.push(...col); };
    for (let x = -880; x < 880; x += 18) { add(x, GND + 4, 129, [1, .82, .55]); add(x + 9, GND + 4, 301, [1, .82, .55]); }
    for (const bx of [-260, 300]) { XS.add(at(box(14, 1.4, 176, M(0x2b2e33, { r: .8 })), bx, 4, 215)); for (let z = 140; z <= 290; z += 30) XS.add(at(cyl(2, 2, 12, M(0x2b2e33, { r: .8 }), 10), bx, -2, z)); for (let z = 130; z <= 300; z += 12) for (const s of [-1, 1]) add(bx + s * 7, 7.5, z, [1, .85, .6]);
      if (bx < 0) for (let z0 = 140; z0 < 290; z0 += 30) for (let i = 0; i <= 16; i++) for (const s of [-1, 1]) { const u = i / 16; add(bx + s * 7, 5 + 11 * Math.sin(Math.PI * u), z0 + 30 * u, [.45, .7, 1]); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P2, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C2, 3)); X.g.add(new THREE.Points(g, new THREE.PointsMaterial({ size: 2.6, map: glowTex(c, '255,255,255'), vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }))); }
  /* 달리는 자동차 불빛(강변 도로 · 다른 다리) */
  { X.cars = []; const lanes = [['x', 123, GND + .6, 1], ['x', 125.5, GND + .6, -1], ['x', 304, GND + .6, 1], ['x', 306.5, GND + .6, -1], ['z', -263, 5.2, 1], ['z', -257, 5.2, -1], ['z', 297, 5.2, 1], ['z', 303, 5.2, -1]];
    const P3 = [], C3 = []; for (const [ax, f, y, d] of lanes) { const n = ax === 'x' ? 30 : 9; for (let i = 0; i < n; i++) { const lo = ax === 'x' ? -880 : 130, hi = ax === 'x' ? 880 : 300; X.cars.push({ ax, f, y, v: d * (11 + rr() * 8), lo, hi, p: lo + rr() * (hi - lo) }); P3.push(0, 0, 0); const red = (d > 0) === (ax === 'x'); C3.push(...(red ? [1, .18, .12] : [1, .95, .8])); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P3, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C3, 3)); X.carPts = new THREE.Points(g, new THREE.PointsMaterial({ size: 1.8, map: glowTex(c, '255,255,255'), vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); X.carPts.frustumCulled = false; X.g.add(X.carPts); }
  /* 밤하늘 · 달 · 달무리 · 강물 위 달빛 길 · 눈 */
  X.sky = skySphere(c, nightSkyTex(c), 480); X.g.add(X.sky);
  X.moon = sprite(c, moonTex(c), 60, 1, false); X.moon.material.fog = false; X.moon.renderOrder = -1; X.g.add(X.moon);
  X.halo = sprite(c, haloTex(c), 398, .9); X.halo.renderOrder = -1; X.g.add(X.halo);
  { const gt = glitterTex(c); const p = new THREE.Mesh(new THREE.PlaneGeometry(40, 300), new THREE.MeshBasicMaterial({ map: gt, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); p.rotation.x = -Math.PI / 2; X.glit = new THREE.Group(); X.glit.add(p); X.g.add(X.glit); }
  { const N = 1500, sp = new Float32Array(N * 3); for (let i = 0; i < N; i++) { sp[i * 3] = (rr() - .5) * 60; sp[i * 3 + 1] = rr() * 20 - 6; sp[i * 3 + 2] = (rr() - .5) * 60; } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(sp, 3));
    const ft = c.ctex(32, 32, (q, w, h) => { const r2 = q.createRadialGradient(16, 16, 0, 16, 16, 16); r2.addColorStop(0, 'rgba(255,255,255,1)'); r2.addColorStop(.5, 'rgba(255,255,255,.6)'); r2.addColorStop(1, 'rgba(255,255,255,0)'); q.fillStyle = r2; q.fillRect(0, 0, w, h); });
    X.snow = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: .16, map: ft, transparent: true, opacity: 0, depthWrite: false })); X.snow.frustumCulled = false; X.snow.visible = false; X.g.add(X.snow); X.snowInit = false; }
  /* 빛(처음부터 넣고 세기만 바꿔요) */
  X.moonL = new THREE.DirectionalLight(0xb8c8ff, 0); X.moonL.position.copy(moonDir(THREE).multiplyScalar(100)); c.scene.add(X.moonL);
  X.staL = [334, 346].map(z => { const L = new THREE.PointLight(0xf2f6ff, 0, 22, 1.2); L.position.set(BX - 4, PLAT_Y + 3.2, z); c.scene.add(L); return L; });
  /* 은하수역에서 기다리는 사람들 */
  X.people = []; const pp = (o, x, z, role) => { const p = person(c, o); p.g.position.set(x, PLAT_Y, z); p.g.rotation.y = Math.atan2(BX - .95 - x, STOP_Z - z); p.g.visible = false; X.g.add(p.g); X.people.push({ p, x, z, role }); return p; };
  for (const [x, z] of [[BX - 3.6, STOP_Z - 2.6], [BX - 4.3, STOP_Z - 1.0]]) { const p = pp({ top: 0xff6d00, bot: 0x37474f, hair: 0x2b2b2b }, x, z, 'crew'); const hat = new THREE.Mesh(new THREE.SphereGeometry(.2, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), M(0xfafafa, { r: .4 })); hat.position.y = .05; p.head.add(hat); p.inner.add(at(box(.34, .05, .25, M(0xd4ff3a, { e: 0x88aa00, ei: .4 })), 0, 1.25, .17)); const lg = sprite(c, glowTex(c, '255,240,200'), .9, .8); lg.position.set(.3, 1.0, .25); p.g.add(lg); }
  pp({ top: 0x1a237e, bot: 0x1a237e, hair: 0x1c1815, cap: 0x1a237e, skirt: 0x1a237e }, BX - 4.6, STOP_Z + 1.2, 'ctl');
  pp({ top: 0x8e5b9e, bot: 0x37474f, hair: 0x2a1d17, bob: true }, BX - 3.8, STOP_Z + 2.6, 'mom');
  pp({ top: 0x546e7a, bot: 0x263238, hair: 0x1c1815, glasses: true }, BX - 5.0, STOP_Z + 3.4, 'dad');
  pp({ top: 0x8d6e63, bot: 0x5d4037, hair: 0xd0d0d0, grey: true, s: .9 }, BX - 4.2, STOP_Z + 4.4, 'grand');
  X.g.add(flatten(c, XS)); X.g.remove(XS);
  return X;
}

function rideFrame(dt, tt, a, r) {
  const THREE = a.THREE, C = r.camR, X = r.X; if (!C || !X) return;
  if (r.rT === undefined) { r.rT = 0; r.s = 0; r.v = 0; r.ph = 0; X.g.visible = true; if (r.tEnds) r.tEnds.visible = false; r.hc.g.add(r.haru.g); r.haru.g.position.set(.92, .68, .32); r.haru.inner.scale.set(.86, .86, .86); r.hc.R.lamp.material.emissiveIntensity = 2.4; }
  r.rT += dt; const t = r.rT; heroesOf(r).forEach(h => h.visible = false);
  if (C.far !== 1000) { C.far = 1000; C.updateProjectionMatrix(); }
  const sP = X.sPortal, sB = X.sB0, sStop = X.sStop;
  /* 1) 속력: 두 사람이 번갈아 눌러 달려요 */
  if (r.arr === undefined) { let vt = t < 1.8 ? 0 : (r.s < sP - 8 ? 6.2 : 8.6); if (r.s > sB + 22 && r.s < sB + 88) vt = 6.4; vt = Math.min(vt, Math.sqrt(2 * 1.4 * Math.max(0, sStop - r.s)) + .05);
    r.v += clamp(vt - r.v, -2.4 * dt, 1.1 * dt); r.s = Math.min(sStop, r.s + Math.max(0, r.v) * dt); if (r.s >= sStop - .02) { r.arr = t; r.v = 0; } }
  const s = r.s, F = rideAt(X, s), hc = r.hc.g; hc.position.set(F.p.x, F.p.y + .16, F.p.z); hc.rotation.set(-F.pitch, F.yaw, 0, 'YXZ'); hc.updateMatrixWorld(true);
  const lk = X.lookK(s), arrE = r.arr === undefined ? -1 : t - r.arr;
  const pumpK = (r.arr !== undefined || t < 1.6) ? 0 : (1 - lk) * (s > sStop - 24 ? .3 : 1);
  r.ph += dt * (3.0 + r.v * .45); const sw = Math.sin(r.ph) * .24 * pumpK; r.hc.R.beam.rotation.z = sw;
  /* 하루 */ const H = r.haru; const look0 = sm(t, .2, .9) * (1 - sm(t, 2.6, 3.4));
  H.g.rotation.y = -Math.PI / 2 + (MOON.az + Math.PI / 2) * lk; H.head.rotation.x = -.5 * lk; H.head.rotation.y = 0;
  H.arms[0].rotation.x = (-1.25 - sw * 1.4) * (1 - lk) - 2.25 * lk; H.arms[0].rotation.z = -.5 * lk; H.arms[1].rotation.x = (-1.25 - sw * 1.4) * (1 - lk);
  if (arrE >= 0) { const w = Math.sin(tt * 7) * .4; H.arms[1].rotation.x = -2.6 + w; H.arms[0].rotation.x = 0; H.arms[0].rotation.z = 0; H.g.rotation.y = -Math.PI / 2 - .9 * sm(arrE, 0, 1.2); }
  /* 카메라: 궤도차 서쪽 손잡이 쪽에 서서 */
  const lift = arrE >= 0 ? .4 * sm(arrE, 0, 1.4) : 0, bob = Math.sin(r.ph) * .035 * pumpK;
  const cp = hc.localToWorld(new THREE.Vector3(-.95, .68 + 1.38 + bob + lift, -.05)); C.position.copy(cp);
  let yaw = Math.PI + F.yaw + .85 * lk + 1.22 * look0, pitch = F.pitch * .8 - .05 + .3 * lk + .05 * look0 + Math.sin(tt * 11) * .003 * r.v;
  if (arrE >= 0) { const tg = new THREE.Vector3(BX - 4.2, PLAT_Y + 1.25, STOP_Z + 1.6).sub(cp); const ty = Math.atan2(-tg.x, -tg.z), tp = Math.atan2(tg.y, Math.hypot(tg.x, tg.z)); const u = sm(arrE, .2, 1.8); let dy = ty - yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); yaw += dy * u; pitch += (tp - pitch) * u; }
  C.rotation.set(pitch, yaw, 0);
  /* 빛 */ const out = sm(s, sP - 2, sP + 10); r.carL.position.copy(hc.localToWorld(new THREE.Vector3(0, 1.4, 3.2))); r.carL.intensity = 30 - 20 * out; X.moonL.intensity = .9 * out; r.hemi.color.setRGB(1 - .3 * out, .9 - .1 * out, .75 + .2 * out); r.hemi.intensity = .5 - .2 * out;
  const staOn = sm(s, sB + 100, sB + 120); X.staL.forEach(L => L.intensity = 18 * staOn);
  /* 멀리 자동차 · 옥상 빨간 불 */ { const pa = X.carPts.geometry.attributes.position; X.cars.forEach((cr, i) => { cr.p += cr.v * dt; if (cr.p > cr.hi) cr.p = cr.lo; if (cr.p < cr.lo) cr.p = cr.hi; if (cr.ax === 'x') pa.setXYZ(i, cr.p, cr.y, cr.f); else pa.setXYZ(i, cr.f, cr.y, cr.p); }); pa.needsUpdate = true; X.redTops.material.opacity = Math.sin(tt * 2.2) > 0 ? 1 : .3; }
  /* 하늘 · 달 · 달무리 · 달빛 길(카메라를 따라) */
  const md = moonDir(THREE); X.sky.position.copy(cp); X.moon.position.copy(cp).addScaledVector(md, MOON.D); X.halo.position.copy(X.moon.position); X.halo.material.opacity = .25 + .65 * out;
  const hd = new THREE.Vector3(md.x, 0, md.z).normalize(); X.glit.position.set(cp.x + hd.x * 190, WATER + .06, cp.z + hd.z * 190); X.glit.rotation.y = Math.atan2(-hd.x, -hd.z);
  /* 첫눈 */ const snowK = sm(s, sB + 66, sB + 82); if (snowK > 0) { const sn = X.snow; sn.visible = true; sn.material.opacity = .9 * snowK; const pa = sn.geometry.attributes.position, arr = pa.array;
    if (!X.snowInit) { X.snowInit = true; for (let i = 0; i < arr.length; i += 3) { arr[i] += cp.x; arr[i + 1] += cp.y; arr[i + 2] += cp.z; } }
    for (let i = 0, k = 0; i < arr.length; i += 3, k++) { arr[i + 1] -= (.8 + (k % 7) * .1) * dt; arr[i] += Math.sin(tt * .7 + k) * .35 * dt; let dx = arr[i] - cp.x, dz = arr[i + 2] - cp.z, dy = arr[i + 1] - cp.y; if (dx > 30) arr[i] -= 60; else if (dx < -30) arr[i] += 60; if (dz > 30) arr[i + 2] -= 60; else if (dz < -30) arr[i + 2] += 60; if (dy < -6) arr[i + 1] += 20; else if (dy > 14) arr[i + 1] -= 20; } pa.needsUpdate = true; }
  /* 사람들 */ const showP = s > sB + 100; X.people.forEach(({ p, x, z, role }, i) => { p.g.visible = showP; if (!showP) return; let px = x;
    if (role === 'crew') { const scare = arrE >= 0 && arrE < 4.2 ? sm(arrE, .2, 1.2) : 0; px = x - 1.2 * scare * (arrE < 4.2 ? 1 : 0); p.arms[0].rotation.z = -2.7 * scare; p.arms[1].rotation.z = scare ? 2.7 : 2.3 + .5 * Math.sin(tt * 6 + i); if (arrE >= 4.2) { p.arms[0].rotation.z = 0; p.arms[1].rotation.z = 2.3 + .5 * Math.sin(tt * 6 + i); } }
    else if (p.arms[1]) p.arms[1].rotation.z = 2.3 + .5 * Math.sin(tt * 5 + i * 1.7);
    p.g.position.set(px, PLAT_Y, z); });
  /* 이야기 */
  const T = (k, cond, msg, ms) => { if (cond && !r['rm' + k]) { r['rm' + k] = 1; a.toast(msg, ms); } };
  T(0, t > .3, '하루와 눈이 마주쳤어요. “하나(내가)!” “둘(하루가)!” 끼익… 덜컹! 달무리 2호가 움직여요.', 3000);
  T(1, s > 12, '깜깜한 터널. 앞등 불빛에 낡은 표지판이 휙휙 지나가요. ‘⚡ 전차선 단전 00:00~04:00’ — 점검표대로예요!', 3200);
  T(2, s > 34, '오르막이에요! “하나! 둘! 하나! 둘!” 팔이 후들후들, 그래도 박자가 딱딱 맞아요.', 3000);
  T(3, s > sP - 10, '저 앞에 동그란 빛! 터널 출구예요!', 2000);
  T(4, s > sP + 5, '와아— 터널 밖! 넓은 강 위 철교예요. 강 건너 도시 불빛이 반짝, 강변 도로엔 자동차 불빛이 줄지어 흘러요.', 3400);
  T(5, s > sB + 20, '하루가 손을 멈추고 하늘을 가리켜요. “저기 봐! 달 둘레에 커다란 빛 고리!”', 3200);
  T(6, s > sB + 44, '달무리예요! 높은 하늘 얇은 구름 속 작은 얼음 알갱이를 지나며 달빛이 꺾여(굴절) 생긴 빛의 고리래요. 그래서 이름이 ‘달무리역’!', 4400);
  T(7, s > sB + 70, '“달무리가 지면 곧 눈이나 비가 온단다.” 할머니 말씀대로… 코끝에 차가운 게 톡. 첫눈이에요!', 3600);
  T(8, s > sB + 104, '강 건너 높은 고가 위 역에 불이 탁 켜져요. 주황 조끼 아저씨들이 손전등을 흔들어요!', 3000);
  T(9, s > sStop - 22, '‘정지’ 표지! 하루와 함께 브레이크를 꽉 당겨요. 끼이이익—', 2400);
  T(10, arrE > .3, '“으아악! 하, 하얀 유령이랑 검은 유령이 궤도차를 타고 온다!!” 주황 조끼 아저씨 둘이 서로 부둥켜안고 뒷걸음질…', 3800);
  T(11, arrE > 4.3, '“…아니, 애들이잖아!” 관제 센터 언니가 달려와요. “막차 CCTV에서 너희를 보고 모두 데리러 오던 길이야!” 엄마, 하루 아빠, 할머니까지!', 4000);
  T(12, arrE > 8.5, '할머니가 빈 보온병을 보고 웃으세요. “동짓날 팥죽을 먹으면 귀신이 달아난다더니, 유령이 둘이나 찾아왔구나!”', 3800);
  fadeTo(r, arrE > 12 ? sm(arrE, 12, 13.4) : 1 - sm(t, 0, .9));
  if (arrE > 13.6 && !r.wonT) { r.wonT = 1; if (!(a.S && a.S.won)) a.win(); }
}


/* ---------- 3. 달무리 대합실(역무실 · 지하 스마트팜) ---------- */
const CW = 14, CD = 10, CH = 3.4, FD = { x: 7, z: 3 };
function dayGraphSVG() { const L = [9.9, 10.9, 12.0, 13.1, 14.1, 14.7, 14.4, 13.6, 12.5, 11.3, 10.2, 9.6]; const X = i => 50 + i * 30, Y = h => 170 - (h - 8) * 18;
  return SV('0 0 420 230', 400, `<text x="210" y="20" font-size="14" text-anchor="middle" fill="#4a148c" font-weight="bold">별빛 스마트팜 · 빛 시간표 (바깥 해에 맞춰요)</text>
  ${[8, 10, 12, 14, 16].map(h => `<line x1="40" x2="400" y1="${Y(h)}" y2="${Y(h)}" stroke="#e0d7ec"/><text x="34" y="${Y(h) + 4}" font-size="10" text-anchor="end" fill="#666">${h}시간</text>`).join('')}
  <polyline points="${L.map((h, i) => `${X(i)},${Y(h)}`).join(' ')}" fill="none" stroke="#f9a825" stroke-width="3"/>${L.map((h, i) => `<circle cx="${X(i)}" cy="${Y(h)}" r="3" fill="#f9a825"/><text x="${X(i)}" y="190" font-size="10" text-anchor="middle" fill="#555">${i + 1}월</text>`).join('')}
  <text x="${X(5)}" y="${Y(14.77) - 10}" font-size="11" text-anchor="middle" fill="#e65100">하지 낮 14시간 46분</text><circle cx="${X(11)}" cy="${Y(9.57)}" r="6" fill="none" stroke="#6a1b9a" stroke-width="2"/><text x="${X(11) - 4}" y="${Y(9.57) + 22}" font-size="11" text-anchor="end" fill="#6a1b9a">오늘 동지</text>
  <text x="210" y="215" font-size="12" text-anchor="middle" fill="#333">세로: 낮의 길이(해 뜰 때부터 해 질 때까지)</text>`); }
function manualSVG() { return SV('0 0 420 150', 400, `<rect x="0" y="0" width="420" height="150" fill="#fffdf2"/><text x="210" y="20" font-size="13" text-anchor="middle" fill="#b3342a" font-weight="bold">궤도차 운행 선로도 · 축척 1 : 20000</text>
  <line x1="30" y1="80" x2="390" y2="80" stroke="#9e9e9e" stroke-width="6"/><line x1="90" y1="80" x2="370" y2="80" stroke="#e08a1e" stroke-width="6"/><circle cx="90" cy="80" r="9" fill="#fff" stroke="#e08a1e" stroke-width="4"/><circle cx="370" cy="80" r="9" fill="#fff" stroke="#29a3d8" stroke-width="4"/>
  <text x="90" y="62" font-size="13" text-anchor="middle" fill="#333">달무리</text><text x="370" y="62" font-size="13" text-anchor="middle" fill="#333">은하수</text><text x="230" y="70" font-size="11" text-anchor="middle" fill="#555">터널 · 강 위 철교</text>
  <line x1="90" y1="104" x2="370" y2="104" stroke="#333"/><line x1="90" y1="98" x2="90" y2="110" stroke="#333"/><line x1="370" y1="98" x2="370" y2="110" stroke="#333"/><text x="230" y="124" font-size="14" text-anchor="middle" fill="#b3342a" font-weight="bold">지도에서 7 cm</text>`); }
function cctvSVG() { const f = (x, t, inner) => `<g transform="translate(${x},0)"><rect x="0" y="0" width="96" height="84" fill="#10161a" stroke="#3a4a52"/><text x="4" y="12" font-size="9" fill="#7CFF8A" font-family="monospace">${t}</text>${inner}</g>`;
  const kid = (x, y, c) => `<circle cx="${x}" cy="${y}" r="5" fill="${c}"/><rect x="${x - 5}" y="${y + 5}" width="10" height="14" rx="3" fill="${c}"/>`;
  return SV('0 0 410 96', 400, `${f(4, '00:02 승강장', `<rect x="6" y="30" width="40" height="30" fill="#2a3036"/>${kid(60, 44, '#f5f5f5')}<text x="48" y="78" font-size="9" fill="#ccc">1호차 ▶ 계단</text>`)}${f(106, '00:05 역무실', `<rect x="60" y="22" width="26" height="40" fill="#3e3a33"/>${kid(48, 40, '#f5f5f5')}<text x="10" y="78" font-size="9" fill="#ccc">열쇠함 쪽지·단추</text>`)}${f(208, '00:09 2호차', `<rect x="4" y="22" width="56" height="40" fill="#1f262c"/>${kid(30, 34, '#050505')}${kid(76, 44, '#f5f5f5')}<text x="6" y="78" font-size="9" fill="#ff8a80">창 안 검은 형체 벌떡!</text>`)}${f(310, '00:09 승강장', `${kid(64, 44, '#f5f5f5')}<text x="26" y="40" font-size="12" fill="#ffd54f">✦</text><text x="6" y="78" font-size="9" fill="#ccc">손전등 쨍그랑 ▶ 남쪽</text>`)}`, '#0b0f12'); }
function haruNoteDraw(q, w, h, pink) { q.fillStyle = '#efe9da'; q.fillRect(0, 0, w, h); q.strokeStyle = '#6d4c41'; q.lineWidth = 14; q.strokeRect(7, 7, w - 14, h - 14); TXT(q, '알 림 판', w / 2, 34, 30, '#5d4037');
  q.fillStyle = '#fff8e1'; q.fillRect(26, 60, 150, 110); TXT(q, '1991. 12. 21.', 101, 90, 18, '#333'); TXT(q, '마지막 운행', 101, 120, 20, '#b3342a'); TXT(q, '고맙습니다', 101, 148, 18, '#333');
  q.fillStyle = '#e3f2fd'; q.fillRect(w - 176, 60, 150, 90); TXT(q, '분실물 보관', w - 101, 90, 18, '#1f6fb2'); TXT(q, '역무실 문의', w - 101, 120, 16, '#333');
  if (pink) { const P = '#ec5f9a'; q.save(); q.translate(w / 2, h * .62); q.rotate(-.03); [['누가 이걸 보면!', 30], ['나 6학년 윤하루. 열차가 달무리역에 섰어.', 22], ['은하수역까지 1.4 km, 창고의 궤도차는', 22], ['두 사람이 있어야 움직인대.', 22], ['2호차에 내 단짝이 있을지도 몰라. 싸웠지만…', 22], ['걔라면 같이 가 줄 거야. ☾', 24]].forEach(([s, z], i) => TXT(q, s, 0, -70 + i * 30, z, P)); q.restore(); q.fillStyle = P; q.fillRect(w - 90, h - 30, 50, 8); } }
const room3 = {
  id: 'concourse', name: '달무리 대합실', bounds: { type: 'rect', hw: CW - .35, hd: CD - .35 },
  start: { x: 0, z: 1.7, yaw: 0 }, backStart: { x: 0, z: 1.7, yaw: 0 }, bg: 0x050307, exposure: 1.25, models: ['handcar'],
  decoys: ['gates', 'shutter', 'calendar', 'ticketwin', 'heater', 'phone', 'racks'],
  intro: '계단 위는 1991년에 멈춘 옛 대합실. 그런데… 동쪽 유리벽 너머가 온통 <b>보랏빛</b>이에요! 승강장에서 본 도깨비불이 이거였나?',
  hints: [
    '서쪽 <b>역무실</b>(작업 일정표·궤도차 안내서·열쇠함·전기 수리함)을 둘러봐요. 동쪽 보랏빛 유리문 비밀번호는 옆 <b>빛 시간표</b>에 답이 있어요. 북쪽 벽 <b>알림판</b>도 기억해 둬요.',
    '유리문 비밀번호 = <b>오늘 LED가 켜져 있는 시간(밤의 길이)</b> = 24시간 − 낮의 길이. 농장 안 조종판은 식물이 스스로 양분을 만들 때 필요한 것 3가지. 보랏빛 속에서는 <b>분홍 글씨</b>가 사라져요!',
    '해 짐 17:17 → 해 뜸 07:43, 밤 <b>14시간 26분 → 1426</b>. 조종판: <b>빛 · 물 · 이산화 탄소</b> → 흰빛 작업 모드 → 공구함 건전지·CCTV·알림판 글씨. 에나멜선 + 선로 못 = 코일, 코일 + 건전지 = 손 전자석 → 창고 문 빗장.',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; SEED = 3471;
    const r = { P, camR: c.camera };
    r.hemi = new THREE.HemisphereLight(0x9a6ac8, 0x24182e, .45); P.add(r.hemi); r.amb = new THREE.AmbientLight(0x3a2c48, .5); P.add(r.amb);
    r.farmL = [[10.4, -5], [10.4, 3]].map(([x, z]) => { const L = new THREE.PointLight(0xb050ff, 16, 20, 1.1); L.position.set(x, 2.9, z); P.add(L); return L; });
    const ofL = new THREE.PointLight(0xffd9a0, 5, 9, 1.4); ofL.position.set(-11, 2.9, 2); P.add(ofL); const emL = new THREE.PointLight(0xfff0d0, 5, 12, 1.3); emL.position.set(-3, 3.0, -6); P.add(emL); r.emL = emL;
    const stL = new THREE.PointLight(0xffe3b0, 6, 8, 1.4); stL.position.set(0, -1.6, 7); P.add(stL);
    const S = new THREE.Group();
    /* 바닥(계단 구멍) · 벽 · 천장 */ const fm = M(0xffffff, { r: .85, map: concFloorTex(c, [1, 1]) }); fm.map.wrapS = fm.map.wrapT = THREE.RepeatWrapping;
    const slab = (x0, x1, z0, z1) => { const b = box(x1 - x0, .1, z1 - z0, fm.clone()); b.material.map = fm.map.clone(); b.material.map.repeat.set((x1 - x0) / 4, (z1 - z0) / 4); b.material.map.needsUpdate = true; S.add(at(b, (x0 + x1) / 2, -.05, (z0 + z1) / 2)); };
    slab(-CW, -2.2, -CD, CD); slab(2.2, CW, -CD, CD); slab(-2.2, 2.2, -CD, 2.5); slab(-2.2, 2.2, 9.5, CD);
    const tw = M(0xffffff, { r: .7, map: tileTex(c, [8, 1], { base: [196, 170, 120], n: 8, seed: 3472 }) }), pw = M(0xd9cfbf, { r: .9 });
    const wall = (x, z, w, d) => { S.add(at(box(w, 1.4, d, tw), x, .7, z)); S.add(at(box(w, CH - 1.4, d, pw), x, 1.4 + (CH - 1.4) / 2, z)); S.add(at(box(w + .01, .08, d + .01, M(0x8d5524)), x, 1.42, z)); };
    wall(-1, -CD - .1, 30, .2); wall(-1, CD + .1, 30, .2); wall(-CW - .1, 0, .2, 2 * CD);
    S.add(at(box(2 * CW, .1, 2 * CD, M(0xffffff, { r: .9, map: ceilPanelTex(c, [14, 10], '#6a655d') })), 0, CH + .05, 0));
    r.tubes = []; for (const [x, z] of [[-4, -6], [3, -6], [-4, 5], [-11, 2], [-11, -2]]) { const t = at(box(.18, .06, 1.6, M(0xffffff, { e: 0xfff6e0, ei: 1.1 })), x, CH - .04, z); S.add(t); r.tubes.push(t); }
    r.tubes[0].material = r.tubes[0].material.clone(); r.flick = r.tubes[0];
    /* 계단(승강장으로) */ for (let i = 0; i < 20; i++) S.add(at(box(4.4, .17, .36, M(0xb9b2a4, { r: .8 })), 0, -(i + 1) * .17 + .085, 2.68 + i * .35));
    for (const x of [-2.25, 2.25]) S.add(at(box(.1, 3.6, 7.2, tw), x, -1.75, 6)); S.add(at(box(4.6, 3.6, .1, tw), 0, -1.75, 9.6));
    const rail = M(0xc0a060, { m: .5, r: .4 }); for (const s of [-1, 1]) { const rg = railing(c, 7, 1.0, rail, 12); rg.rotation.y = Math.PI / 2; rg.position.set(s * 2.32, 0, 6); S.add(rg); for (let z = 2.8; z <= 9.4; z += .6) col(s * 2.32, z, .3); } { const rg = railing(c, 4.6, 1.0, rail, 8); rg.position.set(0, 0, 9.62); S.add(rg); } for (let x = -2; x <= 2; x += .6) col(x, 9.5, .3);
    for (const x of [-1.6, -.5, .6, 1.7]) col(x, 3.15, .55);
    const sg = label(c, 2.6, .36, '승강장 ▼ 장미 · 은하수 방면', '#e08a1e', '#fff', 14); sg.position.set(0, 2.85, 2.5); sg.rotation.y = Math.PI; S.add(sg); S.add(at(box(.03, .4, .03, M(0x333333)), 0, 3.2, 2.5));
    const sd = new THREE.Group(); sd.position.set(0, 0, 3.4); P.add(sd); hit(c, sd, 3.6, 1.2, .8, 0, .2, 0); obj('stairsdown', sd, [0, 2.4], '승강장으로 내려가는 계단', 2.0);
    /* 개찰구(1991) */ const gm = M(0x9aa0a6, { m: .4, r: .4 }), gt = M(0x37474f, { r: .5 }); const gg = new THREE.Group(); P.add(gg);
    for (let x = -6.3; x <= 6.4; x += 1.4) { S.add(at(box(.3, 1.0, 1.1, gm), x, .5, -1.5)); S.add(at(box(.32, .05, 1.12, gt), x, 1.02, -1.5)); if (x < 6) { for (const k of [0, 1, 2]) { const arm = at(cyl(.02, .02, .45, M(0xd0d0d0, { m: .8 }), 6), x + .38, .82, -1.5); arm.rotation.z = Math.PI / 2; arm.rotation.x = k * 2.09; S.add(arm); } } col(x, -1.2, .32); col(x, -1.8, .32); }
    hit(c, gg, 13, 1.1, 1.2, 0, .55, -1.5); obj('gates', gg, [0, -.3], '1991년 개찰구', 1.8);
    for (const [x0, x1] of [[-8, -6.5], [6.6, 7]]) { const rg = railing(c, x1 - x0, 1.0, rail, 3); rg.position.set((x0 + x1) / 2, 0, -1.5); S.add(rg); for (let x = x0; x <= x1; x += .5) col(x, -1.5, .3); }
    /* 북쪽 벽: 셔터 · 알림판 · 달력 */ const shT = c.ctex(64, 64, (q, w, h) => { q.fillStyle = '#8d939a'; q.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 8) { q.fillStyle = '#6d737a'; q.fillRect(0, y, w, 3); } }, [3, 6]);
    const shg = new THREE.Group(); P.add(shg); for (const [x, t] of [[-5, '1번 출구 · 달무리 시장'], [3.6, '2번 출구 · 별빛 아파트']]) { S.add(at(box(3, 2.6, .08, M(0xffffff, { r: .6, m: .3, map: shT })), x, 1.3, -CD + .05)); const l = label(c, 3, .34, t, '#2e7d32', '#fff', 14); l.position.set(x, 2.85, -CD + .06); S.add(l); const sh = new THREE.Group(); sh.position.set(x, 0, -CD + .1); shg.add(sh); hit(c, sh, 3, 2.6, .2, 0, 1.3, 0); }
    obj('shutter', shg, [-1, -8.2], '굳게 내린 출구 셔터', 5);
    r.board = new THREE.Group(); r.board.position.set(-.6, 1.55, -CD + .06); P.add(r.board); r.boardA = screen(c, 2.6, 1.6, 640, 400, (q, w, h) => haruNoteDraw(q, w, h, false)); r.boardB = screen(c, 2.6, 1.6, 640, 400, (q, w, h) => haruNoteDraw(q, w, h, true)); for (const m of [r.boardA, r.boardB]) { m.material = new THREE.MeshStandardMaterial({ map: m.material.map, roughness: .9 }); r.board.add(m); } r.boardB.visible = false; obj('board', r.board, [-.6, -8.4], '대합실 알림판', 2.2);
    const cal = new THREE.Group(); cal.position.set(6.0, 1.6, -CD + .06); P.add(cal); const cm = screen(c, .7, .9, 140, 180, (q, w, h) => { q.fillStyle = '#fafafa'; q.fillRect(0, 0, w, h); q.fillStyle = '#c62828'; q.fillRect(0, 0, w, 34); TXT(q, '1991 · 12', w / 2, 17, 18, '#fff'); for (let i = 0; i < 31; i++) { const x = 12 + (i + 0) % 7 * 18, y = 50 + Math.floor(i / 7) * 24; q.fillStyle = i === 20 ? '#c62828' : '#555'; q.font = '12px sans-serif'; q.fillText(String(i + 1), x, y); } q.strokeStyle = '#c62828'; q.lineWidth = 2; q.beginPath(); q.arc(12 + 6 * 18 + 6, 50 + 2 * 24 - 4, 10, 0, 7); q.stroke(); }); cal.add(cm); obj('calendar', cal, [6.0, -8.6], '1991년 12월 달력', 1.6);
    /* 서쪽 역무실 */ const ofW = M(0xcfc4ae, { r: .9 }); for (const [z0, z1] of [[-4, -3.6], [-2.4, 4.4], [5.6, CD]]) S.add(at(box(.15, CH, z1 - z0, ofW), -8, CH / 2, (z0 + z1) / 2)); S.add(at(box(.15, 1.0, 1.2, ofW), -8, .5, -3)); S.add(at(box(.15, .6, 1.2, ofW), -8, CH - .3, -3)); S.add(at(box(.15, CH - 2.2, 1.2, ofW), -8, CH - (CH - 2.2) / 2, 5));
    S.add(at(box(6, CH, .15, ofW), -11, CH / 2, -4)); S.add(at(box(.04, 1.8, 1.2, new THREE.MeshStandardMaterial({ color: 0xcfe4f0, transparent: true, opacity: .25, roughness: .1 })), -8, 1.9, -3));
    for (let z = -4; z <= CD; z += .5) if (z < 4.3 || z > 5.7) col(-8, z, .25); for (let x = -14; x <= -8; x += .5) col(x, -4, .25);
    const ofl = label(c, 1.2, .26, '역무실', '#37474f', '#fff', 14); ofl.position.set(-7.9, 2.45, 5); ofl.rotation.y = Math.PI / 2; S.add(ofl);
    const tw2 = new THREE.Group(); tw2.position.set(-7.9, 1.3, -3); P.add(tw2); const tl = label(c, 1.1, .2, '표 파는 곳', '#1f6fb2', '#fff', 13); tl.position.set(0, 1.05, 0); tl.rotation.y = Math.PI / 2; tw2.add(tl); hit(c, tw2, .2, 1.2, 1.2, 0, .5, 0); obj('ticketwin', tw2, [-6.8, -3], '매표소 창구', 1.6);
    const desk = at(box(1.8, .76, .8, M(0x6d4c41, { r: .7 })), -11, .38, 1.4); S.add(desk); col(-11.6, 1.4, .55); col(-10.4, 1.4, .55);
    const clip = new THREE.Group(); clip.position.set(-10.6, .78, 1.3); P.add(clip); clip.add(at(box(.26, .02, .34, M(0x8d6e63)), 0, 0, 0)); clip.add(at(box(.22, .005, .28, M(0xf5f5f5)), 0, .015, .02)); clip.add(at(box(.1, .02, .03, M(0x9e9e9e, { m: .7 })), 0, .02, -.15)); obj('notice', clip, [-10.2, 2.4], '책상 위 작업 일정표', 1.5);
    const lg = new THREE.Group(); lg.position.set(-11.4, .78, 1.4); P.add(lg); lg.add(at(box(.36, .04, .26, M(0x1f4a7a, { r: .6 })), 0, .01, 0)); obj('log', lg, [-11.3, 2.5], '역무 일지', 1.5);
    const ph = new THREE.Group(); ph.position.set(-11.85, .78, 1.6); P.add(ph); ph.add(at(box(.22, .1, .22, M(0x3e2723, { r: .5 })), 0, .05, 0)); ph.add(at(box(.24, .05, .07, M(0x212121)), 0, .13, 0)); obj('phone', ph, [-11.8, 2.6], '옛 전화기', 1.4);
    const kb = new THREE.Group(); kb.position.set(-13.92, 1.5, -1.6); kb.rotation.y = Math.PI / 2; P.add(kb); kb.add(at(box(.9, .7, .1, M(0x8d6e63, { r: .7 })), 0, 0, 0)); for (let i = 0; i < 6; i++) { kb.add(at(box(.02, .06, .04, M(0xb0b0b0, { m: .8 })), -.33 + i * .13, .08, .07)); if (i < 5) kb.add(at(box(.035, .1, .01, M(0xd4af37, { m: .7 })), -.33 + i * .13, -.02, .08)); } put(kb, at(cyl(.035, .035, .03, M(0xe53935, { e: 0x400000, ei: .4 }), 12), .32, -.06, .07)).rotation.x = Math.PI / 2; kb.add(at(box(.1, .06, .005, M(0xfff8e1)), .32, .1, .055)); const kbl = label(c, .8, .12, '열쇠함', '#5d4037', '#fff', 12); kbl.position.set(0, .26, .06); kb.add(kbl); obj('keybox', kb, [-13, -1.6], '벽의 열쇠함', 1.6);
    const rb = new THREE.Group(); rb.position.set(-13.9, 1.2, 3.2); rb.rotation.y = Math.PI / 2; P.add(rb); rb.add(at(box(.8, .9, .3, M(0x7d8b6a, { r: .6, m: .2 })), 0, 0, .1)); const rbl = label(c, .7, .14, '전기 수리함', '#f2b705', '#222', 12); rbl.position.set(0, .3, .26); rb.add(rbl); rb.add(at(box(.1, .04, .04, M(0x9e9e9e, { m: .8 })), .3, 0, .27)); obj('repair', rb, [-13, 3.2], '전기 수리함', 1.6);
    const mn = new THREE.Group(); mn.position.set(-13.6, 0, 6.2); P.add(mn); mn.add(at(box(.5, 1.8, 1.4, M(0x5d4037, { r: .7 })), 0, .9, 0)); for (let k = 0; k < 3; k++) for (let i = 0; i < 6; i++) mn.add(at(box(.3, .26, .05, M([0xb3342a, 0x1f6fb2, 0x2e7d32, 0xf2b705][(i + k) % 4], { r: .7 })), .05, .45 + k * .5, -.55 + i * .2)); col(-13.6, 6.2, .8); obj('manual', mn, [-12.3, 6.2], '책장: 궤도차 안내서', 1.6);
    const pho = new THREE.Group(); pho.position.set(-11, 1.7, -3.9); P.add(pho); const pp = screen(c, 1.2, .8, 300, 200, (q, w, h) => { q.fillStyle = '#d7c9a7'; q.fillRect(0, 0, w, h); q.fillStyle = '#4a4035'; q.fillRect(10, 10, w - 20, h - 50); q.fillStyle = '#f3e6c4'; q.beginPath(); q.arc(w * .7, 50, 16, 0, 7); q.fill(); q.strokeStyle = 'rgba(243,230,196,.5)'; q.lineWidth = 3; q.beginPath(); q.arc(w * .7, 50, 34, 0, 7); q.stroke(); q.fillStyle = '#b3342a'; q.fillRect(60, 110, 90, 26); for (let i = 0; i < 4; i++) { q.fillStyle = '#2a2520'; q.beginPath(); q.arc(40 + i * 50, 96, 8, 0, 7); q.fill(); q.fillRect(33 + i * 50, 104, 14, 30); } TXT(q, '1984. 12. 21. 달무리역 개통', w / 2, h - 22, 18, '#3e2723'); }); pho.add(pp); pho.add(at(box(1.3, .9, .03, M(0x3e2723)), 0, 0, -.02)); obj('photo', pho, [-11, -2.6], '1984년 개통 사진', 1.8);
    const op = oldPoster(c, .8, 1.1, 'safety'); op.position.set(-9.2, 1.7, -3.9); S.add(op); S.add(at(box(.5, 1.3, .6, M(0x78909c, { m: .3, r: .5 })), -13.6, .65, -3.2)); col(-13.6, -3.2, .45);
    for (let i = 0; i < 3; i++) { S.add(at(box(.58, 1.9, .5, M(0x5c7a99, { m: .3, r: .5 })), -13.4 + i * .6, .95, 9.65)); S.add(at(box(.02, .3, .02, M(0xcfd8dc, { m: .8 })), -13.2 + i * .6, 1.1, 9.39)); } col(-12.8, 9.5, .7);
    const ht = new THREE.Group(); ht.position.set(-9.0, 0, 7.6); P.add(ht); ht.add(at(cyl(.25, .25, .6, M(0x455a64, { m: .4, r: .5 }), 14), 0, .3, 0)); ht.add(at(cyl(.27, .27, .06, M(0x263238), 14), 0, .62, 0)); col(-9, 7.6, .4); obj('heater', ht, [-9.8, 6.6], '석유 난로', 1.4);
    /* 동쪽: 지하 스마트팜(유리벽 · 문) */ const gl = new THREE.MeshStandardMaterial({ color: 0xd8c8f0, transparent: true, opacity: .18, roughness: .05, depthWrite: false }), mul = M(0x5f6b75, { m: .6, r: .35 });
    for (const [z0, z1] of [[-CD, FD.z - .6], [FD.z + .6, CD]]) S.add(at(box(.04, CH, z1 - z0, gl), FD.x, CH / 2, (z0 + z1) / 2)); S.add(at(box(.04, CH - 2.2, 1.2, gl), FD.x, 2.2 + (CH - 2.2) / 2, FD.z));
    for (let z = -CD; z <= CD; z += 2) S.add(at(box(.08, CH, .08, mul), FD.x, CH / 2, z)); for (const z of [FD.z - .62, FD.z + .62]) S.add(at(box(.1, CH, .1, mul), FD.x, CH / 2, z)); S.add(at(box(.1, .1, 2 * CD, mul), FD.x, 2.2, 0));
    for (let z = -CD; z <= CD; z += .5) if (Math.abs(z - FD.z) > .65) col(FD.x, z, .25);
    r.fdoor = new THREE.Group(); r.fdoor.position.set(FD.x - .05, 0, FD.z); P.add(r.fdoor); r.fdoor.add(at(box(.04, 2.16, 1.18, gl), 0, 1.08, 0)); r.fdoor.add(at(box(.06, .3, .06, M(0xc0c0c0, { m: .8 })), -.04, 1.05, -.45)); r.fdoor.add(at(box(.05, .2, .14, M(0x263238, { e: 0x00e676, ei: .3 })), -.05, 1.35, -.45));
    r.fdOpen = false; for (const dz of [-.3, .3]) col({ valueOf: () => r.fdOpen ? 999 : FD.x }, FD.z + dz, .3); obj('farmdoor', r.fdoor, [FD.x - 1, FD.z], '보랏빛 유리문(번호 잠금)', 1.7);
    const fsl = label(c, 3.2, .4, '별빛 스마트팜 · 달무리 지하 농장', '#4a148c', '#fff', 14); fsl.position.set(FD.x - .04, 2.62, -1.2); fsl.rotation.y = -Math.PI / 2; S.add(fsl);
    const dg = new THREE.Group(); dg.position.set(FD.x - .06, 1.45, FD.z - 1.7); dg.rotation.y = -Math.PI / 2; P.add(dg); const ds = screen(c, .9, .6, 300, 200, (q, w, h) => { q.fillStyle = '#120a1e'; q.fillRect(0, 0, w, h); TXT(q, '빛 시간표', w / 2, 28, 24, '#e1bee7'); TXT(q, '12월 21일 (동지)', w / 2, 70, 22, '#fff'); TXT(q, '해 뜸 07:43', w / 2, 112, 26, '#ffd54f'); TXT(q, '해 짐 17:17', w / 2, 150, 26, '#ffb74d'); TXT(q, 'LED 켜짐: 해 진 뒤 ~ 해 뜰 때', w / 2, 184, 16, '#ce93d8'); }, { toneMapped: false }); dg.add(ds); obj('daylight', dg, [FD.x - 1, FD.z - 1.7], '유리문 옆 빛 시간표 화면', 1.6);
    r.ledMat = M(0xffffff, { e: 0xc040ff, ei: 1.6 }); for (const x of [8.6, 10.4, 12.2]) { const fr = farmRack(c, 12, { leaf: x === 10.4 ? 0x8bc34a : 0x4caf50, berry: x === 12.2 }); fr.g.position.set(x, 0, -3.2); fr.R.leds.forEach(l => l.material = r.ledMat); S.add(fr.g); for (let z = -9; z <= 2.6; z += .8) col(x, z, .5); }
    const rk = new THREE.Group(); rk.position.set(10.4, 0, -3.2); P.add(rk); hit(c, rk, 4.4, 2.4, 12, 0, 1.2, 0); obj('racks', rk, [9.5, 4.2], '보랏빛 LED 재배 선반', 5);
    const kd = at(box(1.8, .76, .8, M(0xeceff1, { r: .5 })), 11.6, .38, 8.9); S.add(kd); col(11, 8.9, .5); col(12.2, 8.9, .5);
    r.mon = screen(c, .7, .45, 280, 180, (q, w, h) => { q.fillStyle = '#0b0f12'; q.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) { q.fillStyle = '#1c262c'; q.fillRect(8 + (i % 2) * 136, 8 + Math.floor(i / 2) * 86, 128, 78); } TXT(q, 'CCTV ▶', w / 2, h / 2, 22, '#7CFF8A'); }, { toneMapped: false }); r.mon.position.set(11.4, 1.12, 9.12); r.mon.rotation.y = Math.PI; P.add(r.mon); S.add(at(box(.74, .5, .06, M(0x212121)), 11.4, 1.12, 9.17));
    const cc = new THREE.Group(); cc.position.set(11.4, 1.0, 9.1); P.add(cc); hit(c, cc, .8, .6, .3, 0, .1, 0); obj('cctv', cc, [11.4, 7.6], '농장 관리 CCTV 화면', 1.6);
    r.tb = new THREE.Group(); r.tb.position.set(12.4, .78, 8.8); P.add(r.tb); r.tb.add(at(box(.5, .28, .3, M(0xc62828, { r: .5, m: .2 })), 0, .14, 0)); r.tbLid = new THREE.Group(); r.tbLid.position.set(0, .28, .15); r.tb.add(r.tbLid); r.tbLid.add(at(box(.5, .04, .3, M(0xb71c1c, { r: .5 })), 0, .02, -.15)); r.tbLed = at(box(.04, .04, .02, M(0xff1744, { e: 0xff1744, ei: 1.2 })), .18, .2, .16); r.tb.add(r.tbLed); obj('toolbox', r.tb, [12.4, 7.6], '빨간 공구함', 1.5);
    const fp = new THREE.Group(); fp.position.set(13.9, 1.4, 6.4); fp.rotation.y = -Math.PI / 2; P.add(fp); fp.add(at(box(.6, .8, .08, M(0x37474f, { r: .5 })), 0, 0, 0)); r.fpScr = at(box(.44, .3, .01, M(0x000000, { e: 0xb050ff, ei: 1.2 })), 0, .12, .05); fp.add(r.fpScr); for (let i = 0; i < 3; i++) fp.add(at(box(.08, .08, .03, M(0x90a4ae)), -.14 + i * .14, -.22, .05)); obj('farmpanel', fp, [13.0, 6.4], '농장 조종판', 1.6);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    stairsdown(a) { a.goRoom(1); },
    gates(a) { a.look('🎫 1991년 개찰구', '<p>종이 승차권을 넣으면 ‘딸깍’ 하고 세 갈래 막대가 돌던 옛 개찰구예요. 지금은 막대가 헐렁하게 돌아가요.</p>'); },
    shutter(a) { a.look('🚪 출구 셔터', '<p>두 출구 모두 셔터가 굳게 내려졌어요. “1991. 12. 21. 폐역 — 출입 금지”. 흔들어 봐도 꿈쩍도 안 해요.</p>'); },
    calendar(a) { a.look('📅 1991년 12월 달력', '<p>21일에 빨간 동그라미. “동지 · 마지막 운행”. 달력도 그날에 멈춰 있어요.</p>'); },
    ticketwin(a) { a.look('🎟️ 매표소 창구', '<p>“어른 250원 · 어린이 120원(1991년)”. 동그란 구멍 너머 역무실은 깜깜해요. 역무실 문은 개찰구 안쪽, 계단 옆에 있어요.</p>'); },
    heater(a) { a.look('🔥 석유 난로', '<p>차갑게 식은 옛 석유 난로. 위에 찌그러진 주전자가 놓여 있던 자국이 있어요.</p>'); },
    phone(a) { a.look('☎️ 옛 전화기', '<p>다이얼을 돌려 봐도 아무 소리도 안 나요. 선이 끊겼어요.</p>'); },
    racks(a) { a.look('🍓 보랏빛 LED 재배 선반', `<p>4층 선반마다 상추와 딸기가 자라요. 보랏빛 LED 아래에서 잎이 거무스름하게 보여요.</p><p class="small">식물이 양분을 만드는 데 가장 잘 쓰는 <b>빨간빛과 파란빛</b>만 섞어 비추어 보라색이래요.</p>`); },
    board(a) { if (a.flag('white')) { a.setFlag('harunote'); a.done('board'); return a.look('📋 알림판의 분홍 글씨', '<p>흰빛 아래에서 알림판 한가운데 <b style="color:#ec5f9a">분홍 분필 글씨</b>가 나타났어요!</p><blockquote style="color:#c2185b">“누가 이걸 보면! 나 6학년 윤하루. 열차가 달무리역에 섰어. 은하수역까지 1.4 km, 창고의 궤도차는 두 사람이 있어야 움직인대. 2호차에 내 단짝이 있을지도 몰라. 싸웠지만… 걔라면 같이 가 줄 거야. ☾”</blockquote><p>하루…! 하얀 아이 유령이 그린 반달이 하루의 반달이었어요.</p><p class="small">보랏빛 LED는 빨간빛과 파란빛만 내요. 흰 판도 분홍 글씨도 똑같이 빨강·파랑만 되돌려 보내서, 보랏빛 속에서는 구별이 안 됐던 거예요.</p>', 'n_harunote'); }
      a.look('📋 대합실 알림판', '<p>“1991. 12. 21. 마지막 운행 — 고맙습니다”, “분실물 보관”. 받침에는 분홍·초록 분필이 놓여 있어요. 한가운데가 지운 것처럼 비어 있는데… 가까이 보니 분필 가루가 아직 새것이에요.</p><p class="small">보랏빛이 너무 짙어서 색이 잘 구별되지 않아요.</p>'); },
    notice(a) { a.look('📋 선로 보수 작업반 일정표', '<p>“12월 21일(동지) 밤 — <b>00:00 ~ 04:00 전차선 단전</b>(전기 끊음). 작업 구간: 은하수역 고가. 작업 차량: 궤도차 1호. <b>2호는 달무리역 창고에 보관</b>.”</p><p class="small">지금은 0시 40분. 오늘 밤 작업반 아저씨들이 은하수역에 있대요.</p>', 'n_notice'); a.done('notice'); },
    log(a) { a.look('📘 역무 일지(1991)', '<p><b>1991. 12. 21. 맑음, 달무리.</b> 오늘로 달무리역이 문을 닫는다. 1984년 동짓날 개통하던 밤에도 하늘에 커다란 <b>달무리</b>가 떠서 역 이름이 되었지. 손잡이 궤도차 2호는 창고에 두고, 창고 문은 <b>전자석 빗장</b>으로 잠근다. 은하수역까지 <b>1.4 km</b>. 언젠가 손주와 함께 타 보고 싶구나. — 역장 <b>윤달수</b></p><p class="small">윤달수… 하루의 성도 ‘윤’인데?</p>', 'n_log'); a.done('log'); },
    keybox(a) { a.look('🔑 벽의 열쇠함', '<p>고리마다 이름표: 역무실 · 1번 셔터 · 2번 셔터 · 전기실 · 자재실. 마지막 칸 ‘궤도차 창고’에는 열쇠 대신 쪽지와 빨간 단추가 있어요.</p><p>“궤도차 창고 문은 <b>전자석 빗장</b>(1984년 최신식). 이 단추를 누르면 열려요. 정전 때는 <b>전기 수리함</b>의 재료로 전자석을 만들어 빗장에 대세요.” 단추를 눌러 봐도 딸깍 소리뿐. 단전 중이에요.</p><p>단추 둘레 먼지에 <b>작은 손가락 자국</b>, 그리고 <b>분홍 털실</b> 한 올. 누군가 오늘 밤 여기 왔었어요!</p>', 'n_keybox'); a.done('keybox'); },
    repair(a) { if (a.flag('wireTaken')) return a.look('🧰 전기 수리함', '<p>수리함 안쪽 뚜껑의 그림: “전자석 — 쇠못에 에나멜선을 감고, 선 끝 껍질을 벗겨 건전지에 이어요. <b>감은 수가 많을수록, 건전지를 직렬로 많이 이을수록</b> 세져요. <b>건전지 방향을 바꾸면</b> N극과 S극이 바뀌어요. 다른 극끼리는 끌어당기고 같은 극끼리는 밀어내요.”</p>');
      a.setFlag('wireTaken'); a.done('repair'); a.look('🧰 전기 수리함', '<p>안에 <b>에나멜선 한 타래</b>와 낡은 그림 설명이 있어요.</p><p>“전자석 — 쇠못에 에나멜선을 감고, 선 끝 껍질을 벗겨 건전지에 이어요. <b>감은 수가 많을수록, 건전지를 직렬로 많이 이을수록</b> 세져요. <b>건전지 방향을 바꾸면</b> 전자석의 N극과 S극이 바뀌어요(영구 자석과 달라요). 다른 극끼리는 끌어당기고, 같은 극끼리는 밀어내요.”</p>', 'n_repair'); setTimeout(() => a.give('wire', '구리선에 얇은 막을 입힌 에나멜선 한 타래.'), 700); },
    manual(a) { a.look('📕 손잡이 궤도차 안내서(1984)', `${manualSVG()}<p>① 출발 전: <b>만약</b> 전차선에 전기가 흐르면 절대 출발하지 않는다. <b>아니면</b> 출발해도 된다.<br>② 두 사람이 손잡이 양쪽에 마주 서서 <b>번갈아</b> 누른다(“하나·둘”). 한 사람으로는 움직이지 않는다.<br>③ 손잡이를 꼭 잡고 몸을 내밀지 않는다. <b>정지 표지</b>가 보이면 브레이크를 당긴다.</p>`, 'n_manual'); a.done('manual'); },
    photo(a) { a.look('🖼️ 1984년 개통 사진', '<p>빨간 궤도차 앞에 선 역무원 넷. 가운데 젊은 역장 아저씨는 <b>반달</b> 모양 배지를 달았어요. 하늘에는 동그란 빛 고리를 두른 달.</p><p class="small">“1984. 12. 21. 달무리역 개통 — 역장 윤달수”</p>'); a.done('photo'); },
    daylight(a) { a.look('🗓️ 빛 시간표', `${dayGraphSVG()}<p>“오늘 12월 21일 <b>동지</b> · 해 뜸 <b>07:43</b> · 해 짐 <b>17:17</b>”</p><p>“우리 농장 LED는 <b>바깥이 밤인 동안</b>(해 진 뒤부터 다음 날 해 뜰 때까지) 켜요.”</p><p class="small">유리문 쪽지: “관리실 문 번호 = <b>오늘 LED가 켜져 있는 시간</b>(시간 2자리 + 분 2자리) — 농장지기”</p>`, 'n_daylight'); a.done('daylight'); },
    farmdoor(a) { if (a.flag('farmOpen')) return a.toast('유리문이 열려 있어요. 농장 안으로 들어갈 수 있어요.', 1800);
      a.lock({ type: 'number', title: '🔐 보랏빛 유리문', intro: '<p>숫자 4자리. 화면에 작은 글씨: “오늘 LED가 켜져 있는 시간”.</p>', answer: '1426', max: 4, placeholder: '시시분분',
        wrong: v => { const n = v.replace(/[^0-9]/g, ''); if (n === '0934' || n === '934') return '그건 낮의 길이예요. LED는 밤에 켜져요!'; if (n === '1446') return '그건 하지의 낮 길이예요. 오늘은 동지!'; if (n === '1526' || n === '1466' || n === '1566') return '받아내림을 다시! 1시간 = 60분이에요.'; if (n === '0743' || n === '1717' || n === '0717') return '시각이 아니라 켜져 있는 ‘시간(동안)’이에요. 17시 17분부터 다음 날 7시 43분까지!'; return '삑— 틀렸어요. 해 진 뒤부터 해 뜰 때까지 몇 시간 몇 분일까요?'; },
        ok: '삐빅! 문이 스르륵 옆으로 열려요. 따뜻하고 축축한 흙냄새…', onSolve: () => { a.setFlag('farmOpen'); a.done('farmdoor'); a.good(); } }); },
    farmpanel(a) { if (a.flag('white')) return a.look('🎛️ 농장 조종판', '<p>“사람 작업 모드(흰빛) — 작업이 끝나면 식물 모드로 돌려 주세요.”</p>');
      a.lock({ type: 'pick', title: '🎛️ 농장 조종판 · 사람 작업 모드', intro: '<p>“식물 모드 → <b>사람 작업 모드(흰빛)</b>로 바꾸려면 확인 문제: 식물이 잎에서 스스로 양분(녹말)을 만들 때 <b>꼭 필요한 것</b>을 모두 고르세요.”</p>', items: [['light', '빛', '☀️'], ['water', '물', '💧'], ['co2', '이산화 탄소', '🌫️'], ['o2', '산소', '🫧'], ['starch', '녹말', '🍚'], ['soil', '흙', '🟫'], ['dark', '어둠', '🌑'], ['music', '음악', '🎵']].map(([k, n, e]) => ({ k, n, e })), need: ['light', 'water', 'co2'],
        ok: '딸깍! 보랏빛이 스르르 걷히고 하얀 작업등이 켜져요.', onSolve: () => { a.setFlag('white'); a.done('farmpanel'); setTimeout(() => a.toast('하얀 불빛이 대합실까지 환하게 번져요. 북쪽 벽 <b>알림판</b>에 뭔가 분홍색이…?', 3200), 1600); } }); },
    cctv(a) { if (!a.flag('white')) return a.look('📺 농장 관리 CCTV', '<p>모니터 네 칸에 승강장·대합실 카메라가 보여요. 보랏빛이 화면에 번쩍여서 녹화 목록 글씨를 읽기 힘들어요… 작업 모드로 바꾸면 좋겠어요.</p>');
      a.setFlag('cctv'); a.done('cctv'); a.look('📺 CCTV 녹화 다시 보기', `${cctvSVG()}<p><b>00:02</b> 1호차에서 하얀 패딩을 입은 아이가 내려 계단으로. <b>00:05</b> 역무실 열쇠함 앞에서 쪽지를 읽고 빨간 단추를 몇 번 눌러 봐요. <b>00:09</b> 2호차 앞을 지날 때, 창 안에서 <b>검은 형체가 벌떡</b>! 하얀 아이는 깜짝 놀라 들고 있던 손전등을 떨어뜨리고(쨍그랑) 남쪽 끝으로 도망쳐요.</p><p>저 검은 형체… 검은 패딩, 내 가방 자리… <b>나잖아?!</b> 내가 막 깨서 일어난 순간이었어요. 그렇다면 하얀 아이는…</p>`, 'n_cctv'); },
    toolbox(a) { if (a.flag('batTaken')) return a.look('🧰 빨간 공구함', '<p>공구함이 비었어요. 드라이버와 장갑만 남았어요.</p>');
      if (!a.flag('white')) return a.look('🧰 빨간 공구함', '<p>뚜껑에 빨간 불. “<b>식물 모드</b>에서는 잠겨 있어요. 사람 작업 모드에서 열려요(안전 잠금).”</p>');
      a.setFlag('batTaken'); a.done('toolbox'); a.give('battery', '건전지 2개를 끼운 건전지 끼우개. 스위치가 달려 있어요. (직렬로 이어져 있어요)'); },
  },
  onFrame(dt, tt, a) {
    const r = a.refs; if (!r || !r.P) return;
    r.flick.material.emissiveIntensity = Math.sin(tt * 13) > .7 ? .15 : 1.1;
    if (a.flag('farmOpen')) { r.fdOpen = true; r.fdoor.position.z = Math.min(FD.z + 1.15, r.fdoor.position.z + dt * 1.6); }
    const w = a.flag('white'); if (r.wMode !== w) { r.wMode = w; const col = w ? 0xfff4e6 : 0xb050ff; r.farmL.forEach(L => { L.color.set(col); L.intensity = w ? 20 : 16; }); r.ledMat.emissive.set(w ? 0xfff8f0 : 0xc040ff);
      r.hemi.color.set(w ? 0xe8e0d4 : 0x9a6ac8); r.hemi.intensity = w ? .6 : .45; r.amb.color.set(w ? 0x4a4440 : 0x3a2c48); r.boardA.visible = !w; r.boardB.visible = w; r.fpScr.material.emissive.set(w ? 0xffffff : 0xb050ff); r.tbLed.material.emissive.set(w ? 0x00e676 : 0xff1744); r.tbLed.material.color.set(w ? 0x00e676 : 0xff1744); }
    r.tbLid.rotation.x = a.flag('batTaken') ? -1.3 : 0;
  },
};

export default {
  id: 'g6-subway-3d', title: '동짓날 막차와 달무리역의 하얀 아이', emoji: '🚇', subtitle: '6학년 · 수학 · 과학 · 사회 · 실과', grade: 6, homeUrl: '../../',
  theme: { gold: '#ffcc80', night: '#07060d', panel: 'rgba(14,10,24,.94)', box1: '#6a3fb5', box2: '#1d1236', line: 'rgba(206,147,216,.45)' },
  story: '<p>12월 21일, 1년 중 밤이 가장 긴 <b>동짓날</b>. 할머니 댁에서 팥죽을 먹고 돌아가는 길, 나는 무인 경전철 <b>막차</b>에 올랐어요. 가방에는 할머니가 싸 주신 따뜻한 <b>팥죽 보온병</b>.</p><p>사실 오늘 단짝 <b>하루</b>와 졸업 공연 노래 때문에 크게 싸웠어요. 하루도 같은 막차를 탔지만, 나는 일부러 다른 칸에 앉았지요. 그러다 그만 깜빡 잠이 들었어요.</p><p>딩동— 눈을 떠 보니 열차가 멈춰 있고 불이 꺼졌어요. 창밖에는 먼지 덮인 낡은 승강장. 반 아이들이 수군대던 이야기가 떠올랐어요. “1991년에 문 닫은 <b>달무리역</b>에는 밤마다 <b>하얀 아이 유령</b>이 나온대. 보랏빛 도깨비불도 떠다니고…”</p><p>창에 하얀 분필로 그린 반달 하나. 멀리서 쨍그랑— 하는 소리. 휴대 전화는 꺼졌어요. 무사히 집에 갈 수 있을까요?</p>',
  winText: '<p>하루와 마주 서서 “하나, 둘!” 손잡이를 번갈아 누르자, 1984년에 만든 <b>달무리 2호</b>가 깜깜한 터널을 지나 강 위 철교로 나왔어요. 하늘에는 커다란 <b>달무리</b>, 그리고 올해 <b>첫눈</b>.</p><p>은하수역에서는 작업반 아저씨들이 “유령이다!” 하고 뒷걸음질 치다가 웃음을 터뜨렸어요. 관제 센터 언니, 엄마, 하루 아빠, 할머니까지 모두 우리를 꼭 안아 주셨어요.</p><p>하얀 아이 유령은 <b>하루</b>, 검은 그림자 유령은 바로 <b>나</b>, 보랏빛 도깨비불은 지하 <b>스마트팜 LED</b>였어요. 그리고 1991년 마지막 역장 <b>윤달수</b> 할아버지는 하루의 할아버지였대요. “할아버지가 늘 달무리 이야기를 하셨거든.”</p><p>하루가 내 반달 스티커 옆에 반달 하나를 더 그렸어요. 둥근 보름달이 되었지요. 졸업 공연 노래 ‘반달’은 둘이 함께 부르기로 했어요.</p>',
  titles: ['🌕 달무리 기관사', '🚇 막차 탐정', '🍲 팥죽 외교관', '🌙 반달 단짝'],
  items: {
    patjuk: { n: '동지 팥죽 보온병', e: '🍲', d: '할머니가 싸 주신 따뜻한 팥죽. “친구랑 나눠 먹으렴.”' },
    torch: { n: '손전등', e: '🔦', d: '열차 비상 용품함의 손전등. 골라 들면 앞을 비춰요.' },
    spike: { n: '금빛 선로 못', e: '🔩', d: '1984년 개통 기념 선로 못. 금빛 칠 아래는 쇠예요.' },
    wire: { n: '에나멜선', e: '🧵', d: '구리선에 얇은 막을 입힌 전선 한 타래.' },
    coil: { n: '코일 감은 못', e: '🌀', d: '쇠못에 에나멜선을 촘촘히 감았어요. 전기를 흘려 주면…?' },
    battery: { n: '건전지 끼우개', e: '🔋', d: '건전지 2개를 직렬로 끼운 끼우개. 스위치가 달려 있어요.' },
    magnet: { n: '손 전자석', e: '🧲', d: '코일 못 + 건전지 끼우개 + 스위치. 건전지 방향을 바꾸면 극이 바뀌어요.' },
  },
  combos: [
    ['spike', 'wire', 'coil', '쇠못에 에나멜선을 빙글빙글 200번! 코일 감은 못이 되었어요.'],
    ['coil', 'battery', 'magnet', '선 끝 껍질을 벗겨 건전지 끼우개에 이었어요. 스위치 딸깍— 클립이 착 달라붙어요! 손 전자석 완성.'],
  ],
  rooms: [room1, room2, room3],
};
