/* บท 20 · Endocrine Intro — แอนิเมชันบนสุดของแต่ละหัวข้อ Explore (ข้อมูลจากสไลด์ของบทนี้) */
window.ANI={
/* 1 ─ Nervous vs Endocrine */
ne:{mode:"step",t:"ส่งข่าว 2 แบบ: โทรศัพท์ vs จดหมาย",h:270,
els:[
 {id:"t1",k:"txt",x:12,y:18,a:"start",l:"Nervous system",c:"bl"},
 {id:"n1",k:"box",x:62,y:60,w:84,l:"Nerve cell",c:"bl"},
 {id:"ax",k:"line",x1:106,y1:60,x2:284,y2:60,c:"bl",w:3},
 {id:"tc1",k:"box",x:352,y:60,w:84,l:"Target cell",c:"gy"},
 {id:"ap",k:"dot",x:110,y:60,r:9,l:"AP",c:"yl",o:0},
 {id:"nt1",k:"dot",x:292,y:52,r:4,c:"bl",o:0},{id:"nt2",k:"dot",x:290,y:64,r:4,c:"bl",o:0},{id:"nt3",k:"dot",x:288,y:58,r:4,c:"bl",o:0},
 {id:"tm1",k:"txt",x:352,y:94,l:"⏱ วินาที",c:"bl",o:0},
 {id:"t2",k:"txt",x:12,y:128,a:"start",l:"Endocrine system",c:"rd"},
 {id:"gl",k:"box",x:68,y:178,w:84,s:"ductless",l:"Endocrine gland",c:"rd"},
 {id:"bv",k:"band",x:262,y:178,w:250,h:30,l:"Blood circulation",ly:0,c:"rd"},
 {id:"cA",k:"box",x:174,y:238,w:80,l:"Cell",s:"ไม่มี receptor",c:"gy"},
 {id:"cB",k:"box",x:261,y:238,w:80,l:"Target cell",s:"มี receptor",c:"gy"},
 {id:"cC",k:"box",x:348,y:238,w:80,l:"Target cell",s:"มี receptor",c:"gy"},
 {id:"h1",k:"dot",x:62,y:178,r:6,c:"rd",o:0},{id:"h2",k:"dot",x:62,y:178,r:6,c:"rd",o:0},{id:"h3",k:"dot",x:62,y:178,r:6,c:"rd",o:0},
 {id:"tm2",k:"txt",x:62,y:222,l:"⏱ นาที–ชม.",c:"rd",o:0}
],
steps:[
 {c:"สองระบบทำงานเพื่อ <b>homeostasis</b> เหมือนกัน และใช้ <b>สารเคมี</b> ส่งสัญญาณทั้งคู่ แต่ส่งคนละทาง"},
 {c:"<b>Nerve impulse (AP)</b> วิ่งไปตาม <b>axon</b> เหมือนโทรศัพท์สายตรง เร็วมาก",s:{n1:{hl:1},ap:{o:1}},q:[{ap:{x:282}}]},
 {c:"ปลาย axon ปล่อย <b>neurotransmitter</b> ให้ target cell ตัวเดียว = <b>specific message</b> ผลเกิดใน <b>วินาที</b>",s:{n1:{hl:0},ap:{o:0},nt1:{o:1,x:300},nt2:{o:1,x:298},nt3:{o:1,x:302},tc1:{hl:1,c:"bl"},tm1:{o:1}}},
 {c:"<b>Endocrine gland</b> ไม่มีท่อ (ductless) จึงหลั่ง <b>hormone</b> เข้า <b>เลือด</b> โดยตรง",s:{tc1:{hl:0},gl:{hl:1},h1:{o:1},h2:{o:1},h3:{o:1}},q:[{h1:{x:150},h2:{x:162},h3:{x:174}}]},
 {c:"Hormone ลอยไปกับ <b>blood circulation</b> ถึง target organ ที่อยู่ <b>ไกล</b> · ช้ากว่าระบบประสาท",s:{gl:{hl:0}},dt:900,q:[{h1:{x:174},h2:{x:261},h3:{x:348}}]},
 {c:"เฉพาะ cell ที่มี <b>receptor</b> เท่านั้นที่ตอบสนอง · ผล <b>ช้าแต่อยู่นาน</b> (นาที–ชั่วโมง)",s:{h2:{y:216},h3:{y:216},cB:{hl:1,c:"rd"},cC:{hl:1,c:"rd"},cA:{o:.55},tm2:{o:1}}}
]},

/* 2 ─ ต่อมไร้ท่อและการจัดกลุ่ม */
gl:{mode:"tap",t:"ต่อมไหนอยู่กลุ่มไหน",h:300,keep:true,
hint:"แตะชื่อต่อมทีละอัน สีจะบอกกลุ่ม: ฟ้า = simple · ส้ม = compound · เขียว = diffuse",
intro:"แตะชื่อต่อม แล้วดูว่าเป็น <b>simple</b>, <b>compound</b> หรือ <b>diffuse</b> และจำเป็นต่อชีวิต (essential) ไหม",
els:[
 {id:"hd",k:"cell",x:200,y:58,w:86,h:92,c:"gy"},
 {id:"bd",k:"cell",x:200,y:196,w:120,h:170,c:"gy"},
 {id:"hy",k:"box",x:64,y:26,w:96,l:"Hypothalamus",c:"gy"},
 {id:"pi",k:"box",x:64,y:66,w:96,l:"Pituitary",c:"gy"},
 {id:"pn",k:"box",x:336,y:26,w:96,l:"Pineal",c:"gy"},
 {id:"th",k:"box",x:64,y:112,w:96,l:"Thyroid",c:"gy"},
 {id:"pt",k:"box",x:336,y:112,w:96,l:"Parathyroid",c:"gy"},
 {id:"ty",k:"box",x:64,y:152,w:96,l:"Thymus",c:"gy"},
 {id:"at",k:"box",x:336,y:152,w:96,l:"Atrium (heart)",c:"gy"},
 {id:"ad",k:"box",x:64,y:192,w:96,l:"Adrenal",c:"gy"},
 {id:"is",k:"box",x:336,y:192,w:96,l:"Pancreatic islets",c:"gy"},
 {id:"kd",k:"box",x:64,y:232,w:96,l:"Kidney",c:"gy"},
 {id:"gi",k:"box",x:336,y:232,w:96,l:"GI endocrine cells",c:"gy"},
 {id:"gn",k:"box",x:64,y:272,w:96,l:"Gonad",c:"gy"},
 {id:"pl",k:"box",x:336,y:272,w:96,l:"Placenta",c:"gy"},
 {id:"dHy",k:"dot",x:194,y:52,r:5,c:"gy"},{id:"dPi",k:"dot",x:200,y:70,r:5,c:"gy"},{id:"dPn",k:"dot",x:212,y:44,r:5,c:"gy"},
 {id:"dTh",k:"dot",x:200,y:118,r:6,c:"gy"},{id:"dTy",k:"dot",x:200,y:140,r:5,c:"gy"},{id:"dAt",k:"dot",x:214,y:160,r:5,c:"gy"},
 {id:"dAd",k:"dot",x:178,y:196,r:5,c:"gy"},{id:"dIs",k:"dot",x:214,y:204,r:5,c:"gy"},{id:"dKd",k:"dot",x:178,y:214,r:5,c:"gy"},
 {id:"dGi",k:"dot",x:200,y:232,r:5,c:"gy"},{id:"dGn",k:"dot",x:200,y:268,r:5,c:"gy"}
],
tap:{
 hy:{c:"<b>Hypothalamus</b> · <b>Simple gland</b> (เป็น endocrine organ ทั้งก้อน) · สั่งการ pituitary",s:{hy:{c:"bl"},dHy:{c:"bl",hl:1}}},
 pi:{c:"<b>Pituitary</b> · <b>Simple gland</b> · จัดเป็น <b>non-essential</b>",s:{pi:{c:"bl"},dPi:{c:"bl",hl:1}}},
 pn:{c:"<b>Pineal gland</b> · <b>Simple gland</b> · <b>non-essential</b>",s:{pn:{c:"bl"},dPn:{c:"bl",hl:1}}},
 th:{c:"<b>Thyroid</b> · <b>Simple gland</b> · <b>non-essential</b>",s:{th:{c:"bl"},dTh:{c:"bl",hl:1}}},
 pt:{c:"<b>Parathyroid</b> · <b>Simple gland</b> · <b>essential</b> เพราะคุม calcium homeostasis",s:{pt:{c:"bl"},dTh:{c:"bl",hl:1}}},
 ty:{c:"<b>Thymus</b> · <b>Simple gland</b>",s:{ty:{c:"bl"},dTy:{c:"bl",hl:1}}},
 ad:{c:"<b>Adrenal</b> · <b>Simple gland</b> · <b>zona glomerulosa</b> (aldosterone) เป็น essential แต่ <b>adrenal medulla</b> เป็น non-essential",s:{ad:{c:"bl"},dAd:{c:"bl",hl:1}}},
 is:{c:"<b>Pancreatic islets</b> · <b>Compound gland</b> (อยู่ในอวัยวะอื่น) · <b>essential</b> เพราะ insulin ลดน้ำตาลในเลือด",s:{is:{c:"or"},dIs:{c:"or",hl:1}}},
 gn:{c:"<b>Gonad</b> · <b>Compound gland</b>",s:{gn:{c:"or"},dGn:{c:"or",hl:1}}},
 pl:{c:"<b>Placenta</b> · <b>Compound gland</b>",s:{pl:{c:"or"}}},
 kd:{c:"<b>Kidney</b> · สไลด์ใส่ไว้ทั้ง <b>compound</b> และ <b>diffuse</b>",s:{kd:{c:"or"},dKd:{c:"or",hl:1}}},
 gi:{c:"<b>GI endocrine cells</b> · <b>Diffuse endocrine cells</b> (เซลล์กระจายอยู่ในเนื้อเยื่อ) · liver ก็อยู่กลุ่มนี้",s:{gi:{c:"gr"},dGi:{c:"gr",hl:1}}},
 at:{c:"<b>Atrium (heart)</b> · <b>Diffuse endocrine cells</b>",s:{at:{c:"gr"},dAt:{c:"gr",hl:1}}}
}},

/* 3 ─ ชนิดของ hormone: สร้าง catecholamine */
ty:{mode:"step",t:"Tyrosine เดินผ่าน 4 เอนไซม์",h:320,
els:[
 {id:"s0",k:"box",x:110,y:34,w:96,l:"Tyrosine",c:"gy"},
 {id:"s1",k:"box",x:110,y:100,w:96,l:"L-DOPA",c:"gy",o:.35},
 {id:"s2",k:"box",x:110,y:166,w:96,l:"Dopamine",c:"gy",o:.35},
 {id:"s3",k:"box",x:110,y:232,w:96,l:"Norepinephrine",c:"gy",o:.35},
 {id:"s4",k:"box",x:110,y:298,w:96,l:"Epinephrine",c:"gy",o:.35},
 {id:"a1",k:"arr",x1:110,y1:52,x2:110,y2:82,c:"gy"},{id:"a2",k:"arr",x1:110,y1:118,x2:110,y2:148,c:"gy"},
 {id:"a3",k:"arr",x1:110,y1:184,x2:110,y2:214,c:"gy"},{id:"a4",k:"arr",x1:110,y1:250,x2:110,y2:280,c:"gy"},
 {id:"e1",k:"box",x:280,y:67,w:150,l:"Tyrosine hydroxylase",c:"te",o:.3},
 {id:"e2",k:"box",x:280,y:133,w:150,l:"AADC",c:"te",o:.3},
 {id:"e3",k:"box",x:280,y:199,w:150,l:"Dopamine β-hydroxylase",c:"te",o:.3},
 {id:"e4",k:"box",x:280,y:265,w:150,l:"PNMT",c:"te",o:.3},
 {id:"m",k:"dot",x:110,y:34,r:10,c:"or",o:0}
],
steps:[
 {c:"<b>Catecholamine</b> เป็น hormone กลุ่ม <b>amine</b> สร้างจากกรดอะมิโน <b>tyrosine</b>"},
 {c:"<b>Tyrosine hydroxylase</b> เปลี่ยน tyrosine เป็น <b>L-DOPA</b>",s:{m:{o:1},e1:{o:1,hl:1},s0:{c:"or"}},q:[{m:{y:100}},{s1:{o:1,c:"or"}}]},
 {c:"<b>AADC</b> เปลี่ยน L-DOPA เป็น <b>dopamine</b>",s:{e1:{hl:0},e2:{o:1,hl:1}},q:[{m:{y:166}},{s2:{o:1,c:"or"}}]},
 {c:"<b>Dopamine β-hydroxylase</b> เปลี่ยน dopamine เป็น <b>norepinephrine</b>",s:{e2:{hl:0},e3:{o:1,hl:1}},q:[{m:{y:232}},{s3:{o:1,c:"or"}}]},
 {c:"<b>PNMT</b> เติม methyl ได้ <b>epinephrine</b> · ตัวนี้อยู่ใน adrenal medulla (บท 23)",s:{e3:{hl:0},e4:{o:1,hl:1}},q:[{m:{y:298}},{s4:{o:1,c:"or",hl:1}}]},
 {c:"⚠ Tyrosine ยังเป็นสารตั้งต้นของ <b>thyroid hormone</b> (T3, T4) ด้วย · ส่วน <b>melatonin</b> มาจาก <b>tryptophan</b>",s:{e4:{hl:0},s4:{hl:0},m:{o:0},s0:{hl:1}}}
]},

/* 4 ─ เก็บ หลั่ง ขนส่ง */
tr:{mode:"step",t:"Peptide vs Steroid: เก็บ หลั่ง เดินทาง",h:290,
els:[
 {id:"pc",k:"cell",x:105,y:92,w:180,h:120,l:"Peptide cell (ADH)",c:"bl"},
 {id:"sc",k:"cell",x:298,y:92,w:180,h:120,l:"Steroid cell (cortisol)",c:"yl"},
 {id:"v1",k:"dot",x:80,y:88,r:9,c:"bl",l:"G"},{id:"v2",k:"dot",x:108,y:102,r:9,c:"bl",l:"G"},{id:"v3",k:"dot",x:134,y:86,r:9,c:"bl",l:"G"},
 {id:"ch",k:"dot",x:298,y:98,r:9,c:"gy",l:"Ch"},
 {id:"bv",k:"band",x:200,y:216,w:392,h:46,l:"Blood",ly:-14,c:"rd"},
 {id:"cr",k:"box",x:330,y:226,w:60,h:22,l:"carrier",fs:11,c:"yl",o:0},
 {id:"p1",k:"dot",x:108,y:150,r:6,c:"bl",o:0},{id:"p2",k:"dot",x:108,y:150,r:6,c:"bl",o:0},{id:"p3",k:"dot",x:108,y:150,r:6,c:"bl",o:0},
 {id:"pz",k:"txt",x:108,y:264,l:"free · t½ สั้น",c:"bl",o:0},
 {id:"sz",k:"txt",x:300,y:264,l:"bound · t½ ยาว",c:"yl",o:0},
 {id:"x1",k:"mark",x:80,y:226,o:0}
],
steps:[
 {c:"ความ <b>ละลายน้ำ</b> หรือ <b>ละลายไขมัน</b> ของ hormone กำหนดว่าจะเก็บ หลั่ง และเดินทางในเลือดแบบไหน"},
 {c:"<b>Peptide</b> สร้างที่ ER และ Golgi แล้ว <b>เก็บใน granules</b> (G) รอสัญญาณ",s:{v1:{hl:1},v2:{hl:1},v3:{hl:1}}},
 {c:"พอมีสัญญาณก็หลั่งด้วย <b>exocytosis</b> แล้วลอย <b>อิสระ (free)</b> ในเลือด",s:{v1:{hl:0,y:138},v2:{hl:0,y:140},v3:{hl:0,y:138}},q:[{v1:{o:0},v2:{o:0},v3:{o:0},p1:{o:1},p2:{o:1},p3:{o:1}},{p1:{x:60,y:222},p2:{x:100,y:230},p3:{x:140,y:220},pz:{o:1}}]},
 {c:"Peptide มี <b>t½ สั้น</b> เพราะถูก <b>peptidase</b> ทำลายเร็ว",s:{x1:{o:1}},q:[{p1:{o:.15,sc:.6},p2:{o:.15,sc:.6},p3:{o:.25,sc:.6}}]},
 {c:"<b>Steroid</b> สร้างจาก <b>cholesterol</b> แล้ว <b>หลั่งทันที ไม่เก็บ</b>",s:{x1:{o:0},ch:{hl:1}},q:[{ch:{l:"Cor",c:"yl"}}]},
 {c:"Steroid ละลายไขมัน จึง <b>diffuse</b> ผ่าน membrane ออกมาได้เอง",s:{ch:{hl:0}},q:[{ch:{y:150}},{ch:{y:206,x:300}}]},
 {c:"ในเลือดต้อง <b>เกาะ carrier protein</b> (bound) เหมือนคนว่ายน้ำไม่เป็นเกาะห่วงยาง จึงอยู่ได้นาน = <b>t½ ยาว</b>",s:{cr:{o:1,hl:1}},q:[{ch:{x:330,y:212},sz:{o:1}}]},
 {c:"⚠ <b>Thyroid hormone</b> เป็น amine แต่ทำตัวแบบ steroid: เกาะ carrier (bound) · diffusion · nuclear receptor",s:{cr:{hl:0},sc:{hl:1}}}
]},

/* 5 ─ Feedback */
fb:{mode:"slide",t:"เลื่อนระดับ T3/T4 แล้วดู negative feedback",h:290,
els:[
 {id:"hy",k:"box",x:200,y:30,w:110,l:"Hypothalamus",c:"pu"},
 {id:"ap",k:"box",x:200,y:108,w:110,l:"Anterior pituitary",c:"or"},
 {id:"tg",k:"box",x:200,y:186,w:110,l:"Thyroid",c:"gr"},
 {id:"tt",k:"box",x:200,y:262,w:110,l:"Target tissue",c:"gy"},
 {id:"a1",k:"arr",x1:200,y1:47,x2:200,y2:91,l:"TRH",ox:-24,c:"pu",w:3},
 {id:"a2",k:"arr",x1:200,y1:125,x2:200,y2:169,l:"TSH",ox:-24,c:"or",w:3},
 {id:"a3",k:"arr",x1:200,y1:203,x2:200,y2:245,l:"T3, T4",ox:-30,c:"gr",w:3},
 {id:"f1",k:"arr",x1:262,y1:186,x2:268,y2:112,cv:[300,148],inh:1,c:"rd"},
 {id:"f2",k:"arr",x1:268,y1:192,x2:262,y2:34,cv:[352,110],inh:1,c:"rd",l:"long loop",lx:346,ly:60},
 {id:"bTRH",k:"bar",x:56,y:110,l:"TRH",c:"pu",v:.5},
 {id:"bTSH",k:"bar",x:92,y:110,l:"TSH",c:"or",v:.5},
 {id:"bT",k:"bar",x:56,y:220,l:"T3/T4",c:"gr",v:.5}
],
slide:{lab:"ระดับ T3/T4 ในเลือด",min:0,max:100,val:50,ticks:["ต่ำ","ปกติ","สูง"],
 f:v=>{const t=v/100,up=1-t;return {bT:{v:t},bTRH:{v:.15+.75*up},bTSH:{v:.15+.75*up},a1:{o:.25+.75*up},a2:{o:.25+.75*up},
   f1:{o:.15+.85*t},f2:{o:.15+.85*t},hy:{hl:up>.7},ap:{hl:up>.7},tg:{hl:t>.7}}},
 cap:v=>v<35?"T3/T4 <b>ต่ำ</b> → feedback ยับยั้งน้อย → hypothalamus หลั่ง <b>TRH ↑</b> → pituitary หลั่ง <b>TSH ↑</b> → กระตุ้น thyroid ให้หลั่งเพิ่ม"
   :v>65?"T3/T4 <b>สูง</b> → <b>long-loop negative feedback</b> กดทั้ง hypothalamus และ pituitary → <b>TRH ↓ TSH ↓</b> → thyroid หลั่งลดลง"
   :"ระดับ <b>ปกติ</b> → feedback พอดี ระดับ hormone จึงคงที่รอบ set point (homeostasis)"}},

/* 6 ─ กลไกการออกฤทธิ์ */
moa:{mode:"step",t:"กดกริ่งหน้าบ้าน vs เข้าไปแก้คู่มือ (DNA)",h:280,
els:[
 {id:"ce",k:"cell",x:200,y:160,w:388,h:230,c:"gy"},
 {id:"cn",k:"txt",x:340,y:62,l:"Target cell",c:"gy"},
 {id:"nu",k:"nuc",x:300,y:205,w:150,h:96,l:"Nucleus",c:"pu"},
 {id:"dna",k:"box",x:300,y:222,w:100,h:22,l:"DNA · HRE",fs:11.5,c:"pu"},
 {id:"gp",k:"box",x:80,y:45,w:56,h:26,l:"GPCR",fs:11.5,c:"bl"},
 {id:"gs",k:"dot",x:62,y:80,r:11,l:"Gs",c:"bl"},
 {id:"ac",k:"box",x:148,y:80,w:44,h:26,l:"AC",fs:11.5,c:"te"},
 {id:"pk",k:"box",x:100,y:190,w:60,h:28,l:"PKA",fs:12,c:"or",o:.3},
 {id:"rp",k:"txt",x:100,y:232,l:"ผลเร็ว (วินาที–นาที)",fs:12,c:"or",o:0},
 {id:"c1",k:"dot",x:148,y:80,r:6,c:"te",o:0},{id:"c2",k:"dot",x:148,y:80,r:6,c:"te",o:0},{id:"c3",k:"dot",x:148,y:80,r:6,c:"te",o:0},
 {id:"c4",k:"dot",x:148,y:80,r:6,c:"te",o:0},{id:"c5",k:"dot",x:148,y:80,r:6,c:"te",o:0},{id:"c6",k:"dot",x:148,y:80,r:6,c:"te",o:0},
 {id:"cl",k:"txt",x:170,y:142,l:"cAMP",fs:12,c:"te",o:0},
 {id:"e",k:"dot",x:80,y:10,r:9,l:"E",c:"rd"},
 {id:"st",k:"dot",x:270,y:10,r:10,l:"S",c:"yl"},
 {id:"rc",k:"box",x:270,y:110,w:60,h:24,l:"receptor",fs:11,c:"yl",o:.35},
 {id:"mr",k:"dot",x:300,y:222,r:7,l:"m",c:"pu",o:0},
 {id:"pr",k:"box",x:140,y:256,w:120,h:24,l:"protein ใหม่",fs:11.5,c:"pu",o:0},
 {id:"sl",k:"txt",x:262,y:262,l:"ช้าแต่นาน",fs:12,c:"pu",o:0}
],
steps:[
 {c:"<b>Hormone ละลายน้ำ</b> (E = epinephrine) เข้า cell ไม่ได้ ส่วน <b>steroid</b> (S) ละลายไขมัน ผ่าน membrane ได้"},
 {c:"Epinephrine 1 โมเลกุลจับ <b>GPCR</b> บน membrane = <b>first messenger</b> (กดกริ่งหน้าบ้าน)",q:[{e:{y:28}},{gp:{hl:1}}]},
 {c:"<b>G protein (Gs)</b> ทำงาน แล้วไปกระตุ้น <b>adenylyl cyclase (AC)</b>",s:{gp:{hl:0}},q:[{gs:{x:110,hl:1}},{ac:{hl:1}}]},
 {c:"AC สร้าง <b>cAMP</b> จำนวนมาก = <b>second messenger</b> · สัญญาณถูก <b>ขยาย</b> เป็นทอด ๆ (~10⁴)",s:{gs:{hl:0},cl:{o:1},c1:{o:1},c2:{o:1},c3:{o:1},c4:{o:1},c5:{o:1},c6:{o:1}},
  q:[{c1:{x:150,y:110},c2:{x:120,y:118},c3:{x:170,y:120},c4:{x:96,y:128},c5:{x:140,y:136},c6:{x:76,y:112}}]},
 {c:"cAMP กระตุ้น <b>protein kinase A (PKA)</b> → phosphorylation → ผลเกิด <b>เร็ว</b>",s:{ac:{hl:0},pk:{o:1,hl:1},rp:{o:1}},q:[{c1:{x:112,y:172},c2:{x:92,y:174},c3:{x:118,y:176},c4:{x:84,y:178},c5:{x:104,y:170},c6:{x:96,y:168}}]},
 {c:"<b>Steroid</b> diffuse ผ่าน membrane ไปจับ <b>receptor ใน cytoplasm/nucleus</b>",s:{pk:{hl:0},c1:{o:0},c2:{o:0},c3:{o:0},c4:{o:0},c5:{o:0},c6:{o:0},cl:{o:0},rc:{o:1}},q:[{st:{y:60}},{st:{y:98},rc:{hl:1}}]},
 {c:"Hormone–receptor complex เข้า nucleus ไปจับ <b>HRE บน DNA</b> → เปิดยีน (DNA ทำหน้าที่เหมือน second messenger)",s:{rc:{hl:0}},q:[{st:{x:300,y:200},rc:{x:300,y:186,o:0}},{dna:{hl:1}}]},
 {c:"ได้ <b>mRNA</b> → สร้าง <b>protein ใหม่</b> → ผลเกิด <b>ช้า</b> (ชั่วโมง) แต่อยู่ <b>นาน</b>",s:{mr:{o:1}},q:[{mr:{x:150,y:252}},{pr:{o:1,hl:1},sl:{o:1},dna:{hl:0},mr:{o:0}}]}
]},

/* 7 ─ ผลต่อ target organ: receptor regulation */
tg:{mode:"slide",t:"Hormone ค้างนานแค่ไหน receptor ก็ปรับตาม",h:240,
els:[
 {id:"ce",k:"cell",x:200,y:165,w:330,h:120,l:"Target cell",la:"start",ly:44,c:"gy"},
 ...[0,1,2,3,4,5,6,7].map(i=>({id:"r"+i,k:"box",x:72+i*36.5,y:108,w:14,h:20,c:"bl"})),
 ...[0,1,2,3,4,5,6,7,8,9].map(i=>({id:"h"+i,k:"dot",x:62+i*30,y:i%2?38:62,r:6,c:"rd"})),
 {id:"sn",k:"bar",x:368,y:84,h:56,l:"ไว",c:"gr",v:.5},
 {id:"lb",k:"txt",x:200,y:176,l:"",fs:13.5,c:"bl"}
],
slide:{lab:"ระดับ hormone ที่ค้างอยู่นาน",min:0,max:2,step:1,val:1,ticks:["ต่ำนาน","ปกติ","สูงนาน"],
 f:v=>{const nR=[8,5,2][v],nH=[2,5,10][v],S={};for(let i=0;i<8;i++)S["r"+i]={o:i<nR?1:0,sc:i<nR?1:.3};for(let i=0;i<10;i++)S["h"+i]={o:i<nH?1:0};
   S.sn={v:[.95,.55,.15][v],c:["gr","gr","rd"][v]};S.lb={l:["Up-regulation · receptor 8","ปกติ · receptor 5","Down-regulation · receptor 2"][v],c:["gr","bl","rd"][v]};return S;},
 cap:v=>["Hormone <b>ต่ำเป็นเวลานาน</b> → cell เพิ่มจำนวน receptor = <b>up-regulation</b> → <b>ไวขึ้น (more sensitive)</b>",
   "ระดับปกติ: จำนวน receptor และความไวของ target cell คงที่",
   "Hormone <b>ขนาดสูงเป็นเวลานาน</b> → receptor ลดลง = <b>down-regulation</b> → <b>ไวลดลง (desensitization)</b>"][v]}},

/* 8 ─ Endocrine disorder */
dis:{mode:"tap",t:"แตะจุดที่เสีย แล้วอ่านค่า TSH กับ T3/T4",h:270,
hint:"แตะกล่องทางซ้ายทีละกล่อง ดูว่า TSH และ T3/T4 เปลี่ยนอย่างไร",
intro:"แตะตำแหน่งที่ <b>เสีย</b> หรือ <b>หลั่งเอง</b> แล้วดูค่า tropic hormone (TSH) คู่กับ target hormone (T3/T4)",
els:[
 {id:"hy",k:"box",x:100,y:34,w:130,l:"Hypothalamus",s:"TRH",c:"pu"},
 {id:"ap",k:"box",x:100,y:112,w:130,l:"Anterior pituitary",s:"TSH",c:"or"},
 {id:"tg",k:"box",x:100,y:190,w:130,l:"Thyroid gland",s:"T3, T4",c:"gr"},
 {id:"nd",k:"box",x:100,y:250,w:130,l:"Thyroid nodule",s:"หลั่งเอง",c:"gy"},
 {id:"a1",k:"arr",x1:100,y1:55,x2:100,y2:90,c:"pu"},{id:"a2",k:"arr",x1:100,y1:133,x2:100,y2:168,c:"or"},
 {id:"m1",k:"mark",x:168,y:24,o:0},{id:"m2",k:"mark",x:168,y:102,o:0},{id:"m3",k:"mark",x:168,y:180,o:0},
 {id:"vT",k:"box",x:300,y:90,w:120,h:40,l:"TSH",s:"ปกติ",c:"or"},
 {id:"v4",k:"box",x:300,y:160,w:120,h:40,l:"T3/T4",s:"ปกติ",c:"gr"},
 {id:"dx",k:"box",x:300,y:228,w:150,h:40,l:"—",s:"แตะกล่องทางซ้าย",c:"gy"}
],
tap:{
 tg:{c:"<b>Primary</b>: target gland (thyroid) เสีย → T3/T4 <b>ต่ำ</b> → ไม่มีอะไรกด feedback → TSH <b>สูง</b>",s:{m3:{o:1},vT:{s:"สูง ↑",c:"rd"},v4:{s:"ต่ำ ↓",c:"bl"},dx:{l:"Primary failure",s:"TSH ↑ · T3/T4 ↓",c:"rd"}}},
 ap:{c:"<b>Secondary</b>: pituitary หลั่ง TSH ไม่ได้ → TSH <b>ต่ำ</b> → thyroid ไม่ถูกกระตุ้น → T3/T4 <b>ต่ำ</b>",s:{m2:{o:1},vT:{s:"ต่ำ ↓",c:"bl"},v4:{s:"ต่ำ ↓",c:"bl"},dx:{l:"Secondary",s:"TSH ↓ · T3/T4 ↓",c:"or"}}},
 hy:{c:"<b>Tertiary</b>: hypothalamus หลั่ง TRH ไม่ได้ → TSH <b>ต่ำ</b> → T3/T4 <b>ต่ำ</b> (ค่าดูเหมือน secondary)",s:{m1:{o:1},vT:{s:"ต่ำ ↓",c:"bl"},v4:{s:"ต่ำ ↓",c:"bl"},dx:{l:"Tertiary",s:"TSH ↓ · T3/T4 ↓",c:"pu"}}},
 nd:{c:"<b>Target gland หลั่งเอง (autonomous)</b> → T3/T4 <b>สูง</b> → feedback กด TSH จน <b>ต่ำ</b>",s:{nd:{c:"rd"},vT:{s:"ต่ำ ↓",c:"bl"},v4:{s:"สูง ↑",c:"rd"},dx:{l:"Autonomous",s:"TSH ↓ · T3/T4 ↑",c:"rd"}}}
}}
};
