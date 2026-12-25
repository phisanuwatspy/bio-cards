/* Dive engine: ตัววาดภาพ กล้อง ป้ายชื่อ และวัสดุ ใช้ร่วมกันทุกโลก
   โลกแต่ละใบลงทะเบียนด้วย DIVE.def(id, {...}) แล้ว build(E) คืน { scene, VIEW, LAB, step, parts } */
window.DIVE = { worlds: {}, order: [], def(id, o) { o.id = id; this.worlds[id] = o; } };
window.E = (() => {
  const T = THREE, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const PF = 1 / Math.tan(17 * Math.PI / 180);       // ชดเชยขนาด Points ให้เท่าหน่วยในโลก (fov 34)
  const rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const mix = (a, b, t) => a + (b - a) * t, ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  let R, cam, W = 1, H = 1, dpr = 1, canvas, t = 0, cur = null, labEl;
  let rt, b1, b2, quad, qCam, mats = {}, bloomOn = true;
  const U = { t: { value: 0 }, hz: { value: 0 } };
  const FS = 'varying vec2 u;', VS = FS + 'void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
  function initPost() {
    qCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const sh = (f, un) => new T.ShaderMaterial({ vertexShader: VS, fragmentShader: FS + f, uniforms: un, depthTest: false, depthWrite: false });
    mats.bright = sh('uniform sampler2D a;void main(){vec3 c=texture2D(a,u).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.62,1.25,l),1.);}', { a: { value: null } });
    mats.blur = sh('uniform sampler2D a;uniform vec2 d;void main(){vec3 c=texture2D(a,u).rgb*.196;c+=(texture2D(a,u+d*1.41).rgb+texture2D(a,u-d*1.41).rgb)*.297;c+=(texture2D(a,u+d*3.29).rgb+texture2D(a,u-d*3.29).rgb)*.094;c+=(texture2D(a,u+d*5.2).rgb+texture2D(a,u-d*5.2).rgb)*.011;gl_FragColor=vec4(c,1.);}', { a: { value: null }, d: { value: new T.Vector2() } });
    mats.out = sh(`uniform sampler2D a,b;uniform float t,k,fade;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
      void main(){vec3 c=texture2D(a,u).rgb+texture2D(b,u).rgb*k;vec2 q=u-.5;c*=1.-dot(q,q)*.75;c=aces(c*1.05);
      c=mix(12.92*c,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));c+=(h(u*913.+fract(t))-.5)*.018;gl_FragColor=vec4(mix(c,vec3(.93,.86,.78),fade),1.);}`,
      { a: { value: null }, b: { value: null }, t: U.t, k: { value: .85 }, fade: { value: 0 } });
    quad = new T.Mesh(new T.PlaneGeometry(2, 2), mats.out);
  }
  function sizeRT() {
    [rt, b1, b2].forEach(x => x && x.dispose());
    const w = Math.max(2, W * dpr | 0), h = Math.max(2, H * dpr | 0), o = { type: T.HalfFloatType };
    rt = new T.WebGLRenderTarget(w, h, { ...o, samples: 4 });
    b1 = new T.WebGLRenderTarget(w >> 2 || 1, h >> 2 || 1, o); b2 = b1.clone();
  }
  const pass = (m, dst) => { quad.material = m; R.setRenderTarget(dst); R.render(quad, qCam); };
  function draw() {
    if (!cur) return; const sc = cur.introOn && cur.introScene ? cur.introScene : cur.scene;
    R.setRenderTarget(rt); R.render(sc, cam);
    if (bloomOn) {
      mats.bright.uniforms.a.value = rt.texture; pass(mats.bright, b1);
      for (const s of [1, 2.2]) {
        mats.blur.uniforms.a.value = b1.texture; mats.blur.uniforms.d.value.set(s / b1.width, 0); pass(mats.blur, b2);
        mats.blur.uniforms.a.value = b2.texture; mats.blur.uniforms.d.value.set(0, s / b1.height); pass(mats.blur, b1);
      }
    }
    mats.out.uniforms.a.value = rt.texture; mats.out.uniforms.b.value = b1.texture; mats.out.uniforms.k.value = bloomOn ? .85 : 0;
    pass(mats.out, null);
  }


  /* ---------- วัสดุและรูปทรง ---------- */
  const lin = c => new T.Color(c);
  function rim(color, o = {}) {                       // ผิวโปร่งขอบเรือง
    return new T.ShaderMaterial({
      transparent: true, depthWrite: false, side: o.side ?? T.DoubleSide, blending: T.AdditiveBlending,
      uniforms: { c: { value: lin(color) }, p: { value: o.p ?? 2.2 }, a: { value: o.a ?? .9 }, b: { value: o.b ?? .05 }, lit: { value: 1 } },
      vertexShader: 'varying vec3 n,v;void main(){vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}',
      fragmentShader: 'uniform vec3 c;uniform float p,a,b,lit;varying vec3 n,v;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),p);gl_FragColor=vec4(c*(f*a+b)*lit,1.);}'
    });
  }
  const std = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .42, metalness: 0, ...o });
  function wavy(m) {                                  // ให้ lipid ทั้งแผ่นพลิ้วพร้อมกัน
    m.onBeforeCompile = s => {
      s.uniforms.uT = U.t;
      s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>',
        `#include <begin_vertex>
         #ifdef USE_INSTANCING
         vec2 q=instanceMatrix[3].xz; transformed.y+=(sin(q.x*.42+uT*.9)*cos(q.y*.36+uT*.6)*.16+sin(q.x*1.7+q.y*2.3+uT*2.1)*.045)*smoothstep(0.,6.,-q.y+1.5);
         #endif`);
    };
    return m;
  }
  function lump(r, amp, seed, det = 4) {              // ก้อน protein ผิวขรุขระ
    const g = new T.IcosahedronGeometry(r, det), p = g.attributes.position, v = new T.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i); const n = v.clone().normalize();
      const d = Math.sin(n.x * 4 + seed) * Math.cos(n.y * 3.7 + seed * 1.7) + .6 * Math.sin(n.z * 6 + seed * 2.3 + n.x * 3) + .35 * Math.sin(n.y * 11 + seed) * Math.sin(n.x * 9 + n.z * 8);
      v.addScaledVector(n, d * amp * r); p.setXYZ(i, v.x, v.y, v.z);
    }
    g.computeVertexNormals(); return smooth(g);
  }
  function smooth(g) {                                // รวม normal ของจุดซ้ำให้ผิวเนียน
    const p = g.attributes.position, n = g.attributes.normal, m = new Map();
    for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map(x => x.toFixed(3)).join(); const e = m.get(k) || [0, 0, 0, []]; e[0] += n.getX(i); e[1] += n.getY(i); e[2] += n.getZ(i); e[3].push(i); m.set(k, e); }
    for (const [x, y, z, l] of m.values()) { const L = Math.hypot(x, y, z) || 1; l.forEach(i => n.setXYZ(i, x / L, y / L, z / L)); }
    return g;
  }
  let helixG;
  function helixGeo() {
    if (helixG) return helixG;
    class C extends T.Curve { getPoint(u) { const a = u * Math.PI * 2 * 5.5; return new T.Vector3(Math.cos(a) * .26, u - .5, Math.sin(a) * .26); } }
    return helixG = new T.TubeGeometry(new C, 110, .1, 6);
  }
  function helices(list, mat) {                       // list: [x,y,z,ความยาว,เอียงx,เอียงz,สี]
    const m = new T.InstancedMesh(helixGeo(), mat, list.length), o = new T.Object3D();
    list.forEach((h, i) => { o.position.set(h[0], h[1], h[2]); o.rotation.set(h[4], h[7] || 0, h[5]); o.scale.set(1, h[3], 1); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, lin(h[6])); });
    return m;
  }
  function shell(profile, color) {
    return new T.Mesh(new T.LatheGeometry(profile.map(p => new T.Vector2(p[0], p[1])), 40), rim(color, { a: .55, p: 2.4, b: .02 }));
  }

  function textTex(s, color, size = 74) {
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
    x.font = `700 ${size}px "Noto Sans","IBM Plex Sans Thai Looped",Arial,sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = color; x.fillText(s, 64, 68);
    const tx = new T.CanvasTexture(c); tx.anisotropy = 4; return tx;
  }
  function dot() { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, '#fff'); g.addColorStop(.35, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); }

  const tex = {}; const glyphTex = (s, c = '#160d10', z = 62) => tex[s + c + z] ||= Object.assign(textTex(s, c, z), { userData: { s, c, z } });
  function backdrop(top, bot, glow) {                 // พื้นหลังสองน้ำ แบ่งที่ระดับเยื่อ
    const v = c => { const k = lin(c); return `vec3(${k.r.toFixed(4)},${k.g.toFixed(4)},${k.b.toFixed(4)})`; };
    const m = new T.Mesh(new T.SphereGeometry(200, 32, 24), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, uniforms: { t: U.t, hz: U.hz }, vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec3 p;uniform float t,hz;void main(){vec3 d=normalize(p);float y=(d.y+hz)*3.2;vec3 o=mix(${v(top)}*.35,${v(top)},smoothstep(0.,1.6,y)),i=mix(${v(bot)},${v(bot)}*.35,smoothstep(0.,1.6,-y));vec3 c=mix(i,o,smoothstep(-.12,.12,y));c+=${v(glow)}*pow(max(0.,sin(d.x*9.+sin(d.y*4.+t*.1)*1.5)),6.)*smoothstep(.2,1.6,y);gl_FragColor=vec4(c,1.);}` }));
    m.renderOrder = -10; m.onBeforeRender = () => { m.position.copy(cam.position); m.updateMatrixWorld(); }; return m;
  }
  function snow(n, box, c1, c2, size = .13) {
    const a = [], c = []; for (let i = 0; i < n; i++) { const y = rnd(-box[1], box[1]); a.push(rnd(-box[0], box[0]), y, rnd(-box[2], box[2] * .5)); const k = lin(y > 0 ? c1 : c2).multiplyScalar(rnd(.1, .5)); c.push(k.r, k.g, k.b); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(a, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3));
    return new T.Points(g, new T.PointsMaterial({ size: size * PF, vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending, map: tex.dot ||= dot() }));
  }
  function lights(sc, sky = '#a9ece6', gnd = '#a03a28', rimC = '#58c9d6') {
    sc.add(new T.HemisphereLight(sky, gnd, 1.25)); const k = new T.DirectionalLight('#fff0dc', 2.5); k.position.set(-7, 14, 13); const b = new T.DirectionalLight('#ff8f6a', 1.2); b.position.set(8, -10, 8); const c = new T.DirectionalLight(rimC, 1.6); c.position.set(6, 6, -12); sc.add(k, b, c);
  }
  // เยื่อ lipid bilayer: holes = [[x, z, r], ...]
  function bilayer(o) {
    const { x0 = -21, x1 = 21, rows = 18, z0 = 1.1, holes = [], keep, top = '#d9dccb', bot = '#efb79a', y = 0, th = 1 } = o, heads = [], tails = [], ob = new T.Object3D();
    for (let zi = 0; zi < rows; zi++) for (let xi = x0; xi <= x1; xi++) {
      const x = xi + (zi % 2) * .5 + rnd(-.1, .1), z = z0 - zi * .92 + rnd(-.1, .1), h = holes.some(q => Math.hypot(x - q[0], z - q[1]) < q[2]); if (keep ? !keep(x, z, h) : h) continue;
      for (const s of [1, -1]) { heads.push([x, y + s * 2 * th, z, s]); for (const d of [-.17, .17]) tails.push([x + d, y + s * .93 * th, z, rnd(-.12, .12), rnd(-.12, .12)]); }
    }
    const hm = wavy(std('#e8c7a6', { roughness: .38, emissive: '#c07850', emissiveIntensity: .09 })), tm = wavy(std('#7d5a48', { roughness: .7 }));
    const Hd = new T.InstancedMesh(new T.SphereGeometry(.47, 16, 12), hm, heads.length), Ta = new T.InstancedMesh(new T.CylinderGeometry(.085, .07, 1.62 * th, 6), tm, tails.length);
    heads.forEach((p, i) => { ob.position.set(p[0], p[1], p[2]); ob.rotation.set(0, 0, 0); ob.scale.setScalar(rnd(.94, 1.06)); ob.updateMatrix(); Hd.setMatrixAt(i, ob.matrix); Hd.setColorAt(i, lin(p[3] > 0 ? top : bot).multiplyScalar(rnd(.86, 1.06))); });
    tails.forEach((p, i) => { ob.position.set(p[0], p[1], p[2]); ob.rotation.set(p[3], 0, p[4]); ob.scale.setScalar(1); ob.updateMatrix(); Ta.setMatrixAt(i, ob.matrix); });
    const g = new T.Group(); g.add(Hd, Ta); return { g, ms: [hm, tm] };
  }
  // กลุ่มโมเลกุลที่วาดด้วย instancing พร้อมตัวอักษรกำกับ
  function swarm(sc, max, geo, color, glyph, r, o = {}) {
    const m = std(color, { emissive: color, emissiveIntensity: .3, roughness: .3, ...o }), M = new T.InstancedMesh(geo, m, max); M.frustumCulled = false; sc.add(M); let P = null;
    if (glyph) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(max * 3), 3)); P = new T.Points(g, new T.PointsMaterial({ map: glyphTex(glyph, '#160d10', glyph.length > 2 ? 50 : 66), size: r * 2.05 * PF, transparent: true, depthWrite: false })); P.frustumCulled = false; sc.add(P); }
    const ob = new T.Object3D(), v = new T.Vector3(); let n = 0;
    return { M, P, m, begin() { n = 0; }, add(p, s = 1, rot, sc3) { if (n >= max) return; ob.position.copy(p); if (rot) ob.quaternion.copy(rot); else ob.quaternion.identity(); if (sc3) ob.scale.set(sc3[0] * s, sc3[1] * s, sc3[2] * s); else ob.scale.setScalar(s); ob.updateMatrix(); M.setMatrixAt(n, ob.matrix); if (P) { v.copy(cam.position).sub(p).normalize().multiplyScalar(s * 1.06).add(p); P.geometry.attributes.position.setXYZ(n, v.x, v.y, v.z); } n++; }, end() { M.count = n; M.instanceMatrix.needsUpdate = true; if (P) { P.geometry.setDrawRange(0, n); P.geometry.attributes.position.needsUpdate = true; } } };
  }
  const brown = (p, v, dt, k = 9, damp = 1.4) => { const q = still ? .25 : 1; v.x += rnd(-1, 1) * k * dt * q; v.y += rnd(-1, 1) * k * dt * q; v.z += rnd(-1, 1) * k * .8 * dt * q; v.multiplyScalar(Math.max(0, 1 - damp * dt)); p.addScaledVector(v, dt); };

  /* ---------- กล้อง ---------- */
  const C = { x: 0, y: 0, w: 32, h: 19, yaw: 0, pitch: .13, uy: 0, up: 0, uz: 1, from: null, to: null, k: 1, dur: 1.6 }; let lastView = 'all', fadeT = null;
  function view(name, dur = 1.7) { if (!cur || !cur.VIEW[name]) return; lastView = name; if (cur.introOn) return; const v = cur.VIEW[name]; C.from = [C.x, C.y, C.w, C.h, C.uy, C.up, C.uz]; C.to = [v[0], v[1], v[2], v[3], v[4] || 0, v[5] || 0, 1]; C.k = 0; C.dur = still ? .01 : dur; }
  function snap(name) { const v = cur.VIEW[name]; [C.x, C.y, C.w, C.h] = v; C.uy = v[4] || 0; C.up = v[5] || 0; C.uz = 1; C.to = null; }
  function stepCam(dt) {
    const asp = W / H, tan = Math.tan(cam.fov * Math.PI / 360);
    if (cur.cam && (cur.introOn || cur.isHome)) return cur.cam(dt, cam, asp, tan);
    if (C.to && C.k < 1) { C.k = Math.min(1, C.k + dt / C.dur); const e = ease(C.k); [C.x, C.y, C.w, C.h, C.uy, C.up, C.uz] = C.from.map((a, i) => mix(a, C.to[i], e)); }
    if (cur.introOn) C.uy += dt * (still ? 0 : .02);
    const d = Math.max(C.h / 2 / tan, C.w / 2 / tan / asp) * C.uz, yaw = C.yaw + C.uy + (still ? 0 : Math.sin(t * .13) * .05), p = C.pitch + C.up + (still ? 0 : Math.sin(t * .17) * .012);
    U.hz.value = Math.sin(p); cam.position.set(C.x + Math.sin(yaw) * Math.cos(p) * d, C.y + Math.sin(p) * d, Math.cos(yaw) * Math.cos(p) * d); cam.lookAt(C.x, C.y, 0);
  }
  function fade(mid, D = still ? 60 : 1500) {         // จางเป็นแสง สลับฉากตรงกลาง แล้วจางกลับ
    const t0 = performance.now(), f = mats.out.uniforms.fade, my = fadeT = {}; let done = false;
    return new Promise(res => { const go = () => { if (my !== fadeT) return res(); const k = clamp((performance.now() - t0) / D, 0, 1); if (k < .5) f.value = Math.pow(k * 2, 2); else { if (!done) { done = true; mid(); } f.value = 1 - ease((k - .5) * 2); } if (k < 1) setTimeout(go, 16); else { f.value = 0; res(); } }; go(); });
  }
  function dive() { if (!cur || !cur.introOn) return; const w = cur; w.diving = true; fade(() => { if (cur !== w) return; w.introOn = false; w.diving = false; snap(w.VIEW.macro ? 'macro' : 'intro'); view(lastView, 2.3); }, still ? 60 : 2400); }
  function mount(w, intro) {                          // เปลี่ยนโลก
    const old = cur; cur = w; hooks.length = 0; labels([]); w.introOn = !!intro; lastView = 'all'; if (intro && w.onIntro) w.onIntro(); if (!w.isHome) snap(intro ? 'intro' : 'all');
    if (old && old !== w) for (const s of [old.scene, old.introScene]) s && s.traverse(o => { o.geometry && o.geometry.dispose(); [].concat(o.material || []).forEach(m => m.dispose()); });
  }
  function surface() { if (cur.onIntro) cur.onIntro(); cur.introOn = true; if (!cur.introScene) snap('intro'); }
  function bindDrag() {
    const pts = new Map(); let pd = 0;
    canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); });
    canvas.addEventListener('pointermove', e => {
      const p = pts.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pts.size > 1) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pd) C.uz = clamp(C.uz * pd / d, .45, 1.7); pd = d; return; }
      if (cur && cur.onDrag && cur.introOn) return cur.onDrag(dx, dy); C.uy = clamp(C.uy - dx * .0055, -1.25, 1.25); C.up = clamp(C.up + dy * .0045, -.75, 1.1);
    });
    const end = e => { pts.delete(e.pointerId); pd = 0; }; canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end);
    canvas.addEventListener('wheel', e => { e.preventDefault(); C.uz = clamp(C.uz * (1 + e.deltaY * .0012), .45, 1.7); }, { passive: false });
  }

  /* ---------- ป้ายชื่อ ---------- LAB[k] = [ข้อความ, x, y, สี] หรือ [ข้อความ, 'top'|'bot'] หรือ [ข้อความ, fn(v3), , สี] */
  const tmp = new T.Vector3(); let labs = [];
  function labels(list) { labEl.textContent = ''; labs = list.filter(k => cur && cur.LAB[k]).map(k => { const e = document.createElement('span'), L = cur.LAB[k]; e.textContent = L[0]; e.className = 'lab'; if (L[3]) e.style.color = L[3]; labEl.append(e); return { k, e }; }); }
  function stepLabels() {
    const used = [], off = cur.introOn || cur.isHome;
    for (const { k, e } of labs) {
      const L = cur.LAB[k]; let x, y; const w = e.offsetWidth, h = e.offsetHeight; if (off) { e.style.opacity = 0; continue; }
      if (L[1] === 'top' || L[1] === 'bot') { x = 14 + w / 2; y = L[1] === 'top' ? 14 + h / 2 : H - 14 - h / 2; }
      else { if (typeof L[1] === 'function') { if (L[1](tmp) === false) { e.style.opacity = 0; continue; } } else tmp.set(L[1], L[2], 0); tmp.project(cam); x = (tmp.x + 1) / 2 * W; y = (1 - tmp.y) / 2 * H; if (x < -40 || x > W + 40 || y < -30 || y > H + 30) { e.style.opacity = 0; continue; } }
      x = clamp(x, w / 2 + 8, W - w / 2 - 8); y = clamp(y, h / 2 + 8, H - h / 2 - 8); const y0 = y;
      const hit = yy => used.some(u => Math.abs(u.x - x) < (u.w + w) / 2 + 6 && Math.abs(u.y - yy) < (u.h + h) / 2 + 4); if (hit(y)) for (let n = 1; n < 14; n++) { const a = y0 - n * 8, b = y0 + n * 8; if (a > h / 2 + 6 && !hit(a)) { y = a; break; } if (b < H - h / 2 - 6 && !hit(b)) { y = b; break; } }
      used.push({ x, y, w, h }); e.style.opacity = 1; e.style.transform = `translate(${x - w / 2 | 0}px,${y - h / 2 | 0}px)`;
    }
  }

  /* ---------- ความสว่างของโครงสร้าง ---------- parts[k] = { ms:[material], lit, want } */
  const part = ms => ({ ms, lit: 1, want: 1, base: ms.map(m => m.uniforms ? 1 : m.emissiveIntensity) });
  function lit(o) { if (cur) for (const k in cur.parts || {}) cur.parts[k].want = o ? (o[k] ?? .1) : 1; }
  function stepParts(dt) { for (const p of Object.values(cur.parts || {})) { if (Math.abs(p.lit - p.want) < .002 && p.seen) continue; p.seen = 1; p.lit = mix(p.lit, p.want, 1 - Math.exp(-dt * 3)); p.ms.forEach((m, i) => { if (m.uniforms && m.uniforms.lit) m.uniforms.lit.value = p.lit; else if (m.emissive) { m.emissiveIntensity = p.base[i] * p.lit; m.userData.c ||= m.color.clone(); m.color.copy(m.userData.c).multiplyScalar(.12 + .88 * Math.min(1, p.lit)); } }); } }

  /* ---------- main ---------- */
  const hooks = []; let last = 0, slow = 0, cnt = 0;
  function step(dt) { if (!cur) return; t += dt; U.t.value = still ? 0 : t; cur.step && cur.step(dt, t); stepParts(dt); stepCam(dt); cur.after && cur.after(dt, t); hooks.forEach(h => h(dt)); stepLabels(); }
  function loop(now) {
    requestAnimationFrame(loop); if (window.__manual || window.__rest) return; const dt = Math.min(.05, (now - last) / 1000 || .016), raw = now - last; last = now; if (document.hidden) return;
    step(dt); draw(); cnt++; if (raw < 400) slow = slow * .95 + raw * .05; if (cnt > 90 && slow > 27) { cnt = 0; if (dpr > 1) { dpr = Math.max(1, dpr - .35); resize(1); } else bloomOn = false; }
  }
  function resize(f) { const r = canvas.parentElement.getBoundingClientRect(); if (!f && r.width === W && r.height === H) return; W = Math.max(2, r.width); H = Math.max(2, r.height); R.setPixelRatio(dpr); R.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); sizeRT(); cur && cur.onSize && cur.onSize(W, H); }
  function init(cv, lab) {
    canvas = cv; labEl = lab; R = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); R.outputColorSpace = T.LinearSRGBColorSpace; R.toneMapping = T.NoToneMapping; dpr = Math.min(window.devicePixelRatio || 1, innerWidth < 800 ? 1.75 : 2);
    cam = new T.PerspectiveCamera(34, 1, .3, 500); initPost(); bindDrag(); resize(1); new ResizeObserver(() => resize()).observe(canvas.parentElement); requestAnimationFrame(loop);
    document.fonts && document.fonts.ready.then(() => { for (const x of Object.values(tex)) if (x.userData && x.userData.s) { const n = textTex(x.userData.s, x.userData.c, x.userData.z); x.image = n.image; x.needsUpdate = true; } });
  }
  return { T, still, PF, rnd, clamp, mix, ease, U, lin, rim, std, lump, smooth, wavy, helixGeo, helices, shell, dot: () => tex.dot ||= dot(), glyphTex, backdrop, snow, lights, bilayer, swarm, brown, part, lit, view, snap, labels, mount, dive, surface, fade, step, draw, init, hook: f => hooks.push(f), get cam() { return cam; }, get size() { return [W, H]; }, get cur() { return cur; }, get t() { return t; } };
})();
