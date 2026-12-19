/* DRUG CITY · 12 Emergency · แอนิเมชันหัวข้อ */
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
ANS.c12=[
{tp:"epi",t:"ตัวเดียว สองขนาด",
 svg:`${N("e1",120,50,190,"",{s:MU,fs:12.5,ht:30,tid:"e1t"})}${N("e2",360,50,190,"",{s:MU,fs:12.5,ht:30,tid:"e2t"})}${N("e3",120,104,190,"",{s:MU,fs:12.5,ht:30,tid:"e3t"})}${N("e4",360,104,190,"",{s:MU,fs:12.5,ht:30,tid:"e4t"})}
 ${meter("eb",150,"เสี่ยงหัวใจ",RED)}${N("eq",240,204,340,"",{s:MU,fs:12,ht:28,tid:"eqt"})}${LAB("e")}`,
 steps:[
 {c:"Epinephrine ใช้ทั้ง <b>cardiac arrest</b> และ <b>anaphylaxis</b> แต่ขนาด ความเข้มข้น และทางให้ต่างกัน",run:A=>{A.txt("#e1t","ขนาด");A.txt("#e2t","ความเข้มข้น");A.txt("#e3t","ทางให้");A.txt("#e4t","ซ้ำ");SAY(A,"e","อย่าสลับ","");}},
 {c:"ลองเอง: เลือกสถานการณ์",run:A=>{SAY(A,"e","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"สถานการณ์",o:["Cardiac arrest","Anaphylaxis","ผิดพลาด: 1:1,000 ทาง IV"],v:1,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const D=[["1 mg","1:10,000","IV / IO","q3–5 นาที"],["0.5 mg","1:1,000","IM ต้นขา","q5 นาที"],["0.5–1 mg","1:1,000","IV push","—"]][v];
   ["e1t","e2t","e3t","e4t"].forEach((k,i)=>tx(svg,"#"+k,D[i]));bar(svg,"eb",[30,10,95][v],100,270);
   tx(svg,"#eqt",["α₁ เลือดเลี้ยงหัวใจขณะ CPR","β₂ ขยายหลอดลม α₁ ความดันขึ้น","VT/VF · หัวใจขาดเลือด"][v]);svg.querySelector("#eq rect").setAttribute("stroke",v===2?RED:GR);
   tx(svg,"#en",["หัวใจหยุดเต้น","ยังมีชีพจร","อันตราย"][v]);tx(svg,"#ed","");
   return ["<b>Arrest</b>: 1 mg IV ทุก 3–5 นาที","<b>Anaphylaxis</b>: 0.5 mg IM ที่ต้นขาด้านนอก","<b>1:1,000 ทาง IV</b> ในผู้ที่มีชีพจร = ขนาดสูงเกิน → arrhythmia"][v];}}},

{tp:"shock",t:"รัดท่อที่หย่อน",
 svg:`<path id="sv1" d="M40 90 H440" stroke="${PK}" stroke-width="40" stroke-linecap="round" opacity=".55"/>${T(240,95,"หลอดเลือด",{fs:12,c:"#fff"})}
 ${meter("sb",140,"MAP",GR)}<line x1="${170+270*65/100}" y1="134" x2="${170+270*65/100}" y2="166" stroke="${Y}" stroke-width="2" stroke-dasharray="3 3"/>${T(170+270*65/100,128,"65",{fs:11,c:Y})}
 ${N("sq",240,204,340,"",{s:MU,fs:12,ht:28,tid:"sqt"})}${LAB("s")}`,
 steps:[
 {c:"Septic shock: หลอดเลือด<b>ขยาย</b> ความดันตก · ให้<b>สารน้ำก่อน</b>",run:A=>{SAY(A,"s","ท่อหย่อน","");}},
 {c:"ลองเอง: ลากขนาด norepinephrine (แบบจำลอง)",run:A=>{SAY(A,"s","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"Norepinephrine (µg/kg/min)",min:0,max:0.5,step:0.05,v:0.05,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const map=Math.round(52+70*Math.min(v,0.3)+20*Math.max(0,v-0.3));bar(svg,"sb",map,100,270);svg.querySelector("#sb").setAttribute("fill",map>=65?GR:OR);
   svg.querySelector("#sv1").setAttribute("stroke-width",40-50*Math.min(v,0.5));tx(svg,"#sqt",v>=0.3?"ขนาดสูง: เพิ่ม vasopressin 0.03 U/min":map>=65?"ถึงเป้า MAP ≥ 65":"ยังต่ำกว่าเป้า");
   tx(svg,"#sn",`MAP ~${map} mmHg`);tx(svg,"#sd",v>=0.3?"ดื้อมาก → + hydrocortisone":"");
   return `${v.toFixed(2)} µg/kg/min → MAP ~${map} mmHg · ตัวเลขโดยประมาณ`;}}},

{tp:"brady",t:"ปลดเบรกหัวใจ",
 svg:`${N("b1",120,50,190,"Vagus · ACh",{s:BL,fs:12,ht:28})}${AR("ba",120,66,120,100)}${N("b2",120,118,190,"M₂ ที่ SA · AV node",{s:PU,fs:11.5,ht:28})}${X("bx",216,104,10)}
 ${meter("bm1",160,"เสมหะในปอด",RED)}${meter("bm2",194,"atropine รวม (mg)",OR)}${N("bq",350,84,200,"",{s:MU,fs:12,ht:28,tid:"bqt"})}${LAB("b")}`,
 steps:[
 {c:"Atropine ปิด <b>M₂</b> → ปลดเบรก vagus · หัวใจช้ามีอาการ <b>1 mg IV</b> สูงสุด 3 mg",run:A=>{A.on("#bx",400);A.txt("#bqt","หัวใจเร็วขึ้น");SAY(A,"b","ปลดเบรก","");}},
 {c:"Organophosphate: ACh ล้น · ลองเอง: ลากจำนวนครั้งที่ให้ (เพิ่มเท่าตัวทุก 5 นาที)",run:A=>{A.txt("#bqt","Organophosphate");SAY(A,"b","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"ครั้งที่ให้",min:1,max:6,step:1,v:1,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;let tot=0;for(let i=0;i<v;i++)tot+=2*Math.pow(2,i);const sec=Math.max(0,100-tot*1.6);bar(svg,"bm1",sec,100,270);bar(svg,"bm2",tot,64,270);
   tx(svg,"#bqt",sec<10?"ปอดแห้ง → คงขนาด":"ยังมีเสมหะ → เพิ่มเท่าตัว");tx(svg,"#bn",`ครั้งนี้ ${2*Math.pow(2,v-1)} mg · รวม ${tot} mg`);tx(svg,"#bd","");
   return sec<10?"<b>ปอดแห้ง</b> = ถึงเป้า (ไม่ได้ดูที่อัตราหัวใจ) · ตัวเลขโดยประมาณ":"เพิ่มเป็น <b>2 เท่า</b>ทุก 5 นาทีจนปอดแห้ง · ตัวเลขโดยประมาณ";}}},

{tp:"svt",t:"กดปุ่มรีเซ็ต",
 svg:`<path id="ec1" d="M30 90 l20 0 l6 -30 l6 50 l6 -20 l10 0 l6 -30 l6 50 l6 -20 l10 0 l6 -30 l6 50 l6 -20 l10 0 l6 -30 l6 50 l6 -20 l10 0" fill="none" stroke="${RED}" stroke-width="3"/>
 <path id="ec2" d="M250 90 h60" fill="none" stroke="${Y}" stroke-width="3" style="opacity:0"/><path id="ec3" d="M310 90 l30 0 l6 -40 l6 60 l6 -20 l40 0 l6 -40 l6 60 l6 -20 l30 0" fill="none" stroke="${GR}" stroke-width="3" style="opacity:0"/>
 ${T(120,40,"SVT 190/นาที",{id:"svt1",fs:12,c:RED})}${T(280,40,"หยุดชั่ววินาที",{id:"svt2",fs:12,c:Y,h:1})}${T(400,40,"Sinus",{id:"svt3",fs:12,c:GR,h:1})}
 ${N("vq",240,170,360,"",{s:MU,fs:12,ht:28,tid:"vqt"})}${LAB("v")}`,
 steps:[
 {c:"SVT: วงจร <b>re-entry</b> วิ่งผ่าน AV node วนไม่หยุด",run:A=>{A.txt("#vqt","ลอง vagal maneuver ก่อน");SAY(A,"v","วงจรวน","");}},
 {c:"<b>Adenosine 6 mg IV push เร็ว + flush 20 mL</b> · t½ < 10 วินาที",run:A=>{A.txt("#vqt","เตือนผู้ป่วย: รู้สึกจะตายไม่กี่วินาที");SAY(A,"v","ฉีดเร็ว","ไม่หาย 12 mg");}},
 {c:"<b>A₁</b> บล็อก AV node ชั่ววินาที → ECG แบน → วงจรขาด",run:A=>{A.on("#ec2",300).on("#svt2",300);A.txt("#vqt","asystole ชั่วคราว คาดได้");SAY(A,"v","รีเซ็ต","");}},
 {c:"กลับเป็น <b>sinus rhythm</b> · ห้ามหอบหืดรุนแรง และ AF ใน WPW",run:A=>{A.on("#ec3",400).on("#svt3",300);A.txt("#vqt","dipyridamole ลดเป็น 3 mg · theophylline ฤทธิ์ลด");SAY(A,"v","หายแล้ว","");}}]},

{tp:"vf",t:"ยามที่ปิดทุกประตู",
 svg:`${N("f1",80,50,120,"ช็อก 1",{s:Y,fs:12,ht:28})}${N("f2",240,50,120,"ช็อก 2",{s:Y,fs:12,ht:28})}${N("f3",400,50,120,"ช็อก 3",{s:Y,fs:12,ht:28})}
 ${N("f4",240,110,330,"Epinephrine 1 mg + amiodarone 300 mg",{s:GR,fs:12,ht:28,h:1})}${N("f5",240,156,330,"ช็อก 5: amiodarone 150 mg",{s:GR,fs:12,ht:28,h:1})}
 ${N("f6",130,206,200,"ลด warfarin ครึ่ง",{s:OR,fs:12,ht:26,h:1})}${N("f7",350,206,200,"ลด digoxin ครึ่ง",{s:OR,fs:12,ht:26,h:1})}${LAB("f")}`,
 steps:[
 {c:"VF/pVT: <b>CPR + ช็อกไฟฟ้า</b> เป็นหลัก",run:A=>{A.pulse("#f1");A.later(400,A=>A.pulse("#f2")).later(800,A=>A.pulse("#f3"));SAY(A,"f","ช็อกก่อน","");}},
 {c:"หลังช็อกครั้งที่ 3: <b>epinephrine 1 mg</b> + <b>amiodarone 300 mg IV</b> (ตาม ERC)",run:A=>{A.on("#f4",400);SAY(A,"f","ช็อกไม่หาย","lidocaine 1–1.5 mg/kg เป็นทางเลือก");}},
 {c:"หลังช็อกครั้งที่ 5: <b>amiodarone 150 mg</b>",run:A=>{A.on("#f5",400);SAY(A,"f","ขนาดที่สอง","");}},
 {c:"ใช้ต่อระยะยาว: ยับยั้ง CYP2C9 P-gp → <b>ลด warfarin และ digoxin ครึ่ง</b> · t½ 40–55 วัน",run:A=>{A.on("#f6",300).on("#f7",300);SAY(A,"f","ยาตีกันนาน","ปอด ไทรอยด์ ตับ");}}]},

{tp:"mg",t:"ผ้าห่มดับไฟ",
 svg:`${[[2,4,GR,"ช่วงรักษา"],[5,6,OR,"reflex หาย"],[6,7.5,RED,"หายใจช้า"],[7.5,8,"#8B0000","หัวใจหยุด"]].map(z=>`<rect x="${40+z[0]/8*400}" y="60" width="${(z[1]-z[0])/8*400}" height="40" fill="${z[2]}" opacity=".35"/>${z[0]===7.5?T(440,50,z[3],{fs:11,c:"#FFB3B3",a:"end"}):T(40+(z[0]+z[1])/16*400,120,z[3],{fs:11,c:z[2]===GR?GR:"#FFB3B3"})}`).join("")}
 <rect x="40" y="60" width="400" height="40" fill="none" stroke="${MU}" stroke-width="2"/><line id="ml" x1="200" y1="52" x2="200" y2="108" stroke="${Y}" stroke-width="4"/>
 ${N("mq",240,180,340,"",{s:MU,fs:12,ht:28,tid:"mqt"})}${LAB("m")}`,
 steps:[
 {c:"MgSO₄: eclampsia <b>4–6 g</b> แล้ว <b>1–2 g/h</b> · torsades 2 g · หอบหืด 2 g",run:A=>{SAY(A,"m","คลุมให้สงบ","");}},
 {c:"ลองเอง: ลากระดับ Mg²⁺ ในเลือด (โดยประมาณ หน่วย mmol/L)",run:A=>{SAY(A,"m","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"Mg²⁺ (mmol/L)",min:1,max:8,step:0.5,v:3,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const x=40+v/8*400;const l=svg.querySelector("#ml");l.setAttribute("x1",x);l.setAttribute("x2",x);
   const z=v<2?"ต่ำกว่าช่วงกันชัก":v<=4?"กันชักได้":v<6?"patellar reflex หาย":v<7.5?"หายใจช้า":"หัวใจหยุด";tx(svg,"#mqt",v>=5?"หยุด Mg · calcium gluconate":"ตรวจ reflex RR ปัสสาวะทุกชั่วโมง");
   svg.querySelector("#mq rect").setAttribute("stroke",v>=5?RED:GR);tx(svg,"#mn",`${v} mmol/L`);tx(svg,"#md",z);
   return `${v} mmol/L: <b>${z}</b> · ตัวเลขโดยประมาณ`;}}},

{tp:"rev",t:"ไล่ผู้เช่าออกจากห้อง",
 svg:`${meter("rm1",50,"การหายใจ",GR)}${meter("rm2",84,"เสี่ยงชัก",RED)}${N("r1",240,140,340,"",{s:MU,fs:12.5,ht:30,tid:"r1t"})}${N("r2",240,190,340,"",{s:MU,fs:12,ht:28,tid:"r2t"})}${LAB("r")}`,
 steps:[
 {c:"Naloxone แข่งจับ <b>μ</b> · flumazenil แข่งจับ <b>BZD site</b> · ทั้งคู่อยู่สั้น",run:A=>{SAY(A,"r","ยาแก้ฤทธิ์","");}},
 {c:"ลองเอง: เลือกสถานการณ์",run:A=>{SAY(A,"r","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"สถานการณ์",o:["Heroin + naloxone","Methadone + naloxone 2 h ต่อมา","Midazolam หัตถการ + flumazenil","กิน TCA + BZD + flumazenil"],v:1,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;bar(svg,"rm1",[90,30,90,70][v],100,270);bar(svg,"rm2",[5,5,5,90][v],100,270);svg.querySelector("#rm1").setAttribute("fill",v===1?RED:GR);
   tx(svg,"#r1t",["ฟื้นในไม่กี่นาที","กลับซึม หายใจช้า","ตื่นจากการง่วง","ชักที่คุมยาก"][v]);tx(svg,"#r2t",["เฝ้าดู · ระวังอาการถอน","ซ้ำหรือหยด naloxone","0.2 mg IV แล้ว 0.1–0.2 mg","ห้าม flumazenil ใน overdose ไม่ทราบชนิด"][v]);
   svg.querySelector("#r1 rect").setAttribute("stroke",v%2?RED:GR);tx(svg,"#rn","");tx(svg,"#rd","");
   return ["<b>Heroin</b>: naloxone 0.4 mg ได้ผลดี","<b>Methadone</b> ยาวกว่า naloxone → กดการหายใจซ้ำ","<b>Flumazenil</b> เหมาะกับ BZD จากหัตถการ","<b>TCA</b> ร่วม: flumazenil → ชัก"][v];}}},

{tp:"apap",t:"ส่งฟองน้ำใหม่",
 svg:`${N("a1",90,50,130,"Paracetamol",{s:Y,fs:12,ht:28})}${AR("aa",155,50,205,50)}${N("a2",260,50,100,"CYP2E1",{s:OR,fs:12,ht:28})}${AR("ab",310,50,350,50)}${N("a3",400,50,100,"NAPQI",{s:RED,fs:12,ht:28})}
 ${N("a4",400,110,120,"Glutathione",{s:GR,fs:12,ht:28})}${meter("am",160,"ตับรอด",GR)}${N("aq",240,212,340,"",{s:MU,fs:12,ht:28,tid:"aqt"})}${LAB("a")}`,
 steps:[
 {c:"Paracetamol ขนาดสูง → <b>NAPQI</b> มากเกิน <b>glutathione</b> → ตับตาย · NAC เติม glutathione",run:A=>{A.pulse("#a3");SAY(A,"a","ฟองน้ำอิ่ม","");}},
 {c:"ลองเอง: ลากเวลาที่เริ่ม NAC หลังกิน (แบบจำลองแนวโน้ม)",run:A=>{SAY(A,"a","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"ชั่วโมงหลังกิน",min:0,max:24,step:1,v:6,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const p=v<=8?98:Math.max(40,98-(v-8)*3.6);bar(svg,"am",p,100,270);svg.querySelector("#am").setAttribute("fill",v<=8?GR:v<=16?OR:RED);
   tx(svg,"#aqt",v<=8?"ป้องกันตับได้เกือบทั้งหมด":"ยังต้องให้ NAC แต่ได้ผลลดลง");tx(svg,"#an",`เริ่มที่ ${v} h`);tx(svg,"#ad","150 mg/kg/1 h → 50/4 h → 100/16 h");
   return v<=8?"<b>≤ 8 h</b>: ได้ผลดีที่สุด":"<b>> 8 h</b>: เซลล์ตับเสียไปแล้วบางส่วน · ตัวเลขเป็นแนวโน้มโดยประมาณ";}}},

{tp:"alc",t:"ปิดโรงงานแปรรูป",
 svg:`${N("l1",80,50,120,"Methanol",{s:Y,fs:12,ht:28})}${AR("la",140,50,190,50)}${N("l2",250,50,110,"ADH",{s:OR,fs:12,ht:28})}${X("lx",250,30,10)}${AR("lb",305,50,345,50)}${N("l3",405,50,120,"Formic acid",{s:RED,fs:12,ht:28,tid:"l3t"})}
 ${N("l4",250,110,190,"Fomepizole · ethanol",{s:GR,fs:12,ht:28,h:1})}${N("l5",240,170,360,"TCA: QRS > 100 ms",{s:PU,fs:12,ht:28,h:1})}${N("l6",240,212,360,"NaHCO₃ 1–2 mmol/kg",{s:BL,fs:12,ht:28,h:1})}${LAB("l")}`,
 steps:[
 {c:"Methanol ไม่เป็นพิษเอง · <b>ADH</b> เปลี่ยนเป็น <b>formic acid</b> → ตาบอด acidosis",run:A=>{SAY(A,"l","โรงงานผลิตพิษ","ethylene glycol → oxalate ไตวาย");}},
 {c:"<b>Fomepizole</b> ยับยั้ง ADH · <b>ethanol</b> แย่งจับ ADH แรงกว่า 10–20 เท่า",run:A=>{A.on("#lx",300).on("#l4",400);A.txt("#l3t","ไม่เกิดกรด");SAY(A,"l","ปิดโรงงาน","รายรุนแรงฟอกเลือด");}},
 {c:"<b>TCA overdose</b>: ปิด Na⁺ channel → QRS กว้าง",run:A=>{A.on("#l5",400);SAY(A,"l","พิษอีกแบบ","");}},
 {c:"<b>NaHCO₃</b>: Na⁺ และภาวะด่างแก้ Na⁺ channel · ห้ามผสมกับ calcium ในสายเดียว",run:A=>{A.on("#l6",400);SAY(A,"l","แก้ด้วย Na⁺","salicylate: ทำให้ปัสสาวะด่าง");}}]},

{tp:"k",t:"ระเบิดเวลา K⁺",
 svg:`${meter("km1",50,"K⁺ ในเลือด",RED)}${meter("km2",84,"เสี่ยงหัวใจ",OR)}${meter("km3",118,"K⁺ ในเซลล์ (ย้ายแล้ว)",BL)}${N("kq",240,176,340,"",{s:MU,fs:12,ht:28,tid:"kqt"})}${N("kw",240,214,340,"",{s:MU,fs:11.5,ht:26,tid:"kwt"})}${LAB("k")}`,
 steps:[
 {c:"K⁺ สูง: 3 ขั้น <b>ปกป้องหัวใจ → ย้ายเข้าเซลล์ → ขับออก</b>",run:A=>{SAY(A,"k","ระเบิดเวลา","");}},
 {c:"ลองเอง: เลือกขั้นการรักษา (แบบจำลอง)",run:A=>{SAY(A,"k","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"ขั้น",o:["ยังไม่รักษา","Calcium gluconate","+ insulin-dextrose · salbutamol","+ ขับ K⁺ ออก"],v:1,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;bar(svg,"km1",[7.5,7.5,5.8,4.8][v]-3,5,270);bar(svg,"km2",[95,30,20,10][v],100,270);bar(svg,"km3",[0,0,70,10][v],100,270);
   tx(svg,"#kqt",["ECG: peaked T · QRS กว้าง","10% 10–30 mL IV ใน 5–10 นาที","Insulin 10 U + glucose 25 g · salbutamol 10–20 mg","Binder · diuretic · ฟอกเลือด"][v]);
   tx(svg,"#kwt",["","ไม่ได้ลด K⁺","น้ำตาลต่ำถึง 6 h · K⁺ กลับได้","K⁺ ออกจากร่างกายจริง"][v]);tx(svg,"#kn",`K⁺ ~${[7.5,7.5,5.8,4.8][v]} mmol/L`);tx(svg,"#kd","");
   return ["หัวใจเสี่ยงหยุดเต้น","<b>Calcium</b>: ใส่เกราะให้หัวใจ K⁺ ยังเท่าเดิม","<b>Insulin salbutamol</b>: ย้าย K⁺ เข้าเซลล์ชั่วคราว","<b>ขับออก</b>: แก้ที่ต้นเหตุ"][v];}}},

{tp:"name",t:"ต่อจิ๊กซอว์ชื่อยาฉุกเฉิน",
 svg:`${[0,1,2].map(i=>`<g id="m${i}"><rect x="${30+i*142}" y="52" width="136" height="54" rx="12" fill="#13294A" stroke="${[BL,Y,GR][i]}" stroke-width="3"/><text id="mp${i}" x="${98+i*142}" y="86" font-size="20" font-weight="700" fill="${[BL,Y,GR][i]}" text-anchor="middle">${["epi","","nephrine"][i]}</text></g><g id="me${i}" style="opacity:0">${AR("ma"+i,98+i*142,112,98+i*142,134,{c:[BL,Y,GR][i]})}<text id="mt${i}" x="${98+i*142}" y="152" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">${["เหนือ","—","ไต"][i]}</text></g>`).join("")}
 <g id="mr" style="opacity:0"><rect x="40" y="176" width="400" height="56" rx="14" fill="#0B1626" stroke="${OR}" stroke-width="2"/><text id="mr1" x="240" y="200" font-size="13.5" font-weight="700" fill="${OR}" text-anchor="middle">ฮอร์โมนจากต่อมหมวกไต</text><text id="mr2" x="240" y="221" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">1:1,000 IM · 1:10,000 IV</text></g>
 ${T(240,34,"Epinephrine",{id:"mh",fs:17,fw:700})}${LAB("nm")}`,
 steps:[
 {c:"แยกชื่อเป็นชิ้น",run:A=>{A.pulse("#m2");SAY(A,"nm","ขั้นที่ 1 · แยกชิ้น","");}},
 {c:"แปลแต่ละชิ้น",run:A=>{A.on("#me0").later(350,A=>A.on("#me1")).later(700,A=>A.on("#me2"));SAY(A,"nm","ขั้นที่ 2 · แปลความหมาย","");}},
 {c:"จากชื่อ เดา<b>กลุ่มและจุดจำ</b>",run:A=>{A.on("#mr",700);SAY(A,"nm","ขั้นที่ 3 · เดาผล","");}},
 {c:"ลองเอง: เลือกยาตัวอื่น เดาก่อนอ่านเฉลย",run:A=>{SAY(A,"nm","ลองเดาก่อน","");}}],
 ctl:{k:"pick",l:"เลือกชื่อยา",o:["Epinephrine","Norepinephrine","Amiodarone","Lidocaine","Naloxone","Vasopressin"],v:0,go:3,
  set:(svg,v,live,cur)=>{const D=[["Epinephrine",["epi","","nephrine"],["เหนือ","—","ไต"],"ฮอร์โมนจากต่อมหมวกไต","1:1,000 IM · 1:10,000 IV","-ephrine = catecholamine"],
   ["Norepinephrine",["nor","epi","nephrine"],["ไม่มี methyl","เหนือ","ไต"],"α₁ เด่น","ตัวแรกใน septic shock","nor- = ไม่มี N-methyl"],
   ["Amiodarone",["ami","od","arone"],["amine","iodine","class III"],"ปิด K⁺ channel","ปอด ไทรอยด์ · ลด warfarin","-arone = class III"],
   ["Lidocaine",["lido","","caine"],["ชื่อเฉพาะ","—","ยาชา"],"ปิด Na⁺ channel","พิษ: lipid emulsion","-caine = ยาชา"],
   ["Naloxone",["nal","","oxone"],["N-allyl","—","opioid antagonist"],"แข่งจับ μ","อยู่สั้นกว่า opioid","-loxone = opioid antagonist"],
   ["Vasopressin",["vaso","","pressin"],["หลอดเลือด","—","บีบ"],"V₁ หดหลอดเลือด","0.03 U/min คงที่","-pressin = vasopressin analog"]][cur===3?v:0];
   tx(svg,"#mh",D[0]);[0,1,2].forEach(i=>{tx(svg,"#mp"+i,D[1][i]);tx(svg,"#mt"+i,D[2][i]);});tx(svg,"#mr1",D[3]);tx(svg,"#mr2",D[4]);return cur===3?`<b>${D[0]}</b>: ${D[5]}`:END;}}}
];
})();
