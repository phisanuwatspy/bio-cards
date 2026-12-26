/* hub-plus-1 · ส่วนเสริมหน้าแรกและแถบบน ใช้ไฟล์เดียวกันทั้ง 8 วิชา · ต้นฉบับ: src/plus/ (ติดตั้งด้วย src/plus/apply.py)
   ขั้นต่อไปของแต่ละบท · ค้นหา · จุดอ่อน · วิธีเรียน · ตั้งค่า (Motion, สำรองความคืบหน้า, วิชาอื่น) */
(function(){
"use strict";
let H=null;const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const I={search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',gear:'<circle cx="12" cy="12" r="3.2"/><path d="M12 3v2.6M12 18.4V21M3 12h2.6M18.4 12H21M5.6 5.6l1.9 1.9M16.5 16.5l1.9 1.9M5.6 18.4l1.9-1.9M16.5 7.5l1.9-1.9"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.6 2.3c-.8.4-1.2.9-1.2 1.8M12 16.8v.1"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',go:'<path d="M5 12h14M13 6l6 6-6 6"/>'};
const svg=k=>'<svg class="i" viewBox="0 0 24 24" aria-hidden="true">'+I[k]+'</svg>';
const NAME={};
const CORE=["watch","lab","tutor","exam","boss"];
const OTHER=[["ap","A&P 01–09"],["ap-mid2","A&P Mid 2 · 10–19"],["ap-final1","A&P Final 1 · 20–25"],["ap-final2","A&P Final 2 · 26–29"],["orchem","Orchem 01–07"],["orchem-final","Orchem Final"],["biochem","Biochem 1–5"],["biochem-final","Biochem Final 6–14"]];
const K=(k,id)=>H.pre+"hp-"+k+(id?"-"+id:"");
const save=(k,v)=>H.ls.set(k,JSON.stringify(v));

/* ---------- ความคืบหน้าจริงของแต่ละขั้น ---------- */
function mark(k,id,i,n){const o=H.J(K(k,id),null)||{n:0,v:{}};if(o.n===n&&o.v[i])return;o.n=n;o.v[i]=1;save(K(k,id),o);tick();}
function prog(k,id){const o=H.J(K(k,id),null);if(!o||!o.n)return null;return {c:Object.keys(o.v).filter(x=>+x<o.n).length,n:o.n};}
function state(id){const s=H.seen(id),w=prog("w",id),l=prog("l",id),tn=(H.n[id]||[0,0])[1],td=Math.min(H.tdone(id),tn||99),b=H.best(id),bo=H.boss(id),r={};
  r.watch=w?{p:w.c/w.n,d:w.c>=w.n-1,t:"ฉาก "+w.c+" / "+w.n}:{p:s.watch?.01:0,d:false};
  r.lab=l?{p:l.c/l.n,d:l.c>=l.n,t:"หัวข้อ "+l.c+" / "+l.n}:{p:s.lab?.01:0,d:false};
  r.tutor={p:tn?td/tn:0,d:tn>0&&td>=tn,t:td?"บทย่อย "+td+" / "+tn:""};if(!r.tutor.p&&s.tutor)r.tutor.p=.01;
  r.exam={p:b==null?0:Math.max(.01,Math.min(1,b/60)),d:b!=null&&b>=60,t:b==null?"":"สูงสุด "+b+"%"};
  r.boss={p:bo.stars?1:0,d:!!bo.stars,t:bo.stars?"★".repeat(bo.stars):""};
  r.sim={p:0,d:H.sim(id)>0};return r;}
function next(id){const s=state(id);let f=0;CORE.forEach((k,i)=>{if(s[k].p>0)f=i;});
  let k=CORE.slice(f).find(k=>!s[k].d)||CORE.find(k=>!s[k].d);return k?{k,t:s[k].t||"",s}:{k:null,s};}
const pct=id=>{const s=state(id);return Math.round(CORE.reduce((a,k)=>a+(s[k].d?1:Math.min(s[k].p,1)),0)/CORE.length*100);};
const started=id=>{const s=state(id);return CORE.some(k=>s[k].p>0);};
function nextTx(n){return n.k==="exam"&&n.t?"สอบอีกรอบ เป้า 60%":NAME[n.k]+(n.t&&n.k!=="boss"?" · "+n.t:"");}
function meta(id){if(!started(id))return "";const n=next(id),s=n.s;
  return '<span class="meta">'+(n.k?'<span class="nx">ต่อไป <b>'+nextTx(n)+'</b></span>':'<span class="nx"><b>เรียนครบทุกขั้นแล้ว</b></span>')+(s.exam.t&&n.k!=="exam"?'<span>สอบ <b>'+H.best(id)+'%</b></span>':n.k==="exam"&&s.exam.t?'<span>ได้ <b>'+H.best(id)+'%</b></span>':"")+(s.boss.t?'<span class="st">'+s.boss.t+'</span>':"")+'</span>';}
function open(id){H.go(id,next(id).k||"exam");}

/* ---------- หน้าแรก ---------- */
function resume(){const r=$("resume");let l=null;try{l=JSON.parse(H.ls.get(H.last)||"null")}catch(e){}
  let t=l&&H.T.find(x=>x.id===l.id),lead="เรียนต่อ",n;
  if(!t){t=H.T[0];lead="เริ่มที่นี่";}
  n=next(t.id);
  if(!n.k){const z=H.T.find(x=>next(x.id).k);if(z){t=z;n=next(z.id);lead="บทถัดไป";}else{r.hidden=true;return;}}
  r.hidden=false;r.style.setProperty("--c","var("+t.c+")");
  r.innerHTML='<span class="no">'+t.no+'</span><span class="tx"><small>'+lead+' · '+esc(t.sh)+'</small><b>'+nextTx(n)+'</b></span><span class="go">'+svg("go")+'</span>';
  r.onclick=()=>H.go(t.id,n.k);}
function weakList(){const o=[];H.T.forEach(t=>{const s=(H.J(H.xk(t.id)+"stat",null)||{}).s||{};Object.entries(s).forEach(([k,v])=>{if(v[1]>=2&&v[0]/v[1]<.7)o.push({t,k,p:Math.round(v[0]/v[1]*100),c:v[0],n:v[1]});});});return o.sort((a,b)=>a.p-b.p||b.n-a.n);}
/* ทางไปหน้า "วันนี้" ที่รวมทุกวิชา: มีเฉพาะบนเว็บที่ทุกวิชาอยู่ที่เดียวกัน (artifact แยกกัน จึงไม่แสดง) */
const WEB=/github\.io$|^localhost$/.test(location.hostname),PRES=["anp-","apmg-","apfg-","ap2-","ocg-","ocfg-","bcg-","bfg-"];
function today(){if(!WEB)return;const n=document.querySelector("#home .now");if(!n)return;let a=$("hpToday");
  if(!a){a=document.createElement("a");a.id="hpToday";a.className="hp-all";a.href="../today/";n.after(a);}
  const x=new Date(),t=Math.floor((x.getTime()-x.getTimezoneOffset()*6e4)/864e5);let d=0,k=0;
  PRES.forEach(p=>{const c=Object.values(H.J(p+"rc",{})||{}).filter(v=>v.due<=t).length;d+=c;if(c)k++;});
  a.innerHTML='<span><b>ทบทวนรวมทุกวิชา</b> <small>'+(d?d+" ข้อ จาก "+k+" วิชา":"จัดชุดตามเวลาที่มี")+'</small></span>'+svg("go");}
function home(){
  today();
  const tl=$("hpTools");if(tl&&!tl.dataset.on){tl.dataset.on=1;tl.innerHTML=[["search","ค้นหา"],["help","วิธีเรียน"],["gear","ตั้งค่า"]].map(([k,l])=>'<button type="button" data-k="'+k+'">'+svg(k)+'<span>'+l+'</span></button>').join("");
    tl.onclick=e=>{const b=e.target.closest("[data-k]");if(b)({search:searchUI,help:helpUI,gear:setUI})[b.dataset.k]();};}
  const st=$("hpStart"),fresh=!H.T.some(t=>started(t.id));
  st.hidden=!fresh;if(fresh)st.innerHTML='<h3>เรียน 1 บทด้วย 5 ขั้น</h3>'+steps(true);
  const w=$("hpWeak"),L=weakList();w.hidden=!L.length;
  if(L.length){w.innerHTML='<h3>หัวข้อที่ควรเก็บ<span>จากคำตอบล่าสุดในแท็บสอบ</span></h3><div class="wk">'+L.slice(0,4).map((x,i)=>'<div class="wk-r" style="--c:var('+x.t.c+')"><div class="wk-t"><b>'+esc(x.k)+'</b><span>บท '+x.t.no+' · ถูก '+x.c+' จาก '+x.n+' ข้อ</span></div><div class="wk-b"><button type="button" data-l="'+i+'">เรียนซ้ำ</button><button type="button" class="pri" data-p="'+i+'">ฝึกข้อสอบ</button></div></div>').join("")+'</div>';
    w.onclick=e=>{const b=e.target.closest("button");if(!b)return;const x=L[+(b.dataset.l||b.dataset.p||0)];if(b.dataset.l!=null)jumpName(x.t.id,x.k);else practice(x.t.id,x.k);};}
  const q=$("quest");q.onclick=e=>{const b=e.target.closest("[data-q]");if(!b)return;let l=null;try{l=JSON.parse(H.ls.get(H.last)||"null")}catch(x){}const id=l&&H.T.some(t=>t.id===l.id)?l.id:H.T[0].id;
    const k=["review","exam","sim","boss"][+b.dataset.q];if(k==="review"){if(H.rc().due)location.hash="review";else H.go(id,"lab");}else H.go(id,k);};
}
const WHY={watch:["ดู","ดูเรื่องย่อเป็นภาพ ให้เห็นทั้งบทก่อน"],lab:["Explore","ลองเล่นทีละหัวข้อ ทายก่อนเปิดคำตอบ"],tutor:["Tutor","เรียนละเอียดทีละจุด แล้วเล่ากลับ"],exam:["สอบ","ทำข้อสอบ ให้ได้ 60% ขึ้นไป"],boss:["Boss","ทวนแบบจับเวลา ปิดท้ายบท"]};
const steps=()=>'<ol class="hp-st">'+CORE.map((k,i)=>'<li><i>'+(i+1)+'</i><b>'+WHY[k][0]+'</b><span>'+WHY[k][1]+'</span></li>').join("")+'</ol>';

/* ---------- แถบบน: เครื่องหมายว่าขั้นไหนเสร็จแล้ว + ชวนไปขั้นต่อไป ---------- */
let was={};
function tick(){const id=H.cur();if(!id)return;const s=state(id);
  document.querySelectorAll("#tabs .tab").forEach(b=>{const d=!!(s[b.dataset.t]&&s[b.dataset.t].d);b.classList.toggle("ok",d);b.setAttribute("aria-label",NAME[b.dataset.t]+(d?" · เสร็จแล้ว":""));});
  const o=was[id];was[id]=Object.fromEntries(CORE.map(k=>[k,s[k].d]));
  if(o){const k=CORE.find(k=>s[k].d&&!o[k]);if(k&&!H.locked())nudge(id,k);}}
let nt=0;
function nudge(id,k){const n=next(id),e=$("hpNext");if(!e)return;clearTimeout(nt);
  const T={watch:"ดูครบแล้ว",lab:"Explore ครบทุกหัวข้อแล้ว",tutor:"เรียน Tutor จบแล้ว",exam:"สอบผ่าน 60% แล้ว",boss:"ชนะ Boss แล้ว"};
  e.style.setProperty("--c","var("+H.T.find(t=>t.id===id).c+")");
  e.innerHTML='<i aria-hidden="true">✓</i><span><b>'+T[k]+'</b><small>'+(n.k?"ขั้นต่อไปคือ "+NAME[n.k]:"จบครบทุกขั้นของบทนี้แล้ว")+'</small></span><button type="button" class="pri" data-g>'+(n.k?"ไป "+NAME[n.k]:"หน้าแรก")+'</button><button type="button" class="hp-x" aria-label="ปิด">'+svg("x")+'</button>';
  e.hidden=false;e.querySelector("[data-g]").onclick=()=>{e.hidden=true;if(n.k)H.go(id,n.k);else location.hash="home";};e.querySelector(".hp-x").onclick=()=>{e.hidden=true;};
  nt=setTimeout(()=>{e.hidden=true;},10000);}

/* ---------- เชื่อมกับหน้าใน iframe ---------- */
function frame(k,f,id){save("today-last",{a:H.app,t:Date.now()});let w;try{w=f.contentWindow;if(!w||!w.document)return}catch(e){return}
  if(k==="watch"){const hit=d=>{if(d&&d.n)mark("w",id,d.i,d.n);};if(w.__curScene)hit(w.__curScene);w.addEventListener("scene",e=>hit(e.detail));}
  if(k==="learn"){const d=w.document,m=d.getElementById("motionOn"),v=H.ls.get(K("motion"));
    if(m&&v!=null&&m.checked!==(v==="1")){m.checked=v==="1";m.dispatchEvent(new w.Event("change"));}
    const rm=d.getElementById("rmOn");if(rm)rm.addEventListener("click",()=>H.ls.set(K("motion"),"1"));
    d.addEventListener("click",e=>{const x=e.target.closest&&e.target.closest(".ix");if(x)x.classList.toggle("open");});}}
function sync(d,id,tab){if(!d||tab!=="lab"||!id)return;const c=[...d.querySelectorAll("#labNav button")];if(c.length<2)return;const i=c.findIndex(b=>b.getAttribute("aria-selected")==="true"||b.getAttribute("aria-current")==="true");if(i>=0)mark("l",id,i,c.length);}

/* ---------- พาไปที่หัวข้อ ---------- */
function until(f,n){let i=0;const t=setInterval(()=>{if(f()||++i>(n||60))clearInterval(t);},120);}
function doc(){try{return H.frames().learn.contentDocument}catch(e){return null}}
function jump(id,g){const kind=g[0],i=+g.slice(1);close();
  if(H.locked()){H.toast("กำลังสอบอยู่ ส่งคำตอบก่อน");return;}
  if(kind==="m"){H.go(id,"map");return;}
  H.go(id,kind==="l"?"lab":"tutor");
  until(()=>{if(H.cur()!==id)return false;const d=doc();if(!d||!d.body)return false;
    const v=d.getElementById(kind==="l"?"labView":"tutorView");if(!v||v.hidden)return false;
    const b=kind==="l"?d.querySelectorAll("#labNav button")[i]:(d.querySelector('#tutorView aside [data-k="'+i+'"]')||d.querySelector('#tutorView [data-i="'+i+'"]')||d.querySelector('#tutorView [data-k="'+i+'"]'));
    if(!b)return false;b.click();return true;});}
const nz=t=>String(t).toLowerCase().replace(/[^0-9a-zก-๙]+/g,"");
function data(cb){if(window.SD)return cb();const s=document.createElement("script");s.src="search-1.js"+(H.v?"?v="+H.v:"");s.onload=cb;s.onerror=()=>H.toast("โหลดข้อมูลค้นหาไม่ได้ ลองใหม่อีกครั้ง");document.head.appendChild(s);}
function jumpName(id,name){data(()=>{const c=SD.c.find(x=>x[0]===id),n=nz(name);let i=c?c[1].findIndex(x=>nz(x)===n):-1;if(i>=0)return jump(id,"l"+i);i=c?c[2].findIndex(x=>nz(x)===n):-1;if(i>=0)return jump(id,"t"+i);
  const s=(H.J(H.xk(id)+"stat",null)||{}).s||{},o=Object.keys(s).indexOf(name);jump(id,o>=0&&c&&o<c[1].length-2&&Object.keys(s).length===c[1].length-2?"l"+o:"l0");});return true;}
function practice(id,sec){H.go(id,"exam");until(()=>{if(H.cur()!==id)return false;const d=doc();if(!d||!d.querySelector(".xk-setup")||d.getElementById("examView").hidden)return false;const X=H.frames().learn.contentWindow.XK;return X&&X.focus?(X.focus(sec),true):false;});}

/* ---------- แผ่นเลื่อนขึ้น (ค้นหา / วิธีเรียน / ตั้งค่า) ---------- */
let back=null;
function sheet(title,body,cls){close();back=document.activeElement;const d=document.createElement("div");d.className="hp-sh "+(cls||"");d.id="hpSheet";
  d.innerHTML='<div class="hp-bg"></div><div class="hp-card" role="dialog" aria-modal="true" aria-label="'+title+'"><div class="hp-hd"><h2>'+title+'</h2><button type="button" class="hp-x" aria-label="ปิด">'+svg("x")+'</button></div><div class="hp-bd">'+body+'</div></div>';
  document.body.appendChild(d);d.querySelector(".hp-bg").onclick=close;d.querySelector(".hp-x").onclick=close;d.querySelector(".hp-x").focus();
  d.addEventListener("keydown",e=>{if(e.key==="Escape"){e.stopPropagation();close();}
    if(e.key==="Tab"){const f=[...d.querySelectorAll("button,input,textarea,a[href]")].filter(x=>!x.disabled&&x.offsetParent);if(!f.length)return;if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f[f.length-1].focus();}else if(!e.shiftKey&&document.activeElement===f[f.length-1]){e.preventDefault();f[0].focus();}}});
  return d;}
function close(){const d=$("hpSheet");if(d){d.remove();if(back&&back.focus&&back.isConnected)try{back.focus({preventScroll:true})}catch(e){}back=null;}}

/* ค้นหา */
const SUB={"₀":"0","₁":"1","₂":"2","₃":"3","₄":"4","₅":"5","₆":"6","₇":"7","₈":"8","₉":"9","⁰":"0","¹":"1","²":"2","³":"3","⁺":"+","⁻":"-","α":"alpha","β":"beta","γ":"gamma","Δ":"delta","–":"-"};
const fold=t=>String(t).replace(/[₀-₉⁰¹²³⁺⁻αβγΔ–]/g,c=>SUB[c]||c).toLowerCase();
function searchUI(){if(H.locked()){H.toast("กำลังสอบอยู่ ส่งคำตอบก่อน");return;}
  const d=sheet("ค้นหา",'<div class="hp-q">'+svg("search")+'<input type="search" id="hpQ" placeholder="พิมพ์คำที่อยากรู้ เช่น '+esc(H.eg)+'" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="ค้นหาในวิชานี้"></div><div id="hpR" class="hp-r" aria-live="polite"><p class="hp-n">กำลังโหลด…</p></div>',"tall");
  const q=d.querySelector("#hpQ"),R=d.querySelector("#hpR");q.focus();
  const T=id=>H.T.find(t=>t.id===id);
  const row=(ci,g,a,b)=>{const c=SD.c[ci],t=T(c[0]);return '<button type="button" data-c="'+c[0]+'" data-g="'+g+'" style="--c:var('+t.c+')"><span class="no">'+t.no+'</span><span class="tx"><b>'+a+'</b>'+(b?'<span>'+b+'</span>':"")+'</span></button>';};
  data(()=>{if(!d.isConnected)return;
    const IDX=[];SD.c.forEach((c,ci)=>{c[1].forEach((x,i)=>IDX.push({ci,g:"l"+i,a:x,b:"",w:fold(x),x:"",h:1}));const L=c[1].map(nz);c[2].forEach((x,i)=>{if(!L.includes(nz(x)))IDX.push({ci,g:"t"+i,a:x,b:"",w:fold(x),x:"",h:1});});});
    SD.k.forEach(r=>IDX.push({ci:r[0],g:r[1],a:r[2],b:r[3],w:fold(r[2]),x:fold(r[3])}));
    const mk=(t,ws)=>{let s=esc(t);ws.forEach(w=>{if(w.length<2)return;const f=fold(t),i=f.indexOf(w);if(i>=0&&f.length===t.length&&!/[&<>"']/.test(t)&&!s.includes("<mark>"))s=t.slice(0,i)+"<mark>"+t.slice(i,i+w.length)+"</mark>"+t.slice(i+w.length);});return s;};
    const where=o=>{const c=SD.c[o.ci],i=+o.g.slice(1);return o.g[0]==="l"?"Explore · "+(c[1][i]||""):o.g[0]==="t"?"Tutor · "+(c[2][i]||""):"Mind map";};
    const draw=()=>{const ws=fold(q.value.trim()).split(/\s+/).filter(Boolean);
      if(!ws.length){const id=H.cur(),cs=SD.c.map((c,ci)=>[c,ci]).filter(x=>!id||x[0][0]===id);R.innerHTML=cs.map(([c,ci])=>'<h3>บท '+T(c[0]).no+' · '+esc(T(c[0]).sh)+'</h3><div class="hp-l">'+c[1].map((x,i)=>row(ci,"l"+i,esc(x),"")).join("")+'</div>').join("");return;}
      const res=[];IDX.forEach(o=>{let sc=0;for(const w of ws){const i=o.w.indexOf(w),j=o.x.indexOf(w);if(i<0&&j<0)return;sc+=i===0?6:i>0?(/[\s(·\-/]/.test(o.w[i-1])?5:3):1;if(o.w===w)sc+=4;}if(o.h)sc+=1;res.push([sc,o]);});
      res.sort((a,b)=>b[0]-a[0]||a[1].ci-b[1].ci);
      R.innerHTML=res.length?'<p class="hp-n">พบ '+res.length+' รายการ'+(res.length>40?" แสดง 40 รายการแรก":"")+'</p><div class="hp-l">'+res.slice(0,40).map(([,o])=>row(o.ci,o.g,mk(o.a,ws),(o.b?mk(o.b,ws)+'<br>':"")+'<small>'+esc(o.h?where(o).split(" · ")[0]:where(o))+'</small>')).join("")+'</div>':'<p class="hp-n">ไม่พบ “'+esc(q.value.trim())+'” ลองพิมพ์คำที่สั้นลง หรือใช้คำภาษาอังกฤษ</p>';R.scrollTop=0;};
    q.oninput=draw;q.onkeydown=e=>{if(e.key==="Enter"){const b=R.querySelector("button");if(b)b.click();}};draw();
    R.onclick=e=>{const b=e.target.closest("[data-g]");if(b)jump(b.dataset.c,b.dataset.g);};});}

/* วิธีเรียน */
function helpUI(){sheet("วิธีเรียน",'<p>เรียนตามลำดับนี้ แท็บที่ทำเสร็จแล้วจะมีเครื่องหมาย ✓</p>'+steps()+
  '<h3>ตัวช่วยอื่น</h3><dl class="hp-dl"><dt>แผนที่</dt><dd>ดูว่าเรื่องต่าง ๆ เชื่อมกันอย่างไร</dd><dt>Sim</dt><dd>ลองปรับค่าเอง แล้วดูว่าอะไรเปลี่ยน</dd><dt>ทบทวนวันนี้</dt><dd>ข้อที่เคยพลาดจากทุกแท็บ กลับมาถามใหม่ใน 1, 3 และ 7 วัน</dd><dt>ข้อที่เคยผิด</dt><dd>อยู่ในแท็บสอบ ทำซ้ำจนกว่าจะถูก</dd></dl>'+
  '<h3>เครื่องหมายในบทเรียน</h3><dl class="hp-dl">'+H.sym.map(([a,b])=>'<dt>'+a+'</dt><dd>'+b+'</dd>').join("")+'</dl>'+
  '<p class="hp-n hp-kb">คีย์ลัด: 1–7 สลับแท็บ · / ค้นหา · Esc ปิด</p>');}

/* ตั้งค่า */
const sensitive=/token|secret|passw|auth|apikey|api-key/i;
function dump(){const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(!sensitive.test(k))o[k]=localStorage.getItem(k);}return JSON.stringify({kind:"study-hub-backup",v:1,app:H.app,at:new Date().toISOString(),data:o});}
function setUI(){const red=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,v=H.ls.get(K("motion")),on=v==null?!red:v==="1",gh=/github\.io$|^localhost$/.test(location.hostname);
  const d=sheet("ตั้งค่า",
   (H.motion?'<label class="hp-sw"><span><b>ภาพเคลื่อนไหวในบทเรียน</b><small>ปิดได้ถ้ารู้สึกลายตา หรือเครื่องช้า</small></span><input type="checkbox" role="switch" id="hpMo"'+(on?" checked":"")+'></label>':"")+
   '<h3>สำรองความคืบหน้า</h3><p>คะแนนและข้อที่ต้องทบทวนเก็บอยู่ในเครื่องนี้เท่านั้น บันทึกเป็นไฟล์ไว้ก่อนเปลี่ยนเครื่องหรือล้างเบราว์เซอร์'+(gh?" ไฟล์เดียวรวมทุกวิชาในเว็บนี้":"")+'</p>'+
   '<div class="hp-bt"><button type="button" class="pri" id="hpEx">บันทึกไฟล์สำรอง</button><button type="button" id="hpCp">คัดลอกเป็นข้อความ</button><button type="button" id="hpIm">กู้คืน</button></div><input type="file" id="hpF" accept=".json,application/json,text/plain" hidden><div id="hpB" aria-live="polite"></div>'+
   (gh?'<h3>วิชาอื่น</h3><div class="hp-ot">'+OTHER.filter(x=>x[0]!==H.app).map(([a,n])=>'<a href="../'+a+'/">'+esc(n)+'</a>').join("")+'</div>':""));
  const B=d.querySelector("#hpB"),say=(t,c)=>{B.innerHTML='<p class="hp-msg '+(c||"")+'">'+t+'</p>';};
  const mo=d.querySelector("#hpMo");if(mo)mo.onchange=()=>{H.ls.set(K("motion"),mo.checked?"1":"0");const f=H.frames().learn;if(f)frameMotion(f,mo.checked);};
  const name=()=>{const t=new Date();return "study-backup-"+t.getFullYear()+"-"+String(t.getMonth()+1).padStart(2,"0")+"-"+String(t.getDate()).padStart(2,"0")+".json";};
  d.querySelector("#hpEx").onclick=async()=>{const s=dump(),f=new File([s],name(),{type:"application/json"});
    if(matchMedia("(pointer:coarse)").matches&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});say("บันทึกแล้ว","ok");return;}catch(e){if(e&&e.name==="AbortError")return;}}
    const a=document.createElement("a");a.href=URL.createObjectURL(f);a.download=name();document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);say("กำลังดาวน์โหลด "+name()+" ถ้าไม่มีไฟล์ขึ้นมา ให้ใช้ปุ่มคัดลอกเป็นข้อความแทน","ok");};
  d.querySelector("#hpCp").onclick=async()=>{const s=dump();try{await navigator.clipboard.writeText(s);say("คัดลอกแล้ว วางเก็บไว้ในโน้ตได้เลย","ok");}catch(e){B.innerHTML='<p class="hp-msg">เลือกข้อความทั้งหมดแล้วคัดลอก</p><textarea readonly rows="4" aria-label="ข้อมูลสำรอง"></textarea>';const t=B.querySelector("textarea");t.value=s;t.focus();t.select();}};
  d.querySelector("#hpIm").onclick=()=>{B.innerHTML='<div class="hp-im"><button type="button" id="hpPick">เลือกไฟล์สำรอง</button><p class="hp-n">หรือวางข้อความที่คัดลอกไว้</p><textarea rows="4" aria-label="วางข้อมูลสำรอง"></textarea><button type="button" class="pri" id="hpUse">ใช้ข้อความนี้</button></div>';
    d.querySelector("#hpPick").onclick=()=>d.querySelector("#hpF").click();d.querySelector("#hpUse").onclick=()=>read(B.querySelector("textarea").value);};
  d.querySelector("#hpF").onchange=e=>{const f=e.target.files[0];e.target.value="";if(f)f.text().then(read);};
  function read(s){let o;try{o=JSON.parse(s)}catch(e){}
    const ks=o&&o.kind==="study-hub-backup"&&o.data&&typeof o.data==="object"?Object.keys(o.data).filter(k=>typeof o.data[k]==="string"&&!sensitive.test(k)):[];
    if(!ks.length){say("ไฟล์นี้ไม่ใช่ข้อมูลสำรองของแอปนี้","bad");return;}
    const t=new Date(o.at),w=isNaN(t)?"":" วันที่ "+t.toLocaleDateString("th-TH",{day:"numeric",month:"short",year:"numeric"});
    B.innerHTML='<div class="hp-im"><p class="hp-msg">พบข้อมูลสำรอง'+w+' ถ้ากู้คืน ความคืบหน้าในเครื่องนี้ที่ซ้ำกันจะถูกแทนที่</p><div class="hp-bt"><button type="button" class="pri" id="hpOk">กู้คืนเลย</button><button type="button" id="hpNo">ยกเลิก</button></div></div>';
    B.querySelector("#hpNo").onclick=()=>{B.innerHTML="";};
    B.querySelector("#hpOk").onclick=()=>{const old={};let bad=0;ks.forEach(k=>{old[k]=localStorage.getItem(k);try{localStorage.setItem(k,o.data[k])}catch(e){bad++}});H.refresh();
      B.innerHTML='<p class="hp-msg '+(bad?"bad":"ok")+'">'+(bad?"กู้คืนได้บางส่วน พื้นที่ในเครื่องไม่พอ":"กู้คืนเรียบร้อย")+'</p><div class="hp-bt"><button type="button" id="hpUn">ย้อนกลับเป็นของเดิม</button></div>';
      B.querySelector("#hpUn").onclick=()=>{Object.entries(old).forEach(([k,v])=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}});H.refresh();say("ย้อนกลับเป็นของเดิมแล้ว","ok");};};}
}
function frameMotion(f,on){try{const m=f.contentDocument.getElementById("motionOn");if(m&&m.checked!==on){m.checked=on;m.dispatchEvent(new f.contentWindow.Event("change"));}}catch(e){}}

function init(h){H=h;H.TABS.forEach(([k,l])=>NAME[k]=l);
  const e=document.createElement("div");e.id="hpNext";e.className="hp-next";e.hidden=true;e.setAttribute("role","status");document.body.appendChild(e);
  const b=$("hpSearch");if(b)b.onclick=searchUI;
  const m=document.createElement("button");m.type="button";m.className="hp-set";m.setAttribute("role","menuitem");m.innerHTML='<span class="no">'+svg("gear")+'</span><span class="t">ตั้งค่า</span>';m.onclick=()=>{H.closeMenu();setUI();};$("menu").appendChild(m);
  document.addEventListener("keydown",e=>{if(e.key==="/"&&!$("hpSheet")&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/INPUT|TEXTAREA/.test((document.activeElement||{}).tagName||"")){e.preventDefault();searchUI();}});}
window.HP={init,home,resume,tick,frame,sync,pct,meta,next,open,state,started,closeNext:()=>{const e=$("hpNext");if(e)e.hidden=true;},close,
  learn:k=>{const id=H.cur();return id?jumpName(id,k):false;}};
})();
