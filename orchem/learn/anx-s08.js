/* ANX · บท 08 สรุปรวม */
(function(){const H=ANX.H,R=(id,sp)=>ANX.reg("s08",id,sp);

/* 1 cmp — compare families */
(()=>{const T=[["Alkane","CₙH₂ₙ₊₂","sp³ · 109.5°","σ ล้วน","หมุนได้อิสระ",1,1],["Alkene","CₙH₂ₙ","sp² · 120° แบน","1σ + 1π","หมุนไม่ได้",2,3],["Alkyne","CₙH₂ₙ₋₂","sp · 180°","1σ + 2π","linear",3,3]];
R("cmp",{t:"slide",title:"เทียบ 3 ตระกูล: พันธะ → รูปร่าง → ความว่องไว",vb:"0 0 600 280",ticks:T.map(x=>x[0]),
 render:i=>{const [n,f,h,b,rot,o,re]=T[i];let s=H.bond(70,110,190,110,o,{gap:6})+`<circle cx="70" cy="110" r="7" fill="var(--ink)"/><circle cx="190" cy="110" r="7" fill="var(--ink)"/>`;
  s+=H.t(130,160,n,{s:24,w:700,c:"ta"})+H.t(130,195,f,{s:20,w:700});
  const rows=[["hybridization",h],["พันธะระหว่าง C",b],["การหมุน",rot]];rows.forEach(([k,v],j)=>{s+=H.t(300,60+j*44,k,{s:14,c:"tm",a:"start"})+H.t(440,60+j*44,v,{s:16,w:700,a:"start"})});
  s+=H.t(300,200,"ความว่องไว",{s:14,c:"tm",a:"start"})+`<rect x="440" y="190" width="120" height="18" rx="9" fill="#e6ddd0"/><rect x="440" y="190" width="${40*re}" height="18" rx="9" fill="var(--xa)"/>`;
  s+=H.t(300,250,"ทั้ง 3: nonpolar · van der Waals · Mw ↑ bp ↑ · เบากว่าน้ำ",{s:14,c:"tm"});return s},
 cap:i=>["alkane: พันธะ C–C, C–H <b>แข็งแรงและขั้วอ่อน</b> → ทำปฏิกิริยายาก (combustion, halogenation)","alkene: มี π ที่ <b>e⁻ rich</b> → เกิด addition ง่าย","alkyne: π 2 พันธะ → เติมได้ 2 ครั้ง · bp ในโน้ต alkyne > alkane > alkene เพราะเป็นเส้นตรงเรียงชิดกัน"][i]});})();

/* 2 iso — ethane rotation energy */
(()=>{const E=t=>2.9*(1+Math.cos(3*t*Math.PI/180))/2;
R("iso",{t:"slide",title:"หมุนพันธะ C–C ของ ethane · staggered vs eclipsed",vb:"0 0 620 300",min:0,max:120,step:5,val:60,lab:"มุมหมุน",fmt:v=>v+"°",
 render:t=>{const cx=150,cy=150,rr=40,L=72;let s=`<circle cx="${cx}" cy="${cy}" r="${rr}" fill="var(--surface,#fff)" class="bk"/>`;
  [0,120,240].forEach((a,k)=>{const r=(90+a+t+16)*Math.PI/180;s+=H.line(cx+Math.cos(r)*rr,cy-Math.sin(r)*rr,cx+Math.cos(r)*L,cy-Math.sin(r)*L,{c:k?"bm":"bb"})+H.t(cx+Math.cos(r)*(L+34),cy-Math.sin(r)*(L+34),"H",{s:15,c:k?"tm":"tb",w:k?400:700})});
  [0,120,240].forEach((a,k)=>{const r=(90+a)*Math.PI/180;s+=H.line(cx,cy,cx+Math.cos(r)*L,cy-Math.sin(r)*L,{c:k?"bk":"ba"})+H.t(cx+Math.cos(r)*(L+12),cy-Math.sin(r)*(L+12),"H",{s:15,c:k?"tk":"ta",w:k?400:700})});
  s+=`<circle cx="${cx}" cy="${cy}" r="4" fill="var(--ink)"/>`;
  const X0=330,X1=590,Y0=230,Y1=80;let d="";for(let a=0;a<=120;a+=4){d+=(a?"L":"M")+(X0+(X1-X0)*a/120).toFixed(1)+" "+(Y0-(Y0-Y1)*E(a)/2.9).toFixed(1)}
  s+=`<path d="${d}" class="bk" style="stroke-width:2"/>`+H.line(X0,Y0,X1,Y0,{c:"bm"})+H.line(X0-8,Y1,X1,Y1,{c:"bm"})+H.t(X0-12,Y1,"2.9",{s:13,c:"te",a:"end",w:700})+H.t(X0-12,Y0,"0",{s:13,c:"tm",a:"end"});
  s+=`<circle cx="${X0+(X1-X0)*t/120}" cy="${Y0-(Y0-Y1)*E(t)/2.9}" r="8" fill="var(--xa)"/>`+H.t(460,262,"kcal/mol (12 kJ/mol)",{s:13,c:"tm"});
  const st=t%120===60?["staggered","tg"]:t%120===0?["eclipsed","te"]:["กำลังหมุน…","tm"];s+=H.t(150,18,st[0],{s:20,w:700,c:st[1]});return s},
 cap:t=>`${t%120===60?"<b>staggered</b> เสถียรที่สุด":t%120===0?"<b>eclipsed</b> พันธะทับกัน เสถียรน้อยสุด":"เลื่อนต่อไปที่ 0° หรือ 60°"} · ต่างกัน <b>2.9 kcal/mol (12 kJ/mol)</b> · Newman: จุดตัด = C หน้า · วงกลม = C หลัง`});})();

/* 3 rxe — predict alkane/alkene products */
(()=>{const eq=(a,b)=>H.t(300,80,a,{s:19,w:700})+H.t(300,125,"↓  "+b,{s:16,c:"tm"})+H.t(300,170,"?",{s:26,w:700,c:"ta"});
R("rxe",{t:"tap",title:"ทาย product หลักจากตัวอย่างในบทสรุป",vb:"0 0 600 220",rounds:[
 {q:"propene + HCl",svg:eq("CH₂=CH–CH₃  +  HCl",""),opts:[["a","1-chloropropane"],["b","2-chloropropane"]],ok:"b",win:"<b>Markovnikov</b>: H เข้า C ที่มี H มากกว่า · Cl ไป C2"},
 {q:"1-butene + HBr มี peroxide",svg:eq("CH₂=CH–CH₂CH₃  +  HBr","ROOR"),opts:[["a","1-bromobutane"],["b","2-bromobutane"]],ok:"a",win:"มี ROOR + HBr → <b>anti-Markovnikov</b> · Br เข้า C ปลาย"},
 {q:"2-butene + Br₂ (CH₂Cl₂)",svg:eq("CH₃CH=CHCH₃  +  Br₂","CH₂Cl₂"),opts:[["a","2,3-dibromobutane"],["b","1,2-dibromobutane"],["c","2-bromobutane"]],ok:"a",win:"Br 2 อะตอมเติมคร่อม C=C → <b>2,3-dibromobutane</b>"},
 {q:"3,3-dimethyl-1-butene + H₂O (H₃O⁺) · major?",svg:eq("CH₂=CH–C(CH₃)₃  +  H₂O","H₃O⁺"),opts:[["a","3,3-dimethyl-2-butanol"],["b","2,3-dimethyl-2-butanol"]],ok:"b",win:"เกิด <b>carbocation rearrangement</b> (2° → 3°) แล้ว OH เข้า → <b>2,3-dimethyl-2-butanol</b>",why:{a:"ลืม rearrangement · C⁺ 2° จัดเรียงเป็น 3° ที่เสถียรกว่าก่อน"}},
 {q:"alkene + KMnO₄ เย็น",svg:eq("R–CH=CH–R  +  KMnO₄","เย็น"),opts:[["a","diol แบบ syn"],["b","alkane"],["c","alkyl halide"]],ok:"a",win:"KMnO₄ เย็น → <b>diol (syn)</b> · H₂/Pt ก็เติมแบบ syn เช่นกัน"},
 {q:"CH₄ + Cl₂ ต้องมีอะไรถึงเกิด?",svg:eq("R–H  +  X₂","?"),opts:[["a","Δ หรือ hν"],["b","H₂SO₄"],["c","FeCl₃"]],ok:"a",win:"alkane halogenation ต้องใช้<b>ความร้อนหรือแสง</b> → radical chain"}]});})();

/* 4 rxy — alkyne products */
(()=>{const eq=(a,b)=>H.t(300,80,a,{s:19,w:700})+H.t(300,125,"↓  "+b,{s:16,c:"tm"})+H.t(300,170,"?",{s:26,w:700,c:"ta"});
R("rxy",{t:"tap",title:"ทาย product ของ alkyne",vb:"0 0 600 220",rounds:[
 {q:"1-hexyne + HBr มากเกินพอ",svg:eq("HC≡C–C₄H₉  +  2 HBr",""),opts:[["a","2,2-dibromohexane"],["b","1,2-dibromohexane"],["c","1,1-dibromohexane"]],ok:"a",win:"ผ่าน 2-bromo-1-hexene → <b>geminal dihalide</b> 2,2-dibromohexane (Markovnikov ทั้ง 2 ครั้ง)"},
 {q:"1-butyne + Br₂ มากเกินพอ",svg:eq("HC≡C–CH₂CH₃  +  2 Br₂",""),opts:[["a","1,1,2,2-tetrabromobutane"],["b","1,2-dibromo-1-butene"]],ok:"a",win:"X₂ มากเกินพอ → <b>tetrahalide</b>"},
 {q:"internal alkyne สมมาตร + H₂O / H₂SO₄",svg:eq("R–C≡C–R  +  H₂O","H₂SO₄"),opts:[["a","ketone ชนิดเดียว"],["b","ketone 2 ชนิดผสม"],["c","aldehyde"]],ok:"a",win:"enol → ketone · สมมาตรจึงได้<b>ชนิดเดียว</b> (ไม่สมมาตรได้ 2 ชนิด)"},
 {q:"terminal alkyne + KMnO₄ (หรือ O₃)",svg:eq("R–C≡C–H","KMnO₄"),opts:[["a","carboxylic acid + CO₂"],["b","carboxylic acid 2 ตัว"],["c","ketone"]],ok:"a",win:"terminal → <b>acid + CO₂</b> · internal → acid 2 ตัว"},
 {q:"1-pentyne → 4-decyne ต้องทำอย่างไร?",svg:eq("HC≡C–C₃H₇","?"),opts:[["a","NaNH₂ แล้วตามด้วย 1-bromopentane"],["b","H₂ + Lindlar"],["c","HBr แล้วตามด้วย NaNH₂"]],ok:"a",win:"NaNH₂ ดึง H → <b>acetylide</b> แล้วแทนที่ Br ของ 1° RX (5 C) → ได้ C10 = 4-decyne"}]});})();

/* 5 brk — intermediates summary */
(()=>{const T=[["carbocation","6","sp² · 120° · p ว่าง","strong E⁺","3° > 2° > 1° > methyl"],["carbon radical","7","e⁻ เดี่ยวใน p","เป็นกลาง","3° > 2° > 1° > methyl"],["carbanion","8","sp³ + lone pair","strong Nu⁻","methyl > 1° > 2° > 3°"]];
R("brk",{t:"slide",title:"valence e⁻ รอบ C: 6 · 7 · 8",vb:"0 0 600 260",ticks:T.map(x=>x[0]),
 render:i=>{const [n,ve,g,role,st]=T[i],cx=110,cy=130;let s="";const ang=i===2?[90,215,325]:[90,210,330];
  ang.forEach(a=>{const r=a*Math.PI/180;s+=H.bond(cx,cy,cx+Math.cos(r)*70,cy-Math.sin(r)*70,1,{t1:17,t2:12})+H.atom(cx+Math.cos(r)*70,cy-Math.sin(r)*70,"R",{s:16})});
  s+=H.atom(cx,cy,"C",{s:24,r:17});if(i===0)s+=H.chg(cx+24,cy-22,"+",{c:"b"});if(i===1)s+=H.dots(cx,cy-36,1);if(i===2)s+=H.dots(cx,cy+32,2)+H.chg(cx+26,cy-22,"−");
  [["ชนิด",n],["valence e⁻",ve],["รูปร่าง",g],["บทบาท",role],["เสถียร",st]].forEach(([k,v],j)=>{const y=30+j*48;s+=H.t(250,y-10,k,{s:12,c:"tm",a:"start"})+H.t(250,y+10,v,{s:15,w:700,a:"start",c:j===4&&i===2?"te":"tk"})});return s},
 cap:i=>["radical reaction = homolytic + homogenic · polar reaction = heterolytic + heterogenic","<b>transition state</b>: พลังงานสูง อายุสั้น · <b>intermediate</b>: พลังงานต่ำกว่า อายุยาวกว่า","carbanion เรียงความเสถียร<b>กลับกัน</b>กับ carbocation และ radical"][i]});})();

/* 6 typ — classify reactions */
(()=>{const O=[["sub","substitution"],["add","addition"],["eli","elimination"],["ox","oxidation"],["pol","polymerization"]];
const eq=(a,b,c)=>H.t(300,70,a,{s:19,w:700})+H.t(300,115,"↓  "+b,{s:16,c:"tm"})+H.t(300,160,c,{s:19,w:700,c:"ta"});
R("typ",{t:"tap",title:"จัดประเภทปฏิกิริยาจากสมการ",vb:"0 0 600 210",rounds:[
 {q:"ประเภท?",svg:eq("cyclohexene  +  HCl","","chlorocyclohexane"),opts:O,ok:"add",win:"ไม่อิ่มตัว → อิ่มตัว (<b>สร้าง σ</b>) = addition"},
 {q:"ประเภท?",svg:eq("CH₃CH₂Br  +  OH⁻","Δ","CH₂=CH₂"),opts:O,ok:"eli",win:"กำจัด HBr ออก ได้ π (<b>สร้าง π</b>) = elimination (dehydrohalogenation)"},
 {q:"ประเภท?",svg:eq("R–X  +  Nu⁻","","R–Nu  +  X⁻"),opts:O,ok:"sub",win:"Nu⁻ <b>แทนที่</b> X = substitution"},
 {q:"ประเภท?",svg:eq("C₆H₆  +  Br₂","FeBr₃","C₆H₅Br  +  HBr"),opts:O,ok:"sub",win:"substitution ด้วย <b>E⁺</b> (มี Lewis acid ช่วย)"},
 {q:"ประเภท?",svg:eq("RCH₃ → RCH₂OH","","→ RCHO → RCOOH"),opts:O,ok:"ox",win:"เพิ่ม O / ลด H ทีละขั้น = <b>oxidation</b>"},
 {q:"ประเภท?",svg:eq("n CH₂=CHCl","","PVC"),opts:O,ok:"pol",win:"monomer ต่อกันจำนวนมาก = <b>polymerization</b> (เช่น PVC, nylon 6,6)"}]});})();

/* 7 mech — concerted backside attack */
(()=>{let s="";const C=[300,150];
const me=(cx,cy,dir)=>[[22,-40],[22,40],[38,24]].map(([x,y])=>{const X=cx+dir*x,Y=cy+y;return H.bond(cx,cy,X,Y,1,{t1:12,t2:9})+H.t(X+dir*6,Y+(y>0?8:-8),"H",{s:14})}).join("");
s+=H.at(0,H.t(130,C[1],"HO",{s:21,w:700,c:"tb"})+H.chg(110,C[1]-24,"−")+H.dots(150,C[1]-22,2)+me(C[0],C[1],-1)+H.atom(C[0],C[1],"C")+H.bond(C[0],C[1],430,C[1],1,{t1:14,t2:18})+H.atom(450,C[1],"Br",{s:20})+H.t(400,C[1]-30,"δ−",{s:14,c:"te",w:700})+H.t(C[0],C[1]-56,"δ+",{s:14,c:"tb",w:700}),2);
s+=H.at(1,H.arrow(152,C[1]+6,C[0]-18,C[1]+6,30)+H.arrow(380,C[1]-4,446,C[1]-24,-26),2);
s+=H.at(2,H.t(300,40,"‡",{s:26,w:700})+H.t(160,C[1],"HO",{s:21,w:700,c:"tb"})+`<line x1="${185}" y1="${C[1]}" x2="${C[0]-16}" y2="${C[1]}" class="bm" style="stroke-dasharray:6 5"/><line x1="${C[0]+16}" y1="${C[1]}" x2="425" y2="${C[1]}" class="bm" style="stroke-dasharray:6 5"/>`+[[0,-1],[0,1]].map(([,y])=>H.bond(C[0],C[1],C[0],C[1]+y*52,1,{t1:12,t2:10})+H.t(C[0],C[1]+y*66,"H",{s:14})).join("")+H.bond(C[0],C[1],C[0]-30,C[1]+30,1,{t1:12})+H.t(C[0]-42,C[1]+42,"H",{s:14})+H.atom(C[0],C[1],"C")+H.t(450,C[1],"Br",{s:20,w:700})+H.t(300,262,"transition state: แตกและสร้างพร้อมกัน",{s:15,c:"tm"}),3);
s+=H.at(3,H.t(160,C[1],"HO",{s:21,w:700,c:"tb"})+H.bond(186,C[1],C[0],C[1],1,{t2:14})+me(C[0],C[1],1)+H.atom(C[0],C[1],"C")+H.t(470,C[1],"Br⁻",{s:21,w:700,c:"te"})+H.t(300,262,"CH₃OH  +  Br⁻ · ขั้นเดียว = concerted",{s:16,w:700,c:"ta"}));
R("mech",{t:"step",title:"กลไกแบบ concerted: OH⁻ + CH₃Br",vb:"0 0 600 290",svg:s,steps:[
 "C ที่ต่อกับ Br เป็น <b>δ+</b> · OH⁻ มี e⁻ คู่ (nucleophile)",
 "OH⁻ เข้าหา C จาก<b>ด้านตรงข้าม Br</b> (backside attack) · e⁻ ของ C–Br ไปอยู่กับ Br",
 "<b>transition state</b>: พันธะ O–C กำลังเกิด ขณะ C–Br กำลังแตก · พลังงานสูงสุด แยกเก็บไม่ได้",
 "ได้ <b>CH₃OH + Br⁻</b> ใน<b>ขั้นเดียว</b> = concerted · ต่างจาก alkene + HBr ที่เป็น stepwise ผ่าน carbocation"]});})();
})();
