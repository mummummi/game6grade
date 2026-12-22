/* 6학년 「한밤의 강당, 창밖에 뜬 방독면 괴물」 — 방 3개 (체육 창고 → 3층 다목적 강당(허브) ↔ 2층 관람석·방송·조명실 → 완강기로 운동장)
   1월 8일 금요일 밤, 별솔초 6학년 마지막 ‘학교에서 하룻밤’ 캠프. 3층 강당에 텐트 36동, 가운데 LED 모닥불.
   담력 체험 숨바꼭질 때 체육 창고 문 안쪽에 자물쇠까지 걸고 숨었다가 잠듦. 11시 52분, 하얀 연기·경보·방화 셔터, 모두 대피함.
   괴담: “6학년은 36명인데 관람석엔 밤마다 서른일곱 번째 아이가 서 있대.”
   체육 창고: 캠프 가방 → 헤드랜턴 · 공 점검표 원그래프(20개: 농구 35%·피구 30%·축구 25%·배구 10%) → 자물쇠 그림 차례 2765 · 깃발 장대
   강당(34×21 m, 천장 9.6 m): LED 모닥불(뜨겁지 않음) · 화재 수신기(연기 감지기만 작동) · 연소와 소화 포스터 → 연무기 quiz(연소 조건·연기 감지기·대피)
     창밖 3층 공중에 뜬 방독면 괴물(사다리차 바구니) · 의상 행거 철사 옷걸이 + 깃발 장대 = 갈고리 장대 → 농구 골대 그물의 방송실 열쇠
     캠프 일정표(리허설 = 점심 12:20 50분 전) → 리모컨으로 연무기 타이머 오전 11:30 다시 맞추기(dial) → 연기 걷힘
   2층 관람석·방송실: 등신대 36 + 서른일곱 번째(소방관 등신대, 공기 호흡기 면체, 완강기 사용법) · 무대 일지(윤봄 쌤 11:30) · CCTV
     조명 콘솔 비상 모드 무대:객석 = 1:4 → 20·80(dial) → 비상 방송 pick(누가·어디·상황)
   탈출: 동쪽 창 완강기 order(걸기 → 던지기 → 조이기 → 내려가기) → 1인칭으로 3층 창에서 벽 짚으며 눈 내린 화단까지 하강, 소방관이 받아 줌
   반전 ① 하얀 연기 = 학예회 연무기 안개(연기 감지기만 울림) ② 타이머를 오후로 맞춘 사람 = 윤봄 쌤
        ③ 서른일곱 번째 아이 = 쌤이 세워 둔 소방관 등신대 ④ 창밖 방독면 괴물 = 나를 찾던 소방관 ⑤ 친구들이 본 창가 불빛 유령 = 헤드랜턴 켠 나
   교과: 과학(연소와 소화, 화재 안전) · 수학(비율그래프·백분율, 비례배분, 시각 계산) · 실과(생활 안전·구조 요청) */
const TXT = (g, s, x, y, size, col = '#333', al = 'center') => { g.font = `${size}px Jua, sans-serif`; if (g.measureText && g.canvas) { const mw = g.canvas.width * .94; let z = size; while (z > 8 && g.measureText(s).width > mw) { z -= 2; g.font = `${z}px Jua, sans-serif`; } } g.fillStyle = col; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const label = (c, w, h, text, bg, fg, size) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(512, Math.round(512 * h / w), (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); TXT(g, text, W / 2, H / 2, size * 2, fg); }) }));
const screen = (c, w, h, pw, ph, draw, extra = {}) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(pw, ph, draw), ...extra }));
const sm = (e, t0, t1) => { const u = Math.min(1, Math.max(0, (e - t0) / (t1 - t0))); return u * u * (3 - 2 * u); };
const redraw = (tex, draw) => { const cv = tex && tex.image; if (!cv || !cv.getContext) return; draw(cv.getContext('2d'), cv.width, cv.height); tex.needsUpdate = true; };
function rod(c, a, b, r, m, seg = 7, r2) { const { THREE } = c; const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b); const d = B.clone().sub(A); const L = d.length(); const me = new THREE.Mesh(new THREE.CylinderGeometry(r2 ?? r, r, L, seg), m); me.position.copy(A).add(B).multiplyScalar(.5); me.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return me; }
const glowTex = (c, rgb = '255,240,180') => c.ctex(64, 64, g => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, `rgba(${rgb},1)`); r.addColorStop(.35, `rgba(${rgb},.55)`); r.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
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
  if (c.dress) c.dress(inner); return { g, arms, head, mouth, inner, eyeOpen, party };
}
function grassTuft(c, col = 0x7c8f3a) { const { THREE, M } = c; const g = new THREE.Group(); const m = M(col, { r: .9, side: THREE.DoubleSide }); for (let i = 0; i < 5; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(.06, .35 + rr() * .2), m); p.position.set((rr() - .5) * .2, .17, (rr() - .5) * .2); p.rotation.set((rr() - .5) * .4, rr() * 3, (rr() - .5) * .5); g.add(p); } return g; }
const nz3 = (x, y, z) => Math.sin(x * 1.7 + y * .3) * Math.cos(z * 1.3 - x * .4) * .5 + Math.sin(y * 2.3 + z * .9) * .3 + Math.sin(x * 3.1 - z * 2.7 + y) * .2;
function boulder(c, s, m, seed = 1) { if (c.nat) return c.nat.rock(s, m, seed); const { THREE } = c; const geo = new THREE.IcosahedronGeometry(s, 1); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const k = 1 + .22 * nz3(x * 3 + seed, y * 3, z * 3 - seed); p.setXYZ(i, x * k, y * k * .75, z * k); } geo.computeVertexNormals(); return new THREE.Mesh(geo, m); }
function roundTree(c, h, rad, col, trunkCol = 0x5d4037) { const { THREE, M, cyl, at } = c; if (c.nat) return c.nat.tree(h, rad, M(col, { r: .85 }), M(trunkCol, { r: .9 }), rr); const g = new THREE.Group(); g.add(at(cyl(rad * .12, rad * .16, h * .45, M(trunkCol, { r: .9 }), 7), 0, h * .22, 0)); const lm = M(col, { r: .85 }); for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(rad * (.62 + rr() * .3), 1), lm); b.position.set((rr() - .5) * rad * .8, h * .55 + rr() * h * .3, (rr() - .5) * rad * .8); g.add(b); } return g; }
function house(c, w, d, wallM, roofM, o = {}) { const { THREE, box, at } = c; const h = new THREE.Group(); h.add(at(box(w, 1.9, d, wallM), 0, .95, 0)); const rf = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * .78, 1.1, 4), roofM); rf.rotation.y = Math.PI / 4; rf.scale.set(w / Math.max(w, d), 1, d / Math.max(w, d)); rf.position.y = 2.45; h.add(rf); if (o.winM) for (const k of [-.45, .45]) h.add(at(box(.5, .5, .02, o.winM), k * w * .7, 1.1, d / 2 + .02)); return h; }
const HITM = { m: null }; function hit(c, g, w, h, d, x = 0, y = 0, z = 0) { if (!HITM.m) HITM.m = new c.THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }); const m = new c.THREE.Mesh(new c.THREE.BoxGeometry(w, h, d), HITM.m); m.position.set(x, y, z); g.add(m); return m; }
function skySphere(c, tex, r = 56) { const { THREE } = c; const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 24), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, depthWrite: false, fog: false })); m.renderOrder = -2; return m; }
function snowTex(c, rep) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#f3f7fa'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2200; i++) { g.fillStyle = `rgba(${rr() < .5 ? '170,190,210' : '255,255,255'},${.15 + rr() * .3})`; g.fillRect(rr() * w, rr() * h, 2, 2); } for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(190,205,222,.18)'; g.beginPath(); g.ellipse(rr() * w, rr() * h, 20 + rr() * 30, 6 + rr() * 8, rr() * 3, 0, 7); g.fill(); } }, rep); }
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
/* ===================== A37 공통: 좌표 · 그림(텍스처) · 모형 ===================== */
/* 강당(방 2) 좌표가 기준이에요. 강당 바닥 y = 0 (3층), 운동장 땅 y = GY.
   북쪽 −z = 무대, 남쪽 +z = 출입문(위에 2층 관람석), 동쪽 +x = 운동장 쪽 큰 창, 서쪽 −x = 체육 창고·뒷산.
   관람석(방 3) 좌표 = 강당 좌표 − (0, BAL.y, BAL_Z). */
const HW = 17, HD = 10.6, HH = 9.6, GY = -8.6;
const STG = { hx: 9.5, z0: -15.2, z1: -10.6, y: 1.2, open: 7.4 };
const BAL = { z0: 6.1, z1: 10.6, y: 4.6, under: 4.2 };
const BAL_Z = 8.35;
const BOOTH = { hx: 4.1, z0: 8.0, door0: -3.6, door1: -2.6, h: 2.5 };
const WIN_Z = [-8, -3.5, 1, 5], WIN_W = 3, WIN_Y0 = 1.1, WIN_Y1 = 4.0, CL_Y0 = 6.0, CL_Y1 = 8.4;
const DESC_Z = -3.5, GHOST_Z = 5;
const CAMP = { x: 0, z: -1.6 };
const STORE_Z = -4, HOOP_Z = 3;
const FOG_P = { x: -4.6, z: -11.25 };
const LAND = { x: 17.75, z: DESC_Z };
const TRUCK_L = { x: 27, z: 15.5 };   // 사다리차 회전대
let FOG = null;                       // 장면 안개(연무기 연기)

/* ---------- 그림(캔버스) ---------- */
function gymFloorTex(c) {
  return c.ctex(2048, 1280, (g, W, H) => {
    const s = W / (2 * HW), X = m => W / 2 + m * s, Y = m => H / 2 + m * s;
    for (let x = 0; x < W; x += 7) { const v = rr(); g.fillStyle = `rgb(${200 + v * 22 | 0},${152 + v * 18 | 0},${98 + v * 14 | 0})`; g.fillRect(x, 0, 7, H); }
    g.fillStyle = 'rgba(80,50,25,.28)'; for (let x = 0; x < W; x += 7) { let y = rr() * 200; while (y < H) { g.fillRect(x, y, 7, 1.5); y += 110 + rr() * 170; } }
    g.fillStyle = 'rgba(60,40,20,.16)'; for (let x = 0; x < W; x += 7) g.fillRect(x, 0, 1, H);
    g.lineWidth = 5; g.strokeStyle = '#f4f1ea';
    g.strokeRect(X(-14), Y(-7.5), 28 * s, 15 * s); g.beginPath(); g.moveTo(X(0), Y(-7.5)); g.lineTo(X(0), Y(7.5)); g.stroke();
    g.beginPath(); g.arc(X(0), Y(0), 1.8 * s, 0, Math.PI * 2); g.stroke();
    for (const k of [-1, 1]) { g.beginPath(); g.arc(X(k * 12.4), Y(0), 6.75 * s, k < 0 ? -Math.PI / 2 : Math.PI / 2, k < 0 ? Math.PI / 2 : Math.PI * 1.5); g.stroke(); g.strokeRect(k < 0 ? X(-14) : X(14 - 5.8), Y(-2.45), 5.8 * s, 4.9 * s); g.beginPath(); g.arc(X(k * 8.2), Y(0), 1.8 * s, 0, Math.PI * 2); g.stroke(); }
    g.strokeStyle = '#2f7fd0'; g.lineWidth = 4; g.strokeRect(X(-9), Y(-4.5), 18 * s, 9 * s); g.beginPath(); g.moveTo(X(-3), Y(-4.5)); g.lineTo(X(-3), Y(4.5)); g.moveTo(X(3), Y(-4.5)); g.lineTo(X(3), Y(4.5)); g.stroke();
    g.fillStyle = 'rgba(30,90,170,.35)'; g.beginPath(); g.arc(X(0), Y(0), 1.75 * s, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(255,255,255,.85)'; g.font = `bold ${1.1 * s | 0}px Jua, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('별솔', X(0), Y(0));
  });
}
function curtainTex(c, col = [120, 22, 34]) { return c.ctex(256, 64, (g, w, h) => { for (let x = 0; x < w; x++) { const v = Math.sin(x / w * Math.PI * 14) * .5 + .5; g.fillStyle = `rgb(${col.map(q => q * (.55 + .45 * v) | 0).join(',')})`; g.fillRect(x, 0, 1, h); } }, [1, 1]); }
function panelWallTex(c) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#e9e2d2'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(120,100,70,.08)'; for (let i = 0; i < 2200; i++) g.fillRect(rr() * w, rr() * h, 2, 2); g.strokeStyle = 'rgba(120,100,70,.25)'; g.lineWidth = 2; g.strokeRect(1, 1, w - 2, h - 2); }, [1, 1]); }
function facadeTex(c, floors, cols, o = {}) {
  return c.ctex(1024, Math.round(1024 * floors * 4.2 / (cols * 3.4)), (g, W, H) => {
    g.fillStyle = o.wall || '#cfc8ba'; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(0,0,0,.05)'; for (let y = 0; y < H; y += 6) g.fillRect(0, y, W, 1);
    const fw = W / cols, fh = H / floors;
    for (let f = 0; f < floors; f++) { g.fillStyle = '#a79f90'; g.fillRect(0, f * fh + fh * .92, W, fh * .08);
      for (let k = 0; k < cols; k++) { const x = k * fw + fw * .12, y = f * fh + fh * .22, ww = fw * .76, hh = fh * .58; const lit = o.lit && o.lit(f, k);
        g.fillStyle = lit ? lit : (rr() < .5 ? '#1c2836' : '#223244'); g.fillRect(x, y, ww, hh);
        if (o.inside) o.inside(g, f, k, x, y, ww, hh);
        g.strokeStyle = '#8d949b'; g.lineWidth = 3; g.strokeRect(x, y, ww, hh); g.beginPath(); g.moveTo(x + ww / 2, y); g.lineTo(x + ww / 2, y + hh); g.stroke();
        g.fillStyle = '#f4f7fa'; g.fillRect(x - 3, y + hh, ww + 6, 5); g.fillStyle = 'rgba(255,255,255,.08)'; g.beginPath(); g.moveTo(x, y + hh); g.lineTo(x + ww * .35, y); g.lineTo(x + ww * .5, y); g.lineTo(x + ww * .15, y + hh); g.fill(); } }
  });
}
function nightSkyTex(c) { return c.ctex(1024, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#05080f'); gr.addColorStop(.42, '#111a29'); gr.addColorStop(.5, '#2a3343'); gr.addColorStop(.53, '#1a1f28'); gr.addColorStop(1, '#0b0d12'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) { const x = rr() * w, y = h * (.12 + rr() * .3), r = 30 + rr() * 90; const cg = g.createRadialGradient(x, y, 0, x, y, r); cg.addColorStop(0, 'rgba(120,130,150,.18)'); cg.addColorStop(1, 'rgba(120,130,150,0)'); g.fillStyle = cg; g.fillRect(x - r, y - r, r * 2, r * 2); }
  const mx = w * .62, my = h * .26; const mg = g.createRadialGradient(mx, my, 0, mx, my, 70); mg.addColorStop(0, 'rgba(230,236,255,.55)'); mg.addColorStop(.25, 'rgba(200,210,240,.18)'); mg.addColorStop(1, 'rgba(200,210,240,0)'); g.fillStyle = mg; g.fillRect(mx - 70, my - 70, 140, 140);
  g.fillStyle = 'rgba(255,190,120,.10)'; g.fillRect(0, h * .47, w, h * .04); }); }
function mountainTex(c) { return c.ctex(1024, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#10141b'; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 8) g.lineTo(x, h * (.35 + .25 * Math.sin(x * .011) + .12 * Math.sin(x * .037 + 1) + .05 * Math.sin(x * .13))); g.lineTo(w, h); g.fill(); g.fillStyle = 'rgba(220,230,240,.12)'; for (let i = 0; i < 400; i++) g.fillRect(rr() * w, h * (.4 + rr() * .5), 2, 1); }); }

/* 우리 반 등신대 36명 그림(8×5 칸) */
const DREAMS = ['의사', '과학자', '요리사', '가수', '축구 선수', '선생님', '소방관', '화가', '작가', '경찰관', '프로그래머', '수의사', '건축가', '우주 비행사', '제빵사', '영상 PD', '배우', '기자', '디자이너', '수영 선수', '농부', '간호사', '조종사', '발명가', '로봇 공학자', '사진작가', '피아니스트', '야구 선수', '사육사', '아나운서', '고고학자', '기상 캐스터', '아직 고민 중', '웹툰 작가', '댄서', '탐험가'];
const ME_I = 32; // 18번(나)
function kidAtlas(c) {
  return c.ctex(1024, 1024, (g) => {
    g.clearRect(0, 0, 1024, 1024);
    const hairs = ['#1c1815', '#3e2723', '#2b2420', '#5d4037', '#141414'], tops = ['#e53935', '#1e88e5', '#43a047', '#fdd835', '#8e24aa', '#fb8c00', '#00897b', '#f06292', '#5c6bc0', '#ffffff', '#6d4c41', '#26c6da'];
    for (let i = 0; i < 36; i++) { const col = i % 8, row = i / 8 | 0, ox = col * 128, oy = row * 200; const hair = hairs[(i * 7) % 5], top = tops[(i * 5 + 3) % 12], style = (i * 3) % 4;
      g.save(); g.translate(ox, oy);
      /* 판지 테두리(흰 여백) */ g.fillStyle = '#f6f1e6'; g.beginPath(); g.arc(64, 62, 41, 0, Math.PI * 2); g.fill(); g.beginPath(); g.roundRect(14, 92, 100, 106, 18); g.fill();
      g.fillStyle = top; g.beginPath(); g.roundRect(22, 98, 84, 100, 16); g.fill(); g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(60, 104, 8, 92);
      g.fillStyle = '#f2c9a5'; g.beginPath(); g.arc(64, 64, 33, 0, Math.PI * 2); g.fill();
      g.fillStyle = hair; if (style === 0) { g.beginPath(); g.arc(64, 56, 34, Math.PI, 0); g.fill(); }
      else if (style === 1) { g.beginPath(); g.arc(64, 58, 35, Math.PI * .9, Math.PI * 2.1); g.fill(); g.fillRect(29, 56, 12, 34); g.fillRect(87, 56, 12, 34); }
      else if (style === 2) { g.beginPath(); g.arc(64, 54, 34, Math.PI, 0); g.fill(); g.beginPath(); g.arc(96, 46, 11, 0, Math.PI * 2); g.fill(); }
      else { for (let k = 0; k < 9; k++) { g.beginPath(); g.arc(34 + k * 7.5, 38 + Math.abs(k - 4) * 2.5, 9, 0, Math.PI * 2); g.fill(); } }
      g.fillStyle = '#222'; g.beginPath(); g.arc(52, 68, 3.6, 0, Math.PI * 2); g.arc(76, 68, 3.6, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#a3322b'; g.lineWidth = 3; g.beginPath(); g.arc(64, 78, 9, .15 * Math.PI, .85 * Math.PI); g.stroke(); g.fillStyle = 'rgba(255,120,110,.35)'; g.beginPath(); g.arc(44, 80, 6, 0, Math.PI * 2); g.arc(84, 80, 6, 0, Math.PI * 2); g.fill();
      /* 꿈 팻말 */ g.fillStyle = i === ME_I ? '#fff59d' : '#ffffff'; g.fillRect(24, 128, 80, 40); g.strokeStyle = '#555'; g.lineWidth = 2; g.strokeRect(24, 128, 80, 40);
      g.fillStyle = '#333'; g.font = '13px Jua, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(i === ME_I ? '나의 꿈' : '나의 꿈', 64, 138); g.font = `${DREAMS[i].length > 4 ? 13 : 16}px Jua, sans-serif`; g.fillStyle = '#c62828'; g.fillText(DREAMS[i], 64, 157);
      g.fillStyle = 'rgba(0,0,0,.55)'; g.font = '13px Jua, sans-serif'; g.fillText(`${i < 18 ? 1 : 2}반 ${i % 18 + 1}번`, 64, 186);
      g.restore(); }
  });
}
function firemanCutTex(c) {
  return c.ctex(256, 512, (g, w, h) => { g.clearRect(0, 0, w, h);
    g.fillStyle = '#f6f1e6'; g.beginPath(); g.roundRect(18, 70, 220, 440, 30); g.fill(); g.beginPath(); g.arc(128, 92, 78, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#2d3a46'; g.beginPath(); g.roundRect(32, 160, 192, 340, 26); g.fill();
    g.fillStyle = '#d9e021'; for (const y of [300, 420]) g.fillRect(32, y, 192, 16); g.fillStyle = '#c0c6cc'; for (const y of [304, 424]) g.fillRect(32, y, 192, 6);
    g.fillStyle = '#ffca28'; g.beginPath(); g.arc(128, 86, 66, Math.PI, 0); g.fill(); g.fillRect(56, 82, 144, 12); g.fillStyle = '#c62828'; g.font = '22px Jua, sans-serif'; g.textAlign = 'center'; g.fillText('119', 128, 58);
    g.fillStyle = '#121619'; g.beginPath(); g.ellipse(128, 128, 50, 46, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = 'rgba(160,200,230,.55)'; g.beginPath(); g.ellipse(128, 120, 40, 32, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#f2c9a5'; g.beginPath(); g.ellipse(128, 126, 28, 24, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = '#222'; g.beginPath(); g.arc(117, 122, 3.5, 0, Math.PI * 2); g.arc(139, 122, 3.5, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#30363c'; g.beginPath(); g.arc(128, 160, 17, 0, Math.PI * 2); g.fill(); g.fillStyle = '#9aa3ab'; g.beginPath(); g.arc(128, 160, 8, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#ffffff'; g.font = '20px Jua, sans-serif'; g.fillText('119 안전 교육', 128, 240); g.fillText('완강기 체험', 128, 268);
  });
}

/* ---------- 작은 모형 ---------- */
/* 구멍 뚫린 벽: x 위치의 세로 벽(z0~z1, y0~y1)에 holes [{z0,z1,y0,y1}]를 비워 상자로 쌓아요 */
function holeWall(c, m, x, th, z0, z1, y0, y1, holes) {
  const { THREE, box, at } = c; const g = new THREE.Group(); const zs = [z0, z1]; holes.forEach(h => zs.push(h.z0, h.z1)); const ZS = [...new Set(zs)].filter(z => z >= z0 && z <= z1).sort((a, b) => a - b);
  for (let i = 0; i < ZS.length - 1; i++) { const a = ZS[i], b = ZS[i + 1]; if (b - a < 1e-3) continue; const mid = (a + b) / 2; const hs = holes.filter(h => h.z0 <= mid && h.z1 >= mid).sort((p, q) => p.y0 - q.y0); let y = y0;
    for (const h of hs) { if (h.y0 > y) g.add(at(box(th, h.y0 - y, b - a, m), x, (y + h.y0) / 2, mid)); y = Math.max(y, h.y1); }
    if (y1 > y) g.add(at(box(th, y1 - y, b - a, m), x, (y + y1) / 2, mid)); }
  return g;
}
/* 미닫이 창 한 틀(가운데 z, 아래 y0, 위 y1). 동쪽 벽 안쪽 면 x에 붙여요. 열 수 있는 유리 하나를 돌려줘요 */
function slideWindow(c, x, z, y0, y1, w) {
  const { THREE, M, box, at } = c; const g = new THREE.Group(); const fm = M(0xb8bec4, { r: .35, m: .6 });
  const glass = new THREE.MeshStandardMaterial({ color: 0xc8dcec, roughness: .05, metalness: .1, transparent: true, opacity: .14, depthWrite: false, side: THREE.DoubleSide });
  const h = y1 - y0, yc = (y0 + y1) / 2;
  g.add(at(box(.14, .06, w, fm), x, y0 + .03, z)); g.add(at(box(.14, .06, w, fm), x, y1 - .03, z)); for (const k of [-1, 1]) g.add(at(box(.14, h, .06, fm), x, yc, z + k * (w / 2 - .03)));
  const panes = [-1, 1].map(k => { const p = new THREE.Group(); p.position.set(x + (k < 0 ? -.03 : .03), 0, z + k * w / 4); g.add(p); const pw = w / 2 + .03;
    p.add(at(box(.035, .05, pw, fm), 0, y0 + .08, 0)); p.add(at(box(.035, .05, pw, fm), 0, y1 - .08, 0)); for (const q of [-1, 1]) p.add(at(box(.035, h - .1, .05, fm), 0, yc, q * (pw / 2 - .025)));
    const gp = new THREE.Mesh(new THREE.PlaneGeometry(pw - .06, h - .2), glass); gp.rotation.y = Math.PI / 2; gp.position.y = yc; gp.renderOrder = 3; p.add(gp); return { p, k, z0: z + k * w / 4 }; });
  return { g, panes };
}
function tentMesh(c, col) {
  const { THREE, M, box, at } = c; const g = new THREE.Group(); const m = M(col, { r: .8, side: THREE.DoubleSide });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 7, 0, Math.PI * 2, 0, Math.PI / 2), m); dome.scale.set(.95, 1.12, 1.0); g.add(dome);
  const fly = new THREE.Mesh(new THREE.SphereGeometry(1.01, 16, 3, 0, Math.PI * 2, 0, Math.PI / 5), M(0xf5f5f5, { r: .7 })); fly.scale.set(.95, 1.12, 1.0); g.add(fly);
  const door = new THREE.Mesh(new THREE.CircleGeometry(.5, 16, 0, Math.PI), M(0x23272b, { r: .9 })); door.position.set(0, .01, .99); door.scale.set(1, 1.6, 1); g.add(door);
  const bm = M(0x2b2b2b, { r: .6 }); for (const k of [-1, 1]) { const arc = new THREE.Mesh(new THREE.TorusGeometry(1.0, .012, 4, 18, Math.PI), bm); arc.rotation.y = k * Math.PI / 4; arc.scale.set(.96, 1.13, 1.0); g.add(arc); }
  return g;
}
/* 방독면(공기 호흡기 면체)을 쓴 소방관 */
function fireman(c, o = {}) {
  const { THREE, M, box, cyl, sph, at } = c; const p = person(c, { top: 0x2d3a46, bot: 0x2d3a46, shoe: 0x111111, skin: 0xf0c8a2, s: o.s || 1 });
  const hip = .8, y = hip + .84; const yel = M(0xd9e021, { r: .5, e: 0x9aa400, ei: .25 });
  for (const yy of [hip + .12, hip + .4]) p.inner.add(at(cyl(.215, .215, .05, yel, 16), 0, yy, 0)); for (const k of [-1, 1]) p.inner.add(at(box(.16, .04, .18, yel), k * .085, .3, 0));
  p.inner.add(at(cyl(.09, .09, .55, M(0xe0b000, { r: .35, m: .5 }), 12), 0, hip + .35, -.26));
  const helmet = new THREE.Group(); helmet.position.y = y; p.inner.add(helmet); const hmM = c.MD && c.MD('helmet'), mkM = c.MD && c.MD('mask');
  if (hmM) helmet.add(hmM); else {
  helmet.add(at(new THREE.Mesh(new THREE.SphereGeometry(.205, 18, 9, 0, Math.PI * 2, 0, Math.PI / 2), M(0xffc61a, { r: .35 })), 0, .04, -.01));
  const brim = at(cyl(.25, .25, .025, M(0xffc61a, { r: .35 }), 20), 0, .04, -.03); helmet.add(brim);
  helmet.add(at(box(.06, .04, .04, M(0xffffff, { e: 0xffffff, ei: 1 })), 0, .12, .19)); }
  const mask = new THREE.Group(); mask.position.y = y; p.inner.add(mask); if (mkM) mask.add(mkM); else {
  const vis = sph(.19, new THREE.MeshStandardMaterial({ color: 0x0c1014, roughness: .08, metalness: .6 }), 18); vis.scale.set(1, 1.12, .78); vis.position.set(0, -.02, .06); mask.add(vis);
  const snout = at(cyl(.06, .075, .12, M(0x2a2f34, { r: .5 }), 14), 0, -.1, .2); snout.rotation.x = Math.PI / 2; mask.add(snout); mask.add(at(cyl(.035, .035, .02, M(0x9aa3ab, { m: .7 }), 12), 0, -.1, .27).rotateX(Math.PI / 2));
  const hose = new THREE.Mesh(new THREE.TorusGeometry(.18, .022, 6, 14, Math.PI * .8), M(0x1d1f22, { r: .7 })); hose.position.set(.1, -.3, .05); hose.rotation.set(0, Math.PI / 2, 1.9); mask.add(hose); }
  const eyes = []; for (const k of [-1, 1]) { const e = sprite(c, glowTex(c, '220,240,255'), .13, 1); e.position.set(k * .07, .02, .22); mask.add(e); eyes.push(e); }
  Object.assign(p, { helmet, mask, eyes }); return compactPerson(c, p, [mask]);
}
/* 사람 모형의 움직이지 않는 부분을 재질별로 합쳐 그리기 횟수를 줄여요 */
function compactPerson(c, p, skip = []) { const f = flatten(c, p.inner, [...p.arms, ...skip]); p.g.remove(p.inner); p.g.add(f); p.inner = f; return p; }
/* 손전등을 든 아이 */
function kid(c, o) { const p = person(c, { s: .88, top: o.top, bot: o.bot ?? 0x37474f, hair: o.hair ?? 0x1c1815, bob: o.bob, pony: o.pony, shoe: 0x37474f, glasses: o.glasses });
  if (o.hat) p.head.add(at3(new c.THREE.Mesh(new c.THREE.SphereGeometry(.203, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), c.M(o.hat, { r: .9 })), 0, .03, 0));
  const fl = new c.THREE.Group(); fl.position.set(0, -.52, .08); p.arms[1].add(fl); fl.add(c.at(c.cyl(.025, .025, .14, c.M(0x37474f), 8), 0, 0, 0).rotateX(Math.PI / 2)); const gl = sprite(c, glowTex(c, '255,244,214'), .55, .95); gl.material.fog = false; gl.position.z = .1; fl.add(gl); p.arms[1].rotation.x = -.9; p.glow = gl; return compactPerson(c, p); }

/* ---------- 강당 전체(방 2와 방 3이 함께 써요) ---------- */
function buildHall(c, o = {}) {
  const { THREE, M, box, cyl, sph, at } = c; const G = new THREE.Group(); const S = new THREE.Group(); G.add(S); const R = { G };
  const T = { floor: gymFloorTex(c), cur: curtainTex(c), wall: panelWallTex(c) };
  /* 바닥 · 천장 · 트러스 */
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(2 * HW, 2 * HD), M(0xffffff, { map: T.floor, r: .45 })); fl.rotation.x = -Math.PI / 2; S.add(fl);
  const ce = new THREE.Mesh(new THREE.PlaneGeometry(2 * HW, 2 * HD + 4.6), M(0x3b3f45, { r: .9 })); ce.rotation.x = Math.PI / 2; ce.position.set(0, HH + .6, -2.3); S.add(ce);
  const tm = M(0x6b7178, { r: .5, m: .5 });
  for (let z = -10; z <= 10; z += 4) { S.add(at(box(2 * HW, .12, .14, tm), 0, HH - .2, z)); S.add(at(box(2 * HW, .12, .14, tm), 0, HH + .5, z)); for (let x = -HW + 1; x < HW; x += 2) { const d = at(box(.06, .9, .06, tm), x, HH + .15, z); d.rotation.z = (x / 2 | 0) % 2 ? .6 : -.6; S.add(d); } }
  R.lamps = []; const lampOff = M(0xd8dde2, { r: .3, e: 0xfff4dc, ei: 0 }); R.lampM = lampOff;
  for (let x = -12; x <= 12; x += 6) for (let z = -8; z <= 8; z += 8) { S.add(at(cyl(.32, .4, .3, M(0x4a4f55, { r: .5, m: .5 }), 14), x, HH - .55, z)); S.add(at(cyl(.36, .36, .03, lampOff, 14), x, HH - .71, z)); S.add(at(cyl(.015, .015, .5, tm, 4), x, HH - .2, z)); }
  /* 벽 */ const wallM = M(0xffffff, { map: T.wall, r: .85 }), woodM = M(0x9a6b3f, { r: .6 }), facM = M(0xcfc8ba, { r: .9 });
  const holes = WIN_Z.flatMap(z => [{ z0: z - WIN_W / 2, z1: z + WIN_W / 2, y0: WIN_Y0, y1: WIN_Y1 }, { z0: z - WIN_W / 2, z1: z + WIN_W / 2, y0: CL_Y0, y1: CL_Y1 }]);
  S.add(holeWall(c, wallM, HW + .03, .06, -HD, HD, WIN_Y0, HH + .6, holes)); S.add(at(box(.08, WIN_Y0, 2 * HD, woodM), HW - .02, WIN_Y0 / 2, 0));
  S.add(holeWall(c, facM, HW + .2, .26, -HD - .3, HD + .3, -.3, HH + 1.0, holes)); S.add(at(box(.3, .3, 2 * HD + .6, M(0xb7b0a3, { r: .9 })), HW + .2, -.15, 0));
  const wcl = new THREE.Mesh(new THREE.PlaneGeometry(2 * HD, HH + .6), wallM); wcl.rotation.y = Math.PI / 2; wcl.position.set(-HW, (HH + .6) / 2, 0); S.add(wcl); S.add(at(box(.08, 1.1, 2 * HD, woodM), -HW + .02, .55, 0));
  const ws = new THREE.Mesh(new THREE.PlaneGeometry(2 * HW, HH + .6), wallM); ws.rotation.y = Math.PI; ws.position.set(0, (HH + .6) / 2, HD); S.add(ws); S.add(at(box(2 * HW, 1.1, .08, woodM), 0, .55, HD - .02));
  for (const s of [-1, 1]) { const wn = new THREE.Mesh(new THREE.PlaneGeometry(HW - STG.hx, HH + .6), wallM); wn.position.set(s * (HW + STG.hx) / 2, (HH + .6) / 2, -HD); S.add(wn); S.add(at(box(HW - STG.hx, 1.1, .08, woodM), s * (HW + STG.hx) / 2, .55, -HD + .02)); }
  const wtop = new THREE.Mesh(new THREE.PlaneGeometry(2 * STG.hx, HH + .6 - STG.open), wallM); wtop.position.set(0, (HH + .6 + STG.open) / 2, -HD); S.add(wtop);
  /* 서쪽 높은 창(뒷산 밤 풍경) */ const hillT = c.ctex(256, 128, (g, w, h) => { g.fillStyle = '#0c1420'; g.fillRect(0, 0, w, h); g.fillStyle = '#060a10'; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 8) g.lineTo(x, h * .45 + Math.sin(x * .05) * 14 + rr() * 8); g.lineTo(w, h); g.fill(); g.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 60; i++) g.fillRect(rr() * w, rr() * h, 1.5, 1.5); });
  for (const z of [-8, -3.5, 1, 5]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(WIN_W, CL_Y1 - CL_Y0), new THREE.MeshBasicMaterial({ map: hillT, color: 0x8899aa })); p.rotation.y = Math.PI / 2; p.position.set(-HW + .02, (CL_Y0 + CL_Y1) / 2, z); S.add(p); S.add(at(box(.1, .08, WIN_W + .1, M(0xb8bec4, { m: .5 })), -HW + .05, CL_Y0, z)); S.add(at(box(.1, .08, WIN_W + .1, M(0xb8bec4, { m: .5 })), -HW + .05, CL_Y1, z)); S.add(at(box(.1, CL_Y1 - CL_Y0, .06, M(0xb8bec4, { m: .5 })), -HW + .05, (CL_Y0 + CL_Y1) / 2, z)); }
  /* 동쪽 창들 + 커튼 */ R.wins = {};
  for (const z of WIN_Z) { const w = slideWindow(c, HW - .02, z, WIN_Y0, WIN_Y1, WIN_W); G.add(w.g); R.wins[z] = w; const w2 = slideWindow(c, HW - .02, z, CL_Y0, CL_Y1, WIN_W); S.add(w2.g);
    S.add(at(box(.3, .05, WIN_W + .2, M(0xe6e2da, { r: .7 })), HW - .1, WIN_Y0 - .02, z)); S.add(at(box(.28, .07, WIN_W + .2, M(0xf4f7fa, { r: .9 })), HW + .42, WIN_Y0 - .04, z));
    for (const k of [-1, 1]) { const cu = at(box(.18, WIN_Y1 - WIN_Y0 + 1.1, .55, M(0xffffff, { map: T.cur, r: .9 })), HW - .25, (WIN_Y0 + WIN_Y1 + 1.1) / 2 - .3, z + k * (WIN_W / 2 + .35)); S.add(cu); } }
  S.add(at(box(.16, .12, 2 * HD - .4, M(0x8d949b, { m: .6 })), HW - .2, WIN_Y1 + .85, 0));
  /* 무대 */ const stM = M(0x5a3b26, { r: .6 }), stTop = M(0xffffff, { map: plankTex(c, [6, 2], [150, 100, 60]), r: .55 });
  S.add(at(box(2 * STG.hx, STG.y, .1, stM), 0, STG.y / 2, STG.z1 - .05)); const sTop = at(box(2 * STG.hx + 2.2, .06, STG.z1 - STG.z0, stTop), 0, STG.y, (STG.z0 + STG.z1) / 2); S.add(sTop);
  S.add(at(box(2 * STG.hx + 4, 9, .2, M(0x2a2420, { r: .9 })), 0, 4.5, STG.z0 - .1));
  for (const s of [-1, 1]) { S.add(at(box(1.1, STG.open, .5, M(0x6b1a24, { map: T.cur, r: .9 })), s * (STG.hx - .5), STG.open / 2 + STG.y / 2, STG.z1 - .4)); S.add(at(box(.3, STG.open, 4.6, M(0x221c18, { r: .9 })), s * (STG.hx + .2), STG.open / 2, (STG.z0 + STG.z1) / 2)); }
  S.add(at(box(2 * STG.hx, 1.0, .4, M(0x6b1a24, { map: T.cur, r: .9 })), 0, STG.open - .5, STG.z1 - .3));
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) S.add(at(box(1.4, .4 * (i + 1), .4, M(0x5a3b26, { r: .7 })), s * (STG.hx + .6), .2 * (i + 1), STG.z1 + 1.0 - i * .4));
  const ban = screen(c, 9, 1.0, 1024, 114, (g, w, h) => { g.fillStyle = '#1c3d6e'; g.fillRect(0, 0, w, h); g.strokeStyle = '#ffd54f'; g.lineWidth = 6; g.strokeRect(6, 6, w - 12, h - 12); TXT(g, '⭐ 별솔초 6학년 「학교에서 하룻밤」 캠프 ⭐', w / 2, h / 2 + 4, 56, '#fff8e1'); });
  ban.position.set(0, STG.open + .9, -HD + .03); S.add(ban);
  /* 학예회 무대 세트 ‘구름 위 학교’ */ const cloudT = c.ctex(256, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#f4f6fb'; for (const [x, y, r] of [[60, 80, 40], [110, 60, 52], [170, 70, 45], [210, 88, 32], [128, 96, 40]]) { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); } g.strokeStyle = '#c9d2e3'; g.lineWidth = 3; g.beginPath(); g.moveTo(24, 120); g.lineTo(240, 120); g.stroke(); });
  const cloudM = new THREE.MeshStandardMaterial({ map: cloudT, transparent: false, alphaTest: .5, roughness: .9, side: THREE.DoubleSide });
  for (const [x, y, z, s] of [[-6, 2.2, -14.4, 3.2], [-1.5, 1.8, -13.8, 2.6], [4.5, 2.4, -14.6, 3.6], [7.5, 1.7, -13.2, 2.2], [-7.6, 1.6, -12.8, 2.0], [1.8, 4.8, -14.8, 2.8], [-4, 5.4, -14.9, 2.4]]) { const cl = new THREE.Mesh(new THREE.PlaneGeometry(s, s / 2), cloudM); cl.position.set(x, y + STG.y * .5, z); S.add(cl); }
  const schT = c.ctex(256, 192, (g, w, h) => { g.fillStyle = '#f2e3c6'; g.fillRect(20, 60, 216, 132); g.fillStyle = '#b5523b'; g.beginPath(); g.moveTo(10, 64); g.lineTo(128, 10); g.lineTo(246, 64); g.fill(); g.fillStyle = '#6d8fb8'; for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) g.fillRect(34 + i * 52, 78 + j * 52, 34, 34); g.fillStyle = '#5d4037'; g.fillRect(112, 140, 32, 52); TXT(g, '별솔초', 128, 46, 22, '#fff'); });
  const sch = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.4), new THREE.MeshStandardMaterial({ map: schT, roughness: .9 })); sch.position.set(-1.2, 4.2, -14.7); S.add(sch);
  const moon = new THREE.Mesh(new THREE.CircleGeometry(1.1, 28), M(0xfff3c4, { e: 0x6b5d2a, ei: .3 })); moon.position.set(5.8, 5.6, -14.95); S.add(moon);
  /* 연무기(무대 앞 왼쪽) */ const fogG = new THREE.Group(); fogG.position.set(FOG_P.x, STG.y + .03, FOG_P.z); G.add(fogG); R.fogG = fogG;
  fogG.add(at(box(.62, .34, .38, M(0x1b1d20, { r: .5, m: .3 })), 0, .17, 0)); fogG.add(at(cyl(.06, .07, .2, M(0x3a3d41, { m: .5 }), 10), .2, .2, .25).rotateX(Math.PI / 2));
  for (const k of [-1, 1]) fogG.add(at(box(.04, .04, .3, M(0x777e85, { m: .6 })), k * .27, .36, 0)); fogG.add(at(box(.5, .04, .04, M(0x777e85, { m: .6 })), 0, .36, -.15));
  fogG.add(at(cyl(.07, .07, .22, M(0xd6dde4, { t: true, op: .5 }), 10), -.18, .45, -.05));
  R.fogScr = screen(c, .22, .1, 256, 116, (g, w, h) => fogScreenDraw(g, w, h, 'on')); R.fogScr.position.set(-.12, .22, .195); fogG.add(R.fogScr);
  R.fogLed = at(sph(.018, M(0xff1744, { e: 0xff1744, ei: 2 }), 8), .12, .26, .195); fogG.add(R.fogLed);
  const cable = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-.31, .1, 0), new THREE.Vector3(-1.2, 0, -.6), new THREE.Vector3(-2.6, 0, -2.2), new THREE.Vector3(-3.4, 0, -3.6)]), 16, .012, 5), M(0x111111)); fogG.add(cable);
  /* 피아노(무대 오른쪽) */ const pi = new THREE.Group(); pi.position.set(6.2, STG.y, -13.2); pi.rotation.y = -.35; S.add(pi); const pk = M(0x0c0c0e, { r: .15, m: .2 });
  pi.add(at(box(1.55, 1.25, .62, pk), 0, .62, 0)); pi.add(at(box(1.5, .06, .28, pk), 0, .74, .42)); pi.add(at(box(1.42, .03, .2, M(0xf6f3ea, { r: .4 })), 0, .78, .45)); for (let i = 0; i < 36; i++) if (i % 7 !== 2 && i % 7 !== 6) pi.add(at(box(.018, .025, .11, pk), -.68 + i * .039, .8, .41));
  pi.add(at(box(.6, .4, .02, M(0xffffff, { r: .9 })), 0, 1.1, .33)); pi.add(at(box(.9, .5, .4, M(0x3e2723, { r: .7 })), 0, .25, 1.1));
  /* 무대 옆 바닥: 의상 행거 · 일정표 이젤 */ const rack = new THREE.Group(); rack.position.set(-12.6, 0, -9.4); S.add(rack); const rm = M(0x9aa3ab, { m: .7, r: .3 });
  for (const k of [-1, 1]) { rack.add(at(cyl(.02, .02, 1.6, rm, 6), k * .7, .8, 0)); rack.add(at(box(.04, .04, .5, rm), k * .7, .03, 0)); } rack.add(at(cyl(.018, .018, 1.44, rm, 6), 0, 1.58, 0).rotateZ(Math.PI / 2));
  const cos = [[0xffffff, '구름'], [0x90caf9, '하늘'], [0xfff176, '별'], [0x4e342e, '나무'], [0xffffff, '구름']]; cos.forEach(([col], i) => { const x = -.55 + i * .27; rack.add(at(box(.02, .14, .02, rm), x, 1.5, 0)); rack.add(at(box(.24, .7, .1, M(col, { r: .9 })), x, 1.08, 0)); });
  const easel = new THREE.Group(); easel.position.set(11.6, 0, -9.7); easel.rotation.y = -.4; S.add(easel); const em = M(0x8d6e63, { r: .7 });
  for (const k of [-1, 1]) { const l = at(box(.05, 1.9, .05, em), k * .45, .95, 0); l.rotation.z = k * .08; easel.add(l); } easel.add(at(box(.05, 1.6, .05, em), 0, .8, -.4).rotateX(-.25));
  const sch2 = screen(c, 1.1, 1.4, 256, 326, (g, w, h) => { g.fillStyle = '#fffdf3'; g.fillRect(0, 0, w, h); TXT(g, '캠프 일정표', w / 2, 30, 30, '#1c3d6e'); for (let i = 0; i < 9; i++) { g.fillStyle = 'rgba(30,60,110,.35)'; g.fillRect(24, 62 + i * 28, 70, 12); g.fillRect(104, 62 + i * 28, 120 - (i % 3) * 20, 12); } g.fillStyle = '#e53935'; g.fillRect(24, 300, 200, 14); }); sch2.position.set(0, 1.35, .04); easel.add(sch2);
  /* LED 모닥불 */ const camp = new THREE.Group(); camp.position.set(CAMP.x, 0, CAMP.z); G.add(camp); R.camp = camp;
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; camp.add(at(sph(.13, M(0x8a8f96, { r: .9 }), 8), Math.cos(a) * .62, .07, Math.sin(a) * .62)); }
  for (let i = 0; i < 4; i++) { const lg = at(cyl(.07, .08, 1.0, M(0x6d4c41, { r: .9 }), 8), 0, .12, 0); lg.rotation.set(Math.PI / 2 - .3, i * Math.PI / 2, 0); camp.add(lg); }
  camp.add(at(cyl(.18, .2, .14, M(0x222222, { r: .5 }), 12), 0, .1, 0));
  R.flames = []; const fT = c.ctex(64, 128, (g, w, h) => { const gr = g.createLinearGradient(0, h, 0, 0); gr.addColorStop(0, '#ff6d00'); gr.addColorStop(.6, '#ffab00'); gr.addColorStop(1, '#fff3c0'); g.fillStyle = gr; g.beginPath(); g.moveTo(w / 2, 0); g.quadraticCurveTo(w, h * .6, w * .8, h); g.lineTo(w * .2, h); g.quadraticCurveTo(0, h * .6, w / 2, 0); g.fill(); });
  const fM = new THREE.MeshBasicMaterial({ map: fT, transparent: true, side: THREE.DoubleSide, depthWrite: false, opacity: .92 });
  for (let i = 0; i < 5; i++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(.34, .7), fM); f.position.set(Math.cos(i * 1.3) * .08, .5, Math.sin(i * 1.3) * .08); f.rotation.y = i * Math.PI / 5; camp.add(f); R.flames.push(f); }
  R.campGlow = sprite(c, glowTex(c, '255,150,60'), 2.6, .55); R.campGlow.position.y = .6; camp.add(R.campGlow);
  /* 텐트 36동: 두 겹 타원 */ R.tents = []; const tcols = [0xe57373, 0x64b5f6, 0x81c784, 0xffd54f, 0xba68c8, 0xff8a65, 0x4db6ac, 0x9575cd];
  const ring = (n, rx, rz, gaps) => { const span = Math.PI * 2 - gaps.length * .55; const out = []; let k = 0; const arcs = gaps.map((g0, i) => [g0 + .275, (gaps[(i + 1) % gaps.length] + (i + 1 === gaps.length ? Math.PI * 2 : 0)) - .275]); const lens = arcs.map(([a, b]) => b - a); const tot = lens.reduce((p, q) => p + q, 0);
    arcs.forEach(([a, b], i) => { const m = i === arcs.length - 1 ? n - k : Math.round(n * lens[i] / tot); for (let j = 0; j < m; j++) { const t = a + (b - a) * (j + .5) / m; out.push(t); } k += m; }); return out.map(t => [CAMP.x + rx * Math.cos(t), CAMP.z + rz * Math.sin(t), t]); };
  const inner = ring(14, 7, 3.7, [-Math.PI / 2, Math.PI / 2]), outer = ring(22, 12.6, 6.6, [-Math.PI / 2, 0, Math.PI / 2, Math.PI]);
  [...inner, ...outer].forEach(([x, z], i) => { const t = tentMesh(c, tcols[(i * 3) % 8]); t.position.set(x, 0, z); t.rotation.y = Math.atan2(CAMP.x - x, CAMP.z - z); S.add(t); R.tents.push({ x, z, i, ry: t.rotation.y });
    const nm = i === 6 ? '2-18' : i === 7 ? '2-5' : `${(i % 2) + 1}-${(i * 7) % 18 + 1}`; const tag = label(c, .36, .14, nm, '#ffffff', '#333', 18); tag.position.set(x + Math.sin(t.rotation.y) * .98 + Math.cos(t.rotation.y) * .42, .72, z + Math.cos(t.rotation.y) * .98 - Math.sin(t.rotation.y) * .42); tag.rotation.y = t.rotation.y; S.add(tag);
    const bag = at(box(.6, .1, 1.3, M([0x1565c0, 0xc62828, 0x2e7d32, 0x6a1b9a][i % 4], { r: .8 })), x + Math.sin(t.rotation.y) * 1.15, .05, z + Math.cos(t.rotation.y) * 1.15); bag.rotation.y = t.rotation.y; if (i % 3 === 0) S.add(bag); });
  R.myTent = R.tents[6]; R.edenTent = R.tents[7];
  /* 서쪽 벽: 체육 창고 문 · 농구 골대 · 소화기 · 포스터 */
  const doorM = M(0x2f6aa3, { r: .5, m: .3 });
  S.add(at(box(.1, 2.3, 1.4, doorM), -HW + .05, 1.15, STORE_Z)); S.add(at(box(.12, .06, .14, M(0xc0c6cc, { m: .8 })), -HW + .12, 1.05, STORE_Z + .5));
  const sgS = label(c, 1.3, .34, '체육 창고', '#ffffff', '#1c3d6e', 26); sgS.rotation.y = Math.PI / 2; sgS.position.set(-HW + .07, 2.6, STORE_Z); S.add(sgS);
  const hoop = new THREE.Group(); hoop.position.set(-HW, 0, HOOP_Z); G.add(hoop); R.hoop = hoop;
  hoop.add(at(box(.6, .1, .1, M(0x555b61, { m: .6 })), .3, 3.2, 0)); const bbT = c.ctex(256, 150, (g, w, h) => { g.fillStyle = '#f8f8f8'; g.fillRect(0, 0, w, h); g.strokeStyle = '#d32f2f'; g.lineWidth = 8; g.strokeRect(6, 6, w - 12, h - 12); g.strokeRect(w * .34, h * .45, w * .32, h * .42); });
  const bb = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.05), new THREE.MeshStandardMaterial({ map: bbT, roughness: .4 })); bb.rotation.y = Math.PI / 2; bb.position.set(.62, 3.45, 0); hoop.add(bb); hoop.add(at(box(.04, 1.1, 1.85, M(0x777e85, { m: .5 })), .6, 3.45, 0));
  const rim = new THREE.Mesh(new THREE.TorusGeometry(.23, .012, 6, 24), M(0xff6d00, { r: .4, m: .4 })); rim.rotation.x = Math.PI / 2; rim.position.set(.9, 3.05, 0); hoop.add(rim);
  const netT = c.ctex(128, 64, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#fff'; g.lineWidth = 2; for (let i = -8; i < 24; i++) { g.beginPath(); g.moveTo(i * 8, 0); g.lineTo(i * 8 + 40, h); g.stroke(); g.beginPath(); g.moveTo(i * 8 + 40, 0); g.lineTo(i * 8, h); g.stroke(); } });
  const net = new THREE.Mesh(new THREE.CylinderGeometry(.23, .15, .42, 16, 1, true), new THREE.MeshBasicMaterial({ map: netT, transparent: true, alphaTest: .3, side: THREE.DoubleSide, color: 0xdddddd })); net.position.set(.9, 2.83, 0); hoop.add(net);
  R.keyG = new THREE.Group(); R.keyG.position.set(.9, 2.72, 0); hoop.add(R.keyG); R.keyG.add(at(box(.025, .1, .008, M(0xd4af37, { m: .8, r: .3 })), 0, 0, 0)); R.keyG.add(at(box(.06, .045, .01, M(0xffeb3b, { r: .6 })), 0, -.07, 0));
  R.keyGlint = sprite(c, glowTex(c, '255,240,180'), .35, .0); R.keyGlint.position.set(.9, 2.74, 0); hoop.add(R.keyGlint);
  S.add(at(cyl(.09, .09, .5, M(0xd32f2f, { r: .4 }), 12), -HW + .3, .25, -8.6)); S.add(at(box(.08, .9, .6, M(0xc62828, { r: .5 })), -HW + .05, 1.3, -9.4));
  const lblF = label(c, .6, .18, '소화전', '#c62828', '#fff', 18); lblF.rotation.y = Math.PI / 2; lblF.position.set(-HW + .1, 1.95, -9.4); S.add(lblF);
  const post = screen(c, 1.1, 1.5, 256, 350, (g, w, h) => { g.fillStyle = '#fff8e1'; g.fillRect(0, 0, w, h); TXT(g, '6학년 과학 탐구', w / 2, 28, 22, '#6d4c41'); TXT(g, '연소와 소화', w / 2, 66, 40, '#d84315'); g.fillStyle = '#ffccbc'; g.beginPath(); g.moveTo(w / 2, 100); g.lineTo(w * .2, 230); g.lineTo(w * .8, 230); g.fill(); for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(80,60,40,.3)'; g.fillRect(30, 250 + i * 15, w - 60 - (i % 2) * 40, 8); } });
  post.rotation.y = Math.PI / 2; post.position.set(-HW + .03, 1.7, -7.0); S.add(post);
  /* 남쪽 벽: 출입문 · 화재 수신기 · 관람석 문 · 비상구 */
  for (const k of [-1, 1]) { S.add(at(box(1.5, 2.4, .1, M(0x8d6e63, { r: .6 })), k * .76, 1.2, HD - .05)); S.add(at(box(.5, .7, .02, M(0x9fb3c4, { r: .1, m: .2 })), k * .76, 1.6, HD - .11)); }
  const shut = screen(c, 3.1, .5, 256, 40, (g, w, h) => { g.fillStyle = '#7d858c'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(0,0,0,.35)'; for (let y = 0; y < h; y += 5) g.fillRect(0, y, w, 1.5); }); shut.rotation.y = Math.PI; shut.position.set(0, 2.62, HD - .06); S.add(shut);
  const pan = new THREE.Group(); pan.position.set(-6.5, 0, HD); S.add(pan); pan.add(at(box(.9, 1.1, .14, M(0xd9d2c0, { r: .6 })), 0, 1.5, -.07)); const pT = c.ctex(160, 200, (g, w, h) => { g.fillStyle = '#d9d2c0'; g.fillRect(0, 0, w, h); TXT(g, '화재 수신기', w / 2, 20, 18, '#333'); for (let i = 0; i < 6; i++) { g.fillStyle = i === 0 ? '#ff1744' : i === 3 ? '#ffab00' : '#5d6670'; g.beginPath(); g.arc(30, 52 + i * 24, 7, 0, Math.PI * 2); g.fill(); g.fillStyle = '#555'; g.fillRect(48, 48 + i * 24, 80, 8); } });
  R.panScr = new THREE.Mesh(new THREE.PlaneGeometry(.8, 1.0), new THREE.MeshBasicMaterial({ map: pT })); R.panScr.rotation.y = Math.PI; R.panScr.position.set(0, 1.5, -.15); pan.add(R.panScr);
  R.panLed = sprite(c, glowTex(c, '255,40,60'), .3, .8); R.panLed.position.set(.25, 1.78, -.2); pan.add(R.panLed);
  for (const [x, lab, col] of [[-13, '2층 관람석 ↑', '#1c3d6e'], [13, '비상구', '#1b5e20']]) { S.add(at(box(1.2, 2.2, .1, M(x < 0 ? 0x2f6aa3 : 0x7a8188, { r: .5, m: .3 })), x, 1.1, HD - .05)); const l = label(c, 1.3, .32, lab, '#ffffff', col, 22); l.rotation.y = Math.PI; l.position.set(x, 2.55, HD - .06); S.add(l); }
  const exitT = c.ctex(256, 96, (g, w, h) => { g.fillStyle = '#00a651'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.beginPath(); g.arc(46, 24, 10, 0, Math.PI * 2); g.fill(); g.lineWidth = 9; g.strokeStyle = '#fff'; g.beginPath(); g.moveTo(44, 36); g.lineTo(36, 64); g.lineTo(22, 84); g.moveTo(36, 64); g.lineTo(54, 80); g.moveTo(42, 44); g.lineTo(60, 54); g.stroke(); TXT(g, '비상구', 156, 50, 44, '#fff'); });
  R.exitSigns = []; for (const [x, z, ry] of [[13, HD - .08, Math.PI], [-13, HD - .08, Math.PI], [-HW + .08, STORE_Z, Math.PI / 2]]) { const e = new THREE.Mesh(new THREE.PlaneGeometry(.8, .3), new THREE.MeshBasicMaterial({ map: exitT })); e.position.set(x, x === 13 ? 2.95 : 3.0, z); if (ry === Math.PI / 2) e.position.y = 2.95 + .35; e.rotation.y = ry; S.add(e); R.exitSigns.push(e); }
  /* 동쪽 벽: 완강기 함 · 피난 기구 표지 */ const dg = new THREE.Group(); dg.position.set(HW, 0, DESC_Z); G.add(dg); R.descG = dg;
  R.descBox = at(box(.32, .55, .8, M(0xc62828, { r: .45 })), -.2, .62, -.15); dg.add(R.descBox); R.descLid = new THREE.Group(); R.descLid.position.set(-.36, .9, -.15); dg.add(R.descLid); R.descLid.add(at(box(.03, .02, .8, M(0xb71c1c)), 0, 0, 0));
  const dl = label(c, .7, .2, '완강기', '#c62828', '#fff', 22); dl.rotation.y = -Math.PI / 2; dl.position.set(-.37, .72, -.15); dg.add(dl);
  const dsT = c.ctex(256, 128, (g, w, h) => { g.fillStyle = '#00a651'; g.fillRect(0, 0, w, h); TXT(g, '피난 기구', w / 2, 34, 30, '#fff'); TXT(g, '완강기 ↓', w / 2, 86, 40, '#fff'); });
  const ds = new THREE.Mesh(new THREE.PlaneGeometry(.9, .45), new THREE.MeshBasicMaterial({ map: dsT })); ds.rotation.y = -Math.PI / 2; ds.position.set(-.05, WIN_Y1 + .45, -1.9 + .02); dg.add(ds);
  R.arm = new THREE.Group(); R.arm.position.set(-.18, WIN_Y0 + .05, .9); dg.add(R.arm); const am = M(0xb0b6bc, { m: .7, r: .3 });
  R.arm.add(at(box(.08, 2.6, .08, am), 0, 1.3, 0)); R.armOut = new THREE.Group(); R.armOut.position.set(0, 2.55, 0); R.arm.add(R.armOut); R.armOut.add(at(box(.07, .07, .9, am), 0, 0, -.45)); R.armOut.add(at(new THREE.Mesh(new THREE.TorusGeometry(.05, .012, 6, 12), am), 0, -.06, -.9));
  R.dev = new THREE.Group(); R.dev.visible = false; dg.add(R.dev); R.dev.add(at(cyl(.07, .07, .18, M(0xd32f2f, { r: .4 }), 12), 0, 0, 0)); R.dev.add(at(cyl(.045, .045, .2, M(0x9aa3ab, { m: .7 }), 10), 0, 0, 0).rotateZ(Math.PI / 2));
  R.rope = new THREE.Mesh(new THREE.CylinderGeometry(.01, .01, 1, 5), M(0xf2f2f2, { r: .8 })); R.rope.visible = false; G.add(R.rope);
  R.rope2 = new THREE.Mesh(new THREE.CylinderGeometry(.01, .01, 1, 5), M(0xf2f2f2, { r: .8 })); R.rope2.visible = false; G.add(R.rope2);
  /* 2층 관람석 */ buildBalcony(c, S, G, R);
  /* 밖(운동장) */ buildOutside(c, G, R, o);
  /* 불빛 */ R.hemi = new THREE.HemisphereLight(0x8fa3bf, 0x23272c, .12); G.add(R.hemi); R.amb = new THREE.AmbientLight(0x404858, .14); G.add(R.amb);
  R.emL = new THREE.PointLight(0xdfe8ff, 3.5, 14, 1.3); R.emL.position.set(0, 3.6, 7.2); G.add(R.emL);
  R.flick = new THREE.PointLight(0xff2030, 0, 10, 1.5); R.flick.position.set(14.6, 3.2, 0); G.add(R.flick);
  R.campL = new THREE.PointLight(0xff8a30, 5, 9, 1.4); R.campL.position.set(CAMP.x, 1.0, CAMP.z); G.add(R.campL);
  R.ceil = [-7, 7].map(x => { const L = new THREE.PointLight(0xfff1d8, 0, 40, 1.0); L.position.set(x, HH - 1.2, 0); G.add(L); return L; });
  for (const e of R.exitSigns) { const gl = sprite(c, glowTex(c, '60,255,140'), 1.3, .35); gl.position.copy(e.position); gl.position.x += e.rotation.y === Math.PI / 2 ? .1 : 0; gl.position.z -= e.rotation.y === Math.PI ? .1 : 0; S.add(gl); }
  /* 연무기 연기 덩어리 */ R.puffs = []; const pT2 = c.ctex(128, 128, g => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 62); r.addColorStop(0, 'rgba(235,238,245,.55)'); r.addColorStop(.5, 'rgba(225,230,240,.25)'); r.addColorStop(1, 'rgba(220,225,235,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
  for (let i = 0; i < 26; i++) { const p = sprite(c, pT2, 1, .0, false); p.userData.t = i / 26; p.userData.seed = rr(); G.add(p); R.puffs.push(p); }
  R.haze = []; for (let i = 0; i < 16; i++) { const p = sprite(c, pT2, 7 + rr() * 5, .0, false); p.material.color.setHex(0x9aa3ad); p.position.set(-14 + rr() * 28, .8 + rr() * 2.5, -9 + rr() * 17); p.userData.seed = rr(); G.add(p); R.haze.push(p); }
  /* 손전등 빛이 연기에 번지는 모습(앞쪽 부드러운 빛 덩어리) */ R.beam = new THREE.Group(); R.beam.visible = false; G.add(R.beam); R.beamS = [[1.6, 1.0], [3.0, 1.7], [4.6, 2.5]].map(([d, sz]) => { const sp = sprite(c, glowTex(c, '255,236,200'), sz, .1); sp.position.z = -d; sp.material.fog = false; R.beam.add(sp); return sp; });
  G.add(flatten(c, S, R.skipFlat || [])); G.remove(S);
  return R;
}
function fogScreenDraw(g, w, h, mode) { g.fillStyle = '#041008'; g.fillRect(0, 0, w, h); g.font = '30px monospace'; g.textBaseline = 'middle'; g.fillStyle = mode === 'on' ? '#7CFF8A' : '#7fa6ff'; g.fillText(mode === 'on' ? 'FOG ON' : 'TIMER', 12, 30); g.fillStyle = '#ffcc40'; g.fillText(mode === 'on' ? 'PM 11:30' : 'AM 11:30', 12, 78); }

/* 2층 관람석: 난간 · 계단식 의자 · 등신대 37 · 방송·조명실 */
function buildBalcony(c, S, G, R) {
  const { THREE, M, box, cyl, at } = c; const y = BAL.y, D = BAL.z1 - BAL.z0;
  S.add(at(box(2 * HW, .4, D, M(0x8a8178, { r: .8 })), 0, y - .2, (BAL.z0 + BAL.z1) / 2));
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(2 * HW, D), M(0x4f6f8f, { r: .9 })); fl.rotation.x = -Math.PI / 2; fl.position.set(0, y + .005, (BAL.z0 + BAL.z1) / 2); S.add(fl);
  S.add(at(box(2 * HW, .8, .16, M(0xe9e2d2, { r: .8 })), 0, y + .4, BAL.z0 + .08)); S.add(at(box(2 * HW, .06, .26, M(0x7b5a3c, { r: .6 })), 0, y + .82, BAL.z0 + .1)); S.add(at(box(2 * HW, .05, .05, M(0x9aa3ab, { m: .6, r: .3 })), 0, y + 1.05, BAL.z0 + .1)); for (let x = -HW + .5; x < HW; x += 1.0) S.add(at(box(.03, .22, .03, M(0x9aa3ab, { m: .6, r: .3 })), x, y + .94, BAL.z0 + .1));
  for (const x of [-11.5, -5.5, 5.5, 11.5]) S.add(at(box(.4, BAL.under, .4, M(0xe1dacb, { r: .8 })), x, BAL.under / 2, BAL.z0 + .3));
  const bn = screen(c, 14, .75, 1400, 75, (g, w, h) => { g.fillStyle = '#fff3e0'; g.fillRect(0, 0, w, h); g.fillStyle = '#ef6c00'; g.fillRect(0, 0, w, 10); g.fillRect(0, h - 10, w, 10); TXT(g, '🎓 졸업 사진전 · 우리들의 6년 · 2월 13일 🎓', w / 2, h / 2 + 3, 58, '#bf360c'); }); bn.position.set(0, y + .4, BAL.z0 - .01); S.add(bn);
  /* 계단식 의자(좌우) */ const seatM = M(0x1e88e5, { r: .6 }), stepM = M(0x6f7880, { r: .85 });
  for (const s of [-1, 1]) { const x0 = s * 4.6, x1 = s * HW, cx = (x0 + x1) / 2, L = Math.abs(x1 - x0);
    [[7.4, .4], [8.4, .8], [9.4, 1.2]].forEach(([z, dy]) => { if (dy) S.add(at(box(L, dy, BAL.z1 - z, stepM), cx, y + dy / 2, (z + BAL.z1) / 2)); for (let x = Math.min(x0, x1) + .35; x < Math.max(x0, x1) - .2; x += .55) { S.add(at(box(.44, .08, .4, seatM), x, y + dy + .44, z + .35)); S.add(at(box(.44, .42, .06, seatM), x, y + dy + .68, z + .6)); S.add(at(box(.06, .4, .06, stepM), x, y + dy + .2, z + .35)); } }); }
  /* 등신대: 반마다 18명 — 왼쪽 1반, 오른쪽 2반(앞줄·둘째 줄 9명씩) */ const atlas = kidAtlas(c); const cutM = new THREE.MeshStandardMaterial({ map: atlas, alphaTest: .5, roughness: .85, side: THREE.DoubleSide });
  R.cutouts = []; for (let i = 0; i < 36; i++) { const side = i < 18 ? -1 : 1, j = i % 18, row = j < 9 ? 0 : 1, k = j % 9; const x = side * (5.3 + k * 1.27), z = row ? 8.75 : 7.75, by = y + (row ? .8 : .4) + .6;
    const geo = new THREE.PlaneGeometry(.78, 1.22); const col = i % 8, rw = i / 8 | 0; const uv = geo.attributes.uv; for (let q = 0; q < uv.count; q++) { uv.setXY(q, (col + uv.getX(q)) * 128 / 1024, 1 - (rw + 1 - uv.getY(q)) * 200 / 1024); }
    const m = new THREE.Mesh(geo, cutM); m.position.set(x, by + .61, z); m.rotation.y = Math.PI + (rr() - .5) * .2; S.add(m); S.add(at(box(.05, .5, .05, M(0x8d6e63, { r: .8 })), x, by + .25, z + .08)); R.cutouts.push({ x, z, i }); }
  const fc = new THREE.Mesh(new THREE.PlaneGeometry(.95, 1.9), new THREE.MeshStandardMaterial({ map: firemanCutTex(c), alphaTest: .5, roughness: .85, side: THREE.DoubleSide })); fc.position.set(16.15, y + .95, 7.05); fc.rotation.y = -1.95; S.add(fc); R.fcut = fc;
  const pst = new THREE.Group(); pst.position.set(15.0, y, 7.6); pst.rotation.y = Math.PI - .25; S.add(pst); pst.add(at(box(.05, 1.0, .05, M(0x8d6e63)), 0, .5, 0)); const pp = screen(c, .9, .66, 256, 188, (g, w, h) => { g.fillStyle = '#e8f5e9'; g.fillRect(0, 0, w, h); TXT(g, '완강기 사용법', w / 2, 22, 24, '#1b5e20'); for (let i = 0; i < 4; i++) { const x = 14 + (i % 2) * 120, yy = 46 + (i / 2 | 0) * 70; g.fillStyle = '#fff'; g.fillRect(x, yy, 108, 62); g.strokeStyle = '#999'; g.strokeRect(x, yy, 108, 62); g.fillStyle = '#c62828'; g.beginPath(); g.arc(x + 54, yy + 31, 14, 0, Math.PI * 2); g.fill(); } }); pp.position.set(0, 1.25, .03); pst.add(pp);
  /* 방송·조명실 */ const bx = BOOTH.hx, z0 = BOOTH.z0, z1 = BAL.z1, bh = BOOTH.h; const bwM = M(0xd7d0c2, { r: .8 }), frM = M(0x37474f, { r: .4, m: .5 });
  for (const s of [-1, 1]) S.add(at(box(.12, bh, z1 - z0, bwM), s * bx, y + bh / 2, (z0 + z1) / 2)); S.add(at(box(2 * bx + .12, .12, z1 - z0, M(0x2c3035, { r: .8 })), 0, y + bh, (z0 + z1) / 2));
  S.add(at(box(bx - BOOTH.door1, .9, .1, bwM), (bx + BOOTH.door1) / 2, y + .45, z0)); S.add(at(box(bx + BOOTH.door0, .9, .1, bwM), (-bx + BOOTH.door0) / 2, y + .45, z0));
  S.add(at(box(2 * bx, .3, .12, bwM), 0, y + bh - .15, z0)); for (const x of [-bx, BOOTH.door0, BOOTH.door1, -1, 1.5, bx]) S.add(at(box(.06, bh, .08, frM), x, y + bh / 2, z0));
  const bg = new THREE.MeshStandardMaterial({ color: 0xa8c4dc, roughness: .05, metalness: .1, transparent: true, opacity: .16, depthWrite: false, side: THREE.DoubleSide });
  const gl = new THREE.Mesh(new THREE.PlaneGeometry(bx - BOOTH.door1, bh - 1.2), bg); gl.position.set((bx + BOOTH.door1) / 2, y + .9 + (bh - 1.2) / 2, z0); gl.renderOrder = 3; S.add(gl);
  const gl2 = new THREE.Mesh(new THREE.PlaneGeometry(bx + BOOTH.door0, bh - 1.2), bg); gl2.position.set((-bx + BOOTH.door0) / 2, y + .9 + (bh - 1.2) / 2, z0); gl2.renderOrder = 3; S.add(gl2);
  R.bdoor = new THREE.Group(); R.bdoor.position.set((BOOTH.door0 + BOOTH.door1) / 2, y, z0 - .06); G.add(R.bdoor); const dfm = M(0x9aa3ab, { r: .35, m: .6 }); for (const k of [-1, 1]) R.bdoor.add(at(box(.06, 2.1, .05, dfm), k * .47, 1.05, 0)); R.bdoor.add(at(box(1.0, .06, .05, dfm), 0, 2.07, 0)); R.bdoor.add(at(box(1.0, .5, .05, dfm), 0, .25, 0)); const dgl = new THREE.Mesh(new THREE.PlaneGeometry(.88, 1.5), bg); dgl.position.set(0, 1.27, 0); dgl.renderOrder = 3; R.bdoor.add(dgl); R.bdoor.add(at(box(.04, .3, .06, M(0xc0c6cc, { m: .8 })), .38, 1.0, .05)); const dlb = label(c, .5, .14, 'PUSH · 당기세요', '#ffffff', '#455a64', 14); dlb.position.set(0, 1.55, -.03); dlb.rotation.y = Math.PI; R.bdoor.add(dlb);
  const bl = label(c, 1.4, .3, '방송·조명실', '#263238', '#ffffff', 22); bl.position.set(0, y + bh + .25, z0 - .02); S.add(bl);
  /* 실내 */ const desk = M(0x5d6670, { r: .6 }); S.add(at(box(6.1, .08, .7, M(0x3e4247, { r: .5 })), .75, y + .8, 8.55)); S.add(at(box(6.1, .78, .6, desk), .75, y + .39, 8.55));
  const cons = new THREE.Group(); cons.position.set(2.5, y + .84, 8.5); S.add(cons); cons.add(at(box(1.5, .08, .5, M(0x23272b, { r: .4 })), 0, 0, 0).rotateX(-.15)); for (let i = 0; i < 12; i++) { cons.add(at(box(.03, .02, .22, M(0x111111)), -.6 + i * .11, .05, .02)); cons.add(at(box(.06, .03, .04, M(i < 6 ? 0xff7043 : 0x42a5f5, { e: i < 6 ? 0x5a1a00 : 0x0a2a5a, ei: 1 })), -.6 + i * .11, .07, -.02 + (i % 3) * .05)); }
  const mix = new THREE.Group(); mix.position.set(-1.0, y + .84, 8.5); S.add(mix); mix.add(at(box(1.6, .08, .5, M(0x2a2e33, { r: .4 })), 0, 0, 0).rotateX(-.15)); for (let i = 0; i < 16; i++) mix.add(at(cyl(.015, .015, .03, M(0xeeeeee), 6), -.7 + i * .093, .06, -.12 + (i % 4) * .08));
  const mic = new THREE.Group(); mic.position.set(.6, y + .84, 8.55); S.add(mic); mic.add(at(cyl(.08, .1, .04, M(0x222222), 12), 0, .02, 0)); const neck = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, .02, 0), new THREE.Vector3(0, .25, 0), new THREE.Vector3(0, .38, .1), new THREE.Vector3(0, .4, .2)]), 10, .01, 5), M(0x333333)); mic.add(neck); mic.add(at(cyl(.025, .02, .07, M(0x111111), 8), 0, .4, .23).rotateX(Math.PI / 2)); R.micLed = at(c.sph(.012, M(0xff1744, { e: 0xff1744, ei: 0 }), 6), .05, .05, .06); mic.add(R.micLed);
  R.mons = []; for (let i = 0; i < 4; i++) { const m = screen(c, .5, .32, 160, 100, (g, w, h) => { g.fillStyle = '#0b1a2a'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(120,180,255,.45)'; for (let k = 0; k < 30; k++) g.fillRect(rr() * w, rr() * h, 6 + rr() * 30, 3); TXT(g, ['CAM 1 운동장', 'CAM 2 3층 복도', 'CAM 3 강당', 'CAM 4 정문'][i], w / 2, 14, 13, '#cfe8ff'); }); m.rotation.y = -Math.PI / 2; m.position.set(bx - .08, y + 1.35 + (i / 2 | 0) * .36, 9.25 + (i % 2) * .54); S.add(m); R.mons.push(m); }
  S.add(at(box(1.0, .06, .5, M(0x795548, { r: .7 })), -1.3, y + 1.05, 10.3)); const cradle = at(box(.14, .05, .1, M(0x263238)), -1.3, y + 1.1, 10.3); S.add(cradle);
  R.remoteM = new THREE.Group(); R.remoteM.position.set(-1.3, y + 1.15, 10.3); G.add(R.remoteM); R.remoteM.add(at(box(.07, .03, .17, M(0x37474f, { r: .5 })), 0, 0, 0)); R.remoteM.add(at(box(.03, .012, .03, M(0xff5252, { e: 0x801010, ei: 1 })), 0, .02, -.05));
  S.add(at(box(.8, .72, .6, M(0x8d6e63, { r: .7 })), -3.3, y + .36, 10.1)); const lg = screen(c, .3, .4, 128, 170, (g, w, h) => { g.fillStyle = '#fdfdfd'; g.fillRect(0, 0, w, h); TXT(g, '무대 일지', w / 2, 16, 16, '#333'); for (let i = 0; i < 8; i++) { g.fillStyle = 'rgba(50,50,80,.4)'; g.fillRect(12, 34 + i * 16, 90 - (i % 3) * 18, 6); } }); lg.rotation.x = -Math.PI / 2; lg.position.set(-3.3, y + .73, 10.05); S.add(lg);
  const poster = screen(c, .9, 1.2, 256, 340, (g, w, h) => { g.fillStyle = '#263238'; g.fillRect(0, 0, w, h); TXT(g, '방송부', w / 2, 40, 40, '#ffca28'); TXT(g, '목소리로 학교를 잇다', w / 2, 90, 22, '#fff'); g.fillStyle = '#ffca28'; g.beginPath(); g.arc(w / 2, 200, 60, 0, Math.PI * 2); g.fill(); }); poster.rotation.y = Math.PI; poster.position.set(2.4, y + 1.5, z1 - .03); S.add(poster);
  R.boothL = new THREE.PointLight(0x7fb2ff, 3.5, 9, 1.4); R.boothL.position.set(1.5, y + 1.9, 9.6); G.add(R.boothL);
}

/* 바깥: 학교 건물 바깥벽 · 눈 운동장 · 소방차 · 반 친구들 */
function buildOutside(c, G, R, o) {
  const { THREE, M, box, cyl, sph, at } = c; const X = new THREE.Group(); G.add(X); const S = new THREE.Group(); X.add(S); R.X = X;
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(420, 420), M(0xffffff, { map: snowTex(c, [60, 60]), r: .95 })); ground.rotation.x = -Math.PI / 2; ground.position.set(60, GY, 0); S.add(ground);
  const tr = c.ctex(512, 512, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(160,175,195,.35)'; g.lineWidth = 6; g.strokeRect(40, 40, w - 80, h - 80); g.beginPath(); g.arc(w / 2, h / 2, 60, 0, Math.PI * 2); g.stroke(); g.beginPath(); g.moveTo(40, h / 2); g.lineTo(w - 40, h / 2); g.stroke(); g.fillStyle = 'rgba(120,135,155,.18)'; for (let i = 0; i < 900; i++) { const a = rr() * Math.PI * 2, r = 120 + rr() * 30; g.fillRect(w / 2 + Math.cos(a) * r * 1.4, h / 2 + Math.sin(a) * r, 5, 3); } });
  const fld = new THREE.Mesh(new THREE.PlaneGeometry(70, 90), new THREE.MeshStandardMaterial({ map: tr, transparent: true, depthWrite: false, roughness: 1 })); fld.rotation.x = -Math.PI / 2; fld.position.set(62, GY + .02, 0); S.add(fld);
  const walk = new THREE.Mesh(new THREE.PlaneGeometry(5, 60), M(0xb9c2cc, { r: .95 })); walk.rotation.x = -Math.PI / 2; walk.position.set(19.8, GY + .015, -2); S.add(walk);
  /* 건물 바깥벽: 강당 아래 1·2층, 북쪽 본관, 남쪽 급식실 */
  const lowT = facadeTex(c, 2, 9, { inside: (g, f, k, x, y, w, h) => { if (f === 0 && k === 4) { g.fillStyle = '#3b2a1e'; for (let i = 0; i < 4; i++) g.fillRect(x + 4 + i * w / 4, y + h * .25, w / 4 - 8, h * .7); g.fillStyle = '#ffe082'; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(x + 10 + i * w / 5, y + 10, 5, 0, Math.PI * 2); g.fill(); } } }, lit: (f, k) => (f === 1 && k === 6) ? '#3a4a3a' : null });
  const low = new THREE.Mesh(new THREE.PlaneGeometry(27.4, -GY), M(0xffffff, { map: lowT, r: .9 })); low.rotation.y = Math.PI / 2; low.position.set(HW + .34, GY / 2, -2.3); S.add(low);
  /* 완강기 줄 바로 아래 2층 도서실 창: 불 꺼진 도서실 유리에 붙은 야광 별(가까이 지나가므로 따로 고해상도) */
  const libT = c.ctex(512, 552, (g, W, H) => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#0d1520'); gr.addColorStop(1, '#16202c'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.fillStyle = '#1f1812'; for (let i = 0; i < 5; i++) { g.fillRect(14 + i * 100, 250, 86, 302); } g.fillStyle = '#2b2219'; for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) g.fillRect(14 + i * 100, 262 + j * 74, 86, 6);
    for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) for (let b = 0; b < 9; b++) { if (rr() < .25) continue; g.fillStyle = ['#2e3b4a', '#3a2c2c', '#2c3a2e', '#3a3626'][(i + j + b) % 4]; g.fillRect(18 + i * 100 + b * 9, 270 + j * 74 + rr() * 10, 7, 56 - rr() * 12); }
    g.fillStyle = 'rgba(70,255,140,.25)'; g.fillRect(380, 214, 70, 22);
    const star = (x, y, r, col, a) => { g.save(); g.translate(x, y); g.rotate(a); g.shadowColor = col; g.shadowBlur = 18; g.fillStyle = col; g.beginPath(); for (let i = 0; i < 10; i++) { const rad = i % 2 ? r * .45 : r, an = i * Math.PI / 5 - Math.PI / 2; g.lineTo(Math.cos(an) * rad, Math.sin(an) * rad); } g.closePath(); g.fill(); g.restore(); };
    const cols = ['#d9ff9c', '#b8ffcf', '#f2ffb0', '#c6f7ff'];
    for (let i = 0; i < 26; i++) star(30 + rr() * 452, 24 + rr() * 220, 10 + rr() * 16, cols[i % 4], rr() * 1.2);
    g.shadowBlur = 0; g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(150, 150, 212, 64); g.fillStyle = '#26323e'; g.font = 'bold 30px sans-serif'; g.textAlign = 'center'; g.fillText('꿈을 향해 반짝!', 256, 190); g.font = '18px sans-serif'; g.fillText('6학년 도서 동아리', 256, 208);
    g.strokeStyle = '#8d949b'; g.lineWidth = 10; g.strokeRect(5, 5, W - 10, H - 10); g.beginPath(); g.moveTo(W / 2, 0); g.lineTo(W / 2, H); g.stroke(); g.fillStyle = 'rgba(255,255,255,.05)'; g.beginPath(); g.moveTo(0, H); g.lineTo(W * .45, 0); g.lineTo(W * .62, 0); g.lineTo(W * .17, H); g.fill(); });
  const lib = new THREE.Mesh(new THREE.PlaneGeometry(2.31, 2.49), new THREE.MeshBasicMaterial({ map: libT, color: 0xbfc8c0 })); lib.rotation.y = Math.PI / 2; lib.position.set(HW + .352, -2.19, -2.3); S.add(lib);
  S.add(at(box(.14, .06, 2.45, M(0xf4f7fa, { r: .9 })), HW + .41, -3.47, -2.3));
  S.add(at(box(34.6, -GY, 26.2, M(0xbdb6a8, { r: .9 })), 0, GY / 2, -2.3)); S.add(at(box(.5, .45, 27.4, M(0xb7b0a3, { r: .9 })), HW + .32, -.2, -2.3)); S.add(at(box(.5, .35, 27.4, M(0xb7b0a3, { r: .9 })), HW + .32, GY + 4.3, -2.3));
  S.add(at(box(35, .7, 27, M(0x8f8a80, { r: .9 })), 0, HH + 1.25, -2.3)); S.add(at(box(35.2, .25, 27.2, M(0xf2f6fa, { r: .9 })), 0, HH + 1.65, -2.3));
  const mainT = facadeTex(c, 4, 14, { lit: (f, k) => (f === 0 && (k === 3 || k === 4)) || (f === 2 && k === 9) ? '#ffe9b0' : null });
  const main = new THREE.Mesh(new THREE.PlaneGeometry(52, 17), M(0xffffff, { map: mainT, r: .9, e: 0xffffff, ei: 0 })); main.rotation.y = Math.PI / 2; main.position.set(HW + .3, GY + 8.5, -42); S.add(main); S.add(at(box(26, 17, 52, M(0xbdb6a8, { r: .9 })), HW - 13, GY + 8.5, -42)); S.add(at(box(26.3, .3, 52.3, M(0xf2f6fa, { r: .9 })), HW - 13, GY + 17.1, -42));
  const sT = facadeTex(c, 2, 7, { lit: (f, k) => f === 1 && k < 3 ? '#ffe9b0' : null });
  const sb = new THREE.Mesh(new THREE.PlaneGeometry(22, 8.6), M(0xffffff, { map: sT, r: .9 })); sb.rotation.y = Math.PI / 2; sb.position.set(HW + .3, GY + 4.3, 22); S.add(sb); S.add(at(box(20, 8.6, 22, M(0xbdb6a8, { r: .9 })), HW - 10, GY + 4.3, 22)); S.add(at(box(20.3, .3, 22.3, M(0xf2f6fa, { r: .9 })), HW - 10, GY + 8.7, 22));
  /* 운동장 가구: 축구 골대 · 조회대 · 철봉 · 울타리 · 가로등 */
  const wm = M(0xeeeeee, { r: .5, m: .3 });
  for (const s of [-1, 1]) { const gz = s * 40; const gg = new THREE.Group(); gg.position.set(62, GY, gz); S.add(gg); for (const k of [-1, 1]) gg.add(at(cyl(.06, .06, 2.4, wm, 8), k * 3.6, 1.2, 0)); gg.add(at(cyl(.06, .06, 7.2, wm, 8), 0, 2.4, 0).rotateZ(Math.PI / 2)); gg.add(at(box(7.2, .02, 1.5, M(0xffffff, { r: .9 })), 0, 2.45, s * .7)); }
  const pod = new THREE.Group(); pod.position.set(98, GY, 0); S.add(pod); pod.add(at(box(4, 1.2, 8, M(0xa1887f, { r: .9 })), 0, .6, 0)); pod.add(at(box(4.4, .15, 8.4, M(0xf2f6fa, { r: .9 })), 0, 1.25, 0)); for (const z of [-3.6, 3.6]) pod.add(at(cyl(.12, .12, 3.6, M(0x8d6e63), 8), -1.8, 3, z)); pod.add(at(box(4.6, .3, 9, M(0x5d4037, { r: .8 })), 0, 4.8, 0)); pod.add(at(box(4.8, .2, 9.2, M(0xf2f6fa, { r: .9 })), 0, 5.05, 0));
  for (let i = 0; i < 5; i++) S.add(at(cyl(.04, .04, 2.2 - i * .2, wm, 6), 92 + i * 1.6, GY + 1.1 - i * .1, -30).rotateZ(0)), S.add(at(cyl(.03, .03, 1.6, wm, 6), 92.8 + i * 1.6, GY + 2.1 - i * .2, -30).rotateZ(Math.PI / 2));
  const fence = new THREE.Group(); fence.position.set(106, GY, 0); S.add(fence); fence.add(at(box(.1, 2, 120, M(0x4a6b4a, { r: .8 })), 0, 1, 0));
  R.lamps2 = []; for (let z = -50; z <= 50; z += 20) { S.add(at(cyl(.08, .1, 6, M(0x444b52, { m: .5 }), 8), 104, GY + 3, z)); const g2 = sprite(c, glowTex(c, '255,214,150'), 4, .8); g2.material.fog = false; g2.position.set(104, GY + 6.1, z); X.add(g2); }
  /* 나무: 동쪽 화단 은행나무(사다리차를 가로막아요) · 운동장 둘레 눈 덮인 소나무 */
  const bare = (h) => { const t = new THREE.Group(); const bm = M(0x3b2e25, { r: .95 }); t.add(at(cyl(h * .03, h * .05, h * .55, bm, 7), 0, h * .27, 0)); const sn = M(0xf3f7fa, { r: .9 }); for (let i = 0; i < 9; i++) { const a = i * 2.4, l = h * (.25 + rr() * .2); const br = at(cyl(h * .008, h * .02, l, bm, 5), Math.cos(a) * l * .3, h * .5 + i * h * .045, Math.sin(a) * l * .3); br.rotation.set(Math.sin(a) * .7, 0, -Math.cos(a) * .7); t.add(br); const sb2 = at(box(h * .01, h * .008, l * .7, sn), Math.cos(a) * l * .32, h * .5 + i * h * .045 + h * .015, Math.sin(a) * l * .32); sb2.rotation.y = -a + Math.PI / 2; t.add(sb2); } return t; };
  const gk = bare(13); gk.position.set(21.5, GY, 10.5); S.add(gk); const gk2 = bare(11); gk2.position.set(22, GY, -11); S.add(gk2);
  for (let i = 0; i < 26; i++) { const t = snowPine(c, 5 + rr() * 3); const side = i % 2 ? 1 : -1; t.position.set(30 + (i / 2 | 0) * 6.2, GY, side * (52 + rr() * 3)); S.add(t); }
  /* 전봇대와 전깃줄 */ for (const z of [-20, 4, 28]) S.add(at(cyl(.12, .15, 11, M(0x6d6a66, { r: .8 }), 8), 24, GY + 5.5, z)); for (const z0 of [-20, 4]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, 24.2, 4), M(0x111111)); w.rotation.x = Math.PI / 2; w.position.set(24, GY + 10.6, z0 + 12); S.add(w); }
  /* 먼 아파트 · 산 · 하늘 */ const aptT = c.ctex(256, 512, (g, w, h) => { g.fillStyle = '#20262e'; g.fillRect(0, 0, w, h); for (let y = 10; y < h - 10; y += 18) for (let x = 10; x < w - 10; x += 22) { g.fillStyle = rr() < .35 ? `rgba(255,${200 + rr() * 40 | 0},${120 + rr() * 60 | 0},.9)` : 'rgba(40,50,60,.8)'; g.fillRect(x, y, 12, 9); } });
  for (let i = 0; i < 9; i++) { const ap = new THREE.Mesh(new THREE.BoxGeometry(14, 32 + (i % 3) * 8, 12), new THREE.MeshBasicMaterial({ map: aptT, color: 0xbbbbbb })); ap.position.set(150 + (i % 2) * 14, GY + 16 + (i % 3) * 4, -80 + i * 20); S.add(ap); }
  const mt = new THREE.Mesh(new THREE.CylinderGeometry(215, 215, 60, 48, 1, true), new THREE.MeshBasicMaterial({ map: mountainTex(c), transparent: true, side: THREE.BackSide, depthWrite: false, fog: false })); mt.position.set(40, GY + 24, 0); X.add(mt);
  R.sky = skySphere(c, nightSkyTex(c), 250); R.sky.position.set(40, GY + 20, 0); X.add(R.sky);
  R.moonL = new THREE.DirectionalLight(0xb8c8e8, .35); R.moonL.position.set(60, 40, -10); R.moonL.target.position.set(20, GY, 0); X.add(R.moonL); X.add(R.moonL.target);
  /* 소방차 둘 */ const truck = (ladder) => { const t = new THREE.Group(); const tm = c.MD('truck'); if (tm) { t.add(tm); for (const k of [-1, 1]) { const sl = label(c, 1.7, .36, '119 구조', '#d71920', '#ffffff', 30); sl.rotation.y = k * Math.PI / 2; sl.position.set(k * 1.255, 2.42, -3.05); sl.scale.setScalar(.62); t.add(sl); } t.userData.beacons = [[-.45, '255,40,40'], [.45, '60,120,255']].map(([x, col]) => { const s = sprite(c, glowTex(c, col), 2.4, .9); s.material.fog = false; s.position.set(x, 2.95, 3.5); t.add(s); return s; }); if (ladder) t.add(at(cyl(.9, 1, .6, M(0x8d949b, { m: .6 }), 24), 0, 3.0, -2.2)); return t; } const red = M(0xd71920, { r: .35, m: .2 }), wh = M(0xf2f2f2, { r: .5 }), tire = M(0x111111, { r: .8 });
    t.add(at(box(2.5, 2.6, 7.2, red), 0, 1.75, -.8)); t.add(at(box(2.5, 2.2, 2.2, red), 0, 1.55, 3.6)); t.add(at(box(2.3, .9, .05, M(0x1d2733, { r: .1, m: .4 })), 0, 2.1, 4.71)); t.add(at(box(2.52, .2, 9.4, wh), 0, 1.2, .3)); t.add(at(box(2.6, .3, 9.6, M(0x333333)), 0, .5, .3));
    for (const z of [-3.2, -1.6, 3.2]) for (const k of [-1, 1]) t.add(at(cyl(.5, .5, .4, tire, 14), k * 1.2, .5, z).rotateZ(Math.PI / 2));
    const lb = at(box(1.6, .18, .4, M(0xffffff, { e: 0xff2222, ei: .6 })), 0, 2.75, 3.8); t.add(lb); const sl = label(c, 1.8, .45, '119 구조', '#d71920', '#ffffff', 30); sl.rotation.y = Math.PI / 2; sl.position.set(1.27, 2.2, -.8); t.add(sl); const sl2 = sl.clone(); sl2.rotation.y = -Math.PI / 2; sl2.position.x = -1.27; t.add(sl2);
    const bl = [[-.55, 'r'], [.55, 'b']].map(([x, k]) => { const s = sprite(c, glowTex(c, k === 'r' ? '255,40,40' : '60,120,255'), 2.4, .9); s.material.fog = false; s.position.set(x, 2.95, 3.8); t.add(s); return s; }); t.userData.beacons = bl;
    if (ladder) { t.add(at(cyl(.9, 1, .5, M(0x8d949b, { m: .6 }), 16), 0, 3.3, -2.2)); }
    return t; };
  R.pump = truck(false); R.pump.position.set(31, GY, -16); R.pump.rotation.y = .9; S.add(R.pump);
  R.ltruck = truck(true); R.ltruck.position.set(TRUCK_L.x, GY, TRUCK_L.z + 2.2); R.ltruck.rotation.y = Math.PI; X.add(R.ltruck);
  /* 사다리(구조 바구니 따라 늘었다 줄었다) */ R.ladder = new THREE.Group(); X.add(R.ladder); const lm = M(0xdcdfe3, { r: .4, m: .6 }); for (const k of [-1, 1]) R.ladder.add(at(box(.08, .14, 1, lm), k * .3, 0, .5)); for (let i = 0; i <= 10; i++) R.ladder.add(at(box(.6, .04, .04, lm), 0, 0, i / 10));
  R.basket = new THREE.Group(); X.add(R.basket); const bm = M(0xd9dde2, { r: .4, m: .6 }); R.basket.add(at(box(1.3, .06, .9, bm), 0, 0, 0)); for (const [x, z, w, d] of [[0, .45, 1.3, .05], [0, -.45, 1.3, .05], [.65, 0, .05, .9], [-.65, 0, .05, .9]]) { R.basket.add(at(box(w, .06, d, M(0xff7043, { r: .5 })), x, 1.05, z)); R.basket.add(at(box(w, .9, d, new THREE.MeshStandardMaterial({ color: 0xd9dde2, roughness: .5, metalness: .5, transparent: true, opacity: .35, depthWrite: false })), x, .52, z)); }
  R.ghost = fireman(c); R.ghost.g.position.set(.1, .02, 0); R.ghost.g.rotation.y = -Math.PI / 2; R.basket.add(R.ghost.g);
  R.board = screen(c, 1.0, .64, 256, 164, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#90a4ae'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); TXT(g, '완강기로!', w / 2, 42, 40, '#c62828'); TXT(g, '↓ 아래에서', w / 2, 92, 30, '#1565c0'); TXT(g, '잡아 줄게 👍', w / 2, 134, 30, '#1565c0'); }); R.board.visible = false; R.board.position.set(-.45, 1.55, .25); R.board.rotation.y = -Math.PI / 2; R.basket.add(R.board);
  R.helmLamp = sprite(c, glowTex(c, '255,250,230'), 1.6, .95); R.helmLamp.material.fog = false; R.basket.add(R.helmLamp); R.helmLamp.position.set(-.25, 1.86, 0);
  R.ghostSpot = new THREE.SpotLight(0xfff6e0, 0, 26, .45, .5, 1.2); X.add(R.ghostSpot); X.add(R.ghostSpot.target);
  /* 땅에서 기다리는 소방관 · 친구들 · 선생님 */ R.ffGround = fireman(c); R.ffGround.g.position.set(19.95, GY, DESC_Z + .3); R.ffGround.g.rotation.y = -Math.PI / 2; X.add(R.ffGround.g);
  R.ff2 = fireman(c); R.ff2.g.position.set(28.5, GY, -12.6); R.ff2.g.rotation.y = -1.2; X.add(R.ff2.g); R.ff2.mask.visible = false;
  R.crowd = []; if (!o.lite) { const tops = [0xe53935, 0x1e88e5, 0xfdd835, 0x43a047, 0x8e24aa, 0xfb8c00, 0x00897b, 0xf06292, 0x5c6bc0, 0x6d4c41, 0x26c6da, 0xffffff];
    for (let i = 0; i < 20; i++) { const k = kid(c, { top: tops[i % 12], hair: i % 4 ? 0x1c1815 : 0x4e342e, bob: i % 3 === 1, pony: i % 5 === 2 ? 0xff4081 : null, hat: i % 4 === 3 ? [0xd32f2f, 0x1565c0, 0xfbc02d][i % 3] : null, glasses: i % 6 === 4 }); const a = -2.2 + (i % 10) * .45, rad = 13 + (i / 10 | 0) * 1.6 + rr(); k.home = [32 + Math.cos(a) * 3.2 * (1 + (i / 10 | 0) * .6), -4 + Math.sin(a) * 4 + (i / 10 | 0) * 1.2]; k.g.position.set(k.home[0], GY, k.home[1]); k.g.rotation.y = -Math.PI / 2 + (rr() - .5) * .8; X.add(k.g); R.crowd.push(k); }
    R.teacher = compactPerson(c, person(c, { top: 0x7b1fa2, bot: 0x263238, hair: 0x2b1d14, bob: true, glasses: true })); R.teacher.g.position.set(30, GY, -6); R.teacher.g.rotation.y = -Math.PI / 2; X.add(R.teacher.g);
    R.eden = kid(c, { top: 0xff7043, hair: 0x1c1815, hat: 0x1565c0 }); R.eden.g.position.set(30.5, GY, -2); X.add(R.eden.g);
    R.guard = compactPerson(c, person(c, { top: 0x37474f, bot: 0x263238, hair: 0x9e9e9e, grey: true, cap: 0x263238 })); R.guard.g.position.set(33, GY, -9); R.guard.g.rotation.y = -1.8; X.add(R.guard.g); }
  /* 눈 */ const sn = []; for (let i = 0; i < 900; i++) sn.push([rr() * 40 - 20, rr() * 24 - 12, rr() * 40 - 20]); R.snow = pointsAt(c, sn, 0xffffff, 2.2); R.snow.material.opacity = .85; X.add(R.snow); R.snowBase = sn;
  X.add(flatten(c, S, [])); X.remove(S);
}

/* ---------- 2D 단서 그림 ---------- */
const PAPER = 'style="background:#fffdf3;color:#3e2723;border-radius:8px;padding:8px 12px;margin:6px 0;line-height:1.6"';
function pieSVG() {
  const data = [['농구공', 35, '#fb8c00'], ['피구공', 30, '#e53935'], ['축구공', 25, '#546e7a'], ['배구공', 10, '#fdd835']]; let a0 = -Math.PI / 2, out = '';
  for (const [n, p, col] of data) { const a1 = a0 + p / 100 * Math.PI * 2, cx = 150, cy = 150, r = 100; const big = a1 - a0 > Math.PI ? 1 : 0;
    out += `<path d="M${cx},${cy} L${cx + r * Math.cos(a0)},${cy + r * Math.sin(a0)} A${r},${r} 0 ${big} 1 ${cx + r * Math.cos(a1)},${cy + r * Math.sin(a1)} Z" fill="${col}" stroke="#fff" stroke-width="3"/>`;
    const am = (a0 + a1) / 2; out += `<text x="${cx + 62 * Math.cos(am)}" y="${cy + 62 * Math.sin(am) - 4}" font-size="15" text-anchor="middle" fill="${col === '#fdd835' ? '#5d4037' : '#fff'}" font-weight="bold">${n}</text><text x="${cx + 62 * Math.cos(am)}" y="${cy + 62 * Math.sin(am) + 14}" font-size="14" text-anchor="middle" fill="${col === '#fdd835' ? '#5d4037' : '#fff'}">${p}%</text>`; a0 = a1; }
  return SV('0 0 460 300', 430, `<rect width="460" height="300" fill="#fbfaf4"/><rect x="0" y="0" width="460" height="34" fill="#1c3d6e"/><text x="230" y="23" font-size="17" text-anchor="middle" fill="#fff">체육부 공 점검표 · 1월 8일</text>${out}
<text x="270" y="86" font-size="15" fill="#333">· 공은 <tspan font-weight="bold" fill="#c62828">모두 20개</tspan>예요.</text><text x="270" y="112" font-size="14" fill="#333">· 종류별 공의 비율을</text><text x="270" y="132" font-size="14" fill="#333">  원그래프로 나타냈어요.</text>
<text x="270" y="170" font-size="13" fill="#6d4c41">✎ 체육부 자물쇠 번호:</text><text x="270" y="190" font-size="13" fill="#6d4c41">  자물쇠에 그려진 공 차례대로</text><text x="270" y="210" font-size="13" fill="#6d4c41">  ‘공의 개수’를 하나씩!</text><text x="270" y="250" font-size="12" fill="#90a4ae">점검: 6학년 체육부장</text>`, '#fbfaf4');
}
function padlockSVG() { const ball = (x, col, txt, tc = '#fff') => `<circle cx="${x}" cy="62" r="22" fill="${col}" stroke="#333" stroke-width="2"/><text x="${x}" y="67" font-size="12" text-anchor="middle" fill="${tc}">${txt}</text><rect x="${x - 18}" y="96" width="36" height="40" rx="6" fill="#263238"/><text x="${x}" y="123" font-size="20" text-anchor="middle" fill="#7CFF8A">?</text>`;
  return SV('0 0 340 160', 320, `<rect x="20" y="30" width="300" height="120" rx="18" fill="#9aa3ab" stroke="#455a64" stroke-width="3"/><path d="M110,30 v-14 a60,40 0 0 1 120,0 v14" fill="none" stroke="#78909c" stroke-width="12"/>${ball(70, '#fdd835', '배구', '#333')}${ball(140, '#fb8c00', '농구')}${ball(210, '#e53935', '피구')}${ball(280, '#546e7a', '축구')}`, '#eef2f5'); }
function posterSVG() {
  return SV('0 0 460 330', 430, `<rect width="460" height="330" fill="#fff8e1"/><text x="230" y="30" font-size="20" text-anchor="middle" fill="#d84315" font-weight="bold">6학년 과학 탐구 · 연소와 소화</text>
<polygon points="120,58 40,190 200,190" fill="#ffccbc" stroke="#e64a19" stroke-width="3"/><text x="120" y="52" font-size="13" text-anchor="middle" fill="#bf360c">산소</text><text x="62" y="208" font-size="13" text-anchor="middle" fill="#bf360c">탈 물질</text><text x="178" y="208" font-size="12" text-anchor="middle" fill="#bf360c">발화점 이상의 온도</text><text x="120" y="150" font-size="22" text-anchor="middle">🔥</text><text x="120" y="176" font-size="12" text-anchor="middle" fill="#5d4037">연소의 세 조건</text>
<text x="230" y="70" font-size="14" fill="#333">· <tspan font-weight="bold">연소</tspan>: 물질이 산소와 만나</text><text x="244" y="90" font-size="14" fill="#333">빛과 열을 내며 타는 것</text><text x="230" y="118" font-size="14" fill="#333">· <tspan font-weight="bold">소화</tspan>: 세 조건 중 하나 이상</text><text x="244" y="138" font-size="14" fill="#333">없애기(탈 물질·산소·온도)</text>
<text x="230" y="166" font-size="14" fill="#333">· 초가 타면 <tspan font-weight="bold">물</tspan>과 <tspan font-weight="bold">이산화 탄소</tspan></text>
<rect x="20" y="228" width="420" height="92" rx="10" fill="#ffe0b2"/><text x="34" y="250" font-size="14" fill="#4e342e" font-weight="bold">불이 나면!</text><text x="34" y="272" font-size="13" fill="#4e342e">① 젖은 수건으로 코·입 막고 낮은 자세로 ② 엘리베이터 대신 계단으로</text><text x="34" y="292" font-size="13" fill="#4e342e">③ 연기가 가득한 곳으로는 들어가지 않기 ④ 길이 막히면 창가에서</text><text x="48" y="311" font-size="13" fill="#4e342e">구조 요청 → 어른 도움을 받아 완강기 같은 피난 기구 쓰기</text>`); }
function panelSVG() { const row = (y, lamp, t, s, col = '#333') => `<circle cx="40" cy="${y}" r="9" fill="${lamp}" stroke="#555"/><text x="60" y="${y + 5}" font-size="14" fill="${col}">${t}</text><text x="390" y="${y + 5}" font-size="13" text-anchor="end" fill="${col}">${s}</text>`;
  return SV('0 0 410 270', 400, `<rect width="410" height="270" rx="10" fill="#e8e2d2"/><text x="205" y="28" font-size="18" text-anchor="middle" fill="#333" font-weight="bold">화재 수신기 · 별솔관</text>
${row(60, '#ff1744', '3층 강당 · 연기 감지기(광전식)', '작동 23:31', '#c62828')}${row(92, '#5d6670', '3층 강당 · 열 감지기', '이상 없음')}${row(124, '#5d6670', '3층 강당 · 불꽃 감지기', '이상 없음')}${row(156, '#ffab00', '3층 복도 · 방화 셔터', '닫힘 23:31', '#e65100')}${row(188, '#5d6670', '1·2층 모든 감지기', '이상 없음')}${row(220, '#43a047', '비상 방송', '대피 방송 완료 23:32', '#2e7d32')}
<text x="205" y="256" font-size="12" text-anchor="middle" fill="#777">광전식 연기 감지기: 연기 알갱이가 안쪽 빛을 흩뜨리면 경보</text>`, '#e8e2d2'); }
function schedSVG() { const r = (y, t, s, hl) => `<text x="34" y="${y}" font-size="14" fill="${hl ? '#c62828' : '#1c3d6e'}" font-weight="bold">${t}</text><text x="120" y="${y}" font-size="14" fill="${hl ? '#c62828' : '#333'}">${s}</text>`;
  return SV('0 0 420 400', 400, `<rect width="420" height="400" fill="#fffdf3"/><text x="210" y="30" font-size="20" text-anchor="middle" fill="#1c3d6e" font-weight="bold">⭐ 학교에서 하룻밤 · 캠프 일정표</text>
<text x="20" y="62" font-size="15" fill="#6d4c41" font-weight="bold">1월 8일(금)</text>${r(86, '19:00', '저녁 · 텐트 치기')}${r(108, '20:00', '옥상 별 보기')}${r(130, '21:00', '119 안전 교육 복습 · 완강기 체험')}${r(152, '22:00', '불 끄고 숨바꼭질 (담력 체험)')}${r(174, '23:00', '잠자기 — 휴대 전화는 쌤께!')}
<text x="20" y="210" font-size="15" fill="#6d4c41" font-weight="bold">1월 9일(토)</text>${r(234, '07:30', '일어나기')}${r(256, '08:00', '아침 (주먹밥)')}${r(278, '09:00', '졸업 사진전 꾸미기 (2층 관람석)')}${r(300, '★', '학예회 무대 리허설 — 점심 먹기 50분 전', true)}${r(322, '12:20', '점심 (자장면!)')}${r(344, '13:30', '집으로')}
<text x="210" y="382" font-size="12" text-anchor="middle" fill="#888">대피 장소: 운동장 가운데 · 짝꿍 손 꼭 잡기</text>`); }
function fogSVG(mode) { return SV('0 0 400 170', 380, `<rect x="10" y="10" width="380" height="150" rx="14" fill="#1b1d20"/><rect x="30" y="30" width="200" height="80" rx="6" fill="#041008"/><text x="44" y="62" font-size="22" fill="${mode === 'on' ? '#7CFF8A' : '#7fa6ff'}" font-family="monospace">${mode === 'on' ? 'FOG ON ●' : 'TIMER SET'}</text><text x="44" y="96" font-size="22" fill="#ffcc40" font-family="monospace">${mode === 'on' ? 'PM 11:30' : 'AM 11:30'}</text>
<text x="250" y="52" font-size="13" fill="#cfd8dc">지속: 60분</text><text x="250" y="76" font-size="13" fill="#cfd8dc">연무액: 물+글리세린</text><text x="250" y="100" font-size="13" fill="#ffab91">🔒 어린이 잠금</text><text x="30" y="140" font-size="13" fill="#ffab91">${mode === 'on' ? '본체 단추는 잠겨 있어요 · 리모컨으로만 끄기/타이머 다시 맞추기' : '내일 오전 11시 30분에 다시 켜져요 · 지금은 멈춤'}</text>`, '#0d0f12'); }
function logSVG() { const l = (y, t, col = '#333', hand) => `<text x="26" y="${y}" font-size="${hand ? 16 : 14}" fill="${col}" ${hand ? 'font-style="italic"' : ''}>${t}</text>`;
  return SV('0 0 440 330', 420, `<rect width="440" height="330" fill="#fdfdfd"/><line x1="20" y1="44" x2="420" y2="44" stroke="#90a4ae"/><text x="220" y="30" font-size="18" text-anchor="middle" fill="#263238" font-weight="bold">무대 일지 · 학예회 ‘구름 위 학교’</text>
${l(70, '1/8(금) 15:40  무대 세트(구름·학교·달) 설치 끝 — 6학년 학예회부')}${l(96, '17:10  연무기 시험 가동 OK. 연무를 오래 틀면')}${l(118, '         천장 연기 감지기가 울릴 수 있음! 리허설만 짧게.')}${l(150, '17:30  내일 리허설용 연무기 타이머 11:30 맞춤 ✔', '#1565c0', true)}${l(174, '                                        — 윤봄', '#1565c0', true)}
${l(212, '※ 연무기 리모컨 사용법', '#c62828')}${l(236, '   · 어린이 잠금: 본체 단추는 안 먹어요.')}${l(258, '   · ‘타이머 다시 맞추기’를 하면 지금 연무는 바로 멈춰요.')}${l(280, '   · 화면의 AM = 오전, PM = 오후 꼭 확인!')}${l(312, '리모컨은 방송실 충전대에 꽂아 둘 것', '#6d4c41')}`); }
function consoleSVG() { return SV('0 0 420 220', 400, `<rect width="420" height="220" fill="#fff59d"/><text x="210" y="30" font-size="18" text-anchor="middle" fill="#5d4037" font-weight="bold">조명 콘솔 메모 📌</text>
<text x="24" y="62" font-size="14" fill="#333">· 강당 밝기는 <tspan font-weight="bold">무대 + 객석 = 100</tspan>으로 나눠요.</text><text x="24" y="92" font-size="14" fill="#333">· 학예회 모드 → 무대 : 객석 = <tspan font-weight="bold">3 : 2</tspan></text><text x="24" y="120" font-size="14" fill="#c62828">· 비상 모드 → 무대 : 객석 = <tspan font-weight="bold">1 : 4</tspan> (대피할 땐 객석을 환하게!)</text>
<text x="24" y="156" font-size="14" fill="#333">· 비상 모드를 켜면 <tspan font-weight="bold">비상 방송 마이크</tspan> 전원도</text><text x="38" y="178" font-size="14" fill="#333">함께 들어와요.</text><text x="300" y="206" font-size="12" fill="#795548">— 방송부</text>`, '#fff59d'); }
function cctvSVG() { const sc = (x, y, t, inner) => `<rect x="${x}" y="${y}" width="200" height="120" fill="#0b1a2a" stroke="#455a64" stroke-width="3"/>${inner}<text x="${x + 8}" y="${y + 16}" font-size="12" fill="#cfe8ff">${t}</text>`;
  const ppl = Array.from({ length: 35 }, (_, i) => `<circle cx="${40 + (i % 12) * 10 + (i / 12 | 0) * 4}" cy="${80 + (i / 12 | 0) * 10}" r="3" fill="#ffe082"/>`).join('');
  return SV('0 0 430 270', 420, sc(10, 10, 'CAM 1 운동장', `<rect x="10" y="100" width="200" height="30" fill="#cfd8dc" opacity=".3"/>${ppl}<rect x="160" y="70" width="40" height="22" fill="#d71920"/><circle cx="170" cy="68" r="4" fill="#ff1744"/><circle cx="186" cy="68" r="4" fill="#2979ff"/><text x="28" y="120" font-size="11" fill="#fff">친구들 35명 · 쌤 · 소방차</text>`)
  + sc(220, 10, 'CAM 2 3층 복도 (셔터 밖)', `<rect x="300" y="40" width="10" height="80" fill="#7d858c"/>${[250, 270, 340].map(x => `<circle cx="${x}" cy="66" r="9" fill="#ffc61a"/><ellipse cx="${x}" cy="76" rx="8" ry="7" fill="#0c1014"/><circle cx="${x - 3}" cy="74" r="1.6" fill="#fff"/><circle cx="${x + 3}" cy="74" r="1.6" fill="#fff"/><rect x="${x - 8}" y="84" width="16" height="22" fill="#2d3a46"/>`).join('')}<rect x="222" y="104" width="196" height="25" fill="#000" opacity=".55"/><text x="230" y="115" font-size="10" fill="#ffab91">방독면 쓴 사람들이</text><text x="230" y="127" font-size="10" fill="#ffab91">셔터 앞 수레를 치우는 중?!</text>`)
  + sc(10, 140, 'CAM 3 강당', `<rect x="10" y="150" width="200" height="110" fill="#cfd8dc" opacity=".35"/><text x="110" y="214" font-size="12" text-anchor="middle" fill="#fff">하얀 연기… 거의 안 보임</text>`)
  + sc(220, 140, 'CAM 4 정문', `<rect x="250" y="200" width="60" height="30" fill="#fff"/><rect x="270" y="190" width="10" height="10" fill="#ff1744"/><text x="320" y="214" font-size="11" fill="#fff">구급차 · 학부모 차들</text>`)); }
function cardInner(k) { const P = { hook: '<rect x="18" y="10" width="8" height="60" fill="#90a4ae"/><rect x="18" y="10" width="50" height="8" fill="#90a4ae"/><circle cx="68" cy="24" r="7" fill="none" stroke="#c62828" stroke-width="4"/><path d="M62,34 q6,14 14,0" fill="none" stroke="#333" stroke-width="3"/>',
  throw: '<rect x="4" y="8" width="20" height="64" fill="#b0bec5"/><circle cx="58" cy="54" r="12" fill="#e53935"/><path d="M24,14 Q48,20 56,42" fill="none" stroke="#999" stroke-width="2" stroke-dasharray="3 3"/><text x="62" y="26" font-size="16">↓</text>',
  belt: '<circle cx="40" cy="18" r="10" fill="#f2c9a5"/><rect x="30" y="28" width="20" height="30" fill="#42a5f5"/><rect x="24" y="36" width="32" height="7" fill="#c62828"/><rect x="38" y="6" width="4" height="22" fill="#999"/>',
  down: '<rect x="4" y="4" width="16" height="72" fill="#b0bec5"/><line x1="44" y1="0" x2="44" y2="20" stroke="#999" stroke-width="2"/><circle cx="44" cy="28" r="8" fill="#f2c9a5"/><rect x="36" y="36" width="16" height="24" fill="#42a5f5"/><line x1="36" y1="42" x2="20" y2="38" stroke="#f2c9a5" stroke-width="4"/><text x="58" y="68" font-size="14">↓</text>',
  rope: '<line x1="40" y1="0" x2="40" y2="76" stroke="#999" stroke-width="3"/><circle cx="34" cy="30" r="6" fill="#f2c9a5"/><circle cx="46" cy="44" r="6" fill="#f2c9a5"/><text x="56" y="30" font-size="14">😣</text>',
  waist: '<circle cx="40" cy="14" r="9" fill="#f2c9a5"/><rect x="31" y="23" width="18" height="36" fill="#42a5f5"/><rect x="27" y="52" width="26" height="6" fill="#c62828"/><text x="56" y="62" font-size="13">?</text>' }[k];
  return P; }
function cardSVG(k) { return `<svg viewBox="0 0 80 80" width="64" height="64" style="display:block;margin:0 auto 4px">${cardInner(k)}</svg>`; }

/* ===================== 방 1: 체육 창고 ===================== */
const room1 = {
  id: 'store', name: '체육 창고',
  bounds: { type: 'rect', hw: 5.5, hd: 3.5 },
  start: { x: -2.4, z: .9, yaw: -Math.PI / 2 + .25 },
  backStart: { x: 4.4, z: .9, yaw: Math.PI / 2 },
  bg: 0x05070a, exposure: 1.2, models: ['helmet', 'mask', 'truck'], decoys: ['shelf', 'mats'],
  intro: '…으음. 깜깜한 체육 창고 매트 더미 속이에요. 숨바꼭질 하다 잠들었나 봐요! 문틈으로 하얀 연기가 스며들고, 빨간 불빛이 번쩍번쩍…',
  hints: [
    '매트 위 <b>내 캠프 가방</b>부터 열어 봐요. <b>헤드랜턴</b>을 골라 들면 깜깜한 벽의 <b>공 점검표</b>를 읽을 수 있어요.',
    '문 자물쇠에는 공 그림이 <b>배구 · 농구 · 피구 · 축구</b> 차례로 있어요. 공은 모두 20개, 원그래프의 백분율로 종류별 개수를 구해요. 벽의 <b>깃발 장대</b>도 챙겨 두면 쓸모가 있어요.',
    '배구공 20×10% = 2, 농구공 20×35% = 7, 피구공 20×30% = 6, 축구공 20×25% = 5. 자물쇠 번호는 <b>2765</b>!',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; SEED = 3701; const r = { P, camR: c.camera };
    const sc = P.parent; if (sc && !sc.fog) { FOG = new THREE.FogExp2(0x2a2e36, 0); sc.fog = FOG; }
    const W = 5.5, D = 3.5, H = 2.9;
    c.rectRoom({ hw: W, hd: D, h: H, floor: c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#5f6a6f'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(${rr() < .5 ? '40,45,50' : '120,128,132'},.25)`; g.fillRect(rr() * w, rr() * h, 2, 2); } }, [4, 3]), wall: c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#b9c3bd'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(80,90,85,.35)'; g.lineWidth = 2; for (let y = 0; y < h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); for (let x = (y / 32) % 2 ? 0 : 32; x < w; x += 64) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 32); g.stroke(); } } }), ceil: 0x4b5155, wallRep: 2.6 });
    P.add(new THREE.HemisphereLight(0x8090a8, 0x202428, .3)); P.add(new THREE.AmbientLight(0x30363e, .22));
    r.red = new THREE.PointLight(0xff3040, 0, 7, 1.4); r.red.position.set(W - .3, 1.8, .9); P.add(r.red);
    const gl = new THREE.PointLight(0x40ff90, 1.2, 4, 1.5); gl.position.set(W - .4, 2.5, .9); P.add(gl);
    const S = new THREE.Group();
    /* 문(동쪽 벽) */ r.door = new THREE.Group(); r.door.position.set(W - .04, 0, .9 - .6); P.add(r.door); r.door.add(at(box(.07, 2.2, 1.2, M(0x2f6aa3, { r: .5, m: .3 })), 0, 1.1, .6));
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.32, .42), new THREE.MeshBasicMaterial({ color: 0xc9c2c8 })); win.rotation.y = -Math.PI / 2; win.position.set(-.04, 1.6, .6); r.door.add(win); r.doorWin = win;
    r.door.add(at(box(.08, .06, .16, M(0xc0c6cc, { m: .8 })), -.06, 1.05, 1.05)); r.hasp = at(box(.04, .12, .05, M(0x9aa3ab, { m: .8 })), -.08, 1.25, 1.12); r.door.add(r.hasp);
    r.lock = new THREE.Group(); r.lock.position.set(-.12, 1.13, 1.12); r.door.add(r.lock); r.lock.add(at(box(.05, .11, .09, M(0x78909c, { m: .7, r: .3 })), 0, 0, 0)); r.lock.add(new THREE.Mesh(new THREE.TorusGeometry(.03, .007, 5, 10, Math.PI), M(0xb0bec5, { m: .8 })).translateY(.055));
    const tag = label(c, .5, .22, '술래 금지!', '#ffffff', '#c62828', 22); tag.rotation.y = -Math.PI / 2; tag.position.set(-.08, 1.55, .25); r.door.add(tag);
    const ex = new THREE.Mesh(new THREE.PlaneGeometry(.6, .22), new THREE.MeshBasicMaterial({ map: c.ctex(256, 96, (g, w, h) => { g.fillStyle = '#00a651'; g.fillRect(0, 0, w, h); TXT(g, '비상구 🏃', w / 2, h / 2, 40, '#fff'); }) })); ex.rotation.y = -Math.PI / 2; ex.position.set(W - .02, 2.45, .9); S.add(ex);
    /* 매트 더미(내가 잠든 곳) + 캠프 가방 */ const matC = [0x1e88e5, 0x43a047, 0x1e88e5, 0x43a047, 0x1565c0];
    matC.forEach((cl, i) => { const m = at(box(2.0, .14, 1.25, M(cl, { r: .85 })), -4.2 + (i % 2) * .05, .07 + i * .14, 1.8 - (i % 3) * .04); m.rotation.y = (i % 2 ? .04 : -.03); S.add(m); });
    for (let i = 0; i < 3; i++) S.add(at(box(2.0, .14, 1.25, M(0x2e7d32, { r: .85 })), -4.2, .07 + i * .14, -.2)); S.add(at(box(1.1, .05, .6, M(0x3949ab, { r: .9 })), -3.9, .45, .55));
    r.bag = new THREE.Group(); r.bag.position.set(-4.0, .7, 1.7); P.add(r.bag); r.bag.add(at(box(.38, .45, .22, M(0xff7043, { r: .8 })), 0, .22, 0)); r.bag.add(at(box(.3, .16, .06, M(0xe64a19, { r: .8 })), 0, .16, .13)); r.bag.rotation.y = .6;
    /* 공 점검표(동쪽 벽) */ const clip = new THREE.Group(); clip.position.set(W - .03, 1.5, -1.5); S.add(clip); clip.add(at(box(.02, .45, .33, M(0x8d6e63, { r: .7 })), 0, 0, 0)); const pg = new THREE.Mesh(new THREE.PlaneGeometry(.29, .38), M(0xffffff, { map: c.ctex(128, 168, (g, w, h) => { g.fillStyle = '#fbfaf4'; g.fillRect(0, 0, w, h); g.fillStyle = '#1c3d6e'; g.fillRect(0, 0, w, 18); g.fillStyle = '#fb8c00'; g.beginPath(); g.moveTo(64, 90); g.arc(64, 90, 40, -Math.PI / 2, .7); g.fill(); g.fillStyle = '#e53935'; g.beginPath(); g.moveTo(64, 90); g.arc(64, 90, 40, .7, 2.6); g.fill(); g.fillStyle = '#546e7a'; g.beginPath(); g.moveTo(64, 90); g.arc(64, 90, 40, 2.6, 4.1); g.fill(); g.fillStyle = '#fdd835'; g.beginPath(); g.moveTo(64, 90); g.arc(64, 90, 40, 4.1, Math.PI * 1.5); g.fill(); }) })); pg.rotation.y = -Math.PI / 2; pg.position.x = -.015; clip.add(pg);
    /* 공 바구니 넷 */ const balls = [[0xfdd835, 1, .105], [0xfb8c00, 6, .12], [0xe53935, 5, .1], [0xeceff1, 4, .11]];
    balls.forEach(([cl, n, rad], i) => { const x = .6 + i * 1.05, z = -2.75; S.add(at(cyl(.42, .38, .6, M(0x37474f, { r: .5, m: .5, side: THREE.DoubleSide }), 14), x, .32, z)); S.children[S.children.length - 1].geometry = new THREE.CylinderGeometry(.42, .38, .6, 14, 1, true);
      for (let k = 0; k < 3; k++) S.add(at(new THREE.Mesh(new THREE.TorusGeometry(.4, .012, 4, 16), M(0x263238, { m: .5 })).rotateX(Math.PI / 2), x, .1 + k * .25, z));
      for (let k = 0; k < n; k++) S.add(at(sph(rad, M(cl, { r: .55 }), 12), x + Math.cos(k * 2.1) * .2, .2 + (k / 3 | 0) * .2 + rad, z + Math.sin(k * 2.1) * .2)); });
    for (const [cl, x, z, rad] of [[0xfdd835, -1.6, .2, .105], [0xfb8c00, 3.8, 2.4, .12], [0xe53935, -.2, 2.6, .1], [0xeceff1, 1.4, .4, .11]]) S.add(at(sph(rad, M(cl, { r: .55 }), 12), x, rad, z));
    /* 뜀틀 */ for (let i = 0; i < 5; i++) S.add(at(box(1.2 - i * .06, .2, .6 - i * .02, M(i === 4 ? 0xf5f5f5 : 0xc19a6b, { r: .7 })), -1.0, .1 + i * .2, -2.4));
    /* 선반 · 콘 · 훌라후프 · 줄넘기 */ const sm2 = M(0x78909c, { r: .5, m: .6 }); for (let i = 0; i < 4; i++) S.add(at(box(2.2, .04, .5, sm2), -3.6, .3 + i * .55, -3.2)); for (const x of [-4.65, -2.55]) S.add(at(box(.05, 2.0, .5, sm2), x, 1.0, -3.2));
    for (let i = 0; i < 6; i++) S.add(at(c.cyl(.01, .12, .3, M(0xff6d00, { r: .6 }), 10), -4.4 + i * .3, .48, -3.2));
    for (let i = 0; i < 4; i++) S.add(at(new THREE.Mesh(new THREE.TorusGeometry(.35, .02, 5, 20), M([0xe53935, 0xfdd835, 0x1e88e5, 0x43a047][i], { r: .5 })), -3.4 + i * .05, 1.25, -3.3 + i * .03));
    for (let i = 0; i < 5; i++) S.add(at(c.cyl(.015, .015, .5, M([0xe91e63, 0x2196f3, 0x4caf50, 0xffeb3b, 0x9c27b0][i]), 5), -4.3 + i * .25, 1.95, -3.2).rotateZ(Math.PI / 2));
    /* 깃발 장대 거치대(남쪽 벽) */ r.poles = []; for (let i = 0; i < 3; i++) { const p = new THREE.Group(); p.position.set(.8 + i * .35, 0, D - .2); p.rotation.z = -.08; P.add(p); p.add(at(cyl(.02, .025, 2.4, M(0xc9a86a, { r: .7 }), 6), 0, 1.2, 0)); const fl = at(box(.5, .35, .01, M(i % 2 ? 0x1e88e5 : 0xffffff, { r: .9, side: THREE.DoubleSide })), .26, 2.15, 0); p.add(fl); r.poles.push(p); }
    S.add(at(box(1.4, .06, .2, M(0x795548)), 1.15, 1.6, D - .1)); const pl = label(c, .9, .2, '운동회 깃발', '#ffffff', '#333', 18); pl.rotation.y = Math.PI; pl.position.set(1.15, 1.8, D - .02); S.add(pl);
    /* 높이뛰기 매트 · 허들 · 줄다리기 줄 */ S.add(at(box(2.0, .45, 1.6, M(0x283593, { r: .9 })), 2.9, .23, 1.4)); for (let i = 0; i < 4; i++) { const hd = new THREE.Group(); hd.position.set(4.7, i * .08, 2.8); S.add(hd); hd.add(at(box(.9, .08, .03, M(0xffffff)), 0, .7, 0)); for (const k of [-1, 1]) hd.add(at(box(.03, .7, .03, M(0x9e9e9e)), k * .43, .35, 0)); }
    for (let i = 0; i < 5; i++) S.add(at(new THREE.Mesh(new THREE.TorusGeometry(.32 - i * .045, .035, 5, 18), M(0xd7c49e, { r: .95 })).rotateX(Math.PI / 2), -1.9, .04 + i * .07, 2.7));
    P.add(flatten(c, S, []));
    /* 충돌 */ col(-4.2, 1.8, .9); col(-3.6, 1.8, .9); col(-4.2, -.2, .9); col(-3.6, -.2, .9); col(-1.0, -2.4, .65); for (let i = 0; i < 4; i++) col(.6 + i * 1.05, -2.75, .45); col(-3.6, -3.1, .6); col(-2.9, -3.1, .6); col(-4.3, -3.1, .6);
    col(2.9, 1.4, .9); col(2.3, 1.4, .7); col(3.5, 1.4, .7); col(4.7, 2.8, .5); col(-1.9, 2.7, .4);
    /* 조사할 것 */
    obj('bag', hit(c, P, .6, .6, .5, -4.0, .9, 1.7), [-2.35, 1.2], '내 캠프 가방');
    obj('board', hit(c, P, .2, .6, .5, W - .1, 1.5, -1.5), [4.5, -1.5], '벽에 걸린 점검표');
    obj('balls', hit(c, P, 4, .8, 1, 2.2, .4, -2.6), [2.2, -1.6], '공 바구니');
    obj('pole', hit(c, P, 1.3, 2.4, .4, 1.15, 1.2, D - .2), [1.15, 2.4], '운동회 깃발 장대');
    obj('door', hit(c, P, .3, 2.2, 1.3, W - .1, 1.1, .9), [4.6, .9], '창고 문');
    obj('vault', hit(c, P, 1.2, 1.1, .7, -1.0, .55, -2.4), [-1.0, -1.4], '뜀틀');
    obj('shelf', hit(c, P, 2.2, 2, .5, -3.6, 1, -3.2), [-3.6, -2.2], '선반');
    obj('mats', hit(c, P, 2, .8, 1.3, -4.2, .4, -.2), [-2.35, -.2], '매트');
    return r;
  },
  objects: {
    bag(a) { if (a.flag('bagOpen')) return a.look('🎒 내 캠프 가방', '<p>세면도구, 잠옷, 과자 한 봉지… 손목시계는 <b>밤 11시 52분</b>. 휴대 전화는 캠프 규칙대로 쌤께 냈어요.</p>');
      a.setFlag('bagOpen'); a.done('bag'); a.refs.bag.rotation.x = -.3; a.give('torch', '캠프용 헤드랜턴! 골라 들면 앞을 비춰요.'); setTimeout(() => a.note('n_watch', '⌚ 손목시계', '<p>눈을 뜬 시각: 1월 8일 밤 <b>11시 52분</b>. 숨바꼭질은 10시에 시작했는데…</p>'), 300); },
    board(a, used) { if (used && used !== 'torch') return a.wrongItem();
      if (used !== 'torch' && a.sel !== 'torch') return a.look('📋 벽에 걸린 점검표', '<p>종이에 동그란 그림과 글씨가 있는 것 같은데, 너무 깜깜해서 하나도 안 보여요. 불빛이 있으면 좋겠어요.</p>');
      a.done('board'); a.look('📋 체육부 공 점검표', pieSVG(), 'n_pie'); },
    balls(a) { a.done('balls'); a.look('🏀 공 바구니', '<p>노랑·주황·빨강·하양 바구니 네 개. 공이 몇 개씩 들어 있지만, 숨바꼭질 하다가 여기저기 굴러 나가서 지금 세어 보면 맞지 않아요. 정확한 개수는 <b>점검표</b>를 보는 게 좋겠어요.</p>'); },
    pole(a) { if (a.flag('poleTaken')) return a.look('🎌 깃발 장대 거치대', '<p>남은 장대 두 개. 하나면 충분해요.</p>');
      a.setFlag('poleTaken'); a.done('pole'); a.refs.poles[1].visible = false; a.give('pole', '2 m짜리 대나무 장대. 높은 곳에 닿겠지만 끝이 밋밋해요.'); },
    vault(a) { a.done('vault'); a.look('📦 뜀틀', `<p>뜀틀 맨 윗단 틈에 쪽지가 끼어 있어요.</p><div ${PAPER}><b>숨바꼭질 규칙</b> (담력 체험)<br>· 10:00~10:30 · 강당·체육 창고·관람석만!<br>· 술래: 이든 (100까지 세기)<br>· 10:30에 못 찾으면 숨은 사람 승리 🏆</div><p>…그때 나는 이 창고에 숨어서 술래가 못 들어오게 문 안쪽 걸쇠에 <b>선반의 체육부 자물쇠</b>를 철컥 걸었어요. 번호도 모르면서!</p>`, 'n_rule'); },
    door(a) { if (a.flag('storeOpen')) return a.goRoom(1);
      a.lock({ type: 'number', title: '🔒 체육부 번호 자물쇠', intro: `${padlockSVG()}<p>문 안쪽 걸쇠에 걸린 자물쇠. 숫자 칸 위에 공 그림 네 개가 그려져 있어요. 체육부만 아는 번호래요.</p>`, answer: '2765', max: 4, placeholder: '네 자리', ok: '철컥! 자물쇠가 풀렸어요.',
        onSolve: () => { a.setFlag('storeOpen'); a.done('door'); a.refs.openT = 0; setTimeout(() => a.toast('문을 밀자 하얀 연기가 훅— 들어와요. 콜록! 강당이 뿌예요…', 2600), 300); setTimeout(() => a.goRoom(1), 2200); } }); },
    shelf(a) { a.look('🗄️ 선반', '<p>콘, 훌라후프, 줄넘기. 체육부 자물쇠가 있던 고리는 비어 있어요.</p>'); },
    mats(a) { a.look('🟩 매트', '<p>폭신한 매트 더미. 여기서 깜빡 잠들었어요. 매트 사이에 아직 내 몸 모양이 움푹!</p>'); },
  },
  onFrame(dt, tt, a) {
    const r = a.refs; if (!r || !r.P) return; const C = r.camR; if (C && C.far !== 80) { C.far = 80; C.updateProjectionMatrix(); } if (FOG) FOG.density = 0;
    const p = Math.max(0, Math.sin(tt * 6)); r.red.intensity = 1.6 * p * p; r.doorWin.material.color.setRGB(.55 + .45 * p, .45, .5);
    if (a.flag('storeOpen')) { r.openT = (r.openT ?? 1) + dt; r.lock.visible = false; r.door.rotation.y = -1.2 * Math.min(1, r.openT / 1.2); }
  },
};

/* ===================== 강당 모습 공통 갱신(방 2·방 3) ===================== */
const HZ = { v: 1 }, LT = { v: 0 };
const BASKET_REST = [22.6, GY + 2.2, 7.4], BASKET_WIN = [18.15, .62, GHOST_Z];
function setRope(m, A, B) { const d = new UPV.constructor(B[0] - A[0], B[1] - A[1], B[2] - A[2]); const L = d.length(); m.position.set((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, (A[2] + B[2]) / 2); m.scale.set(1, Math.max(.001, L), 1); m.quaternion.setFromUnitVectors(UPV, d.normalize()); }
let UPV = null;
function hallFrame(dt, tt, a, r) {
  const C = r.camR; if (C && C.far !== 320) { C.far = 320; C.updateProjectionMatrix(); } if (!UPV) UPV = new a.THREE.Vector3(0, 1, 0);
  const fogOff = a.flag('fogOff'), lit = a.flag('lightsOn'), called = a.flag('called'), desc = a.flag('descend');
  HZ.v = fogOff ? Math.max(0, HZ.v - dt / 16) : 1; LT.v = lit ? Math.min(1, LT.v + dt / 2.5) : 0; const hz = HZ.v, lt = LT.v;
  if (FOG) { FOG.density = desc ? .006 : .006 + .05 * hz; if (!r.fc0) { r.fc0 = new a.THREE.Color(0x1a1e25); r.fc1 = new a.THREE.Color(0x7d848e); } FOG.color.copy(r.fc0).lerp(r.fc1, lt * (.35 + .65 * hz)); }
  r.hemi.intensity = .12 + .36 * lt; r.amb.intensity = .1 + .14 * lt; r.ceil.forEach(L => L.intensity = 31 * lt); r.lampM.emissiveIntensity = 1.25 * lt; r.emL.intensity = 3.5 * (1 - .5 * lt);
  /* LED 모닥불 */ r.flames.forEach((f, i) => { f.scale.set(1 + .08 * Math.sin(tt * 11 + i), .8 + .28 * Math.abs(Math.sin(tt * 7.3 + i * 1.7)), 1); f.rotation.y = i * Math.PI / 5 + Math.sin(tt * 3 + i) * .15; }); r.campL.intensity = 4 + 1.4 * Math.sin(tt * 13) * Math.sin(tt * 7.1); r.campGlow.material.opacity = .42 + .1 * Math.sin(tt * 9);
  /* 소방차 경광등(창밖) */ const ph = (tt * 2.2) % 1 < .5; r.flick.color.setHex(ph ? 0xff2030 : 0x3060ff); r.flick.intensity = (.5 + 1.3 * hz) * (1 - .7 * lt) * (.6 + .4 * Math.abs(Math.sin(tt * 9)));
  for (const tk of [r.pump, r.ltruck]) { const b = tk.userData.beacons; b[0].material.opacity = ph ? 1 : .15; b[1].material.opacity = ph ? .15 : 1; }
  /* 연무기 연기 */ const emit = !fogOff; for (const p of r.puffs) { const u = p.userData; u.t += dt / 5.5; if (u.t > 1) { if (emit) u.t -= 1; else { p.visible = false; continue; } } p.visible = true; const t = u.t;
    p.position.set(FOG_P.x + .25 + (u.seed - .5) * 3 * t, STG.y + .25 + t * (1.2 + u.seed), FOG_P.z + .4 + t * (4.5 + u.seed * 3)); const s = .5 + t * 4.5; p.scale.set(s, s, 1); p.material.opacity = .42 * Math.sin(Math.PI * Math.min(1, t * 1.3)) * (.4 + .6 * hz); }
  r.haze.forEach((p, i) => { p.material.opacity = .055 * hz; p.position.x += Math.sin(tt * .1 + i) * dt * .15; });
  if (fogOff && !r.fogScrOff) { r.fogScrOff = true; redraw(r.fogScr.material.map, (g, w, h) => fogScreenDraw(g, w, h, 'off')); r.fogLed.material.color.setHex(0x00e676); r.fogLed.material.emissive.setHex(0x00e676); }
  r.panLed.material.opacity = Math.sin(tt * 5) > 0 ? .9 : .2;
  /* 손전등 빛줄기 */ const bOn = a.sel === 'torch' && hz > .05 && !desc && C; r.beam.visible = !!bOn; if (bOn) { const o = r.off || [0, 0, 0]; r.beam.position.set(C.position.x + o[0], C.position.y + o[1] + .05, C.position.z + o[2]); r.beam.quaternion.copy(C.quaternion); r.beamS.forEach((sp, i) => sp.material.opacity = (.09 - i * .02) * hz); }
  /* 농구 골대 열쇠 */ r.keyG.visible = !a.flag('keyTaken'); r.keyGlint.material.opacity = (!a.flag('keyTaken') && (a.sel === 'torch' || lt > .5)) ? .35 + .35 * Math.abs(Math.sin(tt * 4)) : 0;
  r.remoteM.visible = !a.flag('remoteTaken'); r.bdoor.position.x = (BOOTH.door0 + BOOTH.door1) / 2 - (a.flag('boothOpen') ? .95 : 0); r.micLed.material.emissiveIntensity = lit ? 2 : 0;
  /* 사다리차 바구니 */ const tgt = desc ? 0 : called ? 1 : (r.gTarget || 0); r.bU = (r.bU ?? 0) + (tgt - (r.bU ?? 0)) * Math.min(1, dt * (tgt > (r.bU ?? 0) ? .9 : .7)); const u = sm(r.bU, 0, 1);
  const bp = BASKET_REST.map((v, i) => v + (BASKET_WIN[i] - v) * u); bp[1] += Math.sin(tt * 1.3) * .04; r.basket.position.set(bp[0], bp[1], bp[2]);
  const tp = [TRUCK_L.x, GY + 3.6, TRUCK_L.z], ep = [bp[0] + .65, bp[1] + .1, bp[2]]; r.ladder.position.set(...tp); r.ladder.lookAt(ep[0], ep[1], ep[2]); r.ladder.scale.set(1, 1, Math.hypot(ep[0] - tp[0], ep[1] - tp[1], ep[2] - tp[2]));
  r.board.visible = called && !desc; r.ghost.arms[0].rotation.x = called && !desc ? -1.2 + .2 * Math.sin(tt * 3) : -.3; r.ghost.arms[1].rotation.x = called && !desc ? -1.5 : -.2;
  const spOn = r.gEvent ? 1 : called && !desc ? .35 : 0; r.ghostSpot.intensity = 110 * spOn * u; r.ghostSpot.position.set(bp[0] - .3, bp[1] + 1.86, bp[2]); r.ghostSpot.target.position.set(8, 1.2, GHOST_Z + 5 * Math.sin(tt * .7)); r.helmLamp.material.opacity = .95;
  /* 운동장 친구들 */ if (!desc) (r.crowd || []).forEach((k, i) => { k.arms[1].rotation.x = called ? -2.2 + .3 * Math.sin(tt * 3 + i) : -.9 + .15 * Math.sin(tt * 1.7 + i); k.arms[0].rotation.z = called ? -.4 - .4 * Math.abs(Math.sin(tt * 4 + i)) : 0; k.glow.material.opacity = .8 + .15 * Math.sin(tt * 5 + i); });
  /* 눈 */ if (C) { const p = r.snow.geometry.attributes.position; for (let i = 0; i < p.count; i++) { let y = p.getY(i) - dt * 1.3; if (y < -12) y += 24; p.setY(i, y); p.setX(i, r.snowBase[i][0] + Math.sin(tt * .7 + i) * .3); } p.needsUpdate = true; const o = r.off || [0, 0, 0], cx = C.position.x + o[0]; r.snow.position.set(cx < HW ? HW + 21 : cx + 8, C.position.y + o[1], C.position.z + o[2]); }
}

/* ===================== 방 2: 3층 다목적 강당(허브) ===================== */
const room2 = {
  id: 'hall', name: '3층 다목적 강당',
  bounds: { type: 'rect', hw: HW, hd: HD },
  start: { x: -15.6, z: STORE_Z, yaw: -Math.PI / 2 },
  backStart: { x: -13, z: 9.5, yaw: 0 },
  bg: 0x05070b, exposure: 1.15, models: ['helmet', 'mask', 'truck'], decoys: ['exit', 'stairs', 'piano', 'eden', 'balcony'],
  intro: '강당은 하얀 연기로 뿌옇고 비상등만 켜져 있어요. 텐트 36동은 텅 비었고… 강당 한가운데서 주황빛이 일렁여요. 불이야?!',
  hints: [
    '강당 한가운데 <b>주황 불빛</b>, 남쪽 벽 <b>화재 수신기</b>, 서쪽 벽 <b>포스터</b>를 살펴봐요. 그리고 무대 앞에서 연기를 뿜는 <b>검은 기계</b>의 정체를 따져 봐요. 서쪽 벽 높은 <b>농구 골대</b> 그물 속도 비춰 봐요.',
    '<b>깃발 장대</b>와 무대 옆 의상 행거의 <b>철사 옷걸이</b>를 합치면 갈고리 장대! 골대 그물의 열쇠로 2층 관람석의 <b>방송·조명실</b>을 열어요. 리모컨이 생기면 연무기 타이머를 <b>캠프 일정표</b>의 리허설 시각으로 다시 맞춰요.',
    '리허설 = 점심(12:20) 50분 전 = <b>오전 11시 30분</b>. 방송실에서 방송까지 마치면 창밖 신호를 보고, 동쪽 창 아래 <b>완강기 함</b>에서 걸기 → 던지기 → 조이기 → 내려가기!',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; SEED = 3702;
    const r = buildHall(c, {}); P.add(r.G); Object.assign(r, { P, camR: c.camera }); r.fade = fader(c); P.add(r.fade);
    /* 내려갈 때 보이는 두 손 */ const skin = M(0xf0c8a2, { r: .8 }), sl = M(0xff7043, { r: .85 }); r.hands = [0, 1].map(() => { const g = new THREE.Group(); g.visible = false; P.add(g); g.add(sph(.055, skin, 10)); const sv = new THREE.Mesh(new THREE.BoxGeometry(.11, .11, 1).translate(0, 0, .5), sl); g.add(sv); g.userData.sv = sv; return g; });
    /* 충돌 */ for (const t of r.tents) col(t.x, t.z, 1.0); col(CAMP.x, CAMP.z, 1.05); for (const x of [-11.5, -5.5, 5.5, 11.5]) col(x, BAL.z0 + .3, .3); col(-12.6, -9.4, .85); col(11.6, -9.7, .55); for (const s of [-1, 1]) col(s * (STG.hx + .6), -10.0, .75); col(-HW + .3, -8.6, .25);
    const tpt = t => [t.x + Math.sin(t.ry) * 1.55, t.z + Math.cos(t.ry) * 1.55];
    obj('store', hit(c, P, .3, 2.3, 1.4, -HW + .1, 1.15, STORE_Z), [-16.2, STORE_Z], '체육 창고 문');
    obj('hoop', hit(c, P, 1.0, 1.4, 1.9, -HW + .7, 3.2, HOOP_Z), [-15.3, HOOP_Z], '농구 골대', 2.4);
    obj('poster', hit(c, P, .2, 1.5, 1.2, -HW + .1, 1.7, -7.0), [-16.1, -7.0], '연소와 소화 포스터');
    obj('camp', hit(c, P, 1.6, 1.2, 1.6, CAMP.x, .5, CAMP.z), [0, -.15], '강당 한가운데 주황 불빛');
    obj('mytent', hit(c, P, 1.9, 1.2, 2, r.myTent.x, .6, r.myTent.z), tpt(r.myTent), '2-18 내 텐트');
    obj('eden', hit(c, P, 1.9, 1.2, 2, r.edenTent.x, .6, r.edenTent.z), tpt(r.edenTent), '2-5 이든 텐트');
    obj('schedule', hit(c, P, 1.2, 1.6, .4, 11.6, 1.35, -9.7), [11.0, -8.7], '캠프 일정표');
    obj('fog', hit(c, P, .9, .8, .7, FOG_P.x, STG.y + .3, FOG_P.z), [FOG_P.x, -9.95], '무대 위 검은 기계', 2.0);
    obj('rack', hit(c, P, 1.6, 1.8, .6, -12.6, 1, -9.4), [-12.6, -8.2], '의상 행거');
    obj('piano', hit(c, P, 1.6, 1.4, .8, 6.2, STG.y + .7, -13.2), [6.0, -9.95], '무대 위 피아노', 3.8);
    obj('panel', hit(c, P, 1, 1.2, .3, -6.5, 1.5, HD - .1), [-6.5, 9.9], '화재 수신기');
    obj('exit', hit(c, P, 3.2, 2.6, .3, 0, 1.3, HD - .1), [0, 9.9], '강당 출입문');
    obj('gallery', hit(c, P, 1.3, 2.3, .3, -13, 1.1, HD - .1), [-13, 9.9], '2층 관람석 계단 문');
    obj('stairs', hit(c, P, 1.3, 2.3, .3, 13, 1.1, HD - .1), [13, 9.9], '비상구');
    obj('window', hit(c, P, .3, 2.9, 3, HW - .1, 2.55, GHOST_Z), [16.2, GHOST_Z], '동쪽 큰 창');
    obj('descender', hit(c, P, .6, 1.0, 1.0, HW - .2, .7, DESC_Z - .15), [16.2, DESC_Z + .3], '완강기 함');
    obj('balcony', hit(c, P, 8, 1.6, .5, 0, 5.4, BAL.z0), [0, 5.4], '2층 관람석 그림자들', 3.0);
    return r;
  },
  objects: {
    store(a) { a.goRoom(0); },
    gallery(a) { a.goRoom(2); },
    camp(a) { a.setFlag('campSeen'); a.done('camp'); a.look('🔥 강당 한가운데 주황 불빛', '<p>불이야?! …가까이 가 보니 진짜 불이 아니에요. 장작 모양 받침 위에서 주황 천 조각이 작은 선풍기 바람에 펄럭이고, 아래에서 주황 LED가 깜빡여요. 캠프 놀이용 <b>LED 모닥불</b>!</p><p>손을 가까이 대 봐도 <b>뜨겁지 않아요</b>. 타는 냄새도, 재도 없어요.</p><p class="small">물질이 탈 때(연소)는 빛과 함께 <b>열</b>이 나요. 이건 빛만 있어요.</p>', 'n_camp'); },
    mytent(a) { a.done('mytent'); a.look('⛺ 2-18 내 텐트', `<p>침낭이 반듯하게 펼쳐져 있어요. 베개 위에 쪽지 한 장.</p><div ${PAPER}>숨바꼭질 1등은 나! 너 어디 숨었어?? 10시 40분까지 안 나오면 네 컵라면 내가 먹는다 ㅋㅋ<br>— 이든 (2-5)</div><p>텐트 밖 벽시계는 <b>11시 54분</b>. 다들 어디 간 거지…?</p>`, 'n_tent'); },
    eden(a) { a.done('eden'); a.look('⛺ 2-5 이든 텐트', `<p>이든 텐트 앞에 신발이 없어요. 텐트 안에 컵라면 두 개(하나는 내 거!)와 종이 한 장.</p><div ${PAPER}><b>대피 짝꿍 확인표</b> — 불이 나면 짝꿍 손 꼭 잡고 운동장 가운데로!<br>2반: 이든 ↔ <b>나(18번)</b></div><p>이든은 내가 없어진 걸 알았을까…?</p>`); },
    schedule(a) { a.done('schedule'); a.look('📅 캠프 일정표', schedSVG(), 'n_sched'); },
    poster(a) { a.done('poster'); a.look('🧯 연소와 소화 포스터', posterSVG(), 'n_poster'); },
    panel(a) { a.done('panel'); a.look('🚨 화재 수신기', panelSVG(), 'n_panel'); },
    piano(a) { a.look('🎹 무대 위 피아노', `<p>피아노 위에 학예회 노래 악보 ‘우리들의 6년’. 악보 귀퉁이에 노란 포스트잇이 붙어 있어요.</p><div ${PAPER}>리허설 ‘구름 위 학교’ 장면에 연무기 ☁ — 타이머 <b>11:30</b> 맞춰 둠! 😊 — 봄</div>`, 'n_piano'); },
    exit(a) { a.look('🚪 강당 출입문', `<p>문 유리 너머로 회색 <b>방화 셔터</b>가 바닥까지 내려와 있어요. 셔터의 작은 쪽문 앞에는 졸업 사진전 액자 수레가 넘어져 꽉 막혔어요. 아무리 밀어도 꿈쩍 안 해요.</p>${a.flag('cctvSeen') ? '<p>CCTV에서 본 방독면 쓴 사람들이 저 셔터 너머에서 수레를 치우고 있을 거예요. 하지만 시간이 꽤 걸리겠어요.</p>' : ''}`); },
    stairs(a) { a.look('🚪 비상구', a.flag('fogOff') ? '<p>계단의 연기가 조금씩 빠지고 있지만, 아래층 방화문도 닫혀 있어요. 연기가 남은 계단으로 혼자 내려가는 건 위험해요.</p>' : '<p>비상구 문을 살짝 열자 계단에 <b>하얀 연기가 가득</b>! 한 치 앞도 안 보여요. 포스터에서 봤어요: <b>연기가 가득한 곳으로는 들어가지 않기.</b> 문을 꼭 닫았어요.</p>'); },
    rack(a) { if (a.flag('hangerTaken')) return a.look('👗 의상 행거', '<p>학예회 의상: 구름, 하늘, 별, 나무. 옷걸이 하나는 내가 빼 왔어요.</p>');
      a.setFlag('hangerTaken'); a.done('rack'); a.give('hanger', '‘구름’ 의상이 걸려 있던 철사 옷걸이. 끝이 갈고리처럼 휘어 있어요.'); },
    hoop(a, used) { const R = a.refs;
      if (a.flag('keyTaken')) return a.look('🏀 농구 골대', '<p>높이 3 m 5 cm. 그물은 이제 비었어요.</p>');
      if (used === 'hook') { a.take('hook'); a.setFlag('keyTaken'); a.done('hoop'); return a.give('key', '갈고리로 그물 속 열쇠고리를 걸어 쏙! 노란 고리에 ‘방송·조명실’. 저녁 농구 시합 때 방송부 쌤이 덩크 흉내를 내다 주머니에서 빠졌나 봐요.'); }
      if (used === 'pole') return a.toast('장대 끝이 그물에 닿긴 하는데, 밋밋해서 열쇠를 걸어 올릴 수가 없어요. 끝에 <b>갈고리</b>가 있으면…', 3000);
      if (used === 'hanger') return a.toast('옷걸이만으로는 3 m 높이까지 손이 안 닿아요.', 2400);
      if (used && used !== 'torch') return a.wrongItem();
      if (used === 'torch' || a.sel === 'torch' || a.flag('lightsOn')) { a.setFlag('keySeen'); return a.look('🏀 농구 골대', '<p>비추어 보니 그물 속에서 무언가 <b>반짝!</b> 노란 열쇠고리가 달린 열쇠예요. 하지만 높이가 3 m 5 cm라 손이 안 닿아요. 긴 것 끝에 걸 수 있는 게 있으면…</p>', 'n_key'); }
      a.look('🏀 농구 골대', '<p>서쪽 벽에 붙은 농구 골대. 깜깜하고 연기까지 껴서 그물 속은 잘 안 보여요.</p>'); },
    fog(a, used) { const R = a.refs;
      if (a.flag('fogOff')) return a.look('☁️ 연무기', `${fogSVG('off')}<p>‘푸쉬이—’ 소리가 멈췄어요. 타이머는 내일 <b>오전</b> 11시 30분. 환풍기가 돌면서 하얀 연기가 천천히 빠져나가요.</p>`);
      if (!a.flag('fogKnown')) { if (used && used !== 'torch') return a.wrongItem();
        return a.lock({ type: 'quiz', title: '🤔 이 하얀 연기, 진짜 불일까?', intro: '<p>무대 앞 검은 상자 기계가 ‘푸쉬이—’ 하고 하얀 연기를 뿜고 있어요! 강당의 연기는 여기서 나오는 것 같아요. 진짜 불이 난 걸까? 하나씩 따져 봐요.</p>', qs: [
          ['① 물질이 타려면(연소) 세 가지가 모두 있어야 해요. 세 가지가 <b>아닌</b> 것은?', ['탈 물질', '산소', '발화점 이상의 온도', '물'], 3],
          ['② 연기 뿜는 기계 둘레도, 강당 한가운데 주황 불빛도 <b>뜨겁지 않고</b> 타는 냄새도 없어요. 알 수 있는 것은?', ['어딘가에서 물질이 빛과 열을 내며 타고 있다', '빛과 열을 내며 타는 연소는 일어나고 있지 않다', '강당의 산소가 모두 없어졌다'], 1],
          ['③ 화재 수신기에 불이 들어온 건 <b>연기 감지기</b>뿐. 열 감지기·불꽃 감지기는 ‘이상 없음’. 연기 감지기는 무엇을 알아차려 경보를 울릴까요?', ['공기 속 작은 알갱이가 감지기 속 빛을 흩뜨리는 것', '천장 온도가 갑자기 높아지는 것', '불꽃에서 나오는 빛'], 0],
          ['④ 그래도 진짜 불이 났을 때 연기 속에서 지켜야 할 것은?', ['서서 빨리 뛰어나간다', '젖은 수건으로 코와 입을 막고 낮은 자세로 움직인다', '엘리베이터를 탄다'], 1],
        ], ok: '알았다! 이건 불이 아니야!', onSolve: () => { a.setFlag('fogKnown'); a.done('fog'); setTimeout(() => a.look('☁️ 연무기(포그 머신)', `${fogSVG('on')}<p>상자 옆 글씨: <b>연무기</b> — 물과 글리세린 섞은 연무액을 데워 하얀 안개를 만드는 무대 장치. 학예회 ‘구름 위 학교’ 장면용이에요.</p><p>불이 아니었어! 이 안개를 천장의 <b>연기 감지기</b>가 연기로 알아차려서 경보가 울리고 방화 셔터가 내려온 거예요. 그런데 화면의 타이머가 이상해요. <b>PM</b> 11:30…?</p><p>본체 단추는 어린이 잠금. <b>리모컨</b>이 있어야 끌 수 있어요.</p>`, 'n_fog'), 600); } }); }
      if (used === 'remote') return a.lock({ type: 'dial', title: '📟 연무기 리모컨 · 타이머 다시 맞추기', intro: `${fogSVG('on')}<p>리모컨 화면: “<b>타이머 다시 맞추기</b> — 새 시각을 맞추면 지금 연무는 바로 멈춥니다.” 원래 켜져야 했던 <b>내일 리허설 시각</b>으로 맞춰요.</p>`, wheels: [['오후', '오전'], ['10시', '11시', '12시'], ['00분', '20분', '30분', '50분']], answer: ['오전', '11시', '30분'], no: '삐빅! 그 시각이면 리허설에 연기가 안 나와요. 일정표를 다시 볼까요?',
        ok: '삑! 화면이 AM 11:30으로 바뀌고… 푸쉬이— 소리가 멈췄어요!', onSolve: () => { a.take('remote'); a.setFlag('fogOff'); a.done('fog'); setTimeout(() => a.toast('천장 환풍기가 웅— 돌기 시작해요. 하얀 연기가 조금씩 걷혀요. 오전 11:30을 오후로… 범인은 혹시?', 3800), 1200); } });
      if (used && used !== 'torch') return a.wrongItem();
      a.look('☁️ 연무기', `${fogSVG('on')}<p>여전히 하얀 안개를 뿜고 있어요. 본체 단추는 어린이 잠금이라 꿈쩍도 안 해요. <b>리모컨</b>을 찾아야 해요.</p>`); },
    window(a) { a.done('window'); if (a.flag('called')) return a.look('🪟 창밖의 방독면 괴물', '<p>사다리차 바구니가 창 바로 앞까지 올라왔어요. 방독면 괴물이 화이트보드를 들고 있어요: “<b>완강기로! ↓ 아래에서 잡아 줄게 👍</b>” 그리고 손가락으로 아래쪽 <b>완강기 창</b>을 가리켜요.</p><p>큰 은행나무 가지와 전깃줄 때문에 바구니가 창에 딱 붙지는 못하나 봐요.</p>');
      if (a.flag('ghost1')) return a.look('🪟 동쪽 큰 창', '<p>아까 그 괴물은 사다리차 바구니 쪽에서 나타났어요. 큰 은행나무와 전깃줄 사이로 바구니가 오르락내리락… 둥근 유리 눈, 코처럼 튀어나온 주둥이. 저건 혹시?</p><p>운동장 가운데에는 작은 불빛들이 옹기종기. 반 친구들 같아요! 창문은 방범 잠금이라 열리지 않아요.</p>', 'n_ghostwin');
      a.look('🪟 동쪽 큰 창', '<p>밖에는 눈이 펑펑. 빨강·파랑 불빛이 번쩍여요. 운동장에 <b>소방차</b> 두 대! 운동장 가운데에 작은 불빛들이 옹기종기 모여 있어요. 반 친구들?</p><p>여기는 3층. 창문은 방범 잠금으로 잠겨 있어요.</p>'); },
    balcony(a) { a.look('👀 2층 관람석', `<p>고개를 들자… 관람석 난간 너머로 <b>아이들</b>이 줄줄이 서서 강당을 내려다보고 있어요! 꼼짝도 안 하고, 말도 없이.</p><p>하나, 둘, 셋… ${a.flag('cutSeen') ? '아, 저건 우리 반 등신대들이에요.' : '서른… 일곱? 쌤이 말한 <b>서른일곱 번째 아이</b>?!'}</p>`); },
    descender(a) { if (a.flag('descend')) return;
      if (!a.flag('called')) return a.look('🧰 완강기 함', '<p>빨간 함에 ‘완강기’. 창틀 옆에 쇠 지지대가 접혀 있어요. 오늘 저녁 9시 안전 교육 때 체험해 본 바로 그 피난 기구!</p><p>그런데 아래에 아무도 없는데 혼자 내려가는 건 너무 위험해요. 먼저 <b>내가 여기 있다는 것</b>을 밖에 알려야 해요.</p>');
      if (!a.flag('posterSeen')) return a.look('🧰 완강기 함', '<p>창밖 소방관이 완강기로 내려오래요. 그런데 사용 순서가 정확히 기억나지 않아요… 오늘 저녁 <b>완강기 체험 안내판</b>을 어디서 봤더라? (관람석 끝?)</p>');
      a.lock({ type: 'order', title: '🪢 완강기 사용 순서', intro: '<p>소방관 등신대의 말풍선: “완강기는 <b>걸고, 던지고, 조이고, 내려가기!</b>” 그림 카드를 알맞은 차례로 눌러요. 필요 없는 카드도 섞여 있어요.</p>', items: [
        { k: 'hook', n: '걸기: 후크를 지지대 고리에 걸고 조여요', svg: cardSVG('hook') }, { k: 'throw', n: '던지기: 지지대를 창밖으로, 릴을 아래로', svg: cardSVG('throw') },
        { k: 'belt', n: '조이기: 가슴벨트를 겨드랑이 밑에, 고정링 당기기', svg: cardSVG('belt') }, { k: 'down', n: '내려가기: 다리부터, 벽을 짚으며', svg: cardSVG('down') },
        { k: 'rope', n: '줄을 두 손으로 꽉 잡고 매달리기', svg: cardSVG('rope') }, { k: 'waist', n: '벨트를 허리에 느슨하게 두르기', svg: cardSVG('waist') }],
        order: ['hook', 'throw', 'belt', 'down'], ok: '차례를 다 기억했어요. 할 수 있어!', onSolve: () => { a.done('descender'); setTimeout(() => { const R = a.refs; R.dT = 0; R.d0 = null; if (a.has('torch')) a.take('torch'); a.setFlag('descend'); }, 900); } }); },
  },
  onFrame(dt, tt, a) {
    const r = a.refs; if (!r || !r.P) return; const C = r.camR; hallFrame(dt, tt, a, r);
    r.roomT = (r.roomT || 0) + dt;
    if (!a.flag('ghost1') && r.gT === undefined && !a.flag('descend') && r.roomT > 6 && ((a.S && a.S.x > 1.5) || r.roomT > 40)) r.gT = 0;
    if (r.gT !== undefined && !a.flag('ghost1')) ghostEvent(dt, a, r);
    if (a.flag('descend')) descFrame(dt, tt, a, r);
  },
};

/* 창밖 3층 공중에 뜬 방독면 괴물(첫 만남) */
function ghostEvent(dt, a, r) {
  r.gT += dt; const t = r.gT; r.gStage = r.gStage || 0; r.gEvent = t > .8 && t < 8.5; r.gTarget = (t > .8 && t < 7.2) ? 1 : 0;
  if (r.gStage === 0) { r.gStage = 1; a.toast('…쿵. 쿵. 동쪽 창문 쪽에서 무슨 소리가 나요!', 2400); a.beep(160, .25, 'sawtooth', .05); }
  if (r.gStage === 1 && t > 3.0) { r.gStage = 2; a.toast('창밖에… <b>3층 높이 공중</b>에 뭔가 떠 있어요! 번들거리는 커다란 유리 눈, 코처럼 튀어나온 주둥이, “쉬이익— 쿠우—” 숨소리…!', 4400); a.beep(110, .5, 'sawtooth', .06); }
  if (r.gStage === 2 && t > 8.0) { r.gStage = 3; a.toast('눈부신 불빛이 강당 안을 훑더니… 스르르 아래로 사라졌어요. 저게 대체 뭐지?!', 3400); a.note('n_ghost', '👹 창밖의 방독면 괴물', '<p>동쪽 큰 창 밖, 3층 높이 공중에 떠 있던 괴물. 번들거리는 둥근 유리 눈, 코처럼 튀어나온 주둥이, 쉬이익— 쿠우— 숨소리, 머리에서 눈부신 불빛. 강당 안을 비추다가 아래로 사라졌어요.</p>'); }
  if (t > 9) { a.setFlag('ghost1'); r.gEvent = false; r.gTarget = 0; }
}

/* 완강기로 내려가기 */
function descFrame(dt, tt, a, r) {
  const C = r.camR; if (!C) return; r.dT = (r.dT || 0) + dt; const t = r.dT; const LZ = DESC_Z + .9, PI = Math.PI, Lr = (p, q, u) => p + (q - p) * u;
  for (const h of heroesOf(r)) h.visible = false;
  if (!r.d0) { r.d0 = { x: C.position.x, y: C.position.y, z: C.position.z, yaw: C.rotation.y, pitch: C.rotation.x }; const y1 = -PI / 2; r.base = r.d0.yaw + Math.atan2(Math.sin(y1 - r.d0.yaw), Math.cos(y1 - r.d0.yaw)) - y1;
    r.crowd.forEach((k, i) => { const ang = [-1.3, -1.08, -.86, -.64, -.42, .42, .64, .86, 1.08, 1.3][i % 10], rad = 3.3 + (i / 10 | 0) * 1.5; k.dest = [LAND.x + .6 + Math.cos(ang) * rad, LZ + Math.sin(ang) * rad * 1.15]; k.from = k.g.position.clone(); }); }
  const B = r.base, d0 = r.d0;
  /* 장치: 함 뚜껑 · 창 · 지지대 · 릴 · 줄 */
  r.descLid.rotation.x = -1.3 * sm(t, .1, .6); const pane = r.wins[DESC_Z].panes[1]; pane.p.position.z = pane.z0 - (WIN_W / 2 - .05) * sm(t, .8, 1.8);
  r.armOut.rotation.y = -PI / 2 * sm(t, 1.6, 2.6); r.dev.visible = t > 2.6; r.dev.position.set(.72, 3.45, .9);
  const devW = [HW + .72, 3.4, DESC_Z + .9]; if (t > 2.6) { r.rope2.visible = true; const g = [18.3, GY + .05, LZ + .4], u = sm(t, 2.8, 3.6); setRope(r.rope2, devW, [Lr(devW[0], g[0], u), Lr(devW[1], g[1], u), Lr(devW[2], g[2], u)]); }
  /* 카메라 */ let x, y, z, yaw, pitch;
  if (t < 2.8) { const u = sm(t, 0, 2.8); x = Lr(d0.x, 16.25, u); y = Lr(d0.y, 1.45, u); z = Lr(d0.z, LZ, u); yaw = Lr(d0.yaw, B - PI / 2, u); pitch = Lr(d0.pitch, -.12, u); }
  else if (t < 4.6) { const u = sm(t, 2.8, 4.6); x = Lr(16.25, 17.05, u); y = Lr(1.45, 1.55, u); z = LZ; yaw = B - PI / 2; pitch = Lr(-.12, -.6, u); }
  else if (t < 6.6) { const u = sm(t, 4.6, 6.6); x = Lr(17.05, 18.2, u); y = Lr(1.55, 1.15, u); z = LZ; yaw = Lr(B - PI / 2, B - 1.5 * PI, u); pitch = Lr(-.6, .45, u); }
  else if (t < 18.6) { const u = sm(t, 6.6, 18.6); x = 18.2 + .04 * Math.sin(t * 2.1); y = Lr(1.15, GY + 1.45, u * .15 + .85 * Math.min(1, Math.max(0, (t - 6.9) / 11.4))); z = LZ + .03 * Math.sin(t * 1.3);
    const tw = sm(t, 12.6, 14.6); yaw = B - 1.5 * PI + PI * tw + .06 * Math.sin(t * .9); const ffp = r.ffGround.g.position, gp = Math.max(-.95, Math.atan2(GY + 1.0 - y, Math.hypot(ffp.x - x, ffp.z - z)));
    pitch = t < 9 ? Lr(.45, 0, sm(t, 6.6, 9)) : t < 12.6 ? Lr(0, -.12, sm(t, 9, 12.6)) : Lr(-.12, gp, tw); }
  else { x = 18.2; y = GY + 1.45 - .12 * Math.sin(Math.min(1, (t - 18.6) / .35) * PI); z = LZ; const ff = r.ffGround.g.position, te = r.teacher.g.position, ed = r.eden.g.position;
    const yawAt = p => { const yv = Math.atan2(-(p.x - x), -(p.z - z)); const ref = r.lastYaw ?? (B - PI / 2); return ref + Math.atan2(Math.sin(yv - ref), Math.cos(yv - ref)); };
    if (t < 23) { const tg = yawAt(ff); yaw = Lr(B - PI / 2 - .1, tg, sm(t, 18.6, 20.0)); pitch = Lr(r.pA ?? (r.pA = r.lastPitch), .06, sm(t, 18.6, 20.0)); }
    else if (t < 26) { yaw = Lr(r.yA ?? (r.yA = r.lastYaw), yawAt(te), sm(t, 23, 24.6)); pitch = .02; }
    else if (t < 29.5) { yaw = Lr(r.yB ?? (r.yB = r.lastYaw), yawAt({ x: 21.5, z: LZ + .4 }), sm(t, 26, 27.8)); pitch = Lr(.02, -.05, sm(t, 26, 27.8)); }
    else { const u = sm(t, 29.5, 33.5); x = Lr(18.2, 25.5, u); z = Lr(LZ, LZ - .2, u); y = GY + 1.45; const ref = r.yC ?? (r.yC = r.lastYaw); const tg = ref + Math.atan2(Math.sin(PI / 2 - ref), Math.cos(PI / 2 - ref)); yaw = Lr(ref, tg, u); pitch = Lr(-.05, .42, u); } }
  r.lastYaw = yaw; r.lastPitch = pitch; C.position.set(x, y, z); C.rotation.set(pitch, yaw, 0);
  /* 손과 줄 */ const onWall = t > 6.2 && t < 18.7; r.hands.forEach((h, i) => { h.visible = onWall; if (!onWall) return; const s = i ? 1 : -1; h.position.set(HW + .43, y - .28 + .04 * Math.sin(t * 3 + i * 2), LZ + s * .3); const sh = new h.position.constructor(x - .05, y - .42, LZ + s * .2); h.lookAt(sh); h.userData.sv.scale.z = h.position.distanceTo(sh); });
  if (t > 4.6 && t < 33) { r.rope.visible = true; setRope(r.rope, devW, [x - .02, Math.min(devW[1] - .05, y - .45), z]); } else r.rope.visible = false;
  /* 아래 사람들 */ const fg = r.ffGround; if (t < 20.4) { fg.arms[0].rotation.x = fg.arms[1].rotation.x = Lr(-.3, -2.5, sm(t, 8, 10)) + (t > 18.6 ? Lr(0, 1.2, sm(t, 18.6, 19.6)) : 0); fg.g.rotation.y = Math.atan2(x - fg.g.position.x, z - fg.g.position.z); }
  else { if (!r.maskOff) { r.maskOff = true; fg.mask.visible = false; } fg.arms[1].rotation.x = -2.6; fg.arms[1].rotation.z = .3 * Math.sin(t * 6); fg.arms[0].rotation.x = -.2; }
  r.crowd.forEach((k, i) => { const u = sm(t, 19.6 + (i % 5) * .25, 23.4 + (i % 5) * .25); k.g.position.set(Lr(k.from.x, k.dest[0], u), GY, Lr(k.from.z, k.dest[1], u)); k.g.rotation.y = Math.atan2(x - k.g.position.x, z - k.g.position.z); const run = u > 0 && u < 1; k.arms[0].rotation.x = run ? Math.sin(t * 10 + i) * .7 : -2.4 + .3 * Math.sin(t * 5 + i); k.arms[1].rotation.x = run ? -Math.sin(t * 10 + i) * .7 : -2.0; k.g.position.y = GY + (run ? Math.abs(Math.sin(t * 10 + i)) * .05 : Math.abs(Math.sin(t * 6 + i)) * .08 * (t > 23 ? 1 : 0)); });
  const mv = (p, from, to, t0, t1) => { const u = sm(t, t0, t1); p.g.position.set(Lr(from[0], to[0], u), GY, Lr(from[1], to[1], u)); p.g.rotation.y = Math.atan2(x - p.g.position.x, z - p.g.position.z); const run = u > 0 && u < 1; p.arms[0].rotation.x = run ? Math.sin(t * 9) * .7 : 0; p.arms[1].rotation.x = run ? -Math.sin(t * 9) * .7 : (t > 24.5 ? -1.4 : 0); };
  mv(r.teacher, [30, -6], [19.9, LZ - 2.2], 20.6, 23.6); mv(r.eden, [30.5, -2], [19.5, LZ + 1.5], 21.2, 24.6); mv(r.guard, [33, -9], [22.5, LZ - 3.2], 21.5, 25);
  /* 알림 */ const T = [[.2, '완강기 함을 열어요. 걸고(후크 딸깍!) · 던지고(릴이 휘이익—) · 조이고(가슴벨트 꽉!)', 3200], [3.2, '창틀에 걸터앉았어요. 아래에서 소방관이 두 팔을 흔들어요. “천천히! 벽을 짚고!”', 3200], [6.8, '다리부터 창밖으로… 슈우우— 줄이 일정한 빠르기로 천천히 풀려요. 두 손으로 벽을 짚으며 내려가요.', 3600],
    [10.4, '2층 도서실 창문을 지나요. 유리창에 붙은 야광 별이 반짝반짝, “꿈을 향해 반짝!”', 2700], [13.2, '고개를 돌리니 눈 내리는 운동장! 손전등 불빛들이 모두 나를 비춰요. “힘내!”', 3400], [18.7, '쿵! 눈 위에 무사히 내려섰어요. 방독면 괴물이 내 가슴벨트를 꽉 잡아 줘요.', 2600],
    [20.6, '괴물이 면체를 벗었어요. “놀랐지? 창밖에서 너를 찾던 <b>소방관</b>이야. 은행나무랑 전깃줄 때문에 바구니를 창에 붙일 수가 없었단다. 연기 속으로 뛰어들지 않고, 방송으로 알리고, 완강기를 바르게 썼구나. 최고야!”', 4800],
    [25.0, '윤봄 쌤이 달려와 꼭 안아 줘요. “미안해… 내일 리허설 연무기 타이머를 <b>오전</b> 대신 <b>오후</b> 11시 30분에 맞춰 놨지 뭐야. 연기 감지기가 울려서 모두 대피했는데, 네가 안 보여서….”', 4600],
    [28.4, '이든: “관람석 서른일곱 번째 아이? 그거 쌤이 담력 체험 하려고 세워 둔 <b>소방관 등신대</b>래! …근데 아까 창가에서 움직이던 불빛 유령, 너였지? 다들 비명 질렀잖아 ㅋㅋ”', 4600], [32.6, '눈 내리는 운동장에 6학년 36명이 다 모였어요. 절대 못 잊을 학교 캠프의 밤!', 3000]];
  r.tI = r.tI || 0; while (r.tI < T.length && t >= T[r.tI][0]) { a.toast(T[r.tI][1], T[r.tI][2]); r.tI++; }
  fadeTo(r, sm(t, 33.6, 35.4)); if (t > 35.6 && !r.won) { r.won = true; a.win(); }
}

/* ===================== 방 3: 2층 관람석 · 방송·조명실 (방 좌표 = 강당 좌표 − (0, BAL.y, BAL_Z)) ===================== */
function firemanPosterSVG() { const pos = [['down', 20, 60], ['hook', 130, 60], ['belt', 240, 60], ['throw', 350, 60]];
  return SV('0 0 460 250', 430, `<rect width="460" height="250" fill="#e8f5e9"/><text x="230" y="30" font-size="19" text-anchor="middle" fill="#1b5e20" font-weight="bold">119 안전 교육 · 완강기 사용법</text>
${pos.map(([k, x, y]) => `<rect x="${x}" y="${y}" width="96" height="96" rx="8" fill="#fff" stroke="#9e9e9e"/><g transform="translate(${x + 8},${y + 8})">${cardInner(k)}</g><rect x="${x + 30}" y="${y - 12}" width="36" height="18" rx="4" fill="#bdbdbd"/><text x="${x + 48}" y="${y + 2}" font-size="11" text-anchor="middle" fill="#616161">?</text>`).join('')}
<text x="230" y="186" font-size="13" text-anchor="middle" fill="#6d4c41">(숨바꼭질 때 떨어졌다 붙였는지, 그림 차례가 뒤죽박죽이고 번호표가 뜯겨 있어요)</text>
<rect x="60" y="200" width="340" height="40" rx="18" fill="#fffde7" stroke="#f9a825"/><text x="230" y="226" font-size="16" text-anchor="middle" fill="#e65100" font-weight="bold">“완강기는 걸고, 던지고, 조이고, 내려가기!”</text>`, '#e8f5e9'); }
const room3 = {
  id: 'gallery', name: '2층 관람석 · 방송실',
  bounds: { type: 'rect', hw: HW, hd: 2.25 },
  start: { x: -15.9, z: -1.4, yaw: -Math.PI / 2 },
  backStart: { x: -15.9, z: -1.4, yaw: -Math.PI / 2 },
  bg: 0x05070b, exposure: 1.15, models: ['helmet', 'mask', 'truck'], decoys: ['rail', 'cutouts2'],
  intro: '2층 관람석. 난간 너머로 연기 낀 강당이 내려다보여요. 그런데 관람석 의자마다… 아이들이 줄지어 서 있어요!',
  hints: [
    '관람석의 아이들은 정말 아이일까요? 맨 끝에 선 <b>서른일곱 번째</b>도 꼭 살펴봐요. 가운데 <b>방송·조명실</b> 문은 열쇠가 있어야 열려요(강당 농구 골대 그물!).',
    '방송실에서 <b>무대 일지</b>를 읽고 <b>리모컨</b>을 챙겨요. 조명 콘솔 메모: 밝기는 무대 + 객석 = 100, 지금은 <b>비상 상황</b>! 비상 모드가 켜져야 방송 마이크에 빨간불이 들어와요. 연무기 소리가 크면 방송이 안 들려요.',
    '비상 모드 무대 : 객석 = 1 : 4 → <b>무대 20, 객석 80</b>. 방송은 <b>누가 · 어디에 · 지금 상황</b> 세 가지를 골라요(계단으로 뛰기·엘리베이터·숨기는 안 돼요).',
  ],
  build(c) {
    const { THREE, M, box, at, col, obj } = c; const P = c.scene; SEED = 3702;
    const r = buildHall(c, { lite: true }); r.G.position.set(0, -BAL.y, -BAL_Z); P.add(r.G); Object.assign(r, { P, camR: c.camera, off: [0, BAL.y, BAL_Z] });
    const Z = z => z - BAL_Z;
    P.add(at(box(.1, 2.2, 1.1, M(0x2f6aa3, { r: .5, m: .3 })), -HW + .05, 1.1, Z(6.95))); const dl = label(c, 1.0, .28, '계단 ↓ 강당', '#ffffff', '#1c3d6e', 20); dl.rotation.y = Math.PI / 2; dl.position.set(-HW + .11, 2.45, Z(6.95)); P.add(dl);
    /* 충돌 */ for (let x = 4.75; x <= 16.8; x += .5) for (const s of [-1, 1]) col(s * x, Z(7.5), .2);
    for (let z = Z(7.6); z <= 2.3; z += .5) for (const s of [-1, 1]) col(s * 4.75, z, .4);
    for (let x = -2.0; x <= 3.85; x += .5) col(x, Z(8.55), .4); col(-3.85, Z(8.0), .22); col({ valueOf: () => (r.doorOpen ? 999 : -3.1) }, Z(8.0), .5); col(-3.3, Z(10.1), .45); col(16.15, Z(7.05), .35);
    obj('back', hit(c, P, .3, 2.2, 1.1, -HW + .1, 1.1, Z(6.95)), [-16.2, -1.4], '강당으로 내려가는 계단 문');
    obj('rail', hit(c, P, 3, .6, .3, -6.8, .9, Z(6.15)), [-6.8, -1.65], '관람석 난간');
    obj('cutouts', hit(c, P, 11, 1.6, 1.6, -10.6, 1.2, Z(8.2)), [-10.5, -1.45], '관람석에 선 아이들', 2.4);
    obj('cutouts2', hit(c, P, 11, 1.6, 1.6, 10.6, 1.2, Z(8.2)), [10.5, -1.45], '관람석에 선 아이들', 2.4);
    obj('fireman', hit(c, P, 1.2, 2, .6, 15.8, 1, Z(7.2)), [15.1, -1.45], '맨 끝에 선 서른일곱 번째', 2.0);
    obj('booth', hit(c, P, 1.1, 2.1, .3, -3.1, 1.05, Z(7.95)), [-3.1, -1.2], '방송·조명실 문');
    obj('console', hit(c, P, 1.5, .4, .6, 2.5, .95, Z(8.5)), [2.5, 1.05], '조명 콘솔');
    obj('mic', hit(c, P, .3, .6, .4, .6, 1.1, Z(8.6)), [.6, 1.05], '비상 방송 마이크');
    obj('cctv', hit(c, P, .2, .8, 1.2, BOOTH.hx - .1, 1.55, Z(9.5)), [3.3, 1.2], 'CCTV 모니터');
    obj('remote', hit(c, P, .4, .3, .4, -1.3, 1.15, Z(10.3)), [-1.3, 1.3], '충전대 위 리모컨', 2.5);
    obj('log', hit(c, P, .8, .5, .6, -3.3, .75, Z(10.1)), [-2.6, 1.15], '무대 일지');
    return r;
  },
  objects: {
    back(a) { a.goRoom(1); },
    rail(a) { a.look('🧱 관람석 난간', `<p>난간 너머 아래로 강당이 한눈에 보여요. 동그랗게 선 텐트 36동, 한가운데 LED 모닥불, 무대 앞 연무기.</p><p>${a.flag('fogOff') ? '연기가 걷히면서 농구 코트 줄까지 또렷해졌어요.' : '하얀 연기가 강당 바닥에서 천장까지 뿌옇게 차 있어요.'}</p>`); },
    cutouts(a) { a.setFlag('cutSeen'); a.done('cutouts'); a.look('🧍 관람석에 선 아이들', `<p>…아이들이 아니에요! 사람만 한 <b>판지 등신대</b>예요. 내일 ‘졸업 사진전 · 우리들의 6년’에 쓸 우리 6학년 얼굴들. 1반 18명, 2반 18명, 모두 36명. 팻말마다 ‘나의 꿈’이 적혀 있어요.</p><p>2반 18번 팻말 — ‘나의 꿈: <b>아직 고민 중</b>’. 내 등신대도 있네! 하하….</p><p>그런데 하나, 둘… 서른여섯… 맨 동쪽 끝에 <b>하나가 더</b> 서 있어요. 서른일곱 번째?!</p>`, 'n_cut'); },
    cutouts2(a) { room3.objects.cutouts(a); },
    fireman(a) { a.setFlag('posterSeen'); a.setFlag('cutSeen'); a.done('fireman'); a.look('👨‍🚒 서른일곱 번째의 정체', `<p>맨 끝에 선 건 <b>소방관 등신대</b>! 오늘 저녁 9시 ‘119 안전 교육 · 완강기 체험’ 때 강당에 서 있던 거예요. 쌤이 담력 체험 하려고 관람석 끝으로 옮겨 놨나 봐요. 쌤이 말한 ‘서른일곱 번째 아이’는… 혹시 이거?</p><p>얼굴을 덮은 둥근 가리개는 <b>공기 호흡기 면체</b>래요. 연기 속에서도 숨을 쉴 수 있게 등에 멘 공기통과 이어져 있어요. 번들거리는 유리, 코처럼 튀어나온 호흡 밸브…</p><p>어?! <b>창밖의 괴물이랑 똑같이 생겼어요!</b></p>${firemanPosterSVG()}`, 'n_fireman'); },
    booth(a, used) { if (a.flag('boothOpen')) return a.look('🚪 방송·조명실', '<p>문이 열려 있어요. 안에서 모니터 불빛이 파랗게 일렁여요.</p>');
      if (used === 'key') { a.take('key'); a.setFlag('boothOpen'); a.done('booth'); return a.toast('찰칵! 유리문이 스르륵 열렸어요.', 2200); }
      if (used && used !== 'torch') return a.wrongItem();
      a.look('🚪 방송·조명실 문', '<p>유리문 너머로 조명 콘솔과 방송 장비, CCTV 모니터 불빛이 보여요. 문은 잠겨 있어요. 열쇠 구멍 위에 ‘방송·조명실’.</p>'); },
    log(a) { a.setFlag('logSeen'); a.done('log'); a.look('📒 무대 일지', logSVG(), 'n_log'); },
    remote(a) { if (a.flag('remoteTaken')) return; a.setFlag('remoteTaken'); a.done('remote'); a.give('remote', '연무기 리모컨. 화면에 ‘PM 11:30 · FOG ON’. 강당의 연무기를 향해 쓰면 돼요.'); },
    cctv(a) { a.setFlag('cctvSeen'); a.done('cctv'); a.look('📺 CCTV 모니터', `${cctvSVG()}<p>운동장에 친구들과 쌤, 소방차! 모두 운동장 가운데로 대피했어요. 그런데 3층 복도 화면에… <b>방독면 쓴 사람들</b>이 여럿! 셔터 앞 수레를 치우고 있어요.</p>`, 'n_cctv'); },
    console(a) { if (a.flag('lightsOn')) return a.look('🎛️ 조명 콘솔', `${consoleSVG()}<p>비상 모드(무대 20 · 객석 80)로 켜져 있어요.</p>`);
      a.lock({ type: 'dial', title: '🎛️ 조명 콘솔 · 강당 불 켜기', intro: `${consoleSVG()}<p>밝기 손잡이 두 개를 맞춰 <b>지금 상황</b>에 알맞은 조명을 켜요.</p>`, wheels: [['무대 10', '무대 20', '무대 40', '무대 60', '무대 80'], ['객석 20', '객석 40', '객석 60', '객석 80', '객석 90']], answer: ['무대 20', '객석 80'], no: '지지직… 불이 들어오다 꺼졌어요. 지금은 학예회가 아니라 비상 상황! 합이 100이 되게 비를 다시 나눠 볼까요?',
        ok: '탁! 탁! 탁! 강당 천장 조명이 차례로 켜졌어요!', onSolve: () => { a.setFlag('lightsOn'); a.done('console'); setTimeout(() => a.toast('마이크 받침에 <b>빨간불</b>이 들어왔어요. 비상 방송 전원도 켜졌어요!', 3000), 1400); } }); },
    mic(a) { if (a.flag('called')) return a.look('🎙️ 비상 방송 마이크', '<p>방송을 마쳤어요. 창밖 사다리차 바구니가 강당 동쪽 창가로 올라갔어요. 내려가서 확인해 봐요!</p>');
      if (!a.flag('lightsOn')) return a.look('🎙️ 비상 방송 마이크', '<p>‘운동장·복도 비상 방송’ 단추를 눌러도 아무 반응이 없어요. 마이크 받침의 불도 꺼져 있어요. 전원이 안 들어온 것 같아요. 옆의 <b>조명 콘솔 메모</b>를 볼까요?</p>');
      if (!a.flag('fogOff')) return a.look('🎙️ 비상 방송 마이크', '<p>마이크에 대고 “아—” 해 봤더니, 스피커에서 ‘푸쉬이이—’ 연무기 소리가 더 크게 섞여 나와요. 아래 연무기를 먼저 꺼야 내 목소리가 똑똑히 들리겠어요.</p>');
      a.lock({ type: 'pick', title: '📢 운동장 비상 방송', intro: '<p>단추를 누르자 운동장 스피커가 ‘삐—’ 하고 켜졌어요. 구조를 기다리는 사람이 알려야 할 말 <b>세 가지</b>를 골라요.</p>', items: [
        { k: 'who', n: '“6학년 2반 18번이에요. 혼자 있고 다친 데는 없어요.”', e: '🙋' }, { k: 'stair', n: '“지금 연기 가득한 계단으로 뛰어 내려갈게요!”', e: '🏃' },
        { k: 'where', n: '“3층 강당 동쪽, 완강기가 있는 창가에 있을게요.”', e: '📍' }, { k: 'elev', n: '“엘리베이터를 타고 내려갈게요.”', e: '🛗' },
        { k: 'state', n: '“강당 연기는 연무기 연기였고, 불꽃이나 뜨거운 곳은 없어요.”', e: '☁️' }, { k: 'hide', n: '“무서우니까 텐트 속에 꼭꼭 숨어 있을게요.”', e: '⛺' }], need: ['who', 'where', 'state'],
        ok: '“…여기는 3층 강당입니다!” 내 목소리가 운동장에 쩌렁쩌렁!', onSolve: () => { a.setFlag('called'); a.done('mic'); setTimeout(() => a.toast('창밖 손전등 불빛들이 일제히 강당 쪽으로! 와아— 함성. 그리고 사다리차 바구니가 다시 <b>동쪽 창가</b>로 올라가는 소리가 들려요.', 4200), 1300);
          a.note('n_call', '📢 비상 방송', '<p>“6학년 2반 18번이에요. 혼자 있고 다친 데는 없어요. 3층 강당 동쪽, 완강기가 있는 창가에 있을게요. 강당 연기는 연무기 연기였고, 불꽃이나 뜨거운 곳은 없어요.”</p>'); } }); },
  },
  onFrame(dt, tt, a) { const r = a.refs; if (!r || !r.P) return; r.doorOpen = a.flag('boothOpen'); hallFrame(dt, tt, a, r); },
};

export default {
  id: 'g6-hall-3d', title: '한밤의 강당, 창밖에 뜬 방독면 괴물', emoji: '🧯', subtitle: '6학년 · 과학 · 수학 · 실과 안전', grade: 6, homeUrl: '../../',
  theme: { gold: '#ffd180', night: '#06080d', panel: 'rgba(12,14,22,.94)', box1: '#c62828', box2: '#1a2233', line: 'rgba(255,138,128,.42)' },
  story: '<p>1월 8일 금요일 밤, 별솔초 6학년의 마지막 <b>‘학교에서 하룻밤’ 캠프</b>. 3층 다목적 강당에 텐트 36동을 동그랗게 치고, 한가운데에는 LED 모닥불을 켰어요. 내일 오전에는 졸업 사진전 꾸미기와 학예회 무대 리허설이 있어요.</p><p>밤 10시, 불 끄고 하는 담력 체험 ‘숨바꼭질’. 담임 윤봄 쌤이 으스스한 이야기를 했어요. “우리 6학년은 36명인데… 2층 관람석엔 밤마다 <b>서른일곱 번째 아이</b>가 서서 강당을 내려다본대.”</p><p>나는 술래 이든이 못 들어오게 체육 창고 문 안쪽에 자물쇠까지 걸고 매트 더미 속에 숨었는데… 그만 깜빡 잠들어 버렸어요. 눈을 뜨니 밤 11시 52분. 문틈으로 <b>하얀 연기</b>가 스며들고 빨간 불빛이 번쩍여요. 친구들 목소리는 하나도 들리지 않아요.</p>',
  winText: '<p>완강기를 <b>걸고, 던지고, 조이고</b>, 창틀에 걸터앉아 벽을 짚으며 천천히 내려왔어요. 눈 쌓인 화단 앞에서 방독면 괴물이 두 팔로 나를 받아 줬지요.</p><p>창밖의 <b>방독면 괴물</b>은 사다리차 바구니에서 나를 찾던 <b>소방관</b>이었어요(공기 호흡기 면체). 강당의 하얀 연기는 불이 아니라 학예회 <b>연무기</b>의 안개였고, 천장의 연기 감지기가 그걸 연기로 알아차려 경보가 울렸던 거예요. 타이머를 ‘오후’ 11시 30분에 잘못 맞춘 사람은… <b>윤봄 쌤</b>!</p><p>관람석의 <b>서른일곱 번째 아이</b>는 쌤이 담력 체험용으로 세워 둔 <b>소방관 등신대</b>. 그리고 운동장 친구들이 본 ‘창가에서 움직이던 불빛 유령’은 헤드랜턴을 켜고 돌아다닌 나였대요.</p><p>연기 속으로 뛰어들지 않고, 방송으로 위치를 알리고, 완강기를 바르게 쓴 나. 소방관님이 내 패딩에 ‘꼬마 안전 지킴이’ 배지를 달아 줬어요.</p>',
  titles: ['🧯 꼬마 안전 지킴이', '🔥 연소 탐정', '📢 비상 방송 아나운서', '🪢 완강기 달인'],
  items: {
    torch: { n: '헤드랜턴', e: '🔦', d: '캠프 가방 속 머리에 쓰는 손전등. 골라 들면 앞을 비춰요.' },
    pole: { n: '운동회 깃발 장대', e: '🎌', d: '2 m 대나무 장대. 끝이 밋밋해요.' },
    hanger: { n: '철사 옷걸이', e: '🪝', d: '‘구름’ 의상이 걸려 있던 철사 옷걸이. 끝이 갈고리 모양.' },
    hook: { n: '갈고리 장대', e: '🎣', d: '장대 끝에 옷걸이 갈고리를 깃발 끈으로 꽁꽁! 높은 곳의 물건을 걸어 내릴 수 있어요.' },
    key: { n: '방송실 열쇠', e: '🔑', d: '노란 열쇠고리에 ‘방송·조명실’.' },
    remote: { n: '연무기 리모컨', e: '📟', d: '화면: PM 11:30 · FOG ON. ‘타이머 다시 맞추기’ 단추가 있어요.' },
  },
  combos: [
    ['pole', 'hanger', 'hook', '장대 끝에 옷걸이 갈고리를 대고 깃발 끈으로 꽁꽁 묶었어요. 갈고리 장대 완성!'],
  ],
  rooms: [room1, room2, room3],
};
