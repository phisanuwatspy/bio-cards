/* ▶ Explore animation kit · ANM.mount(afterEl, def, accent)
   def.kind: "steps" (default) | "slider" | "lab"
   objs: {id:{k:"ball|box|txt|line|arrow|path|char|tube|hex", x,y, o,sc,rot, f(fill), t(label), ...}}
   steps: [{c:"caption html", s:"slide", set:{id:{x,y,o,sc,rot,f,t}}, fx:{id:"pulse|shake|glow"}}]
   slider: sl:{min,max,step,v,lab,fmt(v),marks:[[v,label]]}, up:(v,S)=>{S.set(id,{...});S.cap(html)}
   lab: lab:{samples:[[id,label]], tests:[{l, s, what, res:{id:[colour,text]}}]}
   ana: {x:"analogy html", c:["#colour",...]} → เปรียบเทียบชีวิตจริง */
(function(){
"use strict";
const NS="http://www.w3.org/2000/svg",W=560,H=300;
const INK="#241c37",MUT="#5f5775",LINE="#c9c2d6";
function mk(t,a,p,tx){const e=document.createElementNS(NS,t);for(const k in a)if(a[k]!=null)e.setAttribute(k,a[k]);if(tx!=null)e.textContent=tx;if(p)p.appendChild(e);return e;}
function css(){if(document.getElementById("anmcss"))return;const s=document.createElement("style");s.id="anmcss";s.textContent=`
.anm{border:1.5px solid color-mix(in srgb,var(--anm) 35%,var(--line));background:linear-gradient(180deg,color-mix(in srgb,var(--anm) 6%,var(--surface)),var(--surface) 60%);margin-bottom:16px}
.anm .anm-h{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px}
.anm .anm-tag{font:700 12px/1 var(--font-mono,monospace);letter-spacing:.06em;color:#fff;background:var(--anm);border-radius:999px;padding:6px 10px}
.anm .anm-h h3{margin:0;font-size:19px;line-height:1.35;flex:1;min-width:0}
.anm .anm-st{display:block;width:100%;max-width:720px;margin:4px auto 0;height:auto;background:color-mix(in srgb,var(--anm) 4%,#fff);border:1px solid var(--line);border-radius:14px;touch-action:manipulation}
.anm .anm-st g.o{transition:transform .75s cubic-bezier(.4,.1,.2,1),opacity .55s ease;transform-origin:0 0;transform-box:view-box}
.anm .anm-st .fil{transition:fill .6s ease,stroke .6s ease}
.anm .anm-st.nomo g.o,.anm .anm-st.nomo .fil{transition:none}
.anm .anm-st text{font-family:var(--font-body,"IBM Plex Sans Thai Looped",sans-serif);paint-order:stroke;stroke:transparent}
.anm .anm-st g.pulse{animation:anmP 1s ease 2}
.anm .anm-st g.shake{animation:anmS .5s ease 2}
.anm .anm-st g.glow .fil{filter:drop-shadow(0 0 6px var(--anm))}
.anm .anm-st .flow{stroke-dasharray:7 6;animation:anmF 1s linear infinite}
.anm .anm-st.nomo .flow,.anm .anm-st.nomo g.pulse,.anm .anm-st.nomo g.shake{animation:none}
@keyframes anmP{50%{opacity:.35}}
@keyframes anmS{25%{translate:-5px 0}75%{translate:5px 0}}
@keyframes anmF{to{stroke-dashoffset:-26}}
.anm .anm-cap{min-height:3.3em;margin:10px 0 0;padding:10px 14px;border-radius:12px;background:var(--sunk,#f0ebf4);line-height:1.6;font-size:16px}
.anm .anm-cap b.k{display:inline-block;min-width:2.6em;color:var(--anm)}
.anm .anm-ctl{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:10px}
.anm .anm-b{min-height:44px;min-width:44px;padding:8px 14px;border-radius:12px;border:1px solid var(--line);background:var(--surface);font:600 15px/1 var(--font-body,inherit);color:var(--ink);cursor:pointer}
.anm .anm-b.pri{background:var(--anm);border-color:var(--anm);color:#fff;min-width:96px}
.anm .anm-b:disabled{opacity:.4;cursor:default}
.anm .anm-dots{display:flex;gap:6px;flex-wrap:wrap;margin-left:4px}
.anm .anm-dots button{width:28px;height:28px;border-radius:50%;border:1.5px solid var(--line);background:var(--surface);font:600 12px/1 var(--font-body,inherit);color:var(--muted);cursor:pointer;padding:0}
.anm .anm-dots button[aria-current="true"]{background:var(--anm);border-color:var(--anm);color:#fff}
.anm .anm-sl{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;margin-top:10px}
.anm .anm-sl input{width:100%;accent-color:var(--anm);min-height:36px}
.anm .anm-sl output{font:700 16px/1 var(--font-mono,monospace);color:var(--anm);min-width:4.5em;text-align:right}
.anm .anm-sl label{font-weight:600;font-size:15px}
.anm .anm-mk{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.anm .anm-mk button{min-height:36px;padding:6px 10px;border-radius:999px;border:1px solid var(--line);background:var(--surface);font:500 13.5px/1.2 var(--font-body,inherit);color:var(--ink);cursor:pointer}
.anm .anm-ana{display:flex;gap:12px;align-items:flex-start;margin-top:12px;padding:10px 14px;border-radius:12px;border:1px dashed color-mix(in srgb,var(--anm) 50%,var(--line));background:var(--surface)}
.anm .anm-ana svg{flex:none;width:44px;height:44px}
.anm .anm-ana div{line-height:1.6;font-size:15px}
.anm .anm-ana b{color:var(--anm)}
.anm .anm-note{font-size:12.5px;color:var(--muted);margin-top:6px}
.anm .slide{font-size:12px}
@media (max-width:560px){.anm .anm-cap{font-size:15px}.anm .anm-dots button{width:26px;height:26px}}`;document.head.appendChild(s);}
const motion=()=>{try{return !(window.M12&&M12.motion&&!M12.motion())}catch(e){return true}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const SLD=s=>s?` <span class="slide">สไลด์ ${esc(s)}</span>`:"";
const EXT=' <span class="extra">ข้อมูลเสริม</span>';

/* ---------- shapes ---------- */
function lbl(g,o,y,fs,fill){if(o.t==null)return;const t=mk("text",{x:0,y:y,"text-anchor":"middle","dominant-baseline":"central","font-size":fs,"font-weight":o.b===0?500:700,fill:fill,class:"lbl"},g,o.t);return t;}
function shape(g,o,acc){
  const f=o.f||acc,st=o.st||null;
  switch(o.k){
  case "ball":{const r=o.r||22;mk("circle",{r,class:"fil",style:`fill:${f}`,stroke:st||"none","stroke-width":2},g);lbl(g,o,0,o.fs||(r>=22?16:13),o.tc||"#fff");break;}
  case "box":{const w=o.w||120,h=o.h||52;mk("rect",{x:-w/2,y:-h/2,width:w,height:h,rx:o.rx!=null?o.rx:12,class:"fil",style:`fill:${o.f||"#fff"}`,stroke:st||LINE,"stroke-width":o.sw||2,"stroke-dasharray":o.dash||null},g);lbl(g,o,0,o.fs||16,o.tc||INK);break;}
  case "txt":{const t=mk("text",{x:0,y:0,"text-anchor":o.a||"middle","dominant-baseline":"central","font-size":o.fs||17,"font-weight":o.b?700:500,class:"lbl fil",style:`fill:${o.f||INK}`},g,o.t||"");break;}
  case "line":case "arrow":{const l=mk("line",{x1:0,y1:0,x2:o.x2!=null?o.x2:60,y2:o.y2||0,class:"fil"+(o.flow?" flow":""),style:`stroke:${o.f||MUT}`,"stroke-width":o.w||3,"stroke-dasharray":o.dash||null,"stroke-linecap":"round","marker-end":o.k==="arrow"?`url(#${g.dataset.mid})`:null},g);if(o.t!=null){mk("text",{x:(o.x2!=null?o.x2:60)/2+(o.tx||0),y:(o.y2||0)/2+(o.ty!=null?o.ty:-12),"text-anchor":"middle","dominant-baseline":"central","font-size":o.fs||14,"font-weight":700,fill:o.tc||o.f||MUT,class:"lbl"},g,o.t);}break;}
  case "grp":{(o.parts||[]).forEach(q=>{const sg=mk("g",{transform:`translate(${q.x||0} ${q.y||0}) rotate(${q.rot||0})`},g);sg.dataset.mid=g.dataset.mid;shape(sg,q,acc);});break;}
  case "path":{mk("path",{"marker-end":o.arrow?`url(#${g.dataset.mid})`:null,d:o.d,class:"fil"+(o.flow?" flow":""),style:`fill:${o.f||"none"};stroke:${st||(o.f?"none":MUT)}`,"stroke-width":o.sw||3,"stroke-linecap":"round","stroke-linejoin":"round","stroke-dasharray":o.dash||null},g);if(o.t!=null)lbl(g,o,o.ty||0,o.fs||15,o.tc||INK);break;}
  case "hex":{const r=o.r||30,n=o.n||6,pts=[];for(let i=0;i<n;i++){const a=Math.PI/180*(360/n*i-90+(o.ro||0));pts.push((r*Math.cos(a)).toFixed(1)+","+(r*Math.sin(a)).toFixed(1));}
    mk("polygon",{points:pts.join(" "),class:"fil",style:`fill:${o.f||"#fff"};stroke:${st||acc}`,"stroke-width":2.5},g);lbl(g,o,0,o.fs||14,o.tc||INK);break;}
  case "char":{const r=o.r||26;mk("ellipse",{cx:0,cy:0,rx:r,ry:r*1.05,class:"fil",style:`fill:${f}`},g);
    mk("circle",{cx:-r*.33,cy:-r*.18,r:r*.2,fill:"#fff"},g);mk("circle",{cx:r*.33,cy:-r*.18,r:r*.2,fill:"#fff"},g);
    mk("circle",{cx:-r*.28,cy:-r*.15,r:r*.1,fill:INK},g);mk("circle",{cx:r*.38,cy:-r*.15,r:r*.1,fill:INK},g);
    mk("path",{d:`M${-r*.3} ${r*.28} Q0 ${r*(o.sad?.12:.55)} ${r*.3} ${r*.28}`,fill:"none",stroke:INK,"stroke-width":2.2,"stroke-linecap":"round"},g);
    if(o.t!=null)mk("text",{x:0,y:r*1.05+14,"text-anchor":"middle","dominant-baseline":"central","font-size":o.fs||14,"font-weight":700,fill:INK,class:"lbl"},g,o.t);break;}
  case "tube":{mk("path",{d:"M-18 -58 L-18 34 Q-18 56 0 56 Q18 56 18 34 L18 -58",fill:"#fff",stroke:INK,"stroke-width":2.5},g);
    mk("path",{d:"M-16 -12 L-16 34 Q-16 54 0 54 Q16 54 16 34 L16 -12 Z",class:"fil",style:`fill:${o.f||"#E9EEF0"}`},g);
    if(o.t!=null)mk("text",{x:0,y:o.ly||76,"text-anchor":"middle","dominant-baseline":"central","font-size":o.fs||14,"font-weight":700,fill:INK,class:"lbl"},g,o.t);break;}
  }
}
function build(svg,objs,acc){
  const mid="anmA"+Math.random().toString(36).slice(2,8);
  const defs=mk("defs",{},svg);const m=mk("marker",{id:mid,viewBox:"0 0 10 10",refX:8,refY:5,markerWidth:7,markerHeight:7,orient:"auto-start-reverse"},defs);mk("path",{d:"M0 0 L10 5 L0 10 z",fill:MUT},m);
  const G={};
  for(const id in objs){const o=objs[id];const g=mk("g",{class:"o","data-id":id},svg);g.dataset.mid=mid;shape(g,o,acc);G[id]=g;}
  return G;
}
function apply(G,S,id){const g=G[id],s=S[id];if(!g||!s)return;
  g.style.transform=`translate(${s.x||0}px,${s.y||0}px) rotate(${s.rot||0}deg) scale(${s.sc==null?1:s.sc})`;
  g.style.opacity=s.o==null?1:s.o;
  if(s.f!=null)g.querySelectorAll(".fil").forEach(e=>{if(e.tagName==="line"||(e.tagName==="path"&&e.style.fill==="none"))e.style.stroke=s.f;else e.style.fill=s.f;});
  if(s.t!=null){const t=g.querySelector(".lbl");if(t&&t.textContent!==String(s.t))t.textContent=s.t;}
}
function base(objs){const S={};for(const id in objs){const o=objs[id];S[id]={x:o.x||0,y:o.y||0,o:o.o==null?1:o.o,sc:o.sc==null?1:o.sc,rot:o.rot||0};}return S;}
function anaHTML(a,acc){if(!a)return"";const c=a.c||[acc];
  const ic=`<svg viewBox="-30 -30 60 60" aria-hidden="true"><ellipse rx="24" ry="25" fill="${c[0]}"/><circle cx="-8" cy="-4" r="5" fill="#fff"/><circle cx="8" cy="-4" r="5" fill="#fff"/><circle cx="-7" cy="-3" r="2.5" fill="${INK}"/><circle cx="9" cy="-3" r="2.5" fill="${INK}"/><path d="M-8 8 Q0 15 8 8" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/></svg>`;
  return `<div class="anm-ana">${ic}<div><b>เปรียบเทียบชีวิตจริง</b> · ${a.x}</div></div>`;}

function mount(after,def,acc){
  css();acc=acc||"#1F6F6B";
  const card=document.createElement("div");card.className="card anm";card.style.setProperty("--anm",acc);
  const kind=def.kind||"steps";
  const tag=kind==="slider"?"ลองเลื่อน":kind==="lab"?"แลปจำลอง":"▶ Animation";
  card.innerHTML=`<div class="anm-h"><span class="anm-tag">${tag}</span><h3>${esc(def.t)}${SLD(def.s)}</h3></div>`;
  const svg=mk("svg",{viewBox:`0 0 ${W} ${def.h||H}`,class:"anm-st",role:"img","aria-label":def.t},card);
  if(!motion())svg.classList.add("nomo");
  const cap=document.createElement("p");cap.className="anm-cap";cap.setAttribute("aria-live","polite");
  const objs=Object.assign({},def.objs||{});
  if(kind==="lab")labObjs(def,objs);
  const G=build(svg,objs,acc);
  let S=base(objs);
  const applyAll=()=>{for(const id in G)apply(G,S,id);};
  const fx=(m)=>{if(!m)return;for(const id in m){const g=G[id];if(!g)continue;g.classList.remove("pulse","shake","glow");void g.getBoundingClientRect();g.classList.add(m[id]);}};
  const clearFx=()=>{for(const id in G)G[id].classList.remove("pulse","shake","glow");};
  card.appendChild(cap);
  if(kind==="steps"){
    const st=def.steps,n=st.length;let i=0,timer=null;
    const ctl=document.createElement("div");ctl.className="anm-ctl";
    ctl.innerHTML=`<button type="button" class="anm-b" data-a="prev" aria-label="ขั้นก่อนหน้า">←</button><button type="button" class="anm-b pri" data-a="play">▶ เล่น</button><button type="button" class="anm-b" data-a="next" aria-label="ขั้นถัดไป">→</button><div class="anm-dots">${st.map((_,k)=>`<button type="button" data-k="${k}" aria-label="ขั้นที่ ${k+1}">${k+1}</button>`).join("")}</div>`;
    card.appendChild(ctl);
    const go=k=>{i=Math.max(0,Math.min(n-1,k));S=base(objs);for(let j=0;j<=i;j++){const set=st[j].set||{};for(const id in set)S[id]=Object.assign(S[id]||{},set[id]);}
      clearFx();applyAll();fx(st[i].fx);
      cap.innerHTML=`<b class="k">${i+1}/${n}</b> ${st[i].c}${SLD(st[i].s)}`;
      ctl.querySelector('[data-a="prev"]').disabled=i===0;ctl.querySelector('[data-a="next"]').disabled=i===n-1;
      ctl.querySelectorAll(".anm-dots button").forEach((b,k)=>b.setAttribute("aria-current",String(k===i)));};
    const stop=()=>{if(timer){clearInterval(timer);timer=null;}ctl.querySelector('[data-a="play"]').textContent="▶ เล่น";};
    const play=()=>{if(timer){stop();return;}if(i>=n-1)go(0);ctl.querySelector('[data-a="play"]').textContent="⏸ หยุด";
      timer=setInterval(()=>{if(!card.isConnected||card.closest("[hidden]")){stop();return;}if(i>=n-1){stop();return;}go(i+1);},def.ms||2800);};
    ctl.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const a=b.dataset.a;
      if(a==="play")play();else{stop();if(a==="prev")go(i-1);else if(a==="next")go(i+1);else if(b.dataset.k!=null)go(+b.dataset.k);}});
    applyAll();requestAnimationFrame(()=>go(0));
  }else if(kind==="slider"){
    const sl=def.sl,id="anmS"+Math.random().toString(36).slice(2,7);
    const box=document.createElement("div");box.className="anm-sl";
    box.innerHTML=`<label for="${id}">${sl.lab}</label><input id="${id}" type="range" min="${sl.min}" max="${sl.max}" step="${sl.step||1}" value="${sl.v}"><output></output>`;
    card.insertBefore(box,cap);
    if(sl.marks){const mkb=document.createElement("div");mkb.className="anm-mk";mkb.innerHTML=sl.marks.map(([v,l])=>`<button type="button" data-v="${v}">${l}</button>`).join("");card.insertBefore(mkb,cap);
      mkb.addEventListener("click",e=>{const b=e.target.closest("button");if(b){inp.value=b.dataset.v;upd();}});}
    const inp=box.querySelector("input"),out=box.querySelector("output");
    const API={set:(k,p)=>{S[k]=Object.assign(S[k]||{},p);apply(G,S,k);},cap:h=>{cap.innerHTML=h;},fx:m=>{clearFx();fx(m);}};
    const upd=()=>{const v=+inp.value;out.textContent=sl.fmt?sl.fmt(v):v;def.up(v,API);};
    inp.addEventListener("input",upd);applyAll();upd();
  }else if(kind==="lab"){
    applyAll();
    const L=def.lab;const ctl=document.createElement("div");ctl.className="anm-mk";
    ctl.innerHTML=L.tests.map((t,k)=>`<button type="button" data-k="${k}">หยด ${esc(t.l)}</button>`).join("")+`<button type="button" data-k="-1">ล้างหลอด</button>`;
    card.insertBefore(ctl,cap);let busy=0;
    const reset=()=>{L.samples.forEach(([sid])=>{S["t_"+sid].f=L.blank||"#E9EEF0";apply(G,S,"t_"+sid);});S.drop.o=0;apply(G,S,"drop");};
    cap.innerHTML=L.intro||"เลือกสารทดสอบด้านบน แล้วดูว่าหลอดไหนเปลี่ยนสี";
    ctl.addEventListener("click",e=>{const b=e.target.closest("button");if(!b||busy)return;const k=+b.dataset.k;reset();
      if(k<0){cap.innerHTML=L.intro||"ล้างหลอดแล้ว เลือกสารทดสอบใหม่";return;}
      const t=L.tests[k];busy=1;ctl.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
      cap.innerHTML=`<b class="k">${esc(t.l)}</b> กำลังหยดทีละหลอด…`;
      const xs=L.samples.map((_,j)=>labX(L.samples.length,j));const dt=motion()?520:0;
      L.samples.forEach(([sid],j)=>setTimeout(()=>{S.drop={x:xs[j],y:40,o:1};apply(G,S,"drop");
        setTimeout(()=>{const r=t.res[sid];S["t_"+sid].f=r?r[0]:(L.blank||"#E9EEF0");apply(G,S,"t_"+sid);if(r)fx({["t_"+sid]:"glow"});},dt*.5);},dt*j));
      setTimeout(()=>{S.drop.o=0;apply(G,S,"drop");busy=0;
        const pos=L.samples.filter(([sid])=>t.res[sid]).map(([sid,l])=>`<b>${esc(l)}</b> (${t.res[sid][1]})`);
        cap.innerHTML=`<b class="k">${esc(t.l)}</b> ตรวจ <b>${t.what}</b> → ${pos.length?"ผลบวก: "+pos.join(" · "):"ไม่มีหลอดไหนให้ผลบวก"}${t.note?" · "+t.note:""}${SLD(t.s)}`;},dt*L.samples.length+dt*.6);
    });
  }
  if(def.ana)card.insertAdjacentHTML("beforeend",anaHTML(def.ana,acc));
  if(def.note)card.insertAdjacentHTML("beforeend",`<p class="anm-note">${def.note}</p>`);
  if(after&&after.parentNode)after.parentNode.insertBefore(card,after.nextSibling);
  return card;
}
function labX(n,j){const gap=Math.min(88,(W-80)/n);return W/2-gap*(n-1)/2+gap*j;}
function labObjs(def,objs){const L=def.lab,n=L.samples.length;
  L.samples.forEach(([sid,l],j)=>{objs["t_"+sid]={k:"tube",x:labX(n,j),y:140,t:l,f:L.blank||"#E9EEF0",fs:16,ly:n>4&&j%2?102:76};});
  objs.drop={k:"path",d:"M-7 -34 L7 -34 L7 4 L0 18 L-7 4 Z",f:"#9AA7B3",st:INK,sw:2,x:labX(n,0),y:40,o:0};
}
window.ANM={mount,EXT};
})();
