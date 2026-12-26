/* โหมดกลางคืนของหน้าบทใน iframe · ใช้ร่วมกันทั้ง Dive และหน้ารวมทุกวิชา · ต้องมี window.NIGHT.on()
   กลับสีทั้งหน้า แล้วกลับคืนให้รูปและจอภาพเคลื่อนไหวที่มืดอยู่แล้ว · หน้าที่มืดเองหรือมีโหมดกลางคืนของตัวเองไม่แตะ */
(function(){
"use strict";
const F="invert(.92) hue-rotate(180deg) sepia(.22)",U="invert(1) hue-rotate(180deg)",DK="img,video,canvas,.an-stage,.sg,[data-dark]";
/* การ์ดขาวในหน้าที่มืดเอง: การ์ดคำถามและรายการทบทวนของ Boss */
const LT=".qcard,.rev>div";
const CSS="html.nightinv{filter:"+F+";background:#fff}:is(html.nightinv,html.nightsub) :is("+DK+"){filter:"+U+"!important}:is(html.nightinv,html.nightsub) :is("+DK+") :is("+DK+"),:is(html.nightinv,html.nightsub) :fullscreen{filter:none!important}html.nightcard :is("+LT+"){filter:"+F+";box-shadow:none!important}html.nightcard :is("+LT+") :is("+DK+"){filter:"+U+"!important}@media print{html.nightinv,html.nightcard :is("+LT+"),:is(html.nightinv,html.nightsub) :is("+DK+"){filter:none!important}}";
/* ตัวหนังสือสว่าง = หน้ามืดอยู่แล้ว */
const lum=c=>{const m=(c||"").match(/[\d.]+/g);if(!m)return 0;const k=/^color/.test(c)?1:255;return (.299*m[0]+.587*m[1]+.114*m[2])/k;};
const docOf=f=>{try{const d=f.contentDocument;return d&&d.body?d:null}catch(e){return null}};
/* หน้าแผนวันนี้ สอบรวม และภาพ 3D เป็นหน้าเดียวกันที่สลับสว่างกับมืดที่ #app */
const isDark=d=>lum(d.defaultView.getComputedStyle(d.getElementById("app")||d.body).color)>.6;
function tint(f,inner){const d=docOf(f),on=window.NIGHT.on();if(!d||d.defaultView.NIGHT)return;const R=d.documentElement,dark=isDark(d);
  if(!d.getElementById("nxcss")){const s=d.createElement("style");s.id="nxcss";s.textContent=CSS;(d.head||R).appendChild(s);}
  /* .stage บางหน้าเป็นจอมืด บางหน้าเป็นกระดานขาว ดูจากสีจริง */
  d.querySelectorAll(".stage").forEach(e=>{const s=d.defaultView.getComputedStyle(e),c=(s.backgroundImage.match(/rgba?\([^)]*\)/g)||[s.backgroundColor]).pop(),a=c.match(/[\d.]+/g)||[];if((a[3]===undefined||+a[3]>.6)&&lum(c)<.35)e.dataset.dark="";});
  R.classList.toggle("nightinv",on&&!inner&&!dark);R.classList.toggle("nightsub",on&&!!inner&&!dark);R.classList.toggle("nightcard",on&&!inner&&dark);if(inner)f.style.filter=on&&dark?U:"";
  const ap=d.getElementById("app");if(ap&&!ap.__nx){ap.__nx=1;new MutationObserver(()=>tint(f,inner)).observe(ap,{attributes:true,attributeFilter:["class"]});}
  /* แท็บแผนที่มี iframe ซ้อน: หน้านอกกลับสีให้แล้ว หน้าในกลับคืนเฉพาะรูป */
  if(dark&&!inner)return;const sub=()=>d.querySelectorAll("iframe").forEach(x=>{if(!x.__nx){x.__nx=1;x.addEventListener("load",()=>tint(x,true));}tint(x,true);});sub();
  if(!d.__nx){d.__nx=1;new MutationObserver(m=>{if(m.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&(n.tagName==="IFRAME"||n.querySelector("iframe")))))sub();}).observe(d.body,{childList:true,subtree:true});}}
const L=new Set();
window.NIGHTPAGE=f=>{L.add(f);f.addEventListener("load",()=>tint(f));};
addEventListener("night",()=>L.forEach(f=>f.isConnected?tint(f):L.delete(f)));
})();
