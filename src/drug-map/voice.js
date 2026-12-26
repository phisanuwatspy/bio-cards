// ---------- narration: recorded voices in Thai and English, stitched from short clips so picture and sound move together ----------
const VDATA = __VDATA__;
const MECH = { th: {}, en: {} }, VPACK = {}, VCUE = { th: {}, en: {} };
VDATA.n.forEach((n, i) => { VPACK[n] = "d" + String(i).padStart(3, "0"); MECH.th[n] = VDATA.th.d[i]; MECH.en[n] = VDATA.en.d[i]; });
const mechOf = n => MECH[LANG][n] || "";
// a cue is [seconds, first byte, bytes, file]; drugs share files three at a time
for (const g of ["th", "en"]) { const at = {}; Object.keys(VDATA[g].c).sort().forEach(p => { const three = /^d\d/.test(p) && String(Math.floor(+p.slice(1) / 3)).padStart(2, "0"), f = g === "th" ? (/^x\d/.test(p) ? "x/x" + String(Math.floor(+p.slice(1) / 2)).padStart(3, "0") : three ? "th/t" + three : p === "common" ? "common-2" : p + (/^n-/.test(p) ? "-2" : "")) : /^x\d/.test(p) ? "xe/x" + String(Math.floor(+p.slice(1) / 5)).padStart(2, "0") : "en/" + (three ? "e" + three : p + (/^n-/.test(p) ? "-2" : "")); VCUE[g][p] = {}; VDATA[g].c[p].forEach(([c, d, b]) => { const o = at[f] || 0; VCUE[g][p][c] = [d, o, b, f]; at[f] = o + b; }); }); }
const RATES = [1, 1.25, .85];
const VO = { on: true, rate: 1, el: new Audio(), buf: new Map(), tok: 0, done: null, src: "", url: "", primed: false, bad: 0, hid: false, open: false, sil: "" };
// iPhone and iPad: play even when the ring switch is on silent
try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}
try { VO.on = localStorage.getItem("dbm-voice") !== "0"; const r = +localStorage.getItem("dbm-rate"); if (RATES.includes(r)) VO.rate = r; } catch (e) {}
VO.el.preload = "auto";
const canVoice = () => VO.bad < 3;
const voOn = () => VO.on && canVoice();
const cue = r => { const [p, c] = r.split("/"); return VCUE[LANG][p] && VCUE[LANG][p][c]; };
const voLen = refs => refs.reduce((s, r) => s + (cue(r) ? cue(r)[0] : 0), 0) / VO.rate;
function voGet(p) {
  if (!VO.buf.has(p)) {
    VO.buf.set(p, fetch(`voice/${p}.mp3`).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).catch(e => { VO.buf.delete(p); throw e; }));
    if (VO.buf.size > 24) for (const k of VO.buf.keys()) if (!/common/.test(k) && k !== p) { VO.buf.delete(k); break; }
  }
  return VO.buf.get(p);
}
function voLoad(...ps) { if (voOn()) ps.forEach(p => { const c = VCUE[LANG][p]; if (c) voGet(Object.values(c)[0][3]).catch(() => {}); }); }
function voEnd(how) { const f = VO.done; VO.done = null; if (f) f(how); }
function voStop() { VO.tok++; if (VO.src) VO.el.pause(); VO.src = ""; voEnd("stop"); voMark(); }
// this page can be open twice (chat panel, another tab): the one that starts talking silences the others
let voCh = null; try { voCh = new BroadcastChannel("dbm-voice"); voCh.onmessage = () => { clearTimeout(STT); clearTimeout(FILM.t); VO.hid = false; if (VO.src) voStop(); }; } catch (e) {}
const voClaim = () => { try { if (voCh) voCh.postMessage(1); } catch (e) {} };
addEventListener("pagehide", () => voStop());
// say(refs) resolves "end" when heard to the end, "stop" when something else took over, "fail" when it could not play
function voSay(refs, src) {
  voStop(); refs = refs.filter(cue); if (!refs.length || !canVoice()) return Promise.resolve("fail");
  const my = VO.tok, cs = refs.map(cue); voClaim(); VO.src = src; VO.lang = LANG; voMark();
  return new Promise(res => {
    VO.done = res; const fail = () => { if (my === VO.tok) { VO.src = ""; voEnd("fail"); voMark(); } };
    const late = setTimeout(fail, 6000);
    Promise.all(cs.map(c => voGet(c[3]))).then(bs => {
      if (my !== VO.tok) return clearTimeout(late);
      const parts = cs.map(([, o, b], i) => { return new Uint8Array(bs[i], o, b); });
      if (VO.url) URL.revokeObjectURL(VO.url); VO.url = URL.createObjectURL(new Blob(parts, { type: "audio/mpeg" }));
      const el = VO.el; el.onended = () => { if (my === VO.tok) { VO.src = ""; voEnd("end"); voMark(); } }; el.onerror = () => { clearTimeout(late); fail(); };
      el.src = VO.url; el.defaultPlaybackRate = el.playbackRate = VO.rate; el.preservesPitch = el.webkitPreservesPitch = true;
      if (document.hidden) { VO.hid = true; clearTimeout(late); return; }
      el.play().then(() => { clearTimeout(late); VO.open = true; voAsk(false); el.playbackRate = VO.rate; }, e => { clearTimeout(late); if (my === VO.tok && e.name === "NotAllowedError") { VO.open = false; voAsk(true); } fail(); });
    }).catch(() => { clearTimeout(late); if (my === VO.tok) { VO.bad++; toast(L("โหลดเสียงพากย์ไม่สำเร็จ ลองเช็กอินเทอร์เน็ต", "Could not load the voice. Check your connection")); } fail(); });
  });
}
// browsers only let sound start from a tap: every tap tries to unlock the player until one of them works
function voPrime() {
  if (VO.open || VO.src || !voOn()) return;
  if (!VO.sil) {
    const b = new Uint8Array(8044), v = new DataView(b.buffer), s = (o, t) => [...t].forEach((c, i) => b[o + i] = c.charCodeAt(0));
    s(0, "RIFF"); v.setUint32(4, 8036, true); s(8, "WAVEfmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 16000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); s(36, "data"); v.setUint32(40, 8000, true);
    VO.sil = URL.createObjectURL(new Blob([b], { type: "audio/wav" }));
  }
  if (VO.el.src !== VO.sil) VO.el.src = VO.sil;
  VO.el.play().then(() => { VO.open = true; }, () => {});
  if (!VO.primed) { VO.primed = true; voLoad("common"); }
}
["pointerup", "touchend", "click", "keydown"].forEach(k => document.addEventListener(k, voPrime, { capture: true, passive: true }));
// still blocked? say so and offer one obvious button instead of staying silent
function voAsk(on) { $("#voask").hidden = !on; }
$("#voask").addEventListener("click", () => { voAsk(false); voAgain(true); });
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { if (VO.src && !VO.el.paused) { VO.hid = true; VO.el.pause(); } }
  else if (VO.hid) { VO.hid = false; if (VO.src) voClaim(), VO.el.play().catch(() => { VO.src = ""; voEnd("fail"); voMark(); }); }
});
const SPK = '<path d="M4 9.5v5h3.4L12 18.6V5.4L7.4 9.5Z"/>', SPK_ON = SPK + '<path d="M15.2 9a4.2 4.2 0 0 1 0 6M17.8 6.4a8 8 0 0 1 0 11.2"/>', SPK_OFF = SPK + '<path d="m15.6 9.6 4.8 4.8M20.4 9.6l-4.8 4.8"/>';
const voBtn = cls => canVoice() ? `<button class="${cls} vo" data-vo aria-pressed="${VO.on}" aria-label="${VO.on ? L("ปิดเสียงพากย์", "Voice off") : L("เปิดเสียงพากย์", "Voice on")}">${svgI(VO.on ? SPK_ON : SPK_OFF)}</button>` : "";
const lisBtn = () => canVoice() && VPACK[st.drug] ? `<button class="lisbtn" data-listen>${svgI(SPK_ON)}<span>${L("ฟังคำอธิบาย", "Listen")}</span></button>` : "";
function voMark() {
  document.querySelectorAll("[data-listen]").forEach(b => { const on = VO.src === "card"; if (b.classList.contains("on") === on) return; b.classList.toggle("on", on); b.querySelector("span").textContent = on ? L("หยุดฟัง", "Stop") : L("ฟังคำอธิบาย", "Listen"); });
  document.querySelectorAll("[data-vo]").forEach(b => { b.setAttribute("aria-pressed", VO.on); b.setAttribute("aria-label", VO.on ? L("ปิดเสียงพากย์", "Voice off") : L("เปิดเสียงพากย์", "Voice on")); b.innerHTML = svgI(VO.on ? SPK_ON : SPK_OFF); });
  document.documentElement.classList.toggle("talking", !!VO.src);
}
function voToggle() {
  VO.on = !VO.on; try { localStorage.setItem("dbm-voice", VO.on ? "1" : "0"); } catch (e) {}
  if (!VO.on) voStop(); chrome(); voMark();
  if (!VO.on) voAsk(false);
  const ex = document.querySelector(".exam"); if (ex) ex.outerHTML = examBox(st.drug);
  voAgain();
}
function voAgain() {
  if (FILM.on) filmStep(FILM.k, true); else if (STORY.on) voStory(); else if (QZ.on) { if (VO.on) voQuiz(); } else if (VO.on) voNav({}) || voSay(["common/test"], "test");
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-vo], [data-listen]"); if (!b) return; e.stopPropagation();
  if (b.dataset.vo !== undefined) return voToggle();
  if (VO.src === "card") return voStop();
  voCard();
}, true);
// Thai cards open with the drug's name said once by the American voice (clip n), then plain Thai; English sentences already start with it
function voCard(verdict) { const n = st.drug, p = VPACK[n]; VO.card = n; const x = !EXSELF && exPack(n); if (x && cue(x + "/c")) voGet(cue(x + "/c")[3]).catch(() => {});
  return voSay([verdict || p + "/n", p + "/m", p + "/d"], "card").then(r => { if (r === "end" && st.drug === n && !EXSELF && !VO.src && VO.on) voExam(); return r; }); }
// exam facts, read row by row in the language on screen; the row being read lights up
const XC = "cuaixkd"; let XSEQ = null;
function exPack(n) { exSet(); if (!EXAM || !EXAM[n]) return ""; let i = 0; for (const k in EXAM) { if (k === n) { const p = "x" + String(i + EXAM[k].indexOf(exEntry(n))).padStart(3, "0"); return VCUE[LANG][p] ? p : ""; } i += EXAM[k].length; } return ""; }
function voExam(from, only) {
  const p = exPack(st.drug); if (!p || !voOn()) return false;
  const k = Math.max(0, XC.indexOf(from || "c")), refs = [...(only ? from : XC.slice(k))].map(c => p + "/" + c); VO.card = st.drug;
  const done = voSay(refs, "card"); let t = 0; XSEQ = { tok: VO.tok, at: refs.map(r => [r.slice(-1), t += cue(r)[0]]) };
  done.then(() => exMark()); return true;
}
function exMark() {
  const on = XSEQ && XSEQ.tok === VO.tok && VO.src === "card" && !VO.el.paused, t = VO.el.currentTime, c = on ? (XSEQ.at.find(a => t < a[1]) || XSEQ.at[XSEQ.at.length - 1])[0] : "";
  document.querySelectorAll(".exam [data-exr], .exam .exc").forEach(e => e.classList.toggle("now", !!c && (e.dataset.exr || "c") === c));
}
["timeupdate", "pause"].forEach(k => VO.el.addEventListener(k, exMark));
// only explanations are read out; nothing says which place, level or chapter this is
function voNav(prev) {
  if (!voOn() || FILM.on || STORY.on || QZ.on) return false;
  const p = "n-" + st.org, site = st.site || "";
  if (st.drug && st.drug !== prev.drug) { voLoad(VPACK[st.drug]); if (known(st.drug) || !askable(st.drug)) voCard(); else { VO.card = st.drug; voSay([VPACK[st.drug] + "/n", "common/gate"], "card"); } return true; }
  if (st.drug) return true;
  if (!st.org) { if (VO.src === "nav") voStop(); return false; }
  if (st.org === prev.org && !!st.deep === !!prev.deep && site === (prev.site || "") && !prev.drug) return true;
  const c = p + "/" + (site || (st.deep ? "in" : "o"));
  if (!cue(c)) { if (VO.src === "nav") voStop(); return false; }
  voSay([c], "nav"); return true;
}
$("#zrate").addEventListener("click", () => {
  VO.rate = RATES[(RATES.indexOf(VO.rate) + 1) % RATES.length]; try { localStorage.setItem("dbm-rate", VO.rate); } catch (e) {}
  VO.el.playbackRate = VO.el.defaultPlaybackRate = VO.rate; chrome();
});
function voChrome() {
  const a = $("#votop"), r = $("#zrate"); a.hidden = !canVoice(); r.hidden = !voOn(); a.title = VO.on ? L("ปิดเสียงพากย์", "Voice off") : L("เปิดเสียงพากย์", "Voice on"); if (!canVoice()) voAsk(false); voKeep(); r.title = L(`ความเร็วเสียง: ${VO.rate}×`, `Voice speed: ${VO.rate}×`); $("#voask span").textContent = L("แตะเพื่อเปิดเสียง", "Tap for sound");
}
// a drug card stops talking once you leave that drug; everything stops when its own window closes
function voKeep() { const s = VO.src; if ((s === "card" && (st.drug !== VO.card || STORY.on || QZ.on || FILM.on)) || (s === "story" && !STORY.on) || (s === "quiz" && !QZ.on) || (s === "film" && !FILM.on) || (s && VO.lang !== LANG)) voStop(); else voMark(); }

// stories: read each caption, move on by itself, but wait for your guess before the answer
let STT = 0;
function voStory() {
  clearTimeout(STT); if (!STORY.on) return; if (!voOn()) return voStop();
  const S = STORIES[STORY.i], p = "s-" + S.id, n = S.s.length, k = STORY.k, i = STORY.i, here = () => STORY.on && STORY.i === i && STORY.k === k && VO.on;
  const refs = k >= n ? [p + "/a"] : [...(k === 0 ? [p + "/t"] : []), p + "/" + k, ...(k === n - 1 ? ["common/guess"] : [])];
  voLoad(p, "common");
  voSay(refs, "story").then(r => { if (r === "end" && k < n - 1 && here() && !(STILL || reduce)) STT = setTimeout(() => here() && storyStep(1), 650); });
}
function voQuiz() {
  if (!voOn() || !QZ.on) return; const p = VPACK[QZ.n]; voLoad(p, "common");
  voSay(QZ.step === 0 ? [p + "/q"] : [...(QZ.vo || []).map(c => "common/" + c), ...(QZ.step === 1 ? ["common/how"] : [p + "/m", p + "/d"])], "quiz");
}
