(function(){
const train=(y,xs)=>{let d=`M20,${y}`;xs.forEach(x=>{d+=` L${x-3},${y} L${x},${y-16} L${x+3},${y+4} L${x+6},${y}`;});return d+` L424,${y}`;};
const rng=(a,b,n)=>Array.from({length:n},(_,k)=>a+(b-a)*k/Math.max(1,n-1));
const RA=train(234,[96,104,112,312,320]),SA=train(234,rng(96,292,12).map((x,k)=>x+k*k*.4).filter(x=>x<296));
(window.AND=window.AND||{}).c15={
proc:{t:"มินิเกม: สิ่งเร้าแรงขึ้น สัญญาณเปลี่ยนอย่างไร",h:244,
 e:[
  ["t","t1",14,26,"Receptor potential (graded)",{s:13.5,a:"start",c:"purple",w:700}],
  ["p","thr","M20,70 L424,70",{c:"red",sw:1.6,d:1}],["t","tth",424,60,"threshold",{s:12.5,a:"end",c:"red"}],
  ["p","rp","M20,104 L120,104 L120,90 L320,90 L320,104 L424,104",{c:"purple",sw:3}],
  ["t","t2",14,140,"Action potential ที่ afferent",{s:13.5,a:"start",c:"a",w:700}],
  ["p","ap","M20,196 L424,196",{c:"a",sw:2.2}],
  ["t","tn",424,222,"",{s:13.5,a:"end",c:"a",w:700}]
 ],
 s:[],
 sl:{l:"ความแรงของสิ่งเร้า",min:0,max:10,v:3,fmt:v=>["ไม่มี","","เบา","","","ปานกลาง","","","แรง","","แรงมาก"][v]||v,
  f:(v,S)=>{const h=v*5.2,y=104-h;S.attr("rp",{d:`M20,104 L120,104 L120,${y} L320,${y} L320,104 L424,104`});
   const above=y<70,n=above?Math.round((70-y)/3.5)+2:0;S.attr("ap",{d:n?train(196,rng(130,310,n)):"M20,196 L424,196"});S.set("tn",{txt:n?n+" AP":"ไม่มี AP"});
   return !above?"Receptor potential <b>เป็น graded</b>: ใหญ่เล็กตามความแรง แต่ยังไม่ถึง <b>threshold</b> จึงไม่เกิด AP":
    "ถึง threshold แล้ว: สิ่งเร้ายิ่งแรง AP ยิ่ง<b>ถี่</b> (frequency coding) แต่ <b>amplitude ของ AP เท่าเดิม</b> · สิ่งเร้าแรงยังกระตุ้น receptor ได้มากตัวขึ้นด้วย (population coding)";}}},
rec:{t:"Receptor ในผิวหนัง: ใครรับอะไร ปรับตัวเร็วหรือช้า",h:252,
 e:[
  ["p","epi","M14,22 L256,22 L256,58 C236,66 226,50 206,58 C186,66 176,50 156,58 C136,66 126,50 106,58 C86,66 76,50 56,58 C36,66 26,50 14,58 Z",{f:"color-mix(in srgb,#A35A10 12%,#fff)",c:0}],
  ["r","der",14,58,242,96,{f:"color-mix(in srgb,#B03A6A 6%,#fff)",rx:0}],["r","hyp",14,154,242,44,{f:"color-mix(in srgb,#A35A10 6%,#fff)",rx:0}],
  ["g","fne",[["p","fn0","M40,120 L40,62 M40,78 L30,36 M40,78 L52,34",{c:"#5B6472",sw:2.4}]]],
  ["g","mer",[["c","me0",84,58,5,{f:"teal",nos:1}],["c","me1",98,58,5,{f:"teal",nos:1}]]],
  ["g","mei",[["c","mi0",132,66,9,{c:"blue",f:"color-mix(in srgb,#2F62AE 22%,#fff)"}]]],
  ["g","hai",[["p","hs","M196,6 L196,112",{c:"#3A414B",sw:3}],["c","hf",196,116,9,{c:"pink",f:"color-mix(in srgb,#B03A6A 20%,#fff)"}]]],
  ["g","ruf",[["r","ru0",72,112,40,12,{f:"color-mix(in srgb,#7A4FB0 25%,#fff)",c:"purple",rx:6,sw:1.6}]]],
  ["g","pac",[["c","pa0",160,174,17,{c:"amber",f:"#fff"}],["c","pa1",160,174,11,{c:"amber",f:"#fff"}],["c","pa2",160,174,5,{c:"amber",f:"color-mix(in srgb,#A35A10 30%,#fff)"}]]],
  ["t","n0",272,40,"",{s:16,a:"start",c:"a",w:800}],["t","n1",272,74,"",{s:14,a:"start"}],["t","n2",272,104,"",{s:14,a:"start"}],["t","n3",272,140,"",{s:16,a:"start",c:"a",w:800}],
  ["p","stim","M20,214 L80,214 L80,204 L300,204 L300,214 L424,214",{c:"gray",sw:1.6}],["t","ts",424,198,"กดค้าง",{s:12.5,a:"end",c:"gray"}],
  ["p","ra",RA,{c:"a",sw:2,hid:1}],["p","sa",SA,{c:"a",sw:2,hid:1}]
 ],
 s:[
  {t:"Free nerve ending",c:"Fiber <b>C, Aδ</b> · pain, crude touch, temperature · pain ปรับตัวช้า (SA)",on:["fne"],show:["sa"],txt:{n0:"Free nerve ending",n1:"Fiber C, Aδ",n2:"pain · temp",n3:"SA"}},
  {t:"Meissner's corpuscle",c:"อยู่ใน dermal papilla ของผิวไม่มีขน · touch, pressure · <b>RA</b>",on:["mei"],hide:["sa"],show:["ra"],txt:{n0:"Meissner",n1:"Fiber Aβ",n2:"touch · pressure",n3:"RA"}},
  {t:"Merkel's disk",c:"ฐานของ epidermis · <b>fine touch</b>, pressure · <b>SA</b> ส่งต่อเนื่องตลอดที่กด",on:["mer"],hide:["ra"],show:["sa"],txt:{n0:"Merkel",n1:"Fiber Aβ",n2:"fine touch",n3:"SA"}},
  {t:"Pacinian corpuscle",c:"ชั้นลึก รูปหัวหอม · <b>deep pressure, vibration</b> · <b>RA</b> ยิงเฉพาะตอนเริ่มและตอนปล่อย",on:["pac"],hide:["sa"],show:["ra"],txt:{n0:"Pacinian",n1:"Fiber Aβ",n2:"vibration",n3:"RA"}},
  {t:"Ruffini's corpuscle",c:"ใน dermis · รับ <b>การยืดของผิวหนัง</b> · <b>SA</b>",on:["ruf"],hide:["ra"],show:["sa"],txt:{n0:"Ruffini",n1:"Fiber Aβ",n2:"skin stretch",n3:"SA"}},
  {t:"Hair follicle receptor",c:"Light touch เมื่อขนขยับ · <b>RA</b> · ไม่รู้สึกเสื้อที่ใส่อยู่เพราะ RA หยุดส่ง = <b>adaptation</b>",on:["hai"],hide:["sa"],show:["ra"],txt:{n0:"Hair follicle",n1:"Fiber Aβ",n2:"light touch",n3:"RA"}}
 ]},
path:{t:"DCML กับ spinothalamic ข้ามฝั่งคนละที่",h:262,
 e:[
  ["r","bc",14,16,412,34,{f:"color-mix(in srgb,#7A4FB0 8%,#fff)",rx:8}],["t","lc",420,33,"Cortex 3,1,2",{s:13,a:"end",c:"purple"}],
  ["r","bt",14,68,412,30,{f:"color-mix(in srgb,#0F766E 8%,#fff)",rx:8}],["t","lt",420,83,"Thalamus VPL",{s:13,a:"end",c:"teal"}],
  ["r","bm",14,124,412,30,{f:"color-mix(in srgb,#2F62AE 8%,#fff)",rx:8}],["t","lm",420,139,"Medulla",{s:13,a:"end",c:"blue"}],
  ["r","bs",14,186,412,62,{f:"color-mix(in srgb,#5B6472 8%,#fff)",rx:8}],["t","ls",20,236,"Spinal cord",{s:13,a:"start",c:"gray"}],
  ["p","mid","M235,8 L235,254",{c:"#9AA3AE",sw:1.4,d:1}],["t","tL",206,240,"ซ้าย",{s:12,c:"gray"}],["t","tR",264,240,"ขวา",{s:12,c:"gray"}],
  ["a","d1",[424,228],[300,228],{c:"blue",nh:1}],["a","d2",[300,228],[300,142],{c:"blue"}],["a","d3",[300,142],[170,116],{c:"blue"}],["a","d4",[170,116],[170,40],{c:"blue"}],
  ["a","s1",[424,206],[336,206],{c:"red",nh:1}],["a","s2",[336,206],[140,192],{c:"red"}],["a","s3",[140,192],[140,40],{c:"red"}],
  ["t","tdc",312,180,"DCML",{s:13.5,a:"start",c:"blue",w:700}],["t","tst",92,164,"STT",{s:13.5,c:"red",w:700}],
  ["r","cut",240,160,90,14,{f:"red",rx:4,hid:1}]
 ],
 s:[
  {t:"DCML ขึ้นข้างเดิม",c:"Fine touch, vibration, conscious proprioception จากขาขวา เข้า dorsal column แล้ว<b>ขึ้นข้างเดิม (ipsilateral)</b>",go:["d1","d2"],on:["d2","tdc"]},
  {t:"ข้ามที่ medulla",c:"Synapse ที่ gracile/cuneate nucleus แล้ว<b>ข้ามที่ medulla</b> (sensory decussation) ขึ้นเป็น medial lemniscus",go:["d3"],on:["d3","bm"]},
  {t:"VPL → 3,1,2",c:"3rd order neuron จาก <b>VPL ของ thalamus</b> ไป primary somatosensory cortex · ใบหน้าใช้ <b>VPM</b>",go:["d4"],on:["bt","bc"]},
  {t:"Spinothalamic ข้ามที่ cord",c:"Pain, temperature (lateral) และ crude touch (ventral) เข้า dorsal horn แล้ว<b>ข้ามทันทีใน cord</b> ผ่าน ventral white commissure แล้วขึ้นฝั่งตรงข้าม",go:["s1","s2","s3"],on:["s2","tst"]},
  {t:"Brown-Séquard: ตัดครึ่งซีกขวา",c:"เสีย fine touch, vibration, proprioception <b>ขาขวา</b> (DCML ยังไม่ข้าม) · เสีย pain, temperature <b>ขาซ้าย</b> (STT จากขาซ้ายข้ามมาขวาแล้ว) · อ่อนแรงขาขวา (corticospinal)",show:["cut"],op:{d2:.3,d3:.3,d4:.3},pulse:["cut"]}
 ]},
temp:{t:"มินิเกม: จุ่มมือในน้ำอุณหภูมิต่าง ๆ",h:218,
 e:[
  ["t","hc",110,26,"Cold receptor (Aδ)",{s:14,c:"blue",w:700}],["t","hw",330,26,"Warm receptor (C)",{s:14,c:"red",w:700}],
  ["r","fc",70,44,80,120,{f:"color-mix(in srgb,#2F62AE 8%,#fff)",c:"blue",rx:10,sw:1.4}],["r","fw",290,44,80,120,{f:"color-mix(in srgb,#B42318 8%,#fff)",c:"red",rx:10,sw:1.4}],
  ["r","bcl",78,150,64,10,{f:"blue",rx:6}],["r","bwm",298,150,64,10,{f:"red",rx:6}],
  ["t","vc",110,186,"",{s:14,c:"blue",w:700}],["t","vw",330,186,"",{s:14,c:"red",w:700}],
  ["t","tz",220,104,"",{s:15,c:"a",w:800}]
 ],
 s:[],
 sl:{l:"อุณหภูมิผิวหนัง",min:0,max:50,v:33,u:" °C",
  f:(v,S)=>{const g=(x,m,w)=>Math.exp(-((x-m)*(x-m))/(2*w*w));
   const c=v>=10&&v<=40?g(v,25,8):0,w=v>=30&&v<=46?g(v,41,5):0;
   const hc=6+114*c,hw=6+114*w;S.attr("bcl",{y:162-hc,height:hc});S.attr("bwm",{y:162-hw,height:hw});
   S.set("vc",{txt:c>.05?"ยิง "+Math.round(c*100)+"%":"เงียบ"});S.set("vw",{txt:w>.05?"ยิง "+Math.round(w*100)+"%":"เงียบ"});
   const nz=v>=31&&v<=36;S.set("tz",{txt:nz?"neutral zone":""});
   return (nz?"<b>Neutral zone 31–36 °C</b>: ไม่รู้สึกร้อนหรือเย็นชัดเจน · ":"")+
    "Cold receptor ทำงานช่วง <b>10–40 °C</b> · Warm receptor ทำงานช่วง <b>30–46 °C</b> · ทั้งคู่เป็น free nerve ending และขึ้นทาง <b>lateral spinothalamic</b> (กราฟเป็นภาพประกอบ ไม่ใช่ค่าจริง)";}}},
pain:{t:"ประตูความปวดและห้องควบคุม",h:256,
 e:[
  ["b","br",104,36,"Cortex · limbic",{c:"purple",fs:14}],["b","pj",104,190,"Projection\nneuron",{c:"red",fs:14}],
  ["b","nc",356,228,"Nociceptor",{c:"red",fs:14}],["b","ab",356,164,"Aβ (ถู · สัมผัส)",{c:"blue",fs:14,hid:1}],
  ["b","sg",228,124,"SG · GABA",{c:"purple",fs:14,hid:1}],
  ["b","pag",340,36,"PAG → raphe, LC",{c:"teal",fs:14,hid:1}],["b","enk",350,98,"Enkephalin",{c:"teal",fs:14,hid:1}],
  ["a","c1","nc","pj",{c:"red",l:"Aδ / C",lo:[16,22]}],["a","up","pj","br",{c:"red"}],
  ["a","g1","ab","sg",{c:"blue",hid:1}],["a","g2","sg","pj",{c:"purple",d:1,hid:1}],
  ["a","e1","pag","enk",{c:"teal",hid:1}],["a","e2","enk","pj",{c:"teal",d:1,hid:1,b:24}]
 ],
 s:[
  {t:"1 · Transduction",c:"Nociceptor (free nerve ending) threshold ต่ำ มี <b>TRP, ASIC channel</b>",on:["nc"],pulse:["nc"]},
  {t:"2 · Transmission",c:"<b>Aδ</b> (acute: แหลม ชัด หายเร็ว) / <b>C</b> (slow: แสบร้อน ตื้อ กระจาย) เข้า dorsal horn หลั่ง <b>substance P, glutamate, CGRP</b> → ขึ้นสมอง",go:["c1","up"],flow:["up"],on:["pj"]},
  {t:"3 · Modulation: gate control",c:"ถูบริเวณที่เจ็บ → <b>Aβ</b> กระตุ้น <b>substantia gelatinosa</b> หลั่ง GABA ยับยั้ง projection neuron = <b>ปิดประตู</b> ปวดลด",show:["ab","sg","g1","g2"],go:["g1","g2"],op:{up:.3,pj:.6},on:["sg"]},
  {t:"3 · Modulation: descending",c:"<b>PAG</b> → raphe magnus (5-HT) และ locus coeruleus (NE, α2) → <b>enkephalin</b> จับ <b>μ-opioid</b> → Ca²⁺ เข้าน้อยลง → หลั่ง glutamate, substance P ลดลง",show:["pag","enk","e1","e2"],go:["e1","e2"],on:["pag","enk"]},
  {t:"4 · Perception",c:"Somatosensory, association, frontal และ <b>limbic</b> ให้ความหมายและอารมณ์ของความปวด · ยาแก้ปวดแต่ละกลุ่มไปแทรกคนละขั้น",op:{up:1,pj:1},flow:["up"],on:["br"]}
 ]},
neuro:{t:"Referred pain: สมองเดาตำแหน่งผิด",h:246,
 e:[
  ["b","sk",356,60,"ผิวหนังแขนซ้าย",{c:"blue",fs:14}],["b","ht",356,196,"Heart",{c:"red",fs:15}],
  ["b","dh",190,128,"Dorsal horn\nT1–T5",{c:"purple",fs:14}],["b","br",56,36,"Brain",{c:"gray",fs:14}],
  ["a","a1","sk","dh",{c:"blue"}],["a","a2","ht","dh",{c:"red"}],["a","a3","dh","br",{c:"purple"}],
  ["t","th",68,88,"\"ปวดแขนซ้าย\"",{s:14.5,c:"red",w:800,hid:1}]
 ],
 s:[
  {t:"ปกติ: ผิวหนังส่งเข้ามาบ่อย",c:"Afferent จากผิวหนังแขนซ้ายเข้า dorsal horn ระดับ <b>T1–T5</b> สมองจึงคุ้นกับสัญญาณจากทางนี้",go:["a1","a3"],on:["sk"]},
  {t:"หัวใจขาดเลือด",c:"Visceral afferent จากหัวใจเข้าไขสันหลัง<b>ระดับเดียวกัน</b> และ synapse กับ<b>neuron ตัวเดียวกัน</b> (convergence)",go:["a2"],on:["ht","dh"]},
  {t:"สมองแปลผิดที่",c:"สมองเคยชินกับสัญญาณจากผิวหนัง จึงรับรู้เป็น<b>ปวดแขนซ้าย</b> = referred pain · เหมือนสายสองเส้นต่อเข้าสวิตช์เดียว",go:["a3"],show:["th"],on:["br"]},
  {t:"เทียบกับ neuropathic",c:"<b>Nociceptive</b> = เนื้อเยื่อเสียหายแต่ระบบประสาทปกติ · <b>Neuropathic</b> = ระบบประสาทเสียเอง เช่น trigeminal neuralgia (CN V ถูกกด → demyelination → ectopic firing)",hide:["th"]}
 ]}
};})();
