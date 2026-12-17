(function(){
const spk=(y,n)=>{if(!n)return `M70,${y} L420,${y}`;let d=`M70,${y}`;const g=350/n;for(let k=0;k<n;k++){const x=70+g*k+g/2;d+=` L${x-3},${y} L${x},${y-16} L${x+3},${y+5} L${x+6},${y}`;}return d+` L420,${y}`;};
(window.AND=window.AND||{}).c11={
arc:{t:"สัญญาณวิ่งรอบ reflex arc",h:250,
 e:[
  ["p","cord","M30,128 a80,74 0 1,0 160,0 a80,74 0 1,0 -160,0",{f:"color-mix(in srgb,#2F62AE 6%,#fff)",c:"blue"}],
  ["p","gm","M78,80 C100,94 104,112 110,120 C116,112 120,94 142,80 C150,97 138,114 124,128 C138,141 150,158 146,176 C124,161 116,143 110,135 C104,143 96,161 74,176 C70,158 82,141 96,128 C82,114 70,97 78,80 Z",{f:"color-mix(in srgb,#5B6472 16%,#fff)",c:"gray",sw:1.5}],
  ["t","tc",110,226,"Spinal cord",{s:13.5,c:"blue"}],
  ["t","td",92,64,"dorsal",{s:12.5,c:"gray"}],["t","tv",92,196,"ventral",{s:12.5,c:"gray"}],
  ["c","drg",232,62,12,{c:"amber"}],["t","tdrg",232,36,"DRG",{s:13,c:"amber",w:700}],
  ["b","rc",376,62,"Receptor",{c:"teal"}],
  ["b","mu",370,192,"Effector",{c:"red"}],
  ["a","a1","rc","drg",{c:"teal",l:"afferent",lo:[6,-2]}],["a","a2","drg",[142,90],{c:"teal"}],
  ["c","in",118,128,7,{f:"purple",nos:1}],
  ["a","a3",[140,94],"in",{c:"purple"}],["a","a4","in",[140,164],{c:"purple"}],
  ["a","a5",[148,168],"mu",{c:"red",l:"efferent",lo:[0,26]}]
 ],
 s:[
  {t:"1 · Sensory receptor",c:"ตัวรับ เช่น <b>muscle spindle</b> หรือ nociceptor แปลงสิ่งเร้าเป็นสัญญาณประสาท",on:["rc"],pulse:["rc"]},
  {t:"2 · Afferent neuron",c:"Sensory neuron มี <b>cell body ใน dorsal root ganglion (DRG)</b> แล้วเข้าไขสันหลังทาง <b>dorsal root</b>",go:["a1","a2"],on:["drg","a1"]},
  {t:"3 · Integrating center",c:"ใน gray matter ของไขสันหลัง/brain stem มี synapse และ <b>interneuron</b> ประมวลผล ไม่ต้องรอสมองสั่ง",go:["a3","a4"],on:["in","gm"]},
  {t:"4 · Efferent neuron",c:"<b>α / γ motor neuron</b> มี cell body ใน <b>ventral horn</b> ออกทาง <b>ventral root</b>",go:["a5"],on:["a5"]},
  {t:"5 · Effector",c:"กล้ามเนื้อหดตัว = การตอบสนอง · ครบ 5 ส่วนจึงเกิด reflex ได้",sc:{mu:.9},on:["mu"],pulse:["mu"]}
 ]},
recp:{t:"Spindle วัดความยาว · GTO วัดแรงตึง",h:250,
 e:[
  ["g","mus",[["r","m0",40,60,280,64,{f:"color-mix(in srgb,#B42318 14%,#fff)",c:"red",rx:30}],["t","tm",64,92,"Extrafusal",{s:13,a:"start",c:"red"}]]],
  ["g","spn",[["r","sp0",170,82,120,20,{f:"color-mix(in srgb,#7A4FB0 22%,#fff)",c:"purple",rx:10}],["p","sp1","M206,92 c4,-8 8,8 12,0 c4,-8 8,8 12,0 c4,-8 8,8 12,0",{c:"purple",sw:2}]]],
  ["t","tsp",230,46,"Muscle spindle",{s:13.5,c:"purple",w:700}],
  ["r","tn",320,78,90,28,{f:"color-mix(in srgb,#A35A10 18%,#fff)",c:"amber",rx:8}],
  ["p","gto","M338,92 c5,-9 10,9 15,0 c5,-9 10,9 15,0 c5,-9 10,9 15,0",{c:"amber",sw:2.4}],
  ["t","tgto",365,46,"GTO",{s:13.5,c:"amber",w:700}],
  ["t","tla",30,176,"Ia",{s:15,a:"start",c:"purple",w:700}],["t","tlb",30,224,"Ib",{s:15,a:"start",c:"amber",w:700}],
  ["p","iaL",spk(178,3),{c:"purple"}],["p","iaH",spk(178,14),{c:"purple",hid:1}],["p","ia0",spk(178,0),{c:"purple",hid:1}],
  ["p","ibL",spk(226,2),{c:"amber"}],["p","ibH",spk(226,12),{c:"amber",hid:1}],
  ["t","st",220,140,"",{s:14,c:"a",w:700}]
 ],
 s:[
  {t:"พัก",c:"Spindle อยู่<b>ขนาน</b>กับ extrafusal fiber (ส่งทาง <b>Ia</b>) · GTO อยู่ที่เอ็น<b>ต่ออนุกรม</b> (ส่งทาง <b>Ib</b>) · ตอนพักส่งสัญญาณห่าง ๆ",txt:{st:"พัก"}},
  {t:"ยืดกล้ามเนื้อ",c:"Spindle ถูกยืด → <b>Ia ยิงถี่</b> → stretch reflex ให้มัดเดิมหด",txt:{st:"← ยืด →"},sc:{spn:1.12},hide:["iaL"],show:["iaH"],on:["spn","tla"]},
  {t:"กล้ามเนื้อหดตัวแรง",c:"แรงตึงที่เอ็นเพิ่ม → <b>GTO / Ib ยิงถี่</b> → inverse stretch reflex ให้มัดเดิม<b>คลาย</b> กันเอ็นฉีก",txt:{st:"→ หดแรง ←"},sc:{spn:1},hide:["iaH","ibL"],show:["iaL","ibH"],on:["gto","tlb"]},
  {t:"กระตุ้น γ อย่างเดียว",c:"Intrafusal ปลายทั้งสองหด ดึงส่วนกลางให้ตึง → <b>Ia เพิ่ม</b> ทั้งที่ความยาวกล้ามเนื้อไม่เปลี่ยน · GTO ไม่ถูกกระตุ้น",txt:{st:"γ only"},hide:["ibH","iaL"],show:["ibL","iaH"],on:["spn"]},
  {t:"กระตุ้น α อย่างเดียว",c:"Extrafusal หดสั้น spindle <b>หย่อน</b> → <b>Ia เงียบ</b> · จึงต้องมี <b>α–γ coactivation</b> ให้ spindle ตึงพอดีตลอด",txt:{st:"α only"},mv:{spn:[-14,0]},sc:{spn:.86},hide:["iaH"],show:["ia0"],on:["mus"]}
 ]},
str:{t:"Knee jerk + reciprocal innervation",h:262,
 e:[
  ["r","cz",12,14,196,234,{c:"gray",d:1,rx:14}],["t","tcz",110,34,"Spinal cord",{s:13.5,c:"gray"}],
  ["b","aq",110,84,"α-MN (quad)",{c:"green",fs:14}],
  ["b","ii",110,152,"Inhibitory IN",{c:"red",fs:14}],
  ["b","ah",110,218,"α-MN (hams)",{c:"gray",fs:14}],
  ["b","tap",354,30,"เคาะ tendon",{c:"amber",fs:14}],
  ["b","quad",354,110,"Quadriceps",{c:"green"}],
  ["b","ham",354,218,"Hamstrings",{c:"blue"}],
  ["a","a0","tap","quad",{c:"amber"}],
  ["a","a1","quad","aq",{c:"purple",b:-22,l:"Ia",lo:[0,-4]}],["a","a2","aq","quad",{c:"green",b:-22}],
  ["a","a3",[196,98],"ii",{c:"purple"}],["a","a4","ii","ah",{c:"red",d:1,l:"− glycine",lo:[44,10]}],
  ["a","a5","ah","ham",{c:"gray",d:1}],
  ["t","kick",354,160,"ขาเตะ ↗",{s:15,c:"green",w:700,hid:1}]
 ],
 s:[
  {t:"เคาะ patellar tendon",c:"Quadriceps ถูก<b>ยืดเร็ว</b>",go:["a0"],on:["tap"],pulse:["quad"]},
  {t:"Spindle → Ia",c:"Muscle spindle ส่งสัญญาณถี่ขึ้นทาง <b>Ia fiber</b> เข้า dorsal root",go:["a1"],on:["a1","quad"]},
  {t:"Synapse ตรงกับ α-MN",c:"Ia ต่อกับ α motoneuron ข้างเดียวกัน<b>โดยตรง</b> = <b>monosynaptic</b> reflex",on:["aq"],pulse:["aq"]},
  {t:"Quadriceps หดตัว",c:"ขาเตะ: dynamic stretch reflex (หดเร็วแรง) ตามด้วย static stretch reflex (เกร็งน้อย ๆ ต่ออีกพัก)",go:["a2"],show:["kick"],on:["quad"],sc:{quad:.92}},
  {t:"Reciprocal innervation",c:"แขนงไป inhibitory interneuron (สไลด์: <b>Renshaw cell</b> หลั่ง <b>glycine</b>) ยับยั้ง α-MN ของ <b>hamstrings</b> → มัดตรงข้ามคลาย เหมือนไม้กระดก",go:["a3","a4"],on:["ii","ah"],op:{ham:.45}}
 ]},
clin:{t:"Ankle clonus: reflex วนไม่หยุด",h:262,
 e:[
  ["b","n1",220,40,"Dorsiflexion",{c:"blue"}],["b","n2",352,132,"Spindle → Ia",{c:"purple"}],
  ["b","n3",220,222,"Gastrocnemius หด",{c:"red"}],["b","n4",84,132,"คลาย = ยืดใหม่",{c:"amber"}],
  ["a","a1","n1","n2",{c:"blue",b:-26}],["a","a2","n2","n3",{c:"purple",b:-26}],["a","a3","n3","n4",{c:"red",b:-26}],["a","a4","n4","n1",{c:"amber",b:-26}],
  ["t","tx",220,132,"UMN lesion\n= ไม่มีเบรก",{s:14,c:"red",w:700,hid:1}]
 ],
 s:[
  {t:"Dorsiflexion",c:"ผู้ตรวจกดปลายเท้าขึ้นเร็ว ๆ → <b>gastrocnemius ถูกยืด</b>",on:["n1"],go:["a1"]},
  {t:"Spindle ถูกกระตุ้น",c:"ส่งสัญญาณทาง <b>Ia</b> เข้าไขสันหลัง",on:["n2"],go:["a2"]},
  {t:"Gastrocnemius หดตัว",c:"เกิด <b>plantar flexion</b>",on:["n3"],go:["a3"]},
  {t:"Reflex หาย → คลาย",c:"พอกล้ามเนื้อคลาย ก็เหมือนถูกยืดใหม่ → วนกลับไปขั้นแรก",on:["n4"],go:["a4"]},
  {t:"Clonus = วงจรวนซ้ำ",c:"ใน <b>UMN lesion</b> สมองไม่ส่งสัญญาณยับยั้งลงมา reflex จึงแรงเกิน (hyperreflexia) และวนเป็นจังหวะ = <b>clonus</b>",show:["tx"],flow:["a1","a2","a3","a4"]}
 ]},
gto:{t:"เหยียบตะปู: withdrawal + crossed extensor",h:276,
 e:[
  ["b","cord",220,72,"Spinal cord\n(polysynaptic)",{c:"purple",fs:14}],
  ["b","brain",220,16,"สมอง",{c:"gray",fs:13,h:26}],
  ["b","fr",350,150,"Flexor ขาขวา",{c:"green",fs:14}],["b","er",350,206,"Extensor ขาขวา",{c:"gray",fs:14}],
  ["b","fl",90,150,"Flexor ขาซ้าย",{c:"gray",fs:14}],["b","el",90,206,"Extensor ขาซ้าย",{c:"blue",fs:14}],
  ["b","noc",220,256,"Nociceptor เท้าขวา",{c:"red",fs:14}],
  ["a","a0","noc","cord",{c:"red"}],
  ["a","af","cord","fr",{c:"green"}],["a","ae","cord","er",{c:"red",d:1,b:-14}],
  ["a","al","cord","el",{c:"blue",b:14}],["a","ag","cord","fl",{c:"red",d:1}],
  ["a","ab","cord","brain",{c:"gray"}]
 ],
 s:[
  {t:"Nociceptor ถูกกระตุ้น",c:"เหยียบตะปูที่เท้าขวา → pain receptor ส่งสัญญาณ",on:["noc"],pulse:["noc"]},
  {t:"Polysynaptic interneuron",c:"ผ่าน interneuron <b>หลายตัว</b> และมี <b>afterdischarge</b> ทำให้ reflex อยู่นานกว่าสิ่งเร้า",go:["a0"],on:["cord"]},
  {t:"ขาขวา: withdrawal",c:"<b>Flexor ขาขวาหด</b> ยกเท้าหนี (ipsilateral) และยับยั้ง extensor ขาขวา (reciprocal inhibition)",go:["af"],flow:["ae"],on:["fr"],op:{er:.45}},
  {t:"ขาซ้าย: crossed extensor",c:"สัญญาณข้ามไปอีกข้าง: <b>extensor ขาซ้ายหด</b> รับน้ำหนัก (contralateral) และ flexor ขาซ้ายถูกยับยั้ง",go:["al"],flow:["ag"],on:["el"],op:{fl:.45}},
  {t:"ขึ้นสมองทีหลัง",c:"สัญญาณขึ้นสมองจึงรู้สึกเจ็บ ร้อง และก้มลงมอง · reflex เกิดก่อนรู้ตัว",go:["ab"],on:["brain"]}
 ]},
exam:{t:"ตัดสาย UMN หรือ LMN ได้อาการต่างกัน",h:250,
 e:[
  ["b","ctx",96,30,"Motor cortex",{c:"purple"}],["b","vh",96,130,"Ventral horn",{c:"blue"}],["b","mus",96,230,"Muscle",{c:"red"}],
  ["a","umn","ctx","vh",{c:"purple",l:"UMN",lo:[-26,12]}],["a","lmn","vh","mus",{c:"blue",l:"LMN",lo:[-26,10]}],
  ["a","ia","mus","vh",{c:"teal",b:40,l:"Ia",lo:[16,0]}],
  ["t","x1",96,80,"✕",{s:26,c:"red",w:800,hid:1}],["t","x2",96,180,"✕",{s:26,c:"red",w:800,hid:1}],
  ["r","pn",222,50,206,150,{f:"color-mix(in srgb,var(--a) 6%,#fff)",c:"a",rx:14}],
  ["t","h0",325,76,"อาการ",{s:14,c:"a",w:700}],
  ["t","s1",236,110,"Tone ปกติ",{s:14.5,a:"start"}],["t","s2",236,142,"Reflex ปกติ",{s:14.5,a:"start"}],["t","s3",236,174,"ไม่มี sign",{s:14.5,a:"start"}]
 ],
 s:[
  {t:"ปกติ",c:"<b>UMN</b> = ผู้จัดการจากสมอง (คอยเบรก reflex) · <b>LMN</b> = เส้นประสาทจาก ventral horn ไปกล้ามเนื้อ",go:["umn","lmn"],txt:{h0:"ปกติ"}},
  {t:"UMN lesion",c:"Reflex arc ยังครบแต่<b>ไม่มีเบรกจากสมอง</b> → spasticity, hyperreflexia + clonus, <b>Babinski / Hoffmann</b> · เด็กที่มี UMN lesion = cerebral palsy",show:["x1"],op:{umn:.3},flow:["ia","lmn"],on:["vh"],txt:{h0:"UMN lesion",s1:"Spastic (hypertonia)",s2:"Hyperreflexia + clonus",s3:"Babinski, Hoffmann"}},
  {t:"LMN lesion",c:"สายจาก ventral horn ไปกล้ามเนื้อขาด → reflex arc ไม่ครบ → flaccid, hyporeflexia, <b>fasciculation</b> และ <b>atrophy ชัด</b> · CN I, II, VIII ไม่มี LMN",hide:["x1"],show:["x2"],op:{umn:1,lmn:.3,ia:.3},sc:{mus:.84},on:["mus"],txt:{h0:"LMN lesion",s1:"Flaccid (hypotonia)",s2:"Hyporeflexia",s3:"Fasciculation · atrophy"}}
 ]}
};})();
