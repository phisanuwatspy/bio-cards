/* DRUG CITY · 15 Dermatology · Explore animations */
window.ANS=window.ANS||{};
(function(){
const T=(x,y,t,o)=>{o=o||{};return `<text x="${x}" y="${y}" font-size="${o.fs||13}" font-weight="${o.fw||600}" fill="${o.c||"#E8EEF7"}" text-anchor="${o.a||"middle"}"${o.id?` id="${o.id}"`:""}${o.h?' style="opacity:0"':""}>${t}</text>`;};
const P=(id,d)=>`<path id="${id}" d="${d}" fill="none" stroke="none"/>`;
const H=h=>h?' style="opacity:0"':"";
const N=(id,cx,cy,w,l,o)=>{o=o||{};const h=o.ht||28;return `<g id="${id}"${H(o.h)}><rect x="${cx-w/2}" y="${cy-h/2}" width="${w}" height="${h}" rx="${o.rx==null?h/2:o.rx}" fill="${o.f||"#13294A"}" stroke="${o.s||"#7FB8FF"}" stroke-width="2"/>${T(cx,cy+(o.fs||12)*0.36,l,{fs:o.fs||12,c:o.c||"#E8EEF7",id:o.tid})}</g>`;};
const AR=(id,x1,y1,x2,y2,o)=>{o=o||{};const a=Math.atan2(y2-y1,x2-x1),L=9,c=o.c||"#9FB4D3";const p1=[x2-L*Math.cos(a-0.45),y2-L*Math.sin(a-0.45)],p2=[x2-L*Math.cos(a+0.45),y2-L*Math.sin(a+0.45)];
  return `<g id="${id}"${H(o.h)}><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${o.w||2.5}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${c}"/></g>`;};
const X=(id,x,y,r)=>`<g id="${id}" style="opacity:0"><circle cx="${x}" cy="${y}" r="${r||11}" fill="#E0566B" stroke="#0F1E33" stroke-width="2"/><path d="M${x-4.5} ${y-4.5} L${x+4.5} ${y+4.5} M${x+4.5} ${y-4.5} L${x-4.5} ${y+4.5}" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`;
const C=(id,k,x,y,s,h)=>`<g id="${id}" class="chr"${H(h)}><g transform="translate(${x},${y}) scale(${s})">${(window.DART||{})[k]||""}</g></g>`;
const LAB=p=>`${T(240,264,"",{id:p+"n",fs:14,fw:700,c:"#FFD36A"})}${T(240,286,"",{id:p+"d",fs:12.5,c:"#BFD3EE"})}`;
const SAY=(A,p,n,d)=>A.txt("#"+p+"n",n).txt("#"+p+"d",d||"");
const op=(svg,s,v)=>svg.querySelectorAll(s).forEach(e=>e.style.opacity=v);
const tx=(svg,s,v)=>svg.querySelectorAll(s).forEach(e=>e.textContent=v);
const Y="#FFD36A",OR="#F2A541",GR="#5FD39A",BL="#7FB8FF",PK="#F27D7D",PU="#B79CF2",MU="#9FB4D3",RED="#E0566B";
const END="กด ถัดไป → จนถึงขั้นสุดท้ายก่อน แล้วลองเลือก";

const bar=(svg,id,v,max,w)=>svg.querySelector("#"+id).setAttribute("width",Math.max(4,Math.round(w*Math.min(v,max)/max)));
const meter=(id,y,l,c)=>`${T(40,y+14,l,{fs:12,c:MU,a:"start"})}<rect x="170" y="${y}" width="270" height="20" rx="10" fill="rgba(255,255,255,.08)"/><rect id="${id}" x="170" y="${y}" width="10" height="20" rx="10" fill="${c}"/>`;
ANS.c15=[
{tp:"pot",t:"ระดับไฟของเตารีด",
 svg:`${[["อ่อน",GR],["ปานกลาง",Y],["แรง",OR],["แรงสุด",RED]].map((x,i)=>`<rect id="pl${i}" x="${40+i*102}" y="${150-i*28}" width="92" height="${40+i*28}" rx="10" fill="#13294A" stroke="${x[1]}" stroke-width="2"/>${T(86+i*102,180,x[0],{fs:12,c:x[1]})}`).join("")}
 ${T(240,40,"",{id:"pdt",fs:15,fw:700,c:Y})}${N("pq",240,226,360,"",{s:MU,fs:12,ht:28,tid:"pqt"})}${LAB("p")}`,
 steps:[
 {c:"บันได: <b>hydrocortisone</b> → triamcinolone → <b>mometasone · BMV</b> → <b>clobetasol</b>",run:A=>{SAY(A,"p","4 ระดับไฟ","");}},
 {c:"ลองเอง: เลือกตำแหน่งผื่น",run:A=>{SAY(A,"p","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"ผื่นที่",o:["หน้าทารก","ข้อพับผู้ใหญ่","ลำตัว eczema ปานกลาง","ฝ่ามือ plaque หนา"],v:3,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const L=[0,0,2,3][v];[0,1,2,3].forEach(i=>svg.querySelector("#pl"+i).setAttribute("fill",i===L?"#2A3F6B":"#13294A"));
   tx(svg,"#pdt",["Hydrocortisone 1%","Hydrocortisone · pimecrolimus","Betamethasone valerate · mometasone","Clobetasol 0.05%"][v]);
   tx(svg,"#pqt",["ระยะสั้น ทาบาง ๆ","ผิวบาง ดูดซึมมาก","≤ 4 สัปดาห์ แล้วลดลง","≤ 50 g/สัปดาห์"][v]);tx(svg,"#pn","");tx(svg,"#pd","");
   return ["<b>ผิวบาง + ทารก</b> → ไฟอ่อน","<b>ข้อพับ</b> → อ่อน หรือ calcineurin inhibitor","<b>ลำตัว</b> → แรง แล้ว step down","<b>ผิวหนา</b> → แรงสุด"][v];}}},

{tp:"safe",t:"ช้อนตวงยาทา",
 svg:`${meter("sm1",50,"ผิวฝ่อ",OR)}${meter("sm2",84,"HPA ถูกกด",RED)}${N("sq",240,150,360,"",{s:MU,fs:12.5,ht:30,tid:"sqt"})}${N("sw",240,200,360,"1 FTU ≈ 0.5 g · หน้าและคอ 2.5 FTU",{s:Y,fs:11.5,ht:26})}${LAB("s")}`,
 steps:[
 {c:"<b>FTU</b> = ยาจากหลอดยาวเท่าข้อปลายนิ้ว ≈ 0.5 g",run:A=>{SAY(A,"s","ช้อนตวง","");}},
 {c:"ลองเอง: ลากปริมาณ clobetasol ต่อสัปดาห์ (แบบจำลอง)",run:A=>{SAY(A,"s","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"Clobetasol (g/สัปดาห์)",min:10,max:120,step:10,v:30,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;bar(svg,"sm1",v,120,270);bar(svg,"sm2",Math.max(0,v-30),90,270);
   tx(svg,"#sqt",v>50?"เกิน 50 g: เสี่ยง Cushing's":"ไม่เกินขีดจำกัด");svg.querySelector("#sq rect").setAttribute("stroke",v>50?RED:GR);tx(svg,"#sn",v+" g");tx(svg,"#sd","");
   return `${v} g/สัปดาห์ · ขีดจำกัด <b>50 g</b> · ตัวเลขโดยประมาณ`;}}},

{tp:"tci",t:"ตัวล็อกสวิตช์โรงงาน IL-2",
 svg:`${N("t1",90,60,130,"Tacrolimus",{s:GR,fs:12,ht:28})}${AR("ta",156,60,196,60)}${N("t2",260,60,120,"FKBP-12",{s:BL,fs:12,ht:28})}${AR("tb",321,60,356,60)}${N("t3",410,60,110,"Calcineurin",{s:OR,fs:11.5,ht:28})}${X("tx",410,36,10)}
 <rect x="40" y="110" width="400" height="110" rx="16" fill="none" stroke="${PU}" stroke-width="2" stroke-dasharray="6 5"/>${T(240,132,"นิวเคลียส T-cell",{fs:11.5,c:PU})}
 ${N("t4",140,180,140,"NFAT ค้างนอก",{s:RED,fs:11.5,ht:28,h:1})}${N("t5",340,180,140,"ไม่มี IL-2",{s:GR,fs:12,ht:28,h:1})}${N("t6",240,232,300,"ผิวไม่ฝ่อ → ใช้ที่หน้า เปลือกตาได้",{s:Y,fs:11.5,ht:26,h:1})}${LAB("tc")}`,
 steps:[
 {c:"Tacrolimus จับ <b>FKBP-12</b> แล้ว complex ไปปิด <b>calcineurin</b>",run:A=>{A.on("#tx",400);SAY(A,"tc","ล็อกสวิตช์","");}},
 {c:"<b>NFAT</b> เข้านิวเคลียสไม่ได้ → T-cell ไม่สร้าง <b>IL-2</b>",run:A=>{A.on("#t4",300).on("#t5",300);SAY(A,"tc","โรงงานไม่เดิน","");}},
 {c:"ไม่ยุ่งกับ collagen → <b>ผิวไม่ฝ่อ</b> · ADR แสบช่วงแรก หน้าแดงกับสุรา",run:A=>{A.on("#t6",400);SAY(A,"tc","","");}}]},

{tp:"vd",t:"ผู้คุมโรงพิมพ์ผิว",
 svg:`${meter("dm1",50,"Plaque หนา",PK)}${meter("dm2",84,"Ca²⁺ ในเลือด",RED)}${N("dq",240,150,360,"",{s:MU,fs:12.5,ht:30,tid:"dqt"})}${N("dw",240,200,360,"ห้ามทาคู่ salicylic acid",{s:Y,fs:11.5,ht:26})}${LAB("d")}`,
 steps:[
 {c:"Calcipotriol จับ <b>VDR</b> → keratinocyte แบ่งตัวช้าลง plaque แบนลง",run:A=>{SAY(A,"d","ชะลอโรงพิมพ์","");}},
 {c:"ลองเอง: ลากปริมาณที่ทาต่อสัปดาห์ (แบบจำลอง)",run:A=>{SAY(A,"d","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"Calcipotriol (g/สัปดาห์)",min:0,max:200,step:20,v:60,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;bar(svg,"dm1",100-Math.min(70,v*0.7),100,270);bar(svg,"dm2",v>100?40+(v-100)*0.6:40,100,270);
   const hi=v>100;tx(svg,"#dqt",hi?"เกิน 100 g: Ca²⁺ สูง":"ปลอดภัย");svg.querySelector("#dq rect").setAttribute("stroke",hi?RED:GR);tx(svg,"#dn",v+" g");tx(svg,"#dd","");
   return `${v} g/สัปดาห์ · ขีดจำกัด <b>100 g</b> · ตัวเลขโดยประมาณ`;}}},

{tp:"ret",t:"ช่างทะลวงท่อรูขุมขน",
 svg:`<path d="M160 230 Q160 90 200 70 L280 70 Q320 90 320 230" fill="none" stroke="${BL}" stroke-width="4"/>${T(240,222,"รูขุมขน",{fs:12,c:BL})}${T(240,107,"เปิดแล้ว",{id:"plo",fs:12,c:GR,h:1})}
 <rect id="plug" x="205" y="80" width="70" height="44" rx="12" fill="${Y}" opacity=".85"/>${T(240,107,"อุดตัน",{id:"plt",fs:12,c:"#141a36"})}
 ${N("r1",80,60,120,"Retinoid",{s:GR,fs:12,ht:28,h:1})}${AR("ra",142,64,198,92,{h:1})}${N("r2",400,120,150,"สิวเห่อช่วงแรก",{s:OR,fs:11.5,ht:28,h:1})}${N("r3",400,180,150,"ไวแสง · ทาก่อนนอน",{s:Y,fs:11.5,ht:28,h:1})}${LAB("rt")}`,
 steps:[
 {c:"Keratinocyte ลอกมาอุดรูขุมขน → <b>สิวอุดตัน</b>",run:A=>{A.pulse("#plug");SAY(A,"rt","ท่ออุด","");}},
 {c:"Retinoid จับ <b>RAR</b> → เซลล์เจริญปกติ ไม่ลอกมาอุด",run:A=>{A.on("#r1",300).on("#ra",300).off("#plug",500).off("#plt",300).on("#plo",500);SAY(A,"rt","ทะลวงท่อ","");}},
 {c:"ช่วงแรก<b>สิวเห่อ</b> · ไวแสง · ผลใน 8–12 สัปดาห์",run:A=>{A.on("#r2",300).on("#r3",300);SAY(A,"rt","tretinoin แยกจาก BPO","tazarotene ห้ามตั้งครรภ์");}}]},

{tp:"acne",t:"ไฟที่ข้าศึกหลบไม่ได้",
 svg:`${meter("am1",50,"C. acnes",PK)}${meter("am2",84,"เชื้อดื้อยา",RED)}${N("aq",240,150,360,"",{s:MU,fs:12.5,ht:30,tid:"aqt"})}${LAB("a")}`,
 steps:[
 {c:"<b>BPO</b> สร้าง ROS ทำลายหลายเป้าหมาย → <b>เชื้อดื้อไม่ได้</b> · ยาฆ่าเชื้อทาดื้อได้",run:A=>{SAY(A,"a","สองอาวุธ","");}},
 {c:"ลองเอง: เลือกสูตรใช้ 6 เดือน (แบบจำลอง)",run:A=>{SAY(A,"a","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"สูตร",o:["Clindamycin เดี่ยว","Clindamycin + BPO","BPO เดี่ยว","Clindamycin + erythromycin"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;bar(svg,"am1",[60,25,40,75][v],100,270);bar(svg,"am2",[80,8,4,85][v],100,270);
   tx(svg,"#aqt",["เชื้อดื้อ สิวกลับมา","มาตรฐาน","ได้ผล ไม่ดื้อ","หักล้างกัน + ดื้อ"][v]);svg.querySelector("#aq rect").setAttribute("stroke",v===0||v===3?RED:GR);tx(svg,"#an","");tx(svg,"#ad","");
   return ["<b>ห้ามใช้ยาฆ่าเชื้อทาเดี่ยว</b>","<b>BPO คุ้มกัน</b> ไม่ให้ดื้อ","BPO ไม่ทำให้ดื้อ","<b>Clinda + erythro</b> หักล้าง"][v];}}},

{tp:"ros",t:"ไรตัวจิ๋วบนหน้า",
 svg:`<circle cx="130" cy="140" r="80" fill="#2A1F3D" stroke="${PK}" stroke-width="3"/>${T(130,236,"หน้า rosacea",{fs:12,c:PK})}
 ${[[100,110],[150,120],[120,160],[160,165],[95,150]].map((p,i)=>`<g id="dm${i}"><ellipse cx="${p[0]}" cy="${p[1]}" rx="9" ry="5" fill="${OR}"/></g>`).join("")}
 ${N("o1",360,70,180,"Ivermectin 1%",{s:GR,fs:12,ht:28,h:1})}${N("o2",360,120,180,"Metronidazole gel",{s:BL,fs:12,ht:28,h:1})}${N("o3",360,180,180,"ห้าม steroid หน้า",{s:RED,fs:12,ht:28,h:1})}${LAB("rs")}`,
 steps:[
 {c:"Rosacea: ตุ่มแดงตุ่มหนอง · <b>Demodex</b> เยอะ · <b>ไม่มีสิวอุดตัน</b>",run:A=>{A.pulse("#dm0");SAY(A,"rs","ไรชุมนุม","");}},
 {c:"<b>Ivermectin</b> เปิด Cl⁻ channel → ไรอัมพาตและตาย",run:A=>{A.on("#o1",300);[0,1,2,3,4].forEach(i=>A.off("#dm"+i,500));SAY(A,"rs","ยาสลบไร","1% วันละครั้ง");}},
 {c:"<b>Metronidazole</b> ลดอักเสบ · ไม่ช่วย flushing · <b>ห้าม steroid หน้า</b>",run:A=>{A.on("#o2",300).on("#o3",300);SAY(A,"rs","ถังดับไฟ","");}}]},

{tp:"scab",t:"กวาดทั้งบ้านสองรอบ",
 svg:`${meter("cm1",50,"ตัวไรในบ้าน",PK)}${meter("cm2",84,"กลับมาเป็นซ้ำ",RED)}${N("cq",240,150,360,"",{s:MU,fs:12.5,ht:30,tid:"cqt"})}${N("cw",240,200,360,"5% คอลงไป · ล้างหลัง 8–14 h",{s:Y,fs:11.5,ht:26})}${LAB("c")}`,
 steps:[
 {c:"Permethrin เปิด <b>Na⁺ channel</b> ค้าง → ไรอัมพาต · แต่<b>ไข่</b>ยังฟักได้",run:A=>{SAY(A,"c","ไข่รอดรอบแรก","");}},
 {c:"ลองเอง: เลือกวิธีรักษา (แบบจำลอง)",run:A=>{SAY(A,"c","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"วิธี",o:["ทาครั้งเดียว","ทา 2 ครั้ง ห่าง 7 วัน · ทั้งบ้าน","ทา 2 ครั้ง · คนอื่นไม่ทา","ทาเฉพาะจุดที่คัน"],v:1,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;bar(svg,"cm1",[30,3,25,70][v],100,270);bar(svg,"cm2",[60,5,80,95][v],100,270);
   tx(svg,"#cqt",["ไข่ฟัก กลับมาเป็น","หาย · คันต่อได้ 2–4 สัปดาห์","ติดกลับจากคนในบ้าน","ไรอยู่ทั่วตัว"][v]);svg.querySelector("#cq rect").setAttribute("stroke",v===1?GR:RED);tx(svg,"#cn","");tx(svg,"#cd","");
   return ["ต้อง<b>ทาซ้ำ 7 วัน</b>","<b>ถูกต้อง</b>","ต้อง<b>รักษาทั้งบ้าน</b>","ต้องทา<b>คอลงไปทั้งตัว</b>"][v];}}},

{tp:"fung",t:"สองด่านของ ergosterol",
 svg:`${N("f1",80,60,120,"Squalene",{s:Y,fs:12,ht:28})}${AR("fa",142,60,186,60)}${N("f2",250,60,120,"Lanosterol",{s:OR,fs:12,ht:28})}${AR("fb",312,60,356,60)}${N("f3",410,60,110,"Ergosterol",{s:GR,fs:12,ht:28})}
 ${X("fx1",164,40,10)}${X("fx2",334,40,10)}${N("k1",120,130,190,"Terbinafine",{s:PU,fs:12,ht:28,h:1})}${N("k2",360,130,190,"Ketoconazole ทา",{s:BL,fs:12,ht:28,h:1})}
 ${N("k3",120,184,190,"เล็บ · ตรวจ LFT",{s:PU,fs:11.5,ht:26,h:1})}${N("k4",360,184,190,"รังแค · เกลื้อน",{s:BL,fs:11.5,ht:26,h:1})}${LAB("fg")}`,
 steps:[
 {c:"เชื้อราสร้าง <b>ergosterol</b> เป็นผนังเยื่อหุ้ม",run:A=>{SAY(A,"fg","สองด่าน","");}},
 {c:"<b>Terbinafine</b> ปิด squalene epoxidase → squalene สะสมเป็นพิษ (fungicidal)",run:A=>{A.on("#fx1",300).on("#k1",300).on("#k3",300);SAY(A,"fg","ด่านแรก","CYP2D6 ↓ · รับรสผิดปกติ");}},
 {c:"<b>Ketoconazole</b> ปิด CYP51 · ทาและ shampoo · ชนิดกินไม่ใช้แล้ว",run:A=>{A.on("#fx2",300).on("#k2",300).on("#k4",300);SAY(A,"fg","ด่านที่สอง","");}}]},

{tp:"ddi",t:"สารเคมีในขวดเดียว",
 svg:`${N("g1",120,60,190,"",{s:BL,fs:12,ht:30,tid:"g1t"})}${T(240,66,"+",{fs:20,c:MU})}${N("g2",360,60,190,"",{s:OR,fs:12,ht:30,tid:"g2t"})}
 ${N("gq",240,130,380,"",{s:MU,fs:12.5,ht:30,tid:"gqt"})}${N("gw",240,186,380,"",{s:GR,fs:12,ht:28,tid:"gwt"})}${LAB("g")}`,
 steps:[
 {c:"ยาทาบางคู่<b>ทำปฏิกิริยากันบนผิว</b>",run:A=>{SAY(A,"g","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"คู่ยา",o:["BPO + tretinoin","Salicylic + calcipotriol","BPO + dapsone gel","Clindamycin + erythromycin","Tacrolimus + สุรา"],v:0,go:0,
  set:(svg,v)=>{const D=[["BPO","Tretinoin","Tretinoin ถูกออกซิไดซ์","ทาคนละเวลา หรือ adapalene"],["Salicylic acid","Calcipotriol","Calcipotriol ถูกทำลาย","ไม่ทาพร้อมกัน"],["BPO","Dapsone gel","ผิวเป็นสีส้ม","ทาคนละเวลา"],["Clindamycin","Erythromycin","หักล้างกัน","เลือกตัวเดียว + BPO"],["Tacrolimus","สุรา","หน้าแดง","เลี่ยงสุรา"]][v];
   tx(svg,"#g1t",D[0]);tx(svg,"#g2t",D[1]);tx(svg,"#gqt",D[2]);tx(svg,"#gwt",D[3]);svg.querySelector("#gq rect").setAttribute("stroke",RED);tx(svg,"#gn","");tx(svg,"#gd","");
   return `<b>${D[0]} + ${D[1]}</b> → ${D[2]}`;}}},

{tp:"name",t:"ต่อจิ๊กซอว์ชื่อยาผิวหนัง",
 svg:`${[0,1,2].map(i=>`<g id="m${i}"><rect x="${30+i*142}" y="52" width="136" height="54" rx="12" fill="#13294A" stroke="${[BL,Y,GR][i]}" stroke-width="3"/><text id="mp${i}" x="${98+i*142}" y="86" font-size="20" font-weight="700" fill="${[BL,Y,GR][i]}" text-anchor="middle">${["clo","beta","sol"][i]}</text></g><g id="me${i}" style="opacity:0">${AR("ma"+i,98+i*142,112,98+i*142,134,{c:[BL,Y,GR][i]})}<text id="mt${i}" x="${98+i*142}" y="152" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">${["chloro","beta","-sol steroid"][i]}</text></g>`).join("")}
 <g id="mr" style="opacity:0"><rect x="40" y="176" width="400" height="56" rx="14" fill="#0B1626" stroke="${OR}" stroke-width="2"/><text id="mr1" x="240" y="200" font-size="13.5" font-weight="700" fill="${OR}" text-anchor="middle">Corticosteroid แรงสุด</text><text id="mr2" x="240" y="221" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">≤ 50 g/สัปดาห์ · ห้ามเด็ก &lt; 12</text></g>
 ${T(240,34,"Clobetasol",{id:"mh",fs:17,fw:700})}${LAB("nm")}`,
 steps:[
 {c:"แยกชื่อเป็นชิ้น",run:A=>{A.pulse("#m2");SAY(A,"nm","ขั้นที่ 1 · แยกชิ้น","");}},
 {c:"แปลแต่ละชิ้น",run:A=>{A.on("#me0").later(350,A=>A.on("#me1")).later(700,A=>A.on("#me2"));SAY(A,"nm","ขั้นที่ 2 · แปลความหมาย","");}},
 {c:"จากชื่อ เดา<b>กลุ่มและจุดจำ</b>",run:A=>{A.on("#mr",700);SAY(A,"nm","ขั้นที่ 3 · เดาผล","");}},
 {c:"ลองเอง: เลือกชื่ออื่น เดาก่อนอ่านเฉลย",run:A=>{SAY(A,"nm","ลองเดาก่อน","");}}],
 ctl:{k:"pick",l:"เลือกชื่อ",o:["Clobetasol","Tacrolimus","Calcipotriol","Tazarotene","Terbinafine"],v:0,go:3,
  set:(svg,v,live,cur)=>{const D=[["Clobetasol",["clo","beta","sol"],["chloro","beta","-sol steroid"],"Corticosteroid แรงสุด","≤ 50 g/สัปดาห์ · ห้ามเด็ก < 12","= class I steroid"],
   ["Tacrolimus",["tac","ro","limus"],["Tsukuba","macrolide","-limus"],"Calcineurin inhibitor","ไม่ทำผิวฝ่อ · หน้าแดงกับสุรา","= calcineurin inhibitor"],
   ["Calcipotriol",["calci","potri","ol"],["calciferol","vit D","-ol"],"Vitamin D analog","≤ 100 g/สัปดาห์ · ห้ามคู่ salicylic","= vitamin D analog"],
   ["Tazarotene",["taza","ro","tene"],["ชื่อเฉพาะ","retinoid","-arotene"],"Retinoid ทา","Category X · psoriasis + สิว","= retinoid"],
   ["Terbinafine",["ter","bin","afine"],["ชื่อเฉพาะ","naphthalene","allylamine"],"Allylamine antifungal","เล็บ 12 สัปดาห์ · ตรวจ LFT","= allylamine"]][cur===3?v:0];
   tx(svg,"#mh",D[0]);[0,1,2].forEach(i=>{tx(svg,"#mp"+i,D[1][i]);tx(svg,"#mt"+i,D[2][i]);});tx(svg,"#mr1",D[3]);tx(svg,"#mr2",D[4]);return cur===3?`<b>${D[0]}</b> ${D[5]}`:END;}}}
];
})();
