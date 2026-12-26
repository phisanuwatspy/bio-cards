/* ความจำก้อนเดียว: อ่านกล่องความจำของ DRUG CITY และ 8 วิชารวมกับของ Dive แล้วเขียนผลกลับกล่องเดิม
   ไม่ย้ายประวัติ · กติกาเขียนกลับต้องเหมือน put() ใน <แอป>/recall-1.js · เทสต์: src/dive/test/mem.test.js */
(function(){
"use strict";
/* ชื่อกล่อง, ชุดบทใน Dive (HUBT.b), ชื่อวิชา */
const BOX=[["dcity-","dc","DRUG CITY"],["anp-","ap","A&P 01–09"],["apmg-","ap2","A&P Mid 2"],["apfg-","ap3","A&P Final 1"],["ap2-","ap4","A&P Final 2"],["bcg-","bc","Biochem 1–5"],["bfg-","bf","Biochem Final"],["ocg-","","Orchem 01–07"],["ocfg-","","Orchem Final"]],GAP=[1,3,7],DK="dive-srs";
const strip=t=>String(t==null?"":t).replace(/<[^>]+>/g,"").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/\s+/g," ").trim(),key=(c,q)=>c+"|"+strip(q).slice(0,70);
window.MEMF=function({raw,dive,T,day,before}){
  const J=(s,k,d)=>{try{const v=JSON.parse(s.get(k));return v&&typeof v==="object"&&!Array.isArray(v)?v:d}catch(e){return d}},num=k=>+raw.get(k)||0,W=(s,k,v)=>{try{s.set(k,JSON.stringify(v));return true}catch(e){return false}};
  function foreign(){const o=[];BOX.forEach(([p,b,lab])=>{const d=J(raw,p+"rc",{});Object.keys(d).forEach(k=>{const x=d[k];if(!x||!x.q||!(x.o||x.a)||typeof x.due!=="number")return;const t=b&&T.find(t=>t.b===b&&t.p===x.c);
    o.push({box:p,k,c:t?t.id:"",lab:t?t.sh:lab,q:x.q,o:x.o,a:x.o?x.o[0]:x.a,e:x.e||"",d:x.due,b:x.b||0,n:x.n||0});});});return o;}
  /* ข้อเดียวกันอยู่ทั้งสองที่: ใช้ของแอปเดิม */
  function list(){const f=foreign(),has=new Set(f.map(x=>key(x.c,x.q)));return f.concat(Object.values(J(dive,DK,{})).filter(x=>x&&x.c&&x.q&&!has.has(key(x.c,x.q))));}
  const due=c=>{const t=day();return list().filter(x=>x.d<=t&&(!c||x.c===c)).sort((a,b)=>(a.b||0)-(b.b||0)||a.d-b.d)};
  /* r: 0 ลืม · 1 เกือบ · 2 นึกออก */
  function mark(x,r){if(before)before();const K=x.box+"rc",db=J(raw,K,{}),old=db[x.k],t=day(),st=J(raw,K+"day",{});
    if(st.d!==t){st.d=t;st.n=0;st.ok=0}st.n++;if(r===2)st.ok++;W(raw,K+"day",st);
    if(r===2){W(raw,K+"xp",num(K+"xp")+2);if(!old||old.due>t)return;const b=(old.b||0)+1;
      if(b<GAP.length)db[x.k]=Object.assign(old,{b,due:t+GAP[b]});
      else{if(x.c){const S=J(dive,DK,{});S[key(x.c,x.q)]={b:3,n:x.n+1,c:x.c,q:strip(x.q).slice(0,260),a:strip(x.a+(x.e?", "+x.e:"")).slice(0,420),o:x.o,e:x.e,d:t+14};if(!W(dive,DK,S))return;}
        delete db[x.k];W(raw,K+"done",num(K+"done")+1);}}
    else if(old)db[x.k]=Object.assign(old,{b:0,due:t+GAP[0],n:(old.n||0)+1});else return;
    W(raw,K,db);}
  return {list,due,mark};
};
/* จัดชุดตามเวลา: ใบละครึ่งนาที บทใหม่ต้องเหลืออย่างน้อย 5 นาที */
window.planSet=function(m,due){const min=[3,10,25].includes(m)?m:10,cap={3:6,10:20,25:30}[min],cards=Math.min(cap,due),left=min-cards/2,learn=min>3&&left>=5?Math.floor(left):0;return {min,cards,fill:learn?0:cap-cards,learn};};
if(typeof document==="undefined")return;
/* ใน GitHub Pages ทุกแอปอยู่เว็บเดียวกัน และ getItem ของ Dive เติม dive: ให้เอง จึงอ่านกล่องแอปอื่นผ่านชื่อ property ตรงๆ */
const L=window.localStorage,WEB=!!Storage.prototype.__dive,raw={get:k=>WEB&&Object.prototype.hasOwnProperty.call(L,k)?L[k]:null,set:(k,v)=>{if(WEB)L[k]=v}},dive={get:k=>L.getItem(k),set:(k,v)=>L.setItem(k,v)};
/* สำเนาครั้งเดียวก่อนเขียนกล่องของแอปอื่นครั้งแรก · กู้คืน: MEM.restore() */
const db=()=>new Promise((ok,no)=>{const r=indexedDB.open("dive-backup",1);r.onupgradeneeded=()=>r.result.createObjectStore("s");r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);});
const KEYS=BOX.flatMap(([p])=>["rc","rcday","rcdone","rcxp"].map(s=>p+s)).concat("dive:"+DK);
let saved=false;function backup(){if(saved||!WEB)return;saved=true;const v={at:Date.now(),k:{}};KEYS.forEach(k=>{const x=raw.get(k);if(x!=null)v.k[k]=x;});
  db().then(d=>{const s=d.transaction("s","readwrite").objectStore("s"),g=s.get("first");g.onsuccess=()=>{if(!g.result)s.put(v,"first");};}).catch(()=>{});}
const day=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
let T=window.HUBT;try{T=T||parent.HUBT}catch(e){}
window.MEM=Object.assign(window.MEMF({raw,dive,T:T||[],day,before:backup}),{day,backup:()=>db().then(d=>new Promise(ok=>{const g=d.transaction("s").objectStore("s").get("first");g.onsuccess=()=>ok(g.result||null);})),
  restore:()=>window.MEM.backup().then(v=>{if(!v)return false;KEYS.forEach(k=>{if(k in v.k)L[k]=v.k[k];else delete L[k];});return true;})});
})();
