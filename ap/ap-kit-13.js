/* A&P chapter kit v12 (+ ▶ animation topics) (+ หัวข้อนี้บอกอะไร · ★ สรุปกันตาย) (Bio 07–13 layout): builds hero + mode bar + Explore / Tutor views from window.CH.
   Exam is mounted separately by exam-kit (XK.mount on #examView). */
(function(){
"use strict";
const C=window.CH;if(!C)return;
const VER="V.25 ธ.ค. 20:50";
const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
const ls={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const SRCF={c01:"Introduction to human anatomy & physiology",c02:"Introduction to human anatomy & physiology",c03:"Introduction to human anatomy & physiology",c04:"Introduction to human anatomy & physiology",c05:"Introduction to human anatomy & physiology",c06:"Physiology of Nerve Cells and Synapses",c07:"Physiology of Nerve Cells and Synapses",c08:"Anatomy of the Nervous System",c09:"Cerebral circulation · BBB · Ventricular system"};
const SRC_FILE=SRCF[C.id]||"";window.SRC_FILE=SRC_FILE;
const hasF=s=>Object.values(SRCF).some(f=>String(s).includes(f));
(C.lessons||[]).forEach(l=>{if(l.s&&!hasF(l.s))l.s=l.s+" · "+SRC_FILE;});
C.accent=({"c01": "#B0412D", "c02": "#A85A1B", "c03": "#86660F", "c04": "#5A7A2A", "c05": "#327566", "c06": "#2B5A9A", "c07": "#6748AE", "c08": "#894587", "c09": "#A83A5E"})[C.id]||"#2B5A9A";document.documentElement.style.setProperty("--a",C.accent);

const wrap=document.createElement("div");wrap.className="wrap";
wrap.innerHTML=`
<header class="hero"><span class="ver" aria-label="เวอร์ชัน">${VER}</span>
  <p class="eyebrow">Anatomy &amp; Physiology · บท ${C.no}</p>
  <h1>${C.title}</h1><p class="sub">${C.sub||""}</p>
  <p class="srcline">ที่มา: ไฟล์ <b>${SRC_FILE}</b> · เลขสไลด์ = เลขหน้าในไฟล์ PDF</p>
  <p class="keyline"><label class="mswitch"><input type="checkbox" id="motionOn" checked>Motion ภาพเคลื่อนไหว</label></p></header>
<div class="rmnote" id="rmNote" hidden><span><b>ภาพเคลื่อนไหวถูกปิดอยู่</b> เพราะอุปกรณ์นี้ตั้งค่า “ลดการเคลื่อนไหว” (Reduce Motion) ไว้</span><button class="btn pri" type="button" id="rmOn">เปิดภาพเคลื่อนไหว</button></div>
<nav class="tabs" aria-label="เมนู"><div class="modebar" role="tablist" aria-label="โหมด">
  <button type="button" role="tab" data-mode-go="lab" aria-selected="false">Explore</button>
  <button type="button" role="tab" data-mode-go="tutor" aria-selected="false">Tutor</button>
  <button type="button" role="tab" data-mode-go="exam" aria-selected="false">Exam</button></div>
  <div class="subnav" id="labNav" role="tablist" aria-label="หัวข้อใน Explore"></div></nav>
<main>
  <section id="labView" class="lab" data-v="lab"></section>
  <section id="tutorView" data-v="tutor" hidden></section>
  <section id="examView" data-v="exam" hidden></section>
</main>
<p class="foot">อ้างอิงเนื้อหา: ไฟล์ ${SRC_FILE} · Anatomy &amp; Physiology บท ${C.no} · คณะเภสัชศาสตร์ มหาวิทยาลัยสยาม</p>`;
document.body.prepend(wrap);
const K="ap-"+C.id+"-";
const IXCSS=`
.ix{--ixa:var(--ix,#7a5);display:grid;gap:0;margin:12px 0 18px;border:1px solid color-mix(in srgb,var(--ixa) 28%,transparent);border-left:4px solid var(--ixa);border-radius:14px;background:color-mix(in srgb,var(--ixa) 5%,transparent);overflow:hidden;text-align:left;line-height:1.6}
.ix *{box-sizing:border-box}
.ix-r{display:grid;grid-template-columns:120px minmax(0,1fr);gap:12px;align-items:baseline;padding:10px 16px;border-top:1px solid color-mix(in srgb,var(--ixa) 14%,transparent)}
.ix-r:first-child{border-top:0}
.ix-k{font-size:13px;font-weight:700;letter-spacing:.01em;color:color-mix(in srgb,var(--ixa) 85%,#000)}
.ix-t{margin:0;font-size:15.5px;overflow-wrap:anywhere}
.ix-r.goal .ix-t{font-weight:600}
@media (max-width:560px){.ix-r{grid-template-columns:1fr;gap:2px;padding:9px 13px}.ix-t{font-size:15px}}
`;

/* ---------- Motion ---------- */
const RMQ=window.matchMedia?matchMedia("(prefers-reduced-motion: reduce)").matches:false;
let MOTION=ls.get("ap-motion");MOTION=MOTION==null?!RMQ:MOTION==="1";
const motionBox=$("#motionOn"),rmNote=$("#rmNote");
function applyMotion(){document.documentElement.classList.toggle("calm",!MOTION);$$("svg").forEach(s=>{try{MOTION?s.unpauseAnimations():s.pauseAnimations();}catch(e){}});}
function setMotion(v){MOTION=v;ls.set("ap-motion",v?"1":"0");motionBox.checked=v;rmNote.hidden=v||!RMQ;applyMotion();}
motionBox.checked=MOTION;motionBox.onchange=()=>setMotion(motionBox.checked);
rmNote.hidden=MOTION||!RMQ;$("#rmOn").onclick=()=>setMotion(true);
applyMotion();

/* ---------- modes ---------- */
const tabsEl=$(".tabs"),labNav=$("#labNav");
function mode(m){
  if(document.body.classList.contains("xk-lock"))return;
  $$(".modebar [data-mode-go]").forEach(b=>b.setAttribute("aria-selected",String(b.dataset.modeGo===m)));
  $$("main>section").forEach(s=>s.hidden=s.dataset.v!==m);
  ls.set(K+"mode",m);
  if(m==="lab"&&!labDone){labDone=true;try{C.lab&&C.lab($("#labView"))}catch(e){console.error(e)}buildTopics();applyMotion();}
  labNav.hidden=m!=="lab"||!topics.length;tabsEl.classList.toggle("nolab",m!=="lab");
}
let labDone=false;
$$(".modebar [data-mode-go]").forEach(b=>b.addEventListener("click",()=>{const was=b.getAttribute("aria-selected")==="true";mode(b.dataset.modeGo);if(!was)scrollTo({top:0});}));

/* ---------- Explore: one topic at a time ---------- */
let topics=[],tcur0=0;
function buildTopics(){
  const lv=$("#labView"),head=$(".lab-h",lv);
  let cxc=null;
  if(window.CX&&window.CXD&&window.CXD[C.id]){cxc=document.createElement("div");cxc.className="card cxcard";lv.appendChild(cxc);
    try{CX.render(cxc,window.CXD[C.id],{accent:C.accent,c:C.id,href:id=>"#"+id});}catch(e){console.error(e);cxc.remove();cxc=null;}
    if(cxc)cxc.addEventListener("click",e=>{const a=e.target.closest("a[href^='#t']");if(!a)return;e.preventDefault();const i=+a.getAttribute("href").slice(2);if(!(i>=0&&i<L.length))return;
      cur=i;si=0;pi=0;ans={};ls.set(K+"les",cur);renderTutor();mode("tutor");scrollTo({top:0});});}
  let crc=null;
  if(window.CRAM&&window.CRD&&window.CRD[C.id]){crc=document.createElement("div");crc.className="card crcard";lv.appendChild(crc);
    try{CRAM.render(crc,window.CRD[C.id],{accent:C.accent,key:"ap-kt3-"+C.id});}catch(e){console.error(e);crc.remove();crc=null;}}
  /* ▶ animation topics go first */
  const ANC=[];
  if(window.ANIM&&window.ANS&&window.ANS[C.id]){const first=$(":scope>.card",lv);
    window.ANS[C.id].forEach((sc,k)=>{const c=document.createElement("div");c.className="card ancard";c.dataset.t=sc.t;c.innerHTML=`<h3>${esc(sc.t)}</h3><p class="muted" style="margin:-4px 0 0;font-size:13px">${esc(sc.s||"")}</p>`;
      if(sc.ix){c.dataset.ix="1";const el=document.createElement("div");el.className="ix";el.setAttribute("role","note");el.style.setProperty("--ix",C.accent);el.innerHTML=`<div class="ix-r goal"><span class="ix-k">หัวข้อนี้บอกอะไร</span><p class="ix-t">${esc(sc.ix[0])}</p></div><div class="ix-r"><span class="ix-k">นึกภาพแบบนี้</span><p class="ix-t">${esc(sc.ix[1])}</p></div>${sc.ix[2]?`<div class="ix-r"><span class="ix-k">เชื่อมกับ</span><p class="ix-t">${esc(sc.ix[2])}</p></div>`:""}`;c.appendChild(el);}
      lv.insertBefore(c,first||cxc||crc||null);
      try{c._an=ANIM.mount(c,sc,{accent:C.accent,motion:()=>MOTION,c:C.id,ask:(((window.RQ||{}).anim||{})[C.id]||[])[(window.ANS[C.id]||[]).indexOf(sc)]});}catch(e){console.error(e);}
      ANC.push(c);});}
  topics=$$(":scope>.card",lv);if(!topics.length)return;
  /* renumber card titles to match the chips */
  topics.forEach((c,i)=>{if(c===cxc||c===crc)return;const h=$(":scope>h3",c);if(!h)return;const m=h.textContent.match(/^\s*\d+\s*·\s*/);
    if(m){const tn=[...h.childNodes].find(n=>n.nodeType===3&&/^\s*\d+\s*·/.test(n.nodeValue));if(tn)tn.nodeValue=tn.nodeValue.replace(/^\s*\d+\s*·\s*/,(i+1)+" · ");}
    else if(c.classList.contains("ancard"))h.textContent=(i+1)+" · "+h.textContent;});
  /* หัวข้อนี้บอกอะไร */
  const IX=window.IXD&&window.IXD[C.id];
  if(IX){if(!document.getElementById("ix-css")){const st=document.createElement("style");st.id="ix-css";st.textContent=IXCSS;document.head.appendChild(st);}
    topics.filter(c=>!ANC.includes(c)).forEach((c,i)=>{const d=IX[i];if(!d||c===cxc||c===crc||$(".ix",c))return;const el=document.createElement("div");el.className="ix";el.setAttribute("role","note");el.style.setProperty("--ix",C.accent);
      el.innerHTML=`<div class="ix-r goal"><span class="ix-k">หัวข้อนี้บอกอะไร</span><p class="ix-t">${esc(d[0])}</p></div><div class="ix-r"><span class="ix-k">นึกภาพแบบนี้</span><p class="ix-t">${esc(d[1])}</p></div>${d[2]?`<div class="ix-r"><span class="ix-k">เชื่อมกับ</span><p class="ix-t">${esc(d[2])}</p></div>`:""}`;
      const h=$(":scope>h3",c)||$(":scope>h2",c);if(h)h.insertAdjacentElement("afterend",el);else c.insertBefore(el,c.firstChild);});}
  const hname=head?($("h2",head)||head).textContent.replace(/^ลองเล่น[:：]\s*/,"").trim():"";
  const names=topics.map((c,i)=>{const h=$("h3,h2",c);let t=h?h.textContent.replace(/^\s*\d+\s*[·.]\s*/,"").trim():"";if(!t)t=i===ANC.length&&hname?hname:"หัวข้อ "+(i+1);if(c.classList.contains("ancard"))t="▶ "+c.dataset.t;if(c===cxc)t="It all connected";if(c===crc)t="สรุปกันตาย";return t;});
  labNav.innerHTML=names.map((t,i)=>`<button type="button" class="chip" role="tab" data-t="${i}" aria-selected="false"><b>${topics[i]===cxc?"∞":topics[i]===crc?"★":i+1}</b>${esc(t)}</button>`).join("");
  if(window.RCS){const GT=RCS.F("gate",C.id);topics.forEach((c,i)=>{if(c===cxc||c===crc||!GT[i])return;const w=document.createElement("div");c.appendChild(w);const pv=[];for(let k=0;k<i;k++)pv.push(...(GT[k]||[]));RCS.gate(w,GT[i],pv.filter(s=>!GT[i].includes(s)),{c:C.id,accent:C.accent});});}
  const pg=document.createElement("div");pg.className="lpager";lv.appendChild(pg);
  function show(i,scroll){
    tcur0=Math.max(0,Math.min(topics.length-1,i));ls.set(K+"topic",tcur0);
    topics.forEach((c,k)=>{c.hidden=k!==tcur0;if(c.hidden&&c._an)c._an.stop();});
    $$(".chip",labNav).forEach((b,k)=>b.setAttribute("aria-selected",String(k===tcur0)));
    const cb=$$(".chip",labNav)[tcur0];if(cb)labNav.scrollTo({left:cb.offsetLeft-labNav.clientWidth/2+cb.offsetWidth/2,behavior:"smooth"});
    pg.innerHTML=`${tcur0>0?`<button type="button" class="btn" data-g="-1">← <span>${esc(names[tcur0-1])}</span></button>`:"<span></span>"}${tcur0<topics.length-1?`<button type="button" class="btn pri" data-g="1"><span>${esc(names[tcur0+1])}</span> →</button>`:`<button type="button" class="btn pri" data-go="tutor">ไปเรียน Tutor →</button>`}`;
    if(scroll)scrollTo({top:0});
    window.dispatchEvent(new Event("resize"));
  }
  labNav.onclick=e=>{const b=e.target.closest("[data-t]");if(b)show(+b.dataset.t,true);};
  pg.onclick=e=>{const b=e.target.closest("[data-g],[data-go]");if(!b)return;const g=topics[tcur0].querySelector("[data-gate]");if(g&&!g.dataset.done&&!g.dataset.w&&b.dataset.g!=="-1"){g.dataset.w="1";g.scrollIntoView({block:"center",behavior:"smooth"});b.innerHTML="<span>ข้ามด่านนี้</span> →";return;}if(b.dataset.go){mode("tutor");scrollTo({top:0});}else show(tcur0+ +b.dataset.g,true);};
  show(+(ls.get(K+"topic")||0)||0,false);
}

/* ---------- Tutor: home + step player ---------- */
const L=C.lessons||[];
let done={};try{done=JSON.parse(ls.get(K+"done")||"{}")}catch(e){}
let cur=ls.get(K+"les");cur=cur==null||cur==="home"?null:Math.min(+cur||0,Math.max(0,L.length-1));
let si=0,ans={};
const tv=$("#tutorView");
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const slideOf=l=>l.s?String(l.s).split(" · ")[0]:"";
const NQ=l=>(l.q&&l.q.length)||0,stepsOf=l=>2+NQ(l);   // เนื้อหา (นึกทีละจุด) · คำถาม · เล่ากลับ
let pi=0;
function saveDone(){ls.set(K+"done",JSON.stringify(done));}
function renderTutor(){
  const total=L.filter((_,i)=>done[i]).length;
  tv.innerHTML=`<p class="tlede">ผ่านแล้ว ${total} / ${L.length} บทย่อย</p>
  <div class="tlayout"><aside class="index" aria-label="สารบัญ">
    <button type="button" data-k="home"${cur===null?' aria-current="true"':""}><span class="dot home">⌂</span><span><span class="ti">หน้าแรก Tutor</span><span class="ts">ภาพรวมและวิธีเรียน</span></span></button>
    <h4>บท ${C.no} · ${C.title}</h4>
    ${L.map((l,i)=>`<button type="button" data-k="${i}"${cur===i?' aria-current="true"':""}><span class="dot ${done[i]?"done":""}">${done[i]?"✓":""}</span><span><span class="ti">${i+1}. ${l.t}${l.star&&l.star.length?" ⭐":""}</span><span class="ts">${esc(slideOf(l))}</span></span></button>`).join("")}
  </aside><div id="tMain"></div></div>`;
  $("aside.index",tv).onclick=e=>{const b=e.target.closest("[data-k]");if(!b)return;cur=b.dataset.k==="home"?null:+b.dataset.k;si=0;pi=0;ans={};ls.set(K+"les",cur==null?"home":cur);renderTutor();topOf();};
  if(cur===null)renderHome();else renderStep();
  const ac=$("aside.index [aria-current]",tv);if(ac&&getComputedStyle($("aside.index",tv)).display==="flex")$("aside.index",tv).scrollLeft=ac.offsetLeft-12;
}
function topOf(){const r=tv.getBoundingClientRect();if(r.top<0)scrollTo({top:scrollY+r.top-90});}
function renderHome(){
  const nx=L.findIndex((_,i)=>!done[i]),any=Object.keys(done).length;
  $("#tMain").innerHTML=`<div class="player"><div class="phead"><span class="k">เริ่มที่นี่</span><h3>ติวเตอร์ ${C.title}</h3></div><div class="pbody">
    <div class="tutorline"><div class="av" aria-hidden="true">✦</div><div class="bubble"><p>สวัสดีครับ ผมจะพาเรียน บท ${C.no} ทีละบทย่อย ผมจะซ่อนคำสำคัญไว้ให้นึกก่อนทุกจุด แล้วปิดท้ายด้วยการให้คุณเล่ากลับ${C.sub?` · หัวข้อ: ${C.sub}`:""}</p></div></div>
    <div class="row"><button class="btn pri" type="button" id="tStart">${nx<0?"ทบทวนตั้งแต่บทย่อยแรก":"เริ่ม "+(nx+1)+". "+L[nx].t} →</button>${any?`<button class="btn" type="button" id="tReset">ล้างความคืบหน้า</button>`:""}</div>
    <div class="chcards">${L.map((l,i)=>`<button type="button" data-c="${i}"><span class="n">${i+1}</span><b>${l.t}${l.star&&l.star.length?" ⭐":""}</b><span class="small muted">${done[i]?"ผ่านแล้ว":esc(slideOf(l))}</span><span class="bar"><i style="width:${done[i]?100:0}%"></i></span></button>`).join("")}</div>
  </div></div>`;
  $("#tStart").onclick=()=>{cur=nx<0?0:nx;si=0;pi=0;ans={};ls.set(K+"les",cur);renderTutor();topOf();};
  const r=$("#tReset");if(r)r.onclick=()=>{done={};saveDone();renderTutor();};
  $(".chcards",tv).onclick=e=>{const b=e.target.closest("[data-c]");if(!b)return;cur=+b.dataset.c;si=0;pi=0;ans={};ls.set(K+"les",cur);renderTutor();topOf();};
}
function renderStep(){
  const l=L[cur],n=stepsOf(l);si=Math.min(si,n-1);
  let body="";
  const P=l.pts||[],free=done[cur];
  if(si===0){
    const full=pi>=P.length;
    body=`<p class="meta">${esc(l.s||"")}</p>${l.fig?`<div class="fig">${l.fig}</div>`:""}<p class="muted" style="font-size:14.5px;margin:0">${full?"ครบทุกจุดแล้ว":`จุดที่ ${Math.min(pi+1,P.length)}/${P.length} · นึกคำที่ซ่อนไว้ก่อน แล้วค่อยเปิด`}</p><ul class="pts">${P.slice(0,pi+1).map((p,i)=>`<li data-p="${i}">${p}</li>`).join("")}</ul>
    <div class="rc" id="tAsk"></div>
    ${full&&l.an?`<div class="ana"><span class="ic" aria-hidden="true">💡</span><div><b>${l.an.t||"จำง่าย ๆ"}</b>${l.an.b}</div></div>`:""}
    ${full&&l.star&&l.star.length?`<div class="tip"><b>⭐ จุดที่อาจารย์บอกว่าออกสอบ</b><ul>${l.star.map(x=>`<li>${x}</li>`).join("")}</ul></div>`:""}`;
  }else if(si===n-1){
    body=`<div id="tTell"></div>`;
  }else{
    const qi=si-1,q=l.q[qi];
    if(!ans[qi])ans[qi]={ord:shuffle(q.o.map((_,k)=>k)),pick:null};
    const A=ans[qi];
    body=`<div class="tutorline"><div class="av" aria-hidden="true">?</div><div class="bubble"><b>เช็กความเข้าใจ ${qi+1}/${l.q.length}</b><p>${q.q}</p></div></div>
    <div class="opts">${A.ord.map((k,j)=>`<button type="button" data-o="${k}"${A.pick!=null?" disabled":""} class="${A.pick!=null?(k===q.a?"ok":k===A.pick?"ng":""):""}"><span class="L">${"กขคง"[j]||j+1}</span><span>${q.o[k]}</span></button>`).join("")}${A.pick==null?`<button type="button" data-o="-1" style="border-style:dashed"><span class="L">?</span><span>ไม่แน่ใจ ขอดูเฉลย</span></button>`:""}</div>
    ${A.pick!=null?`<div class="why">${A.pick===q.a?"<b style='color:var(--ok)'>ถูกต้อง</b> · ": (A.pick<0?"<b>เก็บไว้ถามอีกพรุ่งนี้</b> · ":"<b style='color:var(--bad)'>ยังไม่ใช่ เก็บไว้ถามอีกพรุ่งนี้</b> · ")}${q.e}</div>`:""}`;
  }
  const last=si===n-1;
  $("#tMain").innerHTML=`<div class="player"><div class="phead"><span class="k">บทย่อย ${cur+1} · ขั้น ${si+1}/${n}</span><h3>${l.t}</h3><div class="pbar"><i style="width:${(si+1)/n*100}%"></i></div></div>
  <div class="pbody">${body}</div>
  <div class="pfoot"><button class="btn" type="button" id="tPrev"${si===0&&cur===0?" disabled":""}>← ย้อน</button><button class="btn pri" type="button" id="tNext">${last?(cur===L.length-1?"ไปทำข้อสอบ →":"บทย่อยถัดไป →"):"ถัดไป →"}</button></div></div>`;
  if(si===0){const box=$("#tAsk"),li=$$(".pts li[data-p]",tv),cu=li[pi];
    if(pi>=P.length)box.remove();
    else{const nc=RC.cloze(cu),fwd=r=>{if(r&&nc)RC.put({q:RC.strip(P[pi].replace(/<b>.*?<\/b>/g,"____")),a:P[pi],c:C.id,s:l.s},r);pi++;renderStep();const x=$$(".pts li[data-p]",tv)[pi];if(x)x.scrollIntoView({block:"nearest",behavior:"smooth"});};
      const btn=h=>{box.innerHTML=`<div class="rc-b">${h}</div>`;},grade=()=>{btn(`<button type="button" class="pri" data-r="ok">นึกออก</button><button type="button" data-r="no">ยังนึกไม่ออก</button>`);$$("[data-r]",box).forEach(b=>b.onclick=()=>fwd(b.dataset.r));};
      const all=free?`<button type="button" data-all>เปิดทั้งหมด</button>`:"";
      if(!nc){btn(`<button type="button" class="pri" data-x>จุดต่อไป</button>`+all);box.querySelector("[data-x]").onclick=()=>fwd();}
      else{btn(`<button type="button" class="pri" data-x>เปิดคำที่ซ่อน</button>`+all);box.querySelector("[data-x]").onclick=()=>{RC.openAll(cu);grade();};
        cu.addEventListener("rcz",()=>{if(!cu.querySelector(".rcz:not(.open)"))grade();});}
      const al=box.querySelector("[data-all]");if(al)al.onclick=()=>{pi=P.length;renderStep();};}
    $("#tNext").disabled=pi<P.length&&!free;}
  if(si===n-1&&si>0)RC.tell($("#tTell"),{t:l.t,pts:P,c:C.id,s:l.s});
  $$(".opts button",tv).forEach(b=>b.onclick=()=>{const qi=si-1;ans[qi].pick=+b.dataset.o;{const q=l.q[qi],ok=ans[qi].pick===q.a;RC.put({q:q.q,o:[q.o[q.a],...q.o.filter((_,z)=>z!==q.a)],e:q.e,c:C.id,s:l.s},ok?"ok":ans[qi].pick<0?"skip":"no");}if(Object.keys(ans).length>=l.q.length&&Object.values(ans).every(a=>a.pick!=null)){done[cur]=1;saveDone();}renderTutor();});
  $("#tPrev").onclick=()=>{if(si>0)si--;else if(cur>0){cur--;si=0;pi=0;ans={};ls.set(K+"les",cur);}renderTutor();topOf();};
  $("#tNext").onclick=()=>{if(!last){si++;renderTutor();topOf();return;}
    if(!(l.q&&l.q.length)){done[cur]=1;saveDone();}
    if(cur<L.length-1){cur++;si=0;pi=0;ans={};ls.set(K+"les",cur);renderTutor();topOf();}else{renderTutor();mode("exam");scrollTo({top:0});}};
  if(window.HLK_RUN)window.HLK_RUN($("#tMain"));
}
if(L.length)renderTutor();

/* ---------- small helpers for chapter labs ---------- */
window.AP={$,$$,esc,shuffle,
  steps(host,list,draw){ /* list:[{t,b}] ; draw(i) updates the picture */
    let i=0;
    const say=document.createElement("div");say.className="say";say.setAttribute("aria-live","polite");say.innerHTML="<b></b><span></span>";
    const ctl=document.createElement("div");ctl.className="row";ctl.style.marginTop="10px";
    ctl.innerHTML=`<button type="button" class="btn" data-p>← ย้อน</button><div class="steps">${list.map((_,k)=>`<button type="button" data-k="${k}" aria-label="ขั้น ${k+1}">${k+1}</button>`).join("")}</div><button type="button" class="btn pri" data-n>ถัดไป →</button>`;
    say.style.marginTop="12px";host.appendChild(say);host.appendChild(ctl);
    const sb=$$(".steps button",ctl);
    const go=k=>{i=Math.max(0,Math.min(list.length-1,k));say.querySelector("b").innerHTML=list[i].t;say.querySelector("span").innerHTML=list[i].b;if(i&&!go["s"+i]&&window.RC){go["s"+i]=1;RC.cloze(say.querySelector("span"));}sb.forEach((b,j)=>b.setAttribute("aria-current",String(j===i)));draw(i);};
    ctl.querySelector("[data-p]").onclick=()=>go(i-1);ctl.querySelector("[data-n]").onclick=()=>go(i+1>=list.length?0:i+1);
    sb.forEach(b=>b.onclick=()=>go(+b.dataset.k));go(0);return go;
  },
  classify(host,items,cats,note){ /* items:[{t,k,e}] cats:[{k,l}] — tap a category per item, instant check */
    const box=document.createElement("div");box.className="clsf";box.style.cssText="display:grid;gap:8px";
    let score=0,ans=0;
    box.innerHTML=`<p class="muted" style="font-size:14.5px">${note||"เลือกหมวดให้แต่ละข้อ"} · <b data-sc>0/${items.length}</b></p>`+shuffle(items.map((it,i)=>({it,i}))).map(({it,i})=>`<div class="cq" data-i="${i}" style="padding:10px 12px"><p class="q" style="font-weight:500">${it.t}</p><div class="row" style="gap:6px">${cats.map(c=>`<button type="button" class="btn" style="min-height:38px;padding:6px 12px;font-size:14.5px" data-c="${c.k}">${c.l}</button>`).join("")}</div><p class="ex" hidden></p></div>`).join("");
    host.appendChild(box);
    $$(".cq",box).forEach((row)=>{const it=items[+row.dataset.i];
      $$("button",row).forEach(b=>b.onclick=()=>{if(row.dataset.d)return;row.dataset.d=1;ans++;const ok=b.dataset.c===it.k;if(ok)score++;
        $$("button",row).forEach(x=>{x.disabled=true;if(x.dataset.c===it.k){x.style.borderColor="var(--ok)";x.style.background="var(--ok-soft)"}else if(x===b){x.style.borderColor="var(--bad)";x.style.background="var(--bad-soft)"}});
        const ex=$(".ex",row);if(it.e){ex.hidden=false;ex.innerHTML=it.e;}
        $("[data-sc]",box).textContent=score+"/"+items.length;});});
    return box;
  },
  seg(host,opts,on){ /* opts:[{k,l}] */
    const s=document.createElement("div");s.className="seg";s.setAttribute("role","group");
    s.innerHTML=opts.map((o,i)=>`<button type="button" data-k="${o.k}" aria-pressed="${i===0}">${o.l}</button>`).join("");
    host.appendChild(s);
    $$("button",s).forEach(b=>b.onclick=()=>{$$("button",s).forEach(x=>x.setAttribute("aria-pressed",String(x===b)));on(b.dataset.k);});
    on(opts[0].k);return s;
  }
};
/* initial mode */
const m0=ls.get(K+"mode");
mode(["lab","tutor","exam"].includes(m0)?m0:"lab");
})();
