/* score-1 · แยกที่เก็บคะแนนของวิชานี้ออกจากแอปอื่นในเว็บเดียวกัน แล้วย้ายคะแนนเดิมให้ครั้งเดียว · สร้างจาก src/score/build.py */
(function(){
"use strict";
const C=/*CFG*/{};
window.XK_PRE=C.pre;
const g=k=>{try{return localStorage.getItem(k)}catch(e){return null}},s=(k,v)=>{try{localStorage.setItem(k,v);return true}catch(e){return false}};
const arr=k=>{try{const v=JSON.parse(g(k)||"[]");return Array.isArray(v)?v:[]}catch(e){return []}};
const FLAG="score1-"+C.app;if(g(FLAG))return;
const shared=/github\.io$/.test(location.hostname)||!!window.__scoreTest;
const hs=t=>{let h=5381;for(let i=0;i<t.length;i++)h=(Math.imul(h,33)^t.charCodeAt(i))>>>0;return h.toString(36)};
const own=new Set(C.own.split(" ")),oth=new Set(C.oth.split(" "));
/* "me" = วิชานี้แน่นอน · "ot" = ของวิชาอื่นแน่นอน · "?" = ครั้งเก่าที่ไม่ได้เก็บโจทย์ไว้ */
/* ชุดข้อสอบของ Biochem ไม่เคยเก็บโจทย์ (r) และเวลา (sec) ส่วน Orchem เก็บเสมอ จึงแยกแถวที่ไม่มีทั้งสองอย่างได้ */
const who=(e,id)=>{if(e&&!e.r&&!("sec" in e)&&/^s0[1-5]$/.test(id))return C.app==="biochem"?"me":"ot";let a=0,b=0;((e&&e.r&&e.r.q)||[]).forEach(q=>{const k=hs(String(q[2]||""));if(own.has(k))a++;else if(oth.has(k))b++;});return a>b?"me":b>a?"ot":"?"};
const same=(x,y)=>JSON.stringify(x)===JSON.stringify(y);
let ok=true;
C.ids.forEach(id=>{
  const from="xk-"+id+"-",old=arr(from+"hist"),mix=shared&&C.sh.includes(id);
  if(C.app==="biochem"){
    const to="xk-bc"+id.slice(1)+"-hist",has=g(to)!=null;
    if(!shared)return;
    if(has){const h=arr(to),k=h.filter(e=>who(e,id)!=="ot");if(k.length!==h.length)ok=s(to,JSON.stringify(k))&&ok;}
    else if(old.length){const w=old.map(e=>who(e,id)),f=w.includes("ot");ok=s(to,JSON.stringify(old.filter((e,i)=>w[i]==="me"||(w[i]==="?"&&!f))))&&ok;}
    return;
  }
  const to=C.to+id+"-",w=old.map(e=>who(e,id)),foreign=mix&&w.includes("ot");
  const take=mix?old.filter((e,i)=>w[i]==="me"||(w[i]==="?"&&!foreign)):old;
  if(take.length){const cur=arr(to+"hist"),add=take.filter(e=>!cur.some(c=>same(c,e)));
    if(s(to+"hist",JSON.stringify(cur.concat(add).slice(0,30)))){if(mix&&w.includes("me"))s(from+"hist",JSON.stringify(old.filter((e,i)=>w[i]!=="me")));}else ok=false;}
  if(!mix)["run","seen","cfg"].forEach(k=>{const v=g(from+k);if(v!=null&&g(to+k)==null)s(to+k,v)});
  if(C.app==="orchem"&&!foreign)["seen","tab"].forEach(k=>{const v=g("app-"+k+"-"+id);if(v!=null&&g("ocg-"+k+"-"+id)==null)s("ocg-"+k+"-"+id,v)});
});
if(C.app==="orchem"&&g("ocg-last")==null){try{const l=JSON.parse(g("app-last"));if(l&&C.ids.includes(l.id))s("ocg-last",JSON.stringify(l))}catch(e){}}
if(C.cog){const clash=shared&&g(C.mark)!=null;try{Object.keys(localStorage).forEach(k=>{const m=/^cog-(s\d\d)-/.exec(k);
  if(m&&C.ids.includes(m[1])&&g(C.cog+k.slice(4))==null&&!(clash&&+m[1].slice(1)<6))s(C.cog+k.slice(4),g(k))})}catch(e){}}
window.SCORE_CLASH=C.app==="biochem"&&shared&&g(C.mark)!=null;
if(ok)s(FLAG,"1");
})();
