/* anim-kit-3 · step-by-step SVG animations for Explore (A&P Final 2) · + sc.ctl (ลองเอง: range | pick)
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
.an-hd{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.an-hd .tg{font:700 12px/1 var(--font-display,system-ui);color:#fff;background:var(--ana);border-radius:999px;padding:6px 10px}
.an-hd b{font-size:16.5px}
.an-hd small{color:var(--muted,#5B6577);font-size:12.5px;margin-left:auto}
.an-try{display:grid;gap:8px;background:color-mix(in srgb,var(--ana) 7%,#fff);border:1px dashed color-mix(in srgb,var(--ana) 45%,#fff);border-radius:14px;padding:10px 14px}
.an-try .tl{font:700 13px/1.3 var(--font-display,system-ui);color:color-mix(in srgb,var(--ana) 85%,#000)}
.an-try input[type=range]{width:100%;accent-color:var(--ana);height:32px}
.an-try .pk{display:flex;flex-wrap:wrap;gap:6px}
.an-try .pk button{min-height:40px;padding:6px 12px;border-radius:12px;border:1px solid color-mix(in srgb,var(--ana) 35%,#fff);background:#fff;font:600 14px/1.2 inherit;color:inherit;cursor:pointer}
.an-try .pk button[aria-pressed=true]{background:var(--ana);color:#fff;border-color:var(--ana)}
.an-try .ro{font-size:15px;line-height:1.55;min-height:24px}
.an-try .ro b{color:color-mix(in srgb,var(--ana) 85%,#000)}
.an-q{border:1.5px solid color-mix(in srgb,var(--ana) 38%,#fff);border-radius:14px;padding:12px 14px;background:color-mix(in srgb,var(--ana) 5%,#fff)}
@media (min-width:700px){.an-q .rc-o{grid-template-columns:1fr 1fr}.an-stage svg{max-height:max(300px,54vh)}}
.an-q{scroll-margin:12px}.an-res{font-weight:700}.an-res.y{color:var(--ok,#1E7F4F)}.an-res.n{color:var(--bad,#B3352E)}
.an .an-hot{cursor:pointer}.an-ring{fill:none;stroke:#FFD36A;stroke-width:2.5;stroke-dasharray:6 5;pointer-events:none;animation:anring 1.4s linear infinite}
@keyframes anring{to{stroke-dashoffset:-22}}.calm .an-ring{animation:none}
.an .is-hl{filter:drop-shadow(0 0 6px #FFD36A)}
@media (max-width:480px){.an-cap p{font-size:15px}.an-dots{width:100%;margin-left:0}.an-ctl{gap:6px}.an-ctl .btn{padding:8px 11px;font-size:14.5px}}
`;
function css(){if(document.getElementById("an-css"))return;const s=document.createElement("style");s.id="an-css";s.textContent=CSS;document.head.appendChild(s);}
function mount(host,sc,opt){
  css();opt=opt||{};const acc=opt.accent||"#2B5A9A";const motion=opt.motion||(()=>true);
  const root=document.createElement("div");root.className="an";root.style.setProperty("--ana",acc);
  const ctl=sc.ctl;let cv=ctl?(ctl.k==="pick"?(ctl.v||0):ctl.v):null;
  root.innerHTML=`<div class="an-hd"><span class="tg">▶ Animation</span><b>${sc.t||""}</b>${sc.s?`<small>${sc.s}</small>`:""}</div><div class="an-stage"><svg viewBox="0 0 480 300" role="img" aria-label="${(sc.t||"").replace(/"/g,"")}"></svg></div>
  <div class="an-cap" aria-live="polite"><span class="k"></span><p></p></div>
  <div class="an-q" hidden></div><div class="an-ctl"><button type="button" class="btn" data-a="prev">← ย้อน</button><button type="button" class="btn pri" data-a="play">▶ เล่นต่อ</button><button type="button" class="btn" data-a="next">ถัดไป →</button><button type="button" class="btn" data-a="reset" aria-label="เริ่มใหม่" title="เริ่มใหม่">↺</button><span class="an-dots">${sc.steps.map(()=>"<i></i>").join("")}</span></div><div class="an-q an-tell" hidden></div>${ctl?`<div class="an-try"><span class="tl">ลองเอง · ${ctl.l}</span>${ctl.k==="pick"?`<div class="pk">${ctl.o.map((o,i)=>`<button type="button" data-p="${i}" aria-pressed="${i===cv}">${o}</button>`).join("")}</div>`:`<input type="range" min="${ctl.min}" max="${ctl.max}" step="${ctl.step||1}" value="${ctl.v}" aria-label="${ctl.l}">`}<div class="ro" aria-live="polite"></div></div>`:""}`;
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
      rot(s,deg,cx,cy,ms){Q(s).forEach(e=>{e.style.transformBox="view-box";e.style.transformOrigin=`${cx}px ${cy}px`;const from=e.style.transform||"rotate(0deg)",to=`rotate(${deg}deg)`;e.style.transform=to;if(live)anims.push(e.animate([{transform:from},{transform:to}],{duration:ms||800,easing:"ease-in-out"}));});return A;},
      sc(s,sx,sy,cx,cy,ms){Q(s).forEach(e=>{e.style.transformBox="view-box";e.style.transformOrigin=`${cx}px ${cy}px`;const from=e.style.transform||"scale(1,1)",to=`scale(${sx},${sy})`;e.style.transform=to;if(live)anims.push(e.animate([{transform:from},{transform:to}],{duration:ms||800,easing:"ease-in-out"}));});return A;},
      swing(s,a,b,cx,cy,ms){if(!live)return A;Q(s).forEach(e=>{e.style.transformBox="view-box";e.style.transformOrigin=`${cx}px ${cy}px`;anims.push(e.animate([{transform:`rotate(${a}deg)`},{transform:`rotate(${b}deg)`}],{duration:ms||1400,iterations:Infinity,direction:"alternate",easing:"ease-in-out"}));});return A;},
      later(ms,fn){if(!live){fn(A);return A;}timers.push(setTimeout(()=>fn(A),ms));return A;}
    };return A;}
  function go(i,animate){
    i=Math.max(0,Math.min(sc.steps.length-1,i));const my=++gen;fresh();
    for(let j=0;j<i;j++){try{sc.steps[j].run(api(true))}catch(e){console.error(e)}}
    svg.querySelectorAll(".an-flow").forEach(g=>g.remove());
    cur=i;const st=sc.steps[i];try{st.run(api(!animate))}catch(e){console.error(e)}
    if(ctl)applyC();
    k.textContent=`ขั้น ${i+1}/${sc.steps.length}`;cap.innerHTML=res+st.c;dots.forEach((d,j)=>d.classList.toggle("on",j<=i));
    root.querySelector('[data-a="prev"]').disabled=i===0;root.querySelector('[data-a="next"]').disabled=i===sc.steps.length-1;
    if(auto){if(i<sc.steps.length-1)timers.push(setTimeout(()=>{if(my===gen&&auto)adv()},(st.d||2800)+(motion()?0:600)));else setAuto(false);}
    if(i===sc.steps.length-1)tellBtn();
  }
  /* ทายก่อน: ขั้นที่มีคำถามจะยังไม่เปิดจนกว่าจะตอบหรือกดไม่แน่ใจ */
  const RQ_=opt.ask||{},got={},qb=root.querySelector(".an-q"),tb=root.querySelector(".an-tell"),capB=root.querySelector(".an-cap");let res="",told=false,wait=false;
  function closeQ(){wait=false;qb.hidden=true;qb.innerHTML="";capB.hidden=false;svg.querySelectorAll(".an-ring").forEach(x=>x.remove());svg.onclick=null;svg.classList.remove("an-hot");}
  function adv(){const i=cur+1;if(i>=sc.steps.length)return setAuto(false);const x=RQ_[i];if(!x||got[i]||!window.RC){res="";go(i,true);return;}
    const was=auto;auto=false;playB.textContent="▶ เล่นต่อ";wait=true;qb.hidden=false;capB.hidden=true;const lab=`ทายก่อน · ขั้น ${i+1}`;
    const fin=(r,ans)=>{got[i]=1;closeQ();res=r==="ok"?`<span class="an-res y">ถูกต้อง · ${ans}</span><br>`:`<span class="an-res n">คำตอบคือ ${ans}${r==="no"?"":""}</span><br>`;if(was){auto=true;playB.textContent="⏸ หยุด";}go(i,true);};
    if(Array.isArray(x)){setTimeout(()=>qb.scrollIntoView({block:"nearest",behavior:"smooth"}),30);RC.ask(qb,{q:x[0],o:x[1],e:sc.steps[i].c,c:opt.c,s:sc.s},{k:lab,quick:1},r=>setTimeout(()=>fin(r,x[1][0]),r==="ok"?350:900));}
    else{RC.css();setTimeout(()=>qb.scrollIntoView({block:"nearest",behavior:"smooth"}),30);qb.innerHTML=`<div class="rc"><span class="rc-k">${lab} · แตะในภาพ</span><p class="rc-q">${x.q}</p><div class="rc-b"><button type="button" class="un">ไม่แน่ใจ ขอดูเฉลย</button></div></div>`;
      const box=s=>{const e=svg.querySelector(s);return e&&e.getBBox?e:null},it={q:x.q.replace(/ · แตะ| · แตะในภาพ|แตะในภาพ/g,m=>m===" · แตะ"?" · บอกชื่อ":"").replace(/^แตะ/,"บอกชื่อ"),a:x.a,e:sc.steps[i].c,c:opt.c,s:sc.s};
      const ring=(s,c)=>{const e=box(s);if(!e)return;const m=e.getCTM(),v=svg.getCTM(),b=e.getBBox(),r=document.createElementNS(NS,"rect");const k=m.a/v.a,dx=(m.e-v.e)/v.a,dy=(m.f-v.f)/v.a;r.setAttribute("x",b.x*k+dx-5);r.setAttribute("y",b.y*k+dy-5);r.setAttribute("width",b.width*k+10);r.setAttribute("height",b.height*k+10);r.setAttribute("rx",12);r.setAttribute("class","an-ring");if(c){r.style.stroke=c;r.style.strokeDasharray="none"}svg.appendChild(r);};
      x.of.forEach(s=>ring(s));svg.classList.add("an-hot");
      const done=(r,s)=>{svg.onclick=null;svg.querySelectorAll(".an-ring").forEach(y=>y.remove());if(s&&s!==x.tap)ring(s,"#F27D7D");ring(x.tap,"#5FD39A");RC.put(it,r);if(r==="ok")RC.xp(2);setTimeout(()=>fin(r,x.a),r==="ok"?700:1300);};
      svg.onclick=e=>{let best=null,bd=1e9;x.of.forEach(s=>{const n=box(s);if(!n)return;const r=n.getBoundingClientRect();if(e.clientX<r.left-10||e.clientX>r.right+10||e.clientY<r.top-10||e.clientY>r.bottom+10)return;const d=Math.hypot(e.clientX-(r.left+r.right)/2,e.clientY-(r.top+r.bottom)/2);if(d<bd){bd=d;best=s}});if(best)done(best===x.tap?"ok":"no",best);};
      qb.querySelector("button").onclick=()=>done("skip");}
  }
  const PTS=sc.steps.filter(x=>!/^(ลองเอง|นี่คือ|จำแบบนี้)/.test(x.c.replace(/<[^>]+>/g,""))).map(x=>x.c);
  function tellBtn(){if(told||!window.RC||cur<sc.steps.length-1||!tb.hidden||PTS.length<3)return;tb.hidden=false;tb.innerHTML=`<div class="rc"><span class="rc-k">ปิดภาพแล้วเล่ากลับ</span><p class="rc-h">ดูจบแล้ว ลองเล่าเรื่องนี้ใหม่ด้วยคำของตัวเอง จะรู้ทันทีว่าขาดตรงไหน</p><div class="rc-b"><button type="button" class="pri">เล่ากลับ</button></div></div>`;RC.css();
    tb.querySelector("button").onclick=()=>{const st=root.querySelector(".an-stage"),ct=root.querySelector(".an-ctl"),ty=root.querySelector(".an-try");[st,ct,capB,ty].forEach(e=>e&&(e.hidden=true));setAuto(false);
      RC.tell(tb,{t:sc.t,pts:PTS,c:opt.c,s:sc.s},()=>{told=true;[st,ct,capB,ty].forEach(e=>e&&(e.hidden=false));});};}
  function applyC(){if(!ctl)return;let h="";try{h=ctl.set(svg,cv,motion(),cur)||"";}catch(e){console.error(e)}const ro=root.querySelector(".an-try .ro");if(ro)ro.innerHTML=h;}
  if(ctl){const tr=root.querySelector(".an-try");
    if(ctl.k==="pick")tr.addEventListener("click",e=>{const b=e.target.closest("[data-p]");if(!b)return;cv=+b.dataset.p;tr.querySelectorAll("[data-p]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));if(ctl.go!=null&&cur!==ctl.go){closeQ();res="";setAuto(false);go(ctl.go,false);}else applyC();});
    else tr.querySelector("input").addEventListener("input",e=>{cv=+e.target.value;if(ctl.go!=null&&cur!==ctl.go){closeQ();res="";setAuto(false);go(ctl.go,false);}else applyC();});}
  function setAuto(v){auto=v;playB.textContent=v?"⏸ หยุด":"▶ เล่นต่อ";}
  root.querySelector(".an-ctl").addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a;
    if(wait&&(a==="next"||a==="play")){qb.scrollIntoView({block:"nearest",behavior:"smooth"});return;}if(a==="next"){setAuto(false);adv();}else if(a==="prev"){closeQ();res="";setAuto(false);go(cur-1,true);}else if(a==="reset"){closeQ();res="";Object.keys(got).forEach(k=>delete got[k]);setAuto(false);go(0,true);}
    else if(a==="play"){if(auto){setAuto(false);stopAll();}else{setAuto(true);res="";if(cur>=sc.steps.length-1)go(0,true);else adv();}}});
  go(0,false);
  return {go,stop:()=>{setAuto(false);stopAll();},root};
}
window.ANIM={mount};
})();
