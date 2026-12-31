/* round-end-1 · หน้าจบรอบ เล่าทีละขั้น: คะแนน → XP → วันเรียนติดกัน → ข้อที่จะกลับมาถาม
   ต้นฉบับ: src/round/ · ใช้กับ สอบ ทบทวน และ Boss
   const b=RE.now()                        จำ XP ก่อนเริ่มนับรอบ
   RE.show(host,{label,ok,n,note,before:b,back,accent,dark,flat,extra:[[ชื่อแถว,ค่า]]})
   แตะที่การ์ดเพื่อข้ามภาพเคลื่อนไหว · เครื่องที่ตั้งลดการเคลื่อนไหวจะเห็นผลสุดท้ายทันที */
(function(){
"use strict";
const now=()=>{try{const f=window.parent.__xpNow;return f?f():null}catch(e){return null}};
const CSS=`.re{--a:#3B5BB5;--k:#1B2535;--m:#5A667A;--l:#DCE3EE;--t:#E9EEF6;--b:#fff;background:var(--b);color:var(--k);border-radius:20px;box-shadow:0 0 0 1px var(--l);padding:6px 20px;text-align:left;font-size:16px;line-height:1.5;cursor:pointer}
.re.fin{cursor:auto}.re.dk{--k:#F4F1FF;--m:#C3C9E8;--l:rgba(255,255,255,.16);--t:rgba(255,255,255,.16);--b:rgba(255,255,255,.05);--a:#FFCF4A}
.re-r{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 14px;align-items:baseline;padding:14px 0;border-top:1px solid var(--l);opacity:0;transform:translateY(14px);transition:opacity .35s,transform .45s cubic-bezier(.22,1,.36,1)}
.re-r:first-child{border-top:0}.re-r.on{opacity:1;transform:none}
.re-r span{color:var(--m)}.re-r b{font-weight:700;font-size:20px;font-variant-numeric:tabular-nums;text-align:right}
.re-r.re-big b{font-size:34px;line-height:1.15}.re-r p{grid-column:1/-1;margin:0;color:var(--m);font-size:15px}
.re-bar{grid-column:1/-1;height:8px;border-radius:8px;background:var(--t);overflow:hidden}.re-bar i{display:block;height:100%;width:0;border-radius:8px;background:var(--a);transition:width .7s cubic-bezier(.22,1,.36,1)}
.re-d{grid-column:1/-1;display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-top:4px;text-align:center;font-size:13px;color:var(--m)}
.re-d i{display:grid;place-items:center;width:28px;height:28px;margin:0 auto 2px;border-radius:50%;background:var(--t);font-style:normal;color:#fff}
.re-d i svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}.re.dk .re-d i{color:#1B2233}
.re-d i.y{background:var(--a)}.re-d i.t{transform:scale(0);transition:transform .5s cubic-bezier(.34,1.7,.5,1) .15s}.re-r.on .re-d i.t{transform:none}
.re.flat{padding:0;border-radius:0;box-shadow:none;background:none}.re.flat .re-r:first-child{padding-top:0}
.re.now *{transition:none!important}`;
function css(){if(document.getElementById("reCss"))return;const s=document.createElement("style");s.id="reCss";s.textContent=CSS;document.head.appendChild(s);}
const CK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',DN=["อา","จ","อ","พ","พฤ","ศ","ส"];
function week(days){const has=new Set(days);let h="";for(let i=6;i>=0;i--){const x=new Date();x.setDate(x.getDate()-i);const y=has.has(x.getFullYear()+"-"+(x.getMonth()+1)+"-"+x.getDate());h+=`<div><i class="${y?"y":""}${i?"":" t"}">${y?CK:""}</i>${DN[x.getDay()]}</div>`;}return `<div class="re-d" aria-hidden="true">${h}</div>`;}
function show(host,o){css();
  const A=now(),B=o.before,gain=A&&B?Math.max(0,A.xp-B.xp):0,p=o.n?Math.round(o.ok/o.n*100):0,S=[];
  /* แต่ละขั้น = [html, เวลาที่ใช้, เล่น(แถว), จบ(แถว)] */
  const num=(to,f)=>({run:r=>{const e=r.querySelector("[data-n]"),t0=performance.now();(function k(t){if(done)return;const q=Math.min(1,Math.max(0,(t-t0)/600));e.textContent=f(Math.round(to*(1-Math.pow(1-q,3))));if(q<1)requestAnimationFrame(k)})(t0)},end:r=>{r.querySelector("[data-n]").textContent=f(to)}});
  const w=(r,v)=>{r.querySelector(".re-bar i").style.width=v+"%"};
  const s1=num(o.ok,v=>v+"/"+o.n);
  S.push([`<div class="re-r re-big"><span>${o.label||"ตอบถูก"}</span><b data-n>${o.ok}/${o.n}</b><div class="re-bar"><i></i></div>${o.note?`<p>${o.note}</p>`:""}</div>`,850,r=>{s1.run(r);w(r,p)},r=>{s1.end(r);w(r,p)}]);
  (o.extra||[]).forEach(([l,v])=>S.push([`<div class="re-r"><span>${l}</span><b>${v}</b></div>`,400]));
  if(gain){const fr=g=>(g.xp-g.lo)/(g.hi-g.lo)*100,s2=num(gain,v=>"+"+v+" XP"),up=A.lv>B.lv;
    S.push([`<div class="re-r"><span>รอบนี้ได้</span><b data-n>+${gain} XP</b><div class="re-bar"><i style="width:${fr(B)}%"></i></div><p>เลเวล ${A.lv} อีก ${A.hi-A.xp} XP ถึงเลเวล ${A.lv+1}</p></div>`,up?1500:850,
      r=>{s2.run(r);if(!up){w(r,fr(A));return}w(r,100);setTimeout(()=>{if(done)return;const i=r.querySelector(".re-bar i");i.style.transition="none";w(r,0);void i.offsetWidth;i.style.transition="";w(r,fr(A))},750)},r=>{s2.end(r);w(r,fr(A))}]);}
  if(A&&A.days)S.push([`<div class="re-r"><span>เรียนติดกัน</span><b>${A.st} วัน</b>${week(A.days)}</div>`,650]);
  if(o.back!=null)S.push([`<div class="re-r"><span>ข้อที่จะกลับมาถาม</span><b>${o.back} ข้อ</b><p>${o.back?"รอในหน้าทบทวนวันนี้ เริ่มถามพรุ่งนี้":"รอบนี้ไม่มีข้อที่พลาด"}</p></div>`,400]);
  const d=document.createElement("div");d.className="re"+(o.dark?" dk":"")+(o.flat?" flat":"");if(o.accent)d.style.setProperty("--a",o.accent);d.innerHTML=S.map(x=>x[0]).join("");host.innerHTML="";host.appendChild(d);
  let done=false;const R=[...d.children],T=[];
  const fin=skip=>{if(done)return;done=true;T.forEach(clearTimeout);if(skip)d.classList.add("now");d.classList.add("fin");R.forEach((r,i)=>{r.classList.add("on");S[i][3]&&S[i][3](r)});
    if(d.isConnected)try{window.parent.__xpRefresh&&window.parent.__xpRefresh()}catch(e){}};
  if(matchMedia("(prefers-reduced-motion: reduce)").matches){fin(true);return d;}
  let t=120;S.forEach((x,i)=>{T.push(setTimeout(()=>{R[i].classList.add("on");x[2]&&x[2](R[i])},t));t+=x[1]});T.push(setTimeout(()=>fin(false),t+200));
  d.addEventListener("click",()=>fin(true));
  return d;}
window.RE={now,show};
})();
