/* เครื่องมือวาด + ตัวเล่น Sim ร่วม 7 วิชา · ต้นฉบับ src/game/sim-kit.js · ข้อมูลอยู่ใน sim-data-1.js ของแต่ละวิชา */
(function(){
"use strict";
const f1=n=>Math.round(n*10)/10,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),esc=t=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;");
const C={b:"#8fd6ff",p:"#ff9fb4",y:"#ffd36b",g:"#3ddc97",r:"#ff7b7b",v:"#c9b0ff",m:"#aab4e0",w:"#ffffff",o:"#ffb066",d:"#2a3566"};
const hs=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x);};
const h={C,cl,f1,hs,
 T:(x,y,t,o)=>{o=o||{};return `<text x="${f1(x)}" y="${f1(y)}" font-size="${o.s||21}" fill="${o.c||"#fff"}" text-anchor="${o.a||"middle"}" font-weight="${o.w||600}"${o.op!=null?` opacity="${o.op}"`:""}>${esc(t)}</text>`},
 R:(x,y,w,H,c,o)=>{o=o||{};return `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(0,w))}" height="${f1(Math.max(0,H))}" rx="${o.r==null?10:o.r}" fill="${c}"${o.s?` stroke="${o.s}" stroke-width="${o.sw||3}"`:""}${o.op!=null?` opacity="${o.op}"`:""}${o.x||""}/>`},
 O:(x,y,r,c,o)=>{o=o||{};return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(Math.max(0,r))}" fill="${c}"${o.s?` stroke="${o.s}" stroke-width="${o.sw||3}"`:""}${o.op!=null?` opacity="${o.op}"`:""}/>`},
 E:(x,y,a,b,c,o)=>{o=o||{};return `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(Math.max(0,a))}" ry="${f1(Math.max(0,b))}" fill="${c}"${o.s?` stroke="${o.s}" stroke-width="${o.sw||3}"`:""}${o.op!=null?` opacity="${o.op}"`:""}${o.rot?` transform="rotate(${f1(o.rot)} ${f1(x)} ${f1(y)})"`:""}/>`},
 P:(d,c,o)=>{o=o||{};return `<path d="${d}" fill="${o.f||"none"}" stroke="${c}" stroke-width="${o.w||3}" stroke-linecap="round" stroke-linejoin="round"${o.d?` stroke-dasharray="${o.d}"`:""}${o.op!=null?` opacity="${o.op}"`:""}/>`},
 L:(x1,y1,x2,y2,c,o)=>h.P(`M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}`,c,o),
 /* ลูกศร: v = ความแรง 0–1, inh = ยับยั้ง */
 A:(x1,y1,x2,y2,o)=>{o=o||{};const v=o.v==null?1:cl(o.v,0,1),c=o.c||(o.inh?C.r:C.b),dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,op=.22+.78*v;let s=`<g opacity="${f1(op*10)/10}">`+h.L(x1,y1,x2-ux*(o.inh?2:9),y2-uy*(o.inh?2:9),c,{w:3+2*v,d:o.d});
  s+=o.inh?h.L(x2-uy*11,y2+ux*11,x2+uy*11,y2-ux*11,c,{w:6}):`<path d="M${f1(x2)} ${f1(y2)}L${f1(x2-ux*16-uy*9)} ${f1(y2-uy*16+ux*9)}L${f1(x2-ux*16+uy*9)} ${f1(y2-uy*16-ux*9)}Z" fill="${c}"/>`;s+="</g>";
  if(v>.05&&o.t!=null){const n=Math.max(1,Math.round(L/60*v));for(let i=0;i<n;i++){const k=((o.t*(.25+.5*v)+i/n)%1);s+=h.O(x1+dx*k,y1+dy*k,4.5,"#fff",{op:.9});}}
  if(o.l)s+=h.T((x1+x2)/2+(o.lx||0),(y1+y2)/2+(o.ly==null?-10:o.ly),o.l,{s:18,c,a:o.a});return s;},
 /* ผังกล่อง: nodes {id:[x,y,label,val,color,w]} · edges [[a,b,v,inh,label,lx,ly]] */
 net:(N,Es,t)=>{const H=54,box=n=>{const w=n[5]||150;return {x:n[0],y:n[1],w:w/2+7,h:H/2+7}};const clip=(a,b)=>{const dx=b.x-a.x,dy=b.y-a.y,k=Math.min(dx?a.w/Math.abs(dx):9,dy?a.h/Math.abs(dy):9);return [a.x+dx*k,a.y+dy*k];};
  let s=Es.map(e=>{const a=box(N[e[0]]),b=box(N[e[1]]),p=clip(a,b),q=clip(b,a);return h.A(p[0],p[1],q[0],q[1],{v:e[2],inh:e[3],l:e[4],lx:e[5],ly:e[6],t});}).join("");
  for(const k in N){const n=N[k],w=n[5]||150,v=cl(n[3]==null?1:n[3],0,1),c=n[4]||C.b;s+=h.R(n[0]-w/2,n[1]-H/2,w,H,"#1b2552",{r:14,s:c,sw:2+2*v})+h.T(n[0],n[1]+(n[3]==null?7:1),n[2],{s:20});if(n[3]!=null)s+=h.R(n[0]-w/2+14,n[1]+11,w-28,7,"#0c1230",{r:4})+h.R(n[0]-w/2+14,n[1]+11,(w-28)*v,7,c,{r:4});}return s;},
 /* กราฟ: P={x,y,w,h,xr,yr,fs:[{f,c,d}|{p:[[x,y]],c}],pt,xl,yl,vl:[[x,label,c]],hl:[[y,label,c]]} */
 plot:P=>{const X=v=>P.x+(v-P.xr[0])/(P.xr[1]-P.xr[0])*P.w,Y=v=>P.y+P.h-cl((v-P.yr[0])/(P.yr[1]-P.yr[0]),0,1)*P.h;let s=h.R(P.x,P.y,P.w,P.h,"#0c1230",{r:8,op:.6});
  (P.band||[]).forEach(b=>s+=h.R(P.x,Y(b[1]),P.w,Y(b[0])-Y(b[1]),b[2],{r:0,op:.18}));
  (P.hl||[]).forEach(l=>s+=h.L(P.x,Y(l[0]),P.x+P.w,Y(l[0]),l[2]||C.m,{w:2,d:"5 7"})+(l[1]?h.T(P.ll?P.x+8:P.x+P.w-6,Y(l[0])-7,l[1],{s:18,a:P.ll?"start":"end",c:l[2]||C.m}):""));
  (P.vl||[]).forEach(l=>s+=h.L(X(l[0]),P.y,X(l[0]),P.y+P.h,l[2]||C.m,{w:2,d:"5 7"})+(l[1]?h.T(X(l[0])+7,P.y+20,l[1],{s:18,a:"start",c:l[2]||C.m}):""));
  P.fs.forEach(F=>{let d="";if(F.p)F.p.forEach((q,i)=>d+=(i?"L":"M")+f1(X(q[0]))+" "+f1(Y(q[1])));else for(let i=0;i<=80;i++){const x=P.xr[0]+(P.xr[1]-P.xr[0])*i/80;d+=(i?"L":"M")+f1(X(x))+" "+f1(Y(F.f(x)));}if(d)s+=h.P(d,F.c||C.b,{w:F.w||4,d:F.d});});
  s+=h.P(`M${P.x} ${P.y}V${P.y+P.h}H${P.x+P.w}`,C.m,{w:2.5});if(P.pt)s+=h.O(X(P.pt[0]),Y(P.pt[1]),9,C.y,{s:"#141a36",sw:3});
  if(P.xl)s+=h.T(P.x+P.w/2,P.y+P.h+25,P.xl,{s:18,c:C.m});if(P.yl)s+=h.T(P.x,P.y-10,P.yl,{s:18,c:C.m,a:"start"});return s;},
 /* แท่ง: [[label,0–1,color,text]] */
 bars:(x,y,w,H,B)=>{const g=w/B.length,bw=Math.min(78,g*.62);return h.L(x,y+H,x+w,y+H,C.m,{w:2.5})+B.map((b,i)=>{const cx=x+g*(i+.5),v=cl(b[1],0,1);return h.R(cx-bw/2,y,bw,H,"#0c1230",{r:8,op:.55})+h.R(cx-bw/2,y+H*(1-v),bw,H*v,b[2],{r:8})+h.T(cx,y+H+24,b[0],{s:b[4]||19})+h.T(cx,y+H*(1-v)-8<y+4?y+H*(1-v)+24:y+H*(1-v)-8,b[3]==null?Math.round(v*100)+"%":b[3],{s:18,c:y+H*(1-v)-8<y+4&&v>.1?"#141a36":"#fff"});}).join("");},
 dots:(x,y,w,H,n,c,t,o)=>{o=o||{};let s="";for(let i=0;i<n;i++){const a=hs(i,o.k||1),b=hs(i,(o.k||1)+7);s+=h.O(x+w*cl(a+.05*Math.sin(t*1.7+i*2.1),0,1),y+H*cl(b+.07*Math.cos(t*1.4+i*1.3),0,1),o.r||6,c,{s:"#141a36",sw:1.5});}return s;},
 hex:(x,y,r,c,o)=>{o=o||{};let d="";for(let i=0;i<6;i++){const a=Math.PI/6+i*Math.PI/3;d+=(i?"L":"M")+f1(x+r*Math.cos(a))+" "+f1(y+r*Math.sin(a));}return h.P(d+"Z",c,{w:5,f:o.f})+(o.ring?h.O(x,y,r*.58,"none",{s:c,sw:4}):"");},
 at:(x,y,l,c,o)=>{o=o||{};return h.O(x,y,o.r||25,c||"#e8ecff",{s:"#141a36",sw:3})+h.T(x,y+7,l,{s:o.s||20,c:o.t||"#141a36",w:700});},
 push:(s,k,v,dt,n)=>{const a=s[k]||(s[k]=[]);s["_"+k]=(s["_"+k]||0)+dt;if(!a.length||s["_"+k]>.06){s["_"+k]=0;a.push(v);if(a.length>(n||160))a.shift();}return a;},
 tr:(a,n)=>a.map((v,i)=>[i+(n||160)-a.length,v]),
 lerp:(a,b,dt,r)=>a+(b-a)*(1-Math.exp(-dt*(r||2)))
};
window.SIMH=h;window.SIMS=window.SIMS||{};
/* ตัวควบคุม */
window.R=(k,l,a,b,v,st,u)=>({y:"r",k,l,a,b,v,st:st||1,u:u||""});
window.K=(k,l,o,v)=>({y:"k",k,l,o,v:v==null?Object.keys(o)[0]:v});
window.G=(k,l,v)=>({y:"g",k,l,v:!!v});
window.B=(k,l)=>({y:"b",k,l,v:0});
window.document_safe=id=>typeof document==="undefined"?null:document.getElementById(id);
window.simMount=function(spec,E){
 const s={t:0},$=E.$,hold={};let touched=false,last=0;
 spec.ctl.forEach(c=>s[c.k]=c.v);
 $("stage").innerHTML='<svg viewBox="0 0 640 420" id="sv" role="img"></svg><div class="big" id="pills"></div>';$("sv").setAttribute("aria-label",spec.name);
 const box=$("ctl");let html="<h3>ปรับค่า</h3>",gs=[];
 spec.ctl.forEach(c=>{if(c.y==="r")html+=`<div class="sl"><label for="r-${c.k}">${c.l}</label><input type="range" id="r-${c.k}" min="${c.a}" max="${c.b}" step="${c.st}" value="${c.v}"><output id="o-${c.k}">${c.v}${c.u}</output></div>`;
  else if(c.y==="k")html+=`<div class="pk"><b>${c.l}</b><div class="chips" data-k="${c.k}">${Object.entries(c.o).map(([v,t])=>`<button type="button" class="chip" data-v="${v}" aria-pressed="${v===c.v}">${t}</button>`).join("")}</div></div>`;
  else gs.push(c);});
 if(gs.length)html+=`<div class="row pk">${gs.map(c=>`<button type="button" class="btn${c.y==="b"?" pri":""}" data-b="${c.k}"${c.y==="g"?` aria-pressed="${c.v}"`:""}>${c.l}</button>`).join("")}</div>`;
 box.innerHTML=html;
 const by=k=>spec.ctl.find(c=>c.k===k);
 function set(k,v){const c=by(k);if(!c)throw new Error("no control "+k);touched=true;for(const i in hold)hold[i]=0;
  if(c.y==="b"){s[k]++;}else if(c.y==="g"){s[k]=!!v;box.querySelector(`[data-b="${k}"]`).setAttribute("aria-pressed",String(s[k]));}
  else if(c.y==="k"){s[k]=String(v);box.querySelectorAll(`[data-k="${k}"] .chip`).forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.v===s[k])));}
  else{s[k]=+v;$("r-"+k).value=v;$("o-"+k).textContent=(+v)+c.u;}
  if(spec.on)spec.on(s,k);if(spec.tip){const m=spec.tip(s,k);if(m!=null)E.fb(m);}}
 box.oninput=e=>{if(e.target.type==="range")set(e.target.id.slice(2),e.target.value);};
 box.onclick=e=>{const c=e.target.closest(".chip");if(c)return set(c.parentNode.dataset.k,c.dataset.v);const b=e.target.closest("[data-b]");if(b){const k=b.dataset.b;set(k,by(k).y==="g"?!s[k]:1);}};
 E.why(`<p>${spec.why}</p><p class="legend">ภาพและตัวเลขเป็นแบบจำลองเพื่อให้เห็นทิศทาง ไม่ใช่ค่าจากผู้ป่วยจริง</p>`,"ที่มา: "+spec.src);
 let o={};
 function step(dt,draw){s.t+=dt;o=spec.calc?spec.calc(s,dt,h)||{}:{};
  if(touched)spec.missions.forEach((m,i)=>{if(m[1](s,o)){hold[i]=(hold[i]||0)+dt;if(hold[i]>=(m[3]||.6))E.complete(i);}else hold[i]=0;});
  last+=dt;if(draw!==false&&last>=.03){last=0;$("sv").innerHTML=spec.view(h,s,o);const p=spec.pills(s,o).map(x=>`<span class="pill ${x[2]||""}">${x[0]} <b>${x[1]}</b></span>`).join(""),pe=$("pills");if(pe&&pe._h!==p){pe._h=p;pe.innerHTML=p;}}}
 step(.031);
 window.__sim={s,set,step,spec,reset:()=>{touched=false},redraw:()=>{last=1;step(.0001)}};
 return step;
};
})();
