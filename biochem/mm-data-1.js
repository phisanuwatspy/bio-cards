/* Mind map · Biochem 1–5 · one branch per Tutor lesson: [label, lessonIndex, [[leaf, note],…]] */
window.MM=window.MM||{};
window.MMLES={
 s01:["สไลด์ 2–3","สไลด์ 11–16","สไลด์ 17–22","สไลด์ 25–28","สไลด์ 30–41","สไลด์ 44–48"],
 s02:["สไลด์ 2–4","สไลด์ 10–13","สไลด์ 16–21","สไลด์ 23–25","สไลด์ 31–37","สไลด์ 50–54"],
 s03:["สไลด์ 2–3","สไลด์ 4–5, 31","สไลด์ 14–24","สไลด์ 25–30","สไลด์ 32–39","สไลด์ 42–46"],
 s04:["สไลด์ 2–10","สไลด์ 11–12","สไลด์ 15–18","สไลด์ 19–22","สไลด์ 23–29","สไลด์ 30–45","สไลด์ 38–51"],
 s05:["สไลด์ 2–8","สไลด์ 9–17","สไลด์ 18–26","สไลด์ 27–31","สไลด์ 32–39","สไลด์ 41–45","สไลด์ 58–72"]
};
MM.s01={root:"Intro to Biochem",b:[
["ชีวเคมีคืออะไร",0,[["Biomolecules","โมเลกุลที่ประกอบเป็นสิ่งมีชีวิต"],["Metabolism","ปฏิกิริยาเคมีในเซลล์และเนื้อเยื่อ"],["4 กลุ่มหลัก","carbohydrate · lipid · protein · nucleic acid"],["ต่างจาก Orgchem","ชีวเคมีศึกษาหน้าที่ในสิ่งมีชีวิต"]]],
["น้ำ",1,[["Polar","O δ− · H δ+ · มุมงอ"],["Hydrogen bond","แรงระหว่างโมเลกุลน้ำ"],["Hydrophilic / phobic","มีขั้วละลาย · ไม่มีขั้วไม่ละลาย"],["Amphiphilic","มีทั้งสองส่วน เช่น phospholipid"]]],
["pH & กรด-เบส",2,[["pH = −log[H⁺]","น้ำบริสุทธิ์ pH 7 · pH + pOH = 14"],["Kw","[H⁺][OH⁻] = 10⁻¹⁴ ที่ 25°C"],["⭐ Arrhenius","กรดให้ H⁺ เบสให้ OH⁻ ในน้ำ"],["⭐ Brønsted","ให้/รับ proton · คู่ conjugate"],["⭐ Lewis","กรดรับคู่ e⁻ เบสให้คู่ e⁻"]]],
["Buffer",3,[["HA + A⁻","กรดอ่อน + เกลือของมัน"],["+ H⁺","A⁻ รับไว้ → HA"],["+ OH⁻","HA ให้ H⁺ → H₂O"],["Henderson-Hasselbalch","pH = pKa + log([A⁻]/[HA])"],["⭐ ดีสุดที่ pH = pKa","[A⁻] = [HA]"]]],
["ไอโซเมอร์",4,[["Structural","ต่อกันต่าง"],["Stereoisomer","จัดตัวในที่ว่างต่าง"],["Enantiomer","ภาพในกระจก บิดแสงตรงข้าม"],["Diastereomer","ไม่ใช่ภาพในกระจก"],["⭐ Racemic · Meso","ไม่บิดแสงทั้งคู่"],["⭐ 2ⁿ","n = asymmetric carbon"]]],
["D/L · R/S",5,[["⭐ D/L","–OH ที่ asymmetric C ตัวสุดท้าย ขวา = D"],["d/l ≠ D/L","d/l คือทิศการบิดแสงที่วัดได้"],["⭐ R/S","priority ตามเลขอะตอม · ตามเข็ม = R"],["ต่ำสุดชี้หลัง","แล้ววน 1 → 2 → 3"]]]
]};
MM.s02={root:"Carbohydrate",b:[
["นิยาม",0,[["(CH₂O)ₙ","polyhydroxy aldehyde/ketone · n ≥ 3"],["Aldose","มี –CHO เช่น glucose"],["Ketose","มี C=O เช่น fructose"],["Triose → Hexose","จำนวน C 3 → 6"]]],
["ไอโซเมอร์ของน้ำตาล",1,[["⭐ D/L","–OH ที่ C ตัวสุดท้าย"],["Epimer","ต่างที่ C เดียว · Glc–Man (C2) · Glc–Gal (C4)"],["Pyranose / Furanose","วง 6 / 5 เหลี่ยม"],["⭐ α / β anomer","–OH ที่ C1 ล่าง / บน"],["Mutarotation","α ⇄ β ในน้ำ"]]],
["อนุพันธ์",2,[["Aldonic · Uronic · Aldaric","ออกซิไดซ์ C1 · C6 · ทั้งคู่"],["Sugar alcohol","รีดิวซ์ C=O"],["⭐ Amino sugar","–OH → –NH₂"],["⭐ Deoxy sugar","–OH → –H เช่น 2-deoxyribose"],["Glycoside","aglycone + น้ำตาล"]]],
["Disaccharide",3,[["Maltose","Glc-α(1→4)-Glc"],["Lactose","Gal-β(1→4)-Glc"],["Sucrose","Glc-α1→β2-Fru · non-reducing"],["Reducing sugar","anomeric –OH อิสระ"]]],
["Polysaccharide",4,[["⭐ Amylose","α1→4 · I₂ น้ำเงิน · ~20%"],["⭐ Amylopectin","+ แขนง α1→6 · ~80%"],["⭐ Glycogen","แขนงสั้นกว่า · สัตว์"],["⭐ Cellulose","β1→4 สายตรง"],["⭐ Chitin · Inulin","GlcNAc β1→4 · fructose β1→2"]]],
["การทดสอบ",5,[["Benedict · Fehling · Barfoed","สมบัติรีดิวซ์"],["Molisch","คาร์โบไฮเดรตทุกชนิด"],["Seliwanoff","ketose"],["Bial","pentose"],["Iodine","แป้ง"]]]
]};
MM.s03={root:"Lipid",b:[
["สมบัติ",0,[["ไม่ละลายน้ำ","ละลายใน ether · chloroform"],["Amphipathic","มีทั้งส่วนมีขั้วและไม่มีขั้ว"],["หน้าที่","พลังงาน · เยื่อหุ้มเซลล์ · ฉนวน · สารตั้งต้น"]]],
["Fatty acid",1,[["–COOH + สาย C","C เลขคู่"],["Saturated","ไม่มีพันธะคู่ · m.p. สูง"],["Unsaturated cis","สายงอ · m.p. ต่ำ"],["18:2 Δ9,12","C 18 · พันธะคู่ 2"],["ω = n − Δ","linoleic → ω-6"]]],
["Glyceride & Membrane",2,[["Triglyceride","glycerol + FA 3 สาย"],["⭐ Oil / Fat","unsaturated เหลว / saturated แข็ง"],["Phosphoglyceride","เช่น lecithin"],["Sphingolipid","ceramide → sphingomyelin"],["Wax","ester ของ FA สายยาว เช่น ไขผึ้ง"]]],
["Steroid & Terpene",3,[["Cholesterol","สัตว์ · สารตั้งต้น"],["Bile acid","ตับสร้าง · emulsify ไขมัน"],["Steroid hormone · Vit D","จาก cholesterol"],["Terpene","isoprene · vit A E K"]]],
["ปฏิกิริยา",4,[["Saponification","TG + 3KOH → glycerol + สบู่"],["Non-saponifiable","steroid · vit A D E K · terpene"],["Hydrogenation","เติม H₂ · อาจเกิด trans fat"],["Rancidity","hydrolytic · oxidative · ketonic"]]],
["Lipoprotein & Test",5,[["ความหนาแน่น","chylomicron < VLDL < LDL < HDL"],["⭐ LDL","ขน cholesterol ในเลือด"],["Iodine value","บอกความไม่อิ่มตัว"],["Acrolein","glycerol"],["Liebermann-Burchard","sterol"]]]
]};
MM.s04={root:"Amino acid & Protein",b:[
["กรดอะมิโน",0,[["NH₂ · COOH · R","บน α-carbon · L-form"],["จัดกลุ่มตาม R","nonpolar · aromatic · polar · +/−"],["⭐ Essential","PVT TIM HALL"],["280 nm","Phe · Tyr · Trp"],["Glycine","ไม่ chiral · ไม่บิดแสง"]]],
["Zwitterion & pI",1,[["Zwitterion","–NH₃⁺ และ –COO⁻"],["pI","ประจุสุทธิ 0 · ตกตะกอน"],["pI = (pKa₁+pKa₂)/2","glycine 5.97"],["pH < pI","ประจุบวก → ขั้วลบ"]]],
["ปฏิกิริยาทดสอบ",2,[["Ninhydrin","ม่วง · proline เหลือง"],["Xanthoproteic","aromatic ring"],["Sakaguchi","guanidine (Arg)"],["Hopkins-Cole","indole (Trp)"],["Lead sulfide","มีกำมะถัน"]]],
["Peptide & ประเภท",3,[["Peptide bond","n − 1 · เขียน N → C"],["Oligo · Poly · Protein","< 10 · 10–100 · > 100"],["Glutathione","antioxidant"],["Conjugated protein","+ prosthetic group"]]],
["โครงสร้าง 4 ระดับ",4,[["1°","ลำดับกรดอะมิโน"],["2°","α-helix · β-sheet · H-bond"],["3°","S–S · ionic · hydrophobic"],["4°","หลาย subunit · Hb α₂β₂"]]],
["Denaturation & ละลาย",5,[["Denaturation","2°–4° พัง · 1° อยู่"],["⭐ Physical · Chemical · Biological","heat · urea/SDS · protease"],["⭐ Salting in","< 0.3 M ละลายดีขึ้น"],["⭐ Salting out","> 1 M ตกตะกอน · เต้าหู้"]]],
["Function & วัดปริมาณ",6,[["Emulsifier","ลดแรงตึงผิว"],["Foaming","คงตัวดีที่ pI"],["Gelation","gelatin"],["Kjeldahl","total nitrogen"],["Biuret · Bradford · Lowry","colorimetric"]]]
]};
MM.s05={root:"Enzyme",b:[
["เอนไซม์ทำงานอย่างไร",0,[["ลด Ea","ถึงสมดุลเร็วขึ้น"],["Active site","จับ substrate"],["Lock and key","Fischer 1890"],["Induced fit","Koshland 1958"],["⭐ Ribozyme · Abzyme","RNA · antibody"]]],
["ชื่อ & 6 Class",1,[["EC 4 หลัก","class.subclass.sub-subclass.substrate"],["Oxidoreductase","redox · dehydrogenase"],["Transferase","ย้ายหมู่ · transaminase"],["Hydrolase","ใช้น้ำ · lipase"],["Lyase · Isomerase","ตัดได้พันธะคู่ · เปลี่ยน isomer"],["Ligase","ใช้ ATP"]]],
["Michaelis-Menten",2,[["⭐ V = Vmax[S]/(Km+[S])","[S] = Km → Vmax/2"],["Km ต่ำ","affinity สูง"],["kcat","Vmax/[E] = turnover number"],["Lineweaver-Burk","y = 1/Vmax · x = −1/Km"]]],
["ปัจจัย & หน่วย",3,[["[S] · [E]","เพิ่มแล้วตัน"],["Optimum pH","pepsin 1.5–1.6 · trypsin 7.8–8.7"],["Optimum temp","สูงเกิน → เสียสภาพ"],["1 U","1 µmol/min"],["Specific activity","U/mg protein · ความบริสุทธิ์"]]],
["ตัวยับยั้ง",4,[["⭐ Competitive","Km ↑ Vmax เท่าเดิม · malonic acid"],["⭐ Noncompetitive","Vmax ↓ Km เท่าเดิม · EDTA"],["⭐ Uncompetitive","จับ ES · ทั้งคู่ ↓"],["Irreversible","covalent · DIPF · sarin"]]],
["การควบคุม",5,[["Allosteric","sigmoid · activator/inhibitor"],["Feedback inhibition","end product ยับยั้งตัวแรก"],["⭐ Zymogen","pepsinogen · trypsinogen"],["⭐ Isozyme","LDH 5 ชนิด"]]],
["Cofactor & Coenzyme",6,[["Apo + cofactor","= holoenzyme"],["NAD⁺ · FAD","B3 · B2 · พา e⁻"],["TPP · PLP","B1 carbonyl · B6 amino"],["CoA · Biotin","B5 acyl · carboxyl"],["THF · B12","1-carbon · cobalt"]]]
]};
