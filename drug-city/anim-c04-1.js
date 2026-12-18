/* ▶ Animations in Explore · DRUG CITY 04 Endocrine · ANS.c04 (see anim-kit-2.js) */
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

ANS.c04=[
{tp:"gluc",t:"ยาเบาหวานทำงานที่อวัยวะไหน",
 svg:`${N("oc",240,140,124,"น้ำตาลในเลือด",{s:Y,fs:12,ht:30})}
 ${N("o1",86,70,104,"ตับ",{s:MU,fs:12.5,ht:30})}${N("o2",240,40,104,"ตับอ่อน",{s:MU,fs:12.5,ht:30})}${N("o3",394,70,104,"ไต",{s:MU,fs:12.5,ht:30})}${N("o4",120,222,134,"ไขมัน · กล้ามเนื้อ",{s:MU,fs:12,ht:30})}${N("o5",360,222,104,"ลำไส้",{s:MU,fs:12.5,ht:30})}
 ${AR("e1",138,80,176,126)}${AR("e2",240,56,240,124)}${AR("e3",302,140,342,90)}${AR("e4",190,154,146,206)}${AR("e5",330,206,290,156)}${LAB("g")}`,
 steps:[
 {c:"น้ำตาลในเลือดมาจาก<b>ลำไส้</b>และ<b>ตับ</b> · ถูกใช้โดย<b>ไขมันและกล้ามเนื้อ</b> · <b>ไต</b>กรองแล้วเก็บคืน · <b>ตับอ่อน</b>หลั่ง insulin คุม",run:A=>{A.pulse("#oc");SAY(A,"g","5 อวัยวะคุมน้ำตาล","ยาแต่ละกลุ่มทำงานคนละที่");}},
 {c:"ลองเอง: เลือกยา แล้วดูว่าไปทำงานที่อวัยวะไหน",run:A=>{SAY(A,"g","เลือกยาด้านล่าง","");}}],
 ctl:{k:"pick",l:"เลือกยา",o:["Metformin","SGLT2i","Sulfonylurea","DPP-4i","Pioglitazone","Insulin"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const H=[[1],[3],[2],[5,2],[4],[4,1]][v];[1,2,3,4,5].forEach(i=>svg.querySelector("#o"+i+" rect").setAttribute("stroke",H.includes(i)?GR:MU));
   tx(svg,"#gn",["ตับสร้างกลูโคสลด","ไตปล่อยกลูโคสทิ้ง","ตับอ่อนหลั่ง insulin ตลอด","GLP-1 อยู่นาน","ไขมันไว insulin","ทดแทน insulin ตรง"][v]);tx(svg,"#gd",["ไม่ทำให้น้ำตาลต่ำ","ปกป้องหัวใจและไต","น้ำตาลต่ำได้","insulin ตามระดับน้ำตาล","บวมน้ำ · ห้ามใน HF","น้ำตาลต่ำได้ · K⁺ เข้าเซลล์"][v]);
   return ["<b>Metformin</b> → ตับ (AMPK)","<b>SGLT2i</b> → ไต (proximal tubule)","<b>SU</b> → ตับอ่อน (K-ATP)","<b>DPP-4i</b> → ลำไส้และตับอ่อน (incretin)","<b>Pioglitazone</b> → ไขมันและกล้ามเนื้อ (PPAR-γ)","<b>Insulin</b> → กล้ามเนื้อ ไขมัน และตับ"][v];}}},

{tp:"met",t:"Metformin ตัดไฟโรงงานตับ",
 svg:`<rect x="24" y="24" width="432" height="128" rx="26" fill="#13294A" stroke="${OR}" stroke-width="2"/>${T(40,44,"เซลล์ตับ",{fs:11.5,c:MU,a:"start"})}
 <g id="mn1" style="opacity:0">${N("mq1",86,92,92,"Complex I ↓",{s:PK,fs:11.5,ht:28})}</g><g id="mn2" style="opacity:0">${N("mq2",196,92,84,"AMP ↑",{s:Y,fs:11.5,ht:28})}</g><g id="mn3" style="opacity:0">${N("mq3",298,92,76,"AMPK",{s:GR,fs:11.5,ht:28})}</g><g id="mn4" style="opacity:0">${N("mq4",400,92,92,"กลูโคส ↓",{s:BL,fs:11.5,ht:28})}</g>
 <g id="ma1" style="opacity:0">${AR("mr1",134,92,152,92)}</g><g id="ma2" style="opacity:0">${AR("mr2",240,92,258,92)}</g><g id="ma3" style="opacity:0">${AR("mr3",338,92,352,92)}</g>
 <rect x="40" y="190" width="400" height="20" rx="10" fill="rgba(255,255,255,.08)"/><rect x="40" y="190" width="100" height="20" rx="10" fill="${RED}" opacity=".7"/><rect x="140" y="190" width="50" height="20" fill="${Y}" opacity=".7"/><rect x="190" y="190" width="250" height="20" rx="10" fill="${GR}" opacity=".7"/>
 ${T(140,228,"30",{fs:11,c:MU})}${T(190,228,"45",{fs:11,c:MU})}${T(40,228,"0",{fs:11,c:MU})}${T(440,228,"100",{fs:11,c:MU})}${T(240,182,"eGFR",{fs:11.5,c:MU})}<path id="mk" d="M0 0 l-8 -13 h16z" fill="#fff" transform="translate(340,190)"/>${LAB("m")}`,
 steps:[
 {c:"Metformin เข้าเซลล์ตับแล้วยับยั้ง <b>complex I</b> ของไมโทคอนเดรีย",run:A=>{A.on("#mn1",500);SAY(A,"m","ตัดไฟบางส่วน","");}},
 {c:"พลังงานลด → <b>AMP สูงขึ้น</b> → <b>AMPK</b> ทำงาน",run:A=>{A.on("#ma1").on("#mn2",500).later(500,A=>A.on("#ma2").on("#mn3",500));SAY(A,"m","เครื่องวัดพลังงานเตือน","AMPK = โหมดประหยัด");}},
 {c:"AMPK สั่ง<b>ลด gluconeogenesis</b> → น้ำตาลลด · ไม่กระตุ้น insulin จึง<b>ไม่ทำให้น้ำตาลต่ำ</b>",run:A=>{A.on("#ma3").on("#mn4",500);SAY(A,"m","ตับผลิตน้ำตาลลด","HbA1c ลด ~1–1.5%");}},
 {c:"ลองเอง: ลาก eGFR แล้วอ่านว่าใช้ metformin ได้แค่ไหน",run:A=>{SAY(A,"m","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"eGFR (mL/min/1.73 m²)",min:10,max:90,step:5,v:60,go:3,
  set:(svg,v,live,cur)=>{if(cur!==3)return END;svg.querySelector("#mk").setAttribute("transform",`translate(${40+v*4},190)`);
   tx(svg,"#mn",`eGFR ${v}`);tx(svg,"#md",v<30?"หยุด metformin":v<45?"ไม่เกิน 1,000 mg/วัน":"ใช้ได้ตามปกติ");
   return v<30?"<b>< 30</b>: หยุด · เสี่ยง lactic acidosis":v<45?"<b>30–45</b>: ไม่เกิน 1,000 mg/วัน · ไม่เริ่มยาใหม่":"<b>≥ 45</b>: ใช้ได้ถึง 2,000–2,550 mg/วัน";}}},

{tp:"sglt",t:"SGLT2i ปิดเครื่องเก็บน้ำตาลคืน",
 svg:`<rect x="30" y="96" width="400" height="56" rx="28" fill="#13294A" stroke="${BL}" stroke-width="2"/>${T(40,172,"proximal tubule",{fs:11.5,c:MU,a:"start"})}${T(230,40,"เลือด",{fs:12,c:RED})}
 ${N("kp1",150,96,58,"SGLT2",{s:GR,fs:11,ht:22})}${N("kp2",260,96,58,"SGLT2",{s:GR,fs:11,ht:22})}${X("kx1",176,84,9)}${X("kx2",286,84,9)}
 ${P("kf","M40 124 H420")}${P("kr1","M150 118 V56")}${P("kr2","M260 118 V56")}
 <rect x="420" y="160" width="44" height="80" rx="8" fill="none" stroke="${MU}" stroke-width="2"/><rect id="kc" x="422" y="238" width="40" height="0" rx="6" fill="${Y}" opacity=".8"/>${T(442,256,"ปัสสาวะ",{fs:11,c:MU})}<path d="M430 140 V160" stroke="${MU}" stroke-width="2"/>${LAB("k")}`,
 steps:[
 {c:"ไตกรองกลูโคสลงท่อไต แล้วใช้ <b>SGLT2</b> ดูดกลับเกือบหมด (~90%)",run:A=>{A.flow("kf",{n:4,col:Y,r:5,ms:2200,loop:true});A.flow("kr1",{n:2,col:Y,r:5,ms:1600,loop:true});A.flow("kr2",{n:2,col:Y,r:5,ms:1600,loop:true});SAY(A,"k","เก็บน้ำตาลคืน","ปัสสาวะปกติไม่มีกลูโคส");}},
 {c:"ลองเอง: เลือกสถานการณ์ แล้วดูกลูโคสในปัสสาวะ",run:A=>{SAY(A,"k","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"สถานการณ์",o:["ไม่มียา","SGLT2i","SGLT2i + eGFR 30"],v:1,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;op(svg,"#kx1",v?1:0);op(svg,"#kx2",v?1:0);const h=[2,70,30][v];const c=svg.querySelector("#kc");c.setAttribute("height",h);c.setAttribute("y",238-h);
   tx(svg,"#kn",["กลูโคสในปัสสาวะ ~0 g","กลูโคสในปัสสาวะ ~70 g/วัน","กลูโคสในปัสสาวะน้อยลง"][v]);tx(svg,"#kd",["","+ Na⁺ และน้ำออกด้วย","แต่ยังปกป้องหัวใจไต"][v]);
   return ["ไม่มียา: SGLT2 เก็บกลูโคสคืนเกือบหมด","<b>SGLT2i</b>: กลูโคส ~70 g/วัน + Na⁺ ออก → น้ำตาล ความดัน น้ำหนักลด · เชื้อราอวัยวะเพศ","<b>eGFR ต่ำ</b>: กลูโคสถูกกรองน้อย ลดน้ำตาลได้น้อยลง แต่ผลต่อหัวใจและไตยังอยู่"][v];}}},

{tp:"dpp",t:"DPP-4i: insulin ตามระดับน้ำตาล",
 svg:`${N("dg",70,50,96,"GLP-1",{s:GR,fs:12,ht:28})}${N("dq",240,50,96,"DPP-4",{s:PK,fs:12,ht:28})}${X("dx",280,36,10)}${N("db",410,50,96,"β-cell",{s:Y,fs:12,ht:28})}${AR("da1",120,50,190,50)}<g id="da2" style="opacity:0">${AR("da3",120,66,360,66,{c:GR})}</g>
 ${T(96,152,"DPP-4i",{fs:12.5,c:GR,a:"end"})}<rect x="108" y="136" width="300" height="22" rx="11" fill="rgba(255,255,255,.08)"/><rect id="dbar1" x="108" y="136" width="0" height="22" rx="11" fill="${GR}"/>
 ${T(96,196,"SU",{fs:12.5,c:OR,a:"end"})}<rect x="108" y="180" width="300" height="22" rx="11" fill="rgba(255,255,255,.08)"/><rect id="dbar2" x="108" y="180" width="0" height="22" rx="11" fill="${OR}"/>${T(258,226,"insulin ที่หลั่ง",{fs:11,c:MU})}${LAB("d")}`,
 steps:[
 {c:"กินอาหาร → ลำไส้ส่ง <b>GLP-1</b> ไปบอกตับอ่อน แต่ <b>DPP-4</b> ตัดทิ้งในไม่กี่นาที",run:A=>{A.pulse("#dg").pulse("#dq");SAY(A,"d","จดหมายถูกทำลาย","");}},
 {c:"<b>Gliptin</b> ปิด DPP-4 → GLP-1 ไปถึง β-cell",run:A=>{A.on("#dx").on("#da2",500);SAY(A,"d","ถอดปลั๊กเครื่องทำลาย","GLP-1 อยู่นานขึ้น");}},
 {c:"ลองเอง: ลากระดับน้ำตาล เทียบ insulin จาก DPP-4i กับ SU (แบบจำลอง)",run:A=>{SAY(A,"d","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"น้ำตาลในเลือด (mg/dL)",min:60,max:240,step:10,v:180,go:2,
  set:(svg,v,live,cur)=>{if(cur!==2)return END;const a=Math.max(0,Math.min(1,(v-90)/130)),b=Math.min(1,.55+.45*Math.max(0,(v-90)/130));svg.querySelector("#dbar1").setAttribute("width",Math.round(300*a));svg.querySelector("#dbar2").setAttribute("width",Math.round(300*b));
   tx(svg,"#dn",`น้ำตาล ${v} mg/dL`);tx(svg,"#dd",v<90?"SU ยังหลั่ง insulin → เสี่ยงต่ำ":"");
   return v<90?"น้ำตาลต่ำ: DPP-4i แทบไม่หลั่ง insulin แต่ <b>SU ยังหลั่ง</b> → น้ำตาลต่ำ":v<150?"น้ำตาลปานกลาง: ทั้งคู่หลั่ง insulin":"น้ำตาลสูง: DPP-4i หลั่ง insulin มากขึ้นตามน้ำตาล";}}},

{tp:"su",t:"SU งัดประตู insulin ค้างไว้",
 svg:`<rect x="30" y="30" width="270" height="170" rx="40" fill="#13294A" stroke="${Y}" stroke-width="2"/>${T(46,52,"β-cell",{fs:12,c:Y,a:"start"})}
 ${N("s1",100,96,92,"กลูโคส → ATP",{s:MU,fs:11,ht:26})}${N("s2",220,96,84,"K-ATP ปิด",{s:OR,fs:11,ht:26})}${N("s3",100,160,92,"Ca²⁺ เข้า",{s:BL,fs:11,ht:26})}${N("s4",220,160,84,"Insulin ออก",{s:GR,fs:11,ht:26})}
 ${AR("sa1",146,96,178,96)}${AR("sa2",220,109,140,147)}${AR("sa3",146,160,178,160)}<g id="su" style="opacity:0">${N("sun",340,96,66,"SU",{s:PK,fs:12,ht:26})}${AR("sa4",307,96,262,96,{c:PK})}</g>
 <rect x="330" y="150" width="130" height="18" rx="9" fill="rgba(255,255,255,.08)"/><rect x="330" y="150" width="35" height="18" rx="9" fill="${RED}" opacity=".6"/><path id="sk" d="M0 0 l-7 -12 h14z" fill="#fff" transform="translate(400,150)"/>${T(395,186,"น้ำตาล 40 · 70 · 200",{fs:11,c:MU})}${LAB("s")}`,
 steps:[
 {c:"ปกติ: น้ำตาลเข้า β-cell → ATP เพิ่ม → <b>K-ATP ปิด</b> → Ca²⁺ เข้า → insulin ออก",run:A=>{A.pulse("#s2");SAY(A,"s","ประตูน้ำเปิดเมื่อน้ำตาลสูง","");}},
 {c:"<b>SU</b> จับ SUR1 ปิด K-ATP เอง → insulin ออก<b>ไม่ว่าน้ำตาลจะเท่าไร</b>",run:A=>{A.on("#su",500);SAY(A,"s","งัดประตูค้าง","");}},
 {c:"ลองเอง: เลือกสถานการณ์ แล้วดูน้ำตาล (แบบจำลอง)",run:A=>{SAY(A,"s","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"สถานการณ์",o:["กินข้าวปกติ","ข้ามมื้อ","+ Fluconazole","+ แอลกอฮอล์"],v:0,go:2,
  set:(svg,v,live,cur)=>{if(cur!==2)return END;const g=[115,62,52,58][v];svg.querySelector("#sk").setAttribute("transform",`translate(${(330+(g-40)/160*130).toFixed(1)},150)`);
   tx(svg,"#sn",`น้ำตาล ~${g} mg/dL`);tx(svg,"#sd",g<70?"น้ำตาลต่ำ":"");
   return ["กินข้าวปกติ: น้ำตาลอยู่ในเป้า","<b>ข้ามมื้อ</b>: insulin ยังออก → น้ำตาลต่ำ · งดยามื้อนั้น","<b>Fluconazole</b> ยับยั้ง CYP2C9 → SU สะสม → น้ำตาลต่ำ","<b>แอลกอฮอล์</b> ตับสร้างกลูโคสลด → น้ำตาลต่ำ"][v];}}},

{tp:"tzd",t:"Pioglitazone: ช้าแต่ได้ผล และบวมน้ำ",
 svg:`<circle cx="120" cy="110" r="74" fill="#13294A" stroke="${PU}" stroke-width="3"/>${T(120,52,"nucleus",{fs:11,c:MU})}${N("tp",120,100,96,"PPAR-γ",{s:PU,fs:12,ht:28})}<g id="tg" style="opacity:0">${N("tgn",120,148,96,"ยีนเปิด",{s:GR,fs:11.5,ht:26})}${AR("ta",120,116,120,132)}</g>
 ${T(262,84,"HbA1c ลด",{fs:12.5,c:GR,a:"start"})}<rect x="262" y="92" width="190" height="20" rx="10" fill="rgba(255,255,255,.08)"/><rect id="tb1" x="262" y="92" width="0" height="20" rx="10" fill="${GR}"/>
 ${T(262,148,"บวมน้ำ",{fs:12.5,c:OR,a:"start"})}<rect x="262" y="156" width="190" height="20" rx="10" fill="rgba(255,255,255,.08)"/><rect id="tb2" x="262" y="156" width="0" height="20" rx="10" fill="${OR}"/>${LAB("t")}`,
 steps:[
 {c:"Pioglitazone เข้า nucleus จับ <b>PPAR-γ</b> → เปิดยีนที่ทำให้เซลล์ไว insulin",run:A=>{A.pulse("#tp").on("#tg",600);SAY(A,"t","เปลี่ยนยีน ไม่ใช่เปลี่ยนทันที","");}},
 {c:"ลองเอง: ลากสัปดาห์ แล้วดูผลและบวมน้ำ (แบบจำลอง)",run:A=>{SAY(A,"t","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"สัปดาห์ที่",min:0,max:12,step:1,v:2,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const a=1-Math.exp(-v/4),e=Math.min(1,v/8);svg.querySelector("#tb1").setAttribute("width",Math.round(190*a));svg.querySelector("#tb2").setAttribute("width",Math.round(110*e));
   tx(svg,"#tn",`สัปดาห์ที่ ${v}`);tx(svg,"#td",`HbA1c ลด ~${(a*1.0).toFixed(1)}%`);
   return v<4?"ช่วงแรก: ผลยังน้อย ยีนกำลังเปลี่ยน":v<9?"ผลเพิ่มขึ้นเรื่อย ๆ · เริ่มบวม น้ำหนักขึ้น":"6–12 สัปดาห์: ได้ผลเต็มที่ · <b>ห้ามใน HF</b>";}}},

{tp:"ins",t:"Insulin 3 แบบ เวลาไม่เท่ากัน",
 svg:`<line x1="40" y1="214" x2="452" y2="214" stroke="${MU}" stroke-width="2"/>${[0,6,12,18,24].map(h=>T(40+h*17.2,232,h+":00",{fs:11,c:MU})).join("")}
 ${[7,12,18].map(h=>`<path d="M${40+h*17.2} 34 v10" stroke="${Y}" stroke-width="3"/>${T(40+h*17.2,30,"🍚",{fs:12})}`).join("")}
 <path id="ic" d="" fill="rgba(90,169,255,.2)" stroke="${BL}" stroke-width="3"/><path id="ib" d="" fill="rgba(200,107,255,.18)" stroke="${PU}" stroke-width="3"/>${LAB("i")}`,
 steps:[
 {c:"Insulin แต่ละชนิดต่างกันที่<b>เวลาเริ่ม · peak · อยู่นาน</b> · ต้องจับคู่กับมื้ออาหาร",run:A=>{SAY(A,"i","กราฟฤทธิ์ 24 ชั่วโมง","เลือกด้านล่าง");}},
 {c:"ลองเอง: เลือกชนิด insulin แล้วดูกราฟ (รูปทรงโดยประมาณ)",run:A=>{SAY(A,"i","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"ชนิด",o:["Aspart","Regular","Glargine","Glargine + aspart"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const X=h=>40+h*17.2,Y=e=>214-e*150;
   const bolus=(on,pk,dur)=>{let d="M40 214";for(let t=0;t<=24;t+=.25){let e=0;[7,12,18].forEach(m=>{const s=t-m+on;if(s>0&&s<dur)e+=Math.sin(Math.PI*Math.pow(s/dur,pk));});d+=` L${X(t).toFixed(1)} ${Y(Math.min(e,1)).toFixed(1)}`;}return d+" L452 214Z";};
   const flat=`M40 214 L${X(1.5)} ${Y(.32)} L452 ${Y(.32)} L452 214Z`;
   svg.querySelector("#ic").setAttribute("d",v===0||v===3?bolus(.25,.6,4):v===1?bolus(.5,.8,7):"M0 0");svg.querySelector("#ib").setAttribute("d",v>=2?flat:"M0 0");
   tx(svg,"#in",["Aspart","Regular","Glargine","Basal-bolus"][v]);tx(svg,"#id",["ฉีด 0–15 นาทีก่อนกิน","ฉีด 30 นาทีก่อนกิน · IV ได้","วันละครั้งเวลาเดิม","glargine เป็นพื้น + aspart ทุกมื้อ"][v]);
   return ["<b>Aspart</b>: เริ่ม 10–20 นาที peak 1 h อยู่ 3–5 h","<b>Regular</b>: เริ่ม 30 นาที peak 2–4 h อยู่ 6–8 h · มื้อติดกันอาจทับซ้อน","<b>Glargine</b>: ราบเรียบ ~24 h ไม่มี peak","<b>Basal-bolus</b>: เลียนแบบตับอ่อนปกติที่สุด"][v];}}},

{tp:"thy",t:"TSH กับ T4: ไทรอยด์ต่ำ สูง และยา",
 svg:`${N("yt",90,60,116,"ต่อมไทรอยด์",{s:OR,fs:12,ht:30})}${N("yo",90,120,72,"TPO",{s:Y,fs:12,ht:26})}${X("yx",126,108,9)}<g id="yl" style="opacity:0">${N("yln",90,184,120,"+ T4 สังเคราะห์",{s:GR,fs:11.5,ht:26})}</g>
 ${T(250,86,"TSH",{fs:13,c:BL,a:"end"})}<rect x="262" y="70" width="190" height="22" rx="11" fill="rgba(255,255,255,.08)"/><rect id="yb1" x="262" y="70" width="95" height="22" rx="11" fill="${BL}"/>
 ${T(250,146,"T4",{fs:13,c:OR,a:"end"})}<rect x="262" y="130" width="190" height="22" rx="11" fill="rgba(255,255,255,.08)"/><rect id="yb2" x="262" y="130" width="95" height="22" rx="11" fill="${OR}"/>
 <line x1="357" y1="62" x2="357" y2="160" stroke="#fff" stroke-dasharray="4 4" opacity=".5"/>${T(357,178,"ค่าปกติ",{fs:11,c:MU})}${LAB("y")}`,
 steps:[
 {c:"ต่อมไทรอยด์ใช้ <b>TPO</b> สร้าง T4 · ต่อมใต้สมองหลั่ง <b>TSH</b> ตรงข้ามกับ T4 (feedback)",run:A=>{A.pulse("#yo");SAY(A,"y","T4 สูง → TSH ต่ำ","T4 ต่ำ → TSH สูง");}},
 {c:"ลองเอง: เลือกภาวะ แล้วดู TSH และ T4",run:A=>{SAY(A,"y","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"ภาวะ",o:["ปกติ","Hypothyroid","+ Levothyroxine","Graves","+ Methimazole 6 wk"],v:1,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const R=[[95,95],[180,35],[95,95],[8,180],[90,100]][v];svg.querySelector("#yb1").setAttribute("width",R[0]);svg.querySelector("#yb2").setAttribute("width",R[1]);op(svg,"#yx",v===4?1:0);op(svg,"#yl",v===2?1:0);
   tx(svg,"#yn",["ปกติ","TSH สูง · T4 ต่ำ","กลับเป็นปกติ","TSH ต่ำ · T4 สูง","กลับเป็นปกติ"][v]);tx(svg,"#yd",["","อ่อนเพลีย ขี้หนาว","ตรวจ TSH หลัง 6–8 สัปดาห์","ใจสั่น น้ำหนักลด","ต้องรอฮอร์โมนในโกดังหมด"][v]);
   return ["ปกติ","<b>Hypothyroid</b>: T4 ต่ำ ต่อมใต้สมองเร่ง TSH","<b>Levothyroxine</b> เติม T4 · กินท้องว่าง แยกจาก Ca Fe","<b>Graves</b>: T4 สูง TSH ถูกกด","<b>Methimazole</b> ปิด TPO · ระวัง agranulocytosis"][v];}}},

{tp:"bone",t:"คนขุดกับคนเทปูนบนกระดูก",
 svg:`<rect x="30" y="150" width="420" height="60" rx="8" fill="#e8e1cf" opacity=".85"/>${T(240,232,"กระดูก",{fs:11.5,c:MU})}
 ${N("bc",120,110,110,"Osteoclast",{s:PK,fs:11.5,ht:28})}${N("bo",360,110,110,"Osteoblast",{s:GR,fs:11.5,ht:28})}${X("bx",168,96,10)}<g id="bpt">${N("bpn",240,40,118,"Parathyroid",{s:Y,fs:11.5,ht:28})}</g>
 ${T(118,264,"สลาย",{fs:11.5,c:PK,a:"end"})}<rect x="124" y="252" width="100" height="16" rx="8" fill="rgba(255,255,255,.08)"/><rect id="bb1" x="124" y="252" width="50" height="16" rx="8" fill="${PK}"/>
 ${T(302,264,"สร้าง",{fs:11.5,c:GR,a:"end"})}<rect x="308" y="252" width="100" height="16" rx="8" fill="rgba(255,255,255,.08)"/><rect id="bb2" x="308" y="252" width="50" height="16" rx="8" fill="${GR}"/>`,
 steps:[
 {c:"กระดูกซ่อมตลอด: <b>osteoclast</b> ขุด · <b>osteoblast</b> เทปูน · PTH จากพาราไทรอยด์คุมสมดุล",run:A=>{A.pulse("#bc").pulse("#bo");}},
 {c:"ลองเอง: เลือกยา แล้วดูการสลายและการสร้าง (เทียบคร่าว ๆ)",run:A=>{}}],
 ctl:{k:"pick",l:"เลือกยา",o:["ไม่มียา","Alendronate","Teriparatide","Cinacalcet"],v:1,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const R=[[50,50],[15,40],[60,90],[38,45]][v];svg.querySelector("#bb1").setAttribute("width",R[0]);svg.querySelector("#bb2").setAttribute("width",R[1]);op(svg,"#bx",v===1?1:0);
   svg.querySelector("#bo rect").setAttribute("stroke-width",v===2?5:2);svg.querySelector("#bpn rect").setAttribute("stroke",v===3?RED:Y);tx(svg,"#bpn text",v===3?"PTH ↓":"Parathyroid");
   return ["สมดุล: ขุดเท่ากับเท","<b>Alendronate</b>: osteoclast ตาย → สลายลดมาก · การสร้างลดตามเล็กน้อย","<b>Teriparatide</b> (ฉีดเป็นจังหวะ): osteoblast ทำงานเด่น → สร้างมากกว่าสลาย","<b>Cinacalcet</b>: CaSR ไวขึ้น → PTH ลด · ระวัง Ca ต่ำ"][v];}}},

{tp:"pit",t:"เบรกธรรมชาติของต่อมใต้สมอง",
 svg:`${N("ph",240,40,150,"Hypothalamus",{s:MU,fs:12,ht:28})}${N("pdo",150,110,120,"Dopamine (เบรก)",{s:BL,fs:11,ht:26})}${N("pss",330,110,128,"Somatostatin (เบรก)",{s:BL,fs:11,ht:26})}
 ${N("pl",150,178,104,"Lactotroph",{s:PK,fs:11.5,ht:26})}${N("pg",330,178,104,"Somatotroph",{s:OR,fs:11.5,ht:26})}${AR("pa1",150,124,150,162)}${AR("pa2",330,124,330,162)}
 ${T(150,214,"Prolactin",{fs:11,c:PK})}<rect x="100" y="222" width="100" height="14" rx="7" fill="rgba(255,255,255,.08)"/><rect id="pb1" x="100" y="222" width="50" height="14" rx="7" fill="${PK}"/>
 ${T(330,214,"GH",{fs:11,c:OR})}<rect x="280" y="222" width="100" height="14" rx="7" fill="rgba(255,255,255,.08)"/><rect id="pb2" x="280" y="222" width="50" height="14" rx="7" fill="${OR}"/>${LAB("p")}`,
 steps:[
 {c:"Hypothalamus ใช้ <b>dopamine</b> เบรก prolactin และ <b>somatostatin</b> เบรก GH",run:A=>{A.pulse("#pdo").pulse("#pss");SAY(A,"p","เบรกสองตัว","");}},
 {c:"ลองเอง: เลือกภาวะหรือยา แล้วดูฮอร์โมน",run:A=>{SAY(A,"p","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"ภาวะ",o:["ปกติ","Prolactinoma","+ Cabergoline","Acromegaly","+ Octreotide"],v:1,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const R=[[50,50],[100,50],[45,50],[50,100],[50,45]][v];svg.querySelector("#pb1").setAttribute("width",R[0]);svg.querySelector("#pb2").setAttribute("width",R[1]);
   svg.querySelector("#pdo rect").setAttribute("stroke-width",v===2?5:2);svg.querySelector("#pss rect").setAttribute("stroke-width",v===4?5:2);
   tx(svg,"#pn",["ปกติ","Prolactin สูง","Prolactin ลด","GH สูง","GH ลด"][v]);tx(svg,"#pd",["","น้ำนมไหล ประจำเดือนขาด","D₂ agonist สัปดาห์ละ 2 ครั้ง","มือเท้าโต","ระวังนิ่วถุงน้ำดี"][v]);
   return ["ปกติ","<b>Prolactinoma</b>: เนื้องอกหลั่ง prolactin เกิน","<b>Cabergoline</b> ดึงเบรก D₂ แน่นขึ้น → prolactin ลด ก้อนยุบ","<b>Acromegaly</b>: GH เกิน","<b>Octreotide</b> กดเบรก somatostatin → GH ลด"][v];}}},

{tp:"name",t:"ต่อจิ๊กซอว์ชื่อยาต่อมไร้ท่อ",
 svg:`${[0,1,2].map(i=>`<g id="m${i}"><rect x="${30+i*142}" y="52" width="136" height="54" rx="12" fill="#13294A" stroke="${[BL,Y,GR][i]}" stroke-width="3"/><text id="mp${i}" x="${98+i*142}" y="86" font-size="20" font-weight="700" fill="${[BL,Y,GR][i]}" text-anchor="middle">${["empa","gli","flozin"][i]}</text></g><g id="me${i}" style="opacity:0">${AR("ma"+i,98+i*142,112,98+i*142,134,{c:[BL,Y,GR][i]})}<text id="mt${i}" x="${98+i*142}" y="152" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">${["ชื่อเฉพาะ","glucose","phlorizin → SGLT2"][i]}</text></g>`).join("")}
 <g id="mr" style="opacity:0"><rect x="40" y="176" width="400" height="56" rx="14" fill="#0B1626" stroke="${OR}" stroke-width="2"/><text id="mr1" x="240" y="200" font-size="13.5" font-weight="700" fill="${OR}" text-anchor="middle">C-glucoside</text><text id="mr2" x="240" y="221" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">ทนการย่อยในลำไส้ · ขับกลูโคสทางไต</text></g>
 ${T(240,34,"Empagliflozin",{id:"mh",fs:17,fw:700})}${LAB("n")}`,
 steps:[
 {c:"แยกชื่อเป็นชิ้น: <b>empa · gli · flozin</b>",run:A=>{A.pulse("#m0");SAY(A,"n","ขั้นที่ 1 · แยกชิ้น","");}},
 {c:"แปลแต่ละชิ้นเป็น<b>ความหมาย</b>",run:A=>{A.on("#me0").later(350,A=>A.on("#me1")).later(700,A=>A.on("#me2"));SAY(A,"n","ขั้นที่ 2 · แปลความหมาย","");}},
 {c:"จากโครงสร้าง เดา<b>ฤทธิ์และผลข้างเคียง</b>",run:A=>{A.on("#mr",700);SAY(A,"n","ขั้นที่ 3 · เดาผล","");}},
 {c:"ลองเอง: เลือกยาตัวอื่น เดาก่อนอ่านเฉลย",run:A=>{SAY(A,"n","ลองเดาก่อน","");}}],
 ctl:{k:"pick",l:"เลือกชื่อยา",o:["Empagliflozin","Sitagliptin","Pioglitazone","Alendronate","Levothyroxine"],v:0,go:3,
  set:(svg,v,live,cur)=>{const D=[["Empagliflozin",["empa","gli","flozin"],["ชื่อเฉพาะ","glucose","phlorizin → SGLT2"],"C-glucoside","ทนการย่อยในลำไส้ · ขับกลูโคสทางไต","-gliflozin = SGLT2 inhibitor"],
   ["Sitagliptin",["sita","glip","tin"],["ชื่อเฉพาะ","glucose","peptidase inhibitor"],"β-amino acid amide","จับ DPP-4 แทนปลายของ GLP-1","-gliptin = DPP-4 inhibitor"],
   ["Pioglitazone",["pio","glit","azone"],["ชื่อเฉพาะ","glucose","thiazolidinedione"],"วง TZD","จับ PPAR-γ · บวมน้ำ","-glitazone = TZD"],
   ["Alendronate",["alen","dron","ate"],["aminopentyl","bisphosphonate","เกลือ"],"P–C–P + หมู่ N","เกาะกระดูก · ยับยั้ง FPP synthase","-dronate = bisphosphonate"],
   ["Levothyroxine",["levo","thyr","oxine"],["L-isomer","thyroid","thyroxine T4"],"iodine 4 อะตอม","t½ ~7 วัน · ต้องเปลี่ยนเป็น T3","L-T4"]][cur===3?v:0];
   tx(svg,"#mh",D[0]);[0,1,2].forEach(i=>{tx(svg,"#mp"+i,D[1][i]);tx(svg,"#mt"+i,D[2][i]);});tx(svg,"#mr1",D[3]);tx(svg,"#mr2",D[4]);return cur===3?`<b>${D[0]}</b>: ${D[5]}`:END;}}}
];
})();
