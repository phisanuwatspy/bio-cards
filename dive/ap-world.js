/* โลกที่ 1: เยื่อหุ้ม cell · ค่า Em มาจาก GHK current equation จริง ไม่ได้ตั้งไว้ล่วงหน้า · 61.5 mV ที่ 37 °C ตามสไลด์ */
DIVE.def('ap', window.AP_DEF = { build() {
  const { T, PF, rnd, clamp, mix, still, U, lin, rim, std, lump, helices, shell, dot: dotT } = E, textTex = E.glyphTex, dot = () => dotT(), KT = 61.5 / Math.LN10;
  const front = a => Math.cos(a - Math.PI / 2) > .72; let t = 0; const cam = E.cam, scene = new T.Scene(); scene.fog = new T.FogExp2('#0a2226', .012); let nScene;
  const COL = { K: '#b9a2ff', Na: '#ffb545', Cl: '#5fe3b2', P: '#ff7f6a' };
  const RAD = { K: .40, Na: .33, Cl: .45 };          // K+ ใหญ่กว่า Na+, Cl- ใหญ่สุด ตาม ionic radius
  const CH = { K: -9, Na: -3, Cl: 3, pump: 10.4 };
  const BASE = { ki: 150, ko: 3, nai: 15, nao: 150, cli: 20, clo: 40, pk: 1, pna: .01, pcl: .1, pump: 0 };
  const S = { ...BASE, V: -84.6, speed: 1, run: true, reading: 1 };
  /* ---------- electrophysiology ---------- */
  const nernst = (i, o, z) => -(61.5 / z) * Math.log10(i / o);
  function ghk(s = S) {
    const n = s.pk * s.ki + s.pna * s.nai + s.pcl * s.clo, d = s.pk * s.ko + s.pna * s.nao + s.pcl * s.cli;
    return n && d ? -61.5 * Math.log10(n / d) : 0;
  }
  const uni = (P, z, V, ci, co) => {                  // unidirectional flux: [ออก, เข้า]
    let u = z * V / KT; if (Math.abs(u) < 1e-4) u = 1e-4;
    const k = P * u / (1 - Math.exp(-u)); return [k * ci, k * co * Math.exp(-u)];
  };
  const flux = () => ({ K: uni(S.pk, 1, S.V, S.ki, S.ko), Na: uni(S.pna, 1, S.V, S.nai, S.nao), Cl: uni(S.pcl, -1, S.V, S.cli, S.clo) });
  const PUMP_I = 3;                                   // กระแสของ pump ในแบบจำลอง ทำให้ลบขึ้นอีกไม่กี่ mV
  function physics(dt) {
    if (!S.run) return;
    const n = 24, h = Math.min(dt, .05) / n * S.speed;
    for (let i = 0; i < n; i++) {
      const f = flux(), I = (f.K[0] - f.K[1]) + (f.Na[0] - f.Na[1]) - (f.Cl[0] - f.Cl[1]) + S.pump * PUMP_I;
      S.V = clamp(S.V - 1.6 * I * h, -140, 100);
    }
  }
  function settle() { for (let i = 0; i < 900; i++) physics(.05); return S.V; }

  /* ---------- world pieces ---------- */
  const parts = {};                                   // name -> {g, mats, lit}
  const ions = []; let meshes = {}, glyph = {}, charges, snow, prot, protPos = [], water, arrows = {}, probe, tilt, lobes = [];
  function regPart(name, g, ms) { parts[name] = Object.assign(E.part(ms), { g }); }

  function channel(name, n, r, colors, inner) {
    const g = new T.Group(); g.position.x = CH[name];
    const L = [];
    for (let s = 0; s < n; s++) for (let k = 0; k < inner.length; k++) {
      const [rr, off, len, y, tx] = inner[k], a = (s + .5) / n * Math.PI * 2 + off;
      if (front(a) && rr < r * 1.05) continue;
      L.push([Math.cos(a) * rr, y, Math.sin(a) * rr, len, Math.sin(a) * tx, -Math.cos(a) * tx, colors[(s + k) % colors.length]]);
    }
    const m = std('#fff', { emissive: colors[0], emissiveIntensity: .16, roughness: .35 });
    const h = helices(L, m), sh = shell([[.75, 3.3], [1.5, 3.05], [r * 1.12, 2.2], [r * 1.05, .4], [r * 1.12, -1.6], [r * .95, -2.7], [.8, -3.1]], colors[0]);
    g.add(h, sh);
    const petals = [];                                // ประตู
    for (let i = 0; i < 4; i++) { const p = new T.Mesh(new T.SphereGeometry(.42, 16, 12), m.clone()); p.material.color.set(colors[1]); g.add(p); petals.push(p); }
    scene.add(g); regPart(name, g, [m, sh.material, ...petals.map(p => p.material)]); parts[name].petals = petals; parts[name].open = 1;
  }
  function buildPump() {
    const g = new T.Group(); g.position.x = CH.pump; const c = ['#ff9e8a', '#f2c1a0', '#d97a7a'], L = [];
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + .3, r = i % 2 ? 1.75 : 1.35; if (front(a)) continue; L.push([Math.cos(a) * r, 0, Math.sin(a) * r, 5.2, Math.sin(a) * .16, -Math.cos(a) * .16, c[i % 3]]); }
    const m = std('#fff', { emissive: '#ff8a70', emissiveIntensity: .16, roughness: .35 });
    const h = helices(L, m), sh = shell([[.7, 3.2], [1.7, 2.9], [2.3, 1.6], [2.2, -1], [2.3, -2.6], [1.2, -3.3]], '#ff9a80'); g.add(h, sh);
    const lm = std('#c9685c', { emissive: '#ff8a70', emissiveIntensity: .1, roughness: .5 }), shells = [];
    [[-1.6, -4.5, -.4, 1.25, 1], [1.7, -4.6, -.5, 1.35, 4], [.2, -6.3, -.9, 1.45, 8]].forEach(q => {
      const o = new T.Mesh(lump(q[3], .075, q[4], 16), lm), k = new T.Mesh(o.geometry, rim('#ffb09a', { a: .7, p: 2.6, b: 0, side: T.FrontSide }));
      k.scale.setScalar(1.04); o.add(k); o.position.set(q[0], q[1], q[2]); o.userData.p = o.position.clone(); g.add(o); lobes.push(o); shells.push(k.material);
    });
    scene.add(g); regPart('pump', g, [m, sh.material, lm, ...shells]);
  }
  const fills = {};
  function buildMembrane() {
    const HL = [[CH.K, 0, 2], [CH.Na, 0, 2.35], [CH.Cl, 0, 2.15], [CH.pump, 0, 2.55]], a = E.bilayer({ holes: HL }); scene.add(a.g); regPart('lipid', a.g, a.ms);
    for (const [k, r] of [['Na', 2.35], ['pump', 2.55]]) { const f = E.bilayer({ keep: (x, z) => Math.hypot(x - CH[k], z) < r }); f.g.visible = false; scene.add(f.g); fills[k] = f.g; }
  }
  const MAX = 170;
  function buildIons() {
    for (const k of ['K', 'Na', 'Cl']) {
      const m = std(COL[k], { emissive: COL[k], emissiveIntensity: .3, roughness: .3 });
      const M = new T.InstancedMesh(new T.SphereGeometry(RAD[k], 20, 14), m, MAX); M.frustumCulled = false; scene.add(M); meshes[k] = M;
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(MAX * 3), 3));
      const P = new T.Points(g, new T.PointsMaterial({ map: textTex(k + (k === 'Cl' ? '⁻' : '⁺'), '#160d10', k === 'K' ? 74 : 58), size: RAD[k] * 2.05 * PF, transparent: true, depthWrite: false, color: '#fff' }));
      P.frustumCulled = false; scene.add(P); glyph[k] = P;
    }
    // Prot-
    const pm = std('#e2604e', { emissive: '#ff6a50', emissiveIntensity: .14, roughness: .55 });
    prot = new T.InstancedMesh(lump(.8, .085, 3, 9), pm, 16); prot.frustumCulled = false; scene.add(prot);
    for (let i = 0; i < 16; i++) protPos.push({ p: new T.Vector3(rnd(-15, 7), rnd(-9, -4.2), rnd(-7, 1)), r: rnd(0, 6), s: rnd(.8, 1.25), on: 1 });
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(48), 3));
    glyph.P = new T.Points(g, new T.PointsMaterial({ map: textTex('P⁻', '#fff3ea', 62), size: 1.35 * PF, transparent: true, depthWrite: false })); glyph.P.frustumCulled = false; scene.add(glyph.P);
    regPart('prot', prot, [pm]);
  }
  function buildCharges() {
    const mk = (ch, col) => { const a = []; for (let i = 0; i < 90; i++) a.push(rnd(-18, 18), 0, rnd(-11, 1.6)); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(a, 3)); const p = new T.Points(g, new T.PointsMaterial({ map: textTex(ch, '#fff', 110), color: col, size: .95 * PF, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); scene.add(p); return p; };
    charges = { plus: mk('+', '#ffe0a8'), minus: mk('−', '#8fd0ff') };
  }
  function arrow(color) {
    const g = new T.Group(), m = new T.MeshBasicMaterial({ color, transparent: true }), a = new T.Mesh(new T.CylinderGeometry(.13, .13, 1, 12), m), b = new T.Mesh(new T.ConeGeometry(.38, .8, 20), m);
    g.add(a, b); g.set = (l, dir) => { const L = Math.max(.01, l); a.scale.y = L; a.position.y = dir * L / 2; b.position.y = dir * (L + .35); b.rotation.x = dir > 0 ? 0 : Math.PI; g.visible = l > .06 && g.on; }; g.on = false; g.visible = false; scene.add(g); return g;
  }
  function buildProbe() {
    probe = new T.Group();
    const glass = new T.Mesh(new T.LatheGeometry([[.05, 0], [.12, 1.4], [.4, 6], [.62, 11], [.62, 22]].map(p => new T.Vector2(...p)), 28), rim('#cfeaf5', { a: 1.1, p: 1.6, b: .05 }));
    const wire = new T.Mesh(new T.CylinderGeometry(.06, .03, 20, 8), std('#e9eef0', { metalness: .6, roughness: .3, emissive: '#9fb4bd', emissiveIntensity: .25 })); wire.position.y = 10.6;
    probe.add(glass, wire); probe.rotation.z = -.2; probe.position.set(6.7, 5, .6); probe.y = 5; probe.want = 5; scene.add(probe);
  }
  function buildWater() {
    const wg = new T.BufferGeometry(); wg.setAttribute('position', new T.BufferAttribute(new Float32Array(160 * 3), 3));
    water = new T.Points(wg, new T.PointsMaterial({ size: .5 * PF, color: '#7fd4ff', map: dot(), transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0 })); water.frustumCulled = false; water.d = [...Array(160)].map(() => ({ x: rnd(-15, 14), y: rnd(-7, 9), z: rnd(-5, 1.5), s: rnd(2, 4) })); water.on = false; scene.add(water);
  }
  /* ---------- neuron (ฉากเปิด) ---------- */
  let pulses = [], neuronG;
  function buildNeuron() {
    nScene = new T.Scene(); nScene.fog = new T.FogExp2('#04181c', .012);
    const bg = new T.Mesh(new T.SphereGeometry(150, 24, 16), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p;void main(){float r=length(p.xy-vec2(.05,.06));gl_FragColor=vec4(mix(vec3(.035,.15,.16),vec3(.006,.022,.03),smoothstep(0.,.75,r)),1.);}' })); nScene.add(bg);
    nScene.add(new T.HemisphereLight('#9fe8e4', '#5a1d18', 1.1)); const k = new T.DirectionalLight('#ffe2c0', 2.2); k.position.set(6, 9, 8); nScene.add(k);
    const G = neuronG = new T.Group(), body = std('#b5614e', { roughness: .55, emissive: '#ff6a4a', emissiveIntensity: .08 }), rm = rim('#ffb08a', { a: .75, p: 2.3, b: 0, side: T.FrontSide });
    const add = g => { G.add(new T.Mesh(g, body), new T.Mesh(g, rm)); };
    add(lump(3.1, .045, 2, 22));
    const nuc = new T.Mesh(new T.SphereGeometry(1.2, 24, 18), rim('#ffd9a0', { a: .9, p: 1.4, b: .12 })); G.add(nuc);
    let seed = 7; const rr = (a, b) => { seed = (seed * 16807) % 2147483647; return a + (seed / 2147483647) * (b - a); };
    const taper = (pts, r0, r1) => { const c = new T.CatmullRomCurve3(pts), seg = 26, g = new T.TubeGeometry(c, seg, 1, 9), p = g.attributes.position, v = new T.Vector3(); for (let i = 0; i < p.count; i++) { const u = Math.floor(i / 10) / seg, q = c.getPointAt(Math.min(1, u)); v.fromBufferAttribute(p, i).sub(q).multiplyScalar(mix(r0, r1, Math.pow(u, .6))).add(q); p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return [g, c]; };
    const grow = (p, d, r, len, dep) => { const pts = [p.clone()]; let q = p.clone(), e = d.clone(); for (let i = 0; i < 4; i++) { e.add(new T.Vector3(rr(-.32, .32), rr(-.32, .32), rr(-.3, .3))).normalize(); q = q.clone().addScaledVector(e, len / 4); pts.push(q); } const [g, c] = taper(pts, r, r * .42); add(g); pulses.push(c); if (dep > 0) for (let i = 0; i < 2; i++) grow(q, e.clone().add(new T.Vector3(rr(-.8, .8), rr(-.8, .8), rr(-.6, .6))).normalize(), r * .42, len * .74, dep - 1); };
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + .35; if (i === 7) continue; const d = new T.Vector3(Math.cos(a), Math.sin(a), rr(-.5, .5)).normalize(); grow(d.clone().multiplyScalar(2.6), d, .85, 7, 2); }
    const ax = [new T.Vector3(2.2, -1.6, 0)]; for (let i = 1; i < 8; i++) ax.push(new T.Vector3(2.2 + i * 4.6, -1.6 - i * 1.5 + Math.sin(i) * 1.1, Math.sin(i * 1.3) * 1.6)); const [g, c] = taper(ax, .8, .5); add(g); pulses.push(c, c, c, c);
    for (let i = 0; i < 6; i++) { const s = [0, .33, .66, 1].map(u => c.getPointAt(.16 + i * .135 + u * .1)), m = new T.Mesh(new T.CapsuleGeometry(1.02, s[0].distanceTo(s[3]) - .5, 10, 28), std('#e6d3b8', { roughness: .5, emissive: '#c99a68', emissiveIntensity: .08 })); m.position.copy(s[0]).add(s[3]).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), s[3].clone().sub(s[0]).normalize()); G.add(m); }
    nScene.add(G);
    const spark = new T.Points(new T.BufferGeometry(), new T.PointsMaterial({ map: dot(), size: 1.15 * PF, color: '#ffe3ad', transparent: true, blending: T.AdditiveBlending, depthWrite: false })); spark.geometry.setAttribute('position', new T.BufferAttribute(new Float32Array(70 * 3), 3)); spark.frustumCulled = false; nScene.add(spark);
    pulses = { sp: spark, c: pulses, d: [...Array(70)].map(() => ({ k: 0, u: rnd(0, 1), s: rnd(.12, .3) })) }; pulses.d.forEach(d => d.k = Math.random() * pulses.c.length | 0);
    const a = []; for (let i = 0; i < 500; i++) a.push(rnd(-60, 60), rnd(-40, 40), rnd(-40, 25)); const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(a, 3)); nScene.add(new T.Points(sg, new T.PointsMaterial({ map: dot(), size: .35 * PF, color: '#3f7f80', transparent: true, depthWrite: false, blending: T.AdditiveBlending })));
  }

  /* ---------- ions ---------- */
  const yr = s => s > 0 ? [3.4, 9.2] : [-9.2, -3.5];
  function place(i) { const y = yr(i.s); i.p.set(rnd(-17, 17), rnd(...y), rnd(-7, 3.2)); i.v.set(0, 0, 0); }
  function want(k, s) { const c = { K: [S.ki, S.ko], Na: [S.nai, S.nao], Cl: [S.cli, S.clo] }[k][s > 0 ? 1 : 0]; return clamp(Math.round(c * .5), c > 0 ? 1 : 0, 80); }
  function populate() {                               // ให้จำนวน ion ในภาพตาม concentration
    if (mode === 'donnan') return;
    for (const k of ['K', 'Na', 'Cl']) for (const s of [1, -1]) {
      const L = ions.filter(i => i.k === k && i.s === s && !i.dead), n = want(k, s);
      for (let j = L.length; j < n && ions.filter(i => i.k === k).length < MAX; j++) { const i = { k, s, p: new T.Vector3(), v: new T.Vector3(), z: 0, way: null }; place(i); ions.push(i); }
      let ex = L.length - n; for (const i of L) { if (ex <= 0) break; if (!i.way && !i.pin) { i.dead = 1; ex--; } }
    }
  }
  let mode = 'free', acc = { K: [0, 0], Na: [0, 0], Cl: [0, 0] }, counters = { K: [0, 0], Na: [0, 0], Cl: [0, 0] };
  function cross(k, s, cb, sp) {                      // ส่ง ion ข้ามจากฝั่ง s ผ่าน channel
    let best, bd = 1e9; for (const i of ions) if (i.k === k && i.s === s && !i.way && !i.dead && !i.pin) { const d = Math.hypot(i.p.x - CH[k], i.p.y * .6, i.p.z); if (d < bd) { bd = d; best = i; } }
    if (!best) return cb && cb(); const x = CH[k];
    best.way = [[x, s * 3.7, .1], [x, s * 1.6, 0], [x, 0, 0], [x, -s * 1.6, 0], [x, -s * 3.7, .1], [x + rnd(-2.5, 2.5), -s * rnd(4.6, 7), rnd(-3, 2)]].map(a => new T.Vector3(...a)); best.to = -s; best.cb = cb; best.sp = sp || 1; return best;
  }
  const tmp = new T.Vector3(), o3 = new T.Object3D();
  function stepIons(dt) {
    if (mode !== 'donnan' && S.run) {
      const f = flux();
      for (const k of ['K', 'Na', 'Cl']) for (const d of [0, 1]) {
        acc[k][d] += Math.min(3.6, f[k][d] * .11) * dt * S.speed;
        if (acc[k][d] > 1) { acc[k][d] = Math.random() * .4; cross(k, d ? 1 : -1); counters[k][d]++; }
      }
    }
    for (let n = ions.length - 1; n >= 0; n--) {
      const i = ions[n];
      i.z = i.dead ? i.z - dt * 1.8 : Math.min(1, i.z + dt * 1.6); if (i.z <= 0 && i.dead) { ions.splice(n, 1); continue; }
      if (i.way) {
        const w = i.way[0]; tmp.copy(w).sub(i.p); const L = tmp.length(), sp = (Math.abs(i.p.y) < 3.6 ? 5.4 : 8.5) * i.sp * dt;
        if (L < sp + .05) { i.p.copy(w); i.way.shift(); if (!i.way.length) { i.way = null; i.s = i.to; i.v.set(0, 0, 0); const cb = i.cb; i.cb = null; cb && cb(i); if (mode !== 'donnan') populateSoon = 1; } } else i.p.addScaledVector(tmp, sp / L);
      } else {
        const q = still ? .25 : 1; i.v.x += rnd(-1, 1) * 9 * dt * q; i.v.y += rnd(-1, 1) * 9 * dt * q; i.v.z += rnd(-1, 1) * 7 * dt * q; i.v.multiplyScalar(1 - 1.4 * dt); i.p.addScaledVector(i.v, dt);
        const y = yr(i.s); if (i.p.y < y[0]) { i.p.y = y[0]; i.v.y = Math.abs(i.v.y); } if (i.p.y > y[1]) { i.p.y = y[1]; i.v.y = -Math.abs(i.v.y); }
        if (Math.abs(i.p.x) > 17) i.v.x -= Math.sign(i.p.x) * 4 * dt; if (i.p.z > 3) i.v.z -= 4 * dt; if (i.p.z < -7) i.v.z += 4 * dt;
        if (i.s < 0 && parts.pump.g.visible) { const dx = i.p.x - CH.pump, dy = i.p.y + 5.2; if (Math.hypot(dx / 3.6, dy / 3.4) < 1 && i.p.z > -3) i.v.x += Math.sign(dx || 1) * 14 * dt; }
      }
    }
  }
  let populateSoon = 0, popT = 0;
  function syncIons() {
    const n = { K: 0, Na: 0, Cl: 0 };
    for (const i of ions) {
      const c = n[i.k]; if (c >= MAX) continue; n[i.k]++;
      const sc = (mode === 'donnan' ? 1.55 : 1) * Math.max(.001, i.z); o3.position.copy(i.p); o3.rotation.set(0, 0, 0); o3.scale.setScalar(sc); o3.updateMatrix(); meshes[i.k].setMatrixAt(c, o3.matrix);
      tmp.copy(cam.position).sub(i.p).normalize().multiplyScalar(RAD[i.k] * sc * 1.05).add(i.p); glyph[i.k].geometry.attributes.position.setXYZ(c, tmp.x, tmp.y, tmp.z);
    }
    for (const k of ['K', 'Na', 'Cl']) { meshes[k].count = n[k]; meshes[k].instanceMatrix.needsUpdate = true; glyph[k].geometry.setDrawRange(0, n[k]); glyph[k].geometry.attributes.position.needsUpdate = true; glyph[k].material.size = RAD[k] * PF * (mode === 'donnan' ? 3.2 : 2.05); }
    let c = 0; protPos.forEach((q, j) => { if (!q.on) return; const y = q.p.y + Math.sin(t * .4 + q.r) * .25; o3.position.set(q.p.x + Math.sin(t * .23 + q.r) * .4, y, q.p.z); o3.rotation.set(t * .07 + q.r, t * .09, 0); o3.scale.setScalar(q.s); o3.updateMatrix(); prot.setMatrixAt(c, o3.matrix); tmp.copy(cam.position).sub(o3.position).normalize().multiplyScalar(1.05 * q.s).add(o3.position); glyph.P.geometry.attributes.position.setXYZ(c, tmp.x, tmp.y, tmp.z); c++; });
    prot.count = c; prot.instanceMatrix.needsUpdate = true; glyph.P.geometry.setDrawRange(0, c); glyph.P.geometry.attributes.position.needsUpdate = true;
  }

  /* ---------- pump cycle ---------- */
  const pc = { t: 0, on: false, one: false, ions: [], cb: null };
  function buildPumpIons() {
    for (let i = 0; i < 5; i++) { const k = i < 3 ? 'Na' : 'K', m = new T.Mesh(meshes[k].geometry, meshes[k].material), s = new T.Sprite(new T.SpriteMaterial({ map: glyph[k].material.map, transparent: true, depthTest: false })); s.scale.setScalar(RAD[k] * 1.7); m.add(s); m.scale.setScalar(1.25); m.visible = false; scene.add(m); pc.ions.push(m); }
    pc.atp = new T.Sprite(new T.SpriteMaterial({ map: dot(), color: '#fff0b8', transparent: true, blending: T.AdditiveBlending, depthWrite: false })); pc.atp.scale.setScalar(0); scene.add(pc.atp);
  }
  function stepPump(dt) {
    const vis = pc.on || pc.one; if (vis) { const o = pc.t; pc.t += dt / (pc.one ? 6 : 4.2); if (o < .5 && pc.t >= .5 && pc.cb) pc.cb('na'); if (o < .92 && pc.t >= .92 && pc.cb) pc.cb('k'); if (pc.t >= 1) { pc.t = 0; if (pc.one) { pc.one = false; } } }
    const u = pc.t, g = parts.pump.g, X = CH.pump, sm = (a, b) => { const x = clamp((u - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
    const e2 = sm(.3, .42) - sm(.8, .92);              // 0 = เปิดเข้าใน, 1 = เปิดออกนอก
    lobes.forEach((l, i) => { const p = l.userData.p; l.position.set(p.x * mix(1.14, .72, e2), p.y + e2 * .45, p.z); l.rotation.z = (i - 1) * .3 * e2 + Math.sin(t * .6 + i) * .03; });
    pc.ions.forEach((m, i) => {
      m.visible = vis; if (!vis) return; const na = i < 3, j = na ? i : i - 3, ox = na ? (j - 1) * .82 : (j - .5) * 1.0, by = na ? (j === 1 ? .35 : -.35) : 0;
      const a = na ? sm(.02 + j * .04, .2 + j * .04) : sm(.52 + j * .04, .68 + j * .04), b = na ? sm(.4 + j * .03, .55 + j * .03) : sm(.86 + j * .02, .98), dir = na ? 1 : -1;
      const y0 = -dir * 5.6, y1 = dir * 6.2; m.position.set(X + mix(ox * 2.6, ox, a) + b * ox * 1.6, mix(mix(y0, by, a), y1, b), mix(1.6, .5, a) + b * 1.2);
      const alive = na ? u < .72 : u > .5; m.scale.setScalar(1.25 * (alive ? Math.min(1, a * 5 + .01) * (1 - (na ? sm(.62, .72) : 0)) : .001));
    });
    const fl = Math.max(0, 1 - Math.abs(u - .3) * 14) * (vis ? 1 : 0); pc.atp.position.set(X + .2, -5.4, 1.2); pc.atp.scale.setScalar(fl * 6);
  }

  /* ---------- Donnan ---------- */
  const DN = { x: 0, busy: false };
  function donnanStart() {
    mode = 'donnan'; ions.length = 0; DN.x = 0; DN.busy = false; S.run = false; const add = (k, s, n) => { for (let j = 0; j < n; j++) { const i = { k, s, p: new T.Vector3(), v: new T.Vector3(), z: 0, way: null }; place(i); i.p.x = rnd(-13, 7); i.p.z = rnd(-2, 2.6); ions.push(i); } };
    add('K', -1, 9); add('K', 1, 9); add('Cl', 1, 9); protPos.forEach((q, j) => { q.on = j < 9 ? 1 : 0; q.p.set(-12 + j * 2.3, j % 2 ? -5 : -7.6, .2); q.s = 1.15; });
  }
  function donnanMove(dir, cb) {                      // Cl- นำ แล้ว K+ ตาม
    if (DN.busy || (dir > 0 ? DN.x >= 8 : DN.x <= 0)) return cb && cb(); DN.busy = true; const s = dir > 0 ? 1 : -1;
    cross('Cl', s, () => cross('K', s, () => { DN.x += dir; DN.busy = false; cb && cb(); }, 1.5), 1.5);
  }
  function donnanEnd() { if (mode !== 'donnan') return; mode = 'free'; ions.length = 0; S.run = true; water.on = false; protPos.forEach(q => { q.on = 1; q.p.set(rnd(-15, 7), rnd(-9, -4.2), rnd(-7, 1)); q.s = rnd(.8, 1.25); }); populate(); }
  const donnan = () => ({ ki: 9 + DN.x, cli: DN.x, ko: 9 - DN.x, clo: 9 - DN.x, p: 9 });

  const VIEW = { all: [0, 0, 32, 19], k: [-8.4, .1, 12.5, 14], kna: [-6, 0, 15, 14], trio: [-3, 0, 20, 15.5], cl: [3, 0, 12.5, 14], na: [-3, 0, 12.5, 14], pump: [10.2, -1, 13, 17], probe: [6.4, .6, 13, 16], donnan: [-3, 0, 24, 18], ko: [-7, .5, 18, 16], macro: [0, 16, 60, 60] };
  VIEW.intro = VIEW.all;
  const tmp2 = new T.Vector3(), LAB = { K: ['K⁺ leak channel', CH.K, 3.9, COL.K], Na: ['Na⁺ channel', CH.Na, 3.9, COL.Na], Cl: ['Cl⁻ channel', CH.Cl, 3.9, COL.Cl], pump: ['Na⁺/K⁺ ATPase', CH.pump, 3.9, COL.P], out: ['นอก cell', 'top'], in: ['ใน cell', 'bot'],
    probe: ['microelectrode', v => { v.set(probe.position.x + .9, Math.min(probe.position.y + 4.4, 6.6), .6); }], conc: ['แรงจาก concentration', v => { v.copy(arrows.conc.position).add(tmp2.set(0, (arrows.conc.dy || 0) * 1.2, 0)); }, 0, '#ffd9a0'], elec: ['แรงไฟฟ้า', v => { v.copy(arrows.elec.position).add(tmp2.set(0, (arrows.elec.dy || 0) * 1.2, 0)); }, 0, '#9fd8ff'] };
  let forces = null, sn; const shownV = () => S.V, nCam = { d: 46, a: -.35 };
  E.lights(scene); scene.add(E.backdrop('#357b7e', '#4d242f', '#3f6565')); sn = E.snow(520, [26, 15, 22], '#9fe0dc', '#ff9d80'); scene.add(sn);
  buildMembrane();
  channel('K', 4, 1.6, ['#a98cff', '#d3c4ff', '#8a6ff0'], [[.95, 0, 4.6, .1, .22], [1.65, .45, 4.9, 0, -.08], [1.25, .8, 1.7, 1.5, .5]]);
  channel('Na', 4, 2, ['#ffb545', '#ffd796', '#e8902a'], [[1.0, 0, 4.7, 0, .2], [1.7, .3, 5, 0, .02], [2.05, .75, 4.8, 0, -.1], [1.3, .8, 1.6, 1.6, .5]]);
  channel('Cl', 6, 1.8, ['#4fd6a4', '#a6f3d6', '#2fae83'], [[1.0, 0, 4.5, 0, .3], [1.75, .5, 4.7, 0, -.25]]);
  buildPump(); buildIons(); buildCharges(); buildWater(); buildPumpIons(); buildProbe(); arrows.conc = arrow('#ffd9a0'); arrows.elec = arrow('#8fd0ff'); buildNeuron(); populate(); for (const i of ions) i.z = 1;
  const W = {
    scene, introScene: nScene, VIEW, LAB, parts, S, BASE, COL, nernst, ghk, flux, settle, donnan, donnanStart, donnanMove, donnanEnd,
    cam(dt, c, asp) { nCam.a += dt * (still ? 0 : .035); if (W.diving) nCam.d = mix(nCam.d, 3, 1 - Math.exp(-dt * 2.4)); const d = nCam.d * Math.max(1, 1.25 / asp); c.position.set(Math.sin(nCam.a) * d, d * .13, Math.cos(nCam.a) * d); c.lookAt(mix(4, 0, clamp((46 - nCam.d) / 30, 0, 1)), 0, 0); },
    onIntro() { nCam.d = 46; }, onDrag(dx) { nCam.a -= dx * .006; },
    step(dt) {
      t += dt; if (W.introOn) { neuronG.rotation.y = Math.sin(t * .1) * .08; const a = pulses.sp.geometry.attributes.position; pulses.d.forEach((d, i) => { d.u += d.s * dt; if (d.u > 1) { d.u = 0; d.k = Math.random() * pulses.c.length | 0; } const p = pulses.c[d.k].getPointAt(clamp(d.u, 0, 1)); a.setXYZ(i, p.x, p.y, p.z); }); a.needsUpdate = true; return; }
    physics(dt); stepIons(dt); popT -= dt; if (populateSoon && popT < 0) { populate(); populateSoon = 0; popT = .5; }
    pc.on = S.pump > 0; stepPump(dt); syncIons();
    const q = clamp(Math.abs(shownV()) / 90, 0, 1.2), pos = S.V > 0; charges.plus.position.y = pos ? -3.25 : 2.95; charges.minus.position.y = pos ? 2.95 : -3.25; charges.plus.material.opacity = charges.minus.material.opacity = mode === 'donnan' ? 0 : q * .85 * parts.lipid.lit;
    for (const [k, P] of [['K', S.pk], ['Na', S.pna], ['Cl', S.pcl]]) { const p = parts[k], op = mode === 'donnan' && k !== 'Na' ? 1 : clamp((Math.log10(Math.max(P, 1e-3)) + 2.35) / 2, 0, 1); p.open = mix(p.open, op, 1 - Math.exp(-dt * 5)); p.petals.forEach((m, i) => { const a = i / 4 * Math.PI * 2 + .78 + p.open * .7, r = .32 + p.open * .75; m.position.set(Math.cos(a) * r, -2.55, Math.sin(a) * r - p.open * .3); }); }
    probe.y = mix(probe.y, probe.want, 1 - Math.exp(-dt * 2.6)); probe.position.y = probe.y;
    if (forces) {
      const [ci, co, z] = { K: [S.ki, S.ko, 1], Na: [S.nai, S.nao, 1], Cl: [S.cli, S.clo, -1] }[forces], x = CH[forces];
      arrows.conc.position.set(x + 2.9, 0, 1.6); arrows.elec.position.set(x + 4.4, 0, 1.6);
      arrows.conc.set(Math.abs(nernst(ci, co, z)) / 30, ci > co ? 1 : -1); arrows.elec.set(Math.abs(S.V) / 30, (S.V < 0 ? -1 : 1) * z);
      for (const k of ['conc', 'elec']) arrows[k].dy = arrows[k].children[1].position.y + Math.sign(arrows[k].children[1].position.y || 1) * .4;
    }
    water.material.opacity = mix(water.material.opacity, water.on ? .75 : 0, dt * 2); if (water.material.opacity > .01) { const a = water.geometry.attributes.position; water.d.forEach((d, i) => { d.y -= d.s * dt; if (d.y < -7) { d.y = 9; d.x = rnd(-15, 14); } a.setXYZ(i, d.x, d.y, d.z); }); a.needsUpdate = true; }
      if (!still) sn.rotation.y = Math.sin(t * .02) * .1;
    },
    E: () => ({ K: nernst(S.ki, S.ko, 1), Na: nernst(S.nai, S.nao, 1), Cl: nernst(S.cli, S.clo, -1) }),
    set(o) { let c = 0; for (const k in o) if (k in S) { if (k !== 'V' && S[k] !== o[k]) c = 1; S[k] = o[k]; } if (c) populateSoon = 1; },
    reset(o = {}) { donnanEnd(); W.set({ ...BASE, speed: 1, run: true, ...o }); if (!('V' in o)) S.V = ghk(); pc.one = false; pc.t = 0; pc.cb = null; water.on = false; W.forces(null); E.lit(); },
    forces(k) { forces = k; arrows.conc.on = arrows.elec.on = !!k; if (!k) arrows.conc.visible = arrows.elec.visible = false; },
    probe(y) { probe.want = y; if (still) probe.y = y; }, probeIn: () => probe.y < -2.2, show(k, v) { if (k === 'probe') probe.visible = v; else { parts[k].g.visible = v; if (fills[k]) fills[k].visible = !v; } },
    pumpOnce(cb) { pc.one = true; pc.t = 0; pc.cb = cb; }, water(v) { water.on = v; },
  }; return W;
} });
