/* Cognitive-map scenes · DRUG CITY 01 MSK · 02 Infection */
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
