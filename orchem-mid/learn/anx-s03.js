/* ANX · บท 03 ปฏิกิริยาของสารอินทรีย์ */
(function(){const H=ANX.H,R=(id,sp)=>ANX.reg("s03",id,sp);

/* 1 brk — homolytic vs heterolytic */
(()=>{let s="";const y1=80,y2=215;
s+=H.at(0,H.atom(120,y1,"Cl",{s:22})+H.bond(120,y1,210,y1,1,{t1:18,t2:18})+H.atom(210,y1,"Cl",{s:22})+H.t(165,y1-42,"hν / ความร้อน",{s:14,c:"tm"}),2);
s+=H.at(1,H.arrow(162,y1-4,128,y1-22,-22,{fish:true})+H.arrow(168,y1-4,202,y1-22,22,{fish:true}),2);
s+=H.at(2,H.atom(120,y1,"Cl",{s:22})+H.dots(146,y1,1)+H.atom(210,y1,"Cl",{s:22})+H.dots(184,y1,1)+H.t(420,y1,"→  Cl•  +  •Cl  (radical 2 ตัว)",{s:17,w:700,c:"te"}));
s+=H.at(3,H.atom(120,y2,"H",{s:22})+H.bond(120,y2,210,y2,1,{t1:15,t2:18})+H.atom(210,y2,"Cl",{s:22})+H.t(120,y2-36,"δ+",{s:16,c:"tb",w:700})+H.t(210,y2-36,"δ−",{s:16,c:"te",w:700}),5);
s+=H.at(4,H.arrow(165,y2-4,206,y2-24,26),5);
s+=H.at(5,H.atom(120,y2,"H",{s:22})+H.chg(140,y2-22,"+",{c:"b"})+H.atom(210,y2,"Cl",{s:22})+H.chg(232,y2-22,"−")+H.dots(210,y2+26,2)+H.t(420,y2,"→  H⁺  +  Cl⁻  (cation + anion)",{s:17,w:700,c:"tb"}));
R("brk",{t:"step",title:"แตกพันธะ 2 แบบ: homolytic vs heterolytic",vb:"0 0 600 290",svg:s,steps:[
 "Cl–Cl ได้รับ<b>แสงหรือความร้อน</b>",
 "<b>fishhook</b> (หัวเดียว) = e⁻ <b>1 ตัว</b> · e⁻ ในพันธะแบ่งไปคนละข้าง",
 "<b>homolytic</b> → ได้ <b>radical</b> 2 ตัว → radical reaction",
 "H–Cl · Cl มี EN สูงกว่า (δ−)",
 "ลูกศรหัวเต็ม = e⁻ <b>1 คู่</b> · Cl ดึง e⁻ ไปทั้งคู่",
 "<b>heterolytic</b> → ได้ <b>cation + anion</b> → polar (ionic) reaction"]});})();

/* 2 int — intermediates */
(()=>{const T=[
 ["carbocation","C⁺","e⁻ รอบ C 6 · sp² แบน 120°","p ว่าง → <b>electrophile</b>","3° > 2° > 1° > methyl","cat"],
 ["carbon radical","C•","sp² · e⁻ เดี่ยว 1 ตัวใน p","เป็นกลาง · ว่องไวมาก","3° > 2° > 1° > methyl","rad"],
 ["carbanion","C⁻","3 พันธะ + lone pair","มี e⁻ คู่ → <b>nucleophile</b>","methyl > 1° > 2° > 3° (กลับกัน!)","an"],
 ["carbene","C:","2 พันธะ · ไม่มีประจุ","e⁻ รอบ C 6","—","cb"]];
R("int",{t:"slide",title:"เลือก intermediate ดูรูปร่าง e⁻ และความเสถียร",vb:"0 0 620 300",ticks:T.map(x=>x[1]),
 render:i=>{const [n,sym,geo,role,stab,k]=T[i],cx=170,cy=150;let s="";
  if(k==="cat"||k==="rad")s+=H.lobe(cx,cy,-90,96,40,{c:k==="cat"?"bm":"lbb"})+H.lobe(cx,cy,90,96,40,{c:k==="cat"?"bm":"lbb"});
  const A=k==="cb"?[200,340]:k==="an"?[90,215,325]:[90,210,330];
  A.forEach(a=>{const r=a*Math.PI/180,x=cx+Math.cos(r)*82,y=cy-Math.sin(r)*82;s+=H.bond(cx,cy,x,y,1,{t1:17,t2:14})+H.atom(x,y,"R",{s:17})});
  s+=H.atom(cx,cy,"C",{s:26,r:18});
  if(k==="cat")s+=H.chg(cx+26,cy-24,"+",{c:"b"});
  if(k==="rad")s+=H.dots(cx,cy-40,1);
  if(k==="an")s+=H.dots(cx,cy+34,2)+H.chg(cx+28,cy-24,"−");
  if(k==="cb")s+=H.dots(cx,cy-32,2);
  s+=H.t(450,55,n,{s:24,w:700,c:"ta"})+H.t(450,100,geo,{s:16})+H.t(450,138,role.replace(/<\/?b>/g,""),{s:16,c:"tb",w:700})+H.t(450,190,"ความเสถียร",{s:14,c:"tm"})+H.t(450,220,stab,{s:16,w:700,c:k==="an"?"te":"tk"});
  return s},
 cap:i=>["<b>carbocation</b> ขาด e⁻ · หมู่ alkyl รอบๆ ช่วยพยุง → <b>3° เสถียรสุด</b>","<b>radical</b> มี e⁻ เดี่ยว · เรียงความเสถียรเหมือน carbocation","<b>carbanion</b> มี e⁻ เกิน · หมู่ alkyl ยิ่งดันให้แน่น → <b>เสถียรกลับกัน</b> methyl > 1° > 2° > 3°","<b>carbene</b> มีแค่ 2 พันธะ ไม่มีประจุ e⁻ รอบ C 6 · ส่วน <b>transition state</b> คือจุดพลังงานสูงสุด แยกเก็บไม่ได้"][i]});})();

/* 3 typ — reaction types */
(()=>{const O=[["sub","substitution"],["add","addition"],["eli","elimination"],["rea","rearrangement"],["ox","oxidation"],["pol","polymerization"]];
const eq=(a,b,c)=>H.t(300,90,a,{s:21,w:700})+H.t(300,135,b,{s:16,c:"tm"})+H.t(300,180,c,{s:21,w:700,c:"ta"});
R("typ",{t:"tap",title:"ดูสมการ แล้วบอกว่าเป็นปฏิกิริยาแบบไหน",vb:"0 0 600 240",rounds:[
 {q:"ปฏิกิริยานี้คือ?",svg:eq("CH₄  +  Cl₂","↓  hν","CH₃Cl  +  HCl"),opts:O,ok:"sub",win:"Cl <b>แทนที่</b> H 1 ตัว = substitution"},
 {q:"ปฏิกิริยานี้คือ?",svg:eq("CH₂=CH₂  +  HBr","↓","CH₃–CH₂Br"),opts:O,ok:"add",win:"H กับ Br <b>เติมเข้าพันธะ π</b> = addition"},
 {q:"ปฏิกิริยานี้คือ?",svg:eq("CH₃CH₂OH","↓  H⁺, Δ","CH₂=CH₂  +  H₂O"),opts:O,ok:"eli",win:"กำจัด H₂O ออก ได้ π เพิ่ม = <b>elimination (dehydration)</b>"},
 {q:"ปฏิกิริยานี้คือ?",svg:eq("n CH₂=CH₂","↓","–(CH₂–CH₂)ₙ–"),opts:O,ok:"pol",win:"monomer จำนวนมากต่อกันเป็น <b>polymer</b>"},
 {q:"ปฏิกิริยานี้คือ?",svg:eq("R–CH₂OH","↓  [O]","R–CHO"),opts:O,ok:"ox",win:"เพิ่ม O หรือลด H = <b>oxidation</b>"}]});})();

/* 4 rg — Nu / E / radical bins (drag) */
(()=>{const bin=(id,x,t,a,b)=>`<g data-hit="${id}"><rect x="${x}" y="60" width="170" height="150" rx="10" class="bxa"/></g>`+H.t(x+85,90,t,{s:17,w:700,c:"ta"})+H.t(x+85,118,a,{s:14,c:"tm"})+H.t(x+85,140,b,{s:14,c:"tm"});
const svg=bin("nu",30,"Nucleophile","e⁻ หนาแน่น","Lewis base")+bin("el",215,"Electrophile","ขาด e⁻","Lewis acid")+bin("ra",400,"Free radical","e⁻ เดี่ยว","ไม่มีประจุ");
const L=[["OH⁻","nu","มีประจุลบ e⁻ หนาแน่น"],["H⁺","el","ไม่มี e⁻ เลย ต้องการ e⁻ คู่"],["NH₃","nu","N มี lone pair"],["BF₃","el","B ขาด e⁻ (p ว่าง)"],["Cl•","ra","e⁻ เดี่ยว ไม่มีประจุ"],["CN⁻","nu","ประจุลบ มี lone pair"],["AlCl₃","el","Al ขาด e⁻ = Lewis acid"],["H₂O","nu","O มี lone pair 2 คู่"]];
R("rg",{t:"tap",title:"ลาก reagent ลงกล่องให้ถูกประเภท",vb:"0 0 600 240",svg:svg+H.t(300,228,"ลากหรือแตะชิ้นด้านบน แล้วแตะกล่อง",{s:13,c:"tm"}),rounds:L.map(([t,ok,why])=>({q:`<b>${t}</b> เป็น reagent แบบไหน?`,tok:t,tapOk:true,ok,win:why,no:"ดูว่ามี e⁻ เหลือ ขาด e⁻ หรือมี e⁻ เดี่ยว"}))});})();

/* 5 mech — CH2=CH2 + HBr stepwise */
(()=>{let s="";const a=[110,150],b=[190,150],h=[290,95],br=[370,95];
const ethene=(cl)=>H.atom(a[0],a[1],"C")+H.atom(b[0],b[1],"C")+[[-1,-1],[-1,1]].map(([x,y])=>H.bond(a[0],a[1],a[0]+x*40,a[1]+y*40,1,{t1:13,t2:10})+H.atom(a[0]+x*40,a[1]+y*40,"H",{s:15})).join("")+[[1,-1],[1,1]].map(([x,y])=>H.bond(b[0],b[1],b[0]+x*40,b[1]+y*40,1,{t1:13,t2:10})+H.atom(b[0]+x*40,b[1]+y*40,"H",{s:15})).join("");
s+=H.at(0,ethene()+H.bond(a[0],a[1],b[0],b[1],2,{t1:13,t2:13})+H.atom(h[0],h[1],"H")+H.bond(h[0],h[1],br[0],br[1],1,{t1:12,t2:16})+H.atom(br[0],br[1],"Br")+H.t(h[0],h[1]-30,"δ+",{s:15,c:"tb",w:700})+H.t(br[0],br[1]-30,"δ−",{s:15,c:"te",w:700}),2);
s+=H.at(1,H.arrow(150,143,h[0]-12,h[1]+8,-30)+H.arrow(330,98,br[0]-4,br[1]+18,30),2);
s+=H.at(2,ethene()+H.bond(a[0],a[1],b[0],b[1],1,{t1:13,t2:13})+H.bond(a[0],a[1],a[0],a[1]-56,1,{t1:13,t2:10,c:"bb"})+H.atom(a[0],a[1]-56,"H",{s:15,c:"tb"})+H.chg(b[0]+4,b[1]-30,"+",{c:"b"})+H.t(b[0]+60,b[1]-58,"carbocation",{s:14,c:"tb",w:700})+H.atom(br[0]+40,br[1]+70,"Br")+H.chg(br[0]+66,br[1]+50,"−")+H.dots(br[0]+40,br[1]+98,2),4);
s+=H.at(3,H.arrow(br[0]+18,br[1]+86,b[0]+16,b[1]+8,-28),4);
s+=H.at(4,ethene()+H.bond(a[0],a[1],b[0],b[1],1,{t1:13,t2:13})+H.bond(a[0],a[1],a[0],a[1]-56,1,{t1:13,t2:10})+H.atom(a[0],a[1]-56,"H",{s:15})+H.bond(b[0],b[1],b[0]+80,b[1],1,{t1:13,t2:16,c:"ba"})+H.atom(b[0]+80,b[1],"Br")+H.t(430,250,"CH₃–CH₂Br",{s:22,w:700,c:"ta"}));
R("mech",{t:"step",title:"กลไกแบบเป็นขั้น (stepwise): CH₂=CH₂ + HBr",vb:"0 0 560 290",svg:s,steps:[
 "π ของ C=C มี e⁻ หนาแน่น · H ของ HBr เป็น δ+",
 "ลูกศรเริ่มที่ <b>e⁻ ของ π</b> → ไปจับ H⁺ · e⁻ ของ H–Br ไปอยู่กับ Br",
 "ได้ <b>carbocation</b> (intermediate) + Br⁻",
 "lone pair ของ <b>Br⁻</b> วิ่งเข้าหา <b>C⁺</b>",
 "ได้ product <b>CH₃CH₂Br</b> · ผ่าน intermediate = <b>stepwise</b> (ต่างจาก concerted ที่จบในขั้นเดียว)"]});})();
})();
