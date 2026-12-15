/* ▶ Animations in Explore · Biochem Final · ANS.bfNN = [scene] (engine: anim-kit-1.js)
   scene = {at:topicId, t, s, an (analogy), svg (viewBox 480×300), steps:[{c, d, run(A)}]} · facts from each chapter's slides */
window.ANS=window.ANS||{};
(function(){
const W="#E8EEF7",M="#9FB4D3",Y="#FFD36A",G="#7FD6A8",B="#7FB8FF",R="#F27D7D",V="#B79CF2",C="#6FD3D3",O="#F2A541",D="#0F1E33";
const st=o=>{const a=[];if(o.h)a.push("opacity:0");if(o.t)a.push(`transform:translate(${o.t[0]}px,${o.t[1]}px)`);return a.length?` style="${a.join(";")}"`:"";};
const T=(x,y,t,o={})=>`<text x="${x}" y="${y}" font-size="${o.fs||13}" font-weight="${o.fw||600}" fill="${o.c||W}" text-anchor="${o.a||"middle"}"${o.id?` id="${o.id}"`:""}${st(o)}>${t}</text>`;
const BX=(id,x,y,w,h,lab,o={})=>`<g id="${id}"${st(o)}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r==null?10:o.r}" fill="${o.f||"#1B3354"}" stroke="${o.s||B}" stroke-width="2"${o.dash?' stroke-dasharray="5 4"':""}/>${lab?T(x+w/2,y+(o.ly==null?h/2+5:o.ly),lab,{fs:o.fs||13,c:o.lc||W}):""}</g>`;
const PL=(id,cx,cy,w,lab,col,o={})=>`<g id="${id}"${st(o)}><rect x="${cx-w/2}" y="${cy-13}" width="${w}" height="26" rx="13" fill="${col}" stroke="${D}" stroke-width="1.5"/>${T(cx,cy+4.5,lab,{fs:o.fs||12,fw:700,c:D})}</g>`;
const DOT=(id,cx,cy,lab,col,o={})=>`<g id="${id}"${st(o)}><circle cx="${cx}" cy="${cy}" r="${o.r||13}" fill="${col}" stroke="${D}" stroke-width="1.5"/>${T(cx,cy+4,lab,{fs:o.fs||10.5,fw:700,c:D})}</g>`;
const AR=(id,x1,y1,x2,y2,o={})=>{const c=o.c||M,a=Math.atan2(y2-y1,x2-x1),L=8,p=t=>`${(x2-L*Math.cos(a+t)).toFixed(1)},${(y2-L*Math.sin(a+t)).toFixed(1)}`;
 return `<g id="${id}"${st(o)}><line x1="${x1}" y1="${y1}" x2="${(x2-6*Math.cos(a)).toFixed(1)}" y2="${(y2-6*Math.sin(a)).toFixed(1)}" stroke="${c}" stroke-width="${o.w||2}"${o.dash?' stroke-dasharray="5 4"':""}/><polygon points="${x2},${y2} ${p(0.45)} ${p(-0.45)}" fill="${c}"/></g>`;};
const P=(id,d)=>`<path id="${id}" d="${d}" fill="none" stroke="none"/>`;
const X=(id,x,y,o={})=>`<g id="${id}"${st(o)}><circle cx="${x}" cy="${y}" r="12" fill="${R}" stroke="${D}" stroke-width="1.5"/><path d="M${x-5} ${y-5}L${x+5} ${y+5}M${x+5} ${y-5}L${x-5} ${y+5}" stroke="${D}" stroke-width="3" stroke-linecap="round"/></g>`;
window.BFH={W,M,Y,G,B,R,V,C,O,D,T,BX,PL,DOT,AR,P,X};

/* ================= บท 6 · Nucleic acid ================= */
ANS.bf06=[
{at:"comp",t:"ต่อ nucleotide ทีละชิ้น",s:"3, 6",an:"เหมือนต่อเลโก้: base + น้ำตาล = nucleoside · เติม phosphate 1, 2, 3 ก้อน = NMP → NDP → NTP",
 svg:`${T(240,30,"nucleotide = base + pentose + phosphate",{fs:14,c:M})}
 ${PL("n1b",100,80,80,"Base (A)",G)}${PL("n1s",185,150,80,"Ribose",O)}
 ${PL("n1p1",255,250,46,"P",Y)}${PL("n1p2",315,250,46,"P",Y)}${PL("n1p3",375,250,46,"P",Y)}
 ${T(255,285,"phosphate",{fs:12,c:M,id:"n1tray"})}
 <g id="n1k1" style="opacity:0"><line x1="125" y1="150" x2="145" y2="150" stroke="${W}" stroke-width="3"/></g>
 <g id="n1k2" style="opacity:0"><line x1="225" y1="150" x2="232" y2="150" stroke="${W}" stroke-width="3"/></g>
 ${T(285,158,"~",{fs:22,c:Y,id:"n1a1",h:1})}${T(345,158,"~",{fs:22,c:Y,id:"n1a2",h:1})}
 ${T(240,205,"",{fs:15,c:Y,id:"n1lab"})}
 ${T(440,118,"พลังงาน!",{fs:13,c:Y,id:"n1e",h:1})}`,
 steps:[
 {c:"ชิ้นส่วน 3 อย่าง: <b>base</b> (A G C T U) · <b>pentose</b> (ribose / deoxyribose) · <b>phosphate</b>",run:A=>A.hl("#n1b,#n1s,#n1p1")},
 {c:"base + pentose = <b>nucleoside</b> (ยังไม่มี phosphate)",run:A=>{A.to("#n1b",-15,70).on("#n1k1").txt("#n1lab","Nucleoside").on("#n1lab");}},
 {c:"เติม phosphate 1 ตัว = <b>nucleotide (NMP)</b> เช่น AMP",run:A=>{A.to("#n1p1",0,-100).on("#n1k2").txt("#n1lab","NMP · เช่น AMP").off("#n1tray");}},
 {c:"เติมอีก 1 ตัว = <b>NDP</b> (ADP) · ต่อกันด้วย <b>anhydride bond</b> (~)",run:A=>{A.to("#n1p2",0,-100).on("#n1a1").txt("#n1lab","NDP · เช่น ADP");}},
 {c:"เติมตัวที่ 3 = <b>NTP</b> (ATP) · anhydride bond = <b>high-energy bond</b>",run:A=>{A.to("#n1p3",0,-100).on("#n1a2").txt("#n1lab","NTP · เช่น ATP").hl("#n1a1,#n1a2");}},
 {c:"ตัด phosphate ปลายออก: ATP → ADP + Pi <b>ปล่อยพลังงาน</b> ให้เซลล์ใช้",run:A=>{A.to("#n1p3",40,-100).off("#n1a2").on("#n1e").txt("#n1lab","ATP → ADP + Pi").pulse("#n1e");}}
 ]},
{at:"dna",t:"เกลียวคู่: จับคู่เบส → แยกสาย → กลับมาจับ",s:"9, 11–15",an:"เหมือนซิป: G≡C มีฟัน 3 ซี่ แยกยากกว่า A=T ที่มี 2 ซี่ · ยิ่ง GC มาก ยิ่งต้องใช้ความร้อนมาก (Tm สูง)",
 svg:(()=>{const top=["A","G","C","T","G"],bot=["T","C","G","A","C"],xs=[100,170,240,310,380];let s=T(240,30,"",{fs:14,c:Y,id:"d2note"});
  s+=`<g id="d2top"><line x1="70" y1="95" x2="410" y2="95" stroke="${O}" stroke-width="5" stroke-linecap="round"/>${T(52,100,"5′",{c:O})}${T(428,100,"3′",{c:O})}`;
  top.forEach((b,i)=>s+=`<line x1="${xs[i]}" y1="95" x2="${xs[i]}" y2="115" stroke="${O}" stroke-width="3"/>`+PL("d2t"+i,xs[i],128,40,b,b==="G"||b==="C"?B:G));
  s+=`</g><g id="d2bot"><line x1="70" y1="225" x2="410" y2="225" stroke="${O}" stroke-width="5" stroke-linecap="round"/>${T(52,230,"3′",{c:O})}${T(428,230,"5′",{c:O})}`;
  bot.forEach((b,i)=>s+=`<line x1="${xs[i]}" y1="205" x2="${xs[i]}" y2="225" stroke="${O}" stroke-width="3"/>`+PL("d2b"+i,xs[i],192,40,b,b==="G"||b==="C"?B:G));
  s+=`</g><g id="d2hb" style="opacity:0">`;
  top.forEach((b,i)=>{const n=(b==="G"||b==="C")?3:2;for(let k=0;k<n;k++){const x=xs[i]+(k-(n-1)/2)*9;s+=`<line x1="${x}" y1="145" x2="${x}" y2="175" stroke="${W}" stroke-width="2" stroke-dasharray="3 3"/>`;}});
  s+=`</g>${T(240,268,"A=T 2 H-bond · G≡C 3 H-bond",{fs:13,c:M,id:"d2leg",h:1})}`;
  s+=AR("d2ar1",150,72,330,72,{c:Y,h:1})+AR("d2ar2",330,252,150,252,{c:Y,h:1});
  s+=`<g id="d2heat" style="opacity:0"><rect x="8" y="118" width="34" height="64" rx="8" fill="${R}"/>${T(25,155,"🔥",{fs:16})}</g>`;
  return s;})(),
 steps:[
 {c:"DNA 2 สาย · แกน = <b>sugar–phosphate</b> (สีส้ม) · เบสยื่นเข้าด้านใน",run:A=>A.hl("#d2top line,#d2bot line")},
 {c:"เบสจับคู่ด้วย H-bond: <b>A=T 2 พันธะ</b> · <b>G≡C 3 พันธะ</b> (คู่สีฟ้าแน่นกว่า)",run:A=>{A.on("#d2hb").on("#d2leg");}},
 {c:"สองสายวิ่ง<b>สวนทางกัน (antiparallel)</b>: สายบน 5′→3′ · สายล่าง 3′→5′",run:A=>{A.on("#d2ar1").on("#d2ar2");}},
 {c:"ให้ความร้อน → H-bond ขาด → แยกเป็นสายเดี่ยว (<b>denature</b>) · ดูด UV ที่ 260 nm มากขึ้น = <b>hyperchromism</b>",d:3200,run:A=>{A.off("#d2hb").off("#d2ar1").off("#d2ar2").on("#d2heat").to("#d2top",0,-40).to("#d2bot",0,40).txt("#d2note","A260 ↑ · Tm = แยก 50%").on("#d2note");}},
 {c:"ลดอุณหภูมิช้าๆ → จับคู่กลับ (<b>renature / annealing</b>) · GC มาก → Tm สูง",run:A=>{A.off("#d2heat").to("#d2top",0,0).to("#d2bot",0,0).later(700,B=>B.on("#d2hb")).txt("#d2note","annealing · GC มาก = Tm สูง");}}
 ]},
{at:"det",t:"Gel electrophoresis: DNA วิ่งไปขั้วบวก",s:"24–25",an:"เหมือนวิ่งฝ่าป่าทึบ: ชิ้นเล็กลอดง่าย วิ่งได้ไกลกว่าชิ้นใหญ่",
 svg:(()=>{let s=`<rect x="130" y="48" width="230" height="222" rx="10" fill="#1B3354" stroke="${M}" stroke-width="2"/>${T(245,38,"ขั้วลบ (−)",{fs:13,c:R})}${T(245,290,"ขั้วบวก (+)",{fs:13,c:B})}`;
  [180,245,310].forEach((x,i)=>{s+=`<rect x="${x-20}" y="58" width="40" height="8" rx="2" fill="${D}"/>`;});
  const bands=[["g3a",180,0],["g3b",180,1],["g3c",180,2],["g3d",245,1],["g3e",310,0],["g3f",310,2]];
  bands.forEach(b=>s+=`<rect id="${b[0]}" x="${b[1]-18}" y="66" width="36" height="7" rx="3" fill="${Y}" style="opacity:0"/>`);
  s+=T(115,116,"ใหญ่",{fs:12,c:M,a:"end",id:"g3l1",h:1})+T(115,176,"กลาง",{fs:12,c:M,a:"end",id:"g3l2",h:1})+T(115,246,"เล็ก",{fs:12,c:M,a:"end",id:"g3l3",h:1});
  s+=AR("g3ar",400,80,400,250,{c:B,h:1})+T(420,170,"DNA⁻",{fs:12,c:B,id:"g3dl",h:1,a:"start"});
  return s;})(),
 steps:[
 {c:"แผ่น gel มีบ่อ (well) อยู่ฝั่ง<b>ขั้วลบ (−)</b>",run:A=>A.hl("rect")},
 {c:"หยอด DNA ลงบ่อ · DNA มี<b>ประจุลบ</b>จาก phosphate",run:A=>A.on("#g3a,#g3b,#g3c,#g3d,#g3e,#g3f")},
 {c:"เปิดไฟ → DNA วิ่งไป<b>ขั้วบวก (+)</b>",d:3000,run:A=>{A.on("#g3ar").on("#g3dl").to("#g3a",0,40,1800).to("#g3b",0,100,1800).to("#g3c",0,170,1800).to("#g3d",0,100,1800).to("#g3e",0,40,1800).to("#g3f",0,170,1800);}},
 {c:"ชิ้น<b>เล็ก</b>วิ่งได้<b>ไกล</b>กว่า → แยกตามขนาด · polyacrylamide &lt; 500 bp · agarose 1,000–2,000 bp",run:A=>{A.on("#g3l1").on("#g3l2").on("#g3l3").hl("#g3c,#g3f");}}
 ]}
];

/* ================= บท 7 · DNA · RNA · Protein ================= */
ANS.bf07=[
{at:"rep",t:"Replication fork ทีละเอนไซม์",s:"33–40",an:"เหมือนแกะซิปแล้วทาสี: สายหนึ่งทาต่อเนื่อง (leading) อีกสายต้องถอยทาทีละท่อน (lagging) แล้วใช้เทป (ligase) ต่อ",
 svg:`<g id="r1dup"><line x1="320" y1="142" x2="465" y2="142" stroke="${O}" stroke-width="4"/><line x1="320" y1="158" x2="465" y2="158" stroke="${O}" stroke-width="4"/></g>
 <path d="M320 142 C290 120 280 92 250 90 L30 90" fill="none" stroke="${O}" stroke-width="4"/>
 <path d="M320 158 C290 180 280 208 250 210 L30 210" fill="none" stroke="${O}" stroke-width="4"/>
 ${T(440,128,"oriC",{fs:12,c:M})}${T(40,78,"template",{fs:11,c:M,a:"start"})}
 ${PL("r1hel",318,150,76,"Helicase",B,{h:1})}${PL("r1gyr",420,182,66,"Gyrase",B,{h:1})}
 ${DOT("r1s1",200,90,"SSB",C,{h:1,r:12,fs:8.5})}${DOT("r1s2",120,90,"SSB",C,{h:1,r:12,fs:8.5})}${DOT("r1s3",200,210,"SSB",C,{h:1,r:12,fs:8.5})}
 <rect id="r1pl" x="50" y="102" width="22" height="7" rx="3" fill="${R}" style="opacity:0"/>
 <line id="r1lead" x1="72" y1="105" x2="290" y2="105" stroke="${G}" stroke-width="5" stroke-linecap="round" style="opacity:0"/>
 ${PL("r1p3",95,128,62,"pol III",G,{h:1})}
 <g id="r1lag" style="opacity:0">${[[60,140],[150,222],[232,292]].map((f,i)=>`<line x1="${f[0]}" y1="195" x2="${f[1]-16}" y2="195" stroke="${G}" stroke-width="5" stroke-linecap="round"/><rect class="r1pr" x="${f[1]-16}" y="191" width="18" height="7" rx="3" fill="${R}"/>`).join("")}${T(176,180,"Okazaki fragments",{fs:12,c:G})}</g>
 <g id="r1fix" style="opacity:0">${[[124,150],[206,232],[276,292]].map(f=>`<line x1="${f[0]}" y1="195" x2="${f[1]}" y2="195" stroke="${G}" stroke-width="5"/>`).join("")}</g>
 ${PL("r1p1",120,250,56,"pol I",Y,{h:1})}${PL("r1lig",215,250,64,"Ligase",Y,{h:1})}
 ${T(380,250,"",{fs:13,c:Y,id:"r1n"})}`,
 steps:[
 {c:"จุดเริ่ม replication = <b>oriC</b> · โปรตีน <b>DnaA</b> มาจับก่อน",run:A=>A.hl("#r1dup")},
 {c:"<b>Helicase</b> แยกสาย → เกิด fork · <b>gyrase</b> (topo II) คลาย supercoil ด้านหน้า · <b>SSB</b> กันสายเดี่ยวกลับมาจับ",run:A=>{A.on("#r1hel").on("#r1gyr").on("#r1s1").on("#r1s2").on("#r1s3");}},
 {c:"<b>Primase</b> วาง <b>RNA primer</b> (แดง) เป็นจุดเริ่ม · DNA pol เริ่มเองไม่ได้",run:A=>{A.on("#r1pl").txt("#r1n","primer 10–60 nt");}},
 {c:"<b>DNA pol III</b> สร้าง <b>leading strand</b> ต่อเนื่อง 5′→3′ ไปทางเดียวกับ fork",d:3000,run:A=>{A.off("#r1s1").off("#r1s2").on("#r1p3").draw("#r1lead",1800).to("#r1p3",160,0,1800).txt("#r1n","leading = ต่อเนื่อง");}},
 {c:"<b>Lagging strand</b> สร้างเป็นท่อน <b>Okazaki</b> (1,000–2,000 nt) ทีละท่อน ทิศสวน fork · แต่ละท่อนมี primer",run:A=>{A.off("#r1s3").on("#r1lag").txt("#r1n","lagging = เป็นท่อน");}},
 {c:"<b>DNA pol I</b> ตัด primer แล้วเติม DNA แทน · <b>DNA ligase</b> เชื่อมรอยต่อ → สายใหม่ต่อเนื่อง",run:A=>{A.on("#r1p1").on("#r1lig").later(600,B=>{B.off(".r1pr").off("#r1pl").on("#r1fix");}).txt("#r1n","semiconservative");}}
 ]},
{at:"tl",t:"Translation: ribosome อ่าน codon",s:"53–56",an:"เหมือนสายพานประกอบรถ: mRNA = ใบสั่ง · tRNA = รถขนชิ้นส่วน (amino acid) มาตาม codon",
 svg:`<line x1="40" y1="250" x2="440" y2="250" stroke="${O}" stroke-width="4"/>${T(28,255,"5′",{c:O})}${T(452,255,"3′",{c:O})}
 ${T(120,274,"AUG",{fs:13,c:O})}${T(180,274,"GCU",{fs:13,c:O})}${T(240,274,"UUC",{fs:13,c:O})}${T(300,274,"UAA",{fs:13,c:O})}
 <g id="t2rib"><rect x="30" y="118" width="180" height="142" rx="28" fill="#24456E" fill-opacity=".75" stroke="${B}" stroke-width="2"/>${T(60,243,"E",{fs:13,c:M})}${T(120,243,"P",{fs:13,c:M})}${T(180,243,"A",{fs:13,c:M})}</g>
 ${PL("t2r1",120,215,52,"UAC",C)}${DOT("t2m",120,175,"Met",Y,{r:16})}
 ${PL("t2r2",180,215,52,"CGA",C,{h:1,t:[0,-170]})}${DOT("t2a",180,175,"Ala",Y,{r:16,h:1,t:[0,-170]})}
 ${PL("t2r3",240,215,52,"AAG",C,{h:1,t:[0,-170]})}${DOT("t2f",240,175,"Phe",Y,{r:16,h:1,t:[0,-170]})}
 ${PL("t2rf",300,215,52,"RF",R,{h:1,t:[0,-170]})}
 ${T(380,60,"",{fs:13,c:Y,id:"t2n"})}`,
 steps:[
 {c:"mRNA จับ small subunit · <b>Met-tRNA</b> (anticodon UAC) อยู่ที่ <b>P site</b> ตรง start codon <b>AUG</b> · ใช้ GTP",run:A=>A.hl("#t2r1,#t2m")},
 {c:"aa-tRNA ตัวถัดไป (<b>Ala</b>, anticodon CGA) เข้า <b>A site</b> ตาม codon GCU",run:A=>{A.on("#t2r2,#t2a").to("#t2r2",0,0).to("#t2a",0,0);}},
 {c:"สร้าง <b>peptide bond</b>: Met ย้ายจาก P ไปต่อกับ Ala ที่ A site",run:A=>{A.to("#t2m",60,-36).txt("#t2n","Met–Ala");}},
 {c:"<b>Translocation</b>: ribosome เลื่อนไป 1 codon · tRNA ว่างไปอยู่ <b>E site</b> แล้วหลุดออก",run:A=>{A.to("#t2rib",60,0).to("#t2r1",-40,-110).later(500,B=>B.off("#t2r1"));}},
 {c:"<b>Phe</b>-tRNA เข้า A site → peptide bond อีกครั้ง → สายยาวขึ้นเป็น Met–Ala–Phe",d:3200,run:A=>{A.on("#t2r3,#t2f").to("#t2r3",0,0).to("#t2f",0,0).later(900,B=>{B.to("#t2m",120,-72).to("#t2a",60,-36);}).txt("#t2n","Met–Ala–Phe");}},
 {c:"ribosome เลื่อนจน <b>stop codon UAA</b> อยู่ที่ A site → <b>release factor</b> + H₂O ปลดสาย polypeptide ออก",d:3400,run:A=>{A.to("#t2rib",120,0).to("#t2r2",-40,-110).off("#t2r2").on("#t2rf").to("#t2rf",0,0).later(1000,B=>{B.to("#t2m",120,-112).to("#t2a",60,-76).to("#t2f",0,-40);}).txt("#t2n","ได้ polypeptide");}}
 ]},
{at:"op",t:"lac operon: เปิด–ปิดด้วย lactose และ glucose",s:"63–79",an:"repressor = ยามเฝ้าประตู · lactose มา = ยามหลีกทาง · CAP-cAMP = ปุ่มเร่ง กดเมื่อ glucose หมด",
 svg:`${T(240,34,"",{fs:15,c:Y,id:"o3st"})}
 ${BX("o3i",20,158,60,26,"lacI",{f:"#2A3E5C",s:M,fs:12})}
 ${BX("o3p",92,158,66,26,"P",{f:"#2A3E5C",s:B,fs:12})}${BX("o3o",158,158,52,26,"O",{f:"#2A3E5C",s:V,fs:12})}
 ${BX("o3z",210,158,82,26,"lacZ",{f:"#1F4A3A",s:G,fs:12})}${BX("o3y",292,158,80,26,"lacY",{f:"#1F4A3A",s:G,fs:12})}${BX("o3a",372,158,88,26,"lacA",{f:"#1F4A3A",s:G,fs:12})}
 ${PL("o3pol",125,136,70,"RNA pol",B,{h:1})}${PL("o3rep",184,206,82,"Repressor",V,{h:1})}
 ${PL("o3allo",360,100,90,"allolactose",Y,{h:1})}${PL("o3cap",92,100,82,"CAP-cAMP",O,{h:1})}
 <path id="o3m1" d="M214 246 q10 -8 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" fill="none" stroke="${C}" stroke-width="2" stroke-dasharray="4 4" style="opacity:0"/>
 <path id="o3m2" d="M214 246 q10 -8 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" fill="none" stroke="${C}" stroke-width="5" style="opacity:0"/>
 ${T(335,280,"mRNA → เอนไซม์ 3 ตัว",{fs:12,c:C,id:"o3ml",h:1})}`,
 steps:[
 {c:"<b>lacI</b> สร้าง repressor · <b>P</b> = promoter (RNA pol จับ) · <b>O</b> = operator (repressor จับ) · <b>lacZ Y A</b> = ยีนเอนไซม์",run:A=>A.hl("#o3p,#o3o")},
 {c:"<b>ไม่มี lactose</b>: repressor จับ operator → RNA pol ผ่านไม่ได้ → <b>ไม่ถอดรหัส</b>",run:A=>{A.on("#o3pol").on("#o3rep").txt("#o3st","ปิด").on("#o3st");}},
 {c:"<b>มี lactose</b> → เปลี่ยนเป็น <b>allolactose</b> (inducer) มาจับ repressor",d:3000,run:A=>{A.on("#o3allo").to("#o3allo",-90,106,1400).txt("#o3st","lactose มาแล้ว");}},
 {c:"repressor เปลี่ยนรูป <b>หลุดจาก operator</b> → RNA pol ถอดรหัส lacZ Y A ได้ (เปิด<b>น้อย</b> ถ้ายังมี glucose)",d:3000,run:A=>{A.to("#o3rep",150,-120).to("#o3allo",64,-14).later(800,B=>B.on("#o3m1").on("#o3ml")).txt("#o3st","เปิดน้อย (ยังมี glucose)");}},
 {c:"<b>Glucose หมด</b> → cAMP ↑ → <b>CAP-cAMP</b> จับใกล้ promoter → RNA pol ทำงานเต็มที่",run:A=>{A.off("#o3m1").on("#o3cap").on("#o3m2").txt("#o3st","เปิดเต็มที่").pulse("#o3cap");}},
 {c:"สรุป: <b>ปิด</b> = ไม่มี lactose · <b>เปิดน้อย</b> = lactose + glucose · <b>เปิดเต็มที่</b> = lactose + ไม่มี glucose",run:A=>A.hl("#o3cap,#o3pol")}
 ]}
];

/* ================= บท 8 · Metabolism ================= */
ANS.bf08=[
{at:"cat",t:"Catabolism 3 stages",s:"10–16",an:"เหมือนโรงงานรีไซเคิล: รื้อของชิ้นใหญ่ → หลอมเป็นวัตถุดิบเดียว (acetyl CoA) → เผาในเตา (TCA) ได้พลังงาน",
 svg:`${PL("c1a",110,42,96,"Protein",G)}${PL("c1b",250,42,124,"Polysaccharide",G)}${PL("c1c",395,42,70,"Fat",G)}
 ${AR("c1x1",110,58,110,90,{h:1})}${AR("c1x2",250,58,250,90,{h:1})}${AR("c1x3",395,58,395,90,{h:1})}
 ${PL("c1d",110,106,104,"Amino acid",C,{h:1})}${PL("c1e",250,106,84,"Glucose",C,{h:1})}${PL("c1f",395,106,124,"FA + glycerol",C,{h:1})}
 ${AR("c1y1",130,122,220,158,{h:1})}${AR("c1y2",250,122,250,156,{h:1})}${AR("c1y3",375,122,282,158,{h:1})}
 ${PL("c1g",250,172,108,"Acetyl CoA",Y,{h:1})}${AR("c1z",250,188,250,214,{h:1})}
 ${BX("c1t",195,216,110,40,"TCA + ox phos",{h:1,s:Y,fs:12})}
 ${PL("c1o1",110,236,104,"CO₂ H₂O NH₃",M,{h:1})}${PL("c1o2",395,236,96,"ATP มาก",Y,{h:1})}
 ${AR("c1w1",193,236,165,236,{h:1})}${AR("c1w2",307,236,345,236,{h:1})}
 ${T(28,90,"",{fs:12,c:B,id:"c1an"})}
 <g id="c1up" style="opacity:0"><line x1="30" y1="250" x2="30" y2="60" stroke="${B}" stroke-width="2" stroke-dasharray="5 4"/><polygon points="30,52 24,64 36,64" fill="${B}"/><text x="18" y="160" font-size="12" font-weight="600" fill="${B}" text-anchor="middle" transform="rotate(-90 18 160)">anabolism</text></g>`,
 steps:[
 {c:"อาหารโมเลกุลใหญ่ 3 กลุ่ม: <b>protein · polysaccharide · fat</b>",run:A=>A.hl("#c1a,#c1b,#c1c")},
 {c:"<b>Stage I</b>: ย่อยเป็นหน่วยย่อย (building block)",run:A=>A.on("#c1x1,#c1x2,#c1x3").on("#c1d,#c1e,#c1f")},
 {c:"<b>Stage II</b>: เปลี่ยนเป็นตัวกลางร่วม <b>acetyl CoA</b>",run:A=>A.on("#c1y1,#c1y2,#c1y3").on("#c1g")},
 {c:"<b>Stage III</b>: TCA + oxidative phosphorylation → CO₂ H₂O NH₃ + <b>ATP มากที่สุด</b>",run:A=>{A.on("#c1z").on("#c1t").on("#c1w1,#c1w2").on("#c1o1,#c1o2").pulse("#c1o2");}},
 {c:"<b>Anabolism</b> ทางกลับ: เล็ก → ใหญ่ · <b>ใช้</b> ATP และ NADPH",run:A=>A.on("#c1up")}
 ]},
{at:"phos",t:"สร้าง ATP 3 แบบ",s:"31–34",an:"substrate-level = ส่งของมือต่อมือ · oxidative = ปั๊มน้ำขึ้นเขื่อนแล้วปล่อยหมุนกังหัน · photo = ใช้แสงแดดปั๊มน้ำ",
 svg:`${T(80,30,"Substrate-level",{fs:13,c:G})}${T(240,30,"Oxidative",{fs:13,c:C})}${T(400,30,"Photo",{fs:13,c:Y})}
 <line x1="160" y1="44" x2="160" y2="286" stroke="#2A4466"/><line x1="320" y1="44" x2="320" y2="286" stroke="#2A4466"/>
 ${PL("p2pep",80,80,70,"PEP",G,{h:1})}${DOT("p2p",108,80,"P",Y,{r:10,h:1})}${PL("p2adp",80,180,70,"ADP",M,{h:1})}
 ${T(80,226,"PEP · 1,3-BPG",{fs:11,c:M,id:"p2l1",h:1})}${T(80,250,"creatine-P · GTP",{fs:11,c:M,id:"p2l1b",h:1})}
 ${PL("p2nadh",240,70,90,"NADH, FADH₂",C,{h:1,fs:11})}${AR("p2a1",240,86,240,108,{h:1})}${BX("p2etc",180,110,120,34,"ETC (mito)",{h:1,s:C,fs:12})}
 ${P("p2hp","M240 150 L240 198")}${BX("p2syn",180,200,120,30,"ATP synthase",{h:1,s:C,fs:12})}${PL("p2atp2",240,262,64,"ATP",Y,{h:1})}
 ${DOT("p2sun",400,78,"แสง",Y,{r:22,h:1,fs:11})}${AR("p2a3",400,104,400,124,{h:1})}${BX("p2chl",340,126,120,34,"photo-ETC",{h:1,s:Y,fs:12})}
 ${T(400,180,"chloroplast",{fs:11,c:M,id:"p2cl",h:1})}${AR("p2a4",400,190,400,240,{h:1})}${PL("p2atp3",400,262,64,"ATP",Y,{h:1})}`,
 steps:[
 {c:"เซลล์สร้าง ATP ได้ <b>3 แบบ</b>",run:A=>A.hl("text")},
 {c:"<b>Substrate-level</b>: สารพลังงานสูง (เช่น <b>PEP</b>) ส่ง phosphate ให้ ADP โดยตรง → ATP",d:3000,run:A=>{A.on("#p2pep,#p2p,#p2adp").to("#p2p",0,100,1200).later(1200,B=>{B.off("#p2p");B.txt("#p2adp text","ATP");B.fill("#p2adp rect",Y);}).on("#p2l1,#p2l1b");}},
 {c:"<b>Oxidative</b>: NADH, FADH₂ ส่ง e⁻ เข้า <b>ETC</b> ใน mitochondria → H⁺ ไหลผ่าน <b>ATP synthase</b> → ATP",d:3200,run:A=>{A.on("#p2nadh,#p2a1,#p2etc,#p2syn").flow("p2hp",{n:3,col:C,lab:"H⁺",r:9,fs:8,ms:1500}).later(1500,B=>B.on("#p2atp2"));}},
 {c:"<b>Photo</b>: พลังงาน<b>แสง</b> → photo-ETC ใน <b>chloroplast</b> → ATP",run:A=>A.on("#p2sun,#p2a3,#p2chl,#p2cl,#p2a4,#p2atp3")}
 ]}
];

/* ================= บท 9–10 · CHO metabolism ================= */
ANS.bf09=[
{at:"gly",t:"Glycolysis: นับ ATP ทีละขั้น",s:"4–8",an:"ลงทุน 2 ATP ได้คืน 4 ATP = กำไรสุทธิ 2 · เหมือนเปิดร้าน ต้องจ่ายค่าเช่าก่อน แล้วค่อยได้กำไร",
 svg:`${T(160,28,"cytoplasm",{fs:12,c:M})}
 ${PL("g1m",160,58,110,"Glucose 6C",G)}${PL("g1m2",215,193,98,"G3P",G,{h:1})}
 ${AR("g1a1",160,74,160,96,{h:1})}${AR("g1a2",160,119,160,141,{h:1})}${AR("g1a3",145,164,110,180,{h:1})}${AR("g1a4",175,164,210,180,{h:1})}${AR("g1a5",105,209,105,231,{h:1})}${AR("g1a6",215,209,215,231,{h:1})}
 <rect x="318" y="44" width="148" height="210" rx="14" fill="#16304F" stroke="#2F4C74"/>
 ${T(392,70,"นับพลังงาน",{fs:13,c:M})}
 ${T(332,102,"ATP ใช้",{fs:13,a:"start"})}${T(452,102,"0",{fs:15,c:R,a:"end",id:"g1u"})}
 ${T(332,134,"ATP ได้",{fs:13,a:"start"})}${T(452,134,"0",{fs:15,c:Y,a:"end",id:"g1g"})}
 ${T(332,166,"NADH",{fs:13,a:"start"})}${T(452,166,"0",{fs:15,c:C,a:"end",id:"g1n"})}
 <line x1="332" y1="184" x2="452" y2="184" stroke="#2F4C74"/>
 ${T(332,216,"สุทธิ",{fs:14,a:"start"})}${T(452,216,"–",{fs:16,c:Y,a:"end",id:"g1net"})}
 ${T(392,240,"",{fs:11.5,c:M,id:"g1enz"})}`,
 steps:[
 {c:"<b>Glucose</b> (6C) เข้าสู่ glycolysis ใน <b>cytoplasm</b>",run:A=>A.hl("#g1m")},
 {c:"<b>Hexokinase</b> เติม phosphate → <b>G6P</b> · ใช้ <b>1 ATP</b> (ขั้นไม่ผันกลับ)",run:A=>{A.on("#g1a1").to("#g1m",0,45).txt("#g1m text","G6P").txt("#g1u","1").txt("#g1enz","hexokinase");}},
 {c:"<b>PFK</b> เติม phosphate อีกตัว → <b>F1,6BP</b> · ใช้ <b>1 ATP</b> (จุดคุมหลัก)",run:A=>{A.on("#g1a2").to("#g1m",0,90).txt("#g1m text","F1,6BP").txt("#g1u","2").txt("#g1enz","PFK");}},
 {c:"แตกเป็น <b>2 × G3P</b> (3C) · ทุกขั้นต่อจากนี้เกิด<b>ซ้ำ 2 เท่า</b>",run:A=>{A.on("#g1a3,#g1a4").to("#g1m",-55,135).txt("#g1m text","G3P").on("#g1m2").txt("#g1enz","aldolase");}},
 {c:"<b>G3P DH</b> → <b>2 NADH</b> · <b>phosphoglycerate kinase</b> → <b>2 ATP</b>",run:A=>{A.to("#g1m",-55,135).txt("#g1n","2").txt("#g1g","2").txt("#g1enz","G3P DH · PGK").hl("#g1n,#g1g");}},
 {c:"<b>Pyruvate kinase</b>: PEP → pyruvate → อีก <b>2 ATP</b> · สุทธิ <b>2 ATP + 2 NADH + 2 pyruvate</b>",d:3400,run:A=>{A.on("#g1a5,#g1a6").to("#g1m",-55,180).to("#g1m2",0,45).txt("#g1m text","Pyruvate").txt("#g1m2 text","Pyruvate").txt("#g1g","4").txt("#g1net","2 ATP").txt("#g1enz","pyruvate kinase").pulse("#g1net");}}
 ]},
{at:"tca",t:"Krebs cycle 1 รอบ",s:"14–16",an:"ม้าหมุน: OAA คือที่นั่งที่วนกลับมารับ acetyl CoA ตัวใหม่ทุกรอบ",
 svg:(()=>{const cx=165,cy=162,r=98,N=[["Citrate",0,70],["Isocitrate",45,78],["α-KG",90,56],["Succinyl-CoA",135,96],["Succinate",180,80],["Fumarate",225,78],["Malate",270,64],["OAA",315,52]];
  let s=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#2F4C74" stroke-width="10"/>`;
  N.forEach((n,i)=>{const a=(n[1]-90)*Math.PI/180,x=Math.round(cx+r*Math.cos(a)),y=Math.round(cy+r*Math.sin(a));n.push(x,y);s+=PL("k2n"+i,x,y,n[2],n[0],i===7?Y:B,{fs:11});});
  s+=PL("k2ac",56,30,100,"Acetyl CoA",Y)+AR("k2aa",100,40,140,58,{c:Y});
  N.forEach(n=>{const a=(n[1]-90)*Math.PI/180;n.push(Math.round(cx+(r-30)*Math.cos(a)),Math.round(cy+(r-30)*Math.sin(a)));});s+=`<circle id="k2mk" cx="${N[0][5]}" cy="${N[0][6]}" r="7" fill="${Y}"/>`;
  s+=`<rect x="318" y="58" width="148" height="186" rx="14" fill="#16304F" stroke="#2F4C74"/>${T(392,84,"ต่อ 1 รอบ",{fs:13,c:M,id:"k2hd"})}`;
  [["CO₂","k2c",M],["NADH","k2n",C],["FADH₂","k2f",G],["GTP","k2g",Y]].forEach((p,i)=>s+=T(334,118+i*32,p[0],{fs:13,a:"start"})+T(452,118+i*32,"0",{fs:15,c:p[2],a:"end",id:p[1]}));
  window.__k2=N;return s;})(),
 steps:(()=>{const N=window.__k2||[],mv=(A,i)=>A.to("#k2mk",N[i][5]-N[0][5],N[i][6]-N[0][6],900);
  return [
 {c:"<b>Acetyl CoA</b> (2C) + <b>OAA</b> (4C) → <b>citrate</b> (6C) ด้วย citrate synthase · ใน mitochondria",run:A=>A.hl("#k2ac,#k2n7")},
 {c:"Isocitrate → <b>α-KG</b> (isocitrate DH): ปล่อย <b>CO₂</b> + <b>NADH</b>",run:A=>{mv(A,2);A.txt("#k2c","1").txt("#k2n","1").hl("#k2n2");}},
 {c:"α-KG → <b>succinyl-CoA</b> (α-KG DH, ใช้ TPP): <b>CO₂</b> + <b>NADH</b>",run:A=>{mv(A,3);A.txt("#k2c","2").txt("#k2n","2").hl("#k2n3");}},
 {c:"Succinyl-CoA → succinate: ได้ <b>GTP</b> (substrate-level)",run:A=>{mv(A,4);A.txt("#k2g","1").hl("#k2n4");}},
 {c:"Succinate → fumarate (<b>succinate DH</b> = complex II): ได้ <b>FADH₂</b>",run:A=>{mv(A,5);A.txt("#k2f","1").hl("#k2n5");}},
 {c:"Malate → <b>OAA</b> (malate DH): <b>NADH</b> · OAA กลับมารับ acetyl CoA รอบใหม่",run:A=>{mv(A,7);A.txt("#k2n","3").hl("#k2n7");}},
 {c:"1 glucose = 2 pyruvate = <b>2 รอบ</b> → <b>4 CO₂ · 6 NADH · 2 FADH₂ · 2 GTP</b>",run:A=>{A.txt("#k2hd","ต่อ 1 glucose").txt("#k2c","4").txt("#k2n","6").txt("#k2f","2").txt("#k2g","2").pulse("#k2n");}}
 ];})()},
{at:"etc",t:"ETC: ปั๊ม H⁺ แล้วหมุน ATP synthase",s:"17–20",an:"เขื่อน: ETC ปั๊มน้ำ (H⁺) ขึ้นที่สูง แล้วปล่อยไหลผ่านกังหัน (ATP synthase) · cyanide = อุดปลายทาง ทั้งระบบหยุด",
 svg:`${T(240,28,"intermembrane space · H⁺ สูง",{fs:12,c:M})}${T(240,292,"matrix",{fs:12,c:M})}
 <rect x="10" y="132" width="460" height="40" fill="#24456E"/>
 ${BX("e3c1",38,112,56,80,"I",{f:"#2D5A9A",s:B})}${BX("e3c2",108,150,44,48,"II",{f:"#2D5A9A",s:B})}${DOT("e3q",168,152,"Q",C,{r:12})}
 ${BX("e3c3",190,112,56,80,"III",{f:"#2D5A9A",s:B})}${DOT("e3cc",268,118,"c",C,{r:11})}${BX("e3c4",290,112,56,80,"IV",{f:"#2D5A9A",s:B})}
 ${BX("e3syn",382,100,64,104,"ATP syn",{f:"#3A4F2A",s:G,fs:12})}
 ${PL("e3nadh",66,230,64,"NADH",C,{h:1})}${PL("e3fad",130,256,70,"FADH₂",G,{h:1})}${PL("e3o2",318,232,92,"O₂ → H₂O",B,{h:1})}
 ${PL("e3atp",414,250,60,"ATP",Y,{h:1})}${T(414,280,"ADP + Pi",{fs:11,c:M,id:"e3adp",h:1})}
 ${T(66,70,"H⁺",{fs:14,c:Y,id:"e3h1",h:1})}${T(218,70,"H⁺",{fs:14,c:Y,id:"e3h2",h:1})}${T(318,70,"H⁺",{fs:14,c:Y,id:"e3h3",h:1})}
 ${P("e3pa","M66 216 L66 160 L168 152")}${P("e3pb","M168 152 L218 152 L268 118 L318 152 L318 218")}
 ${P("e3u1","M66 196 L66 80")}${P("e3u2","M218 196 L218 80")}${P("e3u3","M318 196 L318 80")}${P("e3d","M414 60 L414 232")}
 ${X("e3x",318,152,{h:1})}${PL("e3cn",318,262,92,"Cyanide, CO",R,{h:1})}`,
 steps:[
 {c:"เยื่อชั้นในของ mitochondria มี <b>complex I II III IV</b> + <b>ATP synthase</b>",run:A=>A.hl("#e3c1,#e3c2,#e3c3,#e3c4,#e3syn")},
 {c:"<b>NADH</b> ส่ง e⁻ ให้ complex I · <b>FADH₂</b> ส่งให้ complex II → ทั้งคู่ไปรวมที่ <b>CoQ</b>",d:3000,run:A=>{A.on("#e3nadh,#e3fad").flow("e3pa",{n:3,col:C,lab:"e⁻",r:8,fs:8,ms:1800});}},
 {c:"e⁻ ส่งต่อ III → cyt c → IV → <b>O₂</b> รับ e⁻ กลายเป็น <b>H₂O</b>",d:3000,run:A=>{A.flow("e3pb",{n:3,col:C,lab:"e⁻",r:8,fs:8,ms:2000}).later(1900,B=>B.on("#e3o2"));}},
 {c:"ระหว่างทาง complex I, III, IV <b>ปั๊ม H⁺</b> ออกไป intermembrane space → H⁺ ด้านบนสูง",d:3000,run:A=>{["e3u1","e3u2","e3u3"].forEach(p=>A.flow(p,{n:2,col:Y,lab:"H⁺",r:9,fs:8,ms:1500}));A.later(1400,B=>B.on("#e3h1,#e3h2,#e3h3"));}},
 {c:"H⁺ ไหลกลับผ่าน <b>ATP synthase</b> → ADP + Pi → <b>ATP</b> (chemiosmosis)",d:3200,run:A=>{A.on("#e3h1,#e3h2,#e3h3").flow("e3d",{n:4,col:Y,lab:"H⁺",r:9,fs:8,ms:1600,loop:1}).on("#e3adp").later(900,B=>B.on("#e3atp").pulse("#e3atp"));}},
 {c:"<b>Cyanide, CO</b> บล็อก complex IV → e⁻ ติด ระบบหยุด ไม่ได้ ATP · (oligomycin บล็อก ATP synthase · DNP = uncoupler)",run:A=>{A.on("#e3x,#e3cn").off("#e3atp").off("#e3o2").on("#e3h1,#e3h2,#e3h3");}}
 ]},
{at:"gng",t:"Cori cycle: lactate กลับเป็น glucose",s:"28–30",an:"รีไซเคิลขวด: กล้ามเนื้อทิ้งขวดเปล่า (lactate) → ตับล้างแล้วเติมใหม่ (glucose) ส่งกลับ",
 svg:`${BX("o4mu",20,70,150,170,"",{f:"#3A2533",s:R})}${T(95,92,"กล้ามเนื้อ",{fs:13,c:R})}
 ${BX("o4li",310,70,150,170,"",{f:"#2A3A25",s:G})}${T(385,92,"ตับ",{fs:13,c:G})}${T(240,160,"เลือด",{fs:12,c:M})}
 ${PL("o4g1",95,122,84,"Glucose",G,{h:1})}${PL("o4p1",95,168,84,"Pyruvate",B,{h:1})}${PL("o4l1",95,214,84,"Lactate",O,{h:1})}
 ${AR("o4a1",95,137,95,153,{h:1})}${AR("o4a2",95,183,95,199,{h:1})}${T(95,58,"ขาด O₂ · ได้ 2 ATP",{fs:11.5,c:Y,id:"o4t1",h:1})}
 ${PL("o4l2",385,214,84,"Lactate",O,{h:1})}${PL("o4p2",385,168,84,"Pyruvate",B,{h:1})}${PL("o4g2",385,122,84,"Glucose",G,{h:1})}
 ${AR("o4b1",385,199,385,183,{h:1})}${AR("o4b2",385,153,385,137,{h:1})}${T(385,58,"GNG · ใช้ ATP",{fs:11.5,c:Y,id:"o4t2",h:1})}
 ${P("o4up","M140 214 C200 260 280 260 340 214")}${P("o4dn","M340 122 C280 76 200 76 140 122")}`,
 steps:[
 {c:"สองอวัยวะ: <b>กล้ามเนื้อ</b> กับ <b>ตับ</b> เชื่อมกันทางเลือด",run:A=>A.hl("#o4mu,#o4li")},
 {c:"กล้ามเนื้อทำงานหนัก ขาด O₂: glucose → pyruvate → <b>lactate</b> (LDH) ได้แค่ 2 ATP",run:A=>A.on("#o4g1,#o4a1,#o4p1,#o4a2,#o4l1,#o4t1")},
 {c:"<b>Lactate</b> ออกสู่เลือด ไปที่<b>ตับ</b>",d:2800,run:A=>{A.flow("o4up",{n:3,col:O,r:9,ms:1600}).later(1500,B=>B.on("#o4l2"));}},
 {c:"ตับ: lactate → pyruvate (LDH) → <b>gluconeogenesis</b> → glucose · <b>ใช้ ATP</b>",run:A=>A.on("#o4l2,#o4b1,#o4p2,#o4b2,#o4g2,#o4t2")},
 {c:"<b>Glucose</b> กลับเข้าเลือด → กล้ามเนื้อใช้ต่อ = <b>Cori cycle</b>",d:3000,run:A=>{A.flow("o4dn",{n:3,col:G,r:9,ms:1600,loop:1}).flow("o4up",{n:3,col:O,r:9,ms:1600,loop:1});}}
 ]}
];
})();
