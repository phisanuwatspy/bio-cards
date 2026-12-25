/* ▶ Animations in Explore · A&P Final 2 · บท 26–27 · ANS.cNN=[{tp,t,svg,steps,ctl?}] (see anim-kit-3.js) · facts from each chapter's own topics */
window.ANS=window.ANS||{};
(function(){
const T=(x,y,t,o)=>{o=o||{};return `<text x="${x}" y="${y}" font-size="${o.fs||13}" font-weight="${o.fw||600}" fill="${o.c||"#E8EEF7"}" text-anchor="${o.a||"middle"}"${o.id?` id="${o.id}"`:""}${o.h?' style="opacity:0"':""}>${t}</text>`;};
const P=(id,d)=>`<path id="${id}" d="${d}" fill="none" stroke="none"/>`;
const H=h=>h?' style="opacity:0"':"";
/* pill with centred label */
const B=(id,x,y,w,h,l,o)=>{o=o||{};return `<g id="${id}"${H(o.h)}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx==null?h/2:o.rx}" fill="${o.f||"#13294A"}" stroke="${o.s||"#7FB8FF"}" stroke-width="2"/>${T(x+w/2,y+h/2+(o.fs||12.5)*0.36,l,{fs:o.fs||12.5,c:o.c||"#E8EEF7",fw:o.fw})}</g>`;};
/* arrow from (x1,y1) to (x2,y2) */
const AR=(id,x1,y1,x2,y2,o)=>{o=o||{};const a=Math.atan2(y2-y1,x2-x1),L=9,c=o.c||"#FFD36A";const p1=[x2-L*Math.cos(a-0.45),y2-L*Math.sin(a-0.45)],p2=[x2-L*Math.cos(a+0.45),y2-L*Math.sin(a+0.45)];
  return `<g id="${id}"${H(o.h)}><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${o.w||2.5}" stroke-linecap="round"${o.d?' stroke-dasharray="5 4"':""}/><polygon points="${x2},${y2} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${c}"/></g>`;};
const ION=(x,y,l,c,o)=>{o=o||{};return `<g${o.id?` id="${o.id}"`:""}${o.cls?` class="${o.cls}"`:""}${H(o.h)}><circle cx="${x}" cy="${y}" r="${o.r||10}" fill="${c}" stroke="#0F1E33" stroke-width="1.5"/><text x="${x}" y="${y+3.5}" font-size="${o.fs||9}" font-weight="700" fill="#0F1E33" text-anchor="middle">${l}</text></g>`;};
/* label row at the bottom: bold name + short line */
const LAB=(pre)=>`${T(240,262,"",{id:pre+"n",fs:14,fw:700,c:"#FFD36A"})}${T(240,284,"",{id:pre+"d",fs:12.5,c:"#BFD3EE"})}`;
const SAY=(A,pre,n,d)=>A.txt("#"+pre+"n",n).txt("#"+pre+"d",d||"");
ANS.H={T,P,B,AR,ION,LAB,SAY,H};
const Y="#FFD36A",OR="#F2A541",GR="#5FD39A",BL="#7FB8FF",PK="#F27D7D",PU="#B79CF2",MU="#9FB4D3",BONE="#E9D8B4",BONED="#C9B48A";

/* ================= c26 Skeletal ================= */
ANS.c26=[
{tp:"fn",t:"กระดูก = คอนกรีตเสริมเหล็ก",
 svg:`<g id="a1bone"><path id="a1sh" d="M100 100 Q240 101 380 100" stroke="${BONE}" stroke-width="26" stroke-linecap="round" fill="none"/>
  <circle id="a1k1" cx="96" cy="88" r="17" fill="${BONE}"/><circle id="a1k2" cx="96" cy="112" r="17" fill="${BONE}"/><circle id="a1k3" cx="384" cy="88" r="17" fill="${BONE}"/><circle id="a1k4" cx="384" cy="112" r="17" fill="${BONE}"/>
  <path id="a1cr" d="M232 86 L246 96 L234 104 L248 114" stroke="#0F1E33" stroke-width="3" fill="none" style="opacity:0"/></g>
 ${B("a1f1",30,20,124,28,"Support · พยุง",{h:1,s:Y})}${B("a1f2",178,20,124,28,"Protection",{h:1,s:Y})}${B("a1f3",326,20,124,28,"Movement",{h:1,s:Y})}
 ${B("a1f4",86,146,140,28,"Storage · Ca²⁺ · P",{h:1,s:GR})}${B("a1f5",254,146,140,28,"Blood cells",{h:1,s:PK})}
 ${AR("a1ld",240,54,240,82,{h:1,c:PK,w:4})}
 <g id="a1bar" style="opacity:0"><rect x="40" y="198" width="280" height="30" fill="${BONED}" id="a1m"/><rect x="320" y="198" width="80" height="30" fill="${OR}" id="a1c"/><rect x="400" y="198" width="40" height="30" fill="${BL}"/>
  ${T(180,250,"Mineral 70% · แข็งแต่เปราะ",{fs:12.5})}${T(360,250,"Collagen 20%",{fs:12})}${T(420,272,"น้ำ 10%",{fs:12})}${T(180,272,"(calcium phosphate)",{fs:11.5,c:MU})}</g>`,
 steps:[
 {c:"นี่คือกระดูกท่อนหนึ่ง ดูว่ามันทำงานอะไรได้บ้าง",run:A=>{A.on("#a1bone");}},
 {c:"<b>Support · Protection · Movement</b>: เป็นโครงพยุง ป้องกันอวัยวะ (skull ป้องกันสมอง · ribs ป้องกันอวัยวะในทรวงอก) และเป็นจุดยึดกล้ามเนื้อ",run:A=>{A.on("#a1f1").later(250,A=>A.on("#a1f2")).later(500,A=>A.on("#a1f3"));}},
 {c:"<b>Storage</b> เก็บ calcium กับ phosphorus และ <b>Blood cell production</b>: bone marrow สร้าง RBC, WBC, platelet",run:A=>{A.on("#a1f4").later(300,A=>A.on("#a1f5"));}},
 {c:"เนื้อกระดูก = <b>mineral 70%</b> (calcium phosphate) + <b>organic 20%</b> (ส่วนใหญ่ collagen) + <b>น้ำ 10%</b>",run:A=>{A.on("#a1bar",700);}},
 {c:"mineral ให้ความ <b>แข็ง</b> แต่เปราะ · collagen ให้ความ <b>เหนียว</b> ทนแรงดึงและแรงบิด → เหมือนปูน + เหล็กเส้น",run:A=>{A.hl("#a1m").later(900,A=>{A.un("#a1m").hl("#a1c");});}},
 {c:"ลองเอง: กดปุ่มด้านล่าง เอาส่วนผสมออกทีละอย่าง แล้วดูว่ากระดูกรับแรงกด (ลูกศรแดง) อย่างไร",run:A=>{A.on("#a1ld").pulse("#a1ld");}}],
 ctl:{k:"pick",l:"เอาส่วนผสมออก",o:["ครบทั้งคู่","ขาด collagen","ขาด mineral"],v:0,go:5,
  set:(svg,v,live,cur)=>{const sh=svg.querySelector("#a1sh"),cr=svg.querySelector("#a1cr"),q=cur===5?[104,100,160][v]:101,col=cur===5?[BONE,"#F4EEDF","#F2C9A0"][v]:BONE;
   sh.setAttribute("d",`M100 100 Q240 ${q} 380 100`);sh.setAttribute("stroke",col);svg.querySelectorAll("#a1k1,#a1k2,#a1k3,#a1k4").forEach(c=>c.setAttribute("fill",col));cr.style.opacity=(cur===5&&v===1)?1:0;
   return cur!==5?"กด ▶ หรือ ถัดไป → จนถึงขั้นสุดท้าย แล้วเลือกปุ่มด้านบน":["<b>ครบทั้งคู่</b> → แข็งและเหนียว งอนิดเดียวแล้วคืนรูป","<b>เหลือแต่ mineral</b> → แข็งแต่เปราะ รับแรงบิดไม่ได้จึง <b>หัก</b>","<b>เหลือแต่ collagen</b> → เหนียวแต่ไม่แข็ง <b>งอ</b> ตามแรงกด"][v];}}},

{tp:"tis",t:"ทีมก่อสร้างกระดูก 3 เซลล์",
 svg:`<rect x="20" y="150" width="440" height="96" fill="${BONED}" opacity=".55"/>${T(64,236,"bone matrix",{fs:11.5,c:"#0F1E33",a:"start"})}
 <rect id="a2os" x="40" y="146" width="190" height="10" fill="#F4EEDF" style="opacity:0"/>
 <g id="a2ob">${[60,100,140,180].map((x,i)=>`<g id="a2b${i}"><ellipse cx="${x}" cy="132" rx="16" ry="12" fill="${GR}" stroke="#0F1E33" stroke-width="1.5"/><circle cx="${x}" cy="132" r="4" fill="#0F1E33"/></g>`).join("")}</g>
 ${T(120,108,"Osteoblast · สร้าง osteoid",{fs:12.5,c:GR})}
 <g id="a2cy" style="opacity:0"><ellipse cx="140" cy="200" rx="18" ry="10" fill="#0F1E33" opacity=".35"/><path id="a2can" d="M122 200 H92 M158 200 H200 M140 190 V164 M128 208 L110 230 M152 208 L172 230" stroke="#6E5A33" stroke-width="2" fill="none"/></g>
 ${T(140,276,"",{id:"a2cyl",fs:12.5,c:Y})}
 <g id="a2oc" style="opacity:0"><path d="M300 150 Q300 100 360 100 Q420 100 420 150 Z" fill="${PU}" stroke="#0F1E33" stroke-width="1.5"/>${[330,355,380].map(x=>`<circle cx="${x}" cy="128" r="5" fill="#0F1E33"/>`).join("")}<path d="M304 150 q6 6 12 0 q6 6 12 0 q6 6 12 0 q6 6 12 0 q6 6 12 0 q6 6 12 0 q6 6 12 0 q6 6 12 0 q6 6 12 0" stroke="#0F1E33" stroke-width="1.5" fill="none"/></g>
 ${T(360,86,"",{id:"a2ocl",fs:12.5,c:PU})}
 <path id="a2pit" d="M306 150 Q360 196 414 150 Z" fill="#0F1E33" style="opacity:0"/>
 ${P("a2h","M330 140 Q340 160 350 172")}${P("a2h2","M392 140 Q384 160 372 172")}${P("a2ca","M418 146 Q446 110 450 44")}
 ${T(452,30,"",{id:"a2bl",fs:12.5,c:PK,a:"end"})}`,
 steps:[
 {c:"<b>Osteoblast</b> (เซลล์ตัวอ่อน) เรียงแถวที่ผิวกระดูก พร้อมสร้าง",run:A=>{A.on("#a2ob").pulse("#a2b1");}},
 {c:"Osteoblast หลั่ง <b>osteoid</b> (collagen + proteoglycans) แล้ว osteoid สะสมแร่ธาตุ = <b>mineralization</b>",run:A=>{A.on("#a2os",800).later(1200,A=>A.fill("#a2os",BONED));}},
 {c:"Osteoblast ถูกฝังใน matrix ที่ตัวเองสร้าง → กลายเป็น <b>osteocyte</b> ใน lacuna และส่งสัญญาณถึงเพื่อนผ่าน <b>canaliculi</b>",run:A=>{A.to("#a2b2",0,68,1100).later(1000,A=>{A.on("#a2cy").draw("#a2can",900).txt("#a2cyl","Osteocyte ใน lacuna");});}},
 {c:"<b>Osteoclast</b>: เซลล์ใหญ่ หลาย nucleus เกิดจาก monocyte รวมกัน · ขอบหยัก = ruffled border",run:A=>{A.on("#a2oc").txt("#a2ocl","Osteoclast · ทีมรื้อ");}},
 {c:"Osteoclast ปั๊ม <b>H⁺</b> + หลั่ง enzyme ละลาย matrix → <b>bone resorption</b> · Ca²⁺ ถูกปล่อยเข้าเลือด",run:A=>{A.flow("a2h",{n:2,col:Y,lab:"H⁺",r:9,ms:1400,loop:true}).flow("a2h2",{n:2,col:Y,lab:"H⁺",r:9,ms:1400,loop:true}).on("#a2pit",900).later(900,A=>A.flow("a2ca",{n:3,col:GR,lab:"Ca",r:10,fs:8,ms:2000,loop:true}).txt("#a2bl","→ เลือด"));}}]},

{tp:"mic",t:"เดินเข้าไปใน osteon",
 svg:`${T(240,30,"",{id:"a3t",fs:14,fw:700,c:Y})}${T(240,52,"",{id:"a3d",fs:12.5,c:"#BFD3EE"})}
 <g id="a3rings">${[24,40,56,72,88].map((r,i)=>`<circle cx="125" cy="175" r="${r}" fill="none" stroke="${BONE}" stroke-width="${i%2?5:3}" opacity=".85" style="opacity:0" class="a3r"/>`).join("")}</g>
 <g id="a3cc" style="opacity:0"><circle cx="125" cy="175" r="12" fill="#3A1020" stroke="${PK}" stroke-width="2"/><circle cx="121" cy="175" r="3.5" fill="${PK}"/><circle cx="129" cy="175" r="3.5" fill="${Y}"/></g>
 <g id="a3lac" style="opacity:0">${[[125,143],[157,175],[125,207],[93,175],[148,152],[102,198],[148,198],[102,152],[125,111],[189,175],[61,175],[125,239]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="3" fill="#0F1E33" stroke="${BONED}"/>`).join("")}</g>
 <path id="a3can" d="M125 163 V115 M137 175 H185 M125 187 V235 M113 175 H65 M134 166 L145 155 M116 184 L105 195 M134 184 L145 195 M116 166 L105 155" stroke="#6E5A33" stroke-width="1.6" fill="none" style="opacity:0"/>
 ${P("a3n","M125 175 L125 112")}${P("a3n2","M125 175 L188 175")}
 <rect id="a3vk" x="10" y="171" width="103" height="9" rx="4" fill="#3A1020" stroke="${PK}" stroke-width="1.5" style="opacity:0"/>
 <g id="a3sp" style="opacity:0"><path d="M290 90 L330 130 L300 180 L350 220 L320 260 M330 130 L380 110 L420 150 L460 120 M380 110 L390 180 L350 220 M390 180 L440 200 L420 250 M300 180 L270 230" stroke="${BONE}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  ${[[315,150],[365,165],[410,180],[345,250],[300,215],[420,110],[440,235]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="${PK}"/>`).join("")}</g>`,
 steps:[
 {c:"ใจกลาง osteon คือ <b>Haversian (central) canal</b> มี blood vessel และ nerve วิ่งผ่าน",run:A=>{A.on("#a3cc").pulse("#a3cc");A.txt("#a3t","Haversian canal").txt("#a3d","ช่องกลาง · blood vessel + nerve");}},
 {c:"ล้อมด้วย <b>concentric lamellae</b> เป็นวงซ้อน collagen สลับทิศระหว่างชั้น → ทนแรงบิด",run:A=>{A.on(".a3r",600);A.txt("#a3t","Concentric lamellae").txt("#a3d","วงซ้อน · collagen สลับทิศ → ทนแรงบิด");}},
 {c:"ระหว่าง lamella มีช่อง <b>lacunae</b> = บ้านของ osteocyte",run:A=>{A.on("#a3lac",700).hl("#a3lac");A.txt("#a3t","Lacunae").txt("#a3d","ช่องว่าง = ที่อยู่ osteocyte");}},
 {c:"<b>Canaliculi</b> ท่อเล็กเชื่อม lacunae ส่งสารอาหารจาก canal ออกไปถึงทุกเซลล์",run:A=>{A.draw("#a3can",900).later(700,A=>A.flow("a3n",{n:3,col:Y,r:5,ms:1600,loop:true}).flow("a3n2",{n:3,col:Y,r:5,ms:1600,loop:true}));A.txt("#a3t","Canaliculi").txt("#a3d","ท่อเล็กเชื่อม lacunae · ส่งสารอาหาร");}},
 {c:"<b>Volkmann's (perforating) canal</b> วิ่งตามขวาง ตั้งฉากกับ central canal เชื่อม periosteum เข้ามา",run:A=>{A.on("#a3vk",700).hl("#a3vk");A.txt("#a3t","Volkmann's canal").txt("#a3d","ตามขวาง · เชื่อม periosteum");}},
 {c:"เทียบ: <b>compact bone</b> = osteon ซ้อนวง · <b>spongy bone</b> = ตาข่าย trabeculae ไม่มี canal ช่องว่างมี red marrow",run:A=>{A.on("#a3sp",800);A.txt("#a3t","Compact (ซ้าย) vs Spongy (ขวา)").txt("#a3d","spongy = trabeculae · ไม่มี osteon");}}]},

{tp:"cls",t:"ผ่าครึ่ง long bone",
 svg:`${T(78,40,"Epiphysis",{fs:12.5,c:MU})}${T(240,40,"Diaphysis",{fs:12.5,c:MU})}${T(402,40,"Epiphysis",{fs:12.5,c:MU})}
 <g id="a4b"><ellipse cx="78" cy="140" rx="52" ry="62" fill="${BONE}"/><ellipse cx="402" cy="140" rx="52" ry="62" fill="${BONE}"/><rect x="100" y="112" width="280" height="56" fill="${BONE}"/></g>
 <g id="a4ac" style="opacity:0"><path d="M50 88 A52 62 0 0 0 50 192" stroke="${BL}" stroke-width="8" fill="none"/><path d="M430 88 A52 62 0 0 1 430 192" stroke="${BL}" stroke-width="8" fill="none"/></g>
 <path id="a4pe" d="M120 108 H360 M120 172 H360" stroke="${PU}" stroke-width="4" fill="none" style="opacity:0"/>
 <g id="a4sh" style="opacity:0">${[150,190,230,270,310].map(x=>`<line x1="${x}" y1="104" x2="${x+6}" y2="113" stroke="${PU}" stroke-width="2"/>`).join("")}</g>
 <rect id="a4mc" x="128" y="126" width="224" height="28" rx="6" fill="${Y}" style="opacity:0"/>
 <rect id="a4en" x="128" y="126" width="224" height="28" rx="6" fill="none" stroke="${GR}" stroke-width="2.5" stroke-dasharray="6 4" style="opacity:0"/>
 <g id="a4sp" style="opacity:0">${[[60,120],[80,150],[66,170],[92,118],[100,160],[420,120],[400,150],[414,170],[388,118],[380,160]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="${PK}"/>`).join("")}</g>
 ${LAB("a4")}`,
 steps:[
 {c:"long bone มี 2 ส่วนหลัก: <b>epiphysis</b> (ปลาย ส่วนใหญ่ spongy) และ <b>diaphysis</b> (shaft ทำจาก compact bone)",run:A=>{A.on("#a4b");SAY(A,"a4","Epiphysis · Diaphysis","ปลาย = spongy · shaft = compact");}},
 {c:"<b>Articular cartilage</b> (hyaline) คลุมปลาย epiphysis ลดแรงเสียดทานในข้อ",run:A=>{A.draw("#a4ac path",900);A.on("#a4ac");SAY(A,"a4","Articular cartilage","hyaline · ลดเสียดทานในข้อ");}},
 {c:"<b>Periosteum</b> = fibrous membrane คลุมนอก diaphysis ยึดติดกระดูกด้วย <b>Sharpey's fibers</b>",run:A=>{A.draw("#a4pe",1000).later(800,A=>A.on("#a4sh"));SAY(A,"a4","Periosteum + Sharpey's fibers","เยื่อนอก · collagen ยึดติดกระดูก");}},
 {c:"ช่องกลาง shaft = <b>medullary cavity</b> · ผู้ใหญ่เป็น yellow marrow (ไขมัน) · บุด้วย <b>endosteum</b>",run:A=>{A.on("#a4mc",700).later(700,A=>A.on("#a4en"));SAY(A,"a4","Medullary cavity · endosteum","ผู้ใหญ่ = yellow marrow · ทารก = red");}},
 {c:"red marrow (สร้างเม็ดเลือด) ในผู้ใหญ่อยู่ใน spongy bone เช่นหัว humerus/femur · ถ้า anemia รุนแรง yellow เปลี่ยนกลับเป็น red ได้",run:A=>{A.on("#a4sp",700).pulse("#a4sp");SAY(A,"a4","Red marrow ใน spongy bone","สร้างเม็ดเลือด → บท 29");}}]},

{tp:"dev",t:"สร้างกระดูก 2 ทาง",
 svg:`${T(120,26,"Intramembranous",{fs:13.5,fw:700,c:GR})}${T(360,26,"Endochondral",{fs:13.5,fw:700,c:BL})}<line x1="240" y1="40" x2="240" y2="250" stroke="#2A3F60" stroke-width="2"/>
 <rect x="22" y="60" width="196" height="150" rx="16" fill="#13294A" stroke="${MU}" stroke-dasharray="5 4"/>
 <g id="a5m">${[[50,80],[90,95],[140,78],[180,100],[60,140],[110,130],[160,150],[200,180],[70,190],[130,185],[95,165],[175,125]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="6" fill="${MU}" class="a5d"/>`).join("")}</g>
 <g id="a5ob" style="opacity:0">${[[100,120],[120,140],[140,120],[110,160],[135,160]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="${GR}" stroke="#0F1E33"/>`).join("")}</g>
 <path id="a5sp" d="M60 110 L100 125 L140 105 L185 130 M100 125 L110 170 L70 185 M110 170 L160 175 L190 160 M140 105 L130 75" stroke="${BONE}" stroke-width="6" stroke-linecap="round" fill="none" style="opacity:0"/>
 <g id="a5cm" style="opacity:0"><path d="M300 60 h120 a20 20 0 0 1 0 40 h-30 v70 h30 a20 20 0 0 1 0 40 h-120 a20 20 0 0 1 0 -40 h30 v-70 h-30 a20 20 0 0 1 0 -40 Z" fill="#1E3A63" stroke="${BL}" stroke-width="2.5"/></g>
 <path id="a5col" d="M330 104 V166 M390 104 V166" stroke="${BONE}" stroke-width="7" fill="none" style="opacity:0"/>
 <circle id="a5poc" cx="360" cy="135" r="9" fill="${Y}" style="opacity:0"/>
 <rect id="a5med" x="342" y="112" width="36" height="46" rx="8" fill="#0F1E33" style="opacity:0"/>
 <g id="a5soc" style="opacity:0"><circle cx="360" cy="80" r="9" fill="${Y}"/><circle cx="360" cy="190" r="9" fill="${Y}"/></g>
 <g id="a5ep" style="opacity:0"><line x1="320" y1="101" x2="400" y2="101" stroke="${BL}" stroke-width="5"/><line x1="320" y1="169" x2="400" y2="169" stroke="${BL}" stroke-width="5"/></g>
 ${T(120,236,"",{id:"a5l1",fs:12.5,c:GR})}${T(120,256,"",{id:"a5l1b",fs:11.5,c:MU})}${T(360,236,"",{id:"a5l2",fs:12.5,c:BL})}${T(360,256,"",{id:"a5l2b",fs:11.5,c:MU})}`,
 steps:[
 {c:"ทางที่ 1 <b>Intramembranous</b>: เริ่มจาก mesenchymal cells ใน fibrous membrane",run:A=>{A.txt("#a5l1","Fibrous membrane").txt("#a5l1b","mesenchymal cells");}},
 {c:"mesenchymal cells รวมตัวเป็น <b>ossification center</b> กลายเป็น osteoblast หลั่ง osteoid",run:A=>{A.on("#a5ob",600).pulse("#a5ob");A.txt("#a5l1","Ossification center").txt("#a5l1b","→ osteoblast หลั่ง osteoid");}},
 {c:"เกิด <b>spicules</b> รวมเป็น trabeculae (woven bone) → ได้ <b>flat bones</b>: skull, face, clavicle",run:A=>{A.draw("#a5sp",1200);A.txt("#a5l1","Spicules → woven bone").txt("#a5l1b","flat bones · skull · clavicle");}},
 {c:"ทางที่ 2 <b>Endochondral</b>: เริ่มจาก <b>hyaline cartilage model</b> (หุ่นจำลองรูปกระดูก)",run:A=>{A.on("#a5cm",700);A.txt("#a5l2","Hyaline cartilage model").txt("#a5l2b","หุ่นจำลอง");}},
 {c:"perichondrium สร้าง <b>bone collar</b> → หลอดเลือดเข้า เกิด <b>primary ossification center</b> กลาง shaft",run:A=>{A.draw("#a5col",900).later(800,A=>A.on("#a5poc").pulse("#a5poc"));A.txt("#a5l2","Bone collar + primary center").txt("#a5l2b","กลาง shaft");}},
 {c:"osteoclast เปิด <b>medullary cavity</b> · หลังคลอดเกิด <b>secondary ossification center</b> ที่ epiphysis",run:A=>{A.on("#a5med",700).later(600,A=>A.on("#a5soc").pulse("#a5soc"));A.txt("#a5l2","Medullary cavity + secondary").txt("#a5l2b","secondary center ที่ epiphysis");}},
 {c:"เหลือ <b>epiphyseal plate</b> (hyaline) คั่นไว้ → ให้กระดูกยาวขึ้นได้ต่อ",run:A=>{A.on("#a5ep",600).hl("#a5ep");A.txt("#a5l2","Epiphyseal plate").txt("#a5l2b","→ กระดูกยาวขึ้น");}}]},

{tp:"grow",t:"Plate ดันให้ยาว · ซ่อมกระดูกหัก 4 ระยะ",
 svg:`${T(115,24,"ยาวขึ้นที่ epiphyseal plate",{fs:12.5,fw:700,c:BL})}${T(355,24,"ซ่อมกระดูกหัก",{fs:12.5,fw:700,c:PK})}<line x1="236" y1="36" x2="236" y2="250" stroke="#2A3F60" stroke-width="2"/>
 <rect x="50" y="40" width="130" height="50" rx="10" fill="${BONE}"/>${T(115,70,"epiphysis",{fs:11.5,c:"#0F1E33"})}
 <g id="a6pl"><rect id="a6plr" x="50" y="92" width="130" height="58" fill="#1E3A63" stroke="${BL}" stroke-width="2"/>
  ${[0,1,2,3,4].map(i=>[0,1,2].map(j=>`<ellipse cx="${66+i*25}" cy="${104+j*18}" rx="8" ry="6" fill="${BL}" class="a6c${j}"/>`).join("")).join("")}</g>
 <g id="a6new" style="opacity:0">${[0,1,2,3,4].map(i=>`<ellipse cx="${66+i*25}" cy="${96}" rx="8" ry="5" fill="${Y}"/>`).join("")}</g>
 <rect id="a6dia" x="50" y="152" width="130" height="90" rx="6" fill="${BONE}"/>${T(115,206,"diaphysis",{fs:11.5,c:"#0F1E33"})}
 ${AR("a6up",200,150,200,60,{h:1,c:Y})}${T(115,268,"",{id:"a6l",fs:12.5,c:Y})}
 <g id="a6fx"><rect x="262" y="120" width="88" height="36" rx="6" fill="${BONE}"/><rect x="364" y="120" width="88" height="36" rx="6" fill="${BONE}"/></g>
 <path id="a6hem" d="M346 112 Q357 96 368 112 L372 164 Q357 180 342 164 Z" fill="${PK}" style="opacity:0"/>
 <path id="a6fc" d="M338 114 Q357 100 376 114 L378 162 Q357 176 336 162 Z" fill="${BL}" style="opacity:0"/>
 <path id="a6bc" d="M336 114 Q357 104 378 114 L380 162 Q357 172 334 162 Z" fill="#D9C38F" style="opacity:0"/>
 <rect id="a6rm" x="262" y="120" width="190" height="36" rx="6" fill="${BONE}" style="opacity:0"/>
 ${T(357,206,"",{id:"a6r",fs:13,fw:700,c:PK})}${T(357,228,"",{id:"a6r2",fs:12,c:MU})}`,
 steps:[
 {c:"ฝั่งที่ติด epiphysis: <b>cartilage แบ่งตัวเพิ่ม</b> ดัน epiphysis ให้ห่างออก",run:A=>{A.on("#a6new",700).on("#a6up").txt("#a6l","cartilage ใหม่ (สีเหลือง)");}},
 {c:"ฝั่งที่ติด diaphysis: cartilage สลาย แล้ว <b>osteoblast สร้างกระดูกแทน</b> → กระดูกยาวขึ้น",run:A=>{A.fill(".a6c2",BONE).txt("#a6l","กระดูกเข้าแทน cartilage");}},
 {c:"วัยรุ่น: <b>GH, thyroid H., sex H.</b> เร่งให้สร้างกระดูกเร็วกว่า cartilage โต → plate แคบลงจนเหลือ <b>epiphyseal line</b>",run:A=>{A.fill(".a6c1",BONE).fill(".a6c0",BONE).fill("#a6plr",BONE).off("#a6up").txt("#a6l","plate ปิด → epiphyseal line");}},
 {c:"กระดูกหัก ระยะ 1: <b>hematoma</b> (blood clot) บวม ปวด อักเสบ → capillaries เข้า macrophage เก็บกวาด",run:A=>{A.on("#a6hem",700).pulse("#a6hem").txt("#a6r","1 · Hematoma").txt("#a6r2","clot · บวม ปวด อักเสบ");}},
 {c:"ระยะ 2: fibroblast/chondroblast สร้าง <b>fibrocartilaginous callus</b> เชื่อมรอยหัก",run:A=>{A.off("#a6hem").on("#a6fc",700).txt("#a6r","2 · Fibrocartilaginous callus").txt("#a6r2","fibroblast + chondroblast");}},
 {c:"ระยะ 3 (6–8 สัปดาห์): เปลี่ยนเป็น <b>bony callus</b> (spongy bone)",run:A=>{A.off("#a6fc").on("#a6bc",700).txt("#a6r","3 · Bony callus").txt("#a6r2","6–8 สัปดาห์ · spongy");}},
 {c:"ระยะ 4 (หลายเดือน): <b>remodeling</b> เป็น compact bone กลับมาเรียบเหมือนเดิม",run:A=>{A.off("#a6bc").on("#a6rm",900).txt("#a6r","4 · Remodeling").txt("#a6r2","หลายเดือน → compact bone");}}]},

{tp:"rem",t:"ธนาคาร Ca²⁺: PTH ถอน · calcitonin ฝาก",
 svg:`<rect x="20" y="22" width="440" height="44" rx="22" fill="#3A1020" stroke="${PK}" stroke-width="2"/>${T(40,49,"เลือด",{fs:12.5,c:PK,a:"start"})}
 <g id="a7dots">${[110,150,190,230,270,310,350,390].map((x,i)=>ION(x,44,"Ca",GR,{r:9,fs:7.5,cls:"a7d a7d"+i})).join("")}</g>
 ${B("a7pth",22,96,132,30,"Parathyroid → PTH",{s:Y,fs:12})}${B("a7ct",326,96,132,30,"C-cells → Calcitonin",{s:BL,fs:12})}
 <rect x="20" y="196" width="440" height="56" fill="${BONED}" opacity=".55"/>
 <g><path d="M60 196 Q60 158 108 158 Q156 158 156 196 Z" fill="${PU}" stroke="#0F1E33"/>${T(108,182,"osteoclast",{fs:11,c:"#0F1E33"})}</g>
 <g>${[330,360,390].map(x=>`<ellipse cx="${x}" cy="184" rx="13" ry="10" fill="${GR}" stroke="#0F1E33"/>`).join("")}${T(360,172,"osteoblast",{fs:11,c:GR})}</g>
 ${P("a7h","M90 196 Q96 214 104 226")}${P("a7up","M140 170 Q200 130 200 66")}${P("a7dn","M300 66 Q300 130 340 176")}
 ${AR("a7a1",88,128,100,154,{h:1,c:Y})}${AR("a7a2",392,128,372,166,{h:1,c:BL})}
 ${T(200,150,"",{id:"a7m",fs:13,fw:700,c:Y})}${T(240,280,"",{id:"a7b",fs:12.5,c:"#BFD3EE"})}`,
 steps:[
 {c:"osteoclast ปั๊ม <b>H⁺</b> ที่ ruffled border → Cl⁻ ตามมา → <b>HCl pH 4</b> ละลายแร่ธาตุ + acid phosphatase ย่อย collagen",run:A=>{A.flow("a7h",{n:3,col:Y,lab:"H⁺",r:8,ms:1300,loop:true}).txt("#a7b","resorption: ปั๊ม H⁺ → HCl pH 4");}},
 {c:"แร่ธาตุที่ละลายเข้าเลือด → <b>Ca²⁺ ในเลือดเพิ่ม</b> (ถอนเงินจากธนาคาร)",run:A=>{A.flow("a7up",{n:4,col:GR,lab:"Ca",fs:7.5,r:9,ms:1800,loop:true}).txt("#a7b","ถอน Ca²⁺ ออกจากกระดูก → เลือด");}},
 {c:"Ca²⁺ ในเลือด <b>ต่ำ</b> → parathyroid หลั่ง <b>PTH</b> → กระตุ้น osteoclast · ยับยั้ง osteoblast · ไต ↑ดูดกลับ Ca²⁺ + ↑ calcitriol",run:A=>{A.hl("#a7pth").on("#a7a1").txt("#a7m","Ca²⁺ ต่ำ → PTH = ถอน").txt("#a7b","PTH: osteoclast ↑ · osteoblast ↓ · ไต ↑ดูดกลับ");}},
 {c:"Ca²⁺ ในเลือด <b>สูง</b> → C-cells ของ thyroid หลั่ง <b>calcitonin</b> → ยับยั้ง osteoclast · กระตุ้น osteoblast (ฝาก)",run:A=>{A.un("#a7pth").off("#a7a1").hl("#a7ct").on("#a7a2").flow("a7dn",{n:4,col:GR,lab:"Ca",fs:7.5,r:9,ms:1800,loop:true}).txt("#a7m","Ca²⁺ สูง → Calcitonin = ฝาก").txt("#a7b","calcitonin: osteoblast ↑ · osteoclast ↓");}},
 {c:"ลองเอง: ลากแถบด้านล่างเพื่อปรับระดับ Ca²⁺ ในเลือด แล้วดูว่า hormone ตัวไหนทำงาน",run:A=>{A.txt("#a7b","ลากแถบด้านล่าง ↓");}}],
 ctl:{k:"range",l:"ระดับ Ca²⁺ ในเลือด (ต่ำ ← → สูง)",min:0,max:100,v:50,go:4,
  set:(svg,v,live,cur)=>{if(cur!==4)return "ไปถึงขั้นสุดท้ายก่อน แล้วลากแถบ";
   const n=Math.round(1+v/100*7);svg.querySelectorAll(".a7d").forEach((d,i)=>d.style.opacity=i<n?1:.12);
   const lo=v<35,hi=v>65;const p=svg.querySelector("#a7pth"),c=svg.querySelector("#a7ct");p.classList.toggle("is-hl",lo);c.classList.toggle("is-hl",hi);
   svg.querySelector("#a7a1").style.opacity=lo?1:0;svg.querySelector("#a7a2").style.opacity=hi?1:0;
   svg.querySelector("#a7m").textContent=lo?"Ca²⁺ ต่ำ → PTH":hi?"Ca²⁺ สูง → Calcitonin":"Ca²⁺ ปกติ";
   return lo?"<b>PTH</b> ทำงาน → osteoclast สลายกระดูก ปล่อย Ca²⁺ เข้าเลือด · ไตดูดกลับ Ca²⁺ เพิ่ม":hi?"<b>Calcitonin</b> ทำงาน → osteoblast สร้างกระดูก เก็บ Ca²⁺ เข้ากระดูก":"สมดุล: สร้างกับสลายพอ ๆ กัน";}}}
];

/* ================= c27 Joints ================= */
ANS.c27=[
{tp:"car",t:"ส่องเส้นใยใน cartilage 3 ชนิด",
 svg:`<defs><clipPath id="b1c1"><circle cx="85" cy="120" r="66"/></clipPath><clipPath id="b1c2"><circle cx="240" cy="120" r="66"/></clipPath><clipPath id="b1c3"><circle cx="395" cy="120" r="66"/></clipPath></defs>
 ${[85,240,395].map((x,i)=>`<circle cx="${x}" cy="120" r="66" fill="${["#DCE6F2","#E7DDF3","#E9E2D2"][i]}" opacity=".95" class="b1l" id="b1l${i}" style="opacity:0"/>`).join("")}
 <g id="b1h" clip-path="url(#b1c1)" style="opacity:0">${[[65,100],[100,95],[80,140],[110,135],[60,150]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="11" ry="8" fill="none" stroke="#3D5A80" stroke-width="2"/><circle cx="${x}" cy="${y}" r="3.5" fill="#3D5A80"/>`).join("")}</g>
 <g id="b1e" clip-path="url(#b1c2)" style="opacity:0"><path d="M170 80 q20 -14 40 0 t40 0 t40 0 t40 0 M170 110 q20 14 40 0 t40 0 t40 0 t40 0 M170 140 q20 -14 40 0 t40 0 t40 0 t40 0 M170 170 q20 14 40 0 t40 0 t40 0 t40 0" stroke="#6B4FA0" stroke-width="2.5" fill="none"/>${[[225,96],[260,128],[230,158]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#3D2B5C"/>`).join("")}</g>
 <g id="b1f" clip-path="url(#b1c3)" style="opacity:0">${[60,72,84,96,108,120,132,144,156,168,180].map(y=>`<line x1="325" y1="${y}" x2="465" y2="${y}" stroke="#8A6A2E" stroke-width="4"/>`).join("")}${[[380,102],[410,138]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="9" ry="6" fill="#E9E2D2" stroke="#5A4520"/>`).join("")}</g>
 ${T(85,210,"Hyaline",{fs:13.5,fw:700,c:BL,id:"b1n0",h:1})}${T(85,230,"เรียบ ลื่น",{fs:12,c:MU,id:"b1x0",h:1})}${T(85,250,"articular cartilage",{fs:11.5,c:MU,id:"b1y0",h:1})}
 ${T(240,210,"Elastic",{fs:13.5,fw:700,c:PU,id:"b1n1",h:1})}${T(240,230,"elastin fibers มาก",{fs:12,c:MU,id:"b1x1",h:1})}${T(240,250,"auricle · epiglottis",{fs:11.5,c:MU,id:"b1y1",h:1})}
 ${T(395,210,"Fibrocartilage",{fs:13.5,fw:700,c:OR,id:"b1n2",h:1})}${T(395,230,"collagen หนาแน่น",{fs:12,c:MU,id:"b1x2",h:1})}${T(395,250,"disc · meniscus",{fs:11.5,c:MU,id:"b1y2",h:1})}
 ${AR("b1p",395,22,395,48,{h:1,c:PK,w:4})}${T(240,284,"",{id:"b1m",fs:12.5,c:Y})}`,
 steps:[
 {c:"<b>Hyaline</b>: matrix เรียบ ขาวนวล โปร่งแสง → ลดแรงเสียดทาน พบที่ articular cartilage · costal · หลอดลม",run:A=>{A.on("#b1l0").on("#b1h",700).on("#b1n0").on("#b1x0").on("#b1y0");}},
 {c:"<b>Elastic</b>: มี elastin fibers มาก → ยืดหยุ่นสูงแต่คงรูป พบที่ auricle (ใบหู) · epiglottis",run:A=>{A.on("#b1l1").on("#b1e");A.draw("#b1e path",1200);A.on("#b1n1").on("#b1x1").on("#b1y1");}},
 {c:"<b>Fibrocartilage</b>: collagen หนาแน่น แข็งแรงที่สุด → รับแรงกดและแรงกระแทก พบที่ intervertebral disc · pubic symphysis · meniscus",run:A=>{A.on("#b1l2").on("#b1f",700).on("#b1n2").on("#b1x2").on("#b1y2");}},
 {c:"จำแบบนี้: hyaline = <b>กระจกฝ้า</b> · elastic = <b>ยางลบ</b> · fibro = <b>ยางรถยนต์</b> ที่รับแรงกดได้มากสุด",run:A=>{A.on("#b1p").pulse("#b1p").hl("#b1l2").txt("#b1m","แรงกดมาก → เลือก fibrocartilage");}}]},

{tp:"cls",t:"แลกกัน: Mobility vs Stability",
 svg:`<defs><linearGradient id="b2g" x1="0" x2="1"><stop offset="0" stop-color="${GR}"/><stop offset="1" stop-color="${OR}"/></linearGradient></defs>
 ${T(60,30,"Mobility ↑",{fs:13.5,fw:700,c:GR})}${T(420,30,"Stability ↑",{fs:13.5,fw:700,c:OR})}
 <rect x="40" y="44" width="400" height="12" rx="6" fill="url(#b2g)"/>
 <g id="b2j">${["Shoulder","Hip","Elbow","Interverteb.","Suture"].map((n,i)=>`<g class="b2p" id="b2p${i}" style="opacity:0"><circle cx="${60+i*90}" cy="50" r="9" fill="#fff" stroke="#0F1E33" stroke-width="2"/>${T(60+i*90,80,n,{fs:12,c:"#E8EEF7"})}</g>`).join("")}</g>
 <g id="b2fn" style="opacity:0"><rect x="40" y="96" width="140" height="26" rx="8" fill="#1E4D3A"/>${T(110,114,"Diarthrosis",{fs:12,c:GR})}<rect x="186" y="96" width="140" height="26" rx="8" fill="#4A3A1A"/>${T(256,114,"Amphiarthrosis",{fs:12,c:Y})}<rect x="332" y="96" width="108" height="26" rx="8" fill="#4A2A1A"/>${T(386,114,"Synarthrosis",{fs:12,c:OR})}</g>
 <g id="b2ss"><polygon points="240,250 222,282 258,282" fill="${MU}"/><g id="b2bar"><rect x="90" y="242" width="300" height="10" rx="5" fill="#BFD3EE"/><circle cx="110" cy="226" r="16" fill="${GR}"/>${T(110,231,"M",{fs:13,fw:700,c:"#0F1E33"})}<circle cx="370" cy="226" r="16" fill="${OR}"/>${T(370,231,"S",{fs:13,fw:700,c:"#0F1E33"})}</g></g>
 <circle id="b2mk" cx="60" cy="50" r="13" fill="none" stroke="${Y}" stroke-width="3" style="opacity:0"/>
 ${T(240,156,"",{id:"b2t",fs:14,fw:700,c:Y})}${T(240,180,"",{id:"b2d",fs:12.5,c:"#BFD3EE"})}`,
 steps:[
 {c:"ข้อต่อ <b>แลกกัน</b>: ยิ่งขยับได้มาก (mobility) ยิ่งมั่นคงน้อย (stability) เหมือนตาชั่ง",run:A=>{A.txt("#b2t","ขยับมาก ↔ มั่นคงมาก").txt("#b2d","ได้อย่างหนึ่ง เสียอีกอย่าง");}},
 {c:"เรียงจากขยับมากสุด → น้อยสุด: <b>Shoulder > Hip > Elbow > Intervertebral > Suture</b>",run:A=>{[0,1,2,3,4].forEach(i=>A.later(i*260,A=>A.on("#b2p"+i)));A.txt("#b2t","Shoulder → Suture").txt("#b2d","glenohumeral ขยับมากที่สุด");}},
 {c:"แบ่งตามการขยับ (functional): <b>Diarthrosis</b> ขยับอิสระ · <b>Amphiarthrosis</b> เล็กน้อย · <b>Synarthrosis</b> ขยับไม่ได้",run:A=>{A.on("#b2fn",700);A.txt("#b2t","Functional classification").txt("#b2d","ขยับอิสระ · เล็กน้อย · ไม่ได้");}},
 {c:"ลองเอง: เลือกข้อต่อด้านล่าง ดูว่าตาชั่งเอียงไปทางไหน",run:A=>{A.on(".b2p").on("#b2fn").on("#b2mk");}}],
 ctl:{k:"pick",l:"เลือกข้อต่อ",o:["Shoulder","Hip","Elbow","Intervertebral","Suture"],v:0,go:3,
  set:(svg,v,live,cur)=>{if(cur!==3)return "ไปขั้นสุดท้าย แล้วเลือกข้อต่อ";const deg=[-14,-8,-2,6,14][v];const bar=svg.querySelector("#b2bar"),mk=svg.querySelector("#b2mk");
   bar.style.transformBox="view-box";bar.style.transformOrigin="240px 250px";const to=`rotate(${deg}deg)`;if(live)bar.animate([{transform:bar.style.transform||"rotate(0deg)"},{transform:to}],{duration:600,easing:"ease-out"});bar.style.transform=to;
   mk.setAttribute("cx",60+v*90);const nm=["Shoulder (glenohumeral)","Hip (coxal)","Elbow","Intervertebral joints","Suture"][v],cl=["Diarthrosis","Diarthrosis","Diarthrosis","Amphiarthrosis","Synarthrosis"][v];
   svg.querySelector("#b2t").textContent=nm;svg.querySelector("#b2d").textContent=cl;
   return `<b>${nm}</b> · ${cl} → ${["ขยับได้มากที่สุด แต่มั่นคงน้อยที่สุด","ขยับมาก แต่มั่นคงกว่า shoulder","ขยับได้อิสระ · ระนาบเดียว","ขยับได้เล็กน้อย","ขยับไม่ได้ แต่มั่นคงที่สุด"][v]}`;}}},

{tp:"fib",t:"Fibrous joints 3 แบบ",
 svg:`${T(85,30,"Suture",{fs:13.5,fw:700,c:Y})}${T(240,30,"Gomphosis",{fs:13.5,fw:700,c:BL})}${T(395,30,"Syndesmosis",{fs:13.5,fw:700,c:GR})}
 <g id="c3s"><path d="M20 60 H150 V200 H20 Z" fill="${BONE}"/><path id="c3z" d="M85 60 L75 76 L95 92 L72 110 L98 128 L74 146 L96 164 L78 182 L85 200" stroke="#0F1E33" stroke-width="3" fill="none"/></g>
 <g id="c3g" style="opacity:0"><path d="M180 120 V210 H300 V120 H272 V200 H208 V120 Z" fill="${BONE}"/><g id="c3t"><path d="M214 60 H266 Q270 100 262 120 L256 196 H224 L218 120 Q210 100 214 60 Z" fill="#F7F4EA" stroke="#0F1E33" stroke-width="1.5"/></g>
  <path id="c3pdl" d="M212 130 H220 M212 150 H221 M212 170 H222 M212 190 H223 M260 130 H268 M259 150 H268 M258 170 H268 M257 190 H268" stroke="${PK}" stroke-width="2.5" style="opacity:0"/></g>
 <g id="c3d" style="opacity:0"><rect x="340" y="56" width="38" height="150" rx="16" fill="${BONE}"/><rect id="c3fb" x="414" y="66" width="26" height="140" rx="12" fill="${BONE}"/>
  <path id="c3il" d="M378 80 L414 92 M378 104 L414 116 M378 128 L414 140 M378 152 L414 164 M378 176 L414 188" stroke="${GR}" stroke-width="2.5" style="opacity:0"/>${T(359,220,"tibia",{fs:11,c:MU})}${T(427,220,"fibula",{fs:11,c:MU})}</g>
 ${T(85,232,"",{id:"c3a",fs:12,c:"#BFD3EE"})}${T(240,244,"",{id:"c3b",fs:12,c:"#BFD3EE"})}${T(395,244,"",{id:"c3c",fs:12,c:"#BFD3EE"})}${T(240,284,"",{id:"c3m",fs:12.5,c:Y})}`,
 steps:[
 {c:"<b>Suture</b>: รอยต่อกะโหลกศีรษะ ยึดด้วย connective tissue สั้น ๆ → ข้อตาย (synarthrosis)",run:A=>{A.draw("#c3z",1200).txt("#c3a","กะโหลก · ข้อตาย");}},
 {c:"พอโตขึ้น suture เชื่อมเป็นกระดูกชิ้นเดียว = <b>synostosis</b>",run:A=>{A.later(400,A=>A.off("#c3z")).txt("#c3a","→ synostosis");}},
 {c:"<b>Gomphosis</b>: ฟันฝังใน alveolus (เบ้าฟัน) ยึดด้วย <b>periodontal ligament</b> (peri = รอบ · dontal = ฟัน)",run:A=>{A.on("#c3g").to("#c3t",0,-40,0).later(50,A=>A.to("#c3t",0,0,1000)).later(1000,A=>A.on("#c3pdl",500));A.txt("#c3b","periodontal ligament");}},
 {c:"<b>Syndesmosis</b>: กระดูก 2 ชิ้นยึดด้วย <b>interosseous ligament</b> เช่น tibia–fibula, radius–ulna → ขยับได้เล็กน้อย",run:A=>{A.on("#c3d").draw("#c3il",900).later(900,A=>A.to("#c3fb",0,-6,700));A.txt("#c3c","ขยับได้เล็กน้อย");}},
 {c:"ทั้ง 3 แบบ <b>ไม่มีโพรงข้อ</b> ใช้ connective tissue เหนียวยึด → ขยับไม่ได้หรือขยับเพียงเล็กน้อย",run:A=>{A.txt("#c3m","ไม่มีโพรงข้อ · connective tissue ยึด");}}]},

{tp:"cart",t:"Symphysis vs Synchondrosis",
 svg:`${T(120,28,"Symphysis",{fs:13.5,fw:700,c:OR})}${T(360,28,"Synchondrosis",{fs:13.5,fw:700,c:BL})}<line x1="240" y1="40" x2="240" y2="250" stroke="#2A3F60" stroke-width="2"/>
 <g id="d4v1"><rect x="60" y="54" width="120" height="58" rx="12" fill="${BONE}"/>${T(120,88,"vertebral body",{fs:11,c:"#0F1E33"})}</g>
 <rect id="d4disc" x="64" y="116" width="112" height="26" rx="12" fill="#C79A55" stroke="${OR}" stroke-width="2"/>
 <rect x="60" y="146" width="120" height="58" rx="12" fill="${BONE}"/>
 ${AR("d4p",120,30,120,50,{h:1,c:PK,w:4})}
 <rect x="300" y="54" width="120" height="50" rx="12" fill="${BONE}"/>${T(360,84,"epiphysis",{fs:11,c:"#0F1E33"})}
 <rect id="d4pl" x="300" y="106" width="120" height="16" fill="${BL}"/>
 <rect x="300" y="124" width="120" height="80" rx="8" fill="${BONE}"/>${T(360,170,"diaphysis",{fs:11,c:"#0F1E33"})}
 ${T(120,226,"",{id:"d4a",fs:12,c:"#BFD3EE"})}${T(120,246,"",{id:"d4a2",fs:11.5,c:MU})}${T(360,226,"",{id:"d4b",fs:12,c:"#BFD3EE"})}${T(360,246,"",{id:"d4b2",fs:11.5,c:MU})}${T(240,282,"",{id:"d4m",fs:12.5,c:Y})}`,
 steps:[
 {c:"<b>Symphysis</b>: มี <b>fibrocartilage</b> (ร่วมกับ hyaline) คั่น เช่น vertebral bodies · pubic symphysis · mandibular symphysis",run:A=>{A.hl("#d4disc").txt("#d4a","hyaline + fibrocartilage").txt("#d4a2","แนวกึ่งกลางลำตัว");}},
 {c:"กดลงมา → disc รับแรงกดและยุบตัวนิดหนึ่ง = <b>ขยับได้เล็กน้อย</b>",run:A=>{A.on("#d4p").to("#d4v1",0,5,700).sc("#d4disc",1,0.75,120,129,700).txt("#d4a","รับแรงกด · ขยับเล็กน้อย");}},
 {c:"<b>Synchondrosis</b>: เชื่อมด้วย <b>hyaline</b> ล้วน เช่น epiphyseal plate · costochondral (ซี่โครง–sternum)",run:A=>{A.hl("#d4pl").txt("#d4b","hyaline ล้วน").txt("#d4b2","epiphyseal plate · costochondral");}},
 {c:"synchondrosis เป็นข้อ <b>ชั่วคราว</b>: hyaline ถูกแทนด้วยกระดูก → กลายเป็น <b>synostosis</b>",run:A=>{A.un("#d4pl").fill("#d4pl",BONE).txt("#d4b","ชั่วคราว → synostosis").txt("#d4m","ทั้งคู่ = cartilaginous joint · ขยับเล็กน้อย");}}]},

{tp:"syn",t:"ประกอบ synovial joint ทีละชิ้น",
 svg:`<g><path d="M150 20 H230 V120 Q190 150 150 120 Z" fill="${BONE}"/><path d="M150 268 H230 V170 Q190 140 150 170 Z" fill="${BONE}"/></g>
 <g id="e5ac" style="opacity:0"><path d="M150 120 Q190 150 230 120" stroke="${BL}" stroke-width="7" fill="none"/><path d="M150 170 Q190 140 230 170" stroke="${BL}" stroke-width="7" fill="none"/></g>
 <path id="e5cap" d="M132 100 Q120 145 132 190 M248 100 Q260 145 248 190" stroke="${PU}" stroke-width="5" fill="none" style="opacity:0"/>
 <path id="e5mem" d="M140 104 Q130 145 140 186 M240 104 Q250 145 240 186" stroke="${GR}" stroke-width="2.5" stroke-dasharray="5 3" fill="none" style="opacity:0"/>
 <path id="e5fl" d="M142 132 Q190 158 238 132 L238 158 Q190 132 142 158 Z" fill="${Y}" opacity=".55" style="opacity:0"/>
 <path id="e5lg" d="M118 70 L118 220 M262 70 L262 220" stroke="#E8EEF7" stroke-width="5" stroke-linecap="round" fill="none" style="opacity:0"/>
 ${[["Articular cartilage",BL],["Fibrous layer (capsule)",PU],["Synovial membrane",GR],["Synovial fluid",Y],["Ligament","#E8EEF7"]].map(([n,c],i)=>`<g id="e5k${i}" style="opacity:0"><circle cx="300" cy="${46+i*40}" r="7" fill="${c}"/>${T(314,50+i*40,n,{fs:12.5,a:"start"})}</g>`).join("")}
 ${T(360,262,"",{id:"e5m",fs:12.5,fw:700,c:Y})}`,
 steps:[
 {c:"เริ่มจากปลายกระดูก 2 ชิ้น หุ้มด้วย <b>articular (hyaline) cartilage</b> เรียบ ลดแรงเสียดทาน",run:A=>{A.on("#e5ac",700).on("#e5k0");}},
 {c:"ล้อมด้วย <b>articular capsule</b>: ชั้นนอก = <b>fibrous layer</b>",run:A=>{A.draw("#e5cap",900).on("#e5k1");}},
 {c:"ชั้นในของ capsule = <b>synovial membrane</b> ทำหน้าที่ผลิตน้ำไขข้อ",run:A=>{A.draw("#e5mem",900).on("#e5k2");}},
 {c:"<b>Synovial fluid</b> เต็ม joint cavity: เหนียวลื่นเพราะ <b>hyaluronic acid</b> และมี phagocytic cells",run:A=>{A.on("#e5fl",900).pulse("#e5fl").on("#e5k3");}},
 {c:"<b>Ligament</b> ยึดกระดูกเข้าด้วยกัน กันข้อหลุด",run:A=>{A.draw("#e5lg",900).on("#e5k4");}},
 {c:"ครบชุด → ขยับได้อิสระ = <b>diarthrosis</b> เหมือนบานพับที่หยอดน้ำมันในกล่องปิด",run:A=>{A.txt("#e5m","→ Diarthrosis");}}]},

{tp:"typ",t:"6 แบบของ synovial joint",
 svg:`${["Planar","Hinge","Pivot","Condyloid","Saddle","Ball & socket"].map((n,i)=>`<g id="f6g${i}" class="f6g"><rect x="${284+(i%2)*96}" y="${26+Math.floor(i/2)*74}" width="90" height="62" rx="12" fill="#13294A" stroke="#2A3F60" stroke-width="2" class="f6r"/>${T(329+(i%2)*96,52+Math.floor(i/2)*74,n,{fs:i===5?11:12,fw:700})}${T(329+(i%2)*96,72+Math.floor(i/2)*74,["ไถล","Mono","Mono","Bi","Bi","Multi"][i],{fs:11,c:MU})}</g>`).join("")}
 <rect x="14" y="26" width="262" height="210" rx="16" fill="#0B1729" stroke="#2A3F60"/>
 <g id="f6d0" class="f6d" style="opacity:0"><rect x="60" y="150" width="170" height="26" rx="6" fill="${BONE}"/><g class="f6m"><rect x="80" y="118" width="130" height="28" rx="6" fill="${BL}"/></g></g>
 <g id="f6d1" class="f6d" style="opacity:0"><rect x="70" y="140" width="80" height="22" rx="10" fill="${BONE}"/><circle cx="150" cy="151" r="15" fill="${Y}"/><g class="f6m"><rect x="150" y="140" width="96" height="22" rx="10" fill="${BL}"/></g></g>
 <g id="f6d2" class="f6d" style="opacity:0"><rect x="136" y="60" width="18" height="150" rx="9" fill="${BONE}"/><g class="f6m"><ellipse cx="145" cy="120" rx="44" ry="14" fill="none" stroke="${BL}" stroke-width="9"/><circle cx="189" cy="120" r="6" fill="${Y}"/></g></g>
 <g id="f6d3" class="f6d" style="opacity:0"><path d="M90 170 Q145 120 200 170 Z" fill="${BONE}"/><g class="f6m"><ellipse cx="145" cy="140" rx="40" ry="18" fill="${BL}"/><rect x="138" y="70" width="14" height="60" rx="7" fill="${BL}"/></g></g>
 <g id="f6d4" class="f6d" style="opacity:0"><path d="M90 175 Q120 145 145 160 Q170 175 200 145 V190 H90 Z" fill="${BONE}"/><g class="f6m"><path d="M100 140 Q130 120 145 138 Q160 156 190 125 L190 110 Q160 140 145 122 Q130 104 100 125 Z" fill="${BL}"/></g></g>
 <g id="f6d5" class="f6d" style="opacity:0"><path d="M100 150 A45 45 0 0 0 190 150 L178 150 A33 33 0 0 1 112 150 Z" fill="${BONE}"/><g class="f6m"><circle cx="145" cy="150" r="30" fill="${BL}"/><rect x="138" y="58" width="14" height="70" rx="7" fill="${BL}"/></g></g>
 ${T(145,52,"",{id:"f6n",fs:14,fw:700,c:Y})}${T(145,224,"",{id:"f6x",fs:12,c:"#BFD3EE"})}${T(240,268,"",{id:"f6m",fs:12.5,c:Y})}`,
 steps:[
 {c:"รูปร่างผิวข้อกำหนดว่าข้อขยับได้กี่ระนาบ: 6 แบบด้านขวา",run:A=>{A.txt("#f6m","รูปร่างผิวข้อ → จำนวนแกนที่ขยับได้");}},
 {c:"<b>Monoaxial</b> (ระนาบเดียว): <b>Hinge</b> (elbow, knee) · <b>Pivot</b> (radioulnar, atlantoaxial)",run:A=>{A.hl("#f6g1").hl("#f6g2").txt("#f6m","Monoaxial = hinge · pivot");}},
 {c:"<b>Biaxial</b> (สองระนาบ): <b>Condyloid</b> (metacarpophalangeal) · <b>Saddle</b> (CMC ของนิ้วโป้ง)",run:A=>{A.un(".f6g").hl("#f6g3").hl("#f6g4").txt("#f6m","Biaxial = condyloid · saddle");}},
 {c:"<b>Multiaxial</b>: <b>Ball & socket</b> (hip, shoulder) ขยับทุกทิศ · <b>Planar</b> = ไถล (carpals, tarsals)",run:A=>{A.un(".f6g").hl("#f6g5").hl("#f6g0").txt("#f6m","Multiaxial = ball & socket · planar = ไถล");}},
 {c:"ลองเอง: เลือกแบบด้านล่าง ดูมันขยับในกรอบซ้าย",run:A=>{A.un(".f6g").txt("#f6m","");}}],
 ctl:{k:"pick",l:"เลือกแบบข้อต่อ",o:["Planar","Hinge","Pivot","Condyloid","Saddle","Ball & socket"],v:1,
  set:(svg,v,live,cur)=>{svg.querySelectorAll(".f6d").forEach((g,i)=>g.style.opacity=i===v?1:0);svg.querySelectorAll(".f6r").forEach((r,i)=>r.setAttribute("stroke",i===v?Y:"#2A3F60"));
   const m=svg.querySelector(`#f6d${v} .f6m`);m.style.transformBox="view-box";
   const piv=[[145,132],[150,151],[145,120],[145,150],[145,140],[145,150]][v];m.style.transformOrigin=`${piv[0]}px ${piv[1]}px`;
   const fr=[[{transform:"translateX(-24px)"},{transform:"translateX(24px)"}],[{transform:"rotate(0deg)"},{transform:"rotate(-70deg)"}],[{transform:"scaleX(1)"},{transform:"scaleX(-1)"}],[{transform:"rotate(-22deg)"},{transform:"rotate(22deg)"}],[{transform:"rotate(-16deg)"},{transform:"rotate(16deg)"}],[{transform:"rotate(0deg)"},{transform:"rotate(360deg)"}]][v];
   if(live&&svg.isConnected){m.getAnimations().forEach(a=>a.cancel());m.animate(fr,{duration:v===5?3200:1500,iterations:Infinity,direction:v===5?"normal":"alternate",easing:v===5?"linear":"ease-in-out"});}
   const nm=["Planar (gliding)","Hinge","Pivot","Condyloid","Saddle","Ball & socket"][v],mv=["ไถล หน้า-หลัง · ข้าง","Flexion · extension","Rotation · supination · pronation","Flex/ext · abd/add","Circumduction · opposition","ทุกทิศ + rotation + circumduction"][v],ex=["Carpals · tarsals","Elbow · knee","Radioulnar · atlantoaxial","Metacarpophalangeal","CMC ของนิ้วโป้ง","Hip · shoulder"][v];
   svg.querySelector("#f6n").textContent=nm;svg.querySelector("#f6x").textContent=ex;
   return `<b>${nm}</b> · ${["ไถล","Monoaxial","Monoaxial","Biaxial","Biaxial","Multiaxial"][v]} · ${mv} · เช่น ${ex}`;}}},

{tp:"big",t:"Knee ปกติ → Osteoarthritis",
 svg:`<g id="g7fe"><path d="M120 20 H220 V110 Q220 136 196 136 Q170 128 144 136 Q120 136 120 110 Z" fill="${BONE}"/><path id="g7c1" d="M124 116 Q132 136 150 134 Q170 128 190 134 Q210 136 216 116" stroke="${BL}" stroke-width="6" fill="none"/></g>
 <g><path d="M112 180 H228 V270 H112 Z" fill="${BONE}"/><path id="g7c2" d="M116 180 H224" stroke="${BL}" stroke-width="6"/></g>
 <g id="g7me" style="opacity:0"><path d="M116 172 Q134 158 158 172 Z" fill="#C79A55"/><path d="M182 172 Q206 158 224 172 Z" fill="#C79A55"/></g>
 <path id="g7cr" d="M150 128 L190 182 M190 128 L150 182" stroke="${PK}" stroke-width="4" style="opacity:0"/>
 <path id="g7co" d="M114 100 L108 200 M226 100 L232 200" stroke="${GR}" stroke-width="5" stroke-linecap="round" style="opacity:0"/>
 <g id="g7pa" style="opacity:0"><ellipse cx="248" cy="150" rx="14" ry="22" fill="${BONE}" stroke="#0F1E33"/><path d="M246 172 L236 236" stroke="#E8EEF7" stroke-width="5"/></g>
 <g id="g7sp" style="opacity:0"><path d="M120 136 L110 146 L124 142 Z M220 136 L232 146 L216 142 Z M112 182 L102 174 L116 178 Z M228 182 L238 174 L224 178 Z" fill="${OR}"/></g>
 ${[["Meniscus · โช้คอัพ","#C79A55"],["Cruciate ligaments (ไขว้)",PK],["Collateral (tibial · fibular)",GR],["Patella + patellar ligament",BONE],["OA: cartilage สึก · spurs",OR]].map(([n,c],i)=>`<g id="g7k${i}" style="opacity:0"><circle cx="286" cy="${46+i*40}" r="7" fill="${c}"/>${T(300,50+i*40,n,{fs:12,a:"start"})}</g>`).join("")}
 ${T(360,262,"",{id:"g7m",fs:12.5,fw:700,c:Y})}`,
 steps:[
 {c:"knee = <b>hinge</b> joint ระหว่าง femur กับ tibia ปลายกระดูกหุ้ม cartilage (สีฟ้า)",run:A=>{A.hl("#g7c1").hl("#g7c2");}},
 {c:"<b>Meniscus</b> (fibrocartilage) รองระหว่างกระดูก ทำหน้าที่เหมือนโช้คอัพ",run:A=>{A.un("#g7c1").un("#g7c2").on("#g7me",700).on("#g7k0");}},
 {c:"<b>Cruciate ligaments</b> ไขว้กันกลางข้อ เหมือนสายเคเบิลไขว้ กันกระดูกเลื่อนหน้า-หลัง",run:A=>{A.draw("#g7cr",900).on("#g7k1");}},
 {c:"<b>Tibial (medial) & fibular (lateral) collateral</b> ligaments ยึดด้านข้าง",run:A=>{A.draw("#g7co",900).on("#g7k2");}},
 {c:"ด้านหน้ามี <b>patella</b> และ <b>patellar ligament</b>",run:A=>{A.on("#g7pa",700).on("#g7k3");}},
 {c:"<b>Osteoarthritis</b>: cartilage สึก (cartilage loss) → <b>joint space แคบลง</b> → เกิด <b>bone spurs</b> ที่ขอบกระดูก",run:A=>{A.off("#g7c1").off("#g7c2").off("#g7me").to("#g7fe",0,14,1200).later(1000,A=>A.on("#g7sp",600).pulse("#g7sp")).on("#g7k4").txt("#g7m","joint space แคบ + spurs");}}]}
];
})();
