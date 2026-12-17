/* ▶ Animations in Explore · A&P Final 2 · บท 28–29 (helpers from anim-f2-1.js → ANS.H) */
window.ANS=window.ANS||{};
(function(){
const {T,P,B,AR,ION,LAB,SAY}=ANS.H;
const Y="#FFD36A",OR="#F2A541",GR="#5FD39A",BL="#7FB8FF",PK="#F27D7D",PU="#B79CF2",MU="#9FB4D3",RED="#E0566B",BONE="#E9D8B4";
const N=(id,cx,cy,w,l,o)=>{o=o||{};return B(id,cx-w/2,cy-13,w,26,l,o);};

/* twitch → tetanus model (shared by steps + ลองเอง) */
const TW=(f,dur)=>{const iv=1000/f,st=[];for(let t=0;t<=dur;t+=iv)st.push(t);const g=x=>x>0?(x/40)*Math.exp(1-x/40):0,k=2.6*(1-Math.exp(-1/2.2));
  let d="";for(let t=0;t<=600;t+=4){let S=0;st.forEach(s=>S+=g(t-s));const v=2.6*(1-Math.exp(-S/2.2))/k;d+=(t?" L":"M")+(50+t*400/600).toFixed(1)+" "+(240-v*70).toFixed(1);}
  return {d,st:st.map(s=>50+s*400/600)};};

/* ================= c28 Muscle ================= */
ANS.c28=[
{tp:"ty",t:"ซูมดูกล้ามเนื้อ 3 ชนิด",
 svg:`${T(85,30,"Skeletal",{fs:13.5,fw:700,c:PK})}${T(240,30,"Cardiac",{fs:13.5,fw:700,c:OR})}${T(395,30,"Smooth",{fs:13.5,fw:700,c:GR})}
 <g id="h1s"><rect x="28" y="70" width="114" height="60" rx="16" fill="#7A2B3A"/>${Array.from({length:13},(_,i)=>`<line x1="${36+i*8.5}" y1="72" x2="${36+i*8.5}" y2="128" stroke="#E7A3AE" stroke-width="2"/>`).join("")}${[[48,76],[92,76],[70,124],[120,124]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="7" ry="3.5" fill="#1B0B10"/>`).join("")}</g>
 <g id="h1c" style="opacity:0"><path d="M176 92 H220 L236 74 H262 L250 92 H304 V118 H254 L268 138 H244 L228 118 H176 Z" fill="#7A4A1E"/>${Array.from({length:14},(_,i)=>`<line x1="${182+i*9}" y1="94" x2="${182+i*9}" y2="116" stroke="#E8C08A" stroke-width="2"/>`).join("")}<rect x="238" y="90" width="5" height="30" fill="${Y}"/><ellipse cx="208" cy="105" rx="7" ry="4" fill="#1B0B10"/><ellipse cx="278" cy="105" rx="7" ry="4" fill="#1B0B10"/></g>
 <g id="h1m" style="opacity:0"><path d="M330 100 Q395 70 460 100 Q395 130 330 100 Z" fill="#1F5A45"/><ellipse cx="395" cy="100" rx="11" ry="4.5" fill="#0A2018"/></g>
 ${T(85,160,"มีลาย",{fs:12,c:"#BFD3EE",id:"h1a1",h:1})}${T(85,180,"nucleus หลายอัน ที่ขอบ",{fs:12,c:"#BFD3EE",id:"h1a2",h:1})}${T(85,200,"แขน ขา ลำตัว",{fs:12,c:MU,id:"h1a3",h:1})}
 ${T(240,160,"มีลาย · แตกแขนง",{fs:12,c:"#BFD3EE",id:"h1b1",h:1})}${T(240,180,"intercalated disc",{fs:12,c:Y,id:"h1b2",h:1})}${T(240,200,"nucleus เดี่ยว กลางเซลล์",{fs:12,c:MU,id:"h1b3",h:1})}
 ${T(395,160,"ไม่มีลาย · กระสวย",{fs:12,c:"#BFD3EE",id:"h1c1",h:1})}${T(395,180,"nucleus เดี่ยว กลางเซลล์",{fs:12,c:"#BFD3EE",id:"h1c2",h:1})}${T(395,200,"ผนังอวัยวะภายใน",{fs:12,c:MU,id:"h1c3",h:1})}
 ${["Excitability","Contractility","Extensibility","Elasticity"].map((n,i)=>B("h1p"+i,14+i*116,238,104,28,n,{h:1,s:Y,fs:11.5})).join("")}`,
 steps:[
 {c:"<b>Skeletal</b>: เซลล์ทรงกระบอก มีลาย nucleus หลายอันอยู่ที่ขอบ · อยู่ที่แขน ขา ลำตัว",run:A=>{A.on("#h1a1").on("#h1a2").on("#h1a3");}},
 {c:"<b>Cardiac</b>: มีลาย แตกแขนง (bifurcate) ต่อกันด้วย <b>intercalated disc</b> · nucleus เดี่ยวกลางเซลล์",run:A=>{A.on("#h1c",700).on("#h1b1").on("#h1b2").on("#h1b3");}},
 {c:"<b>Smooth</b>: รูปกระสวย ไม่มีลาย nucleus เดี่ยวกลางเซลล์ · อยู่ในผนังอวัยวะภายใน",run:A=>{A.on("#h1m",700).on("#h1c1").on("#h1c2").on("#h1c3");}},
 {c:"ทั้ง 3 ชนิดมีคุณสมบัติร่วม 4 อย่าง: <b>Excitability · Contractility · Extensibility · Elasticity</b>",run:A=>{[0,1,2,3].forEach(i=>A.later(i*250,A=>A.on("#h1p"+i)));A.later(1100,A=>{A.sc("#h1s",.86,1,85,100,600).sc("#h1c",.9,1,240,105,600).sc("#h1m",.86,1,395,100,600);});}}]},

{tp:"ana",t:"Sarcomere หดตัว: band ไหนสั้นลง",
 svg:`${["Muscle","Fascicle","Fiber","Myofibril","Myofilament"].map((n,i)=>B("s2h"+i,10+i*93,14,86,26,n,{h:1,s:PU,fs:11.5})).join("")}
 <g id="s2sar" style="opacity:0">
  <rect id="s2thk" x="160" y="146" width="160" height="12" rx="5" fill="${PU}"/>${Array.from({length:9},(_,i)=>`<line x1="${172+i*17}" y1="146" x2="${168+i*17}" y2="138" stroke="${PU}" stroke-width="2.5"/><line x1="${172+i*17}" y1="158" x2="${168+i*17}" y2="166" stroke="${PU}" stroke-width="2.5"/>`).join("")}
  <line id="s2tl1" x1="60" y1="134" x2="180" y2="134" stroke="${BL}" stroke-width="4"/><line id="s2tl2" x1="60" y1="170" x2="180" y2="170" stroke="${BL}" stroke-width="4"/>
  <line id="s2tr1" x1="300" y1="134" x2="420" y2="134" stroke="${BL}" stroke-width="4"/><line id="s2tr2" x1="300" y1="170" x2="420" y2="170" stroke="${BL}" stroke-width="4"/>
  <line id="s2zl" x1="60" y1="120" x2="60" y2="184" stroke="${Y}" stroke-width="4"/><line id="s2zr" x1="420" y1="120" x2="420" y2="184" stroke="${Y}" stroke-width="4"/>
  <line x1="240" y1="140" x2="240" y2="164" stroke="#E8EEF7" stroke-width="2"/></g>
 <g id="s2br" style="opacity:0">
  ${T(60,113,"Z",{id:"s2zlt",fs:12.5,fw:700,c:Y})}${T(420,113,"Z",{id:"s2zrt",fs:12.5,fw:700,c:Y})}${T(240,113,"M",{fs:12.5,fw:700})}
  <path id="s2hb" d="M180 96 H300" stroke="${GR}" stroke-width="2.5"/>${T(240,88,"H-zone",{id:"s2ht",fs:12,c:GR})}
  <path d="M160 206 H320" stroke="${PU}" stroke-width="2.5"/>${T(240,224,"A-band",{fs:12,c:PU})}
  <path id="s2il" d="M60 206 H160" stroke="${BL}" stroke-width="2.5"/><path id="s2ir" d="M320 206 H420" stroke="${BL}" stroke-width="2.5"/>${T(110,224,"I",{id:"s2ilt",fs:12,fw:700,c:BL})}${T(370,224,"I",{id:"s2irt",fs:12,fw:700,c:BL})}</g>
 ${T(240,262,"",{id:"s2m",fs:13,fw:700,c:Y})}${T(240,284,"",{id:"s2m2",fs:12,c:"#BFD3EE"})}`,
 steps:[
 {c:"กล้ามเนื้อซ้อนชั้น: <b>Muscle</b> (epimysium) → <b>Fascicle</b> (perimysium) → <b>Fiber</b> (endomysium) → <b>Myofibril</b> → <b>Myofilament</b>",run:A=>{[0,1,2,3,4].forEach(i=>A.later(i*260,A=>A.on("#s2h"+i)));}},
 {c:"หน่วยหดตัวที่เล็กที่สุด = <b>sarcomere</b> (Z ถึง Z ~2 µm): thin filament (<b>actin</b> สีฟ้า) ยึดที่ Z-line · thick filament (<b>myosin</b> สีม่วง) อยู่ตรงกลาง",run:A=>{A.on("#s2sar",800).txt("#s2m","Sarcomere = Z → Z").txt("#s2m2","actin ยึด Z-line · myosin อยู่กลาง");}},
 {c:"<b>A-band</b> = ความยาว thick ทั้งหมด · <b>I-band</b> = thin ที่ไม่ซ้อน thick · <b>H-zone</b> = thick ที่ไม่ซ้อน thin · <b>M-line</b> = เส้นกลาง",run:A=>{A.on("#s2br",700).txt("#s2m","A · I · H · M · Z").txt("#s2m2","");}},
 {c:"ลองเอง: ลากแถบด้านล่างให้กล้ามเนื้อหด ดูว่า band ไหนสั้นลง และ band ไหนคงที่",run:A=>{A.on("#s2br");}}],
 ctl:{k:"range",l:"การหดตัว (คลาย ← → หดเต็มที่)",min:0,max:100,v:0,go:3,
  set:(svg,v,live,cur)=>{const c=v/100,zl=60+60*c,zr=420-60*c,S=(id,a,b)=>{const e=svg.querySelector(id);e.setAttribute("x1",a);e.setAttribute("x2",b);};
   S("#s2tl1",zl,zl+120);S("#s2tl2",zl,zl+120);S("#s2tr1",zr-120,zr);S("#s2tr2",zr-120,zr);S("#s2zl",zl,zl);S("#s2zr",zr,zr);
   svg.querySelector("#s2zlt").setAttribute("x",zl);svg.querySelector("#s2zrt").setAttribute("x",zr);
   const h0=zl+120,h1=zr-120,hw=h1-h0;svg.querySelector("#s2hb").setAttribute("d",`M${h0} 96 H${h1}`);svg.querySelector("#s2hb").style.opacity=hw>6?1:0;svg.querySelector("#s2ht").style.opacity=hw>6?1:0;
   svg.querySelector("#s2il").setAttribute("d",`M${zl} 206 H160`);svg.querySelector("#s2ir").setAttribute("d",`M320 206 H${zr}`);svg.querySelector("#s2ilt").setAttribute("x",(zl+160)/2);svg.querySelector("#s2irt").setAttribute("x",(320+zr)/2);
   if(cur!==3)return "ไปถึงขั้นสุดท้ายก่อน แล้วลากแถบ";
   const sl=Math.round((zr-zl)/360*100);svg.querySelector("#s2m").textContent=`ความยาว sarcomere ${sl}%`;svg.querySelector("#s2m2").textContent=hw>6?"H-zone และ I-band สั้นลง":"H-zone หายไป · thin ชนกันกลาง";
   return `Sarcomere <b>${sl}%</b> · A-band <b>คงที่</b> · I-band ${Math.round((160-zl)/100*100)}% · H-zone ${Math.max(0,Math.round(hw/120*100))}% → filament <b>ไม่ได้หดสั้น</b> แต่ <b>เลื่อนเข้าหากัน</b> (sliding filament)`;}}},

{tp:"str",t:"สัญญาณวิ่งจากเส้นประสาทถึง SR",
 svg:`<path d="M20 26 Q80 30 116 76" stroke="#E8EEF7" stroke-width="5" fill="none"/><circle id="i3nmj" cx="124" cy="86" r="12" fill="#E8EEF7"/>${T(40,20,"motor neuron",{fs:11.5,c:MU,a:"start"})}
 <line x1="20" y1="100" x2="460" y2="100" stroke="${PK}" stroke-width="4"/>${T(458,92,"sarcolemma",{fs:11.5,c:PK,a:"end"})}
 <path d="M244 100 V250 M256 100 V250" stroke="${PK}" stroke-width="3" fill="none"/>
 <rect x="212" y="140" width="28" height="92" rx="12" fill="#1E3A63" stroke="${BL}" stroke-width="2"/><rect x="260" y="140" width="28" height="92" rx="12" fill="#1E3A63" stroke="${BL}" stroke-width="2"/>
 <g id="i3ca">${[[226,156],[226,186],[226,214],[274,156],[274,186],[274,214]].map(([x,y])=>ION(x,y,"Ca",GR,{r:8,fs:7})).join("")}</g>
 <g id="i3dhp" style="opacity:0"><rect x="244" y="160" width="7" height="14" fill="${Y}"/><rect x="249" y="196" width="7" height="14" fill="${Y}"/></g>
 <g id="i3ryr"><rect id="i3r1" x="237" y="160" width="6" height="14" fill="#5B6577"/><rect id="i3r2" x="257" y="196" width="6" height="14" fill="#5B6577"/></g>
 ${P("i3ax","M20 26 Q80 30 118 78")}${P("i3s1","M124 100 H22")}${P("i3s2","M124 100 H250 V250")}${P("i3s3","M250 100 H458")}
 ${P("i3c1","M226 186 Q180 200 150 240")}${P("i3c2","M274 186 Q300 210 306 248")}${P("i3b1","M150 240 Q180 200 226 186")}${P("i3b2","M306 248 Q300 210 274 186")}
 ${[["T-tubule",PK],["DHP receptor",Y],["Terminal cisternae",BL],["Ryanodine receptor","#E8EEF7"],["SERCA ปั๊มกลับ",GR]].map(([n,c],i)=>`<g id="i3k${i}" style="opacity:0"><circle cx="326" cy="${138+i*28}" r="6" fill="${c}"/>${T(338,142+i*28,n,{fs:11.5,a:"start"})}</g>`).join("")}`,
 steps:[
 {c:"AP วิ่งมาตาม <b>motor neuron</b> ถึง <b>NMJ</b> แล้วเกิด AP บนกล้ามเนื้อ",run:A=>{A.flow("i3ax",{n:3,col:Y,r:6,ms:1300,loop:true}).pulse("#i3nmj");}},
 {c:"AP กระจายไปตาม sarcolemma และดิ่งลึกลงไปใน <b>T-tubule</b> (sarcolemma ที่เว้าเข้า)",run:A=>{A.flow("i3s1",{n:2,col:Y,r:6,ms:1500,loop:true}).flow("i3s2",{n:3,col:Y,r:6,ms:1800,loop:true}).flow("i3s3",{n:3,col:Y,r:6,ms:1800,loop:true}).on("#i3k0");}},
 {c:"<b>Triad</b> = T-tubule + 2 <b>terminal cisternae</b> (ปลาย SR เก็บ Ca²⁺) · <b>DHP receptor</b> บนผนัง T-tubule รับรู้ศักย์ไฟฟ้า",run:A=>{A.on("#i3dhp").pulse("#i3dhp").on("#i3k1").on("#i3k2");}},
 {c:"DHP ส่งสัญญาณถึง <b>ryanodine receptor</b> (Ca²⁺ release channel) → เปิด → <b>Ca²⁺ ไหลออกจาก SR</b>",run:A=>{A.fill("#i3r1","#E8EEF7").fill("#i3r2","#E8EEF7").on("#i3k3").flow("i3c1",{n:3,col:GR,lab:"Ca",fs:7,r:8,ms:1700,loop:true}).flow("i3c2",{n:3,col:GR,lab:"Ca",fs:7,r:8,ms:1700,loop:true});}},
 {c:"เมื่อสัญญาณหยุด <b>Ca²⁺-ATPase (SERCA)</b> ใช้ ATP ปั๊ม Ca²⁺ กลับเข้า SR → กล้ามเนื้อคลาย",run:A=>{A.fill("#i3r1","#5B6577").fill("#i3r2","#5B6577").on("#i3k4").flow("i3b1",{n:3,col:GR,lab:"Ca",fs:7,r:8,ms:1700,loop:true}).flow("i3b2",{n:3,col:GR,lab:"Ca",fs:7,r:8,ms:1700,loop:true});}}]},

{tp:"ec",t:"Cross-bridge cycle ทีละจังหวะ",
 svg:`<g id="j4act">${Array.from({length:20},(_,i)=>`<circle cx="${20+i*24}" cy="92" r="11" fill="${BL}"/>`).join("")}<g id="j4site" style="opacity:0">${[164,260,356].map(x=>`<circle cx="${x}" cy="102" r="4.5" fill="${Y}"/>`).join("")}</g></g>
 <g id="j4tm"><path d="M10 102 Q60 96 110 102 T210 102 T310 102 T410 102 T470 102" stroke="${PU}" stroke-width="5" fill="none"/>${[136,304].map(x=>`<rect x="${x}" y="94" width="18" height="16" rx="4" fill="${OR}"/>`).join("")}</g>
 ${T(470,74,"actin (thin)",{fs:11.5,c:BL,a:"end"})}
 <rect x="40" y="214" width="400" height="16" rx="7" fill="${PU}"/>${T(440,252,"myosin (thick)",{fs:11.5,c:PU,a:"end"})}
 <g id="j4T"><g id="j4R"><line x1="236" y1="214" x2="252" y2="150" stroke="${PU}" stroke-width="7" stroke-linecap="round"/><ellipse cx="258" cy="134" rx="18" ry="14" fill="#9A7FD6" stroke="#0F1E33" stroke-width="1.5"/>
  <g id="j4atp" style="opacity:0"><rect x="268" y="150" width="58" height="20" rx="10" fill="${Y}"/><text id="j4al" x="297" y="164" font-size="11" font-weight="700" fill="#0F1E33" text-anchor="middle">ATP</text></g></g></g>
 ${P("j4ca","M60 30 Q110 40 145 92")}${P("j4ca2","M380 30 Q340 40 313 92")}${P("j4pi","M300 160 Q340 180 380 200")}${P("j4cb","M145 92 Q110 40 60 20")}
 ${T(130,280,"",{id:"j4m",fs:13,fw:700,c:Y,a:"start"})}`,
 steps:[
 {c:"Ca²⁺ จับ <b>troponin-C</b> → troponin เปลี่ยนรูป ดึง <b>tropomyosin</b> เลื่อนออก → <b>myosin binding site</b> (จุดเหลือง) เปิด",run:A=>{A.flow("j4ca",{n:1,col:GR,lab:"Ca",fs:7,r:8,ms:1200,gap:.35,keep:true}).flow("j4ca2",{n:1,col:GR,lab:"Ca",fs:7,r:8,ms:1200,gap:.35,keep:true}).later(900,A=>A.to("#j4tm",0,-16,700).on("#j4site").pulse("#j4site")).txt("#j4m","1 · site เปิด");}},
 {c:"<b>ATP</b> จับหัว myosin แล้วถูกสลายเป็น <b>ADP-Pi</b> → พลังงานใช้ <b>ง้างหัว</b> myosin",run:A=>{A.on("#j4atp").later(800,A=>A.txt("#j4al","ADP-Pi").rot("#j4R",14,236,214,700)).txt("#j4m","2 · ATP → ADP-Pi · ง้างหัว");}},
 {c:"หัว myosin-ADP-Pi จับ actin = <b>cross-bridge</b>",run:A=>{A.to("#j4T",0,-10,700).txt("#j4m","3 · จับ actin (cross-bridge)");}},
 {c:"ปล่อย ADP-Pi → <b>power stroke</b>: หัวสะบัด ดึง actin เลื่อนเข้ากลาง sarcomere",run:A=>{A.off("#j4atp").flow("j4pi",{n:2,col:Y,lab:"Pi",r:9,ms:1000}).rot("#j4R",-16,236,214,700).to("#j4act",-24,0,700).txt("#j4m","4 · Power stroke");}},
 {c:"<b>ATP ใหม่</b> จับ → myosin <b>หลุด</b>จาก actin แล้ววนรอบใหม่ (ไม่มี ATP = ค้างจับแน่น)",run:A=>{A.txt("#j4al","ATP").on("#j4atp").to("#j4T",0,0,600).rot("#j4R",0,236,214,600).txt("#j4m","5 · ATP ใหม่ → หลุด");}},
 {c:"คลายตัว: Ca²⁺-ATPase ปั๊ม Ca²⁺ กลับ SR → Tn-C ปล่อย Ca²⁺ → <b>tropomyosin ปิด site</b> อีกครั้ง",run:A=>{A.flow("j4cb",{n:2,col:GR,lab:"Ca",fs:7,r:8,ms:1200}).to("#j4tm",0,0,700).off("#j4site").txt("#j4m","6 · Relaxation");}}]},

{tp:"mech",t:"Twitch → Summation → Tetanus",
 svg:`<line x1="50" y1="240" x2="452" y2="240" stroke="${MU}" stroke-width="2"/><line x1="50" y1="40" x2="50" y2="240" stroke="${MU}" stroke-width="2"/>${T(56,34,"Tension",{fs:11.5,c:MU,a:"start"})}${T(450,258,"เวลา",{fs:11.5,c:MU,a:"end"})}
 <g id="k5ph" style="opacity:0"><rect x="50" y="44" width="7" height="196" fill="#2A3F60"/><rect x="57" y="44" width="27" height="196" fill="#1E4D3A" opacity=".6"/><rect x="84" y="44" width="110" height="196" fill="#1E3A63" opacity=".6"/>
  ${T(58,62,"latent",{fs:11,c:MU,a:"start"})}${T(70,82,"contraction",{fs:11,c:GR,a:"start"})}${T(140,104,"relaxation",{fs:11,c:BL})}</g>
 ${(()=>{const L=[[1,0],[11,0],[25,420],[55,420]];return L.map(([f,d],i)=>{const t=TW(f,d);return `<path id="k5p${i}" d="${t.d}" stroke="${[Y,OR,PK,RED][i]}" stroke-width="3" fill="none" style="opacity:0"/><g id="k5s${i}" style="opacity:0">${t.st.map(x=>`<line x1="${x}" y1="244" x2="${x}" y2="252" stroke="${[Y,OR,PK,RED][i]}" stroke-width="2"/>`).join("")}</g>`;}).join("");})()}
 <path id="k5dyn" d="" stroke="${Y}" stroke-width="3" fill="none"/><g id="k5dst"></g>
 ${T(450,30,"",{id:"k5m",fs:13,fw:700,c:Y,a:"end"})}`,
 steps:[
 {c:"กระตุ้น 1 ครั้ง → <b>single twitch</b>: latent period (excitation + EC coupling) → contraction → relaxation",run:A=>{A.on("#k5ph",500).draw("#k5p0",1400).on("#k5s0").txt("#k5m","Single twitch");}},
 {c:"กระตุ้นซ้ำก่อนคลายจบ → แรงซ้อนกันสูงขึ้น = <b>summation</b>",run:A=>{A.off("#k5ph").off("#k5p0").off("#k5s0").draw("#k5p1",1600).on("#k5s1").txt("#k5m","Summation");}},
 {c:"ถี่ขึ้นอีก → หดสลับคลายไม่สมบูรณ์ เป็นคลื่นหยัก = <b>incomplete tetanus</b>",run:A=>{A.off("#k5p1").off("#k5s1").draw("#k5p2",1800).on("#k5s2").txt("#k5m","Incomplete tetanus");}},
 {c:"ถี่มากจนไม่มีช่วงคลาย → แรงสูงสุดคงที่ = <b>complete tetanus</b> (ถ้ากระตุ้นนานจะเกิด fatigue แรงตก)",run:A=>{A.off("#k5p2").off("#k5s2").draw("#k5p3",1800).on("#k5s3").txt("#k5m","Complete tetanus");}},
 {c:"ลองเอง: ลากแถบปรับความถี่การกระตุ้น (ครั้ง/วินาที) ดูกราฟเปลี่ยน",run:A=>{A.off("#k5p3").off("#k5s3").txt("#k5m","");}}],
 ctl:{k:"range",l:"ความถี่การกระตุ้น (ครั้ง/วินาที)",min:1,max:60,v:8,go:4,
  set:(svg,v,live,cur)=>{const p=svg.querySelector("#k5dyn"),g=svg.querySelector("#k5dst");if(cur!==4){p.setAttribute("d","");g.innerHTML="";return "ไปถึงขั้นสุดท้ายก่อน แล้วลากแถบ";}
   const t=TW(v,420);p.setAttribute("d",t.d);g.innerHTML=t.st.map(x=>`<line x1="${x}" y1="244" x2="${x}" y2="252" stroke="${Y}" stroke-width="2"/>`).join("");
   const nm=v<=4?"Single twitch แยกกัน":v<=13?"Summation":v<=32?"Incomplete tetanus":"Complete tetanus";svg.querySelector("#k5m").textContent=nm;
   return `<b>${v} ครั้ง/วินาที</b> → ${nm} · ยิ่งถี่ แรงยิ่งรวมกันสูงขึ้นจนคงที่ <span style="color:#5B6577">(ตัวเลขเกณฑ์ในกราฟเป็นค่าประมาณเพื่อดูรูปแบบ)</span>`;}}},

{tp:"met",t:"ATP มาจากไหน ใช้ไปที่ไหน",
 svg:`${[["Creatine phosphate",40,PU],["Glycolysis",185,OR],["Aerobic",330,GR]].map(([n,x,c],i)=>`<g id="l6c${i}" style="opacity:.25"><rect x="${x}" y="40" width="110" height="140" rx="16" fill="#13294A" stroke="${c}" stroke-width="2.5"/>${T(x+55,30,n,{fs:12.5,fw:700,c})}<text id="l6n${i}" x="${x+55}" y="94" font-size="34" font-weight="700" fill="${c}" text-anchor="middle">0</text>${T(x+55,126,"ATP",{fs:12,c:MU})}</g>`).join("")}
 ${T(95,148,"",{id:"l6a",fs:11.5,c:"#BFD3EE"})}${T(95,168,"",{id:"l6a2",fs:11.5,c:MU})}${T(240,148,"",{id:"l6b",fs:11.5,c:"#BFD3EE"})}${T(240,168,"",{id:"l6b2",fs:11.5,c:MU})}${T(385,148,"",{id:"l6c",fs:11.5,c:"#BFD3EE"})}${T(385,168,"",{id:"l6c2",fs:11.5,c:MU})}
 ${B("l6u0",14,206,146,28,"Myosin ATPase · หด",{h:1,s:Y,fs:11.5})}${B("l6u1",167,206,146,28,"Ca²⁺-ATPase · คลาย",{h:1,s:Y,fs:11.5})}${B("l6u2",320,206,146,28,"Na⁺-K⁺-ATPase · ion",{h:1,s:Y,fs:11.5})}
 ${T(240,268,"",{id:"l6m",fs:12.5,c:Y})}`,
 steps:[
 {c:"<b>Creatine phosphate</b>: ไม่ใช้ O₂ · 1 ATP ต่อ CP · ใช้ได้ราว <b>15 วินาที</b> (แบตสำรอง)",run:A=>{A.on("#l6c0").num("#l6n0",0,1,700).txt("#l6a","ไม่ใช้ O₂ · ต่อ CP").txt("#l6a2","~15 วินาที");}},
 {c:"<b>Anaerobic glycolysis</b>: ไม่ใช้ O₂ · 2 ATP ต่อ glucose + lactic acid · ใช้ได้ <b>30–60 วินาที</b>",run:A=>{A.on("#l6c1").num("#l6n1",0,2,800).txt("#l6b","ไม่ใช้ O₂ · + lactic acid").txt("#l6b2","30–60 วินาที");}},
 {c:"<b>Aerobic respiration</b>: ใช้ O₂ · 36 ATP ต่อ glucose · ใช้ได้ <b>หลายชั่วโมง</b> (โรงไฟฟ้า)",run:A=>{A.on("#l6c2").num("#l6n2",0,36,1400).txt("#l6c","ใช้ O₂ · ต่อ glucose").txt("#l6c2","หลายชั่วโมง");}},
 {c:"ATP ถูกใช้ 3 ที่: <b>myosin ATPase</b> (หดตัว) · <b>Ca²⁺-ATPase</b> (คลายตัว) · <b>Na⁺-K⁺-ATPase</b> (ฟื้น ion หลัง AP)",run:A=>{[0,1,2].forEach(i=>A.later(i*300,A=>A.on("#l6u"+i)));}},
 {c:"หลังออกกำลัง: ใช้ O₂ เพิ่ม (อาจถึง 6 เท่าของ basal) เพื่อเติม O₂ ให้ myoglobin, เปลี่ยน lactic acid กลับเป็น glucose และเติม CP + ATP",run:A=>{A.txt("#l6m","Recovery: เติม O₂ · กำจัด lactic acid · เติม CP");}}]},

{tp:"dr",t:"NMJ ปกติ vs Myasthenia gravis",
 svg:`<path d="M110 20 H360 V88 Q360 112 330 112 H140 Q110 112 110 88 Z" fill="#2A3F60" stroke="#E8EEF7" stroke-width="2"/>${T(235,40,"nerve terminal",{fs:11.5,c:MU})}
 ${[[170,74],[215,82],[260,74],[305,82]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="13" fill="#3D2B5C" stroke="${PU}" stroke-width="2"/>${[0,1,2].map(j=>`<circle cx="${x-5+j*5}" cy="${y+(j%2?3:-2)}" r="2.6" fill="${Y}"/>`).join("")}`).join("")}
 <rect x="110" y="172" width="250" height="70" rx="8" fill="#5A2232"/>${T(235,226,"muscle · nicotinic receptor",{fs:11.5,c:"#E7A3AE"})}
 ${[150,192,235,278,320].map((x,i)=>`<g id="m7r${i}"><path d="M${x-10} 172 V160 H${x-4} V168 H${x+4} V160 H${x+10} V172 Z" fill="${BL}"/></g>`).join("")}
 <g id="m7ab" style="opacity:0">${[192,235,278].map(x=>`<path d="M${x} 152 V138 M${x} 138 L${x-7} 128 M${x} 138 L${x+7} 128" stroke="${OR}" stroke-width="3" fill="none"/>`).join("")}</g>
 <g id="m7e">${[[130,142],[342,142]].map(([x,y])=>`<path d="M${x} ${y} L${x+11} ${y-7} A12 12 0 1 0 ${x+11} ${y+7} Z" fill="${GR}"/>`).join("")}</g>
 <g id="m7x" style="opacity:0"><path d="M126 130 L150 154 M150 130 L126 154 M338 130 L362 154 M362 130 L338 154" stroke="${RED}" stroke-width="4"/></g>
 ${[150,192,235,278,320].map((x,i)=>P("m7p"+i,`M${215+(i-2)*12} 112 L${x} 158`)).join("")}${P("m7q","M200 140 L140 142")}${P("m7q2","M270 140 L340 142")}
 <rect x="408" y="120" width="30" height="130" rx="6" fill="#13294A" stroke="${MU}"/><rect id="m7m" x="410" y="122" width="26" height="126" rx="5" fill="${GR}" style="transform-box:view-box;transform-origin:423px 248px;transform:scale(1,0)"/>
 <line x1="400" y1="170" x2="446" y2="170" stroke="${Y}" stroke-width="2" stroke-dasharray="4 3"/>${T(423,112,"EPP",{fs:12,fw:700,c:"#E8EEF7"})}${T(452,174,"thr",{fs:11,c:Y,a:"start"})}
 ${T(235,270,"",{id:"m7t",fs:13,fw:700,c:Y})}${T(235,290,"",{id:"m7t2",fs:12,c:"#BFD3EE"})}`,
 steps:[
 {c:"ปกติ: <b>ACh</b> หลั่งจาก nerve terminal → จับ <b>nicotinic receptor</b> → Na⁺ เข้า → <b>EPP ถึง threshold</b> → กล้ามเนื้อหด",run:A=>{[0,1,2,3,4].forEach(i=>A.flow("m7p"+i,{n:2,col:Y,r:4,ms:1300,loop:true}));A.sc("#m7m",1,.85,423,248,1000).txt("#m7t","EPP ถึง threshold").txt("#m7t2","receptor ครบ 5 ตัว");}},
 {c:"<b>AChE</b> (ภารโรงเก็บกุญแจ) ใน synaptic cleft ย่อย ACh → สัญญาณหยุด",run:A=>{A.sc("#m7m",1,.85,423,248,0).pulse("#m7e").flow("m7q",{n:3,col:Y,r:4,ms:1000,loop:true}).flow("m7q2",{n:3,col:Y,r:4,ms:1000,loop:true}).txt("#m7t","AChE ย่อย ACh").txt("#m7t2","");}},
 {c:"<b>Myasthenia gravis</b> (autoimmune): <b>antibody</b> ทำลาย nicotinic receptor → receptor ลดลง",run:A=>{A.on("#m7ab",600).later(700,A=>A.off("#m7r1").off("#m7r2").off("#m7r3")).sc("#m7m",1,0,423,248,300).txt("#m7t","antibody ทำลาย receptor").txt("#m7t2","เหลือ receptor 2 ตัว");}},
 {c:"ACh จับได้น้อย → <b>EPP ไม่ถึง threshold</b> → กล้ามเนื้ออ่อนแรง หนังตาตก",run:A=>{A.off("#m7ab");[0,4].forEach(i=>A.flow("m7p"+i,{n:2,col:Y,r:4,ms:1300,loop:true}));A.sc("#m7m",1,.38,423,248,1000).txt("#m7t","EPP ต่ำกว่า threshold").txt("#m7t2","อ่อนแรง · หนังตาตก");}},
 {c:"รักษา: <b>AChE inhibitor</b> ยับยั้ง AChE → ACh ค้างที่ NMJ นานขึ้น → EPP สูงขึ้น",run:A=>{A.on("#m7x");[0,4].forEach(i=>A.flow("m7p"+i,{n:4,col:Y,r:4,ms:1000,loop:true}));A.sc("#m7m",1,.68,423,248,1000).txt("#m7t","AChE inhibitor → ACh เพิ่ม").txt("#m7t2","EPP กลับมาถึง threshold");}}]},

{tp:"sm",t:"Smooth muscle: สวิตช์อยู่ที่หัว myosin",
 svg:`<g id="n8cell"><path d="M20 140 Q160 52 300 140 Q160 228 20 140 Z" fill="#1F5A45" stroke="${GR}" stroke-width="2"/>
  <path d="M70 130 L120 110 L170 150 L220 118 L260 140 M70 150 L120 172 L170 150 L220 165 L260 140 M120 110 L120 172 M220 118 L220 165" stroke="${BL}" stroke-width="2" fill="none" opacity=".8"/>
  ${[[70,130],[70,150],[120,110],[120,172],[170,150],[220,118],[220,165],[260,140]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5.5" fill="${Y}"/>`).join("")}<ellipse cx="160" cy="140" rx="18" ry="7" fill="#0A2018"/></g>
 ${T(160,236,"dense body (สีเหลือง) แทน Z-line",{fs:11.5,c:MU})}
 ${P("n8i1","M160 30 Q160 60 150 100")}${P("n8i2","M60 210 Q90 180 110 160")}
 ${[["Ca²⁺ ↑",40],["Ca²⁺–calmodulin",92],["MLCK active",144],["LC20 ถูก phosphorylate",196],["Myosin จับ actin → หด",248]].map(([n,y],i)=>B("n8p"+i,318,y-14,152,28,n,{h:1,s:[GR,BL,OR,Y,PK][i],fs:11.5})+(i?AR("n8a"+i,394,y-34,394,y-16,{h:1,c:MU}):"")).join("")}`,
 steps:[
 {c:"smooth muscle ไม่มี sarcomere: actin ยึดกับ <b>dense body</b> เป็นตาข่ายทั่วเซลล์ · ไม่มี troponin",run:A=>{A.hl("#n8cell");}},
 {c:"AP หรือ ligand กระตุ้น → <b>Ca²⁺ เพิ่ม</b>ในเซลล์ ทั้งจาก<b>นอกเซลล์</b>และจาก SR (เล็ก)",run:A=>{A.un("#n8cell").on("#n8p0").flow("n8i1",{n:3,col:GR,lab:"Ca",fs:7,r:8,ms:1400,loop:true}).flow("n8i2",{n:3,col:GR,lab:"Ca",fs:7,r:8,ms:1400,loop:true});}},
 {c:"Ca²⁺ จับ <b>calmodulin</b> (ไม่ใช่ troponin-C) เกิด complex",run:A=>{A.on("#n8a1").on("#n8p1");}},
 {c:"Ca²⁺–calmodulin กระตุ้น <b>MLCK</b> → phosphorylate <b>LC20</b> บนหัว myosin",run:A=>{A.on("#n8a2").on("#n8p2").later(400,A=>A.on("#n8a3").on("#n8p3"));}},
 {c:"myosin ที่ถูก phosphorylate จับ actin → <b>หดตัว</b> แบบบิดเกลียว (corkscrew) ช้าแต่นานและประหยัด",run:A=>{A.on("#n8a4").on("#n8p4").sc("#n8cell",.8,1.08,160,140,1100);}}]},

{tp:"cm",t:"Cardiac: plateau ยาว + CICR",
 svg:`<line x1="30" y1="190" x2="230" y2="190" stroke="${MU}" stroke-width="2"/><line x1="30" y1="40" x2="30" y2="190" stroke="${MU}" stroke-width="2"/>${T(36,34,"mV",{fs:11.5,c:MU,a:"start"})}
 <path id="o9sk" d="M30 170 H60 L63 60 L68 170 H230" stroke="${PK}" stroke-width="2.5" fill="none" stroke-dasharray="5 4" style="opacity:0"/>
 <path id="o9cd" d="M30 170 H60 L63 60 L72 82 H168 Q188 82 198 170 H230" stroke="${Y}" stroke-width="3" fill="none" style="opacity:0"/>
 ${T(120,74,"",{id:"o9pl",fs:11.5,c:Y})}${T(130,210,"",{id:"o9lg",fs:11.5,c:MU})}
 <rect x="262" y="60" width="200" height="190" rx="16" fill="#3A2412" stroke="${OR}" stroke-width="2"/>
 <rect id="o9lt" x="320" y="54" width="18" height="14" rx="3" fill="#5B6577"/>${T(344,66,"Ca²⁺ channel",{fs:11,c:MU,a:"start"})}
 <rect x="290" y="110" width="150" height="48" rx="20" fill="#1E3A63" stroke="${BL}" stroke-width="2"/>${T(365,138,"SR",{fs:12,c:BL})}
 <g id="o9sr">${[300,320,410,430].map(x=>ION(x,134,"Ca",GR,{r:7,fs:6.5})).join("")}</g>
 <rect id="o9ry" x="350" y="104" width="20" height="10" rx="3" fill="#5B6577"/>
 <rect x="282" y="196" width="160" height="16" rx="6" fill="#9A7FD6"/>${T(362,232,"Tn-C → หดตัว",{fs:11.5,c:"#E8EEF7",id:"o9tn"})}
 ${P("o9in","M329 30 L329 100")}${P("o9o1","M330 140 Q320 170 320 194")}${P("o9o2","M400 140 Q410 170 405 194")}${P("o9o3","M365 158 L365 194")}
 <g id="o9gj" style="opacity:0"><rect x="30" y="236" width="90" height="40" rx="8" fill="#3A2412" stroke="${OR}"/><rect x="128" y="236" width="90" height="40" rx="8" fill="#3A2412" stroke="${OR}"/><rect x="120" y="232" width="8" height="48" fill="${Y}"/>${T(124,292,"intercalated disc · gap junction",{fs:11,c:Y})}</g>
 ${P("o9g","M60 256 H190")}`,
 steps:[
 {c:"AP ของ skeletal สั้นมาก (<b>1–5 ms</b>) แต่ของ cardiac มี <b>plateau ~200 ms</b>",run:A=>{A.draw("#o9sk",900).later(800,A=>A.draw("#o9cd",1400)).txt("#o9pl","plateau ~200 ms").txt("#o9lg","เส้นประ = skeletal");}},
 {c:"ช่วง plateau: Ca²⁺ เข้าทาง <b>voltage-gated Ca²⁺ channel</b> · แต่ยังไม่พอทำให้หด (ไม้ขีดก้านเล็ก)",run:A=>{A.fill("#o9lt",GR).flow("o9in",{n:3,col:GR,lab:"Ca",fs:6.5,r:7,ms:1300,loop:true});}},
 {c:"Ca²⁺ ก้อนเล็กนี้ไปกระตุ้น <b>ryanodine receptor</b> บน SR → Ca²⁺ จาก SR ออกมามาก = <b>CICR</b> (Ca²⁺-induced Ca²⁺ release)",run:A=>{A.fill("#o9ry","#E8EEF7").pulse("#o9ry").flow("o9o1",{n:3,col:GR,lab:"Ca",fs:6.5,r:7,ms:1200,loop:true}).flow("o9o2",{n:3,col:GR,lab:"Ca",fs:6.5,r:7,ms:1200,loop:true}).flow("o9o3",{n:3,col:GR,lab:"Ca",fs:6.5,r:7,ms:1200,loop:true});}},
 {c:"Ca²⁺ จับ <b>Tn-C</b> → หดตัว (เหมือน skeletal ที่ปลายทาง)",run:A=>{A.hl("#o9tn").pulse("#o9tn");}},
 {c:"เซลล์ต่อกันด้วย <b>intercalated disc</b> ที่มี <b>gap junction</b> → ไฟฟ้าวิ่งต่อกันเป็น <b>functional syncytium</b> · plateau ยาวทำให้ <b>ไม่เกิด tetanus</b>",run:A=>{A.on("#o9gj",600).flow("o9g",{n:3,col:Y,r:6,ms:1200,loop:true});}}]}
];

/* ================= c29 Blood ================= */
ANS.c29=[
{tp:"comp",t:"ปั่นเลือดแล้วแยกได้ 3 ชั้น",
 svg:`<defs><clipPath id="p1c"><path d="M66 46 H114 V220 A24 24 0 0 1 66 220 Z"/></clipPath></defs>
 <g id="p1tube"><g clip-path="url(#p1c)"><rect id="p1w" x="60" y="46" width="60" height="210" fill="${RED}"/>
  <g id="p1ly" style="opacity:0"><rect x="60" y="46" width="60" height="108" fill="#F2D27A"/><rect x="60" y="154" width="60" height="5" fill="#F4F4F4"/><rect x="60" y="159" width="60" height="100" fill="#A3142E"/></g></g>
  <path d="M62 40 H118 M66 40 V220 A24 24 0 0 0 114 220 V40" stroke="#E8EEF7" stroke-width="3" fill="none"/></g>
 <g id="p1lb" style="opacity:0">${T(130,104,"Plasma ~55%",{fs:12.5,fw:700,c:"#F2D27A",a:"start"})}${T(130,126,"ของเหลวใส · protein",{fs:11.5,c:MU,a:"start"})}
  ${T(130,160,"Buffy coat &lt;1%",{fs:12.5,fw:700,a:"start"})}${T(130,182,"WBC + platelets",{fs:11.5,c:MU,a:"start"})}
  ${T(130,214,"RBC ~45%",{fs:12.5,fw:700,c:PK,a:"start"})}${T(130,236,"= hematocrit",{fs:11.5,c:MU,a:"start"})}</g>
 <g id="p1v" style="opacity:0"><rect x="282" y="40" width="186" height="210" rx="16" fill="#13294A" stroke="#2A3F60"/>
  ${T(375,66,"ค่าปกติ",{fs:12.5,fw:700,c:Y})}${T(375,92,"pH 7.35–7.45",{fs:12})}${T(375,116,"Hct หญิง 37–48%",{fs:12})}${T(375,138,"Hct ชาย 45–52%",{fs:12})}
  ${T(375,170,"80–85 mL/kg",{fs:12.5,fw:700,c:GR})}<text id="p1kg" x="375" y="198" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle"></text><text id="p1l" x="375" y="226" font-size="15" font-weight="700" fill="${Y}" text-anchor="middle"></text></g>`,
 steps:[
 {c:"เลือดทั้งหมด (whole blood) ในหลอดดูเป็นสีแดงเนื้อเดียว",run:A=>{A.pulse("#p1w");}},
 {c:"ปั่นแยก (centrifuge) → ส่วนหนักตกลงล่าง แยกเป็น 3 ชั้นเหมือนชาไทยที่ตั้งทิ้งไว้",run:A=>{A.rot("#p1tube",360,90,150,900).later(900,A=>{A.off("#p1w").on("#p1ly",700);});}},
 {c:"บน = <b>plasma ~55%</b> · กลาง = <b>buffy coat &lt;1%</b> (WBC + platelets) · ล่าง = <b>RBC ~45%</b> = hematocrit",run:A=>{A.off("#p1w").on("#p1ly").on("#p1lb",700);}},
 {c:"ค่าที่ต้องจำ ⭐: <b>pH 7.35–7.45</b> · ปริมาตรเลือด <b>80–85 mL/kg</b> · Hct หญิง 37–48% ชาย 45–52%",run:A=>{A.on("#p1v",700);}},
 {c:"ลองเอง: ลากแถบน้ำหนักตัว แล้วดูว่ามีเลือดกี่ลิตร (80–85 mL/kg)",run:A=>{A.on("#p1v").hl("#p1l");}}],
 ctl:{k:"range",l:"น้ำหนักตัว (kg)",min:30,max:120,v:60,go:4,
  set:(svg,v,live,cur)=>{const a=(v*0.08).toFixed(1),b=(v*0.085).toFixed(1);svg.querySelector("#p1kg").textContent=`${v} kg × 80–85 mL`;svg.querySelector("#p1l").textContent=`≈ ${a}–${b} L`;
   return cur!==4?"ไปถึงขั้นสุดท้าย แล้วลากแถบ":`น้ำหนัก <b>${v} kg</b> × 80–85 mL/kg = <b>${a}–${b} ลิตร</b> (เทียบ: หญิง 4–5 L · ชาย 5–6 L)`;}}},

{tp:"pl",t:"Plasma protein: ใครขนอะไร",
 svg:`<rect x="40" y="26" width="240" height="26" fill="${Y}"/><rect x="280" y="26" width="144" height="26" fill="${BL}"/><rect x="424" y="26" width="16" height="26" fill="${PK}"/>
 ${T(160,72,"Albumin 60%",{fs:12.5,fw:700,c:Y})}${T(352,72,"Globulin 36%",{fs:12.5,fw:700,c:BL})}${T(440,92,"Fibrinogen 4%",{fs:12,fw:700,c:PK,a:"end"})}
 <rect x="14" y="110" width="452" height="80" rx="20" fill="#3A1020" stroke="${PK}" stroke-width="2"/>${T(24,104,"plasma",{fs:11.5,c:PK,a:"start"})}
 <rect x="14" y="206" width="452" height="54" rx="12" fill="#1C2E2A"/>${T(24,276,"tissue",{fs:11.5,c:MU,a:"start"})}
 ${[60,140,220,300,380].map((x,i)=>P("q2w"+i,`M${x} 250 Q${x+10} 214 ${x+20} 170`)).join("")}
 <g id="q2al" style="opacity:0">${[90,200,310,420].map(x=>`<ellipse cx="${x}" cy="150" rx="22" ry="12" fill="${Y}"/>`).join("")}</g>
 <g id="q2cr">${[["Transferrin–Fe",24,120],["Haptoglobin–Hb",170,120],["Ceruloplasmin–Cu",316,120],["Transcortin–cortisol",97,154],["TBG–thyroxine",243,154]].map(([n,x,y],i)=>B("q2c"+i,x,y,140,26,n,{h:1,s:BL,fs:11})).join("")}</g>
 <path id="q2fb" d="M300 118 L340 182 M330 118 L300 182 M360 118 L390 182 M390 118 L360 182 M300 150 L400 150 M310 130 L390 170" stroke="${PK}" stroke-width="3" fill="none" style="opacity:0"/>
 ${T(240,286,"",{id:"q2m",fs:12.5,c:Y})}`,
 steps:[
 {c:"plasma protein 3 กลุ่ม ส่วนใหญ่สร้างจากตับ: <b>albumin 60%</b> · <b>globulin 36%</b> · <b>fibrinogen 4%</b>",run:A=>{A.txt("#q2m","3 กลุ่ม · ส่วนใหญ่จากตับ");}},
 {c:"<b>Albumin</b> สร้าง <b>oncotic pressure</b> ดึงน้ำจาก tissue กลับเข้าหลอดเลือด (+ buffer H⁺ · เก็บ Ca²⁺ · ขน bilirubin)",run:A=>{A.on("#q2al",600);[0,1,2,3,4].forEach(i=>A.flow("q2w"+i,{n:2,col:BL,r:5,ms:1600,loop:true}));A.txt("#q2m","albumin ดึงน้ำ = oncotic pressure");}},
 {c:"<b>Globulin</b> (α/β) เป็นรถขนส่งเฉพาะทาง: transferrin–iron · haptoglobin–free Hb · ceruloplasmin–copper · transcortin–cortisol · TBG–thyroxine",run:A=>{A.off("#q2al");[0,1,2,3,4].forEach(i=>A.later(i*220,A=>A.on("#q2c"+i)));A.txt("#q2m","γ-globulin = antibody");}},
 {c:"<b>Fibrinogen</b> = factor I → ถูกเปลี่ยนเป็น <b>fibrin</b> ตาข่ายห้ามเลือด (หัวข้อ coagulation)",run:A=>{A.off("#q2c0,#q2c1,#q2c2,#q2c3,#q2c4").draw("#q2fb",1200).txt("#q2m","fibrinogen (I) → fibrin");}}]},

{tp:"hem",t:"จาก stem cell ถึง RBC",
 svg:`${B("r3s0",14,22,140,28,"Yolk sac",{h:1,s:PU})}${B("r3s1",170,22,140,28,"Liver · spleen",{h:1,s:OR})}${B("r3s2",326,22,140,28,"Red bone marrow",{h:1,s:PK})}
 ${T(84,68,"0–2 เดือน",{fs:11.5,c:MU,id:"r3m0",h:1})}${T(240,68,"2–7 เดือน",{fs:11.5,c:MU,id:"r3m1",h:1})}${T(396,68,"5–9 เดือน → ตลอดชีวิต",{fs:11.5,c:MU,id:"r3m2",h:1})}
 <g id="r3c0" style="opacity:0"><circle cx="50" cy="150" r="24" fill="#4B3A7A"/><circle cx="50" cy="150" r="13" fill="#2A1E4A"/></g>
 <g id="r3c1" style="opacity:0"><circle cx="145" cy="150" r="21" fill="#3D5A9A"/><circle cx="145" cy="150" r="13" fill="#1F2E55"/></g>
 <g id="r3c2" style="opacity:0"><circle cx="240" cy="150" r="17" fill="#B0566A"/><circle cx="240" cy="150" r="7" fill="#3A1020"/></g>
 <g id="r3c3" style="opacity:0"><circle cx="335" cy="150" r="15" fill="#D1475E"/><circle id="r3nu" cx="335" cy="150" r="5" fill="#3A1020"/></g>
 <g id="r3c4" style="opacity:0"><ellipse cx="430" cy="150" rx="16" ry="15" fill="${RED}"/><ellipse cx="430" cy="150" rx="7" ry="6" fill="#F08A9A"/></g>
 ${[0,1,2,3].map(i=>AR("r3a"+i,72+i*95,150,118+i*95,150,{h:1,c:MU})).join("")}
 ${T(50,196,"Stem cell",{fs:12,id:"r3n0",h:1})}${T(145,216,"Proerythroblast",{fs:12,id:"r3n1",h:1})}${T(240,196,"Erythroblast",{fs:12,id:"r3n2",h:1})}${T(335,216,"Reticulocyte",{fs:12,id:"r3n3",h:1})}${T(430,196,"Erythrocyte",{fs:12,id:"r3n4",h:1})}
 ${T(240,262,"",{id:"r3t",fs:12.5,c:Y})}${T(240,284,"",{id:"r3t2",fs:12,c:"#BFD3EE"})}`,
 steps:[
 {c:"แหล่งสร้างเม็ดเลือดย้ายตามอายุครรภ์: <b>yolk sac</b> → <b>liver · spleen</b> → <b>red bone marrow</b>",run:A=>{[0,1,2].forEach(i=>A.later(i*350,A=>A.on("#r3s"+i).on("#r3m"+i)));A.txt("#r3t","ผู้ใหญ่: ไขกระดูกใน flat bones");}},
 {c:"ทุกเซลล์เริ่มจาก <b>pluripotent stem cell</b> แล้วแยกสายตามใบสั่งผลิต (EPO · TPO · CSF)",run:A=>{A.on("#r3c0",600).on("#r3n0").pulse("#r3c0").txt("#r3t","Pluripotent stem cell").txt("#r3t2","");}},
 {c:"สาย RBC: <b>proerythroblast</b> → <b>erythroblast</b> (Hb เพิ่ม เซลล์เล็กลง)",run:A=>{A.on("#r3a0").on("#r3c1").on("#r3n1").later(600,A=>A.on("#r3a1").on("#r3c2").on("#r3n2")).txt("#r3t","Hb เพิ่ม · เซลล์เล็กลง").txt("#r3t2","ต้องใช้ Fe²⁺ · B12 · folic acid");}},
 {c:"<b>Reticulocyte</b>: nucleus ถูกขับออก แล้วเข้ากระแสเลือด (0.5–1.5% ของ RBC)",run:A=>{A.on("#r3a2").on("#r3c3").on("#r3n3").later(500,A=>A.to("#r3nu",18,26,900).later(900,A=>A.off("#r3nu"))).txt("#r3t","ขับ nucleus ออก").txt("#r3t2","reticulocyte ในเลือด 0.5–1.5%");}},
 {c:"<b>Erythrocyte</b> ไม่มี nucleus รูป biconcave อายุราว <b>120 วัน</b>",run:A=>{A.off("#r3nu").on("#r3a3").on("#r3c4").on("#r3n4").pulse("#r3c4").txt("#r3t","Erythrocyte · ~120 วัน").txt("#r3t2","anucleate · biconcave");}}]},

{tp:"rbc",t:"ชีวิต RBC และการรีไซเคิล",
 svg:`${N("t4a",85,30,150,"RBC · ~120 วัน",{s:PK})}${N("t4b",240,30,140,"Spleen · macrophage",{h:1,s:PU,fs:11.5})}${N("t4c",398,30,150,"Globin → amino acid",{h:1,s:BL,fs:11.5})}
 ${N("t4d",240,114,100,"Heme",{h:1,s:RED})}${N("t4e",85,114,150,"Fe²⁺ → transferrin",{h:1,s:Y,fs:11.5})}${N("t4f",398,114,150,"Biliverdin → bilirubin",{h:1,s:GR,fs:11.5})}
 ${N("t4g",85,196,150,"ไขกระดูก สร้าง Hb ใหม่",{h:1,s:Y,fs:11.5})}${N("t4h",398,196,150,"จับ albumin → ตับ",{h:1,s:GR,fs:11.5})}${N("t4i",398,264,150,"ลำไส้ → urobilinogen",{h:1,s:GR,fs:11.5})}
 ${AR("t4x1",160,30,168,30,{h:1,c:MU})}${AR("t4x2",310,30,321,30,{h:1,c:MU})}${AR("t4x3",240,43,240,99,{h:1,c:MU})}${AR("t4x4",190,114,162,114,{h:1,c:MU})}${AR("t4x5",290,114,321,114,{h:1,c:MU})}${AR("t4x6",85,127,85,181,{h:1,c:MU})}${AR("t4x7",398,127,398,181,{h:1,c:MU})}${AR("t4x8",398,209,398,249,{h:1,c:MU})}
 <g id="t4o2">${[[40,64],[70,64],[100,64],[130,64]].map(([x,y],i)=>ION(x,y,"O₂",BL,{r:9,fs:7.5,cls:"t4q",h:1})).join("")}</g>
 ${T(240,206,"",{id:"t4m",fs:13,fw:700,c:Y})}${T(240,228,"",{id:"t4m2",fs:12,c:"#BFD3EE"})}`,
 steps:[
 {c:"RBC: biconcave ไม่มี nucleus · Hb = 2α + 2β globin + heme (Fe²⁺) → <b>1 Hb จับ O₂ ได้ 4</b> (100% sat) · venous ~75% ⭐",run:A=>{[0,1,2,3].forEach(i=>A.later(i*200,A=>A.on(`#t4o2 g:nth-child(${i+1})`)));A.txt("#t4m","1 Hb = 4 O₂").txt("#t4m2","venous ~75% · ไม่ลดถึง 0%");}},
 {c:"อายุ <b>~120 วัน</b> spectrin เสื่อม ยืดหยุ่นลด → ลอด capillary 3 µm ใน <b>spleen</b> ไม่ได้ → <b>macrophage</b> จับกิน",run:A=>{A.off("#t4o2 g").on("#t4x1").on("#t4b").txt("#t4m","Spleen กรอง RBC แก่").txt("#t4m2","");}},
 {c:"macrophage แยก Hb → <b>globin</b> (ย่อยเป็น amino acid) + <b>heme</b>",run:A=>{A.on("#t4x2").on("#t4c").on("#t4x3").on("#t4d");A.txt("#t4m","");}},
 {c:"heme → <b>Fe²⁺</b> จับ <b>transferrin</b> กลับไปไขกระดูกสร้าง Hb ใหม่ (เหล็กถูกใช้ซ้ำ)",run:A=>{A.on("#t4x4").on("#t4e").on("#t4x6").on("#t4g").pulse("#t4g");}},
 {c:"ส่วนที่เหลือ → <b>biliverdin → bilirubin</b> จับ albumin ไปตับ → ลำไส้ → <b>urobilinogen</b> ขับทางอุจจาระ/ปัสสาวะ",run:A=>{A.on("#t4x5").on("#t4f").later(400,A=>A.on("#t4x7").on("#t4h")).later(800,A=>A.on("#t4x8").on("#t4i"));}}]},

{tp:"bt",t:"หมู่เลือด: ป้ายชื่อ vs ตำรวจ",
 svg:`<circle cx="120" cy="140" r="64" fill="${RED}"/><ellipse cx="120" cy="140" rx="30" ry="26" fill="#F08A9A"/>${T(120,145,"RBC",{fs:13,fw:700,c:"#3A1020"})}
 <g id="u5H">${Array.from({length:8},(_,i)=>{const a=i*Math.PI/4,x=120+64*Math.cos(a),y=140+64*Math.sin(a),x2=120+82*Math.cos(a),y2=140+82*Math.sin(a);return `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="#E8EEF7" stroke-width="3"/><circle cx="${x2}" cy="${y2}" r="5" fill="#E8EEF7"/>`;}).join("")}</g>
 <g id="u5A" style="opacity:0">${Array.from({length:8},(_,i)=>{const a=i*Math.PI/4,x=120+92*Math.cos(a),y=140+92*Math.sin(a);return `<polygon points="${x},${y-7} ${x-6},${y+5} ${x+6},${y+5}" fill="${Y}"/>`;}).join("")}</g>
 <g id="u5B" style="opacity:0">${Array.from({length:8},(_,i)=>{const a=i*Math.PI/4+.2,x=120+92*Math.cos(a),y=140+92*Math.sin(a);return `<rect x="${x-5}" y="${y-5}" width="10" height="10" fill="${GR}"/>`;}).join("")}</g>
 <g id="u5ab" style="opacity:0">${[[250,60],[250,130],[250,200]].map(([x,y])=>`<path d="M${x} ${y+16} V${y} M${x} ${y} L${x-9} ${y-11} M${x} ${y} L${x+9} ${y-11}" stroke="${OR}" stroke-width="3.5" fill="none"/>`).join("")}</g>
 ${T(250,252,"",{id:"u5abl",fs:12,fw:700,c:OR})}
 <g id="u5don" style="opacity:0">${["A","B","AB","O"].map((g,i)=>`<g><circle cx="330" cy="${56+i*56}" r="18" fill="${RED}"/>${T(330,61+i*56,g,{fs:12,fw:700,c:"#3A1020"})}<text id="u5k${i}" x="368" y="${62+i*56}" font-size="17" font-weight="700" fill="${GR}" text-anchor="start"></text></g>`).join("")}${T(330,22,"เลือดผู้ให้",{fs:11.5,c:MU})}</g>
 <g id="u5cl" style="opacity:0">${[[300,90],[318,104],[296,112]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="13" fill="#A3142E" stroke="#3A1020"/>`).join("")}${T(306,140,"agglutination",{fs:11.5,c:PK})}</g>
 ${T(120,262,"",{id:"u5t",fs:13,fw:700,c:Y})}${T(120,284,"",{id:"u5t2",fs:11.5,c:"#BFD3EE"})}`,
 steps:[
 {c:"ทุกกรุ๊ป (ยกเว้น Bombay) มี <b>antigen H</b> = ฐานน้ำตาลบนผิว RBC · group <b>O</b> มีแค่ H",run:A=>{A.txt("#u5t","Antigen H").txt("#u5t2","group O = H เท่านั้น");}},
 {c:"เติม <b>N-acetylgalactosamine</b> บน H = <b>antigen A</b> (สามเหลี่ยม) · ถ้าเติม <b>D-galactose</b> = <b>antigen B</b>",run:A=>{A.on("#u5A",700).txt("#u5t","Group A").txt("#u5t2","H + N-acetylgalactosamine");}},
 {c:"plasma ของคนกรุ๊ป A มี <b>anti-B</b> = ตำรวจที่จับเฉพาะป้ายชื่อ B (ไม่มีใน RBC ตัวเอง)",run:A=>{A.on("#u5ab",600).txt("#u5abl","anti-B");}},
 {c:"ถ้าให้เลือด <b>B</b> แก่ผู้รับ A → anti-B จับ antigen B → RBC จับกลุ่ม (<b>agglutination</b>) และถูกทำลาย",run:A=>{A.on("#u5cl",700).pulse("#u5cl").txt("#u5t2","ให้ B แก่ A → จับกลุ่ม");}},
 {c:"ลองเอง: เลือกกรุ๊ปผู้รับ ดูว่ารับเลือดจากใครได้ (✓) ใครไม่ได้ (✗)",run:A=>{A.off("#u5cl").on("#u5don");}}],
 ctl:{k:"pick",l:"กรุ๊ปของผู้รับ",o:["A","B","AB","O","Bombay"],v:0,go:4,
  set:(svg,v,live,cur)=>{if(cur!==4)return "ไปถึงขั้นสุดท้าย แล้วเลือกกรุ๊ป";
   const ok=[["A","O"],["B","O"],["A","B","AB","O"],["O"],[]][v],ab=["anti-B","anti-A","ไม่มี antibody","anti-A + anti-B","anti-A, B, H"][v];
   ["A","B","AB","O"].forEach((g,i)=>{const t=svg.querySelector("#u5k"+i),y=ok.includes(g);t.textContent=y?"✓":"✗";t.setAttribute("fill",y?GR:PK);});
   svg.querySelector("#u5A").style.opacity=(v===0||v===2)?1:0;svg.querySelector("#u5B").style.opacity=(v===1||v===2)?1:0;svg.querySelector("#u5H").style.opacity=v===4?.15:1;
   svg.querySelector("#u5ab").style.opacity=v===2?0:1;svg.querySelector("#u5abl").textContent=ab;
   svg.querySelector("#u5t").textContent="Group "+["A","B","AB","O","O Bombay (hh)"][v];svg.querySelector("#u5t2").textContent=["antigen A","antigen B","antigen A + B","antigen H เท่านั้น","ไม่มี antigen H"][v];
   return v===4?"<b>Bombay</b> ไม่มี H → สร้าง anti-H ด้วย → ทำลายแม้ RBC กรุ๊ป O · รับได้จาก <b>Bombay เท่านั้น</b>":`ผู้รับกรุ๊ป <b>${["A","B","AB","O"][v]}</b> มี <b>${ab}</b> → รับได้จาก <b>${ok.join(", ")}</b>`;}}},

{tp:"wbc",t:"เม็ดเลือดขาว 5 หน่วย",
 svg:`<g id="v6c0" style="opacity:.25"><circle cx="50" cy="110" r="34" fill="#E6D5E8"/><path d="M34 104 a8 8 0 1 1 12 8 a8 8 0 1 1 14 0 a8 8 0 1 1 6 12" stroke="#5B2A6E" stroke-width="7" fill="none" stroke-linecap="round"/></g>
 <g id="v6c1" style="opacity:.25"><circle cx="145" cy="110" r="30" fill="#D8E4F4"/><circle cx="145" cy="110" r="25" fill="#3D3A8A"/></g>
 <g id="v6c2" style="opacity:.25"><circle cx="240" cy="110" r="38" fill="#DDE3EC"/><path d="M220 96 Q240 84 262 98 Q250 110 262 122 Q240 134 220 122 Q214 110 220 96 Z" fill="#4B4A8A"/></g>
 <g id="v6c3" style="opacity:.25"><circle cx="335" cy="110" r="34" fill="#F4D8C8"/>${[[318,92],[352,92],[318,128],[350,130],[335,138],[312,110],[358,112]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.5" fill="#E2683C"/>`).join("")}<circle cx="326" cy="108" r="10" fill="#5B2A6E"/><circle cx="346" cy="108" r="10" fill="#5B2A6E"/></g>
 <g id="v6c4" style="opacity:.25"><circle cx="430" cy="110" r="32" fill="#D8D0EC"/>${Array.from({length:22},(_,i)=>`<circle cx="${430+22*Math.cos(i*2.4)*((i%3+1)/3)}" cy="${110+22*Math.sin(i*2.4)*((i%3+1)/3)}" r="4.5" fill="#2A1E5A"/>`).join("")}</g>
 <g id="v6bac"><rect x="4" y="34" width="22" height="10" rx="5" fill="${GR}"/></g>
 ${["Neutrophil","Lymphocyte","Monocyte","Eosinophil","Basophil"].map((n,i)=>T(50+i*95,166,n,{fs:12,fw:700,id:"v6n"+i})).join("")}
 ${["60–70%","25–33%","3–8%","2–4%","<0.5–1%"].map((n,i)=>T(50+i*95,186,n.replace("<","&lt;"),{fs:12,c:Y,id:"v6p"+i,h:1})).join("")}
 ${T(240,236,"",{id:"v6t",fs:13,fw:700,c:Y})}${T(240,260,"",{id:"v6t2",fs:12,c:"#BFD3EE"})}`,
 steps:[
 {c:"<b>Neutrophil</b> 60–70%: nucleus 3–5 lobes (PMN) · เจอแบคทีเรียแล้ว <b>phagocytose</b> กลืนเลย",run:A=>{A.on("#v6c0").on("#v6p0").to("#v6bac",30,68,1200).later(1200,A=>A.off("#v6bac")).txt("#v6t","Neutrophil · หน่วยลาดตระเวน").txt("#v6t2","phagocytose bacteria");}},
 {c:"<b>Lymphocyte</b> 25–33%: nucleus กลมใหญ่เต็มเซลล์ · T, B, NK cell → immunity",run:A=>{A.off("#v6bac").on("#v6c1").on("#v6p1").pulse("#v6c1").txt("#v6t","Lymphocyte · หน่วยข่าวกรอง").txt("#v6t2","T · B · NK");}},
 {c:"<b>Monocyte</b> 3–8%: ใหญ่สุด nucleus รูปไต · เข้าเนื้อเยื่อกลายเป็น <b>macrophage</b> (APC)",run:A=>{A.on("#v6c2").on("#v6p2").sc("#v6c2",1.12,1.12,240,110,900).txt("#v6t","Monocyte → macrophage").txt("#v6t2","ใหญ่สุด · รูปไต · APC");}},
 {c:"<b>Eosinophil</b> 2–4%: nucleus 2 lobes granule ส้มแดง · จัดการ <b>parasite</b>, allergen, Ag-Ab complex",run:A=>{A.on("#v6c3").on("#v6p3").pulse("#v6c3").txt("#v6t","Eosinophil · ต้านปรสิต").txt("#v6t2","2 lobes · parasite · allergen");}},
 {c:"<b>Basophil</b> &lt;0.5–1% (น้อยสุด): granule สีเข้มบัง nucleus · หลั่ง <b>histamine</b> และ <b>heparin</b>",run:A=>{A.on("#v6c4").on("#v6p4").pulse("#v6c4").txt("#v6t","Basophil · สัญญาณเตือน").txt("#v6t2","histamine · heparin");}}]},

{tp:"imm",t:"Macrophage ส่งต่อให้ T cell",
 svg:`<path id="w7mac" d="M30 150 Q20 90 80 80 Q140 70 150 130 Q160 200 90 210 Q30 214 30 150 Z" fill="#4B4A8A" stroke="${PU}" stroke-width="2"/>${T(90,236,"Macrophage",{fs:12,fw:700,c:PU})}
 <g id="w7pg"><circle cx="190" cy="40" r="11" fill="${GR}"/>${[0,1,2,3,4,5].map(i=>`<line x1="${190+11*Math.cos(i)}" y1="${40+11*Math.sin(i)}" x2="${190+17*Math.cos(i)}" y2="${40+17*Math.sin(i)}" stroke="${GR}" stroke-width="2"/>`).join("")}</g>
 <g id="w7mhc" style="opacity:0"><rect x="148" y="122" width="16" height="10" fill="${Y}"/><polygon points="166,127 176,121 176,133" fill="${GR}"/>${T(150,112,"MHC II",{fs:11,c:Y})}</g>
 <g id="w7th" style="opacity:0"><circle cx="228" cy="128" r="28" fill="#2E5E8A"/><circle cx="228" cy="128" r="18" fill="#1A3550"/>${T(228,176,"Helper T",{fs:12,fw:700,c:BL})}</g>
 <g id="w7tc" style="opacity:0"><circle cx="340" cy="80" r="26" fill="#7A2B3A"/><circle cx="340" cy="80" r="16" fill="#3A1020"/>${T(340,124,"Cytotoxic T",{fs:12,fw:700,c:PK})}</g>
 <g id="w7tg"><circle cx="420" cy="200" r="30" fill="#5A6A3A"/><circle cx="420" cy="200" r="12" fill="#2A3418"/>${T(420,248,"เซลล์เป้าหมาย",{fs:11.5,c:MU})}</g>
 ${P("w7il","M252 116 Q300 90 314 84")}${P("w7k","M352 104 Q380 160 398 182")}
 ${T(240,284,"",{id:"w7t",fs:12.5,c:Y})}`,
 steps:[
 {c:"<b>Macrophage</b> phagocytose pathogen (กลืนเชื้อ)",run:A=>{A.to("#w7pg",-100,100,1200).later(1200,A=>A.off("#w7pg")).txt("#w7t","1 · phagocytose");}},
 {c:"ย่อยแล้ว <b>นำเสนอ antigen บน MHC class II</b> ที่ผิวเซลล์",run:A=>{A.off("#w7pg").on("#w7mhc",600).pulse("#w7mhc").txt("#w7t","2 · antigen บน MHC II");}},
 {c:"<b>Helper T cell</b> มาจับ antigen–MHC II → ถูกกระตุ้น หลั่ง <b>IL-2</b>",run:A=>{A.on("#w7th",600).later(600,A=>A.flow("w7il",{n:3,col:Y,lab:"IL-2",fs:6.5,r:10,ms:1300,loop:true})).txt("#w7t","3 · helper T หลั่ง IL-2");}},
 {c:"IL-2 กระตุ้น <b>cytotoxic T cell</b>",run:A=>{A.on("#w7tc",600).pulse("#w7tc").flow("w7il",{n:3,col:Y,lab:"IL-2",fs:6.5,r:10,ms:1300,loop:true}).txt("#w7t","4 · cytotoxic T ถูกกระตุ้น");}},
 {c:"cytotoxic T cell <b>จับและทำลาย</b>เซลล์เป้าหมาย (เซลล์ติดเชื้อ)",run:A=>{A.flow("w7k",{n:3,col:PK,r:6,ms:900,loop:true}).later(1000,A=>A.sc("#w7tg",.6,.6,420,200,900).fill("#w7tg circle","#3A3A2A")).txt("#w7t","5 · ทำลายเป้าหมาย");}}]},

{tp:"hs",t:"อุดรูหลอดเลือด: spasm → platelet plug",
 svg:`<g id="x8top"><rect x="10" y="50" width="460" height="22" fill="${PK}"/></g>
 <g id="x8bot"><rect x="10" y="190" width="200" height="22" fill="${PK}"/><rect x="270" y="190" width="200" height="22" fill="${PK}"/>
  <path id="x8col" d="M200 220 Q220 214 240 222 T280 220 M196 232 Q226 226 250 236 T290 232" stroke="${BONE}" stroke-width="3" fill="none" style="opacity:0"/>
  <g id="x8p1" style="opacity:0"><ellipse cx="240" cy="184" rx="16" ry="7" fill="#C9B4F2"/><path d="M232 190 L236 200 M248 190 L244 200" stroke="${Y}" stroke-width="2.5"/></g>
  <g id="x8more" style="opacity:0">${[[218,176],[262,176],[240,166],[226,158],[254,158]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="15" ry="7" fill="#C9B4F2"/>`).join("")}</g>
  <path id="x8fg" d="M218 176 L240 184 L262 176 M226 158 L240 166 L254 158 M218 176 L226 158 M262 176 L254 158" stroke="${OR}" stroke-width="2.5" fill="none" style="opacity:0"/>
  <path id="x8fb" d="M200 150 L280 196 M280 150 L200 196 M196 172 H284 M214 150 L232 198 M266 150 L248 198" stroke="#E8EEF7" stroke-width="1.6" fill="none" style="opacity:0"/></g>
 ${P("x8r1","M240 176 Q200 140 150 120")}${P("x8r2","M240 176 Q240 130 250 110")}${P("x8r3","M240 176 Q290 140 340 120")}${P("x8in","M20 130 Q140 130 230 170")}
 ${T(240,30,"",{id:"x8t",fs:13,fw:700,c:Y})}${T(240,250,"",{id:"x8t2",fs:12,c:"#BFD3EE"})}${T(240,272,"",{id:"x8t3",fs:12,c:MU})}`,
 steps:[
 {c:"หลอดเลือดฉีกขาด → ขั้นแรก <b>vascular spasm</b> (vasoconstriction) หลอดเลือดหดทันที ลดเลือดไหล",run:A=>{A.to("#x8top",0,14,900).to("#x8bot",0,-14,900).txt("#x8t","1 · Vascular spasm").txt("#x8t2","หลอดเลือดหดตัว");}},
 {c:"<b>collagen</b> ใต้ endothelium เปิดออก → <b>vWF</b> เชื่อม collagen กับ <b>GPIb</b> บน platelet → platelet เกาะ",run:A=>{A.draw("#x8col",900).later(700,A=>A.on("#x8p1",600)).txt("#x8t","2 · Platelet adhesion").txt("#x8t2","collagen ↔ vWF ↔ GPIb");}},
 {c:"platelet ถูก activate หลั่ง <b>serotonin</b> (หดหลอดเลือด) · <b>ADP</b> · <b>TXA2</b> (เรียกเพื่อน + หดหลอดเลือด)",run:A=>{A.flow("x8r1",{n:2,col:Y,lab:"5-HT",fs:6,r:10,ms:1400,loop:true,}).flow("x8r2",{n:2,col:GR,lab:"ADP",fs:6.5,r:10,ms:1400,loop:true}).flow("x8r3",{n:2,col:OR,lab:"TXA2",fs:6,r:10,ms:1400,loop:true}).txt("#x8t","3 · Activation").txt("#x8t2","5-HT · ADP · TXA2");}},
 {c:"<b>positive feedback</b>: platelet มารวมกันมากขึ้นเรื่อย ๆ",run:A=>{A.flow("x8in",{n:5,col:"#C9B4F2",r:7,ms:1500}).later(1300,A=>A.on("#x8more",600)).txt("#x8t","4 · Positive feedback").txt("#x8t2","platelet สุมเพิ่ม");}},
 {c:"<b>aggregation</b>: <b>GPIIb–IIIa</b> จับ fibrinogen โยง platelet เข้าด้วยกัน = <b>platelet plug</b>",run:A=>{A.draw("#x8fg",900).txt("#x8t","5 · Platelet plug").txt("#x8t2","GPIIb–IIIa + fibrinogen");}},
 {c:"ต่อด้วย <b>coagulation</b>: fibrin ถักเป็นตาข่ายทับ plug ให้แน่น (หัวข้อถัดไป) · NO และ PGI₂ จาก endothelium ปกติจะยับยั้ง platelet",run:A=>{A.draw("#x8fb",1200).txt("#x8t","6 · Fibrin clot").txt("#x8t2","→ coagulation cascade").txt("#x8t3","NO · PGI₂ ยับยั้ง platelet");}}]},

{tp:"coag",t:"Coagulation cascade แบบโดมิโน",
 svg:`${T(90,16,"Extrinsic · เร็ว",{fs:12,fw:700,c:OR})}${T(400,16,"Intrinsic · ช้า",{fs:12,fw:700,c:BL})}
 ${N("y9a",90,44,150,"III (tissue factor)",{s:OR,fs:11.5,h:1})}${N("y9b",90,100,110,"VII + Ca²⁺",{s:OR,fs:11.5,h:1})}
 ${N("y9c",400,40,70,"XII",{s:BL,h:1})}${N("y9d",400,78,70,"XI",{s:BL,h:1})}${N("y9e",400,116,140,"IX + Ca²⁺ · PF3",{s:BL,fs:11.5,h:1})}${N("y9f",400,154,70,"VIII",{s:BL,h:1})}
 ${N("y9x",240,130,70,"X",{s:Y,h:1,fs:13})}${N("y9pa",240,172,170,"Prothrombin activator",{s:Y,fs:11.5,h:1})}${N("y9th",240,214,180,"Prothrombin → Thrombin",{s:PK,fs:11.5,h:1})}${N("y9fb",240,256,170,"Fibrinogen → Fibrin",{s:PK,fs:11.5,h:1})}
 ${AR("y9q1",90,57,90,85,{h:1,c:OR})}${AR("y9q2",146,104,203,124,{h:1,c:OR})}${AR("y9q3",400,53,400,63,{h:1,c:BL})}${AR("y9q4",400,91,400,101,{h:1,c:BL})}${AR("y9q5",400,129,400,139,{h:1,c:BL})}${AR("y9q6",364,156,277,134,{h:1,c:BL})}
 ${AR("y9q7",240,143,240,157,{h:1,c:Y})}${AR("y9q8",240,185,240,199,{h:1,c:Y})}${AR("y9q9",240,227,240,241,{h:1,c:PK})}
 <path id="y9mesh" d="M350 210 L460 280 M460 210 L350 280 M350 245 H460 M380 205 L400 290 M430 205 L410 290 M355 225 Q405 260 458 228" stroke="${PK}" stroke-width="2.5" fill="none" style="opacity:0"/>
 ${T(405,200,"",{id:"y9m",fs:11.5,c:Y})}${T(90,150,"",{id:"y9n",fs:11.5,c:"#BFD3EE"})}`,
 steps:[
 {c:"<b>Extrinsic</b> (เร็ว): เนื้อเยื่อเสียหายปล่อย <b>tissue thromboplastin (III)</b> → + Ca²⁺ กระตุ้น <b>VII</b> → ไป X",run:A=>{A.on("#y9a").later(350,A=>A.on("#y9q1").on("#y9b")).later(700,A=>A.on("#y9q2").on("#y9x").pulse("#y9x"));A.txt("#y9n","ทางลัด · เร็ว");}},
 {c:"<b>Intrinsic</b> (ช้า): platelets กระตุ้น <b>XII → XI → IX</b> (+ Ca²⁺, PF3) → <b>VIII</b> → ไป X",run:A=>{["c","d","e","f"].forEach((k,i)=>A.later(i*330,A=>A.on("#y9"+k).on("#y9q"+(i+3))));A.later(1350,A=>A.on("#y9q6").on("#y9x").pulse("#y9x"));}},
 {c:"ทั้ง 2 ทางมาบรรจบที่ <b>X</b> → X + V + III + Ca²⁺ + PF3 = <b>prothrombin activator</b>",run:A=>{A.on("#y9x").on("#y9q7").on("#y9pa").hl("#y9pa");}},
 {c:"prothrombin activator เปลี่ยน <b>prothrombin (II) → thrombin</b>",run:A=>{A.un("#y9pa").on("#y9q8").on("#y9th").pulse("#y9th");}},
 {c:"thrombin เปลี่ยน <b>fibrinogen (I) → fibrin</b> ถักเป็นตาข่าย",run:A=>{A.on("#y9q9").on("#y9fb").draw("#y9mesh",1400);}},
 {c:"<b>factor XIII + Ca²⁺</b> เชื่อม fibrin เป็น polymer แน่นหนา · Ca²⁺ = factor IV ใช้หลายจุดตลอดทาง",run:A=>{A.on("#y9mesh").hl("#y9mesh").txt("#y9m","XIII + Ca²⁺ → polymer");}}]},

{tp:"fib",t:"ยาต้านการแข็งตัว: ตัดตรงไหน",
 svg:`${N("z0vk",90,30,150,"Vitamin K reductase",{s:GR,fs:11.5})}
 ${N("z0vii",60,84,60,"VII",{s:OR})}${N("z0ix",60,124,60,"IX",{s:BL})}${N("z0x",170,104,60,"Xa",{s:Y})}${N("z0th",294,104,120,"Thrombin (IIa)",{s:PK,fs:11.5})}${N("z0fb",420,104,80,"Fibrin",{s:PK})}
 ${AR("z0a1",92,86,138,100,{c:MU})}${AR("z0a2",92,122,138,110,{c:MU})}${AR("z0a3",202,104,231,104,{c:MU})}${AR("z0a4",356,104,377,104,{c:MU})}
 ${N("z0cox",294,156,150,"COX-1 → TXA2",{s:PU,fs:11.5})}${T(294,184,"(platelet)",{fs:11,c:MU})}
 ${N("z0at",90,176,90,"AT III",{s:GR,h:1})}<path id="z0atl" d="M136 172 L166 120 M136 176 Q220 150 286 120" stroke="${GR}" stroke-width="2.5" stroke-dasharray="5 3" fill="none" style="opacity:0"/>
 ${["vii","ix","x","th","cox","vk"].map(k=>`<g id="z0X${k}" class="z0X" style="opacity:0"><circle cx="0" cy="0" r="11" fill="${RED}"/><path d="M-5 -5 L5 5 M5 -5 L-5 5" stroke="#fff" stroke-width="2.5"/></g>`).join("")}
 ${N("z0tp",80,232,130,"tPA · urokinase",{h:1,s:GR,fs:11.5})}${N("z0pl",240,232,160,"Plasminogen → Plasmin",{h:1,s:GR,fs:11.5})}${N("z0fdp",404,232,130,"Fibrin → FDP",{h:1,s:GR,fs:11.5})}
 ${AR("z0b1",146,232,159,232,{h:1,c:GR})}${AR("z0b2",321,232,338,232,{h:1,c:GR})}
 ${T(240,276,"",{id:"z0m",fs:12,c:"#BFD3EE"})}`,
 steps:[
 {c:"เบรกธรรมชาติ: <b>antithrombin III</b> (จากตับ) ยับยั้ง <b>factor Xa และ thrombin</b> · heparin ทำงานร่วมกับ AT III",run:A=>{A.on("#z0at").draw("#z0atl",900).txt("#z0m","AT III ⊣ Xa + thrombin · protein C–S ⊣ Va, VIIIa");}},
 {c:"ซ่อมเสร็จต้องสลายลิ่มเลือด: <b>tPA / urokinase</b> เปลี่ยน <b>plasminogen → plasmin</b> → ย่อย fibrin เป็น <b>FDP</b>",run:A=>{A.on("#z0tp").later(300,A=>A.on("#z0b1").on("#z0pl")).later(600,A=>A.on("#z0b2").on("#z0fdp"));A.txt("#z0m","เบรกของเบรก: PAI-1/2 ⊣ tPA · α2-antiplasmin ⊣ plasmin");}},
 {c:"ลองเอง: เลือกยาด้านล่าง ดูว่ามันตัดตรงไหน (✕ สีแดง) ⭐ warfarin",run:A=>{A.on("#z0at").on("#z0atl").txt("#z0m","");}}],
 ctl:{k:"pick",l:"เลือกยา",o:["Heparin · LMWH","Warfarin","Dabigatran","Rivaroxaban","Aspirin"],v:1,go:2,
  set:(svg,v,live,cur)=>{const pos={vii:[60,84],ix:[60,124],x:[170,104],th:[294,104],cox:[294,156],vk:[90,30]};
   const hit=[["x","th"],["vk","vii","ix","x","th"],["th"],["x"],["cox"]][v];
   svg.querySelectorAll(".z0X").forEach(g=>{const k=g.id.slice(3),p=pos[k];g.setAttribute("transform",`translate(${p[0]+(k==="vk"?70:k==="th"||k==="cox"?56:24)},${p[1]-12})`);g.style.opacity=(cur===2&&hit.includes(k))?1:0;});
   if(cur!==2)return "ไปถึงขั้นสุดท้าย แล้วเลือกยา";
   svg.querySelector("#z0m").textContent=["ผ่าน AT III → ยับยั้ง thrombin + Xa","ยับยั้ง vit K reductase → II, VII, IX, X ลด","ยับยั้ง thrombin โดยตรง","ยับยั้ง factor Xa โดยตรง","ยับยั้ง COX-1 → TXA2 ลด (antiplatelet)"][v];
   return ["<b>Heparin · LMWH (enoxaparin)</b>: ทำงานร่วมกับ AT III ยับยั้ง thrombin + Xa · ยืด <b>aPTT</b> (intrinsic + common)","<b>Warfarin</b> ⭐: ยับยั้ง vitamin K reductase → สร้าง II, VII, IX, X ไม่ได้ · VII อยู่ใน extrinsic → ดูด้วย <b>PT/INR</b>","<b>Dabigatran</b>: ยับยั้ง thrombin โดยตรง","<b>Rivaroxaban · apixaban · edoxaban</b>: ยับยั้ง factor Xa","<b>Aspirin</b>: ยับยั้ง COX-1 ใน platelet → TXA2 ลด → platelet เกาะกลุ่มน้อยลง"][v];}}}
];
})();
