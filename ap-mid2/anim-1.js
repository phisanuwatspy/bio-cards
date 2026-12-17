/* Explore animation engine v1 — click-to-step SVG scenes + optional slider mini-game.
   window.AND[cid][topicId] = {t, h, e:[elements], s:[steps], sl?:{…}}
   elements (viewBox 440 × h):
     ["b",id,cx,cy,label,{w,h,c,sh:"pill"|"rect"|"circ",fs,h:1}]  box, width auto-fits label ("\n" = new line)
     ["t",id,x,y,text,{s,a:"start|middle|end",c,w}]              text
     ["a",id,from,to,{l,b,d,c,lo}]  arrow: from/to = box id or [x,y]; b=bend; d=dashed; l=label; lo=[dx,dy]
     ["c",id,cx,cy,r,{f,c,l,fs}]    circle (l = label inside)
     ["r",id,x,y,w,h,{f,c,rx}]     rect
     ["p",id,d,{f,c,sw,d}]         path
     ["g",id,[children],{}]        group (moves as one)
   common opts: hid:1 start hidden · cls · op
   steps: {t,c, show,hide,on,pulse,go,flow:[ids], mv:{id:[dx,dy]}, sc:{id:s}, op:{id:o}, fill:{id:col}, txt:{id:str}}
     show/hide/mv/sc/op/fill/txt accumulate; on/pulse/go/flow belong to the current step only.
   slider: {l, min, max, st, v, u, f:(v,S)=>captionHTML}   S.set(id,{tx,ty,s,op,fill,txt,r})  */
(function(){
"use strict";
const NS="http://www.w3.org/2000/svg",W=440;
const PAL={a:"var(--a)",blue:"#2F62AE",red:"#B42318",green:"#2E7D4F",amber:"#A35A10",purple:"#7A4FB0",teal:"#0F766E",pink:"#B03A6A",gray:"#5B6472",ink:"#24292F"};
const col=c=>PAL[c]||c||PAL.a;
const RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
const CSS=`
.anm{margin:4px 0 6px;border:1.5px solid color-mix(in srgb,var(--a) 30%,var(--line));border-radius:18px;background:#fff;overflow:hidden}
.anm-h{display:flex;align-items:center;gap:10px;padding:10px 14px;background:color-mix(in srgb,var(--a) 9%,#fff);border-bottom:1px solid color-mix(in srgb,var(--a) 18%,var(--line))}
.anm-h .ic{flex:none;width:30px;height:30px;border-radius:50%;background:var(--a);color:#fff;display:grid;place-items:center}
.anm-h b{font-size:16.5px;line-height:1.3;color:color-mix(in srgb,var(--a) 85%,#000);flex:1;min-width:0}
.anm-h .k{flex:none;font-size:13.5px;font-weight:700;color:color-mix(in srgb,var(--a) 80%,#000);background:#fff;border:1px solid color-mix(in srgb,var(--a) 30%,var(--line));border-radius:999px;padding:3px 10px}
.anm-st{display:block;width:100%;max-width:600px;margin:0 auto;height:auto;font-family:inherit;user-select:none}
.anm-st text{font-family:inherit}
.anm-st .el{transition:opacity .45s ease,transform .7s cubic-bezier(.4,.1,.2,1);transform-box:fill-box;transform-origin:center}
.anm-st .el.hid{opacity:0!important;pointer-events:none}
.anm-st .bx rect,.anm-st .bx circle,.anm-st .bx ellipse{transition:fill .45s,stroke .45s,stroke-width .3s}
.anm-st .el.on rect,.anm-st .el.on circle,.anm-st .el.on ellipse,.anm-st .el.on path.sh{stroke:var(--a)!important;stroke-width:3.2!important;filter:drop-shadow(0 0 7px color-mix(in srgb,var(--a) 55%,transparent))}
.anm-st .ar.on path{stroke:var(--a)!important;stroke-width:3.4!important}
.anm-st .ar.on polygon{fill:var(--a)!important}
.anm-st text.on,.anm-st .el.on>text.tx{fill:var(--a)!important}
.anm-st .pl{pointer-events:none}
.anm-cap{padding:12px 16px 4px;font-size:16.5px;line-height:1.6;min-height:78px}
.anm-cap b.h{display:block;font-size:17px;color:color-mix(in srgb,var(--a) 85%,#000);margin-bottom:2px}
.anm-cap.fx{animation:anmIn .4s ease both}
@keyframes anmBeat{0%,100%{transform:scale(1)}25%{transform:scale(1.16)}45%{transform:scale(.97)}}
@keyframes anmIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.anm-ctl{display:flex;align-items:center;gap:8px;padding:8px 14px 14px;flex-wrap:wrap}
.anm-ctl button{all:unset;box-sizing:border-box;cursor:pointer;min-height:42px;padding:8px 14px;border-radius:12px;border:1.5px solid var(--line);background:#fff;font-weight:700;font-size:15px;display:inline-flex;align-items:center;gap:6px}
.anm-ctl button.pri{background:var(--a);border-color:var(--a);color:#fff}
.anm-ctl button:disabled{opacity:.4;cursor:default}
.anm-ctl button:focus-visible{outline:2px solid var(--a);outline-offset:2px}
.anm-dots{display:flex;gap:5px;flex:1;min-width:90px;justify-content:flex-end}
.anm-dots i{flex:1;max-width:34px;height:6px;border-radius:9px;background:var(--line);transition:background .3s}
.anm-dots i.d{background:color-mix(in srgb,var(--a) 45%,#fff)}.anm-dots i.n{background:var(--a)}
.anm-sl{margin:0 14px 14px;padding:12px 14px;border-radius:14px;background:color-mix(in srgb,var(--a) 6%,#fff);border:1px dashed color-mix(in srgb,var(--a) 35%,var(--line))}
.anm-sl label{display:flex;justify-content:space-between;gap:10px;font-weight:700;font-size:15px;color:color-mix(in srgb,var(--a) 85%,#000)}
.anm-sl input{width:100%;accent-color:var(--a);margin:10px 0 4px;height:28px}
.anm-sl .o{font-size:16px;line-height:1.55}
.anm-sl .gm{display:inline-block;font-size:12.5px;font-weight:800;color:#fff;background:var(--a);border-radius:6px;padding:1px 7px;margin-right:6px;vertical-align:2px}
html.anm-notr .anm *{transition:none!important;animation:none!important}
@media (max-width:560px){.card .anm{margin-left:-10px;margin-right:-10px}}
@media (max-width:560px){.anm-cap{font-size:16px;padding:10px 12px 2px}.anm-ctl{padding:8px 10px 12px;gap:6px}.anm-ctl button{padding:8px 11px}.anm-ctl .tx{display:none}}
`;
const st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);
const mk=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)if(a[k]!=null)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e;};
function lines(g,str,x,y,fs,anchor,fill,weight){
  fs=Math.max(14.5,fs*1.15);
  const L=String(str).split("\n"),lh=fs*1.22,t=mk("text",{x,y:y-(L.length-1)*lh/2,"text-anchor":anchor||"middle","dominant-baseline":"central","font-size":fs,fill:fill||PAL.ink,"font-weight":weight||600,class:"tx"},g);
  L.forEach((s,i)=>{const sp=mk("tspan",{x,dy:i?lh:0},t);sp.textContent=s;});return t;}

function build(svg,scene){
  const E={};
  const add=(spec,parent)=>{
    const [k,id]=spec;let o={};
    const g=mk("g",{class:"el",id:null},parent);g.dataset.id=id;
    if(k==="b"){const [, ,cx,cy,label,op={}]=spec;o=op;const fs=op.fs||16,c=col(op.c);
      g.classList.add("bx");
      const shp=op.sh==="circ"?mk("circle",{cx,cy,r:op.r||26,fill:op.f||`color-mix(in srgb,${c} 12%,#fff)`,stroke:c,"stroke-width":2},g)
        :mk("rect",{x:cx-40,y:cy-(op.h||34)/2,width:80,height:op.h||34,rx:op.sh==="rect"?8:(op.h||34)/2,fill:op.f||`color-mix(in srgb,${c} 12%,#fff)`,stroke:c,"stroke-width":2},g);
      const tx=lines(g,label,cx,cy,fs,"middle",op.tc||`color-mix(in srgb,${c} 80%,#000)`,700);
      E[id]={g,k,cx,cy,shp,tx,o:op};}
    else if(k==="t"){const [, ,x,y,text,op={}]=spec;o=op;const tx=lines(g,text,x,y,op.s||15,op.a||"middle",op.c?col(op.c):"#3A414B",op.w||600);E[id]={g,k,tx,o:op};}
    else if(k==="c"){const [, ,cx,cy,r,op={}]=spec;o=op;g.classList.add("bx");const c=col(op.c);
      const shp=mk("circle",{cx,cy,r,fill:op.f?col(op.f):`color-mix(in srgb,${c} 18%,#fff)`,stroke:op.nos?"none":c,"stroke-width":op.sw||2},g);
      if(op.l!=null)lines(g,op.l,cx,cy,op.fs||13,"middle",op.tc||(op.f&&!op.lt?"#fff":`color-mix(in srgb,${c} 80%,#000)`),700);
      E[id]={g,k,cx,cy,r,shp,o:op};}
    else if(k==="r"){const [, ,x,y,w,h,op={}]=spec;o=op;g.classList.add("bx");
      const shp=mk("rect",{x,y,width:w,height:h,rx:op.rx==null?6:op.rx,fill:op.f?col(op.f):"none",stroke:op.c?col(op.c):"none","stroke-width":op.sw||2,"stroke-dasharray":op.d?"5 4":null},g);
      E[id]={g,k,shp,cx:x+w/2,cy:y+h/2,o:op};}
    else if(k==="p"){const [, ,d,op={}]=spec;o=op;
      const shp=mk("path",{d,fill:op.f?col(op.f):"none",stroke:op.c===0?"none":col(op.c||"gray"),"stroke-width":op.sw||2,"stroke-dasharray":op.d?"6 5":null,"stroke-linecap":"round","stroke-linejoin":"round",class:"sh"},g);
      E[id]={g,k,shp,o:op};}
    else if(k==="g"){const [, ,kids,op={}]=spec;o=op;E[id]={g,k,o:op};kids.forEach(s=>add(s,g));}
    else if(k==="a"){E[id]={g,k,spec,o:spec[4]||{}};o=E[id].o;g.classList.add("ar");}
    if(o.hid)g.classList.add("hid");if(o.cls)g.classList.add(...o.cls.split(" "));if(o.op!=null)g.style.opacity=o.op;
  };
  scene.e.forEach(s=>add(s,svg));
  return E;
}
function fit(E){ /* box widths follow their text */
  for(const id in E){const x=E[id];if(x.k!=="b"||x.o.sh==="circ")continue;
    let bb;try{bb=x.tx.getBBox();}catch(e){continue;}if(!bb.width)continue;
    const w=Math.max(x.o.w||0,bb.width+24),L=String(x.tx.textContent?x.tx.querySelectorAll("tspan").length:1),h=x.o.h||Math.max(34,bb.height+14);
    x.shp.setAttribute("x",x.cx-w/2);x.shp.setAttribute("width",w);x.shp.setAttribute("y",x.cy-h/2);x.shp.setAttribute("height",h);
    if(x.o.sh!=="rect")x.shp.setAttribute("rx",Math.min(h/2,18));x.bw=w;x.bh=h;}
}
function edge(E,ref,toward){
  if(Array.isArray(ref))return ref;const x=E[ref];if(!x)return [0,0];
  const cx=x.cx,cy=x.cy;if(x.k==="c"||(x.k==="b"&&x.o.sh==="circ")){const r=(x.r||x.o.r||26)+3,dx=toward[0]-cx,dy=toward[1]-cy,L=Math.hypot(dx,dy)||1;return [cx+dx/L*r,cy+dy/L*r];}
  const hw=(x.bw||80)/2+3,hh=(x.bh||34)/2+3,dx=toward[0]-cx,dy=toward[1]-cy;
  const s=Math.min(Math.abs(dx)>1e-6?hw/Math.abs(dx):1e9,Math.abs(dy)>1e-6?hh/Math.abs(dy):1e9);return [cx+dx*s,cy+dy*s];
}
const ctr=(E,r)=>Array.isArray(r)?r:[E[r]?E[r].cx:0,E[r]?E[r].cy:0];
function arrows(E){
  for(const id in E){const x=E[id];if(x.k!=="a")continue;const [, ,f,t,o={}]=x.spec;
    x.g.innerHTML="";const c=col(o.c||"gray");
    const p0=edge(E,f,ctr(E,t)),p1=edge(E,t,ctr(E,f));
    const mx=(p0[0]+p1[0])/2,my=(p0[1]+p1[1])/2,dx=p1[0]-p0[0],dy=p1[1]-p0[1],L=Math.hypot(dx,dy)||1,b=o.b||0;
    const qx=mx-dy/L*b,qy=my+dx/L*b;
    const ang=Math.atan2(p1[1]-qy,p1[0]-qx),ah=9,e1=[p1[0]-Math.cos(ang)*ah,p1[1]-Math.sin(ang)*ah];
    const d=b?`M${p0[0]},${p0[1]} Q${qx},${qy} ${e1[0]},${e1[1]}`:`M${p0[0]},${p0[1]} L${e1[0]},${e1[1]}`;
    x.path=mk("path",{d,fill:"none",stroke:c,"stroke-width":o.sw||2.2,"stroke-dasharray":o.d?"6 5":null,"stroke-linecap":"round"},x.g);
    if(!o.nh){const a1=ang+Math.PI*.82,a2=ang-Math.PI*.82;
      mk("polygon",{points:`${p1[0]},${p1[1]} ${p1[0]+Math.cos(a1)*ah},${p1[1]+Math.sin(a1)*ah} ${p1[0]+Math.cos(a2)*ah},${p1[1]+Math.sin(a2)*ah}`,fill:c},x.g);}
    if(o.l){const lo=o.lo||[0,0],lx=(b?(p0[0]+2*qx+p1[0])/4:mx)+lo[0],ly=(b?(p0[1]+2*qy+p1[1])/4:my)+lo[1]-10;
      lines(x.g,o.l,lx,ly,o.fs||13,"middle",o.lc?col(o.lc):`color-mix(in srgb,${c} 85%,#000)`,700);}
  }
}
function travel(svg,path,color,dur,r){
  return new Promise(res=>{if(!path||RM){res();return;}let L;try{L=path.getTotalLength();}catch(e){res();return;}
    const dot=mk("circle",{r:r||6,fill:color,class:"pl",opacity:.95},svg);const t0=performance.now();
    const f=now=>{const k=Math.min(1,(now-t0)/dur),p=path.getPointAtLength(L*k);dot.setAttribute("cx",p.x);dot.setAttribute("cy",p.y);
      if(k<1&&dot.isConnected)requestAnimationFrame(f);else{dot.remove();res();}};requestAnimationFrame(f);});
}
function pulse(svg,x){if(RM||!x)return;let bb;try{bb=x.g.getBBox();}catch(e){return;}
  const r=mk("circle",{cx:bb.x+bb.width/2,cy:bb.y+bb.height/2,r:Math.max(bb.width,bb.height)/2,fill:"none",stroke:"var(--a)","stroke-width":3,class:"pl"},svg);
  r.animate([{opacity:.85,transform:"scale(1)"},{opacity:0,transform:"scale(1.5)"}],{duration:900,easing:"ease-out"}).onfinish=()=>r.remove();
  r.style.transformBox="fill-box";r.style.transformOrigin="center";}

function render(host,scene,opt){
  opt=opt||{};const steps=scene.s||[],n=steps.length;
  const box=document.createElement("div");box.className="anm";
  box.innerHTML=`<div class="anm-h"><span class="ic" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 14 14"><path d="M3 1.8v10.4L12 7z" fill="#fff"/></svg></span><b>${scene.t||"ดูกลไก"}</b>${n?`<span class="k">ขั้น <span data-i>1</span>/${n}</span>`:""}</div>`;
  const svg=mk("svg",{viewBox:`0 0 ${W} ${scene.h||240}`,class:"anm-st",role:"img","aria-label":scene.t||""},box);
  const cap=document.createElement("div");cap.className="anm-cap";cap.setAttribute("aria-live","polite");box.appendChild(cap);
  let ctl;if(n){ctl=document.createElement("div");ctl.className="anm-ctl";
    ctl.innerHTML=`<button type="button" data-r aria-label="เริ่มใหม่">↺</button><button type="button" data-p aria-label="ย้อน">◀</button><button type="button" class="pri" data-play><span data-pi>▶</span><span class="tx" data-pt>เล่น</span></button><button type="button" data-n>ถัดไป ▶</button><div class="anm-dots">${steps.map(()=>"<i></i>").join("")}</div>`;box.appendChild(ctl);}
  let slw;if(scene.sl){slw=document.createElement("div");slw.className="anm-sl";const s=scene.sl;
    slw.innerHTML=`<label><span><span class="gm">ลองเล่น</span>${s.l}</span><span data-v></span></label><input type="range" min="${s.min}" max="${s.max}" step="${s.st||1}" value="${s.v}" aria-label="${s.l}"><div class="o" aria-live="polite"></div>`;box.appendChild(slw);}
  host.appendChild(box);
  const E=build(svg,scene);
  const relayout=()=>{fit(E);arrows(E);};relayout();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{relayout();if(n)apply(i,true);});
  let i=0,timer=null,flowTok=0,vis=false;
  if(window.ResizeObserver)new ResizeObserver(()=>{const w=svg.getBoundingClientRect().width>0;if(w&&!vis){relayout();if(n)apply(i,true);}vis=w;}).observe(svg);
  const base={};
  function state(k){const S={hid:{},mv:{},sc:{},op:{},fill:{},txt:{}};
    for(const id in E)S.hid[id]=!!E[id].o.hid;
    for(let j=0;j<=k;j++){const s=steps[j];(s.show||[]).forEach(id=>S.hid[id]=false);(s.hide||[]).forEach(id=>S.hid[id]=true);
      ["mv","sc","op","fill","txt"].forEach(p=>{if(s[p])Object.assign(S[p],s[p]);});}
    return S;}
  function setEl(id,v){const x=E[id];if(!x)return;const g=x.g;
    if(v.tx!=null||v.ty!=null||v.s!=null){const tx=v.tx||0,ty=v.ty||0,s=v.s==null?1:v.s;g.style.transform=`translate(${tx}px,${ty}px) scale(${s})`;}
    if(v.op!=null)g.style.opacity=v.op;
    if(v.fill!=null&&x.shp)x.shp.setAttribute("fill",col(v.fill));
    if(v.r!=null&&x.shp&&x.shp.tagName==="circle")x.shp.setAttribute("r",v.r);
    if(v.txt!=null){const t=x.tx||g.querySelector("text");if(t){const ts=t.querySelectorAll("tspan");if(ts.length){ts[0].textContent=v.txt;}else t.textContent=v.txt;}if(x.k==="b")fit({[id]:x});}
    if(v.hid!=null)g.classList.toggle("hid",v.hid);}
  function apply(k,quiet){
    i=k;const S=state(k),s=steps[k];flowTok++;
    for(const id in E){const x=E[id];x.g.classList.toggle("hid",S.hid[id]);
      const m=S.mv[id]||[0,0],sc=S.sc[id]==null?1:S.sc[id];x.g.style.transform=(m[0]||m[1]||sc!==1)?`translate(${m[0]}px,${m[1]}px) scale(${sc})`:"";
      x.g.style.opacity=S.op[id]!=null?S.op[id]:(x.o.op!=null?x.o.op:"");
      if(x.shp&&x.k!=="p"){if(base[id]==null)base[id]=x.shp.getAttribute("fill");x.shp.setAttribute("fill",S.fill[id]!=null?col(S.fill[id]):base[id]);}
      if(x.tx||x.k==="t"){const t=x.tx;if(t){if(base["t_"+id]==null)base["t_"+id]=t.querySelector("tspan").textContent;t.querySelector("tspan").textContent=S.txt[id]!=null?S.txt[id]:base["t_"+id];}}
      x.g.classList.remove("on");}
    fit(E);arrows(E);
    (s.on||[]).forEach(id=>E[id]&&E[id].g.classList.add("on"));
    cap.classList.remove("fx");void cap.offsetWidth;cap.classList.add("fx");
    cap.innerHTML=(s.t?`<b class="h">${s.t}</b>`:"")+(s.c||"");if(window.HLK_RUN)HLK_RUN(cap);
    box.querySelector("[data-i]").textContent=k+1;
    [...ctl.querySelectorAll(".anm-dots i")].forEach((d,j)=>{d.className=j<k?"d":j===k?"n":"";});
    ctl.querySelector("[data-p]").disabled=k===0;ctl.querySelector("[data-n]").textContent=k===n-1?"จบ ✓":"ถัดไป ▶";ctl.querySelector("[data-n]").disabled=k===n-1&&!timer;
    if(box._slUp)box._slUp();
    if(quiet)return;
    setTimeout(()=>{(s.pulse||[]).forEach(id=>pulse(svg,E[id]));},250);
    const tok=flowTok;
    (async()=>{await new Promise(r=>setTimeout(r,350));for(const id of (s.go||[])){if(tok!==flowTok)return;const x=E[id];await travel(svg,x&&x.path,x&&x.o.c?col(x.o.c):"var(--a)",650);}})();
    (s.flow||[]).forEach((id,j)=>{const x=E[id];const loop=async()=>{await new Promise(r=>setTimeout(r,j*220));while(tok===flowTok&&box.isConnected){await travel(svg,x&&x.path,x&&x.o.c?col(x.o.c):"var(--a)",900,4.5);if(RM)return;}};loop();});
  }
  if(n){
    const stop=()=>{clearInterval(timer);timer=null;ctl.querySelector("[data-pi]").textContent="▶";ctl.querySelector("[data-pt]").textContent="เล่น";ctl.querySelector("[data-n]").disabled=i===n-1;};
    const play=()=>{if(i>=n-1)apply(0);timer=setInterval(()=>{if(i>=n-1){stop();return;}apply(i+1);if(i>=n-1)stop();},3400);ctl.querySelector("[data-pi]").textContent="⏸";ctl.querySelector("[data-pt]").textContent="หยุด";};
    ctl.querySelector("[data-play]").onclick=()=>timer?stop():play();
    ctl.querySelector("[data-n]").onclick=()=>{stop();if(i<n-1)apply(i+1);};
    ctl.querySelector("[data-p]").onclick=()=>{stop();if(i>0)apply(i-1);};
    ctl.querySelector("[data-r]").onclick=()=>{stop();apply(0);};
    apply(0,true);
  }
  if(slw){const s=scene.sl,inp=slw.querySelector("input"),out=slw.querySelector(".o"),vv=slw.querySelector("[data-v]");
    const S={set:setEl,E,attr:(id,a)=>{const x=E[id];if(x&&x.shp)for(const k in a)x.shp.setAttribute(k,a[k]);},el:id=>E[id]&&E[id].g};
    const up=()=>{const v=+inp.value;vv.textContent=(s.fmt?s.fmt(v):v)+(s.u||"");out.innerHTML=s.f(v,S)||"";if(window.HLK_RUN)HLK_RUN(out);};
    inp.addEventListener("input",up);if(n){/* slider starts after the steps' last state */apply(n-1,true);apply(0,true);}up();
    box._slUp=up;}
  box._go=k=>apply(k,true);box._n=n;
  return box;
}
window.AN={render,PAL};
})();
