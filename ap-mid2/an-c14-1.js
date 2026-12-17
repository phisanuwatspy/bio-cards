(window.AND=window.AND||{}).c14={
anat:{t:"วน Papez circuit",h:258,
 e:[
  ["b","ctx",220,30,"Association cortex",{c:"gray",fs:14}],
  ["b","hip",86,112,"Hippocampus",{c:"blue",fs:14}],["b","mb",110,224,"Mammillary body",{c:"teal",fs:14}],
  ["b","at",340,224,"Ant. thalamus",{c:"amber",fs:14}],["b","cg",352,112,"Cingulate gyrus",{c:"purple",fs:14}],
  ["b","am",220,166,"Amygdala\n→ expression",{c:"red",fs:13.5,hid:1}],
  ["a","a0","ctx","hip",{c:"gray"}],["a","a1","hip","mb",{c:"blue",l:"fornix",lo:[-34,0]}],["a","a2","mb","at",{c:"teal",l:"MTT",lo:[0,-2]}],
  ["a","a3","at","cg",{c:"amber"}],["a","a4","cg","hip",{c:"purple",b:30,d:1}],["a","a5","cg","am",{c:"red",hid:1}]
 ],
 s:[
  {t:"Cognition",c:"<b>Association cortex</b> รับรู้เหตุการณ์ แล้วส่งเข้า hippocampus",go:["a0"],on:["ctx","hip"]},
  {t:"Hippocampus → fornix",c:"<b>Fornix</b> อ้อมใต้ septum pellucidum ไปที่ <b>mammillary body</b> (hypothalamus)",go:["a1"],on:["a1","mb"]},
  {t:"Mammillothalamic tract",c:"จาก mammillary body ไป <b>anterior nucleus ของ thalamus</b>",go:["a2"],on:["a2","at"]},
  {t:"Thalamus → cingulate",c:"ส่งต่อไป <b>cingulate gyrus</b> = ส่วนของ affection (ความรู้สึก)",go:["a3"],on:["cg"]},
  {t:"Expression และวนกลับ",c:"Cingulate/amygdala ทำให้เกิด <b>expression</b> และส่งวนกลับ hippocampus · ลำดับจำง่าย: cognition → affection → expression",show:["am","a5"],go:["a5"],flow:["a0","a1","a2","a3","a4"],on:["am"]}
 ]},
hypo:{t:"มินิเกม: thermostat ใน hypothalamus",h:250,
 e:[
  ["r","tube",58,26,24,180,{f:"#fff",c:"gray",rx:12}],["c","bulb",70,222,20,{f:"red",nos:1}],
  ["r","hg",62,140,16,80,{f:"red",rx:8}],
  ["p","spl","M40,136 L104,136",{c:"a",sw:2.4,d:1}],["t","tsp",110,136,"set point 37°C",{s:13.5,a:"start",c:"a",w:700}],
  ["b","pre",320,58,"Preoptic area",{c:"blue",fs:14}],["t","pr2",320,94,"เหงื่อ · vasodilation",{s:13.5,c:"blue"}],
  ["b","pos",320,168,"Posterior hypo.",{c:"red",fs:14}],["t","po2",320,204,"Shivering · vasoconstriction",{s:13.5,c:"red"}],
  ["t","tmp",130,186,"",{s:20,c:"ink",w:800,a:"start"}]
 ],
 s:[],
 sl:{l:"อุณหภูมิร่างกาย",min:350,max:400,st:1,v:370,u:" °C",fmt:v=>(v/10).toFixed(1),
  f:(v,S)=>{const T=v/10,y=206-(T-35)*14*2.5;S.attr("hg",{y:y,height:226-y});S.set("tmp",{txt:T.toFixed(1)+"°"});
   const hot=T>37.2,cold=T<36.8;S.set("pre",{op:hot?1:.35,s:hot?1.08:1});S.set("pr2",{op:hot?1:.35});S.set("pos",{op:cold?1:.35,s:cold?1.08:1});S.set("po2",{op:cold?1:.35});
   return hot?"<b>ร้อนกว่า set point</b> → <b>preoptic area</b> (heat-losing / antirise center) ทำงาน: เหงื่อออก หลอดเลือดผิวหนังขยาย":
     cold?"<b>เย็นกว่า set point</b> → <b>posterior hypothalamus</b> (heat-promoting / antidrop center): shivering, vasoconstriction · ⚠ ตอนเป็นไข้ IL-1/TNF → <b>PGE2</b> ดัน set point ขึ้น ร่างกาย 37° จึงรู้สึกหนาวและสั่น":
     "อยู่ที่ set point · ลองเลื่อนให้ร้อนหรือเย็นกว่านี้";}}},
rwd:{t:"มินิเกม: กระตุ้น lateral hypothalamus แรงแค่ไหน",h:236,
 e:[
  ["b","el",70,40,"Electrode",{c:"gray",fs:14}],["b","lh",70,124,"Lateral\nhypothalamus",{c:"amber",fs:14}],["a","ae","el","lh",{c:"gray"}],
  ["b","rw",320,60,"Reward",{c:"green",fs:17}],["b","pn",320,172,"Punishment / Rage",{c:"red",fs:15}],
  ["a","ar","lh","rw",{c:"green"}],["a","ap","lh","pn",{c:"red"}],
  ["t","sg",320,214,"",{s:13.5,c:"red",w:700}],["t","sr",320,100,"",{s:13.5,c:"green",w:700}]
 ],
 s:[],
 sl:{l:"ความแรงของการกระตุ้น",min:0,max:10,v:0,fmt:v=>v===0?"ไม่กระตุ้น":v<6?"อ่อน":"แรง",
  f:(v,S)=>{const r=v>0&&v<6,p=v>=6;S.set("rw",{op:r?1:.35,s:r?1.1:1});S.set("ar",{op:r?1:.25});S.set("pn",{op:p?1:.35,s:p?1.06:1});S.set("ap",{op:p?1:.25});
   S.set("sr",{txt:r?"พอใจ อยากกระตุ้นซ้ำ":""});S.set("sg",{txt:p?"ขนตั้ง ตาเบิก hiss · growl":""});
   return v===0?"เลื่อนเพื่อกระตุ้น lateral hypothalamus":r?"กระตุ้น<b>อ่อน = reward</b>: สัตว์กดคันโยกซ้ำเพื่อให้ถูกกระตุ้นอีก":
    "กระตุ้น<b>แรง = rage</b>: defense posture กางเล็บ หางตั้ง ขนตั้ง ม่านตาขยาย · ตัวยับยั้ง = <b>VMN</b> และ cingulate/subcallosal gyrus · punishment ยับยั้ง reward ได้";}}},
str:{t:"ทีมงานใน limbic: ใครทำอะไร เสียแล้วเป็นอะไร",h:262,
 e:[
  ["b","h",88,34,"Hippocampus",{c:"blue",fs:14}],["b","a",88,84,"Amygdala",{c:"red",fs:14}],["b","n",88,134,"N. accumbens",{c:"amber",fs:14}],
  ["b","s",88,184,"Septal area",{c:"green",fs:14}],["b","o",88,234,"Orbitofrontal",{c:"purple",fs:14}],
  ["r","pn",190,28,240,212,{f:"color-mix(in srgb,var(--a) 6%,#fff)",c:"a",rx:14}],
  ["t","l0",206,58,"หน้าที่",{s:13,a:"start",c:"gray"}],["t","r1",206,86,"",{s:14.5,a:"start",w:700}],
  ["t","l1",206,138,"ถ้าเสีย / ผิดปกติ",{s:13,a:"start",c:"gray"}],["t","r2",206,166,"",{s:14.5,a:"start",w:700,c:"red"}],["t","r3",206,196,"",{s:14,a:"start",c:"red"}]
 ],
 s:[
  {t:"Hippocampus = บรรณารักษ์",c:"Memory consolidation และพฤติกรรมที่เหมาะสม · depression ทำให้ atrophy · temporal lobe epilepsy → ความจำเสื่อม หลอน déjà vu",on:["h"],txt:{r1:"Memory consolidation",r2:"Depression → atrophy",r3:"TLE: déjà vu, หลอน"}},
  {t:"Amygdala = ยามเฝ้าภัย",c:"Fear, anxiety, aggression (punishment) · กระตุ้นแล้วเหมือนกระตุ้น hypothalamus · เสียสองข้าง = <b>Klüver-Bucy</b>: ไม่กลัว เอาของเข้าปาก sexual drive สูง",on:["a"],txt:{r1:"Fear · anxiety",r2:"Klüver-Bucy",r3:"ไม่กลัว · เอาของเข้าปาก"}},
  {t:"Nucleus accumbens = แผนกของรางวัล",c:"Motivation, pleasure, reward learning ผ่าน <b>DA + opioid</b> (mesolimbic จาก VTA)",on:["n"],txt:{r1:"Motivation · reward",r2:"Addiction",r3:"DA + opioid"}},
  {t:"Septal area",c:"เป็น reward center · ทำลายแล้วเกิด <b>septal rage</b>",on:["s"],txt:{r1:"Reward center",r2:"Septal rage",r3:""}},
  {t:"Orbitofrontal cortex",c:"ยับยั้ง aggression · กรณี <b>Phineas Gage</b>: intellectual และ perceptual deficits",on:["o"],txt:{r1:"ยับยั้ง aggression",r2:"Phineas Gage",r3:""}}
 ]},
emo:{t:"อารมณ์ 3 ขั้น และ NT ที่คุม mood",h:250,
 e:[
  ["b","cg",66,50,"Cognition\ncortex",{c:"gray",fs:14}],["b","af",220,50,"Affection\nlimbic",{c:"purple",fs:14}],["b","ex",372,50,"Expression\nhypothal.",{c:"red",fs:14}],
  ["a","a1","cg","af",{c:"gray"}],["a","a2","af","ex",{c:"purple"}],
  ["t","body",372,112,"HR ↑ · เหงื่อ · สีหน้า",{s:13,c:"red",hid:1}],
  ["b","ne",74,214,"LC → NE",{c:"blue",fs:14,hid:1}],["b","da",220,214,"VTA → DA",{c:"amber",fs:14,hid:1}],["b","ht",366,214,"Raphe → 5-HT",{c:"pink",fs:14,hid:1}],
  ["a","n1","ne","af",{c:"blue",hid:1}],["a","n2","da","af",{c:"amber",hid:1}],["a","n3","ht","af",{c:"pink",hid:1}],
  ["t","dx",220,150,"",{s:17,c:"a",w:800}]
 ],
 s:[
  {t:"1 · Cognition",c:"Cortex รับรู้และตีความเหตุการณ์ (เหมือนอ่านบทละคร)",on:["cg"],go:["a1"]},
  {t:"2 · Affection",c:"Limbic system ทำให้<b>รู้สึก</b> เช่น กลัว เศร้า วิตกกังวล",on:["af"],go:["a2"]},
  {t:"3 · Expression",c:"Hypothalamus สั่ง ANS และร่างกายให้<b>แสดงออก</b>",show:["body"],on:["ex"]},
  {t:"NT 3 ตัวที่คุม mood",c:"<b>NE</b> จาก locus coeruleus · <b>DA</b> จาก VTA (mesolimbic) · <b>5-HT</b> จาก raphe nuclei",show:["ne","da","ht","n1","n2","n3"],flow:["n1","n2","n3"]},
  {t:"NE ↓ และ 5-HT ↓",c:"→ <b>depression</b> (5-HT ต่ำยังทำให้ insomnia) · Ecstasy ทำให้หลั่ง 5-HT ออกมาก แล้วขาด 5-HT",op:{n1:.2,n3:.2,ne:.45,ht:.45},flow:["n2"],txt:{dx:"Depression"}},
  {t:"DA ↑ ใน limbic",c:"→ <b>schizophrenia</b>",op:{n1:1,n3:1,ne:1,ht:1},sc:{da:1.1},flow:["n2","n1","n3"],on:["da"],txt:{dx:"Schizophrenia"}}
 ]}
};
