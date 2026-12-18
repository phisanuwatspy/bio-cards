/* ▶ Animations in Explore · DRUG CITY 02 Infection · ANS.c02 (see anim-kit-2.js) */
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

ANS.c02=[
{tp:"tgt",t:"ยาแต่ละกลุ่มยิงตรงไหนในแบคทีเรีย",
 svg:`<rect x="40" y="30" width="300" height="196" rx="90" fill="#13294A" stroke="${GR}" stroke-width="7" id="tw"/><rect x="54" y="44" width="272" height="168" rx="78" fill="none" stroke="${MU}" stroke-width="2" stroke-dasharray="5 4"/>
 <path id="tdna" d="M120 128 q20 -50 60 -30 q40 22 10 52 q-30 28 -60 6 q-20 -14 -10 -28" fill="none" stroke="${PU}" stroke-width="4"/>
 <g id="tr"><ellipse cx="262" cy="98" rx="30" ry="18" fill="${OR}" stroke="#0F1E33" stroke-width="2"/><ellipse cx="262" cy="126" rx="22" ry="13" fill="${Y}" stroke="#0F1E33" stroke-width="2"/></g>
 <g id="tf">${N("tff",258,182,82,"folate",{s:BL,fs:11.5,ht:24})}</g>
 ${T(410,56,"ผนัง",{fs:12.5,c:GR,id:"l1",h:1})}${T(410,98,"50S",{fs:12.5,c:OR,id:"l2",h:1})}${T(410,130,"30S",{fs:12.5,c:Y,id:"l3",h:1})}${T(410,160,"DNA",{fs:12.5,c:PU,id:"l4",h:1})}${T(410,190,"folate",{fs:12.5,c:BL,id:"l5",h:1})}
 ${X("x1",340,70,12)}${X("x2",292,98,12)}${X("x3",284,128,12)}${X("x4",150,96,12)}${X("x5",300,182,12)}${LAB("t")}`,
 steps:[
 {c:"แบคทีเรียมี 5 อย่างที่ต่างจากเซลล์คน: <b>ผนัง peptidoglycan</b> · ribosome <b>50S</b> และ <b>30S</b> · <b>DNA gyrase</b> · การสร้าง <b>folate</b>",run:A=>{A.on("#l1").on("#l2").on("#l3").on("#l4").on("#l5");SAY(A,"t","เป้าที่คนไม่มี","ยาจึงเลือกยิงเชื้อได้");}},
 {c:"ลองเอง: เลือกยา แล้วดูว่ายิงเป้าไหน",run:A=>{SAY(A,"t","เลือกยาด้านล่าง","");}}],
 ctl:{k:"pick",l:"เลือกยา",o:["Amoxicillin","Azithromycin","Gentamicin","Ciprofloxacin","TMP-SMX"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;[1,2,3,4,5].forEach(i=>op(svg,"#x"+i,i===v+1?1:0));
   const R=[["ผนังเซลล์","β-lactam จับ PBP → ผนังแตก · bactericidal"],["50S","อุด exit tunnel · bacteriostatic"],["30S","อ่าน mRNA ผิด · bactericidal"],["DNA gyrase","ตรึง enzyme บน DNA ที่ถูกตัด"],["Folate 2 ขั้น","SMX ปิด DHPS · TMP ปิด DHFR"]][v];tx(svg,"#tn",R[0]);tx(svg,"#td",R[1]);
   return ["<b>Amoxicillin</b> → ผนังเซลล์ · ไม่ได้ผลกับ Mycoplasma ที่ไม่มีผนัง","<b>Azithromycin</b> → 50S · ดีกับเชื้อในเซลล์ (atypical)","<b>Gentamicin</b> → 30S · ต้องใช้ O₂ ขนเข้าเซลล์ จึงไม่ได้ผลกับ anaerobe","<b>Ciprofloxacin</b> → DNA gyrase · DNA ขาดสองสาย","<b>TMP-SMX</b> → ปิดถนน folate สองด่านต่อกัน"][v];}}},

{tp:"pen",t:"β-lactam ทำให้ผนังแตก",
 svg:`<g id="pm">${[0,1,2,3,4,5].map(i=>`<line x1="${60+i*44}" y1="60" x2="${60+i*44}" y2="200" stroke="${GR}" stroke-width="5"/>`).join("")}${[0,1,2,3].map(j=>[0,1,2,3,4].map(i=>`<line class="pk" x1="${60+i*44}" y1="${80+j*38}" x2="${104+i*44}" y2="${80+j*38}" stroke="${Y}" stroke-width="4"/>`).join("")).join("")}</g>
 <g id="pbp"><path d="M390 110 l30 -18 l10 16 l-30 18z M390 130 l30 18 l10 -16 l-30 -18z" fill="${OR}" stroke="#0F1E33" stroke-width="2"/></g>${T(410,170,"PBP",{fs:13,c:OR})}
 ${C("pa","amox",450,232,.42,1)}
 ${T(190,40,"peptidoglycan",{fs:12,c:GR,id:"pt"})}${LAB("p")}`,
 steps:[
 {c:"ผนังแบคทีเรียคือ <b>ตาข่าย peptidoglycan</b> · <b>PBP</b> เป็นช่างเย็บเส้นขวาง (cross-link)",run:A=>{A.pulse("#pbp");SAY(A,"p","ตาข่ายที่ต้องซ่อมตลอด","PBP เย็บ · autolysin ตัด");}},
 {c:"<b>Amoxicillin</b> ใช้วง β-lactam จับ serine ของ PBP <b>ถาวร</b>",run:A=>{A.on("#pa").to("#pa",-40,-60,900).later(900,A=>A.rot("#pbp",-20,410,120,500));SAY(A,"p","β-lactam จับ PBP","ช่างโดนกาวติดมือ");}},
 {c:"ไม่มีใครเย็บเส้นขวางใหม่ แต่ <b>autolysin</b> ยังตัดของเก่าต่อ → ตาข่ายมีรู",run:A=>{A.off(".pk",900);SAY(A,"p","ผนังบางลง","เส้นขวางหายไปทีละเส้น");}},
 {c:"น้ำดันจากข้างใน → <b>osmotic lysis</b> → เซลล์แตก = <b>bactericidal</b> และได้ผลเฉพาะตอนเชื้อกำลังโต",run:A=>{A.swing("#pm",-2,2,170,130,700);SAY(A,"p","เซลล์แตก","ต้องให้ระดับยาเหนือ MIC นาน (time-dependent)");}}]},

{tp:"blact",t:"กรรไกร β-lactamase กับตัวล่อ",
 svg:`<rect x="330" y="40" width="20" height="190" rx="8" fill="${GR}"/>${T(340,256,"ผนัง/PBP",{fs:11.5,c:GR})}
 <g id="bs"><circle cx="196" cy="128" r="9" fill="none" stroke="${RED}" stroke-width="4"/><circle cx="196" cy="152" r="9" fill="none" stroke="${RED}" stroke-width="4"/><path d="M203 122 L246 146 M203 158 L246 134" stroke="${RED}" stroke-width="5" stroke-linecap="round"/></g>${T(214,188,"β-lactamase",{fs:12,c:RED,id:"bl"})}
 <g id="bdg">${N("bdn",70,140,104,"Amoxicillin",{s:Y,fs:12})}</g><g id="bcv" style="opacity:0">${N("bcn",70,84,104,"Clavulanate",{s:PU,fs:12})}</g>
 <g id="ok" style="opacity:0"><circle cx="390" cy="140" r="20" fill="${GR}"/><path d="M380 140 l7 7 l14 -14" stroke="#0F1E33" stroke-width="4" fill="none" stroke-linecap="round"/></g>${X("no",390,140,18)}${LAB("b")}`,
 steps:[
 {c:"เชื้อที่ดื้อส่วนใหญ่มี <b>β-lactamase</b> = กรรไกรตัดวง β-lactam",run:A=>{A.pulse("#bs");SAY(A,"b","กรรไกรรออยู่","ระหว่างยากับผนัง");}},
 {c:"Amoxicillin เดินผ่านกรรไกร → ถูกตัด → <b>ไม่ถึง PBP</b>",run:A=>{A.to("#bdg",130,0,1000).later(1000,A=>{A.fill("#bdn rect","#4A2A2A");A.on("#no");});SAY(A,"b","ยาถูกตัด","ฆ่าเชื้อไม่ได้");}},
 {c:"ลองเอง: เลือกยาและเชื้อ แล้วดูว่ายาไปถึงผนังไหม",run:A=>{SAY(A,"b","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"ยา + เชื้อ",o:["Amoxicillin","Amox + clavulanate","Cloxacillin · MSSA","Ceftriaxone · ESBL","Meropenem · ESBL"],v:0,go:2,
  set:(svg,v,live,cur)=>{if(cur!==2)return END;const ok=[0,1,1,0,1][v];op(svg,"#ok",ok);op(svg,"#no",ok?0:1);op(svg,"#bcv",v===1?1:0);
   const nm=["Amoxicillin","Amoxicillin","Cloxacillin","Ceftriaxone","Meropenem"][v];tx(svg,"#bdn text",nm);svg.querySelector("#bdn rect").setAttribute("fill",ok?"#13294A":"#4A2A2A");
   svg.querySelector("#bdg").style.transform=ok?"translate(150px,0px)":"translate(130px,0px)";svg.querySelector("#bs").style.transform=v===1?"translate(-110px,-40px)":ok?"translate(0px,-70px)":"";
   tx(svg,"#bl",["β-lactamase","ติดอยู่กับ clavulanate","penicillinase","ESBL","ESBL"][v]);
   tx(svg,"#bn",ok?"ยาถึง PBP · ผนังแตก":"ยาถูกตัด · ดื้อยา");tx(svg,"#bd","");
   return ["β-lactamase ตัด amoxicillin → <b>ดื้อ</b>","<b>Clavulanate</b> เป็นตัวล่อ จับกรรไกรถาวร → amoxicillin เดินผ่านได้","Side chain ใหญ่ของ <b>cloxacillin</b> บังจาก penicillinase → ฆ่า MSSA ได้","<b>ESBL</b> ตัด cephalosporin รุ่น 3 ได้ → ceftriaxone ไม่ได้ผล","<b>Meropenem</b> ทน ESBL → ใช้กับเชื้อ ESBL แต่เก็บไว้ใช้เมื่อจำเป็น"][v];}}},

{tp:"ceph",t:"บันไดรุ่นของ β-lactam",
 svg:`${["Gram +","Gram −","Pseudomonas","ESBL","MRSA"].map((l,i)=>`${T(108,58+i*38,l,{fs:12.5,a:"end"})}<rect x="118" y="${44+i*38}" width="240" height="20" rx="10" fill="rgba(255,255,255,.1)"/><rect id="cb${i}" x="118" y="${44+i*38}" width="0" height="20" rx="10" fill="${[GR,BL,PU,OR,RED][i]}"/>`).join("")}
 ${T(420,90,"",{id:"cg",fs:15,fw:700,c:Y})}${T(420,114,"",{id:"cs",fs:12,c:"#BFD3EE"})}${LAB("c")}`,
 steps:[
 {c:"Cephalosporin แบ่งเป็น <b>รุ่น</b> · ยิ่งรุ่นสูง ยิ่งครอบคลุม <b>Gram-negative</b> · carbapenem กว้างที่สุด",run:A=>{SAY(A,"c","บันไดรุ่น","เลือกยาด้านล่างเพื่อดูแถบ");}},
 {c:"ลองเอง: เลือกยา แล้วดูแถบการครอบคลุม (ความยาวแถบเป็นการเปรียบเทียบคร่าว ๆ)",run:A=>{SAY(A,"c","เลือกยาด้านล่าง","");}}],
 ctl:{k:"pick",l:"เลือกยา",o:["Cephalexin","Ceftriaxone","Cefepime","Meropenem"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const W=[[90,30,0,0,0],[70,85,0,0,0],[75,90,80,0,0],[80,100,85,95,0]][v];W.forEach((w,i)=>svg.querySelector("#cb"+i).setAttribute("width",(w*2.4).toFixed(0)));
   tx(svg,"#cg",["รุ่น 1","รุ่น 3","รุ่น 4","Carbapenem"][v]);tx(svg,"#cs",["กิน · q6–12h","OD · เข้า CSF","IV · q8–12h","IV · q8h"][v]);tx(svg,"#cn",["Cephalexin","Ceftriaxone","Cefepime","Meropenem"][v]);tx(svg,"#cd","MRSA: ไม่ครอบคลุม");
   return ["รุ่น 1 เก่ง <b>Gram-positive</b>: cellulitis · UTI คนท้อง","รุ่น 3: Gram-negative ดี · <b>meningitis</b> · gonorrhea · แพ้ ESBL","รุ่น 4: เพิ่ม <b>Pseudomonas</b> · febrile neutropenia · ลดขนาดตามไต","<b>ทน ESBL</b> · กว้างที่สุด · แต่ยังไม่ครอบคลุม MRSA"][v];}}},

{tp:"mac",t:"อุดปากอุโมงค์ 50S และเบรก CYP3A4",
 svg:`<path d="M60 70 Q60 40 110 40 H230 Q270 40 270 80 V120 Q270 150 230 150 H110 Q60 150 60 120Z" fill="${OR}" stroke="#0F1E33" stroke-width="2"/>${T(110,66,"50S",{fs:14,c:"#0F1E33",fw:700})}
 <path d="M60 160 Q60 150 100 150 H230 Q262 150 262 168 V180 Q262 200 230 200 H100 Q60 200 60 180Z" fill="${Y}" stroke="#0F1E33" stroke-width="2"/>${T(100,186,"30S",{fs:13,c:"#0F1E33",fw:700})}
 <rect x="190" y="40" width="26" height="70" fill="#0F1E33"/>${P("mp","M203 108 V40 Q203 18 240 18 H300")}
 <g id="mm" style="opacity:0"><rect x="186" y="50" width="34" height="22" rx="6" fill="${PK}" stroke="#0F1E33" stroke-width="2"/></g>
 <g id="mc" style="opacity:0"><rect x="320" y="146" width="140" height="84" rx="14" fill="#13294A" stroke="${BL}" stroke-width="2"/>${T(390,168,"ตับ · CYP3A4",{fs:12,c:BL})}<rect x="336" y="182" width="108" height="16" rx="8" fill="rgba(255,255,255,.12)"/><rect id="ms" x="336" y="182" width="30" height="16" rx="8" fill="${GR}"/><rect id="ms2" x="336" y="182" width="104" height="16" rx="8" fill="${RED}" style="opacity:0"/>${T(390,220,"ระดับ simvastatin",{fs:11.5,c:MU})}</g>${LAB("m")}`,
 steps:[
 {c:"ribosome สร้างโปรตีน แล้วสายโปรตีนออกทาง <b>exit tunnel ของ 50S</b>",run:A=>{A.flow("mp",{n:5,col:GR,r:5,ms:2200,loop:true});SAY(A,"m","สายพานโปรตีน","ออกทางอุโมงค์ของ 50S");}},
 {c:"<b>Macrolide</b> จอดขวางอุโมงค์ → โปรตีนต่อยาวไม่ได้ → <b>bacteriostatic</b>",run:A=>{A.on("#mm",600).pulse("#mm");SAY(A,"m","อุโมงค์ถูกอุด","clindamycin จับใกล้ ๆ ตรงนี้ด้วย");}},
 {c:"ยาสะสมในเซลล์คนมาก → ดีกับเชื้อที่อยู่ในเซลล์ (<b>atypical</b>) · azithro t½ ~68 h จึงให้แค่ 3–5 วัน",run:A=>{SAY(A,"m","ดีกับ atypical","Mycoplasma · Chlamydia · Legionella");}},
 {c:"แต่ <b>clarithromycin</b> ยังเบรก <b>CYP3A4</b> ที่ตับ → simvastatin, colchicine สะสมจนเป็นพิษ",run:A=>{A.on("#mc",600).later(700,A=>A.on("#ms2",600));SAY(A,"m","Clarithromycin เบรก CYP3A4","ระดับยาอื่นพุ่ง");}}]},

{tp:"r30",t:"30S: ปิดช่องรับ หรือ อ่านผิด",
 svg:`<rect x="40" y="40" width="400" height="200" rx="40" fill="#13294A" stroke="${MU}" stroke-width="3" id="rc"/>${T(70,64,"เซลล์แบคทีเรีย",{fs:11.5,c:MU,a:"start",id:"rcl"})}
 <path d="M150 120 Q150 100 180 100 H260 Q290 100 290 120 V150 Q290 170 260 170 H180 Q150 170 150 150Z" fill="${Y}" stroke="#0F1E33" stroke-width="2"/>${T(220,140,"30S",{fs:14,c:"#0F1E33",fw:700})}
 <g id="rt"><path d="M330 70 v28 m-10 -8 l10 10 l10 -10" stroke="${GR}" stroke-width="4" fill="none"/>${T(330,62,"tRNA",{fs:11.5,c:GR})}</g>
 <g id="rdx" style="opacity:0"><rect x="252" y="92" width="44" height="18" rx="6" fill="${BL}" stroke="#0F1E33" stroke-width="2"/>${T(274,105,"doxy",{fs:11,c:"#0F1E33",fw:700})}</g>
 <g id="rp"><rect x="30" y="130" width="22" height="34" rx="5" fill="${GR}"/></g>${T(41,184,"O₂ pump",{fs:11,c:GR})}
 <g id="rg" style="opacity:0">${N("rgn",52,108,84,"Gentamicin",{s:PK,fs:11})}</g>${X("rx",41,146,10)}${LAB("r")}`,
 steps:[
 {c:"<b>Doxycycline</b> นั่งที่ A-site ของ 30S → aminoacyl-<b>tRNA</b> เข้าไม่ได้ → bacteriostatic",run:A=>{A.on("#rdx").to("#rt",0,-14,600);SAY(A,"r","ปิดช่องรับ","doxycycline · bacteriostatic");}},
 {c:"<b>Gentamicin</b> ต้องเข้าเซลล์ผ่านการขนส่งที่ใช้ <b>O₂</b> แล้วทำให้ 30S <b>อ่าน mRNA ผิด</b> → bactericidal",run:A=>{A.off("#rdx").on("#rg").to("#rg",158,84,1100);SAY(A,"r","อ่านผิด","ได้โปรตีนผิดรูปไปแทรก membrane");}},
 {c:"ลองเอง: เปลี่ยนชนิดเชื้อ แล้วดูว่า gentamicin เข้าเซลล์ได้ไหม",run:A=>{SAY(A,"r","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"ชนิดเชื้อ",o:["Aerobic Gram-negative","Anaerobe"],v:0,go:2,
  set:(svg,v,live,cur)=>{if(cur!==2)return END;op(svg,"#rx",v);svg.querySelector("#rg").style.transform=v?"translate(0px,0px)":"translate(158px,84px)";svg.querySelector("#rp rect").setAttribute("fill",v?"#5B6577":GR);tx(svg,"#rcl",v?"anaerobe":"aerobic Gram-negative");
   tx(svg,"#rn",v?"เข้าเซลล์ไม่ได้":"เข้าเซลล์ได้");tx(svg,"#rd",v?"ไม่มี O₂ ปั๊มไม่ทำงาน":"ใช้ O₂ ขนยาเข้า");
   return v?"Anaerobe ไม่ใช้ O₂ → ปั๊มไม่ทำงาน → <b>gentamicin ไม่ได้ผล</b> · ใช้ metronidazole แทน":"Aerobe มีปั๊มที่ใช้ O₂ → gentamicin เข้าได้ → <b>ฆ่าเชื้อ</b> และมี post-antibiotic effect";}}},

{tp:"fq",t:"FQ ตรึงกรรไกร DNA และถูกแม่เหล็กดูด",
 svg:`<circle cx="120" cy="120" r="66" fill="none" stroke="${PU}" stroke-width="6"/><circle id="fdna" cx="120" cy="120" r="66" fill="none" stroke="${RED}" stroke-width="6" stroke-dasharray="60 14" style="opacity:0"/><g id="fg"><rect x="158" y="96" width="56" height="48" rx="10" fill="${OR}" stroke="#0F1E33" stroke-width="2"/>${T(186,124,"gyrase",{fs:11,c:"#0F1E33",fw:700})}</g>
 <g id="ff" style="opacity:0"><circle cx="186" cy="166" r="12" fill="${BL}" stroke="#0F1E33" stroke-width="2"/>${T(186,170,"FQ",{fs:10.5,c:"#0F1E33",fw:700})}</g>
 <g id="fgut" style="opacity:0"><rect x="290" y="44" width="170" height="80" rx="16" fill="#3A2A1E" stroke="${OR}" stroke-width="2"/>${T(375,64,"กระเพาะ · ลำไส้",{fs:11.5,c:OR})}<circle cx="330" cy="96" r="10" fill="${BL}"/><circle id="fca" cx="360" cy="96" r="10" fill="#E8EEF7"/>${T(360,100,"Ca",{fs:10,c:"#0F1E33",fw:700})}
 <rect x="300" y="160" width="150" height="20" rx="10" fill="rgba(255,255,255,.12)"/><rect id="fab" x="300" y="160" width="150" height="20" rx="10" fill="${GR}"/>${T(375,200,"ยาเข้าเลือด",{fs:11.5,c:MU})}${T(375,152,"",{id:"fpc",fs:13,fw:700,c:Y})}</g>${LAB("f")}`,
 steps:[
 {c:"<b>DNA gyrase</b> ตัด DNA เพื่อคลายเกลียว แล้วต่อกลับ",run:A=>{A.rot("#fg",360,120,120,1800);SAY(A,"f","Gyrase ตัดแล้วต่อ","ช่วยคลายเกลียว DNA");}},
 {c:"<b>FQ</b> เข้าจับตอนที่ DNA ถูกตัด → enzyme <b>ค้าง</b> ต่อกลับไม่ได้ → DNA ขาดสองสาย → bactericidal",run:A=>{A.on("#ff").to("#ff",0,-6,700).on("#fdna",500);SAY(A,"f","ตรึงไว้ตอนตัด","DNA ขาด · concentration-dependent");}},
 {c:"หมู่ COOH + C=O ของ FQ จับ <b>Ca/Mg/Fe/Zn</b> ในลำไส้ได้ด้วย",run:A=>{A.on("#fgut",600);SAY(A,"f","Chelation","ยาที่ถูกจับไม่ดูดซึม");}},
 {c:"ลองเอง: ลากเวลาระหว่าง cipro กับยาลดกรด แล้วดูยาเข้าเลือด (แบบจำลองคร่าว ๆ)",run:A=>{SAY(A,"f","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"กิน cipro ก่อนยาลดกรดกี่ชั่วโมง",min:0,max:6,step:0.5,v:0,go:3,
  set:(svg,v,live,cur)=>{if(cur!==3)return END;const pct=Math.round(100-85*Math.exp(-v/1.2));svg.querySelector("#fab").setAttribute("width",(1.5*pct).toFixed(0));svg.querySelector("#fab").setAttribute("fill",pct>80?GR:pct>50?Y:RED);
   tx(svg,"#fpc",`~${pct}%`);svg.querySelector("#fca").style.transform=v<1?"translate(-18px,0px)":"translate(40px,0px)";tx(svg,"#fn",v?`ห่าง ${v} ชั่วโมง`:"กินพร้อมกัน");tx(svg,"#fd","");
   return v<1?"กินพร้อมกัน → ยาถูกจับ ดูดซึมเหลือน้อยมาก <b>รักษาไม่หาย</b>":v<2?"ยังห่างไม่พอ":"ห่างพอแล้ว · คำแนะนำ: cipro ก่อน 2 h หรือหลัง 6 h";}}},

{tp:"mtf",t:"ระเบิดห้องมืด และด่าน folate 2 ด่าน",
 svg:`<g id="ma"><rect x="22" y="40" width="200" height="120" rx="24" fill="#1B1430" stroke="${PU}" stroke-width="2"/>${T(122,62,"anaerobe",{fs:12,c:PU})}<path d="M70 120 q20 -24 40 0 t40 0" stroke="${MU}" stroke-width="4" fill="none" id="mdna"/>
 <g id="mno">${N("mnn",122,94,80,"–NO₂",{s:Y,fs:12,ht:24})}</g><g id="mr" style="opacity:0">${[[80,104],[150,108],[118,136]].map(([x,y])=>`<path d="M${x} ${y} l6 -10 l4 8 l8 -4 l-6 10 l6 6 l-10 0z" fill="${RED}"/>`).join("")}</g></g>
 ${N("f1",290,40,70,"PABA",{s:MU,fs:11.5,ht:24})}${AR("fa1",290,54,290,74)}${N("f2",290,88,70,"DHPS",{s:OR,fs:11.5,ht:24})}${AR("fa2",290,102,290,122)}${N("f3",290,136,96,"Dihydrofolate",{s:MU,fs:11,ht:24})}${AR("fa3",290,150,290,170)}${N("f4",290,184,70,"DHFR",{s:OR,fs:11.5,ht:24})}${AR("fa4",290,198,290,218)}${N("f5",290,232,110,"Tetrahydrofolate",{s:GR,fs:11,ht:24})}
 <g id="sm" style="opacity:0">${N("smn",404,88,64,"SMX",{s:BL,fs:12,ht:24})}</g><g id="tm" style="opacity:0">${N("tmn",404,184,64,"TMP",{s:BL,fs:12,ht:24})}</g>${X("fx1",340,88,10)}${X("fx2",340,184,10)}${LAB("m")}`,
 steps:[
 {c:"<b>Metronidazole</b> เข้าเซลล์ได้ทุกชนิด แต่เฉพาะ <b>anaerobe/protozoa</b> ที่ reduce หมู่ nitro ได้",run:A=>{A.pulse("#mno");SAY(A,"m","Prodrug","รอให้ถูก reduce");}},
 {c:"Nitro ถูก reduce เป็น <b>radical</b> → DNA ขาด · ใน aerobe ไม่เกิด จึงไม่ได้ผล",run:A=>{A.on("#mr",500).fill("#mdna",RED).swing("#mr",-6,6,118,120,700);SAY(A,"m","ระเบิดในห้องมืด","anaerobe · amoeba · Trichomonas");}},
 {c:"<b>SMX</b> หน้าตาเหมือน PABA → ปิด <b>DHPS</b> ด่านแรก",run:A=>{A.on("#sm").on("#fx1").fill("#f3 rect","#2A2A3A");SAY(A,"m","ด่านที่ 1","sulfonamide เลียนแบบ PABA");}},
 {c:"<b>TMP</b> ปิด <b>DHFR</b> ด่านที่สอง → ไม่มี tetrahydrofolate สร้าง DNA (synergy)",run:A=>{A.on("#tm").on("#fx2").fill("#f5 rect","#2A2A3A");SAY(A,"m","ด่านที่ 2","ปิดสองด่านต่อกัน = sequential blockade");}}]},

{tp:"oth",t:"เป้าเฉพาะของรา ไวรัส และวัณโรค",
 svg:`<g id="o1"><circle cx="90" cy="110" r="58" fill="#2A1F3A" stroke="${PU}" stroke-width="5" stroke-dasharray="${"10 0"}" id="o1m"/>${T(90,106,"เชื้อรา",{fs:12.5})}${T(90,124,"ergosterol",{fs:11,c:PU})}</g>
 <g id="o2"><circle cx="240" cy="110" r="48" fill="#13294A" stroke="${BL}" stroke-width="3"/>${[0,1,2,3,4,5,6,7].map(i=>`<line x1="${240+48*Math.cos(i*.785)}" y1="${110+48*Math.sin(i*.785)}" x2="${240+62*Math.cos(i*.785)}" y2="${110+62*Math.sin(i*.785)}" stroke="${BL}" stroke-width="3"/>`).join("")}${T(240,106,"Influenza",{fs:12})}${T(240,124,"neuraminidase",{fs:10.5,c:BL})}</g>
 <g id="o3"><rect x="340" y="80" width="116" height="60" rx="30" fill="#3A2E14" stroke="${Y}" stroke-width="6" id="o3m"/>${T(398,106,"TB",{fs:12.5})}${T(398,124,"mycolic acid",{fs:10.5,c:Y})}</g>
 ${X("ox1",132,72,12)}${X("ox2",286,72,12)}${X("ox3",446,82,12)}${LAB("o")}`,
 steps:[
 {c:"เชื้อที่ไม่ใช่แบคทีเรียทั่วไปมีจุดเฉพาะ: เชื้อรามี <b>ergosterol</b> · ไวรัสไข้หวัดใหญ่ใช้ <b>neuraminidase</b> · วัณโรคมีเสื้อเกราะ <b>mycolic acid</b>",run:A=>{A.pulse("#o1").pulse("#o2").pulse("#o3");SAY(A,"o","เป้าเฉพาะ 3 แบบ","");}},
 {c:"ลองเอง: เลือกยา แล้วดูว่าปิดเป้าไหน",run:A=>{SAY(A,"o","เลือกยาด้านล่าง","");}}],
 ctl:{k:"pick",l:"เลือกยา",o:["Fluconazole","Oseltamivir","Isoniazid"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;[1,2,3].forEach(i=>{op(svg,"#ox"+i,i===v+1?1:0);op(svg,"#o"+i,i===v+1?1:.35);});
   svg.querySelector("#o1m").setAttribute("stroke-dasharray",v===0?"8 8":"10 0");svg.querySelector("#o3m").setAttribute("stroke-width",v===2?2:6);
   tx(svg,"#on",["Fluconazole → CYP51","Oseltamivir → neuraminidase","Isoniazid → InhA"][v]);tx(svg,"#od",["membrane รั่ว · fungistatic","ไวรัสใหม่หลุดจากเซลล์ไม่ได้","เสื้อเกราะบางลง"][v]);
   return ["ไม่มี <b>ergosterol</b> → membrane รั่ว · vaginal candida 150 mg ครั้งเดียว · ยับยั้ง CYP2C9/3A4 ของคนด้วย","neuraminidase ตัดเชือกปล่อยไวรัส ยาจึงทำให้<b>ไวรัสติดอยู่</b> · เริ่มใน 48 h","KatG กระตุ้นยา → ยับยั้ง <b>InhA</b> → ไม่มี mycolic acid · ให้ pyridoxine ด้วย"][v];}}},

{tp:"pkpd",t:"ฆ่าตามเวลา หรือ ฆ่าตามความแรง",
 svg:`<line x1="50" y1="224" x2="460" y2="224" stroke="${MU}" stroke-width="2"/><line x1="50" y1="30" x2="50" y2="224" stroke="${MU}" stroke-width="2"/>${T(56,26,"ระดับยา",{fs:11.5,c:MU,a:"start"})}${T(456,244,"24 h",{fs:11,c:MU,a:"end"})}${T(50,244,"0",{fs:11,c:MU})}
 <line x1="50" y1="170" x2="460" y2="170" stroke="${GR}" stroke-width="2.5" stroke-dasharray="7 5" id="kmic"/>${T(456,162,"MIC",{fs:12,c:GR,a:"end"})}
 <path id="kc" d="M50 224" stroke="${Y}" stroke-width="3.5" fill="none"/><path id="kf" d="M50 224" fill="rgba(95,211,154,.18)" stroke="none"/>${LAB("k")}`,
 steps:[
 {c:"เส้นประคือ <b>MIC</b> ความเข้มข้นต่ำสุดที่หยุดเชื้อได้",run:A=>{A.pulse("#kmic");SAY(A,"k","MIC","เส้นที่ต้องเอาชนะ");}},
 {c:"ลองเอง: เลือกยาและวิธีให้ ดูกราฟ 24 ชั่วโมง (แบบจำลอง)",run:A=>{SAY(A,"k","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"ยาและวิธีให้",o:["Amoxicillin q8h","Amoxicillin วันละครั้ง","Gentamicin วันละครั้ง","Gentamicin แบ่ง q8h"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const X0=50,W=410,Y0=224,mic=54;const cfg=[[8,1,110,1],[24,3,110,1],[24,1,180,2.5],[8,1,70,2.5]][v];const [iv,_,peak,k]=cfg;
   let d="",f="",above=0;for(let t=0;t<=24;t+=.25){const tt=t%iv;const c=peak*Math.exp(-tt*k*0.693/(v<2?1.2:2.5));if(c>mic)above+=.25;const x=X0+t/24*W,y=Y0-c;d+=(t?"L":"M")+x.toFixed(1)+" "+y.toFixed(1)+" ";f+=(t?"L":"M")+x.toFixed(1)+" "+Math.min(y,Y0-mic).toFixed(1)+" ";}
   svg.querySelector("#kc").setAttribute("d",d);svg.querySelector("#kf").setAttribute("d",f+`L${X0+W} ${Y0-mic} L${X0} ${Y0-mic}Z`);
   const pct=Math.round(above/24*100),cm=(Math.max(...[peak])/mic).toFixed(1);tx(svg,"#kn",v<2?`%T > MIC ≈ ${pct}%`:`Cmax/MIC ≈ ${cm}`);tx(svg,"#kd",["β-lactam · time-dependent","β-lactam · time-dependent","aminoglycoside · concentration-dependent","aminoglycoside · concentration-dependent"][v]);
   return ["ให้ทุก 8 h → ระดับยาเหนือ MIC เกือบทั้งวัน → <b>ฆ่าเชื้อได้ดี</b>","วันละครั้ง → ยาตกใต้ MIC เกือบทั้งวัน → <b>รักษาล้มเหลว</b> แม้ขนาดต่อวันเท่าเดิม","peak สูงครั้งเดียว → <b>Cmax/MIC สูง</b> ฆ่าเร็ว · ช่วงต่ำทำให้ไตและหูได้พัก · เชื้อยังหยุดโตจาก PAE","แบ่งเป็นสามครั้ง peak ต่ำลง ฆ่าเชื้อได้น้อยกว่า และ trough ไม่ต่ำพอ → พิษมากขึ้น"][v];}}},

{tp:"name",t:"ต่อจิ๊กซอว์ชื่อยาต้านเชื้อ",
 svg:`${[0,1,2].map(i=>`<g id="m${i}"><rect x="${30+i*142}" y="52" width="136" height="54" rx="12" fill="#13294A" stroke="${[BL,Y,GR][i]}" stroke-width="3"/><text id="mp${i}" x="${98+i*142}" y="86" font-size="20" font-weight="700" fill="${[BL,Y,GR][i]}" text-anchor="middle">${["amo","xi","cillin"][i]}</text></g><g id="me${i}" style="opacity:0">${AR("ma"+i,98+i*142,112,98+i*142,134,{c:[BL,Y,GR][i]})}<text id="mt${i}" x="${98+i*142}" y="152" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">${["amino","hydroxy","penicillin"][i]}</text></g>`).join("")}
 <g id="mr" style="opacity:0"><rect x="40" y="176" width="400" height="56" rx="14" fill="#0B1626" stroke="${OR}" stroke-width="2"/><text id="mr1" x="240" y="200" font-size="13.5" font-weight="700" fill="${OR}" text-anchor="middle">วง β-lactam + –NH₂</text><text id="mr2" x="240" y="221" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">จับ PBP · ผ่าน porin ของ Gram-negative ได้</text></g>
 ${T(240,34,"Amoxicillin",{id:"mh",fs:17,fw:700})}${LAB("m")}`,
 steps:[
 {c:"แยกชื่อเป็นชิ้น: <b>amo · xi · cillin</b>",run:A=>{A.pulse("#m0");SAY(A,"m","ขั้นที่ 1 · แยกชิ้น","");}},
 {c:"แปลแต่ละชิ้นเป็น <b>โครงสร้าง</b>",run:A=>{A.on("#me0").later(350,A=>A.on("#me1")).later(700,A=>A.on("#me2"));SAY(A,"m","ขั้นที่ 2 · แปลเป็นโครงสร้าง","");}},
 {c:"จากโครงสร้าง เดา <b>ฤทธิ์และผลข้างเคียง</b>",run:A=>{A.on("#mr",700);SAY(A,"m","ขั้นที่ 3 · เดาผล","");}},
 {c:"ลองเอง: เลือกยาตัวอื่น เดาก่อนอ่านเฉลย",run:A=>{SAY(A,"m","ลองเดาก่อน","");}}],
 ctl:{k:"pick",l:"เลือกชื่อยา",o:["Amoxicillin","Ceftriaxone","Ciprofloxacin","Clarithromycin","Metronidazole"],v:0,go:3,
  set:(svg,v,live,cur)=>{const D=[["Amoxicillin",["amo","xi","cillin"],["amino","hydroxy","penicillin"],"วง β-lactam + –NH₂","จับ PBP · ผ่าน porin ของ Gram-negative ได้","-cillin = penicillin"],
   ["Ceftriaxone",["cef","tri","axone"],["cephalosporin","triazine","side chain"],"triazine เป็นกรด จับโปรตีนสูง","t½ ยาว → OD · ขับทางน้ำดี · จับ Ca²⁺","cef- = cephalosporin"],
   ["Ciprofloxacin",["cipro","flox","acin"],["cyclopropyl","fluoroquinolone","quinolone acid"],"COOH + C=O จับ Mg²⁺","จับ gyrase ผ่าน Mg²⁺ · ถูก antacid จับด้วย","-floxacin = FQ"],
   ["Clarithromycin",["clari","thro","mycin"],["6-O-methyl","erythromycin","Streptomyces"],"6-O-methyl ทนกรด · N(CH₃)₂","CYP3A4 จับแล้วติด → ยับยั้งแรง","-thromycin = macrolide"],
   ["Metronidazole",["metro","nida","zole"],["methyl","nitroimidazole","azole ring"],"5-NO₂ ถูก reduce","เฉพาะ anaerobe/protozoa · radical ทำลาย DNA","-nidazole = nitroimidazole"]][cur===3?v:0];
   tx(svg,"#mh",D[0]);[0,1,2].forEach(i=>{tx(svg,"#mp"+i,D[1][i]);tx(svg,"#mt"+i,D[2][i]);});tx(svg,"#mr1",D[3]);tx(svg,"#mr2",D[4]);return cur===3?`<b>${D[0]}</b>: ${D[5]}`:END;}}}
];
})();
