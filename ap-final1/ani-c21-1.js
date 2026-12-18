/* บท 21 · Hypothalamus & Pituitary — แอนิเมชันบนสุดของแต่ละหัวข้อ Explore */
window.ANI={
/* 1 ─ Hypothalamus–pituitary unit */
hpu:{mode:"step",t:"ส่งของ 2 เส้นทาง: อีเมล (portal) vs สายพาน (tract)",h:290,
els:[
 {id:"hy",k:"cell",x:200,y:52,w:380,h:92,l:"Hypothalamus",ly:-32,c:"pu"},
 {id:"pv",k:"box",x:100,y:66,w:120,l:"Parvicellular",c:"pu"},
 {id:"mg",k:"box",x:296,y:66,w:150,l:"Magnocellular",s:"SON, PVN",c:"pu"},
 {id:"pt",k:"line",x1:100,y1:84,x2:100,y2:178,c:"rd",w:5,dash:1},
 {id:"ptl",k:"txt",x:42,y:130,l:"Portal",fs:12.5,c:"rd"},
 {id:"ax",k:"line",x1:296,y1:88,x2:296,y2:178,c:"pu",w:4},
 {id:"axl",k:"txt",x:350,y:130,l:"Axon (tract)",fs:12.5,c:"pu"},
 {id:"ant",k:"box",x:100,y:200,w:150,l:"Anterior pituitary",s:"adenohypophysis",c:"or"},
 {id:"pos",k:"box",x:296,y:200,w:150,l:"Posterior pituitary",s:"neurohypophysis",c:"te"},
 {id:"bv",k:"band",x:200,y:268,w:392,h:30,l:"Blood",ly:0,c:"rd"},
 {id:"rh",k:"dot",x:100,y:100,r:9,l:"RH",c:"pu",o:0},
 {id:"tr",k:"dot",x:100,y:234,r:10,l:"TSH",fs:8.5,c:"or",o:0},
 {id:"ad",k:"dot",x:296,y:100,r:10,l:"ADH",fs:8.5,c:"te",o:0}
],
steps:[
 {c:"Hypothalamus คุม pituitary ได้ <b>2 ทาง</b> ตามชนิดของ neuron"},
 {c:"<b>Parvicellular neuron</b> หลั่ง <b>releasing hormone</b> (เช่น TRH)",s:{pv:{hl:1},rh:{o:1}}},
 {c:"Releasing hormone ไหลตาม <b>portal vessels</b> (ทางเลือด) ลงไปที่ <b>anterior pituitary</b>",s:{pv:{hl:0},pt:{hl:1}},q:[{rh:{y:135}},{rh:{y:164}}]},
 {c:"Anterior pituitary สร้างและหลั่ง <b>tropic hormone</b> ของตัวเอง (TSH, ACTH, GH, PRL…) เข้า blood",s:{pt:{hl:0},rh:{o:0},ant:{hl:1},tr:{o:1}},q:[{tr:{y:268}}]},
 {c:"<b>Magnocellular neuron</b> (SON, PVN) สร้าง <b>ADH</b> และ oxytocin แล้วส่งตาม <b>axon</b> ลงมา = <b>tract</b>",s:{ant:{hl:0},mg:{hl:1},ad:{o:1}},q:[{ad:{y:130}},{ad:{y:164},pos:{hl:1}}]},
 {c:"Posterior pituitary <b>ไม่ได้สร้างเอง</b> แค่เก็บไว้ใน <b>Herring bodies</b> แล้วปล่อยเข้า blood เหมือนโกดัง",s:{mg:{hl:0}},q:[{ad:{y:268}}]}
]},

/* 2 ─ โครงสร้าง pituitary */
pit:{mode:"tap",t:"แตะ cell ใน pituitary แล้วดูว่าติดสีอะไร",h:270,keep:true,
hint:"ชมพู = acidophil · ฟ้า = basophil · เทา = chromophobe",
intro:"แตะ cell แต่ละชนิด: ดูว่าหลั่งอะไร ติดสีอะไร และมีกี่ %",
els:[
 {id:"A",k:"cell",x:132,y:140,w:248,h:250,l:"Anterior · 75%",ly:-108,c:"or"},
 {id:"P",k:"cell",x:328,y:140,w:132,h:250,l:"Posterior · 25%",ly:-108,c:"te"},
 {id:"so",k:"box",x:132,y:64,w:200,l:"Somatotroph",s:"GH",c:"gy"},
 {id:"co",k:"box",x:132,y:112,w:200,l:"Corticotroph",s:"ACTH",c:"gy"},
 {id:"go",k:"box",x:132,y:160,w:200,l:"Gonadotroph",s:"FSH, LH",c:"gy"},
 {id:"la",k:"box",x:74,y:208,w:100,l:"Lactotroph",s:"PRL",c:"gy"},
 {id:"th",k:"box",x:190,y:208,w:100,l:"Thyrotroph",s:"TSH",c:"gy"},
 {id:"ch",k:"box",x:132,y:250,w:150,h:24,l:"Chromophobe",fs:12,c:"gy",o:0},
 {id:"he",k:"box",x:328,y:90,w:110,l:"Herring bodies",c:"gy"},
 {id:"pc",k:"box",x:328,y:150,w:110,l:"Pituicytes",c:"gy"},
 {id:"pn",k:"box",x:328,y:210,w:110,l:"Pars nervosa",c:"gy"}
],
tap:{
 so:{c:"<b>Somatotroph</b> → GH · <b>acidophil</b> (ชมพู) · มากที่สุด <b>40–50%</b>",s:{so:{c:"rd",s:"GH · 40–50%"}}},
 co:{c:"<b>Corticotroph</b> → ACTH · <b>basophil</b> (ฟ้า) · <b>15–20%</b>",s:{co:{c:"bl",s:"ACTH · 15–20%"}}},
 go:{c:"<b>Gonadotroph</b> → FSH, LH · <b>basophil</b> · <b>10–15%</b>",s:{go:{c:"bl",s:"FSH, LH · 10–15%"}}},
 la:{c:"<b>Lactotroph</b> → prolactin · <b>acidophil</b> · <b>10–15%</b>",s:{la:{c:"rd",s:"PRL · 10–15%"}}},
 th:{c:"<b>Thyrotroph</b> → TSH · <b>basophil</b> · น้อยที่สุด <b>3–5%</b>",s:{th:{c:"bl",s:"TSH · 3–5%"}}},
 he:{c:"<b>Herring bodies</b> = ก้อนสะสม hormone (ADH, oxytocin) ที่ปลาย axon · posterior ไม่ได้สร้าง hormone เอง",s:{he:{c:"te"},ch:{o:1}}},
 pc:{c:"<b>Pituicytes</b> = cell ของ posterior pituitary (คล้าย glia)",s:{pc:{c:"te"},ch:{o:1}}},
 pn:{c:"<b>Pars nervosa</b> = ส่วนหลักของ posterior · ต่อกับ hypothalamus ด้วย <b>infundibulum</b> · เจริญจาก diencephalon",s:{pn:{c:"te"},ch:{o:1}}},
 ch:{c:"<b>Chromophobe</b> ~50% = inactive ไม่ติดสี · ส่วน <b>chromophil</b> ติดสีเพราะมี granule",s:{ch:{c:"gy"}}}
}},

/* 3 ─ Releasing/inhibiting hormones */
rh:{mode:"tap",t:"รีโมต 6 ปุ่ม: กดแล้วดูว่าเปิดหรือปิดอะไร",h:285,
hint:"แตะ hormone จาก hypothalamus ทางซ้าย",
intro:"แตะ hormone ทางซ้าย แล้วดูลูกศร: <b>→ กระตุ้น</b> · <b>⊣ ยับยั้ง</b>",
els:[
 {id:"TRH",k:"box",x:62,y:28,w:96,l:"TRH",s:"3 aa",c:"pu"},
 {id:"GnRH",k:"box",x:62,y:76,w:96,l:"GnRH",s:"10 aa",c:"pu"},
 {id:"GHIH",k:"box",x:62,y:124,w:96,l:"GHIH",s:"14 aa",c:"pu"},
 {id:"CRH",k:"box",x:62,y:172,w:96,l:"CRH",s:"41 aa",c:"pu"},
 {id:"GHRH",k:"box",x:62,y:220,w:96,l:"GHRH",s:"44 aa",c:"pu"},
 {id:"DA",k:"box",x:62,y:266,w:96,l:"Dopamine",s:"PIF",c:"pu"},
 {id:"tsh",k:"box",x:330,y:32,w:120,l:"Thyrotroph",s:"→ TSH",c:"gy"},
 {id:"prl",k:"box",x:330,y:90,w:120,l:"Lactotroph",s:"→ PRL",c:"gy"},
 {id:"gon",k:"box",x:330,y:148,w:120,l:"Gonadotroph",s:"→ FSH, LH",c:"gy"},
 {id:"som",k:"box",x:330,y:206,w:120,l:"Somatotroph",s:"→ GH",c:"gy"},
 {id:"cor",k:"box",x:330,y:262,w:120,l:"Corticotroph",s:"→ ACTH",c:"gy"},
 {id:"a1",k:"arr",x1:114,y1:28,x2:266,y2:32,c:"gr",w:3,o:0},
 {id:"a2",k:"arr",x1:114,y1:32,x2:266,y2:86,c:"gr",w:3,o:0},
 {id:"a3",k:"arr",x1:114,y1:76,x2:266,y2:146,c:"gr",w:3,o:0},
 {id:"a4",k:"arr",x1:114,y1:126,x2:266,y2:204,inh:1,w:3,o:0},
 {id:"a5",k:"arr",x1:114,y1:120,x2:266,y2:38,inh:1,w:3,o:0},
 {id:"a6",k:"arr",x1:114,y1:174,x2:266,y2:258,c:"gr",w:3,o:0},
 {id:"a7",k:"arr",x1:114,y1:218,x2:266,y2:208,c:"gr",w:3,o:0},
 {id:"a8",k:"arr",x1:114,y1:262,x2:266,y2:96,inh:1,w:3,o:0}
],
tap:{
 TRH:{c:"<b>TRH</b> (3 aa) <b>กระตุ้น 2 ตัว</b>: TSH และ prolactin",s:{a1:{o:1},a2:{o:1},tsh:{c:"gr"},prl:{c:"gr"}}},
 GnRH:{c:"<b>GnRH</b> (10 aa) กระตุ้น gonadotroph → <b>FSH, LH</b> (ขึ้นกับจังหวะ pulse)",s:{a3:{o:1},gon:{c:"gr"}}},
 GHIH:{c:"<b>GHIH = somatostatin</b> (14 aa) <b>ยับยั้ง GH และ TSH</b>",s:{a4:{o:1},a5:{o:1},som:{c:"rd"},tsh:{c:"rd"}}},
 CRH:{c:"<b>CRH</b> (41 aa) กระตุ้น corticotroph → <b>ACTH</b> และ peptide ร่วมจาก POMC",s:{a6:{o:1},cor:{c:"gr"}}},
 GHRH:{c:"<b>GHRH</b> (44 aa) กระตุ้น somatotroph → <b>GH</b>",s:{a7:{o:1},som:{c:"gr"}}},
 DA:{c:"<b>Dopamine (PIF)</b> <b>ยับยั้ง prolactin</b> แบบ tonic (เบรกค้างไว้ตลอด)",s:{a8:{o:1},prl:{c:"rd"}}}
}},

/* 4 ─ ACTH และ POMC */
acth:{mode:"step",t:"POMC: ขนมปังแถวเดียว หั่นได้หลายชิ้น",h:270,
els:[
 {id:"pomc",k:"box",x:200,y:30,w:330,l:"POMC (pro-opiomelanocortin)",c:"or"},
 {id:"f1",k:"box",x:200,y:30,w:72,l:"ACTH",c:"or",o:0},
 {id:"f2",k:"box",x:200,y:30,w:86,l:"β-Lipotropin",c:"yl",o:0},
 {id:"f3",k:"box",x:200,y:30,w:86,l:"β-Endorphin",c:"pu",o:0},
 {id:"f4",k:"box",x:200,y:30,w:60,l:"MSH",c:"gy",o:0},
 {id:"t2",k:"txt",x:162,y:126,l:"→ fatty acids",fs:12,c:"yl",o:0},
 {id:"t3",k:"txt",x:260,y:126,l:"ลดปวด",fs:12,c:"pu",o:0},
 {id:"adr",k:"box",x:70,y:200,w:120,l:"Adrenal cortex",s:"MC2R · cAMP",c:"te"},
 {id:"mel",k:"box",x:340,y:200,w:110,l:"Melanocyte",s:"MC1R",c:"gy"},
 {id:"cor",k:"dot",x:70,y:200,r:12,l:"Cort",fs:8.5,c:"te",o:0},
 {id:"mn",k:"txt",x:340,y:252,l:"melanin ↑",fs:12.5,c:"gy",o:0},
 {id:"cu",k:"txt",x:70,y:252,l:"glucocorticoid",fs:12.5,c:"te",o:0}
],
steps:[
 {c:"Corticotroph สร้าง <b>POMC</b> เป็นสายยาวก่อน เหมือนขนมปังแถวเดียว"},
 {c:"POMC ถูกตัดได้หลายชิ้น: <b>ACTH</b> (39 aa), <b>β-lipotropin</b>, <b>β-endorphin</b>, <b>MSH</b>",s:{pomc:{o:.3},f1:{o:1},f2:{o:1},f3:{o:1},f4:{o:1}},q:[{f1:{x:56,y:96},f2:{x:156,y:96},f3:{x:258,y:96},f4:{x:350,y:96}}]},
 {c:"<b>ACTH</b> ไปที่ adrenal cortex จับ <b>MC2R</b> (cAMP) → หลั่ง <b>cortisol</b> (glucocorticoid)",s:{f1:{hl:1},adr:{hl:1}},q:[{f1:{x:70,y:150}},{cor:{o:1,y:236},cu:{o:1}}]},
 {c:"<b>β-Lipotropin</b> → adipose สลายไขมัน ปล่อย fatty acids · <b>β-endorphin</b> คล้าย opioid <b>ลดปวด</b> (ตอบสนอง stress, exercise)",s:{f1:{hl:0},adr:{hl:0},f2:{hl:1},f3:{hl:1},t2:{o:1},t3:{o:1}}},
 {c:"<b>MSH</b> จับ <b>MC1R</b> บน melanocyte → สร้าง <b>melanin</b>",s:{f2:{hl:0},f3:{hl:0},f4:{hl:1},mel:{hl:1}},q:[{f4:{x:340,y:150}},{mn:{o:1}}]},
 {c:"⚠ ACTH สูงมาก → ผิวเข้มขึ้น (<b>skin pigmentation</b>) เพราะ ACTH จับ <b>MC1R</b> ได้ด้วย · ACTH หลั่งเกิน = <b>Cushing's</b>",s:{f4:{hl:0},f1:{hl:1},mel:{hl:1,c:"or"},mn:{c:"or"}}}
]},

/* 5 ─ TSH */
tsh:{mode:"step",t:"TSH = α ร่วม + β บอกตัวตน",h:270,
els:[
 {id:"a",k:"box",x:70,y:40,w:96,l:"α subunit",c:"gy"},
 {id:"bT",k:"box",x:330,y:40,w:96,l:"β-TSH",c:"bl"},
 {id:"bF",k:"box",x:330,y:84,w:96,l:"β-FSH",c:"gy"},
 {id:"bL",k:"box",x:330,y:128,w:96,l:"β-LH",c:"gy"},
 {id:"bH",k:"box",x:330,y:172,w:96,l:"β-hCG",c:"gy"},
 {id:"aF",k:"txt",x:260,y:84,l:"α +",c:"gy",o:0},{id:"aL",k:"txt",x:260,y:128,l:"α +",c:"gy",o:0},{id:"aH",k:"txt",x:260,y:172,l:"α +",c:"gy",o:0},
 {id:"thy",k:"box",x:120,y:236,w:150,l:"Thyroid cell",s:"TSH receptor · cAMP",c:"gr"},
 {id:"T",k:"dot",x:330,y:40,r:12,l:"TSH",fs:8.5,c:"bl",o:0},
 {id:"t34",k:"txt",x:290,y:236,l:"→ T3, T4 ↑",fs:13,c:"gr",o:0},
 {id:"nt",k:"txt",x:120,y:150,l:"peak at night",fs:12.5,c:"bl",o:0}
],
steps:[
 {c:"TSH เป็น <b>glycoprotein</b> 2 ส่วน: <b>α subunit</b> กับ <b>β subunit</b>"},
 {c:"α จับคู่กับ <b>β-TSH</b> ได้เป็น <b>TSH</b>",s:{a:{hl:1}},q:[{a:{x:236}},{a:{hl:0},bT:{hl:1}}]},
 {c:"<b>α ใช้ร่วมกัน</b> กับ FSH, LH, hCG · <b>β</b> เป็นตัวบอกว่าเป็น hormone อะไร (เหมือนบัตรพนักงานแบบเดียว แต่รูปต่างกัน)",s:{bT:{hl:0},aF:{o:1},aL:{o:1},aH:{o:1},bF:{c:"or"},bL:{c:"or"},bH:{c:"or"}}},
 {c:"TSH หลั่งแบบ <b>diurnal rhythm</b> สูงสุดตอน <b>กลางคืน</b>",s:{a:{o:0},bT:{o:0},T:{o:1},nt:{o:1}},q:[{T:{x:236,y:110}}]},
 {c:"TSH จับ <b>TSH receptor</b> (cAMP) บน thyroid → สร้างและหลั่ง <b>T3, T4</b>",s:{nt:{o:0}},q:[{T:{x:196,y:236},thy:{hl:1}},{t34:{o:1}}]},
 {c:"⚠ ยับยั้ง TSH: <b>T3/T4 สูง</b>, <b>somatostatin</b>, <b>dopamine</b> · TSH ต่ำ → cretinism (เด็ก), myxedema (ผู้ใหญ่) · <b>Graves'</b> = ตัวกระตุ้น TSH receptor เกิน → exophthalmos",s:{thy:{hl:0}}}
]},

/* 6 ─ Gonadotropins */
gn:{mode:"slide",t:"จังหวะ GnRH เปลี่ยน LH กับ FSH",h:230,
els:[
 {id:"lb",k:"txt",x:16,y:22,a:"start",l:"GnRH ใน 12 ชั่วโมง",fs:13,c:"pu"},
 ...[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>({id:"g"+i,k:"bar",x:30+i*20,y:150,w:10,h:100,c:"pu",v:1})),
 {id:"ax",k:"line",x1:18,y1:152,x2:262,y2:152,c:"gy",w:1.5},
 {id:"bL",k:"bar",x:318,y:150,w:24,h:100,l:"LH",c:"bl",v:.6},
 {id:"bF",k:"bar",x:366,y:150,w:24,h:100,l:"FSH",c:"or",v:.6},
 {id:"rc",k:"txt",x:200,y:204,l:"",fs:13,c:"pu"}
],
slide:{lab:"จังหวะการหลั่ง GnRH",min:0,max:2,step:1,val:0,ticks:["ทุก 1 ชม.","ทุก 3 ชม.","ต่อเนื่อง"],
 f:v=>{const S={};for(let i=0;i<12;i++)S["g"+i]=v===0?{v:.95}:v===1?{v:i%3===0?.95:.04}:{v:.55};
   S.bL={v:[.9,.35,.08][v]};S.bF={v:[.35,.85,.08][v]};S.rc={l:["pulse เร็ว → LH เด่น","pulse ช้า → FSH เด่น","GnRH receptor ถูก down-regulate"][v],c:["bl","or","rd"][v]};return S;},
 cap:v=>["GnRH เป็น <b>pulse ทุกชั่วโมง</b> → กระตุ้น <b>LH</b> มากกว่า",
   "GnRH <b>1 pulse ทุก 3 ชั่วโมง</b> → กระตุ้น <b>FSH</b> มากกว่า",
   "GnRH <b>ต่อเนื่อง (continuous)</b> → <b>down-regulate</b> GnRH receptor → LH และ FSH <b>ลดทั้งคู่</b>"][v]}},

/* 7 ─ GH และ IGF-1 */
gh:{mode:"step",t:"GH ผู้รับเหมา: ทำเองบางงาน จ้าง IGF-1 บางงาน",h:290,
els:[
 {id:"pit",k:"box",x:200,y:28,w:170,l:"Somatotroph",s:"anterior pituitary",c:"or"},
 {id:"trg",k:"txt",x:200,y:72,l:"",fs:12.5,c:"te",o:0},
 {id:"ad",k:"box",x:62,y:150,w:100,l:"Adipose",c:"yl"},
 {id:"lv",k:"box",x:200,y:150,w:100,l:"Liver",c:"rd"},
 {id:"mu",k:"box",x:338,y:150,w:100,l:"Muscle",c:"bl"},
 {id:"ad2",k:"txt",x:62,y:186,l:"lipolysis",fs:12.5,c:"yl",o:0},
 {id:"lv2",k:"txt",x:200,y:186,l:"glucose ↑",fs:12.5,c:"rd",o:0},
 {id:"mu2",k:"txt",x:338,y:186,l:"protein ↑",fs:12.5,c:"bl",o:0},
 {id:"bo",k:"box",x:200,y:262,w:160,l:"Cartilage · bone",s:"growth",c:"gr"},
 {id:"g1",k:"dot",x:200,y:28,r:10,l:"GH",fs:9,c:"or",o:0},{id:"g2",k:"dot",x:200,y:28,r:10,l:"GH",fs:9,c:"or",o:0},{id:"g3",k:"dot",x:200,y:28,r:10,l:"GH",fs:9,c:"or",o:0},
 {id:"ig",k:"dot",x:200,y:150,r:12,l:"IGF-1",fs:7.5,c:"gr",o:0},
 {id:"fb",k:"arr",x1:200,y1:212,x2:200,y2:50,inh:1,w:3.5,o:0,l:"IGF-1 ⊣ GH",lx:200,ly:104}
],
steps:[
 {c:"<b>GH</b> (somatotropin) หลั่งจาก somatotroph ใน anterior pituitary"},
 {c:"กระตุ้นการหลั่ง: <b>hypoglycemia</b>, <b>exercise</b>, <b>slow wave sleep</b>, amino acid สูง (ผ่าน <b>GHRH</b>)",s:{pit:{hl:1},trg:{o:1,l:"hypoglycemia · exercise · deep sleep"},g1:{o:1},g2:{o:1},g3:{o:1}},q:[{g1:{x:130,y:96},g2:{x:200,y:100},g3:{x:270,y:96}}]},
 {c:"<b>Direct</b>: GH จับ GH receptor (<b>JAK/STAT</b>) ที่ adipose → <b>lipolysis</b>",s:{pit:{hl:0},trg:{o:0}},q:[{g1:{x:62,y:124},ad:{hl:1}},{ad2:{o:1}}]},
 {c:"ที่ liver → <b>gluconeogenesis</b> ทำ glucose ↑ (<b>diabetogenic</b>) · ที่ muscle → <b>protein anabolic</b>",s:{ad:{hl:0}},q:[{g2:{y:124},g3:{x:338,y:124},lv:{hl:1},mu:{hl:1}},{lv2:{o:1},mu2:{o:1}}]},
 {c:"<b>Indirect</b>: liver สร้าง <b>IGF-1</b> (somatomedin C) → cartilage และ bone <b>เติบโต</b>",s:{mu:{hl:0},ig:{o:1}},q:[{ig:{y:226}},{bo:{hl:1}}]},
 {c:"<b>IGF-1</b> สูง → ยับยั้งการหลั่ง GH (negative feedback) · GH ขาดในเด็ก = <b>dwarfism</b> · เกินในเด็ก = <b>gigantism</b> · เกินในผู้ใหญ่ = <b>acromegaly</b>",s:{lv:{hl:0,o:.25},ad:{o:.25},mu:{o:.25},ad2:{o:.25},lv2:{o:.25},mu2:{o:.25},g1:{o:.2},g2:{o:0},g3:{o:.2},ig:{o:0},fb:{o:1},pit:{hl:1}}}
]},

/* 8 ─ Prolactin */
prl:{mode:"step",t:"ทารกดูดนม แล้วร่างกายตอบ 3 ทาง",h:290,
els:[
 {id:"hy",k:"box",x:200,y:28,w:150,l:"Hypothalamus",c:"pu"},
 {id:"ap",k:"box",x:100,y:112,w:150,l:"Anterior pituitary",c:"or"},
 {id:"pp",k:"box",x:300,y:112,w:150,l:"Posterior pituitary",c:"te"},
 {id:"da",k:"arr",x1:160,y1:44,x2:116,y2:94,inh:1,w:3,l:"Dopamine",lx:104,ly:62},
 {id:"br",k:"box",x:130,y:228,w:170,l:"Breast",s:"alveoli · myoepithelium",c:"rd"},
 {id:"ov",k:"box",x:330,y:228,w:110,l:"Ovary",c:"gy"},
 {id:"bb",k:"box",x:130,y:276,w:120,h:24,l:"Suckling",fs:12,c:"yl"},
 {id:"pr",k:"dot",x:100,y:112,r:11,l:"PRL",fs:8.5,c:"or",o:0},
 {id:"ox",k:"dot",x:300,y:112,r:11,l:"OXY",fs:8,c:"te",o:0},
 {id:"m1",k:"txt",x:56,y:186,l:"สร้างน้ำนม",fs:12.5,c:"or",o:0},
 {id:"m2",k:"txt",x:240,y:186,l:"let-down",fs:12.5,c:"te",o:0},
 {id:"m3",k:"txt",x:330,y:262,l:"GnRH ↓ ไม่ตกไข่",fs:12,c:"gy",o:0},
 {id:"sig",k:"dot",x:130,y:276,r:7,c:"yl",o:0}
],
steps:[
 {c:"ปกติ hypothalamus หลั่ง <b>dopamine (PIF)</b> เบรก prolactin ไว้ตลอด"},
 {c:"ทารก <b>ดูดนม</b> → สัญญาณประสาทวิ่งขึ้นไปที่ hypothalamus",s:{bb:{hl:1},sig:{o:1}},q:[{sig:{x:200,y:150}},{sig:{x:200,y:40},hy:{hl:1}}]},
 {c:"<b>Dopamine ↓</b> = ปล่อยเบรก → anterior pituitary หลั่ง <b>prolactin ↑</b> → <b>สร้างน้ำนม</b>",s:{sig:{o:0},bb:{hl:0},da:{o:.15},pr:{o:1}},q:[{pr:{x:120,y:204},br:{hl:1}},{m1:{o:1}}]},
 {c:"พร้อมกันนั้น posterior pituitary หลั่ง <b>oxytocin ↑</b> → บีบ myoepithelium → <b>milk let-down</b>",s:{ox:{o:1},pp:{hl:1}},q:[{ox:{x:180,y:210}},{m2:{o:1}}]},
 {c:"Prolactin สูงยัง <b>กด GnRH</b> → LH/FSH ↓ → <b>ไม่ตกไข่</b> ระหว่างให้นม",s:{pp:{hl:0},hy:{hl:0},ov:{hl:1,c:"pu"},m3:{o:1}}},
 {c:"⚠ ยา <b>block dopamine</b>, estrogen, ยาคุม, opiates → prolactin ↑ · Hyperprolactinemia: galactorrhea, gynecomastia, ประจำเดือนหาย, impotence",s:{ov:{hl:0},br:{hl:0},da:{o:.15}}}
]},

/* 9 ─ ADH และ oxytocin */
post:{mode:"slide",t:"เลื่อน plasma osmolarity แล้วดู ADH กับไต",h:250,
els:[
 {id:"bA",k:"bar",x:40,y:130,w:22,h:90,l:"ADH",c:"te",v:.5},
 {id:"cd",k:"cell",x:210,y:96,w:250,h:110,l:"Collecting duct cell",ly:-40,c:"bl"},
 ...[0,1,2,3,4,5].map(i=>({id:"q"+i,k:"box",x:110+i*40,y:150,w:20,h:24,l:"",c:"te"})),
 {id:"lu",k:"band",x:210,y:198,w:250,h:40,l:"Lumen (ปัสสาวะ)",ly:12,c:"yl"},
 ...[0,1,2,3,4,5].map(i=>({id:"w"+i,k:"dot",x:110+i*40,y:190,r:6,c:"bl"})),
 {id:"bU",k:"bar",x:366,y:130,w:22,h:90,l:"ปัสสาวะ",c:"yl",v:.5},
 {id:"rc",k:"txt",x:210,y:240,l:"",fs:13,c:"te"}
],
slide:{lab:"Plasma osmolarity (ความเข้มข้นของเลือด)",min:0,max:2,step:1,val:1,ticks:["ต่ำ (ดื่มน้ำมาก)","ปกติ","สูง (ขาดน้ำ)"],
 f:v=>{const n=[1,3,6][v],S={};for(let i=0;i<6;i++){S["q"+i]={o:i<n?1:0};S["w"+i]={y:i<n?96:190,o:i<n?1:.8};}
   S.bA={v:[.12,.5,.95][v]};S.bU={v:[.95,.5,.15][v]};S.rc={l:["ADH ↓ · ปัสสาวะมาก เจือจาง","ADH ปกติ","ADH ↑ · AQP2 ↑ · ดูดน้ำกลับ"][v],c:["yl","te","te"][v]};return S;},
 cap:v=>["ดื่มน้ำมาก → osmolarity <b>ต่ำ</b> → <b>ADH ↓</b> → aquaporin 2 น้อย → น้ำออกเป็นปัสสาวะ <b>มากและเจือจาง</b> · ถ้า ADH ขาดถาวร = <b>diabetes insipidus</b>",
   "ระดับปกติ: ADH หลั่งพอดีกับน้ำในร่างกาย",
   "ขาดน้ำ → osmolarity <b>สูง</b> → <b>ADH ↑</b> → จับ <b>AVPR2 (cAMP)</b> → แทรก <b>aquaporin 2</b> ที่ collecting duct → <b>ดูดน้ำกลับ</b> ปัสสาวะน้อยและเข้มข้น"][v]}}
};
