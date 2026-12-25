/* ใช้ร่วมกันทุกหน้าของบทที่สร้างจากคลัง: ตัดบรรทัดตามคำ + จัดวางความสัมพันธ์ + ▶ Animation */
window.XG=(function(){
const seg=(()=>{try{const s=new Intl.Segmenter('th',{granularity:'word'});return t=>[...s.segment(t)].map(x=>x.segment)}catch(e){return t=>t.split(/(\s+)/)}})();
const cx=document.createElement('canvas').getContext('2d');
const mw=(t,f)=>{cx.font=f;return cx.measureText(t).width;};
const THM=/^[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/;
function wrap(t,max,f){t=String(t);if(mw(t,f)<=max)return [t];const o=[];let l='';seg(t).forEach(w=>{if(mw((l+w).trim(),f)>max&&l.trim()){o.push(l.trim());l=w.trimStart();}else l+=w;
  while(mw(l,f)>max&&l.length>4){let n=l.length-1;while(n>2&&(mw(l.slice(0,n),f)>max||THM.test(l.slice(n))))n--;o.push(l.slice(0,n));l=l.slice(n);}});if(l.trim())o.push(l.trim());
  for(let i=1;i<o.length;i++)if(/^[·)+]/.test(o[i])&&o[i].length<3){o[i-1]+=' '+o[i];o.splice(i,1);i--;}
  return o.map((x,i)=>i?x.replace(/^· /,''):x).map((x,i)=>i<o.length-1?x.replace(/ ·$/,' ·'):x);}
const SY={'>':'→','x':'⊣','<':'◇','=':'═'},OPN={'>':'ทำให้เกิด','x':'ยับยั้ง','<':'ประกอบด้วย','=':'คู่กับ'};
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* ---- ▶ Animation ต่อหัวข้อ: ทุกความสัมพันธ์เป็น 1 แถว เห็นเหตุวิ่งไปหาผล ---- */
const F='600 14.6px "IBM Plex Sans Thai Looped","IBM Plex Sans Thai",sans-serif',F2='600 13.4px "IBM Plex Sans Thai Looped","IBM Plex Sans Thai",sans-serif';
const COL={'>':'#7FB8FF','x':'#F27D7D','<':'#B79CF2','=':'#5FD39A'};
function box(id,x,y,w,h,t,c,cl){const ls=wrap(t,w-16,F),k=Math.min(1.3,(w-(ls.length>1?28:18))/Math.max(...ls.map(l=>mw(l,F))),(h-6)/(ls.length*19)),big=k>=1,fs=big?+(14.6*k).toFixed(1):12.7,lh=big?19*k:16.5,y0=y+h/2-(ls.length-1)*lh/2+fs*.35;return `<g id="${id}" class="${cl||''}" style="opacity:0"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="13" fill="#13294A" stroke="${c}" stroke-width="2"/>${ls.map((l,i)=>`<text x="${x+w/2}" y="${(y0+i*lh).toFixed(1)}" text-anchor="middle" font-size="${fs}" font-weight="600" fill="#E8EEF7">${esc(l)}</text>`).join('')}</g>`;}
function anim(tp){const R=tp.rel,n=R.length,H=300,rh=Math.min(74,276/n),y0=(H-rh*n)/2,ph=Math.min(56,rh-8);let g='';
  R.forEach((r,i)=>{const y=y0+i*rh+(rh-ph)/2,m=y+ph/2,c=COL[r[1]],inh=r[1]==='x',lab=wrap(r[3]||OPN[r[1]],118,F2);
    if(i&&R[i-1][2]===r[0])g+=`<path id="k${i}" d="M392 ${(y-(rh-ph)).toFixed(1)} C392 ${(y-1).toFixed(1)} 88 ${(y-(rh-ph)+1).toFixed(1)} 88 ${y.toFixed(1)}" fill="none" stroke="#FFD36A" stroke-width="2" stroke-dasharray="4 4" style="opacity:0"/>`;
    g+=box('a'+i,8,y,160,ph,r[0],c)+box('b'+i,312,y,160,ph,r[2],c);
    const x1=172,x2=inh?300:306;
    g+=`<path id="p${i}" d="M${x1} ${m} L${x2-5} ${m}" fill="none" stroke="none"/><g id="w${i}" style="opacity:0"><line x1="${x1}" y1="${m}" x2="${x2-(r[1]==='='?0:7)}" y2="${m}" stroke="${c}" stroke-width="${r[1]==='='?5:3}" ${r[1]==='<'?'stroke-dasharray="5 5"':''}/>${r[1]==='='?`<line x1="${x1}" y1="${m}" x2="${x2}" y2="${m}" stroke="#0F1E33" stroke-width="1.6"/>`:inh?`<line x1="${x2-6}" y1="${m-11}" x2="${x2-6}" y2="${m+11}" stroke="${c}" stroke-width="4.5" stroke-linecap="round"/>`:`<path d="M${x2} ${m} l-11 -6 v12 z" fill="${c}"/>`}
      ${lab.slice(0,2).map((l,k)=>`<text x="${(x1+x2)/2}" y="${(k?m+16:m-8).toFixed(1)}" text-anchor="middle" font-size="11.6" font-weight="600" fill="${c}">${esc(l)}</text>`).join('')}</g>
      <g id="z${i}" style="opacity:0"><g transform="translate(4 -4)"><circle cx="466" cy="${y+4}" r="9" fill="${c}" stroke="#0F1E33" stroke-width="1.5"/>${inh?`<path d="M462 ${y} l8 8 M470 ${y} l-8 8" stroke="#0F1E33" stroke-width="2.2" stroke-linecap="round"/>`:r[1]==='>'?`<path d="M466 ${y+9} V${y-1} M462 ${y+3} L466 ${y-1} L470 ${y+3}" stroke="#0F1E33" stroke-width="2.2" fill="none" stroke-linecap="round"/>`:`<path d="M462 ${y+4} l3 4 l6 -8" stroke="#0F1E33" stroke-width="2.2" fill="none" stroke-linecap="round"/>`}</g></g>`;});
  /* ทุกความสัมพันธ์มี 2 จังหวะ: ถามก่อน (ช่องผลเป็น ?) แล้วค่อยเฉลย */
  R.forEach((r,i)=>{const y=y0+i*rh+(rh-ph)/2;g+=`<g id="q${i}" style="opacity:0"><rect x="312" y="${y}" width="160" height="${ph}" rx="13" fill="#0F1E33" stroke="#FFD36A" stroke-width="2" stroke-dasharray="6 5"/><text x="392" y="${y+ph/2+8}" text-anchor="middle" font-size="24" font-weight="700" fill="#FFD36A">?</text></g>`;});
  const st=[];R.forEach((r,i)=>{const pre=A=>{for(let j=0;j<i;j++)A.un('#a'+j+',#b'+j);if(i&&R[i-1][2]===r[0])A.on('#k'+i);A.on('#a'+i).hl('#a'+i);};
    st.push({d:4200,c:`คิดก่อน · <b>${esc(r[0])} ${SY[r[1]]} ?</b> · ตอบในใจแล้วกดถัดไป`,run:A=>{pre(A);A.later(400,()=>{A.on('#w'+i,300);A.on('#q'+i);});}});
    st.push({d:3400,c:`<b>${esc(r[0])} ${SY[r[1]]} ${esc(r[2])}</b>${r[4]?' · '+esc(r[4]):r[3]?' · '+esc(r[3]):''}`,run:A=>{pre(A);if(r[1]!=='=')A.flow('p'+i,{n:3,col:COL[r[1]],r:5,ms:900,gap:.22});
      A.later(r[1]==='='?200:800,()=>{A.off('#q'+i);A.on('#b'+i).hl('#b'+i);A.on('#z'+i);if(r[1]==='>')A.pulse('#z'+i);});}});});
  return {tp:tp.id,t:tp.t,svg:g,steps:st};}
function ans(CH){(window.ANS=window.ANS||{})[CH.id]=CH.topics.filter(t=>t.rel&&t.rel.length).map(anim);}
/* ---- จัดวางเป็นแผนที่ 1000×640 ---- */
function layout(R,nw){const ns=[],ix={};const nd=t=>{if(!(t in ix)){ix[t]=ns.length;ns.push({t,l:0,e:[]});}return ix[t];};const E=R.map((r,i)=>({a:nd(r[0]),b:nd(r[2]),op:r[1],lab:r[3]||'',s:i+1}));
  ns.forEach((n,i)=>n.s=E.find(e=>e.a===i||e.b===i).s);const pa=ns.map((_,i)=>i),f=i=>pa[i]===i?i:(pa[i]=f(pa[i]));E.forEach(e=>pa[f(e.a)]=f(e.b));
  for(let k=0;k<ns.length;k++)E.forEach(e=>{if(ns[e.b].l<ns[e.a].l+1&&ns[e.a].l<4)ns[e.b].l=ns[e.a].l+1;});
  /* ปมต้นทางที่ไม่มีใครชี้มา ขยับไปชิดปลายทาง */
  ns.forEach((n,i)=>{if(!E.some(e=>e.b===i)){const o=E.filter(e=>e.a===i).map(e=>ns[e.b].l);if(o.length)n.l=Math.max(0,Math.min(...o)-1);}});
  const cs=[];ns.forEach((n,i)=>{const r=f(i);let c=cs.find(c=>c.r===r);if(!c)cs.push(c={r,n:[]});c.n.push(i);});
  cs.forEach(c=>{const m=Math.min(...c.n.map(i=>ns[i].l));c.n.forEach(i=>ns[i].l-=m);c.w=Math.max(...c.n.map(i=>ns[i].l))+1;c.c=Array.from({length:c.w},(_,l)=>c.n.filter(i=>ns[i].l===l));c.h=Math.max(...c.c.map(x=>x.length));});
  /* เรียงแถวตามต้นทาง เส้นจะได้ไม่ไขว้กัน */
  cs.forEach(c=>c.c.forEach((col,l)=>{if(!l)return;const by=i=>{const p=E.filter(e=>e.b===i).map(e=>c.c[ns[e.a].l].indexOf(e.a)).filter(x=>x>=0);return p.length?p.reduce((a,x)=>a+x,0)/p.length:col.indexOf(i)};const k=new Map(col.map(i=>[i,by(i)]));col.sort((a,b)=>k.get(a)-k.get(b));}));
  if(nw)cs.forEach(c=>{if(c.w>3){c.v=1;c.hh=c.h;c.h=c.w;}});
  const tot=cs.reduce((a,c)=>a+c.h,0),rh=Math.min(190,600/tot);let y=320-rh*tot/2;
  cs.forEach(c=>{if(c.v){c.c.forEach((col,l)=>col.forEach((i,k)=>{const n=ns[i],q=col.length;n.x=q===1?310:q===2?[160,460][k]:310+(k-(q-1)/2)*205;n.y=y+rh*(l+.5);n.mw=q===1?300:q===2?250:190;n.gap=200;}));y+=rh*c.h;return;}const X=nw?{1:[310],2:[134,486],3:[78,310,542]}[c.w]:{1:[500],2:[215,785],3:[140,500,860],4:[105,368,632,895],5:[90,295,500,705,910]}[c.w],W=nw?{1:260,2:230,3:132}[c.w]:{1:300,2:300,3:205,4:150,5:128}[c.w];c.c.forEach((col,l)=>col.forEach((i,k)=>{const n=ns[i];n.x=X[l];n.y=y+rh*c.h*(k+.5)/col.length;n.mw=W;n.gap=(X[1]||0)-X[0]-W;}));y+=rh*c.h;});
  return {ns,E,rh,vw:nw?620:1000};}
return {wrap,anim,ans,layout,SY,OPN,esc};})();
