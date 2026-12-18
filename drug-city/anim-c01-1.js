/* ▶ Animations in Explore · DRUG CITY 01 MSK · ANS.c01=[{tp,t,svg,steps,ctl?}] (see anim-kit-2.js) */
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

ANS.c01=[
{tp:"aa",t:"ยาแต่ละตัวตัดเส้นทางตรงไหน",
 svg:`${N("a0",72,34,116,"Phospholipid",{s:MU})}${AR("a1",132,34,176,34)}${T(154,22,"PLA₂",{fs:11.5,c:Y})}${N("a2",240,34,124,"Arachidonic acid",{s:Y,h:1})}
 <g id="a3" style="opacity:0">${AR("a3a",304,34,344,34)}${T(324,22,"5-LOX",{fs:11.5,c:MU})}${N("a3b",404,34,112,"Leukotriene",{s:MU})}</g>
 ${AR("a4",210,50,140,96,{h:1})}${AR("a5",270,50,340,96,{h:1})}
 ${N("a6",120,114,96,"COX-1",{s:GR,h:1,fs:13.5,ht:32})}${N("a7",360,114,96,"COX-2",{s:OR,h:1,fs:13.5,ht:32})}
 <g id="a8" style="opacity:0">${AR("a8a",104,132,70,170)}${AR("a8b",136,132,170,170)}${N("o1",62,188,108,"เมือกกระเพาะ",{s:GR})}${N("o2",180,188,108,"TXA₂ · platelet",{s:GR,fs:11.5})}</g>
 <g id="a9" style="opacity:0">${AR("a9a",344,132,310,170)}${AR("a9b",376,132,410,170)}${N("o3",298,188,108,"PGE₂ · อักเสบ",{s:OR})}${N("o4",417,188,108,"PGI₂ · หลอดเลือด",{s:OR,fs:11})}</g>
 ${X("x1",154,34)}${X("x2",120,114,13)}${X("x3",360,114,13)}${LAB("a")}`,
 steps:[
 {c:"เนื้อเยื่อบาดเจ็บ → <b>PLA₂</b> ตัด phospholipid ใน membrane ได้ <b>arachidonic acid</b>",run:A=>{A.on("#a2",700);SAY(A,"a","จุดเริ่มต้น","membrane ปล่อยวัตถุดิบ");}},
 {c:"arachidonic acid เข้า <b>COX-1</b> และ <b>COX-2</b> · อีกทางเข้า <b>5-LOX</b> เป็น leukotriene",run:A=>{A.on("#a4").on("#a5").on("#a6").on("#a7").on("#a3");SAY(A,"a","ทางแยก","COX → prostaglandin · LOX → leukotriene");}},
 {c:"<b>COX-1</b> = งานดูแลบ้าน: เมือกกระเพาะ และ TXA₂ ที่ทำให้ platelet เกาะกลุ่ม",run:A=>{A.on("#a8",700).hl("#a6");SAY(A,"a","COX-1","ทำงานตลอดเวลา");}},
 {c:"<b>COX-2</b> = PGE₂ ตอนอักเสบ และ PGI₂ ที่ผนังหลอดเลือดซึ่งกันลิ่มเลือด",run:A=>{A.on("#a9",700).hl("#a7");SAY(A,"a","COX-2","ถูกกระตุ้นตอนอักเสบ · หลอดเลือดและไตก็ใช้");}},
 {c:"ลองเอง: เลือกยา แล้วดูว่าตัดตรงไหน และอะไรหายไปบ้าง",run:A=>{SAY(A,"a","เลือกยาด้านล่าง","");}}],
 ctl:{k:"pick",l:"เลือกยา",o:["ไม่มียา","Prednisolone","Ibuprofen","Celecoxib","Paracetamol"],v:0,go:4,
  set:(svg,v,live,cur)=>{if(cur!==4)return END;
   const M=[[0,0,0,1,1,1,1],[1,0,1,.45,.45,.2,.45],[0,1,1,.2,.2,.2,.2],[0,0,1,1,1,.2,.2],[0,0,0,1,1,1,1]][v];
   ["#x1","#x2","#x3"].forEach((s,i)=>op(svg,s,M[i]));["#o1","#o2","#o3","#o4"].forEach((s,i)=>op(svg,s,M[3+i]));
   const R=[["ปกติ","ได้ครบทุกตัว"],["Prednisolone","กด PLA₂ และการสร้าง COX-2"],["Ibuprofen","ปิดทั้ง COX-1 และ COX-2"],["Celecoxib","ปิดเฉพาะ COX-2"],["Paracetamol","ที่ข้อแทบไม่เปลี่ยน ไปทำงานใน CNS"]][v];tx(svg,"#an",R[0]);tx(svg,"#ad",R[1]);
   return ["ยังไม่มียา: ทั้งงานดูแลบ้านและการอักเสบเกิดครบ","<b>กดต้นทาง</b> ผ่าน gene → ลดทั้ง PGE₂ และ leukotriene แต่ผลข้างเคียงกว้าง","หายปวดบวม แต่ <b>เมือกกระเพาะและ TXA₂ หายด้วย</b> → ulcer และเลือดออกง่าย","กระเพาะและ TXA₂ ยังอยู่ แต่ <b>PGI₂ หาย</b> → เสี่ยงลิ่มเลือด","peroxide ที่ข้ออักเสบสูง ยาจึงไม่ได้ผลที่นั่น → <b>ลดไข้ลดปวด แต่ไม่ลดบวม</b>"][v];}}},

{tp:"para",t:"ถัง GSH กับประกายไฟ NAPQI",
 svg:`${C("pc","paracetamol",52,172,.62)}${N("p1",196,48,168,"Glucuronide / sulfate",{s:GR,h:1})}${AR("p1a",86,92,112,60,{h:1,c:GR})}${AR("p1b",282,48,330,48,{h:1,c:GR})}${N("p1c",388,48,110,"ปัสสาวะ",{s:GR,h:1})}
 ${AR("p2a",92,122,130,122,{h:1,c:OR})}${N("p2",176,122,86,"CYP2E1",{s:OR,h:1})}${AR("p2b",222,122,258,122,{h:1,c:RED})}${N("p3",300,122,80,"NAPQI",{s:RED,h:1,c:"#FFB3BC"})}
 <g id="pt" style="opacity:0"><rect x="392" y="92" width="56" height="112" rx="10" fill="#0B1626" stroke="${BL}" stroke-width="2.5"/><rect id="pg" x="396" y="98" width="48" height="102" rx="7" fill="${BL}"/>${T(420,222,"GSH",{fs:12.5,c:BL})}</g>
 ${AR("p4",342,128,386,140,{h:1,c:BL})}
 <g id="pl" style="opacity:0"><path id="plv" d="M214 176 Q250 160 330 170 Q352 176 336 200 Q300 226 252 222 Q212 212 214 176Z" fill="#8A4B3A" stroke="#0F1E33" stroke-width="2"/>${T(276,202,"ตับ",{fs:13})}</g>
 ${P("pf1","M60 80 Q130 40 196 48 T440 48")}${P("pf2","M60 122 H300")}${LAB("p")}`,
 steps:[
 {c:"ขนาดปกติ: ยา ~90% ถูกเติม <b>glucuronide/sulfate</b> แล้วออกทางปัสสาวะ",run:A=>{A.on("#p1").on("#p1a").on("#p1b").on("#p1c").flow("pf1",{n:5,col:GR,r:6,ms:2600,loop:true});SAY(A,"p","ทางหลัก ~90%","ปลอดภัย");}},
 {c:"อีก 5–10% ผ่าน <b>CYP2E1</b> กลายเป็น <b>NAPQI</b> ที่เป็นพิษ",run:A=>{A.on("#p2a").on("#p2").on("#p2b").on("#p3").flow("pf2",{n:2,col:OR,r:6,ms:2400,loop:true});SAY(A,"p","ทางรอง 5–10%","ได้สารพิษ NAPQI");}},
 {c:"<b>Glutathione (GSH)</b> จับ NAPQI ให้หมดพิษทุกครั้ง",run:A=>{A.on("#pt").on("#p4").on("#pl");SAY(A,"p","GSH = ถังดับเพลิง","ใช้ไปแล้วเติมใหม่ทัน");}},
 {c:"ลองเอง: ลากขนาดยาที่กินครั้งเดียว ดูระดับ GSH และสีของตับ (แบบจำลองเพื่อเห็นภาพ ผู้ใหญ่ 60 kg)",run:A=>{SAY(A,"p","ลากแถบด้านล่าง","");}}],
 ctl:{k:"range",l:"กินครั้งเดียวกี่กรัม",min:0.5,max:15,step:0.5,v:1,go:3,
  set:(svg,v,live,cur)=>{if(cur!==3)return END;const mg=v*1000/60,g=Math.max(0,Math.min(1,1-Math.pow(mg/170,1.5)));
   const r=svg.querySelector("#pg"),h=102*g;r.setAttribute("height",h.toFixed(1));r.setAttribute("y",(200-h).toFixed(1));r.setAttribute("fill",g>.5?BL:g>.2?Y:RED);
   svg.querySelector("#plv").setAttribute("fill",g>.5?"#8A4B3A":g>.2?"#B07A2E":"#4A2A2A");tx(svg,"#pn",`${v} g = ${Math.round(mg)} mg/kg`);tx(svg,"#pd",v<=1?"ขนาดปกติต่อครั้ง":mg<150?"เกินขนาดต่อครั้ง":"ถึงเกณฑ์เป็นพิษ (≥ 150 mg/kg)");
   return v<=1?"ขนาดปกติ 0.5–1 g: GSH ลดนิดเดียวแล้วเติมทัน":mg<150?"<b>เกินขนาดที่แนะนำต่อครั้ง</b> · GSH เริ่มถูกใช้มาก คนดื่มประจำหรือขาดสารอาหารเสี่ยงเร็วกว่านี้":"<b>GSH ใกล้หมด</b> → NAPQI จับโปรตีนตับ → ต้องได้ <b>NAC</b> ภายใน 8 h และเจาะระดับยาที่ 4 h";}}},

{tp:"nsaid",t:"อุดช่อง COX แล้วอยู่นานแค่ไหน",
 svg:`<g id="n1"><path d="M40 60 H200 V96 H120 Q104 96 104 112 V126 Q104 142 120 142 H200 V178 H40 Q24 178 24 162 V76 Q24 60 40 60Z" fill="#2C4A78" stroke="${BL}" stroke-width="2"/>${T(64,122,"COX",{fs:14,fw:700})}${T(146,82,"Arg-120",{fs:11.5,c:Y})}</g>
 <g id="naa"><rect x="214" y="106" width="60" height="26" rx="13" fill="${OR}" stroke="#0F1E33" stroke-width="1.5"/>${T(244,123,"AA",{fs:12.5,c:"#0F1E33",fw:700})}</g>
 <g id="nds" style="opacity:0"><rect x="214" y="104" width="82" height="30" rx="10" fill="${GR}" stroke="#0F1E33" stroke-width="1.5"/>${T(255,123,"NSAID",{fs:12.5,c:"#0F1E33",fw:700})}</g>
 ${T(112,202,"",{id:"nm",fs:12.5,c:"#BFD3EE"})}
 <g id="ng" style="opacity:0"><line x1="310" y1="212" x2="462" y2="212" stroke="${MU}" stroke-width="2"/><line x1="310" y1="60" x2="310" y2="212" stroke="${MU}" stroke-width="2"/>${T(318,52,"ระดับยา",{fs:11.5,c:MU,a:"start"})}${T(310,230,"0",{fs:11,c:MU})}${T(386,230,"24 h",{fs:11,c:MU})}${T(456,230,"48 h",{fs:11,c:MU})}<path id="ncv" d="M310 70" stroke="${Y}" stroke-width="3.5" fill="none"/></g>${LAB("n")}`,
 steps:[
 {c:"ปกติ <b>arachidonic acid (AA)</b> เข้าช่อง COX แล้วกลายเป็น PGH₂",run:A=>{A.to("#naa",-104,0,1100).txt("#nm","AA เข้าช่อง → PGH₂");SAY(A,"n","ก่อนได้ยา","");}},
 {c:"NSAID เข้าไปอุดช่องก่อน หมู่ <b>–COOH</b> จับกับ Arg-120 → AA เข้าไม่ได้",run:A=>{A.to("#naa",46,62,800).on("#nds").to("#nds",-112,0,900).txt("#nm","AA เข้าไม่ได้ → PG ลด");SAY(A,"n","NSAID อุดช่อง","ปวด บวม ไข้ลด");}},
 {c:"จับแบบ <b>reversible</b>: ยาหลุดออกได้ ฤทธิ์จึงหมดตามระดับยาในเลือด (ต่างจาก aspirin ที่ปิดถาวร)",run:A=>{A.to("#nds",-30,0,900).txt("#nm","ยาหลุด → COX กลับมาทำงาน");SAY(A,"n","Reversible","ฤทธิ์ขึ้นกับ t½");}},
 {c:"ลองเอง: เลือกยา ดูว่าระดับยาลดเร็วแค่ไหนใน 48 ชั่วโมง",run:A=>{A.to("#nds",-112,0,600).on("#ng",600).txt("#nm","");SAY(A,"n","เลือกยาด้านล่าง","");}}],
 ctl:{k:"pick",l:"เทียบ t½",o:["Ibuprofen","Indomethacin","Naproxen","Meloxicam","Piroxicam"],v:0,go:3,
  set:(svg,v,live,cur)=>{if(cur!==3)return END;const D=[["Ibuprofen",2,"~2 h","ทุก 6–8 h"],["Indomethacin",4.5,"~4.5 h","TID"],["Naproxen",14,"12–17 h","BID"],["Meloxicam",20,"~20 h","OD"],["Piroxicam",50,"~50 h","OD"]][v];
   let d="";for(let t=0;t<=48;t+=1)d+=(t?" L":"M")+(310+t*3.04).toFixed(1)+" "+(212-140*Math.pow(.5,t/D[1])).toFixed(1);svg.querySelector("#ncv").setAttribute("d",d);
   tx(svg,"#nn",`${D[0]} · t½ ${D[2]}`);tx(svg,"#nd",`ให้ยา ${D[3]}`);const left=Math.round(100*Math.pow(.5,24/D[1]));
   return `ผ่านไป 24 h เหลือยาราว <b>${left<1?"< 1":left}%</b> · ${["หมดเร็ว ต้องกินบ่อย แต่พิษก็หายเร็ว","กลาง ๆ · มี enterohepatic recycling","วันละ 2 ครั้ง กด platelet ได้ต่อเนื่อง","วันละครั้ง","ค้างนาน สะสม → <b>GI bleeding</b> โดยเฉพาะผู้สูงอายุ"][v]}`;}}},

{tp:"coxib",t:"Side pocket กับตาชั่งลิ่มเลือด",
 svg:`<g id="k1"><g id="kA"><rect x="22" y="44" width="196" height="92" rx="16" fill="#1F4A3A" stroke="${GR}" stroke-width="2"/><rect x="40" y="78" width="178" height="26" fill="#0F1E33"/>${T(120,64,"COX-1 · Ile-523",{fs:12,c:GR})}<rect x="112" y="100" width="36" height="12" rx="3" fill="${GR}"/></g>
 <g id="kB"><rect x="22" y="146" width="196" height="92" rx="16" fill="#5A3A14" stroke="${OR}" stroke-width="2"/><rect x="40" y="180" width="178" height="26" fill="#0F1E33"/><rect x="110" y="204" width="40" height="22" fill="#0F1E33"/>${T(120,166,"COX-2 · Val-523",{fs:12,c:OR})}</g></g>
 <g id="kD1"><rect x="232" y="80" width="70" height="20" rx="8" fill="${BL}"/><rect x="246" y="98" width="28" height="18" rx="4" fill="${Y}"/></g>
 <g id="kD2" style="opacity:0"><rect x="232" y="182" width="70" height="20" rx="8" fill="${BL}"/><rect x="246" y="200" width="28" height="18" rx="4" fill="${Y}"/></g>
 ${T(392,78,"แถบเหลือง = sulfonyl",{id:"kl",fs:11.5,c:Y})}
 <g id="kb" style="opacity:0"><path d="M372 214 L356 238 H388Z" fill="${MU}"/><g id="kbm"><line x1="292" y1="212" x2="452" y2="212" stroke="#E8EEF7" stroke-width="5" stroke-linecap="round"/><circle id="kt" cx="306" cy="190" r="18" fill="${RED}"/>${T(306,194,"TXA₂",{fs:11,c:"#fff"})}<circle id="kp" cx="438" cy="190" r="18" fill="${BL}"/>${T(438,194,"PGI₂",{fs:11,c:"#0F1E33"})}</g></g>${LAB("k")}`,
 steps:[
 {c:"COX-1 กับ COX-2 เกือบเหมือนกัน ต่างที่ COX-2 มี <b>side pocket</b> เพราะเป็น Val ตัวเล็กแทน Ile",run:A=>{SAY(A,"k","ต่างกันกรดอะมิโนตัวเดียว","Ile-523 บัง · Val-523 เปิดช่อง");}},
 {c:"coxib มีหมู่ <b>sulfonyl</b> ก้อนใหญ่ → เข้า COX-1 ไม่ได้ เพราะไม่มีที่ให้",run:A=>{A.to("#kD1",-66,0,900).hl("#kA");SAY(A,"k","COX-1: ติดที่ปากช่อง","กระเพาะและ platelet จึงไม่ถูกกด");}},
 {c:"แต่เข้า COX-2 ได้พอดี sulfonyl เสียบใน side pocket → <b>เลือก COX-2</b>",run:A=>{A.on("#kD2").to("#kD2",-130,4,1100).hl("#kB");SAY(A,"k","COX-2: ล็อกพอดี","PGE₂ ที่ข้อลด");}},
 {c:"ลองเอง: เลือกยา ดูตาชั่ง <b>TXA₂</b> (เกาะกลุ่ม) กับ <b>PGI₂</b> (กันเกาะกลุ่ม)",run:A=>{A.on("#kb",600);SAY(A,"k","เลือกยาด้านล่าง","");}}],
 ctl:{k:"pick",l:"ตาชั่งลิ่มเลือด",o:["ปกติ","Coxib","Aspirin ขนาดต่ำ","Naproxen"],v:0,go:3,
  set:(svg,v,live,cur)=>{if(cur!==3)return END;const a=[0,-11,11,0][v],t=[18,18,9,10][v],p=[18,9,18,10][v];const b=svg.querySelector("#kbm");b.setAttribute("transform",`rotate(${a} 372 212)`);svg.querySelector("#kt").setAttribute("r",Math.max(t,16));svg.querySelector("#kp").setAttribute("r",Math.max(p,16));svg.querySelector("#kt").style.opacity=t<18?.45:1;svg.querySelector("#kp").style.opacity=p<18?.45:1;
   tx(svg,"#kn",["สมดุล","เอียงไปทางลิ่มเลือด","เอียงไปทางกันลิ่มเลือด","ลดทั้งสองข้างพอ ๆ กัน"][v]);tx(svg,"#kd",["","PGI₂ ลด · TXA₂ คงเดิม","TXA₂ ลดถาวรใน platelet","กด COX-1 ได้นานตลอดวัน"][v]);
   return ["TXA₂ กับ PGI₂ ถ่วงกันพอดี","<b>เสี่ยง MI/stroke</b> → ห้ามในคนเป็นโรคหัวใจขาดเลือดหรือ stroke","ปกป้องหัวใจ · coxib <b>ทำแทนไม่ได้</b>","CV profile ดีที่สุดใน NSAIDs แต่ยังเสี่ยงกระเพาะ"][v];}}},

{tp:"risk",t:"Triple whammy ที่ไต",
 svg:`<path id="ra" d="M20 92 H170" stroke="${RED}" stroke-width="30" stroke-linecap="butt"/><path id="re" d="M300 92 H460" stroke="#B4455A" stroke-width="18"/>
 <circle cx="235" cy="98" r="64" fill="#1E3A63" stroke="${BL}" stroke-width="2.5"/><path d="M172 92 Q190 50 216 86 T250 78 T268 108 T300 92" stroke="${RED}" stroke-width="13" fill="none" stroke-linecap="round"/>
 ${T(86,54,"Afferent (ขาเข้า)",{fs:12.5})}${T(388,54,"Efferent (ขาออก)",{fs:12.5})}${T(86,134,"PGE₂ เปิด",{id:"rp",fs:12,c:GR})}${T(388,134,"Ang II บีบ",{id:"rg",fs:12,c:OR})}
 <path d="M235 164 V214" stroke="${Y}" stroke-width="8" stroke-linecap="round" id="rf"/>${AR("rfa",235,196,235,232,{c:Y,w:4})}${T(256,208,"GFR",{fs:13,c:Y,a:"start"})}${T(290,208,"100%",{id:"rv",fs:15,fw:700,a:"start"})}
 ${P("rb","M20 92 H172 Q190 50 216 86 T250 78 T268 108 T300 92 H460")}${LAB("r")}`,
 steps:[
 {c:"เลือดเข้าไตทาง <b>afferent</b> ออกทาง <b>efferent</b> แรงดันตรงกลางกรองเป็น <b>GFR</b>",run:A=>{A.flow("rb",{n:7,col:"#FFC9CF",r:5,ms:3000,loop:true});SAY(A,"r","ปกติ","ขาเข้ากว้าง ขาออกแคบ = แรงดันพอ");}},
 {c:"<b>PGE₂</b> ช่วยเปิดขาเข้า โดยเฉพาะตอนขาดน้ำ · <b>Angiotensin II</b> บีบขาออก",run:A=>{A.hl("#rp").hl("#rg").pulse("#rp").pulse("#rg");SAY(A,"r","2 วาล์วรักษาแรงดัน","PGE₂ เปิดเข้า · Ang II บีบออก");}},
 {c:"ลองเอง: ใส่ยาทีละตัว แล้วดู GFR (ตัวเลขเป็นแบบจำลอง)",run:A=>{A.un("#rp").un("#rg");SAY(A,"r","เลือกสถานการณ์","");}}],
 ctl:{k:"pick",l:"ใส่ยา",o:["ปกติ","+ Diuretic","+ NSAID","+ ACEi/ARB","ครบ 3 อย่าง"],v:0,go:2,
  set:(svg,v,live,cur)=>{if(cur!==2)return END;const W=[[30,18,100],[24,18,90],[16,18,70],[30,28,78],[11,28,35]][v];svg.querySelector("#ra").setAttribute("stroke-width",W[0]);svg.querySelector("#re").setAttribute("stroke-width",W[1]);tx(svg,"#rv",W[2]+"%");svg.querySelector("#rv").setAttribute("fill",W[2]>85?GR:W[2]>60?Y:"#FF8A98");svg.querySelector("#rf").setAttribute("stroke-width",Math.max(2,W[2]/12));
   tx(svg,"#rp",v===2||v===4?"PGE₂ หาย → หด":"PGE₂ เปิด");tx(svg,"#rg",v>=3?"Ang II หาย → คลาย":"Ang II บีบ");tx(svg,"#rn",["ปกติ","Diuretic: ปริมาตรเลือดลด","NSAID: ขาเข้าหด","ACEi/ARB: ขาออกคลาย","Triple whammy"][v]);tx(svg,"#rd",v===4?"แรงดันหมด → AKI":"");
   return ["GFR ปกติ","น้ำน้อยลง ไตยังชดเชยด้วย PGE₂ และ Ang II","PGE₂ หาย ขาเข้าหด แต่ Ang II ยังพยุงไว้","Ang II หาย ขาออกคลาย แต่ PGE₂ ยังเปิดขาเข้า","<b>ตัวช่วยหายหมด</b> → AKI และ K⁺ สูง · ตรวจ creatinine กับ K⁺"][v];}}},

{tp:"opi",t:"Morphine ปิดการส่งสัญญาณปวด",
 svg:`<path d="M60 22 H300 Q340 22 340 60 V120 Q340 160 300 160 H60 Q20 160 20 120 V60 Q20 22 60 22Z" fill="#1E3A63" stroke="${BL}" stroke-width="2.5"/>${T(34,46,"ปลายประสาทความปวด",{fs:12,c:MU,a:"start"})}
 <rect x="20" y="214" width="320" height="22" rx="8" fill="#3A2A5A" stroke="${PU}" stroke-width="2"/>${T(180,230,"เซลล์ถัดไปใน spinal cord",{fs:12,c:"#E8EEF7"})}
 <g id="qv">${[[110,118],[150,128],[190,118],[230,128]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="13" fill="#2C5A8A" stroke="${Y}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="5" fill="${Y}"/>`).join("")}</g>
 <g id="qca"><rect x="60" y="146" width="20" height="28" rx="5" fill="${GR}"/></g>${T(70,194,"Ca²⁺",{fs:12,c:GR})}
 <g id="qk"><rect x="276" y="146" width="20" height="28" rx="5" fill="#5B6577"/></g>${T(286,194,"K⁺",{fs:12,c:BL})}
 <g id="qr"><path d="M340 74 q18 -14 18 10 q0 22 -18 10" fill="${PU}" stroke="#0F1E33" stroke-width="2"/></g>${T(398,64,"μ receptor (Gi)",{fs:12,c:PU})}
 ${C("qm","morphine",430,212,.62,1)}
 ${P("qc1","M70 206 V110")}${P("qn1","M170 130 V206")}${P("qn2","M210 130 V206")}${P("qk1","M286 110 V206")}${P("qmm","M430 120 Q400 96 360 84")}
 ${X("qx",70,160)}${LAB("q")}`,
 steps:[
 {c:"สัญญาณปวดมาถึง → <b>Ca²⁺</b> ไหลเข้า → ถุงปล่อยสารสื่อประสาทไปเซลล์ถัดไป",run:A=>{A.flow("qc1",{n:3,col:GR,lab:"Ca",fs:7,r:8,ms:1500,loop:true}).flow("qn1",{n:3,col:Y,r:5,ms:1200,loop:true}).flow("qn2",{n:3,col:Y,r:5,ms:1300,loop:true});SAY(A,"q","รู้สึกปวด","Ca²⁺ เข้า → หลั่งสาร");}},
 {c:"<b>Morphine</b> จับ <b>μ receptor</b> ซึ่งเป็น Gi → cAMP ลด",run:A=>{A.on("#qm").flow("qmm",{n:1,col:PU,r:8,ms:1200,keep:true}).pulse("#qr");SAY(A,"q","Morphine จับ μ","Gi → cAMP ลด");}},
 {c:"<b>ปิด Ca²⁺ channel</b> และ <b>เปิด K⁺ channel</b> → K⁺ ไหลออก เซลล์เงียบลง",run:A=>{A.on("#qx").fill("#qca rect","#5B6577").fill("#qk rect",BL).flow("qk1",{n:3,col:BL,lab:"K",fs:8,r:8,ms:1500,loop:true});SAY(A,"q","Ca²⁺ ปิด · K⁺ เปิด","ถุงไม่ปล่อยสาร");}},
 {c:"สัญญาณไม่ไปต่อ → หายปวด แต่ที่ <b>brainstem</b> ก็เงียบด้วย → <b>หายใจช้าลง</b>",run:A=>{A.to("#qv",0,-22,700);SAY(A,"q","หายปวด แต่ต้องเฝ้าการหายใจ","ลำไส้ก็ช้าลง → ท้องผูก");}},
 {c:"<b>Naloxone</b> แย่งจับ μ receptor แล้ว morphine หลุด → กลับมาหายใจ แต่ naloxone <b>หมดฤทธิ์ก่อน</b>",run:A=>{A.off("#qm").off("#qx").fill("#qca rect",GR).fill("#qk rect","#5B6577").to("#qv",0,0,600).fill("#qr path",OR);SAY(A,"q","Naloxone = ยาแก้","ต้องเฝ้าดูซ้ำ เพราะ morphine อยู่นานกว่า");}}]},

{tp:"ster",t:"จากเม็ดยาถึงสวิตช์ยีน",
 svg:`<rect x="20" y="18" width="440" height="222" rx="34" fill="#17305A" stroke="${BL}" stroke-width="3"/>${T(40,42,"cytoplasm",{fs:11.5,c:MU,a:"start"})}
 <ellipse cx="322" cy="134" rx="122" ry="84" fill="#2A2358" stroke="${PU}" stroke-width="2.5"/>${T(322,72,"nucleus",{fs:11.5,c:PU})}
 <path d="M222 138 q10 -14 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="#E8EEF7" stroke-width="3" fill="none"/>
 <g id="t1"><polygon points="-10,-6 0,-12 10,-6 10,6 0,12 -10,6" transform="translate(46,96)" fill="${Y}" stroke="#0F1E33" stroke-width="1.5"/></g>
 <g id="t2"><path d="M96 84 q26 -18 46 2 q12 18 -4 34 q-20 14 -42 0 q8 -16 0 -36Z" fill="${OR}" stroke="#0F1E33" stroke-width="2"/>${T(119,106,"GR",{fs:12.5,c:"#0F1E33",fw:700})}</g>
 <g id="tg1">${N("tga",282,168,100,"NF-κB · AP-1",{s:RED,fs:11.5,h:1})}</g><g id="tg2">${N("tgb",370,168,66,"Annexin-1",{s:GR,fs:10.5,h:1})}</g>${X("tx",282,150,9)}
 ${N("tr1",82,204,96,"COX-2 ↓",{s:RED,h:1,fs:11.5})}${N("tr2",178,222,88,"Cytokine ↓",{s:RED,h:1,fs:11.5})}${LAB("t")}`,
 steps:[
 {c:"Prednisolone เป็น steroid ละลายไขมัน จึง <b>ผ่าน membrane</b> ได้เอง",run:A=>{A.to("#t1",34,4,1000);SAY(A,"t","ผ่าน membrane","ไม่ต้องมี receptor บนผิวเซลล์");}},
 {c:"จับกับ <b>glucocorticoid receptor (GR)</b> ที่รออยู่ใน cytoplasm",run:A=>{A.to("#t1",74,8,800).pulse("#t2");SAY(A,"t","จับ GR","receptor เปลี่ยนรูปพร้อมเดินทาง");}},
 {c:"ทั้งก้อนเคลื่อนเข้า <b>nucleus</b> ไปหา DNA",run:A=>{A.to("#t1",222,18,1200).to("#t2",148,10,1200);SAY(A,"t","เข้า nucleus","จึงใช้เวลาเป็นชั่วโมง");}},
 {c:"<b>ปิด</b> NF-κB/AP-1 (gene อักเสบ) และ <b>เปิด</b> annexin-1 ซึ่งกด PLA₂",run:A=>{A.on("#tga").on("#tgb").on("#tx");SAY(A,"t","แก้สูตรที่สำนักงานใหญ่","ปิดตัวก่อ เปิดตัวกัน");}},
 {c:"ผล: <b>COX-2, cytokine ลด</b> → กดอักเสบแรง แต่ GR มีแทบทุกเซลล์ ผลข้างเคียงจึงทั้งตัว",run:A=>{A.on("#tr1").later(300,A=>A.on("#tr2"));SAY(A,"t","แรงแต่กว้าง","น้ำตาล กระดูก ภูมิคุ้มกัน ต่อมหมวกไต");}}]},

{tp:"gout",t:"ปิดก๊อก หรือ กันทีมบุก",
 svg:`${N("g1",64,36,108,"Hypoxanthine",{s:MU,fs:11.5})}${AR("ga1",120,36,166,36)}${N("g2",206,36,78,"Xanthine",{s:MU,fs:11.5})}${AR("ga2",247,36,294,36)}${N("g3",340,36,90,"Uric acid",{s:Y,fs:12})}${T(143,22,"XO",{fs:11.5,c:OR})}${T(270,22,"XO",{fs:11.5,c:OR})}${X("gx1",143,38,10)}${X("gx2",270,38,10)}
 <rect x="408" y="62" width="44" height="160" rx="8" fill="#0B1626" stroke="${Y}" stroke-width="2"/><rect id="gu" x="412" y="80" width="36" height="138" rx="5" fill="${Y}"/><line x1="402" y1="136" x2="458" y2="136" stroke="${GR}" stroke-width="2.5" stroke-dasharray="4 3"/>${T(398,132,"6 mg/dL",{fs:11,c:GR,a:"end"})}${T(430,240,"urate",{fs:11.5,c:Y})}
 <path d="M30 108 Q120 84 190 108 V132 Q120 118 30 132Z" fill="#E9D8B4"/><path d="M30 196 Q120 212 190 196 V222 Q120 234 30 222Z" fill="#E9D8B4"/><path id="gj" d="M30 134 Q120 120 190 134 V194 Q120 208 30 194Z" fill="#5A2431"/>${T(110,82,"ข้อเท้า",{fs:11.5,c:MU})}
 <g id="gc">${[[62,160],[90,176],[118,156],[146,174]].map(([x,y])=>`<path d="M${x-12} ${y+3} L${x+12} ${y-3}" stroke="#F4F1FF" stroke-width="3.5" stroke-linecap="round"/>`).join("")}</g>
 <g id="gneu">${[[236,150],[268,174],[296,146],[324,178]].map(([x,y],i)=>`<g id="gn${i}"><circle cx="${x}" cy="${y}" r="15" fill="${PU}" stroke="#0F1E33" stroke-width="2"/><circle cx="${x-4}" cy="${y-3}" r="4.5" fill="#4A2E8A"/><circle cx="${x+4}" cy="${y+2}" r="4.5" fill="#4A2E8A"/></g>`).join("")}</g>${T(286,214,"neutrophil",{fs:11.5,c:PU})}${LAB("g")}`,
 steps:[
 {c:"Purine สลายเป็น hypoxanthine → xanthine → <b>uric acid</b> โดย <b>xanthine oxidase (XO)</b> ทั้งสองขั้น",run:A=>{SAY(A,"g","Urate สูง","เกิน 6 mg/dL นาน ๆ → ตกผลึก");}},
 {c:"ผลึก urate ในข้อเรียก <b>neutrophil</b> ให้เดินเข้ามา โดยใช้ <b>microtubule</b> เป็นราง",run:A=>{A.to("#gn0",-92,14,1000).to("#gn1",-100,-14,1100).to("#gn2",-190,20,1200).pulse("#gj");SAY(A,"g","Flare","ปวด บวม แดง ร้อน");}},
 {c:"ลองเอง: เลือกยา ดูระดับ urate (ระยะยาว) และ neutrophil ในข้อ",run:A=>{A.to("#gn0",-92,14,10).to("#gn1",-100,-14,10).to("#gn2",-190,20,10);SAY(A,"g","เลือกยาด้านล่าง","");}}],
 ctl:{k:"pick",l:"เลือกยา",o:["ไม่ใช้ยา","Colchicine","Allopurinol","ทั้งคู่"],v:0,go:2,
  set:(svg,v,live,cur)=>{if(cur!==2)return END;const xo=v>=2,co=v===1||v===3;op(svg,"#gx1",xo?1:0);op(svg,"#gx2",xo?1:0);const u=svg.querySelector("#gu");u.setAttribute("y",xo?158:80);u.setAttribute("height",xo?60:138);op(svg,"#gc",xo?.35:1);
   [["#gn0",-92,14],["#gn1",-100,-14],["#gn2",-190,20]].forEach(([s,x,y])=>svg.querySelector(s).style.transform=co?"translate(0px,0px)":`translate(${x}px,${y}px)`);svg.querySelector("#gj").setAttribute("fill",co?"#3A2A3A":"#5A2431");
   tx(svg,"#gn",["Flare ยังแรง","Colchicine","Allopurinol","Allopurinol + Colchicine"][v]);tx(svg,"#gd",["","neutrophil เดินไม่ได้","XO ถูกปิด urate ค่อย ๆ ลด",""][v]);
   return ["urate สูงและ neutrophil บุกเต็มที่","ดับ <b>flare</b> ได้ แต่ urate <b>ไม่ลด</b>","urate ต่ำกว่า 6 แต่ช่วงแรก crystal หลุด → <b>flare ได้</b>","<b>คู่ที่ใช้จริงตอนเริ่มยา</b>: ลด urate + กัน flare หลายเดือนแรก"][v];}}},

{tp:"dmard",t:"ตัดเสบียงกองทัพ 4 ทาง",
 svg:`<circle id="dt" cx="240" cy="126" r="46" fill="#3A5FA8" stroke="${BL}" stroke-width="3"/>${T(240,122,"T-cell",{fs:14,fw:700})}${T(240,140,"แบ่งตัว",{id:"ds",fs:11.5,c:Y})}
 ${N("d1",90,48,132,"Folate → DNA",{s:GR})}${AR("d1a",146,64,198,98,{c:GR})}${N("d2",392,48,136,"Pyrimidine ใหม่",{s:OR})}${AR("d2a",336,64,282,98,{c:OR})}
 ${N("d3",88,206,132,"Lysosome · TLR7/9",{s:PU,fs:11})}${AR("d3a",144,190,198,154,{c:PU})}${N("d4",392,206,136,"NF-κB · cytokine",{s:PK,fs:11.5})}${AR("d4a",336,190,282,154,{c:PK})}
 ${X("dx1",172,81)}${X("dx2",309,81)}${X("dx3",171,172)}${X("dx4",309,172)}${LAB("d")}`,
 steps:[
 {c:"ใน RA <b>T-cell</b> ที่ถูกกระตุ้นแบ่งตัวไม่หยุด ต้องใช้เสบียงและสัญญาณหลายทาง",run:A=>{A.pulse("#dt");SAY(A,"d","กองทัพที่เยื่อบุข้อ","กินเสบียงและรับสัญญาณตลอด");}},
 {c:"ลองเอง: เลือก csDMARD แล้วดูว่าตัดทางไหน",run:A=>{SAY(A,"d","เลือกยาด้านล่าง","");}}],
 ctl:{k:"pick",l:"เลือก csDMARD",o:["Methotrexate","Leflunomide","Hydroxychloroquine","Sulfasalazine"],v:0,go:1,
  set:(svg,v,live,cur)=>{if(cur!==1)return END;[1,2,3,4].forEach(i=>op(svg,"#dx"+i,[1,2,3,4][v]===i?1:0));["#d1","#d2","#d3","#d4"].forEach((s,i)=>op(svg,s,i===v?.35:1));tx(svg,"#ds","ช้าลง");
   tx(svg,"#dn",["Methotrexate · สัปดาห์ละครั้ง","Leflunomide · DHODH","Hydroxychloroquine · 2–6 เดือน","Sulfasalazine · prodrug"][v]);tx(svg,"#dd",["folate antagonist","ขาด pyrimidine","weak base ใน lysosome","แบคทีเรียตัด azo"][v]);
   return ["ขนาดต่ำทำให้ <b>adenosine</b> สะสม และยับยั้ง <b>DHFR</b> · ให้ folic acid คนละวัน · CBC, LFT, creatinine","teriflunomide ยับยั้ง <b>DHODH</b> · เซลล์พักใช้ salvage pathway ได้จึงกระทบน้อย · ห้ามในคนท้อง","ทำให้ lysosome <b>pH สูง</b> → TLR7/9 ทำงานลด · ตรวจ<b>จอตา</b>","sulfapyridine ที่ดูดซึมลดการอักเสบใน RA · 5-ASA ทำงานที่ลำไส้ · <b>CBC</b> ช่วง 3 เดือนแรก"][v];}}},

{tp:"name",t:"ต่อจิ๊กซอว์ชื่อยา",
 svg:`${[0,1,2].map(i=>`<g id="m${i}"><rect x="${30+i*142}" y="52" width="136" height="54" rx="12" fill="#13294A" stroke="${[BL,Y,GR][i]}" stroke-width="3"/><text id="mp${i}" x="${98+i*142}" y="86" font-size="20" font-weight="700" fill="${[BL,Y,GR][i]}" text-anchor="middle">${["ibu","pro","fen"][i]}</text></g><g id="me${i}" style="opacity:0">${AR("ma"+i,98+i*142,112,98+i*142,134,{c:[BL,Y,GR][i]})}<text id="mt${i}" x="${98+i*142}" y="152" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">${["isobutyl","propionic acid","phenyl"][i]}</text></g>`).join("")}
 <g id="mr" style="opacity:0"><rect x="40" y="176" width="400" height="56" rx="14" fill="#0B1626" stroke="${OR}" stroke-width="2"/><text id="mr1" x="240" y="200" font-size="13.5" font-weight="700" fill="${OR}" text-anchor="middle">กรดอ่อน (–COOH) + ก้อนไขมัน</text><text id="mr2" x="240" y="221" font-size="12.5" font-weight="600" fill="#E8EEF7" text-anchor="middle">อุดช่อง COX · จับ albumin · ระคายกระเพาะ</text></g>
 ${T(240,34,"Ibuprofen",{id:"mh",fs:17,fw:700})}${LAB("m")}`,
 steps:[
 {c:"ชื่อยาเหมือนจิ๊กซอว์ แยกทีละชิ้น: <b>ibu · pro · fen</b>",run:A=>{A.pulse("#m0");SAY(A,"m","ขั้นที่ 1 · แยกชิ้น","");}},
 {c:"แปลแต่ละชิ้นเป็น <b>โครงสร้าง</b>",run:A=>{A.on("#me0").later(350,A=>A.on("#me1")).later(700,A=>A.on("#me2"));SAY(A,"m","ขั้นที่ 2 · แปลเป็นโครงสร้าง","");}},
 {c:"จากโครงสร้าง เดา <b>ฤทธิ์และผลข้างเคียง</b> ได้",run:A=>{A.on("#mr",700);SAY(A,"m","ขั้นที่ 3 · เดาผล","");}},
 {c:"ลองเอง: เลือกยาตัวอื่น ลองเดาก่อนอ่านคำเฉลย",run:A=>{SAY(A,"m","ลองเดาก่อน","");}}],
 ctl:{k:"pick",l:"เลือกชื่อยา",o:["Ibuprofen","Naproxen","Diclofenac","Sulfasalazine","Febuxostat"],v:0,go:3,
  set:(svg,v,live,cur)=>{const D=[["Ibuprofen",["ibu","pro","fen"],["isobutyl","propionic acid","phenyl"],"กรดอ่อน (–COOH) + ก้อนไขมัน","อุดช่อง COX · จับ albumin · ระคายกระเพาะ","NSAID แบบสั้น ~2 h"],
   ["Naproxen",["nap","ro","xen"],["naphthalene","propionic acid","methoxy"],"วงแบนแข็ง 2 วงติดกัน","จับ COX และ albumin แน่น → t½ ยาว","เป็น profen ที่ไม่ลงท้าย -profen · ให้ BID"],
   ["Diclofenac",["di","clo","fenac"],["สอง","chlorine","phenylacetic acid"],"Cl 2 อะตอมบิดวงแหวนให้ตั้งฉาก","เอนไปทาง COX-2 → เสี่ยง MI/stroke","เห็น -fenac ให้นึกถึงหัวใจและตับ"],
   ["Sulfasalazine",["sulfa","sal","azine"],["sulfapyridine","salicylate (5-ASA)","azo –N=N–"],"ยา 2 ตัวผูกด้วยพันธะ azo","แบคทีเรียใน colon ตัด · ปัสสาวะส้ม","เห็น sulfa ให้ถามประวัติแพ้ยา"],
   ["Febuxostat",["febu","xo","stat"],["ชื่อเฉพาะ","xanthine oxidase","ยับยั้ง"],"ไม่ใช่ purine","ปิด xanthine oxidase → uric acid ลด","-xostat คนละ stem กับ -vastatin"]][cur===3?v:0];
   tx(svg,"#mh",D[0]);[0,1,2].forEach(i=>{tx(svg,"#mp"+i,D[1][i]);tx(svg,"#mt"+i,D[2][i]);});tx(svg,"#mr1",D[3]);tx(svg,"#mr2",D[4]);return cur===3?`<b>${D[0]}</b>: ${D[5]}`:END;}}}
];
})();
