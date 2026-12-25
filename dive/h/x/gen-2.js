/* Explore builder v1 — turns CH.topics into interactive topic cards (one card = one Explore topic).
   topic {id, t, ix:[goal, picture, link], b:[block…]}
   blocks: {k:"flow",t,s:[[label,body]…]}   step-by-step chain that lights up
           {k:"tap",t,s:[[term,info]…]}     tap a tile → explanation
           {k:"tbl",t,h:[…],r:[[…]…]}        table, cells hidden until tapped
           {k:"cls",t,c:[[key,label]…],s:[[text,key,why]…]}   classify (instant check)
           {k:"sort",t,s:[item…]}           tap in the right order
           {k:"warn",b} ⚠ ข้อควรรู้ · {k:"an",b} 💡 analogy · {k:"p",b} text */
(function(){
"use strict";
const C=window.CH;if(!C||!C.topics)return;
const CSS=`
.ix{display:grid;gap:0;margin:2px 0 14px;border:1px solid color-mix(in srgb,var(--a) 28%,var(--line));border-radius:14px;overflow:hidden;background:color-mix(in srgb,var(--a) 5%,#fff)}
.ix>div{display:grid;grid-template-columns:132px minmax(0,1fr);gap:10px;padding:9px 14px;border-top:1px dashed color-mix(in srgb,var(--a) 22%,var(--line));font-size:15px;line-height:1.55}
.ix>div:first-child{border-top:0}
.anbox{margin:0 0 18px}
.ix>div>b{color:color-mix(in srgb,var(--a) 82%,#000);font-size:13.5px;padding-top:1px}
@media (max-width:560px){.ix>div{grid-template-columns:1fr;gap:2px}}
.gb{margin-top:16px}
.gb>h4{font-size:16px;margin:0 0 8px;color:color-mix(in srgb,var(--a) 82%,#000)}
.fl{display:flex;flex-wrap:wrap;align-items:center;gap:6px 4px}
.fl .fb{border:1.5px solid var(--line);background:#fff;border-radius:12px;padding:7px 11px;font-size:14.5px;font-weight:600;line-height:1.35;transition:background .25s,border-color .25s,color .25s;max-width:100%;overflow-wrap:anywhere}
.fl .fb.on{border-color:var(--a);background:color-mix(in srgb,var(--a) 12%,#fff);color:color-mix(in srgb,var(--a) 85%,#000)}
.fl .fb.now{background:var(--a);color:#fff;border-color:var(--a);box-shadow:0 6px 16px -8px var(--a)}
.fl .ar{color:var(--muted);font-weight:700}
.tg2{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:8px}
.tg2 button{all:unset;box-sizing:border-box;cursor:pointer;border:1.5px solid var(--line);border-radius:12px;background:#fff;padding:10px 12px;font-weight:600;font-size:14.5px;line-height:1.35;overflow-wrap:anywhere}
.tg2 button[aria-pressed=true]{border-color:var(--a);background:color-mix(in srgb,var(--a) 12%,#fff)}
.tg2 button.seen:not([aria-pressed=true]){border-color:color-mix(in srgb,var(--a) 35%,var(--line))}
.tg2 button:focus-visible{outline:2px solid var(--a);outline-offset:2px}
.tinfo{margin-top:10px;padding:12px 14px;border-radius:12px;background:var(--sunk);font-size:15px;min-height:48px}
.tinfo b.h{display:block;color:color-mix(in srgb,var(--a) 82%,#000)}
.tcnt{font-size:13px;color:var(--muted);margin:0 0 6px}
.rt{width:100%;border-collapse:separate;border-spacing:0;font-size:14.5px;line-height:1.45}
.rt th{background:color-mix(in srgb,var(--a) 12%,#fff);color:color-mix(in srgb,var(--a) 85%,#000);text-align:left;padding:8px 10px;font-weight:700;border-bottom:1px solid var(--line)}
.rt td{padding:8px 10px;border-bottom:1px solid var(--line);vertical-align:top}
.rt td:first-child{font-weight:600}
.rt td.hid{cursor:pointer;color:transparent;position:relative}
.rt td.hid::after{content:"แตะ";position:absolute;inset:5px;border-radius:8px;background:var(--sunk);color:var(--muted);font-size:12.5px;display:grid;place-items:center}
.rtw{overflow-x:auto;border:1px solid var(--line);border-radius:12px}
.rtw .rt{min-width:520px}
.srt{display:flex;flex-wrap:wrap;gap:8px}
.srt button{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;border:1.5px solid var(--line);border-radius:12px;background:#fff;padding:8px 12px;font-size:14.5px;font-weight:600;line-height:1.35;max-width:100%;overflow-wrap:anywhere}
.srt button .n{flex:none;display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;background:var(--sunk);font-size:12px;margin-right:6px}
.srt button.ok{border-color:var(--ok);background:var(--ok-soft)}.srt button.ok .n{background:var(--ok);color:#fff}
.srt button.ng{border-color:var(--bad);background:var(--bad-soft)}
.srt button:focus-visible{outline:2px solid var(--a);outline-offset:2px}
.sfb{margin-top:8px;font-size:14.5px}
.warn{margin-top:14px;padding:11px 14px;border-radius:12px;background:var(--star-soft);border-left:4px solid var(--star);font-size:15px}
.warn b.h{color:#8A5200}.rcl{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,270px),1fr));gap:8px}.rci{border:1.5px solid var(--line);border-radius:13px;background:#fff;overflow-wrap:anywhere}.rci>button{all:unset;box-sizing:border-box;width:100%;cursor:pointer;padding:11px 13px;display:flex;justify-content:space-between;align-items:center;gap:10px}.rci>button:focus-visible{outline:2px solid var(--a);outline-offset:2px;border-radius:12px}.rci>button span{font-size:12.5px;color:var(--muted);white-space:nowrap}.rca{padding:11px 13px 4px;font-size:15px;line-height:1.55}.rca>b{display:block;color:color-mix(in srgb,var(--a) 82%,#000)}.rcg{display:flex;gap:8px;padding:4px 13px 11px}.rcg button{flex:1;font:inherit;font-size:14px;min-height:38px;border:1px solid var(--line);border-radius:10px;background:#fff;cursor:pointer}.rci.ok{border-color:var(--ok);background:var(--ok-soft)}.rci.no{border-color:var(--bad);background:var(--bad-soft)}.rci.ok .rca,.rci.no .rca{padding-bottom:11px}.ckq{border:1.5px solid var(--line);border-radius:14px;padding:12px 14px;margin-bottom:10px;background:#fff}.ckq p{margin:0 0 8px;font-weight:600}.ckq>div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:7px}.ckq button{font:inherit;font-size:15px;text-align:left;border:1.5px solid var(--line);border-radius:11px;background:#fff;padding:8px 12px;cursor:pointer;color:inherit;overflow-wrap:anywhere}.ckq .ok{border-color:var(--ok);background:var(--ok-soft)}.ckq .ng{border-color:var(--bad);background:var(--bad-soft)}.ckq p.cke{margin:9px 0 0;font-weight:400;font-size:15px}
`;
const st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const R={
  flow(el,b){
    el.innerHTML=`<div class="fl">${b.s.map((x,i)=>`${i?'<span class="ar" aria-hidden="true">→</span>':""}<span class="fb" data-i="${i}">${x[0]}</span>`).join("")}</div>`;
    const bx=[...el.querySelectorAll(".fb")];
    AP.steps(el,b.s.map(x=>({t:x[0],b:x[1]})),i=>bx.forEach((e,k)=>{e.classList.toggle("on",k<i);e.classList.toggle("now",k===i);}));
  },
  /* การ์ดนึกก่อนเปิด */
  rec(el,b){const m=[...b.s];el.innerHTML='<p class="tcnt">พูดคำอธิบายในใจก่อน แล้วแตะเพื่อเทียบ · นึกออก <b data-c>0</b>/'+m.length+'</p><div class="rcl">'+m.map((x,i)=>`<div class="rci" data-i="${i}"><button type="button"><b>${x[0]}</b><span>แตะเพื่อเทียบ</span></button></div>`).join("")+'</div>';let ok=0;
    el.querySelectorAll(".rci").forEach(d=>{const x=m[+d.dataset.i];d.firstChild.onclick=()=>{d.innerHTML=`<div class="rca"><b>${x[0]}</b><span>${x[1]}</span></div><div class="rcg"><button type="button" data-r="0">ยังไม่ออก</button><button type="button" data-r="2">นึกออก</button></div>`;
      d.querySelectorAll("[data-r]").forEach(q=>q.onclick=()=>{const v=+q.dataset.r;if(window.RC)RC.mark(x[0],x[1],v);d.classList.add(v?"ok":"no");d.querySelector(".rcg").remove();if(v){ok++;el.querySelector("[data-c]").textContent=ok;}});};});},
  /* เช็กเร็วจากคลังข้อสอบ */
  chk(el,b){const L=(window.XK_BANK||[]).filter(q=>q.sec===b.sec),T=L.slice(-3);if(!T.length){el.parentNode.remove();return;}
    el.innerHTML=T.map((q,i)=>`<div class="ckq" data-i="${i}"><p>${q.q}</p><div>${shuffle([0,1,2,3]).map(k=>`<button type="button" data-k="${k}">${q.o[k]}</button>`).join("")}</div><p class="cke" hidden></p></div>`).join("");
    el.querySelectorAll(".ckq").forEach(d=>{const q=T[+d.dataset.i];d.querySelectorAll("[data-k]").forEach(x=>x.onclick=()=>{const k=+x.dataset.k;d.querySelectorAll("[data-k]").forEach(y=>{y.disabled=true;if(+y.dataset.k===q.a)y.className="ok";else if(y===x)y.className="ng";});const e=d.querySelector(".cke");e.hidden=false;e.textContent=q.e;if(window.RC)RC.mark(q.q,q.o[q.a]+(q.e?" · "+q.e:""),k===q.a?2:0);});});},
  tap(el,b){
    el.innerHTML=`<p class="tcnt">แตะทีละอัน · ดูแล้ว <b data-c>0</b>/${b.s.length}</p><div class="tg2">${b.s.map((x,i)=>`<button type="button" data-i="${i}" aria-pressed="false">${x[0]}</button>`).join("")}</div><div class="tinfo" aria-live="polite"><span class="muted">แตะหัวข้อด้านบนเพื่อดูคำอธิบาย</span></div>`;
    const seen={},bs=[...el.querySelectorAll(".tg2 button")],inf=el.querySelector(".tinfo");
    bs.forEach(x=>x.onclick=()=>{const i=+x.dataset.i;seen[i]=1;bs.forEach(y=>y.setAttribute("aria-pressed",String(y===x)));x.classList.add("seen");
      inf.innerHTML=`<b class="h">${b.s[i][0]}</b>${b.s[i][1]}`;el.querySelector("[data-c]").textContent=Object.keys(seen).length;if(window.HLK_RUN)HLK_RUN(inf);});
  },
  tbl(el,b){
    el.innerHTML=`<div class="row" style="margin-bottom:8px;gap:6px"><button type="button" class="btn" data-a="1">แสดงทั้งหมด</button><button type="button" class="btn" data-a="0">ซ่อน (ทดสอบตัวเอง)</button></div><div class="rtw"><table class="rt"><thead><tr>${b.h.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${b.r.map(r=>`<tr>${r.map((c,k)=>`<td${k?' class="hid" tabindex="0"':""}>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    const tds=[...el.querySelectorAll("td")].filter((_,i)=>i%b.h.length);
    tds.forEach(td=>{td.onclick=()=>td.classList.remove("hid");td.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();td.classList.remove("hid");}};});
    el.querySelector('[data-a="1"]').onclick=()=>tds.forEach(t=>t.classList.remove("hid"));
    el.querySelector('[data-a="0"]').onclick=()=>tds.forEach(t=>t.classList.add("hid"));
  },
  cls(el,b){AP.classify(el,b.s.map(x=>({t:x[0],k:x[1],e:x[2]||""})),b.c.map(x=>({k:x[0],l:x[1]})),b.n||"เลือกหมวดให้แต่ละข้อ");},
  sort(el,b){
    const go=()=>{let nx=0;const ord=shuffle(b.s.map((_,i)=>i));
      el.innerHTML=`<p class="tcnt">แตะเรียงจากขั้นแรก → ขั้นสุดท้าย</p><div class="srt">${ord.map(i=>`<button type="button" data-i="${i}"><span class="n"></span>${b.s[i]}</button>`).join("")}</div><div class="sfb" aria-live="polite"></div><div class="row" style="margin-top:8px"><button type="button" class="btn" data-r>สุ่มใหม่</button></div>`;
      el.querySelector("[data-r]").onclick=go;const fb=el.querySelector(".sfb");
      el.querySelectorAll(".srt button").forEach(x=>x.onclick=()=>{if(x.classList.contains("ok"))return;const i=+x.dataset.i;
        if(i===nx){x.classList.remove("ng");x.classList.add("ok");x.querySelector(".n").textContent=++nx;fb.innerHTML=nx===b.s.length?'<b style="color:var(--ok)">เรียงถูกครบ ✓</b>':"ถูก ต่อไป…";}
        else{x.classList.add("ng");setTimeout(()=>x.classList.remove("ng"),600);fb.innerHTML='<span style="color:var(--bad)">ยังไม่ใช่ขั้นที่ '+(nx+1)+'</span>';}});};
    go();
  },
  warn(el,b){el.className="warn";el.innerHTML=`<b class="h">⚠ ข้อควรรู้ · </b>${b.b}`;},
  an(el,b){el.className="ana";el.innerHTML=`<span class="ic" aria-hidden="true">💡</span><div><b>${b.t||"นึกภาพแบบนี้"}</b>${b.b}</div>`;},
  p(el,b){el.innerHTML=`<p>${b.b}</p>`;}
};
C.lab=function(host){
  host.innerHTML=`<div class="lab-h"><h2>ลองเล่น: ${C.labTitle||C.title}</h2><p>${C.labSub||"เลือกหัวข้อด้านบน แต่ละหัวข้อมีของให้แตะ เรียง จับคู่ หรือกดดูทีละขั้น"}</p></div>`+
    C.topics.map((t,i)=>`<div class="card" id="${t.id}"><h3 style="font-size:19px;margin-bottom:10px">${i+1} · ${t.t}</h3>${t.ix?`<div class="ix"><div><b>หัวข้อนี้บอกอะไร</b><span>${t.ix[0]}</span></div><div><b>นึกภาพแบบนี้</b><span>${t.ix[1]}</span></div><div><b>เชื่อมกับ</b><span>${t.ix[2]}</span></div></div>`:""}<div class="anbox" data-an="${t.id}"></div><div data-bk></div>${t.src?`<p class="muted" style="font-size:12.5px;margin-top:12px">${esc(t.src)}</p>`:""}</div>`).join("");
  C.topics.forEach(t=>{const box=host.querySelector(`#${t.id} [data-bk]`);
    (t.b||[]).forEach(b=>{const w=document.createElement("div");w.className="gb";if(b.t&&!["warn","an"].includes(b.k))w.innerHTML=`<h4>${b.t}</h4>`;const el=document.createElement("div");w.appendChild(el);box.appendChild(w);
      try{(R[b.k]||R.p)(el,b);}catch(e){console.error(e);}});});
  /* ▶ one step-by-step animation per topic (anim-kit-2 + ANS) */
  const ANL=(window.ANS&&window.ANS[C.id])||[];
  const mot=()=>{let v=null;try{v=localStorage.getItem("dx-motion")}catch(e){}return v==null?!matchMedia("(prefers-reduced-motion: reduce)").matches:v==="1";};
  host.querySelectorAll(".anbox[data-an]").forEach(bx=>{const sc=ANL.find(x=>x.tp===bx.dataset.an);if(!sc||!window.ANIM){bx.remove();return;}
    const tt=C.topics.find(x=>x.id===sc.tp);if(!sc.s&&tt&&tt.src)sc.s=String(tt.src).replace(/^ที่มา:\s*/,"");
    try{bx._an=ANIM.mount(bx,sc,{accent:C.accent,motion:mot});}catch(e){console.error(e);bx.remove();}});
};
})();
