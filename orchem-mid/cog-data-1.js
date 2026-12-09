/* Cognitive-map scenes · Orchem บท 01–04
   palace: stops [icon, place, vivid image, fact]
   canvas: q = 4 quadrants (fixed: ↖ โครงสร้าง·กลไก ↗ หน้าที่·ตัวอย่าง ↙ จุดสังเกต·ข้อยกเว้น ↘ ข้อควรระวัง·ถ้าผิดปกติ) each [[cue, answer],…]
   world: setting, places [icon, place, role, [[character, persona, action],…]]
   Images and characters are memory hooks; facts come from the PDFs. */
window.COG=window.COG||{};
COG.s01=[
{t:"palace",n:"บ้านอะตอมคาร์บอน",s:"หน้า 13–49",why:"การเกิดพันธะของ C เป็นลำดับขั้นจาก atom → orbital → hybrid → รูปทรง จึงเดินเป็นห้อง ๆ",intro:"เดินจากประตูหน้าบ้านเข้าไปทีละห้อง 1 → 7",stops:[
 ["home","ประตูหน้าบ้าน","ลูกบิดประตูหนักอึ้งเพราะ proton กับ neutron อัดแน่นอยู่ข้างใน","nucleus มี proton (+1) และ neutron (0) มวลเกือบทั้งหมดของอะตอม"],
 ["ladder","บันไดวน","ขั้นบันไดกว้างขึ้นทุกชั้น ชั้น 1 นั่งได้ 2 คน ชั้น 2 นั่งได้ 8 คน","shell จุ e⁻ ได้ 2n² · e⁻ ชั้นนอกสุด = valence e⁻"],
 ["users","ห้องนั่งเล่น","C นั่งโซฟา 4 ที่ ไม่ยอมให้ใครนั่งตักและไม่ไปนั่งตักใคร แต่จับมือแชร์กัน","C มี valence e⁻ 4 · แชร์ e⁻ สร้างได้ 4 พันธะ"],
 ["circle","ห้องลูกบอล","ลูกบอลกลม (s) 1 ลูก กับดัมเบล (p) 3 อันวางตามแกน x, y, z","s orbital ทรงกลม · p orbital ดัมเบล 3 อันพลังงานเท่ากัน"],
 ["tool","ห้องผสมสี","เทสี s 1 ถ้วยกับ p 3 ถ้วยผสมกันได้สีใหม่ 4 ถ้วยเหมือนกันเป๊ะ","sp³ = s 25% + p 75% · 4 orbital พลังงานเท่ากัน (degenerate)"],
 ["magnet","ห้องแม่เหล็ก","แท่งแม่เหล็ก 4 แท่งผลักกันจนชี้ไปมุมพีระมิด","VSEPR: คู่ e⁻ ผลักกันให้ห่างที่สุด → tetrahedral 109.5°"],
 ["bridge","ระเบียงสะพาน","สะพานหัวชนหัวแข็งแรง (σ) กับราวข้างอ่อนกว่า (π)","σ end-on overlap แข็งแรง · π side-to-side อ่อนกว่า"]]},
{t:"canvas",n:"แรงระหว่างโมเลกุล",s:"หน้า 50–67",why:"เป็นการเทียบแรง 3 แบบ จึงวางลงผัง 4 มุม",q:[
 [["H-bond","H ต่อกับ F, O หรือ N กับ lone pair ของโมเลกุลอื่น"],["Dipole–dipole","ระหว่างโมเลกุลมีขั้ว"],["van der Waals","induced dipole–induced dipole ระหว่างโมเลกุลไม่มีขั้ว"]],
 [["alcohol","bp สูงกว่า alkane และ ether ที่มวลใกล้กัน"],["protein · nucleic acid","H-bond ให้รูปร่าง"],["like dissolves like","มีขั้วละลายในมีขั้ว"]],
 [["ลำดับแรง","H-bond > dipole–dipole > van der Waals"],["พื้นที่สัมผัส","มาก → van der Waals แรง → โซ่ตรง bp สูงกว่าโซ่กิ่ง"]],
 [["โซ่ C ยาว","ส่วน nonpolar มาก ละลายน้ำน้อยลง"],["ΔEN","< 0.5 nonpolar · 0.5–2 polar · > 2 ionic"]]]},
{t:"world",n:"เมืองกรด–เบส",s:"หน้า 68–73",why:"การส่ง H⁺ และ e⁻ คู่มองไม่เห็น จึงสร้างเป็นตลาดที่มีคนให้และคนรับ",setting:"ตลาดแห่งนี้มีของ 2 อย่างที่ซื้อขายกัน: H⁺ กับ e⁻ คู่",places:[
 ["building","ร้าน Brønsted–Lowry","ซื้อขาย H⁺",[["Acid","คนขาย","ให้ H⁺ แล้วกลายเป็น conjugate base"],["Base","คนซื้อ","รับ H⁺ แล้วกลายเป็น conjugate acid"]]],
 ["key","ร้าน Lewis","ซื้อขาย e⁻ คู่",[["BF₃ · AlCl₃","คนกระเป๋าว่าง","Lewis acid รับ e⁻ คู่"],["NH₃","คนมี lone pair","Lewis base ให้ e⁻ คู่"]]],
 ["scale","ตาชั่งกลางตลาด","เทียบความเป็นกรด",[["RCOOH","เจ้าใหญ่","กรดแรงสุดในชุด: RCOOH > H₂O > ROH > RC≡CH"],["amine","คนใจกว้าง","เบสดีกว่า alcohol เพราะ N EN ต่ำกว่า O"]]]]}];
COG.s02=[
{t:"canvas",n:"หมู่ฟังก์ชัน",s:"หน้า 4–5 · 15–18",why:"หมู่ฟังก์ชันเป็นการจัดกลุ่ม จึงวางผัง 4 มุมตามอะตอมที่มี",q:[
 [["C=C · C≡C","alkene · alkyne"],["–OH","alcohol (C sp³) · phenol (บนวง aromatic)"],["R–O–R′","ether"]],
 [["–CHO · –CO–","aldehyde · ketone"],["–COOH · –COO– · –CONH₂","carboxylic acid · ester · amide"]],
 [["–NH₂ · –C≡N · –NO₂","amine · nitrile · nitro"],["–X","alkyl halide"]],
 [["Priority","acid > ester > amide > nitrile > aldehyde > ketone > alcohol > amine"],["หมู่หลัก","ใช้เป็น suffix · หมู่อื่นเป็น prefix"]]]},
{t:"palace",n:"ห้องตั้งชื่อ IUPAC",s:"หน้า 9–22",why:"การตั้งชื่อเป็นขั้นตอนตามลำดับ จึงเดินผ่าน 6 โต๊ะ",intro:"เดินผ่านโต๊ะในห้องสอบทีละโต๊ะ",stops:[
 ["road","โต๊ะ 1 ทางยาว","ลากเส้นหาทางเดินที่ยาวที่สุดที่ผ่านหมู่หลัก","เลือกโซ่ C ที่ยาวที่สุดที่มี functional group หลัก"],
 ["flag","โต๊ะ 2 ธงเลข 1","ปักธงเลข 1 ที่ปลายที่ใกล้หมู่หลักที่สุด","นับให้ functional group หรือหมู่แทนที่ได้เลขต่ำสุด"],
 ["calc","โต๊ะ 3 เครื่องคิดเลข","จอโชว์ meth eth prop but pent hex hept oct non dec","prefix จำนวน C 1–10"],
 ["box","โต๊ะ 4 กล่องหาง","กล่องติดป้าย -ane -ene -yne -ol -al -one -oic acid","suffix บอกชนิดสาร"],
 ["users","โต๊ะ 5 คู่แฝด","ฝาแฝดใส่เสื้อ di- tri- tetra- ยืนเรียงตามตัวอักษร","หมู่ซ้ำใช้ di- tri- · เรียงตามตัวอักษรไม่นับ di-, tri-"],
 ["circle","โต๊ะ 6 โต๊ะกลม","ที่นั่ง 6 ที่ · ortho ติดกัน · meta เว้น 1 · para ตรงข้าม","benzene: o 1,2 · m 1,3 · p 1,4"]]}];
COG.s03=[
{t:"world",n:"เมืองตัวกลาง (intermediates)",s:"หน้า 4–16",why:"intermediate มีอายุสั้นและมองไม่เห็น จึงให้เป็นตัวละครในเมือง",setting:"เมืองที่พันธะแตกออกได้ 2 ทาง แล้วเกิดตัวละครชั่วคราวขึ้นมา",places:[
 ["scissors","ร้านตัดผ้า","ตัดพันธะ",[["Homolytic","ช่างตัดยุติธรรม","แบ่ง e⁻ คนละ 1 ตัว ได้ radical 2 ตัว (ใช้ hν หรือความร้อน)"],["Heterolytic","ช่างลำเอียง","ให้อะตอม EN สูงเอา e⁻ ไปทั้งคู่ ได้ cation + anion"]]],
 ["users","ลานกลางเมือง","ตัวละครชั่วคราว",[["Carbocation C⁺","คนหิวโหย","มี e⁻ แค่ 6 · sp² แบน · เป็น electrophile · 3° เสถียรสุด"],["Carbanion C⁻","คนกระเป๋าหนัก","มี lone pair · เป็น nucleophile · methyl เสถียรสุด"],["Radical C•","คนโสด","มี e⁻ เดี่ยวใน p · 3° > 2° > 1°"]]],
 ["rocket","ยอดเขา","จุดสูงสุดของทาง",[["Transition state","นักไต่เขา","พลังงานสูงสุด อยู่แค่ชั่วขณะ แยกเก็บไม่ได้"]]]]},
{t:"canvas",n:"Nucleophile vs Electrophile",s:"หน้า 28–30 · 40",why:"เป็นการเทียบ 2 ฝ่าย จึงวางผัง 4 มุม",q:[
 [["Nucleophile","e⁻ หนาแน่น = Lewis base ชอบนิวเคลียส"],["Electrophile","ขาด e⁻ = Lewis acid ชอบ e⁻"]],
 [["Nu ตัวอย่าง","OH⁻ CN⁻ RO⁻ NH₃ ROH H₂O R–MgX"],["E ตัวอย่าง","H⁺ H₃O⁺ C⁺ BF₃ AlCl₃ SO₃"]],
 [["Radical","มี e⁻ เดี่ยว ไม่มีประจุ เช่น Cl•"],["Major product","มาจาก intermediate ที่เสถียรที่สุด"]],
 [["Oxidizing agent","มี O มาก: KMnO₄ K₂Cr₂O₇ O₃"],["Reducing agent","มี H มาก: NaBH₄ LiAlH₄ H₂/Ni"]]]}];
COG.s04=[
{t:"palace",n:"โรงงานแสงคลอรีน",s:"หน้า 30–35",why:"halogenation เป็น radical chain 3 ขั้น จึงเดินผ่านสายพานโรงงาน",intro:"เดินตามสายพานในโรงงานที่เปิดไฟตลอดเวลา",stops:[
 ["sun","ประตูโรงงาน","ไฟสปอตไลต์ฉาย Cl₂ แตกเป็น 2 ท่อน","initiation: X₂ + แสง → 2 X•"],
 ["gear","สายพานที่ 1","Cl• กระโดดขโมย H จาก CH₄ ได้ HCl","propagation: X• + RH → HX + R•"],
 ["truck","สายพานที่ 2","CH₃• ชน Cl₂ ได้ CH₃Cl และ Cl• ตัวใหม่วิ่งกลับไปสายพานแรก","propagation: R• + X₂ → RX + X• (วนซ้ำ)"],
 ["users","ห้องพักพนักงาน","radical 2 ตัวจับมือกันแล้วหยุดทำงาน","termination: radical จับคู่กัน"],
 ["crown","ห้องผู้จัดการ","ป้ายประกาศ 3° > 2° > 1° ติดผนัง","major product มาจาก radical ที่เสถียรที่สุด · Br₂ เลือกตำแหน่งมากกว่า Cl₂"],
 ["flame","ปล่องไฟ","เตาเผาให้ CO₂ + H₂O + ความร้อน","combustion สมบูรณ์ · ไม่สมบูรณ์ได้ CO"]]},
{t:"canvas",n:"Conformation",s:"หน้า 19–28",why:"conformation เป็นการเทียบรูปแบบที่ต่างกัน จึงวางผัง 4 มุม",q:[
 [["Ethane","staggered (เสถียร) · eclipsed (ผลักกันมาก)"],["Cyclohexane chair","มุม 111° · พันธะติดกัน staggered ทั้งหมด"]],
 [["Butane","anti > gauche > eclipsed > fully eclipsed"],["Newman · Sawhorse","ใช้วาด conformation"]],
 [["Axial · equatorial","ring flip สลับกัน"],["Cycloalkane","วงล็อกการหมุน จึงเกิด cis–trans"]],
 [["Boat","มีพันธะ eclipsed จึงเสถียรน้อยกว่า chair"],["หมู่ใหญ่ axial","ไม่เสถียร · ชอบ equatorial"]]]}];
