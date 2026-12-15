/* ANX · บท 07 Aromatics */
(function(){const H=ANX.H,R=(id,sp)=>ANX.reg("s07",id,sp);
const poly=(cx,cy,n,r,rot)=>{const p=[];for(let i=0;i<n;i++){const a=(rot+360/n*i)*Math.PI/180;p.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])}return p};
const ringS=(p,dbl,lab)=>{let s="";p.forEach((a,i)=>{const b=p[(i+1)%p.length];s+=H.bond(a[0],a[1],b[0],b[1],dbl.includes(i)?2:1,{t1:lab&&lab[i]?14:0,t2:lab&&lab[(i+1)%p.length]?14:0,gap:5})});
 if(lab)lab.forEach((l,i)=>{if(l)s+=H.atom(p[i][0],p[i][1],l,{s:18})});return s};

/* 1 aro — Hückel */
(()=>{const cx=200,cy=140;const T=[
 ["cyclobutadiene",()=>ringS(poly(cx,cy,4,62,45),[0,2]),4,"π e⁻ 4 → n = ½ ✗","not aromatic"],
 ["benzene",()=>ringS(poly(cx,cy,6,66,-90),[0,2,4]),6,"π e⁻ 6 → n = 1 ✓","aromatic"],
 ["cyclooctatetraene",()=>ringS(poly(cx,cy,8,70,-90+22.5),[0,2,4,6]),8,"π e⁻ 8 → n = 3/2 ✗","not aromatic"],
 ["pyridine",()=>{const p=poly(cx,cy,6,66,-90);return ringS(p,[1,3,5],["N"])+H.dots(p[0][0],p[0][1]-24,2)+H.t(cx,24,"lone pair ใน sp² · ไม่นับ",{s:12.5,c:"tm"})},6,"π e⁻ 6 → n = 1 ✓","aromatic"],
 ["pyrrole",()=>{const p=poly(cx,cy,5,62,90);return ringS(p,[1,3],["N"])+H.t(p[0][0],p[0][1]+30,"H",{s:16,w:700})+H.dots(p[0][0]-26,p[0][1]+4,2,{a:Math.PI/2})+H.t(cx,266,"lone pair ใน p · นับ",{s:12.5,c:"tb"})},6,"π e⁻ 4 + 2 = 6 → n = 1 ✓","aromatic"]];
R("aro",{t:"slide",title:"นับ π e⁻ แล้วเช็ก Hückel’s rule (4n + 2)",vb:"0 0 620 290",ticks:T.map(x=>x[0]),
 render:i=>{const [n,draw,pe,calc,res]=T[i];return draw()+H.t(470,60,n,{s:20,w:700})+H.t(470,110,"π e⁻ = "+pe,{s:20,w:700,c:"tb"})+H.t(470,150,calc,{s:16})+H.t(470,200,res,{s:24,w:700,c:res==="aromatic"?"tg":"te"})+H.t(470,244,"วง · ทุกอะตอมมี p",{s:13,c:"tm"})+H.t(470,266,"แบนราบ",{s:13,c:"tm"})},
 cap:i=>["cyclobutadiene มี π e⁻ 4 ไม่เข้า 4n+2 → <b>not aromatic</b>","benzene มี π e⁻ 6 = 4(1)+2 → <b>aromatic</b>","cyclooctatetraene มี π e⁻ 8 → <b>not aromatic</b>","pyridine: นับเฉพาะ e⁻ ใน <b>p orbital</b> · lone pair ของ N อยู่ใน sp² จึงไม่นับ → 6 → aromatic","pyrrole: lone pair ของ N อยู่ใน <b>p</b> จึง<b>นับ</b> → 4 + 2 = 6 → aromatic"][i]});})();

/* 2 nm — special names */
(()=>{const ring=(g)=>H.benz(260,130,58)+H.bond(318,130,350,130)+H.t(358,130,g,{s:22,w:700,c:"te",a:"start"});
const ALL=[["tol","toluene"],["phe","phenol"],["ani","aniline"],["anis","anisole"],["bald","benzaldehyde"],["bac","benzoic acid"],["bn","benzonitrile"],["sty","styrene"]];
const pick=(ok,others)=>ALL.filter(([id])=>id===ok||others.includes(id));
R("nm",{t:"tap",title:"เห็นหมู่บนวง → เรียกชื่อเฉพาะให้ถูก",vb:"0 0 600 260",rounds:[
 {q:"ชื่อของสารนี้?",svg:ring("CH₃"),opts:pick("tol",["phe","ani","sty"]),ok:"tol",win:"–CH₃ บนวง = <b>toluene</b> (methylbenzene)"},
 {q:"ชื่อของสารนี้?",svg:ring("OH"),opts:pick("phe",["anis","bac","tol"]),ok:"phe",win:"–OH บนวง = <b>phenol</b>"},
 {q:"ชื่อของสารนี้?",svg:ring("NH₂"),opts:pick("ani",["bn","phe","anis"]),ok:"ani",win:"–NH₂ บนวง = <b>aniline</b>"},
 {q:"ชื่อของสารนี้?",svg:ring("OCH₃"),opts:pick("anis",["phe","tol","bald"]),ok:"anis",win:"–OCH₃ บนวง = <b>anisole</b>"},
 {q:"ชื่อของสารนี้?",svg:ring("CHO"),opts:pick("bald",["bac","bn","sty"]),ok:"bald",win:"–CHO บนวง = <b>benzaldehyde</b>"},
 {q:"ชื่อของสารนี้?",svg:ring("COOH"),opts:pick("bac",["bald","phe","ani"]),ok:"bac",win:"–COOH บนวง = <b>benzoic acid</b>"},
 {q:"3-chloroaniline · หมู่ไหนอยู่ C1?",opts:[["nh","–NH₂ (เพราะเป็นชื่อหลัก)"],["cl","–Cl (ตามตัวอักษร)"]],ok:"nh",win:"หมู่ที่ให้ชื่อเฉพาะ (–NH₂) ใช้เป็นชื่อหลักและอยู่ <b>C1</b> · Cl อยู่ C3 = meta"}]});})();

/* 3 bond — delocalized pi */
(()=>{let s="";const cx=180,cy=140,p=H.hex(cx,cy,64);
s+=p.map((a,i)=>H.bond(a[0],a[1],p[(i+1)%6][0],p[(i+1)%6][1],1,{t1:9,t2:9})).join("")+p.map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="8" fill="var(--ink)"/>`).join("");
s+=H.at(0,H.t(cx,cy,"sp² · 120°",{s:15,c:"tm"}),1);
s+=H.at(1,p.map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="15" class="lbb"/>`).join("")+H.t(cx,cy,"p ⊥ ระนาบ",{s:14,c:"tb",w:700}),2);
s+=H.at(2,`<circle cx="${cx}" cy="${cy}" r="64" fill="none" stroke="#2F64A8" stroke-width="16" opacity=".28"/>`+H.t(cx,cy,"π 6 e⁻",{s:16,c:"tb",w:700}));
const sx=[380,415,450,485,520,555],sy=140;
s+=H.at(1,sx.map(x=>H.lobe(x,sy,-90,64,22,{c:"lbb"})+H.lobe(x,sy,90,64,22,{c:"lbb"})).join(""),2);
s+=H.line(370,sy,565,sy,{c:"bk"})+sx.map(x=>`<circle cx="${x}" cy="${sy}" r="6" fill="var(--ink)"/>`).join("")+H.t(467,250,"มองด้านข้าง",{s:13,c:"tm"});
s+=H.at(2,H.cloud(467,sy-34,108,20,{c:"cl"})+H.cloud(467,sy+34,108,20,{c:"cl"})+H.t(467,72,"เมฆ π รูปโดนัท เหนือ–ใต้วง",{s:14,c:"tb",w:700}));
s+=H.at(3,H.t(300,276,"เสถียรกว่า alkene, alkyne · nonpolar · ไม่ละลายน้ำ · เบากว่าน้ำ",{s:14.5,w:700,c:"ta"}));
R("bond",{t:"step",title:"π e⁻ 6 ตัวกระจายทั่ววง (delocalized)",vb:"0 0 600 290",svg:s,steps:[
 "C ทั้ง 6 เป็น <b>sp²</b> · วงแบนราบ มุม 120° · σ จาก sp²–sp² และ sp²–s",
 "C แต่ละตัวเหลือ <b>p orbital</b> ตั้งฉากกับระนาบวง (6 อัน)",
 "p ทั้ง 6 ซ้อนกันรอบวง → π e⁻ 6 ตัว<b>ไม่ได้อยู่ที่พันธะใดพันธะหนึ่ง</b> แต่กระจายเป็นเมฆโดนัท",
 "การกระจาย e⁻ ทำให้ benzene <b>เสถียรกว่า alkene และ alkyne</b> แม้จะไม่อิ่มตัวเหมือนกัน"]});})();

/* 4 eas — two-step mechanism */
(()=>{let s="";const cx=170,cy=150,p=H.hex(cx,cy,60);const top=p[0];
const ring=(dbl,sp3)=>p.map((a,i)=>H.bond(a[0],a[1],p[(i+1)%6][0],p[(i+1)%6][1],dbl.includes(i)?2:1)).join("");
s+=H.at(0,ring([0,2,4])+H.t(380,60,"E⁺",{s:26,w:700,c:"te"}),2);
s+=H.at(1,H.arrow(p[1][0]-6,p[1][1]-26,366,64,-40),2);
s+=H.at(2,ring([2,4])+H.bond(top[0],top[1],top[0]-34,top[1]-36)+H.t(top[0]-44,top[1]-46,"H",{s:17,w:700})+H.bond(top[0],top[1],top[0]+34,top[1]-36,1,{t2:12})+H.t(top[0]+46,top[1]-46,"E",{s:19,w:700,c:"te"})+H.chg(p[1][0]+16,p[1][1]+4,"+",{c:"b"})+H.t(400,120,"carbocation",{s:16,w:700,c:"tb"})+H.t(400,148,"resonance 3 แบบ",{s:14,c:"tb"})+H.t(400,176,"(+ อยู่ C2 · C4 · C6)",{s:13,c:"tm"}),5);
s+=H.at(3,H.t(330,40,"base:",{s:16,w:700,c:"tg"})+H.arrow(318,52,top[0]-40,top[1]-54,30)+H.arrow(top[0]-18,top[1]-18,p[1][0]-2,p[1][1]-6,-24),5);
s+=H.at(4,H.t(400,220,"ขั้น 1 ช้า · ขั้น 2 เร็ว",{s:15,c:"tm"}),5);
s+=H.at(5,ring([0,2,4])+H.bond(top[0],top[1],top[0],top[1]-44,1,{t2:12})+H.t(top[0],top[1]-56,"E",{s:19,w:700,c:"te"})+H.t(400,130,"C₆H₅–E  +  H⁺",{s:22,w:700,c:"ta"})+H.t(400,170,"ยังเป็น aromatic ✓",{s:16,w:700,c:"tg"}));
R("eas",{t:"step",title:"Electrophilic aromatic substitution (EAS) 2 ขั้น",vb:"0 0 560 290",svg:s,steps:[
 "เมฆ π ทำให้ benzene เป็น <b>nucleophile</b> · เจอ electrophile (E⁺)",
 "<b>ขั้น 1 (ช้า)</b>: e⁻ จาก π วิ่งไปจับ E⁺",
 "ได้ <b>carbocation</b> ที่เขียน resonance ได้ 3 แบบ · วงเสีย aromaticity ชั่วคราว",
 "<b>ขั้น 2 (เร็ว)</b>: base ดึง H⁺ ออกจาก<b>C ตัวเดียวกับที่ E เกาะ</b> · e⁻ คู่นั้นกลับเข้าวง",
 "ขั้นช้ากำหนดอัตราเร็ว · ขั้นเร็วคืน aromaticity",
 "ได้ <b>substitution</b> ไม่ใช่ addition เพราะ product ที่ยัง aromatic <b>เสถียรกว่า</b>"]});})();

/* 5 rx — choose reagents */
(()=>{const O=[["br","Br₂ + FeBr₃"],["no","HNO₃ + H₂SO₄"],["so","fuming H₂SO₄ (SO₃)"],["ac","CH₃COCl + AlCl₃"],["al","CH₃CH₂Cl + AlCl₃"]];
const pr=(g,n)=>H.benz(230,125,56)+H.bond(286,125,320,125)+H.t(328,125,g,{s:21,w:700,c:"te",a:"start"})+H.t(300,225,n,{s:18,w:700,c:"ta"});
R("rx",{t:"tap",title:"อยากได้ product นี้จาก benzene ต้องใช้ reagent อะไร?",vb:"0 0 600 250",rounds:[
 {q:"ได้ <b>bromobenzene</b>",svg:pr("Br","bromobenzene"),opts:O,ok:"br",win:"halogenation ต้องมี <b>Lewis acid (FeBr₃)</b> ด้วยเสมอ"},
 {q:"ได้ <b>nitrobenzene</b>",svg:pr("NO₂","nitrobenzene"),opts:O,ok:"no",win:"H₂SO₄ เป็น catalyst สร้าง E⁺ = <b>⁺NO₂ (nitronium)</b>"},
 {q:"ได้ <b>benzenesulfonic acid</b>",svg:pr("SO₃H","benzenesulfonic acid"),opts:O,ok:"so",win:"sulfonation ใช้ <b>fuming H₂SO₄</b> · ปฏิกิริยา<b>ย้อนกลับได้</b>"},
 {q:"ได้ <b>C₆H₅–CO–CH₃</b>",svg:pr("COCH₃","Friedel–Crafts acylation"),opts:O,ok:"ac",win:"acyl chloride + <b>AlCl₃</b> · E⁺ = <b>acylium ion</b>"},
 {q:"ได้ <b>ethylbenzene</b>",svg:pr("CH₂CH₃","Friedel–Crafts alkylation"),opts:O,ok:"al",win:"RCl + <b>AlCl₃</b> · E⁺ = <b>R⁺</b>"}]});})();

/* 6 sub — directing effects with drag */
(()=>{const cx=290,cy=140,r=58,P=H.hex(cx,cy,r),S=H.hex(cx,cy,r+36);
const ring=(g,ri,okk)=>H.benz(cx,cy,r)+H.bond(P[0][0],P[0][1],S[0][0],S[0][1]+12)+H.t(S[0][0],S[0][1]-4,g,{s:20,w:700,c:"tb"})+
 [["o1",1],["m1",2],["p",3],["m2",4],["o2",5]].map(([id,k])=>H.hit(id,`<circle cx="${S[k][0]}" cy="${S[k][1]}" r="19" class="hz"/>`)).join("")+
 H.rv(ri,okk.map(k=>H.t(S[k][0],S[k][1],"NO₂",{s:14,w:700,c:"tg"})).join(""));
const op=["o1","o2","p"],m=["m1","m2"];
const L=[["OH",op,[1,3,5],"<b>o/p-directing activator</b> (ให้ e⁻ ด้วย resonance) · phenol → o 50% · p 50% · m 0% · เร็วกว่า benzene ~1000 เท่า"],
 ["NO₂",m,[2,4],"<b>meta-directing deactivator</b> (ดึง e⁻) · ช้ากว่า benzene มาก"],
 ["CH₃",op,[1,3,5],"<b>activator</b> (inductive) · o/p attack ได้ <b>3° carbocation</b>"],
 ["Cl",op,[1,3,5],"halogen เป็น<b>ข้อยกเว้น</b>: deactivating แต่ <b>o/p-directing</b>"],
 ["CHO",m,[2,4],"หมู่ดึง e⁻ → <b>meta</b> · benzaldehyde ได้ meta 72%"]];
R("sub",{t:"tap",title:"ลาก ⁺NO₂ ไปวางตำแหน่งที่หมู่บนวงชี้ทาง",vb:"0 0 580 280",rounds:L.map(([g,ok,ks,win],i)=>({q:`วงมี <b>–${g}</b> อยู่แล้ว · nitration จะเข้าตำแหน่งไหน?`,tok:"⁺NO₂",tapOk:true,svg:ring(g,i,ks),ok,win,no:(ok===m?"หมู่นี้ดึง e⁻ → ไม่ไป o/p":"หมู่นี้ชี้ไป o/p")}))});})();
})();
