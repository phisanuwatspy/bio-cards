/* ANX · บท 04 Alkanes */
(function(){const H=ANX.H,R=(id,sp)=>ANX.reg("s04",id,sp);
const NM=["methane","ethane","propane","butane","pentane","hexane","heptane","octane","nonane","decane"];
const sub=n=>String(n).split("").map(d=>"₀₁₂₃₄₅₆₇₈₉"[d]).join("");

/* 1 st — grow the chain */
R("st",{t:"slide",title:"เลื่อนเพิ่มจำนวน C ดูโซ่ zig-zag และสูตร CₙH₂ₙ₊₂",vb:"0 0 620 300",min:1,max:8,val:4,lab:"จำนวน C",fmt:v=>v+" C",
 render:n=>{let s="";if(n===1){s+=H.atom(310,120,"C",{s:24})+[[0,-1],[1,0],[0,1],[-1,0]].map(([x,y])=>H.bond(310,120,310+x*60,120+y*60,1,{t1:16,t2:12})+H.atom(310+x*60,120+y*60,"H",{s:16})).join("");}
  else{const dx=Math.min(70,460/(n-1)),p=H.zig(310-dx*(n-1)/2,140,n,dx,40);s+=H.path(p)+p.map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="7" fill="var(--xa)"/>`).join("");
   s+=H.t((p[0][0]+p[1][0])/2-14,(p[0][1]+p[1][1])/2-14,"1.54 Å",{s:13,c:"tm"});}
  s+=H.t(310,228,NM[n-1],{s:26,w:700,c:"ta"})+H.t(310,266,`C${sub(n)}H${sub(2*n+2)}`,{s:22,w:700});
  return s},
 cap:n=>`<b>${NM[n-1]}</b> · C ทุกตัวเป็น <b>sp³ 109.5°</b> → โซ่เป็น zig-zag · มีแต่พันธะ σ (C–C 1.54 Å · C–H 1.10 Å)`});

/* 2 iso — C4H10 & C5H12 */
(()=>{let s="";const sk=(x,y,pts,br)=>H.path(pts.map(([a,b])=>[x+a,y+b]))+(br||[]).map(([a,b,c,d])=>H.bond(x+a,y+b,x+c,y+d)).join("");
s+=H.at(0,H.t(70,22,"C₄H₁₀",{s:17,w:700,c:"ta"})+sk(60,85,[[0,0],[34,-20],[68,0],[102,-20]])+H.t(111,115,"butane",{s:14})+sk(280,85,[[0,0],[34,-20],[68,0]],[[34,-20,34,-58]])+H.t(314,115,"2-methylpropane",{s:14}),1);
s+=H.t(70,152,"C₅H₁₂",{s:17,w:700,c:"ta"});
s+=H.at(1,sk(40,215,[[0,0],[34,-20],[68,0],[102,-20],[136,0]])+H.t(108,252,"pentane",{s:14}));
s+=H.at(2,sk(255,215,[[0,0],[34,-20],[68,0],[102,-20]],[[34,-20,34,-58]])+H.t(306,252,"2-methylbutane",{s:14}));
s+=H.at(3,sk(520,200,[[-36,0],[36,0]],[[0,-36,0,36]])+`<circle cx="520" cy="200" r="4" fill="var(--ink)"/>`+H.t(520,252,"2,2-dimethylpropane",{s:14})+H.t(520,60,"สูตรเดียวกัน",{s:15,c:"tb",w:700})+H.t(520,86,"ต่อกันต่างลำดับ",{s:15,c:"tb",w:700})+H.t(520,112,"= skeleton isomer",{s:14,c:"tb"}));
R("iso",{t:"step",title:"สูตรเดียวกัน แต่ต่อ C ได้หลายแบบ",vb:"0 0 620 290",svg:s,steps:[
 "<b>C₄H₁₀</b> มี 2 isomer: <b>butane</b> (โซ่ตรง) และ <b>2-methylpropane</b> (มีกิ่ง)",
 "<b>C₅H₁₂</b> แบบที่ 1: <b>pentane</b> โซ่ตรง 5 C",
 "แบบที่ 2: โซ่หลัก 4 C + methyl 1 กิ่ง",
 "แบบที่ 3: C ตรงกลางต่อ C อื่นครบ 4 ตัว (C 4°) · <b>C₅H₁₂ มี 3 isomer</b>"]});})();

/* 3 conf — butane Newman rotation */
(()=>{const E=t=>{const r=t*Math.PI/180;return 3*(1+Math.cos(3*r))/2+1.2*(1+Math.cos(r))/2};const Emax=E(0);
const name=t=>{t=((t%360)+360)%360;const near=(a)=>Math.abs(((t-a+540)%360)-180)<=8;return near(0)?["fully eclipsed","te"]:near(180)?["anti","tg"]:(near(60)||near(300))?["gauche","tb"]:(near(120)||near(240))?["eclipsed","te"]:["กำลังหมุน…","tm"]};
R("conf",{t:"slide",title:"หมุนพันธะ C2–C3 ของ butane (Newman projection)",vb:"0 0 620 300",min:0,max:360,step:5,val:180,lab:"มุมหมุน",fmt:v=>v+"°",
 render:t=>{const cx=150,cy=150,rr=40,L=74;let s=`<circle cx="${cx}" cy="${cy}" r="${rr}" fill="var(--surface,#fff)" class="bk"/>`;
  const back=[0,120,240].map(a=>a+t+12);back.forEach((a,k)=>{const r=(270+a)*Math.PI/180,x0=cx+Math.cos(r)*rr,y0=cy-Math.sin(r)*rr,x=cx+Math.cos(r)*L,y=cy-Math.sin(r)*L;s+=`<line x1="${x0}" y1="${y0}" x2="${x}" y2="${y}" class="${k?"bm":"bb"}" style="stroke-dasharray:none;opacity:${k?.8:1}"/>`+(k?H.t(x+Math.cos(r)*30,y-Math.sin(r)*30,"H",{s:15,c:"tm"}):H.t(x+Math.cos(r)*40,y-Math.sin(r)*40,"CH₃",{s:15,w:700,c:"tb"}))});
  [0,120,240].forEach((a,k)=>{const r=(270+a)*Math.PI/180,x=cx+Math.cos(r)*L,y=cy-Math.sin(r)*L;s+=H.line(cx,cy,x,y,{c:k?"bk":"ba"})+(k?H.t(x+Math.cos(r)*12,y-Math.sin(r)*12,"H",{s:15}):H.t(x+Math.cos(r)*20,y-Math.sin(r)*20,"CH₃",{s:15,w:700,c:"ta"}))});
  s+=`<circle cx="${cx}" cy="${cy}" r="4" fill="var(--ink)"/>`;
  const X0=330,X1=590,Y0=230,Y1=70;let d="";for(let a=0;a<=360;a+=5){const x=X0+(X1-X0)*a/360,y=Y0-(Y0-Y1)*E(a)/Emax;d+=(a?"L":"M")+x.toFixed(1)+" "+y.toFixed(1)}
  s+=`<path d="${d}" class="bk" style="stroke-width:2"/>`+H.line(X0,Y0,X1,Y0,{c:"bm"});
  const tx=X0+(X1-X0)*(((t%360)+360)%360)/360,ty=Y0-(Y0-Y1)*E(t)/Emax;s+=`<circle cx="${tx}" cy="${ty}" r="8" fill="var(--xa)"/>`;
  s+=H.t(460,262,"มุมระหว่าง CH₃ สองตัว",{s:13,c:"tm"})+H.t(325,60,"พลังงาน",{s:13,c:"tm",a:"start"});
  const [nm,c]=name(t);s+=H.t(150,14,nm,{s:20,w:700,c});return s},
 cap:t=>{const [nm]=name(t);return `<b>${nm}</b> · ลำดับความเสถียร <b>anti > gauche > eclipsed > fully eclipsed</b> · eclipsed คือพันธะทับกัน ผลักกันมาก (กราฟพลังงานเป็นแบบเชิงคุณภาพ)`}});})();

/* 4 phy — physical state by chain length */
R("phy",{t:"slide",title:"เลื่อนจำนวน C ดูสถานะและแนวโน้มจุดเดือด",vb:"0 0 620 280",min:1,max:24,val:3,lab:"จำนวน C",fmt:v=>"C"+v,
 render:n=>{const st=n<=4?["ก๊าซ","gas"]:n<=17?["ของเหลว","liq"]:["ของแข็ง (paraffin wax)","sol"];let s="";
  const X0=60,X1=560,bw=(X1-X0)/24;for(let i=1;i<=24;i++){const h=20+i*6;s+=`<rect x="${X0+(i-1)*bw+2}" y="${200-h}" width="${bw-4}" height="${h}" rx="3" fill="${i===n?"var(--xa)":i<=4?"#c9d6ec":i<=17?"#bfe0d6":"#e6d3b8"}"/>`}
  s+=H.t(X0+2*bw,222,"C1–C4",{s:13,c:"tm"})+H.t(X0+10.5*bw,222,"C5–C17",{s:13,c:"tm"})+H.t(X0+21*bw,222,"≥ C18",{s:13,c:"tm"});
  s+=H.t(310,30,`C${n} · ${st[0]}`,{s:22,w:700,c:"ta"})+H.t(310,256,"แท่ง = แนวโน้ม bp · มวลโมเลกุล ↑ → van der Waals ↑ → bp ↑",{s:14,c:"tm"});
  return s},
 cap:n=>`${n<=4?"<b>C1–C4 เป็นก๊าซ</b>":n<=17?"<b>C5–C17 เป็นของเหลว</b>":"<b>โซ่ยาวกว่า C17 เป็นของแข็ง</b> (paraffin wax)"} · ไม่ละลายน้ำ · เบากว่าน้ำ จึง<b>ลอยชั้นบน</b> · ที่มวลเท่ากัน โซ่ตรง bp สูงกว่าโซ่กิ่ง`});

/* 5 rx — radical chain */
(()=>{const rows=[["Cl–Cl  →  2 Cl•","initiation","te"],["Cl•  +  H–CH₃  →  H–Cl  +  •CH₃","propagation 1","tb"],["•CH₃  +  Cl–Cl  →  CH₃–Cl  +  Cl•","propagation 2","tb"],["Cl•  +  •CH₃  →  CH₃Cl  ·  Cl•  +  Cl•  →  Cl₂","termination","tg"]];
let s=H.t(300,28,"CH₄  +  Cl₂  —(hν)→  CH₃Cl  +  HCl",{s:19,w:700});
rows.forEach(([e,l,c],i)=>{const y=82+i*52;s+=H.at(i+1,`<rect x="20" y="${y-20}" width="560" height="40" rx="10" class="bx"/>`+H.t(36,y,l,{s:14,w:700,c,a:"start"})+H.t(345,y,e,{s:16,w:700}))});
s+=H.at(3,H.arrow(588,186,588,140,-26,{c:"ak"}),4);
R("rx",{t:"step",title:"Halogenation ของ alkane เป็น radical chain",vb:"0 0 600 300",svg:s,steps:[
 "alkane ไม่ทำปฏิกิริยากับกรด เบส · ต้องใช้<b>แสง ความร้อน หรือ peroxide</b>",
 "<b>initiation</b>: แสงตัด Cl–Cl แบบ homolytic → Cl• 2 ตัว",
 "<b>propagation 1</b>: Cl• ดึง H จาก CH₄ → HCl + •CH₃",
 "<b>propagation 2</b>: •CH₃ ดึง Cl จาก Cl₂ → CH₃Cl + <b>Cl• ตัวใหม่</b> → วนกลับไปขั้น 1 (chain)",
 "<b>termination</b>: radical 2 ตัวจับคู่กัน → ห่วงโซ่หยุด · ถ้าเกิดได้หลายตำแหน่ง major product มาจาก <b>radical 3° > 2° > 1°</b> · Br₂ เลือกตำแหน่งมากกว่า Cl₂"]});})();
})();
