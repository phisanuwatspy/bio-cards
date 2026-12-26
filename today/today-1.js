/* หน้า "วันนี้" · รวมข้อที่ถึงกำหนดของทุกวิชาแล้วถามคละกัน
   ใช้ข้อมูลเดิมของแต่ละวิชาโดยตรง (<pre>rc, <pre>rcday, <pre>days) ผลที่ตอบจึงกลับไปขึ้นในวิชานั้นด้วย
   key ของหน้านี้เอง: today-min, today-off, today-used, today-last (แอปวิชาเป็นคนบันทึก) */
(function(){
"use strict";
const $=i=>document.getElementById(i),S=window.SUBJ,PER={5:10,15:30,30:60};
const J=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:(JSON.parse(v)??d)}catch(e){return d}},W=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const AR='<svg class="ar" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>';
S.forEach(s=>{s.rc=window.RCF(s.pre);});
const day=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5)};
const dk=d=>d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();
const xk=(s,id)=>s.xk.replace("*",id).replace("#",id.slice(1));
const off=()=>new Set(J("today-off",[])),on=()=>{const o=off();return S.filter(s=>!o.has(s.a))};
const mins=()=>{const m=J("today-min",15);return m===0||PER[m]?m:15};
const chName=(s,c)=>s.ch[c]?"บท "+s.ch[c].n+" "+s.ch[c].t:"";

/* บทที่เคยเรียนแล้ว เอาไว้เติมข้อใหม่เมื่อข้อที่ถึงกำหนดไม่พอเวลา */
function studied(){const o=[];on().forEach(s=>Object.keys(s.ch).forEach(id=>{
  const h=J(xk(s,id)+"hist",[]),v=J(s.seen+id,{}),z=(J(xk(s,id)+"stat",null)||{}).s||{};
  if(!(h.length||v.exam||v.tutor||v.lab||v.boss))return;
  const weak=Object.keys(z).filter(k=>z[k][1]>=2&&z[k][0]/z[k][1]<.7);
  o.push({s,id,weak});}));return o;}
/* โหลดคลังข้อสอบในกรอบแยก ตัวแปรของแต่ละวิชาจะได้ไม่ชนกัน */
const BK={};
function bank(s,id){const k=s.a+"/"+id;return BK[k]=BK[k]||new Promise(ok=>{const f=document.createElement("iframe");f.hidden=true;f.title="";let done=0;
  const end=r=>{if(done)return;done=1;clearTimeout(t);f.remove();if(!r.length)delete BK[k];ok(r)},t=setTimeout(()=>end([]),12000);
  f.onload=()=>{let r=[];try{const w=f.contentWindow;r=(w.XK_BANK||(w.BANK||[]).map(b=>({sec:b[0],q:b[2],o:b[3],a:b[6]==null?0:b[6],e:b[4],s:b[5]?"สไลด์ "+b[5]:""})));r=JSON.parse(JSON.stringify(r)).filter(x=>x.o&&x.o.length===4&&typeof x.a==="number"&&!x.fixed);}catch(e){r=[]}end(r)};
  f.srcdoc='<!DOCTYPE html><base href="'+new URL("../"+s.a+"/",location.href).href+'"><body>'+s.ch[id].f.map(x=>'<script src="'+x+'"><\/script>').join("");document.body.appendChild(f);});}
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
async function fill(n){if(n<=0)return [];
  let c=shuf(studied());c=c.filter(x=>x.weak.length).concat(c.filter(x=>!x.weak.length));
  /* สลับวิชา แล้วใช้ไม่เกิน 6 บทต่อชุด */
  const by=new Map();c.forEach(x=>{by.has(x.s.a)||by.set(x.s.a,[]);by.get(x.s.a).push(x)});const pick=[];while(pick.length<6&&[...by.values()].some(l=>l.length))by.forEach(l=>{if(l.length&&pick.length<6)pick.push(l.shift())});
  const used=J("today-used",{}),t=day(),B=await Promise.all(pick.map(async x=>{const deck=x.s.rc.all();
    const L=shuf(await bank(x.s,x.id)).map(q=>({s:x.s,neu:1,w:x.weak.includes(q.sec),it:{q:q.q,o:[q.o[q.a],...q.o.filter((_,i)=>i!==q.a)],e:q.e,c:x.id,s:q.s}})).filter(y=>{const k=x.s.rc.id(y.it);return !deck[k]&&!(used[x.s.pre+k]>t-14)});
    return L.filter(y=>y.w).concat(L.filter(y=>!y.w));}));
  const o=[];while(o.length<n&&B.some(l=>l.length))B.forEach(l=>{if(l.length&&o.length<n)o.push(l.shift())});return o;}
/* ข้อถึงกำหนด: ค้างนานสุดก่อน แล้วค่อยข้อที่พลาดบ่อย */
function dueAll(){const o=[];on().forEach(s=>s.rc.due().forEach(it=>o.push({s,it})));return shuf(o).sort((a,b)=>a.it.due-b.it.due||(b.it.n||0)-(a.it.n||0));}
/* เรียงคละ: เลี่ยงวิชาเดียวกันติดกันเท่าที่ทำได้ */
function mix(l){const g=new Map();shuf(l).forEach(x=>{g.has(x.s.a)||g.set(x.s.a,[]);g.get(x.s.a).push(x)});const o=[];let p="";
  for(let i=0;i<l.length;i++){const c=[...g.entries()].filter(e=>e[1].length).sort((a,b)=>b[1].length-a[1].length),e=c.find(e=>e[0]!==p)||c[0];o.push(e[1].shift());p=e[0];}return o;}

/* ---------- หน้าแรก ---------- */
function streak(){const d=new Set();S.forEach(s=>J(s.pre+"days",[]).forEach(x=>d.add(x)));const x=new Date();let n=0;if(!d.has(dk(x)))x.setDate(x.getDate()-1);while(d.has(dk(x))){n++;x.setDate(x.getDate()-1);}return n;}
function home(){
  $("play").hidden=true;$("home").hidden=false;document.title="วันนี้ ทบทวนรวม 8 วิชา";document.documentElement.style.removeProperty("--a");
  $("date").textContent=new Date().toLocaleDateString("th-TH",{weekday:"long",day:"numeric",month:"long"});
  const n=streak();$("streak").innerHTML=n?"เรียนต่อเนื่อง <b>"+n+" วัน</b>":"เริ่มนับวันแรกได้เลย";
  start();cont();list();}
function start(){const t=day(),d=dueAll().length,m=mins(),st=studied().length,all=on().flatMap(s=>Object.values(s.rc.all())),tm=all.filter(x=>x.due===t+1).length,done=S.reduce((a,s)=>a+s.rc.stat().today,0),e=$("start");
  const none=!d&&!st,cap=m?PER[m]:d,due=Math.min(d,cap),neu=m&&st?cap-due:0;
  let h='<div class="big"><b>'+d+'</b><span>ข้อถึงกำหนดทบทวน</span></div>';
  if(none)h=on().length?'<h2>ยังไม่มีข้อให้ทบทวน</h2><p class="mu">เลือกวิชาด้านล่างแล้วเริ่มเรียนบทแรก ข้อที่ตอบผิดจะมารอที่นี่เอง</p>':'<h2>ยังไม่ได้เลือกวิชา</h2><p class="mu">ติ๊กวิชาที่จะทบทวนด้านล่างอย่างน้อย 1 วิชา</p>';
  else{h+='<fieldset class="seg" aria-label="มีเวลาเท่าไร">'+[[5,"5 นาที"],[15,"15 นาที"],[30,"30 นาที"],[0,"ข้อค้าง"]].map(([v,l])=>'<label><input type="radio" name="m" value="'+v+'"'+(v===m?" checked":"")+'><span>'+l+'</span></label>').join("")+'</fieldset>';
    h+='<p class="mu">'+(due&&neu?"ข้อถึงกำหนด "+due+" ข้อ และข้อสอบจากบทที่เรียนแล้วอีกไม่เกิน "+neu+" ข้อ":due?(due<d?"หยิบ "+due+" ข้อที่ค้างนานที่สุดก่อน":"ครบทั้ง "+due+" ข้อ ใช้เวลาประมาณ "+Math.max(1,Math.round(due/2))+" นาที"):neu?"วันนี้ไม่มีข้อค้าง ใช้ข้อสอบจากบทที่เรียนแล้ว "+neu+" ข้อ":"วันนี้ไม่มีข้อค้าง เลือกเวลาเพื่อฝึกข้อสอบจากบทที่เรียนแล้ว")+'</p>';
    h+='<button type="button" class="btn pri" id="go"'+(due||neu?"":" disabled")+'>เริ่มทบทวน</button>';
    const f=[done?"วันนี้ตอบไปแล้ว "+done+" ข้อ":"",tm?"พรุ่งนี้มีรออีก "+tm+" ข้อ":""].filter(Boolean).join("<br>");if(f)h+='<p class="mu">'+f+'</p>';}
  e.innerHTML=h;e.querySelectorAll("[name=m]").forEach(r=>r.onchange=()=>{W("today-min",+r.value);start();$("start").querySelector("[name=m]:checked").focus({preventScroll:true})});
  const g=$("go");if(g)g.onclick=()=>begin(m,g);}
async function begin(m,b){b.disabled=true;b.textContent="กำลังจัดชุด…";const d=dueAll(),cap=m?PER[m]:d.length,a=d.slice(0,cap);const f=m?await fill(cap-a.length):[];
  if(!a.length&&!f.length){b.disabled=false;b.textContent="ลองอีกครั้ง";if(!$("err"))b.insertAdjacentHTML("afterend",'<p class="mu" id="err" role="alert">โหลดข้อสอบไม่สำเร็จ หรือทำข้อที่มีครบแล้วใน 14 วันนี้</p>');return;}
  play(mix(a.concat(f)));}
function cont(){const e=$("cont"),l=J("today-last",null);let s=l&&S.find(x=>x.a===l.a);
  if(!s){const v=S.map(x=>{const d=J(x.pre+"days",[]),p=String(d[d.length-1]||"").split("-");return [x,p.length===3?+new Date(+p[0],p[1]-1,+p[2]):0]}).filter(x=>x[1]&&J(x[0].last,null)).sort((a,b)=>b[1]-a[1]);s=v.length?v[0][0]:null;}
  const z=s&&J(s.last,null),c=z&&s.ch[z.id];e.hidden=!c;if(!c)return;
  const T={watch:"ดู",lab:"Explore",tutor:"Tutor",map:"แผนที่",exam:"สอบ",sim:"Sim",boss:"Boss"};
  e.href="../"+s.a+"/#"+z.id+"-"+(T[z.tab]?z.tab:"watch");e.style.setProperty("--c",s.c);
  e.innerHTML='<span class="no">'+esc(c.n)+'</span><span class="tx"><small>เรียนต่อจากล่าสุด</small><b>'+esc(c.t)+'</b><small>'+esc(s.n)+(T[z.tab]?" แท็บ "+T[z.tab]:"")+'</small></span>'+AR;}
function list(){const o=off(),t=day();$("list").innerHTML=S.map(s=>{const r=s.rc.stat(),x=o.has(s.a);
    return '<div class="row'+(x?" off":"")+'" style="--c:'+s.c+'"><label><input type="checkbox" data-a="'+s.a+'"'+(x?"":" checked")+' aria-label="รวม '+esc(s.n)+' ในชุดทบทวน"></label><a href="../'+s.a+'/#home"><span class="tx"><b>'+esc(s.n)+'</b><small>'+(r.due?"ถึงกำหนดแล้ว":r.all?"ชุดถัดไปอีก "+Math.max(1,r.next)+" วัน":"ยังไม่มีข้อในรายการ")+'</small></span>'+(r.due?'<span class="due" aria-label="'+r.due+' ข้อ">'+r.due+'</span>':"<span></span>")+AR+'</a></div>';}).join("");
  const a=$("allBtn");a.textContent=o.size?"เลือกทั้งหมด":"ไม่เลือกเลย";a.onclick=()=>{W("today-off",o.size?[]:S.map(s=>s.a));start();list();};
  $("list").onchange=e=>{const c=e.target.closest("[data-a]");if(!c)return;const q=off();c.checked?q.delete(c.dataset.a):q.add(c.dataset.a);W("today-off",[...q]);start();list();const n=$("list").querySelector('[data-a="'+c.dataset.a+'"]');n&&n.focus({preventScroll:true});};}

/* ---------- ทำชุดทบทวน ---------- */
let L=[],i=0,R=[];
function play(l){L=l;i=0;R=[];$("home").hidden=true;$("play").hidden=false;history.pushState({p:1},"");next();}
function log(x,r){const d=J(x.s.pre+"days",[]),k=dk(new Date());if(!d.includes(k)){d.push(k);W(x.s.pre+"days",d.slice(-120));}
  if(x.neu){const u=J("today-used",{}),t=day();u[x.s.pre+x.s.rc.id(x.it)]=t;Object.keys(u).forEach(k=>{if(u[k]<=t-14)delete u[k]});W("today-used",u);}
  R.push([x.s,r]);}
function next(){scrollTo(0,0);const v=$("v"),p=$("pb");p.firstElementChild.style.width=i/L.length*100+"%";p.setAttribute("aria-valuemax",L.length);p.setAttribute("aria-valuenow",i);
  if(i>=L.length)return done();
  const x=L[i],n=chName(x.s,x.it.c);document.documentElement.style.setProperty("--a",x.s.c);$("cnt").textContent=(i+1)+" / "+L.length;$("quit").hidden=false;
  v.innerHTML='<div class="tag"><b>'+esc(x.s.n)+'</b>'+(n?'<span>'+esc(n)+'</span>':"")+(x.it.s?'<span>'+(/^[\d\s,–-]+$/.test(x.it.s)?"สไลด์ ":"")+x.it.s+'</span>':"")+(x.it.n>1?'<span>เคยพลาด '+x.it.n+' ครั้ง</span>':"")+'</div><div data-q></div>';
  let hit=0;x.s.rc.ask(v.querySelector("[data-q]"),x.it,{hold:1,next:i+1<L.length?"ข้อต่อไป →":"ดูผล →"},r=>{if(hit)return;hit=1;if(!x.logged)log(x,r);i++;next();});
  /* บันทึกทันทีที่ตอบ เผื่อกดออกก่อนกดข้อต่อไป */
  v.querySelector("[data-q]").addEventListener("click",()=>setTimeout(()=>{const a=L[i]===x&&v.querySelector(".rc-v");if(a&&!x.logged){x.logged=1;log(x,a.classList.contains("y")?"ok":"no");}},0),true);}
function done(){document.documentElement.style.removeProperty("--a");$("quit").hidden=true;$("cnt").textContent="";const ok=R.filter(x=>x[1]==="ok").length,g=S.map(s=>[s,R.filter(x=>x[0]===s)]).filter(x=>x[1].length),d=dueAll().length;
  if(!R.length){leave();return;}
  $("pb").firstElementChild.style.width="100%";
  $("v").innerHTML='<div class="big"><b>'+ok+'</b><span>ถูกจาก '+R.length+' ข้อ</span></div><div class="res">'+g.map(([s,r])=>'<div><span>'+esc(s.n)+'</span><b>'+r.filter(x=>x[1]==="ok").length+' / '+r.length+'</b></div>').join("")+'</div><p class="mu">'+(ok<R.length?"ข้อที่พลาดเก็บไว้ถามอีกพรุ่งนี้<br>":"")+(d?"ยังเหลือข้อถึงกำหนด "+d+" ข้อ":"ไม่มีข้อถึงกำหนดค้างแล้ว")+'</p><div class="rw">'+(d?'<button type="button" class="btn pri" id="mo">ทำต่อ</button>':"")+'<button type="button" class="btn'+(d?"":" pri")+'" id="hm">กลับหน้าวันนี้</button></div>';
  const m=$("mo");if(m)m.onclick=()=>{const c=PER[mins()]||d;L=mix(dueAll().slice(0,c));i=0;R=[];next();};$("hm").onclick=leave;($("mo")||$("hm")).focus({preventScroll:true});}
const leave=()=>{if(history.state&&history.state.p)history.back();else home();};
$("quit").onclick=()=>{if(R.length){i=L.length;next();}else leave();};
addEventListener("popstate",()=>{home();scrollTo(0,0);});
if(history.state&&history.state.p)history.replaceState(null,"");
addEventListener("pageshow",e=>{if(e.persisted&&$("play").hidden)home();});
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&$("play").hidden)home();});

/* ---------- รวมคะแนนจากไฟล์สำรอง (รูปแบบเดียวกับปุ่มสำรองในแต่ละวิชา) ---------- */
const BAD=/token|secret|passw|auth|apikey|api-key/i;
$("pick").onclick=()=>$("file").click();
$("file").onchange=async e=>{const f=[...e.target.files],I=$("imp");e.target.value="";if(!f.length)return;
  const a=[];let bad=0;for(const x of f){let o=null;try{o=JSON.parse(await x.text())}catch(_){}if(o&&o.kind==="study-hub-backup"&&o.data&&typeof o.data==="object")a.push(o);else bad++;}
  a.sort((x,y)=>String(x.at).localeCompare(String(y.at)));const M={};a.forEach(o=>Object.keys(o.data).forEach(k=>{if(typeof o.data[k]==="string"&&!BAD.test(k))M[k]=o.data[k]}));
  const ks=Object.keys(M),dup=ks.filter(k=>localStorage.getItem(k)!=null&&localStorage.getItem(k)!==M[k]).length;
  if(!ks.length){I.innerHTML='<p class="msg">ไฟล์ที่เลือกไม่ใช่ไฟล์สำรองของแอปนี้</p>';return;}
  I.innerHTML='<div class="msg"><span>พบข้อมูลสำรอง '+a.length+' ไฟล์'+(bad?" และมีไฟล์ที่อ่านไม่ได้ "+bad+" ไฟล์":"")+(dup?" ข้อมูลในเครื่องนี้ที่ซ้ำกัน "+dup+" รายการจะถูกแทนที่":" ไม่มีข้อมูลเดิมถูกแทนที่")+'</span><div class="rw"><button type="button" class="btn pri" id="iy">รวมเลย</button><button type="button" class="btn" id="in">ยกเลิก</button></div></div>';
  $("in").onclick=()=>{I.innerHTML=""};
  $("iy").onclick=()=>{const old={};let er=0;ks.forEach(k=>{old[k]=localStorage.getItem(k);try{localStorage.setItem(k,M[k])}catch(_){er++}});home();
    I.innerHTML='<div class="msg"><span>'+(er?"รวมได้บางส่วน พื้นที่ในเครื่องไม่พอ":"รวมคะแนนเรียบร้อย")+'</span><div class="rw"><button type="button" class="btn" id="iu">ย้อนกลับเป็นของเดิม</button></div></div>';
    $("iu").onclick=()=>{ks.forEach(k=>{try{old[k]==null?localStorage.removeItem(k):localStorage.setItem(k,old[k])}catch(_){}});home();I.innerHTML='<p class="msg">ย้อนกลับเป็นของเดิมแล้ว</p>';};};};
home();
})();
