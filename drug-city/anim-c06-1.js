/* DRUG CITY · 06 Cardiovascular · แอนิเมชันหัวข้อ */
window.ANS=window.ANS||{};
(function(){
const T=(x,y,t,o)=>{o=o||{};return `<text x="${x}" y="${y}" font-size="${o.fs||13}" font-weight="${o.fw||600}" fill="${o.c||"#E8EEF7"}" text-anchor="${o.a||"middle"}"${o.id?` id="${o.id}"`:""}${o.h?' style="opacity:0"':""}>${t}</text>`;};
const P=(id,d)=>`<path id="${id}" d="${d}" fill="none" stroke="none"/>`;
const H=h=>h?' style="opacity:0"':"";
const N=(id,cx,cy,w,l,o)=>{o=o||{};const h=o.ht||28;return `<g id="${id}"${H(o.h)}><rect x="${cx-w/2}" y="${cy-h/2}" width="${w}" height="${h}" rx="${o.rx==null?h/2:o.rx}" fill="${o.f||"#13294A"}" stroke="${o.s||"#7FB8FF"}" stroke-width="2"/>${T(cx,cy+(o.fs||12)*0.36,l,{fs:o.fs||12,c:o.c||"#E8EEF7",id:o.tid})}</g>`;};
const AR=(id,x1,y1,x2,y2,o)=>{o=o||{};const a=Math.atan2(y2-y1,x2-x1),L=9,c=o.c||"#9FB4D3";const p1=[x2-L*Math.cos(a-0.45),y2-L*Math.sin(a-0.45)],p2=[x2-L*Math.cos(a+0.45),y2-L*Math.sin(a+0.45)];
  return `<g id="${id}"${H(o.h)}><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${o.w||2.5}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${c}"/></g>`;};
const X=(id,x,y,r)=>`<g id="${id}" style="opacity:0"><circle cx="${x}" cy="${y}" r="${r||11}" fill="#E0566B" stroke="#0F1E33" stroke-width="2"/><path d="M${x-4.5} ${y-4.5} L${x+4.5} ${y+4.5} M${x+4.5} ${y-4.5} L${x-4.5} ${y+4.5}" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`;
const C=(id,k,x,y,s,h)=>`<g id="${id}" class="chr"${H(h)}><g transform="translate(${x},${y}) scale(${s})">${(window.DART||{})[k]||""}</g></g>`;
const LAB=p=>`${T(240,264,"",{id:p+"n",fs:14,fw:700,c:"#FFD36A"})}${T(240,286,"",{id:p+"d",fs:12.5,c:"#BFD3EE"})}`;
const SAY=(A,p,n,d)=>A.txt("#"+p+"n",n).txt("#"+p+"d",d||"");
const op=(svg,s,v)=>svg.querySelectorAll(s).forEach(e=>e.style.opacity=v);
const tx=(svg,s,v)=>svg.querySelectorAll(s).forEach(e=>e.textContent=v);
const Y="#FFD36A",OR="#F2A541",GR="#5FD39A",BL="#7FB8FF",PK="#F27D7D",PU="#B79CF2",MU="#9FB4D3",RED="#E0566B";
const END="กด ถัดไป → จนถึงขั้นสุดท้ายก่อน แล้วลองเลือก";

ANS.c06=[
{tp:"cv",t:"ระบบประปาของร่างกาย",
 svg:`${N("cp",86,46,128,"ปั๊ม · CO",{s:PK,fs:12,ht:30})}${N("ct",240,46,128,"ท่อ · SVR",{s:OR,fs:12,ht:30})}${N("cw",394,46,128,"ปริมาตรน้ำ",{s:BL,fs:12,ht:30})}
 ${AR("ca1",110,64,206,132)}${AR("ca2",240,64,240,130)}${AR("ca3",370,64,274,132)}
 ${N("cb",240,152,190,"ความดัน 160/100",{s:Y,fs:13,ht:34,tid:"cbt"})}
 ${N("cr",240,222,220,"RAAS เร่งทั้งสามทาง",{s:PU,fs:12,ht:28,h:1})}${LAB("c")}`,
 steps:[
 {c:"<b>ความดัน = CO × SVR</b>: ปั๊มแรงแค่ไหน × ท่อแคบแค่ไหน × น้ำในระบบมากแค่ไหน",run:A=>{A.pulse("#cb");SAY(A,"c","สามส่วนของระบบประปา","");}},
 {c:"ไตใช้ <b>RAAS</b> เร่งทั้งสามทาง: angiotensin II หดท่อ · aldosterone เก็บน้ำ",run:A=>{A.on("#cr",400);SAY(A,"c","สวิตช์เร่งจากไต","ACEi · ARB · spironolactone ตัดได้");}},
 {c:"ลองเอง: เลือกยา แล้วดูว่าลดส่วนไหน (ตัวเลขเป็นแบบจำลอง)",run:A=>{SAY(A,"c","เลือกยาด้านล่าง","");}}],
 ctl:{k:"pick",l:"เลือกยา",o:["ไม่มียา","Bisoprolol","Amlodipine","Hydrochlorothiazide","Enalapril"],v:0,go:2,
  set:(svg,v,live,cur)=>{if(cur!==2)return END;const H=[[],["cp"],["ct"],["cw"],["ct","cw"]][v];["cp","ct","cw"].forEach(k=>svg.querySelector("#"+k+" rect").setAttribute("stroke",H.includes(k)?GR:[PK,OR,BL][["cp","ct","cw"].indexOf(k)]));
   tx(svg,"#cbt",["ความดัน 160/100","ความดัน ~148/92","ความดัน ~146/90","ความดัน ~148/92","ความดัน ~147/91"][v]);tx(svg,"#cn",["ยังไม่ได้รักษา","ลดแรงปั๊มและ renin","ขยายท่อ","ลดน้ำ ระยะยาว SVR ลด","ปิด RAAS: ท่อขยาย น้ำลด"][v]);tx(svg,"#cd",v?"ยาตัวเดียวลด ~10–15 mmHg":"");
   return ["เลือกยาเพื่อดูว่าลดส่วนไหน","<b>β-blocker</b> → ปั๊ม","<b>DHP CCB</b> → ท่อ","<b>Thiazide</b> → ปริมาตร","<b>ACEi</b> → ท่อ + ปริมาตร (ผ่าน RAAS)"][v];}}},

{tp:"asa",t:"กาวติดรูกุญแจ COX-1",
 svg:`<circle cx="150" cy="120" r="88" fill="#13294A" stroke="${MU}" stroke-width="2"/>${T(150,24,"เกล็ดเลือด (ไม่มี nucleus)",{fs:11.5,c:MU})}
 ${N("ax",150,120,96,"COX-1",{s:BL,fs:12.5,ht:30})}<g id="aa" style="opacity:0">${N("aan",62,180,96,"Aspirin",{s:Y,fs:12,ht:26})}${AR("aar",92,166,118,138,{c:Y})}</g>${X("axx",192,104,10)}
 ${AR("ao1",238,120,300,120)}${N("at",356,120,96,"TXA₂",{s:PK,fs:12.5,ht:30,tid:"att"})}${AR("ao2",356,136,356,170)}${N("ag",356,190,140,"เกล็ดเลือดเกาะกัน",{s:PK,fs:11.5,ht:28,tid:"agt"})}
 <rect x="40" y="226" width="400" height="12" rx="6" fill="rgba(255,255,255,.08)"/><rect id="ab" x="40" y="226" width="0" height="12" rx="6" fill="${GR}"/>${LAB("a")}`,
 steps:[
 {c:"COX-1 ในเกล็ดเลือดสร้าง <b>TXA₂</b> → เกล็ดเลือดเกาะกันเป็นลิ่ม",run:A=>{A.pulse("#at");SAY(A,"a","สัญญาณเรียกพวก","");}},
 {c:"Aspirin <b>acetylate Ser-530</b> ของ COX-1 แบบ<b>ถาวร</b> → TXA₂ หยุด",run:A=>{A.on("#aa",400).on("#axx",400);A.txt("#att","TXA₂ ✕").txt("#agt","เกาะน้อยลง");SAY(A,"a","กาวติดรูกุญแจ","75–100 mg ก็พอ");}},
 {c:"เกล็ดเลือด<b>ไม่มี nucleus</b> สร้าง COX-1 ใหม่ไม่ได้ → ฤทธิ์อยู่จนเกล็ดเลือดหมดอายุ <b>7–10 วัน</b>",run:A=>{SAY(A,"a","รอเกล็ดเลือดรุ่นใหม่","");}},
 {c:"ลองเอง: ลากจำนวนวันหลังหยุด aspirin ดูเกล็ดเลือดรุ่นใหม่ (แบบจำลอง ~10%/วัน)",run:A=>{SAY(A,"a","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"วันหลังหยุด aspirin",min:0,max:10,step:1,v:3,go:3,
  set:(svg,v,live,cur)=>{if(cur!==3)return END;const p=Math.min(100,v*10);svg.querySelector("#ab").setAttribute("width",p*4);tx(svg,"#an",`วันที่ ${v} · เกล็ดเลือดใหม่ ~${p}%`);tx(svg,"#ad",v>=7?"การแข็งตัวกลับมาเกือบปกติ":"ยังต้านเกล็ดเลือดอยู่");
   return v>=7?"<b>~7 วัน</b>: หยุดก่อนผ่าตัดที่เสี่ยงเลือดออกสูง":"เกล็ดเลือดใหม่ถูกสร้าง ~10% ต่อวัน";}}},

{tp:"stat",t:"ปิดโรงงานแล้วเปิดประตูรับ LDL",
 svg:`<rect x="40" y="40" width="300" height="190" rx="30" fill="#13294A" stroke="${OR}" stroke-width="2"/>${T(56,62,"เซลล์ตับ",{fs:11.5,c:MU,a:"start"})}
 ${N("s1",120,110,120,"HMG-CoA",{s:MU,fs:11.5,ht:26})}${AR("sa",182,110,212,110)}${N("s2",268,110,108,"Cholesterol",{s:Y,fs:11.5,ht:26,tid:"s2t"})}${X("sx",197,96,10)}
 <g id="sr" style="opacity:0">${[0,1,2].map(i=>`<rect x="338" y="${90+i*44}" width="18" height="26" rx="5" fill="${GR}"/>`).join("")}${T(270,200,"LDL receptor ↑",{fs:12,c:GR})}</g>
 ${P("sf","M470 140 H356")}${T(430,96,"LDL ในเลือด",{fs:12,c:PK})}<rect x="380" y="232" width="80" height="12" rx="6" fill="rgba(255,255,255,.08)"/><rect id="sl" x="380" y="232" width="80" height="12" rx="6" fill="${PK}"/>${LAB("s")}`,
 steps:[
 {c:"ตับสร้าง cholesterol เองผ่าน <b>HMG-CoA reductase</b> (ขั้นจำกัด)",run:A=>{A.pulse("#s2");SAY(A,"s","โรงงาน cholesterol","");}},
 {c:"Statin ปิด HMG-CoA reductase → cholesterol ในเซลล์ตับลด",run:A=>{A.on("#sx",400);A.txt("#s2t","Cholesterol ↓");SAY(A,"s","ปิดเครื่องจักร","");}},
 {c:"เซลล์ตับขาด cholesterol → SREBP สั่งเพิ่ม <b>LDL receptor</b> → ดึง LDL จากเลือด",run:A=>{A.on("#sr",500);A.flow("sf",{n:4,col:PK,r:6,ms:1800,loop:true});A.sc("#sl",0.5,1,380,238,900);SAY(A,"s","เปิดประตูรับ LDL","LDL ลด 30–50%");}},
 {c:"ADR: <b>ปวดกล้ามเนื้อ → rhabdomyolysis</b> · ยาที่ยับยั้ง CYP3A4 (clarithromycin) เพิ่มความเสี่ยง",run:A=>{SAY(A,"s","ปัสสาวะสีโคล่า → ตรวจ CK","");}}]},

{tp:"loop",t:"ถอดเครื่องดูดคนละตำแหน่ง",
 svg:`<path d="M40 60 H150 V200 H210 V60 H330 V200 H440" fill="none" stroke="${MU}" stroke-width="16" stroke-linejoin="round" opacity=".35"/>
 ${T(95,46,"proximal",{fs:11,c:MU})}${T(180,224,"loop of Henle",{fs:11,c:MU})}${T(270,46,"distal tubule",{fs:11,c:MU})}${T(400,224,"collecting duct",{fs:11,c:MU})}
 ${N("l1",210,130,84,"NKCC2",{s:PK,fs:11.5,ht:26})}${N("l2",330,100,70,"NCC",{s:OR,fs:11.5,ht:26})}${N("l3",400,170,96,"Aldosterone",{s:PU,fs:11,ht:26})}
 ${X("lx1",246,116,9)}${X("lx2",358,86,9)}${X("lx3",440,156,9)}
 <rect x="40" y="244" width="400" height="12" rx="6" fill="rgba(255,255,255,.08)"/><rect id="lb" x="40" y="244" width="0" height="12" rx="6" fill="${BL}"/>${LAB("l")}`,
 steps:[
 {c:"Na⁺ ถูกดูดกลับหลายตำแหน่งตามท่อไต · เครื่องดูดใหญ่ที่ <b>thick ascending limb (NKCC2)</b>",run:A=>{A.pulse("#l1");SAY(A,"l","ท่อไต 4 ช่วง","");}},
 {c:"ลองเอง: เลือก diuretic ดูว่าปิดตรงไหนและแรงแค่ไหน",run:A=>{SAY(A,"l","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"Diuretic",o:["Furosemide","Hydrochlorothiazide","Spironolactone"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;op(svg,"#lx1",v===0?1:0);op(svg,"#lx2",v===1?1:0);op(svg,"#lx3",v===2?1:0);svg.querySelector("#lb").setAttribute("width",[400,140,60][v]);
   tx(svg,"#ln",["Na⁺ ที่ขับได้ ~25%","Na⁺ ที่ขับได้ ~5–10%","Na⁺ ที่ขับได้ ~2–3%"][v]);tx(svg,"#ld",["K⁺ ↓ · Ca²⁺ ออก · หูอื้อ","K⁺ ↓ · Ca²⁺ เก็บ · uric ↑","K⁺ ↑ · เต้านมโต"][v]);
   return ["<b>Furosemide</b> ปิด NKCC2: แรงที่สุด → pulmonary edema","<b>Thiazide</b> ปิด NCC: ปานกลาง → ความดัน","<b>Spironolactone</b> ปิด aldosterone: อ่อนแต่เก็บ K⁺ → HFrEF"][v];}}},

{tp:"thz",t:"Thiazide: hyper กับ hypo",
 svg:`${N("th0",240,36,200,"Thiazide ปิด NCC",{s:OR,fs:12.5,ht:30})}
 ${T(130,84,"สูงขึ้น ↑",{fs:13,c:PK,fw:700})}${T(350,84,"ต่ำลง ↓",{fs:13,c:BL,fw:700})}
 ${["Glucose","Lipid","Uric acid","Ca²⁺"].map((t,i)=>N("tu"+i,130,112+i*34,130,t,{s:PK,fs:12,ht:26,h:1})).join("")}
 ${["K⁺","Na⁺","Mg²⁺"].map((t,i)=>N("td"+i,350,112+i*34,130,t,{s:BL,fs:12,ht:26,h:1})).join("")}${LAB("t")}`,
 steps:[
 {c:"Thiazide ปิด <b>NCC</b> ที่ distal tubule → ขับ Na⁺ เล็กน้อย · ระยะยาว SVR ลด",run:A=>{A.pulse("#th0");SAY(A,"t","ยาลดความดันพื้นฐาน","12.5–25 mg ตอนเช้า");}},
 {c:"\"<b>Hyper</b>\": glucose · lipid · <b>uric acid</b> (gout) · <b>Ca²⁺</b> (เก็บคืน)",run:A=>{[0,1,2,3].forEach(i=>A.later(i*200,A=>A.on("#tu"+i,300)));SAY(A,"t","สี่ตัวที่สูงขึ้น","");}},
 {c:"\"<b>Hypo</b>\": <b>K⁺</b> · <b>Na⁺</b> · Mg²⁺ → ระวัง digoxin และ lithium",run:A=>{[0,1,2].forEach(i=>A.later(i*200,A=>A.on("#td"+i,300)));SAY(A,"t","สามตัวที่ต่ำลง","chlorthalidone K⁺ ต่ำมากกว่า");}}]},

{tp:"spi",t:"ปิดเคาน์เตอร์แลกเหรียญ",
 svg:`<rect x="40" y="50" width="400" height="130" rx="20" fill="#13294A" stroke="${PU}" stroke-width="2"/>${T(56,72,"collecting duct",{fs:11.5,c:MU,a:"start"})}
 ${N("sa",240,92,130,"Aldosterone",{s:PU,fs:12,ht:28})}${X("sx",296,78,10)}
 ${P("sn","M80 150 H400")}${P("sk","M400 130 H80")}${T(70,154,"Na⁺",{fs:12,c:Y,a:"end"})}${T(410,134,"K⁺",{fs:12,c:GR,a:"start"})}
 <rect x="40" y="200" width="400" height="18" fill="${GR}" opacity=".5"/><rect x="290" y="200" width="150" height="18" fill="${RED}" opacity=".7"/><path id="sk2" d="M0 0 l-8 -13 h16z" fill="#fff" transform="translate(240,200)"/>
 ${T(40,234,"3.5",{fs:11,c:MU})}${T(290,234,"5.0",{fs:11,c:MU})}${T(440,234,"6.5",{fs:11,c:MU})}${T(240,192,"K⁺ ในเลือด (mmol/L)",{fs:11,c:MU})}${LAB("p")}`,
 steps:[
 {c:"<b>Aldosterone</b> ให้ท่อไตดูด Na⁺ กลับและขับ K⁺ ทิ้ง",run:A=>{A.flow("sn",{n:3,col:Y,r:5,ms:1800,loop:true});A.flow("sk",{n:3,col:GR,r:5,ms:1800,loop:true});SAY(A,"p","แลก Na⁺ กับ K⁺","");}},
 {c:"<b>Spironolactone</b> ปิด receptor → Na⁺ ออก <b>K⁺ ค้าง</b> · ลดพังผืดหัวใจ ลดการเสียชีวิตใน HFrEF",run:A=>{A.on("#sx",400);SAY(A,"p","ปิดเคาน์เตอร์","ADR: K⁺ สูง · เต้านมโต");}},
 {c:"ลองเอง: เลือกยาที่ใช้ร่วม แล้วดู K⁺ (แบบจำลอง)",run:A=>{SAY(A,"p","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"สถานการณ์",o:["Spironolactone อย่างเดียว","+ ACEi","+ ACEi + trimethoprim","+ ACEi + eGFR 25"],v:1,go:2,
  set:(svg,v,live,cur)=>{if(cur!==2)return END;const k=[4.5,4.9,5.6,6.0][v];svg.querySelector("#sk2").setAttribute("transform",`translate(${40+(k-3.5)/3*400},200)`);
   tx(svg,"#pn",`K⁺ ~${k.toFixed(1)} mmol/L`);tx(svg,"#pd",k>5?"อันตราย · ตรวจ K⁺ ทันที":"ตรวจ K⁺ ใน 1 สัปดาห์");
   return ["อย่างเดียว: K⁺ ขึ้นเล็กน้อย","<b>+ ACEi</b>: aldosterone ลดอีกชั้น","<b>+ trimethoprim</b>: ปิด ENaC เพิ่ม → K⁺ สูง","<b>eGFR < 30</b>: ห้ามเริ่ม spironolactone"][v]+" · ตัวเลขเป็นแบบจำลอง";}}},

{tp:"acei",t:"คนเปลี่ยนป้ายที่เก็บขยะด้วย",
 svg:`${N("e1",80,60,120,"Angiotensin I",{s:MU,fs:11.5,ht:28})}${AR("ea1",142,60,190,60)}${N("ea",240,96,90,"ACE",{s:Y,fs:13,ht:32})}${AR("ea2",290,60,338,60)}${N("e2",400,60,124,"Angiotensin II",{s:PK,fs:11.5,ht:28,tid:"e2t"})}
 ${N("e3",80,140,120,"Bradykinin",{s:BL,fs:11.5,ht:28})}${AR("ea3",142,140,190,140)}${AR("ea4",290,140,338,140)}${N("e4",400,140,124,"ถูกทำลาย",{s:MU,fs:11.5,ht:28,tid:"e4t"})}
 ${X("ex",280,80,11)}${N("e5",130,214,150,"ไอแห้ง",{s:PK,fs:12,ht:28,h:1})}${N("e6",350,214,150,"Angioedema",{s:RED,fs:12,ht:28,h:1})}${LAB("e")}`,
 steps:[
 {c:"<b>ACE</b> ทำสองงาน: เปลี่ยน angiotensin I → <b>angiotensin II</b> และ<b>ทำลาย bradykinin</b>",run:A=>{A.pulse("#ea");SAY(A,"e","ACE สองหน้าที่","");}},
 {c:"ACEi ปิด ACE → angiotensin II ลด → <b>หลอดเลือดขยาย aldosterone ลด</b>",run:A=>{A.on("#ex",400);A.txt("#e2t","Angiotensin II ↓");SAY(A,"e","ความดันลด · ปกป้องไต","");}},
 {c:"แต่ bradykinin <b>ไม่ถูกทำลาย</b> → สะสม",run:A=>{A.txt("#e4t","Bradykinin สะสม");A.fill("#e4 rect","#5A2230");SAY(A,"e","ขยะกองพะเนิน","");}},
 {c:"ผล: <b>ไอแห้ง</b> (เปลี่ยนเป็น ARB) · <b>angioedema</b> (ห้ามใช้ ACEi อีก)",run:A=>{A.on("#e5",400).on("#e6",400);SAY(A,"e","ADR จาก bradykinin","ห้ามในหญิงตั้งครรภ์");}}]},

{tp:"arb",t:"อุดรูกุญแจ AT₁ แทน",
 svg:`${N("r1",80,70,124,"Angiotensin II",{s:PK,fs:11.5,ht:28})}${AR("ra",144,70,196,70)}${N("r2",250,70,90,"AT₁",{s:OR,fs:13,ht:30})}${X("rx",290,54,10)}${AR("rb",296,70,340,70)}${N("r3",400,70,110,"หลอดเลือดหด",{s:PK,fs:11.5,ht:28})}
 ${N("ra2",80,150,124,"Bradykinin",{s:BL,fs:11.5,ht:28})}${AR("rc",144,150,196,150)}${N("rac",250,150,90,"ACE",{s:Y,fs:13,ht:30})}${X("rx2",290,134,10)}${AR("rf",296,150,340,150)}${N("r4",400,150,110,"ถูกทำลาย",{s:MU,fs:11.5,ht:28,tid:"r4t"})}
 ${N("r5",240,220,180,"ไม่ไอ",{s:GR,fs:12,ht:28,tid:"r5t"})}${LAB("r")}`,
 steps:[
 {c:"Angiotensin II ต้องจับ <b>AT₁</b> จึงหดหลอดเลือดและหลั่ง aldosterone",run:A=>{A.pulse("#r2");SAY(A,"r","รูกุญแจ AT₁","");}},
 {c:"ลองเอง: เทียบ ACEi กับ ARB",run:A=>{SAY(A,"r","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"ยา",o:["ARB (losartan)","ACEi (enalapril)"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;op(svg,"#rx",v?0:1);op(svg,"#rx2",v?1:0);tx(svg,"#r4t",v?"Bradykinin สะสม":"ถูกทำลาย");tx(svg,"#r5t",v?"ไอแห้ง · angioedema":"ไม่ไอ");svg.querySelector("#r5 rect").setAttribute("stroke",v?PK:GR);
   tx(svg,"#rn",v?"ปิด ACE":"ปิด AT₁");tx(svg,"#rd",v?"bradykinin ไม่ถูกทำลาย":"ACE ยังทำลาย bradykinin ตามปกติ");
   return v?"<b>ACEi</b>: angiotensin II ลด แต่ bradykinin สะสม":"<b>ARB</b>: อุด AT₁ โดยตรง · bradykinin ปกติ → ไม่ไอ · ห้ามใช้คู่ ACEi";}}},

{tp:"bb",t:"ลดเกียร์หัวใจ",
 svg:`<path id="bh" d="M240 190 C160 140 130 90 170 66 C200 50 230 66 240 84 C250 66 280 50 310 66 C350 90 320 140 240 190 Z" fill="#5A2230" stroke="${PK}" stroke-width="3"/>
 ${T(240,118,"88",{id:"bhr",fs:28,fw:700,c:"#fff"})}${T(240,150,"ครั้ง/นาที",{fs:11.5,c:MU})}
 ${N("bq",400,80,110,"β₁",{s:OR,fs:13,ht:30})}${X("bqx",440,64,10)}${N("bw",80,80,110,"Renin ↓",{s:GR,fs:12,ht:28,h:1})}
 <rect x="40" y="220" width="400" height="12" rx="6" fill="rgba(255,255,255,.08)"/><rect id="bb1" x="40" y="220" width="0" height="12" rx="6" fill="${GR}"/>${LAB("b")}`,
 steps:[
 {c:"Adrenaline จับ <b>β₁</b> → หัวใจเต้นเร็ว บีบแรง และไตหลั่ง renin",run:A=>{A.pulse("#bh");SAY(A,"b","คันเร่งหัวใจ","");}},
 {c:"β-blocker ปิด β₁ → หัวใจช้าลง ใช้ออกซิเจนน้อยลง · <b>renin ลด</b>",run:A=>{A.on("#bqx",400).on("#bw",400);A.num("#bhr",88,64,900);SAY(A,"b","ลดเกียร์","ยาห้ามหยุดทันที");}},
 {c:"ลองเอง: ไต่ขนาด bisoprolol ใน HFrEF (เพิ่มเท่าตัวทุก 2 สัปดาห์ · แบบจำลอง)",run:A=>{SAY(A,"b","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"Bisoprolol (mg/วัน)",min:0,max:10,step:1.25,v:1.25,go:2,
  set:(svg,v,live,cur)=>{if(cur!==2)return END;const hr=Math.round(88-2.6*v);tx(svg,"#bhr",String(hr));svg.querySelector("#bb1").setAttribute("width",v*40);
   const wk={0:0,1.25:0,2.5:2,3.75:4,5:4,6.25:6,7.5:6,8.75:8,10:8}[v];tx(svg,"#bn",`${v} mg · ชีพจร ~${hr}`);tx(svg,"#bd",v?`ประมาณสัปดาห์ที่ ${wk}`:"ยังไม่เริ่มยา");
   return v===0?"เริ่มที่ <b>1.25 mg</b>":v>=10?"<b>10 mg</b> = ขนาดเป้าหมาย":hr<55?"ชีพจรต่ำ ระวังหัวใจช้า":"start low go slow · ดูชีพจร ความดัน บวม";}}},

{tp:"ccb",t:"ปิดคำสั่งบีบที่ท่อหรือที่ปั๊ม",
 svg:`${N("cc1",120,60,150,"หลอดเลือดแดง",{s:OR,fs:12,ht:30})}${N("cc2",360,60,150,"หัวใจ · AV node",{s:PK,fs:12,ht:30})}
 ${T(120,112,"",{id:"cv1",fs:12.5,c:"#fff"})}${T(360,112,"",{id:"cv2",fs:12.5,c:"#fff"})}
 ${N("cc3",120,170,170,"",{s:MU,fs:11.5,ht:28,tid:"cc3t"})}${N("cc4",360,170,170,"",{s:MU,fs:11.5,ht:28,tid:"cc4t"})}${LAB("q")}`,
 steps:[
 {c:"Ca²⁺ ผ่าน <b>L-type channel</b> = คำสั่งให้กล้ามเนื้อบีบ ทั้งที่หลอดเลือดและหัวใจ",run:A=>{A.pulse("#cc1").pulse("#cc2");SAY(A,"q","คำสั่งบีบ","");}},
 {c:"ลองเอง: เลือก CCB แล้วดูว่าทำที่ไหน",run:A=>{SAY(A,"q","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"CCB",o:["Amlodipine","Nifedipine IR","Diltiazem","Verapamil"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const D=[["ขยายมาก","ชีพจรคงที่","ข้อเท้าบวม","HFrEF ใช้ได้"],["ขยายเร็วมาก","หัวใจเต้นเร็วสะท้อน","ความดันตกฮวบ","ห้ามอมใต้ลิ้น"],["ขยายปานกลาง","AV node ช้า","คุมอัตรา AF","ห้ามใน HFrEF"],["ขยายน้อย","AV node ช้ามาก","ท้องผูกมาก","ห้ามคู่ β-blocker"]][v];
   tx(svg,"#cv1",D[0]);tx(svg,"#cv2",D[1]);tx(svg,"#cc3t",D[2]);tx(svg,"#cc4t",D[3]);svg.querySelector("#cc1 rect").setAttribute("stroke",v<2?GR:OR);svg.querySelector("#cc2 rect").setAttribute("stroke",v>=2?GR:PK);
   tx(svg,"#qn",["DHP · t½ 30–50 h","DHP ชนิดออกฤทธิ์สั้น","Non-DHP · benzothiazepine","Non-DHP · phenylalkylamine"][v]);tx(svg,"#qd","");
   return ["<b>Amlodipine</b>: ความดันตัวแรก","<b>Nifedipine IR</b>: ใช้ ER แทน","<b>Diltiazem</b>: ทั้งหัวใจและหลอดเลือด","<b>Verapamil</b>: เลือกหัวใจมากที่สุด · digoxin ↑"][v];}}},

{tp:"name",t:"ต่อจิ๊กซอว์ชื่อยาหัวใจ",
 svg:`${[0,1,2].map(i=>`<g id="m${i}"><rect x="${30+i*142}" y="52" width="136" height="54" rx="12" fill="#13294A" stroke="${[BL,Y,GR][i]}" stroke-width="3"/><text id="mp${i}" x="${98+i*142}" y="86" font-size="20" font-weight="700" fill="${[BL,Y,GR][i]}" text-anchor="middle">${["enal","a","pril"][i]}</text></g><g id="me${i}" style="opacity:0">${AR("ma"+i,98+i*142,112,98+i*142,134,{c:[BL,Y,GR][i]})}<text id="mt${i}" x="${98+i*142}" y="152" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">${["ชื่อเฉพาะ","ตัวเชื่อม","ACE inhibitor"][i]}</text></g>`).join("")}
 <g id="mr" style="opacity:0"><rect x="40" y="176" width="400" height="56" rx="14" fill="#0B1626" stroke="${OR}" stroke-width="2"/><text id="mr1" x="240" y="200" font-size="13.5" font-weight="700" fill="${OR}" text-anchor="middle">ethyl ester prodrug</text><text id="mr2" x="240" y="221" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">ตับเปลี่ยนเป็น enalaprilat · ไอจาก bradykinin</text></g>
 ${T(240,34,"Enalapril",{id:"mh",fs:17,fw:700})}${LAB("n")}`,
 steps:[
 {c:"แยกชื่อเป็นชิ้น: <b>enal · a · pril</b>",run:A=>{A.pulse("#m0");SAY(A,"n","ขั้นที่ 1 · แยกชิ้น","");}},
 {c:"แปลแต่ละชิ้นเป็น<b>ความหมาย</b>",run:A=>{A.on("#me0").later(350,A=>A.on("#me1")).later(700,A=>A.on("#me2"));SAY(A,"n","ขั้นที่ 2 · แปลความหมาย","");}},
 {c:"จากโครงสร้าง เดา<b>ฤทธิ์และผลข้างเคียง</b>",run:A=>{A.on("#mr",700);SAY(A,"n","ขั้นที่ 3 · เดาผล","");}},
 {c:"ลองเอง: เลือกยาตัวอื่น เดาก่อนอ่านเฉลย",run:A=>{SAY(A,"n","ลองเดาก่อน","");}}],
 ctl:{k:"pick",l:"เลือกชื่อยา",o:["Enalapril","Losartan","Metoprolol","Amlodipine","Atorvastatin"],v:0,go:3,
  set:(svg,v,live,cur)=>{const D=[["Enalapril",["enal","a","pril"],["ชื่อเฉพาะ","ตัวเชื่อม","ACE inhibitor"],"ethyl ester prodrug","ตับเปลี่ยนเป็น enalaprilat · ไอจาก bradykinin","-pril = ACE inhibitor"],
   ["Losartan",["lo","s","artan"],["ชื่อเฉพาะ","ตัวเชื่อม","AT₁ antagonist"],"biphenyl tetrazole","จับ AT₁ แทน angiotensin II · ไม่ไอ","-sartan = ARB"],
   ["Metoprolol",["meto","pro","lol"],["methoxyethyl","propanolamine","β-blocker"],"aryloxypropanolamine","เลือก β₁ · ผ่าน CYP2D6","-olol = β-blocker"],
   ["Amlodipine",["aml","o","dipine"],["amino-ethoxy","ตัวเชื่อม","dihydropyridine"],"วง 1,4-dihydropyridine","จับ L-type channel ที่หลอดเลือด · t½ ยาว","-dipine = DHP CCB"],
   ["Atorvastatin",["ator","va","statin"],["ชื่อเฉพาะ","ตัวเชื่อม","HMG-CoA inhibitor"],"คล้าย HMG-CoA","แย่งที่ enzyme · LDL receptor ↑","-vastatin = statin"]][cur===3?v:0];
   tx(svg,"#mh",D[0]);[0,1,2].forEach(i=>{tx(svg,"#mp"+i,D[1][i]);tx(svg,"#mt"+i,D[2][i]);});tx(svg,"#mr1",D[3]);tx(svg,"#mr2",D[4]);return cur===3?`<b>${D[0]}</b>: ${D[5]}`:END;}}}
];
})();
