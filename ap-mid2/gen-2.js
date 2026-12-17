/* Explore builder v2 (v1 + animation scene per topic + moving blocks) — turns CH.topics into interactive topic cards (one card = one Explore topic).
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
.warn b.h{color:#8A5200}

@keyframes gUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes gPop{0%{transform:scale(1)}40%{transform:scale(1.08)}100%{transform:scale(1)}}
@keyframes gShake{0%,100%{transform:none}20%{transform:translateX(-5px)}40%{transform:translateX(5px)}60%{transform:translateX(-3px)}80%{transform:translateX(3px)}}
@keyframes gRing{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--a) 45%,transparent)}100%{box-shadow:0 0 0 9px transparent}}
@keyframes gFlip{from{opacity:0;transform:rotateX(70deg)}to{opacity:1;transform:none}}
@keyframes gDash{from{background-position:0 0}to{background-position:24px 0}}
.card [data-bk]>.gb,.card [data-anmh]{animation:gUp .45s ease both}
.card [data-bk]>.gb:nth-child(2){animation-delay:.06s}.card [data-bk]>.gb:nth-child(3){animation-delay:.12s}.card [data-bk]>.gb:nth-child(4){animation-delay:.18s}.card [data-bk]>.gb:nth-child(n+5){animation-delay:.24s}
.fl .fb.now{animation:gPop .45s ease}
.fl .ar{display:inline-block;width:22px;height:4px;border-radius:4px;background:var(--line);font-size:0;position:relative;vertical-align:middle}
.fl .ar::after{content:"";position:absolute;right:-2px;top:-4px;border:6px solid transparent;border-left:8px solid var(--line);border-right:0}
.fl .ar.on{background:repeating-linear-gradient(90deg,var(--a) 0 7px,color-mix(in srgb,var(--a) 30%,#fff) 7px 12px);background-size:24px 4px;animation:gDash .6s linear infinite}
.fl .ar.on::after{border-left-color:var(--a)}
.flp{display:flex;gap:8px;margin-top:10px}
.flp button{all:unset;cursor:pointer;box-sizing:border-box;min-height:38px;padding:6px 14px;border-radius:12px;border:1.5px solid var(--a);color:color-mix(in srgb,var(--a) 85%,#000);font-weight:700;font-size:14.5px}
.flp button:focus-visible{outline:2px solid var(--a);outline-offset:2px}
.tg2 button:not(.seen){animation:gRing 1.8s ease-out infinite}
.tg2 button:not(.seen):nth-child(2n){animation-delay:.6s}.tg2 button:not(.seen):nth-child(3n){animation-delay:1.2s}
.tinfo.fx{animation:gUp .35s ease both}
.rt td{transition:color .3s}
.rt td.rv{animation:gFlip .4s ease both}
.srt button.ok{animation:gPop .4s ease}.srt button.ng{animation:gShake .45s ease}
.cq[data-d]{animation:gPop .35s ease}.cq .ex:not([hidden]){animation:gUp .35s ease both}
@media (prefers-reduced-motion:reduce){.card *,.anm *{animation:none!important;transition:none!important}}
`;
const st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const R={
  flow(el,b){
    el.innerHTML=`<div class="fl">${b.s.map((x,i)=>`${i?'<span class="ar" aria-hidden="true">→</span>':""}<span class="fb" data-i="${i}">${x[0]}</span>`).join("")}</div>`;
    const bx=[...el.querySelectorAll(".fb")],ars=[...el.querySelectorAll(".ar")];
    let cur=0,tm=null;const go=AP.steps(el,b.s.map(x=>({t:x[0],b:x[1]})),i=>{cur=i;bx.forEach((e,k)=>{e.classList.toggle("on",k<i);e.classList.toggle("now",k===i);});ars.forEach((a,k)=>a.classList.toggle("on",k<i));});
    const pw=document.createElement("div");pw.className="flp";pw.innerHTML='<button type="button">▶ เล่นอัตโนมัติ</button>';el.appendChild(pw);
    const pb=pw.querySelector("button"),stop=()=>{clearInterval(tm);tm=null;pb.textContent="▶ เล่นอัตโนมัติ";};
    pb.onclick=()=>{if(tm){stop();return;}if(cur>=b.s.length-1)go(0);pb.textContent="⏸ หยุด";tm=setInterval(()=>{if(cur>=b.s.length-1){stop();return;}go(cur+1);},2600);};
    el.addEventListener("click",e=>{if(tm&&e.target!==pb&&e.target.closest("button"))stop();});
  },
  tap(el,b){
    el.innerHTML=`<p class="tcnt">แตะทีละอัน · ดูแล้ว <b data-c>0</b>/${b.s.length}</p><div class="tg2">${b.s.map((x,i)=>`<button type="button" data-i="${i}" aria-pressed="false">${x[0]}</button>`).join("")}</div><div class="tinfo" aria-live="polite"><span class="muted">แตะหัวข้อด้านบนเพื่อดูคำอธิบาย</span></div>`;
    const seen={},bs=[...el.querySelectorAll(".tg2 button")],inf=el.querySelector(".tinfo");
    bs.forEach(x=>x.onclick=()=>{const i=+x.dataset.i;seen[i]=1;bs.forEach(y=>y.setAttribute("aria-pressed",String(y===x)));x.classList.add("seen");
      inf.classList.remove("fx");void inf.offsetWidth;inf.classList.add("fx");inf.innerHTML=`<b class="h">${b.s[i][0]}</b>${b.s[i][1]}`;el.querySelector("[data-c]").textContent=Object.keys(seen).length;if(window.HLK_RUN)HLK_RUN(inf);});
  },
  tbl(el,b){
    el.innerHTML=`<div class="row" style="margin-bottom:8px;gap:6px"><button type="button" class="btn" data-a="1">แสดงทั้งหมด</button><button type="button" class="btn" data-a="0">ซ่อน (ทดสอบตัวเอง)</button></div><div class="rtw"><table class="rt"><thead><tr>${b.h.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${b.r.map(r=>`<tr>${r.map((c,k)=>`<td${k?' class="hid" tabindex="0"':""}>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    const tds=[...el.querySelectorAll("td")].filter((_,i)=>i%b.h.length);
    const rv=(td,d)=>{if(!td.classList.contains("hid"))return;td.classList.remove("hid");td.classList.remove("rv");void td.offsetWidth;td.style.animationDelay=(d||0)+"ms";td.classList.add("rv");};
    tds.forEach(td=>{td.onclick=()=>rv(td);td.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();rv(td);}};});
    el.querySelector('[data-a="1"]').onclick=()=>tds.forEach((t,k)=>rv(t,Math.floor(k/(b.h.length-1))*90));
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
const AS=(window.AND&&window.AND[C.id])||{};
C.lab=function(host){
  host.innerHTML=`<div class="lab-h"><h2>ลองเล่น: ${C.labTitle||C.title}</h2><p>${C.labSub||"เลือกหัวข้อด้านบน แต่ละหัวข้อเริ่มด้วยฉากกลไกให้กด ▶ เล่น แล้วมีของให้แตะ เรียง จับคู่"}</p></div>`+
    C.topics.map((t,i)=>`<div class="card" id="${t.id}"><h3 style="font-size:19px;margin-bottom:10px">${i+1} · ${t.t}</h3>${t.ix?`<div class="ix"><div><b>หัวข้อนี้บอกอะไร</b><span>${t.ix[0]}</span></div><div><b>นึกภาพแบบนี้</b><span>${t.ix[1]}</span></div><div><b>เชื่อมกับ</b><span>${t.ix[2]}</span></div></div>`:""}${AS[t.id]?'<div data-anmh></div>':""}<div data-bk></div>${t.src?`<p class="muted" style="font-size:12.5px;margin-top:12px">${esc(t.src)}</p>`:""}</div>`).join("");
  C.topics.forEach(t=>{const ah=host.querySelector(`#${t.id} [data-anmh]`);if(ah&&window.AN)try{AN.render(ah,AS[t.id]);}catch(e){console.error(e);}});
  C.topics.forEach(t=>{const box=host.querySelector(`#${t.id} [data-bk]`);
    (t.b||[]).forEach(b=>{const w=document.createElement("div");w.className="gb";if(b.t&&!["warn","an"].includes(b.k))w.innerHTML=`<h4>${b.t}</h4>`;const el=document.createElement("div");w.appendChild(el);box.appendChild(w);
      try{(R[b.k]||R.p)(el,b);}catch(e){console.error(e);}});});
};
})();
