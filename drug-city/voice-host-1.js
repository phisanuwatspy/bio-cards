/* ตัวเล่นเสียงพากย์ตัวเดียวของทั้งแอป อยู่ในหน้า hub จึงไม่ถูกล็อกใหม่ตอนเปลี่ยนบท
   iPad/iPhone ปลดล็อกเสียงเป็นรายตัวเล่น และต้องสั่ง play() ระหว่างที่นิ้วแตะเท่านั้น
   ไฟล์นี้ใส่ทั้งใน hub และ watch.html : watch ใช้ของ hub ถ้ามี (เปิดเดี่ยว ๆ ก็ใช้ของตัวเอง) */
(function(){
"use strict";
if(window.__VH)return;
let H=null;
for(let w=window;w!==w.parent;){w=w.parent;try{if(w.__VH)H=w.__VH;}catch(e){break;}}
if(!H){
  const a=new Audio();a.preload='auto';a.playsInline=true;try{a.preservesPitch=a.webkitPreservesPitch=true}catch(e){}
  /* เสียงเงียบ 0.05 วินาที (WAV 8 kHz 8 bit) ใช้ปลดล็อก */
  const n=400,b=new Uint8Array(44+n).fill(128),d=new DataView(b.buffer),t=(o,s)=>{for(let i=0;i<4;i++)b[o+i]=s.charCodeAt(i)};
  t(0,'RIFF');d.setUint32(4,36+n,true);t(8,'WAVE');t(12,'fmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,8000,true);d.setUint32(28,8000,true);d.setUint16(32,1,true);d.setUint16(34,8,true);t(36,'data');d.setUint32(40,n,true);
  const quiet=URL.createObjectURL(new Blob([b],{type:'audio/wav'}));
  H={a,ok:false,own:null,unlock(){if(H.ok||!a.paused)return;a.src=quiet;
    const p=a.play();if(p)p.then(()=>{H.ok=true},e=>{if(e&&e.name==='AbortError')H.ok=true;});}};
  a.addEventListener('playing',()=>{H.ok=true});
}
window.__VH=H;
['touchend','click','keydown'].forEach(t=>addEventListener(t,e=>{if(e.isTrusted)H.unlock()},true));
})();
