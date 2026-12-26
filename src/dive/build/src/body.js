/* เมนูร่างกาย: อวัยวะ → บท A&P + บทยา + ยา · จุดชุดเดียวกับ "แผนที่ยาในร่างกาย" · เทสต์: src/dive/test/body.test.js */
(function(){
"use strict";
/* id, ชื่อ, สี, บท A&P, บทยา, ยาจากหมวดอื่นที่ออกฤทธิ์ตรงนี้, จุดกลางในรูป */
const O=[
["brain","สมองและระบบประสาท","#B8346F","ap05 ap06 ap07 ap08 ap09 ap10 ap11 ap12 ap13 ap14 ap16","dc10 dc03 ph07","",[380,68]],
["eyes","ตาและประสาทสัมผัส","#0E7280","ap15 ap17 ap18 ap19","dc11","",[380,108]],
["thyroid","ต่อมไร้ท่อ","#9A5B12","ap20 ap21 ap22 ap24 ap25","dc04","",[380,160]],
["lungs","ปอด","#B0452C","sy05 sy06","dc05","",[340,270]],
["heart","หัวใจและหลอดเลือด","#B3263E","sy02 sy03 sy04","dc06","",[410,288]],
["gut","ตับ กระเพาะ ลำไส้","#8F5210","sy07 sy08 sy09","dc07","c06:Atorvastatin c04:Metformin c09:Budesonide_(กิน)",[380,410]],
["adrenal","ต่อมหมวกไต","#7A6200","ap23","dc09","",[307,378]],
["kidney","ไตและกระเพาะปัสสาวะ","#6B4FA0","sy10 sy11 sy12","dc13","c06:Furosemide c06:Hydrochlorothiazide c06:Chlorthalidone c06:Spironolactone c04:Empagliflozin c04:Dapagliflozin c04:Canagliflozin",[455,410]],
["repro","อวัยวะสืบพันธุ์","#A8325F","sy13 sy14","dc08","",[380,515]],
["joint","กระดูก ข้อ กล้ามเนื้อ","#2F62AE","ap26 ap27 ap28","dc01","c04:Alendronate c04:Teriparatide",[331,700]],
["skin","ผิวหนัง","#9A3412","sy01","dc15","",[243,439]],
["whole","ทั้งร่างกาย","#3D5A80","ap29 ap01 ap02 ap03 ap04","dc02 dc16 dc12 dc14 ph08 ph09 ph06","",null]
].map(a=>({id:a[0],n:a[1],c:a[2],ap:a[3].split(" "),rx:a[4].split(" "),x:a[5]?a[5].split(" ").map(s=>{const i=s.indexOf(":");return [s.slice(0,i),s.slice(i+1).replace(/_/g," ")]}):[],at:a[6]}));
/* แตะพลาดอวัยวะเล็กน้อย: เลือกจุดที่ใกล้สุดในระยะ ถ้าไกลเกินคือทั้งร่างกาย */
const near=(x,y)=>{let b=null,d=46;O.forEach(o=>{if(!o.at)return;[o.at,[760-o.at[0],o.at[1]]].forEach((p,i)=>{if(i&&!/adrenal|kidney|joint/.test(o.id))return;const k=Math.hypot(p[0]-x,p[1]-y);if(k<d){d=k;b=o.id;}});});return b||"whole";};
/* D = {c06:[[ชื่อ,กลุ่ม,กลไก],…]} */
const drugs=(o,T,D)=>{const L=[];o.rx.forEach(id=>{const t=T.find(t=>t.id===id);if(t&&t.b==="dc")(D[t.p]||[]).forEach(d=>L.push({t:id,d}));});
  o.x.forEach(([p,n])=>{const t=T.find(t=>t.b==="dc"&&t.p===p),d=(D[p]||[]).find(d=>d[0]===n);if(t&&d&&!L.some(x=>x.d[0]===n))L.push({t:t.id,d});});return L;};
window.BODY={O,near,drugs};
})();
