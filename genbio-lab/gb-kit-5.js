/* A&P chapter kit v10 (Bio 07–13 layout): builds hero + mode bar + Explore / Tutor views from window.CH.
   Exam is mounted separately by exam-kit (XK.mount on #examView). */
(function(){
"use strict";
const C=window.CH;if(!C)return;
const VER="V.9 ธ.ค. 16:10";
const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
const ls={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const SRCF={c01:"01_กล้องจุลทรรศน์ 69",c04:"บท04 การแพร่และออสโมซิส 69",c05:"บทที่05 เอนไซม์ 69",c06:"บทที่06 การสังเคราะห์แสงของพืช 69",c07:"บทที่07 การหายใจของเซลล์ 69",c08:"บทที่08 สารพันธุกรรม 69"};
const SRC_FILE=SRCF[C.id]||"";window.SRC_FILE=SRC_FILE;
const hasF=s=>Object.values(SRCF).some(f=>String(s).includes(f));
(C.lessons||[]).forEach(l=>{if(l.s&&!hasF(l.s))l.s=l.s+" · "+SRC_FILE;});
C.accent=({c01:"#8B4A2B",c04:"#2C6E8A",c05:"#A0461F",c06:"#3F7A2A",c07:"#9B3B52",c08:"#5E4BA3"})[C.id]||C.accent||"#8B4A2B";document.documentElement.style.setProperty("--a",C.accent);

const wrap=document.createElement("div");wrap.className="wrap";
wrap.innerHTML=`
<header class="hero"><span class="ver" aria-label="เวอร์ชัน">${VER}</span>
  <p class="eyebrow">General Biology Lab · บท ${C.no}</p>
  <h1>${C.title}</h1><p class="sub">${C.sub||""}</p>
  <p class="srcline">ที่มา: ไฟล์ <b>${SRC_FILE}</b> · เลขหน้า = เลขหน้าในคู่มือ</p>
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
<p class="foot">อ้างอิงเนื้อหา: ไฟล์ ${SRC_FILE} · เอกสารประกอบการสอนวิชาปฏิบัติการชีววิทยาทั่วไป บท ${C.no}</p>`;
document.body.prepend(wrap);
const K="gbl-"+C.id+"-";

/* ---------- Motion ---------- */
const RMQ=window.matchMedia?matchMedia("(prefers-reduced-motion: reduce)").matches:false;
let MOTION=ls.get("gbl-motion");MOTION=MOTION==null?!RMQ:MOTION==="1";
const motionBox=$("#motionOn"),rmNote=$("#rmNote");
function applyMotion(){document.documentElement.classList.toggle("calm",!MOTION);$$("svg").forEach(s=>{try{MOTION?s.unpauseAnimations():s.pauseAnimations();}catch(e){}});}
function setMotion(v){MOTION=v;ls.set("gbl-motion",v?"1":"0");motionBox.checked=v;rmNote.hidden=v||!RMQ;applyMotion();}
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

/* ---------- Explore: สรุปกันตาย (KT data) ---------- */
function renderKT(el,D){
  if(!document.getElementById("ktcss")){const st=document.createElement("style");st.id="ktcss";st.textContent=`
.ktcard .kt-s{color:var(--muted);font-size:14px;margin:0 0 12px}
.ktcard .kt-bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:6px}
.ktcard .kt-n{margin-left:auto;font-size:14px;color:var(--muted)}
.ktcard .kt-g{font-size:15px;color:var(--a);margin:16px 0 6px;padding-bottom:4px;border-bottom:1px solid var(--line)}
.ktcard .kt-l{list-style:none;margin:0;padding:0}
.ktcard .kt-i{display:flex;gap:10px;align-items:flex-start;padding:9px 0;border-bottom:1px dashed var(--line)}
.ktcard .kt-i:last-child{border-bottom:0}
.ktcard .kt-t{flex:1;min-width:0;line-height:1.55}
.ktcard .kt-q{display:block;font-size:15px}
.ktcard .kt-a{display:block;font-size:15px;color:var(--ink)}
.ktcard .kt-a b{color:var(--a)}
.ktcard .kt-p{display:block;font-size:12px;color:var(--muted);margin-top:2px}
.ktcard .kt-c{flex:none;width:40px;height:40px;border-radius:50%;border:1.5px solid var(--line);background:var(--surface);color:var(--muted);font-size:17px;cursor:pointer}
.ktcard .kt-i.ok .kt-c{background:var(--ok);border-color:var(--ok);color:#fff}
.ktcard .kt-i.ok .kt-q{color:var(--muted)}
.ktcard.hide .kt-t{cursor:pointer}
.ktcard .kt-ph{display:none}
.ktcard.hide .kt-i:not(.open) .kt-a{display:none}
.ktcard.hide .kt-i:not(.open) .kt-ph{display:block;margin-top:4px;padding:6px 10px;border-radius:8px;background:var(--sunk);color:var(--muted);font-size:13px}
`;document.head.appendChild(st);}
  const key=K+"kt";let ok={};try{ok=JSON.parse(ls.get(key)||"{}")}catch(e){}
  let hide=ls.get(K+"kth")==="1",n=0;
  const body=D.g.map(([gt,arr])=>`<h4 class="kt-g">${esc(gt)}</h4><ul class="kt-l">${arr.map(([q,a,p])=>{const id=n++;return `<li class="kt-i${ok[id]?" ok":""}" data-i="${id}"><div class="kt-t"><b class="kt-q">${esc(q)}</b><span class="kt-a">${a}</span><span class="kt-ph">แตะเพื่อดูคำตอบ</span><small class="kt-p">${esc(p)}</small></div><button type="button" class="kt-c" aria-label="จำได้แล้ว" aria-pressed="${!!ok[id]}">✓</button></li>`}).join("")}</ul>`).join("");
  el.innerHTML=`<h3 style="font-size:19px;margin-bottom:4px">สรุปกันตาย</h3><p class="kt-s">จุดที่น่าจะออกสอบ · จากคำถามท้ายการทดลองและตารางผลในคู่มือปี 69${D.note?" · "+esc(D.note):""}</p><div class="kt-bar"><button type="button" class="btn kt-h"></button><button type="button" class="btn kt-r">ล้าง ✓</button><span class="kt-n"></span></div>${body}`;
  const sync=()=>{el.classList.toggle("hide",hide);$(".kt-h",el).textContent=hide?"แสดงคำตอบทั้งหมด":"ซ่อนคำตอบ (ทดสอบตัวเอง)";$(".kt-h",el).setAttribute("aria-pressed",String(hide));
    $(".kt-n",el).textContent=`จำได้ ${Object.keys(ok).filter(k=>ok[k]).length} / ${n}`;};
  sync();
  el.addEventListener("click",e=>{
    if(e.target.closest(".kt-h")){hide=!hide;ls.set(K+"kth",hide?"1":"0");$$(".kt-i.open",el).forEach(x=>x.classList.remove("open"));sync();return;}
    if(e.target.closest(".kt-r")){ok={};ls.set(key,"{}");$$(".kt-i",el).forEach(x=>{x.classList.remove("ok");$(".kt-c",x).setAttribute("aria-pressed","false")});sync();return;}
    const li=e.target.closest(".kt-i");if(!li)return;
    if(e.target.closest(".kt-c")){const i=li.dataset.i;ok[i]=!ok[i];if(!ok[i])delete ok[i];ls.set(key,JSON.stringify(ok));li.classList.toggle("ok",!!ok[i]);$(".kt-c",li).setAttribute("aria-pressed",String(!!ok[i]));sync();return;}
    if(hide&&e.target.closest(".kt-t"))li.classList.toggle("open");
  });
}

/* ---------- Explore: one topic at a time ---------- */
let topics=[],tcur0=0;
function buildTopics(){
  const lv=$("#labView"),head=$(".lab-h",lv);
  let ktc=null;const KD=window.KT&&window.KT[C.id];
  if(KD){ktc=document.createElement("div");ktc.className="card ktcard";lv.appendChild(ktc);try{renderKT(ktc,KD)}catch(e){console.error(e);ktc.remove();ktc=null;}}
  let cxc=null;
  if(window.CX&&window.CXD&&window.CXD[C.id]){cxc=document.createElement("div");cxc.className="card cxcard";lv.appendChild(cxc);
    try{CX.render(cxc,window.CXD[C.id],{accent:C.accent,href:id=>"#"+id});}catch(e){console.error(e);cxc.remove();cxc=null;}
    if(cxc)cxc.addEventListener("click",e=>{const a=e.target.closest("a[href^='#t']");if(!a)return;e.preventDefault();const i=+a.getAttribute("href").slice(2);if(!(i>=0&&i<L.length))return;
      cur=i;si=0;ans={};ls.set(K+"les",cur);renderTutor();mode("tutor");scrollTo({top:0});});}
  topics=$$(":scope>.card",lv);if(!topics.length)return;
  const hname=head?($("h2",head)||head).textContent.replace(/^ลองเล่น[:：]\s*/,"").trim():"";
  const names=topics.map((c,i)=>{const h=$("h3,h2",c);let t=h?h.textContent.replace(/^\s*\d+\s*[·.]\s*/,"").trim():"";if(!t)t=i===0&&hname?hname:"หัวข้อ "+(i+1);if(c===cxc)t="It all connected";if(c===ktc)t="สรุปกันตาย";return t;});
  labNav.innerHTML=names.map((t,i)=>`<button type="button" class="chip" role="tab" data-t="${i}" aria-selected="false"><b>${topics[i]===cxc?"∞":topics[i]===ktc?"!":i+1}</b>${esc(t)}</button>`).join("");
  const pg=document.createElement("div");pg.className="lpager";lv.appendChild(pg);
  function show(i,scroll){
    tcur0=Math.max(0,Math.min(topics.length-1,i));ls.set(K+"topic",tcur0);
    topics.forEach((c,k)=>c.hidden=k!==tcur0);
    $$(".chip",labNav).forEach((b,k)=>b.setAttribute("aria-selected",String(k===tcur0)));
    const cb=$$(".chip",labNav)[tcur0];if(cb)labNav.scrollTo({left:cb.offsetLeft-labNav.clientWidth/2+cb.offsetWidth/2,behavior:"smooth"});
    pg.innerHTML=`${tcur0>0?`<button type="button" class="btn" data-g="-1">← <span>${esc(names[tcur0-1])}</span></button>`:"<span></span>"}${tcur0<topics.length-1?`<button type="button" class="btn pri" data-g="1"><span>${esc(names[tcur0+1])}</span> →</button>`:`<button type="button" class="btn pri" data-go="tutor">ไปเรียน Tutor →</button>`}`;
    if(scroll)scrollTo({top:0});
    window.dispatchEvent(new Event("resize"));
  }
  labNav.onclick=e=>{const b=e.target.closest("[data-t]");if(b)show(+b.dataset.t,true);};
  pg.onclick=e=>{const b=e.target.closest("[data-g],[data-go]");if(!b)return;if(b.dataset.go){mode("tutor");scrollTo({top:0});}else show(tcur0+ +b.dataset.g,true);};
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
const stepsOf=l=>1+((l.q&&l.q.length)||0);
function saveDone(){ls.set(K+"done",JSON.stringify(done));}
function renderTutor(){
  const total=L.filter((_,i)=>done[i]).length;
  tv.innerHTML=`<p class="tlede">ผ่านแล้ว ${total} / ${L.length} บทย่อย</p>
  <div class="tlayout"><aside class="index" aria-label="สารบัญ">
    <button type="button" data-k="home"${cur===null?' aria-current="true"':""}><span class="dot home">⌂</span><span><span class="ti">หน้าแรก Tutor</span><span class="ts">ภาพรวมและวิธีเรียน</span></span></button>
    <h4>บท ${C.no} · ${C.title}</h4>
    ${L.map((l,i)=>`<button type="button" data-k="${i}"${cur===i?' aria-current="true"':""}><span class="dot ${done[i]?"done":""}">${done[i]?"✓":""}</span><span><span class="ti">${i+1}. ${l.t}${l.star&&l.star.length?" ⭐":""}</span><span class="ts">${esc(slideOf(l))}</span></span></button>`).join("")}
  </aside><div id="tMain"></div></div>`;
  $("aside.index",tv).onclick=e=>{const b=e.target.closest("[data-k]");if(!b)return;cur=b.dataset.k==="home"?null:+b.dataset.k;si=0;ans={};ls.set(K+"les",cur==null?"home":cur);renderTutor();topOf();};
  if(cur===null)renderHome();else renderStep();
  const ac=$("aside.index [aria-current]",tv);if(ac&&getComputedStyle($("aside.index",tv)).display==="flex")$("aside.index",tv).scrollLeft=ac.offsetLeft-12;
}
function topOf(){const r=tv.getBoundingClientRect();if(r.top<0)scrollTo({top:scrollY+r.top-90});}
function renderHome(){
  const nx=L.findIndex((_,i)=>!done[i]),any=Object.keys(done).length;
  $("#tMain").innerHTML=`<div class="player"><div class="phead"><span class="k">เริ่มที่นี่</span><h3>ติวเตอร์ ${C.title}</h3></div><div class="pbody">
    <div class="tutorline"><div class="av" aria-hidden="true">✦</div><div class="bubble"><p>สวัสดีครับ ผมจะพาเรียน บท ${C.no} ทีละบทย่อย อ่านสรุปสั้น ๆ แล้วตอบคำถามเช็กความเข้าใจ${C.sub?` · หัวข้อ: ${C.sub}`:""}</p></div></div>
    <div class="row"><button class="btn pri" type="button" id="tStart">${nx<0?"ทบทวนตั้งแต่บทย่อยแรก":"เริ่ม "+(nx+1)+". "+L[nx].t} →</button>${any?`<button class="btn" type="button" id="tReset">ล้างความคืบหน้า</button>`:""}</div>
    <div class="chcards">${L.map((l,i)=>`<button type="button" data-c="${i}"><span class="n">${i+1}</span><b>${l.t}${l.star&&l.star.length?" ⭐":""}</b><span class="small muted">${done[i]?"ผ่านแล้ว":esc(slideOf(l))}</span><span class="bar"><i style="width:${done[i]?100:0}%"></i></span></button>`).join("")}</div>
  </div></div>`;
  $("#tStart").onclick=()=>{cur=nx<0?0:nx;si=0;ans={};ls.set(K+"les",cur);renderTutor();topOf();};
  const r=$("#tReset");if(r)r.onclick=()=>{done={};saveDone();renderTutor();};
  $(".chcards",tv).onclick=e=>{const b=e.target.closest("[data-c]");if(!b)return;cur=+b.dataset.c;si=0;ans={};ls.set(K+"les",cur);renderTutor();topOf();};
}
function renderStep(){
  const l=L[cur],n=stepsOf(l);si=Math.min(si,n-1);
  let body="";
  if(si===0){
    body=`<p class="meta">${esc(l.s||"")}</p>${l.fig?`<div class="fig">${l.fig}</div>`:""}<ul class="pts">${(l.pts||[]).map(p=>`<li>${p}</li>`).join("")}</ul>
    ${l.an?`<div class="ana"><span class="ic" aria-hidden="true">💡</span><div><b>${l.an.t||"จำง่าย ๆ"}</b>${l.an.b}</div></div>`:""}
    ${l.star&&l.star.length?`<div class="tip"><b>⭐ จุดที่อาจารย์บอกว่าออกสอบ</b><ul>${l.star.map(x=>`<li>${x}</li>`).join("")}</ul></div>`:""}`;
  }else{
    const qi=si-1,q=l.q[qi];
    if(!ans[qi])ans[qi]={ord:shuffle(q.o.map((_,k)=>k)),pick:null};
    const A=ans[qi];
    body=`<div class="tutorline"><div class="av" aria-hidden="true">?</div><div class="bubble"><b>เช็กความเข้าใจ ${qi+1}/${l.q.length}</b><p>${q.q}</p></div></div>
    <div class="opts">${A.ord.map((k,j)=>`<button type="button" data-o="${k}"${A.pick!=null?" disabled":""} class="${A.pick!=null?(k===q.a?"ok":k===A.pick?"ng":""):""}"><span class="L">${"กขคง"[j]||j+1}</span><span>${q.o[k]}</span></button>`).join("")}</div>
    ${A.pick!=null?`<div class="why">${A.pick===q.a?"<b style='color:var(--ok)'>ถูกต้อง</b> · ":"<b style='color:var(--bad)'>ยังไม่ใช่</b> · "}${q.e}</div>`:""}`;
  }
  const last=si===n-1;
  $("#tMain").innerHTML=`<div class="player"><div class="phead"><span class="k">บทย่อย ${cur+1} · ขั้น ${si+1}/${n}</span><h3>${l.t}</h3><div class="pbar"><i style="width:${(si+1)/n*100}%"></i></div></div>
  <div class="pbody">${body}</div>
  <div class="pfoot"><button class="btn" type="button" id="tPrev"${si===0&&cur===0?" disabled":""}>← ย้อน</button><button class="btn pri" type="button" id="tNext">${last?(cur===L.length-1?"ไปทำข้อสอบ →":"บทย่อยถัดไป →"):"ถัดไป →"}</button></div></div>`;
  $$(".opts button",tv).forEach(b=>b.onclick=()=>{const qi=si-1;ans[qi].pick=+b.dataset.o;if(Object.keys(ans).length>=l.q.length&&Object.values(ans).every(a=>a.pick!=null)){done[cur]=1;saveDone();}renderTutor();});
  $("#tPrev").onclick=()=>{if(si>0)si--;else if(cur>0){cur--;si=stepsOf(L[cur])-1;ans={};ls.set(K+"les",cur);}renderTutor();topOf();};
  $("#tNext").onclick=()=>{if(!last){si++;renderTutor();topOf();return;}
    if(!(l.q&&l.q.length)){done[cur]=1;saveDone();}
    if(cur<L.length-1){cur++;si=0;ans={};ls.set(K+"les",cur);renderTutor();topOf();}else{renderTutor();mode("exam");scrollTo({top:0});}};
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
    const go=k=>{i=Math.max(0,Math.min(list.length-1,k));say.querySelector("b").innerHTML=list[i].t;say.querySelector("span").innerHTML=list[i].b;sb.forEach((b,j)=>b.setAttribute("aria-current",String(j===i)));draw(i);};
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
