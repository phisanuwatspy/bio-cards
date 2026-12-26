// ---------- warp: light streaks that carry the eye through every change of level ----------
const WARP = { cv: $("#warp"), raf: 0 };
function warp(x, y, dir, col) {
  if (reduce || STILL) return;
  const c = WARP.cv, g = c.getContext("2d"), w = stage.clientWidth, h = stage.clientHeight, R = Math.hypot(w, h);
  c.width = w; c.height = h; cancelAnimationFrame(WARP.raf);
  const cc = getComputedStyle(document.documentElement), acc = cc.getPropertyValue("--accent").trim(), own = cc.getPropertyValue((col.match(/--[\w-]+/) || ["--accent"])[0]).trim() || acc;
  const S = Array.from({ length: 110 }, () => ({ a: Math.random() * 6.283, r: .04 + Math.random() * .5, v: .5 + Math.random(), w: .6 + Math.random() * 1.8, c: Math.random() < .35 ? own : acc }));
  const t0 = performance.now(), D = 820;
  (function f(t) {
    const k = Math.min(1, (t - t0) / D), e = dir > 0 ? k * k : 1 - k * k; g.clearRect(0, 0, w, h);
    g.globalAlpha = Math.sin(Math.PI * k) * .85; g.lineCap = "round";
    for (const s of S) { const r1 = (s.r + e * s.v) * R * .6, L = R * .16 * Math.sin(Math.PI * k) * s.v, cs = Math.cos(s.a), sn = Math.sin(s.a); g.strokeStyle = s.c; g.lineWidth = s.w; g.beginPath(); g.moveTo(x + cs * r1, y + sn * r1); g.lineTo(x + cs * (r1 + L), y + sn * (r1 + L)); g.stroke(); }
    if (k < 1) WARP.raf = requestAnimationFrame(f); else g.clearRect(0, 0, w, h);
  })(t0);
}
ripple = warp;

__VOICE__
// ---------- the detail sheet ----------
const HTML = document.documentElement;
let HOMETAB = null, SHUT = false;
const phone = () => innerWidth <= 860;
function syncSheet(lift) {
  voKeep();
  const d = depthOf(st), busy = STORY.on || QZ.on || FILM.on;
  const want = !busy && (d > 0 || !!HOMETAB || !!st.drug) && !(SHUT && !phone());
  HTML.classList.toggle("sheet", want);
  if (!want) HTML.classList.remove("up"); else if (lift !== undefined) HTML.classList.toggle("up", lift);
  stage.classList.toggle("home", d === 0); stage.classList.toggle("quiz", QZ.on); stage.classList.toggle("film", FILM.on);
  $("#modes").hidden = d > 0 || busy || want;
  $("#zlist").hidden = !(d > 0 && !want && !busy);
  $("#panel").inert = !want;
  stage.classList.toggle("nar", narrow()); stage.classList.toggle("norail", d === 0 && stage.clientWidth < 960);
}
function relayout() { dispatchEvent(new Event("resize")); }
function toCard(sel) { const c = document.querySelector(sel), P = $("#panel"); if (c) P.scrollTo({ top: P.scrollTop + c.getBoundingClientRect().top - P.getBoundingClientRect().top - 26, behavior: reduce ? "auto" : "smooth" }); }
$("#shgrab").addEventListener("click", () => {
  if (phone()) { if (depthOf(st) === 0) { HOMETAB = null; st.drug ? go(null) : syncSheet(); render(); } else HTML.classList.toggle("up"); }
  else if (depthOf(st) === 0) { HOMETAB = null; st.drug = null; syncSheet(); render(); }
  else { SHUT = true; syncSheet(); }
  relayout();
});
$("#panel").addEventListener("click", e => { if (phone() && !HTML.classList.contains("up") && !e.target.closest("#shgrab")) { e.stopPropagation(); e.preventDefault(); HTML.classList.add("up"); } }, true);
$("#zlist").addEventListener("click", () => { SHUT = false; syncSheet(true); relayout(); });
$("#modes").addEventListener("click", e => {
  const b = e.target.closest("[data-m]"); if (!b) return;
  if (b.dataset.m === "quiz") return startQuiz();
  HOMETAB = b.dataset.m; SHUT = false; syncSheet(true); render(); $("#panel").scrollTop = 0; relayout();
});
const menu = open => { $("#zc").hidden = !open; $("#menu").setAttribute("aria-expanded", String(open)); };
$("#menu").addEventListener("click", () => menu($("#zc").hidden));
document.addEventListener("pointerdown", e => { if (!e.target.closest("#zc, #menu")) menu(false); if (!e.target.closest(".search, #seek")) stage.classList.remove("seek"); });
$("#seek").addEventListener("click", () => { stage.classList.add("seek"); $("#q").focus(); });

// ---------- guess first: nothing is revealed until you have tried ----------
let GUESS = true; try { GUESS = localStorage.getItem("dbm-guess") !== "0"; } catch (e) {}
let BOX = {}; try { BOX = JSON.parse(localStorage.getItem("dbm-quiz") || "{}") || {}; } catch (e) { BOX = {}; }
const SEEN = new Set(), GAPS = [0, 1, 3, 7, 14, 30];
const today = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
const known = n => !GUESS || SEEN.has(n) || (BOX[n] && BOX[n][0] > 0);
const dot = n => known(n) ? `<i style="background:${MODEC[modeOf(n)]}"></i>` : "";
function grade(n, ok) { const b = ok ? Math.min(5, (BOX[n] ? BOX[n][0] : 0) + 1) : 0; BOX[n] = [b, today() + (ok ? GAPS[b] : 1)]; SEEN.add(n); try { localStorage.setItem("dbm-quiz", JSON.stringify(BOX)); } catch (e) {} }
const dueList = () => ALL.filter(n => BOX[n] && BOX[n][1] <= today());
$("#zguess").addEventListener("click", () => { GUESS = !GUESS; try { localStorage.setItem("dbm-guess", GUESS ? "1" : "0"); } catch (e) {} render(); toast(GUESS ? L("ทายก่อน แล้วค่อยเฉลย", "Guess first, then reveal") : L("แสดงคำตอบเลย", "Answers shown at once")); });
const MQ = [["-", "ปิด", "Blocks"], ["+", "กระตุ้น", "Activates"], ["~", "กระตุ้น<br>บางส่วน", "Partly activates"]];
const askable = n => "-+~".includes(modeOf(n));
const modeBtns = (attr, picked, m) => `<div class="qcs three">${MQ.map(([k, th, en]) => `<button class="qc ${picked ? (k === m ? "ok" : k === picked ? "no" : "") : ""}" ${attr}="${k}" ${picked ? "disabled" : ""}>${L(th, en)}</button>`).join("")}</div>`;
function gate(n) {
  const e = DRUG[n] && DRUG[n][0], tg = e ? FT(e.fi).tgt : "";
  return `<div class="gate"><p>${L(`ทายก่อน: ${esc(n)} ทำอะไรกับ${tg ? " " + esc(tg) : "เป้าหมาย"}`, `Guess first: what does ${esc(n)} do to ${tg ? esc(tg) : "its target"}?`)}</p>${modeBtns("data-guess")}
    <button class="link" data-reveal="1">${L("ไม่แน่ใจ ดูเฉลย", "Not sure, show me")}</button></div>`;
}
$("#body").addEventListener("click", e => {
  const b = e.target.closest("[data-guess], [data-reveal], [data-film]"); if (!b) return;
  e.stopPropagation(); const n = st.drug;
  if (b.dataset.film) return startFilm(n);
  if (b.dataset.reveal) { SEEN.add(n); render(); if (voOn()) voCard(); return; }
  const ok = b.dataset.guess === modeOf(n); grade(n, ok); render(); if (voOn()) voCard("common/" + (ok ? "ok" : "no"));
  const c = $("#dcard .roles"); if (c) c.insertAdjacentHTML("afterbegin", `<p class="verdict ${ok ? "ok" : "no"}">${ok ? L("ถูกต้อง", "Correct") : L(`ยังไม่ใช่ · คำตอบคือ${MODEL[modeOf(n)]}`, `Not quite: it ${MODEL[modeOf(n)].toLowerCase()}`)}</p>`);
}, true);

// ---------- light or dark: remembered on this device, dark unless chosen ----------
const isLight = () => document.documentElement.classList.contains("light");
function themeChrome() {
  const g = $("#ztheme"); g.setAttribute("aria-label", L("โหมดสี", "Color mode"));
  g.querySelectorAll("button").forEach(b => { const l = b.dataset.themeSet === "light"; b.setAttribute("aria-pressed", l === isLight()); b.textContent = l ? L("สว่าง", "Light") : L("มืด", "Dark"); });
}
$("#ztheme").addEventListener("click", e => {
  const b = e.target.closest("[data-theme-set]"); if (!b) return; const l = b.dataset.themeSet === "light"; if (l === isLight()) return;
  document.documentElement.classList.toggle("light", l); try { localStorage.setItem("dbm-theme", l ? "light" : "dark"); } catch (err) {}
  chemColors(); if (B3.ok) B3.theme(); themeChrome();
});

// ---------- exam facts: use, ADR, contraindications, interactions, PK, dose, name roots (from the DRUG CITY study app) ----------
let EXAM = null, EXSELF = false, EXSYS = null; try { EXSELF = localStorage.getItem("dbm-exself") === "1"; } catch (e) {}
const EXALL = {}, exSet = () => EXAM = EXALL[LANG] || null;
for (const [g, f] of [["th", "exam-1.json"], ["en", "exam-en-1.json"]]) fetch(f).then(r => r.ok ? r.json() : null).then(d => { EXALL[g] = d; if (g === LANG && st.drug) render(); }).catch(() => {});
const EXROW = [[2, "ใช้รักษา", "Use", ""], [3, "ADR", "ADR", "bad"], [4, "ห้าม / ระวัง", "Avoid", "bad"], [5, "ยาตีกัน", "Interactions", "bad"], [6, "PK", "PK", ""], [7, "ขนาดยา", "Dose", ""], [8, "รากชื่อยา", "Name roots", ""]];
// items are stored joined by a middle dot; show each on its own line instead (inside bold or brackets it becomes a comma)
const exParts = s => s.replace(/<b>.*?<\/b>|\([^()]*\)/g, m => m.split(EXDOT).join(", ")).split(EXDOT);
const exList = s => { const p = exParts(s); return p.length > 1 ? `<ul>${p.map(x => `<li>${x}</li>`).join("")}</ul>` : p[0]; };
const EXDOT = " \u00b7 ";
const exEntry = n => { const all = EXAM[n]; return all.find(x => x[0] === EXSYS) || all.find(x => x[0] === st.sys) || all[0]; };
function examBox(n) {
  exSet();
  const all = EXAM && EXAM[n]; if (!all) return "";
  const e = exEntry(n), hear = voOn() && !EXSELF && !!exPack(n), open = known(n) || !askable(n);
  return `<section class="exam ${EXSELF ? "self" : ""}"><div class="exh"><h3>${L("ข้อมูลใช้สอบ", "Exam facts")}</h3><button class="exself" data-exself aria-pressed="${EXSELF}">${EXSELF ? L("แสดงทั้งหมด", "Show all") : L("ทดสอบตัวเอง", "Self-test")}</button></div>
    ${all.length > 1 ? `<div class="exsys" role="group">${all.map(x => `<button data-exsys="${x[0]}" aria-pressed="${x === e}">${esc(sysName(x[0]))}</button>`).join("")}</div>` : ""}
    ${open ? `<p class="exc"><b>${exParts(e[1]).join(", ")}</b><span>${L("ชื่อการค้า", "Brand")}: ${exParts(e[9]).join(", ")}</span></p>` : ""}
    <dl>${EXROW.filter(r => open || r[0] !== 8).map(([i, th, en, k]) => `<div class="exr ${k} ${hear && i < 8 ? "hear" : ""}" data-exr="${"--uaixkd-"[i]}"><dt>${L(th, en)}${hear && i < 8 ? svgI(SPK_ON) : ""}</dt><dd>${exList(e[i])}</dd></div>`).join("")}</dl></section>`;
}
$("#body").addEventListener("click", e => {
  const b = e.target.closest("[data-exself], [data-exsys], [data-exr]"); if (!b) return;
  if (b.dataset.exr !== undefined) { const c = b.dataset.exr; if (getSelection().toString()) return;
    if (EXSELF) { e.stopPropagation(); const on = b.classList.toggle("show"); if (on && c !== "-") voExam(c, true); else if (VO.src === "card") voStop(); }
    else if (b.classList.contains("hear")) { e.stopPropagation(); b.classList.contains("now") ? voStop() : voExam(c); } return; }
  e.stopPropagation();
  if (b.dataset.exsys) EXSYS = b.dataset.exsys; else { EXSELF = !EXSELF; try { localStorage.setItem("dbm-exself", EXSELF ? "1" : "0"); } catch (err) {} }
  const x = b.closest(".exam"), was = VO.src === "card" && XSEQ && XSEQ.tok === VO.tok; if (was) voStop(); x.outerHTML = examBox(st.drug); if (was && b.dataset.exsys && !EXSELF) voExam();
}, true);

// ---------- quiz on the body ----------
// systems a drug could also be argued into: never offered as a wrong choice, and accepted when tapped
const ALSO = {};
`Aspirin:MSK|Mannitol:URO,NEURO|Propranolol:CVS,END|Acetazolamide:URO,NEURO|Morphine,Tramadol,Paracetamol:NEURO|Codeine:MSK,NEURO|Erythromycin,Metronidazole gel,Clindamycin topical,Erythromycin topical,Ketoconazole,Terbinafine,Ivermectin cream,Permethrin,Tobramycin,Fluoroquinolone drops,Erythromycin oint.:INF|Prednisolone acetate,Calcipotriol-betamethasone,Fluticasone,Budesonide/Formoterol:STEROID|Ketorolac drops:MSK|Epinephrine,Norepinephrine,Dopamine,Adenosine,Amiodarone,Lidocaine,Atropine:CVS|Vasopressin:END,CVS|Insulin-dextrose:END|Dextrose 50%:END,NUT|Calcium gluconate:NUT|N-acetylcysteine:RESP,GI|Magnesium sulfate:NUT,REPRO,NEURO|Magnesium hydroxide:NUT|Methotrexate:ONC,DERM|Hydroxychloroquine:DERM,INF|Sulfasalazine:GI|Prednisone,Dexamethasone,Betamethasone,Deflazacort,Prednisolone,Methylprednisolone,Triamcinolone:MSK,RESP,DERM,END|Fludrocortisone,Hydrocortisone:END|Mifepristone:REPRO,END|Mitotane:END,ONC|Fluticasone propionate,Ciclesonide,Mometasone furoate:RESP|Letrozole:ONC|Testosterone,hCG,Follitropin alfa,Oxytocin,Desmopressin,Ethinylestradiol,Levonorgestrel,Norethisterone,Medroxyprogesterone,Drospirenone,Combined OC,Clomiphene:END|Bromocriptine:END,NEURO|Cabergoline:REPRO|Octreotide:GI|Vitamin D3:END,MSK|Calcium carbonate:GI,MSK|Calcium citrate,Alendronate,Teriparatide,Cinacalcet:MSK|Gabapentin,Pregabalin,Duloxetine,Amitriptyline:MSK|Probiotics,Magnesium oxide:GI|Vitamin A:EYE,DERM|Sodium bicarbonate:URO,NUT|Potassium citrate:NUT|Furosemide,Hydrochlorothiazide,Chlorthalidone,Spironolactone:URO|Empagliflozin,Canagliflozin,Dapagliflozin:CVS,URO|Phenylephrine:RESP|Finasteride,Dutasteride:DERM|Sildenafil,Tadalafil:CVS,REPRO|Alprostadil:REPRO|Doxazosin,Terazosin:CVS|Misoprostol:REPRO|Naloxone,Flumazenil:NEURO|Methotrexate high-dose:MSK|Zinc sulfate:GI,DERM|Tazarotene,Tretinoin:NUT|Omega-3,CoQ10,Potassium chloride:CVS|Carbimazole,Levothyroxine:NUT`
  .split("|").forEach(r => { const [ns, ss] = r.split(":"); ns.split(",").forEach(n => ALSO[n] = ss.split(",")); });
const QZ = { on: false, n: null, step: 0, count: 0, streak: 0, single: false, opts: [], pick: null, miss: false, recent: [] };
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function nextDrug() {
  const fresh = x => !QZ.recent.includes(x), due = dueList().filter(fresh); if (due.length) return due[Math.floor(Math.random() * due.length)];
  const un = ALL.filter(x => !BOX[x] && fresh(x)), pool = un.length ? un : ALL.filter(fresh); return pool[Math.floor(Math.random() * pool.length)];
}
function startQuiz(n) {
  if (STORY.on) endStory(); if (FILM.on) endFilm();
  QZ.on = false; HOMETAB = null; go(null); st.focus = null; if (B3) B3.mark({});
  if (!QZ.count || n) QZ.streak = QZ.streak || 0;
  const cs = DATA.cats[QZ.n = n || nextDrug()], no = new Set([...cs, ...(ALSO[QZ.n] || [])]), orgs = new Set(cs.map(c => SYS[c].organ)), seen = new Set();
  const wrong = shuffle(Object.keys(SYS).filter(s => !no.has(s) && !orgs.has(SYS[s].organ) && !(s === "STEROID" && no.has("END")))).slice(0, 3);
  Object.assign(QZ, { on: true, step: 0, single: !!n, pick: null, miss: false, note: "", count: QZ.count + 1, opts: shuffle([cs[0], ...wrong]) });
  QZ.recent = [QZ.n, ...QZ.recent].slice(0, 12);
  QZ.vo = null; syncSheet(); updNav(); drawQuiz(); voQuiz();
}
function endQuiz() { if (!QZ.on) return; QZ.on = false; if (VO.src === "quiz") voStop(); $("#qz").hidden = true; if (B3) B3.mark({}); freeBottom(); syncSheet(); updNav(); }
function freeBottom() { stage.style.removeProperty("--stb"); if (B3) B3.reframe(); }
function answerWhere(sys, org) {
  if (QZ.step !== 0) return;
  const cs = DATA.cats[QZ.n], orgs = cs.map(c => SYS[c].organ), also = (ALSO[QZ.n] || []).filter(s => sys ? s === sys : SYS[s].organ === org);
  const ok = sys ? cs.includes(sys) : orgs.includes(org);
  QZ.pick = sys || org; QZ.miss = !ok && !also.length;
  QZ.note = ok ? L("ถูกต้อง", "Correct") : also.length ? L(`ก็ใช้ได้เหมือนกัน แต่ในชุดนี้จัดไว้ที่${sysName(cs[0])}`, `Also true, but filed under ${sysName(cs[0])} here`) : L(`ยังไม่ใช่ · อยู่ระบบ${sysName(cs[0])}`, `Not quite: ${sysName(cs[0])}`);
  if (B3) { const m = {}; if (QZ.miss) m[org || SYS[sys].organ] = "no"; orgs.forEach(o => m[o] = "ok"); B3.mark(m); }
  QZ.step = askable(QZ.n) ? 1 : 2; QZ.vo = ok ? ["ok"] : [also.length ? "also" : "no", "y-" + cs[0]]; if (QZ.step === 2) settle(); drawQuiz(); voQuiz();
}
function settle() { grade(QZ.n, !QZ.miss); QZ.streak = QZ.miss ? 0 : QZ.streak + 1; }
function drawQuiz() {
  const n = QZ.n, E = $("#qz"), m = modeOf(n), cs = DATA.cats[n], due = dueList().length; let h = "";
  if (QZ.step === 0) h = `<p class="qq">${L("ใช้รักษาระบบไหน แตะร่างกายหรือเลือก", "Which system does it treat? Tap the body or choose below")}</p><div class="qcs">${QZ.opts.map(s => `<button class="qc" data-w="${s}" style="--cc:var(${SYS[s].c})">${ico(SYS[s].icon)}${esc(sysName(s))}</button>`).join("")}</div>`;
  else {
    h = `<p class="verdict ${QZ.miss && QZ.step === 1 ? "no" : QZ.step === 1 ? "ok" : QZ.miss ? "no" : "ok"}">${esc(QZ.note)}</p>`;
    if (QZ.step === 1) h += `<p class="qq">${L("แล้วยาทำอะไรกับเป้าหมาย", "And what does it do to its target?")}</p>${modeBtns("data-how")}`;
    else {
      const e = DRUG[n] && DRUG[n][0], [tag, det] = e ? RT(e.fi, e.ri) : LANG === "th" ? EXTRA_TH[n] : EXTRA[n];
      h += `<div class="role">${mechOf(n) ? `<p class="say">${esc(mechOf(n))}</p>` : e && FT(e.fi).tgt && askable(n) ? `<p class="say" style="--mc:${MODEC[m]}"><b>${MODEL[m]} ${esc(FT(e.fi).tgt)}</b> → ${esc(FT(e.fi).b)}${m === "-" ? L(" ลดลง", " falls") : ""}</p>` : `<p class="say"><b style="color:var(--ink)">${esc(tag)}</b></p>`}<p class="det" style="font-size:16px">${esc(det)}</p></div>
        <div class="qrow"><button class="stb" data-a="film">${L("ดูยาเดินทาง", "Watch it travel")}</button><button class="stb main" data-a="next">${QZ.single ? L("เปิดการ์ดยา", "Open the card") : L("ข้อต่อไป", "Next")}</button></div>`;
    }
  }
  E.innerHTML = `<div class="qh"><span>${QZ.single ? L("ทายก่อนเฉลย", "Guess first") : L(`ข้อ ${QZ.count}`, `No. ${QZ.count}`)}</span>${QZ.streak > 1 ? `<span>${L(`ถูกติดกัน ${QZ.streak}`, `${QZ.streak} in a row`)}</span>` : ""}${!QZ.single && due ? `<span>${L(`ต้องทวน ${due}`, `${due} to review`)}</span>` : ""}
    ${voBtn("stx")}<button class="stx" data-a="x" aria-label="${L("ปิด", "Close")}">${svgI('<path d="M6 6l12 12M18 6 6 18"/>')}</button></div><h2 class="qn">${esc(n)}</h2>${h}${QZ.step === 0 ? `<button class="link" data-a="skip">${L("ไม่แน่ใจ ดูเฉลย", "Not sure, show me")}</button>` : ""}`;
  E.hidden = false; const H = (E.offsetHeight + 24) + "px";
  if (stage.style.getPropertyValue("--stb") !== H) { stage.style.setProperty("--stb", H); if (B3) B3.reframe(); }
}
$("#qz").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; const n = QZ.n;
  if (b.dataset.w) return answerWhere(b.dataset.w);
  if (b.dataset.how) { const ok = b.dataset.how === modeOf(n), one = QZ.miss; if (!ok) QZ.miss = true; QZ.note = ok ? (one ? L("ข้อหลังถูกแล้ว ไว้เจอกันใหม่พรุ่งนี้", "Second part right. See you again tomorrow") : L("ถูกทั้งสองข้อ", "Both right")) : L(`ยังไม่ใช่ · คำตอบคือ${MODEL[modeOf(n)]}`, `Not quite: it ${MODEL[modeOf(n)].toLowerCase()}`); QZ.vo = [ok ? one ? "ok" : "ok2" : "no"]; QZ.step = 2; settle(); drawQuiz(); return voQuiz(); }
  const a = b.dataset.a;
  if (a === "skip") { QZ.miss = true; QZ.note = L(`อยู่ระบบ${sysName(DATA.cats[n][0])}`, sysName(DATA.cats[n][0])); QZ.step = 2; settle(); if (B3) B3.mark(Object.fromEntries(DATA.cats[n].map(c => [SYS[c].organ, "ok"]))); QZ.vo = ["y-" + DATA.cats[n][0]]; drawQuiz(); return voQuiz(); }
  if (a === "x") return endQuiz();
  if (a === "film") { const back = !QZ.single; endQuiz(); return startFilm(n, back); }
  if (a === "next") { if (QZ.single) { endQuiz(); return openDrug(n, { deep: true }); } return startQuiz(); }
});

// ---------- the journey: one continuous shot from the mouth (or the needle) down to the atoms ----------
const setOf = s => new Set(s.split("|"));
const WAY = {
  iv: setOf("Ceftriaxone|Cefepime|Meropenem|Gentamicin|Norepinephrine|Dopamine|Vasopressin|Adenosine|Amiodarone|Lidocaine|Magnesium sulfate|Naloxone|Flumazenil|N-acetylcysteine|Fomepizole|Ethanol|Dextrose 50%|Insulin-dextrose|Calcium gluconate|Sodium bicarbonate|Mannitol|Oxytocin|Hydrocortisone|Methylprednisolone|Cyclophosphamide|Ifosfamide|Cisplatin|Carboplatin|Oxaliplatin|Doxorubicin|Epirubicin|Daunorubicin|Paclitaxel|Docetaxel|Vincristine|Vinblastine|Etoposide|Irinotecan|5-FU|Gemcitabine|Methotrexate high-dose|Trastuzumab"),
  sc: setOf("Regular insulin|Insulin glargine|Insulin aspart|Teriparatide|Octreotide|hCG|Follitropin alfa|Medroxyprogesterone|Carboprost|Ergometrine|Testosterone|Epinephrine"),
  inh: setOf("Salbutamol|Terbutaline|Salmeterol|Formoterol|Ipratropium|Tiotropium|Budesonide|Fluticasone|Beclomethasone|Budesonide/Formoterol|Ciclesonide|Fluticasone propionate"),
  eye: setOf("Timolol|Latanoprost|Travoprost|Bimatoprost|Dorzolamide|Brinzolamide|Brimonidine|Apraclonidine|Pilocarpine|Tropicamide|Cyclopentolate|Phenylephrine|Atropine|Tobramycin|Fluoroquinolone drops|Erythromycin oint.|Prednisolone acetate|Ketorolac drops"),
  skin: setOf("Hydrocortisone cream|Betamethasone valerate|Clobetasol propionate|Triamcinolone|Mometasone furoate|Tacrolimus oint.|Pimecrolimus|Calcipotriol|Calcipotriol-betamethasone|Tazarotene|Adapalene|Tretinoin|Benzoyl peroxide|Clindamycin topical|Erythromycin topical|Metronidazole gel|Ivermectin cream|Permethrin|Ketoconazole|Terbinafine"),
  lumen: setOf("Aluminum hydroxide|Magnesium hydroxide|Sucralfate|Loperamide|Bisacodyl|Senna|Lactulose|Macrogol / PEG|Mesalazine|Probiotics"),
  lymph: setOf("Vitamin A|Vitamin D3|Vitamin E|Vitamin K1|Omega-3|CoQ10"),
  loc: setOf("NAC bladder|Alprostadil")
};
const wayOf = n => Object.keys(WAY).find(k => WAY[k].has(n)) || "oral";
const LIVER = [-.52, 10.66, .22], KID = [.86, 10.05, -.5], STOM = [.9, 10.6, .4], BSTEM = [0, 15.9, -.4];
const SPOT = { t2: [0, 16.1, .15], r1: [0, 16.1, .15], t3: [.25, 10.35, .1], t4: LIVER, h6: LIVER, t5: [.75, 7.3, .25], t6: KID, h7: KID, k1: KID, k2: KID, k3: KID, k4: KID, k5: KID, t7: [.66, 6.5, .05], h3: [.05, 10.8, -.5], h4: [.05, 10.8, -.5],
  g1: STOM, g2: STOM, g3: STOM, g4: STOM, g5: STOM, g6: BSTEM, l7: BSTEM, g7: [0, 9.55, .42], g8: [-.98, 9.3, .35], a1: [.8, 10.64, -.5], a2: [.8, 10.64, -.5], a4: [.86, 12.35, .2], a5: [-2.42, 10.3, .35], r2: [.66, 9.02, .02], r3: [.66, 9.02, .02], r4: [0, 9, .02], r5: [0, 8.45, .3],
  k6: [.6, 9.2, -.25], k7: [0, 8.52, .44], k8: [0, 8.3, .35], k9: [0, 8.1, .7], j4: [0, 13, -.6] };
const HOMEOF = { brain: [0, 16.5, 0], eyes: [.36, 16.15, 1], thyroid: [0, 14.72, .4], lungs: [.86, 12.35, .2], heart: [.3, 11.55, .38], gut: [0, 9.9, .4], adrenal: [.8, 10.64, -.5], kidney: KID, repro: [0, 9, .02], joint: [.62, 4.64, .2], skin: [-2.42, 10.3, .35] };
function artery(t) {
  const [x, y] = t, H = [.45, 11.5, .4], arch = [.05, 12.78, 0];
  if (x < -2) return [H, [.1, 12.6, .2], [-1.6, 13.62, 0], [-2.3, 11.4, .05], t];
  if (y > 13.5) return [H, [.1, 12.6, .2], [.24, 13.6, .14], [.3, 14.6, .16], t];
  if (y > 12.9) return [H, arch, [.05, 12.7, -.45], t];
  if (y > 12) return [H, arch, t];
  if (y > 11.2 && t[2] > 0) return [H, [.15, 12.2, .32], t];
  if (y < 8) return [H, arch, [.05, 11.6, -.5], [0, 9.2, -.42], [.62, 8.2, 0], ...(y < 6 ? [[.68, 6.5, .14]] : []), t];
  return [H, arch, [.05, 11.6, -.5], [0, Math.max(9.2, y), -.48], t];
}
function journey(n) {
  const cs = DATA.cats[n] || [], sys = st.org && ORG[st.org].sys.find(s => cs.includes(s)) || cs[0], org = SYS[sys].organ, s = siteOf(org, n), w = wayOf(n), all = org === "whole" || (s && s.id === "a3");
  const tgt = (s && SPOT[s.id]) || HOMEOF[org] || [0, 10, 0], T = (t, c, p) => ({ t, c, p, dur: 2300, v: [] }), S = [], V = (x, ...v) => (x.v = v.map(c => "common/" + c), x);
  const swallow = [V(T(L("กลืนยา", "Swallowed"), L("ยาไหลลงหลอดอาหาร", "Down the esophagus"), [[0, 15.75, 1.5], [0, 15.6, .6], [0, 14.6, .1], [.05, 12.6, -.1], [.5, 11.05, .2]]), "swallow"),
    V(T(L("กระเพาะอาหาร", "Stomach"), L("เม็ดยาแตกตัวและละลาย", "The tablet breaks up and dissolves"), [[.5, 11.05, .2], [.92, 10.7, .35], [.85, 10.3, .45], [.5, 10.14, .46], [.22, 10.18, .42]]), "stom")];
  const lungsHeart = V(T(L("หัวใจและปอด", "Heart and lungs"), L("เลือดผ่านปอด แล้วหัวใจสูบฉีดไปทั่วร่างกาย", "Through the lungs, then pumped around the body"), [[-.2, 11.2, 0], [-.05, 11.6, .35], [.1, 12.2, .35], [-.7, 12.4, .1], [0, 12.05, .2], [.45, 11.5, .4]]), "heart");
  const arrive = (p, sub) => { const x = T(L("ถึงเป้าหมาย", "At the target"), sub || (s ? L(s.t[0], s.t[1]) : orgName(org)), p); if (sub) x.v = ["common/lumen"]; return x; };
  if (w === "oral" || w === "lumen" || w === "lymph") {
    S.push(...swallow);
    if (w === "lumen") { S.push(arrive([[.22, 10.18, .42], [.5, 9.9, .45], [-.4, 9.6, .45], [.3, 9.4, .45], tgt === STOM ? [.85, 10.5, .4] : tgt], L("ออกฤทธิ์ในทางเดินอาหาร แทบไม่เข้ากระแสเลือด", "Works inside the gut and barely enters the blood"))); return { S, sys, org, s, w, tgt }; }
    S.push(V(T(L("ลำไส้เล็ก", "Small intestine"), L("ยาส่วนใหญ่ดูดซึมที่นี่", "Most of the drug is absorbed here"), [[.22, 10.18, .42], [.55, 9.9, .45], [-.45, 9.65, .45], [.4, 9.4, .45], [-.2, 9.5, .35]]), "si"));
    S.push(w === "lymph" ? V(T(L("ระบบน้ำเหลือง", "Lymph"), L("ไปกับไขมัน จึงเลี่ยงด่านแรกที่ตับ", "Carried with fat, so it skips the liver's first pass"), [[-.2, 9.5, .35], [.05, 10.6, -.4], [.1, 12.5, -.4], [.35, 13.4, 0], [-.1, 12.6, .1]]), "lymph")
      : V(T(L("ตับ", "Liver"), L("ด่านแรก ยาบางส่วนถูกเปลี่ยนแปลงที่นี่", "First pass: some of the drug is changed here"), [[-.2, 9.5, .35], [-.05, 10.2, .1], [-.5, 10.6, .25], [-.75, 10.75, .3], [-.25, 11.1, .05]]), "liver"));
  } else if (w === "iv") S.push(V(T(L("ฉีดเข้าหลอดเลือดดำ", "Into a vein"), L("เข้ากระแสเลือดทันที ไม่ผ่านลำไส้", "Straight into the blood, skipping the gut"), [[2.75, 10.4, 1.1], [2.42, 10.4, .15], [2.12, 12.6, .05], [1.6, 13.6, 0], [-.1, 12.8, .1], [-.12, 11.9, .25]]), "iv"));
  else if (w === "sc") S.push(V(T(L("ฉีดใต้ผิวหนังหรือกล้ามเนื้อ", "Under the skin or into muscle"), L("ยาค่อย ๆ ซึมเข้าหลอดเลือด", "It seeps slowly into the blood"), [[1.2, 9.4, 1.8], [.95, 9.4, .9], [.6, 9.3, .3], [-.2, 9.4, -.2], [-.2, 11.1, 0]]), "sc"));
  else {
    const P = { inh: [L("สูดเข้าปอด", "Breathed in"), L("ถึงหลอดลมโดยตรง ใช้ยาน้อยกว่าการกิน", "Straight to the airways, at a lower dose than swallowing"), [[0, 15.75, 1.6], [0, 15.5, .6], [0, 14.4, .2], [0, 13, .12], [.4, 12.7, .07], [.86, 12.2, .2]]],
      eye: [L("หยอดตา", "Eye drop"), L("ออกฤทธิ์ที่ตาโดยตรง", "Works right in the eye"), [[.5, 17.6, 2.6], [.42, 16.7, 1.7], [.36, 16.15, 1.05]]],
      skin: [L("ทาผิวหนัง", "On the skin"), L("ซึมลงชั้นผิวตรงที่ทา", "Soaks in where it is applied"), [[-3.6, 11.4, 2], [-2.8, 10.6, .9], [-2.42, 10.3, .38]]],
      loc: [L("ให้ยาเฉพาะที่", "Given locally"), L("ส่งยาถึงอวัยวะโดยตรง", "Delivered right to the organ"), [[.6, 7.6, 2.2], [.2, 8.1, 1], tgt]] }[w];
    S.push(V(T(...P), w)); return { S, sys, org, s, w, tgt };
  }
  S.push(lungsHeart);
  S.push(all ? { ...T(L("กระจายทั่วร่างกาย", "All over the body"), s ? L(s.t[0], s.t[1]) : L("ไปกับเลือดถึงทุกอวัยวะ", "Carried by the blood to every organ"), [[.45, 11.5, .4], [.05, 12.78, 0], [.05, 11.6, -.5], [0, 9.2, -.42], [.62, 8.2, 0], [.68, 6.5, .14]]), flood: true, v: ["common/all"] } : arrive(artery(tgt)));
  return { S, sys, org, s, w, tgt };
}
const FILM = { on: false, n: null, steps: [], k: 0, t: 0, driving: false, back: false };
function startFilm(n, back) {
  if (STORY.on) endStory(); if (QZ.on) endQuiz(); if (FILM.on) endFilm();
  const J = journey(n), I = molInfo(n), steps = [], drive = f => () => { FILM.driving = true; try { f(); } finally { FILM.driving = false; } };
  SEEN.add(n); const vp = VPACK[n], mech = mechOf(n); voLoad(vp, "common");
  if (B3 && B3.ok) J.S.forEach((x, i) => steps.push({ ...x, run: drive(() => { if (i === 0) go(null); B3.fly(x.p, steps[i].fly || x.dur, x.flood, J.w); }) }));
  if (steps.length) steps[0].v = [vp + "/i", ...steps[0].v];
  const M = J.s && MICRO[J.org], O = B3 && B3.ok ? B3.OC[J.org] : null, near = O && Math.hypot(...J.tgt.map((v, i) => v - O[0][i])) < O[1] * 1.3;
  const pos = M ? { deep: true, site: J.s.id } : {};
  if (M && near && J.org !== "thyroid") steps.push({ t: orgName(J.org), c: L("ซูมเข้าไปในอวัยวะ", "Into the organ"), dur: 2000, run: drive(() => go(J.org, J.sys, n)) });
  if (M) steps.push({ t: L(J.s.t[0], J.s.t[1]), c: L("จุดที่ยาออกฤทธิ์", "Where the drug works"), dur: 2800, run: drive(() => go(J.org, J.sys, n, pos)) });
  if (I) { const v = { "-": L("ปิด", "blocks"), "+": L("กระตุ้น", "activates"), "~": L("กระตุ้นบางส่วน", "partly activates"), x: L("ออกฤทธิ์ที่", "acts at"), r: L("ไปที่", "acts at") }[I.m];
    steps.push({ t: mech ? n : `${n} ${v} ${I.tgt}`, v: [vp + "/m"], c: mech || (I.m === "-" ? L(`ผลคือ ${I.b} ลดลง`, `Result: less ${I.b}`) : L(`ผลคือ ${I.b}`, `Result: ${I.b}`)), dur: 5000, run: drive(() => go(J.org, J.sys, n, { ...pos, mol: true })) }); }
  else if (mech) steps.push({ t: n, c: mech, v: [vp + "/m"], dur: 5000, run: drive(() => go(J.org, J.sys, n, pos)) });
  if (chemOK(n)) steps.push({ t: L("ถึงระดับอะตอม", "Down to the atoms"), c: L(`นี่คือโครงสร้างของ ${n}`, `This is the structure of ${n}`), dur: 3000, run: drive(() => go(J.org, J.sys, n, { ...pos, mol: !!I, chem: true })) });
  if (!steps.length) return openDrug(n);
  Object.assign(FILM, { on: true, n, steps, k: 0, back: !!back, was3: B3 && B3.isOn() });
  if (B3 && B3.ok && !B3.isOn()) B3.setOn(true, true);
  stage.style.setProperty("--stb", "150px"); syncSheet(); filmStep(0);
}
function filmStep(k, stay) {
  clearTimeout(FILM.t); FILM.k = k; const x = FILM.steps[k], last = k === FILM.steps.length - 1, auto = !(STILL || reduce) && !last;
  const talk = voOn() && x.v && x.v.length, dur = talk ? Math.max(1900, voLen(x.v) * 1000 + 350) : x.dur; x.fly = dur;
  const next = () => FILM.on && FILM.k === k && filmStep(k + 1);
  if (B3 && !x.p) B3.fly(null);
  if (!stay || x.p) x.run(); syncSheet();
  $("#fc").innerHTML = `<div class="cap"><h2>${esc(x.t)}</h2><p>${esc(x.c)}</p></div><div class="fb"><button class="ibtn" data-f="x" aria-label="${L("ปิด", "Close")}">${svgI('<path d="M6 6l12 12M18 6 6 18"/>')}</button>${voBtn("ibtn")}${last ? `<button class="stb" data-f="again">${L("ดูอีกครั้ง", "Replay")}</button><button class="stb main" data-f="end">${FILM.back ? L("ข้อต่อไป", "Next question") : L("อ่านต่อ", "Read more")}</button>` : `<button class="stb" data-f="next">${STILL || reduce ? L("ต่อไป", "Next") : L("ข้ามขั้นนี้", "Skip step")}${svgI('<path d="M9 6l6 6-6 6"/>')}</button>`}</div>
    <div class="bar" style="--t:${dur}ms">${FILM.steps.map((_, i) => `<i class="${i < k || (last && i === k) ? "d" : i === k ? "c" : ""}"></i>`).join("")}</div>`;
  $("#fc").hidden = false;
  stage.style.setProperty("--stb", Math.max(150, $("#fc").offsetHeight - 24) + "px");
  if (talk) voSay(x.v, "film").then(r => { if (auto && r !== "stop" && FILM.on && FILM.k === k) FILM.t = setTimeout(next, r === "end" ? 250 : x.dur); });
  else { if (VO.src) voStop(); if (auto) FILM.t = setTimeout(next, dur); }
}
function endFilm() { if (!FILM.on) return; clearTimeout(FILM.t); FILM.on = false; if (VO.src === "film") voStop(); $("#fc").hidden = true; if (B3) { B3.fly(null); if (FILM.was3 === false) B3.setOn(false, true); } freeBottom(); syncSheet(); }
function leaveFilm() { const n = FILM.n, back = FILM.back; endFilm(); if (back) return startQuiz(); if (depthOf(st) === 0) return openDrug(n, { deep: true }); go(st.org, st.sys, n, here({ mol: st.mol, chem: st.chem, refit: true })); }
$("#fc").addEventListener("click", e => { const b = e.target.closest("[data-f]"); if (!b) return; const f = b.dataset.f; if (f === "next") filmStep(FILM.k + 1); else if (f === "again") startFilm(FILM.n, FILM.back); else { if (f === "x") FILM.back = false; leaveFilm(); } });
document.addEventListener("keydown", e => {
  if (!FILM.on && !QZ.on) return; if (e.target.tagName === "INPUT") return;
  if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); FILM.on ? (FILM.back = false, leaveFilm()) : endQuiz(); }
  else if (FILM.on && e.key.startsWith("Arrow")) { e.preventDefault(); e.stopImmediatePropagation(); if (e.key === "ArrowRight" && FILM.k < FILM.steps.length - 1) filmStep(FILM.k + 1); if (e.key === "ArrowLeft" && FILM.k > 0) filmStep(FILM.k - 1); }
  else if (e.key.startsWith("Arrow") || (e.key === "Enter" && e.target.tagName !== "BUTTON")) e.stopImmediatePropagation();
}, true);
