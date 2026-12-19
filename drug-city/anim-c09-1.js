/* DRUG CITY · 09 Steroids · แอนิเมชันหัวข้อ */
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
ANS.c09=[
{tp:"gc",t:"ความแรงและการเก็บเกลือ",
 svg:`${T(40,60,"ต้านอักเสบ",{fs:12,c:MU,a:"start"})}<rect x="150" y="46" width="290" height="20" rx="10" fill="rgba(255,255,255,.08)"/><rect id="gb1" x="150" y="46" width="10" height="20" rx="10" fill="${OR}"/>
 ${T(40,110,"เก็บ Na⁺",{fs:12,c:MU,a:"start"})}<rect x="150" y="96" width="290" height="20" rx="10" fill="rgba(255,255,255,.08)"/><rect id="gb2" x="150" y="96" width="10" height="20" rx="10" fill="${BL}"/>
 ${T(40,160,"ระยะออกฤทธิ์",{fs:12,c:MU,a:"start"})}<rect x="150" y="146" width="290" height="20" rx="10" fill="rgba(255,255,255,.08)"/><rect id="gb3" x="150" y="146" width="10" height="20" rx="10" fill="${GR}"/>
 ${N("gq",240,214,300,"",{s:MU,fs:12.5,ht:32,tid:"gqt"})}${LAB("g")}`,
 steps:[
 {c:"Steroid ทุกตัวจับ <b>GR</b> ลดอักเสบ แต่ต่างกันที่<b>ความแรง</b> <b>การเก็บ Na⁺</b> และ<b>ระยะ</b>",run:A=>{SAY(A,"g","สามหน้าปัด","");}},
 {c:"ลองเอง: เลือก steroid เทียบหน้าปัด (สเกล log โดยประมาณ)",run:A=>{SAY(A,"g","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"Steroid",o:["Hydrocortisone","Prednisolone","Methylprednisolone","Dexamethasone","Fludrocortisone"],v:1,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const P=[[1,1,1],[4,0.8,2],[5,0.5,2],[30,0,3],[10,125,2]][v];
   bar(svg,"gb1",Math.log10(P[0]*10),2.6,290);bar(svg,"gb2",P[1]?Math.log10(P[1]*10)+0.3:0,3.5,290);bar(svg,"gb3",P[2],3,290);
   tx(svg,"#gqt",["แรง 1 · Na⁺ มาก · สั้น","แรง 4 · Na⁺ บ้าง · กลาง","แรง 5 · Na⁺ น้อย · กลาง","แรง 25–30 · ไม่เก็บ Na⁺ · ยาว","แรง 10 · Na⁺ ~125 เท่า"][v]);
   tx(svg,"#gn",["ทดแทน · crisis","ม้างานโรคอักเสบ","IV pulse","สมองบวม · ปอดทารก","Addison's"][v]);tx(svg,"#gd","");
   return ["<b>Hydrocortisone</b> = cortisol","<b>Prednisolone</b>: ใช้บ่อยที่สุด","<b>Methylprednisolone</b>: pulse 500–1,000 mg","<b>Dexamethasone</b>: แรงสุด ไม่บวมน้ำ","<b>Fludrocortisone</b>: ใช้เพื่อเก็บเกลือ"][v];}}},

{tp:"rep",t:"บ้านที่ไม่มีแบตเตอรี่สำรอง",
 svg:`${N("r1",120,40,170,"ACTH",{s:BL,fs:12,ht:28})}${AR("ra",120,56,120,90)}${N("r2",120,108,170,"Adrenal cortex",{s:PK,fs:11.5,ht:28,tid:"r2t"})}${X("rx",200,94,10)}
 ${T(300,52,"ความต้องการ cortisol",{fs:11.5,c:MU,a:"start"})}<rect x="300" y="62" width="140" height="18" rx="9" fill="rgba(255,255,255,.08)"/><rect id="rn1" x="300" y="62" width="40" height="18" rx="9" fill="${OR}"/>
 ${T(300,112,"ยาที่ได้",{fs:11.5,c:MU,a:"start"})}<rect x="300" y="122" width="140" height="18" rx="9" fill="rgba(255,255,255,.08)"/><rect id="rn2" x="300" y="122" width="40" height="18" rx="9" fill="${GR}"/>
 ${N("rq",240,200,330,"",{s:MU,fs:12.5,ht:32,tid:"rqt"})}${LAB("r")}`,
 steps:[
 {c:"Addison's: adrenal cortex สร้าง cortisol ไม่ได้ → ต้องได้ <b>hydrocortisone</b> ทดแทนทุกวัน",run:A=>{A.on("#rx",400);A.txt("#r2t","Adrenal cortex เสีย");SAY(A,"r","ไม่มีแบตเตอรี่สำรอง","");}},
 {c:"ลองเอง: เลือกสถานการณ์ แล้วดูว่าต้องปรับยาอย่างไร",run:A=>{SAY(A,"r","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"สถานการณ์",o:["วันปกติ","มีไข้","อาเจียนกินยาไม่ได้","เริ่ม rifampicin"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const need=[40,80,120,60][v],got=[40,80,120,60][v];bar(svg,"rn1",need,140,140);bar(svg,"rn2",got,140,140);
   tx(svg,"#rqt",["15–25 mg/วัน แบ่ง 2–3 ครั้ง","เพิ่มเป็น 2 เท่า","ฉีด 100 mg แล้วไปโรงพยาบาล","อาจต้องเพิ่มขนาด"][v]);svg.querySelector("#rq rect").setAttribute("stroke",v===2?RED:v?OR:GR);
   tx(svg,"#rn",["ปกติ","sick day rule","เสี่ยง adrenal crisis","ยาถูกทำลายเร็ว"][v]);tx(svg,"#rd","");
   return ["วันปกติ: ทดแทนตามจังหวะร่างกาย","<b>มีไข้</b>: ร่างกายต้องการ cortisol มากขึ้น","<b>อาเจียน</b>: กินไม่ได้ = ฉีด","<b>Rifampicin</b> เร่งทำลาย hydrocortisone"][v];}}},

{tp:"pred",t:"ชุดประกอบเองกับสำเร็จรูป",
 svg:`${N("p1",80,70,120,"Prednisone",{s:MU,fs:12,ht:28})}${AR("pa1",142,70,186,70)}${N("p2",240,70,100,"ตับ",{s:OR,fs:12,ht:28,tid:"p2t"})}${T(240,104,"11β-HSD1",{fs:11,c:OR})}${AR("pa2",292,70,336,70)}${N("p3",400,70,120,"Prednisolone",{s:GR,fs:12,ht:28})}
 ${T(40,160,"ยาออกฤทธิ์ในเลือด",{fs:11.5,c:MU,a:"start"})}<rect x="40" y="170" width="400" height="20" rx="10" fill="rgba(255,255,255,.08)"/><rect id="pb" x="40" y="170" width="400" height="20" rx="10" fill="${GR}"/>${LAB("p")}`,
 steps:[
 {c:"<b>Prednisone</b> เป็น prodrug (11-keto) ต้องผ่าน <b>11β-HSD1 ที่ตับ</b> จึงเป็น prednisolone",run:A=>{A.pulse("#p2");SAY(A,"p","ตับประกอบให้","");}},
 {c:"ลองเอง: เลือกยาและสภาพตับ (แบบจำลอง)",run:A=>{SAY(A,"p","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"กรณี",o:["Prednisone · ตับปกติ","Prednisone · ตับวาย","Prednisolone · ตับวาย"],v:1,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;bar(svg,"pb",[100,40,100][v],100,400);svg.querySelector("#pb").setAttribute("fill",v===1?OR:GR);tx(svg,"#p2t",v===1?"ตับวาย":"ตับ");
   tx(svg,"#pn",["ได้ผลเต็มที่","เปลี่ยนรูปได้น้อย","ไม่ต้องผ่านตับ"][v]);tx(svg,"#pd","");
   return ["ตับปกติ: prednisone ≈ prednisolone","<b>ตับวาย</b>: prednisone ทำงานไม่เต็มที่","<b>เลือก prednisolone</b> ในโรคตับ"][v];}}},

{tp:"dex",t:"ไฟฉายแรงสูงที่ทะลุรก",
 svg:`<rect x="30" y="40" width="200" height="180" rx="24" fill="#13294A" stroke="${PK}" stroke-width="2"/>${T(130,62,"แม่",{fs:12,c:PK})}
 <rect x="250" y="70" width="12" height="130" fill="${OR}" opacity=".6"/>${T(256,62,"รก",{fs:11,c:OR})}
 <rect x="280" y="40" width="170" height="180" rx="24" fill="#13294A" stroke="${GR}" stroke-width="2"/>${T(365,62,"ทารก",{fs:12,c:GR})}
 ${P("df","M100 140 H400")}${N("d1",365,150,120,"ปอดสุกเร็ว",{s:GR,fs:12,ht:28,h:1})}${N("d2",130,150,130,"น้ำตาลแม่ ↑",{s:OR,fs:12,ht:28,h:1})}${N("d3",365,196,140,"น้ำตาลทารก ↓",{s:RED,fs:11.5,ht:26,h:1})}${LAB("x")}`,
 steps:[
 {c:"Dexamethasone และ betamethasone แรง 25–30 · <b>ไม่เก็บ Na⁺</b> · ออกฤทธิ์ยาว 36–72 h",run:A=>{SAY(A,"x","ไฟฉายไร้เกลือ","สมองบวม · croup · COVID");}},
 {c:"ทั้งคู่<b>ผ่านรก</b> → เร่ง surfactant ปอดทารก (24–34 สัปดาห์)",run:A=>{A.flow("df",{n:4,col:Y,r:5,ms:1800,loop:true});A.on("#d1",500);SAY(A,"x","betamethasone 12 mg IM × 2","ห่าง 24 h");}},
 {c:"ผลข้างเคียง: <b>น้ำตาลแม่สูง</b> → ทารกแรกเกิดอาจ<b>น้ำตาลต่ำ</b>",run:A=>{A.on("#d2",400).on("#d3",400);SAY(A,"x","ติดตามน้ำตาลทั้งคู่","");}}]},

{tp:"adr",t:"เลิกจ้างคนนอกต้องค่อย ๆ",
 svg:`${N("a1",120,50,170,"Steroid จากภายนอก",{s:OR,fs:11.5,ht:28})}${N("a2",120,120,170,"ACTH",{s:BL,fs:12,ht:28,tid:"a2t"})}${AR("aa",120,66,120,104)}
 ${T(280,56,"ต่อมหมวกไต",{fs:11.5,c:MU,a:"start"})}<ellipse id="ag" cx="360" cy="110" rx="70" ry="40" fill="${PK}" opacity=".8"/>
 <rect x="40" y="196" width="400" height="18" rx="9" fill="rgba(255,255,255,.08)"/><rect id="ab" x="40" y="196" width="10" height="18" rx="9" fill="${OR}"/>${T(40,188,"HPA ถูกกด",{fs:11,c:MU,a:"start"})}${LAB("a")}`,
 steps:[
 {c:"Steroid จากภายนอกป้อนกลับ → <b>ACTH ลด</b> → ต่อมหมวกไตฝ่อ",run:A=>{A.txt("#a2t","ACTH ↓");SAY(A,"a","บริษัทจ้างคนนอก","");}},
 {c:"ลองเอง: ลากระยะเวลาที่ใช้ prednisolone ขนาดกดภูมิ (แบบจำลอง)",run:A=>{SAY(A,"a","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"สัปดาห์ที่ใช้",min:0,max:16,step:1,v:2,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const s=Math.min(1,v/8);bar(svg,"ab",s*100,100,400);svg.querySelector("#ag").setAttribute("rx",70-35*s);svg.querySelector("#ag").setAttribute("ry",40-20*s);
   tx(svg,"#an",`${v} สัปดาห์`);tx(svg,"#ad",v>=3?"ต้อง taper":"หยุดได้");
   return v<3?"< 3 สัปดาห์: หยุดได้เลย":"≥ 3 สัปดาห์: <b>taper</b> · หยุดทันทีเสี่ยง adrenal crisis · ใช้ ≥ 3 เดือนให้ Ca/vit D";}}},

{tp:"top",t:"น้ำยาดับไฟหลายความแรง",
 svg:`${[["อ่อน","Hydrocortisone",GR],["ปานกลาง","—",Y],["แรง","Betamethasone val. · Mometasone",OR],["แรงมาก","Clobetasol",RED]].map((d,i)=>`<rect id="tl${i}" x="40" y="${40+i*44}" width="400" height="36" rx="10" fill="#13294A" stroke="${d[2]}" stroke-width="2"/>${T(56,63+i*44,d[0],{fs:12.5,c:d[2],a:"start",fw:700})}${T(150,63+i*44,d[1],{fs:12,c:"#E8EEF7",a:"start"})}`).join("")}
 ${N("tz",240,230,300,"",{s:MU,fs:12.5,ht:30,tid:"tzt"})}${LAB("t")}`,
 steps:[
 {c:"Topical steroid แบ่งความแรง · <b>ขี้ผึ้งแรงกว่าครีม</b> · วัดด้วย <b>FTU</b> (1 FTU ≈ 2 ฝ่ามือ)",run:A=>{SAY(A,"t","เลือกตามตำแหน่ง","");}},
 {c:"ลองเอง: เลือกตำแหน่งผื่น",run:A=>{SAY(A,"t","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"ตำแหน่ง",o:["หน้า เปลือกตา","ซอกพับ ผื่นผ้าอ้อม","แขน ลำตัว","ฝ่ามือ ฝ่าเท้า ผื่นหนา"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const lv=[0,0,2,3][v];for(let i=0;i<4;i++)svg.querySelector("#tl"+i).setAttribute("fill",i===lv?"#1D4A3A":"#13294A");
   tx(svg,"#tzt",["Hydrocortisone ≤ 1–2 สัปดาห์","Hydrocortisone ระยะสั้น","Betamethasone valerate","Clobetasol ≤ 50 g/สัปดาห์"][v]);tx(svg,"#tn",["ผิวบาง ดูดซึมมาก","ผิวชื้น ปิดทับตามธรรมชาติ","ผิวปกติ","ผิวหนามาก"][v]);tx(svg,"#td","");
   return ["หน้าและตา: <b>อ่อน</b>เท่านั้น","ซอกพับ: <b>อ่อน</b> (ดูดซึมมากเหมือนปิดทับ)","แขนลำตัว: <b>แรง</b> ≤ 2–4 สัปดาห์","ฝ่ามือฝ่าเท้า: <b>แรงมาก</b> · ห้ามหน้า ขาหนีบ เด็ก < 12"][v];}}},

{tp:"loc",t:"ยามในลำไส้กับด่านตับ",
 svg:`${N("l1",80,80,120,"Budesonide",{s:BL,fs:12,ht:28})}${T(80,114,"ileum/colon",{fs:11,c:MU})}${AR("la1",142,80,186,80)}${N("l2",240,80,100,"ตับ",{s:OR,fs:12,ht:28,tid:"l2t"})}${T(240,114,"CYP3A4",{fs:11,c:OR})}${AR("la2",292,80,336,80)}${N("l3",400,80,120,"ทั้งร่างกาย",{s:PK,fs:12,ht:28})}
 ${T(40,166,"steroid ที่ไปถึงทั้งร่างกาย",{fs:11.5,c:MU,a:"start"})}<rect x="40" y="176" width="400" height="20" rx="10" fill="rgba(255,255,255,.08)"/><rect id="lb" x="40" y="176" width="40" height="20" rx="10" fill="${GR}"/>${LAB("l")}`,
 steps:[
 {c:"Budesonide กินถูกปล่อยที่ ileum/colon ทำงานเฉพาะที่ แล้ว<b>ตับทำลาย ~90%</b>",run:A=>{A.pulse("#l2");SAY(A,"l","ด่านตับ","Crohn's 9 mg/วัน");}},
 {c:"ลองเอง: เลือกสถานการณ์ (แบบจำลอง)",run:A=>{SAY(A,"l","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"สถานการณ์",o:["ตับปกติ","ตับแข็งรุนแรง","+ ritonavir"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const p=[10,60,70][v];bar(svg,"lb",p,100,400);svg.querySelector("#lb").setAttribute("fill",v?RED:GR);tx(svg,"#l2t",["ตับ","ตับแข็ง","CYP3A4 ↓"][v]);
   tx(svg,"#ln",`ถึงทั้งร่างกาย ~${p}%`);tx(svg,"#ld",v?"เสี่ยง Cushing's":"ผลทั้งร่างกายน้อย");
   return ["ตับปกติ: first-pass ปกป้อง","<b>ตับแข็ง</b>: ด่านพัง ยาเข้าระบบมาก","<b>Ritonavir</b>: CYP3A4 ถูกปิด → Cushing's"][v];}}},

{tp:"inh",t:"พลร่มที่เปิดร่มเมื่อถึงปอด",
 svg:`${N("i1",80,90,110,"ปาก",{s:Y,fs:12,ht:30})}${AR("ia",137,90,186,90)}${N("i2",240,90,100,"หลอดลม",{s:BL,fs:12,ht:30})}${AR("ib",292,90,336,90)}${N("i3",400,90,100,"ปอด",{s:GR,fs:12,ht:30})}
 ${T(40,166,"เชื้อราในปาก",{fs:11.5,c:MU,a:"start"})}<rect x="40" y="176" width="400" height="20" rx="10" fill="rgba(255,255,255,.08)"/><rect id="ib2" x="40" y="176" width="200" height="20" rx="10" fill="${OR}"/>
 ${T(80,130,"",{id:"it",fs:11.5,c:"#fff"})}${LAB("h")}`,
 steps:[
 {c:"ยาสูดส่วนหนึ่ง<b>ค้างในปาก</b> → เชื้อรา เสียงแหบ · บ้วนปากหลังพ่น",run:A=>{SAY(A,"h","ยาค้างในปาก","");}},
 {c:"ลองเอง: เลือก ICS (แบบจำลอง)",run:A=>{SAY(A,"h","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"ICS",o:["Fluticasone","Beclomethasone","Ciclesonide"],v:2,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;bar(svg,"ib2",[60,55,15][v],100,400);tx(svg,"#it",["ออกฤทธิ์ในปาก","prodrug","ยังไม่ออกฤทธิ์"][v]);
   tx(svg,"#hn",["F ~1% · + ritonavir → Cushing's","→ 17-BMP · เลือกเมื่อใช้ ritonavir","esterase ในปอดกระตุ้น"][v]);tx(svg,"#hd","");
   return ["<b>Fluticasone</b>: แรง ดูดซึมน้อย แต่ห้ามคู่ ritonavir","<b>Beclomethasone</b>: ปลอดภัยกว่าเมื่อใช้ ritonavir","<b>Ciclesonide</b>: เชื้อราในปากน้อยที่สุด วันละครั้ง"][v];}}},

{tp:"mr",t:"พนักงานแลกเหรียญ",
 svg:`<rect x="40" y="50" width="400" height="120" rx="20" fill="#13294A" stroke="${PU}" stroke-width="2"/>${T(56,72,"ท่อรวมไต",{fs:11.5,c:MU,a:"start"})}
 ${N("m1",240,92,150,"MR",{s:PU,fs:12.5,ht:28,tid:"m1t"})}${P("mpn","M80 140 H400")}${P("mpk","M400 120 H80")}${T(70,144,"Na⁺",{fs:12,c:Y,a:"end"})}${T(410,124,"K⁺",{fs:12,c:GR,a:"start"})}
 ${N("m2",240,214,300,"",{s:MU,fs:12.5,ht:30,tid:"m2t"})}${LAB("m")}`,
 steps:[
 {c:"Aldosterone จับ <b>MR</b> → ดูด Na⁺ น้ำกลับ ขับ K⁺",run:A=>{A.flow("mpn",{n:3,col:Y,r:5,ms:1800,loop:true});A.flow("mpk",{n:3,col:GR,r:5,ms:1800,loop:true});SAY(A,"m","แลก Na⁺ กับ K⁺","");}},
 {c:"ลองเอง: เลือกยา",run:A=>{SAY(A,"m","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"ยา",o:["Fludrocortisone","Spironolactone"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;tx(svg,"#m1t",v?"MR ถูกปิด":"MR ทำงานแรง");tx(svg,"#m2t",v?"Na⁺ ออก · K⁺ สูง":"เก็บ Na⁺ · K⁺ ต่ำ · ความดันขึ้น");svg.querySelector("#m2 rect").setAttribute("stroke",v?OR:BL);
   tx(svg,"#mn",v?"Conn's · ขนดก · HFrEF":"Addison's · ความดันตกเมื่อลุก");tx(svg,"#md","");
   return v?"<b>Spironolactone</b>: steroid ที่ปิด MR · ระวัง K⁺ สูง เต้านมโต":"<b>Fludrocortisone</b>: เก็บ Na⁺ ~125 เท่า cortisol · ระวังความดันสูง K⁺ ต่ำ";}}},

{tp:"anti",t:"อุดรูกุญแจกับรื้อโรงงาน",
 svg:`${N("n1",120,50,170,"Mifepristone",{s:PK,fs:12,ht:28})}${AR("na1",120,66,120,98)}${N("n2",120,116,170,"Progesterone receptor",{s:PU,fs:11,ht:28})}${X("nx",206,102,10)}${N("n3",120,186,190,"+ misoprostol 24–48 h",{s:OR,fs:11.5,ht:28,h:1})}
 ${N("n4",360,50,160,"Mitotane",{s:Y,fs:12,ht:28})}${AR("na2",360,66,360,98)}<ellipse id="nd" cx="360" cy="124" rx="70" ry="26" fill="${PK}" opacity=".8"/>${T(360,128,"adrenal cortex",{fs:11,c:"#fff"})}${N("n5",360,186,190,"+ hydrocortisone",{s:GR,fs:11.5,ht:28,h:1})}${LAB("o")}`,
 steps:[
 {c:"<b>Mifepristone</b> ปิด progesterone receptor → ครรภ์คงอยู่ไม่ได้ ปากมดลูกนุ่ม",run:A=>{A.on("#nx",400);SAY(A,"o","อุดรูกุญแจ","แยกครรภ์นอกมดลูกก่อน");}},
 {c:"ตามด้วย <b>misoprostol</b> ใน 24–48 h ให้มดลูกบีบ",run:A=>{A.on("#n3",400);SAY(A,"o","สองขั้นตอน","ADR เลือดออกมาก");}},
 {c:"<b>Mitotane</b> ทำลายเซลล์ adrenal cortex → ต้องให้ <b>hydrocortisone ทดแทน</b> (ขนาดสูง)",run:A=>{A.sc("#nd",0.4,0.5,360,124,900);A.on("#n5",400);SAY(A,"o","รื้อโรงงาน","ห้ามร่วม spironolactone");}}]},

{tp:"name",t:"ต่อจิ๊กซอว์ชื่อสเตียรอยด์",
 svg:`${[0,1,2].map(i=>`<g id="m${i}"><rect x="${30+i*142}" y="52" width="136" height="54" rx="12" fill="#13294A" stroke="${[BL,Y,GR][i]}" stroke-width="3"/><text id="mp${i}" x="${98+i*142}" y="86" font-size="20" font-weight="700" fill="${[BL,Y,GR][i]}" text-anchor="middle">${["dexa","meth","asone"][i]}</text></g><g id="me${i}" style="opacity:0">${AR("ma"+i,98+i*142,112,98+i*142,134,{c:[BL,Y,GR][i]})}<text id="mt${i}" x="${98+i*142}" y="152" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">${["9α-fluoro · 16α","methyl","corticosteroid"][i]}</text></g>`).join("")}
 <g id="mr" style="opacity:0"><rect x="40" y="176" width="400" height="56" rx="14" fill="#0B1626" stroke="${OR}" stroke-width="2"/><text id="mr1" x="240" y="200" font-size="13.5" font-weight="700" fill="${OR}" text-anchor="middle">fluoro + methyl</text><text id="mr2" x="240" y="221" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">แรงขึ้น 25–30 เท่า · ไม่เก็บ Na⁺</text></g>
 ${T(240,34,"Dexamethasone",{id:"mh",fs:17,fw:700})}${LAB("n")}`,
 steps:[
 {c:"แยกชื่อเป็นชิ้น: <b>dexa · meth · asone</b>",run:A=>{A.pulse("#m0");SAY(A,"n","ขั้นที่ 1 · แยกชิ้น","");}},
 {c:"แปลแต่ละชิ้นเป็น<b>การดัดแปลงโครงสร้าง</b>",run:A=>{A.on("#me0").later(350,A=>A.on("#me1")).later(700,A=>A.on("#me2"));SAY(A,"n","ขั้นที่ 2 · แปลความหมาย","");}},
 {c:"จากโครงสร้าง เดา<b>ความแรงและการเก็บ Na⁺</b>",run:A=>{A.on("#mr",700);SAY(A,"n","ขั้นที่ 3 · เดาผล","");}},
 {c:"ลองเอง: เลือกยาตัวอื่น เดาก่อนอ่านเฉลย",run:A=>{SAY(A,"n","ลองเดาก่อน","");}}],
 ctl:{k:"pick",l:"เลือกชื่อยา",o:["Dexamethasone","Prednisolone","Fludrocortisone","Ciclesonide","Mifepristone"],v:0,go:3,
  set:(svg,v,live,cur)=>{const D=[["Dexamethasone",["dexa","meth","asone"],["9α-fluoro · 16α","methyl","corticosteroid"],"fluoro + methyl","แรงขึ้น 25–30 เท่า · ไม่เก็บ Na⁺","fluoro = แรง · methyl = Na⁺ น้อย"],
   ["Prednisolone",["pred","nis","olone"],["pregna-1,4-diene","ตัวเชื่อม","11-hydroxy steroid"],"เพิ่มพันธะคู่ C1–C2","แรง 4 เท่า · ไม่ต้องผ่านตับ","-olone = รูปออกฤทธิ์"],
   ["Fludrocortisone",["fludro","corti","sone"],["9α-fluoro","cortisol","steroid"],"fluoro ที่ C9","เก็บ Na⁺ ~125 เท่า","fludro = mineralocorticoid แรง"],
   ["Ciclesonide",["cicle","so","nide"],["cyclohexyl","ตัวเชื่อม","acetal prodrug"],"ester ที่ต้องถูกตัด","ออกฤทธิ์ในปอด · เชื้อราในปากน้อย","-sonide = ICS"],
   ["Mifepristone",["mife","pri","stone"],["ชื่อเฉพาะ","progesterone","steroid"],"dimethylaminophenyl ที่ C11","ปิด PR และ GR","-pristone = antagonist"]][cur===3?v:0];
   tx(svg,"#mh",D[0]);[0,1,2].forEach(i=>{tx(svg,"#mp"+i,D[1][i]);tx(svg,"#mt"+i,D[2][i]);});tx(svg,"#mr1",D[3]);tx(svg,"#mr2",D[4]);return cur===3?`<b>${D[0]}</b>: ${D[5]}`:END;}}}
];
})();
