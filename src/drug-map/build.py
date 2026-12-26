import os
import re
t=open('src.html').read()
def rep(a,b,c=1):
    global t
    assert t.count(a)==c,(a[:90],t.count(a)); t=t.replace(a,b)
def cut(a,b,new=''):   # replace from a up to (not incl.) b
    global t
    i=t.index(a); j=t.index(b,i); t=t[:i]+new+t[j:]
# ---------- tokens: one hologram palette ----------
cut(':root {\n  --paper:','\n/* atom colours',''':root { color-scheme: dark;
  --paper: #050b11; --card: #0e1922; --ink: #eaf5fa; --muted: #93a9b6; --line: #20343f; --soft: #152530;
  --bodyfill: #0b2733; --bodyline: #4fb4d4; --leader: #4d6b7a; --accent: #83e1ff; --tint: #12303d;
  --plus: #56dba3; --minus: #ff8c78; --part: #f5c15c; --onpill: #071017;
  --c-brain: #ff8fbe; --c-eye: #6fe3ee; --c-thy: #ffc35a; --c-lung: #ff9c88; --c-heart: #ff5f76; --c-gut: #f0b45f;
  --c-adr: #ffdc5c; --c-kid: #cf97ff; --c-rep: #ff8bd0; --c-joint: #9cc0f5; --c-skin: #ffb287; --c-vessel: #ff5f76; --c-whole: #7fb2ff;
  --display: "Bai Jamjuree", "IBM Plex Sans Thai", "Helvetica Neue", Arial, sans-serif;
  --body: "IBM Plex Sans", "IBM Plex Sans Thai", "Helvetica Neue", Arial, sans-serif;
  --mono: "IBM Plex Mono", "IBM Plex Sans Thai", ui-monospace, Menlo, monospace;
}
''')
cut(':root { --at-c:','* { box-sizing',':root { --at-c: #aebccb; --at-o: #ff7466; --at-n: #7ea8ff; --at-s: #f7d056; --at-p: #ffa65e; --at-hal: #6fdc95; --at-br: #e58e6c; --at-i: #cc9ff5; --at-h: #eaf1f7; --at-m: #9aabc0; --bond: #5b7083; --hl: #ffd166; --polar: #6fb6ff; --apolar: #f5c26a; }\n')
cut(':root { --polar:','\n/* pause button')
i=t.index('</style>\n\n<div class="wrap">'); t=t[:i]+open('holo.css').read()+t[i:]
# ---------- html ----------
cut('      <div class="zc" role="group"','      <div class="dock" id="dock">','''      <canvas id="warp" aria-hidden="true"></canvas>
      <div class="nav" id="nav">
        <button class="upbtn" id="upbtn" hidden></button>
        <h1 class="brand" id="brand">แผนที่ยาในร่างกาย</h1>
        <div class="search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>
          <input id="q" type="search" placeholder="ค้นหายา" autocomplete="off" aria-label="ค้นหายา">
          <div class="res" id="res" hidden></div>
        </div>
        <div class="right">
          <button class="ibtn" id="seek" aria-label="ค้นหายา"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></button>
          <button class="ibtn" id="zlist" hidden aria-label="เปิดรายละเอียด"><svg viewBox="0 0 24 24"><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/></svg></button>
          <button class="ibtn" id="menu" aria-expanded="false" aria-controls="zc" aria-label="ตั้งค่า"><svg viewBox="0 0 24 24"><path d="M10.22 5.13L10.50 2.52L13.50 2.52L13.78 5.13L15.60 5.88L17.64 4.23L19.77 6.36L18.12 8.40L18.87 10.22L21.48 10.50L21.48 13.50L18.87 13.78L18.12 15.60L19.77 17.64L17.64 19.77L15.60 18.12L13.78 18.87L13.50 21.48L10.50 21.48L10.22 18.87L8.40 18.12L6.36 19.77L4.23 17.64L5.88 15.60L5.13 13.78L2.52 13.50L2.52 10.50L5.13 10.22L5.88 8.40L4.23 6.36L6.36 4.23L8.40 5.88Z" stroke-linejoin="round"/><circle cx="12" cy="12" r="3"/></svg></button>
        </div>
      </div>
      <div class="zc" id="zc" role="group" aria-label="ตั้งค่า" hidden>
        <button id="zguess" aria-pressed="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.4c-.7.3-1 .8-1 1.6M12 16.8h.01"/></svg></button>
        <button id="z3d" aria-pressed="false" hidden><svg viewBox="0 0 24 24"><path d="M12 3 4 7.5v9L12 21l8-4.5v-9Z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/></svg></button>
        <button id="zmotion" aria-pressed="false"></button>
        <button id="zfit"><svg viewBox="0 0 24 24"><path d="M4.5 12a7.5 7.5 0 1 0 2.3-5.4"/><path d="M4.5 4.5v4.5H9"/></svg></button>
        <button id="zfull" aria-pressed="false"></button>
        <div class="lang" role="group" aria-label="ภาษา"><button id="l-th" data-lang="th">ไทย</button><button id="l-en" data-lang="en">EN</button></div>
      </div>
      <ol class="lvls" id="lvls" aria-label="ระดับการซูม"></ol>
      <div class="modes" id="modes" role="group"></div>
''')
rep('      <div class="story" id="story" role="region" aria-live="polite" hidden></div>','''      <div class="story" id="story" role="region" aria-live="polite" hidden></div>
      <div class="qz" id="qz" role="region" aria-live="polite" hidden></div>
      <div class="fc" id="fc" role="region" aria-live="polite" hidden></div>''')
cut('  <div class="panel" id="panel">','<script>','''  <aside class="panel" id="panel" aria-label="รายละเอียดยา" inert>
    <button class="shgrab" id="shgrab" aria-label="ปิดหรือขยายรายละเอียด"><svg class="up" viewBox="0 0 24 24"><path d="M6 15l6-6 6 6"/></svg><svg class="cl" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    <div id="body"></div>
  </aside>
  <div class="ver">V.__VER__</div>
</div>
''')
# ---------- chrome text ----------
rep('''  document.querySelector(".top h1").textContent = L("แผนที่ยาในร่างกาย", "Drug Body Map");''','''  $("#brand").textContent = L("แผนที่ยาในร่างกาย", "Drug Body Map");
  const due = typeof dueList === "function" ? dueList().length : 0;
  $("#modes").innerHTML = `<button class="mode main" data-m="quiz">${svgI('<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.4c-.7.3-1 .8-1 1.6M12 16.8h.01"/>')}${L("ทายยา", "Quiz")}${due ? `<b title="${L("ต้องทวน", "to review")}">${due}</b>` : ""}</button>
    <button class="mode" data-m="aha">${svgI(BULB)}${L("อ๋อ!", "Aha!")}</button><button class="mode" data-m="sys">${svgI('<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>')}${L("ยาทั้งหมด", "All drugs")}</button>`;
  const zg = $("#zguess"); zg.setAttribute("aria-pressed", GUESS); zg.title = GUESS ? L("ทายก่อนเฉลย: เปิด", "Guess first: on") : L("ทายก่อนเฉลย: ปิด", "Guess first: off");
  [["#seek", "ค้นหายา", "Search a drug"], ["#menu", "ตั้งค่า", "Settings"]].forEach(([s, th, en]) => { $(s).setAttribute("aria-label", L(th, en)); $(s).title = L(th, en); });''')
cut('  const cn = COUNT.v == null','  $("#q").placeholder')
rep('L("ค้นหายา เช่น Amoxicillin, Metformin", "Search a drug, e.g. Amoxicillin")','L("ค้นหายา เช่น Metformin", "Search a drug, e.g. Metformin")')
rep('''[["#zin", "ซูมเข้า", "Zoom in"], ["#zout", "ซูมออก", "Zoom out"], ["#zfit",''','''[["#zfit",''')
rep('$("#zin").addEventListener("click", () => zoomCenter(1 / 1.6));\n',''); rep('$("#zout").addEventListener("click", () => zoomCenter(1.6));\n','')
rep('  $("#zlist").hidden = !(innerWidth <= 860);\n','')
rep('''$("#zlist").addEventListener("click", async () => { if (isFull()) await toggleFull(); $("#body").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); });\n''','')
rep('L("ดูรายชื่อยา", "See the drug list")','L("เปิดรายละเอียด", "Open details")',2)
# fullscreen: the whole page, so the sheet comes along
rep('const isFull = () => !!fsEl() || stage.classList.contains("max");','const isFull = () => !!fsEl();')
rep('const req = stage.requestFullscreen || stage.webkitRequestFullscreen;','const req = document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen;')
rep('await req.call(stage)','await req.call(document.documentElement)')
rep('  if (!fsEl()) setMax(true);   // the frame refused (phones, some app views): fill the window instead\n','  if (!fsEl()) toast(L("เครื่องนี้ไม่ให้เปิดเต็มจอ", "Full screen is not available here"));\n')
rep('    setMax(false); return afterFull();','    return afterFull();')
cut('function setMax(on)','async function toggleFull')
rep('''  if (e.key === "Escape" && stage.classList.contains("max")) { toggleFull(); return; }\n''','')
# ---------- navigation ----------
rep('''  if (typeof STORY !== "undefined" && STORY.on && !STORY.driving) endStory();
''','''  if (QZ.on && QZ.step === 0 && org && !drug && !opts.deep) return answerWhere(null, org);
  if (QZ.on) endQuiz();
  if (FILM.on && !FILM.driving) endFilm();
  if (STORY.on && !STORY.driving) endStory();
''')
rep('''  st.deep = !!(opts.deep && org && MICRO[org]);
  st.site =''','''  st.deep = !!(opts.deep && org && MICRO[org]);
  if (org) HOMETAB = null; else SHUT = false;
  if (st.drug !== prev.drug && st.drug) SHUT = false;
  st.site =''')
rep('''  const nd0''','''  const nd0''',0)
rep('''  stage.classList.toggle("molon", st.mol);
''','''  stage.classList.toggle("molon", st.mol);
  syncSheet(st.drug !== prev.drug || opts.mol || opts.chem || !org ? !!(st.drug && !st.mol && !opts.chem) : undefined);
''')
# the sheet must be placed before any zoom box is measured
rep('''  fig.querySelectorAll(".org").forEach(g => g.classList.toggle("on", g.dataset.org === org));
  fig.classList.toggle("zoomed"''','''  st.mol = !!(opts.mol && st.drug && molInfo(st.drug)); st.chem = !!(opts.chem && st.drug && chemOK(st.drug)); syncSheet();
  fig.querySelectorAll(".org").forEach(g => g.classList.toggle("on", g.dataset.org === org));
  fig.classList.toggle("zoomed"''')
cut('  if ((st.mol || st.chem) && innerWidth <= 860) requestAnimationFrame','}\nconst goSite','''  if (opts.scroll && st.drug && !st.mol && !st.chem) requestAnimationFrame(() => toCard("#dcard"));
  else if (opts.siteScroll && st.site) requestAnimationFrame(() => toCard(`.sc[data-site="${st.site}"]`));
  else if (st.drug !== prev.drug || st.org !== prev.org || nd !== pd) $("#panel").scrollTop = 0;
''')
rep('  if (innerWidth <= 860) stage.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });\n','')
rep('  STORY.on = true; STORY.i = i; STORY.k = 0;\n','  if (QZ.on) endQuiz(); if (FILM.on) endFilm();\n  STORY.on = true; STORY.i = i; STORY.k = 0; HOMETAB = null; syncSheet();\n')
rep('  STORY.on = false; stage.classList.remove("storyon"); $("#story").hidden = true;\n','  STORY.on = false; stage.classList.remove("storyon"); $("#story").hidden = true; freeBottom(); syncSheet();\n')
rep('if (b && innerWidth > 860) b.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });','if (b && !phone()) toCard(`.fg[data-fg="${g.id}"]`);')
rep('if (performance.now() < DRILL.lock) return;','if (performance.now() < DRILL.lock || QZ.on || FILM.on) return;')
rep('(typeof STORY !== "undefined" && STORY.on) ?','(STORY.on || QZ.on || FILM.on) ?')
rep('function pick(n) { q.value = ""; res.hidden = true; openDrug(n, { deep: true }); }','function pick(n) { q.value = ""; q.blur(); res.hidden = true; stage.classList.remove("seek"); known(n) ? openDrug(n, { deep: true }) : startQuiz(n); }')
rep('''<span>${(DATA.cats[n] || []).map(sysName).join(" · ")}</span></button>`).join("") : `''','''<span>${known(n) ? (DATA.cats[n] || []).map(sysName).join(" · ") : L("ทายก่อน", "Guess")}</span></button>`).join("") : `''')
# powers-of-ten rail
rep('''  const lh = LVL.map((l, i) => `<li>''','''  const SIZE = ["1.7 m", "10 cm", "1 mm", "10 µm", "10 nm", "0.1 nm"];
  const lh = LVL.map((l, i) => `<li class="${i < d ? "done" : ""}">''')
cut('      ${svgI(LVLI[i])}<i class="dot">','  const LV = $("#lvls");','''      <i class="dot"></i><span>${L(l[0], l[1])}<i class="sz">≈ ${SIZE[i]}</i></span></button></li>`).join("");
''')
rep(' LV.scrollLeft = Math.max(0, on.offsetLeft - LV.clientWidth + on.offsetWidth + 8);','')
rep('C.dataset.story = STORIES.indexOf(S); }','C.dataset.story = STORIES.indexOf(S); C.title = L("อ๋อ! ", "Aha! ") + L(S.t[0], S.t[1]); C.setAttribute("aria-label", C.title); }')
# ---------- panel content ----------
cut('    B.innerHTML = `<div class="panel">${st.drug ? drugCard(st.drug, null)','    return;\n  }\n  if (st.mol) return renderMol();','''    B.innerHTML = `<div class="panel">${st.drug ? drugCard(st.drug, null) : HOMETAB === "aha" ? `<div class="otitle"><div><h2>${L("อ๋อ! ทุกอย่างเชื่อมกัน", "Aha! It all connects")}</h2></div></div>${storyCards()}`
      : `<div class="otitle"><div><h2>${L("ยา 320 ตัว 16 ระบบ", "320 drugs, 16 systems")}</h2></div></div><div class="sysgrid">${order.map(sysBtn).join("")}</div>
      <p class="foot">${L("เนื้อหามาจาก DRUG CITY · ยา 13 ตัวที่ไม่มีในชุดนั้นเขียนคำอธิบายสั้นเพิ่มให้", "Content from DRUG CITY · 13 drugs not covered there have short added notes")}</p>`}</div>`;
''')
rep('<i style="background:${MODEC[modeOf(n)]}"></i>${esc(n)}</button>`;','${dot(n)}${esc(n)}</button>`;',2)
rep('<i style="background:${MODEC[modeOf(x)]}"></i>${esc(x)}</button>`','${dot(x)}${esc(x)}</button>`')
rep('''<div class="gh"><h3>${esc(ft.name)}</h3>${LANG === "th" ? `<small>${esc(f.name)}</small>` : ""}</div><p class="gs">${esc(ft.sub)}</p>''','''<h3>${esc(ft.name)}</h3>''')
rep('''<div class="gh"><h3>${L("ยาอื่นในระบบนี้", "Other drugs")}</h3></div><p class="gs">${L("ไม่อยู่ในกลุ่มกลไกของ DRUG CITY", "Not in a DRUG CITY family")}</p>''','''<h3>${L("ยาอื่นในระบบนี้", "Other drugs")}</h3>''')
a=t.index('    ${MICRO[st.org] ? `<button class="deepcta" id="deepcta">'); b=t.index('    ${st.drug ? drugCard(st.drug, st.sys) : ""}\n    <div class="lbl">${esc(sysName(st.sys))}',a); t=t[:a]+t[b:]
cut('    <div class="lbl">${esc(sysName(st.sys))} · ${names.length}','}\n\nfunction renderDeep','''    ${st.drug ? more(L(`ยาทั้งหมดใน${esc(sysName(st.sys))}`, `All ${esc(sysName(st.sys))} drugs`), `<div class="groups">${g}</div>`) : `<div class="groups">${g}</div>`}</div>`;
''')
rep('function mechVis(fi, m) {','const more = (t, h) => `<details class="more"><summary>${t}</summary><div>${h}</div></details>`;\nfunction mechVis(fi, m) {')
cut('    <div class="lbl">${L("จุดที่ยาออกฤทธิ์ · แตะตัวเลขเพื่อซูม"','}\n\nconst more','''    ${st.drug ? more(L("จุดออกฤทธิ์ทั้งหมด", "All drug sites"), `<div class="scs">${cards}</div>`) : `<div class="scs">${cards}</div>`}</div>`;
''')
rep('''      <p class="gs" style="margin:0;color:var(--muted);font-size:15.5px">${esc(L(M.s[0], M.s[1]))}</p></div>''','</div>')
rep('<p>${esc(L(O.en, O.th).toUpperCase())} · ${M.sites.length} ${L("จุด", "SPOTS")}</p>','<p>${M.sites.length} ${L("จุดออกฤทธิ์", "drug sites")}</p>')
rep('<p>${esc(L(O.en, O.th).toUpperCase())}</p>','<p>${names.length} ${L("ยา", "drugs")}</p>')
# drug card: name → journey → guess or answer → everything else folded
cut('        ${i === 0 ? `${mechVis(e.fi, m)}','      </div>`;\n    });','''        ${i === 0 ? mechVis(e.fi, m) : ""}
''')
rep('''    E.forEach((e, i) => {
      const f = DATA.f[e.fi], ft = FT(e.fi), [tag, det]''','''    { const ft = FT(E[0].fi); extra = `<p class="mech">${esc(ft.p)}</p>
        ${ft.tip || ft.link ? `<div class="notes">${ft.tip ? `<div class="nt">${ico("tip", UI)}<div><b>${L("ข้อควรจำ", "Key point")}</b>${esc(ft.tip)}</div></div>` : ""}${ft.link ? `<div class="nt">${ico("link", UI)}<div><b>${L("เชื่อมโยง / ปฏิกิริยาระหว่างยา", "Links / interactions")}</b>${esc(ft.link)}</div></div>` : ""}</div>` : ""}`; }
    E.forEach((e, i) => {
      const f = DATA.f[e.fi], ft = FT(e.fi), [tag, det]''')
rep('  let roles = "";\n  const E = DRUG[n];','  let roles = "", extra = "";\n  const E = DRUG[n], hide = !known(n) && askable(n);')
cut('    <div class="btnrow">${!st.chem && chemOK(n)','    ${sib}</article>`;','''    ${hide ? gate(n) : ""}
    <button class="filmbtn ${hide ? "ghost" : ""}" data-film="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.2-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"/></svg><span>${L("ดูยาเดินทาง", "Watch it travel")}<small>${L("จากร่างกายถึงอะตอมในช็อตเดียว", "Body to atoms in one shot")}</small></span></button>
    ${hide ? "" : `<div class="roles role">${roles}</div>`}
    ${(!st.mol && molInfo(n)) || (!st.chem && chemOK(n)) ? `<div class="btnrow two">${!st.mol && molInfo(n) ? `<button class="molbtn" id="molbtn">${svgI(LVLI[4])}${L("โมเลกุล", "Molecule")}</button>` : ""}${!st.chem && chemOK(n) ? `<button class="molbtn atom" data-act="chem">${svgI(LVLI[5])}${L("อะตอม", "Atoms")}</button>` : ""}</div>` : ""}
    ${hide ? "" : more(L("ข้อควรจำและยาในกลุ่ม", "Key points and family"), `${extra}${!st.chem && !st.mol ? storyBox(n) : ""}${!st.mol ? noneNote(n) : ""}
    <div class="links"><span class="h">${L("ใช้ในระบบ", "Used in")}</span><div class="lrow">${sysLinks}</div></div>${sib}`)}</article>`;
''')
rep('</article>`;\n    ${sib}</article>`;','</article>`;')
rep('<div class="fam">${i > 0 ? L("อีกบทบาท · ", "Also · ") : ""}${esc(ch || "")} › <b>${esc(ft.name)}</b>${alias}</div>','<div class="fam">${i > 0 ? L("อีกบทบาท · ", "Also · ") : ""}<b>${esc(ft.name)}</b>${alias}</div>')
# molecule / atom panels: lighter
cut('''    ${STORY.on ? "" : storyBox(n)}
    ${chemOK(n) ? `<button class="molbtn atom"''','    <ol class="dsteps">')
rep('    ${drugCard(n, st.sys)}</div>`;\n}\n\n// ---------- tiny','    ${more(L("การ์ดยา", "Drug card"), drugCard(n, st.sys))}</div>`;\n}\n\n// ---------- tiny')
rep('    <div class="ellg">${els.map','    <details class="more"><summary>${L("การดูดซึมและตัวเลขทางเคมี", "Absorption and chemistry numbers")}</summary><div><div class="ellg">${els.map')
rep('    </div>`}\n    <div class="lbl">${L("หมู่ฟังก์ชัน','    </div>`}</div></details>\n    <div class="lbl">${L("หมู่ฟังก์ชัน')
cut('      <div><span>${L("อะตอมหนัก"','    </div>\n    <details')
# ---------- 3D ----------
rep('{ alpha: true, antialias: true, premultipliedAlpha: false }','{ alpha: true, antialias: true }'); rep('cv.getContext("experimental-webgl", { alpha: true, premultipliedAlpha: false })','cv.getContext("experimental-webgl", { alpha: true })')
rep('on = ok && localStorage.getItem("dbm-3d") === "1";','on = ok; on = ok && localStorage.getItem("dbm-3d") !== "0";')
rep('gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)','gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA)',2)
cut('    const fs = `precision mediump float;','    const sh = (t, s)','''    const fs = `#ifdef GL_FRAGMENT_PRECISION_HIGH
      precision highp float;
      #else
      precision mediump float;
      #endif
      varying vec3 vN; varying vec3 vP;
      uniform vec3 uCol; uniform vec3 uEye; uniform vec3 uL; uniform vec3 uRim; uniform float uA; uniform float uGlass; uniform float uGlow; uniform float uHolo; uniform float uTime; uniform float uBand;
      void main(){
        vec3 N = normalize(vN); vec3 V = normalize(uEye - vP); if (dot(N, V) < 0.0) N = -N;
        float nv = clamp(dot(N, V), 0.0, 1.0), fr = pow(1.0 - nv, 2.2);
        if (uGlass > 2.5) { gl_FragColor = vec4(uCol, uA * pow(clamp(1.0 - vP.y / 6.0, 0.0, 1.0), 2.0)); return; }   // light rising from the plate
        if (uGlass > 1.5) { gl_FragColor = vec4(uCol, uA * pow(nv, 3.0)); return; }                                  // soft glow around a particle
        float line = 0.5 + 0.5 * sin(vP.y * 42.0 - uTime), band = exp(-pow((vP.y - uBand) * 2.6, 2.0));
        if (uGlass > 0.5) { gl_FragColor = vec4(mix(uCol, uRim, min(1.0, fr + band * 0.5)), (0.05 + 0.78 * fr * mix(1.0, 0.45 + 0.55 * line, uHolo) + band * 0.22 * uHolo) * uA); return; }
        float ls = uBand < -50.0 ? 0.05 : 0.14;
        vec3 L = normalize(uL); float d = max(dot(N, L), 0.0); float h = 0.5 + 0.5 * N.y;
        float sp = pow(max(dot(N, normalize(L + V)), 0.0), 36.0);
        vec3 c = uCol * (0.4 + 0.22 * h + 0.52 * d) + vec3(0.9) * sp * 0.32 + uCol * fr * 0.3;
        vec3 o = uCol * (0.13 + 0.14 * h + 0.42 * d) * (1.0 - ls + ls * line) + mix(uCol, vec3(1.0), 0.35) * fr * 0.95 + vec3(1.0) * sp * 0.22 + uRim * band * 0.28;
        c = mix(c, o, uHolo);
        c += uGlow * (uRim * fr * 1.1 + uCol * 0.34);
        gl_FragColor = vec4(c, uA);
      }`;
''')
rep('"uRim", "uA", "uGlass", "uGlow"].forEach','"uRim", "uA", "uGlass", "uGlow", "uHolo", "uTime", "uBand"].forEach')
rep('gl.uniform1f(U.uGlass, 0); gl.disable(gl.BLEND); gl.depthMask(true);\n    const g = DS.g','gl.uniform1f(U.uGlass, 0); gl.uniform1f(U.uHolo, 0); gl.uniform1f(U.uBand, -99); gl.disable(gl.BLEND); gl.depthMask(true);\n    const g = DS.g')
# scene extras: emitter plate, glow sprites
rep('  // where each organ sits (for framing','''  // emitter plate under the feet and the beam it throws
  const ring = (r, w) => tube(Array.from({ length: 41 }, (_, i) => [Math.cos(i / 40 * Math.PI * 2) * r, -.12, Math.sin(i / 40 * Math.PI * 2) * r]), w, { caps: false, per: 2, sides: 6 });
  const PLATE = [ring(1.9, .03), ring(2.7, .05), ring(3.3, .02)], BEAM = surf(48, 8, (u, v) => { const a = u * Math.PI * 2, r = 2.7 + v * .5; return [Math.cos(a) * r, -.12 + v * 6, Math.sin(a) * r]; });
  const BEAD = ell([0, 0, 0], [1, 1, 1], { nu: 14, nv: 9 });
  let FX = null, MARK = {};
  const glowSprite = (one, p, r, col, a) => { gl.uniform1f(U.uGlass, 2); one(BEAD, col, a, 0, [0, 0, 0, r], p); gl.uniform1f(U.uGlass, 0); };
  function along(path, u) { u = Math.max(0, Math.min(1, u)) * path.L[path.L.length - 1]; let i = 1; while (i < path.L.length - 1 && path.L[i] < u) i++; const a = path.L[i - 1], b = path.L[i]; return mix3(path.P[i - 1], path.P[i], b > a ? (u - a) / (b - a) : 0); }
  function fly(pts, dur, flood, way) {
    if (!pts) { if (FX) { FX = null; idleT = performance.now(); idleB = null; lvKey = lvKey ? "~" : ""; } kick(); return; }
    const P = spline(pts, 10), Ls = [0]; for (let i = 1; i < P.length; i++) Ls.push(Ls[i - 1] + Math.hypot(...sub(P[i], P[i - 1])));
    const last = FX && FX.path; FX = { path: { P, L: Ls }, prev: last, t0: performance.now(), dur: dur * .86, flood: !!flood, way }; idleT = performance.now() + 1e6; kick();
  }
  function fxTick(ts) {
    const u = STILL || reduce ? 1 : Math.min(1, (ts - FX.t0) / FX.dur), e = u < .5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2; FX.u = e;
    const p = along(FX.path, e), h = homeGoal(), local = ["eye", "skin", "loc"].includes(FX.way);
    if (FX.flood) { goal.dist = mix(h.dist * .5, h.dist * .95, e); goal.tgt = mix3(p, h.tgt, e); }
    else { goal.dist = h.dist * (local ? .28 : .34); goal.tgt = [p[0] * .7, p[1], p[2] * .5]; }
    goal.pitch = .08; goal.yaw = FX.way === "skin" ? -.5 : FX.way === "iv" && p[1] < 13.5 && p[0] > 1 ? .45 : -.25 + .5 * Math.sin(ts / 2600);
  }
  function drawFX(one, ts, still) {
    const c = COL["--accent"], w = [1, 1, 1], N = 16; gl.disable(gl.DEPTH_TEST);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ZERO, gl.ONE);
    for (let i = 1; i < FX.path.P.length; i += 2) { const q = i / FX.path.P.length; if (q <= FX.u) glowSprite(one, FX.path.P[i], .07, c, .5); }
    for (let k = N; k >= 0; k--) { const j = still ? 0 : .05 * Math.sin(ts / 170 + k * 2.1), p = along(FX.path, FX.u - k * .014), s = 1 - k / N; glowSprite(one, [p[0] + j * (k ? 1 : 0), p[1] + j * .7 * (k ? 1 : 0), p[2]], .1 + .24 * s, c, .08 + .26 * s); }
    const p = along(FX.path, FX.u); glowSprite(one, p, .62 + (still ? 0 : .06 * Math.sin(ts / 120)), c, .5); glowSprite(one, p, .17, w, 1);
    if (FX.flood) ART.forEach((_, i) => { const f = FLOW[i]; for (let k = 0; k < 14; k++) { const v = k / 14 * FX.u; glowSprite(one, f[Math.floor(v * (f.length - 1))], .17, c, .55); } });
    gl.enable(gl.DEPTH_TEST);
  }

  // where each organ sits (for framing''')
rep('let W = 1, H = 1, PV = null, EYE = [0, 0, 40], lastKey = "", idleT = 0, hover = null;','let W = 1, H = 1, PV = null, EYE = [0, 0, 40], lastKey = "", idleT = 0, idleB = null, hover = null;')
rep('const inset = () => [64, Math.max(72, parseFloat(getComputedStyle(stage).getPropertyValue("--stb")) || 0)];','const inset = () => { const home = depthOf(st) === 0; return [home && stage.classList.contains("nar") ? 126 : 76, Math.max(home ? 92 : 84, parseFloat(stage.style.getPropertyValue("--stb")) || 0)]; };')
rep('const frac','const frac',0) if False else None
rep('frac = Math.max(.4, (H - t - b) / H)','frac = Math.max(.3, (H - t - b) / H)')
# keep the subject centred in the clear area between top bar and bottom card
rep('  function eye() {','''  const lift = () => { const [t, b] = FX ? [70, 150] : inset(); return (b - t) / H * Math.tan(FOV / 2) * cam.dist; };
  function eye() {''')
rep('look(EYE, cam.tgt, [0, 1, 0]));\n    gl.useProgram(prog);','shiftUp(look(EYE, cam.tgt, [0, 1, 0]), scene === "body" ? lift() : lift()));\n    gl.useProgram(prog);',2)
rep('  function mm(a, b) {','  const shiftUp = (m, k) => { m = m.slice(); m[13] += k; return m; };\n  function mm(a, b) {')
rep('const nx = (x / W) * 2 - 1, ny = 1 - (y / H) * 2;','const [ti, bi] = inset(), nx = (x / W) * 2 - 1, ny = 1 - (y / H) * 2 - (bi - ti) / H;')
# labels
rep('const k = LANG + "|" + ORGORDER.join(); if (labKey === k) return; labKey = k;','const k = LANG + "|" + QZ.on; if (labKey === k) return; labKey = k;')
rep('<b>${esc(orgName(o))}</b><small>${n} ${L("ยา", "drugs")}</small></button>`;','<b>${esc(QZ.on && o !== "whole" ? ORG[o].sys.map(sysName).join(" · ") : orgName(o))}</b></button>`;')
rep('const show = on && depthOf(st) === 0 && W >= 600 && !st.mol && !st.chem;','const show = on && depthOf(st) === 0 && W >= 600 && !FILM.on;')
rep('const cx = proj(cam.tgt)[0], items','const cx = proj([0, 9, 0])[0], half = H / (2 * Math.tan(FOV / 2) * cam.dist) * 3.1, items')
rep('const lx = sd === "L" ? 14 : W - 66 - w,','const lx = sd === "L" ? Math.max(12, cx - half - 46 - w) : Math.min(W - 12 - w, cx + half + 46),')
rep('gap = 40;','gap = 38;')
rep('a = o.vessel ? .07 : .13;','a = o.vessel ? .05 : .075;')
rep('(W - 96) / W','(W - (W < 560 ? 30 : 96)) / W')
rep('<div class="ohead"><button class="back" id="back">','<div class="ohead" ${st.drug ? "hidden" : ""}><button class="back" id="back">')
rep('<div class="ohead"><button class="back" id="up">${ico("back", UI)}${st.site','<div class="ohead" ${st.drug ? "hidden" : ""}><button class="back" id="up">${ico("back", UI)}${st.site')
# draw
rep('gl.uniform1f(U.uGlass, 0); gl.uniform3fv(U.uRim, rim);\n','gl.uniform1f(U.uGlass, 0); gl.uniform3fv(U.uRim, rim); gl.uniform1f(U.uHolo, 1); gl.uniform1f(U.uTime, still ? 0 : (t * 2.2) % (Math.PI * 2)); gl.uniform1f(U.uBand, still || (sel && sel !== "whole") ? -99 : ((t * 3.4) % 30) - 4);\n')
rep('const rim = COL.dark ? [1, 1, 1] : COL["--accent"];\n    const bind','const rim = COL["--accent"];\n    const bind')
rep('      if (sel && o.org === sel) glow = Math.max(glow, still ? .2 : .12 + .12 * Math.sin(t * 2.5));\n','''      if (sel && o.org === sel) glow = Math.max(glow, still ? .2 : .12 + .12 * Math.sin(t * 2.5));
      if (FX) { a = o.vessel ? (FX.flood ? .9 : .34) : .3; glow = 0; }
      const mk = MARK[o.org]; if (!sel && mk) { col = COL[mk === "ok" ? "--plus" : "--minus"]; glow = still ? .8 : .6 + .3 * Math.sin(t * 5); a = 1; } else if (!sel && Object.keys(MARK).length) a = Math.min(a, .25);
''')
rep('    if (!sel || sel === "whole") {\n','    if ((!sel || sel === "whole") && !FX) {\n')
rep('const sa = sel && sel !== "whole" ? .55 : 1;','const sa = sel && sel !== "whole" ? .5 : 1;')
rep('const fill = COL.dark ? mix3(COL["--bodyfill"], [1, 1, 1], .12) : COL["--bodyfill"], line = COL.dark ? mix3(COL["--bodyline"], [1, 1, 1], .5) : COL["--bodyline"];\n    const sa','const fill = COL["--bodyfill"], line = COL["--bodyline"];\n    const sa')
rep('    gl.uniform1f(U.uGlass, 0); gl.depthMask(true);\n    layoutLabels();','''    gl.uniform1f(U.uGlass, 0);
    if (!sel || sel === "whole") {
      const ac = COL["--accent"]; gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ZERO, gl.ONE);
      gl.uniform1f(U.uGlass, 3); PLATE.forEach((m, i) => one(m, ac, i === 1 ? .9 : .5, 0)); one(BEAM, ac, still ? .13 : .12 + .03 * Math.sin(t * 1.7), 0); gl.uniform1f(U.uGlass, 0);
    }
    if (FX) drawFX(one, ts, still);
    gl.depthMask(true);
    layoutLabels();''')
# loop
rep('else if (d <= 1) goal.yaw += dt * (d === 0 ? .2 : .12); }','else if (d === 0) { if (idleB === null) idleB = [goal.yaw, ts]; goal.yaw = idleB[0] + .32 * Math.sin((ts - idleB[1]) / 2600); } else if (d === 1) goal.yaw += dt * .12; } else idleB = null;\n    if (FX) fxTick(ts);')
rep('const k = reduce ? 1 : 1 - Math.exp(-dt * 6.5);\n    const sig','const k = reduce ? 1 : 1 - Math.exp(-dt * (FX ? 4 : 6.5));\n    const sig')
rep('  const z3 = $("#z3d");','''  const z3 = $("#z3d");
  function reframe() { if (!on || !ok) return; lvKey = lvKey ? "~" : ""; if (scene === "dock" && DS.g) goal.dist = dockFrame().dist; sync(); }''')
rep('const lab3 = L("มุมมอง 3 มิติ", "3D view");','const lab3 = on ? L("มุมมอง 3 มิติ: เปิด", "3D view: on") : L("มุมมอง 3 มิติ: ปิด", "3D view: off");')
rep('function setOn(v) {\n    on = !!v && ok; try { localStorage.setItem("dbm-3d", on ? "1" : "0"); } catch (e) {}','function setOn(v, quiet) {\n    on = !!v && ok; if (!quiet) try { localStorage.setItem("dbm-3d", on ? "1" : "0"); } catch (e) {}')
rep('    if (on) toast(st.mol ?','    if (on && !quiet) toast(st.mol ?')
rep('addEventListener("resize", () => { if (on) { lvKey = ""; if (scene === "dock") { const g = dockFrame(); goal.dist = g.dist; } sync(); } });','addEventListener("resize", () => { if (on) reframe(); });')
rep('return { ok, live, sync,','return { ok, live, sync, reframe, fly, mark: m => { MARK = m || {}; dirty = true; kick(); },')
rep('    const o = pick(x, y); if (!o) return;\n    const d = depthOf(st);\n    if (d === 0','    const o = pick(x, y); if (!o || FILM.on) return;\n    const d = depthOf(st);\n    if (d === 0')
rep('    if (o && d === 0) setFocus(o);\n    if (!o) return showChip(null);','    if (o && d === 0) setFocus(o);\n    if (!o || d === 0) return showChip(null);')
rep('\nzoomTo(fig, homeBox(), true);\nrender();','\n'+open('holo.js').read()+'\nsyncSheet();\nzoomTo(fig, homeBox(), true);\nrender();')
rep('el.style.transform = `translate(${p[0].toFixed(1)}px, ${p[1].toFixed(1)}px) translate(-50%, -50%)`; });','const hw = el.offsetWidth / 2, lo = hw + (el.dataset.a === "drug" || el.dataset.a === "tgt" ? 8 : stage.classList.contains("nar") ? 34 : 120), x = Math.max(lo, Math.min(W - hw - 8, p[0])); el.style.transform = `translate(${x.toFixed(1)}px, ${p[1].toFixed(1)}px) translate(-50%, -50%)`; });')
rep('r = W / Ha;\n','Lm = narrow() || (depthOf(st) === 0 && W < 960) ? 0 : 112, r = (W - Lm) / Ha;\n')
rep('  return [x, y - T / s, w, h + (T + Bm) / s];','  return [x - Lm / s, y - T / s, w + Lm / s, h + (T + Bm) / s];')
rep('const shiftUp = (m, k) => { m = m.slice(); m[13] += k; return m; };','const side3 = () => scene === "dock" && W >= 560 ? 56 : 0;\n  const shiftUp = (m, k) => { m = m.slice(); m[13] += k; m[12] += side3() * 2 / H * Math.tan(FOV / 2) * cam.dist; return m; };')
rep('nx = (x / W) * 2 - 1, ny','nx = (x / W) * 2 - 1 - side3() * 2 / W, ny')
rep('Math.max(12, cx - half','Math.max(W >= 960 ? 118 : 12, cx - half')
rep('nm.back = { t: L(`ภาพรวมข้างใน`, `Whole inside view`) };','nm.back = { t: L("ข้างใน", "Inside") };')
rep('const molWas = st.mol;','const molWas = prev.mol;')
rep('const chemWas = st.chem;','const chemWas = prev.chem;')
# ---------- เสียงพากย์
import json,sys
sys.path.insert(0,'.')
from mech import mech
DD=json.load(open('texts.json'))['drugs']; CU=json.load(open('cues.json')); CU.update(json.load(open('cues_x.json')))
from mech_en import mech as mech_en
VD=json.dumps({'n':list(DD),'th':{'d':[mech(n,x) for n,x in DD.items()],'c':{k:v for k,v in CU.items()}},'en':{'d':[mech_en(n,x) for n,x in DD.items()],'c':{**json.load(open('cues_en.json')),**(json.load(open('cues_xe.json')) if os.path.exists('cues_xe.json') else {})}}},ensure_ascii=False,separators=(',',':'))
assert t.count('__VOICE__')==1; t=t.replace('__VOICE__',open('voice.js').read().replace('__VDATA__',VD))
rep('  if (!aha) { const c = E.querySelector(".stcap");','  if (VO.src !== "story") voMark();\n  if (!aha) { const c = E.querySelector(".stcap");')
rep('<button class="stx" id="stx"','${voBtn("stx")}<button class="stx" id="stx"')
rep('stepHL(x); }\n  updStory();\n}','stepHL(x); }\n  updStory(); voStory();\n}')
rep('  updStory();\n  if (last) return;','  updStory();\n  if (last) return voStory();')
rep('STORY.on = false; stage','STORY.on = false; clearTimeout(STT); if (VO.src === "story") voStop(); stage')
rep('    ${hide ? "" : `<div class="roles role">','    ${hide ? "" : lisBtn() + (mechOf(n) ? `<p class="mechline">${esc(mechOf(n))}</p>` : "")}\n    ${examBox(n)}\n    ${hide ? "" : `<div class="roles role">')
rep('          <button class="ibtn" id="menu"','          <button class="ibtn vo" id="votop" data-vo></button>\n          <button class="ibtn" id="menu"')
rep('      <div class="zc" id="zc"','      <button class="voask" id="voask" hidden><svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.4L12 18.6V5.4L7.4 9.5Z"/><path d="M15.2 9a4.2 4.2 0 0 1 0 6M17.8 6.4a8 8 0 0 1 0 11.2"/></svg><span>แตะเพื่อเปิดเสียง</span></button>\n      <div class="zc" id="zc"')
rep('  render();\n  const nd = depthOf(st), col','  render(); if (VO.primed) voNav(prev);\n  const nd = depthOf(st), col')
rep('  const zg = $("#zguess");','  voChrome();\n  const zg = $("#zguess");')
rep('        <button id="zguess"','        <button id="zrate"><svg viewBox="0 0 24 24"><path d="M4 16a8.5 8.5 0 1 1 16 0"/><path d="m12 15 4-5"/></svg></button>\n        <button id="zguess"')
rep('''    ${STORY.on ? "" : storyBox(n)}\n    ${e.c.length''','''    ${STORY.on || !known(n) ? "" : lisBtn() + (mechOf(n) ? `<p class="mechline">${esc(mechOf(n))}</p>` : "") + examBox(n)}\n    ${STORY.on ? "" : storyBox(n)}\n    ${e.c.length''')
rep('MB = [b.x - 14, b.y - 14, b.width + 28, b.height + 28];','{ const g = narrow() ? 46 : 20, mx = sc.sites.map(s => s.mk[0]), my = sc.sites.map(s => s.mk[1]), x0 = Math.min(b.x - 14, ...mx.map(v => v - g)), y0 = Math.min(b.y - 14, ...my.map(v => v - g)), x1 = Math.max(b.x + b.width + 14, ...mx.map(v => v + g)), y1 = Math.max(b.y + b.height + 14, ...my.map(v => v + g)); MB = [x0, y0, x1 - x0, y1 - y0]; }')
rep('ยา 320 ตัว 16 ระบบ','ยา 299 ตัว 16 ระบบ')
rep('320 drugs, 16 systems','299 drugs, 16 systems')
t=t.replace('el.textContent = 320','el.textContent = 299')
# ---------- โหมดสว่าง
rep('document.documentElement.classList.add("rm")})()','document.documentElement.classList.add("rm");try{if(localStorage.getItem("dbm-theme")==="light")document.documentElement.classList.add("light")}catch(e){}})()')
rep('        <div class="lang" role="group" aria-label="ภาษา">','        <div class="lang" id="ztheme" role="group"><button data-theme-set="dark">มืด</button><button data-theme-set="light">สว่าง</button></div>\n        <div class="lang" role="group" aria-label="ภาษา">')
rep('  voChrome();\n','  voChrome(); themeChrome();\n')
rep('gl.uniform1f(U.uHolo, 1);','gl.uniform1f(U.uHolo, COL.dark ? 1 : 0);')
rep('gl.uniform1f(U.uBand, still ||','gl.uniform1f(U.uBand, still || !COL.dark ||')
assert t.count('gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ZERO, gl.ONE);')==2
t=t.replace('gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ZERO, gl.ONE);','if (COL.dark) gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ZERO, gl.ONE);   // light adds up only on a dark ground')
rep('w = [1, 1, 1], N = 16;','w = COL.dark ? [1, 1, 1] : mix3(c, [0, 0, 0], .35), N = 16;')
rep('return { ok, live, sync,','return { ok, live, theme: () => { readCols(); lvKey = ""; DS.key = ""; dirty = true; kick(); }, sync,')

rep('document.querySelector(".lang").addEventListener','document.getElementById("l-th").parentNode.addEventListener')
# ---------- เอาจุดกลาง · ที่คั่นคำออกทั้งแอป (ผู้ใช้บอกว่าสับสน)
SP=[('.toUpperCase()} · ${BYSYS','.toUpperCase()} ${BYSYS'),('${esc(n)} · ${esc(verb)}','${esc(n)} ${esc(verb)}'),('} · ${STORY.i + 1}/','} ${STORY.i + 1}/'),('ยังไม่ใช่ · ','ยังไม่ใช่ '),('} · ${L("คลิก','} ${L("คลิก'),('} · ${s.id === st.site','} ${s.id === st.site'),
 ('MOLECULAR VIEW")} · ${','MOLECULAR VIEW")}: ${'),('อีกบทบาท · ','อีกบทบาท: '),('"Also · ','"Also: '),('DRUG CITY · ยา 13','DRUG CITY ส่วนยา 13'),('ลากเพื่อหมุน · แตะ','ลากเพื่อหมุน แตะ'),('3 มิติ · ลาก','3 มิติ ลาก'),('หมู่ฟังก์ชัน · แตะ','หมู่ฟังก์ชัน แตะ'),(' · TPSA',' TPSA'),('${srcTxt} · ${L(','${srcTxt} ${L('),('ของ DRUG CITY · คำ','ของ DRUG CITY คำ'),
 ('ถึงระดับอะตอม · ','ถึงระดับอะตอม '),('ระดับอะตอม · โครงสร้างโมเลกุล','โครงสร้างระดับอะตอม'),('${siteName(s.id)} · ','${siteName(s.id)}: '),('(L(" · มี','(L(" มี'),
 ('หลอดเลือด (edema','หลอดเลือด (edema')]
for a_,b_ in SP: t=t.replace(a_,b_)
t=re.sub(r'("tip":"[^"]*")',lambda m:m[1].replace(' · ','; '),t)
t=t.replace(' · ',', ')
t=re.sub(r'^<title>.*?</title>\n','',t)
head='''<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>แผนที่ยาในร่างกาย</title>
<meta name="claude:search" content="แผนที่ยาในร่างกาย (Drug Body Map): an interactive hologram-style 3D human body for pharmacy students, in Thai and English. Tap an organ to dive through six levels down to a drug's atoms, guess where and how each of 299 drugs works before the answer is shown, listen to a recorded Thai or English voice explain it, and watch a drug travel from the mouth or needle to its target. Dark screen with a glowing glass body, anatomy and pharmacology explorer, quiz and mechanism animations.">
'''
i=t.index('</style>\n\n<div class="wrap">')+len('</style>\n')
import sys
t=head+t[:i]+'</head>\n<body>'+t[i:]+'</body>\n</html>\n'
t=t.replace('__VER__',sys.argv[1] if len(sys.argv)>1 else '26 ธ.ค.')
open('drug-body-map.html','w').write(t)
