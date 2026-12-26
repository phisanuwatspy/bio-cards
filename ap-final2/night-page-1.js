/* โหมดกลางคืนของหน้าบทใน iframe · ใช้ร่วมกันทั้ง Dive และหน้ารวมทุกวิชา · ต้องมี window.NIGHT.on()
   กลับสีทั้งหน้า แล้วกลับคืนให้รูปและจอภาพเคลื่อนไหวที่มืดอยู่แล้ว · หน้าที่มืดเองหรือมีโหมดกลางคืนของตัวเองไม่แตะ */
(function(){
"use strict";
/* พื้นเทาเข้มไม่ดำสนิท ตัวหนังสือเกือบขาว ตัวรองก็ยังสว่างพอ */
const F="invert(.88) hue-rotate(180deg) sepia(.1) brightness(1.2)",U="invert(1) hue-rotate(180deg)",DK="img,video,canvas,.an-stage,.sg,[data-dark]";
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
/* ปุ่มสลับสว่างกับมืด: หน้ารวมอยู่มุมบนขวา (ไอคอนกับคำ) หน้าบทอยู่ในแถบบน (ไอคอน) · รูปบนปุ่มคือโหมดที่จะได้เมื่อกด */
const SUN='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7"/></svg>',MOON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2Z"/></svg>';
const st=document.createElement("style");st.textContent='.nsw{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:7px;cursor:pointer;font:600 15px/1 "IBM Plex Sans Thai Looped",sans-serif;-webkit-tap-highlight-color:transparent}.nsw svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}.nsw:focus-visible{outline:3px solid #7E93D6;outline-offset:2px}'+
  '.nsw.b{width:44px;height:44px;padding:0;border:0;border-radius:14px;background:var(--soft);color:var(--ink)}.nt .nsw.b{color:var(--gold)}'+
  '.nsw.h{position:absolute;z-index:6;top:calc(var(--st,0px) + 8px);right:calc(var(--sr,0px) + 14px);height:44px;padding:0 15px 0 12px;border:0;border-radius:22px;background:rgba(255,255,255,.17);color:#fff}.nsw.h:hover{background:rgba(255,255,255,.27)}'+
  'html:root .nsw.h~.ver,html:root .ver:has(~.nsw.h){top:calc(var(--st,0px) + 8px);right:auto;left:calc(var(--sl,0px) + 18px);line-height:44px}html:root #home .hero{padding-top:calc(var(--st,0px) + 58px)}html:root .hin>.hd{padding-top:calc(var(--st,0px) + 58px)}'+
  'html:root .top>.in{padding-top:38px}html:root .in>.nsw.h{top:-12px;right:0}html:root .in>.ver{top:-12px!important;left:0!important}html:root #play header.bar{grid-template-columns:auto minmax(0,1fr) auto auto}@media print{.nsw{display:none}}';document.head.appendChild(st);
document.addEventListener("DOMContentLoaded",()=>{const B=[],mk=k=>{const b=document.createElement("button");b.type="button";b.className="nsw "+k;b.onclick=()=>window.NIGHT.set(window.NIGHT.on()?"light":"dark");B.push(b);return b;};
  const draw=()=>{const n=window.NIGHT.on(),t=n?"เปลี่ยนเป็นหน้าจอสว่าง":"เปลี่ยนเป็นหน้าจอมืด";B.forEach(b=>{b.innerHTML=(n?SUN:MOON)+(b.classList.contains("h")?"<span>"+(n?"สว่าง":"มืด")+"</span>":"");b.setAttribute("aria-label",t);b.title=t;});};
  const v=document.querySelector("#home .ver");if(v)v.after(mk("h"));
  const top=document.getElementById("top"),at=top&&(top.querySelector("#hpSearch")||top.querySelector(".sp"));if(top){at?at.after(mk("b")):top.appendChild(mk("b"));}
  const q=document.querySelector("#play header.bar");if(q)q.appendChild(mk("b"));
  draw();addEventListener("night",draw);});
addEventListener("night",()=>L.forEach(f=>f.isConnected?tint(f):L.delete(f)));
})();
