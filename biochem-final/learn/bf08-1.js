window.CH={id:"bf08",no:"8",title:"Metabolism",h1:"<span>Metabolism</span> · เมทาบอลิซึม",
sub:"แหล่งคาร์บอนและพลังงาน · catabolism vs anabolism · รูปแบบวิถี · ปฏิกิริยาหลัก · การควบคุม · ATP และ ΔG · การสร้าง ATP 3 แบบ",
src:"Week 8-2 · เมทาบอลิซึม (Metabolism)",pages:36,accent:"#2A7A70",
topics:[
{id:"src",t:"แหล่ง C & พลังงาน",h:"สิ่งมีชีวิตได้คาร์บอนและพลังงานจากไหน",lede:"สิ่งมีชีวิตต้องการสารและพลังงานจากสิ่งแวดล้อม และปล่อยพลังงาน/ของเสียกลับออกไป",b:[
 {k:"table",h:"การจัดกลุ่ม",s:"3",head:["แบ่งตาม","กลุ่ม","ความหมาย"],rows:[["แหล่งคาร์บอน","Autotroph","ใช้ CO₂ เป็นแหล่งคาร์บอน"],["แหล่งคาร์บอน","Heterotroph","ใช้สารอินทรีย์เป็นแหล่งคาร์บอน"],["แหล่งพลังงาน","Phototroph","ได้พลังงานจากแสงอาทิตย์ (photosynthesis)"],["แหล่งพลังงาน","Chemotroph","ได้พลังงานจาก oxidation–reduction"]]},
 {k:"sort",h:"จัดกลุ่มตัวอย่างในสไลด์",bins:["Photoautotroph","Chemoautotroph","Photoheterotroph","Chemoheterotroph"],items:[["พืชเฟิร์น (Pteridium)",0,"ใช้แสง + CO₂"],["Nitrosomonas (nitrifying bacterium)",1,"ใช้ redox ของสารอนินทรีย์ + CO₂"],["Rhodopseudomonas palustris (purple non-sulfur bacterium)",2,"ใช้แสง แต่ใช้สารอินทรีย์เป็นแหล่ง C"],["แมว (animal)",3,"กินสารอินทรีย์ ได้พลังงานจาก redox"],["มนุษย์",3,"heterotroph + chemotroph"]]},
 {k:"ana",t:"Auto- = “ทำเอง” (สร้างอินทรีย์สารจาก CO₂) · Hetero- = “พึ่งคนอื่น” · Photo- = แสง · Chemo- = เคมี เหมือนรถที่วิ่งด้วยโซลาร์เซลล์ vs รถที่เติมน้ำมัน [ข้อมูลเสริม]"}
]},
{id:"prod",t:"ผลผลิตจากอาหาร",h:"อาหาร + แสง ให้อะไรกับเซลล์",b:[
 {k:"cards",s:"4–9",items:[["1. ATP","พลังงานชีวเคมี ใช้ใน motion, active transport, biosynthesis, signal amplification · ATP + H₂O → ADP + Pi ΔG = −7.3 kcal/mol","4"],["2. Electrons (e⁻)","อาหารถูก oxidize ให้ e⁻ แก่ตัวรับ: NAD⁺, NADP⁺, FAD (coenzyme ใน redox)","5"],["3. Biosynthetic precursors","acetyl CoA, glucose-6-phosphate, amino acid · CO₂, NH₃, acetate","9"]]},
 {k:"note",h:"Electron carriers",s:"5",t:"NAD⁺ + 2e⁻ + 2H⁺ → NADH + H⁺ (รับ hydride ion) · NADP⁺ → NADPH + H⁺ · FAD → FADH₂ · NADH/FADH₂ เปลี่ยนเป็น ATP ได้"},
 {k:"table",h:"Water-soluble vitamin → coenzyme",s:"7",quiz:true,head:["Vitamin","Coenzyme","หน้าที่ / ตัวอย่าง"],rows:[
  ["Thiamine (B1)","Thiamine pyrophosphate (TPP)","Aldehyde carrier · α-KG dehydrogenase"],
  ["Niacin","NAD⁺, NADP⁺","Electron carrier"],
  ["Riboflavin (B2)","FAD, FMN","Electron carrier"],
  ["Pantothenic acid","Coenzyme A","Acyl carrier"],
  ["Pyridoxine (B6)","Pyridoxal phosphate (PLP)","ย้าย –NH₂ · aminotransferase"],
  ["Cobalamin (B12)","Deoxyadenosylcobalamin, methylcobalamin","ย้าย –CH₃"],
  ["Biotin","Biocytin","CO₂ carrier · carboxylase"],
  ["Lipoic acid","Lipoamide","Acyl carrier"],
  ["Folic acid","Tetrahydrofolate (THF)","One-carbon unit carrier"]]},
 {k:"match",h:"จับคู่ vitamin → coenzyme",pairs:[["B1","TPP"],["Niacin","NAD⁺"],["B2","FAD"],["Pantothenic acid","CoA"],["B6","PLP"],["Folic acid","THF"],["Biotin","CO₂ carrier"]]}
]},
{id:"cat",t:"Catabolism vs Anabolism",h:"สองขาของ metabolism",lede:"Metabolism = ปฏิกิริยาเคมีนับร้อยในเซลล์ เรียงเป็นร่างแห เร่งด้วยเอนไซม์ · ATP และ e⁻ เป็นตัวเชื่อมสองขา",b:[
 {k:"table",s:"10–16",quiz:true,head:["","Catabolism","Anabolism"],rows:[["นิยาม","สลายสารโมเลกุลใหญ่ (carb, lipid, protein) → สารตัวกลาง → ผลิตภัณฑ์สุดท้าย ด้วย oxidation","สังเคราะห์สารใหญ่จากสารเล็ก (pyruvate, acetyl CoA, citric acid cycle intermediates)"],["พลังงาน","<b>ปลดปลอย</b> → ATP, NAD(P)H","<b>ใช้</b> ATP, NAD(P)H"],["โมเลกุล","ใหญ่ → เล็ก (มักถูก oxidize มากขึ้น)","เล็ก → ใหญ่"]]},
 {k:"flow",h:"3 stages ของ catabolism",s:"14",nodes:[["Stage I","Large biomolecules → building blocks","โปรตีน → amino acid · polysaccharide → monosaccharide · lipid → fatty acid + glycerol [ข้อมูลเสริม: ตัวอย่าง]","14"],["Stage II","Building blocks → common degradation product","ส่วนใหญ่มาบรรจบที่ <b>acetyl CoA</b> [ข้อมูลเสริม]","14"],["Stage III","Common product → simple small end products","ผ่าน citric acid cycle + oxidative phosphorylation → CO₂, H₂O, NH₃ และ ATP [ข้อมูลเสริม]","14","ATP มากสุด","gain"]]},
 {k:"ana",t:"Catabolism = รื้อบ้านเก่าเอาเศษไม้ไปขาย (ได้เงิน = ATP) · Anabolism = สร้างบ้านใหม่ ต้องจ่ายเงิน (ใช้ ATP) [ข้อมูลเสริม]"}
]},
{id:"pat",t:"รูปแบบวิถี",h:"รูปแบบการเรียงลำดับใน metabolism",lede:"⭐ ข้อ 16–24: รูปแบบ metabolism",b:[
 {k:"star",t:"ข้อสอบถาม “รูปแบบ met.” และ “catabolism/anabolism เป็นแบบไหน”"},
 {k:"cards",s:"11–12",items:[["1. Linear","ผลิตภัณฑ์ของปฏิกิริยาหนึ่งเป็น substrate ของปฏิกิริยาถัดไป · เช่น glycolysis, การสร้าง serine จาก 3-phosphoglycerate"],["2. Branched","แตกแขนงเป็นหลายผลิตภัณฑ์"],["3. Cyclic","สร้างสารตัวกลางกลับคืน (regeneration) · เช่น Krebs cycle"],["4. Spiral","ใช้ชุดเอนไซม์เดิมซ้ำหลายรอบ · เช่น fatty acid synthesis, β-oxidation"]]},
 {k:"sort",h:"วิถีนี้เป็นแบบใด",bins:["Linear","Cyclic","Spiral"],items:[["Glycolysis",0,"glucose → pyruvate ทีละขั้น"],["Krebs cycle",1,"OAA ถูกสร้างกลับคืน"],["β-oxidation",2,"เอนไซม์ 4 ตัวใช้ซ้ำทุกรอบ"],["Fatty acid synthesis",2,"วนซ้ำเพิ่มทีละ 2C"],["3-Phosphoglycerate → serine",0,"ตัวอย่าง linear ในสไลด์"],["Urea cycle",1,"ornithine กลับคืน [ข้อมูลเสริม: จากบท 12]"]]}
]},
{id:"rxn",t:"ปฏิกิริยาหลัก 6 แบบ",h:"ปฏิกิริยาสำคัญของ metabolism",b:[
 {k:"table",s:"18–21",quiz:true,head:["ปฏิกิริยา","ลักษณะ"],rows:[["1. Oxidation–reduction","ย้าย e⁻ · คู่ NAD⁺/NADH, NADP⁺/NADPH, FAD/FADH₂"],["2. Ligation","เชื่อมสองโมเลกุล ใช้พลังงาน (ATP) [ข้อมูลเสริม: นิยาม]"],["3. Isomerization & rearrangement","จัดเรียงอะตอมใหม่ในโมเลกุล"],["4. Group transfer","ย้ายหมู่ เช่น phosphoryl (ATP hydrolysis คู่กับปฏิกิริยาอื่น), acyl (R–C=O)"],["5. Hydrolytic","ใช้น้ำสลายพันธะ"],["6. Carbon bond cleavage (ไม่ใช่ hydrolysis/oxidation)","2 substrates → 1 product หรือกลับกัน"]]},
 {k:"ana",t:"จำ 6 แบบด้วย “<b>ROLI-GHC</b>”: Redox · Ligation · Isomerization · Group transfer · Hydrolysis · C–C cleavage [ข้อมูลเสริม]"}
]},
{id:"reg",t:"การควบคุม",h:"การควบคุม metabolic pathway",b:[
 {k:"note",h:"Rate limiting step",s:"22",t:"ความเร็วของวิถีถูกกำหนดที่ขั้นที่ช้าที่สุด · อัตราเร็วขึ้นกับ <b>substrate · coenzyme · enzyme</b>"},
 {k:"flow",h:"4 วิธีควบคุมที่เอนไซม์",s:"23–25",nodes:[["ปริมาณเอนไซม์","genetic control","เพิ่ม/ลดการสังเคราะห์ด้วย <b>induction & repression</b>","23"],["กิจกรรมเอนไซม์","allosteric","activator & inhibitor · <b>feedback inhibition</b> มักเกิดที่จุดแรกหรือจุดแตกแขนง · feed-forward activation","24"],["Covalent modification","phosphorylation","เติมหมู่ phosphoryl ด้วย protein kinase / เอาออกด้วย phosphatase → active ↔ inactive","24"],["ตำแหน่งเอนไซม์","location","compartmentation · multienzyme complex","25"]]},
 {k:"ana",t:"Feedback inhibition เหมือนถังน้ำที่มีลูกลอย: น้ำ (ผลิตภัณฑ์สุดท้าย) เต็มเมื่อไร ลูกลอยดันวาล์วตัวแรกปิดเอง [ข้อมูลเสริม]"}
]},
{id:"atp",t:"ATP & ΔG",h:"ATP คือสกุลเงินพลังงาน",b:[
 {k:"note",h:"Energy coupling",s:"26–27",t:"ATP = universal currency: catabolism สร้าง ATP → anabolism ใช้ ATP · ปฏิกิริยาที่ ΔG เป็นบวก เกิดได้เมื่อจับคู่กับ ATP hydrolysis"},
 {k:"table",s:"27",head:["ปฏิกิริยา","ΔG°′ (kcal/mol)"],rows:[["ATP + H₂O → ADP + Pi","−7.3"],["Glucose + Pi → G6P + H₂O","+3.3 (เกิดเองไม่ได้)"],["Glucose + ATP → G6P + ADP","−4.0 (= −7.3 + 3.3)"]]},
 {k:"table",h:"ΔG บอกทิศทาง",s:"28–29",quiz:true,head:["ΔG","Keq","ความหมาย"],rows:[["ลบ (−)","> 1","เกิดได้เอง ปล่อยพลังงาน · <b>exergonic</b> · เช่น aerobic respiration"],["บวก (+)","< 1","ต้องเติมพลังงาน · <b>endergonic</b> · เช่น photosynthesis"],["ศูนย์ (0)","= 1","สมดุล"]]},
 {k:"mcq",items:[{q:"ปฏิกิริยา A → B มี ΔG = +2.0 kcal/mol ถ้าจับคู่กับ ATP hydrolysis (−7.3) ΔG รวมเท่าใด",o:["−5.3 kcal/mol","+9.3 kcal/mol","−9.3 kcal/mol","+5.3 kcal/mol"],a:0,e:"+2.0 + (−7.3) = −5.3 → เกิดได้",s:"27"}]}
]},
{id:"phos",t:"สร้าง ATP 3 แบบ ⭐",h:"การสร้าง ATP (phosphorylation)",lede:"⭐ แนวข้อสอบ: “การสร้าง ATP เป็นแบบไหน”",b:[
 {k:"star",t:"ถามบ่อย: ขั้นตอนใดสร้าง ATP แบบ substrate-level / oxidative / photo"},
 {k:"table",s:"31–34",quiz:true,head:["แบบ","แหล่ง","ตัวอย่าง / ที่เกิด"],rows:[["Substrate-level phosphorylation","สารพลังงานสูงส่ง Pi ให้ ADP โดยตรง","PEP, 1,3-diphosphoglycerate, creatine phosphate"],["Oxidative phosphorylation","NADH, FADH₂ ผ่าน electron transport chain","Mitochondria"],["Photophosphorylation","พลังงานแสง","Photoelectron transport chain ใน chloroplast"]]},
 {k:"sort",h:"ATP นี้สร้างแบบใด",bins:["Substrate-level","Oxidative","Photo"],items:[["PEP → pyruvate ใน glycolysis",0,"PEP เป็นสารพลังงานสูง"],["1,3-BPG → 3-PG",0,"substrate-level"],["Creatine phosphate → creatine ในกล้ามเนื้อ",0,"ตัวอย่างในสไลด์"],["NADH ส่ง e⁻ เข้า ETC",1,"oxidative"],["FADH₂ ส่ง e⁻ เข้า complex II",1,"oxidative"],["Light reaction ใน thylakoid",2,"photophosphorylation"],["GTP จาก succinyl-CoA ใน Krebs",0,"substrate-level [ข้อมูลเสริม]"]]}
]}
],
lessons:[
{t:"Autotroph · Heterotroph · Phototroph · Chemotroph",s:"3",pts:["Autotroph ใช้ CO₂ · Heterotroph ใช้สารอินทรีย์ (แหล่ง C)","Phototroph ใช้แสง · Chemotroph ใช้ oxidation–reduction (แหล่งพลังงาน)","สัตว์ = chemoheterotroph · พืช = photoautotroph"],q:{q:"Nitrosomonas (nitrifying bacterium) จัดเป็นกลุ่มใด",o:["Chemoautotroph","Photoautotroph","Chemoheterotroph","Photoheterotroph"],a:0,e:"ใช้ CO₂ และพลังงานจาก redox"}},
{t:"ผลผลิต 3 อย่างจากอาหาร",s:"4–9",pts:["ATP (ΔG −7.3 kcal/mol)","Electrons → NAD⁺, NADP⁺, FAD","Precursors: acetyl CoA, G6P, amino acid, CO₂, NH₃"],q:{q:"ข้อใดเป็นตัวรับ e⁻ (electron carrier)",o:["FAD","ATP","Acetyl CoA","G6P"],a:0,e:"NAD⁺, NADP⁺, FAD"}},
{t:"Vitamin → coenzyme",s:"7",pts:["B1 → TPP · Niacin → NAD⁺/NADP⁺ · B2 → FAD/FMN","Pantothenic acid → CoA · B6 → PLP (aminotransferase)","B12 → ย้าย CH₃ · Biotin → CO₂ carrier · Folic → THF (1C)"],q:{q:"Coenzyme ของ aminotransferase มาจากวิตามินใด",o:["B6","B1","B2","B12"],a:0,e:"PLP จาก pyridoxine"}},
{t:"Catabolism vs Anabolism",s:"10–16",pts:["Catabolism: ใหญ่ → เล็ก ด้วย oxidation · ปล่อยพลังงาน","Anabolism: เล็ก → ใหญ่ · ใช้ ATP, NAD(P)H","ATP & e⁻ เป็นตัวเชื่อม","Catabolism 3 stages: I โมเลกุลใหญ่ → building blocks · II → common product · III → end products"],q:{q:"ข้อใดเป็นลักษณะของ anabolism",o:["ใช้พลังงานสร้างสารโมเลกุลใหญ่","ปล่อยพลังงานจาก oxidation","เปลี่ยนสารใหญ่เป็นสารตัวกลาง","ได้ CO₂ เป็นผลิตภัณฑ์สุดท้าย"],a:0,e:"anabolism ใช้ ATP"}},
{t:"รูปแบบวิถี 4 แบบ",s:"11–12",star:"รูปแบบ met. ออกข้อ 16–24",pts:["Linear: glycolysis, serine จาก 3-PG","Branched","Cyclic: Krebs cycle (regeneration)","Spiral: FA synthesis, β-oxidation (ใช้เอนไซม์ชุดเดิมซ้ำ)"],q:{q:"β-oxidation จัดเป็นวิถีแบบใด",o:["Spiral","Linear","Cyclic","Branched"],a:0,e:"ชุดเอนไซม์เดิมใช้ซ้ำ"}},
{t:"ปฏิกิริยา 6 แบบ",s:"18–21",pts:["Oxidation–reduction · Ligation · Isomerization/rearrangement","Group transfer (phosphoryl, acyl) · Hydrolytic","Carbon bond cleavage ที่ไม่ใช่ hydrolysis/oxidation"],q:{q:"การย้ายหมู่ phosphoryl จาก ATP ไปยังสารอื่นจัดเป็นปฏิกิริยาใด",o:["Group transfer","Hydrolytic","Isomerization","Oxidation–reduction"],a:0,e:"phosphoryl transfer"}},
{t:"การควบคุม",s:"22–25",pts:["Rate limiting step · ขึ้นกับ substrate, coenzyme, enzyme","ปริมาณเอนไซม์ (induction/repression)","กิจกรรม (allosteric, feedback inhibition ที่จุดแรก/จุดแตกแขนง)","Covalent modification (kinase เติม P / phosphatase เอาออก)","ตำแหน่ง (compartmentation, multienzyme complex)"],q:{q:"Feedback inhibition มักเกิดที่ขั้นใด",o:["ขั้นแรกหรือจุดแตกแขนง","ขั้นสุดท้าย","ขั้นที่ผันกลับได้ง่าย","ทุกขั้นเท่ากัน"],a:0,e:"ยับยั้งตั้งแต่ต้นทาง"}},
{t:"ATP & ΔG",s:"26–29",pts:["ATP + H₂O → ADP + Pi : −7.3 kcal/mol","Glucose + Pi → G6P : +3.3 → coupled กับ ATP = −4.0","ΔG − : exergonic, Keq > 1 · ΔG + : endergonic, Keq < 1 · ΔG 0 : สมดุล"],q:{q:"ปฏิกิริยา exergonic มี ΔG เป็นอย่างไร",o:["ลบ","บวก","ศูนย์","ไม่แน่นอน"],a:0,e:"ปล่อยพลังงาน"}},
{t:"สร้าง ATP 3 แบบ ⭐",s:"31–34",star:"การสร้าง ATP เป็นแบบไหน",pts:["Substrate-level: PEP, 1,3-BPG, creatine phosphate","Oxidative: NADH, FADH₂ → ETC (mitochondria)","Photophosphorylation: แสง → ETC (chloroplast)"],q:{q:"การสร้าง ATP จาก creatine phosphate จัดเป็นแบบใด",o:["Substrate-level phosphorylation","Oxidative phosphorylation","Photophosphorylation","Chemiosmosis"],a:0,e:"สารพลังงานสูงให้ Pi โดยตรง"}}
]};
window.HLK={en:["autotroph","heterotroph","phototroph","chemotroph","catabolism","anabolism","linear","cyclic","spiral","branched","feedback inhibition","covalent modification","allosteric","rate limiting step","energy coupling","exergonic","endergonic","substrate-level phosphorylation","oxidative phosphorylation","photophosphorylation","electron carrier","coenzyme"],th:[]};
