/* recall-step-1 · ต่อ recall-1.js เข้ากับหน้าเรียนทุกแบบ (ต้นฉบับ: src/recall · คัดลอกลงแอปด้วย src/recall/apply.py)
   RCS.step(o)     ทายก่อนเปิดขั้นของแอนิเมชัน + เล่นอัตโนมัติที่รอคำตอบ + เล่ากลับตอนจบ
   RCS.predict()   ทายก่อนเลื่อน/กดลองเอง   ·  RCS.tapq() แตะภาพให้ตรงคำอธิบาย  ·  RCS.points() อ่านทีละจุด คำสำคัญซ่อนไว้
   RCS.gate()      ด่านท้ายหัวข้อจากคลังข้อสอบ  ·  RCS.view() ใส่ทุกอย่างให้หัวข้อหนึ่งของหน้า Explore */
(function(){
"use strict";
const RC=window.RC;if(!RC)return;
const cid=()=>window.RC_CH||(window.CH&&window.CH.id)||"",F=(k,c)=>(((window.RQ||{})[k]||{})[c||cid()])||{};
const mk=(cls)=>{const d=document.createElement("div");d.className=cls;return d;};
function css(){RC.css();if(document.getElementById("rcs-css"))return;const s=document.createElement("style");s.id="rcs-css";s.textContent=`
.rcs{--a:var(--rcs,var(--anm,var(--xa,var(--ana,#1E2A5A))));border:1.5px solid color-mix(in srgb,var(--a) 38%,#fff);border-radius:14px;padding:12px 14px;margin:10px 0;background:color-mix(in srgb,var(--a) 5%,#fff);scroll-margin:12px}
.rcs[hidden]{display:none!important}.rcs .rc-b button[hidden]{display:none}
.rcs-r{display:block;font-weight:700;margin-bottom:4px}.rcs-r.y{color:var(--ok,#1E7F4F)}.rcs-r.n{color:var(--bad,#B3352E)}
.rcs-off{display:none!important}.rcs-lock{opacity:.38;pointer-events:none;filter:saturate(.4)}
.rcs-pt{display:none!important}
@media (min-width:700px){.rcs .rc-o{grid-template-columns:1fr 1fr}}`;document.head.appendChild(s);}
const see=e=>setTimeout(()=>e.scrollIntoView({block:"nearest",behavior:"smooth"}),30);
const acc=(b,o)=>{if(o.accent)b.style.setProperty("--rcs",o.accent);return b;};

/* o={root,cap,hide:[],n,cur(),go(i,anim),ask,caps,t,c,s,ms,playing(on)} */
function step(o){css();const Q=o.ask||{},got={0:1};let auto=false,tm=null,wait=false,told=false;
  const box=acc(mk("rcs"),o),tb=acc(mk("rcs"),o);box.hidden=tb.hidden=true;o.cap.after(box);(o.end||o.root).appendChild(tb);
  const close=()=>{wait=false;box.hidden=true;box.innerHTML="";o.cap.classList.remove("rcs-off");};
  const setAuto=v=>{auto=v;clearTimeout(tm);o.playing&&o.playing(v);};
  const tick=()=>{clearTimeout(tm);if(!auto)return;if(o.cur()>=o.n-1){setAuto(false);return;}tm=setTimeout(()=>{if(!o.root.isConnected||!o.root.getClientRects().length){setAuto(false);return;}adv();},o.ms||3400);};
  const paint=(i,anim,res)=>{o.go(i,anim);if(res)o.cap.insertAdjacentHTML("afterbegin",res);if(i>=o.n-1)tellB();};
  function adv(){const i=o.cur()+1;if(i>=o.n){setAuto(false);return;}const x=Q[i];
    if(!x||got[i]){paint(i,true);if(!got[i]){got[i]=1;RC.cloze(o.cap);}tick();return;}
    wait=true;clearTimeout(tm);box.hidden=false;o.cap.classList.add("rcs-off");
    RC.ask(box,{q:x[0],o:x[1],e:o.caps[i],c:o.c||cid(),s:o.s||""},{k:"ทายก่อน · ขั้น "+(i+1),quick:1},r=>setTimeout(()=>{if(!wait)return;got[i]=1;close();paint(i,true,`<span class="rcs-r ${r==="ok"?"y":"n"}">${r==="ok"?"ถูกต้อง · ":"คำตอบคือ "}${x[1][0]}</span>`);tick();},r==="ok"?350:900));see(box);}
  const P=(o.caps||[]).filter(x=>RC.strip(x).trim());
  function tellB(){if(told||P.length<3||!tb.hidden)return;tb.hidden=false;tb.innerHTML=`<div class="rc"><span class="rc-k">ปิดภาพแล้วเล่ากลับ</span><p class="rc-h">ดูจบแล้ว ลองเล่าเรื่องนี้ใหม่ด้วยคำของตัวเอง จะรู้ทันทีว่าขาดตรงไหน</p><div class="rc-b"><button type="button" class="pri">เล่ากลับ</button></div></div>`;
    tb.querySelector("button").onclick=()=>{setAuto(false);const H=[o.cap].concat(o.hide||[]).filter(Boolean);H.forEach(e=>e.classList.add("rcs-off"));
      RC.tell(tb,{t:RC.strip(o.t||""),pts:P,c:o.c||cid(),s:o.s||""},()=>{told=true;H.forEach(e=>e.classList.remove("rcs-off"));});};}
  return {next(){if(wait){see(box);return;}setAuto(false);adv();},prev(){close();setAuto(false);paint(Math.max(0,o.cur()-1),false);},
    reset(){close();for(const k in got)if(k!=="0")delete got[k];setAuto(false);paint(0,false);},
    jump(j){if(wait&&j>o.cur()){see(box);return;}if(j<=o.cur()){close();setAuto(false);paint(j,false);return;}setAuto(false);for(let k=o.cur()+1;k<=j;k++)if(!got[k]){adv();return;}paint(j,false);},
    play(){if(wait){see(box);return;}if(auto){setAuto(false);return;}setAuto(true);if(o.cur()>=o.n-1){paint(0,false);tick();}else adv();},
    get auto(){return auto;},stop(){setAuto(false);}};}

/* ทายก่อนแตะแถบเลื่อนหรือปุ่มลองเอง */
function predict(before,lock,x,o){if(!x)return;css();o=o||{};const b=acc(mk("rcs"),o);before.parentNode.insertBefore(b,before);lock=[].concat(lock).filter(Boolean);lock.forEach(e=>{e.classList.add("rcs-lock");e.inert=true;});
  RC.ask(b,{q:x[0],o:x[1],e:x[2]||"",c:o.c||cid()},{k:"ทายก่อนลองเอง",next:"ลองเองได้เลย"},()=>{lock.forEach(e=>{e.classList.remove("rcs-lock");e.inert=false;});b.remove();});
  b.querySelectorAll("[data-i]").forEach(z=>z.addEventListener("click",()=>lock.forEach(e=>{e.classList.remove("rcs-lock");e.inert=false;})));}

const maskOf=(name,html)=>{let t=RC.strip(html);(RC.strip(name).match(/[A-Za-z0-9][A-Za-z0-9\-₀-₉]{1,}|[α-ω][₀-₉0-9]?|[ก-๙]{4,}/g)||[]).forEach(w=>{t=t.replace(new RegExp(w.replace(/[-\/\\^$*+?.()|[\]{}]/g,"\\$&"),"gi"),"____");});return t.replace(/^[\s_]*([=→·:]\s*)?/,"");};
/* items=[{el,n,c}] แตะชิ้นในภาพให้ตรงคำอธิบาย · on(false) คืนการแตะปกติ */
function tapq(host,items,o){css();o=o||{};const b=acc(mk("rcs"),o);host.appendChild(b);let ord=[],k=0,ok=0,on=false,busy=false;
  const idle=h=>{on=false;o.mode&&o.mode(false);b.innerHTML=`<div class="rc"><span class="rc-k">ทดสอบตัวเอง</span>${h||'<p class="rc-h">แตะดูครบแล้ว ลองปิดคำอธิบาย แล้วแตะชิ้นในภาพให้ตรง</p>'}<div class="rc-b"><button type="button" class="pri">${h?"ทดสอบอีกรอบ":"เริ่มทดสอบ"}</button></div></div>`;b.querySelector("button").onclick=()=>{on=true;o.mode&&o.mode(true);ord=RC.shuffle(items).slice(0,8);k=0;ok=0;ask();};};
  const ask=()=>{if(k>=ord.length){idle(`<p class="rc-q">ตรง ${ok}/${ord.length} ข้อ</p>`);return;}
    b.innerHTML=`<div class="rc"><span class="rc-k">ข้อ ${k+1}/${ord.length} · แตะชิ้นที่ตรงในภาพ</span><p class="rc-q">${maskOf(ord[k].n,ord[k].c)}</p><div class="rc-b"><button type="button" class="un" data-u>ไม่แน่ใจ ขอดูเฉลย</button><button type="button" data-x>เลิกทดสอบ</button></div></div>`;
    b.querySelector("[data-u]").onclick=()=>ans(null);b.querySelector("[data-x]").onclick=()=>idle();};
  const ans=it=>{if(busy)return;busy=true;const t=ord[k],hit=!!it&&(it===t||maskOf(it.n,it.c)===maskOf(t.n,t.c));if(hit){ok++;RC.xp(1);}
    RC.put({q:"คำอธิบายนี้คืออะไร: "+maskOf(t.n,t.c),a:`<b>${t.n}</b> · ${t.c}`,c:o.c||cid()},hit?"ok":it?"no":"skip");
    b.innerHTML=`<div class="rc"><span class="rc-v ${hit?"y":"n"}">${hit?"ถูกต้อง":"คำตอบคือ "+t.n}</span><div>${t.c}</div><div class="rc-b"><button type="button" class="pri">${k<ord.length-1?"ข้อต่อไป →":"ดูผล →"}</button></div></div>`;b.querySelector("button").onclick=()=>{k++;busy=false;ask();};};
  idle();return {get on(){return on;},hit:el=>{const it=items.find(x=>x.el===el);if(on&&it&&!busy)ans(it);}};}

/* จุดเนื้อหา: เห็นทีละจุด คำหนาซ่อนไว้ · key จำตำแหน่งไว้ถ้าหน้าถูกวาดใหม่ */
const POS={};
function points(els,o){css();els=[...els];let i=o.free?els.length:(POS[o.key]||0);const src=els.map(e=>e.innerHTML),box=mk("rc");box.style.margin="10px 0";if(!els.length){o.done&&o.done();return;}
  const at=()=>els[Math.min(i,els.length-1)];
  const btn=h=>{box.innerHTML=`<p class="rc-h">จุดที่ ${Math.min(i+1,els.length)}/${els.length} · นึกคำที่ซ่อนไว้ก่อน แล้วค่อยเปิด</p><div class="rc-b">${h}</div>`;};
  const fwd=r=>{if(r)RC.put({q:RC.strip(src[i].replace(/<b>[\s\S]*?<\/b>/g,"____")),a:src[i],c:o.c||cid(),s:o.s||""},r);i++;POS[o.key]=i;draw(true);};
  function draw(mv){els.forEach((e,k)=>e.classList.toggle("rcs-pt",k>i));if(i>=els.length){box.remove();o.done&&o.done();return;}
    const e=at();e.after(box);if(e.tagName==="LI"){e.appendChild(box);}const nc=RC.cloze(e);
    if(!nc){btn(`<button type="button" class="pri">${i<els.length-1?"จุดต่อไป":"อ่านครบแล้ว"}</button>`);box.querySelector("button").onclick=()=>fwd();}
    else{const grade=()=>{btn(`<button type="button" class="pri" data-r="ok">นึกออก</button><button type="button" data-r="no">ยังนึกไม่ออก</button>`);box.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>fwd(b.dataset.r));};
      btn(`<button type="button" class="pri">เปิดคำที่ซ่อน</button>`);box.querySelector("button").onclick=()=>{RC.openAll(e);grade();};
      const me=i;e.addEventListener("rcz",()=>{if(me===i&&!e.querySelector(".rcz:not(.open)"))grade();});}
    if(mv)see(e);}
  if(i>=els.length){o.done&&o.done();return;}draw(false);}

const bank=()=>(window.XK_BANK||(window.BANK||[]).map(r=>({sec:r[0],q:r[2],o:r[3],a:r[6]==null?0:r[6],e:r[4],s:r[5]?"สไลด์ "+r[5]:"",fixed:r[6]!=null}))).filter(q=>q.o&&q.a===0&&!q.fixed);
/* ด่านท้ายหัวข้อ: 2 ข้อของหัวข้อนี้ + 1 ข้อจากหัวข้อก่อน */
function gate(host,secs,prev,o){css();o=o||{};const g=acc(mk("rcs gate"),o);g.dataset.gate="1";host.appendChild(g);
  const pick=S=>RC.shuffle(bank().filter(q=>[].concat(S||[]).includes(q.sec)));
  const run=()=>{const pv=pick(prev).slice(0,1),L=pick(secs).slice(0,pv.length?2:3).concat(pv.map(q=>Object.assign({_p:1},q)));let i=0,ok=0;if(L.length<(pv.length?2:1)){g.remove();return;}
    const nx=()=>{if(i>=L.length){g.dataset.done="1";g.innerHTML=`<div class="rc"><span class="rc-k">ด่านท้ายหัวข้อ</span><p class="rc-q">ผ่าน ${ok}/${L.length} ข้อ</p><div class="rc-b"><button type="button">ลองอีกชุด</button></div></div>`;g.querySelector("button").onclick=run;return;}
      const q=L[i];RC.ask(g,{q:q.q,o:q.o,e:q.e,s:q.s,c:o.c||cid()},{k:`ด่านท้ายหัวข้อ ${i+1}/${L.length}${q._p?" · ย้อนถามเรื่องก่อนหน้า":""}`,hold:1,next:i<L.length-1?"ข้อต่อไป →":"ดูผล →"},r=>{if(r==="ok")ok++;i++;nx();});};nx();};
  run();return g;}
/* ปุ่มไปหัวข้อถัดไป: เตือนหนึ่งครั้งถ้ายังไม่ทำด่าน */
document.addEventListener("click",e=>{const b=e.target.closest(".pgnav a.pri,.pager .btn.pri");if(!b)return;const g=[...document.querySelectorAll("[data-gate]")].find(x=>x.getClientRects().length);if(!g||g.dataset.done||g.dataset.w)return;g.dataset.w="1";e.preventDefault();e.stopPropagation();g.scrollIntoView({block:"center",behavior:"smooth"});b.innerHTML="ข้ามด่านนี้ →";},true);

/* หน้า Explore แบบ LABS: ซ่อนคำสำคัญในสรุป/ข้อควรรู้ + ปุ่มลืม + ด่าน */
function forget(v,c){v.querySelectorAll("table.rt").forEach(t=>{const H=[...t.querySelectorAll("thead th")].map(x=>x.textContent);t.querySelectorAll("tbody tr").forEach(r=>{const n=r.querySelector("th,td");[...r.children].slice(1).forEach((td,k)=>{const b=td.querySelector(".rv");if(!b||td.querySelector(".rcs-f"))return;const f=document.createElement("button");f.type="button";f.className="rcs-f";f.textContent="ลืม";f.style.cssText="font:inherit;font-size:12.5px;min-height:30px;margin-top:4px;padding:2px 10px;border-radius:999px;border:1px solid var(--line,#DCE1EA);background:#fff;color:var(--muted,#5B6577);cursor:pointer";f.hidden=true;
    f.onclick=e=>{e.stopPropagation();f.disabled=true;f.textContent="จะถามอีกพรุ่งนี้";RC.put({q:`${n.textContent} · ${H[k+1]||""} คืออะไร`,a:(b.querySelector(".a")||b).innerHTML,c},"no");};td.appendChild(f);
    new MutationObserver(()=>{f.hidden=b.getAttribute("aria-expanded")!=="true";}).observe(b,{attributes:true,attributeFilter:["aria-expanded"]});});});});}
function view(v,o){css();const c=o.c||cid();
  v.querySelectorAll(".sumcard .pts").forEach(u=>{let n=0;u.querySelectorAll("li").forEach(l=>n+=RC.cloze(l));if(n){const p=document.createElement("p");p.className="small muted";p.style.margin="0 0 6px";p.textContent="นึกคำที่ซ่อนก่อน แล้วแตะเพื่อเปิด";u.before(p);}});
  v.querySelectorAll(".warnbox").forEach(w=>{w.querySelectorAll("b").forEach((b,k)=>{if(!k)b.classList.add("h");});RC.cloze(w);});
  forget(v,c);const i=(o.labs||[]).findIndex(l=>l.id===o.id),L=i<0?null:o.labs[i];if(!L||L.kt||L.cx||["kt","conn","must"].includes(L.id))return;
  const G=F("gate",c),sec=l=>G[l.id]||[l.t],prev=o.labs.slice(0,i).flatMap(sec);gate(v,sec(L),prev,{c,accent:o.accent});}
window.RCS={step,predict,tapq,points,gate,view,forget,F,cid,css,mask:maskOf};
})();
