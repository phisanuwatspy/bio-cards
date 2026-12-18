/* บท 22 · Thyroid gland — แอนิเมชันบนสุดของแต่ละหัวข้อ Explore */
window.ANI={
/* 1 ─ Follicle */
fol:{mode:"tap",t:"ส่องเข้าไปใน follicle",h:270,keep:true,
hint:"แตะชิ้นส่วนที่มีขอบกะพริบ",
intro:"Follicle = ห้องเก็บของทรงกลม · แตะแต่ละส่วนเพื่อดูหน้าที่",
els:[
 {id:"col",k:"cell",x:160,y:138,w:220,h:150,l:"Colloid",ly:-40,c:"yl"},
 {id:"fc",k:"box",x:160,y:46,w:130,l:"Follicular cell",c:"or"},
 ...[[86,46],[234,46],[60,96],[260,96],[60,180],[260,180],[86,230],[160,230],[234,230]].map((p,i)=>({id:"r"+i,k:"box",x:p[0],y:p[1],w:30,h:22,l:"",c:"or"})),
 {id:"tg",k:"box",x:160,y:146,w:124,l:"Thyroglobulin",s:"Tg",c:"yl"},
 {id:"cc",k:"box",x:338,y:138,w:96,l:"C cell",s:"parafollicular",c:"te"},
 {id:"t4",k:"dot",x:320,y:46,r:15,l:"T4",fs:11,c:"or"},
 {id:"t3",k:"dot",x:360,y:46,r:15,l:"T3",fs:11,c:"rd"},
 {id:"r3",k:"dot",x:340,y:226,r:15,l:"rT3",fs:10,c:"gy"}
],
tap:{
 fc:{c:"<b>Follicular cell</b> = cuboidal epithelium ล้อมรอบ follicle · <b>สร้าง thyroid hormone</b>",s:{fc:{hl:1}}},
 col:{c:"<b>Colloid</b> อยู่ใน lumen · เต็มไปด้วย <b>thyroglobulin</b> · thyroid เป็นต่อมเดียวที่<b>เก็บ hormone นอก cell</b>",s:{col:{c:"or"}}},
 tg:{c:"<b>Thyroglobulin</b> = protein ที่มี tyrosine ให้ติด iodine · เก็บ hormone ได้มากถึง <b>~100 วัน</b>",s:{tg:{c:"or"}}},
 cc:{c:"<b>Parafollicular (C) cell</b> = clear cell อยู่นอก follicle · สร้าง <b>calcitonin</b> (บท 25)",s:{cc:{hl:1}}},
 t4:{c:"<b>T4</b> = <b>prohormone</b> · หลั่งจาก thyroid ประมาณ <b>80%</b>",s:{t4:{sc:1.15}}},
 t3:{c:"<b>T3</b> = <b>active form</b> · ออกฤทธิ์ส่วนใหญ่ที่ tissue",s:{t3:{sc:1.15}}},
 r3:{c:"<b>Reverse T3 (rT3)</b> = <b>inactive</b>",s:{r3:{sc:1.15}}}
}},

/* 2 ─ การสร้าง T3/T4 */
syn:{mode:"step",t:"โรงงาน thyroid 8 ขั้น",h:280,
els:[
 {id:"bl",k:"cell",x:30,y:140,w:48,h:250,c:"rd"},
 {id:"blt",k:"txt",x:30,y:8,l:"Blood",fs:12,c:"rd"},
 {id:"ce",k:"cell",x:162,y:140,w:180,h:250,l:"Follicular cell",ly:-108,c:"or"},
 {id:"co",k:"cell",x:330,y:140,w:124,h:250,l:"Colloid",ly:-108,c:"yl"},
 {id:"nis",k:"box",x:76,y:70,w:48,h:26,l:"NIS",fs:12,c:"bl"},
 {id:"tpo",k:"box",x:254,y:110,w:48,h:26,l:"TPO",fs:12,c:"gr"},
 {id:"ly",k:"box",x:150,y:220,w:90,h:28,l:"Lysosome",fs:12,c:"pu",o:.3},
 {id:"tg",k:"box",x:330,y:150,w:100,l:"Thyroglobulin",s:"tyrosine",c:"yl",o:0},
 {id:"tgd",k:"dot",x:162,y:150,r:9,l:"Tg",fs:8.5,c:"yl",o:0},
 {id:"io",k:"dot",x:30,y:70,r:10,l:"I⁻",fs:9,c:"pu",o:0},
 {id:"dr",k:"dot",x:330,y:200,r:11,l:"Tg",fs:8.5,c:"or",o:0},
 {id:"h4",k:"dot",x:150,y:220,r:11,l:"T4",fs:9,c:"or",o:0},
 {id:"na",k:"txt",x:76,y:42,l:"Na⁺ ร่วม",fs:11.5,c:"bl",o:0}
],
steps:[
 {c:"Follicular cell อยู่ระหว่าง <b>blood</b> (ด้าน basolateral) กับ <b>colloid</b> (ด้าน apical)"},
 {c:"<b>1 · สร้าง thyroglobulin</b> (ER, Golgi) แล้วปล่อยเข้า colloid",s:{tgd:{o:1}},q:[{tgd:{x:330}},{tgd:{o:0},tg:{o:1}}]},
 {c:"<b>2 · Iodide trapping</b> ด้วย <b>Na⁺/I⁻ cotransporter (NIS)</b> = 2° active transport",s:{io:{o:1},nis:{hl:1},na:{o:1}},q:[{io:{x:96}}]},
 {c:"<b>3 · Oxidation</b> I⁻ → I⁰ โดย <b>thyroid peroxidase (TPO)</b> ที่ผิวด้าน colloid",s:{nis:{hl:0},na:{o:0}},q:[{io:{x:236,y:110},tpo:{hl:1}},{io:{l:"I⁰"}}]},
 {c:"<b>4 · Iodination</b> I⁰ ติดบน tyrosine ของ thyroglobulin → <b>MIT, DIT</b> (TPO ทำเช่นกัน)",q:[{io:{x:330,y:150,o:0}},{tg:{s:"MIT · DIT",hl:1}}]},
 {c:"<b>5 · Coupling</b>: DIT + DIT = <b>T4</b> · DIT + MIT = <b>T3</b> (หรือ rT3)",s:{tpo:{hl:0}},q:[{tg:{s:"T4 · T3",c:"or"}}]},
 {c:"<b>6 · Storage</b>: T3, T4 ยังติดอยู่บน thyroglobulin ใน colloid (~100 วัน)",s:{tg:{hl:0},co:{hl:1}}},
 {c:"<b>7 · Pinocytosis</b> ดึง colloid กลับเข้า cell → <b>lysosome</b> ย่อย thyroglobulin",s:{co:{hl:0},dr:{o:1},ly:{o:1}},q:[{dr:{x:200,y:220}},{dr:{x:150,o:0},ly:{hl:1}}]},
 {c:"<b>8 · หลั่ง</b> T4, T3 เข้าเลือดโดย <b>diffusion</b> · T4 มากกว่า T3 ~<b>50 เท่า</b>",s:{ly:{hl:0},h4:{o:1}},q:[{h4:{x:30}}]}
]},

/* 3 ─ TSH action */
tsha:{mode:"slide",t:"เลื่อนระดับ TSH แล้วดูต่อม thyroid",h:268,
els:[
 {id:"ce",k:"cell",x:170,y:130,w:230,h:170,l:"Follicular cell",ly:-70,c:"or"},
 {id:"rc",k:"box",x:62,y:130,w:46,h:26,l:"TSHR",fs:11,c:"bl"},
 ...[0,1,2,3,4].map(i=>({id:"d"+i,k:"dot",x:130+i*34,y:168,r:8,c:"yl"})),
 {id:"nl",k:"txt",x:170,y:100,l:"",fs:12.5,c:"bl"},
 {id:"bO",k:"bar",x:340,y:180,w:26,h:110,l:"T3/T4",c:"gr",v:.5},
 {id:"gr",k:"txt",x:170,y:254,l:"",fs:12.5,c:"or"}
],
slide:{lab:"ระดับ TSH",min:0,max:2,step:1,val:1,ticks:["ต่ำ","ปกติ","สูง"],
 f:v=>{const S={ce:{sc:[.85,1,1.12][v]}};for(let i=0;i<5;i++)S["d"+i]={o:i<[1,3,5][v]?1:.12,sc:i<[1,3,5][v]?1:.6};
   S.bO={v:[.15,.5,.95][v]};S.nl={l:["NIS น้อย · iodine uptake ↓","iodine uptake ปกติ","NIS ↑ · iodine uptake ↑"][v]};S.gr={l:["ต่อมเล็กลง","",  "hyperplasia · ต่อมโต"][v]};S.rc={hl:v===2};return S;},
 cap:v=>["TSH <b>ต่ำ</b> → กระบวนการทุกขั้นช้าลง → T3/T4 ↓",
   "TSH ปกติ: จับ <b>TSH receptor</b> (Gs/cAMP) ที่ <b>basolateral</b> membrane",
   "TSH <b>สูง</b> → เพิ่ม <b>NIS</b>, iodination, coupling, <b>endocytosis</b> ของ thyroglobulin, proteolysis, การหลั่ง และทำให้ต่อม <b>โต (hyperplasia)</b> · ⚠ <b>perchlorate</b> ยับยั้ง iodine uptake"][v]}},

/* 4 ─ TBG */
tbg:{mode:"step",t:"เพิ่มที่จอดรถ (TBG) แล้วเกิดอะไรขึ้น",h:240,
els:[
 {id:"bG",k:"bar",x:60,y:170,w:30,h:120,l:"TBG",c:"yl",v:.4},
 {id:"bF",k:"bar",x:150,y:170,w:30,h:120,l:"Free T4",c:"gr",v:.4},
 {id:"bT",k:"bar",x:240,y:170,w:30,h:120,l:"Total T4",c:"or",v:.5},
 {id:"bS",k:"bar",x:330,y:170,w:30,h:120,l:"TSH",c:"bl",v:.4},
 {id:"cz",k:"txt",x:200,y:222,l:"",fs:13,c:"yl"}
],
steps:[
 {c:"T4 ในเลือด: <b>TBG</b> จับไว้ 80% · ส่วน <b>free T4</b> เท่านั้นที่ออกฤทธิ์และใช้ feedback"},
 {c:"<b>TBG ↑</b> (เช่น <b>ยาคุมกำเนิด</b>, <b>ตั้งครรภ์</b>) → จับ T4 ไว้มากขึ้น",s:{bG:{v:.85,hl:1},cz:{l:"เหมือนเพิ่มที่จอดรถ รถบนถนนหายไป"}}},
 {c:"<b>Free T4 ↓ ชั่วคราว</b> → negative feedback ต่อ pituitary ลดลง",s:{bG:{hl:0},bF:{v:.2,hl:1},cz:{l:""}}},
 {c:"<b>TSH ↑</b> → กระตุ้นต่อมให้หลั่ง T4 เพิ่ม",s:{bF:{hl:0},bS:{v:.8,hl:1}}},
 {c:"T4 ที่หลั่งเพิ่มไปเติม TBG จนเต็ม → <b>total T4 ↑</b> · free T4 <b>กลับปกติ</b> · TSH กลับปกติ",s:{bS:{v:.4,hl:0},bT:{v:.9,hl:1},bF:{v:.4,hl:1}}},
 {c:"สรุป: TBG เปลี่ยน → <b>total เปลี่ยน แต่ FT3/FT4 ไม่เปลี่ยน</b> · ลด TBG: glucocorticoids, androgens, phenytoin, salicylates",s:{bT:{hl:0},bF:{hl:0},cz:{l:"ดูค่า free จึงบอกการทำงานจริง",c:"gr"}}}
]},

/* 5 ─ Deiodination และกลไก */
deio:{mode:"step",t:"ตัดฟันกุญแจถูกซี่ ได้กุญแจจริง",h:270,
els:[
 {id:"ce",k:"cell",x:200,y:150,w:390,h:230,l:"Target cell",la:"start",ly:-100,c:"gy"},
 {id:"nu",k:"nuc",x:300,y:190,w:160,h:110,l:"Nucleus",c:"pu"},
 {id:"tr",k:"box",x:300,y:182,w:56,h:24,l:"TR",fs:12,c:"pu"},
 {id:"tre",k:"box",x:300,y:222,w:110,h:24,l:"DNA · TRE",fs:12,c:"pu"},
 {id:"t4",k:"dot",x:184,y:12,r:14,l:"T4",fs:10,c:"or"},
 {id:"d1",k:"box",x:90,y:120,w:126,h:40,l:"5′-deiodinase",s:"outer ring",c:"gr",o:.3},
 {id:"d2",k:"box",x:90,y:186,w:126,h:40,l:"5-deiodinase",s:"inner ring",c:"gy",o:.3},
 {id:"r3",k:"dot",x:184,y:186,r:13,l:"rT3",fs:9,c:"gy",o:0},
 {id:"mr",k:"txt",x:180,y:246,l:"",fs:12.5,c:"pu"}
],
steps:[
 {c:"<b>T4</b> = prohormone เข้า cell ได้ด้วย diffusion หรือ carrier"},
 {c:"T4 เข้า cell",q:[{t4:{x:184,y:66}}]},
 {c:"<b>5′/3′-deiodinase</b> ตัด iodine ที่ <b>outer ring</b> → ได้ <b>T3 (active)</b>",s:{d1:{o:1,hl:1}},q:[{t4:{x:184,y:120,sc:.9}},{t4:{l:"T3",c:"rd",sc:1}}]},
 {c:"ถ้าตัดที่ <b>inner ring</b> (5/3-deiodinase) จะได้ <b>rT3 (inactive)</b> · ใช้เมื่อ thyroid hormone <b>มากเกิน</b>",s:{d1:{hl:0},d2:{o:1,hl:1},r3:{o:1}}},
 {c:"T3 เข้า nucleus จับ <b>thyroid receptor (TR)</b> = nuclear receptor",s:{d2:{hl:0,o:.4},r3:{o:.4}},q:[{t4:{x:250,y:182}},{tr:{hl:1}}]},
 {c:"T3–TR จับ <b>TRE</b> บน DNA → <b>gene expression</b> → mRNA → protein",s:{tr:{hl:0}},q:[{t4:{x:250,y:222}},{tre:{hl:1},mr:{l:"→ Na⁺/K⁺-ATPase · mitochondrial enzyme"}}]},
 {c:"⚠ T3 ในร่างกาย <b>80%</b> มาจาก deiodination ของ T4 ที่ liver, kidney และ tissue อื่น · หลั่งจาก thyroid โดยตรงแค่ <b>20%</b>",s:{tre:{hl:0},d1:{hl:1}}}
]},

/* 6 ─ การควบคุม: autoregulation */
reg:{mode:"slide",t:"เลื่อนปริมาณ iodine ที่กิน แล้วดูต่อมปรับตัว",h:230,
els:[
 {id:"bU",k:"bar",x:70,y:160,w:30,h:120,l:"I⁻ uptake",c:"pu",v:.5},
 {id:"bS",k:"bar",x:170,y:160,w:30,h:120,l:"ไวต่อ TSH",c:"bl",v:.5},
 {id:"bH",k:"bar",x:270,y:160,w:30,h:120,l:"T3/T4",c:"gr",v:.5},
 {id:"wc",k:"box",x:350,y:84,w:84,h:44,l:"Wolff-",s:"Chaikoff",c:"rd",o:0},
 {id:"lb",k:"txt",x:200,y:212,l:"",fs:13,c:"gr"}
],
slide:{lab:"Iodine ที่ได้รับ",min:0,max:3,step:1,val:1,ticks:["ต่ำ","ปกติ","สูง","> 2 mg/day"],
 f:v=>({bU:{v:[.9,.5,.25,.15][v]},bS:{v:[.9,.5,.25,.25][v]},bH:{v:[.5,.5,.5,.18][v],c:v===3?"rd":"gr"},wc:{o:v===3?1:0,hl:v===3},
   lb:{l:["ต่อมขยันขึ้น → T3/T4 ยังปกติ","ปกติ","ต่อมขี้เกียจลง → T3/T4 ยังปกติ","organification block → T3/T4 ↓ ชั่วคราว"][v],c:v===3?"rd":"gr"}}),
 cap:v=>["Iodine <b>ต่ำ</b> → iodide uptake <b>↑</b> และไวต่อ TSH <b>↑</b> → T3/T4 กลับมา <b>ปกติ</b> (autoregulation)",
   "Iodine ปกติ: ต่อมทำงานปกติ",
   "Iodine <b>สูง</b> → iodide uptake <b>↓</b> และไวต่อ TSH <b>↓</b> → T3/T4 ยัง <b>ปกติ</b>",
   "Iodide <b>&gt; 2 mg/day</b> → <b>Wolff-Chaikoff block</b>: organification ถูกยับยั้ง → hormone <b>ลดชั่วคราว</b>"][v]}},

/* 7 ─ ผลทางสรีรวิทยา */
eff:{mode:"slide",t:"คันเร่งของร่างกาย: เลื่อนระดับ thyroid hormone",h:250,
els:[
 {id:"bm",k:"box",x:96,y:34,w:170,h:42,l:"BMR",s:"ปกติ",c:"gy"},
 {id:"tp",k:"box",x:296,y:34,w:170,h:42,l:"Temperature",s:"ปกติ",c:"gy"},
 {id:"hr",k:"box",x:96,y:96,w:170,h:42,l:"HR · CO",s:"ปกติ",c:"gy"},
 {id:"wt",k:"box",x:296,y:96,w:170,h:42,l:"Weight",s:"ปกติ",c:"gy"},
 {id:"ch",k:"box",x:96,y:158,w:170,h:42,l:"Plasma cholesterol",s:"ปกติ",c:"gy"},
 {id:"sl",k:"box",x:296,y:158,w:170,h:42,l:"การนอน",s:"ปกติ",c:"gy"},
 {id:"sy",k:"txt",x:200,y:222,l:"",fs:13.5,c:"gy"}
],
slide:{lab:"ระดับ thyroid hormone",min:0,max:2,step:1,val:1,ticks:["Hypo","ปกติ","Hyper"],
 f:v=>{if(v===1)return {sy:{l:"Euthyroid"}};const lo=v===0,c=lo?"bl":"rd";
   return {bm:{s:lo?"↓":"↑",c},tp:{s:lo?"cold intolerance":"heat intolerance",c},hr:{s:lo?"↓":"↑ (β-receptor ↑)",c},
     wt:{s:lo?"weight gain":"weight loss",c},ch:{s:lo?"↑ (LDL receptor ↓)":"↓",c},sl:{s:lo?"somnolent":"insomnia",c},
     sy:{l:lo?"puffy face · myxedema":"tremor · moist palm · exophthalmos",c}};},
 cap:v=>["<b>Hypothyroid</b>: BMR ↓ อ้วน หนาวง่าย ง่วง หน้าบวม cholesterol สูง · เด็ก = <b>cretinism</b> (ต้องรักษาภายในไม่กี่วันหลังคลอด)",
   "ปกติ: T3 เพิ่ม Na⁺/K⁺-ATPase และ mitochondria → BMR และความร้อน · เป็น <b>permissive</b> ต่อ catecholamine และ GH",
   "<b>Hyperthyroid</b>: BMR ↑ ผอม ขี้ร้อน ใจสั่น นอนไม่หลับ มือสั่น ตาโปน · เด็ก = epiphysis ปิดเร็ว"][v]}},

/* 8 ─ Thyroid dysfunction */
dys:{mode:"tap",t:"แตะภาวะ แล้วอ่านค่า TSH · T4 · T3",h:270,
hint:"แตะภาวะทางซ้ายทีละอัน",
intro:"แตะภาวะทางซ้าย: ดูว่า <b>เสียที่ไหน</b> และค่า TSH, T4, T3 เป็นอย่างไร",
els:[
 {id:"p1",k:"box",x:74,y:34,w:132,l:"Primary hypo",c:"bl"},
 {id:"p2",k:"box",x:74,y:84,w:132,l:"Primary hyper",c:"rd"},
 {id:"s1",k:"box",x:74,y:134,w:132,l:"Secondary hypo",c:"bl"},
 {id:"s2",k:"box",x:74,y:184,w:132,l:"Secondary hyper",c:"rd"},
 {id:"pit",k:"box",x:300,y:34,w:140,l:"Pituitary",s:"TSH",c:"or"},
 {id:"thy",k:"box",x:300,y:108,w:140,l:"Thyroid",s:"T4, T3",c:"gr"},
 {id:"ar",k:"arr",x1:300,y1:56,x2:300,y2:86,c:"or"},
 {id:"mk",k:"mark",x:372,y:34,o:0},{id:"mk2",k:"mark",x:372,y:108,o:0},
 {id:"vS",k:"box",x:110,y:240,w:90,h:42,l:"TSH",s:"–",c:"gy"},
 {id:"v4",k:"box",x:210,y:240,w:90,h:42,l:"T4",s:"–",c:"gy"},
 {id:"vT",k:"box",x:310,y:240,w:90,h:42,l:"T3",s:"–",c:"gy"}
],
tap:{
 p1:{c:"<b>Primary hypothyroidism</b>: thyroid เสีย → T4, T3 <b>ต่ำ</b> → ไม่มี feedback → TSH <b>สูง</b> · iodide uptake ลด",s:{mk2:{o:1},vS:{s:"สูง ↑",c:"rd"},v4:{s:"ต่ำ ↓",c:"bl"},vT:{s:"ต่ำ ↓",c:"bl"}}},
 p2:{c:"<b>Primary hyperthyroidism</b> (เช่น <b>Graves'</b>): thyroid หลั่งเกิน → T4, T3 <b>สูง</b> → feedback กด TSH จน <b>ต่ำ</b>",s:{thy:{hl:1,c:"rd"},vS:{s:"ต่ำ ↓",c:"bl"},v4:{s:"สูง ↑",c:"rd"},vT:{s:"สูง ↑",c:"rd"}}},
 s1:{c:"<b>Secondary hypothyroidism</b>: pituitary หลั่ง TSH ไม่ได้ → TSH <b>ต่ำ</b> → T4, T3 <b>ต่ำ</b> (ไปทางเดียวกัน)",s:{mk:{o:1},vS:{s:"ต่ำ ↓",c:"bl"},v4:{s:"ต่ำ ↓",c:"bl"},vT:{s:"ต่ำ ↓",c:"bl"}}},
 s2:{c:"<b>Secondary hyperthyroidism</b>: pituitary หลั่ง TSH เกิน → TSH <b>สูง</b> → T4, T3 <b>สูง</b> (ไปทางเดียวกัน)",s:{pit:{hl:1,c:"rd"},vS:{s:"สูง ↑",c:"rd"},v4:{s:"สูง ↑",c:"rd"},vT:{s:"สูง ↑",c:"rd"}}}
}}
};
