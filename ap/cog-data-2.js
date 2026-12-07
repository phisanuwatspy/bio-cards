window.COG=window.COG||{};
COG.c04=[
{t:"world",n:"เมืองไปรษณีย์ GPCR",s:"สไลด์ 158–177",why:"การส่งสัญญาณใน cell มองไม่เห็น จึงสร้างเป็นเมืองที่มีบุรุษไปรษณีย์และโรงพิมพ์",setting:"ข่าวจากนอก cell ต้องถูกส่งต่อเป็นทอด ๆ จนถึงผู้จัดการใน cell",places:[
 ["mail","ตู้จดหมาย 7 ชั้น = GPCR","ผ่านเยื่อหุ้ม 7 รอบ ⭐#17",[["Ligand","บุรุษไปรษณีย์จากนอกเมือง","primary messenger จับ receptor ด้านนอก"]]],
 ["battery","ป้อมยาม = G protein αβγ","มีแบตเตอรี่ GDP/GTP",[["Gα","ยามเปลี่ยนแบต","ปล่อย GDP รับ GTP แล้วแยกจาก βγ ⭐#18"],["GTPase","นาฬิกาจับเวลา","เปลี่ยน GTP → GDP ปิดสัญญาณ"]]],
 ["printer","โรงพิมพ์ = Adenylyl cyclase","พิมพ์ใบปลิว cAMP จาก ATP",[["Gαs","ยามสั่งเปิดโรงพิมพ์","กระตุ้น AC → cAMP ↑"],["Gαi","ยามสั่งปิดโรงพิมพ์","ยับยั้ง AC → cAMP ↓"]]],
 ["scissors","เครื่องทำลายเอกสาร = PDE","ตัดใบปลิวเป็น 5′-AMP",[["Caffeine · theophylline","คนดึงปลั๊กเครื่องทำลาย","ยับยั้ง PDE → cAMP ↑ → heart β₁ เต้นแรง bronchi β₂ ขยาย ⭐#20"]]],
 ["user","ห้องผู้จัดการ = PKA","อ่านใบปลิวแล้วสั่งงาน",[["PKA","ผู้จัดการ","phosphorylate protein · เข้า nucleus → CREB → transcription"]]],
 ["bell","ห้องเก็บ Ca²⁺ = ER","ระฆังเรียก Ca²⁺",[["Gαq","ยามอีกคน","กระตุ้น PLC ตัด PIP₂ → IP₃ + DAG ⭐#19"],["IP₃","คนตีระฆัง","เปิด Ca²⁺ channel ที่ ER"]]]]},
{t:"canvas",n:"Receptor 4 ชนิด",s:"สไลด์ 149–210",why:"เป็นการจัดกลุ่มชนิดของ receptor จึงวางลงผังพิกัด",q:[
 [["Ion channel","ligand จับแล้ว channel เปิดทันที"],["GPCR","7 TM ผ่าน G protein → second messenger"],["Enzyme-linked","ตัว receptor เป็น/จับ enzyme"],["Nuclear","transcription factor ทำงานเป็น dimer ⭐#16"]],
 [["Ion channel","nicotinic · NMDA · GABA-A"],["GPCR","adrenaline · glucagon · rhodopsin"],["Enzyme-linked","insulin (RTK) ⭐#23 · GH (JAK) ⭐#25 · ANP (GC)"],["Nuclear","steroid · thyroid · vitamin D"]],
 [["Onset ⭐#21","channel/หดตัว = short · gene transcription = long"],["Nuclear ligand","ต้องละลายใน lipid · hsp90 ยึดไว้ก่อน"]],
 [["Desensitization","ใช้ agonist ซ้ำ ๆ → receptor ถูกดึงเข้า/ลดจำนวน"],["Antagonist","จับแต่ไม่เกิดผล เช่น propranolol ที่ β"]]]},
{t:"palace",n:"บันไดหนีไฟ Gq",s:"สไลด์ 165–183",why:"Gq pathway เป็นลำดับขั้น จึงใช้เส้นทางลงบันไดทีละชั้น",intro:"วิ่งลงบันไดหนีไฟจากหลังคาถึงชั้นใต้ดิน",stops:[
 ["key","หลังคา","กุญแจ ligand เสียบที่ตู้ GPCR","Ligand จับ GPCR"],
 ["battery","ชั้น 5","ยาม Gαq โยนแบต GDP ทิ้ง รับ GTP","Gαq-GTP แยกจาก βγ"],
 ["scissors","ชั้น 4","กรรไกรยักษ์ PLC ตัดเชือก PIP₂ ขาดเป็นสองท่อน","PLC: PIP₂ → IP₃ + DAG ⭐#19"],
 ["bell","ชั้น 3","ท่อน IP₃ ลอยไปตีระฆังห้อง ER","IP₃ → ปล่อย Ca²⁺ จาก ER"],
 ["drop","ชั้น 2","ฝน Ca²⁺ ตกทั่วห้อง DAG ยืนรอที่ผนัง","Ca²⁺ + DAG กระตุ้น PKC"],
 ["pump","ชั้นใต้ดิน","คนงานเอาถังวิด Ca²⁺ ออกนอกตึก","กำจัด Ca²⁺: Na⁺/Ca²⁺ exchanger · PM Ca²⁺ pump ⭐#22"]]}];

COG.c05=[
{t:"palace",n:"สนามกีฬา RMP",s:"สไลด์ 226–232",why:"การเกิด RMP เป็นลำดับเหตุการณ์ จึงใช้เส้นทางเดินรอบสนาม",intro:"เดินรอบสนามกีฬา neuron 6 จุด",stops:[
 ["users","อัฒจันทร์ฝั่งใน","K⁺ นั่งแน่นในสนาม Na⁺ Cl⁻ แน่นนอกสนาม","Ion gradient: K⁺ ในสูง · Na⁺ Cl⁻ นอกสูง"],
 ["door","ประตู K⁺ leak","ประตูเดียวที่เปิดกว้างอยู่ตลอด","ขณะพัก permeability ต่อ K⁺ สูงสุด"],
 ["run","ทางวิ่งออก","K⁺ วิ่งออกไปทีละคน","K⁺ แพร่ออกตาม concentration gradient"],
 ["anchor","ที่นั่ง VIP","Prot⁻ ตัวใหญ่ติดเก้าอี้ ออกไม่ได้","Prot⁻ ค้างใน cell → ภายในเป็นลบ"],
 ["magnet","แม่เหล็กกลางสนาม","แม่เหล็กลบดึง K⁺ ที่จะออกให้หันกลับ","Electrical gradient ต้าน → สมดุลใกล้ E_K · RMP −70 mV"],
 ["pump","เครื่องสูบหลังสนาม","เครื่องสูบโยน Na⁺ ออก 3 ดึง K⁺ เข้า 2","Electrogenic pump → ภายในลบขึ้น ⭐#30"]]},
{t:"canvas",n:"Nernst · GHK · Donnan",s:"สไลด์ 216–225",why:"เปรียบเทียบ 3 แนวคิด จึงวางลงผังพิกัด",q:[
 [["Nernst","ion เดียว: concentration = electrical gradient"],["GHK","หลาย ion รวม permeability"],["Donnan","มี impermeant anion P⁻ ฝั่งเดียว"]],
 [["Nernst ⭐#27","E = −(61.5/z) log(in/out) · E_K −104.5"],["GHK ⭐#28","Eₘ ใกล้ E ของ ion ที่ P สูงสุด"],["Donnan ⭐#29","K⁺ ฝั่ง P⁻ มากกว่า · [K][Cl]₁ = [K][Cl]₂"]],
 [["z ของ Cl⁻ = −1","กลับเครื่องหมาย: Cl⁻ 20/40 → −18.5 mV"],["Reversal potential","Eₘ = E ของ ion → ion หยุดเคลื่อน"]],
 [["Hyperkalemia ⭐#31","K⁺ นอกสูง → depolarization"],["Hypokalemia","K⁺ นอกต่ำ → hyperpolarization"]]]},
{t:"world",n:"ชักเย่อที่ประตู cell",s:"สไลด์ 216–219",why:"แรงไฟฟ้าเคมีมองไม่เห็น จึงให้เป็นการแข่งชักเย่อ",setting:"ion แต่ละตัวถูกดึงด้วยเชือกสองเส้น: เนิน concentration กับ แม่เหล็กไฟฟ้า",places:[
 ["slope","เนิน concentration","ไหลจากมาก → น้อย",[["K⁺","นักวิ่งลงเนิน","อยากออกนอก cell"],["Na⁺","นักวิ่งขึ้นบ้าน","อยากเข้า cell (E_Na +61.5)"]]],
 ["magnet","แม่เหล็กไฟฟ้า","ประจุตรงข้ามดึงดูด",[["ภายในลบ","แม่เหล็กขั้วลบ","ดึง K⁺ กลับเข้า cell"]]],
 ["scale","จุดเสมอ = Equilibrium","สองแรงเท่ากัน net flux 0",[["Nernst potential","กรรมการ","ศักย์ ณ จุดเสมอของ ion นั้น"]]],
 ["anchor","ยักษ์ติดบ้าน","ผ่าน membrane ไม่ได้",[["Prot⁻","ยักษ์ใจดี","ทำให้เกิด Donnan · K⁺ ใน cell มากกว่า · น้ำเข้า cell"]]]]}];

COG.c06=[
{t:"palace",n:"สวนสนุก AP",s:"สไลด์ 28–38",why:"AP เกิดเป็นระยะต่อเนื่อง จึงใช้เส้นทางเครื่องเล่นในสวนสนุก",intro:"เครื่องเล่นรถไฟเหาะ 6 ช่วง ตามลำดับการเกิด AP",stops:[
 ["home","สถานีพัก −70 mV","รถจอดนิ่ง ประตู Na⁺ ล็อก m ปิด h เปิด","Resting: Na⁺ และ K⁺ channel ปิด"],
 ["flag","เส้นชัยแรก −55 mV","รถถูกดันขึ้นเนินจนแตะธง","Threshold: Na⁺ เข้าพอ → positive feedback"],
 ["rocket","ทางพุ่งขึ้น","Na⁺ กระโดดขึ้นรถพร้อมกันจนรถพุ่งเกิน 0","Depolarization · overshoot (Na⁺ fast channel)"],
 ["lock","ประตูล็อกอัตโนมัติ","ประตู h ปิดดังปัง Na⁺ ขึ้นไม่ได้อีก","Na⁺ inactivation → absolute refractory"],
 ["slope","ทางดิ่งลง","K⁺ ทยอยลงจากรถช้า ๆ","Repolarization: K⁺ slow channel เปิด K⁺ ออก"],
 ["valley","หลุมใต้สถานี","รถจมต่ำกว่าสถานี แล้วเครื่องสูบดันกลับ","Undershoot · hyperpolarization → Na⁺/K⁺ pump คืน RMP"]]},
{t:"canvas",n:"Nerve fiber types",s:"สไลด์ 47–51",why:"เป็นการจัดกลุ่มเส้นใย จึงวางลงผังพิกัด",q:[
 [["Aα","12–20 µm · 70–120 m/s · เร็วสุด"],["Aδ","2–5 µm · 12–30 m/s"],["C","ไม่มี myelin · 0.5–2 m/s · ช้าสุด"]],
 [["Aα","proprioception · somatic motor"],["Aβ","touch · pressure"],["Aδ","fast pain · เย็น"],["C","slow pain · temperature"]],
 [["B","preganglionic autonomic"],["ระบบตัวเลข","Ia, Ib = Aα · II = Aβ · III = Aδ · IV = C"]],
 [["Compound AP","เส้นใยเร็วต่างกัน → หลาย peak"],["ไม่มี myelin","นำช้า เช่น C fiber"]]]},
{t:"world",n:"รถไฟด่วน Saltatory",s:"สไลด์ 39–46",why:"การนำ nerve impulse มองไม่เห็น จึงสร้างเป็นระบบรถไฟ",setting:"Axon คือทางรถไฟ สัญญาณ AP คือขบวนรถ",places:[
 ["tunnel","อุโมงค์ฉนวน = Myelin","Schwann (PNS) · oligodendrocyte (CNS)",[["Myelin","ผนังอุโมงค์","ลด capacitance เพิ่ม membrane resistance"]]],
 ["station","สถานี = Node of Ranvier","มี Na⁺ channel หนาแน่น",[["AP","ขบวนรถด่วน","จอดเฉพาะสถานี = saltatory conduction"]]],
 ["road","รางกว้าง = Axon ใหญ่","longitudinal resistance ต่ำ",[["Axon ใหญ่","รางรถไฟกว้าง","รถวิ่งเร็วขึ้น"]]],
 ["lock","ประตูหลังรถ = Refractory","สถานีที่เพิ่งผ่านปิดชั่วคราว",[["Refractory","ยามปิดประตู","AP จึงวิ่งทางเดียว ไม่ย้อนกลับ"]]],
 ["tool","โรงซ่อม = Regeneration","ซ่อมได้ใน PNS",[["Cell body","หัวหน้าช่าง","ถ้ายังอยู่ axon งอกใหม่ได้ · ปลายที่ขาดเกิด Wallerian degeneration"]]]]}];
