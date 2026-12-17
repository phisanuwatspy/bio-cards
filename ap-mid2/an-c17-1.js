(function(){
const bm=(xp)=>{let d="";for(let k=0;k<=180;k++){const x=60+360*k/180;let A=x<xp?Math.exp(-Math.pow((xp-x)/90,2)):Math.exp(-Math.pow((x-xp)/22,2));
  const y=170+A*24*Math.sin(k*0.9);d+=(k?"L":"M")+x.toFixed(1)+","+y.toFixed(1);}return d;};
const fx=v=>Math.round(20*Math.pow(1000,v/100));
(window.AND=window.AND||{}).c17={
cochlea:{t:"เสียงเดินทางเข้า cochlea · มินิเกมเลื่อน pitch",h:236,
 e:[
  ["b","tm",62,32,"Tympanic m.",{c:"gray",fs:13.5}],["b","os",208,32,"Ossicles ×1.3",{c:"amber",fs:13.5}],["b","ow",360,32,"Oval window",{c:"blue",fs:13.5}],
  ["a","s1","tm","os",{c:"gray"}],["a","s2","os","ow",{c:"amber"}],
  ["t","tx",240,82,"รวมแล้วขยาย ~22 เท่า",{s:13.5,c:"blue",w:700,hid:1}],
  ["p","duct","M60,150 L420,158 L420,182 L60,190 Z",{f:"color-mix(in srgb,#2F62AE 6%,#fff)",c:"#C8D2DE",sw:1}],
  ["p","bm",bm(300),{c:"a",sw:2.6}],
  ["t","tb",60,212,"Base",{s:13.5,a:"start",c:"gray",w:700}],["t","ta",420,212,"Apex",{s:13.5,a:"end",c:"gray",w:700}],
  ["t","tbm",240,128,"Basilar membrane",{s:13,c:"gray"}]
 ],
 s:[
  {t:"Tympanic membrane สั่น",c:"คลื่นเสียงในอากาศทำให้แก้วหูสั่น (ช่วงที่ได้ยิน <b>20–20,000 Hz</b>)",go:["s1"],on:["tm"]},
  {t:"Ossicles ขยายแรง",c:"Malleus → incus → <b>stapes</b> ขยายแรง <b>1.3 เท่า</b> และดันที่ oval window",go:["s2"],on:["os"]},
  {t:"เข้าสู่ของเหลว",c:"Stapes ดัน <b>perilymph</b> ใน scala vestibuli · รวมแล้วขยายแรงประมาณ <b>22 เท่า</b> · คลื่นทำให้ basilar membrane ขยับ แล้วไประบายที่ round window",show:["tx"],on:["ow","bm"]}
 ],
 sl:{l:"ความถี่เสียง",min:0,max:100,v:50,u:" Hz",fmt:v=>{const f=fx(v);return f>=1000?(f/1000).toFixed(f>=10000?0:1)+"k":f;},
  f:(v,S)=>{const f=fx(v),t=v/100,xp=80+(1-t)*320;S.attr("bm",{d:bm(xp)});
   return (t>.55?"<b>เสียงสูง</b> → basilar membrane สั่นมากใกล้ <b>base</b> (แคบและแข็ง ใกล้ oval window)":t<.45?"<b>เสียงต่ำ</b> → สั่นมากใกล้ <b>apex</b> (กว้างและหย่อน ใกล้ helicotrema)":"เสียงกลาง → สั่นมากตรงกลาง")+" · ตำแหน่งที่สั่นมากสุดบอก pitch = <b>place principle</b>";}}},
hair:{t:"Hair cell แปลงการสั่นเป็นไฟฟ้า",h:262,
 e:[
  ["r","endo",14,14,412,72,{f:"color-mix(in srgb,#A35A10 9%,#fff)",rx:10}],["t","ten",24,34,"Endolymph (K⁺ สูง)",{s:13,a:"start",c:"amber",w:700}],
  ["g","cell",[
   ["r","body",150,96,140,118,{f:"color-mix(in srgb,#2F62AE 10%,#fff)",c:"blue",rx:22}],
   ["g","st",[["r","sc1",176,62,10,34,{f:"#5B6472",rx:4}],["r","sc2",204,50,10,46,{f:"#5B6472",rx:4}],["r","sc3",232,38,10,58,{f:"#5B6472",rx:4}],
     ["p","tl","M186,62 L204,50 M214,50 L232,38",{c:"red",sw:1.6}]]],
   ["r","cach",204,206,30,12,{f:"amber",rx:3}]]],
  ["t","tst",300,48,"Stereocilia + tip link",{s:13,a:"start",c:"gray"}],
  ["c","k1",120,40,6,{f:"purple",nos:1,hid:1}],["c","k2",134,60,6,{f:"purple",nos:1,hid:1}],["t","tk",104,62,"K⁺",{s:13,a:"end",c:"purple",w:700,hid:1}],
  ["c","c1",260,238,5,{f:"amber",nos:1,hid:1}],["c","c2",276,246,5,{f:"amber",nos:1,hid:1}],["t","tca",292,244,"Ca²⁺",{s:13,a:"start",c:"amber",w:700,hid:1}],
  ["b","cn",370,214,"CN VIII",{c:"green",fs:14}],["a","ag",[290,200],"cn",{c:"green",hid:1}],
  ["t","dep",220,156,"",{s:14,c:"a",w:800}]
 ],
 s:[
  {t:"Basilar membrane ดันขึ้น",c:"คลื่นใน perilymph (scala tympani) ดัน basilar membrane ขึ้น พา hair cell ขึ้นไปด้วย",mv:{cell:[0,-6]},on:["body"]},
  {t:"Stereocilia เอน",c:"Stereocilia เอนไปทางเส้นที่สูงที่สุด <b>tip link</b> ถูกดึงจนช่องไอออนเปิด",mv:{cell:[0,-6],st:[10,0]},on:["st"]},
  {t:"K⁺ ไหลเข้า",c:"<b>K⁺</b> จาก endolymph ไหลเข้าเซลล์ → <b>depolarization</b> (หูใช้ K⁺ ไม่ใช่ Na⁺)",show:["k1","k2","tk"],mv:{k1:[70,80],k2:[66,62]},txt:{dep:"depolarize"},on:["body"]},
  {t:"Ca²⁺ ไหลเข้า",c:"Voltage-gated <b>Ca²⁺ channel</b> ที่ฐานเซลล์เปิด",show:["c1","c2","tca"],mv:{c1:[-36,-26],c2:[-50,-34]},on:["cach"]},
  {t:"หลั่ง glutamate → CN VIII",c:"Hair cell หลั่ง <b>glutamate</b> → cochlear nerve → cochlear nuclei → superior olive → <b>inferior colliculus</b> → <b>MGB</b> → area 41, 42",show:["ag"],go:["ag"],on:["cn"]}
 ]},
hl:{t:"Weber · Rinne: หูเสียข้างไหน แบบไหน",h:250,
 e:[
  ["c","hd",220,128,74,{f:"color-mix(in srgb,#5B6472 7%,#fff)",c:"gray"}],
  ["r","eL",130,108,20,42,{f:"color-mix(in srgb,#2F62AE 15%,#fff)",c:"blue",rx:10}],["r","eR",290,108,20,42,{f:"color-mix(in srgb,#2F62AE 15%,#fff)",c:"blue",rx:10}],
  ["t","tL",72,128,"หูซ้าย",{s:14,c:"blue",w:700}],["t","tR",368,128,"หูขวา",{s:14,c:"blue",w:700}],
  ["b","fk",220,30,"Tuning fork",{c:"amber",fs:13.5}],
  ["a","aL","fk","eL",{c:"amber",b:-14}],["a","aR","fk","eR",{c:"amber",b:14}],
  ["r","plug",126,118,28,22,{f:"gray",rx:6,hid:1}],["t","xL",140,170,"✕ nerve",{s:13,c:"red",w:800,hid:1}],
  ["t","res",220,228,"",{s:15,c:"a",w:800}]
 ],
 s:[
  {t:"Weber · หูปกติ",c:"วาง tuning fork กลางหน้าผาก (bone conduction) → ได้ยิน<b>เท่ากันทั้งสองข้าง</b> · Rinne +ve ทั้งสองข้าง (AC > BC)",flow:["aL","aR"],txt:{res:"Weber: เท่ากัน"}},
  {t:"Left conductive HL",c:"หูซ้ายมีอะไรอุดทางนำเสียง → Weber <b>ดังข้างซ้าย</b> (ข้างที่เสีย)",show:["plug"],flow:["aL"],op:{aR:.3},on:["eL"],txt:{res:"Weber: ดังข้างซ้าย"}},
  {t:"Rinne ของ conductive",c:"หูซ้ายได้ยินทางกระดูกดีกว่าทางอากาศ = <b>Rinne −ve (ซ้าย)</b> · ขวา +ve",on:["eL"],txt:{res:"Rinne: −ve ซ้าย, +ve ขวา"}},
  {t:"Left sensorineural HL",c:"Hair cell/เส้นประสาทหูซ้ายเสีย → Weber <b>ดังข้างขวา</b> (ข้างดี) · Rinne <b>+ve ทั้งสองข้าง</b>",hide:["plug"],show:["xL"],flow:["aR"],op:{aL:.3,aR:1},on:["eR"],txt:{res:"Weber: ดังข้างขวา"}},
  {t:"งานเภสัช: ototoxic drug",c:"<b>Aminoglycoside</b>, vancomycin, aspirin/NSAIDs ฯลฯ ทำให้หูอื้อ เสียงในหู = สงสัย <b>sensorineural</b> จาก ototoxicity ต้องรีบแจ้งแพทย์",pulse:["eL"],txt:{res:"Ototoxicity → sensorineural"}}
 ]},
vest:{t:"Otolith รับความเร่งเส้นตรง · Canal รับการหมุน",h:272,
 e:[
  ["t","h1",112,22,"Utricle / saccule",{s:14,c:"teal",w:700}],["t","h2",330,22,"Semicircular canal",{s:14,c:"purple",w:700}],
  ["r","ob",34,172,156,24,{f:"color-mix(in srgb,#0F766E 15%,#fff)",c:"teal",rx:6}],
  ["p","hs","M60,172 L60,142 M86,172 L86,142 M112,172 L112,142 M138,172 L138,142 M164,172 L164,142",{c:"#3A414B",sw:2.4}],
  ["p","hb","M60,172 Q62,154 72,142 M86,172 Q88,154 98,142 M112,172 Q114,154 124,142 M138,172 Q140,154 150,142 M164,172 Q166,154 176,142",{c:"#3A414B",sw:2.4,hid:1}],
  ["g","om",[["r","om0",40,116,144,26,{f:"color-mix(in srgb,#A35A10 18%,#fff)",c:"amber",rx:6}],["c","oc1",62,110,5,{f:"amber",nos:1}],["c","oc2",90,108,5,{f:"amber",nos:1}],["c","oc3",120,110,5,{f:"amber",nos:1}],["c","oc4",150,108,5,{f:"amber",nos:1}]]],
  ["t","tom",112,222,"otolith (CaCO₃) หนัก",{s:13,c:"amber"}],
  ["c","ring",330,108,58,{f:"none",c:"purple",sw:14}],
  ["c","amp",330,170,22,{f:"color-mix(in srgb,#7A4FB0 14%,#fff)",c:"purple"}],
  ["p","cs","M330,188 L330,154",{c:"purple",sw:4}],["p","cb","M330,188 Q330,166 344,154",{c:"purple",sw:4,hid:1}],
  ["a","flow",[372,66],[290,66],{c:"blue",b:-26,hid:1}],["t","tcu",330,222,"cupula ใน ampulla",{s:13,c:"purple"}],
  ["t","sig",220,256,"",{s:13.5,c:"a",w:800}]
 ],
 s:[
  {t:"Otolith ตอนศีรษะตรง",c:"Hair cell ใน <b>macula</b> ฝังใน otolithic membrane ที่มีผลึก <b>CaCO₃</b> (หนักกว่า endolymph)",on:["om"]},
  {t:"ก้มเงย / เร่งเส้นตรง",c:"Otolith หนักจึงเลื่อนตามแรงโน้มถ่วง/ความเร่ง → hair cell เอน → รับรู้ <b>linear acceleration</b> และการก้มเงย · กระตุ้นนาน ๆ = motion sickness",mv:{om:[12,0]},hide:["hs"],show:["hb"],on:["om"],txt:{sig:"Otolith ส่งสัญญาณ"}},
  {t:"เริ่มหมุนศีรษะ",c:"Canal หมุนตามศีรษะแต่ <b>endolymph ไหลตามไม่ทัน</b> (ความถ่วงจำเพาะเท่ากับ cupula) → <b>cupula เอน</b> → รับรู้ angular acceleration",mv:{om:[0,0]},hide:["hb","cs"],show:["hs","cb","flow"],flow:["flow"],on:["amp"],txt:{sig:"Canal ส่งสัญญาณ"}},
  {t:"หมุนด้วยความเร็วคงที่",c:"Endolymph หมุนทันกันแล้ว cupula กลับตั้งตรง → <b>ไม่มีสัญญาณ</b> · รับรู้เฉพาะตอนเร่งหรือหยุด",hide:["cb","flow"],show:["cs"],txt:{sig:"ไม่มีสัญญาณ"}}
 ]},
vor:{t:"หมุนตัวไปทางซ้าย ตาทำอะไร",h:242,
 e:[
  ["a","rot",[310,36],[130,36],{c:"a",b:-26,l:"หมุนซ้าย",lo:[0,-8],hid:1}],
  ["c","hd",220,126,78,{f:"color-mix(in srgb,#A35A10 7%,#fff)",c:"gray"}],
  ["c","w1",186,112,22,{f:"#fff",c:"gray"}],["c","w2",254,112,22,{f:"#fff",c:"gray"}],
  ["g","pup",[["c","p1",186,112,9,{f:"ink",nos:1}],["c","p2",254,112,9,{f:"ink",nos:1}]]],
  ["t","ph",220,170,"",{s:15,c:"a",w:800}],
  ["t","tl",80,214,"",{s:13.5,c:"blue",w:700}],["t","tr",360,214,"",{s:13.5,c:"blue",w:700}]
 ],
 s:[
  {t:"เริ่มหมุนซ้าย",c:"Endolymph ทำให้ <b>hair cell (crista) ฝั่งซ้าย</b>ถูกกระตุ้น",show:["rot"],go:["rot"],txt:{tl:"crista ซ้าย ↑"}},
  {t:"Slow phase (VOR)",c:"Vestibular สั่งให้ตา<b>ค่อย ๆ กลอกไปขวา</b> สวนทางศีรษะ ภาพจึงนิ่ง",mv:{pup:[11,0]},txt:{ph:"slow → ขวา"}},
  {t:"Quick phase",c:"ตา<b>กระตุกกลับซ้าย</b> (คุมโดย brainstem) วนซ้ำ = <b>nystagmus</b> (เรียกชื่อตามทิศ quick phase)",mv:{pup:[-9,0]},txt:{ph:"quick ← ซ้าย"}},
  {t:"Posture",c:"กล้ามเนื้อคอ หลัง และ<b>ขาซ้ายหดตัว</b> ช่วยทรงตัว",mv:{pup:[0,0]},txt:{ph:"",tl:"ขาซ้ายหด"}},
  {t:"หยุดหมุนทันที (Barany)",c:"Endolymph ยังไหลต่อ → <b>hair cell ขวา</b>ถูกกระตุ้น → ขวาแรง ซ้ายอ่อน → <b>เซไปซ้าย</b>",hide:["rot"],txt:{tl:"ซ้ายอ่อน → เซซ้าย",tr:"crista ขวา ↑"}},
  {t:"Doll's eye ในผู้ป่วย coma",c:"หันศีรษะแล้วตาเคลื่อน<b>สวนทาง</b> (+) = brainstem ยังดี · ตาค้างตามศีรษะ (−) = brainstem เสีย · nystagmus ขณะพักพบในก้านสมองเสียหาย",mv:{hd:[-14,0],w1:[-14,0],w2:[-14,0],pup:[-2,0]},txt:{tl:"",tr:"",ph:"doll's eye (+)"}}
 ]}
};})();
