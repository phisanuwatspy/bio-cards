/* ∞ It all connected — Biochem 1–5 (facts taken from each chapter's own slides) */
window.CXD={
s01:{
 title:"น้ำ · pH · รูปร่างโมเลกุล = เวทีที่ชีวโมเลกุลทุกตัวทำงาน",
 map:[
  [["H₂O มีขั้ว","water"],["Hydrogen bond","water"],["Amphiphilic","water"]],
  [["pH = −log[H⁺]","ph"],["กรดอ่อน + เกลือ","buffer"],["pH = pKa","buffer"]],
  [["Isomer","isomer"],["Enantiomer · 2ⁿ","isomer"],["D/L · R/S","config"]]
 ],
 steps:[
  {f:"ชีวเคมีศึกษาโครงสร้าง การสร้าง การสลาย และการควบคุมชีวโมเลกุล · ชีวโมเลกุลทั่วไปทำงานได้ดีใน<b>น้ำ</b> และปฏิกิริยาเกือบทั้งหมดอาศัย enzyme",go:[["bio","ชีวเคมีคืออะไร"]],src:"สไลด์ 2–4",why:"ต้องรู้จักน้ำก่อน"},
  {f:"H₂O เป็นโมเลกุลมุมงอและ<b>มีขั้ว</b> (O δ−, H δ+) จึงเกิด hydrogen bond และล้อมรอบไอออนอย่าง Na⁺ Cl⁻ ได้",go:[["water","น้ำ & แรงยึดเหนี่ยว"]],src:"สไลด์ 11–12",why:"สารแต่ละแบบจะชอบหรือหนีน้ำต่างกัน"},
  {f:"Hydrophilic ละลายน้ำ · hydrophobic ไม่ละลาย · ชีวโมเลกุลส่วนใหญ่เป็น <b>amphiphilic</b> (phospholipid, polypeptide, nucleic acid) จึงจัดตัวเป็น micelle",go:[["water","น้ำ & แรงยึดเหนี่ยว"]],src:"สไลด์ 13",why:"น้ำยังแตกตัวให้ H⁺ ได้เล็กน้อย"},
  {f:"น้ำแตกตัวเป็น H⁺ + OH⁻ · Kw = [H⁺][OH⁻] = 10⁻¹⁴ ที่ 25°C · <b>pH = −log[H⁺]</b> น้ำบริสุทธิ์ pH 7",go:[["ph","pH & ทฤษฎีกรด-เบส"]],src:"สไลด์ 17–18",why:"ร่างกายต้องคุม H⁺ ไม่ให้แกว่ง"},
  {f:"<b>Buffer</b> = กรดอ่อน + เกลือของมัน · เติมกรด A⁻ รับ H⁺ · เติมเบส HA ให้ H⁺ จับ OH⁻ · pH = pKa + log([A⁻]/[HA]) ต้านดีสุดเมื่อ pH = pKa",go:[["buffer","บัฟเฟอร์ (Buffer)"]],src:"สไลด์ 25–28",why:"เลือดจึงอยู่ที่ pH 7.4 ได้"},
  {f:"พลาสมาคุม pH ด้วย 3 ระบบ: buffer เคมี · หายใจขับ CO₂ · ไตขับ H⁺ · pH 7.4 ปกติ ต่ำกว่าเป็น acidosis สูงกว่าเป็น alkalosis",go:[["buffer","บัฟเฟอร์ (Buffer)"]],src:"สไลด์ 29",why:"นอกจากสภาพแวดล้อม รูปร่างโมเลกุลก็สำคัญ"},
  {f:"<b>Isomer</b> สูตรโมเลกุลเดียวกัน · stereoisomer ต่างกันแค่การจัดตัวในที่ว่าง · enantiomer เป็นภาพในกระจก บิดแสงตรงข้าม · มีได้ 2ⁿ แบบ เมื่อ n = asymmetric carbon",go:[["isomer","ไอโซเมอร์ (Isomer)"]],src:"สไลด์ 30–39",why:"ต้องมีระบบเรียกชื่อให้รู้ว่าเป็นแบบไหน"},
  {f:"<b>D/L</b> ดู –OH ที่ asymmetric C ตัวสุดท้าย (เทียบ glyceraldehyde) · <b>R/S</b> เรียง priority ตามเลขอะตอม ให้ตัวต่ำสุดชี้หลัง ตามเข็ม = R",go:[["config","D/L · R/S · 3D"]],src:"สไลด์ 44–48"}
 ],
 aha:"<b>อ๋อ!</b> บทนี้คือการเตรียม<b>เวที</b>: น้ำมีขั้วจึงแยกสารชอบน้ำ/หนีน้ำ · บัฟเฟอร์คุม H⁺ ให้ pH นิ่ง · ส่วน D/L และ R/S บอกว่าโมเลกุลหันด้านไหน ซึ่งบทต่อไปใช้ทั้งหมด เช่น D-glucose และ L-amino acid · เหมือนสนามแข่ง ต้องมีพื้นสนาม (น้ำ) กติกา (pH) และป้ายชื่อนักกีฬา (D/L, R/S)"
},
s02:{
 title:"จากน้ำตาล 1 หน่วย ต่อกันจนเป็นแป้งและเส้นใย",
 map:[
  [["(CH₂O)ₙ","basic"],["Aldose · Ketose","basic"],["D/L · Epimer","iso"]],
  [["ปิดวง hemiacetal","iso"],["α / β anomer","iso"],["Glycosidic bond","di"]],
  [["Amylose α1→4","poly"],["Cellulose β1→4","poly"],["Benedict · Iodine","test"]]
 ],
 steps:[
  {f:"คาร์โบไฮเดรต = polyhydroxy aldehyde หรือ ketone สูตร (CH₂O)ₙ, n ≥ 3 · เป็นแหล่งพลังงาน โครงสร้าง และ cell recognition",go:[["basic","คาร์โบไฮเดรตเบื้องต้น"]],src:"สไลด์ 2",why:"เริ่มจากหน่วยเล็กที่สุด"},
  {f:"Monosaccharide แบ่งตามจำนวน C (triose → hexose) และหมู่ฟังก์ชัน: <b>aldose</b> (–CHO เช่น glucose) · <b>ketose</b> (C=O เช่น fructose)",go:[["basic","คาร์โบไฮเดรตเบื้องต้น"]],src:"สไลด์ 3–4",why:"มี asymmetric C จึงมีไอโซเมอร์"},
  {f:"D/L ดู –OH ที่ asymmetric C ตัวสุดท้าย · <b>epimer</b> ต่างกันที่ C ตำแหน่งเดียว: glucose–mannose (C2), glucose–galactose (C4)",go:[["iso","ไอโซเมอร์ของน้ำตาล"]],src:"สไลด์ 10–11",why:"ในน้ำ สายเปิดจะม้วนเป็นวง"},
  {f:"–OH จับหมู่ carbonyl เกิด <b>hemiacetal</b> ได้วง pyranose / furanose · C1 กลายเป็น anomeric carbon: α (–OH ล่าง) · β (–OH บน) สลับกันได้ (mutarotation)",go:[["iso","ไอโซเมอร์ของน้ำตาล"]],src:"สไลด์ 11–13, 48",why:"anomeric –OH คือมือที่ใช้จับน้ำตาลตัวต่อไป"},
  {f:"Monosaccharide 2 ตัวต่อด้วย <b>O-glycosidic bond</b>: maltose Glc-α(1→4)-Glc · lactose Gal-β(1→4)-Glc · sucrose Glc-α1→β2-Fru (anomeric –OH ถูกใช้ทั้งคู่ → non-reducing)",go:[["di","โอลิโก & ไดแซคคาไรด์"]],src:"สไลด์ 22–25",why:"ต่อยาวกว่านี้ก็ได้ polysaccharide"},
  {f:"Starch = <b>amylose</b> (α1→4, ~20%, I₂ น้ำเงิน) + <b>amylopectin</b> (+ แขนง α1→6, ~80%) · glycogen คล้าย amylopectin แต่แขนงสั้นกว่า",go:[["poly","โพลิแซคคาไรด์"]],src:"สไลด์ 31–33",why:"เปลี่ยนพันธะจาก α เป็น β สมบัติก็เปลี่ยน"},
  {f:"<b>Cellulose</b> = glucose β(1→4) สายตรง ไม่ละลายน้ำ · chitin = N-acetylglucosamine β(1→4) · inulin = fructose β(1→2)",go:[["poly","โพลิแซคคาไรด์"]],src:"สไลด์ 34–37",why:"ใช้สมบัติเหล่านี้ทดสอบชนิดน้ำตาลได้"},
  {f:"Benedict · Fehling · Barfoed ตรวจ<b>สมบัติรีดิวซ์</b> · Molisch คาร์โบไฮเดรตทั่วไป · Seliwanoff ketose · Bial pentose · Iodine แป้ง",go:[["test","สมบัติ & การทดสอบ"]],src:"สไลด์ 50–54"}
 ],
 aha:"<b>อ๋อ!</b> ทุกอย่างในบทนี้ขึ้นกับ <b>anomeric carbon</b> ตัวเดียว: ปิดวงแล้วเกิด α/β → ใช้ต่อ glycosidic bond → ถ้าใช้หมดก็ non-reducing (sucrose) · ถ้าต่อด้วย α ได้แป้งที่เราย่อยได้ ถ้าต่อด้วย β ได้ cellulose ที่ย่อยไม่ได้ · เหมือนตัวต่อเลโก้ที่ปุ่มเดียวกัน แต่หันคนละทาง ได้ของคนละอย่าง"
},
s03:{
 title:"สายไฮโดรคาร์บอนหนีน้ำ เลยกลายเป็นคลังพลังงานและกำแพงเซลล์",
 map:[
  [["ไม่ละลายน้ำ","basic"],["Saturated · cis-Unsaturated","fa"],["Fat · Oil","memb"]],
  [["Phosphoglyceride","memb"],["Sphingolipid","memb"],["Cholesterol","ster"]],
  [["Saponification","react"],["Hydrogenation → Trans fat","react"],["LDL","react"]]
 ],
 steps:[
  {f:"ลิพิดไม่ละลายน้ำ แต่ละลายใน non-polar solvent · มีทั้งส่วน polar และ non-polar (<b>amphipathic</b>) · ใช้สะสมพลังงาน เป็นเยื่อหุ้มเซลล์ และฉนวน",go:[["basic","ลิพิดเบื้องต้น"]],src:"สไลด์ 2–3",why:"หน่วยพื้นฐานคือกรดไขมัน"},
  {f:"Fatty acid = –COOH + สายไฮโดรคาร์บอน C เลขคู่ · <b>saturated</b> ไม่มีพันธะคู่ · <b>unsaturated</b> มีพันธะคู่ (cis ทำให้สายงอ) · สายยาว m.p. ↑ พันธะคู่มาก m.p. ↓",go:[["fa","กรดไขมัน (Fatty acid)"]],src:"สไลด์ 4–6, 31",why:"เอามาต่อกับ glycerol ได้ไขมันที่เรากิน"},
  {f:"<b>Triglyceride</b> = glycerol + FA 3 สาย · oil มี unsaturated FA มาก เป็นของเหลว · fat มี saturated FA มาก เป็นของแข็ง",go:[["memb","Glyceride · Phospho · Sphingo"]],src:"สไลด์ 15",why:"เปลี่ยนสายหนึ่งเป็นหัวมีขั้ว ได้ลิพิดของเยื่อหุ้มเซลล์"},
  {f:"<b>Phosphoglyceride</b> (เช่น lecithin) และ <b>sphingolipid</b> (ceramide → sphingomyelin ใน myelin sheath) เป็น amphipathic จึงเรียงเป็น bilayer ของเยื่อหุ้มเซลล์",go:[["memb","Glyceride · Phospho · Sphingo"]],src:"สไลด์ 17, 21–22, 40–41",why:"ในเยื่อหุ้มยังมี steroid อีกตัว"},
  {f:"<b>Cholesterol</b> (steroid) อยู่ในเยื่อหุ้มเซลล์สัตว์ และเป็นสารตั้งต้นของ bile acid (ตับสร้าง ช่วย emulsify ไขมัน) · steroid hormone · vitamin D · terpene ให้ vitamin A E K",go:[["ster","Steroid & Terpene"]],src:"สไลด์ 25–30",why:"ลิพิดแต่ละกลุ่มทำปฏิกิริยาต่างกัน"},
  {f:"<b>Saponification</b>: TG + 3KOH → glycerol + สบู่ · steroid และ vitamin A D E K สบู่ไม่ได้ · <b>hydrogenation</b> เติม H₂ ที่พันธะคู่ ทำเนยเทียม อาจเกิด trans fat",go:[["react","ปฏิกิริยา · Lipoprotein · การทดสอบ"]],src:"สไลด์ 32–35",why:"ไขมันที่ไม่ละลายน้ำต้องมีพาหนะในเลือด"},
  {f:"<b>Lipoprotein</b> = lipid + protein เรียงตามความหนาแน่น chylomicron < VLDL < LDL < HDL · <b>LDL</b> ขนส่ง cholesterol ในเลือด · trans fat ทำให้ LDL ↑",go:[["react","ปฏิกิริยา · Lipoprotein · การทดสอบ"]],src:"สไลด์ 35, 42"}
 ],
 aha:"<b>อ๋อ!</b> ทั้งบทเริ่มจากเรื่องเดียว: <b>สายไฮโดรคาร์บอนหนีน้ำ</b> · ถ้าเก็บรวมกันเป็น TG ก็เป็นคลังพลังงาน · ถ้ามีหัวชอบน้ำก็เรียงเป็นกำแพงเซลล์ · ถ้าต้องเดินทางในเลือดก็ต้องนั่งรถ lipoprotein · เหมือนน้ำมันกับน้ำที่ไม่เข้ากัน ร่างกายเลยต้องหาวิธีห่อ วิธีเรียง และวิธีขนส่ง"
},
s04:{
 title:"ลำดับกรดอะมิโนกำหนดรูปร่าง รูปร่างกำหนดหน้าที่",
 map:[
  [["NH₂ · COOH · R","aa"],["Zwitterion · pI","charge"],["Ninhydrin · 280 nm","rxn"]],
  [["Peptide bond","pep"],["1° → 2° → 3° → 4°","struct"],["Hemoglobin α₂β₂","struct"]],
  [["Denaturation","denat"],["Salting in · out","denat"],["Functional property","denat"]]
 ],
 steps:[
  {f:"กรดอะมิโน = หมู่อะมิโน + หมู่คาร์บอกซิล + หมู่ <b>R</b> บน α-carbon (ส่วนใหญ่เป็น L-form) · หมู่ R กำหนดกลุ่ม: nonpolar · aromatic · polar · มีประจุ",go:[["aa","โครงสร้างกรดอะมิโน"]],src:"สไลด์ 2–7",why:"ประจุของมันเปลี่ยนตาม pH"},
  {f:"ที่ pH เป็นกลางเป็น <b>zwitterion</b> (–NH₃⁺ และ –COO⁻) · <b>pI</b> = pH ที่ประจุสุทธิเป็น 0",go:[["charge","ประจุ · Zwitterion · pI"]],src:"สไลด์ 11–12",why:"หมู่ต่าง ๆ ใช้ตรวจหาได้"},
  {f:"Ninhydrin ตรวจหมู่ amino อิสระ (ม่วง, proline เหลือง) · xanthoproteic (aromatic) · Sakaguchi (guanidine) · aromatic ดูดกลืน 280 nm",go:[["rxn","ปฏิกิริยาทดสอบ"]],src:"สไลด์ 10, 16–18",why:"ต่อกันเมื่อไรก็กลายเป็นเปปไทด์"},
  {f:"กรดอะมิโนต่อด้วย <b>peptide bond</b> เขียนจาก N- ไป C-terminal · oligo < 10 · poly 10–100 · protein > 100",go:[["pep","เปปไทด์ & ประเภทโปรตีน"]],src:"สไลด์ 19",why:"สายยาวต้องพับให้ถูกถึงทำงานได้"},
  {f:"<b>1°</b> ลำดับกรดอะมิโน → <b>2°</b> α-helix / β-sheet (H-bond) → <b>3°</b> รูป 3 มิติ (S–S, ionic, hydrophobic) → <b>4°</b> หลาย subunit เช่น hemoglobin",go:[["struct","โครงสร้างโปรตีน 4 ระดับ"]],src:"สไลด์ 23–29",why:"ถ้ารูปร่างพัง หน้าที่ก็หาย"},
  {f:"<b>Denaturation</b> ทำลายโครงสร้าง 2°–4° (ความร้อน กรด/เบส urea โลหะหนัก enzyme) สมบัติบางอย่าง เช่น การละลาย เสียไป แต่ 1° ยังอยู่",go:[["denat","การเสียสภาพ & สมบัติเชิงหน้าที่"]],src:"สไลด์ 30–35",why:"ประจุกับเกลือก็คุมการละลายได้"},
  {f:"โปรตีนตกตะกอนที่ <b>pH = pI</b> · salting in (เกลือ < 0.3 M) ละลายดีขึ้น · salting out (> 1 M) ตกตะกอน เช่น การทำเต้าหู้",go:[["denat","การเสียสภาพ & สมบัติเชิงหน้าที่"]],src:"สไลด์ 40–45",why:"อุตสาหกรรมอาหารใช้สมบัติเหล่านี้"},
  {f:"สมบัติเชิงหน้าที่: solubility · water binding · emulsifier · foaming · texturization · gelation (gelatin)",go:[["denat","การเสียสภาพ & สมบัติเชิงหน้าที่"]],src:"สไลด์ 38, 46–49"}
 ],
 aha:"<b>อ๋อ!</b> <b>ลำดับ → รูปร่าง → หน้าที่</b>: หมู่ R และประจุตัดสินว่าสายจะพับยังไง · พับถูกถึงทำงานได้ · ความร้อนหรือกรดทำให้คลายตัว (denature) แต่ลำดับยังอยู่ · เหมือนลวดดัดเป็นไม้แขวนเสื้อ ถ้าดึงจนตรงก็แขวนไม่ได้ ถึงลวดเส้นเดิมจะยังอยู่ครบ · บทถัดไป enzyme ก็คือโปรตีนที่พับเป็นช่อง active site"
},
s05:{
 title:"โปรตีนที่พับเป็นช่องพอดี S จึงเร่งปฏิกิริยาได้ และคุมได้หลายทาง",
 map:[
  [["ลด Ea","basic"],["Active site","basic"],["6 Class (EC)","class"]],
  [["Km · Vmax","kin"],["pH · อุณหภูมิ","factor"],["Inhibitor","inhib"]],
  [["Allosteric · Feedback","reg"],["Zymogen · Isozyme","reg"],["Apo + Cofactor = Holo","coenz"]]
 ],
 steps:[
  {f:"Enzyme เป็น catalyst ส่วนใหญ่เป็นโปรตีน (ribozyme เป็น RNA) · <b>ลด Ea</b> ทำให้ถึงสมดุลเร็วขึ้น · E + S → ES → EP → E + P",go:[["basic","เอนไซม์เบื้องต้น"]],src:"สไลด์ 2–4",why:"ต้องจับ S ให้ได้ก่อน"},
  {f:"S จับที่ <b>active site</b>: lock and key (Fischer) · induced fit (Koshland) · จึงมีความจำเพาะสูง",go:[["basic","เอนไซม์เบื้องต้น"]],src:"สไลด์ 5–8",why:"จัดกลุ่มตามชนิดปฏิกิริยาที่เร่งได้"},
  {f:"EC 6 class: oxidoreductase · transferase · hydrolase · lyase · isomerase · ligase (ใช้ ATP)",go:[["class","การเรียกชื่อ & 6 Class"]],src:"สไลด์ 9–17",why:"วัดได้ว่าเร่งเร็วแค่ไหน"},
  {f:"Michaelis-Menten V = Vmax[S]/(Km + [S]) · <b>Km</b> = [S] ที่ V = Vmax/2 (Km ต่ำ = affinity สูง) · Lineweaver-Burk ตัดแกน y ที่ 1/Vmax",go:[["kin","จลนศาสตร์ (Kinetics)"]],src:"สไลด์ 18–24",why:"อะไรที่เปลี่ยนรูปร่างโปรตีนก็เปลี่ยนความเร็ว"},
  {f:"เพิ่ม [S] หรือ [E] แล้วอัตราเร็วตัน · มี <b>optimum pH</b> (pepsin 1.5–1.6) และ <b>optimum temperature</b> ร้อนเกินเอนไซม์เสียสภาพ",go:[["factor","ปัจจัยต่อการทำงาน"]],src:"สไลด์ 27–31",why:"มีสารที่ตั้งใจเข้ามาขวางได้"},
  {f:"<b>Competitive</b> แย่ง active site (Km ↑ Vmax เดิม) · <b>noncompetitive</b> จับ allosteric site (Vmax ↓ Km เดิม) · <b>uncompetitive</b> จับ ES (ทั้งคู่ ↓) · irreversible จับด้วย covalent bond",go:[["inhib","ตัวยับยั้ง (Inhibitor)"]],src:"สไลด์ 33–39",why:"ร่างกายใช้หลักนี้คุมเอนไซม์ของตัวเอง"},
  {f:"<b>Allosteric enzyme</b> (กราฟ sigmoid) ถูกยับยั้งด้วย end product (feedback inhibition) · <b>zymogen</b> ต้องตัดสายก่อนทำงาน (pepsinogen → pepsin) · isozyme เช่น LDH 5 ชนิด",go:[["reg","การควบคุม & การใช้งาน"]],src:"สไลด์ 41–45",why:"บางตัวยังขาดชิ้นส่วนที่ไม่ใช่โปรตีน"},
  {f:"Apoenzyme + <b>cofactor</b> = holoenzyme · cofactor เป็น metal ion หรือ coenzyme จากวิตามิน: NAD⁺ (B3) · FAD (B2) · TPP (B1) · PLP (B6) · CoA (B5)",go:[["coenz","Cofactor & Coenzyme"]],src:"สไลด์ 58–68"}
 ],
 aha:"<b>อ๋อ!</b> Enzyme คือ<b>โปรตีนจากบท 4</b> ที่พับเป็นช่อง active site พอดี S · เพราะเป็นโปรตีนจึงไวต่อ pH (ประจุ) และความร้อน (denature) · เพราะมีช่องจึงถูกแย่ง (competitive) หรือถูกบิดรูปจากที่อื่น (allosteric) ได้ · เหมือนแคชเชียร์ในร้าน: ลูกค้าล้นก็เร็วสุดแค่ Vmax คนแย่งคิวทำให้ช้าลง ส่วนเครื่องเสียก็ทำงานไม่ได้เลย"
}
};
