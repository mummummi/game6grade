/* 나무·바위: 블렌더로 만든 모양을 써요. 색(재질)은 게임이 정한 그대로 써서 같은 재질끼리 합쳐 그릴 수 있어요. */
export function natureKit(THREE, src) {
  if (!src) return null; const geo = {}; src.updateMatrixWorld(true); src.traverse(o => { if (o.isMesh) geo[o.name] = o.geometry.clone().applyMatrix4(o.matrixWorld); }); if (!geo.pineG || !geo.rock0 || !geo.leaf) return null;
  const put = (g, k, m, x, y, z, sx, sy, sz, ry = 0) => { const q = new THREE.Mesh(geo[k], m); q.position.set(x, y, z); q.scale.set(sx, sy, sz); q.rotation.y = ry; g.add(q); return q; };
  return {
    pine(h, gm, sm, tm) { const g = new THREE.Group(), ry = (h * 7.13) % 6.28; put(g, 'pineT', tm, 0, 0, 0, h, h, h, ry); put(g, 'pineG', gm, 0, 0, 0, h, h, h, ry); if (sm) put(g, 'pineS', sm, 0, 0, 0, h, h, h, ry); return g; },
    rock(s, m, seed = 1) { const k = Math.abs(Math.floor(seed * 7.3)) % 3, a = seed * 2.4; const r = geo['rock' + k].clone(); r.rotateY(a); const f = s * 1.12; r.scale(f, f, f); r.computeBoundingSphere(); r.computeBoundingBox(); return new THREE.Mesh(r, m); },
    tree(h, rad, lm, tm, rr) { const g = new THREE.Group(); const w = rad * 1.35; put(g, 'trunk', tm, 0, 0, 0, w, h * .62, w); for (let i = 0; i < 4; i++) { const s = rad * (.62 + rr() * .3), x = (rr() - .5) * rad * .8, y = h * .55 + rr() * h * .3, z = (rr() - .5) * rad * .8; put(g, 'leaf', lm, x, y, z, s * 1.1, s, s * 1.1, i * 1.7); } return g; } };
}

/* 색을 게임이 정하는 모델: 꼭짓점색(빨강=밝은 부분 비율, 초록=명암, 파랑=어두운 부분 비율)을 실제 색으로 바꿔요 */
const TINT = new Map();
export function tintGeo(THREE, geo, col, light, dark) { const k = geo.uuid + col + '_' + light + '_' + dark; if (TINT.has(k)) return TINT.get(k);
  const g = geo.clone(), a = g.attributes.color, n = a.count, out = new Float32Array(n * 3), C = new THREE.Color(col), L = new THREE.Color(light), D = new THREE.Color(dark), t = new THREE.Color();
  for (let i = 0; i < n; i++) { t.copy(C).lerp(L, a.getX(i)).lerp(D, a.getZ(i)).multiplyScalar(a.getY(i) * 1.08); out[i * 3] = t.r; out[i * 3 + 1] = t.g; out[i * 3 + 2] = t.b; }
  g.setAttribute('color', new THREE.BufferAttribute(out, 3)); TINT.set(k, g); return g; }
