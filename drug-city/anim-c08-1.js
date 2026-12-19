/* DRUG CITY · 08 Reproductive · แอนิเมชันหัวข้อ */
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

ANS.c08=[
{tp:"cyc",t:"เทอร์โมสตัทของรอบเดือน",
 svg:`${N("c1",170,40,170,"Hypothalamus · GnRH",{s:PU,fs:11.5,ht:28})}${AR("ca1",170,56,170,90)}${N("c2",170,108,170,"Pituitary · FSH LH",{s:BL,fs:11.5,ht:28})}${AR("ca2",170,124,170,158)}${N("c3",170,176,170,"รังไข่ · E2 P",{s:PK,fs:11.5,ht:28})}
 <path id="cfb" d="M262 176 C320 176 320 40 262 40" fill="none" stroke="${Y}" stroke-width="2.5" stroke-dasharray="6 5"/>${T(336,112,"feedback",{fs:11.5,c:Y,a:"start"})}
 <rect x="380" y="40" width="60" height="164" rx="10" fill="rgba(255,255,255,.06)" stroke="${MU}"/><rect id="cl" x="382" y="150" width="56" height="52" rx="8" fill="${OR}"/>${T(410,30,"LH",{fs:12,c:OR})}${T(410,226,"",{id:"co",fs:12,c:"#fff"})}${LAB("c")}`,
 steps:[
 {c:"<b>GnRH</b> → FSH LH → รังไข่สร้าง estrogen · estrogen สูงพอกลางรอบ → <b>LH surge</b> → ตกไข่",run:A=>{A.pulse("#c2");SAY(A,"c","แกน HPO","");}},
 {c:"ลองเอง: เลือกสถานการณ์ ดู LH และการตกไข่ (แบบจำลอง)",run:A=>{SAY(A,"c","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"สถานการณ์",o:["รอบปกติ","กิน COC","Clomiphene","hCG trigger"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const h=[150,20,150,160][v];const r=svg.querySelector("#cl");r.setAttribute("height",h);r.setAttribute("y",202-h);r.setAttribute("fill",v===1?MU:OR);
   tx(svg,"#co",["ตกไข่","ไม่ตกไข่","ตกไข่","ตกไข่ ~36 h"][v]);tx(svg,"#cn",["LH surge กลางรอบ","feedback กดตลอด","สมองไม่เห็น estrogen","hCG แทน LH"][v]);tx(svg,"#cd",["","ไม่มี LH surge","FSH ↑","ใช้ใน IVF"][v]);
   return ["รอบปกติ: LH surge → ตกไข่","<b>COC</b>: estrogen + progestin สม่ำเสมอ → ไม่มี LH surge","<b>Clomiphene</b>: ตัด feedback → FSH เพิ่ม","<b>hCG</b>: ฉีดแทน LH surge"][v];}}},

{tp:"coc",t:"คัดกรองก่อนใช้ estrogen",
 svg:`${N("k1",120,50,170,"EE กด FSH",{s:PK,fs:12,ht:28})}${N("k2",360,50,170,"Progestin กด LH",{s:PU,fs:12,ht:28})}
 ${N("k3",240,120,240,"ไม่ตกไข่ · มูกข้น",{s:GR,fs:12,ht:30})}${AR("ka1",150,66,210,104)}${AR("ka2",330,66,270,104)}
 ${N("k4",240,196,300,"",{s:MU,fs:12.5,ht:34,tid:"k4t"})}${LAB("k")}`,
 steps:[
 {c:"<b>Ethinylestradiol</b> กด FSH · <b>progestin</b> กด LH และทำให้มูกข้น → คุมกำเนิด",run:A=>{A.pulse("#k3");SAY(A,"k","ยามสองคน","");}},
 {c:"ลองเอง: เลือกผู้ป่วย แล้วดูว่าใช้ estrogen ได้ไหม",run:A=>{SAY(A,"k","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"ผู้ป่วย",o:["อายุ 24 ปี สิว","ไมเกรนมี aura","อายุ 38 ปี สูบบุหรี่","เคยเป็น DVT","ใช้ rifampicin"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const ok=v===0;svg.querySelector("#k4 rect").setAttribute("stroke",ok?GR:v===4?OR:RED);
   tx(svg,"#k4t",["ใช้ COC ได้","ห้าม estrogen · stroke","ห้าม estrogen · VTE MI","ห้าม estrogen · VTE ซ้ำ","COC ไม่ได้ผล"][v]);tx(svg,"#kn",ok?"ผ่านการคัดกรอง":"เลือกวิธีอื่น");tx(svg,"#kd",["drospirenone ช่วยสิว","progestin · IUD","progestin · IUD","progestin · IUD","IUD หรือ DMPA"][v]);
   return ok?"ไม่มีข้อห้าม: ใช้ COC ได้":v===4?"<b>Rifampicin</b> เหนี่ยวนำ CYP3A4 → ยาคุมล้มเหลว":"ห้าม estrogen → เลือก progestin อย่างเดียวหรือ IUD";}}},

{tp:"prog",t:"มูกข้นที่ปากมดลูก",
 svg:`<rect x="210" y="40" width="60" height="170" rx="10" fill="#13294A" stroke="${PU}" stroke-width="2"/><rect id="pm" x="212" y="42" width="56" height="166" rx="8" fill="${PU}" style="opacity:0"/>${T(240,30,"ปากมดลูก",{fs:11.5,c:MU})}
 ${P("ps","M40 125 H440")}${T(80,100,"อสุจิ",{fs:12,c:BL})}
 <rect x="40" y="232" width="400" height="12" rx="6" fill="rgba(255,255,255,.08)"/><rect id="pb" x="40" y="232" width="20" height="12" rx="6" fill="${GR}"/>${T(40,224,"ระยะคุมกำเนิด",{fs:11,c:MU,a:"start"})}${LAB("p")}`,
 steps:[
 {c:"ไม่มี progestin: อสุจิว่ายผ่านปากมดลูกได้",run:A=>{A.flow("ps",{n:5,col:BL,r:5,ms:1600,loop:true});SAY(A,"p","ประตูเปิด","");}},
 {c:"<b>Progestin</b> ทำให้มูกข้นเหมือนเจล → อสุจิผ่านไม่ได้ · เยื่อบุบาง · กั้น LH",run:A=>{A.on("#pm",600);SAY(A,"p","ยามเฝ้าประตู","ไม่มี estrogen → ใช้ได้เมื่อห้าม estrogen");}},
 {c:"ลองเอง: เลือกรูปแบบ progestin ดูระยะเวลา",run:A=>{SAY(A,"p","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"รูปแบบ",o:["POP (LNG)","DMPA ฉีด","ยาฝัง","LNG-IUD"],v:1,go:2,
  set:(svg,v,live,cur)=>{if(cur!==2)return END;svg.querySelector("#pb").setAttribute("width",[12,90,280,400][v]);
   tx(svg,"#pn",["ทุกวัน เวลาเดิม","ทุก 12 สัปดาห์","3–5 ปี","5–8 ปี"][v]);tx(svg,"#pd",["สายได้ ≤ 3 h","มวลกระดูกลด · มีบุตรช้า","ประสิทธิภาพสูง","ประจำเดือนมามาก"][v]);
   return ["<b>POP</b>: ต้องตรงเวลา","<b>DMPA</b>: 150 mg IM · มีบุตรช้าถึง 10 เดือน","<b>ยาฝัง</b>: ใต้ผิวหนังต้นแขน","<b>LNG-IUD</b>: ตัวเลือกแรกของประจำเดือนมามาก"][v];}}},

{tp:"ec",t:"นาฬิกายาคุมฉุกเฉิน",
 svg:`<rect x="40" y="110" width="400" height="20" rx="10" fill="rgba(255,255,255,.08)"/><rect x="40" y="110" width="240" height="20" rx="10" fill="${GR}" opacity=".5"/><rect x="280" y="110" width="160" height="20" rx="10" fill="${OR}" opacity=".5"/>
 ${T(40,152,"0 h",{fs:11,c:MU})}${T(280,152,"72 h",{fs:11,c:MU})}${T(440,152,"120 h",{fs:11,c:MU})}${T(160,98,"LNG 1.5 mg",{fs:12,c:GR})}${T(360,98,"Ulipristal",{fs:12,c:OR})}
 <path id="em" d="M0 0 l-9 -14 h18z" fill="#fff" transform="translate(120,110)"/>${N("ev",240,196,280,"",{s:MU,fs:12.5,ht:32,tid:"evt"})}${LAB("e")}`,
 steps:[
 {c:"ยาคุมฉุกเฉิน<b>เลื่อนการตกไข่</b> ไม่ใช่ยาทำแท้ง · ยิ่งเร็วยิ่งได้ผล",run:A=>{SAY(A,"e","แข่งกับเวลา","");}},
 {c:"ลองเอง: ลากเวลาหลังมีเพศสัมพันธ์",run:A=>{SAY(A,"e","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"ชั่วโมงหลังมีเพศสัมพันธ์",min:0,max:144,step:6,v:24,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;svg.querySelector("#em").setAttribute("transform",`translate(${40+Math.min(v,120)/120*400},110)`);
   const t=v<=72?"LNG หรือ ulipristal":v<=120?"Ulipristal หรือ copper IUD":"เลยช่วงยาคุมฉุกเฉิน";tx(svg,"#evt",t);svg.querySelector("#ev rect").setAttribute("stroke",v<=72?GR:v<=120?OR:RED);
   tx(svg,"#en",`${v} ชั่วโมง`);tx(svg,"#ed",v>120?"ตรวจการตั้งครรภ์ · ปรึกษาแพทย์":"");
   return v<=72?"ภายใน <b>72 h</b>: LNG 1.5 mg (ยิ่งเร็วยิ่งดี)":v<=120?"<b>72–120 h</b>: ulipristal 30 mg · รอ 5 วันก่อนเริ่มยาคุม":"เกิน 120 h: ยาเม็ดฉุกเฉินไม่ครอบคลุม";}}},

{tp:"ovul",t:"ให้สมองสั่ง FSH เพิ่ม",
 svg:`${N("o1",120,50,200,"",{s:PU,fs:12,ht:28,tid:"o1t"})}${AR("oa",120,66,120,100)}${N("o2",120,118,150,"FSH",{s:BL,fs:12.5,ht:28,tid:"o2t"})}
 <rect x="240" y="40" width="210" height="160" rx="24" fill="#13294A" stroke="${PK}" stroke-width="2"/>${T(345,62,"รังไข่",{fs:12,c:PK})}
 ${[0,1,2,3,4,5,6,7].map(i=>`<circle id="f${i}" cx="${275+(i%4)*48}" cy="${100+Math.floor(i/4)*56}" r="16" fill="${GR}" stroke="#0F1E33" stroke-width="2" style="opacity:${i?0:1}"/>`).join("")}
 ${T(345,224,"",{id:"ot",fs:12,c:"#fff"})}${LAB("o")}`,
 steps:[
 {c:"ใน PCOS ไม่ตกไข่ → ทำให้ <b>FSH</b> เพิ่มเพื่อให้ follicle โต",run:A=>{SAY(A,"o","ต้องการ FSH","");}},
 {c:"ลองเอง: เลือกยา ดูจำนวน follicle (แบบจำลอง)",run:A=>{SAY(A,"o","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"ยา",o:["Clomiphene","Letrozole","Follitropin"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const n=[2,1,8][v];for(let i=0;i<8;i++)op(svg,"#f"+i,i<n?1:0);
   tx(svg,"#o1t",["ปิด ER ที่ hypothalamus","ลด estrogen (aromatase)","ฉีด FSH โดยตรง"][v]);tx(svg,"#o2t",v===2?"FSH ฉีด":"FSH ↑");tx(svg,"#ot",[ "1–2 follicle","มักเป็น 1 follicle","หลาย follicle (IVF)"][v]);
   tx(svg,"#on",v===2?"ต้องติดตาม ultrasound":"ยากิน");tx(svg,"#od",v===2?"เสี่ยง OHSS · ครรภ์แฝด":"");
   return ["<b>Clomiphene</b>: ตาพร่าให้หยุดยา","<b>Letrozole</b>: ได้ผลดีกว่าใน PCOS","<b>Follitropin</b> + hCG trigger → เก็บไข่ ~36 h"][v];}}},

{tp:"andro",t:"ของสำเร็จรูปเต็มโกดัง",
 svg:`${N("a1",120,40,170,"Pituitary · LH FSH",{s:BL,fs:11.5,ht:28,tid:"a1t"})}${AR("aa1",120,56,120,92)}${N("a2",120,110,170,"อัณฑะ · อสุจิ",{s:GR,fs:11.5,ht:28,tid:"a2t"})}
 ${N("a3",360,40,160,"Testosterone ฉีด",{s:OR,fs:11.5,ht:28,h:1})}<path id="af" d="M280 48 C230 48 220 40 205 40" fill="none" stroke="${RED}" stroke-width="2.5" stroke-dasharray="6 5" style="opacity:0"/>
 ${N("a4",300,140,110,"DHT",{s:PU,fs:12,ht:26,h:1})}${N("a5",420,140,110,"Estradiol",{s:PK,fs:12,ht:26,h:1})}${AR("aa2",350,58,310,124)}${AR("aa3",380,58,410,124)}
 ${N("a6",240,212,260,"Hct ↑ · ต่อมลูกหมากโต · สิว",{s:RED,fs:11.5,ht:28,h:1})}${LAB("a")}`,
 steps:[
 {c:"ปกติ LH FSH สั่งอัณฑะสร้าง testosterone และอสุจิ",run:A=>{A.pulse("#a2");SAY(A,"a","โรงงานในอัณฑะ","");}},
 {c:"ฉีด testosterone → ถูกเปลี่ยนเป็น <b>DHT</b> (5α-reductase) และ <b>estradiol</b> (aromatase)",run:A=>{A.on("#a3",400).on("#a4",400).on("#a5",400);SAY(A,"a","ของเข้าโกดัง","");}},
 {c:"Feedback กด LH FSH → <b>อสุจิลด</b> · ADR <b>Hct สูง</b> ต่อมลูกหมากโต",run:A=>{A.on("#af",400).on("#a6",400);A.txt("#a1t","LH FSH ↓").txt("#a2t","อสุจิ ↓");SAY(A,"a","โรงงานปิด","ไม่ใช้ในชายที่ต้องการมีบุตร");}}]},

{tp:"bph",t:"ตัดน้ำปุ๋ยต่อมลูกหมาก",
 svg:`<ellipse id="bp" cx="150" cy="120" rx="90" ry="70" fill="#5A2230" stroke="${PK}" stroke-width="3"/>${T(150,124,"ต่อมลูกหมาก",{fs:12,c:"#fff"})}
 ${N("b1",360,60,150,"DHT",{s:PU,fs:12,ht:28,tid:"b1t"})}${N("b2",360,120,150,"PSA",{s:Y,fs:12,ht:28,tid:"b2t"})}${N("b3",360,180,150,"ขนาด 100%",{s:OR,fs:12,ht:28,tid:"b3t"})}${LAB("b")}`,
 steps:[
 {c:"<b>DHT</b> = ปุ๋ยของต่อมลูกหมาก · finasteride ยับยั้ง 5α-reductase type II (dutasteride I + II)",run:A=>{A.pulse("#b1");SAY(A,"b","ตัดปุ๋ย","");}},
 {c:"ลองเอง: ลากเดือนที่ใช้ finasteride 5 mg (แบบจำลอง)",run:A=>{SAY(A,"b","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"เดือนที่ใช้ยา",min:0,max:12,step:1,v:6,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const f=Math.min(1,v/6),sz=100-25*f;svg.querySelector("#bp").setAttribute("rx",90*sz/100);svg.querySelector("#bp").setAttribute("ry",70*sz/100);
   tx(svg,"#b1t",v?"DHT ↓ ~70%":"DHT ปกติ");tx(svg,"#b2t",v?`PSA ↓ ~${Math.round(50*Math.min(1,v/6))}%`:"PSA ปกติ");tx(svg,"#b3t",`ขนาด ~${Math.round(sz)}%`);tx(svg,"#bn",`${v} เดือน`);tx(svg,"#bd",v>=6?"PSA ที่วัดได้ × 2":"");
   return v<6?"ยังไม่เต็มที่ · ต้องใช้ 6–12 เดือน":"ต่อมเล็กลง ~25% · <b>คูณ PSA × 2</b> ก่อนแปลผล";}}},

{tp:"ddavp",t:"หน้าต่างกักน้ำในไต",
 svg:`<rect x="40" y="50" width="240" height="150" rx="24" fill="#13294A" stroke="${BL}" stroke-width="2"/>${T(56,72,"ท่อรวมไต",{fs:11.5,c:MU,a:"start"})}
 ${N("d1",160,100,110,"V₂",{s:PU,fs:12.5,ht:28})}${[0,1,2].map(i=>`<rect id="aq${i}" x="${90+i*60}" y="146" width="18" height="34" rx="5" fill="${BL}" style="opacity:0"/>`).join("")}
 <rect x="320" y="50" width="120" height="150" rx="12" fill="rgba(255,255,255,.06)" stroke="${MU}"/><rect id="dna" x="322" y="90" width="116" height="108" rx="10" fill="${GR}"/>${T(380,40,"Na⁺",{fs:12,c:GR})}${T(380,222,"",{id:"dv",fs:12,c:"#fff"})}${LAB("d")}`,
 steps:[
 {c:"Desmopressin จับ <b>V₂</b> → แทรก <b>aquaporin-2</b> → น้ำถูกดูดกลับ ปัสสาวะเข้มข้น",run:A=>{A.on("#aq0").later(200,A=>A.on("#aq1")).later(400,A=>A.on("#aq2"));SAY(A,"d","เปิดหน้าต่างกักน้ำ","");}},
 {c:"ลองเอง: ลากปริมาณน้ำที่ดื่มหลังกินยาก่อนนอน (แบบจำลอง)",run:A=>{SAY(A,"d","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"น้ำที่ดื่มหลังกินยา (mL)",min:0,max:2000,step:250,v:250,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const na=Math.round(140-v/150);const h=Math.max(10,(na-115)/30*108);const r=svg.querySelector("#dna");r.setAttribute("height",h);r.setAttribute("y",198-h);r.setAttribute("fill",na<130?RED:na<135?OR:GR);
   tx(svg,"#dv",`Na⁺ ~${na}`);tx(svg,"#dn",`${v} mL`);tx(svg,"#dd",na<130?"ปวดหัว สับสน ชัก":"");
   return na<130?"<b>Na⁺ ต่ำ</b>: งดน้ำ 1 h ก่อนถึง 8 h หลังกินยา":"ดื่มน้อย: Na⁺ คงที่ · ตัวเลขเป็นแบบจำลอง";}}},

{tp:"uter",t:"เลือกยาบีบมดลูกตามแม่",
 svg:`${N("u1",90,80,140,"Oxytocin",{s:GR,fs:12.5,ht:32})}${N("u2",240,80,140,"Ergometrine",{s:GR,fs:12.5,ht:32})}${N("u3",390,80,140,"Carboprost",{s:GR,fs:12.5,ht:32})}
 ${T(90,124,"",{id:"ut1",fs:11.5,c:"#fff"})}${T(240,124,"",{id:"ut2",fs:11.5,c:"#fff"})}${T(390,124,"",{id:"ut3",fs:11.5,c:"#fff"})}
 ${N("u4",240,196,320,"ตกเลือดหลังคลอด (PPH)",{s:PK,fs:12,ht:30})}${LAB("q")}`,
 steps:[
 {c:"มดลูกหลังคลอดต้อง<b>บีบแน่น</b>เพื่อปิดหลอดเลือด · <b>oxytocin 10 IU IM</b> คือยาตัวแรก",run:A=>{A.pulse("#u1");SAY(A,"q","บีบฟองน้ำ","");}},
 {c:"ลองเอง: เลือกโรคของแม่ แล้วดูว่ายาตัวไหนห้าม",run:A=>{SAY(A,"q","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"แม่",o:["ไม่มีโรคร่วม","Pre-eclampsia","หอบหืด"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const bad=[[],["u2"],["u3"]][v];["u1","u2","u3"].forEach(k=>svg.querySelector("#"+k+" rect").setAttribute("stroke",bad.includes(k)?RED:GR));
   tx(svg,"#ut1","ยาตัวแรก");tx(svg,"#ut2",v===1?"ห้าม · ความดันพุ่ง":"หลังทารกคลอด");tx(svg,"#ut3",v===2?"ห้าม · หลอดลมตีบ":"PPH ดื้อยา");
   tx(svg,"#qn",["ใช้ได้ทุกตัวตามลำดับ","เลี่ยง ergometrine","เลี่ยง carboprost"][v]);tx(svg,"#qd","");
   return ["Oxytocin → ergometrine → carboprost","<b>Ergometrine</b> หดหลอดเลือด → ห้ามใน pre-eclampsia","<b>Carboprost</b> (PGF₂α) หดหลอดลม → ห้ามในหอบหืด"][v];}}},

{tp:"prl",t:"เบรกของ prolactin",
 svg:`${N("r1",120,50,170,"Dopamine",{s:PU,fs:12,ht:28})}<line x1="120" y1="66" x2="120" y2="98" stroke="${RED}" stroke-width="3"/><line x1="104" y1="98" x2="136" y2="98" stroke="${RED}" stroke-width="3"/>${N("r2",120,120,170,"Lactotroph (D₂)",{s:BL,fs:11.5,ht:28})}
 <rect x="300" y="40" width="70" height="170" rx="10" fill="rgba(255,255,255,.06)" stroke="${MU}"/><rect id="rb" x="302" y="160" width="66" height="48" rx="8" fill="${PK}"/>${T(335,30,"Prolactin",{fs:12,c:PK})}
 ${T(120,180,"",{id:"rt",fs:12,c:"#fff"})}${LAB("r")}`,
 steps:[
 {c:"<b>Dopamine</b> จาก hypothalamus จับ D₂ เป็น<b>เบรก</b>การหลั่ง prolactin",run:A=>{A.pulse("#r1");SAY(A,"r","เบรก","");}},
 {c:"ลองเอง: เลือกยา ดู prolactin (แบบจำลอง)",run:A=>{SAY(A,"r","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"ยา",o:["ไม่มียา","Risperidone","Bromocriptine"],v:1,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const h=[48,150,22][v];const r=svg.querySelector("#rb");r.setAttribute("height",h);r.setAttribute("y",208-h);
   tx(svg,"#rt",["ปกติ","ปลดเบรก (ปิด D₂)","เหยียบเบรกแทน (D₂ agonist)"][v]);tx(svg,"#rn",["prolactin ปกติ","น้ำนมไหล ขาดประจำเดือน","ตกไข่กลับมา"][v]);tx(svg,"#rd",v===2?"กินพร้อมอาหาร · ห้ามหยุดน้ำนมหลังคลอด":"");
   return ["ปกติ","<b>Antipsychotic</b> (หมวด 03) ปิด D₂ → prolactin สูง","<b>Bromocriptine</b> กระตุ้น D₂ → prolactin ลด"][v];}}},

{tp:"name",t:"ต่อจิ๊กซอว์ชื่อยาสืบพันธุ์",
 svg:`${[0,1,2].map(i=>`<g id="m${i}"><rect x="${30+i*142}" y="52" width="136" height="54" rx="12" fill="#13294A" stroke="${[BL,Y,GR][i]}" stroke-width="3"/><text id="mp${i}" x="${98+i*142}" y="86" font-size="20" font-weight="700" fill="${[BL,Y,GR][i]}" text-anchor="middle">${["levo","nor","gestrel"][i]}</text></g><g id="me${i}" style="opacity:0">${AR("ma"+i,98+i*142,112,98+i*142,134,{c:[BL,Y,GR][i]})}<text id="mt${i}" x="${98+i*142}" y="152" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">${["L-isomer","19-nor","progestin"][i]}</text></g>`).join("")}
 <g id="mr" style="opacity:0"><rect x="40" y="176" width="400" height="56" rx="14" fill="#0B1626" stroke="${OR}" stroke-width="2"/><text id="mr1" x="240" y="200" font-size="13.5" font-weight="700" fill="${OR}" text-anchor="middle">19-nortestosterone progestin</text><text id="mr2" x="240" y="221" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">มูกข้น กั้น LH · มีฤทธิ์ androgen</text></g>
 ${T(240,34,"Levonorgestrel",{id:"mh",fs:17,fw:700})}${LAB("n")}`,
 steps:[
 {c:"แยกชื่อเป็นชิ้น: <b>levo · nor · gestrel</b>",run:A=>{A.pulse("#m0");SAY(A,"n","ขั้นที่ 1 · แยกชิ้น","");}},
 {c:"แปลแต่ละชิ้นเป็น<b>ความหมาย</b>",run:A=>{A.on("#me0").later(350,A=>A.on("#me1")).later(700,A=>A.on("#me2"));SAY(A,"n","ขั้นที่ 2 · แปลความหมาย","");}},
 {c:"จากโครงสร้าง เดา<b>ฤทธิ์และ ADR</b>",run:A=>{A.on("#mr",700);SAY(A,"n","ขั้นที่ 3 · เดาผล","");}},
 {c:"ลองเอง: เลือกยาตัวอื่น เดาก่อนอ่านเฉลย",run:A=>{SAY(A,"n","ลองเดาก่อน","");}}],
 ctl:{k:"pick",l:"เลือกชื่อยา",o:["Levonorgestrel","Letrozole","Finasteride","Desmopressin","Carboprost"],v:0,go:3,
  set:(svg,v,live,cur)=>{const D=[["Levonorgestrel",["levo","nor","gestrel"],["L-isomer","19-nor","progestin"],"19-nortestosterone progestin","มูกข้น กั้น LH · มีฤทธิ์ androgen","-gestrel = progestin"],
   ["Letrozole",["le","tr","ozole"],["ชื่อเฉพาะ","triazole","aromatase inhibitor"],"triazole จับ heme ของ aromatase","estrogen ↓ > 95% · กระดูกพรุน","-trozole = aromatase inhibitor"],
   ["Finasteride",["fina","ste","ride"],["ชื่อเฉพาะ","steroid","5α-reductase inhibitor"],"azasteroid คล้าย testosterone","แย่งที่ 5α-reductase · DHT ↓","-steride = 5α-reductase inhibitor"],
   ["Desmopressin",["des","mo","pressin"],["deamino","ตัวเชื่อม","vasopressin"],"ตัด amino + D-arginine","เลือก V₂ อยู่นาน · Na⁺ ต่ำ","-pressin = vasopressin analog"],
   ["Carboprost",["carbo","pro","st"],["15-methyl","prostaglandin","ตัวเชื่อม"],"PGF₂α ที่ทนการทำลาย","มดลูกบีบแรง · หลอดลมตีบ","-prost = prostaglandin"]][cur===3?v:0];
   tx(svg,"#mh",D[0]);[0,1,2].forEach(i=>{tx(svg,"#mp"+i,D[1][i]);tx(svg,"#mt"+i,D[2][i]);});tx(svg,"#mr1",D[3]);tx(svg,"#mr2",D[4]);return cur===3?`<b>${D[0]}</b>: ${D[5]}`:END;}}}
];
})();
