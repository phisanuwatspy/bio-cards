/* anim-1.js — interactive animations at the top of each Explore topic.
   Data: window.ANI = { topicId: { mode:'step'|'slide'|'tap', t, h, els:[…], steps|tap|slide } }
   Element kinds: box · cell · nuc · dot · arr · line · txt · bar · mark · band
   State props: x y o sc hl l c v                                                  */
(function(){
const C=window.CH;if(!C||!C.lab)return;
const PAL={bl:['#DCE8F7','#2B5A9A'],rd:['#F8DED8','#B0412D'],gr:['#DCF0E6','#2E7566'],yl:['#FBEFC8','#7F6410'],
  pu:['#EFDFF1','#894587'],or:['#FBE3CF','#A3561A'],gy:['#ECEEF2','#5B6474'],te:['#D8F0EE','#1F6F6A']};
const pc=k=>PAL[k]||PAL.gy;
const NS="http://www.w3.org/2000/svg";
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m]));
const motionOn=()=>{try{const v=localStorage.getItem("apf-motion");if(v!=null)return v==="1";}catch(e){}return !(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);};

const css=`
.an2{margin:0 0 16px;border:1px solid color-mix(in srgb,var(--a) 30%,var(--line,#e3e6ec));border-radius:16px;overflow:hidden;background:#fff}
.an2-h{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:10px 14px;background:color-mix(in srgb,var(--a) 8%,#fff);border-bottom:1px solid color-mix(in srgb,var(--a) 18%,var(--line,#e3e6ec))}
.an2-h b{font-size:15.5px;color:color-mix(in srgb,var(--a) 85%,#000)}
.an2-h .md{font-size:12.5px;font-weight:600;padding:2px 9px;border-radius:99px;background:#fff;border:1px solid color-mix(in srgb,var(--a) 35%,#ddd);color:color-mix(in srgb,var(--a) 80%,#000)}
.an2-st{background:#FBFAF7;display:flex;justify-content:center;padding:6px 6px 0}
.an2-st svg{width:100%;max-width:640px;height:auto;display:block;overflow:visible;font-family:inherit}
.an2 .ae{transition:transform .8s cubic-bezier(.45,.1,.2,1),opacity .55s ease}
.an2.nm .ae,.an2.nm .ae *,.an2.init .ae,.an2.init .ae *{transition:none!important;animation:none!important}
.an2 .ae.hl>.sh{stroke-width:3.2;filter:drop-shadow(0 0 5px color-mix(in srgb,var(--glow,#f5b400) 70%,transparent))}
.an2 .ae.hl{animation:anPulse 1.6s ease-in-out infinite}
@keyframes anPulse{50%{filter:brightness(1.06)}}
.an2 .ae.tp{cursor:pointer}.an2.tapm .ae:not(.tp){pointer-events:none}
.an2 .ae.tp:focus{outline:none}.an2 .ae.tp:focus-visible>.sh{stroke-dasharray:4 3}
.an2 .ae.tp.cue>.sh{animation:anCue 1.8s ease-in-out infinite}
@keyframes anCue{50%{stroke-width:3}}
.an2 .flow{stroke-dasharray:6 6;animation:anFlow 1s linear infinite}
@keyframes anFlow{to{stroke-dashoffset:-12}}
.an2 .bfill{transition:transform .7s ease}
.an2-cap{padding:12px 16px 4px;font-size:15.5px;line-height:1.6;min-height:62px}
.an2-cap .n{display:inline-block;font-size:12.5px;font-weight:700;color:#fff;background:var(--a);border-radius:99px;padding:1px 9px;margin-right:6px;vertical-align:1px}
.an2-cap b{color:color-mix(in srgb,var(--a) 85%,#000)}
.an2-ctl{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:8px 14px 14px}
.an2-ctl button{min-height:44px;min-width:44px;padding:0 14px;border-radius:12px;border:1px solid var(--line,#dfe3ea);background:#fff;font:inherit;font-size:15px;font-weight:600;color:#1d2433;cursor:pointer}
.an2-ctl button.pri{background:var(--a);border-color:var(--a);color:#fff}
.an2-ctl button:disabled{opacity:.4;cursor:default}
.an2-dots{display:flex;gap:5px;margin-left:auto;flex-wrap:wrap}
.an2-dots i{width:9px;height:9px;border-radius:50%;background:color-mix(in srgb,var(--a) 22%,#e6e8ee);cursor:pointer}
.an2-dots i.on{background:var(--a);transform:scale(1.25)}
.an2-sl{display:grid;gap:4px;padding:6px 16px 14px}
.an2-sl label{font-size:14px;font-weight:700;color:color-mix(in srgb,var(--a) 85%,#000)}
.an2-sl input{width:100%;height:44px;accent-color:var(--a)}
.an2-tk{display:flex;justify-content:space-between;font-size:12.5px;color:#5b6474}
.an2-hint{font-size:13px;color:#5b6474;padding:0 16px 12px}
@media(max-width:560px){.an2{margin-inline:-12px;border-radius:12px}.an2-st{padding:4px 0 0}.an2-dots{margin-left:0;width:100%}.an2-cap{font-size:15px}}
`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

function el(tag,at,par){const e=document.createElementNS(NS,tag);for(const k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e;}
function text(par,x,y,s,o={}){const t=el("text",{x,y,"text-anchor":o.a||"middle","dominant-baseline":"central","font-size":o.fs||14,"font-weight":o.fw||600,fill:o.fill||"#1d2433"},par);t.textContent=s;return t;}

/* draw one element; returns {g,lab} */
function draw(svg,d){
  const g=el("g",{class:"ae","data-id":d.id||""},svg);const [f,s]=pc(d.c);
  const k=d.k||"box";g._d=d;
  if(k==="arr"||k==="line"){
    const dx=d.x2-d.x1,dy=d.y2-d.y1,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L;
    const p=el(d.cv?"path":"line",d.cv?{d:`M${d.x1},${d.y1} Q${d.cv[0]},${d.cv[1]} ${d.x2},${d.y2}`,fill:"none"}:{x1:d.x1,y1:d.y1,x2:k==="arr"?d.x2-ux*(d.inh?2:6):d.x2,y2:k==="arr"?d.y2-uy*(d.inh?2:6):d.y2},g);
    p.setAttribute("stroke",d.inh?"#B0412D":s);p.setAttribute("stroke-width",d.w||2.4);p.setAttribute("stroke-linecap","round");p.classList.add("sh");
    if(d.fl)p.classList.add("flow");else if(d.dash)p.setAttribute("stroke-dasharray","5 5");
    if(k==="arr"){
      let ex=d.x2,ey=d.y2,vx=ux,vy=uy;if(d.cv){const tx=d.x2-d.cv[0],ty=d.y2-d.cv[1],tl=Math.hypot(tx,ty)||1;vx=tx/tl;vy=ty/tl;}
      if(d.inh)el("line",{x1:ex-vy*8,y1:ey+vx*8,x2:ex+vy*8,y2:ey-vx*8,stroke:"#B0412D","stroke-width":3.2,"stroke-linecap":"round"},g);
      else el("path",{d:`M${ex},${ey} L${ex-vx*10-vy*5},${ey-vy*10+vx*5} L${ex-vx*10+vy*5},${ey-vy*10-vx*5}Z`,fill:s},g);
    }
    if(d.l){const mx=d.lx!=null?d.lx:(d.cv?(d.x1+2*d.cv[0]+d.x2)/4:(d.x1+d.x2)/2)+(d.ox||0),my=d.ly!=null?d.ly:(d.cv?(d.y1+2*d.cv[1]+d.y2)/4:(d.y1+d.y2)/2)+(d.oy||0);
      const bg=el("rect",{rx:5,fill:"#FBFAF7"},g);const t=text(g,mx,my,d.l,{fs:d.fs||12.5,fill:d.inh?"#9A2F1F":s,fw:700});g._tbg=[bg,t];}
    return g;}
  const inner=el("g",{},g);g._in=inner;
  if(k==="txt"){const t=text(inner,0,0,d.l,{a:d.a||"middle",fs:d.fs||13,fw:d.fw||700,fill:d.col||pc(d.c)[1]});g._lab=t;}
  else if(k==="dot"){el("circle",{r:d.r||8,fill:s,stroke:"#fff","stroke-width":1.5,class:"sh"},inner);if(d.l){const t=text(inner,d.lo?0:0,d.lo?-(d.r||8)-8:0,d.l,{fs:d.fs||(d.lo?12:10.5),fill:d.lo?s:"#fff",fw:700});g._lab=t;}}
  else if(k==="mark"){const r=d.r||9;el("circle",{r:r+3,fill:"#fff",stroke:"#B0412D","stroke-width":2,class:"sh"},inner);el("path",{d:`M${-r/2},${-r/2}L${r/2},${r/2}M${r/2},${-r/2}L${-r/2},${r/2}`,stroke:"#B0412D","stroke-width":3,"stroke-linecap":"round"},inner);}
  else if(k==="nuc"){el("ellipse",{rx:d.w/2,ry:d.h/2,fill:f,stroke:s,"stroke-width":1.8,"stroke-dasharray":"4 3",class:"sh"},inner);if(d.l){g._lab=text(inner,0,-d.h/2+12,d.l,{fs:11.5,fill:s});}}
  else if(k==="bar"){const w=d.w||16,h=d.h||60;el("rect",{x:-w/2,y:-h,width:w,height:h,rx:4,fill:"#fff",stroke:s,"stroke-width":1.5,class:"sh"},inner);
    const fr=el("rect",{x:-w/2+2,y:-h+2,width:w-4,height:h-4,rx:3,fill:s,class:"bfill"},inner);fr.style.transformBox="fill-box";fr.style.transformOrigin="50% 100%";g._bar=fr;
    if(d.l)g._lab=text(inner,0,14,d.l,{fs:12.5,fill:s,fw:700});}
  else { /* box · cell · band */
    const w=d.w||86,h=d.h||(d.s?40:32),r=k==="cell"?22:k==="band"?h/2:9;
    const rc=el("rect",{x:-w/2,y:-h/2,width:w,height:h,rx:r,fill:k==="band"?f:(k==="cell"?"#fff":f),stroke:s,"stroke-width":k==="cell"?3:1.6,class:"sh"},inner);
    if(k==="cell")el("rect",{x:-w/2+5,y:-h/2+5,width:w-10,height:h-10,rx:r-4,fill:f,"fill-opacity":.45,stroke:s,"stroke-opacity":.35,"stroke-width":1},inner);
    g._rc=rc;g._w=w;g._h=h;
    if(d.l!=null){const ty=k==="cell"||k==="band"?(d.ly!=null?d.ly:-h/2+14):(d.s?-8:0);const t=text(inner,k==="cell"&&d.la==="start"?-w/2+12:0,ty,d.l,{fs:d.fs||(k==="cell"?13:14),a:k==="cell"&&d.la==="start"?"start":"middle",fill:k==="cell"||k==="band"?s:"#1d2433",fw:700});g._lab=t;}
    if(d.s){g._sub=text(inner,0,9.5,d.s,{fs:11.5,fw:500,fill:"#4a5364"});}
  }
  return g;
}
function fit(svg){ /* widen boxes to their text, place arrow label backgrounds */
  svg.querySelectorAll(".ae").forEach(g=>{
    if(g._rc&&(g._lab||g._sub)&&g._d.k!=="cell"&&g._d.k!=="band"){[g._lab,g._sub].forEach(t=>{if(t&&t.dataset.fs)t.setAttribute("font-size",t.dataset.fs)});let tw=0;[g._lab,g._sub].forEach(t=>{if(t)try{tw=Math.max(tw,t.getBBox().width)}catch(e){}});
      const VW=svg.viewBox.baseVal.width||400,cx=g._d.x||0,mx=Math.max(40,2*Math.min(cx-3,VW-3-cx));let w=Math.max(g._w,tw+16);
      if(w>mx&&tw+16>mx){const f=Math.min(1,Math.max(.72,(mx-12)/tw));[g._lab,g._sub].forEach(t=>{if(t){const b=+(t.dataset.fs||t.getAttribute("font-size"));t.dataset.fs=b;t.setAttribute("font-size",(b*f).toFixed(2));}});}
      if(w>mx)w=mx;
      g._rc.setAttribute("x",-w/2);g._rc.setAttribute("width",w);}
    if(g._tbg){try{const b=g._tbg[1].getBBox();g._tbg[0].setAttribute("x",b.x-3);g._tbg[0].setAttribute("y",b.y-1);g._tbg[0].setAttribute("width",b.width+6);g._tbg[0].setAttribute("height",b.height+2);}catch(e){}}
  });
}
function apply(svg,S){
  svg.querySelectorAll(".ae").forEach(g=>{const id=g.dataset.id;const d=g._d;const s=Object.assign({},d,S[id]||{});
    const k=d.k||"box";
    if(k!=="arr"&&k!=="line"){g.style.transform=`translate(${s.x||0}px,${s.y||0}px)`;g._in.style.transform=s.sc&&s.sc!==1?`scale(${s.sc})`:"";g._in.style.transition="transform .6s ease";}
    g.style.opacity=s.o==null?1:s.o;g.style.pointerEvents=(s.o===0)?"none":"";
    g.classList.toggle("hl",!!s.hl);
    if(g._lab&&s.l!=null&&k!=="arr"&&k!=="line"&&g._lab.textContent!==String(s.l)){g._lab.textContent=s.l;}
    if(g._sub&&s.s!=null&&g._sub.textContent!==String(s.s))g._sub.textContent=s.s;
    if(s.c!==d.c||g._cc){const [f,st]=pc(s.c);g._cc=1;const sh=g.querySelector(".sh");
      if(sh){if(k==="dot"||k==="bar"){if(k==="dot")sh.setAttribute("fill",st);}else if(k!=="arr"&&k!=="line"&&k!=="cell")sh.setAttribute("fill",f);sh.setAttribute("stroke",k==="dot"?"#fff":st);}
      if(k==="txt"&&g._lab)g._lab.setAttribute("fill",st);}
    if(g._bar){const v=Math.max(0,Math.min(1,s.v==null?1:s.v));g._bar.style.transform=`scaleY(${v})`;}
  });
  fit(svg);
}
const merge=(A,B)=>{const R={};for(const k in A)R[k]=Object.assign({},A[k]);for(const k in B)R[k]=Object.assign({},R[k]||{},B[k]);return R;};

function mount(host,A,O){O=O||{};
  const box=document.createElement("aside");box.className="an2";if(!motionOn())box.classList.add("nm");
  const mode=A.mode||"step";
  box.innerHTML=`<div class="an2-h"><b>▶ ${esc(A.t||"แอนิเมชัน")}</b><span class="md">${mode==="step"?"กดทีละขั้น":mode==="slide"?"เลื่อนแถบดูผล":"แตะชิ้นส่วนในภาพ"}</span></div><div class="an2-st"></div><div class="an2-cap"></div>`;
  host.prepend(box);
  const svg=el("svg",{viewBox:`0 0 400 ${A.h||260}`,role:"img","aria-label":A.t||""},box.querySelector(".an2-st"));
  const cap=box.querySelector(".an2-cap");
  (A.els||[]).forEach(d=>{const g=draw(svg,d);g.style.transformBox="view-box";});
  const base={};
  box.classList.add('init');
  const go=S=>apply(svg,S);
  requestAnimationFrame(()=>requestAnimationFrame(()=>box.classList.remove('init')));
  if(mode==="step"){
    const steps=A.steps;const N=steps.length;let i=0,timer=null,qt=[];
    const fold=n=>{let S=base;for(let j=0;j<=n;j++){S=merge(S,steps[j].s||{});(steps[j].q||[]).forEach(q=>S=merge(S,q));}return S;};
    const ctl=document.createElement("div");ctl.className="an2-ctl";
    ctl.innerHTML=`<button data-a="r" aria-label="เริ่มใหม่">↺</button><button data-a="p" aria-label="ย้อน">←</button><button data-a="n" class="pri">ถัดไป →</button><button data-a="auto">▶ เล่น</button><span class="an2-dots">${steps.map((_,j)=>`<i data-j="${j}" title="ขั้น ${j+1}"></i>`).join("")}</span>`;
    box.appendChild(ctl);
    const clearQ=()=>{qt.forEach(clearTimeout);qt=[];};
    function show(n,anim){clearQ();i=Math.max(0,Math.min(N-1,n));const sp=steps[i];
      if(anim&&motionOn()&&sp.q&&sp.q.length){let S=merge(i?fold(i-1):base,sp.s||{});go(S);sp.q.forEach((q,j)=>{qt.push(setTimeout(()=>{S=merge(S,q);go(S);},(j+1)*(sp.dt||850)));});}
      else go(fold(i));
      cap.innerHTML=`<span class="n">${i+1}/${N}</span>${sp.c}`;
      ctl.querySelector('[data-a="p"]').disabled=i===0;const nb=ctl.querySelector('[data-a="n"]');nb.disabled=i===N-1;nb.textContent=i===N-1?"จบแล้ว ✓":"ถัดไป →";
      ctl.querySelectorAll(".an2-dots i").forEach((d,j)=>d.classList.toggle("on",j===i));}
    const st=RCS.step({root:box,cap,hide:[box.querySelector(".an2-st"),ctl],n:N,cur:()=>i,go:show,ask:O.ask,caps:steps.map(s=>s.c),t:A.t,c:O.c,playing:on=>{ctl.querySelector('[data-a="auto"]').textContent=on?"⏸ หยุด":"▶ เล่น";}});
    ctl.addEventListener("click",e=>{const b=e.target.closest("[data-a],[data-j]");if(!b)return;
      if(b.dataset.j!=null){st.jump(+b.dataset.j);return;}
      const a=b.dataset.a;if(a==="n")st.next();else if(a==="p")st.prev();else if(a==="r")st.reset();else if(a==="auto")st.play();});
    show(0,false);
  }else if(mode==="slide"){
    const S0=A.slide;const w=document.createElement("div");w.className="an2-sl";
    w.innerHTML=`<label>${esc(S0.lab)}</label><input type="range" min="${S0.min}" max="${S0.max}" step="${S0.step||1}" value="${S0.val}" aria-label="${esc(S0.lab)}"><div class="an2-tk">${(S0.ticks||[]).map(t=>`<span>${esc(t)}</span>`).join("")}</div>`;
    box.appendChild(w);const inp=w.querySelector("input");
    const upd=()=>{const v=+inp.value;go(merge(base,S0.f(v)));cap.innerHTML=S0.cap(v);};
    inp.addEventListener("input",upd);upd();if(O.sl)RCS.predict(w,w,O.sl,{c:O.c});
  }else{
    let tq=null;const T=A.tap;const keep=!!A.keep;let acc={};box.classList.add("tapm");
    const hint=document.createElement("div");hint.className="an2-hint";hint.textContent=A.hint||"แตะกล่องในภาพเพื่อดูคำอธิบาย";box.appendChild(hint);
    svg.querySelectorAll(".ae").forEach(g=>{const id=g.dataset.id;if(!T[id])return;g.classList.add("tp","cue");g.setAttribute("tabindex","0");g.setAttribute("role","button");g.setAttribute("aria-label",(g._d.l||id));
      const fire=()=>{if(tq&&tq.on){tq.hit(g);return;}svg.querySelectorAll(".tp").forEach(x=>x.classList.remove("cue"));const t=T[id];acc=keep?merge(acc,t.s||{}):(t.s||{});
        go(merge(merge(base,acc),{[id]:{hl:1}}));cap.innerHTML=t.c;};
      g.addEventListener("click",fire);g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();fire();}});});
    const its=[...svg.querySelectorAll(".tp")].map(g=>{const c=T[g.dataset.id].c,m=c.match(/<b>(.*?)<\/b>/);return {el:g,n:(g._d.l&&String(g._d.l).length>1?g._d.l:"")||(m?m[1]:""),c};});
    if(its.length>=3)tq=RCS.tapq(box,its,{c:O.c,mode:on=>{cap.classList.toggle("rcs-off",on);if(on)go(base);}});
    go(base);cap.innerHTML=A.intro||"แตะกล่องที่มีขอบกะพริบในภาพ";
  }
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>fit(svg));
  if(window.ResizeObserver){const ro=new ResizeObserver(()=>fit(svg));ro.observe(svg);}
  document.addEventListener("change",e=>{if(e.target&&e.target.id==="motionOn")box.classList.toggle("nm",!e.target.checked);});
}

const old=C.lab;
C.lab=function(host){old.apply(this,arguments);const A=window.ANI||{};
  (C.topics||[]).forEach(t=>{if(!A[t.id])return;const card=host.querySelector("#"+t.id);if(!card)return;const bk=card.querySelector("[data-bk]");
    const w=document.createElement("div");bk.parentNode.insertBefore(w,bk);try{const q=((window.RQ||{}).anim||{})[C.id]||{},l=((window.RQ||{}).slide||{})[C.id]||{};mount(w,A[t.id],{c:C.id,ask:q[t.id],sl:l[t.id]});}catch(e){console.error("anim",t.id,e);}});};
})();
