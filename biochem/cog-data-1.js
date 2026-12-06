/* Cognitive-map scenes · Biochem 1–5
   palace: stops [icon, place, vividImage, fact]
   canvas: q = 4 quadrants (↖ โครงสร้าง·กลไก ↗ หน้าที่·ตัวอย่าง ↙ จุดสังเกต·ข้อยกเว้น ↘ ข้อควรระวัง·ถ้าผิดปกติ) each [[cue, answer],…]
   world: setting, places [icon, place, role, [[character, persona, action],…]]
   Images and characters are invented memory hooks; facts come from the slides. */
window.COG=window.COG||{};
COG.s01=[
{t:"world",n:"เมืองบัฟเฟอร์",s:"สไลด์ 17–28",why:"H⁺ และการต้าน pH มองไม่เห็น จึงสร้างเป็นเมืองที่มีคนเฝ้าประตู",setting:"เมืองนี้ต้องรักษาระดับ pH ให้คงที่ มี H⁺ ไหลเข้ามาจากนอกเมืองตลอด",places:[
 ["gate","ประตูเมือง","จุดที่ H⁺ และ OH⁻ บุกเข้ามา",[["H⁺","ผู้บุกรุกตัวเล็ก","ยิ่งมาก pH ยิ่งต่ำ เพราะ pH = −log[H⁺]"]]],
 ["shield","ป้อมยาม","ทีมบัฟเฟอร์ = กรดอ่อน + เกลือของมัน",[["A⁻","ยามจับ H⁺","H⁺ + A⁻ → HA"],["HA","ยามจับ OH⁻","OH⁻ + HA → H₂O + A⁻"]]],
 ["calc","ศาลากลาง","ป้ายสูตร Henderson-Hasselbalch",[["นายกฯ pKa","คนถือสูตร","pH = pKa + log([A⁻]/[HA]) · ยามสองฝ่ายเท่ากัน → pH = pKa ต้านดีที่สุด"]]],
 ["drop","บ่อน้ำกลางเมือง","น้ำบริสุทธิ์",[["Kw","ผู้ดูแลบ่อ","[H⁺][OH⁻] = 10⁻¹⁴ · น้ำบริสุทธิ์ pH 7 · pH + pOH = 14"]]]]},
{t:"canvas",n:"3 ทฤษฎีกรด-เบส",s:"สไลด์ 21–22",why:"เป็นการเปรียบเทียบหลายนิยาม จึงวางลงผังพิกัด 4 มุม",q:[
 [["Arrhenius","ในน้ำ กรดให้ H⁺ เบสให้ OH⁻"],["Brønsted","กรดให้ proton เบสรับ proton"],["Lewis","กรดรับคู่ e⁻ เบสให้คู่ e⁻"]],
 [["กรดแก่","HCl · H₂SO₄ · HNO₃"],["เบสแก่","NaOH · KOH"]],
 [["คู่ conjugate","มีเฉพาะ Brønsted"],["กรดอ่อน","แตกตัวไม่สมบูรณ์ เช่น HF"]],
 [["อย่าสับสน","pH ต่ำ = [H⁺] สูง"],["บัฟเฟอร์","ต้องเป็นกรดอ่อน + เกลือ ไม่ใช่กรดแก่"]]]},
{t:"palace",n:"บันไดหา R / S",s:"สไลด์ 47–48",why:"การหา R/S เป็นลำดับขั้น จึงเดินตามจุดแวะ",intro:"เดินขึ้นบันไดวน 4 ขั้น ทุกขั้นมีอะไรให้จำ",stops:[
 ["users","ขั้นที่ 1","หมู่ทั้ง 4 ต่อแถวตามน้ำหนักอะตอม คนตัวใหญ่ยืนหน้า","จัด priority ตามเลขอะตอม เช่น –OH > –CHO > –CH₂OH > –H"],
 ["door","ขั้นที่ 2","H ตัวเล็กสุดถูกส่งไปยืนหลังประตู","ให้หมู่ priority ต่ำสุดชี้ไปด้านหลัง"],
 ["gear","ขั้นที่ 3","เฟืองนาฬิกาหมุนจาก 1 → 2 → 3","หมุนตามเข็มนาฬิกา = R"],
 ["sun","ขั้นที่ 4","หมุนกลับทางเหมือนดวงอาทิตย์ตก","ทวนเข็มนาฬิกา = S · D/L ดู –OH ที่ asymmetric C ตัวสุดท้าย ขวา = D"]]}
];
COG.s02=[
{t:"palace",n:"Glucose ปิดวง",s:"สไลด์ 11–13",why:"การปิดวงเป็นลำดับขั้น จึงเดินตามจุดแวะในห้อง",intro:"ในห้องนั่งเล่นมีสายสร้อย 6 เม็ด (C1–C6) วางอยู่",stops:[
 ["home","ประตูห้อง","สร้อยยาว 6 เม็ด เม็ดแรกถือป้าย –CHO","glucose = aldohexose (C 6 ตัว มีหมู่ aldehyde)"],
 ["scissors","โต๊ะกลาง","เม็ดที่ 5 ยื่นมือ –OH ไปจับเม็ดที่ 1","–OH ที่ C5 จับ C1 → hemiacetal"],
 ["sun","หน้าต่าง","สร้อยกลายเป็นวงหกเหลี่ยม","ได้วง pyranose (6 เหลี่ยม) · วง 5 เหลี่ยม = furanose"],
 ["eye","กระจก","มือ –OH ที่ C1 ชี้ลงหรือชี้ขึ้น","α = –OH ด้านล่าง · β = ด้านบน (anomer)"],
 ["river","อ่างน้ำ","ในน้ำ วงเปิดปิดสลับ α ⇄ β","mutarotation · β เสถียรกว่า"]]},
{t:"canvas",n:"Disaccharide & Polysaccharide",s:"สไลด์ 23–37",why:"เป็นการเปรียบเทียบพันธะและหน่วยย่อย จึงวางลงผัง 4 มุม",q:[
 [["Maltose","Glc-α(1→4)-Glc"],["Lactose","Gal-β(1→4)-Glc"],["Sucrose","Glc-α1→β2-Fru"]],
 [["Amylose","α1→4 · I₂ น้ำเงิน"],["Amylopectin","+ α1→6 แขนง"],["Glycogen","แป้งสัตว์ แขนงสั้นกว่า"]],
 [["Sucrose","non-reducing sugar"],["Cellulose","β1→4 สายตรง · ไม่ละลายน้ำ"]],
 [["Benedict ลบ","sucrose ไม่มี anomeric –OH อิสระ"],["Seliwanoff","แยก ketose · Bial แยก pentose"]]]}
];
COG.s03=[
{t:"world",n:"เมืองไขมัน",s:"สไลด์ 4–30",why:"โครงสร้างลิพิดหลายแบบจำง่ายเมื่อเป็นตัวละครในเมือง",setting:"เมืองริมน้ำที่ทุกคนไม่ชอบน้ำ แต่บางคนมีหัวชอบน้ำ",places:[
 ["road","ถนนกรดไขมัน","ชาวเมืองเป็นสายยาว",[["Saturated","คนตัวตรง","ไม่มีพันธะคู่ ยืนเบียดแน่น จุดหลอมเหลวสูง"],["cis-Unsaturated","คนหลังงอ","มีพันธะคู่ ยืนชิดกันไม่ได้ จุดหลอมเหลวต่ำ"]]],
 ["building","อาคาร Triglyceride","glycerol + FA 3 สาย",[["Oil","คนเหลวไหล","unsaturated มาก เป็นของเหลว"],["Fat","คนแข็งแรง","saturated มาก เป็นของแข็ง"]]],
 ["shield","กำแพงเมือง = เยื่อหุ้มเซลล์","phospholipid bilayer",[["Lecithin","ทหารหัวชอบน้ำ","phosphatidyl choline หันหัวหาน้ำ หางเข้าหากัน"],["Sphingomyelin","ทหารห่อสายไฟ","อยู่ใน myelin sheath"]]],
 ["factory","โรงงาน Cholesterol","steroid ของสัตว์",[["ตับ","หัวหน้าโรงงาน","สร้าง bile acid ช่วย emulsify ไขมัน"],["Steroid hormone · Vit D","สินค้าส่งออก","สร้างจาก cholesterol"]]]]},
{t:"palace",n:"สบู่จากน้ำมัน",s:"สไลด์ 32–39",why:"ปฏิกิริยาของลิพิดเป็นลำดับเหตุผล จึงเดินตามห้องในครัว",intro:"เดินในครัว 4 จุด จากทำสบู่ไปจนถึงน้ำมันเหม็นหืน",stops:[
 ["drop","อ่างล้างจาน","น้ำมัน TG 1 โมเลกุลเจอ KOH 3 ตัว","Saponification: TG + 3KOH → glycerol + สบู่ 3 โมเลกุล"],
 ["trash","ถังขยะ","steroid และ vitamin A D E K ไม่ยอมเป็นสบู่","Non-saponifiable lipid"],
 ["factory","เตาอบเนยเทียม","ฉีด H₂ เข้าพันธะคู่","Hydrogenation → อาจเกิด trans fat → LDL ↑"],
 ["ghost","ตู้กับข้าวเก่า","น้ำมันส่งกลิ่นเหม็น","Rancidity: hydrolytic · oxidative · ketonic · vitamin E ชะลอ oxidative"]]}
];
COG.s04=[
{t:"palace",n:"บันไดโครงสร้างโปรตีน",s:"สไลด์ 24–30",why:"โครงสร้าง 4 ระดับเป็นลำดับ จึงเดินขึ้นบ้าน 4 ชั้น",intro:"บ้าน 4 ชั้น ขึ้นทีละชั้นแล้วโปรตีนซับซ้อนขึ้น",stops:[
 ["road","ชั้น 1","สร้อยลูกปัดเรียงบนพื้น","1° = ลำดับกรดอะมิโน ต่อด้วย peptide bond (N → C)"],
 ["gear","ชั้น 2","สร้อยขดเป็นสปริงและพับเป็นพัด","2° = α-helix · β-pleated sheet ยึดด้วย H-bond"],
 ["home","ชั้น 3","สปริงม้วนเป็นก้อนกลมทั้งสาย","3° = รูป 3 มิติ · S–S · ionic · hydrophobic"],
 ["users","ชั้น 4","ก้อน 4 ก้อนจับมือกัน","4° = หลาย subunit เช่น hemoglobin α₂β₂"],
 ["flame","ดาดฟ้า","ไฟไหม้ ก้อนคลายเป็นเส้น แต่ลูกปัดยังเรียงเหมือนเดิม","Denaturation: 2°–4° พัง · 1° ยังอยู่"]]},
{t:"canvas",n:"ปฏิกิริยาทดสอบกรดอะมิโน",s:"สไลด์ 16–18",why:"การทดสอบหลายชนิดจำแยกกลุ่มได้ด้วยผัง 4 มุม",q:[
 [["Ninhydrin","หมู่ amino อิสระ → สีม่วง"],["Xanthoproteic","aromatic ring"],["Hopkins-Cole","indole (Trp)"]],
 [["Sakaguchi","guanidine (Arg)"],["Lead sulfide","กรดอะมิโนที่มีกำมะถัน"],["280 nm","Phe · Tyr · Trp"]],
 [["Proline","ninhydrin ได้สีเหลือง"],["Glycine","ไม่ chiral · ไม่บิดแสง"]],
 [["pH = pI","โปรตีนละลายน้อยสุด ตกตะกอน"],["Salting out","เกลือ > 1 M ตกตะกอน"]]]},
{t:"world",n:"ตลาดประจุ",s:"สไลด์ 11–12",why:"ประจุของกรดอะมิโนมองไม่เห็น จึงให้ตัวละครถือลูกโป่ง",setting:"ตลาดที่ระดับ pH เปลี่ยนไปตามซอย",places:[
 ["sun","ซอยกรด (pH ต่ำ)","H⁺ เยอะ",[["Glycine","พ่อค้าถือลูกโป่ง +","รับ H⁺ คืนจนเป็นบวก เดินไปขั้วลบ"]]],
 ["home","ลานกลาง (pH = pI)","ประจุสุทธิ 0",[["Zwitterion","คนถือ + และ −","–NH₃⁺ และ –COO⁻ หักล้าง ไม่เดินไปไหน ตกตะกอนง่าย"]]],
 ["snow","ซอยเบส (pH สูง)","H⁺ น้อย",[["Glycine","พ่อค้าถือลูกโป่ง −","เสีย H⁺ จนเป็นลบ เดินไปขั้วบวก"]]]]}
];
COG.s05=[
{t:"world",n:"ร้านแคชเชียร์เอนไซม์",s:"สไลด์ 18–37",why:"จลนศาสตร์และการยับยั้งมองไม่เห็น จึงสร้างเป็นร้านค้าที่มีแคชเชียร์",setting:"เอนไซม์คือแคชเชียร์ substrate คือลูกค้า product คือใบเสร็จ",places:[
 ["users","หน้าเคาน์เตอร์","คิวลูกค้า [S]",[["ลูกค้าน้อย","คิวสั้น","V ∝ [S] · first order"],["ลูกค้าล้น","คิวยาว","V ≈ Vmax · zero order (เอนไซม์อิ่มตัว)"]]],
 ["calc","ป้ายหน้าร้าน","ตัวเลขประสิทธิภาพ",[["Km","จำนวนลูกค้าที่ทำให้ได้ครึ่ง Vmax","Km ต่ำ = จับลูกค้าแน่น (affinity สูง)"],["kcat","ความเร็วแคชเชียร์ 1 คน","Vmax/[E] = turnover number"]]],
 ["door","ช่องเคาน์เตอร์ = Active site","ลูกค้าต้องเข้าช่องนี้",[["Competitive","คนแย่งคิว","หน้าคล้ายลูกค้า แย่ง active site · Km ↑ Vmax เท่าเดิม · เพิ่มลูกค้าชนะได้"]]],
 ["gear","หลังร้าน = Allosteric site","สวิตช์ควบคุม",[["Noncompetitive","คนถอดปลั๊กเครื่อง","Vmax ↓ Km เท่าเดิม เช่น EDTA"],["End product","ผู้จัดการ","feedback inhibition ยับยั้งเอนไซม์ตัวแรก"]]],
 ["scissors","กาวราดเคาน์เตอร์","พังถาวร",[["Irreversible","คนร้าย","covalent bond เช่น DIPF · sarin · parathion"]]]]},
{t:"canvas",n:"6 Class ของเอนไซม์",s:"สไลด์ 11–17",why:"6 กลุ่มต้องเทียบชนิดปฏิกิริยา จึงวางลงผัง 4 มุม",q:[
 [["1 Oxidoreductase","redox · dehydrogenase"],["2 Transferase","ย้ายหมู่ · transaminase · kinase"],["3 Hydrolase","ใช้น้ำ · lipase · amylase"]],
 [["4 Lyase","ตัด C–C, C–S, C–N ได้พันธะคู่ · decarboxylase"],["5 Isomerase","เปลี่ยน isomer · racemase"],["6 Ligase","สร้างพันธะ ใช้ ATP · synthetase"]],
 [["Lyase","ยกเว้น peptide bond"],["Ligase","ตัวเดียวที่ใช้ ATP"]],
 [["ชื่อลงท้าย -in","pepsin · trypsin (proteolytic)"],["จำ","Over The HiLL = O-T-H-L-I-L"]]]},
{t:"palace",n:"ร้านแบตเตอรี่ Coenzyme",s:"สไลด์ 58–72",why:"วิตามิน → coenzyme → หน้าที่ เป็นคู่ ๆ เรียงตามชั้นวาง",intro:"เดินตามชั้นวางแบตในร้าน แต่ละชั้นคือวิตามิน B ที่ต่างกัน",stops:[
 ["battery","ประตูร้าน","สว่านไม่มีแบต หมุนไม่ได้","Apoenzyme + cofactor = holoenzyme"],
 ["bolt","ชั้น B3 · B2","แบต NAD⁺ และ FAD มีสายไฟพาอิเล็กตรอน","NAD⁺ (niacin) · FAD (riboflavin) = electron carrier"],
 ["truck","ชั้น B1","รถส่งกล่อง carbonyl","TPP (thiamine) ส่งหมู่ carbonyl เช่น pyruvate decarboxylase"],
 ["mail","ชั้น B6","ไปรษณีย์ส่งหมู่ amino","PLP ย้ายหมู่ amino · transamination"],
 ["train","ชั้น B5","รถไฟขนหมู่ acyl","Coenzyme A (pantothenic acid) ย้ายหมู่ acyl"],
 ["pump","ชั้น Biotin · Folate","ปั๊มเติม carboxyl และหยด C 1 อะตอม","Biotin ย้ายหมู่ carboxyl · THF ย้ายหมู่ C 1 อะตอม"]]}
];
