/* บท 23 · Adrenal gland — แอนิเมชันบนสุดของแต่ละหัวข้อ Explore */
window.ANI={
/* 1 ─ 4 ชั้น */
zone:{mode:"tap",t:"ผ่า adrenal ดูทีละชั้น: Salt · Sugar · Sex",h:290,
hint:"แตะแต่ละชั้น จากนอกเข้าใน",
intro:"แตะแต่ละชั้นของต่อม (นอก → ใน) แล้วดูว่าสร้างอะไร",
els:[
 {id:"cap",k:"box",x:146,y:145,w:284,h:276,c:"gy"},
 {id:"gl",k:"box",x:146,y:149,w:252,h:236,c:"yl"},
 {id:"fa",k:"box",x:146,y:156,w:212,h:190,c:"or"},
 {id:"re",k:"box",x:146,y:162,w:166,h:136,c:"pu"},
 {id:"me",k:"box",x:146,y:170,w:112,h:70,c:"rd"},
 {id:"l1",k:"txt",x:146,y:18,l:"Capsule",fs:12,c:"gy"},
 {id:"l2",k:"txt",x:146,y:42,l:"Zona glomerulosa",fs:12.5,c:"yl"},
 {id:"l3",k:"txt",x:146,y:72,l:"Zona fasciculata",fs:12.5,c:"or"},
 {id:"l4",k:"txt",x:146,y:106,l:"Zona reticularis",fs:12.5,c:"pu"},
 {id:"l5",k:"txt",x:146,y:162,l:"Medulla",fs:13,c:"rd"},
 {id:"l6",k:"txt",x:146,y:182,l:"chromaffin cells",fs:11,c:"rd"},
 {id:"pr",k:"box",x:350,y:120,w:96,h:46,l:"แตะชั้น",s:"ทางซ้าย",c:"gy"},
 {id:"pc",k:"txt",x:350,y:170,l:"",fs:13,c:"gy"}
],
tap:{
 cap:{c:"<b>Capsule</b> = เปลือกหุ้มต่อม · ใต้ capsule คือ cortex ซึ่งกินพื้นที่ <b>80–90%</b>",s:{pr:{l:"Cortex",s:"80–90%",c:"gy"},pc:{l:""}}},
 gl:{c:"<b>Zona glomerulosa</b> (ชั้นนอกสุดของ cortex) → <b>aldosterone</b> = mineralocorticoid · มี <b>CYP11B2</b>",s:{pr:{l:"Aldosterone",s:"mineralocorticoid",c:"yl"},pc:{l:"Salt",c:"yl"}}},
 fa:{c:"<b>Zona fasciculata</b> (หนาที่สุด) → <b>cortisol</b> = glucocorticoid · มี <b>CYP11B1</b>",s:{pr:{l:"Cortisol",s:"glucocorticoid",c:"or"},pc:{l:"Sugar",c:"or"}}},
 re:{c:"<b>Zona reticularis</b> → <b>DHEA</b> (adrenal androgen) · สร้าง glucocorticoid ได้ด้วยแต่เด่นที่ <b>sex steroid</b>",s:{pr:{l:"DHEA",s:"androgen",c:"pu"},pc:{l:"Sex",c:"pu"}}},
 me:{c:"<b>Medulla</b> (10–20%) = <b>chromaffin cells</b> → <b>epinephrine 85%</b>, norepinephrine 15%",s:{pr:{l:"E · NE",s:"85 : 15",c:"rd"},pc:{l:"Fight or flight",c:"rd"}}}
}},

/* 2 ─ Catecholamines */
cat:{mode:"step",t:"สัญญาณ sympathetic เปิดคลังฉุกเฉิน",h:270,
els:[
 {id:"pg",k:"box",x:70,y:40,w:120,l:"Preganglionic",s:"sympathetic",c:"bl"},
 {id:"ach",k:"dot",x:120,y:62,r:9,l:"ACh",fs:7.5,c:"bl",o:0},
 {id:"ce",k:"cell",x:240,y:140,w:230,h:170,l:"Chromaffin cell",ly:-66,c:"rd"},
 {id:"n2",k:"box",x:142,y:110,w:40,h:26,l:"N2",fs:12,c:"bl"},
 {id:"ca",k:"box",x:142,y:176,w:40,h:26,l:"Ca²⁺",fs:11.5,c:"te"},
 {id:"na",k:"dot",x:110,y:110,r:8,l:"Na⁺",fs:7,c:"yl",o:0},
 {id:"cad",k:"dot",x:110,y:176,r:8,l:"Ca",fs:7.5,c:"te",o:0},
 {id:"v1",k:"dot",x:250,y:120,r:11,l:"E",c:"rd"},{id:"v2",k:"dot",x:290,y:150,r:11,l:"E",c:"rd"},
 {id:"v3",k:"dot",x:240,y:170,r:11,l:"E",c:"rd"},{id:"v4",k:"dot",x:300,y:110,r:11,l:"NE",fs:8,c:"or"},
 {id:"bv",k:"band",x:240,y:254,w:300,h:28,l:"Blood",ly:0,c:"rd"},
 {id:"mt",k:"txt",x:62,y:254,l:"",fs:12,c:"gy"},
 {id:"dp",k:"txt",x:240,y:206,l:"",fs:12.5,c:"rd"}
],
steps:[
 {c:"ตัวกระตุ้น: <b>hypoglycemia</b>, <b>hypovolemia</b>, <b>severe exercise</b>, <b>pain</b> → สั่งผ่าน sympathetic"},
 {c:"Preganglionic sympathetic neuron หลั่ง <b>ACh</b>",s:{pg:{hl:1},ach:{o:1}},q:[{ach:{x:140,y:88}}]},
 {c:"ACh จับ <b>N2 (nicotinic) receptor</b> → <b>Na⁺ เข้า</b> → depolarization",s:{pg:{hl:0},n2:{hl:1},na:{o:1}},q:[{ach:{o:0},na:{x:178}}]},
 {c:"Voltage-gated channel เปิด → <b>Ca²⁺ influx</b>",s:{n2:{hl:0},na:{o:0},ca:{hl:1},cad:{o:1}},q:[{cad:{x:178}}]},
 {c:"<b>Exocytosis</b> → epinephrine <b>85%</b> · norepinephrine <b>15%</b> เข้าเลือด แบบ unbound · <b>t½ 1–3 min</b>",s:{ca:{hl:0},cad:{o:0}},q:[{v1:{x:140,y:254},v2:{x:180,y:254},v3:{x:310,y:254},v4:{x:356,y:254}}]},
 {c:"ถูกทำลายด้วย <b>MAO</b> และ <b>COMT</b> → metabolite หลัก <b>VMA</b>, metanephrine · หลั่งเกิน = <b>pheochromocytoma</b> (hypertension)",s:{mt:{l:"MAO, COMT → VMA"}},q:[{v1:{o:.2},v2:{o:.2},v3:{o:.2},v4:{o:.2}}]},
 {c:"⚠ ปลาย sympathetic nerve หลั่ง <b>NE 100%</b> เพราะ <b>ไม่มี PNMT</b> · medulla มี PNMT จึงหลั่ง E เป็นหลัก",s:{ce:{hl:1},dp:{l:"มี PNMT: NE → E"}}}
]},

/* 3 ─ α/β receptors */
rec:{mode:"tap",t:"ปุ่ม 5 ปุ่มของ catecholamine",h:270,
hint:"แตะ receptor ทีละตัว",
intro:"E/NE ตัวเดียวกัน แต่ผลต่างกันตาม <b>receptor</b> · แตะ receptor แต่ละตัว",
els:[
 {id:"c",k:"dot",x:200,y:134,r:24,l:"E / NE",fs:10.5,c:"rd"},
 {id:"a1",k:"box",x:72,y:40,w:96,l:"α1",s:"IP₃, Ca²⁺",c:"rd"},
 {id:"a2",k:"box",x:328,y:40,w:96,l:"α2",s:"↓ cAMP",c:"pu"},
 {id:"b1",k:"box",x:60,y:134,w:96,l:"β1",s:"↑ cAMP",c:"or"},
 {id:"b2",k:"box",x:340,y:134,w:96,l:"β2",s:"↑ cAMP",c:"gr"},
 {id:"b3",k:"box",x:200,y:222,w:96,l:"β3",s:"↑ cAMP",c:"yl"},
 {id:"e1",k:"arr",x1:178,y1:120,x2:122,y2:56,c:"rd",o:.2},{id:"e2",k:"arr",x1:222,y1:120,x2:278,y2:56,c:"pu",o:.2},
 {id:"e3",k:"arr",x1:176,y1:134,x2:110,y2:134,c:"or",o:.2},{id:"e4",k:"arr",x1:224,y1:134,x2:290,y2:134,c:"gr",o:.2},
 {id:"e5",k:"arr",x1:200,y1:158,x2:200,y2:198,c:"yl",o:.2},
 {id:"fx",k:"txt",x:200,y:262,l:"",fs:13,c:"gy"}
],
tap:{
 a1:{c:"<b>α1</b> (IP₃, Ca²⁺, DAG) ที่ postsynaptic sympathetic → <b>vasoconstriction</b> · <b>mydriasis</b> · sphincter หดตัว",s:{e1:{o:1},fx:{l:"vasoconstriction · mydriasis",c:"rd"}}},
 a2:{c:"<b>α2</b> (↓cAMP) ที่ presynaptic และ <b>β cell ของ islet</b> → <b>↓ NE release</b>, <b>↓ insulin</b> · platelet aggregation",s:{e2:{o:1},fx:{l:"↓ insulin · ↓ NE release",c:"pu"}}},
 b1:{c:"<b>β1</b> ที่ heart และ kidney (JG cell) → <b>↑ HR, ↑ CO</b>, <b>↑ renin</b>",s:{e3:{o:1},fx:{l:"↑ HR · ↑ renin",c:"or"}}},
 b2:{c:"<b>β2</b> ที่ liver, vessel, bronchiole, uterus → <b>bronchodilation</b>, ↑ hepatic glucose, smooth muscle relax · K⁺ เข้า muscle · T4 → T3",s:{e4:{o:1},fx:{l:"bronchodilation · ↑ glucose",c:"gr"}}},
 b3:{c:"<b>β3</b> ที่ adipose และ liver → <b>lipolysis</b>",s:{e5:{o:1},fx:{l:"lipolysis",c:"yl"}}}
}},

/* 4 ─ Steroidogenesis */
ster:{mode:"step",t:"Cholesterol เดินได้ 3 ทาง ตามชั้นที่อยู่",h:300,
els:[
 {id:"ch",k:"box",x:200,y:22,w:120,l:"Cholesterol",c:"gy"},
 {id:"pn",k:"box",x:200,y:76,w:130,l:"Pregnenolone",c:"gy"},
 {id:"e0",k:"arr",x1:200,y1:38,x2:200,y2:60,c:"gy",l:"StAR · CYP11A1",lx:296,ly:49,fs:11},
 {id:"a1",k:"box",x:72,y:132,w:120,l:"Progesterone",c:"yl",o:.35},
 {id:"a2",k:"box",x:72,y:180,w:120,l:"DOC",c:"yl",o:.35},
 {id:"a3",k:"box",x:72,y:228,w:120,l:"Corticosterone",c:"yl",o:.35},
 {id:"a4",k:"box",x:72,y:276,w:120,l:"Aldosterone",c:"yl",o:.35},
 {id:"f1",k:"box",x:328,y:132,w:130,l:"17-OH pregnenolone",fs:12,c:"or",o:.35},
 {id:"f2",k:"box",x:328,y:180,w:130,l:"17-OH progesterone",fs:12,c:"or",o:.35},
 {id:"f3",k:"box",x:328,y:228,w:130,l:"11-Deoxycortisol",fs:12,c:"or",o:.35},
 {id:"f4",k:"box",x:328,y:276,w:130,l:"Cortisol",c:"or",o:.35},
 {id:"dh",k:"box",x:200,y:200,w:84,l:"DHEA",c:"pu",o:.35},
 {id:"ea",k:"txt",x:72,y:252,l:"",fs:11,c:"yl"},
 {id:"ef",k:"txt",x:328,y:252,l:"",fs:11,c:"or"},
 {id:"m",k:"dot",x:200,y:22,r:9,c:"te",o:0}
],
steps:[
 {c:"ทุก steroid ของ adrenal เริ่มจาก <b>cholesterol</b> (มาจาก LDL/HDL receptor หรือสร้างเองด้วย HMG-CoA reductase)"},
 {c:"<b>StAR</b> พา cholesterol เข้า mitochondria → <b>CYP11A1</b> (side chain cleavage) ได้ <b>pregnenolone</b>",s:{m:{o:1},ch:{hl:1}},q:[{m:{y:76},pn:{hl:1}}]},
 {c:"<b>Zona glomerulosa</b>: pregnenolone → progesterone (3β-HSD) → DOC → corticosterone → 18-OH corticosterone → <b>aldosterone</b> โดย <b>CYP11B2</b>",s:{ch:{hl:0},pn:{hl:0},m:{c:"yl"}},
  q:[{m:{x:72,y:132},a1:{o:1}},{m:{y:180},a2:{o:1}},{m:{y:228},a3:{o:1}},{m:{y:276},a4:{o:1,hl:1},ea:{l:"CYP11B2"}}]},
 {c:"<b>Zona fasciculata</b>: <b>CYP17</b> (17α-hydroxylase) → <b>3β-HSD</b> → <b>CYP21</b> (21-hydroxylase) → <b>cortisol</b> โดย <b>CYP11B1</b>",s:{a4:{hl:0},m:{x:200,y:76,c:"or"}},
  q:[{m:{x:328,y:132},f1:{o:1}},{m:{y:180},f2:{o:1}},{m:{y:228},f3:{o:1}},{m:{y:276},f4:{o:1,hl:1},ef:{l:"CYP11B1"}}]},
 {c:"<b>Zona reticularis</b>: CYP17 (17,20 desmolase) ตัดต่อ → <b>DHEA</b> → ขนส่งเป็น <b>DHEA-S</b> (SULT2A1) · 3β-HSD ต่ำในชั้นนี้",s:{f4:{hl:0},m:{x:328,y:132,c:"pu"}},q:[{m:{x:200,y:200},dh:{o:1,hl:1}}]},
 {c:"⚠ จำโครงคาร์บอน: C27 cholesterol → <b>C21</b> corticosteroid → <b>C19</b> androgen → <b>C18</b> estrogen",s:{dh:{hl:0},m:{o:0}}}
]},

/* 5 ─ Cortisol */
gc:{mode:"slide",t:"เลื่อนระดับ cortisol แล้วดูทั้งร่างกาย",h:260,
els:[
 {id:"gl",k:"box",x:96,y:30,w:172,h:42,l:"Glucose",s:"ปกติ",c:"gy"},
 {id:"bo",k:"box",x:300,y:30,w:172,h:42,l:"Bone",s:"ปกติ",c:"gy"},
 {id:"im",k:"box",x:96,y:90,w:172,h:42,l:"Immune · inflammation",s:"ปกติ",c:"gy"},
 {id:"st",k:"box",x:300,y:90,w:172,h:42,l:"Stomach",s:"ปกติ",c:"gy"},
 {id:"sk",k:"box",x:96,y:150,w:172,h:42,l:"Skin · collagen",s:"ปกติ",c:"gy"},
 {id:"ac",k:"box",x:300,y:150,w:172,h:42,l:"ACTH (feedback)",s:"ปกติ",c:"gy"},
 {id:"lk",k:"box",x:200,y:216,w:300,h:42,l:"รูปร่าง",s:"ปกติ",c:"gy"}
],
slide:{lab:"ระดับ cortisol (glucocorticoid)",min:0,max:2,step:1,val:1,ticks:["ขาด","ปกติ","เกิน / ใช้ยานาน"],
 f:v=>v===1?{}:v===0?{ac:{s:"สูง ↑ (ไม่มีเบรก)",c:"rd"},sk:{s:"pigmentation (ACTH ↑)",c:"or"},lk:{s:"Addison's: Na⁺ ↓ K⁺ ↑ hypotension",c:"bl"},gl:{s:"gluconeogenesis ↓",c:"bl"}}
   :{gl:{s:"gluconeogenesis ↑",c:"rd"},bo:{s:"formation ↓ resorption ↑",c:"rd"},im:{s:"กดภูมิ · ต้านอักเสบ",c:"rd"},st:{s:"acid ↑ mucus ↓",c:"rd"},
     sk:{s:"collagen ↓",c:"rd"},ac:{s:"ต่ำ ↓ (ถูกกด)",c:"bl"},lk:{s:"moon face · buffalo hump · truncal obesity",c:"rd"}},
 cap:v=>["<b>ขาด cortisol</b> (เช่น <b>Addison's</b> ขาดทั้ง gluco, mineralo, androgen) → ไม่มี feedback → <b>ACTH ↑</b>",
   "ปกติ: cortisol จับ <b>CBG (transcortin) 75–80%</b> · free 5–10% · t½ 60–90 min · ทำลายที่ liver",
   "<b>Cortisol เกิน</b> (Cushing's หรือใช้ยา) · ⚠ ใช้นาน <b>&gt; 3 wk</b> → HPA ถูกกดและ zona fasciculata <b>atrophy</b> → ต้อง <b>taper</b> ห้ามหยุดทันที"][v]}},

/* 6 ─ Aldosterone และ RAAS */
ald:{mode:"step",t:"RAAS: ความดันตก ไตกดสัญญาณเตือน",h:290,
els:[
 {id:"bp",k:"box",x:66,y:30,w:104,l:"BP ↓",s:"volume ↓",c:"bl"},
 {id:"jg",k:"box",x:200,y:30,w:110,l:"JG cells",s:"→ renin",c:"te"},
 {id:"ag",k:"box",x:334,y:30,w:110,l:"Angiotensinogen",fs:12,c:"gy"},
 {id:"a1",k:"box",x:334,y:100,w:110,l:"Ang I",c:"gy",o:.35},
 {id:"a2",k:"box",x:200,y:100,w:110,l:"Ang II",s:"ACE",c:"or",o:.35},
 {id:"zg",k:"box",x:66,y:100,w:112,l:"Glomerulosa",s:"→ aldosterone",c:"yl",o:.35},
 {id:"cd",k:"cell",x:200,y:212,w:300,h:110,l:"Collecting duct cell",ly:-40,c:"yl"},
 {id:"na",k:"dot",x:110,y:212,r:11,l:"Na⁺",fs:8,c:"bl",o:0},
 {id:"k",k:"dot",x:290,y:212,r:11,l:"K⁺",fs:8.5,c:"pu",o:0},
 {id:"t",k:"dot",x:66,y:30,r:7,c:"rd",o:0},
 {id:"hs",k:"txt",x:200,y:282,l:"",fs:12,c:"yl"}
],
steps:[
 {c:"ตัวกระตุ้น: <b>renal blood flow</b>, blood volume หรือ <b>BP ลดลง</b>"},
 {c:"<b>JG cells</b> ที่ไตหลั่ง <b>renin</b>",s:{bp:{hl:1},t:{o:1}},q:[{t:{x:200},jg:{hl:1}}]},
 {c:"Renin ตัด <b>angiotensinogen</b> → <b>Ang I</b>",s:{bp:{hl:0},jg:{hl:0}},q:[{t:{x:334},ag:{hl:1}},{t:{y:100},a1:{o:1}}]},
 {c:"<b>ACE</b> เปลี่ยน Ang I → <b>Ang II</b>",s:{ag:{hl:0}},q:[{t:{x:200},a2:{o:1,hl:1}}]},
 {c:"Ang II กระตุ้น <b>zona glomerulosa</b> → <b>aldosterone</b> (K⁺ สูง และ Na⁺ ต่ำ ก็กระตุ้นได้ · ANP, dopamine ยับยั้ง)",s:{a2:{hl:0}},q:[{t:{x:66},zg:{o:1,hl:1}}]},
 {c:"ที่ collecting duct: <b>ดูด Na⁺ กลับ</b> และ <b>ขับ K⁺</b> ออก → blood volume และ <b>BP ↑</b> (negative feedback)",s:{zg:{hl:0},t:{o:0},na:{o:1},k:{o:1},cd:{hl:1}},q:[{na:{y:150},k:{y:276}}]},
 {c:"⚠ Aldosterone <b>สูง</b> → hypokalemia, metabolic alkalosis · <b>ต่ำ</b> → hyperkalemia, acidosis · cortisol จับ MR ได้ แต่ <b>11β-HSD2</b> เปลี่ยนเป็น cortisone ก่อน",s:{cd:{hl:0},na:{o:0},k:{o:0},hs:{l:"11β-HSD2: cortisol → cortisone"}}}
]},

/* 7 ─ Androgen และ CYP11B1 deficiency */
and:{mode:"step",t:"ท่อตัน: ขาด CYP11B1 แล้วของไหลไปไหน",h:270,
els:[
 {id:"pit",k:"box",x:200,y:30,w:150,l:"Pituitary",s:"ACTH",c:"or"},
 {id:"pr",k:"box",x:200,y:110,w:150,l:"11-Deoxycortisol",c:"or"},
 {id:"co",k:"box",x:330,y:200,w:110,l:"Cortisol",c:"gy"},
 {id:"an",k:"box",x:70,y:200,w:110,l:"Androgen",c:"pu"},
 {id:"e1",k:"arr",x1:240,y1:130,x2:310,y2:180,c:"or",l:"CYP11B1",lx:300,ly:144},
 {id:"e2",k:"arr",x1:160,y1:130,x2:90,y2:180,c:"pu"},
 {id:"mk",k:"mark",x:276,y:156,o:0},
 {id:"fb",k:"arr",x1:330,y1:178,x2:276,y2:40,cv:[380,90],inh:1,w:2.6},

 {id:"vl",k:"txt",x:70,y:246,l:"",fs:12.5,c:"pu"}
],
steps:[
 {c:"ปกติ ACTH กระตุ้นการสร้าง cortisol และ <b>cortisol feedback</b> กด ACTH"},
 {c:"ถ้า <b>CYP11B1 บกพร่อง</b> → 11-deoxycortisol เปลี่ยนเป็น cortisol ไม่ได้",s:{mk:{o:1},e1:{o:.3}}},
 {c:"<b>Cortisol ↓</b> → feedback หาย",s:{co:{o:.4,s:"↓"},fb:{o:.15}}},
 {c:"<b>ACTH ↑</b> → กระตุ้นต่อมมากขึ้น · precursor สะสม",s:{pit:{hl:1,s:"ACTH ↑",c:"rd"},pr:{hl:1}}},
 {c:"สาร precursor ถูกเบี่ยงไปทาง <b>androgen ↑</b> (androgen ไม่ feedback ACTH) → <b>virilization</b>",s:{pit:{hl:0},pr:{hl:0},e2:{hl:1},an:{hl:1,s:"↑↑",c:"pu"},vl:{l:"virilization"}}},
 {c:"⚠ Adrenal androgen ปกติ = <b>50% ของ androgen ในผู้หญิง</b> · ขนส่งด้วย albumin, SHBG · หลั่งแบบ diurnal เหมือน ACTH",s:{an:{hl:0}}}
]}
};
