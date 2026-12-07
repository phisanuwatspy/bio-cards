/* ∞ It all connected — Orchem 01–08 (facts taken from each chapter's own Explore topics) */
window.CXD={
s01:{
 title:"ทุกอย่างเริ่มจาก C ที่แชร์ e⁻ 4 ตัว",
 map:[
  [["C แชร์ e⁻ 4 ตัว","base"],["Hybridization sp³ · sp² · sp","hyb"],["σ / π bond","hyb"]],
  [["EN ต่างกัน","bond"],["δ+ / δ−","bond"],["แรงระหว่างโมเลกุล → bp","pol"]],
  [["lone pair","bond"],["กรด–เบส Lewis","ab"],["Formal charge","fc"]]
 ],
 steps:[
  {f:"Wöhler (1828) สังเคราะห์ urea จาก ammonium cyanate → ล้มทฤษฎี vital force และสองสารนี้สูตรโมเลกุลเดียวกันแต่สมบัติต่างกัน → ที่มาของคำว่า isomer",go:[["base","พื้นฐาน"]],src:"บท 1 · หน้า 3–10",why:"ทำไม C ถึงสร้างสารได้เป็นล้านชนิด"},
  {f:"C มี valence e⁻ 4 ตัว ไม่ให้ไม่รับ แต่แชร์ → สร้างได้ 4 พันธะ และต่อกับ C ด้วยกันเองได้",go:[["base","พื้นฐาน"]],src:"บท 1 · หน้า 3–10",why:"แต่ ground state ของ C มี unpaired e⁻ แค่ 2 ตัว"},
  {f:"C จึงผสม s กับ p เป็น hybrid orbital: sp³ 109.5° · sp² 120° · sp 180° และพันธะ single = 1σ · double = 1σ+1π · triple = 1σ+2π",go:[["hyb","Hybridization"]],src:"บท 1 · หน้า 22–49",why:"ในพันธะ อะตอมสองฝั่งดึง e⁻ ได้ไม่เท่ากัน"},
  {f:"Electronegativity: F > O > N ≈ Cl > C > H · อะตอมที่ EN สูงกว่าเป็น δ− อีกฝั่งเป็น δ+ (ΔEN 0.5–2 = polar covalent)",go:[["bond","พันธะ & EN"]],src:"บท 1 · หน้า 16–21",why:"ขั้วของโมเลกุลกำหนดว่าโมเลกุลดึงกันแรงแค่ไหน"},
  {f:"แรงระหว่างโมเลกุล H-bond > dipole–dipole > van der Waals · แรงมาก bp สูง · like dissolves like",go:[["pol","สภาพขั้ว"]],src:"บท 1 · หน้า 50–67",why:"อะตอมที่มี lone pair ยังให้ e⁻ คู่กับคนอื่นได้ด้วย"},
  {f:"Lewis base ให้ e⁻ คู่ (มี lone pair) · Lewis acid รับ e⁻ คู่ (เช่น BF₃) · amine เป็นเบสดีกว่า alcohol เพราะ N มี EN ต่ำกว่า O",go:[["ab","กรด–เบส"]],src:"บท 1 · หน้า 68–73",why:"พอใช้ lone pair สร้างพันธะใหม่ ประจุของอะตอมก็เปลี่ยน"},
  {f:"Formal charge = V − (N + ½B) · อะตอมใช้ lone pair สร้างพันธะใหม่ → FC เพิ่มขึ้น 1 เช่น O ใน H₂O = 0 แต่ใน H₃O⁺ = +1",go:[["fc","Formal charge"]],src:"บท 1 · หน้า 85–100",why:"ทั้งหมดนี้ต้องเขียนเป็นโครงสร้างให้คนอื่นอ่านออก"},
  {f:"เขียนโครงสร้างได้หลายแบบ (Lewis · Kekulé · condensed · bond-line) และเรียก C เป็น 1°, 2°, 3°, 4° ตามจำนวน C ที่ต่ออยู่",go:[["str","สูตรโครงสร้าง"]],src:"บท 1 · หน้า 74–84"}
 ],
 aha:"ทั้งบทคือเรื่องของ e⁻: C แชร์ e⁻ 4 ตัวผ่าน hybrid orbital → EN ทำให้ e⁻ เอียงไปฝั่งหนึ่งเกิดขั้ว → ขั้วกำหนดแรงระหว่างโมเลกุล ส่วน lone pair คือ e⁻ ที่พร้อมให้คนอื่น (เบส) เหมือนคนมีเงินสดในกระเป๋าพร้อมจ่าย พอจ่ายไปแล้ว formal charge ก็เปลี่ยน"
},
s02:{
 title:"จัดกลุ่มให้ถูก แล้วชื่อจะบอกโครงสร้างเอง",
 map:[
  [["Hydrocarbon หรือไม่","cls"],["อิ่มตัว / ไม่อิ่มตัว","cls"],["Aliphatic / Aromatic","cls"]],
  [["Functional group","fg"],["กำหนดสมบัติและปฏิกิริยา","fg"],["ชื่อสามัญ vs IUPAC","nm"]],
  [["prefix + parent + suffix","nm"],["กฎ IUPAC ทีละขั้น","rule"],["Benzene: o · m · p","bz"]]
 ],
 steps:[
  {f:"สารอินทรีย์มีกว่า 10 ล้านชนิด แต่จัดกลุ่มได้: hydrocarbon หรือไม่ · saturated หรือ unsaturated · aliphatic หรือ aromatic",go:[["cls","การจำแนก"]],src:"บท 2 · หน้า 2–3",why:"ในแต่ละกลุ่ม ส่วนไหนที่บอกนิสัยของสาร"},
  {f:"Functional group คือส่วนที่กำหนดสมบัติและปฏิกิริยา เช่น C=C alkene · –OH บน C sp³ = alcohol · –OH บนวง aromatic = phenol · R–COOH carboxylic acid",go:[["fg","หมู่ฟังก์ชัน"]],src:"บท 2 · หน้า 4–5",why:"รู้หมู่แล้ว ต้องตั้งชื่อให้ทุกคนเข้าใจตรงกัน"},
  {f:"ชื่อสามัญมักตั้งตามแหล่งที่พบ (formic acid จากมด) ส่วนชื่อ IUPAC = prefix + parent chain + suffix อ่านแล้วรู้โครงสร้าง",go:[["nm","ชื่อสามัญ vs IUPAC"]],src:"บท 2 · หน้า 6–8",why:"ชื่อ IUPAC ต้องเริ่มจากหาโซ่หลักให้ถูก"},
  {f:"เลือกโซ่ C ที่ยาวที่สุดที่มี functional group หลัก แล้วนับจากปลายที่ทำให้หมู่นั้นได้เลขต่ำสุด",go:[["rule","กฎ IUPAC"]],src:"บท 2 · หน้า 9–18",why:"จากนั้นเติมคำหน้า–คำท้ายให้ครบ"},
  {f:"prefix จำนวน C: meth eth prop but pent hex hept oct non dec · suffix บอกชนิดสาร: -ane -ene -yne -ol -al -one -oic acid",go:[["rule","กฎ IUPAC"]],src:"บท 2 · หน้า 9–18",why:"มีหลายหมู่พร้อมกัน ต้องรู้ว่าเรียงอย่างไร"},
  {f:"เรียงหมู่แทนที่ตามตัวอักษร ไม่นับ di-, tri- · หมู่หลักตาม priority: acid > ester > amide > nitrile > aldehyde > ketone > alcohol > amine",go:[["rule","กฎ IUPAC"]],src:"บท 2 · หน้า 9–18",why:"วง benzene ไม่มีปลายโซ่ จึงใช้ระบบตำแหน่งของตัวเอง"},
  {f:"benzene 2 หมู่ใช้ ortho (1,2) · meta (1,3) · para (1,4) · 3 หมู่ขึ้นไปต้องใช้ตัวเลข · บางตัวมีชื่อหลักเฉพาะ เช่น toluene, phenol, aniline",go:[["bz","Benzene"]],src:"บท 2 · หน้า 19–22"}
 ],
 aha:"ชื่อ IUPAC ก็เหมือนที่อยู่บ้าน: parent chain คือชื่อถนน · ตัวเลขคือบ้านเลขที่ · prefix คือของที่อยู่หน้าบ้าน · suffix บอกว่าเป็นบ้านแบบไหน (functional group) อ่านที่อยู่ครบก็วาดโครงสร้างได้ทันที"
},
s03:{
 title:"ปฏิกิริยา = e⁻ วิ่งจากที่มีมากไปที่ขาด",
 map:[
  [["แตกพันธะ homolytic","brk"],["radical","int"],["radical chain","mech"]],
  [["แตกพันธะ heterolytic","brk"],["carbocation · carbanion","int"],["Nu⁻ ↔ E⁺","rg"]],
  [["ประเภทปฏิกิริยา","typ"],["stepwise / concerted","mech"],["major product","mech"]]
 ],
 steps:[
  {f:"ทุกปฏิกิริยาคือการแตกพันธะเดิมแล้วสร้างพันธะใหม่ · homolytic (ใช้แสงหรือความร้อน) ได้ radical 2 ตัว · heterolytic ได้ cation + anion",go:[["brk","การแตกพันธะ"]],src:"บท 3 · หน้า 4–8",why:"ชิ้นส่วนที่แตกออกมาอยู่ได้สั้นๆ ก่อนทำปฏิกิริยาต่อ"},
  {f:"Intermediate: carbocation C⁺ (e⁻ 6 ตัว sp² ขาด e⁻) · carbon radical C• · carbanion C⁻ (มี lone pair) ส่วน transition state คือจุดพลังงานสูงสุด แยกเก็บไม่ได้",go:[["int","Intermediates"]],src:"บท 3 · หน้า 9–16",why:"intermediate แต่ละแบบเสถียรไม่เท่ากัน"},
  {f:"carbocation และ radical เสถียร 3° > 2° > 1° > methyl · carbanion กลับกัน methyl > 1° > 2° > 3°",go:[["int","Intermediates"]],src:"บท 3 · หน้า 9–16",why:"ตัวที่ขาด e⁻ กับตัวที่มี e⁻ เหลือจะวิ่งเข้าหากัน"},
  {f:"Nucleophile มี e⁻ หนาแน่น = Lewis base (OH⁻, CN⁻, H₂O) · Electrophile ขาด e⁻ = Lewis acid (H⁺, C⁺, AlCl₃)",go:[["rg","Nu⁻ · E⁺"]],src:"บท 3 · หน้า 28–30",why:"เมื่อสองฝั่งเจอกัน ผลลัพธ์จัดได้ไม่กี่แบบ"},
  {f:"ประเภทปฏิกิริยา: substitution แทนที่ · addition เติมเข้า π · elimination ได้ π เพิ่ม · rearrangement · oxidation/reduction · polymerization",go:[["typ","ประเภทปฏิกิริยา"]],src:"บท 3 · หน้า 17–27",why:"ต้องเขียนให้เห็นว่า e⁻ เคลื่อนที่อย่างไร"},
  {f:"เขียนกลไกด้วยลูกศรที่เริ่มจาก e⁻ (lone pair หรือพันธะ) ไปหาอะตอมที่ขาด e⁻ · หัวเต็ม = e⁻ 1 คู่ · fishhook = e⁻ 1 ตัว",go:[["mech","กลไก"],["brk","ลูกศร"]],src:"บท 3 · หน้า 31–40",why:"บางปฏิกิริยาเกิดหลายขั้น บางปฏิกิริยาขั้นเดียว"},
  {f:"Stepwise ผ่าน intermediate (CH₂=CH₂ + HBr: π จับ H⁺ → C⁺ → Br⁻ เข้าจับ) · concerted แตกและสร้างพร้อมกัน (OH⁻ + CH₃Br) · radical chain: initiation → propagation → termination",go:[["mech","กลไก"]],src:"บท 3 · หน้า 31–40",why:"ถ้าเกิดได้หลายทาง จะได้อะไรมากที่สุด"},
  {f:"major product มาจาก intermediate ที่เสถียรที่สุด → กฎนี้ใช้ต่อในบท alkane, alkene, alkyne",go:[["mech","กลไก"],["int","ความเสถียร"]],src:"บท 3 · หน้า 31–40"}
 ],
 aha:"ปฏิกิริยาอินทรีย์คือ e⁻ วิ่งจากที่มีมาก (Nu⁻) ไปที่ขาด (E⁺) เหมือนน้ำไหลจากที่สูงลงที่ต่ำ ทางไหนผ่าน intermediate ที่เสถียรกว่า (เหมือนจุดพักที่สบายกว่า) ทางนั้นจะได้ product มากที่สุด"
},
s04:{
 title:"พันธะ σ ล้วนทำให้ alkane ทั้งนิ่งและหมุนได้",
 map:[
  [["C sp³ · σ ล้วน","st"],["หมุนรอบ C–C ได้","conf"],["Conformation","conf"]],
  [["Isomer","iso"],["ชนิดของ C/H","iso"],["radical ที่เสถียร","rx"]],
  [["nonpolar","phy"],["van der Waals → bp","phy"],["ปฏิกิริยาน้อย: combustion · halogenation","rx"]]
 ],
 steps:[
  {f:"Alkane CₙH₂ₙ₊₂ มีแต่พันธะเดี่ยว C ทุกตัวเป็น sp³ มุม 109.5° → โซ่เป็น zig-zag",go:[["st","โครงสร้าง"]],src:"บท 4 · หน้า 2–15",why:"พันธะ σ ที่แข็งแรงและไม่มีขั้ว ทำให้นิ่ง"},
  {f:"มีแต่พันธะ σ ที่แข็งแรงและไม่มีขั้ว → เดิมเรียก paraffin (ว่องไวน้อย)",go:[["st","โครงสร้าง"]],src:"บท 4 · หน้า 2–15",why:"ต่ออะตอมได้หลายลำดับจากสูตรเดียวกัน"},
  {f:"Isomer: C₄H₁₀ มี 2 (butane, 2-methylpropane) · C₅H₁₂ มี 3 และเรียก C/H เป็น 1°, 2°, 3°, 4°",go:[["iso","Isomer"]],src:"บท 4 · หน้า 16–18",why:"พันธะเดี่ยวยังหมุนได้อีก"},
  {f:"พันธะเดี่ยวหมุนได้ → conformer: ethane staggered เสถียรกว่า eclipsed · butane anti > gauche · cyclohexane chair > boat หมู่ใหญ่ชอบ equatorial",go:[["conf","Conformation"]],src:"บท 4 · หน้า 19–28",why:"ไม่มีขั้ว จึงยึดกันได้แค่แรงอ่อน"},
  {f:"alkane nonpolar ยึดกันด้วย van der Waals → มวลเพิ่ม bp เพิ่ม · โซ่ตรง bp สูงกว่าโซ่กิ่ง · ไม่ละลายน้ำ ลอยอยู่ชั้นบน",go:[["phy","สมบัติกายภาพ"]],src:"บท 4 · หน้า 29",why:"ที่อุณหภูมิห้องไม่ทำปฏิกิริยากับกรด เบส หรือ oxidizing agent"},
  {f:"ปฏิกิริยาหลักมีแค่ 2: combustion (→ CO₂ + H₂O + ความร้อน) และ halogenation แบบ radical ที่ต้องใช้แสง ความร้อน หรือ peroxide",go:[["rx","ปฏิกิริยา"]],src:"บท 4 · หน้า 30–35",why:"radical เลือกตำแหน่งตามความเสถียร"},
  {f:"radical chain: X₂ → 2X• → X• ดึง H ได้ R• → R• + X₂ → RX · major product มาจาก radical ที่เสถียรที่สุด (3° > 2° > 1°) · Br₂ เลือกตำแหน่งมากกว่า Cl₂",go:[["rx","ปฏิกิริยา"],["iso","ชนิดของ C/H"]],src:"บท 4 · หน้า 30–35"}
 ],
 aha:"alkane เหมือนเชือกที่ทำจากข้อต่อหมุนได้: แข็งแรงจนแทบไม่มีใครดึงขาด (ปฏิกิริยาน้อย) แต่บิดได้หลายท่า (conformation) ต้องใช้แรงแรงจริงๆ อย่างแสงหรือไฟ จึงจะตัดได้ และจะขาดตรงที่ได้ radical เสถียรที่สุด"
},
s05:{
 title:"พันธะ π คือจุดอ่อนที่ทำให้ alkene ว่องไว",
 map:[
  [["C=C = σ + π","st"],["หมุนไม่ได้","st"],["cis–trans · E,Z","iso"]],
  [["π e⁻ หนาแน่น = Nu","add"],["E⁺ เข้าจับ → C⁺","add"],["Markovnikov","add"]],
  [["KMnO₄ · OsO₄ → diol","ox"],["HBr + ROOR","ox"],["anti-Markovnikov","ox"]]
 ],
 steps:[
  {f:"Alkene CₙH₂ₙ · C ใน C=C เป็น sp² มุม 120° · C=C = 1σ + 1π และเมฆ π อยู่เหนือและใต้ระนาบ",go:[["st","โครงสร้าง"]],src:"บท 5 · หน้า 2–8",why:"π ทำให้พันธะคู่หมุนไม่ได้"},
  {f:"C=C หมุนไม่ได้ ถ้า C แต่ละฝั่งมีหมู่ต่างกัน → cis–trans · ระบบ E,Z ใช้ priority ตาม atomic number (Z ข้างเดียวกัน · E คนละข้าง)",go:[["iso","Cis–trans & E,Z"]],src:"บท 5 · หน้า 9–16",why:"แต่สมบัติกายภาพยังคล้าย alkane"},
  {f:"alkene nonpolar ยึดกันด้วย van der Waals ไม่ละลายน้ำ แต่ cis กับ trans เป็นสารต่างชนิด สมบัติกายภาพต่างกัน",go:[["phy","สมบัติกายภาพ"]],src:"บท 5 · หน้า 17",why:"ที่ต่างจาก alkane จริงๆ คือ π ที่ e⁻ หนาแน่นและอ่อน"},
  {f:"π เป็น nucleophile ถูก electrophile เข้าจับ: HX → π จับ H⁺ ได้ carbocation → X⁻ เข้าจับ",go:[["add","Electrophilic addition"]],src:"บท 5 · หน้า 18–32",why:"H⁺ จะไปเกาะ C ไหน"},
  {f:"Markovnikov: H⁺ ไป C ที่มีหมู่ alkyl น้อยกว่า เพื่อให้ได้ C⁺ ที่เสถียรกว่า · hydration (H₂O + H₂SO₄) ก็ได้ alcohol ตาม Markovnikov",go:[["add","Markovnikov"]],src:"บท 5 · หน้า 18–32",why:"π ยังรับของอย่างอื่นได้อีก"},
  {f:"X₂ → 1,2-dihalide · H₂ + Pt, Pd, Ni → alkane · KMnO₄ เย็นหรือ OsO₄ → 1,2-diol แบบ syn (KMnO₄ สีม่วงจางหาย ใช้ทดสอบพันธะคู่)",go:[["add","Addition"],["ox","Oxidation"]],src:"บท 5 · หน้า 18–36",why:"ถ้ามี peroxide กลไกจะเปลี่ยนไป"},
  {f:"HBr + ROOR → Br• เข้าจับ C ปลายก่อน ได้ radical ที่เสถียรกว่า → anti-Markovnikov (Br ไป C ที่มี H มากกว่า) · ใช้ได้กับ HBr เท่านั้น",go:[["ox","Peroxide effect"]],src:"บท 5 · หน้า 33–36"}
 ],
 aha:"π เหมือนกระเป๋าเงินที่ห้อยนอกตัว: เห็นชัดและหยิบง่าย electrophile จึงมาฉกก่อน และกฎ Markovnikov กับ anti-Markovnikov ก็มาจากเหตุผลเดียวกัน คือเลือกทางที่ได้ intermediate เสถียรกว่า ต่างกันแค่ว่าตัวที่เข้าก่อนเป็น H⁺ หรือ Br•"
},
s06:{
 title:"π 2 พันธะ + C sp ที่ดึง e⁻ แรง",
 map:[
  [["C≡C = σ + 2π","st"],["เติมได้ 2 ครั้ง","add"],["geminal dihalide · ketone","add"]],
  [["เลือก catalyst","red"],["Lindlar → cis · Na/NH₃ → trans","red"],["O₃ / KMnO₄ ตัดพันธะ","red"]],
  [["C sp (50% s)","acid"],["H เป็นกรดอ่อน","acid"],["acetylide ต่อโซ่ C","acid"]]
 ],
 steps:[
  {f:"Alkyne CₙH₂ₙ₋₂ · C≡C เป็น sp มุม 180° linear · 1σ + 2π ตั้งฉากกัน เมฆ π เป็นทรงกระบอก",go:[["st","โครงสร้าง"]],src:"บท 6 · หน้า 1–6",why:"สมบัติกายภาพยังเหมือนญาติ"},
  {f:"nonpolar ไม่ละลายน้ำ · bp สูงกว่า alkene ที่ C เท่ากันเล็กน้อย · internal alkyne bp สูงกว่า terminal",go:[["phy","สมบัติกายภาพ"]],src:"บท 6 · หน้า 7",why:"มี π 2 พันธะ จึงรับ electrophile ได้ 2 รอบ"},
  {f:"HX ตาม Markovnikov: 1 โมล → haloalkene · มากเกินพอ → geminal dihalide · X₂ มากเกินพอ → tetrahalide",go:[["add","Addition"]],src:"บท 6 · หน้า 8–18",why:"เติมน้ำแล้วได้อะไร"},
  {f:"Hydration (H₂O, H₂SO₄, HgSO₄) → enol → tautomerize เป็น ketone · terminal alkyne → methyl ketone",go:[["add","Hydration"]],src:"บท 6 · หน้า 8–18",why:"ถ้าอยากหยุดแค่ alkene ต้องเลือก catalyst"},
  {f:"H₂ + Pt/Pd/Ni → alkane · H₂ + Lindlar → cis-alkene · Na หรือ Li ใน NH₃ เหลว → trans-alkene · O₃ หรือ KMnO₄ ตัด C≡C ได้ carboxylic acid",go:[["red","Hydrogenation"]],src:"บท 6 · หน้า 19–21",why:"C sp เองยังมีนิสัยพิเศษอีกอย่าง"},
  {f:"C sp มี s character 50% → e⁻ อยู่ใกล้นิวเคลียส EN สูงกว่า → ความเป็นกรด ethyne > ethene > ethane",go:[["acid","ความเป็นกรด"]],src:"บท 6 · หน้า 22–23",why:"เบสแรงจึงดึง H⁺ ออกได้"},
  {f:"NaNH₂ ดึง H⁺ ของ terminal alkyne ได้ acetylide (RC≡C⁻) เป็น nucleophile แทนที่ X ของ CH₃X หรือ 1° RX → ต่อโซ่ C ยาวขึ้น · 3° RX ใช้ไม่ได้ เพราะเกิด elimination แทน",go:[["acid","Acetylide"]],src:"บท 6 · หน้า 22–23"}
 ],
 aha:"alkyne เหมือนตู้ที่มี 2 ลิ้นชัก (π 2 พันธะ) เติมของได้ 2 รอบ และเลือกได้ว่าจะปิดลิ้นชักแบบไหน (Lindlar → cis · Na/NH₃ → trans) ส่วน C sp ดึง e⁻ แรงจน H ปลายกลายเป็นกรดอ่อน พอดึง H⁺ ออก acetylide ก็กลายเป็นตะขอไว้ต่อโซ่ C"
},
s07:{
 title:"วง π 6 e⁻ ที่ไม่ยอมเสียความเป็นวง",
 map:[
  [["วง · p ทุกอะตอม · แบน","aro"],["Hückel 4n+2","aro"],["benzene เสถียร","bond"]],
  [["π cloud = Nu","eas"],["E⁺ → carbocation","eas"],["ดึง H⁺ คืน aromaticity","eas"]],
  [["5 ปฏิกิริยา EAS","rx"],["หมู่ให้ / ดึง e⁻","sub"],["o/p หรือ meta","sub"]]
 ],
 steps:[
  {f:"Aromatic ต้องเป็นวง ทุกอะตอมในวงมี p orbital แบนราบ และ π e⁻ = 4n + 2 · benzene π e⁻ 6 → n = 1 → aromatic · cyclobutadiene π e⁻ 4 → not aromatic",go:[["aro","Hückel’s rule"]],src:"บท 7 · หน้า 1–4",why:"π e⁻ 6 ตัวกระจายทั่ววง"},
  {f:"C ทั้ง 6 เป็น sp² มุม 120° · π e⁻ 6 ตัว delocalized เป็นเมฆรูปโดนัทเหนือและใต้วง → เสถียรกว่า alkene และ alkyne",go:[["bond","พันธะ & ความเสถียร"]],src:"บท 7 · หน้า 9–10",why:"benzene ก็มีชื่อเรียกตามหมู่ที่เกาะ"},
  {f:"monosubstituted: ชื่อหมู่ + benzene หรือชื่อเฉพาะ (toluene, phenol, aniline) · disubstituted ใช้ o- (1,2) · m- (1,3) · p- (1,4)",go:[["nm","การเรียกชื่อ"]],src:"บท 7 · หน้า 6–8",why:"เมฆ π ที่หนาแน่นดึงดูด electrophile"},
  {f:"benzene เป็น nucleophile · ขั้น 1 (slow): E⁺ เกาะวงได้ carbocation ที่มี resonance 3 แบบ · ขั้น 2 (fast): base ดึง H⁺ ออก ได้ aromaticity คืน",go:[["eas","EAS"]],src:"บท 7 · หน้า 11–13",why:"จึงเกิด substitution ไม่ใช่ addition เหมือน alkene"},
  {f:"5 ปฏิกิริยา EAS ต่างกันที่ reagent สร้าง E⁺: halogenation (X₂ + FeX₃) · nitration (HNO₃ + H₂SO₄ → ⁺NO₂) · sulfonation · Friedel–Crafts acylation และ alkylation (AlCl₃)",go:[["rx","5 ปฏิกิริยา"]],src:"บท 7 · หน้า 14–19",why:"ถ้าวงมีหมู่เกาะอยู่แล้ว ผลจะเปลี่ยน"},
  {f:"หมู่ให้ e⁻ (–OH, –NH₂, –R) → เร็วกว่า benzene และเข้า o/p · หมู่ดึง e⁻ (–NO₂, –CHO, –COOH, –C≡N) → ช้ากว่าและเข้า meta · halogen ช้ากว่าแต่เข้า o/p",go:[["sub","ผลของหมู่แทนที่"]],src:"บท 7 · หน้า 20–32",why:"เหตุผลกลับไปที่ความเสถียรของ carbocation"},
  {f:"o/p attack ของ toluene ได้ 3° carbocation · ของ phenol ได้ oxonium ion · ส่วนหมู่ดึง e⁻ ทำให้ o/p attack ได้ C⁺ ติดกับหมู่นั้นซึ่งไม่เสถียร จึงไป meta",go:[["sub","เหตุผล"],["eas","carbocation"]],src:"บท 7 · หน้า 20–32"}
 ],
 aha:"benzene เหมือนวงล้อมที่จับมือกันครบ 6 คน (π e⁻ 6 ตัว) ใครมาเกาะได้ แต่ต้องมีคนหนึ่งออกไป (H⁺) เพื่อให้วงกลับมาครบ จึงเป็น substitution ไม่ใช่ addition ส่วนหมู่ที่อยู่ในวงอยู่แล้วเป็นคนกำหนดว่าจะให้เพื่อนใหม่ยืนตรงไหน (o/p หรือ meta)"
},
s08:{
 title:"ชนิดพันธะ → intermediate → product",
 map:[
  [["σ · π · 2π","cmp"],["alkane · alkene · alkyne","cmp"],["Isomer & conformation","iso"]],
  [["แตกพันธะ 2 แบบ","brk"],["radical · C⁺ · C⁻","brk"],["Nu⁻ · E⁺ · radical","typ"]],
  [["alkane: radical","rxe"],["alkene: addition","rxe"],["alkyne: เติม 2 ครั้ง · acetylide","rxy"]]
 ],
 steps:[
  {f:"alkane σ ล้วน sp³ 109.5° · alkene 1σ + 1π sp² 120° · alkyne 1σ + 2π sp 180° · ทุกตัว nonpolar ยึดด้วย van der Waals",go:[["cmp","เทียบ 3 ตระกูล"]],src:"สรุป · หน้า 2–7",why:"σ ล้วนหมุนได้ แต่ π ล็อกไว้"},
  {f:"พันธะเดี่ยวหมุนได้ → conformation (ethane staggered เสถียรสุด · cyclohexane chair > boat) · พันธะคู่หมุนไม่ได้ → cis–trans",go:[["iso","Isomer & conformation"]],src:"สรุป · หน้า 3–4",why:"ทุกปฏิกิริยาต้องเริ่มจากแตกพันธะ"},
  {f:"homolytic → radical (radical reaction) · heterolytic → cation + anion (polar reaction) · C⁺ และ C• เสถียร 3° > 2° > 1° > methyl · C⁻ กลับกัน",go:[["brk","การแตก–สร้างพันธะ"]],src:"ปฏิกิริยา · หน้า 2–3",why:"reagent แต่ละแบบเลือกจับคนละที่"},
  {f:"Nu⁻ e⁻ rich (Lewis base) · E⁺ e⁻ poor (Lewis acid) · radical (X•, RO•) · ผลลัพธ์จัดเป็น substitution · addition · elimination · oxidation · reduction",go:[["typ","ประเภท & reagent"]],src:"ปฏิกิริยา · หน้า 4–6",why:"ลองใช้กับแต่ละตระกูล"},
  {f:"alkane ทำปฏิกิริยายาก: combustion และ halogenation แบบ radical (initiation → propagation → termination) ได้ product จาก radical ที่เสถียรที่สุด",go:[["rxe","alkane"],["mech","radical chain"]],src:"สรุป · หน้า 4–6",why:"alkene มี π ที่ e⁻ rich"},
  {f:"alkene + HX ตาม Markovnikov (propene + HCl → 2-chloropropane) · HBr + peroxide → anti-Markovnikov (1-butene → 1-bromobutane)",go:[["rxe","alkene"]],src:"สรุป · หน้า 4–6",why:"alkyne มี π 2 พันธะ"},
  {f:"alkyne + HBr มากเกินพอ → geminal dihalide · H₂O → enol → ketone · Lindlar → cis · Na/NH₃ → trans · NaNH₂ → acetylide ต่อโซ่ (1-pentyne → 4-decyne)",go:[["rxy","alkyne"]],src:"สรุป · หน้า 7–9",why:"เขียนทุกอย่างนี้ให้เป็นกลไกด้วยลูกศร"},
  {f:"ลูกศรเริ่มจาก e⁻ (lone pair, π) ไปหา δ⁺ หรือ C⁺ · stepwise ผ่าน intermediate (alkene + HBr) · concerted ผ่าน transition state (OH⁻ + CH₃Br, backside attack)",go:[["mech","กลไก"]],src:"ปฏิกิริยา · หน้า 6–7"}
 ],
 aha:"ทุกบทใช้สูตรเดียวกัน: ชนิดพันธะบอกว่ามี e⁻ ให้มากแค่ไหน (σ น้อย · π มาก) → reagent ที่เหมาะเข้ามาแตกพันธะ → ได้ intermediate → ตัวที่เสถียรที่สุดกำหนด major product เหมือนเลือกเส้นทางกลับบ้าน: ถนนเดิมแต่จะเลี้ยวตรงไหน ขึ้นกับว่าจุดพักไหนสบายที่สุด"
}
};
