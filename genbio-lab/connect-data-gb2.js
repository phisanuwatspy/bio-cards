/* ∞ It all connected — General Biology Lab (facts from each chapter of the official manual ปี 69; links: tN = Tutor บทย่อย N+1) */
window.CXD={
c01:{
 title:"เห็นของเล็กได้ชัด ต้องมีทั้งกำลังขยาย ความละเอียด และวิธีใช้ที่ถูก",
 map:[
  [["Simple → Compound","t0"],["Stereo 3 มิติ","t4"],["TEM · SEM","t0"]],
  [["ทางเดินแสง","t1"],["Objective × Ocular","t2"],["Oil immersion n = 1.52","t2"]],
  [["Resolving power","t3"],["เริ่มที่ 4x · fine ที่ 40x","t5"],["ภาพกลับ 180°","t6"]]
 ],
 steps:[
  {f:"กล้องรุ่นแรก (Leeuwenhoek) เป็น <b>simple microscope</b> เลนส์เดียว → พัฒนาเป็น <b>compound</b> ที่มีเลนส์ 2 ชุด ขยายได้ถึง ~2,000x",go:[["t0","ชนิดของกล้อง"]],src:"หน้า 1",why:"ภาพจะชัดได้ ต้องมีแสงผ่านตัวอย่างพอดี"},
  {f:"แสงเดินทาง: <b>light source → iris diaphragm → condenser → สไลด์ → objective → body tube → ocular</b> · iris คุมปริมาณแสง condenser รวมแสง",go:[["t1","ส่วนประกอบ"]],src:"หน้า 2–3",why:"ภาพที่ตาเห็นถูกขยาย 2 ครั้ง"},
  {f:"<b>กำลังขยาย = objective × ocular</b> เช่น 40 × 10 = 400x · ยิ่งขยายสูง field of view ยิ่งแคบ และ <b>working distance</b> ยิ่งสั้น (40x 0.45 mm · 100x 0.13 mm)",go:[["t2","กำลังขยาย · WD"]],src:"หน้า 3–4",why:"ที่ 100x ต้องจัดการแสงที่หักเหออก"},
  {f:"<b>Oil immersion</b>: น้ำมัน n = 1.52 เท่าแก้ว แสงไม่หักเหออก จึงเพิ่ม <b>N.A. = n sin θ</b>",go:[["t2","Oil immersion"]],src:"หน้า 3",why:"N.A. สูงทำให้เห็นรายละเอียดเล็กลง"},
  {f:"<b>Resolving power = 0.61λ / N.A.</b> ค่ายิ่งน้อยยิ่งแยกจุดชิดกันได้ · 520 nm + N.A. 1.3 → 244 nm ≈ 0.24 µm",go:[["t3","Resolving power"]],src:"หน้า 4",why:"ของที่เล็กกว่านี้ (virus) ต้องใช้ electron"},
  {f:"<b>EM</b> ใช้ electron + สนามแม่เหล็กไฟฟ้า ละเอียดกว่า ~1,000 เท่า · TEM ทะลุ 2D · SEM ผิว 3D · ส่วนของชิ้นใหญ่ใช้ <b>stereo</b> 7–30x ในแลป",go:[["t0","EM"],["t4","Stereo"]],src:"หน้า 2, 5–6",why:"เลือกกล้องให้ตรงกับขนาดตัวอย่าง"},
  {f:"วิธีใช้: เริ่ม <b>4x</b> · ปุ่มหยาบเฉพาะกำลังขยายต่ำ · 40x/100x ใช้ <b>fine</b> · เก็บโดยหมุน objective ต่ำสุด ลด stage ต่ำสุด",go:[["t5","วิธีใช้"]],src:"หน้า 6–8",why:"ผลการทดลองตัว ก จะเห็นภาพกลับทิศ"},
  {f:"Compound: ตัว <b>ก กลับหัว + กลับซ้าย-ขวา</b> เลื่อนสไลด์ไปทางไหน ภาพไปทางตรงข้าม · Stereo: ภาพตั้งตรง ทิศเดียวกัน",go:[["t6","ทิศทางภาพ"]],src:"หน้า 8–9"}
 ],
 aha:"กล้องจุลทรรศน์ = <b>ทางเดินแสง</b> ที่ถูกขยาย 2 ครั้ง (objective × ocular) · ความชัดจริงขึ้นกับ <b>N.A. และ λ</b> ไม่ใช่แค่กำลังขยาย · ใช้ให้ถูก (4x → fine) จึงไม่ชนสไลด์ · เหมือน<b>ซูมกล้องมือถือ</b>: ซูมได้มาก แต่ถ้าเลนส์ไม่ดีภาพก็แตก"
},
c04:{
 title:"โมเลกุลเคลื่อนที่เองจากที่แน่นไปที่โล่ง · น้ำทำแบบเดียวกันผ่านเยื่อ จนเซลล์บวมหรือเหี่ยว",
 map:[
  [["Kinetic energy","t0"],["Diffusion สูง → ต่ำ","t0"],["Dynamic equilibrium","t0"]],
  [["Graham’s law","t1"],["NH₃ 17 vs HCl 36.5","t4"],["ตัวกลางแก๊ส > วุ้น","t4"]],
  [["Osmosis","t2"],["Hypo · Iso · Hyper","t3"],["Osmometer","t5"],["Hemolysis","t6"]]
 ],
 steps:[
  {f:"โมเลกุลมี<b>พลังงานจลน์</b> เคลื่อนที่ไร้ทิศ (Brownian movement) ชนกันมากในที่เข้มข้น จึงกระจายไปที่เข้มข้นต่ำ จนถึง <b>dynamic equilibrium</b>",go:[["t0","Diffusion"]],src:"หน้า 27",why:"โมเลกุลแต่ละชนิดวิ่งเร็วไม่เท่ากัน"},
  {f:"<b>Graham’s law</b>: อัตราการแพร่แปรผกผันกับ √น้ำหนักโมเลกุล · ปัจจัยอื่น: สถานะ ตัวกลาง ขนาด อุณหภูมิ ความดัน ความเข้มข้น การละลาย",go:[["t1","ปัจจัย · Graham"]],src:"หน้า 27–28",why:"NH₃ ต้องชนะ HCl"},
  {f:"หลอดแก้ว: HCl ด้าน A · NH₄OH ด้าน B หยดพร้อมกัน → วงแหวน <b>NH₄Cl</b> เกิด<b>ใกล้ด้าน HCl</b> · relative rate ≈ √(36.5/17) ≈ 1.47",go:[["t4","การทดลอง 1–2"]],src:"หน้า 30–31",why:"ตัวกลางก็มีผล"},
  {f:"HCl แพร่ผ่านกระดาษกรอง (แก๊ส) ได้ไกลกว่าผ่านวุ้น (ของเหลว) ต่อนาที · phenolphthalein ในด่างสีแดง หายสีเมื่อกรดมาถึง",go:[["t4","ตัวกลาง"]],src:"หน้า 31–32",why:"ถ้ามีเยื่อกั้น ตัวที่ผ่านได้คือน้ำ"},
  {f:"<b>Osmosis</b> = น้ำแพร่ผ่านเยื่อจาก<b>เจือจาง → เข้มข้น</b> · น้ำบริสุทธิ์มี osmotic pressure ต่ำสุด",go:[["t2","Osmosis"]],src:"หน้า 28",why:"ถุงที่หวานกว่าจะดูดน้ำ"},
  {f:"Osmometer: ถุงเซลโลเฟนน้ำตาล 5% ในน้ำกลั่น → ระดับ<b>ขึ้น</b> · ในน้ำตาล 10% → ระดับ<b>ลง</b> · congo red ไม่ออกจากถุง",go:[["t5","Osmometer"]],src:"หน้า 33–34",why:"เซลล์จริงก็บวมหรือเหี่ยวตามสารรอบตัว"},
  {f:"<b>Hypotonic</b> เซลล์บวม (RBC แตก = hemolysis · พืชเต่ง) · <b>Isotonic</b> ปกติ · <b>Hypertonic</b> เหี่ยว (พืช plasmolysis)",go:[["t3","Tonicity"]],src:"หน้า 28–29",why:"ถ้าตัวถูกละลายเข้าเซลล์ได้ น้ำก็จะตามเข้าไป"},
  {f:"RBC ใน 0.5 M: <b>ethylene glycol (62)</b> → glycerol (92) → glucose (180) โมเลกุลเล็กเข้าเร็ว น้ำตาม เซลล์แตกเร็ว · เยื่อเลือกผ่าน = <b>cell membrane</b>",go:[["t6","Hemolysis"]],src:"หน้า 35"}
 ],
 aha:"ทั้งบทคือ<b>โมเลกุลที่ไหลจากที่แน่นไปที่โล่ง</b> · ตัวเล็กไหลเร็ว (Graham) · ถ้ามีเยื่อกั้น น้ำเป็นตัวที่ไหล (osmosis) · เซลล์จึงบวม แตก หรือเหี่ยว ตามความเข้มข้นรอบตัว · เหมือน<b>คนเดินออกจากห้องที่แออัด</b>"
},
c05:{
 title:"เอนไซม์ลด activation energy อย่างจำเพาะ และทำงานได้ดีเฉพาะเมื่อสภาวะเหมาะ",
 map:[
  [["Protein + cofactors","t0"],["Activation energy ↓","t1"],["Active site · Lock & Key","t1"]],
  [["น้ำลาย vs rennet","t3"],["Iodine · Benedict","t3"],["Specificity","t3"]],
  [["Catalase · H₂O₂","t4"],["[S] · [E]","t5"],["อุณหภูมิ · pH","t5"],["CuSO₄ inhibitor","t5"]]
 ],
 steps:[
  {f:"เอนไซม์ = <b>biological catalyst</b> ส่วนใหญ่เป็นโปรตีน (peptide bond) อาจมี cofactors · อยู่ที่แน่นอน เช่น chloroplast mitochondria nucleus",go:[["t0","เอนไซม์คืออะไร"]],src:"หน้า 36",why:"มันต้องช่วยให้ปฏิกิริยาข้ามกำแพงพลังงาน"},
  {f:"เอนไซม์<b>ลด activation energy</b> โดยจับ substrate เป็น <b>ES complex</b> ที่ <b>active site</b> (Lock and Key · Emil Fischer 1884)",go:[["t1","กลไก"]],src:"หน้า 36",why:"กุญแจแต่ละดอกไขได้เฉพาะประตูของมัน"},
  {f:"น้ำแป้ง + <b>น้ำลาย</b> → ไอโอดีนจางลง · Benedict ตะกอนส้มอิฐ · + <b>rennet</b> → ยังน้ำเงินดำ ไม่มีตะกอน = <b>ความจำเพาะ</b>",go:[["t3","ความจำเพาะ"]],src:"หน้า 37–38",why:"ต้องเลือกเอนไซม์ที่มี substrate ชัดเพื่อวัดปัจจัย"},
  {f:"<b>Catalase</b> จากมันฝรั่ง (ปั่นกับน้ำเย็น กรองบนน้ำแข็ง): <b>2H₂O₂ → 2H₂O + O₂↑</b> วัดความสูงฟอง",go:[["t4","Catalase"]],src:"หน้า 38–39",why:"ความสูงฟองบอกความเร็วปฏิกิริยา"},
  {f:"<b>[S]</b> 1→3→5% และ <b>[E]</b> 25→100% เพิ่ม → ฟองเพิ่ม (จนเอนไซม์อิ่มตัวเมื่อ substrate มาก)",go:[["t5","[S] · [E]"],["t2","ปัจจัย"]],src:"หน้า 37, 39–40",why:"ถ้าโครงสร้างเอนไซม์เสีย ฟองต้องหาย"},
  {f:"<b>ต้มเดือด</b> → denature ถาวร แทบไม่มีฟอง · <b>pH</b> ส่วนใหญ่ดี 6–7.5 (pepsin 1.5–2.5) · อุณหภูมิต่ำแค่ช้าลง ไม่ถาวร",go:[["t5","อุณหภูมิ · pH"],["t2","ปัจจัย"]],src:"หน้า 37, 41–42",why:"สารบางชนิดก็ทำให้เอนไซม์ทำงานลดลงได้"},
  {f:"<b>Activator</b> เช่น Ca²⁺ (factor IV) · <b>Inhibitor</b> เช่น โลหะหนัก (<b>CuSO₄</b>) phenolic → ฟองลดลง",go:[["t5","CuSO₄"],["t2","Activator/Inhibitor"]],src:"หน้า 37, 42"}
 ],
 aha:"เอนไซม์ = <b>กุญแจเฉพาะประตู</b> ที่ลดกำแพงพลังงาน · ทำงานเร็วขึ้นเมื่อมีกุญแจ/ประตูมากขึ้น ([E] [S]) · พังถาวรเมื่อร้อนหรือ pH สุดขั้ว · ถูกขัดขวางด้วยโลหะหนัก"
},
c06:{
 title:"แสง + CO₂ + chlorophyll → น้ำตาล/แป้ง + O₂ · วัดได้จากฟอง แป้ง และแยกสีรงควัตถุ",
 map:[
  [["Autotroph","t0"],["Light reaction","t0"],["Dark reaction → แป้ง","t0"]],
  [["แสง ↑ ฟอง ↑","t2"],["NaHCO₃ = CO₂","t2"],["ใบด่าง + I₂/KI","t3"]],
  [["รงควัตถุ 3 กลุ่ม","t1"],["Paper chromatography","t4"],["Rf = สาร ÷ solvent","t4"]]
 ],
 steps:[
  {f:"<b>Autotrophs</b> ใช้ chlorophyll เปลี่ยน<b>แสง → พลังงานเคมี</b>: 6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O",go:[["t0","Photosynthesis"]],src:"หน้า 44",why:"ต้องมีแสง CO₂ และรงควัตถุ"},
  {f:"<b>Light reaction</b> แสงยกระดับ electron ส่งต่อตาม electron transport chain · <b>dark reaction</b> สร้างน้ำตาล เก็บเป็น<b>แป้ง</b>",go:[["t0","2 ขั้นตอน"]],src:"หน้า 44",why:"เพิ่มแสงหรือ CO₂ ควรได้ผลผลิตมากขึ้น"},
  {f:"สาหร่ายใต้โคมไฟ <b>15/30/45 cm</b> และ <b>NaHCO₃ 2.5/5/10%</b> → นับฟอง O₂ ต่อนาที (15 cm = 100%)",go:[["t2","การทดลอง 1"]],src:"หน้า 45–47",why:"ส่วนที่ไม่มี chlorophyll หรือไม่ได้แสงจะไม่มีแป้ง"},
  {f:"ใบด่างต้มแอลกอฮอล์ (ในอ่างน้ำเดือด) แล้วหยด <b>I₂/KI</b> → เฉพาะส่วน<b>สีเขียวที่ถูกแสง</b>เป็นน้ำเงินดำ · ต้นในที่มืด 7 วัน <b>ไม่มีแป้ง</b>",go:[["t3","ใบด่าง"]],src:"หน้า 47–49",why:"อยากรู้ว่าใบมีรงควัตถุอะไรบ้าง"},
  {f:"รงควัตถุ: <b>chlorophyll · carotenoid · phycobilin</b> เป็นสารไขมันบน photosynthetic membrane ใน chloroplast · สกัดด้วยตัวทำละลายอินทรีย์",go:[["t1","รงควัตถุ"]],src:"หน้า 44",why:"แยกได้ด้วยความต่างของการละลายและขนาด"},
  {f:"<b>Paper chromatography</b>: Whatman #1 · petroleum ether : acetone 9:1 · จุดเหนือ solvent · <b>Rf = ระยะสาร ÷ ระยะ solvent</b>",go:[["t4","Chromatography"]],src:"หน้า 50–51",why:"แต่ละแถบบอกชนิดรงควัตถุจากสีและ Rf"},
  {f:"Chl a เขียวใบไม้ · chl b เขียวอมเหลือง · carotene ส้ม-แดง · xanthophyll เหลืองสว่าง",go:[["t4","สีของแถบ"]],src:"หน้า 51"}
 ],
 aha:"การสังเคราะห์แสงตรวจได้ 3 ทาง: <b>ฟอง O₂</b> (อัตรา) · <b>แป้ง + ไอโอดีน</b> (ผลผลิต) · <b>แถบสี chromatography</b> (ตัวรับแสง) · เหมือน<b>โรงงานโซลาร์</b>: วัดไฟเข้า ของที่ผลิต และดูแผงรับแสง"
},
c07:{
 title:"glucose ถูกสลายทีละขั้นเป็น ATP · มี O₂ ได้มาก ไม่มี O₂ ได้แค่ 2 ATP + ของเสียจากการหมัก",
 map:[
  [["Glycolysis","t1"],["Pyruvate oxidation","t1"],["Krebs · matrix","t1"],["ETS · O₂","t1"]],
  [["Fermentation 2 ATP","t2"],["แอลกอฮอล์ + CO₂","t2"],["Lactic acid","t2"]],
  [["ยีสต์ + NaF","t4"],["Methylene blue","t4"],["โยเกิร์ต · ไทเทรต","t5"]]
 ],
 steps:[
  {f:"<b>Cellular respiration</b> ออกซิไดซ์สารอาหารด้วยเอนไซม์ ให้พลังงานในรูป <b>ATP</b>: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energy",go:[["t0","ความหมาย"]],src:"หน้า 53",why:"ต้องสลายเป็นขั้นตอน"},
  {f:"<b>Glycolysis</b> glucose → 2 pyruvate · <b>pyruvate oxidation</b> → acetyl CoA + CO₂ · <b>Krebs</b> ใน matrix · <b>ETS</b> ส่ง electron ให้ <b>O₂</b> สร้าง ATP",go:[["t1","4 ขั้นตอน"]],src:"หน้า 53–54",why:"ถ้าไม่มี O₂ ขั้นสุดท้ายหยุด"},
  {f:"ขาด O₂ → <b>glycolysis + fermentation</b> ได้แค่ <b>2 ATP</b> · ยีสต์: glucose → 2CO₂ + 2C₂H₅OH · กล้ามเนื้อ/แบคทีเรีย: pyruvate → lactic acid",go:[["t2","Anaerobic"]],src:"หน้า 54",why:"ฟอง CO₂ จากยีสต์วัดการหายใจได้"},
  {f:"ยีสต์ + glucose ใน <b>Durham’s tube</b> → แก๊ส CO₂ · <b>NaF 2%/4%</b> ลดแก๊สลง (ยับยั้งการสลาย glucose) · pH ลดลง",go:[["t4","ยีสต์ + NaF"]],src:"หน้า 56–57",why:"มีการถ่าย H/electron ระหว่างทางด้วย"},
  {f:"<b>Methylene blue</b> รับ H แล้วจางสี: ยีสต์มีชีวิต → จาง · ยีสต์ต้มเดือด → <b>น้ำเงินคงเดิม</b> (เอนไซม์เสียสภาพ)",go:[["t4","Methylene blue"]],src:"หน้า 56–58",why:"การหมักก็นำมาใช้ทำอาหารได้"},
  {f:"โยเกิร์ต: <b>S. thermophilus</b> (40 °C) ลด pH ~5.5 → <b>L. bulgaricus</b> (40–45 °C) ให้ acetaldehyde + histidine กลับมาช่วย · lactose → lactic acid",go:[["t3","โยเกิร์ต"]],src:"หน้า 55",why:"โยเกิร์ตเปรี้ยวกว่านม วัดได้ด้วยไทเทรต"},
  {f:"ไทเทรต 1 g + phenolphthalein ด้วย <b>NaOH 0.1 M</b> จนชมพูอ่อนถาวร · <b>% lactic = V × 0.009 × 100 ÷ ตัวอย่าง</b> · วัด °Brix และ pH ด้วย",go:[["t5","ไทเทรต"]],src:"หน้า 58–59"}
 ],
 aha:"ร่างกายและจุลินทรีย์ <b>กดเงิน glucose ออกมาเป็นแบงก์ย่อย ATP</b> · มี O₂ = ถอนเต็มจำนวน · ไม่มี O₂ = ได้นิดเดียว แถมมี “เศษ” เป็นแอลกอฮอล์ CO₂ หรือกรดแลกติก ซึ่งเราวัดได้ในแลป"
},
c08:{
 title:"ลำดับเบสบน DNA → mRNA → ลำดับกรดอะมิโน · ยีนเป็นคู่ที่แยกและรวมกลุ่มอย่างอิสระ",
 map:[
  [["Nucleotide = sugar + base + P","t0"],["DNA vs RNA","t0"],["Chargaff A=T G=C","t1"]],
  [["Double helix","t1"],["Transcription","t2"],["Codon · anticodon","t2"],["Translation","t2"]],
  [["Mendel","t4"],["แยกตัว · อิสระ","t4"],["F2 = 3 : 1","t4"]]
 ],
 steps:[
  {f:"สารพันธุกรรมต้อง<b>จำลองตัวเอง</b>และ<b>ควบคุมลักษณะ</b> · เป็น nucleic acid: DNA (deoxyribose, A G T C) · RNA (ribose, A G C U)",go:[["t0","Nucleotide"]],src:"หน้า 61",why:"เบสต้องจับคู่กันอย่างมีกฎ"},
  {f:"<b>Chargaff 1949</b>: A = T, G = C · <b>Watson & Crick 1953</b>: double helix เวียนขวา · A=T 2 H-bond · G≡C 3 H-bond",go:[["t1","Chargaff · Helix"]],src:"หน้า 61–62",why:"ใช้สายหนึ่งเป็นแม่แบบสร้างสายคู่ได้"},
  {f:"<b>Transcription</b>: สร้าง mRNA จากแม่แบบ DNA ใน nucleus · ลำดับเบส 3 ตัว = <b>codon</b> (64 แบบ)",go:[["t2","Transcription"]],src:"หน้า 63",why:"ต้องมีคนอ่าน codon เป็นกรดอะมิโน"},
  {f:"<b>Translation</b> ที่ ribosome (โปรตีน + rRNA) · tRNA มี <b>anticodon</b> คู่กับ codon พากรดอะมิโนมา จนถึง <b>stop codon</b> · one gene one polypeptide",go:[["t2","Translation"]],src:"หน้า 63–64",why:"ถอดรหัสจาก DNA ได้ทีละ 3 เบส"},
  {f:"TAC TCC TAG GAC TCC ATT → AUG AGG AUC CUG AGG UAA → <b>Met-Arg-Ile-Leu-Arg-Stop</b>",go:[["t3","ฝึกถอดรหัส"]],src:"หน้า 68",why:"ยีนคู่ต่างกันให้ลักษณะต่างกันในรุ่นลูก"},
  {f:"<b>Mendel</b> (ถั่วลันเตา 1856–1865): <b>กฎแห่งการแยกตัว</b> · <b>กฎแห่งการรวมกลุ่มอย่างอิสระ</b> · ยืนยันโดย de Vries Correns Tschermak",go:[["t4","Mendel"]],src:"หน้า 65",why:"ทำนายอัตราส่วนรุ่นลูกได้"},
  {f:"F1 Rr × Rr → F2 genotype 1 : 2 : 1 · phenotype <b>3 : 1</b> · genotype = ชุดยีน · phenotype = ลักษณะที่เห็น",go:[["t4","F2 3 : 1"]],src:"หน้า 69"}
 ],
 aha:"DNA คือ<b>สูตรอาหารต้นฉบับ</b> · mRNA = สำเนา · ribosome + tRNA = ครัวที่อ่านทีละ 3 ตัวอักษร · ยีนแต่ละคู่แยกลงลูกคนละครึ่ง (Mendel) ลักษณะจึงถูกส่งต่อแบบทำนายได้"
}
};
window.CXD.c09={title:"DNA เพิ่ม 2 เท่าใน interphase → แบ่งให้ลูกเท่ากัน (mitosis) หรือลดลงครึ่งหนึ่ง (meiosis)",
map:[[["Interphase · S","t1"],["DNA ×2","t1"],["Mitosis","t2"],["Cytokinesis","t3"]],[["Prophase I","t4"],["Crossing over","t4"],["Anaphase I","t5"],["4 เซลล์ (n)","t5"]],[["ปลายรากหอม","t6"],["Squash + Giemsa","t6"],["อับเรณูกุยช่าย","t7"],["Metaphase","t7"]]],
steps:[{f:"เซลล์แบ่งเพื่อ<b>เจริญเติบโตและซ่อมแซม</b> (mitosis) หรือเพื่อ<b>สร้าง gamete</b> (meiosis)",go:[["t0","การแบ่ง 2 แบบ"]],src:"หน้า 70",why:"ก่อนแบ่งต้องมีของพอแจกให้ลูก"},
{f:"<b>Interphase</b>: G1 สร้างโปรตีน · <b>S สร้าง DNA ให้เป็น 2 เท่า</b> · G2 เตรียมโปรตีนสำหรับ spindle",go:[["t1","Cell cycle"]],src:"หน้า 73",why:"DNA 2 ชุดต้องถูกดึงแยกอย่างแม่นยำ"},
{f:"<b>Mitosis</b>: prophase ขดเป็นแท่ง → metaphase เรียงกลาง → anaphase sister chromatid แยก (รูป J, V) → telophase 2 นิวเคลียส",go:[["t2","Mitosis"]],src:"หน้า 70–71",why:"แบ่งนิวเคลียสแล้ว ยังต้องแบ่ง cytoplasm"},
{f:"<b>Cytokinesis</b> ใน telophase · สัตว์ = คอดเว้า · พืช = <b>cell plate</b> เพราะมี cell wall",go:[["t3","Cytokinesis"]],src:"หน้า 71",why:"ถ้าจะสร้าง gamete ต้องลดโครโมโซมลงครึ่งหนึ่ง"},
{f:"<b>Prophase I</b>: homologous เข้าคู่เป็น tetrad · <b>crossing over ที่ pachytene</b> · เห็น chiasmata ที่ diplotene",go:[["t4","Prophase I"]],src:"หน้า 72",why:"คู่ homologous ต้องถูกแยกออกจากกัน"},
{f:"<b>Anaphase I</b> แยก homologous (2n → n) · meiosis II แยก sister chromatid · ได้ <b>4 เซลล์ (n)</b>",go:[["t5","Meiosis I · II"]],src:"หน้า 72–73",why:"ในแลปต้องเลือกเนื้อเยื่อที่กำลังแบ่ง"},
{f:"<b>ปลายรากหอมแดง</b> (mitosis): fix aceto-ethanol → 5N HCl → Giemsa → squash · <b>อับเรณูกุยช่าย</b> (meiosis): HCl → aceto-orcein",go:[["t6","ปลายราก"],["t7","อับเรณู"]],src:"หน้า 74–77",why:"ระยะไหนเห็นโครโมโซมชัดที่สุด"},
{f:"<b>Metaphase</b> เหมาะศึกษาโครโมโซมที่สุด เพราะหดสั้นสุดและเรียงกลางเซลล์ · centromere = จุดที่ spindle จับ",go:[["t7","Metaphase"]],src:"หน้า 80"}],
aha:"<b>อ๋อ!</b> Mitosis = <b>ถ่ายเอกสาร</b> ได้สำเนาเหมือนต้นฉบับ · Meiosis = <b>สับไพ่แล้วแบ่งครึ่ง</b> ได้ 4 ชุดที่ไม่เหมือนกัน · ในแลปเราแค่ “กดหยุดภาพ” (fix) แล้ว “แผ่ภาพให้บาง” (squash) เพื่อดูช่วงที่เซลล์กำลังแบ่ง"};
