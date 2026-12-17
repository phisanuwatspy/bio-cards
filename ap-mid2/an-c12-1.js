(function(){
const wave=(y,cyc,amp,x0=60,x1=424,shape)=>{let d="";const N=360;for(let k=0;k<=N;k++){const x=x0+(x1-x0)*k/N,ph=cyc*2*Math.PI*k/N;let v=Math.sin(ph);
  if(shape==="tri")v=2/Math.PI*Math.asin(Math.sin(ph));
  if(shape==="spk"){const f=(ph/(2*Math.PI))%1;v=f<.08?-2.2*Math.sin(f/.08*Math.PI):.9*Math.sin((f-.08)/.92*Math.PI);}
  if(shape==="noise")v=.55*Math.sin(ph)+.3*Math.sin(ph*2.7+1)+.25*Math.sin(ph*5.3+2);
  d+=(k?"L":"M")+x.toFixed(1)+","+(y-v*amp).toFixed(1);}return d;};
(window.AND=window.AND||{}).c12={
ras:{t:"RAS: หลาย nucleus ยิงสารปลุก cortex",h:292,
 e:[
  ["r","cx",336,14,92,264,{f:"color-mix(in srgb,#7A4FB0 12%,#fff)",c:"purple",rx:16}],["t","tcx",382,146,"Cortex",{s:16,c:"purple",w:700}],
  ["b","n1",92,34,"BF · PPT/LDT",{c:"teal",fs:14}],["b","n2",92,80,"Locus coeruleus",{c:"blue",fs:14}],["b","n3",92,126,"Raphe nuclei",{c:"pink",fs:14}],
  ["b","n4",92,172,"VTA · SNc",{c:"amber",fs:14}],["b","n5",92,218,"TMN",{c:"green",fs:14}],["b","n6",92,264,"Lateral hypo.",{c:"red",fs:14}],
  ["a","a1","n1",[332,34],{c:"teal",l:"ACh"}],["a","a2","n2",[332,80],{c:"blue",l:"NE"}],["a","a3","n3",[332,126],{c:"pink",l:"5-HT"}],
  ["a","a4","n4",[332,172],{c:"amber",l:"DA"}],["a","a5","n5",[332,218],{c:"green",l:"Histamine"}],["a","a6","n6",[332,264],{c:"red",l:"Orexin"}]
 ],
 s:[
  {t:"ACh",c:"<b>Basal forebrain</b> และ <b>PPT/LDT</b> หลั่ง ACh → awakeness (ขาขึ้น cortex · ขาลง reticulospinal)",go:["a1"],on:["n1","a1"]},
  {t:"NE",c:"<b>Locus coeruleus</b> ส่ง NE ไปทั่วสมองใหญ่ · ขาลงช่วยยับยั้งปวด",go:["a2"],on:["n2","a2"]},
  {t:"5-HT",c:"<b>Raphe nuclei</b> ส่ง 5-HT ไป thalamus และ cortex · ขาลงยับยั้งปวด",go:["a3"],on:["n3","a3"]},
  {t:"DA",c:"<b>VTA</b> → mesolimbic/mesocortical (กระตุ้น) · <b>SNc</b> → nigrostriatal → basal ganglia",go:["a4"],on:["n4","a4"]},
  {t:"Histamine",c:"<b>TMN</b> (posterior hypothalamus) หลั่ง histamine → brain arousal (ยาแก้แพ้ H1 รุ่นเก่าจึงง่วง)",go:["a5"],on:["n5","a5"]},
  {t:"Orexin",c:"<b>Lateral hypothalamus</b> หลั่ง orexin/hypocretin → คงความตื่น",go:["a6"],on:["n6","a6"]},
  {t:"ทุกสถานีออกอากาศ = ตื่น",c:"ARAS มี <b>thalamic intralaminar (centromedian) nucleus</b> ร่วมด้วย · <b>RAS เสียหาย → coma</b> · ไม่สมดุล → ADHD, Alzheimer",flow:["a1","a2","a3","a4","a5","a6"],on:["cx"]}
 ]},
eeg:{t:"มินิเกม: เลื่อนจากตื่นตัวไปหลับลึก ดูคลื่นเปลี่ยน",h:220,
 e:[
  ["p","base",`M60,118 L424,118`,{c:"#D7DBE0",sw:1}],
  ["p","w",wave(118,22,8,60,424,"noise"),{c:"a",sw:2.4}],
  ["t","nm",242,36,"Beta",{s:22,c:"a",w:800}],["t","hz",242,196,"> 14 Hz · intensity ต่ำมาก",{s:15,w:700}],
  ["t","ty",30,118,"EEG",{s:13,c:"gray",a:"middle"}]
 ],
 s:[],
 sl:{l:"ตื่นตัว ←→ หลับลึก",min:0,max:3,v:0,fmt:v=>["Beta","Alpha","Theta","Delta"][v],
  f:(v,S)=>{const W=[[22,8,"noise"],[11,24,""],[6,38,""],[2.4,58,""]][v];S.attr("w",{d:wave(118,W[0],W[1],60,424,W[2])});
   S.set("nm",{txt:["Beta","Alpha","Theta","Delta"][v]});S.set("hz",{txt:["> 14 Hz · intensity ต่ำมาก","8–13 Hz · intensity ~50","4–7 Hz · intensity สูงขึ้น","< 3.5 Hz · intensity สูงที่สุด"][v]});
   return ["<b>Beta</b>: สมาธิสูง ตึงเครียด วิตกกังวล ลืมตา · คลื่นถี่และเบา = <b>desynchronized</b>",
    "<b>Alpha</b>: พักผ่อน หลับตาสบาย · ⚠ ต้องมี <b>thalamus</b> (ตัด thalamus แล้วหาย)",
    "<b>Theta</b>: NREM, เด็ก, emotional stress, โรคสมอง",
    "<b>Delta</b>: หลับลึก NREM 4, ทารก, ดมสลบ, หมดสติ · คลื่นช้าและแรง = <b>synchronized</b> · ⚠ เกิดใน <b>cortex เอง</b> (ตัด thalamus ยังพบ)"][v];}}},
slp:{t:"Hypnogram: 1 คืนวนหลายรอบ",h:236,
 e:[
  ["t","lw",56,40,"Wake",{s:13,a:"end",c:"gray"}],["t","lr",56,70,"REM",{s:13,a:"end",c:"red",w:700}],["t","l1",56,100,"N1",{s:13,a:"end",c:"gray"}],
  ["t","l2",56,130,"N2",{s:13,a:"end",c:"gray"}],["t","l3",56,160,"N3",{s:13,a:"end",c:"gray"}],["t","l4",56,190,"N4",{s:13,a:"end",c:"gray"}],
  ["p","grid","M66,40 L424,40 M66,70 L424,70 M66,100 L424,100 M66,130 L424,130 M66,160 L424,160 M66,190 L424,190",{c:"#ECEEF1",sw:1}],
  ["p","s1","M70,40 L80,40 L80,100 L95,100 L95,130 L120,130",{c:"blue",sw:3}],
  ["p","s2","M120,130 L120,160 L135,160 L135,190 L165,190",{c:"blue",sw:3,hid:1}],
  ["p","s3","M165,190 L165,160 L175,160 L175,130 L190,130 L190,70 L200,70",{c:"blue",sw:3,hid:1}],
  ["p","s4","M200,70 L200,130 L215,130 L215,160 L225,160 L225,190 L240,190 L240,160 L250,160 L250,130 L265,130 L265,70 L285,70 L285,130 L310,130 L310,160 L320,160 L320,130 L335,130 L335,70 L365,70 L365,130 L385,130 L385,70 L415,70 L415,40 L422,40",{c:"blue",sw:3,hid:1}],
  ["p","r1","M190,70 L200,70",{c:"red",sw:7,hid:1}],["p","r2","M265,70 L285,70 M335,70 L365,70 M385,70 L415,70",{c:"red",sw:7,hid:1}],
  ["t","gh",150,210,"GH ↑",{s:13.5,c:"green",w:700,hid:1}],["t","tt",330,214,"เวลานอน →",{s:13,c:"gray"}]
 ],
 s:[
  {t:"Stage 1 → 2",c:"Stage 1: alpha ช้าลง เป็นช่วงเปลี่ยนผ่าน ~5 นาที · Stage 2: <b>sleep spindle + K complex</b> (light sleep, ~50% ของคืน)",on:["s1"]},
  {t:"Stage 3 → 4 (deep sleep)",c:"Theta แล้วเป็น <b>delta</b> · ปลุกยาก · ยังมี muscle tone · หลั่ง <b>growth hormone</b>",show:["s2","gh"],on:["s2"]},
  {t:"ย้อน 3 → 2 แล้วเข้า REM",c:"<b>REM</b>: EEG desynchronized เหมือนตื่น · <b>ไม่มี muscle tone</b> · ลูกตาเคลื่อนเร็ว · ฝันและจำได้ · BP, HR, หายใจไม่คงที่",show:["s3","r1"],on:["r1"]},
  {t:"รอบหลัง ๆ REM ยาวขึ้น",c:"REM รวม ~<b>20%</b> ของคืน และยาวขึ้นในรอบหลัง จึงมักตื่นจาก REM ตอนเช้า · REM ช่วยบันทึก <b>long-term memory</b>",show:["s4","r2"],pulse:["r2"]}
 ]},
sw:{t:"สวิตช์หลับ-ตื่น: ฝั่งหนึ่งเปิด อีกฝั่งดับ",h:272,
 e:[
  ["b","vl",96,58,"VLPO\nGABA · galanin",{c:"purple",fs:14}],["b","ar",340,58,"Arousal\norexin · TMN · LC",{c:"amber",fs:14}],
  ["a","i1","vl","ar",{c:"purple",d:1,b:-22,l:"ยับยั้ง",lo:[0,-4]}],["a","i2","ar","vl",{c:"amber",d:1,b:-22}],
  ["t","stt",218,132,"ตื่น",{s:22,c:"a",w:800}],
  ["b","ade",96,140,"Adenosine ↑",{c:"teal",fs:14,hid:1}],["b","scn",340,140,"SCN ← แสง",{c:"blue",fs:14,hid:1}],
  ["b","rf",96,222,"REM-off\nNE · 5-HT",{c:"blue",fs:14,op:.5}],["b","ro",340,222,"REM-on\nACh",{c:"green",fs:14,op:.5}],
  ["a","j1","rf","ro",{c:"blue",d:1,b:-18}],["a","j2","ro","rf",{c:"green",b:-18}]
 ],
 s:[
  {t:"ตื่น",c:"Orexin (lateral hypothalamus), TMN, raphe, LC ทำงาน และยับยั้ง VLPO ไว้",on:["ar"],flow:["i2"],op:{vl:.45}},
  {t:"Adenosine สะสม",c:"ยิ่งตื่นนานหรืออดนอน <b>adenosine</b> ยิ่งสะสม → ความต้องการนอนเพิ่ม (NREM homeostasis)",show:["ade"],on:["ade","vl"],op:{vl:.75}},
  {t:"VLPO ชนะ → NREM",c:"<b>VLPO</b> หลั่ง <b>GABA + galanin</b> ยับยั้ง arousal ทั้งชุด → หลับ NREM",flow:["i1"],op:{vl:1,ar:.45},on:["vl"],txt:{stt:"NREM"}},
  {t:"เข้า REM",c:"<b>REM-off (NE, 5-HT)</b> ลดลง → <b>REM-on (ACh)</b> ทำงาน และเสริมกันเองให้ REM คงที่ · ต่อมา REM-on กระตุ้น REM-off จนกลับ NREM",op:{rf:.45,ro:1},flow:["j2"],on:["ro"],txt:{stt:"REM"}},
  {t:"นาฬิกาชีวิต",c:"<b>SCN</b> คือ circadian pacemaker รับแสงผ่าน <b>retinohypothalamic tract</b> · melatonin หลั่งช่วงมืด",show:["scn"],on:["scn"],pulse:["scn"]}
 ]},
dis:{t:"มินิเกม: ไล่ระดับความรู้สึกตัว",h:262,
 e:[
  ["b","k0",96,232,"Deep coma",{c:"gray",fs:14}],["b","k1",150,186,"Semicoma",{c:"gray",fs:14}],["b","k2",204,140,"Stupor",{c:"gray",fs:14}],
  ["b","k3",270,94,"Somnolence",{c:"gray",fs:14}],["b","k4",336,48,"Confusion",{c:"gray",fs:14}],
  ["a","up",[404,236],[404,112],{c:"green"}],["t","tu",404,94,"ใกล้ตื่น",{s:13.5,c:"green",w:700}]
 ],
 s:[],
 sl:{l:"ลึกสุด ←→ ใกล้ตื่น",min:0,max:4,v:0,fmt:v=>["Deep coma","Semicoma","Stupor","Somnolence","Confusion"][v],
  f:(v,S)=>{for(let k=0;k<5;k++){S.set("k"+k,{op:k===v?1:.4,s:k===v?1.08:1});S.attr("k"+k,{fill:k===v?"color-mix(in srgb,var(--a) 18%,#fff)":"color-mix(in srgb,#5B6472 10%,#fff)",stroke:k===v?"var(--a)":"#5B6472"});}
   return ["<b>Deep coma</b>: ไม่ตอบสนองต่อตัวกระตุ้นใด ๆ ไม่มี reflex","<b>Semicoma</b>: ตอบสนองด้วยการเคลื่อนไหวอย่างง่าย reflex มากน้อยต่างกัน",
    "<b>Stupor</b> (มึนงง): spontaneous movement เพิ่มขึ้น","<b>Somnolence</b> (ง่วง): ปลุกให้ตื่นง่าย กระตุ้นก็ตื่น หยุดกระตุ้นก็หลับ",
    "<b>Confusion</b>: ความคิดอ่านช้า ไม่เข้าใจ · ถ้ามี illusion, hallucination, delusion ด้วย = <b>delirium</b> · ⚠ <b>Sleep</b> เหมือน coma แต่ปลุกให้ตื่นได้"][v];}}},
epi:{t:"EEG ของชักแต่ละแบบ",h:244,
 e:[
  ["t","tl",14,78,"ซีกซ้าย",{s:13,a:"start",c:"gray"}],["t","tr",14,178,"ซีกขวา",{s:13,a:"start",c:"gray"}],
  ["p","nL",wave(104,24,7,70,424,"noise"),{c:"gray",sw:2}],["p","nR",wave(204,24,7,70,424,"noise"),{c:"gray",sw:2}],
  ["p","gL",wave(104,26,30,70,424,"noise"),{c:"red",sw:2,hid:1}],["p","gR",wave(204,26,30,70,424,"noise"),{c:"red",sw:2,hid:1}],
  ["p","aL",wave(104,10,20,70,424,"spk"),{c:"purple",sw:2,hid:1}],["p","aR",wave(204,10,20,70,424,"spk"),{c:"purple",sw:2,hid:1}],
  ["p","pL",wave(104,60,22,70,424,""),{c:"amber",sw:1.6,hid:1}],
  ["p","mL",wave(104,5,26,70,424,"tri"),{c:"teal",sw:2.4,hid:1}],
  ["t","nm",246,22,"ปกติ",{s:17,c:"a",w:800}]
 ],
 s:[
  {t:"ปกติ",c:"ตื่นปกติ คลื่นเล็ก ถี่ ไม่พร้อมกัน (desynchronized) · ชักเกิดเมื่อ excitability ของ neuron สูงเกิน threshold"},
  {t:"Grand mal (tonic-clonic)",c:"ชักทั้งตัว กัดลิ้น ปัสสาวะราด หลังชักง่วงซึม · EEG <b>high intensity synchronized ทั้งสองซีก</b> · trigger: alkalosis, hyperventilation, ไข้, แสง/เสียง",hide:["nL","nR"],show:["gL","gR"],txt:{nm:"Grand mal"},on:["gL","gR"]},
  {t:"Absence (petit mal)",c:"หมดสติชั่วครู่ กระพริบตา พบในเด็ก · EEG <b>spike and dome</b> · กลไก thalamocortical",hide:["gL","gR"],show:["aL","aR"],txt:{nm:"Absence"}},
  {t:"Partial (focal)",c:"เกิดเฉพาะที่ (scar, tumor) จึงเห็นคลื่นผิดปกติ<b>ซีกเดียว</b> · ชักแขนขาซีกตรงข้าม ยังมีสติ",hide:["aL","aR"],show:["pL","nR"],txt:{nm:"Partial"}},
  {t:"Psychomotor",c:"มาจาก <b>limbic / temporal lobe</b> · amnesia, rage, anxiety, พึมพำ · EEG ความถี่ต่ำ<b>รูปสามเหลี่ยม</b>",hide:["pL"],show:["mL"],txt:{nm:"Psychomotor"}}
 ]}
};})();
