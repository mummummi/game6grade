/* 멈뭄미쌤의 3D 방탈출 엔진 v2
   - 게임 하나 = 방 여러 개 (문으로 다음 방 · 이전 방 이동)
   - 방 안 물건 조사(헛다리 포함), 소지품 고르기 → 물건에 쓰기, 소지품끼리 합치기
   - 수첩(본 단서 다시 보기), 자물쇠 여러 종류, 방마다 단계 힌트
   - 기록(이름·시간·힌트) 순위, 이어하기 저장 */
import { dressPerson } from './person.js?v=1';
import { natureKit, tintGeo } from './nature.js?v=2';
import * as THREE from 'three';
import { installGfx, EXPO } from './gfx.js?v=1';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
/* 물건의 실제 모양으로 바닥 높이를 재려면 빠른 광선 검사(three-mesh-bvh)가 필요해요. 못 불러오면 예전처럼 평평한 바닥으로 움직여요. */
let BVH = false;
import('https://cdn.jsdelivr.net/npm/three-mesh-bvh@0.7.8/build/index.module.js').then(m => { THREE.BufferGeometry.prototype.computeBoundsTree = m.computeBoundsTree; THREE.Mesh.prototype.raycast = m.acceleratedRaycast; BVH = true; }).catch(() => { });

const $ = id => document.getElementById(id);
export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const rnd = (a, b) => a + Math.random() * (b - a);
export function ctex(w, h, draw, rep) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; }
/* 화질: 터치 기기(태블릿)는 기본 '부드럽게'(low) — 저장된 선택이 있으면 그걸 따라요 */
const QK = 'esc3d2-q'; const TOUCHDEV = (() => { try { return matchMedia('(pointer:coarse)').matches; } catch (e) { return false; } })();
let QSAVED = null; try { QSAVED = localStorage.getItem(QK); } catch (e) { }
/* 학급·전체 순위 서버 주소 (Supabase). 비어 있으면 이 기기 기록만 보여요. */
export const RANK_URL = 'https://uvikvcarmmgwfpozyiuc.supabase.co/rest/v1/rpc/class_hub?apikey=sb_publishable_tDX54KOnJmTtVW1HaURZEA_5om8ZP8x'; /* 게임교실 학급 연결 서버 (멈뭄미) */
export const LOWQ = QSAVED !== 'high'; /* 기본은 편안하게(렉 적음), 선명하게는 직접 골라야 켜져요 */
const toLambert = m => { if (!m || !m.isMeshStandardMaterial) return m; const n = new THREE.MeshLambertMaterial({ color: m.color, map: m.map, emissive: m.emissive, emissiveIntensity: m.emissiveIntensity, emissiveMap: m.emissiveMap, side: m.side, transparent: m.transparent, opacity: m.opacity, alphaTest: m.alphaTest, alphaMap: m.alphaMap, vertexColors: m.vertexColors, depthWrite: m.depthWrite }); n.name = m.name; n.userData = m.userData; return n; };
export const M = (c, o = {}) => { const m = M0(c, o); m.userData.shine = (o.m ?? 0) >= .3 ? .42 : (o.r ?? .7) <= .35 ? .2 : 0; return m; };
const M0 = (c, o = {}) => LOWQ ? new THREE.MeshLambertMaterial({ color: c, map: o.map || null, emissive: o.e ?? 0x000000, emissiveIntensity: o.ei ?? 1, side: o.side ?? THREE.FrontSide, transparent: !!o.t, opacity: o.op ?? 1 }) : new THREE.MeshStandardMaterial({ color: c, roughness: o.r ?? .7, metalness: o.m ?? 0, map: o.map || null, emissive: o.e ?? 0x000000, emissiveIntensity: o.ei ?? 1, side: o.side ?? THREE.FrontSide, transparent: !!o.t, opacity: o.op ?? 1 });
export const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
export const cyl = (rt, rb, h, m, s = 24) => new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, s), m);
export const sph = (r, m, s = 24) => new THREE.Mesh(new THREE.SphereGeometry(r, s, Math.max(8, s * .66 | 0)), m);
export const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };
export function faceTo(g, x, z, tx = 0, tz = 0) { g.position.set(x, 0, z); g.lookAt(tx, 0, tz); return g; }
export const byName = (g, n) => { let f = null; g.traverse(o => { if (!f && o.name === n) f = o; }); return f; };
export const josa = (w, a, b) => { const c = String(w).replace(/[^가-힣0-9a-zA-Z]+$/, '').slice(-1).charCodeAt(0); if (c >= 0xac00 && c <= 0xd7a3) return w + ((c - 0xac00) % 28 ? a : b); return w + a; };
const fmt = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/* ---------- 방 꾸미기 도우미 (벽·바닥·천장) ---------- */
export function rectRoom(ctx, { hw, hd, h, floor, wall, ceil, wallRep = 2.6 }) {
  const { THREE, scene } = ctx;
  const f = new THREE.Mesh(new THREE.PlaneGeometry(hw * 2, hd * 2), M(0xffffff, { map: floor, r: .7 })); f.rotation.x = -Math.PI / 2; scene.add(f);
  const c = new THREE.Mesh(new THREE.PlaneGeometry(hw * 2, hd * 2), ceil && ceil.isTexture ? M(0xffffff, { map: ceil, r: .9 }) : M(ceil ?? 0xf1f5f9, { r: .9 })); c.rotation.x = Math.PI / 2; c.position.y = h; scene.add(c);
  [[0, -hd, 0, hw * 2], [0, hd, Math.PI, hw * 2], [-hw, 0, Math.PI / 2, hd * 2], [hw, 0, -Math.PI / 2, hd * 2]].forEach(([x, z, ry, w]) => { let mat; if (wall && wall.isTexture) { const t = wall.clone(); t.wrapS = THREE.RepeatWrapping; t.repeat.set(w / wallRep, 1); t.needsUpdate = true; mat = M(0xffffff, { map: t, r: .85 }); } else mat = M(wall ?? 0xe2e8f0, { r: .85 }); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, h / 2, z); m.rotation.y = ry; scene.add(m); });
}

function shell(cfg) {
  document.title = cfg.title + ' 방탈출';
  for (const k in cfg.theme || {}) document.documentElement.style.setProperty('--' + k, cfg.theme[k]);
  const keys = cfg.keysHelp || [['움직이기', '왼쪽 화면 누르고 끌기 · W A S D'], ['둘러보기', '오른쪽 화면 끌기 · 마우스 끌기'], ['조사하기', '노란 버튼 · 물건 누르기 · E'], ['물건 쓰기', '아래 소지품을 골라 놓고 물건 누르기'], ['점프', '⤴ 점프 버튼 · 스페이스 바']];
  document.body.insertAdjacentHTML('beforeend', `
<canvas id="c"></canvas><div id="fade"></div>
<div class="hud"><div class="ttl"><b>${cfg.emoji} ${esc(cfg.title)}</b><span><span id="roomName"></span> · <span id="clock">00:00</span></span></div>
 <div class="hudr">${cfg.homeUrl ? `<a class="sbtn home" href="${cfg.homeUrl}" aria-label="모음집 홈으로" title="모음집 홈으로 (진행 상황은 저장돼요)">🏠</a>` : ''}<button class="sbtn" id="resBtn" type="button" style="display:none">🏆 결과</button><button class="sbtn" id="hintBtn" type="button">💡 힌트 <b id="hintN">0</b></button><button class="sbtn" id="noteBtn" type="button">📒 수첩</button><button class="sbtn two" id="viewBtn" type="button" aria-label="시점 바꾸기" title="누르면 1인칭/3인칭이 바뀌어요 (V키)"><span>👀 1인칭</span><small>누르면 3인칭</small></button><button class="sbtn two" id="qBtn" type="button" aria-label="화질 바꾸기" title="누르면 화질이 바뀌어요">${LOWQ ? '<span>⚡ 편안하게</span><small>렉이 적어요</small>' : '<span>✨ 선명하게</span><small>렉 걸릴 수 있어요</small>'}</button></div></div>
<div class="cross" id="cross"></div><div class="joy" id="joy"><i></i></div>
<div class="ctrl"><button id="jumpBtn" type="button" aria-label="점프">⤴<small>점프</small></button><button id="act" type="button">조사하기</button></div>
<div class="inv" id="inv" aria-label="소지품"></div>
<div id="toast" role="status" aria-live="polite"></div>
<div class="ov on" id="intro"><div class="box intro"><h2><span>${cfg.emoji} ${esc(cfg.title)}</span>${cfg.homeUrl ? `<a class="ghost lnk" href="${cfg.homeUrl}" style="font-size:15px;min-height:40px">🏠 홈으로</a>` : ''}</h2><p class="sub2">${esc(cfg.subtitle || '')} · 방 ${cfg.rooms.length}개</p>${cfg.story}
 <div class="keys">${keys.map(([a, b]) => `<div><b>${a}</b><br>${b}</div>`).join('')}</div>
 <div class="acts" id="introActs"><button class="big" id="startBtn" type="button" disabled>3D 소품 불러오는 중…</button></div>
 <div id="introRec"></div></div></div>
<div class="ov" id="modal"><div class="box" id="mbox"></div></div>`);
}

export async function runGame(cfg) {
  shell(cfg);
  const KEY = 'esc3d2-' + cfg.id, RKEY = 'esc3d2-rec-' + cfg.id;
  const isTouch = matchMedia('(pointer:coarse)').matches;
  const PR = .3;
  const renderer = new THREE.WebGLRenderer({ canvas: $('c'), antialias: !LOWQ, powerPreference: 'high-performance', precision: LOWQ ? 'mediump' : 'highp' });
  let PRX = LOWQ ? Math.min(devicePixelRatio, 1) : Math.min(devicePixelRatio, isTouch ? 1.5 : 2); renderer.setPixelRatio(PRX);
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(70, 1, .05, 80); camera.rotation.order = 'YXZ';
  function resize() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w < h ? 82 : 70; camera.updateProjectionMatrix(); }
  addEventListener('resize', resize); resize();

  /* 모델 불러오기 (모든 방) */
  const MODELS = {}; const MLIST = [...new Set(cfg.rooms.flatMap(r => r.models || []))];
  { const ld = new GLTFLoader(); let n = 0; const sb = $('startBtn'); const base = cfg.modelBase || 'models/';
    const heroBase = cfg.heroBase || '../engine/models/'; const ALL = [...MLIST, 'hero', 'people', 'nature'];
    await Promise.all(ALL.map(k => new Promise(res => { const bs = k === 'hero' || k === 'people' || k === 'nature' ? heroBase : base; const ok = g => { MODELS[k] = g.scene; g.scene.traverse(o => { if (o.isMesh && o.material) o.material = LOWQ ? (Array.isArray(o.material) ? o.material.map(toLambert) : toLambert(o.material)) : o.material.clone(); }); n++; sb.textContent = `3D 소품 불러오는 중… ${n}/${ALL.length}`; res(); }, fail = () => { n++; res(); };
      ld.load(`${bs}${k}.glb`, ok, undefined, () => { import(new URL(`${bs}${k}.glb.js`, location.href).href).then(m => { const s = atob(m.default), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); ld.parse(u.buffer, '', ok, fail); }).catch(fail); }); }))); }
  const NAT = natureKit(THREE, MODELS.nature);
  const MD = k => { if (!MODELS[k]) return null; const c = MODELS[k].clone(true); c.traverse(o => { if (o.isMesh && o.material) o.material = o.material.clone(); }); return c; };

  /* 상태 (이어하기 저장) */
  const fresh = () => ({ v: cfg.saveVer || 1, room: 0, flags: {}, items: [], notes: [], hints: cfg.rooms.map(() => 0), ph: 0, phl: {}, t: 0, started: false, won: false, x: null, z: null, yaw: 0 });
  let S = fresh(); let saved = null; try { saved = JSON.parse(localStorage.getItem(KEY)); } catch (e) { } if (saved && (saved.v || 1) !== (cfg.saveVer || 1)) saved = null;
  const save = () => { try { S.y = footY; localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
  let sel = null;

  /* 소리 */
  let ac = null; function beep(f = 660, d = .12, type = 'sine', v = .08) { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; g.gain.value = v; o.connect(g); g.connect(ac.destination); const t = ac.currentTime; g.gain.exponentialRampToValueAtTime(.0001, t + d); o.start(t); o.stop(t + d); } catch (e) { } }
  const good = () => { beep(660, .12); setTimeout(() => beep(880, .12), 110); setTimeout(() => beep(1175, .2), 220); }, bad = () => beep(180, .25, 'square', .05);

  /* 3인칭 캐릭터 · 손전등 */
  const hero = new THREE.Group(); { const skin = M(0xf2c9a0), hood = M(cfg.heroColor ?? 0x3f7be0), pants = M(0x2b2f45); const lg = [-.1, .1].map(x => { const l = at(box(.14, .5, .16, pants), x, .5, 0); l.geometry.translate(0, -.25, 0); hero.add(l); return l; }); hero.userData.legs = lg; hero.add(at(cyl(.22, .26, .6, hood), 0, .8, 0)); const ar = [-.3, .3].map(x => { const a = at(box(.1, .48, .12, hood), x, 1.05, 0); a.geometry.translate(0, -.22, 0); hero.add(a); return a; }); hero.userData.arms = ar; hero.add(at(sph(.24, skin), 0, 1.36, 0)); hero.add(at(new THREE.Mesh(new THREE.SphereGeometry(.255, 20, 12, 0, Math.PI * 2, 0, Math.PI * .55), M(0x3a2418)), 0, 1.38, .02)); for (const x of [-.08, .08]) hero.add(at(sph(.03, M(0x111111), 8), x, 1.38, -.22)); hero.add(at(box(.3, .32, .12, M(0xffc85a)), 0, .9, .24)); }
  if (MODELS.hero) { const hm = MODELS.hero; hm.scale.setScalar(.88); const L = ['L', 'R'].map(s => byName(hm, 'hero_leg' + s)), A = ['L', 'R'].map(s => byName(hm, 'hero_arm' + s)); if (L[0] && A[0]) { hero.clear(); hero.add(hm); hero.userData.legs = L; hero.userData.arms = A; hero.userData.head = byName(hm, 'hero_head'); } }
  hero.visible = false; scene.add(hero);
  /* 학급 모음집 캐릭터(아바타)를 3인칭 주인공으로 — 앞/뒤 그림을 겹쳐 그린 판을 카메라 쪽으로 돌려 보여 줘요 */
  const AVB = cfg.avatarBase || null, AV_ORD = { f: ['k', 'o', 's', 'hd', 'h', 'w'], b: ['o', 's', 'hd', 'h', 'w', 'k'] };
  const PRESETS = [['p1', '탐험가 민트', { hd: 'hd0', o: 'o2', s: 's1' }], ['p2', '탐험가 체리', { hd: 'hd2', o: 'o3', s: 's0' }], ['p3', '탐험가 별', { hd: 'hd1', o: 'o1', s: 's2', h: 'h0' }], ['p4', '탐험가 해님', { hd: 'hd3', o: 'o0', s: 's3' }]];
  let myLook = null; try { const ad = JSON.parse(localStorage.getItem('av-data')); if (ad && ad.look && ad.look.hd) myLook = ad.look; } catch (e) { }
  const avLayers = (look, v) => AV_ORD[v].map(k => look[k]).filter(Boolean).map(id => `${AVB}${id}_${v}.webp`);
  function avCanvas(look, v) { const c = document.createElement('canvas'); c.width = c.height = 384; const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; const g = c.getContext('2d'); const ls = avLayers(look, v); let i = 0; const next = () => { if (i >= ls.length) return; const im = new Image(); im.onload = () => { g.drawImage(im, 0, 0, 384, 384); tx.needsUpdate = true; i++; next(); }; im.onerror = () => { i++; next(); }; im.src = ls[i]; }; next(); return tx; }
  const avatar = new THREE.Group(); const avMat = new THREE.MeshBasicMaterial({ transparent: true, alphaTest: .4, side: THREE.DoubleSide, depthWrite: true }); const avPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 1.75).translate(0, .72, 0), avMat); avPlane.position.y = 0; avatar.add(avPlane);
  const avShadow = new THREE.Mesh(new THREE.CircleGeometry(.32, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: .25, depthWrite: false })); avShadow.rotation.x = -Math.PI / 2; avShadow.position.y = .02; avatar.add(avShadow);
  avatar.visible = false; scene.add(avatar);
  let useAv = false, avTex = null, camT = null, camSnap = true; let occN = 0, occK = 1, occS = 1; const occR = new THREE.Raycaster(), occO = new THREE.Vector3(), occD = new THREE.Vector3();
  /* 학급 캐릭터 그림에서 머리·옷·바지·신발·피부 색을 뽑아 3D 캐릭터에 입혀요 (그림을 판으로 세우면 각도에 따라 납작해지고 다리를 움직일 수 없어서) */
  function avgColor(src, y0, y1, x0 = 0, x1 = 1) { return new Promise(res => { const im = new Image(); im.onload = () => { try { const c = document.createElement('canvas'); c.width = c.height = 96; const g = c.getContext('2d'); g.drawImage(im, 0, 0, 96, 96); const d = g.getImageData(Math.floor(x0 * 96), Math.floor(y0 * 96), Math.max(1, Math.floor((x1 - x0) * 96)), Math.max(1, Math.floor((y1 - y0) * 96))).data; let r = 0, gg = 0, b = 0, n = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200) { r += d[i]; gg += d[i + 1]; b += d[i + 2]; n++; } res(n > 8 ? [r / n, gg / n, b / n] : null); } catch (e) { res(null); } }; im.onerror = () => res(null); im.src = src; }); }
  async function tintHero(look) {
    const L = k => look[k] ? `${AVB}${look[k]}_f.webp` : null;
    const [hair, hood, pants, shoe] = await Promise.all([L('hd') && avgColor(L('hd'), .2, .45), L('o') && avgColor(L('o'), .45, .63, .3, .7), L('o') && avgColor(L('o'), .66, .82, .3, .7), L('s') && avgColor(L('s'), .8, .95)]);
    const set = (name, rgb, k = 1) => { if (!rgb) return; hero.traverse(o => { if (o.isMesh && o.material && o.material.name === name && o.material.color) o.material.color.setStyle(`rgb(${Math.round(rgb[0] * k)},${Math.round(rgb[1] * k)},${Math.round(rgb[2] * k)})`); }); };
    set('h_hair', hair); set('h_hood', hood); set('h_hood2', hood, .8); set('h_pants', pants || hood, .9); set('h_shoe', shoe);
    /* 모자(h)는 머리에, 손에 든 것(w)은 오른팔에, 등에 멘 것(k)은 몸에 3D 모형으로 붙여요 (머리·팔이 움직이면 같이 움직여요) */
    const hm = MODELS.hero; if (!hm) return;
    const old = []; hm.traverse(o => { if (o.userData.avItem3) old.push(o); }); old.forEach(o => o.removeFromParent());
    const items = await loadAvItems(); const bag = byName(hm, 'bag'), strap = byName(hm, 'hero_h_strap');
    if (bag) bag.visible = true; if (strap) strap.visible = true;
    if (!items) return;
    const SLOT = { h: ['hero_head', 0, 1.15, 0], w: ['hero_armR', .27, 1.02, 0], k: [null, 0, 0, 0] };
    for (const k of ['h', 'w', 'k']) {
      const id = look[k]; if (!id) continue; const src = byName(items, 'it_' + id); if (!src) continue;
      const [node, x, y, z] = SLOT[k]; const parent = node ? byName(hm, node) : hm; if (!parent) continue;
      const c = src.clone(true); c.position.set(-x, -y, -z); c.userData.avItem3 = true; c.traverse(o => { if (o.isMesh) { o.castShadow = true; } });
      parent.add(c); if (k === 'k') { if (bag) bag.visible = false; if (strap) strap.visible = false; }
    }
  }
  let avItemsP = null;
  function loadAvItems() { if (!avItemsP) { const hb = cfg.heroBase || '../engine/models/'; avItemsP = new Promise(res => new GLTFLoader().load(`${hb}avitems.glb?v=2`, g => res(g.scene), undefined, () => res(null))); } return avItemsP; }
  function applyChar(id) { const look = id === 'me' ? myLook : (PRESETS.find(p => p[0] === id) || [])[2]; useAv = false; if (AVB && look && MODELS.hero) tintHero(look); }
  const torch = new THREE.SpotLight(0xfff2cc, 0, 9, .42, .5, 1.5); scene.add(torch); scene.add(torch.target);

  /* 방 만들기 */
  const sparkTex = ctex(64, 64, g => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 30); r.addColorStop(0, '#fff'); r.addColorStop(.25, '#ffe08a'); r.addColorStop(1, '#ffc85a00'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  const RS = cfg.rooms.map((room, i) => {
    const group = new THREE.Group(); group.visible = false; scene.add(group);
    const R = { room, i, group, colliders: [], inter: {}, pickables: [], sparks: [], refs: {} };
    const ctx = { THREE, scene: group, camera, M, box, cyl, sph, at, faceTo, ctex, rnd, MD, nat: NAT, tint: (g, col, light = 0xeadbc4, dark = 0x2b2420) => tintGeo(THREE, g, col, light, dark), byName, dress: inner => { inner.userData.gfxDyn = true; return dressPerson(THREE, MODELS.people, inner); }, rectRoom: o => rectRoom(ctx, o),
      col: (x, z, r) => R.colliders.push({ x, z, r }),
      obj(id, g, pt, label, range = 1.8) { g.traverse(o => { if (o.isMesh) { o.userData.oid = id; R.pickables.push(o); } }); R.inter[id] = { id, g, pt: [pt[0], pt[1]], label, range }; if (cfg.sparkles && id !== 'back' && !(room.decoys || []).includes(id) && !R.sparks.some(s => s[0] === id)) ctx.spark(id, [g.position.x, (room.sparkY || {})[id] ?? 2.0, g.position.z]); },
      spark(id, p) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: sparkTex, transparent: true, depthWrite: false })); s.position.set(...p); s.userData.base = p[1]; group.add(s); R.sparks.push([id, s]); } };
    R.refs = room.build(ctx) || {};
    return R;
  });
  let cur = RS[0];

  /* 상태 도우미 (게임 코드가 쓰는 api) */
  const flag = k => !!S.flags[k];
  const setFlag = (k, v = true) => { S.flags[k] = v; save(); };
  const has = id => S.items.includes(id);
  const itemInfo = id => cfg.items[id] || { n: id, e: '❔' };
  function give(id, msg) { if (has(id)) return; S.items.push(id); save(); drawInv(); good(); toast(`${itemInfo(id).e} <b>${itemInfo(id).n}</b>${josa(itemInfo(id).n, '을', '를').slice(-1)} 얻었어요!${msg ? '<br><small>' + msg + '</small>' : ''}<br><small>아래 소지품에서 골라 쓸 수 있어요.</small>`, 3600); }
  function take(id) { S.items = S.items.filter(x => x !== id); if (sel === id) sel = null; save(); drawInv(); }
  function note(id, title, html) { if (!S.notes.some(n => n.id === id)) { S.notes.push({ id, title, html }); save(); } }
  function drawInv() {
    $('inv').innerHTML = S.items.map(id => { const it = itemInfo(id); return `<button type="button" class="it${sel === id ? ' on' : ''}" data-id="${id}" title="${esc(it.n)}"><span>${it.e}</span><small>${esc(it.n)}</small></button>`; }).join('');
    $('inv').style.display = S.items.length ? '' : 'none';
  }
  $('inv').addEventListener('click', e => { const b = e.target.closest('.it'); if (!b) return; const id = b.dataset.id;
    if (sel && sel !== id) { const c = (cfg.combos || []).find(([a, b2]) => (a === sel && b2 === id) || (a === id && b2 === sel)); if (c) { take(c[0]); take(c[1]); sel = null; give(c[2], c[3]); c[4] && c[4](api); return; } else { toast('두 물건은 합쳐지지 않아요.', 1600); sel = id; drawInv(); return; } }
    sel = sel === id ? null : id; drawInv(); if (sel) { const it = itemInfo(sel); toast(`${it.e} <b>${it.n}</b> 골랐어요.${it.d ? '<br><small>' + it.d + '</small>' : ''}<br><small>쓸 물건을 누르거나, 다른 소지품을 눌러 합쳐 봐요.</small>`, 3200); } });

  let toastT = 0; function toast(s, ms = 2600) { const t = $('toast'); t.innerHTML = s; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), ms); }
  const keys = new Set(), mv = { x: 0, y: 0 };
  let paused = true;
  let inFrame = false;
  function openModal(html, mount) { if (inFrame && S.free) return; /* 자유 놀이 중엔 엔딩 연출이 창을 띄우지 않게 */ $('mbox').innerHTML = html; $('modal').classList.add('on'); paused = true; mv.x = mv.y = 0; keys.clear(); const x = $('mbox').querySelector('.x'); if (x) x.onclick = closeModal; mount && mount($('mbox')); addZoom($('mbox')); }
  function addZoom(box) {
    requestAnimationFrame(() => box.querySelectorAll('svg, img, canvas').forEach(el => {
      if (el.closest('.zw, button, .card, label, .dial')) return; const r = el.getBoundingClientRect(); if (r.width < 140 || r.height < 70) return;
      const wrap = document.createElement('div'); wrap.className = 'zw'; el.parentNode.insertBefore(wrap, el); wrap.appendChild(el);
      const b = document.createElement('button'); b.type = 'button'; b.className = 'zbtn'; b.textContent = '🔍 크게 보기'; wrap.appendChild(b);
      const go = e => { e.preventDefault(); e.stopPropagation(); openZoom(el); }; b.onclick = go; el.style.cursor = 'zoom-in'; el.addEventListener('click', go);
    }));
  }
  function openZoom(el) {
    let z = document.getElementById('zoomv'); if (!z) { z = document.createElement('div'); z.id = 'zoomv'; z.innerHTML = '<div class="zbar"><button type="button" data-z="-1">－</button><button type="button" data-z="1">＋</button><button type="button" class="zx">✕ 닫기</button></div><div class="zin"></div>'; document.body.appendChild(z);
      z.querySelector('.zx').onclick = () => z.classList.remove('on'); z.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { z.k = Math.min(4, Math.max(1, (z.k || 1) + (+b.dataset.z) * .5)); const zc = z.querySelector('.zc'); if (z.k === 1) { zc.style.width = zc.style.height = zc.style.maxWidth = ''; } else { zc.style.width = (z.k * 100) + '%'; zc.style.height = 'auto'; zc.style.maxWidth = 'none'; } });
      z.querySelector('.zin').addEventListener('click', e => { if (e.target.classList.contains('zin')) z.classList.remove('on'); }); }
    const c = el.cloneNode(true); c.classList.add('zc'); c.style.cssText = 'display:block;margin:auto;cursor:default';
    if (c.tagName === 'CANVAS') c.getContext('2d').drawImage(el, 0, 0);
    if (c.tagName === 'svg') { c.removeAttribute('width'); c.removeAttribute('height'); }
    const zin = z.querySelector('.zin'); zin.innerHTML = ''; zin.appendChild(c); z.k = 1; z.classList.add('on');
  }
  function closeModal() { $('modal').classList.remove('on'); paused = !S.started || (S.won && !S.free); }
  const head = t => `<h2><span>${t}</span><button class="x" type="button" aria-label="닫기">✕</button></h2>`;
  function look(title, html, noteId) { if (noteId) note(noteId, title, html); openModal(`${head(title)}${html}${noteId ? '<p class="small">📒 수첩에 적어 두었어요.</p>' : ''}`); }

  /* 문제별 힌트: 정답 정보로 단계별 힌트를 자동으로 만들어요 (o.hint가 있으면 맨 앞에) */
  const strip = h => String(h).replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
  function hintSteps(o) { const t = o.type, H = [].concat(o.hint || []); const box = (arr, k) => arr.map((x, i) => i < k ? `<b>${esc(x)}</b>` : '□').join(' ');
    if (t === 'number' || t === 'text') { const a = String([].concat(o.answer)[0]); const ch = [...a.replace(/\s+/g, '')]; const L = ch.length; const isNum = /^\d+$/.test(a);
      H.push(`정답은 <b>${L}${isNum ? '자리 수' : '글자'}</b>예요. 📒 수첩에 모은 단서와 방 안의 글씨·그림을 다시 살펴봐요.`);
      if (L === 1 && isNum) { const v = +a; H.push(`정답은 <b>${Math.max(0, v - 2)}</b>부터 <b>${v + 2}</b> 사이에 있어요.`); H.push(`정답은 <b>${Math.max(0, v - 1)}</b>, <b>${v}</b>, <b>${v + 1}</b> 중 하나예요.`); }
      else if (L === 2) { H.push(`첫 ${isNum ? '자리' : '글자'}는 <b>${esc(ch[0])}</b>예요 → ${box(ch, 1)}`); }
      else { const h = Math.max(1, Math.floor(L / 2)); H.push(`앞부분은 이렇게 시작해요 → ${box(ch, h)}`); H.push(`마지막 하나만 남았어요! → ${box(ch, L - 1)}`); } }
    else if (t === 'dial') { const a = o.answer, L = a.length; H.push(`다이얼은 <b>${L}칸</b>이에요. 단서에서 ${L}개를 찾아 순서대로 맞춰요.`); H.push(`첫 번째 칸은 <b>${esc(a[0])}</b>예요 → ${box(a, 1)}`); if (L > 2) H.push(`마지막 칸만 남았어요! → ${box(a, L - 1)}`); }
    else if (t === 'order') { const nm = o.order.map(k => (o.items.find(x => x.k === k) || {}).n || k); const L = nm.length; H.push(`모두 <b>${L}개</b>를 차례대로 놓아요. 무엇이 가장 먼저일지 생각해 봐요.`); H.push(`첫 번째는 <b>${esc(nm[0])}</b>예요.`); if (L > 2) H.push(`순서: ${nm.map((x, i) => i < L - 1 ? `${i + 1}.<b>${esc(x)}</b>` : `${i + 1}.□`).join(' ')}`); }
    else if (t === 'pick') { const nm = o.need.map(k => (o.items.find(x => x.k === k) || {}).n || k); const L = nm.length; H.push(`골라야 하는 것은 모두 <b>${L}개</b>예요.`); H.push(`<b>${esc(nm[0])}</b>은(는) 꼭 골라야 해요.`); if (L > 2) H.push(`정답에 들어가는 것: ${nm.slice(0, L - 1).map(x => `<b>${esc(x)}</b>`).join(', ')} + 하나 더!`); else if (L === 2) H.push(`나머지 하나는 <b>${esc(nm[1])}</b>예요.`); }
    else if (t === 'match') { const pr = o.left.map((l, i) => `<b>${esc(strip(l))}</b> → <b>${esc(o.right[o.answer[i]])}</b>`); const L = pr.length; H.push(`줄마다 짝이 하나씩 있어요. 가장 확실한 것부터 골라 봐요.`); H.push(pr[0]); if (L > 2) H.push(pr.slice(1, L - 1).join('<br>')); }
    else if (t === 'dir') { const AR = { up: '⬆️', down: '⬇️', left: '⬅️', right: '➡️' }; const a = o.answer.map(d => AR[d]); const L = a.length; H.push(`화살표를 모두 <b>${L}번</b>눌러요.`); H.push(`처음은 ${a[0]}${L > 1 ? ` → ${a[1]}` : ''}로 시작해요.`); if (L > 3) H.push(`${a.slice(0, L - 1).join(' ')} □ — 마지막 하나만 남았어요!`); }
    return H; }

  /* 자물쇠 */
  function lock(o) {
    const t = o.type; let body = '';
    if (t === 'number' || t === 'text') body = `<div class="ansrow"><input id="ans" ${t === 'number' ? 'inputmode="numeric"' : ''} autocomplete="off" placeholder="${esc(o.placeholder || (t === 'number' ? '숫자 입력' : '정답 입력'))}" maxlength="${o.max || 12}"><button class="big" id="ok" type="button">확인</button></div>`;
    else if (t === 'dial') body = `<div class="dials">${o.wheels.map((w, i) => `<div class="dial" data-i="${i}"><button type="button" data-d="-1">▲</button><b>${esc(w[0])}</b><button type="button" data-d="1">▼</button></div>`).join('')}</div><div class="acts" style="justify-content:center"><button class="big" id="ok" type="button">열기</button></div>`;
    else if (t === 'order' || t === 'pick') body = `<div class="cards">${(t === 'order' ? o.items.slice().sort(() => Math.random() - .5) : o.items).map(it => `<button class="card" type="button" data-k="${it.k}">${it.svg || `<span class="ce">${it.e || ''}</span>`}<span>${esc(it.n)}</span></button>`).join('')}</div>${t === 'order' ? `<div class="seq" id="seq">${o.order.map((_, i) => `<div>${i + 1}</div>`).join('')}</div><div class="acts"><button class="ghost" id="rs" type="button">↺ 다시</button></div>` : `<div class="acts" style="justify-content:center"><button class="big" id="ok" type="button">이걸로 확인!</button></div>`}`;
    else if (t === 'match') body = `<div class="match">${o.left.map((l, i) => `<div class="mrow"><span>${l}</span><select data-i="${i}"><option value="">고르기</option>${o.right.map((r, j) => `<option value="${j}">${esc(r)}</option>`).join('')}</select></div>`).join('')}</div><div class="acts" style="justify-content:center"><button class="big" id="ok" type="button">확인</button></div>`;
    else if (t === 'dir') body = `<div class="dirpad"><span></span><button type="button" data-d="up">⬆️</button><span></span><button type="button" data-d="left">⬅️</button><button type="button" data-d="down">⬇️</button><button type="button" data-d="right">➡️</button></div><div class="dirseq" id="dseq"></div><div class="acts" style="justify-content:center"><button class="ghost" id="rs" type="button">↺ 다시</button><button class="big" id="ok" type="button">확인</button></div>`;
    else if (t === 'quiz') body = `<div class="q" id="qq"></div><div class="opts" id="oo"></div>`;
    openModal(`${head(o.title)}${o.intro ? `<div class="intro2">${o.intro}</div>` : ''}${o.q ? `<div class="q">${o.q}</div>` : ''}${body}<div class="msg" id="mm"></div><div class="phw"><div id="phl"></div><button class="ghost phb" id="phb" type="button">💡 이 문제 힌트 보기</button></div>`, root => {
      const mm = root.querySelector('#mm'); let qHint = null;
      const win = () => { mm.className = 'msg ok'; mm.textContent = o.ok || '딸깍! 열렸어요.'; good(); o.onSolve(); setTimeout(closeModal, 1100); };
      const no = (m) => { mm.className = 'msg no'; mm.textContent = m || o.no || '꿈쩍도 안 해요. 다시 생각해 봐요.'; bad(); };
      const norm = s => String(s).replace(/\s+/g, '').toLowerCase();
      if (t === 'number' || t === 'text') { const inp = root.querySelector('#ans'); setTimeout(() => inp.focus(), 50); const go = () => { const v = norm(inp.value); if (!v) return; const ans = [].concat(o.answer).map(norm); ans.includes(v) ? win() : (no(o.wrong ? o.wrong(inp.value) : null), inp.select()); }; root.querySelector('#ok').onclick = go; inp.onkeydown = e => { if (e.key === 'Enter') go(); }; }
      if (t === 'dial') { const st = o.wheels.map(() => 0); root.querySelectorAll('.dial').forEach(d => d.onclick = e => { const b = e.target.closest('button'); if (!b) return; const i = +d.dataset.i, w = o.wheels[i]; st[i] = (st[i] + +b.dataset.d + w.length) % w.length; d.querySelector('b').textContent = w[st[i]]; beep(520, .04); }); root.querySelector('#ok').onclick = () => { const v = st.map((s, i) => o.wheels[i][s]); v.join('|') === o.answer.join('|') ? win() : no(); }; }
      if (t === 'order') { let seq = []; const sq = root.querySelector('#seq'); const draw = () => { [...sq.children].forEach((d, i) => d.textContent = seq[i] ? o.items.find(x => x.k === seq[i]).n : i + 1); root.querySelectorAll('.card').forEach(b => b.classList.toggle('used', seq.includes(b.dataset.k))); }; root.querySelector('.cards').onclick = e => { const b = e.target.closest('.card'); if (!b || seq.includes(b.dataset.k)) return; seq.push(b.dataset.k); beep(520, .05); draw(); if (seq.length === o.order.length) { if (seq.join() === o.order.join()) win(); else { no('순서가 달라요. 다시 놓아 볼까요?'); setTimeout(() => { seq = []; draw(); }, 900); } } }; root.querySelector('#rs').onclick = () => { seq = []; draw(); mm.textContent = ''; }; }
      if (t === 'pick') { const pk = new Set(); root.querySelector('.cards').onclick = e => { const b = e.target.closest('.card'); if (!b) return; const k = b.dataset.k; pk.has(k) ? pk.delete(k) : pk.add(k); b.classList.toggle('on', pk.has(k)); beep(520, .04); }; root.querySelector('#ok').onclick = () => { const want = new Set(o.need); if (pk.size === want.size && [...pk].every(k => want.has(k))) win(); else no([...pk].some(k => !want.has(k)) ? '맞지 않는 것이 섞여 있어요.' : '아직 더 있어요!'); }; }
      if (t === 'match') root.querySelector('#ok').onclick = () => { const v = [...root.querySelectorAll('select')].map(s => s.value === '' ? -1 : +s.value); v.every((x, i) => x === o.answer[i]) ? win() : no(v.includes(-1) ? '아직 고르지 않은 칸이 있어요.' : null); };
      if (t === 'dir') { let seq = []; const ds = root.querySelector('#dseq'); const AR = { up: '⬆️', down: '⬇️', left: '⬅️', right: '➡️' }; const draw = () => ds.textContent = seq.map(d => AR[d]).join(' ') || '화살표를 눌러요'; draw(); root.querySelector('.dirpad').onclick = e => { const b = e.target.closest('button'); if (!b) return; seq.push(b.dataset.d); beep(520, .04); draw(); }; root.querySelector('#rs').onclick = () => { seq = []; draw(); }; root.querySelector('#ok').onclick = () => { seq.join() === o.answer.join() ? win() : (no(), seq = [], setTimeout(draw, 600)); }; }
      { const key = cur.i + ':' + (o.title || '') + ':' + t; const box = root.querySelector('#phl'), hb = root.querySelector('#phb'); const steps = t === 'quiz' ? null : hintSteps(o); S.phl = S.phl || {};
        const render = () => { const n = S.phl[key] || 0; if (steps) { box.innerHTML = steps.slice(0, n).map((h, i) => `<div class="hint"><b>힌트 ${i + 1}</b> ${h}</div>`).join(''); if (n >= steps.length) { hb.textContent = '힌트를 모두 봤어요'; hb.disabled = true; } else hb.textContent = n ? `💡 힌트 더 보기 (${n}/${steps.length})` : '💡 이 문제 힌트 보기'; } };
        render(); hb.onclick = () => { if (steps) { S.phl[key] = (S.phl[key] || 0) + 1; } else { const h = qHint && qHint(); if (!h) { hb.textContent = '더 줄일 보기가 없어요'; hb.disabled = true; setTimeout(() => { hb.disabled = false; hb.textContent = '💡 이 문제 힌트 보기'; }, 1500); return; } box.insertAdjacentHTML('beforeend', `<div class="hint"><b>힌트</b> ${h}</div>`); } S.ph = (S.ph || 0) + 1; $('hintN').textContent = hintTotal(); save(); beep(700, .06); render(); }; }
      if (t === 'quiz') { let i = 0; const qq = root.querySelector('#qq'), oo = root.querySelector('#oo'); let gone = new Set(), qi = -1; qHint = () => { if (qi !== i) { gone = new Set(); qi = i; } const q = o.qs[i]; const wrong = q[1].map((_, k) => k).filter(k => k !== q[2] && !gone.has(k)); if (wrong.length <= 1) return null; const k = wrong[Math.floor(Math.random() * wrong.length)]; gone.add(k); const b = oo.querySelector(`[data-k="${k}"]`); if (b) { b.disabled = true; b.style.opacity = '.3'; b.style.textDecoration = 'line-through'; } return `❌ <b>${strip(q[1][k])}</b>은(는) 정답이 아니에요.${wrong.length - 1 <= 1 ? ' 이제 두 개 중에서 골라 봐요!' : ''}`; };
        const show = () => { gone = new Set(); qi = i; qq.innerHTML = `${o.qs.length > 1 ? `<small>${i + 1} / ${o.qs.length}</small><br>` : ''}${o.qs[i][0]}`; oo.innerHTML = o.qs[i][1].map((x, k) => `<button type="button" data-k="${k}">${x}</button>`).join(''); }; show(); oo.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (+b.dataset.k === o.qs[i][2]) { i++; beep(880, .1); if (i === o.qs.length) win(); else { mm.className = 'msg ok'; mm.textContent = '정답! 다음 문제예요.'; show(); } } else { i = 0; no(o.qs.length > 1 ? '땡! 처음 문제부터 다시 해요.' : '땡! 다시 골라 봐요.'); show(); } }; }
    });
  }

  /* 힌트 · 수첩 */
  function hintTotal() { return S.hints.reduce((a, b) => a + b, 0) + (S.ph || 0); }
  function showHints() { const R = cur.room, n = S.hints[cur.i], H = R.hints || [];
    openModal(`${head('💡 ' + R.name + ' 힌트')}${H.slice(0, n).map((h, i) => `<div class="hint"><b>${i + 1}단계</b> ${h}</div>`).join('') || '<p>막히면 힌트를 열어 보세요. 단계마다 조금씩 더 알려 줘요.</p>'}${n < H.length ? `<div class="acts"><button class="big" id="more" type="button">${n + 1}단계 힌트 열기</button><span class="small">힌트를 열면 기록에 남아요 (지금까지 ${hintTotal()}개)</span></div>` : '<p class="small">이 방의 힌트를 모두 열었어요.</p>'}`, r => { const b = r.querySelector('#more'); if (b) b.onclick = () => { S.hints[cur.i]++; save(); $('hintN').textContent = hintTotal(); showHints(); }; }); }
  function showNotes() { openModal(`${head('📒 수첩')}<p class="small">지금 방: <b>${esc(cur.room.name)}</b> (${cur.i + 1}/${RS.length}) · 힌트 ${hintTotal()}개</p>${S.notes.length ? S.notes.map(n => `<details class="nt"><summary>${n.title}</summary>${n.html}</details>`).join('') : '<p>아직 적어 둔 단서가 없어요. 방 안 물건을 조사해 보세요.</p>'}<p class="small">소지품: ${S.items.length ? S.items.map(id => itemInfo(id).e + ' ' + itemInfo(id).n).join(', ') : '없음'}</p><div class="acts" style="justify-content:center"><button class="ghost" id="unstuck" type="button">🧭 어딘가에 끼었어요! 이 방 처음 자리로</button></div>`, r => { r.querySelector('#unstuck').onclick = () => { closeModal(); enter(cur.i, false); toast('🧭 이 방 처음 자리로 돌아왔어요.', 1800); }; }); }
  $('hintBtn').onclick = () => { if (S.started && !S.won) showHints(); };
  { const rb = $('resBtn'); if (rb) rb.onclick = () => { if (S.won) showResult(); }; }
  $('noteBtn').onclick = () => { if (S.started) showNotes(); };

  /* 기록 */
  const loadRec = () => { try { return JSON.parse(localStorage.getItem(RKEY)) || []; } catch (e) { return []; } };
  const score = r => r.t + r.h * 60;
  function recTable(list, mark) { if (!list.length) return '<p class="small">아직 기록이 없어요. 첫 번째 탈출자가 되어 보세요!</p>'; return `<table class="rec"><thead><tr><th>순위</th><th>이름</th><th>시간</th><th>힌트</th><th>날짜</th></tr></thead><tbody>${list.slice().sort((a, b) => score(a) - score(b)).slice(0, 10).map((r, i) => `<tr${r === mark ? ' class="me"' : ''}><td>${i + 1}</td><td>${esc(r.n)}</td><td>${fmt(r.t)}</td><td>${r.h}</td><td>${esc(r.d)}</td></tr>`).join('')}</tbody></table><p class="small">순위 점수 = 걸린 시간 + 힌트 1개당 1분</p>`; }

  /* 학급·전체 순위 */
  const LSJ = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  const myCls = () => (LSJ('hub-cfg', {}) || {}).cls || '';
  const myPid = () => { let p = ''; try { p = localStorage.getItem('esc3d2-pid') || ''; if (!p) { p = Date.now().toString(36) + Math.random().toString(36).slice(2, 10); localStorage.setItem('esc3d2-pid', p); } } catch (e) { } return p; };
  const myName = () => { try { const n = localStorage.getItem('esc3d2-name'); if (n) return n; } catch (e) { } return ''; };
  const rankUrl = () => cfg.rankUrl || window.ESC_RANK_URL || RANK_URL;
  async function rankCall(body) { const u = rankUrl(); if (!u) return null; let er; for (let i = 0; i < 3; i++) { if (i) await new Promise(k => setTimeout(k, 1200 * i + Math.random() * 1500)); try { const r = await fetch(u, { method: 'POST', body: JSON.stringify(Object.assign({ g: cfg.id, cls: myCls(), pid: myPid() }, body)) }); if (r.status >= 500 || r.status === 429) { er = 'server ' + r.status; continue; } return await r.json(); } catch (e) { er = e; } } return { ok: false, msg: String(er) }; }
  function rankTable(P, label) { if (!P) return `<p class="small">학급 코드로 반에 들어오면 <b>우리 반 순위</b>도 볼 수 있어요.</p>`; if (!P.total) return '<p class="small">아직 기록이 없어요. 첫 번째 탈출자가 되어 보세요!</p>';
    const meLine = P.me ? `<div class="myrank">${label}에서 <b>${P.me.rank}등</b> <small>/ ${P.total}명</small></div>` : `<p class="small">아직 내 기록이 없어요. 기록 남기기를 눌러요!</p>`;
    return `${meLine}<table class="rec"><thead><tr><th>순위</th><th>이름</th><th>시간</th><th>힌트</th></tr></thead><tbody>${P.top.map((r, i) => `<tr${r.me ? ' class="me"' : ''}><td>${i + 1}</td><td>${esc(r.n)}</td><td>${fmt(r.t)}</td><td>${r.h}</td></tr>`).join('')}</tbody></table>${P.me && P.me.rank > P.top.length ? `<p class="small">… 내 기록: ${P.me.rank}등 · ${fmt(P.me.t)} · 힌트 ${P.me.h}개</p>` : ''}`; }
  function rankBox(root, mark) { const box = root.querySelector('#rk'); if (!box) return; let tab = rankUrl() ? (myCls() ? 'cls' : 'all') : 'dev', data = null, msg = '';
    const draw = () => { const tabs = rankUrl() ? [['cls', '🏫 우리 반'], ['all', '🌏 전체'], ['dev', '💻 이 기기']] : [['dev', '💻 이 기기']];
      box.innerHTML = `${tabs.length > 1 ? `<div class="rtabs">${tabs.map(([k, n]) => `<button type="button" data-t="${k}" class="${k === tab ? 'on' : ''}">${n}</button>`).join('')}</div>` : ''}<div class="rbody">${tab === 'dev' ? recTable(loadRec(), mark) : data ? (data.ok ? rankTable(tab === 'cls' ? data.cls : data.all, tab === 'cls' ? '우리 반' : '전체 플레이어') : `<p class="small">순위를 불러오지 못했어요. 인터넷 연결을 확인해 주세요.</p>`) : `<p class="small">${msg || '순위를 불러오는 중…'}</p>`}${tab !== 'dev' ? '<p class="small">순위 점수 = 걸린 시간 + 힌트 1개당 1분 · 내 가장 좋은 기록으로 겨뤄요</p>' : ''}</div>`;
      box.querySelectorAll('.rtabs button').forEach(b => b.onclick = () => { tab = b.dataset.t; draw(); }); };
    draw(); return { set(d) { data = d; draw(); }, load: async (body) => { data = null; draw(); const d = await rankCall(body || { a: 'top' }); if (d) { data = d; draw(); } return d; }, get data() { return data; }, get tab() { return tab; } }; }

  /* 서버 응답을 기다리지 않고, 미리 받아 둔 순위에 내 기록을 넣어 바로 보여 줘요 (서버 답이 오면 바꿔요) */
  function predictRank(d, n, t, h) { if (!d || !d.ok) return null; const sc = t + h * 60; const one = P => { if (!P) return null; const mine = P.me ? P.me.t + P.me.h * 60 : Infinity; if (mine <= sc) return P; const others = P.top.filter(r => !r.me); const list = others.concat([{ n, t, h, me: true }]).sort((a, b) => (a.t + a.h * 60) - (b.t + b.h * 60) || a.t - b.t); const total = P.me ? P.total : P.total + 1; const better = others.filter(r => r.t + r.h * 60 < sc).length; const full = others.length < 10 || better < others.length; return { total, me: full ? { rank: better + 1, t, h } : null, top: list.slice(0, 10) }; };
    return { ok: true, all: one(d.all), cls: d.cls ? one(d.cls) : null }; }
  /* 🏆 스코어보드: 기록을 남기면 화면 가득 반 친구들·전체 기록을 보여 줘요 */
  function showBoard(d, first, pending) { if (!d || !d.ok) return; let tab = first || (d.cls ? 'cls' : 'all'); let el = $('board'); if (!el) { el = document.createElement('div'); el.id = 'board'; document.body.appendChild(el); }
    const medal = ['🥇', '🥈', '🥉'];
    const draw = () => { el.dataset.tab = tab; const P = tab === 'cls' ? d.cls : d.all, lab = tab === 'cls' ? '우리 반' : '전체 플레이어';
      const top = (P && P.top) || [], pod = [top[1], top[0], top[2]], podH = [92, 124, 72], podI = [1, 0, 2];
      el.innerHTML = `<div class="bd-in"><div class="bd-hd"><div class="bd-ttl">🏆 ${esc(cfg.title)} 스코어보드</div><button class="bd-x" type="button" aria-label="닫기">✕</button></div>
        <div class="rtabs">${d.cls ? `<button type="button" data-t="cls" class="${tab === 'cls' ? 'on' : ''}">🏫 우리 반</button>` : ''}<button type="button" data-t="all" class="${tab === 'all' ? 'on' : ''}">🌏 전체</button></div>
        ${!P ? '<p class="bd-empty">학급 코드로 반에 들어오면 우리 반 순위도 볼 수 있어요.</p>' : !P.total ? '<p class="bd-empty">아직 기록이 없어요. 첫 번째 탈출자가 되어 보세요!</p>' : `
        ${P.me ? `<div class="bd-me">${lab}에서 <b>${P.me.rank}등</b><small> / ${P.total}명</small></div>` : `<div class="bd-me"><small>${lab} ${P.total}명이 탈출했어요</small></div>`}
        <div class="bd-pod">${pod.map((r, k) => r ? `<div class="pd${r.me ? ' me' : ''}" style="--h:${podH[k]}px;animation-delay:${.15 + k * .12}s"><div class="pd-m">${medal[podI[k]]}</div><div class="pd-n">${esc(r.n)}</div><div class="pd-t">${fmt(r.t)} · 💡${r.h}</div><div class="pd-b">${podI[k] + 1}</div></div>` : '<div class="pd empty"></div>').join('')}</div>
        <ol class="bd-list" start="4">${top.slice(3).map((r, i) => `<li class="${r.me ? 'me' : ''}" style="animation-delay:${.5 + i * .06}s"><span class="rk">${i + 4}</span><span class="nm">${esc(r.n)}</span><span class="tm">${fmt(r.t)}</span><span class="ht">💡${r.h}</span></li>`).join('')}</ol>
        ${P.me && P.me.rank > top.length ? `<div class="bd-mine">… <b>${P.me.rank}등</b> 나 · ${fmt(P.me.t)} · 💡${P.me.h}</div>` : ''}`}
        ${pending ? '<p class="small bd-pend" style="text-align:center">⏳ 서버에 저장하는 중… 곧 최신 순위로 바뀌어요</p>' : ''}<p class="small" style="text-align:center">순위 점수 = 걸린 시간 + 힌트 1개당 1분 · 각자 가장 좋은 기록으로 겨뤄요</p>
        <div class="acts" style="justify-content:center"><button class="big bd-ok" type="button">확인</button></div></div>`;
      el.querySelectorAll('.rtabs button').forEach(b => b.onclick = () => { tab = b.dataset.t; draw(); });
      const close = () => el.classList.remove('on'); el.querySelector('.bd-x').onclick = close; el.querySelector('.bd-ok').onclick = close; };
    draw(); el.classList.add('on'); if (d && ((d.cls && d.cls.me && d.cls.me.rank <= 3) || (d.all && d.all.me && d.all.me.rank <= 3))) { good(); setTimeout(good, 300); } }

  function win() {
    if (S.won) return; S.won = true; save(); try { localStorage.setItem('esc3d2-done-' + cfg.id, JSON.stringify({ end: Date.now(), t: Math.round(S.t), h: hintTotal() })); localStorage.getItem('class-done-skip-' + cfg.id); } catch (e) { } good(); setTimeout(good, 350);
    cfg.onWin && cfg.onWin(api);
    setTimeout(showResult, 1600);
  }
  let recSaved = null;
  function showResult() {
    {
      const h = hintTotal(); const stars = h === 0 ? 3 : h <= 3 ? 2 : 1; const T = cfg.titles || ['🏆 전설의 탈출 마스터', '🕵️ 명탐정', '🔎 꼬마 탐정', '💪 끈기의 도전자']; const title = h === 0 ? T[0] : h <= 3 ? T[1] : h <= 6 ? T[2] : T[3];
      openModal(`<h2>🎉 탈출 성공!</h2><p class="starline">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</p><p style="text-align:center;font-family:Jua;font-size:22px">칭호: ${title}</p><div class="q" style="text-align:center">걸린 시간 <b>${fmt(S.t)}</b> · 쓴 힌트 <b>${h}개</b><br><small>${cfg.rooms.map((r, i) => `${r.name} ${S.hints[i]}개`).join(' · ')}</small></div>${cfg.winText || ''}
        <p class="small namewarn">⚠️ 여기 적은 이름은 <b>우리 반·전체 순위표에서 다른 친구들에게 보여요.</b> 실명 대신 <b>별명</b>을 적어도 괜찮아요!</p><div class="ansrow"><input id="nm" maxlength="10" placeholder="별명 (예: 번개토끼, 별빛탐정)"><button class="big" id="sv" type="button">기록 남기기</button></div><div id="rk"></div>${rankUrl() ? '<div class="acts" style="justify-content:center"><button class="ghost" id="bigBoard" type="button">🏆 스코어보드 크게 보기</button></div>' : ''}
        <div class="freebox"><b>🗺️ 맵에서 더 놀기</b><p class="small">탈출한 맵을 마음껏 돌아다니며 놀 수 있어요. 가고 싶은 곳을 골라요!</p><div class="acts">${RS.map((R, i) => `<button class="big frb" data-i="${i}" type="button">📍 ${esc(R.room.name)}</button>`).join('')}</div></div>
        <div class="acts"><button class="ghost" id="again" type="button">처음부터 다시</button>${cfg.homeUrl ? `<a class="ghost lnk" href="${cfg.homeUrl}">다른 방탈출 고르기</a>` : ''}</div>`, r => {
        const nm = r.querySelector('#nm'); nm.value = myName(); const RB = rankBox(r, recSaved); { const bb = r.querySelector('#bigBoard'); if (bb) bb.onclick = async () => { bb.disabled = true; const d = RB.data && RB.data.ok ? RB.data : await rankCall({ a: 'top' }); bb.disabled = false; if (d && d.ok) showBoard(d); else toast('순위를 불러오지 못했어요. 인터넷 연결을 확인해 주세요.', 2000); }; } if (rankUrl()) RB.load(); if (recSaved) { r.querySelector('#sv').disabled = true; r.querySelector('#sv').textContent = '저장했어요!'; nm.value = recSaved.n; }
        r.querySelectorAll('.frb').forEach(b => b.onclick = () => freePlay(+b.dataset.i));
        r.querySelector('#sv').onclick = () => { const n = nm.value.trim() || '이름 없음'; try { localStorage.setItem('esc3d2-name', n); } catch (e) { } const d = new Date(); const rec = { n, t: Math.round(S.t), h, d: `${d.getMonth() + 1}/${d.getDate()}` }; recSaved = rec; const list = loadRec(); list.push(rec); try { localStorage.setItem(RKEY, JSON.stringify(list)); } catch (e) { } r.querySelector('#sv').disabled = true; r.querySelector('#sv').textContent = '저장했어요!'; const RB2 = rankBox(r, rec); if (rankUrl()) { const guess = predictRank(RB.data, n, rec.t, h); if (guess) { RB2.set(guess); showBoard(guess, null, true); } rankCall({ a: 'rec', n, t: rec.t, h }).then(d => { if (d && d.ok) { RB2.set(d); showBoard(d, $('board') && $('board').classList.contains('on') ? $('board').dataset.tab : null); } else if (guess) { const el = $('board'); const pe = el && el.querySelector('.bd-pend'); if (pe) pe.textContent = '⚠️ 인터넷이 불안정해서 아직 저장하지 못했어요.'; } }); } };
        r.querySelector('#again').onclick = () => { try { localStorage.removeItem(KEY); } catch (e) { } location.reload(); };
      });
      paused = true;
    }
  }
  /* 탈출 뒤 자유 놀이: 엔딩 연출이 카메라를 붙잡지 않게 하고, 화면을 덮는 까만 막도 걷어요 */
  function freePlay(i) { S.free = true; closeModal(); paused = false; hero.visible = third && !useAv; avatar.visible = third && useAv; const rb = $('resBtn'); if (rb) rb.style.display = ''; if (i !== cur.i) enter(i); else { camSnap = true; } toast('🎈 자유 놀이 시간! 마음껏 돌아다니고 점프해 봐요. 오른쪽 위 🏆 결과 버튼으로 기록을 다시 볼 수 있어요.', 3800); }
  function fadersOf(R) { if (!R._fd) { R._fd = []; R.group.traverse(o => { const m = o.material; if (o.isMesh && m && !Array.isArray(m) && m.side === THREE.BackSide && m.depthTest === false) R._fd.push(o); }); } return R._fd; }

  /* 방 이동 */
  const fadeEl = $('fade');
  function enter(i, fromBack) {
    cur.group.visible = false; cur = RS[i]; cur.group.visible = true; S.room = i;
    const R = cur.room; scene.background = new THREE.Color(R.bg ?? 0x101826); renderer.toneMappingExposure = (R.exposure ?? 1.1) * EXPO; if (R.far == null && cur._autoFar == null) { /* 먼 산·하늘이 잘리지 않게 방 크기에 맞춰 시야 거리를 정해요 */ try { const bb = new THREE.Box3().setFromObject(cur.group); const m = Math.max(Math.abs(bb.min.x), Math.abs(bb.max.x), Math.abs(bb.min.z), Math.abs(bb.max.z)); cur._autoFar = Math.min(700, Math.max(80, isFinite(m) ? m * 1.5 + 30 : 80)); } catch (e) { cur._autoFar = 80; } } camera.far = R.far ?? cur._autoFar ?? 80; camera.updateProjectionMatrix();
    camSnap = true; prepTops(cur); colCache.clear(); cur._cm = null; footY = 0; vy = 0; swimming = false; const st = fromBack && R.backStart ? R.backStart : R.start; S.x = st.x; S.z = st.z; S.yaw = st.yaw || 0; S.pitch = -.05;
    $('roomName').textContent = `${R.name} (${i + 1}/${RS.length})`; save();
    if (S.started && !fromBack && R.intro && !flag('intro:' + i)) { setFlag('intro:' + i); toast(R.intro, 4200); }
  }
  function goRoom(i, fromBack) { fadeEl.classList.add('on'); paused = true; setTimeout(() => { enter(i, fromBack); fadeEl.classList.remove('on'); paused = !S.started || S.won || $('modal').classList.contains('on'); }, 420); }

  const api = { THREE, M, ctex, get S() { return S; }, get refs() { return cur.refs; }, refsOf: i => RS[i].refs, get sel() { return sel; }, flag, setFlag, has, give, take, note, look, lock, toast, beep, good, bad, openModal, closeModal, head, win, goRoom: i => goRoom(i, i < cur.i), next: () => goRoom(cur.i + 1), back: () => goRoom(cur.i - 1, true), done: id => setFlag('done:' + id), wrongItem: () => toast('여기에는 쓸 수 없는 물건이에요.', 1800) };

  /* 입력 */
  const KC = { KeyW: 'w', KeyA: 'a', KeyS: 's', KeyD: 'd', ArrowUp: 'arrowup', ArrowDown: 'arrowdown', ArrowLeft: 'arrowleft', ArrowRight: 'arrowright', KeyE: 'e', KeyV: 'v', Space: ' ', Enter: 'enter', NumpadEnter: 'enter' };
  const keyOf = e => KC[e.code] || (e.key || '').toLowerCase();
  addEventListener('keydown', e => { if ($('modal').classList.contains('on')) { if (e.key === 'Escape') closeModal(); return; } const k = keyOf(e); if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) { keys.add(k); e.preventDefault(); } if (k === 'e' || k === 'enter') { doAct(); e.preventDefault(); } if (k === ' ') { doJump(); e.preventDefault(); } if (k === 'v') toggleView(); });
  addEventListener('keyup', e => { keys.delete(keyOf(e)); keys.delete(e.key.toLowerCase()); if (!keys.size) return; if (!e.code) keys.clear(); });
  /* 움직임이 멈추지 않는 문제 방지: 한글 입력 상태(키 이름이 'ㅈ' 등으로 바뀜)·창 전환·창 띄우기 때 눌린 키와 조이스틱을 모두 풀어요 */
  const stopAll = () => { keys.clear(); mv.x = mv.y = 0; for (const [id, p] of ptr) if (p.joy) ptr.delete(id); const j = $('joy'); if (j) j.style.display = 'none'; };
  addEventListener('blur', stopAll); document.addEventListener('mouseleave', () => { for (const [id, p] of ptr) if (!p.joy) ptr.delete(id); }); document.addEventListener('visibilitychange', () => { if (document.hidden) stopAll(); }); addEventListener('pagehide', stopAll);
  new MutationObserver(() => { if ($('modal').classList.contains('on')) stopAll(); }).observe($('modal'), { attributes: true, attributeFilter: ['class'] });
  const ptr = new Map(), cv = $('c');
  cv.addEventListener('pointerdown', e => { if (paused) return; cv.setPointerCapture(e.pointerId); const joy = e.pointerType !== 'mouse' && e.clientX < innerWidth * .45; ptr.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, joy, moved: 0 }); if (joy) { const j = $('joy'); j.style.display = 'block'; j.style.left = e.clientX + 'px'; j.style.top = e.clientY + 'px'; j.firstElementChild.style.transform = ''; } });
  cv.addEventListener('pointermove', e => { const p = ptr.get(e.pointerId); if (!p || paused) return; if (e.pointerType === 'mouse' && e.buttons === 0) { ptr.delete(e.pointerId); return; } const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; p.moved += Math.abs(dx) + Math.abs(dy); if (p.joy) { let vx = e.clientX - p.sx, vy = e.clientY - p.sy; const l = Math.hypot(vx, vy), m = 50; if (l > m) { vx *= m / l; vy *= m / l; } mv.x = vx / m; mv.y = vy / m; $('joy').firstElementChild.style.transform = `translate(${vx}px,${vy}px)`; } else { const k = e.pointerType === 'mouse' ? .0042 : .006; S.yaw -= dx * k; S.pitch = Math.max(-1.1, Math.min(.9, S.pitch - dy * k)); } });
  const up = e => { const p = ptr.get(e.pointerId); if (!p) return; ptr.delete(e.pointerId); if (p.joy) { mv.x = mv.y = 0; $('joy').style.display = 'none'; } else if (p.moved < 10) tapPick(e.clientX, e.clientY); };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('lostpointercapture', up); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  addEventListener('touchend', e => { if (!e.touches.length) stopAll(); }); addEventListener('touchcancel', () => stopAll());
  const ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
  function tapPick(x, y) { v2.set(x / innerWidth * 2 - 1, -(y / innerHeight) * 2 + 1); ray.setFromCamera(v2, camera); const h = ray.intersectObjects(cur.pickables, false)[0]; if (!h) return; const it = cur.inter[h.object.userData.oid]; if (Math.hypot(S.x - it.pt[0], S.z - it.pt[1]) < it.range + 1.3 || objDist(it, clock.elapsedTime) < 2.2) run(it.id); else toast('조금 더 가까이 가 볼까요?', 1500); }
  function run(id) { const f = cur.room.objects[id]; if (!f) return; const used = sel; f(api, used); }
  let target = null; const doAct = () => { if (!paused && target) run(target.id); }; $('act').onclick = doAct;
  { const qb = $('qBtn'); if (qb) qb.onclick = () => { try { localStorage.setItem(QK, LOWQ ? 'high' : 'low'); } catch (e) { } try { save(); sessionStorage.setItem('esc3d2-resume', KEY); } catch (e) { } toast(LOWQ ? '✨ 선명하게로 바꿔요… (화면이 예쁘지만 렉이 걸릴 수 있어요)' : '⚡ 편안하게로 바꿔요… (렉이 적어요)', 1400); setTimeout(() => location.reload(), 700); }; }
  let third = false; function toggleView() { third = !third; camSnap = true; hero.visible = third && !useAv; avatar.visible = third && useAv; $('viewBtn').innerHTML = third ? '<span>🧍 3인칭</span><small>누르면 1인칭</small>' : '<span>👀 1인칭</span><small>누르면 3인칭</small>'; $('cross').style.display = third ? 'none' : ''; } $('viewBtn').onclick = toggleView;

  /* 시작 화면 */
  if (AVB) {
    const opts = [...(myLook ? [['me', '내 캐릭터', myLook]] : []), ...PRESETS, ['hero', '3D 탐험가', null]];
    let pick = null; try { pick = localStorage.getItem('esc3d2-char'); } catch (e) { } if (!opts.some(o => o[0] === pick)) pick = opts[0][0];
    const thumb = look => look ? `<span class="avt">${avLayers(look, 'f').map(s => `<img src="${s}" alt="">`).join('')}</span>` : '<span class="avt e">🧑‍🚀</span>';
    $('introActs').insertAdjacentHTML('beforebegin', `<div class="chars"><b>🎭 캐릭터 고르기</b>${myLook ? '' : '<small>학급 모음집에서 「내 캐릭터」를 꾸미면 여기서도 그 모습으로 놀 수 있어요!</small>'}<div class="clist">${opts.map(([id, n, look]) => `<button type="button" class="ch${id === pick ? ' on' : ''}" data-id="${id}">${thumb(look)}<span>${esc(n)}</span></button>`).join('')}</div></div>`);
    document.querySelectorAll('.ch').forEach(b => b.onclick = () => { pick = b.dataset.id; document.querySelectorAll('.ch').forEach(x => x.classList.toggle('on', x === b)); try { localStorage.setItem('esc3d2-char', pick); } catch (e) { } beep(700, .05); });
    window.__pickChar = () => pick;
  }
  $('introRec').innerHTML = `<details class="nt"><summary>🏆 이 기기 기록 보기</summary>${recTable(loadRec())}</details>`;
  const sb = $('startBtn'); sb.disabled = false; sb.textContent = !MLIST.length || MLIST.every(k => MODELS[k]) ? '처음부터 시작!' : '처음부터 시작! (간단 그래픽)';
  if (saved && saved.started && !saved.won) $('introActs').insertAdjacentHTML('afterbegin', `<button class="big" id="contBtn" type="button">이어하기 (${esc(cfg.rooms[saved.room]?.name || '')} · ${fmt(saved.t)})</button>`);
  const begin = () => { if (window.__pickChar) { const id = window.__pickChar(); applyChar(id); if (id !== 'hero' && !third) toggleView(); } $('intro').classList.remove('on'); S.started = true; save(); enter(S.room, false); if (S.x != null && saved && S === saved) { } paused = false; drawInv(); $('hintN').textContent = hintTotal(); beep(660, .08); };
  sb.onclick = () => { S = fresh(); try { localStorage.removeItem(KEY); } catch (e) { } begin(); toast(cfg.firstToast || '방 안의 물건을 조사해 단서를 찾아요!', 3600); };
  const cb = $('contBtn'); if (cb) cb.onclick = () => { const keep = { x: saved.x, z: saved.z, yaw: saved.yaw, y: saved.y }; S = saved; begin(); if (keep.x != null) { S.x = keep.x; S.z = keep.z; S.yaw = keep.yaw; if (keep.y > 0) footY = keep.y + .02; /* 계단·발판 위에서 저장했으면 그 높이에서 이어서 시작해요 (바닥 높이로 두면 물건 속에 끼어요) */ } toast('이어서 해요! 📒 수첩에 모은 단서가 있어요.', 3000); };
  { let rk = null; try { rk = sessionStorage.getItem('esc3d2-resume'); sessionStorage.removeItem('esc3d2-resume'); } catch (e) { } if (rk === KEY && cb) setTimeout(() => cb.click(), 150); }

  /* 움직임 */
  function clampIn(x, z, m) { const B = cur.room.bounds; if (B.type === 'circle') { const d = Math.hypot(x, z), lim = B.r - m; if (d > lim) { x *= lim / d; z *= lim / d; } } else { x = Math.max(-B.hw + m, Math.min(B.hw - m, x)); z = Math.max(-B.hd + m, Math.min(B.hd - m, z)); } return [x, z]; }
  let walk = 0;
  /* 높이: 낮은 물건(높이 0.9m 이하) 위에는 점프해서 올라설 수 있어요. 물(room.water) 안에서는 헤엄쳐요. */
  let footY = 0, vy = 0, swimming = false, swimTip = 0, stuckT = 0, ghostT = 0; const DOWN = new THREE.Vector3(0, -1, 0), UPV = new THREE.Vector3(0, 1, 0);
  function prepTops(R) { if (R._tops) return; R._tops = 1; const rc = new THREE.Raycaster(), meshes = []; R.group.updateMatrixWorld(true);
    R.group.traverse(o => { if (!o.isMesh || !o.visible) return; const m = o.material; if (!Array.isArray(m) && (m.visible === false || (m.transparent && (m.opacity ?? 1) < .3))) return; meshes.push(o); });
    const v3 = new THREE.Vector3();
    for (const c of R.colliders) { let top = -1; for (const [ox, oz] of [[0, 0], [.45, 0], [-.45, 0], [0, .45], [0, -.45]]) { rc.set(v3.set(c.x + ox * c.r, 2.6, c.z + oz * c.r), DOWN); rc.far = 2.6; const h = rc.intersectObjects(meshes, false)[0]; if (h) top = Math.max(top, h.point.y); }
      c.top = null; if (top > .15 && top <= .92) { rc.set(v3.set(c.x, top + .06, c.z), UPV); rc.far = 1.7; if (!rc.intersectObjects(meshes, false).length) c.top = top; } } }
  function waterAt(x, z) { const W = cur.room.water; return W && W.inside(x, z) ? W : null; }
  function groundOld(x, z, fy) { let g = 0; const W = waterAt(x, z); if (W) g = Math.max(W.floor(x, z), W.surface - 1.15); for (const c of cur.colliders) if (c.top != null && fy >= c.top - .12 && Math.hypot(x - c.x, z - c.z) < c.r + .05) g = Math.max(g, c.top); return g; }
  /* 높이 지도: 발밑을 위에서 아래로 광선으로 재서 '단단한 구간'을 찾아요. 몸이 들어갈 자리에 물건이 있으면 못 지나가고, 낮은 물건 위에는 올라설 수 있어요. */
  const HC = .2, colCache = new Map(), rcH = new THREE.Raycaster(), hv = new THREE.Vector3(), hn = new THREE.Vector3(), FP = [[0, 0], [.2, 0], [-.2, 0], [0, .2], [0, -.2]];
  const hmOn = () => BVH && cfg.heightmap !== false && cur.room.heightmap !== false;
  function meshesOf(R) { const now = performance.now(); if (R._cm && now - R._cmT < 2500) return R._cm; const arr = []; R.group.updateMatrixWorld(); R.group.traverseVisible(o => { if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || o.userData.noCol) return; const ms = [].concat(o.material); if (ms.every(m => !m || m.visible === false || m.side === THREE.BackSide || (m.transparent && ((m.opacity ?? 1) < .3 || m.depthWrite === false)))) return; const g = o.geometry; if (!g || !g.attributes.position) return; if (!g.boundsTree) { try { g.computeBoundsTree(); } catch (e) { return; } } if (!g.boundsTree) return; const box = new THREE.Box3().setFromObject(o); if (box.min.y > 3.4 || box.max.y < -4) return; arr.push({ o, box, inv: o.matrixWorld.clone().invert(), ds: ms.some(m => m && m.side === THREE.DoubleSide), big: Math.max(box.max.x - box.min.x, box.max.z - box.min.z) > 40 }); }); R._cm = arr; R._cmT = now; return arr; }
  const lray = new THREE.Ray(), wray = new THREE.Ray(), hp = new THREE.Vector3();
  function column(x, z) { const kx = Math.floor(x / HC), kz = Math.floor(z / HC), k = kx * 65536 + kz, now = clock.elapsedTime; const e = colCache.get(k); if (e && now - e.t < 1.2) return e.iv;
    const cx = (kx + .5) * HC, cz = (kz + .5) * HC; wray.origin.set(cx, 3.4, cz); wray.direction.set(0, -1, 0); const hits = [];
    for (const en of meshesOf(cur)) { const b = en.box; if (cx < b.min.x || cx > b.max.x || cz < b.min.z || cz > b.max.z) continue; lray.copy(wray).applyMatrix4(en.inv); let hs = []; try { hs = en.o.geometry.boundsTree.raycast(lray, THREE.DoubleSide); } catch (err) { continue; } for (const h of hs) { if (!h.face) continue; hp.copy(h.point).applyMatrix4(en.o.matrixWorld); if (hp.y > 3.4 || hp.y < -3.6) continue; hn.copy(h.face.normal).transformDirection(en.o.matrixWorld); hits.push([hp.y, hn.y, en.ds ? 1 : en.big ? 2 : 0]); } }
    hits.sort((a, b) => b[0] - a[0]);
    const iv = []; let top = null; for (const [y, ny, ds] of hits) { if (ds === 2) { /* 아주 큰 바깥 지형: 발밑 바닥으로만 써요 */ if (ny > .25) iv.push([y - .08, y, 1]); continue; } if (ds) { if (ny > .25 && top === null) iv.push([y - .08, y]); continue; } if (ny > .25) { if (top === null) top = y; } else if (ny < -.25) { if (top !== null) { iv.push([y, top]); top = null; } } }
    if (top !== null) iv.push([-99, top]); if (!iv.length) iv.push([-99, 0]); if (colCache.size > 8000) colCache.clear(); colCache.set(k, { t: now, iv }); return iv; }
  function standAt(x, z, fy, step) { let g = -99; for (const [b, t, fl] of column(x, z)) { if (t <= fy + step) { if (t > g) g = t; } else if (!fl && b < fy + 1.5) return null; } return g === -99 ? 0 : g; }
  function footAt(x, z, fy) { const step = swimming ? .65 : .32; let g = -99; for (const [ox, oz] of FP) { const v = standAt(x + ox, z + oz, fy, step); if (v === null) return null; if (v > g) g = v; } const W = waterAt(x, z); if (W) g = Math.max(g, W.surface - 1.15); for (const c of cur.colliders) if (c.top != null && fy >= c.top - .12 && Math.hypot(x - c.x, z - c.z) < c.r + .05) g = Math.max(g, c.top); return g; }
  function groundAt(x, z, fy) { if (!hmOn()) return groundOld(x, z, fy); const g = footAt(x, z, fy); if (g !== null) return g;
    /* 의자 같은 물건에 몸이 걸친 자리: 맨바닥(0)으로 꺼지지 않게, 발밑에 있는 가장 높은 바닥을 찾아 서요 */
    let h = groundOld(x, z, fy); for (const [ox, oz] of FP) for (const [, t] of column(x + ox, z + oz)) if (t <= fy + .32 && t > h) h = t; return h; }
  function move(dt) { let f = 0, s = 0; if (keys.has('w') || keys.has('arrowup')) f++; if (keys.has('s') || keys.has('arrowdown')) f--; if (keys.has('d') || keys.has('arrowright')) s++; if (keys.has('a') || keys.has('arrowleft')) s--; f -= mv.y; s += mv.x; const l = Math.hypot(f, s); if (l > 1) { f /= l; s /= l; } const sy = Math.sin(S.yaw), cy = Math.cos(S.yaw), sp = (cfg.speed ?? 2.5) * (swimming ? .62 : 1); let nx = S.x + (-sy * f + cy * s) * sp * dt, nz = S.z + (-cy * f - sy * s) * sp * dt; for (const c of cur.colliders) { if (c.top != null && footY >= c.top - .12) continue; const dx = nx - c.x, dz = nz - c.z, d = Math.hypot(dx, dz), m = c.r + PR; if (d < m && d > 1e-4) { nx = c.x + dx / d * m; nz = c.z + dz / d * m; } } [nx, nz] = clampIn(nx, nz, .5);
    if (hmOn() && ghostT <= 0) { if (footAt(S.x, S.z, footY) !== null) { const ok = (x, z) => footAt(x, z, footY) !== null; if (!ok(nx, nz)) { if (ok(nx, S.z)) nz = S.z; else if (ok(S.x, nz)) nx = S.x; else { nx = S.x; nz = S.z; } } } }
    else if (cur.room.water) { const hi = (x, z) => groundAt(x, z, footY) - footY > .55; if (hi(nx, nz)) { if (!hi(nx, S.z)) nz = S.z; else if (!hi(S.x, nz)) nx = S.x; else { nx = S.x; nz = S.z; } } }
    /* 혹시 사방이 막힌 틈에 끼면(점프로도 못 나오면) 잠깐 통과해서 빠져나오게 해요 */
    if (ghostT > 0) ghostT -= dt; else if (l > .3 && nx === S.x && nz === S.z && hmOn()) { stuckT += dt; if (stuckT > 1.2) { stuckT = 0; let free = false; for (let a = 0; a < 8 && !free; a++) { const x = S.x + Math.cos(a * Math.PI / 4) * .35, z = S.z + Math.sin(a * Math.PI / 4) * .35; for (const fy of [footY, footY + .96]) if (footAt(x, z, fy) !== null && !cur.colliders.some(c => !(c.top != null && fy >= c.top - .12) && Math.hypot(x - c.x, z - c.z) < c.r + PR)) free = true; } if (!free) { ghostT = 1.5; toast('끼어 버렸네요! 잠깐 빠져나갈게요.', 1500); } } } else stuckT = 0;
    S.x = nx; S.z = nz; walk = Math.min(1, l); }
  function vertical(dt) { const gnd = groundAt(S.x, S.z, footY); if (footY > gnd + .001 || vy > 0) { vy -= (swimming ? 6 : 13) * dt; if (swimming && vy < -2.5) vy = -2.5; footY += vy * dt; if (footY <= gnd) { footY = gnd; vy = 0; } } else if (footY < gnd) { footY = Math.min(gnd, footY + dt * 5); vy = 0; }
    const W = waterAt(S.x, S.z); const sw = !!W && footY < W.surface - .25; if (sw && !swimming) { beep(240, .12, 'sine', .05); if (!swimTip) { swimTip = 1; toast('🏊 첨벙! 헤엄치는 중이에요. 얕은 쪽으로 걸어 나오거나 점프해서 나와요.', 2800); } } swimming = sw; }
  /* 물체 둘레 어디서든 가까이 가면 조사할 수 있게: 물체의 실제 크기(바닥 평면)를 재서 가장자리까지의 거리도 봐요 */
  const _bx = new THREE.Box3(), _bc = new THREE.Vector3(); let _bt = -1;
  function objFoot(it, now) { if (it._ft == null || now - it._ft > .6) { it._ft = now; _bx.setFromObject(it.g); if (_bx.isEmpty()) { it._c = null; } else { _bx.getCenter(_bc); const hx = Math.min(6, (_bx.max.x - _bx.min.x) / 2), hz = Math.min(6, (_bx.max.z - _bx.min.z) / 2); it._c = [_bc.x, _bc.z, hx, hz]; } } return it._c; }
  function objDist(it, now) { const f = objFoot(it, now); if (!f) return 1e9; const dx = Math.max(0, Math.abs(S.x - f[0]) - f[2]), dz = Math.max(0, Math.abs(S.z - f[1]) - f[3]); return Math.hypot(dx, dz); }
  function findTarget() { let best = null, bd = 1e9; const now = clock.elapsedTime; const fx = -Math.sin(S.yaw), fz = -Math.cos(S.yaw); for (const id in cur.inter) { const it = cur.inter[id]; const dx = it.pt[0] - S.x, dz = it.pt[1] - S.z, d = Math.hypot(dx, dz); let ok = false, score = 1e9;
      if (d <= it.range + .3 && (d < 1.0 || (dx * fx + dz * fz) / (d || 1) > -.05)) { ok = true; score = d; }
      const od = objDist(it, now); if (od < 1.25) { const f = it._c; const ox = f[0] - S.x, oz = f[1] - S.z, ol = Math.hypot(ox, oz) || 1; if (od < .55 || (ox * fx + oz * fz) / ol > -.35) { ok = true; score = Math.min(score, od + .4); } }
      if (ok && score < bd) { bd = score; best = it; } } return best; }

  const clock = new THREE.Clock(), tmp = new THREE.Vector3(); let saveT = 0;
  let fpsN = 0, fpsT = 0, lowTip = 0; const air = () => vy !== 0 || footY > groundAt(S.x, S.z, footY) + .02;
  function doJump() { if (paused || !S.started || (S.won && !S.free) || (air() && !swimming)) return; vy = swimming ? 3.2 : 5.0; footY += .001; }
  { const jb = $('jumpBtn'); if (jb) { const go = e => { e.preventDefault(); e.stopPropagation(); doJump(); }; jb.addEventListener('pointerdown', go); jb.addEventListener('touchstart', go, { passive: false }); } }
  const gfx = installGfx({ scene, renderer, hero, get cur() { return cur; }, get third() { return third; }, get footY() { return footY; }, get swim() { return swimming; } });
  function frame() {
    const dt = Math.min(clock.getDelta(), .05), tt = clock.elapsedTime;
    if (!paused) { if (!S.won) S.t += dt; move(dt); vertical(dt); $('clock').textContent = fmt(S.t); saveT += dt; if (saveT > 3) { saveT = 0; save(); } } else walk = 0;
    const tg = S.started && !paused ? findTarget() : null; if (tg !== target) { target = tg; $('act').classList.toggle('show', !!tg); }
    if (tg) $('act').textContent = sel ? `${itemInfo(sel).e} ${tg.label}에 쓰기` : `🔍 ${tg.label}`;
    if (S.x != null) {
      if (third && useAv) { const tx = avTex.b; if (avMat.map !== tx) { avMat.map = tx; avMat.needsUpdate = true; } avatar.position.set(S.x, footY + Math.abs(Math.sin(tt * 8)) * .035 * walk, S.z); avatar.rotation.set(0, 0, 0); }
      if (third) { hero.position.set(S.x, 0, S.z); hero.rotation.y = S.yaw; const sw = Math.sin(tt * 10) * .55 * walk; hero.userData.legs[0].rotation.x = sw; hero.userData.legs[1].rotation.x = -sw; hero.userData.arms[0].rotation.x = -sw * .8; hero.userData.arms[1].rotation.x = sw * .8; hero.position.y = Math.abs(Math.sin(tt * 10)) * .03 * walk * (air() ? 0 : 1) + footY; if (hero.userData.head) hero.userData.head.rotation.z = Math.sin(tt * 1.3) * .04; const bx = Math.sin(S.yaw), bz = Math.cos(S.yaw); const D3 = 3.0; let [cx, cz] = clampIn(S.x + bx * D3, S.z + bz * D3, .35); for (const cl of cur.colliders) { const dx = cx - cl.x, dz = cz - cl.z, d = Math.hypot(dx, dz); if (d < cl.r + .15 && d > 1e-4) { cx = cl.x + dx / d * (cl.r + .15); cz = cl.z + dz / d * (cl.r + .15); } } const nearB = 1 - Math.min(1, Math.hypot(cx - S.x, cz - S.z) / D3); { /* 캐릭터와 카메라 사이에 벽·문이 끼면 카메라를 앞으로 당겨요 */ const dd = Math.hypot(cx - S.x, cz - S.z); if ((occN = (occN + 1) % 4) === 0 && dd > .3) { occO.set(S.x, footY + 1.45, S.z); occD.set(cx - S.x, .45, cz - S.z).normalize(); occR.set(occO, occD); occR.camera = camera; occR.far = dd + .4; let hd = 99; let hits = []; try { hits = occR.intersectObject(cur.group, true); } catch (e) { } for (const h of hits) { const o = h.object, m = o.material; if (!o.isMesh || !o.visible || h.distance < .35) continue; if (Array.isArray(m) ? false : (m.transparent && (m.opacity ?? 1) < .5) || m.alphaMap) continue; hd = h.distance; break; } occK = hd < 99 ? Math.max(.12, (hd - .3) / (dd + .4)) : 1; } occS += (occK - occS) * Math.min(1, dt * (occK < occS ? 14 : 3)); if (camSnap) occS = occK; cx = S.x + (cx - S.x) * occS; cz = S.z + (cz - S.z) * occS; } const near = 1 - Math.min(1, Math.hypot(cx - S.x, cz - S.z) / D3); const ty = footY + 1.75 + nearB * 1.0 + Math.max(0, near - nearB) * .3 - S.pitch * 1.4; const la = 1.4 * (1 - near * .7); if (!camT || camSnap) { camT = new THREE.Vector3(cx, ty, cz); camSnap = false; } camT.lerp(tmp.set(cx, ty, cz), 1 - Math.exp(-dt * 10)); camera.position.copy(camT); camera.lookAt(S.x - bx * la, footY + 1.05 - near * .45 + S.pitch * 1.4, S.z - bz * la); }
      if (third && useAv) { avPlane.quaternion.copy(camera.quaternion); const st = Math.abs(Math.sin(tt * 8)); avPlane.scale.set(1 - (st - .5) * .03 * walk, 1 + (st - .5) * .05 * walk, 1); }
      if (!third) { camera.position.set(S.x, (cfg.eye ?? 1.45) + Math.sin(tt * 9) * (swimming ? .05 : .025) * (swimming ? 1 : walk) * (air() && !swimming ? 0 : 1) + footY, S.z); camera.rotation.set(S.pitch || 0, S.yaw, 0); }
    }
    const tOn = sel === 'torch' || sel === 'uv'; torch.intensity = tOn ? 40 : 0; torch.color.set(sel === 'uv' ? 0x9b6bff : 0xfff2cc); if (tOn) { torch.position.copy(camera.position); camera.getWorldDirection(tmp); torch.target.position.copy(camera.position).addScaledVector(tmp, 4); }
    for (const [id, sp] of cur.sparks) { sp.visible = !flag('done:' + id) && !flag(id) && !flag(id + cur.i); sp.position.y = sp.userData.base + Math.sin(tt * 2.4 + sp.position.x) * .07; const s = .36 + Math.sin(tt * 4 + sp.position.z) * .06; sp.scale.set(s, s, s); }
    const fp = S.free ? [S.x, S.z, S.yaw, S.pitch, camera.position.clone(), camera.quaternion.clone()] : null;
    inFrame = true; try { cur.room.onFrame && cur.room.onFrame(dt, tt, api); } finally { inFrame = false; }
    if (fp) { hero.visible = third && !useAv; avatar.visible = third && useAv; [S.x, S.z, S.yaw, S.pitch] = fp; camera.position.copy(fp[4]); camera.quaternion.copy(fp[5]); for (const o of fadersOf(cur)) o.material.opacity = 0; }
    if (!paused && S.started && !document.hidden) { const nw = performance.now(); if (!fpsT) fpsT = nw; fpsN++; if (nw - fpsT > 4000) { const fps = fpsN * 1000 / (nw - fpsT); fpsN = 0; fpsT = nw; if (fps < 26 && PRX > .62) { PRX = Math.max(.6, PRX - .15); renderer.setPixelRatio(PRX); resize(); if (!LOWQ && !lowTip) { lowTip = 1; toast('화면이 버벅이면 오른쪽 위 ✨ 버튼을 눌러 ⚡ 부드럽게 모드로 바꿔 보세요.', 3200); } } } }
    gfx.step(dt, tt); renderer.render(scene, camera); requestAnimationFrame(frame);
  }
  enter(0, false); cur.group.visible = true; requestAnimationFrame(frame);
  if (location.search.includes('debug')) window.__dbg = { get S() { return S; }, get foot() { return footY; }, get swim() { return swimming; }, camera, jump: () => doJump(), get cur() { return cur; }, footAt: (x, z, fy) => footAt(x, z, fy), get hm() { return hmOn(); }, enter: i => enter(i), board: (d, t) => showBoard(d, t), api, run, select: id => { sel = id; drawInv(); }, rooms: RS, get cur() { return cur.i; } };
  return api;
}
