/* โหมดแข่ง: แผนรายวันจนถึงวันแข่ง · คลังข้อสอบ 6 วิชา · สอบจำลอง · ทวนก่อนลืม */
window.RACE = (() => {
  const DAY = 864e5, HALF = [.6, 1.5, 4, 9, 20, 45], KEY = 'dive-race-v1', SN = [1, 2, 3, 4, 5, 6], root = document.getElementById('race'), app = document.getElementById('app');
  const HB = (() => { try { return window.parent !== window && parent.HUBGO ? parent : null; } catch (e) { return null; } })(); let U, IX = null, ixErr = false, TP = {}, QS = {}, NT = {}, HK = {}, loading = {}, tok = 0, REF = {}, busy = false, view = '', tm = 0, from = null;
  const ls = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }, sv = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  /* S = แผนและผลสอบ · C[วิชา] = ความจำรายข้อ { id: [กล่อง, จำนวนครั้ง, เวลา, ผิดล่าสุด] } */
  const S = Object.assign({ date: '2027-01-12', dat: 0, start: 0, lv: null, days: {}, done: {}, tu: {}, best: {}, last: '', mk: [], at: 0 }, ls(KEY) || {}), C = {}; SN.forEach(s => C[s] = ls(KEY + '-' + s) || {});
  const dk = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }, mid = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d).getTime(); };
  const left = () => Math.round((mid(S.date) - mid(dk())) / DAY), nice = k => new Date(mid(k)).toLocaleDateString('th-TH', { day: 'numeric', month: 'long' });
  const kp = (s, i) => { const c = C[s][i]; return c ? (c[0] ? 1 : .15) * Math.pow(2, -(Date.now() - c[2]) / DAY / HALF[c[0]]) : 0; };
  const tStr = t => t.c.reduce((a, i) => a + kp(t.s, i), 0) / (t.c.length || 1), sT = s => IX.t.filter(t => t.s === s), sStr = s => { const L = sT(s); return L.reduce((a, t) => a + tStr(t), 0) / L.length; };
  const dueIds = () => { const L = []; SN.forEach(s => { for (const i in C[s]) if (kp(s, i) < .72) L.push([s, i]); }); return L.sort((a, b) => kp(...a) - kp(...b)); }, wrongIds = () => { const L = []; SN.forEach(s => { for (const i in C[s]) if (C[s][i][3]) L.push([s, i]); }); return L; };

  /* ---------- เก็บ ---------- */
  const tmr = {}, bz = {};
  function save(...ks) { S.at = Date.now(); for (const k of ks) { sv(k ? KEY + '-' + k : KEY, k ? C[k] : S); clearTimeout(tmr[k]); tmr[k] = setTimeout(() => push(k), 1800); } }
  async function push(k) { if (!REF[k]) return; if (bz[k]) { clearTimeout(tmr[k]); tmr[k] = setTimeout(() => push(k), 1500); return; } bz[k] = 1; try { await REF[k].set(JSON.parse(JSON.stringify(k ? { c: C[k] } : S))); } catch (e) {} bz[k] = 0; }
  function mergeS(r) { if ((r.dat || 0) > (S.dat || 0)) { S.date = r.date; S.dat = r.dat; } if (r.start && (!S.start || r.start < S.start)) S.start = r.start; if (!S.lv || (r.lv && r.lv.at > S.lv.at)) S.lv = r.lv || S.lv; for (const d in r.days || {}) S.days[d] = r.days[d]; for (const t in r.best || {}) S.best[t] = Math.max(S.best[t] || 0, r.best[t]); if (!S.last) S.last = r.last || ''; for (const t in r.tu || {}) if (!S.tu[t] && !S.done[t]) S.tu[t] = r.tu[t]; for (const t in r.done || {}) S.done[t] = Math.max(S.done[t] || 0, r.done[t]); const seen = new Set(S.mk.map(m => m.at)); (r.mk || []).forEach(m => seen.has(m.at) || S.mk.push(m)); S.mk.sort((a, b) => b.at - a.at); }
  async function sync() { try { const c = window.claude; if (!c) return; const [db, user] = await Promise.all([c.use('db'), c.use('user')]); if (!db || !user) return; const id = await user.id(); if (!id) return; for (const k of [0, ...SN]) { const ref = db.doc('data/users/' + id + '/race' + (k || '')), s = await ref.get(); if (s.metadata && s.metadata.fromCache && !s.exists) continue; if (s.exists) { const v = JSON.parse(JSON.stringify(s.data())); if (!k) mergeS(v); else for (const i in v.c || {}) if (!C[k][i] || v.c[i][2] > C[k][i][2]) C[k][i] = v.c[i]; } REF[k] = ref; if (s.exists || (k ? Object.keys(C[k]).length : S.at)) save(k); } tell(); if (view === 'home' && !root.hidden) home(); } catch (e) {} }
  const grade = (s, i, ok) => { const c = C[s][i]; C[s][i] = [ok ? Math.min(5, c ? c[0] + 1 : 3) : 0, (c ? c[1] : 0) + 1, Date.now(), ok ? 0 : 1]; };

  /* ---------- โหลดคลัง ---------- */
  const get = async f => { for (let n = 0; ; n++) try { const r = await fetch(f); if (!r.ok) throw r.status; return await r.json(); } catch (e) { if (n > 1) throw e; await new Promise(r => setTimeout(r, 500 * (n + 1))); } };
  const need = s => QS[s] ? Promise.resolve() : loading[s] ||= get(`race${s}.json`).then(d => { const m = {}; d.q.forEach(q => m[q[0]] = q); Object.assign(NT, d.n); Object.assign(HK, d.h || {}); QS[s] = m; }).finally(() => delete loading[s]);
  const tell = () => window.dispatchEvent(new Event('race-ready'));
  const ready = get('race.json').then(d => { IX = d; d.t.forEach(t => TP[t.id] = t); if (HB) { let ch = 0; HB.HUBT.forEach(t => { const h = ls('xk-' + t.xk + '-hist') || []; if (!h.length) return; const p = Math.max(...h.map(x => x.p || 0)); if (!(S.best[t.id] >= p)) { S.best[t.id] = p; ch = 1; } if (!S.done[t.id]) { S.done[t.id] = Date.now(); ch = 1; } }); if (ch) save(0); } tell(); }).catch(() => { ixErr = true; });
  async function withQ(ss, f) { const my = ++tok; view = 'load'; put(U.el('<div class="q"><p class="note">กำลังเปิดคลังข้อสอบ</p></div>')); try { await Promise.all([...new Set(ss)].map(need)); if (my === tok) f(); } catch (e) { if (my !== tok) return; const d = U.el('<div class="q"><p class="note err">เปิดคลังข้อสอบไม่ได้ ตรวจอินเทอร์เน็ตแล้วลองใหม่</p></div>'); d.append(U.row(U.btn('ลองใหม่', () => withQ(ss, f)), U.btn('กลับ', home, 1))); put(d); } }

  /* ---------- แผนรายวัน: เก็บให้ครบก่อน 2 วันสุดท้าย · 3 วันสุดท้ายมีสอบจำลองทุกวัน ---------- */
  function today() {
    const k = dk(); if (S.days[k]) return S.days[k]; const L = left(), rem = IX.t.filter(t => !S.done[t.id]), n = L < 1 ? 0 : Math.min(12, Math.ceil(rem.length / Math.max(1, L - 2))), pick = [], cnt = {}, tot = {}; IX.t.forEach(t => tot[t.s] = (tot[t.s] || 0) + 1);
    while (pick.length < Math.min(n, rem.length)) { let best = null, bv = -Infinity; for (const s of SN) { const r = rem.filter(t => t.s === s && !pick.includes(t.id)); if (!r.length) continue; const a = S.lv ? S.lv.by[s - 1] : null, v = r.length / tot[s] + (a && a[1] ? .4 * (1 - a[0] / a[1]) : 0) - (cnt[s] || 0) * .22; if (v > bv) { bv = v; best = r[0]; } } pick.push(best.id); cnt[best.s] = (cnt[best.s] || 0) + 1; }
    const d = Math.round((mid(k) - mid(dk(S.start || Date.now()))) / DAY); S.days[k] = { t: pick, m: L >= 1 && (L <= 3 || (d > 0 && d % 4 === 0)) ? 1 : 0, r: 0 }; if (!S.start) S.start = Date.now(); save(0); return S.days[k];
  }
  const mocked = () => S.mk.some(m => m.k === 'mock' && dk(m.at) === dk());

  /* ---------- หน้าหลัก ---------- */
  function put(...n) { clearInterval(tm); root.replaceChildren(...n); root.scrollTop = 0; }
  const back = (t, f) => { const b = U.el(`<button class="lk">${t}</button>`); b.onclick = f; return b; };
  const rows = x => { const a = x.split(' · '); return a.length > 1 ? a.map(y => `<span>${U.md(y)}</span>`).join('') : U.md(x); }, line = x => { const m = /^(\d)\) (.*)$/s.exec(x); return m ? `<p class="n" data-n="${m[1]}">${rows(m[2])}</p>` : `<p>${rows(x)}</p>`; };
  function passage(q) {                                 // ส่วนของสรุปที่ตอบข้อนี้ พร้อมไฮไลต์บรรทัด
    let k = q[8] - 1; if (!(k >= 0)) return U.el(`<div class="nt rd all">${(NT[q[1]] || []).map(g => (g[0] ? `<h4>${U.esc(g[0])}</h4>` : '') + g[1].map(line).join('')).join('')}</div>`); for (const g of NT[q[1]] || []) { if (k < g[1].length) { const d = U.el(`<div class="nt rd">${g[0] ? `<h4>${U.esc(g[0])}</h4>` : ''}${g[1].map(line).join('')}</div>`); d.querySelectorAll('p')[k].classList.add('hl'); return d; } k -= g[1].length; } return null;
  }
  const reader = (q, main) => { const p = passage(q); if (!p) return null; const b = U.btn(q[8] ? 'อ่านบรรทัดที่เกี่ยวข้อง' : 'อ่านสรุปหัวข้อนี้', () => { const w = b.closest('.row'); w.after(p); b.remove(); (p.querySelector('.hl') || p.querySelector('p')).scrollIntoView({ block: 'center', behavior: 'smooth' }); }, !main); return b; };
  function item(cls, t, sub, r, f) { const li = U.el(`<li class="${cls}"><button><i></i><span><b>${U.esc(t)}</b><small>${U.esc(sub)}</small></span><span>${U.esc(r)}</span></button></li>`); li.firstChild.onclick = f; return li; }
  const ICON = { plan: '<path d="M5 6.5h14M5 12h14M5 17.5h9"/>', exam: '<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4.2l2.8 1.8M9.5 2.8h5"/>' }, arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M12.5 6l6 6-6 6"/></svg>';
  const pct = t => S.done[t.id] ? 1 : t.c.filter(i => C[t.s][i]).length / (t.c.length || 1) * .95, begin = id => { const t = TP[id]; from = () => topic(id); tutor(id); return t; };
  function card(c, badge, title, sub, pill, p, f) { const b = U.el(`<button class="cd" style="--c:var(--c${c})"><span class="cdh"><i class="bd">${badge}</i>${pill ? `<em class="pl">${U.esc(pill).replace(/^สอบสูงสุด/, "<s>สอบ</s>สูงสุด")}</em>` : ''}</span><b>${U.esc(title)}</b><span class="sb1">${U.esc(sub)}</span>${p === null ? '' : `<span class="pg"><i style="width:${Math.round(p * 100)}%"></i></span>`}</button>`); b.onclick = f; return b; }
  function banner(t) {                                   // แถบเรียนต่อจากครั้งก่อน
    const on = S.tu[t.id] !== undefined, b = U.el(`<button class="bn"><i class="bd">${String(t.no).padStart(2, '0')}</i><span><small>${on ? 'เรียนต่อจากครั้งก่อน' : 'เริ่มเรื่องต่อไปของวันนี้'}</small><b>${U.esc(t.t)} · ${U.esc(t.h)}</b></span><i class="ar">${arrow}</i></button>`); b.onclick = () => begin(t.id); return b;
  }
  const nextUp = () => { const l = S.last && S.tu[S.last] !== undefined && !S.done[S.last] ? S.last : Object.keys(S.tu).find(i => TP[i] && !S.done[i]); return TP[l] || today().t.map(i => TP[i]).find(t => t && !S.done[t.id]) || IX.t.find(t => !S.done[t.id]); };
  const loadMsg = () => { put(U.el(`<div class="q"><p class="note${ixErr ? ' err' : ''}">${ixErr ? 'เปิดคลังข้อสอบไม่ได้ ตรวจอินเทอร์เน็ตแล้วเปิดหน้านี้ใหม่' : 'กำลังเปิดบทเรียน'}</p></div>`)); return ready.then(() => IX && !root.hidden && open(cur)); };
  function hub() { return (from || home)(); }
  function home() {                                      // หน้าแรก: เรียนต่อ + การ์ด 6 วิชา + แผน + สอบ
    if (HB) { HB.location.hash = 'home'; return; } if (!IX) return loadMsg(); ++tok; busy = false; view = 'home'; from = home; const L = left(), d = U.el('<div class="wd"></div>'), n = nextUp(), g = U.el('<div class="gd"></div>'), P = today(), rem = P.t.filter(i => TP[i] && !S.done[i]).length, due = dueIds().length;
    d.append(U.el(`<p class="cnt">${L > 0 ? `อีก <b>${L} วัน</b> แข่ง ${nice(S.date)}` : L === 0 ? 'วันนี้วันแข่ง' : `ผ่านวันแข่ง ${nice(S.date)} แล้ว`}</p>`)); if (n) d.append(banner(n));
    SN.forEach(s => { const T = sT(s), dn = T.filter(t => S.done[t.id]).length, bs = Math.max(0, ...S.mk.filter(m => m.n >= 60 && m.by[s - 1][1]).map(m => m.by[s - 1][0] / m.by[s - 1][1])); g.append(card(s, '0' + s, IX.e[s - 1], IX.s[s - 1], bs ? `สอบสูงสุด ${Math.round(bs * 100)}%` : `${dn}/${T.length} บท`, dn / T.length, () => DIVE_GO('race-' + s))); });
    const bm = Math.max(0, ...S.mk.filter(m => m.k === 'mock').map(m => m.s / m.n)), ic = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;
    g.append(card(7, ic('plan'), 'แผนวันนี้', rem || due ? [rem ? `เหลือ ${rem} บท` : '', due ? `ทวน ${Math.min(50, due)} ข้อ` : ''].filter(Boolean).join(' · ') : 'ครบแล้ววันนี้', '', P.t.length ? 1 - rem / P.t.length : null, () => DIVE_GO('race-plan')), card(8, ic('exam'), 'สอบรวม 6 วิชา', 'วัดระดับ · สอบจำลอง · ข้อที่เคยผิด', bm ? `สอบสูงสุด ${Math.round(bm * 100)}%` : '', null, () => DIVE_GO('race-exam')));
    const dt = U.el(`<div class="ft"><label>วันแข่ง <input type="date" value="${S.date}"></label></div>`); dt.querySelector('input').onchange = e => { if (!/^\d{4}-\d\d-\d\d$/.test(e.target.value)) return; S.date = e.target.value; S.dat = Date.now(); const k = dk(), Q = S.days[k]; if (Q && !Q.t.some(t => S.done[t])) delete S.days[k]; save(0); home(); };
    const th = () => app.classList.contains('lt') ? 'พื้นมืด' : 'พื้นสว่าง'; dt.append(back(th(), e => { const l = app.classList.toggle('lt'); sv('dive-read', l ? 'lt' : 'dk'); e.currentTarget.textContent = th(); }), back('ภาพ 3D', () => DIVE_GO('3d'))); d.append(g, dt); put(d);
  }
  const top = (t, sub, f) => { const d = U.el('<div class="wd"></div>'); d.append(back('‹ กลับ', f), U.el(`<h2>${U.esc(t)}</h2>`), U.el(`<p class="goal" style="margin:4px 0 0">${sub}</p>`)); return d; };
  const grp = {};
  function subj(s) {                                     // กลุ่มบทอยู่ข้าง (มือถืออยู่บน) แตะแล้วการ์ดเปลี่ยนตรงนั้น ไม่ต้องเลื่อน
    ++tok; busy = false; view = 'subj'; from = () => DIVE_GO('race-' + s); const T = sT(s), G = IX.d[s], d = top(IX.e[s - 1], `${IX.s[s - 1]} · ${T.length} บท · ${T.reduce((a, t) => a + t.n, 0).toLocaleString('en-US')} ข้อ`, () => DIVE_GO('race')), on = t => S.tu[t.id] !== undefined && !S.done[t.id], has = f => G.findIndex(g => g[1].some(i => f(TP[i])));
    if (grp[s] === undefined) grp[s] = Math.max(0, [has(t => t.id === S.last && on(t)), has(on), has(t => !S.done[t.id])].find(i => i >= 0) ?? 0);
    const bar = U.el('<div class="gt" role="tablist" aria-label="กลุ่มบท"></div>'), w = U.el('<div class="gd gc" role="tabpanel"></div>');
    const pick = k => { grp[s] = k; [...bar.children].forEach((b, i) => { b.setAttribute('aria-selected', i === k); if (i === k && bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: b.offsetLeft - (bar.clientWidth - b.offsetWidth) / 2 }); });
      w.replaceChildren(...G[k][1].map(i => { const t = TP[i]; const c = card((t.no - 1) % 8 + 1, String(t.no).padStart(2, '0'), t.t, t.h, S.best[i] !== undefined ? S.best[i] + '%' : on(t) ? 'เรียนค้าง' : '', pct(t), () => topic(i)), p = c.querySelector('.pl'); if (p) c.append(p); return c; })); };
    G.forEach(([g, ids], k) => { const b = U.el(`<button role="tab"><span>${U.esc(g)}</span><i>${ids.filter(i => S.done[i]).length}/${ids.length}</i></button>`); b.onclick = () => pick(k); bar.append(b); });
    const m = U.el('<div class="gm"></div>'); m.append(bar, w); d.classList.add('sj'); d.append(m); put(d); pick(grp[s]);
  }
  let tab = 'learn';
  function topic(id, tb) { if (HB) { HB.HUBGO(id); return; }                               // หน้าบท: เรียน · สรุป · สอบ
    const t = TP[id]; tab = tb || 'learn'; withQ([t.s], () => {
      view = 'topic'; from = () => topic(id, tab); const d = U.el(`<div class="q tp" style="--c:var(--c${(t.no - 1) % 8 + 1})"></div>`), all = Object.values(QS[t.s]).filter(q => q[1] === id), rest = all.filter(q => !t.c.includes(q[0])), live = window.LEARN && LEARN[id], bar = U.el('<div class="tb3" role="tablist"></div>'), body = U.el('<div></div>');
      const quizCore = () => quiz(t.c.map(i => [t.s, i]), { title: t.t, end: p => { S.done[id] = Date.now(); S.best[id] = Math.max(S.best[id] || 0, p); save(0); } }), more = () => { const p = [...U.shuf(rest.filter(q => !C[t.s][q[0]])), ...rest.filter(q => C[t.s][q[0]]).sort((a, b) => kp(t.s, a[0]) - kp(t.s, b[0]))].slice(0, 20); quiz(p.map(q => [t.s, q[0]]), { title: t.t, end: p => { S.best[id] = Math.max(S.best[id] || 0, p); save(0); } }); };
      const V = {
        learn() { const h = live ? live.steps.map(x => x.t) : (NT[id] || []).map(g => g[0]).filter(Boolean); body.append(U.el(`<p class="ld">${live ? 'ลองทำเองทีละขั้น จนเห็นว่าทำไมถึงเป็นแบบนั้น แล้วค่อยรู้ชื่อ' : 'tutor สอนทีละช่วงสั้นๆ แล้วถามเช็กทันที ถ้าผิดจะสอนซ้ำ'}</p>`), U.row(U.btn(S.tu[id] !== undefined ? 'เรียนต่อ' : S.done[id] ? 'เรียนอีกรอบ' : 'เริ่มเรียน', () => begin(id)), t.w ? U.btn('ดูภาพ 3D', () => DIVE_GO(t.w), 1) : null)); if (h.length) body.append(U.el(`<h3>ในบทนี้มีอะไร</h3>`), U.el(`<ol class="ol">${h.map(x => `<li>${U.esc(x)}</li>`).join('')}</ol>`)); },
        read() { body.append(U.el(`<div class="nt">${(NT[id] || []).map(g => (g[0] ? `<h4>${U.esc(g[0])}</h4>` : '') + g[1].map(line).join('')).join('')}</div>`), U.row(U.btn('ไปสอบบทนี้', () => pickTab('exam')))); },
        exam() { const u = U.el('<ul class="rl nx"></ul>'); u.append(item('', 'ข้อแกน', 'ครบทุกจุดสำคัญของบท', t.c.length + ' ข้อ', quizCore)); if (rest.length) u.append(item('', 'ฝึกเพิ่ม', `สุ่มจากอีก ${rest.length} ข้อที่เหลือ`, Math.min(20, rest.length) + ' ข้อ', more)); body.append(U.el(`<p class="ld">${S.best[id] !== undefined ? `คะแนนสูงสุดของบทนี้ <b>${S.best[id]}%</b>` : 'ยังไม่เคยสอบบทนี้'}</p>`), u); } };
      const pickTab = k => { tab = k; [...bar.children].forEach(b => b.setAttribute('aria-selected', b.dataset.k === k)); body.replaceChildren(); V[k](); };
      [['learn', 'เรียน'], ['read', 'สรุป'], ['exam', 'สอบ']].forEach(([k, n]) => { const b = U.el(`<button role="tab" data-k="${k}">${n}</button>`); b.onclick = () => pickTab(k); bar.append(b); });
      d.append(back('‹ ' + U.esc(IX.e[t.s - 1]), () => DIVE_GO('race-' + t.s)), U.el(`<div class="th1"><i class="bd">${String(t.no).padStart(2, '0')}</i><div><h2>${U.esc(t.t)}</h2><p>${U.esc(t.h)}</p></div></div>`), bar, body, U.el(`<p class="x" style="margin-top:34px">${t.src ? 'ที่มา ' + t.src : 'ความรู้มาตรฐาน ยังไม่ได้เทียบกับสไลด์อาจารย์'}</p>`)); pickTab(tab); put(d);
    });
  }
  function plan() {
    if (!IX) return loadMsg(); ++tok; busy = false; view = 'plan'; from = () => DIVE_GO('race-plan'); const L = left(), P = today(), due = dueIds(), rn = Math.min(50, due.length), D = P.t.map(i => TP[i]).filter(Boolean), rem = D.filter(t => !S.done[t.id]), qn = rn + rem.reduce((a, t) => a + t.c.length, 0) + (P.m && !mocked() ? 100 : 0), d = top('แผนวันนี้', qn ? `เหลือ ${qn} ข้อ ราว ${Math.max(5, Math.round(qn / 5) * 5)} นาที` : 'ครบแล้ววันนี้', () => DIVE_GO('race')), ul = U.el('<ul class="rl"></ul>'), g = U.el('<div class="gd"></div>');
    if (rn || P.r) ul.append(item(rn ? '' : 'dn', 'ทวนข้อที่พลาดหรือเริ่มลืม', rn ? 'ทำก่อนเรื่องใหม่' : 'ครบแล้ววันนี้', rn ? rn + ' ข้อ' : '', () => rn && withQ(due.slice(0, rn).map(x => x[0]), () => quiz(due.slice(0, rn), { title: 'ทวน', end: () => { P.r = 1; save(0); } })))); if (P.m) ul.append(item(mocked() ? 'dn' : '', 'สอบจำลอง', 'คละ 6 วิชา 100 นาที', '100 ข้อ', mock)); if (ul.children.length) d.append(ul);
    D.forEach(t => g.append(card(t.s, String(t.no).padStart(2, '0'), t.t, t.h, S.done[t.id] ? 'เสร็จแล้ว' : ['A&P', 'Biochem', 'Micro', 'Pharmaco', 'Herb', 'Analysis'][t.s - 1], pct(t), () => topic(t.id)))); d.append(U.el('<h3 class="gh">บทของวันนี้</h3>'), g);
    if (!rem.length && L > 0 && IX.t.some(t => !S.done[t.id])) d.append(U.row(U.btn('เอาบทของพรุ่งนี้มาทำก่อน', () => { const r = IX.t.filter(t => !S.done[t.id] && !P.t.includes(t.id)).sort((a, b) => sStr(a.s) - sStr(b.s)).slice(0, 2); if (r.length) { P.t.push(...r.map(t => t.id)); save(0); } plan(); }, 1))); put(d);
  }
  function examPage() {
    if (!IX) return loadMsg(); ++tok; busy = false; view = 'exam'; from = () => DIVE_GO('race-exam'); const wr = wrongIds(), d = top('สอบรวม 6 วิชา', 'ฝึกแบบสนามจริง', () => DIVE_GO('race')), u = U.el('<ul class="rl nx"></ul>');
    u.append(item('', 'วัดระดับ', S.lv && S.lv.by.some(b => b[1]) ? 'ทำแล้ว ทำซ้ำเพื่อจัดแผนใหม่ได้' : 'ให้แผนเริ่มจากวิชาที่อ่อนก่อน', '60 ข้อ', level), item('', 'สอบจำลอง', '100 นาที เฉลยหลังส่ง', '100 ข้อ', mock), item('', 'รอบเร็ว', 'ข้อละ 30 วินาที', '20 ข้อ', fast)); if (wr.length) u.append(item('', 'ข้อที่เคยผิด', 'ตอบถูกแล้วจะหายไปจากรายการ', wr.length + ' ข้อ', () => { const p = U.shuf(wr).slice(0, 20); withQ(p.map(x => x[0]), () => quiz(p, { title: 'ข้อที่เคยผิด' })); })); d.append(u);
    if (S.mk.length) d.append(U.el(`<div><h3>ผลที่ผ่านมา</h3>${S.mk.slice(0, 8).map(m => `<p class="note" style="margin-top:8px"><b>${Math.round(m.s / m.n * 100)}%</b> · ${m.s}/${m.n} · ${m.k === 'mock' ? 'สอบจำลอง' : m.k === 'fast' ? 'รอบเร็ว' : 'วัดระดับ'} · ${new Date(m.at).toLocaleDateString('th-TH', { day: 'numeric', month: 'short' })}</p>`).join('')}</div>`)); put(d);
  }

  /* ---------- ชุดข้อสอบ ---------- */
  const ok4 = q => !q[7];
  function mix(per) { const L = []; SN.forEach((s, j) => { const T = U.shuf(sT(s)), pool = {}; Object.values(QS[s]).filter(ok4).forEach(q => (pool[q[1]] ||= []).push(q)); for (const k in pool) pool[k] = U.shuf(pool[k]).sort((a, b) => (C[s][a[0]] ? C[s][a[0]][1] : 0) - (C[s][b[0]] ? C[s][b[0]][1] : 0)); for (let n = 0, r = 0; n < per[j] && r < 60; r++) for (const t of T) if (n < per[j] && pool[t.id] && pool[t.id][r]) { L.push([s, pool[t.id][r][0]]); n++; } }); return U.shuf(L); }
  const level = () => withQ(SN, () => quiz(mix([10, 10, 10, 10, 10, 10]), { title: 'วัดระดับ', exam: 'level', min: 45 }));
  const mock = () => withQ(SN, () => quiz(mix(U.shuf([17, 17, 17, 17, 16, 16])), { title: 'สอบจำลอง', exam: 'mock', min: 100 }));
  const fast = () => withQ(SN, () => quiz(mix(U.shuf([4, 4, 3, 3, 3, 3])), { title: 'รอบเร็ว', fast: 30 }));

  /* ---------- ทำข้อสอบ ---------- */
  function quiz(L, o) {
    const my = ++tok, A = L.map(([s, i]) => ({ s, q: QS[s][i] })).filter(a => a.q).map(a => ({ ...a, a: a.q[6] ? a.q[6] - 1 : 0, o: a.q[6] ? [0, 1, 2, 3] : U.shuf([0, 1, 2, 3]), p: null })), exam = !!o.exam; let n = 0, end = Date.now() + (o.min || 0) * 6e4, qEnd = 0, warned = false; const first = A.length; if (!first) return hub(); busy = true; view = 'quiz';
    const quit = () => { busy = false; hub(); }, name = a => TP[a.q[1]].t, src = a => { const t = TP[a.q[1]]; return [t.src || 'ความรู้มาตรฐาน', a.q[5]].filter(Boolean).join(' · '); };
    function show() {
      if (my !== tok) return; const a = A[n], q = a.q, d = U.el('<div class="q"></div>'), bar = U.el(`<div class="bar"><span>ข้อ ${n + 1} จาก ${A.length}</span><span id="rclk">${exam || o.fast ? '' : U.esc(o.title)}</span></div>`), x = U.el(`<button class="quit">${exam ? 'ออกโดยไม่ส่ง' : 'ออก'}</button>`); x.onclick = quit; bar.append(x);
      const op = U.el('<div class="opts"></div>'), tk = U.el(`<div class="tk"><i style="width:${o.fast ? 100 : (n / A.length * 100).toFixed(1)}%"></i></div>`); d.append(bar, tk, U.el(`<p class="ask">${U.esc(q[2])}</p>`), op); let ans = false;
      const reveal = j => { if (ans) return; ans = true; clearInterval(tm); a.p = j; const ok = j === a.a; grade(a.s, q[0], ok); save(a.s); [...op.children].forEach((b, k) => { b.disabled = true; if (a.o[k] === a.a) b.classList.add('ok'); else if (a.o[k] === j) b.classList.add('no'); }); if (!ok && !a.re && !o.fast) A.push({ ...a, p: null, re: 1, o: q[6] ? a.o : U.shuf(a.o) });
        d.append(U.el(`<p class="re ${ok ? 'ok' : 'no'}">${ok ? 'ถูก' : j < 0 ? 'หมดเวลา' : a.re ? 'ยังไม่ใช่' : o.fast ? 'ยังไม่ใช่' : 'ยังไม่ใช่ ข้อนี้จะกลับมาอีกครั้งท้ายชุด'}</p>`), q[4] ? U.el(`<p class="note" style="margin-top:4px">${U.md(q[4])}</p>`) : '', U.el(`<p class="x" style="margin-top:6px">${U.esc(name(a))} · ${U.esc(src(a))}</p>`)); const r = U.row(U.btn(n + 1 < A.length ? 'ข้อต่อไป' : 'ดูผล', next)), rd = reader(q, false); if (rd) r.append(rd); if (window.claude) r.append(U.btn('ให้ Claude อธิบาย', e => ask(a, j, d, e.currentTarget), 1)); d.append(r); r.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); bar.firstChild.textContent = `ข้อ ${n + 1} จาก ${A.length}`; };
      a.o.forEach(j => { const b = U.el(`<button>${U.esc(q[3][j])}</button>`); if (exam && a.p === j) b.style.borderColor = 'var(--bone)'; b.onclick = () => { if (!exam) return reveal(j); a.p = j; [...op.children].forEach(y => y.style.borderColor = ''); b.style.borderColor = 'var(--bone)'; }; op.append(b); });
      if (exam) d.append(U.row(n ? U.btn('ก่อนหน้า', () => { n--; show(); }, 1) : null, U.btn(n + 1 < A.length ? 'ข้อต่อไป' : 'ส่งคำตอบ', next))); put(d);
      if (exam) { const f = () => { if (my !== tok) return clearInterval(tm); const l = end - Date.now(), c = document.getElementById('rclk'); if (l <= 0) return finish(); if (c) c.textContent = `${l / 6e4 | 0}:${String((l / 1e3 | 0) % 60).padStart(2, '0')}`; }; tm = setInterval(f, 500); f(); }
      if (o.fast) { qEnd = Date.now() + o.fast * 1e3; const f = () => { if (my !== tok) return clearInterval(tm); const l = qEnd - Date.now(), i = tk.firstChild; i.style.width = Math.max(0, l / o.fast / 10) + '%'; i.className = l < 8e3 ? 'lo' : ''; document.getElementById('rclk').textContent = Math.max(0, Math.ceil(l / 1e3)) + ' วินาที'; if (l <= 0) reveal(-1); }; tm = setInterval(f, 100); f(); }
    }
    const next = () => { if (my !== tok) return; if (n + 1 < A.length) { n++; return show(); } const un = A.filter(a => a.p === null).length; if (exam && un && !warned) { warned = true; return root.firstChild.append(U.el(`<p class="note err">ยังไม่ได้ตอบ ${un} ข้อ กดส่งอีกครั้งเพื่อส่งเลย</p>`)); } finish(); };
    quiz.key = k => { const d = root.firstChild; if (/^[1-4]$/.test(k)) { const b = d.querySelectorAll('.opts button')[k - 1]; if (b && !b.disabled) b.click(); } else if (k === 'Enter' && document.activeElement.tagName !== 'BUTTON') { const b = [...d.querySelectorAll('.row .btn')].find(b => /ข้อต่อไป|ดูผล/.test(b.textContent)); if (b) b.click(); } };
    function finish() {
      clearInterval(tm); busy = false; view = 'result'; const R = A.slice(0, first), s = R.filter(a => a.p === a.a).length, by = SN.map(k => { const r = R.filter(a => a.s === k); return [r.filter(a => a.p === a.a).length, r.length]; }), miss = R.filter(a => a.p !== a.a);
      if (exam) { R.forEach(a => a.p !== null && grade(a.s, a.q[0], a.p === a.a)); if (o.exam === 'level') { S.lv = { at: Date.now(), by }; const P = S.days[dk()], dn = P ? P.t.filter(t => S.done[t]) : []; delete S.days[dk()]; const N = today(); N.t = [...dn, ...N.t].slice(0, Math.max(dn.length, N.t.length)); } save(...SN); } if (exam || o.fast) { S.mk.unshift({ k: o.exam || 'fast', s, n: first, by, at: Date.now() }); S.mk = S.mk.slice(0, 40); } if (o.end) o.end(Math.round(s / first * 100)); save(0);
      const d = U.el('<div class="q"></div>'); d.append(U.el(`<h2>${U.esc(o.title)}</h2>`), U.el(`<p class="big" style="margin-top:10px">${s}<small> / ${first}</small></p>`)); if (new Set(R.map(a => a.s)).size > 1 && first >= 30) { const v = by.map((b, i) => [i, b]).filter(x => x[1][1]).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]); d.append(U.el(`<div class="rb">${v.map(([i, b]) => `<p>${IX.s[i]}<span>${b[0]}/${b[1]}</span><em><i style="width:${b[0] / b[1] * 100}%"></i></em></p>`).join('')}</div>`), U.el(`<p class="note">${o.exam === 'level' ? 'แผนวันนี้จัดใหม่แล้ว วิชาที่คะแนนต่ำจะมาก่อน' : 'เรียงจากวิชาที่ควรเติมก่อน'}</p>`)); }
      d.append(U.row(U.btn(o.exam === 'level' ? 'ดูแผนวันนี้' : 'เสร็จ', o.exam === 'level' ? () => DIVE_GO('race-plan') : hub), miss.length && (exam || o.fast) ? U.btn(`ทำข้อที่พลาด ${Math.min(20, miss.length)} ข้อ`, () => quiz(miss.slice(0, 20).map(a => [a.s, a.q[0]]), { title: 'ข้อที่พลาด' }), 1) : null));
      miss.forEach(a => { const m = U.el(`<div class="miss"><p><b>${U.esc(a.q[2])}</b></p><p class="m">${a.p === null ? 'ไม่ได้ตอบ' : a.p < 0 ? 'หมดเวลา' : 'ตอบ ' + U.esc(a.q[3][a.p])}</p><p class="a">คำตอบ ${U.esc(a.q[3][a.a])}</p>${a.q[4] ? `<p>${U.md(a.q[4])}</p>` : ''}<p class="x">${U.esc(name(a))} · ${U.esc(src(a))}</p></div>`), rd = reader(a.q); if (rd) m.append(U.row(rd)); d.append(m); }); put(d);
    }
    show();
  }
  async function ask(a, j, d, b) {
    const my = tok, out = U.el('<p class="say">Claude กำลังคิด</p>'), q = a.q; b.remove(); d.append(out);
    try { const f = await U.getSample(); if (!f) { out.textContent = 'ตอนนี้เรียก Claude ไม่ได้'; return; } const r = await f([{ role: 'user', content: `คุณเป็นติวเตอร์ของนักศึกษาเภสัชปี 1 ที่กำลังเตรียมแข่งตอบปัญหาวิชาการ อธิบายข้อนี้เป็นภาษาไทย สั้น เป็นข้อๆ ไม่เกิน 6 บรรทัด ศัพท์เฉพาะเป็นภาษาอังกฤษ บอกว่าทำไมข้อที่ถูกจึงถูก ตัวเลือกอื่นผิดตรงไหน และวิธีจำ 1 บรรทัด ถ้าเห็นว่าเฉลยผิดหรือกำกวมให้บอกตรงๆ เป็นบรรทัดแรก\n\nหัวข้อ: ${name2(a)}\nคำถาม: ${q[2]}\nตัวเลือก: ${q[3].join(' | ')}\nเฉลย: ${q[3][a.a]}\nเหตุผลที่มี: ${q[4]}\nนักศึกษาตอบ: ${j < 0 ? 'ไม่ทัน' : q[3][j]}` }], { onText: ({ text }) => { if (my === tok) out.innerHTML = U.md(text); } }); out.innerHTML = U.md(r.text); } catch (e) { out.textContent = U.ERR[e && e.code] || 'ตอบไม่สำเร็จ ลองใหม่ได้'; }
  }
  const name2 = a => TP[a.q[1]].t;

  /* ---------- เรียนกับ tutor: ชวนคิด → สอนทีละช่วง → ถามเช็ก → ผิดสอนซ้ำแล้วถามใหม่ ---------- */
  function lessonSeq(t) {
    const T = [], core = t.c.map(i => QS[t.s][i]).filter(Boolean), used = new Set(), pool = Object.values(QS[t.s]).filter(q => q[1] === t.id && !q[7] && q[8] && !t.c.includes(q[0])), seq = []; let at = 0;
    (NT[t.id] || []).forEach((g, gi) => {
      const parts = []; let cut = [], len = 0; g[1].forEach((x, i) => { const n = x.replace(/\*/g, '').length; if (cut.length && (cut.length > 2 || len + n > 300)) { parts.push(cut); cut = []; len = 0; } cut.push([at + i, x]); len += n; }); if (cut.length === 1 && parts.length && parts[parts.length - 1].length < 4) parts[parts.length - 1].push(cut[0]); else if (cut.length) parts.push(cut); at += g[1].length;
      parts.forEach((p, k) => { const hit = q => p.some(l => l[0] === q[8] - 1); seq.push({ k: 'teach', h: g[0], ls: p, hook: k ? null : (HK[t.id] || [])[gi] }); let qs = core.filter(q => !used.has(q[0]) && hit(q)); if (!qs.length && !t.l) qs = U.shuf(pool.filter(q => !used.has(q[0]) && hit(q))).slice(0, 1); qs.forEach(q => { used.add(q[0]); seq.push({ k: 'q', q }); }); });
    });
    const rest = core.filter(q => !used.has(q[0])); rest.forEach((q, i) => seq.push({ k: 'q', q, last: !i })); seq.forEach((x, i) => x.n = i); return seq;
  }
  function tutor(id) { const t = TP[id]; if (window.LEARN && LEARN[id]) return learn(t); withQ([t.s], () => runTutor(t)); }
  function learn(t) {                                    // บทเรียนแบบลงมือ แล้วจบด้วยข้อแข่งของหัวข้อนั้น
    const id = t.id, my = ++tok; clearInterval(tm); busy = true; view = 'learn'; S.last = id;
    const exam = () => withQ([t.s], () => quiz(t.c.map(i => [t.s, i]), { title: t.t, end: p => { S.done[id] = Date.now(); S.best[id] = Math.max(S.best[id] || 0, p); delete S.tu[id]; save(0); } }));
    LEARN_RUN(id, U, { root, at: S.tu[id] || 0, mark: i => { S.tu[id] = i; save(0); }, quit: () => { busy = false; hub(); }, end: exam, askBox });
  }
  function runTutor(t) {
    const my = ++tok, seq = lessonSeq(t), total = seq.length, id = t.id, miss = []; let i = Math.min(S.tu[id] || 0, total - 1), ok1 = 0, n1 = 0; while (i > 0 && seq[i].k === 'q' && S.tu[id]) i--;   // กลับมาเรียนต่อที่ต้นช่วงสอน
    busy = true; view = 'tutor'; S.last = id; const leaveT = () => { busy = false; hub(); };
    const mark = () => { const x = seq[i]; if (x.n !== undefined) { S.tu[id] = x.n; save(0); } };
    function step(j) { if (my !== tok) return; i = j; if (i >= seq.length) return end(); mark(); const x = seq[i], d = U.el('<div class="q tu"></div>'), bar = U.el(`<div class="bar"><span>${U.esc(t.t)}</span></div>`), b = U.el('<button class="quit">พักไว้ก่อน</button>'); b.onclick = leaveT; bar.append(b); d.append(bar, U.el(`<div class="tk"><i style="width:${(i / seq.length * 100).toFixed(1)}%"></i></div>`)); x.k === 'teach' ? teach(x, d) : check(x, d); put(d); }
    const prev = () => { let j = i - 1; while (j >= 0 && seq[j].k !== 'teach') j--; return j; };
    function teach(x, d) {
      if (x.h) d.append(U.el(`<h2 class="th">${U.esc(x.h)}</h2>`)); const body = U.el(`<div class="nt big3">${x.ls.map(l => line(l[1])).join('')}</div>`), nx = seq[i + 1];
      const show = () => { d.append(body); const r = U.row(U.btn(nx && nx.k === 'q' ? 'เข้าใจแล้ว ถามผมได้เลย' : 'ไปต่อ', () => step(i + 1)), prev() >= 0 ? U.btn('ย้อนช่วงก่อน', () => step(prev()), 1) : null); d.append(r, askBox(() => `กำลังสอนช่วง "${x.h || t.t}" เนื้อหา: ${x.ls.map(l => l[1]).join(' / ')}`, ['อธิบายให้ง่ายกว่านี้', 'ยกตัวอย่างชีวิตจริง', 'ขอวิธีจำ'])); };
      if (!x.hook) return show(); const hk = U.el(`<div class="hk"><small>ลองคิดก่อน</small><p>${U.esc(x.hook[0])}</p></div>`), r = U.row(U.btn('คิดแล้ว ดูคำตอบ', () => { r.remove(); hk.append(U.el(`<p class="an2">${U.esc(x.hook[1])}</p>`)); show(); d.querySelectorAll('.nt p').forEach((p, k) => { p.style.animation = `in .4s ${k * .12}s both`; }); })); d.append(hk, r);
    }
    function check(x, d) {
      const q = x.q, right = q[6] ? q[6] - 1 : 0, o = q[6] ? [0, 1, 2, 3] : U.shuf([0, 1, 2, 3]), op = U.el('<div class="opts"></div>'); let pick = null; d.append(U.el(`<p class="tg">${x.re ? 'ข้อนี้เคยพลาด ลองอีกครั้ง' : x.last ? 'สอนครบแล้ว เหลือข้อเก็บตก' : 'เช็กว่าเข้าใจ'}</p>`), U.el(`<p class="ask">${U.esc(q[2])}</p>`), op);
      const box = askBox(() => `โจทย์: ${q[2]} ตัวเลือก: ${q[3].join(' | ')} เฉลย: ${q[3][right]} เหตุผล: ${q[4]} ` + (pick === null ? 'นักเรียนยังไม่ได้ตอบ ห้ามบอกคำตอบหรือบอกว่าข้อไหนถูก ให้ใบ้ทางคิดเท่านั้น' : `นักเรียนตอบ: ${q[3][pick]}`), ['ขอคำใบ้']);
      o.forEach(j => { const b = U.el(`<button>${U.esc(q[3][j])}</button>`); b.onclick = () => { if (pick !== null) return; pick = j; const ok = j === right; if (!x.re) { n1++; ok && ok1++; } grade(t.s, q[0], ok); save(t.s); [...op.children].forEach((y, k) => { y.disabled = true; if (o[k] === right) y.classList.add('ok'); else if (o[k] === j) y.classList.add('no'); });
          const ln = lineOf(q); if (!ok) { if (!x.re) miss.push(q); if ((x.re || 0) < 2) seq.splice(Math.min(i + 4, seq.length), 0, { k: 'q', q, re: (x.re || 0) + 1 }); }
          const out = [U.el(`<p class="re ${ok ? 'ok' : 'no'}">${ok ? (x.re ? 'ถูกแล้ว คราวนี้จำได้' : 'ถูก') : 'ยังไม่ใช่ มาดูด้วยกันอีกที'}</p>`)]; if (q[4]) out.push(U.el(`<p class="note" style="margin-top:4px">${U.md(q[4])}</p>`)); if (!ok && ln) out.push(U.el(`<div class="nt rd">${ln}</div>`)); if (!ok && (x.re || 0) < 2) out.push(U.el('<p class="x" style="margin-top:8px">อีกสักพักผมจะถามข้อนี้ใหม่</p>')); const r = U.row(U.btn(i + 1 < seq.length ? 'ไปต่อ' : 'จบบทนี้', () => step(i + 1))); box.before(...out, r); box.chips(ok ? ['ขยายความอีกนิด', 'ขอวิธีจำ'] : ['ทำไมข้อที่ผมเลือกถึงผิด', 'อธิบายให้ง่ายกว่านี้', 'ขอวิธีจำ']); r.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }; op.append(b); }); d.append(box);
    }
    function end() {
      busy = false; view = 'result'; S.done[id] = Date.now(); if (n1) S.best[id] = Math.max(S.best[id] || 0, Math.round(ok1 / n1 * 100)); delete S.tu[id]; save(0); const P = S.days[dk()], nx = P && P.t.map(k => TP[k]).find(k => k && !S.done[k.id]), d = U.el('<div class="q"></div>');
      d.append(U.el(`<h2>จบแล้ว ${U.esc(t.t)}</h2>`), U.el(`<p class="note">${n1 ? `ตอบถูกตั้งแต่ครั้งแรก ${ok1} จาก ${n1} ข้อ` : ''}${miss.length ? '' : n1 ? ' ไม่มีข้อพลาดเลย' : ''}</p>`));
      if (miss.length) d.append(U.el('<h3 style="margin-top:26px">อ่านซ้ำก่อนไปต่อ</h3>'), U.el(`<div class="nt">${[...new Set(miss.map(q => lineOf(q) || `<p>${U.esc(q[2])} → <b>${U.esc(q[3][q[6] ? q[6] - 1 : 0])}</b></p>`))].join('').replace(/ class="hl"/g, '')}</div>`));
      d.append(U.row(nx ? U.btn('เรื่องต่อไป · ' + U.esc(nx.t), () => begin(nx.id)) : null, U.btn('กลับหน้าแรก', () => DIVE_GO('race'), nx ? 1 : 0))); put(d);
    }
    runTutor.key = k => { const d = root.firstChild; if (/^[1-4]$/.test(k)) { const b = d.querySelectorAll('.opts button')[k - 1]; if (b && !b.disabled) b.click(); } else if (k === 'Enter' && document.activeElement.tagName !== 'BUTTON') { const b = d.querySelector('.row .btn:not(.q)'); if (b) b.click(); } };
    step(i);
  }
  function lineOf(q) { let k = q[8] - 1; if (!(k >= 0)) return ''; for (const g of NT[q[1]] || []) { if (k < g[1].length) return line(g[1][k]).replace(/^<p( class="n")?/, '<p').replace('<p', '<p class="hl"'); k -= g[1].length; } return ''; }
  function askBox(ctx, chips) {                          // ถาม tutor ได้ทุกขั้น คุยต่อเนื่องภายในขั้นนั้น
    const my = tok, d = U.el('<div class="ab"></div>'), log = U.el('<div class="lg"></div>'), cs = U.el('<div class="seg"></div>'), f = U.el('<form class="num"><input aria-label="ถาม tutor" placeholder="สงสัยตรงไหน พิมพ์ถามได้" maxlength="400"><button class="btn q">ถาม</button></form>'), hist = []; let wait = false;
    d.chips = L => { cs.replaceChildren(...L.map(c => { const b = U.el(`<button type="button">${c}</button>`); b.onclick = () => send(c); return b; })); };
    async function send(q) {
      if (wait || !q.trim()) return; wait = true; log.append(U.el(`<p class="you">${U.esc(q)}</p>`)); const out = U.el('<p class="say">กำลังคิด</p>'); log.append(out); hist.push({ role: 'user', content: q });
      const rule = `คุณเป็น tutor ใจดีของนักศึกษาเภสัชปี 1 กำลังสอนเรื่อง ${ctx()}\nตอบเป็นภาษาไทย สั้น ไม่เกิน 6 บรรทัด ศัพท์เฉพาะเป็นภาษาอังกฤษ ใช้คำง่าย เทียบกับชีวิตจริงเมื่อช่วยได้ ถ้านักเรียนเข้าใจผิดให้บอกตรงๆ ถ้าเนื้อหาหรือเฉลยที่ให้มาผิดให้บอกทันที`, msgs = hist.slice(-7); while (msgs[0].role !== 'user') msgs.shift();
      try { const s = await U.getSample(); if (!s) throw { code: 'not_granted' }; const r = await s([{ role: 'user', content: rule + '\n\nนักเรียนถาม: ' + msgs[0].content }, ...msgs.slice(1)], { cache: false, onText: ({ text }) => { out.innerHTML = U.md(text); } }); out.innerHTML = U.md(r.text); hist.push({ role: 'assistant', content: r.text }); } catch (e) { hist.pop(); out.textContent = U.ERR[e && e.code] || 'ตอบไม่สำเร็จ ลองใหม่ได้'; } wait = false; if (my === tok) out.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    f.onsubmit = e => { e.preventDefault(); const n = f.querySelector('input'), q = n.value; n.value = ''; send(q); }; d.chips(chips); d.append(U.el('<small>ถาม tutor</small>'), log, cs, f); return d;
  }

  /* ---------- เปิด ปิด ---------- */
  let cur = '';
  function open(r) { U ||= window.DIVE_UI; cur = r; root.hidden = false; app.classList.add('racing'); window.__rest = true; document.getElementById('sub').textContent = 'เตรียมแข่ง 6 วิชา'; if (!IX) return loadMsg(); +r >= 1 && +r <= 6 ? subj(+r) : TP[r] ? topic(r) : r === 'plan' ? plan() : r === 'exam' ? examPage() : home(); }
  function close() { if (root.hidden) return; ++tok; clearInterval(tm); busy = false; view = ''; root.hidden = true; root.replaceChildren(); app.classList.remove('racing'); window.__rest = false; }
  document.addEventListener('keydown', e => { if (root.hidden || (view !== 'quiz' && view !== 'tutor') || /INPUT|TEXTAREA/.test(e.target.tagName) || e.metaKey || e.ctrlKey || e.altKey) return; const f = view === 'tutor' ? runTutor.key : quiz.key; f && f(e.key); });
  if (ls('dive-read') !== 'dk') app.classList.add('lt');
  setTimeout(sync, 0);
  return { open, close, get S() { return S; }, get C() { return C; }, get IX() { return IX; }, get QS() { return QS; } };
})();
