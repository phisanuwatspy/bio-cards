/* บท 25 · Ca²⁺ & other endocrine glands — แอนิเมชันบนสุดของแต่ละหัวข้อ Explore */
window.ANI={
/* 1 ─ Calcium */
ca:{mode:"slide",t:"เลื่อน Ca²⁺ ในเลือด แล้วดูเส้นประสาท",h:240,
els:[
 {id:"bC",k:"bar",x:44,y:160,w:30,h:120,l:"ionized Ca²⁺",c:"te",v:.5},
 {id:"nv",k:"box",x:230,y:40,w:200,h:42,l:"Nerve · muscle",s:"excitability ปกติ",c:"gy"},
 ...[0,1,2,3,4,5].map(i=>({id:"s"+i,k:"dot",x:150+i*32,y:100,r:7,c:"yl",o:i<2?1:0})),
 {id:"sy",k:"box",x:230,y:156,w:200,h:42,l:"อาการ",s:"–",c:"gy"},
 {id:"dz",k:"txt",x:230,y:214,l:"",fs:12.5,c:"te"}
],
slide:{lab:"Plasma Ca²⁺",min:0,max:2,step:1,val:1,ticks:["ต่ำ","ปกติ","สูง"],
 f:v=>{const n=[6,2,0][v],S={};for(let i=0;i<6;i++)S["s"+i]={o:i<n?1:0};
   S.bC={v:[.2,.5,.9][v]};S.nv={s:["excitability ↑","excitability ปกติ","excitability ↓"][v],c:["rd","gy","bl"][v]};
   S.sy={s:["tetany · seizure","–","muscle weakness"][v],c:["rd","gy","bl"][v]};S.dz={l:["","ionized ≈ 1.2 mmol/L (50% ของ ECF)",""][v]};return S;},
 cap:v=>["Ca²⁺ <b>ต่ำ</b> → ประสาทและกล้ามเนื้อ <b>ไวเกิน (excitability ↑)</b> → <b>tetany</b>, seizure",
   "Ca²⁺ อยู่ใน <b>bone 99%</b> · ECF 0.9% · ICF 0.1% · ในเลือดที่ออกฤทธิ์คือ <b>ionized (free) ~50%</b> · phosphate 85% อยู่ในกระดูก",
   "Ca²⁺ <b>สูง</b> → excitability <b>↓</b> → <b>muscle weakness</b>"][v]}},

/* 2 ─ PTH และ bone remodeling */
pth:{mode:"step",t:"Ca²⁺ ต่ำ: PTH สั่ง 3 ทาง",h:290,
els:[
 {id:"bl",k:"band",x:200,y:22,w:390,h:30,l:"Blood Ca²⁺ ต่ำ",ly:0,c:"te"},
 {id:"pt",k:"box",x:70,y:90,w:120,l:"Chief cell",s:"CaSR",c:"pu"},
 {id:"kd",k:"box",x:330,y:90,w:120,l:"Kidney",s:"",c:"gy"},
 {id:"ob",k:"box",x:120,y:220,w:120,l:"Osteoblast",s:"PTH1R",c:"gr"},
 {id:"oc",k:"box",x:290,y:220,w:120,l:"Osteoclast",s:"",c:"or"},
 {id:"bn",k:"band",x:200,y:272,w:390,h:24,l:"Bone",ly:0,c:"gy"},
 {id:"p",k:"dot",x:56,y:132,r:11,l:"PTH",fs:8,c:"pu",o:0},
 {id:"p2",k:"dot",x:88,y:132,r:11,l:"PTH",fs:8,c:"pu",o:0},
 {id:"rk",k:"dot",x:120,y:220,r:11,l:"RANKL",fs:6.5,c:"gr",o:0},
 {id:"c1",k:"dot",x:290,y:262,r:9,l:"Ca",fs:7.5,c:"te",o:0},{id:"c2",k:"dot",x:310,y:262,r:9,l:"PO₄",fs:6.5,c:"yl",o:0},
 {id:"vd",k:"txt",x:330,y:146,l:"",fs:12,c:"or"}
],
steps:[
 {c:"Ca²⁺ ในเลือด <b>ต่ำ</b> → <b>CaSR</b> ไม่ถูกกระตุ้น (ปกติ Ca²⁺ สูงกด PTH ผ่าน CaSR · Gq)"},
 {c:"<b>Chief cell</b> ของ parathyroid หลั่ง <b>PTH (84 aa)</b>",s:{pt:{hl:1},p:{o:1},p2:{o:1}}},
 {c:"PTH จับ <b>PTH1R บน osteoblast</b> (⚠ ไม่มี receptor บน osteoclast)",s:{pt:{hl:0}},q:[{p:{x:120,y:180},ob:{hl:1}}]},
 {c:"Osteoblast หลั่ง <b>RANKL, IL-6</b> → กระตุ้น <b>osteoclast</b>",s:{ob:{hl:0},p:{o:0},rk:{o:1}},q:[{rk:{x:226}},{rk:{o:0},oc:{hl:1,s:"H⁺-ATPase · cathepsin K"}}]},
 {c:"Osteoclast สลายกระดูก (<b>bone resorption</b>) → <b>Ca²⁺, PO₄</b> ออกสู่เลือด",s:{c1:{o:1},c2:{o:1}},q:[{c1:{x:340,y:22},c2:{x:370,y:22}}]},
 {c:"ที่ไต: <b>↑ Ca²⁺ reabsorption</b> · <b>↓ PO₄ reabsorption</b> · ↑ <b>1α-hydroxylase</b> → calcitriol → ลำไส้ดูด Ca²⁺ เพิ่ม",s:{oc:{hl:0}},q:[{p2:{x:268,y:90},kd:{hl:1,s:"Ca ↑ · PO₄ ↓"}},{vd:{l:"→ calcitriol"},c2:{o:.3}}]},
 {c:"ผลรวมของ PTH: <b>plasma Ca²⁺ ↑</b> · <b>plasma Pi ↓</b> · ต้องมี vitamin D3 จึงออกฤทธิ์ได้เต็มที่",s:{kd:{hl:0},bl:{l:"Blood Ca²⁺ ↑ · Pi ↓",hl:1}}}
]},

/* 3 ─ Calcitriol */
vd:{mode:"step",t:"Vitamin D เดินทาง: ผิว → ตับ → ไต → ลำไส้",h:270,
els:[
 {id:"sk",k:"box",x:64,y:40,w:110,l:"Skin + UV",s:"7-dehydrocholesterol",fs:12.5,c:"yl"},
 {id:"lv",k:"box",x:200,y:40,w:110,l:"Liver",s:"25-hydroxylase",c:"rd"},
 {id:"kd",k:"box",x:336,y:40,w:110,l:"Kidney",s:"1α-hydroxylase",c:"pu"},
 {id:"pth",k:"box",x:336,y:118,w:96,h:28,l:"PTH ↑ กระตุ้น",fs:11.5,c:"pu",o:.3},
 {id:"gt",k:"cell",x:150,y:196,w:290,h:110,l:"Enterocyte (ลำไส้)",ly:-40,c:"or"},
 {id:"tr",k:"box",x:30,y:196,w:52,h:26,l:"TRPV6",fs:11,c:"te",o:.4},
 {id:"cb",k:"box",x:150,y:204,w:80,h:26,l:"Calbindin",fs:11,c:"te",o:.4},
 {id:"ex",k:"box",x:272,y:196,w:66,h:26,l:"Na/Ca ex.",fs:10.5,c:"te",o:.4},
 {id:"bl",k:"txt",x:356,y:196,l:"Blood",fs:12,c:"rd"},
 {id:"d",k:"dot",x:64,y:78,r:11,l:"D3",fs:9,c:"yl",o:0},
 {id:"ca",k:"dot",x:6,y:196,r:9,l:"Ca",fs:7.5,c:"te",o:0}
],
steps:[
 {c:"Calcitriol = <b>1,25-(OH)₂D₃</b> · สร้างผ่าน 3 อวัยวะ"},
 {c:"ที่ <b>ผิวหนัง</b>: 7-dehydrocholesterol + <b>UV</b> → <b>vitamin D3 (cholecalciferol)</b> · (D2 = ergocalciferol จากอาหาร)",s:{sk:{hl:1},d:{o:1}}},
 {c:"ที่ <b>ตับ</b>: <b>25-hydroxylase</b> → <b>25-OH D3</b>",s:{sk:{hl:0}},q:[{d:{x:200,y:70},lv:{hl:1}},{d:{l:"25"}}]},
 {c:"ที่ <b>ไต</b>: <b>1α-hydroxylase</b> → <b>1,25-(OH)₂D₃</b> (calcitriol) · ถูกกระตุ้นโดย <b>PTH</b>, Ca²⁺ ต่ำ, PO₄ ต่ำ",s:{lv:{hl:0},pth:{o:1}},q:[{d:{x:336,y:70},kd:{hl:1}},{d:{l:"1,25",c:"pu"}}]},
 {c:"Calcitriol จับ <b>VDR (nuclear receptor)</b> ใน enterocyte → สร้าง transporter เพิ่ม",s:{kd:{hl:0},pth:{o:.3},tr:{o:1},cb:{o:1},ex:{o:1}},q:[{d:{x:240,y:166}}]},
 {c:"Ca²⁺ เข้าทาง <b>TRPV6</b> → <b>calbindin</b> พาข้าม cell → ออกด้านเลือดทาง <b>Na⁺/Ca²⁺ exchanger</b>, Ca²⁺ ATPase · ดูด PO₄ เพิ่มด้วย",s:{d:{o:0},ca:{o:1}},q:[{ca:{x:60}},{ca:{x:150,y:178},cb:{hl:1}},{ca:{x:326,y:196},ex:{hl:1}}]},
 {c:"⚠ ผลรวม: calcitriol ทำให้ <b>Ca²⁺ ↑ และ PO₄ ↑</b> (ต่างจาก PTH ที่ทำให้ PO₄ ↓)",s:{cb:{hl:0},ex:{hl:0}}}
]},

/* 4 ─ Calcitonin และโรค parathyroid */
ct:{mode:"tap",t:"ตาชั่งแคลเซียม: แตะ hormone หรือโรค",h:250,
hint:"แตะกล่องทางซ้ายทีละกล่อง",
intro:"แตะ hormone หรือภาวะทางซ้าย แล้วดูว่า <b>Ca²⁺</b> กับ <b>PO₄</b> ในเลือดไปทางไหน",
els:[
 {id:"pth",k:"box",x:80,y:28,w:136,l:"PTH",c:"pu"},
 {id:"vd",k:"box",x:80,y:74,w:136,l:"Calcitriol",c:"yl"},
 {id:"ct",k:"box",x:80,y:120,w:136,l:"Calcitonin",s:"C cell · 32 aa",c:"te"},
 {id:"ho",k:"box",x:80,y:170,w:136,l:"Hypoparathyroid",c:"gy"},
 {id:"hr",k:"box",x:80,y:216,w:136,l:"Hyperparathyroid",c:"gy"},
 {id:"vC",k:"box",x:250,y:60,w:96,h:46,l:"Ca²⁺",s:"–",c:"gy"},
 {id:"vP",k:"box",x:350,y:60,w:96,h:46,l:"PO₄",s:"–",c:"gy"},
 {id:"fx",k:"box",x:300,y:160,w:190,h:46,l:"ผล",s:"–",c:"gy"}
],
tap:{
 pth:{c:"<b>PTH</b>: Ca²⁺ <b>↑</b> · PO₄ <b>↓</b> (ไตขับ PO₄)",s:{vC:{s:"↑",c:"rd"},vP:{s:"↓",c:"bl"},fx:{l:"PTH",s:"bone resorption · kidney"}}},
 vd:{c:"<b>Calcitriol</b>: Ca²⁺ <b>↑</b> · PO₄ <b>↑</b> (ดูดซึมทั้งคู่ที่ลำไส้)",s:{vC:{s:"↑",c:"rd"},vP:{s:"↑",c:"rd"},fx:{l:"Calcitriol",s:"gut absorption ↑"}}},
 ct:{c:"<b>Calcitonin</b>: Ca²⁺ <b>↓</b> · PO₄ <b>↓</b> · ยับยั้ง osteoclast · หลั่งเมื่อ Ca²⁺ &gt; 9 mg/dl · ความสำคัญในผู้ใหญ่ <b>ยังเป็นคำถาม</b>",s:{vC:{s:"↓",c:"bl"},vP:{s:"↓",c:"bl"},fx:{l:"Calcitonin",s:"ยับยั้ง osteoclast"}}},
 ho:{c:"<b>Hypoparathyroidism</b>: PTH ↓ → Ca²⁺ <b>↓</b> · PO₄ <b>↑</b> → excitability ↑ → <b>tetany</b>",s:{vC:{s:"↓",c:"bl"},vP:{s:"↑",c:"rd"},fx:{l:"Hypo PTH",s:"tetany",c:"bl"}}},
 hr:{c:"<b>Hyperparathyroidism</b>: PTH ↑ → Ca²⁺ <b>↑</b> · PO₄ <b>↓</b> → weakness · <b>osteoporosis</b> · <b>นิ่วในไต</b>",s:{vC:{s:"↑",c:"rd"},vP:{s:"↓",c:"bl"},fx:{l:"Hyper PTH",s:"นิ่วไต · osteoporosis",c:"rd"}}}
}},

/* 5 ─ Pineal, thymus, GI */
pin:{mode:"tap",t:"ต่อมเล็ก ๆ ที่ฟังสัญญาณของตัวเอง",h:260,
hint:"แตะแต่ละกล่อง · สีบอก family ของ GI hormone",
intro:"แตะ pineal, thymus และ GI endocrine cell · ⚠ GI hormone แบ่ง 2 family: <b>Gastrin (Gq)</b> กับ <b>Secretin (Gs)</b>",
els:[
 {id:"pn",k:"box",x:90,y:34,w:150,l:"Pineal",s:"melatonin",c:"gy"},
 {id:"th",k:"box",x:90,y:96,w:150,l:"Thymus",s:"thymosin",c:"gy"},
 {id:"g",k:"box",x:90,y:160,w:150,l:"G cell",s:"gastrin",c:"gy"},
 {id:"i",k:"box",x:90,y:222,w:150,l:"I cell",s:"CCK",c:"gy"},
 {id:"s",k:"box",x:300,y:160,w:150,l:"S cell",s:"secretin",c:"gy"},
 {id:"kl",k:"box",x:300,y:222,w:150,l:"K, L cell",s:"GIP, GLP",c:"gy"},
 {id:"mo",k:"box",x:300,y:65,w:150,h:46,l:"กลางคืน",s:"",c:"gy",o:0}
],
tap:{
 pn:{c:"<b>Pineal</b> → <b>melatonin</b> (tryptophan → serotonin → melatonin) · หลั่งเมื่อ <b>มืด</b> · circadian rhythm, เริ่มการนอน · <b>antiandrogen</b> (LH, FSH ↓) · อยู่นอก BBB",s:{pn:{c:"pu"},mo:{o:1,l:"มืด → melatonin ↑",s:"ง่วง · puberty ช้า",c:"pu"}}},
 th:{c:"<b>Thymus</b>: cortex = thymocytes · medulla = <b>Hassall's corpuscle</b> · hormone thymosin, thymin, THF, FTS → <b>T-cell maturation</b>",s:{th:{c:"gr"},mo:{o:1,l:"T cell โตเต็มที่",s:"thymosin · thymin",c:"gr"}}},
 g:{c:"<b>G cell</b> (stomach antrum) → <b>gastrin</b> → ↑ HCl, pepsinogen · <b>Gastrin family (Gq)</b>",s:{g:{c:"or"},mo:{o:0}}},
 i:{c:"<b>I cell</b> (duodenum) → <b>CCK</b> → gall bladder หดตัว, pancreatic enzyme · <b>Gastrin family (Gq)</b>",s:{i:{c:"or"},mo:{o:0}}},
 s:{c:"<b>S cell</b> (duodenum) → <b>secretin</b> → ↑ HCO₃⁻ จากตับอ่อน · <b>Secretin family (Gs)</b>",s:{s:{c:"bl"},mo:{o:0}}},
 kl:{c:"<b>K cell</b> → GIP · <b>L cell</b> (ileum, colon) → GLP = <b>incretin</b> (บท 24) · <b>Secretin family (Gs)</b>",s:{kl:{c:"bl"},mo:{o:0}}}
}},

/* 6 ─ EPO, renin, ANP */
kid:{mode:"slide",t:"เลือกสถานการณ์ แล้วดูว่า sensor ตัวไหนทำงาน",h:250,
els:[
 {id:"bE",k:"bar",x:60,y:150,w:34,h:110,l:"EPO",c:"rd",v:.3},
 {id:"bR",k:"bar",x:160,y:150,w:34,h:110,l:"Renin",c:"te",v:.3},
 {id:"bA",k:"bar",x:260,y:150,w:34,h:110,l:"ANP",c:"bl",v:.3},
 {id:"ef",k:"box",x:200,y:210,w:360,h:46,l:"ปกติ",s:"–",c:"gy"},
 {id:"sn",k:"txt",x:200,y:18,l:"",fs:12.5,c:"gy"}
],
slide:{lab:"สถานการณ์",min:0,max:3,step:1,val:1,ticks:["O₂ ต่ำ","ปกติ","BP ↓","atrium ยืด"],
 f:v=>({bE:{v:[.95,.3,.3,.3][v],hl:v===0},bR:{v:[.3,.3,.95,.1][v],hl:v===2},bA:{v:[.3,.3,.1,.95][v],hl:v===3},
   ef:[{l:"Kidney → EPO ↑",s:"red bone marrow → RBC ↑ → O₂ กลับปกติ",c:"rd"},{l:"ปกติ",s:"–",c:"gy"},
     {l:"JG cells → renin ↑ → Ang II",s:"vasoconstriction · aldosterone · ADH · thirst",c:"te"},
     {l:"Atrium → ANP ↑ (cGMP)",s:"vasodilation · natriuresis",c:"bl"}][v],
   sn:{l:["sensor: ไต (O₂)","","sensor: JG · macula densa","sensor: atrium"][v]}}),
 cap:v=>["<b>Hypoxia</b> (RBC ต่ำ, O₂ ต่ำ) → ไตหลั่ง <b>erythropoietin</b> → ไขกระดูกสร้าง RBC เพิ่ม → O₂ กลับปกติ (negative feedback)",
   "ปกติ: แต่ละ hormone ถูกคุมด้วย sensor ของตัวเอง",
   "<b>BP / ECF volume ↓</b>, sympathetic, Na⁺ ที่ <b>macula densa</b> ลด → <b>renin</b> → Ang I (10 aa) → ACE ที่ lung → <b>Ang II (8 aa)</b> → BP ↑",
   "<b>Venous return ↑</b> (atrium ยืด) หรือ atrial rate ↑ → <b>ANP (28 aa)</b> → guanylate cyclase (cGMP) → ขับ Na⁺ = ฤทธิ์ <b>ตรงข้าม RAAS</b>"][v]}},

/* 7 ─ Eicosanoids */
eic:{mode:"step",t:"ต้นไม้ eicosanoid: ตัดตรงไหน ได้ผลแค่ไหน",h:290,
els:[
 {id:"ph",k:"box",x:200,y:24,w:170,l:"Membrane phospholipid",fs:12.5,c:"gy"},
 {id:"aa",k:"box",x:200,y:98,w:150,l:"Arachidonic acid",c:"yl",o:.35},
 {id:"pl",k:"arr",x1:200,y1:42,x2:200,y2:80,c:"gy",l:"PLA2",lx:240,ly:60},
 {id:"cx",k:"box",x:96,y:168,w:120,l:"COX-1 / COX-2",fs:12.5,c:"or",o:.35},
 {id:"lx",k:"box",x:310,y:168,w:96,l:"LOX",c:"pu",o:.35},
 {id:"pg",k:"box",x:56,y:246,w:96,l:"PG",s:"PGE₂ · PGF₂α",c:"or",o:.35},
 {id:"pi",k:"box",x:150,y:246,w:80,l:"PGI₂",s:"vessel",c:"gr",o:.35},
 {id:"tx",k:"box",x:236,y:246,w:80,l:"TXA₂",s:"platelet",c:"rd",o:.35},
 {id:"lt",k:"box",x:340,y:246,w:96,l:"LT",s:"LTB₄ · LTC₄/D₄",c:"pu",o:.35},
 {id:"m1",k:"mark",x:160,y:60,o:0},{id:"m2",k:"mark",x:40,y:168,o:0},
 {id:"st",k:"txt",x:96,y:60,l:"Glucocorticoid",fs:12,c:"rd",o:0},
 {id:"ns",k:"txt",x:56,y:204,l:"NSAID",fs:12,c:"rd",o:0},
 {id:"d",k:"dot",x:200,y:24,r:8,c:"yl",o:0}
],
steps:[
 {c:"Eicosanoids สร้างจากไขมันใน <b>membrane phospholipid</b>"},
 {c:"<b>Phospholipase A2 (PLA2)</b> ตัดออกมาเป็น <b>arachidonic acid</b>",s:{d:{o:1}},q:[{d:{y:98},aa:{o:1,hl:1}}]},
 {c:"ทาง <b>COX</b>: COX-1 (constitutive · ทำงานตลอด) · COX-2 (inducible · ตอนอักเสบ) → <b>PG</b>, <b>PGI₂</b>, <b>TXA₂</b>",s:{aa:{hl:0}},q:[{d:{x:96,y:168},cx:{o:1,hl:1}},{pg:{o:1},pi:{o:1},tx:{o:1}}]},
 {c:"<b>PGI₂</b> (ผนังหลอดเลือด) ขยายหลอดเลือด ยับยั้ง platelet · <b>TXA₂</b> (เกล็ดเลือด) หดหลอดเลือด กระตุ้น platelet = คู่ตรงข้าม",s:{cx:{hl:0},pi:{hl:1},tx:{hl:1}}},
 {c:"ทาง <b>LOX</b> → <b>leukotrienes</b>: LTB₄ = chemoattractant · LTC₄/LTD₄ = bronchoconstriction",s:{pi:{hl:0},tx:{hl:0},d:{x:200,y:98}},q:[{d:{x:310,y:168},lx:{o:1,hl:1}},{lt:{o:1,hl:1}}]},
 {c:"<b>NSAID</b> ยับยั้ง <b>COX</b> → ลด PG, TX แต่ <b>ไม่ลด LT</b> · ลด PGE/PGI₂ ในกระเพาะ → เสี่ยงแผล",s:{lx:{hl:0},lt:{hl:0},d:{o:0},m2:{o:1},ns:{o:1},pg:{o:.3},pi:{o:.3},tx:{o:.3}}},
 {c:"<b>Glucocorticoid</b> ยับยั้ง <b>PLA2</b> ที่ต้นทาง → ลด <b>ทั้ง PG และ LT</b>",s:{m1:{o:1},st:{o:1},aa:{o:.3},cx:{o:.3},lx:{o:.3},lt:{o:.3}}}
]}
};
