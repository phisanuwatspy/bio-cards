/* DRUG CITY · 14 Nutrition · Explore animations */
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
ANS.c14=[
{tp:"fsv",t:"วิตามิน D ถูกกระตุ้นสองครั้ง",
 svg:`${N("v1",70,50,110,"ผิว · อาหาร",{s:Y,fs:11.5,ht:28})}${AR("va",126,50,166,50)}${N("v2",220,50,100,"ตับ",{s:OR,fs:12,ht:28})}${AR("vb",271,50,311,50)}${N("v3",360,50,90,"ไต",{s:PU,fs:12,ht:28,tid:"v3t"})}${X("vx",405,32,10)}
 ${T(220,84,"25-OH-D",{fs:11,c:OR})}${T(360,84,"calcitriol",{fs:11,c:PU})}${meter("vm",120,"D รูปออกฤทธิ์",GR)}${N("vq",240,190,360,"",{s:MU,fs:12,ht:28,tid:"vqt"})}${LAB("v")}`,
 steps:[
 {c:"Vitamin D3 ต้องผ่าน<b>ตับ</b> (25-OH) และ<b>ไต</b> (1α-OH) จึงเป็น <b>calcitriol</b>",run:A=>{SAY(A,"v","กระตุ้นสองครั้ง","A D E K ละลายในไขมัน สะสมได้");}},
 {c:"ลองเอง: เลือกผู้ป่วยและยา",run:A=>{SAY(A,"v","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"กรณี",o:["ไตปกติ + cholecalciferol","CKD ระยะ 5 + cholecalciferol","CKD ระยะ 5 + calcitriol"],v:1,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;bar(svg,"vm",[90,20,90][v],100,270);svg.querySelector("#vm").setAttribute("fill",v===1?RED:GR);svg.querySelector("#vx").style.opacity=v===1?1:0;
   tx(svg,"#v3t",v?"ไตเสีย":"ไต");tx(svg,"#vqt",["800–2,000 IU/วัน","ไตเปลี่ยนรูปไม่ได้","ข้ามทั้งสองขั้น · ระวัง Ca²⁺ สูง"][v]);tx(svg,"#vn","");tx(svg,"#vd","");
   return ["ไตปกติ: เปลี่ยนรูปได้เอง","<b>CKD รุนแรง</b>: 1α-hydroxylase ไม่พอ","<b>Calcitriol</b> หรือ alfacalcidol แทน"][v];}}},

{tp:"vk",t:"ส่งกุญแจใหม่เป็นกล่อง",
 svg:`${N("k1",120,50,190,"Warfarin ปิด VKORC1",{s:RED,fs:11.5,ht:28})}${N("k2",360,50,190,"Vitamin K1 ขนาดสูง",{s:GR,fs:11.5,ht:28})}
 ${meter("km",104,"INR",RED)}${N("kq",240,166,360,"",{s:MU,fs:12.5,ht:30,tid:"kqt"})}${N("kw",240,212,360,"",{s:MU,fs:11.5,ht:26,tid:"kwt"})}${LAB("k")}`,
 steps:[
 {c:"Warfarin ปิด <b>VKORC1</b> · vitamin K1 ขนาดสูง<b>ข้ามการปิด</b> → factor II VII IX X กลับมา",run:A=>{SAY(A,"k","ข้ามด่าน","");}},
 {c:"ลองเอง: เลือกสถานการณ์",run:A=>{SAY(A,"k","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"สถานการณ์",o:["INR 6 ไม่มีเลือดออก","INR 12 ไม่มีเลือดออก","เลือดออกในสมอง INR 4","ทารกแรกเกิด"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;bar(svg,"km",[6,12,4,1.2][v],12,270);
   tx(svg,"#kqt",["งด warfarin 1–2 มื้อ + K1 1–2.5 mg กิน","K1 2.5–5 mg กิน","K1 5–10 mg IV ช้า + PCC","K1 1 mg IM แรกคลอด"][v]);tx(svg,"#kwt",["ขนาดต่ำ ไม่ดื้อ warfarin","ตรวจ INR ซ้ำใน 24 h","IV ≥ 20 นาที กัน anaphylactoid","ป้องกัน VKDB"][v]);
   svg.querySelector("#kq rect").setAttribute("stroke",v===2?RED:GR);tx(svg,"#kn",`INR ${[6,12,4,"—"][v]}`);tx(svg,"#kd","");
   return ["ใช้ warfarin ต่อ → <b>ขนาดต่ำ</b>","INR สูงมาก ไม่มีเลือดออก","<b>เลือดออกรุนแรง</b>: IV + PCC","<b>ทารก</b>: 1 mg IM"][v];}}},

{tp:"b16",t:"หัวเทียนของเครื่องยนต์ glucose",
 svg:`${N("t1",120,50,190,"ผู้ติดสุรา ขาดอาหาร",{s:Y,fs:11.5,ht:28})}${N("t2",360,50,190,"Thiamine ต่ำ",{s:OR,fs:12,ht:28})}
 ${N("t3",120,116,190,"ให้ glucose ก่อน",{s:RED,fs:12,ht:28,h:1})}${N("t4",360,116,190,"Wernicke's",{s:RED,fs:12,ht:28,h:1})}
 ${N("t5",120,182,190,"Thiamine 500 mg IV ก่อน",{s:GR,fs:11.5,ht:28,h:1})}${N("t6",360,182,190,"สมองใช้ glucose ได้",{s:GR,fs:11.5,ht:28,h:1})}${LAB("t")}`,
 steps:[
 {c:"Thiamine pyrophosphate เป็น <b>หัวเทียน</b>ให้สมองเผาผลาญ glucose · ผู้ติดสุรามักขาด",run:A=>{SAY(A,"t","หัวเทียนหมด","");}},
 {c:"ให้ <b>glucose ก่อน</b> → ใช้ thiamine ที่เหลือหมด → <b>Wernicke's</b> (สับสน ตากระตุก เดินเซ)",run:A=>{A.on("#t3",300).on("#t4",300);SAY(A,"t","เติมน้ำมันโดยไม่มีหัวเทียน","");}},
 {c:"ถูกต้อง: <b>thiamine 500 mg IV TID</b> ก่อนหรือพร้อม glucose",run:A=>{A.on("#t5",300).on("#t6",300);SAY(A,"t","ใส่หัวเทียนก่อน","B6 คู่ isoniazid · B6 ขนาดสูงก็ทำ neuropathy");}}]},

{tp:"b12",t:"สองช่างกับงานพิเศษ",
 svg:`${meter("bm1",50,"Hb",RED)}${meter("bm2",84,"เส้นประสาท",BL)}${N("bq",240,150,360,"",{s:MU,fs:12.5,ht:30,tid:"bqt"})}${N("bw",240,200,360,"",{s:MU,fs:11.5,ht:26,tid:"bwt"})}${LAB("b")}`,
 steps:[
 {c:"B12 และ folate ร่วมสร้าง DNA · <b>B12</b> ดูแล <b>myelin</b> ด้วย",run:A=>{SAY(A,"b","สองช่าง","");}},
 {c:"ลองเอง: เลือกการรักษา (แบบจำลอง)",run:A=>{SAY(A,"b","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"กรณี",o:["ขาด B12 ยังไม่รักษา","ขาด B12 ให้ folic acid เดี่ยว","ขาด B12 ให้ B12","ขาด folate ให้ folic acid"],v:1,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;bar(svg,"bm1",[40,85,85,85][v],100,270);bar(svg,"bm2",[50,20,85,90][v],100,270);svg.querySelector("#bm2").setAttribute("fill",v===1?RED:BL);
   tx(svg,"#bqt",["Megaloblastic anemia + ชาปลายมือ","Hb ดีขึ้น แต่เส้นประสาทเสียต่อ","1,000 µg IM หรือกินขนาดสูง","0.4–5 mg/วัน"][v]);tx(svg,"#bwt",["ตรวจ B12 ก่อน","อันตราย: บังการขาด B12","ระวัง K⁺ ต่ำช่วงแรก","metformin PPI ทำขาด B12"][v]);
   svg.querySelector("#bq rect").setAttribute("stroke",v===1?RED:GR);tx(svg,"#bn","");tx(svg,"#bd","");
   return ["ยังไม่รักษา","<b>Folic เดี่ยว</b>: เลือดหลอก เส้นประสาทพัง","<b>B12</b>: แก้ทั้งเลือดและเส้นประสาท","<b>Folate deficiency</b>: folic acid พอ"][v];}}},

{tp:"ca",t:"กุญแจที่ต้องใช้น้ำกรด",
 svg:`${N("c1",120,50,190,"Carbonate 40%",{s:OR,fs:12,ht:28})}${N("c2",360,50,190,"Citrate 21%",{s:BL,fs:12,ht:28})}
 ${meter("cm",104,"Calcium ที่ดูดซึม",GR)}${N("cq",240,166,360,"",{s:MU,fs:12.5,ht:30,tid:"cqt"})}${N("cw",240,212,360,"",{s:MU,fs:11.5,ht:26,tid:"cwt"})}${LAB("c")}`,
 steps:[
 {c:"<b>Carbonate</b> 40% elemental แต่<b>ต้องการกรด</b> · <b>citrate</b> 21% ไม่ต้องอาศัยกรด",run:A=>{SAY(A,"c","สองเกลือ","");}},
 {c:"ลองเอง: เลือกวิธีกิน (แบบจำลอง)",run:A=>{SAY(A,"c","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"วิธี",o:["Carbonate พร้อมอาหาร","Carbonate ท้องว่าง + PPI","Citrate + PPI","Carbonate 1,500 mg ครั้งเดียว"],v:1,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;bar(svg,"cm",[80,30,78,45][v],100,270);svg.querySelector("#cm").setAttribute("fill",v===1||v===3?OR:GR);
   tx(svg,"#cqt",["ดูดซึมดี · ท้องผูกได้","กรดน้อย ดูดซึมไม่ดี","ไม่ต้องอาศัยกรด","เกิน 500 mg ดูดซึมอิ่มตัว"][v]);tx(svg,"#cwt","เว้น levothyroxine FQ tetracycline ≥ 4 h");tx(svg,"#cn","");tx(svg,"#cd","");
   return ["<b>Carbonate</b> ต้องกินพร้อมอาหาร","<b>PPI</b> ลดกรด → carbonate ดูดซึมแย่","<b>Citrate</b> เหมาะผู้ใช้ PPI","แบ่งกินครั้งละ <b>≤ 500 mg</b>"][v];}}},

{tp:"mgk",t:"ฝาปิดถัง K⁺",
 svg:`<rect x="60" y="40" width="110" height="160" rx="12" fill="none" stroke="${BL}" stroke-width="3"/><rect id="kf" x="63" y="120" width="104" height="77" rx="10" fill="${GR}" opacity=".7"/>${T(115,214,"ถัง K⁺",{fs:12,c:BL})}
 <rect id="lid" x="50" y="30" width="130" height="12" rx="6" fill="${Y}"/>${T(115,24,"Mg²⁺",{id:"lidt",fs:11.5,c:Y})}${P("lk","M115 200 V250")}
 ${N("mq",330,80,220,"",{s:MU,fs:12.5,ht:30,tid:"mqt"})}${N("mw",330,140,220,"",{s:MU,fs:11.5,ht:26,tid:"mwt"})}${LAB("m")}`,
 steps:[
 {c:"Mg²⁺ ต่ำ → ไต<b>รั่ว K⁺</b> ต่อเนื่อง · เติม K⁺ เท่าไรก็ไม่ขึ้น",run:A=>{SAY(A,"m","ฝาหาย","PPI diuretic ทำ Mg²⁺ ต่ำ");}},
 {c:"ลองเอง: เลือกการรักษา (แบบจำลอง)",run:A=>{SAY(A,"m","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"การรักษา",o:["เติม KCl อย่างเดียว","เติม Mg²⁺ ก่อน แล้ว KCl","KCl IV push"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const h=[40,140,150][v];const r=svg.querySelector("#kf");r.setAttribute("height",h);r.setAttribute("y",197-h);r.setAttribute("fill",v===2?RED:GR);
   svg.querySelector("#lid").style.opacity=v===1?1:.15;tx(svg,"#lidt",v===1?"Mg²⁺ ปิดฝา":"ฝาหาย");
   tx(svg,"#mqt",["K⁺ ยังต่ำ 2.9","K⁺ ขึ้นเป็น 4.0","หัวใจหยุด"][v]);tx(svg,"#mwt",["ไตรั่ว K⁺ ต่อ","MgO 400–800 mg/วัน","ห้ามเด็ดขาด ≤ 10 mmol/h"][v]);svg.querySelector("#mq rect").setAttribute("stroke",v===1?GR:RED);
   tx(svg,"#mn","");tx(svg,"#md","");
   return ["เติมถังที่ไม่มีฝา","<b>ปิดฝา (Mg²⁺) ก่อน</b> แล้วเติม K⁺","<b>IV push</b> K⁺ พุ่ง → arrhythmia"][v];}}},

{tp:"fe",t:"ยามประตูลำไส้",
 svg:`${meter("fm1",50,"เหล็กที่ดูดซึม",GR)}${meter("fm2",84,"Hepcidin",RED)}${meter("fm3",118,"ท้องไส้ปั่นป่วน",OR)}${N("fq",240,180,360,"",{s:MU,fs:12.5,ht:30,tid:"fqt"})}${LAB("f")}`,
 steps:[
 {c:"Fe²⁺ ดูดซึมผ่าน <b>DMT1</b> · หลังได้เหล็ก ตับหลั่ง <b>hepcidin</b> ปิดประตูราว 24–48 h",run:A=>{SAY(A,"f","ยามประตู","");}},
 {c:"ลองเอง: เลือกวิธีกิน (แบบจำลอง)",run:A=>{SAY(A,"f","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"วิธี",o:["วันละ 3 ครั้ง","วันละครั้ง","วันเว้นวัน","วันละครั้ง + ชา","วันละครั้ง + vitamin C"],v:2,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const F=[[45,90,85],[60,60,45],[75,30,30],[30,60,45],[75,60,45]][v];["fm1","fm2","fm3"].forEach((k,i)=>bar(svg,k,F[i],100,270));
   tx(svg,"#fqt",["hepcidin สูงตลอด ดูดซึมแย่","มาตรฐาน 60–65 mg elemental","hepcidin ลดก่อนมื้อถัดไป","tannin จับเหล็ก","vitamin C ช่วยรีดิวซ์"][v]);tx(svg,"#fn","");tx(svg,"#fd","ให้ต่อ 3 เดือนหลัง Hb ปกติ");
   return ["วันละหลายครั้ง<b>ไม่ดีกว่า</b> ADR มากกว่า","วันละครั้งท้องว่าง","<b>วันเว้นวัน</b> อาจดูดซึมดีที่สุด","<b>ชา กาแฟ calcium PPI</b> ลดการดูดซึม","<b>Vitamin C</b> เพิ่มการดูดซึม"][v];}}},

{tp:"znp",t:"ช่างซ่อมผนังกับผู้เช่าดี",
 svg:`<rect x="40" y="40" width="400" height="60" rx="14" fill="#13294A" stroke="${BL}" stroke-width="2"/>${T(240,64,"ผนังลำไส้",{fs:12,c:BL})}${T(240,86,"ท้องเสีย: เยื่อบุเสีย",{id:"zt",fs:11.5,c:RED})}
 ${N("z1",120,140,190,"Zinc 20 mg × 10–14 วัน",{s:GR,fs:11.5,ht:28,h:1})}${N("z2",360,140,190,"+ ORS",{s:BL,fs:12,ht:28,h:1})}
 ${N("z3",120,196,190,"Probiotic ยึดที่เกาะ",{s:PU,fs:11.5,ht:28,h:1})}${N("z4",360,196,190,"ระวังภูมิคุ้มกันต่ำ",{s:RED,fs:11.5,ht:28,h:1})}${LAB("z")}`,
 steps:[
 {c:"ท้องเสียเด็ก: เยื่อบุลำไส้เสีย · <b>WHO: zinc + ORS</b>",run:A=>{A.on("#z1",300).on("#z2",300);A.txt("#zt","zinc ซ่อมเยื่อบุ");SAY(A,"z","ช่างซ่อม","< 6 เดือน 10 mg · ≥ 6 เดือน 20 mg");}},
 {c:"<b>Probiotic</b> แย่งที่เกาะ ป้องกันท้องเสียจากยาฆ่าเชื้อ · ผลขึ้นกับสายพันธุ์",run:A=>{A.on("#z3",400);SAY(A,"z","ผู้เช่าดี","เว้นยาฆ่าเชื้อ 2 h");}},
 {c:"ผู้ภูมิคุ้มกันต่ำ central line → <b>ติดเชื้อในกระแสเลือด</b> · zinc ระยะยาว → ขาดทองแดง",run:A=>{A.on("#z4",400);SAY(A,"z","จุดระวัง","");}}]},

{tp:"om",t:"ปิดโรงงาน mevalonate",
 svg:`${N("o1",80,50,120,"HMG-CoA",{s:Y,fs:12,ht:28})}${AR("oa",142,50,186,50)}${N("o2",250,50,120,"Mevalonate",{s:OR,fs:12,ht:28})}${X("ox",250,30,10)}
 ${AR("ob",250,66,150,110)}${AR("oc",250,66,350,110)}${N("o3",130,128,160,"Cholesterol ↓",{s:GR,fs:12,ht:28})}${N("o4",370,128,160,"CoQ10 ↓",{s:PU,fs:12,ht:28})}
 ${N("o5",240,196,360,"Omega-3 2–4 g: TG ↓ (คนละกลไก)",{s:BL,fs:12,ht:28,h:1})}${LAB("o")}`,
 steps:[
 {c:"<b>Statin</b> ยับยั้ง HMG-CoA reductase → mevalonate ลด",run:A=>{A.on("#ox",400);SAY(A,"o","ปิดโรงงาน","");}},
 {c:"ปลายทางลดทั้งคู่: <b>cholesterol</b> (เป้าหมาย) และ <b>CoQ10</b> (ผลพลอยได้) · เสริม CoQ10 หลักฐานอ่อน",run:A=>{A.pulse("#o4");SAY(A,"o","สองผลจากที่เดียว","CoQ10 → INR ลด");}},
 {c:"<b>Omega-3</b> 2–4 g/วัน ลดการสร้าง TG ที่ตับ · ADR AF เรอกลิ่นปลา",run:A=>{A.on("#o5",400);SAY(A,"o","TG > 500 mg/dL","");}}]},

{tp:"chel",t:"แม่เหล็กในลำไส้",
 svg:`${N("h1",120,50,190,"Levothyroxine",{s:BL,fs:12,ht:28})}${N("h2",360,50,190,"Calcium · เหล็ก",{s:OR,fs:12,ht:28})}
 ${meter("hm",110,"Levothyroxine ที่ดูดซึม",GR)}${N("hq",240,176,360,"",{s:MU,fs:12.5,ht:30,tid:"hqt"})}${LAB("h")}`,
 steps:[
 {c:"Ca²⁺ Fe²⁺ Mg²⁺ Zn²⁺ <b>จับ</b> levothyroxine FQ tetracycline bisphosphonate ในลำไส้",run:A=>{SAY(A,"h","แม่เหล็ก","");}},
 {c:"ลองเอง: ลากชั่วโมงที่เว้นระหว่างยา (แบบจำลอง)",run:A=>{SAY(A,"h","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"เว้นระหว่างยา (ชั่วโมง)",min:0,max:6,step:0.5,v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const p=Math.round(100-60*Math.exp(-v/1.5));bar(svg,"hm",p,100,270);svg.querySelector("#hm").setAttribute("fill",v>=4?GR:v>=2?OR:RED);
   tx(svg,"#hqt",v>=4?"ดูดซึมใกล้ปกติ":"ยังถูกจับบางส่วน");tx(svg,"#hn",`~${p}%`);tx(svg,"#hd","");
   return `เว้น ${v} h → ดูดซึม ~${p}% · แนะนำ <b>≥ 4 h</b> · ตัวเลขโดยประมาณ`;}}},

{tp:"name",t:"ต่อจิ๊กซอว์ชื่อวิตามิน",
 svg:`${[0,1,2].map(i=>`<g id="m${i}"><rect x="${30+i*142}" y="52" width="136" height="54" rx="12" fill="#13294A" stroke="${[BL,Y,GR][i]}" stroke-width="3"/><text id="mp${i}" x="${98+i*142}" y="86" font-size="20" font-weight="700" fill="${[BL,Y,GR][i]}" text-anchor="middle">${["chole","calci","ferol"][i]}</text></g><g id="me${i}" style="opacity:0">${AR("ma"+i,98+i*142,112,98+i*142,134,{c:[BL,Y,GR][i]})}<text id="mt${i}" x="${98+i*142}" y="152" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">${["cholesterol","calcium","sterol"][i]}</text></g>`).join("")}
 <g id="mr" style="opacity:0"><rect x="40" y="176" width="400" height="56" rx="14" fill="#0B1626" stroke="${OR}" stroke-width="2"/><text id="mr1" x="240" y="200" font-size="13.5" font-weight="700" fill="${OR}" text-anchor="middle">Vitamin D3 จากผิว</text><text id="mr2" x="240" y="221" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">ตับ → ไต → calcitriol</text></g>
 ${T(240,34,"Cholecalciferol",{id:"mh",fs:17,fw:700})}${LAB("nm")}`,
 steps:[
 {c:"แยกชื่อเป็นชิ้น",run:A=>{A.pulse("#m1");SAY(A,"nm","ขั้นที่ 1 · แยกชิ้น","");}},
 {c:"แปลแต่ละชิ้น",run:A=>{A.on("#me0").later(350,A=>A.on("#me1")).later(700,A=>A.on("#me2"));SAY(A,"nm","ขั้นที่ 2 · แปลความหมาย","");}},
 {c:"จากชื่อ เดา<b>วิตามินและจุดจำ</b>",run:A=>{A.on("#mr",700);SAY(A,"nm","ขั้นที่ 3 · เดาผล","");}},
 {c:"ลองเอง: เลือกชื่ออื่น เดาก่อนอ่านเฉลย",run:A=>{SAY(A,"nm","ลองเดาก่อน","");}}],
 ctl:{k:"pick",l:"เลือกชื่อ",o:["Cholecalciferol","Phytonadione","Pyridoxine","Cyanocobalamin","Ascorbic acid"],v:0,go:3,
  set:(svg,v,live,cur)=>{const D=[["Cholecalciferol",["chole","calci","ferol"],["cholesterol","calcium","sterol"],"Vitamin D3 จากผิว","ตับ → ไต → calcitriol","= vitamin D3"],
   ["Phytonadione",["phyto","na","dione"],["พืช","naphtho","quinone"],"Vitamin K1 จากพืช","แก้ warfarin · IV ช้า","= vitamin K1"],
   ["Pyridoxine",["pyrid","ox","ine"],["pyridine","oxy","amine"],"Vitamin B6","คู่ isoniazid · > 100 mg neuropathy","= vitamin B6"],
   ["Cyanocobalamin",["cyano","cobal","amin"],["cyanide group","cobalt","vitamin"],"Vitamin B12","ต้อง intrinsic factor · myelin","= vitamin B12"],
   ["Ascorbic acid",["a","scorb","ic"],["ไม่","scurvy","acid"],"Vitamin C กัน scurvy","ช่วยดูดซึมเหล็ก · นิ่ว oxalate","= vitamin C"]][cur===3?v:0];
   tx(svg,"#mh",D[0]);[0,1,2].forEach(i=>{tx(svg,"#mp"+i,D[1][i]);tx(svg,"#mt"+i,D[2][i]);});tx(svg,"#mr1",D[3]);tx(svg,"#mr2",D[4]);return cur===3?`<b>${D[0]}</b> ${D[5]}`:END;}}}
];
})();
