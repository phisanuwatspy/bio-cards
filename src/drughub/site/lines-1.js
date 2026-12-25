/* lines-1 · แสดงข้อความที่คั่นด้วยจุดกลางให้อ่านง่าย ใช้ไฟล์เดียวกันทั้ง 8 วิชา · ต้นฉบับ: src/plus/ (ติดตั้งด้วย src/plus/lines.py)
   ข้อเท็จจริงหลายข้อ = บรรทัดละข้อ, คำสั้น ๆ = จุลภาค, สูตร = เครื่องหมายคูณ
   แก้เฉพาะตอนแสดงผล ข้อมูลและ key ที่เก็บคะแนนไม่เปลี่ยน */
(function(){
"use strict";
const css=document.createElement("style");
css.textContent=".ln-i{display:block;position:relative;padding-left:.95em;text-align:start}.ln-i+.ln-i{margin-top:.22em}.ln-i::before{content:\"\";position:absolute;left:.12em;top:.66em;width:.34em;height:.34em;border-radius:50%;background:currentColor;opacity:.42}";
(document.head||document.documentElement).appendChild(css);
const REL=/[=→←↔:≠≈<>↑↓]/,HEAD=/^[^\wก-๙]*(บท(ที่)?\s*[\d–-]+|Explore|Tutor|Mind map|Exam|Sim|Boss|ผลสอบ|ประวัติการสอบ|เรียนต่อ|เริ่มที่นี่|บทถัดไป|ขั้น(ที่)?\s*\d+|ข้อควรรู้|ข้อเสริม|ข้อมูลเสริม)$/;
const META=/^(บทเรียน|จุดที่|หัวข้อ|ข้อ|ข้อที่|หน้า|ขั้น|ขั้นที่|ฉาก)\s*\d+\s*(\/|·|จาก)/;
const SHORT="button,a,label,summary,option,h1,h2,h3,h4,h5,nav,th,title,svg,[role=tab],[role=button],[data-ln=short]";
const DOT=/·/;
const inl=e=>{if(e.nodeType!==1)return true;if(e.namespaceURI==="http://www.w3.org/2000/svg")return e.localName==="tspan";const d=getComputedStyle(e).display;return d.startsWith("inline")||d==="contents"||d==="ruby";};
function home(n){let e=n.parentElement;while(e&&e.parentElement&&inl(e))e=e.parentElement;return e;}
/* ข้อความต่อเนื่องในบล็อกเดียวกัน แยกช่วงเมื่อเจอบล็อกซ้อนหรือ <br> */
function runs(b){const out=[];let cur=[];const flush=()=>{if(cur.length)out.push(cur);cur=[];};
  (function walk(p){for(const c of p.childNodes){if(c.nodeType===3)cur.push(c);else if(c.nodeType===1){if(/^(BR|SCRIPT|STYLE|TEXTAREA)$/.test(c.tagName)||!inl(c))flush();else walk(c);}}})(b);
  flush();return out;}
/* จุดที่อยู่ริมตัวหนา/ตัวเอน ย้ายออกมาข้างนอกก่อน ("<b>หัวข้อ · </b>ข้อความ") */
function hoist(b){const w=document.createTreeWalker(b,4),l=[];let n;while(n=w.nextNode())if(DOT.test(n.data)&&ok(n)&&home(n)===b)l.push(n);
  l.forEach(n=>{let m,p=n.parentNode;
    if(p!==b&&n===p.lastChild&&(m=/^([\s\S]*\S)\s+·\s*$/.exec(n.data))){while(p.parentNode!==b&&p===p.parentNode.lastChild)p=p.parentNode;n.data=m[1];p.after(" · ");}
    p=n.parentNode;
    if(p!==b&&n===p.firstChild&&(m=/^\s*·\s+(\S[\s\S]*)$/.exec(n.data))){while(p.parentNode!==b&&p===p.parentNode.firstChild)p=p.parentNode;n.data=m[1];p.before(" · ");}});}
function fix(b){
  if(b.namespaceURI!=="http://www.w3.org/2000/svg"&&!/flex|grid/.test(getComputedStyle(b).display))hoist(b);
  const st=b.namespaceURI==="http://www.w3.org/2000/svg"||b.localName==="title"?null:getComputedStyle(b),flex=st&&/flex|grid/.test(st.display);
  const rs=flex?[...b.childNodes].flatMap(c=>c.nodeType===3?[[c]]:c.nodeType===1&&inl(c)&&!/^(SCRIPT|STYLE|TEXTAREA|BR)$/.test(c.tagName)?runs(c):[]):runs(b);
  rs.forEach(r=>{if(r.some(n=>DOT.test(n.data)))run(b,st,flex,r);});}
function run(b,st,flex,ns){
  /* สูตร: จุดที่เป็นเครื่องหมายคูณ */
  ns.forEach(n=>{const t=n.data.replace(/ · (?=(ln|log)\s*[([])/g," × ").replace(/D · A · ΔC/g,"D × A × ΔC");if(t!==n.data)n.data=t;});
  const s=ns.map(n=>n.data).join(""),at=[];let dep=0,off=[],o=0;ns.forEach(n=>{off.push(o);o+=n.data.length;});
  for(let i=0;i<s.length;i++){const c=s[i];if(c==="("||c==="[")dep++;else if((c===")"||c==="]")&&dep)dep--;
    else if(c==="·"){const l=i===0||/\s/.test(s[i-1]),r=i===s.length-1||/\s/.test(s[i+1]);if((l||r)&&s[i-1]!=="·"&&s[i+1]!=="·")at.push({i,dep});}}
  if(!at.length)return;
  at.forEach(d=>{let k=ns.length-1;while(off[k]>d.i)k--;d.n=ns[k];d.p=d.i-off[k];d.lead=!s.slice(0,d.i).trim();d.tail=!s.slice(d.i+1).trim();});
  const mid=at.filter(d=>!d.lead&&!d.tail);
  /* แยกบรรทัดได้ไหม */
  let top=null,cut=[];
  if(st&&!flex&&!b.closest(SHORT)&&!(parseFloat(st.fontSize)<=13&&parseFloat(st.fontSize)>1)&&st.whiteSpace!=="nowrap"){
    const z=mid.filter(d=>!d.dep&&!(d===mid[0]&&HEAD.test(s.slice(0,d.i).trim())));
    if(z.length){top=z[0].n.parentNode;while(!z.every(d=>top.contains(d.n)))top=top.parentNode;
      cut=z.filter(d=>d.n.parentNode===top);
      if(cut.length){const sg=[];let p=0;cut.forEach(d=>{sg.push(s.slice(p,d.i).trim());p=d.i+1;});sg.push(s.slice(p).trim());
        const rel=sg.filter(x=>REL.test(x)).length,rest=sg.slice(1),avg=rest.reduce((a,x)=>a+x.length,0)/rest.length,all=s.trim().length;
        const ok=(rel>=2&&all>24)||(all>44&&avg>=17)||(sg.some(x=>/[,;]/.test(x))&&all>34);
        /* คำสั้น ๆ ท้ายรายการอยู่บรรทัดเดียวกับข้อก่อนหน้า ("ortho, meta, para") */
        if(ok)cut=cut.filter((d,i)=>{const x=rest[i];return x.length>16||REL.test(x)||/:/.test(x);});
        if(!ok||META.test(s.trim())||top.closest(SHORT))cut=[];}}}
  const semi=/, /.test(s.replace(/\([^)]*\)/g,"")),first=mid[0];
  /* จุดที่ไม่ได้ใช้แยกบรรทัด แก้จากท้ายไปหน้าเพื่อให้ตำแหน่งไม่เลื่อน */
  at.filter(d=>!cut.includes(d)).reverse().forEach(d=>{const t=d.n.data,a=t.slice(0,d.p),z=t.slice(d.p+1);let m;
    if(d.lead||d.tail)m="";
    else{const h=s.slice(0,d.i).trim();
      m=d===first&&/^\d{1,2}$/.test(h)&&/^\s*[A-Za-zก-๙]/.test(s.slice(d.i+1))?".":d===first&&HEAD.test(h)?":":/[:,;]$/.test(h)?"":!d.dep&&semi?";":",";}
    d.n.data=(d.lead?a:a.replace(/\s+$/,""))+m+(d.lead&&!a?z.replace(/^\s+/,""):z);
    /* จุดอยู่ต้นข้อความของตัวถัดไป: ตัดช่องว่างท้ายตัวก่อนหน้า ไม่ให้เหลือ "คำ ," */
    if(m&&!a.trim()){const k=ns.indexOf(d.n);if(k>0)ns[k-1].data=ns[k-1].data.replace(/\s+$/,"");}});
  if(!cut.length)return;
  /* แยกเป็นบรรทัด: ย้าย node เดิมทั้งตัว event และ mark ยังอยู่ครบ */
  const set=new Set(ns),inRun=c=>c.nodeType===3?set.has(c):c.nodeType===1&&ns.some(n=>c.contains(n));
  const marks=new Set();cut.slice().reverse().forEach(d=>{let pos=d.p;const n=d.n;
    /* ข้อความใน node เดียวกันที่แก้ไปแล้วอาจเลื่อนตำแหน่ง หาใหม่จากจุดที่เหลือ */
    for(pos=n.data.length-1;pos>=0;pos--)if(n.data[pos]==="·"&&(pos===0||pos===n.data.length-1||/\s/.test(n.data[pos-1])||/\s/.test(n.data[pos+1])))break;if(pos<0)return;const z=n.splitText(pos);z.data=z.data.slice(1).replace(/^\s+/,"");n.data=n.data.replace(/\s+$/,"");set.add(z);ns.push(z);marks.add(z);});
  const kids=[...top.childNodes].filter(inRun);if(!kids.length)return;
  let box=null;const mk=c=>{box=document.createElement("span");box.className="ln-i";top.insertBefore(box,c);};
  kids.forEach(c=>{if(!box||marks.has(c)){if(box)box.appendChild(document.createTextNode("\n"));mk(c);}
    else if(box.nextSibling!==c){while(box.nextSibling&&box.nextSibling!==c)box.appendChild(box.nextSibling);}
    box.appendChild(c);});}
function scan(list){const bs=new Set();list.forEach(r=>{if(!r.isConnected)return;
    if(r.nodeType===3){if(DOT.test(r.data)&&ok(r))bs.add(home(r));return;}
    if(r.nodeType!==1||!DOT.test(r.textContent))return;
    const w=document.createTreeWalker(r,4);let n;while(n=w.nextNode())if(DOT.test(n.data)&&ok(n))bs.add(home(n));});
  bs.forEach(b=>{if(b)try{fix(b)}catch(e){console.warn("lines",e)}});}
function ok(n){const p=n.parentElement;return p&&!p.closest("script,style,textarea,noscript,template,[contenteditable]");}
new MutationObserver(ms=>{const l=new Set();ms.forEach(m=>{if(m.type==="characterData")l.add(m.target);else m.addedNodes.forEach(n=>l.add(n));});scan(l);}).observe(document,{childList:true,subtree:true,characterData:true});
scan([document.documentElement]);
/* ข้อความที่วาดบน canvas */
const cp=window.CanvasRenderingContext2D&&CanvasRenderingContext2D.prototype;
if(cp)["fillText","strokeText","measureText"].forEach(k=>{const f=cp[k];cp[k]=function(t,...r){return f.call(this,typeof t==="string"?t.replace(/\s+·\s+/g,", "):t,...r);};});
})();
