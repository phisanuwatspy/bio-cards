/* ANX · บท 06 Alkynes */
(function(){const H=ANX.H,R=(id,sp)=>ANX.reg("s06",id,sp);

/* 1 st — ethane / ethene / ethyne */
(()=>{const T=[["ethane","sp³ · 109.5°","7σ",1],["ethene","sp² · 120°","5σ + 1π",2],["ethyne","sp · 180° linear","3σ + 2π",3]];
R("st",{t:"slide",title:"เทียบ C–C · C=C · C≡C นับ σ และ π",vb:"0 0 600 280",ticks:T.map(x=>x[0]),
 render:i=>{const [n,h,cnt,o]=T[i],a=[240,130],b=[360,130];let s=H.bond(a[0],a[1],b[0],b[1],o,{t1:15,t2:15,gap:6,c:"bk"});
  const Hs=o===1?[[-1,-0.7],[-1,0.7],[-0.3,-1.2]]:o===2?[[-1,-0.8],[-1,0.8]]:[[-1.2,0]];
  Hs.forEach(([x,y])=>{s+=H.bond(a[0],a[1],a[0]+x*58,a[1]+y*45,1,{t1:15,t2:10})+H.atom(a[0]+x*58,a[1]+y*45,"H",{s:16});s+=H.bond(b[0],b[1],b[0]-x*58,b[1]-y*45,1,{t1:15,t2:10})+H.atom(b[0]-x*58,b[1]-y*45,"H",{s:16})});
  s+=H.atom(...a,"C",{s:22})+H.atom(...b,"C",{s:22});
  s+=H.t(300,215,n+" · "+h,{s:18,w:700})+H.t(300,252,cnt,{s:22,w:700,c:"ta"});return s},
 cap:i=>["ethane: พันธะเดี่ยวล้วน <b>7σ</b>","ethene: C=C = 1σ + 1π · รวม <b>5σ + 1π</b>","ethyne (acetylene) HC≡CH: C≡C = 1σ + <b>2π ตั้งฉากกัน</b> (เมฆ π ทรงกระบอก) · รวม <b>3σ + 2π</b>"][i]});})();

/* 2 phy — terminal vs internal */
(()=>{const T=[["1-butyne","terminal",[[180,140],[260,140]],"H"],["2-butyne","internal",[[260,140],[340,140]],""]];
R("phy",{t:"slide",title:"terminal vs internal alkyne",vb:"0 0 600 260",ticks:T.map(x=>x[0]+" ("+x[1]+")"),
 render:i=>{const p=i===0?[[150,140],[240,140],[320,140],[390,100]]:[[150,100],[220,140],[320,140],[390,100]];let s="";
  s+=H.bond(p[0][0],p[0][1],p[1][0],p[1][1])+H.bond(p[1][0],p[1][1],p[2][0],p[2][1],i===0?1:3,{gap:6})+H.bond(p[2][0],p[2][1],p[3][0],p[3][1]);
  if(i===0){s=H.bond(p[0][0],p[0][1],p[1][0],p[1][1],3,{gap:6,t1:14})+H.bond(p[1][0],p[1][1],p[2][0],p[2][1])+H.bond(p[2][0],p[2][1],p[3][0],p[3][1])+H.t(p[0][0]-16,p[0][1],"H",{s:20,w:700,c:"te"})+H.t(p[0][0]-16,p[0][1]+34,"H บน C sp",{s:13,c:"te"});}
  s+=H.t(300,205,T[i][0]+" · "+T[i][1],{s:20,w:700,c:"ta"})+H.t(300,240,i?"bp สูงกว่า":"bp ต่ำกว่า",{s:16,c:"tm"});return s},
 cap:i=>i===0?"<b>terminal</b>: C≡C อยู่ปลาย · มี <b>H บน C sp</b> (เป็นกรดอ่อน → ทำ acetylide ได้)":"<b>internal</b>: C≡C อยู่กลางโซ่ · bp <b>สูงกว่า terminal</b> · alkyne ทั้งหมดไม่มีขั้ว ไม่ละลายน้ำ bp สูงกว่า alkene ที่ C เท่ากันเล็กน้อย"});})();

/* 3 add — HX twice & hydration */
(()=>{const rows=[["CH₃–C≡CH  +  HBr","→  CH₃–CBr=CH₂","ครั้งที่ 1 · Markovnikov","tb"],["CH₃–CBr=CH₂  +  HBr","→  CH₃–CBr₂–CH₃","geminal dihalide","te"],["CH₃–C≡CH  +  H₂O","→  CH₃–C(OH)=CH₂","enol (H₂SO₄, HgSO₄)","tb"],["enol","→  CH₃–CO–CH₃","tautomerize → methyl ketone","tg"]];
let s="";rows.forEach(([a,b,l,c],i)=>{const y=40+i*60;s+=H.at(i,`<rect x="10" y="${y-24}" width="580" height="48" rx="10" class="bx"/>`+H.t(150,y-5,a,{s:16,w:700})+H.t(410,y-5,b,{s:16,w:700,c:"ta"})+H.t(300,y+15,l,{s:12.5,c,w:700}))});
R("add",{t:"step",title:"alkyne มี π 2 พันธะ → เติมได้ 2 ครั้ง",vb:"0 0 600 270",svg:s,steps:[
 "HBr 1 โมล: H⁺ ไป C ที่มี H มากกว่า (Markovnikov) → <b>haloalkene</b>",
 "HBr มากเกินพอ: เติมอีกครั้งที่ C เดิม → <b>geminal dihalide</b> (Br 2 ตัวบน C เดียว) · ถ้าเป็น X₂ มากเกินพอได้ tetrahalide",
 "<b>hydration</b> ต้องใช้ H₂O + H₂SO₄ + <b>HgSO₄</b> → ได้ <b>enol</b> (OH บน C=C) ก่อน",
 "enol <b>tautomerize</b> เป็น <b>ketone</b> · terminal alkyne → <b>methyl ketone</b> · internal ไม่สมมาตร → ketone 2 ชนิดผสม"]});})();

/* 4 red — pick the reagent */
(()=>{const O=[["l","H₂ + Lindlar"],["na","Na / NH₃ เหลว"],["pt","H₂ + Pt (มากเกินพอ)"],["ox","O₃ หรือ KMnO₄"]];
const top=H.t(300,40,"CH₃–C≡C–CH₃  (2-butyne)",{s:19,w:700})+H.t(300,78,"↓  ?",{s:18,c:"tm"});
const cisT=`<g transform="translate(0,40)">`+["",""].join("")+H.bond(250,140,350,140,2)+H.bond(250,140,210,100)+H.bond(350,140,390,100)+H.t(210,180,"H",{s:15,c:"tm"})+H.t(390,180,"H",{s:15,c:"tm"})+`</g>`;
const trT=`<g transform="translate(0,40)">`+H.bond(250,140,350,140,2)+H.bond(250,140,210,100)+H.bond(350,140,390,180)+`</g>`;
R("red",{t:"tap",title:"เลือก reagent ให้ได้ product ที่ต้องการ",vb:"0 0 600 260",rounds:[
 {q:"อยากได้ <b>cis-2-butene</b>",svg:top+cisT,opts:O,ok:"l",win:"<b>Lindlar</b> หยุดที่ alkene และเติม H ด้านเดียวกัน (syn) → <b>cis</b>",why:{na:"Na/NH₃ ได้ trans",pt:"Pt มากเกินพอเติมจนเป็น alkane",ox:"O₃/KMnO₄ ตัดพันธะ"}},
 {q:"อยากได้ <b>trans-2-butene</b>",svg:top+trT,opts:O,ok:"na",win:"<b>Na หรือ Li ใน NH₃ เหลว</b> เติมแบบ anti → <b>trans</b>",why:{l:"Lindlar ได้ cis",pt:"เติมจนเป็น alkane",ox:"ตัดพันธะ"}},
 {q:"อยากได้ <b>butane</b>",svg:top+H.path(H.zig(240,190,4,40,24)),opts:O,ok:"pt",win:"H₂ + <b>Pt/Pd/Ni มากเกินพอ</b> → เติมจนเป็น <b>alkane</b>"},
 {q:"อยากได้ <b>CH₃COOH 2 โมเลกุล</b>",svg:top+H.t(300,180,"2 CH₃–COOH",{s:20,w:700,c:"ta"}),opts:O,ok:"ox",win:"<b>O₃ หรือ KMnO₄</b> ตัดที่ C≡C → <b>carboxylic acid 2 ตัว</b>"}]});})();

/* 5 acid — acetylide */
(()=>{const rows=[["CH₃–C≡C–H  +  NaNH₂","→  CH₃–C≡C⁻ Na⁺  +  NH₃","เบสแรงดึง H⁺ → acetylide","tb"],["CH₃–C≡C⁻  +  CH₃–Br","→  CH₃–C≡C–CH₃  +  Br⁻","Nu⁻ แทนที่ X · ต่อโซ่ C","tg"],["CH₃–C≡C⁻  +  (CH₃)₃C–Br","→  elimination ✗","3° RX ใช้ไม่ได้","te"]];
let s=H.at(0,H.t(300,30,"ความเป็นกรด: ethyne > ethene > ethane",{s:17,w:700})+H.t(300,58,"sp (50% s) > sp² > sp³ · e⁻ ใกล้นิวเคลียส",{s:14,c:"tm"}));
rows.forEach(([a,b,l,c],i)=>{const y=110+i*62;s+=H.at(i+1,`<rect x="10" y="${y-26}" width="580" height="52" rx="10" class="bx"/>`+H.t(160,y-6,a,{s:15.5,w:700})+H.t(430,y-6,b,{s:15.5,w:700,c:"ta"})+H.t(300,y+15,l,{s:12.5,c,w:700}))});
R("acid",{t:"step",title:"H ของ terminal alkyne เป็นกรด → acetylide ต่อโซ่ C",vb:"0 0 600 300",svg:s,steps:[
 "C sp มี <b>s character 50%</b> → e⁻ อยู่ใกล้นิวเคลียส → C sp มี EN สูง → H เป็น<b>กรดอ่อน</b>",
 "<b>NaNH₂</b> (เบสแรง) ดึง H⁺ ออก → <b>acetylide anion</b> · internal alkyne ทำไม่ได้ เพราะไม่มี H บน C sp",
 "acetylide เป็น <b>nucleophile</b> แทนที่ X ของ <b>CH₃X หรือ 1° RX</b> → โซ่ C ยาวขึ้น",
 "ถ้าใช้ <b>3° RX</b> จะเกิด <b>elimination</b> แทนการต่อโซ่"]});})();
})();
