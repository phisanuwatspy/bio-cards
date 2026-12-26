/* แสงหน้าจอของหน้ารวมทุกวิชา · ค่าเดียวกับ Dive (คีย์ dive:dive-theme) · โหลดก่อน night-page-1.js */
(function(){
"use strict";
const K="dive:dive-theme",R=document.documentElement,mode=()=>{try{const m=localStorage.getItem(K);return m==="light"||m==="dark"?m:"auto"}catch(e){return "auto"}};
function apply(){const m=mode(),h=new Date().getHours(),n=m==="dark"||(m!=="light"&&(h>=19||h<6)),was=R.classList.contains("nt");R.classList.toggle("nt",n);
  const t=document.querySelector('meta[name="theme-color"]');if(t)t.content=n?"#0C131B":"#0B3A6E";if(was!==n)dispatchEvent(new Event("night"));}
window.NIGHT={mode,apply,on:()=>R.classList.contains("nt"),set(m){try{localStorage.setItem(K,m)}catch(e){}apply();}};
apply();setInterval(apply,30000);document.addEventListener("visibilitychange",apply);addEventListener("storage",apply);
document.addEventListener("DOMContentLoaded",()=>{apply();
  const st=document.getElementById("stage");if(st&&window.NIGHTPAGE){const add=n=>{if(n.tagName==="IFRAME")window.NIGHTPAGE(n);};[...st.children].forEach(add);new MutationObserver(m=>m.forEach(r=>r.addedNodes.forEach(add))).observe(st,{childList:true});}
  const box=document.querySelector("#home .main,#home main")||document.querySelector("#home .hin");if(!box)return;const l=document.createElement("label");l.className="one-lt";l.innerHTML='แสงหน้าจอ <select><option value="auto">มืดเองหลัง 19:00</option><option value="light">สว่าง</option><option value="dark">มืด</option></select>';
  const s=l.querySelector("select");s.value=mode();s.onchange=()=>window.NIGHT.set(s.value);addEventListener("storage",()=>{s.value=mode();});addEventListener("night",()=>{s.value=mode();});box.appendChild(l);});
})();
