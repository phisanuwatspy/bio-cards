/* DRUG CITY · 11 Eye · แอนิเมชันหัวข้อ */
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
const EYE=`<circle cx="240" cy="110" r="88" fill="#13294A" stroke="${BL}" stroke-width="2"/><ellipse cx="240" cy="110" rx="26" ry="42" fill="#2B4A78" stroke="${MU}" stroke-width="2"/>`;
ANS.c11=[
{tp:"aq",t:"อ่างน้ำที่ก๊อกเปิดตลอด",
 svg:`${N("q1",90,50,140,"Ciliary epithelium",{s:BL,fs:11.5,ht:28})}${P("qf","M150 60 C220 70 300 70 360 60")}${N("q2",400,50,140,"Trabecular",{s:GR,fs:12,ht:28,tid:"q2t"})}
 ${N("q3",400,108,140,"Uveoscleral",{s:PU,fs:12,ht:26})}${N("q4",90,108,140,"Optic nerve",{s:Y,fs:12,ht:26,tid:"q4t"})}
 ${meter("qb",160,"IOP",GR)}${N("qq",240,212,330,"",{s:MU,fs:12,ht:28,tid:"qqt"})}${LAB("q")}`,
 steps:[
 {c:"<b>Ciliary epithelium</b> สร้าง aqueous → ออกทาง <b>trabecular</b> (หลัก) และ <b>uveoscleral</b>",run:A=>{A.flow("qf",{n:4,col:BL,r:5,ms:1700,loop:true});SAY(A,"q","ก๊อกและท่อระบาย","");}},
 {c:"ลองเอง: เลือกภาวะ ดู IOP (ตัวเลขโดยประมาณ)",run:A=>{SAY(A,"q","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"ภาวะ",o:["ปกติ","Open-angle glaucoma","Acute angle-closure"],v:1,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const iop=[15,28,55][v];bar(svg,"qb",iop,60,270);svg.querySelector("#qb").setAttribute("fill",v===2?RED:v?OR:GR);
   tx(svg,"#q2t",["Trabecular","Trabecular ตันช้า ๆ","มุมถูก iris ปิด"][v]);tx(svg,"#q4t",["Optic nerve","Optic nerve เสียช้า ๆ","ปวดตา ตามัว"][v]);
   tx(svg,"#qqt",["ระบายทันการสร้าง","ไม่มีอาการ · ยาแรก PG analog","ฉุกเฉิน · acetazolamide + เลเซอร์"][v]);tx(svg,"#qn",`IOP ~${iop} mmHg`);tx(svg,"#qd","");
   return ["ปกติ ~10–21 mmHg","<b>Open-angle</b>: ทางออกตันช้า ๆ ลานสายตาแคบ","<b>Angle-closure</b>: iris ปิดมุม IOP พุ่ง"][v];}}},

{tp:"bb",t:"น้ำที่รั่วลงท่อ",
 svg:`${N("b1",80,50,110,"หยอดตา",{s:Y,fs:12,ht:28})}${AR("ba1",80,66,80,96)}${N("b2",80,114,130,"ท่อน้ำตา",{s:BL,fs:12,ht:28,tid:"b2t"})}${AR("ba2",146,114,196,114)}${N("b3",260,114,120,"เยื่อบุจมูก",{s:PU,fs:12,ht:28})}${AR("ba3",321,114,356,114)}${N("b4",410,114,100,"ปอด หัวใจ",{s:RED,fs:12,ht:28})}
 ${meter("bm",162,"timolol ในเลือด",OR)}${N("bq",240,214,330,"",{s:MU,fs:12,ht:28,tid:"bqt"})}${LAB("b")}`,
 steps:[
 {c:"Timolol ลดการสร้าง aqueous · แต่ยา<b>ไหลลงท่อน้ำตา → จมูก</b> แล้วเข้าเลือด<b>ไม่ผ่านตับ</b>",run:A=>{SAY(A,"b","ยาหนีออกจากตา","");}},
 {c:"ลองเอง: เลือกวิธีหยอด (แบบจำลอง)",run:A=>{SAY(A,"b","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"หลังหยอด",o:["กระพริบตาทันที","หลับตากดหัวตา 1–2 นาที"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;bar(svg,"bm",v?35:100,100,270);svg.querySelector("#bm").setAttribute("fill",v?GR:RED);tx(svg,"#b2t",v?"ท่อน้ำตาถูกปิด":"ท่อน้ำตา");
   tx(svg,"#bqt",v?"ยาอยู่ในตานานขึ้น ADR ลด":"หอบหืด: หลอดลมเกร็ง");tx(svg,"#bn",v?"ดูดซึมลดลงมาก":"ดูดซึมเต็มที่");tx(svg,"#bd","");
   return v?"<b>Punctal occlusion</b>: ลดยาเข้าเลือด และยาอยู่ในตานานขึ้น":"กระพริบ = ปั๊มยาลงท่อน้ำตา · <b>ห้าม timolol ในหอบหืด</b>";}}},

{tp:"pg",t:"เปิดประตูหลังบ้าน",
 svg:`${EYE}${N("g1",240,110,120,"FP receptor",{s:PK,fs:12,ht:28})}${P("gf","M290 110 C330 150 360 180 410 200")}${N("g2",410,224,140,"Uveoscleral",{s:GR,fs:12,ht:26,h:1})}
 ${N("g3",90,40,150,"ม่านตาสีเข้มถาวร",{s:OR,fs:11.5,ht:26,h:1})}${N("g4",90,200,150,"ขนตายาว ตาแดง",{s:Y,fs:11.5,ht:26,h:1})}${LAB("g")}`,
 steps:[
 {c:"Latanoprost กระตุ้น <b>FP receptor</b> ที่ ciliary muscle",run:A=>{A.pulse("#g1");SAY(A,"g","ปลุกประตูหลังบ้าน","วันละครั้งก่อนนอน");}},
 {c:"ปรับ matrix → aqueous ไหลออกทาง <b>uveoscleral</b> มากขึ้น · ยาแรกของ open-angle",run:A=>{A.flow("gf",{n:4,col:GR,r:5,ms:1600,loop:true});A.on("#g2",400);SAY(A,"g","ระบายเพิ่ม","ลด IOP แรง");}},
 {c:"ADR: <b>ม่านตาสีเข้มถาวร</b> · ขนตายาว · ตาแดง (bimatoprost มากสุด)",run:A=>{A.on("#g3",400).on("#g4",400);SAY(A,"g","ผลพลอยได้","ห้ามใช้ 2 ตัวพร้อมกัน");}}]},

{tp:"cai",t:"ปั๊มที่ใช้เหรียญ bicarbonate",
 svg:`${N("c1",120,50,190,"Carbonic anhydrase",{s:BL,fs:11.5,ht:28,tid:"c1t"})}${AR("ca",215,50,275,50)}${N("c2",360,50,150,"HCO₃⁻ → aqueous",{s:GR,fs:11.5,ht:28})}${X("cx",120,30,10)}
 ${meter("cb1",104,"ลด IOP",GR)}${meter("cb2",138,"K⁺ ต่ำ · ชา",OR)}${meter("cb3",172,"แสบ ขมในปาก",Y)}${N("cq",240,218,330,"",{s:MU,fs:12,ht:28,tid:"cqt"})}${LAB("c")}`,
 steps:[
 {c:"Carbonic anhydrase สร้าง <b>HCO₃⁻</b> → Na⁺ และน้ำตามไปเป็น aqueous",run:A=>{SAY(A,"c","ปั๊มใช้เหรียญ","");}},
 {c:"ลองเอง: เลือก CAI (แบบจำลอง)",run:A=>{A.on("#cx",400);SAY(A,"c","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"CAI",o:["Dorzolamide หยอด","Brinzolamide หยอด","Acetazolamide กิน"],v:2,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;bar(svg,"cb1",[20,20,40][v],50,270);bar(svg,"cb2",[3,3,40][v],50,270);bar(svg,"cb3",[35,15,5][v],50,270);svg.querySelector("#cb2").setAttribute("fill",v===2?RED:OR);
   tx(svg,"#c1t",["CA ที่ตา","CA ที่ตา","CA ทั้งร่างกาย"][v]);tx(svg,"#cqt",["2% TID · BID คู่ timolol","suspension เขย่า · ตาพร่า","500 mg ใน angle-closure"][v]);
   tx(svg,"#cn",["ยาเสริม","แสบน้อยกว่า","ใช้ฉุกเฉิน"][v]);tx(svg,"#cd","ทุกตัว: ห้ามแพ้ sulfonamide");
   return ["<b>Dorzolamide</b>: แสบ ขมในปาก","<b>Brinzolamide</b>: pH ใกล้น้ำตา แสบน้อย","<b>Acetazolamide</b>: แรงกว่า แต่ acidosis K⁺ ต่ำ ชา นิ่ว"][v];}}},

{tp:"a2",t:"หรี่ก๊อกน้ำ",
 svg:`${N("a1",120,50,170,"Brimonidine",{s:PU,fs:12,ht:28})}${AR("aa1",120,66,120,96)}${N("a2",120,114,170,"α₂ → cAMP ลด",{s:BL,fs:12,ht:28})}${AR("aa2",120,130,120,160)}${N("a3",120,178,170,"aqueous ลด",{s:GR,fs:12,ht:28})}
 <rect x="290" y="40" width="160" height="160" rx="22" fill="#13294A" stroke="${MU}" stroke-width="2"/>${T(370,64,"สมองทารก",{fs:12,c:MU})}${P("af2","M210 114 H330")}
 ${N("a4",370,120,130,"กด CNS",{s:RED,fs:12,ht:28,h:1})}${N("a5",370,168,130,"หยุดหายใจ",{s:RED,fs:12,ht:28,h:1})}${LAB("a")}`,
 steps:[
 {c:"Brimonidine กระตุ้น <b>α₂</b> (Gi) → cAMP ลด → <b>สร้าง aqueous น้อยลง</b>",run:A=>{SAY(A,"a","หรี่ก๊อก","0.2% BID–TID");}},
 {c:"ในทารก ยา<b>ผ่าน BBB</b> → กด CNS",run:A=>{A.flow("af2",{n:3,col:PU,r:5,ms:1500,loop:true});A.on("#a4",400);SAY(A,"a","ข้ามไปถึงสมอง","");}},
 {c:"→ <b>หยุดหายใจ</b> · ห้ามเด็ก < 2 ปี · apraclonidine ไม่ผ่าน BBB ใช้ระยะสั้นรอบเลเซอร์",run:A=>{A.on("#a5",400);SAY(A,"a","ห้ามทารก","ระวัง MAOI");}}]},

{tp:"acg",t:"ผ้าม่านหย่อนปิดท่อ",
 svg:`<path id="ir" d="M120 140 Q240 70 360 140" fill="none" stroke="${PK}" stroke-width="10" stroke-linecap="round"/>${T(240,64,"iris",{fs:12,c:PK})}
 <rect x="360" y="120" width="60" height="40" rx="10" fill="#13294A" stroke="${GR}" stroke-width="2"/>${T(390,180,"มุมตา",{fs:11.5,c:GR})}${X("ix",380,140,10)}
 ${N("im",240,212,200,"IOP ~55 mmHg",{s:RED,fs:12.5,ht:28,tid:"imt"})}${N("iq",240,30,340,"",{s:MU,fs:12,ht:26,tid:"iqt"})}${LAB("i")}`,
 steps:[
 {c:"Iris ดันมาปิด<b>มุมตา</b> → IOP พุ่ง · ปวดตา ตาแดง เห็นรัศมีรอบไฟ คลื่นไส้",run:A=>{A.on("#ix",400);A.txt("#iqt","ฉุกเฉิน: angle-closure");SAY(A,"i","ม่านปิดท่อ","");}},
 {c:"<b>Acetazolamide</b> IV/กิน + ยาหยอดลด IOP → ลดการสร้าง",run:A=>{A.txt("#iqt","Acetazolamide 500 mg · timolol");SAY(A,"i","ลดก๊อก","");}},
 {c:"<b>Pilocarpine</b> บีบ iris sphincter → ดึงม่านให้ตึง เปิดมุม",run:A=>{A.txt("#iqt","Pilocarpine 1–2%");SAY(A,"i","ดึงม่าน","ปวดคิ้ว มองมืด");}},
 {c:"<b>Mannitol</b> 1–2 g/kg IV ดึงน้ำจาก vitreous · ระวังหัวใจล้มเหลว",run:A=>{A.txt("#iqt","Mannitol IV 30–60 นาที");SAY(A,"i","ฟองน้ำดูดน้ำ","");}},
 {c:"สุดท้าย <b>เลเซอร์ iridotomy</b> เจาะรูให้น้ำผ่าน",run:A=>{A.off("#ix",300);A.txt("#iqt","Laser iridotomy");A.txt("#imt","IOP กลับสู่ปกติ");SAY(A,"i","แก้ที่ต้นเหตุ","");}}]},

{tp:"myd",t:"กล้ามวงแหวนกับซี่ล้อ",
 svg:`<circle cx="160" cy="120" r="90" fill="#7A5A2F" stroke="${MU}" stroke-width="2"/>${[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>{const a=i*Math.PI/6;return `<line x1="${160+42*Math.cos(a)}" y1="${120+42*Math.sin(a)}" x2="${160+86*Math.cos(a)}" y2="${120+86*Math.sin(a)}" stroke="#C9A36B" stroke-width="3"/>`}).join("")}
 <circle id="pu" cx="160" cy="120" r="30" fill="#05080F"/><circle id="sp" cx="160" cy="120" r="36" fill="none" stroke="${PK}" stroke-width="5"/>
 ${N("m1",360,60,190,"",{s:MU,fs:12,ht:28,tid:"m1t"})}${N("m2",360,110,190,"",{s:MU,fs:12,ht:28,tid:"m2t"})}${N("m3",360,160,190,"",{s:MU,fs:12,ht:28,tid:"m3t"})}${LAB("y")}`,
 steps:[
 {c:"ม่านตามีกล้าม <b>วงแหวน</b> (sphincter ใช้ ACh) และ<b>ซี่ล้อ</b> (dilator ใช้ α₁) · ciliary muscle คุมการมองใกล้",run:A=>{SAY(A,"y","สองชุดกล้าม","");}},
 {c:"ลองเอง: เลือกยา ดูม่านตาและการมองใกล้",run:A=>{SAY(A,"y","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"ยา",o:["ไม่มียา","Tropicamide","Phenylephrine","Tropicamide + phenylephrine","Pilocarpine"],v:3,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const r=[30,50,46,62,14][v];svg.querySelector("#pu").setAttribute("r",r);svg.querySelector("#sp").setAttribute("r",r+6);
   tx(svg,"#m1t",`ม่านตา ${["ปกติ","ขยาย","ขยาย","ขยายเต็มที่","หด"][v]}`);tx(svg,"#m2t",`มองใกล้ ${["ได้","พร่า","ได้","พร่า","เกร็ง"][v]}`);tx(svg,"#m3t",["—","4–6 h","ไม่มี cycloplegia","ตรวจจอตา","เปิดมุมตา"][v]);
   tx(svg,"#yn",["","antimuscarinic","α₁ agonist","สองกลไกเสริมกัน","muscarinic agonist"][v]);tx(svg,"#yd",v&&v<4?"ห้ามมุมตาแคบ":"");
   return ["ปกติ","<b>Tropicamide</b>: ปิดวงแหวน + ciliary → ขยาย พร่าใกล้","<b>Phenylephrine</b>: ดึงซี่ล้อ → ขยาย ไม่มี cycloplegia","คู่กัน = ขยายเต็มที่สำหรับตรวจจอตา","<b>Pilocarpine</b>: บีบวงแหวน → ม่านตาหด"][v];}}},

{tp:"atr",t:"ล็อกม่านตาทั้งสัปดาห์",
 svg:`${meter("tm1",50,"ม่านตาขยาย",PK)}${meter("tm2",84,"มองใกล้ไม่ได้",OR)}${meter("tm3",118,"ระยะ (วัน)",BL)}${N("tq",240,180,340,"",{s:MU,fs:12,ht:28,tid:"tqt"})}${LAB("t")}`,
 steps:[
 {c:"Atropine ปิด muscarinic ไม่เลือก · ฤทธิ์ที่ตาอยู่ <b>7–14 วัน</b>",run:A=>{SAY(A,"t","ยาวที่สุด","");}},
 {c:"ลองเอง: เลือกการใช้",run:A=>{SAY(A,"t","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"การใช้",o:["0.01% คุมสายตาสั้น","1% uveitis","1% ตาขี้เกียจ"],v:1,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;bar(svg,"tm1",[10,90,90][v],100,270);bar(svg,"tm2",[8,90,90][v],100,270);bar(svg,"tm3",[1,14,14][v],14,270);
   tx(svg,"#tqt",["หยอดก่อนนอนทุกคืน","กัน synechiae · คลาย ciliary spasm","หยอดตาดีวันหยุด บังคับใช้ตาอ่อน"][v]);tx(svg,"#tn",["ผลข้างเคียงน้อย","ตาพร่า แพ้แสง","penalization"][v]);tx(svg,"#td","เด็ก: ระวังร้อน แห้ง แดง สับสน");
   return ["<b>0.01%</b>: ชะลอสายตาสั้นเด็ก","<b>1%</b> uveitis: ลดปวด กัน iris ติด lens","<b>1%</b> ตาขี้เกียจ: ทำให้ตาดีมองไม่ชัด"][v];}}},

{tp:"abx",t:"เลือกยาตามเชื้อที่คาด",
 svg:`${N("x1",240,50,300,"",{s:MU,fs:12.5,ht:30,tid:"x1t"})}${AR("xa",240,68,240,100)}${N("x2",240,120,300,"",{s:GR,fs:13,ht:32,tid:"x2t"})}${N("x3",240,176,340,"",{s:MU,fs:12,ht:28,tid:"x3t"})}${LAB("x")}`,
 steps:[
 {c:"ยาฆ่าเชื้อหยอดตาเลือกตาม<b>เชื้อที่คาด</b> และ<b>ใคร</b>เป็นผู้ป่วย",run:A=>{A.txt("#x1t","สถานการณ์");A.txt("#x2t","ยา");SAY(A,"x","ดูสถานการณ์ก่อน","");}},
 {c:"ลองเอง: เลือกสถานการณ์",run:A=>{SAY(A,"x","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"สถานการณ์",o:["แผลกระจกตาจากคอนแทคเลนส์","ทารกแรกเกิด","Blepharitis","Conjunctivitis Gram-negative"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;tx(svg,"#x1t",["คอนแทคเลนส์ + แผลกระจกตา","ทารกแรกเกิด","Blepharitis","Conjunctivitis Gram-negative"][v]);
   tx(svg,"#x2t",["Fluoroquinolone หยอด","Erythromycin ขี้ผึ้ง","Erythromycin ขี้ผึ้ง","Tobramycin หยอด"][v]);
   tx(svg,"#x3t",["q15–30 นาที → q1h · Pseudomonas","ป้ายครั้งเดียวหลังคลอด","ป้ายก่อนนอน (ตาพร่า)","q4h · ใช้นาน punctate keratitis"][v]);tx(svg,"#xn","");tx(svg,"#xd","ยาหลายตัว: เว้น 5 นาที ขี้ผึ้งหลังสุด");
   return ["<b>Pseudomonas</b> ชอบคอนแทคเลนส์ → FQ","อ่อนโยนต่อทารก → <b>erythromycin</b>","ขี้ผึ้งเกาะขอบเปลือกตา","Aminoglycoside → <b>Gram-negative</b>"][v];}}},

{tp:"inf",t:"ดับไฟแรงจนท่อตัน",
 svg:`${N("f1",130,50,200,"Prednisolone acetate",{s:OR,fs:11.5,ht:28})}${N("f2",360,50,180,"Ketorolac",{s:BL,fs:12,ht:28})}
 ${N("f3",130,104,200,"IOP สูง",{s:RED,fs:12,ht:26,h:1})}${N("f4",130,144,200,"Herpes กำเริบ",{s:RED,fs:12,ht:26,h:1})}${N("f5",130,184,200,"ต้อกระจก",{s:OR,fs:12,ht:26,h:1})}
 ${N("f6",360,104,180,"กัน CME",{s:GR,fs:12,ht:26,h:1})}${N("f7",360,144,180,"กระจกตาละลาย",{s:RED,fs:12,ht:26,h:1})}${LAB("f")}`,
 steps:[
 {c:"<b>Prednisolone acetate</b> ซึมผ่านกระจกตาดี → uveitis อักเสบหลังผ่าตัด · เขย่าก่อนหยอด",run:A=>{A.pulse("#f1");SAY(A,"f","ดับไฟแรง","");}},
 {c:"ADR: <b>IOP สูง</b> · <b>herpes keratitis กำเริบ</b> · ต้อกระจก → ห้ามจ่ายโดยไม่ตรวจ slit-lamp",run:A=>{A.on("#f3",300).on("#f4",300).on("#f5",300);SAY(A,"f","ท่อตันและปลุกไวรัส","ใช้นานวัด IOP");}},
 {c:"<b>Ketorolac</b>: ปวดอักเสบหลังผ่าตัด · <b>กัน cystoid macular edema</b>",run:A=>{A.on("#f6",400);SAY(A,"f","NSAID หยอดตา","QID 2 สัปดาห์");}},
 {c:"Ketorolac ใช้นาน → <b>กระจกตาละลาย</b> · คู่ steroid ยิ่งแผลหายช้า",run:A=>{A.on("#f7",400);SAY(A,"f","หยุดถ้าผิวกระจกตาเสีย","");}}]},

{tp:"name",t:"ต่อจิ๊กซอว์ชื่อยาตา",
 svg:`${[0,1,2].map(i=>`<g id="m${i}"><rect x="${30+i*142}" y="52" width="136" height="54" rx="12" fill="#13294A" stroke="${[BL,Y,GR][i]}" stroke-width="3"/><text id="mp${i}" x="${98+i*142}" y="86" font-size="20" font-weight="700" fill="${[BL,Y,GR][i]}" text-anchor="middle">${["latano","","prost"][i]}</text></g><g id="me${i}" style="opacity:0">${AR("ma"+i,98+i*142,112,98+i*142,134,{c:[BL,Y,GR][i]})}<text id="mt${i}" x="${98+i*142}" y="152" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">${["ชื่อเฉพาะ","—","PG analog"][i]}</text></g>`).join("")}
 <g id="mr" style="opacity:0"><rect x="40" y="176" width="400" height="56" rx="14" fill="#0B1626" stroke="${OR}" stroke-width="2"/><text id="mr1" x="240" y="200" font-size="13.5" font-weight="700" fill="${OR}" text-anchor="middle">เพิ่ม uveoscleral outflow</text><text id="mr2" x="240" y="221" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">ม่านตาเข้มถาวร · ก่อนนอน</text></g>
 ${T(240,34,"Latanoprost",{id:"mh",fs:17,fw:700})}${LAB("nm")}`,
 steps:[
 {c:"แยกชื่อเป็นชิ้น หา<b>คำลงท้าย</b>",run:A=>{A.pulse("#m2");SAY(A,"nm","ขั้นที่ 1 · แยกชิ้น","");}},
 {c:"แปลคำลงท้ายเป็น<b>กลุ่มยา</b>",run:A=>{A.on("#me0").later(350,A=>A.on("#me1")).later(700,A=>A.on("#me2"));SAY(A,"nm","ขั้นที่ 2 · แปลความหมาย","");}},
 {c:"จากกลุ่ม เดา<b>กลไกและ ADR</b>",run:A=>{A.on("#mr",700);SAY(A,"nm","ขั้นที่ 3 · เดาผล","");}},
 {c:"ลองเอง: เลือกยาตัวอื่น เดาก่อนอ่านเฉลย",run:A=>{SAY(A,"nm","ลองเดาก่อน","");}}],
 ctl:{k:"pick",l:"เลือกชื่อยา",o:["Latanoprost","Timolol","Dorzolamide","Brimonidine","Moxifloxacin","Ketorolac"],v:0,go:3,
  set:(svg,v,live,cur)=>{const D=[["Latanoprost",["latano","","prost"],["ชื่อเฉพาะ","—","PG analog"],"เพิ่ม uveoscleral outflow","ม่านตาเข้มถาวร · ก่อนนอน","-prost = PG analog"],
   ["Timolol",["tim","","olol"],["ชื่อเฉพาะ","—","β-blocker"],"ลดการสร้าง aqueous","ห้ามหอบหืด · กดหัวตา","-olol = β-blocker"],
   ["Dorzolamide",["dor","","zolamide"],["ชื่อเฉพาะ","—","CAI"],"ยับยั้ง carbonic anhydrase","แพ้ sulfonamide · ขมในปาก","-zolamide = CAI"],
   ["Brimonidine",["brimo","","nidine"],["ชื่อเฉพาะ","—","α₂ agonist"],"ลดการสร้าง aqueous","ห้ามเด็ก < 2 ปี","-nidine = α₂ agonist"],
   ["Moxifloxacin",["moxi","flox","acin"],["ชื่อเฉพาะ","fluoro","quinolone"],"ยับยั้ง DNA gyrase","แผลกระจกตาจากคอนแทคเลนส์","-floxacin = fluoroquinolone"],
   ["Ketorolac",["keto","","rolac"],["ชื่อเฉพาะ","—","NSAID"],"ลด PG ในตา","กัน CME · กระจกตาละลาย","-rolac = NSAID"]][cur===3?v:0];
   tx(svg,"#mh",D[0]);[0,1,2].forEach(i=>{tx(svg,"#mp"+i,D[1][i]);tx(svg,"#mt"+i,D[2][i]);});tx(svg,"#mr1",D[3]);tx(svg,"#mr2",D[4]);return cur===3?`<b>${D[0]}</b>: ${D[5]}`:END;}}}
];
})();
