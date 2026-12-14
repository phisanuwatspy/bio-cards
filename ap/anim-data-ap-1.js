/* ▶ Animations in Explore · A&P 01–03 · ANS.cNN = [scene] (see anim-kit-1.js) · facts from each chapter's slides */
window.ANS=window.ANS||{};
(function(){
const T=(x,y,t,o)=>{o=o||{};return `<text x="${x}" y="${y}" font-size="${o.fs||14}" font-weight="${o.fw||600}" fill="${o.c||"#E8EEF7"}" text-anchor="${o.a||"middle"}"${o.id?` id="${o.id}"`:""}${o.cls?` class="${o.cls}"`:""}${o.h?' style="opacity:0"':""}>${t}</text>`;};
const ION=(x,y,l,c,cls,h)=>`<g class="${cls||""}"${h?' style="opacity:0"':""}><circle cx="${x}" cy="${y}" r="10" fill="${c}" stroke="#0F1E33" stroke-width="1.5"/><text x="${x}" y="${y+4}" font-size="9.5" font-weight="700" fill="#0F1E33" text-anchor="middle">${l}</text></g>`;
const P=(id,d)=>`<path id="${id}" d="${d}" fill="none" stroke="none"/>`;
const NA="#F2A541",K="#B79CF2",GL="#F27D7D",WA="#7FB8FF",ATP="#FFD36A";
window.ANS.ionT=T;window.ANS.ION=ION;window.ANS.P=P;

/* ---------- c01 ---------- */
ANS.c01=[
{t:"ดื่มน้ำแล้ว น้ำไปไหน",s:"สไลด์ 12–15",ix:["น้ำที่ดื่มเข้าสู่ plasma ก่อน แล้วค่อยกระจายไป IF และ ICF ข้าม membrane ที่กั้นแต่ละช่อง","เหมือนน้ำฝนตกลงถนนก่อน แล้วค่อยซึมลงสนามหญ้า แล้วค่อยลงไปในดิน","ต่อจาก Body water compartments · ทำไมร่างกายต้องคุมตัวแปรใน plasma"],
 svg:`${T(240,26,"TBW = 60% ของ body weight",{fs:15,c:"#BFD3EE"})}
 <rect x="30" y="70" width="44" height="170" rx="10" fill="#1E3A5F" stroke="#7FB8FF" stroke-width="2" id="a1pl"/>${T(52,262,"Plasma",{fs:13})}${T(52,280,"5%",{fs:13,c:"#FFD36A"})}
 <rect x="96" y="70" width="112" height="170" rx="10" fill="#173250" stroke="#6E9FD6" stroke-width="2" id="a1if"/>${T(152,262,"IF",{fs:13})}${T(152,280,"15%",{fs:13,c:"#FFD36A"})}
 <rect x="232" y="70" width="220" height="170" rx="14" fill="#13294A" stroke="#5B86BD" stroke-width="2" id="a1icf"/>${T(342,262,"ICF (ใน cell)",{fs:13})}${T(342,280,"40%",{fs:13,c:"#FFD36A"})}
 <line x1="85" y1="74" x2="85" y2="236" stroke="#BFD3EE" stroke-dasharray="4 4"/><line x1="220" y1="74" x2="220" y2="236" stroke="#BFD3EE" stroke-dasharray="4 4"/>
 ${T(85,62,"capillary wall",{fs:11,c:"#9FB4D3"})}${T(220,62,"cell membrane",{fs:11,c:"#9FB4D3"})}
 <g id="a1cup" style="opacity:0"><rect x="20" y="20" width="64" height="30" rx="8" fill="#2D4C78"/>${T(52,40,"ดื่มน้ำ",{fs:13})}</g>
 ${P("a1p1","M52 50 C52 80 52 110 52 150")}${P("a1p2","M60 150 C90 140 110 150 150 150")}${P("a1p3","M160 160 C210 160 260 160 330 160")}
 <g id="a1note" style="opacity:0"><rect x="250" y="94" width="188" height="44" rx="10" fill="#FFD36A"/>${T(344,114,"plasma ได้รับผลก่อน",{fs:13,c:"#0F1E33"})}${T(344,130,"→ ร่างกายคุมตัวแปรใน plasma",{fs:11,c:"#0F1E33"})}</g>`,
 steps:[
 {c:"น้ำในร่างกาย (<b>TBW</b>) = 60% ของ body weight แบ่งเป็น 3 ช่อง: <b>plasma 5%</b> · <b>IF 15%</b> · <b>ICF 40%</b> กั้นด้วย capillary wall และ cell membrane",run:A=>A.hl("#a1icf")},
 {c:"ดื่มน้ำ → ดูดซึมเข้า<b>เลือด</b> น้ำจึงเข้า <b>plasma</b> เป็นช่องแรก",run:A=>{A.on("#a1cup").hl("#a1pl").flow("a1p1",{n:5,col:WA,r:7,ms:1800,loop:true});}},
 {c:"น้ำผ่าน capillary wall ไปที่ <b>interstitial fluid (IF)</b> ซึ่งล้อมรอบ cell",run:A=>{A.on("#a1cup").hl("#a1if").flow("a1p2",{n:5,col:WA,r:7,ms:1800,loop:true});}},
 {c:"สุดท้ายน้ำผ่าน cell membrane เข้า <b>ICF</b> ด้วย <b>osmosis</b> (ช่องที่ใหญ่ที่สุด)",run:A=>{A.on("#a1cup").hl("#a1icf").flow("a1p3",{n:6,col:WA,r:7,ms:2000,loop:true});}},
 {c:"สรุป: สิ่งที่เข้าร่างกาย (น้ำ เกลือ ยา) กระทบ <b>plasma ก่อน</b> · Claude Bernard: ร่างกายต้องรักษา internal environment ของ cell",run:A=>{A.on("#a1cup").on("#a1note").hl("#a1pl").pulse("#a1pl");}}
 ]},
{t:"Positive feedback: การคลอด",s:"สไลด์ 28–31",ix:["positive feedback เร่งให้ผลแรงขึ้นเรื่อย ๆ จนเหตุการณ์จบ ไม่ได้ดึงกลับ set point","เหมือนคนเชียร์ในสนาม ยิ่งตะโกน คนข้าง ๆ ยิ่งตะโกนตาม จนเกมจบ","ต่อจาก Positive feedback · เทียบกับ negative feedback ในหัวข้อ temperature (⭐#5)"],
 svg:`<circle cx="240" cy="150" r="92" fill="none" stroke="#2D4C78" stroke-width="10"/>
 ${P("a2loop","M240 58 A92 92 0 1 1 239.9 58")}
 <g id="a2n1"><rect x="168" y="30" width="144" height="40" rx="12" fill="#1E3A5F" stroke="#7FB8FF"/>${T(240,55,"Brain (hypothalamus)",{fs:12.5})}</g>
 <g id="a2n2"><rect x="330" y="130" width="130" height="40" rx="12" fill="#1E3A5F" stroke="#7FB8FF"/>${T(395,155,"หลั่ง oxytocin",{fs:13})}</g>
 <g id="a2n3"><rect x="168" y="232" width="144" height="40" rx="12" fill="#1E3A5F" stroke="#7FB8FF"/>${T(240,257,"uterus หดตัวแรงขึ้น",{fs:12.5})}</g>
 <g id="a2n4"><rect x="20" y="130" width="130" height="40" rx="12" fill="#1E3A5F" stroke="#7FB8FF"/>${T(85,149,"cervix ถูกยืด",{fs:13})}${T(85,164,"(stretch)",{fs:11,c:"#9FB4D3"})}</g>
 <g id="a2meter"><rect x="214" y="112" width="52" height="76" rx="8" fill="#0F1E33" stroke="#BFD3EE"/><rect id="a2bar" x="220" y="170" width="40" height="12" rx="4" fill="#F27D7D"/>${T(240,204,"แรงบีบ",{fs:11,c:"#BFD3EE"})}</g>
 <g id="a2done" style="opacity:0"><rect x="150" y="122" width="180" height="56" rx="14" fill="#5FD39A"/>${T(240,146,"คลอดแล้ว",{fs:16,c:"#0F1E33"})}${T(240,166,"วงจรหยุด",{fs:12,c:"#0F1E33"})}</g>`,
 steps:[
 {c:"ศีรษะทารกกด <b>cervix</b> → cervix ถูกยืด (stretch) → ส่งสัญญาณขึ้น brain",run:A=>{A.hl("#a2n4").flow("a2loop",{n:1,col:"#FFD36A",r:7,ms:2600,keep:false});}},
 {c:"brain สั่งหลั่ง <b>oxytocin</b> เข้ากระแสเลือด",run:A=>{A.hl("#a2n1").hl("#a2n2");}},
 {c:"oxytocin ทำให้ <b>uterus หดตัวแรงขึ้น</b> → ดันทารก → cervix ยืดมากขึ้นอีก",run:A=>{A.hl("#a2n3").to("#a2bar",0,-20,900);}},
 {c:"วงจรวนซ้ำ ผลแรงขึ้นทุกรอบ = <b>positive feedback</b> (เปลี่ยนไปทางเดิมมากขึ้น)",d:4200,run:A=>{["#a2n1","#a2n2","#a2n3","#a2n4"].forEach(s=>A.hl(s));A.to("#a2bar",0,-20,1).later(400,B=>B.to("#a2bar",0,-46,2600));A.flow("a2loop",{n:4,col:"#FFD36A",r:7,ms:1400,loop:true});}},
 {c:"ทารกคลอด → cervix ไม่ถูกยืด → <b>วงจรหยุด</b> · positive feedback จบเมื่อเหตุการณ์สิ้นสุด (เช่นเดียวกับ blood clot)",run:A=>{A.to("#a2bar",0,-46,1).on("#a2done");}}
 ]}
];

/* ---------- c02 ---------- */
ANS.c02=[
{t:"Protein ส่งออก: nucleus → ER → Golgi → นอก cell",s:"สไลด์ 56–71",ix:["ไล่เส้นทางของ protein ที่จะหลั่งออกนอก cell ตั้งแต่คำสั่งใน DNA จนถึง exocytosis","เหมือนสั่งของจากโรงงาน: สำนักงาน (nucleus) ส่งใบสั่ง → สายการผลิต (rough ER) → แผนกแพ็ก (Golgi) → รถส่งของ (vesicle) ออกประตู","ต่อจาก Nucleus & Ribosome · Membranous organelles"],
 svg:`<rect x="8" y="20" width="464" height="262" rx="40" fill="#13294A" stroke="#7FB8FF" stroke-width="3" id="b1mem"/>
 <circle cx="80" cy="150" r="52" fill="#2D4C78" stroke="#BFD3EE" stroke-width="2"/>${T(80,146,"Nucleus",{fs:14})}${T(80,163,"DNA → mRNA",{fs:11,c:"#BFD3EE"})}
 <path d="M150 95 q20 -14 40 0 q20 14 40 0 M150 125 q20 -14 40 0 q20 14 40 0 M150 155 q20 -14 40 0 q20 14 40 0" fill="none" stroke="#B79CF2" stroke-width="7" stroke-linecap="round" id="b1er"/>
 ${T(190,186,"Rough ER",{fs:13})}<g id="b1rib">${[0,1,2,3,4].map(i=>`<circle cx="${152+i*19}" cy="${86+(i%2)*4}" r="4" fill="#FFD36A"/>`).join("")}</g>
 <path d="M286 92 q30 -10 60 0 M282 116 q34 -10 68 0 M286 140 q30 -10 60 0" fill="none" stroke="#F2A541" stroke-width="8" stroke-linecap="round" id="b1go"/>
 ${T(316,170,"Golgi",{fs:13})}${T(270,78,"cis",{fs:11,c:"#9FB4D3"})}${T(362,158,"trans",{fs:11,c:"#9FB4D3"})}
 ${P("b1p1","M120 140 C135 120 145 110 160 100")}${P("b1p2","M200 140 C240 150 255 130 284 120")}${P("b1p3","M300 92 C318 106 330 124 346 140")}${P("b1p4","M356 150 C390 170 430 160 474 150")}
 <g id="b1out" style="opacity:0">${T(430,236,"exocytosis",{fs:13,c:"#5FD39A"})}</g>`,
 steps:[
 {c:"ใน <b>nucleus</b>: DNA ถูก transcribe เป็น <b>mRNA</b> แล้วออกทาง nucleopore",run:A=>A.flow("b1p1",{n:3,col:"#BFD3EE",r:5,ms:1600,loop:true})},
 {c:"<b>Ribosome</b> แปล mRNA · protein ที่จะส่งออกมี signal sequence → <b>SRP</b> พา ribosome ไปเกาะ <b>rough ER</b>",run:A=>{A.hl("#b1rib").hl("#b1er").pulse("#b1rib");}},
 {c:"protein ถูกห่อใน <b>vesicle</b> ส่งจาก ER ไป <b>Golgi ด้าน cis</b>",run:A=>A.flow("b1p2",{n:3,col:"#B79CF2",r:8,ms:1800,loop:true})},
 {c:"Golgi <b>modify · package · distribute</b> จากด้าน cis ไป <b>trans</b>",run:A=>{A.hl("#b1go").flow("b1p3",{n:3,col:"#F2A541",r:7,ms:1600,loop:true});}},
 {c:"secretory vesicle ไปหลอมกับ cell membrane = <b>exocytosis</b> · แบบ <b>constitutive</b> (หลั่งตลอด) หรือ <b>regulated</b> (รอสัญญาณ)",run:A=>{A.on("#b1out").flow("b1p4",{n:3,col:"#5FD39A",r:9,ms:1800,loop:true});}}
 ]},
{t:"Lysosome ย่อยสิ่งแปลกปลอม",s:"สไลด์ 59–71",ix:["ดูการกินเชื้อ (phagocytosis) แล้วให้ lysosome ที่เป็นกรดย่อยสลาย","lysosome เหมือนถังขยะที่มีน้ำย่อย ต้องปั๊มกรดเข้าไปก่อน น้ำย่อยถึงจะทำงาน","ต่อจาก Membranous organelles · Endocytosis (บท 03)"],
 svg:`<path d="M8 40 H472" stroke="#7FB8FF" stroke-width="6" id="b2mem"/>${T(410,30,"cell membrane",{fs:11,c:"#9FB4D3"})}${T(60,28,"นอก cell",{fs:12,c:"#9FB4D3"})}${T(60,64,"ใน cell",{fs:12,c:"#9FB4D3"})}
 <g id="b2bac"><ellipse cx="240" cy="14" rx="22" ry="11" fill="#5FD39A"/>${T(240,18,"เชื้อ",{fs:10,c:"#0F1E33"})}</g>
 <g id="b2phago" style="opacity:0"><circle cx="240" cy="120" r="30" fill="none" stroke="#7FB8FF" stroke-width="4"/><ellipse id="b2bac2" cx="240" cy="120" rx="18" ry="9" fill="#5FD39A"/>${T(240,168,"phagosome",{fs:12})}</g>
 <g id="b2lys"><circle cx="380" cy="210" r="34" fill="#4A2D6B" stroke="#B79CF2" stroke-width="4"/>${T(380,206,"Lysosome",{fs:12})}${T(380,222,"enzyme",{fs:10,c:"#D9CCF7"})}</g>
 ${P("b2ph","M240 14 C240 40 240 80 240 120")}${P("b2h","M300 260 C330 250 350 240 368 228")}
 <g id="b2ph5" style="opacity:0"><rect x="198" y="236" width="92" height="30" rx="8" fill="#FFD36A"/>${T(244,256,"pH 5.0",{fs:14,c:"#0F1E33"})}</g>
 <g id="b2done" style="opacity:0">${T(240,215,"ย่อยแล้ว → ใช้ซ้ำ",{fs:14,c:"#5FD39A"})}</g>`,
 steps:[
 {c:"เชื้อโรคอยู่นอก cell · cell ยื่น membrane ออกไปโอบ = <b>phagocytosis</b> (การกิน)",run:A=>A.pulse("#b2bac")},
 {c:"membrane ห่อเชื้อเข้ามาเป็น <b>phagosome</b> (vesicle) ใน cell",run:A=>{A.off("#b2bac").on("#b2phago");}},
 {c:"<b>Lysosome</b> ปั๊ม H⁺ เข้าไปจนเป็นกรด <b>pH 5.0</b> · enzyme ในนั้นทำงานได้ดีที่ pH นี้",run:A=>{A.off("#b2bac").on("#b2phago").on("#b2ph5").flow("b2h",{n:4,col:"#F27D7D",r:6,ms:1400,loop:true,lab:"H⁺",fs:7});}},
 {c:"phagosome หลอมกับ lysosome → enzyme <b>ย่อยสลาย</b>เชื้อ",run:A=>{A.off("#b2bac").on("#b2phago").on("#b2ph5").to("#b2lys",-140,-90,1400).later(1200,B=>B.off("#b2bac2"));}},
 {c:"ได้สารที่ใช้ซ้ำได้ · lysosome ยังทำ <b>autophagy</b> (ย่อย organelle ที่เสื่อม) และ <b>autolysis</b>",run:A=>{A.off("#b2bac").on("#b2phago").off("#b2bac2").on("#b2ph5").to("#b2lys",-140,-90,1).on("#b2done");}}
 ]}
];

/* ---------- c03 ---------- */
ANS.c03=[
{t:"Na⁺/K⁺ ATPase ทีละรอบ",s:"สไลด์ 114–119",ix:["ดู pump ใช้ ATP ขน 3 Na⁺ ออก และ 2 K⁺ เข้า สวน concentration gradient","เหมือนประตูหมุนที่ต้องหยอดเหรียญ (ATP): หมุนหนึ่งรอบ ส่งคน 3 คนออก และรับ 2 คนเข้า","ต่อจาก Active transport · electrogenic pump (บท 05)"],
 svg:`${T(60,30,"นอก cell",{fs:13,c:"#9FB4D3"})}${T(60,284,"ใน cell",{fs:13,c:"#9FB4D3"})}
 <rect x="0" y="128" width="480" height="44" fill="#2D4C78"/>
 <g id="c1pump"><rect x="200" y="104" width="80" height="92" rx="20" fill="#5B86BD" stroke="#BFD3EE" stroke-width="2"/>${T(240,145,"Na⁺/K⁺",{fs:13})}${T(240,162,"ATPase",{fs:12})}</g>
 ${ION(380,60,"K⁺",K)}${ION(410,84,"K⁺",K)}${ION(350,90,"Na⁺",NA)}${ION(420,40,"Na⁺",NA)}
 ${ION(90,226,"Na⁺",NA)}${ION(130,246,"K⁺",K)}${ION(160,270,"K⁺",K)}
 <g id="c1na">${ION(214,214,"Na⁺",NA)}${ION(240,226,"Na⁺",NA)}${ION(266,214,"Na⁺",NA)}</g>
 <g id="c1k" style="opacity:0">${ION(222,84,"K⁺",K)}${ION(258,84,"K⁺",K)}</g>
 <g id="c1atp"><rect x="300" y="210" width="56" height="26" rx="8" fill="${ATP}"/>${T(328,228,"ATP",{fs:13,c:"#0F1E33"})}</g>
 <g id="c1adp" style="opacity:0"><rect x="300" y="210" width="80" height="26" rx="8" fill="#9FB4D3"/>${T(340,228,"ADP + Pᵢ",{fs:12,c:"#0F1E33"})}</g>
 <g id="c1cnt" style="opacity:0"><rect x="320" y="250" width="150" height="40" rx="10" fill="#FFD36A"/>${T(395,268,"ออก 3+ · เข้า 2+",{fs:13,c:"#0F1E33"})}${T(395,284,"→ ใน cell ลบขึ้น",{fs:11,c:"#0F1E33"})}</g>
 ${P("c1po","M240 220 C240 160 240 120 240 60")}${P("c1pi","M240 60 C240 120 240 170 240 230")}`,
 steps:[
 {c:"ใน cell มี <b>Na⁺ ต่ำ K⁺ สูง</b> · นอก cell กลับกัน · pump เปิดด้านใน รับ <b>3 Na⁺</b>",run:A=>A.hl("#c1na").pulse("#c1na")},
 {c:"pump ใช้ <b>ATP → ADP + Pᵢ</b> (phosphorylation) → เปลี่ยนรูปร่าง หันไปด้านนอก",run:A=>{A.off("#c1atp").on("#c1adp").hl("#c1pump");}},
 {c:"ปล่อย <b>3 Na⁺ ออกนอก cell</b> สวน concentration gradient (primary active transport)",run:A=>{A.off("#c1atp").on("#c1adp").to("#c1na",0,-150,1400).later(1400,B=>B.off("#c1na"));}},
 {c:"รับ <b>2 K⁺</b> จากด้านนอก → ปล่อย Pᵢ → กลับรูปเดิม → <b>K⁺ เข้า cell</b>",run:A=>{A.off("#c1atp").on("#c1adp").off("#c1na").on("#c1k").later(600,B=>B.to("#c1k",0,140,1400));}},
 {c:"ทำซ้ำต่อเนื่อง ใช้ ~40% ของ ATP ใน cell · บวกออกมากกว่าเข้า = <b>electrogenic</b> · <b>digitalis</b> ยับยั้ง pump นี้",d:4000,run:A=>{A.off("#c1na").on("#c1cnt").flow("c1po",{n:3,col:NA,r:9,ms:1500,loop:true,lab:"Na⁺",fs:8}).flow("c1pi",{n:2,col:K,r:9,ms:1500,loop:true,lab:"K⁺",fs:8});}}
 ]},
{t:"ดูดซึม glucose ที่ลำไส้ (SGLT1)",s:"สไลด์ 114–126",ix:["glucose เข้า cell ลำไส้ทาง SGLT1 โดยอาศัย Na⁺ gradient ที่ Na⁺/K⁺ pump สร้างไว้ แล้วออกสู่เลือดแบบ facilitated","เหมือนพายเรือล่องตามน้ำ (Na⁺) แล้วพาผู้โดยสาร (glucose) ไปด้วย · คนสูบน้ำขึ้นต้นน้ำคือ pump","ต่อจาก Active transport · Transepithelial · ⭐#10–11"],
 svg:`<rect x="140" y="40" width="200" height="220" rx="18" fill="#13294A" stroke="#7FB8FF" stroke-width="3"/>
 ${T(70,30,"Lumen ลำไส้",{fs:13,c:"#9FB4D3"})}${T(410,30,"เลือด",{fs:13,c:"#9FB4D3"})}${T(240,30,"intestinal cell",{fs:12,c:"#9FB4D3"})}
 ${T(140,284,"apical",{fs:11,c:"#9FB4D3"})}${T(340,284,"basolateral",{fs:11,c:"#9FB4D3"})}
 <g id="c2pump"><rect x="324" y="176" width="32" height="56" rx="10" fill="#5B86BD"/>${T(340,250,"Na⁺/K⁺ pump",{fs:11})}</g>
 <g id="c2sg"><rect x="124" y="90" width="32" height="56" rx="10" fill="#B07AD9"/>${T(110,80,"SGLT1",{fs:12})}</g>
 <g id="c2gt"><rect x="324" y="90" width="32" height="56" rx="10" fill="#5FD39A"/>${T(392,80,"GLUT",{fs:12})}</g>
 ${P("c2pn","M300 204 C330 204 360 204 420 204")}${P("c2sn","M40 110 C100 110 150 112 220 130")}${P("c2sg1","M40 134 C100 134 150 128 220 140")}${P("c2gl","M230 130 C280 120 320 118 430 118")}
 ${T(240,250,"Na⁺ ใน cell ต่ำ",{fs:12,c:"#F2A541",id:"c2low",h:1})}`,
 steps:[
 {c:"ด้าน basolateral: <b>Na⁺/K⁺ ATPase</b> ปั๊ม Na⁺ ออก → Na⁺ ใน cell ต่ำ (<b>primary</b> active · ⭐#11)",run:A=>{A.hl("#c2pump").on("#c2low").flow("c2pn",{n:3,col:NA,r:8,ms:1600,loop:true,lab:"Na⁺",fs:7});}},
 {c:"ด้าน apical: <b>SGLT1</b> พา <b>Na⁺ กับ glucose</b> เข้าพร้อมกัน (symport) · Na⁺ ไหลตาม gradient ลาก glucose สวน gradient = <b>secondary</b> active (⭐#10)",run:A=>{A.on("#c2low").hl("#c2sg").flow("c2sn",{n:3,col:NA,r:8,ms:1800,loop:true,lab:"Na⁺",fs:7}).flow("c2sg1",{n:3,col:GL,r:8,ms:1800,loop:true,lab:"Glc",fs:7});}},
 {c:"glucose สะสมใน cell → ออกสู่เลือดทาง <b>GLUT</b> ด้าน basolateral แบบ <b>facilitated</b> (ไม่ใช้ ATP)",run:A=>{A.on("#c2low").hl("#c2gt").flow("c2gl",{n:3,col:GL,r:8,ms:1800,loop:true,lab:"Glc",fs:7});}},
 {c:"ทั้งระบบพร้อมกัน: ถ้า pump หยุด (เช่น ขาด ATP) Na⁺ gradient หาย → SGLT1 ดูด glucose ไม่ได้",d:4200,run:A=>{A.on("#c2low");A.flow("c2pn",{n:3,col:NA,r:8,ms:1600,loop:true,lab:"Na⁺",fs:7}).flow("c2sn",{n:3,col:NA,r:8,ms:1800,loop:true,lab:"Na⁺",fs:7}).flow("c2sg1",{n:3,col:GL,r:8,ms:1800,loop:true,lab:"Glc",fs:7}).flow("c2gl",{n:3,col:GL,r:8,ms:1800,loop:true,lab:"Glc",fs:7});}}
 ]}
];
})();
