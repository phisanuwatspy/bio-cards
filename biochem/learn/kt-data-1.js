/* ★ สรุปกันตาย · Biochem 1–5 · KT.sNN = {g:[[groupTitle, [[cue, answer(html), slide, star?], ...]], ...]}
   star = 1 → ⭐ ข้อเขียน (from ข้อเขียน มิดเทอม.pdf / แนว.pdf) */
window.KT={
s01:{g:[
 ["น้ำ & แรงยึดเหนี่ยว",[
  ["น้ำเป็นโมเลกุลแบบไหน","<b>มีขั้ว</b> (polar) · มุมงอ · O δ− H δ+ → เกิด <b>hydrogen bond</b>","สไลด์ 11"],
  ["Hydrophilic / phobic / amphiphilic","ชอบน้ำ = มีขั้ว · หนีน้ำ = ไม่มีขั้ว · <b>amphiphilic</b> มีทั้งสองส่วน เช่น phospholipid","สไลด์ 13"],
  ["แรงภายใน vs ระหว่างโมเลกุล","ภายใน: ionic · covalent · coordinate covalent · ระหว่าง: <b>H-bond · van der Waals · dipole</b>","สไลด์ 14–16"]]],
 ["pH & กรด-เบส",[
  ["pH","<b>pH = −log[H⁺]</b> · Kw = 10⁻¹⁴ ที่ 25°C · pH + pOH = 14 · น้ำบริสุทธิ์ pH 7","สไลด์ 17–18"],
  ["3 ทฤษฎีกรด-เบส","<b>Arrhenius</b> ในน้ำให้ H⁺/OH⁻ · <b>Brønsted</b> ให้/รับ H⁺ (มีคู่ conjugate) · <b>Lewis</b> กรดรับคู่ e⁻ เบสให้คู่ e⁻","สไลด์ 21",1],
  ["กรดแก่ vs กรดอ่อน","กรดแก่แตกตัว<b>สมบูรณ์</b> (HCl, H₂SO₄, HNO₃) · กรดอ่อนแตกตัวไม่สมบูรณ์ (HF)","สไลด์ 22"],
  ["คำนวณ pH","HCl 2×10⁻⁵ M → pH ≈ <b>4.7</b> · NaOH 5×10⁻⁴ M → pOH ≈ 3.3 → pH ≈ <b>10.7</b>","สไลด์ 24"]]],
 ["บัฟเฟอร์",[
  ["Buffer คืออะไร","<b>กรดอ่อน + เกลือของมัน</b> (หรือเบสอ่อน + เกลือ) ต้านการเปลี่ยน pH","สไลด์ 26"],
  ["เติมกรด / เบส","+H⁺: A⁻ + H⁺ → HA · +OH⁻: HA + OH⁻ → A⁻ + H₂O","สไลด์ 26"],
  ["Henderson-Hasselbalch","<b>pH = pKa + log([A⁻]/[HA])</b> · ดีสุดเมื่อ [A⁻] = [HA] → <b>pH = pKa</b>","สไลด์ 25–26, 28",1],
  ["pH เลือด","ปกติ <b>7.4</b> · 7.0 acidosis · 7.8 alkalosis · คุมด้วย buffer · หายใจขับ CO₂ · ไตขับ H⁺","สไลด์ 29"]]],
 ["ไอโซเมอร์ & การเรียกชื่อ",[
  ["Structural vs Stereo","structural ต่อกันต่าง · stereo ต่อเหมือนกัน <b>จัดตัวในที่ว่างต่าง</b>","สไลด์ 30, 34"],
  ["Enantiomer vs Diastereomer","enantiomer = ภาพในกระจก บิดแสงตรงข้าม สมบัติกายภาพเหมือน · diastereomer ไม่ใช่ภาพในกระจก สมบัติกายภาพ<b>ต่าง</b>","สไลด์ 35–37"],
  ["จำนวน isomer · racemic","<b>2ⁿ</b> (n = asymmetric C) · racemic = d + l 1:1 <b>ไม่บิดแสง</b> · meso ไม่บิดแสงเช่นกัน","สไลด์ 30–32, 39–40",1],
  ["D/L","–OH ที่ asymmetric C <b>ตัวสุดท้าย</b> อยู่ขวา = D · D/L ≠ d/l (ทิศบิดแสง)","สไลด์ 44–46",1],
  ["R/S","priority ตามเลขอะตอม · ตัวต่ำสุดชี้หลัง · <b>ตามเข็ม = R</b> ทวน = S · ระบุตำแหน่ง C ด้วย","สไลด์ 47–48",1]]]
]},
s02:{g:[
 ["นิยาม & Monosaccharide",[
  ["คาร์โบไฮเดรต","polyhydroxy <b>aldehyde หรือ ketone</b> · (CH₂O)ₙ n ≥ 3","สไลด์ 2"],
  ["Aldose vs Ketose","aldose มี <b>–CHO</b> (glucose) · ketose มี <b>C=O</b> (fructose)","สไลด์ 4"],
  ["แบ่งตามจำนวนหน่วย","mono 1 · oligo <b>2–10</b> · poly หลายหน่วย","สไลด์ 3, 22"]]],
 ["ไอโซเมอร์ของน้ำตาล",[
  ["D/L ของน้ำตาล","ดู –OH ที่ C ตัวสุดท้าย (มี –CH₂OH) · ขวา = <b>D</b> · เทียบ glyceraldehyde","สไลด์ 10",1],
  ["Epimer","ต่างกันที่ C ตำแหน่งเดียว · Glc–Man = <b>C2</b> · Glc–Gal = <b>C4</b>","สไลด์ 11"],
  ["Anomer","ปิดวงเป็น hemiacetal · anomeric C = <b>C1</b> · <b>α = –OH ล่าง · β = –OH บน</b>","สไลด์ 13",1],
  ["Mutarotation","α ⇄ β ในน้ำผ่านสายเปิด · β-D-glucose คงตัวกว่า (–OH ที่ C1 อยู่ equatorial)","สไลด์ 49"]]],
 ["อนุพันธ์ & Disaccharide",[
  ["Amino / Deoxy sugar","amino: –OH → <b>–NH₂</b> · deoxy: –OH → <b>–H</b> (2-deoxyribose)","สไลด์ 17, 20",1],
  ["Sugar acid","aldonic (C1) · uronic (C6) · aldaric (ทั้งคู่)","สไลด์ 18"],
  ["Maltose · Lactose · Sucrose","Glc-α(1→4)-Glc · Gal-β(1→4)-Glc · Glc-α1→β2-Fru","สไลด์ 23"],
  ["Reducing sugar","มี anomeric –OH อิสระ · <b>sucrose = non-reducing</b>","สไลด์ 25"]]],
 ["Polysaccharide & การทดสอบ",[
  ["Starch","amylose <b>α1,4</b> (~20%, I₂ น้ำเงิน) + amylopectin α1,4 + แขนง <b>α1,6</b> (~80%)","สไลด์ 31–32",1],
  ["Glycogen vs Cellulose","glycogen คล้าย amylopectin <b>แขนงสั้นกว่า</b> · cellulose glucose <b>β1,4</b> สายตรง ไม่ละลายน้ำ","สไลด์ 33–34",1],
  ["Inulin · Chitin","inulin fructose <b>β1,2</b> · chitin N-acetylglucosamine <b>β1,4</b>","สไลด์ 36–37",1],
  ["Homo vs Hetero","homo ได้ monosaccharide <b>ชนิดเดียว</b> · hetero มากกว่า 1 ชนิด","สไลด์ 30",1],
  ["Resistant starch","แป้งที่เอนไซม์ในลำไส้เล็ก<b>ย่อยไม่ได้</b> สมบัติเหมือนใยอาหาร","สไลด์ 40, 44",1],
  ["การทดสอบ","Benedict/Fehling/Barfoed = <b>รีดิวซ์</b> · Molisch ทั่วไป · Seliwanoff <b>ketose</b> · Bial <b>pentose</b> · Iodine แป้ง","สไลด์ 50–54"]]]
]},
s03:{g:[
 ["สมบัติ & กรดไขมัน",[
  ["ลิพิด","<b>ไม่ละลายน้ำ</b> ละลายใน non-polar solvent · amphipathic","สไลด์ 3"],
  ["Saturated vs Unsaturated","sat ไม่มีพันธะคู่ · unsat มีพันธะคู่ (<b>cis ทำให้งอ</b>)","สไลด์ 4–6"],
  ["จุดหลอมเหลว","สายยาว → m.p. <b>↑</b> · พันธะคู่มาก → m.p. <b>↓</b>","สไลด์ 31"],
  ["Δ vs ω","Δ นับจาก –COOH · ω นับจาก –CH₃ · 18:2 Δ9,12 = <b>ω-6</b>","สไลด์ 5"]]],
 ["Glyceride · Membrane lipid",[
  ["Fat vs Oil","TG ทั้งคู่ · fat = <b>saturated</b> มาก แข็ง · oil = <b>unsaturated</b> มาก เหลว","สไลด์ 15",1],
  ["Phosphoglyceride","C3 ของ glycerol ต่อแอลกอฮอล์ด้วย phosphodiester · เช่น <b>lecithin</b>","สไลด์ 17"],
  ["Sphingolipid","sphingosine + FA (amide) = <b>ceramide</b> → sphingomyelin (myelin sheath)","สไลด์ 21–22"],
  ["Wax","ester FA สายยาว + แอลกอฮอล์สายยาว · ไขผึ้ง = myricyl palmitate","สไลด์ 19"]]],
 ["Steroid & Terpene",[
  ["Cholesterol","สารตั้งต้นของ <b>bile acid · steroid hormone · vitamin D</b>","สไลด์ 29"],
  ["Bile acid","ตับสร้าง เก็บที่ถุงน้ำดี · <b>emulsify</b> ไขมัน","สไลด์ 29"],
  ["Vitamin D₃","สร้างที่ผิวหนังจาก <b>7-dehydrocholesterol</b> (สไลด์เขียนผิดเป็น 7-dehydroxy…)","สไลด์ 30"],
  ["Terpene","อนุพันธ์ isoprene · <b>vitamin A, E, K</b>","สไลด์ 25"]]],
 ["ปฏิกิริยา & Lipoprotein",[
  ["Saponification","TG + 3KOH → glycerol + <b>สบู่ 3</b> · steroid, vit A D E K = non-saponifiable","สไลด์ 32"],
  ["Hydrogenation","เติม H₂ ที่พันธะคู่ → เนยเทียม · อาจเกิด <b>trans fat → LDL ↑</b>","สไลด์ 34–35"],
  ["Rancidity","hydrolytic · oxidative · ketonic · vitamin E ชะลอ oxidative","สไลด์ 36–38"],
  ["Lipoprotein","chylomicron < VLDL < LDL < <b>HDL</b> (หนาแน่นสุด) · <b>LDL ขน cholesterol</b> ในเลือด","สไลด์ 42",1],
  ["Iodine value","บอก<b>ความไม่อิ่มตัว</b> ของกรดไขมัน","สไลด์ 35–36"]]]
]},
s04:{g:[
 ["กรดอะมิโน",[
  ["โครงสร้าง","–NH₂ · –COOH · R บน α-C · ส่วนใหญ่ <b>L-form</b>","สไลด์ 2"],
  ["Essential amino acid","สร้างเองไม่ได้ ต้องกิน: <b>Val Ile Lys His Trp Phe Thr Met Leu Arg</b> (PVT TIM HALL)","สไลด์ 7",1],
  ["Glycine","ไม่ chiral · <b>ไม่บิดแสง</b>","สไลด์ 8"],
  ["280 nm","aromatic: <b>Phe · Tyr · Trp</b> ใช้หาปริมาณโปรตีน","สไลด์ 9–10"]]],
 ["ประจุ & ปฏิกิริยาทดสอบ",[
  ["Zwitterion · pI","มี –NH₃⁺ และ –COO⁻ · <b>pI = ประจุสุทธิ 0</b> ตกตะกอน","สไลด์ 11–12"],
  ["pH vs pI","pH < pI → <b>บวก</b> · pH > pI → <b>ลบ</b>","สไลด์ 12"],
  ["Ninhydrin","หมู่ amino อิสระ → <b>ม่วง</b> · proline → <b>เหลือง</b>","สไลด์ 16"],
  ["ทดสอบหมู่ R","Xanthoproteic aromatic · Sakaguchi guanidine · Hopkins-Cole indole · Lead sulfide กำมะถัน","สไลด์ 18"]]],
 ["โครงสร้างโปรตีน",[
  ["Peptide","peptide bond = n − 1 · เขียน N → C · oligo < 10 · poly 10–100 · protein > 100","สไลด์ 19"],
  ["1° → 4°","1° ลำดับ · 2° <b>α-helix/β-sheet</b> (H-bond) · 3° รูป 3D (S–S, ionic, hydrophobic) · 4° หลาย subunit (<b>Hb α₂β₂</b>)","สไลด์ 24–29"],
  ["Fibrous vs Globular","fibrous: keratin · fibroin · collagen · globular: enzyme","สไลด์ 28"]]],
 ["Denaturation & การละลาย",[
  ["Denaturation","ทำลาย <b>2°, 3°, 4°</b> · 1° ยังอยู่","สไลด์ 30"],
  ["ปัจจัยเสียสภาพ","physical: <b>ความร้อน</b> UV ความดัน · chemical: กรด/เบส <b>metal ion</b> urea SDS · biological: protease","สไลด์ 30",1],
  ["Salting in / out","in: เกลือ <b>< 0.3 M</b> ละลายดีขึ้น · out: <b>> 1 M</b> ตกตะกอน (เต้าหู้)","สไลด์ 42–43",1],
  ["Functional property","solubility · water binding · emulsifier · foaming (ดีที่ pI) · texturization · gelation (gelatin)","สไลด์ 38, 49–50"]]]
]},
s05:{g:[
 ["หลักการ",[
  ["Enzyme ทำอะไร","catalyst · <b>ลด Ea</b> · ถึงสมดุลเร็วขึ้น","สไลด์ 4"],
  ["Lock & key vs Induced fit","Fischer รูปร่างพอดีกัน · Koshland S <b>เหนี่ยวนำ</b>ให้ E เปลี่ยนรูป","สไลด์ 5"],
  ["Ribozyme · Abzyme","ribozyme = <b>RNA</b> · abzyme = <b>antibody</b> ที่เร่งปฏิกิริยาได้","สไลด์ 3",1],
  ["6 Class","Oxido · Trans · Hydro · Lyase · Iso · <b>Ligase (ใช้ ATP)</b> = Over The HiLL","สไลด์ 11–17"]]],
 ["Kinetics & ปัจจัย",[
  ["Michaelis-Menten","<b>V = Vmax[S] / (Km + [S])</b>","สไลด์ 18–20",1],
  ["Km","<b>[S] ที่ V = Vmax/2</b> · Km ต่ำ = affinity สูง","สไลด์ 21",1],
  ["kcat","Vmax/[E] = <b>turnover number</b>","สไลด์ 21–22"],
  ["Lineweaver-Burk","ตัดแกน y = <b>1/Vmax</b> · แกน x = <b>−1/Km</b>","สไลด์ 24"],
  ["หน่วย","1 U = <b>1 µmol/min</b> · 1 katal = 1 mol/s · (สไลด์เขียน 1 kat = 1/60 U ผิด)","สไลด์ 29"]]],
 ["ตัวยับยั้ง",[
  ["Competitive","แย่ง active site · <b>Km ↑ · Vmax เท่าเดิม</b> · แก้ด้วยเพิ่ม [S] · malonic acid","สไลด์ 33–34, 37",1],
  ["Noncompetitive","allosteric site · <b>Vmax ↓ · Km เท่าเดิม</b> · EDTA, Ag⁺, Pb²⁺","สไลด์ 35, 37",1],
  ["Uncompetitive","จับ ES · <b>Vmax ↓ · Km ↓</b>","สไลด์ 36–37",1],
  ["Irreversible","<b>covalent bond</b> · DIPF · sarin · parathion · iodoacetamide (–SH)","สไลด์ 38–39"]]],
 ["การควบคุม & Coenzyme",[
  ["Zymogen","pepsinogen <b>(H⁺)</b> → pepsin · trypsinogen <b>(enterokinase)</b> → trypsin","สไลด์ 43",1],
  ["Isozyme","โครงสร้างต่าง <b>เร่งปฏิกิริยาเดียวกัน</b> · LDH 5 ชนิด","สไลด์ 45",1],
  ["Allosteric","กราฟ <b>sigmoid</b> · feedback inhibition","สไลด์ 41–42"],
  ["Holoenzyme","<b>apoenzyme + cofactor</b> (metal ion / coenzyme)","สไลด์ 58"],
  ["Coenzyme ↔ วิตามิน","NAD⁺ B3 · FAD B2 · TPP B1 · PLP B6 · CoA B5 · biotin carboxyl · THF 1-C","สไลด์ 63–70"]]]
]}
};
