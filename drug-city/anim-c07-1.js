/* DRUG CITY · 07 Gastrointestinal · แอนิเมชันหัวข้อ */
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

ANS.c07=[
{tp:"acid",t:"โรงงานกรดที่มีกริ่งสามตัว",
 svg:`<rect x="30" y="30" width="300" height="200" rx="30" fill="#13294A" stroke="${BL}" stroke-width="2"/>${T(46,52,"parietal cell",{fs:11.5,c:MU,a:"start"})}
 ${N("g1",80,92,72,"H₂",{s:OR,fs:12,ht:26})}${N("g2",80,140,72,"Gastrin",{s:PU,fs:11,ht:26})}${N("g3",80,188,72,"M₃",{s:BL,fs:12,ht:26})}
 ${AR("ga1",118,92,190,132)}${AR("ga2",118,140,190,140)}${AR("ga3",118,188,190,148)}${N("gp",252,140,104,"Proton pump",{s:Y,fs:11.5,ht:30})}
 ${X("gx1",112,78,9)}${X("gx2",300,124,10)}${AR("gao",306,140,356,140)}
 <rect x="372" y="60" width="70" height="170" rx="10" fill="rgba(255,255,255,.06)" stroke="${MU}"/><rect id="gb" x="374" y="80" width="66" height="148" rx="8" fill="${PK}" opacity=".8"/>${T(407,50,"กรด",{fs:12,c:PK})}${LAB("g")}`,
 steps:[
 {c:"Histamine (H₂) · gastrin · ACh (M₃) ต่างกดกริ่งสั่งให้ <b>proton pump</b> ปล่อย H⁺",run:A=>{A.pulse("#gp");SAY(A,"g","กริ่ง 3 ตัว ปั๊ม 1 ตัว","");}},
 {c:"ลองเอง: เลือกยา แล้วดูกรดที่ออกมา (แบบจำลอง)",run:A=>{SAY(A,"g","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"ยา",o:["ไม่มียา","Famotidine","Omeprazole","Antacid"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;op(svg,"#gx1",v===1?1:0);op(svg,"#gx2",v===2?1:0);const h=[148,80,22,60][v];const b=svg.querySelector("#gb");b.setAttribute("height",h);b.setAttribute("y",228-h);b.setAttribute("fill",v===3?OR:PK);
   tx(svg,"#gn",["กรดเต็มที่","ถอดกริ่ง H₂ หนึ่งตัว","ล็อกปั๊มปลายทาง","ดับกรดที่ออกมาแล้ว"][v]);tx(svg,"#gd",["","อ่อนกว่า PPI · ดีตอนกลางคืน","แรงที่สุด > 24 h","เร็ว 15–30 นาที แต่สั้น"][v]);
   return ["ไม่มียา","<b>H₂ blocker</b>: กริ่งอีกสองตัวยังดัง","<b>PPI</b>: ทุกสัญญาณถูกตัดที่ปั๊ม","<b>Antacid</b>: ไม่ได้ลดการหลั่ง แค่ทำให้เป็นกลาง"][v];}}},

{tp:"ppi",t:"กุญแจที่หลอมติดด้วยกรด",
 svg:`<rect x="30" y="40" width="420" height="140" rx="24" fill="#13294A" stroke="${BL}" stroke-width="2"/>${T(46,62,"canaliculus (กรด pH ~1)",{fs:11.5,c:MU,a:"start"})}
 <g id="pm"><circle cx="70" cy="120" r="14" fill="${GR}" stroke="#0F1E33" stroke-width="2"/>${T(70,152,"prodrug",{fs:11,c:GR})}</g>
 ${N("pp",370,120,110,"H⁺/K⁺-ATPase",{s:Y,fs:11.5,ht:30})}${T(220,104,"sulfenamide",{fs:12,c:OR,id:"ps",h:1})}${T(370,92,"S–S covalent",{fs:12,c:PK,id:"pc",h:1})}
 <rect x="40" y="214" width="400" height="14" rx="7" fill="rgba(255,255,255,.08)"/><rect id="pb" x="40" y="214" width="0" height="14" rx="7" fill="${GR}"/>${T(40,206,"ปั๊มที่ถูกล็อก",{fs:11,c:MU,a:"start"})}${LAB("p")}`,
 steps:[
 {c:"PPI เป็น <b>prodrug</b> เดินทางไปสะสมในช่องที่เป็นกรดของ parietal cell",run:A=>{A.to("#pm",120,0,800);SAY(A,"p","เข้าช่องกรด","");}},
 {c:"กรดเปลี่ยนยาเป็น <b>sulfenamide</b> ที่ไวต่อการจับ",run:A=>{A.on("#ps",400);SAY(A,"p","กรดกระตุ้นยา","");}},
 {c:"Sulfenamide จับ cysteine ของปั๊มแบบ <b>covalent</b> → ปั๊มหยุดจนสร้างใหม่ (> 24 h)",run:A=>{A.to("#pm",260,0,700);A.later(700,A=>A.on("#pc",300));SAY(A,"p","ล็อกถาวร","t½ 1 h แต่ฤทธิ์ > 24 h");}},
 {c:"ลองเอง: เลือกเวลากิน ดูสัดส่วนปั๊มที่ถูกล็อก (แบบจำลอง)",run:A=>{SAY(A,"p","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"เวลากิน",o:["ก่อนอาหารเช้า 30–60 นาที","หลังอาหารเย็น","ก่อนนอน ไม่กินอะไร"],v:0,go:3,
  set:(svg,v,live,cur)=>{if(cur!==3)return END;const p=[70,40,30][v];svg.querySelector("#pb").setAttribute("width",p*4);tx(svg,"#pn",`ปั๊มถูกล็อก ~${p}%`);tx(svg,"#pd",v?"ปั๊มส่วนใหญ่ยังไม่ทำงานตอนยาถึง":"ปั๊มทำงานพร้อมอาหารมื้อแรก");
   return v?"ยาหมดก่อนปั๊มเริ่มทำงาน · ได้ผลน้อยลง":"<b>ก่อนอาหารเช้า</b>: ยาถึงพอดีกับที่ปั๊มเปิด";}}},

{tp:"h2",t:"Al ผูก · Mg ถ่าย",
 svg:`<path d="M80 200 L400 200" stroke="${MU}" stroke-width="4"/><path d="M240 200 L228 222 L252 222 Z" fill="${MU}"/>
 <g id="hs">${N("ha",130,170,140,"Aluminum",{s:BL,fs:12.5,ht:30})}${N("hm",350,170,140,"Magnesium",{s:GR,fs:12.5,ht:30})}</g>
 ${T(130,128,"ท้องผูก",{fs:13,c:BL,id:"ht1",h:1})}${T(350,128,"ท้องเสีย",{fs:13,c:GR,id:"ht2",h:1})}
 ${N("hc",240,60,260,"Antacid + cipro → chelation",{s:PK,fs:11.5,ht:28,h:1})}${LAB("h")}`,
 steps:[
 {c:"Antacid ทำให้กรดที่หลั่งแล้ว<b>เป็นกลาง</b> ภายใน 15–30 นาที แต่ฤทธิ์สั้น",run:A=>{A.pulse("#ha").pulse("#hm");SAY(A,"h","ดับไฟด้วยน้ำ","");}},
 {c:"<b>Aluminum → ท้องผูก</b> · <b>Magnesium → ท้องเสีย</b> → ผสมกันให้สมดุล",run:A=>{A.on("#ht1",300).on("#ht2",300);SAY(A,"h","สองขั้วหักล้าง","CKD: Al และ Mg สะสม");}},
 {c:"Al Mg จับยาอื่นในลำไส้ (<b>chelation</b>): FQ tetracycline เหล็ก levothyroxine → เว้น 2–4 h",run:A=>{A.on("#hc",400);SAY(A,"h","ดูดซึมลด","");}}]},

{tp:"prot",t:"พลาสเตอร์กับช่างซ่อมผนัง",
 svg:`<rect x="30" y="140" width="420" height="70" fill="#5A2230"/>${T(46,200,"ผนังกระเพาะ",{fs:11.5,c:PK,a:"start"})}<path d="M190 140 Q240 196 290 140 Z" fill="#0F1E33" stroke="${PK}" stroke-width="2"/>${T(240,124,"แผล",{fs:12,c:PK})}
 <rect id="mu" x="30" y="126" width="420" height="14" fill="${BL}" style="opacity:0"/><path id="sp" d="M188 140 Q240 194 292 140" fill="none" stroke="${Y}" stroke-width="10" stroke-linecap="round" style="opacity:0"/>
 ${N("n1",100,50,140,"NSAID ปิด COX-1",{s:PK,fs:11.5,ht:28})}${N("n2",380,50,140,"Misoprostol",{s:GR,fs:11.5,ht:28,h:1})}${T(240,90,"",{id:"nt",fs:12,c:"#fff"})}${LAB("t")}`,
 steps:[
 {c:"NSAID ปิด COX-1 → <b>prostaglandin ลด</b> → เมือกและ bicarbonate ลด → กรดกัดเป็นแผล",run:A=>{A.pulse("#n1");SAY(A,"t","ผนังไม่มีเกราะ","");}},
 {c:"<b>Sucralfate</b> เจอกรดแล้วกลายเป็นแป้งเหนียว <b>แปะแผล</b> · กินท้องว่าง",run:A=>{A.on("#sp",500);SAY(A,"t","พลาสเตอร์","PPI ลดฤทธิ์ เพราะต้องใช้กรด");}},
 {c:"<b>Misoprostol</b> = PGE₁ แทน prostaglandin → <b>เมือกกลับมา</b>",run:A=>{A.on("#n2",400).on("#mu",600);SAY(A,"t","ช่างซ่อมผนัง","ห้ามตั้งครรภ์ · ท้องเสีย");}}]},

{tp:"prok",t:"คนเร่งสายพานกับประตูสมอง",
 svg:`<rect x="240" y="26" width="4" height="220" fill="${MU}" opacity=".6"/>${T(120,40,"สมอง (BBB)",{fs:12,c:MU})}${T(360,40,"กระเพาะ · CTZ",{fs:12,c:MU})}
 ${N("k1",120,90,150,"D₂ ในสมอง",{s:PU,fs:11.5,ht:28})}${N("k2",360,90,150,"D₂ ที่ CTZ",{s:OR,fs:11.5,ht:28})}${N("k3",360,150,150,"กระเพาะบีบ",{s:GR,fs:11.5,ht:28})}
 ${N("k4",120,150,150,"",{s:MU,fs:11.5,ht:28,tid:"k4t"})}${N("k5",240,214,240,"",{s:MU,fs:11.5,ht:28,tid:"k5t"})}${LAB("k")}`,
 steps:[
 {c:"Dopamine ที่ <b>CTZ</b> ทำให้คลื่นไส้ และ<b>ยับยั้ง</b>การบีบของกระเพาะ · CTZ อยู่<b>นอก BBB</b>",run:A=>{A.pulse("#k2");SAY(A,"k","ปิด D₂ = แก้คลื่นไส้ + เร่งกระเพาะ","");}},
 {c:"ลองเอง: เลือก prokinetic",run:A=>{SAY(A,"k","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"ยา",o:["Metoclopramide","Domperidone","Erythromycin"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;svg.querySelector("#k1 rect").setAttribute("stroke",v===0?RED:MU);svg.querySelector("#k2 rect").setAttribute("stroke",v<2?GR:MU);
   tx(svg,"#k4t",["EPS · dystonia","ไม่เข้าสมอง","—"][v]);tx(svg,"#k5t",["≤ 5 วัน · ห้ามใน Parkinson's","QT ยาว · ห้ามคู่ ketoconazole","Motilin agonist · ดื้อในไม่กี่วัน"][v]);
   tx(svg,"#kn",["เข้าสมอง","อยู่นอกสมอง","ทำงานที่ motilin receptor"][v]);tx(svg,"#kd","");
   return ["<b>Metoclopramide</b>: ผ่าน BBB → EPS tardive dyskinesia","<b>Domperidone</b>: เลือกใน Parkinson's แต่ระวัง QT","<b>Erythromycin</b>: ขนาดต่ำ ใช้ระยะสั้น"][v];}}},

{tp:"emesis",t:"สายกริ่งไปศูนย์อาเจียน",
 svg:`${N("e0",240,40,150,"ศูนย์อาเจียน",{s:Y,fs:12,ht:30})}
 ${N("e1",80,150,130,"ลำไส้ · vagus",{s:OR,fs:11.5,ht:28})}${N("e2",240,150,110,"CTZ",{s:PU,fs:11.5,ht:28})}${N("e3",400,150,120,"หูชั้นใน",{s:BL,fs:11.5,ht:28})}
 ${AR("ea1",100,134,200,58)}${AR("ea2",240,134,240,58)}${AR("ea3",380,134,280,58)}
 ${T(80,186,"5-HT₃",{fs:12,c:OR})}${T(240,186,"D₂",{fs:12,c:PU})}${T(400,186,"H₁ · M₁",{fs:12,c:BL})}${X("ex1",130,136,10)}${X("ex2",280,136,10)}${X("ex3",450,136,10)}${LAB("e")}`,
 steps:[
 {c:"สัญญาณอาเจียนมาได้หลายทาง: <b>5-HT₃</b> จากลำไส้ · <b>D₂</b> ที่ CTZ · <b>H₁ M₁</b> จากหูชั้นใน",run:A=>{A.pulse("#e0");SAY(A,"e","สามสายกริ่ง","");}},
 {c:"ลองเอง: เลือกสาเหตุ แล้วดูยาที่ตรงจุด",run:A=>{SAY(A,"e","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"สาเหตุ",o:["เคมีบำบัด","กระเพาะไม่บีบ","เมารถ"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;op(svg,"#ex1",v===0?1:0);op(svg,"#ex2",v===1?1:0);op(svg,"#ex3",v===2?1:0);
   tx(svg,"#en",["Ondansetron","Metoclopramide · domperidone","Antihistamine · scopolamine"][v]);tx(svg,"#ed",["ปิด 5-HT₃ · ADR ท้องผูก QT","ปิด D₂ + เร่งกระเพาะ","(ข้อมูลเสริม)"][v]);
   return ["เคมีบำบัดทำให้ลำไส้ปล่อย <b>5-HT</b> → <b>ondansetron</b>","กระเพาะไม่บีบ → <b>D₂ antagonist</b>","เมารถ → ยาที่ปิด <b>H₁ M₁</b> (ข้อมูลเสริม)"][v];}}},

{tp:"diar",t:"ปิดสายพานหรือปิดก๊อก",
 svg:`<rect x="30" y="80" width="420" height="80" rx="40" fill="#13294A" stroke="${OR}" stroke-width="2"/>${T(46,72,"ลำไส้",{fs:11.5,c:MU,a:"start"})}
 ${P("df","M50 120 H430")}<g id="dw">${[0,1,2,3].map(i=>AR("dw"+i,90+i*100,40,90+i*100,84,{c:BL})).join("")}${T(400,40,"น้ำหลั่ง",{fs:11.5,c:BL})}</g>
 ${T(240,200,"",{id:"dt",fs:13,c:"#fff"})}${LAB("q")}`,
 steps:[
 {c:"ท้องเสีย = <b>ลำไส้บีบเร็ว</b> + <b>น้ำหลั่งเข้าลำไส้มาก</b> · ORS ต้องให้เสมอ",run:A=>{A.flow("df",{n:5,col:Y,r:6,ms:900,loop:true});SAY(A,"q","สายพานเร็ว + ก๊อกเปิด","");}},
 {c:"ลองเอง: เลือกยา",run:A=>{SAY(A,"q","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"ยา",o:["ไม่มียา","Loperamide","Racecadotril"],v:1,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;op(svg,"#dw",v===2?0.2:1);tx(svg,"#dt",["ถ่ายเหลวบ่อย","ลำไส้ช้าลง · ท้องผูกตามมาได้","น้ำหลั่งลด · การบีบปกติ"][v]);
   tx(svg,"#qn",["ไม่มียา","μ agonist ในลำไส้","ปกป้อง enkephalin"][v]);tx(svg,"#qd",v===1?"ห้ามถ่ายเป็นเลือดมีไข้":v===2?"ระวังร่วม ACEi":"");
   return ["เริ่มจาก ORS","<b>Loperamide</b>: ปิดสายพาน · max 16 mg/วัน","<b>Racecadotril</b>: ปิดก๊อก · ท้องผูกน้อยกว่า"][v];}}},

{tp:"stim",t:"ปุ่มเร่งสายพานตอนกลางคืน",
 svg:`<path d="M60 200 V70 H420 V200" fill="none" stroke="${OR}" stroke-width="24" stroke-linejoin="round" opacity=".55"/>${T(240,40,"ลำไส้ใหญ่",{fs:12,c:MU})}
 <g id="sg" style="opacity:0">${[0,1,2,3,4,5].map(i=>`<circle cx="${90+i*60}" cy="70" r="6" fill="${Y}"/>`).join("")}${T(240,110,"myenteric plexus ถูกกระตุ้น",{fs:12,c:Y})}</g>
 ${N("sb",240,170,150,"",{s:MU,fs:12,ht:30,tid:"sbt"})}${LAB("s")}`,
 steps:[
 {c:"Bisacodyl → BHPM · senna → rhein anthrone (โดยแบคทีเรีย) → กระตุ้น <b>myenteric plexus</b>",run:A=>{A.on("#sg",500);SAY(A,"s","ปลุกเส้นประสาทลำไส้","");}},
 {c:"ลองเอง: เลือกรูปแบบยา ดูเวลาที่ออกฤทธิ์",run:A=>{SAY(A,"s","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"รูปแบบ",o:["Bisacodyl กิน","Bisacodyl เหน็บ","Senna กิน"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;tx(svg,"#sbt",["6–12 ชั่วโมง","15–60 นาที","6–12 ชั่วโมง"][v]);tx(svg,"#sn",["กินก่อนนอน ถ่ายตอนเช้า","ใช้เมื่อต้องการเร็ว","คู่ opioid ได้"][v]);tx(svg,"#sd",v===0?"ห้ามกินพร้อมนม antacid":"");
   return ["<b>Bisacodyl กิน</b>: เม็ดเคลือบ ห้ามพร้อมนม","<b>เหน็บ</b>: เร็ว 15–60 นาที","<b>Senna</b>: ป้องกันท้องผูกจาก opioid"][v];}}},

{tp:"osm",t:"กับดักแอมโมเนีย",
 svg:`<rect x="30" y="40" width="190" height="170" rx="20" fill="#13294A" stroke="${PK}" stroke-width="2"/>${T(125,62,"เลือด",{fs:12,c:PK})}
 <rect x="260" y="40" width="190" height="170" rx="20" fill="#13294A" stroke="${GR}" stroke-width="2"/>${T(355,62,"ลำไส้ใหญ่",{fs:12,c:GR})}
 ${T(125,130,"NH₃",{fs:18,c:"#fff",fw:700})}${P("of","M160 126 H320")}${T(355,130,"",{fs:18,c:Y,id:"ot",fw:700})}${T(355,170,"",{fs:12,c:MU,id:"op"})}${LAB("o")}`,
 steps:[
 {c:"ตับแข็งกำจัด NH₃ ไม่ได้ → NH₃ ขึ้นสมอง (<b>hepatic encephalopathy</b>)",run:A=>{SAY(A,"o","แอมโมเนียล้น","");}},
 {c:"แบคทีเรียหมัก <b>lactulose</b> เป็นกรด → ลำไส้ใหญ่เป็นกรด",run:A=>{A.txt("#op","pH ต่ำ (กรด)");SAY(A,"o","เปลี่ยนลำไส้เป็นกรด","");}},
 {c:"NH₃ แพร่เข้าลำไส้แล้วกลายเป็น <b>NH₄⁺</b> ที่ผ่านกลับไม่ได้ → ถูกขับทางอุจจาระ",run:A=>{A.flow("of",{n:3,col:"#fff",r:5,ms:1600,loop:true});A.txt("#ot","NH₄⁺");SAY(A,"o","ดักแล้วทิ้ง","ถ่ายนุ่ม 2–3 ครั้ง/วัน");}}]},

{tp:"ibd",t:"แคปซูลที่เปิดเมื่อ pH ถึง",
 svg:`<rect x="40" y="120" width="400" height="20" rx="10" fill="rgba(255,255,255,.08)"/>${[["กระเพาะ","1–2",60],["ลำไส้เล็กต้น","~6",170],["ลำไส้เล็กปลาย","~7.5",300],["ลำไส้ใหญ่","~6–7",420]].map(([n,p,x])=>`${T(x,104,n,{fs:11,c:MU})}${T(x,160,"pH "+p,{fs:11,c:MU})}`).join("")}
 <g id="ic"><rect x="44" y="114" width="36" height="32" rx="16" fill="${OR}" stroke="#0F1E33" stroke-width="2"/></g>
 ${N("ir",240,210,220,"",{s:MU,fs:12,ht:30,tid:"irt"})}${LAB("i")}`,
 steps:[
 {c:"Mesalazine ต้องไปทำงาน<b>เฉพาะที่ผิวลำไส้ใหญ่</b> จึงห่อด้วยเคลือบที่ละลายตาม pH หรือเวลา",run:A=>{SAY(A,"i","ส่งยาให้ถึงที่","");}},
 {c:"ลองเอง: ลาก pH ตามทางเดินอาหาร (เคลือบแบบละลายที่ pH ≥ 7)",run:A=>{SAY(A,"i","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"pH ที่แคปซูลเจอ",min:1,max:7.5,step:0.5,v:2,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const x=40+(v-1)/6.5*360;svg.querySelector("#ic").style.transform=`translate(${x-44}px,0px)`;const open=v>=7;svg.querySelector("#ic rect").setAttribute("fill",open?GR:OR);
   tx(svg,"#irt",open?"เคลือบละลาย ปล่อย 5-ASA":"เคลือบยังปิด");tx(svg,"#in",`pH ${v}`);tx(svg,"#id",open?"ถึงลำไส้เล็กปลายและลำไส้ใหญ่":"");
   return open?"ยาถูกปล่อยที่ลำไส้เล็กส่วนปลาย/ลำไส้ใหญ่ · ตรวจ creatinine ระหว่างใช้":"ผ่านกระเพาะโดยไม่ละลาย";}}},

{tp:"name",t:"ต่อจิ๊กซอว์ชื่อยาทางเดินอาหาร",
 svg:`${[0,1,2].map(i=>`<g id="m${i}"><rect x="${30+i*142}" y="52" width="136" height="54" rx="12" fill="#13294A" stroke="${[BL,Y,GR][i]}" stroke-width="3"/><text id="mp${i}" x="${98+i*142}" y="86" font-size="20" font-weight="700" fill="${[BL,Y,GR][i]}" text-anchor="middle">${["o","me","prazole"][i]}</text></g><g id="me${i}" style="opacity:0">${AR("ma"+i,98+i*142,112,98+i*142,134,{c:[BL,Y,GR][i]})}<text id="mt${i}" x="${98+i*142}" y="152" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">${["ortho","methoxy","benzimidazole PPI"][i]}</text></g>`).join("")}
 <g id="mr" style="opacity:0"><rect x="40" y="176" width="400" height="56" rx="14" fill="#0B1626" stroke="${OR}" stroke-width="2"/><text id="mr1" x="240" y="200" font-size="13.5" font-weight="700" fill="${OR}" text-anchor="middle">benzimidazole + sulfinyl</text><text id="mr2" x="240" y="221" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">กรดเปลี่ยนเป็น sulfenamide → ล็อกปั๊ม</text></g>
 ${T(240,34,"Omeprazole",{id:"mh",fs:17,fw:700})}${LAB("n")}`,
 steps:[
 {c:"แยกชื่อเป็นชิ้น: <b>o · me · prazole</b>",run:A=>{A.pulse("#m0");SAY(A,"n","ขั้นที่ 1 · แยกชิ้น","");}},
 {c:"แปลแต่ละชิ้นเป็น<b>ความหมาย</b>",run:A=>{A.on("#me0").later(350,A=>A.on("#me1")).later(700,A=>A.on("#me2"));SAY(A,"n","ขั้นที่ 2 · แปลความหมาย","");}},
 {c:"จากโครงสร้าง เดา<b>ฤทธิ์และวิธีใช้</b>",run:A=>{A.on("#mr",700);SAY(A,"n","ขั้นที่ 3 · เดาผล","");}},
 {c:"ลองเอง: เลือกยาตัวอื่น เดาก่อนอ่านเฉลย",run:A=>{SAY(A,"n","ลองเดาก่อน","");}}],
 ctl:{k:"pick",l:"เลือกชื่อยา",o:["Omeprazole","Famotidine","Ondansetron","Misoprostol","Loperamide"],v:0,go:3,
  set:(svg,v,live,cur)=>{const D=[["Omeprazole",["o","me","prazole"],["ortho","methoxy","benzimidazole PPI"],"benzimidazole + sulfinyl","กรดเปลี่ยนเป็น sulfenamide → ล็อกปั๊ม","-prazole = PPI"],
   ["Famotidine",["famo","ti","dine"],["ชื่อเฉพาะ","thiazole","guanidine"],"คล้าย histamine","แย่งจับ H₂ · ไม่ยับยั้ง CYP","-tidine = H₂ antagonist"],
   ["Ondansetron",["ondan","se","tron"],["ชื่อเฉพาะ","serotonin","antagonist"],"carbazole + imidazole","ปิด 5-HT₃ · ท้องผูก","-setron = 5-HT₃ antagonist"],
   ["Misoprostol",["miso","prost","ol"],["methyl","prostaglandin","alcohol"],"PGE₁ analog","แทน PG ที่ NSAID ลด · บีบมดลูก","-prost- = prostaglandin"],
   ["Loperamide",["lo","per","amide"],["ชื่อเฉพาะ","piperidine","amide"],"โครงคล้าย haloperidol + opioid","μ agonist ที่ P-gp กันออกจากสมอง","ยาแก้ท้องเสีย"]][cur===3?v:0];
   tx(svg,"#mh",D[0]);[0,1,2].forEach(i=>{tx(svg,"#mp"+i,D[1][i]);tx(svg,"#mt"+i,D[2][i]);});tx(svg,"#mr1",D[3]);tx(svg,"#mr2",D[4]);return cur===3?`<b>${D[0]}</b>: ${D[5]}`:END;}}}
];
})();
