/* ================= SIMS (Drug Stems · generated data + 2 engines) ================= */
const SD=/*SIMDATA*/;
const SIMS={};
document.addEventListener("keydown",e=>{if(window.__qsKey)window.__qsKey(e);});
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const PCOL=["#FFB454","#7FD1FF","#C9A2FF","#7EE0B0","#FF9FB2"];
Object.keys(SD).forEach(cid=>{const D=SD[cid];SIMS[cid]=[
/* ---------- C: Quick sort (เห็นชื่อ → กดหมวด → เฉลยการ์ดกลไก) ---------- */
{id:"sort",name:"จัดหมวดเร็ว",sub:"เห็นชื่อยาแล้วกดหมวดให้ไวที่สุด ปุ่มอยู่ที่เดิมทุกข้อ ตอบแล้วการ์ดกลไกจะเปิดให้ดู",
missions:["ถูกติดกัน 5 ข้อ","ถูกติดกัน 10 ข้อ","ตอบถูกครบทุก class ของบทนี้อย่างน้อยกลุ่มละ 1 ครั้ง"],
mount(){const CL=D.classes,KEYS="ASDFGHJKLQW";let cur=null,ans=null,streak=0,last=-1,got={},useNov=true;
 const BK="dh-sort-best-"+CID;let best=+(localStorage.getItem(BK)||0);
 const st=$("stage");stopFns.push(()=>{window.__qsKey=null;st.style.aspectRatio="";st.style.minHeight="";});
 const pool=()=>{const P=[];CL.forEach((c,k)=>{c.ex.forEach(n=>P.push({n,k,nov:0}));if(useNov)c.nov.forEach(n=>P.push({n,k,nov:1}));});return P;};
 function hl(n,c){const low=n.toLowerCase();let b=null;for(const p of c.m){const i=c.pre?(low.startsWith(p)?0:-1):low.lastIndexOf(p);if(i>=0&&(!b||p.length>b[1]))b=[i,p.length];}
  if(!b)return esc(n);return esc(n.slice(0,b[0]))+`<mark>${esc(n.slice(b[0],b[0]+b[1]))}</mark>`+esc(n.slice(b[0]+b[1]));}
 function next(){const P=pool();let i;do{i=Math.floor(Math.random()*P.length);}while(P.length>1&&P[i].n===last);cur=P[i];last=cur.n;ans=null;fb("");draw();}
 function stage(){const nar=st.clientWidth<560;st.style.aspectRatio="auto";st.style.minHeight=nar?(ans==null?"200px":"320px"):"400px";
  if(ans==null){st.innerHTML=`<div class="qs-q"><span>?</span><small>ชื่อนี้มี stem อะไร อยู่กลุ่มไหน</small></div><span class="tag">${esc("บท "+D.no+" · QUICK SORT")}</span>`;return;}
  const c=CL[cur.k],ok=ans===cur.k,kind=c.tg[0]==="inhib";
  st.innerHTML=`<div class="qs-a ${ok?"ok":"bad"}"><div class="qs-h">${ok?"✓ ถูก":"✗ ยังไม่ใช่"}${cur.nov?' <em>ชื่อยาใหม่ · ข้อมูลเสริม</em>':""}</div>
   <div class="qs-n">${hl(cur.n,c)}</div><div class="qs-c"><b>${esc(c.s)}</b> = ${esc(c.cls)} <span>· ${esc(c.th)}</span></div>
   <div class="qs-ch ${nar?"v":""}"><span class="qs-b k">${esc(c.s)}</span><i class="${kind?"inh":"act"}">${kind?"⊣":"→"}</i><span class="qs-b">${esc(c.tg[1])}</span><i>→</i><span class="qs-b e">${esc(c.tg[2])}</span></div>
   <div class="qs-m">${esc(c.ms)}</div></div><span class="tag">${esc("บท "+D.no+" · QUICK SORT")}</span>`;}
 function draw(){stage();
  $("pillbox").innerHTML=`<div class="qs-name">${esc(cur.n)}</div><div class="qs-grid">${CL.map((c,k)=>{const st2=ans==null?"":k===cur.k?"r":k===ans?"w":"";
     return `<button class="qs-btn ${st2}" data-k="${k}" ${ans!=null?"disabled":""} style="--c:${c.col}"><b>${KEYS[k]}</b><span>${esc(c.short)}</span></button>`;}).join("")}</div>
   <p class="qs-st">ถูกติดกัน <b>${streak}</b> ข้อ · สถิติ <b>${best}</b>${ans!=null?` · <button class="btn pri" id="qsN">ข้อถัดไป →</button>`:""}</p>`;
  $("pillbox").querySelectorAll(".qs-btn").forEach(b=>b.onclick=()=>pick(+b.dataset.k));
  const n=$("qsN");if(n){n.onclick=next;n.focus({preventScroll:true});}}
 function pick(k){if(ans!=null)return;ans=k;const c=CL[cur.k],ok=k===cur.k;
  streak=ok?streak+1:0;if(streak>best){best=streak;try{localStorage.setItem(BK,best);}catch(e){}}
  beep(ok?880:200,.12,ok?"sine":"square",.05);if(ok){got[cur.k]=1;}
  fb(ok?`${cur.n} มี ${c.s} → ${c.cls}`:`${cur.n} มี ${c.s} → ${c.cls} (ไม่ใช่ ${CL[k].short})`,ok);
  why(`<p><b>${esc(c.s)}</b> · ${esc(c.cls)}</p><p>${esc(c.ms)}</p>${c.trap?`<p>⚠ ${esc(c.trap)}</p>`:""}`,"ที่มา: Drug Detective"+(cur.nov?" · ชื่อยาใหม่เป็นข้อมูลเสริม":""));
  if(streak>=5)complete(0);if(streak>=10)complete(1);if(Object.keys(got).length>=CL.length)complete(2);draw();}
 $("ctl").innerHTML=`<h3>วิธีเล่น</h3><p class="legend">ดูชื่อยา → กดปุ่มกลุ่ม (หรือกดตัวอักษรบนคีย์บอร์ด) → ดูการ์ดกลไก → Enter ไปข้อถัดไป · ปุ่มอยู่ตำแหน่งเดิมทุกข้อ ยิ่งเล่นยิ่งกดได้เร็ว</p>
  <label class="legend" style="display:flex;gap:8px;align-items:center;margin-top:8px"><input type="checkbox" id="qsNov" checked> รวมชื่อยาใหม่ที่ไม่เคยเห็น (ฝึกอ่าน stem)</label>
  <div class="row" style="margin-top:10px"><button class="btn" id="qsR">เริ่มนับใหม่</button></div>`;
 $("qsNov").onchange=e=>{useNov=e.target.checked;next();};
 $("qsR").onclick=()=>{streak=0;next();};
 why(`<p>หลักการเดียวกับเกมจัดหมวด: หมวดตายตัว ตอบเร็ว แล้วเห็นเฉลยทันที สมองจะผูก stem กับกลุ่มยาโดยไม่ต้องท่อง</p>`,"ที่มา: Drug Detective + ข้อมูลเสริม");
 window.__qsKey=e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;if(ans!=null&&(e.key==="Enter"||e.key===" ")){e.preventDefault();next();return;}
  const i=KEYS.indexOf(e.key.toUpperCase());if(ans==null&&i>=0&&i<CL.length)pick(i);};
 next();}},
/* ---------- A: Target lab ---------- */
{id:"tgt",name:"Target Lab",sub:"เลือกสายกลไก แล้วหยอดยาดูว่าออกฤทธิ์ตรงไหน ยาตัวไหนไม่เกี่ยว และใช้คู่กันได้ไหม",
missions:["ลองยาครบทุกตัวในสายกลไกหนึ่งสาย","หายาหลอกที่ไม่ได้ออกฤทธิ์ในสายที่เลือก","ใส่ยา 2 ตัวที่ออกฤทธิ์คนละจุดในสายเดียวกัน"],
mount(){let ti=0,on=[],tried={};
 const st=$("stage");st.innerHTML=`<svg viewBox="0 0 800 500" id="sv"></svg><span class="tag">${esc("บท "+D.no+" · TARGET LAB")}</span><div class="big" id="pills"></div>`;
 const sv=$("sv");
 function drugs(){const T=D.topics[ti];return T.dr.concat([Object.assign({decoy:1,at:[]},D.decoy[ti%D.decoy.length])]);}
 function draw(){const T=D.topics[ti],N=T.nodes.length,nar=st.clientWidth<560;st.style.aspectRatio=nar?"4/5":"16/10";sv.setAttribute("viewBox",nar?"0 0 400 500":"0 0 800 500");
  const VW=nar?400:800;let h="";
  /* positions: wide = row, narrow = column */
  const nw=nar?230:(N===2?240:N===3?200:160),nh=nar?50:72,gap=N>1?(720-N*nw)/(N-1):0,cy=170,col0=nar?84:0,vstep=nar?Math.min(72,228/Math.max(1,N-1)):0;
  const P=i=>nar?{x:150,y:col0+i*vstep}:{x:40+nw/2+i*(nw+gap),y:cy};
  const G=i=>{const a=P(i),b=P(i+1);return {x:(a.x+b.x)/2,y:(a.y+b.y)/2};};
  T.el.forEach((l,i)=>{if(i>=N-1)return;const a=P(i),b=P(i+1);
    if(T.links[i]){if(nar)h+=`<path d="M${a.x} ${a.y+nh/2+3}V${b.y-nh/2-9}" stroke="#7E9CC6" stroke-width="4" fill="none"/><path d="M${a.x-8} ${b.y-nh/2-10}L${a.x} ${b.y-nh/2-1}L${a.x+8} ${b.y-nh/2-10}z" fill="#7E9CC6"/>`;
      else h+=`<path d="M${a.x+nw/2+6} ${cy}H${b.x-nw/2-14}" stroke="#7E9CC6" stroke-width="4" fill="none"/><path d="M${b.x-nw/2-14} ${cy-9}L${b.x-nw/2-2} ${cy}L${b.x-nw/2-14} ${cy+9}z" fill="#7E9CC6"/>`;}
    if(l){const g=G(i);h+=nar?`<text x="${a.x+nw/2+14}" y="${g.y+6}" font-size="16" font-weight="700" fill="#FFD36A">${esc(l)}</text>`:`<text x="${g.x}" y="${cy-62}" text-anchor="middle" font-size="18" font-weight="700" fill="#FFD36A">${esc(l)}</text>`;}});
  const hit={};on.forEach(j=>{const d=drugs()[j];d.at.forEach(a=>{const key=a[0]+a[1];hit[key]=hit[key]||[];hit[key].push(d);});});
  const mk=(x,y,d)=>`<circle cx="${x}" cy="${y}" r="16" fill="${d.k==="act"?"#3DDC97":"#FF6B6B"}" stroke="#0b1026" stroke-width="3"/><text x="${x}" y="${y+7}" text-anchor="middle" font-size="20" font-weight="700" fill="#0b1026">${d.k==="act"?"+":"✕"}</text>`;
  T.nodes.forEach((n,i)=>{const H=hit["n"+i],p=P(i);const lab=nar&&n[1]?n[0]+" · "+n[1]:n[0];const fs=nar?(lab.length>22?15:17):(n[0].length>12?19:22);
    h+=`<g transform="translate(${p.x},${p.y})"><rect x="${-nw/2}" y="${-nh/2}" width="${nw}" height="${nh}" rx="14" fill="${H?(H[0].k==="act"?"#14402f":"#40182a"):"#1f2a5c"}" stroke="${H?(H[0].k==="act"?"#3DDC97":"#FF6B6B"):"#8f9bd8"}" stroke-width="3"/><text y="${nar?6:7}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="#fff">${esc(lab)}</text>${!nar&&n[1]?`<text y="64" text-anchor="middle" font-size="16" fill="#cdd3f5">${esc(n[1])}</text>`:""}${H?mk(nw/2-8,-nh/2+2,H[0]):""}</g>`;});
  for(let i=0;i<N-1;i++){const H=hit["e"+i];if(H){const g=G(i);h+=mk(nar?g.x+0:g.x,g.y,H[0]);}}
  /* drug shelf */
  const ds=drugs();if(nar){ds.forEach((d,j)=>{const act=on.includes(j),c=j%2,r=Math.floor(j/2),x=c?300:100,y=(act?350:372)+r*54,w=180;
      h+=`<g data-j="${j}" style="cursor:pointer" transform="translate(${x},${y})"><rect x="${-w/2}" y="-21" width="${w}" height="42" rx="21" fill="${PCOL[j%PCOL.length]}" stroke="${act?"#fff":"#0b1026"}" stroke-width="3"/><text y="6" text-anchor="middle" font-size="${d.n.length>14?14:16}" font-weight="700" fill="#0b1026">${esc(d.n)}${act?" ✓":""}</text></g>`;});
    h+=`<text x="200" y="${372+Math.ceil(ds.length/2)*54-10}" text-anchor="middle" font-size="14" fill="#aeb4da">แตะยาเพื่อหยอด / แตะซ้ำเพื่อเอาออก</text>`;}
  else{const W=760/ds.length;ds.forEach((d,j)=>{const x=20+W*j+W/2,act=on.includes(j),w=Math.min(W-12,Math.max(110,d.n.length*11+30));
    h+=`<g data-j="${j}" style="cursor:pointer" transform="translate(${x},${act?330:410})"><rect x="${-w/2}" y="-24" width="${w}" height="48" rx="24" fill="${PCOL[j%PCOL.length]}" stroke="#0b1026" stroke-width="3" opacity="${act?1:.85}"/><text y="7" text-anchor="middle" font-size="${d.n.length>14?15:17}" font-weight="700" fill="#0b1026">${esc(d.n)}</text>${act?`<text y="-34" text-anchor="middle" font-size="15" fill="#FFD36A">ใส่แล้ว</text>`:""}</g>`;});
  h+=`<text x="400" y="480" text-anchor="middle" font-size="15" fill="#aeb4da">แตะยาเพื่อหยอด / แตะซ้ำเพื่อเอาออก (ใส่ได้สูงสุด 2 ตัว)</text>`;}
  sv.innerHTML=h;
  sv.querySelectorAll("[data-j]").forEach(g=>g.onclick=()=>toggle(+g.dataset.j));
  const fx=on.map(j=>{const d=ds[j];return d.decoy?`<span class="pill warn">${esc(d.n)} · ไม่ออกฤทธิ์ในสายนี้</span>`:`<span class="pill ${d.k==="act"?"ok":"bad"}">${esc(d.n)} (${esc(d.s)}) → ${esc(d.fx)}</span>`;}).join("");
  $("pills").innerHTML=fx||'<span class="pill">ยังไม่ได้ใส่ยา · สัญญาณในสายทำงานปกติ</span>';}
 function toggle(j){const ds=drugs(),d=ds[j];
  if(on.includes(j))on=on.filter(x=>x!==j);else{if(on.length>=2)on.shift();on.push(j);beep(d.decoy?220:660,.1,d.decoy?"square":"sine",.05);
    if(d.decoy){fb(`${d.n} (${d.s}) เป็น ${d.cls} · ไม่ได้ออกฤทธิ์ในสาย ${D.topics[ti].t}`,true);complete(1);}
    else{fb(`${d.n} (${d.s}) · ${d.cls} → ${d.fx}`,true);tried[ti]=tried[ti]||{};tried[ti][j]=1;if(Object.keys(tried[ti]).length>=D.topics[ti].dr.length)complete(0);}}
  const real=on.map(x=>ds[x]).filter(d=>!d.decoy);
  if(real.length===2){const k=d=>d.at.map(a=>a.join("")).sort().join(",");if(k(real[0])!==k(real[1])){fb(`${real[0].n} + ${real[1].n} ออกฤทธิ์คนละจุดในสายเดียวกัน · ผลเสริมกัน แต่ ADR อาจเสริมกันด้วย`,true);complete(2);}}
  draw();}
 $("ctl").innerHTML=`<h3>1 · เลือกสายกลไก</h3><div class="chips" id="tp">${D.topics.map((t,i)=>`<button class="chip" data-i="${i}" aria-pressed="${i===ti}">${esc(t.t)}</button>`).join("")}</div>
 <h3 style="margin-top:12px">2 · หยอดยา</h3><p class="legend">แตะยาบนชั้นล่างของภาพ · ✕ = ยับยั้ง/บล็อก · + = กระตุ้น/เสริม · มียาหลอก 1 ตัวที่ไม่เกี่ยวกับสายนี้</p><div class="row"><button class="btn" id="clr">เอายาออกทั้งหมด</button></div>`;
 $("tp").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;ti=+b.dataset.i;on=[];$("tp").querySelectorAll(".chip").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));fb("");draw();};
 $("clr").onclick=()=>{on=[];fb("");draw();};
 why(`<p>แต่ละสายมาจากหัวข้อ Explore ของบทนี้ · ยาที่ stem ต่างกันออกฤทธิ์คนละจุด ใช้คู่กันจึงเสริมฤทธิ์ได้ แต่ต้องดู ADR ที่ซ้ำกันด้วย</p>`,"ที่มา: Drug Detective + ข้อมูลเสริม");
 draw();}},
/* ---------- B: Pharmacy counter ---------- */
{id:"case",name:"เคสหน้าร้านยา",sub:"อ่านอาการหรือคำถามของคนไข้ แล้วเลือกยาหรือคำแนะนำที่ถูกที่สุด",
missions:["ตอบถูก 3 เคส","ตอบถูก 3 เคสติดกัน","ตอบถูกครบทุกเคสในบทนี้"],
mount(){const CS=D.cases;let ci=0,done={},streak=0,picked=null,order=[];
 const st=$("stage");st.innerHTML=`<svg viewBox="0 0 800 500" id="sv"></svg><span class="tag">${esc("บท "+D.no+" · PHARMACY")}</span><div class="big" id="pills"></div>`;
 const sv=$("sv");
 function face(mood){const m=mood==="ok"?'<path d="M-16 14 Q0 30 16 14" stroke="#0b1026" stroke-width="4" fill="none" stroke-linecap="round"/>':mood==="bad"?'<path d="M-16 24 Q0 10 16 24" stroke="#0b1026" stroke-width="4" fill="none" stroke-linecap="round"/>':'<path d="M-14 18 H14" stroke="#0b1026" stroke-width="4" stroke-linecap="round"/>';
  return `<circle r="48" fill="#F6C89F" stroke="#0b1026" stroke-width="3"/><circle cx="-16" cy="-6" r="5" fill="#0b1026"/><circle cx="16" cy="-6" r="5" fill="#0b1026"/>${m}`;}
 function wrapT(t,n){const out=[];let s="";for(const w of String(t).split(" ")){if((s+" "+w).trim().length>n){out.push(s.trim());s=w;}else s+=" "+w;}if(s.trim())out.push(s.trim());return out;}
 function draw(){const c=CS[ci],mood=picked==null?"":picked===0?"ok":"bad",nar=st.clientWidth<560;st.style.aspectRatio=nar?"4/5":"16/10";sv.setAttribute("viewBox",nar?"0 0 400 500":"0 0 800 500");
  const lines=wrapT(c.q,nar?24:34),PX=nar?90:150,RX=nar?310:680,SY=nar?340:300,SC=nar?.8:1;let h=nar?`<rect x="0" y="420" width="400" height="80" fill="#2a3570"/><rect x="0" y="412" width="400" height="12" fill="#3b4a8f"/>`:`<rect x="0" y="390" width="800" height="110" fill="#2a3570"/><rect x="0" y="380" width="800" height="16" fill="#3b4a8f"/>`;
  h+=`<g transform="translate(${PX},${SY}) scale(${SC})"><rect x="-58" y="40" width="116" height="90" rx="30" fill="#5aa9ff" stroke="#0b1026" stroke-width="3"/>${face(mood)}</g><text x="${PX}" y="${nar?485:455}" text-anchor="middle" font-size="16" fill="#fff" font-weight="700">คนไข้</text>`;
  h+=`<g transform="translate(${RX},${SY}) scale(${SC})"><rect x="-58" y="40" width="116" height="90" rx="30" fill="#f4f1ff" stroke="#0b1026" stroke-width="3"/><circle r="48" fill="#E8B98F" stroke="#0b1026" stroke-width="3"/><circle cx="-16" cy="-6" r="5" fill="#0b1026"/><circle cx="16" cy="-6" r="5" fill="#0b1026"/><path d="M-14 16 Q0 26 14 16" stroke="#0b1026" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="-30" y="58" width="60" height="22" rx="6" fill="${getComputedStyle(document.documentElement).getPropertyValue("--a")}"/><text y="74" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">Rx</text></g><text x="${RX}" y="${nar?485:455}" text-anchor="middle" font-size="16" fill="#fff" font-weight="700">คุณ</text>`;
  const BW=nar?360:560,bx=20+(nar?0:20),by=nar?58:40,bh=lines.length*30+36;h+=`<rect x="${bx}" y="${by}" width="${BW}" height="${bh}" rx="22" fill="#fff" stroke="#0b1026" stroke-width="3"/><path d="M${PX-30} ${by+bh} l20 26 l14 -26z" fill="#fff" stroke="#0b1026" stroke-width="3"/><rect x="${PX-32}" y="${by+bh-4}" width="40" height="8" fill="#fff"/>`;
  lines.forEach((l,i)=>h+=`<text x="${bx+22}" y="${by+38+i*30}" font-size="${nar?19:21}" fill="#141a36" font-weight="600">${esc(l)}</text>`);
  if(picked!=null)h+=`<text x="${RX}" y="${nar?296:220}" text-anchor="middle" font-size="44">${picked===0?"✅":"❌"}</text>`;
  sv.innerHTML=h;
  const nOk=Object.values(done).filter(Boolean).length;
  $("pills").innerHTML=`<span class="pill">เคส ${ci+1}/${CS.length}</span><span class="pill ok">ถูก ${nOk}</span><span class="pill ${streak>=3?"ok":""}">ติดกัน ${streak}</span>`;
  const op=$("ops");if(!order[ci]){const o=[0,1,2,3];for(let i=3;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]];}order[ci]=o;}
  op.innerHTML=order[ci].map(k=>`<button class="btn" data-k="${k}" style="text-align:left;${picked!=null&&k===0?"border-color:var(--ok);background:var(--okBg)":picked===k&&k!==0?"border-color:var(--bad);background:var(--badBg)":""}" ${picked!=null?"disabled":""}>${esc(c.o[k])}</button>`).join("");
  op.querySelectorAll("button").forEach(b=>b.onclick=()=>pick(+b.dataset.k));}
 function pick(k){if(picked!=null)return;picked=k;const c=CS[ci],ok=k===0;
  if(done[ci]===undefined)done[ci]=ok;else if(ok)done[ci]=true;streak=ok?streak+1:0;beep(ok?880:200,.14,ok?"sine":"square",.05);
  fb(ok?"ถูกต้อง · "+c.e:"ยังไม่ใช่ · คำตอบคือ "+c.o[0]+" · "+c.e,ok);
  why(`<p><b>${esc(c.sec)}</b></p><p>${esc(c.e)}</p>`,"ที่มา: ข้อมูลเสริม · เคสฝึกคิด ไม่ใช่คำแนะนำการรักษาจริง");
  const nOk=Object.values(done).filter(Boolean).length;if(nOk>=3)complete(0);if(streak>=3)complete(1);if(nOk>=CS.length)complete(2);draw();}
 $("ctl").innerHTML=`<h3>เลือกคำตอบ</h3><div style="display:grid;gap:8px" id="ops"></div><div class="row" style="margin-top:10px"><button class="btn" id="prv">← เคสก่อน</button><button class="btn pri" id="nxt">เคสถัดไป →</button></div>`;
 $("prv").onclick=()=>{ci=(ci-1+CS.length)%CS.length;picked=null;fb("");draw();};
 $("nxt").onclick=()=>{ci=(ci+1)%CS.length;picked=null;fb("");draw();};
 why(`<p>อ่านคำพูดของคนไข้ แล้วนึกถึง stem → กลไก → ข้อบ่งใช้หรือข้อห้าม ก่อนเลือก</p>`,"ที่มา: ข้อมูลเสริม · เคสฝึกคิด");
 draw();}}
];});
