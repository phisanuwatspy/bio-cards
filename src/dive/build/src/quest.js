/* โจทย์ภาพ 1 นาที: ทาย → ปรับค่าดูผล → MCQ · ทายผิดหรือตอบผิดเข้าคิวทวนของ Dive */
const QZ = {
  ap: { ch: 'ap05', L: [
    { t: 'K⁺ นอก cell สูงขึ้น', tx: ['lab', 'K⁺ นอก cell กับ RMP'], set() { W.reset(); E.view('ko'); E.labels(['K', 'out', 'in']); },
      ask: 'ถ้า K⁺ นอก cell เพิ่มจาก 3 เป็น 10 mM Eₘ จะเป็นอย่างไร', o: ['ลบน้อยลง', 'ลบมากขึ้น', 'เท่าเดิม เพราะ pump ชดเชยได้'],
      goal: 'เลื่อน K⁺ นอก cell ไปที่ 10 mM', ctl: () => slider({ k: 'ko', label: 'K⁺ นอก cell', min: 1, max: 12, log: 1, fmt: v => nf(v) + ' mM', c: 'var(--K)', set: v => W.set({ ko: Math.round(v * 2) / 2, run: true, speed: 3 }) }), ok: () => W.S.ko >= 9.5,
      res: () => `Eₘ จาก −84.6 เป็น **${mv(W.S.V, 0)} mV**`, why: 'K⁺ นอก cell มากขึ้น K⁺ จึงไหลออกน้อยลง E_K ลบน้อยลง และ Eₘ ตาม E_K เพราะเยื่อยอมให้ K⁺ ผ่านมากที่สุด',
      m: ['ผู้ป่วยไตวายมี K⁺ ในเลือด 7.5 mEq/L ระยะแรก cell หัวใจจะเป็นอย่างไร', ['Depolarize จน RMP เข้าใกล้ threshold', 'Hyperpolarize จน RMP ห่างจาก threshold', 'RMP เท่าเดิม แต่ threshold ลดลง', 'RMP เท่าเดิม แต่ refractory period ยาวขึ้น'], 'ถ้าสูงค้างนาน Na⁺ channel จะ inactivate การนำไฟฟ้าจึงช้าลง'] },
    { t: 'เปิดประตู Na⁺', tx: ['lab', 'ion เคลื่อนเข้าหรือออก'], set() { W.reset(); E.view('kna'); E.labels(['K', 'Na', 'out', 'in']); },
      ask: 'ตอนพัก Eₘ อยู่ที่ −84.6 mV ถ้าเปิดประตู Na⁺ ให้กว้างกว่า K⁺ Eₘ จะวิ่งไปทางไหน', o: ['เข้าหา E_Na ที่ +61.5 mV', 'เข้าหา E_K ที่ −104.5 mV', 'เข้าหา E_Cl ที่ −18.5 mV'],
      goal: 'เปิดประตู Na⁺ จนเกิน × 3', ctl: () => slider({ k: 'pna', label: 'ประตู Na⁺', min: .01, max: 5, log: 1, fmt: v => '× ' + nf(v), c: 'var(--Na)', set: v => W.set({ pna: v, run: true, speed: 3 }) }), ok: () => W.S.pna >= 3,
      res: () => `Eₘ จาก −84.6 เป็น **${mv(W.S.V, 0)} mV**`, why: 'Eₘ ถูกดึงไปหา E ของ ion ที่ผ่านเยื่อได้มากที่สุดในตอนนั้น นี่คือขาขึ้นของ action potential',
      m: ['ยาชาปิด voltage-gated Na⁺ channel ผลโดยตรงต่อเส้นประสาทคือข้อใด', ['Depolarize ไม่พอที่จะเกิด action potential', 'RMP เลื่อนไปเท่ากับ E_Na', 'Repolarize เร็วขึ้น เพราะ K⁺ ออกมากขึ้น', 'Hyperpolarize เพราะ Cl⁻ เข้ามากขึ้น'], 'RMP แทบไม่เปลี่ยน แต่ขาขึ้นของ action potential หายไป'] },
    { t: 'ปิดทาง Na⁺ ที่รั่ว', tx: ['lab', 'RMP เกิดขึ้นได้อย่างไร'], set() { W.reset(); E.view('kna'); E.labels(['K', 'Na', 'out', 'in']); },
      ask: 'ตอนพักมี Na⁺ รั่วเข้ามาเล็กน้อย ถ้าปิดรูรั่วนี้จนหมด Eₘ จะเป็นอย่างไร', o: ['ลบมากขึ้น เข้าใกล้ E_K', 'ลบน้อยลง เข้าใกล้ 0', 'เท่าเดิม เพราะ Na⁺ รั่วน้อยมาก'],
      goal: 'เลื่อนประตู Na⁺ ไปซ้ายสุดจนปิด', ctl: () => slider({ k: 'pna', label: 'ประตู Na⁺', min: .001, max: .05, log: 1, zero: 1, fmt: v => v <= .0011 ? 'ปิด' : '× ' + nf(v), c: 'var(--Na)', set: v => W.set({ pna: v <= .0011 ? 0 : v, run: true, speed: 3 }) }), ok: () => W.S.pna === 0,
      res: () => `Eₘ จาก −84.6 เป็น **${mv(W.S.V, 0)} mV**`, why: 'ช่องว่างระหว่าง Eₘ กับ E_K ส่วนใหญ่มาจาก Na⁺ ที่รั่วเข้ามา พอปิดแล้ว Eₘ จึงขยับไปใกล้ E_K',
      m: ['ยาที่ทำให้ K⁺ channel เปิดเพิ่ม มีผลต่อ neuron อย่างไร', ['Hyperpolarize และถูกกระตุ้นยากขึ้น', 'Depolarize และถูกกระตุ้นง่ายขึ้น', 'Hyperpolarize และถูกกระตุ้นง่ายขึ้น', 'Depolarize และเกิด action potential ค้าง'], 'เช่น baclofen จับ GABA-B แล้วเปิด K⁺ channel ผ่าน Gi'] }] },
  enz: { ch: 'bc05', L: [
    { t: 'เพิ่ม substrate 2 เท่า', tx: ['lab', 'จลนศาสตร์'], set() { W.reset({ S: 2 }); E.view('all'); E.labels(['site', 'S']); },
      ask: '[S] เท่ากับ Km ที่ 2 mM ความเร็วจึงเป็น 50% ของ Vmax ถ้าเพิ่ม [S] เป็น 4 mM จะได้เท่าไร', o: ['ราว 67%', 'ราว 100%', 'ราว 55%'],
      goal: 'เลื่อน [S] ไปที่ 4 mM', ctl: () => slider({ k: 'S', label: '[S]', min: 1, max: 20, log: 1, fmt: v => nf(v) + ' mM', c: 'var(--Na)' }), ok: () => W.S.S >= 3.8 && W.S.S <= 4.4,
      res: () => `ความเร็ว **${nf(W.v())}%** ของ Vmax`, why: 'V = Vmax[S]/(Km + [S]) = 4/(2 + 4) ยิ่งเพิ่ม [S] ยิ่งได้เพิ่มน้อยลง เพราะ active site เริ่มเต็ม',
      m: ['Enzyme มี Km 5 mM ต้องใช้ [S] เท่าใดจึงได้ความเร็ว 80% ของ Vmax', ['20 mM', '10 mM', '8 mM', '40 mM'], '0.8 = [S]/(5 + [S]) จึงได้ [S] = 20 mM หรือ 4 เท่าของ Km'] },
    { t: 'Competitive inhibitor', tx: ['lab', 'ตัวยับยั้ง'], set() { W.reset({ S: 2 }); W.set({ inh: 'comp', I: 1.5 }); E.view('all'); E.labels(['site']); },
      ask: 'มี competitive inhibitor อยู่ ถ้าเพิ่ม [S] ให้มากที่สุด ความเร็วจะเป็นอย่างไร', o: ['กลับไปใกล้ Vmax เดิม', 'ตันที่ราว 40% ของเดิม', 'ไม่เพิ่ม เพราะ active site ถูกปิดถาวร'],
      goal: 'เลื่อน [S] ไปขวาสุด', ctl: () => slider({ k: 'S', label: '[S]', min: 1, max: 50, log: 1, fmt: v => nf(v) + ' mM', c: 'var(--Na)' }), ok: () => W.S.S >= 45,
      res: () => `ความเร็ว **${nf(W.v())}%** ของ Vmax เดิม`, why: 'ทั้งคู่แย่ง active site เดียวกัน substrate มากพอก็ชนะได้ Km จึงเพิ่มแต่ Vmax เท่าเดิม',
      m: ['Fomepizole แย่ง active site ของ alcohol dehydrogenase กับ methanol ค่าของ enzyme ต่อ methanol จะเป็นอย่างไร', ['Km เพิ่ม Vmax เท่าเดิม', 'Km ลด Vmax ลด', 'Km เท่าเดิม Vmax ลด', 'Km เพิ่ม Vmax ลด'], 'เป็น competitive inhibitor จึงลดการเกิด formic acid ได้'] },
    { t: 'Noncompetitive inhibitor', tx: ['lab', 'ตัวยับยั้ง'], set() { W.reset({ S: 2 }); W.set({ inh: 'non', I: 1.5 }); E.view('all'); E.labels(['site', 'allo']); },
      ask: 'คราวนี้เป็น noncompetitive inhibitor ถ้าเพิ่ม [S] ให้มากที่สุด ความเร็วจะเป็นอย่างไร', o: ['เพิ่มขึ้นแล้วตันต่ำกว่าเดิม', 'กลับไปใกล้ Vmax เดิม', 'ลดลง เพราะ substrate ไปจับที่ allosteric site'],
      goal: 'เลื่อน [S] ไปขวาสุด', ctl: () => slider({ k: 'S', label: '[S]', min: 1, max: 50, log: 1, fmt: v => nf(v) + ' mM', c: 'var(--Na)' }), ok: () => W.S.S >= 45,
      res: () => `ความเร็ว **${nf(W.v())}%** ของ Vmax เดิม`, why: 'มันจับคนละที่กับ substrate เพิ่ม [S] เท่าไรก็ไล่ไม่ออก Vmax จึงลดแต่ Km เท่าเดิม',
      m: ['กราฟ Lineweaver-Burk ของ noncompetitive inhibitor ต่างจากตอนไม่มี inhibitor อย่างไร', ['ตัดแกน y สูงขึ้น ตัดแกน x จุดเดิม', 'ตัดแกน y จุดเดิม ตัดแกน x ใกล้ศูนย์ขึ้น', 'ตัดแกน y สูงขึ้น และเส้นขนานกับเดิม', 'ตัดแกน y ต่ำลง ตัดแกน x จุดเดิม'], 'แกน y คือ 1/Vmax จึงสูงขึ้น แกน x คือ −1/Km จึงอยู่ที่เดิม'] }] },
  rec: { ch: 'ph05', L: [
    { t: 'Competitive antagonist', tx: ['lab', 'Potency, efficacy และ antagonist'], set() { W.reset({ A: 30 }); W.set({ B: 100 }); E.view('all'); E.labels(['r', 'a', 'b', 'out', 'in']); },
      ask: 'มี competitive antagonist แย่งจับอยู่ ผลจึงเหลือน้อย ถ้าเพิ่ม agonist มาก ๆ ผลจะเป็นอย่างไร', o: ['กลับไปใกล้ Emax เดิม', 'ตันที่ครึ่งหนึ่งของ Emax เดิม', 'ไม่เพิ่ม เพราะ receptor ถูกปิดถาวร'],
      goal: 'เพิ่ม agonist จนเกิน 3,000 nM', ctl: () => slider({ k: 'A', label: 'Agonist', min: 1, max: 10000, log: 1, fmt: v => nf(v) + ' nM', c: 'var(--Na)' }), ok: () => W.S.A >= 3000,
      res: () => `ผล **${nf(W.resp())}%** ของ Emax`, why: 'ทั้งคู่แย่งที่เดียวกันและหลุดได้ agonist มากพอก็ชนะ กราฟจึงเลื่อนขวาแต่ Emax เท่าเดิม',
      m: ['Agonist มี EC₅₀ 10 nM ให้ competitive antagonist ที่ [B] เป็น 4 เท่าของ K_B EC₅₀ ใหม่เป็นเท่าใด', ['50 nM', '40 nM', '14 nM', '80 nM'], 'Dose ratio = 1 + [B]/K_B = 5 จึงได้ 10 × 5'] },
    { t: 'Receptor ถูกปิดถาวร', tx: ['lab', 'Potency, efficacy และ antagonist'], set() { W.reset({ A: 30 }); W.set({ irr: .5 }); E.view('all'); E.labels(['r', 'a', 'out', 'in']); },
      ask: 'Receptor ครึ่งหนึ่งถูกปิดถาวร และไม่มี receptor สำรอง ถ้าเพิ่ม agonist จนล้น ผลสูงสุดจะได้เท่าไร', o: ['ราว 50%', 'ราว 100%', 'ราว 25%'],
      goal: 'เพิ่ม agonist จนเกิน 3,000 nM', ctl: () => slider({ k: 'A', label: 'Agonist', min: 1, max: 10000, log: 1, fmt: v => nf(v) + ' nM', c: 'var(--Na)' }), ok: () => W.S.A >= 3000,
      res: () => `ผล **${nf(W.resp())}%** ของ Emax เดิม`, why: 'Receptor ที่ปิดถาวรไล่ไม่ออก เหลือให้ใช้แค่ครึ่งเดียว Emax จึงลด',
      m: ['Phenoxybenzamine จับ α receptor แบบถาวร ข้อดีก่อนผ่าตัด pheochromocytoma คือข้อใด', ['Catecholamine ที่หลั่งมากแย่ง receptor คืนไม่ได้', 'ฤทธิ์หมดทันทีหลังหยุดยา', 'ลดการสร้าง catecholamine ในต่อมหมวกไต', 'กราฟเลื่อนขวาโดย Emax เท่าเดิม'], 'ต่างจาก competitive antagonist ที่ catecholamine มากพอก็เอาชนะได้'] },
    { t: 'Partial agonist', tx: ['lab', 'Potency, efficacy และ antagonist'], set() { W.reset({ A: 10 }); W.set({ ia: .4 }); E.view('all'); E.labels(['r', 'a', 'out', 'in', 'sig']); },
      ask: 'ยานี้เป็น partial agonist ถ้าเพิ่มจน receptor ถูกจับเกือบหมด ผลจะเป็นอย่างไร', o: ['ตันต่ำกว่า full agonist', 'เท่ากับ full agonist', 'ลดลง เพราะ receptor เต็ม'],
      goal: 'เพิ่มยาจนเกิน 1,000 nM', ctl: () => slider({ k: 'A', label: 'Partial agonist', min: 1, max: 10000, log: 1, fmt: v => nf(v) + ' nM', c: 'var(--Na)' }), ok: () => W.S.A >= 1000,
      res: () => `ผล **${nf(W.resp())}%** แม้จับ receptor แล้ว ${nf(W.occ() * 100)}%`, why: 'จับได้เต็มแต่กระตุ้นได้ไม่เต็ม Emax จึงต่ำ และยังแย่งที่ของ full agonist ด้วย',
      m: ['ผู้ป่วยติด morphine ได้ buprenorphine ทันทีแล้วเกิดอาการถอนยา เพราะอะไร', ['แย่ง μ-receptor จาก morphine แต่กระตุ้นได้น้อยกว่า', 'ปิด μ-receptor โดยไม่กระตุ้นเลยแบบ naloxone', 'เหนี่ยวนำ enzyme ให้ทำลาย morphine เร็วขึ้น', 'กระตุ้น μ-receptor แรงกว่า morphine จน receptor ลด'], 'Affinity สูงแต่ efficacy ต่ำกว่า จึงต้องรอให้เริ่มมีอาการถอนก่อนให้ยา'] }] },
};
const sb = t => t.replace(/([EK])_(Na|Cl|K|B)/g, '$1<sub>$2</sub>'), es = t => sb(esc(t));
function quest(n) {
  const Z = QZ[D.id], z = Z.L[n - 1], my = ++token; let pr = null, live2 = false; calm(0); cfg.rest(); z.set(); E.lit();
  const back = () => HB3 ? HB3.HUBTOPIC(Z.ch, ...z.tx) : go(D.id), mark = (q, a, r) => { try { window.RC && RC.mark(q, a, r, Z.ch); } catch (e) {} };
  const bar = el(`<div class="bar"><span>โจทย์ภาพ ${n} จาก ${Z.L.length}</span></div>`), x = el('<button class="quit">กลับไปบทเรียน</button>'); x.onclick = back; bar.append(x);
  const st = (k, t) => el(`<p class="qs"><b>${k}</b> ${t}</p>`);
  pane.replaceChildren(bar, el(`<h2>${es(z.t)}</h2>`), st(1, 'ทายก่อน'), el(`<p class="ask">${es(z.ask)}</p>`)); pane.scrollTop = 0;
  const o = el('<div class="opts"></div>'); pane.append(o);
  shuf(z.o.map((t, i) => [t, i])).forEach(([t, i]) => { const b = el(`<button>${es(t)}</button>`); b.dataset.i = i; b.onclick = () => { if (pr !== null) return; pr = i; [...o.children].forEach(y => { y.disabled = true; }); b.classList.add('pk'); act(); }; o.append(b); });
  function act() {
    const g = el(`<p class="goal">${es(z.goal)}</p>`), box = el('<section class="box"></section>'); box.append(g, z.ctl()); pane.append(st(2, 'ปรับดูว่าทายถูกไหม'), box); box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    let v0 = null, tk = 0; ui.live = () => { if (my !== token || live2) return; if (!z.ok()) { tk = 0; return; } const v = W.S.V, t = Date.now(); if (!tk || (v != null && Math.abs(v - v0) > .15)) { v0 = v; tk = t; return; } if (t - tk < 450) return; live2 = true; ui.live = null; setTimeout(() => my === token && reveal(g), 60); };
  }
  function reveal(g) {
    const ok = pr === 0; [...o.children].forEach(y => { if (y.dataset.i === '0') y.classList.add('ok'); else if (+y.dataset.i === pr) y.classList.add('no'); }); if (!ok) mark(z.ask, z.o[0] + ' · ' + z.why, 0);
    g.className = 'goal done'; g.innerHTML = sb(md(z.res())); const b = btn('ทำข้อสอบเรื่องนี้', () => { b.parentNode.remove(); mcq(ok); }); pane.append(el(`<p class="re ${ok ? 'ok' : 'no'}">${ok ? 'ทายถูก' : 'ทายไม่ตรง'}</p>`), el(`<p class="an">${es(z.why)}</p>`), row(b)); b.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  function mcq(p0) {
    const [q, L, e] = z.m, w = el('<div class="opts"></div>'), h = st(3, 'ข้อสอบ'); pane.append(h, el(`<p class="ask">${es(q)}</p>`), w);
    shuf(L.map((t, i) => [t, i])).forEach(([t, i]) => { const b = el(`<button>${es(t)}</button>`); b.dataset.i = i; b.onclick = () => { const ok = i === 0; [...w.children].forEach(y => { y.disabled = true; if (y.dataset.i === '0') y.classList.add('ok'); }); if (!ok) b.classList.add('no'); mark(q, L[0] + ' · ' + e, ok ? 2 : 0);
      const nx = Z.L[n], r = row(nx ? btn('ข้อต่อไป · ' + es(nx.t), () => go(D.id + '-q' + (n + 1))) : btn('กลับไปบทเรียน', back), nx ? btn('กลับไปบทเรียน', back, 1) : btn('ทำใหม่ตั้งแต่ข้อ 1', () => go(D.id + '-q1'), 1)); pane.append(el(`<p class="re ${ok ? 'ok' : 'no'}">${ok ? 'ถูก' : 'ยังไม่ใช่'}</p>`), el(`<p class="an">${es(e)}</p>`)); if (!ok || !p0) pane.append(el('<p class="x">เก็บข้อที่พลาดไว้ใน "ทวนวันนี้" แล้ว จะถามใหม่พรุ่งนี้</p>')); pane.append(r); r.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }; w.append(b); });
    h.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }
}
