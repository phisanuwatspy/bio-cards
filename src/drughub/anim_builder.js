(function(){
"use strict";
const SPECS=/*SPECS*/;
const COL=["#FFB454","#7FD1FF","#C9A2FF","#7EE0B0"];
const CM=/[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/g;
const est=(t,fs)=>String(t).replace(CM,"").length*fs*0.6;
const fit=(t,fs,max,min)=>{min=min||11;while(fs>min&&est(t,fs)>max)fs-=0.5;return fs;};
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function lines(t,fs,max){if(est(t,fs)<=max)return [t];const s=String(t);let best=-1,bd=1e9;for(let i=1;i<s.length-1;i++){if(s[i]===" "||s[i]==="-"){const d=Math.abs(i-s.length/2);if(d<bd){bd=d;best=i;}}}
  if(best<0)return [t];return [s.slice(0,s[best]==="-"?best+1:best).trim(),s.slice(best+1).trim()];}
function txt(x,y,t,fs,fill,w,extra){const L=lines(t,fs,w);const dy=fs*1.4;const y0=y-(L.length-1)*dy/2;
  return L.map((l,i)=>`<text x="${x}" y="${(y0+i*dy).toFixed(1)}" text-anchor="middle" font-size="${fs}" font-weight="${w&&extra&&extra.b?700:600}" fill="${fill}">${esc(l)}</text>`).join("");}
function mk(sp){
  const N=sp.nodes.length,nw=N===2?160:N===3?124:92,gap=N>1?(440-N*nw)/(N-1):0,cy=100,nh=46;
  const cx=i=>20+nw/2+i*(nw+gap),gx=i=>(cx(i)+cx(i+1))/2;
  const pos=a=>a[0]==="n"?{x:cx(a[1])+nw/2-6,y:cy-nh/2+4}:{x:gx(a[1]),y:cy};
  let s=`<defs><linearGradient id="ndg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22406A"/><stop offset="1" stop-color="#172D4C"/></linearGradient></defs>`;
  /* arrows + edge labels */
  for(let i=0;i<N-1;i++){if(sp.links[i]){const x1=cx(i)+nw/2+4,x2=cx(i+1)-nw/2-8;
      s+=`<g class="ar" style="opacity:0"><path id="a${i}" d="M${x1} ${cy}H${x2}" stroke="#7E9CC6" stroke-width="2.5" fill="none"/><path d="M${x2} ${cy-6}L${x2+7} ${cy}L${x2} ${cy+6}z" fill="#7E9CC6"/></g>`;}
    if(sp.el[i]){const w=nw+gap-8,fs=fit(sp.el[i],12,w);s+=`<g class="el" id="e${i}" style="opacity:0">${txt(gx(i),66,sp.el[i],fs,"#FFD36A",w)}</g>`;}}
  /* nodes */
  sp.nodes.forEach((n,i)=>{const x=cx(i),w=nw-12,fs=fit(n[0],14,w,11.5);
    s+=`<g class="nd" id="n${i}" style="opacity:0"><rect x="${x-nw/2}" y="${cy-nh/2}" width="${nw}" height="${nh}" rx="12" fill="url(#ndg)" stroke="#5B80B4" stroke-width="1.6"/>${txt(x,cy+5,n[0],fs,"#EEF4FF",w,{b:1})}`+
      (n[1]?`${txt(x,cy+nh/2+17,n[1],fit(n[1],11.5,nw+gap-10,11),"#A9C1E0",nw+gap-10)}`:"")+`</g>`;});
  /* drugs */
  const D=sp.dr;let fs=12,ws=D.map(d=>Math.min(170,Math.max(72,est(d.n,fs)+24)));
  let tot=ws.reduce((a,b)=>a+b,0)+(D.length-1)*10;if(tot>456){fs=11;ws=D.map(d=>Math.min(150,Math.max(66,est(d.n,fs)+20)));tot=ws.reduce((a,b)=>a+b,0)+(D.length-1)*10;}
  let x=240-tot/2;const tx=ws.map(w=>{const c=x+w/2;x+=w+10;return c;});
  const seenP={};D.forEach((d,j)=>{const c=COL[j%COL.length],w=ws[j];
    const pill=`<rect x="${-w/2}" y="-14" width="${w}" height="28" rx="14" fill="${c}" stroke="#0F1E33" stroke-width="1.5"/><text y="4.5" text-anchor="middle" font-size="${fs}" font-weight="700" fill="#0F1E33">${esc(d.n)}</text>`;
    s+=`<g transform="translate(${tx[j].toFixed(1)},262)" opacity=".42">${pill}</g>`;
    s+=`<g transform="translate(${tx[j].toFixed(1)},262)"><g id="p${j}" class="pm" style="opacity:0">${pill}</g></g>`;
    d.at.forEach((a,k)=>{const p=pos(a),u=!seenP[a.join("")];seenP[a.join("")]=1;s+=`<g id="m${j}_${k}" class="mk mk${j}${u?" mku":""}" style="opacity:0"><circle cx="${p.x}" cy="${p.y}" r="11" fill="${d.k==="act"?"#3DDC97":"#FF6B6B"}" stroke="#0F1E33" stroke-width="2"/><text x="${p.x}" y="${p.y+4.5}" text-anchor="middle" font-size="13" font-weight="700" fill="#0F1E33">${d.k==="act"?"+":"✕"}</text></g>`;});
    s+=`<g id="fx${j}" class="fx" style="opacity:0">${txt(240,220,"→ "+d.fx,fit("→ "+d.fx,13,440),"#FFD36A",440)}</g>`;});
  const tgt=j=>{const xs=D[j].at.map(a=>a[0]==="n"?cx(a[1]):gx(a[1]));return {dx:xs.reduce((a,b)=>a+b,0)/xs.length-tx[j],dy:178-262};};
  const hideAll=A=>{A.off(".pm").off(".mk").off(".fx");};
  const steps=[{c:sp.intro,d:3200,run:A=>{A.on(".nd",500).on(".el",600);A.later(300,A=>{A.on(".ar",400);for(let i=0;i<N-1;i++)if(sp.links[i])A.flow("a"+i,{n:3,r:5,ms:1500,col:"#FFD36A"});});}}];
  D.forEach((d,j)=>steps.push({c:d.c,d:3400,run:A=>{A.on(".nd").on(".el").on(".ar");hideAll(A);const t=tgt(j);A.on("#p"+j,300).to("#p"+j,t.dx,t.dy,900);
    A.later(800,A=>{A.on(".mk"+j,350).pulse(".mk"+j);A.on("#fx"+j,400);});}}));
  steps.push({c:sp.end,d:3600,run:A=>{A.on(".nd").on(".el").on(".ar");hideAll(A);A.on(".mku",500);}});
  const sc={tp:sp.tp,t:sp.t,svg:s,steps};
  if(sp.ctl&&D.length>1){const last=steps.length-1;
    sc.ctl={k:"pick",l:"เลือกยา แล้วดูว่าออกฤทธิ์ตรงไหน",o:D.map(d=>d.n),v:0,go:last,set(svg,v,live,cur){
      if(cur!==last)return '<span class="muted">กดเลือกยาเพื่อดูจุดที่ยาออกฤทธิ์</span>';
      svg.querySelectorAll(".pm,.mk,.fx").forEach(e=>e.style.opacity=0);
      const t=tgt(v),p=svg.querySelector("#p"+v);p.style.opacity=1;p.style.transform=`translate(${t.dx}px,${t.dy}px)`;
      svg.querySelectorAll(".mk"+v).forEach(e=>e.style.opacity=1);svg.querySelector("#fx"+v).style.opacity=1;
      const d=D[v];return `<b>${esc(d.n)}</b> (${esc(d.s)}) · ${esc(d.cls)} → ${esc(d.fx)}`;}};}
  return sc;
}
window.ANS=window.ANS||{};
for(const k in SPECS)window.ANS[k]=SPECS[k].map(mk);
})();
