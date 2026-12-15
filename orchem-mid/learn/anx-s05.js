/* ANX · บท 05 Alkenes */
(function(){const H=ANX.H,R=(id,sp)=>ANX.reg("s05",id,sp);
/* alkene template: C1 (a), C2 (b), substituents tl bl tr br */
const alk=(t,cx=300,cy=140,o={})=>{const a=[cx-55,cy],b=[cx+55,cy],P={tl:[a[0]-55,a[1]-50],bl:[a[0]-55,a[1]+50],tr:[b[0]+55,b[1]-50],br:[b[0]+55,b[1]+50]};
 let s=H.bond(a[0],a[1],b[0],b[1],2,{t1:13,t2:13})+H.atom(a[0],a[1],"C")+H.atom(b[0],b[1],"C");
 for(const k in P){const [x,y]=P[k],[sx,sy]=k[1]==="l"?a:b,l=t[k];const hl=o.hl&&o.hl.includes(k);s+=H.bond(sx,sy,x,y,1,{t1:13,t2:l.length>1?20:11})+H.t(x+(k[1]==="l"?-6:6),y,l,{s:18,w:700,c:hl?"ta":"tk"})}
 return s};

/* 1 st — sp2, p orbitals, pi */
(()=>{const a=[230,150],b=[370,150];let s="";
s+=H.at(2,H.cloud(300,100,105,26,{c:"cl"})+H.cloud(300,200,105,26,{c:"cl"})+H.bond(a[0],a[1]-7,b[0],b[1]-7,1,{t1:15,t2:15,c:"bb"}));
s+=H.at(1,H.lobe(a[0],a[1],-90,104,36,{c:"lbb"})+H.lobe(a[0],a[1],90,104,36,{c:"lbb"})+H.lobe(b[0],b[1],-90,104,36,{c:"lbb"})+H.lobe(b[0],b[1],90,104,36,{c:"lbb"}),2);
s+=H.bond(a[0],a[1],b[0],b[1],1,{t1:15,t2:15});
[[-1,-1],[-1,1]].forEach(([x,y])=>s+=H.bond(a[0],a[1],a[0]+x*60,a[1]+y*36,1,{t1:15,t2:10})+H.atom(a[0]+x*60,a[1]+y*36,"H",{s:16}));
[[1,-1],[1,1]].forEach(([x,y])=>s+=H.bond(b[0],b[1],b[0]+x*60,b[1]+y*36,1,{t1:15,t2:10})+H.atom(b[0]+x*60,b[1]+y*36,"H",{s:16}));
s+=H.atom(a[0],a[1],"C",{s:22})+H.atom(b[0],b[1],"C",{s:22});
s+=H.at(0,H.t(300,255,"σ framework · sp² 120° · 6 อะตอมอยู่ระนาบเดียว",{s:15,c:"tm"}),1);
s+=H.at(2,H.t(300,255,"π = p–p ซ้อนด้านข้าง · เมฆเหนือ–ใต้ระนาบ",{s:15,c:"tb",w:700}),3);
s+=H.at(3,H.t(300,40,"C=C 1.34 Å (สั้นกว่า C–C 1.54 Å)",{s:15,w:700})+H.t(300,255,"หมุนรอบ C=C ไม่ได้ ✗ → เกิด cis–trans",{s:16,c:"te",w:700}));
R("st",{t:"step",title:"C=C ประกอบด้วย σ 1 + π 1 → หมุนไม่ได้",vb:"0 0 600 280",svg:s,steps:[
 "C ทั้งสองเป็น <b>sp²</b> · สร้าง σ กับ H และกันเอง · มุม <b>120°</b> แบนราบ",
 "C แต่ละตัวยังเหลือ <b>p orbital 1 อัน</b> ตั้งฉากกับระนาบ",
 "p สองอันซ้อน<b>ด้านข้าง</b> → <b>π bond</b> · เมฆ π อยู่เหนือและใต้ระนาบ",
 "ถ้าจะหมุนต้อง<b>ทำลาย π ก่อน</b> → C=C หมุนไม่ได้ · จึงเกิด <b>cis–trans isomer</b>"]});})();

/* 2 iso — cis/trans/E/Z */
(()=>{const O2=[["cis","cis"],["trans","trans"],["none","ไม่มี cis–trans"]],OZ=[["Z","Z"],["E","E"]];
R("iso",{t:"tap",title:"ดูหมู่บน C=C แล้วตัดสิน cis / trans / E / Z",vb:"0 0 600 260",rounds:[
 {q:"2-butene แบบนี้คือ?",svg:alk({tl:"CH₃",bl:"H",tr:"CH₃",br:"H"},300,130,{hl:["tl","tr"]}),opts:O2,ok:"cis",win:"หมู่เหมือนกัน (CH₃) อยู่<b>ข้างเดียวกัน</b> = cis"},
 {q:"2-butene แบบนี้คือ?",svg:alk({tl:"CH₃",bl:"H",tr:"H",br:"CH₃"},300,130,{hl:["tl","br"]}),opts:O2,ok:"trans",win:"CH₃ อยู่<b>คนละข้าง</b> = trans"},
 {q:"1-butene มี cis–trans ไหม?",svg:alk({tl:"H",bl:"H",tr:"C₂H₅",br:"H"},300,130,{hl:["tl","bl"]}),opts:O2,ok:"none",win:"C ฝั่งซ้ายมี <b>H 2 ตัวเหมือนกัน</b> (=CH₂) → ไม่มี cis–trans"},
 {q:"ใช้ priority (atomic number) · แบบนี้คือ E หรือ Z?",svg:alk({tl:"Br",bl:"H",tr:"Cl",br:"CH₃"},300,130,{hl:["tl","tr"]})+H.t(300,248,"Br (35) > H (1) · Cl (17) > C (6)",{s:15,c:"tm"}),opts:OZ,ok:"Z",win:"priority สูง (Br, Cl) อยู่<b>ข้างเดียวกัน</b> = <b>Z</b> (zusammen)"},
 {q:"แบบนี้คือ E หรือ Z?",svg:alk({tl:"Br",bl:"H",tr:"CH₃",br:"Cl"},300,130,{hl:["tl","br"]})+H.t(300,248,"Br > H · Cl > CH₃",{s:15,c:"tm"}),opts:OZ,ok:"E",win:"priority สูงอยู่<b>คนละข้าง</b> = <b>E</b> (entgegen) · cis ไม่ได้แปลว่า Z เสมอ"}]});})();

/* 3 phy — compare */
(()=>{const T=[["butane","alkane",H.path(H.zig(220,150,4,56,32))],["cis-2-butene","alkene",alk({tl:"CH₃",bl:"H",tr:"CH₃",br:"H"},300,140)],["trans-2-butene","alkene",alk({tl:"CH₃",bl:"H",tr:"H",br:"CH₃"},300,140)]];
R("phy",{t:"slide",title:"เทียบ alkane กับ alkene และ cis กับ trans",vb:"0 0 600 280",ticks:T.map(x=>x[0]),
 render:i=>T[i][2]+H.t(300,250,T[i][0],{s:20,w:700,c:"ta"}),
 cap:i=>i===0?"<b>alkane</b>: ไม่มีขั้ว ยึดด้วย van der Waals · ไม่ละลายน้ำ":"<b>alkene</b> สมบัติคล้าย alkane: ไม่มีขั้ว · van der Waals · ละลายใน nonpolar solvent · bp ใกล้ alkane ที่มวลใกล้กัน · และ <b>cis กับ trans เป็นสารต่างชนิด สมบัติกายภาพต่างกัน</b>"});})();

/* 4 add — Markovnikov with drag */
(()=>{const C1=[170,160],C2=[270,160],C3=[350,110];
const base=(r,c2h,c1h)=>H.bond(C2[0],C2[1],C3[0],C3[1],1,{t1:15,t2:20})+H.t(C3[0]+18,C3[1]-6,"CH₃",{s:17,w:700})+H.t(C1[0]-48,C1[1],"H₂",{s:16,w:700,c:"tm"})+H.t(C2[0]+4,C2[1]+40,"H",{s:16,w:700,c:"tm"})+H.bond(C2[0],C2[1],C2[0],C2[1]+28,1,{t1:15,t2:8});
const r1=base()+H.bond(C1[0],C1[1],C2[0],C2[1],2,{t1:16,t2:16})+H.hit("c1",`<circle cx="${C1[0]}" cy="${C1[1]}" r="20" class="abg" style="stroke:var(--line);stroke-width:1.5"/>`)+H.t(...C1,"C",{s:20,w:700})+H.hit("c2",`<circle cx="${C2[0]}" cy="${C2[1]}" r="20" class="abg" style="stroke:var(--line);stroke-width:1.5"/>`)+H.t(...C2,"C",{s:20,w:700})
 +H.t(C1[0],C1[1]+40,"C1 (H มาก)",{s:13,c:"tm"})+H.rv(0,H.t(C1[0],C1[1]-46,"H",{s:18,w:700,c:"tb"})+H.chg(C2[0]+24,C2[1]-24,"+",{c:"b"})+H.t(470,190,"2° carbocation ✓",{s:16,w:700,c:"tg"}));
const r2=base()+H.bond(C1[0],C1[1],C2[0],C2[1],1,{t1:16,t2:16})+H.t(C1[0],C1[1]-46,"H",{s:18,w:700,c:"tb"})+H.atom(...C1,"C",{s:20})+H.hit("c2",`<circle cx="${C2[0]}" cy="${C2[1]}" r="20" class="abg" style="stroke:var(--line);stroke-width:1.5"/>`)+H.t(...C2,"C",{s:20,w:700})+H.chg(C2[0]+24,C2[1]-24,"+",{c:"b"})+H.hit("c3",`<circle cx="${C3[0]+18}" cy="${C3[1]-6}" r="24" class="hz"/>`)
 +H.rv(1,H.t(C2[0],C2[1]-50,"Br",{s:19,w:700,c:"te"})+H.t(470,190,"2-bromopropane",{s:18,w:700,c:"ta"}));
const eq=(a,b)=>H.t(300,90,a,{s:20,w:700})+H.t(300,135,"↓",{s:18,c:"tm"})+H.t(300,175,b,{s:16,c:"tm"});
R("add",{t:"tap",title:"ลาก H⁺ ไปเกาะ C ให้ถูก (Markovnikov)",vb:"0 0 600 260",rounds:[
 {q:"propene + HBr · ลาก <b>H⁺</b> ไปเกาะ C ไหน?",tok:"H⁺",tapOk:true,svg:r1,ok:"c1",win:"H⁺ ไป C ที่<b>มี H มากกว่า</b> → ได้ <b>2° carbocation</b> ที่เสถียรกว่า",why:{c2:"ถ้า H⁺ ไป C2 จะได้ C⁺ แบบ <b>1°</b> ที่ไม่เสถียร"}},
 {q:"ลาก <b>Br⁻</b> ไปจับ C⁺",tok:"Br⁻",tapOk:true,svg:r2,ok:"c2",win:"Br⁻ จับ C⁺ → <b>2-bromopropane</b> (Markovnikov product)",no:"Br⁻ ต้องไปหาประจุบวก"},
 {q:"propene + H₂O (H₂SO₄) ได้อะไรเป็นหลัก?",svg:eq("CH₂=CH–CH₃  +  H₂O","H₂SO₄"),opts:[["a","1-propanol"],["b","2-propanol"]],ok:"b",win:"hydration ตาม <b>Markovnikov</b> · OH ไป C2"},
 {q:"2-butene + Br₂ ได้อะไร?",svg:eq("CH₃CH=CHCH₃  +  Br₂",""),opts:[["a","2,3-dibromobutane"],["b","1,2-dibromobutane"],["c","2-bromobutane"]],ok:"a",win:"X₂ เติมคร่อมพันธะคู่ → <b>1,2-dihalide</b> บน C ที่เคยเป็น C=C"},
 {q:"alkene + H₂ ต้องใช้อะไรช่วย?",svg:eq("alkene  +  H₂","?"),opts:[["a","Pt, Pd หรือ Ni"],["b","แสง hν"],["c","H₂SO₄"]],ok:"a",win:"hydrogenation ใช้ <b>Pt, Pd, Ni</b> เป็น catalyst → alkane"}]});})();

/* 5 ox — peroxide effect & KMnO4 */
(()=>{const T=[["HBr","H⁺ เข้าก่อน → C⁺ 2°","2-bromopropane","Markovnikov","Br",1],["HBr + ROOR","Br• เข้าก่อน → radical 2°","1-bromopropane","anti-Markovnikov","Br",0],["KMnO₄ เย็น","OH 2 หมู่เติมด้านเดียวกัน (syn)","propane-1,2-diol","1,2-diol · สีม่วงจางหาย","OH",2]];
R("ox",{t:"slide",title:"propene + reagent ต่างกัน → product ต่างกัน",vb:"0 0 600 300",ticks:T.map(x=>x[0]),
 render:i=>{const [rg,mech,pd,tag,X,pos]=T[i];let s=H.t(300,22,"CH₂=CH–CH₃  +  "+rg,{s:19,w:700});
  s+=H.t(300,52,mech,{s:15,c:"tb"});const p=[[200,190],[290,150],[380,190]];s+=H.path(p);
  const put=k=>{const [x,y]=p[k];if(k===0){s+=H.bond(x,y,x-48,y,1,{t2:16})+H.t(x-70,y,X,{s:19,w:700,c:i===2?"tb":"te"});return}s+=H.bond(x,y,x,y-48,1,{t2:14})+H.t(x,y-58,X,{s:19,w:700,c:i===2?"tb":"te"})};
  if(pos===2){put(0);put(1)}else put(pos);
  s+=H.t(300,264,pd,{s:20,w:700,c:"ta"})+H.t(300,289,tag,{s:14,c:"tm"});
  if(i===2)s+=`<rect x="490" y="120" width="40" height="58" rx="8" fill="#ece1f2" stroke="#9b7bb5"/>`;
  return s},
 cap:i=>["ไม่มี peroxide: H⁺ เข้าก่อน → <b>Markovnikov</b> · Br ไป C ที่มี H น้อยกว่า","มี <b>peroxide (ROOR)</b>: กลไกเปลี่ยนเป็น radical · Br• เข้า C ปลายก่อน → <b>anti-Markovnikov</b> · ใช้ได้กับ <b>HBr เท่านั้น</b> (ไม่เกิดกับ HCl, HI)","<b>KMnO₄ เย็น หรือ OsO₄</b> → 1,2-diol แบบ syn · สีม่วงของ KMnO₄ จางหาย = ใช้<b>ทดสอบพันธะคู่</b>"][i]});})();
})();
