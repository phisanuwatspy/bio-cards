/* Explore builder v3 (+ {k:"drug",d:[key…]} การ์ดยา จาก window.DRG + DART) — turns CH.topics into interactive topic cards (one card = one Explore topic).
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
.ix{background:color-mix(in srgb,var(--a) 8%,#fff);border-radius:18px;padding:6px 0;margin:4px 0 18px;overflow:hidden}
.ix>div{display:grid;grid-template-columns:132px minmax(0,1fr);gap:4px 14px;align-items:baseline;padding:12px 18px;border-top:1px dashed color-mix(in srgb,var(--a) 26%,transparent);font-size:16px;line-height:1.65}
.ix>div:first-child{border-top:0}
.ix ul{margin:0;padding:0;list-style:none;display:grid;gap:4px}
.ix li{position:relative;padding-left:.95em}
.ix li::before{content:"";position:absolute;left:.12em;top:.66em;width:.34em;height:.34em;border-radius:50%;background:var(--a);opacity:.6}
.anbox{margin:0 0 18px}
.ix>div>b{color:color-mix(in srgb,var(--a) 84%,#000);font-size:14px;font-weight:600;line-height:1.6}
@media (max-width:560px){.ix>div{grid-template-columns:1fr;padding:10px 16px}}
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
.fl .fb.q{border-style:dashed;color:var(--muted);min-width:40px;text-align:center}
.tg2 button.ok{border-color:var(--ok)!important;background:var(--ok-soft)!important}.tg2 button.ng{border-color:var(--bad)!important;background:var(--bad-soft)!important}
.rt td .fg{all:unset;box-sizing:border-box;cursor:pointer;display:inline-block;margin-left:8px;padding:2px 9px;border-radius:999px;border:1px solid var(--line);font-size:12.5px;color:var(--muted);background:#fff}.rt td.hid .fg{display:none}.rt td .fg:focus-visible{outline:2px solid var(--a)}
.gate{margin-top:18px;border:1.5px solid color-mix(in srgb,var(--a) 40%,var(--line));border-radius:16px;padding:14px 16px;background:color-mix(in srgb,var(--a) 4%,#fff)}
.sfb{margin-top:8px;font-size:14.5px}
.warn{margin-top:14px;padding:11px 14px;border-radius:12px;background:var(--star-soft);border-left:4px solid var(--star);font-size:15px}
.warn b.h{color:#8A5200}
.dgn{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 8px;scrollbar-width:thin;width:0;min-width:100%}
.dgn button{all:unset;box-sizing:border-box;flex:none;cursor:pointer;display:grid;justify-items:center;gap:2px;width:92px;padding:6px 4px 7px;border-radius:14px;border:1.5px solid var(--line);background:#fff;font-size:12.5px;font-weight:600;line-height:1.25;text-align:center}
.dgn button svg{width:56px;height:60px;display:block}
.dgn button[aria-pressed=true]{border-color:var(--a);background:color-mix(in srgb,var(--a) 10%,#fff)}
.dgn button:focus-visible{outline:2px solid var(--a);outline-offset:2px}
.dgc{display:grid;grid-template-columns:150px minmax(0,1fr);gap:16px;border:1px solid var(--line);border-radius:18px;padding:16px;background:linear-gradient(160deg,color-mix(in srgb,var(--a) 7%,#fff),#fff 60%)}
.dgc .pt{display:grid;align-content:start;justify-items:center;gap:6px;text-align:center}
.dgc .pt svg{width:140px;height:150px;display:block}
.dgc h5{margin:0;font-size:21px;line-height:1.25}
.dgc .cl{display:inline-block;margin-top:4px;font-size:13px;font-weight:600;color:color-mix(in srgb,var(--a) 82%,#000)}
.dgc .mo{margin:8px 0 10px;font-size:15.5px;line-height:1.6}
.dgl{display:grid;gap:0;margin:0}
.dgl>div{display:grid;grid-template-columns:92px minmax(0,1fr);gap:10px;padding:7px 0;border-top:1px solid var(--line);font-size:14.5px;line-height:1.55}
.dgl dt{font-weight:700;font-size:13px;padding-top:1px}.dgl dd{margin:0}
.dgl .ad dt,.dgl .ci dt{color:#A32A22}.dgl .dd dt{color:#7A4A00}
.dgc .lk{display:inline-block;margin-top:8px;font-size:13px}
@media (max-width:560px){.dgc{grid-template-columns:1fr;gap:8px;padding:12px}.dgc .pt{grid-template-columns:auto 1fr;justify-items:start;text-align:left;align-items:center}.dgc .pt svg{width:84px;height:92px}.dgl>div{grid-template-columns:76px minmax(0,1fr);gap:8px}}
`;
const st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const R={
  /* ลำดับขั้น: เห็นทีละขั้น ต้องทายขั้นต่อไปก่อนถึงจะเปิด */
  flow(el,b){let n=1;const N=b.s.length;
    el.innerHTML=`<div class="fl">${b.s.map((x,i)=>`${i?'<span class="ar" aria-hidden="true">→</span>':""}<span class="fb"></span>`).join("")}</div><div class="say" style="margin-top:12px" aria-live="polite"><b></b><span></span></div><div data-q style="margin-top:12px"></div>`;
    const bx=[...el.querySelectorAll(".fb")],q=el.querySelector("[data-q]"),say=el.querySelector(".say");
    const paint=()=>{bx.forEach((e,k)=>{e.innerHTML=k<n?b.s[k][0]:"?";e.classList.toggle("q",k>=n);e.classList.toggle("on",k<n-1);e.classList.toggle("now",k===n-1);});say.querySelector("b").innerHTML=b.s[n-1][0];say.querySelector("span").innerHTML=b.s[n-1][1];
      if(n>=N){q.innerHTML='<button type="button" class="btn">เริ่มใหม่</button>';q.firstChild.onclick=()=>{n=1;paint();};return;}
      const rest=b.s.slice(n+1).map(x=>x[0]),prev=b.s.slice(0,n-1).map(x=>x[0]);const d=[...new Set(shuffle(rest).concat(shuffle(prev)))].filter(x=>x!==b.s[n][0]).slice(0,2);
      if(d.length<1){n++;paint();return;}
      RC.ask(q,{q:`หลังจาก <b>${b.s[n-1][0]}</b> ขั้นต่อไปคืออะไร`,o:[b.s[n][0],...d],e:b.s[n][1],c:C.id},{k:`ทายขั้น ${n+1}/${N}`,quick:1},r=>setTimeout(()=>{n++;paint();},r==="ok"?350:900));};
    paint();
  },
  /* แตะอ่าน แล้วปิดชื่อ ให้จับคู่คำอธิบายกลับ */
  tap(el,b){const seen={};let test=false,ord=[],k=0,ok=0;
    el.innerHTML=`<p class="tcnt"></p><div class="tg2">${b.s.map((x,i)=>`<button type="button" data-i="${i}" aria-pressed="false">${x[0]}</button>`).join("")}</div><div class="tinfo" aria-live="polite"></div><div class="row" style="margin-top:8px"><button type="button" class="btn" data-t></button></div>`;
    const bs=[...el.querySelectorAll(".tg2 button")],inf=el.querySelector(".tinfo"),cn=el.querySelector(".tcnt"),tb=el.querySelector("[data-t]");
    const mask=i=>{let t=RC.strip(b.s[i][1]);const nm=RC.strip(b.s[i][0]);const ws=(nm.match(/[A-Za-z][A-Za-z\-]{2,}|[ก-๙]{4,}/g)||[]);ws.forEach(w=>{t=t.replace(new RegExp(w.replace(/[-]/g,"\\-"),"gi"),"____")});return t;};
    const idle=()=>{test=false;cn.innerHTML=`อ่านแล้ว <b>${Object.keys(seen).length}</b>/${b.s.length} · อ่านครบแล้วลองจับคู่กลับ`;tb.textContent="ทดสอบ: จับคู่กลับ";tb.classList.toggle("pri",Object.keys(seen).length>=b.s.length);bs.forEach(x=>{x.className=seen[x.dataset.i]?"seen":"";x.setAttribute("aria-pressed","false")});};
    const askN=()=>{if(k>=ord.length){inf.innerHTML=`<b class="h">จับคู่ได้ ${ok}/${ord.length}</b>${ok===ord.length?"จำได้ครบทุกข้อ":"ข้อที่พลาดจะกลับมาถามใน ทบทวนวันนี้"}`;const s=inf.innerHTML;idle();inf.innerHTML=s;tb.textContent="ทดสอบอีกรอบ";return;}
      cn.innerHTML=`ข้อ <b>${k+1}</b>/${ord.length} · แตะชื่อที่ตรงกับคำอธิบาย`;inf.innerHTML=`<b class="h">ตรงกับข้อไหน</b>${mask(ord[k])}`;bs.forEach(x=>{x.className="";x.setAttribute("aria-pressed","false")});};
    tb.onclick=()=>{if(test){idle();inf.innerHTML='<span class="muted">แตะหัวข้อด้านบนเพื่อดูคำอธิบาย</span>';return;}test=true;tb.textContent="เลิกทดสอบ";tb.classList.remove("pri");ord=shuffle(b.s.map((_,i)=>i)).slice(0,8);k=0;ok=0;askN();};
    bs.forEach(x=>x.onclick=()=>{const i=+x.dataset.i;
      if(test){if(x.disabled)return;const t=ord[k],hit=i===t||mask(i)===mask(t);bs.forEach(y=>y.disabled=true);bs[t].classList.add("ok");if(!hit)x.classList.add("ng");if(hit){ok++;RC.xp(1)}
        RC.put({q:`คำอธิบายนี้คืออะไร: ${mask(t)}`,a:`<b>${b.s[t][0]}</b> · ${b.s[t][1]}`,c:C.id},hit?"ok":"no");k++;setTimeout(()=>{bs.forEach(y=>y.disabled=false);if(test)askN();},hit?600:1500);return;}
      seen[i]=1;idle();x.setAttribute("aria-pressed","true");inf.innerHTML=`<b class="h">${b.s[i][0]}</b>${b.s[i][1]}`;if(window.HLK_RUN)HLK_RUN(inf);});
    idle();inf.innerHTML='<span class="muted">แตะหัวข้อด้านบนเพื่อดูคำอธิบาย</span>';
  },
  tbl(el,b){
    el.innerHTML=`<div class="row" style="margin-bottom:8px;gap:6px"><button type="button" class="btn" data-a="1">แสดงทั้งหมด</button><button type="button" class="btn" data-a="0">ซ่อน (ทดสอบตัวเอง)</button></div><div class="rtw"><table class="rt"><thead><tr>${b.h.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${b.r.map(r=>`<tr>${r.map((c,k)=>`<td${k?' class="hid" tabindex="0"':""}>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    const tds=[...el.querySelectorAll("td")].filter((_,i)=>i%b.h.length);
    tds.forEach((td,j)=>{const r=Math.floor(j/(b.h.length-1)),c=j%(b.h.length-1)+1;
      const open=()=>{if(!td.classList.contains("hid"))return;td.classList.remove("hid");if(!td.querySelector(".fg")){const f=document.createElement("button");f.type="button";f.className="fg";f.textContent="ลืม";f.onclick=e=>{e.stopPropagation();f.disabled=true;f.textContent="จะถามอีกพรุ่งนี้";RC.put({q:`${b.r[r][0]} · ${b.h[c]} คืออะไร`,a:b.r[r][c],c:C.id},"no");};td.appendChild(f);}};
      td.onclick=open;td.onkeydown=e=>{if((e.key==="Enter"||e.key===" ")&&td.classList.contains("hid")){e.preventDefault();open();}};});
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
  drug(el,b){const D=(window.DRG&&DRG[C.id])||{l:[]},L=b.d.map(k=>D.l.find(x=>x.k===k)).filter(Boolean),pic=x=>`<svg viewBox="-85 -172 170 180" aria-hidden="true">${(window.DART||{})[x.k]||""}</svg>`;
    el.innerHTML=(L.length>1?`<div class="dgn" role="group" aria-label="เลือกยา">${L.map((x,i)=>`<button type="button" data-i="${i}" aria-pressed="${!i}">${pic(x)}${x.n}</button>`).join("")}</div>`:"")+'<div class="dgc" aria-live="polite"></div>';
    const box=el.querySelector(".dgc"),bs=[...el.querySelectorAll(".dgn button")];
    const show=i=>{const x=L[i],no=D.l.indexOf(x)+1;bs.forEach((y,k)=>y.setAttribute("aria-pressed",String(k===i)));
      box.innerHTML=`<div class="pt">${pic(x)}<div><h5>${x.n}</h5><span class="cl">${x.c}</span></div></div><div><p class="mo">${x.m}</p><dl class="dgl">${[["PK",x.pk,""],["ใช้กับ",x.u,""],["ADR",x.a,"ad"],["ห้าม/ระวัง",x.ci,"ci"],["ยาตีกัน",x.x,"dd"],["ขนาดยา",x.d,""],["แกะชื่อ",x.nm,""],["ชื่อการค้า",x.b,""]].map(r=>`<div class="${r[2]}"><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join("")}</dl><a class="lk" href="https://claude.ai/artifact/FbMm8nLhVzbcjyMBEpLHvF#${D.code}-${no}" target="_blank" rel="noopener">ดูต้นฉบับ ${x.n} ใน DRUG CITY ↗</a></div>`;};
    bs.forEach(y=>y.onclick=()=>show(+y.dataset.i));show(0);
  },
  warn(el,b){el.className="warn";el.innerHTML=`<b class="h">⚠ ข้อควรรู้ · </b><span>${b.b}</span>`;if(RC.cloze(el.querySelector("span"))){const p=document.createElement("small");p.className="muted";p.style.cssText="display:block;margin-top:4px";p.textContent="นึกคำที่ซ่อนก่อน แล้วแตะเพื่อเปิด";el.appendChild(p);}},
  an(el,b){el.className="ana";el.innerHTML=`<span class="ic" aria-hidden="true">💡</span><div><b>${b.t||"นึกภาพแบบนี้"}</b>${b.b}</div>`;},
  p(el,b){el.innerHTML=`<p>${b.b}</p>`;}
};
/* ข้อเท็จจริงหลายข้อในกล่องแนะนำ แยกบรรทัดละข้อ */
const IXF=t=>{t=t.replace(/\([^()]*\)/g,m=>m.replace(/ · /g,", "));const q=t.split(" · ");if(q.length<2)return t;const m=/^([^<:]*:) (.+)$/.exec(q[0]);if(m)q[0]=m[2];return (m?m[1]:"")+"<ul>"+q.map(x=>"<li>"+x+"</li>").join("")+"</ul>";};
C.lab=function(host){
  host.innerHTML=`<div class="lab-h"><h2>ลองเล่น: ${C.labTitle||C.title}</h2><p>${C.labSub||"ทายก่อนเปิดเสมอ ผิดได้ไม่เป็นไร ข้อที่พลาดจะกลับมาถามใหม่"}</p></div>`+
    C.topics.map((t,i)=>`<div class="card" id="${t.id}"><h3 style="font-size:19px;margin-bottom:10px">${i+1} · ${t.t}</h3>${t.ix?`<div class="ix"><div><b>หัวข้อนี้บอกอะไร</b><span>${IXF(t.ix[0])}</span></div><div><b>นึกภาพแบบนี้</b><span>${IXF(t.ix[1])}</span></div><div><b>เชื่อมกับ</b><span>${IXF(t.ix[2])}</span></div></div>`:""}<div class="anbox" data-an="${t.id}"></div><div data-bk></div><div class="gate" data-gate="${t.id}"></div>${t.src?`<p class="muted" style="font-size:12.5px;margin-top:12px">${esc(t.src)}</p>`:""}</div>`).join("");
  C.topics.forEach(t=>{const box=host.querySelector(`#${t.id} [data-bk]`);
    (t.b||[]).forEach(b=>{const w=document.createElement("div");w.className="gb";if(b.t&&!["warn","an"].includes(b.k))w.innerHTML=`<h4>${b.t}</h4>`;const el=document.createElement("div");w.appendChild(el);box.appendChild(w);
      try{(R[b.k]||R.p)(el,b);}catch(e){console.error(e);}});});
  /* ด่านท้ายหัวข้อ: 2 ข้อของหัวข้อนี้ + 1 ข้อจากหัวข้อก่อน (สลับเรื่อง) นึกก่อนเห็นตัวเลือก */
  const BK=(window.XK_BANK||[]).filter(q=>q.o&&q.a===0),secQ=n=>shuffle(BK.filter(q=>q.sec===n));
  C.topics.forEach((t,ti)=>{const g=host.querySelector(`[data-gate="${t.id}"]`);
    const run=()=>{const pv=ti?C.topics[Math.floor(Math.random()*ti)]:null;const L=secQ(t.t).slice(0,pv?2:3).concat(pv?secQ(pv.t).slice(0,1).map(q=>Object.assign({_p:1},q)):[]);let i=0,ok=0;
      if(!L.length){g.remove();return;}
      const nx=()=>{if(i>=L.length){g.dataset.done="1";g.innerHTML=`<div class="rc"><span class="rc-k">ด่านท้ายหัวข้อ</span><p class="rc-q">ผ่าน ${ok}/${L.length} ข้อ</p><div class="rc-b"><button type="button">ลองอีกชุด</button></div></div>`;g.querySelector("button").onclick=run;return;}
        const q=L[i];RC.ask(g,{q:q.q,o:q.o,e:q.e,s:q.s,c:C.id},{k:`ด่านท้ายหัวข้อ ${i+1}/${L.length}${q._p?" · ย้อนถามเรื่องก่อนหน้า":""}`,hold:1,next:i<L.length-1?"ข้อต่อไป →":"ดูผล →"},r=>{if(r==="ok")ok++;i++;nx();});};
      nx();};
    run();});
  /* ▶ one step-by-step animation per topic (anim-kit-3 + ANS + RQ) */
  const ANL=(window.ANS&&window.ANS[C.id])||[];
  const mot=()=>{let v=null;try{v=localStorage.getItem("dcity-motion")}catch(e){}return v==null?!matchMedia("(prefers-reduced-motion: reduce)").matches:v==="1";};
  host.querySelectorAll(".anbox[data-an]").forEach(bx=>{const sc=ANL.find(x=>x.tp===bx.dataset.an);if(!sc||!window.ANIM){bx.remove();return;}
    const tt=C.topics.find(x=>x.id===sc.tp);if(!sc.s&&tt&&tt.src)sc.s=String(tt.src).replace(/^ที่มา:\s*/,"");
    try{bx._an=ANIM.mount(bx,sc,{accent:C.accent,motion:mot,c:C.id,ask:((window.RQ||{}).anim||{})[C.id]&&RQ.anim[C.id][sc.tp]});}catch(e){console.error(e);bx.remove();}});
};
})();
