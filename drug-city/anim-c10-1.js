/* DRUG CITY · 10 Neurology · แอนิเมชันหัวข้อ */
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
ANS.c10=[
{tp:"ach",t:"อุดรูรั่วถัง ACh",
 svg:`<rect x="40" y="30" width="160" height="70" rx="18" fill="#13294A" stroke="${BL}" stroke-width="2"/>${T(120,58,"neuron ที่เหลือ",{fs:12})}${T(120,78,"ปล่อย ACh",{fs:11.5,c:MU})}
 <rect x="280" y="30" width="160" height="70" rx="18" fill="#13294A" stroke="${GR}" stroke-width="2"/>${T(360,58,"neuron รับ",{fs:12})}${T(360,78,"ความจำ",{fs:11.5,c:MU})}
 ${P("af","M200 65 H280")}${N("ae",240,124,110,"AChE ตัด ACh",{s:PK,fs:11.5,ht:26,tid:"aet"})}
 ${meter("ab1",158,"ACh ที่ synapse",GR)}${meter("ab2",192,"หัวใจเต้น",OR)}${LAB("a")}`,
 steps:[
 {c:"Alzheimer's: neuron ที่สร้าง <b>ACh</b> เหลือน้อย และ <b>AChE</b> ตัด ACh ทิ้งเร็ว",run:A=>{A.flow("af",{n:3,col:Y,r:5,ms:1600,loop:true});A.pulse("#ae");SAY(A,"a","ถังรั่ว","");}},
 {c:"ลองเอง: เลือกยา ดูระดับ ACh และหัวใจ (แบบจำลอง)",run:A=>{SAY(A,"a","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"ยา",o:["ไม่มียา","Donepezil","Donepezil + bisoprolol","Donepezil + oxybutynin"],v:1,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const ac=[30,70,70,40][v],hr=[75,62,48,70][v];bar(svg,"ab1",ac,100,270);bar(svg,"ab2",hr,100,270);svg.querySelector("#ab2").setAttribute("fill",hr<55?RED:OR);
   tx(svg,"#aet",v?"AChE ถูกยับยั้ง":"AChE ตัด ACh");tx(svg,"#an",`หัวใจ ~${hr} ครั้ง/นาที`);tx(svg,"#ad",["","ACh อยู่นานขึ้น","เสี่ยงหัวใจเต้นช้า เป็นลม","anticholinergic หักล้าง"][v]);
   return ["ACh ต่ำ → ความจำแย่ลง","<b>Donepezil</b>: ACh นานขึ้น หัวใจช้าลงเล็กน้อย","<b>+ β-blocker</b>: หัวใจช้าเสริมกัน","<b>+ oxybutynin</b>: ฤทธิ์หักล้าง ACh"][v];}}},

{tp:"pd",t:"วัตถุดิบที่ผ่านด่าน",
 svg:`${N("p1",70,60,100,"ลำไส้",{s:Y,fs:12,ht:28})}${AR("pa1",122,60,150,60)}${N("p2",220,60,130,"เลือด",{s:PK,fs:12,ht:28,tid:"p2t"})}${AR("pa2",287,60,318,60)}
 <rect x="326" y="34" width="10" height="52" fill="${OR}"/>${T(331,104,"BBB · LAT1",{fs:11,c:OR})}${N("p3",410,60,110,"สมอง",{s:GR,fs:12,ht:28})}
 ${meter("pb1",136,"ถึงสมอง",GR)}${meter("pb2",170,"คลื่นไส้",OR)}${meter("pb3",204,"ฤทธิ์ที่ D₂",BL)}${LAB("p")}`,
 steps:[
 {c:"Dopamine ผ่าน BBB ไม่ได้ · <b>levodopa</b> ผ่านทาง <b>LAT1</b> แล้วเปลี่ยนเป็น dopamine ในสมอง",run:A=>{SAY(A,"p","ส่งวัตถุดิบข้ามด่าน","");}},
 {c:"ลองเอง: เลือกสูตรยาและสิ่งที่กินร่วม (แบบจำลอง)",run:A=>{SAY(A,"p","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"สูตร",o:["Levodopa เดี่ยว","+ carbidopa","+ carbidopa · มื้อโปรตีนสูง","+ carbidopa · metoclopramide"],v:1,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const br=[10,60,35,60][v],nz=[85,25,25,25][v],ef=[10,70,40,15][v];bar(svg,"pb1",br,100,270);bar(svg,"pb2",nz,100,270);bar(svg,"pb3",ef,100,270);
   tx(svg,"#p2t",v?"DDC ถูกกัน":"DDC แปลงทิ้ง");tx(svg,"#pn",["ถึงสมอง ~1–3%","ถึงสมองมากขึ้น","โปรตีนแย่ง LAT1","D₂ ถูกปิด"][v]);tx(svg,"#pd","");
   return ["<b>เดี่ยว</b>: ถูกแปลงนอกสมอง คลื่นไส้มาก","<b>+ carbidopa</b>: กัน DDC นอกสมอง","<b>โปรตีนสูง</b>: ขึ้นรถไม่ทัน","<b>Metoclopramide</b> ปิด D₂ → หักล้างฤทธิ์"][v];}}},

{tp:"pdx",t:"กุญแจสำรองกับปิดเครื่องทำลาย",
 svg:`${N("x1",90,50,140,"Levodopa",{s:Y,fs:12,ht:28})}${AR("xa1",160,50,218,50)}${N("x2",290,50,140,"Dopamine",{s:GR,fs:12,ht:28})}${AR("xa2",290,66,290,108)}${N("x3",290,126,140,"D₂ receptor",{s:BL,fs:12,ht:28})}
 ${N("x4",90,126,150,"COMT นอกสมอง",{s:PK,fs:11.5,ht:28})}${X("xx1",90,104,10)}${N("x5",430,50,90,"MAO-B",{s:PK,fs:11.5,ht:28})}${X("xx2",430,28,10)}
 ${N("x6",430,126,90,"Pramipexole",{s:PU,fs:11,ht:28,h:1})}${AR("xa3",384,126,362,126,{h:1,c:PU})}
 ${N("xq",240,200,330,"",{s:MU,fs:12.5,ht:30,tid:"xqt"})}${LAB("x")}`,
 steps:[
 {c:"Levodopa → dopamine → <b>D₂</b> · แต่ถูกทำลายโดย <b>COMT</b> (นอกสมอง) และ <b>MAO-B</b> (ในสมอง)",run:A=>{SAY(A,"x","สองเครื่องทำลาย","");A.txt("#xqt","wearing-off เมื่อยาหมดเร็ว");}},
 {c:"<b>Entacapone</b> ปิด COMT → levodopa อยู่นานขึ้น · ใช้เดี่ยวไม่ได้ผล",run:A=>{A.on("#xx1",400);A.txt("#xqt","200 mg พร้อม levodopa · ปัสสาวะสีส้ม");SAY(A,"x","Entacapone","");}},
 {c:"<b>Selegiline</b> ปิด MAO-B แบบไม่ผันกลับ → dopamine อยู่นาน · กินตอนเช้า",run:A=>{A.on("#xx2",400);A.txt("#xqt","ห้ามคู่ pethidine tramadol");SAY(A,"x","Selegiline","");}},
 {c:"<b>Pramipexole</b> ไข D₂ เองโดยไม่ต้องมี dopamine",run:A=>{A.on("#x6",400).on("#xa3",400);A.hl("#x3");A.txt("#xqt","ADR พนัน · หลับกะทันหัน");SAY(A,"x","กุญแจสำรอง","restless legs ด้วย");}}]},

{tp:"mig",t:"ช่างประปารัดท่อและปิดก๊อก",
 svg:`${N("m1",90,50,150,"Trigeminal nerve",{s:Y,fs:11.5,ht:28})}${P("mf","M150 64 C200 90 230 100 260 112")}${T(200,104,"CGRP",{fs:11.5,c:PK})}
 <ellipse id="mv" cx="340" cy="120" rx="90" ry="34" fill="#5A2230" stroke="${PK}" stroke-width="4"/>${T(340,124,"หลอดเลือดเยื่อหุ้มสมอง",{id:"mvt",fs:11.5,c:"#fff"})}
 ${N("m2",110,180,170,"5-HT₁D ปิดก๊อก",{s:GR,fs:12,ht:28,h:1})}${N("m3",350,196,170,"5-HT₁B รัดท่อ",{s:BL,fs:12,ht:28,h:1})}${N("m4",350,232,230,"หลอดเลือดหัวใจหดด้วย",{s:RED,fs:11.5,ht:24,h:1})}${LAB("g")}`,
 steps:[
 {c:"Migraine: trigeminal nerve หลั่ง <b>CGRP</b> → หลอดเลือดขยาย อักเสบ ปวดตุบ ๆ",run:A=>{A.flow("mf",{n:4,col:PK,r:5,ms:1500,loop:true});SAY(A,"g","ท่อพอง ก๊อกรั่ว","");}},
 {c:"Sumatriptan <b>5-HT₁D</b> หยุดการหลั่ง CGRP",run:A=>{A.on("#m2",400);SAY(A,"g","ปิดก๊อก","");}},
 {c:"<b>5-HT₁B</b> หดหลอดเลือดที่ขยาย",run:A=>{A.on("#m3",400);A.sc("#mv",0.7,0.8,340,120,900);SAY(A,"g","รัดท่อ","กินเมื่อเริ่มปวด");}},
 {c:"แต่ 5-HT₁B ที่<b>หลอดเลือดหัวใจ</b>ก็หดด้วย → ห้ามในโรคหลอดเลือดหัวใจ stroke",run:A=>{A.on("#m4",400);SAY(A,"g","ข้อห้ามสำคัญ","ห้ามคู่ ergotamine ใน 24 h");}}]},

{tp:"prev",t:"เบรกฉุกเฉินหรือกันชน",
 svg:`${T(40,50,"วันที่ปวดต่อเดือน",{fs:12,c:MU,a:"start"})}<rect x="40" y="62" width="400" height="22" rx="11" fill="rgba(255,255,255,.08)"/><rect id="vb" x="40" y="62" width="40" height="22" rx="11" fill="${GR}"/>
 ${[[4,"4"],[10,"10"],[15,"15"]].map(d=>`<line x1="${40+d[0]/20*400}" y1="56" x2="${40+d[0]/20*400}" y2="90" stroke="${MU}" stroke-dasharray="3 3"/>${T(40+d[0]/20*400,104,d[1],{fs:11,c:MU})}`).join("")}
 ${N("v1",130,150,180,"ยาเฉียบพลัน",{s:GR,fs:12,ht:30,tid:"v1t"})}${N("v2",350,150,180,"ยาป้องกัน",{s:MU,fs:12,ht:30,tid:"v2t"})}${N("v3",240,206,330,"",{s:MU,fs:12,ht:28,tid:"v3t"})}${LAB("v")}`,
 steps:[
 {c:"Triptan = <b>เบรกฉุกเฉิน</b> · ยาป้องกัน = <b>กันชน</b> ที่ติดตั้งทุกวัน",run:A=>{SAY(A,"v","สองหน้าที่","");}},
 {c:"ลองเอง: ลากจำนวนวันที่ปวด (เกณฑ์โดยประมาณ)",run:A=>{SAY(A,"v","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"วันที่ปวดต่อเดือน",min:0,max:20,step:1,v:2,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;bar(svg,"vb",v,20,400);svg.querySelector("#vb").setAttribute("fill",v>=10?RED:v>=4?OR:GR);
   svg.querySelector("#v2 rect").setAttribute("stroke",v>=4?OR:MU);tx(svg,"#v2t",v>=4?"ควรเริ่มยาป้องกัน":"ยังไม่จำเป็น");tx(svg,"#v1t",v>=10?"ใช้เกิน → MOH":"ยาเฉียบพลัน");
   tx(svg,"#v3t",v>=4?"propranolol · amitriptyline · topiramate":"triptan หรือ NSAID เมื่อปวด");tx(svg,"#vn",`${v} วัน/เดือน`);tx(svg,"#vd","");
   return v>=10?"<b>≥ 10 วัน</b>: เสี่ยง medication-overuse headache · ต้องป้องกัน":v>=4?"<b>≥ 4 วัน</b>: พิจารณายาป้องกัน ลองตัวละ 2–3 เดือน":"ปวดไม่บ่อย: ใช้ยาเฉียบพลันพอ";}}},

{tp:"neu",t:"ไซเรนที่ดังเอง",
 svg:`${N("n1",90,60,150,"เส้นประสาทเสีย",{s:PK,fs:12,ht:28})}${P("nf","M165 60 H315")}${N("n2",380,60,130,"Dorsal horn",{s:Y,fs:12,ht:28})}${AR("na1",380,76,380,110)}${N("n3",380,128,130,"สมองรับรู้ปวด",{s:RED,fs:11.5,ht:28})}
 ${N("n4",160,128,180,"α₂δ · Ca²⁺ channel",{s:BL,fs:11.5,ht:28})}${X("nx",240,114,10)}
 ${N("n5",240,196,300,"Descending inhibition",{s:GR,fs:12,ht:28,h:1})}${AR("na2",330,182,370,146,{h:1,c:GR})}${LAB("q")}`,
 steps:[
 {c:"Neuropathic pain: เส้นประสาทเสีย<b>ยิงสัญญาณเอง</b> · NSAID ไม่ค่อยช่วย",run:A=>{A.flow("nf",{n:5,col:PK,r:5,ms:1200,loop:true});SAY(A,"q","ไซเรนดังเอง","");}},
 {c:"<b>Gabapentin pregabalin</b> จับ <b>α₂δ</b> → หลั่งสารสื่อประสาทลด (ไม่ใช่ GABA)",run:A=>{A.on("#nx",400);SAY(A,"q","ลดแบตไซเรน","ปรับตาม CrCl");}},
 {c:"<b>Duloxetine amitriptyline</b> เพิ่ม 5-HT/NE → เสริม<b>ยามไขสันหลัง</b>",run:A=>{A.on("#n5",400).on("#na2",400);SAY(A,"q","เพิ่มยามเฝ้าประตู","");}},
 {c:"Gabapentinoid + <b>opioid</b> → กดการหายใจ",run:A=>{A.hl("#n4");SAY(A,"q","ระวังคู่ยา","pregabalin ติดยาได้");}}]},

{tp:"na",t:"ประตูหมุนที่ค้างไว้",
 svg:`${[0,1,2,3,4,5,6,7].map(i=>`<rect id="np${i}" x="${50+i*50}" y="60" width="16" height="70" rx="6" fill="${GR}"/>`).join("")}
 ${T(240,40,"การยิงสัญญาณของ neuron",{fs:12,c:MU})}${N("nc",240,170,300,"",{s:MU,fs:12.5,ht:30,tid:"nct"})}${N("nh",240,214,300,"ก่อนเริ่ม CBZ: ตรวจ HLA-B*15:02",{s:OR,fs:11.5,ht:26,h:1})}${LAB("c")}`,
 steps:[
 {c:"Carbamazepine phenytoin lamotrigine จับ Na⁺ channel ใน <b>inactivated state</b>",run:A=>{SAY(A,"c","ยิ่งยิงถี่ ยิ่งถูกจับ","");}},
 {c:"ลองเอง: ลากความถี่การยิง (แบบจำลอง)",run:A=>{A.on("#nh",400);SAY(A,"c","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"ความถี่การยิง",min:1,max:8,step:1,v:2,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const pass=v<=3?v:Math.max(2,6-v/2);for(let i=0;i<8;i++){const r=svg.querySelector("#np"+i);r.style.opacity=i<v?1:.12;r.setAttribute("fill",i<v&&i>=pass?RED:GR);}
   tx(svg,"#nct",v<=3?"สัญญาณปกติผ่านได้":"ยิงถี่ถูกตัด → หยุดชัก");tx(svg,"#cn",`${v} ครั้ง`);tx(svg,"#cd",v<=3?"":"แดง = ถูกยาบล็อก");
   return v<=3?"ยิงช้า: channel ฟื้นทัน ยาจับน้อย":"<b>ยิงถี่</b>: channel ค้าง inactivated มาก ยาจับ → ชักหยุด · trigeminal neuralgia ก็เช่นกัน";}}},

{tp:"pht",t:"อ่างที่ท่อระบายตัน",
 svg:`<line x1="60" y1="210" x2="440" y2="210" stroke="${MU}" stroke-width="2"/><line x1="60" y1="30" x2="60" y2="210" stroke="${MU}" stroke-width="2"/>
 <rect x="60" y="130" width="380" height="40" fill="${GR}" opacity=".14"/>${T(436,126,"10–20 mg/L",{fs:11,c:GR,a:"end"})}
 <path id="hc" d="" fill="none" stroke="${Y}" stroke-width="3"/><circle id="hpt" cx="60" cy="210" r="8" fill="${OR}" stroke="#0F1E33" stroke-width="2"/>
 ${T(250,228,"ขนาดต่อวัน (mg)",{fs:11,c:MU})}${T(40,120,"ระดับ",{fs:11,c:MU,a:"start"})}${LAB("h")}`,
 steps:[
 {c:"Phenytoin ถูกตับกำจัดด้วยเอนไซม์ที่<b>อิ่มตัว</b>ในช่วงรักษา (zero-order)",run:A=>{SAY(A,"h","ท่อระบายเล็ก","");}},
 {c:"ลองเอง: ลากขนาดยา ดูระดับในเลือด (แบบจำลอง Vmax 500 mg/วัน Km 4 mg/L)",run:A=>{SAY(A,"h","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"ขนาด (mg/วัน)",min:200,max:460,step:20,v:300,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const C=r=>4*r/(500-r),X=r=>60+(r-200)/260*380,Yv=c=>210-Math.min(c,45)/45*180;
   let d="";for(let r=200;r<=460;r+=5)d+=(r===200?"M":"L")+X(r).toFixed(1)+" "+Yv(C(r)).toFixed(1);svg.querySelector("#hc").setAttribute("d",d);
   const c=C(v);const p=svg.querySelector("#hpt");p.setAttribute("cx",X(v));p.setAttribute("cy",Yv(c));p.setAttribute("fill",c>20?RED:c>=10?GR:OR);
   tx(svg,"#hn",`~${c.toFixed(1)} mg/L`);tx(svg,"#hd",c>40?"สับสน ง่วงมาก":c>30?"เดินเซ":c>20?"nystagmus":c>=10?"ช่วงรักษา":"ต่ำกว่าช่วงรักษา");
   return `${v} mg/วัน → <b>${c.toFixed(1)} mg/L</b> · เพิ่ม 20 mg ระดับเพิ่ม ${((C(Math.min(v+20,480))-c)).toFixed(1)} mg/L`;}}},

{tp:"ltg",t:"รถที่ต้องออกตัวช้า",
 svg:`${meter("lb",60,"ระดับ lamotrigine",GR)}${T(170+270*0.5,52,"ช่วงเป้าหมาย",{fs:11,c:MU})}
 ${N("l1",130,130,180,"UGT ที่ตับ",{s:BL,fs:12,ht:28,tid:"l1t"})}${N("l2",350,130,180,"",{s:MU,fs:12,ht:28,tid:"l2t"})}${N("l3",240,190,330,"",{s:MU,fs:12,ht:28,tid:"l3t"})}${LAB("l")}`,
 steps:[
 {c:"Lamotrigine ถูกกำจัดด้วย <b>glucuronidation (UGT)</b> · ไต่ขนาดช้าเพราะ <b>SJS/TEN</b>",run:A=>{SAY(A,"l","ออกตัวช้า ๆ","");}},
 {c:"ลองเอง: เลือกยาที่ใช้ร่วม (แบบจำลอง)",run:A=>{SAY(A,"l","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"ใช้ร่วม",o:["เดี่ยว","+ valproate","+ ยาคุม estrogen","+ carbamazepine"],v:1,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const lv=[50,100,25,25][v];bar(svg,"lb",lv,100,270);svg.querySelector("#lb").setAttribute("fill",v===1?RED:v?OR:GR);
   tx(svg,"#l1t",["UGT ปกติ","UGT ถูกยับยั้ง","UGT ถูกเร่ง","UGT ถูกเร่ง"][v]);tx(svg,"#l2t",["t½ ~30 h","t½ × 2","ระดับลด","ระดับลด"][v]);
   tx(svg,"#l3t",["25 mg × 2 สัปดาห์ → 50 mg","เริ่ม 25 mg วันเว้นวัน","อาจชักมากขึ้น","ต้องใช้ขนาดสูงขึ้น"][v]);svg.querySelector("#l3 rect").setAttribute("stroke",v===1?RED:v?OR:GR);
   tx(svg,"#ln",["ระดับปกติ","ระดับสูง เสี่ยงผื่น","ระดับต่ำ","ระดับต่ำ"][v]);tx(svg,"#ld","");
   return ["เดี่ยว: ไต่ตามตาราง","<b>Valproate</b> ยับยั้ง UGT → <b>ลดขนาดครึ่ง</b>","<b>Estrogen</b> เร่ง UGT → ระดับตก","<b>Carbamazepine</b> เหนี่ยวนำ → ระดับตก"][v];}}},

{tp:"new",t:"หัวจ่ายถุงสารสื่อประสาท",
 svg:`<rect x="40" y="30" width="200" height="140" rx="24" fill="#13294A" stroke="${BL}" stroke-width="2"/>${T(140,52,"ปลายประสาท",{fs:12,c:MU})}
 ${[0,1,2,3].map(i=>`<circle id="sv${i}" cx="${80+i*40}" cy="100" r="15" fill="#2B4A78" stroke="${Y}" stroke-width="2"/>`).join("")}${T(140,140,"SV2A บนถุง",{fs:11.5,c:Y})}
 ${P("sf","M240 100 H420")}${N("s1",350,60,130,"Levetiracetam",{s:GR,fs:12,ht:28,h:1})}${N("s2",350,140,130,"Brivaracetam",{s:PU,fs:12,ht:28,h:1})}
 ${N("s3",240,206,340,"",{s:MU,fs:12,ht:28,tid:"s3t"})}${LAB("s")}`,
 steps:[
 {c:"ชัก: ถุงสารสื่อประสาทปล่อย<b>เป็นชุด</b>พร้อมกัน",run:A=>{A.flow("sf",{n:6,col:Y,r:5,ms:1000,loop:true});SAY(A,"s","ปล่อยถี่เกิน","");}},
 {c:"<b>Levetiracetam</b> จับ <b>SV2A</b> → ลดการปล่อยเป็นชุด · ไม่ผ่าน CYP",run:A=>{A.on("#s1",400);A.txt("#s3t","ADR หงุดหงิด ก้าวร้าว ซึมเศร้า");SAY(A,"s","Levetiracetam","IV ใน status ได้");}},
 {c:"<b>Brivaracetam</b> จับ SV2A แรงกว่า 15–30 เท่า · พฤติกรรมน้อยกว่า",run:A=>{A.on("#s2",400);A.txt("#s3t","ห้ามคู่ levetiracetam");SAY(A,"s","Brivaracetam","");}},
 {c:"<b>Topiramate</b> หลายกลไก · ADR คิดช้า นิ่ว angle-closure",run:A=>{A.txt("#s3t","Topiramate: ป้องกัน migraine ได้ด้วย");SAY(A,"s","Topiramate","ตั้งครรภ์ → ปากแหว่ง");}}]},

{tp:"name",t:"ต่อจิ๊กซอว์ชื่อยาประสาท",
 svg:`${[0,1,2].map(i=>`<g id="m${i}"><rect x="${30+i*142}" y="52" width="136" height="54" rx="12" fill="#13294A" stroke="${[BL,Y,GR][i]}" stroke-width="3"/><text id="mp${i}" x="${98+i*142}" y="86" font-size="20" font-weight="700" fill="${[BL,Y,GR][i]}" text-anchor="middle">${["prami","","pexole"][i]}</text></g><g id="me${i}" style="opacity:0">${AR("ma"+i,98+i*142,112,98+i*142,134,{c:[BL,Y,GR][i]})}<text id="mt${i}" x="${98+i*142}" y="152" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">${["ชื่อเฉพาะ","—","dopamine agonist"][i]}</text></g>`).join("")}
 <g id="mr" style="opacity:0"><rect x="40" y="176" width="400" height="56" rx="14" fill="#0B1626" stroke="${OR}" stroke-width="2"/><text id="mr1" x="240" y="200" font-size="13.5" font-weight="700" fill="${OR}" text-anchor="middle">กระตุ้น D₂/D₃ โดยตรง</text><text id="mr2" x="240" y="221" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">ระวังพนัน · หลับกะทันหัน</text></g>
 ${T(240,34,"Pramipexole",{id:"mh",fs:17,fw:700})}${LAB("nm")}`,
 steps:[
 {c:"แยกชื่อเป็นชิ้น หา<b>คำลงท้าย</b>",run:A=>{A.pulse("#m2");SAY(A,"nm","ขั้นที่ 1 · แยกชิ้น","");}},
 {c:"แปลคำลงท้ายเป็น<b>กลไก</b>",run:A=>{A.on("#me0").later(350,A=>A.on("#me1")).later(700,A=>A.on("#me2"));SAY(A,"nm","ขั้นที่ 2 · แปลความหมาย","");}},
 {c:"จากกลไก เดา<b>ADR เด่น</b>",run:A=>{A.on("#mr",700);SAY(A,"nm","ขั้นที่ 3 · เดาผล","");}},
 {c:"ลองเอง: เลือกยาตัวอื่น เดาก่อนอ่านเฉลย",run:A=>{SAY(A,"nm","ลองเดาก่อน","");}}],
 ctl:{k:"pick",l:"เลือกชื่อยา",o:["Pramipexole","Donepezil","Selegiline","Entacapone","Levetiracetam"],v:0,go:3,
  set:(svg,v,live,cur)=>{const D=[["Pramipexole",["prami","","pexole"],["ชื่อเฉพาะ","—","dopamine agonist"],"กระตุ้น D₂/D₃ โดยตรง","ระวังพนัน · หลับกะทันหัน","-pexole = dopamine agonist"],
   ["Donepezil",["done","","pezil"],["ชื่อเฉพาะ","—","AChE inhibitor"],"ACh อยู่นานขึ้น","ระวังหัวใจเต้นช้า","-pezil = AChE inhibitor"],
   ["Selegiline",["sele","","giline"],["ชื่อเฉพาะ","—","MAO-B inhibitor"],"dopamine ถูกทำลายช้า","ห้ามคู่ pethidine","-giline = MAO-B inhibitor"],
   ["Entacapone",["enta","","capone"],["ชื่อเฉพาะ","—","COMT inhibitor"],"levodopa อยู่นานขึ้น","ปัสสาวะสีส้ม · ใช้เดี่ยวไม่ได้","-capone = COMT inhibitor"],
   ["Levetiracetam",["leve","ti","racetam"],["levo-isomer","ethyl","SV2A ligand"],"จับ SV2A","ระวังหงุดหงิด ก้าวร้าว","-racetam = SV2A ligand"]][cur===3?v:0];
   tx(svg,"#mh",D[0]);[0,1,2].forEach(i=>{tx(svg,"#mp"+i,D[1][i]);tx(svg,"#mt"+i,D[2][i]);});tx(svg,"#mr1",D[3]);tx(svg,"#mr2",D[4]);return cur===3?`<b>${D[0]}</b>: ${D[5]}`:END;}}}
];
})();
