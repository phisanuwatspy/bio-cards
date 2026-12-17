(function(){
const reach=(dmg)=>{let d="M40,190";const N=120;for(let k=1;k<=N;k++){const t=k/N,x=40+340*t,base=190-130*t;
  const osc=dmg*Math.sin(t*Math.PI*9)*Math.pow(t,3)*36,over=dmg*Math.sin(t*Math.PI)*Math.pow(t,2)*0;d+=` L${(x+over).toFixed(1)},${(base+osc).toFixed(1)}`;}
  if(dmg>0){d+=` L${380+dmg*26},${60-dmg*8} L${380-dmg*10},${60+dmg*6} L380,60`;}return d;};
(window.AND=window.AND||{}).c16={
path:{t:"คำสั่งเดินทางลงไปถึงกล้ามเนื้อ",h:262,
 e:[
  ["r","b1",14,14,412,32,{f:"color-mix(in srgb,#7A4FB0 8%,#fff)",rx:8}],["t","l1",420,30,"Motor cortex (4)",{s:13,a:"end",c:"purple"}],
  ["r","b2",14,64,412,30,{f:"color-mix(in srgb,#0F766E 8%,#fff)",rx:8}],["t","l2",420,79,"Internal capsule",{s:13,a:"end",c:"teal"}],
  ["r","b3",14,112,412,30,{f:"color-mix(in srgb,#2F62AE 8%,#fff)",rx:8}],["t","l3",420,127,"Midbrain · pons",{s:13,a:"end",c:"blue"}],
  ["r","b4",14,160,412,30,{f:"color-mix(in srgb,#A35A10 8%,#fff)",rx:8}],["t","l4",420,175,"Pyramid (medulla)",{s:13,a:"end",c:"amber"}],
  ["r","b5",14,208,412,46,{f:"color-mix(in srgb,#5B6472 8%,#fff)",rx:8}],["t","l5",20,244,"Spinal cord",{s:13,a:"start",c:"gray"}],
  ["p","mid","M235,8 L235,256",{c:"#9AA3AE",sw:1.4,d:1}],
  ["a","p1",[150,36],[150,78],{c:"red"}],["a","p2",[150,78],[150,126],{c:"red"}],["a","p3",[150,126],[150,170],{c:"red"}],
  ["a","x1",[150,172],[310,214],{c:"red",l:"80% ข้าม",lo:[-4,22]}],["a","x2",[310,214],[310,232],{c:"red",nh:1}],
  ["a","v1",[170,176],[170,228],{c:"red",d:1,l:"20%",lo:[-22,0]}],
  ["a","m1",[310,232],[414,232],{c:"green",l:"LMN",lo:[0,-2]}]
 ],
 s:[
  {t:"Motor cortex",c:"Area <b>4</b> (หดตัวโดยตรง) · <b>6</b> premotor · supplementary motor วางแผนท่าซับซ้อน",on:["b1"],go:["p1"]},
  {t:"Internal capsule",c:"เส้นใยมัดรวมผ่าน internal capsule (ระหว่าง caudate กับ lentiform) · เสียตรงนี้ = hemiplegia ซีกตรงข้าม",on:["b2"],go:["p2"]},
  {t:"Midbrain → pons → pyramid",c:"ผ่าน cerebral peduncle และ pons ลงไปเป็น <b>pyramid</b> ของ medulla · corticobulbar แยกไป CN 3–7, 12",on:["b3","b4"],go:["p3"]},
  {t:"Pyramidal decussation",c:"<b>~80% ข้ามฝั่ง</b>ที่ pyramid → lateral corticospinal · <b>20% ไม่ข้าม</b> → ventral corticospinal (bilateral movement)",go:["x1","x2"],flow:["v1"],on:["x1"]},
  {t:"Ventral horn → LMN → กล้ามเนื้อ",c:"Synapse กับ α motor neuron ใน ventral horn แล้วส่งไปกล้ามเนื้อ<b>ฝั่งตรงข้ามกับ cortex</b> · lesion ของ tract = spastic, hyperreflexia, Babinski",go:["m1"],on:["m1"]}
 ]},
post:{t:"ยืนตรงได้เพราะคันเร่ง เคลื่อนไหวได้เพราะเบรก",h:250,
 e:[
  ["b","vs",80,34,"Vestibular ·\ndeep cerebellar n.",{c:"teal",fs:13.5}],["b","ctx",340,34,"Cortex · red n.",{c:"purple",fs:14}],
  ["b","pr",80,130,"Pontine reticular",{c:"green",fs:14}],["b","mr",340,130,"Medullary reticular",{c:"red",fs:14}],
  ["b","ag",210,218,"Anti-gravity muscle",{c:"amber",fs:14}],
  ["a","a1","vs","pr",{c:"teal"}],["a","a2","ctx","mr",{c:"purple"}],
  ["a","g1","pr","ag",{c:"green",l:"+",lo:[-8,0]}],["a","g2","mr","ag",{c:"red",d:1,l:"−",lo:[8,0]}],
  ["t","st",210,86,"",{s:15,c:"a",w:800}]
 ],
 s:[
  {t:"คันเร่งเปิดตลอด",c:"<b>Pontine reticular</b> ได้สัญญาณจาก vestibular nuclei และ deep cerebellar nucleus จึง active ตลอด → กระตุ้น anti-G muscle ให้ยืนตรง",go:["a1","g1"],flow:["g1"],on:["pr","ag"],txt:{st:"ยืนตรง"}},
  {t:"สมองกดเบรกเมื่อจะขยับ",c:"คำสั่งจาก cortex (corticospinal/rubrospinal) กระตุ้น <b>medullary reticular</b> ให้ยับยั้ง anti-G muscle → คลายพอให้เคลื่อนไหวได้",go:["a2","g2"],flow:["g2"],op:{g1:.35},on:["mr"],txt:{st:"เคลื่อนไหวได้"}},
  {t:"ถ้าการยับยั้งลดลง",c:"ใน Parkinson การยับยั้ง reticular/vestibular ลดลง → axial muscle เกร็ง = <b>rigidity</b> · หน้าที่ของ pyramidal system: maintain muscle tone และ deep reflex ที่ low threshold",op:{g1:1,g2:.25,mr:.45},flow:["g1"],on:["ag"],txt:{st:"เกร็ง (rigidity)"}}
 ]},
bg:{t:"Basal ganglia: ไฟเขียว (direct) vs ไฟแดง (indirect)",h:262,
 e:[
  ["b","ctx",220,26,"Motor cortex",{c:"purple",fs:14}],["b","put",220,98,"Putamen",{c:"blue",fs:15}],["b","sn",376,98,"SNc (DA)",{c:"amber",fs:14}],
  ["b","gpe",330,170,"GPe",{c:"gray",fs:14}],["b","stn",330,234,"STN",{c:"teal",fs:14}],
  ["b","gpi",104,176,"GPi / SNr",{c:"red",fs:14}],["b","th",60,90,"Thalamus",{c:"green",fs:14}],
  ["a","c1","ctx","put",{c:"purple",l:"glu",lo:[24,12]}],
  ["a","d1","put","gpi",{c:"blue",d:1,l:"D1",lo:[-8,-4]}],
  ["a","i1","put","gpe",{c:"blue",d:1,l:"D2",lo:[10,-4]}],["a","i2","gpe","stn",{c:"gray",d:1}],["a","i3","stn","gpi",{c:"teal",l:"glu",lo:[0,-6]}],
  ["a","o1","gpi","th",{c:"red",d:1}],["a","o2","th","ctx",{c:"green",b:-30}],
  ["a","da","sn","put",{c:"amber"}],
  ["t","mv",220,150,"",{s:16,c:"a",w:800}]
 ],
 s:[
  {t:"Direct pathway (ไฟเขียว)",c:"Cortex → putamen (<b>D1</b>) หลั่ง GABA/substance P ยับยั้ง <b>GPi</b> → GPi ยับยั้ง thalamus น้อยลง → thalamus (VL/VA) กระตุ้น cortex → <b>movement ↑</b>",go:["c1","d1"],op:{o1:.25},flow:["o2"],on:["gpi"],txt:{mv:"movement ↑"}},
  {t:"Indirect pathway (ไฟแดง)",c:"Putamen (<b>D2</b>) ยับยั้ง GPe → ปล่อย <b>STN</b> → STN (glutamate) กระตุ้น GPi → GPi ยับยั้ง thalamus มากขึ้น → <b>movement ↓</b>",go:["c1","i1","i2","i3"],op:{o1:1,o2:.3},flow:["o1"],on:["stn","gpi"],txt:{mv:"movement ↓"}},
  {t:"Dopamine จาก SNc",c:"DA <b>กระตุ้น D1 (direct)</b> และ <b>ยับยั้ง D2 (indirect)</b> → รวมแล้วเปิดทางให้เคลื่อนไหว · DA ↓ (Parkinson) จึงเคลื่อนไหวน้อย",go:["da","d1"],op:{i1:.3,i2:.3,i3:.3,o1:.25,o2:1},flow:["o2"],on:["sn"],txt:{mv:"DA = go"}}
 ]},
dis:{t:"มินิเกม: สมดุล ACh–DA ใน basal ganglia",h:226,
 e:[
  ["p","tri","M220,178 L204,206 L236,206 Z",{f:"gray",c:0}],
  ["g","beam",[["r","bm",60,170,320,8,{f:"#5B6472",rx:4}],["b","ach",90,146,"ACh",{c:"teal",fs:16}],["b","dop",350,146,"DA",{c:"amber",fs:16}]]],
  ["t","st",220,36,"",{s:20,c:"a",w:800}],["t","sub",220,74,"",{s:14,w:700}]
 ],
 s:[],
 sl:{l:"ACh ←→ DA",min:-4,max:4,v:0,fmt:v=>v<0?"ACh > DA":v>0?"ACh < DA":"ACh = DA",
  f:(v,S)=>{const el=S.el("beam");el.style.transform=`rotate(${v*4}deg)`;el.style.transformOrigin="220px 174px";el.style.transformBox="view-box";
   S.set("st",{txt:v<0?"Hypokinesia":v>0?"Hyperkinesia":"Normal movement"});
   S.set("sub",{txt:v<-1?"Parkinson":v>1?"Huntington (chorea)":""});
   return v<0?"<b>ACh > DA</b> → hypokinesia · <b>Parkinson</b>: DA neuron ใน substantia nigra เสื่อม → rigidity, resting tremor, bradykinesia, postural instability, mask face, shuffling gait · ยา: L-dopa, anticholinergic, DA agonist":
    v>0?"<b>ACh < DA</b> → hyperkinesia · <b>Huntington</b>: GABAergic neuron ใน caudate/putamen เสื่อม (GABA ↓, ACh ↓) → chorea + dementia · autosomal dominant":
    "<b>ACh = DA</b> → การเคลื่อนไหวปกติ · ลองเลื่อนไปทางใดทางหนึ่ง";}}},
cb:{t:"Cerebellum: สั่งเริ่ม แล้วสั่งหยุดให้ทันเวลา",h:252,
 e:[
  ["b","mf",66,214,"Mossy fiber",{c:"blue",fs:14}],["b","dn",262,214,"Deep nucleus",{c:"green",fs:14}],
  ["b","gr",80,118,"Granular cell",{c:"teal",fs:14}],["b","pk",262,40,"Purkinje (GABA)",{c:"red",fs:14}],
  ["b","cf",380,128,"Climbing\nfiber",{c:"purple",fs:13.5,hid:1}],
  ["a","a1","mf","dn",{c:"blue",l:"turn-on",lo:[0,-2]}],["a","a2","mf","gr",{c:"blue"}],["a","a3","gr","pk",{c:"teal",l:"parallel fiber",lo:[-40,0]}],
  ["a","a4","pk","dn",{c:"red",d:1,l:"turn-off",lo:[34,0]}],["a","a5","cf","pk",{c:"purple",hid:1}],["a","out","dn",[430,214],{c:"green"}]
 ],
 s:[
  {t:"1 · Turn-on",c:"<b>Mossy fiber</b> นำคำสั่งเข้ามากระตุ้น <b>deep nucleus</b> ทันที → output เริ่มการเคลื่อนไหว",go:["a1","out"],on:["dn"]},
  {t:"2 · ทางอ้อมที่หน่วงเวลา",c:"Mossy fiber ส่งไป <b>granular cell</b> ด้วย → <b>parallel fiber</b> → Purkinje (มี lag time)",go:["a2","a3"],on:["gr","pk"]},
  {t:"3 · Turn-off ตรงเวลา",c:"<b>Purkinje (GABA)</b> ยับยั้ง deep nucleus → หยุดตรงเป้า ไม่ <b>overshoot</b> + reciprocal innervation ให้มัดตรงข้ามคลายเร็ว",go:["a4"],flow:["a4"],op:{out:.25},on:["pk"]},
  {t:"4 · Motor learning",c:"<b>Climbing fiber</b> (จาก inferior olive) ส่งสัญญาณเมื่อทำพลาด เหมือนครูฝึก ปรับ Purkinje จนจำจังหวะได้",show:["cf","a5"],go:["a5"],on:["cf"],op:{out:1}}
 ]},
cbd:{t:"มินิเกม: แตะจมูกตัวเอง (finger-to-nose)",h:226,
 e:[
  ["c","tg",380,60,14,{f:"color-mix(in srgb,#B42318 18%,#fff)",c:"red"}],["t","ttg",380,26,"เป้า",{s:13.5,c:"red",w:700}],
  ["c","st0",40,190,7,{f:"gray",nos:1}],["t","tst",40,214,"เริ่ม",{s:13,c:"gray"}],
  ["p","tr",reach(0),{c:"a",sw:3}],
  ["t","nm",210,210,"",{s:15,c:"a",w:800}]
 ],
 s:[],
 sl:{l:"ปกติ ←→ เสีย",min:0,max:5,v:0,
  f:(v,S)=>{S.attr("tr",{d:reach(v/5)});S.set("nm",{txt:v?"Intention tremor + dysmetria":"ปกติ"});
   return v===0?"Cerebellum เทียบคำสั่งกับการเคลื่อนไหวจริงตลอดทาง จึงหยุดตรงเป้า":
    "เข้าใกล้เป้าแล้ว<b>สั่น</b> (<b>intention tremor</b>) และ<b>เลยเป้า</b> (<b>dysmetria</b>, ขาด turn-off) · ร่วมกับ ataxia, dysdiadochokinesia · ⚠ ต่างจาก <b>resting tremor</b> ของ Parkinson ที่สั่นตอนพัก · cerebellum เสียไม่ทำให้อัมพาต";}}}
};})();
