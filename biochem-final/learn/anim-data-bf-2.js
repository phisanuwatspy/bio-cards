/* ▶ Animations in Explore · Biochem Final บท 11–14 (helpers from anim-data-bf-1.js) */
(function(){
const H=window.BFH;if(!H)return;
const {W,M,Y,G,B,R,V,C,O,D,T,BX,PL,DOT,AR,P,X}=H;

/* ================= บท 11 · Lipid ================= */
ANS.bf11=[
{at:"carn",t:"Carnitine shuttle: พา fatty acid เข้า mitochondria",s:"5, 41",an:"บัตรผ่าน VIP: acyl ต้องเปลี่ยนจากบัตร CoA เป็นบัตร carnitine ถึงผ่านเยื่อชั้นในได้ แล้วค่อยแลกกลับ",
 svg:`${T(20,30,"cytosol",{fs:12,c:M,a:"start"})}${T(20,290,"matrix (mitochondria)",{fs:12,c:M,a:"start"})}
 <rect x="10" y="134" width="460" height="34" fill="#24456E"/>${T(460,126,"เยื่อชั้นใน",{fs:11,c:M,a:"end"})}
 ${BX("c1c1",110,96,90,34,"CAT I",{f:"#2D5A9A",s:B,fs:12})}${BX("c1tr",215,128,60,46,"",{f:"#3A4F2A",s:G})}${T(245,192,"translocase",{fs:11,c:G})}
 ${BX("c1c2",290,172,90,34,"CAT II",{f:"#2D5A9A",s:B,fs:12})}
 ${PL("c1m",80,60,118,"Acyl-CoA",O)}${PL("c1coa",150,60,52,"CoA",M,{h:1})}${PL("c1car",250,60,82,"carnitine",C,{h:1})}
 ${AR("c1bo",400,230,440,260,{h:1,c:Y})}${T(392,266,"β-ox",{fs:12,c:Y,id:"c1bt",h:1,a:"end"})}
 ${X("c1x",200,98,{h:1})}${PL("c1mal",58,113,96,"malonyl CoA",R,{h:1,fs:11})}`,
 steps:[
 {c:"Fatty acid ถูก activate เป็น <b>acyl-CoA</b> ใน cytosol แต่ผ่านเยื่อชั้นในของ mitochondria เองไม่ได้",run:A=>A.hl("#c1m")},
 {c:"<b>CAT I</b> เปลี่ยน acyl-CoA + carnitine → <b>acyl-carnitine</b> (ปล่อย CoA) · CAT I = <b>rate limiting</b>",d:3000,run:A=>{A.on("#c1car").to("#c1m",75,12,1200).to("#c1car",-95,12,1200).later(1200,B=>{B.off("#c1car");B.txt("#c1m text","Acyl-carnitine");B.on("#c1coa").to("#c1coa",-60,0);});}},
 {c:"ผ่าน <b>translocase</b> เข้า matrix",d:2600,run:A=>{A.to("#c1m",165,91,1300);}},
 {c:"<b>CAT II</b> เปลี่ยนกลับเป็น <b>acyl-CoA</b> · carnitine กลับออกไปใช้ใหม่",d:3000,run:A=>{A.to("#c1m",255,158,1200).later(1200,B=>B.txt("#c1m text","Acyl-CoA")).on("#c1car").to("#c1car",-5,70).later(1300,B=>B.to("#c1car",0,0,1000));}},
 {c:"acyl-CoA เข้า <b>β-oxidation</b> ใน matrix",run:A=>{A.on("#c1bo,#c1bt").off("#c1car");}},
 {c:"<b>Malonyl CoA</b> (ตอนกำลังสร้างไขมัน) ยับยั้ง <b>CAT I</b> → ไม่เอา FA เข้าไปสลาย = ไม่สร้างแล้วสลายทิ้งพร้อมกัน",run:A=>{A.on("#c1mal,#c1x").off("#c1bo,#c1bt");}}
 ]},
{at:"box",t:"β-oxidation: ตัดทีละ 2C จนได้ 130 ATP",s:"6–14",an:"หั่นช็อกโกแลต 16 ช่อง ทีละ 2 ช่อง: หั่น 7 ครั้ง ได้ 8 ชิ้น",
 svg:(()=>{let s=T(240,30,"Palmitoyl-CoA (C16)",{fs:14,c:M,id:"b2h"});
  for(let i=0;i<8;i++)s+=`<g id="b2k${i}"><rect id="b2r${i}" x="${44+i*42}" y="66" width="38" height="30" rx="7" fill="${O}" stroke="${D}" stroke-width="1.5"/>${T(63+i*42,86,"2C",{fs:12,fw:700,c:D})}</g>`;
  s+=T(420,86,"–CoA",{fs:13,c:O,a:"start",id:"b2coa"});
  s+=`<rect x="30" y="176" width="420" height="106" rx="14" fill="#16304F" stroke="#2F4C74"/>`;
  [["รอบ","b2n",W],["Acetyl CoA","b2a",Y],["FADH₂","b2f",G],["NADH","b2h2",C]].forEach((p,i)=>{const x=40+i*104;s+=T(x+47,202,p[0],{fs:12,c:M})+T(x+47,236,"0",{fs:20,c:p[2],id:p[1]});});
  s+=T(240,268,"",{fs:14,c:Y,id:"b2atp"});return s;})(),
 steps:[
 {c:"Palmitoyl-CoA (<b>C16</b>) = 8 ชิ้น × 2C · เกิดใน <b>matrix</b> ของ mitochondria",run:A=>A.hl("#b2k7")},
 {c:"รอบที่ 1: oxidation (<b>FADH₂</b>) → hydration → oxidation (<b>NADH</b>) → thiolysis ตัด <b>acetyl CoA</b> 1 ตัว",d:3000,run:A=>{A.to("#b2k7",0,60).fill("#b2r7","#FFD36A").txt("#b2n","1").txt("#b2a","1").txt("#b2f","1").txt("#b2h2","1");}},
 {c:"วนซ้ำแบบ <b>spiral</b> รอบละ 2C … รอบที่ 2–6",d:3000,run:A=>{[6,5,4,3,2].forEach((k,j)=>A.later(j*350,B=>B.to("#b2k"+k,0,60,600).fill("#b2r"+k,"#FFD36A")));A.txt("#b2n","6").txt("#b2a","6").txt("#b2f","6").txt("#b2h2","6");}},
 {c:"รอบที่ 7 (สุดท้าย) ตัดแล้วได้ acetyl CoA <b>2 ตัว</b>พร้อมกัน → รวม <b>8 acetyl CoA · 7 FADH₂ · 7 NADH</b>",run:A=>{A.to("#b2k1",0,60).to("#b2k0",0,60).fill("#b2r1","#FFD36A").fill("#b2r0","#FFD36A").txt("#b2n","7").txt("#b2a","8").txt("#b2f","7").txt("#b2h2","7");}},
 {c:"ATP = 8×12 + 7×2 + 7×3 − 1 (activation) = <b>130</b> · สูตรลัด 12·(C/2) + 5·(C/2−1) − 1",d:3200,run:A=>{A.txt("#b2atp","96 + 14 + 21 − 1 = 130 ATP").pulse("#b2atp");}}
 ]},
{at:"syn",t:"FA synthesis: ต่อทีละ 2C",s:"18–27",an:"ต่อรถไฟทีละโบกี้: ทุกรอบใช้ malonyl CoA 1 ตัว (เสีย CO₂) + NADPH 2 ตัว",
 svg:(()=>{let s=T(240,28,"cytosol",{fs:12,c:M});
  s+=PL("s3ac",80,66,100,"Acetyl CoA",Y)+T(152,71,"+ CO₂ + ATP",{fs:12,c:M,a:"start",id:"s3pl",h:1})+AR("s3a1",262,66,296,66,{h:1})+PL("s3mal",370,66,112,"Malonyl CoA",O,{h:1});
  s+=T(240,100,"acetyl CoA carboxylase (rate limiting)",{fs:11.5,c:B,id:"s3enz",h:1});
  s+=BX("s3acp",24,130,56,32,"ACP",{f:"#2D5A9A",s:B,fs:12});
  for(let i=0;i<8;i++)s+=`<g id="s3k${i}" style="opacity:0"><rect x="${84+i*44}" y="131" width="40" height="30" rx="7" fill="${i?O:Y}" stroke="${D}" stroke-width="1.5"/>${T(104+i*44,151,"2C",{fs:12,fw:700,c:D})}</g>`;
  s+=`<rect x="30" y="190" width="420" height="92" rx="14" fill="#16304F" stroke="#2F4C74"/>`;
  [["รอบ","s3n",W],["Malonyl CoA","s3m",O],["NADPH","s3p",C]].forEach((p,i)=>{const x=40+i*140;s+=T(x+65,214,p[0],{fs:12,c:M})+T(x+65,248,"0",{fs:20,c:p[2],id:p[1]});});
  s+=T(240,272,"",{fs:13,c:Y,id:"s3sum"});return s;})(),
 steps:[
 {c:"ใน <b>cytosol</b>: acetyl CoA + CO₂ + ATP → <b>malonyl CoA</b> ด้วย <b>acetyl CoA carboxylase</b> (rate limiting)",run:A=>A.on("#s3pl,#s3a1,#s3mal,#s3enz")},
 {c:"เริ่มจาก acetyl (2C) เกาะบน <b>ACP</b>",run:A=>A.on("#s3k0")},
 {c:"รอบที่ 1: + malonyl (ปล่อย CO₂) → condensation → reduction (<b>NADPH</b>) → dehydration → reduction (<b>NADPH</b>) = 4C",d:3000,run:A=>{A.on("#s3k1").txt("#s3n","1").txt("#s3m","1").txt("#s3p","2");}},
 {c:"วนซ้ำ … ครบ <b>7 รอบ</b> → <b>palmitate C16</b> (สร้างได้ยาวสุดแค่นี้)",d:3200,run:A=>{[2,3,4,5,6,7].forEach((k,j)=>A.later(j*300,B=>B.on("#s3k"+k)));A.txt("#s3n","7").txt("#s3m","7").txt("#s3p","14");}},
 {c:"สรุป: <b>8 acetyl CoA + 7 ATP + 14 NADPH</b> → palmitate · ต่างจาก β-ox: cytosol · ACP · NADPH",run:A=>{A.txt("#s3sum","8 acetyl CoA + 7 ATP + 14 NADPH → C16").pulse("#s3sum");}}
 ]}
];

/* ================= บท 12 · Amino acid ================= */
ANS.bf12=[
{at:"deam",t:"Transamination แล้ว oxidative deamination",s:"6–10",an:"รถรับส่ง: PLP ขน –NH₂ จาก amino acid ไปฝากไว้ที่ α-KG (กลายเป็น Glu) แล้ว GDH ค่อยปลด NH₃ ทีเดียว",
 svg:`${PL("d1aa",80,80,90,"Alanine",G)}${PL("d1kg",80,200,96,"α-KG",B)}${DOT("d1nh",138,80,"NH₂",Y,{r:14,fs:9})}
 ${BX("d1enz",180,118,120,46,"ALT + PLP",{f:"#2D5A9A",s:B,fs:13})}${T(240,184,"(PLP จาก vitamin B6)",{fs:11,c:M})}
 ${BX("d1gdh",300,236,70,32,"GDH",{h:1,f:"#3A2533",s:R,fs:12})}${PL("d1nh3",430,252,60,"NH₃",R,{h:1})}
 ${T(240,40,"",{fs:13,c:Y,id:"d1n"})}`,
 steps:[
 {c:"<b>Alanine</b> + <b>α-ketoglutarate</b> (α-KG)",run:A=>A.hl("#d1aa,#d1kg")},
 {c:"<b>ALT</b> (aminotransferase) ใช้ <b>PLP</b> ย้าย –NH₂ จาก alanine ไปให้ α-KG",d:3200,run:A=>{A.to("#d1nh",102,61,1100).later(1100,B=>B.to("#d1nh",304,120,1000));A.to("#d1aa",300,0,1800).later(1800,B=>B.txt("#d1aa text","Pyruvate"));A.to("#d1kg",300,0,1800).later(1800,B=>B.txt("#d1kg text","Glutamate"));}},
 {c:"ได้ <b>pyruvate</b> + <b>glutamate</b> · ยัง<b>ไม่ปล่อย NH₃</b> · –NH₂ ไปรวมที่ glutamate",run:A=>{A.to("#d1nh",304,120).to("#d1aa",300,0).to("#d1kg",300,0).txt("#d1aa text","Pyruvate").txt("#d1kg text","Glutamate").txt("#d1n","AST: Asp + α-KG ⇌ OAA + Glu").hl("#d1kg");}},
 {c:"<b>GDH</b> ใน mitochondria: glutamate → α-KG + <b>NH₃</b> · ยับยั้งด้วย GTP, ATP · กระตุ้นด้วย GDP, ADP",d:3000,run:A=>{A.to("#d1nh",304,120).to("#d1aa",300,0).to("#d1kg",300,0).txt("#d1aa text","Pyruvate").txt("#d1kg text","Glutamate").on("#d1gdh").later(900,B=>{B.off("#d1nh");B.txt("#d1kg text","α-KG");B.on("#d1nh3").pulse("#d1nh3");});}},
 {c:"NH₃ เป็นพิษ → ไปที่ตับเข้า <b>urea cycle</b>",run:A=>{A.off("#d1nh").txt("#d1kg text","α-KG").on("#d1nh3").txt("#d1n","NH₃ → ตับ → urea");}}
 ]},
{at:"urea",t:"Urea cycle ทีละขั้น",s:"16–18",an:"สายพานในโรงงาน: ornithine เป็นถาดที่วนกลับ รับ N ตัวแรกจาก NH₄⁺ ตัวที่สองจาก Asp แล้วปล่อยออกมาเป็น urea",
 svg:`<line x1="200" y1="44" x2="200" y2="290" stroke="${M}" stroke-width="2" stroke-dasharray="6 5"/>${T(100,34,"Mitochondria",{fs:13,c:M})}${T(340,34,"Cytosol",{fs:13,c:M})}
 ${PL("u2t",110,225,136,"Ornithine",G,{fs:11.5})}
 ${PL("u2in",80,70,124,"NH₄⁺ + HCO₃⁻",M,{h:1,fs:11})}${PL("u2cp",110,140,116,"Carbamoyl-P",O,{h:1,fs:11})}${T(110,112,"CPS I · 2 ATP",{fs:11,c:B,id:"u2cps",h:1})}
 ${PL("u2asp",420,66,64,"Asp",B,{h:1})}${PL("u2fum",420,238,88,"Fumarate",Y,{h:1})}${PL("u2urea",290,280,74,"Urea",C,{h:1})}
 ${T(330,190,"",{fs:11.5,c:Y,id:"u2n"})}`,
 steps:[
 {c:"Urea cycle อยู่ <b>2 ที่</b>: เริ่มใน <b>mitochondria</b> จบใน <b>cytosol</b> (ของตับ) · ornithine รออยู่",run:A=>A.hl("#u2t")},
 {c:"<b>CPS I</b>: NH₄⁺ + HCO₃⁻ + <b>2 ATP</b> → <b>carbamoyl phosphate</b> (N ตัวแรก)",run:A=>{A.on("#u2in,#u2cps").later(500,B=>B.on("#u2cp"));}},
 {c:"carbamoyl-P + ornithine → <b>citrulline</b>",d:2600,run:A=>{A.on("#u2in,#u2cps,#u2cp").to("#u2cp",0,85,900).later(900,B=>{B.off("#u2cp");B.txt("#u2t text","Citrulline");});}},
 {c:"citrulline ออกจาก mitochondria สู่ <b>cytosol</b>",d:2600,run:A=>{A.off("#u2in,#u2cps").txt("#u2t text","Citrulline").to("#u2t",200,-130,1300);}},
 {c:"+ <b>aspartate</b> (N ตัวที่สอง, ใช้ ATP) → <b>argininosuccinate</b>",d:3000,run:A=>{A.txt("#u2t text","Citrulline").to("#u2t",200,-130).on("#u2asp").to("#u2asp",-90,29,900).later(900,B=>{B.off("#u2asp");B.txt("#u2t text","Argininosuccinate");B.to("#u2t",250,-60,900);});}},
 {c:"แยกเป็น <b>fumarate</b> (→ TCA → OAA) + <b>arginine</b>",d:2800,run:A=>{A.txt("#u2t text","Argininosuccinate").to("#u2t",250,-60).on("#u2fum").later(500,B=>{B.txt("#u2t text","Arginine");B.to("#u2t",190,20,900);});}},
 {c:"<b>Arginase</b>: arginine → <b>urea</b> (ขับทางไต) + <b>ornithine</b> → กลับเข้า mitochondria รอบใหม่ · รวมใช้ <b>3 ATP</b>",d:3400,run:A=>{A.on("#u2fum").txt("#u2t text","Arginine").to("#u2t",190,20).on("#u2urea").pulse("#u2urea").later(700,B=>{B.txt("#u2t text","Ornithine");B.to("#u2t",0,0,1400);}).txt("#u2n","urea → ไต");}}
 ]}
];

/* ================= บท 13 · Nucleotide ================= */
ANS.bf13=[
{at:"pur",t:"สลาย purine → uric acid และจุดที่ allopurinol ออกฤทธิ์",s:"5–6, 31–36",an:"ขยะชิ้นใหญ่ย่อยไม่หมด: uric acid ค้างและตกผลึกในข้อ = gout · allopurinol = ปิดเตาเผา (xanthine oxidase)",
 svg:`${PL("p1a",80,60,96,"Adenine",G)}${PL("p1g",260,60,96,"Guanine",G)}
 ${AR("p1x1",80,76,80,122,{h:1})}${AR("p1x2",260,76,260,122,{h:1})}${T(84,104,"deamination",{fs:11,c:M,a:"start",id:"p1dl",h:1})}
 ${PL("p1h",80,140,116,"Hypoxanthine",B,{h:1})}${PL("p1x",260,140,96,"Xanthine",B,{h:1})}${PL("p1u",410,140,92,"Uric acid",Y,{h:1})}
 ${AR("p1y1",140,140,210,140,{h:1,c:O})}${AR("p1y2",310,140,362,140,{h:1,c:O})}
 ${T(240,190,"xanthine oxidase",{fs:12,c:O,id:"p1xo",h:1})}
 ${X("p1b1",175,140,{h:1})}${X("p1b2",336,140,{h:1})}${PL("p1dr",240,222,104,"Allopurinol",V,{h:1})}
 <g id="p1cr" style="opacity:0">${[[380,250],[400,262],[420,248],[440,264],[410,276]].map(p=>`<polygon points="${p[0]},${p[1]-8} ${p[0]+6},${p[1]} ${p[0]},${p[1]+8} ${p[0]-6},${p[1]}" fill="${Y}"/>`).join("")}</g>
 ${T(410,226,"ผลึกในข้อ",{fs:12,c:Y,id:"p1j",h:1})}`,
 steps:[
 {c:"Purine 2 ตัว: <b>adenine</b> และ <b>guanine</b>",run:A=>A.hl("#p1a,#p1g")},
 {c:"<b>Deamination</b>: A → <b>hypoxanthine</b> · G → <b>xanthine</b>",run:A=>A.on("#p1x1,#p1x2,#p1dl,#p1h,#p1x")},
 {c:"<b>Xanthine oxidase</b>: hypoxanthine → xanthine → <b>uric acid</b> · ขับทางปัสสาวะ · ไม่ได้ ATP",run:A=>A.on("#p1y1,#p1y2,#p1xo,#p1u")},
 {c:"uric acid ละลายน้ำน้อย · เกิน → ผลึก <b>monosodium urate</b> ในข้อ = <b>gout</b>",run:A=>{A.on("#p1cr,#p1j").pulse("#p1cr");}},
 {c:"<b>Allopurinol</b> (hypoxanthine analog) ยับยั้ง xanthine oxidase → uric acid ↓",run:A=>{A.on("#p1dr,#p1b1,#p1b2").off("#p1cr,#p1j").fill("#p1u rect","#5E6B7E");}}
 ]},
{at:"psyn",t:"Purine vs pyrimidine: ต่อวงก่อนหรือหลัง PRPP",s:"12–24",an:"purine = สร้างบ้านบนที่ดิน (PRPP) ทีละอิฐ · pyrimidine = ประกอบบ้านสำเร็จรูปก่อน แล้วยกไปวางบนที่ดิน",
 svg:`${T(120,30,"Purine",{fs:15,c:G})}${T(360,30,"Pyrimidine",{fs:15,c:C})}<line x1="240" y1="40" x2="240" y2="290" stroke="#2A4466"/>
 ${PL("y2pr",120,262,96,"PRPP",O)}${PL("y2pr2",360,262,96,"PRPP",O)}
 ${["Gln","Gly","Gln","Asp","CO₂","formyl"].map((l,i)=>PL("y2b"+i,i%2?150:90,226-Math.floor(i/2)*32,i>3?64:54,l,G,{h:1,fs:11})).join("")}
 ${PL("y2imp",120,150,120,"IMP (11 ขั้น)",G,{h:1})}${T(120,114,"→ AMP (ใช้ GTP)",{fs:11.5,c:M,id:"y2am",h:1})}${T(120,90,"→ GMP (ใช้ ATP)",{fs:11.5,c:M,id:"y2gm",h:1})}
 ${PL("y2in",360,70,130,"Gln + HCO₃⁻",M,{h:1,fs:11})}${T(360,100,"CPS II (cytosol)",{fs:11,c:B,id:"y2cps",h:1})}
 ${PL("y2cp",360,126,116,"Carbamoyl-P",O,{h:1,fs:11})}${PL("y2asp",440,160,52,"Asp",B,{h:1})}${PL("y2oro",360,190,96,"Orotate",C,{h:1})}`,
 steps:[
 {c:"ทั้งสองแบบต้องใช้ <b>PRPP</b> (ribose-5-P + ATP) แต่ใช้<b>คนละจังหวะ</b>",run:A=>A.hl("#y2pr,#y2pr2")},
 {c:"<b>Purine</b>: ต่ออะตอมทีละตัว<b>บน PRPP</b> · N จาก Gln 2 · Gly 1 · Asp 1 · C จาก HCO₃⁻ และ formyl-THF",d:3200,run:A=>{[0,1,2,3,4,5].forEach(i=>A.later(i*300,B=>B.on("#y2b"+i)));}},
 {c:"11 ขั้น ได้ <b>IMP</b> → AMP (ใช้ GTP) · GMP (ใช้ ATP)",run:A=>{A.off("#y2b0,#y2b1,#y2b2,#y2b3,#y2b4,#y2b5").on("#y2imp,#y2am,#y2gm");}},
 {c:"<b>Pyrimidine</b>: <b>CPS II</b> (cytosol) Gln + HCO₃⁻ → carbamoyl-P → + <b>Asp</b> → วง <b>orotate</b> (ยังไม่ต่อ PRPP)",d:3000,run:A=>{A.on("#y2in,#y2cps,#y2cp").on("#y2asp").to("#y2asp",-40,30,900).later(900,B=>{B.off("#y2asp");B.on("#y2oro");});}},
 {c:"แล้วค่อยต่อ <b>PRPP</b> → OMP → <b>UMP</b> → UTP → CTP",d:2800,run:A=>{A.on("#y2oro").to("#y2oro",0,72,1000).later(1000,B=>{B.txt("#y2oro text","UMP");B.off("#y2pr2");});}}
 ]},
{at:"dntp",t:"สร้าง dTMP และจุดที่ยาออกฤทธิ์",s:"25–29, 31–36",an:"methotrexate = ปิดอู่ซ่อม (DHFR) รถขน CH₃ (THF) กลับมาเติมไม่ได้ → สร้าง T ไม่ได้ → เซลล์แบ่งตัวไม่ได้",
 svg:`${PL("t3u",80,62,76,"dUMP",G)}${BX("t3ts",160,44,160,36,"Thymidylate synthase",{f:"#2D5A9A",s:B,fs:11.5})}${AR("t3a0",120,62,158,62,{})}${AR("t3a00",322,62,356,62,{h:1})}
 ${PL("t3t",400,62,76,"dTMP",G,{h:1})}
 ${PL("t3m",370,170,104,"CH₂-THF",C)}${PL("t3f2",110,170,64,"FH₂",O,{h:1})}${PL("t3f4",240,262,64,"FH₄",C,{h:1})}
 ${DOT("t3c",298,170,"CH₃",Y,{r:14,fs:9})}
 ${AR("t3a1",316,170,146,170,{h:1,c:O})}${AR("t3a2",120,186,205,252,{h:1,c:O})}${AR("t3a3",275,252,360,186,{h:1,c:O})}
 ${T(128,232,"DHFR · NADPH",{fs:11.5,c:O,id:"t3dl",a:"end",h:1})}${T(352,232,"+ CH₂",{fs:11.5,c:M,id:"t3cl",a:"start",h:1})}
 ${X("t3x1",160,218,{h:1})}${PL("t3mtx",80,286,130,"Methotrexate",V,{h:1,fs:11})}
 ${X("t3x2",339,62,{h:1})}${PL("t3fu",240,112,82,"5-FU",V,{h:1})}`,
 steps:[
 {c:"DNA ต้องใช้ <b>dTMP</b> · ได้จากการเติม CH₃ ให้ <b>dUMP</b>",run:A=>A.hl("#t3u")},
 {c:"<b>Thymidylate synthase</b> รับ CH₃ จาก <b>methylene-THF</b> → dUMP กลายเป็น <b>dTMP</b>",d:3000,run:A=>{A.to("#t3c",-58,-108,1200).later(1200,B=>{B.off("#t3c");B.on("#t3a00,#t3t");});}},
 {c:"THF เหลือเป็น <b>FH₂</b> → <b>DHFR</b> (ใช้ NADPH) เปลี่ยนกลับเป็น <b>FH₄</b> → รับ CH₂ ใหม่ วนต่อ",d:3000,run:A=>{A.off("#t3c").on("#t3a00,#t3t,#t3a1,#t3f2").later(600,B=>B.on("#t3a2,#t3dl,#t3f4")).later(1200,B=>B.on("#t3a3,#t3cl"));}},
 {c:"<b>Methotrexate</b>, aminopterin บล็อก <b>DHFR</b> (trimethoprim บล็อก DHFR ของแบคทีเรีย) → FH₄ หมด → สร้าง dTMP ไม่ได้",run:A=>{A.off("#t3c").on("#t3a00,#t3t,#t3a1,#t3f2,#t3a2,#t3dl,#t3f4,#t3a3,#t3cl").on("#t3x1,#t3mtx").fill("#t3t rect","#5E6B7E");}},
 {c:"<b>5-FU</b> → FdUMP บล็อก <b>thymidylate synthase</b> โดยตรง → ไม่มี dTMP → DNA สร้างไม่ได้ (ยามะเร็ง)",run:A=>{A.off("#t3c").on("#t3a00,#t3t,#t3a1,#t3f2,#t3a2,#t3dl,#t3f4,#t3a3,#t3cl,#t3x1,#t3mtx").on("#t3x2,#t3fu").fill("#t3t rect","#5E6B7E");}}
 ]}
];

/* ================= บท 14 · Nutrition ================= */
const FD=[[-55,144],[-44,144],[-123,170],[-112,170]];
ANS.bf14=[
{at:"en",t:"คำนวณพลังงานจากอาหาร",s:"30–31, 35",an:"carb กับ protein = เหรียญละ 4 · fat = เหรียญละ 9 · vitamin, mineral, น้ำ = 0 แต่ขาดไม่ได้เหมือนน้ำมันเครื่อง",
 svg:(()=>{let s=T(240,30,"อาหารทั้งวัน",{fs:14,c:M});
  const rows=[["Carbohydrate","350 g","× 4","e1c",G],["Fat","25 g","× 9","e1f",Y],["Protein","120 g","× 4","e1p",B]];
  rows.forEach((r,i)=>{const y=74+i*52;s+=PL("e1n"+i,90,y,130,r[0],r[4])+T(205,y+5,r[1],{fs:14})+T(270,y+5,r[2],{fs:14,c:Y,id:"e1x"+i,h:1})+T(300,y+5,"=",{fs:14,c:M,id:"e1q"+i,h:1})+T(440,y+5,"0",{fs:18,c:r[4],a:"end",id:r[3],h:1})+T(452,y+5,"kcal",{fs:11,c:M,a:"start",id:"e1k"+i,h:1});});
  s+=`<line x1="40" y1="232" x2="460" y2="232" stroke="#2F4C74" stroke-width="2"/>`+T(90,264,"รวม",{fs:15})+T(440,266,"0",{fs:22,c:Y,a:"end",id:"e1t",h:1})+T(452,266,"kcal",{fs:11,c:M,a:"start",id:"e1kt",h:1});
  return s;})(),
 steps:[
 {c:"วันนี้กิน carbohydrate <b>350 g</b> · fat <b>25 g</b> · protein <b>120 g</b>",run:A=>A.hl("#e1n0,#e1n1,#e1n2")},
 {c:"Carbohydrate <b>4 kcal/g</b> → 350 × 4 = <b>1,400</b>",run:A=>{A.on("#e1x0,#e1q0,#e1c,#e1k0").num("#e1c",0,1400,1100,v=>Math.round(v).toLocaleString());}},
 {c:"Fat <b>9 kcal/g</b> (มากสุด) → 25 × 9 = <b>225</b>",run:A=>{A.on("#e1x1,#e1q1,#e1f,#e1k1").num("#e1f",0,225,900);}},
 {c:"Protein <b>4 kcal/g</b> → 120 × 4 = <b>480</b>",run:A=>{A.on("#e1x2,#e1q2,#e1p,#e1k2").num("#e1p",0,480,900);}},
 {c:"รวม 1,400 + 225 + 480 = <b>2,105 kcal</b> · vitamin, mineral, น้ำ = 0 kcal",run:A=>{A.on("#e1t,#e1kt").num("#e1t",0,2105,1300,v=>Math.round(v).toLocaleString()).pulse("#e1t");}}
 ]},
{at:"fsv",t:"วิตามินละลายน้ำ vs ละลายไขมัน",s:"13–24",an:"ละลายน้ำ = บัญชีที่ถูกกวาดทิ้งทุกวัน (ขับทางปัสสาวะ) ต้องเติมทุกวัน · ละลายไขมัน = ฝากประจำ สะสมจนล้นเป็นพิษได้",
 svg:`${BX("v2body",120,60,240,170,"",{f:"#18324F",s:M,r:40})}${T(240,84,"ร่างกาย",{fs:13,c:M})}
 ${BX("v2fat",250,130,96,92,"",{f:"#3A3520",s:Y,r:20})}${T(298,150,"สะสม",{fs:12,c:Y})}
 ${BX("v2uri",14,222,110,58,"ปัสสาวะ",{f:"#1F3A44",s:C,fs:12,ly:16})}
 ${["B1","B2","C"].map((l,i)=>DOT("v2w"+i,60+i*34,34,l,C,{r:14,fs:10})).join("")}
 ${["A","D","E","K"].map((l,i)=>DOT("v2f"+i,330+i*34,34,l,Y,{r:14,fs:10})).join("")}
 ${T(100,62,"ละลายน้ำ",{fs:12,c:C,id:"v2lw"})}${T(380,62,"ละลายไขมัน",{fs:12,c:Y,id:"v2lf"})}
 ${PL("v2tox",420,262,104,"เกิน = พิษ",R,{h:1})}`,
 steps:[
 {c:"วิตามิน 2 กลุ่ม: <b>ละลายน้ำ</b> (B, C) · <b>ละลายไขมัน</b> (A D E K)",run:A=>A.hl("#v2lw,#v2lf")},
 {c:"<b>B, C</b> เข้าเลือด · ส่วนเกิน<b>ขับทางปัสสาวะ</b> → พิษน้อย แต่ต้องได้รับทุกวัน",d:3200,run:A=>{[0,1,2].forEach(i=>A.to("#v2w"+i,80-i*10,110,900).later(1100,B=>B.to("#v2w"+i,-21-4*i,228,900)));}},
 {c:"<b>A D E K</b> ดูดซึมพร้อมไขมัน → <b>สะสม</b>ในร่างกาย",d:3000,run:A=>{[0,1,2].forEach(i=>A.to("#v2w"+i,-21-4*i,228));[0,1,2,3].forEach(i=>A.to("#v2f"+i,FD[i][0],FD[i][1],1100));}},
 {c:"กินมากเกิน → สะสมจน<b>เป็นพิษ</b> (hypervitaminosis A, D)",run:A=>{[0,1,2].forEach(i=>A.to("#v2w"+i,-21-4*i,228));[0,1,2,3].forEach(i=>A.to("#v2f"+i,FD[i][0],FD[i][1]));A.on("#v2tox").pulse("#v2fat");}},
 {c:"ขาดแล้วเป็นอะไร: B1 <b>เหน็บชา</b> · C <b>scurvy</b> · A <b>ตาบอดกลางคืน</b> · D <b>rickets</b> · K <b>เลือดออกง่าย</b>",run:A=>{[0,1,2].forEach(i=>A.to("#v2w"+i,-21-4*i,228));[0,1,2,3].forEach(i=>A.to("#v2f"+i,FD[i][0],FD[i][1]));A.on("#v2tox");}}
 ]}
];
})();
