/* Cognitive-map scenes · บท 01–03
   palace: stops [icon, place, vivid image, fact]
   canvas: q = 4 quadrants (fixed: ↖ โครงสร้าง·กลไก ↗ หน้าที่·ตัวอย่าง ↙ จุดสังเกต·ข้อยกเว้น ↘ ข้อควรระวัง·ถ้าผิดปกติ) each [[cue, answer],…]
   world: setting, places [icon, place, role, [[character, persona, action],…]] */
window.COG=window.COG||{};
COG.c01=[
{t:"palace",n:"บ้านเทอร์โมสตัท",s:"สไลด์ 21–26",why:"Negative feedback เป็นลำดับขั้น จึงใช้เส้นทางเดินในบ้าน",intro:"เดินในบ้านตอนหน้าหนาว ตามลำดับห้อง 1 → 6",stops:[
 ["snow","ประตูหน้าบ้าน","ลมหนาวพัดประตูเปิดผัวะ หิมะปลิวเข้าบ้าน","Stimulus: room temp ↓ → heat loss ↑ → body temp ↓"],
 ["eye","กล้องวงจรปิดที่โถง","กล้องกะพริบแดงทันทีที่เห็นเกล็ดหิมะ","Receptor (sensor) ตรวจจับ ส่งทาง afferent pathway"],
 ["brain","ห้องควบคุมชั้นบน","คุณป้า hypothalamus ถือป้าย 37 °C จ้องจอเทียบตัวเลข","Control center เทียบกับ set point 37 °C → error signal"],
 ["bolt","สายไฟวิ่งลงบันได","สายไฟสีส้มเลื้อยลงบันไดไปทุกห้อง","Efferent pathway ส่งคำสั่งไป effector"],
 ["flame","ห้องนั่งเล่น","ทุกคนขดตัวสั่นกึก ๆ หน้าต่าง skin หดปิดแน่น","Effector: vasoconstriction · shivering · curling up ⭐#3–4"],
 ["home","กลับมาที่ประตู","ประตูปิดสนิท บ้านอุ่นกลับมา 37 °C พอดี","Heat loss ↓ · heat production ↑ = ทิศตรงข้ามการเปลี่ยนแปลง (negative)"]]},
{t:"canvas",n:"Negative vs Positive feedback",s:"สไลด์ 24–31",why:"เป็นการเปรียบเทียบ 2 แบบ จึงวางลงผังพิกัด 4 มุม",q:[
 [["Negative","ปรับไปทิศตรงข้ามการเปลี่ยนแปลง กลับสู่ set point"],["Positive","ขยายไปทางเดิม ไม่กลับ set point"]],
 [["Negative","temperature · BP (baroreceptor → HR ↓)"],["Positive","blood clot (thromboxane A₂) ⭐#5 · คลอด (oxytocin)"]],
 [["ใช้บ่อยที่สุด","negative feedback"],["Set point","reset ได้ตามภาวะสรีรวิทยาและช่วงเวลา"]],
 [["Positive จบเมื่อไร","เมื่อเหตุการณ์จบ เช่น คลอดเสร็จ"],["คุมไม่ได้","homeostasis เสีย → เกิดโรคหรือตาย"]]]},
{t:"world",n:"เมือง 60%",s:"สไลด์ 12–15",why:"ช่องน้ำในร่างกายมองไม่เห็น จึงสร้างเป็นเมืองที่มีบ้าน ถนน และแม่น้ำ",setting:"เมืองนี้มีน้ำ 60% ของ body weight แบ่งเป็นบ้าน ถนน และแม่น้ำ",places:[
 ["home","บ้านทุกหลัง = ICF","น้ำ 40% ของ body weight",[["K⁺","คนรักบ้าน","อยู่ในบ้านเป็นส่วนใหญ่ พร้อม phosphate และ protein"]]],
 ["road","ถนนรอบบ้าน = Interstitial fluid","15% · สัมผัส cell โดยตรง",[["Na⁺ · Cl⁻","คนเดินถนน","อยู่นอก cell เป็นส่วนใหญ่ (ECF)"]]],
 ["river","แม่น้ำสายหลัก = Plasma","5% · ไหลทั่วเมือง",[["สิ่งแวดล้อมภายนอก","น้ำท่วมจากนอกเมือง","กระทบ plasma ก่อน ร่างกายจึงคุมค่าใน plasma"]]],
 ["shield","ศาลาว่าการ","รักษาสภาพรอบบ้านให้คงที่",[["Claude Bernard","นายกเทศมนตรี","ทุกกระบวนการมีเป้าหมายรักษา internal environment ของ cell"]]],
 ["calc","ป้ายคำนวณหน้าเมือง","ข้อสอบ ⭐#2",[["คน 60 kg","ชาวเมืองตัวอย่าง","TBW = 36 kg · IF = 9 kg · plasma = 3 kg"]]]]}];

COG.c02=[
{t:"world",n:"โรงงาน cell",s:"สไลด์ 37–84",why:"organelle มองไม่เห็น จึงสร้างเป็นโรงงานและตั้งชื่อตัวละครตามหน้าที่",setting:"cell คือโรงงานผลิต protein มีสำนักงานใหญ่ สายพาน และรถขนของ",places:[
 ["building","สำนักงานใหญ่ = Nucleus","กำแพง 2 ชั้น มีประตู nucleopore",[["DNA + histone","ตู้เก็บพิมพ์เขียว","chromatin เก็บข้อมูลพันธุกรรม ถอดเป็น RNA"],["Nucleolus","แผนกสร้างเครื่องจักร","ไม่มีเยื่อหุ้ม สร้าง ribosome จาก rRNA"]]],
 ["factory","สายพาน = Rough ER","ต่อกับกำแพงนอกของสำนักงานใหญ่",[["Ribosome 80S","คนงานบนสายพาน","สร้าง protein ส่งออก (SRP นำมาเกาะ)"]]],
 ["drop","แผนก lipid = Smooth ER","ไม่มีคนงาน ribosome",[["Smooth ER","ช่างผสมน้ำมัน","สร้าง lipid"]]],
 ["mail","ไปรษณีย์ = Golgi","รับด้าน cis ส่งด้าน trans",[["Golgi","บุรุษไปรษณีย์","ดัดแปลง บรรจุ ส่งต่อ · สร้าง lysosome"]]],
 ["trash","รถขยะ = Lysosome","ภายในเป็นกรด pH 5",[["Lysosome","คนเก็บขยะ","autophagy ย่อยของเก่า · autolysis เมื่อ cell ตาย"],["Peroxisome","ทีมกำจัด toxin","catalase ทำลาย H₂O₂ · ไม่ผลิต ATP"]]],
 ["bolt","โรงไฟฟ้า = Mitochondria","ผนังพับเป็น cristae",[["Mitochondria","วิศวกรไฟฟ้า","สร้าง ATP · มี DNA ของตัวเองถ่ายทอดทางแม่"]]],
 ["train","รางรถไฟ = Microtubule","ราง α/β tubulin 13 เส้น",[["Kinesin","รถส่งของขาออก","เดิน (−) → (+) orthograde"],["Dynein","รถส่งของขากลับ","เดิน (+) → (−) retrograde"]]]]},
{t:"palace",n:"เส้นทางส่งออก protein",s:"สไลด์ 56–67",why:"การสร้างและหลั่ง protein เป็นลำดับขั้น จึงใช้เส้นทางเดิน",intro:"เดินตาม protein หนึ่งชิ้นจากโรงงานจนออกนอก cell",stops:[
 ["building","ห้องเก็บพิมพ์เขียว","ม้วนพิมพ์เขียว DNA ถูกถ่ายเอกสารเป็นกระดาษ mRNA","Nucleus: transcription DNA → RNA"],
 ["gear","แผนกประกอบเครื่องจักร","เครื่องจักรสองชิ้นใหญ่-เล็กประกบกันดังแกร๊ก","Nucleolus สร้าง ribosome 80S = 60S + 40S"],
 ["factory","สายพานสีชมพู","มีป้าย SRP จูงเครื่องจักรไปเสียบที่สายพาน","Signal sequence + SRP → ribosome เกาะ rough ER"],
 ["mail","เคาน์เตอร์รับพัสดุ cis","พัสดุถูกห่อใหม่ ติดสติกเกอร์","Golgi: modify · package (cis หัน ER)"],
 ["truck","ประตูส่งของ trans","รถขนพัสดุสองแบบจอดรอ","trans หัน plasma membrane"],
 ["door","ประตูโรงงาน","รถคันหนึ่งออกตลอด อีกคันรอสัญญาณ","Constitutive (ต่อเนื่อง) vs regulated pathway (รอ hormone/neural)"]]},
{t:"canvas",n:"Cytoskeleton 3 ชนิด",s:"สไลด์ 72–84",why:"เปรียบเทียบ 3 ชนิด จึงวางลงผังพิกัด 4 มุม",q:[
 [["Microfilament","actin · G-actin → F-actin · บางสุด"],["Intermediate filament","Type I–VI · ขนาดระหว่าง actin กับ myosin"],["Microtubule","α/β tubulin → 13 protofilaments · ท่อกลวง"]],
 [["Microfilament","locomotion · cell division · ค้ำ microvilli"],["Intermediate filament","ยึด organelle · keratin ผิว ผม เล็บ"],["Microtubule","cilia · flagella · spindle fiber"]],
 [["9+2 vs 9+0","cilia/flagella vs centriole/basal body"],["Lamins","intermediate filament type V ใน nucleus"]],
 [["Kinesin","(−) → (+) orthograde"],["Dynein","(+) → (−) retrograde · อย่าสลับทิศ"]]]}];

COG.c03=[
{t:"canvas",n:"GLUT 1–5",s:"สไลด์ 143",why:"เป็นการจัดกลุ่มชนิดของ transporter จึงวางลงผังพิกัด",q:[
 [["กลไก","facilitated transport ตาม gradient"],["Low Km","GLUT1 · GLUT3 จับดีแม้ glucose ต่ำ"],["High Km","GLUT2 high capacity"]],
 [["GLUT1","ทั่วไป · BBB"],["GLUT2","β cell · intestine · liver · kidney"],["GLUT3 ⭐#15","neurons · placenta · testes"],["GLUT4","skeletal muscle · adipose"]],
 [["GLUT2","เป็น glucose sensor ให้ β cell หลั่ง insulin"],["GLUT5","ขน fructose ที่ small intestine"]],
 [["GLUT4","insulin dependent → insulin ↑ เพิ่ม GLUT4 · Vmax ↑"],["Insulin resistance","GLUT4 ขึ้นมาน้อย glucose ในเลือดสูง"]]]},
{t:"palace",n:"ด่านดูดซึม glucose ที่ intestine",s:"สไลด์ 117–119",why:"การดูดซึม glucose เป็นลำดับขั้น จึงใช้เส้นทางเดิน",intro:"เดินตามน้ำตาลหนึ่ง molecule จาก intestine ไปถึงเลือด",stops:[
 ["river","ริมคลอง intestine (lumen)","Na⁺ กับ glucose จับมือกันรอข้ามสะพาน","Lumen: มี Na⁺ และ glucose"],
 ["gate","ประตูหมุน SGLT1","ประตูหมุนรับสองคนพร้อมกันเท่านั้น","SGLT1 = secondary active (symport) ⭐#10"],
 ["home","โถงใน cell","Na⁺ เริ่มแน่นห้อง","Na⁺ สะสมใน cell"],
 ["pump","ห้องเครื่องสูบด้านหลัง","เครื่องสูบโยน Na⁺ ออกครั้งละ 3 ดึง K⁺ เข้า 2","Na⁺/K⁺ ATPase = primary active ⭐#11 · digitalis ยับยั้ง"],
 ["door","ประตูหลัง GLUT2","glucose เดินลงเนินออกไปเอง","GLUT2 = facilitated ออกสู่เลือด"],
 ["bolt","ป้ายทางออก","ประตูหมุนหน้าบ้านยังหมุนต่อได้เพราะ Na⁺ ข้างในน้อย","pump รักษา Na⁺ gradient ซึ่งเป็นแรงขับของ SGLT1"]]},
{t:"world",n:"โรงแรม RBC",s:"สไลด์ 99–103",why:"Osmosis และ tonicity มองไม่เห็น จึงสร้างเป็นโรงแรมที่มีแขกและพนักงาน",setting:"RBC คือห้องพักที่มีกำแพง semi-permeable น้ำคือพนักงานที่วิ่งไปฝั่งที่แขกแน่นกว่า",places:[
 ["home","ห้องพัก RBC","osmolarity ข้างใน ≈ 300 mOsm/L",[["น้ำ","พนักงานขยัน","วิ่งจากฝั่งแขกน้อย → ฝั่งแขกเยอะ (osmolarity ต่ำ → สูง)"]]],
 ["users","ล็อบบี้ NaCl 150 mM","แขกเข้าห้องไม่ได้",[["Na⁺ + Cl⁻","แขกคู่หู นับ 2 คน","150 mM = 300 mOsm/L = isotonic ห้องไม่เปลี่ยน ⭐#8"]]],
 ["ghost","ล็อบบี้ urea 300","แขกทะลุกำแพงได้",[["Urea","แขกล่องหน","isoosmotic แต่เดินเข้าห้อง น้ำตามเข้า → hypotonic ห้องบวม"]]],
 ["drop","สระน้ำกลั่น","ไม่มีแขกเลย",[["น้ำกลั่น","ฝั่งว่างเปล่า","hypotonic น้ำทะลักเข้า ห้องบวมจนแตก (lysed)"]]],
 ["sun","ทะเลทรายเกลือ","แขกนอกห้องแน่นมาก",[["NaCl เข้มข้น","ฝูงแขกนอกห้อง","hypertonic น้ำออก ห้องเหี่ยว (crenated)"]]]]}];
