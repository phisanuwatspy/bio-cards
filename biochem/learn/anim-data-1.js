/* ▶ Explore animations · Biochem 1–5 · ANMD.sNN[topicId] = def (see anim-1.js) */
window.ANMD={};
(function(){
const C={b:"#2F6FA8",a:"#94650F",r:"#B04A30",p:"#7A52B3",g:"#2B7A3E",t:"#1F6F6B",k:"#5f5775",o:"#C2363C",h:"#4F6E92",y:"#E0B23A",n:"#8A93A0"};
const EX=' <span class="extra">ข้อมูลเสริม</span>';
const hide=(...ids)=>Object.fromEntries(ids.map(i=>[i,{o:0}]));
const show=(...ids)=>Object.fromEntries(ids.map(i=>[i,{o:1}]));
const M=(...o)=>Object.assign({},...o);
const SUP={"-":"⁻","0":"⁰","1":"¹","2":"²","3":"³","4":"⁴","5":"⁵","6":"⁶","7":"⁷","8":"⁸","9":"⁹"};
const sup=s=>String(s).split("").map(c=>SUP[c]||c).join("");
const fmtH=v=>{const e=Math.floor(-v+1e-9),m=Math.pow(10,-v-e);return Math.abs(m-1)<.05?`10${sup(e)} M`:`${m.toFixed(1)}×10${sup(e)} M`;};
const lerp=(a,b,t)=>a+(b-a)*t;
const mix=(c1,c2,t)=>{const h=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));const A=h(c1),B=h(c2);return "#"+A.map((x,i)=>Math.round(lerp(x,B[i],t)).toString(16).padStart(2,"0")).join("");};
/* ---------------- บท 1 ---------------- */
ANMD.s01={
bio:{t:"ชีวเคมีในเซลล์: วัตถุดิบ 4 กลุ่ม + ปฏิกิริยา",s:"2–9",
 objs:{
  cell:{k:"box",x:280,y:160,w:520,h:252,f:"#FBFAFD",dash:"8 6",o:0},
  ttl:{k:"txt",x:280,y:56,t:"เซลล์ (cell)",fs:18,b:1,f:C.t,o:0},
  c1:{k:"char",x:-60,y:140,f:C.a,t:"Carbohydrate",fs:13,r:24,o:0},
  c2:{k:"char",x:-60,y:140,f:C.r,t:"Lipid",fs:13,r:24,o:0},
  c3:{k:"char",x:-60,y:140,f:C.p,t:"Protein",fs:13,r:24,o:0},
  c4:{k:"char",x:-60,y:140,f:C.b,t:"Nucleic acid",fs:13,r:24,o:0},
  s1:{k:"ball",x:110,y:232,r:11,f:C.n,o:0},s2:{k:"ball",x:140,y:232,r:11,f:C.n,o:0},s3:{k:"ball",x:170,y:232,r:11,f:C.n,o:0},
  big:{k:"ball",x:380,y:232,r:24,f:C.p,t:"ใหญ่",fs:13,o:0},
  arr:{k:"arrow",x:205,y:232,x2:140,y2:0,t:"สร้าง ⇄ สลาย",ty:-16,o:0},
  enz:{k:"char",x:275,y:150,r:18,f:C.g,t:"Enzyme",fs:12,o:0},
  pr:{k:"txt",x:280,y:240,t:"ปริมาณน้อย · ทำงานในน้ำ · ไม่สะสมสิ่งไม่จำเป็น",fs:15,f:C.k,o:0}
 },
 steps:[
  {c:"ชีวเคมี = ศึกษา<b>โครงสร้าง การสร้าง การสลาย และการควบคุม</b>ของชีวโมเลกุลในสิ่งมีชีวิต",s:2,set:show("cell","ttl")},
  {c:"ส่วนที่ 1 <b>Biomolecules</b>: 4 กลุ่มหลัก carbohydrate · lipid · protein · nucleic acid",s:9,set:{c1:{x:100,o:1},c2:{x:213,o:1},c3:{x:326,o:1},c4:{x:439,o:1}}},
  {c:"ส่วนที่ 2 <b>Metabolism</b> = ปฏิกิริยาเคมีในเซลล์ · สร้างโมเลกุลใหญ่จากโมเลกุลเล็ก และสลายกลับ",s:2,set:M(show("s1","s2","s3","arr"),{big:{o:1},s1:{x:110},s2:{x:140},s3:{x:170}})},
  {c:"ปฏิกิริยาในสิ่งมีชีวิต<b>เกือบทั้งหมดต้องอาศัยเอนไซม์</b> (คนงานที่ทำให้สายพานเดินเร็ว)",s:4,set:{enz:{o:1},s1:{x:345,o:0},s2:{x:365,o:0},s3:{x:385,o:0}},fx:{enz:"pulse",big:"glow"}},
  {c:"หลักการอื่น: ชีวโมเลกุลแต่ละชนิดมี<b>ปริมาณน้อย</b> · ทำงานได้ดี<b>ในน้ำ</b> · สิ่งมีชีวิต<b>ไม่สะสม</b>สิ่งที่ไม่จำเป็น",s:4,set:M(hide("arr","big","enz","s1","s2","s3"),{pr:{o:1}})}
 ],
 ana:{x:"เซลล์ = <b>โรงงาน</b> · ชีวโมเลกุล 4 กลุ่ม = <b>วัตถุดิบหลัก</b> · metabolism = <b>สายพานผลิต/รื้อ</b> · เอนไซม์ = <b>คนงาน</b>",c:[C.t]}},

water:{t:"น้ำมีขั้ว → H-bond → ละลายเกลือ",s:"11–16",
 objs:{
  hb:{k:"line",x:188,y:168,x2:74,y2:32,dash:"5 5",f:C.t,w:3,t:"H-bond",tx:10,ty:-26,o:0},
  o1:{k:"ball",x:150,y:130,r:30,f:C.o,t:"O"},h1:{k:"ball",x:112,y:168,r:18,f:C.h,t:"H"},h2:{k:"ball",x:188,y:168,r:18,f:C.h,t:"H"},
  dn:{k:"txt",x:150,y:84,t:"δ−",fs:20,b:1,f:C.o},dp:{k:"txt",x:150,y:198,t:"δ+  δ+",fs:17,b:1,f:C.h},
  o2:{k:"ball",x:262,y:200,r:30,f:C.o,t:"O",o:0},h3:{k:"ball",x:300,y:240,r:18,f:C.h,t:"H",o:0},h4:{k:"ball",x:226,y:244,r:18,f:C.h,t:"H",o:0},
  na:{k:"ball",x:425,y:150,r:24,f:C.p,t:"Na⁺",fs:15,o:0},cl:{k:"ball",x:472,y:150,r:24,f:C.g,t:"Cl⁻",fs:15,o:0},
  w1:{k:"ball",x:425,y:150,r:12,f:C.o,t:"O",fs:11,o:0},w2:{k:"ball",x:425,y:150,r:12,f:C.o,t:"O",fs:11,o:0},w3:{k:"ball",x:425,y:150,r:12,f:C.o,t:"O",fs:11,o:0},w4:{k:"ball",x:425,y:150,r:12,f:C.o,t:"O",fs:11,o:0},
  v1:{k:"ball",x:472,y:150,r:12,f:C.h,t:"H",fs:11,o:0},v2:{k:"ball",x:472,y:150,r:12,f:C.h,t:"H",fs:11,o:0},v3:{k:"ball",x:472,y:150,r:12,f:C.h,t:"H",fs:11,o:0},v4:{k:"ball",x:472,y:150,r:12,f:C.h,t:"H",fs:11,o:0},
  lab:{k:"txt",x:450,y:60,t:"ผลึก NaCl",fs:16,b:1,f:C.k,o:0}
 },
 steps:[
  {c:"H₂O เป็น<b>มุมงอ</b> · O ดึงอิเล็กตรอนแรงกว่า → O มีประจุลบบางส่วน (δ−) · H มีประจุบวกบางส่วน (δ+) → น้ำ<b>มีขั้ว (polar)</b>",s:"11–12",fx:{o1:"pulse"}},
  {c:"H (δ+) ของโมเลกุลหนึ่งดึงดูด O (δ−) ของอีกโมเลกุล = <b>hydrogen bond</b> (แรง<b>ระหว่าง</b>โมเลกุล)",s:"11, 14",set:M(show("o2","h3","h4"),{hb:{o:1}}),fx:{hb:"pulse"}},
  {c:"ผลึก NaCl ยึดกันด้วย <b>ionic bond</b> (แรง<b>ภายใน</b>โมเลกุล เช่นเดียวกับ covalent)",s:"12, 14",set:show("na","cl","lab")},
  {c:"ในน้ำ: <b>O (δ−) หันเข้าหา Na⁺</b> · <b>H (δ+) หันเข้าหา Cl⁻</b> → ไอออนถูกน้ำล้อมแยกออกจากกัน เกลือจึงละลาย",s:12,
   set:{lab:{t:"NaCl ละลาย",o:1},na:{x:380},cl:{x:500},w1:{x:380,y:104,o:1},w2:{x:426,y:150,o:1},w3:{x:380,y:196,o:1},w4:{x:334,y:150,o:1},v1:{x:500,y:104,o:1},v2:{x:546,y:150,o:1},v3:{x:500,y:196,o:1},v4:{x:458,y:174,o:1}}},
  {c:"สรุป: มีขั้วชอบน้ำ = <b>hydrophilic</b> · ไม่มีขั้ว = <b>hydrophobic</b> · มีทั้งสองส่วน = <b>amphiphilic</b> เช่น phospholipid",s:13,fx:{na:"glow",cl:"glow"}}
 ],
 ana:{x:"<b>แม่เหล็ก</b>: O เป็นขั้วลบ H เป็นขั้วบวก · ขั้วต่างดูดกัน น้ำจึงเกาะกันเป็นสาย และรุมล้อมไอออนจนเกลือแตกออก",c:[C.o]}},

ph:{t:"เลื่อน pH แล้วดู [H⁺] และของเหลวในร่างกาย",s:"17–19",kind:"slider",
 objs:Object.assign({
  bk:{k:"box",x:140,y:170,w:190,h:200,f:"#fff",st:"#241c37",rx:16},
  liq:{k:"box",x:140,y:200,w:178,h:132,f:"#DDEFD9",st:"none",rx:12},
  bar:{k:"line",x:300,y:236,x2:238,y2:0,w:6,f:"#d9d2e3"},
  t0:{k:"txt",x:300,y:262,t:"0",fs:14,f:C.k},t7:{k:"txt",x:419,y:262,t:"7",fs:14,f:C.k},t14:{k:"txt",x:538,y:262,t:"14",fs:14,f:C.k},
  ga:{k:"txt",x:330,y:284,t:"กรด",fs:14,b:1,f:C.o},gb:{k:"txt",x:508,y:284,t:"เบส",fs:14,b:1,f:C.b},
  ptr:{k:"path",d:"M-9 -18 L9 -18 L0 -4 Z",f:C.t,x:419,y:236},
  big:{k:"txt",x:420,y:70,t:"pH 7",fs:30,b:1,f:C.t},
  hh:{k:"txt",x:420,y:115,t:"",fs:17,f:"#241c37"},
  kind:{k:"txt",x:420,y:150,t:"",fs:18,b:1,f:C.k},
  poh:{k:"txt",x:420,y:184,t:"",fs:15,f:C.k}
 },Object.fromEntries([...Array(10)].map((_,i)=>["d"+i,{k:"ball",x:72+(i%5)*34,y:160+Math.floor(i/5)*44+(i%2)*14,r:13,f:C.o,t:"H⁺",fs:10}]))),
 sl:{min:0,max:14,step:.1,v:7,lab:"pH",fmt:v=>v.toFixed(1),marks:[[2.2,"กระเพาะ 1.5–3.0"],[6,"lysosome 5.5–6.5"],[6.7,"น้ำลาย 6.4–7.0"],[7.4,"plasma 7.4"],[7.9,"ตับอ่อน 7.8–8.0"]]},
 up:(v,S)=>{const h=Math.round(5+(7-v)*5/7);
  for(let i=0;i<10;i++)S.set("d"+i,i<h?{f:C.o,t:"H⁺",o:1}:{f:C.b,t:"OH⁻",o:1});
  const col=v<7?mix("#F2B8A8","#DDEFD9",v/7):mix("#DDEFD9","#B9C6EE",(v-7)/7);
  S.set("liq",{f:col});S.set("ptr",{x:300+v*17});S.set("big",{t:"pH "+v.toFixed(1)});
  S.set("hh",{t:"[H⁺] = "+fmtH(v)});
  const k=v<6.95?"กรด (pH < 7)":v>7.05?"เบส (pH > 7)":"เป็นกลาง";S.set("kind",{t:k,f:v<6.95?C.o:v>7.05?C.b:C.k});
  S.set("poh",{t:"pOH = 14 − pH = "+(14-v).toFixed(1)});
  const fl=[[1.5,3,"น้ำย่อยกระเพาะ"],[5.5,6.5,"lysosome matrix"],[6.4,7,"น้ำลาย"],[7.35,7.45,"plasma"],[7.8,8,"น้ำย่อยตับอ่อน"]].filter(f=>v>=f[0]&&v<=f[1]).map(f=>f[2]);
  S.cap(`<b>pH = −log[H⁺]</b> · [H⁺] > 10⁻⁷ = กรด · [H⁺] < 10⁻⁷ = เบส · Kw = [H⁺][OH⁻] = 10⁻¹⁴ ที่ 25°C${fl.length?` · ช่วงนี้ตรงกับ <b>${fl.join(", ")}</b>`:""} <span class="slide">สไลด์ 17–19</span>`);},
 note:"จำนวนลูก H⁺/OH⁻ และสีของน้ำในบีกเกอร์เป็นภาพแทนแบบย่อ"+EX,
 ana:{x:"pH เหมือน<b>เลขชั้นใต้ดิน</b>: เลขยิ่งน้อย H⁺ ยิ่งเยอะ · ลดลง 1 หน่วย = H⁺ เพิ่ม <b>10 เท่า</b>",c:[C.o]}},

buffer:{t:"บัฟเฟอร์รับกรด-รับเบส",s:"25–29",
 objs:{
  bk:{k:"box",x:200,y:178,w:300,h:180,f:"#F3F8FC",st:"#241c37",rx:16},
  a1:{k:"ball",x:90,y:150,r:22,f:C.a,t:"HA"},b1:{k:"ball",x:160,y:150,r:22,f:C.b,t:"A⁻"},a2:{k:"ball",x:230,y:150,r:22,f:C.a,t:"HA"},
  b2:{k:"ball",x:300,y:150,r:22,f:C.b,t:"A⁻"},b3:{k:"ball",x:125,y:218,r:22,f:C.b,t:"A⁻"},a3:{k:"ball",x:265,y:218,r:22,f:C.a,t:"HA"},
  hp:{k:"ball",x:160,y:30,r:16,f:C.o,t:"H⁺",fs:12,o:0},oh:{k:"ball",x:230,y:30,r:16,f:C.p,t:"OH⁻",fs:11,o:0},
  wa:{k:"ball",x:195,y:240,r:16,f:C.h,t:"H₂O",fs:10,o:0},
  mt:{k:"box",x:450,y:110,w:170,h:64,f:"#fff",st:C.t,t:"pH = pKa",fs:18},
  rt:{k:"txt",x:450,y:180,t:"A⁻ : HA = 3 : 3",fs:16,f:C.k},
  hh:{k:"txt",x:450,y:240,t:"",fs:15,b:1,f:C.t}
 },
 steps:[
  {c:"Buffer = <b>กรดอ่อน (HA) + เกลือของมัน (A⁻)</b> · เมื่อ [A⁻] = [HA] → <b>pH = pKa</b>",s:26},
  {c:"เติมกรด: H⁺ หล่นลงมา…",s:26,set:{hp:{y:95,o:1}}},
  {c:"<b>A⁻ + H⁺ → HA</b> · A⁻ ดักจับ H⁺ ไว้ pH จึง<b>เปลี่ยนน้อย</b>",s:26,set:{hp:{y:150,o:0},b1:{f:C.a,t:"HA"},rt:{t:"A⁻ : HA = 2 : 4"},mt:{t:"pH แทบไม่เปลี่ยน"}},fx:{b1:"pulse"}},
  {c:"เติมเบส: OH⁻ หล่นลงมา…",s:26,set:{oh:{y:95,o:1}}},
  {c:"<b>HA + OH⁻ → A⁻ + H₂O</b> · HA ส่ง H⁺ ไปจับ OH⁻ กลายเป็นน้ำ",s:26,set:{oh:{y:150,o:0},a2:{f:C.b,t:"A⁻"},wa:{o:1},rt:{t:"A⁻ : HA = 3 : 3"}},fx:{a2:"pulse",wa:"pulse"}},
  {c:"<b>pH = pKa + log([A⁻]/[HA])</b> · ดีที่สุดเมื่ออัตราส่วน 1:1 · buffer capacity ขึ้นกับ<b>ความเข้มข้น</b>และอัตราส่วนเกลือต่อกรด",s:"25–28",set:{hh:{t:"pH = pKa + log(A⁻/HA)"},mt:{t:"pH = pKa"}},fx:{mt:"glow"}},
  {c:"ในร่างกาย pH เลือด <b>7.4</b> คุมด้วย 3 ระบบ: <b>buffer เคมี · หายใจขับ CO₂ · ไตขับ H⁺</b> · 7.0 = acidosis · 7.8 = alkalosis",s:29,set:{mt:{t:"เลือด pH 7.4"},hh:{t:"buffer · ปอด · ไต"}}}
 ],
 ana:{x:"บัฟเฟอร์ = <b>ฟองน้ำสองด้าน</b>: ด้าน A⁻ ซับกรด ด้าน HA ซับเบส · ฟองน้ำใหญ่ (เข้มข้นมาก) ซับได้มาก = buffer capacity สูง",c:[C.b]}},

isomer:{t:"Enantiomer: ภาพในกระจกที่ซ้อนกันไม่ได้",s:"30–40",
 objs:{
  mir:{k:"line",x:280,y:40,x2:0,y2:200,dash:"8 6",f:"#9aa3b5",w:3,o:0},
  mtx:{k:"txt",x:280,y:262,t:"กระจก",fs:14,f:C.k,o:0},
  A:{k:"grp",x:150,y:150,parts:[{k:"line",x2:0,y2:-56,w:4},{k:"line",x2:-56,y2:24,w:4},{k:"line",x2:56,y2:24,w:4},{k:"line",x2:0,y2:52,w:4},
     {k:"ball",r:24,f:"#3d3550",t:"C"},{k:"ball",y:-62,r:17,f:C.o,t:"1",fs:13},{k:"ball",x:-62,y:26,r:17,f:C.b,t:"2",fs:13},{k:"ball",x:62,y:26,r:17,f:C.a,t:"3",fs:13},{k:"ball",y:58,r:14,f:C.n,t:"4",fs:11}]},
  B:{k:"grp",x:410,y:150,o:0,parts:[{k:"line",x2:0,y2:-56,w:4},{k:"line",x2:56,y2:24,w:4},{k:"line",x2:-56,y2:24,w:4},{k:"line",x2:0,y2:52,w:4},
     {k:"ball",r:24,f:"#3d3550",t:"C"},{k:"ball",y:-62,r:17,f:C.o,t:"1",fs:13},{k:"ball",x:62,y:26,r:17,f:C.b,t:"2",fs:13},{k:"ball",x:-62,y:26,r:17,f:C.a,t:"3",fs:13},{k:"ball",y:58,r:14,f:C.n,t:"4",fs:11}]},
  x1:{k:"txt",x:150,y:262,t:"",fs:16,b:1,f:C.t,o:0},x2:{k:"txt",x:410,y:262,t:"",fs:16,b:1,f:C.r,o:0},
  bad:{k:"txt",x:280,y:40,t:"✗ ซ้อนไม่ได้",fs:18,b:1,f:C.o,o:0}
 },
 steps:[
  {c:"Carbon ที่จับ <b>4 หมู่ต่างกัน</b> = asymmetric (chiral) carbon · จำนวน stereoisomer สูงสุด = <b>2ⁿ</b>",s:"31–32"},
  {c:"Stereoisomer: ต่อกันเหมือนเดิมทุกพันธะ แต่<b>จัดตัวในที่ว่างต่างกัน</b> · ส่องกระจก ได้คู่ <b>enantiomer</b>",s:"34–35",set:show("mir","mtx","B")},
  {c:"ลองเลื่อนมาซ้อนกัน: หมู่ 2 กับ 3 อยู่สลับข้าง → <b>ซ้อนทับกันไม่ได้</b> (chiral)",s:35,set:{B:{x:150,o:.75},bad:{o:1}},fx:{B:"shake"}},
  {c:"Enantiomer มีสมบัติกายภาพเหมือนกัน แต่<b>บิดแสงโพลาไรซ์ทิศตรงข้าม</b>: (+) dextrorotatory · (−) levorotatory",s:36,set:{B:{x:410,o:1},bad:{o:0},x1:{t:"↻ บิดขวา (+)",o:1},x2:{t:"↺ บิดซ้าย (−)",o:1}}},
  {c:"ผสม 2 ตัวนี้ <b>1 : 1</b> = <b>racemic mixture</b> → การบิดแสงหักล้างกัน <b>ไม่บิดแสง</b> · ส่วน meso มีระนาบสมมาตรภายในจึงไม่บิดแสง",s:"39–40",set:{A:{x:230},B:{x:330},mir:{o:0},mtx:{o:0},x1:{x:280,t:"racemic: ไม่บิดแสง (0)"},x2:{o:0}}},
  {c:"คู่ที่<b>ไม่ใช่</b>ภาพในกระจกกัน = <b>diastereomer</b> → สมบัติกายภาพ<b>ต่างกัน</b> · thalidomide: enantiomer 2 ตัวออกฤทธิ์ต่างกันได้"+EX,s:"35–37",set:{A:{x:150},B:{x:410},mir:{o:1},mtx:{o:1},x1:{x:150,t:"enantiomer",o:1},x2:{t:"enantiomer",o:1}}}
 ],
 ana:{x:"<b>มือซ้าย-มือขวา</b>: นิ้วครบเหมือนกันทุกอย่าง แต่วางซ้อนกันไม่ได้ ใส่ถุงมือผิดข้างไม่ได้ — receptor ในร่างกายก็ \"ใส่ได้ข้างเดียว\" แบบนี้",c:[C.r]}},

config:{t:"R/S: ให้ H ชี้หลัง แล้ววน 1→2→3",s:"44–48",
 objs:{
  b1:{k:"line",x:200,y:160,x2:0,y2:-70,w:4},b2:{k:"line",x:200,y:160,x2:72,y2:42,w:4},b3:{k:"line",x:200,y:160,x2:-72,y2:42,w:4},b4:{k:"line",x:200,y:160,x2:22,y2:-20,w:3,dash:"4 4"},
  hh:{k:"ball",x:226,y:136,r:13,f:C.n,t:"H",fs:11,o:.45},
  cc:{k:"ball",x:200,y:160,r:24,f:"#3d3550",t:"C"},
  g1:{k:"ball",x:200,y:86,r:24,f:C.o,t:"OH",fs:14},
  g2:{k:"ball",x:276,y:204,r:24,f:C.a,t:"CHO",fs:12},
  g3:{k:"ball",x:124,y:204,r:24,f:C.b,t:"CH₂OH",fs:10},
  n1:{k:"txt",x:232,y:66,t:"1",fs:18,b:1,f:C.o,o:0},n2:{k:"txt",x:310,y:226,t:"2",fs:18,b:1,f:C.a,o:0},n3:{k:"txt",x:90,y:226,t:"3",fs:18,b:1,f:C.b,o:0},
  cw:{k:"path",d:"M236 90 A88 88 0 0 1 268 236",sw:3.5,arrow:1,o:0},
  ccw:{k:"path",d:"M164 90 A88 88 0 0 0 132 236",sw:3.5,arrow:1,o:0},
  L1:{k:"txt",x:450,y:70,t:"priority ตามเลขอะตอม",fs:15,b:1,f:C.k,o:0},
  L2:{k:"txt",x:450,y:110,t:"1 –OH  >  2 –CHO",fs:17,f:"#241c37",o:0},
  L3:{k:"txt",x:450,y:142,t:">  3 –CH₂OH  >  4 –H",fs:17,f:"#241c37",o:0},
  res:{k:"txt",x:450,y:210,t:"R",fs:44,b:1,f:C.g,o:0},
  fv:{k:"line",x:450,y:95,x2:0,y2:130,w:3,f:"#241c37",o:0},fh:{k:"line",x:395,y:160,x2:110,y2:0,w:3,f:"#241c37",o:0},
  ft:{k:"txt",x:450,y:80,t:"CHO",fs:15,b:1,o:0},fb:{k:"txt",x:450,y:242,t:"CH₂OH",fs:15,b:1,o:0},
  fr:{k:"txt",x:532,y:160,t:"OH",fs:16,b:1,f:C.o,o:0},fl:{k:"txt",x:372,y:160,t:"H",fs:16,b:1,o:0},
  fn:{k:"txt",x:450,y:276,t:"D-glyceraldehyde",fs:15,b:1,f:C.t,o:0}
 },
 steps:[
  {c:"Glyceraldehyde มี chiral carbon 1 ตัว ต่อกับ 4 หมู่: –OH, –CHO, –CH₂OH, –H",s:47},
  {c:"ขั้น 1 จัด <b>priority ตามเลขอะตอม</b> ของอะตอมที่ติด C: <b>–OH > –CHO > –CH₂OH > –H</b> (C=O นับเหมือน O 2 ตัว)",s:48,set:show("n1","n2","n3","L1","L2","L3")},
  {c:"ขั้น 2 หมุนให้หมู่ priority <b>ต่ำสุด (H) ชี้ไปด้านหลัง</b> (จางๆ = อยู่หลัง)",s:47,fx:{hh:"pulse"}},
  {c:"ขั้น 3 วน 1 → 2 → 3 · <b>ตามเข็มนาฬิกา = R</b> (rectus)",s:47,set:{cw:{o:1},res:{t:"R",f:C.g,o:1}},fx:{res:"pulse"}},
  {c:"ถ้าสลับ 2 กับ 3 → วน<b>ทวนเข็ม = S</b> (sinister) · ระบบ R/S ใช้ได้กับ chiral C <b>ทุกตัว</b>",s:47,set:{g2:{x:124},g3:{x:276},n2:{x:90},n3:{x:310},cw:{o:0},ccw:{o:1},res:{t:"S",f:C.r}},fx:{res:"pulse"}},
  {c:"ระบบ <b>D/L</b> (Fischer): ดู –OH ที่ chiral C <b>ตัวสุดท้าย</b> · อยู่ขวา = D · ซ้าย = L · ⚠ D/L ≠ d/l (ทิศบิดแสงต้องวัดจริง)",s:"44–46",
   set:M(hide("L1","L2","L3","res"),show("fv","fh","ft","fb","fr","fl","fn"))}
 ],
 ana:{x:"<b>พวงมาลัยรถ</b>: ให้ H อยู่หลังพวงมาลัย แล้วหมุนตาม 1→2→3 · หมุนขวา (ตามเข็ม) = <b>R</b> · หมุนซ้าย = <b>S</b>",c:[C.g]}}
};
/* ---------------- บท 2 ---------------- */
(function(){
const Y=[50,94,138,182,226,270];
const chain={};
Y.forEach((y,i)=>{chain["c"+(i+1)]={k:"box",x:170,y,w:56,h:30,f:"#fff",st:C.k,t:"C"+(i+1),fs:14,o:i<3?1:0};
  chain["r"+(i+1)]={k:"txt",x:250,y,t:"",fs:16,b:1,f:C.k,o:i<3?1:0};
  if(i<5)chain["l"+(i+1)]={k:"line",x:170,y:y+15,x2:0,y2:14,w:3,o:i<2?1:0};});
const lines={};
ANMD.s02={
basic:{t:"นับคาร์บอน + ดูหมู่ C=O → ตั้งชื่อน้ำตาล",s:"2–5",
 objs:Object.assign({},(()=>{const o={};for(const k in chain)if(k[0]==="l")o[k]=chain[k];for(const k in chain)if(k[0]!=="l")o[k]=chain[k];return o;})(),{
  nm:{k:"txt",x:430,y:80,t:"Glyceraldehyde",fs:22,b:1,f:C.a},
  ty:{k:"txt",x:430,y:122,t:"aldose · 3 C = triose",fs:17,f:"#241c37"},
  ex:{k:"txt",x:430,y:164,t:"(CH₂O)ₙ · n ≥ 3",fs:16,f:C.k},
  ex2:{k:"txt",x:430,y:204,t:"",fs:16,b:1,f:C.t}}),
 steps:[
  {c:"คาร์โบไฮเดรต = <b>polyhydroxy aldehyde หรือ ketone</b> · เล็กสุดมี 3 C · C1 เป็น –CHO → <b>aldose</b> · 3 C = <b>triose</b>",s:"2–4",set:{r1:{t:"–CHO",f:C.a},r2:{t:"–OH"},r3:{t:"–CH₂OH"}}},
  {c:"ต่อเพิ่มเป็น 5 C = <b>pentose</b> เช่น ribose (aldopentose)",s:3,set:M(show("c4","c5","r4","r5","l3","l4"),{r3:{t:"–OH"},r4:{t:"–OH"},r5:{t:"–CH₂OH"},nm:{t:"Ribose"},ty:{t:"aldose · 5 C = pentose"}})},
  {c:"6 C = <b>hexose</b> · glucose มี –CHO ที่ C1 = <b>aldohexose</b>",s:4,set:M(show("c6","r6","l5"),{r5:{t:"–OH"},r6:{t:"–CH₂OH"},nm:{t:"Glucose"},ty:{t:"aldose · 6 C = aldohexose"}}),fx:{r1:"pulse"}},
  {c:"ย้าย C=O ไปที่ <b>C2</b> (ketone กลางสาย) = <b>ketose</b> → fructose = <b>ketohexose</b>",s:4,set:{r1:{t:"–CH₂OH",f:C.k},r2:{t:"=O (ketone)",f:C.r},nm:{t:"Fructose",f:C.r},ty:{t:"ketose · 6 C = ketohexose"}},fx:{r2:"pulse"}},
  {c:"นับ chiral C: glucose มี C2–C5 = 4 ตัว → <b>2⁴ = 16</b> · fructose มี C3–C5 = 3 ตัว → <b>2³ = 8</b>",s:5,set:{c3:{f:"#FBF1DC"},c4:{f:"#FBF1DC"},c5:{f:"#FBF1DC"},ex2:{t:"chiral C3–C5 → 2³ = 8"}}},
  {c:"ขนาด: <b>mono</b> 1 หน่วย · <b>oligo</b> 2–10 หน่วย · <b>poly</b> หลายหน่วย (ต่อด้วย O-glycosidic linkage)",s:"3, 22",set:{ex:{t:"mono · oligo (2–10) · poly"},ex2:{t:""}}}
 ],
 ana:{x:"<b>ขบวนรถไฟคาร์บอน</b>: นับตู้ = tri/tetr/pent/hex-ose · หัวขบวนเป็น –CHO = <b>aldose</b> · ตู้ที่ 2 เป็น C=O = <b>ketose</b>",c:[C.a]}},

iso:{t:"ปิดวงน้ำตาล → เกิด α / β anomer",s:"10–14, 48",
 objs:{
  b23:{k:"line",x:290,y:215,x2:-80,y2:0,w:4},b34:{k:"line",x:210,y:215,x2:-50,y2:-45,w:4},b45:{k:"line",x:160,y:170,x2:50,y2:-50,w:4},
  b5o:{k:"line",x:210,y:120,x2:90,y2:0,w:4},b56:{k:"line",x:210,y:120,x2:0,y2:-56,w:4},
  bo1:{k:"line",x:300,y:120,x2:40,y2:50,w:4,f:C.o,o:0},b12:{k:"line",x:340,y:170,x2:-50,y2:45,w:4,o:0},
  bop:{k:"line",x:290,y:215,x2:130,y2:0,w:4},
  bdn:{k:"line",x:340,y:170,x2:0,y2:52,w:3,o:0},bup:{k:"line",x:340,y:170,x2:0,y2:-50,w:3,o:0},
  O:{k:"ball",x:300,y:120,r:18,f:C.o,t:"OH",fs:12},
  c1:{k:"ball",x:420,y:215,r:18,f:"#3d3550",t:"C1",fs:11},c2:{k:"ball",x:290,y:215,r:18,f:"#3d3550",t:"C2",fs:11},c3:{k:"ball",x:210,y:215,r:18,f:"#3d3550",t:"C3",fs:11},
  c4:{k:"ball",x:160,y:170,r:18,f:"#3d3550",t:"C4",fs:11},c5:{k:"ball",x:210,y:120,r:18,f:"#3d3550",t:"C5",fs:11},c6:{k:"ball",x:210,y:62,r:16,f:C.n,t:"C6",fs:10},
  cho:{k:"txt",x:470,y:215,t:"=O",fs:17,b:1,f:C.o},
  oh:{k:"ball",x:340,y:224,r:16,f:C.o,t:"OH",fs:11,o:0},
  la:{k:"txt",x:465,y:240,t:"α : –OH ล่าง",fs:17,b:1,f:C.b,o:0},lb:{k:"txt",x:465,y:100,t:"β : –OH บน",fs:17,b:1,f:C.g,o:0},
  mu:{k:"txt",x:465,y:170,t:"α ⇄ β (mutarotation)",fs:15,b:1,f:C.k,o:0},
  ring:{k:"txt",x:250,y:168,t:"",fs:14,b:1,f:C.a}
 },
 steps:[
  {c:"Glucose สายเปิด: C1 เป็น C=O (aldehyde) · C5 มี –OH",s:12},
  {c:"–OH ของ <b>C5</b> เอื้อมไปทำปฏิกิริยากับ C=O ของ <b>C1</b>…",s:12,fx:{O:"pulse",c1:"pulse"}},
  {c:"ได้ <b>hemiacetal</b> วง 6 เหลี่ยม (5 C + 1 O) = <b>pyranose</b> · (วง 5 เหลี่ยม = furanose) · C1 กลายเป็น <b>anomeric carbon</b>",s:"11–13",
   set:{c1:{x:340,y:170},bop:{o:0},bo1:{o:1},b12:{o:1},O:{t:"O"},cho:{o:0},ring:{t:"pyranose"}},fx:{c1:"glow"}},
  {c:"–OH ที่ C1 อยู่<b>ด้านล่าง</b> = <b>α-anomer</b>",s:13,set:{oh:{o:1,y:224},bdn:{o:1},la:{o:1}}},
  {c:"–OH ที่ C1 อยู่<b>ด้านบน</b> = <b>β-anomer</b>",s:13,set:{oh:{y:114},bdn:{o:0},bup:{o:1},lb:{o:1}}},
  {c:"ในน้ำ α ⇄ β เปลี่ยนไปมา<b>ผ่านสายเปิด</b>จนสมดุล = <b>mutarotation</b> · β-D-glucose คงตัวกว่า (–OH ที่ C1 อยู่ equatorial) · chair คงตัวกว่า boat",s:"14, 48",set:{mu:{o:1}},fx:{oh:"shake",mu:"pulse"}}
 ],
 ana:{x:"<b>งูกินหาง</b>: หาง (O ของ C5) วนมากัดหัว (C1) เป็นวง · ปลายหัวที่เหลือชี้<b>ลง = α</b> ชี้<b>ขึ้น = β</b> · ในน้ำงูคลายปากแล้วกัดใหม่ได้เรื่อยๆ",c:[C.g]}},

deriv:{t:"น้ำตาลตัวเดิม เปลี่ยนชุดที่หัว/เท้า",s:"16–21",
 objs:{
  ln:{k:"line",x:200,y:80,x2:0,y2:140,w:4},
  c1:{k:"box",x:200,y:60,w:170,h:42,f:"#fff",st:C.a,t:"C1 : –CHO",fs:16},
  md:{k:"box",x:200,y:150,w:170,h:42,f:"#fff",st:C.k,t:"C2–C5 : –OH",fs:16},
  c6:{k:"box",x:200,y:240,w:170,h:42,f:"#fff",st:C.b,t:"C6 : –CH₂OH",fs:16},
  ag:{k:"box",x:380,y:60,w:110,h:40,f:C.p,st:C.p,t:"aglycone",tc:"#fff",fs:15,o:0},
  agl:{k:"line",x:285,y:60,x2:40,y2:0,w:4,f:C.p,o:0},
  nm:{k:"txt",x:430,y:140,t:"D-glucose",fs:22,b:1,f:C.t},
  kd:{k:"txt",x:430,y:180,t:"น้ำตาลต้นแบบ",fs:16,f:"#241c37"}
 },
 steps:[
  {c:"เริ่มจาก D-glucose: หัว C1 = –CHO · ตัว C2–C5 = –OH · เท้า C6 = –CH₂OH"},
  {c:"ออกซิไดซ์ <b>C1</b> (–CHO → –COOH) = <b>aldonic acid</b> เช่น gluconic acid",s:18,set:{c1:{t:"C1 : –COOH",f:"#FBE8E6"},nm:{t:"Gluconic acid"},kd:{t:"aldonic acid · ออกซิไดซ์ C1"}},fx:{c1:"pulse"}},
  {c:"ออกซิไดซ์ <b>C6</b> (–CH₂OH → –COOH) = <b>uronic acid</b> เช่น glucuronic acid",s:18,set:{c1:{t:"C1 : –CHO",f:"#fff"},c6:{t:"C6 : –COOH",f:"#FBE8E6"},nm:{t:"Glucuronic acid"},kd:{t:"uronic acid · ออกซิไดซ์ C6"}},fx:{c6:"pulse"}},
  {c:"ออกซิไดซ์<b>ทั้งสองปลาย</b> = <b>aldaric acid</b> เช่น glucaric acid",s:18,set:{c1:{t:"C1 : –COOH",f:"#FBE8E6"},nm:{t:"Glucaric acid"},kd:{t:"aldaric acid · ทั้ง C1 และ C6"}},fx:{c1:"pulse",c6:"pulse"}},
  {c:"<b>รีดิวซ์</b> C=O → –OH = <b>sugar alcohol</b>",s:16,set:{c1:{t:"C1 : –CH₂OH",f:"#E5F4EA"},c6:{t:"C6 : –CH₂OH",f:"#fff"},nm:{t:"Sugar alcohol"},kd:{t:"รีดิวซ์ C=O"}},fx:{c1:"pulse"}},
  {c:"แทน –OH ด้วย <b>–NH₂</b> = <b>amino sugar</b> เช่น glucosamine · (แทนด้วย phosphate/sulfate = sugar ester เช่น glucose-6-phosphate)",s:"17, 19",set:{c1:{t:"C1 : –CHO",f:"#fff"},md:{t:"C2 : –NH₂",f:"#E8F0FA"},nm:{t:"Glucosamine"},kd:{t:"amino sugar"}},fx:{md:"pulse"}},
  {c:"แทน –OH ด้วย <b>–H</b> = <b>deoxy sugar</b> เช่น 2-deoxyribose · L-fucose, L-rhamnose = 6-deoxy sugar",s:20,set:{md:{t:"C2 : –H",f:"#F1EAFA"},nm:{t:"Deoxy sugar"},kd:{t:"–OH → –H (ไม่มี O)"}},fx:{md:"pulse"}},
  {c:"น้ำตาลจับกับส่วนที่ไม่ใช่น้ำตาล = <b>glycoside</b> = <b>aglycone (genin) + น้ำตาล</b> · aglycone มักเป็นส่วนออกฤทธิ์ ใช้เป็นยา",s:21,set:{md:{t:"C2–C5 : –OH",f:"#fff"},ag:{o:1},agl:{o:1},nm:{t:"Glycoside"},kd:{t:"aglycone + น้ำตาล"}},fx:{ag:"pulse"}}
 ],
 ana:{x:"<b>ตัวละครเดิมเปลี่ยนชุด</b>: ใส่ชุดกรดที่<b>หัว</b> = aldo<b>nic</b> · ที่<b>เท้า</b> = u<b>ronic</b> · <b>ทั้งคู่</b> = alda<b>ric</b>",c:[C.a]}},

di:{t:"ต่อน้ำตาล 2 ตัว + ทดสอบ Benedict",s:"22–25",
 objs:{
  g1:{k:"hex",x:110,y:140,r:36,f:"#FCEFD6",st:C.a,t:"Glc",fs:16},
  g2:{k:"hex",x:330,y:140,r:36,f:"#FCEFD6",st:C.a,t:"Glc",fs:16},
  fr:{k:"hex",x:330,y:140,r:36,n:5,f:"#FBE3DA",st:C.r,t:"Fru",fs:16,o:0},
  lo:{k:"ball",x:151,y:140,r:9,f:C.o,o:0},
  wa:{k:"ball",x:150,y:140,r:18,f:C.h,t:"H₂O",fs:11,o:0},
  bd:{k:"txt",x:150,y:196,t:"",fs:17,b:1,f:C.t},
  nm:{k:"txt",x:150,y:250,t:"",fs:21,b:1,f:"#241c37"},
  tb:{k:"tube",x:440,y:140,f:"#3F6FB5",t:"Benedict"},
  rs:{k:"txt",x:440,y:40,t:"",fs:15,b:1,f:C.k}
 },
 steps:[
  {c:"Monosaccharide 2 ตัว ใช้ <b>anomeric C</b> ต่อกันด้วย <b>O-glycosidic linkage</b>"},
  {c:"ต่อกันแล้ว<b>ปล่อยน้ำ 1 โมเลกุล</b> · Glc-α(1→4)-Glc = <b>Maltose</b>",s:23,set:{g2:{x:192},lo:{o:1},wa:{y:60,o:1},bd:{t:"α(1→4)"},nm:{t:"Maltose"}},fx:{lo:"pulse"}},
  {c:"Maltose ยังมี <b>anomeric –OH ว่าง</b> → รีดิวซ์ Cu²⁺ ได้ = <b>reducing sugar</b> · Benedict เปลี่ยนเป็นสีแดงอิฐ",s:"25, 50",set:{wa:{o:0},tb:{f:"#C2551F"},rs:{t:"แดงอิฐ = reducing"}},fx:{tb:"glow"}},
  {c:"Gal-β(1→4)-Glc = <b>Lactose</b> · C1 ของ glucose ยังว่าง → ยังเป็น <b>reducing</b>",s:"23, 25",set:{g1:{t:"Gal",f:"#F1EAFA"},bd:{t:"β(1→4)"},nm:{t:"Lactose"},rs:{t:"แดงอิฐ = reducing"}},fx:{g1:"pulse"}},
  {c:"Glc-α1→β2-Fru = <b>Sucrose</b> · ใช้ anomeric C <b>ทั้งสองตัว</b> ไม่มีมือว่าง → <b>non-reducing</b> · Benedict ไม่เปลี่ยนสี",s:"23, 25",set:{g1:{t:"Glc",f:"#FCEFD6"},g2:{o:0},fr:{x:192,o:1},bd:{t:"α1→β2"},nm:{t:"Sucrose"},tb:{f:"#3F6FB5"},rs:{t:"ยังน้ำเงิน = non-reducing"}},fx:{tb:"shake"}}
 ],
 note:"สีของ Benedict (น้ำเงิน → แดงอิฐ) เป็นภาพประกอบ"+EX,
 ana:{x:"<b>จับมือ</b>: น้ำตาลแต่ละตัวมี \"มือ anomeric\" · ถ้ายังเหลือมือว่าง = ไปจับ Cu²⁺ ได้ (reducing) · sucrose จับมือกันหมดทั้งสองข้าง จึง non-reducing",c:[C.r]}},

poly:{t:"Starch vs Cellulose: glucose เดียวกัน คนละพันธะ",s:"31–34, 44",
 objs:Object.assign({
  l1:{k:"line",x:70,y:100,x2:250,y2:0,w:4,f:C.a},l2:{k:"line",x:70,y:220,x2:250,y2:0,w:4,f:C.g},
  br:{k:"line",x:170,y:100,x2:50,y2:70,w:4,f:C.a,o:0}
 },Object.fromEntries([...Array(6)].map((_,i)=>["a"+i,{k:"ball",x:70+50*i,y:100,r:16,f:C.a}])),
   Object.fromEntries([...Array(6)].map((_,i)=>["c"+i,{k:"ball",x:70+50*i,y:220,r:16,f:C.g}])),{
  b1:{k:"ball",x:195,y:135,r:14,f:C.a,o:0},b2:{k:"ball",x:220,y:170,r:14,f:C.a,o:0},
  t1:{k:"txt",x:195,y:62,t:"Starch (amylose): α(1→4)",fs:16,b:1,f:C.a},
  t2:{k:"txt",x:195,y:262,t:"Cellulose: β(1→4)",fs:16,b:1,f:C.g},
  am:{k:"char",x:470,y:160,r:26,f:C.t,t:"amylase",fs:13},
  no:{k:"txt",x:470,y:110,t:"",fs:16,b:1,f:C.o},
  io:{k:"txt",x:470,y:60,t:"",fs:15,b:1,f:"#2F4F9E"}}),
 steps:[
  {c:"ทั้งคู่เป็น <b>D-glucose</b> ต่อกันยาว (homopolysaccharide) · ต่างกันที่<b>พันธะ</b>: starch α(1→4) · cellulose β(1→4) สายตรง ไม่ละลายน้ำ",s:"31, 34"},
  {c:"เอนไซม์ amylase เข้าหา starch…"+EX,set:{am:{x:420,y:100}}},
  {c:"Amylase ตัดพันธะ <b>α(1→4)</b> ได้ → starch ถูกย่อยเป็นหน่วยเล็ก"+EX,set:Object.assign({l1:{o:0}},Object.fromEntries([...Array(6)].map((_,i)=>["a"+i,{x:60+58*i,y:90+(i%2)*26}]))),fx:{am:"pulse"}},
  {c:"แต่ตัดพันธะ <b>β(1→4)</b> ของ cellulose<b>ไม่ได้</b> → cellulose จึงเป็น<b>ใยอาหาร (dietary fiber)</b> · resistant starch ก็ย่อยไม่ได้ในลำไส้เล็ก สมบัติเหมือนใยอาหาร"+EX,s:"34, 44",set:{am:{x:420,y:220},no:{t:"✗ ตัดไม่ได้",y:168}},fx:{am:"shake"}},
  {c:"Amylose + I₂ → <b>สีน้ำเงิน</b> · amylopectin → สีน้ำตาลแดง/ม่วงแดง",s:32,set:Object.assign({am:{x:470,y:160,o:0},no:{t:""},l1:{o:1},io:{t:"+ I₂ → น้ำเงิน"}},Object.fromEntries([...Array(6)].map((_,i)=>["a"+i,{x:70+50*i,y:100,f:"#2F4F9E"}])))},
  {c:"แตกแขนงด้วย <b>α(1→6)</b>: amylopectin ทุก 24–30 หน่วย (~80% ของแป้ง) · <b>glycogen</b> แขนงสั้นและถี่กว่า (8–12 หน่วย)",s:"32–33",set:Object.assign({io:{t:""},br:{o:1},b1:{o:1},b2:{o:1},t1:{t:"Amylopectin/Glycogen: + α(1→6)"}},Object.fromEntries([...Array(6)].map((_,i)=>["a"+i,{f:C.a}]))),fx:{br:"pulse"}}
 ],
 ana:{x:"<b>กรรไกรที่ตัดได้ลายเดียว</b>: amylase ตัดได้แค่ลาย α · เจอด้ายลาย β (cellulose) ตัดไม่เข้า จึงผ่านลำไส้ไปเป็นใยอาหาร",c:[C.t]}},

test:{t:"หยดสารทดสอบ แล้วดูหลอดไหนเปลี่ยนสี",s:"50–54",kind:"lab",
 lab:{samples:[["glc","Glucose"],["fru","Fructose"],["rib","Ribose"],["suc","Sucrose"],["sta","Starch"],["wat","น้ำกลั่น"]],
  intro:"เลือกสารทดสอบด้านบน แล้วดูว่าหลอดไหนเปลี่ยนสี (น้ำกลั่น = ตัวควบคุม)",
  tests:[
   {l:"Molisch",what:"คาร์โบไฮเดรตทุกชนิด (furfural)",s:"51–52",res:{glc:["#8A3A66","วงม่วง"],fru:["#8A3A66","วงม่วง"],rib:["#8A3A66","วงม่วง"],suc:["#8A3A66","วงม่วง"],sta:["#8A3A66","วงม่วง"]}},
   {l:"Benedict",what:"reducing sugar",s:50,res:{glc:["#C2551F","แดงอิฐ"],fru:["#C2551F","แดงอิฐ"],rib:["#C2551F","แดงอิฐ"]},note:"sucrose และแป้งไม่มี anomeric –OH ว่างเพียงพอ"},
   {l:"Seliwanoff",what:"ketose",s:"51, 54",res:{fru:["#C2363C","แดง"],suc:["#C2363C","แดง"]},note:"sucrose มี fructose เป็นองค์ประกอบ"},
   {l:"Bial",what:"pentose",s:"51, 53",res:{rib:["#2E7D5B","เขียว"]}},
   {l:"Iodine",what:"แป้ง",s:54,res:{sta:["#2F4F9E","น้ำเงินเข้ม"]}}
  ]},
 note:"สีของผลบวกเป็นภาพประกอบ"+EX+" · หลักการทดสอบตามเอกสาร",
 ana:{x:"เหมือน<b>ตรวจบัตรเข้างาน</b>: แต่ละน้ำยาเปิดประตูให้เฉพาะคนที่มีบัตรตรงกัน (reducing · ketose · pentose · แป้ง)",c:[C.p]}}
};
})();
/* ---------------- บท 3 ---------------- */
(function(){
/* fatty-acid chain: 18 C zigzag, cis kink at each Δ position, fitted into a box */
function fa(dbs){const n=18,st=22;let ang=0,x=0,y=0;const P=[[0,0]];
  for(let i=1;i<n;i++){const up=i%2?1:-1;const a=ang+up*30*Math.PI/180;x+=st*Math.cos(a);y+=st*Math.sin(a);P.push([x,y]);
    if(dbs.includes(i+1))ang+= -38*Math.PI/180;}
  const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]);const mx=Math.min(...xs),Mx=Math.max(...xs),my=Math.min(...ys),My=Math.max(...ys);
  const sc=Math.min(400/(Mx-mx),150/((My-my)||1),1.15);const ox=40-mx*sc+(400-(Mx-mx)*sc)/2,oy=120-((my+My)/2)*sc;
  const Q=P.map(([a,b])=>[a*sc+ox,b*sc+oy]);let d="M"+Q.map(p=>p[0].toFixed(1)+" "+p[1].toFixed(1)).join(" L");
  dbs.forEach(k=>{const A=Q[k-1],B=Q[k];const dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy),nx=-dy/L*6,ny=dx/L*6;
    d+=` M${(A[0]+nx+dx*.15).toFixed(1)} ${(A[1]+ny+dy*.15).toFixed(1)} L${(B[0]+nx-dx*.15).toFixed(1)} ${(B[1]+ny-dy*.15).toFixed(1)}`;});
  return {d,s:Q[0],e:Q[n-1]};}
const FA=[[[],"Stearic acid","18:0","อิ่มตัว (ไม่มีพันธะคู่)",69.6,"ของแข็ง"],[[9],"Oleic acid","18:1 Δ9","ω-9",13.4,"ของเหลว"],[[9,12],"Linoleic acid","18:2 Δ9,12","ω-6",-5,"ของเหลว"],[[9,12,15],"α-Linolenic acid","18:3 Δ9,12,15","ω-3",-11,"ของเหลว"]];
const CH=FA.map(f=>fa(f[0]));
/* phospholipid "lollipop": head at origin, tails down */
const PL=()=>({k:"grp",parts:[{k:"line",x:-5,y:10,x2:0,y2:38,w:3,f:"#8A93A0"},{k:"line",x:5,y:10,x2:0,y2:38,w:3,f:"#8A93A0"},{k:"ball",r:11,f:C.t}]});
const lip={};for(let i=0;i<8;i++)lip["p"+i]=Object.assign(PL(),{x:80+60*i,y:180+((i*37)%60),rot:(i*67)%360});
const mono={},mic={},bil={};
for(let i=0;i<8;i++){mono["p"+i]={x:100+50*i,y:112,rot:180};
  const a=i/8*2*Math.PI,cx=280,cy=200,R=70;const px=cx+R*Math.cos(a),py=cy+R*Math.sin(a);mic["p"+i]={x:px,y:py,rot:Math.atan2(cy-py,cx-px)*180/Math.PI-90};
  bil["p"+i]=i<4?{x:190+60*i,y:150,rot:0}:{x:190+60*(i-4),y:252,rot:180};}

ANMD.s03={
basic:{t:"ลิพิดละลายในน้ำไหม? หยดดู",s:"2–3",
 objs:{
  w:{k:"tube",x:130,y:150,f:"#DCEBF7",t:"น้ำ",fs:16},e:{k:"tube",x:280,y:150,f:"#EEF0F2",t:"Ether",fs:16},c:{k:"tube",x:430,y:150,f:"#EEF0F2",t:"Chloroform",fs:16},
  o1:{k:"ball",x:130,y:40,r:11,f:C.y,o:0},o2:{k:"ball",x:280,y:40,r:11,f:C.y,o:0},o3:{k:"ball",x:430,y:40,r:11,f:C.y,o:0},
  ly:{k:"box",x:130,y:132,w:30,h:12,rx:3,f:C.y,st:"none",o:0},
  r1:{k:"txt",x:130,y:256,t:"",fs:15,b:1,f:C.o},r2:{k:"txt",x:280,y:256,t:"",fs:15,b:1,f:C.g},r3:{k:"txt",x:430,y:256,t:"",fs:15,b:1,f:C.g}
 },
 steps:[
  {c:"เตรียมตัวทำละลาย 3 หลอด: น้ำ (มีขั้ว) · ether และ chloroform (ไม่มีขั้ว)",s:3},
  {c:"หยดน้ำมัน (ลิพิด) ลงทุกหลอด…",set:show("o1","o2","o3")},
  {c:"ในน้ำ: ลิพิด<b>ไม่ละลาย</b> ลอยแยกชั้น เพราะไม่มีขั้ว ไม่เกิด H-bond กับน้ำ",s:3,set:{o1:{y:126,o:0},ly:{o:1},r1:{t:"แยกชั้น"}},fx:{ly:"pulse"}},
  {c:"ใน ether / chloroform: <b>ละลายดี</b> (ตัวทำละลายอินทรีย์ไม่มีขั้ว) · acetone ละลายได้เล็กน้อย",s:3,set:{o2:{y:150,o:0},o3:{y:150,o:0},e:{f:"#F7E7A6"},c:{f:"#F7E7A6"},r2:{t:"ละลาย"},r3:{t:"ละลาย"}},fx:{e:"glow",c:"glow"}},
  {c:"ลิพิดหลายชนิดเป็น <b>amphipathic</b> (มีทั้งส่วนมีขั้วและไม่มีขั้ว) · หน้าที่: สะสมพลังงาน · membrane · ฉนวน · สารตั้งต้น steroid hormone และ vitamin A D E K",s:"2–3"}
 ],
 ana:{x:"<b>Like dissolves like</b>: คนนิสัยเหมือนกันเข้ากันได้ · น้ำ (มีขั้ว) กับน้ำมัน (ไม่มีขั้ว) จึงไม่ยอมผสมกัน",c:[C.y]}},

fa:{t:"เพิ่มพันธะคู่ แล้วดูสายงอ + จุดหลอมเหลว",s:"4–6, 31",kind:"slider",
 objs:Object.assign({},Object.fromEntries(CH.map((c,i)=>["ch"+i,{k:"path",d:c.d,sw:4,o:i?0:1}])),{
  cooh:{k:"txt",x:CH[0].s[0],y:CH[0].s[1]+26,t:"–COOH (C1)",fs:14,b:1,f:C.o},
  ch3:{k:"txt",x:CH[0].e[0],y:CH[0].e[1]+26,t:"CH₃ (ω)",fs:14,b:1,f:C.b},
  nm:{k:"txt",x:150,y:232,t:"",fs:19,b:1,f:C.r},sy:{k:"txt",x:150,y:266,t:"",fs:16,f:"#241c37"},
  om:{k:"txt",x:345,y:232,t:"",fs:16,b:1,f:C.b},st:{k:"txt",x:345,y:266,t:"",fs:15,f:C.k},
  th:{k:"box",x:500,y:180,w:22,h:150,rx:11,f:"#fff",st:C.k},
  mp:{k:"ball",x:500,y:180,r:14,f:C.o},mpt:{k:"txt",x:500,y:276,t:"",fs:14,b:1,f:C.o}}),
 sl:{min:0,max:3,step:1,v:0,lab:"จำนวนพันธะคู่ (cis)",fmt:v=>v+" คู่",marks:[[0,"Stearic"],[1,"Oleic"],[2,"Linoleic"],[3,"Linolenic"]]},
 up:(v,S)=>{const f=FA[v],c=CH[v];for(let i=0;i<4;i++)S.set("ch"+i,{o:i===v?1:0});
  S.set("cooh",{x:c.s[0],y:c.s[1]+26});S.set("ch3",{x:Math.min(520,c.e[0]),y:c.e[1]+(c.e[1]>150?-24:26)});
  S.set("nm",{t:f[1]});S.set("sy",{t:f[2]});S.set("om",{t:f[3]});S.set("st",{t:"อุณหภูมิห้อง: "+f[5]});
  const yy=245-(f[4]+15)/85*130;S.set("mp",{y:yy});S.set("mpt",{t:"mp ≈ "+f[4]+"°C"});
  S.cap(`<b>${f[1]}</b> ${f[2]} · Δ นับจาก –COOH · ω นับจาก –CH₃ (ω = 18 − Δ ตัวสุดท้าย) · พันธะคู่ <b>cis</b> ทำให้สายงอ อัดแน่นไม่ได้ → จุดหลอมเหลว<b>ต่ำลง</b> · สายยาวขึ้น → จุดหลอมเหลวสูงขึ้น <span class="slide">สไลด์ 4–6, 31</span>`);},
 note:"ค่าจุดหลอมเหลว (°C) เป็นค่าโดยประมาณ"+EX,
 ana:{x:"<b>ดินสอในกล่อง</b>: ดินสอตรง (saturated) เรียงแน่นจนแข็ง · ดินสอหัก/งอ (cis) วางชิดกันไม่ได้ จึงหลวม = เหลวง่าย",c:[C.r]}},

class:{t:"ต่อเลโก้ลิพิด: simple → compound → derived",s:"11–14",
 objs:{
  gl:{k:"box",x:110,y:150,w:44,h:130,f:"#E5F4EA",st:C.g,t:"G",fs:18},
  f1:{k:"box",x:620,y:105,w:160,h:28,rx:8,f:"#FBF1DC",st:C.a,t:"FA",fs:14,o:0},f2:{k:"box",x:620,y:150,w:160,h:28,rx:8,f:"#FBF1DC",st:C.a,t:"FA",fs:14,o:0},f3:{k:"box",x:620,y:195,w:160,h:28,rx:8,f:"#FBF1DC",st:C.a,t:"FA",fs:14,o:0},
  ph:{k:"ball",x:620,y:195,r:16,f:C.p,t:"P",fs:13,o:0},ch:{k:"ball",x:620,y:195,r:16,f:C.b,t:"X",fs:13,o:0},
  nm:{k:"txt",x:420,y:60,t:"",fs:20,b:1,f:C.r},ds:{k:"txt",x:420,y:258,t:"",fs:15,f:"#241c37"},
  i1:{k:"box",x:620,y:150,w:46,h:30,rx:6,f:"#F1EAFA",st:C.p,t:"C5",fs:13,o:0},i2:{k:"box",x:620,y:150,w:46,h:30,rx:6,f:"#F1EAFA",st:C.p,t:"C5",fs:13,o:0},i3:{k:"box",x:620,y:150,w:46,h:30,rx:6,f:"#F1EAFA",st:C.p,t:"C5",fs:13,o:0}
 },
 steps:[
  {c:"<b>Glycerol</b> (แกน 3 แขน) พร้อมรับกรดไขมัน",s:14},
  {c:"Glycerol + FA 3 สาย (ester) = <b>triacylglycerol (TG)</b> → <b>simple lipid</b> (เช่นเดียวกับ wax)",s:"11, 15",set:{f1:{x:225,o:1},f2:{x:225,o:1},f3:{x:225,o:1},nm:{t:"Simple lipid: TG"},ds:{t:"glycerol + FA 3 สาย"}},fx:{gl:"pulse"}},
  {c:"Wax = FA สายยาว + <b>แอลกอฮอล์สายยาว</b> (ไม่ใช่ glycerol) เช่น ไขผึ้ง",s:19,set:{gl:{t:"ROH",f:"#FBE8E6"},f2:{o:0},f3:{o:0},f1:{y:150},nm:{t:"Simple lipid: Wax"},ds:{t:"FA C14–36 + alcohol C16–30"}}},
  {c:"Simple lipid + สารอื่น (phosphate, alcohol ฯลฯ) = <b>compound lipid</b> เช่น phosphoglyceride",s:"11, 17",set:{gl:{t:"G",f:"#E5F4EA"},f1:{y:105},f2:{o:1},ph:{x:182,o:1},ch:{x:226,o:1},nm:{t:"Compound lipid"},ds:{t:"glycerol + 2 FA + phosphate + X"}},fx:{ph:"pulse"}},
  {c:"ย่อยสลาย simple/compound lipid ได้ชิ้นส่วน = <b>derived lipid</b> เช่น fatty acid, glycerol",s:11,set:{f1:{x:330,y:90},f2:{x:330,y:140},ph:{x:300,y:200},ch:{x:350,y:200},gl:{x:90},nm:{t:"Derived lipid"},ds:{t:"ได้จากการย่อยสลาย"}},fx:{f1:"shake",f2:"shake"}},
  {c:"ลิพิดที่ไม่มี FA: ต่อจาก <b>isoprene (C5)</b> = terpene (vit A E K) · วงแหวน = steroid → กลุ่ม miscellaneous / derived",s:"11, 25, 28",
   set:M(hide("gl","f1","f2","ph","ch"),{i1:{x:200,o:1},i2:{x:250,o:1},i3:{x:300,o:1},nm:{t:"Isoprenoid: terpene · steroid"},ds:{t:"isoprene C5 ต่อกัน"}}),fx:{i2:"pulse"}}
 ],
 ana:{x:"<b>ตัวต่อเลโก้</b>: ฐาน glycerol + แท่ง FA = ของพื้นฐาน (simple) · ติดชิ้นพิเศษเพิ่ม = compound · แกะออกเป็นชิ้น = derived",c:[C.g]}},

memb:{t:"Phospholipid จัดตัวเองในน้ำ",s:"17, 40–41",
 objs:Object.assign({
  wt:{k:"box",x:280,y:205,w:540,h:186,rx:10,f:"#E6F1FA",st:"none"},
  wl:{k:"txt",x:520,y:126,t:"น้ำ",fs:15,b:1,f:C.b},al:{k:"txt",x:520,y:60,t:"อากาศ",fs:15,b:1,f:C.k},
  nm:{k:"txt",x:280,y:40,t:"",fs:18,b:1,f:C.t}},lip),
 steps:[
  {c:"Phospholipid = <b>หัวมีขั้ว</b> (ชอบน้ำ) + <b>หาง FA 2 เส้น</b> (ไม่ชอบน้ำ) → amphipathic",s:17,set:{nm:{t:"หัว ● ชอบน้ำ · หาง | | กลัวน้ำ"}}},
  {c:"ที่ผิวน้ำ: เรียงเป็น <b>monolayer</b> · หัวจุ่มน้ำ หางชี้ขึ้นอากาศ",s:40,set:M(mono,{nm:{t:"Monolayer"}})},
  {c:"ในน้ำ: หางหลบเข้ากลาง หัวหันออกหาน้ำ = <b>micelle</b>",s:40,set:M(mic,{nm:{t:"Micelle"}})},
  {c:"เรียง 2 ชั้นหันหางเข้าหากัน = <b>bilayer</b> · เป็นพื้นของ biological membrane (+ protein, cholesterol, glycolipid) แบบ fluid",s:"40–41",set:M(bil,{nm:{t:"Bilayer"}})},
  {c:"Phospholipid ในน้ำ + <b>sonication</b> → <b>liposome</b> (bilayer ปิดเป็นถุง) โครงสร้างคล้าย cell membrane",s:40,set:{nm:{t:"→ Liposome"}},fx:{p1:"pulse",p5:"pulse"}}
 ],
 ana:{x:"<b>คนยืนล้อมวงหันหลังเข้าหากัน</b>: หน้า (หัว) หันออกหาน้ำ หลัง (หาง) ซ่อนไว้ข้างใน ไม่ให้โดนน้ำ",c:[C.t]}},

ster:{t:"Cholesterol ตัวเดียว ไปได้ 3 ทาง",s:"28–30",
 objs:{
  ch:{k:"box",x:280,y:150,w:170,h:52,f:"#FBF1DC",st:C.a,t:"Cholesterol",fs:18},
  a1:{k:"arrow",x:200,y:132,x2:-90,y2:-52,flow:1,o:0},a2:{k:"arrow",x:360,y:132,x2:90,y2:-52,flow:1,o:0},a3:{k:"arrow",x:280,y:178,x2:0,y2:52,flow:1,o:0},
  d1:{k:"box",x:100,y:58,w:150,h:40,f:"#E5F4EA",st:C.g,t:"Bile acid",fs:16,o:0},
  d2:{k:"box",x:460,y:58,w:170,h:40,f:"#F1EAFA",st:C.p,t:"Steroid hormone",fs:15,o:0},
  d3:{k:"box",x:280,y:262,w:150,h:40,f:"#FFF6D6",st:C.y,t:"Vitamin D",fs:16,o:0},
  fat:{k:"ball",x:120,y:200,r:34,f:C.y,t:"ไขมัน",fs:13,tc:"#241c37",o:0},
  s1:{k:"ball",x:120,y:200,r:13,f:C.y,o:0},s2:{k:"ball",x:120,y:200,r:13,f:C.y,o:0},s3:{k:"ball",x:120,y:200,r:13,f:C.y,o:0},
  mb:{k:"box",x:440,y:185,w:16,h:150,rx:6,f:"#E6F1FA",st:C.b,o:0},
  hm:{k:"ball",x:380,y:185,r:12,f:C.p,o:0},rc:{k:"box",x:510,y:185,w:70,h:34,f:"#fff",st:C.p,t:"receptor",fs:12,o:0},
  sun:{k:"char",x:120,y:225,r:20,f:C.y,o:0}
 },
 steps:[
  {c:"Cholesterol (มีใน membrane <b>เซลล์สัตว์</b>) เป็นสารตั้งต้นของ <b>bile acid · steroid hormone · vitamin D</b>",s:"29–30",set:show("a1","a2","a3","d1","d2","d3")},
  {c:"<b>Bile acid</b>: ตับสร้างจาก cholesterol เก็บที่ gall bladder ส่งไปลำไส้เล็ก…",s:29,set:M(hide("a2","a3"),{fat:{o:1}}),fx:{d1:"pulse"}},
  {c:"…ช่วย <b>emulsify</b> ก้อนไขมันใหญ่ให้แตกเป็นหยดเล็ก ย่อยง่ายขึ้น",s:29,set:{fat:{o:0,sc:.4},s1:{x:80,y:180,o:1},s2:{x:150,y:175,o:1},s3:{x:115,y:240,o:1}},fx:{s1:"pulse",s2:"pulse",s3:"pulse"}},
  {c:"<b>Steroid hormone</b> ไม่มีขั้ว → <b>ผ่าน cell membrane</b> ได้เอง แล้วจับ receptor <b>ภายในเซลล์</b>",s:30,set:M(hide("s1","s2","s3","a1"),{a2:{o:1},mb:{o:1},hm:{o:1},rc:{o:1}})},
  {c:"…ฮอร์โมนผ่านเยื่อหุ้มไปจับ receptor",s:30,set:{hm:{x:500,y:185}},fx:{rc:"glow"}},
  {c:"<b>Vitamin D₃</b> สร้างที่ผิวหนังจาก <b>7-dehydrocholesterol</b> เมื่อได้แสงแดด (ชีทพิมพ์ 7-dehydroxy… ซึ่งผิด)",s:30,set:M(hide("a2","mb","hm","rc"),{a3:{o:1},sun:{o:1,x:150,y:262}}),fx:{d3:"glow"}}
 ],
 ana:{x:"Cholesterol = <b>แป้งตั้งต้น</b> ทำขนมได้ 3 อย่าง: น้ำดี (ย่อยไขมัน) · ฮอร์โมน (ส่งสาร) · วิตามิน D (ต้องอบด้วยแดด)",c:[C.a]}},

react:{t:"Saponification: ตัด FA ออกจาก glycerol ได้สบู่",s:"32–35",
 objs:{
  gl:{k:"box",x:110,y:150,w:44,h:130,f:"#E5F4EA",st:C.g,t:"G",fs:18},
  f1:{k:"box",x:225,y:105,w:160,h:28,rx:8,f:"#FBF1DC",st:C.a,t:"FA",fs:14},f2:{k:"box",x:225,y:150,w:160,h:28,rx:8,f:"#FBF1DC",st:C.a,t:"FA",fs:14},f3:{k:"box",x:225,y:195,w:160,h:28,rx:8,f:"#FBF1DC",st:C.a,t:"FA",fs:14},
  k1:{k:"ball",x:600,y:105,r:17,f:C.p,t:"KOH",fs:10,o:0},k2:{k:"ball",x:600,y:150,r:17,f:C.p,t:"KOH",fs:10,o:0},k3:{k:"ball",x:600,y:195,r:17,f:C.p,t:"KOH",fs:10,o:0},
  nm:{k:"txt",x:280,y:262,t:"Triacylglycerol (TG)",fs:18,b:1,f:C.a},
  h2:{k:"ball",x:600,y:60,r:14,f:C.h,t:"H₂",fs:11,o:0},
  kink:{k:"path",d:"M0 0 L30 -14 L60 0 L90 -14 L110 6 L130 30",sw:4,o:0,x:330,y:60},
  strt:{k:"path",d:"M0 0 L30 -14 L60 0 L90 -14 L120 0 L150 -14",sw:4,o:0,x:330,y:60}
 },
 steps:[
  {c:"TG = glycerol + FA 3 สาย ต่อกันด้วย<b>พันธะ ester</b>",s:32},
  {c:"เติม <b>KOH 3 โมเลกุล</b> (ด่าง)…",s:32,set:{k1:{x:380,o:1},k2:{x:380,o:1},k3:{x:380,o:1}}},
  {c:"พันธะ ester ขาด: ได้ <b>glycerol</b> + <b>R–COO⁻K⁺ = สบู่ 3 โมเลกุล</b>",s:32,
   set:{k1:{o:0},k2:{o:0},k3:{o:0},f1:{x:380,t:"R–COO⁻K⁺",f:"#E5F4EA"},f2:{x:380,t:"R–COO⁻K⁺",f:"#E5F4EA"},f3:{x:380,t:"R–COO⁻K⁺",f:"#E5F4EA"},gl:{x:90,t:"glycerol",f:"#fff"},nm:{t:"glycerol + สบู่ 3"}},fx:{f1:"pulse",f2:"pulse",f3:"pulse"}},
  {c:"<b>Non-saponifiable</b> (ทำสบู่ไม่ได้ เพราะไม่มี ester ของ FA): steroid · vitamin A D E K · terpene · eicosanoid",s:32,set:{nm:{t:"steroid · vit ADEK ทำสบู่ไม่ได้"}}},
  {c:"อีกปฏิกิริยา: <b>Hydrogenation</b> เติม H₂ ที่พันธะคู่ → สายงอกลายเป็นสายตรง (oleic → stearic) เนยขาว/เนยเทียม · อาจเกิด <b>trans fat → LDL ↑</b>",s:"34–35",
   set:M(hide("gl","f1","f2","f3"),{kink:{o:1,x:200,y:150},h2:{o:1,x:330,y:80},nm:{t:"Hydrogenation"}})},
  {c:"…H₂ เข้าจับ: สายตรง อัดแน่นได้ → แข็งขึ้น · (oxidative rancidity: O₂ เข้าที่พันธะคู่เกิด peroxide → เหม็นหืน)",s:"34–38",set:{kink:{o:0},strt:{o:1,x:200,y:150},h2:{o:0,x:330,y:140}},fx:{strt:"glow"}}
 ],
 ana:{x:"<b>แก้เชือก 3 เส้นออกจากเสา</b> (glycerol) แล้วผูกโพแทสเซียมแทน → ได้สบู่ที่หัวชอบน้ำ หางชอบไขมัน",c:[C.p]}}
};
})();
/* ---------------- บท 4 ---------------- */
(function(){
/* net charge from pKa (Henderson–Hasselbalch) */
const q=(pH,acid,base)=>acid.reduce((s,p)=>s-1/(1+Math.pow(10,p-pH)),0)+base.reduce((s,p)=>s+1/(1+Math.pow(10,pH-p)),0);
const AA=[["Asp",[2.09,3.86],[9.82],2.98,120],["Gly",[2.34],[9.60],5.97,165],["Lys",[2.18],[8.95,10.53],9.74,210]];
const zz=(n,x0,y0,dx,amp)=>"M"+[...Array(n)].map((_,i)=>`${x0+i*dx} ${y0+(i%2?amp:-amp)}`).join(" L");
const solf=c=>c<.3?.55+1.2*c:c<1?.91-.1*(c-.3):Math.max(.05,.84-.85*(c-1));
const SOLC="M"+[...Array(41)].map((_,i)=>{const c=i*.05;return (300+c*120).toFixed(1)+" "+(250-solf(c)*170).toFixed(1)}).join(" L");
const helix=(x0,y0,n)=>{let d=`M${x0} ${y0}`;for(let i=0;i<n;i++){const x=x0+i*28;d+=` C${x+7} ${y0-34} ${x+21} ${y0-34} ${x+14} ${y0} S${x+21} ${y0+34} ${x+28} ${y0}`;}return d;};

ANMD.s04={
aa:{t:"ประกอบกรดอะมิโน: ตัวเหมือนกัน ต่างที่หมวก R",s:"2–8",
 objs:{
  bn:{k:"line",x:190,y:150,x2:90,y2:0,w:4,o:0},bc:{k:"line",x:280,y:150,x2:90,y2:0,w:4,o:0},bh:{k:"line",x:280,y:150,x2:0,y2:-70,w:4,o:0},br:{k:"line",x:280,y:150,x2:0,y2:72,w:4,o:0},
  ca:{k:"ball",x:280,y:150,r:26,f:"#3d3550",t:"Cα",fs:15},
  nh:{k:"ball",x:190,y:150,r:28,f:C.b,t:"NH₂",fs:14,o:0},co:{k:"ball",x:370,y:150,r:28,f:C.o,t:"COOH",fs:12,o:0},
  h:{k:"ball",x:280,y:80,r:16,f:C.n,t:"H",fs:13,o:0},
  r:{k:"box",x:280,y:236,w:110,h:40,f:"#F1EAFA",st:C.p,t:"R",fs:16,o:0},
  nm:{k:"txt",x:445,y:70,t:"",fs:18,b:1,f:C.p},cl:{k:"txt",x:445,y:236,t:"",fs:15,b:1,f:C.k},ab:{k:"txt",x:445,y:106,t:"",fs:16,f:"#241c37"}
 },
 steps:[
  {c:"เริ่มที่ <b>α-carbon</b> (Cα)",s:2},
  {c:"ติดหมู่ <b>amino (–NH₂)</b> และหมู่ <b>carboxyl (–COOH)</b> → จึงเรียก amino acid",s:2,set:show("nh","co","bn","bc")},
  {c:"ติด <b>H</b> และ <b>หมู่ R (side chain)</b> → 20 ชนิดต่างกันที่ R · ส่วนใหญ่เป็น <b>L-form</b>",s:"2, 5",set:show("h","r","bh","br"),fx:{r:"pulse"}},
  {c:"R = H → <b>Glycine</b> · Cα จับ H 2 ตัว → <b>ไม่ chiral ไม่บิดแสง</b>",s:8,set:{r:{t:"H"},nm:{t:"Glycine (Gly, G)"},ab:{t:"เล็กที่สุด"},cl:{t:"ไม่มีขั้ว"}}},
  {c:"R = –CH₂–(วงเบนซีน) → <b>Phenylalanine</b> · กลุ่ม <b>aromatic</b> (Phe Tyr Trp) ดูดกลืนแสง <b>280 nm</b>",s:"6, 10",set:{r:{t:"CH₂–⌬"},nm:{t:"Phenylalanine (Phe, F)"},ab:{t:"essential"},cl:{t:"aromatic"}}},
  {c:"R = –(CH₂)₄–NH₃⁺ → <b>Lysine</b> · กลุ่ม<b>เบส</b> (Lys Arg His) มีประจุบวก",s:6,set:{r:{t:"(CH₂)₄NH₃⁺"},nm:{t:"Lysine (Lys, K)"},ab:{t:"essential"},cl:{t:"เบส (+)"}}},
  {c:"R = –CH₂–COO⁻ → <b>Aspartic acid</b> · กลุ่ม<b>กรด</b> (Asp Glu) มีประจุลบ · Asp ย่อ <b>D</b>",s:"3, 6",set:{r:{t:"CH₂COO⁻"},nm:{t:"Aspartate (Asp, D)"},ab:{t:"non-essential"},cl:{t:"กรด (−)"}}},
  {c:"Essential = ร่างกายสร้างเองไม่ได้ ต้องได้จากอาหาร: <b>Val Ile Lys His Trp Phe Thr Met Leu Arg</b> (PVT TIM HALL)",s:7,set:{nm:{t:"PVT TIM HALL"},ab:{t:"10 essential amino acid"},cl:{t:""}}}
 ],
 ana:{x:"<b>หุ่นตัวต่อ</b>: ทุกตัวมีหัว (NH₂) ตัว (Cα) มือ (COOH) เหมือนกัน · ต่างกันแค่<b>หมวก R</b> ซึ่งบอกนิสัย (กรด เบส หอม ไม่มีขั้ว)",c:[C.p]}},

charge:{t:"เลื่อน pH แล้วดูกรดอะมิโนวิ่งในสนามไฟฟ้า",s:"11–12",kind:"slider",
 objs:Object.assign({
  gel:{k:"box",x:300,y:165,w:420,h:136,rx:10,f:"#F6F3FA",st:C.k},
  well:{k:"line",x:300,y:100,x2:0,y2:130,w:2,dash:"4 5",f:"#9aa3b5"},
  cat:{k:"txt",x:120,y:258,t:"− cathode",fs:15,b:1,f:C.b},an:{k:"txt",x:480,y:258,t:"anode +",fs:15,b:1,f:C.o},
  hd:{k:"txt",x:300,y:68,t:"",fs:17,b:1,f:"#241c37"}},
  Object.fromEntries(AA.map(a=>["n"+a[0],{k:"txt",x:52,y:a[4],t:a[0],fs:16,b:1,f:C.k}])),
  Object.fromEntries(AA.map(a=>["a"+a[0],{k:"ball",x:300,y:a[4],r:18,f:C.n,t:"0",fs:13}]))),
 sl:{min:1,max:13,step:.1,v:6,lab:"pH",fmt:v=>v.toFixed(1),marks:[[2.98,"pI Asp ≈ 2.98"],[5.97,"pI Gly ≈ 5.97"],[9.74,"pI Lys ≈ 9.74"]]},
 up:(v,S)=>{const parts=[];AA.forEach(([n,ac,ba,pi])=>{const z=q(v,ac,ba);const x=Math.max(118,Math.min(482,300-z*95));
   const zs=(Math.abs(z)<.05?"0":(z>0?"+":"−")+Math.abs(z).toFixed(1).replace(/\.0$/,""));
   S.set("a"+n,{x,f:Math.abs(z)<.15?C.n:z>0?C.b:C.o,t:zs});parts.push(`${n} ${zs}`);});
  S.set("hd",{t:"pH "+v.toFixed(1)+" → "+parts.join(" · ")});
  S.cap(`<b>pH < pI → ประจุบวก</b> วิ่งไป cathode (−) · <b>pH > pI → ประจุลบ</b> วิ่งไป anode (+) · <b>ที่ pI ประจุสุทธิ 0</b> ไม่เคลื่อนที่ และตกตะกอนง่าย · ที่ pH กลางๆ กรดอะมิโนอยู่ในรูป <b>zwitterion</b> (–NH₃⁺ และ –COO⁻) <span class="slide">สไลด์ 11–12</span>`);},
 note:"ค่า pKa ที่ใช้คำนวณประจุ (Gly 2.34/9.60 · Asp 2.09/3.86/9.82 · Lys 2.18/8.95/10.53)"+EX,
 ana:{x:"<b>แม่เหล็ก</b>: ตัวที่เป็นบวกวิ่งเข้าขั้วลบ ตัวที่เป็นลบวิ่งเข้าขั้วบวก · ที่ pI ไม่มีประจุสุทธิ จึง<b>ยืนนิ่งกลางสนาม</b>",c:[C.b]}},

rxn:{t:"หยดสารทดสอบกรดอะมิโน",s:"16–18",kind:"lab",
 lab:{samples:[["gly","Gly"],["pro","Pro"],["tyr","Tyr"],["trp","Trp"],["arg","Arg"],["cys","Cys"]],
  intro:"เลือกสารทดสอบ แล้วดูว่ากรดอะมิโนตัวไหนให้ผลบวก",
  tests:[
   {l:"Ninhydrin",what:"หมู่ α-amino อิสระ",s:16,res:{gly:["#6B3FA8","ม่วง"],tyr:["#6B3FA8","ม่วง"],trp:["#6B3FA8","ม่วง"],arg:["#6B3FA8","ม่วง"],cys:["#6B3FA8","ม่วง"],pro:["#D9A21B","เหลือง"]},note:"Pro เป็น imino acid ให้สีเหลือง"},
   {l:"Xanthoproteic",what:"วง aromatic",s:18,res:{tyr:["#E0A526","เหลือง"],trp:["#E0A526","เหลือง"]}},
   {l:"Sakaguchi",what:"หมู่ guanidine (Arg)",s:18,res:{arg:["#C2363C","แดง"]}},
   {l:"Hopkins-Cole",what:"หมู่ indole (Trp)",s:18,res:{trp:["#7A3F9E","วงม่วง"]}},
   {l:"Lead sulfide",what:"กำมะถัน (–SH)",s:18,res:{cys:["#2b2b2b","ตะกอนดำ"]}}
  ]},
 note:"สีของผลบวก (ยกเว้น ninhydrin ม่วง/เหลือง) เป็นภาพประกอบ"+EX,
 ana:{x:"เหมือน<b>เครื่องสแกนหาของเฉพาะชิ้น</b>: ninhydrin หาหัว amino ทุกตัว · แต่ละน้ำยาที่เหลือหา \"หมวก R\" แบบเดียว",c:[C.p]}},

pep:{t:"ต่อกรดอะมิโนเป็นสาย: peptide bond",s:"19–23",
 objs:{
  a1:{k:"box",x:120,y:120,w:150,h:46,f:"#E8F0FA",st:C.b,t:"H₂N–Gly–COOH",fs:15},
  a2:{k:"box",x:430,y:120,w:150,h:46,f:"#F1EAFA",st:C.p,t:"H₂N–Ala–COOH",fs:15},
  a3:{k:"box",x:620,y:120,w:150,h:46,f:"#E5F4EA",st:C.g,t:"H₂N–Ser–COOH",fs:15,o:0},
  w1:{k:"ball",x:200,y:120,r:18,f:C.h,t:"H₂O",fs:11,o:0},w2:{k:"ball",x:350,y:120,r:18,f:C.h,t:"H₂O",fs:11,o:0},
  pb1:{k:"txt",x:197,y:172,t:"",fs:14,b:1,f:C.o},pb2:{k:"txt",x:350,y:172,t:"",fs:14,b:1,f:C.o},
  nc:{k:"arrow",x:60,y:212,x2:440,y2:0,o:0,t:"N-terminal  →  C-terminal",ty:20,fs:15,tc:C.t},
  cnt:{k:"txt",x:280,y:272,t:"",fs:16,b:1,f:"#241c37"}
 },
 steps:[
  {c:"กรดอะมิโน 2 ตัว: แต่ละตัวมี –NH₂ และ –COOH"},
  {c:"–COOH ของตัวแรก + –NH₂ ของตัวถัดไป → <b>peptide bond</b> (–CO–NH–) และ<b>ปล่อยน้ำ 1 โมเลกุล</b>",s:19,
   set:{a2:{x:275},a1:{t:"H₂N–Gly–CO"},w1:{o:1,y:62},pb1:{t:"peptide bond"}},fx:{w1:"pulse"}},
  {c:"…a2 กลายเป็น –NH–Ala–COOH ได้ <b>dipeptide</b> (Gly-Ala)",s:19,set:{a2:{t:"NH–Ala–COOH"},w1:{o:0},cnt:{t:"2 ตัว → 1 peptide bond"}}},
  {c:"ต่อเพิ่มอีกตัว ปล่อยน้ำอีก 1 → <b>tripeptide</b> · กรดอะมิโน n ตัว มี peptide bond <b>n − 1</b>",s:19,
   set:{a1:{x:100,y:120},a2:{x:255,t:"NH–Ala–CO"},a3:{o:1,x:410,t:"NH–Ser–COOH"},w2:{o:1,y:62,x:332},pb1:{x:178},pb2:{t:"peptide bond",x:332},cnt:{t:"3 ตัว → 2 peptide bond"}},fx:{w2:"pulse"}},
  {c:"เขียนชื่อจากปลาย <b>N → C</b> เสมอ: Gly-Ala-Ser",s:19,set:{w2:{o:0},nc:{o:1}}},
  {c:"ขนาด: <b>oligopeptide < 10</b> · <b>polypeptide 10–100</b> · <b>protein > 100</b> (MW > 10,000) · เปปไทด์สำคัญ: glutathione (antioxidant), bradykinin, oxytocin",s:"19–20, 23",set:{cnt:{t:"oligo < 10 · poly 10–100 · protein > 100"}}}
 ],
 ana:{x:"<b>ขบวนรถไฟ</b>: ตู้ = กรดอะมิโน · ข้อต่อ = peptide bond · ต่อ 1 ครั้งหยดน้ำ 1 หยด · หัวขบวน = N ท้ายขบวน = C",c:[C.b]}},

struct:{t:"พับโปรตีน 1° → 2° → 3° → 4°",s:"24–30",
 objs:{
  p1:{k:"path",d:zz(16,90,150,25,10),sw:4,f:"none",st:C.p},
  p2:{k:"path",d:helix(130,150,10),sw:4,st:C.p,o:0},
  p3:{k:"path",d:"M150 210 C110 150 150 80 220 90 C300 100 250 160 300 170 C360 180 400 100 360 70 C320 40 260 60 250 120 C240 190 330 240 380 210",sw:4,st:C.p,o:0},
  ss:{k:"line",x:222,y:92,x2:28,y2:74,w:4,f:C.y,dash:"3 4",o:0},sst:{k:"txt",x:200,y:150,t:"S–S",fs:14,b:1,f:"#8A5A00",o:0},
  io:{k:"txt",x:400,y:150,t:"+ ⋯ −",fs:15,b:1,f:C.b,o:0},hy:{k:"ball",x:300,y:110,r:20,f:"rgba(95,87,117,.25)",o:0},hyt:{k:"txt",x:300,y:40,t:"แกน hydrophobic",fs:13,b:1,f:C.k,o:0},
  s1:{k:"ball",x:620,y:120,r:34,f:C.o,t:"α",fs:20,o:0},s2:{k:"ball",x:620,y:120,r:34,f:C.o,t:"α",fs:20,o:0},s3:{k:"ball",x:620,y:190,r:34,f:C.b,t:"β",fs:20,o:0},s4:{k:"ball",x:620,y:190,r:34,f:C.b,t:"β",fs:20,o:0},
  lv:{k:"txt",x:280,y:262,t:"1° ลำดับกรดอะมิโน",fs:19,b:1,f:C.p},
  seq:{k:"txt",x:280,y:96,t:"N– Gly–Ala–Cys–Lys–Glu … –C",fs:15,f:C.k}
 },
 steps:[
  {c:"<b>1°</b> = <b>ลำดับกรดอะมิโน</b> ต่อด้วย peptide bond จาก N → C · เป็นตัวกำหนดการพับระดับอื่นทั้งหมด",s:24},
  {c:"<b>2°</b> = ม้วนเป็น <b>α-helix (เกลียวขวา)</b> หรือพับเป็น <b>β-pleated sheet</b> · ยึดด้วย <b>H-bond</b> ระหว่าง –C=O กับ –N–H",s:25,set:{p1:{o:0},p2:{o:1},seq:{o:0},lv:{t:"2° α-helix · β-sheet (H-bond)"}}},
  {c:"<b>3°</b> = พับทั้งสายเป็นรูป 3 มิติ (globular)…",s:26,set:{p2:{o:0},p3:{o:1},lv:{t:"3° รูปร่าง 3D ทั้งสาย"}}},
  {c:"ยึดรูปด้วย <b>S–S (disulfide)</b> · <b>ionic</b> (+/−) · <b>H-bond</b> · <b>hydrophobic</b> (R ไม่มีขั้วหลบเข้าแกนกลาง)",s:"26–27",set:show("ss","sst","io","hy","hyt"),fx:{ss:"pulse",hy:"pulse"}},
  {c:"<b>4°</b> = polypeptide <b>มากกว่า 1 สาย</b> (subunit) มารวมกัน เช่น <b>hemoglobin α₂β₂</b>",s:29,
   set:M(hide("p3","ss","sst","io","hy","hyt"),{s1:{x:230,y:120,o:1},s2:{x:310,y:190,o:1},s3:{x:310,y:120,o:1},s4:{x:230,y:190,o:1},lv:{t:"4° hemoglobin α₂β₂"}})},
  {c:"<b>Denaturation</b> (ความร้อน, กรด/เบส, metal ion, urea, SDS…) ทำลาย <b>2°, 3°, 4°</b> → คลายกลับเป็นสายยาว แต่ <b>1° ยังอยู่</b>",s:30,
   set:M(hide("s1","s2","s3","s4"),{p1:{o:1},seq:{o:1},lv:{t:"Denature → เหลือ 1°"}}),fx:{p1:"shake"}}
 ],
 ana:{x:"<b>สายหูฟัง</b>: ลำดับ (1°) → ม้วนเป็นขด (2°) → ขยำเป็นก้อน (3°) → หลายก้อนมัดรวม (4°) · ต้มให้ร้อน ก้อนคลายออก แต่<b>ลำดับเม็ดบนสายยังเหมือนเดิม</b>",c:[C.p]}},

denat:{t:"เติมเกลือ: salting in → salting out",s:"39–45",kind:"slider",
 objs:Object.assign({
  bk:{k:"box",x:130,y:170,w:200,h:200,f:"#F3F8FC",st:"#241c37",rx:16},
  ax:{k:"line",x:300,y:250,x2:240,y2:0,w:3},ay:{k:"line",x:300,y:250,x2:0,y2:-190,w:3},
  cur:{k:"path",d:SOLC,sw:3.5,st:C.p},
  dot:{k:"ball",x:300,y:150,r:10,f:C.o},
  xl:{k:"txt",x:420,y:288,t:"ความเข้มข้นเกลือ (M)",fs:14,b:1,f:C.k},yl:{k:"txt",x:350,y:46,t:"การละลาย",fs:14,b:1,f:C.k},
  z1:{k:"txt",x:336,y:262,t:"0.3",fs:12,f:C.k},z2:{k:"txt",x:420,y:262,t:"1",fs:12,f:C.k},z3:{k:"txt",x:540,y:262,t:"2",fs:12,f:C.k},
  lab:{k:"txt",x:130,y:50,t:"",fs:17,b:1,f:C.p}},
  Object.fromEntries([...Array(7)].map((_,i)=>["p"+i,{k:"ball",x:60+(i%4)*45,y:110+Math.floor(i/4)*60,r:15,f:C.p}]))),
 sl:{min:0,max:2,step:.05,v:0,lab:"เกลือ",fmt:v=>v.toFixed(2)+" M",marks:[[.15,"salting in"],[.6,"ช่วงกลาง"],[1.5,"salting out"]]},
 up:(v,S)=>{const f=c=>c<.3?.55+1.2*c:c<1?.91-.1*(c-.3):Math.max(.05,.84-.85*(c-1));
  const X=c=>300+c*120,Y=s=>250-s*170;
  S.set("dot",{x:X(v),y:Y(f(v))});
  const fall=Math.round(Math.max(0,1-f(v)/.91)*7);
  for(let i=0;i<7;i++){const down=i<fall;S.set("p"+i,down?{x:62+(i%4)*42,y:250-Math.floor(i/4)*26-4}:{x:60+(i%4)*45,y:110+Math.floor(i/4)*60+((i*13)%20)});}
  const t=v<.3?"Salting in · ละลายดีขึ้น":v<1?"ละลายดี":"Salting out · ตกตะกอน";S.set("lab",{t,f:v<1?C.p:C.o});
  S.cap(`เกลือ <b>${v.toFixed(2)} M</b> → ${v<.3?"<b>salting in</b> (เกลือ < 0.3 M): ไอออนช่วยลดแรงดึงดูดระหว่างโมเลกุลโปรตีน ละลาย<b>ดีขึ้น</b>":v<1?"ยังละลายได้ดี":"<b>salting out</b> (เกลือ > 1 M): เกลือแย่งน้ำไปจากโปรตีน โปรตีน<b>ตกตะกอน</b> เช่น ทำ<b>เต้าหู้</b>, ตกตะกอนด้วย ammonium sulfate"} · (ที่ <b>pI</b> โปรตีนก็ตกตะกอนเพราะประจุสุทธิ 0) <span class="slide">สไลด์ 40–45</span>`);},
 note:"รูปกราฟการละลายเป็นภาพประกอบแนวโน้ม"+EX,
 ana:{x:"<b>เต้าหู้</b>: ใส่เกลือ (ดีเกลือ) มากพอลงในน้ำเต้าหู้ เกลือแย่งน้ำไป โปรตีนถั่วเหลืองจึงจับตัวเป็นก้อน",c:[C.p]}}
};
})();
/* ---------------- บท 5 ---------------- */
(function(){
/* enzyme body with active-site notch (top) and allosteric notch (right side) */
const EN="M-90 -40 L-26 -40 A26 26 0 0 0 26 -40 L90 -40 L90 -6 L74 -6 L74 14 L90 14 L90 40 L-90 40 Z";
const ENX="M-90 -40 L-30 -40 L-10 -22 L10 -46 L30 -40 L90 -40 L90 -6 L74 -6 L74 14 L90 14 L90 40 L-90 40 Z";
const MM=s=>s/(1+s);
const gauss=(x,m,w)=>Math.exp(-Math.pow((x-m)/w,2)/2);
const PX=p=>60+p*32,PY=a=>250-a*170;
const curve=(m,w)=>"M"+[...Array(71)].map((_,i)=>{const p=i*.2;return PX(p).toFixed(1)+" "+PY(gauss(p,m,w)).toFixed(1)}).join(" L");

ANMD.s05={
basic:{t:"เอนไซม์ใช้ซ้ำได้: E + S → ES → E + P",s:"2–5",
 objs:{
  e:{k:"path",d:EN,f:"#E5F4EA",st:C.g,sw:3,x:280,y:190},
  et:{k:"txt",x:280,y:205,t:"Enzyme (E)",fs:17,b:1,f:C.g},
  s:{k:"ball",x:90,y:70,r:22,f:C.a,t:"S",fs:16},
  p1:{k:"ball",x:270,y:146,r:13,f:C.r,t:"P",fs:12,o:0},p2:{k:"ball",x:292,y:146,r:13,f:C.r,t:"P",fs:12,o:0},
  s2:{k:"ball",x:-40,y:70,r:22,f:C.a,t:"S",fs:16,o:0},
  hd:{k:"txt",x:450,y:60,t:"",fs:17,b:1,f:"#241c37"},
  ea1:{k:"path",d:"M370 250 C420 250 430 120 470 120 C510 120 515 250 545 250",sw:3,st:C.o,o:0},
  ea2:{k:"path",d:"M370 250 C420 250 432 180 470 180 C508 180 515 250 545 250",sw:3,st:C.g,o:0,dash:"7 5"},
  eat:{k:"txt",x:470,y:100,t:"Ea ลดลง",fs:14,b:1,f:C.g,o:0}
 },
 steps:[
  {c:"เอนไซม์ = <b>catalyst ทางชีวภาพ</b> (ส่วนใหญ่เป็นโปรตีน) · มี <b>active site</b> ที่จับ substrate (S)",s:2,set:{hd:{t:"E + S"}}},
  {c:"S เข้าจับ active site → <b>ES complex</b> · (lock & key: Fischer · induced fit: Koshland — S เหนี่ยวนำให้ E ปรับรูป)",s:5,set:{s:{x:280,y:138},hd:{t:"ES complex"}},fx:{e:"pulse"}},
  {c:"เปลี่ยน S เป็น product (P) ที่ active site",s:4,set:{s:{o:0},p1:{o:1},p2:{o:1},hd:{t:"EP"}},fx:{p1:"pulse",p2:"pulse"}},
  {c:"P ออกไป E <b>กลับมาเหมือนเดิม</b> พร้อมจับ S ตัวต่อไป → ใช้ซ้ำได้ ไม่ถูกใช้หมด",s:4,set:{p1:{x:430,y:250},p2:{x:470,y:250},s2:{o:1,x:90},hd:{t:"E + P"}}},
  {c:"เอนไซม์ทำให้เร็วขึ้นโดย<b>ลด activation energy (Ea)</b> · ไม่เปลี่ยนสมดุล แค่ถึงสมดุลเร็วขึ้น · กลไก: proximity/orientation · strain/distortion",s:"4, 8",
   set:M(hide("p1","p2","s2","hd"),{ea1:{o:1},ea2:{o:1},eat:{o:1}}),fx:{ea2:"glow"}}
 ],
 ana:{x:"<b>แม่กุญแจ–ลูกกุญแจ</b> / <b>พนักงานคิดเงิน</b>: คิดเงินให้ลูกค้าคนหนึ่งเสร็จ ก็ว่างรับคนต่อไป ตัวพนักงานไม่หายไปไหน",c:[C.g]}},

class:{t:"6 Class ของเอนไซม์ (Over The HiLL)",s:"11–17",
 objs:{
  A:{k:"ball",x:200,y:150,r:24,f:C.b,t:"A",fs:17},B:{k:"ball",x:360,y:150,r:24,f:C.a,t:"B",fs:17},Cc:{k:"ball",x:600,y:150,r:24,f:C.g,t:"C",fs:17,o:0},
  X:{k:"ball",x:226,y:128,r:12,f:C.p,t:"X",fs:11,o:0},ee:{k:"ball",x:226,y:128,r:11,f:C.y,t:"e⁻",fs:10,tc:"#241c37",o:0},
  W:{k:"ball",x:280,y:60,r:18,f:C.h,t:"H₂O",fs:11,o:0},atp:{k:"box",x:280,y:60,w:70,h:30,f:"#FBE8E6",st:C.o,t:"ATP",fs:14,o:0},
  db:{k:"txt",x:280,y:150,t:"",fs:22,b:1,f:C.o},
  nm:{k:"txt",x:280,y:40,t:"",fs:20,b:1,f:C.g},eq:{k:"txt",x:280,y:250,t:"",fs:17,f:"#241c37"}
 },
 steps:[
  {c:"<b>1 Oxidoreductase</b>: ปฏิกิริยา<b>รีดอกซ์</b> ย้าย e⁻ / H เช่น dehydrogenase",s:11,
   set:{nm:{t:"1 Oxidoreductase"},eq:{t:"A(red) + B(ox) → A(ox) + B(red)"},ee:{o:1,x:226,y:128}}},
  {c:"…e⁻ ย้ายจาก A ไป B",s:11,set:{ee:{x:340,y:128}},fx:{ee:"pulse"}},
  {c:"<b>2 Transferase</b>: <b>ย้ายหมู่</b>ฟังก์ชันจากโมเลกุลหนึ่งไปอีกโมเลกุล",s:13,set:{ee:{o:0},X:{o:1,x:226,y:128},nm:{t:"2 Transferase"},eq:{t:"A–X + B → A + B–X"}}},
  {c:"…หมู่ X ย้ายจาก A ไป B",s:13,set:{X:{x:384,y:128}},fx:{X:"pulse"}},
  {c:"<b>3 Hydrolase</b>: ใช้<b>น้ำ</b>สลายพันธะ",s:14,set:{X:{o:0},A:{x:256},B:{x:304},W:{o:1,y:70},nm:{t:"3 Hydrolase"},eq:{t:"A–B + H₂O → A–OH + B–H"}}},
  {c:"…น้ำแทรก A–B ขาดออก",s:14,set:{W:{y:150,o:0},A:{x:180},B:{x:380}},fx:{A:"shake",B:"shake"}},
  {c:"<b>4 Lyase</b>: ตัดพันธะ C–C, C–S, C–N <b>โดยไม่ใช้น้ำ</b> → เกิด<b>พันธะคู่</b> เช่น decarboxylase",s:15,set:{A:{x:256},B:{x:304},nm:{t:"4 Lyase"},eq:{t:"ตัดพันธะ → เกิดพันธะคู่ (=)"}}},
  {c:"…แยกกัน เกิดพันธะคู่ที่ A",s:15,set:{A:{x:200},B:{x:380},db:{t:"A=",x:150}},fx:{db:"pulse"}},
  {c:"<b>5 Isomerase</b>: <b>จัดเรียงใหม่</b>ภายในโมเลกุลเดียวกัน",s:16,set:{db:{t:""},A:{x:220},B:{x:280},Cc:{o:1,x:340},nm:{t:"5 Isomerase"},eq:{t:"ABC → BAC"}}},
  {c:"…A กับ B สลับที่",s:16,set:{A:{x:280},B:{x:220}},fx:{A:"pulse",B:"pulse"}},
  {c:"<b>6 Ligase</b>: <b>เชื่อม</b> 2 โมเลกุลเข้าด้วยกัน <b>ใช้พลังงานจาก ATP</b>",s:17,set:{Cc:{o:0},A:{x:180},B:{x:380},atp:{o:1},nm:{t:"6 Ligase"},eq:{t:"A + B + ATP → A–B + ADP + Pi"}}},
  {c:"…ATP ถูกใช้ A–B เชื่อมกัน · จำลำดับ <b>O</b>xido <b>T</b>rans <b>H</b>ydro <b>L</b>yase <b>i</b>so <b>L</b>igase = <b>Over The HiLL</b>",s:"11–17",set:{atp:{t:"ADP + Pi",y:80},A:{x:256},B:{x:304}},fx:{A:"glow",B:"glow"}}
 ],
 ms:2200,
 ana:{x:"<b>Over The HiLL</b>: ขึ้นเนิน 6 ขั้น · Oxido (ส่ง e⁻) → Trans (ส่งของ) → Hydro (ใช้น้ำตัด) → Lyase (ตัดไม่ใช้น้ำ) → Iso (สลับที่) → Ligase (เชื่อม + ATP)",c:[C.g]}},

kin:{t:"Michaelis-Menten: เอนไซม์ = แคชเชียร์",s:"18–24",
 objs:Object.assign(
  Object.fromEntries([0,1,2,3].map(i=>["e"+i,{k:"char",x:70+80*i,y:96,r:24,f:C.g}])),
  Object.fromEntries([...Array(8)].map((_,i)=>["s"+i,{k:"ball",x:-40,y:220,r:13,f:C.a,o:0}])),{
  ax:{k:"line",x:370,y:250,x2:180,y2:0,w:3},ay:{k:"line",x:370,y:250,x2:0,y2:-190,w:3},
  cv:{k:"path",d:"M"+[...Array(41)].map((_,i)=>{const s=i*.2;return (370+s*20).toFixed(1)+" "+(250-MM(s)*170).toFixed(1)}).join(" L"),sw:3.5,st:C.g},
  vm:{k:"line",x:370,y:80,x2:180,y2:0,w:2,dash:"6 5",f:C.o},vmt:{k:"txt",x:520,y:66,t:"Vmax",fs:14,b:1,f:C.o},
  hm:{k:"line",x:370,y:165,x2:20,y2:0,w:2,dash:"5 5",f:C.b,o:0},km:{k:"line",x:390,y:165,x2:0,y2:85,w:2,dash:"5 5",f:C.b,o:0},
  kmt:{k:"txt",x:390,y:274,t:"Km",fs:14,b:1,f:C.b,o:0},hmt:{k:"txt",x:445,y:156,t:"Vmax/2",fs:13,b:1,f:C.b,o:0},
  dot:{k:"ball",x:370,y:250,r:9,f:C.o},
  xl:{k:"txt",x:460,y:290,t:"[S]",fs:14,b:1,f:C.k},yl:{k:"txt",x:384,y:36,t:"V",fs:15,b:1,f:C.k},
  vt:{k:"txt",x:190,y:40,t:"V = 0",fs:18,b:1,f:"#241c37"}}),
 steps:[
  {c:"เอนไซม์ 4 ตัว (แคชเชียร์) รอ substrate (ลูกค้า) · V = อัตราเร็วของปฏิกิริยา",s:18},
  {c:"<b>[S] ต่ำ</b>: ลูกค้าน้อย แคชเชียร์ว่างเยอะ · เพิ่ม S → V เพิ่มเกือบเป็นสัดส่วน (<b>first order</b>)",s:20,
   set:{s0:{x:70,y:140,o:1},dot:{x:370+(1/3)*20,y:250-MM(1/3)*170},vt:{t:"V = ¼ Vmax"}}},
  {c:"<b>[S] = Km</b>: เอนไซม์ทำงานครึ่งหนึ่ง → <b>V = Vmax/2</b> · Km จึงเป็น<b>ค่า [S] ที่ทำให้ V = Vmax/2</b>",s:21,
   set:M(show("hm","km","kmt","hmt"),{s1:{x:150,y:140,o:1},dot:{x:390,y:165},vt:{t:"V = ½ Vmax"}}),fx:{dot:"pulse"}},
  {c:"<b>[S] สูงมาก</b>: แคชเชียร์ไม่ว่างครบทุกคน มีคิวรอ → V ≈ <b>Vmax</b> เพิ่ม S ก็ไม่เร็วขึ้น (<b>zero order</b>)",s:20,
   set:{s2:{x:230,y:140,o:1},s3:{x:310,y:140,o:1},s4:{x:70,y:222,o:1},s5:{x:110,y:222,o:1},s6:{x:150,y:222,o:1},s7:{x:190,y:222,o:1},dot:{x:530,y:250-MM(8)*170},vt:{t:"V ≈ Vmax (มีคิว)"}},fx:{vm:"pulse"}},
  {c:"<b>V = Vmax[S]/(Km + [S])</b> · Km <b>ต่ำ</b> = จับ S ได้ง่าย = <b>affinity สูง</b> · kcat = Vmax/[E] = turnover number · Lineweaver-Burk: ตัดแกน y = 1/Vmax · แกน x = −1/Km",s:"19–24"}
 ],
 ana:{x:"<b>แคชเชียร์ซูเปอร์มาร์เก็ต</b>: ลูกค้าน้อย เปิดเครื่องเพิ่มก็เร็วขึ้น · ลูกค้าล้นทุกช่อง ความเร็วตันที่ Vmax · ร้านที่พนักงานเรียกลูกค้าเก่ง (Km ต่ำ) ถึงครึ่งทางได้เร็ว",c:[C.g]}},

factor:{t:"เลื่อน pH: pepsin vs trypsin",s:"27–31",kind:"slider",
 objs:{
  ax:{k:"line",x:60,y:250,x2:450,y2:0,w:3},ay:{k:"line",x:60,y:250,x2:0,y2:-190,w:3},
  cp:{k:"path",d:curve(1.55,1),sw:3.5,st:C.o},ct:{k:"path",d:curve(8.25,1.1),sw:3.5,st:C.b},
  lp:{k:"txt",x:PX(1.55)+20,y:62,t:"Pepsin (กระเพาะ)",fs:14,b:1,f:C.o},lt:{k:"txt",x:PX(8.25),y:62,t:"Trypsin (ลำไส้เล็ก)",fs:14,b:1,f:C.b},
  mk:{k:"line",x:284,y:60,x2:0,y2:190,w:2,dash:"5 5",f:"#241c37"},
  dp:{k:"ball",x:60,y:250,r:9,f:C.o},dt:{k:"ball",x:60,y:250,r:9,f:C.b},
  x0:{k:"txt",x:60,y:270,t:"0",fs:12,f:C.k},x7:{k:"txt",x:284,y:270,t:"7",fs:12,f:C.k},x14:{k:"txt",x:508,y:270,t:"14",fs:12,f:C.k},
  xl:{k:"txt",x:284,y:290,t:"pH",fs:14,b:1,f:C.k},yl:{k:"txt",x:100,y:36,t:"activity",fs:14,b:1,f:C.k},
  vp:{k:"txt",x:525,y:120,t:"",fs:15,b:1,f:C.o},vt:{k:"txt",x:525,y:150,t:"",fs:15,b:1,f:C.b}
 },
 sl:{min:0,max:14,step:.1,v:7,lab:"pH",fmt:v=>v.toFixed(1),marks:[[1.6,"optimum pepsin 1.5–1.6"],[8.2,"optimum trypsin 7.8–8.7"]]},
 up:(v,S)=>{const a=gauss(v,1.55,1),b=gauss(v,8.25,1.1);
  S.set("mk",{x:PX(v)});S.set("dp",{x:PX(v),y:PY(a)});S.set("dt",{x:PX(v),y:PY(b)});
  S.set("vp",{t:Math.round(a*100)+"%"});S.set("vt",{t:Math.round(b*100)+"%"});
  S.cap(`pH ${v.toFixed(1)} · pepsin ทำงาน <b>${Math.round(a*100)}%</b> · trypsin ทำงาน <b>${Math.round(b*100)}%</b> · เอนไซม์แต่ละชนิดมี <b>optimum pH</b> ของตัวเอง: pepsin <b>1.5–1.6</b> · trypsin <b>7.8–8.7</b> · ห่างจาก optimum → โครงสร้าง/ประจุที่ active site เปลี่ยน → ทำงานลดลง · อุณหภูมิ: V เพิ่มจนถึงจุดที่เอนไซม์เสียสภาพ <span class="slide">สไลด์ 30–31</span>`);},
 note:"รูประฆังคว่ำของกราฟ (%) เป็นภาพประกอบ · ค่า optimum pH ตามเอกสาร"+EX,
 ana:{x:"<b>คนชอบอากาศไม่เหมือนกัน</b>: pepsin ชอบกรดจัดแบบในกระเพาะ · trypsin ชอบด่างอ่อนแบบในลำไส้เล็ก · ย้ายผิดที่ = ทำงานไม่ไหว",c:[C.o]}},

inhib:{t:"ตัวยับยั้ง 4 แบบ: แย่งที่จอดรถ",s:"33–39",
 objs:{
  e:{k:"path",d:EN,f:"#E5F4EA",st:C.g,sw:3,x:250,y:180},ex:{k:"path",d:ENX,f:"#F3EFE0",st:C.a,sw:3,x:250,y:180,o:0},
  et:{k:"txt",x:250,y:195,t:"E",fs:20,b:1,f:C.g},
  s:{k:"ball",x:90,y:60,r:22,f:C.a,t:"S",fs:16},
  ic:{k:"ball",x:450,y:60,r:22,f:C.o,t:"I",fs:16,o:0},
  in:{k:"box",x:450,y:60,w:28,h:28,rx:4,f:C.p,st:C.p,t:"I",tc:"#fff",fs:14,o:0},
  s2:{k:"ball",x:60,y:110,r:16,f:C.a,t:"S",fs:12,o:0},s3:{k:"ball",x:100,y:110,r:16,f:C.a,t:"S",fs:12,o:0},s4:{k:"ball",x:140,y:110,r:16,f:C.a,t:"S",fs:12,o:0},
  lk:{k:"txt",x:250,y:96,t:"",fs:15,b:1,f:C.o},
  nm:{k:"txt",x:440,y:150,t:"",fs:18,b:1,f:"#241c37"},kv:{k:"txt",x:440,y:184,t:"",fs:16,b:1,f:C.b},kv2:{k:"txt",x:440,y:212,t:"",fs:16,b:1,f:C.o}
 },
 steps:[
  {c:"ปกติ: S เข้า active site พอดี",set:{s:{x:250,y:128}}},
  {c:"<b>Competitive</b>: I หน้าตา<b>คล้าย S</b> เข้าไปแย่ง <b>active site</b> → S เข้าไม่ได้ · เช่น malonic acid แย่ง succinic acid",s:"33–34",
   set:{s:{x:90,y:60},ic:{o:1,x:250,y:128},nm:{t:"Competitive"},kv:{t:"Km ↑"},kv2:{t:"Vmax เท่าเดิม"}},fx:{s:"shake"}},
  {c:"เพิ่ม [S] มากๆ → S <b>ชนะ</b>แย่งที่ได้ → Vmax ไปถึงได้เหมือนเดิม แต่ต้องใช้ S มากขึ้น (<b>Km ↑</b>)",s:"34, 37",set:M(show("s2","s3","s4"),{ic:{x:450,y:60},s:{x:250,y:128}}),fx:{s:"glow"}},
  {c:"<b>Noncompetitive</b>: I จับที่ <b>allosteric site</b> (ไม่ใช่ active site) → active site <b>เสียรูป</b> · เพิ่ม S ก็ไม่ช่วย · เช่น EDTA, Ag⁺, Pb²⁺",s:"35, 37",
   set:M(hide("s2","s3","s4","ic"),{s:{x:90,y:60},in:{o:1,x:333,y:184},e:{o:0},ex:{o:1},nm:{t:"Noncompetitive"},kv:{t:"Km เท่าเดิม"},kv2:{t:"Vmax ↓"}}),fx:{s:"shake",in:"pulse"}},
  {c:"<b>Uncompetitive</b>: I จับได้<b>เฉพาะ ES complex</b> (ต้องมี S อยู่ก่อน) → ES ติดค้าง",s:"36–37",
   set:{e:{o:1},ex:{o:0},s:{x:250,y:128},in:{x:333,y:184},nm:{t:"Uncompetitive"},kv:{t:"Km ↓"},kv2:{t:"Vmax ↓"}},fx:{in:"pulse"}},
  {c:"<b>Irreversible</b>: I จับด้วย<b>พันธะโควาเลนต์</b> ถาวร (ถอดไม่ออก) · iodoacetamide (–SH) · DIPF/DFP, sarin, tabun, parathion (organophosphate)",s:"38–39",
   set:{in:{o:0},s:{x:90,y:60},ic:{o:1,x:250,y:128,f:"#3d3550"},lk:{t:"🔒 covalent"},nm:{t:"Irreversible"},kv:{t:"ใช้งานไม่ได้ถาวร"},kv2:{t:""}},fx:{ic:"glow"}},
  {c:"⚠ สไลด์ 33 และ 36 เขียนผลต่อ Km สลับกัน → ให้ยึด<b>ตารางสไลด์ 37</b>: competitive Km↑ · noncompetitive Vmax↓ · uncompetitive Km↓ Vmax↓",s:37,set:{nm:{t:"ยึดตารางสไลด์ 37"},kv:{t:""}}}
 ],
 ana:{x:"<b>ที่จอดรถ</b>: competitive = รถหน้าตาคล้ายกันมาจอดแย่งช่อง (มีรถเรามามากพอก็ได้ช่องคืน) · noncompetitive = มีคนมาทุบป้ายทางเข้าจนช่องจอดเบี้ยว · irreversible = ล็อกล้อถาวร",c:[C.o]}},

reg:{t:"Zymogen: เอนไซม์ในฝัก ถูกปลดเมื่อถึงที่",s:"41–45",
 objs:{
  c1:{k:"box",x:150,y:70,w:56,h:40,rx:8,f:"#E3E0EA",st:C.k,t:"pro",fs:13},b1:{k:"box",x:265,y:70,w:170,h:40,f:"#FBF1DC",st:C.a,t:"Pepsinogen",fs:15},
  c2:{k:"box",x:150,y:150,w:56,h:40,rx:8,f:"#E3E0EA",st:C.k,t:"pro",fs:13},b2:{k:"box",x:265,y:150,w:170,h:40,f:"#FBF1DC",st:C.a,t:"Trypsinogen",fs:15},
  c3:{k:"box",x:150,y:230,w:56,h:40,rx:8,f:"#E3E0EA",st:C.k,t:"pro",fs:13},b3:{k:"box",x:265,y:230,w:170,h:40,f:"#FBF1DC",st:C.a,t:"Chymotrypsinogen",fs:13},
  hp:{k:"ball",x:520,y:70,r:17,f:C.o,t:"H⁺",fs:13,o:0},
  ek:{k:"char",x:520,y:140,r:20,f:C.b,t:"enterokinase",fs:12,o:0},
  tr:{k:"ball",x:265,y:150,r:16,f:C.g,t:"T",fs:12,o:0},
  st:{k:"txt",x:470,y:262,t:"",fs:15,b:1,f:C.g}
 },
 steps:[
  {c:"<b>Zymogen (proenzyme)</b> = เอนไซม์ที่ยัง<b>ไม่ทำงาน</b> มีชิ้น \"pro\" ปิดไว้ → ไม่ย่อยเซลล์ที่สร้างมันเอง",s:43},
  {c:"ในกระเพาะ: <b>H⁺ (กรด)</b> ตัดชิ้น pro ออก → <b>pepsin</b> พร้อมย่อยโปรตีน",s:43,set:{hp:{o:1,x:180}},fx:{hp:"pulse"}},
  {c:"…pepsinogen → pepsin",s:43,set:{hp:{o:0},c1:{x:90,y:40,o:0,rot:-30},b1:{t:"Pepsin",f:"#E5F4EA"}},fx:{b1:"glow"}},
  {c:"ในลำไส้เล็ก: <b>enterokinase</b> ตัด trypsinogen → <b>trypsin</b>",s:43,set:{ek:{o:1,x:180,y:110},c2:{x:90,y:120,o:0,rot:-30},b2:{t:"Trypsin",f:"#E5F4EA"}},fx:{b2:"glow"}},
  {c:"<b>Trypsin</b> ที่ได้ ไปตัด chymotrypsinogen → <b>chymotrypsin</b> ต่อเป็นทอดๆ (cascade)",s:43,set:{ek:{o:0},tr:{o:1,x:150,y:230},c3:{x:90,y:200,o:0,rot:-30},b3:{t:"Chymotrypsin",f:"#E5F4EA"}},fx:{b3:"glow",tr:"pulse"}},
  {c:"การควบคุมอื่น: <b>allosteric</b> (กราฟ sigmoid, feedback inhibition) · <b>covalent modification</b> (phosphorylation) · <b>isozyme</b> = โครงสร้างต่างแต่เร่งปฏิกิริยาเดียวกัน (LDH 5 ชนิด)",s:"41–45",set:{tr:{o:0},st:{t:"activate ครั้งเดียว ทางเดียว"}}}
 ],
 ana:{x:"<b>มีดในฝัก</b>: พกไปไหนก็ไม่บาดมือ (ไม่ย่อยตับอ่อนตัวเอง) · ถึงที่ทำงานค่อยชักออกจากฝัก",c:[C.a]}},

coenz:{t:"Apoenzyme + Cofactor = Holoenzyme",s:"58–72",
 objs:{
  e:{k:"path",d:EN,f:"#ECEAF0",st:C.k,sw:3,x:220,y:180},
  et:{k:"txt",x:220,y:195,t:"Apoenzyme",fs:17,b:1,f:C.k},
  nad:{k:"box",x:500,y:70,w:64,h:34,rx:17,f:C.b,st:C.b,t:"NAD⁺",tc:"#fff",fs:14},
  sh:{k:"ball",x:60,y:70,r:22,f:C.a,t:"S–H₂",fs:12,o:0},
  hy:{k:"ball",x:150,y:70,r:12,f:C.y,t:"H⁻",fs:10,tc:"#241c37",o:0},
  ok:{k:"txt",x:220,y:250,t:"ไม่ทำงาน",fs:16,b:1,f:C.o},
  e2:{k:"box",x:470,y:220,w:130,h:44,f:"#E5F4EA",st:C.g,t:"เอนไซม์ตัวถัดไป",fs:13,o:0},
  vt:{k:"txt",x:460,y:150,t:"",fs:15,b:1,f:C.t}
 },
 steps:[
  {c:"<b>Apoenzyme</b> = ส่วนโปรตีนของเอนไซม์ ถ้าขาด cofactor จะ<b>ทำงานไม่ได้</b>",s:58,fx:{e:"shake"}},
  {c:"Cofactor (metal ion เช่น Zn²⁺ Fe²⁺ หรือ <b>coenzyme</b> เช่น NAD⁺) เข้าจับ → <b>holoenzyme</b> ทำงานได้",s:58,
   set:{nad:{x:220,y:130},e:{f:"#E5F4EA"},et:{t:"Holoenzyme",f:C.g},ok:{t:"ทำงานได้ ✓",f:C.g}},fx:{e:"glow"}},
  {c:"Substrate (S–H₂) เข้ามา → ส่ง <b>H⁻ (2e⁻)</b> ให้ NAD⁺…",s:63,set:{sh:{o:1,x:150,y:130}}},
  {c:"…NAD⁺ รับ e⁻ กลายเป็น <b>NADH</b> · S ถูกออกซิไดซ์",s:63,set:{sh:{x:60,y:70,t:"S",f:C.n},nad:{t:"NADH",f:C.p,st:C.p}},fx:{nad:"pulse"}},
  {c:"NADH หลุดไปส่ง e⁻ ให้เอนไซม์ตัวอื่น → coenzyme เป็น<b>ตัวขนส่ง</b> e⁻ / หมู่เคมี ระหว่างเอนไซม์",s:63,set:{nad:{x:470,y:180},e2:{o:1},e:{f:"#ECEAF0"},et:{t:"Apoenzyme",f:C.k},ok:{t:"รอ cofactor ใหม่",f:C.k}}},
  {c:"Coenzyme ส่วนใหญ่มาจาก<b>วิตามิน B</b>: NAD⁺ ← <b>B3</b> · FAD ← <b>B2</b> · TPP ← <b>B1</b> · PLP ← <b>B6</b> (transamination) · CoA ← <b>B5</b> · cobalamin = <b>B12</b> (Co) · biotin = carboxyl · THF = หมู่ 1-C",s:"62–72",
   set:{e2:{o:0},nad:{o:0},vt:{t:"NAD⁺ B3 · FAD B2 · TPP B1"},ok:{t:"PLP B6 · CoA B5 · B12 (Co)",f:C.t}}}
 ],
 ana:{x:"<b>เครื่องเล่นเกม + ตลับเกม</b>: เครื่อง (apoenzyme) เปิดไม่ติดถ้าไม่มีตลับ (cofactor) · ใส่ตลับแล้ว = holoenzyme เล่นได้",c:[C.b]}}
};
})();
})();
