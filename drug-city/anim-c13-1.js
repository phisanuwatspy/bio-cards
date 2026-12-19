/* DRUG CITY · 13 Urology · แอนิเมชันหัวข้อ */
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

const bar=(svg,id,v,max,w)=>svg.querySelector("#"+id).setAttribute("width",Math.max(4,Math.round(w*Math.min(v,max)/max)));
const meter=(id,y,l,c)=>`${T(40,y+14,l,{fs:12,c:MU,a:"start"})}<rect x="170" y="${y}" width="270" height="20" rx="10" fill="rgba(255,255,255,.08)"/><rect id="${id}" x="170" y="${y}" width="10" height="20" rx="10" fill="${c}"/>`;
ANS.c13=[
{tp:"a1",t:"คลายมือที่บีบสายยาง",
 svg:`<ellipse id="pr" cx="120" cy="70" rx="70" ry="44" fill="#7A3B5A" stroke="${PK}" stroke-width="3"/>${T(120,40,"ต่อมลูกหมาก",{fs:11.5,c:PK})}<rect id="ur" x="60" y="62" width="120" height="16" rx="8" fill="${Y}"/>
 ${meter("am1",126,"ปัสสาวะไหล",GR)}${meter("am2",160,"ความดันตก",OR)}${meter("am3",194,"ปัญหาการหลั่ง",PU)}${N("aq",350,60,190,"",{s:MU,fs:12,ht:28,tid:"aqt"})}${LAB("a")}`,
 steps:[
 {c:"BPH: ต่อมโตและกล้ามเรียบ <b>α₁A</b> บีบท่อปัสสาวะ",run:A=>{A.txt("#aqt","ปัสสาวะไม่พุ่ง ต้องเบ่ง");SAY(A,"a","สายยางถูกบีบ","");}},
 {c:"ลองเอง: เลือก α₁ blocker (แบบจำลอง)",run:A=>{SAY(A,"a","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"ยา",o:["ไม่มียา","Tamsulosin","Silodosin","Alfuzosin","Doxazosin"],v:1,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const F=[[25,0,0],[75,15,35],[78,5,80],[72,20,15],[72,55,20]][v];bar(svg,"am1",F[0],100,270);bar(svg,"am2",F[1],100,270);bar(svg,"am3",F[2],100,270);
   svg.querySelector("#ur").setAttribute("height",v?16:6);svg.querySelector("#ur").setAttribute("y",v?62:67);
   tx(svg,"#aqt",["ปัสสาวะไม่พุ่ง","0.4 mg หลังมื้อเดิม","8 mg พร้อมอาหาร","10 mg XL หลังมื้อเย็น","1 mg ก่อนนอน ไต่ช้า"][v]);tx(svg,"#an",["","α₁A","α₁A ~160 เท่า","uroselective ตามเนื้อเยื่อ","non-selective"][v]);tx(svg,"#ad",v?"ทุกตัว: แจ้งจักษุแพทย์ (IFIS)":"");
   return ["ยังไม่รักษา","<b>Tamsulosin</b>: สมดุล ห้ามบดแคปซูล","<b>Silodosin</b>: ความดันน้อยสุด ไม่มีน้ำอสุจิบ่อย","<b>Alfuzosin</b>: การหลั่งปกติกว่า","<b>Doxazosin</b>: ลดความดันด้วย เหมาะ BPH + HT"][v];}}},

{tp:"a1n",t:"คลายมือทุกมือในเมือง",
 svg:`${N("d1",120,50,190,"Doxazosin 1 mg ก่อนนอน",{s:BL,fs:11.5,ht:28})}${N("d2",360,50,190,"α₁ หลอดเลือด + ต่อม",{s:PU,fs:11.5,ht:28})}
 ${N("d3",120,120,190,"ขนาดแรก: ความดันตก",{s:RED,fs:11.5,ht:28,h:1})}${N("d4",360,120,190,"ลุกปัสสาวะกลางคืน: ล้ม",{s:OR,fs:11.5,ht:28,h:1})}
 ${N("d5",240,190,380,"ไต่ 1 → 2 → 4 → 8 mg ทุก 1–2 สัปดาห์",{s:GR,fs:12,ht:28,h:1})}${LAB("d")}`,
 steps:[
 {c:"<b>Doxazosin terazosin</b> ปิด α₁ ทั้งหลอดเลือดและต่อม → ลดความดันด้วย",run:A=>{SAY(A,"d","BPH + ความดันสูง","");}},
 {c:"ขนาดแรก: หลอดเลือดคลายพร้อมกัน → <b>first-dose syncope</b>",run:A=>{A.on("#d3",400).on("#d4",400);SAY(A,"d","หน้ามืด","เริ่มก่อนนอน");}},
 {c:"ป้องกัน: <b>เริ่ม 1 mg ก่อนนอน</b> แล้วไต่ช้า · ขาดยาหลายวันเริ่มไต่ใหม่",run:A=>{A.on("#d5",400);SAY(A,"d","ไต่ช้า","ไม่ใช้เดี่ยวรักษาความดัน");}}]},

{tp:"ari",t:"ปิดโรงงานปุ๋ย DHT",
 svg:`<ellipse id="gp" cx="100" cy="180" rx="70" ry="45" fill="#7A3B5A" stroke="${PK}" stroke-width="3"/>${T(100,184,"ต่อมลูกหมาก",{id:"gpt",fs:12,c:"#fff"})}
 ${meter("pm1",60,"ขนาดต่อม",PK)}${meter("pm2",94,"PSA ที่วัดได้",BL)}${N("pq",310,170,260,"",{s:MU,fs:12,ht:28,tid:"pqt"})}${LAB("p")}`,
 steps:[
 {c:"5α-reductase เปลี่ยน testosterone เป็น <b>DHT</b> ที่ทำให้ต่อมโต · finasteride dutasteride ปิดโรงงาน",run:A=>{SAY(A,"p","ปุ๋ยของต่อม","");}},
 {c:"ลองเอง: ลากจำนวนเดือนที่ใช้ยา (แบบจำลอง)",run:A=>{SAY(A,"p","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"เดือนที่ใช้",min:0,max:12,step:1,v:6,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const sz=100-25*Math.min(1,v/9),psa=100-50*Math.min(1,v/6);bar(svg,"pm1",sz,100,270);bar(svg,"pm2",psa,100,270);
   const e=svg.querySelector("#gp");e.setAttribute("rx",70*sz/100);e.setAttribute("ry",45*sz/100);
   tx(svg,"#pqt",v<6?"ยังไม่เห็นผลชัด · คู่ α-blocker":"ต่อมเล็กลง · PSA × 2 ก่อนแปลผล");tx(svg,"#pn",`${v} เดือน`);tx(svg,"#pd","");
   return `${v} เดือน: ต่อม ~${Math.round(sz)}% · PSA ที่วัดได้ ~${Math.round(psa)}% · ตัวเลขโดยประมาณ`;}}},

{tp:"stn",t:"น้ำมันในท่อกับน้ำยากันตะกรัน",
 svg:`<path d="M40 70 C140 60 220 90 300 80 S420 70 440 80" fill="none" stroke="${BL}" stroke-width="20" stroke-linecap="round" opacity=".5"/>${T(60,48,"ท่อไต",{fs:12,c:BL,a:"start"})}
 <circle id="st" cx="320" cy="80" r="10" fill="${Y}" stroke="#0F1E33" stroke-width="2"/>
 ${N("s1",240,140,360,"",{s:MU,fs:12.5,ht:30,tid:"s1t"})}${N("s2",240,190,360,"",{s:MU,fs:12,ht:28,tid:"s2t"})}${LAB("s")}`,
 steps:[
 {c:"<b>Tamsulosin</b> คลายกล้ามเรียบท่อไตส่วนปลาย · <b>K citrate</b> จับ Ca²⁺ และละลาย uric acid",run:A=>{SAY(A,"s","สองหน้าที่","");}},
 {c:"ลองเอง: เลือกสถานการณ์",run:A=>{SAY(A,"s","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"สถานการณ์",o:["นิ่ว 6 mm ท่อไตส่วนปลาย","นิ่ว 7 mm + ไข้ 39 °C","นิ่ว uric acid ในไต","นิ่ว Ca oxalate ซ้ำ citrate ต่ำ"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;svg.querySelector("#st").setAttribute("r",[8,9,12,10][v]);svg.querySelector("#st").setAttribute("fill",v===1?RED:Y);
   tx(svg,"#s1t",["Tamsulosin 0.4 mg ≤ 4 สัปดาห์ + NSAID","ฉุกเฉิน: ระบายด่วน","Potassium citrate ละลายนิ่ว","Potassium citrate ป้องกัน"][v]);tx(svg,"#s2t",["MET","ไม่ใช่ MET","เป้า urine pH 6–7","15–30 mEq BID พร้อมอาหาร"][v]);
   svg.querySelector("#s1 rect").setAttribute("stroke",v===1?RED:GR);tx(svg,"#sn","");tx(svg,"#sd",v>=2?"ระวัง K⁺ สูง · ACEi ARB CKD":"");
   return ["<b>MET</b>: นิ่ว 5–10 mm หลุดง่ายขึ้น","<b>ไข้ + อุดตัน</b> = ติดเชื้อหลังเขื่อน ต้องระบาย","<b>Uric acid</b> ละลายเมื่อปัสสาวะด่าง","<b>Citrate</b> จับ Ca²⁺ ยับยั้งผลึกโต"][v];}}},

{tp:"pde",t:"อุดรูรั่วยางรถ",
 svg:`${N("p1",80,50,110,"NO",{s:BL,fs:12,ht:28})}${AR("pa",135,50,180,50)}${N("p2",240,50,110,"cGMP",{s:GR,fs:12,ht:28})}${AR("pb",295,50,340,50)}${N("p3",400,50,110,"PDE5 สลาย",{s:PK,fs:11.5,ht:28,tid:"p3t"})}
 ${meter("pm1",100,"การแข็งตัว",GR)}${meter("pm2",134,"ความดันตก",RED)}${N("pq",240,190,360,"",{s:MU,fs:12,ht:28,tid:"pqt2"})}${LAB("q")}`,
 steps:[
 {c:"การกระตุ้นทางเพศ → <b>NO</b> → <b>cGMP</b> → กล้ามเรียบคลาย · <b>PDE5</b> สลาย cGMP",run:A=>{SAY(A,"q","น้ำเติมยาง","");}},
 {c:"ลองเอง: เลือกสถานการณ์ (แบบจำลอง)",run:A=>{SAY(A,"q","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"สถานการณ์",o:["Sildenafil ไม่มีการกระตุ้น","Sildenafil + การกระตุ้น","Sildenafil + nitrate","Tadalafil + tamsulosin"],v:1,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;bar(svg,"pm1",[10,85,85,80][v],100,270);bar(svg,"pm2",[5,10,95,45][v],100,270);tx(svg,"#p3t","PDE5 ถูกยับยั้ง");
   tx(svg,"#pqt2",["ไม่มี NO ก็ไม่มี cGMP","ได้ผล · ปวดศีรษะ มองสีฟ้า","ห้าม: ความดันตกรุนแรง","ระวังความดันตก ลุกช้า ๆ"][v]);svg.querySelector("#pq rect").setAttribute("stroke",v===2?RED:v===3?OR:GR);
   tx(svg,"#qn","");tx(svg,"#qd",v===2?"sildenafil เว้น 24 h · tadalafil 48 h":"");
   return ["ต้องมี<b>การกระตุ้นทางเพศ</b>","อุดรูรั่ว → cGMP อยู่นาน","<b>Nitrate</b> + PDE5 → cGMP ล้นทั้งตัว","<b>α-blocker</b> + PDE5 → ความดันตกเสริม"][v];}}},

{tp:"alp",t:"ปั๊มน้ำอีกสายหนึ่ง",
 svg:`${N("l1",120,50,190,"NO → cGMP",{s:BL,fs:12,ht:28})}${X("lx",215,36,10)}${T(120,84,"เส้นประสาทเสีย",{id:"lxt",fs:11,c:RED,h:1})}
 ${N("l2",360,50,190,"PGE₁ → cAMP",{s:GR,fs:12,ht:28,h:1})}${N("l3",240,130,320,"กล้ามเรียบ cavernosa คลาย",{s:PU,fs:12,ht:28,h:1})}
 ${N("l4",240,190,360,"แข็งตัว > 4 h = ฉุกเฉิน",{s:RED,fs:12,ht:28,h:1})}${LAB("l")}`,
 steps:[
 {c:"เบาหวาน หลังผ่าตัดต่อมลูกหมาก: <b>ทาง NO เสีย</b> → PDE5 inhibitor ไม่ได้ผล",run:A=>{A.on("#lx",400).on("#lxt",400);SAY(A,"l","สายหลักขาด","");}},
 {c:"<b>Alprostadil</b> (PGE₁) → EP receptor → <b>cAMP</b> สูง",run:A=>{A.on("#l2",400);SAY(A,"l","สายสำรอง","");}},
 {c:"Cavernosa คลาย → แข็งตัว · ฉีด 2.5–20 µg ไต่ในคลินิก",run:A=>{A.on("#l3",400);SAY(A,"l","ได้ผลแม้ NO เสีย","≤ 3 ครั้ง/สัปดาห์");}},
 {c:"<b>Priapism > 4 h</b> → ฉุกเฉิน · ห้ามใน sickle cell",run:A=>{A.on("#l4",400);SAY(A,"l","ระวัง","");}}]},

{tp:"am",t:"ตัดสายสั่งบีบลูกโป่ง",
 svg:`
 ${meter("om1",60,"ปวดปัสสาวะรีบ",RED)}${meter("om2",94,"ปากแห้ง",OR)}${meter("om3",128,"สับสน (ผู้สูงอายุ)",PU)}${meter("om4",162,"ความดันขึ้น",Y)}${N("oq",240,214,340,"",{s:MU,fs:12,ht:28,tid:"oqt"})}${LAB("o")}`,
 steps:[
 {c:"OAB: <b>detrusor</b> บีบเองตอนยังไม่เต็ม → ปวดรีบ ปัสสาวะบ่อย",run:A=>{SAY(A,"o","ลูกโป่งบีบเอง","");}},
 {c:"ลองเอง: เลือกยา (แบบจำลอง)",run:A=>{SAY(A,"o","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"ยา",o:["ไม่มียา","Oxybutynin","Solifenacin","Fesoterodine","Mirabegron"],v:1,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const F=[[90,0,0,0],[35,80,70,0],[35,55,20,0],[35,50,15,0],[40,5,2,35]][v];["om1","om2","om3","om4"].forEach((k,i)=>bar(svg,k,F[i],100,270));
   tx(svg,"#oqt",["","ผ่าน BBB · เลี่ยงผู้สูงอายุ","M₃ · วันละครั้ง","esterase → 5-HMT","β₃ · วัดความดัน"][v]);tx(svg,"#on",["","antimuscarinic","antimuscarinic","antimuscarinic","β₃ agonist"][v]);tx(svg,"#od","");
   return ["ยังไม่รักษา","<b>Oxybutynin</b>: ได้ผลแต่ anticholinergic มาก","<b>Solifenacin</b>: สับสนน้อยกว่า","<b>Fesoterodine</b>: ไม่ขึ้นกับ CYP2D6","<b>Mirabegron</b>: ไม่ปากแห้ง ไม่สับสน แต่ความดันขึ้น"][v];}}},

{tp:"b3",t:"สั่งลูกโป่งผ่อนคลาย",
 svg:`${N("b1",120,50,190,"Mirabegron · vibegron",{s:GR,fs:12,ht:28})}${AR("ba",120,66,120,98)}${N("b2",120,116,190,"β₃ ที่ detrusor",{s:BL,fs:12,ht:28})}${AR("bb",120,132,120,164)}${N("b3n",120,182,190,"คลาย · จุมากขึ้น",{s:PU,fs:12,ht:28})}
 ${N("b4",360,70,190,"ไม่ปากแห้ง ไม่สับสน",{s:GR,fs:12,ht:28,h:1})}${N("b5",360,130,190,"Mirabegron: ความดันขึ้น",{s:OR,fs:11.5,ht:28,h:1})}${N("b6",360,190,190,"ยับยั้ง CYP2D6",{s:RED,fs:12,ht:28,h:1})}${LAB("b")}`,
 steps:[
 {c:"<b>β₃</b> agonist คลาย detrusor ช่วงเก็บปัสสาวะ",run:A=>{SAY(A,"b","ผ่อนคลาย","");}},
 {c:"<b>ไม่มีฤทธิ์ antimuscarinic</b> → เหมาะผู้สูงอายุ สมองเสื่อม",run:A=>{A.on("#b4",400);SAY(A,"b","ปลอดภัยต่อสมอง","");}},
 {c:"<b>Mirabegron</b>: ความดันขึ้น (ห้าม ≥ 180/110) · ยับยั้ง CYP2D6 → metoprolol สูง",run:A=>{A.on("#b5",300).on("#b6",300);SAY(A,"b","จุดระวัง","vibegron ไม่มีปัญหาสองข้อนี้");}}]},

{tp:"noc",t:"ปิดก๊อกน้ำทิ้งตอนกลางคืน",
 svg:`${N("n1",120,50,190,"Desmopressin → V₂",{s:BL,fs:12,ht:28})}${N("n2",360,50,190,"ปัสสาวะกลางคืนลด",{s:GR,fs:12,ht:28})}
 ${meter("nm",110,"Na⁺ ในเลือด",GR)}${N("nq",240,170,360,"",{s:MU,fs:12,ht:28,tid:"nqt"})}${LAB("n")}`,
 steps:[
 {c:"Desmopressin กระตุ้น <b>V₂</b> → aquaporin-2 → ไตเก็บน้ำ",run:A=>{SAY(A,"n","ไตเก็บน้ำ","");}},
 {c:"ลองเอง: ลากปริมาณน้ำที่ดื่มหลังกินยา (แบบจำลอง)",run:A=>{SAY(A,"n","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"น้ำที่ดื่มหลังกินยา (mL)",min:0,max:1500,step:100,v:200,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const na=140-v/150;bar(svg,"nm",na-120,25,270);svg.querySelector("#nm").setAttribute("fill",na<135?RED:na<137?OR:GR);
   tx(svg,"#nqt",na<135?"Na⁺ ต่ำ: ปวดศีรษะ สับสน ชัก":"งดน้ำ 1 h ก่อน – 8 h หลัง");tx(svg,"#nn",`Na⁺ ~${na.toFixed(0)} mmol/L`);tx(svg,"#nd","");
   return `ดื่ม ${v} mL → Na⁺ ~${na.toFixed(0)} · ผู้สูงอายุ NSAID SSRI เสี่ยงมากขึ้น · ตัวเลขโดยประมาณ`;}}},

{tp:"cmb",t:"ทีมช่างหลายคน",
 svg:`${N("c1",120,50,200,"Tamsulosin + dutasteride",{s:GR,fs:11.5,ht:28})}${N("c2",360,50,200,"ทันที + ระยะยาว",{s:GR,fs:12,ht:28})}
 ${N("c3",120,104,200,"Solifenacin + mirabegron",{s:GR,fs:11.5,ht:28,h:1})}${N("c4",360,104,200,"OAB ดื้อ",{s:GR,fs:12,ht:28,h:1})}
 ${N("c5",120,158,200,"Tamsulosin + sildenafil",{s:OR,fs:11.5,ht:28,h:1})}${N("c6",360,158,200,"ความดันตก",{s:OR,fs:12,ht:28,h:1})}
 ${N("c7",120,212,200,"Oxybutynin + amitriptyline",{s:RED,fs:11,ht:28,h:1})}${N("c8",360,212,200,"สับสน ปัสสาวะคั่ง",{s:RED,fs:12,ht:28,h:1})}${LAB("c")}`,
 steps:[
 {c:"<b>α-blocker + 5ARI</b>: อาการดีขึ้นทันที และต่อมเล็กลงระยะยาว",run:A=>{SAY(A,"c","คู่ที่เสริมกัน","");}},
 {c:"<b>Antimuscarinic + β₃</b>: OAB ที่ตัวเดียวไม่พอ",run:A=>{A.on("#c3",300).on("#c4",300);SAY(A,"c","คู่ที่เสริมกัน","");}},
 {c:"<b>α-blocker + PDE5</b>: ความดันตก · ลุกช้า ๆ",run:A=>{A.on("#c5",300).on("#c6",300);SAY(A,"c","คู่ที่ต้องระวัง","");}},
 {c:"<b>Anticholinergic หลายตัว</b>: สับสน ปัสสาวะคั่ง · neobladder เมือกมาก → NAC ล้าง",run:A=>{A.on("#c7",300).on("#c8",300);SAY(A,"c","ภาระ anticholinergic","");}}]},

{tp:"name",t:"ต่อจิ๊กซอว์ชื่อยาปัสสาวะ",
 svg:`${[0,1,2].map(i=>`<g id="m${i}"><rect x="${30+i*142}" y="52" width="136" height="54" rx="12" fill="#13294A" stroke="${[BL,Y,GR][i]}" stroke-width="3"/><text id="mp${i}" x="${98+i*142}" y="86" font-size="20" font-weight="700" fill="${[BL,Y,GR][i]}" text-anchor="middle">${["tamsul","","osin"][i]}</text></g><g id="me${i}" style="opacity:0">${AR("ma"+i,98+i*142,112,98+i*142,134,{c:[BL,Y,GR][i]})}<text id="mt${i}" x="${98+i*142}" y="152" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">${["ชื่อเฉพาะ","—","α₁ blocker"][i]}</text></g>`).join("")}
 <g id="mr" style="opacity:0"><rect x="40" y="176" width="400" height="56" rx="14" fill="#0B1626" stroke="${OR}" stroke-width="2"/><text id="mr1" x="240" y="200" font-size="13.5" font-weight="700" fill="${OR}" text-anchor="middle">คลายกล้ามเรียบต่อมลูกหมาก</text><text id="mr2" x="240" y="221" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">IFIS · ความดันตกเมื่อลุก</text></g>
 ${T(240,34,"Tamsulosin",{id:"mh",fs:17,fw:700})}${LAB("nm")}`,
 steps:[
 {c:"แยกชื่อเป็นชิ้น หา<b>คำลงท้าย</b>",run:A=>{A.pulse("#m2");SAY(A,"nm","ขั้นที่ 1 · แยกชิ้น","");}},
 {c:"แปลคำลงท้ายเป็น<b>กลุ่มยา</b>",run:A=>{A.on("#me0").later(350,A=>A.on("#me1")).later(700,A=>A.on("#me2"));SAY(A,"nm","ขั้นที่ 2 · แปลความหมาย","");}},
 {c:"จากกลุ่ม เดา<b>กลไกและ ADR</b>",run:A=>{A.on("#mr",700);SAY(A,"nm","ขั้นที่ 3 · เดาผล","");}},
 {c:"ลองเอง: เลือกยาตัวอื่น เดาก่อนอ่านเฉลย",run:A=>{SAY(A,"nm","ลองเดาก่อน","");}}],
 ctl:{k:"pick",l:"เลือกชื่อยา",o:["Tamsulosin","Finasteride","Tadalafil","Solifenacin","Mirabegron"],v:0,go:3,
  set:(svg,v,live,cur)=>{const D=[["Tamsulosin",["tamsul","","osin"],["ชื่อเฉพาะ","—","α₁ blocker"],"คลายกล้ามเรียบต่อมลูกหมาก","IFIS · ความดันตกเมื่อลุก","-osin = α₁ blocker"],
   ["Finasteride",["fina","","steride"],["ชื่อเฉพาะ","—","5α-reductase inhibitor"],"DHT ลด ต่อมเล็กลง","PSA ลดครึ่ง · ช้า 6–12 เดือน","-steride = 5ARI"],
   ["Tadalafil",["tada","","lafil"],["ชื่อเฉพาะ","—","PDE5 inhibitor"],"cGMP อยู่นาน","ห้าม nitrate 48 h · ปวดหลัง","-afil = PDE5 inhibitor"],
   ["Solifenacin",["soli","","fenacin"],["ชื่อเฉพาะ","—","antimuscarinic"],"ปิด M₃ ที่ detrusor","ปากแห้ง ท้องผูก","-fenacin = antimuscarinic"],
   ["Mirabegron",["mira","","begron"],["ชื่อเฉพาะ","—","β₃ agonist"],"คลาย detrusor","ความดันขึ้น · CYP2D6","-begron = β₃ agonist"]][cur===3?v:0];
   tx(svg,"#mh",D[0]);[0,1,2].forEach(i=>{tx(svg,"#mp"+i,D[1][i]);tx(svg,"#mt"+i,D[2][i]);});tx(svg,"#mr1",D[3]);tx(svg,"#mr2",D[4]);return cur===3?`<b>${D[0]}</b>: ${D[5]}`:END;}}}
];
})();
