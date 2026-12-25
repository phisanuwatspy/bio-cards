/* โหมดจัดหมวดเร็วในหน้า Sim · ใช้ร่วมทุกวิชา · ต้นแบบจาก Drug Hub · ข้อมูลอยู่ใน sort-data-1.js (window.SORTD) */
(function(){
"use strict";
const KEYS="ASDFGHJ",COL=["#B0412D","#2B5A9A","#2A7548","#6748AE","#8F5A12","#A83A5E","#0F6E78"];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const CSS=`
#seg{display:inline-flex}
@media (max-width:860px){html body #seg{display:flex;flex-wrap:wrap;width:100%;border-radius:18px}html body #seg button{flex:1 1 auto;border-radius:14px;white-space:normal}}
.qs-q,.qs-a{position:relative;min-height:inherit;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:44px 18px 18px;color:#fff;text-align:center}
.qs-q span{font-size:clamp(56px,10vw,96px);font-weight:700;color:rgba(255,255,255,.22);line-height:1}
.qs-q small{color:#C3C9EA;font-size:15px;line-height:1.5}
.qs-a.ok{box-shadow:inset 0 0 0 4px rgba(61,220,151,.6)}.qs-a.bad{box-shadow:inset 0 0 0 4px rgba(255,107,107,.6)}
.qs-a{border-radius:16px}
.qs-h{font-weight:700;font-size:16px}.qs-a.ok .qs-h{color:#3DDC97}.qs-a.bad .qs-h{color:#FF9C9C}
.qs-c{font-size:clamp(20px,3vw,28px);font-weight:700;color:#FFD36A;line-height:1.4}
.qs-m{font-size:15px;line-height:1.6;color:#DCE1F8;max-width:560px}
.qs-x{font-size:13px;color:#C3C9EA}
.qs-name{display:flex;align-items:center;justify-content:center;text-align:center;font-size:clamp(23px,4.4vw,38px);font-weight:700;margin:10px 0;min-height:1.7em;line-height:1.48;overflow-wrap:anywhere;text-wrap:balance}
.qs-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.qs-btn{display:flex;align-items:center;gap:10px;min-height:54px;padding:8px 12px;border:1.5px solid var(--line);border-radius:14px;background:var(--surface);font:inherit;font-size:15px;font-weight:600;color:var(--ink);text-align:left;cursor:pointer;transition:transform .12s var(--ease),border-color .15s}
.qs-btn:hover:not(:disabled){border-color:var(--c)}.qs-btn:active{transform:scale(.97)}
.qs-btn:focus-visible{outline:2px solid var(--c);outline-offset:2px}
.qs-btn b{flex:0 0 30px;height:30px;border-radius:9px;background:var(--c);color:#fff;display:flex;align-items:center;justify-content:center;font-size:14px}
.qs-btn span{min-width:0;overflow-wrap:anywhere;line-height:1.3}
.qs-btn:disabled{cursor:default;color:var(--ink);opacity:1}
.qs-btn.r{border-color:var(--ok);background:var(--okBg)}.qs-btn.w{border-color:var(--bad);background:var(--badBg)}
.qs-st{color:var(--muted);margin:12px 0 2px;min-height:44px;display:flex;gap:6px 14px;align-items:center;justify-content:center;flex-wrap:wrap}.qs-st b{color:var(--ink)}
.qs-key{display:none}@media (hover:hover) and (pointer:fine){.qs-key{display:inline}}
.qs-l{margin:0;padding:0 0 0 18px}.qs-l li{margin:2px 0}
@media (max-width:520px){.qs-grid{grid-template-columns:1fr 1fr}.qs-btn{font-size:14px;padding:7px 9px;gap:8px}.qs-q,.qs-a{padding:34px 14px 12px;gap:4px}.qs-name{margin:6px 0;min-height:2.6em}.qs-btn{min-height:52px}}
`;
function css(){if(document.getElementById("qsCss"))return;const s=document.createElement("style");s.id="qsCss";s.textContent=CSS;document.head.appendChild(s);}
/* A={$,fb,why,complete,beep,onStop,pre,cid,no} */
window.SORT={sim(A){const D=(window.SORTD||{})[A.cid];if(!D)return null;css();
 const G=D.g.map((g,k)=>({n:g[0],r:g[1],s:g[2],c:COL[k]})),I=D.i.map(x=>({t:x[0],k:x[1],e:x[2]||"",x:!!x[3]}));
 return {id:"sort",name:"จัดหมวดเร็ว",sub:"เห็นคำแล้วกดหมวดให้ไวที่สุด ปุ่มอยู่ที่เดิมทุกข้อ ตอบแล้วเห็นเหตุผลทันที",
 missions:["ถูกติดกัน 5 ข้อ","ถูกติดกัน 10 ข้อ","ตอบถูกครบทุกหมวดของบทนี้ อย่างน้อยหมวดละ 1 ข้อ"],
 mount(){const {$,fb,why,complete,beep}=A,st=$("stage"),BK=A.pre+"sort-best-"+A.cid;
  let best=0;try{best=+(localStorage.getItem(BK)||0);}catch(e){}
  let bag=[],cur=null,ans=null,streak=0,got={};
  const key=e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;
   if(ans!=null){if(e.key==="Enter"||e.key===" "){if(e.target.closest&&e.target.closest("button:not(#qsN),a,input"))return;e.preventDefault();next();}return;}
   const k=e.code&&e.code.startsWith("Key")?KEYS.indexOf(e.code.slice(3)):KEYS.indexOf(String(e.key).toUpperCase());
   if(k>=0&&k<G.length){e.preventDefault();pick(k);}};
  document.addEventListener("keydown",key);
  A.onStop(()=>{document.removeEventListener("keydown",key);st.style.aspectRatio="";st.style.minHeight="";});
  /* หยิบคำแบบไม่ซ้ำจนครบสำรับ · คำที่ตอบผิดกลับมาในอีก 3 ข้อ */
  function fill(){const b=I.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}if(b[0]===cur)b.push(b.shift());bag=bag.concat(b);}
  function next(){if(bag.length<4)fill();const p=cur;cur=bag.shift();if(cur===p){bag.splice(2,0,cur);cur=bag.shift();}ans=null;fb("");intro();draw();}
  const tag=`<span class="tag">จัดหมวดเร็ว ${esc(A.no)}</span>`;
  function stage(){const nar=st.clientWidth<560;st.style.aspectRatio="auto";st.style.minHeight=nar?"158px":"236px";
   if(ans==null){st.innerHTML=`<div class="qs-q"><span aria-hidden="true">?</span><small>${esc(D.q)}</small></div>${tag}`;return;}
   const g=G[cur.k],ok=ans===cur.k;
   st.innerHTML=`<div class="qs-a ${ok?"ok":"bad"}"><div class="qs-h">${ok?"✓ ถูก":"✗ ยังไม่ใช่"}</div><div class="qs-c">อยู่หมวด ${esc(g.n)}</div><div class="qs-m">${esc(cur.e||g.r)}</div>${cur.x?`<div class="qs-x">ตัวอย่างนี้เป็นข้อมูลเสริม</div>`:""}</div>${tag}`;}
  function draw(){stage();const pb=$("pillbox");
   pb.innerHTML=`<div class="qs-name">${esc(cur.t)}</div><div class="qs-grid">${G.map((g,k)=>`<button type="button" class="qs-btn ${ans==null?"":k===cur.k?"r":k===ans?"w":""}" data-k="${k}" ${ans!=null?"disabled":""} style="--c:${g.c}"><b>${KEYS[k]}</b><span>${esc(g.n)}</span></button>`).join("")}</div>
   <div class="qs-st"><span>ถูกติดกัน <b>${streak}</b> ข้อ</span><span>สถิติ <b>${best}</b></span>${ans!=null?`<button type="button" class="btn pri" id="qsN">ข้อถัดไป →</button>`:""}</div>`;
   pb.querySelectorAll(".qs-btn").forEach(b=>b.onclick=()=>pick(+b.dataset.k));
   const n=$("qsN");if(n){n.onclick=next;n.focus({preventScroll:true});}}
  function pick(k){if(ans!=null)return;ans=k;const g=G[cur.k],ok=k===cur.k;
   streak=ok?streak+1:0;if(streak>best){best=streak;try{localStorage.setItem(BK,best);}catch(e){}}
   beep(ok?880:200,.12,ok?"sine":"square",.05);if(ok)got[cur.k]=1;
   else{bag.splice(3,0,cur);if(window.RC&&RC.put){const o=G.map((_,j)=>j).filter(j=>j!==cur.k&&j!==k);RC.put({q:`${D.q}: “${cur.t}”`,o:[g.n,G[k].n,G[o[Math.floor(Math.random()*o.length)]].n],e:cur.e||g.r,c:A.cid},"no");}}
   fb(ok?"":`ไม่ใช่ ${G[k].n} เพราะหมวดนั้นคือ ${G[k].r}`,ok);
   why(`<p><b>${esc(g.n)}</b></p><p>${esc(g.r)}</p><p>คำอื่นในหมวดนี้</p><ul class="qs-l">${I.filter(x=>x.k===cur.k&&x!==cur).slice(0,6).map(x=>`<li>${esc(x.t)}</li>`).join("")}</ul>`,"ที่มา: "+esc(g.s||D.s||""));
   if(streak>=5)complete(0);if(streak>=10)complete(1);if(Object.keys(got).length>=G.length)complete(2);draw();}
  function intro(){why(`<p>หมวดตายตัว ตอบเร็ว แล้วเห็นเหตุผลทันที คำที่ตอบผิดจะวนกลับมาในอีกไม่กี่ข้อ และไปอยู่ในกองทบทวนของวิชานี้ด้วย</p>`,"ที่มา: "+esc(D.s||"เนื้อหาในบทนี้"));}
  $("ctl").innerHTML=`<h3>วิธีเล่น</h3><p class="legend" style="font-size:14px;line-height:1.6;margin:0">อ่านคำ แล้วกดปุ่มหมวด<span class="qs-key"> (หรือกดตัวอักษรบนคีย์บอร์ด แล้ว Enter ไปข้อถัดไป)</span> ปุ่มอยู่ที่เดิมทุกข้อ ยิ่งเล่นยิ่งกดได้เร็ว</p><div class="row" style="margin-top:10px"><button type="button" class="btn" id="qsR">เริ่มนับใหม่</button></div>`;
  $("qsR").onclick=()=>{streak=0;got={};next();};
  next();
  if(innerWidth<=520)requestAnimationFrame(()=>scrollTo(0,Math.max(0,st.parentElement.getBoundingClientRect().top+scrollY-10)));}};}};
})();
