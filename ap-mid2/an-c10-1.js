(window.AND=window.AND||{}).c10={
cyc:{t:"NT 1 ตัว ตั้งแต่เกิดจนหมดฤทธิ์",h:250,
 e:[
  ["p","pre","M110,18 L110,102 Q110,130 140,130 L300,130 Q330,130 330,102 L330,18",{f:"color-mix(in srgb,#2F62AE 8%,#fff)",c:"blue"}],
  ["t","tpre",220,32,"Presynaptic terminal",{s:14,c:"blue"}],
  ["p","post","M60,178 L380,178 L380,242 L60,242 Z",{f:"color-mix(in srgb,#2E7D4F 8%,#fff)",c:"green"}],
  ["t","tpost",220,222,"Postsynaptic",{s:14,c:"green"}],
  ["t","tcl",420,154,"cleft",{s:13,a:"end",c:"gray"}],
  ["b","enz",160,62,"Enzyme",{fs:13,c:"amber",h:26}],
  ["c","ves",250,84,20,{c:"purple",f:"color-mix(in srgb,#7A4FB0 10%,#fff)"}],
  ["t","tves",276,70,"vesicle",{s:12.5,a:"start",c:"purple"}],
  ["b","cach",300,130,"Ca²⁺",{fs:12,c:"amber",h:24,w:46,sh:"rect"}],
  ["b","ap",56,62,"AP",{c:"red",fs:14,hid:1}],
  ["a","aap","ap",[108,62],{c:"red",hid:1}],
  ["c","ca1",318,160,5,{f:"amber",nos:1,hid:1}],["c","ca2",334,168,5,{f:"amber",nos:1,hid:1}],
  ["r","r1",168,174,24,10,{f:"green",rx:3}],["r","r2",248,174,24,10,{f:"green",rx:3}],
  ["r","tr",136,126,20,10,{f:"blue",rx:3}],
  ["c","n1",148,92,6,{f:"pink",nos:1,hid:1}],["c","n2",164,96,6,{f:"pink",nos:1,hid:1}],["c","n3",180,92,6,{f:"pink",nos:1,hid:1}],
  ["t","l1",128,154,"reuptake",{s:12.5,a:"end",c:"blue",hid:1}],
  ["t","l2",222,163,"enzyme",{s:12.5,c:"amber",hid:1}],
  ["t","l3",398,118,"diffusion",{s:12.5,c:"gray",hid:1}]
 ],
 s:[
  {t:"1 · Synthesis",c:"NT เล็กสร้างด้วย <b>enzyme ใน cytoplasm</b> ของ presynaptic terminal · ถ้าเป็น peptide จะสร้างที่ ribosome/RER แล้วขนมาตาม axon",show:["n1","n2","n3"],on:["enz"],pulse:["enz"]},
  {t:"2 · Storage",c:"<b>Transport protein</b> ปั๊ม NT เข้าไปเก็บใน <b>synaptic vesicle</b>",mv:{n1:[94,-12],n2:[94,-16],n3:[70,2]},on:["ves"]},
  {t:"3 · AP มาถึง → Ca²⁺ เข้า",c:"AP ทำให้ <b>voltage-gated Ca²⁺ channel</b> เปิด · Ca²⁺ ไหลเข้า terminal",show:["ap","aap","ca1","ca2"],go:["aap"],mv:{ca1:[-20,-48],ca2:[-28,-62]},on:["cach"]},
  {t:"4 · Vesicle เคลื่อนไปชิด membrane",c:"Ca²⁺ กระตุ้นให้ vesicle ไปเกาะ membrane ผ่าน <b>SNAP/SNARE</b> (ใช้พลังงาน)",hide:["ca1","ca2"],mv:{ves:[0,26],n1:[94,14],n2:[94,10],n3:[70,28]},on:["ves"]},
  {t:"5 · Release (exocytosis)",c:"Vesicle หลอมกับ membrane แล้วปล่อย NT ออกสู่ <b>synaptic cleft</b>",hide:["ves","tves"],mv:{n1:[52,60],n2:[72,60],n3:[90,58]}},
  {t:"6 · Action",c:"NT จับ <b>receptor</b> บน postsynaptic · <b>ionotropic</b> = เปิด channel ทันที · <b>metabotropic</b> = ส่งต่อผ่าน cAMP, IP₃, DAG",mv:{n1:[32,74],n3:[80,74]},on:["r1","r2","post"],pulse:["r1","r2"]},
  {t:"7 · Termination 3 ทาง",c:"<b>Reuptake</b> กลับเข้า presynaptic · <b>enzyme</b> ย่อยทิ้ง · <b>diffusion</b> ลอยออกไป<br>⚠ Autoreceptor บน presynaptic (α2, D2/D3, H3) ช่วยเบรกการหลั่ง",mv:{n1:[-2,24],n3:[200,70]},op:{n2:0,n3:.4},show:["l1","l2","l3"],on:["tr"]}
 ]},
ach:{t:"ACh: สร้าง → จับ N/M → AChE ย่อย",h:250,
 e:[
  ["p","pre","M20,20 L180,20 Q200,20 200,40 L200,210 Q200,230 180,230 L20,230 Z",{f:"color-mix(in srgb,#2F62AE 8%,#fff)",c:"blue"}],
  ["t","tpre",100,36,"Presynaptic",{s:14,c:"blue"}],
  ["p","post","M240,20 L420,20 L420,230 L240,230 Z",{f:"color-mix(in srgb,#2E7D4F 8%,#fff)",c:"green"}],
  ["t","tpost",340,36,"Postsynaptic",{s:14,c:"green"}],
  ["b","acoa",82,84,"Acetyl-CoA",{fs:13,c:"teal",h:28}],
  ["b","chat",96,146,"ChAT",{fs:13,c:"amber",h:28}],
  ["a","a1","acoa","chat",{c:"teal"}],
  ["r","tr",194,192,12,16,{f:"blue",rx:3}],
  ["c","ch",222,200,7,{f:"amber",nos:1}],
  ["t","tch",100,206,"choline",{s:12.5,c:"amber",hid:1}],
  ["c","ach",160,112,8,{f:"pink",nos:1,hid:1}],["c","ach2",160,136,8,{f:"pink",nos:1,hid:1}],
  ["r","rN",236,70,16,26,{f:"green",rx:3}],["t","tN",262,83,"Nicotinic",{s:13.5,a:"start",c:"green"}],
  ["r","rM",236,150,16,26,{f:"green",rx:3}],["t","tM",262,163,"Muscarinic",{s:13.5,a:"start",c:"green"}],
  ["a","aNa",[256,98],[300,128],{c:"blue",hid:1,l:"Na⁺",lo:[-22,16]}],
  ["b","gp",350,204,"G protein",{fs:12.5,c:"purple",h:26,hid:1}],
  ["a","aG",[256,174],"gp",{c:"purple",hid:1}],
  ["b","ache",360,124,"AChE",{fs:13,c:"red",h:26,hid:1}]
 ],
 s:[
  {t:"1 · Choline uptake",c:"Choline ถูกดูดกลับเข้า presynaptic ด้วย <b>active transport</b> (ขั้นนี้ถูก hemicholinium block)",mv:{ch:[-72,0]},show:["tch"],on:["tr"],pulse:["tr"]},
  {t:"2 · Choline + acetyl-CoA → ACh",c:"เอนไซม์ <b>choline acetyltransferase (ChAT)</b> รวม 2 ตัวนี้เป็น ACh",hide:["ch","tch"],show:["ach","ach2"],go:["a1"],on:["chat","acoa"]},
  {t:"3 · Release",c:"Ca²⁺ เข้า → exocytosis ปล่อย ACh สู่ cleft",mv:{ach:[60,-12],ach2:[60,4]}},
  {t:"4 · จับ receptor 2 แบบ",c:"<b>Nicotinic</b> = ionotropic เปิดให้ Na⁺ เข้าทันที (NMJ, ganglia) · <b>Muscarinic</b> = metabotropic ผ่าน G protein (smooth/cardiac muscle, ต่อม)",mv:{ach:[72,-29],ach2:[72,27]},show:["aNa","gp","aG"],flow:["aNa"],go:["aG"],on:["rN","rM"]},
  {t:"5 · AChE ย่อย",c:"<b>AChE</b> (true cholinesterase บน postsynaptic) ย่อย ACh → choline + acetate · choline กลับไปเริ่มขั้นที่ 1 ใหม่",show:["ache","ch"],hide:["aNa"],mv:{ch:[0,0],ach:[60,12],ach2:[60,-12]},op:{ach:0,ach2:0},on:["ache"],pulse:["ache"]}
 ]},
cat:{t:"สายการผลิต catecholamine",h:282,
 e:[
  ["b","tyr",96,28,"Tyrosine",{c:"gray"}],["b","dopa",96,84,"DOPA",{c:"amber"}],["b","da",96,140,"Dopamine",{c:"teal"}],
  ["b","ne",96,196,"Norepinephrine",{c:"blue"}],["b","ep",96,252,"Epinephrine",{c:"red"}],
  ["a","a1","tyr","dopa",{c:"gray"}],["a","a2","dopa","da",{c:"gray"}],["a","a3","da","ne",{c:"gray"}],["a","a4","ne","ep",{c:"gray"}],
  ["t","e1",186,56,"Tyrosine hydroxylase ★",{s:13.5,a:"start",c:"amber"}],["t","e2",186,112,"DOPA decarboxylase",{s:13.5,a:"start",c:"teal"}],
  ["t","e3",186,168,"DBH · ใน vesicle",{s:13.5,a:"start",c:"blue"}],["t","e4",186,224,"PNMT · adrenal medulla",{s:13.5,a:"start",c:"red"}],
  ["b","rup",334,84,"Reuptake (หลัก)",{fs:13.5,c:"green",hid:1}],["b","mc",334,150,"MAO · COMT",{fs:13.5,c:"purple",hid:1}],["b","vma",334,216,"VMA → urine",{fs:13.5,c:"amber",hid:1}],
  ["a","a5","mc","vma",{c:"purple",hid:1}]
 ],
 s:[
  {t:"Tyrosine → DOPA",c:"<b>Tyrosine hydroxylase</b> คือขั้น <b>rate-limiting</b> ของทั้งสาย (ทำใน cytoplasm)",go:["a1"],on:["tyr","dopa","a1","e1"]},
  {t:"DOPA → Dopamine",c:"<b>DOPA decarboxylase</b> ได้ dopamine (เซลล์ dopaminergic หยุดที่นี่)",go:["a2"],on:["da","a2","e2"]},
  {t:"Dopamine → NE",c:"<b>DBH</b> อยู่ <b>ใน vesicle</b> จึงได้ norepinephrine ในถุง",go:["a3"],on:["ne","a3","e3"]},
  {t:"NE → Epinephrine",c:"<b>PNMT</b> พบที่ <b>adrenal medulla</b> → ได้ epinephrine · NE ชอบ α มากกว่า β, E ชอบ β มากกว่า α",go:["a4"],on:["ep","a4","e4"]},
  {t:"หมดฤทธิ์อย่างไร",c:"<b>Reuptake สำคัญที่สุด</b> · MAO (presynaptic) และ COMT (postsynaptic) รองลงมา · metabolite หลักใน urine = <b>VMA</b>",hide:["e1","e2","e3","e4"],show:["rup","mc","vma","a5"],go:["a5"],on:["rup","ne"]}
 ]},
oth:{t:"NMDA receptor เปิดได้ต้องมี 2 เงื่อนไข",h:236,
 e:[
  ["c","lg1",22,20,7,{f:"green",nos:1}],["t","lt1",34,20,"Glutamate",{s:13,a:"start"}],
  ["c","lg2",132,20,7,{f:"purple",nos:1}],["t","lt2",144,20,"Glycine",{s:13,a:"start"}],
  ["c","lg3",228,20,7,{f:"blue",nos:1}],["t","lt3",240,20,"Na⁺",{s:13,a:"start"}],
  ["c","lg4",290,20,7,{f:"amber",nos:1}],["t","lt4",302,20,"Ca²⁺",{s:13,a:"start"}],
  ["r","mem",14,120,412,34,{f:"color-mix(in srgb,#A35A10 14%,#fff)",rx:4}],
  ["t","tout",424,64,"นอกเซลล์",{s:12.5,a:"end",c:"gray"}],["t","tin",424,206,"ในเซลล์",{s:12.5,a:"end",c:"gray"}],
  ["g","amL",[["r","amL0",68,108,14,58,{f:"#5B7AA6",rx:4}]]],["g","amR",[["r","amR0",102,108,14,58,{f:"#5B7AA6",rx:4}]]],
  ["t","tam",92,80,"AMPA",{s:14,c:"blue",w:700}],
  ["r","nmL",188,108,16,58,{f:"#2E7D4F",rx:4}],["r","nmR",236,108,16,58,{f:"#2E7D4F",rx:4}],
  ["t","tnm",220,80,"NMDA",{s:14,c:"green",w:700}],
  ["c","mg",220,137,18,{f:"red",nos:1,l:"Mg²⁺",fs:10}],
  ["c","g1",150,50,7,{f:"green",nos:1,hid:1}],["c","g2",132,50,7,{f:"green",nos:1,hid:1}],["c","gy",300,50,7,{f:"purple",nos:1,hid:1}],
  ["a","aNa",[92,70],[92,192],{c:"blue",hid:1}],
  ["t","tdep",150,192,"depolarize",{s:13,c:"blue",hid:1}],
  ["a","aN2",[214,66],[214,196],{c:"blue",hid:1}],["a","aC2",[228,66],[228,196],{c:"amber",hid:1}]
 ],
 s:[
  {t:"Resting: Mg²⁺ อุดอยู่",c:"ที่ resting membrane potential ช่องของ NMDA ถูก <b>Mg²⁺ block</b> ไว้ ต่อให้ glutamate มาจับก็ยังไม่มีไอออนผ่าน",on:["mg"],pulse:["mg"]},
  {t:"Glutamate (+ glycine) มาจับ",c:"Glutamate จับทั้ง AMPA และ NMDA · <b>glycine</b> จับ NMDA ช่วยเสริมฤทธิ์ · แต่ NMDA ยังเปิดไม่ได้",show:["g1","g2","gy"],mv:{g1:[48,54],g2:[-56,54],gy:[-58,54]},on:["nmL","nmR"]},
  {t:"AMPA เปิดก่อน → depolarize",c:"<b>AMPA</b> ให้ Na⁺ เข้า → membrane <b>depolarize</b> (เงื่อนไขข้อแรก)",mv:{amL:[-7,0],amR:[7,0]},show:["aNa","tdep"],flow:["aNa"],on:["tam"]},
  {t:"Mg²⁺ หลุดออก",c:"เมื่อ membrane depolarize แล้ว Mg²⁺ ถูกผลักออกจากช่อง",mv:{mg:[0,-78]},op:{mg:0},pulse:["nmL","nmR"]},
  {t:"NMDA เปิด: Na⁺ + Ca²⁺ เข้า",c:"Ca²⁺ ที่เข้าไปคือกุญแจของ <b>LTP</b> (ความจำ บท 13) · glutamate มากเกินใน stroke → ทำลายเซลล์บริเวณ <b>penumbra</b> · ketamine จับ NMDA",show:["aN2","aC2"],flow:["aN2","aC2","aNa"],on:["nmL","nmR"]}
 ]},
ans:{t:"2 neuron ของ ANS: วาง ganglion ต่างกัน",h:272,
 e:[
  ["t","ls",12,20,"Sympathetic",{s:14,a:"start",c:"red",w:700}],
  ["b","c1",48,56,"T1–L3",{c:"red",fs:14}],["c","g1",176,56,13,{c:"red",l:"G",fs:12}],,["b","o1",392,56,"Effector",{c:"gray",fs:14}],
  ["a","s1","c1","g1",{c:"red",l:"ACh→N2",fs:12}],["a","s2","g1","o1",{c:"red",l:"NE → α/β",fs:12.5}],
  ["t","lp",12,98,"Parasympathetic",{s:14,a:"start",c:"green",w:700}],
  ["b","c2",56,154,"Brain stem\nS2–S4",{c:"green",fs:13}],["c","g2",285,154,13,{c:"green",l:"G",fs:12}],["b","o2",392,154,"Effector",{c:"gray",fs:14}],
  ["a","p1","c2","g2",{c:"green",l:"ACh → N2",fs:12.5}],["a","p2","g2","o2",{c:"green",l:"ACh→M",fs:12,lo:[-2,-14]}],
  ["t","la",12,200,"ข้อยกเว้น: adrenal medulla",{s:14,a:"start",c:"amber",w:700,hid:1}],
  ["b","c3",56,240,"Pre (sym)",{c:"red",fs:13,hid:1}],["b","am",226,240,"Adrenal medulla",{c:"amber",fs:13,hid:1}],["b","bl",386,240,"Blood",{c:"gray",fs:13,hid:1}],
  ["a","a3","c3","am",{c:"red",hid:1}],["a","a4","am","bl",{c:"amber",l:"E 80%",fs:12,hid:1}]
 ],
 s:[
  {t:"Sympathetic · pre สั้น",c:"Cell body อยู่ <b>lateral horn T1–L3</b> · pre fiber <b>สั้น</b> myelinated (white rami) ไปถึง ganglion ที่อยู่<b>ใกล้ไขสันหลัง</b> (paravertebral/prevertebral) · หลั่ง <b>ACh → N2</b>",go:["s1"],on:["c1","g1","s1"]},
  {t:"Sympathetic · post ยาว",c:"Post fiber <b>ยาว</b> unmyelinated (gray rami) ไปถึงอวัยวะ · หลั่ง <b>NE → α/β</b> · ⚠ ต่อมเหงื่อใช้ <b>ACh</b> (cholinergic sympathetic)",go:["s2"],on:["s2","o1"]},
  {t:"Parasympathetic · pre ยาว",c:"Cell body ใน <b>brain stem (CN III, VII, IX, X)</b> และ <b>S2–S4</b> · pre fiber <b>ยาว</b> ไปถึง terminal ganglion ที่<b>ติด/อยู่บนอวัยวะ</b> · หลั่ง ACh → N2",go:["p1"],on:["c2","g2","p1"]},
  {t:"Parasympathetic · post สั้น",c:"Post fiber <b>สั้น</b> · หลั่ง <b>ACh → muscarinic</b>",go:["p2"],on:["p2","o2"]},
  {t:"Adrenal medulla รับ pre โดยตรง",c:"ไม่มี post neuron: pre (ACh → N2) ไปกระตุ้น chromaffin cell ให้หลั่ง <b>E 80%</b> เข้ากระแสเลือด",show:["la","c3","am","bl","a3","a4"],go:["a3","a4"],on:["am"]}
 ]},
eff:{t:"มินิเกม: เลื่อนจาก rest & digest ไป fight or flight",h:196,
 e:[
  ["c","iris",66,82,36,{f:"#5E86A8",nos:1}],["c","pup",66,82,14,{f:"#1F2328",nos:1}],["t","te",66,138,"Pupil",{s:14,w:700}],
  ["p","hrt","M176,104 C146,84 144,58 162,54 C171,52 176,60 176,64 C176,60 181,52 190,54 C208,58 206,84 176,104 Z",{f:"red",c:0}],["t","th",176,138,"Heart",{s:14,w:700}],
  ["r","br",252,72,64,20,{f:"color-mix(in srgb,#0F766E 18%,#fff)",c:"teal",rx:10}],["t","tb",284,138,"Bronchi",{s:14,w:700}],
  ["p","gut","M352,82 q10,-12 20,0 t20,0 t20,0 t20,0",{c:"amber",sw:4}],["t","tg",392,138,"GI motility",{s:14,w:700}],
  ["t","v1",66,168,"",{s:13.5,c:"a",w:700}],["t","v2",176,168,"",{s:13.5,c:"a",w:700}],["t","v3",284,168,"",{s:13.5,c:"a",w:700}],["t","v4",392,168,"",{s:13.5,c:"a",w:700}]
 ],
 s:[],
 sl:{l:"Para ←→ Sym",min:0,max:100,v:50,fmt:v=>v<40?"Parasympathetic เด่น":v>60?"Sympathetic เด่น":"สมดุล",
  f:(v,S)=>{const p=v/100;S.attr("pup",{r:7+19*p});
   const h=8+26*p;S.attr("br",{y:82-h/2,height:h});const a=16*(1-p)+2;S.attr("gut",{d:`M352,82 q10,-${a} 20,0 t20,0 t20,0 t20,0`});
   const hg=S.el("hrt");hg.style.animation=`anmBeat ${(1.4-0.9*p).toFixed(2)}s ease-in-out infinite`;
   const lo=p<.4,hi=p>.6;
   S.set("v1",{txt:lo?"miosis":hi?"mydriasis":"ปกติ"});S.set("v2",{txt:lo?"HR ↓ (M2)":hi?"HR ↑ (β1)":"ปกติ"});
   S.set("v3",{txt:lo?"หด":hi?"ขยาย (β2)":"ปกติ"});S.set("v4",{txt:lo?"เพิ่ม (M3)":hi?"ลดลง":"ปกติ"});
   return lo?"<b>Parasympathetic เด่น (rest & digest)</b>: circular muscle ม่านตาหด → <b>miosis</b> · HR ลด (M2) · หลอดลมหด · GI peristalsis และน้ำย่อยเพิ่ม (M3)":
     hi?"<b>Sympathetic เด่น (fight or flight)</b>: radial muscle หด → <b>mydriasis</b> · หัวใจเต้นเร็วและแรง (β1) · หลอดลมขยาย (β2) · glycogenolysis ↑ blood sugar":
     "อวัยวะส่วนใหญ่รับทั้ง 2 ระบบ ผลจึงเป็นการชิงกันระหว่าง sym กับ para · <b>เลื่อนไปซ้ายหรือขวา</b>ดูว่าอวัยวะเปลี่ยนอย่างไร";}}}
};
