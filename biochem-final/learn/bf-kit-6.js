/* Biochem Final · chapter engine (Explore · Tutor · Exam)
   window.CH = {id,no,h1,title,sub,src,pages,accent,topics:[{id,t,h,lede,b:[blocks]}],lessons:[{t,s,pts,star,ana,q}]}
   window.BANK = [[sec,type,q,[correct,d1,d2,d3],why,slide,(a for fixed order)]]  */
(function(){
"use strict";
const CH=window.CH;if(!CH)return;
if(window.HLK)window.HLK.skip=(window.HLK.skip?window.HLK.skip+",":"")+".cram,.anim";
const ID=CH.id,P="bf-"+ID+"-";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store={get(k,d){try{const v=localStorage.getItem(P+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(P+k,JSON.stringify(v))}catch(e){}}};
const EX='<span class="extra">ข้อมูลเสริม</span>';
const SL=s=>s?'<span class="slide">สไลด์ '+esc(s)+'</span>':"";
/* rich text: [ข้อมูลเสริม] → badge · ⭐ kept · **b** → bold */
const rt=s=>String(s==null?"":s).replace(/\[ข้อมูลเสริม\]/g,EX).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const LET=["ก","ข","ค","ง","จ","ฉ"];
document.documentElement.style.setProperty("--a",CH.accent||"#1F6F6B");
document.title="บท "+CH.no+" · "+CH.title;

/* ---------- page shell ---------- */
const topics=CH.topics.slice();
const ANL=(window.ANS&&window.ANS[ID])||[];let MOUNTED=[];
const MOTION=()=>{try{return !matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return true}};
const CR=(window.CRAM||[]).find(c=>c.id===ID);
if(CR)topics.push({id:"cram",t:"สรุปกันตาย",n:"⚡",cram:true});
if(window.CXD&&window.CXD[ID])topics.push({id:"conn",t:"It all connected",n:"∞",conn:true});
const wrap=document.createElement("div");wrap.className="wrap";
wrap.innerHTML=
 '<header class="hero"><p class="eyebrow">Biochemistry · Final · บท '+esc(CH.no)+'</p>'+(window.parent===window?'<span class="pver">'+esc(window.BF_VER||"")+'</span>':'')+
 '<h1>'+CH.h1+'</h1><p class="sub">'+rt(CH.sub)+'</p>'+
 '<p class="srcline">ที่มา: ไฟล์ '+esc(CH.src)+' · เลขสไลด์ = เลขหน้าในไฟล์ PDF ('+CH.pages+' หน้า)</p>'+
 '<p class="keyline">'+EX+'<span>= ไม่อยู่ในสไลด์ เพิ่มให้เข้าใจง่ายขึ้น</span><span>⭐ = ตรงกับแนวข้อสอบปลายภาค</span></p></header>'+
 '<nav class="tabs" aria-label="เมนู"><div class="modebar" role="tablist" aria-label="โหมด">'+
 '<button type="button" role="tab" data-mode-go="lab">Explore</button><button type="button" role="tab" data-mode-go="tutor">Tutor</button><button type="button" role="tab" data-mode-go="exam">Exam</button></div>'+
 '<div class="subnav" id="labNav" role="tablist" aria-label="หัวข้อ Explore"></div></nav>'+
 '<main><section id="labView" class="view"></section><section id="tutorView" class="view" hidden></section><section id="examView" class="view" hidden></section></main>'+
 '<p class="foot">อ้างอิงเนื้อหา: เอกสารประกอบการสอนวิชาชีวเคมี · '+esc(CH.title)+' · อาจารย์ปิยนุสร์ น้อยด้วง · คณะเภสัชศาสตร์ มหาวิทยาลัยสยาม</p>';
document.body.appendChild(wrap);
let tt=0;function toast(m){let e=$(".toast");if(!e){e=document.createElement("div");e.className="toast";document.body.appendChild(e);}e.textContent=m;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,2000);}

/* ---------- modes ---------- */
let mode=null;
function setMode(m,noScroll){
  if(document.body.classList.contains("xk-lock")&&m!=="exam"){toast("กำลังสอบ ส่งคำตอบก่อน");return;}
  mode=m;store.set("mode",m);
  $$(".modebar button").forEach(b=>b.setAttribute("aria-selected",String(b.dataset.modeGo===m)));
  $("#labView").hidden=m!=="lab";$("#tutorView").hidden=m!=="tutor";$("#examView").hidden=m!=="exam";
  $("#labNav").hidden=m!=="lab";
  if(m==="tutor"&&!tutorBuilt)buildTutor();
  if(!noScroll)scrollTo({top:0,behavior:"instant"});
}
$$(".modebar button").forEach(b=>b.onclick=()=>setMode(b.dataset.modeGo));

/* ---------- Explore ---------- */
let cur=0;
const nav=$("#labNav");
topics.forEach((t,i)=>{const b=document.createElement("button");b.type="button";b.className="chip";b.setAttribute("role","tab");b.dataset.i=i;
  b.innerHTML='<b>'+(t.n||i+1)+'</b>'+esc(t.t)+(ANL.some(x=>x.at===t.id)?'<span class="an" aria-label="มี animation">▶</span>':'');b.onclick=()=>openTopic(i);nav.appendChild(b);});
function openTopic(i,noScroll){
  cur=Math.max(0,Math.min(topics.length-1,i));store.set("topic",topics[cur].id);
  $$(".chip",nav).forEach(c=>c.setAttribute("aria-selected",String(+c.dataset.i===cur)));
  const c=$$(".chip",nav)[cur];if(c&&c.scrollIntoView)try{c.scrollIntoView({block:"nearest",inline:"center"})}catch(e){}
  MOUNTED.forEach(m=>{try{m.stop()}catch(e){}});MOUNTED=[];
  const v=$("#labView"),t=topics[cur];v.innerHTML="";
  if(t.cram){v.appendChild(cram(CR));}
  else if(t.conn){const h=document.createElement("div");v.appendChild(h);
    CX.render(h,window.CXD[ID],{c:ID,accent:CH.accent,href:id=>"#t-"+id});}
  else{
    const head=document.createElement("div");head.className="vh fxin";
    head.innerHTML='<h2>'+esc(t.h||t.t)+'</h2>'+(t.lede?'<p class="lede">'+rt(t.lede)+'</p>':'');v.appendChild(head);IXB(v,(IXD[ID]||{})[t.id],CH.accent);
    ANL.filter(sc=>sc.at===t.id).forEach(sc=>{const box=document.createElement("div");box.className="blk anim fxin";
      box.innerHTML='<div class="anim-h"><span class="anim-tag">▶ Animation</span><h3>'+esc(sc.t)+'</h3>'+SL(sc.s)+'</div>';v.appendChild(box);
      if(window.ANIM){try{MOUNTED.push(ANIM.mount(box,sc,{accent:CH.accent,motion:MOTION,c:ID,ask:(((window.RQ||{}).anim||{})[ID]||[])[ANL.indexOf(sc)]}));const hd=box.querySelector('.an-hd');if(hd)hd.remove();}catch(e){console.error(e)}}
      if(sc.an){const p=document.createElement("p");p.className="anim-an";p.innerHTML='<b>💡 เปรียบเทียบ</b> '+esc(sc.an);box.appendChild(p);}});
    (t.b||[]).forEach(bk=>{const el=block(bk);if(el){el.classList.add("fxin");v.appendChild(el);}});
  }
  if(!t.cram&&!t.conn&&window.RCS){RCS.view(v,{c:ID,id:t.id,labs:topics,accent:CH.accent});}
  const pg=document.createElement("div");pg.className="pager";
  const pv=topics[cur-1],nx=topics[cur+1];
  pg.innerHTML=(pv?'<button class="btn" data-pg="-1">← '+esc(pv.t)+'</button>':'<span></span>')+
    (nx?'<button class="btn pri" data-pg="1">'+esc(nx.t)+' →</button>':'<button class="btn pri" data-go="tutor">ไปเรียนกับ Tutor →</button>');
  v.appendChild(pg);
  pg.onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.pg)openTopic(cur+ +b.dataset.pg);else setMode(b.dataset.go);};
  if(!noScroll)scrollTo({top:0,behavior:"instant"});
}
document.addEventListener("click",e=>{const a=e.target.closest('a[href^="#t-"]');if(!a)return;e.preventDefault();
  const id=a.getAttribute("href").slice(3),i=topics.findIndex(t=>t.id===id);if(i>=0){if(mode!=="lab")setMode("lab",true);openTopic(i);}});

/* ---------- สรุปกันตาย ---------- */
function cram(c){
  const mark=x=>x.replace(/\[([esdrn])\|([^\]]+)\]/g,(_,k,t)=>'<span class="ck '+k+'" tabindex="0">'+t+'</span>').replace(/ · /g,'<span class="sp"> · </span>');
  const blk=(b,i)=>{const hot=/⭐/.test(b[0]),t=b[0].replace(/\s*⭐\s*/g," ").trim();
    return '<section class="cram-k'+(hot?' hot':'')+'"><h3><span class="i">'+(i+1)+'</span><span class="t">'+esc(t)+'</span>'+(hot?'<span class="tg">⭐ ออกสอบ</span>':'')+'</h3><ul>'+b[1].map(l=>'<li>'+mark(l)+'</li>').join("")+'</ul></section>';};
  const d=document.createElement("div");d.className="cram fxin";d.style.setProperty("--cc",c.c);
  d.innerHTML='<div class="cram-h"><span class="no">บท '+esc(c.no)+'</span><h2>สรุปกันตาย · '+esc(c.t)+'</h2><span class="xr">'+esc(c.x)+'</span></div>'+
   '<div class="cram-b"><div class="cram-star"><b>⭐ ออกสอบแน่:</b> '+esc(c.star)+'</div>'+
   '<div class="cram-leg"><span class="ck e">เอนไซม์</span><span class="ck s">สาร/ผลผลิต</span><span class="ck d">โรค</span><span class="ck r">ยา</span><span class="ck n">ตัวเลข</span><button type="button" class="btn sm" data-hide aria-pressed="false">ซ่อนคำไฮไลต์ ทดสอบตัวเอง</button></div>'+
   '<div class="cram-g">'+c.b.map(blk).join("")+'</div>'+
   '<p class="cram-tip">'+c.tip+'</p></div>';
  const g=d.querySelector(".cram-g"),hb=d.querySelector("[data-hide]");setTimeout(()=>{if(!d.classList.contains("quiz"))hb.click();});
  hb.onclick=()=>{const on=!d.classList.contains("quiz");d.classList.toggle("quiz",on);hb.setAttribute("aria-pressed",String(on));hb.textContent=on?"แสดงคำไฮไลต์ทั้งหมด":"ซ่อนคำไฮไลต์ ทดสอบตัวเอง";g.querySelectorAll(".open").forEach(k=>k.classList.remove("open"));};
  const tg=e=>{const k=e.target.closest(".cram-g .ck");if(k&&d.classList.contains("quiz")){if(e.type==="keydown"){if(e.key!=="Enter"&&e.key!==" ")return;e.preventDefault();}k.classList.toggle("open");}};
  g.addEventListener("click",tg);g.addEventListener("keydown",tg);
  return d;
}

/* ---------- blocks ---------- */
function mk(cls,html){const d=document.createElement("div");d.className=cls;if(html!=null)d.innerHTML=html;return d;}
function title(bk){return bk.h?'<h3>'+rt(bk.h)+(bk.s?SL(bk.s):'')+'</h3>':'';}
const B={};
B.cards=bk=>mk("blk",title(bk)+'<div class="cards">'+bk.items.map(it=>'<div class="card"><h3>'+rt(it[0])+'</h3><div>'+rt(it[1])+(it[2]?' '+SL(it[2]):'')+'</div></div>').join("")+'</div>');
B.note=bk=>mk("blk",title(bk)+'<div class="card">'+rt(bk.t)+(bk.s&&!bk.h?' '+SL(bk.s):'')+'</div>');
B.list=bk=>mk("blk",title(bk)+'<div class="card"><ul class="pts">'+bk.items.map(x=>'<li>'+rt(x)+'</li>').join("")+'</ul></div>');
B.warn=bk=>mk("warnbox",'<b>⚠ ข้อควรรู้</b> '+rt(bk.t)+(bk.s?SL(bk.s):''));
B.star=bk=>mk("starbox",'<b>⭐ แนวข้อสอบ</b> '+rt(bk.t));
B.ana=bk=>mk("anabox",'<b>🔁 เปรียบเทียบ</b> '+rt(bk.t));
B.html=bk=>mk("blk",bk.html);
B.table=bk=>{
  const d=mk("blk",title(bk)+'<div class="tblwrap"><table class="cmp"><thead><tr>'+bk.head.map(h=>'<th>'+rt(h)+'</th>').join("")+'</tr></thead><tbody>'+
    bk.rows.map(r=>'<tr>'+r.map((c,j)=>'<td'+(bk.quiz&&j>0?' class="hid" tabindex="0"':'')+'>'+rt(c)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>'+
    (bk.quiz?'<div class="row"><button class="btn sm" data-all>เฉลยทั้งหมด</button><button class="btn sm" data-hide>ซ่อนใหม่</button><span class="muted small">แตะช่องที่ซ่อนเพื่อทวนความจำ</span></div>':''));
  if(bk.quiz){d.addEventListener("click",e=>{const td=e.target.closest("td.hid");if(td)td.classList.remove("hid");
    if(e.target.closest("[data-all]"))$$("td.hid",d).forEach(x=>x.classList.remove("hid"));
    if(e.target.closest("[data-hide]"))$$("tbody td:not(:first-child)",d).forEach(x=>x.classList.add("hid"));});
    d.addEventListener("keydown",e=>{const td=e.target.closest("td.hid");if(td&&(e.key==="Enter"||e.key===" ")){e.preventDefault();td.classList.remove("hid");}});}
  return d;};
B.flip=bk=>{const d=mk("blk",title(bk)+'<div class="flips">'+bk.items.map(it=>'<button type="button" class="flip"><span class="fq">'+rt(it[0])+'</span><span class="fh">แตะเพื่อดูคำตอบ</span><span class="fa">'+rt(it[1])+(it[2]?' '+SL(it[2]):'')+'</span></button>').join("")+'</div>');
  d.addEventListener("click",e=>{const f=e.target.closest(".flip");if(f)f.classList.toggle("open");});return d;};
B.flow=bk=>{
  const N=bk.nodes,d=mk("blk flow",title(bk));
  const nodes=mk("fl-nodes"+(bk.v===false?"":" v"));
  N.forEach((n,i)=>{
    const b=document.createElement("button");b.type="button";b.className="fl-n";b.setAttribute("aria-pressed","false");b.dataset.i=i;
    b.innerHTML=(bk.num!==false?'<span class="no">'+(i+1)+'</span>':'')+'<b>'+rt(n[0])+'</b>'+(n[1]?'<small>'+rt(n[1])+'</small>':'')+(n[4]?'<span class="tg '+(n[5]||"")+'">'+rt(n[4])+'</span>':'');
    nodes.appendChild(b);
    if(i<N.length-1){const a=mk("fl-ar",'→'+(bk.arrows&&bk.arrows[i]?'<small>'+rt(bk.arrows[i])+'</small>':''));a.setAttribute("aria-hidden","true");nodes.appendChild(a);}
  });
  if(bk.cycle){const c=mk("fl-cyc",'↺ '+rt(bk.cycle));nodes.appendChild(c);}
  d.appendChild(nodes);
  const info=mk("fl-info",'<span class="muted">แตะแต่ละกล่องเพื่อดูรายละเอียด หรือกด ▶ ทีละขั้น</span>');d.appendChild(info);
  const ctl=mk("fl-ctl",'<div class="row"><button class="btn sm" data-p="-1">← ก่อนหน้า</button><button class="btn sm pri" data-p="1">▶ ทีละขั้น</button></div><span class="fl-prog"></span>');d.appendChild(ctl);
  let k=-1;
  function show(i){k=i;$$(".fl-n",nodes).forEach(b=>b.setAttribute("aria-pressed",String(+b.dataset.i===i)));const n=N[i];
    info.innerHTML='<h4>'+(i+1)+'. '+rt(n[0])+'</h4><div>'+rt(n[2]||n[1]||"")+(n[3]?' '+SL(n[3]):'')+'</div>';
    $(".fl-prog",ctl).textContent=(i+1)+" / "+N.length;$('[data-p="1"]',ctl).textContent=i>=N.length-1?"↺ เริ่มใหม่":"ถัดไป →";}
  nodes.addEventListener("click",e=>{const b=e.target.closest(".fl-n");if(b)show(+b.dataset.i);});
  ctl.addEventListener("click",e=>{const b=e.target.closest("[data-p]");if(!b)return;let i=k+ +b.dataset.p;if(i>=N.length)i=0;if(i<0)i=0;show(i);});
  return d;};
B.sort=bk=>{
  const d=mk("blk sortq",title(bk)+(bk.q?'<p class="muted">'+rt(bk.q)+'</p>':''));
  const items=shuffle(bk.items);let i=0,sc=0;
  const box=mk("card sortq");d.appendChild(box);
  const bins=mk("bins",bk.bins.map((b,j)=>'<div data-b="'+j+'"><h4>'+rt(b)+'</h4></div>').join(""));d.appendChild(bins);
  function draw(){
    if(i>=items.length){box.innerHTML='<p class="item">ครบแล้ว! ได้ '+sc+' / '+items.length+'</p><div class="row"><button class="btn pri" data-r>เล่นใหม่</button></div>';return;}
    const it=items[i];
    box.innerHTML='<span class="score">ข้อ '+(i+1)+' / '+items.length+' · ถูก '+sc+'</span><p class="item">'+rt(it[0])+'</p><div class="choices">'+bk.bins.map((b,j)=>'<button type="button" data-c="'+j+'">'+rt(b)+'</button>').join("")+'</div><div class="fbw"></div>';
  }
  box.addEventListener("click",e=>{
    if(e.target.closest("[data-r]")){i=0;sc=0;$$("[data-b] span",bins).forEach(s=>s.remove());draw();return;}
    const b=e.target.closest("[data-c]");if(!b||b.disabled)return;const it=items[i],ok=+b.dataset.c===it[1];
    $$("[data-c]",box).forEach(x=>{x.disabled=true;if(+x.dataset.c===it[1])x.classList.add("ok");});if(!ok)b.classList.add("ng");if(ok)sc++;
    $(".fbw",box).innerHTML='<p class="fb '+(ok?"ok":"ng")+'">'+(ok?"ถูก! ":"ยังไม่ใช่ · ")+rt(it[2]||"")+'</p><div class="row" style="margin-top:8px"><button class="btn pri" data-n>ข้อต่อไป →</button></div>';
    const s=document.createElement("span");s.innerHTML=rt(it[0]);$('[data-b="'+it[1]+'"]',bins).appendChild(s);
  });
  box.addEventListener("click",e=>{if(e.target.closest("[data-n]")){i++;draw();}});
  draw();return d;};
B.match=bk=>{
  const d=mk("blk",title(bk)+(bk.q?'<p class="muted">'+rt(bk.q)+'</p>':'')+'<p class="score"></p>');
  const L=shuffle(bk.pairs.map((p,i)=>[p[0],i])),R=shuffle(bk.pairs.map((p,i)=>[p[1],i]));
  const m=mk("mt",'<div class="col">'+L.map(x=>'<button type="button" data-l="'+x[1]+'">'+rt(x[0])+'</button>').join("")+'</div><div class="col">'+R.map(x=>'<button type="button" data-r="'+x[1]+'">'+rt(x[0])+'</button>').join("")+'</div>');
  d.appendChild(m);const rb=mk("row",'<button class="btn sm" data-reset>เริ่มใหม่</button>');d.appendChild(rb);
  let sel=null,done=0;const sc=$(".score",d);const upd=()=>sc.textContent="จับคู่แล้ว "+done+" / "+bk.pairs.length+(done===bk.pairs.length?" · ครบ!":"");upd();
  m.addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.classList.contains("done"))return;
    const side=b.dataset.l!=null?"l":"r";
    if(!sel||sel.side===side){if(sel)sel.b.classList.remove("sel");sel={b,side};b.classList.add("sel");return;}
    const a=sel.b,ok=(a.dataset.l||a.dataset.r)===(b.dataset.l||b.dataset.r);
    if(ok){a.classList.remove("sel");a.classList.add("done");b.classList.add("done");done++;upd();}
    else{a.classList.remove("sel");[a,b].forEach(x=>{x.classList.remove("ng");void x.offsetWidth;x.classList.add("ng");});}
    sel=null;});
  rb.onclick=()=>{const n=B.match(bk);d.replaceWith(n);};
  return d;};
B.mcq=bk=>{
  const d=mk("blk",title(bk));
  bk.items.forEach((q,qi)=>{
    const ord=shuffle(q.o.map((_,j)=>j)),c=mk("card mcq",'<p class="qtxt">'+(bk.items.length>1?(qi+1)+'. ':'')+rt(q.q)+'</p><div class="opts">'+ord.map((j,k)=>'<button type="button" data-j="'+j+'"><span class="L">'+LET[k]+'</span><span>'+rt(q.o[j])+'</span></button>').join("")+'</div><div class="fbw"></div>');
    c.addEventListener("click",e=>{const b=e.target.closest("[data-j]");if(!b||b.disabled)return;const ok=+b.dataset.j===q.a;
      $$("[data-j]",c).forEach(x=>{x.disabled=true;if(+x.dataset.j===q.a)x.classList.add("ok");});if(!ok)b.classList.add("ng");
      $(".fbw",c).innerHTML='<p class="fb '+(ok?"ok":"ng")+'">'+(ok?"ถูกต้อง · ":"ยังไม่ใช่ · ")+rt(q.e||"")+(q.s?' '+SL(q.s):'')+'</p>';});
    d.appendChild(c);});
  return d;};
/* ---------- calculators ---------- */
const CALC={};
B.calc=bk=>{const d=mk("blk calc card",title(bk));CALC[bk.type](d,bk);return d;};
/* fatty acid β-oxidation ATP (lecture convention: acetyl-CoA→TCA 12, FADH2 2, NADH 3, activation 1 ATP) */
CALC.fa=(d)=>{
  d.insertAdjacentHTML("beforeend",'<div class="ins"><label>จำนวนคาร์บอน (C)<input type="number" min="4" max="30" value="16" data-c></label><label>จำนวนพันธะคู่<input type="number" min="0" max="6" value="0" data-db></label></div><div class="out" data-o></div><p class="muted small">ใช้หลักของสไลด์: Acetyl CoA → TCA = 12 ATP · FADH<sub>2</sub> = 2 · NADH = 3 · นำ FA เข้า mitochondria ใช้ 1 ATP · เลขคี่: propionyl-CoA → succinyl-CoA (นับ 22 ATP ตามสไลด์) และใช้ ATP เพิ่ม 1 <span class="slide">สไลด์ 6–14</span></p>');
  const C=$("[data-c]",d),D=$("[data-db]",d),O=$("[data-o]",d);
  function run(){let c=Math.round(+C.value||0),db=Math.max(0,Math.round(+D.value||0));
    if(c<4){O.innerHTML='<p>ใส่จำนวนคาร์บอนอย่างน้อย 4</p>';return;}
    const odd=c%2===1,rounds=odd?(c-3)/2:c/2-1,acetyl=odd?(c-3)/2:c/2,fad=Math.max(0,rounds-db),nadh=rounds,succ=odd?22:0,cost=odd?2:1;
    const gross=acetyl*12+fad*2+nadh*3+succ;
    O.innerHTML='<div class="ln"><span>β-oxidation</span><span>'+rounds+' รอบ</span></div>'+
     '<div class="ln"><span>'+acetyl+' Acetyl CoA → TCA</span><span>'+acetyl+' × 12 = '+acetyl*12+'</span></div>'+
     '<div class="ln"><span>'+fad+' FADH₂ → ETC'+(db?' (หาย '+Math.min(db,rounds)+' จากพันธะคู่)':'')+'</span><span>'+fad+' × 2 = '+fad*2+'</span></div>'+
     '<div class="ln"><span>'+nadh+' NADH → ETC</span><span>'+nadh+' × 3 = '+nadh*3+'</span></div>'+
     (odd?'<div class="ln"><span>1 succinyl-CoA (จาก propionyl-CoA)</span><span>22</span></div>':'')+
     '<div class="ln"><span>รวม</span><span>'+gross+'</span></div><div class="ln"><span>หักพลังงานที่ใช้'+(odd?' (นำเข้า 1 + propionyl→methylmalonyl 1)':' (นำ FA เข้า mitochondria)')+'</span><span>− '+cost+'</span></div>'+
     '<div class="ln"><span><b>สุทธิ C'+c+':'+db+'</b></span><span class="tot">'+(gross-cost)+' ATP</span></div>';}
  C.oninput=D.oninput=run;run();};
/* energy from nutrients */
CALC.kcal=(d)=>{
  d.insertAdjacentHTML("beforeend",'<div class="ins"><label>คาร์โบไฮเดรต (g)<input type="number" min="0" value="350" data-k="4"></label><label>ไขมัน (g)<input type="number" min="0" value="25" data-k="9"></label><label>โปรตีน (g)<input type="number" min="0" value="120" data-k="4"></label><label>เส้นใย / วิตามิน / เกลือแร่ (g)<input type="number" min="0" value="6" data-k="0"></label><label>ความต้องการต่อวัน (kcal)<input type="number" min="0" value="2000" data-need></label></div><div class="out" data-o></div><p class="muted small">คาร์โบไฮเดรต 4 · โปรตีน 4 · ไขมัน 9 kcal/g · ใยอาหาร วิตามิน เกลือแร่ ไม่ให้พลังงาน <span class="slide">สไลด์ 30, 35</span></p>');
  const O=$("[data-o]",d),ins=$$("[data-k]",d),need=$("[data-need]",d),nm=["คาร์โบไฮเดรต","ไขมัน","โปรตีน","อื่นๆ"];
  function run(){let t=0,h="";ins.forEach((x,i)=>{const g=+x.value||0,k=+x.dataset.k,e=g*k;t+=e;h+='<div class="ln"><span>'+nm[i]+' '+g+' g × '+k+'</span><span>'+e+' kcal</span></div>';});
    const n=+need.value||0,diff=n-t;
    h+='<div class="ln"><span><b>รวม</b></span><span class="tot">'+t+' kcal</span></div><div class="ln"><span>'+(diff>0?'ยังขาดอีก':'เกินความต้องการ')+'</span><span>'+Math.abs(diff)+' kcal</span></div>';O.innerHTML=h;}
  d.addEventListener("input",run);run();};
/* DNA template → mRNA → protein */
const CODE={};(()=>{const b="UCAG",aa="FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG";let n=0;for(const x of b)for(const y of b)for(const z of b)CODE[x+y+z]=aa[n++];})();
const AA3={F:"Phe",L:"Leu",S:"Ser",Y:"Tyr",C:"Cys",W:"Trp",P:"Pro",H:"His",Q:"Gln",R:"Arg",I:"Ile",M:"Met",T:"Thr",N:"Asn",K:"Lys",V:"Val",A:"Ala",D:"Asp",E:"Glu",G:"Gly"};
CALC.dna=(d)=>{
  d.insertAdjacentHTML("beforeend",'<label>DNA สายแม่แบบ (template) เขียน 3′ → 5′<input type="text" value="TAC AGC CGC TAG AAC CAG CGT CAC TCT ATT GCC" data-in autocomplete="off" autocapitalize="characters" spellcheck="false"></label><div class="row"><button class="btn sm" data-ex>ตัวอย่างการบ้านในสไลด์</button><button class="btn sm" data-ex2>ลองโจทย์ใหม่ (สุ่ม)</button></div><div class="out" data-o></div><p class="muted small">กติกา: สายใหม่วิ่ง 5′→3′ · คู่เบส A–T(U), G–C · mRNA ใช้ U แทน T · อ่านทีละ 3 เบส (codon) เริ่มที่ AUG หยุดที่ UAA/UAG/UGA <span class="slide">สไลด์ 17, 59–60</span></p>');
  const I=$("[data-in]",d),O=$("[data-o]",d);
  const comp={A:"T",T:"A",G:"C",C:"G"},rcomp={A:"U",T:"A",G:"C",C:"G"};
  function run(){const s=(I.value||"").toUpperCase().replace(/[^ATGC]/g,"");
    if(s.length<3){O.innerHTML='<p>พิมพ์เบส A T G C อย่างน้อย 3 ตัว</p>';return;}
    const g=x=>x.match(/.{1,3}/g).join(" ");
    const newD=[...s].map(c=>comp[c]).join(""),mr=[...s].map(c=>rcomp[c]).join("");
    const st=mr.indexOf("AUG");let pep=[],stop=false;
    if(st>=0){for(let i=st;i+3<=mr.length;i+=3){const a=CODE[mr.substr(i,3)];if(a==="*"){stop=true;break;}pep.push(AA3[a]);}}
    const anti=[...mr].map(c=>({A:"U",U:"A",G:"C",C:"G"})[c]).join("");
    O.innerHTML='<div><b>DNA สายใหม่</b> (5′→3′)<div class="seq">5′- '+g(newD)+' -3′</div></div><div><b>mRNA</b> (5′→3′)<div class="seq">5′- '+g(mr)+' -3′</div></div>'+
      '<div><b>anticodon บน tRNA</b> (เรียงตาม codon)<div class="seq">3′- '+g(anti)+' -5′</div></div>'+
      '<div><b>Polypeptide</b> '+(st<0?'<p>ไม่พบ start codon AUG</p>':'<div>'+pep.map(p=>'<span class="aa">'+p+'</span>').join("")+(stop?'<span class="aa stop">STOP</span>':'')+'</div><p class="small">ได้กรดอะมิโน <b>'+pep.length+'</b> ตัว'+(stop?' · หยุดที่ stop codon':' · ยังไม่เจอ stop codon')+'</p>')+'</div>';}
  I.oninput=run;$("[data-ex]",d).onclick=()=>{I.value="TAC AGC CGC TAG AAC CAG CGT CAC TCT ATT GCC";run();};
  $("[data-ex2]",d).onclick=()=>{const b="ATGC",cod=[];cod.push("TAC");const n=4+Math.floor(Math.random()*4);
    for(let i=0;i<n;i++){let c;do{c=[0,0,0].map(()=>b[Math.floor(Math.random()*4)]).join("");}while(["ATT","ATC","ACT"].includes(c));cod.push(c);}
    cod.push(["ATT","ATC","ACT"][Math.floor(Math.random()*3)]);I.value=cod.join(" ");run();};
  run();};
/* glucose ATP tally */
CALC.glc=(d)=>{
  d.insertAdjacentHTML("beforeend",'<div class="toggles"><button class="tgl" aria-pressed="true" data-sh="ma">Malate-Aspartate shuttle (NADH ไซโทซอล = 3 ATP)</button><button class="tgl" aria-pressed="false" data-sh="g3p">Glycerol 3-P shuttle (NADH ไซโทซอล = 2 ATP)</button></div><div class="out" data-o></div><p class="muted small">ใช้หลักของสไลด์: NADH = 3 ATP · FADH<sub>2</sub> = 2 ATP (บางตำราใช้ 2.5 / 1.5) <span class="slide">สไลด์ 15, 19–22</span></p>');
  const O=$("[data-o]",d);
  function run(sh){$$("[data-sh]",d).forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.sh===sh)));
    const gN=sh==="ma"?6:4;
    const rows=[["Glycolysis: ATP สุทธิ (ใช้ 2 สร้าง 4)",2],["Glycolysis: 2 NADH (ไซโทซอล) → "+(sh==="ma"?"×3":"×2"),gN],["Pyruvate → Acetyl CoA: 2 NADH ×3",6],["Krebs cycle: 2 GTP",2],["Krebs cycle: 6 NADH ×3",18],["Krebs cycle: 2 FADH₂ ×2",4]];
    let t=0;O.innerHTML=rows.map(r=>{t+=r[1];return '<div class="ln"><span>'+r[0]+'</span><span>'+r[1]+'</span></div>';}).join("")+'<div class="ln"><span><b>รวมต่อ 1 glucose</b></span><span class="tot">'+t+' ATP</span></div>';}
  d.addEventListener("click",e=>{const b=e.target.closest("[data-sh]");if(b)run(b.dataset.sh);});run("ma");};
/* lac / trp operon simulator */
CALC.operon=(d)=>{
  d.insertAdjacentHTML("beforeend",'<div class="toggles"><button class="tgl" aria-pressed="true" data-op="lac">lac operon</button><button class="tgl" aria-pressed="false" data-op="trp">trp operon</button></div><div class="toggles" data-sw></div><div class="opr" data-g></div><div class="state" data-st></div><p class="muted small" data-src></p>');
  let op="lac",glc=true,lac=false,trp=false;
  function draw(){
    $$("[data-op]",d).forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.op===op)));
    const sw=$("[data-sw]",d);
    if(op==="lac"){sw.innerHTML='<button class="tgl" data-t="glc" aria-pressed="'+glc+'">Glucose '+(glc?'มี':'หมด')+'</button><button class="tgl" data-t="lac" aria-pressed="'+lac+'">Lactose '+(lac?'มี':'ไม่มี')+'</button>';
      const repOn=!lac,cap=!glc,on=!repOn,high=on&&cap;
      $("[data-g]",d).innerHTML='<span class="g-i">lacI</span><span class="g-p '+(on?"on":"")+'">P'+(cap?' + CAP-cAMP':'')+'</span><span class="g-o '+(repOn?"blk-x":"on")+'">O'+(repOn?' ⛔ repressor':'')+'</span><span class="g-s">lacZ · lacY · lacA</span>';
      $("[data-st]",d).innerHTML=[
        [!repOn,lac?'มี lactose → <b>allolactose</b> (inducer) จับ repressor → repressor หลุดจาก operator':'ไม่มี lactose → <b>repressor</b> (จาก lacI) จับ operator → RNA polymerase จับ promoter ไม่ได้'],
        [cap,glc?'Glucose สูง → cAMP ต่ำ → CAP ไม่จับ promoter (catabolite repression)':'Glucose หมด → cAMP สูง → <b>CAP-cAMP</b> จับ promoter ช่วย RNA polymerase'],
        [on,on?(high?'<b>Transcription มาก</b> → mRNA → β-galactosidase, permease, transacetylase':'Transcription เกิดได้น้อย (ไม่มี CAP-cAMP ช่วย)'):'<b>ไม่มี transcription</b> → ไม่สร้างเอนไซม์ 3 ชนิด']
      ].map(r=>'<div><i class="'+(r[0]?"y":"n")+'">'+(r[0]?"✓":"✕")+'</i><span>'+r[1]+'</span></div>').join("");
      $("[data-src]",d).innerHTML='Induction control · catabolic operon <span class="slide">สไลด์ 64–74</span>';
    }else{
      sw.innerHTML='<button class="tgl" data-t="trp" aria-pressed="'+trp+'">Tryptophan '+(trp?'สูง':'ต่ำ')+'</button>';
      const repOn=trp;
      $("[data-g]",d).innerHTML='<span class="g-i">trpR</span><span class="g-p '+(repOn?"":"on")+'">P</span><span class="g-o '+(repOn?"blk-x":"on")+'">O'+(repOn?' ⛔':'')+'</span><span class="g-i">trpL · attenuator</span><span class="g-s">trpE · D · C · B · A</span>';
      $("[data-st]",d).innerHTML=[
        [!repOn,trp?'Tryptophan สูง → Trp เป็น <b>co-repressor</b> จับ aporepressor (2 หน่วย) → repressor จับ operator':'Tryptophan ต่ำ → aporepressor (inactive) ไม่จับ operator → operator ว่าง'],
        [!repOn,trp?'Attenuation: leader mRNA ทำ 2 hairpins → RNA polymerase หยุดก่อนถึง trpE (premature termination)':'Attenuation: ribosome ชะงักที่ leader → ทำ 1 hairpin (anti-terminator) → transcription ผ่านตลอด'],
        [!repOn,!repOn?'<b>Transcription</b> → enzymes สร้าง tryptophan':'<b>ไม่มี transcription</b> → หยุดสร้าง tryptophan (ไม่ต้องการเพิ่ม)']
      ].map(r=>'<div><i class="'+(r[0]?"y":"n")+'">'+(r[0]?"✓":"✕")+'</i><span>'+r[1]+'</span></div>').join("");
      $("[data-src]",d).innerHTML='Repression control · anabolic operon <span class="slide">สไลด์ 75–79</span>';
    }}
  d.addEventListener("click",e=>{const o=e.target.closest("[data-op]");if(o){op=o.dataset.op;draw();return;}const t=e.target.closest("[data-t]");if(!t)return;
    if(t.dataset.t==="glc")glc=!glc;else if(t.dataset.t==="lac")lac=!lac;else trp=!trp;draw();});
  draw();};
/* BMR × activity */
CALC.bmr=(d)=>{
  d.insertAdjacentHTML("beforeend",'<div class="ins"><label>เพศ<select data-sx><option value="m">ชาย</option><option value="f">หญิง</option></select></label><label>น้ำหนัก (kg)<input type="number" value="60" data-w></label><label>ส่วนสูง (cm)<input type="number" value="170" data-h></label><label>อายุ (ปี)<input type="number" value="19" data-a></label><label>กิจกรรม<select data-f><option value="1.2">นั่งเป็นส่วนใหญ่ ×1.2</option><option value="1.375" selected>เบา (1–3 วัน/สัปดาห์) ×1.375</option><option value="1.55">ปานกลาง ×1.55</option><option value="1.725">หนัก ×1.725</option><option value="1.9">หนักมาก ×1.9</option></select></label></div><div class="out" data-o></div><p class="muted small">TDEE = BMR × ตัวแปรกิจกรรม <span class="slide">สไลด์ 31–33</span> · สูตร Harris-Benedict '+EX+'</p>');
  const O=$("[data-o]",d);
  function run(){const m=$("[data-sx]",d).value==="m",w=+$("[data-w]",d).value||0,h=+$("[data-h]",d).value||0,a=+$("[data-a]",d).value||0,f=+$("[data-f]",d).value;
    const bmr=m?66+13.7*w+5*h-6.8*a:665+9.6*w+1.8*h-4.7*a;
    O.innerHTML='<div class="ln"><span>BMR</span><span>'+Math.round(bmr)+' kcal/วัน</span></div><div class="ln"><span>× ตัวแปรกิจกรรม</span><span>× '+f+'</span></div><div class="ln"><span><b>TDEE</b></span><span class="tot">'+Math.round(bmr*f)+' kcal/วัน</span></div>';}
  d.addEventListener("input",run);d.addEventListener("change",run);run();};

/* Chargaff: give %A of dsDNA → rest */
CALC.chargaff=(d)=>{
  d.insertAdjacentHTML("beforeend",'<div class="ins"><label>%A ใน DNA สายคู่<input type="number" min="0" max="50" step="0.1" value="30" data-a></label></div><div class="out" data-o></div><p class="muted small">Chargaff: A = T, G = C และ A + G = T + C (purine = pyrimidine) <span class="slide">สไลด์ 10</span></p>');
  const A=$("[data-a]",d),O=$("[data-o]",d);
  function run(){let a=Math.min(50,Math.max(0,+A.value||0));const g=50-a,f=x=>Math.round(x*10)/10;
    O.innerHTML='<div class="ln"><span>A</span><span>'+f(a)+'%</span></div><div class="ln"><span>T (= A)</span><span>'+f(a)+'%</span></div><div class="ln"><span>G</span><span>'+f(g)+'%</span></div><div class="ln"><span>C (= G)</span><span>'+f(g)+'%</span></div><div class="ln"><span>(A+T)/(G+C)</span><span>'+(g?f(2*a/(2*g)):"∞")+'</span></div><div class="ln"><span>GC content → Tm</span><span>'+(g>a?'GC สูง → Tm สูง':'GC ต่ำ → Tm ต่ำกว่า')+'</span></div>';}
  A.oninput=run;run();};

function block(bk){const f=B[bk.k];if(!f){console.warn("unknown block",bk.k);return null;}return f(bk);}

/* ---------- Tutor ---------- */
let tutorBuilt=false,ti=0;
function buildTutor(){
  tutorBuilt=true;const L=CH.lessons||[],v=$("#tutorView");
  const done=new Set(store.get("tdone",[]));ti=Math.min(store.get("ti",0),L.length);
  v.innerHTML='<div class="tlayout"><aside class="index" aria-label="บทเรียน"></aside><div class="player" aria-live="polite"></div></div>';
  const idx=$("aside",v),pl=$(".player",v);
  function paintIdx(){idx.innerHTML=L.map((l,i)=>'<button type="button" data-i="'+i+'"'+(i===ti?' aria-current="true"':'')+'><span class="dot'+(done.has(i)?' done':'')+'">'+(done.has(i)?'✓':i+1)+'</span><span class="ti">'+esc(l.t)+(l.star?' ⭐':'')+'</span></button>').join("");}
  function draw(){
    store.set("ti",ti);paintIdx();
    if(ti>=L.length){pl.innerHTML='<div class="pbody"><div class="done-card"><h3>จบบทเรียนแล้ว 🎉</h3><p>ทำครบ '+done.size+' / '+L.length+' บทเรียน ลองทำข้อสอบจับเวลา หรือโหมดกริ๊งต่อเลย</p><div class="row"><button class="btn pri" data-go="exam">ไปสอบ →</button><button class="btn" data-i0>เริ่มบทเรียนใหม่</button></div></div></div>';return;}
    const l=L[ti];
    let h='<div class="phead"><span class="k">บทเรียน '+(ti+1)+' / '+L.length+(l.s?' · สไลด์ '+esc(l.s)+' · '+esc(CH.src):'')+'</span><h3>'+esc(l.t)+'</h3><div class="pbar"><i style="width:'+((ti+1)/L.length*100)+'%"></i></div></div><div class="pbody">';
    h+='<div class="bubble"><ul>'+l.pts.map(p=>'<li>'+rt(p)+'</li>').join("")+'</ul></div>';
    if(l.star)h+='<div class="starbox"><b>⭐ แนวข้อสอบ</b> '+rt(l.star)+'</div>';
    if(l.ana)h+='<div class="anabox"><b>🔁 เปรียบเทียบ</b> '+rt(l.ana)+'</div>';
    if(l.q){const ord=shuffle(l.q.o.map((_,j)=>j));h+='<div class="mcq"><p class="qtxt">เช็กความเข้าใจ: '+rt(l.q.q)+'</p><div class="opts">'+ord.map((j,k)=>'<button type="button" data-j="'+j+'"><span class="L">'+LET[k]+'</span><span>'+rt(l.q.o[j])+'</span></button>').join("")+'</div><div class="fbw"></div></div>';}
    h+='</div><div class="pfoot"><button class="btn" data-mv="-1"'+(ti===0?' disabled':'')+'>← ก่อนหน้า</button><button class="btn pri" data-mv="1">'+(ti===L.length-1?'จบบทเรียน ✓':'ถัดไป →')+'</button></div>';
    pl.innerHTML=h;
    /* นึกทีละจุดก่อน แล้วค่อยเห็นแนวข้อสอบกับคำถาม ปิดท้ายด้วยเล่ากลับ */
    const free=done.has(ti),late=[".starbox",".anabox",".mcq"].map(k=>$(k,pl)).filter(Boolean),nb=$('[data-mv="1"]',pl);late.forEach(e=>e.classList.add("rcs-pt"));nb.disabled=!free;
    const mq=$(".mcq .opts",pl);if(mq){const u=document.createElement("button");u.type="button";u.dataset.j="-1";u.style.borderStyle="dashed";u.innerHTML='<span class="L">?</span><span>ไม่แน่ใจ ขอดูเฉลย</span>';mq.appendChild(u);}
    RCS.points($$(".bubble li",pl),{key:ID+ti,free,c:ID,s:l.s,done(){late.forEach(e=>e.classList.remove("rcs-pt"));if(!l.q){nb.disabled=false;tellT(l);}}});
  }
  function tellT(l){if($("[data-tl]",pl))return;const w=document.createElement("div");w.className="rcs";w.dataset.tl="1";$(".pbody",pl).appendChild(w);RC.tell(w,{t:l.t,pts:l.pts.map(rt),c:ID,s:l.s});const ta=w.querySelector("textarea");ta&&ta.addEventListener("focus",()=>$(".bubble",pl).classList.add("rcs-pt"),{once:true});const cb=w.querySelector("[data-c]");cb&&cb.addEventListener("click",()=>$(".bubble",pl).classList.remove("rcs-pt"));}
  idx.addEventListener("click",e=>{const b=e.target.closest("[data-i]");if(b){ti=+b.dataset.i;draw();pl.scrollIntoView&&pl.scrollIntoView({block:"start",behavior:"smooth"});}});
  pl.addEventListener("click",e=>{
    const g=e.target.closest("[data-go]");if(g){setMode(g.dataset.go);return;}
    if(e.target.closest("[data-i0]")){ti=0;draw();return;}
    const j=e.target.closest("[data-j]");
    if(j&&!j.disabled){const q=L[ti].q,ok=+j.dataset.j===q.a;$$("[data-j]",pl).forEach(x=>{x.disabled=true;if(+x.dataset.j===q.a)x.classList.add("ok");});if(!ok)j.classList.add("ng");{const p=+j.dataset.j;RC.put({q:q.q,o:[q.o[q.a],...q.o.filter((_,z)=>z!==q.a)],e:q.e||"",c:ID,s:L[ti].s},ok?"ok":p<0?"skip":"no");if(ok)RC.xp(2);$('[data-mv="1"]',pl).disabled=false;setTimeout(()=>tellT(L[ti]));}
      $(".fbw",pl).innerHTML='<p class="fb '+(ok?"ok":"ng")+'">'+(ok?"ถูกต้อง · ":"ยังไม่ใช่ · ")+rt(q.e||"")+'</p>';done.add(ti);store.set("tdone",[...done]);paintIdx();return;}
    const m=e.target.closest("[data-mv]");if(m){const d=+m.dataset.mv;if(d>0){done.add(ti);store.set("tdone",[...done]);}ti=Math.max(0,ti+d);draw();scrollTo({top:0,behavior:"instant"});}
  });
  draw();
}

/* ---------- Exam ---------- */
function mountExam(){
  if(!window.XK||!window.BANK)return;
  const bank=window.BANK.map(r=>{const o=r[3].slice(),fx=r[6]!=null;return {sec:r[0],t:r[1],q:r[2],o,a:fx?r[6]:0,e:r[4],s:r[5]?("สไลด์ "+r[5]):"",fixed:fx};});
  XK.mount({host:"#examView",id:ID,title:CH.title,bank,accent:CH.accent,src:CH.src,hide:[".tabs",".hero",".foot"]});
}

/* ---------- boot ---------- */
const hash=location.hash.slice(1);
let t0=topics.findIndex(t=>t.id===store.get("topic",""));
if(/^t-/.test(hash)){const k=topics.findIndex(t=>t.id===hash.slice(2));if(k>=0)t0=k;}
openTopic(Math.max(0,t0),true);
mountExam();
const m0=store.get("mode","lab");setMode(["lab","tutor","exam"].includes(m0)?m0:"lab",true);
window.BFK={setMode,openTopic};
})();
