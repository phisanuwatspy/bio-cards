/* Cognitive-map scenes · DRUG CITY 01 MSK · 02 Infection · 03 Psychiatry */
window.COG=window.COG||{};
COG.c01=[
{t:"palace",n:"เดินตามเส้นทาง prostaglandin",s:"01–13",why:"เส้นทาง AA → PG เป็นลำดับ จึงเดินทีละจุดแล้ววางยาไว้ตรงจุดที่มันตัด",intro:"เดินในโรงงานขนมตั้งแต่โกดังแป้งจนถึงหน้าร้าน",stops:[
 ["box","โกดังแป้ง","กำแพงโกดังพัง แป้งไหลออกมากองบนพื้น","membrane phospholipid ถูก PLA₂ ตัด → arachidonic acid"],
 ["building","สำนักงานใหญ่","ผู้จัดการ (prednisolone) โทรสั่งปิดสายพานจากห้องประชุม","steroid ผ่าน GR ใน nucleus → PLA₂ และ COX-2 ลด"],
 ["factory","เตาอบ 2 เตา","เตาเก่า (COX-1) อบขนมเคลือบกระเพาะทุกวัน เตาใหม่ (COX-2) เปิดเฉพาะตอนมีงานเลี้ยงอักเสบ","COX-1 constitutive · COX-2 inducible"],
 ["lock","กุญแจล็อกเตา","NSAID เอาก้อนหินอุดปากเตาทั้งสองเตา coxib ถือกระเป๋าใหญ่เข้าได้แค่เตาใหม่","NSAID อุดทั้งคู่ · coxib เข้า side pocket ของ COX-2"],
 ["warn","ประตูหลัง","แป้งที่เหลือไหลออกประตูหลังไปเป็นควันอุดปล่อง","5-LOX → leukotriene → bronchospasm ในคนแพ้ aspirin"],
 ["road","หน้าร้าน","ไม่มีขนมเคลือบกระเพาะ ลูกค้าปวดท้อง ส่วนสายยางไปไตก็ตีบ","ulcer · afferent arteriole หด → AKI"]]},
{t:"canvas",n:"NSAIDs vs Coxibs",s:"02–10",why:"ยาสองกลุ่มต้องเทียบเป็นคู่ จึงวางบนผืนผ้าใบ 4 มุมที่ความหมายตายตัว",q:[
 [["NSAID ดั้งเดิม","อุด COX-1 + COX-2 แบบ reversible"],["Coxib","sulfonyl เข้า side pocket ของ COX-2"]],
 [["ปวดบวม ไข้","NSAID ทุกตัว"],["คนเสี่ยง GI","celecoxib + PPI"],["คนเสี่ยง CV","naproxen"]],
 [["Meloxicam","เลือก COX-2 เฉพาะ 7.5 mg"],["Etoricoxib","ไม่มี sulfonamide"],["Ketoprofen gel","แพ้แสง"]],
 [["Coxib","MI/stroke · แทน aspirin ไม่ได้"],["Triple whammy","+ ACEi/ARB + diuretic → AKI"],["≥ 20 wk","ห้าม NSAID ในครรภ์"]]]},
{t:"world",n:"เมืองข้อรูมาตอยด์",s:"14–20",why:"กลไก DMARD และยาเกาต์มองไม่เห็น จึงให้ตัวละครเล่นแทน",setting:"เมืองที่กองทัพ T-cell ยึดเยื่อบุข้อ และมีโรงงานผลิต uric acid อยู่ชานเมือง",places:[
 ["factory","โรงงาน uric acid","ผลิตผลึกที่ทำให้ข้อพัง",[["Xanthine oxidase","หัวหน้าโรงงาน","เปลี่ยน hypoxanthine เป็น xanthine และ uric acid"],["Allopurinol","สายลับหน้าเหมือนวัตถุดิบ","แฝงเข้าไปแล้วติดอยู่ในเครื่อง ต้องตรวจ HLA-B*58:01 ก่อนส่งเข้า"],["Febuxostat","ช่างอุดท่อ","อุดช่องเครื่องโดยไม่ปลอมตัว แต่ระวังคนเป็นโรคหัวใจ"]]],
 ["road","ถนนเข้าข้อ","ทางที่ทหารเดินเข้าไป",[["Neutrophil","ทหารวิ่งตามราง microtubule","บุกข้อเมื่อเห็นผลึก"],["Colchicine","คนรื้อราง","จับ tubulin ทหารจึงเดินไม่ได้ ถ้ากินมากเกินลำไส้พังก่อน"]]],
 ["home","ค่ายทหาร T-cell","ที่กองทัพแบ่งตัว",[["Methotrexate","คนตัดเสบียง folate","มาเยี่ยมแค่สัปดาห์ละครั้ง และปล่อย adenosine ทำให้ทหารสงบ"],["Leflunomide","คนปิดโรงงาน pyrimidine","ปิด DHODH ทหารใหม่เกิดไม่ได้ อยู่ในเมืองนานถึง 2 ปี"],["Hydroxychloroquine","คนปิดเรดาร์","ทำให้ lysosome เป็นด่างจน TLR7/9 มองไม่เห็นศัตรู"],["Sulfasalazine","พัสดุสองชิ้นผูกเชือก","แบคทีเรียใน colon ตัดเชือก azo ปล่อย 5-ASA และ sulfapyridine"]]]]}
];
COG.c02=[
{t:"palace",n:"เดินบุกป้อมแบคทีเรีย",s:"01–17",why:"เป้าของยาเรียงจากนอกเข้าใน จึงเดินจากกำแพงเข้าไปถึงห้องเก็บแผนที่ แล้ววางยาไว้ตรงจุดที่มันโจมตี",intro:"เดินบุกป้อมของแบคทีเรียตั้งแต่กำแพงนอกจนถึงห้องเก็บพิมพ์เขียว",stops:[
 ["shield","กำแพงตาข่าย","ช่างเย็บ PBP โดนกาว β-lactam ติดมือ กำแพงมีรูแล้วระเบิด","β-lactam จับ PBP → ผนังแตก · bactericidal"],
 ["scissors","ยามถือกรรไกร","ยาม β-lactamase ตัดทหาร amoxicillin ขาด แต่ clavulanate เดินไปให้ยามตัดแทน","β-lactamase ตัดวงยา · clavulanate = suicide inhibitor"],
 ["factory","โรงงานโปรตีนชั้นบน","macrolide เอาจุกอุดปล่องออกของเครื่อง 50S","macrolide · clindamycin → 50S · static"],
 ["printer","เครื่องอ่านคำสั่งชั้นล่าง","doxycycline ปิดช่องรับ tRNA · gentamicin ทำให้เครื่อง 30S อ่านคำสั่งผิด","doxy กัน A-site · gentamicin อ่านผิด → cidal"],
 ["tool","ห้องม้วนพิมพ์เขียว","FQ เอาเหล็กหนีบตรึงกรรไกร gyrase ไว้ตอนตัดพิมพ์เขียว DNA ขาด","FQ ตรึง DNA gyrase / topo IV"],
 ["flame","ห้องมืดไร้อากาศ","metronidazole ระเบิดเฉพาะในห้องที่ไม่มีออกซิเจน","nitro ถูก reduce ใน anaerobe → radical"],
 ["gate","ประตูเสบียง folate 2 ชั้น","SMX ปิดประตูแรก TMP ปิดประตูที่สอง","SMX → DHPS · TMP → DHFR = sequential blockade"]]},
{t:"canvas",n:"Gentamicin vs Amoxicillin",s:"01 · 15",why:"สองยานี้ตรงข้ามกันทั้งกลไกและวิธีให้ จึงเทียบบนผืนผ้าใบ 4 มุมที่ความหมายตายตัว",q:[
 [["Amoxicillin","จับ PBP ที่ผนัง"],["Gentamicin","30S อ่าน mRNA ผิด · ต้องใช้ O₂ เข้าเซลล์"]],
 [["Amoxicillin","otitis · strep · H. pylori"],["Gentamicin","Gram-negative รุนแรง · ใช้ร่วม β-lactam"]],
 [["Amoxicillin","time-dependent → ให้ตรงเวลา q8–12h"],["Gentamicin","concentration-dependent → OD · มี PAE"]],
 [["Amoxicillin","ผื่นใน EBV · แพ้ penicillin"],["Gentamicin","หูเสียถาวร · ไต · trough < 1 mg/L"]]]},
{t:"world",n:"เมืองยาตีกัน",s:"08–17",why:"ยาตีกันมองไม่เห็น จึงให้ตัวละครเล่นแทน",setting:"เมืองที่มีโรงงานกำจัดยา (ตับ) และธนาคารเลือด ยาต้านเชื้อบางตัวเข้ามาก่อเรื่อง",places:[
 ["factory","โรงงานกำจัดยา CYP3A4","ที่ทำลายยาเก่า",[["Clarithromycin","คนงานที่นั่งทับสายพาน","simvastatin และ colchicine ล้นโรงงาน → rhabdomyolysis"],["Fluconazole","ผู้ช่วยที่ทำงานช้า","sulfonylurea สะสม → น้ำตาลต่ำ"]]],
 ["drop","ธนาคารเลือด","ที่เก็บ warfarin",[["TMP-SMX","คนแย่งที่นั่ง albumin","warfarin หลุดออกมาเพียบ → INR สูง"]]],
 ["brain","สถานีไฟฟ้าสมอง","ที่ valproate คุมไฟ",[["Meropenem","คนดูดถังน้ำมัน valproate","ระดับยาตก → ชัก"]]],
 ["warn","บาร์ในเมือง","ที่ขายเหล้า",[["Metronidazole","คนห้ามดื่ม","ดื่มแล้วหน้าแดง อาเจียน (disulfiram-like) · งด 48–72 h"]]]]}
];
COG.c03=[
{t:"palace",n:"เดินในสนามโยนบอลของสมอง",s:"01–20",why:"ยาจิตเวชแต่ละกลุ่มไปยุ่งคนละจุดของ synapse จึงเดินจากปลายประสาทต้นทางลงไปถึงเซลล์ปลายทาง",intro:"เดินจากห้องเก็บลูกบอลของปลายประสาท ลงสนาม ไปถึงประตูของเซลล์ปลายทาง",stops:[
 ["pump","เครื่องดูดบอลสีเหลือง","SSRI เอากุญแจล็อกเครื่องดูด SERT บอล 5-HT จึงค้างในสนาม","SSRI ปิด SERT · ได้ผลหลัง 2–6 สัปดาห์"],
 ["gear","เครื่องดูดบอลสีส้ม","SNRI ล็อกทั้งเครื่องเหลืองและเครื่องส้ม (NET) · ยามประตูทางลงจึงกันความปวดได้ด้วย","SNRI ปิด SERT + NET · neuropathic pain"],
 ["battery","ห้องเติมพลัง","bupropion เติมน้ำมัน NE และ DA แต่ไม่แตะบอลเหลือง","ปิด NET + DAT · ไม่มี sexual dysfunction · ห้ามในลมชัก"],
 ["lock","เบรกบนหลังคา","mirtazapine ถอดเบรก α₂ แล้วนอนหลับบนโซฟา H₁","ปิด α₂ + H₁ · ง่วง หิว"],
 ["train","สถานีรถไฟ 4 สาย","haloperidol ปิดทุกสถานี สายวุ่นวายหยุด แต่สายอื่นพังตาม","ปิด D₂ · EPS · prolactin สูง"],
 ["door","ประตู Cl⁻ ของเซลล์ปลายทาง","benzodiazepine ติดสปริง ประตูเปิดบ่อยขึ้นเมื่อมี GABA","เพิ่มความถี่การเปิด · ห้ามร่วม opioid"],
 ["scale","ตาชั่งเกลือที่ไต","lithium แอบนั่งบนตาชั่งของ Na⁺ ขาดน้ำเมื่อไรไตเก็บ lithium คืนด้วย","0.6–1.0 mmol/L · thiazide NSAID ทำระดับสูง"]]},
{t:"canvas",n:"Serotonin syndrome vs NMS",s:"01–07 · 10",why:"สองภาวะฉุกเฉินนี้สับสนบ่อย จึงวางเทียบบนผืนผ้าใบ 4 มุมที่ความหมายตายตัว",q:[
 [["Serotonin syndrome","5-HT ล้นจากยา serotonergic ≥ 2 ตัว"],["NMS","ปิด D₂ จาก antipsychotic"]],
 [["Serotonin syndrome","SSRI + MAOI · linezolid · tramadol"],["NMS","haloperidol · antipsychotic ขนาดสูง"]],
 [["Serotonin syndrome","เกิดเร็ว · clonus reflex ไว"],["NMS","เกิดช้า · แข็งท่อตะกั่ว reflex ช้า CK สูง"]],
 [["Serotonin syndrome","หยุดยา · BZD · cyproheptadine"],["NMS","หยุดยา · ทำให้เย็น · dantrolene · bromocriptine"]]]},
{t:"world",n:"เมืองอารมณ์",s:"08–16",why:"ผลข้างเคียงของ antipsychotic และ mood stabilizer มองไม่เห็น จึงให้ตัวละครเล่นแทน",setting:"เมืองที่มีรถไฟ dopamine โรงไฟฟ้าอารมณ์ และไตเป็นด่านเก็บเกลือ",places:[
 ["station","สถานีรถไฟ dopamine","ที่ปิด D₂",[["Haloperidol","นายสถานีที่ปิดทุกสาย","หลงผิดลด แต่เดินแข็ง prolactin สูง"],["Quetiapine","นายสถานีที่ปิดแป๊บเดียวแล้วเปิด","EPS น้อย แต่ขี้เซา"],["Aripiprazole","นายสถานีที่ปิดครึ่งเดียว","prolactin ต่ำ แต่อยู่ไม่สุข (akathisia)"]]],
 ["factory","โรงงานอาหาร","ที่ทำให้น้ำหนักขึ้น",[["Olanzapine","เชฟที่ทำอาหารไม่หยุด","น้ำหนัก น้ำตาล ไขมันขึ้น"],["Risperidone","คนเปิดก๊อกฮอร์โมน","prolactin สูงสุดในรุ่น 2"]]],
 ["scale","ด่านเกลือที่ไต","ที่ไตเก็บ Na⁺",[["Lithium","ฝาแฝดเกลือที่แอบผ่านด่าน","ขาดน้ำหรือ thiazide → ถูกเก็บคืน → พิษ"]]],
 ["warn","คลินิกฝากครรภ์","ที่ห้ามบางคนเข้า",[["Valproate","แขกต้องห้าม","neural tube defect · IQ ต่ำในทารก"],["Paroxetine","แขกต้องห้ามไตรมาสแรก","หัวใจทารกพิการ"]]]]}
];
