/* Cognitive-map scenes · A&P Final 1 · บท 20–25
   palace: stops [icon, place, vivid image, fact]
   canvas: q = 4 quadrants (↖ โครงสร้าง·กลไก ↗ หน้าที่·ตัวอย่าง ↙ จุดสังเกต·ข้อยกเว้น ↘ ข้อควรระวัง·ถ้าผิดปกติ) each [[cue, answer],…]
   world: setting, places [icon, place, role, [[character, persona, action],…]] */
window.COG=window.COG||{};
COG.c20=[
{t:"palace",n:"ไปรษณีย์ hormone",s:"สไลด์ 13, 32–47",why:"ชีวิตของ hormone เป็นลำดับขั้น จึงเดินตามจดหมายจากผู้ส่งถึงผู้รับ",intro:"ตามจดหมาย 1 ฉบับจากโรงพิมพ์ถึงบ้านผู้รับ",stops:[
 ["bell","กริ่งหน้าโรงพิมพ์","กริ่ง 3 ตัวดังสลับกัน: สายไฟ ป้ายสั่งงาน และเซนเซอร์วัดน้ำ","Stimuli: neural · hormonal · humoral"],
 ["printer","โรงพิมพ์","เครื่องพิมพ์ 3 แบบ: ซองน้ำ (peptide) ซองน้ำมัน (steroid) ซองผสม (amine)","Peptide ≥3 aa · steroid จาก cholesterol · amine จาก tyrosine/tryptophan"],
 ["box","ห้องเก็บของ","ซองน้ำถูกเก็บในลังพร้อมส่ง แต่ซองน้ำมันพิมพ์เสร็จส่งเลย","Peptide เก็บใน granules · steroid ไม่เก็บ หลั่งโดย diffusion"],
 ["truck","รถส่งของ","ซองน้ำนั่งเดี่ยวไปเร็วแต่ขาดง่าย ซองน้ำมันต้องนั่งรถ carrier แต่อยู่ได้นาน","Free → t½ สั้น · bound carrier → t½ ยาว"],
 ["door","ประตูบ้านผู้รับ","ซองน้ำกดกริ่งหน้าบ้าน แล้วข่าวกระจายทั่วบ้านเป็นทอด ๆ","Membrane receptor + second messenger · amplification 10⁸"],
 ["key","ห้องนอนชั้นใน","ซองน้ำมันเดินเข้าห้องนอน เขียนคำสั่งใหม่ลงสมุด DNA","Nuclear receptor → HRE → mRNA → protein (ช้า)"],
 ["phone","โทรกลับโรงพิมพ์","ผู้รับโทรบอก 'พอแล้ว' โรงพิมพ์จึงหยุดพิมพ์","Negative feedback · short/long/ultrashort loop"]]},
{t:"canvas",n:"Peptide vs Steroid",s:"สไลด์ 41–47",why:"เป็นการเปรียบเทียบ 2 ขั้ว จึงวางบนผัง 4 มุม",q:[
 [["โครงสร้าง","peptide = amino acid ≥ 3 · steroid = cholesterol"],["ละลาย","peptide ในน้ำ · steroid ในไขมัน"],["Receptor","peptide = membrane · steroid = nuclear"]],
 [["Peptide ตัวอย่าง","insulin, glucagon, ADH, oxytocin, GH, PTH"],["Steroid ตัวอย่าง","cortisol, aldosterone, sex hormones"],["ความเร็ว","peptide เร็ว · steroid ช้า"]],
 [["Thyroid hormone","amine แต่ทำตัวแบบ steroid"],["Catecholamine","amine ที่ทำตัวแบบ peptide"],["บาง steroid","จับ membrane → rapid"]],
 [["Hormone สูงนาน","down-regulation"],["Tropic สูง target ต่ำ","primary failure"],["ตับวาย","hormone สะสม"]]]}];
COG.c21=[
{t:"world",n:"บริษัท Hypo-Pit",s:"สไลด์ 3–24, 59–67",why:"การสั่งงานระหว่าง hypothalamus และ pituitary มองไม่เห็น จึงสร้างเป็นบริษัทที่มีผู้จัดการ หัวหน้าแผนก และโกดัง",setting:"ผู้จัดการ hypothalamus ส่งอีเมลผ่านท่อ (portal) ไปหาหัวหน้าแผนกชั้นล่าง และส่งของจริงผ่านสายพาน (axon) ไปโกดังหลังตึก",places:[
 ["building","ห้องผู้จัดการ","Hypothalamus",[["TRH","เลขาตัวจิ๋ว 3 aa","สั่งแผนก thyroid และแผนกนม"],["CRH","ผู้ช่วยเครียด","วิ่งไปแผนก adrenal ตอนเช้ามืด"],["Dopamine","คนเหยียบเบรก","กด prolactin ไว้ตลอด"]]],
 ["factory","แผนกหน้าบ้าน","Anterior pituitary",[["Somatotroph","หัวหน้าทีมใหญ่ 40–50%","หลั่ง GH ตอนหลับลึก"],["Corticotroph","คนหั่นขนมปัง POMC","แจก ACTH, β-endorphin, MSH"],["Gonadotroph","คนฟังจังหวะ","กะพริบเร็วได้ LH ช้าได้ FSH"]]],
 ["box","โกดังหลังบ้าน","Posterior pituitary",[["ADH","พนักงานฟองน้ำ","ดูดน้ำกลับที่ไต (V2) บีบท่อ (V1)"],["Oxytocin","พนักงานมือบีบ","บีบมดลูกและท่อนม ยิ่งดันยิ่งบีบ"]]]]},
{t:"canvas",n:"GH: direct vs indirect",s:"สไลด์ 39–52",why:"GH มีสองเส้นทางที่ต้องแยกให้ออก จึงวางบนผัง 4 มุม",q:[
 [["GH","191 aa · JAK/STAT"],["IGF-1","somatomedin C · tyrosine kinase"],["หลั่ง","slow wave sleep · hypoglycemia"]],
 [["Direct","lipolysis · diabetogenic · protein anabolic"],["Indirect","IGF-1 → cartilage, bone growth"],["Puberty","IGF-1 สูงสุด"]],
 [["Gluconeogenesis","ไม่ใช่ glycogenolysis"],["Insulin","GH antagonistic"],["IGF-1","ยังมี C-domain"]],
 [["เกินในเด็ก","gigantism"],["เกินในผู้ใหญ่","acromegaly"],["ขาดในเด็ก","pituitary dwarfism"]]]}];
COG.c22=[
{t:"palace",n:"โรงงาน thyroid",s:"สไลด์ 9–16",why:"การสร้าง T3/T4 มี 8 ขั้นตามลำดับ จึงเดินผ่านสายพานในโรงงาน",intro:"เดินจากประตูโรงงานถึงประตูส่งสินค้า",stops:[
 ["gear","ห้องผลิตกล่อง","คนงานพับกล่องโปรตีนใบใหญ่โยนลงสระกลาง","1 · สร้าง thyroglobulin → colloid"],
 ["magnet","ประตูรับวัตถุดิบ","แม่เหล็กดูด iodide เข้ามาพร้อม Na⁺ คู่หู","2 · Iodide trapping (Na⁺/I⁻ cotransporter)"],
 ["bolt","ห้องจุดไฟ","peroxidase เอาไฟฟ้าช็อต I⁻ ให้กลายเป็น I⁰","3 · Oxidation (thyroid peroxidase)"],
 ["tool","ริมสระ","คนงานติดสติกเกอร์ iodine บน tyrosine ทีละ 1 หรือ 2 ดวง","4 · Iodination → MIT, DIT"],
 ["users","ลานจับคู่","DIT จับมือ DIT เป็น T4 · DIT จับมือ MIT เป็น T3","5 · Coupling"],
 ["anchor","สระสต็อก","สินค้าลอยเกาะกล่องอยู่ในสระได้ 100 วัน","6 · Storage ใน colloid"],
 ["scissors","ห้องแกะกล่อง","รถตักสระเข้าห้อง lysosome กรรไกรตัดกล่องปล่อย T3/T4","7 · Pinocytosis + proteolysis"],
 ["truck","ประตูส่งออก","รถส่ง T4 มากกว่า T3 ห้าสิบคัน ต่อหนึ่งคัน","8 · Diffusion · T4 : T3 ≈ 50 : 1"]]},
{t:"canvas",n:"Hypo vs Hyperthyroidism",s:"สไลด์ 43–53",why:"อาการเป็นคู่ตรงข้าม จึงวางเปรียบบนผัง 4 มุม",q:[
 [["T3/T4 ↓","BMR ↓ ใช้ O₂ น้อย"],["T3/T4 ↑","BMR ↑ ใช้ O₂ มาก"],["T3","active · nuclear receptor"]],
 [["Hypo","อ้วน หนาว ง่วง หน้าบวม ผิวแห้ง"],["Hyper","ผอม ร้อน tremor ตาโปน ฝ่ามือชื้น"],["Graves'","autoimmune hyper + goiter"]],
 [["Goiter","มีได้ทั้ง hypo และ hyper"],["Primary hypo","TSH สูง"],["Secondary","TSH ไปทางเดียวกับ T4"]],
 [["ทารกขาด TH","ต้องรักษาไม่กี่วันหลังคลอด"],["Cholesterol","hypo → สูง (LDL receptor ↓)"],["Hyper","ใจสั่น β-receptor ↑"]]]}];
COG.c23=[
{t:"world",n:"ป้อมหมวกไต 4 ชั้น",s:"สไลด์ 3–57",why:"แต่ละชั้นของต่อมผลิตของต่างกันและมองไม่เห็น จึงสร้างเป็นป้อม 4 ชั้นที่มีทหารประจำ",setting:"ป้อมบนยอดไต มีกำแพง 3 ชั้น (cortex) และหอกลาง (medulla) คอยรับมือศัตรู (stress)",places:[
 ["shield","กำแพงนอก","Zona glomerulosa",[["Aldosterone","นายทหารเกลือ","เก็บ Na⁺ แลกทิ้ง K⁺ เมื่อ Ang II มาเคาะ"],["CYP11B2","ช่างพิเศษ","มีเฉพาะชั้นนี้ ประกอบ aldosterone"]]],
 ["building","กำแพงกลาง","Zona fasciculata",[["Cortisol","นายทหารน้ำตาล","ทำ gluconeogenesis ดับไฟอักเสบ"],["CBG","รถลำเลียง","บรรทุก cortisol 75–80%"]]],
 ["users","กำแพงใน","Zona reticularis",[["DHEA","นายทหารเพศ","สร้าง androgen 50% ในหญิง ไม่รายงานผู้บังคับบัญชา (ไม่ feedback)"]]],
 ["bell","หอกลาง","Medulla",[["Epinephrine","ทหารสัญญาณ 85%","เปิดลำโพงทั่วร่างกายในวินาที"],["PNMT","ช่างแปลง","เปลี่ยน NE เป็น E"]]]]},
{t:"canvas",n:"Cortisol vs Aldosterone",s:"สไลด์ 31–54",why:"เป็น steroid คู่ที่ต้องแยกให้ออก จึงวางเปรียบบนผัง 4 มุม",q:[
 [["Cortisol","fasciculata · CYP11B1 · GR"],["Aldosterone","glomerulosa · CYP11B2 · MR"],["Precursor","cholesterol → pregnenolone"]],
 [["Cortisol ทำ","gluconeogenesis · anti-inflammatory"],["Aldosterone ทำ","↑Na⁺ reabsorption ↑K⁺ secretion"],["คุมโดย","ACTH vs Ang II, K⁺"]],
 [["11β-HSD2","cortisol → cortisone ที่ไต"],["ACTH","กระตุ้น aldosterone เป็นตัวรอง"],["Dexamethasone","gluco 30 mineralo <0.1"]],
 [["Cortisol เกิน","Cushing's · osteoporosis"],["Aldosterone เกิน","hypokalemia · alkalosis"],["ขาดทั้งคู่","Addison's · Na⁺↓ K⁺↑"]]]}];
COG.c24=[
{t:"palace",n:"วันหนึ่งของน้ำตาล",s:"สไลด์ 7–42",why:"Fed กับ fast เป็นเหตุการณ์ต่อเนื่องในหนึ่งวัน จึงเดินตามเวลาจากมื้อเช้าถึงตอนหิว",intro:"เดินตามน้ำตาล 1 โมเลกุล ตั้งแต่ข้าวเข้าปาก",stops:[
 ["mail","ลำไส้","ลำไส้ส่ง SMS 'อาหารกำลังมา' (GLP-1, GIP) ถึงตับอ่อนก่อน","Incretin → ↑insulin · DPP-4 ลบข้อความ"],
 ["key","ตู้อัตโนมัติ β cell","หยอด glucose → ATP ↑ → ประตู K⁺ ปิด → Ca²⁺ ไหลเข้า → insulin ตก","GLUT-2 → K-ATP → Ca²⁺ → exocytosis"],
 ["home","ธนาคารตับ","insulin สั่งฝาก glucose เป็น glycogen และปิดก๊อกปล่อยน้ำตาล","↑glycogen synthesis · ↓gluconeogenesis"],
 ["run","ห้องฟิตเนสกล้ามเนื้อ","GLUT4 เปิดประตูรับ glucose แต่กล้ามเนื้อเก็บไว้ใช้เอง ไม่คืนเลือด","GLUT4 · hexokinase · ปล่อย free glucose ไม่ได้"],
 ["battery","คลังไขมัน","insulin ล็อก HSL ห้ามถอนไขมัน","↑TG synthesis · ↓HSL"],
 ["clock","5 ชั่วโมงต่อมา","ท้องร้อง α cell ยกมือ glucagon ประกาศถอนเงิน","I/G 20/1 → 1/3"],
 ["flame","ตับตอนหิว","ตับปลด glycogen สร้าง glucose และ ketone","Glycogenolysis · gluconeogenesis · ketogenesis"]]},
{t:"canvas",n:"Insulin vs Glucagon",s:"สไลด์ 14–44",why:"เป็นคู่ตรงข้ามที่คุมน้ำตาล จึงวางบนผัง 4 มุม",q:[
 [["Insulin","51 aa · β cell · RTK"],["Glucagon","29 aa · α cell · cAMP"],["Somatostatin","δ cell ยับยั้งทั้งคู่"]],
 [["Insulin ทำ","เก็บ: glycogen, TG, protein"],["Glucagon ทำ","ถอน: glucose, FFA, ketone"],["Fed vs fast","I/G 20/1 vs 1/3"]],
 [["Liver","GLUT2 ไม่ขึ้นกับ insulin"],["Brain","ไม่ต้องใช้ insulin"],["เพิ่มน้ำตาล","glucagon, E, GH, cortisol"]],
 [["ขาด insulin","DKA · 3P · glycosuria"],["Insulin เกิน","hypoglycemia → CNS ก่อน"],["Resistance","receptor down-regulation → DM2"]]]}];
COG.c25=[
{t:"world",n:"ตาชั่งแคลเซียม",s:"สไลด์ 3–25",why:"การคุม Ca²⁺ ใช้ 3 hormone กับ 3 อวัยวะที่มองไม่เห็น จึงสร้างเป็นเมืองที่มีธนาคาร ประตู และท่อระบาย",setting:"เมืองที่ต้องรักษาเงินสด Ca²⁺ ในกระเป๋าให้พอดี ธนาคารคือกระดูก ประตูเข้าคือลำไส้ ท่อระบายคือไต",places:[
 ["building","ธนาคารกระดูก","คลัง 99%",[["PTH","ผู้จัดการ","สั่ง osteoblast ให้ปลุก osteoclast มาถอนเงิน"],["Osteoclast","คนเปิดตู้นิรภัย","ใช้กรด pH 4.5 และ cathepsin K"],["Calcitonin","ยามปิดตู้","หยุด osteoclast เมื่อ Ca²⁺ สูง"]]],
 ["door","ประตูลำไส้","ทางเข้า",[["Calcitriol","คนเปิดประตู","ขยาย calbindin, TRPV6 รับ Ca²⁺ และ PO₄"]]],
 ["pipe","ท่อระบายไต","ทางออก",[["PTH","ช่างประปา","ปิดท่อ Ca²⁺ แต่เปิดท่อ PO₄"],["1α-hydroxylase","ช่างประกอบ","เปลี่ยน 25-OH D เป็น calcitriol"]]]]},
{t:"canvas",n:"PGI₂ vs TXA₂ และ COX/LOX",s:"สไลด์ 42–51",why:"Eicosanoids มีคู่ตรงข้ามและทางแยก จึงวางบนผัง 4 มุม",q:[
 [["ต้นทาง","PLA2 → arachidonic acid"],["COX","→ PG, PGI₂, TXA₂"],["LOX","→ leukotrienes"]],
 [["PGI₂","endothelium · dilate · ยับยั้ง platelet"],["TXA₂","platelet · constrict · aggregation"],["PGF₂α","มดลูกหดตัว ปวดประจำเดือน"]],
 [["COX-1","constitutive"],["COX-2","inducible"],["LTC₄/LTD₄","bronchoconstriction · SRS-A"]],
 [["NSAID","ลด PG → แผลกระเพาะ"],["Aspirin + หอบหืด","shunt ไป LOX → LT ↑"],["Glucocorticoid","ยับยั้ง PLA2 ลดทั้งคู่"]]]}];
