/* 6학년 「0번 탑승구의 유령 방송」 — 방 3개 (옛 터미널 대합실 ↔ 옛 비행기 구름새호 객실(탑승교로 자유롭게 오가기) → 수하물 처리장(한 방향) → 수하물 벨트를 타고 새 터미널 3번 벨트로 탈출)
   여름 방학 첫날 밤, 태풍 때문에 시드니행 비행기가 새벽 5시로 미뤄졌어요. 대합실에서 한 아이가 할아버지 손을 잡고 “구름아!” 하며 울어요.
   공사 중인 옛 터미널(내일 문을 여는 ‘하늘길 항공 박물관’)에서 들려온 낡은 방송: “구름새호 0편, 탑승을 시작합니다…” — 50년 전 태풍 밤에 떠나지 못한 유령 비행기 이야기.
   살짝 들어간 순간 정전과 함께 방화 셔터가 내려와요.
   옛 터미널 대합실(32×18 m, 높이 9 m 둥근 지붕 넷, 북쪽 통유리 너머 비 내리는 활주장과 구름새호·탑승교·관제탑·새 터미널, 번개):
     크레파스 탑승권(구름새 항공 0편, 승객: 구름이, 좌석 12C, 탑승구 0) / 출발 안내판(1975년 8월 29일 00:00 0편 시드니) / 탑승 수속 안내판(경유지 위도·경도)
     세계 지도 벽화(위도·경도) → 탑승구 0(order, 탑승권을 대고: 마닐라 → 다윈 → 시드니)
     띠그래프(1975년 8월 국제선 승객 1,600명의 목적지, 시드니 눈금 3칸 = 15 %) → 직원 보관함(number 240 = 1,600 × 15 %, 단서 쪽지는 기장 가방 속) → 직원 카드·케이블 타이·길 지도 조각 ①
   구름새호 객실(탑승교로 오가요. 2+2 좌석 14줄, 뒤쪽 갤리, 앞쪽 조종실):
     좌석 12C 주머니(행사 안내 카드·회색 깃털) / 갤리 기내식 준비표(주스 5 1/4 L ÷ 3/8 L) → 카트(dial 1·4) → 승무원 수첩 달력(8월 22일 보름달)
     조종실 문(text: 0편이 떠나려던 8월 29일 밤의 달 = 하현달) → 기장 가방(match: 기체와 쓰임 — 산소·질소·이산화 탄소·헬륨·네온) → 땅콩·길 지도 조각 ②·보관함 쪽지·비행 일지
   수하물 처리장(26×16 m, 높이 9 m. 출발 벨트·오르막 벨트·높은 벨트·엑스선 검사기·분류 고리·나선 미끄럼, 직원 문은 들어가면 잠겨요):
     유령 방송의 정체 = 오르막 벨트 난간 위 회색앵무 구름이 / 돌봄 쪽지 / 부서진 이동장 + 케이블 타이 = 고친 이동장
     땅콩으로 구름이 부르기 → 어깨 위 구름이 + 부리로 떨어뜨린 길 지도 조각 ③ → 어깨 위 구름이 + 고친 이동장 = 이동장 속 구름이
     전원판(pick: 모터 두 개를 병렬로 이은 회로 ②·④) → 길 설정 화면(dir, 마지막 메타: 지도 조각 셋을 이어 3번 벨트까지 ◆ 갈림길마다 ↑ → ↓ → ↓ ↑ →)
   탈출: 체험용 수하물 통에 앉아 벨트를 타고 오르막 → 높은 벨트 → 엑스선 검사기(내 뼈와 구름이 뼈!) → 연결 터널 → 나선 미끄럼 → 고무 커튼 → 새 터미널 3번 수하물 벨트(가족·하랑·할아버지)
   반전 ① 유령 방송 = 말 따라 하는 회색앵무 구름이(하랑이가 잃어버린 ‘구름이’) ② 곳곳의 자물쇠 = 내일 박물관 개관 행사 ‘0편 탈출 대작전’ 문제
   ③ ‘떠나지 못한 유령 기장’ = 하랑이 할아버지 윤바람 기장(박물관 명예 관장). 50년 전 태풍 밤에 승객을 지키려고 스스로 0편을 띄우지 않았어요
   교과: 사회(위도와 경도로 세계 여러 나라 찾기, 남반구 계절) · 수학(띠그래프와 백분율, 분수의 나눗셈) · 과학(달의 모양 변화, 여러 가지 기체의 쓰임, 전기 회로의 직렬·병렬) */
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
function skySphere(c, tex, r = 56) { const { THREE } = c; const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 24), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, depthWrite: false, fog: false })); m.renderOrder = -2; return m; }
function snowTex(c, rep) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#f3f7fa'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2200; i++) { g.fillStyle = `rgba(${rr() < .5 ? '170,190,210' : '255,255,255'},${.15 + rr() * .3})`; g.fillRect(rr() * w, rr() * h, 2, 2); } for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(190,205,222,.18)'; g.beginPath(); g.ellipse(rr() * w, rr() * h, 20 + rr() * 30, 6 + rr() * 8, rr() * 3, 0, 7); g.fill(); } }, rep); }
const SV = (vb, w, inner, bg = '#fffdf6') => `<svg viewBox="${vb}" width="${w}" style="max-width:100%;display:block;margin:6px auto;background:${bg};border-radius:10px">${inner}</svg>`;
function snowPine(c, h) { const { THREE, M, cyl, at } = c; const g = new THREE.Group(); g.add(at(cyl(h * .03, h * .05, h * .3, M(0x5d4037, { r: .9 }), 6), 0, h * .15, 0)); const gm = M(0x2f5a3a, { r: .85 }), sm2 = M(0xf6fafc, { r: .7 });
  for (let i = 0; i < 4; i++) { const r = h * (.3 - i * .06), y = h * (.25 + i * .18); const cn = new THREE.Mesh(new THREE.ConeGeometry(r, h * .3, 9), gm); cn.position.y = y + h * .15; g.add(cn); const sn = new THREE.Mesh(new THREE.ConeGeometry(r * .82, h * .12, 9), sm2); sn.position.y = y + h * .24; g.add(sn); } return g; }
function railing(c, len, h, m, n) { const { THREE, box, at } = c; const g = new THREE.Group(); g.add(at(box(len, .08, .1, m), 0, h, 0)); const k = n || Math.max(2, Math.round(len / .35)); for (let i = 0; i <= k; i++) g.add(at(box(.04, h, .04, m), -len / 2 + len * i / k, h / 2, 0)); return g; }
function frameBox(c, w, h, tex, fcol = 0x6d4c41) { const { THREE, M, box, at } = c; const g = new THREE.Group(); g.add(at(box(w + .1, h + .1, .04, M(fcol, { r: .6 })), 0, 0, 0)); const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), M(0xffffff, { r: .85, map: tex })); p.position.z = .025; g.add(p); return g; }
function heroesOf(r) { const sc = r.P && r.P.parent; if (!sc || !sc.isScene) return []; if (!r._hs) r._hs = sc.children.filter(o => o.isGroup && (o.userData.legs || (o.children[0] && o.children[0].material && o.children[0].material.alphaTest > 0))); return r._hs; }
function camApply(r, a, cam, lift = 0) {
  const S = a.S, hasS = S && typeof S.x === 'number', C = r.camR; const third = heroesOf(r).some(h => h.visible);
  if (cam) { r.cam = { x: cam.x, z: cam.z, yaw: cam.yaw, pitch: cam.pitch, y: 1.45 + lift }; if (hasS) { S.x = cam.x; S.z = cam.z; S.yaw = cam.yaw; S.pitch = cam.pitch; } if (C && !third) { C.position.x = cam.x; C.position.z = cam.z; C.rotation.set(cam.pitch, cam.yaw, 0); } }
  else r.cam = undefined;
  if (lift) { if (C) C.position.y += lift; for (const h of heroesOf(r)) if (h.visible) h.position.y += lift; }
}
function fader(c) { const { THREE } = c; const m = new THREE.Mesh(new THREE.SphereGeometry(.3, 12, 8), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0, side: THREE.BackSide, depthTest: false, depthWrite: false, fog: false })); m.renderOrder = 999; m.visible = false; return m; }
function fadeTo(r, op) { const f = r.fade; if (!f) return; f.material.opacity = op; f.visible = op > .01; if (r.camR) f.position.copy(r.camR.position); }
/* ===================== A27 공통: 폭풍 하늘·번개·비, 바깥 활주장, 구름새호, 탑승교, 앵무새, 벨트 ===================== */
/* 바깥 좌표 = 대합실 좌표(북쪽 −z가 활주장). 구름새호는 코를 대합실 쪽(+z)으로 두고 서 있어요. */
const CAB = { x: -10, y: 2.0, z: -26.2 };     // 객실 바닥 가운데. 객실 방 좌표 = (−(x+10), y−2, −(z+26.2))
const PR_F = 1.85, PAX = .9;                   // 동체 바깥 반지름, 동체 축 높이(객실 바닥에서)
const GATE_X = -6.6;                           // 탑승구 0과 탑승교
const TOWER = { x: 27, z: -31 };
/* 한 대씩 그려야 하는 큰 것들은 재질별로 묶어 그리기 횟수를 줄여요 */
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
/* 상자 꼭짓점 여덟 개를 옮겨 날개·꼬리 같은 모양 만들기. k = [x부호][y부호][z부호] 문자열 예) 'pnp' */
function hexa(c, P, m) { const { THREE } = c; const g = new THREE.BoxGeometry(1, 1, 1); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const k = (p.getX(i) > 0 ? 'p' : 'n') + (p.getY(i) > 0 ? 'p' : 'n') + (p.getZ(i) > 0 ? 'p' : 'n'); const q = P[k]; p.setXYZ(i, q[0], q[1], q[2]); }
  g.computeVertexNormals(); return new THREE.Mesh(g, m); }
/* 날개 모양: 뿌리(앞전 z0·뒷전 z1, x0, y0, 두께 t0) → 끝(z2·z3, x1, y1, t1) */
function wingShape(c, r, t, m) { return hexa(c, { nnp: [r.x0, r.y0 - r.t0 / 2, r.z0], nnn: [r.x0, r.y0 - r.t0 / 2, r.z1], npp: [r.x0, r.y0 + r.t0 / 2, r.z0], npn: [r.x0, r.y0 + r.t0 / 2, r.z1], pnp: [t.x1, t.y1 - t.t1 / 2, t.z2], pnn: [t.x1, t.y1 - t.t1 / 2, t.z3], ppp: [t.x1, t.y1 + t.t1 / 2, t.z2], ppn: [t.x1, t.y1 + t.t1 / 2, t.z3] }, m); }

/* ---------- 폭풍 하늘과 번개 ---------- */
function stormSkyTex(c) { return c.ctex(1024, 512, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0a0d16'); gr.addColorStop(.38, '#161d2b'); gr.addColorStop(.49, '#2b3346'); gr.addColorStop(.53, '#1a2030'); gr.addColorStop(1, '#06080c'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  SEED = 2701; for (let i = 0; i < 900; i++) { const x = rr() * w, y = h * (.06 + rr() * .44), r = 16 + rr() * 64, a = .05 + rr() * .1, v = 64 + rr() * 64 | 0; const rg = g.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, `rgba(${v},${v + 8},${v + 22},${a})`); rg.addColorStop(1, `rgba(${v},${v + 8},${v + 22},0)`); g.fillStyle = rg; g.fillRect(x - r, y - r, r * 2, r * 2); if (x < r) { g.save(); g.translate(w, 0); g.fillRect(x - r, y - r, r * 2, r * 2); g.restore(); } }
  const hg = g.createLinearGradient(0, h * .43, 0, h * .53); hg.addColorStop(0, 'rgba(255,160,80,0)'); hg.addColorStop(.75, 'rgba(255,160,80,.16)'); hg.addColorStop(1, 'rgba(255,160,80,0)'); g.fillStyle = hg; g.fillRect(0, h * .43, w, h * .1); }); }
function stormSky(c) { const { THREE } = c; const g = new THREE.Group();
  const s = skySphere(c, stormSkyTex(c), 70); s.material.color.setHex(0xb8c0d0); g.add(s);
  const fl = new THREE.Mesh(new THREE.SphereGeometry(69, 32, 16), new THREE.MeshBasicMaterial({ color: 0x9fb4ff, transparent: true, opacity: 0, side: THREE.BackSide, depthWrite: false, fog: false, blending: THREE.AdditiveBlending })); fl.renderOrder = -1; g.add(fl);
  const bolt = new THREE.Sprite(new THREE.SpriteMaterial({ map: boltTex(c), transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, opacity: 0 })); bolt.scale.set(26, 34, 1); bolt.renderOrder = -1; g.add(bolt);
  g.userData = { sky: s, fl, bolt }; return g; }
function boltTex(c) { return c.ctex(128, 256, (g, w, h) => { g.clearRect(0, 0, w, h); SEED = 777; const pts = [[w * .5, 0]]; let x = w * .5; for (let y = 16; y <= h; y += 16) { x += (rr() - .5) * 30; pts.push([Math.max(10, Math.min(w - 10, x)), y]); }
  for (const [lw, col] of [[14, 'rgba(140,170,255,.18)'], [6, 'rgba(190,210,255,.6)'], [2.2, 'rgba(255,255,255,1)']]) { g.strokeStyle = col; g.lineWidth = lw; g.lineJoin = 'round'; g.beginPath(); pts.forEach(([a, b], i) => i ? g.lineTo(a, b) : g.moveTo(a, b)); g.stroke(); }
  g.strokeStyle = 'rgba(220,230,255,.8)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(pts[6][0], pts[6][1]); g.lineTo(pts[6][0] + 28, pts[6][1] + 40); g.lineTo(pts[6][0] + 22, pts[6][1] + 70); g.stroke(); }); }
/* 번개: 9.5초마다 한 번, 번쩍이는 때는 정해진 규칙(이어하기·미리보기에서도 똑같이) */
const FLASH_P = 9.5;
const flashSeed = n => Math.abs(Math.sin(n * 91.7 + 3.1) * 4375.85) % 1;
function flashLevel(tt) { const n = Math.floor(tt / FLASH_P); const t = tt - n * FLASH_P - (1.5 + flashSeed(n) * 5.5); if (t < 0 || t > .75) return 0; return Math.max(0, 1 - t / .13) + (t > .22 && t < .33 ? .75 : 0) + (t > .46 && t < .53 ? .45 : 0); }
function stormUpdate(S, cam, tt, r, a, hemi, base = .5, boost = 1.6) { if (!S) return 0; const f = Math.min(1, flashLevel(tt)); const u = S.userData; if (cam) S.position.copy(cam.position);
  u.fl.material.opacity = f * .55; u.sky.material.color.setHex(f > .05 ? 0xffffff : 0xb8c0d0); const n = Math.floor(tt / FLASH_P);
  if (f > 0) { const az = (r.boltAz ?? 0) + flashSeed(n + 7) * 2.4 - 1.2; u.bolt.position.set(Math.sin(az) * 58, 18 + flashSeed(n + 3) * 10, -Math.cos(az) * 58); u.bolt.material.opacity = Math.min(1, f * 1.3); } else u.bolt.material.opacity = 0;
  if (hemi) hemi.intensity = base + f * boost;
  if (a && r.thunderN !== n && tt - n * FLASH_P - (1.5 + flashSeed(n) * 5.5) > 1.6) { r.thunderN = n; if (r.live) { a.beep(48, 1.2, 'sawtooth', .05); setTimeout(() => a.beep(38, 1.0, 'triangle', .07), 160); } }
  return f; }
/* 비: 선 두 벌을 아래로 흘려 끝없이 내리게 */
function rainBox(c, x0, x1, z0, z1, y0, y1, n, skip, op = .32) { const { THREE } = c; const pos = []; SEED = 2727; for (let i = 0; i < n; i++) { const x = x0 + rr() * (x1 - x0), z = z0 + rr() * (z1 - z0); if (skip && skip(x, z)) continue; const y = y0 + rr() * (y1 - y0); pos.push(x, y, z, x + .07, y - .6, z + .04); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); const m = new THREE.LineBasicMaterial({ color: 0xa9bcd2, transparent: true, opacity: op, depthWrite: false });
  const g = new THREE.Group(); const H = y1 - y0; for (const k of [0, 1]) { const ls = new THREE.LineSegments(geo, m); ls.position.y = k * H; ls.frustumCulled = false; g.add(ls); } g.userData.H = H; return g; }
function rainUpdate(g, tt) { if (g) g.position.y = -((tt * 11) % g.userData.H); }
/* 유리에 흐르는 빗물 */
function glassRainTex(c) { return c.ctex(256, 512, (g, w, h) => { g.clearRect(0, 0, w, h); SEED = 2741; for (let i = 0; i < 90; i++) { const x = rr() * w, y = rr() * h, L = 20 + rr() * 90; const gr = g.createLinearGradient(0, y, 0, y + L); gr.addColorStop(0, 'rgba(200,215,235,0)'); gr.addColorStop(1, 'rgba(200,215,235,.35)'); g.strokeStyle = gr; g.lineWidth = 1 + rr() * 1.5; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 2, y + L * .3, x - 2, y + L * .6, x + (rr() - .5) * 4, y + L); g.stroke(); g.fillStyle = 'rgba(220,230,245,.35)'; g.beginPath(); g.arc(x, y + L, 1.6, 0, 7); g.fill(); }
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(210,225,240,${.15 + rr() * .25})`; g.beginPath(); g.arc(rr() * w, rr() * h, .6 + rr() * 1.4, 0, 7); g.fill(); } }, [3, 1]); }

/* ---------- 앵무새 구름이(회색앵무, 꼬리는 빨강) ---------- */
function featherTex(c, base = [150, 156, 162]) { return c.ctex(128, 128, (g, w, h) => { g.fillStyle = `rgb(${base})`; g.fillRect(0, 0, w, h); for (let y = 0; y < h + 12; y += 10) for (let x = (y / 10 % 2) * 8; x < w + 16; x += 16) { g.fillStyle = `rgba(${shade(base, 28)},.9)`; g.beginPath(); g.arc(x, y, 8, 0, Math.PI); g.fill(); g.strokeStyle = `rgba(${shade(base, -40)},.55)`; g.lineWidth = 1.2; g.beginPath(); g.arc(x, y, 8, 0, Math.PI); g.stroke(); } }); }
function parrotModel(c, s = 1) { const { THREE, M, sph, cyl, at } = c; const g = new THREE.Group(); const b = new THREE.Group(); b.scale.setScalar(s); g.add(b);
  const ft = featherTex(c), gray = M(0xffffff, { r: .85, map: ft }), dark = M(0x6f767c, { r: .85, map: featherTex(c, [104, 110, 118]) }), white = M(0xf1f1ee, { r: .7 }), black = M(0x161616, { r: .35 }), red = M(0xd8261f, { r: .6 });
  const body = sph(.1, gray, 18); body.scale.set(1, 1.32, .95); body.position.set(0, .17, 0); body.rotation.x = .28; b.add(body);
  const head = new THREE.Group(); head.position.set(0, .31, .045); b.add(head); head.add(sph(.072, M(0xffffff, { r: .85, map: featherTex(c, [178, 184, 190]) }), 16));
  for (const k of [-1, 1]) { const fp = sph(.034, white, 12); fp.scale.set(.55, 1, 1); fp.position.set(k * .052, .004, .032); head.add(fp); const eye = sph(.013, M(0xfff59d, { r: .3 }), 10); eye.position.set(k * .062, .008, .034); head.add(eye); const pu = sph(.007, black, 8); pu.position.set(k * .07, .008, .038); head.add(pu); }
  const bk = new THREE.Mesh(new THREE.ConeGeometry(.026, .062, 10), black); bk.position.set(0, -.012, .084); bk.rotation.x = 1.95; head.add(bk); head.add(at(sph(.027, black, 10), 0, .004, .066));
  const wings = [-1, 1].map(k => { const p = new THREE.Group(); p.position.set(k * .085, .25, -.01); b.add(p); const w = sph(.075, dark, 14); w.scale.set(.42, 1.25, 1.05); w.position.set(0, -.06, -.02); w.rotation.x = .3; p.add(w); return p; });
  const tail = new THREE.Mesh(new THREE.ConeGeometry(.05, .13, 8), red); tail.position.set(0, .05, -.09); tail.rotation.x = -2.6; b.add(tail);
  for (const k of [-1, 1]) { const f = at(cyl(.012, .012, .06, M(0x4e4e4e, { r: .8 }), 6), k * .035, .04, .02); b.add(f); const toe = at(cyl(.008, .008, .07, M(0x4e4e4e, { r: .8 }), 6), k * .035, .012, .03); toe.rotation.x = Math.PI / 2; b.add(toe); }
  return { g, head, wings, body }; }

/* ---------- 바깥: 활주장 바닥·불빛·건물 ---------- */
function apronTex(c) { return c.ctex(512, 512, (g, w, h) => { g.fillStyle = '#23262b'; g.fillRect(0, 0, w, h); SEED = 2733; for (let i = 0; i < 2600; i++) { const v = 30 + rr() * 30 | 0; g.fillStyle = `rgba(${v},${v + 2},${v + 6},.55)`; g.fillRect(rr() * w, rr() * h, 1 + rr() * 2, 1 + rr() * 2); }
  g.strokeStyle = 'rgba(10,10,12,.85)'; g.lineWidth = 3; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * w / 4, 0); g.lineTo(i * w / 4, h); g.stroke(); g.beginPath(); g.moveTo(0, i * h / 4); g.lineTo(w, i * h / 4); g.stroke(); }
  for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(120,140,170,.10)'; g.beginPath(); g.ellipse(rr() * w, rr() * h, 20 + rr() * 50, 8 + rr() * 20, rr() * 3, 0, 7); g.fill(); } }, [26, 22]); }
function pointsAt(c, pts, col, size) { const { THREE } = c; const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pts.flat(), 3)); const p = new THREE.Points(geo, new THREE.PointsMaterial({ color: col, size, sizeAttenuation: false, map: glowTex(c, '255,255,255'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); p.frustumCulled = false; return p; }
function litWindowsTex(c, cols, rows, seed, warm = .7) { return c.ctex(512, 256, (g, w, h) => { g.fillStyle = '#0c1018'; g.fillRect(0, 0, w, h); SEED = seed; const cw = w / cols, ch = h / rows; for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const on = rr() < .78; const wv = rr() < warm; g.fillStyle = on ? (wv ? `rgba(255,${210 + rr() * 30 | 0},${140 + rr() * 50 | 0},${.55 + rr() * .4})` : `rgba(${190 + rr() * 40 | 0},225,255,${.5 + rr() * .4})`) : 'rgba(30,36,48,1)'; g.fillRect(i * cw + 2, j * ch + 2, cw - 4, ch - 4); } g.fillStyle = 'rgba(10,12,16,.9)'; for (let i = 0; i <= cols; i++) g.fillRect(i * cw - 1, 0, 2, h); }); }
function modernJet(c, livery = 0x1565c0) { const { THREE, M, cyl, at } = c; const g = new THREE.Group(); const wm = M(0xf4f6f8, { r: .5 }), lm = M(livery, { r: .5 });
  const f = cyl(1.9, 1.9, 30, M(0xf4f6f8, { r: .45 }), 20); f.rotation.x = Math.PI / 2; f.position.y = 3.2; g.add(f);
  const n = new THREE.Mesh(new THREE.SphereGeometry(1.9, 18, 12), wm); n.scale.set(1, 1, 1.6); n.position.set(0, 3.2, 15); g.add(n);
  const tc = cyl(.4, 1.9, 6, wm, 16); tc.rotation.x = -Math.PI / 2; tc.position.set(0, 3.6, -18); g.add(tc);
  for (const k of [-1, 1]) { g.add(wingShape(c, { x0: k * 1.5, y0: 2.2, t0: .5, z0: 3, z1: -4 }, { x1: k * 17, y1: 3.2, t1: .2, z2: -5.5, z3: -8 }, wm)); const e = cyl(1.1, 1.1, 3.6, M(0xcfd8dc, { r: .4, m: .4 }), 14); e.rotation.x = Math.PI / 2; e.position.set(k * 6, 1.4, 1); g.add(e); }
  g.add(hexa(c, { nnp: [-.15, 4.5, -14], nnn: [-.15, 4.5, -20.5], npp: [-.12, 11, -18.5], npn: [-.12, 11, -21.5], pnp: [.15, 4.5, -14], pnn: [.15, 4.5, -20.5], ppp: [.12, 11, -18.5], ppn: [.12, 11, -21.5] }, lm));
  for (const k of [-1, 1]) g.add(wingShape(c, { x0: k * .8, y0: 4.2, t0: .3, z0: -16, z1: -20.5 }, { x1: k * 6.5, y1: 4.6, t1: .12, z2: -19, z3: -21 }, wm));
  const win = new THREE.Mesh(new THREE.PlaneGeometry(22, .32), new THREE.MeshBasicMaterial({ color: 0xffe2a8 })); for (const k of [-1, 1]) { const w = win.clone(); w.position.set(k * 1.91, 3.6, 1); w.rotation.y = k * Math.PI / 2; g.add(w); }
  return g; }
/* 옛 관제탑: 둥근 기둥 + 기울어진 유리 방 + 돌아가는 비행장 등대 */
function oldTower(c) { const { THREE, M, cyl, box, at } = c; const g = new THREE.Group(); const conc = M(0x9e9a92, { r: .9 });
  g.add(at(cyl(1.8, 2.3, 18, conc, 16), 0, 9, 0)); for (let i = 0; i < 6; i++) g.add(at(box(.5, .15, .5, M(0x2a2d33)), Math.sin(i) * 1.95, 3 + i * 2.4, Math.cos(i) * 1.95));
  g.add(at(cyl(3.3, 2.4, .9, conc, 8), 0, 18.4, 0)); const gl = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.2, 2.6, 8, 1, true), new THREE.MeshBasicMaterial({ color: 0x5a7a72, transparent: true, opacity: .85, side: THREE.DoubleSide })); gl.position.y = 20.15; g.add(gl);
  g.add(at(cyl(3.4, 3.4, .1, M(0x1c1f24), 8), 0, 20.2, 0)); g.add(at(cyl(3.9, 3.7, .5, conc, 8), 0, 21.7, 0)); g.add(at(cyl(.08, .08, 3, M(0x333333), 6), 0, 23.4, 0));
  const bc = new THREE.Group(); bc.position.y = 22.4; g.add(bc); bc.add(at(cyl(.35, .35, .5, M(0x222222), 10), 0, 0, 0));
  const gB = sprite(c, glowTex(c, '120,255,150'), 4, 0), wB = sprite(c, glowTex(c, '255,255,240'), 4, 0); gB.position.y = .1; wB.position.y = .1; bc.add(gB); bc.add(wB);
  return { g, gB, wB }; }
function towerUpdate(T, tt) { if (!T) return; const p = (tt * .5) % 1; T.gB.material.opacity = p < .12 ? .95 * (1 - p / .12) : 0; T.wB.material.opacity = p > .5 && p < .62 ? .95 * (1 - (p - .5) / .12) : 0; }
/* 바깥 장면 한 벌. o.hole: 대합실 자리 바닥 비우기, o.plane: 'full' | 'outer'(동체 빼고) | null, o.term: 옛 터미널 겉모습 */
function apron(c, o = {}) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const refs = {};
  const am = new THREE.MeshStandardMaterial({ map: apronTex(c), color: 0xc8ccd4, roughness: .34, metalness: .25 });
  const slab = (x0, x1, z0, z1) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), am); p.rotation.x = -Math.PI / 2; p.position.set((x0 + x1) / 2, -.01, (z0 + z1) / 2); g.add(p); };
  if (o.hole) { slab(-90, 90, -95, -9.3); slab(-90, -16.4, -9.3, 30); slab(16.4, 90, -9.3, 30); } else slab(-90, 90, -95, 30);
  const ym = new THREE.MeshBasicMaterial({ color: 0xd4a514, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); const wm2 = new THREE.MeshBasicMaterial({ color: 0xbfc4c9, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const line = (x, z, w, d, m = ym, ry = 0) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); p.rotation.set(-Math.PI / 2, 0, ry); p.position.set(x, .005, z); g.add(p); };
  line(CAB.x, -26, .22, 40); line(CAB.x, -12.6, 3.2, .3); line(-2, -40, 40, .22, ym); line(-28, -26, .22, 36); line(8, -26, .22, 36); for (let x = -30; x <= 10; x += 4) line(x, -58, 2, .22, wm2);
  /* 활주로 불빛·유도로 불빛 */
  const rw = [], tw = [], tg = []; for (let x = -88; x <= 88; x += 5) { rw.push([x, .2, -70]); rw.push([x, .2, -80]); } for (let x = -80; x <= 80; x += 7) { tw.push([x, .15, -61]); tg.push([x + 3.5, .12, -66]); }
  g.add(pointsAt(c, rw, 0xfff6e0, 3.2)); g.add(pointsAt(c, tw, 0x5c7cff, 2.6)); g.add(pointsAt(c, tg, 0x4dff88, 2.4));
  /* 조명탑(주황 나트륨등) */
  for (const [x, z] of [[-27, -20], [7, -33], [-34, -48], [18, -12]]) { g.add(at(cyl(.22, .32, 22, M(0x5f6368, { r: .7 }), 8), x, 11, z)); g.add(at(box(2.6, .5, 1.2, M(0x2a2d33)), x, 22.2, z)); const s = sprite(c, glowTex(c, '255,176,90'), 9, .75); s.position.set(x, 21.9, z); g.add(s); const L = new THREE.PointLight(0xffa860, 26, 34, 1.4); L.position.set(x, 19, z); g.add(L); }
  /* 관제탑 */
  const T = oldTower(c); T.g.position.set(TOWER.x, 0, TOWER.z); g.add(T.g); refs.tower = T;
  /* 새 터미널(따뜻한 불빛) */
  const nt = new THREE.Group(); nt.position.set(56, 0, -18); g.add(nt); const ntw = new THREE.MeshBasicMaterial({ map: litWindowsTex(c, 22, 4, 2781), color: 0xd8d8d8 });
  const fa = new THREE.Mesh(new THREE.BoxGeometry(36, 12, 26), [M(0x3a414c, { r: .6 }), ntw, M(0x2e333b), M(0x2e333b), ntw, ntw]); fa.position.y = 6; nt.add(fa);
  nt.add(at(box(37, .6, 27, M(0x9aa5b4, { r: .5, m: .4 })), 0, 12.3, 0)); const sg = label(c, 14, 1.6, '바다새 국제공항', '#1a2a44', '#ffe9a6', 30); sg.position.set(-18.05, 10.4, 0); sg.rotation.y = -Math.PI / 2; nt.add(sg);
  for (const [x, z, col] of [[-6, -30, 0x1565c0], [12, -36, 0x2e7d32]]) { const j = modernJet(c, col); j.position.set(x, 0, z); j.rotation.y = Math.PI; nt.add(j); }
  /* 멀리 산 그림자·도시 불빛 */
  const cityPts = []; SEED = 2799; for (let i = 0; i < 260; i++) { const a = -Math.PI * .1 + rr() * Math.PI * 1.25, R = 72 + rr() * 6; cityPts.push([Math.sin(a) * R, .4 + rr() * 2.2, -Math.cos(a) * R - 10]); } g.add(pointsAt(c, cityPts, 0xffc58a, 2.2));
  /* 옛 터미널 겉모습(객실 창으로 보일 때) */
  if (o.term) { const tm = new THREE.Group(); g.add(tm); const cm = M(0x8d8a84, { r: .9 }); tm.add(at(box(32.4, 7.4, 18.4, cm), 0, 3.7, 0));
    const fac = new THREE.Mesh(new THREE.PlaneGeometry(32, 6.4), new THREE.MeshBasicMaterial({ map: c.ctex(1024, 200, (q, w, h) => { q.fillStyle = '#0d1219'; q.fillRect(0, 0, w, h); q.fillStyle = 'rgba(80,110,90,.35)'; q.fillRect(0, h * .55, w, h * .45); for (let i = 0; i < 8; i++) { q.fillStyle = 'rgba(60,255,140,.8)'; q.fillRect(w * (.1 + i * .11), h * .22, 10, 5); } q.fillStyle = 'rgba(255,214,120,.55)'; q.fillRect(w * .36, h * .08, w * .3, h * .16); q.strokeStyle = 'rgba(20,24,30,1)'; q.lineWidth = 4; for (let i = 0; i <= 16; i++) { q.beginPath(); q.moveTo(i * w / 16, 0); q.lineTo(i * w / 16, h); q.stroke(); } }) }));
    fac.position.set(0, 3.9, -9.22); fac.rotation.y = Math.PI; tm.add(fac);
    for (let i = 0; i < 4; i++) { const v = new THREE.Mesh(new THREE.CylinderGeometry(5.8, 5.8, 18.4, 24, 1, true, -.76, 1.52), new THREE.MeshStandardMaterial({ color: 0x9b978f, roughness: .85, side: THREE.DoubleSide })); v.rotation.x = Math.PI / 2; v.position.set(-12 + i * 8, 7.4 - 5.8 * Math.cos(.76) + 0, 0); v.rotation.z = 0; tm.add(v); }
    const gs = label(c, 2.4, .5, '탑승구 0', '#0b2340', '#ffe082', 22); gs.position.set(GATE_X, 3.1, -9.3); gs.rotation.y = Math.PI; tm.add(gs); }
  /* 탑승교 */
  if (o.bridge !== false) g.add(jetBridge(c));
  /* 구름새호 */
  if (o.plane) { const P = planeModel(c, o.plane); P.g.position.set(CAB.x, CAB.y, CAB.z); g.add(P.g); refs.plane = P; }
  g.userData.refs = refs; return g; }
function jetBridge(c) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const sk = M(0xb7bcc2, { r: .55, m: .45 }), dk = M(0x4a4f56, { r: .7 });
  const L = Math.hypot(7.9, 2.0), th = Math.atan2(2.0, 7.9); const tube = new THREE.Group(); tube.position.set(GATE_X, 1.0 + 1.3, -13.25); tube.rotation.x = th; g.add(tube);
  tube.add(at(box(2.3, .12, L, dk), 0, -1.3, 0)); tube.add(at(box(2.3, .12, L, sk), 0, 1.25, 0)); for (const k of [-1, 1]) { tube.add(at(box(.1, .5, L, sk), k * 1.15, -1.05, 0)); tube.add(at(box(.1, .7, L, sk), k * 1.15, .9, 0)); const gw = new THREE.Mesh(new THREE.PlaneGeometry(L, 1.3), new THREE.MeshBasicMaterial({ color: 0x2b3a4a, transparent: true, opacity: .8 })); gw.position.set(k * 1.16, -.15, 0); gw.rotation.y = k * Math.PI / 2; tube.add(gw); }
  for (let i = 0; i < 4; i++) tube.add(at(box(2.36, 2.6, .12, dk), 0, 0, -L / 2 + .4 + i * (L - .8) / 3));
  const cab = new THREE.Group(); cab.position.set(GATE_X - .25, 2.0, -18.4); g.add(cab); cab.add(at(box(2.8, .14, 2.8, dk), 0, -.07, 0)); cab.add(at(box(2.8, .12, 2.8, sk), 0, 2.55, 0)); cab.add(at(box(2.8, 2.6, .1, sk), 0, 1.25, -1.4)); cab.add(at(box(.1, 2.6, 2.8, sk), 1.4, 1.25, 0));
  const bel = new THREE.Mesh(new THREE.BoxGeometry(.5, 2.4, 2.2), M(0x2b2e33, { r: .95 })); bel.position.set(-1.45, 1.2, -.15); cab.add(bel); bel.name = 'bellows';
  g.add(at(box(.5, 2.0, .5, dk), GATE_X, 1.0, -16));
  const wh = []; for (const k of [-1, 1]) { const w = cyl(.38, .38, .3, M(0x1b1b1b), 12); w.rotation.z = Math.PI / 2; w.position.set(GATE_X + k * .55, .38, -16); wh.push(w); g.add(w); }
  const sgn = label(c, .9, .4, '0', '#ffd54f', '#102030', 26); sgn.position.set(.2, 1.9, 1.41); cab.add(sgn);
  return g; }
/* ---------- 구름새호(프로펠러 넷 달린 옛 여객기). 기준 = 객실 바닥 가운데, +z = 코, +x = 비행기의 왼쪽, 땅은 y −2.0 ---------- */
const P_Z0 = -10.3, P_Z1 = 8.0, P_L = P_Z1 - P_Z0;          // 동체 원통 구간
const ROW_Z = i => 6.1 - i * .88;                              // 좌석 줄(0부터)의 비행기 기준 z (객실 방 z = −이 값)
const WIN_TH = Math.acos(-.3 / 1.85);                          // 창 가운데 각도(아래가 0)
function liveryTex(c) { return c.ctex(1024, 1024, (g, W, H) => {
  const uX = u => u * W, zY = z => (1 - (z - P_Z0) / P_L) * H;
  const gr = g.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, '#a9adb3'); gr.addColorStop(.19, '#b7bbc1'); gr.addColorStop(.23, '#eef0f2'); gr.addColorStop(.77, '#eef0f2'); gr.addColorStop(.81, '#b7bbc1'); gr.addColorStop(1, '#a9adb3'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (const [u0, u1] of [[.236, .302], [.698, .764]]) { g.fillStyle = '#1f5fa8'; g.fillRect(uX(u0), 0, uX(u1) - uX(u0), H); g.fillStyle = '#e0b84a'; g.fillRect(uX(u1 > .5 ? u0 - .009 : u1 + .003), 0, uX(.006), H); }
  for (let i = 0; i < 14; i++) { const z = ROW_Z(i); for (const s of [1, -1]) { const th = s > 0 ? WIN_TH : Math.PI * 2 - WIN_TH; const u = th / (Math.PI * 2); const x = uX(u), y = zY(z); g.fillStyle = '#1a2533'; g.beginPath(); g.roundRect ? g.roundRect(x - 15, y - 9, 30, 18, 5) : g.rect(x - 15, y - 9, 30, 18); g.fill(); g.fillStyle = 'rgba(150,180,210,.35)'; g.fillRect(x - 11, y - 6, 8, 4); if (i === 9 || i === 10) { g.strokeStyle = '#5b6470'; g.lineWidth = 2; g.strokeRect(x - 24, y - 26, 48, 52); } } }
  /* 앞 왼쪽 문(탑승교), 뒤 오른쪽 문 */
  g.strokeStyle = '#6b737d'; g.lineWidth = 3; g.strokeRect(uX(.17), zY(7.7), uX(.16), zY(6.9) - zY(7.7)); g.strokeRect(uX(.67), zY(-8.6), uX(.16), zY(-9.4) - zY(-8.6));
  /* 이름 */
  g.save(); g.translate(uX(.322), zY(6.7)); g.rotate(Math.PI / 2); g.font = 'bold 44px Jua, sans-serif'; g.fillStyle = '#163f7a'; g.textBaseline = 'middle'; g.fillText('구름새 항공  ☁', 0, 0); g.restore();
  g.save(); g.translate(uX(.678), zY(.5)); g.rotate(-Math.PI / 2); g.font = 'bold 44px Jua, sans-serif'; g.fillStyle = '#163f7a'; g.textBaseline = 'middle'; g.fillText('구름새 항공  ☁', 0, 0); g.restore();
  g.save(); g.translate(uX(.322), zY(-6.0)); g.rotate(Math.PI / 2); g.font = '30px Jua, sans-serif'; g.fillStyle = '#444'; g.fillText('HL-1975', 0, 0); g.restore();
  for (let k = 0; k < 9; k++) { g.fillStyle = 'rgba(90,95,100,.25)'; g.fillRect(0, zY(P_Z0 + k * 2.1), W, 2); } }); }
function noseTex(c) { return c.ctex(512, 512, (g, W, H) => { const gr = g.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, '#a9adb3'); gr.addColorStop(.2, '#b7bbc1'); gr.addColorStop(.24, '#eef0f2'); gr.addColorStop(.76, '#eef0f2'); gr.addColorStop(.8, '#b7bbc1'); gr.addColorStop(1, '#a9adb3'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (const [u0, u1] of [[.236, .302], [.698, .764]]) { g.fillStyle = '#1f5fa8'; g.fillRect(u0 * W, H * .45, (u1 - u0) * W, H * .55); }
  const v2y = v => (1 - v) * H; g.fillStyle = '#121a24'; for (const [u0, u1] of [[.395, .445], [.452, .496], [.504, .548], [.555, .605]]) { g.beginPath(); g.moveTo(u0 * W + 4, v2y(.56)); g.lineTo(u1 * W - 4, v2y(.56)); g.lineTo(u1 * W, v2y(.4)); g.lineTo(u0 * W, v2y(.4)); g.closePath(); g.fill(); }
  g.fillStyle = 'rgba(140,170,200,.3)'; g.fillRect(.46 * W, v2y(.55), .03 * W, 6); }); }
function planeModel(c, mode = 'full') { const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const refs = { g };
  const alu = M(0xc9ced4, { r: .38, m: .55 }), white = M(0xeef0f2, { r: .45 }), dark = M(0x23272d, { r: .6 }), blue = M(0x1f5fa8, { r: .5 });
  if (mode === 'full') {
    const fz = new THREE.CylinderGeometry(PR_F, PR_F, P_L, 48, 1, true); fz.rotateX(Math.PI / 2); const fu = new THREE.Mesh(fz, M(0xffffff, { r: .42, m: .15, map: liveryTex(c) })); fu.position.set(0, PAX, (P_Z0 + P_Z1) / 2); g.add(fu);
    const prof = []; for (let i = 0; i <= 16; i++) { const h = 3.1 * i / 16; prof.push(new THREE.Vector2(Math.max(.001, PR_F * Math.sqrt(Math.max(0, 1 - Math.pow(h / 3.1, 2.3)))), h)); } const ng = new THREE.LatheGeometry(prof, 48); ng.rotateX(Math.PI / 2); const no = new THREE.Mesh(ng, M(0xffffff, { r: .4, m: .15, map: noseTex(c) })); no.position.set(0, PAX, P_Z1); g.add(no);
    const tg = new THREE.CylinderGeometry(.32, PR_F, 6.1, 40, 6, true); tg.rotateX(-Math.PI / 2); const tp = tg.attributes.position; for (let i = 0; i < tp.count; i++) { const t = (-(tp.getZ(i)) + 3.05) / 6.1; tp.setY(i, tp.getY(i) + Math.pow(t, 1.4) * 1.05); } tg.computeVertexNormals(); const tc = new THREE.Mesh(tg, white); tc.position.set(0, PAX, P_Z0 - 3.05); g.add(tc);
    const bel = new THREE.Mesh(new THREE.SphereGeometry(.32, 12, 8), white); bel.position.set(0, PAX + 1.05, P_Z0 - 6.1); g.add(bel);
  }
  /* 날개 */
  const wy = x => .15 + (Math.abs(x) - 1.5) / 14 * .9, wle = x => -.9 - (Math.abs(x) - 1.5) / 14 * 2.0;
  for (const k of [-1, 1]) { g.add(wingShape(c, { x0: k * 1.5, y0: .15, t0: .46, z0: -.9, z1: -5.1 }, { x1: k * 15.5, y1: 1.05, t1: .14, z2: -2.9, z3: -4.6 }, alu));
    g.add(wingShape(c, { x0: k * 6.5, y0: wy(6.5) - .01, t0: .3, z0: wle(6.5) - 2.9, z1: wle(6.5) - 3.6 }, { x1: k * 12.5, y1: wy(12.5) - .01, t1: .2, z2: wle(12.5) - 1.9, z3: wle(12.5) - 2.3 }, M(0x9aa0a8, { r: .5, m: .5 }))); }
  /* 엔진 넷과 프로펠러 */
  refs.props = []; for (const x of [-8.9, -4.6, 4.6, 8.9]) { const y = wy(x) + .08, zf = wle(x) + 1.9; const n = cyl(.5, .58, 3.8, alu, 20); n.rotation.x = Math.PI / 2; n.position.set(x, y, zf - 1.9); g.add(n);
    const rg = cyl(.56, .56, .18, dark, 20); rg.rotation.x = Math.PI / 2; rg.position.set(x, y, zf - .05); g.add(rg); const ex = cyl(.09, .09, .6, M(0x3a2f2a, { r: .8 }), 8); ex.rotation.x = Math.PI / 2; ex.position.set(x + (x > 0 ? .42 : -.42), y - .2, zf - 2.6); g.add(ex);
    const sp = new THREE.Mesh(new THREE.ConeGeometry(.3, .7, 16), M(0xd32f2f, { r: .4, m: .3 })); sp.rotation.x = Math.PI / 2; sp.position.set(x, y, zf + .35); g.add(sp);
    const pr = new THREE.Group(); pr.position.set(x, y, zf + .12); g.add(pr); for (let b = 0; b < 4; b++) { const bl = new THREE.Group(); bl.rotation.z = b * Math.PI / 2 + .4; pr.add(bl); bl.add(at(box(.17, 1.6, .04, M(0x1b1b1b, { r: .5 })), 0, .95, 0)); bl.add(at(box(.17, .16, .045, M(0xffc107, { r: .5 })), 0, 1.68, 0)); } refs.props.push(pr); }
  /* 꼬리 날개 */
  const fin = hexa(c, { nnp: [-.17, 2.2, -10.4], nnn: [-.17, 2.2, -15.9], npp: [-.08, 7.3, -13.9], npn: [-.08, 7.3, -16.4], pnp: [.17, 2.2, -10.4], pnn: [.17, 2.2, -15.9], ppp: [.08, 7.3, -13.9], ppn: [.08, 7.3, -16.4] }, blue); g.add(fin);
  const logo = c.ctex(256, 256, (q, w, h) => { q.clearRect(0, 0, w, h); q.fillStyle = '#ffffff'; for (const [x, y, r] of [[96, 150, 40], [140, 132, 50], [186, 152, 38], [140, 170, 40]]) { q.beginPath(); q.arc(x, y, r, 0, 7); q.fill(); } q.fillStyle = '#1f5fa8'; q.beginPath(); q.moveTo(70, 118); q.quadraticCurveTo(118, 70, 196, 96); q.quadraticCurveTo(150, 100, 132, 128); q.quadraticCurveTo(110, 110, 70, 118); q.fill(); q.fillStyle = '#ffffff'; q.font = '34px Jua, sans-serif'; q.textAlign = 'center'; q.fillText('구름새', 128, 236); });
  for (const k of [-1, 1]) { const lg = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 2.8), new THREE.MeshBasicMaterial({ map: logo, transparent: true, color: 0xdddddd })); lg.position.set(k * .19, 4.9, -14.4); lg.rotation.y = k * Math.PI / 2; g.add(lg); }
  for (const k of [-1, 1]) g.add(wingShape(c, { x0: k * .7, y0: 1.95, t0: .26, z0: -12.6, z1: -15.7 }, { x1: k * 5.9, y1: 2.15, t1: .1, z2: -14.6, z3: -16.1 }, alu));
  /* 바퀴 */
  const tire = M(0x151515, { r: .9 }), strut = M(0x8a9099, { r: .4, m: .6 });
  const wheel = (x, y, z, r) => { const w = cyl(r, r, .32, tire, 16); w.rotation.z = Math.PI / 2; w.position.set(x, y, z); g.add(w); };
  g.add(at(cyl(.07, .07, 1.5, strut, 8), 0, -1.0, 7.0)); wheel(-.2, -1.62, 7.0, .36); wheel(.2, -1.62, 7.0, .36);
  for (const x of [-4.6, 4.6]) { g.add(at(cyl(.12, .12, 1.7, strut, 8), x, -.6, -2.6)); wheel(x - .3, -1.45, -2.6, .55); wheel(x + .3, -1.45, -2.6, .55); }
  /* 불빛: 위 빨간 경고등(깜빡), 왼쪽 날개 끝 빨강·오른쪽 초록 */
  refs.beacon = sprite(c, glowTex(c, '255,40,30'), 2.4, 0); refs.beacon.position.set(0, PAX + PR_F + .25, -3); g.add(refs.beacon);
  const nl = sprite(c, glowTex(c, '255,50,40'), 1.4, .85); nl.position.set(15.5, 1.1, -3.4); g.add(nl); const nr = sprite(c, glowTex(c, '60,255,110'), 1.4, .85); nr.position.set(-15.5, 1.1, -3.4); g.add(nr);
  const tl = sprite(c, glowTex(c, '255,255,240'), 1.0, .7); tl.position.set(0, 7.3, -16.5); g.add(tl);
  return refs; }
function planeUpdate(P, tt) { if (!P) return; if (P.beacon) P.beacon.material.opacity = ((tt * 1.1) % 1) < .12 ? .95 : 0; }
/* ===================== A27 단서 그림(SVG)·글 ===================== */
const PAPER = (html, bg = '#fffdf5', bd = '#d7ccc8') => `<div style="background:${bg};border:2px solid ${bd};border-radius:12px;padding:10px 12px;line-height:1.75;text-align:left">${html}</div>`;
const TBL = (rows, head, hl = -1) => `<table style="border-collapse:collapse;margin:6px auto;font-size:15px;text-align:center">${head ? `<tr>${head.map(h => `<th style="background:#263238;color:#fff;padding:4px 8px;border:1px solid #90a4ae">${h}</th>`).join('')}</tr>` : ''}${rows.map((r, j) => `<tr>${r.map((d, i) => `<td style="padding:4px 8px;border:1px solid #b0bec5;${j === hl ? 'background:#fff8e1;font-weight:bold' : i === 0 ? 'background:#eceff1;font-weight:bold' : 'background:#fff'}">${d}</td>`).join('')}</tr>`).join('')}</table>`;
const JUA = 'font-family="Jua, sans-serif"';
/* ---------- 세계 지도(경도, 위도) — 어림한 바깥선 ---------- */
const LAND = [
  [[-168, 66], [-162, 70], [-140, 70], [-125, 72], [-95, 74], [-80, 73], [-62, 66], [-56, 52], [-66, 45], [-70, 41], [-76, 35], [-81, 31], [-80, 25], [-82, 28], [-84, 30], [-90, 29], [-97, 27], [-97, 22], [-92, 18], [-87, 21], [-83, 15], [-78, 8], [-81, 8], [-86, 12], [-92, 14], [-96, 16], [-105, 20], [-110, 24], [-112, 30], [-117, 32], [-122, 37], [-124, 42], [-124, 48], [-130, 54], [-137, 58], [-147, 60], [-153, 57], [-158, 56], [-165, 60]],
  [[-73, 78], [-60, 82], [-30, 83], [-20, 80], [-20, 72], [-30, 68], [-42, 60], [-50, 62], [-55, 68], [-60, 75]],
  [[-80, 9], [-75, 11], [-63, 10], [-52, 5], [-50, 0], [-44, -2], [-35, -6], [-35, -10], [-39, -15], [-41, -22], [-48, -26], [-53, -34], [-58, -38], [-62, -41], [-65, -45], [-68, -52], [-72, -54], [-75, -50], [-73, -42], [-72, -30], [-70, -18], [-76, -14], [-81, -6], [-80, -1], [-78, 2]],
  [[-10, 36], [-9, 43], [-2, 44], [-5, 48], [2, 51], [5, 53], [8, 57], [12, 56], [10, 59], [5, 62], [14, 67], [20, 70], [30, 71], [42, 67], [45, 68], [60, 69], [70, 73], [80, 73], [100, 77], [115, 74], [130, 71], [140, 72], [160, 70], [170, 70], [180, 68], [180, 65], [175, 62], [163, 60], [162, 55], [156, 51], [156, 58], [150, 59], [140, 54], [141, 48], [135, 43], [130, 42], [129.5, 37], [129, 35], [126.5, 34.5], [126, 37], [125, 39.5], [122, 40], [121, 37], [119, 35], [122, 31], [121, 28], [118, 24], [113, 22], [108, 21], [106, 18], [109, 12], [106, 9], [105, 10], [103, 13], [100, 13], [100, 7], [103, 2], [104, 1], [101, 3], [98, 8], [98, 16], [94, 17], [92, 22], [88, 22], [86, 20], [80, 15], [80, 10], [77, 8], [73, 16], [72, 21], [67, 24], [62, 25], [57, 26], [56, 24], [52, 24], [48, 30], [44, 29], [39, 21], [43, 13], [45, 13], [51, 12], [59, 22], [56, 27], [50, 26], [48, 28], [47, 30], [35, 32], [35, 36], [30, 36], [27, 37], [26, 40], [29, 41], [23, 40], [22, 37], [20, 40], [19, 42], [13, 45], [14, 42], [18, 40], [16, 38], [12, 44], [9, 44], [3, 43], [3, 42], [0, 39], [-1, 37], [-6, 36]],
  [[-17, 21], [-16, 28], [-9, 33], [-5, 36], [10, 37], [11, 33], [20, 31], [25, 32], [32, 31], [34, 28], [39, 21], [43, 12], [51, 12], [48, 5], [41, -2], [40, -10], [40, -15], [35, -24], [32, -29], [27, -33], [20, -35], [18, -32], [14, -23], [12, -17], [13, -12], [12, -5], [9, -1], [9, 4], [5, 6], [-4, 5], [-8, 4], [-13, 8], [-17, 13]],
  [[44, -25], [47, -25], [50, -15], [49, -12], [44, -17]],
  [[114, -22], [114, -35], [118, -35], [124, -33], [131, -31], [136, -35], [138, -35], [140, -38], [146, -39], [150, -37], [153, -32], [153, -25], [146, -19], [145, -15], [142, -11], [141, -17], [136, -12], [132, -11], [129, -15], [126, -14], [122, -17]],
  [[145, -41], [148, -41], [147, -44]], [[172, -34], [175, -37], [178, -38], [176, -41], [174, -41.5], [171, -44], [167, -46], [169, -47], [172, -42], [174, -40]],
  [[130, 31], [131, 34], [135, 34], [140, 35], [141, 38], [140, 40], [142, 43], [145, 44], [141, 45], [140, 42], [139, 40], [136, 36], [132, 35], [130, 33]],
  [[-5, 50], [1, 51], [2, 53], [-1, 55], [-2, 57], [-5, 58], [-6, 56], [-5, 54], [-3, 54], [-5, 52]], [[-10, 52], [-6, 52], [-6, 55], [-8, 55], [-10, 54]], [[-24, 64], [-14, 64], [-14, 66], [-22, 66]],
  [[95, 5], [98, 4], [104, -2], [106, -6], [104, -6], [101, -3], [98, 0]], [[105, -6], [108, -6], [114, -7], [114, -8], [106, -7]], [[109, 2], [113, 4], [117, 7], [119, 5], [118, 1], [116, -4], [111, -3], [109, -1]],
  [[119, 1], [121, 1], [125, 1], [121, -1], [121, -5], [119, -5]], [[131, -1], [135, -3], [141, -3], [147, -6], [150, -10], [146, -8], [143, -9], [139, -8], [138, -6], [133, -4]],
  [[120, 18.5], [122, 18.5], [122, 14], [124, 13], [121, 13], [120, 15]], [[122, 8], [126, 9], [126, 6], [124, 6], [122, 7]], [[120, 22], [122, 25], [121, 25], [120, 23]], [[80, 6], [82, 8], [80, 10]], [[-85, 22], [-74, 20], [-77, 22], [-82, 23]],
];
const CITIES = [['서울', 127, 37.5], ['도쿄', 139.7, 35.7], ['홍콩', 114.2, 22.3], ['마닐라', 121, 14.6], ['방콕', 100.5, 13.7], ['괌', 144.8, 13.4], ['싱가포르', 103.8, 1.3], ['자카르타', 106.8, -6.2], ['포트모르즈비', 147.2, -9.4], ['다윈', 130.8, -12.5], ['퍼스', 115.9, -32], ['시드니', 151.2, -33.9], ['오클랜드', 174.8, -36.8]];
/* 아시아·오세아니아 확대 지도(동경 90°~180°, 북위 45°~남위 50°) */
function mapSVG() { const X = lo => 30 + (lo - 90) * 3.3, Y = la => 20 + (45 - la) * 3.3; let s = `<rect x="0" y="0" width="340" height="350" fill="#bfe3f0"/>`;
  for (const poly of LAND) { if (!poly.some(([lo, la]) => lo > 80 && la < 50 && la > -52)) continue; s += `<polygon points="${poly.map(([lo, la]) => `${X(lo).toFixed(1)},${Y(la).toFixed(1)}`).join(' ')}" fill="#e8d9a8" stroke="#a1887f" stroke-width=".8"/>`; }
  for (let lo = 90; lo <= 180; lo += 10) s += `<line x1="${X(lo)}" y1="${Y(45)}" x2="${X(lo)}" y2="${Y(-50)}" stroke="${lo % 30 ? '#5d8aa8' : '#2f5d7c'}" stroke-width="${lo % 30 ? .5 : 1}" opacity=".7"/><text x="${X(lo)}" y="${Y(45) - 4}" text-anchor="middle" ${JUA} font-size="8" fill="#1d3b52">${lo === 180 ? '180°' : '동' + lo}</text>`;
  for (let la = 40; la >= -50; la -= 10) s += `<line x1="${X(90)}" y1="${Y(la)}" x2="${X(180)}" y2="${Y(la)}" stroke="${la === 0 ? '#c62828' : la % 30 ? '#5d8aa8' : '#2f5d7c'}" stroke-width="${la === 0 ? 1.4 : la % 30 ? .5 : 1}" opacity=".75"/><text x="${X(90) - 3}" y="${Y(la) + 3}" text-anchor="end" ${JUA} font-size="8" fill="${la === 0 ? '#c62828' : '#1d3b52'}">${la === 0 ? '적도 0°' : (la > 0 ? '북' : '남') + Math.abs(la)}</text>`;
  for (const [n, lo, la] of CITIES) s += `<circle cx="${X(lo)}" cy="${Y(la)}" r="2.6" fill="#d32f2f" stroke="#fff" stroke-width=".8"/><text x="${X(lo) + 4}" y="${Y(la) + (n === '마닐라' ? -2 : 3)}" ${JUA} font-size="9" fill="#3e2723">${n}</text>`;
  return SV('0 0 340 350', 340, s + `<text x="30" y="345" ${JUA} font-size="9" fill="#1d3b52">가는 선: 10°마다 · 빨간 선: 적도(위도 0°)</text>`, '#bfe3f0'); }
/* ---------- 대합실 ---------- */
function passSVG() { return SV('0 0 340 170', 340, `<rect x="4" y="4" width="332" height="162" rx="12" fill="#fffdf2" stroke="#90caf9" stroke-width="3" stroke-dasharray="7 5"/>
  <path d="M30 34 q 12 -16 28 -6 q 12 -14 26 0 q 14 2 8 14 h -58 q -10 -2 -4 -8z" fill="#bbdefb"/><path d="M44 30 l 26 -6 l -6 6 l 14 2 l -14 4 l 6 6z" fill="#1e88e5"/>
  <text x="110" y="34" ${JUA} font-size="19" fill="#1565c0">구름새 항공 ✈ 탑승권</text><line x1="20" y1="52" x2="320" y2="52" stroke="#ffb74d" stroke-width="2"/>
  <text x="24" y="78" ${JUA} font-size="15" fill="#333">편명: <tspan fill="#d32f2f" font-size="18">0편</tspan>   서울 → <tspan fill="#d32f2f">시드니</tspan></text>
  <text x="24" y="104" ${JUA} font-size="15" fill="#333">승객: <tspan font-size="18" fill="#6a1b9a">구름이</tspan>      좌석: <tspan font-size="18" fill="#2e7d32">12C</tspan></text>
  <text x="24" y="130" ${JUA} font-size="15" fill="#333">탑승구: <tspan font-size="18">0</tspan>      출발: <tspan font-size="18">00:00</tspan></text>
  <text x="24" y="155" ${JUA} font-size="11" fill="#8d6e63">(크레파스로 꾹꾹 눌러 쓴 글씨… 한쪽 귀퉁이에 콕콕 찍힌 작은 자국이 있어요)</text>`); }
function boardHTML() { return `<p>천장 아래 커다란 <b>출발 안내판</b>이에요. 글자판이 저절로 <b>타다닥</b> 넘어가요…</p>` + TBL([['21:30', '바다 12', '도쿄', '3', '결항'], ['22:10', '하늘 7', '홍콩', '2', '결항'], ['22:45', '바다 31', '마닐라', '4', '결항'], ['23:20', '파랑 5', '괌', '1', '결항'], ['00:00', '구름새 0', '시드니', '0', '탑승 중']], ['시각', '편명', '목적지', '탑승구', '비고'], 4) + `<p class="small">안내판 위 날짜: <b>1975년 8월 29일</b>. 아래쪽 작은 글씨: “시드니 날씨 — 겨울, 12 °C” (남반구는 우리와 계절이 반대예요.)</p>`; }
function gatePanelHTML() { return PAPER(`🧭 <b>어린이 탐험 · 0편 탑승 수속</b><br>구름새호 0편은 서울을 떠나 <b>세 공항</b>에 차례로 내려요.<br>① <b>북위 15°, 동경 121°</b><br>② <b>남위 12°, 동경 131°</b><br>③ <b>남위 34°, 동경 151°</b><br>탑승권을 대고, 내리는 공항을 차례대로 고르면 탑승구가 열려요.<br><span class="small">※ 위도는 적도에서 북쪽·남쪽으로, 경도는 본초 자오선에서 동쪽·서쪽으로 잰 각도예요. 서쪽 벽 세계 지도를 보세요.</span><br><span class="small" style="color:#888">— 하늘길 항공 박물관 · 개관 기념 행사 (내일 오전 10시)</span>`, '#e3f2fd', '#64b5f6'); }
const STRIP = [['도쿄', 7, '#ef5350', '35 %'], ['홍콩', 5, '#ffb300', '25 %'], ['마닐라', 4, '#66bb6a', '20 %'], ['시드니', 3, '#42a5f5', '?'], ['기타', 1, '#bdbdbd', '5 %']];
function stripSVG() { let x = 20, s = ''; const u = 15; for (const [n, k, col, t] of STRIP) { s += `<rect x="${x}" y="70" width="${k * u}" height="46" fill="${col}" stroke="#37474f" stroke-width="1.2"/><text x="${x + k * u / 2}" y="90" text-anchor="middle" ${JUA} font-size="${k > 1 ? 12 : 9}" fill="#fff">${n}</text><text x="${x + k * u / 2}" y="108" text-anchor="middle" ${JUA} font-size="${k > 1 ? 12 : 8}" fill="#fff">${t}</text>`; x += k * u; }
  let tk = ''; for (let i = 0; i <= 20; i++) tk += `<line x1="${20 + i * u}" y1="${i % 2 ? 122 : 120}" x2="${20 + i * u}" y2="130" stroke="#37474f" stroke-width="1"/>`;
  return SV('0 0 340 190', 340, `<rect width="340" height="190" rx="10" fill="#fafafa"/><text x="170" y="28" text-anchor="middle" ${JUA} font-size="15" fill="#263238">1975년 8월 바다새 공항 국제선 승객의 목적지</text><text x="170" y="50" text-anchor="middle" ${JUA} font-size="13" fill="#d84315">국제선 승객 모두 1,600명</text>${s}${tk}<text x="20" y="146" ${JUA} font-size="10" fill="#555">0</text><text x="314" y="146" ${JUA} font-size="10" fill="#555">100 (%)</text>
  <ellipse cx="${20 + 16 * u + 22}" cy="98" rx="24" ry="16" fill="#8d6e63" opacity=".55"/><text x="170" y="172" text-anchor="middle" ${JUA} font-size="11" fill="#6d4c41">(시드니 칸 숫자는 커피 얼룩에 번져서 안 보여요)</text>`); }
function exhibitHTML() { return PAPER(`📜 <b>구름새호 이야기</b><br>1975년 8월 29일 밤, 시드니로 떠나려던 <b>구름새호 0편</b>은 큰 태풍 때문에 결항되었어요. 그 뒤 구름새호는 다시 하늘을 날지 못하고 이곳 0번 탑승구에 머물러 있지요.<br>그래서 사람들은 “태풍 치는 밤이면 <b>떠나지 못한 유령 기장</b>이 0번 탑승구에서 마지막 승객을 부른다”고 수군거려요.<br><span class="small">사진: 구름새호 앞에서 웃는 젊은 기장 <b>윤바람</b>(당시 32살)과 승무원들</span>`, '#efebe9', '#a1887f'); }
/* ---------- 구름새호 객실 ---------- */
function seatCardHTML() { return PAPER(`🎫 <b>12C 좌석 주머니</b> 속 안내 카드<br>“어린이 탐험가 여러분, 구름새호에 오신 걸 환영해요!<br>① 뒤쪽 <b>갤리</b>의 기내식 준비표를 풀면 카트가 열려요.<br>② 카트 속 달력을 보고 <b>조종실 문</b> 수수께끼를 풀어요.<br>③ 기장 가방은 <b>기체</b>를 잘 아는 탐험가만 열 수 있어요.”`, '#fff8e1', '#ffcc80') + `<p class="small">주머니 바닥에 <b>회색 깃털</b> 하나와 <b>땅콩 껍데기</b>가 굴러다녀요…</p>`; }
function galleyChartHTML() { return `<p><b>🍽️ 기내식 준비표</b> (0편, 승객 52명)</p>` + TBL([['오렌지 주스', '5<sup>1</sup>⁄<sub>4</sub> L', '한 잔에 <sup>3</sup>⁄<sub>8</sub> L씩'], ['커피', '2<sup>1</sup>⁄<sub>2</sub> L', '한 잔에 <sup>1</sup>⁄<sub>4</sub> L씩'], ['우유', '1<sup>1</sup>⁄<sub>2</sub> L', '한 잔에 <sup>3</sup>⁄<sub>10</sub> L씩']], ['음료', '준비한 양', '따르는 양']) + `<p class="small">카트 손잡이 스티커: “카트 번호 = 오렌지 주스를 모두 몇 잔 따를 수 있는지”</p>`; }
function calendarSVG() { const cell = (d, x, y) => `<rect x="${x}" y="${y}" width="44" height="34" fill="#fff" stroke="#cfd8dc"/><text x="${x + 4}" y="${y + 12}" ${JUA} font-size="10" fill="${(d + 4) % 7 === 0 ? '#d32f2f' : '#37474f'}">${d}</text>`;
  const moon = (x, y, k) => k === 'new' ? `<circle cx="${x}" cy="${y}" r="9" fill="#37474f" stroke="#90a4ae"/>` : k === 'full' ? `<circle cx="${x}" cy="${y}" r="9" fill="#ffd54f" stroke="#f9a825"/>` : `<circle cx="${x}" cy="${y}" r="9" fill="#37474f" stroke="#90a4ae"/><path d="M${x} ${y - 9} A 9 9 0 0 1 ${x} ${y + 9} z" fill="#ffd54f"/>`;
  let s = `<rect width="340" height="250" rx="10" fill="#fff8e1"/><text x="170" y="22" text-anchor="middle" ${JUA} font-size="15" fill="#5d4037">승무원 수첩 · 1975년 8월</text>`; const days = ['일', '월', '화', '수', '목', '금', '토']; days.forEach((d, i) => s += `<text x="${20 + i * 44 + 22}" y="40" text-anchor="middle" ${JUA} font-size="11" fill="${i ? '#455a64' : '#d32f2f'}">${d}</text>`);
  for (let d = 1; d <= 31; d++) { const k = d + 4, x = 20 + (k % 7) * 44, y = 46 + Math.floor(k / 7) * 36; s += cell(d, x, y); if (d === 7) s += moon(x + 28, y + 20, 'new'); if (d === 14) s += moon(x + 28, y + 20, 'half'); if (d === 22) s += moon(x + 28, y + 20, 'full'); if (d === 29) s += `<text x="${x + 22}" y="${y + 27}" text-anchor="middle" ${JUA} font-size="13" fill="#1565c0">0편✈</text>`; }
  return SV('0 0 340 250', 340, s) + `<p class="small">7일 “달이 안 보임”, 14일 “오른쪽 반쪽만 빛나는 반달”, 22일 “둥근 보름달” — 29일 칸엔 “0편 출발 예정(자정)”만 적혀 있고 달 그림이 없어요.</p>`; }
function cockpitDoorHTML() { return PAPER(`🚪 <b>조종실 문 수수께끼</b><br>“0편이 떠나려던 밤(1975년 8월 29일), 자정 무렵 동쪽 하늘에서 떠오르던 달의 이름은?”<br><span class="small">달 이름을 글자로 써요. (예: ○○달)</span>`, '#e8eaf6', '#7986cb'); }
const GAS_USE = ['😷 비행기 <b>산소마스크</b>, 응급 환자의 호흡 장치', '🥔 과자 봉지 속을 채워 과자가 부서지지 않게 · 비행기 <b>타이어</b>', '🧯 불을 끄는 <b>소화기</b>, 톡 쏘는 탄산음료', '🎈 하늘에 띄우는 <b>비행선</b>과 풍선', '🔴 공항 <b>광고판</b>의 빨간 불빛'];
const GAS_NAME = ['산소', '질소', '이산화 탄소', '헬륨', '네온'];
function gasIntroHTML() { return `<p>낡은 가죽 <b>기장 가방</b>에 다이얼 대신 기체 이름표 자물쇠가 달려 있어요. “공기를 이루는 여러 가지 기체가 어디에 쓰이는지 짝을 지어요.”</p>`; }
function memoHTML() { return PAPER(`📝 <b>행사 준비 메모</b> — 윤 관장<br>① 직원 보관함 번호 = 1975년 8월 <b>시드니</b>로 떠난 국제선 승객 수 (대합실 <b>띠그래프</b>를 보면 돼요)<br>② 보관함 속 직원 카드로 <b>수하물 처리장</b>에 들어가요.<br>③ 마지막 단계: 체험 통을 <b>3번 벨트</b>(새 터미널 도착장)로 보내기!<br>④ 땅콩 꼭 챙기기 — 구름이 간식`, '#f1f8e9', '#9ccc65'); }
function logbookHTML() { return PAPER(`📓 <b>구름새호 비행 일지</b> · 기장 윤바람<br><b>1975년 8월 29일</b><br>23:40 — 태풍이 가까워져 바람이 거세다. 관제탑은 “떠날 수 있다”고 했지만 남쪽 바다의 폭풍 구름이 심상치 않다.<br>23:55 — 승객 52명을 생각하면 떠날 수 없다. 기장으로서 <b>0편을 띄우지 않기로</b> 결정함.<br>00:00 — 안내 방송: “구름새호 0편은 오늘 밤 떠나지 않습니다. 모두 안전하게 돌아가십시오.”<br><span style="color:#5d4037">(연필 글씨) 다음 날 아침, 그 바다는 사나운 폭풍이었다는 소식. 떠나지 않길 참 잘했다.</span><br><span style="color:#1565c0">(새 볼펜 글씨) 50년 만에 다시 조종석에 앉아 본다. 내일은 아이들이 ‘0편 탈출 대작전’을 풀고 수하물 벨트를 타고 새 터미널에 ‘도착’하는 날. 손녀 하랑이도 무척 기대하고 있다.</span>`, '#fffde7', '#fbc02d'); }
function newsHTML() { return PAPER(`📰 <b>바다새 일보 · 1975년 8월 29일</b><br>“태풍 북상! 오늘 밤 국제선 모두 결항될 듯”<br><span class="small">— 남쪽 바다는 초속 40 m 강풍. 시드니행 구름새호 0편만 ‘미정’…</span>`, '#f5f5f5', '#9e9e9e'); }
/* ---------- 수하물 처리장 ---------- */
function careHTML() { return PAPER(`🦜 <b>구름이 돌봄 쪽지</b> — 하랑<br>· 구름이는 <b>회색앵무</b>, 3살이에요. 꼬리만 빨개요.<br>· 들은 말을 똑같이 따라 해요. 요즘은 할아버지가 연습하는 행사 방송 “구름새호 0편, 탑승을 시작합니다!”를 제일 잘해요.<br>· <b>땅콩</b>을 보여 주며 “구름아, 착하지!” 하면 어깨로 날아와요.<br>· 반짝이는 물건과 <b>종이</b>를 물어다 숨겨요. (내가 만든 구름이 탑승권도 가져갔어요 ㅠ)<br>· <b>이동장 문고리가 헐거워요</b>. 꼭 묶어 주세요!`, '#fff3e0', '#ffb74d'); }
/* 회로 카드: 전지 하나와 모터 둘(카드 한 장씩) */
function circuitCard(i) { const x = 0, y = 4; let s = '';
  const bat = (x, y) => `<rect x="${x - 12}" y="${y - 6}" width="24" height="16" fill="#eceff1"/><line x1="${x - 10}" y1="${y}" x2="${x + 10}" y2="${y}" stroke="#212121" stroke-width="3"/><line x1="${x - 5}" y1="${y + 6}" x2="${x + 5}" y2="${y + 6}" stroke="#212121" stroke-width="5"/><text x="${x + 13}" y="${y + 3}" ${JUA} font-size="10" fill="#c62828">+</text>`;
  const mot = (x, y) => `<circle cx="${x}" cy="${y}" r="10" fill="#fff8e1" stroke="#ef6c00" stroke-width="2"/><text x="${x}" y="${y + 4}" text-anchor="middle" ${JUA} font-size="10" fill="#ef6c00">M</text>`;
  const W = (pts) => `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="#37474f" stroke-width="2.4" stroke-linejoin="round"/>`;
  const C = [
    () => W([[15, 58], [15, 22], [95, 22], [95, 100], [15, 100], [15, 64]]) + mot(42, 22) + mot(72, 22) + bat(15, 58),
    () => W([[15, 58], [15, 22], [95, 22], [95, 100], [15, 100], [15, 64]]) + W([[55, 22], [55, 100]]) + mot(55, 61) + mot(95, 61) + bat(15, 58),
    () => W([[15, 58], [15, 22], [72, 22], [72, 100], [15, 100], [15, 64]]) + mot(72, 45) + mot(72, 78) + bat(15, 58),
    () => W([[15, 58], [15, 22], [95, 22]]) + W([[15, 64], [15, 100], [95, 100]]) + W([[47, 22], [47, 100]]) + W([[85, 22], [85, 100]]) + mot(47, 61) + mot(85, 61) + bat(15, 58),
    () => W([[15, 58], [15, 22], [95, 22], [95, 100], [15, 100], [15, 64]]) + mot(42, 22) + mot(72, 22) + W([[28, 22], [28, 40], [58, 40], [58, 22]]) + bat(15, 58),
    () => W([[15, 58], [15, 22], [95, 22], [95, 100], [64, 100]]) + W([[46, 100], [15, 100], [15, 64]]) + W([[55, 22], [55, 100]]) + mot(55, 61) + mot(95, 61) + bat(15, 58) + `<text x="55" y="114" text-anchor="middle" ${JUA} font-size="9" fill="#c62828">↑ 끊김</text>`,
  ];
  return `<svg viewBox="0 0 110 118" width="104" height="112" style="display:block;margin:0 auto"><rect width="110" height="118" rx="8" fill="#ffffff"/>${C[i]()}</svg>`; }
const CIRCUIT_N = ['① 회로 카드', '② 회로 카드', '③ 회로 카드', '④ 회로 카드', '⑤ 회로 카드', '⑥ 회로 카드'];
function powerIntroHTML() { return `<p>⚡ <b>체험 벨트 전원판</b>: “출발 벨트 모터와 오르막 벨트 모터를 <b>병렬로</b> 이은 회로 카드를 모두 꽂으세요. 병렬로 이으면 두 모터가 모두 힘차게 돌고, 한 모터가 멈춰도 다른 모터는 계속 돌아요.”</p><p class="small">M = 모터, 긴 선·짧은 선 = 전지. 맞는 카드를 모두 고른 뒤 확인을 눌러요.</p>`; }
/* 수하물 길 지도: 세 조각(왼쪽 0~200, 가운데 200~400, 오른쪽 400~600) */
function routeSVG(have) { const box = (x, y, t, col = '#eceff1', tc = '#455a64') => `<rect x="${x - 26}" y="${y - 13}" width="52" height="26" rx="6" fill="${col}" stroke="#78909c"/><text x="${x}" y="${y + 4}" text-anchor="middle" ${JUA} font-size="9" fill="${tc}">${t}</text>`;
  const L = (pts) => `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="#546e7a" stroke-width="7" stroke-linejoin="round" opacity=".9"/><polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="#cfd8dc" stroke-width="1.2" stroke-dasharray="4 4"/>`;
  const J = (x, y) => `<rect x="${x - 7}" y="${y - 7}" width="14" height="14" fill="#ffca28" stroke="#e65100" stroke-width="1.5" transform="rotate(45 ${x} ${y})"/>`;
  const P = [
    L([[22, 120], [70, 120], [100, 120]]) + L([[70, 120], [70, 50], [160, 50], [200, 50]]) + L([[70, 120], [70, 188]]) + L([[160, 50], [160, 188]]) + box(118, 120, '폐기물', '#ffcdd2', '#b71c1c') + box(70, 200, '냉동 창고', '#e1f5fe') + box(160, 200, '분실물 창고') + `<rect x="6" y="108" width="20" height="24" rx="4" fill="#4caf50"/><text x="16" y="146" text-anchor="middle" ${JUA} font-size="9" fill="#1b5e20">출발</text>` + J(70, 120) + J(160, 50),
    L([[200, 50], [260, 50], [334, 50]]) + L([[260, 50], [260, 120], [340, 120], [400, 120]]) + L([[260, 120], [260, 188]]) + L([[340, 120], [340, 200], [400, 200]]) + box(360, 50, '화물기 ✈', '#fff9c4', '#795548') + box(260, 200, '공사 중 ✖', '#ffe0b2', '#e65100') + J(260, 50) + J(260, 120) + J(340, 120),
    L([[400, 120], [420, 120]]) + L([[400, 200], [480, 200], [544, 200]]) + L([[480, 200], [480, 60], [544, 60]]) + L([[480, 60], [452, 60]]) + box(446, 120, 'X선 정밀검사', '#f3e5f5', '#6a1b9a') + box(570, 200, '1번 벨트', '#e0e0e0') + box(426, 60, '2번 벨트', '#e0e0e0') + box(570, 60, '3번 벨트', '#c8e6c9', '#1b5e20') + `<text x="570" y="88" text-anchor="middle" ${JUA} font-size="8" fill="#2e7d32">새 터미널 도착장</text><text x="570" y="228" text-anchor="middle" ${JUA} font-size="8" fill="#555">국내선</text><text x="426" y="36" text-anchor="middle" ${JUA} font-size="8" fill="#555">국제선 출발(화물칸)</text>` + J(480, 200) + J(480, 60),
  ];
  let s = ''; [0, 1, 2].forEach(i => { const x0 = i * 200; if (have[i]) s += `<g><rect x="${x0 + 1}" y="1" width="198" height="236" fill="#fafafa" stroke="#bdbdbd" stroke-dasharray="${i ? '0' : '0'}"/><svg x="${x0}" y="0" width="200" height="240" viewBox="${x0} 0 200 240" overflow="hidden">${P[i]}</svg><text x="${x0 + 100}" y="234" text-anchor="middle" ${JUA} font-size="10" fill="#9e9e9e">조각 ${'①②③'[i]}</text></g>`; else s += `<rect x="${x0 + 1}" y="1" width="198" height="236" fill="#cfd8dc" stroke="#90a4ae" stroke-dasharray="6 4"/><text x="${x0 + 100}" y="124" text-anchor="middle" ${JUA} font-size="14" fill="#607d8b">조각 ${'①②③'[i]} 없음</text>`; });
  return SV('0 0 600 240', 600, s, '#eceff1'); }
function routeIntroHTML(have) { return `<p>🗺️ <b>체험 통 길 설정</b>: “체험 통을 <b>3번 벨트</b>(새 터미널 도착장)로 보내요. ◆ 갈림길을 지날 때마다 통이 나아갈 방향을 차례대로 누르세요. (꺾이기만 하는 곳은 누르지 않아요.)”</p>` + routeSVG(have) + (have.every(Boolean) ? '' : `<p class="small">지도 조각이 모자라요. 조각을 다 모으면 길이 이어져요.</p>`); }
function xraySVG(kid) { let s = `<rect width="300" height="180" fill="#0a2a1a"/>`; if (!kid) s += `<rect x="70" y="60" width="160" height="70" rx="10" fill="none" stroke="#7fffb0" stroke-width="2" opacity=".7"/><rect x="95" y="80" width="50" height="10" fill="#7fffb0" opacity=".6"/><circle cx="190" cy="95" r="14" fill="none" stroke="#7fffb0" opacity=".6"/><text x="150" y="160" text-anchor="middle" ${JUA} font-size="13" fill="#7fffb0">수하물 엑스선 검사 · 대기 중</text>`; return SV('0 0 300 180', 300, s, '#000'); }
/* ===================== A27 텍스처 ===================== */
/* 1970년대 공항 바닥: 테라초(돌 조각 박힌 바닥) + 2 m마다 놋쇠 줄 */
function terrazzoTex(c, rep = [16, 9]) { return c.ctex(512, 512, (g, w, h) => {
  g.fillStyle = '#c4b79e'; g.fillRect(0, 0, w, h); SEED = 2751; const cols = ['#f4efe6', '#e6ddcb', '#6b6259', '#3e3832', '#9a4a3a', '#5d6b4a', '#b08d5a', '#8a8a8a', '#d8c8a8'];
  for (let i = 0; i < 6200; i++) { const x = rr() * w, y = rr() * h, s = 1 + rr() * rr() * 7; g.fillStyle = cols[(rr() * cols.length) | 0]; g.globalAlpha = .5 + rr() * .5; g.beginPath(); for (let k = 0; k < 5; k++) { const a = k / 5 * 6.283 + rr() * .9, rd = s * (.6 + rr() * .5); k ? g.lineTo(x + Math.cos(a) * rd, y + Math.sin(a) * rd) : g.moveTo(x + Math.cos(a) * rd, y + Math.sin(a) * rd); } g.fill(); }
  g.globalAlpha = 1; for (let i = 0; i < 14; i++) { const x = rr() * w, y = rr() * h, r = 40 + rr() * 90; const rg = g.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, 'rgba(60,50,40,.10)'); rg.addColorStop(1, 'rgba(60,50,40,0)'); g.fillStyle = rg; g.fillRect(x - r, y - r, r * 2, r * 2); }
  g.fillStyle = '#9c7a35'; g.fillRect(0, 0, w, 3); g.fillRect(0, 0, 3, h); g.fillStyle = 'rgba(255,230,160,.35)'; g.fillRect(0, 1, w, 1); g.fillRect(1, 0, 1, h); }, rep); }
/* 노출 콘크리트(거푸집 판자 자국) */
function concTex(c, rep, base = [184, 179, 170], seed = 2753) { return c.ctex(256, 256, (g, w, h) => {
  g.fillStyle = `rgb(${base})`; g.fillRect(0, 0, w, h); SEED = seed; for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${shade(base, (rr() - .5) * 46)},.5)`; g.fillRect(rr() * w, rr() * h, 1 + rr() * 3, 1 + rr() * 3); }
  for (let k = 0; k < 4; k++) { const y = k * h / 4; g.fillStyle = `rgba(${shade(base, -40)},.45)`; g.fillRect(0, y, w, 2); g.fillStyle = `rgba(${shade(base, (rr() - .5) * 20)},.18)`; g.fillRect(0, y + 2, w, h / 4 - 2); }
  for (let i = 0; i < 6; i++) { const x = rr() * w; const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, `rgba(${shade(base, -50)},.22)`); gr.addColorStop(1, `rgba(${shade(base, -50)},0)`); g.fillStyle = gr; g.fillRect(x, 0, 4 + rr() * 10, h * (.4 + rr() * .6)); } }, rep); }
/* 둥근 지붕 안쪽: 하얀 회반죽 + 갈빗대 사이 판 */
function vaultTex(c, rep = [1, 6]) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#d9d4c8'; g.fillRect(0, 0, w, h); SEED = 2755; for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(${rr() < .5 ? '160,154,142' : '240,236,228'},.35)`; g.fillRect(rr() * w, rr() * h, 2, 2); }
  for (let k = 0; k < 8; k++) { g.fillStyle = 'rgba(120,114,104,.35)'; g.fillRect(k * w / 8, 0, 2, h); } g.fillStyle = 'rgba(90,84,76,.55)'; g.fillRect(0, 0, w, 5); for (let i = 0; i < 5; i++) { const x = rr() * w, y = rr() * h, r = 20 + rr() * 50; const rg = g.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, 'rgba(110,96,70,.18)'); rg.addColorStop(1, 'rgba(110,96,70,0)'); g.fillStyle = rg; g.fillRect(x - r, y - r, r * 2, r * 2); } }, rep); }
/* 70년대 벽 타일(작은 세로 타일, 올리브·갈색) */
function tileTex(c, rep) { return c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#3b3326'; g.fillRect(0, 0, w, h); SEED = 2757; const cols = [[122, 104, 58], [138, 118, 66], [104, 88, 50], [150, 128, 80], [92, 80, 52]];
  for (let j = 0; j < 8; j++) for (let i = 0; i < 16; i++) { const b = cols[(rr() * cols.length) | 0]; g.fillStyle = `rgb(${b})`; g.fillRect(i * 16 + 1, j * 32 + 1, 14, 30); g.fillStyle = `rgba(255,255,255,${.06 + rr() * .08})`; g.fillRect(i * 16 + 2, j * 32 + 2, 4, 27); } }, rep); }
/* 출발 안내판(글자판이 넘어가는 판). mode 0 = 0편 ‘탑승 중’, 1 = 넘어가는 중, 2 = 빈칸 */
const BOARD_ROWS = [['21:30', '바다 12', '도쿄', '3', '결항'], ['22:10', '하늘 7', '홍콩', '2', '결항'], ['22:45', '바다 31', '마닐라', '4', '결항'], ['23:20', '파랑 5', '괌', '1', '결항'], ['00:00', '구름새 0', '시드니', '0', '탑승 중']];
function boardTex(c, mode = 0) { return c.ctex(1024, 448, (g, w, h) => {
  g.fillStyle = '#0d0e10'; g.fillRect(0, 0, w, h); g.fillStyle = '#1b1d22'; g.fillRect(8, 8, w - 16, h - 16);
  TXT(g, '✈ 출  발', 130, 40, 40, '#ffd54f'); TXT(g, '1975. 8. 29.', w - 150, 40, 30, '#e0e0e0');
  const colX = [20, 190, 400, 640, 760], colW = [150, 190, 220, 100, 240]; const heads = ['시각', '편명', '목적지', '탑승구', '비고'];
  heads.forEach((s, i) => TXT(g, s, colX[i] + colW[i] / 2, 92, 22, '#90a4ae'));
  SEED = 2759 + mode * 13; const FL = '가나다라마바사아자차카타파하0123456789:';
  BOARD_ROWS.forEach((row, j) => { const y = 120 + j * 62;
    row.forEach((s, i) => { const x0 = colX[i], cw = colW[i]; g.fillStyle = '#26292f'; g.fillRect(x0, y, cw, 50); g.fillStyle = '#0d0e10'; g.fillRect(x0, y + 24, cw, 2);
      let t = s; const last = j === 4; if (last && mode === 1) t = [...s].map(ch => ch === ' ' ? ' ' : FL[(rr() * FL.length) | 0]).join(''); if (last && mode === 2) t = '';
      const col = last ? (i === 4 ? '#69f0ae' : '#fff59d') : (i === 4 ? '#ff8a80' : '#eceff1'); TXT(g, t, x0 + cw / 2, y + 26, 32, col); });
    if (j === 4 && mode !== 2) { g.strokeStyle = 'rgba(105,240,174,.5)'; g.lineWidth = 3; g.strokeRect(14, y - 4, w - 28, 58); } }); }); }
/* 서쪽 벽 세계 지도 벽화(1975년 노선도) */
function muralTex(c) { return c.ctex(2048, 1024, (g, w, h) => {
  const X = lo => (lo + 180) / 360 * w, Y = la => (90 - la) / 180 * h; const sea = g.createLinearGradient(0, 0, 0, h); sea.addColorStop(0, '#1f5470'); sea.addColorStop(.5, '#2c7392'); sea.addColorStop(1, '#1f5470'); g.fillStyle = sea; g.fillRect(0, 0, w, h);
  SEED = 2761; for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(255,255,255,${rr() * .05})`; g.fillRect(rr() * w, rr() * h, 3, 1); }
  for (const poly of LAND) { g.beginPath(); poly.forEach(([lo, la], i) => i ? g.lineTo(X(lo), Y(la)) : g.moveTo(X(lo), Y(la))); g.closePath(); g.fillStyle = '#e8d6a6'; g.fill(); g.strokeStyle = '#8d6e4a'; g.lineWidth = 3; g.stroke(); }
  for (let lo = -180; lo <= 180; lo += 10) { g.strokeStyle = lo % 30 ? 'rgba(255,255,255,.14)' : 'rgba(255,255,255,.38)'; g.lineWidth = lo % 30 ? 1.5 : 3; g.beginPath(); g.moveTo(X(lo), 0); g.lineTo(X(lo), h); g.stroke(); }
  for (let la = -80; la <= 80; la += 10) { g.strokeStyle = la === 0 ? 'rgba(255,90,80,.85)' : la % 30 ? 'rgba(255,255,255,.14)' : 'rgba(255,255,255,.38)'; g.lineWidth = la === 0 ? 5 : la % 30 ? 1.5 : 3; g.beginPath(); g.moveTo(0, Y(la)); g.lineTo(w, Y(la)); g.stroke(); }
  g.font = '26px Jua, sans-serif'; g.fillStyle = 'rgba(255,255,255,.8)'; g.textAlign = 'left'; for (let la = -60; la <= 60; la += 30) g.fillText(la === 0 ? '적도 0°' : (la > 0 ? '북위 ' : '남위 ') + Math.abs(la) + '°', 12, Y(la) - 8); g.textAlign = 'center'; for (let lo = -150; lo <= 180; lo += 30) g.fillText(lo === 0 ? '0°' : lo === 180 ? '180°' : (lo > 0 ? '동경 ' : '서경 ') + Math.abs(lo) + '°', X(lo), h - 14);
  const SE = [127, 37.5]; for (const [n, lo, la] of CITIES) { if (n === '서울') continue; const x0 = X(SE[0]), y0 = Y(SE[1]), x1 = X(lo), y1 = Y(la); g.strokeStyle = n === '시드니' ? 'rgba(255,213,79,.95)' : 'rgba(255,255,255,.55)'; g.setLineDash([12, 9]); g.lineWidth = n === '시드니' ? 5 : 3; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2 + (y1 - y0) * .18, (y0 + y1) / 2 - Math.abs(x1 - x0) * .25, x1, y1); g.stroke(); g.setLineDash([]); }
  for (const [n, lo, la] of CITIES) { g.fillStyle = n === '서울' ? '#ffd54f' : '#ff5252'; g.beginPath(); g.arc(X(lo), Y(la), n === '서울' ? 11 : 8, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 3; g.stroke(); g.font = '24px Jua, sans-serif'; g.fillStyle = '#fff'; g.textAlign = lo > 140 ? 'left' : 'right'; g.fillText(n, X(lo) + (lo > 140 ? 14 : -14), Y(la) + 8); }
  g.fillStyle = 'rgba(10,30,50,.75)'; g.fillRect(w * .03, 22, w * .38, 84); g.font = '50px Jua, sans-serif'; g.fillStyle = '#ffe082'; g.textAlign = 'left'; g.fillText('구름새 항공 하늘길 · 1975', w * .045, 82);
  g.fillStyle = 'rgba(10,30,50,.7)'; g.fillRect(w * .55, h - 150, w * .42, 86); g.font = '30px Jua, sans-serif'; g.fillStyle = '#ffffff'; g.fillText('위도: 적도에서 북쪽·남쪽으로 잰 각도', w * .565, h - 112); g.fillText('경도: 본초 자오선에서 동쪽·서쪽으로 잰 각도', w * .565, h - 76); }); }
/* 구름새호 객실 벽(창 구멍은 알파맵). u = 둘레(아래가 0, +x 쪽 0.25), v = 길이(코 쪽이 위) */
const CAB_R = 1.74;
const CAB_DOOR = [Math.acos(.9 / CAB_R) / (Math.PI * 2), Math.acos(-1.02 / CAB_R) / (Math.PI * 2), 6.85, 7.75];   // 앞 왼쪽 문 구멍(u0, u1, 비행기 기준 z0, z1)
function cabinWinUV() { const out = []; for (let i = 0; i < 14; i++) for (const s of [1, -1]) { const th = s > 0 ? WIN_TH : Math.PI * 2 - WIN_TH; out.push([th / (Math.PI * 2), (ROW_Z(i) - P_Z0) / P_L]); } return out; }
function cabinWallTex(c, alpha) { return c.ctex(1024, 2048, (g, W, H) => {
  const du = .30 / (2 * Math.PI * CAB_R) * W, dv = .26 / P_L * H;
  if (alpha) { g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.fillStyle = '#000'; for (const [u, v] of cabinWinUV()) { const x = u * W, y = (1 - v) * H; g.beginPath(); g.ellipse(x, y, du / 2, dv / 2, 0, 0, 7); g.fill(); } const [u0, u1, z0, z1] = CAB_DOOR; g.fillRect(u0 * W, (1 - (z1 - P_Z0) / P_L) * H, (u1 - u0) * W, (z1 - z0) / P_L * H); return; }
  g.fillStyle = '#e4dcc6'; g.fillRect(0, 0, W, H); SEED = 2763; for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(${rr() < .5 ? '200,190,166' : '245,240,226'},.4)`; g.fillRect(rr() * W, rr() * H, 2, 2); }
  for (let k = 0; k < 15; k++) { const y = (1 - (ROW_Z(0) + .44 - k * .88 - P_Z0) / P_L) * H; g.fillStyle = 'rgba(150,138,110,.5)'; g.fillRect(0, y, W, 3); }
  g.fillStyle = 'rgba(160,96,40,.55)'; for (const u0 of [.205, .795]) g.fillRect(u0 * W - 10, 0, 20, H);
  for (const [u, v] of cabinWinUV()) { const x = u * W, y = (1 - v) * H; g.fillStyle = '#b9ae94'; g.beginPath(); g.ellipse(x, y, du / 2 + 9, dv / 2 + 9, 0, 0, 7); g.fill(); g.fillStyle = '#8f846c'; g.beginPath(); g.ellipse(x, y, du / 2 + 3, dv / 2 + 3, 0, 0, 7); g.fill();
    g.fillStyle = '#efe8d6'; g.fillRect(x - du / 2 - 6, y - dv / 2 - 26, du + 12, 12); } }); }
/* 70년대 좌석 천(주황·갈색 무늬) */
function seatTex(c) { return c.ctex(128, 128, (g, w, h) => { g.fillStyle = '#b5551d'; g.fillRect(0, 0, w, h); SEED = 2765; for (let y = 0; y < h; y += 16) { g.fillStyle = '#8c3d12'; g.fillRect(0, y, w, 5); g.fillStyle = '#d98a3a'; g.fillRect(0, y + 8, w, 3); }
  for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${rr() < .5 ? '60,20,0' : '255,200,140'},.18)`; g.fillRect(rr() * w, rr() * h, 1, 1); } }, [1, 1]); }
function cabinCarpetTex(c, rep) { return c.ctex(128, 128, (g, w, h) => { g.fillStyle = '#2b3a55'; g.fillRect(0, 0, w, h); SEED = 2767; for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(${rr() < .5 ? '20,28,44' : '70,86,120'},.6)`; g.fillRect(rr() * w, rr() * h, 2, 2); } g.fillStyle = 'rgba(225,180,90,.5)'; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = i * 32 + 16, y = j * 32 + 16; g.beginPath(); g.moveTo(x, y - 5); g.lineTo(x + 5, y); g.lineTo(x, y + 5); g.lineTo(x - 5, y); g.fill(); } }, rep); }
/* 수하물 처리장: 콘크리트 바닥, 벨트 고무, 골함석 벽, 노랑·검정 빗금 */
function beltTex(c, rep) { return c.ctex(128, 128, (g, w, h) => { g.fillStyle = '#26282b'; g.fillRect(0, 0, w, h); SEED = 2769; for (let i = 0; i < 600; i++) { g.fillStyle = `rgba(${rr() < .5 ? '10,10,12' : '70,72,76'},.5)`; g.fillRect(rr() * w, rr() * h, 2, 1); } for (let y = 0; y < h; y += 16) { g.fillStyle = '#121315'; g.fillRect(0, y, w, 3); g.fillStyle = 'rgba(120,124,130,.35)'; g.fillRect(0, y + 3, w, 1); } }, rep); }
function corrugTex(c, rep, base = [126, 134, 140]) { return c.ctex(128, 128, (g, w, h) => { for (let x = 0; x < w; x++) { const s = Math.sin(x / w * Math.PI * 2 * 8); const v = shade(base, s * 26); g.fillStyle = `rgb(${v})`; g.fillRect(x, 0, 1, h); } SEED = 2771; for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(90,60,30,.12)'; g.fillRect(rr() * w, rr() * h, 2 + rr() * 6, 10 + rr() * 40); } }, rep); }
function hazardTex(c, rep) { return c.ctex(128, 32, (g, w, h) => { g.fillStyle = '#f2c230'; g.fillRect(0, 0, w, h); g.fillStyle = '#1b1b1b'; for (let x = -32; x < w + 32; x += 32) { g.beginPath(); g.moveTo(x, h); g.lineTo(x + 16, h); g.lineTo(x + 32, 0); g.lineTo(x + 16, 0); g.fill(); } }, rep); }
/* ===================== 방 1: 옛 터미널 대합실 ===================== */
const VR = 5.8, VPHI = Math.asin(4 / 5.8), VCY = 9.0 - 5.8, SPRING = 7.4, VXS = [-12, -4, 4, 12];
const arcY = (x, xc) => VCY + Math.sqrt(Math.max(0, VR * VR - (x - xc) * (x - xc)));
function lunetteShape(c, xc) { const { THREE } = c; const s = new THREE.Shape(); s.moveTo(xc - 4, SPRING); for (let i = 0; i <= 20; i++) { const a = -VPHI + 2 * VPHI * i / 20; s.lineTo(xc + VR * Math.sin(a), VCY + VR * Math.cos(a)); } s.lineTo(xc - 4, SPRING); return new THREE.ShapeGeometry(s, 4); }
const hitBox = (c, w, h, d) => new c.THREE.Mesh(new c.THREE.BoxGeometry(w, h, d), new c.THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
const modalOn = () => { try { const m = document.getElementById('modal'); return !!(m && m.classList.contains('on')); } catch (e) { return false; } };
/* 70년대 유리섬유 의자 한 줄 (face = +1이면 +z를 봐요) */
function seatRow(c, x0, x1, z, face, cols) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const chrome = M(0xb0b6bc, { r: .3, m: .8 }); const n = Math.round((x1 - x0) / .68) + 1;
  g.add(at(box(x1 - x0 + .5, .06, .08, chrome), (x0 + x1) / 2, .34, z)); for (const x of [x0 - .1, x1 + .1]) { g.add(at(box(.06, .34, .06, chrome), x, .17, z)); g.add(at(box(.06, .04, .5, chrome), x, .02, z)); }
  for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * i / Math.max(1, n - 1); const m = M(cols[i % cols.length], { r: .35 }); const s = new THREE.Group(); s.position.set(x, 0, z); s.rotation.y = face > 0 ? 0 : Math.PI; g.add(s);
    s.add(at(box(.54, .07, .48, m), 0, .44, .02)); const bk = at(box(.54, .56, .07, m), 0, .74, -.24); bk.rotation.x = -.16; s.add(bk); s.add(at(box(.04, .2, .3, chrome), .29, .58, 0)); }
  return g; }
/* 옛 수하물 컨베이어(타원) */
function stadiumShape(c, L, R) { const { THREE } = c; const s = new THREE.Shape(); s.moveTo(-L / 2, -R); s.lineTo(L / 2, -R); s.absarc(L / 2, 0, R, -Math.PI / 2, Math.PI / 2, false); s.lineTo(-L / 2, R); s.absarc(-L / 2, 0, R, Math.PI / 2, Math.PI * 1.5, false); return s; }
function carouselModel(c) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const ex = (sh, d, m, y) => { const geo = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false, curveSegments: 20 }); geo.rotateX(-Math.PI / 2); const me = new THREE.Mesh(geo, m); me.position.y = y; g.add(me); return me; };
  ex(stadiumShape(c, 3.2, 1.25), .42, M(0x8a8f96, { r: .4, m: .6 }), 0);
  const ring = stadiumShape(c, 3.2, 1.25); ring.holes.push(stadiumShape(c, 3.2, .72)); ex(ring, .05, M(0x2a2c30, { r: .8 }), .42);
  ex(stadiumShape(c, 3.2, .7), .62, M(0xb9bec4, { r: .3, m: .7 }), 0);
  for (let i = 0; i < 26; i++) { const t = i / 26; const L = 3.2, R = .98, per = 2 * L + 2 * Math.PI * R; let d = t * per, x, z, ry; if (d < L) { x = -L / 2 + d; z = -R; ry = 0; } else if ((d -= L) < Math.PI * R) { const a = -Math.PI / 2 + d / R; x = L / 2 + Math.cos(a) * R; z = Math.sin(a) * R; ry = -a - Math.PI / 2; } else if ((d -= Math.PI * R) < L) { x = L / 2 - d; z = R; ry = Math.PI; } else { d -= L; const a = Math.PI / 2 + d / R; x = -L / 2 + Math.cos(a) * R; z = Math.sin(a) * R; ry = -a - Math.PI / 2; }
    const p = at(box(.5, .02, .06, M(0x45484d, { r: .6 })), x, .475, z); p.rotation.y = ry + Math.PI / 2; g.add(p); }
  const bag1 = at(box(.62, .42, .24, M(0x7b1f1f, { r: .6 })), -1.0, .69, -.98); bag1.rotation.y = .2; g.add(bag1); g.add(at(box(.2, .05, .04, M(0x222222)), -1.0, .92, -.98));
  const bag2 = at(box(.5, .3, .34, M(0x2e4a3a, { r: .7 })), 1.9, .63, .55); bag2.rotation.y = -.7; g.add(bag2);
  g.add(at(cyl(.06, .06, 2.2, M(0x5f6368, { m: .6 }), 8), -2.5, 1.1, 0)); const sg = label(c, 1.0, .9, '3', '#ffd54f', '#1b2430', 70); sg.position.set(-2.5, 2.4, .02); g.add(sg); const sg2 = sg.clone(); sg2.rotation.y = Math.PI; sg2.position.z = -.02; g.add(sg2);
  const s3 = label(c, 1.6, .3, '도착 수하물 (옛)', '#1b2430', '#ffffff', 18); s3.position.set(-2.5, 1.8, .02); g.add(s3); const s4 = s3.clone(); s4.rotation.y = Math.PI; s4.position.z = -.02; g.add(s4);
  return g; }
/* 멈춘 에스컬레이터와 공사 중인 2층 전망대 */
function escalatorModel(c) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const L = 6, H = 4.5, len = Math.hypot(L, H), th = Math.atan2(H, L); const side = M(0xb8bcc2, { r: .35, m: .6 }), dark = M(0x2b2d31, { r: .6 }), rail = M(0x141414, { r: .5 });
  for (const k of [-1, 1]) { const p = at(box(len + 1.4, .9, .08, side), L / 2, H / 2 + .2, k * .62); p.rotation.z = th; g.add(p); const hr = at(box(len + 1.6, .08, .12, rail), L / 2 - .05, H / 2 + .72, k * .62); hr.rotation.z = th; g.add(hr); }
  for (let i = 0; i < 26; i++) { const t = i / 25, x = .5 + t * (L - 1), y = t * H * (L - 1) / L + .12 * (1 - t); g.add(at(box(.3, .16, 1.1, dark), x, y + .05, 0)); g.add(at(box(.02, .02, 1.1, M(0xd4a514)), x + .14, y + .14, 0)); }
  g.add(at(box(1.0, .12, 1.2, side), -.1, .06, 0)); g.add(at(box(1.2, .12, 1.2, side), L + .5, H, 0)); const under = at(box(len, .35, 1.2, dark), L / 2, H / 2 - .32, 0); under.rotation.z = th; g.add(under);
  return g; }
/* 동전 넣는 어린이 비행기 */
function kiddieRide(c) { const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); g.add(at(cyl(.75, .8, .28, M(0xc62828, { r: .5 }), 20), 0, .14, 0)); g.add(at(cyl(.08, .1, .4, M(0x9e9e9e, { m: .6 }), 8), 0, .45, 0));
  const body = sph(.42, M(0x42a5f5, { r: .35 }), 18); body.scale.set(1, .85, 1.7); body.position.set(0, .95, 0); g.add(body); const ck = sph(.26, M(0xfff8e1, { r: .5 }), 12); ck.scale.set(1, .6, 1.2); ck.position.set(0, 1.25, -.05); g.add(ck);
  for (const k of [-1, 1]) { const w = at(box(.9, .06, .34, M(0xffca28, { r: .4 })), k * .6, .92, .05); g.add(w); const e = sph(.07, M(0xffffff), 10); e.position.set(k * .16, 1.05, .62); g.add(e); g.add(at(sph(.035, M(0x111111), 8), k * .16, 1.05, .68)); }
  g.add(at(box(.06, .4, .26, M(0xffca28)), 0, 1.25, -.66)); g.add(at(cyl(.08, .05, .14, M(0xd32f2f), 10), 0, .95, .74)); const pr = at(box(.08, .7, .04, M(0x37474f)), 0, .95, .82); pr.rotation.z = .5; g.add(pr);
  const sg = label(c, .7, .22, '100원', '#fff59d', '#b71c1c', 16); sg.position.set(0, .3, .76); g.add(sg); return g; }
function miniPlane(c) { const { THREE, M, box, cyl, sph, at } = c; const g = new THREE.Group(); const wm = M(0xe8eaec, { r: .4 }), bl = M(0x1f5fa8, { r: .5 });
  const f = cyl(.32, .32, 3.4, wm, 16); f.rotation.x = Math.PI / 2; g.add(f); const n = sph(.32, wm, 14); n.scale.z = 1.6; n.position.z = 1.7; g.add(n); const t = cyl(.06, .32, 1.1, wm, 12); t.rotation.x = -Math.PI / 2; t.position.set(0, .08, -2.25); g.add(t);
  g.add(at(box(5.2, .05, .7, wm), 0, -.05, .1)); g.add(at(box(1.8, .04, .4, wm), 0, .12, -2.5)); g.add(at(box(.05, .8, .55, bl), 0, .48, -2.55)); g.add(at(box(.02, .08, 3.3, bl), .33, .02, 0)); g.add(at(box(.02, .08, 3.3, bl), -.33, .02, 0));
  for (const x of [-1.9, -1.0, 1.0, 1.9]) { const e = cyl(.11, .11, .6, M(0xbfc5cb, { m: .5 }), 10); e.rotation.x = Math.PI / 2; e.position.set(x, -.06, .45); g.add(e); g.add(at(box(.04, .7, .02, M(0x222222)), x, -.06, .76)); }
  return g; }
/* 직원 보관함(번호 자물쇠) */
function lockerModel(c) { const { THREE, M, box, at } = c; const g = new THREE.Group(); const st = M(0x7d8a94, { r: .45, m: .5 }); g.add(at(box(.5, 2.0, 1.6, st), 0, 1.0, 0));
  for (let i = 0; i < 4; i++) { const z = -.6 + i * .4; g.add(at(box(.02, 1.9, .02, M(0x3c444b)), -.26, 1.0, z - .2)); for (let k = 0; k < 3; k++) g.add(at(box(.02, .02, .22, M(0x3c444b)), -.26, 1.75 + k * .05, z)); }
  const door = new THREE.Group(); door.position.set(-.26, 0, .4); g.add(door); door.add(at(box(.04, 1.88, .39, M(0x8e9ba5, { r: .4, m: .5 })), 0, 1.0, .2)); door.add(at(box(.05, .26, .16, M(0x1d2226, { e: 0x2e7d32, ei: .35 })), -.03, 1.15, .2));
  const tag = label(c, .36, .12, '직원 7', '#fff59d', '#263238', 14); tag.rotation.y = -Math.PI / 2; tag.position.set(-.05, 1.62, .2); door.add(tag);
  const lb = label(c, 1.4, .26, '직원 보관함', '#263238', '#ffffff', 18); lb.rotation.y = -Math.PI / 2; lb.position.set(-.27, 2.15, 0); g.add(lb);
  return { g, door }; }
const room1 = {
  id: 'hall', name: '옛 터미널 대합실',
  bounds: { type: 'rect', hw: 16, hd: 9 },
  start: { x: 14.0, z: -4.5, yaw: Math.PI / 2 },
  backStart: { x: -6.6, z: -7.3, yaw: Math.PI },
  bg: 0x0a0d16, exposure: 1.15, models: [], decoys: ['carousel', 'phone', 'kiddie', 'escal', 'vend', 'uniform', 'easel', 'shutter'],
  intro: '쿵! 등 뒤로 방화 셔터가 내려왔어요. 정전이에요… 창밖에선 번개가 번쩍, 그리고 어디선가 낡은 안내 방송이 지지직—',
  hints: [
    '셔터 앞 바닥의 <b>크레파스 탑승권</b>부터 주워요. 0번 탑승구 옆 <b>탑승 수속 안내판</b>의 위도·경도를 서쪽 벽 <b>세계 지도 벽화</b>에서 찾아, 탑승권을 고른 채 <b>탑승구 0</b>에 대요. <b>직원 보관함</b> 번호는 비행기 안에서 찾을 쪽지에 실마리가 있어요.',
    '북위는 적도 위쪽, 남위는 적도 아래쪽이에요. 북위 15°·동경 121°는 필리핀, 남위 12°·동경 131°는 오스트레일리아 북쪽 끝, 남위 34°·동경 151°는 오스트레일리아 남동쪽 바닷가예요. 보관함: <b>띠그래프</b>의 눈금 한 칸은 5 %이고, 시드니 칸은 3칸이에요.',
    '탑승구: <b>마닐라 → 다윈 → 시드니</b>. 보관함: 100 − (35 + 25 + 20 + 5) = 15 %, 1,600 × 15/100 = <b>240</b>. 보관함에서 나온 <b>직원 카드</b>를 골라 동쪽 벽 <b>직원 전용 문</b>에 대요.',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; SEED = 2701;
    const r = { P, camR: c.camera }; const S = new THREE.Group();
    r.hemi = new THREE.HemisphereLight(0x8fa3c8, 0x2b2622, .55); P.add(r.hemi); P.add(new THREE.AmbientLight(0x404858, .35));
    /* 바깥: 비 내리는 활주장·구름새호·탑승교·하늘 */
    r.ext = apron(c, { hole: true, plane: 'full' }); P.add(r.ext); r.storm = stormSky(c); P.add(r.storm); r.boltAz = 0;
    r.rain = rainBox(c, -46, 46, -62, -9.6, 0, 24, 2800, null, .26); P.add(r.rain);
    /* 바닥 */
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(32, 18), M(0xffffff, { r: .3, m: .05, map: terrazzoTex(c) })); fl.rotation.x = -Math.PI / 2; P.add(fl);
    /* 벽: 남·동·서(회반죽 + 아래 타일 띠) */
    const pl = M(0xffffff, { r: .9, map: noiseTex(c, [6, 2], [196, 189, 174], 14, 1600, 3) }); const tl = M(0xffffff, { r: .5, map: tileTex(c, [20, 1]) });
    S.add(plane(c, 32, SPRING, pl, 0, SPRING / 2, 9, Math.PI)); S.add(plane(c, 18, SPRING, pl, -16, SPRING / 2, 0, Math.PI / 2)); S.add(plane(c, 18, SPRING, pl, 16, SPRING / 2, 0, -Math.PI / 2));
    S.add(plane(c, 32, 1.2, tl, 0, .6, 8.98, Math.PI)); S.add(plane(c, 18, 1.2, M(0xffffff, { r: .5, map: tileTex(c, [11, 1]) }), 15.98, .6, 0, -Math.PI / 2)); S.add(plane(c, 18, 1.2, M(0xffffff, { r: .5, map: tileTex(c, [11, 1]) }), -15.98, .6, 0, Math.PI / 2));
    for (const [x, z, ry, w] of [[0, 8.96, Math.PI, 32], [15.96, 0, -Math.PI / 2, 18], [-15.96, 0, Math.PI / 2, 18]]) { const b = plane(c, w, .06, M(0x9c7a35, { r: .4, m: .6 }), x, 1.22, z, ry); S.add(b); }
    /* 둥근 지붕 넷 + 갈빗대 + 들보 */
    const vm = M(0xffffff, { r: .85, map: vaultTex(c), side: THREE.BackSide }); const rib = M(0xb3ad9f, { r: .8 });
    for (const xc of VXS) { const vg = new THREE.CylinderGeometry(VR, VR, 18, 28, 1, true, Math.PI - VPHI, 2 * VPHI); vg.rotateX(Math.PI / 2); const v = new THREE.Mesh(vg, vm); v.position.set(xc, VCY, 0); S.add(v);
      for (let z = -7.5; z <= 7.5; z += 3) { const tg = new THREE.TorusGeometry(VR - .06, .09, 6, 24, 2 * VPHI); const t = new THREE.Mesh(tg, rib); t.rotation.z = Math.PI / 2 - VPHI; t.position.set(xc, VCY, z); S.add(t); }
      S.add(at(new THREE.Mesh(lunetteShape(c, xc), M(0xc9c3b6, { r: .9, side: THREE.DoubleSide })), 0, 0, 8.99)); }
    for (const x of [-15.75, -8, 0, 8, 15.75]) S.add(at(box(x === 0 || Math.abs(x) === 8 ? .55 : .5, .6, 18.2, M(0xa8a296, { r: .85 })), x, SPRING - .1, 0));
    for (const x of [-8, 0, 8]) { if (x) S.add(at(box(.7, SPRING, .5, M(0xa8a296, { r: .85 })), x, SPRING / 2, 8.75)); S.add(at(box(.7, SPRING, .45, M(0xa8a296, { r: .85 })), x, SPRING / 2, -8.85)); }
    /* 북쪽 통유리(빗물) + 반달 유리 */
    const glass = new THREE.MeshStandardMaterial({ color: 0x9fb6cc, roughness: .05, metalness: .2, transparent: true, opacity: .1, depthWrite: false, side: THREE.DoubleSide });
    S.add(at(box(32, .45, .35, M(0x8e897f, { r: .9 })), 0, .22, -8.9)); const al = M(0x6e757c, { r: .35, m: .7 });
    for (let x = -15; x <= 15; x += 2) { if (x === -7) continue; if ([-1, 1].some(k => Math.abs(x - k * 8) < .5) || Math.abs(x) < .5) continue; S.add(at(box(.09, SPRING - .45, .14, al), x, (SPRING + .45) / 2, -8.95)); }
    for (const y of [2.75, 5.2]) S.add(at(box(32, .09, .14, al), 0, y, -8.95)); S.add(at(box(32, .14, .16, al), 0, SPRING - .05, -8.95));
    const gl = plane(c, 32, SPRING - .45, glass, 0, (SPRING + .45) / 2, -8.97, 0); P.add(gl);
    for (const xc of VXS) { const lg = new THREE.Mesh(lunetteShape(c, xc), glass); lg.position.z = -8.97; P.add(lg); for (const dx of [-2, 0, 2]) { const h = arcY(xc + dx, xc) - SPRING; S.add(at(box(.08, h, .12, al), xc + dx, SPRING + h / 2, -8.95)); } }
    r.rainTex = glassRainTex(c); r.rainTex.repeat.set(10, 2); const rg = new THREE.Mesh(new THREE.PlaneGeometry(32, SPRING - .45), new THREE.MeshBasicMaterial({ map: r.rainTex, transparent: true, depthWrite: false, opacity: .45 })); rg.position.set(0, (SPRING + .45) / 2, -8.93); rg.renderOrder = 2; P.add(rg);
    /* 0번 탑승구 문(유리 미닫이 두 짝) */
    const gG = new THREE.Group(); gG.position.set(GATE_X, 0, -8.95); P.add(gG); for (const k of [-1, 1]) gG.add(at(box(.12, 2.75, .2, al), k * 1.06, 1.375, 0));
    r.gDoors = [-1, 1].map(k => { const d = new THREE.Group(); d.position.set(k * .5, 0, .02); gG.add(d); d.add(at(box(1.0, 2.6, .05, glass), 0, 1.3, 0)); d.add(at(box(1.0, .1, .07, al), 0, .05, 0)); d.add(at(box(1.0, .1, .07, al), 0, 2.55, 0)); d.add(at(box(.07, 2.6, .07, al), k * .47, 1.3, 0)); d.add(at(box(.05, .5, .06, M(0xd0d4d8, { m: .8, r: .25 })), -k * .38, 1.1, .05)); return d; });
    const gs = new THREE.Mesh(new THREE.PlaneGeometry(1.9, .5), new THREE.MeshBasicMaterial({ map: c.ctex(380, 100, (q, w, h) => { q.fillStyle = '#0b2340'; q.fillRect(0, 0, w, h); TXT(q, '탑승구 0', w / 2 - 30, h / 2, 50, '#ffe082'); q.fillStyle = '#ffe082'; q.font = '50px sans-serif'; q.fillText('✈', w - 60, h / 2 + 4); }) })); gs.position.set(0, 3.15, .12); gG.add(gs); r.gSign = gs;
    const gm = at(box(.32, 1.0, .4, M(0x37474f, { r: .5, m: .4 })), 1.55, .5, .45); gG.add(gm); gG.add(at(box(.22, .04, .14, M(0x111111)), 1.55, 1.0, .45)); r.gLed = at(sph(.04, M(0x330000, { e: 0xff1744, ei: 1 }), 8), 1.55, 1.08, .64); gG.add(r.gLed);
    gG.add(at(box(2.4, .08, .2, M(0x2a2d33)), 0, .01, .3)); obj('gate0', gG, [GATE_X, -7.6], '탑승구 0', 1.9); col(GATE_X + 1.55, -8.5, .3);
    /* 탑승 수속 안내판 */
    const kp = new THREE.Group(); kp.position.set(-9.2, 0, -8.2); kp.add(at(box(.8, 1.0, .45, M(0x5d4037, { r: .6 })), 0, .5, 0)); kp.add(at(box(.9, .05, .55, M(0xd7a86e, { r: .5 })), 0, 1.02, 0));
    const ks = screen(c, .9, .62, 300, 206, (q, w, h) => { q.fillStyle = '#e3f2fd'; q.fillRect(0, 0, w, h); q.strokeStyle = '#1565c0'; q.lineWidth = 8; q.strokeRect(4, 4, w - 8, h - 8); TXT(q, '🧭 0편 탑승 수속', w / 2, 30, 26, '#0d47a1'); TXT(q, '① 북위 15° 동경 121°', w / 2, 82, 22, '#333'); TXT(q, '② 남위 12° 동경 131°', w / 2, 120, 22, '#333'); TXT(q, '③ 남위 34° 동경 151°', w / 2, 158, 22, '#333'); TXT(q, '탑승권을 대고 차례대로!', w / 2, 190, 17, '#c62828'); });
    ks.position.set(0, 1.42, .05); ks.rotation.x = -.35; kp.add(ks); kp.add(at(box(.06, .4, .06, M(0x3e2723)), 0, 1.2, -.1)); P.add(kp); col(-9.2, -8.2, .45); obj('gatepanel', kp, [-9.2, -6.9], '탑승 수속 안내판', 1.7);
    /* 구름새호 이야기 전시판 */
    const ex = new THREE.Group(); ex.position.set(-12.3, 0, -6.0); ex.rotation.y = Math.PI / 2; const exm = screen(c, 2.0, 1.4, 400, 280, (q, w, h) => { q.fillStyle = '#efebe9'; q.fillRect(0, 0, w, h); q.fillStyle = '#5d4037'; q.fillRect(0, 0, w, 44); TXT(q, '📜 구름새호 이야기', w / 2, 23, 26, '#fff8e1'); q.fillStyle = '#9e9e9e'; q.fillRect(18, 60, 170, 120); q.fillStyle = '#cfd8dc'; q.fillRect(24, 66, 158, 108); q.fillStyle = '#eceff1'; q.beginPath(); q.ellipse(103, 128, 70, 14, 0, 0, 7); q.fill(); for (let i = 0; i < 5; i++) { q.fillStyle = '#37474f'; q.beginPath(); q.arc(50 + i * 26, 104, 8, 0, 7); q.fill(); q.fillRect(44 + i * 26, 112, 12, 22); } TXT(q, '1975 · 윤바람 기장과 승무원', 103, 196, 14, '#4e342e');
      ['1975년 8월 29일 밤,', '시드니로 떠나려던', '구름새호 0편은 태풍', '때문에 결항되었어요.', '“떠나지 못한 유령 기장이', '마지막 승객을 부른대…”'].forEach((s, i) => TXT(q, s, 300, 76 + i * 28, 17, '#3e2723')); TXT(q, '하늘길 항공 박물관', w / 2, 262, 16, '#8d6e63'); });
    exm.position.y = 1.55; ex.add(exm); ex.add(at(box(2.1, 1.5, .05, M(0x4e342e)), 0, 1.55, -.03)); for (const k of [-1, 1]) ex.add(at(box(.06, .85, .06, M(0x3e2723)), k * .9, .42, 0)); P.add(ex); col(-12.3, -5.3, .3); col(-12.3, -6.7, .3); obj('exhibit', ex, [-10.9, -6.0], '구름새호 이야기 전시판', 1.8);
    /* 공중전화(행사 소품) */
    const ph = new THREE.Group(); ph.position.set(-15.75, 0, -7.3); P.add(ph); for (let i = 0; i < 3; i++) { const z = -.8 + i * .8; ph.add(at(box(.25, .95, .7, M(0xe65100, { r: .5 })), .12, 1.55, z)); ph.add(at(box(.08, .5, .3, M(0x37474f, { r: .5 })), .3, 1.45, z)); ph.add(at(box(.08, .07, .26, M(0x111111)), .36, 1.72, z)); const hood = at(box(.6, .06, .78, M(0xbf360c)), .3, 2.06, z); ph.add(hood); }
    const phl = label(c, 1.2, .25, '공중전화', '#bf360c', '#ffffff', 18); phl.rotation.y = Math.PI / 2; phl.position.set(.62, 2.35, 0); ph.add(phl); col(-15.6, -7.3, .55); obj('phone', ph, [-14.4, -7.3], '공중전화', 1.6);
    /* 세계 지도 벽화(서쪽 벽) */
    const mu = new THREE.Group(); mu.position.set(-15.93, 0, -.5); P.add(mu); const mm = new THREE.Mesh(new THREE.PlaneGeometry(9, 4.5), M(0xffffff, { r: .7, map: muralTex(c) })); mm.rotation.y = Math.PI / 2; mm.position.set(.05, 3.85, 0); mu.add(mm); mu.add(at(box(.06, 4.7, 9.2, M(0x5d4037, { r: .6 })), -.02, 3.85, 0));
    obj('mural', mu, [-12.6, -.5], '세계 지도 벽화', 2.4);
    /* 어린이 비행기 */
    const kr = kiddieRide(c); kr.position.set(-13.8, 0, 6.3); kr.rotation.y = Math.PI / 2; P.add(kr); col(-13.8, 6.3, .9); obj('kiddie', kr, [-12.2, 6.3], '어린이 비행기', 1.7);
    /* 수속 카운터 + 벨트 + 고무 커튼 */
    const wood = M(0x7a4a26, { r: .6 }), top = M(0xd9822b, { r: .4 });
    for (const x of [-10, -6, -2, 2]) { S.add(at(box(3.2, 1.05, .75, wood), x, .525, 7.75)); S.add(at(box(3.3, .06, .85, top), x, 1.08, 7.75)); for (let k = 0; k < 9; k++) S.add(at(box(.02, .9, .02, M(0x4e2e16)), x - 1.5 + k * .375, .5, 7.37));
      S.add(at(box(.6, .25, .55, M(0x9aa0a6, { m: .5, r: .4 })), x + 1.1, .2, 8.1)); const sg = label(c, 1.5, .34, '구름새 항공 ☁', '#1f5fa8', '#ffffff', 18); sg.position.set(x, 2.2, 8.9); sg.rotation.y = Math.PI; S.add(sg); S.add(at(box(.03, .03, .4, M(0x555555)), x, 2.2, 8.7)); }
    S.add(at(box(16.6, .5, .6, M(0x2d2f33, { r: .8 })), -4.6, .45, 8.45)); S.add(at(box(16.6, .04, .5, M(0x1a1b1e)), -4.6, .72, 8.45)); S.add(at(box(1.0, .5, .6, M(0x2d2f33)), -12.6, .45, 8.7));
    const ctn = new THREE.Group(); ctn.position.set(-12.6, 0, 8.95); for (let i = 0; i < 7; i++) ctn.add(at(box(.15, .95, .02, M(0x111214, { r: .9 })), -.45 + i * .15, 1.18, 0)); ctn.add(at(box(1.3, 1.25, .02, M(0x0a0a0a)), 0, 1.1, .04)); ctn.add(at(box(1.3, .1, .1, M(0x6e757c, { m: .6 })), 0, 1.7, 0)); P.add(ctn); obj('curtain', ctn, [-12.6, 7.4], '벨트 끝 고무 커튼', 1.7);
    for (let x = -11.4; x <= 3.6; x += .9) col(x, 7.75, .5);
    /* 출발 안내판 */
    r.boardT = [boardTex(c, 0), boardTex(c, 1), boardTex(c, 2)]; const bd = new THREE.Group(); bd.position.set(0, 0, 8.9); P.add(bd); r.boardM = new THREE.Mesh(new THREE.PlaneGeometry(9, 3.94), new THREE.MeshBasicMaterial({ map: r.boardT[0], color: 0xd8d8d8 })); r.boardM.position.y = 5.3; r.boardM.rotation.y = Math.PI; bd.add(r.boardM); bd.add(at(box(9.3, 4.2, .1, M(0x1a1c20, { r: .6 })), 0, 5.3, .06));
    obj('board', bd, [0, 5.0], '출발 안내판', 3.0); r.bL = new THREE.PointLight(0xfff0c0, 3, 7, 1.6); r.bL.position.set(0, 5.2, 7.6); P.add(r.bL);
    /* 대기 의자(깃털·땅콩 껍데기) */
    S.add(seatRow(c, 4.8, 11.2, -6.4, 1, [0xe8772e, 0xe8772e, 0x2a8c8c])); S.add(seatRow(c, 4.8, 11.2, -3.0, -1, [0x2a8c8c, 0xe8772e, 0xe8772e])); for (let x = 4.8; x <= 11.3; x += .9) { col(x, -6.4, .42); col(x, -3.0, .42); }
    const se = new THREE.Group(); se.position.set(8.2, 0, -6.4); P.add(se); const fe = featherTex(c); for (let i = 0; i < 5; i++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(.09, .2), M(0xffffff, { r: .8, map: fe, side: THREE.DoubleSide })); f.rotation.set(-Math.PI / 2, 0, i * 1.3); f.position.set(-.5 + i * .25, .49, .06 + (i % 2) * .1); se.add(f); }
    const rf = new THREE.Mesh(new THREE.PlaneGeometry(.07, .16), M(0xd8261f, { r: .7, side: THREE.DoubleSide })); rf.rotation.set(-Math.PI / 2, 0, .7); rf.position.set(.42, .49, .1); se.add(rf);
    for (let i = 0; i < 9; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(.035, 8, 6), M(0xc9a26b, { r: .8 })); s.scale.set(1, .55, 1.6); s.position.set(-.6 + rr() * 1.3, .5, -.05 + rr() * .3); s.rotation.y = rr() * 3; se.add(s); }
    obj('seats', se, [8.2, -4.7], '대기 의자', 1.8);
    /* 탑승권(셔터 앞 바닥) */
    const pa = new THREE.Group(); pa.position.set(13.1, 0, -4.5); P.add(pa); r.passM = new THREE.Mesh(new THREE.PlaneGeometry(.34, .17), new THREE.MeshBasicMaterial({ map: c.ctex(256, 128, (q, w, h) => { q.fillStyle = '#fffdf2'; q.fillRect(0, 0, w, h); q.strokeStyle = '#64b5f6'; q.lineWidth = 6; q.setLineDash([12, 8]); q.strokeRect(5, 5, w - 10, h - 10); TXT(q, '구름새 0편', w / 2, 40, 28, '#1565c0'); TXT(q, '구름이 12C', w / 2, 86, 26, '#6a1b9a'); }) })); r.passM.rotation.set(-Math.PI / 2, 0, .4); r.passM.position.y = .012; pa.add(r.passM);
    r.passG = sprite(c, glowTex(c, '255,240,200'), .5, .5); r.passG.position.set(0, .08, 0); pa.add(r.passG); obj('pass', pa, [13.6, -4.5], '바닥의 종이', 1.4);
    /* 방화 셔터(들어온 곳) */
    const sh = new THREE.Group(); sh.position.set(15.94, 0, -4.5); P.add(sh); sh.add(at(box(.08, 3.2, 3.6, M(0xffffff, { r: .55, m: .4, map: corrugTex(c, [1, 6], [150, 150, 146]) })), 0, 1.6, 0)); sh.add(at(box(.1, .2, 3.6, M(0xffffff, { map: hazardTex(c, [6, 1]) })), -.05, .1, 0)); sh.add(at(box(.3, .4, 3.9, M(0x5a5f66, { m: .5 })), -.1, 3.4, 0));
    r.shL = sprite(c, glowTex(c, '255,50,30'), .8, .8); r.shL.position.set(-.2, 3.8, 1.6); sh.add(r.shL); const sl = label(c, 1.4, .26, '방화 셔터', '#b71c1c', '#ffffff', 18); sl.rotation.y = -Math.PI / 2; sl.position.set(-.08, 3.85, 0); sh.add(sl); obj('shutter', sh, [14.8, -4.5], '방화 셔터', 1.6);
    /* 자판기 */
    const vd = new THREE.Group(); vd.position.set(15.55, 0, -.6); vd.rotation.y = -Math.PI / 2; P.add(vd); vd.add(at(box(1.0, 1.9, .7, M(0xb71c1c, { r: .5 })), 0, .95, 0)); vd.add(at(box(.72, .95, .02, M(0x1a1a1a, { r: .2 })), -.08, 1.3, .36)); for (let i = 0; i < 8; i++) vd.add(at(box(.08, .06, .02, M(0x999999)), .4, .9 + i * .1, .36)); vd.add(at(box(.6, .16, .04, M(0x111111)), -.08, .3, .36)); col(15.5, -.6, .6); obj('vend', vd, [14.4, -.6], '음료 자판기', 1.6);
    /* 직원 전용 문 */
    const sd = new THREE.Group(); sd.position.set(15.95, 0, 2.5); P.add(sd); sd.add(at(box(.08, 2.25, 1.08, M(0x546e7a, { r: .5, m: .4 })), 0, 1.125, 0)); sd.add(at(box(.1, 2.35, .08, M(0x37474f)), -.02, 1.17, .58)); sd.add(at(box(.1, 2.35, .08, M(0x37474f)), -.02, 1.17, -.58)); sd.add(at(box(.06, .06, .3, M(0xcfd8dc, { m: .8 })), -.06, 1.05, -.35));
    sd.add(at(box(.06, .22, .14, M(0x263238)), -.06, 1.3, .75)); r.sLed = at(sph(.025, M(0x330000, { e: 0xff1744, ei: 1 }), 8), -.1, 1.38, .75); sd.add(r.sLed); const sdl = label(c, 1.3, .3, '수하물 처리장 · 직원 전용', '#ffca28', '#263238', 13); sdl.rotation.y = -Math.PI / 2; sdl.position.set(-.07, 2.5, 0); sd.add(sdl);
    obj('staffdoor', sd, [14.7, 2.5], '직원 전용 문', 1.5);
    /* 직원 보관함 */
    const lk = lockerModel(c); lk.g.position.set(15.7, 0, 4.4); P.add(lk.g); r.lkDoor = lk.door; col(15.7, 4.4, .5); obj('locker', lk.g, [14.6, 4.4], '직원 보관함', 1.5);
    /* 멈춘 에스컬레이터 + 2층 전망대(공사 중) */
    const es = escalatorModel(c); es.position.set(5, 0, 7.9); S.add(es); for (let x = 5.6; x <= 10.7; x += 1) col(x, 7.9, .7);
    S.add(at(box(5, .3, 2.8, M(0x9e9a92, { r: .85 })), 13.5, 4.35, 7.6)); S.add(at(box(5, .9, .06, M(0x9fb6cc, { r: .1, t: true, op: .25 })), 13.5, 4.95, 6.2)); S.add(at(box(5, .06, .08, M(0x777d84, { m: .6 })), 13.5, 5.42, 6.2));
    for (const x of [11.3, 15.6]) { S.add(at(cyl(.14, .14, 4.2, M(0x8e897f), 10), x, 2.1, 6.4)); col(x, 6.4, .22); }
    const tarp = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 2.6), M(0xdfe6ea, { r: .9, t: true, op: .55, side: THREE.DoubleSide })); tarp.position.set(13.5, 6.1, 6.25); S.add(tarp); const ul = label(c, 2.6, .4, '전망대 · 공사 중 ✖', '#ffca28', '#212121', 18); ul.position.set(13.5, 5.95, 6.15); S.add(ul);
    const esG = new THREE.Group(); esG.position.set(8, 0, 7.6); esG.add(at(hitBox(c, 5, 3, 1.2), 0, 1.5, .3)); P.add(esG); obj('escal', esG, [8, 6.0], '멈춘 에스컬레이터', 1.8);
    /* 옛 수하물 컨베이어 */
    const ca = carouselModel(c); ca.position.set(6.5, 0, .8); P.add(ca); for (const x of [5.0, 6.5, 8.0]) col(x, .8, 1.15); obj('carousel', ca, [6.5, 2.75], '옛 수하물 컨베이어', 1.9);
    /* 띠그래프 전시판 */
    const sp = new THREE.Group(); sp.position.set(3.6, 0, 4.6); P.add(sp); const spm = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .9), M(0xffffff, { r: .8, map: c.ctex(340, 190, (q, w, h) => { q.fillStyle = '#fafafa'; q.fillRect(0, 0, w, h); TXT(q, '1975년 8월 국제선 승객의 목적지', w / 2, 24, 17, '#263238'); TXT(q, '모두 1,600명', w / 2, 48, 15, '#d84315'); let x = 20; for (const [n, k, col] of STRIP) { q.fillStyle = col; q.fillRect(x, 70, k * 15, 46); q.strokeStyle = '#37474f'; q.strokeRect(x, 70, k * 15, 46); x += k * 15; } q.fillStyle = 'rgba(141,110,99,.6)'; q.beginPath(); q.ellipse(20 + 16 * 15 + 22, 96, 24, 16, 0, 0, 7); q.fill(); for (let i = 0; i <= 20; i++) { q.fillStyle = '#37474f'; q.fillRect(20 + i * 15, 122, 1, 8); } }) }));
    spm.position.set(0, 1.45, -.02); spm.rotation.y = Math.PI; sp.add(spm); sp.add(at(box(1.7, 1.0, .04, M(0x37474f)), 0, 1.45, .01)); for (const k of [-1, 1]) sp.add(at(box(.05, 1.0, .05, M(0x263238)), k * .75, .5, .02)); col(3.6, 4.6, .45); obj('strip', sp, [3.6, 3.15], '띠그래프 전시판', 1.6);
    /* 천 덮인 입간판(행사 예고) */
    const ez = new THREE.Group(); ez.position.set(12.4, 0, -1.6); ez.rotation.y = Math.PI / 2 + .3; P.add(ez); const cl = hexa(c, { nnp: [-.55, 0, .3], nnn: [-.55, 0, -.3], npp: [-.42, 1.5, .07], npn: [-.42, 1.5, -.07], pnp: [.55, 0, .3], pnn: [.55, 0, -.3], ppp: [.42, 1.5, .07], ppn: [.42, 1.5, -.07] }, M(0x6f7a72, { r: .95 })); ez.add(cl); for (const k of [-1, 1]) { const rp = at(box(1.12, .03, .03, M(0xc8b27a)), 0, .5 + (k + 1) * .4, 0); rp.scale.z = 1; ez.add(rp); } const eb = label(c, .7, .14, '…대작전', '#fff8e1', '#c62828', 13); eb.position.set(0, .12, .315); eb.rotation.x = -.18; ez.add(eb); col(12.4, -1.6, .55); obj('easel', ez, [12.4, -.3], '천 덮인 입간판', 1.5);
    /* 매달린 구름새호 모형, 박물관 현수막 */
    const mp = miniPlane(c); mp.position.set(-4, 6.3, 1.5); mp.rotation.set(.08, .6, -.12); S.add(mp); for (const [x, z] of [[-4.6, 1.0], [-3.4, 2.0]]) S.add(rod(c, [x, 6.4, z], [x, arcY(x, -4) - .05, z], .006, M(0x888888), 4));
    const bn = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 1.1), M(0xffffff, { r: .9, side: THREE.DoubleSide, map: c.ctex(512, 122, (q, w, h) => { q.fillStyle = '#1f5fa8'; q.fillRect(0, 0, w, h); q.fillStyle = '#ffd54f'; q.fillRect(0, h - 14, w, 6); TXT(q, '하늘길 항공 박물관 · 내일 문을 열어요!', w / 2, h / 2 - 6, 30, '#ffffff'); }) })); bn.position.set(9.4, 6.2, 1.0); bn.rotation.y = Math.PI / 2; S.add(bn); S.add(rod(c, [9.4, 6.75, -1.2], [9.4, 6.75, 3.2], .02, M(0x5d4037), 6));
    /* 천장 둥근 등(꺼짐), 비상등 */
    for (const xc of VXS) for (const z of [-4, 4]) { S.add(rod(c, [xc, 5.4, z], [xc, arcY(xc, xc) - .02, z], .01, M(0x333333), 4)); const lp = new THREE.Mesh(new THREE.SphereGeometry(.45, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), M(0x3b3f46, { r: .5, m: .4, side: THREE.DoubleSide })); lp.position.set(xc, 5.0, z); S.add(lp); S.add(at(sph(.2, M(0x5a5e66, { r: .3 }), 10), xc, 5.0, z)); }
    for (const [x, y, z, ry] of [[15.9, 3.4, -2.6, -Math.PI / 2], [15.9, 2.9, 1.4, -Math.PI / 2], [-15.9, 3.2, -8.0, Math.PI / 2], [0, 3.1, 8.95, Math.PI]]) { const e = label(c, .62, .22, '🏃 비상구', '#2e7d32', '#ffffff', 16); e.position.set(x, y, z); e.rotation.y = ry; S.add(e); }
    for (const [x, y, z, col2, I, D] of [[14.3, 3.4, -3.0, 0xfff1d6, 7, 10], [GATE_X, 3.3, -7.4, 0xdfe8ff, 6, 9], [-13.4, 4.4, -.5, 0xfff3dc, 6, 9], [14.6, 3.2, 3.6, 0xfff1d6, 6, 8]]) { const L = new THREE.PointLight(col2, I, D, 1.4); L.position.set(x, y, z); P.add(L); const s = sprite(c, glowTex(c, '255,244,214'), .7, .7); s.position.set(x > 0 ? 15.85 : x < -10 ? -15.85 : x, y + .3, x > 0 || x < -10 ? z : -8.85); P.add(s); }
    /* 화분(시든 야자) */
    for (const [x, z] of [[-15.3, 8.3], [15.2, -8.2], [-1.6, -8.2]]) { S.add(at(cyl(.32, .26, .55, M(0x8d6e63, { r: .7 }), 12), x, .27, z)); for (let i = 0; i < 5; i++) { const lf = at(box(.06, .02, .7, M(0x6d6a3a, { r: .9 })), x, .7, z); lf.rotation.set(-.5, i * 1.25, 0); lf.translateZ(.25); S.add(lf); } col(x, z, .4); }
    /* 창밖 확인용(북쪽 유리) */
    const wn = new THREE.Group(); wn.position.set(-2.0, 0, -8.9); wn.add(at(hitBox(c, 3, 3, .1), 0, 2, 0)); P.add(wn); obj('window', wn, [-2.0, -7.6], '북쪽 큰 유리창', 2.0);
    /* 날아가는 그림자(회색 새) */
    const bird = parrotModel(c, 1.7); bird.g.visible = false; P.add(bird.g); r.bird = bird;
    /* 박물관 준비 중: 프로펠러 전시, 1975 기장 제복 유리 상자 */
    const pr = new THREE.Group(); pr.position.set(-1.6, 0, -1.8); P.add(pr); pr.add(at(box(1.0, .5, 1.0, M(0x37474f, { r: .6 })), 0, .25, 0)); pr.add(at(cyl(.06, .06, 1.3, M(0x90a4ae, { m: .7 }), 8), 0, 1.15, 0)); const hub = new THREE.Group(); hub.position.set(0, 1.85, .1); pr.add(hub); hub.add(at(new THREE.Mesh(new THREE.ConeGeometry(.2, .45, 14), M(0xd32f2f, { r: .4, m: .3 })), 0, 0, .2)); hub.children[0].rotation.x = Math.PI / 2;
    for (let b = 0; b < 3; b++) { const bl = new THREE.Group(); bl.rotation.z = b * Math.PI * 2 / 3 + .3; hub.add(bl); const bb = at(box(.2, 1.15, .05, M(0x1b1b1b, { r: .5 })), 0, .66, 0); bb.rotation.y = .3; bl.add(bb); bl.add(at(box(.2, .14, .055, M(0xffc107, { r: .5 })), 0, 1.18, 0)); }
    const prl = label(c, 1.0, .22, '구름새호 프로펠러', '#263238', '#ffffff', 15); prl.position.set(0, .35, .51); pr.add(prl); col(-1.6, -1.8, .7);
    const un = new THREE.Group(); un.position.set(-8.6, 0, 2.6); un.rotation.y = Math.PI / 2; P.add(un); un.add(at(box(1.0, .4, .8, M(0x4e342e, { r: .6 })), 0, .2, 0)); const cap = person(c, { top: 0x1a2a4a, bot: 0x1a2a4a, skin: 0xd7ccc8, hair: 0xd7ccc8, shoe: 0x111111, cap: 0x1a2a4a, buttons: true }); cap.g.position.y = .4; cap.g.scale.setScalar(.95); un.add(cap.g);
    un.add(at(box(.98, 2.0, .78, M(0xcfe3ef, { r: .05, t: true, op: .16 })), 0, 1.4, 0)); un.add(at(box(1.0, .05, .8, M(0x4e342e)), 0, 2.42, 0)); const unl = label(c, .9, .2, '1975 기장 제복', '#fff8e1', '#4e342e', 15); unl.position.set(0, .3, .41); un.add(unl); col(-8.6, 2.6, .6); obj('uniform', un, [-7.2, 2.6], '기장 제복 유리 상자', 1.7);
    for (const [x, y, z, I, D] of [[-13.4, 3.0, 8.4, 4, 6], [8.6, 3.4, 8.3, 4, 7], [-6, 4.6, 1.5, 4, 9]]) { const L = new THREE.PointLight(0xffe7c2, I, D, 1.5); L.position.set(x, y, z); P.add(L); }
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    pass(a, sel) { if (sel) { a.wrongItem(); return; }
      if (!a.flag('gotPass')) { a.setFlag('gotPass'); a.done('pass'); a.give('pass', '크레파스로 그린 탑승권이에요!'); setTimeout(() => a.look('🎫 크레파스 탑승권', passSVG() + '<p class="small">“승객: 구름이”… 이런 이름의 승객이 있었을까요? 0편, 0번 탑승구, 00:00 — 모두 0이에요.</p>', 'pass'), 1300); return; }
      a.toast('바닥엔 이제 아무것도 없어요.', 1400); },
    board(a, sel) { if (sel && sel !== 'pass') { a.wrongItem(); return; } a.done('board'); a.look('🛫 출발 안내판', boardHTML() + '<p class="small">정전인데… 안내판만 혼자 켜져 있어요. 맨 아래 줄 글자판이 가끔 저절로 타다닥 넘어가요.</p>', 'board'); },
    mural(a, sel) { if (sel && sel !== 'pass') { a.wrongItem(); return; } a.done('mural'); a.look('🗺️ 세계 지도 벽화 — 구름새 항공 하늘길(1975)', `<p>서울에서 여러 도시로 뻗은 점선 하늘길이 그려진 커다란 벽화예요. 아시아·오세아니아 부분을 가까이에서 보면:</p>${mapSVG()}<p class="small">가로선(위선)은 위도, 세로선(경선)은 경도를 나타내요. 빨간 선이 적도예요.</p>`, 'mural'); },
    gatepanel(a, sel) { if (sel && sel !== 'pass') { a.wrongItem(); return; } a.done('gatepanel'); a.look('🧭 탑승 수속 안내판', gatePanelHTML(), 'gatepanel'); },
    exhibit(a, sel) { if (sel) { a.wrongItem(); return; } a.done('exhibit'); a.look('📜 구름새호 이야기', exhibitHTML(), 'exhibit'); },
    seats(a, sel) { if (sel) { a.wrongItem(); return; } a.done('seats'); a.look('🪑 대기 의자', '<p>주황색 의자 위에 <b>회색 깃털</b> 몇 개와 <b>땅콩 껍데기</b>가 흩어져 있어요. 그중 하나는 새빨간 깃털이에요.</p><p class="small">누가 여기 앉아 땅콩을 까먹었을까요? 껍데기에는 콕콕 쪼은 자국이 나 있어요.</p>', 'seats'); },
    gate0(a, sel) {
      if (a.flag('gate')) { a.toast('탑승교를 따라 구름새호로!', 1300); a.goRoom(1); return; }
      if (sel !== 'pass') { if (sel) { a.wrongItem(); return; } a.toast(a.has('pass') ? '개찰기에 탑승권 넣는 곳이 있어요. 소지품에서 <b>탑승권</b>을 골라 대 봐요.' : '유리문이 굳게 닫혀 있어요. 개찰기 옆에 “탑승권을 대세요”라고 쓰여 있어요.', 2400); return; }
      a.lock({ type: 'order', title: '🛫 탑승구 0 — 내리는 공항을 차례대로', intro: '<p>탑승권을 대자 개찰기 화면이 켜졌어요. “구름새호 0편이 차례로 내리는 공항 세 곳을 고르세요.” (탑승 수속 안내판의 위도·경도를 세계 지도에서 찾아요)</p>',
        items: [{ k: 'hongkong', n: '홍콩', e: '🏙️' }, { k: 'manila', n: '마닐라', e: '🌴' }, { k: 'perth', n: '퍼스', e: '🦘' }, { k: 'darwin', n: '다윈', e: '🐊' }, { k: 'singapore', n: '싱가포르', e: '🦁' }, { k: 'guam', n: '괌', e: '🏝️' }, { k: 'sydney', n: '시드니', e: '🎶' }], order: ['manila', 'darwin', 'sydney'],
        ok: '삐빅! 탑승 확인. 유리문이 스르르 열려요!', onSolve: () => { a.setFlag('gate'); a.done('gate0'); a.take('pass'); setTimeout(() => { a.toast('탑승교를 따라 구름새호 안으로!', 1600); a.goRoom(1); }, 1700); } }); },
    window(a, sel) { if (sel) { a.wrongItem(); return; } a.done('window'); a.look('🪟 북쪽 큰 유리창', '<p>비바람이 몰아치는 활주장이에요. 0번 탑승구에 <b>낡은 프로펠러 비행기</b>가 탑승교에 붙어 있어요. 꼬리 날개에 구름 무늬와 ‘구름새’ 글씨!</p><p class="small">멀리 새 터미널은 불이 환하고, 관제탑 꼭대기 불빛이 초록·하양으로 빙글빙글 돌아요. 번개가 칠 때마다 비행기가 번쩍 드러나요.</p>', 'window'); },
    curtain(a, sel) { if (sel) { a.wrongItem(); return; } a.done('curtain'); a.look('🧳 벨트 끝 고무 커튼', '<p>수속 카운터 뒤 벨트가 벽 속 <b>고무 커튼</b> 너머로 이어져요. 가방이 이 길로 <b>수하물 처리장</b>까지 간대요.</p><p>커튼 틈에 <b>회색 깃털</b> 하나가 끼어 있어요. 무언가가 이리로 쏙 들어간 걸까요? 사람이 지나가기엔 너무 좁아요.</p>', 'curtain'); },
    easel(a, sel) { if (sel) { a.wrongItem(); return; } a.look('🪧 천 덮인 입간판', '<p>무거운 천이 덮여 있어요. 천 아래로 빨간 글씨 끝부분만 살짝 보여요: “… <b>대작전</b> (내일 오전 10시)”</p><p class="small">천은 끈으로 꽁꽁 묶여 있어서 벗길 수 없어요.</p>', 'easel'); },
    shutter(a, sel) { if (sel) { a.wrongItem(); return; } a.toast('방화 셔터가 꽉 내려와 있어요. 비상 버튼도 정전이라 안 돼요. 다른 길을 찾아야 해요.', 2400); },
    strip(a, sel) { if (sel) { a.wrongItem(); return; } a.done('strip'); a.look('📊 띠그래프 전시판', stripSVG() + '<p class="small">띠 아래 눈금은 모두 20칸이에요. 띠그래프는 전체에 대한 각 부분의 비율을 띠 모양으로 나타낸 그래프예요.</p>', 'strip'); },
    locker(a, sel) {
      if (a.flag('locker')) { a.toast('보관함은 비어 있어요.', 1400); return; }
      if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'number', title: '🔐 직원 보관함 7', intro: '<p>번호 자물쇠가 달린 직원 보관함이에요. 문에 작은 글씨: “관장님 메모를 보세요.”</p>', answer: '240', max: 6, placeholder: '번호 입력',
        wrong: v => { const n = parseInt(String(v).replace(/[^0-9]/g, ''), 10); const T = { 15: '15는 시드니의 백분율이에요. 시드니로 떠난 승객 ‘수’를 구해요.', 3: '3은 시드니 칸의 눈금 수예요. 눈금 한 칸이 몇 %인지부터!', 560: '560명은 도쿄(35 %)로 간 승객이에요.', 400: '400명은 홍콩(25 %)이에요.', 320: '320명은 마닐라(20 %)예요.', 80: '80명은 기타(5 %)예요.', 1600: '1,600명은 국제선 승객 모두예요.', 160: '160명은 10 %예요. 시드니는 몇 %일까요?', 24: '1,600 × 15 %는 1,600 × 15/100이에요. 1.5 %가 아니에요.', 2400: '1,600의 15 %는 1,600보다 작아야 해요.' }; return T[n] || '띠그래프에서 시드니의 백분율을 구하고, 1,600명에 곱해요.'; },
        ok: '철컥! 보관함이 열렸어요.', onSolve: () => { a.setFlag('locker'); a.done('locker'); a.give('staffCard', '‘수하물 처리장 · 직원 전용’ 카드예요!'); setTimeout(() => a.give('tie', '케이블 타이 한 묶음도 있어요.'), 1500); setTimeout(() => { a.give('mapA', '‘체험 통 길 지도 ①’이라고 쓰인 종이 조각!'); }, 3000); setTimeout(() => a.look('🧩 길 지도 조각 ①', routeSVG([1, 0, 0]) + '<p class="small">출발점이 그려진 왼쪽 조각이에요. 나머지 조각은 어디 있을까요?</p>', 'mapA'), 4300); } }); },
    staffdoor(a, sel) {
      if (sel === 'staffCard') { a.take('staffCard'); a.setFlag('staffIn'); a.done('staffdoor'); a.toast('삑! 초록불. 직원 통로를 따라 수하물 처리장으로…', 1800); setTimeout(() => a.goRoom(2), 1400); return; }
      if (sel) { a.wrongItem(); return; } a.toast('카드 리더기에 빨간불. “직원 카드를 대세요.”', 1800); },
    carousel(a) { a.look('🧳 옛 수하물 컨베이어', '<p>멈춰 선 옛 <b>3번</b> 수하물 컨베이어예요. 주인 잃은 가방 두 개가 그대로 놓여 있어요.</p><p class="small">안내판: “도착 수하물은 새 터미널 <b>3번 벨트</b>에서 찾으세요.”</p>', 'carousel'); },
    phone(a) { a.look('☎️ 공중전화', '<p>수화기를 들자 지지직… 옛날 녹음이 흘러나와요. “구름새 항공을 이용해 주셔서 감사합니다…”</p><p class="small">전화기 옆에 작은 스티커: “행사 소품 — 만지지 마세요 🙏”</p>', 'phone'); },
    kiddie(a) { a.toast('동전 넣는 어린이 비행기예요. 100원짜리가 없네요.', 1800); },
    uniform(a, sel) { if (sel) { a.wrongItem(); return; } a.done('uniform'); a.look('🧑‍✈️ 1975 기장 제복', '<p>유리 상자 속에 남색 기장 제복과 모자가 걸려 있어요. 가슴에 은빛 날개 배지와 이름표: <b>윤바람</b>.</p><p class="small">설명판: “구름새호 0편 기장이 입던 옷. 박물관 명예 관장님이 직접 기증하셨어요.”</p>', 'uniform'); },
    escal(a) { a.toast('에스컬레이터는 멈춰 있고 위층 전망대는 “공사 중”이에요. 올라갈 수 없어요.', 2200); },
    vend(a) { a.toast('자판기는 정전이라 꺼져 있어요. 꼬르륵…', 1600); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(0); if (!r || !r.P) return; const C = r.camR; const S = a.S || {};
    const live = !!(S.started && !S.won && S.room === 0); if (live && !r.live) r.enterT = tt; r.live = live;
    stormUpdate(r.storm, C, tt, r, a, r.hemi, .55, 1.6); rainUpdate(r.rain, tt); r.rainTex.offset.y = (tt * .07) % 1;
    const xr = r.ext.userData.refs; planeUpdate(xr.plane, tt); towerUpdate(xr.tower, tt); if (xr.plane) xr.plane.props.forEach((p, i) => p.rotation.z = .4 + i * .3 + Math.sin(tt * .7 + i) * .04);
    r.passM.visible = r.passG.visible = !a.flag('gotPass'); r.passG.material.opacity = .25 + .25 * Math.sin(tt * 3);
    r.shL.material.opacity = .4 + .5 * Math.max(0, Math.sin(tt * 5));
    /* 문·보관함 */
    r.gA = (r.gA || 0) + ((a.flag('gate') ? 1 : 0) - (r.gA || 0)) * Math.min(1, dt * 2); r.gDoors.forEach((d, i) => d.position.x = (i ? 1 : -1) * (.5 + .95 * r.gA)); r.gLed.material.emissive.setHex(a.flag('gate') ? 0x00e676 : 0xff1744);
    r.lA = (r.lA || 0) + ((a.flag('locker') ? 1 : 0) - (r.lA || 0)) * Math.min(1, dt * 3); r.lkDoor.rotation.y = -1.7 * r.lA; r.sLed.material.emissive.setHex(a.flag('staffIn') ? 0x00e676 : 0xff1744);
    /* 출발 안내판: 맨 아래 줄이 가끔 타다닥 */
    const fp = tt % 17; const mode = fp > 15.6 && fp < 16.5 ? 1 : (fp > 16.5 && fp < 16.8 ? 2 : 0); if (r.boardM.material.map !== r.boardT[mode]) { r.boardM.material.map = r.boardT[mode]; if (mode === 1 && live) for (let k = 0; k < 6; k++) setTimeout(() => a.beep(1400 + k * 37, .02, 'square', .02), k * 120); }
    r.bL.intensity = mode === 2 ? .6 : 3;
    if (!live) return;
    const e = tt - r.enterT, modal = modalOn();
    /* 유령 방송 */
    const BC = ['📢 지지직… “구름새호… <b>0편</b>… 탑승을… 시작합니다…”', '📢 “…승객 <b>구름이</b>… 0번 탑승구로… 오십시오…” 지지직…', '📢 “…구름아… <b>착하지</b>…” 어린아이 목소리 같기도 해요…', '📢 “…0편은… 오늘 밤… <b>떠나지 않습니다</b>…” 지지직—'];
    if (r.bcN === undefined) r.bcN = 0; const due = 6.5 + r.bcN * 46; if (e > due && !modal) { const k = r.bcN % BC.length; r.bcN++; a.beep(784, .22, 'sine', .05); setTimeout(() => a.beep(659, .22, 'sine', .05), 250); setTimeout(() => a.beep(523, .3, 'sine', .05), 500); setTimeout(() => a.beep(110, .5, 'sawtooth', .015), 800); setTimeout(() => a.toast(BC[k], 3400), 700); }
    /* 회색 새가 둥근 지붕 아래를 가로질러 고무 커튼 속으로 */
    const bd = r.bird; if (r.flyT === undefined && e > 12 && !modal && (!r.lastFly || tt - r.lastFly > 70)) { r.flyT = tt; r.lastFly = tt; if (!r.sawToast) { r.sawToast = 1; setTimeout(() => a.toast('푸드덕! 회색 무언가가 둥근 지붕 아래를 휙 가로질러 <b>수속 카운터 뒤 고무 커튼</b> 속으로 쏙 사라졌어요!', 3200), 2600); } }
    if (r.flyT !== undefined) { if (!r.path) r.path = new a.THREE.CatmullRomCurve3([[15, 7.6, -1.5], [8, 8.4, 1.2], [0, 7.9, 3.0], [-6.5, 6.2, 5.6], [-10.8, 2.8, 7.6], [-12.6, 1.15, 8.95]].map(p => new a.THREE.Vector3(...p)));
      const u = (tt - r.flyT) / 5.2; if (u >= 1) { bd.g.visible = false; r.flyT = undefined; } else { bd.g.visible = true; const p = r.path.getPointAt(u), q = r.path.getPointAt(Math.min(1, u + .01)); bd.g.position.copy(p); bd.g.lookAt(q); const f = .5 + .5 * Math.sin(tt * 22); bd.wings.forEach((w, i) => w.rotation.z = (i ? -1 : 1) * (.2 + 1.1 * f)); if (Math.sin(tt * 22) > .97 && Math.random() < .3) a.beep(170, .04, 'triangle', .02); } }
  },
};
/* ===================== 방 2: 구름새호 객실 (코 = −z. 비행기 기준 (x, y, z) → 객실 (−x, y, −z)) ===================== */
const RZ = i => -ROW_Z(i);                      // 객실 방에서 i번째 줄(0부터)의 z
function bulkheadGeo(c, hole) { const { THREE } = c; const R = CAB_R, cy = PAX, hx = Math.sqrt(R * R - cy * cy), a0 = Math.atan2(-cy, hx); const s = new THREE.Shape(); s.moveTo(-hx, 0); s.lineTo(hx, 0); s.absarc(0, cy, R, a0, Math.PI - a0, false); s.lineTo(-hx, 0);
  if (hole) { const h = new THREE.Path(); h.moveTo(hole[0], hole[2]); h.lineTo(hole[1], hole[2]); h.lineTo(hole[1], hole[3]); h.lineTo(hole[0], hole[3]); h.lineTo(hole[0], hole[2]); s.holes.push(h); } return new THREE.ShapeGeometry(s, 24); }
/* 좌석 하나(−z를 봐요) */
function cabinSeat(c, g, x, z, fab, o = {}) { const { M, box, at } = c; const s = new c.THREE.Group(); s.position.set(x, 0, z); g.add(s); const dk = M(0x3a3a3a, { r: .6 }), cr = M(0xa9adb2, { r: .35, m: .7 }), wh = M(0xece8dc, { r: .8 });
  s.add(at(box(.46, .13, .46, fab), 0, .42, -.02)); const bk = at(box(.46, .64, .1, fab), 0, .8, .22); bk.rotation.x = -.1; s.add(bk); const hd = at(box(.4, .17, .11, wh), 0, 1.04, .245); hd.rotation.x = -.1; s.add(hd);
  s.add(at(box(.38, .24, .02, o.tray ? M(0x8d9298, { r: .5 }) : M(0xc9c4b6, { r: .6 })), 0, .82, .285)); s.add(at(box(.36, .2, .025, M(0x4a3a2a, { r: .8 })), 0, .55, .29));
  for (const k of [-1, 1]) { s.add(at(box(.05, .07, .42, dk), k * .25, .62, .02)); s.add(at(box(.04, .38, .04, cr), k * .18, .19, -.12)); } return s; }
/* 조종실 계기판 그림 */
function gaugeTex(c) { return c.ctex(512, 140, (g, w, h) => { g.fillStyle = '#20252b'; g.fillRect(0, 0, w, h); SEED = 2771; for (let i = 0; i < 12; i++) { const x = 30 + i * 41, y = i % 2 ? 46 : 96, r = 17; g.fillStyle = '#0b0d10'; g.beginPath(); g.arc(x, y, r + 3, 0, 7); g.fill(); g.fillStyle = '#1a1f24'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = '#e8e2c8'; g.lineWidth = 1.2; for (let k = 0; k < 10; k++) { const a = k / 10 * 6.28; g.beginPath(); g.moveTo(x + Math.cos(a) * r * .75, y + Math.sin(a) * r * .75); g.lineTo(x + Math.cos(a) * r * .92, y + Math.sin(a) * r * .92); g.stroke(); } const a = rr() * 6.28; g.strokeStyle = '#ffcc66'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8); g.stroke(); }
  g.fillStyle = '#3a6ea5'; g.beginPath(); g.arc(w / 2, 70, 30, Math.PI, 0); g.fill(); g.fillStyle = '#8d5a2b'; g.beginPath(); g.arc(w / 2, 70, 30, 0, Math.PI); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(w / 2 - 30, 70); g.lineTo(w / 2 + 30, 70); g.stroke(); }); }
const room2 = {
  id: 'plane', name: '구름새호 객실',
  bounds: { type: 'rect', hw: 1.4, hd: 10.2 },
  start: { x: 0, z: -6.85, yaw: Math.PI },
  bg: 0x0a0d16, exposure: 1.2, models: [], decoys: ['bin3', 'oxy', 'exitrow', 'lav', 'reardoor'],
  intro: '탑승교 끝, 구름새호 안이에요. 낡은 좌석 사이로 비상등만 희미하게… 띵— 안전띠 표시등이 저절로 켜졌다 꺼져요.',
  hints: [
    '<b>12C 좌석</b>(뒤쪽 오른편)의 주머니 속 안내 카드부터 읽어요. 맨 뒤 <b>갤리</b> 왼쪽 벽의 <b>기내식 준비표</b>로 오렌지 주스가 모두 몇 잔인지 구하면 <b>카트</b> 번호예요. 카트 속 달력은 맨 앞 <b>조종실 문</b> 수수께끼의 열쇠예요.',
    '5 1/4 ÷ 3/8 = 21/4 × 8/3 = 14(잔). 달력에서 보름달은 8월 22일이에요. 보름달에서 약 일주일 지나면 왼쪽 반쪽이 빛나는 반달이 되고, 이 달은 자정 무렵 동쪽에서 떠올라요. 조종실 안 <b>기장 가방</b>은 기체마다 쓰이는 곳을 짝지어요.',
    '카트 다이얼 <b>1·4</b>. 조종실 문 <b>하현달</b>. 기장 가방: 산소마스크 → <b>산소</b>, 과자 봉지·비행기 타이어 → <b>질소</b>, 소화기·탄산음료 → <b>이산화 탄소</b>, 비행선·풍선 → <b>헬륨</b>, 광고판 빨간 불빛 → <b>네온</b>. 가방 속 메모를 들고 대합실로 돌아가요.',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; SEED = 2801;
    const r = { P, camR: c.camera }; const S = new THREE.Group();
    r.hemi = new THREE.HemisphereLight(0x8fa3c8, 0x2b2622, .4); P.add(r.hemi); P.add(new THREE.AmbientLight(0x3c4250, .3));
    /* 바깥: 날개·엔진·탑승교·옛 터미널·하늘·비 */
    const X = new THREE.Group(); X.rotation.y = Math.PI; X.position.set(-10, -2, -26.2); P.add(X); r.ext = apron(c, { plane: 'outer', term: true }); X.add(r.ext); const bel = r.ext.getObjectByName('bellows'); if (bel) bel.visible = false;
    r.storm = stormSky(c); P.add(r.storm); r.boltAz = Math.PI;
    r.rain = rainBox(c, -40, 40, -46, 40, -2, 20, 3000, (x, z) => (Math.abs(x) < 2.4 && z > -11.5 && z < 11.5) || (x > -26.6 && x < 6.6 && z < -16.6 && z > -35.8) || (Math.abs(x + 3.4) < 1.7 && z > -17.5 && z < -6), .26); P.add(r.rain);
    /* 객실 벽(창 구멍) — 비행기 기준 좌표로 만들고 통째로 돌려요 */
    const PL = new THREE.Group(); PL.rotation.y = Math.PI; P.add(PL);
    const wA = cabinWallTex(c, true); wA.colorSpace = THREE.NoColorSpace; const wall = new THREE.Mesh((() => { const gg = new THREE.CylinderGeometry(CAB_R, CAB_R, P_L, 64, 1, true); gg.rotateX(Math.PI / 2); return gg; })(), new THREE.MeshStandardMaterial({ map: cabinWallTex(c, false), alphaMap: wA, alphaTest: .5, side: THREE.BackSide, roughness: .8 })); wall.position.set(0, PAX, (P_Z0 + P_Z1) / 2); PL.add(wall);
    /* 조종실 껍데기(좁아지는 원통) + 앞 유리 */
    const ckA = c.ctex(512, 256, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#000'; for (const [u0, u1] of [[.29, .355], [.645, .71]]) g.fillRect(u0 * w, h * .18, (u1 - u0) * w, h * .38); }); ckA.colorSpace = THREE.NoColorSpace;
    const ckm = new THREE.MeshStandardMaterial({ color: 0x9aa0a6, roughness: .7, alphaMap: ckA, alphaTest: .5, side: THREE.BackSide }); const ckg = new THREE.CylinderGeometry(1.38, CAB_R, 2.3, 40, 1, true); ckg.rotateX(Math.PI / 2); const ck = new THREE.Mesh(ckg, ckm); ck.position.set(0, PAX, P_Z1 + 1.15); PL.add(ck);
    const capA = c.ctex(256, 256, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#000'; const R = 1.38; for (const [x0, x1] of [[-.86, -.46], [-.41, -.03], [.03, .41], [.46, .86]]) { const X0 = (x0 / R + 1) / 2 * w, X1 = (x1 / R + 1) / 2 * w, Y0 = (1 - (1.0 / R + 1) / 2) * h, Y1 = (1 - (.45 / R + 1) / 2) * h; g.beginPath(); g.moveTo(X0 + 4, Y0); g.lineTo(X1 - 4, Y0); g.lineTo(X1, Y1); g.lineTo(X0, Y1); g.closePath(); g.fill(); } }); capA.colorSpace = THREE.NoColorSpace;
    const cap = new THREE.Mesh(new THREE.CircleGeometry(1.38, 40), new THREE.MeshStandardMaterial({ color: 0x8e949a, roughness: .7, alphaMap: capA, alphaTest: .5, side: THREE.DoubleSide })); cap.position.set(0, PAX, -10.3); P.add(cap);
    /* 바닥·천장·짐칸 */
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 20.6), M(0xffffff, { r: .95, map: cabinCarpetTex(c, [3, 18]) })); fl.rotation.x = -Math.PI / 2; fl.position.z = .05; S.add(fl); const ai = new THREE.Mesh(new THREE.PlaneGeometry(.5, 12.6), M(0x7a2a24, { r: .95 })); ai.rotation.x = -Math.PI / 2; ai.position.set(0, .004, -.35); S.add(ai);
    const binM = M(0xe9e3d2, { r: .7 }), binD = M(0xd6cfbb, { r: .7 }); for (const k of [-1, 1]) { S.add(at(box(.42, .4, 12.9, binM), k * 1.16, 1.97, -.35)); S.add(at(box(.44, .015, 12.9, M(0xd9d2c0, { r: .8, e: 0x3a342a, ei: 1 })), k * 1.16, 1.762, -.35)); for (let i = 0; i <= 14; i++) S.add(at(box(.02, .34, .02, M(0xa39a84)), k * .945, 1.97, RZ(0) - .44 + i * .88)); S.add(at(box(.02, .05, 12.9, binD), k * .94, 2.1, -.35)); }
    S.add(at(box(1.9, .04, 12.9, M(0xf1ecdf, { r: .8 })), 0, 2.27, -.35)); for (const k of [-1, 1]) S.add(at(box(.05, .03, 12.9, M(0xfff1cf, { e: 0xffd890, ei: .5 })), k * .88, 2.24, -.35));
    for (let i = 0; i < 14; i++) for (const k of [-1, 1]) { S.add(at(box(.36, .03, .2, M(0xcfc8b4, { r: .6 })), k * .8, 1.76, RZ(i) - .1)); }
    /* 좌석 14줄(2+2) */
    const fab = M(0xffffff, { r: .9, map: seatTex(c) }), fab2 = M(0xffffff, { r: .9, map: seatTex(c), color: 0xd6b48a });
    for (let i = 0; i < 14; i++) { const z = RZ(i); for (const x of [-1.3, -.8, .8, 1.3]) cabinSeat(c, S, x, z, (i + (x > 0 ? 1 : 0)) % 5 === 2 ? fab2 : fab, { tray: i === 10 && x === .8 }); col(-1.0, z, .45); col(1.0, z, .45);
      const rn = label(c, .16, .1, String(i + 1), '#ece8dc', '#333', 14); rn.position.set(-.948, 1.86, z); rn.rotation.y = Math.PI / 2; S.add(rn); const rn2 = rn.clone(); rn2.position.x = .948; rn2.rotation.y = -Math.PI / 2; S.add(rn2); }
    /* 앞 칸막이(조종실 문) */
    const bh = new THREE.Mesh(bulkheadGeo(c, [-.37, .37, .02, 1.95]), M(0xd8d1bf, { r: .75, side: THREE.DoubleSide })); bh.position.z = -7.95; S.add(bh); col(-.97, -7.95, .55); col(.97, -7.95, .55);
    const cdG = new THREE.Group(); cdG.position.set(0, 0, -7.93); P.add(cdG); r.cDoor = new THREE.Group(); cdG.add(r.cDoor); r.cDoor.add(at(box(.74, 1.93, .05, M(0x8d6e63, { r: .6 })), 0, .965, 0)); r.cDoor.add(at(box(.05, .2, .06, M(0xd4af37, { m: .8, r: .3 })), .26, 1.0, .04));
    const pad = screen(c, .26, .16, 128, 80, (q, w, h) => { q.fillStyle = '#0b1a10'; q.fillRect(0, 0, w, h); TXT(q, '조종실 🔒', w / 2, 24, 18, '#7fffb0'); TXT(q, '수수께끼 암호', w / 2, 56, 15, '#7fffb0'); }); pad.position.set(0, 1.45, .035); r.cDoor.add(pad); r.ckOpen = false; col({ valueOf: () => r.ckOpen ? 999 : 0 }, -7.9, .3);
    const cds = label(c, .9, .2, '조종실 · 승무원 외 출입 금지', '#5d4037', '#fff8e1', 13); cds.position.set(0, 2.08, .02); cdG.add(cds); obj('cockpit', cdG, [0, -7.1], '조종실 문', 1.5);
    /* 앞 왼쪽 문(탑승교) */
    const dG = new THREE.Group(); dG.position.set(-1.42, 0, -7.3); P.add(dG); dG.add(at(box(.08, 1.98, .08, M(0x9aa0a6, { m: .5 })), -.15, .99, -.47)); dG.add(at(box(.08, 1.98, .08, M(0x9aa0a6, { m: .5 })), -.15, .99, .47)); dG.add(at(box(.1, .08, 1.0, M(0x9aa0a6, { m: .5 })), -.15, 1.95, 0));
    const tun = new THREE.Group(); tun.position.set(-2.6, 0, -7.3); S.add(tun); const tm = M(0x5a5f66, { r: .8, side: THREE.DoubleSide }); tun.add(at(box(1.9, .05, 2.1, M(0x3c4046, { r: .9 })), 0, -.02, 0)); tun.add(at(box(1.9, .05, 2.1, tm), 0, 2.25, 0)); tun.add(at(box(1.9, 2.3, .05, tm), 0, 1.12, -1.05)); tun.add(at(box(1.9, 2.3, .05, tm), 0, 1.12, 1.05)); tun.add(at(box(.05, 2.3, 2.1, M(0x2b3a4a, { r: .4 })), -.95, 1.12, 0));
    const tl = label(c, .9, .22, '← 대합실', '#0b2340', '#ffe082', 15); tl.position.set(-.9, 1.7, .0); tl.rotation.y = Math.PI / 2; tun.add(tl); { const L = new THREE.PointLight(0xdfe8ff, 2.5, 4, 1.5); L.position.set(-2.8, 1.9, -7.3); P.add(L); }
    dG.add(at(hitBox(c, .2, 1.8, .9), -.15, .9, 0)); obj('door2', dG, [-.45, -7.05], '탑승교 문(대합실로)', 1.5);
    /* 앞 오른쪽 수납장, 비상구 표시 */
    S.add(at(box(.6, 1.9, .9, M(0xd6cfbb, { r: .7 })), 1.15, .95, -7.35)); for (const [z, ry] of [[-7.9, 0], [9.86, Math.PI]]) { const e = label(c, .5, .16, '🏃 비상구', '#2e7d32', '#ffffff', 14); e.position.set(.62, 2.12, z + (ry ? -.02 : .03)); e.rotation.y = ry; S.add(e); }
    /* 12C 좌석(깃털·땅콩 껍데기·안내 카드) */
    const sc = new THREE.Group(); sc.position.set(.8, 0, RZ(11)); P.add(sc); const fe = featherTex(c); const f1 = new THREE.Mesh(new THREE.PlaneGeometry(.08, .19), M(0xffffff, { r: .8, map: fe, side: THREE.DoubleSide })); f1.rotation.set(-Math.PI / 2, 0, .6); f1.position.set(-.05, .495, -.05); sc.add(f1);
    for (let i = 0; i < 5; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(.03, 8, 6), M(0xc9a26b, { r: .8 })); s.scale.set(1, .55, 1.6); s.position.set(-.15 + i * .07, .5, .05 - (i % 2) * .08); sc.add(s); }
    const card = new THREE.Mesh(new THREE.PlaneGeometry(.2, .14), new THREE.MeshBasicMaterial({ color: 0xfff8e1 })); card.position.set(0, .66, -.57); card.rotation.y = Math.PI; sc.add(card); const ctg = label(c, .14, .06, '12C', '#1f5fa8', '#ffffff', 12); ctg.position.set(0, 1.12, .27); sc.add(ctg);
    obj('seat12c', sc, [.08, RZ(11)], '12C 좌석', 1.4);
    /* 짐칸 셋 */
    const bin = (id, i, k, lab) => { const g = new THREE.Group(); g.position.set(k * .95, 0, RZ(i)); P.add(g); g.add(at(hitBox(c, .1, .4, .8), 0, 1.97, 0)); obj(id, g, [k * .1, RZ(i)], lab, 1.3); return g; };
    bin('bin3', 2, -1, '3열 짐칸'); for (const [id, i, col3] of [['bin6', 5, 0xf2efe6], ['bin8', 7, 0xffffff]]) { const g = bin(id, i, -1, (i + 1) + '열 짐칸'); const pp = new THREE.Mesh(new THREE.PlaneGeometry(.16, .1), new THREE.MeshBasicMaterial({ color: col3, side: THREE.DoubleSide })); pp.position.set(.02, 1.73, .1); pp.rotation.set(0, Math.PI / 2, .3); g.add(pp); }
    for (const k of [-1, 1]) { const L = new THREE.PointLight(0xfff2d8, 5, 8, 1.6); L.position.set(k * 7.5, 4.2, 2.2); P.add(L); }
    /* 산소마스크(4열) */
    const ox = new THREE.Group(); ox.position.set(.8, 0, RZ(3)); P.add(ox); const mk = at(cyl(.06, .05, .07, M(0xf5f0e0, { r: .6 }), 12), 0, 1.25, -.1); mk.rotation.x = Math.PI / 2; ox.add(mk); ox.add(rod(c, [0, 1.29, -.1], [0, 1.75, -.1], .004, M(0x88c0ff), 4)); ox.add(at(cyl(.08, .08, .02, M(0xffeb3b), 10), 0, 1.75, -.1)); obj('oxy', ox, [.1, RZ(3)], '내려온 산소마스크', 1.3);
    /* 날개 위 비상구(10·11열 오른쪽) */
    const ex = new THREE.Group(); ex.position.set(1.42, 0, (RZ(9) + RZ(10)) / 2); P.add(ex); const exl = label(c, .5, .14, '비상구 EXIT', '#c62828', '#ffffff', 13); exl.position.set(.14, 1.62, 0); exl.rotation.y = -Math.PI / 2; ex.add(exl); ex.add(at(box(.06, .05, .32, M(0xd32f2f, { r: .4 })), .12, 1.42, 0)); obj('exitrow', ex, [.1, (RZ(9) + RZ(10)) / 2], '날개 위 비상구', 1.3);
    /* 뒤쪽 칸막이·갤리·화장실·뒷문 */
    const bk = new THREE.Mesh(bulkheadGeo(c, null), M(0xcfc7b2, { r: .75, side: THREE.DoubleSide })); bk.position.z = 9.9; S.add(bk);
    const ss = M(0xb7bcc2, { r: .35, m: .7 }); S.add(at(box(.6, 1.0, 2.7, ss), -1.3, .5, 8.2)); S.add(at(box(.66, .05, 2.75, M(0x9ea4aa, { m: .6, r: .3 })), -1.3, 1.02, 8.2)); S.add(at(box(.45, .7, 2.7, ss), -1.35, 1.75, 8.2)); for (let k = 0; k < 4; k++) S.add(at(box(.02, .6, .6, M(0x8a9096, { m: .6 })), -1.06, 1.75, 7.1 + k * .68)); for (let k = 0; k < 3; k++) S.add(at(box(.02, .7, .8, M(0x8a9096, { m: .6 })), -.99, .5, 7.2 + k * .9));
    for (const z of [7.0, 7.9, 8.8]) col(-1.35, z, .42);
    const lv = new THREE.Group(); lv.position.set(1.2, 0, 7.2); P.add(lv); lv.add(at(box(.08, 1.95, .8, M(0xd6cfbb, { r: .7 })), 0, .975, 0)); lv.add(at(box(.6, 1.95, .06, M(0xc4bca6)), .3, .975, -.42)); lv.add(at(box(.6, 1.95, .06, M(0xc4bca6)), .3, .975, .42)); const lvl = label(c, .32, .12, '사용 중', '#b71c1c', '#ffffff', 12); lvl.position.set(-.05, 1.6, 0); lvl.rotation.y = -Math.PI / 2; lv.add(lvl); col(1.4, 7.2, .42); obj('lav', lv, [.3, 7.2], '화장실 문', 1.3);
    const rd = new THREE.Group(); rd.position.set(1.42, 0, 8.7); P.add(rd); rd.add(at(box(.06, 1.85, .82, M(0xbdb5a0, { r: .6 })), .13, .93, 0)); rd.add(at(box(.08, .06, .4, M(0xd32f2f)), .08, 1.1, 0)); obj('reardoor', rd, [.5, 8.45], '뒷문', 1.3);
    /* 기내식 준비표(갤리 왼쪽 벽) */
    const gc = new THREE.Group(); gc.position.set(-1.06, 0, 7.45); P.add(gc); const gcm = screen(c, .5, .36, 220, 160, (q, w, h) => { q.fillStyle = '#fffdf5'; q.fillRect(0, 0, w, h); q.fillStyle = '#1f5fa8'; q.fillRect(0, 0, w, 30); TXT(q, '🍽️ 기내식 준비표', w / 2, 16, 18, '#fff'); TXT(q, '오렌지 주스 5¼ L', w / 2, 58, 17, '#333'); TXT(q, '커피 2½ L', w / 2, 90, 17, '#333'); TXT(q, '우유 1½ L', w / 2, 122, 17, '#333'); });
    gcm.rotation.y = Math.PI / 2; gcm.position.set(.02, 1.25, 0); gc.add(gcm); obj('galley', gc, [-.3, 7.45], '기내식 준비표', 1.3);
    /* 카트(다이얼) */
    const tr = new THREE.Group(); tr.position.set(0, 0, 9.35); P.add(tr); tr.add(at(box(.34, 1.02, .8, ss), 0, .55, 0)); r.trDoor = new THREE.Group(); r.trDoor.position.set(-.17, 0, -.4); tr.add(r.trDoor); r.trDoor.add(at(box(.34, .96, .03, M(0xc9ced4, { m: .6, r: .3 })), .17, .56, -.02)); r.trDoor.add(at(box(.2, .05, .03, M(0x1f5fa8)), .17, .9, -.04));
    const dl = at(cyl(.045, .045, .03, M(0x222222), 12), .17, .7, -.05); dl.rotation.x = Math.PI / 2; r.trDoor.add(dl); for (const x of [-.11, .11]) { const w = at(cyl(.04, .04, .04, M(0x111111), 10), x, .04, .3); w.rotation.z = Math.PI / 2; tr.add(w); }
    const bookM = at(box(.18, .03, .13, M(0x6d4c41, { r: .7 })), 0, .62, -.1); tr.add(bookM); r.book = bookM; col(0, 9.35, .45); obj('trolley', tr, [0, 8.3], '기내식 카트', 1.4);
    /* 조종실 안: 계기판·조종간·좌석·기장 가방 */
    S.add(at(box(2.3, .05, 2.5, M(0x3a3d42, { r: .9 })), 0, -.01, -9.15)); S.add(at(box(2.0, .56, .3, M(0x2a2e33, { r: .6 })), 0, .98, -10.05)); const gp = new THREE.Mesh(new THREE.PlaneGeometry(1.9, .5), new THREE.MeshBasicMaterial({ map: gaugeTex(c), color: 0xcfcfcf })); gp.position.set(0, .99, -9.895); S.add(gp); S.add(at(box(2.0, .1, .45, M(0x16181b, { r: .8 })), 0, 1.3, -10.0));
    S.add(at(box(.36, .75, .8, M(0x2f3338, { r: .6 })), 0, .375, -9.5)); for (let k = 0; k < 4; k++) { const tl2 = at(box(.03, .18, .03, M(0xcfd8dc, { m: .7 })), -.1 + k * .066, .83, -9.45); tl2.rotation.x = -.4; S.add(tl2); S.add(at(sph(.025, M(0xd32f2f), 8), -.1 + k * .066, .92, -9.49)); }
    for (const k of [-1, 1]) { S.add(at(cyl(.035, .035, .5, M(0x2a2a2a), 8), k * .5, .5, -9.72)); const yk = at(box(.32, .05, .05, M(0x1b1b1b)), k * .5, .8, -9.7); S.add(yk); for (const s of [-1, 1]) S.add(at(box(.05, .12, .05, M(0x1b1b1b)), k * .5 + s * .15, .86, -9.7));
      const st = new THREE.Group(); st.position.set(k * .5, 0, -9.3); S.add(st); st.add(at(box(.46, .14, .46, M(0x5d4037, { r: .8 })), 0, .45, 0)); const sb = at(box(.46, .7, .1, M(0x5d4037, { r: .8 })), 0, .85, .22); sb.rotation.x = -.12; st.add(sb); st.add(at(cyl(.06, .08, .38, M(0x555a60, { m: .5 }), 8), 0, .19, 0)); col(k * .5, -9.3, .28); }
    S.add(at(box(1.0, .06, .7, M(0x2a2e33, { r: .6 })), 0, 2.08, -9.3)); for (let i = 0; i < 24; i++) S.add(at(box(.03, .02, .05, M(i % 5 ? 0xd0d0d0 : 0xff5252)), -.4 + (i % 8) * .11, 2.05, -9.5 + Math.floor(i / 8) * .2));
    const fb = new THREE.Group(); fb.position.set(-.95, 0, -8.35); P.add(fb); r.bagLid = new THREE.Group(); r.bagLid.position.set(0, .36, .1); fb.add(at(box(.22, .36, .46, M(0x6d3f1f, { r: .6 })), 0, .18, 0)); fb.add(r.bagLid); r.bagLid.add(at(box(.22, .04, .46, M(0x5a3318, { r: .6 })), 0, .02, -.1)); fb.add(at(box(.08, .06, .03, M(0xd4af37, { m: .8, r: .3 })), .12, .3, 0)); fb.add(at(box(.04, .1, .25, M(0x3e2410)), 0, .44, 0));
    obj('fbag', fb, [-.2, -8.6], '기장 가방', 1.3);
    /* 불빛: 비상등·계기판 */
    r.cabL = []; [[0, 2.1, -5.2, 0xffe0b0, 2.4, 6], [0, 2.1, 0, 0xffe0b0, 2.2, 6], [0, 2.1, 5.2, 0xffe0b0, 2.2, 6], [0, 2.0, 8.4, 0xfff0d0, 2.6, 4.5], [0, 1.5, -9.3, 0x9fd0ff, 2.2, 3.5]].forEach(([x, y, z, col2, I, D], k) => { const L = new THREE.PointLight(col2, I, D, 1.5); L.position.set(x, y, z); P.add(L); if (k < 3) r.cabL.push(L); });
    r.belt = []; for (const z of [RZ(0) - .3, RZ(6), RZ(12)]) { const b = screen(c, .26, .1, 128, 48, (q, w, h) => { q.fillStyle = '#111'; q.fillRect(0, 0, w, h); TXT(q, '🔔 안전띠', w / 2, h / 2, 26, '#ffcc66'); }); b.position.set(0, 2.24, z); b.rotation.x = Math.PI / 2; S.add(b); r.belt.push(b); }
    P.add(flatten(c, S, r.belt));
    return r;
  },
  objects: {
    door2(a, sel) { if (sel) { a.wrongItem(); return; } a.toast('탑승교를 따라 대합실로…', 1200); a.goRoom(0); },
    seat12c(a, sel) { if (sel) { a.wrongItem(); return; } a.done('seat12c'); a.look('💺 12C 좌석', seatCardHTML(), 'seat12c'); },
    galley(a, sel) { if (sel) { a.wrongItem(); return; } a.done('galley'); a.look('🍽️ 기내식 준비표', galleyChartHTML(), 'galley'); },
    trolley(a, sel) {
      if (a.flag('cart')) { a.look('📒 승무원 수첩', calendarSVG(), 'calendar'); return; }
      if (sel) { a.wrongItem(); return; }
      const D = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
      a.lock({ type: 'dial', title: '🛒 기내식 카트 자물쇠', intro: '<p>카트 문에 숫자 다이얼 두 개가 달려 있어요. 손잡이 스티커: “카트 번호 = 오렌지 주스를 모두 몇 잔 따를 수 있는지”</p>', wheels: [D, D], answer: ['1', '4'],
        ok: '딸깍! 카트 문이 열렸어요.', no: '오렌지 주스 5 1/4 L를 한 잔에 3/8 L씩 따르면 몇 잔일까요? (대분수는 가분수로!)',
        onSolve: () => { a.setFlag('cart'); a.done('trolley'); setTimeout(() => a.look('📒 승무원 수첩', '<p>카트 안에 낡은 <b>승무원 수첩</b>이 들어 있어요. 1975년 8월 달력에 달 모양이 그려져 있어요.</p>' + calendarSVG(), 'calendar'), 1200); } }); },
    cockpit(a, sel) {
      if (a.flag('ckOpen')) { a.toast('조종실 문은 열려 있어요. 안으로 들어가 봐요.', 1500); return; }
      if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'text', title: '🚪 조종실 문 수수께끼', intro: cockpitDoorHTML(), answer: ['하현달', '하현'], max: 8, placeholder: '달 이름',
        wrong: v => { const s = String(v).replace(/\s+/g, ''); if (/보름/.test(s)) return '보름달은 8월 22일이에요. 29일은 그보다 7일 뒤!'; if (/상현/.test(s)) return '상현달은 보름달 전, 저녁 남쪽 하늘에 떠요. 보름달 뒤에 오는 반달은?'; if (/그믐/.test(s)) return '그믐달은 하현달보다 며칠 더 지나야 보여요.'; if (/초승/.test(s)) return '초승달은 달이 안 보이는 날(7일) 며칠 뒤 저녁 서쪽 하늘에 떠요.'; if (/반달/.test(s)) return '반달에도 이름이 둘 있어요. 상현달일까요, 하현달일까요?'; if (/삭|없/.test(s)) return '달이 안 보이는 날은 8월 7일이었어요.'; return '달력에서 보름달 날짜를 찾고, 그로부터 약 7일 뒤 달의 모양을 떠올려 봐요.'; },
        ok: '삐— 딸깍! 조종실 문이 옆으로 스르르 열려요.', onSolve: () => { a.setFlag('ckOpen'); a.done('cockpit'); const r = a.refsOf(1); if (r) r.ckOpen = true; } }); },
    fbag(a, sel) {
      if (a.flag('fbag')) { a.look('📓 구름새호 비행 일지', logbookHTML(), 'logbook'); return; }
      if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'match', title: '💼 기장 가방 — 기체 이름표 자물쇠', intro: gasIntroHTML(), left: GAS_USE, right: ['헬륨', '이산화 탄소', '산소', '네온', '질소'], answer: [2, 4, 1, 0, 3],
        ok: '찰칵! 가방이 열렸어요.', no: '사람이 숨 쉴 때 필요한 기체, 잘 타지 않고 다른 물질과 잘 반응하지 않는 기체, 불을 끄는 기체, 공기보다 가벼운 기체, 빛을 내는 기체를 떠올려 봐요.',
        onSolve: () => { a.setFlag('fbag'); a.done('fbag'); a.give('peanut', '‘구름이 간식’이라고 쓰인 땅콩 봉지?'); setTimeout(() => a.give('mapB', '‘체험 통 길 지도 ②’ 조각도 있어요!'), 1500); setTimeout(() => a.look('📝 가방 속 메모', memoHTML() + routeSVG([0, 1, 0]) + '<p class="small">가방 안쪽에 낡은 <b>비행 일지</b>도 있어요. 가방을 한 번 더 누르면 읽을 수 있어요.</p>', 'memo'), 3000); } }); },
    bin3(a) { a.toast('담요와 베개가 가지런히 개켜져 있어요. 50년 동안 아무도 안 덮었나 봐요.', 2000); },
    bin6(a, sel) { if (sel) { a.wrongItem(); return; } a.done('bin6'); a.look('📰 짐칸 속 신문', newsHTML(), 'news'); },
    bin8(a, sel) { if (sel) { a.wrongItem(); return; } a.done('bin8'); a.look('📷 짐칸 속 사진', '<p>짐칸에 요즘 사진 한 장이 끼워져 있어요. <b>흰머리 할아버지</b>와 <b>여자아이</b>가 구름새호 앞에서 웃고 있어요. 아이 어깨 위엔 꼬리가 빨간 <b>회색 새</b>!</p><p class="small">사진 뒷면: “구름이 세 살 생일 🎂 — 하랑이랑 할아버지”</p>', 'photo'); },
    oxy(a) { a.toast('천장에서 산소마스크 하나가 대롱대롱… 비행기가 높이 날 때 공기가 희박해지면 산소를 마시는 마스크예요.', 2600); },
    exitrow(a) { a.toast('날개 위 비상구예요. 비상시에만 여는 문이라 손잡이에 봉인 끈이 묶여 있어요.', 2200); },
    lav(a) { a.toast('화장실 문에 ‘사용 중’ 표시… 그런데 안에서 똑, 똑 물방울 소리만 나요. 문은 꽉 잠겨 있어요.', 2400); },
    reardoor(a) { a.toast('뒷문은 밖에서 꽉 잠겨 있어요. 문틈으로 비바람 소리만 휘이잉—', 2000); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(1); if (!r || !r.P) return; const C = r.camR; const S = a.S || {};
    const live = !!(S.started && !S.won && S.room === 1); r.live = live;
    const f = stormUpdate(r.storm, C, tt, r, a, r.hemi, .4, 1.2); rainUpdate(r.rain, tt); const xr = r.ext.userData.refs; planeUpdate(xr.plane, tt); towerUpdate(xr.tower, tt);
    if (r.cabL) r.cabL.forEach((L, i) => L.intensity = 2.3 * (f > .3 && i === 1 ? .2 : 1) * (1 - .25 * Math.max(0, Math.sin(tt * 13 + i) * Math.sin(tt * 2.3))));
    const bOn = (tt % 23) < 1.6 || f > .4; r.belt.forEach(b => b.material.color.setScalar(bOn ? 1 : .15)); if (live && (tt % 23) < dt * 1.5) a.beep(880, .25, 'sine', .04);
    r.ckOpen = a.flag('ckOpen'); r.ckA = (r.ckA || 0) + ((r.ckOpen ? 1 : 0) - (r.ckA || 0)) * Math.min(1, dt * 2.5); r.cDoor.position.x = .78 * r.ckA;
    r.trA = (r.trA || 0) + ((a.flag('cart') ? 1 : 0) - (r.trA || 0)) * Math.min(1, dt * 3); r.trDoor.rotation.y = 1.9 * r.trA; r.lidA = (r.lidA || 0) + ((a.flag('fbag') ? 1 : 0) - (r.lidA || 0)) * Math.min(1, dt * 3); r.bagLid.rotation.x = -1.2 * r.lidA;
  },
};
/* ===================== 방 3: 수하물 처리장 (+ 벨트 길·나선 미끄럼·새 터미널 도착장) ===================== */
const BELT_Y = .75, HIGH_Y = 4.5, INC_Z0 = 4.5, INC_Z1 = -2.0, HB_Z = -4.1, SP_C = { x: -30.5, z: -6.6, r: 2.5 }, ARR_Y = -2.45, CAR_Y = -1.95, CAR_C = { x: -53, z: -6.3, L: 9, R: 2.2 };
const incY = z => BELT_Y + (INC_Z0 - z) / (INC_Z0 - INC_Z1) * (HIGH_Y - BELT_Y);
/* 화면 색 덮개(엑스선 검사기 초록빛) */
function screenTint(c, col = 0xff2a1a) { const { THREE } = c; const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false })); m.renderOrder = 997; m.visible = false; return m; }
function tintUpdate(m, cam, op) { if (!m || !cam) return; m.visible = op > .005; if (!m.visible) return; m.material.opacity = op; const d = .12, h = 2 * d * Math.tan((cam.fov || 70) * Math.PI / 360) * 1.1, w = h * (cam.aspect || 1.6) * 1.1; m.position.copy(cam.position); m.quaternion.copy(cam.quaternion); m.translateZ(-d); m.scale.set(w, h, 1); }
/* 체험 통이 지나는 길(통 바닥 높이) — 점 목록과 구간 표시 */
function ridePath() { const P = [], mark = {}; const add = (x, y, z) => P.push([x, y, z]); const m = k => mark[k] = P.length;
  for (let x = -5.5; x <= 10.5; x += .5) add(x, BELT_Y, 5.6);
  for (let k = 1; k <= 8; k++) { const a = Math.PI / 2 - k / 8 * Math.PI / 2; add(10.5 + 1.1 * Math.cos(a), BELT_Y, INC_Z0 + 1.1 * Math.sin(a)); }
  m('inc'); for (let k = 1; k <= 26; k++) { const t = k / 26; add(11.6, BELT_Y + (HIGH_Y - BELT_Y) * t, INC_Z0 - (INC_Z0 - INC_Z1) * t); }
  m('top'); add(11.6, HIGH_Y, -2.5); add(11.6, HIGH_Y, -3.0); for (let k = 1; k <= 8; k++) { const a = k / 8 * Math.PI / 2; add(10.5 + 1.1 * Math.cos(a), HIGH_Y, -3.0 - 1.1 * Math.sin(a)); }
  for (let x = 10.0; x >= -30.5 + 1e-6; x -= .5) { if (Math.abs(x - 2.6) < .26) m('xr0'); if (Math.abs(x) < .26) m('xr1'); if (Math.abs(x + 13) < .26) m('portal'); add(x, HIGH_Y, HB_Z); }
  m('sp'); const N = 120; for (let k = 1; k <= N; k++) { const a = Math.PI / 2 + k / N * Math.PI * 4; add(SP_C.x + SP_C.r * Math.cos(a), HIGH_Y - (HIGH_Y + 1.0) * Math.pow(k / N, .92), SP_C.z + SP_C.r * Math.sin(a)); }
  m('chute'); for (let k = 1; k <= 24; k++) { const t = k / 24; add(-30.5 - 18 * t, -1.0 + (CAR_Y + 1.0) * sm(t, 0, 1), HB_Z); if (Math.abs(-30.5 - 18 * t + 40) < .4 && mark.flap === undefined) m('flap'); }
  m('car'); for (let x = -49; x >= -53 - 1e-6; x -= .5) add(x, CAR_Y, HB_Z); m('end');
  const S = [0]; for (let i = 1; i < P.length; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1], P[i][2] - P[i - 1][2]));
  const sOf = {}; for (const k in mark) sOf[k] = S[Math.min(S.length - 1, mark[k])]; return { P, S, s: sOf, total: S[S.length - 1] }; }
function rideAt(R, s) { const { P, S } = R; s = clamp(s, 0, R.total); let lo = 0, hi = S.length - 1; while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (S[mid] <= s) lo = mid; else hi = mid; } const t = S[hi] > S[lo] ? (s - S[lo]) / (S[hi] - S[lo]) : 0; const a = P[lo], b = P[hi];
  return { x: a[0] + (b[0] - a[0]) * t, y: a[1] + (b[1] - a[1]) * t, z: a[2] + (b[2] - a[2]) * t, dx: b[0] - a[0], dy: b[1] - a[1], dz: b[2] - a[2] }; }
/* 위가 트인 반원 홈(나선 미끄럼·내리막) */
function troughGeo(c, pts, R = .6) { const { THREE } = c; const pos = [], idx = [], uv = []; const n = pts.length, K = 10; const up = new THREE.Vector3(), t = new THREE.Vector3(), sd = new THREE.Vector3();
  for (let i = 0; i < n; i++) { const p = pts[i], q = pts[Math.min(n - 1, i + 1)], o = pts[Math.max(0, i - 1)]; t.set(q[0] - o[0], q[1] - o[1], q[2] - o[2]).normalize(); up.set(0, 1, 0).addScaledVector(t, -t.y).normalize(); sd.crossVectors(t, up).normalize();
    for (let k = 0; k <= K; k++) { const th = k / K * Math.PI; const cx = p[0] + up.x * R, cy = p[1] + up.y * R, cz = p[2] + up.z * R; pos.push(cx + sd.x * R * Math.cos(th) - up.x * R * Math.sin(th), cy + sd.y * R * Math.cos(th) - up.y * R * Math.sin(th), cz + sd.z * R * Math.cos(th) - up.z * R * Math.sin(th)); uv.push(k / K, i / 4); } }
  for (let i = 0; i < n - 1; i++) for (let k = 0; k < K; k++) { const a = i * (K + 1) + k, b = a + K + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g; }
/* 벨트 한 토막(상자 틀 + 움직이는 고무 면) */
function beltSeg(c, S, len, w, belts) { const { THREE, M, box, at } = c; const g = new THREE.Group(); S.add(g); g.add(at(box(w + .16, .32, len, M(0x5b6168, { r: .5, m: .5 })), 0, -.2, 0)); const tex = beltTex(c, [1, Math.max(1, Math.round(len / .9))]); const top = new THREE.Mesh(new THREE.PlaneGeometry(w, len), M(0xffffff, { r: .85, map: tex })); top.rotation.x = -Math.PI / 2; top.position.y = .005; g.add(top); belts.push(tex);
  for (const k of [-1, 1]) g.add(at(box(.06, .16, len, M(0xf2c230, { r: .5 })), k * (w / 2 + .08), .08, 0)); return g; }
/* 새 이동장 */
function carrierModel(c, broken) { const { THREE, M, box, at } = c; const g = new THREE.Group(); const sh = M(0x90a4ae, { r: .5 }), dk = M(0x37474f, { r: .6 }); g.add(at(box(.5, .36, .38, sh), 0, .18, 0)); g.add(at(box(.52, .04, .4, dk), 0, .37, 0)); g.add(at(box(.18, .04, .05, dk), 0, .42, 0));
  const door = new THREE.Group(); door.position.set(-.2, .18, .19); g.add(door); for (let i = 0; i < 6; i++) door.add(at(box(.012, .3, .012, M(0xb0bec5, { m: .8, r: .3 })), .03 + i * .07, 0, 0)); door.add(at(box(.4, .02, .015, M(0xb0bec5, { m: .8 })), .2, .14, 0)); door.add(at(box(.4, .02, .015, M(0xb0bec5, { m: .8 })), .2, -.14, 0)); if (broken) door.rotation.y = -.9;
  return { g, door }; }
/* 새 터미널 3번 수하물 벨트(현대식) */
function bigCarousel(c) { const { THREE, M, box, cyl, at } = c; const g = new THREE.Group(); const { L, R } = CAR_C; const ex = (sh, d, m, y) => { const geo = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false, curveSegments: 28 }); geo.rotateX(-Math.PI / 2); const me = new THREE.Mesh(geo, m); me.position.y = y; g.add(me); };
  ex(stadiumShape(c, L, R + .6), .42, M(0xc5cad0, { r: .3, m: .7 }), 0); const ring = stadiumShape(c, L, R + .55); ring.holes.push(stadiumShape(c, L, R - .55)); ex(ring, .08, M(0x1c1d20, { r: .7 }), .42); ex(stadiumShape(c, L, R - .6), .62, M(0xdfe3e8, { r: .25, m: .6 }), 0);
  for (let i = 0; i < 40; i++) { const per = 2 * L + 2 * Math.PI * R; let d = i / 40 * per, x, z, ry; if (d < L) { x = -L / 2 + d; z = -R; ry = 0; } else if ((d -= L) < Math.PI * R) { const a = -Math.PI / 2 + d / R; x = L / 2 + Math.cos(a) * R; z = Math.sin(a) * R; ry = -a - Math.PI / 2; } else if ((d -= Math.PI * R) < L) { x = L / 2 - d; z = R; ry = Math.PI; } else { d -= L; const a = Math.PI / 2 + d / R; x = -L / 2 + Math.cos(a) * R; z = Math.sin(a) * R; ry = -a - Math.PI / 2; } const p = at(box(1.0, .015, .05, M(0x4a4d52, { r: .5 })), x, .505, z); p.rotation.y = ry + Math.PI / 2; g.add(p); }
  return g; }
const room3 = {
  id: 'bag', name: '수하물 처리장',
  bounds: { type: 'rect', hw: 13, hd: 8 },
  start: { x: -10, z: 6.3, yaw: 0 },
  bg: 0x07090d, exposure: 1.2, models: [], decoys: ['cage', 'xray', 'carts', 'sorter', 'door3', 'chute'],
  intro: '철컥! 등 뒤에서 직원 문이 저절로 잠겼어요. 거대한 벨트들이 얽힌 수하물 처리장… 그때 머리 위에서 또렷하게: “구름새호 0편, 탑승을 시작합니다!”',
  hints: [
    '서쪽 <b>돌봄 쪽지</b>를 읽어요. 땅콩 봉지를 골라 <b>오르막 벨트 난간</b>의 회색 새를 불러요. 반려동물 칸의 <b>부서진 이동장</b>은 케이블 타이와 <b>합치고</b>, 어깨 위 구름이와 또 합쳐요. 그다음 <b>제어대</b>의 전원판과 길 설정 화면을 차례로 풀어요.',
    '병렬 회로는 전지에서 길이 두 갈래로 나뉘어 모터가 갈래마다 하나씩 있어요(②·④). ①·③은 한 길에 모터 둘(직렬), ⑤는 전선이 한 모터를 건너뛰고, ⑥은 끊겨 있어요. 길 지도 조각 셋(보관함·기장 가방·구름이)을 모아 출발에서 <b>3번 벨트</b>까지 이어지는 길을 따라가요.',
    '전원판: <b>②·④</b>. 길 설정: ◆ 갈림길마다 <b>⬆️ ➡️ ⬇️ ➡️ ⬇️ ⬆️ ➡️</b>. 이동장 속 구름이를 데리고 출발 벨트 위 <b>체험 통</b>에 타요.',
  ],
  build(c) {
    const { THREE, M, box, cyl, sph, at, col, obj } = c; const P = c.scene; SEED = 2901;
    const r = { P, camR: c.camera, belts: [] }; const S = new THREE.Group();
    r.hemi = new THREE.HemisphereLight(0x95a3bd, 0x2a2620, .62); P.add(r.hemi); P.add(new THREE.AmbientLight(0x3c424e, .42));
    /* 바닥·벽·천장 */
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(26, 16), M(0xffffff, { r: .8, map: concTex(c, [6, 4], [128, 128, 124], 2903) })); fl.rotation.x = -Math.PI / 2; S.add(fl);
    const yl = new THREE.MeshBasicMaterial({ color: 0xd4a514, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); for (const [x, z, w, d] of [[1.5, 4.35, 23, .12], [-6.4, -1.5, .12, 11.5], [4.5, -2.7, 16, .12], [-11, 0.9, 3.2, .12]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, d), yl); p.rotation.x = -Math.PI / 2; p.position.set(x, .006, z); S.add(p); }
    const blk = M(0xffffff, { r: .9, map: noiseTex(c, [8, 1], [118, 120, 122], 18, 1800, 3) }), cor = M(0xffffff, { r: .55, m: .35, map: corrugTex(c, [12, 2]) }), cor2 = M(0xffffff, { r: .55, m: .35, map: corrugTex(c, [8, 2]) });
    S.add(plane(c, 26, 2.4, blk, 0, 1.2, -8, 0)); S.add(plane(c, 26, 6.6, cor, 0, 5.7, -8, 0)); S.add(plane(c, 26, 2.4, blk, 0, 1.2, 8, Math.PI)); S.add(plane(c, 26, 6.6, cor, 0, 5.7, 8, Math.PI)); S.add(plane(c, 16, 2.4, blk, 13, 1.2, 0, -Math.PI / 2)); S.add(plane(c, 16, 6.6, cor2, 13, 5.7, 0, -Math.PI / 2));
    /* 서쪽 벽(높은 벨트가 지나는 구멍) */
    S.add(plane(c, 16, 2.4, blk, -13, 1.2, 0, Math.PI / 2)); const wpc = (z0, z1, y0, y1) => S.add(plane(c, z1 - z0, y1 - y0, cor2, -13, (y0 + y1) / 2, (z0 + z1) / 2, Math.PI / 2)); wpc(-8, 8, 6.3, 9); wpc(-8, 8, 2.4, 4.15); wpc(-8, HB_Z - .9, 4.15, 6.3); wpc(HB_Z + .9, 8, 4.15, 6.3);
    for (let i = 0; i < 9; i++) { const st = at(box(.18, 1.45, .02, M(0x141516, { r: .9 })), -13.02, 5.2, HB_Z - .72 + i * .18); st.rotation.y = Math.PI / 2; P.add(st); } const ptl = label(c, 2.6, .36, '← 새 터미널 연결 · 3번 벨트', '#1b5e20', '#ffffff', 17); ptl.position.set(-12.97, 6.7, HB_Z); ptl.rotation.y = Math.PI / 2; S.add(ptl);
    const ce = new THREE.Mesh(new THREE.PlaneGeometry(26, 16), M(0x23262b, { r: .9 })); ce.rotation.x = Math.PI / 2; ce.position.y = 9; S.add(ce); for (let x = -10; x <= 10; x += 4) { S.add(at(box(.25, .5, 16, M(0x3d4249, { r: .6, m: .4 })), x, 8.6, 0)); S.add(rod(c, [x, 8.35, -7.5], [x, 8.35, 7.5], .04, M(0x555b62), 5)); }
    for (const [x, z, on] of [[-8, 4, 1], [-2, -2, 0], [4, 3, 1], [8, -4, 0], [-8, -4, 1], [2, -6, 1]]) { S.add(rod(c, [x, 8.35, z], [x, 7.3, z], .015, M(0x333333), 4)); const sh2 = new THREE.Mesh(new THREE.ConeGeometry(.45, .4, 14, 1, true), M(0x4a5058, { r: .5, m: .5, side: THREE.DoubleSide })); sh2.position.set(x, 7.1, z); S.add(sh2); if (on) { const s = sprite(c, glowTex(c, '255,214,150'), 1.6, .7); s.position.set(x, 6.85, z); P.add(s); } }
    /* 북쪽 높은 창(번개가 비쳐요) */
    r.winM = new THREE.MeshBasicMaterial({ color: 0x1a2436 }); for (let x = -9; x <= 9; x += 6) { const w = new THREE.Mesh(new THREE.PlaneGeometry(3.6, .7), r.winM); w.position.set(x, 8.0, -7.97); P.add(w); for (let k = 1; k < 4; k++) S.add(at(box(.05, .7, .05, M(0x2a2d33)), x - 1.8 + k * .9, 8.0, -7.95)); }
    /* 출발 벨트 → 모서리 → 오르막 → 높은 벨트(엑스선 검사기) → 서쪽 터널 */
    const b1 = beltSeg(c, S, 17.6, 1.0, r.belts); b1.position.set(1.6, BELT_Y, 5.6); b1.rotation.y = Math.PI / 2; for (let x = -6.5; x <= 10.5; x += 1) { col(x, 5.6, .55); } for (let x = -6.8; x <= 10.3; x += 2.2) for (const k of [-1, 1]) S.add(at(box(.08, BELT_Y - .36, .08, M(0x4a4f56)), x, (BELT_Y - .36) / 2, 5.6 + k * .45));
    const cornerRing = (cx, cz, y, th0) => { const rg = new THREE.Mesh(new THREE.RingGeometry(.6, 1.6, 16, 1, th0, Math.PI / 2), M(0x26282b, { r: .85, side: THREE.DoubleSide })); rg.rotation.x = -Math.PI / 2; rg.position.set(cx, y + .005, cz); S.add(rg); const fr = new THREE.Mesh(new THREE.CylinderGeometry(1.68, 1.68, .32, 16, 1, false, th0 + Math.PI / 2, Math.PI / 2), M(0x5b6168, { r: .5, m: .5 })); fr.position.set(cx, y - .2, cz); S.add(fr); };
    cornerRing(10.5, INC_Z0, BELT_Y, -Math.PI / 2); col(11.2, 4.9, .6); cornerRing(10.5, -3.0, HIGH_Y, 0);
    const incL = Math.hypot(INC_Z0 - INC_Z1, HIGH_Y - BELT_Y), incA = Math.atan2(HIGH_Y - BELT_Y, INC_Z0 - INC_Z1); const b2 = beltSeg(c, S, incL, 1.0, r.belts); b2.position.set(11.6, (BELT_Y + HIGH_Y) / 2, (INC_Z0 + INC_Z1) / 2); b2.rotation.x = incA; for (const z of [3.5, 1.5, -.5, -2.5]) { col(11.6, z, .7); S.add(at(box(.1, incY(Math.max(z, INC_Z1)) - .3, .1, M(0x4a4f56)), 11.15, (incY(Math.max(z, INC_Z1)) - .3) / 2, z)); S.add(at(box(.1, incY(Math.max(z, INC_Z1)) - .3, .1, M(0x4a4f56)), 12.05, (incY(Math.max(z, INC_Z1)) - .3) / 2, z)); }
    for (const k of [-1, 1]) { const rl = at(box(.05, .05, incL, M(0xf2c230)), 11.6 + k * .55, (BELT_Y + HIGH_Y) / 2 + .45, (INC_Z0 + INC_Z1) / 2); rl.rotation.x = incA; S.add(rl); for (let i = 0; i <= 6; i++) { const z = INC_Z0 - i * (INC_Z0 - INC_Z1) / 6; S.add(at(box(.04, .45, .04, M(0xf2c230)), 11.6 + k * .55, incY(z) + .22, z)); } }
    const b3 = beltSeg(c, S, 1.0, 1.0, r.belts); b3.position.set(11.6, HIGH_Y, -2.5);
    const b4 = beltSeg(c, S, 41.0, 1.0, r.belts); b4.position.set(-10.0, HIGH_Y, HB_Z); b4.rotation.y = Math.PI / 2; for (const x of [8.5, 4.5, .5, -3.5, -7.5, -11.8]) for (const k of [-1, 1]) { S.add(at(box(.24, HIGH_Y - .36, .24, M(0x4f555c, { m: .4 })), x, (HIGH_Y - .36) / 2, HB_Z + k * .6)); col(x, HB_Z + k * .6, .2); }
    for (const k of [-1, 1]) S.add(at(box(23.5, .05, .05, M(0xf2c230)), -1.25, HIGH_Y + .45, HB_Z + k * .55));
    const xr = new THREE.Group(); xr.position.set(1.3, HIGH_Y, HB_Z); S.add(xr); const xm = M(0xd8dde2, { r: .4, m: .3 }); xr.add(at(box(2.8, .3, 1.8, xm), 0, 1.45, 0)); for (const k of [-1, 1]) xr.add(at(box(2.8, 1.6, .25, xm), 0, .75, k * .78)); for (const x of [-1.4, 1.4]) for (let i = 0; i < 7; i++) xr.add(at(box(.02, 1.1, .18, M(0x30343a, { r: .9 })), x, .85, -.54 + i * .18));
    const xl = label(c, 1.8, .34, '엑스선 검사기 ☢', '#fff8e1', '#c62828', 17); xl.position.set(0, 1.25, .91); xr.add(xl); const xl2 = xl.clone(); xl2.rotation.y = Math.PI; xl2.position.z = -.91; xr.add(xl2);
    /* 터널·나선 미끄럼·내리막(벽 너머) */
    const tm = M(0x3a3f46, { r: .85, side: THREE.DoubleSide }); S.add(at(box(17.5, .06, 1.9, tm), -21.8, 6.32, HB_Z)); for (const k of [-1, 1]) S.add(at(box(17.5, 2.1, .06, tm), -21.8, 5.25, HB_Z + k * .95)); for (let x = -15; x >= -29; x -= 3.5) { const s = sprite(c, glowTex(c, '255,220,150'), .7, .9); s.position.set(x, 6.15, HB_Z); P.add(s); } { const lm = [new THREE.MeshBasicMaterial({ color: 0xffc86e }), new THREE.MeshBasicMaterial({ color: 0x7fd6ff })]; for (let x = -13.6, i = 0; x >= -30.2; x -= 1.4, i++) for (const k of [-1, 1]) S.add(at(box(.5, .05, .02, lm[i % 2]), x, 5.55, HB_Z + k * .92)); }
    const rp = ridePath(); r.ride = rp; const spPts = rp.P.slice(rp.P.length > 0 ? rp.P.findIndex((p, i) => i >= 0 && rp.S[i] >= rp.s.sp - .01) : 0, rp.P.findIndex((p, i) => rp.S[i] >= rp.s.car - .01) + 1);
    const tr = new THREE.Mesh(troughGeo(c, spPts, .62), M(0xffffff, { r: .35, m: .3, map: noiseTex(c, [1, 1], [74, 150, 214], 20, 400, 2), side: THREE.DoubleSide })); S.add(tr);
    S.add(at(cyl(.3, .3, 8.2, M(0x55606a, { m: .4 }), 12), SP_C.x, 1.0, SP_C.z)); { const ledT = c.ctex(256, 128, q => { q.fillStyle = '#0b1524'; q.fillRect(0, 0, 256, 128); q.fillStyle = '#16263a'; q.fillRect(0, 60, 256, 8); for (let i = 0; i < 8; i++) { q.fillStyle = i % 2 ? '#7fd6ff' : '#ffcf7a'; q.beginPath(); q.arc(16 + i * 32, 30, 5, 0, Math.PI * 2); q.fill(); q.fillStyle = i % 2 ? '#ffcf7a' : '#7fd6ff'; q.beginPath(); q.arc(16 + i * 32, 98, 3, 0, Math.PI * 2); q.fill(); } }, [9, 3]); const sh = new THREE.Mesh(new THREE.CylinderGeometry(4.3, 4.3, 6.0, 40, 1, true), new THREE.MeshBasicMaterial({ map: ledT, side: THREE.BackSide })); sh.position.set(SP_C.x, 3.3, SP_C.z); P.add(sh); } SEED = 2931; for (let i = 0; i < 26; i++) { const p = spPts[(i * 6) % spPts.length]; const s = sprite(c, glowTex(c, i % 2 ? '120,200,255' : '255,210,140'), .5, .9); s.position.set(p[0] + (rr() - .5) * .3, p[1] + 1.6, p[2]); P.add(s); }
    /* 새 터미널 도착장 */
    const AR = new THREE.Group(); P.add(AR); r.AR = AR; const af = new THREE.Mesh(new THREE.PlaneGeometry(26, 18), M(0xffffff, { r: .25, m: .05, map: terrazzoTex(c, [13, 9]), color: 0xe6e9ee })); af.rotation.x = -Math.PI / 2; af.position.set(-53, ARR_Y, -5); AR.add(af);
    const aw = M(0xeef1f4, { r: .7, side: THREE.DoubleSide }); AR.add(plane(c, 26, 6, aw, -53, ARR_Y + 3, 4, Math.PI)); AR.add(plane(c, 26, 6, aw, -53, ARR_Y + 3, -14, 0)); AR.add(plane(c, 18, 6, aw, -66, ARR_Y + 3, -5, Math.PI / 2)); const ewp = (z0, z1, y0, y1) => AR.add(plane(c, z1 - z0, y1 - y0, aw, -40, (y0 + y1) / 2, (z0 + z1) / 2, -Math.PI / 2)); ewp(-14, 4, ARR_Y + 2.1, ARR_Y + 6); ewp(-14, HB_Z - .8, ARR_Y, ARR_Y + 2.1); ewp(HB_Z + .8, 4, ARR_Y, ARR_Y + 2.1);
    for (let i = 0; i < 9; i++) AR.add(at(box(.02, 1.0, .18, M(0x111214, { r: .9 })), -40.03, CAR_Y + .55, HB_Z - .72 + i * .18)); const acl = new THREE.Mesh(new THREE.PlaneGeometry(26, 18), M(0xf7f8fa, { r: .8, e: 0x404448, ei: 1 })); acl.rotation.x = Math.PI / 2; acl.position.set(-53, ARR_Y + 6, -5); AR.add(acl);
    for (let x = -62; x <= -44; x += 6) for (const z of [-10, -1]) AR.add(at(box(2.4, .04, .5, M(0xffffff, { e: 0xfff4dc, ei: 1.4 })), x, ARR_Y + 5.97, z));
    const bc = bigCarousel(c); bc.position.set(CAR_C.x, ARR_Y, CAR_C.z); AR.add(bc); const s3 = label(c, 2.0, 1.2, '3', '#ffd54f', '#102030', 90); s3.position.set(CAR_C.x, ARR_Y + 4.2, CAR_C.z - 3.2); AR.add(s3); const s4 = label(c, 5.0, .6, '수하물 찾는 곳 3 · 새 터미널 도착장', '#102030', '#ffffff', 22); s4.position.set(CAR_C.x, ARR_Y + 3.3, CAR_C.z - 3.2); AR.add(s4); for (const k of [-1, 1]) AR.add(rod(c, [CAR_C.x + k * .9, ARR_Y + 4.8, CAR_C.z - 3.2], [CAR_C.x + k * .9, ARR_Y + 6, CAR_C.z - 3.2], .01, M(0x777777), 4));
    const scr = screen(c, 3.0, .9, 400, 120, (q, w, h) => { q.fillStyle = '#0d1b2a'; q.fillRect(0, 0, w, h); TXT(q, '시드니행 05:00 · 태풍으로 지연', w / 2, 40, 26, '#ffe082'); TXT(q, '수하물 벨트 3 · 운행 중', w / 2, 88, 24, '#7fffb0'); }); scr.position.set(-58.5, ARR_Y + 3.2, 3.95); scr.rotation.y = Math.PI; AR.add(scr);
    /* 기다리는 사람들(엄마·아빠·하랑·할아버지·직원·여행객) */
    r.people = []; const ppl = [[-52.3, -2.0, { top: 0xe57373, bot: 0x37474f, hair: 0x3e2723, bob: true }], [-51.2, -2.3, { top: 0x5c6bc0, bot: 0x424242, hair: 0x1c1815, glasses: true }], [-54.5, -2.1, { s: .78, top: 0xffca28, skirt: 0x7e57c2, hair: 0x3e2723, pony: true }], [-55.7, -2.3, { top: 0x1a2a4a, bot: 0x1a2a4a, hair: 0xeeeeee, beard: 0xeeeeee, glasses: true, cap: 0x1a2a4a, buttons: true }], [-49.0, -2.6, { top: 0xff7043, bot: 0x263238, cap: 0xff7043 }], [-58.6, -2.8, { top: 0x90a4ae, bot: 0x546e7a }], [-60.0, -2.2, { top: 0xa1887f, bot: 0x4e342e, s: .95 }], [-46.8, -1.8, { top: 0x81c784, bot: 0x37474f }]];
    for (const [x, z, o] of ppl) { const h = person(c, o); h.g.position.set(x, ARR_Y, z); h.g.rotation.y = Math.PI + (x + 53) * .06; AR.add(h.g); r.people.push(h); }
    const sg = label(c, 1.1, .42, '찾았다!', '#ffffff', '#c62828', 64); sg.position.set(-52.3, ARR_Y + 2.2, -2.0); sg.rotation.y = Math.PI; AR.add(sg); r.sign = sg; sg.visible = false;
    for (const [x, y, z, I, D] of [[-50, ARR_Y + 4.6, -4, 14, 18], [-58, ARR_Y + 4.6, -6, 10, 16], [-21, 5.8, HB_Z, 4, 9], [SP_C.x, 2.2, SP_C.z, 4, 8]]) { const L = new THREE.PointLight(0xfff2dc, I, D, 1.4); L.position.set(x, y, z); P.add(L); }
    /* 제어대: 전원판 + 길 설정 화면 */
    const cg = new THREE.Group(); cg.position.set(-8.5, 0, 1.8); S.add(cg); cg.add(at(box(2.8, .95, .8, M(0x4a5560, { r: .5, m: .3 })), 0, .475, 0)); const tp = at(box(2.9, .06, .9, M(0x2b3138, { r: .6 })), 0, .98, .05); cg.add(tp);
    const pw = new THREE.Group(); pw.position.set(-9.2, 0, 1.8); P.add(pw); r.pwScr = screen(c, .9, .55, 300, 184, (q, w, h) => { q.fillStyle = '#1b2228'; q.fillRect(0, 0, w, h); TXT(q, '⚡ 체험 벨트 전원판', w / 2, 26, 22, '#ffd54f'); for (let i = 0; i < 6; i++) { q.strokeStyle = '#90a4ae'; q.lineWidth = 3; q.strokeRect(18 + (i % 3) * 92, 52 + Math.floor(i / 3) * 62, 80, 52); TXT(q, '①②③④⑤⑥'[i], 58 + (i % 3) * 92, 78 + Math.floor(i / 3) * 62, 26, '#cfd8dc'); } });
    r.pwScr.position.set(0, 1.3, .1); r.pwScr.rotation.x = -.5; pw.add(r.pwScr); r.pwLed = at(sph(.05, M(0x330000, { e: 0xff1744, ei: 1 }), 8), .55, 1.07, .25); pw.add(r.pwLed); col(-9.2, 1.8, .55); obj('power', pw, [-9.2, 3.25], '체험 벨트 전원판', 1.4);
    const ro = new THREE.Group(); ro.position.set(-7.8, 0, 1.8); P.add(ro); r.roT = [c.ctex(300, 184, (q, w, h) => { q.fillStyle = '#05080a'; q.fillRect(0, 0, w, h); TXT(q, '전원 꺼짐', w / 2, h / 2, 24, '#37474f'); }), c.ctex(300, 184, (q, w, h) => { q.fillStyle = '#0d1b2a'; q.fillRect(0, 0, w, h); TXT(q, '🗺️ 체험 통 길 설정', w / 2, 26, 22, '#90caf9'); TXT(q, '◆ 갈림길 방향 입력 대기', w / 2, 92, 20, '#ffffff'); TXT(q, '목적지: 3번 벨트', w / 2, 140, 20, '#a5d6a7'); }), c.ctex(300, 184, (q, w, h) => { q.fillStyle = '#0b2a12'; q.fillRect(0, 0, w, h); TXT(q, '✅ 길 설정 완료', w / 2, 60, 26, '#7fffb0'); TXT(q, '출발 → 3번 벨트', w / 2, 112, 22, '#ffffff'); })];
    r.roScr = new THREE.Mesh(new THREE.PlaneGeometry(.9, .55), new THREE.MeshBasicMaterial({ map: r.roT[0] })); r.roScr.position.set(0, 1.3, .1); r.roScr.rotation.x = -.5; ro.add(r.roScr); col(-7.8, 1.8, .55); obj('route', ro, [-7.8, 3.25], '길 설정 화면', 1.4);
    /* 체험 통(출발 벨트 위) */
    const tub = new THREE.Group(); tub.position.set(-5.5, BELT_Y, 5.6); P.add(tub); r.tub = tub; const tb = M(0xff8f00, { r: .45 }); tub.add(at(box(1.0, .08, .84, tb), 0, .04, 0)); for (const k of [-1, 1]) { tub.add(at(box(1.0, .52, .07, tb), 0, .3, k * .42)); tub.add(at(box(.07, .52, .84, tb), k * .5, .3, 0)); } for (const k of [-1, 1]) tub.add(at(box(1.06, .06, .1, M(0xe65100)), 0, .58, k * .43));
    tub.add(at(box(.5, .1, .6, M(0x1565c0, { r: .8 })), .15, .13, 0)); const tbl = label(c, .8, .2, '체험 통 · 0편 탈출 대작전', '#fff8e1', '#e65100', 13); tbl.position.set(0, .32, .465); tub.add(tbl); const tbl2 = tbl.clone(); tbl2.rotation.y = Math.PI; tbl2.position.z = -.465; tub.add(tbl2);
    r.tubCrate = carrierModel(c, false); r.tubCrate.g.position.set(-.22, .08, 0); r.tubCrate.g.rotation.y = Math.PI / 2; r.tubCrate.g.scale.setScalar(.85); tub.add(r.tubCrate.g); r.tubBird = parrotModel(c, .9); r.tubBird.g.position.set(-.22, .12, 0); r.tubBird.g.rotation.y = -Math.PI / 2; tub.add(r.tubBird.g); r.tubCrate.g.visible = r.tubBird.g.visible = false;
    obj('tub', tub, [-5.5, 4.25], '체험 통', 1.5);
    /* 회색앵무(오르막 벨트 난간) + 구내 방송 마이크 */
    const pr = new THREE.Group(); pr.position.set(11.0, 0, 2.5); P.add(pr); r.perch = { x: 11.0, y: incY(2.5) + .47, z: 2.5 }; r.bird = parrotModel(c, 1.25); r.bird.g.position.set(r.perch.x, r.perch.y, r.perch.z); r.bird.g.rotation.y = -Math.PI / 2 - .4; P.add(r.bird.g);
    pr.add(at(hitBox(c, .5, .6, .5), 0, r.perch.y + .2, 0)); const mic = new THREE.Group(); mic.position.set(11.05, incY(3.3) + .45, 3.3); S.add(mic); mic.add(at(box(.22, .3, .14, M(0x263238)), 0, 0, 0)); mic.add(rod(c, [0, .15, 0], [-.12, .45, -.12], .012, M(0x111111), 5)); mic.add(at(sph(.04, M(0x222222), 8), -.12, .47, -.12));
    r.micLed = at(sph(.03, M(0x330000, { e: 0xff1744, ei: 1.5 }), 8), -.115, .07, 0); mic.add(r.micLed); const ml = label(c, .4, .12, '구내 방송', '#263238', '#ffffff', 12); ml.position.set(-.12, -.05, 0); ml.rotation.y = -Math.PI / 2; mic.add(ml); obj('parrot', pr, [8.8, 2.5], '난간 위 회색 새', 2.0);
    r.shoulder = parrotModel(c, .55); r.shoulder.g.visible = false; P.add(r.shoulder.g);
    /* 반려동물 칸: 부서진 이동장·돌봄 쪽지·큰 우리 */
    const pt = new THREE.Group(); pt.position.set(-11.6, 0, -6.0); P.add(pt); pt.add(at(box(.9, .6, 1.3, M(0x6d4c41, { r: .7 })), 0, .3, 0)); r.crate = carrierModel(c, true); r.crate.g.position.set(0, .6, 0); r.crate.g.rotation.y = Math.PI / 2; pt.add(r.crate.g); col(-11.6, -6.0, .6); obj('crate', pt, [-10.15, -6.0], '부서진 새 이동장', 1.4);
    const pl = label(c, 2.0, .34, '🐾 반려동물 수하물', '#5d4037', '#fff8e1', 17); pl.position.set(-11.0, 2.6, -7.95); S.add(pl);
    const nb = new THREE.Group(); nb.position.set(-9.0, 0, -7.93); P.add(nb); nb.add(at(box(1.0, .7, .03, M(0xb98b55, { r: .9 })), 0, 1.5, 0)); const note = new THREE.Mesh(new THREE.PlaneGeometry(.34, .44), new THREE.MeshBasicMaterial({ color: 0xfff3e0 })); note.position.set(-.15, 1.5, .02); note.rotation.z = .06; nb.add(note); nb.add(at(sph(.02, M(0xd32f2f), 6), -.15, 1.7, .03)); const nph = new THREE.Mesh(new THREE.PlaneGeometry(.22, .16), new THREE.MeshBasicMaterial({ color: 0x9e9e9e })); nph.position.set(.25, 1.55, .02); nb.add(nph); obj('note', nb, [-9.0, -6.6], '돌봄 쪽지 게시판', 1.4);
    const cgG = new THREE.Group(); cgG.position.set(-12.0, 0, -1.2); P.add(cgG); cgG.add(at(box(1.1, .02, 1.4, M(0x37474f)), 0, .01, 0)); for (let i = 0; i <= 7; i++) for (const k of [-1, 1]) cgG.add(at(box(.02, 1.0, .02, M(0x9e9e9e, { m: .7 })), k * .55, .5, -.7 + i * .2)); for (const y of [.02, 1.0]) for (const k of [-1, 1]) cgG.add(at(box(.02, .02, 1.4, M(0x9e9e9e, { m: .7 })), k * .55, y, 0)); cgG.add(at(box(1.1, .02, 1.4, M(0x9e9e9e, { m: .7 })), 0, 1.0, 0)); col(-12.0, -1.2, .75); obj('cage', cgG, [-10.55, -1.2], '큰 동물 우리', 1.4);
    /* 엑스선 모니터 책상, 수하물 수레, 분류 고리, 장식 나선 미끄럼 */
    const xd = new THREE.Group(); xd.position.set(1.3, 0, -6.9); P.add(xd); xd.add(at(box(1.6, .8, .7, M(0x546e7a, { r: .6 })), 0, .4, 0)); const xs = new THREE.Mesh(new THREE.PlaneGeometry(.9, .55), new THREE.MeshBasicMaterial({ map: c.ctex(300, 180, (q, w, h) => { q.fillStyle = '#0a2a1a'; q.fillRect(0, 0, w, h); q.strokeStyle = '#7fffb0'; q.lineWidth = 3; q.strokeRect(70, 60, 160, 70); TXT(q, '엑스선 검사 · 대기 중', w / 2, 160, 18, '#7fffb0'); }) })); xs.position.set(0, 1.15, .1); xs.rotation.x = -.25; xd.add(xs); col(1.3, -6.9, .6); obj('xray', xd, [1.3, -5.45], '엑스선 모니터', 1.4);
    const ct = new THREE.Group(); ct.position.set(7.0, 0, -6.6); P.add(ct); for (const dx of [-1.4, 0]) { ct.add(at(box(1.2, .06, .8, M(0x607d8b, { m: .5 })), dx, .4, 0)); for (const k of [-1, 1]) ct.add(at(box(1.2, .5, .04, M(0x607d8b, { m: .5 })), dx, .65, k * .4)); ct.add(at(box(.5, .36, .3, M([0x8e24aa, 0x2e7d32][dx ? 0 : 1], { r: .6 })), dx - .2, .62, 0)); for (const kx of [-1, 1]) for (const kz of [-1, 1]) { const w = at(cyl(.1, .1, .06, M(0x111111), 10), dx + kx * .45, .1, kz * .35); w.rotation.x = Math.PI / 2; ct.add(w); } }
    ct.add(at(box(1.0, .7, .8, M(0xfbc02d, { r: .5 })), 1.3, .45, 0)); ct.add(at(box(.6, .5, .7, M(0x263238, { r: .3 })), 1.3, 1.05, 0)); col(6.4, -6.6, .6); col(7.6, -6.6, .6); obj('carts', ct, [7.0, -5.05], '수하물 수레', 1.4);
    const so = carouselModel(c); so.position.set(0, 0, .3); so.scale.set(1.4, 1.5, 1.2); P.add(so); for (const x of [-2.4, 0, 2.4]) col(x, .3, 1.35); obj('sorter', so, [0, 2.45], '분류 고리 컨베이어', 1.6);
    const chuteG = new THREE.Group(); chuteG.position.set(11.0, 0, -6.4); P.add(chuteG); const cpts = []; for (let k = 0; k <= 60; k++) { const a = k / 60 * Math.PI * 3; cpts.push([1.0 * Math.cos(a), 4.0 - 3.4 * k / 60, 1.0 * Math.sin(a)]); } chuteG.add(new THREE.Mesh(troughGeo(c, cpts, .32), M(0xb0bec5, { r: .4, m: .5, side: THREE.DoubleSide }))); chuteG.add(at(cyl(.12, .12, 4.4, M(0x607d8b), 8), 0, 2.2, 0)); col(11.0, -6.4, 1.3); obj('chute', chuteG, [9.0, -5.9], '나선 미끄럼(공사 중)', 1.5);
    /* 들어온 직원 문(잠김) */
    const d3 = new THREE.Group(); d3.position.set(-10.0, 0, 7.95); P.add(d3); d3.add(at(box(1.08, 2.25, .08, M(0x546e7a, { r: .5, m: .4 })), 0, 1.125, 0)); d3.add(at(box(.3, .06, .06, M(0xcfd8dc, { m: .8 })), .3, 1.05, -.06)); d3.add(at(sph(.03, M(0x330000, { e: 0xff1744, ei: 1 }), 8), -.42, 1.35, -.06)); obj('door3', d3, [-10.0, 7.2], '잠긴 직원 문', 1.3);
    for (const [x, y, z, I, D] of [[-9, 4.5, 4.4, 9, 13], [-10, 4, -5.2, 7, 10], [9.3, 4.2, 2.6, 8, 11], [1, 6, -.5, 9, 15], [3, 4, -6.4, 5, 9], [10.2, 4.6, -4.6, 6, 9]]) { const L = new THREE.PointLight(0xffe2b8, I, D, 1.4); L.position.set(x, y, z); P.add(L); }
    r.tint = screenTint(c, 0x22ff88); P.add(r.tint);
    P.add(flatten(c, S));
    return r;
  },
  objects: {
    note(a, sel) { if (sel) { a.wrongItem(); return; } a.done('note'); a.look('🦜 구름이 돌봄 쪽지', careHTML() + '<p class="small">쪽지 옆 사진 속 회색앵무는… 꼬리가 빨개요!</p>', 'care'); },
    parrot(a, sel) {
      if (a.flag('birdFound')) { a.toast('난간 위는 이제 비어 있어요. 구름이는 나와 함께!', 1600); return; }
      if (sel === 'peanut') { a.take('peanut'); a.setFlag('birdFound'); a.done('parrot'); const r = a.refsOf(2); if (r) r.flyT = 0; a.toast('“구름아, 착하지!” 땅콩을 내밀자 구름이가 포르르 날아와 내 어깨에 앉았어요!', 2600); setTimeout(() => a.give('bird', '구름이가 내 어깨 위에 앉았어요.'), 1800); setTimeout(() => a.give('mapC', '구름이가 부리에 물고 있던 종이를 툭 떨어뜨렸어요. ‘길 지도 ③’!'), 3600);
        setTimeout(() => a.look('🦜 유령 방송의 정체', '<p>어깨 위 회색앵무가 또랑또랑 외쳐요. “<b>구름새호 0편, 탑승을 시작합니다!</b>”</p><p>오르막 벨트 옆 <b>구내 방송 마이크</b>에 빨간 ON 불이 켜져 있었어요. 이 새가 마이크 앞에서 할아버지의 행사 연습 방송을 따라 한 소리가 옛 터미널 전체에 울려 퍼진 거예요. <b>유령 방송의 정체는 회색앵무 구름이!</b></p>' + routeSVG([0, 0, 1]) + '<p class="small">구름이가 떨어뜨린 종이는 길 지도의 오른쪽 조각이었어요.</p>', 'reveal'), 5200); return; }
      if (sel) { a.wrongItem(); return; }
      a.look('🦜 난간 위 회색 새', '<p>오르막 벨트 난간 위에 꼬리가 빨간 <b>회색 새</b>가 앉아 고개를 갸웃거려요. 부리에 <b>종이 한 장</b>을 물고 있어요.</p><p>바로 옆 기둥의 <b>구내 방송 마이크</b>에 빨간 ON 불… 새가 마이크에 대고 외쳐요. “구름새호 0편, 탑승을 시작합니다!”</p><p class="small">벨트 너머라 손이 닿지 않아요. 새가 스스로 내려오게 할 방법이 없을까요?</p>', 'birdSeen'); },
    crate(a, sel) { if (a.flag('gotCrate')) { a.toast('탁자 위는 비어 있어요.', 1300); return; } if (sel) { a.wrongItem(); return; } a.setFlag('gotCrate'); a.done('crate'); a.give('crate', '문고리가 헐거운 새 이동장이에요. 문이 자꾸 덜렁 열려요.'); },
    power(a, sel) {
      if (a.flag('power')) { a.toast('전원이 들어와 있어요. 벨트가 웅— 돌아가요.', 1500); return; }
      if (sel) { a.wrongItem(); return; }
      a.lock({ type: 'pick', title: '⚡ 체험 벨트 전원판', intro: powerIntroHTML(), items: [0, 1, 2, 3, 4, 5].map(i => ({ k: 'c' + (i + 1), n: CIRCUIT_N[i], svg: circuitCard(i) })), need: ['c2', 'c4'],
        ok: '위이잉— 벨트 모터 둘이 힘차게 돌기 시작했어요!', onSolve: () => { a.setFlag('power'); a.done('power'); } }); },
    route(a, sel) {
      if (a.flag('route')) { a.toast('길 설정 완료! 출발 → 3번 벨트.', 1500); return; }
      if (sel && !/^map[ABC]$/.test(sel)) { a.wrongItem(); return; }
      if (!a.flag('power')) { a.toast('화면이 꺼져 있어요. 먼저 옆의 <b>전원판</b>을 켜야 해요.', 2000); return; }
      const have = [a.has('mapA'), a.has('mapB'), a.has('mapC')]; if (!have.every(Boolean)) { a.look('🗺️ 체험 통 길 설정', routeIntroHTML(have) + '<p class="small">“길 지도 조각 세 개를 맞추면 길이 보여요.” 조각은 대합실, 비행기, 이곳에 하나씩 흩어져 있대요.</p>'); return; }
      a.lock({ type: 'dir', title: '🗺️ 체험 통 길 설정 — 마지막 문제', intro: routeIntroHTML([1, 1, 1]), answer: ['up', 'right', 'down', 'right', 'down', 'up', 'right'],
        ok: '삐빅! 길 설정 완료. “체험 통 → 3번 벨트(새 터미널 도착장)”', no: '출발에서 3번 벨트까지 막다른 곳 없이 이어지는 길을 먼저 찾고, ◆를 지날 때마다 나아가는 방향을 눌러요.',
        onSolve: () => { a.setFlag('route'); a.done('route'); a.take('mapA'); a.take('mapB'); a.take('mapC'); } }); },
    tub(a, sel) {
      const r = a.refsOf(2); if (r && r.rideT !== undefined) return;
      if (!a.flag('power')) { a.toast('벨트 전원이 꺼져 있어요. 제어대의 <b>전원판</b>부터!', 1800); return; }
      if (!a.flag('route')) { a.toast('통이 어디로 갈지 정하지 않았어요. 제어대의 <b>길 설정 화면</b>을 먼저!', 2000); return; }
      if (!a.has('birdCrate')) { a.toast(a.has('bird') ? '어깨 위 구름이가 벨트에서 날아가 버리면 큰일! <b>이동장</b>에 넣어서 함께 타요.' : a.flag('birdFound') ? '구름이를 이동장에 넣어서 함께 타요.' : '그 회색 새를 두고 갈 순 없어요. 꼭 데려가요!', 2200); return; }
      if (sel && sel !== 'birdCrate') { a.wrongItem(); return; }
      a.take('birdCrate'); a.setFlag('ride'); a.done('tub'); if (r) r.rideT = 0; a.toast('구름이 이동장을 꼭 안고 체험 통에 쏙! 안전 손잡이를 잡아요.', 2000); },
    xray(a) { a.toast('엑스선 모니터: 가방 속이 초록빛 그림자로 보이는 화면이에요. 지금은 대기 중.', 2000); },
    carts(a) { a.toast('주인 기다리는 가방을 실은 수하물 수레예요. 태풍 때문에 다들 멈춰 섰어요.', 2000); },
    sorter(a) { a.toast('분류 고리 컨베이어: 가방을 목적지별로 나누는 기계예요. 지금은 멈춰 있어요.', 2000); },
    cage(a) { a.toast('큰 개가 타는 우리예요. 텅 비어 있어요.', 1600); },
    chute(a) { a.toast('나선 미끄럼(공사 중)… 새 터미널 쪽에도 이런 게 있대요.', 1800); },
    door3(a) { a.toast('문이 잠겼어요. 되돌아갈 수 없어요. 앞으로!', 1600); },
  },
  onFrame(dt, tt, a) {
    const r = a.refsOf(2); if (!r || !r.P) return; const C = r.camR, THREE = a.THREE; const S = a.S || {};
    const live = !!(S.started && !S.won && S.room === 2); r.live = live;
    /* 번개(높은 창) + 천둥 */
    const f = Math.min(1, flashLevel(tt)); r.winM.color.setRGB(.1 + f * .8, .14 + f * .82, .21 + f * .79); r.hemi.intensity = .62 + f * .5; const n = Math.floor(tt / FLASH_P); if (r.thunderN !== n && tt - n * FLASH_P - (1.5 + flashSeed(n) * 5.5) > 1.6) { r.thunderN = n; if (live) { a.beep(46, 1.2, 'sawtooth', .04); } }
    /* 벨트 */
    const pow = a.flag('power'); if (pow) r.belts.forEach(t => t.offset.y = (t.offset.y - dt * .9) % 1); r.pwLed.material.emissive.setHex(pow ? 0x00e676 : 0xff1744); const rm = a.flag('route') ? r.roT[2] : pow ? r.roT[1] : r.roT[0]; if (r.roScr.material.map !== rm) { r.roScr.material.map = rm; r.roScr.material.needsUpdate = true; }
    r.crate.g.visible = !a.flag('gotCrate');
    /* 앵무새: 난간 → (땅콩) → 어깨 */
    const bd = r.bird, found = a.flag('birdFound'); const hasB = a.has && a.has('bird');
    if (!found) { bd.g.visible = true; bd.head.rotation.z = Math.sin(tt * 1.7) * .3; bd.head.rotation.y = Math.sin(tt * .9) * .5; bd.g.position.y = r.perch.y + Math.abs(Math.sin(tt * 3)) * .015; bd.wings.forEach((w, i) => w.rotation.z = (i ? -1 : 1) * (Math.sin(tt * 2) > .97 ? .8 : .05));
      r.micLed.material.emissiveIntensity = 1 + Math.max(0, Math.sin(tt * 6)); if (live && C) { const d = Math.hypot(C.position.x - 11, C.position.z - 2.5); if (r.talkT === undefined) r.talkT = tt + 6; if (d < 9 && tt > r.talkT && !modalOn()) { r.talkT = tt + 22; a.beep(784, .12, 'sine', .04); setTimeout(() => a.beep(988, .12, 'sine', .04), 140); a.toast(r.talked ? '🦜 “구름새호 0편, 탑승을 시작합니다!” … “구름아, 착하지!”' : '📢 바로 머리 위에서 또렷하게: “구름새호 0편, 탑승을 시작합니다!” — 오르막 벨트 난간 위에 무언가가!', 3000); r.talked = 1; } } }
    else if (r.flyT !== undefined && C) { r.flyT += dt; const u = Math.min(1, r.flyT / 1.4); const tgt = shoulderPos(THREE, C); const p0 = new THREE.Vector3(r.perch.x, r.perch.y, r.perch.z); const p = p0.lerp(tgt, sm(u, 0, 1)); p.y += Math.sin(u * Math.PI) * .8; bd.g.position.copy(p); bd.g.lookAt(tgt.x, bd.g.position.y, tgt.z); const fl = .5 + .5 * Math.sin(tt * 24); bd.wings.forEach((w, i) => w.rotation.z = (i ? -1 : 1) * (.2 + 1.1 * fl)); if (u >= 1) { r.flyT = undefined; bd.g.visible = false; } }
    else bd.g.visible = false;
    const sb = r.shoulder; sb.g.visible = !!(found && r.flyT === undefined && hasB && r.rideT === undefined && C); if (sb.g.visible) { const p = shoulderPos(THREE, C); sb.g.position.copy(p); sb.g.quaternion.copy(C.quaternion); sb.g.rotateY(Math.PI); sb.head.rotation.y = Math.sin(tt * 1.3) * .6; }
    /* 체험 통 타기 */
    if (a.flag('ride') && r.rideT === undefined) r.rideT = 0;
    if (r.rideT === undefined) { tintUpdate(r.tint, C, 0); return; }
    rideFrame3(dt, tt, a, r);
  },
};
function shoulderPos(THREE, C) { const v = new THREE.Vector3(.27, -.3, -.36).applyQuaternion(C.quaternion); return v.add(C.position); }
function rideFrame3(dt, tt, a, r) {
  const THREE = a.THREE, C = r.camR, R = r.ride; r.rideT += dt; const t = r.rideT;
  heroesOf(r).forEach(h => h.visible = false);
  if (r.rs === undefined) { r.rs = 0; r.rv = 0; r.yawS = undefined; }
  const s = r.rs, k = R.s; let target = t < 1.6 ? 0 : s < k.inc ? 3.0 : s < k.top ? 2.2 : s < k.portal ? 3.4 : s < k.sp ? 4.5 : s < k.chute ? 6.5 : s < k.car ? 5.0 : 1.4;
  target = Math.min(target, Math.sqrt(2 * 1.0 * Math.max(0, R.total - s)) + .05);
  r.rv += clamp(target - r.rv, -4.0 * dt, 3.0 * dt); r.rs = Math.min(R.total, r.rs + Math.max(0, r.rv) * dt); if (r.rs >= R.total - .02 && r.arrT === undefined) r.arrT = t;
  const p = rideAt(R, r.rs), q = rideAt(R, Math.min(R.total, r.rs + 1.2)); const hx = q.x - p.x, hz = q.z - p.z, hy = q.y - p.y, hl = Math.hypot(hx, hz);
  let yaw = hl > 1e-3 ? Math.atan2(-hx, -hz) : (r.yawS ?? 0); if (r.yawS === undefined) r.yawS = yaw; let dy2 = yaw - r.yawS; dy2 = Math.atan2(Math.sin(dy2), Math.cos(dy2)); r.yawS += dy2 * Math.min(1, dt * 5);
  const pitch0 = clamp(Math.atan2(hy, Math.max(.2, hl)) * .7, -.5, .5); const inSp = r.rs > k.sp && r.rs < k.chute; const roll = inSp ? .22 * sm(r.rs, k.sp, k.sp + 3) * (1 - sm(r.rs, k.chute - 3, k.chute)) : 0;
  r.tub.position.set(p.x, p.y, p.z); r.tub.rotation.set(0, r.yawS + Math.PI / 2, 0); r.tubCrate.g.visible = r.tubBird.g.visible = r.arrT === undefined || t - r.arrT < 1.0;
  let yawC = r.yawS, pitch = pitch0 - .12; if (r.arrT !== undefined) { const e = t - r.arrT; const w = sm(e, .2, 1.6); let d = Math.PI - yawC; d = Math.atan2(Math.sin(d), Math.cos(d)); yawC += d * w; pitch = pitch * (1 - w) + .02 * w; }
  pitch += Math.sin(t * 2.1) * .008; C.position.set(p.x, p.y + .9, p.z); C.rotation.set(pitch, yawC, -roll); r.cam = { x: p.x, z: p.z, y: p.y + .9, yaw: yawC, pitch };
  /* 엑스선: 초록 화면 */
  const inX = r.rs > k.xr0 && r.rs < k.xr1 + .4; tintUpdate(r.tint, C, inX ? .42 : 0);
  /* 알림 */
  if (t > 1.7 && !r.m0) { r.m0 = 1; a.toast('덜컹— 벨트가 움직여요! 체험 통 출발!', 1800); }
  if (r.rs > k.inc + 1 && !r.m1) { r.m1 = 1; a.toast('끼릭끼릭… 오르막 벨트를 타고 높이높이!', 1800); }
  if (inX && !r.m2) { r.m2 = 1; a.toast('엑스선 검사기 통과! 화면에 내 뼈와 구름이 뼈가 찍혔대요 🦴', 2400); }
  if (r.rs > k.portal && !r.m3) { r.m3 = 1; a.toast('고무 커튼을 뚫고 새 터미널 연결 터널로!', 1800); }
  if (inSp && !r.m4) { r.m4 = 1; a.toast('슝— 빙글빙글 나선 미끄럼! 구름이가 “꺄악!” 하고 따라 해요.', 2400); }
  /* 도착 */
  r.people.forEach((h, i) => { if (h.arms && h.arms[1]) h.arms[1].rotation.z = (r.arrT !== undefined ? 2.4 : .2) + .4 * Math.sin(tt * 7 + i * 1.3) * (r.arrT !== undefined ? 1 : .1); });
  if (r.arrT !== undefined) { const e = t - r.arrT; r.sign.visible = e > .3;
    if (e > .3 && !r.m5) { r.m5 = 1; a.toast('새 터미널 3번 벨트에 도착! “찾았다!” 엄마 아빠가 달려와요!', 2600); }
    const fb = r.tubBird; if (e > 1.0) { fb.g.visible = true; if (fb.g.parent !== r.P) { r.P.add(fb.g); fb.g.scale.setScalar(1.25); } const u = clamp((e - 1.0) / 1.5, 0, 1); const a0 = new THREE.Vector3(p.x, p.y + .4, p.z), a1 = new THREE.Vector3(-54.35, ARR_Y + 1.2, -2.0); const pp = a0.lerp(a1, sm(u, 0, 1)); pp.y += Math.sin(u * Math.PI) * .9; fb.g.position.copy(pp); if (u < 1) { fb.g.lookAt(a1.x, pp.y, a1.z); const fl = .5 + .5 * Math.sin(tt * 24); fb.wings.forEach((w, i) => w.rotation.z = (i ? -1 : 1) * (.2 + 1.1 * fl)); } else { fb.wings.forEach(w => w.rotation.z = 0); fb.g.rotation.set(0, Math.PI, 0); } }
    if (e > 2.8 && !r.m6) { r.m6 = 1; a.toast('“구름아!” 하랑이가 활짝 웃고, 할아버지가 모자를 벗어 인사하세요.', 2800); }
    if (!r.fade) { r.fade = fader({ THREE }); r.P.add(r.fade); } fadeTo(r, sm(e, 4.6, 6.0)); if (e > 6.2 && !r.wonT) { r.wonT = 1; if (!(a.S && a.S.won)) a.win(); } }
}
/* ===================== 내보내기 ===================== */
export default {
  id: 'g6-airport-3d', title: '0번 탑승구의 유령 방송', emoji: '🛫', subtitle: '6학년 · 사회 · 수학 · 과학', grade: 6, homeUrl: '../../',
  theme: { gold: '#ffd54f', night: '#0a0d16', panel: 'rgba(14,20,34,.94)', box1: '#1f5fa8', box2: '#0d2a4a', line: 'rgba(144,202,249,.45)' },
  story: '<p>여름 방학 첫날 밤, 우리 가족은 시드니에 사는 이모를 만나러 <b>바다새 국제공항</b>에 왔어요. 그런데 큰 <b>태풍</b> 때문에 비행기가 새벽 5시로 미뤄졌어요.</p><p>대합실 의자에서 한 아이가 할아버지 손을 꼭 잡고 울고 있었어요. “구름아… 구름아!”</p><p>그때, 내일 박물관으로 문을 연다는 공사 중인 <b>옛 터미널</b> 쪽에서 낡은 안내 방송이 흘러나왔어요. “구름새호 <b>0편</b>, 탑승을 시작합니다…” 사람들이 수군거렸어요. “50년 전 태풍 치던 밤에 떠나지 못한 <b>유령 비행기</b>래. 태풍이 오면 유령 기장이 마지막 승객을 부른대.”</p><p>궁금해서 가림막 틈으로 살짝 들어간 순간— 번쩍! 정전과 함께 <b>방화 셔터</b>가 쿵 내려왔어요.</p><p><b>옛 공항을 빠져나가 가족에게 돌아가요!</b> 유령 방송의 정체도 밝혀 봐요.</p>',
  winText: '<p>체험 통이 고무 커튼을 뚫고 빙글빙글 미끄러져… 새 터미널 <b>3번 수하물 벨트</b> 위로 쏙! 가방을 기다리던 사람들이 깜짝 놀라 손뼉을 쳤어요. 엄마 아빠가 달려와 나를 꼭 안아 주셨어요.</p><p>“구름아!” 아까 울던 아이 <b>하랑</b>이가 이동장을 열자, 회색앵무가 하랑이 어깨로 포르르 날아올라 외쳤어요. “구름새호 0편, 탑승을 시작합니다!” — 유령 방송의 정체는 말 따라 하기 선수 <b>구름이</b>였어요.</p><p>하랑이 할아버지가 내 손을 잡으셨어요. “고맙구나. 내가 바로 50년 전 0편 기장 <b>윤바람</b>이란다. 네가 푼 문제들은 내일 박물관 개관 행사 ‘<b>0편 탈출 대작전</b>’ 문제였지.” 할아버지가 빙긋 웃으셨어요. “그날 밤 0편은 떠나지 못한 게 아니라, <b>떠나지 않은</b> 거란다. 승객 52명이 모두 무사했으니 그걸로 충분했지.”</p><p>태풍이 지나간 새벽, 우리 비행기도 무사히 날아올랐어요. 창밖 구름 위로… 구름새 한 마리가 함께 나는 것 같았어요. ✈️</p>',
  titles: ['🏅 명예 기장', '🦜 앵무새 구조대', '🧭 위도·경도 항해사', '🧳 수하물 벨트 승객'],
  items: {
    pass: { n: '크레파스 탑승권', e: '🎫', d: '구름새 항공 0편, 승객: 구름이, 좌석 12C, 탑승구 0. 귀퉁이에 콕콕 찍힌 자국.' },
    staffCard: { n: '직원 카드', e: '🪪', d: '‘수하물 처리장 · 직원 전용’ 문을 여는 카드.' },
    tie: { n: '케이블 타이', e: '➰', d: '튼튼한 플라스틱 끈. 헐거운 것을 꽉 묶을 수 있어요.' },
    mapA: { n: '길 지도 조각 ①', e: '🧩', d: '체험 통 길 지도의 왼쪽 조각(출발).' },
    mapB: { n: '길 지도 조각 ②', e: '🧩', d: '체험 통 길 지도의 가운데 조각.' },
    mapC: { n: '길 지도 조각 ③', e: '🧩', d: '체험 통 길 지도의 오른쪽 조각(3번 벨트).' },
    peanut: { n: '땅콩 봉지', e: '🥜', d: '‘구름이 간식’이라고 쓰인 땅콩 봉지.' },
    crate: { n: '부서진 이동장', e: '🧺', d: '문고리가 헐거워 문이 자꾸 열리는 새 이동장. 무언가로 묶으면 쓸 수 있겠어요.' },
    crateFix: { n: '고친 이동장', e: '🧳', d: '케이블 타이로 문고리를 꽉 묶은 이동장.' },
    bird: { n: '어깨 위 구름이', e: '🦜', d: '내 어깨에 앉은 회색앵무. 날아가기 전에 이동장에 넣어 줘요.' },
    birdCrate: { n: '이동장 속 구름이', e: '🐦', d: '안전하게 이동장에 들어간 구름이. 함께 나가요!' },
  },
  combos: [
    ['crate', 'tie', 'crateFix', '케이블 타이로 헐거운 문고리를 꽉 묶었어요. 이동장 완성! 🧳'],
    ['bird', 'crateFix', 'birdCrate', '“구름아, 들어가자!” 구름이가 이동장 속으로 쏙. 문도 꽉 닫혔어요. 🐦'],
  ],
  rooms: [room1, room2, room3],
};
