/* ตรรกะกลางของหน้าเปลือก Dive: กลางคืน ความจำต่อบท บทถัดไป · ทดสอบด้วย src/dive/test/core.test.js */
(function(){
"use strict";
const isNight=(mode,h)=>mode==="dark"||(mode!=="light"&&(h>=19||h<6));
/* การ์ดใน dive-srs: c = บท, d = วันที่ครบกำหนด · ใกล้ลืม = ครบกำหนดพรุ่งนี้ */
function memOf(srs,day){const o={};Object.values(srs||{}).forEach(x=>{if(!x||!x.c)return;const m=o[x.c]=o[x.c]||{n:0,due:0,near:0};m.n++;if(x.d<=day)m.due++;else if(x.d===day+1)m.near++;});return o;}
const memText=m=>!m||!m.n?["none","ยังไม่เคยทวน"]:m.due?["due","ถึงเวลาทวน "+m.due+" ใบ"]:m.near?["near","ใกล้ลืม "+m.near+" ใบ"]:["ok","ยังจำได้"];
/* แผนวันนี้ก่อน แล้วบทล่าสุด แล้วบทแรกที่ยังไม่เสร็จ */
function nextOf(T,plan,last,done){const L=T.find(t=>t.id===last&&!done(t)),P=(plan||[]).map(i=>T.find(t=>t.id===i)).filter(t=>t&&!done(t));
  if(P.length)return L&&P.includes(L)?L:P[0];return L||T.find(t=>!done(t))||null;}
window.CORE={isNight,memOf,memText,nextOf};
if(typeof document==="undefined")return;
/* กลางคืน: ใส่คลาส nt ที่ <html> · เช็กซ้ำทุกครึ่งนาทีและเมื่อกลับมาที่หน้า */
const K="dive-theme",R=document.documentElement,mode=()=>{try{const m=localStorage.getItem(K);return m==="light"||m==="dark"?m:"auto"}catch(e){return "auto"}};
function apply(){const n=isNight(mode(),new Date().getHours());const was=R.classList.contains("nt");R.classList.toggle("nt",n);const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=n?"#1B1613":"#0B3A6E";if(was!==n)dispatchEvent(new Event("night"));}
window.NIGHT={mode,apply,on:()=>R.classList.contains("nt"),set(m){try{localStorage.setItem(K,m)}catch(e){}apply();}};
apply();document.addEventListener("DOMContentLoaded",apply);setInterval(apply,30000);document.addEventListener("visibilitychange",apply);addEventListener("storage",apply);
})();
