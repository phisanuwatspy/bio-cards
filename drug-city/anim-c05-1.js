/* DRUG CITY · 05 Respiratory · แอนิเมชันหัวข้อ */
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

const wall=(svg,d)=>{const a=svg.querySelector("#aw1"),b=svg.querySelector("#aw2");a.style.transform=`translate(0px,${d}px)`;b.style.transform=`translate(0px,${-d}px)`;};
const cv=(svg,id,f)=>{let p=[];for(let i=0;i<=48;i++){const t=i/4;p.push(`${(70+t*370/12).toFixed(1)},${(210-110*f(t)).toFixed(1)}`);}svg.querySelector("#"+id).setAttribute("points",p.join(" "));};
const EF=[t=>t<0.05?t/0.05*.6:Math.min(1,.6+.4*Math.min(1,(t-.05)/.4))*Math.max(0,1-Math.max(0,t-1)/4.5),
 t=>Math.min(1,t/0.45)*.95,
 t=>t<0.05?t/0.05*.6:Math.min(.95,.6+.35*Math.min(1,(t-.05)/.8))];
ANS.c05=[
{tp:"air",t:"ท่อลมมีมือบีบสองข้าง",
 svg:`<rect id="aw1" x="40" y="70" width="400" height="36" rx="12" fill="#6B3A3A" stroke="${PK}" stroke-width="2"/><rect id="aw2" x="40" y="146" width="400" height="36" rx="12" fill="#6B3A3A" stroke="${PK}" stroke-width="2"/>
 ${P("af","M44 126 H436")}${N("ab",110,36,96,"β₂ = คลาย",{s:GR,fs:12,ht:28})}${N("am",370,36,96,"M₃ = บีบ",{s:PK,fs:12,ht:28})}
 ${N("ai",240,214,170,"อักเสบ · บวม · เมือก",{s:OR,fs:12,ht:28,h:1})}${LAB("a")}`,
 steps:[
 {c:"หลอดลมมีกล้ามเนื้อเรียบรอบท่อ: <b>M₃</b> (ACh จาก vagus) สั่ง<b>บีบ</b> · <b>β₂</b> สั่ง<b>คลาย</b>",run:A=>{A.flow("af",{n:5,col:BL,r:4,ms:1800,loop:true});A.pulse("#am");A.to("#aw1",0,14,800).to("#aw2",0,-14,800);SAY(A,"a","M₃ ทำงาน → ท่อแคบ","ลมผ่านได้น้อย");}},
 {c:"กระตุ้น <b>β₂</b> → cAMP ↑ → กล้ามเนื้อ<b>คลาย</b> ท่อกว้างขึ้น",run:A=>{A.pulse("#ab");A.to("#aw1",0,2,800).to("#aw2",0,-2,800);SAY(A,"a","β₂ ทำงาน → ท่อกว้าง","");}},
 {c:"หอบหืดมี<b>การอักเสบ</b>ทำให้ผนังบวมและเมือกมาก → ต้องใช้ยาลดอักเสบด้วย",run:A=>{A.on("#ai",500);SAY(A,"a","ไฟอักเสบในท่อ","ICS ดับไฟ");}},
 {c:"ลองเอง: เลือกยา แล้วดูว่าท่อเป็นอย่างไร",run:A=>{SAY(A,"a","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"สถานการณ์",o:["หอบ ไม่มียา","SABA","Antimuscarinic","ICS หลายสัปดาห์"],v:0,go:3,
  set:(svg,v,live,cur)=>{if(cur!==3)return END;wall(svg,[16,2,6,4][v]);op(svg,"#ai",v===3?0.35:1);
   tx(svg,"#an",["ท่อแคบ บวม","คลายใน 5 นาที","ถอดปลั๊ก M₃","บวมลด กำเริบน้อยลง"][v]);tx(svg,"#ad",["","แต่ไฟอักเสบยังอยู่","เด่นใน COPD","ได้ผลช้าแต่ยั่งยืน"][v]);
   return ["<b>หอบ</b>: กล้ามเนื้อบีบ + ผนังบวม","<b>SABA</b>: คลายกล้ามเนื้อเร็ว แต่ไม่ลดอักเสบ","<b>Antimuscarinic</b>: ACh บีบไม่ได้","<b>ICS</b>: ลดบวมและเมือก ใช้ต่อเนื่อง"][v];}}},

{tp:"b2",t:"เร็วแค่ไหน นานแค่ไหน",
 svg:`${N("b1",56,36,70,"β₂",{s:GR,fs:12,ht:28,h:1})}${N("b2",156,36,70,"Gs",{s:MU,fs:12,ht:28,h:1})}${N("b3",262,36,84,"cAMP ↑",{s:Y,fs:12,ht:28,h:1})}${N("b4",392,36,120,"หลอดลมคลาย",{s:BL,fs:12,ht:28,h:1})}
 <g id="ba1" style="opacity:0">${AR("bb1",92,36,118,36)}</g><g id="ba2" style="opacity:0">${AR("bb2",192,36,218,36)}</g><g id="ba3" style="opacity:0">${AR("bb3",305,36,330,36)}</g>
 <line x1="70" y1="210" x2="444" y2="210" stroke="${MU}" stroke-width="1.5"/><line x1="70" y1="92" x2="70" y2="210" stroke="${MU}" stroke-width="1.5"/>
 ${T(70,228,"0",{fs:11,c:MU})}${T(255,228,"6 h",{fs:11,c:MU})}${T(440,228,"12 h",{fs:11,c:MU})}${T(78,86,"ฤทธิ์ขยายหลอดลม",{fs:11,c:MU,a:"start"})}
 <polyline id="bcv" points="70,210" fill="none" stroke="${Y}" stroke-width="3" stroke-linejoin="round"/>${LAB("b")}`,
 steps:[
 {c:"β₂ agonist จับ <b>β₂</b> → Gs → <b>cAMP ↑</b> → PKA → กล้ามเนื้อหลอดลมคลาย",run:A=>{A.on("#b1",300).later(250,A=>A.on("#ba1").on("#b2",300)).later(500,A=>A.on("#ba2").on("#b3",300)).later(750,A=>A.on("#ba3").on("#b4",300));SAY(A,"b","สวิตช์คลาย","");}},
 {c:"β₂ ยังพา <b>K⁺ เข้าเซลล์</b> → ขนาดสูงทำให้ K⁺ ต่ำ (ใช้รักษา K⁺ สูงได้) · มือสั่น ใจสั่น",run:A=>{SAY(A,"b","ผลข้างเคียง","K⁺ ต่ำ · มือสั่น");}},
 {c:"ลองเอง: เลือกยา ดูว่าออกฤทธิ์เร็วแค่ไหนและนานกี่ชั่วโมง (แบบจำลอง)",run:A=>{SAY(A,"b","เลือกยาด้านล่าง","");}}],
 ctl:{k:"pick",l:"เลือกยา",o:["Salbutamol","Salmeterol","Formoterol"],v:0,go:2,
  set:(svg,v,live,cur)=>{if(cur!==2)return END;cv(svg,"bcv",EF[v]);svg.querySelector("#bcv").setAttribute("stroke",[Y,PU,GR][v]);
   tx(svg,"#bn",["onset < 5 นาที · อยู่ 4–6 h","onset 20–30 นาที · อยู่ 12 h","onset 1–3 นาที · อยู่ 12 h"][v]);tx(svg,"#bd",["Reliever","ไม่ใช่ reliever · คู่ ICS เสมอ","ใช้ใน MART คู่ budesonide"][v]);
   return ["<b>Salbutamol</b> (SABA): เร็วแต่สั้น","<b>Salmeterol</b>: ขึ้นช้า อยู่นาน → <b>ห้ามใช้บรรเทาอาการ</b>","<b>Formoterol</b>: เร็ว<b>และ</b>นาน"][v]+" · เส้นเป็นแบบจำลอง";}}},

{tp:"musc",t:"ถอดปลั๊ก M₃",
 svg:`${N("mv",70,60,96,"Vagus",{s:MU,fs:12,ht:28})}${P("mp","M120 60 H290")}${N("m3",330,60,70,"M₃",{s:PK,fs:12.5,ht:28})}${X("mx",360,46,10)}
 ${AR("ma",330,76,330,108)}${N("mc",330,124,130,"หลอดลมตีบ",{s:PK,fs:12,ht:28,tid:"mct"})}${N("mtd",170,124,120,"Tiotropium",{s:GR,fs:12,ht:28,h:1})}
 ${T(96,192,"Ipratropium",{fs:12,c:MU,a:"end"})}<rect x="108" y="180" width="320" height="16" rx="8" fill="rgba(255,255,255,.08)"/><rect id="mb1" x="108" y="180" width="0" height="16" rx="8" fill="${BL}"/>
 ${T(96,220,"Tiotropium",{fs:12,c:MU,a:"end"})}<rect x="108" y="208" width="320" height="16" rx="8" fill="rgba(255,255,255,.08)"/><rect id="mb2" x="108" y="208" width="0" height="16" rx="8" fill="${GR}"/>${LAB("m")}`,
 steps:[
 {c:"<b>Vagus</b> ปล่อย ACh → จับ <b>M₃</b> → หลอดลมตีบ · เมือกมาก (เด่นใน COPD)",run:A=>{A.flow("mp",{n:4,col:Y,r:4,ms:1500,loop:true,lab:"ACh"});A.pulse("#mc");SAY(A,"m","สายสั่งบีบ","");}},
 {c:"<b>Tiotropium</b> นั่งบน M₃ แล้ว<b>หลุดช้ามาก</b> → ACh เข้าไม่ได้ทั้งวัน",run:A=>{A.on("#mtd",400).on("#mx",400);A.txt("#mct","หลอดลมไม่ตีบ");A.fill("#mc rect","#1D4A3A");SAY(A,"m","ปลั๊กถูกถอด","วันละครั้ง · ยาหลัก COPD");}},
 {c:"ข้อควรระวัง: <b>ปากแห้ง</b> · ปัสสาวะคั่ง · ละอองเข้าตา → <b>ต้อหินเฉียบพลัน</b> · ห้ามใช้คู่ ipratropium",run:A=>{SAY(A,"m","anticholinergic","ปาก · ตา · กระเพาะปัสสาวะ");}},
 {c:"ลองเอง: ลากเวลาหลังพ่น เทียบ ipratropium กับ tiotropium (แบบจำลอง)",run:A=>{SAY(A,"m","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"ชั่วโมงหลังพ่น",min:0,max:24,step:1,v:4,go:3,
  set:(svg,v,live,cur)=>{if(cur!==3)return END;const a=v===0?0:Math.max(0,v<1?v:1-Math.max(0,v-2)/5),b=v===0?0:Math.min(1,v/1.5)*.9;
   svg.querySelector("#mb1").setAttribute("width",Math.round(320*Math.max(0,a)));svg.querySelector("#mb2").setAttribute("width",Math.round(320*b));
   tx(svg,"#mn",`${v} ชั่วโมงหลังพ่น`);tx(svg,"#md",v>=7?"ipratropium หมดฤทธิ์แล้ว":"");
   return v>=7?"Ipratropium (SAMA) อยู่ 6–8 h · <b>tiotropium</b> ยังทำงานถึง 24 h":"ช่วงแรกทั้งคู่ขยายหลอดลม";}}},

{tp:"ics",t:"ICS ปิดยีนอักเสบ",
 svg:`<rect x="30" y="30" width="270" height="200" rx="40" fill="#13294A" stroke="${BL}" stroke-width="2"/>${T(46,52,"เซลล์หลอดลม",{fs:11.5,c:MU,a:"start"})}
 <circle cx="220" cy="135" r="52" fill="#0B1626" stroke="${PU}" stroke-width="2"/>${T(220,104,"nucleus",{fs:11,c:PU})}
 ${N("ig",100,135,54,"GR",{s:Y,fs:12,ht:26})}<g id="im"><circle cx="20" cy="135" r="11" fill="${GR}" stroke="#0F1E33" stroke-width="2"/></g>
 ${T(220,176,"NF-κB ✕",{fs:12,c:PK,id:"inf",h:1})}
 ${N("io1",388,80,144,"ยีนอักเสบ ↓",{s:GR,fs:12,ht:28,h:1})}${N("io2",388,128,144,"eosinophil ↓",{s:GR,fs:12,ht:28,h:1})}${N("io3",388,176,144,"β₂ receptor ↑",{s:GR,fs:12,ht:28,h:1})}
 ${N("ith",388,32,144,"ยาค้างในปาก",{s:PK,fs:12,ht:28,h:1})}${LAB("i")}`,
 steps:[
 {c:"ICS ละลายในไขมัน → ผ่านเยื่อหุ้มเข้าเซลล์ → จับ <b>glucocorticoid receptor (GR)</b>",run:A=>{A.to("#im",80,0,800);SAY(A,"i","เข้าเซลล์ จับ GR","");}},
 {c:"คู่ ICS–GR เข้า <b>nucleus</b> → ปิด <b>NF-κB</b> → ยีนอักเสบ Th2 ลด",run:A=>{A.to("#im",190,0,800).to("#ig",110,0,800);A.later(800,A=>A.on("#inf",300));SAY(A,"i","ปิดสวิตช์ยีนอักเสบ","");}},
 {c:"ผล: อักเสบลด · <b>eosinophil ลด</b> · β₂ receptor เพิ่ม → ต้องใช้<b>ทุกวันหลายสัปดาห์</b>",run:A=>{A.on("#io1",300).later(300,A=>A.on("#io2",300)).later(600,A=>A.on("#io3",300));SAY(A,"i","ดับไฟเงียบ ๆ","preventer ไม่ใช่ reliever");}},
 {c:"ยาที่ค้างในปากทำให้<b>เชื้อรา</b>และเสียงแหบ → <b>บ้วนปาก</b>และใช้ spacer",run:A=>{A.on("#ith",400);SAY(A,"i","บ้วนปากหลังพ่น","fluticasone + ritonavir → Cushing's");}}]},

{tp:"mart",t:"MART: ICS ขึ้นตามอาการ",
 svg:`${N("t1",130,40,130,"Formoterol",{s:Y,fs:12,ht:28})}${T(240,45,"+",{fs:18,c:"#fff"})}${N("t2",350,40,130,"Budesonide",{s:GR,fs:12,ht:28})}
 ${T(140,96,"SABA อย่างเดียว",{fs:12,c:MU})}${T(340,96,"Budesonide-formoterol",{fs:12,c:MU})}
 <line x1="60" y1="230" x2="420" y2="230" stroke="${MU}" stroke-width="1.5"/>
 <rect id="tb1" x="110" y="228" width="60" height="2" rx="6" fill="${RED}"/><rect id="tb2" x="310" y="200" width="60" height="30" rx="6" fill="${GR}"/>
 ${T(140,220,"ICS 0",{fs:12,c:PK,id:"tv1"})}${T(340,190,"",{fs:12,c:GR,id:"tv2"})}${LAB("t")}`,
 steps:[
 {c:"ยาในเครื่องเดียว: <b>formoterol</b> เปิดหลอดลมใน 1–3 นาที + <b>budesonide</b> ลดอักเสบ",run:A=>{A.pulse("#t1").pulse("#t2");SAY(A,"t","ปืนฉีดน้ำผสมยาดับไฟ","");}},
 {c:"ทุกครั้งที่พ่นตอนมีอาการ = ได้ <b>ICS เพิ่ม</b> · ต่างจาก SABA อย่างเดียวที่ไม่มี ICS",run:A=>{SAY(A,"t","อาการมาก → ICS มาก","การกำเริบรุนแรงลด");}},
 {c:"ลองเอง: ลากจำนวนครั้งที่พ่นตอนมีอาการต่อวัน (budesonide 160 µg/สูด + maintenance 2 สูด)",run:A=>{SAY(A,"t","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"พ่นเมื่อมีอาการ (ครั้ง/วัน)",min:0,max:12,step:1,v:2,go:2,
  set:(svg,v,live,cur)=>{if(cur!==2)return END;const tot=2+v,h=Math.round(Math.min(tot,14)/14*100);const r=svg.querySelector("#tb2");r.setAttribute("height",h);r.setAttribute("y",230-h);r.setAttribute("fill",tot>12?RED:GR);
   svg.querySelector("#tv2").setAttribute("y",222-h);tx(svg,"#tv2",`${tot} สูด · ${tot*160} µg`);
   tx(svg,"#tn",tot>12?"เกิน 12 สูด/วัน":`รวม ${tot} สูด/วัน`);tx(svg,"#td",tot>12?"กำเริบ → พบแพทย์":"SABA อย่างเดียวได้ ICS 0");
   return tot>12?"<b>เกิน 12 สูด</b> = กำเริบ ต้องพบแพทย์":`ICS ขึ้นตามอาการ: <b>${tot*160} µg</b> budesonide/วัน`;}}},

{tp:"sys",t:"รถดับเพลิงใหญ่ 5 วัน",
 svg:`${N("yc",240,36,190,"Prednisolone 40–50 mg",{s:Y,fs:12,ht:28})}
 ${N("y1",70,120,110,"หลอดลมหายบวม",{s:GR,fs:11.5,ht:28})}${N("y2",186,120,96,"น้ำตาลสูง",{s:PK,fs:11.5,ht:28,h:1})}${N("y3",296,120,100,"นอนไม่หลับ",{s:PU,fs:11.5,ht:28,h:1})}${N("y4",410,120,96,"แสบท้อง",{s:OR,fs:11.5,ht:28,h:1})}
 ${AR("ye1",200,52,90,104)}<g id="yee" style="opacity:0">${AR("ye2",226,52,192,104)}${AR("ye3",254,52,290,104)}${AR("ye4",282,52,390,104)}</g>
 <rect x="40" y="186" width="400" height="16" rx="8" fill="rgba(255,255,255,.08)"/><rect id="yt" x="40" y="186" width="20" height="16" rx="8" fill="${GR}"/>${T(40,220,"0",{fs:11,c:MU,a:"start"})}${T(440,220,"90 วัน",{fs:11,c:MU,a:"end"})}${T(240,178,"ระยะเวลาที่ใช้",{fs:11,c:MU})}${LAB("y")}`,
 steps:[
 {c:"หอบหืดกำเริบ: prednisolone <b>40–50 mg วันละครั้งตอนเช้า × 5 วัน</b> → การอักเสบทั้งหลอดลมลด",run:A=>{A.pulse("#y1");SAY(A,"y","ได้ผลใน 6–24 h","");}},
 {c:"Steroid ทำทั้งร่างกาย: <b>น้ำตาลสูง</b> · นอนไม่หลับ · แสบท้อง (ระวังกับ NSAID)",run:A=>{A.on("#yee",400).on("#y2",400).on("#y3",400).on("#y4",400);SAY(A,"y","ผลข้างเคียงระยะสั้น","ผู้ป่วยเบาหวานเจาะน้ำตาลถี่ขึ้น");}},
 {c:"ลองเอง: เลือกคอร์สยา แล้วดูว่าต้องค่อย ๆ ลดยา (taper) ไหม",run:A=>{SAY(A,"y","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"คอร์สยา",o:["Pred 40 mg × 5 วัน","Pred 10 mg × 6 สัปดาห์","Methylpred pulse × 3 วัน"],v:0,go:2,
  set:(svg,v,live,cur)=>{if(cur!==2)return END;const d=[5,42,3][v];const r=svg.querySelector("#yt");r.setAttribute("width",Math.max(16,Math.round(400*d/90)));r.setAttribute("fill",v===1?OR:GR);
   tx(svg,"#yn",v===1?"ต้อง taper":"หยุดได้เลย");tx(svg,"#yd",["คอร์สสั้น < 2–3 สัปดาห์","adrenal ถูกกด","ระวัง avascular necrosis"][v]);
   return ["<b>5 วัน</b>: ไม่ต้อง taper","<b>6 สัปดาห์</b>: adrenal ถูกกด ต้องค่อย ๆ ลด","<b>Pulse 500–1,000 mg IV × 3 วัน</b>: หยุดได้ · หยดนาน ≥ 30 นาที"][v];}}},

{tp:"ltra",t:"Aspirin ดันไปทาง leukotriene",
 svg:`${N("l0",80,112,130,"Arachidonic acid",{s:MU,fs:11.5,ht:28})}${N("l1",234,56,74,"COX",{s:BL,fs:12,ht:28})}${N("l2",234,168,74,"LOX",{s:OR,fs:12,ht:28})}
 ${N("l3",380,56,120,"Prostaglandin",{s:BL,fs:11.5,ht:28})}${N("l4",380,168,120,"Leukotriene",{s:OR,fs:11.5,ht:28})}${N("l5",230,226,170,"CysLT1 → หลอดลมตีบ",{s:PK,fs:11.5,ht:28})}
 <g id="la1">${AR("lb1",140,100,196,64)}</g><g id="la2">${AR("lb2",140,124,196,160)}</g>${AR("lb3",272,56,318,56)}${AR("lb4",272,168,318,168)}${AR("lb5",362,183,318,212)}
 ${X("lx1",260,42,10)}${X("lx2",310,214,10)}${LAB("l")}`,
 steps:[
 {c:"Arachidonic acid แยกสองทาง: <b>COX</b> → prostaglandin · <b>LOX</b> → <b>leukotriene</b>",run:A=>{A.pulse("#l1").pulse("#l2");SAY(A,"l","สองทางแยก","");}},
 {c:"Aspirin ปิด COX → สารไหลไปทาง LOX → <b>leukotriene เพิ่ม</b> → บางคนหอบ",run:A=>{A.on("#lx1");SAY(A,"l","aspirin-exacerbated asthma","");}},
 {c:"<b>Montelukast</b> ปิด <b>CysLT1</b> → leukotriene สั่งหลอดลมตีบไม่ได้",run:A=>{A.on("#lx2");SAY(A,"l","ตัดสายลำโพง","10 mg ตอนเย็น");}},
 {c:"ลองเอง: เลือกสถานการณ์",run:A=>{SAY(A,"l","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"สถานการณ์",o:["ไม่มียา","Aspirin","Aspirin + montelukast"],v:1,go:3,
  set:(svg,v,live,cur)=>{if(cur!==3)return END;op(svg,"#lx1",v?1:0);op(svg,"#lx2",v===2?1:0);svg.querySelectorAll("#la2 line").forEach(e=>e.setAttribute("stroke-width",v?6:2.5));svg.querySelector("#l5 rect").setAttribute("fill",v===1?"#5A2230":"#13294A");
   tx(svg,"#ln",["สองทางสมดุล","leukotriene ล้น","ปิด receptor ปลายทาง"][v]);tx(svg,"#ld",["","หลอดลมตีบ","หลอดลมไม่ตีบ"][v]);
   return ["ปกติ: สารแบ่งไปสองทาง","<b>Aspirin</b>: COX ถูกปิด → LOX ทำงานมาก → leukotriene ↑","<b>+ Montelukast</b>: leukotriene ยังมี แต่จับ CysLT1 ไม่ได้"][v];}}},

{tp:"theo",t:"Theophylline ช่วงแคบ",
 svg:`${N("h1",80,36,128,"PDE ถูกยับยั้ง",{s:Y,fs:11.5,ht:28})}${N("h2",80,86,128,"Adenosine ถูกปิด",{s:PU,fs:11.5,ht:28})}${AR("ha1",146,36,176,36)}${AR("ha2",146,86,176,86)}
 ${N("h3",240,36,120,"cAMP ↑ คลาย",{s:GR,fs:11.5,ht:28})}${N("h4",240,86,120,"ใจสั่น · ชัก",{s:PK,fs:11.5,ht:28})}
 ${N("h5",396,60,100,"CYP1A2",{s:OR,fs:12,ht:28,h:1})}${T(396,98,"บุหรี่ = เร่งทำลาย",{fs:11,c:GR,id:"ht1",h:1})}${T(396,116,"cipro · fluvoxamine = อุด",{fs:11,c:PK,id:"ht2",h:1})}
 <rect x="40" y="166" width="100" height="20" fill="${MU}" opacity=".35"/><rect x="140" y="166" width="100" height="20" fill="${GR}" opacity=".7"/><rect x="240" y="166" width="100" height="20" fill="${OR}" opacity=".7"/><rect x="340" y="166" width="100" height="20" fill="${RED}" opacity=".75"/>
 ${T(40,204,"0",{fs:11,c:MU})}${T(140,204,"10",{fs:11,c:MU})}${T(240,204,"20",{fs:11,c:MU})}${T(340,204,"30",{fs:11,c:MU})}${T(440,204,"40",{fs:11,c:MU})}${T(440,154,"ระดับยา (mg/L)",{fs:11,c:MU,a:"end"})}
 <path id="hk" d="M0 0 l-8 -13 h16z" fill="#fff" transform="translate(190,166)"/>${LAB("h")}`,
 steps:[
 {c:"Theophylline ยับยั้ง <b>PDE</b> → cAMP ↑ (คลาย) และปิด <b>adenosine receptor</b> → ใจสั่น ชักเมื่อสูง",run:A=>{A.pulse("#h3").pulse("#h4");SAY(A,"h","กาแฟเข้มข้นมาก","");}},
 {c:"ถูกทำลายผ่าน <b>CYP1A2</b>: บุหรี่<b>เร่ง</b> · <b>cipro, fluvoxamine</b> อุด · <b>เลิกบุหรี่</b> → ระดับขึ้น",run:A=>{A.on("#h5",400).on("#ht1",400).on("#ht2",400);SAY(A,"h","ท่อระบายของยา","");}},
 {c:"ลองเอง: ลากระดับยาในเลือด",run:A=>{SAY(A,"h","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"ระดับ theophylline (mg/L)",min:2,max:40,step:1,v:15,go:2,
  set:(svg,v,live,cur)=>{if(cur!==2)return END;svg.querySelector("#hk").setAttribute("transform",`translate(${40+v*10},166)`);
   tx(svg,"#hn",`${v} mg/L`);tx(svg,"#hd",v<10?"ได้ผลน้อย":v<=20?"ช่วงเป้าหมาย":v<=30?"คลื่นไส้ อาเจียน หัวใจเร็ว":"เสี่ยงชักและ arrhythmia");
   return v<10?"<b>< 10</b>: ต่ำกว่าเป้า":v<=20?"<b>10–20 mg/L</b> = เป้าหมาย":v<=30?"<b>> 20</b>: เริ่มเป็นพิษ":"<b>> 30</b>: พิษรุนแรง · ชัก · arrhythmia";}}},

{tp:"cough",t:"Codeine ต้องผ่าน CYP2D6",
 svg:`${N("c1",70,50,100,"Codeine",{s:MU,fs:12,ht:28})}${N("c2",200,50,92,"CYP2D6",{s:OR,fs:12,ht:28})}${N("c3",336,50,104,"Morphine",{s:PK,fs:12,ht:28})}${AR("ca1",122,50,152,50)}${AR("ca2",248,50,282,50)}
 ${T(116,108,"morphine",{fs:11.5,c:MU,a:"end"})}<rect x="128" y="96" width="300" height="16" rx="8" fill="rgba(255,255,255,.08)"/><rect id="cb" x="128" y="96" width="60" height="16" rx="8" fill="${PK}"/>
 ${N("c4",240,170,250,"Dextromethorphan → NMDA",{s:BL,fs:11.5,ht:28,h:1})}${T(240,212,"+ SSRI/MAOI → serotonin syndrome",{fs:12,c:PK,id:"c5",h:1})}${LAB("c")}`,
 steps:[
 {c:"<b>Codeine</b> เป็น prodrug: ~10% ถูก <b>CYP2D6</b> เปลี่ยนเป็น <b>morphine</b> → กดศูนย์ไอ",run:A=>{A.pulse("#c2");SAY(A,"c","ต้องแปลงก่อนออกฤทธิ์","");}},
 {c:"<b>Dextromethorphan</b> ไม่ใช่ opioid: ปิด NMDA · ยับยั้ง SERT → ระวังกับ SSRI/MAOI",run:A=>{A.on("#c4",400).on("#c5",400);SAY(A,"c","ยาแก้ไอแห้งอีกตัว","max 120 mg/วัน");}},
 {c:"ลองเอง: เลือกชนิดของ CYP2D6 แล้วดู morphine ที่ได้ (แบบจำลอง)",run:A=>{SAY(A,"c","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"ชนิด CYP2D6",o:["Poor","Normal","Ultra-rapid","Normal + fluoxetine"],v:1,go:2,
  set:(svg,v,live,cur)=>{if(cur!==2)return END;const w=[8,60,260,14][v];const r=svg.querySelector("#cb");r.setAttribute("width",w);r.setAttribute("fill",v===2?RED:PK);
   tx(svg,"#cn",["แทบไม่ได้ morphine","morphine ~10%","morphine มากเกิน","CYP2D6 ถูกยับยั้ง"][v]);tx(svg,"#cd",["ไม่ได้ผล","ได้ผลตามปกติ","ง่วงมาก · หยุดหายใจ","ไม่ได้ผล"][v]);
   return ["<b>Poor metabolizer</b>: ยาไม่ได้ผล","<b>Normal</b>: ได้ผล","<b>Ultra-rapid</b>: อันตราย → ห้ามใน<b>เด็ก < 12 ปี</b>และหญิงให้นมบุตร","<b>Fluoxetine/paroxetine</b> ยับยั้ง CYP2D6 → codeine ไม่ได้ผล"][v];}}},

{tp:"ana",t:"Epinephrine ปิดประตูน้ำทุกบาน",
 svg:`${N("e0",240,34,200,"Epinephrine 0.5 mg IM",{s:Y,fs:12,ht:28})}
 ${N("e1",66,110,108,"α₁ หลอดเลือด",{s:PK,fs:11,ht:28})}${N("e2",182,110,108,"β₁ หัวใจ",{s:PK,fs:11,ht:28})}${N("e3",298,110,108,"β₂ หลอดลม",{s:PK,fs:11,ht:28})}${N("e4",414,110,108,"Mast cell",{s:PK,fs:11,ht:28})}
 ${T(66,146,"ความดันตก",{fs:11.5,c:PK,id:"e5"})}${T(182,146,"หัวใจอ่อน",{fs:11.5,c:PK,id:"e6"})}${T(298,146,"หลอดลมตีบ",{fs:11.5,c:PK,id:"e7"})}${T(414,146,"histamine หลั่ง",{fs:11.5,c:PK,id:"e8"})}
 <g id="eaa" style="opacity:0">${AR("ea1",180,50,80,94,{c:Y})}${AR("ea2",220,50,190,94,{c:Y})}${AR("ea3",260,50,290,94,{c:Y})}${AR("ea4",300,50,400,94,{c:Y})}</g>
 ${N("eg",240,200,250,"β-blocker ดื้อยา → glucagon",{s:PU,fs:11.5,ht:28,h:1})}${LAB("e")}`,
 steps:[
 {c:"Anaphylaxis: หลอดเลือดขยาย <b>ความดันตก</b> · <b>หลอดลมตีบ</b> · mast cell หลั่ง histamine ต่อเนื่อง",run:A=>{A.pulse("#e1").pulse("#e3");SAY(A,"e","เขื่อนแตกทุกจุด","");}},
 {c:"<b>Epinephrine 0.5 mg IM ต้นขาด้านนอก</b> ทำพร้อมกันทุก receptor",run:A=>{A.on("#eaa",400);["#e1","#e2","#e3","#e4"].forEach(s=>A.fill(s+" rect","#1D4A3A"));A.txt("#e5","ความดันขึ้น").txt("#e6","บีบแรงขึ้น").txt("#e7","หลอดลมเปิด").txt("#e8","หยุดหลั่ง");A.fill("#e5,#e6,#e7,#e8",GR);SAY(A,"e","ซ้ำทุก 5 นาทีถ้าไม่ดีขึ้น","ห้ามรอ antihistamine");}},
 {c:"ผู้ใช้ <b>β-blocker</b> ตอบสนองน้อย → ให้ <b>glucagon</b> (เพิ่ม cAMP โดยไม่ผ่าน β)",run:A=>{A.on("#eg",400);SAY(A,"e","ทางเลี่ยง","");}},
 {c:"ลองเอง: ลากน้ำหนักเด็ก คำนวณขนาด epinephrine IM",run:A=>{SAY(A,"e","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"น้ำหนักเด็ก (kg)",min:5,max:60,step:1,v:20,go:3,
  set:(svg,v,live,cur)=>{if(cur!==3)return END;const d=Math.min(0.5,0.01*v);
   tx(svg,"#en",`${v} kg → ${d.toFixed(2)} mg IM`);tx(svg,"#ed",d>=0.5?"ถึงขนาดสูงสุด 0.5 mg":`= ${(d).toFixed(2)} mL ของ 1 mg/mL`);
   return `0.01 mg/kg = <b>${d.toFixed(2)} mg</b>`+(d>=0.5?" (สูงสุด 0.5 mg)":"")+" · ใช้ความเข้มข้น 1 mg/mL";}}},

{tp:"name",t:"ต่อจิ๊กซอว์ชื่อยาระบบหายใจ",
 svg:`${[0,1,2].map(i=>`<g id="m${i}"><rect x="${30+i*142}" y="52" width="136" height="54" rx="12" fill="#13294A" stroke="${[BL,Y,GR][i]}" stroke-width="3"/><text id="mp${i}" x="${98+i*142}" y="86" font-size="20" font-weight="700" fill="${[BL,Y,GR][i]}" text-anchor="middle">${["salm","et","erol"][i]}</text></g><g id="me${i}" style="opacity:0">${AR("ma"+i,98+i*142,112,98+i*142,134,{c:[BL,Y,GR][i]})}<text id="mt${i}" x="${98+i*142}" y="152" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">${["salicyl alcohol","ether linker","β₂ agonist"][i]}</text></g>`).join("")}
 <g id="mr" style="opacity:0"><rect x="40" y="176" width="400" height="56" rx="14" fill="#0B1626" stroke="${OR}" stroke-width="2"/><text id="mr1" x="240" y="200" font-size="13.5" font-weight="700" fill="${OR}" text-anchor="middle">หางไขมันยาว</text><text id="mr2" x="240" y="221" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">ยึดเยื่อหุ้ม → อยู่ 12 h แต่ขึ้นช้า</text></g>
 ${T(240,34,"Salmeterol",{id:"mh",fs:17,fw:700})}${LAB("n")}`,
 steps:[
 {c:"แยกชื่อเป็นชิ้น: <b>salm · et · erol</b>",run:A=>{A.pulse("#m0");SAY(A,"n","ขั้นที่ 1 · แยกชิ้น","");}},
 {c:"แปลแต่ละชิ้นเป็น<b>ความหมาย</b>",run:A=>{A.on("#me0").later(350,A=>A.on("#me1")).later(700,A=>A.on("#me2"));SAY(A,"n","ขั้นที่ 2 · แปลความหมาย","");}},
 {c:"จากโครงสร้าง เดา<b>ฤทธิ์และวิธีใช้</b>",run:A=>{A.on("#mr",700);SAY(A,"n","ขั้นที่ 3 · เดาผล","");}},
 {c:"ลองเอง: เลือกยาตัวอื่น เดาก่อนอ่านเฉลย",run:A=>{SAY(A,"n","ลองเดาก่อน","");}}],
 ctl:{k:"pick",l:"เลือกชื่อยา",o:["Salmeterol","Tiotropium","Budesonide","Montelukast","Theophylline"],v:0,go:3,
  set:(svg,v,live,cur)=>{const D=[["Salmeterol",["salm","et","erol"],["salicyl alcohol","ether linker","β₂ agonist"],"หางไขมันยาว","ยึดเยื่อหุ้ม → อยู่ 12 h แต่ขึ้นช้า","-terol = β₂ agonist"],
   ["Tiotropium",["tio","trop","ium"],["thiophene","tropane","quaternary N⁺"],"ammonium มีประจุบวก","ดูดซึมน้อย · หลุดจาก M₃ ช้า","-tropium = antimuscarinic สูด"],
   ["Budesonide",["bude","son","ide"],["butyl","corticosteroid","acetal"],"acetonide ไขมันสูง","อยู่ในหลอดลม · first-pass สูง","-sonide = ICS"],
   ["Montelukast",["monte","luk","ast"],["ชื่อเฉพาะ","leukotriene","antagonist"],"กรด carboxylic","จับ CysLT1 แทน LTD₄","-lukast = LTRA"],
   ["Theophylline",["theo","phyll","ine"],["tea (ชา)","leaf (ใบ)","alkaloid"],"methylxanthine","ญาติ caffeine · ปิด adenosine","-phylline = xanthine"]][cur===3?v:0];
   tx(svg,"#mh",D[0]);[0,1,2].forEach(i=>{tx(svg,"#mp"+i,D[1][i]);tx(svg,"#mt"+i,D[2][i]);});tx(svg,"#mr1",D[3]);tx(svg,"#mr2",D[4]);return cur===3?`<b>${D[0]}</b>: ${D[5]}`:END;}}}
];
})();
