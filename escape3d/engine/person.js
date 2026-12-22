/* 도형으로 만든 사람을 블렌더로 만든 부품으로 갈아입혀요. person()이 쓰는 기본 도형의 크기를 보고 짝이 되는 부품을 찾아요.
   모자·안경·목도리 같은 소품과 옷 색은 그대로 둬요. 부품 파일이 없으면 예전 도형 그대로예요. */
const near = (a, b) => Math.abs(a - b) < .012;
export function dressPerson(THREE, parts, inner) {
  if (!parts || !inner || inner.userData.dressed) return; inner.userData.dressed = 1;
  const geo = {}; parts.traverse(o => { if (o.isMesh) geo[o.name] = o.geometry; }); if (!geo.pHead) return;
  const swap = (m, k, reset) => { if (!geo[k]) return; m.geometry = geo[k]; if (reset) { m.position.set(0, 0, 0); m.rotation.set(0, 0, 0); m.scale.set(1, 1, 1); } };
  const all = []; inner.traverse(o => { if (o.isMesh && o.geometry && o.geometry.parameters) all.push(o); });
  let head = null; const heads = new Set();
  for (const m of all) { const g = m.geometry, p = g.parameters; if (g.type === 'SphereGeometry' && near(p.radius, .17) && m.position.lengthSq() < 1e-6) { head = m.parent; heads.add(head); } }
  const bob = all.some(m => m.geometry.type === 'SphereGeometry' && Math.abs(m.geometry.parameters.radius - .179) < .002 && m.geometry.parameters.thetaLength > 1.5);
  let hat = false; for (const m of all) if (heads.has(m.parent)) { const g = m.geometry, p = g.parameters; if ((g.type === 'CylinderGeometry' && p.radiusTop > .15 && m.position.y > .03) || (g.type === 'SphereGeometry' && p.radius > .182)) hat = true; }
  let hair = null, eyes = 0;
  for (const m of all) { const g = m.geometry, p = g.parameters, inHead = heads.has(m.parent), map = m.material && m.material.map;
    if (g.type === 'BoxGeometry') { const w = p.width, h = p.height, d = p.depth;
      if (inHead) { if (near(w, .38) && near(h, .2) && near(d, .2)) m.visible = false; continue; }
      if (near(h, .74) && near(w, .15) && d < .2) swap(m, 'pLeg');
      else if (near(h, .075) && near(w, .15) && d > .2 && d < .27) swap(m, 'pShoe');
      else if (near(h, .42) && near(w, .1) && near(d, .1)) swap(m, 'pSock');
      else if (near(w, .13) && near(h, .44) && near(d, .14)) swap(m, 'pShin');
      else if (near(w, .14) && near(h, .14) && near(d, .42)) swap(m, 'pThigh');
      else if (near(w, .1) && near(h, .49) && near(d, .11) && !map) swap(m, 'pArm'); }
    else if (g.type === 'CylinderGeometry') {
      if (inHead) { if (near(p.radiusTop, .05) && near(p.radiusBottom, .02) && near(p.height, .26)) swap(m, 'pPony', true); continue; }
      if (near(p.height, .62) && near(p.radiusTop, .16) && !map) swap(m, 'pTorso');
      else if (near(p.height, .46) && near(p.radiusTop, .17) && near(p.radiusBottom, .27) && !map) swap(m, 'pSkirt');
      else if (near(p.height, .1) && near(p.radiusTop, .06) && near(p.radiusBottom, .06)) swap(m, 'pNeck'); }
    else if (g.type === 'SphereGeometry') { const r = p.radius;
      if (inHead) {
        if (near(r, .17) && Math.abs(r - .17) < .003 && m.position.lengthSq() < 1e-6) swap(m, 'pHead');
        else if (Math.abs(r - .179) < .002) { hair = m; swap(m, bob ? 'pBob' : 'pHair', true); if (hat) m.scale.set(.93, .9, .93); }
        else if (Math.abs(r - .023) < .0015 && near(Math.abs(m.position.x), .06) && near(m.position.y, 0) && m.position.z > .14) { if (eyes++) m.visible = false; else { swap(m, 'pEye', true); if (geo.pEyeHL) { const h = new THREE.Mesh(geo.pEyeHL, new THREE.MeshBasicMaterial({ color: 0xffffff })); h.name = 'eyeHL'; m.parent.add(h); } } }
        else if (Math.abs(r - .08) < .002 && near(m.position.y, .06) && m.position.z < -.15) m.visible = false;
        else if (Math.abs(r - .025) < .002 && near(Math.abs(m.position.x), .1) && m.position.z > .1) { m.position.set(Math.sign(m.position.x) * .108, -.048, .122); m.scale.set(1, .7, .45); m.rotation.y = Math.sign(m.position.x) * .7; } }
      else if (near(r, .055) && near(m.position.y, -.505)) swap(m, 'pHand'); } }
}
