/* ▶ Animations in Explore · A&P 07–09 */
window.ANS=window.ANS||{};
(function(){
const T=ANS.ionT,ION=ANS.ION,P=ANS.P;
const NA="#F2A541",CA="#5FD39A",NT="#FFD36A",ACH="#FFD36A";

/* ---------- c07 ---------- */
ANS.c07=[
{t:"Chemical synapse เคลื่อนไหวจริง",s:"สไลด์ 62–84",ix:["ดู AP ที่ปลาย axon เปิด Ca²⁺ channel → vesicle ปล่อย neurotransmitter → จับ receptor → Na⁺ เข้า เกิด EPSP","เหมือนส่งพัสดุข้ามแม่น้ำ: รถมาถึงท่า (AP) · สัญญาณปล่อยเรือ (Ca²⁺) · พัสดุ (NT) ข้ามไปถึงผู้รับ (receptor)","ต่อจาก การถ่ายทอดด้วย neurotransmitter · EPSP, IPSP & summation"],
 svg:`<path d="M40 20 H300 Q340 20 340 60 V100 Q340 130 300 130 H40 Z" fill="#13294A" stroke="#7FB8FF" stroke-width="3"/>${T(150,46,"pre-synaptic terminal",{fs:12,c:"#9FB4D3"})}
 <path d="M40 200 H440 V280 H40 Z" fill="#13294A" stroke="#5FD39A" stroke-width="3"/>${T(240,270,"post-synaptic membrane",{fs:12,c:"#9FB4D3"})}
 ${T(420,170,"synaptic cleft",{fs:11,c:"#9FB4D3"})}
 <g id="i1ap" style="opacity:0"><rect x="44" y="60" width="64" height="26" rx="8" fill="#F2A541"/>${T(76,78,"AP มาถึง",{fs:11,c:"#0F1E33"})}</g>
 <rect x="120" y="120" width="24" height="18" rx="5" fill="#2E9E6A" id="i1cach"/>${T(132,154,"Ca²⁺ ch",{fs:10,c:"#5FD39A"})}
 ${P("i1ca","M132 170 C132 150 132 130 150 100")}
 <g id="i1ves">${[0,1,2].map(i=>`<circle cx="${200+i*40}" cy="${80+(i%2)*14}" r="15" fill="#3D2B5C" stroke="#B79CF2" stroke-width="2"/>${[0,1,2].map(j=>`<circle cx="${194+i*40+j*6}" cy="${80+(i%2)*14+(j%2?4:-3)}" r="3" fill="${NT}"/>`).join("")}`).join("")}</g>
 ${P("i1n1","M220 128 C220 150 210 170 200 198")}${P("i1n2","M260 128 C262 150 270 170 280 198")}
 <rect x="182" y="194" width="34" height="16" rx="5" fill="#7FB8FF" id="i1r1"/><rect x="264" y="194" width="34" height="16" rx="5" fill="#7FB8FF" id="i1r2"/>${T(240,190,"receptor",{fs:10,c:"#BFD3EE"})}
 ${P("i1na1","M199 150 C199 180 199 200 199 240")}${P("i1na2","M281 150 C281 180 281 200 281 240")}
 <g id="i1epsp" style="opacity:0"><rect x="320" y="220" width="104" height="30" rx="8" fill="#FFD36A"/>${T(372,240,"EPSP",{fs:14,c:"#0F1E33"})}</g>`,
 steps:[
 {c:"<b>AP</b> วิ่งมาถึง pre-synaptic terminal",run:A=>{A.on("#i1ap").pulse("#i1ap");}},
 {c:"depolarization เปิด voltage-gated <b>Ca²⁺ channel</b> → <b>Ca²⁺ เข้า</b> terminal",run:A=>{A.on("#i1ap").hl("#i1cach").flow("i1ca",{n:4,col:CA,r:7,ms:1300,loop:true,lab:"Ca",fs:7});}},
 {c:"Ca²⁺ จับ <b>synaptotagmin</b> → vesicle หลอมกับ membrane (SNAREs) → <b>exocytosis</b> · ปริมาณ NT แปรผันตาม Ca²⁺",run:A=>{A.on("#i1ap").to("#i1ves",0,28,1000);}},
 {c:"<b>neurotransmitter</b> แพร่ข้าม synaptic cleft ไปจับ <b>receptor</b> ฝั่ง post",run:A=>{A.to("#i1ves",0,28,1).flow("i1n1",{n:4,col:NT,r:5,ms:1300,loop:true}).flow("i1n2",{n:4,col:NT,r:5,ms:1300,loop:true});}},
 {c:"receptor แบบ ionotropic เปิด → <b>Na⁺ เข้า</b> → depolarize = <b>EPSP</b> · ต้อง summation ถึงจะเกิด AP ที่ axon hillock",run:A=>{A.to("#i1ves",0,28,1).on("#i1epsp").hl("#i1r1").hl("#i1r2").flow("i1na1",{n:3,col:NA,r:7,ms:1300,loop:true,lab:"Na⁺",fs:6}).flow("i1na2",{n:3,col:NA,r:7,ms:1300,loop:true,lab:"Na⁺",fs:6});}}
 ]},
{t:"NMJ: ACh กับ acetylcholinesterase",s:"สไลด์ 93–103",ix:["ดู ACh จับ nicotinic receptor ที่ motor end plate แล้วถูก acetylcholinesterase (AChE) สลาย · ยายับยั้ง AChE ทำให้ ACh ค้างนาน","AChE เหมือนพนักงานเก็บกวาดที่เก็บ ACh ทันทีหลังส่งสัญญาณ · physostigmine คือการสั่งพนักงานหยุดงาน","ต่อจาก Neuromuscular junction · ยา/สารพิษที่ NMJ"],
 svg:`<path d="M60 20 H420 Q440 20 440 40 V90 Q440 110 420 110 H60 Q40 110 40 90 V40 Q40 20 60 20 Z" fill="#13294A" stroke="#7FB8FF" stroke-width="3"/>${T(240,48,"motor neuron terminal",{fs:12,c:"#9FB4D3"})}
 <path d="M30 190 H450 V290 H30 Z" fill="#3B2030" stroke="#F27D7D" stroke-width="3"/>${T(240,280,"skeletal muscle · motor end plate",{fs:12,c:"#F2B8B8"})}
 ${[0,1,2,3].map(i=>`<rect x="${100+i*80}" y="182" width="36" height="16" rx="5" fill="#7FB8FF"/>`).join("")}${T(64,176,"nicotinic",{fs:10,c:"#BFD3EE"})}
 ${P("j1a1","M150 112 C140 140 130 160 118 182")}${P("j1a2","M260 112 C262 140 268 160 278 182")}${P("j1a3","M330 112 C340 140 350 160 358 182")}
 <g id="j1che"><path d="M200 156 l12 -10 l12 10 l-12 10 z" fill="#C9343A"/>${T(212,140,"AChE",{fs:10,c:"#F2B8B8"})}</g>
 <g id="j1epp" style="opacity:0"><rect x="320" y="216" width="120" height="30" rx="8" fill="#FFD36A"/>${T(380,236,"EPP → หดตัว",{fs:13,c:"#0F1E33"})}</g>
 <g id="j1drug" style="opacity:0"><rect x="40" y="212" width="190" height="44" rx="10" fill="#B86E00"/>${T(135,230,"physostigmine · DFP",{fs:12,c:"#fff"})}${T(135,248,"ยับยั้ง AChE → ACh ค้าง",{fs:11,c:"#FFF0D6"})}</g>
 <g id="j1mg" style="opacity:0"><rect x="40" y="212" width="190" height="44" rx="10" fill="#5B2A6B"/>${T(135,230,"Myasthenia gravis",{fs:12,c:"#fff"})}${T(135,248,"antibody ทำลาย receptor",{fs:11,c:"#EAD9F5"})}</g>`,
 steps:[
 {c:"AP ถึงปลาย motor neuron → Ca²⁺ เข้า → หลั่ง <b>ACh</b>",run:A=>A.flow("j1a2",{n:3,col:ACH,r:6,ms:1300,loop:true,lab:"A",fs:7})},
 {c:"ACh จับ <b>nicotinic receptor (N1)</b> → Na⁺ เข้า → <b>end plate potential (EPP)</b> → muscle หดตัว · EPP มีแต่แบบ<b>กระตุ้น</b>",run:A=>{A.on("#j1epp").flow("j1a1",{n:3,col:ACH,r:6,ms:1300,loop:true,lab:"A",fs:7}).flow("j1a2",{n:3,col:ACH,r:6,ms:1300,loop:true,lab:"A",fs:7}).flow("j1a3",{n:3,col:ACH,r:6,ms:1300,loop:true,lab:"A",fs:7});}},
 {c:"<b>Acetylcholinesterase (AChE)</b> ใน cleft สลาย ACh อย่างรวดเร็ว → สัญญาณหยุด",run:A=>{A.hl("#j1che").pulse("#j1che").flow("j1a2",{n:2,col:ACH,r:6,ms:1600,lab:"A",fs:7});}},
 {c:"<b>Physostigmine · DFP</b> ยับยั้ง AChE → ACh ค้างใน cleft จับ receptor ซ้ำ ๆ",run:A=>{A.on("#j1drug").fill("#j1che path","#555").flow("j1a1",{n:4,col:ACH,r:6,ms:1100,loop:true,lab:"A",fs:7}).flow("j1a3",{n:4,col:ACH,r:6,ms:1100,loop:true,lab:"A",fs:7});}},
 {c:"<b>Myasthenia gravis</b>: antibody ต่อ nicotinic receptor → receptor ลดลง → หดตัวอ่อนแรง (ptosis · diplopia) · ส่วน <b>Lambert-Eaton</b> antibody ต่อ Ca²⁺ channel ฝั่ง pre",run:A=>{A.off("#j1drug").on("#j1mg");}}
 ]}
];

/* ---------- c08 ---------- */
ANS.c08=[
{t:"Sensory → integrate → motor",s:"สไลด์ 3–75",ix:["ไล่ทางเดินสัญญาณจากผิวหนังเข้า spinal cord ขึ้น thalamus ไป cortex แล้วสั่งกลับลงมาที่ muscle","เหมือนแจ้งเหตุ 191: ผู้แจ้ง (sensory) → ศูนย์รับแจ้ง (thalamus) → หัวหน้าตัดสินใจ (cortex) → ส่งรถออกไป (motor)","ต่อจาก Organization · Spinal cord · Diencephalon · Lobes"],
 svg:`<ellipse cx="240" cy="60" rx="120" ry="48" fill="#13294A" stroke="#7FB8FF" stroke-width="2"/>${T(240,30,"cerebral cortex",{fs:11,c:"#9FB4D3"})}
 <g id="k1post"><rect x="262" y="40" width="80" height="22" rx="6" fill="#2D4C78"/>${T(302,56,"postcentral",{fs:10})}</g>
 <g id="k1pre"><rect x="140" y="40" width="80" height="22" rx="6" fill="#2D4C78"/>${T(180,56,"precentral",{fs:10})}</g>
 <g id="k1th"><rect x="214" y="92" width="52" height="22" rx="6" fill="#2D4C78"/>${T(240,108,"thalamus",{fs:10})}</g>
 <rect x="224" y="120" width="32" height="150" rx="14" fill="#13294A" stroke="#7FB8FF" stroke-width="2"/>${T(276,200,"spinal cord",{fs:11,c:"#9FB4D3",a:"start"})}
 <g id="k1dh">${T(220,226,"dorsal horn",{fs:10,c:"#BFD3EE",a:"end"})}</g><g id="k1vh">${T(220,262,"ventral horn",{fs:10,c:"#BFD3EE",a:"end"})}</g>
 <g id="k1skin"><rect x="20" y="204" width="80" height="34" rx="8" fill="#3B2030" stroke="#F27D7D"/>${T(60,226,"ผิวหนัง",{fs:12})}</g>
 <g id="k1mus"><rect x="380" y="240" width="88" height="34" rx="8" fill="#3B2030" stroke="#F27D7D"/>${T(424,262,"muscle",{fs:12})}</g>
 ${P("k1s1","M100 220 C150 220 200 222 236 222")}${P("k1s2","M236 222 C236 180 238 140 240 112")}${P("k1s3","M246 96 C260 80 280 70 300 62")}
 ${P("k1m1","M180 62 C200 90 236 110 246 130 C246 180 246 220 248 252")}${P("k1m2","M252 254 C300 256 340 256 380 256")}
`,
 steps:[
 {c:"<b>Sensory</b> (afferent): receptor ที่ผิวหนังส่งสัญญาณทาง spinal nerve เข้า <b>dorsal horn</b> (cell body อยู่ที่ dorsal root ganglion)",run:A=>{A.hl("#k1skin").flow("k1s1",{n:3,col:"#FFD36A",r:6,ms:1400,loop:true});}},
 {c:"สัญญาณขึ้นไปตาม tract ใน spinal cord และ brainstem ถึง <b>thalamus</b> (relay)",run:A=>{A.hl("#k1th").flow("k1s2",{n:3,col:"#FFD36A",r:6,ms:1500,loop:true});}},
 {c:"thalamus ส่งต่อไป <b>postcentral gyrus</b> (somatosensory) → เกิดการรับรู้ = <b>integrative</b>",run:A=>{A.hl("#k1post").flow("k1s3",{n:3,col:"#FFD36A",r:6,ms:1200,loop:true});}},
 {c:"<b>Motor</b> (efferent): <b>precentral gyrus</b> (primary motor) สั่งการลงตาม corticospinal tract ถึง <b>ventral horn</b>",run:A=>{A.hl("#k1pre").flow("k1m1",{n:3,col:"#F2A541",r:6,ms:1800,loop:true});}},
 {c:"motor neuron ใน ventral horn ส่งสัญญาณออกทาง spinal nerve (mixed nerve) → <b>muscle</b> หดตัว",run:A=>{A.hl("#k1mus").flow("k1m2",{n:3,col:"#F2A541",r:6,ms:1300,loop:true});}}
 ]},
{t:"ไขว้ที่ pyramid: brain ซ้ายคุมร่างกายขวา",s:"สไลด์ 40–56",ix:["corticospinal tract จาก motor cortex ข้างหนึ่งข้ามไปอีกข้างที่ pyramid ของ medulla จึงคุมร่างกายด้านตรงข้าม","เหมือนทางด่วนที่มีจุดกลับรถไขว้เลน: ออกจากเลนซ้ายบน แต่ไปลงเลนขวาข้างล่าง","ต่อจาก Brainstem · Lobes & cortical areas (precentral gyrus)"],
 svg:`<ellipse id="l1cx" cx="150" cy="56" rx="90" ry="40" fill="#13294A" stroke="#7FB8FF" stroke-width="2"/><ellipse cx="330" cy="56" rx="90" ry="40" fill="#13294A" stroke="#7FB8FF" stroke-width="2"/>
 ${T(150,48,"motor cortex ซ้าย",{fs:12})}${T(330,48,"motor cortex ขวา",{fs:12})}
 <rect x="206" y="104" width="68" height="90" rx="20" fill="#13294A" stroke="#7FB8FF" stroke-width="2"/>${T(240,124,"brainstem",{fs:11,c:"#9FB4D3"})}
 <g id="l1pyr"><rect x="214" y="150" width="52" height="22" rx="6" fill="#2D4C78"/>${T(240,166,"pyramid",{fs:10})}</g>
 <rect x="224" y="196" width="32" height="96" rx="14" fill="#13294A" stroke="#7FB8FF" stroke-width="2"/>${T(240,286,"cord",{fs:10,c:"#9FB4D3"})}
 <g id="l1L"><rect x="20" y="230" width="110" height="40" rx="10" fill="#2D4C78"/>${T(75,255,"ร่างกายซ้าย",{fs:12})}</g>
 <g id="l1R"><rect x="350" y="230" width="110" height="40" rx="10" fill="#2D4C78"/>${T(405,255,"ร่างกายขวา",{fs:12})}</g>
 <path id="l1tr" d="M150 80 C190 110 222 130 232 150 C244 170 250 190 250 220 C300 240 330 250 350 250" fill="none" stroke="#F2A541" stroke-width="4" style="opacity:0"/>
 ${P("l1p","M150 80 C190 110 222 130 232 150 C244 170 250 190 250 220 C300 240 330 250 350 250")}
 <g id="l1hurt" style="opacity:0"><circle cx="150" cy="56" r="40" fill="none" stroke="#F27D7D" stroke-width="4" stroke-dasharray="6 6"/>${T(70,120,"ถ้า cortex ซ้าย",{fs:11,c:"#F27D7D"})}${T(70,138,"เสียหาย",{fs:11,c:"#F27D7D"})}</g>`,
 steps:[
 {c:"คำสั่งเคลื่อนไหวเริ่มที่ <b>precentral gyrus</b> (primary motor cortex) ของ hemisphere ซ้าย",run:A=>{A.hl("#l1cx").pulse("#l1cx");}},
 {c:"<b>Corticospinal tract</b> ลงผ่าน brainstem",run:A=>{A.draw("#l1tr",1600);}},
 {c:"ที่ <b>pyramid</b> ของ medulla fiber ส่วนใหญ่ <b>ไขว้</b>ไปอีกด้าน (pyramidal decussation)",run:A=>{A.draw("#l1tr",1).hl("#l1pyr").pulse("#l1pyr");}},
 {c:"ลง spinal cord ด้านตรงข้ามถึง ventral horn → สั่ง <b>ร่างกายขวา</b> เคลื่อนไหว",run:A=>{A.draw("#l1tr",1).hl("#l1R").flow("l1p",{n:4,col:"#FFD36A",r:6,ms:2000,loop:true});}},
 {c:"จึงเป็นเหตุผลที่ cortex <b>ซ้าย</b>เสียหาย ทำให้ร่างกาย<b>ขวา</b>อ่อนแรง",run:A=>{A.draw("#l1tr",1).on("#l1hurt").hl("#l1R").fill("#l1R rect","#7A2E36");}}
 ]}
];

/* ---------- c09 ---------- */
ANS.c09=[
{t:"Circle of Willis เป็นทางสำรอง",s:"สไลด์ 5–16",ix:["ดูเลือดจาก ICA และ vertebral-basilar มาบรรจบเป็นวง · ถ้าเส้นหนึ่งตีบ เลือดยังอ้อมไปเลี้ยงได้ (collateral circulation)","เหมือนถนนวงแหวน: ถ้าทางเข้าเมืองด้านหนึ่งปิด รถยังวิ่งอ้อมวงแหวนไปถึงทุกย่านได้","ต่อจาก Arterial supply & Circle of Willis"],
 svg:`<circle cx="240" cy="140" r="70" fill="none" stroke="#C9343A" stroke-width="10" id="m1ring"/>
 ${T(240,62,"ACA",{fs:12})}${T(140,140,"MCA ซ้าย",{fs:12,a:"end"})}${T(340,140,"MCA ขวา",{fs:12,a:"start"})}${T(240,196,"PCA",{fs:12})}
 <path d="M190 260 C190 230 200 200 190 186" fill="none" stroke="#C9343A" stroke-width="10" id="m1icaL"/><path d="M290 260 C290 230 280 200 290 186" fill="none" stroke="#C9343A" stroke-width="10"/>
 ${T(170,284,"ICA ซ้าย",{fs:11,c:"#F2B8B8"})}${T(310,284,"ICA ขวา",{fs:11,c:"#F2B8B8"})}
 <path d="M240 274 L240 212" fill="none" stroke="#C9343A" stroke-width="10"/>${T(240,292,"basilar",{fs:11,c:"#F2B8B8"})}
 ${P("m1fL","M190 260 C190 230 200 200 190 186 C175 160 172 140 176 120")}${P("m1fR","M290 260 C290 230 280 200 290 186 C305 160 308 140 304 120")}
 ${P("m1fB","M240 274 L240 212 C210 212 190 200 185 190")}${P("m1fX","M290 186 C280 205 260 212 240 212 C220 212 200 200 190 186 C178 166 172 144 176 120")}
 <g id="m1blk" style="opacity:0"><line x1="176" y1="226" x2="204" y2="246" stroke="#fff" stroke-width="5"/><line x1="204" y1="226" x2="176" y2="246" stroke="#fff" stroke-width="5"/>${T(110,236,"ตีบ/อุดตัน",{fs:11,c:"#fff"})}</g>
 <g id="m1ok" style="opacity:0">${T(80,110,"MCA ซ้ายยังได้เลือด",{fs:12,c:"#5FD39A"})}</g>`,
 steps:[
 {c:"brain รับเลือด 2 ระบบ: <b>ICA</b> (anterior · จาก common carotid) และ <b>vertebral → basilar</b> (posterior)",run:A=>{A.flow("m1fL",{n:3,col:"#FFD36A",r:6,ms:1600,loop:true}).flow("m1fR",{n:3,col:"#FFD36A",r:6,ms:1600,loop:true}).flow("m1fB",{n:3,col:"#FFD36A",r:6,ms:1600,loop:true});}},
 {c:"ทั้งสองระบบเชื่อมกันเป็นวง = <b>Circle of Willis</b> แตกแขนง ACA · MCA · PCA",run:A=>{A.hl("#m1ring").pulse("#m1ring");}},
 {c:"ถ้า <b>ICA ซ้ายตีบ</b> เลือดจาก ICA ซ้ายไปไม่ถึง",run:A=>{A.on("#m1blk").flow("m1fR",{n:3,col:"#FFD36A",r:6,ms:1600,loop:true});}},
 {c:"เลือดจาก ICA ขวาและ basilar <b>อ้อมวง</b>มาเลี้ยงด้านซ้าย = <b>collateral circulation</b>",d:3600,run:A=>{A.on("#m1blk").on("#m1ok").flow("m1fX",{n:4,col:"#5FD39A",r:6,ms:2200,loop:true}).flow("m1fB",{n:3,col:"#5FD39A",r:6,ms:1600,loop:true});}},
 {c:"ส่วน <b>perforating branches</b> เป็น end arteries ไม่มีทางสำรอง · brain ขาด O₂ 3–5 นาที brain cell อาจตาย",run:A=>{A.on("#m1blk").on("#m1ok");}}
 ]},
{t:"BBB: ใครผ่านเข้า brain ได้",s:"สไลด์ 22–28",ix:["ดูว่า endothelial cell ที่มี tight junction ของ BBB ให้สารแบบไหนผ่าน และต่างจาก CVOs ที่ไม่มี BBB อย่างไร","BBB เหมือนด่านตรวจคนเข้าเมือง: คนตัวเล็กไม่มีของ (lipid soluble) เดินผ่าน · บางคนต้องใช้บัตร (carrier) · บางคนต้องขึ้นรถรับส่ง (transcytosis)","ต่อจาก Blood-brain barrier · Circumventricular organs"],
 svg:`${T(60,26,"เลือด (capillary)",{fs:12,c:"#F2B8B8",a:"start"})}${T(470,292,"brain",{fs:12,c:"#9FB4D3",a:"end"})}
 <rect x="0" y="120" width="480" height="50" fill="#2D4C78"/>${[60,180,300,420].map(x=>`<rect class="n1tj" x="${x-3}" y="120" width="6" height="50" fill="#FFD36A"/>`).join("")}${T(430,112,"tight junction",{fs:10,c:"#FFD36A"})}
 ${T(240,190,"endothelial cell + astrocyte",{fs:11,c:"#BFD3EE"})}
 ${P("n1al","M110 60 C110 110 112 150 110 250")}${P("n1gl","M240 60 C240 110 240 150 240 250")}${P("n1ion","M370 60 C370 90 370 110 372 116 C372 100 372 80 370 60")}
 <rect x="226" y="132" width="28" height="26" rx="6" fill="#5FD39A" id="n1glut"/>${T(240,112,"GLUT1",{fs:10,c:"#5FD39A"})}
 <g id="n1lab1" style="opacity:0">${T(110,276,"alcohol · caffeine · nicotine",{fs:10,c:"#FFD36A"})}</g>
 <g id="n1lab2" style="opacity:0">${T(240,276,"glucose (carrier)",{fs:10,c:"#F27D7D"})}</g>
 <g id="n1lab3" style="opacity:0">${T(372,276,"ion ผ่านไม่ได้",{fs:10,c:"#7FB8FF"})}</g>
 <g id="n1cvo" style="opacity:0"><rect x="300" y="200" width="170" height="54" rx="10" fill="#3B2A12" stroke="#F2A541"/>${T(385,222,"CVOs ไม่มี BBB",{fs:12,c:"#F2A541"})}${T(385,242,"area postrema · OVLT",{fs:11,c:"#F2D3A8"})}</g>`,
 steps:[
 {c:"<b>BBB</b> = endothelial cell ของ <b>continuous capillary</b> เชื่อมด้วย <b>tight junction</b> และมี astrocyte ช่วย",run:A=>{A.hl(".n1tj").pulse(".n1tj");}},
 {c:"สาร <b>lipid soluble</b> โมเลกุลเล็กผ่านด้วย <b>simple diffusion</b> เช่น alcohol · caffeine · nicotine · barbiturate",run:A=>{A.on("#n1lab1").flow("n1al",{n:3,col:"#FFD36A",r:6,ms:1600,loop:true});}},
 {c:"<b>glucose</b> ผ่านด้วย carrier (GLUT1 · facilitated) · <b>insulin · transferrin</b> ผ่านแบบ transcytosis",run:A=>{A.on("#n1lab1").on("#n1lab2").hl("#n1glut").flow("n1gl",{n:3,col:"#F27D7D",r:7,ms:1700,loop:true,lab:"Glc",fs:6});}},
 {c:"<b>ion</b> และสารมีขั้วผ่านไม่ได้ เพราะ tight junction ปิดช่องระหว่าง cell",run:A=>{A.on("#n1lab1").on("#n1lab2").on("#n1lab3").flow("n1ion",{n:2,col:"#7FB8FF",r:7,ms:1400,loop:true,lab:"Na⁺",fs:6});}},
 {c:"<b>CVOs</b> (area postrema · OVLT · subfornical organ) ไม่มี BBB (fenestrated) ให้ brain ตรวจสารในเลือดได้ · area postrema → vomiting",run:A=>{A.on("#n1lab1").on("#n1lab2").on("#n1lab3").on("#n1cvo");}}
 ]}
];
})();
