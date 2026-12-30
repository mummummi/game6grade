/* 멈뭄미쌤의 3D 방탈출 — 가벼운 그래픽 개선 (모든 방 자동 적용)
   - 실시간 그림자·반사·후처리는 쓰지 않아요. 방에 처음 들어갈 때 한 번만 계산해요.
   - 벽·바닥을 스스로 찾아 물건 밑 그림자와 전등 빛 번짐을 재질 안에서 섞어요 (겹쳐 그리는 판 없음).
   - 반복 무늬(벽돌·나무·타일·풀)에 입체감을 더하고, 물건 아래쪽을 살짝 어둡게 해요.
   - 주소 뒤에 ?gfx=0 을 붙이면 예전 그래픽으로 바뀌고(기기에 기억), ?gfx=1 로 다시 켜요. */
import * as THREE from 'three';
let ON = true; try { const q = new URLSearchParams(location.search).get('gfx'); if (q === '0' || q === '1') localStorage.setItem('esc-gfx', q); ON = localStorage.getItem('esc-gfx') !== '0'; } catch (e) { }
export const EXPO = ON ? 1.04 : 1;

/* ---------- 무늬에 입체감 ---------- */
const seen = new WeakSet();
function emboss(t) {
  if (seen.has(t)) return false; seen.add(t);
  if (t.userData.hd) { const c = t.userData.hd(); t.dispose(); t.image = c; t.needsUpdate = true; return true; }
  const im = t.image; if (!im || !im.getContext || im.width > 512 || im.height > 512) return false;
  const k = im.width <= 256 && im.height <= 256 ? 2 : 1, w = im.width * k, h = im.height * k, c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, w, h);
  const D = g.getImageData(0, 0, w, h), d = D.data, n = w * h, L = new Float32Array(n); for (let i = 0; i < n; i++) L[i] = d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11;
  const mean = L.slice(); blur(mean, w, h, 5 * k, 5 * k);
  const s = k + 1; let r = 12345; for (let y = 0; y < h; y++) { const y0 = ((y - s + h) % h) * w, y1 = ((y + s) % h) * w; for (let x = 0; x < w; x++) { const i = y * w + x, x0 = (x - s + w) % w, x1 = (x + s) % w;
      let e = (L[y1 + x1] - L[y0 + x0]) * .3 + (L[y1 + x] - L[y0 + x]) * .2 + (L[i] - mean[i]) * .3; e = e > 26 ? 26 : e < -40 ? -40 : e; r = (r * 1103515245 + 12345) & 0x7fffffff;
      const u = x / w * 6.2832, v = y / h * 6.2832, lo = (Math.sin(u + Math.sin(v * 2) * 1.3) + Math.sin(v * 3 - Math.cos(u * 2))) * 2.6, a = (e + lo * .6 + ((r >> 12) % 9 - 4) * .8) * Math.min(1, .12 + L[i] / 150); const o = i * 4; d[o] += a; d[o + 1] += a * .97; d[o + 2] += a * .92; } }
  g.putImageData(D, 0, 0); t.dispose(); t.image = c; t.needsUpdate = true; return true;
}

/* ---------- 재질에 섞기 ---------- */
const done = new WeakSet();
const VH = 'attribute float gao; varying float vGao;', FH = 'varying float vGao;', FT = '\ngl_FragColor.rgb *= 1. - vGao * vec3(1., 1.16, 1.06);';
function patch(m, tex) {
  if (done.has(m)) return; done.add(m); if (Object.prototype.hasOwnProperty.call(m, 'onBeforeCompile')) return;
  m.onBeforeCompile = s => {
    if (tex) s.uniforms.bkT = { value: tex };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + VH + (tex ? 'attribute vec3 bk; varying vec3 vBk;' : '')).replace('#include <begin_vertex>', '#include <begin_vertex>\nvGao = gao;' + (tex ? ' vBk = bk;' : ''));
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + FH + (tex ? 'uniform sampler2D bkT; varying vec3 vBk;' : ''))
      .replace('#include <colorspace_fragment>', '#include <colorspace_fragment>' + FT + (tex ? '\nif (vBk.z > .5) { vec2 q = clamp(vBk.xy, .008, .992); vec2 a = vBk.z < 1.5 ? q * vec2(1., .5) : (vec2(mod(floor(vBk.z + .5), 2.), vBk.z < 3.5 ? 2. : 3.) + q) * vec2(.5, .25); vec4 b = texture2D(bkT, a); vec3 c = gl_FragColor.rgb; float hi = max(c.r, max(c.g, c.b)); gl_FragColor.rgb = c * (1. - b.a) * (1. + b.rgb * 1.1 * max(0., 1. - hi)); }' : ''));
  };
  m.customProgramCacheKey = () => tex ? 'gfx-b' : 'gfx-a'; m.needsUpdate = true;
}

function blur(a, w, h, rx, ry) { const b = new Float32Array(a.length); for (let p = 0; p < 2; p++) {
  for (let y = 0; y < h; y++) { let s = 0; const o = y * w; for (let i = -rx; i <= rx; i++) s += a[o + Math.max(0, Math.min(w - 1, i))]; for (let x = 0; x < w; x++) { b[o + x] = s / (2 * rx + 1); s += a[o + Math.min(w - 1, x + rx + 1)] - a[o + Math.max(0, x - rx)]; } }
  for (let x = 0; x < w; x++) { let s = 0; for (let i = -ry; i <= ry; i++) s += b[Math.max(0, Math.min(h - 1, i)) * w + x]; for (let y = 0; y < h; y++) { a[y * w + x] = s / (2 * ry + 1); s += b[Math.min(h - 1, y + ry + 1) * w + x] - b[Math.max(0, y - ry) * w + x]; } } } }
const depthMat = new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: 'void main(){ vec4 p = vec4(position, 1.);\n#ifdef USE_INSTANCING\np = instanceMatrix * p;\n#endif\ngl_Position = projectionMatrix * modelViewMatrix * p; }', fragmentShader: 'void main(){ gl_FragColor = vec4(1. - gl_FragCoord.z, 1., 0., 1.); }' });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const lit = m => m && !Array.isArray(m) && (m.isMeshLambertMaterial || m.isMeshStandardMaterial);
const shown = (o, top) => { for (; o && o !== top; o = o.parent) if (!o.visible) return false; return true; };

export function installGfx(E) {
  if (!ON) return { step() { } };
  const { scene, renderer, hero } = E, memo = new Map();
  const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
  const glowT = new THREE.CanvasTexture(cv(64, 64, g => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.3, 'rgba(255,255,255,.35)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }));
  const env = new THREE.CubeTexture([0, 1, 2, 3, 4, 5].map(k => cv(32, 32, g => { if (k === 2) { g.fillStyle = '#a39a90'; g.fillRect(0, 0, 32, 32); const r = g.createRadialGradient(16, 16, 1, 16, 16, 12); r.addColorStop(0, '#fff'); r.addColorStop(.5, '#fff6e8'); r.addColorStop(1, '#a39a90'); g.fillStyle = r; g.fillRect(0, 0, 32, 32); } else if (k === 3) { g.fillStyle = '#101012'; g.fillRect(0, 0, 32, 32); } else { const l = g.createLinearGradient(0, 0, 0, 32); l.addColorStop(0, '#a39a90'); l.addColorStop(.35, '#3a3638'); l.addColorStop(1, '#101012'); g.fillStyle = l; g.fillRect(0, 0, 32, 32); } }))); env.colorSpace = THREE.SRGBColorSpace; env.needsUpdate = true;

  /* 방의 바닥 높이와 네 벽의 자리를 모양에서 찾아요 */
  function survey(R, list) {
    const B = R.room.bounds || {}, hw = B.hw || B.r || 6, hd = B.hd || B.r || 6, bins = { N: new Map(), S: new Map(), E: new Map(), W: new Map() }, fl = new Map(); const a = V(), b = V(), c = V(), n = V(), t = V();
    for (const o of list) { const p = o.geometry.attributes.position, ix = o.geometry.index, cnt = ix ? ix.count : p.count; if (cnt > 60000) continue;
      for (let i = 0; i < cnt; i += 3) { const [i0, i1, i2] = ix ? [ix.getX(i), ix.getX(i + 1), ix.getX(i + 2)] : [i, i + 1, i + 2]; a.fromBufferAttribute(p, i0).applyMatrix4(o.matrixWorld); b.fromBufferAttribute(p, i1).applyMatrix4(o.matrixWorld); c.fromBufferAttribute(p, i2).applyMatrix4(o.matrixWorld);
        n.copy(b).sub(a).cross(t.copy(c).sub(a)); const A = n.length() / 2; if (A < .05) continue; n.multiplyScalar(.5 / A);
        if (n.y > .98) { if (Math.abs(a.y) < .35) { const k = Math.round(a.y * 50); fl.set(k, (fl.get(k) || 0) + Math.min(A, hw * hd * 4)); } continue; } if (Math.abs(n.y) > .05) continue;
        const s = n.z > .98 ? 'N' : n.z < -.98 ? 'S' : n.x < -.98 ? 'E' : n.x > .98 ? 'W' : null; if (!s) continue; const ns = s === 'N' || s === 'S', q = ns ? (s === 'N' ? -a.z : a.z) : (s === 'W' ? -a.x : a.x), lim = ns ? hd : hw; if (q < lim - .4 || q > lim + 2.6) continue;
        const k = Math.round(q * 25), z = bins[s].get(k) || { A: 0, q, y0: 1e9, y1: -1e9, u0: 1e9, u1: -1e9 }; z.A += A; for (const v of [a, b, c]) { const u = ns ? v.x : v.z; z.y0 = Math.min(z.y0, v.y); z.y1 = Math.max(z.y1, v.y); z.u0 = Math.min(z.u0, u); z.u1 = Math.max(z.u1, u); } bins[s].set(k, z); } }
    const W = {}; for (const s in bins) { let best = null; for (const z of bins[s].values()) if (!best || z.A > best.A) best = z; const len = (s === 'N' || s === 'S' ? hw : hd) * 2; if (best && best.A > len * 1.1 && best.y1 - best.y0 > 1.6 && best.u1 - best.u0 > len * .5 && best.u1 - best.u0 < len * 2.2 && best.y1 - best.y0 < 16) W[s] = best; }
    let fy = null, fa = hw * hd * .8; for (const [k, A] of fl) if (A > fa) { fa = A; fy = k / 50; }
    return { hw, hd, W, fy };
  }

  function prep(R) {
    const X = { n: 0, t: 0, pos: new Map() }; R.group.updateMatrixWorld(true);
    const list = [], mats = new Set(), flat = new Set(), geos = new Set();
    R.group.traverse(o => { if (!o.isMesh || !lit(o.material) || !o.geometry.attributes.position || !o.geometry.attributes.normal) return; const m = o.material; mats.add(m); if (!/Sphere|Cylinder|Torus/.test(o.geometry.type)) flat.add(m); if (!o.isInstancedMesh && !o.isSkinnedMesh) list.push(o); });
    const fixed = list.filter(o => !m0(o) && shown(o, R.group)); function m0(o) { return o.material.transparent; }
    const Q = X.Q = survey(R, fixed); const fy = Q.fy ?? 0;
    /* 구운 그림 틀 */
    const F = {}; const ex = s => Q.W[s] ? Q.W[s].q : (s === 'N' || s === 'S' ? Q.hd : Q.hw) + 1.2;
    if (Q.fy !== null) { const x0 = -ex('W'), x1 = ex('E'), z0 = -ex('N'), z1 = ex('S'); F.F = { P: V((x0 + x1) / 2, fy + .015, (z0 + z1) / 2), N: V(0, 1, 0), U: V(0, 0, 1), w: x1 - x0, h: z1 - z0, far: 2.6, tw: 512, th: 256 }; }
    for (const s in Q.W) { const z = Q.W[s], um = (z.u0 + z.u1) / 2, ym = (z.y0 + z.y1) / 2, q = z.q - .035; F[s] = { P: s === 'N' ? V(um, ym, -q) : s === 'S' ? V(um, ym, q) : s === 'E' ? V(q, ym, um) : V(-q, ym, um), N: s === 'N' ? V(0, 0, 1) : s === 'S' ? V(0, 0, -1) : s === 'E' ? V(-1, 0, 0) : V(1, 0, 0), U: V(0, 1, 0), w: z.u1 - z.u0, h: z.y1 - z.y0, far: 1.3, tw: 256, th: 128 }; }
    for (const s in F) { const f = F[s]; f.Y = f.U; f.X = V().crossVectors(f.N, f.U).normalize(); }
    X.F = F; X.data = new Uint8Array(512 * 512 * 4); X.tex = new THREE.DataTexture(X.data, 512, 512); X.tex.magFilter = X.tex.minFilter = THREE.LinearFilter; X.tex.needsUpdate = true;
    /* 꼭짓점마다: 아래쪽 어둡기(gao) + 구운 그림 자리(bk) */
    const v = V(), n = V(), nm = new THREE.Matrix3(), ID = { F: 1, N: 2, S: 3, E: 4, W: 5 }, used = new Set(), d = V();
    for (const o of list) { const G = o.geometry; if (geos.has(G) || G.attributes.gao) continue; geos.add(G); const p = G.attributes.position, q = G.attributes.normal, N = p.count, ao = new Float32Array(N), tg = new Uint8Array(N), W3 = new Float32Array(N * 3); nm.getNormalMatrix(o.matrixWorld); const can = !o.material.transparent; let any = 0;
      for (let i = 0; i < N; i++) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld); n.fromBufferAttribute(q, i).applyMatrix3(nm).normalize(); W3[i * 3] = v.x; W3[i * 3 + 1] = v.y; W3[i * 3 + 2] = v.z;
        const e = Math.min(1, Math.max(0, (v.y - fy) / 1.5)); ao[i] = n.y > .7 ? 0 : n.y < -.6 ? (v.y > fy + 2.4 ? .05 : .26) : .32 * (1 - e) * (1 - e * .3);
        if (!can) continue; if (n.y > .97) { if (F.F && Math.abs(v.y - fy) < .012) tg[i] = 1; } else if (Math.abs(n.y) < .05) for (const s of ['N', 'S', 'E', 'W']) { const f = F[s]; if (f && n.dot(f.N) > .98 && Math.abs(d.copy(v).sub(f.P).dot(f.N) + .035) < .045) { tg[i] = ID[s]; break; } } if (tg[i]) any = 1; }
      if (any) { const ix = G.index, cnt = ix ? ix.count : N, bk = new Float32Array(N * 3); for (let r = 0; r < 2; r++) for (let i = 0; i < cnt; i += 3) { const a = ix ? ix.getX(i) : i, b = ix ? ix.getX(i + 1) : i + 1, c = ix ? ix.getX(i + 2) : i + 2; if (tg[a] !== tg[b] || tg[b] !== tg[c]) tg[a] = tg[b] = tg[c] = 0; }
        any = 0; for (let i = 0; i < N; i++) { if (!tg[i]) continue; any = 1; const f = F[' FNSEW'[tg[i]]]; d.set(W3[i * 3], W3[i * 3 + 1], W3[i * 3 + 2]).sub(f.P); bk[i * 3] = d.dot(f.X) / f.w + .5; bk[i * 3 + 1] = d.dot(f.Y) / f.h + .5; bk[i * 3 + 2] = tg[i]; ao[i] = 0; }
        if (any) { G.setAttribute('bk', new THREE.BufferAttribute(bk, 3)); used.add(o.material); X.tag = (X.tag || 0) + 1; } }
      G.setAttribute('gao', new THREE.BufferAttribute(ao, 1)); }
    let nt = 0; for (const m of mats) { const em = m.emissive && m.emissiveIntensity * Math.max(m.emissive.r, m.emissive.g, m.emissive.b) > .15; if (!em || used.has(m)) patch(m, used.has(m) ? X.tex : null); const t = m.map; if (t && nt < 6 && t.wrapS === THREE.RepeatWrapping && (t.repeat.x > 1.01 || t.repeat.y > 1.01) && emboss(t)) nt++;
      const sh = m.userData.shine; if (sh && !em && !flat.has(m) && m.isMeshLambertMaterial && !m.envMap) { m.envMap = env; m.combine = THREE.AddOperation; m.reflectivity = sh; } }
    /* 실내에는 빛에 반짝이는 먼지 조금 */
    if (Object.keys(Q.W).length >= 3) { const c = 48, a = new Float32Array(c * 3); for (let i = 0; i < c; i++) a.set([(Math.random() - .5) * Q.hw * 1.8, fy + .4 + Math.random() * 3, (Math.random() - .5) * Q.hd * 1.8], i * 3); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); const p = X.dust = new THREE.Points(g, new THREE.PointsMaterial({ map: glowT, color: 0xfff0dc, size: .06, transparent: true, opacity: .4, depthWrite: false, blending: THREE.AdditiveBlending })); p.frustumCulled = false; p.raycast = () => { }; R.group.add(p); }
    if (X.tag) R.group.traverse(o => { if (o.isMesh) X.pos.set(o, o.matrixWorld.clone()); });
    return X;
  }

  /* 그림자 + 전등 빛 번짐 굽기 (방마다 한 번) */
  function bake(R, X) {
    const hid = [], hide = o => { if (o.visible) { o.visible = false; hid.push(o); } }; R.group.updateMatrixWorld(true); hide(hero); if (foot.visible) hide(foot);
    R.group.traverse(o => { if (o.isSprite || o.isPoints || o.isLine || o.userData.gfxDyn || (o.isMesh && o.material && o.material.transparent)) hide(o); else if (o.isMesh) { const a = X.pos.get(o); if (!a) return hide(o); for (let i = 0; i < 16; i++) if (Math.abs(a.elements[i] - o.matrixWorld.elements[i]) > 1e-5) return hide(o); } });
    const L = []; R.group.traverse(o => { if (o.isPointLight && o.intensity > .2 && shown(o, R.group)) { const p = V().setFromMatrixPosition(o.matrixWorld); L.push({ p, c: o.color, I: o.intensity, D: o.distance || 30, k: o.decay }); } });
    const bg = scene.background, cc = new THREE.Color(), ca = renderer.getClearAlpha(); renderer.getClearColor(cc); scene.background = null; scene.overrideMaterial = depthMat; renderer.setClearColor(0, 0);
    const got = {}, P = V(), T = V();
    try { for (const s in X.F) { const f = X.F[s], cam = new THREE.OrthographicCamera(-f.w / 2, f.w / 2, f.h / 2, -f.h / 2, .012, f.far); cam.up.copy(f.U); cam.position.copy(f.P); cam.lookAt(P.copy(f.P).add(f.N)); cam.updateMatrixWorld(); const rt = new THREE.WebGLRenderTarget(f.tw, f.th), px = got[s] = new Uint8Array(f.tw * f.th * 4); renderer.setRenderTarget(rt); renderer.clear(); renderer.render(scene, cam); renderer.readRenderTargetPixels(rt, 0, 0, f.tw, f.th, px); rt.dispose(); } }
    finally { renderer.setRenderTarget(null); scene.overrideMaterial = null; scene.background = bg; renderer.setClearColor(cc, ca); hid.forEach(o => o.visible = true); }
    const glow = {}; let mx = 0;
    for (const s in X.F) { const f = X.F[s], gw = f.tw / 4, gh = f.th / 4, a = glow[s] = new Float32Array(gw * gh * 3); for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { P.copy(f.P).addScaledVector(f.X, ((i + .5) / gw - .5) * f.w).addScaledVector(f.Y, ((j + .5) / gh - .5) * f.h); const o = (j * gw + i) * 3; for (const l of L) { T.copy(l.p).sub(P); const D = T.length(), nd = T.dot(f.N) / D; if (nd <= 0 || D > l.D) continue; const e = l.I * nd / Math.pow(Math.max(D, .8), Math.max(l.k, 1.3)) * (1 - (D / l.D) ** 4) ** 2; a[o] += e * l.c.r; a[o + 1] += e * l.c.g; a[o + 2] += e * l.c.b; } mx = Math.max(mx, a[o], a[o + 1], a[o + 2]); } }
    for (const s in X.F) { const f = X.F[s], { tw, th } = f, px = got[s], n = tw * th, near = new Float32Array(n), wide = new Float32Array(n), isF = s === 'F', nk = isF ? .28 : .4;
      for (let i = 0; i < n; i++) { const d = px[i * 4] / 255, hit = px[i * 4 + 1] > 0; wide[i] = hit ? d : 0; near[i] = hit ? Math.max(0, 1 - (1 - d) * f.far / nk) : 0; }
      const px1 = tw / f.w, py1 = th / f.h, rad = (p, r) => Math.max(1, Math.min(40, Math.round(p * r))); blur(near, tw, th, rad(px1, .07), rad(py1, .07)); blur(wide, tw, th, rad(px1, .32), rad(py1, .32));
      /* 물·낮은 천장처럼 전체를 덮는 것은 그림자로 치지 않아요 */ const med = a => { const b = []; for (let i = 0; i < n; i += 37) b.push(a[i]); b.sort((x, y) => x - y); return b[b.length >> 1]; }; const mn = med(near), mw = med(wide), on = mn > .15 ? mn : 0, ow = mw > .2 ? mw : 0;
      const [ox, oy] = isF ? [0, 0] : [(({ N: 2, S: 3, E: 4, W: 5 })[s] % 2) * 256, ({ N: 256, S: 256, E: 384, W: 384 })[s]]; const drop = isF ? 0 : Math.round(py1 * .16), gw = tw / 4, gh = th / 4, G = glow[s], kk = mx > 0 ? .85 / mx : 0;
      /* 바닥 틀의 X·Y 방향 끝에 진짜 벽이 있을 때만 모서리를 어둡게 */ const side = (dir, sg) => { if (!isF) return dir === 'Y' && sg > 0 ? .8 : 1; const a = (dir === 'X' ? f.X : f.Y), x = a.x * sg, z = a.z * sg; const k = x > .5 ? 'E' : x < -.5 ? 'W' : z > .5 ? 'S' : 'N'; return X.F[k] ? 1 : 0; }; const xs = [side('X', -1), side('X', 1)], ys = [side('Y', -1), side('Y', 1)];
      for (let j = 0; j < th; j++) for (let i = 0; i < tw; i++) { const k = j * tw + i, k2 = Math.min(th - 1, j + drop) * tw + i, u = (i + .5) / tw * f.w, v = (j + .5) / th * f.h, u2 = f.w - u, v2 = f.h - v;
        const edge = .26 * (xs[0] * Math.exp(-u / .55) + xs[1] * Math.exp(-u2 / .55) + ys[0] * Math.exp(-v / .55) + ys[1] * Math.exp(-v2 / .55)); let fade = 1; if (!xs[0]) fade *= Math.min(1, u / 1.2); if (!xs[1]) fade *= Math.min(1, u2 / 1.2); if (!ys[0]) fade *= Math.min(1, v / 1.2); if (!ys[1]) fade *= Math.min(1, v2 / 1.2);
        let sh = 1 - (1 - Math.min(1, Math.max(0, near[k] - on) * .8)) * (1 - Math.min(1, Math.max(0, wide[k2] - ow) * .7)) * (1 - Math.min(.6, edge)); sh = Math.min(.68, sh) * fade;
        const gx = Math.max(0, Math.min(gw - 1.001, (i + .5) / 4 - .5)), gy = Math.max(0, Math.min(gh - 1.001, (j + .5) / 4 - .5)), a = gx | 0, b = gy | 0, fx = gx - a, fz = gy - b, o = ((oy + j) * 512 + ox + i) * 4, dz = Math.random() - .5; for (let c = 0; c < 3; c++) { const q = (b * gw + a) * 3 + c, g = (G[q] * (1 - fx) + G[q + 3] * fx) * (1 - fz) + (G[q + gw * 3] * (1 - fx) + G[q + gw * 3 + 3] * fx) * fz; X.data[o + c] = Math.max(0, Math.min(255, g * kk * fade * 255 + dz)); } X.data[o + 3] = Math.max(0, Math.min(255, sh * 255 + dz)); } }
    X.tex.needsUpdate = true; X.pos.clear();
  }

  const foot = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1), new THREE.MeshBasicMaterial({ map: glowT, color: 0x000000, transparent: true, opacity: .55, depthWrite: false })); foot.rotation.x = -Math.PI / 2; foot.raycast = () => { }; foot.visible = false; scene.add(foot);
  const err = e => { console.warn('gfx', e); };
  const api = { step(dt, tt) {
    const R = E.cur; let X = memo.get(R); if (!X) { try { X = prep(R); } catch (e) { err(e); X = { n: 99 }; } memo.set(R, X); }
    if (++X.n === 5 && X.tag) { try { bake(R, X); } catch (e) { err(e); } }
    foot.visible = E.third && hero.visible && !E.swim; if (foot.visible) foot.position.set(hero.position.x, E.footY + .025, hero.position.z);
    if (X.dust) { const a = X.dust.geometry.attributes.position, y0 = X.Q.fy ?? 0; for (let i = 0; i < a.count; i++) { let y = a.getY(i) + dt * (.04 + (i % 5) * .012); if (y > y0 + 3.8) y = y0 + .3; a.setY(i, y); a.setX(i, a.getX(i) + Math.sin(tt * .4 + i) * dt * .06); } a.needsUpdate = true; }
  }, memo };
  if (location.search.includes('debug')) window.__gfx = api; return api;
}
