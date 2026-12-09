window.CH={id:"bf09",no:"9–10",title:"CHO metabolism",h1:"<span>CHO metabolism</span> · คาร์โบไฮเดรต",
sub:"การย่อย · glycolysis · ชะตาของ pyruvate · Krebs · ETC · สรุป ATP · PPP · gluconeogenesis · glyoxylate · photosynthesis · glycogen · โรค",
src:"Week 9-10 · เมทาบอลิซึมของคาร์โบไฮเดรต",pages:56,accent:"#0F6B57",
topics:[
{id:"dig",t:"ภาพรวม & การย่อย",h:"ภาพรวมและการย่อยคาร์โบไฮเดรต",lede:"⭐ บทนี้ออกมากที่สุด (ข้อ 25–37) + ข้อเขียน 3 คะแนน",b:[
 {k:"star",t:"เน้น: ผลิตภัณฑ์จากการย่อยสลายแต่ละวิถี · เอนไซม์ผันกลับ / ไม่ผันกลับ · การสร้าง ATP"},
 {k:"table",h:"Catabolism vs Anabolism ของ CHO",s:"2",head:["Catabolism","Anabolism"],rows:[["Glycolysis","Gluconeogenesis"],["Citric acid cycle","Glyoxylate cycle"],["Pentose phosphate pathway","CO₂ fixation (Calvin cycle)"]]},
 {k:"table",h:"เอนไซม์ย่อยคาร์โบไฮเดรต",s:"3",quiz:true,head:["Enzyme","Source","Substrate","Product"],rows:[["α-Amylase","Salivary gland, pancreas","Starch, glycogen","Oligosaccharides"],["Dextrinase","Small intestine","Dextrins","Glucose"],["Isomaltase","Small intestine","α-1,6-glucosides","Glucose"],["Lactase","Small intestine","Lactose","Galactose + glucose"],["Maltase","Small intestine","Maltose","Glucose"],["Sucrase","Small intestine","Sucrose","Fructose + glucose"],["Trehalase","Small intestine","Trehalose","Glucose"]]},
 {k:"warn",t:"ขาด <b>lactase</b> → lactose intolerance (ท้องอืดเมื่อดื่มนม)",s:"3, 54"},
 {k:"match",h:"จับคู่ substrate → product",pairs:[["Sucrose","fructose + glucose"],["Lactose","galactose + glucose"],["Maltose","glucose 2 หน่วย"],["Starch (α-amylase)","oligosaccharides"]]}
]},
{id:"gly",t:"Glycolysis",h:"Glycolysis (EMP pathway): glucose → 2 pyruvate",lede:"เกิดใน cytoplasm · ไม่ใช้ O₂ · สุทธิ 2 ATP + 2 NADH + 2 pyruvate",b:[
 {k:"flow",h:"10 ขั้นของ glycolysis",s:"6–8",nodes:[
  ["Glucose → G6P","hexokinase","ใช้ ATP 1 · <b>ไม่ผันกลับ</b> · hexokinase ถูกยับยั้งด้วย G6P","6, 8","−ATP · ไม่ผันกลับ","hot"],
  ["G6P → F6P","isomerase","phosphoglucose isomerase [ข้อมูลเสริม: ชื่อเอนไซม์]","6"],
  ["F6P → F1,6BP","PFK","phosphofructokinase ใช้ ATP 1 · <b>ไม่ผันกลับ</b> · กระตุ้น: AMP, ADP, F2,6BP · ยับยั้ง: ATP, citrate","6, 8","−ATP · ไม่ผันกลับ","hot"],
  ["F1,6BP → DHAP + G3P","aldolase","แยก hexose (6C) เป็น triose (3C) 2 ตัว [ข้อมูลเสริม: aldolase]","7"],
  ["DHAP ⇌ G3P","triose phosphate isomerase","ทำให้ได้ G3P 2 โมเลกุล — จบ Phase I (ใช้ 2 ATP)","7"],
  ["G3P → 1,3-BPG","G3P dehydrogenase","ได้ <b>NADH</b> (×2) · 1,3-BPG เป็นสารพลังงานสูง","7","+2 NADH","gain"],
  ["1,3-BPG → 3-PG","phosphoglycerate kinase","<b>substrate-level phosphorylation</b> ได้ ATP (×2)","7","+2 ATP","gain"],
  ["3-PG → 2-PG","mutase","phosphoglycerate mutase [ข้อมูลเสริม]","6"],
  ["2-PG → PEP","enolase","ได้ PEP สารพลังงานสูง [ข้อมูลเสริม: enolase]","7"],
  ["PEP → Pyruvate","pyruvate kinase","substrate-level ได้ ATP (×2) · <b>ไม่ผันกลับ</b> · กระตุ้น: AMP, ADP, F1,6BP · ยับยั้ง: ATP, alanine, acetyl CoA","7–8","+2 ATP · ไม่ผันกลับ","gain"]]},
 {k:"table",h:"ทำบัญชี ATP ของ glycolysis",s:"4, 7",head:["Phase","ATP","NADH"],rows:[["Phase I (glucose → 2 triose)","−2",""],["Phase II (2 triose → 2 pyruvate)","+4","+2"],["สุทธิ","<b>+2</b>","<b>+2</b>"]]},
 {k:"table",h:"การควบคุม glycolysis",s:"8",quiz:true,head:["Enzyme","Activator","Inhibitor"],rows:[["Hexokinase","–","Glucose-6-phosphate"],["Phosphofructokinase","AMP, ADP, F2,6BP","ATP, citrate"],["Pyruvate kinase","AMP, ADP, F1,6BP","ATP, alanine, acetyl CoA"]]},
 {k:"table",h:"ใช้น้ำตาลอื่น",s:"5",head:["น้ำตาล","เอนไซม์ → ผลิตภัณฑ์"],rows:[["Fructose","Hexokinase → F6P"],["Mannose","Hexokinase → Man-6-P → phosphomannose isomerase → F6P"],["Galactose","Galactokinase → Gal-1-P · uridyl transferase (Gal-1-P + UDP-Glc → UDP-Gal + Glc-1-P) · UDP-glucose 4-epimerase (UDP-Gal → UDP-Glc)"]]},
 {k:"ana",t:"Glycolysis = ลงทุนก่อนได้กำไร: จ่าย 2 ATP ในครึ่งแรก (ต้นทุน) แล้วได้คืน 4 ATP ในครึ่งหลัง → กำไรสุทธิ 2 ATP [ข้อมูลเสริม]"}
]},
{id:"pyr",t:"ชะตาของ pyruvate",h:"Pyruvate ไปได้ 3 ทาง",b:[
 {k:"table",s:"9–13",quiz:true,head:["ทาง","สภาวะ / ที่เกิด","เอนไซม์","ผลิตภัณฑ์"],rows:[["1. Aerobic oxidation","มี O₂ · NADH ไป ETC","Pyruvate dehydrogenase","Acetyl CoA + CO₂ + NADH → TCA"],["2. Lactate formation","ขาด O₂ · กล้ามเนื้อลาย · lactic acid bacteria","Lactate dehydrogenase (ใช้ NADH)","Lactate + NAD⁺ (ได้ 2 ATP จาก glycolysis)"],["3. Alcohol fermentation","ยีสต์ (Saccharomyces cerevisiae)","Pyruvate decarboxylase (TPP) → alcohol dehydrogenase (NADH)","Acetaldehyde + CO₂ → ethanol"]]},
 {k:"sort",h:"สถานการณ์นี้ pyruvate ไปทางไหน",bins:["Acetyl CoA","Lactate","Ethanol"],items:[["วิ่งเร็วจนกล้ามเนื้อขาด O₂ เป็นตะคริว",1,"lactic acid fermentation ในกล้ามเนื้อลาย"],["หมักไวน์และเบียร์",2,"ยีสต์"],["ทำโยเกิร์ต แหนม กิมจิ",1,"lactic acid bacteria"],["เซลล์ตับที่มี O₂ เพียงพอ",0,"pyruvate dehydrogenase → TCA"],["ขนมปังขึ้นฟู",2,"ยีสต์ปล่อย CO₂"],["เดินเร็วสบายๆ ออกกำลังแบบแอโรบิก",0,"aerobic"]]},
 {k:"note",h:"ทำไมต้องสร้าง lactate / ethanol",s:"10, 13",t:"เพื่อ <b>re-oxidize NADH → NAD⁺</b> ให้ glycolysis เดินต่อได้เมื่อไม่มี O₂ · การหมักไม่ผ่าน Krebs cycle และ ETC จึงได้เพียง 2 ATP"},
 {k:"cards",h:"Lactic acid bacteria ในชีวิตจริง",s:"12",items:[["นมหมัก","โยเกิร์ต นมเปรี้ยว เนยแข็ง"],["เนื้อหมัก","แหนม ไส้กรอกเปรี้ยว salami"],["ผักผลไม้ดอง","กิมจิ แตงดอง sauerkraut"],["ถั่วเหลือง","ซีอิ๊ว เต้าเจี้ยว"]]}
]},
{id:"tca",t:"Krebs cycle",h:"Krebs cycle (TCA, citric acid cycle)",lede:"เกิดใน mitochondrial matrix · acetyl CoA ถูกสลายเป็น CO₂ ได้ NADH, FADH₂, GTP",b:[
 {k:"flow",h:"8 ขั้นของ Krebs cycle",s:"14–16",cycle:"OAA กลับมารับ acetyl CoA ใหม่",nodes:[
  ["Acetyl CoA + OAA → Citrate","citrate synthase","รวม 2C + 4C = 6C [ข้อมูลเสริม: ชื่อเอนไซม์ทุกขั้น]","14"],
  ["Citrate → Isocitrate","aconitase","จัดเรียงโมเลกุลใหม่","14"],
  ["Isocitrate → α-KG","isocitrate DH","ได้ NADH + CO₂","14","+NADH +CO₂","gain"],
  ["α-KG → Succinyl CoA","α-KG DH complex","ได้ NADH + CO₂ · ใช้ TPP (ตารางวิตามินบท 8)","14","+NADH +CO₂","gain"],
  ["Succinyl CoA → Succinate","succinyl CoA synthetase","ได้ GTP (substrate-level)","14","+GTP","gain"],
  ["Succinate → Fumarate","succinate DH","ได้ FADH₂ (เป็นส่วนของ complex II)","14","+FADH₂","gain"],
  ["Fumarate → Malate","fumarase","เติมน้ำ","14"],
  ["Malate → OAA","malate DH","ได้ NADH · OAA กลับเข้ารอบใหม่","14","+NADH","gain"]]},
 {k:"note",h:"สมการรวม (2 acetyl CoA ต่อ 1 glucose)",s:"14",t:"2 Acetyl CoA + 6H₂O + 6NAD⁺ + 2FAD + 2GDP + 2Pi → <b>4CO₂ + 6NADH + 6H⁺ + 2FADH₂ + 2GTP</b>"},
 {k:"ana",t:"Krebs cycle = ม้าหมุน: OAA เป็นที่นั่งที่วนกลับมารับผู้โดยสาร (acetyl CoA) ใหม่ทุกรอบ ระหว่างทางโยน CO₂ ทิ้ง 2 ตัว และแจกคูปอง NADH 3 · FADH₂ 1 · GTP 1 [ข้อมูลเสริม]"}
]},
{id:"etc",t:"ETC & chemiosmosis",h:"Electron transport chain และ chemiosmosis",b:[
 {k:"flow",h:"เส้นทางอิเล็กตรอน",s:"17",v:false,nodes:[["NADH → Complex I","","NADH ส่ง e⁻ เข้าที่ complex I","17"],["FADH₂ → Complex II","","FADH₂ ส่ง e⁻ เข้าที่ complex II (ข้าม complex I)","17"],["CoQ","ubiquinone","ตัวพา e⁻ จาก complex I/II ไป III","17"],["Complex III","","รับ e⁻ จาก CoQ ส่งต่อ (cytochrome) [ข้อมูลเสริม]","17"],["Complex IV","","ส่ง e⁻ ให้ O₂ · จุดที่ cyanide/CO ยับยั้ง [ข้อมูลเสริม]","17"],["O₂","ตัวรับ e⁻ ตัวสุดท้าย","O₂ รับ e⁻ → H₂O · ต้องมี O₂ จึงเรียก respiratory chain (aerobic)","18","รับ e⁻","gain"]]},
 {k:"cards",s:"17–20",items:[["ที่เกิด","เยื่อหุ้มชั้นใน (inner membrane) ของ mitochondria"],["Chemiosmosis","e⁻ ไหลใน ETC → ปั๊ม H⁺ จาก matrix ไป intermembrane space → H⁺ ไหลกลับผ่าน <b>ATP synthase</b> → ATP (proton-motive force)"],["ผลผลิต (ตามสไลด์)","NADH → <b>3 ATP</b> · FADH₂ → <b>2 ATP</b>"]]},
 {k:"table",h:"Shuttle นำ NADH ไซโทพลาสซึมเข้า mitochondria",s:"19",quiz:true,head:["Shuttle","ผล"],rows:[["Malate–Aspartate shuttle","NADH + H⁺ → 3 ATP (ส่งเป็น NADH)"],["Glycerol 3-phosphate shuttle","NADH + H⁺ → 2 ATP (ส่งเป็น FADH₂)"]]},
 {k:"table",h:"ยา / สารพิษที่ยับยั้ง ETC",s:"20",head:["สาร","กลุ่ม"],rows:[["2,4-Dinitrophenol, dicumarol","uncoupler [ข้อมูลเสริม: กลไก]"],["Oligomycin","ยับยั้ง ATP synthase [ข้อมูลเสริม]"],["Antimycin","ยับยั้ง complex III [ข้อมูลเสริม]"],["Cyanide, carbon monoxide","ยับยั้ง complex IV [ข้อมูลเสริม]"]]},
 {k:"ana",t:"ETC = เขื่อนผลิตไฟฟ้า: e⁻ เป็นแรงปั๊มน้ำ (H⁺) ขึ้นไปเก็บหลังเขื่อน แล้วปล่อยน้ำไหลผ่านกังหัน (ATP synthase) เพื่อปั่นไฟ (ATP) · cyanide = อุดทางน้ำออก ระบบหยุดทั้งเขื่อน [ข้อมูลเสริม]"}
]},
{id:"atp",t:"สรุป ATP ⭐",h:"1 glucose ได้กี่ ATP",lede:"⭐ ข้อเขียน/ปรนัย: คำนวณ ATP ต่อขั้น",b:[
 {k:"calc",type:"glc",h:"ลองสลับ shuttle"},
 {k:"table",s:"22",quiz:true,head:["ขั้น","ATP ใช้","Substrate-level","ตัวรับ e⁻","CO₂"],rows:[["Glycolysis","−2 ATP","4 ATP","2 NADH","–"],["Pyruvate oxidation","–","–","2 NADH","2"],["Krebs cycle","–","2 GTP (ATP)","6 NADH · 2 FADH₂","4"],["ETS","–","–","10 NADH = 30 · 2 FADH₂ = 4","–"],["รวม","−2","6","34 (oxidative)","6"]]},
 {k:"warn",t:"สไลด์ 21–22 เขียนหัวข้อว่า “1 NADH = 2.5 ATP, 1 FADH₂ = 1.5 ATP” แต่ตัวเลขที่คำนวณใช้ 3 และ 2 จนได้ <b>38 ATP</b> (หรือ 36 ถ้าใช้ glycerol 3-P shuttle) — ตอบตามตัวเลขที่สไลด์คำนวณ · ถ้าใช้ 2.5/1.5 จะได้ประมาณ 30–32 ATP [ข้อมูลเสริม]",s:"21–22"},
 {k:"note",h:"สมการรวม",s:"15",t:"C₆H₁₂O₆ + 6O₂ + 38ADP + 38Pi → 6CO₂ + 6H₂O + 38ATP (หรือ 36 ATP) · เทียบ fermentation ได้เพียง 2 ATP"}
]},
{id:"ppp",t:"Pentose phosphate pathway",h:"Pentose phosphate pathway (PPP)",lede:"สร้าง NADPH (ใช้สังเคราะห์ fatty acid / sterol) และ ribose-5-phosphate (ใช้สร้าง nucleotide)",b:[
 {k:"flow",h:"Oxidative stage → NADPH",s:"23",nodes:[["G6P → 6-phosphogluconolactone","glucose-6-phosphate dehydrogenase","ได้ NADPH · ขั้นที่ถูกควบคุม (กระตุ้นด้วย NADP⁺ สูง)","23, 25","+NADPH","gain"],["→ 6-phosphogluconate","lactonase","gluconolactonase","23"],["→ Ribulose-5-P + CO₂","6-phosphogluconate DH","ได้ NADPH อีก 1 + CO₂","23","+NADPH","gain"],["Ru5P → R5P / X5P","isomerase / epimerase","phosphopentose isomerase → ribose-5-P · ribulose-P 3-epimerase → xylulose-5-P","23"]]},
 {k:"note",h:"สมการ oxidative stage",s:"23",t:"G6P + 2NADP⁺ + H₂O → Ribulose-5-P + CO₂ + 2NADPH + 2H⁺"},
 {k:"cards",h:"Non-oxidative stage (carbon shuffling)",s:"24",items:[["Transketolase","ย้ายหน่วย <b>2C</b> · ใช้ <b>TPP</b>"],["Transaldolase","ย้ายหน่วย <b>3C</b>"],["เชื่อม glycolysis","R5P + 2X5P → 2F6P + G3P · เปลี่ยน pentose เป็น hexose ได้"],["ปฏิกิริยา","C5 + C5 ⇌ C3 + C7 · C7 + C3 ⇌ C4 + C6 · C5 + C4 ⇌ C3 + C6"]]},
 {k:"note",h:"การควบคุม",s:"25",t:"ควบคุมที่ระดับ <b>NADP⁺</b> ในขั้น dehydrogenation ของ G6P → 6-phosphogluconolactone · NADP⁺ สูง → กระตุ้น"},
 {k:"ana",t:"PPP = โรงงานผลิต “NADPH” (แบตเตอรี่สำหรับงานก่อสร้าง) และ “ribose” (อิฐสร้าง DNA/RNA) แทนที่จะผลิต ATP [ข้อมูลเสริม]"}
]},
{id:"gng",t:"Gluconeogenesis",h:"Gluconeogenesis: สร้าง glucose จากสารที่ไม่ใช่คาร์โบไฮเดรต",lede:"เกิดในตับ (และไต) · รักษาระดับ glucose ในเลือด",b:[
 {k:"cards",h:"สารตั้งต้น",s:"27",items:[["Lactate","จากกล้ามเนื้อที่ทำงานหนัก"],["Glycerol","จากการสลาย lipid"],["Amino acids","จากอาหารและการสลายโปรตีน (ส่วนใหญ่ alanine)"]]},
 {k:"table",h:"Bypass 3 ขั้นที่ไม่ผันกลับของ glycolysis",s:"27–28",quiz:true,head:["Glycolysis (ไม่ผันกลับ)","Gluconeogenesis ใช้แทน"],rows:[["Hexokinase: glucose → G6P","G6P → glucose (glucose 6-phosphatase [ข้อมูลเสริม: ชื่อเอนไซม์])"],["PFK: F6P → F1,6BP","F1,6BP → F6P (fructose 1,6-bisphosphatase [ข้อมูลเสริม])"],["Pyruvate kinase: PEP → pyruvate","Pyruvate → OAA → PEP (pyruvate carboxylase + PEP carboxykinase [ข้อมูลเสริม])"]]},
 {k:"note",h:"พลังงานที่ใช้",s:"28",t:"2 NADH · 4 ATP · 2 GTP ต่อ glucose 1 โมเลกุล (ATP ใช้ที่ pyruvate carboxylase และ phosphoglycerate kinase อย่างละ 2)"},
 {k:"flow",h:"Cori cycle (ตับ ⇄ กล้ามเนื้อ)",s:"30",v:false,cycle:"วนซ้ำ",nodes:[["กล้ามเนื้อ: glucose → lactate","anaerobic glycolysis","กล้ามเนื้อทำงานหนักขาด O₂ ได้ lactate","30"],["Lactate ไปตับทางเลือด","","lactate ถูกส่งออกทางกระแสเลือด","30"],["ตับ: lactate → pyruvate → glucose","LDH + gluconeogenesis","LDH เปลี่ยน lactate → pyruvate แล้วสร้าง glucose","30"],["Glucose กลับไปกล้ามเนื้อ","","glucose กลับไปใช้เป็นพลังงานใหม่","30"]]},
 {k:"warn",t:"สไลด์ 27 เขียนว่า “Reversible reactions ของ glycolysis คือ PFK, PK, hexokinase” แต่บรรทัดเดียวกันอธิบายว่าเร่ง<b>ขั้นที่ไม่ผันกลับ</b> — ที่ถูกคือ 3 เอนไซม์นี้เป็นขั้น <b>irreversible</b> จึงต้อง bypass",s:"27"}
]},
{id:"glx",t:"Glyoxylate cycle",h:"Glyoxylate cycle",b:[
 {k:"cards",s:"32",items:[["พบใน","พืช สาหร่าย และ bacteria บางชนิด · เกิดใน glyoxysome"],["หน้าที่","เปลี่ยน acetyl CoA (2C) → succinate (4C) → OAA → glucose (gluconeogenesis)"],["สมการ","2 Acetyl CoA + NAD⁺ → succinate + NADH + H⁺ + 2CoA-SH"],["Acetate thiokinase","(acetyl CoA synthetase) Acetate + CoA-SH + ATP → Acetyl CoA + AMP + PPi"]]},
 {k:"note",t:"สัตว์ไม่มี glyoxylate cycle จึงเปลี่ยน acetyl CoA (จากไขมัน) เป็น glucose ไม่ได้ [ข้อมูลเสริม: เชื่อมบท 11]"}
]},
{id:"ps",t:"Photosynthesis",h:"การสังเคราะห์แสง",b:[
 {k:"cards",h:"รงควัตถุ",s:"33–34",items:[["Chlorophyll","a และ b"],["Accessory pigment","carotenoids, xanthophyll"],["Chloroplast","plastid สีเขียว มีเยื่อหุ้ม 2 ชั้น"]]},
 {k:"table",h:"Photosystem",s:"35",head:["","PS I","PS II"],rows:[["ความยาวคลื่น","700 nm","680 nm"],["องค์ประกอบหลัก","Chlorophyll a","Chlorophyll b + a + accessory pigment"]]},
 {k:"table",h:"Photophosphorylation",s:"36",quiz:true,head:["แบบ","ระบบที่ใช้","ผลผลิต"],rows:[["Cyclic","PS I เท่านั้น","ATP"],["Non-cyclic","PS I + PS II + photolysis ของน้ำ (Hill reaction)","NADPH + H⁺ + ATP + O₂"]]},
 {k:"flow",h:"Calvin cycle (ใน stroma)",s:"39–41",cycle:"สร้าง RuBP ใหม่",nodes:[["Carboxylation","Rubisco","CO₂ + RuBP → 6C ไม่เสถียร → 2 PGA (3-phosphoglycerate)","41"],["Reduction","ATP + NADPH","PGA → PGAL (glyceraldehyde-3-P)","41"],["Regeneration","ATP","PGAL ส่วนหนึ่งสร้าง RuBP กลับคืน ส่วนที่เหลือเป็น glucose, starch, cellulose","40"]]},
 {k:"note",h:"สมการ Calvin cycle",s:"39",t:"6CO₂ + 18ATP + 12NADPH + 12H₂O → C₆H₁₂O₆ + 18ADP + 18Pi + 12NADP⁺"},
 {k:"table",h:"C3 · C4 · CAM",s:"44–48",quiz:true,head:["","C3","C4","CAM"],rows:[["ตัวอย่าง","ข้าว ข้าวสาลี ข้าวบาร์เลย์ ถั่ว","อ้อย ข้าวโพด","ตะบองเพชร สับปะรด ว่านหางจระเข้"],["ตรึง CO₂","1 ครั้ง กับ RuBP → PGA (3C)","2 ครั้ง: mesophyll → 4C แล้ว bundle sheath → RuBP","กลางคืนด้วย PEP carboxylase → OAA → malate เก็บใน vacuole · กลางวันเข้า Calvin"],["สารแรก","PGA (3C)","OAA (4C)","OAA (4C)"]]},
 {k:"warn",t:"<b>Photorespiration</b>: Rubisco จับ O₂ แทน CO₂ กับ RuBP → ตรึง CO₂ ลดลง → glucose ลดลง",s:"47"}
]},
{id:"glyc",t:"Glycogen",h:"Glycogen metabolism",b:[
 {k:"flow",h:"การสลาย glycogen",s:"50–51",nodes:[["Glycogen phosphorylase","phosphorolysis","ตัด glucose จากปลาย non-reducing end ด้วย Pi → <b>glucose-1-P</b> · ตัดไม่ได้ใน 4 หน่วยที่ใกล้จุดแตกกิ่ง α1→6","50"],["Debranching: transferase","ย้าย 3 หน่วย","ย้าย glucose 3 หน่วยไปต่อที่สาย α1→4","51"],["Debranching: α1→6 glucosidase","ตัดกิ่ง","ตัด glucose ที่ α1→6 ออก ทำให้กิ่งหายไป","51"]]},
 {k:"flow",h:"การสร้าง glycogen",s:"52–53",nodes:[["Glc-1-P + UTP → UDP-glucose","UDP-glucose pyrophosphorylase","UDP-glucose = active form ของ glucose","52, 42"],["Glycogen synthase","ต่อ α1→4","นำ glucose จาก UDP-glucose ต่อที่ปลาย non-reducing end","52"],["Branching enzyme","amylo-1,4→1,6-transglycosylase","ย้ายสาย 6–7 หน่วยไปต่อที่ C-6 ด้วยพันธะ α1→6","53"]]},
 {k:"note",h:"โรคสะสม glycogen ในสไลด์",s:"56",t:"Her’s disease (ตับ) · Type V (กล้ามเนื้อ) · Cori’s disease"}
]},
{id:"dis",t:"โรค",h:"โรคจาก carbohydrate metabolism",b:[
 {k:"table",s:"53–55",quiz:true,head:["โรค","เอนไซม์ที่ขาด","ผล"],rows:[["Galactosemia","Galactose-1-phosphate uridyl transferase","ใช้ galactose ไม่ได้ · อาเจียน ท้องเสีย · galactitol เกาะเลนส์ตา → ต้อ · รักษา: เลี่ยงนม / lactose-free formula"],["Lactose intolerance","Lactase","ย่อย lactose ไม่ได้ → ท้องอืด"],["Fructosuria","Fructokinase","fructose สะสมในเลือดและออกทางปัสสาวะ"],["Fructose intolerance","Phosphofructoaldolase (ตามสไลด์)","F-1-P สะสมในตับ ไต ลำไส้เล็ก"]]},
 {k:"match",h:"จับคู่โรคกับเอนไซม์",pairs:[["Galactosemia","Gal-1-P uridyl transferase"],["Fructosuria","Fructokinase"],["Lactose intolerance","Lactase"],["Fructose intolerance","Phosphofructoaldolase"]]}
]}
],
lessons:[
{t:"ภาพรวม & การย่อย",s:"2–3",star:"บท CHO ออกมากที่สุด ข้อ 25–37",pts:["Catabolism: glycolysis, TCA, PPP · Anabolism: gluconeogenesis, glyoxylate, Calvin","α-Amylase (น้ำลาย, ตับอ่อน): starch → oligosaccharides","Lactase → galactose + glucose · Sucrase → fructose + glucose · Maltase → glucose"],q:{q:"เอนไซม์ใดย่อย sucrose",o:["Sucrase","Lactase","Maltase","Trehalase"],a:0,e:"sucrose → fructose + glucose"}},
{t:"Glycolysis 2 phases",s:"4, 7",pts:["Phase I: glucose → 2 triose (G3P/DHAP) ใช้ 2 ATP","Phase II: ได้ 4 ATP + 2 NADH + 2 pyruvate","สารพลังงานสูง: 1,3-BPG และ PEP","สุทธิ: 2 ATP + 2 NADH"],q:{q:"Glycolysis ให้ ATP สุทธิกี่โมเลกุลต่อ glucose",o:["2","4","36","38"],a:0,e:"4 − 2 = 2"}},
{t:"เอนไซม์ไม่ผันกลับ ⭐",s:"8, 27",star:"เอนไซม์ผันกลับ/ไม่ผันกลับ",pts:["Hexokinase · PFK · Pyruvate kinase = 3 ขั้น irreversible","Hexokinase ถูกยับยั้งด้วย G6P","PFK: + AMP, ADP, F2,6BP · − ATP, citrate","PK: + AMP, ADP, F1,6BP · − ATP, alanine, acetyl CoA"],q:{q:"สารใดยับยั้ง phosphofructokinase",o:["ATP และ citrate","AMP และ ADP","F2,6BP","Glucose"],a:0,e:"พลังงานเหลือ → ชะลอ glycolysis"}},
{t:"ชะตาของ pyruvate",s:"9–13",pts:["มี O₂: pyruvate dehydrogenase → acetyl CoA + CO₂ + NADH","กล้ามเนื้อขาด O₂: LDH → lactate (ตะคริว)","ยีสต์: pyruvate decarboxylase (TPP) → acetaldehyde + CO₂ → alcohol DH → ethanol","การหมักเพื่อ re-oxidize NADH → NAD⁺ · ได้ 2 ATP"],q:{q:"เอนไซม์ใดในยีสต์ต้องใช้ TPP",o:["Pyruvate decarboxylase","Alcohol dehydrogenase","Lactate dehydrogenase","Hexokinase"],a:0,e:"pyruvate decarboxylase ใช้ TPP"}},
{t:"Krebs cycle",s:"14",pts:["ต่อ 2 acetyl CoA: 4 CO₂ · 6 NADH · 2 FADH₂ · 2 GTP","OAA + acetyl CoA → citrate · OAA ถูกสร้างกลับ (cyclic)","Succinate DH ได้ FADH₂ · succinyl CoA ได้ GTP"],q:{q:"Krebs cycle 1 รอบ (1 acetyl CoA) ได้ NADH กี่โมเลกุล",o:["3","6","2","1"],a:0,e:"2 acetyl CoA ได้ 6 NADH → 1 รอบได้ 3"}},
{t:"ETC & chemiosmosis",s:"17–20",pts:["Inner membrane ของ mitochondria · complex I–IV","NADH → I → CoQ → III → IV → O₂ · FADH₂ → II → CoQ","H⁺ ถูกปั๊มไป intermembrane space แล้วไหลกลับผ่าน ATP synthase","NADH = 3 ATP · FADH₂ = 2 ATP (ตามสไลด์)","ยับยั้ง: 2,4-DNP, dicumarol, oligomycin, antimycin, cyanide, CO"],q:{q:"ตัวรับอิเล็กตรอนตัวสุดท้ายของ ETC คือ",o:["O₂","NAD⁺","CoQ","Complex I"],a:0,e:"O₂ → H₂O"}},
{t:"สรุป ATP ⭐",s:"19–22",star:"ข้อเขียน CHO 3 คะแนน",pts:["Glycolysis 2 ATP + 2 NADH · Pyruvate ox 2 NADH · Krebs 2 GTP + 6 NADH + 2 FADH₂","10 NADH × 3 = 30 · 2 FADH₂ × 2 = 4 · substrate-level 4 (สุทธิ 2+2)","รวม <b>38 ATP</b> (malate-aspartate) หรือ <b>36</b> (glycerol 3-P shuttle)"],q:{q:"ถ้าใช้ glycerol 3-phosphate shuttle จะได้ ATP รวมเท่าใด (ตามสไลด์)",o:["36","38","34","32"],a:0,e:"2 NADH ไซโทพลาสซึมได้ 4 แทน 6"}},
{t:"PPP",s:"23–25",pts:["สร้าง NADPH + ribose-5-P","Oxidative: G6PD → lactonase → 6PGD → isomerase/epimerase","Non-oxidative: transketolase (2C, TPP) · transaldolase (3C)","ควบคุมด้วย NADP⁺ ที่ขั้น G6PD"],q:{q:"เอนไซม์ใดใน PPP ใช้ TPP",o:["Transketolase","Transaldolase","G6PD","Lactonase"],a:0,e:"transketolase ย้าย 2C ด้วย TPP"}},
{t:"Gluconeogenesis",s:"27–31",pts:["สร้าง glucose จาก lactate, glycerol, amino acids (alanine) ในตับ/ไต","Bypass hexokinase, PFK, PK","ใช้ 2 NADH, 4 ATP, 2 GTP","Cori cycle: lactate จากกล้ามเนื้อ → ตับ → glucose"],q:{q:"Cori cycle คือวงจรระหว่างอวัยวะใด",o:["ตับกับกล้ามเนื้อ","ตับกับไต","ไตกับสมอง","ลำไส้กับตับ"],a:0,e:"glucose–lactate"}},
{t:"Glyoxylate & photosynthesis",s:"32–48",pts:["Glyoxylate: พืช/สาหร่าย/บางแบคทีเรีย · glyoxysome · acetyl CoA → succinate","PS I 700 nm · PS II 680 nm · cyclic ได้ ATP · non-cyclic ได้ NADPH + ATP + O₂","Calvin: Rubisco · carboxylation → reduction → regeneration","C3 ข้าว · C4 อ้อย ข้าวโพด · CAM สับปะรด กระบองเพชร · photorespiration ลด glucose"],q:{q:"พืช CAM ตรึง CO₂ ครั้งแรกในช่วงเวลาใด",o:["กลางคืน","กลางวัน","ตลอดเวลาเท่ากัน","เฉพาะตอนเช้า"],a:0,e:"กลางคืนด้วย PEP carboxylase"}},
{t:"Glycogen",s:"50–53",pts:["สลาย: glycogen phosphorylase → Glc-1-P (non-reducing end) + debranching (transferase + α1→6 glucosidase)","สร้าง: UDP-glucose pyrophosphorylase → glycogen synthase (α1→4) → branching enzyme (α1→6, 6–7 หน่วย)"],q:{q:"Active form ของ glucose ในการสร้าง glycogen คือ",o:["UDP-glucose","Glucose-6-P","ADP-glucose","Glucose-1,6-bisP"],a:0,e:"Glc-1-P + UTP → UDP-glucose"}},
{t:"โรค",s:"54–56",pts:["Galactosemia: ขาด Gal-1-P uridyl transferase · galactitol → ต้อ","Lactase deficiency → ท้องอืด","Fructosuria: fructokinase · Fructose intolerance: F-1-P สะสม","Glycogen storage: Her’s (ตับ), Type V (กล้ามเนื้อ), Cori’s"],q:{q:"ทารกที่อาเจียน ท้องเสียหลังดื่มนม และเลนส์ตาขุ่น น่าจะขาดเอนไซม์ใด",o:["Galactose-1-phosphate uridyl transferase","Fructokinase","Sucrase","Glycogen phosphorylase"],a:0,e:"galactosemia"}}
]};
window.HLK={en:["glycolysis","hexokinase","phosphofructokinase","PFK","pyruvate kinase","pyruvate dehydrogenase","lactate dehydrogenase","pyruvate decarboxylase","Krebs cycle","TCA cycle","electron transport chain","ETC","chemiosmosis","ATP synthase","malate-aspartate shuttle","glycerol 3-phosphate shuttle","pentose phosphate pathway","PPP","NADPH","transketolase","transaldolase","gluconeogenesis","Cori cycle","glyoxylate cycle","Calvin cycle","Rubisco","photorespiration","glycogen phosphorylase","glycogen synthase","debranching enzyme","UDP-glucose","galactosemia"],th:[]};
