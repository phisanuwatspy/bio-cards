/* บท 24 · Pancreas & energy metabolism — แอนิเมชันบนสุดของแต่ละหัวข้อ Explore */
window.ANI={
/* 1 ─ Islet of Langerhans */
isl:{mode:"tap",t:"เกาะเล็ก ๆ กลางทะเลเอนไซม์",h:270,keep:true,
hint:"แตะ cell แต่ละชนิด",
intro:"Islet = ส่วน <b>endocrine</b> ที่ฝังอยู่ใน pancreas ส่วน <b>exocrine</b> · แตะ cell แต่ละชนิด",
els:[
 {id:"isl",k:"cell",x:160,y:140,w:250,h:230,l:"Islet of Langerhans",ly:-98,c:"bl"},
 {id:"b",k:"box",x:160,y:140,w:96,h:46,l:"β (B) cells",s:"กลาง",c:"gy"},
 {id:"a1",k:"box",x:62,y:140,w:40,h:30,l:"α",c:"gy"},{id:"a2",k:"box",x:258,y:140,w:40,h:30,l:"α",c:"gy"},
 {id:"a3",k:"box",x:160,y:62,w:40,h:30,l:"α",c:"gy"},{id:"a4",k:"box",x:160,y:220,w:40,h:30,l:"α",c:"gy"},
 {id:"d1",k:"box",x:100,y:94,w:40,h:30,l:"δ",c:"gy"},{id:"d2",k:"box",x:222,y:188,w:40,h:30,l:"δ",c:"gy"},
 {id:"pp",k:"box",x:222,y:94,w:40,h:30,l:"PP",c:"gy"},
 {id:"ac",k:"box",x:348,y:90,w:90,l:"Acinar cells",c:"gy"},
 {id:"du",k:"box",x:348,y:190,w:90,l:"Pancreatic duct",fs:12,c:"gy"}
],
tap:{
 b:{c:"<b>β (B) cell</b> → <b>insulin</b> (51 aa) · มากที่สุด <b>75%</b> · อยู่ <b>ตรงกลาง</b>",s:{b:{c:"bl",s:"insulin · 75%"}}},
 a1:{c:"<b>α (A) cell</b> → <b>glucagon</b> (29 aa) · <b>20%</b> · อยู่ <b>รอบนอก (peripheral)</b>",s:{a1:{c:"or"},a2:{c:"or"},a3:{c:"or"},a4:{c:"or"}}},
 a2:{c:"<b>α (A) cell</b> → <b>glucagon</b> · 20% · อยู่ <b>รอบนอก</b>",s:{a1:{c:"or"},a2:{c:"or"},a3:{c:"or"},a4:{c:"or"}}},
 a3:{c:"<b>α (A) cell</b> → <b>glucagon</b> · 20% · อยู่ <b>รอบนอก</b>",s:{a1:{c:"or"},a2:{c:"or"},a3:{c:"or"},a4:{c:"or"}}},
 a4:{c:"<b>α (A) cell</b> → <b>glucagon</b> · 20% · อยู่ <b>รอบนอก</b>",s:{a1:{c:"or"},a2:{c:"or"},a3:{c:"or"},a4:{c:"or"}}},
 d1:{c:"<b>δ (D) cell</b> → <b>somatostatin</b> (14 aa) · <b>5%</b> · อยู่ระหว่าง A กับ B · ยับยั้งเพื่อนบ้านแบบ <b>paracrine</b>",s:{d1:{c:"pu"},d2:{c:"pu"}}},
 d2:{c:"<b>δ (D) cell</b> → <b>somatostatin</b> · 5% · อยู่ระหว่าง A กับ B",s:{d1:{c:"pu"},d2:{c:"pu"}}},
 pp:{c:"<b>PP (F) cell</b> → <b>pancreatic polypeptide</b>",s:{pp:{c:"gr"}}},
 ac:{c:"<b>Acinar cells</b> = <b>exocrine</b> pancreas → หลั่ง<b>เอนไซม์ย่อยอาหาร</b>",s:{ac:{c:"yl"}}},
 du:{c:"เอนไซม์ exocrine ส่งออกทาง <b>pancreatic duct</b> · ส่วน hormone ของ islet เข้าเลือดโดยตรง · cell ใน islet คุยกันผ่าน <b>gap junction</b>",s:{du:{c:"yl"}}}
}},

/* 2 ─ Blood glucose */
glu:{mode:"slide",t:"เลื่อนเวลาหลังมื้ออาหาร: glucose มาจากไหน",h:250,
els:[
 {id:"bG",k:"bar",x:56,y:170,w:34,h:130,l:"GI absorption",c:"yl",v:.9},
 {id:"bY",k:"bar",x:156,y:170,w:34,h:130,l:"Glycogenolysis",c:"or",v:.2},
 {id:"bN",k:"bar",x:256,y:170,w:34,h:130,l:"Gluconeogenesis",c:"gr",v:.1},
 {id:"bl",k:"box",x:348,y:96,w:96,h:46,l:"Blood glucose",fs:12,s:"",c:"rd"},
 {id:"nt",k:"txt",x:200,y:226,l:"",fs:12.5,c:"gy"}
],
slide:{lab:"เวลาหลังอาหาร",min:0,max:3,step:1,val:0,ticks:["เพิ่งกิน","2–4 ชม.","อดข้ามคืน","อดนาน"],
 f:v=>({bG:{v:[.95,.35,.03,.03][v]},bY:{v:[.15,.4,.85,.25][v]},bN:{v:[.1,.2,.45,.9][v]},
   bl:{s:["8–10 mmol/L","กลับปกติ","4.5–5.2 mmol/L","คงอยู่ได้"][v]},
   nt:{l:["Fed state","ค่าปกติ 80–110 mg%","Fast state · ตับเป็นแหล่งหลัก","glycogen ตับหมด → สร้างใหม่"][v]}}),
 cap:v=>["<b>เพิ่งกิน</b>: glucose มาจาก <b>GI absorption</b> · ระดับขึ้นถึง ~8–10 mmol/L",
   "ภายใน <b>2–4 ชม.</b> ระดับกลับปกติ (80–110 mg%)",
   "<b>อดข้ามคืน</b>: <b>hepatic glucose output</b> จาก <b>glycogenolysis</b> เป็นหลัก (glycogen ตับ 60–125 g · glycogen กล้ามเนื้อใช้เองเท่านั้น)",
   "<b>อดนาน</b>: เน้น <b>gluconeogenesis</b> จาก amino acid, glycerol, lactate, pyruvate (ตับ 75–90%, ไต 10–25%) · ⚠ brain, RBC, liver ใช้ glucose <b>ไม่ต้องพึ่ง insulin</b>"][v]}},

/* 3 ─ การหลั่ง insulin */
ins:{mode:"step",t:"β cell = ตู้ขายของอัตโนมัติ: หยอด glucose ได้ insulin",h:270,
els:[
 {id:"bv",k:"band",x:200,y:20,w:390,h:28,l:"Blood",ly:0,c:"rd"},
 {id:"ce",k:"cell",x:200,y:160,w:390,h:190,l:"β cell",la:"start",ly:78,c:"bl"},
 {id:"gt",k:"box",x:70,y:70,w:60,h:26,l:"GLUT-2",fs:11.5,c:"te"},
 {id:"kc",k:"box",x:200,y:70,w:64,h:26,l:"K-ATP",fs:11.5,c:"pu"},
 {id:"cc",k:"box",x:330,y:70,w:64,h:26,l:"Ca²⁺ ch.",fs:11.5,c:"or"},
 {id:"g",k:"dot",x:70,y:20,r:10,l:"Glc",fs:8,c:"yl",o:0},
 {id:"atp",k:"txt",x:110,y:150,l:"ATP : ADP ↑",fs:13,c:"te",o:0},
 {id:"k",k:"dot",x:200,y:100,r:9,l:"K⁺",fs:8,c:"pu"},
 {id:"vm",k:"txt",x:200,y:200,l:"",fs:13,c:"pu"},
 {id:"ca",k:"dot",x:330,y:20,r:9,l:"Ca",fs:8,c:"or",o:0},
 {id:"v1",k:"dot",x:300,y:180,r:11,l:"Ins",fs:8,c:"bl"},{id:"v2",k:"dot",x:340,y:205,r:11,l:"Ins",fs:8,c:"bl"},{id:"v3",k:"dot",x:250,y:225,r:11,l:"Ins",fs:8,c:"bl"}
],
steps:[
 {c:"Blood glucose สูงหลังอาหาร → β cell รับรู้เองโดยตรง"},
 {c:"Glucose เข้า β cell ทาง <b>GLUT-2</b>",s:{g:{o:1},gt:{hl:1}},q:[{g:{y:120}}]},
 {c:"<b>Glycolysis</b> → <b>ATP : ADP ↑</b>",s:{gt:{hl:0},atp:{o:1}},q:[{g:{o:0,x:110,y:150}}]},
 {c:"ATP ไปปิด <b>ATP-sensitive K⁺ channel</b> → K⁺ ออกไม่ได้",s:{kc:{hl:1,c:"gy"},k:{c:"pu"}},q:[{k:{y:100,sc:1.2}}]},
 {c:"K⁺ ค้างใน cell → <b>β cell depolarization</b>",s:{kc:{hl:0},vm:{l:"membrane depolarize ⚡"},ce:{hl:1}}},
 {c:"<b>Voltage-gated Ca²⁺ channel</b> เปิด → <b>Ca²⁺ เข้า</b>",s:{ce:{hl:0},cc:{hl:1},ca:{o:1}},q:[{ca:{y:120}}]},
 {c:"Ca²⁺ กระตุ้น <b>exocytosis</b> ของ insulin ออกสู่เลือด",s:{cc:{hl:0}},q:[{v1:{x:250,y:20},v2:{x:290,y:20},v3:{x:160,y:20},ca:{o:0}}]},
 {c:"⚠ <b>Biphasic</b>: phase I เร็ว (insulin ที่เก็บใน vesicle) · phase II ช้า (สร้างใหม่) · <b>DM ไม่มี phase I</b> · C-peptide ออกมา 1:1 กับ insulin · t½ 5 min",s:{vm:{l:"Phase I · Phase II"}}}
]},

/* 4 ─ Incretin */
inc:{mode:"step",t:"ลำไส้ส่งข่าวล่วงหน้า: กินแล้วนะ เตรียม insulin",h:280,
els:[
 {id:"gu",k:"box",x:70,y:40,w:110,l:"Gut",s:"หลังอาหาร",c:"yl"},
 {id:"bc",k:"cell",x:300,y:78,w:180,h:130,l:"β cell",ly:-50,c:"bl"},
 {id:"rc",k:"box",x:226,y:78,w:40,h:24,l:"R",fs:11.5,c:"te"},
 {id:"cp",k:"box",x:318,y:66,w:104,h:26,l:"Gs → cAMP → PKA",fs:11,c:"te",o:0},
 {id:"in",k:"txt",x:318,y:110,l:"",fs:12.5,c:"bl"},
 {id:"al",k:"box",x:300,y:180,w:130,l:"α cell",s:"glucagon",c:"or"},
 {id:"st",k:"box",x:80,y:150,w:130,l:"Stomach",s:"emptying",c:"gy"},
 {id:"br",k:"box",x:80,y:220,w:130,l:"Brain",s:"satiety",c:"gy"},
 {id:"dp",k:"box",x:300,y:252,w:100,h:28,l:"DPP-4",fs:12,c:"rd",o:.3},
 {id:"i1",k:"dot",x:70,y:40,r:11,l:"GLP-1",fs:7,c:"gr",o:0},
 {id:"i2",k:"dot",x:70,y:40,r:11,l:"GIP",fs:8,c:"gr",o:0},
 {id:"i3",k:"dot",x:70,y:40,r:11,l:"GLP-1",fs:7,c:"gr",o:0}
],
steps:[
 {c:"<b>Incretin</b> = hormone จากลำไส้ (<b>GLP-1</b>, <b>GIP</b>) หลั่งเมื่อมีอาหาร"},
 {c:"อาหารถึงลำไส้ → หลั่ง GLP-1, GIP เข้าเลือด",s:{gu:{hl:1},i1:{o:1},i2:{o:1},i3:{o:1}},q:[{i1:{x:150,y:60},i2:{x:150,y:90},i3:{x:150,y:120}}]},
 {c:"จับ receptor บน β cell → <b>Gs → cAMP → PKA</b> → ยับยั้ง K channel",s:{gu:{hl:0}},q:[{i1:{x:204,y:78},rc:{hl:1}},{cp:{o:1}}]},
 {c:"<b>↑ Insulin exocytosis</b> แบบ <b>glucose-dependent</b> (หลั่งเพิ่มเมื่อ glucose สูงเท่านั้น)",s:{rc:{hl:0},bc:{hl:1},in:{l:"insulin ↑"}}},
 {c:"ผลอื่น: <b>↓ glucagon</b> · <b>gastric emptying ช้าลง</b> · <b>↑ satiety</b> (อิ่มนาน)",s:{bc:{hl:0}},q:[{i2:{x:240,y:180},al:{hl:1,s:"glucagon ↓"}},{i3:{x:160,y:150},st:{hl:1,s:"emptying ช้าลง"},br:{hl:1,s:"satiety ↑"}}]},
 {c:"⚠ GLP-1, GIP มี <b>t½ สั้น</b> เพราะ <b>DPP-4</b> ทำลาย · glucose ทางปากจึงกระตุ้น insulin ได้มากกว่าให้ทางหลอดเลือดดำ (<b>incretin effect</b>)",s:{al:{hl:0},st:{hl:0},br:{hl:0},dp:{o:1,hl:1}},q:[{i2:{x:300,y:252,o:0},i3:{x:300,y:252,o:0}}]}
]},

/* 5 ─ Insulin actions */
act:{mode:"tap",t:"Insulin = กุญแจเปิดประตูให้ glucose",h:260,
hint:"แตะอวัยวะเป้าหมายรอบ insulin",
intro:"Insulin คือ hormone <b>ช่วงกินอิ่ม (fed)</b> สั่งให้ <b>เก็บ</b> · แตะอวัยวะแต่ละที่",
els:[
 {id:"i",k:"dot",x:200,y:126,r:26,l:"Insulin",fs:11,c:"bl"},
 {id:"lv",k:"box",x:70,y:46,w:118,l:"Liver",s:"GLUT2",c:"rd"},
 {id:"mu",k:"box",x:330,y:46,w:118,l:"Skeletal muscle",s:"GLUT4",c:"bl"},
 {id:"ad",k:"box",x:70,y:206,w:118,l:"Adipocyte",s:"GLUT4",c:"yl"},
 {id:"ir",k:"box",x:330,y:206,w:118,l:"Insulin resistance",fs:12,c:"gy"},
 {id:"e1",k:"arr",x1:178,y1:112,x2:130,y2:62,c:"rd",o:.2},{id:"e2",k:"arr",x1:222,y1:112,x2:270,y2:62,c:"bl",o:.2},
 {id:"e3",k:"arr",x1:178,y1:140,x2:130,y2:190,c:"yl",o:.2},{id:"e4",k:"arr",x1:222,y1:140,x2:270,y2:190,c:"gy",o:.2,dash:1}
],
tap:{
 lv:{c:"<b>Liver</b> (GLUT2 · glucokinase): ↑ <b>glycogen synthesis</b>, glycolysis, lipogenesis · ↓ glycogenolysis, <b>gluconeogenesis</b>, proteolysis → <b>↓ hepatic glucose output</b>",s:{e1:{o:1},lv:{hl:1}}},
 mu:{c:"<b>Skeletal muscle</b> (GLUT4 · hexokinase): insulin <b>เพิ่ม glucose uptake</b> → ↑ glucose utilization · preserve muscle mass · ปล่อย glucose เข้าเลือดไม่ได้",s:{e2:{o:1},mu:{hl:1}}},
 ad:{c:"<b>Adipocyte</b>: ↑ GLUT4, ↑ <b>triglyceride synthesis</b>, ↑ lipoprotein lipase · ↓ <b>hormone-sensitive lipase</b> (หยุดสลายไขมัน)",s:{e3:{o:1},ad:{hl:1}}},
 ir:{c:"<b>Insulin resistance</b>: คนอ้วนมี insulin สูงแต่ glucose ยังปกติ · เกิดจาก <b>down-regulation ของ insulin receptor</b> → นำไปสู่ <b>DM type 2</b>",s:{e4:{o:1},ir:{hl:1,c:"rd"}}}
}},

/* 6 ─ Glucagon และ fed vs fast */
gcg:{mode:"slide",t:"ธนาคารน้ำตาล: เลื่อนจากอิ่มไปหิว",h:260,
els:[
 {id:"bI",k:"bar",x:32,y:150,w:26,h:110,l:"Insulin",c:"bl",v:.9},
 {id:"bG",k:"bar",x:104,y:150,w:26,h:110,l:"Glucagon",c:"or",v:.2},
 {id:"rt",k:"txt",x:68,y:190,l:"I/G 20/1",fs:12.5,c:"bl"},
 {id:"lv",k:"box",x:250,y:46,w:200,h:46,l:"Liver",s:"เก็บ glycogen · สร้าง TG",c:"rd"},
 {id:"ad",k:"box",x:250,y:120,w:200,h:46,l:"Adipose",s:"สร้าง TG",c:"yl"},
 {id:"bl",k:"band",x:250,y:196,w:240,h:30,l:"Blood glucose",ly:0,c:"rd"},
 {id:"a1",k:"arr",x1:250,y1:180,x2:250,y2:72,c:"bl",w:3,l:"เก็บ",lx:290,ly:150},
 {id:"a2",k:"arr",x1:200,y1:70,x2:200,y2:180,c:"or",w:3,o:0,l:"ปล่อย",lx:160,ly:150},
 {id:"kt",k:"txt",x:250,y:242,l:"",fs:12.5,c:"or"}
],
slide:{lab:"สภาวะ",min:0,max:2,step:1,val:0,ticks:["Fed (อิ่ม)","ระหว่างมื้อ","Fast (อด)"],
 f:v=>({bI:{v:[.92,.5,.15][v]},bG:{v:[.15,.45,.9][v]},rt:{l:["I/G 20/1","สมดุล","I/G 1/3"][v],c:["bl","gy","or"][v]},
   lv:{s:["เก็บ glycogen · สร้าง TG","เริ่มปล่อย glucose","glycogenolysis · gluconeogenesis · ketone"][v]},
   ad:{s:["สร้าง TG","",  "lipolysis → FFA"][v]},a1:{o:[1,.4,0][v]},a2:{o:[0,.4,1][v]},kt:{l:["","","fat oxidation ↑ → ketone body"][v]}}),
 cap:v=>["<b>Fed</b>: insulin เด่น (I/G <b>20/1</b>) → เก็บ glucose เป็น glycogen และ TG",
   "ระหว่างมื้อ: insulin ลด glucagon เพิ่ม",
   "<b>Fast</b>: glucagon เด่น (I/G <b>1/3</b>) → ตับปล่อย glucose (glycogenolysis, gluconeogenesis) · fat oxidation → <b>ketone</b> · ⚠ hormone ที่เพิ่ม glucose: glucagon, E, GH, cortisol · ลด glucose มีแค่ <b>insulin</b>"][v]}},

/* 7 ─ DM */
dm:{mode:"step",t:"ขาด insulin: น้ำตาลล้นแต่ประตูล็อก",h:280,
els:[
 {id:"bl",k:"cell",x:200,y:60,w:380,h:90,l:"Blood",ly:-30,c:"rd"},
 ...[0,1,2,3,4,5].map(i=>({id:"g"+i,k:"dot",x:60+i*56,y:70,r:8,c:"yl",o:i<2?1:0})),
 {id:"mu",k:"box",x:80,y:150,w:120,l:"Muscle · adipose",fs:12,s:"GLUT4",c:"gy"},
 {id:"lk",k:"txt",x:80,y:122,l:"",fs:12.5,c:"rd"},
 {id:"lv",k:"box",x:320,y:150,w:120,l:"Liver",s:"",c:"gy"},
 {id:"kd",k:"box",x:200,y:220,w:150,l:"Kidney",s:"",c:"gy"},
 {id:"ur",k:"dot",x:200,y:220,r:8,c:"yl",o:0},
 {id:"sy",k:"txt",x:200,y:266,l:"",fs:13,c:"rd"}
],
steps:[
 {c:"ปกติ insulin เปิดประตู (GLUT4) ให้ glucose เข้า muscle และ adipose"},
 {c:"<b>ขาด insulin</b> (type I: <b>loss of β-cells</b> · type II: insulin ลดหรือ <b>resistance</b>) → ประตูล็อก <b>glucose uptake ↓</b>",s:{mu:{hl:1,c:"rd"},lk:{l:"ประตูล็อก"}}},
 {c:"ตับยัง <b>gluconeogenesis ↑</b> และ glycogenolysis → glucose ใน blood <b>ล้น</b> (hyperglycemia)",s:{mu:{hl:0},lv:{hl:1,s:"gluconeogenesis ↑",c:"or"},g2:{o:1},g3:{o:1},g4:{o:1},g5:{o:1}}},
 {c:"Glucose เกินที่ไตดูดกลับได้ → <b>glycosuria</b> ดึงน้ำตาม → <b>polyuria</b> → <b>polydipsia</b>",s:{lv:{hl:0},kd:{hl:1,s:"glycosuria",c:"yl"},ur:{o:1}},q:[{ur:{y:252}},{sy:{l:"Polyuria · Polydipsia · Polyphagia"}}]},
 {c:"เซลล์อด glucose → ↑ <b>lipolysis</b>, ↑ <b>proteolysis</b>, ตับ ↑ <b>ketogenesis</b>",s:{kd:{hl:0},ur:{o:0},mu:{s:"lipolysis ↑ · proteolysis ↑"},lv:{s:"ketogenesis ↑"}}},
 {c:"ระยะยาว: <b>microvascular</b> (retinopathy, nephropathy, neuropathy) · <b>macrovascular</b> (CAD, stroke)",s:{sy:{l:"Micro · Macro complication"}}},
 {c:"⚠ ตรงข้าม: <b>hypoglycemia</b> → CNS ขาด glucose (ตาพร่า confusion) + epinephrine (ซีด เหงื่อออก) · สไลด์ระบุ &lt; 3.0 mM หรือ 80 mg/dl · <b>ข้อมูลเสริม</b>: 3.0 mM ≈ 54 mg/dL",s:{sy:{l:"Hypoglycemia: CNS + epinephrine",c:"bl"}}}
]}
};
