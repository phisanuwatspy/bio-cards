/* ANX · interactive animations for Explore topics
   ANX.reg(chapter, topicId, spec) · ANX.mount(viewEl, chapter, topicId, accent)
   spec.t = "step" (กดทีละขั้น) | "tap" (แตะ/ลากให้ทำเอง) | "slide" (เลื่อนเปลี่ยนรูป)
   SVG elements: data-s="k" visible from step k · data-e="k" hidden from step k · data-hit="id" tap target · data-r="i" revealed after round i is solved */
(function(){
  const REG={};
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const RM=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches||localStorage.getItem("motion")==="off"}catch(e){return false}};

  /* ---------- SVG helpers (return strings) ---------- */
  const f=n=>Math.round(n*10)/10;
  const H={
    t(x,y,s,o={}){return `<text x="${f(x)}" y="${f(y)}" class="${o.c||"tk"}" font-size="${o.s||18}" text-anchor="${o.a||"middle"}" dominant-baseline="central"${o.w?` font-weight="${o.w}"`:""}${o.it?' font-style="italic"':""}>${s}</text>`},
    atom(x,y,l,o={}){const r=o.r||(String(l).replace(/<[^>]+>/g,"").length>1?15:12);return `<g class="${o.g||""}"><circle cx="${f(x)}" cy="${f(y)}" r="${r}" class="abg"/>${H.t(x,y,l,{s:o.s||19,w:700,c:o.c||"tk"})}</g>`},
    bond(x1,y1,x2,y2,n=1,o={}){const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,t1=o.t1??0,t2=o.t2??0;
      const ax=x1+ux*t1,ay=y1+uy*t1,bx=x2-ux*t2,by=y2-uy*t2,px=-uy,py=ux,g=o.gap||5,c=o.c||"bk";
      const ln=(k,cl)=>`<line x1="${f(ax+px*k)}" y1="${f(ay+py*k)}" x2="${f(bx+px*k)}" y2="${f(by+py*k)}" class="${cl||c}"/>`;
      if(n===2)return ln(-g/1.6)+ln(g/1.6,o.c2);if(n===3)return ln(-g)+ln(0)+ln(g,o.c2);return ln(0)},
    arrow(x1,y1,x2,y2,bend=36,o={}){const mx=(x1+x2)/2,my=(y1+y2)/2,dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,cx=mx-dy/L*bend,cy=my+dx/L*bend;
      return `<path d="M${f(x1)} ${f(y1)} Q${f(cx)} ${f(cy)} ${f(x2)} ${f(y2)}" class="arw ${o.c||"ae"}" marker-end="url(#${o.fish?"axH":"axF"}${o.c==="ak"?"k":""})"/>`},
    line(x1,y1,x2,y2,o={}){return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" class="${o.c||"bk"}"${o.m?` marker-end="url(#axFk)"`:""}/>`},
    dots(x,y,n=1,o={}){const a=o.a||0,g=7;let s="";for(let i=0;i<n;i++){const k=(i-(n-1)/2)*g;s+=`<circle cx="${f(x+Math.cos(a)*k)}" cy="${f(y+Math.sin(a)*k)}" r="3.2" class="${o.c||"de"}"/>`}return s},
    chg(x,y,s,o={}){return `<g><circle cx="${f(x)}" cy="${f(y)}" r="9" class="cbg ${o.c||""}"/>${H.t(x,y+0.5,s,{s:14,w:700,c:o.tc||"tw"})}</g>`},
    box(x,y,w,h,l,o={}){return `<g${o.hit?` data-hit="${o.hit}"`:""}><rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${o.rx??10}" class="${o.c||"bx"}"/>${l!==""?H.t(x+w/2,y+h/2,l,{s:o.s||16,w:o.w||600,c:o.tc||"tk"}):""}</g>`},
    hex(cx,cy,r,rot=-90){const p=[];for(let i=0;i<6;i++){const a=(rot+60*i)*Math.PI/180;p.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])}return p},
    benz(cx,cy,r,o={}){const p=H.hex(cx,cy,r,o.rot??-90);let s="";for(let i=0;i<6;i++){const a=p[i],b=p[(i+1)%6];s+=H.bond(a[0],a[1],b[0],b[1],1)}
      if(o.circle)s+=`<circle cx="${cx}" cy="${cy}" r="${f(r*0.62)}" class="bk" fill="none"/>`;
      else for(const i of [0,2,4]){const a=p[i],b=p[(i+1)%6],ix=cx+(a[0]+b[0]-2*cx)*0.78,iy=cy+(a[1]+b[1]-2*cy)*0.78,ax=cx+(a[0]-cx)*0.78,ay=cy+(a[1]-cy)*0.78,bx=cx+(b[0]-cx)*0.78,by=cy+(b[1]-cy)*0.78;s+=`<line x1="${f(ax+(bx-ax)*.12)}" y1="${f(ay+(by-ay)*.12)}" x2="${f(bx-(bx-ax)*.12)}" y2="${f(by-(by-ay)*.12)}" class="bk"/>`;void ix;void iy}
      return s},
    zig(x0,y0,n,dx=42,dy=24,up=true){const p=[];for(let i=0;i<n;i++)p.push([x0+i*dx,y0+((i%2===0)===up?0:-dy)]);return p},
    path(pts,o={}){return `<polyline points="${pts.map(p=>f(p[0])+","+f(p[1])).join(" ")}" class="${o.c||"bk"}" fill="none"/>`},
    at(s,inner,e){return `<g data-s="${s}"${e!=null?` data-e="${e}"`:""}>${inner}</g>`},
    rv(i,inner){return `<g data-r="${i}">${inner}</g>`},
    hit(id,inner){return `<g data-hit="${id}">${inner}</g>`},
    cloud(cx,cy,rx,ry,o={}){return `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" class="${o.c||"cl"}"/>`},
    lobe(cx,cy,ang,len,w,o={}){const a=ang*Math.PI/180,x=cx+Math.cos(a)*len/2,y=cy+Math.sin(a)*len/2;return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(len/2)}" ry="${f(w/2)}" transform="rotate(${ang} ${f(x)} ${f(y)})" class="${o.c||"lb"}"/>`}
  };

  /* ---------- CSS ---------- */
  function css(){
    if(document.getElementById("anxcss"))return;
    const st=document.createElement("style");st.id="anxcss";st.textContent=`
.anx{--xa:#B85A2E;margin:14px 0 18px;border:1.5px solid color-mix(in srgb,var(--xa) 35%,var(--line,#e2d7c8));border-radius:16px;background:var(--surface,#fff);overflow:hidden}
.anx-hd{display:flex;align-items:center;gap:10px;padding:10px 14px;background:color-mix(in srgb,var(--xa) 9%,var(--surface,#fff));border-bottom:1px solid color-mix(in srgb,var(--xa) 22%,var(--line,#e2d7c8))}
.anx-hd b{flex:1;min-width:0;font-size:16px;color:var(--ink,#2a2420);line-height:1.35}
.anx-k{flex:none;font-size:12.5px;font-weight:700;color:#fff;background:var(--xa);border-radius:999px;padding:3px 10px;white-space:nowrap}
.anx-st{background:var(--sunk,#f4efe7);padding:6px 6px 2px;touch-action:manipulation}
.anx-st svg{display:block;width:100%;height:auto;max-height:420px;margin:0 auto;overflow:visible}
.anx-cap{padding:10px 14px;font-size:15px;line-height:1.6;min-height:3.4em;color:var(--ink,#2a2420)}
.anx-cap b{color:var(--xa)}
.anx-ct{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:0 14px 12px}
.anx-ct .sp{flex:1}
.anx-b{min-height:42px;padding:6px 14px;border-radius:12px;border:1px solid var(--line,#e2d7c8);background:var(--surface,#fff);font:inherit;font-size:14.5px;color:var(--ink,#2a2420);cursor:pointer}
.anx-b.pri{background:var(--xa);border-color:var(--xa);color:#fff;font-weight:600}
.anx-b:disabled{opacity:.4;cursor:default}
.anx-n{font-size:13px;color:var(--muted,#6b5d50);font-variant-numeric:tabular-nums}
.anx-dots{display:flex;gap:5px}
.anx-dots i{width:8px;height:8px;border-radius:50%;background:color-mix(in srgb,var(--xa) 22%,#fff)}
.anx-dots i.on{background:var(--xa)}
.anx-q{padding:10px 14px 4px;font-size:15.5px;font-weight:600;color:var(--ink,#2a2420);line-height:1.5}
.anx-ops{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;padding:6px 14px 4px}
.anx-op{min-height:46px;padding:8px 12px;border-radius:12px;border:1.5px solid var(--line,#e2d7c8);background:var(--surface,#fff);font:inherit;font-size:15px;color:var(--ink,#2a2420);cursor:pointer;text-align:center;line-height:1.35}
.anx-op.ok,.anx [data-hit].ok>*:first-child{border-color:var(--ok,#1c8f61)}
.anx-op.ok{background:color-mix(in srgb,var(--ok,#1c8f61) 14%,#fff);color:var(--ok,#1c8f61);font-weight:700}
.anx-op.no{border-color:var(--bad,#c9343a);background:color-mix(in srgb,var(--bad,#c9343a) 10%,#fff);animation:anxsh .3s}
.anx-tokrow{display:flex;align-items:center;gap:10px;padding:8px 14px 0;font-size:14px;color:var(--muted,#6b5d50)}
.anx-tok{min-height:42px;padding:6px 16px;border-radius:999px;border:2px dashed var(--xa);background:color-mix(in srgb,var(--xa) 10%,#fff);color:var(--xa);font:inherit;font-weight:700;font-size:16px;cursor:grab;touch-action:none;user-select:none}
.anx-tok[aria-pressed="true"]{border-style:solid;background:var(--xa);color:#fff}
.anx-fly{position:fixed;z-index:90;pointer-events:none;padding:6px 16px;border-radius:999px;background:var(--xa);color:#fff;font-weight:700;font-size:16px;transform:translate(-50%,-50%);box-shadow:0 6px 18px rgba(0,0,0,.2)}
.anx-sl{display:flex;flex-wrap:wrap;gap:6px;padding:10px 14px 0}
.anx-sl button{flex:1 1 auto;min-height:40px;padding:6px 10px;border-radius:10px;border:1px solid var(--line,#e2d7c8);background:var(--surface,#fff);font:inherit;font-size:14px;color:var(--ink,#2a2420);cursor:pointer}
.anx-sl button[aria-pressed="true"]{background:var(--xa);border-color:var(--xa);color:#fff;font-weight:600}
.anx-rg{display:flex;align-items:center;gap:10px;padding:10px 14px 0}
.anx-rg input{flex:1;accent-color:var(--xa);height:32px}
.anx-rg output{min-width:84px;text-align:right;font-weight:700;color:var(--xa);font-variant-numeric:tabular-nums}
@keyframes anxsh{0%,100%{transform:none}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
@keyframes anxdraw{from{stroke-dashoffset:var(--len)}to{stroke-dashoffset:0}}
@keyframes anxin{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:none}}
.anx svg text{font-family:inherit;pointer-events:none}
.anx .tk{fill:var(--ink,#2a2420)} .anx .tm{fill:var(--muted,#6b5d50)} .anx .ta{fill:var(--xa)} .anx .te{fill:#C0392B} .anx .tb{fill:#2F64A8} .anx .tg{fill:#22764B} .anx .tw{fill:#fff}
.anx .bk{stroke:var(--ink,#2a2420);stroke-width:2.6;stroke-linecap:round;fill:none}
.anx .ba{stroke:var(--xa);stroke-width:3.4;stroke-linecap:round;fill:none}
.anx .bb{stroke:#2F64A8;stroke-width:2.6;stroke-linecap:round;fill:none}
.anx .bm{stroke:var(--muted,#8a7c6e);stroke-width:2;stroke-dasharray:5 5;fill:none}
.anx .bw{stroke:#C0392B;stroke-width:2.6;stroke-linecap:round;fill:none}
.anx .abg{fill:var(--sunk,#f4efe7)}
.anx .cbg{fill:#C0392B} .anx .cbg.b{fill:#2F64A8} .anx .cbg.g{fill:#22764B} .anx .cbg.k{fill:var(--ink,#2a2420)}
.anx .de{fill:#C0392B} .anx .db{fill:#2F64A8}
.anx .ae{stroke:#C0392B;stroke-width:2.4;fill:none} .anx .ak{stroke:var(--ink,#2a2420);stroke-width:2.2;fill:none}
.anx .cl{fill:color-mix(in srgb,#2F64A8 16%,transparent);stroke:color-mix(in srgb,#2F64A8 45%,transparent);stroke-width:1.5}
.anx .clr{fill:color-mix(in srgb,#C0392B 15%,transparent);stroke:color-mix(in srgb,#C0392B 45%,transparent);stroke-width:1.5}
.anx .lb{fill:color-mix(in srgb,var(--xa) 22%,transparent);stroke:var(--xa);stroke-width:1.5}
.anx .lbb{fill:color-mix(in srgb,#2F64A8 20%,transparent);stroke:#2F64A8;stroke-width:1.5}
.anx .bx{fill:var(--surface,#fff);stroke:var(--line,#d8ccbc);stroke-width:1.5}
.anx .bxa{fill:color-mix(in srgb,var(--xa) 12%,#fff);stroke:var(--xa);stroke-width:1.8}
.anx .bxo{fill:color-mix(in srgb,#22764B 14%,#fff);stroke:#22764B;stroke-width:2}
.anx .hl{fill:color-mix(in srgb,#E0A100 35%,transparent);stroke:none}
.anx [data-s],.anx [data-r]{transition:opacity .35s}
.anx .off{opacity:0;pointer-events:none}
.anx .pop{animation:anxin .35s both;transform-box:fill-box;transform-origin:center}
.anx .arw.drw{stroke-dasharray:var(--len);animation:anxdraw .7s ease-out both}
.anx [data-hit]{cursor:pointer}
.anx [data-hit]:hover>*:first-child{stroke:var(--xa);stroke-width:2.6}
.anx [data-hit].ok>rect,.anx [data-hit].ok>circle,.anx [data-hit].ok>ellipse{stroke:#22764B;stroke-width:3;fill:color-mix(in srgb,#22764B 18%,transparent)}
.anx [data-hit].no>rect,.anx [data-hit].no>circle,.anx [data-hit].no>ellipse{stroke:#C0392B;stroke-width:3;fill:color-mix(in srgb,#C0392B 14%,transparent)}
.anx .hz{fill:transparent;stroke:color-mix(in srgb,var(--xa) 55%,transparent);stroke-width:2;stroke-dasharray:4 4}
`;
    document.head.appendChild(st);
  }
  const DEFS=`<defs><marker id="axF" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#C0392B"/></marker><marker id="axH" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 5z" fill="#C0392B"/></marker><marker id="axFk" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>`;
  const svgOf=(vb,inner)=>`<svg viewBox="${vb||"0 0 600 300"}" xmlns="http://www.w3.org/2000/svg" role="img" style="color:var(--ink,#2a2420)">${DEFS}${inner}</svg>`;
  function fit(root){const sv=root.querySelector("svg");if(!sv)return;const vb=sv.viewBox.baseVal,w=sv.getBoundingClientRect().width;if(!vb||!w)return;const k=w/vb.width;if(k>=0.78)return;
    sv.querySelectorAll("text").forEach(t=>{const fs=+t.getAttribute("font-size")||16,want=Math.min(fs*1.42,Math.max(fs,12.6/k));if(want>fs)t.setAttribute("font-size",(Math.round(want*10)/10))})}
  function drawArrows(root){if(RM())return;root.querySelectorAll(".arw:not(.drw)").forEach(p=>{const g=p.closest("[data-s],[data-r]");if(g&&g.classList.contains("off"))return;try{const L=p.getTotalLength();p.style.setProperty("--len",L);p.classList.add("drw")}catch(e){}})}

  /* ---------- step engine ---------- */
  function step(card,sp){
    const N=sp.steps.length;let k=0,timer=null;
    card.insertAdjacentHTML("beforeend",`<div class="anx-st">${svgOf(sp.vb,sp.svg)}</div><div class="anx-cap" aria-live="polite"></div>
<div class="anx-ct"><button type="button" class="anx-b" data-a="prev">← ย้อน</button><button type="button" class="anx-b pri" data-a="next">ถัดไป →</button><span class="anx-dots">${"<i></i>".repeat(N)}</span><span class="sp"></span><button type="button" class="anx-b" data-a="play">▶ เล่นเอง</button><button type="button" class="anx-b" data-a="re" aria-label="เริ่มใหม่">⟲</button></div>`);
    const svg=card.querySelector("svg"),cap=card.querySelector(".anx-cap");requestAnimationFrame(()=>fit(card));
    const paint=(anim)=>{svg.querySelectorAll("[data-s]").forEach(g=>{const s=+g.dataset.s,e=g.dataset.e!=null?+g.dataset.e:1e9,on=s<=k&&k<e,was=!g.classList.contains("off");g.classList.toggle("off",!on);if(!on)g.classList.remove("pop");if(on&&!was&&anim){g.querySelectorAll(".arw").forEach(p=>p.classList.remove("drw"));if(!RM()){g.classList.remove("pop");g.getBoundingClientRect();g.classList.add("pop")}}});
      if(anim)drawArrows(svg);cap.innerHTML=sp.steps[k];
      card.querySelectorAll(".anx-dots i").forEach((d,i)=>d.classList.toggle("on",i<=k));
      card.querySelector('[data-a="prev"]').disabled=k===0;const nx=card.querySelector('[data-a="next"]');nx.disabled=k===N-1;nx.textContent=k===N-1?"จบแล้ว ✓":"ถัดไป →";};
    const st=RCS.step({root:card,cap,hide:[card.querySelector(".anx-st"),card.querySelector(".anx-ct")],n:N,cur:()=>k,go:(i,an)=>{if(i===0&&!an)svg.querySelectorAll(".drw").forEach(p=>p.classList.remove("drw"));k=i;paint(true);},ask:sp.ask,caps:sp.steps,t:sp.title,ms:2800,playing:on=>{card.querySelector('[data-a="play"]').textContent=on?"⏸ หยุด":"▶ เล่นเอง";}});
    card.querySelector(".anx-ct").addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a;
      if(a==="next")st.next();else if(a==="prev"){if(k>0)st.prev();}else if(a==="re")st.reset();else if(a==="play")st.play();});
    svg.addEventListener("click",()=>{if(k<N-1&&!st.auto)st.next();});
    paint(true);
  }

  /* ---------- tap / drag engine ---------- */
  function tap(card,sp){
    const R=sp.rounds;let r=0,first=0,tried=false,solved=false,armed=false;
    card.insertAdjacentHTML("beforeend",`<div class="anx-q"></div><div class="anx-tokrow" hidden></div><div class="anx-st"></div><div class="anx-ops"></div><div class="anx-cap" aria-live="polite"></div>
<div class="anx-ct"><span class="anx-n"></span><span class="sp"></span><button type="button" class="anx-b" data-a="re">⟲ เริ่มใหม่</button><button type="button" class="anx-b pri" data-a="next" disabled>ข้อถัดไป →</button></div>`);
    const q=card.querySelector(".anx-q"),st=card.querySelector(".anx-st"),ops=card.querySelector(".anx-ops"),cap=card.querySelector(".anx-cap"),tr=card.querySelector(".anx-tokrow"),n=card.querySelector(".anx-n"),nx=card.querySelector('[data-a="next"]');
    const okSet=()=>[].concat(R[r].ok);
    function load(){const x=R[r];tried=false;solved=false;armed=false;
      q.innerHTML=`<span style="color:var(--xa)">${r+1}/${R.length}</span> · ${x.q}`;
      const body=x.svg??sp.svg;st.hidden=!body;if(body){st.innerHTML=svgOf(x.vb||sp.vb,body);fit(st);st.querySelectorAll("[data-r]").forEach(g=>g.classList.toggle("off",+g.dataset.r>=r));}
      ops.innerHTML=(x.opts||[]).map(([id,l])=>`<button type="button" class="anx-op" data-o="${esc(id)}">${l}</button>`).join("");ops.hidden=!(x.opts&&x.opts.length);
      if(x.tok){tr.hidden=false;tr.innerHTML=`<button type="button" class="anx-tok" aria-pressed="false">${x.tok}</button><span>ลากไปวาง · หรือแตะแล้วแตะตำแหน่ง</span>`;wireTok(tr.querySelector(".anx-tok"));}else{tr.hidden=true;tr.innerHTML="";}
      cap.innerHTML=x.hint||"";nx.disabled=true;nx.textContent=r===R.length-1?"ดูผล →":"ข้อถัดไป →";n.textContent=`ถูกตั้งแต่ครั้งแรก ${first}/${R.length}`;}
    function choose(id,el){if(solved)return;const x=R[r];
      if(okSet().includes(id)){solved=true;if(!tried)first++;{const lb=(x.opts||[]).filter(p=>okSet().includes(p[0])).map(p=>p[1]),ot=(x.opts||[]).filter(p=>!okSet().includes(p[0])).map(p=>p[1]);RC.put(lb.length&&ot.length?{q:sp.title+" · "+x.q,o:[lb[0],...ot.slice(0,3)],e:x.win||"",c:RCS.cid()}:{q:sp.title+" · "+x.q,a:x.win||"ดูในภาพของหัวข้อนี้",c:RCS.cid()},tried?"no":"ok");}
        if(el)el.classList.add("ok");st.querySelectorAll(`[data-r="${r}"]`).forEach(g=>{g.classList.remove("off");if(!RM())g.classList.add("pop")});drawArrows(st);
        cap.innerHTML=`<b>✓ ถูกต้อง</b> ${x.win||""}`;nx.disabled=false;n.textContent=`ถูกตั้งแต่ครั้งแรก ${first}/${R.length}`;
        const t=tr.querySelector(".anx-tok");if(t){t.disabled=true;t.setAttribute("aria-pressed","false")}}
      else{tried=true;if(el){el.classList.remove("no");void el.offsetWidth;el.classList.add("no");setTimeout(()=>el.classList.remove("no"),900)}
        cap.innerHTML=`<b style="color:#C0392B">✗ ยังไม่ใช่</b> ${(x.why&&x.why[id])||x.no||"ลองอีกครั้ง"}`;}
    }
    function wireTok(t){
      t.onpointerdown=e=>{if(solved)return;e.preventDefault();const fly=document.createElement("div");fly.className="anx-fly";fly.innerHTML=t.innerHTML;fly.style.setProperty("--xa",getComputedStyle(card).getPropertyValue("--xa"));document.body.appendChild(fly);
        const mv=ev=>{fly.style.left=ev.clientX+"px";fly.style.top=ev.clientY+"px";};mv(e);let moved=false;const sx=e.clientX,sy=e.clientY;
        const move=ev=>{if(Math.hypot(ev.clientX-sx,ev.clientY-sy)>6)moved=true;mv(ev)};
        const up=ev=>{removeEventListener("pointermove",move);removeEventListener("pointerup",up);fly.remove();if(!moved){armed=!armed;t.setAttribute("aria-pressed",String(armed));return;}
          const el=document.elementFromPoint(ev.clientX,ev.clientY),h=el&&el.closest&&el.closest("[data-hit]");if(h&&st.contains(h))choose(h.dataset.hit,h);};
        addEventListener("pointermove",move);addEventListener("pointerup",up);};
      t.onclick=e=>{if(e.detail===0){armed=!armed;t.setAttribute("aria-pressed",String(armed));}};}
    st.addEventListener("click",e=>{const h=e.target.closest("[data-hit]");if(!h)return;const x=R[r];if(x.tok&&!armed&&!x.tapOk){cap.innerHTML="ลากหรือแตะชิ้นด้านบนก่อน แล้วค่อยแตะตำแหน่ง";return;}choose(h.dataset.hit,h);});
    ops.addEventListener("click",e=>{const b=e.target.closest("[data-o]");if(b)choose(b.dataset.o,b);});
    card.querySelector(".anx-ct").addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b)return;
      if(b.dataset.a==="re"){r=0;first=0;load();return;}
      if(b.dataset.a==="next"&&solved){if(r<R.length-1){r++;load();}else{q.innerHTML=`จบแล้ว · ถูกตั้งแต่ครั้งแรก <b style="color:var(--xa)">${first}/${R.length}</b>`;st.hidden=true;ops.hidden=true;tr.hidden=true;cap.innerHTML=sp.end||"กด ⟲ เพื่อเล่นใหม่";nx.disabled=true;}}});
    load();
  }

  /* ---------- slide engine ---------- */
  function slide(card,sp){
    const disc=!!sp.ticks;let v=sp.val??(disc?0:sp.min);
    card.insertAdjacentHTML("beforeend",(disc?`<div class="anx-sl">${sp.ticks.map((l,i)=>`<button type="button" data-i="${i}">${l}</button>`).join("")}</div>`:`<div class="anx-rg"><input type="range" min="${sp.min}" max="${sp.max}" step="${sp.step||1}" value="${v}" aria-label="${esc(sp.lab||"ค่า")}"><output></output></div>`)+`<div class="anx-st"></div><div class="anx-cap" aria-live="polite"></div>`);
    const st=card.querySelector(".anx-st"),cap=card.querySelector(".anx-cap");
    const paint=()=>{st.innerHTML=svgOf(sp.vb,sp.render(v));fit(st);cap.innerHTML=sp.cap(v);drawArrows(st);
      if(disc)card.querySelectorAll(".anx-sl button").forEach(b=>b.setAttribute("aria-pressed",String(+b.dataset.i===v)));else card.querySelector(".anx-rg output").textContent=sp.fmt?sp.fmt(v):v;};
    if(disc)card.querySelector(".anx-sl").addEventListener("click",e=>{const b=e.target.closest("[data-i]");if(b){v=+b.dataset.i;paint();}});
    else card.querySelector(".anx-rg input").addEventListener("input",e=>{v=+e.target.value;paint();});
    paint();
  }

  const KIND={step:"กดทีละขั้น",tap:"ลองทำเอง",slide:"เลื่อนดู"};
  function mount(view,ch,id,accent){
    const sp=REG[ch]&&REG[ch][id];if(!sp||view.querySelector(".anx"))return;css();
    const card=document.createElement("div");card.className="anx";if(accent)card.style.setProperty("--xa",accent);
    card.innerHTML=`<div class="anx-hd"><span class="anx-k">▶ ${KIND[sp.t]}</span><b>${sp.title}</b></div>`;
    const anchor=view.querySelector(".lede")||view.querySelector("h2");
    if(anchor)anchor.insertAdjacentElement("afterend",card);else view.prepend(card);
    sp.ask=RCS.F("anim",ch)[id];
    try{({step,tap,slide})[sp.t](card,sp);if(sp.t==="slide")RCS.predict(card.querySelector(".anx-sl,.anx-rg"),card.querySelector(".anx-sl,.anx-rg"),RCS.F("slide",ch)[id],{c:ch});}catch(e){card.remove();console.error("ANX",ch,id,e);}
  }
  window.ANX={reg:(ch,id,sp)=>{(REG[ch]=REG[ch]||{})[id]=sp},mount,H,REG};
})();
