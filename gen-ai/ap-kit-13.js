/* Generative AI chapter kit: builds hero + mode bar + Explore / Tutor views from window.CH.
   Exam is mounted separately by rx-kit (RX.mount on #examView, real-exam format). */
(function(){
"use strict";
const C=window.CH;if(!C)return;
const VER="V.4 ธ.ค.";
const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
const ls={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const SRCF={c01:"Cheat sheet + เฉลย 43 ข้อ",c02:"Cheat sheet + เฉลย 43 ข้อ",c03:"Cheat sheet + เฉลย 43 ข้อ",c04:"Cheat sheet + เฉลย 43 ข้อ"};
const SRC_FILE=SRCF[C.id]||"";window.SRC_FILE="";
const hasF=s=>Object.values(SRCF).some(f=>String(s).includes(f));

C.accent=({"c01":"#2B5A9A","c02":"#A85A1B","c03":"#6748AE","c04":"#A83A5E"})[C.id]||"#2B5A9A";document.documentElement.style.setProperty("--a",C.accent);

const wrap=document.createElement("div");wrap.className="wrap";
wrap.innerHTML=`
<header class="hero"><span class="ver" aria-label="เวอร์ชัน">${VER}</span>
  <span class="eyebrow">Generative AI · บท ${C.no}</span>
  <h1>${C.title}</h1><p class="sub">${C.sub||""}</p><p class="src" style="margin:6px 0 0;font-size:13px;color:var(--muted)">ที่มา: <b>Cheat sheet สรุปแนวข้อสอบ</b> + <b>เฉลย Exam Practice 43 ข้อ</b> · §N = หัวข้อใน cheat sheet · ข้อ N = ข้อในเฉลย</p></header>
<nav class="tabs" aria-label="โหมด"><div class="modebar" role="tablist">
  <button type="button" role="tab" data-mode-go="lab" aria-selected="false">Explore</button>
  <button type="button" role="tab" data-mode-go="tutor" aria-selected="false">Tutor</button>
  <button type="button" role="tab" data-mode-go="exam" aria-selected="false">Exam</button></div></nav>
<main>
  <section id="labView" class="lab" data-v="lab"></section>
  <section id="tutorView" data-v="tutor" hidden></section>
  <section id="examView" data-v="exam" hidden></section>
</main>`;
document.body.prepend(wrap);

/* ---------- modes ---------- */
const K="ap-"+C.id+"-";
function mode(m){
  if(document.body.classList.contains("xk-lock"))return;
  $$(".modebar [data-mode-go]").forEach(b=>b.setAttribute("aria-selected",String(b.dataset.modeGo===m)));
  $$("main>section").forEach(s=>s.hidden=s.dataset.v!==m);
  ls.set(K+"mode",m);
  if(m==="lab"&&!labDone){labDone=true;try{C.lab&&C.lab($("#labView"));introBox()}catch(e){console.error(e)}}
}
let labDone=false;
$$(".modebar [data-mode-go]").forEach(b=>b.addEventListener("click",()=>{const was=b.getAttribute("aria-selected")==="true";mode(b.dataset.modeGo);if(!was)scrollTo({top:0});}));

/* ---------- Tutor ---------- */
const L=C.lessons||[];
let done={};try{done=JSON.parse(ls.get(K+"done")||"{}")}catch(e){}
let cur=Math.min(+(ls.get(K+"les")||0)||0,Math.max(0,L.length-1));
const tv=$("#tutorView");
tv.innerHTML=`<div class="tut"><nav class="tix" aria-label="บทเรียนย่อย"></nav><article class="lesson card" aria-live="polite"></article></div>`;
const tix=$(".tix",tv),art=$(".lesson",tv);
function renderIndex(){
  tix.innerHTML=L.map((l,i)=>`<button type="button" data-i="${i}"${i===cur?' aria-current="true"':""}><span class="n">${i+1}</span><span>${l.t}</span>${done[i]?'<span class="dn" aria-label="ผ่านแล้ว">✓</span>':l.star&&l.star.length?'<span class="st" aria-label="มีจุดออกสอบ">⭐</span>':"<span></span>"}</button>`).join("");
  $$("button",tix).forEach(b=>b.onclick=()=>{cur=+b.dataset.i;renderLesson(true);});
}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function renderLesson(scroll){
  const l=L[cur];ls.set(K+"les",cur);renderIndex();
  const pts=(l.pts||[]).map(p=>`<li>${p}</li>`).join("");
  art.innerHTML=`
  <div class="lesson-h"><div class="meta"><span class="pill">บทย่อย ${cur+1}/${L.length}</span>${l.s?`<span>${esc(l.s)}</span>`:""}</div><h2>${l.t}</h2></div>
  ${l.fig?`<div class="fig">${l.fig}</div>`:""}
  <ul class="pts">${pts}</ul>
  ${l.an?`<div class="ana"><span class="ic" aria-hidden="true">💡</span><div><b>${l.an.t||"จำง่าย ๆ"}</b>${l.an.b}</div></div>`:""}
  ${l.star&&l.star.length?`<div class="tip"><b>⭐ จุดที่ออกสอบบ่อย</b><ul>${l.star.map(s=>`<li>${s}</li>`).join("")}</ul></div>`:""}
  ${l.q&&l.q.length?`<div class="chk"><h3>เช็กความเข้าใจ</h3>${l.q.map((q,qi)=>`<div class="cq" data-q="${qi}"><div class="q">${qi+1}. ${q.q}</div><div class="os">${shuffle(q.o.map((o,oi)=>({o,oi}))).map(x=>`<button type="button" data-o="${x.oi}">${x.o}</button>`).join("")}</div><p class="ex" hidden></p></div>`).join("")}</div>`:""}
  <div class="tnav"><button type="button" class="btn" id="tPrev"${cur===0?" disabled":""}>← ก่อนหน้า</button><button type="button" class="btn pri" id="tNext">${cur===L.length-1?"ไปทำข้อสอบ →":"บทถัดไป →"}</button></div>`;
  $$(".cq",art).forEach(box=>{
    const q=l.q[+box.dataset.q];
    $$(".os button",box).forEach(b=>b.onclick=()=>{
      const pick=+b.dataset.o;
      $$(".os button",box).forEach(x=>{x.disabled=true;const oi=+x.dataset.o;if(oi===q.a)x.classList.add("ok");else if(oi===pick)x.classList.add("ng");});
      const ex=$(".ex",box);ex.hidden=false;ex.innerHTML=(pick===q.a?"<b style='color:var(--ok)'>ถูกต้อง</b> · ":"<b style='color:var(--bad)'>ยังไม่ใช่</b> · ")+q.e;
      if($$(".cq",art).every(c=>!$(".ex",c).hidden)){done[cur]=1;ls.set(K+"done",JSON.stringify(done));renderIndex();}
    });
  });
  $("#tPrev",art).onclick=()=>{if(cur>0){cur--;renderLesson(true);}};
  $("#tNext",art).onclick=()=>{if(cur<L.length-1){cur++;renderLesson(true);}else mode("exam");};
  if(scroll){const r=art.getBoundingClientRect();if(r.top<0)scrollTo({top:scrollY+r.top-90});}
  if(window.HLK_RUN)window.HLK_RUN(art);
}
if(L.length)renderLesson(false);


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
/* กล่องแนะนำหัวข้อ 3 แถว */
function introBox(){const st=document.createElement("style");st.textContent=`
.ix{background:color-mix(in srgb,var(--a) 8%,#fff);border-radius:18px;padding:6px 0;margin:4px 0 14px;overflow:hidden}
.ix>div{display:grid;grid-template-columns:132px minmax(0,1fr);gap:4px 14px;align-items:baseline;border-top:1px dashed color-mix(in srgb,var(--a) 26%,transparent);padding:12px 18px}
.ix>div:first-child{border-top:0}
.ix>div>b{color:color-mix(in srgb,var(--a) 84%,#000);font-size:14px;font-weight:600;line-height:1.6}
.ix>div>span{font-size:16px;line-height:1.65;color:var(--ink);min-width:0}
.ix ul{margin:0;padding:0;list-style:none;display:grid;gap:4px}
.ix li{position:relative;padding-left:.95em}
.ix li::before{content:"";position:absolute;left:.12em;top:.66em;width:.34em;height:.34em;border-radius:50%;background:var(--a);opacity:.6}
.ix-try{margin:-4px 0 16px;padding:0 18px;font-size:15px;line-height:1.6;color:var(--muted)}
.ix-try b{color:var(--ink);font-weight:600}
@media(max-width:560px){.ix>div{grid-template-columns:1fr;padding:10px 16px}.ix-try{padding:0 16px}}
`;document.head.appendChild(st);const X=(window.IXD||{})[C.id]||{};
Object.keys(X).forEach(id=>{const c=document.querySelector("#labView>#"+id),h=c&&$("h3",c);if(!h)return;h.insertAdjacentHTML("afterend",`<div class="ix" role="note">${["หัวข้อนี้บอกอะไร","นึกภาพแบบนี้","เชื่อมกับ"].map((l,i)=>`<div><b>${l}</b><span>${X[id][i]}</span></div>`).join("")}</div>`);});}
/* initial mode */
const m0=ls.get(K+"mode");
mode(["lab","tutor","exam"].includes(m0)?m0:"lab");
})();
