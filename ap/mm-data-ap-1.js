/* Mind map data · A&P 01–09 · 3 levels (Bio 07–13 v4 format)
   MM.cNN = {root, b:[[topic (= Tutor lesson), slideRef, [[group, [[term, fact, note?], …]], …]], …]} */
window.MM=window.MM||{};

MM.c01={root:"Intro to A&P · Homeostasis",b:[
["Anatomy vs Physiology","สไลด์ 4–7",[
 ["นิยาม",[
  ["Anatomy","ศึกษาโครงสร้าง รูปร่าง ตำแหน่ง ความสัมพันธ์ของอวัยวะ"],
  ["Physiology ⭐#1","ศึกษาหน้าที่การทำงานของ cell เนื้อเยื่อ อวัยวะ ระบบ"]]],
 ["สาขาย่อย",[
  ["Gross anatomy","surface · regional · systemic"],
  ["Microscopic anatomy","cytology = cell · histology = เนื้อเยื่อ"],
  ["Cell / systemic physiology","ระดับ cell · ระดับระบบ (renal · neuro · cardiovascular)"],
  ["Pathophysiology","หน้าที่ที่เปลี่ยนไปเมื่อเกิดโรคและอายุมากขึ้น"]]]]],
["Organization of the body","สไลด์ 8–11",[
 ["ลำดับขั้น",[
  ["6 ระดับ","Chemical → Cellular → Tissue → Organ → System → Organism"]]],
 ["วงจร",[
  ["Cells → systems","cells ประกอบเป็นระบบ"],
  ["Systems → homeostasis","ระบบต่าง ๆ ร่วมกันรักษา homeostasis"],
  ["Homeostasis → cells","จำเป็นต่อการอยู่รอดของ cells"]]]]],
["Body water compartments","สไลด์ 12–15",[
 ["สัดส่วน",[
  ["TBW","60% ของ body weight"],
  ["ICF","40%"],
  ["ECF","20% = IF 15% + plasma 5%"],
  ["โจทย์ ⭐#2","60 kg → TBW 36 kg · IF 9 kg"]]],
 ["องค์ประกอบ",[
  ["ICF","K⁺ · phosphate · protein สูง"],
  ["ECF","Na⁺ · Cl⁻ สูง"],
  ["ตัวกั้น","semi-permeable membrane"]]],
 ["ทำไมต้องคุม plasma",[
  ["Plasma","โดนสิ่งแวดล้อมภายนอกก่อน"],
  ["ตัวแปรที่คุม","BP · volume · osmolarity · pH · O₂ · CO₂ · K⁺ · Na⁺ · Ca²⁺"],
  ["Claude Bernard","รักษา internal environment ของ cell"]]]]],
["Homeostasis","สไลด์ 16–20",[
 ["นิยาม",[
  ["Homeostasis","คุมตัวแปรให้อยู่ใน physiological range (steady state)"],
  ["คุมไม่ได้","→ เกิดโรค หรือตาย"],
  ["3 ส่วน","sensor → integrating system (set point) → effector"]]],
 ["ตัวเลขปกติ",[
  ["O₂ · CO₂","100 · 40 mmHg"],
  ["Blood volume","4–6 L"],
  ["BP · temperature","120/80 mmHg · 37 °C"]]],
 ["ระบบที่คุม",[
  ["Nervous system","เร็ว · neuron & neurotransmitter (pain · reflex · BP)"],
  ["Endocrine system","ช้าแต่นาน · hormone (nutrients · pH · electrolytes)"],
  ["ตัวรบกวน","external (ร้อน หนาว pathogen) · internal (temperature BP glucose ความเครียด)"]]]]],
["Feedback loop","สไลด์ 21–25",[
 ["ส่วนประกอบ",[
  ["Balance concept","input = output"],
  ["Sensor / receptor","วัดตัวแปร → afferent pathway"],
  ["Control center","เทียบกับ set point → error signal → efferent pathway"],
  ["Effector","ตอบสนองจนตัวแปรเปลี่ยน"]]],
 ["2 แบบ",[
  ["Negative","ปรับทิศตรงข้าม"],
  ["Positive","เปลี่ยนทางเดิมมากขึ้น"]]]]],
["Negative feedback","สไลด์ 24–27",[
 ["ลักษณะ",[
  ["ใช้มากที่สุด","คงค่าให้อยู่ใน normal range"],
  ["เชิงลบ","ปรับไปทิศตรงข้ามกับการเปลี่ยนแปลง"]]],
 ["Temperature ⭐#3–4",[
  ["Room temp ↓","heat loss ↑ → body temp ↓"],
  ["Effector","vasoconstriction ของ skin blood vessel · curling up · shivering"],
  ["ผล","heat loss ↓ · heat production ↑ → 37 °C"]]],
 ["Blood pressure",[
  ["BP สูงกว่า 120/80","กระตุ้น baroreceptor ที่ผนัง blood vessel"],
  ["Brain สั่ง","heart rate ↓ → BP ลดลง"]]]]],
["Positive feedback","สไลด์ 28–31",[
 ["ลักษณะ",[
  ["ทิศเดิม","error ทำให้ตัวแปรเปลี่ยนทางเดิมมากขึ้น"],
  ["จุดประสงค์","เร่งให้เกิดเร็ว แล้วจบเมื่อเหตุการณ์สิ้นสุด"]]],
 ["ตัวอย่าง ⭐#5",[
  ["Blood clot","platelet ปล่อย Thromboxane A₂ → ดึง platelet เพิ่ม"],
  ["Childbirth","cervical stretch → oxytocin → contraction ↑ → จบเมื่อคลอด"]]],
 ["สรุป",[
  ["Set point","reset ได้ตามภาวะและช่วงวัน"],
  ["สำคัญที่สุด","negative feedback"]]]]]
]};

MM.c02={root:"Cell Structures & Functions",b:[
["Composition of the cell","สไลด์ 37–39, 58",[
 ["ส่วนประกอบ",[
  ["Cell","cell membrane · nucleus · cytoplasm"],
  ["Cytoplasm","cytosol + organelles"]]],
 ["Organelles",[
  ["มีเยื่อหุ้ม","mitochondria · ER · Golgi · lysosome · peroxisome"],
  ["ไม่มีเยื่อหุ้ม","cytoskeleton · centriole · cilia · flagella · ribosome"],
  ["ข้อสังเกต","ไม่ใช่ทุก cell มี organelle ครบ"]]]]],
["Cell membrane & lipids","สไลด์ 40–48",[
 ["ภาพรวม",[
  ["ความหนา","75 nm"],
  ["หน้าที่","interface ICF/ECF · ปกป้อง · คุมสารเข้า-ออก"],
  ["Bilayer","ด้านนอกกับด้านในไม่เหมือนกันทุกประการ"]]],
 ["Lipid",[
  ["Phospholipid 75%","polar head หันหาน้ำ · lipid tail หันเข้าหากัน"],
  ["Cholesterol 20%","membrane แข็งขึ้น (stiffening)"],
  ["Glycolipid 5%","cell-to-cell recognition · adhesion"]]],
 ["Fluid mosaic",[
  ["Lipid","flip · rotate · flow"],
  ["Tight junction","กั้นไม่ให้ protein ไหล (epithelial cells)"]]]]],
["Membrane proteins","สไลด์ 46–55",[
 ["ชนิด",[
  ["Peripheral","เกาะผิวด้านในหรือนอก"],
  ["Integral / transmembrane","ฝังหรือทะลุตลอดความหนา"],
  ["Glycoprotein","protein ที่มี carbohydrate"]]],
 ["6 หน้าที่",[
  ["Channel","ทางผ่านเฉพาะสาร · ligand-/voltage-/mechanical-gated"],
  ["Transporter","จับสารแล้วเปลี่ยน conformation · uniport · antiport · symport"],
  ["Receptor","จับ ligand → signal transduction เช่น insulin receptor"],
  ["Identity marker","จดจำ cell กัน เช่น MHC"],
  ["Cell adhesion","ยึด cell คงรูปร่าง"],
  ["Membrane enzyme","lactase · adenylyl cyclase"]]]]],
["Nucleus & Ribosome","สไลด์ 56–64",[
 ["Nucleus",[
  ["Nuclear membrane","2 ชั้น · outer ต่อ rough ER · มี nucleopore"],
  ["Nucleolus","ไม่มีเยื่อหุ้ม · มี rRNA → ribosome"],
  ["Chromatin","DNA + histone · transcription"]]],
 ["Ribosome",[
  ["Prokaryote","70S = 50S + 30S subunit"],
  ["Eukaryote","80S = 60S + 40S"],
  ["Polyribosome","หลายตัวสร้าง protein เดียวกัน"],
  ["SRP","นำ ribosome ไป rough ER (signal sequence)"]]]]],
["Membranous organelles","สไลด์ 59–71",[
 ["Mitochondria",[
  ["Double membrane","cristae เพิ่มพื้นที่ · matrix"],
  ["หน้าที่","สร้าง ATP"],
  ["mtDNA","circular 37 genes · ถ่ายทอดทางแม่"]]],
 ["ER & Golgi",[
  ["Rough ER","มี ribosome → protein"],
  ["Smooth ER","tubule → lipid"],
  ["Golgi","cis (หัน ER) → trans · modify · package · distribute"],
  ["Secretion","constitutive (ต่อเนื่อง) · regulated (รอสัญญาณ)"]]],
 ["Lysosome & peroxisome",[
  ["Lysosome","pH 5.0 · ย่อยสิ่งแปลกปลอม · autophagy · autolysis"],
  ["Peroxisome","catalase ทำลาย H₂O₂ · ใช้ O₂ ไม่ผลิต ATP"],
  ["Peroxisome พบมาก","liver · kidney · 200–300/cell"]]]]],
["Cytoskeleton","สไลด์ 72–84",[
 ["หน้าที่",[
  ["คงรูปร่าง","และเป็นโครงให้ cell"],
  ["การเคลื่อนที่","cell (amoeboid · cilia · flagella) · organelle"]]],
 ["3 ชนิด",[
  ["Microfilament","actin บางสุด · G-actin → F-actin · ค้ำ microvilli"],
  ["Intermediate filament","keratin · vimentin/desmin · neurofilament · lamin"],
  ["Microtubule","α/β-tubulin · 13 protofilament · ท่อกลวง"]]],
 ["โครงสร้างพิเศษ",[
  ["Centriole","9 triplets (9+0)"],
  ["Cilia / flagella","9 doublets + 2 (9+2 axoneme)"],
  ["Spindle fiber","kinetochore · astral microtubules"]]],
 ["Motor protein",[
  ["Kinesin","(−) → (+) · anterograde"],
  ["Dynein","(+) → (−) · retrograde"]]]]]
]};

MM.c03={root:"Membrane Transport",b:[
["Selective permeability","สไลด์ 88–93",[
 ["หลัก",[
  ["Selective permeability","สารผ่านได้ไม่เท่ากัน"],
  ["Electrochemical gradient","concentration + electrical gradient"]]],
 ["ผ่านได้ / ไม่ได้",[
  ["Permeable","CO₂ · O₂ · N₂ · ethanol"],
  ["ผ่านได้เล็กน้อย","H₂O · urea"],
  ["Impermeable","glucose · ion · amino acid · ATP · protein"]]],
 ["กลไก",[
  ["Simple diffusion","ผ่าน lipid bilayer"],
  ["Facilitated diffusion","carrier / channel เช่น aquaporin"],
  ["Active transport","Na⁺/K⁺ pump"]]]]],
["Simple diffusion & Fick","สไลด์ 94–98",[
 ["ลักษณะ",[
  ["Passive","ตาม gradient · not specific"],
  ["สารที่แพร่ได้ ⭐#6","เล็ก · ไม่มีประจุ · lipophilic (ethanol)"]]],
 ["Fick's law",[
  ["J = −DA·ΔC/ΔX","แปรผันตรงกับ D · A · ΔC"],
  ["ความหนา ⭐#7","แปรผกผัน"],
  ["D = kT/6πrη","T ↑ เร็ว · r หรือ η ↑ ช้า"]]]]],
["Osmosis & tonicity","สไลด์ 99–103",[
 ["Osmosis",[
  ["นิยาม","น้ำแพร่ผ่าน selectively permeable membrane"],
  ["ทิศน้ำ","osmolarity ต่ำ → สูง"],
  ["van't Hoff","π = nCRT"]]],
 ["Osmolarity",[
  ["คำนวณ","mmol/L × จำนวน particle"],
  ["NaCl 1 mM","= 2 mOsm/L"],
  ["Plasma","≈ 300 mOsm/L"]]],
 ["Tonicity",[
  ["นิยาม","นับเฉพาะ solute ที่ผ่าน membrane ไม่ได้"],
  ["NaCl 150 mM ⭐#8","isotonic · cell ไม่เปลี่ยน"],
  ["Urea 300 mOsm/L","isoosmotic แต่ hypotonic → cell บวม"],
  ["Hyper / hypotonic","เหี่ยว (crenated) · บวมจนแตก (lysed)"]]]]],
["Channels & transporters","สไลด์ 104–113, 126",[
 ["Facilitated",[
  ["คุณสมบัติ","specificity · saturation · competition"],
  ["กราฟ","อิ่มตัว · ต่างจาก simple diffusion ที่เป็นเส้นตรง"]]],
 ["Channel",[
  ["Gating","voltage · ligand · cyclic nucleotide · stress"],
  ["Pore","AQP1 (water channel) เปิดตลอด"],
  ["ความเร็ว","~10⁶–10⁸ ions/s"]]],
 ["Transporter ⭐#9",[
  ["กลไก","จับสารแล้วเปลี่ยน conformation"],
  ["Symport","Na⁺-glucose · Na⁺-K⁺-2Cl⁻"],
  ["Antiport","Na⁺-H⁺ · Cl⁻-HCO₃⁻"],
  ["GLUT1","ไม่เปิดทะลุ · 200–50,000 /s"]]]]],
["Active transport","สไลด์ 114–119",[
 ["Primary",[
  ["Na⁺/K⁺ ATPase","3 Na⁺ ออก · 2 K⁺ เข้า · ใช้ ATP ตรง"],
  ["พลังงาน","~40% ของ cellular ATP"],
  ["ทำงานลด","ขาด ATP · digitalis · อุณหภูมิต่ำ"]]],
 ["Secondary",[
  ["หลัก","ใช้ Na⁺ gradient ลากสารอื่น"],
  ["SGLT1 ⭐#10","glucose เข้า cell ลำไส้"],
  ["Na⁺ ออก basolateral ⭐#11","primary active"],
  ["Glucose สู่เลือด","facilitated (carrier)"]]]]],
["Endo-/exocytosis & transepithelial","สไลด์ 120–126",[
 ["Vesicle",[
  ["Phagocytosis","กิน · pseudopods"],
  ["Pinocytosis","ดื่ม · nonselective"],
  ["Receptor-mediated","LDL · clathrin-coated pit · caveolae"],
  ["Exocytosis","docking & fusion ด้วย SNAPs & SNAREs"]]],
 ["Epithelium",[
  ["Polarity","apical · basolateral (Na⁺/K⁺ ATPase)"],
  ["Transcellular","ผ่าน cell"],
  ["Paracellular","ผ่าน tight junction"],
  ["น้ำ ⭐#12","aquaporin · tight junction · solvent drag"]]]]],
["Kinetics: Km, Vmax & inhibitors","สไลด์ 128–142",[
 ["ค่า",[
  ["Vmax","transport สูงสุด · ขึ้นกับจำนวน transporter"],
  ["Km ⭐#13","[substrate] ที่ ½ Vmax · Km ต่ำ = affinity สูง"],
  ["Drug A","Km X 10 · Y 500 → ยา 5–10 µg/mL ไป X"]]],
 ["Inhibitor",[
  ["Competitive","site เดียวกัน · Km ↑ · Vmax เท่าเดิม"],
  ["Non-competitive ⭐#14","site อื่น · Km เท่าเดิม · Vmax ↓"],
  ["Ki","Ki สูง = จับน้อย · ≈ IC₅₀"]]],
 ["Regulation",[
  ["Insulin","GLUT4 ขึ้น membrane → Vmax ↑"],
  ["GLP-2","SGLT1 ใน jejunum ↑"]]]]],
["Glucose transporters (GLUT)","สไลด์ 143",[
 ["ชนิด",[
  ["GLUT1","ทั่วไป · BBB · low Km"],
  ["GLUT2","β cell · liver · intestine · kidney · high Km"],
  ["GLUT3 ⭐#15","neuron · placenta · testes · low Km high capacity"],
  ["GLUT4","adipose · skeletal muscle · insulin sensitive"],
  ["GLUT5","small intestine · fructose"]]]]]
]};
