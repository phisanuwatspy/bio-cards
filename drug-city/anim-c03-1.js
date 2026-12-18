/* ▶ Animations in Explore · DRUG CITY 03 Psychiatry · ANS.c03 (see anim-kit-2.js) */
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

ANS.c03=[
{tp:"syn",t:"ยาแต่ละตัวไปยุ่งตรงไหนของ synapse",
 svg:`<path d="M90 20 H390 V70 Q390 96 360 96 H120 Q90 96 90 70Z" fill="#13294A" stroke="${BL}" stroke-width="2"/>${T(240,44,"ปลายประสาทต้นทาง",{fs:12,c:MU})}
 <path d="M90 236 V206 Q90 186 120 186 H360 Q390 186 390 206 V236Z" fill="#13294A" stroke="${PU}" stroke-width="2"/>${T(240,226,"เซลล์ปลายทาง",{fs:12,c:MU})}
 ${[150,240,330].map(x=>`<rect x="${x-14}" y="180" width="28" height="12" rx="5" fill="${PU}"/>`).join("")}
 ${N("sert",150,98,58,"SERT",{s:Y,fs:11,ht:22})}${N("net",240,98,58,"NET",{s:OR,fs:11,ht:22})}${N("dat",330,98,58,"DAT",{s:GR,fs:11,ht:22})}${N("a2",418,62,48,"α₂",{s:PK,fs:12,ht:22})}
 ${P("pd","M200 100 Q200 150 160 178")}${P("pu","M180 176 Q172 140 156 112")}
 ${X("x1",176,98,10)}${X("x2",266,98,10)}${X("x3",356,98,10)}${X("x4",440,62,10)}${LAB("s")}`,
 steps:[
 {c:"ปลายประสาทปล่อย <b>5-HT, NE, DA</b> ลง synapse ไปจับ receptor ของเซลล์ปลายทาง",run:A=>{A.flow("pd",{n:5,col:Y,r:5,ms:1800,loop:true});SAY(A,"s","ปล่อยสารสื่อประสาท","5-HT · NE · DA");}},
 {c:"แล้ว <b>transporter</b> ดูดกลับ: <b>SERT</b> (5-HT) · <b>NET</b> (NE) · <b>DAT</b> (DA) · ส่วน <b>α₂</b> คือเบรกของปลายประสาท",run:A=>{A.flow("pu",{n:4,col:Y,r:5,ms:1800,loop:true});A.pulse("#sert").pulse("#a2");SAY(A,"s","ดูดกลับและเบรก","คนเก็บบอลกลับ 3 คน · เบรก 1 ตัว");}},
 {c:"ลองเอง: เลือกยา แล้วดูว่าปิดอะไร",run:A=>{SAY(A,"s","เลือกยาด้านล่าง","");}}],
 ctl:{k:"pick",l:"เลือกยา",o:["SSRI","SNRI","Bupropion","Mirtazapine","TCA"],v:0,go:2,
  set:(svg,v,live,cur)=>{if(cur!==2)return END;const B=[[1],[1,2],[2,3],[4],[1,2]][v];[1,2,3,4].forEach(i=>op(svg,"#x"+i,B.includes(i)?1:0));
   tx(svg,"#sn",["ปิด SERT","ปิด SERT + NET","ปิด NET + DAT","ปิดเบรก α₂","ปิด SERT + NET + อีกหลาย receptor"][v]);tx(svg,"#sd",["5-HT ค้างนานขึ้น","5-HT และ NE ค้าง","NE และ DA ค้าง · ไม่แตะ 5-HT","ปล่อย NE และ 5-HT มากขึ้น","ได้ผลแต่ผลข้างเคียงมาก"][v]);
   return ["<b>SSRI</b> ปิด SERT อย่างเดียว · fluoxetine sertraline escitalopram","<b>SNRI</b> ปิด SERT + NET · ช่วยปวดเส้นประสาทด้วย","<b>Bupropion</b> ปิด NET + DAT · ไม่มี sexual dysfunction","<b>Mirtazapine</b> ไม่ปิด transporter แต่ถอดเบรก α₂","<b>TCA</b> ปิด SERT + NET และ M, H₁, α₁, Na⁺ channel"][v];}}},

{tp:"ssri",t:"ทำไมต้องรอ 2–6 สัปดาห์",
 svg:`<line x1="56" y1="228" x2="452" y2="228" stroke="${MU}" stroke-width="2"/><line x1="56" y1="40" x2="56" y2="228" stroke="${MU}" stroke-width="2"/>${[0,2,4,6,8].map(w=>T(56+w*49.5,246,w+" wk",{fs:11,c:MU})).join("")}
 <path id="l1" d="M56 200 L70 90 L452 86" fill="none" stroke="${Y}" stroke-width="4" style="opacity:0"/>${T(446,76,"5-HT",{fs:12,c:Y,id:"t1",a:"end",h:1})}
 <path id="l2" d="M56 210 Q90 70 140 120 T260 200 L452 210" fill="none" stroke="${PK}" stroke-width="4" style="opacity:0"/>${T(150,100,"ผลข้างเคียง",{fs:12,c:PK,id:"t2",h:1})}
 <path id="l3" d="M56 214 L150 212 Q250 200 300 120 T452 66" fill="none" stroke="${GR}" stroke-width="4" style="opacity:0"/>${T(446,56,"อารมณ์",{fs:12,c:GR,id:"t3",a:"end",h:1})}
 <line id="wk" x1="56" y1="40" x2="56" y2="228" stroke="#fff" stroke-width="2" stroke-dasharray="5 4" style="opacity:0"/>${LAB("w")}`,
 steps:[
 {c:"วันแรกที่กิน SSRI: <b>5-HT ใน synapse สูงขึ้นทันที</b>",run:A=>{A.on("#l1",600).on("#t1");SAY(A,"w","5-HT ขึ้นทันที","แต่อารมณ์ยังไม่ดีขึ้น");}},
 {c:"สัปดาห์ 1–2: <b>ผลข้างเคียงมาก่อน</b> คลื่นไส้ นอนไม่หลับ กระวนกระวาย · วัยรุ่นอาจคิดฆ่าตัวตายเพิ่ม",run:A=>{A.on("#l2",600).on("#t2");SAY(A,"w","ผลข้างเคียงมาก่อน","นัดติดตาม 1–2 สัปดาห์");}},
 {c:"สัปดาห์ 2–6: <b>5-HT1A autoreceptor desensitize</b> · BDNF เพิ่ม → <b>อารมณ์ดีขึ้น</b>",run:A=>{A.on("#l3",600).on("#t3");SAY(A,"w","อารมณ์ดีขึ้นทีหลัง","receptor ต้องเวลาปรับตัว");}},
 {c:"ลองเอง: ลากสัปดาห์ แล้วอ่านว่าผู้ป่วยรู้สึกอย่างไร (แบบจำลอง)",run:A=>{A.on("#wk");SAY(A,"w","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"สัปดาห์ที่",min:0,max:8,step:1,v:1,go:3,
  set:(svg,v,live,cur)=>{if(cur!==3)return END;const x=56+v*49.5;const l=svg.querySelector("#wk");l.setAttribute("x1",x);l.setAttribute("x2",x);
   tx(svg,"#wn",`สัปดาห์ที่ ${v}`);tx(svg,"#wd",v<2?"ผลข้างเคียงเด่น":v<6?"เริ่มดีขึ้น":"ได้ผลเต็มที่");
   return v<1?"เพิ่งเริ่มยา · บอกผู้ป่วยว่ายายังไม่ได้ผลทันที":v<2?"คลื่นไส้ นอนไม่หลับ · <b>อย่าหยุดยาเอง</b>":v<4?"ผลข้างเคียงลดลง อารมณ์เริ่มดีขึ้น":v<6?"อารมณ์ดีขึ้นชัด · ถ้าไม่ดีขึ้นเลยพิจารณาปรับยา":"ได้ผลเต็มที่ · ใช้ต่อ <b>≥ 6 เดือน</b>หลังหาย";}}},

{tp:"ssrid",t:"SSRI 5 ตัว นิสัยต่างกัน",
 svg:`${T(240,40,"Fluoxetine",{id:"dh",fs:18,fw:700,c:Y})}
 ${["t½","CYP","เด่น","ระวัง"].map((l,i)=>`${T(70,86+i*44,l,{fs:12.5,c:MU,a:"end"})}<rect x="82" y="${68+i*44}" width="372" height="28" rx="10" fill="rgba(255,255,255,.06)"/>`).join("")}
 <rect id="db" x="82" y="68" width="40" height="28" rx="10" fill="${OR}"/>${T(96,87,"",{id:"d0",fs:12.5,a:"start"})}
 ${T(96,131,"",{id:"d1",fs:12.5,a:"start"})}${T(96,175,"",{id:"d2",fs:12.5,a:"start"})}${T(96,219,"",{id:"d3",fs:12.5,a:"start",c:PK})}${LAB("d")}`,
 steps:[
 {c:"SSRI ทุกตัว<b>ปิด SERT</b> เหมือนกัน · ต่างกันที่ <b>t½ · CYP · หัวใจ · การตั้งครรภ์</b>",run:A=>{SAY(A,"d","พี่น้อง 5 คน","เลือกด้านล่างเพื่อดูนิสัย");}},
 {c:"ลองเอง: เลือก SSRI แล้วอ่านการ์ด",run:A=>{SAY(A,"d","เลือกยาด้านล่าง","");}}],
 ctl:{k:"pick",l:"เลือกยา",o:["Fluoxetine","Sertraline","Paroxetine","Escitalopram","Fluvoxamine"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const D=[["Fluoxetine",360,"1–4 วัน (+ metabolite 7–15 วัน)","2D6 แรง","ไม่มีอาการถอนยา · bulimia","เว้น MAOI 5 สัปดาห์ · tamoxifen"],
   ["Sertraline",120,"~26 h","2D6 อ่อน","หลัง MI · ให้นมบุตร","ท้องเสีย"],["Paroxetine",100,"~21 h","2D6 แรง","anticholinergic","ห้ามตั้งครรภ์ · ถอนยาแรงสุด"],
   ["Escitalopram",130,"27–32 h","อ่อน","selective สุด · ยาตีกันน้อย","QT ยาว · ผู้สูงอายุ ≤ 10 mg"],["Fluvoxamine",80,"~15 h","1A2 + 2C19 แรง","OCD","theophylline · clozapine · caffeine"]][v];
   tx(svg,"#dh",D[0]);svg.querySelector("#db").setAttribute("width",D[1]);tx(svg,"#d0",D[2]);tx(svg,"#d1",D[3]);tx(svg,"#d2",D[4]);tx(svg,"#d3",D[5]);tx(svg,"#dn","");tx(svg,"#dd","แถบ t½ เทียบคร่าว ๆ");
   return ["<b>Fluoxetine</b>: อยู่นานที่สุด หยุดแล้วไม่ถอนยา แต่เปลี่ยนเป็น MAOI ต้องรอ 5 สัปดาห์","<b>Sertraline</b>: ตัวเลือกปลอดภัย หลัง MI และให้นมบุตร","<b>Paroxetine</b>: ติดคนที่สุด ต้องลดยาช้า ๆ และห้ามในครรภ์","<b>Escitalopram</b>: เรียบร้อย ยาตีกันน้อย แต่ดู QT","<b>Fluvoxamine</b>: ยา OCD ที่ไปยุ่งกับ CYP1A2"][v];}}},

{tp:"sns",t:"เปิดก๊อกสองตัวลงอ่างเดียว",
 svg:`<g id="fa">${N("fan",150,40,96,"SSRI",{s:Y,fs:12,ht:24})}<path d="M150 52 V96" stroke="${Y}" stroke-width="6"/></g>
 <g id="fb" style="opacity:0">${N("fbn",290,40,104,"Tramadol",{s:OR,fs:12,ht:24})}<path d="M290 52 V96" stroke="${OR}" stroke-width="6"/></g>
 <rect x="110" y="100" width="220" height="130" rx="12" fill="none" stroke="${MU}" stroke-width="3"/><rect id="wt" x="113" y="180" width="214" height="47" rx="8" fill="${BL}" opacity=".55"/>
 <line x1="110" y1="140" x2="330" y2="140" stroke="${RED}" stroke-width="2" stroke-dasharray="6 5"/>${T(326,134,"ล้น",{fs:11,c:RED,a:"end"})}
 ${N("z1",410,120,96,"สับสน",{s:MU,fs:12,ht:26})}${N("z2",410,164,96,"Clonus",{s:MU,fs:12,ht:26})}${N("z3",410,208,96,"ไข้ เหงื่อ",{s:MU,fs:12,ht:26})}${LAB("z")}`,
 steps:[
 {c:"SSRI ตัวเดียว: 5-HT ใน synapse สูงขึ้นในระดับที่ใช้รักษา",run:A=>{A.pulse("#fa");SAY(A,"z","ก๊อกเดียว","ระดับพอดี");}},
 {c:"ลองเอง: เติมยาตัวที่สอง แล้วดูว่าน้ำล้นไหม",run:A=>{A.on("#fb");SAY(A,"z","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"ยาตัวที่สอง",o:["ไม่มี","Paracetamol","Tramadol","Linezolid","MAOI"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const lv=[0,0,2,2,3][v];op(svg,"#fb",v?1:0);tx(svg,"#fbn text",["","Paracetamol","Tramadol","Linezolid","MAOI"][v]);
   const h=[47,47,100,100,124][v];const w=svg.querySelector("#wt");w.setAttribute("y",227-h);w.setAttribute("height",h);w.setAttribute("fill",lv>=2?RED:BL);
   [1,2,3].forEach(i=>svg.querySelector("#z"+i+" rect").setAttribute("stroke",lv>=i?RED:MU));
   tx(svg,"#zn",lv>=2?"Serotonin syndrome":"ระดับปลอดภัย");tx(svg,"#zd",lv>=2?"หยุดยา · benzodiazepine · cyproheptadine":"");
   return ["SSRI ตัวเดียว ไม่ล้น","<b>Paracetamol</b> ไม่เพิ่ม 5-HT · ใช้ร่วมได้","<b>Tramadol</b> ยับยั้งการเก็บกลับ 5-HT ด้วย → เสี่ยง","<b>Linezolid</b> เป็น MAOI อ่อน → เสี่ยง","<b>MAOI</b> หยุดการทำลาย 5-HT → อันตรายที่สุด · ห้ามใช้ร่วม"][v];}}},

{tp:"snri",t:"Venlafaxine: ขนาดยิ่งสูง ยิ่งได้ NET",
 svg:`${T(60,74,"SERT",{fs:13,c:Y,a:"end"})}<rect x="72" y="58" width="300" height="24" rx="12" fill="rgba(255,255,255,.08)"/><rect id="vb1" x="72" y="58" width="0" height="24" rx="12" fill="${Y}"/>${T(384,75,"",{id:"vp1",fs:13,a:"start"})}
 ${T(60,124,"NET",{fs:13,c:OR,a:"end"})}<rect x="72" y="108" width="300" height="24" rx="12" fill="rgba(255,255,255,.08)"/><rect id="vb2" x="72" y="108" width="0" height="24" rx="12" fill="${OR}"/>${T(384,125,"",{id:"vp2",fs:13,a:"start"})}
 ${N("vbp",160,196,170,"ความดัน: ปกติ",{s:GR,fs:12.5,ht:30})}${N("vpn",350,196,170,"ปวดเส้นประสาท",{s:MU,fs:12.5,ht:30})}${LAB("v")}`,
 steps:[
 {c:"<b>Venlafaxine</b> ขนาดต่ำปิด <b>SERT</b> เกือบอย่างเดียว เหมือน SSRI",run:A=>{SAY(A,"v","ขนาดต่ำ = SSRI","ลากแถบในขั้นถัดไป");}},
 {c:"ลองเอง: เพิ่มขนาดยา แล้วดู SERT กับ NET (แบบจำลองคร่าว ๆ)",run:A=>{SAY(A,"v","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"ขนาดต่อวัน (mg)",min:37.5,max:225,step:37.5,v:75,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const s=Math.round(100*v/(v+15)),n=Math.round(100*v*v/(v*v+150*150));
   svg.querySelector("#vb1").setAttribute("width",3*s);svg.querySelector("#vb2").setAttribute("width",3*n);tx(svg,"#vp1",s+"%");tx(svg,"#vp2",n+"%");
   const hi=n>=45;svg.querySelector("#vbp rect").setAttribute("stroke",hi?RED:GR);tx(svg,"#vbp text",hi?"ความดัน: เริ่มขึ้น":"ความดัน: ปกติ");svg.querySelector("#vpn rect").setAttribute("stroke",n>=30?GR:MU);
   tx(svg,"#vn",`${v} mg/วัน`);tx(svg,"#vd","ตัวเลขเป็นแบบจำลองให้เห็นทิศทาง");
   return v<=75?"ขนาดต่ำ: ทำตัวเหมือน SSRI":v<150?"NET เริ่มถูกปิด":"<b>> 150 mg</b>: ปิด NET ชัด → ช่วยปวดเส้นประสาท แต่<b>ต้องตรวจความดัน</b>";}}},

{tp:"atyp",t:"ยาสามตัวที่ไม่ใช่ SSRI",
 svg:`${N("tn",64,70,76,"NET",{s:OR,fs:12,ht:26})}${N("td",152,70,76,"DAT",{s:GR,fs:12,ht:26})}${N("ta",240,70,76,"α₂",{s:PK,fs:12,ht:26})}${N("th",328,70,76,"H₁",{s:BL,fs:12,ht:26})}${N("tm",416,70,76,"μ-opioid",{s:PU,fs:11.5,ht:26})}
 ${X("y1",96,56,9)}${X("y2",184,56,9)}${X("y3",272,56,9)}${X("y4",360,56,9)}${X("y5",452,56,9)}
 ${C("c1","bupropion",240,240,.6)}${C("c2","mirtazapine",240,240,.6,1)}${C("c3","naltrexone",240,240,.6,1)}${LAB("a")}`,
 steps:[
 {c:"ยาสามตัวนี้ยิงเป้าที่ SSRI ไม่แตะ: <b>NET, DAT, α₂, H₁, μ-opioid</b>",run:A=>{SAY(A,"a","เป้าที่ต่างจาก SSRI","");}},
 {c:"ลองเอง: เลือกยา แล้วดูว่าปิดอะไร",run:A=>{SAY(A,"a","เลือกยาด้านล่าง","");}}],
 ctl:{k:"pick",l:"เลือกยา",o:["Bupropion","Mirtazapine","Naltrexone"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const B=[[1,2],[3,4],[5]][v];[1,2,3,4,5].forEach(i=>op(svg,"#y"+i,B.includes(i)?1:0));[1,2,3].forEach(i=>op(svg,"#c"+i,i===v+1?1:0));
   tx(svg,"#an",["ปิด NET + DAT","ปิด α₂ + H₁","ปิด μ-opioid"][v]);tx(svg,"#ad",["ไม่มี sexual dysfunction · เลิกบุหรี่","ง่วง หิว · ซึมเศร้าที่นอนไม่หลับ","สุราไม่ให้รางวัล"][v]);
   return ["<b>Bupropion</b>: เติม NE และ DA · ห้ามในโรคลมชักและ bulimia","<b>Mirtazapine</b>: ถอดเบรก α₂ · ปิด H₁ ทำให้ง่วงและอยากอาหาร · ขนาดต่ำง่วงกว่า","<b>Naltrexone</b>: ปิด μ · ต้องปลอด opioid 7–10 วันก่อนเริ่ม"][v];}}},

{tp:"da",t:"Dopamine 4 สาย ปิด D₂ ทุกสาย",
 svg:`${["Mesolimbic","Mesocortical","Nigrostriatal","Tuberoinfundib."].map((l,i)=>`${T(18,62+i*50,l,{fs:12,a:"start",c:[Y,BL,OR,PK][i]})}<line x1="140" y1="${58+i*50}" x2="320" y2="${58+i*50}" stroke="${[Y,BL,OR,PK][i]}" stroke-width="4" opacity=".6"/>${P("dp"+i,`M140 ${58+i*50} H320`)}`).join("")}
 ${[0,1,2,3].map(i=>`${X("dx"+i,330,58+i*50,11)}${T(350,62+i*50,["reward","ความคิด","การเคลื่อนไหว","กด prolactin"][i],{fs:12,a:"start",id:"de"+i})}`).join("")}${LAB("p")}`,
 steps:[
 {c:"Dopamine วิ่ง <b>4 เส้นทาง</b> แต่ละสายทำหน้าที่ต่างกัน",run:A=>{[0,1,2,3].forEach(i=>A.flow("dp"+i,{n:3,col:"#fff",r:4,ms:1600,loop:true}));SAY(A,"p","รถไฟ 4 สาย","psychosis = สาย mesolimbic วิ่งเยอะเกิน");}},
 {c:"ลองเอง: เลือกยา แล้วดูผลที่แต่ละสาย",run:A=>{SAY(A,"p","เลือกยาด้านล่าง","");}}],
 ctl:{k:"pick",l:"เลือกยา",o:["ไม่มียา","Haloperidol","Quetiapine","Aripiprazole"],v:1,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const E=[["reward","ความคิด","การเคลื่อนไหว","กด prolactin"],["หลงผิดลด ✓","เฉยชาแย่ลง","EPS มาก","prolactin ↑"],["หลงผิดลด ✓","ค่อนข้างคงที่","EPS น้อยสุด","prolactin ปกติ"],["หลงผิดลด ✓","อาจดีขึ้น","akathisia","prolactin ต่ำ"]][v];
   const Xs=[[0,0,0,0],[1,1,1,1],[1,0,0,0],[1,0,1,0]][v];[0,1,2,3].forEach(i=>{op(svg,"#dx"+i,Xs[i]);tx(svg,"#de"+i,E[i]);});
   tx(svg,"#pn",["Dopamine ปกติ","ปิด D₂ ทุกสาย","ปิด D₂ หลวม หลุดเร็ว","Partial agonist"][v]);tx(svg,"#pd",v?"ผลรักษามาจากสาย mesolimbic":"");
   return ["ไม่มียา: สาย mesolimbic วิ่งเยอะเกินจึงหลงผิด","<b>Haloperidol</b>: ปิดแรงทุกสาย → ได้ผลแต่ EPS และ prolactin สูง","<b>Quetiapine</b>: ปิดหลวม หลุดเร็ว → EPS น้อยสุด","<b>Aripiprazole</b>: partial agonist → prolactin ต่ำ แต่ akathisia เด่น"][v];}}},

{tp:"sga",t:"Antipsychotic 5 ตัว จุดอ่อนต่างกัน",
 svg:`${["EPS","Prolactin","Metabolic","ง่วง"].map((l,i)=>`${T(96,72+i*46,l,{fs:13,a:"end",c:MU})}<rect x="108" y="${55+i*46}" width="300" height="24" rx="12" fill="rgba(255,255,255,.08)"/><rect id="gb${i}" x="108" y="${55+i*46}" width="0" height="24" rx="12" fill="${[OR,PK,Y,BL][i]}"/>`).join("")}
 ${T(240,34,"",{id:"gh",fs:17,fw:700,c:Y})}${LAB("g")}`,
 steps:[
 {c:"Antipsychotic ทุกตัวปิด D₂ · ที่ต่างคือ<b>ผลข้างเคียง 4 ด้าน</b>",run:A=>{SAY(A,"g","เทียบ 4 ด้าน","เลือกยาด้านล่าง");}},
 {c:"ลองเอง: เลือกยา แล้วดูแถบ (เทียบคร่าว ๆ)",run:A=>{SAY(A,"g","เลือกยาด้านล่าง","");}}],
 ctl:{k:"pick",l:"เลือกยา",o:["Haloperidol","Olanzapine","Risperidone","Quetiapine","Aripiprazole"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const R=[[3,3,1,1],[1,1,3,3],[2,3,2,1],[.4,.4,2,3],[1,.3,.5,.5]][v];R.forEach((r,i)=>svg.querySelector("#gb"+i).setAttribute("width",Math.round(r*100)));
   tx(svg,"#gh",["Haloperidol","Olanzapine","Risperidone","Quetiapine","Aripiprazole"][v]);tx(svg,"#gn","");tx(svg,"#gd","ความยาวแถบเป็นการเปรียบเทียบคร่าว ๆ");
   return ["<b>Haloperidol</b>: EPS และ prolactin สูง · metabolic ต่ำ","<b>Olanzapine</b>: น้ำหนัก น้ำตาล ไขมัน และง่วงมากสุด","<b>Risperidone</b>: prolactin สูงสุดในรุ่น 2 · EPS เมื่อขนาดสูง","<b>Quetiapine</b>: EPS น้อยสุด · ง่วงมาก ความดันตก","<b>Aripiprazole</b>: เบาทุกด้าน แต่ akathisia (EPS แบบกระสับกระส่าย)"][v];}}},

{tp:"mood",t:"Lithium: ช่วงปลอดภัยแคบ",
 svg:`<rect x="40" y="96" width="400" height="34" rx="10" fill="#13294A"/>
 <rect x="40" y="96" width="89" height="34" rx="10" fill="${BL}" opacity=".45"/><rect x="129" y="96" width="89" height="34" fill="${GR}" opacity=".75"/><rect x="218" y="96" width="111" height="34" fill="${Y}" opacity=".6"/><rect x="329" y="96" width="111" height="34" rx="10" fill="${RED}" opacity=".7"/>
 ${[[0.2,40],[0.6,129],[1.0,218],[1.5,329],[2.0,440]].map(([v,x])=>T(x,150,v.toFixed(1),{fs:11.5,c:MU})).join("")}${T(173,88,"เป้า",{fs:12,c:GR})}${T(384,88,"พิษ",{fs:12,c:RED})}
 <path id="lp" d="M0 0 l-9 -16 h18z" fill="#fff" transform="translate(151,94)"/>
 <g id="lf" style="opacity:0">${N("f1",80,200,104,"ขาดน้ำ",{s:OR,fs:11.5,ht:24})}${N("f2",190,200,104,"Thiazide",{s:OR,fs:11.5,ht:24})}${N("f3",300,200,104,"ACEi/ARB",{s:OR,fs:11.5,ht:24})}${N("f4",410,200,104,"NSAID",{s:OR,fs:11.5,ht:24})}${T(240,236,"ทำให้ไตดูด Na⁺ และ Li⁺ กลับมากขึ้น → ระดับขึ้น",{fs:12,c:MU})}</g>${LAB("l")}`,
 steps:[
 {c:"ระดับเป้าของ lithium คือ <b>0.6–1.0 mmol/L</b> · เกิน 1.5 เริ่มเป็นพิษ",run:A=>{SAY(A,"l","ช่วงแคบมาก","เจาะ 12 h หลังยา");}},
 {c:"ไตจัดการ lithium <b>แบบ Na⁺</b> · อะไรที่ทำให้ไตเก็บ Na⁺ จะเก็บ Li⁺ ด้วย",run:A=>{A.on("#lf",600);SAY(A,"l","ฝาแฝดของเกลือ","");}},
 {c:"ลองเอง: ลากระดับ lithium แล้วอ่านอาการ",run:A=>{SAY(A,"l","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"ระดับ lithium (mmol/L)",min:0.2,max:2.0,step:0.1,v:0.7,go:2,
  set:(svg,v,live,cur)=>{if(cur!==2)return END;const x=40+(v-0.2)/1.8*400;svg.querySelector("#lp").setAttribute("transform",`translate(${x.toFixed(1)},94)`);
   tx(svg,"#ln",`${v.toFixed(1)} mmol/L`);tx(svg,"#ld",v<0.6?"ต่ำกว่าเป้า":v<=1.0?"อยู่ในเป้า":v<1.5?"เริ่มเป็นพิษ":"พิษรุนแรง");
   return v<0.6?"ต่ำกว่าเป้า: คุมอารมณ์ได้ไม่พอ":v<=1.0?"ในเป้า: อาจมีมือสั่นละเอียด ปัสสาวะบ่อย":v<1.5?"เริ่มพิษ: <b>สั่นหยาบ คลื่นไส้ ท้องเสีย เดินเซ</b> → หยุดยา เจาะระดับ":"พิษรุนแรง: <b>สับสน ชัก</b> → อาจต้องฟอกไต";}}},

{tp:"bzd",t:"Benzodiazepine เพิ่มความถี่การเปิดประตู Cl⁻",
 svg:`<rect x="40" y="70" width="400" height="40" fill="#2a3570"/>${T(52,64,"membrane",{fs:11,c:MU,a:"start"})}<rect x="226" y="62" width="28" height="56" rx="8" fill="#13294A" stroke="${GR}" stroke-width="3"/>
 ${N("bg",182,46,56,"GABA",{s:Y,fs:11,ht:22})}<g id="bz" style="opacity:0">${N("bzn",300,46,56,"BZD",{s:PK,fs:11,ht:22})}</g>${P("bc","M240 30 V150")}
 <line x1="40" y1="200" x2="440" y2="200" stroke="${MU}" stroke-width="2"/>${T(40,232,"เวลา →",{fs:11,c:MU,a:"start"})}${T(440,170,"การเปิดของ channel",{fs:11,c:MU,a:"end"})}
 <g id="bt">${[...Array(10)].map((_,i)=>`<rect class="bo" x="${56+i*38}" y="180" width="12" height="20" fill="${GR}" style="opacity:${i%4===0?1:0}"/>`).join("")}</g>${LAB("b")}`,
 steps:[
 {c:"<b>GABA</b> จับ GABA-A → ประตู Cl⁻ เปิดเป็นครั้งคราว → Cl⁻ ไหลเข้า neuron สงบลง",run:A=>{A.pulse("#bg").flow("bc",{n:3,col:GR,r:5,ms:1600,loop:true,lab:"Cl⁻"});SAY(A,"b","GABA เปิดประตู","Cl⁻ เข้า · hyperpolarize");}},
 {c:"ลองเอง: เลือกสถานการณ์ แล้วดูว่าประตูเปิดบ่อยแค่ไหน",run:A=>{SAY(A,"b","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"สถานการณ์",o:["GABA อย่างเดียว","GABA + BZD","BZD ไม่มี GABA","GABA + BZD + flumazenil"],v:1,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const f=[4,2,0,4][v];svg.querySelectorAll(".bo").forEach((e,i)=>e.style.opacity=f&&i%f===0?1:0);op(svg,"#bz",v>=1?1:0);op(svg,"#bg",v===2?.25:1);
   tx(svg,"#bzn text",v===3?"BZD ✕":"BZD");tx(svg,"#bn",["เปิดเป็นครั้งคราว","เปิดบ่อยขึ้น","ไม่เปิดเอง","กลับเป็นปกติ"][v]);tx(svg,"#bd",["","เพิ่มความถี่ ไม่ใช่ระยะเวลา","BZD ต้องมี GABA","flumazenil แย่งที่ BZD"][v]);
   return ["GABA อย่างเดียว: เปิดเป็นครั้งคราว","<b>+ BZD</b>: ประตูเปิด<b>บ่อยขึ้น</b> → คลายกังวล ง่วง ต้านชัก","BZD <b>เปิดประตูเองไม่ได้</b> ถ้าไม่มี GABA (ต่างจาก barbiturate ขนาดสูง)","<b>Flumazenil</b> แย่งที่ BZD → กลับเป็นปกติ · ระวังชักในผู้ใช้ยานาน"][v];}}},

{tp:"name",t:"ต่อจิ๊กซอว์ชื่อยาจิตเวช",
 svg:`${[0,1,2].map(i=>`<g id="m${i}"><rect x="${30+i*142}" y="52" width="136" height="54" rx="12" fill="#13294A" stroke="${[BL,Y,GR][i]}" stroke-width="3"/><text id="mp${i}" x="${98+i*142}" y="86" font-size="20" font-weight="700" fill="${[BL,Y,GR][i]}" text-anchor="middle">${["flu","ox","etine"][i]}</text></g><g id="me${i}" style="opacity:0">${AR("ma"+i,98+i*142,112,98+i*142,134,{c:[BL,Y,GR][i]})}<text id="mt${i}" x="${98+i*142}" y="152" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">${["fluorine CF₃","phenoxy –O–","SSRI amine"][i]}</text></g>`).join("")}
 <g id="mr" style="opacity:0"><rect x="40" y="176" width="400" height="56" rx="14" fill="#0B1626" stroke="${OR}" stroke-width="2"/><text id="mr1" x="240" y="200" font-size="13.5" font-weight="700" fill="${OR}" text-anchor="middle">p-CF₃-phenoxy</text><text id="mr2" x="240" y="221" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">lipophilic · t½ ยาว · ยับยั้ง CYP2D6</text></g>
 ${T(240,34,"Fluoxetine",{id:"mh",fs:17,fw:700})}${LAB("m")}`,
 steps:[
 {c:"แยกชื่อเป็นชิ้น: <b>flu · ox · etine</b>",run:A=>{A.pulse("#m0");SAY(A,"m","ขั้นที่ 1 · แยกชิ้น","");}},
 {c:"แปลแต่ละชิ้นเป็น<b>โครงสร้าง</b>",run:A=>{A.on("#me0").later(350,A=>A.on("#me1")).later(700,A=>A.on("#me2"));SAY(A,"m","ขั้นที่ 2 · แปลเป็นโครงสร้าง","");}},
 {c:"จากโครงสร้าง เดา<b>ฤทธิ์และผลข้างเคียง</b>",run:A=>{A.on("#mr",700);SAY(A,"m","ขั้นที่ 3 · เดาผล","");}},
 {c:"ลองเอง: เลือกยาตัวอื่น เดาก่อนอ่านเฉลย",run:A=>{SAY(A,"m","ลองเดาก่อน","");}}],
 ctl:{k:"pick",l:"เลือกชื่อยา",o:["Fluoxetine","Escitalopram","Amitriptyline","Haloperidol","Naltrexone"],v:0,go:3,
  set:(svg,v,live,cur)=>{const D=[["Fluoxetine",["flu","ox","etine"],["fluorine CF₃","phenoxy –O–","SSRI amine"],"p-CF₃-phenoxy","lipophilic · t½ ยาว · ยับยั้ง CYP2D6","-oxetine = SSRI"],
   ["Escitalopram",["es","cital","opram"],["S-enantiomer","citalopram","SSRI stem"],"S-form บริสุทธิ์","ใช้ครึ่งขนาดของ citalopram · QT ยาวตามขนาด","-opram = citalopram family"],
   ["Amitriptyline",["ami","tript","yline"],["amine","tricyclic","cycloheptene"],"วงสามวงแบนราบ","จับ M · H₁ · α₁ · Na⁺ channel → overdose อันตราย","-triptyline = TCA"],
   ["Haloperidol",["halo","perid","ol"],["halogen F, Cl","piperidine","–OH"],"butyrophenone + –OH","ปิด D₂ แรง · –OH ต่อ decanoate เป็นยาฉีดรายเดือน","-peridol = butyrophenone"],
   ["Naltrexone",["nal","trex","one"],["N-cyclopropyl","oxymorphone","ketone"],"หมู่บน N เปลี่ยน","agonist กลายเป็น antagonist ที่ μ","nal- = opioid antagonist"]][cur===3?v:0];
   tx(svg,"#mh",D[0]);[0,1,2].forEach(i=>{tx(svg,"#mp"+i,D[1][i]);tx(svg,"#mt"+i,D[2][i]);});tx(svg,"#mr1",D[3]);tx(svg,"#mr2",D[4]);return cur===3?`<b>${D[0]}</b>: ${D[5]}`:END;}}}
];
})();
