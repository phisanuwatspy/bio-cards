/* anim-kit-1 · step-by-step SVG animations for Explore (A&P)
   ANIM.mount(host, scene, {accent, motion:()=>bool})
   scene = {t, s, ix:[goal,picture,link], svg:"<g>…</g>" (viewBox 0 0 480 300), steps:[{c:"caption html", d:ms, run:(A)=>{}}]}
   A: draw(sel,ms) · on(sel) · off(sel) · hl(sel) · un(sel) · to(sel,x,y,ms) · flow(pathId,{n,col,r,ms,loop,lab,keep}) · num(sel,a,b,ms,fmt) · txt(sel,s) · pulse(sel) · fill(sel,col) · wait(ms) */
(function(){
const NS="http://www.w3.org/2000/svg";
const CSS=`
.an{display:grid;gap:12px}
.an-stage{background:#0F1E33;border-radius:18px;overflow:hidden;position:relative}
.an-stage svg{display:block;width:100%;height:auto;font-family:"IBM Plex Sans Thai Looped","IBM Plex Sans Thai",system-ui,sans-serif}
.an-stage .an-badge{position:absolute;left:12px;top:10px;font:600 12px/1 var(--font-mono,monospace);color:#BFD3EE;letter-spacing:.04em}
.an-cap{display:grid;gap:4px;min-height:74px;background:var(--surface,#fff);border:1px solid var(--line,#DCE3EE);border-left:4px solid var(--ana);border-radius:14px;padding:10px 14px}
.an-cap .k{font:600 12.5px/1.4 var(--font-mono,monospace);color:var(--ana)}
.an-cap p{margin:0;font-size:16px;line-height:1.6}
.an-ctl{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.an-ctl .btn{min-height:42px;padding:8px 14px}
.an-dots{display:flex;gap:6px;margin-left:auto}
.an-dots i{width:9px;height:9px;border-radius:50%;background:var(--line,#DCE3EE)}
.an-dots i.on{background:var(--ana)}
.an [data-hl]{transition:filter .3s}
.an .is-hl{filter:drop-shadow(0 0 6px #FFD36A)}
@media (max-width:480px){.an-cap p{font-size:15px}.an-dots{width:100%;margin-left:0}.an-ctl{gap:6px}.an-ctl .btn{padding:8px 11px;font-size:14.5px}}
`;
function css(){if(document.getElementById("an-css"))return;const s=document.createElement("style");s.id="an-css";s.textContent=CSS;document.head.appendChild(s);}
function mount(host,sc,opt){
  css();opt=opt||{};const acc=opt.accent||"#2B5A9A";const motion=opt.motion||(()=>true);
  const root=document.createElement("div");root.className="an";root.style.setProperty("--ana",acc);
  root.innerHTML=`<div class="an-stage"><svg viewBox="0 0 480 300" role="img" aria-label="${(sc.t||"").replace(/"/g,"")}"></svg></div>
  <div class="an-cap" aria-live="polite"><span class="k"></span><p></p></div>
  <div class="an-ctl"><button type="button" class="btn" data-a="prev">← ย้อน</button><button type="button" class="btn pri" data-a="play">▶ เล่นต่อ</button><button type="button" class="btn" data-a="next">ถัดไป →</button><button type="button" class="btn" data-a="reset" aria-label="เริ่มใหม่" title="เริ่มใหม่">↺</button><span class="an-dots">${sc.steps.map(()=>"<i></i>").join("")}</span></div>`;
  host.appendChild(root);
  const svg=root.querySelector("svg"),cap=root.querySelector(".an-cap p"),k=root.querySelector(".an-cap .k"),dots=[...root.querySelectorAll(".an-dots i")],playB=root.querySelector('[data-a="play"]');
  let cur=-1,anims=[],rafs=[],timers=[],auto=false,gen=0;
  function stopAll(){anims.forEach(a=>{try{a.cancel()}catch(e){}});anims=[];rafs.forEach(cancelAnimationFrame);rafs=[];timers.forEach(clearTimeout);timers=[];}
  function fresh(){stopAll();svg.innerHTML=sc.svg;
    const w=svg.getBoundingClientRect().width;if(w&&w<520){svg.querySelectorAll("text").forEach(t=>{const f=+t.getAttribute("font-size")||14;t.setAttribute("font-size",(f<=13?f*1.15:f).toFixed(1));});}}
  const Q=s=>typeof s==="string"?[...svg.querySelectorAll(s)]:[s];
  function api(instant){
    const live=!instant&&motion();
    const A={
      on(s,ms){Q(s).forEach(e=>{e.style.opacity=1;e.style.visibility="visible";if(live)anims.push(e.animate([{opacity:0},{opacity:1}],{duration:ms||450,easing:"ease-out"}));});return A;},
      off(s){Q(s).forEach(e=>{e.style.opacity=0;});return A;},
      hl(s){if(!instant)Q(s).forEach(e=>e.classList.add("is-hl"));return A;},
      un(s){Q(s).forEach(e=>e.classList.remove("is-hl"));return A;},
      fill(s,c){Q(s).forEach(e=>e.setAttribute("fill",c));return A;},
      txt(s,t){Q(s).forEach(e=>e.textContent=t);return A;},
      to(s,x,y,ms){Q(s).forEach(e=>{const from=e.style.transform||"translate(0px,0px)",to=`translate(${x}px,${y}px)`;e.style.transform=to;if(live)anims.push(e.animate([{transform:from},{transform:to}],{duration:ms||900,easing:"ease-in-out"}));});return A;},
      pulse(s){if(!live)return A;Q(s).forEach(e=>{e.style.transformBox="fill-box";e.style.transformOrigin="center";anims.push(e.animate([{transform:"scale(1)"},{transform:"scale(1.12)"},{transform:"scale(1)"}],{duration:900,iterations:Infinity}));});return A;},
      num(s,a,b,ms,fmt){fmt=fmt||(v=>Math.round(v));const els=Q(s);if(!live){els.forEach(e=>e.textContent=fmt(b));return A;}
        const t0=performance.now();const tick=t=>{const p=Math.min(1,(t-t0)/(ms||1200));els.forEach(e=>e.textContent=fmt(a+(b-a)*p));if(p<1)rafs.push(requestAnimationFrame(tick));};rafs.push(requestAnimationFrame(tick));return A;},
      flow(pid,o){o=o||{};const p=svg.querySelector("#"+pid);if(!p)return A;const L=p.getTotalLength(),n=o.n||4,ms=o.ms||2200,g=document.createElementNS(NS,"g");g.setAttribute("class","an-flow");svg.appendChild(g);
        const parts=[];for(let i=0;i<n;i++){const c=document.createElementNS(NS,"g");c.innerHTML=`<circle r="${o.r||8}" fill="${o.col||"#FFD36A"}" stroke="#0F1E33" stroke-width="1.5"/>${o.lab?`<text text-anchor="middle" dy="4" font-size="${o.fs||9}" font-weight="700" fill="#0F1E33">${o.lab}</text>`:""}`;g.appendChild(c);parts.push(c);}
        const place=(c,f)=>{const q=p.getPointAtLength(Math.max(0,Math.min(1,f))*L);c.setAttribute("transform",`translate(${q.x},${q.y})`);};
        if(!live){if(o.keep)parts.forEach((c,i)=>place(c,1-(i*0.06)));else g.remove();return A;}
        const t0=performance.now(),gap=o.loop?1/n:(o.gap||0.12);
        const tick=t=>{let done=true;parts.forEach((c,i)=>{let f=((t-t0)/ms)-i*gap;if(o.loop)f=((f%1)+1)%1;else{if(f<1)done=false;f=Math.max(0,Math.min(1,f));}c.style.opacity=(!o.loop&&f<=0)?0:1;place(c,f);});
          if(o.loop||!done)rafs.push(requestAnimationFrame(tick));else if(!o.keep)g.remove();};rafs.push(requestAnimationFrame(tick));return A;},
      draw(s,ms){Q(s).forEach(e=>{const L=e.getTotalLength?e.getTotalLength():0;e.style.opacity=1;e.style.strokeDasharray=L;if(!live){e.style.strokeDashoffset=0;return;}e.style.strokeDashoffset=0;anims.push(e.animate([{strokeDashoffset:L},{strokeDashoffset:0}],{duration:ms||1200,easing:"ease-in-out"}));});return A;},
      later(ms,fn){if(!live){fn(A);return A;}timers.push(setTimeout(()=>fn(A),ms));return A;}
    };return A;}
  function go(i,animate){
    i=Math.max(0,Math.min(sc.steps.length-1,i));const my=++gen;fresh();
    for(let j=0;j<i;j++){try{sc.steps[j].run(api(true))}catch(e){console.error(e)}}
    svg.querySelectorAll(".an-flow").forEach(g=>g.remove());
    cur=i;const st=sc.steps[i];try{st.run(api(!animate))}catch(e){console.error(e)}
    k.textContent=`ขั้น ${i+1}/${sc.steps.length}`;cap.innerHTML=st.c;dots.forEach((d,j)=>d.classList.toggle("on",j<=i));
    root.querySelector('[data-a="prev"]').disabled=i===0;root.querySelector('[data-a="next"]').disabled=i===sc.steps.length-1;
    if(auto){if(i<sc.steps.length-1)timers.push(setTimeout(()=>{if(my===gen&&auto)go(i+1,true)},(st.d||2800)+(motion()?0:600)));else setAuto(false);}
  }
  function setAuto(v){auto=v;playB.textContent=v?"⏸ หยุด":"▶ เล่นต่อ";}
  root.querySelector(".an-ctl").addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a;
    if(a==="next"){setAuto(false);go(cur+1,true);}else if(a==="prev"){setAuto(false);go(cur-1,true);}else if(a==="reset"){setAuto(false);go(0,true);}
    else if(a==="play"){if(auto){setAuto(false);stopAll();}else{setAuto(true);go(cur>=sc.steps.length-1?0:cur,true);}}});
  go(0,false);
  return {go,stop:()=>{setAuto(false);stopAll();},root};
}
window.ANIM={mount};
})();
