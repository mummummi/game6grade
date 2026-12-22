/* 6학년 「발사 전야, 로켓의 속삭임」 — 방 3개 (위성 점검실 → 에어 샤워 → 로켓 조립동(허브) ↔ 2층 1호 기념 통제실, 위성 점검실도 다시 오갈 수 있어요 → 이송차를 타고 발사대로 롤아웃, 아침 7시 발사)
   내일 아침 7시 누리별 7호 발사. 꼭대기에는 우리 반 큐브위성 ‘꿈별이’. 발사 전야 캠프 밤 12시, 기념품 무전기(7번 채널)에서 “쉬이이… 아직… 아니야…”
   “30년 전 1호 로켓이 실패하던 밤에도 같은 속삭임이 들렸대. 로켓 유령이야.” 위성 점검실에 들어간 순간 ‘발사 전 봉인 모드’로 문이 모두 잠겨요.
   위성 점검실(클린룸 11×16 m, 높이 5 m, 동쪽 관찰창 너머 조립동):
     화이트보드 + 운송 상자 길이 스티커 → 운송 상자(number 2700 = 직육면체 겉넓이 30·20·15) → 연구원 출입 카드 + 쪽지
     공구 벽(빈자리: 우주용 토크 렌치 → 진공 시험 중) · 체임버 시험 기록판 → 진공 체임버(dial ▲ 커져요 ▼ 작아져요 ▼ 작아져요: 압력·온도와 기체 부피) → 우주용 토크 렌치
     꿈별이 쌍둥이(REMOVE BEFORE FLIGHT 리본) → 시험용 건전지 · 점검 콘솔(2단 헬륨 감시 센서 연결 끊김) · 카드 → 에어 샤워
   로켓 조립동(26×44 m, 높이 24 m. 누리별 7호가 이송차 위에 누워 있고 엔진은 남쪽 큰 문 쪽):
     작업 쪽지(P→벽 프로그램: 반복 2번 ↑, 반복 4번 ←, 반복 3번 ↓) → 크레인 조종판(dir: 거꾸로 되돌아가기 ↑↑↑→→→→↓↓) → 천장 크레인이 컨테이너를 P로 옮겨요
     P 자리 컨테이너 → 초음파 탐지기(빈) + 누설 검지액, 탐지기 + 건전지 = 초음파 누설 탐지기(들고 다니면 소리 막대)
     헬륨 배관 이음매 ①~④ → 검지액을 뿌리면 ③에서만 거품 → 토크 렌치로 조이기(헬륨 멈춤) · 낡은 마이크 상자(1호 팀 1996, CH 7)
     2층 계단 문(number 942 = 지름 40 cm 원 − 지름 20 cm 원, 원의 넓이) → 1호 기념 통제실
   1호 기념 통제실(9×18 m, 2층. 서쪽 창으로 조립동, 남쪽 큰 창으로 바다 건너 발사대와 겨울 별자리):
     청음 경보 녹음기(유령 목소리의 정체) · 타자기(1호 실패 보고서) · 1호 팀 사진 · 별자리 판 + 남쪽 하늘 → 유물 진열장(pick 오리온·황소·쌍둥이·큰개) → 1호 발사 열쇠
     무전 중계기 + 무전기(헬륨을 막은 뒤) → 보고(match) → 서누리 센터장 → 감독 콘솔 열쇠 구멍 + 1호 발사 열쇠 → 조립동 큰 문이 열려요
   탈출: 이송차 운전칸에 타고 큰 문을 지나 새벽 바닷길 72 m → 발사대에서 유압 기둥이 로켓을 세워요 → 세 시간 뒤 관람대에서 발사, 꿈별이 첫 신호
   반전 ① 유령의 ‘쉬이이’ = 2단 헬륨 배관에서 헬륨이 새는 소리 ② ‘아직 아니야’ = 1호 실패 뒤 1호 팀이 단 청음 경보 장치(30년 전 녹음)
   ③ 그 목소리의 주인 = 지금의 센터장 서누리. 1호를 멈춘 바로 그 고장이 7호에서 다시 일어나려던 것을 경보가 알려 줬어요
   교과: 수학(직육면체의 겉넓이, 원의 넓이) · 과학(압력·온도와 기체의 부피, 계절별 별자리, 지구의 자전) · 실과(반복 구조의 프로그램, 거꾸로 되짚기) */
const TXT = (g, s, x, y, size, col = '#333', al = 'center') => { g.font = `${size}px Jua, sans-serif`; if (g.measureText && g.canvas) { const mw = g.canvas.width * .94; let z = size; while (z > 8 && g.measureText(s).width > mw) { z -= 2; g.font = `${z}px Jua, sans-serif`; } } g.fillStyle = col; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const label = (c, w, h, text, bg, fg, size) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(512, Math.round(512 * h / w), (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); TXT(g, text, W / 2, H / 2, size * 2, fg); }) }));
const screen = (c, w, h, pw, ph, draw, extra = {}) => new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), new c.THREE.MeshBasicMaterial({ map: c.ctex(pw, ph, draw), ...extra }));
const plane = (c, w, h, m, x, y, z, ry = 0) => { const p = new c.THREE.Mesh(new c.THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.y = ry; return p; };
const sm = (e, t0, t1) => { const u = Math.min(1, Math.max(0, (e - t0) / (t1 - t0))); return u * u * (3 - 2 * u); };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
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
/* ===================== A31 공통: 좌표 · 그림(텍스처) · 모형 ===================== */
/* 조립동(방 2) 좌표가 기준이에요. 북쪽 −z, 남쪽 +z(큰 문), 동쪽 +x, 서쪽 −x.
   위성 점검실(방 1)은 조립동 서쪽 별관(조립동 x −24~−13, z −20~−4), 방 좌표 = (x + 18.5, z + 12).
   1호 기념 통제실(방 3)은 조립동 동쪽 별관 2층(x 13~22, z 2~20, 바닥 높이 6 m), 방 좌표 = (x − 17.5, y − 6, z − 11).
   로켓은 x = 0에 누워 있고 엔진(노즐)은 남쪽 큰 문 쪽, 페어링(머리)은 북쪽. 발사대는 큰 문 남쪽 z = 88. */
const RY = 3.4, RR = 1.5;                 // 로켓 축 높이, 반지름
const PIV = { y: 1.9, z: 16.8 };          // 세우는 틀(이렉터) 회전축: 로켓 꽁무니 아래
const PAD_Z = 88;                          // 발사대 받침(로켓 꽁무니가 멈추는 곳)
const R1O = { x: 18.5, z: 12 }, R3O = { x: -17.5, y: -7, z: -11 };
const GRIDX = [-11.3, -6.5, 0, 6.5, 10.8], GRIDZ = [-20, -12.5, -4, 6.5, 13, 20];   // 크레인 지도 칸 → 실제 좌표
const CONT0 = { x: -11.3, z: 6.5 }, CONTP = { x: 10.8, z: -4 };
const JOINT_Z = [10.6, 8.0, 5.2, 2.6];     // 헬륨 배관 이음매 ①~④ (서쪽 벽)
const LEAK = 2;                             // ③번 이음매가 새요(0부터)
const CRANE_PATH = ['up', 'up', 'up', 'right', 'right', 'right', 'right', 'down', 'down'];

/* ---------- 그림 ---------- */
function epoxyTex(c, rep) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#dfe5e6'; g.fillRect(0, 0, w, h); SEED = 3101; for (let i = 0; i < 1800; i++) { const v = rr(); g.fillStyle = v < .5 ? 'rgba(150,160,165,.35)' : 'rgba(255,255,255,.5)'; g.fillRect(rr() * w, rr() * h, 1 + rr() * 2, 1 + rr() * 2); } g.strokeStyle = 'rgba(120,135,140,.35)'; g.lineWidth = 2; g.strokeRect(0, 0, w, h); }, rep); }
function cleanWallTex(c, rep) { return c.ctex(256, 512, (g, w, h) => { g.fillStyle = '#f2f5f7'; g.fillRect(0, 0, w, h); g.fillStyle = '#d9e1e6'; g.fillRect(0, 0, 3, h); g.fillRect(w - 3, 0, 3, h); g.fillStyle = '#1f6fb2'; g.fillRect(0, h * .84, w, h * .03); g.fillStyle = '#c7d0d6'; g.fillRect(0, h * .9, w, h * .1); for (let i = 0; i < 6; i++) { g.fillStyle = '#b0bcc4'; g.beginPath(); g.arc(w / 2, 20 + i * 90, 3, 0, 7); g.fill(); } }, rep); }
function ffuTex(c, rep) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#c9d3da'; g.fillRect(0, 0, w, h); g.fillStyle = '#eef6ff'; g.fillRect(14, 14, w - 28, h - 28); g.strokeStyle = 'rgba(160,180,195,.6)'; g.lineWidth = 1; for (let x = 20; x < w - 14; x += 8) { g.beginPath(); g.moveTo(x, 14); g.lineTo(x, h - 14); g.stroke(); } g.fillStyle = '#9fb0bb'; g.fillRect(0, 0, w, 6); g.fillRect(0, 0, 6, h); }, rep); }
function hallWallTex(c, rep, base = [126, 140, 156]) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = `rgb(${base})`; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 32) { g.fillStyle = `rgba(${shade(base, 22)},.9)`; g.fillRect(x, 0, 16, h); g.fillStyle = `rgba(${shade(base, -30)},.6)`; g.fillRect(x + 15, 0, 2, h); } g.fillStyle = `rgba(${shade(base, -45)},.7)`; g.fillRect(0, h - 3, w, 3); }, rep); }
function hallFloorTex(c) { return c.ctex(1024, 2048, (g, w, h) => { g.fillStyle = '#8d9399'; g.fillRect(0, 0, w, h); SEED = 3111; for (let i = 0; i < 9000; i++) { const v = 120 + rr() * 50 | 0; g.fillStyle = `rgba(${v},${v + 4},${v + 8},.35)`; g.fillRect(rr() * w, rr() * h, 2 + rr() * 3, 2 + rr() * 3); }
  const X = x => (x + 13) / 26 * w, Z = z => (z + 22) / 44 * h;
  g.strokeStyle = 'rgba(70,74,80,.5)'; g.lineWidth = 2; for (let x = -13; x <= 13; x += 2) { g.beginPath(); g.moveTo(X(x), 0); g.lineTo(X(x), h); g.stroke(); } for (let z = -22; z <= 22; z += 2) { g.beginPath(); g.moveTo(0, Z(z)); g.lineTo(w, Z(z)); g.stroke(); }
  g.fillStyle = '#f2c230'; for (const x of [-4.2, 4.2]) g.fillRect(X(x) - 5, Z(-19), 10, Z(22) - Z(-19));   // 노란 안전선
  g.fillStyle = '#5b5f63'; for (const x of [-2.2, 2.2]) g.fillRect(X(x) - 9, 0, 18, h);                  // 레일 홈
  /* P 자리 */ g.strokeStyle = '#f2c230'; g.lineWidth = 8; g.setLineDash([24, 14]); g.strokeRect(X(9.4), Z(-6.3), X(12.6) - X(9.4), Z(-1.7) - Z(-6.3)); g.setLineDash([]); g.save(); g.translate(X(11.0), Z(-4)); g.fillStyle = 'rgba(242,194,48,.85)'; g.font = 'bold 150px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('P', 0, 0); g.restore();
  /* 컨테이너 자리 */ g.strokeStyle = 'rgba(242,194,48,.7)'; g.lineWidth = 5; g.strokeRect(X(-12.6), Z(4.4), X(-9.9) - X(-12.6), Z(8.6) - Z(4.4));
  g.fillStyle = 'rgba(30,30,30,.25)'; for (let i = 0; i < 40; i++) { g.beginPath(); g.ellipse(X(-1 + rr() * 2), Z(-15 + rr() * 30), 20 + rr() * 30, 8 + rr() * 10, 0, 0, 7); g.fill(); }
}); }
function hazardTex(c, rep) { return c.ctex(128, 128, (g, w, h) => { g.fillStyle = '#f5c518'; g.fillRect(0, 0, w, h); g.fillStyle = '#1b1b1b'; for (let i = -2; i < 4; i++) { g.beginPath(); g.moveTo(i * 48, h); g.lineTo(i * 48 + 24, h); g.lineTo(i * 48 + 24 + h, 0); g.lineTo(i * 48 + h, 0); g.closePath(); g.fill(); } }, rep); }
function rocketBodyTex(c) { return c.ctex(1024, 2048, (g, w, h) => {
  /* v: 캔버스 위 = 로켓 머리 쪽(3단 끝), 아래 = 꽁무니. 몸통 길이 24.5 m */
  const Lz = 24.5, Y = m => (1 - m / Lz) * h;   // m = 꽁무니에서 잰 거리
  g.fillStyle = '#f4f6f8'; g.fillRect(0, 0, w, h); SEED = 3121; for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(200,206,214,${.15 + rr() * .2})`; g.fillRect(rr() * w, rr() * h, 1 + rr() * 3, 1); }
  g.fillStyle = '#c9ced6'; for (const m of [13.5, 21.0]) g.fillRect(0, Y(m) - 6, w, 12);       // 단 사이 이음
  g.fillStyle = '#1d2733'; g.fillRect(0, Y(13.5) - 40, w, 34); g.fillRect(0, Y(21.0) - 30, w, 24);
  g.fillStyle = '#1565c0'; g.fillRect(0, Y(1.2), w, 30);
  for (const u of [.25, .75]) { const cx = u * w, RT = u < .5 ? -Math.PI / 2 : Math.PI / 2;  /* 서쪽 면(u .75)은 반대로 돌려야 바로 읽혀요 */
    g.save(); g.translate(cx, Y(6.6)); g.rotate(RT); g.fillStyle = '#0d47a1'; g.font = 'bold 110px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('누리별 7호', 0, 0); g.restore();
    /* 태극기 */ const fy = Y(17.4), fx = cx; g.save(); g.translate(fx, fy); g.rotate(RT); g.fillStyle = '#fff'; g.fillRect(-90, -60, 180, 120); g.strokeStyle = '#ccd'; g.lineWidth = 2; g.strokeRect(-90, -60, 180, 120); g.fillStyle = '#cd2e3a'; g.beginPath(); g.arc(0, 0, 30, Math.PI, 0); g.fill(); g.fillStyle = '#0047a0'; g.beginPath(); g.arc(0, 0, 30, 0, Math.PI); g.fill(); g.fillStyle = '#cd2e3a'; g.beginPath(); g.arc(-15, 0, 15, 0, Math.PI * 2); g.fill(); g.fillStyle = '#0047a0'; g.beginPath(); g.arc(15, 0, 15, 0, Math.PI * 2); g.fill(); g.fillStyle = '#111'; for (const [x, y] of [[-62, -38], [62, 38], [-62, 38], [62, -38]]) for (let k = 0; k < 3; k++) g.fillRect(x - 14, y - 10 + k * 8, 28, 5); g.restore();
    g.save(); g.translate(cx, Y(11.2)); g.rotate(RT); g.fillStyle = '#263238'; g.font = 'bold 56px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('대한민국', 0, 0); g.restore(); }
  g.fillStyle = '#9aa3ad'; for (let i = 0; i < 4; i++) g.fillRect(i * w / 4 + w / 8 - 3, Y(13.0), 6, Y(1.6) - Y(13.0));   // 케이블 덮개
}); }
function concreteTex(c, rep, base = [150, 150, 146]) { return noiseTex(c, rep, base, 16, 2600, 3); }
function seaTex(c, rep) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#0c2236'; g.fillRect(0, 0, w, h); SEED = 3131; for (let i = 0; i < 260; i++) { g.strokeStyle = `rgba(${120 + rr() * 80 | 0},${160 + rr() * 60 | 0},220,${.12 + rr() * .18})`; g.lineWidth = 1 + rr() * 1.5; const x = rr() * w, y = rr() * h, L = 8 + rr() * 22; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + L / 2, y - 2, x + L, y); g.stroke(); } }, rep); }
function woodPanelTex(c, rep) { return plankTex(c, rep, [120, 78, 44], { vert: true, n: 6, noJoint: true }); }
function carpetTex(c, rep) { return c.ctex(128, 128, (g, w, h) => { g.fillStyle = '#9a4b23'; g.fillRect(0, 0, w, h); SEED = 3141; for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(${150 + rr() * 60 | 0},${70 + rr() * 30 | 0},${30 + rr() * 20 | 0},.5)`; g.fillRect(rr() * w, rr() * h, 1.5, 1.5); } g.strokeStyle = 'rgba(80,35,15,.35)'; g.lineWidth = 3; for (let i = 0; i < w; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 16, h); g.stroke(); } }, rep); }

/* ---------- 밤하늘: 별·겨울 별자리 (방향 → 하늘 구 uv) ---------- */
/* 방위각 A(북 0°, 동 90°, 남 180°), 고도 h. 하늘 구(SphereGeometry)의 uv 공식에 맞춰 캔버스 위치를 구해요. */
function skyUV(A, hdeg) { const a = A * Math.PI / 180, hh = hdeg * Math.PI / 180; const dx = Math.sin(a) * Math.cos(hh), dz = -Math.cos(a) * Math.cos(hh); let u = Math.atan2(dz, -dx) / (2 * Math.PI); if (u < 0) u += 1; return [u, (Math.PI / 2 - hh) / Math.PI]; }
/* 별자리: [이름, 중심 방위, 중심 고도, [[x(오른쪽=서쪽 °), y(위 °), 밝기]], 선 [[i,j]]] — 남쪽을 보고 선 모습 */
const CONST = {
  orion: [185, 47, [[-4.7, 8.6, 1], [2.7, 7.5, .8], [1, .9, .75], [0, 0, .75], [-1.3, -.7, .75], [-3, -8.5, .7], [5.5, -7, 1], [.2, 11, .5]], [[0, 7], [7, 1], [0, 4], [1, 2], [2, 3], [3, 4], [4, 5], [2, 6], [5, 6]]],
  taurus: [205, 64, [[0, 0, .95], [-2.5, 2.7, .55], [1.3, -.9, .5], [.9, 1, .5], [-2.4, -.6, .5], [-12.5, 12, .7], [-15, 4.6, .55], [11, 7.5, .7], [11.6, 8, .45], [10.6, 7, .45]], [[0, 1], [0, 2], [2, 3], [3, 1], [1, 5], [0, 4], [4, 6]]],
  gemini: [140, 62, [[0, 0, .85], [-2.2, -3.9, .9], [6.3, -6.8, .55], [3.8, -9.8, .45], [9.8, -15.5, .75], [2.9, -15.5, .55], [12.5, -9.4, .45]], [[0, 1], [0, 2], [2, 3], [2, 6], [1, 5], [5, 4]]],
  canis: [160, 22, [[0, 0, 1], [5, -1.2, .65], [-3, -12.3, .75], [-5.2, -9.7, .7], [-8.6, -12.6, .6], [-2.5, -6.5, .4]], [[1, 0], [0, 5], [5, 3], [3, 2], [3, 4]]],
};
function nightSkyTex(c, o = {}) { return c.ctex(4096, 2048, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, o.top || '#02040c'); gr.addColorStop(.38, o.mid || '#07112a'); gr.addColorStop(.5, o.hor || '#173052'); gr.addColorStop(.52, o.low || '#0b1626'); gr.addColorStop(1, '#05080e'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  SEED = 3151; for (let i = 0; i < 3800; i++) { const y = Math.pow(rr(), 1.25) * h * .5, x = rr() * w; const b = rr(); g.fillStyle = `rgba(${215 + rr() * 40 | 0},${220 + rr() * 35 | 0},255,${.25 + b * .55})`; const s = b > .93 ? 2.2 : b > .7 ? 1.4 : 1; g.fillRect(x, y, s, s); }
  /* 은하수 띠: 작은 캔버스에 그려 흐리게 키워 붙여요(얼룩덜룩하지 않게) */ { const mw = document.createElement('canvas'); mw.width = 512; mw.height = 256; const q = mw.getContext('2d'); q.fillStyle = 'rgba(190,200,255,.18)'; for (let i = 0; i < 700; i++) { const t = rr(); const [u, v] = skyUV(60 + t * 260, 8 + Math.sin(t * Math.PI) * 60 + (rr() - .5) * 10); q.beginPath(); q.ellipse(u * 512, v * 256, 3 + rr() * 6, 2 + rr() * 3, rr() * 3, 0, 7); q.fill(); } g.save(); g.globalAlpha = .55; g.filter = 'blur(10px)'; g.drawImage(mw, 0, 0, w, h); g.restore(); }
  /* 별자리 */ for (const k in CONST) { const [A0, h0, st, ln] = CONST[k]; const P = st.map(([x, y, b]) => { const hh = h0 + y, A = A0 - x / Math.cos(hh * Math.PI / 180); const [u, v] = skyUV(A, hh); return [u * w, v * h, b]; });
    g.strokeStyle = 'rgba(150,190,255,.32)'; g.lineWidth = 2.2; for (const [i, j] of ln) { if (Math.abs(P[i][0] - P[j][0]) > w / 2) continue; g.beginPath(); g.moveTo(P[i][0], P[i][1]); g.lineTo(P[j][0], P[j][1]); g.stroke(); }
    for (const [x, y, b] of P) { const r = 3 + b * 7; const rg = g.createRadialGradient(x, y, 0, x, y, r * 2.4); rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(.3, `rgba(${k === 'orion' && b === 1 && x < 0 ? '255,200,150' : '220,235,255'},.9)`); rg.addColorStop(1, 'rgba(180,200,255,0)'); g.fillStyle = rg; g.beginPath(); g.arc(x, y, r * 2.4, 0, 7); g.fill(); } }
  /* 달(그믐 가까운 가느다란 달은 없음) · 동쪽 새벽빛(o.dawn) */
  if (o.dawn) { const [u] = skyUV(110, 0); const rg = g.createRadialGradient(u * w, h * .5, 10, u * w, h * .5, w * .22); rg.addColorStop(0, o.dawn); rg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = rg; g.fillRect(0, 0, w, h * .52); }
}); }
function dawnSkyTex(c) { return c.ctex(2048, 1024, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3f6fb8'); gr.addColorStop(.3, '#7fa8de'); gr.addColorStop(.46, '#f6c7a1'); gr.addColorStop(.5, '#ffb070'); gr.addColorStop(.52, '#9a8a8a'); gr.addColorStop(1, '#2c3540'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const [u] = skyUV(118, 0); const rg = g.createRadialGradient(u * w, h * .49, 4, u * w, h * .49, w * .2); rg.addColorStop(0, 'rgba(255,250,220,1)'); rg.addColorStop(.06, 'rgba(255,220,150,.95)'); rg.addColorStop(.4, 'rgba(255,170,110,.35)'); rg.addColorStop(1, 'rgba(255,170,110,0)'); g.fillStyle = rg; g.fillRect(0, 0, w, h * .55);
  SEED = 3161; /* 구름은 지평선 가까이에만(높이 올려다볼 때 동그란 줄무늬가 생기지 않게) */ for (let i = 0; i < 46; i++) { const x = rr() * w, y = h * (.395 + rr() * .085); g.fillStyle = `rgba(255,${228 + rr() * 20 | 0},${215 + rr() * 25 | 0},${.3 + rr() * .3})`; g.beginPath(); g.ellipse(x, y, 40 + rr() * 120, 3 + rr() * 6, 0, 0, 7); g.fill(); }
}); }

/* ---------- 로켓 + 세우는 틀(이렉터). 원점 = 회전축(꽁무니 아래), 로켓은 −z 쪽으로 누워요 ---------- */
function rocketErector(c, lite) {
  const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const R = {}; const rk = new THREE.Group(); g.add(rk); R.rk = rk;
  const ax = RY - PIV.y; const zA = 16 - PIV.z;                       // 노즐 끝 로컬 z
  const zBody0 = zA - 1.5, zBody1 = zBody0 - 24.5, zF1 = zBody1 - 6;   // 몸통 끝, 페어링 끝
  const body = new THREE.Mesh(new THREE.CylinderGeometry(RR, RR, 24.5, lite ? 24 : 40, 1, true), M(0xffffff, { r: .45, map: rocketBodyTex(c) }));
  body.rotation.x = -Math.PI / 2; body.position.set(0, ax, (zBody0 + zBody1) / 2); rk.add(body);
  /* 꽁무니 판 + 노즐 4개 */
  const bp = cyl(RR, RR * .96, .25, M(0x37474f, { r: .5, m: .4 }), 32); bp.rotation.x = Math.PI / 2; bp.position.set(0, ax, zBody0 + .12); rk.add(bp);
  const nz = M(0x4a4f57, { r: .35, m: .6 }), nzIn = M(0x1a1c20, { r: .8, side: THREE.DoubleSide });
  for (const [x, y] of [[-.6, -.6], [.6, -.6], [-.6, .6], [.6, .6]]) { const n = new THREE.Mesh(new THREE.CylinderGeometry(.22, .52, 1.4, 20, 1, true), nz); n.rotation.x = -Math.PI / 2; n.position.set(x, ax + y, zA + .7 - .05); rk.add(n); const n2 = new THREE.Mesh(new THREE.CylinderGeometry(.21, .5, 1.38, 20, 1, true), nzIn); n2.rotation.x = -Math.PI / 2; n2.position.copy(n.position); rk.add(n2); rk.add(at(cyl(.24, .24, .3, M(0x8d6e63, { m: .5, r: .4 }), 12), x, ax + y, zBody0 + .3)).children; }
  R.nozzleZ = zA;
  /* 페어링(뾰족한 머리) */
  const pts = []; for (let i = 0; i <= 24; i++) { const t = i / 24; const r = RR * Math.sqrt(Math.max(0, 1 - Math.pow(t, 1.9))) * (1 - .04 * t); pts.push(new THREE.Vector2(Math.max(.02, r), t * 6)); }
  const fm = M(0xf7f8fa, { r: .4 }); const fr = new THREE.Mesh(new THREE.LatheGeometry(pts, lite ? 24 : 40), fm); fr.rotation.x = -Math.PI / 2; fr.position.set(0, ax, zBody1); rk.add(fr);
  const seam = new THREE.Mesh(new THREE.TorusGeometry(RR + .005, .03, 6, 40), M(0x9aa3ad, { r: .5 })); seam.position.set(0, ax, zBody1); rk.add(seam);
  /* 페어링 점검 창(꿈별이가 보여요) */
  const win = new THREE.Group(); win.position.set(-RR * .97, ax + .1, zBody1 - 1.6); win.rotation.y = -Math.PI / 2; rk.add(win);
  win.add(at(box(.62, .62, .05, M(0x90a4ae, { m: .5, r: .35 })), 0, 0, 0)); win.add(at(new THREE.Mesh(new THREE.CircleGeometry(.24, 24), new THREE.MeshBasicMaterial({ map: c.ctex(128, 128, (q, w, h) => { q.fillStyle = '#0b1220'; q.fillRect(0, 0, w, h); q.fillStyle = '#d4a017'; q.fillRect(38, 34, 52, 60); q.fillStyle = '#1a237e'; for (let i = 0; i < 3; i++) q.fillRect(42, 40 + i * 18, 44, 14); q.fillStyle = '#ff5252'; q.fillRect(88, 60, 26, 6); }) })), 0, 0, .03));
  R.fairWin = win;
  /* 2단 연결 장치(엄빌리컬) — 서쪽(−x) 옆구리 */
  const um = new THREE.Group(); um.position.set(-RR - .05, ax - .5, (-2.5) - PIV.z); rk.add(um); um.add(at(box(.18, .9, 1.2, M(0x546e7a, { r: .5, m: .4 })), 0, 0, 0)); for (let i = 0; i < 3; i++) um.add(at(cyl(.07, .07, .3, M(0xffb300, { r: .4 }), 8), -.2, -.25 + i * .25, 0)).children; um.children.slice(1).forEach(o => o.rotation.z = Math.PI / 2);
  /* 세우는 틀: 굵은 철골 두 줄 + 가로대 + 고정 고리 */
  const ym = M(0xf2b705, { r: .55, m: .25 }), dk = M(0x3b3f45, { r: .6, m: .4 });
  const L = -zF1 + .5; for (const x of [-1.05, 1.05]) { g.add(at(box(.36, .5, L, ym), x, .1, -L / 2 + .6)); }
  for (let z = .2; z > zF1; z -= 2.4) { g.add(at(box(2.5, .18, .18, ym), 0, .1, z)); if (!lite) { const d = rod(c, [-1.05, .1, z], [1.05, .1, z - 2.4], .06, ym, 6); g.add(d); } }
  for (const z of [zBody0 - 1, zBody0 - 9, zBody0 - 16, zBody0 - 23, zBody1 - 2.5]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(RR + .12, .1, 6, 30, Math.PI), ym); ring.rotation.z = Math.PI; ring.position.set(0, ax, z); g.add(ring); for (const x of [-1.05, 1.05]) g.add(at(box(.2, ax - .15, .2, ym), x * 1.1, (ax + .25) / 2, z)); }
  g.add(at(cyl(.32, .32, 3.0, dk, 16), 0, 0, .25)).children; g.children[g.children.length - 1].rotation.z = Math.PI / 2;
  R.ramAnchor = [0, .2, zBody0 - 12];
  return { g, R, zF1 };
}
/* 이송차: 원점 = 조립동 바닥 (0,0,0), 남쪽(+z)으로 달려요. 운전칸은 남동쪽 앞 귀퉁이 */
function transporter(c, lite) {
  const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const R = {};
  const bm = M(0x2f3a45, { r: .6, m: .35 }), ym = M(0xf2b705, { r: .55, m: .25 }), wh = M(0x1c1d20, { r: .8 }), hz = M(0xffffff, { map: hazardTex(c, [10, 1]) });
  const tm = c.MD && c.MD('transporter'); if (tm) { g.add(c.byName(tm, 'tbed')); const ax = c.byName(tm, 'taxle'); for (let z = -16.5; z <= 16.5; z += 3) for (const x of [-2.2, 2.2]) { const a = ax.clone(); a.position.set(x, 0, z); g.add(a); } } else {
  g.add(at(box(6, .55, 34.6, bm), 0, 1.12, -.1)); g.add(at(box(6.04, .14, 34.64, hz), 0, 1.33, -.1));
  for (let z = -16.5; z <= 16.5; z += 3) for (const x of [-2.2, 2.2]) { const b = at(box(.9, .6, 2.2, ym), x, .62, z); g.add(b); if (!lite) for (const dz of [-.6, .6]) { const w = cyl(.32, .32, .22, wh, 14); w.rotation.z = Math.PI / 2; w.position.set(x + (x < 0 ? -.5 : .5), .34, z + dz); g.add(w); } }
  /* 유압 기둥 받침 */ for (const x of [-1.8, 1.8]) g.add(at(box(.6, .5, .9, M(0x37474f, { m: .4 })), x, 1.6, 4.5));
  }
  /* 운전칸 */
  const cab = new THREE.Group(); cab.position.set(2.1, 1.4, 18.6); g.add(cab); R.cab = cab;
  const cm = M(0xf2b705, { r: .5, m: .2 }), gl = new THREE.MeshStandardMaterial({ color: 0xaad4ff, roughness: .05, metalness: .1, transparent: true, opacity: .16, depthWrite: false, side: THREE.DoubleSide });
  if (tm) cab.add(c.byName(tm, 'tcab')); else {
  cab.add(at(box(2.6, .25, 2.6, cm), 0, .12, 0)); cab.add(at(box(2.7, .22, 2.7, cm), 0, 2.45, 0));
  for (const [x, z] of [[-1.25, -1.25], [1.25, -1.25], [-1.25, 1.25], [1.25, 1.25]]) cab.add(at(box(.12, 2.3, .12, cm), x, 1.3, z));
  cab.add(at(box(2.5, .7, .06, cm), 0, .55, 1.27)); cab.add(at(box(2.5, .7, .06, cm), 0, .55, -1.27)); cab.add(at(box(.06, .7, 2.5, cm), 1.27, .55, 0)); cab.add(at(box(.06, .7, 2.5, cm), -1.27, .55, 0)); }
  for (const [w, x, z, ry] of [[2.5, 0, 1.27, 0], [2.5, 0, -1.27, 0], [2.5, 1.27, 0, Math.PI / 2], [2.5, -1.27, 0, Math.PI / 2]]) { const p = plane(c, w, 1.45, gl, x, 1.62, z, ry); p.renderOrder = 3; cab.add(p); }
  const dash = at(box(2.2, .35, .5, M(0x263238, { r: .5 })), 0, .95, 1.0); dash.rotation.x = -.35; cab.add(dash);
  R.dashScr = screen(c, .7, .26, 256, 96, (q, w, h) => { q.fillStyle = '#04140a'; q.fillRect(0, 0, w, h); TXT(q, '이송 준비', w / 2, 30, 26, '#7CFF8A'); TXT(q, '속도 0 km/h', w / 2, 70, 22, '#7CFF8A'); }); R.dashScr.position.set(.4, 1.16, .88); R.dashScr.rotation.set(-1.0, Math.PI, 0); cab.add(R.dashScr);
  const seat = at(box(.55, .12, .55, M(0x37474f)), -.4, .55, -.2); cab.add(seat); cab.add(at(box(.55, .6, .1, M(0x37474f)), -.4, .85, -.48));
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(.17, .025, 6, 18), M(0x111111)); wheel.position.set(-.4, 1.25, .75); wheel.rotation.x = -.6; cab.add(wheel);
  R.beacon = at(cyl(.12, .12, .18, M(0xff9800, { e: 0xff6d00, ei: 1.4 }), 12), .8, 2.65, .8); cab.add(R.beacon);
  const lab = label(c, 2.2, .34, '이송차 운전칸', '#f2b705', '#1b1b1b', 20); lab.position.set(1.36, 2.12, 0); lab.rotation.y = Math.PI / 2; cab.add(lab);
  /* 앞 전조등 */ for (const x of [-.8, .8]) cab.add(at(cyl(.14, .14, .08, M(0xffffff, { e: 0xfff4d6, ei: 1.5 }), 12), x, .45, 1.32)).children;
  cab.children.slice(-2).forEach(o => o.rotation.x = Math.PI / 2);
  return { g, R };
}
/* 유압 기둥(세울 때 늘어나요) */
function ramSet(c) { const { THREE, M } = c; const g = new THREE.Group(); const a = M(0x90a4ae, { r: .3, m: .7 }), b = M(0x37474f, { r: .5, m: .4 }); const L = []; for (const x of [-1.8, 1.8]) { const o = new THREE.Mesh(new THREE.CylinderGeometry(.24, .24, 1, 12), b), i = new THREE.Mesh(new THREE.CylinderGeometry(.15, .15, 1, 10), a); g.add(o, i); L.push({ x, o, i }); } return { g, L }; }
function ramUpdate(THREE, rs, base, tip) { for (const r of rs.L) { const A = new THREE.Vector3(r.x + base.x, base.y, base.z), B = new THREE.Vector3(r.x + tip.x, tip.y, tip.z); const d = B.clone().sub(A), len = d.length(); const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()); const lo = Math.min(len, 4.5); r.o.scale.set(1, lo * .55, 1); r.o.position.copy(A).addScaledVector(d, lo * .55 / len / 2); r.o.quaternion.copy(q); r.i.scale.set(1, len, 1); r.i.position.copy(A).addScaledVector(d, .5); r.i.quaternion.copy(q); } }

/* 천장 크레인: bridge(다리)는 z로, trolley(대차)는 x로 움직여요 */
function overheadCrane(c) {
  const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const R = {}; const ym = M(0xf2b705, { r: .55, m: .25 }), dk = M(0x37474f, { r: .6, m: .4 });
  for (const x of [-12.6, 12.6]) g.add(at(box(.5, .7, 44, dk), x, 18.6, 0));
  const br = new THREE.Group(); g.add(br); R.bridge = br; br.add(at(box(25.6, 1.1, .7, ym), 0, 19.3, -.55)); br.add(at(box(25.6, 1.1, .7, ym), 0, 19.3, .55)); for (const x of [-12.6, 12.6]) br.add(at(box(.9, .9, 2.6, dk), x, 19.0, 0));
  const sign = label(c, 6, .9, '천장 크레인 50 t', '#f2b705', '#1b1b1b', 30); sign.position.set(0, 19.3, .92); br.add(sign); const s2 = sign.clone(); s2.rotation.set(0, Math.PI, 0); s2.position.z = -.92; br.add(s2);
  const tr = new THREE.Group(); br.add(tr); R.trolley = tr; tr.add(at(box(2.2, .8, 2.0, M(0x546e7a, { r: .5, m: .4 })), 0, 20.2, 0));
  const hk = new THREE.Group(); tr.add(hk); R.hook = hk; const cb = []; for (const x of [-.3, .3]) { const k = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 1, 6), M(0x222222)); k.position.x = x; hk.add(k); cb.push(k); } R.cables = cb;
  const blk = new THREE.Group(); hk.add(blk); R.block = blk; blk.add(at(box(.9, .7, .5, ym), 0, 0, 0)); const hook = new THREE.Mesh(new THREE.TorusGeometry(.22, .07, 8, 16, Math.PI * 1.4), dk); hook.position.y = -.55; hook.rotation.z = Math.PI * .8; blk.add(hook);
  R.setHook = y => { blk.position.y = y; for (const k of cb) { const top = 19.8, len = Math.max(.1, top - y - .3); k.scale.y = len; k.position.y = y + .3 + len / 2; } };
  R.setHook(12); return { g, R };
}
/* 누설 점검 장비 컨테이너 — 문은 서쪽(−x) */
function containerModel(c) { const { THREE, M, box, at } = c; const g = new THREE.Group(); const cm = M(0xffffff, { r: .6, m: .2, map: c.ctex(128, 128, (q, w, h) => { q.fillStyle = '#1e6f9f'; q.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 12) { q.fillStyle = 'rgba(255,255,255,.12)'; q.fillRect(x, 0, 5, h); q.fillStyle = 'rgba(0,0,0,.18)'; q.fillRect(x + 6, 0, 2, h); } }, [6, 2]) });
  g.add(at(box(2.4, 2.6, 4.0, cm), 0, 1.3, 0)); for (const z of [-2, 2]) for (const x of [-1.2, 1.2]) g.add(at(box(.14, 2.62, .14, M(0x15506f)), x, 1.3, z));
  const dl = []; for (const k of [-1, 1]) { const d = new THREE.Group(); d.position.set(-1.21, 0, k * 1.95); g.add(d); d.add(at(box(.06, 2.5, 1.9, M(0x1a5f88, { r: .6 })), 0, 1.3, -k * .95)); d.add(at(box(.08, 2.2, .05, M(0xbdbdbd, { m: .6 })), -.05, 1.3, -k * 1.6)); dl.push({ d, k }); }
  const t = label(c, 3.6, .5, '누설 점검 장비', '#f2b705', '#1b1b1b', 24); t.position.set(1.22, 2.1, 0); t.rotation.y = Math.PI / 2; g.add(t); const t2 = t.clone(); t2.position.x = -1.24; t2.rotation.set(0, -Math.PI / 2, 0); g.add(t2);
  for (const [x, z] of [[-1, -1.8], [1, -1.8], [-1, 1.8], [1, 1.8]]) g.add(at(box(.18, .25, .18, M(0x333333)), x, 2.72, z));
  return { g, doors: dl }; }
function chainSet(c) { const { THREE } = c; const g = new THREE.Group(); const m = new THREE.LineBasicMaterial({ color: 0x222222 }); const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, -1, -2, -1.8, 0, 0, 0, 1, -2, -1.8, 0, 0, 0, -1, -2, 1.8, 0, 0, 0, 1, -2, 1.8], 3)); g.add(new THREE.LineSegments(geo, m)); return g; }
function gasBottles(c, n = 12) { const { THREE, M, cyl, box, at } = c; const g = new THREE.Group(); const bm = M(0x8d8d8d, { r: .45, m: .5 }), cap = M(0x795548, { r: .5 }); for (let i = 0; i < n; i++) { const x = (i % 4) * .5 - .75, z = Math.floor(i / 4) * .5 - .5; g.add(at(cyl(.22, .22, 1.7, bm, 14), x, .85, z)); g.add(at(cyl(.12, .22, .2, bm, 14), x, 1.8, z)); g.add(at(cyl(.06, .06, .14, cap, 8), x, 1.95, z)); } g.add(at(box(2.3, .1, 1.8, M(0x37474f)), 0, .05, 0)); for (const y of [.5, 1.3]) g.add(at(box(2.3, .06, 1.8, M(0x455a64)), 0, y, 0)); const lb = label(c, 1.4, .3, '헬륨 He', '#5d4037', '#fff', 22); lb.position.set(0, 1.05, .93); g.add(lb); return g; }
function scaffoldTower(c, w, d, h) { const { THREE, M, box, at } = c; const g = new THREE.Group(); const pm = M(0xf2b705, { r: .5, m: .3 }), pl = M(0x8d6e63, { r: .8 }); for (const x of [-w / 2, w / 2]) for (const z of [-d / 2, d / 2]) g.add(at(box(.08, h, .08, pm), x, h / 2, z)); for (let y = 2; y <= h; y += 2) { g.add(at(box(w, .05, d, pl), 0, y, 0)); for (const z of [-d / 2, d / 2]) g.add(at(box(w, .05, .05, pm), 0, y + 1, z)); } for (let y = 0; y < h; y += 2) g.add(rod(c, [-w / 2, y, d / 2], [w / 2, y + 2, d / 2], .03, pm, 5)); return g; }

/* ---------- 조립동 껍데기(벽·지붕·조명·큰 문). 방 2와 창 너머(방 1·방 3)에서 함께 써요 ---------- */
function hallShell(c, o = {}) {
  const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const R = {}; const H = 24;
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(26, 44), M(0xffffff, { r: .75, map: hallFloorTex(c) })); fl.rotation.x = -Math.PI / 2; g.add(fl);
  const wm = M(0xffffff, { r: .85, map: hallWallTex(c, [6, 1]) }), wm2 = M(0xffffff, { r: .85, map: hallWallTex(c, [10, 1]) });
  g.add(plane(c, 26, H, wm, 0, H / 2, -22, 0));
  /* 남쪽 벽: 큰 문 구멍(x −7~7, 높이 16) */
  g.add(plane(c, 6, H, wm, -10, H / 2, 22, Math.PI)); g.add(plane(c, 6, H, wm, 10, H / 2, 22, Math.PI)); g.add(plane(c, 14, H - 16, wm, 0, 16 + (H - 16) / 2, 22, Math.PI));
  g.add(plane(c, 44, H, wm2, -13, H / 2, 0, Math.PI / 2)); g.add(plane(c, 44, H, wm2, 13, H / 2, 0, -Math.PI / 2));
  /* 높은 창(밤하늘) */ const nw = M(0x0c1830, { e: 0x0a1630, ei: .6 }); for (const z of [-15, -5, 5, 15]) for (const x of [-12.95, 12.95]) { const p = plane(c, 6, 2.2, nw, x, 21.2, z, x < 0 ? Math.PI / 2 : -Math.PI / 2); g.add(p); }
  /* 지붕 + 트러스 */ const roof = new THREE.Mesh(new THREE.PlaneGeometry(26, 44), M(0x56606b, { r: .9 })); roof.rotation.x = Math.PI / 2; roof.position.y = H; g.add(roof);
  const tm = M(0x6d7782, { r: .7, m: .3 }); for (let z = -20; z <= 20; z += 5) { g.add(at(box(26, .35, .3, tm), 0, H - .6, z)); g.add(at(box(26, .2, .2, tm), 0, H - 2.4, z)); if (!o.lite) for (let x = -12; x < 12; x += 3) g.add(rod(c, [x, H - 2.4, z], [x + 1.5, H - .6, z], .06, tm, 5)), g.add(rod(c, [x + 1.5, H - .6, z], [x + 3, H - 2.4, z], .06, tm, 5)); }
  /* 높은 등 */ const lm = M(0xffffff, { e: 0xfff6e0, ei: 1.3 }); for (let z = -17.5; z <= 17.5; z += 7) for (const x of [-7, 7]) { g.add(at(cyl(.55, .7, .35, M(0x455a64, { m: .4 }), 16), x, H - 3.0, z)); g.add(at(cyl(.5, .5, .04, lm, 16), x, H - 3.2, z)); }
  /* 벽 아래 띠 */ g.add(at(box(26, 1.0, .08, M(0x4f5b66)), 0, .5, -21.96)); for (const x of [-12.96, 12.96]) { if ((x < 0 && o.noR1) || (x > 0 && o.noR3)) continue; g.add(at(box(.08, 1.0, 44, M(0x4f5b66)), x, .5, 0)); }   /* 창 너머 복제본에서는 이 방 벽과 겹쳐 깜빡이니 빼요 */
  /* 큰 문(위로 올라가는 철판 여섯 장) */
  const dg = new THREE.Group(); g.add(dg); R.doorGroup = dg; R.doorPanels = []; const dm = M(0xffffff, { r: .6, m: .3, map: hallWallTex(c, [3, 1], [168, 176, 184]) });
  for (let i = 0; i < 4; i++) { const p = new THREE.Group(); p.position.set(0, i * 4, 21.85 - i * .18); p.add(at(box(14, 4.02, .16, dm), 0, 2, 0)); if (i === 0) p.add(at(box(14, .4, .18, M(0xffffff, { map: hazardTex(c, [12, 1]) })), 0, .2, .01)); dg.add(p); R.doorPanels.push(p); }
  R.doorFrame = []; for (const x of [-7.3, 7.3]) g.add(at(box(.6, 16.6, .7, M(0xffffff, { map: hazardTex(c, [1, 10]) })), x, 8.3, 21.8)); g.add(at(box(15.2, .6, .7, M(0x37474f)), 0, 16.3, 21.8));
  R.setDoor = u => { R.doorPanels.forEach((p, i) => { p.position.y = i * 4 + u * (16 - i * 4) * .98 + u * 1.5; }); };
  /* 서쪽 벽의 위성 점검실 창(하얀 방) · 에어 샤워 문 */
  if (!o.noR1) { g.add(at(box(.1, 2.6, 7.2, M(0x9fb0bb, { m: .4 })), -12.98, 2.2, -14.9)); const cw = plane(c, 7, 2.4, M(0xe8f4ff, { e: 0xd6ecff, ei: .9 }), -12.92, 2.2, -14.9, Math.PI / 2); g.add(cw); g.add(at(box(.14, 2.6, 1.6, M(0xb0bec5, { m: .4, r: .4 })), -12.95, 1.3, -8)); const al = label(c, 1.5, .3, '위성 점검실 · 에어 샤워', '#1f6fb2', '#ffffff', 16); al.position.set(-12.88, 2.85, -8); al.rotation.y = Math.PI / 2; g.add(al); }
  /* 동쪽 벽 2층의 1호 기념 통제실 창(주황 불빛) */
  if (!o.noR3) { g.add(at(box(.12, 2.2, 17, M(0x5d4037)), 12.98, 8.75, 11)); const ow = plane(c, 16.6, 1.8, M(0x2a1608, { e: 0x5a3010, ei: .7 }), 12.92, 8.75, 11, -Math.PI / 2); g.add(ow); g.add(at(box(.4, .2, 17.4, M(0x6d7782)), 12.8, 7.55, 11)); }
  return { g, R };
}
/* 바깥: 땅·바다·레일·발사대·관람대 (조립동 좌표) */
function outdoor(c, o = {}) {
  const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const R = {};
  const land = new THREE.Shape(); land.moveTo(-60, -40); land.lineTo(26, -40); land.lineTo(26, 30); land.lineTo(22, 60); land.lineTo(24, 112); land.lineTo(-22, 112); land.lineTo(-24, 70); land.lineTo(-30, 52); land.lineTo(-60, 50); land.closePath();
  const lg = new THREE.ShapeGeometry(land); lg.rotateX(Math.PI / 2); const lm = new THREE.Mesh(lg, M(0xffffff, { r: .95, map: concreteTex(c, [30, 30], [92, 98, 88]), side: THREE.DoubleSide })); lm.position.y = -.01; g.add(lm);
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), M(0xffffff, { r: .25, m: .2, map: seaTex(c, [60, 60]) })); sea.rotation.x = -Math.PI / 2; sea.position.y = -1.2; g.add(sea); R.sea = sea;
  /* 이송 도로 + 레일 */ const road = new THREE.Mesh(new THREE.PlaneGeometry(9, 70), M(0xffffff, { r: .9, map: concreteTex(c, [3, 20], [120, 122, 118]) })); road.rotation.x = -Math.PI / 2; road.position.set(0, .01, 57); g.add(road);
  for (const x of [-2.2, 2.2]) { g.add(at(box(.16, .14, 70, M(0x9e9e9e, { m: .7, r: .3 })), x, .08, 57)); }
  /* 길 가 등 */ R.lamps = []; for (let z = 28; z <= 84; z += 8) for (const x of [-6, 6]) { g.add(at(cyl(.08, .1, 6, M(0x455a64), 6), x, 3, z)); const b = at(sph(.22, M(0xffe9b0, { e: 0xffd27a, ei: 1.6 }), 8), x, 6.1, z); g.add(b); }
  /* 발사대: 받침 + 화염 도랑 + 탯줄 타워(동쪽) */
  const pad = new THREE.Group(); pad.position.set(0, 0, PAD_Z); g.add(pad); R.pad = pad;
  pad.add(at(box(30, 1.2, 26, M(0xffffff, { r: .9, map: concreteTex(c, [6, 6], [170, 168, 160]) })), 0, -.55, 4)); pad.add(at(box(8, 1.25, 10, M(0x2a2a2a)), 0, -.5, 4));
  pad.add(at(box(6, 1.6, 6, M(0x8d8d8d, { r: .8 })), 0, .8, 0)); pad.add(at(cyl(2.0, 2.0, .3, M(0x5f6670, { m: .4 }), 24), 0, 1.75, 0));
  const tw = new THREE.Group(); tw.position.set(7.5, 0, 0); pad.add(tw); R.tower = tw; const rm = M(0xc62828, { r: .6 }), wmm = M(0xeeeeee, { r: .6 });
  for (const x of [-1.5, 1.5]) for (const z of [-1.5, 1.5]) tw.add(at(box(.28, 44, .28, rm), x, 22, z));
  for (let y = 0; y < 44; y += 4) { const mm = (y / 4) % 2 ? wmm : rm; for (const [x, z, w, d] of [[0, -1.5, 3, .16], [0, 1.5, 3, .16], [-1.5, 0, .16, 3], [1.5, 0, .16, 3]]) tw.add(at(box(w, .16, d, mm), x, y + 2, z)); if (!o.lite) { tw.add(rod(c, [-1.5, y, -1.5], [1.5, y + 4, -1.5], .05, rm, 4)); tw.add(rod(c, [-1.5, y, 1.5], [1.5, y + 4, 1.5], .05, rm, 4)); } }
  for (const y of [14, 24, 33]) { tw.add(at(box(5.2, .3, 1.2, rm), -4, y, 0)); }
  R.towerLights = []; for (const y of [10, 20, 30, 40, 45]) { const s = sprite(c, glowTex(c, '255,60,40'), 2.2, .9); s.position.set(0, y, 0); tw.add(s); R.towerLights.push(s); }
  /* 발사대 조명탑 넷 */ for (const [x, z] of [[-14, -9], [14, -9], [-15, 22], [15, 22]]) { pad.add(at(cyl(.2, .3, 18, M(0x546e7a), 8), x, 9, z)); pad.add(at(box(2, 1.2, .4, M(0xffffff, { e: 0xfff3d0, ei: 2 })), x, 18.2, z)); const s = sprite(c, glowTex(c, '255,240,200'), 7, .55); s.position.set(x, 18.2, z); pad.add(s); }
  /* 관람대(서쪽 바닷가) */
  const st = new THREE.Group(); st.position.set(-36, 0, 60); g.add(st); R.stand = st; st.add(at(box(14, .6, 7, M(0x8d6e63, { r: .85 })), 0, .3, 0)); for (let i = 0; i < 3; i++) st.add(at(box(14, .45, 1.4, M(0x6d4c41, { r: .8 })), 0, .8 + i * .45, -2 + i * 1.6));
  st.add(at(box(14, 1.0, .1, M(0x90a4ae, { m: .5 })), 0, 1.2, 3.5)); const sl = label(c, 6, .8, '별누리 우주 센터 관람대', '#0d47a1', '#ffffff', 26); sl.position.set(0, 3.6, -3.1); st.add(sl); st.add(at(box(.15, 3.2, .15, M(0x455a64)), -3, 1.8, -3.1)); st.add(at(box(.15, 3.2, .15, M(0x455a64)), 3, 1.8, -3.1));
  /* 조립동 겉모습 + 별관 */
  if (o.southOnly) { const hw = M(0xffffff, { r: .85, map: hallWallTex(c, [10, 3], [190, 196, 204]) }); for (const x of [-10.1, 10.1]) g.add(at(box(6.2, 24.4, .3, hw), x, 12.2, 22.2)); g.add(at(box(14, 8.4, .3, hw), 0, 20.2, 22.2)); g.add(at(box(26.4, .4, 44.4, M(0x56606b)), 0, 24.4, 0)); const t = label(c, 12, 1.6, '별누리 우주 센터 · 로켓 조립동', '#0d47a1', '#ffffff', 34); t.position.set(0, 18.4, 22.4); g.add(t); }
  if (!o.noHall) { const hb = new THREE.Group(); g.add(hb); const hw = M(0xffffff, { r: .85, map: hallWallTex(c, [10, 3], [190, 196, 204]) }); hb.add(at(box(26.4, 24.4, .3, hw), 0, 12.2, -22.2)); for (const x of [-10.1, 10.1]) hb.add(at(box(6.2, 24.4, .3, hw), x, 12.2, 22.2)); hb.add(at(box(14, 8.4, .3, hw), 0, 20.2, 22.2)); for (const x of [-13.2, 13.2]) hb.add(at(box(.3, 24.4, 44.4, hw), x, 12.2, 0)); hb.add(at(box(26.4, .4, 44.4, M(0x56606b)), 0, 24.4, 0));
    const t = label(c, 12, 1.6, '별누리 우주 센터 · 로켓 조립동', '#0d47a1', '#ffffff', 34); t.position.set(0, 18.4, 22.4); hb.add(t);
    if (!o.noAnnex) { hb.add(at(box(9, 10, 18, M(0xd7ccc8, { r: .9 })), 17.5, 5, 11)); hb.add(at(box(11, 5, 16, M(0xeceff1, { r: .9 })), -18.5, 2.5, -12)); }
    R.hallBody = hb; }
  /* 바다 건너 불빛 */ R.far = pointsAt(c, Array.from({ length: 40 }, (_, i) => [-120 + i * 6 + rr() * 3, .5 + rr() * 2, 150 + rr() * 20]), 0xffd27a, 3); g.add(R.far);
  return { g, R };
}

/* ---------- 방 1 소품: 클린 벤치·꿈별이 쌍둥이·진공 체임버·에어 샤워 ---------- */
function cubesat(c, s = 1) { const { THREE, M, box, at } = c; const g = new THREE.Group(); const fr = M(0xb0bec5, { m: .7, r: .3 }), pv = M(0xffffff, { r: .3, m: .3, map: c.ctex(64, 64, (q, w, h) => { q.fillStyle = '#0d1b5e'; q.fillRect(0, 0, w, h); q.strokeStyle = '#6f7fd0'; q.lineWidth = 1; for (let i = 8; i < w; i += 14) { q.beginPath(); q.moveTo(i, 0); q.lineTo(i, h); q.stroke(); } q.fillStyle = '#c9a227'; q.fillRect(0, 0, w, 4); q.fillRect(0, h - 4, w, 4); }) });
  g.add(at(box(.1 * s, .113 * s, .1 * s, pv), 0, .0565 * s, 0)); for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.add(at(box(.012 * s, .116 * s, .012 * s, fr), x * .05 * s, .058 * s, z * .05 * s));
  const ant = new THREE.Mesh(new THREE.CylinderGeometry(.002 * s, .002 * s, .16 * s, 4), M(0xdddddd, { m: .8 })); ant.rotation.z = Math.PI / 2; ant.position.set(.13 * s, .1 * s, 0); g.add(ant);
  return g; }
function rbfTag(c) { const { THREE } = c; const m = new THREE.Mesh(new THREE.PlaneGeometry(.06, .22), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, map: c.ctex(64, 256, (q, w, h) => { q.fillStyle = '#d50000'; q.fillRect(0, 0, w, h); q.save(); q.translate(w / 2, h / 2); q.rotate(Math.PI / 2); q.fillStyle = '#fff'; q.font = 'bold 15px sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('REMOVE BEFORE FLIGHT', 0, 0); q.restore(); }) })); return m; }
function vacuumChamber(c) { const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const R = {}; const st = M(0xc5ccd3, { r: .3, m: .6 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.35, 3.0, 32, 1, true), st); body.rotation.z = Math.PI / 2; body.position.set(-1.5, 1.6, 0); g.add(body);
  const back = cyl(1.35, 1.35, .1, st, 32); back.rotation.z = Math.PI / 2; back.position.set(-3.0, 1.6, 0); g.add(back);
  for (const x of [-2.8, -.3]) { const r = new THREE.Mesh(new THREE.TorusGeometry(1.38, .07, 8, 36), M(0x90a4ae, { m: .6, r: .3 })); r.rotation.y = Math.PI / 2; r.position.set(x, 1.6, 0); g.add(r); }
  /* 안: 풍선 받침 */ const inner = cyl(1.3, 1.3, .02, M(0x263238, { side: THREE.BackSide }), 24); inner.rotation.z = Math.PI / 2; inner.position.set(-.05, 1.6, 0); g.add(inner);
  g.add(at(box(2.6, .06, 1.6, M(0x78909c, { m: .5 })), -1.5, .9, 0)); R.balloon = at(sph(.32, M(0xe53935, { r: .35 }), 18), -.9, 1.25, 0); g.add(R.balloon); g.add(at(cyl(.03, .05, .12, M(0xe53935), 8), -.9, .95, 0));
  R.tool = new THREE.Group(); R.tool.position.set(-1.9, .95, .1); g.add(R.tool); R.tool.add(at(box(.6, .08, .25, M(0x263238)), 0, .04, 0)); const wr = at(box(.5, .05, .06, M(0xb0bec5, { m: .8, r: .25 })), 0, .11, 0); R.tool.add(wr); R.tool.add(at(cyl(.05, .05, .07, M(0xb0bec5, { m: .8, r: .25 }), 10), .27, .11, 0)); R.tool.add(at(box(.14, .055, .065, M(0xd32f2f)), -.15, .115, 0));
  /* 문(앞, +x) — 경첩은 +z 쪽 */ const hinge = new THREE.Group(); hinge.position.set(0, 1.6, 1.36); g.add(hinge); R.door = hinge;
  const dm = cyl(1.38, 1.38, .16, M(0xb0bec5, { r: .3, m: .65 }), 32); dm.rotation.z = Math.PI / 2; dm.position.set(.1, 0, -1.36); hinge.add(dm);
  const port = cyl(.32, .32, .18, new THREE.MeshStandardMaterial({ color: 0x9fc9ff, transparent: true, opacity: .35, roughness: .05, depthWrite: false }), 24); port.rotation.z = Math.PI / 2; port.position.set(.12, .2, -1.36); hinge.add(port);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; hinge.add(at(cyl(.05, .05, .1, M(0x607d8b, { m: .6 }), 8), .22, Math.sin(a) * 1.2, -1.36 + Math.cos(a) * 1.2)).children; }
  hinge.children.slice(-8).forEach(o => o.rotation.z = Math.PI / 2);
  const wh = new THREE.Mesh(new THREE.TorusGeometry(.28, .04, 8, 20), M(0x37474f, { m: .5 })); wh.rotation.y = Math.PI / 2; wh.position.set(.26, -.35, -1.36); hinge.add(wh); R.wheel = wh;
  for (const z of [-1.0, 1.0]) g.add(at(box(2.8, .5, .3, M(0x546e7a)), -1.5, .25, z));
  /* 조작판 */ const pn = new THREE.Group(); pn.position.set(.35, 0, 1.75); g.add(pn); pn.add(at(box(.55, 1.15, .4, M(0xcfd8dc, { r: .5 })), 0, .58, 0)); R.gauge = screen(c, .44, .44, 160, 160, (q, w, h) => drawGauge(q, w, h, .05)); R.gauge.position.set(.28, 1.32, 0); R.gauge.rotation.y = Math.PI / 2; pn.add(R.gauge); pn.add(at(box(.46, .06, .3, M(0x37474f)), .05, 1.05, 0));
  const l = label(c, 1.9, .3, '열진공 체임버 TVC-2', '#1f6fb2', '#fff', 18); l.position.set(.12, 3.1, 0); l.rotation.y = Math.PI / 2; g.add(l);
  return { g, R }; }
function drawGauge(q, w, h, p) { q.fillStyle = '#f5f5f5'; q.fillRect(0, 0, w, h); q.strokeStyle = '#263238'; q.lineWidth = 6; q.beginPath(); q.arc(w / 2, h / 2, w * .42, 0, 7); q.stroke(); q.fillStyle = '#263238'; q.font = '15px sans-serif'; q.textAlign = 'center'; q.fillText('압력', w / 2, h * .72); for (let i = 0; i <= 10; i++) { const a = Math.PI * .75 + i / 10 * Math.PI * 1.5; q.beginPath(); q.moveTo(w / 2 + Math.cos(a) * w * .34, h / 2 + Math.sin(a) * w * .34); q.lineTo(w / 2 + Math.cos(a) * w * .4, h / 2 + Math.sin(a) * w * .4); q.stroke(); } const a = Math.PI * .75 + p * Math.PI * 1.5; q.strokeStyle = '#d32f2f'; q.lineWidth = 4; q.beginPath(); q.moveTo(w / 2, h / 2); q.lineTo(w / 2 + Math.cos(a) * w * .36, h / 2 + Math.sin(a) * w * .36); q.stroke(); }
function airShower(c) { const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const R = {}; const wm = M(0xe3e9ed, { r: .5, m: .1 }), st = M(0xb0bec5, { m: .6, r: .3 });
  g.add(at(box(1.9, 2.5, .08, wm), 0, 1.25, -1.36)); g.add(at(box(1.9, 2.5, .08, wm), 0, 1.25, 1.36)); g.add(at(box(1.9, .1, 2.8, wm), 0, 2.55, 0));
  for (const z of [-1, 1]) for (let i = 0; i < 4; i++) g.add(at(cyl(.06, .06, .06, st, 10), -.2 + (i % 2) * .4, .7 + i * .45, z * 1.31)).children;
  const fr = new THREE.Group(); fr.position.set(-.95, 0, 0); g.add(fr); fr.add(at(box(.1, 2.5, .3, st), 0, 1.25, -1.25)); fr.add(at(box(.1, 2.5, .3, st), 0, 1.25, 1.25)); fr.add(at(box(.1, .35, 2.8, st), 0, 2.33, 0));
  const dr = new THREE.Group(); dr.position.set(-.97, 0, -1.1); g.add(dr); R.door = dr; dr.add(at(box(.06, 2.1, 1.0, M(0xcfd8dc, { r: .35, m: .3 })), 0, 1.07, .55)); dr.add(at(box(.07, 1.1, .6, new THREE.MeshStandardMaterial({ color: 0x9fc9ff, transparent: true, opacity: .3, depthWrite: false })), 0, 1.35, .55)); dr.add(at(box(.06, .3, .05, M(0x607d8b, { m: .7 })), -.06, 1.05, .95));
  R.pad = new THREE.Group(); R.pad.position.set(-1.05, 0, -1.45); g.add(R.pad); R.pad.add(at(box(.06, .3, .22, M(0x263238)), 0, 1.35, 0)); R.led = at(sph(.03, M(0x330000, { e: 0xff1744, ei: 1.5 }), 8), -.04, 1.5, 0); R.pad.add(R.led);
  const l = label(c, 1.7, .3, '에어 샤워 → 조립동', '#1f6fb2', '#fff', 18); l.position.set(-1.0, 2.75, 0); l.rotation.y = -Math.PI / 2; g.add(l);
  return { g, R }; }

/* ---------- 방 3 소품(1990년대 통제실) ---------- */
function retroConsole(c, w, o = {}) { const { THREE, M, box, at } = c; const g = new THREE.Group(); const bm = M(0xc8bb9a, { r: .7 }), dk = M(0x5d5446, { r: .7 });
  g.add(at(box(w, .75, .8, bm), 0, .375, 0)); const top = at(box(w, .06, .9, M(0x6b5d45, { r: .6 })), 0, .78, .03); g.add(top);
  const pn = at(box(w, .55, .14, bm), 0, 1.08, -.33); pn.rotation.x = .38; g.add(pn);
  const sw = []; const n = Math.floor(w / .42); for (let i = 0; i < n; i++) { const x = -w / 2 + .21 + i * .42; const cr = screen(c, .32, .24, 128, 96, (q, W, H) => { q.fillStyle = '#031a08'; q.fillRect(0, 0, W, H); SEED = 3200 + i + (o.seed || 0); for (let k = 0; k < 6; k++) { q.fillStyle = '#39ff6a'; q.font = '13px monospace'; q.fillText(['T-  04:12:3' + k, 'LOX  ' + (98 - k) + '%', 'HE ' + (310 - k * 3) + ' BAR', 'GO / NO-GO', 'CH 7 ●', 'SEQ ' + k + k][k % 6], 8, 16 + k * 14); } q.fillStyle = 'rgba(57,255,106,.08)'; for (let y = 0; y < H; y += 3) q.fillRect(0, y, W, 1); }, { color: 0xbbbbbb });
    cr.position.set(x, 1.13, -.24); cr.rotation.x = -.38 - Math.PI * 0; cr.rotation.set(-.38, 0, 0); g.add(cr); cr.position.z = -.25; cr.position.y = 1.12; cr.translateZ(.08);
    for (let k = 0; k < 4; k++) { const b = at(box(.04, .02, .05, k % 2 ? M(0xd84315, { e: 0x5a1a00, ei: .5 }) : M(0xfafafa)), x - .12 + k * .08, .82, .2); g.add(b); }
    if (!o.noSw) for (let k = 0; k < 3; k++) { const s2 = at(box(.02, .06, .02, M(0xdddddd, { m: .7 })), x - .08 + k * .08, .86, .05); s2.rotation.x = -.4; g.add(s2); sw.push(s2); } }
  return { g, sw }; }
function reelDeck(c) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const R = {}; g.add(at(box(.62, .5, .2, M(0x9e9e9e, { m: .5, r: .35 })), 0, .25, 0)); R.reels = []; for (const x of [-.16, .16]) { const r = new THREE.Group(); r.position.set(x, .32, .11); g.add(r); const d = cyl(.13, .13, .02, M(0x90a4ae, { m: .7, r: .3 }), 24); d.rotation.x = Math.PI / 2; r.add(d); const t = cyl(.09, .09, .022, M(0x3e2723, { r: .6 }), 24); t.rotation.x = Math.PI / 2; r.add(t); for (let k = 0; k < 3; k++) { const h = at(cyl(.025, .025, .025, M(0x111111), 8), Math.cos(k * 2.1) * .06, Math.sin(k * 2.1) * .06, .002); h.rotation.x = Math.PI / 2; r.add(h); } R.reels.push(r); }
  for (let i = 0; i < 5; i++) g.add(at(box(.07, .03, .03, M(i === 1 ? 0xc62828 : 0x37474f)), -.2 + i * .1, .08, .11)); const l = label(c, .5, .07, '청음 경보 녹음기 1996', '#37474f', '#fff', 12); l.position.set(0, .47, .105); g.add(l); return { g, R }; }
function rotaryPhone(c) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const red = M(0xc62828, { r: .35 }); g.add(at(box(.24, .1, .26, red), 0, .05, 0)); const fr = at(box(.24, .06, .2, red), 0, .12, -.02); fr.rotation.x = -.3; g.add(fr); const dl = cyl(.08, .08, .015, M(0xfafafa), 20); dl.position.set(0, .16, .04); dl.rotation.x = -.3 + Math.PI / 2 - Math.PI / 2; g.add(dl); const hs = at(box(.32, .05, .07, red), 0, .2, -.06); g.add(hs); for (const x of [-.14, .14]) g.add(at(box(.07, .06, .08, red), x, .17, -.06)); return g; }
function typewriter(c) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const m = M(0x2e3b2e, { r: .5 }); g.add(at(box(.46, .12, .36, m), 0, .06, 0)); const k = at(box(.4, .05, .18, M(0x1b1b1b)), 0, .14, .06); k.rotation.x = -.25; g.add(k); const pl = cyl(.04, .04, .48, M(0x111111), 12); pl.rotation.z = Math.PI / 2; pl.position.set(0, .18, -.12); g.add(pl); const pa = at(box(.3, .28, .005, M(0xfffdf0, { r: .9 })), 0, .3, -.15); pa.rotation.x = -.15; g.add(pa); return g; }
function globeModel(c) { const { THREE, M, cyl, at } = c; const g = new THREE.Group(); g.add(at(cyl(.18, .24, .08, M(0x5d4037), 16), 0, .04, 0)); g.add(at(cyl(.025, .025, .5, M(0xb8860b, { m: .6 }), 8), 0, .3, 0)); const s = new THREE.Mesh(new THREE.SphereGeometry(.28, 28, 18), M(0xffffff, { r: .6, map: c.ctex(256, 128, (q, w, h) => { q.fillStyle = '#2f6fb0'; q.fillRect(0, 0, w, h); q.fillStyle = '#c9b77a'; SEED = 3301; for (let i = 0; i < 30; i++) { q.beginPath(); q.ellipse(rr() * w, 20 + rr() * 90, 8 + rr() * 22, 6 + rr() * 14, rr() * 3, 0, 7); q.fill(); } q.strokeStyle = 'rgba(255,255,255,.4)'; q.lineWidth = 1; for (let y = 16; y < h; y += 16) { q.beginPath(); q.moveTo(0, y); q.lineTo(w, y); q.stroke(); } }) })); s.position.y = .78; s.rotation.z = .41; g.add(s); const ring = new THREE.Mesh(new THREE.TorusGeometry(.31, .012, 6, 30, Math.PI), M(0xb8860b, { m: .6 })); ring.position.y = .78; ring.rotation.z = .41 + Math.PI / 2; g.add(ring); return { g, s }; }

/* ===================== A31 단서 그림(2D) ===================== */
const DECOY_CONST = {
  cygnus: [[[0, 9, .9], [0, 3, .7], [0, -6, .6], [-5, 3.5, .55], [5.5, 2, .55], [-8, 1, .4], [8, 0, .4]], [[0, 1], [1, 2], [1, 3], [3, 5], [1, 4], [4, 6]]],
  lyra: [[[0, 4, 1], [-1.5, 1.5, .45], [1.5, 1.5, .45], [-2, -2.5, .45], [1.2, -3, .45]], [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 4]]],
  leo: [[[0, 0, .95], [.5, 4, .6], [-1.2, 7, .55], [-.2, 10, .55], [2.5, 11, .45], [-9, 3.5, .5], [-14, 1, .75], [-8, -1, .5]], [[0, 1], [1, 2], [2, 3], [3, 4], [1, 5], [5, 6], [6, 7], [7, 0]]],
  pegasus: [[[-8, 8, .7], [8, 8, .7], [8, -7, .7], [-8, -7, .7], [14, -10, .5], [19, -6, .55]], [[0, 1], [1, 2], [2, 3], [3, 0], [2, 4], [4, 5]]],
};
function constSVG(pts, lines, w = 120) { const xs = pts.map(p => -p[0]), ys = pts.map(p => p[1]); const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys); const s = Math.min(90 / Math.max(1, x1 - x0), 70 / Math.max(1, y1 - y0)); const P = pts.map(([x, y, b]) => [60 + (-x - (x0 + x1) / 2) * s, 45 - (y - (y0 + y1) / 2) * s, b]);
  return `<svg viewBox="0 0 120 90" width="${w}" style="display:block;margin:0 auto;background:#0b1530;border-radius:8px">${lines.map(([i, j]) => `<line x1="${P[i][0].toFixed(1)}" y1="${P[i][1].toFixed(1)}" x2="${P[j][0].toFixed(1)}" y2="${P[j][1].toFixed(1)}" stroke="#7fa8ff" stroke-width="1.4" opacity=".7"/>`).join('')}${P.map(([x, y, b]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(1.6 + b * 3).toFixed(1)}" fill="#fff"/>`).join('')}</svg>`; }
const cSVG = k => CONST[k] ? constSVG(CONST[k][2], CONST[k][3]) : constSVG(DECOY_CONST[k][0], DECOY_CONST[k][1]);
function boxSVG() { return SV('0 0 340 220', 320, `<polygon points="70,80 230,80 290,40 130,40" fill="#cfd8dc" stroke="#37474f" stroke-width="2"/><polygon points="70,80 230,80 230,180 70,180" fill="#b0bec5" stroke="#37474f" stroke-width="2"/><polygon points="230,80 290,40 290,140 230,180" fill="#90a4ae" stroke="#37474f" stroke-width="2"/><text x="150" y="200" font-size="18" text-anchor="middle" fill="#263238">가로 30 cm</text><text x="292" y="172" font-size="18" fill="#263238" transform="rotate(-34 292 172)">세로 20 cm</text><text x="40" y="135" font-size="18" text-anchor="middle" fill="#263238">높이</text><text x="40" y="157" font-size="18" text-anchor="middle" fill="#263238">15 cm</text><text x="150" y="134" font-size="17" text-anchor="middle" fill="#0d47a1">꿈별이 운송 상자</text>`, '#f5f8fa'); }
function craneMapSVG() { const C = 5, Rw = 6, cw = 58, ch = 44; let s = ''; for (let r = 0; r < Rw; r++) for (let c2 = 0; c2 < C; c2++) s += `<rect x="${20 + c2 * cw}" y="${20 + r * ch}" width="${cw}" height="${ch}" fill="#fbfbf7" stroke="#b0bec5"/>`;
  s += `<rect x="${20 + 2 * cw + 10}" y="${20 + ch + 4}" width="${cw - 20}" height="${ch * 5 - 8}" rx="14" fill="#eceff1" stroke="#455a64" stroke-width="2"/><text x="${20 + 2.5 * cw}" y="${20 + 3.4 * ch}" font-size="15" text-anchor="middle" fill="#37474f" transform="rotate(-90 ${20 + 2.5 * cw} ${20 + 3.4 * ch})">로켓·이송차</text>`;
  s += `<rect x="${20 + 4}" y="${20 + 3 * ch + 6}" width="${cw - 8}" height="${ch - 12}" fill="#1e6f9f"/><text x="${20 + cw / 2}" y="${20 + 3.5 * ch + 5}" font-size="13" text-anchor="middle" fill="#fff">컨테이너</text>`;
  s += `<rect x="${20 + 4 * cw + 4}" y="${20 + 2 * ch + 4}" width="${cw - 8}" height="${ch - 8}" fill="none" stroke="#f2b705" stroke-width="3" stroke-dasharray="6 4"/><text x="${20 + 4.5 * cw}" y="${20 + 2.5 * ch + 8}" font-size="24" font-weight="bold" text-anchor="middle" fill="#f2b705">P</text>`;
  s += `<text x="${20 + C * cw / 2}" y="14" font-size="13" text-anchor="middle" fill="#546e7a">▲ 북쪽(페어링 쪽)</text><text x="${20 + C * cw / 2}" y="${20 + Rw * ch + 16}" font-size="13" text-anchor="middle" fill="#546e7a">▼ 남쪽(큰 문)</text>`;
  return SV(`0 0 ${40 + C * cw} ${44 + Rw * ch}`, 330, s, '#ffffff'); }
function patchSVG() { return SV('0 0 300 300', 260, `<text x="150" y="24" font-size="16" font-weight="bold" text-anchor="middle" fill="#0d2a4a">누리별 1호 휘장 · 1996</text><circle cx="150" cy="135" r="96" fill="#1565c0" stroke="#0d2a4a" stroke-width="3"/><circle cx="150" cy="135" r="48" fill="#ffd54f" stroke="#0d2a4a" stroke-width="2"/><path d="M150 100 l10 26 h-20 z M142 126 h16 v26 h-16 z" fill="#c62828"/><line x1="54" y1="250" x2="246" y2="250" stroke="#0d47a1" stroke-width="2"/><line x1="54" y1="244" x2="54" y2="256" stroke="#0d47a1" stroke-width="2"/><line x1="246" y1="244" x2="246" y2="256" stroke="#0d47a1" stroke-width="2"/><text x="150" y="268" font-size="13" text-anchor="middle" fill="#0d47a1">큰 원 지름 40 cm</text><line x1="102" y1="135" x2="198" y2="135" stroke="#5d4037" stroke-width="1.5" stroke-dasharray="4 3"/><text x="150" y="292" font-size="13" text-anchor="middle" fill="#5d4037">노란 원 지름 20 cm (점선)</text>`, '#f5f5f0'); }
function starChartHTML() { const col = (t, list, bg) => `<div style="flex:1;min-width:130px;background:${bg};border-radius:10px;padding:6px;color:#fff;text-align:center"><b>${t}</b>${list.map(([k, n]) => `<div style="margin-top:4px">${cSVG(k)}<small>${n}</small></div>`).join('')}</div>`;
  return `<p>1호 팀이 쓰던 <b>계절별 대표 별자리</b> 판이에요. 저녁 9시쯤 남쪽 하늘 기준이래요.</p><div style="display:flex;gap:6px;flex-wrap:wrap">${col('🌸 봄', [['leo', '사자자리']], '#2e7d32')}${col('☀️ 여름', [['cygnus', '백조자리'], ['lyra', '거문고자리']], '#1565c0')}${col('🍁 가을', [['pegasus', '페가수스자리']], '#ef6c00')}${col('❄️ 겨울', [['orion', '오리온자리'], ['taurus', '황소자리'], ['gemini', '쌍둥이자리'], ['canis', '큰개자리']], '#37474f')}</div><p class="small">지구가 태양 둘레를 1년에 한 바퀴 도니까(공전), 계절마다 밤에 보이는 별자리가 달라져요.</p>`; }

/* ===================== 방 1: 위성 점검실(클린룸) — 방 좌표 = 조립동 좌표 + (18.5, 0, 12) ===================== */
const room1 = {
  id: 'clean', name: '위성 점검실',
  bounds: { type: 'rect', hw: 5.5, hd: 8 },
  start: { x: .6, z: .6, yaw: 0 },
  backStart: { x: 2.2, z: 4.0, yaw: Math.PI / 2 },
  bg: 0x0c1118, exposure: 1.25, models: ['forklift', 'transporter'], decoys: ['shaker', 'lockers', 'gown'],
  intro: '삐삐! “발사 전 봉인 모드: 새벽 4시까지 모든 문이 잠깁니다.” 주머니 속 무전기가 지지직거려요…',
  hints: [
    '하얀 <b>화이트보드</b>와 <b>운송 상자</b> 옆면의 길이를 보세요. 진공 체임버 옆 <b>시험 기록판</b>도 읽어 봐요. 문은 <b>에어 샤워</b> 한 곳뿐이에요.',
    '운송 상자 번호 = 상자를 감쌀 필름 넓이 = <b>겉넓이</b> = (가로×세로 + 세로×높이 + 가로×높이) × 2. 체임버: 공기를 빼서 <b>압력이 낮아지면</b> 풍선 속 공기 부피는? 공기를 넣어 압력이 높아지면? <b>차갑게</b> 하면?',
    '상자 <b>2700</b> → 출입 카드. 체임버 <b>▲ 커져요 · ▼ 작아져요 · ▼ 작아져요</b> → 우주용 토크 렌치. 쌍둥이 위성에서 건전지도 챙기고, 카드를 골라 에어 샤워 문에 대요.',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; SEED = 3401;
    const r = { P, camR: c.camera };
    P.add(new THREE.HemisphereLight(0xe3ecf5, 0x8d979e, 1.0)); P.add(new THREE.AmbientLight(0x8090a0, .45));
    for (const [x, z] of [[-2.5, -4], [2.5, -4], [0, 3.5]]) { const L = new THREE.PointLight(0xe8f2ff, 7, 12, 1.25); L.position.set(x, 4.6, z); P.add(L); }
    r.beaconL = new THREE.PointLight(0xffa000, 0, 7, 1.4); r.beaconL.position.set(4.2, 4.4, 2.5); P.add(r.beaconL);
    /* 바닥·천장·벽 */
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(11, 16), M(0xffffff, { r: .35, map: epoxyTex(c, [4, 6]) })); fl.rotation.x = -Math.PI / 2; P.add(fl);
    const ceT = ffuTex(c, [5.5, 8]); const ceM = M(0xffffff, { r: .9, map: ceT, e: 0xffffff, ei: .35 }); ceM.emissiveMap = ceT; const ce = new THREE.Mesh(new THREE.PlaneGeometry(11, 16), ceM); ce.rotation.x = Math.PI / 2; ce.position.y = 5; P.add(ce);
    const wm = M(0xffffff, { r: .7, map: cleanWallTex(c, [5, 1]) }), wm2 = M(0xffffff, { r: .7, map: cleanWallTex(c, [7, 1]) });
    P.add(plane(c, 11, 5, wm, 0, 2.5, -8, 0)); P.add(plane(c, 11, 5, wm, 0, 2.5, 8, Math.PI)); P.add(plane(c, 16, 5, wm2, -5.5, 2.5, 0, Math.PI / 2));
    /* 동쪽 벽: 관찰창(z −6.5~0.5, y 1.0~3.4) 둘레만 */
    const wE = M(0xffffff, { r: .7, map: cleanWallTex(c, [1, 1]) }); P.add(plane(c, 1.5, 5, wE, 5.5, 2.5, -7.25, -Math.PI / 2)); P.add(plane(c, 7.5, 5, M(0xffffff, { r: .7, map: cleanWallTex(c, [3, 1]) }), 5.5, 2.5, 4.25, -Math.PI / 2));
    P.add(plane(c, 7, 1.0, M(0xf2f5f7, { r: .7 }), 5.5, .5, -3, -Math.PI / 2)); P.add(plane(c, 7, 1.6, M(0xf2f5f7, { r: .7 }), 5.5, 4.2, -3, -Math.PI / 2));
    const frm = M(0x90a4ae, { m: .5, r: .35 }); P.add(at(box(.2, .12, 7.2, frm), 5.45, .98, -3)); P.add(at(box(.2, .12, 7.2, frm), 5.45, 3.42, -3)); for (const z of [-6.55, -3, .55]) P.add(at(box(.2, 2.5, .1, frm), 5.45, 2.2, z));
    const glass = new THREE.MeshStandardMaterial({ color: 0xbcd8ee, roughness: .05, metalness: .1, transparent: true, opacity: .12, depthWrite: false }); const gp = plane(c, 7, 2.4, glass, 5.48, 2.2, -3, -Math.PI / 2); gp.renderOrder = 2; P.add(gp);
    const wn = new THREE.Group(); wn.position.set(5.45, 0, -3); P.add(wn); hit(c, wn, .1, 2.4, 6.8, 0, 2.2, 0); obj('window', wn, [4.3, -3], '관찰창', 1.7);
    /* 창 너머 조립동(밤) */
    const W = new THREE.Group(); W.position.set(R1O.x, 0, R1O.z); P.add(W); const hs = hallShell(c, { lite: true, noR1: true }); W.add(hs.g);
    const er = rocketErector(c, true); er.g.position.set(0, PIV.y, PIV.z); W.add(er.g); const tp = transporter(c, true); W.add(tp.g); const cr = overheadCrane(c); cr.R.bridge.position.z = -17; W.add(cr.g);
    r.rcont = containerModel(c).g; W.add(r.rcont); r.rcont.position.set(CONT0.x, 0, CONT0.z);
    const hL = new THREE.PointLight(0xdfe8ff, 60, 40, 1.1); hL.position.set(-4, 16, -12); W.add(hL); const hL2 = new THREE.PointLight(0xdfe8ff, 30, 30, 1.2); hL2.position.set(4, 14, 4); W.add(hL2);
    /* 경고등(봉인 모드) */
    r.beacon = new THREE.Group(); r.beacon.position.set(4.2, 4.85, 2.5); P.add(r.beacon); r.beacon.add(at(cyl(.14, .16, .14, M(0x37474f), 12), 0, 0, 0)); r.bcap = at(new THREE.Mesh(new THREE.SphereGeometry(.13, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), M(0xffa000, { e: 0xff8f00, ei: 1.6, t: true, op: .85 })), 0, -.07, 0); r.bcap.rotation.x = Math.PI; r.beacon.add(r.bcap);
    /* 클린 벤치 + 꿈별이 쌍둥이 */
    const bn = new THREE.Group(); bn.position.set(.5, 0, -3.4); P.add(bn);
    bn.add(at(box(2.0, .08, .8, M(0xd9dee2, { r: .3, m: .5 })), 0, .9, 0)); for (const x of [-.9, .9]) for (const z of [-.33, .33]) bn.add(at(box(.05, .9, .05, M(0x90a4ae, { m: .5 })), x, .45, z));
    bn.add(at(box(2.1, .5, .9, M(0xeceff1, { r: .5 })), 0, 2.25, -.05)); bn.add(at(box(2.0, .02, .8, M(0xffffff, { e: 0xffffff, ei: .9 })), 0, 1.99, -.05)); bn.add(at(box(2.1, 1.1, .05, M(0xeceff1, { r: .5 })), 0, 1.45, -.47)); for (const x of [-1.03, 1.03]) bn.add(at(box(.04, 1.1, .9, M(0xeceff1)), x, 1.45, -.05));
    const sash = at(box(2.0, .55, .02, new THREE.MeshStandardMaterial({ color: 0xcfe8ff, transparent: true, opacity: .22, roughness: .05, depthWrite: false })), 0, 1.72, .38); sash.renderOrder = 2; bn.add(sash);
    const stand = at(cyl(.07, .1, .08, M(0x546e7a, { m: .5 }), 12), 0, .98, 0); bn.add(stand); const cs = cubesat(c, 2.2); cs.position.set(0, 1.02, 0); cs.rotation.y = .5; bn.add(cs); const tag = rbfTag(c); tag.scale.setScalar(1.2); tag.position.set(.2, .87, .17); tag.rotation.set(0, .5, .12); bn.add(tag);
    const nm = label(c, .9, .14, '꿈별이 쌍둥이 (지상 시험 모델)', '#ffffff', '#1f6fb2', 12); nm.position.set(0, .93, .41); nm.rotation.x = -.6; bn.add(nm);
    r.bat = new THREE.Group(); r.bat.position.set(-.55, .95, .15); bn.add(r.bat); for (const x of [0, .07]) { const b2 = cyl(.02, .02, .1, M(0x263238, { m: .3 }), 10); b2.rotation.z = Math.PI / 2; b2.position.set(x, 0, 0); r.bat.add(b2); }
    col(-.1, -3.4, .62); col(1.1, -3.4, .62); obj('twin', bn, [.5, -2.0], '꿈별이 쌍둥이', 1.6);
    /* 진공 체임버 */
    const ch = vacuumChamber(c); ch.g.position.set(-2.4, 0, -3.2); P.add(ch.g); r.ch = ch.R; col(-4.7, -3.2, 1.35); col(-3.4, -3.2, 1.35); col(-2.05, -1.45, .35);
    obj('chamber', ch.g, [-1.2, -3.2], '진공 체임버', 1.6);
    const tl = new THREE.Group(); tl.position.set(-3.3, 0, -.6); P.add(tl); tl.add(at(box(.06, 1.3, .06, M(0x90a4ae)), 0, .65, 0)); const tls = screen(c, 1.0, .72, 320, 230, (q, w, h) => { q.fillStyle = '#fffef5'; q.fillRect(0, 0, w, h); q.fillStyle = '#1f6fb2'; q.fillRect(0, 0, w, 38); TXT(q, '📋 TVC-2 시험 기록', w / 2, 20, 22, '#fff'); ['① 공기 빼기(압력 ↓) → 풍선 ?', '② 공기 넣기(압력 ↑) → 풍선 ?', '③ 영하 40 ℃로 식히기 → 풍선 ?'].forEach((s, i) => TXT(q, s, w / 2, 70 + i * 44, 19, '#263238')); TXT(q, '결과를 맞혀야 문이 열려요', w / 2, 205, 16, '#c62828'); });
    tls.position.set(.04, 1.5, 0); tls.rotation.y = Math.PI / 2; tl.add(tls); tl.add(at(box(.03, .78, 1.06, M(0x607d8b)), 0, 1.5, 0)); col(-3.3, -.6, .3); obj('tvlog', tl, [-2.0, -.4], '체임버 시험 기록판', 1.5);
    /* 에어 샤워(동쪽, 조립동으로) */
    const as = airShower(c); as.g.position.set(4.55, 0, 4.0); P.add(as.g); r.as = as.R; col(4.55, 3.2, .75); col(4.55, 4.8, .75); obj('airshower', as.g, [2.4, 4.0], '에어 샤워 문', 1.7);
    /* 화이트보드(서쪽 벽) */
    const wb = new THREE.Group(); wb.position.set(-5.2, 0, 2.2); P.add(wb); wb.add(at(box(.1, 1.3, 2.4, M(0x90a4ae, { m: .4 })), 0, 1.6, 0)); const wbs = screen(c, 2.3, 1.2, 640, 334, (q, w, h) => { q.fillStyle = '#fbfdff'; q.fillRect(0, 0, w, h);
      q.fillStyle = '#1565c0'; q.font = '30px Jua, sans-serif'; q.textAlign = 'left'; q.textBaseline = 'top'; q.fillText('6학년 2반 꿈별이 일기 ✏️', 20, 14); q.fillStyle = '#263238'; q.font = '22px Jua, sans-serif';
      ['· 크기 10 cm × 10 cm × 11.35 cm, 무게 1.2 kg', '· 내일 아침 7시 누리별 7호에 실려 우주로!', '· 운송 상자 포장 필름 = 상자를 빈틈없이 감쌀 넓이', '   → 그 넓이(cm²)가 상자 비밀번호 (한별 연구원)'].forEach((s, i) => q.fillText(s, 26, 70 + i * 40));
      q.strokeStyle = '#c62828'; q.lineWidth = 3; q.beginPath(); q.ellipse(470, 250, 120, 40, -.05, 0, 7); q.stroke(); q.fillStyle = '#c62828'; q.fillText('우리 위성 화이팅!', 380, 238); });
    wbs.position.set(.06, 1.6, 0); wbs.rotation.y = Math.PI / 2; wb.add(wbs); col(-5.1, 2.2, .3); obj('board', wb, [-3.9, 2.2], '화이트보드', 1.7);
    /* 운송 상자 */
    const bx = new THREE.Group(); bx.position.set(-1.8, 0, 5.7); P.add(bx); bx.add(at(box(1.1, .2, .8, M(0x546e7a, { m: .4 })), 0, .25, 0)); for (const [x, z] of [[-.45, -.3], [.45, -.3], [-.45, .3], [.45, .3]]) bx.add(at(sph(.07, M(0x212121), 8), x, .08, z));
    bx.add(at(box(.9, .45, .6, M(0xb0bec5, { r: .45, m: .5 })), 0, .58, 0)); r.lid = new THREE.Group(); r.lid.position.set(0, .81, -.3); bx.add(r.lid); r.lid.add(at(box(.92, .05, .62, M(0x90a4ae, { r: .4, m: .5 })), 0, 0, .3));
    const kp = screen(c, .26, .12, 128, 60, (q, w, h) => { q.fillStyle = '#102030'; q.fillRect(0, 0, w, h); TXT(q, '_ _ _ _', w / 2, h / 2, 30, '#5aff8a'); }); kp.position.set(0, .62, .305); bx.add(kp);
    for (const [s, x, y, z, ry] of [['가로 30 cm', 0, .45, .306, 0], ['세로 20 cm', .455, .58, 0, Math.PI / 2], ['높이 15 cm', -.455, .58, 0, -Math.PI / 2]]) { const t = label(c, .36, .07, s, '#ffffff', '#263238', 13); t.position.set(x, y, z); t.rotation.y = ry; bx.add(t); }
    col(-1.8, 5.7, .65); obj('box', bx, [-1.8, 4.4], '운송 상자', 1.5);
    /* 점검 콘솔(남쪽 벽) */
    const cn = new THREE.Group(); cn.position.set(1.4, 0, 7.4); cn.rotation.y = Math.PI; P.add(cn); cn.add(at(box(2.6, .8, .7, M(0xeceff1, { r: .5 })), 0, .4, 0)); cn.add(at(box(2.7, .05, .8, M(0x90a4ae)), 0, .82, 0));
    r.conScr = screen(c, 1.0, .58, 360, 210, (q, w, h) => { q.fillStyle = '#071425'; q.fillRect(0, 0, w, h); TXT(q, '누리별 7호 실시간 감시', w / 2, 20, 20, '#90caf9'); [['1단 추진제', '정상', '#7CFF8A'], ['2단 추진제', '정상', '#7CFF8A'], ['꿈별이(위성)', '잠자는 중', '#7CFF8A'], ['2단 헬륨 감시 센서', '연결 끊김 ?', '#ffcc00']].forEach(([a2, b2, cc], i) => { q.fillStyle = '#e3f2fd'; q.font = '17px Jua, sans-serif'; q.textAlign = 'left'; q.fillText(a2, 18, 62 + i * 36); q.fillStyle = cc; q.textAlign = 'right'; q.fillText(b2, w - 18, 62 + i * 36); }); TXT(q, '롤아웃 04:00 · 발사 07:00', w / 2, h - 14, 15, '#90caf9'); });
    r.conScr.position.set(-.6, 1.25, .1); r.conScr.rotation.y = 0; r.conScr.rotation.x = -.12; cn.add(r.conScr); cn.add(at(box(1.06, .64, .05, M(0x263238)), -.6, 1.25, .07)); const s2 = screen(c, .8, .48, 300, 180, (q, w, h) => { q.fillStyle = '#071425'; q.fillRect(0, 0, w, h); q.strokeStyle = '#4fc3f7'; q.lineWidth = 2; q.beginPath(); for (let x = 0; x < w; x += 4) q.lineTo(x, h / 2 + Math.sin(x / 18) * 30 * Math.sin(x / 90)); q.stroke(); TXT(q, '7호 신호', w / 2, 20, 18, '#90caf9'); }); s2.position.set(.7, 1.2, .1); s2.rotation.x = -.12; cn.add(s2); cn.add(at(box(.86, .54, .05, M(0x263238)), .7, 1.2, .07));
    col(.6, 7.4, .5); col(1.4, 7.4, .5); col(2.2, 7.4, .5); obj('console', cn, [1.4, 6.2], '점검 콘솔', 1.5);
    /* 공구 벽(남쪽 벽 서쪽) */
    const tw = new THREE.Group(); tw.position.set(-4.2, 0, 7.95); tw.rotation.y = Math.PI; P.add(tw); tw.add(at(new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.3), M(0xffffff, { r: .8, map: c.ctex(380, 260, (q, w, h) => { q.fillStyle = '#e8edf0'; q.fillRect(0, 0, w, h); q.fillStyle = '#b0bec5'; for (let x = 10; x < w; x += 16) for (let y = 10; y < h; y += 16) q.fillRect(x, y, 3, 3); const sh = (x, y, ww, hh, nm2) => { q.fillStyle = '#37474f'; q.fillRect(x, y, ww, hh); q.fillStyle = '#fff'; q.font = '14px sans-serif'; q.textAlign = 'center'; q.fillText(nm2, x + ww / 2, y + hh + 16); }; sh(26, 30, 20, 120, '드라이버'); sh(76, 30, 24, 110, '펜치'); q.strokeStyle = '#c62828'; q.lineWidth = 3; q.setLineDash([6, 4]); q.strokeRect(130, 40, 150, 26); q.setLineDash([]); q.fillStyle = '#c62828'; q.font = '15px sans-serif'; q.textAlign = 'center'; q.fillText('우주용 토크 렌치 → 진공 시험 중!', 205, 92); sh(310, 30, 26, 100, '집게'); }) })), 0, 1.5, 0));
    for (const [x, y, w2, h2, cc] of [[-.73, 1.55, .08, .5, 0xf44336], [-.47, 1.57, .1, .45, 0x1565c0], [.7, 1.6, .1, .4, 0x2e7d32]]) tw.add(at(box(w2, h2, .04, M(cc, { r: .5 })), x, y, .03));
    obj('toolwall', tw, [-4.2, 6.7], '공구 벽', 1.5);
    /* 진동 시험기 · 사물함 · 방진복 (헛다리) */
    const sk = new THREE.Group(); sk.position.set(-4.0, 0, -6.8); P.add(sk); sk.add(at(box(1.4, .7, 1.1, M(0x455a64, { m: .4 })), 0, .35, 0)); sk.add(at(box(1.0, .08, .8, M(0xb0bec5, { m: .7, r: .3 })), 0, .74, 0)); r.shTop = sk.children[1]; const sl = label(c, 1.2, .2, '진동 시험기', '#455a64', '#fff', 16); sl.position.set(0, .45, .56); sk.add(sl); col(-4.0, -6.8, .8); obj('shaker', sk, [-2.6, -6.6], '진동 시험기', 1.5);
    const lk = new THREE.Group(); lk.position.set(-1.0, 0, -7.6); P.add(lk); for (let i = 0; i < 3; i++) { lk.add(at(box(.5, 1.9, .5, M(0xcfd8dc, { r: .45, m: .3 })), -.52 + i * .52, .95, 0)); lk.add(at(box(.04, .18, .03, M(0x607d8b)), -.52 + i * .52 + .15, 1.1, .26)); } col(-1.0, -7.6, .7); obj('lockers', lk, [-1.0, -6.4], '사물함', 1.4);
    const gw = new THREE.Group(); gw.position.set(2.6, 0, -7.4); P.add(gw); gw.add(at(box(1.6, .45, .45, M(0xb0bec5)), 0, .23, .2)); for (let i = 0; i < 4; i++) { const suit = new THREE.Group(); suit.position.set(-.6 + i * .4, 0, -.45); gw.add(suit); suit.add(at(box(.34, .9, .12, M(0xf5f7fa, { r: .9 })), 0, 1.5, 0)); suit.add(at(sph(.13, M(0xf5f7fa, { r: .9 }), 10), 0, 2.08, 0)); suit.add(at(box(.36, .03, .13, M(0x1f6fb2)), 0, 1.75, 0)); } const gl2 = label(c, 1.6, .22, '방진복 입는 곳', '#1f6fb2', '#fff', 16); gl2.position.set(0, 2.5, -.5); gw.add(gl2); col(2.6, -7.2, .7); obj('gown', gw, [2.6, -6.2], '방진복 입는 곳', 1.4);
    /* 바닥 끈끈이 매트 · 배관 */ P.add(at(box(1.6, .01, 1.1, M(0x90caf9, { r: .9 })), 2.4, .005, 4.0));
    return r;
  },
  objects: {
    twin(a) { const first = !a.has('battery') && !a.flag('batTaken');
      a.look('🛰️ 꿈별이 쌍둥이', `<p>우리 반이 만든 큐브위성 <b>꿈별이</b>의 쌍둥이예요. 진짜 꿈별이는 지금 조립동 로켓 꼭대기 <b>페어링</b> 안에서 출발을 기다려요.</p><p>귀퉁이에 빨간 리본이 달려 있어요. <b>REMOVE BEFORE FLIGHT</b> — “날기 전에 꼭 빼세요.” 이 리본이 달린 핀이 꽂혀 있으면 위성 전원이 켜지지 않는대요. 진짜 꿈별이는 어제 리본을 떼었어요.</p><p>배 속에는 지상 시험용 <b>AA 건전지 2개</b>가 들어 있어요.${first ? ' <b>잠깐 빌려 갈게, 쌍둥이야!</b>' : ''}</p>`, 'n_twin');
      if (first) { a.setFlag('batTaken'); a.done('twin'); a.refs.bat.visible = false; setTimeout(() => a.give('battery', '꿈별이 쌍둥이의 시험용 건전지예요.'), 400); } },
    board(a) { a.look('📝 화이트보드', `<p><b>6학년 2반 꿈별이 일기</b></p><ul><li>크기 10 cm × 10 cm × 11.35 cm, 무게 1.2 kg</li><li>내일 아침 7시 누리별 7호에 실려 우주로!</li><li>운송 상자 포장 필름 = 상자를 <b>빈틈없이 감쌀 넓이</b><br>→ 그 넓이(cm²)가 상자 비밀번호 <small>(한별 연구원)</small></li></ul><p class="small">운송 상자 옆면마다 길이 스티커가 붙어 있어요.</p>`, 'n_board'); a.done('board'); },
    box(a) { if (a.flag('boxOpen')) return a.look('📦 운송 상자', '<p>상자는 비었어요. 꿈별이는 이 상자를 타고 우주 센터에 왔었대요.</p>');
      a.lock({ type: 'number', title: '📦 꿈별이 운송 상자', intro: `${boxSVG()}<p>“포장 필름은 상자를 빈틈없이 감쌀 만큼” — 필름 넓이(cm²)를 누르세요.</p>`, answer: '2700', max: 5, placeholder: 'cm²',
        wrong: v => { const n = +v; if (n === 9000) return '그건 상자의 부피(cm³)예요. 감싸는 건 겉면이에요!'; if (n === 1350) return '한 쌍씩 마주 보는 면이 두 개씩 있어요. 두 배!'; if (n === 600 || n === 300 || n === 450) return '면 하나의 넓이예요. 여섯 면을 다 더해요.'; return '딸깍… 안 열려요. 여섯 면의 넓이를 모두 더해 봐요.'; },
        ok: '삑! 상자 뚜껑이 열렸어요.', onSolve: () => { a.setFlag('boxOpen'); a.done('box'); setTimeout(() => { a.give('card', '한별 연구원의 출입 카드예요.'); setTimeout(() => a.look('📝 상자 속 쪽지', '<p>“봉인 모드에 갇히면 에어 샤워 문에 이 카드를 대. 그리고 우주용 토크 렌치는 체임버에서 진공 시험 중이야. 시험 결과를 맞히면 문이 열려. — 한별”</p>', 'n_boxnote'), 1800); }, 1300); } }); },
    tvlog(a) { a.look('📋 TVC-2 시험 기록판', `<p>진공 체임버 안에는 입구를 꽉 묶은 <b>빨간 풍선</b>과 우주용 공구가 들어 있어요. 우주는 공기가 거의 없고 아주 차가워서, 우주로 갈 물건은 여기서 먼저 시험해요.</p><table class="rec"><tr><th>시험</th><th>체임버 안</th><th>풍선은?</th></tr><tr><td>①</td><td>공기를 뺀다 (압력 ↓)</td><td>?</td></tr><tr><td>②</td><td>공기를 다시 넣는다 (압력 ↑)</td><td>?</td></tr><tr><td>③</td><td>영하 40 ℃로 식힌다 (온도 ↓)</td><td>?</td></tr></table><p class="small">“결과 세 개를 조작판 다이얼에 맞히면 시험 끝, 문이 열려요.”</p>`, 'n_tvlog'); a.done('tvlog'); },
    chamber(a) { if (a.flag('tvOpen')) { if (!a.has('wrench') && !a.flag('wrenchTaken')) { a.setFlag('wrenchTaken'); a.refs.ch.tool.visible = false; a.done('chamber'); return a.give('wrench', '우주에서도 쓸 수 있는 토크 렌치. 볼트를 알맞은 힘으로 조여요.'); } return a.look('🔩 진공 체임버', '<p>문이 열린 체임버 안에 빨간 풍선만 남았어요.</p>'); }
      const W3 = ['▲ 커져요', '▼ 작아져요', '= 그대로'];
      a.lock({ type: 'dial', title: '🔩 TVC-2 조작판', intro: '<p>시험 기록판의 ① ② ③에서 <b>풍선</b>은 어떻게 될까요? 다이얼을 차례로 맞추세요.</p>', wheels: [W3, W3, W3], answer: ['▲ 커져요', '▼ 작아져요', '▼ 작아져요'], no: '삐— 시험 결과가 맞지 않아요. 기체는 압력과 온도에 따라 부피가 바뀌어요.', ok: '시험 끝! 쉬이익— 공기가 들어오고 문이 열려요.',
        onSolve: () => { a.setFlag('tvOpen'); } }); },
    console(a) { a.look('🖥️ 점검 콘솔', `<p><b>누리별 7호 실시간 감시</b></p><ul><li>1단·2단 추진제 — 정상</li><li>꿈별이(위성) — 잠자는 중</li><li>2단 헬륨 감시 센서 — <b style="color:#e65100">연결 끊김 ?</b></li></ul><p>롤아웃(로켓을 발사대로 옮기기) <b>새벽 4시</b> · 발사 <b>아침 7시</b>.</p><p class="small">헬륨은 연료 탱크를 꾹 눌러서 연료를 엔진으로 밀어 보내는 기체래요. 감시 센서가 끊겼다니… 괜찮을까?</p>`, 'n_console'); a.done('console'); },
    window(a) { a.look('🪟 관찰창', '<p>창 너머 <b>로켓 조립동</b>에 누리별 7호가 누워 있어요. 길이 32 m, 하얀 몸통에 ‘누리별 7호’. 맨 앞 뾰족한 페어링 안에 꿈별이가 있어요.</p><p>무전기 속삭임은 저쪽에서 오는 것 같아요… “쉬이이…”</p>'); a.done('window'); },
    toolwall(a) { a.look('🧰 공구 벽', '<p>공구 모양 그림자가 그려진 벽이에요. 한 칸이 비어 있어요: <b>“우주용 토크 렌치 → 진공 시험 중!”</b></p>', 'n_tool'); a.done('toolwall'); },
    airshower(a, used) { const R = a.refs;
      if (!a.flag('asOpen')) { if (used === 'card') { a.setFlag('asOpen'); a.done('airshower'); a.take('card'); a.toast('삑! 초록불. 봉인 모드 비상 해제 — 에어 샤워 문이 열려요.', 2600); return setTimeout(() => goAir(a, 1), 1400); } if (used) return a.wrongItem(); return a.toast('🔒 봉인 모드: 연구원 카드를 대세요.', 2200); }
      goAir(a, 1); },
    shaker(a) { a.look('📳 진동 시험기', '<p>로켓이 날아오를 때 덜덜 떨리는 것을 미리 흉내 내는 기계예요. 꿈별이도 여기서 3분 동안 덜덜덜 시험을 통과했대요.</p>'); },
    lockers(a) { a.look('🗄️ 사물함', '<p>연구원들의 사물함이에요. 모두 잠겨 있고, 한 칸에 ‘6학년 2반 응원 편지 보관’ 스티커가 붙어 있어요.</p>'); },
    gown(a) { a.look('🥼 방진복 입는 곳', '<p>클린룸에 들어올 때 입는 하얀 방진복이에요. 머리카락 한 올, 먼지 한 톨도 위성에는 큰일이래요. 나도 지금 방진복 차림이에요.</p>'); },
  },
  onFrame(dt, tt, a) {
    const r = a.refs; if (!r || !r.P) return; const C = r.camR; if (C && C.far !== 180) { C.far = 180; C.updateProjectionMatrix(); }
    r.beacon.rotation.y += dt * 4; r.beaconL.intensity = a.flag('asOpen') ? 0 : 2.5 + Math.sin(tt * 8) * 1.5; r.bcap.material.emissiveIntensity = a.flag('asOpen') ? .2 : 1.6;
    if (r.as) r.as.led.material.emissive.set(a.flag('asOpen') ? 0x00e676 : 0xff1744);
    r.rcont.position.set(a.flag('cranedDone') ? CONTP.x : CONT0.x, 0, a.flag('cranedDone') ? CONTP.z : CONT0.z);
    /* 체임버 시험 연출 */
    if (a.flag('tvOpen')) { if (r.tvT === undefined) r.tvT = a.flag('tvShown') ? 99 : 0; r.tvT += dt; const t = r.tvT; const ch = r.ch;
      const p = t < 1.6 ? .55 - .5 * sm(t, 0, 1.6) : t < 3.2 ? .05 + .7 * sm(t, 1.6, 3.2) : .75 - .7 * sm(t, 3.2, 4.4); const bs = t < 1.6 ? 1 + .8 * sm(t, 0, 1.6) : t < 3.2 ? 1.8 - 1.0 * sm(t, 1.6, 3.2) : t < 4.4 ? .8 - .15 * sm(t, 3.2, 4.4) : .65 + .35 * sm(t, 4.6, 6); ch.balloon.scale.setScalar(bs);
      if (!r.gp || Math.abs(r.gp - p) > .02) { r.gp = p; redraw(ch.gauge.material.map, (q, w, h) => drawGauge(q, w, h, p)); }
      ch.door.rotation.y = -1.7 * sm(t, 4.6, 6.0); ch.wheel.rotation.x = t * 2 * (t < 4.6 ? 1 : 0);
      if (t > 6 && !a.flag('tvShown')) { a.setFlag('tvShown'); a.toast('체임버 문이 열렸어요! 안에 <b>우주용 토크 렌치</b>가 있어요.', 2800); } }
    if (a.S && a.S.started && !a.flag('radio0')) { a.setFlag('radio0'); a.give('radio', '발사 전야 캠프 기념품. 7번 채널에서 이상한 속삭임이 들려요.'); }
    /* 무전기 속삭임 */ whisper(a, dt, r);
  },
};
function goAir(a, to) { a.toast('쉬이이익— 에어 샤워 바람이 몸에 붙은 먼지를 털어 줘요!', 1800); a.beep(240, .5, 'sawtooth', .03); setTimeout(() => a.beep(200, .4, 'sawtooth', .025), 350); setTimeout(() => a.goRoom(to), 900); }
const WH = { t: 25 };
function whisper(a, dt, r) { if (a.flag('fixed')) return; if (!a.has('radio')) return; WH.t -= dt; if (WH.t < 0) { WH.t = 46; a.toast('📻 지지직… “쉬이이… 아직… 아니야…”', 3000); a.beep(130, .6, 'sawtooth', .02); } }

/* ===================== 방 2: 로켓 조립동 (허브) ===================== */
const room2 = {
  id: 'hall', name: '로켓 조립동',
  bounds: { type: 'rect', hw: 13, hd: 22 },
  start: { x: -11.4, z: -8, yaw: -Math.PI / 2 },
  backStart: { x: 11.4, z: 6, yaw: Math.PI / 2 },
  bg: 0x05080e, exposure: 1.2, models: ['forklift', 'transporter'], decoys: ['bottles', 'scaffold', 'forklift', 'tminus'],
  intro: '높이 24 m, 커다란 조립동이에요. 누워 있는 누리별 7호가 끝도 없이 길어요. 무전기 속삭임이 더 또렷해졌어요…',
  hints: [
    '서쪽 벽의 파란 <b>컨테이너</b>(누설 점검 장비)는 문이 벽을 보고 있어서 못 열어요. <b>크레인 조종판</b> 옆 <b>작업 쪽지</b>를 읽고 크레인으로 옮겨요. 동쪽 벽 <b>2층 계단 문</b>의 휘장도 살펴봐요.',
    '쪽지의 프로그램은 컨테이너를 <b>P에서 지금 자리로</b> 옮긴 길이에요. 거꾸로 돌아가려면 <b>순서를 뒤집고 방향도 반대로</b>! 계단 문: 파란 고리 넓이 = 큰 원 넓이 − 노란 원 넓이(원주율 3.14). 이음매 찾기: 탐지기(건전지 넣기) → 검지액으로 거품 확인 → 렌치로 조이기.',
    '크레인: <b>↑ ↑ ↑ → → → → ↓ ↓</b>. 계단 문: 3.14 × 20 × 20 − 3.14 × 10 × 10 = <b>942</b>. 탐지기 + 건전지를 합쳐 골라 들고 <b>③번 이음매</b>에 대면 삐삐삐! → 검지액을 뿌리면 거품 → 토크 렌치로 조여요.',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; SEED = 3501;
    const r = { P, camR: c.camera };
    r.hemi = new THREE.HemisphereLight(0xc9d6e6, 0x59606a, 1.0); P.add(r.hemi); P.add(new THREE.AmbientLight(0x6a7585, .5));
    for (const [x, z] of [[-6, -12], [6, -12], [-6, 4], [6, 4], [0, 16]]) { const L = new THREE.PointLight(0xfff3e0, 110, 38, 1.15); L.position.set(x, 18, z); P.add(L); }
    const S = new THREE.Group();
    const hs = hallShell(c, {}); S.add(hs.g); r.hs = hs.R;
    /* 바깥(문이 열리면 보여요) */
    r.out = outdoor(c, {}); P.add(r.out.g); r.out.g.visible = false;
    r.sky = skySphere(c, nightSkyTex(c, { dawn: 'rgba(90,120,200,.35)' }), 170); P.add(r.sky); r.sky.visible = false;
    r.outL = new THREE.PointLight(0xfff0d0, 0, 60, 1.0); r.outL.position.set(0, 20, PAD_Z); P.add(r.outL);
    /* 이송차 · 로켓 · 유압 기둥 */
    r.T = transporter(c, false); P.add(r.T.g); r.E = rocketErector(c, false); r.E.g.position.set(0, PIV.y, PIV.z); P.add(r.E.g); r.rams = ramSet(c); P.add(r.rams.g); updateRams(THREE, r);
    for (let z = -16.5; z <= 17; z += 1.6) col(0, z, 3.15); col(2.1, 18.8, 1.55); col(.5, 18.8, 1.2);
    /* 천장 크레인 */
    r.cr = overheadCrane(c); P.add(r.cr.g); r.cr.R.bridge.position.z = -17; r.cr.R.trolley.position.x = 0; r.chains = chainSet(c); r.cr.R.block.add(r.chains); r.chains.position.y = -.6; r.chains.visible = false;
    /* 컨테이너(움직이는 충돌) */
    const ct = containerModel(c); r.cont = ct; ct.g.position.set(CONT0.x, 0, CONT0.z); P.add(ct.g); r.cc = { x: CONT0.x, z: CONT0.z, on: true };
    const kitIn = new THREE.Group(); kitIn.position.set(-.5, 0, 0); ct.g.add(kitIn); r.kitIn = kitIn; kitIn.add(at(box(.6, .7, 2.0, M(0x607d8b, { m: .3 })), 0, .35, 0)); r.kDet = at(box(.32, .18, .24, M(0xffb300, { r: .45 })), -.05, .8, -.4); kitIn.add(r.kDet); r.kSoap = new THREE.Group(); r.kSoap.position.set(-.05, .7, .4); kitIn.add(r.kSoap); r.kSoap.add(at(cyl(.06, .06, .22, M(0x29b6f6, { r: .3 }), 10), 0, .11, 0)); r.kSoap.add(at(cyl(.03, .04, .08, M(0xffffff), 8), 0, .26, 0));
    for (const dz of [-1.5, 0, 1.5]) col({ valueOf: () => r.cc.on ? r.cc.x : 999 }, { valueOf: () => r.cc.z + dz }, 1.3);
    const cHit = new THREE.Group(); cHit.position.set(CONT0.x + 1.25, 0, CONT0.z); P.add(cHit); hit(c, cHit, .2, 2.6, 4, 0, 1.3, 0); r.cHit = cHit; obj('container', cHit, [-9.0, 6.5], '파란 컨테이너', 1.7);
    const pHit = new THREE.Group(); pHit.position.set(CONTP.x - 1.25, 0, CONTP.z); P.add(pHit); hit(c, pHit, .2, 2.6, 4, 0, 1.3, 0); obj('kit', pHit, [8.4, -4], '컨테이너 P 자리', 1.8);
    /* 헬륨 배관(서쪽 벽) + 이음매 넷 */
    const pm = M(0xb0bec5, { r: .3, m: .7 }), fm = M(0x78909c, { r: .35, m: .6 });
    S.add(rod(c, [-12.75, 1.1, 13.4], [-12.75, 1.1, -2.5], .07, pm, 10)); S.add(rod(c, [-12.75, 1.1, -2.5], [-12.75, .25, -2.5], .07, pm, 10)); S.add(rod(c, [-12.75, .25, -2.5], [-3.4, .25, -2.5], .07, pm, 10)); S.add(rod(c, [-3.4, .25, -2.5], [-3.1, 1.5, -2.5], .07, pm, 10));
    for (let z = 12; z > -2; z -= 2.2) S.add(at(box(.3, .08, .12, M(0x455a64)), -12.85, 1.0, z));
    S.add(at(box(6, .2, .5, M(0x546e7a)), -6.4, .1, -2.5));
    r.joints = []; JOINT_Z.forEach((z, i) => { const j = new THREE.Group(); j.position.set(-12.75, 0, z); P.add(j); const f = cyl(.17, .17, .12, fm, 18); f.rotation.x = Math.PI / 2; f.position.y = 1.1; j.add(f); for (let k = 0; k < 6; k++) { const a2 = k / 6 * Math.PI * 2; const b2 = cyl(.025, .025, .18, M(0xcfd8dc, { m: .8 }), 6); b2.rotation.x = Math.PI / 2; b2.position.set(Math.cos(a2) * .13, 1.1 + Math.sin(a2) * .13, 0); j.add(b2); }
      const t = label(c, .32, .22, '①②③④'[i], '#ffd54f', '#1b1b1b', 26); t.position.set(.25, 1.48, 0); t.rotation.y = Math.PI / 2; j.add(t); hit(c, j, .5, .6, .6, .1, 1.1, 0); r.joints.push(j);
      obj('j' + (i + 1), j, [-11.4, z], `${'①②③④'[i]}번 이음매`, 2.1); });
    /* 거품 */ r.bub = new THREE.Group(); r.bub.position.set(-12.6, 1.1, JOINT_Z[LEAK]); P.add(r.bub); const bm = new THREE.MeshStandardMaterial({ color: 0xe1f5fe, roughness: .05, metalness: .1, transparent: true, opacity: .55, depthWrite: false }); r.bubs = []; for (let i = 0; i < 26; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), bm); b.userData = { a: rr() * Math.PI * 2, rr: .08 + rr() * .1, ph: rr(), sp: .4 + rr() * .6, s: .012 + rr() * .028 }; r.bub.add(b); r.bubs.push(b); } r.bub.visible = false;
    /* 헬륨 공급 패널 */
    const hp = new THREE.Group(); hp.position.set(-12.9, 0, 13.6); P.add(hp); hp.add(at(box(.2, 1.9, 1.6, M(0x90a4ae, { m: .4, r: .4 })), 0, 1.4, 0)); r.heG = screen(c, .7, .7, 200, 200, (q, w, h) => drawHeGauge(q, w, h, .62)); r.heG.position.set(.12, 1.7, 0); r.heG.rotation.y = Math.PI / 2; hp.add(r.heG); const hl = label(c, 1.4, .26, '2단 헬륨 공급 패널', '#5d4037', '#fff', 18); hl.position.set(.12, 2.55, 0); hl.rotation.y = Math.PI / 2; hp.add(hl); col(-12.7, 13.6, .5); obj('hepanel', hp, [-11.5, 13.6], '헬륨 공급 패널', 1.6);
    /* 1호 청음 마이크 상자 */
    const mc = new THREE.Group(); mc.position.set(-12.85, 0, -2.5); P.add(mc); mc.add(at(box(.3, .45, .5, M(0x6d4c41, { r: .7 })), 0, 2.2, 0)); mc.add(at(cyl(.09, .11, .14, M(0x263238), 12), .2, 2.2, 0)).children; mc.children[1].rotation.z = Math.PI / 2; for (let k = 0; k < 4; k++) mc.add(at(box(.02, .3, .02, M(0x111111)), .17, 2.2, -.15 + k * .1)); r.micLed = at(sph(.03, M(0x330000, { e: 0xff1744, ei: 1.5 }), 8), .16, 2.48, .18); mc.add(r.micLed); mc.add(rod(c, [0, 1.98, 0], [0, 1.2, 0], .015, M(0x111111), 4)); const ml = label(c, .9, .2, '청음 마이크 · CH 7', '#6d4c41', '#fff', 14); ml.position.set(.16, 2.6, 0); ml.rotation.y = Math.PI / 2; mc.add(ml); obj('mic', mc, [-11.4, -2.5], '낡은 마이크 상자', 1.6);
    /* 로켓 살펴보기 */
    const e1 = new THREE.Group(); e1.position.set(-3.4, 0, 14.6); P.add(e1); hit(c, e1, .4, 3, 3, 0, 2.5, 0); obj('engine', e1, [-4.6, 14.6], '1단 엔진', 1.8);
    const e2 = new THREE.Group(); e2.position.set(-3.4, 0, -2.5); P.add(e2); hit(c, e2, .4, 3, 3, 0, 2.5, 0); obj('stage2', e2, [-4.6, -1.0], '2단과 연결 장치', 1.8);
    const e3 = new THREE.Group(); e3.position.set(-3.4, 0, -14.0); P.add(e3); hit(c, e3, .4, 3, 4, 0, 3.2, 0); obj('fairing', e3, [-4.6, -14.0], '페어링(로켓 머리)', 1.8);
    /* 운전칸 */ const cb = new THREE.Group(); cb.position.set(3.5, 0, 18.8); P.add(cb); hit(c, cb, .3, 2.5, 2.5, 0, 2.6, 0); obj('cab', cb, [4.9, 18.8], '이송차 운전칸', 1.6);
    /* 큰 문 */ const bd = new THREE.Group(); bd.position.set(-5.2, 0, 21.8); P.add(bd); hit(c, bd, 3, 6, .3, 0, 3, 0); obj('bigdoor', bd, [-5.2, 20.6], '큰 문', 1.8);
    /* 2층 계단 문 + 휘장 */
    const sd = new THREE.Group(); sd.position.set(12.92, 0, 6); P.add(sd); sd.add(at(box(.12, 2.4, 1.3, M(0x8d6e63, { r: .6 })), 0, 1.2, 0)); sd.add(at(box(.14, 2.5, .1, M(0x4e342e)), 0, 1.25, .68)); sd.add(at(box(.14, 2.5, .1, M(0x4e342e)), 0, 1.25, -.68)); sd.add(at(box(.14, .1, 1.45, M(0x4e342e)), 0, 2.48, 0));
    const pt2 = new THREE.Mesh(new THREE.CircleGeometry(.4, 40), new THREE.MeshBasicMaterial({ map: c.ctex(256, 256, (q, w, h) => { q.fillStyle = '#1565c0'; q.beginPath(); q.arc(128, 128, 126, 0, 7); q.fill(); q.fillStyle = '#ffd54f'; q.beginPath(); q.arc(128, 128, 63, 0, 7); q.fill(); q.fillStyle = '#c62828'; q.beginPath(); q.moveTo(128, 90); q.lineTo(142, 125); q.lineTo(114, 125); q.fill(); q.fillRect(118, 125, 20, 34); TXT(q, '누리별 1호', 128, 36, 26, '#fff'); TXT(q, '1996', 128, 222, 24, '#fff'); }) })); pt2.position.set(-.08, 1.55, 0); pt2.rotation.y = -Math.PI / 2; sd.add(pt2);
    r.sdKp = at(box(.06, .2, .14, M(0x263238)), -.08, 1.15, -.5); sd.add(r.sdKp); r.sdLed = at(sph(.025, M(0x330000, { e: 0xff1744, ei: 1.5 }), 8), -.12, 1.28, -.5); sd.add(r.sdLed);
    const sdl = label(c, 1.8, .3, '2층 · 누리별 1호 기념 통제실', '#4e342e', '#ffe0b2', 15); sdl.position.set(-.08, 2.8, 0); sdl.rotation.y = -Math.PI / 2; sd.add(sdl); obj('stairdoor', sd, [11.6, 6], '2층 계단 문', 1.7);
    /* 크레인 조종판 + 작업 쪽지 */
    const cp = new THREE.Group(); cp.position.set(-12.2, 0, -14.6); P.add(cp); cp.add(at(box(.7, 1.1, .7, M(0xf2b705, { r: .5 })), 0, .55, 0)); const cps = screen(c, .62, .46, 240, 180, (q, w, h) => { q.fillStyle = '#0b1d10'; q.fillRect(0, 0, w, h); q.strokeStyle = '#7CFF8A'; for (let i = 0; i <= 5; i++) { q.beginPath(); q.moveTo(20 + i * 40, 30); q.lineTo(20 + i * 40, 168); q.stroke(); } for (let j = 0; j <= 6; j++) { q.beginPath(); q.moveTo(20, 30 + j * 23); q.lineTo(220, 30 + j * 23); q.stroke(); } q.fillStyle = '#7CFF8A'; q.fillRect(100, 56, 40, 108); TXT(q, '천장 크레인', w / 2, 14, 18, '#7CFF8A'); });
    cps.position.set(.36, 1.25, 0); cps.rotation.set(0, Math.PI / 2, 0); cps.rotateX(-.5); cp.add(cps); for (let i = 0; i < 4; i++) cp.add(at(box(.05, .06, .06, M([0x2e7d32, 0xc62828, 0x1565c0, 0xfdd835][i])), .36, 1.0, -.18 + i * .12));
    col(-12.2, -14.6, .5); obj('crane', cp, [-11.0, -14.6], '크레인 조종판', 1.6);
    const cl = new THREE.Group(); cl.position.set(-12.93, 0, -17.2); P.add(cl); cl.add(at(box(.04, .42, .32, M(0x8d6e63)), 0, 1.5, 0)); cl.add(at(box(.02, .36, .28, M(0xfffdf5)), .03, 1.48, 0)); obj('clip', cl, [-11.7, -17.4], '작업 쪽지', 1.5);
    /* 헛다리: 가스통 묶음 · 작업 발판 · 지게차 · 카운트다운 판 */
    const gb = gasBottles(c); gb.position.set(-11.6, 0, 17.2); gb.rotation.y = Math.PI / 2; P.add(gb); col(-11.6, 17.2, 1.3); obj('bottles', gb, [-9.8, 17.2], '헬륨 가스통 묶음', 1.6);
    const sf = scaffoldTower(c, 2.4, 2.4, 8); sf.position.set(6.6, 0, -13.4); P.add(sf); col(6.6, -13.4, 1.6); obj('scaffold', sf, [8.9, -11.6], '작업 발판 탑', 1.6);
    const fk = new THREE.Group(); fk.position.set(8.4, 0, 12.5); fk.rotation.y = -.5; P.add(fk); const fkM = c.MD('forklift'); if (fkM) fk.add(fkM); else { fk.add(at(box(1.2, .9, 2.0, M(0xf57c00, { r: .5 })), 0, .75, 0)); fk.add(at(box(1.1, .9, .9, M(0x37474f)), 0, 1.6, .3)); for (const x of [-.25, .25]) fk.add(at(box(.1, 2.4, .1, M(0x263238)), x, 1.3, -1.05)); for (const x of [-.25, .25]) fk.add(at(box(.12, .06, 1.1, M(0x263238)), x, .12, -1.6)); for (const [x, z] of [[-.6, .6], [.6, .6], [-.6, -.6], [.6, -.6]]) { const w2 = cyl(.3, .3, .25, M(0x111111), 12); w2.rotation.z = Math.PI / 2; w2.position.set(x, .3, z); fk.add(w2); } } col(8.4, 12.5, 1.3); obj('forklift', fk, [10.4, 11.0], '지게차', 1.6);
    const tm = new THREE.Group(); tm.position.set(12.9, 0, -12); P.add(tm); r.tmScr = screen(c, 3.2, 1.4, 512, 224, (q, w, h) => drawTminus(q, w, h, 0)); r.tmScr.position.set(-.06, 4.2, 0); r.tmScr.rotation.y = -Math.PI / 2; tm.add(r.tmScr); tm.add(at(box(.1, 1.6, 3.4, M(0x111111)), 0, 4.2, 0)); obj('tminus', tm, [11.4, -12], '카운트다운 판', 3.0);
    /* 돌아가는 경고등 */ r.warn = []; for (const [x, z] of [[-7.6, 21.6], [7.6, 21.6]]) { const g2 = new THREE.Group(); g2.position.set(x, 16.9, z); P.add(g2); g2.add(cyl(.18, .2, .25, M(0xff6d00, { e: 0xff3d00, ei: 1.5 }), 12)); const s2 = sprite(c, glowTex(c, '255,120,40'), 2.2, .6); g2.add(s2); r.warn.push(s2); }
    /* 위성 점검실로 돌아가는 문 */ const cd = new THREE.Group(); cd.position.set(-12.9, 0, -8); P.add(cd); hit(c, cd, .3, 2.4, 1.6, 0, 1.2, 0); obj('cleandoor', cd, [-11.6, -8], '에어 샤워(위성 점검실)', 1.5);
    /* 탐지기 화면(카메라 앞) */
    r.meter = screen(c, .16, .09, 256, 144, (q, w, h) => drawMeter(q, w, h, 0), { depthTest: false, transparent: true }); r.meter.renderOrder = 998; r.meter.visible = false; P.add(r.meter);
    /* 타고 가는 사람들(발사대) */
    r.crew = []; for (const [o, x, z, ry] of [[{ top: 0xffffff, bot: 0x37474f, grey: true, glasses: true }, -9, PAD_Z + 13, .9], [{ top: 0x1565c0, bot: 0x263238, hair: 0x2b1d14, pony: 0xff7043, skirt: 0x37474f }, -10.5, PAD_Z + 11.5, 1.0], [{ top: 0xf9a825, bot: 0x37474f, cap: 0x1565c0 }, -8, PAD_Z + 15, .7]]) { const p = person(c, o); p.g.position.set(x, 0, z); p.g.rotation.y = ry; P.add(p.g); p.g.visible = false; r.crew.push(p); }
    /* 관람대 사람들 */
    r.fans = []; SEED = 3555; for (let i = 0; i < 12; i++) { const p = person(c, { top: [0xe53935, 0x1e88e5, 0xfdd835, 0x43a047, 0x8e24aa, 0xfb8c00][i % 6], bot: 0x37474f, hair: [0x1c1815, 0x3e2723, 0x212121][i % 3], s: i % 3 ? .82 : 1.0, pony: i % 4 === 1 ? 0xff80ab : null }); p.g.position.set(-41 + (i % 6) * 2.0 + rr() * .5, 1.05 + Math.floor(i / 6) * .45, 58.6 + Math.floor(i / 6) * 1.6); p.g.rotation.y = Math.atan2(36, 28) + (rr() - .5) * .4; P.add(p.g); p.g.visible = false; r.fans.push(p); }
    r.dawn = skySphere(c, dawnSkyTex(c), 168); r.dawn.visible = false; P.add(r.dawn);
    /* 발사 불꽃·연기 */ r.flame = new THREE.Group(); P.add(r.flame); r.flame.visible = false; const fl1 = new THREE.Mesh(new THREE.ConeGeometry(1.6, 9, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0xffb74d, transparent: true, opacity: .85, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); fl1.rotation.x = Math.PI; fl1.position.y = -4.5; r.flame.add(fl1); const fl2 = new THREE.Mesh(new THREE.ConeGeometry(.9, 5, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false })); fl2.rotation.x = Math.PI; fl2.position.y = -2.5; r.flame.add(fl2); const fg = sprite(c, glowTex(c, '255,200,120'), 16, .9); fg.position.y = -2; r.flame.add(fg); r.flameL = new THREE.PointLight(0xffa040, 0, 90, 1.0); r.flame.add(r.flameL);
    const smT = c.ctex(128, 128, (q, w, h) => { const g2 = q.createRadialGradient(64, 64, 4, 64, 64, 62); g2.addColorStop(0, 'rgba(255,255,255,.95)'); g2.addColorStop(.5, 'rgba(235,235,235,.6)'); g2.addColorStop(1, 'rgba(220,220,220,0)'); q.fillStyle = g2; q.fillRect(0, 0, w, h); }); r.smoke = []; for (let i = 0; i < 46; i++) { const s2 = sprite(c, smT, 4, 0, false); s2.visible = false; P.add(s2); r.smoke.push(s2); }
    r.fade = fader(c); P.add(r.fade);
    /* 정적인 것들을 묶어 그리기 */ P.add(flatten(c, S, [r.hs.doorGroup]));   /* 큰 문은 움직이니 따로 */
    return r;
  },
  objects: {
    cleandoor(a) { goAir(a, 0); },
    clip(a) { a.look('📋 작업 쪽지(어제 낮)', `<p>“누설 점검 장비 컨테이너, 크레인으로 <b>P에서 서쪽 벽으로</b> 옮겨 둠. 쓴 프로그램은 아래와 같음. 다시 쓸 때는 <b>왔던 길 그대로 되돌아가기</b>! (로켓 위로는 절대 지나가면 안 됨) — 야간 작업반”</p>
      <div style="background:#1b2b1e;color:#b9f6ca;border-radius:10px;padding:10px 14px;font-family:monospace;font-size:17px;line-height:1.7">▶ 시작 (P 자리)<br>반복하기 <b>2</b>번: ↑<br>반복하기 <b>4</b>번: ←<br>반복하기 <b>3</b>번: ↓<br>■ 끝 (서쪽 벽 컨테이너 자리)</div><p class="small">화살표 한 번 = 크레인 지도 한 칸</p>`, 'n_clip'); a.done('clip'); },
    crane(a) { if (a.flag('craned')) return a.look('🏗️ 크레인 조종판', `<p>${a.flag('cranedDone') ? '컨테이너를 P 자리에 내려놨어요. 이제 문이 열린 쪽에서 장비를 꺼낼 수 있어요.' : '크레인이 움직이는 중이에요…'}</p>`);
      a.lock({ type: 'dir', title: '🏗️ 천장 크레인 조종판', intro: `${craneMapSVG()}<p>파란 <b>컨테이너</b>를 <b>P 자리</b>로 옮길 길을 화살표로 입력하세요. 한 번 = 한 칸. <b>로켓·이송차 위로는 지나가면 안 돼요.</b></p>`, answer: CRANE_PATH, no: '삐— 안전 정지! 그 길은 어제 확인한 안전한 길이 아니에요.', ok: '확인! 크레인이 움직여요.',
        onSolve: () => { a.setFlag('craned'); a.done('crane'); } }); },
    container(a) { if (a.flag('craned')) return a.look('🟦 컨테이너가 있던 자리', '<p>컨테이너는 크레인으로 옮겼어요. 서쪽 벽 헬륨 배관과 이음매가 다 드러났어요.</p>');
      a.look('🟦 파란 컨테이너', '<p><b>누설 점검 장비</b>라고 쓰여 있어요. 그런데 문이 <b>벽 쪽</b>을 보고 딱 붙어 있어서 열 수가 없어요. 컨테이너 뒤 벽에는 헬륨 배관 이음매가 숨어 있어요.</p><p class="small">너무 무거워서 밀 수도 없어요. 천장 크레인으로 옮겨야 해요.</p>', 'n_cont'); },
    kit(a) { if (!a.flag('cranedDone')) return a.look('🅿️ P 자리', '<p>바닥에 노란 점선과 커다란 <b>P</b>. 크레인으로 짐을 내려놓는 자리예요.</p>');
      if (!a.flag('kitOpen')) { a.setFlag('kitOpen'); a.done('kit'); a.toast('끼이익— 컨테이너 문을 열었어요!', 1800); setTimeout(() => { a.give('det0', '초음파로 가스가 새는 ‘쉬익’ 소리를 찾아내는 기계예요. 그런데 건전지 칸이 비었어요.'); setTimeout(() => a.give('soap', '이음매에 뿌리면 가스가 새는 곳에서 거품이 생겨요.'), 3700); }, 900); return; }
      a.look('🧰 누설 점검 장비', '<p>장비를 다 꺼냈어요. 선반에 안내문: “① 초음파 탐지기로 소리 나는 곳 찾기 ② 누설 검지액 뿌려 거품 확인 ③ 알맞은 힘으로 조이기”</p>', 'n_kit'); },
    hepanel(a) { const f = a.flag('fixed'); a.look('🎛️ 2단 헬륨 공급 패널', `<p>누리별 7호 2단의 헬륨 탱크에 헬륨을 채워 주는 패널이에요.</p><p>기준 압력 <b>300 bar</b> · 지금 <b>${f ? '300 bar — 그대로예요! ✅' : '284 bar — 바늘이 아주 조금씩 내려가요 ⚠'}</b></p><p class="small">헬륨은 가볍고 불에 타지 않는 기체예요. 연료 탱크를 꾹 눌러서 연료를 엔진으로 밀어 보내요. 헬륨이 새면 엔진이 연료를 못 받아요!</p>`, 'n_he'); a.done('hepanel'); },
    mic(a) { a.look('🎙️ 낡은 마이크 상자', '<p>벽에 붙은 오래된 갈색 상자. 빨간 불이 깜빡여요. 녹슨 명판:</p><p style="text-align:center"><b>청음 마이크 · 누리별 1호 팀 1996<br>소리를 들으면 7번 채널로 경보 · 끄지 마시오</b></p><p>7번 채널… 내 무전기도 7번 채널이에요!</p>', 'n_mic'); a.done('mic'); },
    engine(a) { a.look('🔥 1단 엔진', '<p>누리별 7호 1단의 엔진 노즐 네 개가 큰 문 쪽을 보고 있어요. 발사할 때 이 노즐에서 불꽃이 뿜어져 나와요. 로켓은 꽁무니부터 발사대로 들어가서 그 자리에서 똑바로 세워진대요.</p>'); a.done('engine'); },
    stage2(a) { a.look('🔗 2단과 연결 장치', '<p>로켓 옆구리에 노란 단자가 달린 <b>연결 장치(엄빌리컬)</b>가 있어요. 서쪽 벽 헬륨 배관이 바닥을 따라 와서 여기에 꽂혀요. 2단 탱크는 이 관으로 헬륨을 받아요.</p>'); a.done('stage2'); },
    fairing(a) { a.look('🛰️ 페어링', '<p>로켓 맨 앞의 뾰족한 머리, 페어링이에요. 작은 점검 창 안에 금빛 상자… <b>진짜 꿈별이</b>예요! 빨간 리본은 벌써 떼어졌어요. 준비 끝!</p><p>“꿈별이, 내일 아침에 꼭 우주로 가자.”</p>'); a.done('fairing'); },
    j1(a, u) { joint(a, u, 0); }, j2(a, u) { joint(a, u, 1); }, j3(a, u) { joint(a, u, 2); }, j4(a, u) { joint(a, u, 3); },
    stairdoor(a) { if (a.flag('r3open')) return a.goRoom(2);
      a.lock({ type: 'number', title: '🚪 1호 기념 통제실 문', intro: `${patchSVG()}<p>문에 붙은 누리별 1호 휘장이에요. 아래 판: “<b>파란 고리</b>의 넓이(cm²)를 누르세요. 원주율 3.14”</p>`, answer: '942', max: 5, placeholder: 'cm²',
        wrong: v => { const n = +v; if (n === 1256) return '그건 큰 원 전체 넓이예요. 노란 원은 빼야 해요!'; if (n === 314) return '그건 노란 원 넓이예요.'; if (n === 3768 || n === 5024) return '반지름 = 지름 ÷ 2 예요.'; if (n === 125.6 || n === 62.8) return '그건 원의 둘레예요. 넓이는 반지름 × 반지름 × 3.14!'; return '삑— 틀렸어요. 큰 원 넓이 − 노란 원 넓이!'; },
        ok: '철컥! 계단 문이 열렸어요.', onSolve: () => { a.setFlag('r3open'); a.done('stairdoor'); setTimeout(() => a.goRoom(2), 1400); } }); },
    cab(a) { if (!a.flag('doorOpen')) return a.look('🚜 이송차 운전칸', '<p>로켓을 발사대까지 실어 나르는 이송차의 운전칸이에요. 화면에 “이송 준비 · 봉인 모드”. 큰 문이 닫혀 있어서 출발할 수 없어요.</p>');
      if (a.flag('ride')) return; a.setFlag('ride'); a.done('cab'); a.toast('운전칸에 올라 안전띠를 맸어요. 화면: “이송 시작 — 발사대까지 72 m”', 2600); },
    bigdoor(a) { a.look('🚪 큰 문', a.flag('doorOpen') ? '<p>높이 16 m 큰 문이 활짝 열렸어요! 새벽 바닷바람이 들어와요. 이송차 운전칸에 타요!</p>' : '<p>높이 16 m, 너비 14 m. 로켓이 나가는 문이에요. 봉인 모드라 꿈쩍도 안 해요. 이 문을 열려면 통제실의 허락이 필요하대요.</p>'); },
    bottles(a) { a.look('🧪 헬륨 가스통 묶음', '<p>‘헬륨 He’ 가스통 열두 개를 묶어 놓았어요. 이 헬륨이 공급 패널을 거쳐 로켓으로 들어가요.</p>'); },
    scaffold(a) { a.look('🪜 작업 발판 탑', '<p>높은 곳을 손볼 때 쓰는 노란 발판 탑이에요. 오늘 밤은 사다리 입구가 잠겨 있어요.</p>'); },
    forklift(a) { a.look('🚜 지게차', '<p>짐을 들어 옮기는 지게차예요. 열쇠가 없어요. 그리고 저 컨테이너는 지게차로 들기엔 너무 무거워요.</p>'); },
    tminus(a) { a.look('⏱️ 카운트다운 판', '<p>“누리별 7호 — 롤아웃 04:00 · 발사 07:00”. 발사는 꼭 정해진 순서대로 준비해요.</p>'); },
  },
  onFrame(dt, tt, a) {
    const r = a.refs; if (!r || !r.P) return; const THREE = a.THREE, C = r.camR; if (C && C.far !== 180) { C.far = 180; C.updateProjectionMatrix(); }
    const open = a.flag('doorOpen');
    /* 큰 문 */ if (open) { if (r.dT === undefined) r.dT = a.flag('doorShown') ? 9 : 0; r.dT = Math.min(9, r.dT + dt); r.hs.setDoor(sm(r.dT, 0, 8)); if (r.dT > 8.5 && !a.flag('doorShown')) a.setFlag('doorShown'); }
    r.out.g.visible = open; r.sky.visible = open && !r.launch;
    r.warn.forEach((s, i) => s.material.opacity = open && !a.flag('doorShown') ? .3 + .5 * Math.abs(Math.sin(tt * 5 + i)) : .15);
    r.micLed.material.emissiveIntensity = a.flag('fixed') ? .1 : (Math.sin(tt * 6) > 0 ? 2 : .2);
    if (r.T.R.beacon) r.T.R.beacon.material.emissiveIntensity = 1 + Math.sin(tt * 7);
    r.sdLed.material.emissive.set(a.flag('r3open') ? 0x00e676 : 0xff1744);
    redrawLazy(r, 'tm', Math.floor((a.S ? a.S.t : 0) / 30), v => redraw(r.tmScr.material.map, (q, w, h) => drawTminus(q, w, h, a.S ? a.S.t : 0)));
    redrawLazy(r, 'he', a.flag('fixed') ? 1 : Math.floor(tt * 2) % 40, v => redraw(r.heG.material.map, (q, w, h) => drawHeGauge(q, w, h, a.flag('fixed') ? .7 : .62 - (v % 40) * .0006)));
    /* 크레인 */ craneFrame(dt, tt, a, r);
    /* 거품 */ const showB = a.flag('bubbles') && (!a.flag('fixed') || (r.fixT !== undefined && r.fixT < 2.5)); r.bub.visible = showB;
    if (a.flag('fixed')) { if (r.fixT === undefined) r.fixT = a.flag('fixShown') ? 9 : 0; r.fixT += dt; }
    if (showB) { const fade = a.flag('fixed') ? 1 - sm(r.fixT, 0, 2.5) : 1; r.bubs.forEach(b => { const u = b.userData; const ph = (tt * u.sp + u.ph) % 1; const s = u.s * sm(ph, 0, .7) * fade * (ph > .92 ? 0 : 1); b.scale.setScalar(Math.max(.0001, s)); b.position.set(.08 + Math.sin(u.a) * .02, Math.sin(u.a) * u.rr, Math.cos(u.a) * u.rr); }); }
    /* 탐지기 화면 */ meterFrame(dt, tt, a, r);
    whisper(a, dt, r);
    /* 타고 나가기 */ if (a.flag('ride')) rideFrame(dt, tt, a, r);
    /* 하늘 구는 카메라가 다 움직인 뒤에 따라 붙여요(먼저 붙이면 탈 것 장면에서 하늘 끝이 잘려 검은 원이 생겨요) */ if (C) { if (r.sky.visible) r.sky.position.copy(C.position); if (r.dawn.visible) r.dawn.position.copy(C.position); }
  },
};
function redrawLazy(r, k, v, f) { if (r['_' + k] === v) return; r['_' + k] = v; f(v); }
function drawTminus(q, w, h, t) { q.fillStyle = '#050505'; q.fillRect(0, 0, w, h); const m = 12 + Math.floor(t / 60), hh = Math.floor(m / 60), mm = m % 60; TXT(q, '누리별 7호', w / 2, 34, 34, '#ffb300'); TXT(q, `지금 0${hh}:${String(mm).padStart(2, '0')}`, w / 2, 96, 52, '#ff5252'); TXT(q, '롤아웃 04:00 · 발사 07:00', w / 2, 170, 34, '#ffe082'); }
function drawHeGauge(q, w, h, p) { q.fillStyle = '#fafafa'; q.fillRect(0, 0, w, h); q.strokeStyle = '#263238'; q.lineWidth = 8; q.beginPath(); q.arc(w / 2, h / 2, w * .44, 0, 7); q.stroke(); q.fillStyle = '#c62828'; q.beginPath(); q.moveTo(w / 2, h / 2); q.arc(w / 2, h / 2, w * .4, Math.PI * .75 + .72 * Math.PI * 1.5, Math.PI * .75 + .8 * Math.PI * 1.5); q.fill(); for (let i = 0; i <= 10; i++) { const a2 = Math.PI * .75 + i / 10 * Math.PI * 1.5; q.lineWidth = 3; q.beginPath(); q.moveTo(w / 2 + Math.cos(a2) * w * .33, h / 2 + Math.sin(a2) * w * .33); q.lineTo(w / 2 + Math.cos(a2) * w * .4, h / 2 + Math.sin(a2) * w * .4); q.stroke(); } TXT(q, 'He bar', w / 2, h * .7, 20, '#263238'); const a2 = Math.PI * .75 + p * Math.PI * 1.5; q.strokeStyle = '#111'; q.lineWidth = 5; q.beginPath(); q.moveTo(w / 2, h / 2); q.lineTo(w / 2 + Math.cos(a2) * w * .36, h / 2 + Math.sin(a2) * w * .36); q.stroke(); }
function drawMeter(q, w, h, lv) { q.clearRect(0, 0, w, h); q.fillStyle = 'rgba(20,24,30,.88)'; q.beginPath(); q.roundRect ? q.roundRect(0, 0, w, h, 18) : q.rect(0, 0, w, h); q.fill(); TXT(q, '🎧 초음파 탐지기', w / 2, 22, 22, '#ffe082'); for (let i = 0; i < 10; i++) { q.fillStyle = i < lv ? (i < 4 ? '#66bb6a' : i < 7 ? '#ffca28' : '#ef5350') : '#37474f'; const bh = 20 + i * 8; q.fillRect(18 + i * 22, h - 18 - bh, 16, bh); } }
function meterFrame(dt, tt, a, r) { const on = a.sel === 'det'; r.meter.visible = on && !a.flag('ride'); if (!on || !r.camR) return; const C = r.camR; const v = new a.THREE.Vector3(0, -.13, -.42).applyQuaternion(C.quaternion); r.meter.position.copy(C.position).add(v); r.meter.quaternion.copy(C.quaternion);
  const S = a.S; let lv = 0; if (!a.flag('fixed') && S) { const d = Math.hypot(S.x + 12.6, S.z - JOINT_Z[LEAK]); lv = Math.max(0, Math.min(10, Math.round(10 - d * .75))); if (!a.flag('cranedDone')) lv = Math.min(lv, 5); }
  redrawLazy(r, 'mt', lv, () => redraw(r.meter.material.map, (q, w, h) => drawMeter(q, w, h, lv))); r.beepT = (r.beepT || 0) - dt; if (lv > 0 && r.beepT < 0) { r.beepT = 1.3 - lv * .11; a.beep(1200 + lv * 60, .05, 'sine', .03); }
  if (!r.detTold) { r.detTold = 1; a.toast(a.flag('fixed') ? '🎧 조용해요. 이제 새는 곳이 없어요.' : '🎧 탐지기를 켰어요. ‘쉬익’ 소리에 가까울수록 막대가 높아져요!', 2600); } }
function joint(a, u, i) { const N = '①②③④'[i]; const hidden = (i === 1 || i === 2) && !a.flag('cranedDone');
  if (hidden) return a.toast('컨테이너에 가려서 손이 닿지 않아요.', 1800);
  if (u === 'soap') { if (!a.flag('heard')) return a.toast('누설 검지액이 병 바닥에 조금뿐이에요. 아무 데나 뿌리면 금방 다 써 버려요. 먼저 초음파 탐지기로 새는 곳을 찾아요!', 3400); a.setFlag('soap' + i); if (i === LEAK) { if (!a.flag('bubbles')) { a.setFlag('bubbles'); a.toast(`${N}번 이음매에 검지액을 칙칙! … 보글보글 거품이 생겨요! <b>여기서 헬륨이 새요!</b>`, 3400); } else a.toast('보글보글… 거품이 계속 생겨요.', 1800); } else a.toast(`${N}번 이음매에 검지액을 칙칙! … 거품이 생기지 않아요. 여기는 새지 않아요.`, 2600); return; }
  if (u === 'wrench') { if (a.flag('fixed')) return a.toast('벌써 꽉 조였어요.', 1500); if (i !== LEAK) return a.toast(`${N}번 이음매는 이미 알맞게 조여 있어요.`, 2000); if (!a.flag('bubbles')) return a.toast('여기가 정말 새는 곳인지 먼저 확인해 봐요. (누설 검지액)', 2400);
    a.setFlag('fixed'); a.done('j' + (i + 1)); a.good(); ['wrench', 'soap', 'det'].forEach(k => a.has(k) && a.take(k)); a.toast('끼릭, 끼릭… 딸깍! 토크 렌치가 “알맞은 힘” 소리를 냈어요. 거품이 사라져요!', 3200); setTimeout(() => a.look('✅ 헬륨이 멈췄어요', '<p>쉬이이— 하던 소리가 뚝 그쳤어요. 무전기도 조용해졌어요.</p><p>그런데… 30년 된 마이크는 왜 이 소리를 알아들은 걸까요? 그리고 “아직 아니야” 하던 목소리는 누구였을까요? <b>2층 1호 기념 통제실</b>에 답이 있을 것 같아요.</p>', 'n_fixed'), 3400); return; }
  if (u === 'det0') return a.toast('🎧 …아무 소리도 안 나요. 탐지기 건전지 칸이 비어 있어요. 건전지를 넣어(합치기) 켜요.', 2800);
  if (u === 'det') { if (i === LEAK && !a.flag('fixed')) { a.setFlag('heard'); return a.toast(`🎧 삐삐삐삐삐! ${N}번 이음매 바로 여기예요! 이제 누설 검지액을 뿌려 확인해요.`, 2800); } return a.toast('🎧 삐…… 조용한 편이에요.', 1800); }
  if (u) return a.wrongItem();
  a.look(`🔩 ${N}번 이음매`, `<p>헬륨 배관 두 개를 볼트 여섯 개로 이어 붙인 이음매예요. 태그: “${N} · 규정 조임 — 우주용 토크 렌치 사용”.</p><p class="small">눈으로 봐서는 새는지 알 수 없어요. 헬륨은 색도 냄새도 없거든요.</p>`); }
/* 크레인 연출: 컨테이너 위로 가서 → 내려 걸고 → 들고 → 길(지도 칸)대로 → P에 내려놓기 */
function craneKeys() { let x = GRIDX[0], z = GRIDZ[3]; const K = [[0, -17, 12, 0, 0], [3.2, x, 12, 0, 0], [5.0, x, 5.2, 0, 0], [5.6, x, 5.2, 1, 0], [7.6, x, 11.2, 1, 1]]; let t = 7.6, c2 = 0, r2 = 3;
  for (const d of CRANE_PATH) { if (d === 'up') r2--; if (d === 'down') r2++; if (d === 'left') c2--; if (d === 'right') c2++; const nx = GRIDX[c2], nz = GRIDZ[r2]; t += Math.hypot(nx - x, nz - z) / 4.5 + .25; x = nx; z = nz; K.push([t, x, 11.2, 1, 1]); }
  K.push([t + 2.2, x, 5.2, 1, 1]); K.push([t + 2.8, x, 5.2, 0, 0]); K.push([t + 4.4, x, 12, 0, 0]); return K; }
function craneFrame(dt, tt, a, r) { const R = r.cr.R; if (!a.flag('craned')) return; if (!r.K) r.K = craneKeys();
  if (a.flag('cranedDone')) { if (!r.cpl) { r.cpl = 1; r.cont.g.position.set(CONTP.x, 0, CONTP.z); r.cc.x = CONTP.x; r.cc.z = CONTP.z; r.cc.on = true; R.trolley.position.x = CONTP.x; R.bridge.position.z = CONTP.z; R.setHook(12); r.chains.visible = false; r.cHit.position.y = -50; } openDoors(r, a.flag('kitOpen') ? 1 : 0, dt); return; }
  if (r.kT === undefined) { r.kT = 0; a.toast('위잉— 천장 크레인이 움직여요!', 2000); } r.kT += dt; const K = r.K, t = r.kT; let i = 0; while (i < K.length - 2 && K[i + 1][0] < t) i++; const A = K[i], B = K[Math.min(i + 1, K.length - 1)]; const u = B[0] > A[0] ? sm(t, A[0], B[0]) : 1;
  const x = A[1] + (B[1] - A[1]) * u, hy = A[2] + (B[2] - A[2]) * u; const zA = i < 1 ? -17 : (i < 4 ? CONT0.z : null);
  let z; if (i === 0) z = -17 + (CONT0.z + 17) * u; else if (i < 4) z = CONT0.z; else { const zs = pathZ(); z = zs[i - 4] + (zs[Math.min(i - 3, zs.length - 1)] - zs[i - 4]) * u; }
  R.trolley.position.x = x; R.bridge.position.z = z; R.setHook(hy); const carry = A[3] && B[3] !== undefined ? A[3] : 0; r.chains.visible = !!A[3];
  if (A[4] || (A[3] && i >= 4)) { r.cc.on = false; r.cont.g.position.set(x, hy - 5.2, z); }
  if (t > K[K.length - 1][0] + .2) { a.setFlag('cranedDone'); a.toast('쿵! 컨테이너가 P 자리에 내려앉았어요. 이제 문 쪽이 열려 있어요!', 2800); }
}
function pathZ() { const zs = [GRIDZ[3]]; let r2 = 3; for (const d of CRANE_PATH) { if (d === 'up') r2--; if (d === 'down') r2++; zs.push(GRIDZ[r2]); } zs.push(zs[zs.length - 1], zs[zs.length - 1], zs[zs.length - 1]); return zs; }
function openDoors(r, k, dt) { r.dOpen = Math.min(k, (r.dOpen || 0) + dt * .8); r.cont.doors.forEach(({ d, k: s }) => d.rotation.y = s * -1.9 * sm(r.dOpen, 0, 1)); r.kDet.visible = !(r.dOpen > .5); r.kSoap.visible = r.kDet.visible; }
function updateRams(THREE, r) { const E = r.E.g; E.updateMatrixWorld(true); const tip = new THREE.Vector3(...r.E.R.ramAnchor); E.localToWorld(tip); const base = { x: 0, y: 1.6, z: 4.5 + (r.T.g.position.z || 0) }; ramUpdate(THREE, r.rams, base, { x: 0, y: tip.y, z: tip.z }); }

/* ---------- 롤아웃 → 세우기 → (3시간 뒤) 발사 ---------- */
function rideFrame(dt, tt, a, r) {
  const THREE = a.THREE, C = r.camR; if (r.rT === undefined) { r.rT = 0; r.s = 0; r.v = 0; r.th = 0; } r.rT += dt; const t = r.rT;
  heroesOf(r).forEach(h => h.visible = false); r.meter.visible = false;
  const D = PAD_Z - PIV.z;
  if (r.arr === undefined) { const go = t > 2.2; const target = go ? Math.min(5.2, Math.sqrt(2 * .9 * Math.max(0, D - r.s)) + .05) : 0; r.v += clamp(target - r.v, -1.2 * dt, .9 * dt); r.s = Math.min(D, r.s + Math.max(0, r.v) * dt); if (r.s >= D - .01) r.arr = t; }
  r.T.g.position.z = r.s; r.E.g.position.z = PIV.z + r.s;
  redrawLazy(r, 'dash', Math.round(r.v * 3.6), v => redraw(r.T.R.dashScr.material.map, (q, w, h) => { q.fillStyle = '#04140a'; q.fillRect(0, 0, w, h); TXT(q, r.arr === undefined ? '이송 중' : '도착 · 세우기', w / 2, 30, 26, '#7CFF8A'); TXT(q, `속도 ${v} km/h`, w / 2, 70, 22, '#7CFF8A'); }));
  r.out.R.towerLights.forEach((s, i) => s.material.opacity = Math.sin(tt * 3 + i) > 0 ? .95 : .25);
  const cabW = new THREE.Vector3(2.1 - .4, 1.4 + 1.62, 18.6 - .2 + r.s);
  /* 1) 운전칸 시점 */
  if (r.arr === undefined || t - r.arr < 1.2) { C.position.copy(cabW); const look = Math.sin(t * .5) * .08; C.rotation.set(-.04 + Math.sin(t * 7) * .004 * r.v, Math.PI + look, 0);
    if (t > .5 && !r.m0) { r.m0 = 1; a.toast('덜컹! 이송차가 움직여요. 큰 문 너머로 새벽 바다가 보여요!', 2600); }
    if (r.s > 8 && !r.m1) { r.m1 = 1; a.toast('큰 문을 지나 밖으로! 시원한 바닷바람. 하늘에는 겨울 별자리가 반짝여요.', 2800); }
    if (r.s > 44 && !r.m2) { r.m2 = 1; a.toast('저 앞에 빨간 불을 깜빡이는 발사대 탑이 보여요. 누군가 손을 흔들어요!', 2600); r.crew.forEach(p => p.g.visible = true); }
    r.crew.forEach((p, i) => { if (p.arms[1]) p.arms[1].rotation.z = 2.4 + .5 * Math.sin(tt * 6 + i); }); return; }
  /* 2) 내려서 세우는 모습 보기 */
  const e = t - r.arr - 1.2;
  if (e < 13) { const cam = new THREE.Vector3(-17, 2.4, PAD_Z + 17); const from = cabW; const u = sm(e, 0, 2.2); C.position.lerpVectors(from, cam, u);
    r.th = Math.PI / 2 * sm(e, 2.6, 11.6); r.E.g.rotation.x = r.th; updateRams(THREE, r);
    const nose = new THREE.Vector3(0, RY - PIV.y, -32.8).applyAxisAngle(new THREE.Vector3(1, 0, 0), r.th).add(r.E.g.position); const mid = nose.clone().lerp(r.E.g.position, .45); const dir = mid.clone().sub(C.position); const yaw = Math.atan2(-dir.x, -dir.z), pitch = Math.atan2(dir.y, Math.hypot(dir.x, dir.z)); const y0 = Math.PI, p0 = -.04; let dy = yaw - y0; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); C.rotation.set(p0 + (pitch - p0) * u, y0 + dy * u, 0);
    r.crew.forEach((p, i) => { p.g.visible = true; if (p.arms[1]) p.arms[1].rotation.z = 2.4 + .5 * Math.sin(tt * 6 + i); p.g.rotation.y = Math.atan2(r.E.g.position.x - p.g.position.x, r.E.g.position.z - p.g.position.z); });
    if (e > .2 && !r.m3) { r.m3 = 1; a.toast('발사대 도착! 선생님과 연구원 언니, 흰머리 센터장님이 나를 꼭 안아 주셨어요.', 3000); }
    if (e > 3 && !r.m4) { r.m4 = 1; a.toast('위이잉— 유압 기둥이 늘어나며 누리별 7호가 천천히 일어나요…', 3000); }
    if (e > 9.5 && !r.m5) { r.m5 = 1; a.toast('똑바로 섰어요! 겨울 별 아래, 하늘을 가리키는 누리별 7호.', 3000); }
    fadeTo(r, sm(e, 11.2, 12.8)); return; }
  /* 3) 세 시간 뒤 아침 7시: 관람대에서 발사 */
  const L = e - 13; const rk = r.E.R.rk;
  if (!r.launch) { r.launch = true; r.dawn.visible = true; const sm0 = r.out.R.sea.material; if (sm0.emissive) { sm0.emissive.set(0x4a78a8); sm0.emissiveIntensity = .55; } r.sky.visible = false; r.out.g.visible = true; r.crew.forEach(p => p.g.visible = false); r.fans.forEach(p => p.g.visible = true); r.hemi.intensity = 1.5; r.hemi.color.set(0xffe6cc); r.E.g.rotation.x = Math.PI / 2; updateRams(THREE, r); a.toast('세 시간 뒤, 아침 7시. 관람대에 우리 반 친구들과 가족, 센터장님이 모였어요. 발사 1분 전!', 3600); }
  const lift = L < 9 ? 0 : 1.7 * Math.pow(L - 9, 2.1); rk.position.z = -lift; r.E.g.updateMatrixWorld(true);
  C.position.set(-35.5, 3.1, 63.5); const top = rk.localToWorld(new THREE.Vector3(0, RY - PIV.y, -12)); const dir = top.clone().sub(C.position); C.rotation.set(Math.atan2(dir.y, Math.hypot(dir.x, dir.z)) * .9, Math.atan2(-dir.x, -dir.z), 0);
  for (const [k, s] of [[3, '5…'], [4, '4…'], [5, '3…'], [6, '2…'], [7, '1…']]) if (L > k && !r['cd' + k]) { r['cd' + k] = 1; a.toast(`📢 발사 ${s}`, 900); a.beep(660, .12); }
  if (L > 8) { const nz = rk.localToWorld(new THREE.Vector3(0, RY - PIV.y, 16 - PIV.z)); r.flame.visible = true; r.flame.position.copy(nz); const f = .85 + Math.sin(tt * 40) * .12; r.flame.scale.set(f, (L > 9 ? 1.7 : 1) * f, f); r.flameL.intensity = 400 + Math.sin(tt * 30) * 80; if (!r.ign) { r.ign = 1; a.toast('점화! 쿠구구구구—', 1800); a.beep(90, 1.5, 'sawtooth', .06); } }
  if (L > 9 && !r.lo) { r.lo = 1; a.toast('🚀 발사! 누리별 7호가 하늘로 솟아올라요! “와아아아—!”', 3000); }
  r.fans.forEach((p, i) => { const up = L > 9; if (p.arms[1]) p.arms[1].rotation.z = up ? 2.5 + .5 * Math.sin(tt * 8 + i) : .2; if (p.arms[0]) p.arms[0].rotation.z = up ? -2.5 - .5 * Math.sin(tt * 8 + i) : -.2; });
  /* 연기: 앞 30개는 발사대에서 옆으로 퍼지고, 뒤 16개는 로켓이 지나간 길에 남아요 */
  r.smoke.forEach((s, i) => { if (L < 8.2) { s.visible = false; return; } let born, pos, sz, op; if (i < 30) { born = 8.2 + i / 30 * 2.4; const age = L - born; if (age < 0) { s.visible = false; return; } const ang = i * 2.39, out = 2.5 + age * (2.2 + (i % 5) * .6); pos = [Math.cos(ang) * out, .8 + age * .45, PAD_Z + 1.5 + Math.sin(ang) * out * .7]; sz = 4 + age * 3.0; op = Math.max(0, .8 - age * .055); } else { const k = i - 30; born = 9.4 + k * .35; const age = L - born; if (age < 0) { s.visible = false; return; } const yy = 3 + 1.7 * Math.pow(born - 9, 2.1); pos = [Math.sin(k) * .4, yy, PAD_Z + 1.5]; sz = 3 + age * 1.6; op = Math.max(0, .7 - age * .07); } s.visible = true; s.position.set(...pos); s.scale.set(sz, sz, 1); s.material.opacity = op; });
  if (L > 14 && !r.m7) { r.m7 = 1; a.toast('🛰️ 우주에서 꿈별이 첫 신호! “삐— 삐삐— 꿈별이, 잘 도착했어요!” 친구들이 얼싸안고 펄쩍펄쩍!', 3600); }
  fadeTo(r, L > 17.5 ? sm(L, 17.5, 19) : 1 - sm(L, 0, 1.6)); if (L > 19.2 && !r.wonT) { r.wonT = 1; if (!(a.S && a.S.won)) a.win(); }
}

/* ===================== 방 3: 누리별 1호 기념 통제실 (조립동 동쪽 2층) — 방 좌표 = 조립동 좌표 + (−17.5, −7, −11) ===================== */
const room3 = {
  id: 'old', name: '1호 기념 통제실',
  bounds: { type: 'rect', hw: 4.5, hd: 9 },
  start: { x: 2.2, z: -7.4, yaw: Math.PI },
  bg: 0x0a0806, exposure: 1.2, models: ['forklift', 'transporter'], decoys: ['phone', 'globe', 'clock'],
  intro: '삐걱— 30년 전 누리별 1호를 쏘아 올리던 통제실이에요. 낡은 콘솔에 초록 글씨가 깜빡이고, 남쪽 창밖으로 별이 쏟아질 듯해요.',
  hints: [
    '<b>녹음기</b>와 <b>타자기</b>로 1호 이야기를 알아봐요. 북서쪽 <b>유물 진열장</b>은 동쪽 벽 <b>별자리 판</b>과 남쪽 <b>창밖 하늘</b>을 견주어 열어요. <b>무전 중계기</b>에는 무전기를 꽂을 수 있어요.',
    '진열장: 지금은 12월, 겨울밤이에요. 창밖 남쪽 하늘의 별자리 선 모양을 별자리 판과 하나하나 맞춰 봐요(네 개). 중계기: 조립동에서 헬륨 새는 곳을 먼저 막아야 통제 센터와 이야기할 수 있어요.',
    '진열장 = <b>오리온 · 황소 · 쌍둥이 · 큰개</b> → 1호 발사 열쇠. 보고: 헬륨 새는 소리 / ③번 이음매 / 검지액 거품 / 1996년 서누리 연구원. 그다음 열쇠를 골라 <b>감독 콘솔</b>의 열쇠 구멍에 꽂고, 조립동 이송차 운전칸에 타요.',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; SEED = 3601;
    const r = { P, camR: c.camera };
    P.add(new THREE.HemisphereLight(0xffe2c4, 0x4a3422, .95)); P.add(new THREE.AmbientLight(0x6a5a48, .45));
    for (const [x, z] of [[0, -5.5], [0, 0], [0, 5]]) { const L = new THREE.PointLight(0xffe6c0, 6.5, 9, 1.3); L.position.set(x, 3.2, z); P.add(L); }
    const S = new THREE.Group(); const H = 3.4;
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(9, 18), M(0xffffff, { r: .95, map: carpetTex(c, [5, 10]) })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const ceT = c.ctex(128, 128, (q, w, h) => { q.fillStyle = '#e8e0d0'; q.fillRect(0, 0, w, h); SEED = 3611; for (let i = 0; i < 400; i++) { q.fillStyle = 'rgba(140,120,100,.35)'; q.fillRect(rr() * w, rr() * h, 1.5, 1.5); } q.strokeStyle = '#b8ab95'; q.lineWidth = 3; q.strokeRect(0, 0, w, h); }, [9, 18]); const ce = new THREE.Mesh(new THREE.PlaneGeometry(9, 18), M(0xffffff, { r: .95, map: ceT })); ce.rotation.x = Math.PI / 2; ce.position.y = H; S.add(ce);
    for (const z of [-6, -1.5, 3, 7]) S.add(at(box(1.2, .04, .5, M(0xfff8e8, { e: 0xfff1d0, ei: 1.2 })), 0, H - .03, z));
    const wp = M(0xffffff, { r: .7, map: woodPanelTex(c, [3, 1]) }), up = M(0xe9dfc8, { r: .9 });
    /* 북쪽 벽(문) · 동쪽 벽 */ S.add(plane(c, 9, 1.2, wp, 0, .6, -9, 0)); S.add(plane(c, 9, H - 1.2, up, 0, 1.2 + (H - 1.2) / 2, -9, 0)); S.add(plane(c, 18, 1.2, M(0xffffff, { r: .7, map: woodPanelTex(c, [6, 1]) }), 4.5, .6, 0, -Math.PI / 2)); S.add(plane(c, 18, H - 1.2, up, 4.5, 1.2 + (H - 1.2) / 2, 0, -Math.PI / 2));
    /* 서쪽 벽: 조립동을 내려다보는 긴 창(y .8~2.7, z −7.5~7.5) */ S.add(plane(c, 18, .8, wp, -4.5, .4, 0, Math.PI / 2)); S.add(plane(c, 18, H - 2.7, up, -4.5, 2.7 + (H - 2.7) / 2, 0, Math.PI / 2)); for (const z of [-8.25, 8.25]) S.add(plane(c, 1.5, 1.9, up, -4.5, 1.75, z, Math.PI / 2));
    for (let z = -7.5; z <= 7.5; z += 2.5) S.add(at(box(.12, 1.95, .1, M(0x3e2723)), -4.48, 1.75, z)); S.add(at(box(.3, .08, 15.2, M(0x4e342e)), -4.4, .8, 0)); S.add(at(box(.12, .1, 15.2, M(0x3e2723)), -4.48, 2.7, 0));
    /* 남쪽 벽: 바다를 보는 큰 창(y .8~3.0, x −4~4) */ S.add(plane(c, 9, .8, wp, 0, .4, 9, Math.PI)); S.add(plane(c, 9, H - 3.0, up, 0, 3.0 + (H - 3.0) / 2, 9, Math.PI)); for (const x of [-4.25, 4.25]) S.add(plane(c, .5, 2.2, up, x, 1.9, 9, Math.PI));
    for (let x = -4; x <= 4; x += 2) S.add(at(box(.1, 2.25, .12, M(0x3e2723)), x, 1.9, 8.98)); S.add(at(box(8.2, .1, .3, M(0x4e342e)), 0, .8, 8.9)); S.add(at(box(8.2, .1, .12, M(0x3e2723)), 0, 3.0, 8.98));
    const glass = new THREE.MeshStandardMaterial({ color: 0xc8d8e8, roughness: .05, metalness: .1, transparent: true, opacity: .08, depthWrite: false }); const g1 = plane(c, 15, 1.9, glass, -4.47, 1.75, 0, Math.PI / 2); g1.renderOrder = 2; P.add(g1); const g2 = plane(c, 8, 2.2, glass, 0, 1.9, 8.97, Math.PI); g2.renderOrder = 2; P.add(g2);
    /* 창 너머: 조립동(아래) + 바깥 + 밤하늘 */
    const W = new THREE.Group(); W.position.set(R3O.x, R3O.y, R3O.z); P.add(W); const hs = hallShell(c, { lite: true, noR3: true }); W.add(hs.g); r.hsR = hs.R;
    const er = rocketErector(c, true); er.g.position.set(0, PIV.y, PIV.z); W.add(er.g); const tp = transporter(c, true); W.add(tp.g); const cr = overheadCrane(c); cr.R.bridge.position.z = -17; W.add(cr.g); r.rcont = containerModel(c).g; W.add(r.rcont);
    const hL = new THREE.PointLight(0xdfe8ff, 70, 42, 1.1); hL.position.set(0, 17, -4); W.add(hL); const hL2 = new THREE.PointLight(0xdfe8ff, 40, 32, 1.1); hL2.position.set(-3, 15, 12); W.add(hL2);
    const od = outdoor(c, { lite: true, noHall: true, southOnly: true }); W.add(od.g); r.od = od.R; r.sky = skySphere(c, nightSkyTex(c, { dawn: 'rgba(60,90,170,.25)' }), 170); P.add(r.sky);
    const padL = new THREE.PointLight(0xfff0d0, 120, 60, 1.0); padL.position.set(0, 20, PAD_Z); W.add(padL);
    /* 콘솔 두 줄 + 감독 콘솔 */
    for (const z of [-3, 1.5]) { const k = retroConsole(c, 6.0, { seed: z }); k.g.position.set(0, 0, z); k.g.rotation.y = Math.PI; S.add(k.g); for (let x = -2.6; x <= 2.6; x += 1.3) col(x, z, .55); }
    const dc = retroConsole(c, 3.2, { seed: 9, noSw: true }); dc.g.position.set(0, 0, 5.6); dc.g.rotation.y = Math.PI; S.add(dc.g); for (const x of [-1.2, 0, 1.2]) col(x, 5.6, .55);
    for (const z of [-4.4, .3]) for (let x = -2.4; x <= 2.4; x += 1.6) { const ch = new THREE.Group(); ch.position.set(x, 0, z); S.add(ch); ch.add(at(box(.5, .08, .48, M(0xe65100, { r: .6 })), 0, .5, 0)); ch.add(at(box(.5, .55, .08, M(0xe65100, { r: .6 })), 0, .82, -.24)); ch.add(at(cyl(.03, .03, .46, M(0x9e9e9e, { m: .6 }), 6), 0, .25, 0)); ch.add(at(cyl(.25, .25, .03, M(0x424242), 5), 0, .03, 0)); }
    /* 녹음기 */ const rd = reelDeck(c); rd.g.position.set(-2.0, .81, -3.1); rd.g.rotation.y = Math.PI; P.add(rd.g); r.reels = rd.R.reels; obj('tape', rd.g, [-2.0, -4.2], '청음 경보 녹음기', 1.5);
    /* 타자기 */ const tw = typewriter(c); tw.position.set(1.6, .81, -3.15); tw.rotation.y = Math.PI; P.add(tw); obj('typewriter', tw, [1.6, -4.2], '타자기', 1.5);
    /* 무전 중계기 */ const rl = new THREE.Group(); rl.position.set(-1.8, .81, 1.4); rl.rotation.y = Math.PI; P.add(rl); rl.add(at(box(.5, .26, .32, M(0x37474f, { r: .5 })), 0, .13, 0)); rl.add(at(cyl(.012, .012, .5, M(0x9e9e9e, { m: .8 }), 6), .18, .5, -.1)); r.rlScr = screen(c, .24, .1, 120, 50, (q, w, h) => { q.fillStyle = '#1a0f00'; q.fillRect(0, 0, w, h); TXT(q, 'CH 07', w / 2, h / 2, 30, '#ffb300'); }); r.rlScr.position.set(-.06, .15, .165); rl.add(r.rlScr); r.rlLed = at(sph(.02, M(0x331100, { e: 0xff6d00, ei: 1.5 }), 8), .15, .2, .165); rl.add(r.rlLed); r.radioIn = at(box(.07, .2, .05, M(0x263238)), -.18, .32, .05); r.radioIn.visible = false; rl.add(r.radioIn); const rll = label(c, .6, .1, '무전 중계기', '#37474f', '#ffe0b2', 13); rll.position.set(0, .32, .17); rl.add(rll); obj('relay', rl, [-1.8, .3], '무전 중계기', 1.5);
    /* 빨간 전화 */ const ph = rotaryPhone(c); ph.position.set(1.8, .81, 1.45); ph.rotation.y = Math.PI; P.add(ph); obj('phone', ph, [1.8, .3], '빨간 직통 전화', 1.5);
    /* 감독 콘솔 열쇠 구멍 */ const ks = new THREE.Group(); ks.position.set(0, .81, 5.45); P.add(ks); ks.add(at(box(.36, .2, .2, M(0x8d6e63, { r: .5 })), 0, .1, 0)); ks.add(at(cyl(.06, .06, .03, M(0xb8860b, { m: .7, r: .3 }), 16), 0, .2, -.02)).children; r.keyIn = new THREE.Group(); r.keyIn.position.set(0, .23, -.02); ks.add(r.keyIn); r.keyIn.add(at(box(.025, .08, .01, M(0xd4af37, { m: .7, r: .3 })), 0, .03, 0)); r.keyIn.add(at(cyl(.035, .035, .012, M(0xd4af37, { m: .7, r: .3 }), 12), 0, .08, 0)); r.keyIn.visible = false;
    const ksl = label(c, .9, .14, '조립동 큰 문 · 수동 열기', '#3e2723', '#ffcc80', 13); ksl.position.set(0, .27, -.11); ksl.rotation.set(-.9, Math.PI, 0); ks.add(ksl); r.ksLed = at(sph(.025, M(0x330000, { e: 0xff1744, ei: 1.5 }), 8), .14, .22, -.05); ks.add(r.ksLed); obj('keyswitch', ks, [0, 4.4], '감독 콘솔 열쇠 구멍', 1.5);
    /* 유물 진열장 */ const cs = new THREE.Group(); cs.position.set(-3.3, 0, -7.7); P.add(cs); cs.add(at(box(1.3, .9, .8, M(0x4e342e, { r: .6 })), 0, .45, 0)); const cg = new THREE.MeshStandardMaterial({ color: 0xd0e4f0, roughness: .05, transparent: true, opacity: .18, depthWrite: false }); r.caseLid = new THREE.Group(); r.caseLid.position.set(0, .9, -.4); cs.add(r.caseLid); r.caseLid.add(at(box(1.26, .6, .76, cg), 0, .3, .4));
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.13, .03, 8, 24), M(0x9e9e9e, { m: .8, r: .4 })); ring.rotation.x = Math.PI / 2; ring.position.set(-.3, .93, .05); cs.add(ring); r.relKey = new THREE.Group(); r.relKey.position.set(.25, .92, .1); cs.add(r.relKey); r.relKey.add(at(box(.18, .015, .04, M(0xd4af37, { m: .7, r: .3 })), 0, 0, 0)); r.relKey.add(at(cyl(.05, .05, .015, M(0xd4af37, { m: .7, r: .3 }), 14), -.12, 0, 0));
    const pt = new THREE.Mesh(new THREE.CircleGeometry(.12, 24), new THREE.MeshBasicMaterial({ color: 0x1565c0 })); pt.rotation.x = -Math.PI / 2; pt.position.set(.05, .911, -.2); cs.add(pt); const csl = label(c, 1.2, .16, '누리별 1호 유물', '#3e2723', '#ffe0b2', 14); csl.position.set(0, .7, .41); cs.add(csl); col(-3.3, -7.7, .75); obj('case', cs, [-2.0, -7.0], '1호 유물 진열장', 1.6);
    /* 별자리 판(동쪽 벽) */ const sc = new THREE.Group(); sc.position.set(4.46, 0, -5.8); P.add(sc); const scm = screen(c, 2.0, 1.2, 600, 360, (q, w, h) => { q.fillStyle = '#0d1530'; q.fillRect(0, 0, w, h); TXT(q, '계절별 대표 별자리', w / 2, 26, 26, '#ffe082'); const cols = [['봄', '#66bb6a'], ['여름', '#42a5f5'], ['가을', '#ffa726'], ['겨울', '#eceff1']]; cols.forEach(([t, cc], i) => { TXT(q, t, 75 + i * 150, 70, 24, cc); q.strokeStyle = cc; q.lineWidth = 2; q.strokeRect(12 + i * 150, 52, 126, 290); }); SEED = 3621; for (let i = 0; i < 4; i++) for (let k = 0; k < 8; k++) { q.fillStyle = '#fff'; q.beginPath(); q.arc(30 + i * 150 + rr() * 90, 110 + rr() * 210, 1.5 + rr() * 2.5, 0, 7); q.fill(); } }); scm.rotation.y = -Math.PI / 2; scm.position.y = 1.7; sc.add(scm); sc.add(at(box(.04, 1.3, 2.1, M(0x3e2723)), .02, 1.7, 0)); obj('starchart', sc, [3.3, -5.8], '별자리 판', 1.7);
    /* 1호 팀 사진(동쪽 벽) */ const pp = new THREE.Group(); pp.position.set(4.46, 0, 2.5); P.add(pp); const ppm = screen(c, 1.3, .9, 390, 270, (q, w, h) => { q.fillStyle = '#d7c9a7'; q.fillRect(0, 0, w, h); q.fillStyle = '#8d7b5c'; q.fillRect(20, 20, w - 40, 190); q.fillStyle = '#a6956f'; q.fillRect(20, 150, w - 40, 60); for (let i = 0; i < 6; i++) { const x = 60 + i * 54; q.fillStyle = i === 2 ? '#c62828' : '#5d4f3a'; q.fillRect(x - 14, 120, 28, 50); q.fillStyle = '#e8d2b0'; q.beginPath(); q.arc(x, 105, 13, 0, 7); q.fill(); q.fillStyle = '#2b2118'; q.beginPath(); q.arc(x, 100, 13, Math.PI, 0); q.fill(); } q.fillStyle = '#b71c1c'; q.fillRect(156, 118, 28, 8); TXT(q, '1996. 12. 누리별 1호 팀', w / 2, 238, 22, '#3e2723'); }); ppm.rotation.y = -Math.PI / 2; ppm.position.y = 1.7; pp.add(ppm); pp.add(at(box(.05, 1.0, 1.4, M(0x5d4037)), .02, 1.7, 0)); obj('photo', pp, [3.3, 2.5], '1호 팀 사진', 1.6);
    /* 벽시계 · 지구본 */ const ck = new THREE.Group(); ck.position.set(4.46, 0, -1.8); P.add(ck); const ckm = cyl(.32, .32, .06, M(0xfafafa), 28); ckm.rotation.z = Math.PI / 2; ckm.position.y = 2.6; ck.add(ckm); r.hand = new THREE.Group(); r.hand.position.set(-.05, 2.6, 0); ck.add(r.hand); r.hand.add(at(box(.01, .22, .02, M(0x111111)), 0, .1, 0)); const hh = at(box(.01, .15, .03, M(0x111111)), 0, .06, 0); hh.rotation.x = 2.2; r.hand.add(hh); obj('clock', ck, [3.3, -1.8], '벽시계', 1.6);
    const gl = globeModel(c); gl.g.position.set(-3.6, 0, 7.2); P.add(gl.g); r.globe = gl.s; col(-3.6, 7.2, .35); obj('globe', gl.g, [-2.6, 6.4], '지구본', 1.5);
    /* 조립동 창 · 남쪽 창 · 문 */ const hw = new THREE.Group(); hw.position.set(-4.45, 0, -.6); P.add(hw); hit(c, hw, .1, 1.8, 2.4, 0, 1.75, 0); obj('hallwin', hw, [-3.3, -.6], '조립동이 보이는 창', 1.6);
    const sw = new THREE.Group(); sw.position.set(2.8, 0, 8.9); P.add(sw); hit(c, sw, 2, 2, .1, 0, 1.9, 0); obj('window', sw, [2.8, 7.7], '남쪽 큰 창', 1.6);
    const dr = new THREE.Group(); dr.position.set(2.2, 0, -8.95); P.add(dr); dr.add(at(box(1.2, 2.2, .08, M(0x6d4c41, { r: .6 })), 0, 1.1, 0)); dr.add(at(box(.06, .25, .06, M(0xd4af37, { m: .6 })), .45, 1.05, .07)); const dl = label(c, 1.0, .18, '계단 · 조립동', '#3e2723', '#ffe0b2', 14); dl.position.set(0, 2.35, .05); dr.add(dl); obj('door', dr, [2.2, -7.8], '계단 문(조립동으로)', 1.5);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    door(a) { a.goRoom(1); },
    tape(a) { a.refs.playT = 0; a.done('tape'); a.look('🎞️ 청음 경보 녹음기', `<p>재생 단추를 누르자 테이프가 돌아가요. 지지직…</p><div style="background:#2b2118;color:#ffe0b2;border-radius:10px;padding:10px 14px"><small>[1996년 12월 20일 밤 11시 40분 · 녹음]</small><br>“…쉬이이… 이 소리, 바람 소리가 아니야. <b>아직 아니야! 다시 확인해!</b>”<br><small>(찰칵)</small></div><p>무전기에서 들리던 바로 그 목소리예요! 녹음기 옆 명판:</p><p style="background:#efe6d2;border-radius:8px;padding:8px"><b>청음 경보 장치 (1997년, 1호 팀 설치)</b><br>조립동 헬륨 배관 곁 마이크가 ‘쉬익’ 하는 가스 새는 소리를 들으면, 이 목소리와 마이크 소리를 <b>7번 채널</b>로 내보냅니다. 다시는 같은 실패가 없도록.</p><p>‘로켓 유령’의 속삭임은… 30년 동안 조립동을 지켜 온 <b>경보 장치</b>였어요!</p>`, 'n_tape'); },
    typewriter(a) { a.look('📄 타자기에 끼워진 종이', '<p style="font-family:monospace;background:#fffdf0;padding:10px;border-radius:8px"><b>누리별 1호 실패 보고서</b> (1997. 1.)<br>· 1996. 12. 21. 07:00 발사. 2단 엔진이 41초 일찍 꺼짐 → 위성이 궤도에 오르지 못함.<br>· 원인: 2단 <b>헬륨 배관 이음매</b>가 덜 조여 있었음. 헬륨이 새어 연료 탱크를 누르는 힘이 모자랐음.<br>· 발사 전날 밤, ‘쉬이이’ 소리를 들은 사람이 있었으나 바람 소리로 여김.<br>· 다짐: 조립동에 청음 마이크를 단다. — 책임 연구원 서누리</p>', 'n_report'); a.done('typewriter'); },
    starchart(a) { a.look('✨ 계절별 대표 별자리 판', starChartHTML(), 'n_stars'); a.done('starchart'); },
    window(a) { a.look('🌌 남쪽 큰 창', '<p>바다 건너 곶 끝에 빨간 불을 깜빡이는 <b>발사대 탑</b>이 보여요. 새벽 4시가 되면 누리별 7호가 저기로 가요.</p><p>남쪽 하늘엔 별이 가득해요. 창 유리에는 기념관이 붙여 둔 <b>별자리 안내선</b>이 희미하게 그려져 있어 별자리 모양을 알아볼 수 있어요. 고개를 들어 높은 곳까지 살펴봐요.</p><p class="small">지금은 12월, 한겨울 밤이에요.</p>', 'n_window'); a.done('window'); },
    case(a) { if (a.flag('caseOpen')) { if (!a.has('key') && !a.flag('keyTaken')) { a.setFlag('keyTaken'); a.refs.relKey.visible = false; return a.give('key', '누리별 1호 발사 열쇠. 감독 콘솔 열쇠 구멍에 맞을 것 같아요.'); } return a.look('🏺 1호 유물 진열장', '<p>헐거웠던 바로 그 <b>헬륨 배관 고정 링</b>과 1호 휘장이 남아 있어요. 링 옆 쪽지: “작은 링 하나가 로켓 하나를 멈출 수 있다.”</p>'); }
      const K = ['orion', 'leo', 'taurus', 'cygnus', 'gemini', 'lyra', 'canis', 'pegasus'], N = { orion: '오리온자리', leo: '사자자리', taurus: '황소자리', cygnus: '백조자리', gemini: '쌍둥이자리', lyra: '거문고자리', canis: '큰개자리', pegasus: '페가수스자리' };
      a.lock({ type: 'pick', title: '🏺 1호 유물 진열장', intro: '<p>“1호 팀이 발사 전날 밤, 이 창으로 <b>남쪽 하늘</b>에서 본 별자리를 <b>모두</b> 고르세요. 오늘 밤 하늘도 그날과 똑같답니다.” — 기념관 체험 문제</p>', items: K.map(k => ({ k, n: N[k], svg: cSVG(k) })), need: ['orion', 'taurus', 'gemini', 'canis'], ok: '딸깍! 유리 뚜껑이 열렸어요.',
        onSolve: () => { a.setFlag('caseOpen'); a.done('case'); setTimeout(() => { a.give('key', '누리별 1호 발사 열쇠. 감독 콘솔 열쇠 구멍에 맞을 것 같아요.'); a.setFlag('keyTaken'); a.refs.relKey.visible = false; setTimeout(() => a.look('🏺 진열장 속 유물', '<p>열쇠 옆에 쇠고리 하나가 놓여 있어요. 명판: “<b>누리별 1호의 헐거웠던 헬륨 배관 고정 링</b>. 작은 링 하나가 로켓 하나를 멈출 수 있다.” — 서누리</p>', 'n_ring'), 3800); }, 1300); } }); },
    relay(a, used) { const R = a.refs;
      if (a.flag('called')) return a.look('📻 무전 중계기', '<p>“이송차 운전칸에 타렴. 발사대에서 기다릴게.” — 서누리 센터장님</p><p class="small">감독 콘솔 열쇠 구멍에 1호 발사 열쇠를 꽂아 조립동 큰 문을 열어요.</p>');
      if (used === 'radio' || a.flag('radioIn')) { if (!a.flag('radioIn')) { a.setFlag('radioIn'); R.radioIn.visible = true; a.take('radio'); }
        if (!a.flag('fixed')) return a.toast('📻 지지직… “쉬이이… 아직… 아니야…” 속삭임이 너무 커서 아무 말도 들리지 않아요. ‘쉬이이’ 소리부터 멈춰야 해요!', 3600);
        return a.lock({ type: 'match', title: '📻 발사 통제 센터 연결', intro: '<p>지지직… “여기는 발사 통제 센터. 7번 채널 경보가 멈췄다고? 누구지? 무슨 일인지 차근차근 보고해 주렴.”</p>', left: ['① 무전기 속 “쉬이이” 소리의 정체', '② 헬륨이 새던 곳', '③ 새는 곳을 확인한 방법', '④ “아직 아니야” 목소리의 주인'], right: ['로켓에 사는 유령의 숨소리', '2단 헬륨 배관에서 헬륨이 새는 소리', '①번 이음매', '③번 이음매', '누설 검지액을 뿌려 거품이 생기는 곳을 찾았어요', '손으로 만져 차가운 곳을 찾았어요', '1996년 누리별 1호 책임 연구원 서누리', '조립동 경비 아저씨'], answer: [1, 3, 4, 6], no: '“음… 다시 한번 차근차근 말해 줄래?”', ok: '“…알겠다. 정말 고맙구나.”',
          onSolve: () => { a.setFlag('called'); a.done('relay'); setTimeout(() => a.look('📻 센터장님의 목소리', '<p>한참 조용하더니, 떨리는 목소리가 들려요.</p><p>“나는 별누리 우주 센터장 <b>서누리</b>란다. 테이프 속 ‘아직 아니야’… 그건 30년 전 스물여덟 살의 <b>내 목소리</b>야. 그날 밤 끝내 새는 곳을 못 찾아서 1호를 잃었지. 그래서 다시는 그런 일이 없도록 그 마이크를 달았단다. 다들 오래돼서 잊어버렸는데… 오늘 밤 네가 그 경보를 알아들었구나.”</p><p>“네 덕분에 7호는 1호와 같은 실패를 하지 않을 거야. 이제 나오렴. 봉인 모드라 우리 쪽에선 문을 못 열어. 하지만 그 통제실 <b>감독 콘솔</b>에는 1호 때 만든 <b>큰 문 수동 열기 장치</b>가 있어. 1호 발사 열쇠를 꽂아 돌려. 그리고 조립동 <b>이송차 운전칸</b>에 타렴. 이송차가 너를 발사대까지 데려다줄 거야. 우리가 거기서 기다릴게.”</p>', 'n_call'), 1300); } }); }
      if (used) return a.wrongItem();
      a.look('📻 무전 중계기', '<p>“CH 07” 주황 글씨가 깜빡이는 무전 중계기예요. 옆에 손바닥만 한 홈이 있어요: “휴대 무전기를 꽂으면 발사 통제 센터와 이야기할 수 있어요.”</p>'); },
    keyswitch(a, used) { if (a.flag('doorOpen')) return a.look('🔑 감독 콘솔', '<p>열쇠가 돌아가 있어요. 조립동 큰 문이 열렸어요! 이송차 운전칸으로 가요.</p>');
      if (used === 'key') { if (!a.flag('called')) return a.toast('통제 센터의 허락 없이 큰 문을 열면 안 될 것 같아요. 먼저 무전 중계기로 연락해요.', 3000); a.take('key'); a.refs.keyIn.visible = true; a.setFlag('doorOpen'); a.done('keyswitch'); a.good(); a.toast('철컥, 끼리릭— 열쇠를 돌렸어요! 창밖 조립동에서 큰 문이 천천히 올라가요. 이제 이송차 운전칸으로!', 3800); return; }
      if (used) return a.wrongItem(); a.look('🔑 감독 콘솔 열쇠 구멍', '<p>“조립동 큰 문 · 수동 열기”라고 쓰여 있어요. 금빛 열쇠 구멍이 있어요.</p>'); },
    photo(a) { a.look('🖼️ 1호 팀 사진', '<p>1996년 12월, 누리별 1호 앞에서 찍은 사진이에요. 가운데 <b>빨간 목도리</b>를 두른 젊은 연구원이 활짝 웃고 있어요. 사진 아래: “책임 연구원 서누리(28)”.</p><p class="small">어디서 본 듯한 웃음이에요. 캠프 첫날 인사하던 흰머리 센터장님…?</p>', 'n_photo'); a.done('photo'); },
    hallwin(a) { a.look('🪟 조립동이 보이는 창', `<p>창 아래로 누리별 7호가 길게 누워 있어요. ${a.flag('doorOpen') ? '남쪽 큰 문이 열려 새벽빛이 들어와요!' : '남쪽 끝 큰 문은 꽉 닫혀 있어요.'}</p>`); a.done('hallwin'); },
    phone(a) { a.look('☎️ 빨간 직통 전화', '<p>다이얼을 돌려 봤지만 아무 소리도 안 나요. 선이 30년 전에 끊겼대요. 옆에 쪽지: “지금은 무전 중계기를 쓰세요.”</p>'); },
    globe(a) { a.look('🌍 지구본', '<p>지구본을 돌려 보니 우리나라 남쪽 바닷가에 별 스티커가 붙어 있어요. 지구는 서쪽에서 동쪽으로 하루에 한 바퀴 돌아요(자전). 그래서 밤하늘 별자리도 동쪽에서 떠서 서쪽으로 지는 것처럼 보여요.</p>'); },
    clock(a) { a.look('🕰️ 벽시계', '<p>바늘이 새벽 2시 쪽을 가리켜요. 롤아웃까지 얼마 안 남았어요!</p>'); },
  },
  onFrame(dt, tt, a) {
    const r = a.refs; if (!r || !r.P) return; const C = r.camR; if (C && C.far !== 180) { C.far = 180; C.updateProjectionMatrix(); }
    if (C) r.sky.position.copy(C.position);
    r.rcont.position.set(a.flag('cranedDone') ? CONTP.x : CONT0.x, 0, a.flag('cranedDone') ? CONTP.z : CONT0.z);
    if (a.flag('doorOpen')) { r.dT3 = Math.min(9, (r.dT3 === undefined ? (a.flag('doorShown') ? 9 : 0) : r.dT3) + dt); r.hsR.setDoor(sm(r.dT3, 0, 8)); r.keyIn.rotation.y = -1.2; }
    r.ksLed.material.emissive.set(a.flag('doorOpen') ? 0x00e676 : 0xff1744);
    r.od.towerLights.forEach((s, i) => s.material.opacity = Math.sin(tt * 3 + i) > 0 ? .95 : .25);
    r.rlLed.material.emissiveIntensity = a.flag('fixed') ? (a.flag('called') ? .3 : 1 + Math.sin(tt * 6)) : 2 * Math.abs(Math.sin(tt * 11));
    if (r.playT !== undefined) { r.playT += dt; r.reels.forEach(x => x.rotation.z -= dt * 4); if (r.playT > 6) r.playT = undefined; }
    r.hand.rotation.x = -tt * .02; r.globe.rotation.y += dt * .1;
    whisper(a, dt, r);
  },
};

/* ===================== 내보내기 ===================== */
export default {
  id: 'g6-rocket-3d', title: '발사 전야, 로켓의 속삭임', emoji: '🚀', subtitle: '6학년 · 수학 · 과학 · 실과', grade: 6, homeUrl: '../../',
  theme: { gold: '#ffb74d', night: '#070b16', panel: 'rgba(10,16,30,.94)', box1: '#1f6fb2', box2: '#0b2545', line: 'rgba(144,202,249,.45)' },
  story: '<p>내일 아침 7시, 남쪽 바닷가 <b>별누리 우주 센터</b>에서 우리나라 로켓 <b>누리별 7호</b>가 우주로 떠나요. 로켓 꼭대기에는 우리 반이 1년 동안 만든 손바닥만 한 큐브위성 <b>꿈별이</b>도 실려 있어요.</p><p>우리 반 대표로 ‘발사 전야 캠프’에 온 나는 기념품 무전기를 받았어요. 그런데 밤 12시, 무전기에서 지지직— 낯선 목소리가 새어 나왔어요. “<b>쉬이이… 아직… 아니야…</b>”</p><p>캠프 언니 오빠들이 수군거렸어요. “30년 전 <b>1호 로켓</b>이 실패하던 밤에도 똑같은 속삭임이 들렸대. <b>로켓 유령</b>이 실패를 미리 알려 주는 거래.”</p><p>꿈별이 쌍둥이가 있는 위성 점검실에 몰래 들어간 순간— 삐삐! “<b>발사 전 봉인 모드</b>: 새벽 4시까지 모든 문이 잠깁니다.”</p><p><b>속삭임의 정체를 밝히고 우주 센터를 빠져나가요!</b></p>',
  winText: '<p>이송차가 큰 문을 빠져나와 새벽 바닷길을 달렸어요. 발사대에서는 선생님과 한별 연구원, 그리고 흰머리 <b>서누리 센터장님</b>이 나를 꼭 안아 주셨어요. 누리별 7호가 유압 기둥에 밀려 천천히 일어나 겨울 별을 가리켰어요.</p><p>아침 7시. “5, 4, 3, 2, 1, 발사!” 누리별 7호가 불기둥을 뿜으며 하늘로 솟아올랐어요. 2단 엔진은 끝까지 힘차게 탔고, 몇 분 뒤 우주에서 <b>꿈별이의 첫 신호</b>가 도착했어요. 우리 반 친구들이 얼싸안고 펄쩍펄쩍 뛰었어요.</p><p>센터장님이 빨간 목도리를 내 목에 둘러 주셨어요. “30년 전 내가 못 찾은 소리를 네가 찾았구나. 실패는 끝이 아니라 <b>다음 발사의 설계도</b>란다.”</p><p>‘로켓 유령’의 속삭임은 1호 팀이 남긴 경보 장치였어요. 30년 동안 조립동을 지키다가, 오늘 밤 드디어 누군가에게 닿았어요. 🚀</p>',
  titles: ['🚀 명예 발사 책임자', '🛰️ 꿈별이 지킴이', '🔧 헬륨 탐정', '🌌 별 보는 견학생'],
  items: {
    radio: { n: '기념품 무전기', e: '📻', d: '발사 전야 캠프 기념품. 7번 채널에서 이상한 속삭임이 들려요.' },
    card: { n: '연구원 출입 카드', e: '🪪', d: '한별 연구원의 카드. 봉인 모드 비상 해제에 쓸 수 있대요.' },
    battery: { n: '시험용 건전지', e: '🔋', d: '꿈별이 쌍둥이에게서 빌린 AA 건전지 2개.' },
    wrench: { n: '우주용 토크 렌치', e: '🔧', d: '볼트를 정해진 알맞은 힘으로만 조이는 렌치. 알맞은 힘이 되면 “딸깍!”' },
    det0: { n: '초음파 탐지기(빈)', e: '🎧', d: '가스가 새는 ‘쉬익’ 소리를 찾는 기계. 건전지 칸이 비었어요.' },
    det: { n: '초음파 누설 탐지기', e: '🎧', d: '골라 들고 걸어 다니면 화면 막대가 소리 크기를 보여 줘요. 가까울수록 높아요!' },
    soap: { n: '누설 검지액', e: '🫧', d: '이음매에 뿌리면, 가스가 새는 곳에서 거품이 보글보글 생겨요.' },
    key: { n: '1호 발사 열쇠', e: '🔑', d: '30년 전 누리별 1호 감독 콘솔의 열쇠.' },
  },
  combos: [
    ['det0', 'battery', 'det', '건전지를 넣었어요. 삐— 탐지기가 켜졌어요! 골라 든 채로 조립동을 걸어 봐요.'],
  ],
  rooms: [room1, room2, room3],
};
