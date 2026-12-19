/* DRUG CITY · 16 Oncology · Explore animations */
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
ANS.c16=[
{tp:"alk",t:"ลวดเย็บ DNA",
 svg:`<line x1="60" y1="60" x2="300" y2="60" stroke="${BL}" stroke-width="6" stroke-linecap="round"/><line x1="60" y1="110" x2="300" y2="110" stroke="${PU}" stroke-width="6" stroke-linecap="round"/>${T(40,64,"DNA",{fs:11,c:MU})}
 <g id="stp" style="opacity:0"><path d="M150 60 V110 M200 60 V110" stroke="${Y}" stroke-width="5"/></g>${T(380,90,"แยกสายไม่ได้",{id:"spt",fs:12.5,c:Y,h:1})}
 ${N("a1",120,170,190,"Acrolein → กระเพาะปัสสาวะ",{s:RED,fs:11.5,ht:28,h:1})}${N("a2",360,170,190,"Hemorrhagic cystitis",{s:RED,fs:11.5,ht:28,h:1})}${AR("aa",216,170,263,170,{h:1})}
 ${N("a3",240,224,360,"Mesna + ดื่มน้ำ 2–3 L/วัน",{s:GR,fs:12,ht:28,h:1})}${LAB("ak")}`,
 steps:[
 {c:"Cyclophosphamide เป็น prodrug → ตับ (<b>CYP2B6</b>) เปลี่ยนเป็น phosphoramide mustard",run:A=>{SAY(A,"ak","ต้องกระตุ้นก่อน","");}},
 {c:"<b>เชื่อมขวาง guanine</b> ระหว่างสองสาย → DNA แยกไม่ได้ → ไม่เจาะจงวงจรเซลล์",run:A=>{A.on("#stp",400).on("#spt",400);SAY(A,"ak","ลวดเย็บ","");}},
 {c:"ได้ <b>acrolein</b> ออกทางปัสสาวะ → <b>hemorrhagic cystitis</b>",run:A=>{A.on("#a1",300).on("#aa",300).on("#a2",300);SAY(A,"ak","เศษลวดคม","");}},
 {c:"ป้องกันด้วย <b>mesna</b> + ดื่มน้ำมาก · ifosfamide ต้องให้ mesna เสมอ",run:A=>{A.on("#a3",400);SAY(A,"ak","ถุงมือ","ifosfamide encephalopathy → methylene blue");}}]},

{tp:"plat",t:"คีมหนีบ DNA สามแบบ",
 svg:`${meter("pm1",34,"ไต",RED)}${meter("pm2",66,"หู",OR)}${meter("pm3",98,"เกล็ดเลือดต่ำ",PU)}${meter("pm4",130,"ชาเมื่อเย็น",BL)}${meter("pm5",162,"อาเจียน",Y)}
 ${N("pq",240,222,360,"",{s:MU,fs:12.5,ht:30,tid:"pqt"})}${LAB("p")}`,
 steps:[
 {c:"ในเซลล์ Cl⁻ ต่ำ → chloride หลุด → platinum จับ <b>guanine</b> → DNA งอ",run:A=>{SAY(A,"p","กลไกเดียวกัน","");}},
 {c:"ลองเอง: เลือก platinum แล้วดูพิษเด่น (แบบจำลอง)",run:A=>{SAY(A,"p","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"ยา",o:["Cisplatin","Carboplatin","Oxaliplatin"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const F=[[90,80,30,20,95],[25,15,85,15,50],[20,10,40,90,55]][v];["pm1","pm2","pm3","pm4","pm5"].forEach((k,i)=>bar(svg,k,F[i],100,270));
   tx(svg,"#pqt",["NSS + Mg · NK1 + 5-HT₃ + dexa","Calvert: AUC × (GFR + 25)","ผสม D5W · เลี่ยงความเย็น"][v]);tx(svg,"#pn","");tx(svg,"#pd","");
   return ["<b>Cisplatin</b>: ไต หู อาเจียนมากสุด","<b>Carboplatin</b>: เกล็ดเลือดต่ำ","<b>Oxaliplatin</b>: ชาเมื่อเย็น"][v];}}},

{tp:"anth",t:"บัญชีหัวใจที่ถอนได้จำกัด",
 svg:`${meter("hm1",50,"ขนาดสะสม",OR)}${meter("hm2",84,"หัวใจล้มเหลว",RED)}${N("hq",240,150,360,"",{s:MU,fs:12.5,ht:30,tid:"hqt"})}${N("hw",240,200,360,"ตรวจ LVEF · dexrazoxane ป้องกัน",{s:GR,fs:11.5,ht:26})}${LAB("h")}`,
 steps:[
 {c:"Anthracycline <b>แทรก DNA</b> · ดัก topo II · free radical ผ่านเหล็กทำร้าย<b>หัวใจ</b>",run:A=>{SAY(A,"h","ได้ผลกว้าง แต่หัวใจรับกรรม","");}},
 {c:"ลองเอง: ลากขนาดสะสมของ doxorubicin (แบบจำลอง)",run:A=>{SAY(A,"h","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"Doxorubicin สะสม (mg/m²)",min:0,max:700,step:50,v:300,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const r=v<=300?2*v/300:v<=450?2+(v-300)/150*3:v<=550?5+(v-450)/100*21:26+(v-550)/150*22;
   bar(svg,"hm1",v,700,270);bar(svg,"hm2",r,50,270);tx(svg,"#hqt",v>=450?"ถึงขีดจำกัด 450–550":"ยังไม่ถึงขีดจำกัด");svg.querySelector("#hq rect").setAttribute("stroke",v>=450?RED:GR);tx(svg,"#hn",`~${Math.round(r)}%`);tx(svg,"#hd","");
   return `สะสม ${v} mg/m² → เสี่ยงหัวใจล้มเหลว ~${Math.round(r)}% · ตัวเลขโดยประมาณ`;}}},

{tp:"tax",t:"กาวบนนั่งร้าน",
 svg:`${[0,1,2,3,4,5].map(i=>`<rect id="tb${i}" x="${70+i*36}" y="70" width="30" height="22" rx="6" fill="${i%2?BL:PU}"/>`).join("")}${T(180,58,"Microtubule",{fs:12,c:MU})}
 <rect id="glue" x="66" y="64" width="216" height="34" rx="10" fill="none" stroke="${Y}" stroke-width="4" style="opacity:0"/>${T(380,86,"รื้อไม่ได้",{id:"tgt",fs:12.5,c:Y,h:1})}
 ${N("x1",130,150,200,"ค้างที่ M-phase",{s:RED,fs:12,ht:28,h:1})}${N("x2",350,150,200,"Neuropathy · neutropenia",{s:OR,fs:11.5,ht:28,h:1})}
 ${N("x3",240,212,380,"Premed: dexamethasone + H₁ + H₂",{s:GR,fs:12,ht:28,h:1})}${LAB("tx")}`,
 steps:[
 {c:"Microtubule ต้อง<b>ประกอบและรื้อ</b>ได้ เพื่อดึงโครโมโซมแยก",run:A=>{A.pulse("#tb2");SAY(A,"tx","นั่งร้าน","");}},
 {c:"Taxane จับ β-tubulin → <b>เสถียรเกิน รื้อไม่ได้</b>",run:A=>{A.on("#glue",400).on("#tgt",400);SAY(A,"tx","เทกาว","");}},
 {c:"เซลล์<b>ค้างที่ M-phase</b> แล้วตาย · ADR neuropathy neutropenia",run:A=>{A.on("#x1",300).on("#x2",300);SAY(A,"tx","","");}},
 {c:"Paclitaxel แพ้ <b>Cremophor</b> → premed · docetaxel <b>บวมน้ำ</b> → dexamethasone",run:A=>{A.on("#x3",400);SAY(A,"tx","neutrophil < 1,500 ห้ามให้","");}}]},

{tp:"vinca",t:"ขโมยเสานั่งร้าน",
 svg:`${meter("vm1",50,"Neuropathy",PU)}${meter("vm2",84,"กดไขกระดูก",RED)}${meter("vm3",118,"ท้องผูก",OR)}${N("vq",240,180,360,"",{s:MU,fs:12.5,ht:30,tid:"vqt"})}${N("vw",240,226,380,"IV เท่านั้น · เข้าไขสันหลังถึงตาย",{s:RED,fs:11.5,ht:26})}${LAB("v")}`,
 steps:[
 {c:"Vinca จับ tubulin dimer → <b>microtubule ประกอบไม่ได้</b> → ไม่มี spindle",run:A=>{SAY(A,"v","ไม่มีเสา","");}},
 {c:"ลองเอง: เลือกยา (แบบจำลอง)",run:A=>{SAY(A,"v","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"ยา",o:["Vincristine","Vinblastine"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const F=[[90,20,80],[35,90,30]][v];["vm1","vm2","vm3"].forEach((k,i)=>bar(svg,k,F[i],100,270));
   tx(svg,"#vqt",["≤ 2 mg/ครั้ง · CHOP ALL","ABVD · Hodgkin"][v]);tx(svg,"#vn","");tx(svg,"#vd","");
   return ["<b>Vincristine</b>: ทำร้ายเส้นประสาท","Vin<b>blast</b>ine: ระเบิดไขกระดูก"][v];}}},

{tp:"topo",t:"จับมือช่างตัดต่อสายไฟ",
 svg:`${N("o1",120,50,190,"Topoisomerase I",{s:BL,fs:12,ht:28})}${N("o2",360,50,190,"Topoisomerase II",{s:PU,fs:12,ht:28})}
 ${N("o3",120,100,190,"Irinotecan → SN-38",{s:BL,fs:11.5,ht:26,h:1})}${N("o4",360,100,190,"Etoposide",{s:PU,fs:12,ht:26,h:1})}
 ${N("o5",120,150,190,"UGT1A1 ทำลาย SN-38",{s:Y,fs:11.5,ht:26,h:1})}${N("o6",360,150,190,"หยด ≥ 30–60 นาที",{s:Y,fs:11.5,ht:26,h:1})}
 ${N("o7",120,206,190,"ระยะแรก → atropine",{s:GR,fs:11.5,ht:26,h:1})}${N("o8",360,206,190,"ระยะหลัง → loperamide",{s:GR,fs:11.5,ht:26,h:1})}${LAB("tp")}`,
 steps:[
 {c:"Topoisomerase <b>ตัดสาย DNA คลายเกลียวแล้วต่อกลับ</b>",run:A=>{SAY(A,"tp","ช่างตัดต่อ","");}},
 {c:"<b>Irinotecan</b> (→ SN-38) จับ topo I · <b>etoposide</b> จับ topo II → สายขาดค้าง",run:A=>{A.on("#o3",300).on("#o4",300);SAY(A,"tp","จับมือช่างไว้","");}},
 {c:"SN-38 ถูกทำลายด้วย <b>UGT1A1</b> (*28 → neutropenia) · etoposide หยดเร็ว → ความดันตก",run:A=>{A.on("#o5",300).on("#o6",300);SAY(A,"tp","","");}},
 {c:"Irinotecan ท้องเสีย<b>สองระยะ</b>",run:A=>{A.on("#o7",300).on("#o8",300);SAY(A,"tp","ท้องเสียสองแบบ","");}}]},

{tp:"pyr",t:"กุญแจปลอมกับช่างกู้ DPD",
 svg:`${meter("um1",50,"ระดับ 5-FU",OR)}${meter("um2",84,"พิษรุนแรง",RED)}${N("uq",240,150,360,"",{s:MU,fs:12.5,ht:30,tid:"uqt"})}${N("uw",240,200,360,"ตรวจ DPYD ก่อนเริ่ม",{s:Y,fs:12,ht:26})}${LAB("u")}`,
 steps:[
 {c:"5-FU → FdUMP <b>ล็อก thymidylate synthase</b> · leucovorin ล็อกแน่นขึ้น",run:A=>{SAY(A,"u","กุญแจปลอม","");}},
 {c:"ลองเอง: เลือกระดับเอนไซม์ DPD (แบบจำลอง)",run:A=>{SAY(A,"u","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"DPD",o:["ปกติ","ขาดบางส่วน","ขาดสมบูรณ์"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;bar(svg,"um1",[30,65,100][v],100,270);bar(svg,"um2",[15,55,100][v],100,270);
   tx(svg,"#uqt",["ขนาดมาตรฐาน","ลดขนาดตามผล DPYD","ห้ามใช้ 5-FU capecitabine"][v]);svg.querySelector("#uq rect").setAttribute("stroke",[GR,OR,RED][v]);tx(svg,"#un","");tx(svg,"#ud","");
   return ["DPD ทำลาย 5-FU 80%","<b>ขาดบางส่วน</b> → ลดขนาด","<b>ขาดสมบูรณ์</b> → พิษถึงตาย · brivudine ก็ปิด DPD"][v];}}},

{tp:"mtx",t:"น้ำท่วมกับเรือกู้ภัย",
 svg:`${meter("mm1",50,"MTX ที่ 72 h",OR)}${meter("mm2",84,"ไตเสีย",RED)}${meter("mm3",118,"กดไขกระดูก",PU)}${N("mq",240,180,360,"",{s:MU,fs:12.5,ht:30,tid:"mqt"})}${LAB("m")}`,
 steps:[
 {c:"HD-MTX ปิด <b>DHFR</b> ท่วมเซลล์มะเร็ง · ต้องมี<b>น้ำ ปัสสาวะด่าง leucovorin</b>",run:A=>{SAY(A,"m","น้ำท่วมตั้งใจ","");}},
 {c:"ลองเอง: เลือกสถานการณ์ (แบบจำลอง)",run:A=>{SAY(A,"m","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"สถานการณ์",o:["ครบทุกขั้น","ไม่ทำปัสสาวะด่าง","ลืม leucovorin","กิน ibuprofen ร่วม"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;const F=[[10,10,15],[70,80,60],[15,15,85],[65,45,60]][v];["mm1","mm2","mm3"].forEach((k,i)=>bar(svg,k,F[i],100,270));
   tx(svg,"#mqt",["ระดับลดตามเป้า","ผลึกในไต MTX ค้าง","เซลล์ปกติไม่ได้กู้","NSAID ลดการขับ"][v]);svg.querySelector("#mq rect").setAttribute("stroke",v?RED:GR);tx(svg,"#mn","");tx(svg,"#md","");
   return ["<b>ครบ</b>: ปลอดภัย","ต้อง <b>pH ≥ 7</b>","<b>Leucovorin</b> ตั้งแต่ 24 h","เลี่ยง <b>NSAID PPI penicillin</b> · ไตวาย → glucarpidase"][v];}}},

{tp:"tgt",t:"กุญแจเฉพาะประตู",
 svg:`<rect x="50" y="40" width="160" height="90" rx="16" fill="#13294A" stroke="${OR}" stroke-width="3"/>${T(130,62,"BCR-ABL",{fs:12.5,c:OR})}<rect id="atp" x="105" y="78" width="50" height="34" rx="8" fill="#0B1626" stroke="${OR}" stroke-dasharray="4 3"/>
 <g id="ima" style="opacity:0"><rect x="108" y="81" width="44" height="28" rx="6" fill="${GR}"/>${T(130,100,"IMA",{fs:11,c:"#0B1626"})}</g>
 <rect x="280" y="80" width="40" height="90" rx="10" fill="#13294A" stroke="${PK}" stroke-width="3"/>${T(300,190,"HER2",{fs:12.5,c:PK})}
 <g id="ab" style="opacity:0"><path d="M300 78 V52 M300 52 L278 30 M300 52 L322 30" stroke="${BL}" stroke-width="6" stroke-linecap="round"/></g>${T(390,48,"Trastuzumab",{id:"abt",fs:12,c:BL,h:1})}
 ${N("g1",130,170,180,"CML · GIST",{s:GR,fs:12,ht:26,h:1})}${N("g2",400,130,140,"LVEF ทุก 3 เดือน",{s:Y,fs:11.5,ht:26,h:1})}${N("g3",240,222,380,"ไม่ให้พร้อม anthracycline",{s:RED,fs:12,ht:26,h:1})}${LAB("tg")}`,
 steps:[
 {c:"<b>Imatinib</b> ครองช่อง ATP ของ <b>BCR-ABL</b> → เซลล์ CML หยุดแบ่ง",run:A=>{A.on("#ima",400).on("#g1",400);SAY(A,"tg","เสียบรูกุญแจ","กินพร้อมอาหาร · rifampicin ลดระดับ");}},
 {c:"<b>Trastuzumab</b> จับ <b>HER2</b> → ปิดสัญญาณ + ADCC",run:A=>{A.on("#ab",400).on("#abt",400).on("#g2",400);SAY(A,"tg","ติดป้ายให้ภูมิคุ้มกัน","");}},
 {c:"LVEF ลด (มัก<b>กลับคืนได้</b>) · เลี่ยงให้พร้อม anthracycline",run:A=>{A.on("#g3",400);SAY(A,"tg","","");}}]},

{tp:"cyc",t:"วงล้อวงจรเซลล์",
 svg:`${[["G1",GR,-90],["S",BL,0],["G2",PU,90],["M",RED,180]].map((p,i)=>{const a=(p[2]-45)*Math.PI/180,b=(p[2]+45)*Math.PI/180,r=80,cx=150,cy=130;const x1=cx+r*Math.cos(a),y1=cy+r*Math.sin(a),x2=cx+r*Math.cos(b),y2=cy+r*Math.sin(b);const m=p[2]*Math.PI/180;return `<path id="ph${i}" d="M${cx} ${cy} L${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="#13294A" stroke="${p[1]}" stroke-width="3"/>${T((cx+50*Math.cos(m)).toFixed(1),(cy+50*Math.sin(m)+5).toFixed(1),p[0],{fs:14,c:p[1]})}`;}).join("")}
 ${T(360,70,"",{id:"cyt",fs:15,fw:700,c:Y})}${N("cq",360,120,200,"",{s:MU,fs:12,ht:28,tid:"cqt"})}${N("cw",360,170,200,"",{s:MU,fs:11.5,ht:26,tid:"cwt"})}${LAB("cy")}`,
 steps:[
 {c:"ยาบางตัว<b>ตีเฉพาะระยะ</b> · บางตัวตีได้ทุกระยะ",run:A=>{SAY(A,"cy","เลือกด้านล่าง","");}}],
 ctl:{k:"pick",l:"ยา",o:["5-FU","Paclitaxel","Vincristine","Etoposide","Cisplatin"],v:0,go:0,
  set:(svg,v)=>{const H=[[1],[3],[3],[1,2],[0,1,2,3]][v];[0,1,2,3].forEach(i=>svg.querySelector("#ph"+i).setAttribute("fill",H.includes(i)?"#2A3F6B":"#13294A"));
   const D=[["5-FU","S-phase","คู่ป้องกัน: ตรวจ DPYD"],["Paclitaxel","M-phase","คู่ป้องกัน: premed"],["Vincristine","M-phase","IV เท่านั้น"],["Etoposide","S/G2","หยดช้า"],["Cisplatin","ไม่เจาะจง","NSS + Mg"]][v];
   tx(svg,"#cyt",D[0]);tx(svg,"#cqt",D[1]);tx(svg,"#cwt",D[2]);tx(svg,"#cyn","");tx(svg,"#cyd","");
   return `<b>${D[0]}</b> → ${D[1]}`;}}},

{tp:"name",t:"ต่อจิ๊กซอว์ชื่อยามะเร็ง",
 svg:`${[0,1,2].map(i=>`<g id="m${i}"><rect x="${30+i*142}" y="52" width="136" height="54" rx="12" fill="#13294A" stroke="${[BL,Y,GR][i]}" stroke-width="3"/><text id="mp${i}" x="${98+i*142}" y="86" font-size="20" font-weight="700" fill="${[BL,Y,GR][i]}" text-anchor="middle">${["cis","pla","tin"][i]}</text></g><g id="me${i}" style="opacity:0">${AR("ma"+i,98+i*142,112,98+i*142,134,{c:[BL,Y,GR][i]})}<text id="mt${i}" x="${98+i*142}" y="152" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">${["cis isomer","platinum","-platin"][i]}</text></g>`).join("")}
 <g id="mr" style="opacity:0"><rect x="40" y="176" width="400" height="56" rx="14" fill="#0B1626" stroke="${OR}" stroke-width="2"/><text id="mr1" x="240" y="200" font-size="13.5" font-weight="700" fill="${OR}" text-anchor="middle">Platinum จับ guanine</text><text id="mr2" x="240" y="221" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">ไต หู อาเจียนมากสุด</text></g>
 ${T(240,34,"Cisplatin",{id:"mh",fs:17,fw:700})}${LAB("nm")}`,
 steps:[
 {c:"แยกชื่อเป็นชิ้น",run:A=>{A.pulse("#m2");SAY(A,"nm","ขั้นที่ 1 · แยกชิ้น","");}},
 {c:"แปลแต่ละชิ้น",run:A=>{A.on("#me0").later(350,A=>A.on("#me1")).later(700,A=>A.on("#me2"));SAY(A,"nm","ขั้นที่ 2 · แปลความหมาย","");}},
 {c:"จากชื่อ เดา<b>กลุ่มและพิษเด่น</b>",run:A=>{A.on("#mr",700);SAY(A,"nm","ขั้นที่ 3 · เดาผล","");}},
 {c:"ลองเอง: เลือกชื่ออื่น เดาก่อนอ่านเฉลย",run:A=>{SAY(A,"nm","ลองเดาก่อน","");}}],
 ctl:{k:"pick",l:"เลือกชื่อ",o:["Cisplatin","Doxorubicin","Paclitaxel","Irinotecan","Imatinib","Trastuzumab"],v:0,go:3,
  set:(svg,v,live,cur)=>{const D=[["Cisplatin",["cis","pla","tin"],["cis isomer","platinum","-platin"],"Platinum จับ guanine","ไต หู อาเจียนมากสุด","= platinum"],
   ["Doxorubicin",["doxo","rubi","cin"],["deoxy","ruby สีแดง","-mycin"],"Anthracycline","หัวใจ สะสม ≤ 450–550 mg/m²","= anthracycline"],
   ["Paclitaxel",["pacli","tax","el"],["Pacific","Taxus ต้นยู","-taxel"],"Taxane","microtubule เสถียรเกิน · premed","= taxane"],
   ["Irinotecan",["irino","te","can"],["ชื่อเฉพาะ","camp-","-tecan"],"Topoisomerase I","SN-38 · UGT1A1 · ท้องเสีย","= topoisomerase I inhibitor"],
   ["Imatinib",["ima","ti","nib"],["ชื่อเฉพาะ","tyrosine kinase","inhibitor"],"BCR-ABL TKI","CML · กินพร้อมอาหาร","= tyrosine kinase inhibitor"],
   ["Trastuzumab",["trastu","zu","mab"],["เป้า HER2","humanized","antibody"],"Anti-HER2 antibody","LVEF ทุก 3 เดือน","= monoclonal antibody"]][cur===3?v:0];
   tx(svg,"#mh",D[0]);[0,1,2].forEach(i=>{tx(svg,"#mp"+i,D[1][i]);tx(svg,"#mt"+i,D[2][i]);});tx(svg,"#mr1",D[3]);tx(svg,"#mr2",D[4]);return cur===3?`<b>${D[0]}</b> ${D[5]}`:END;}}}
];
})();
