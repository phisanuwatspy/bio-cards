(function(){
const pill=(id,x,y,t,c)=>["b",id,x,y,t,{c:c||"gray",fs:12.5,h:26}];
const chip=(id,t,c)=>["b",id,220,30,t,{c,fs:13.5,h:30,hid:1}];
(window.AND=window.AND||{}).c13={
brod:{t:"เดินแผนที่ Brodmann ทีละระบบ",h:236,
 e:[
  ["p","br","M56,140 C40,84 92,30 192,26 C292,22 392,58 408,126 C416,170 384,200 334,196 C302,212 252,220 212,202 C172,214 128,210 98,194 C68,186 58,164 56,140 Z",{f:"color-mix(in srgb,#5B6472 7%,#fff)",c:"gray"}],
  ["p","cs","M246,30 C236,70 226,120 218,166",{c:"#9AA3AE",sw:2,d:1}],["p","lf","M126,150 C180,140 250,134 316,146",{c:"#9AA3AE",sw:2,d:1}],
  ["t","tf",80,58,"Frontal",{s:12.5,c:"gray"}],["t","tt",246,214,"Temporal",{s:12.5,c:"gray"}],
  pill("p4",212,64,"4","red"),pill("p6",170,92,"6","red"),pill("p8",128,64,"8","red"),pill("p9",90,118,"9–12","purple"),
  pill("p3",278,64,"3,1,2","blue"),pill("p5",336,72,"5,7","blue"),pill("p39",306,120,"39,40","teal"),
  pill("p17",386,160,"17","amber"),pill("p18",376,110,"18,19","amber"),
  pill("p41",222,176,"41,42","green"),pill("p22",284,176,"22","green"),pill("p44",148,168,"44,45","teal")
 ],
 s:[
  {t:"Motor (frontal)",c:"<b>4</b> primary motor → lesion = <b>flaccid</b> paralysis · <b>6</b> premotor (การเคลื่อนไหวซับซ้อน) → apraxia · <b>8</b> frontal eye field → ไม่มี voluntary eye movement",on:["p4","p6","p8"],pulse:["p4"]},
  {t:"Somatosensory (parietal)",c:"<b>3,1,2</b> primary somatosensory (two-point) · <b>5,7</b> association: stereognosis → lesion = <b>astereognosis</b>",on:["p3","p5"],pulse:["p3"]},
  {t:"Visual (occipital)",c:"<b>17</b> primary visual (relay จาก LGB) → blindness · <b>18,19</b> แปลภาพ → <b>visual agnosia</b>",on:["p17","p18"],pulse:["p17"]},
  {t:"Auditory (temporal)",c:"<b>41,42</b> primary auditory (relay จาก MGB) → deafness · <b>22 Wernicke</b> แปลเสียง → sensory aphasia",on:["p41","p22"],pulse:["p41"]},
  {t:"Language",c:"<b>44,45 Broca</b> สร้างคำ → motor aphasia · <b>22 Wernicke</b> เข้าใจ · <b>39,40 angular gyrus</b> อ่าน-เขียน → dyslexia, agraphia",on:["p44","p22","p39"],pulse:["p44"]},
  {t:"Prefrontal",c:"<b>9–12</b> บุคลิกภาพ ความจำ สติปัญญา short-term memory ทำงานร่วม limbic · ⚠ lesion area 4 = flaccid แต่ lesion corticospinal tract = spastic",on:["p9"],pulse:["p9"]}
 ]},
hemi:{t:"แยกงานให้สมองซีกซ้ายและขวา",h:270,
 e:[
  ["p","hl","M210,58 L210,260 L120,260 C50,260 20,190 20,150 C20,96 60,58 120,58 Z",{f:"color-mix(in srgb,#2F62AE 7%,#fff)",c:"blue"}],
  ["p","hr","M230,58 L230,260 L320,260 C390,260 420,190 420,150 C420,96 380,58 320,58 Z",{f:"color-mix(in srgb,#B03A6A 7%,#fff)",c:"pink"}],
  ["r","cc",208,128,24,50,{f:"color-mix(in srgb,#A35A10 30%,#fff)",rx:6}],
  ["t","tl",115,72,"ซีกซ้าย",{s:14,c:"blue",w:700}],["t","tr",325,72,"ซีกขวา",{s:14,c:"pink",w:700}],
  chip("c1","Calculation","blue"),chip("c2","Reading, writing","blue"),chip("c3","รู้ชื่อวัตถุ","blue"),chip("c4","มองทีละส่วน","blue"),
  chip("d1","Music","pink"),chip("d2","Emotion","pink"),chip("d3","รู้ว่าใช้ทำอะไร","pink"),chip("d4","Holistic","pink"),chip("d5","Spatial perception","pink")
 ],
 s:[
  {t:"ตัวเลข vs ดนตรี",c:"<b>Calculation</b> = ซีกซ้าย · <b>Music</b> = ซีกขวา",show:["c1","d1"],mv:{c1:[-105,72],d1:[105,72]}},
  {t:"ภาษา vs อารมณ์",c:"<b>Reading, writing</b> = ซ้าย · <b>Emotion</b> = ขวา",show:["c2","d2"],mv:{c2:[-105,106],d2:[105,106]}},
  {t:"รู้ชื่อ vs รู้หน้าที่",c:"รู้<b>ชื่อ</b>วัตถุ = ซ้าย · รู้ว่าวัตถุ<b>ใช้ทำอะไร</b> = ขวา",show:["c3","d3"],mv:{c3:[-105,140],d3:[105,140]}},
  {t:"ส่วนย่อย vs ภาพรวม",c:"มองทีละส่วน (analytic) = ซ้าย · <b>holistic, intuitive</b> = ขวา",show:["c4","d4"],mv:{c4:[-105,174],d4:[105,174]}},
  {t:"มิติสัมพันธ์",c:"<b>Spatial perception</b> = ขวา · สองซีกคุยกันผ่าน <b>corpus callosum</b> · จำง่าย: ซ้าย = นักบัญชี, ขวา = ศิลปิน",show:["d5"],mv:{d5:[105,208]},on:["cc"],pulse:["cc"]}
 ]},
learn:{t:"สุนัขของ Pavlov",h:236,
 e:[
  ["b","bell",92,52,"Bell (CS)",{c:"amber"}],["b","food",92,166,"Food (US)",{c:"green"}],
  ["b","dog",338,108,"Dog",{c:"purple",fs:17}],
  ["a","ab","bell","dog",{c:"amber",hid:1}],["a","af","food","dog",{c:"green"}],
  ["t","sal",338,160,"น้ำลายไหล",{s:15,c:"blue",w:700,hid:1}],["t","no",338,160,"ไม่ตอบสนอง",{s:15,c:"red",w:700,hid:1}],
  ["t","cnt",92,110,"",{s:14,c:"a",w:700}],
  ["b","oth",92,210,"ของอื่น",{c:"gray",fs:14,hid:1}],["a","ao","oth","dog",{c:"gray",hid:1}]
 ],
 s:[
  {t:"Unconditioned",c:"ให้อาหาร (unconditioned stimulus) → น้ำลายไหลเอง ไม่ต้องเรียนรู้",go:["af"],show:["sal"],on:["food"]},
  {t:"จับคู่ซ้ำ",c:"สั่นกระดิ่ง (<b>conditioned stimulus</b>) ก่อนให้อาหารทุกครั้ง หลาย ๆ รอบ",show:["ab"],go:["ab","af"],txt:{cnt:"จับคู่ × หลายครั้ง"},on:["bell","food"]},
  {t:"Conditioned reflex",c:"สั่นกระดิ่ง<b>อย่างเดียว</b>ก็น้ำลายไหลแล้ว = conditioned reflex (เรียนรู้ได้ง่ายเมื่อมีรางวัล)",op:{food:.3,af:.25},go:["ab"],txt:{cnt:"กระดิ่งอย่างเดียว"},on:["bell","sal"]},
  {t:"Internal inhibition",c:"สั่นกระดิ่งบ่อย ๆ โดย<b>ไม่ให้อาหาร</b> → สุนัขหยุดตอบสนอง",hide:["sal"],show:["no"],go:["ab"],txt:{cnt:"กระดิ่งซ้ำ ไม่มีอาหาร"}},
  {t:"External inhibition",c:"สั่นกระดิ่งแต่ให้<b>สิ่งอื่น</b>ร่วมด้วย → ไม่ตอบสนอง",show:["oth","ao"],go:["ab","ao"],txt:{cnt:""},on:["oth"]}
 ]},
lang:{t:"ฟังแล้วพูด · อ่านออกเสียง",h:262,
 e:[
  ["b","ear",44,58,"Ear",{c:"gray",fs:14}],["b","a41",160,58,"41,42",{c:"green",fs:14}],["b","wer",340,58,"22 Wernicke",{c:"green",fs:14}],
  ["b","bro",290,140,"44,45 Broca",{c:"teal",fs:14}],["b","a4",150,140,"Area 4",{c:"red",fs:14}],["b","spk",44,140,"พูด",{c:"gray",fs:14}],
  ["b","eye",44,230,"Eye",{c:"gray",fs:14}],["b","a17",130,230,"17",{c:"amber",fs:14}],["b","a18",214,230,"18,19",{c:"amber",fs:14}],["b","ang",330,230,"39,40 angular",{c:"purple",fs:14}],
  ["a","e1","ear","a41",{c:"green"}],["a","e2","a41","wer",{c:"green"}],["a","e3","wer","bro",{c:"teal",l:"arcuate",lo:[-46,2]}],
  ["a","e4","bro","a4",{c:"red"}],["a","e5","a4","spk",{c:"red"}],
  ["a","r1","eye","a17",{c:"amber"}],["a","r2","a17","a18",{c:"amber"}],["a","r3","a18","ang",{c:"amber"}],["a","r4","ang","wer",{c:"purple",b:-46}],
  ["t","x1",416,16,"✕ fluent",{s:14,c:"red",w:800,a:"end",hid:1}],["t","x2",290,172,"✕ non-fluent",{s:14,c:"red",w:800,hid:1}],["t","x3",316,100,"✕",{s:22,c:"red",w:800,hid:1}]
 ],
 s:[
  {t:"ได้ยิน",c:"เสียงจากหูไป <b>41,42</b> (primary auditory) แล้วส่งต่อให้ <b>Wernicke (22)</b>",go:["e1","e2"],on:["a41"]},
  {t:"เข้าใจ แล้วส่งไป Broca",c:"<b>Wernicke</b> แปลความหมาย แล้วส่งผ่าน <b>arcuate fasciculus</b> ไป <b>Broca (44,45)</b>",go:["e3"],on:["wer","bro"]},
  {t:"พูดออกมา",c:"Broca สร้างคำ → <b>area 4</b> สั่งกล้ามเนื้อที่ใช้พูด",go:["e4","e5"],on:["a4","spk"]},
  {t:"อ่านออกเสียง",c:"ตา → <b>17</b> → <b>18,19</b> → <b>angular gyrus 39,40</b> → Wernicke → Broca → area 4",go:["r1","r2","r3","r4","e3","e4","e5"],on:["ang"]},
  {t:"เสีย Wernicke",c:"<b>Fluent (sensory) aphasia</b>: พูดคล่องแต่ไม่เป็นเรื่อง และไม่เข้าใจสิ่งที่ได้ยิน",show:["x1"],on:["wer"],op:{e3:.3,e4:.3,e5:.3}},
  {t:"เสีย Broca",c:"<b>Non-fluent (motor) aphasia</b>: เข้าใจได้ แต่พูดช้า ยาก ไม่เป็นคำ",hide:["x1"],show:["x2"],on:["bro"],op:{e3:1,e4:.3,e5:.3}},
  {t:"เสียทางเชื่อม",c:"<b>Conduction aphasia</b>: เข้าใจและพูดได้ แต่เรียบเรียงผิด · <b>angular gyrus</b> เสีย = dyslexia",hide:["x2"],show:["x3"],op:{e3:.3,e4:1,e5:1},on:["e3"]}
 ]},
mem:{t:"LTP: synapse ที่ถูกใช้ถี่จะแข็งแรงขึ้น",h:246,
 e:[
  ["t","tst",22,30,"สิ่งเร้า",{s:13,a:"start",c:"gray"}],
  ["p","sp1","M92,38 L100,38 L104,14 L108,42 L112,38 L120,38",{c:"a",sw:2.4}],
  ["p","sp2","M92,38 L100,38 L103,14 L106,42 L109,38 L114,38 L117,14 L120,42 L123,38 L128,38 L131,14 L134,42 L137,38 L142,38 L145,14 L148,42 L151,38 L156,38 L159,14 L162,42 L165,38 L170,38 L173,14 L176,42 L179,38 L190,38",{c:"red",sw:2.4,hid:1}],
  ["t","tsl",260,30,"",{s:14,c:"a",w:700,a:"start"}],
  ["r","mem",14,110,412,30,{f:"color-mix(in srgb,#A35A10 14%,#fff)",rx:4}],
  ["r","am1",70,96,14,58,{f:"#5B7AA6",rx:4}],["r","am2",98,96,14,58,{f:"#5B7AA6",rx:4}],["t","tam",91,82,"AMPA",{s:13.5,c:"blue",w:700}],
  ["r","nm1",186,96,16,58,{f:"#2E7D4F",rx:4}],["r","nm2",234,96,16,58,{f:"#2E7D4F",rx:4}],["t","tnm",218,82,"NMDA",{s:13.5,c:"green",w:700}],
  ["c","mg",218,125,17,{f:"red",nos:1,l:"Mg²⁺",fs:10}],
  ["g","new",[["r","am3",314,96,14,58,{f:"#5B7AA6",rx:4}],["r","am4",342,96,14,58,{f:"#5B7AA6",rx:4}],["t","tam2",335,82,"AMPA ใหม่",{s:13.5,c:"blue",w:700}]],{hid:1}],
  ["a","fa",[91,62],[91,178],{c:"blue",hid:1}],["a","fn",[212,62],[212,178],{c:"blue",hid:1}],["a","fc",[224,62],[224,178],{c:"amber",hid:1}],["a","fa2",[335,62],[335,178],{c:"blue",hid:1}],
  ["t","tep",22,214,"EPSP",{s:13.5,a:"start",c:"gray",w:700}],
  ["r","eps",76,204,60,20,{f:"a",rx:6}],["r","epb",76,204,250,20,{f:"a",rx:6,hid:1}]
 ],
 s:[
  {t:"ปกติ",c:"สิ่งเร้าเดียว: <b>AMPA</b> เปิด (Na⁺, K⁺) แต่ <b>NMDA ถูก Mg²⁺ block</b> → EPSP เล็ก",show:["fa"],flow:["fa"],txt:{tsl:"กระตุ้น 1 ครั้ง"}},
  {t:"Tetanus (กระตุ้นถี่)",c:"กระตุ้นถี่ ๆ ที่ hippocampus (CA3 → CA1) → <b>strong EPSP</b> ผลัก Mg²⁺ ออกจาก pore",hide:["sp1"],show:["sp2"],mv:{mg:[0,-80]},op:{mg:0},flow:["fa"],txt:{tsl:"กระตุ้นถี่ (tetanus)"},on:["sp2"]},
  {t:"Na⁺ + Ca²⁺ เข้าทาง NMDA",c:"Ca²⁺ ที่เข้ามาคือสัญญาณสั่งให้ synapse แข็งแรงขึ้น",show:["fn","fc"],flow:["fn","fc","fa"],on:["nm1","nm2"]},
  {t:"เพิ่ม AMPA",c:"Ca²⁺ กระตุ้นให้มี <b>AMPA receptor</b> ที่ synapse <b>มากขึ้น</b>",show:["new"],on:["new"],pulse:["new"]},
  {t:"LTP",c:"หลัง tetanus แม้กระตุ้น<b>ครั้งเดียว</b>ก็ได้ EPSP ใหญ่ขึ้น = <b>long-term potentiation</b> · consolidation ช่วยด้วย rehearsal และ REM sleep",hide:["sp2","fn","fc","eps"],show:["sp1","fa2","epb"],mv:{mg:[0,0]},op:{mg:1},flow:["fa","fa2"],txt:{tsl:"กระตุ้น 1 ครั้ง"},on:["epb"]}
 ]}
};})();
