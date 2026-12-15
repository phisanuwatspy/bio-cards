/* ANX · บท 02 การจำแนกและการเรียกชื่อ */
(function(){const H=ANX.H,R=(id,sp)=>ANX.reg("s02",id,sp);

/* 1 cls */
(()=>{const zz=(n,y=150,x0)=>{const p=H.zig(x0??(300-(n-1)*21),y,n,42,24);return H.path(p)};
const hexA=(cx,cy,r)=>{const p=H.hex(cx,cy,r);return p.map((a,i)=>H.bond(...a,...p[(i+1)%6])).join("")};
R("cls",{t:"tap",title:"จัดกลุ่มสารจากโครงสร้าง",vb:"0 0 600 260",rounds:[
 {q:"hexane เป็นสารแบบไหน?",svg:zz(6)+H.t(300,215,"hexane",{s:16,c:"tm"}),opts:[["s","saturated"],["u","unsaturated"]],ok:"s",win:"มี<b>แต่พันธะเดี่ยว</b> = saturated"},
 {q:"propene เป็นสารแบบไหน?",svg:H.bond(240,160,290,130,2)+H.bond(290,130,340,160)+H.t(300,215,"propene",{s:16,c:"tm"}),opts:[["s","saturated"],["u","unsaturated"]],ok:"u",win:"มี<b>พันธะคู่</b> = unsaturated"},
 {q:"cyclohexane เป็น aliphatic หรือ aromatic?",svg:hexA(300,125,62)+H.t(300,225,"cyclohexane",{s:16,c:"tm"}),opts:[["al","aliphatic (alicyclic)"],["ar","aromatic"]],ok:"al",win:"เป็นวงแต่<b>ไม่มีระบบ π</b> → aliphatic แบบ alicyclic",why:{ar:"aromatic ต้องมีระบบ π ตาม Hückel rule"}},
 {q:"benzene เป็น aliphatic หรือ aromatic?",svg:H.benz(300,125,62)+H.t(300,225,"benzene",{s:16,c:"tm"}),opts:[["al","aliphatic"],["ar","aromatic"]],ok:"ar",win:"มีระบบ π ตาม <b>Hückel rule</b> → aromatic"},
 {q:"ethanol เป็น hydrocarbon ไหม?",svg:H.bond(230,160,275,135)+H.bond(275,135,320,160)+H.t(345,162,"OH",{s:20,w:700,c:"te"})+H.t(300,215,"ethanol",{s:16,c:"tm"}),opts:[["h","hydrocarbon"],["n","non-hydrocarbon"]],ok:"n",win:"มี <b>O</b> → non-hydrocarbon (hydrocarbon มีแค่ C กับ H)"}]});})();

/* 2 fg */
(()=>{const P=[["alc",100,75,"CH₃CH₂–<tspan class='te'>OH</tspan>","alcohol"],["ald",300,75,"CH₃–<tspan class='te'>CHO</tspan>","aldehyde"],["ket",500,75,"CH₃–<tspan class='te'>CO</tspan>–CH₃","ketone"],
 ["acid",100,205,"CH₃–<tspan class='te'>COOH</tspan>","carboxylic acid"],["est",300,205,"CH₃–<tspan class='te'>COO</tspan>–CH₃","ester"],["phe",500,205,"","phenol"]];
const base=(r)=>P.map(([id,x,y,f,n],i)=>H.hit(id,`<rect x="${x-92}" y="${y-58}" width="184" height="116" rx="14" class="bx"/>`+(id==="phe"?H.benz(x-14,y,30)+H.bond(x+16,y,x+40,y)+`<text x="${x+58}" y="${y}" font-size="19" font-weight="700" text-anchor="middle" dominant-baseline="central" class="te">OH</text>`:`<text x="${x}" y="${y-6}" font-size="18" font-weight="700" text-anchor="middle" dominant-baseline="central" class="tk">${f}</text>`))).join("")
 +P.map(([id,x,y,,n],i)=>`<g data-r="${["alc","phe","ket","acid","ald","est"].indexOf(id)}">${H.t(x,y+38,n,{s:14,w:700,c:"ta"})}</g>`).join("");
const Q=[["alc","alcohol (–OH บน C sp³)"],["phe","phenol (–OH บนวง aromatic)"],["ket","ketone"],["acid","carboxylic acid"],["ald","aldehyde"],["est","ester"]];
R("fg",{t:"tap",title:"หาหมู่ฟังก์ชันให้ตรงชื่อ",vb:"0 0 600 280",svg:base(0),rounds:Q.map(([id,l])=>({q:"แตะ <b>"+l+"</b>",ok:id,win:{alc:"–OH ต่อกับ <b>C sp³</b>",phe:"–OH ต่อกับ<b>วง aromatic</b> · ต่างจาก alcohol ตรงนี้",ket:"C=O <b>อยู่กลางโซ่</b> R–CO–R′",acid:"R–<b>COOH</b>",ald:"R–<b>CHO</b> อยู่ปลายโซ่",est:"R–<b>COO</b>–R′"}[id],no:"ดูหมู่สีแดงในแต่ละกรอบ"}))});})();

/* 3 nm — prefix + parent + suffix */
(()=>{const p=H.zig(180,150,4,70,40);let s=H.path(p);
s+=H.bond(p[1][0],p[1][1],p[1][0],p[1][1]-62,1,{t2:14})+H.t(p[1][0],p[1][1]-76,"Cl",{s:20,w:700,c:"te"});
s+=H.at(1,p.map((q,i)=>`<circle cx="${q[0]}" cy="${q[1]}" r="9" fill="var(--xa)"/>`+H.t(q[0],q[1]+26,String(i+1),{s:14,w:700,c:"ta"})).join(""));
const nm=(seg,on)=>seg.map(([t,c,k])=>`<tspan class="${k<=on?c:"tm"}" ${k<=on?'font-weight="700"':'opacity=".25"'}>${t}</tspan>`).join("");
[1,2,3,4].forEach(k=>s+=H.at(k,`<text x="300" y="262" font-size="30" text-anchor="middle" dominant-baseline="central">${nm([["2-chloro","te",3],["but","ta",1],["ane","tb",2]],k)}</text>`,k<4?k+1:null));
R("nm",{t:"step",title:"ชื่อ IUPAC = prefix + parent + suffix",vb:"0 0 600 300",svg:s,steps:[
 "สารนี้มีโซ่ C และมี Cl เกาะ · ชื่อ IUPAC อ่านแล้ว<b>วาดโครงสร้างได้</b>",
 "<b>parent</b> = จำนวน C ในโซ่หลัก · 4 C → <b>but</b>",
 "<b>suffix</b> = ชนิดสาร · พันธะเดี่ยวทั้งหมด → <b>-ane</b>",
 "<b>prefix</b> = หมู่ที่เกาะ + ตำแหน่ง · Cl ที่ C2 → <b>2-chloro</b>",
 "รวมกัน: <b>2-chlorobutane</b> · ต่างจากชื่อสามัญที่ตั้งตามแหล่งที่พบ เช่น formic acid (มด)"]});})();

/* 4 rule — 4-chloro-2-methylhexane */
(()=>{const p=H.zig(110,175,6,76,42);let s="";
const me=[p[1][0],p[1][1]-70],cl=[p[3][0],p[3][1]-68];
s+=H.path(p)+H.bond(p[1][0],p[1][1],me[0],me[1])+H.bond(p[3][0],p[3][1],cl[0],cl[1],1,{t2:14})+H.t(cl[0],cl[1]-12,"Cl",{s:20,w:700,c:"te"});
s+=H.at(1,`<polyline points="${p.map(q=>q.join(",")).join(" ")}" class="ba" style="stroke-width:9;opacity:.35"/>`);
s+=H.at(2,p.map((q,i)=>H.t(q[0],q[1]+(i%2?-22:24),String(i+1),{s:16,w:700,c:"ta"})).join(""),3);
s+=H.at(3,p.map((q,i)=>H.t(q[0],q[1]+(i%2?-22:24),String(i+1),{s:16,w:700,c:"ta"})).join("")+`<circle cx="${me[0]}" cy="${me[1]}" r="8" fill="#2F64A8"/>`+H.t(me[0]-56,me[1]-2,"methyl",{s:14,c:"tb",w:700})+H.t(cl[0]+58,cl[1]-12,"chloro",{s:14,c:"te",w:700}));
s+=H.at(2,H.t(300,272,"ซ้าย→ขวา {2, 4}  ·  ขวา→ซ้าย {3, 5}",{s:16,w:700}),4);
s+=H.at(4,H.t(300,272,"4-chloro-2-methylhexane",{s:26,w:700,c:"ta"}));
R("rule",{t:"step",title:"ตั้งชื่อทีละขั้น: โซ่หลัก → นับเลข → หมู่ → เรียงตัวอักษร",vb:"0 0 600 300",svg:s,steps:[
 "เริ่มจากโครงสร้าง (bond-line: มุมและปลายเส้น = C)",
 "<b>ขั้น 1</b> เลือกโซ่ C <b>ยาวที่สุด</b> = 6 C → parent <b>hex</b> + พันธะเดี่ยว <b>-ane</b>",
 "<b>ขั้น 2</b> นับเลขให้หมู่แทนที่<b>ได้เลขต่ำสุด</b> · {2,4} ดีกว่า {3,5} → นับจากซ้าย",
 "<b>ขั้น 3</b> ระบุหมู่: <b>methyl ที่ C2</b> · <b>chloro ที่ C4</b>",
 "<b>ขั้น 4</b> เรียงหมู่<b>ตามตัวอักษร</b> c ก่อน m → <b>4-chloro-2-methylhexane</b>"]});})();

/* 5 bz — o m p with drag */
(()=>{const cx=300,cy=150,r=60,P=H.hex(cx,cy,r),S=H.hex(cx,cy,r+42);const ids=["top","o1","m1","p","m2","o2"];
const ring=(solved)=>H.benz(cx,cy,r)+H.bond(P[0][0],P[0][1],S[0][0],S[0][1]+8,1)+H.t(S[0][0],S[0][1]-4,"Br",{s:20,w:700,c:"tb"})+
 ids.slice(1).map((id,k)=>{const q=S[k+1];return H.hit(id,`<circle cx="${q[0]}" cy="${q[1]}" r="20" class="hz"/>`)}).join("")+
 (solved?H.rv(solved[0],solved[1]):"");
const put=(k,lab)=>{const a=P[k],q=S[k];return H.bond(a[0],a[1],q[0]+(a[0]-q[0])*0.35,q[1]+(a[1]-q[1])*0.35)+H.t(q[0],q[1],"Cl",{s:20,w:700,c:"tg"})+H.t(cx,282,lab,{s:18,w:700,c:"ta"})};
R("bz",{t:"tap",title:"ลาก Cl ไปวางตำแหน่ง ortho · meta · para",vb:"0 0 600 300",rounds:[
 {q:"วาง Cl ที่ตำแหน่ง <b>ortho</b> (1,2)",tok:"Cl",tapOk:true,svg:ring([0,put(1,"1-bromo-2-chlorobenzene · o-")]),ok:["o1","o2"],win:"ortho = ติดกัน <b>1,2</b>",no:"ortho คือคาร์บอนที่อยู่ติดกับ Br"},
 {q:"วาง Cl ที่ตำแหน่ง <b>meta</b> (1,3)",tok:"Cl",tapOk:true,svg:ring([1,put(2,"1-bromo-3-chlorobenzene · m-")]),ok:["m1","m2"],win:"meta = ห่าง 1 ตำแหน่ง <b>1,3</b>",no:"meta คือเว้นไป 1 คาร์บอน"},
 {q:"วาง Cl ที่ตำแหน่ง <b>para</b> (1,4)",tok:"Cl",tapOk:true,svg:ring([2,put(3,"1-bromo-4-chlorobenzene · p-")]),ok:"p",win:"para = ตรงข้าม <b>1,4</b>",no:"para คือฝั่งตรงข้ามของวง"},
 {q:"C₆H₅CH₂– เรียกว่าอะไร?",opts:[["ph","phenyl"],["bn","benzyl"]],ok:"bn",win:"<b>benzyl</b> = C₆H₅CH₂– · phenyl = C₆H₅–"},
 {q:"benzene ที่มีหมู่ 3 หมู่ ระบุตำแหน่งอย่างไร?",opts:[["omp","ใช้ o- m- p-"],["num","ใช้ตัวเลข"]],ok:"num",win:"o/m/p ใช้ได้แค่ 2 หมู่ · ≥ 3 หมู่<b>ต้องใช้ตัวเลข</b>"}]});})();
})();
