/* ANX · บท 01 บทนำเคมีอินทรีย์ */
(function(){const H=ANX.H,R=(id,sp)=>ANX.reg("s01",id,sp);

/* 1 base — C แชร์ e⁻ 4 ตัว */
(()=>{const cx=170,cy=150,d=70;const Hs=[[cx,cy-d],[cx+d,cy],[cx,cy+d],[cx-d,cy]];
let s=H.atom(cx,cy,"C",{s:24});
s+=H.at(0,[[0,-1],[1,0],[0,1],[-1,0]].map(([x,y])=>H.dots(cx+x*24,cy+y*24,1)).join(""),2);
s+=H.at(1,Hs.map(([x,y])=>H.atom(x,y,"H")+H.dots(x+(cx-x)*0.38,y+(cy-y)*0.38,1,{c:"db"})).join(""),2);
s+=H.at(2,Hs.map(([x,y])=>H.bond(cx,cy,x,y,1,{t1:15,t2:12})+H.atom(x,y,"H")).join("")+H.t(cx,cy+108,"CH₄ · 4 พันธะ",{s:16,c:"ta",w:700}));
const ch=[[360,150],[430,150],[500,150],[570,150]];
s+=H.at(3,ch.map((p,i)=>(i?H.bond(ch[i-1][0],ch[i-1][1],p[0],p[1],1,{t1:15,t2:15}):"")).join("")+ch.map(p=>H.atom(p[0],p[1],"C",{g:"",c:"ta"})).join("")+H.t(465,205,"C ต่อกับ C เองได้ → โซ่ยาว",{s:15,c:"tm"}));
R("base",{t:"step",title:"C แชร์ e⁻ 4 ตัว → สร้าง 4 พันธะ → ต่อโซ่ได้ไม่จำกัด",vb:"0 0 620 300",svg:s,steps:[
 "C มี <b>valence e⁻ 4 ตัว</b> (จุดแดง) · ไม่ให้ ไม่รับ แต่จะ<b>แชร์</b>",
 "H 4 อะตอมนำ e⁻ มาตัวละ 1 (จุดน้ำเงิน) มาแชร์กับ C",
 "แชร์เป็นคู่ = <b>covalent bond 4 พันธะ</b> → CH₄",
 "C ยัง<b>ต่อกับ C ด้วยกันเอง</b>ได้ → เป็นโซ่ยาว กิ่ง วง → สารอินทรีย์จึงมี<b>นับล้านชนิด</b>"]});})();

/* 2 bond — ΔEN */
(()=>{const P=[["C–H","C",2.5,"H",2.1],["C–O","C",2.5,"O",3.5],["O–H","O",3.5,"H",2.1],["C–F","C",2.5,"F",4.0],["Na–Cl","Na",0.9,"Cl",3.0]];
const kind=d=>d<0.5?["nonpolar covalent","tm"]:d<=2?["polar covalent","ta"]:["ionic","te"];
R("bond",{t:"slide",title:"เลือกพันธะ แล้วดูว่า e⁻ ถูกดึงไปทางไหน (ΔEN)",vb:"0 0 620 300",ticks:P.map(x=>x[0]),
 render:i=>{const [,a,ea,b,eb]=P[i],d=Math.abs(ea-eb),[k,c]=kind(d),ax=200,bx=420,y=120;
  const sh=Math.min(1,d/2.2)*(eb>ea?1:-1),cx=310+sh*85;
  let s=d>2?"":H.cloud(cx,y,110-Math.min(d,2)*14,34,{c:"clr"});
  s+=(d>2?"":H.bond(ax,y,bx,y,1,{t1:22,t2:22}))+H.atom(ax,y,a,{s:26,r:22})+H.atom(bx,y,b,{s:26,r:22});
  if(d>2)s+=H.chg(ax+22,y-22,"+",{c:"b"})+H.chg(bx+22,y-22,"−");
  else if(d>=0.5){const lo=ea<eb?ax:bx,hi=ea<eb?bx:ax;s+=H.t(lo,y-44,"δ+",{s:18,c:"tb",w:700})+H.t(hi,y-44,"δ−",{s:18,c:"te",w:700});}
  s+=H.t(ax,y+44,"EN "+ea,{s:14,c:"tm"})+H.t(bx,y+44,"EN "+eb,{s:14,c:"tm"});
  const X0=80,X1=540,sc=(X1-X0)/3,Y=230;
  s+=`<rect x="${X0}" y="${Y-8}" width="${0.5*sc}" height="16" fill="#d9d1c5"/><rect x="${X0+0.5*sc}" y="${Y-8}" width="${1.5*sc}" height="16" fill="color-mix(in srgb,var(--xa) 40%,#fff)"/><rect x="${X0+2*sc}" y="${Y-8}" width="${sc}" height="16" fill="#f1b8ae"/>`;
  s+=H.t(X0+0.25*sc,Y+24,"&lt; 0.5",{s:13,c:"tm"})+H.t(X0+1.25*sc,Y+24,"0.5–2",{s:13,c:"tm"})+H.t(X0+2.5*sc,Y+24,"&gt; 2",{s:13,c:"tm"});
  const mx=X0+Math.min(d,3)*sc;s+=`<path d="M${mx} ${Y-12} l-7 -12 h14z" fill="var(--ink,#2a2420)"/>`+H.t(mx,Y-36,"ΔEN "+d.toFixed(1),{s:15,w:700,c:c});
  return s},
 cap:i=>{const [n,a,ea,b,eb]=P[i],d=Math.abs(ea-eb),[k]=kind(d);return `<b>${n}</b> · ΔEN = ${d.toFixed(1)} → <b>${k}</b>${d>2?" · e⁻ ย้ายไปอยู่กับ "+(ea>eb?a:b)+" เลย":d>=0.5?" · อะตอม EN สูงกว่าเป็น δ−":" · แชร์ e⁻ เกือบเท่ากัน"} <small style="color:var(--muted)">(ค่า EN แบบ Pauling)</small>`}});})();

/* 3 hyb — sp³ sp² sp */
(()=>{const T=[["sp³","109.5°","tetrahedral","25%","CH₄ · 4σ",[90,210,330],true,0],["sp²","120°","trigonal planar","33%","C=C · 1σ + 1π",[90,210,330],false,1],["sp","180°","linear","50%","C≡C · 1σ + 2π",[0,180],false,2]];
R("hyb",{t:"slide",title:"สลับ sp³ · sp² · sp ดูรูปร่าง มุม และ p orbital ที่เหลือ",vb:"0 0 620 300",ticks:T.map(x=>x[0]),
 render:i=>{const [h,ang,shape,ps,ex,A,tet,np]=T[i],cx=210,cy=150,L=82;let s="";
  if(np>=1)s+=H.lobe(cx,cy,-90,108,42,{c:"lbb"})+H.lobe(cx,cy,90,108,42,{c:"lbb"});
  if(np>=2)s+=`<g opacity=".75">${H.lobe(cx,cy,-35,100,38,{c:"lbb"})}${H.lobe(cx,cy,145,100,38,{c:"lbb"})}</g>`;
  const dirs=np===1?[0,120,240]:A;
  dirs.forEach(a=>{const r=a*Math.PI/180;s+=H.bond(cx,cy,cx+Math.cos(r)*L,cy-Math.sin(r)*L,1,{t1:16,c:"ba"})});
  if(tet)s+=`<path d="M${cx} ${cy+16} L${cx-14} ${cy+L+6} L${cx+14} ${cy+L+6}z" fill="var(--xa)"/>`;
  s+=H.atom(cx,cy,"C",{s:24,r:17});
  s+=H.t(450,70,h,{s:34,w:700,c:"ta"})+H.t(450,115,"มุม "+ang,{s:20,w:700})+H.t(450,148,shape,{s:17,c:"tm"})+H.t(450,182,"s character "+ps,{s:17})+H.t(450,222,ex,{s:17,w:700,c:"tb"});
  if(np)s+=H.t(cx,cy+128,np+" p orbital เหลือ → สร้าง π",{s:14,c:"tb"});
  return s},
 cap:i=>["<b>sp³</b>: s 1 + p 3 ผสมกัน → 4 orbital ชี้มุม <b>109.5°</b> · พันธะเดี่ยวทั้งหมด (σ)","<b>sp²</b>: s 1 + p 2 → 3 orbital ระนาบเดียว <b>120°</b> · p ที่เหลือ 1 อัน (สีน้ำเงิน) ซ้อนด้านข้างเป็น <b>π</b>","<b>sp</b>: s 1 + p 1 → 2 orbital <b>180°</b> · p ที่เหลือ 2 อันตั้งฉากกัน → <b>2π</b> ในพันธะสาม"][i]});})();

/* 4 pol — bp & intermolecular forces */
(()=>{const z=(x,y,n,c)=>{const p=H.zig(x,y,n,34,20);return H.path(p,{c:c||"bk"})};
const r1=H.t(150,40,"n-pentane",{s:16,w:700})+z(80,120,5)+H.t(450,40,"2,2-dimethylpropane",{s:16,w:700})+H.bond(450,90,450,170)+H.bond(410,130,490,130)+H.hit("a",`<rect x="50" y="60" width="200" height="130" rx="14" class="hz"/>`)+H.hit("b",`<rect x="350" y="60" width="200" height="130" rx="14" class="hz"/>`)+H.rv(0,H.t(150,215,"โซ่ตรง · ผิวสัมผัสมาก",{s:14,c:"tg",w:700})+H.t(450,215,"เป็นก้อนกลม · ผิวสัมผัสน้อย",{s:14,c:"tm"}));
const r2=H.t(150,40,"ethanol (C₂H₆O)",{s:16,w:700})+z(90,120,2)+H.bond(124,100,160,120)+H.t(178,122,"OH",{s:18,w:700,c:"te"})+H.t(450,40,"dimethyl ether (C₂H₆O)",{s:16,w:700})+H.bond(390,130,425,110)+H.t(440,108,"O",{s:18,w:700})+H.bond(455,110,490,130)+H.hit("a",`<rect x="50" y="60" width="200" height="130" rx="14" class="hz"/>`)+H.hit("b",`<rect x="350" y="60" width="200" height="130" rx="14" class="hz"/>`)+H.rv(1,H.t(150,215,"มี H ต่อ O → H-bond",{s:14,c:"tg",w:700})+H.t(450,215,"ไม่มี H ต่อ O",{s:14,c:"tm"}));
R("pol",{t:"tap",title:"แตะสารที่จุดเดือดสูงกว่า แล้วดูว่าแรงไหนชนะ",vb:"0 0 600 240",rounds:[
 {q:"สารไหน <b>bp สูงกว่า</b>? (แตะกรอบ)",svg:r1,ok:"a",win:"โซ่ตรงมี<b>พื้นที่ผิวสัมผัสมากกว่า</b> → van der Waals มากกว่า",no:"ดูพื้นที่ผิวสัมผัสของโมเลกุลอีกที"},
 {q:"สูตรเหมือนกัน C₂H₆O · สารไหน <b>bp สูงกว่า</b>?",svg:r2,ok:"a",win:"ethanol มี <b>H ต่อ O</b> จึงเกิด <b>H-bond</b> ซึ่งแรงที่สุด",no:"H-bond เกิดเมื่อ H ต่อกับ F, O หรือ N"},
 {q:"เรียงแรงระหว่างโมเลกุลจากมากไปน้อย",opts:[["a","H-bond > dipole–dipole > van der Waals"],["b","van der Waals > dipole–dipole > H-bond"],["c","dipole–dipole > H-bond > van der Waals"]],ok:"a",win:"H-bond แรงสุด · van der Waals (London) อ่อนสุด"},
 {q:"ตอนน้ำเดือด <b>อะไรถูกทำลาย</b>?",opts:[["a","พันธะ O–H ในโมเลกุล"],["b","แรงระหว่างโมเลกุล (H-bond)"],["c","ทั้งสองอย่าง"]],ok:"b",win:"เดือดแค่เอาชนะ<b>แรงระหว่างโมเลกุล</b> · covalent bond ไม่แตก",why:{a:"covalent bond ภายในโมเลกุลไม่แตกตอนเดือด",c:"covalent bond ไม่แตก"}},
 {q:"alcohol ตัวไหน<b>ละลายน้ำได้น้อยที่สุด</b>?",opts:[["a","methanol (C1)"],["b","ethanol (C2)"],["c","1-butanol (C4)"]],ok:"c",win:"โซ่ C ยิ่งยาว ส่วน nonpolar ยิ่งมาก → <b>ละลายน้ำน้อยลง</b>"}]});})();

/* 5 ab — Lewis & Brønsted */
(()=>{let s="";const Nx=150,Bx=430,y=130;
s+=H.atom(Nx,y,"N",{s:24})+[[-1,-0.6],[-1,0.6],[0,1]].map(([x,yy])=>H.bond(Nx,y,Nx+x*55,y+yy*55,1,{t1:15,t2:12})+H.atom(Nx+x*55,y+yy*55,"H",{s:17})).join("");
s+=H.at(0,H.dots(Nx+22,y,2,{a:Math.PI/2}),2);
s+=H.atom(Bx,y,"B",{s:24})+[[1,-0.6],[1,0.6],[0,1]].map(([x,yy])=>H.bond(Bx,y,Bx+x*55,y+yy*55,1,{t1:15,t2:12})+H.atom(Bx+x*55,y+yy*55,"F",{s:17})).join("");
s+=H.at(0,H.t(Bx-8,y-40,"p ว่าง",{s:13,c:"tb"}),2);
s+=H.at(1,H.arrow(Nx+28,y-6,Bx-22,y-6,-50),2);
s+=H.at(2,H.bond(Nx,y,Bx,y,1,{t1:15,t2:15,c:"ba"})+H.chg(Nx+12,y-28,"+",{c:"b"})+H.chg(Bx-12,y-28,"−"));
s+=H.at(0,H.t(Nx,y+95,"NH₃ · Lewis base",{s:15,w:700,c:"tb"})+H.t(Bx+20,y+95,"BF₃ · Lewis acid",{s:15,w:700,c:"te"}),3);
s+=H.at(3,H.t(300,250,"H₂O  +  H⁺  →  H₃O⁺",{s:22,w:700})+H.t(300,282,"Brønsted: base รับ H⁺",{s:14,c:"tm"}));
R("ab",{t:"step",title:"Lewis base ยื่น lone pair ให้ Lewis acid",vb:"0 0 600 300",svg:s,steps:[
 "NH₃ มี <b>lone pair</b> 1 คู่ (จุดแดง) · BF₃ มี B ที่<b>ขาด e⁻</b> (p ว่าง)",
 "ลูกศรเริ่มที่ <b>e⁻</b> เสมอ → lone pair ของ N วิ่งไปหา B",
 "เกิดพันธะใหม่ · N ใช้ lone pair → <b>FC +1</b> · B รับ e⁻ คู่ → <b>FC −1</b>",
 "นิยาม <b>Brønsted–Lowry</b> ดูที่ H⁺ · H₂O รับ H⁺ เป็น H₃O⁺ (conjugate acid)"]});})();

/* 6 str — 1° 2° 3° 4° */
(()=>{const C={c1:[80,160],c2:[180,160],c3:[280,160],c4:[380,160],c5:[480,160],m1:[180,80],m2:[180,240],m3:[380,80]};
const deg={c1:"1°",c2:"4°",c3:"2°",c4:"3°",c5:"1°",m1:"1°",m2:"1°",m3:"1°"};
const E=[["c1","c2"],["c2","c3"],["c3","c4"],["c4","c5"],["c2","m1"],["c2","m2"],["c4","m3"]];
const all=(r)=>E.map(([a,b])=>H.bond(...C[a],...C[b],1,{t1:16,t2:16})).join("")+Object.entries(C).map(([k,[x,y]])=>H.hit(k,`<circle cx="${x}" cy="${y}" r="17" class="abg" style="stroke:var(--line);stroke-width:1.5"/>`+H.t(x,y,"C",{s:19,w:700})))
 .join("")+H.rv(r,Object.entries(C).filter(([k])=>({0:["c2"],1:["c4"],2:["c3"],3:["c1","c5","m1","m2","m3"]})[r].includes(k)).map(([k,[x,y]])=>H.t(x+26,y-20,deg[k],{s:15,w:700,c:"ta"})).join(""));
R("str",{t:"tap",title:"แตะ C ตามชนิด 1° · 2° · 3° · 4°",vb:"0 0 560 300",rounds:[
 {q:"แตะ <b>C 4°</b> (ต่อกับ C อื่น 4 ตัว)",svg:all(0),ok:"c2",win:"C ตัวนี้ต่อ C 4 ตัว และ<b>ไม่มี H</b>",no:"นับจำนวน C ที่ต่ออยู่"},
 {q:"แตะ <b>C 3°</b>",svg:all(1),ok:"c4",win:"ต่อ C 3 ตัว · มี H 1 ตัว (เป็น 3° H)",no:"นับจำนวน C ที่ต่ออยู่"},
 {q:"แตะ <b>C 2°</b>",svg:all(2),ok:"c3",win:"ต่อ C 2 ตัว",no:"นับจำนวน C ที่ต่ออยู่"},
 {q:"แตะ <b>C 1°</b> สักตัว",svg:all(3),ok:["c1","c5","m1","m2","m3"],win:"C ปลายทุกตัวต่อ C แค่ 1 ตัว = <b>1°</b> (มีทั้งหมด 5 ตัว)",no:"C 1° อยู่ปลายโซ่หรือปลายกิ่ง"}]});})();

/* 7 fc — formal charge */
(()=>{const T=[["H₂O",[200,340],[[-0.5,-0.87],[0.5,-0.87]],"0"],["H₃O⁺",[200,340,90],[[0,1]],"+1"],["HO⁻",[180],[[0,-1],[1,0],[0,1]],"−1"]];
R("fc",{t:"slide",title:"เปลี่ยนสาร แล้วนับ FC ของ O ทีละส่วน",vb:"0 0 620 300",ticks:T.map(x=>x[0]),
 render:i=>{const [n,ang,lps,fc]=T[i],cx=170,cy=150,b=ang.length,lp=lps.length;let s="";
  ang.forEach(a=>{const r=a*Math.PI/180,x=cx+Math.cos(r)*72,y=cy-Math.sin(r)*72;s+=H.bond(cx,cy,x,y,1,{t1:17,t2:12})+H.atom(x,y,"H")});
  lps.forEach(([x,y])=>s+=H.dots(cx+x*31,cy+y*31,2,{a:Math.atan2(y,x)+Math.PI/2}));
  s+=H.atom(cx,cy,"O",{s:26,r:18});if(fc!=="0")s+=H.chg(cx+40,cy-40,fc[0],{c:fc[0]==="+"?"b":""});
  const N=lp*2,B=b*2;
  s+=H.t(450,60,"FC = V − (N + ½B)",{s:20,w:700})+H.t(450,105,"V = 6 (valence e⁻ ของ O)",{s:16})+H.t(450,140,`N = ${N} (lone pair ${lp} คู่)`,{s:16,c:"te"})+H.t(450,175,`B = ${B} (${b} พันธะ)`,{s:16,c:"tb"})+H.t(450,222,`FC = 6 − (${N} + ${B/2}) = ${fc}`,{s:20,w:700,c:"ta"});
  return s},
 cap:i=>["<b>H₂O</b>: O มี 2 พันธะ + 2 lone pair → FC = 0","<b>H₃O⁺</b>: O ใช้ lone pair 1 คู่สร้างพันธะกับ H⁺ → <b>FC เพิ่ม 1 เป็น +1</b>","<b>HO⁻</b>: เหลือ 1 พันธะ + 3 lone pair → FC = −1 · ผลรวม FC = ประจุของไอออน"][i]});})();
})();
