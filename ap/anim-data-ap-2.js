/* ▶ Animations in Explore · A&P 04–06 */
window.ANS=window.ANS||{};
(function(){
const T=ANS.ionT,ION=ANS.ION,P=ANS.P;
const NA="#F2A541",K="#B79CF2",CA="#5FD39A",AMP="#FFD36A";
const MEM=(y)=>`<rect x="0" y="${y}" width="480" height="36" fill="#2D4C78"/>`;

/* ---------- c04 ---------- */
ANS.c04=[
{t:"cAMP cascade: ขยายสัญญาณ",s:"สไลด์ 158–177",ix:["ดูว่า ligand ตัวเดียวที่จับ GPCR ทำให้เกิด cAMP จำนวนมาก แล้ว PKA ไป phosphorylate protein ปลายทาง","เหมือนโทรศัพท์ต่อกันเป็นทอด: คน 1 คนโทรบอก 3 คน แต่ละคนโทรต่ออีกหลายคน ข่าวจึงกระจายเร็วและกว้าง","ต่อจาก GPCR & G protein cycle · cAMP & PKA · ⭐#18, #20"],
 svg:`${T(60,24,"นอก cell",{fs:12,c:"#9FB4D3"})}${T(60,104,"ใน cell",{fs:12,c:"#9FB4D3"})}${MEM(52)}
 <g id="d1lig"><polygon points="96,10 110,34 82,34" fill="#F27D7D"/>${T(126,28,"ligand",{fs:11,a:"start"})}</g>
 <g id="d1r"><rect x="80" y="40" width="34" height="60" rx="10" fill="#B07AD9"/>${T(97,118,"GPCR",{fs:12})}</g>
 <g id="d1g"><circle cx="148" cy="100" r="16" fill="#F2A541"/>${T(148,104,"Gαs",{fs:10,c:"#0F1E33"})}</g>
 <g id="d1gdp">${T(148,138,"GDP",{fs:11,c:"#BFD3EE"})}</g><g id="d1gtp" style="opacity:0">${T(148,138,"GTP",{fs:11,c:"#FFD36A"})}</g>
 <g id="d1ac"><rect x="230" y="40" width="44" height="60" rx="10" fill="#5B86BD"/>${T(284,30,"adenylyl cyclase (AC)",{fs:11,a:"start"})}</g>
 ${P("d1c1","M252 104 C230 160 200 190 160 220")}${P("d1c2","M252 104 C252 160 252 190 252 222")}${P("d1c3","M252 104 C280 160 310 190 340 220")}
 <g id="d1pka" style="opacity:0"><rect x="196" y="228" width="112" height="34" rx="10" fill="#2E9E6A"/>${T(252,250,"PKA ทำงาน",{fs:13,c:"#fff"})}</g>
 <g id="d1tgt" style="opacity:0"><rect x="340" y="230" width="98" height="30" rx="8" fill="#1E3A5F" stroke="#BFD3EE"/>${T(389,250,"target protein",{fs:11})}<circle cx="440" cy="232" r="11" fill="#FFD36A"/>${T(440,236,"P",{fs:11,c:"#0F1E33"})}</g>
 <g id="d1pde" style="opacity:0"><rect x="22" y="232" width="126" height="44" rx="10" fill="#C9343A"/>${T(85,250,"PDE สลาย cAMP",{fs:11,c:"#fff"})}${T(85,266,"caffeine ยับยั้ง PDE",{fs:10,c:"#FFE2E2"})}</g>`,
 steps:[
 {c:"<b>ligand</b> (เช่น adrenaline · glucagon) มาจับ <b>GPCR</b> ซึ่งมี 7 transmembrane domains (⭐#17)",run:A=>{A.to("#d1lig",0,22,1000);}},
 {c:"G protein ปล่อย <b>GDP</b> รับ <b>GTP</b> → <b>Gαs-GTP</b> แยกตัวออกมา (⭐#18)",run:A=>{A.to("#d1lig",0,22,1).off("#d1gdp").on("#d1gtp").to("#d1g",50,0,900);}},
 {c:"Gαs กระตุ้น <b>adenylyl cyclase</b>: ATP → <b>cAMP</b> จำนวนมาก = การขยายสัญญาณ (amplification)",d:3400,run:A=>{A.to("#d1lig",0,22,1).off("#d1gdp").on("#d1gtp").to("#d1g",50,0,1).hl("#d1ac").flow("d1c1",{n:4,col:AMP,r:6,ms:1600,loop:true}).flow("d1c2",{n:4,col:AMP,r:6,ms:1600,loop:true}).flow("d1c3",{n:4,col:AMP,r:6,ms:1600,loop:true});}},
 {c:"cAMP กระตุ้น <b>PKA</b> → PKA <b>phosphorylate</b> target protein → ผล เช่น หัวใจเต้นแรงขึ้น (β₁) bronchi ขยาย (β₂)",run:A=>{A.to("#d1lig",0,22,1).off("#d1gdp").on("#d1gtp").to("#d1g",50,0,1).on("#d1pka").on("#d1tgt").pulse("#d1pka");}},
 {c:"<b>PDE</b> สลาย cAMP เพื่อหยุดสัญญาณ · <b>theophylline · caffeine</b> ยับยั้ง PDE → cAMP ↑ อยู่นาน (⭐#20) · GTPase ของ Gα ปิดตัวเอง",run:A=>{A.to("#d1lig",0,22,1).on("#d1gtp").off("#d1gdp").to("#d1g",50,0,1).on("#d1pka").on("#d1tgt").on("#d1pde");}}
 ]},
{t:"Gq: IP₃ เปิดคลัง Ca²⁺",s:"สไลด์ 165–188",ix:["ดูเส้นทาง Gq → PLC ตัด PIP₂ เป็น IP₃ กับ DAG → Ca²⁺ ไหลออกจาก ER → PKC ทำงาน","ER เหมือนเขื่อนเก็บ Ca²⁺ · IP₃ คือกุญแจเปิดประตูเขื่อน · DAG รออยู่ที่ membrane กับ Ca²⁺ เพื่อปลุก PKC","ต่อจาก IP₃, DAG & Ca²⁺ · ⭐#19"],
 svg:`${T(60,24,"นอก cell",{fs:12,c:"#9FB4D3"})}${MEM(52)}
 <g id="d2lig"><polygon points="70,10 84,34 56,34" fill="#F27D7D"/></g>
 <rect x="54" y="40" width="32" height="60" rx="10" fill="#B07AD9"/>${T(70,118,"GPCR",{fs:11})}
 <g id="d2gq"><circle cx="118" cy="100" r="15" fill="#F2A541"/>${T(118,104,"Gq",{fs:10,c:"#0F1E33"})}</g>
 <g id="d2plc"><rect x="170" y="44" width="46" height="52" rx="10" fill="#5B86BD"/>${T(193,118,"PLC",{fs:12})}</g>
 <g id="d2pip"><rect x="236" y="60" width="54" height="20" rx="6" fill="#D9CCF7"/>${T(263,75,"PIP₂",{fs:11,c:"#0F1E33"})}</g>
 <g id="d2dag" style="opacity:0"><rect x="236" y="60" width="54" height="20" rx="6" fill="#FFD36A"/>${T(263,75,"DAG",{fs:11,c:"#0F1E33"})}</g>
 <g id="d2er"><path d="M300 200 q40 -30 80 0 q40 30 80 0 v70 h-160 z" fill="#3D2B5C" stroke="#B79CF2" stroke-width="3"/>${T(380,262,"ER (เก็บ Ca²⁺)",{fs:12})}</g>
 ${[0,1,2,3,4].map(i=>ION(330+i*24,232,"Ca",CA)).join("")}
 <g id="d2ip3" style="opacity:0"><circle cx="300" cy="118" r="14" fill="#7FB8FF"/>${T(300,122,"IP₃",{fs:10,c:"#0F1E33"})}</g>
 ${P("d2ca1","M340 214 C300 190 260 170 220 150")}${P("d2ca2","M380 210 C360 180 330 160 300 140")}
 <g id="d2pkc" style="opacity:0"><rect x="150" y="140" width="96" height="34" rx="10" fill="#2E9E6A"/>${T(198,162,"PKC ทำงาน",{fs:13,c:"#fff"})}</g>
 <g id="d2cam" style="opacity:0">${T(24,206,"Ca²⁺ จับ calmodulin",{fs:12,a:"start"})}${T(24,226,"→ MLCK → smooth muscle",{fs:12,a:"start"})}${T(24,246,"Ca²⁺ จับ troponin C",{fs:12,a:"start"})}${T(24,266,"→ skeletal muscle",{fs:12,a:"start"})}</g>`,
 steps:[
 {c:"ligand จับ GPCR → <b>Gαq</b> ทำงาน (เช่น α₁ receptor)",run:A=>{A.to("#d2lig",0,22,900);}},
 {c:"Gq กระตุ้น <b>phospholipase C (PLC)</b> ที่ membrane",run:A=>{A.to("#d2lig",0,22,1).to("#d2gq",40,0,900).hl("#d2plc");}},
 {c:"PLC ตัด <b>PIP₂</b> → <b>DAG</b> (อยู่ที่ membrane) + <b>IP₃</b> (ลอยเข้า cytosol) (⭐#19)",run:A=>{A.to("#d2lig",0,22,1).to("#d2gq",40,0,1).off("#d2pip").on("#d2dag").on("#d2ip3").to("#d2ip3",60,70,1400);}},
 {c:"IP₃ เปิด Ca²⁺ channel ที่ <b>ER</b> → <b>Ca²⁺</b> ใน cytosol ↑ (ขณะพัก &lt;10⁻⁷ M)",d:3400,run:A=>{A.to("#d2lig",0,22,1).to("#d2gq",40,0,1).off("#d2pip").on("#d2dag").on("#d2ip3").to("#d2ip3",60,70,1).flow("d2ca1",{n:4,col:CA,r:7,ms:1600,loop:true}).flow("d2ca2",{n:4,col:CA,r:7,ms:1700,loop:true});}},
 {c:"<b>DAG + Ca²⁺</b> → <b>PKC</b> · Ca²⁺ ยังจับ <b>calmodulin</b> (smooth muscle) และ <b>troponin C</b> (skeletal muscle)",run:A=>{A.to("#d2lig",0,22,1).to("#d2gq",40,0,1).off("#d2pip").on("#d2dag").on("#d2ip3").to("#d2ip3",60,70,1).on("#d2pkc").on("#d2cam").pulse("#d2pkc");}}
 ]}
];

/* ---------- c05 ---------- */
ANS.c05=[
{t:"RMP เกิดขึ้นได้อย่างไร",s:"สไลด์ 223–232",ix:["ดูว่า K⁺ รั่วออกทาง leak channel ทิ้ง Prot⁻ ไว้ใน cell จนศักย์ในเซลล์เป็นลบ และ pump รักษา gradient ไว้","เหมือนห้องที่คนใส่เสื้อสีบวกเดินออกไปได้ แต่คนเสื้อสีลบออกไม่ได้ ห้องจึงเหลือแต่สีลบ","ต่อจาก กลไกการเกิด RMP · Electrogenic pump"],
 svg:`${T(70,24,"นอก cell",{fs:12,c:"#9FB4D3"})}${T(70,284,"ใน cell",{fs:12,c:"#9FB4D3"})}${MEM(132)}
 <rect x="226" y="126" width="28" height="48" rx="8" fill="#B79CF2"/>${T(240,196,"K⁺ leak channel",{fs:11})}
 <g id="e1kin">${ION(150,230,"K⁺",K)}${ION(190,250,"K⁺",K)}${ION(230,226,"K⁺",K)}${ION(280,250,"K⁺",K)}${ION(320,230,"K⁺",K)}</g>
 ${[0,1,2,3].map(i=>`<g><rect x="${130+i*60}" y="262" width="34" height="18" rx="5" fill="#C9343A"/><text x="${147+i*60}" y="275" font-size="10" font-weight="700" fill="#fff" text-anchor="middle">Prot⁻</text></g>`).join("")}
 ${ION(380,80,"Na⁺",NA)}${ION(430,100,"Na⁺",NA)}${ION(340,100,"Na⁺",NA)}
 ${P("e1out","M240 230 C240 180 240 140 240 70")}
 <g id="e1vm"><rect x="388" y="168" width="84" height="74" rx="12" fill="#0F1E33" stroke="#BFD3EE"/>${T(430,190,"Vm",{fs:12,c:"#BFD3EE"})}<text id="e1v" x="430" y="222" font-size="22" font-weight="700" fill="#FFD36A" text-anchor="middle">0</text>${T(430,240,"mV",{fs:10,c:"#BFD3EE"})}</g>
 <g id="e1sign" style="opacity:0">${T(40,180,"+ + + +",{fs:15,c:"#F2A541",a:"start"})}${T(40,228,"− − − −",{fs:15,c:"#7FB8FF",a:"start"})}</g>
 <g id="e1hk" style="opacity:0"><rect x="300" y="14" width="172" height="44" rx="10" fill="#FFD36A"/>${T(386,32,"K⁺ นอก cell ↑",{fs:12,c:"#0F1E33"})}${T(386,50,"→ RMP ลบน้อยลง",{fs:12,c:"#0F1E33"})}</g>
 <g id="e1pump" style="opacity:0"><rect x="300" y="122" width="62" height="56" rx="14" fill="#5B86BD"/>${T(331,146,"pump",{fs:11})}${T(331,162,"3 Na⁺ / 2 K⁺",{fs:9})}</g>`,
 steps:[
 {c:"ใน cell มี <b>K⁺ สูง</b> และ <b>protein anion (Prot⁻)</b> · นอก cell มี Na⁺ สูง · เริ่มที่ศักย์ 0",run:A=>A.hl("#e1kin")},
 {c:"ขณะพัก membrane ยอมให้ <b>K⁺ ผ่านได้มากที่สุด</b> (K⁺ leak channel) → K⁺ แพร่ออกตาม concentration gradient",d:3200,run:A=>A.flow("e1out",{n:4,col:K,r:9,ms:1700,loop:true,lab:"K⁺",fs:8})},
 {c:"<b>Prot⁻ ออกไม่ได้</b> → ประจุบวกนอก cell มากขึ้น ใน cell ลบมากขึ้น → Vm ลดลงจนแรงไฟฟ้าดึง K⁺ กลับพอดี",d:3200,run:A=>{A.on("#e1sign").num("#e1v",0,-70,2400).flow("e1out",{n:2,col:K,r:9,ms:2400,loop:true,lab:"K⁺",fs:8});}},
 {c:"<b>Na⁺/K⁺ pump</b> (3 Na⁺ ออก 2 K⁺ เข้า) รักษา gradient และทำให้ใน cell ลบขึ้นเล็กน้อย · <b>RMP ≈ −70 mV</b> ใกล้ E_K",run:A=>{A.on("#e1sign").num("#e1v",-70,-70,1).on("#e1pump").pulse("#e1pump");}},
 {c:"<b>Hyperkalemia</b> (K⁺ นอก cell ↑) → K⁺ แพร่ออกน้อยลง → RMP <b>ลบน้อยลง</b> = depolarization (⭐#31)",run:A=>{A.on("#e1sign").on("#e1pump").txt("#e1v","−70↗").on("#e1hk").hl("#e1vm");}}
 ]},
{t:"Nernst: ชักเย่อ 2 แรง",s:"สไลด์ 216–219",ix:["equilibrium potential คือจุดที่แรงจาก concentration gradient เท่ากับแรงจาก electrical gradient พอดี","เหมือนชักเย่อ: ทีม concentration ดึงออก ทีมไฟฟ้าดึงกลับ จุดที่เชือกหยุดนิ่งคือ Nernst potential","ต่อจาก Nernst equation · ⭐#27"],
 svg:`${T(240,26,"K⁺ ใน 150 mM · นอก 3 mM",{fs:14,c:"#BFD3EE"})}
 <rect x="40" y="130" width="400" height="12" rx="6" fill="#BFD3EE"/>
 <g id="f1rope"><rect x="226" y="112" width="28" height="48" rx="6" fill="#FFD36A"/></g>
 <g id="f1c"><rect x="290" y="60" width="160" height="40" rx="10" fill="#B79CF2"/>${T(370,85,"concentration →",{fs:13,c:"#0F1E33"})}</g>
 <g id="f1e" style="opacity:0"><rect x="30" y="170" width="160" height="40" rx="10" fill="#7FB8FF"/>${T(110,195,"← electrical",{fs:13,c:"#0F1E33"})}</g>
 <g id="f1eq" style="opacity:0"><rect x="70" y="226" width="340" height="56" rx="12" fill="#FFD36A"/>${T(240,250,"E_K = −(61.5/1) · log(150/3)",{fs:13,c:"#0F1E33"})}${T(240,272,"≈ −104.5 mV",{fs:15,c:"#0F1E33"})}</g>`,
 steps:[
 {c:"K⁺ ใน cell สูงกว่านอก cell 50 เท่า → <b>concentration gradient</b> ดัน K⁺ ออก",run:A=>{A.hl("#f1c").to("#f1rope",90,0,1400);}},
 {c:"K⁺ ออกไปทิ้งประจุลบไว้ → ใน cell ลบ → <b>electrical gradient</b> ดึง K⁺ กลับ",run:A=>{A.to("#f1rope",90,0,1).on("#f1e").hl("#f1e").to("#f1rope",30,0,1400);}},
 {c:"สองแรงเท่ากันพอดี → <b>net flux = 0</b> · ศักย์ ณ จุดนี้คือ <b>equilibrium (Nernst) potential</b>",run:A=>{A.on("#f1e").to("#f1rope",0,0,1200);}},
 {c:"คำนวณที่ 37 °C: Eₓ = −(61.5/z) · log([X]ᵢₙ/[X]ₒᵤₜ) → <b>E_K ≈ −104.5 mV</b> · ion ประจุลบ (Cl⁻) ใช้ z = −1",run:A=>{A.on("#f1e").on("#f1eq");}}
 ]}
];

/* ---------- c06 ---------- */
ANS.c06=[
{t:"AP บนกราฟ คู่กับ channel",s:"สไลด์ 10–38",ix:["ดูกราฟ action potential ไปพร้อมกับการเปิดปิดของ Na⁺ และ K⁺ channel ทีละช่วง","เหมือนคลื่นในสนามบอล: Na⁺ คนลุกขึ้น (ขึ้น) · K⁺ คนนั่งลง (ลง) · นั่งเลยไปนิดคือ undershoot","ต่อจาก กลไก AP: Na⁺ & K⁺ channels · Refractory period"],
 svg:`<g>${T(26,24,"Vm (mV)",{fs:11,c:"#9FB4D3",a:"start"})}
 <line x1="40" y1="30" x2="40" y2="200" stroke="#5B86BD"/><line x1="40" y1="200" x2="300" y2="200" stroke="#5B86BD"/>
 <line x1="40" y1="70" x2="300" y2="70" stroke="#5B86BD" stroke-dasharray="3 4"/>${T(36,74,"0",{fs:10,c:"#9FB4D3",a:"end"})}
 <line x1="40" y1="150" x2="300" y2="150" stroke="#F27D7D" stroke-dasharray="3 4"/>${T(36,154,"−55",{fs:10,c:"#F27D7D",a:"end"})}
 <line x1="40" y1="172" x2="300" y2="172" stroke="#5B86BD" stroke-dasharray="3 4"/>${T(36,176,"−70",{fs:10,c:"#9FB4D3",a:"end"})}</g>
 <path id="g1a" d="M40 172 H90" fill="none" stroke="#FFD36A" stroke-width="4" style="opacity:0"/>
 <path id="g1b" d="M90 172 L110 150" fill="none" stroke="#FFD36A" stroke-width="4" style="opacity:0"/>
 <path id="g1c" d="M110 150 C118 100 124 60 134 48" fill="none" stroke="#FFD36A" stroke-width="4" style="opacity:0"/>
 <path id="g1d" d="M134 48 C146 70 156 140 168 186" fill="none" stroke="#FFD36A" stroke-width="4" style="opacity:0"/>
 <path id="g1e" d="M168 186 C190 194 220 176 290 172" fill="none" stroke="#FFD36A" stroke-width="4" style="opacity:0"/>
 <rect x="320" y="30" width="150" height="240" rx="14" fill="#13294A" stroke="#5B86BD"/>
 ${T(395,54,"channel",{fs:12,c:"#9FB4D3"})}
 <g><rect x="345" y="70" width="40" height="60" rx="8" fill="#3B2A12" stroke="#F2A541" stroke-width="2" id="g1na"/>${T(365,148,"Na⁺",{fs:12,c:"#F2A541"})}<text id="g1nat" x="365" y="168" font-size="10" font-weight="600" fill="#BFD3EE" text-anchor="middle">ปิด</text></g>
 <g><rect x="405" y="70" width="40" height="60" rx="8" fill="#2A2140" stroke="#B79CF2" stroke-width="2" id="g1k"/>${T(425,148,"K⁺",{fs:12,c:"#B79CF2"})}<text id="g1kt" x="425" y="168" font-size="10" font-weight="600" fill="#BFD3EE" text-anchor="middle">ปิด</text></g>
 ${P("g1in","M365 40 C365 70 365 110 365 200")}${P("g1out","M425 200 C425 140 425 100 425 40")}
 <g id="g1stim" style="opacity:0">${T(100,228,"stimulus",{fs:12,c:"#F27D7D"})}</g>`,
 steps:[
 {c:"<b>Resting</b> −70 mV · Na⁺ channel: activation gate (m) <b>ปิด</b> inactivation gate (h) <b>เปิด</b> · K⁺ channel ปิด",run:A=>A.draw("#g1a",900)},
 {c:"stimulus ทำให้ depolarize ถึง <b>threshold ≈ −55 mV</b>",run:A=>{A.draw("#g1a",1).on("#g1stim").draw("#g1b",900);}},
 {c:"<b>Depolarization</b>: m gate เปิด → <b>Na⁺ วิ่งเข้า</b> อย่างเร็ว → ศักย์เป็นบวก (overshoot)",run:A=>{A.draw("#g1a",1).draw("#g1b",1).draw("#g1c",1100).txt("#g1nat","เปิด").hl("#g1na").flow("g1in",{n:4,col:"#F2A541",r:7,ms:1100,loop:true});}},
 {c:"<b>Repolarization</b>: h gate ปิด (Na⁺ inactivation) · <b>K⁺ channel (slow) เปิด → K⁺ ออก</b>",run:A=>{["#g1a","#g1b","#g1c"].forEach(s=>A.draw(s,1));A.draw("#g1d",1300).txt("#g1nat","inactivate").txt("#g1kt","เปิด").hl("#g1k").flow("g1out",{n:4,col:"#B79CF2",r:7,ms:1300,loop:true});}},
 {c:"K⁺ channel ปิดช้า → <b>undershoot</b> ต่ำกว่า RMP แล้วกลับสู่ −70 · ช่วง Na⁺ inactivation = <b>refractory period</b>",run:A=>{["#g1a","#g1b","#g1c","#g1d"].forEach(s=>A.draw(s,1));A.draw("#g1e",1300).txt("#g1nat","ปิด").txt("#g1kt","ปิด (ช้า)");}}
 ]},
{t:"AP วิ่งทางเดียวตาม axon",s:"สไลด์ 25–46",ix:["AP เคลื่อนไปข้างหน้าด้วย local current และย้อนกลับไม่ได้เพราะด้านหลังยังอยู่ใน refractory period","เหมือนไฟลามหญ้าแห้ง: ไฟลามไปข้างหน้า แต่ด้านหลังหญ้าไหม้ไปแล้ว ไฟจึงย้อนกลับไม่ได้","ต่อจาก Propagation & conduction velocity · Refractory period"],
 svg:`<rect x="20" y="110" width="440" height="80" rx="40" fill="#13294A" stroke="#7FB8FF" stroke-width="3"/>
 ${T(240,96,"axon (ไม่มี myelin)",{fs:12,c:"#9FB4D3"})}
 ${[0,1,2,3,4,5,6,7].map(i=>`<rect id="h1s${i}" x="${34+i*53}" y="124" width="46" height="52" rx="10" fill="#2D4C78"/>`).join("")}
 <g id="h1leg">${T(60,230,"■",{fs:15,c:"#F2A541",a:"start"})}${T(80,230,"AP (Na⁺ เข้า)",{fs:12,a:"start"})}${T(200,230,"■",{fs:15,c:"#6B7A90",a:"start"})}${T(220,230,"refractory",{fs:12,a:"start"})}${T(330,230,"■",{fs:15,c:"#2D4C78",a:"start"})}${T(350,230,"พัก",{fs:12,a:"start"})}</g>
 ${P("h1lc","M100 150 C140 150 150 150 190 150")}
 <g id="h1x" style="opacity:0">${T(110,270,"✕ ย้อนกลับไม่ได้",{fs:14,c:"#F27D7D"})}${T(330,270,"→ วิ่งไปข้างหน้า",{fs:14,c:"#5FD39A"})}</g>`,
 steps:[
 {c:"AP เกิดที่ปล้องแรก (เช่น ที่ <b>axon hillock</b>): Na⁺ วิ่งเข้า ด้านในเป็นบวก",run:A=>{A.fill("#h1s0","#F2A541").pulse("#h1s0");}},
 {c:"<b>Local current</b> ไหลไปบริเวณถัดไป ทำให้ depolarize ถึง threshold",run:A=>{A.fill("#h1s0","#F2A541").flow("h1lc",{n:3,col:"#FFD36A",r:5,ms:1100,loop:true});}},
 {c:"ปล้องถัดไปเกิด AP · ปล้องเดิมเข้าสู่ <b>refractory period</b> (Na⁺ channel inactivate)",run:A=>{A.fill("#h1s0","#6B7A90").fill("#h1s1","#F2A541");}},
 {c:"AP ส่งต่อไปเรื่อย ๆ ด้วย<b>ขนาดคงที่</b> · ด้านหลังยัง refractory จึง<b>วิ่งทางเดียว</b>",d:4200,run:A=>{A.on("#h1x");for(let i=0;i<8;i++){A.later(i*420,B=>{for(let j=0;j<8;j++)B.fill("#h1s"+j,j===i?"#F2A541":(j===i-1||j===i-2)?"#6B7A90":"#2D4C78");});}}},
 {c:"ถ้ามี <b>myelin</b> AP จะกระโดดตาม node of Ranvier (<b>saltatory conduction</b>) จึงเร็วกว่ามาก (ดูหัวข้อ Saltatory vs continuous)",run:A=>{A.on("#h1x");for(let j=0;j<8;j++)A.fill("#h1s"+j,j===7?"#F2A541":j>=5?"#6B7A90":"#2D4C78");}}
 ]}
];
})();
