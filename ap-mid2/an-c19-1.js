(function(){
const half=(cx,cy,r,side)=>side<0?`M${cx},${cy-r} A${r},${r} 0 0,0 ${cx},${cy+r} Z`:`M${cx},${cy-r} A${r},${r} 0 0,1 ${cx},${cy+r} Z`;
const rays=(fx)=>{let d="";[96,130,164].forEach(y=>{const ex=330,ey=130+(y-130)*(fx-ex)/(fx-140);d+=`M20,${y} L140,${y} L${fx},130 `;if(fx<ex)d+=`L${ex},${130+(130-y)*(ex-fx)/(fx-140)} `;});return d;};
(window.AND=window.AND||{}).c19={
eye:{t:"Aqueous humor ไหลอย่างไร · ทำไมเป็นต้อหิน",h:260,
 e:[
  ["p","glob","M120,40 C250,2 420,36 420,130 C420,224 250,258 120,220",{c:"#9AA3AE",sw:2}],
  ["p","cor","M120,40 Q62,130 120,220",{c:"blue",sw:4}],["t","tcor",56,130,"Cornea",{s:13,c:"blue",w:700}],
  ["r","irT",160,62,8,46,{f:"#7A5A3A",rx:3}],["r","irB",160,152,8,46,{f:"#7A5A3A",rx:3}],["t","tir",164,236,"Iris",{s:13,c:"#7A5A3A",w:700}],
  ["p","lens","M210,80 C240,80 240,180 210,180 C180,180 180,80 210,80 Z",{f:"color-mix(in srgb,#2F62AE 8%,#fff)",c:"blue",sw:1.6}],["t","tln",210,130,"Lens",{s:13,c:"blue"}],
  ["c","cbT",186,52,11,{f:"color-mix(in srgb,#B03A6A 30%,#fff)",c:"pink"}],["c","cbB",186,208,11,{f:"color-mix(in srgb,#B03A6A 30%,#fff)",c:"pink"}],
  ["t","tcb",262,228,"Ciliary body",{s:13,c:"pink",w:700}],
  ["c","sch",136,44,6,{f:"teal",nos:1}],["t","tsc",150,20,"Canal of Schlemm",{s:13,c:"teal",w:700}],
  ["a","f1",[188,196],[196,160],{c:"teal"}],["a","f2",[194,140],[150,128],{c:"teal"}],["a","f3",[142,118],[138,60],{c:"teal"}],
  ["b","on",372,130,"Optic nerve",{c:"gray",fs:13.5}],
  ["t","iop",300,70,"",{s:15,c:"red",w:800}]
 ],
 s:[
  {t:"สร้างที่ ciliary body",c:"<b>Ciliary process</b> สร้าง aqueous humor (กระตุ้นด้วย <b>β2</b>) ออกสู่ posterior chamber",go:["f1"],on:["cbB"],pulse:["cbB"]},
  {t:"ผ่าน pupil สู่ anterior chamber",c:"ไหลผ่านรูม่านตาไปยัง anterior chamber (ระหว่าง cornea กับ iris)",go:["f2"],on:["f2"]},
  {t:"ระบายออก",c:"<b>Trabecular meshwork</b> (filter) → <b>canal of Schlemm</b> → venous system · ciliary muscle หดทำให้ meshwork กว้างขึ้น",go:["f3"],on:["sch"],pulse:["sch"]},
  {t:"Glaucoma",c:"ระบายไม่ทัน → <b>ความดันตาสูง</b> กด optic nerve → เสียลานสายตา<b>ขอบนอกก่อน</b> · ยา: ลดการสร้าง aqueous (เช่น β-blocker) หรือเพิ่ม outflow",op:{f3:.25,sch:.3},flow:["f1","f2"],on:["on"],txt:{iop:"IOP ↑"}}
 ]},
ret:{t:"แสงทำให้ photoreceptor hyperpolarize",h:236,
 e:[
  ["b","rod",70,130,"Rod / cone",{c:"purple",fs:14}],["b","bip",200,130,"Bipolar",{c:"teal",fs:14}],["b","gan",316,130,"Ganglion",{c:"green",fs:14}],["b","on",404,206,"CN II",{c:"gray",fs:13.5}],
  ["a","l1",[70,24],[70,108],{c:"amber",hid:1,l:"แสง",lo:[24,0]}],
  ["a","s1","rod","bip",{c:"purple"}],["a","s2","bip","gan",{c:"teal"}],["a","s3","gan","on",{c:"green"}],
  ["a","na",[24,196],[60,150],{c:"blue",l:"Na⁺",lo:[-14,10]}],
  ["c","g1",128,112,5,{f:"amber",nos:1}],["c","g2",138,124,5,{f:"amber",nos:1}],["c","g3",126,140,5,{f:"amber",nos:1}],["t","tg",134,86,"glutamate",{s:12.5,c:"amber"}],
  ["t","vr",86,214,"มืด: depolarized",{s:13,c:"purple",w:700}],["t","vb",200,176,"",{s:13,c:"teal",w:700}],["t","vg",316,176,"",{s:13,c:"green",w:700}]
 ],
 s:[
  {t:"ในที่มืด",c:"Na⁺ channel ของ photoreceptor <b>เปิด</b> (dark current) → depolarized → หลั่ง <b>glutamate มาก</b>",flow:["na"],on:["rod"]},
  {t:"แสงกระตุ้น rhodopsin",c:"แสงตก outer segment → rhodopsin เปลี่ยนรูป",show:["l1"],go:["l1"],on:["rod"]},
  {t:"Na⁺ channel ปิด → hyperpolarize",c:"Photoreceptor <b>hyperpolarize</b> (ต่างจาก receptor อื่นที่ depolarize)",op:{na:.2},txt:{vr:"แสง: hyperpolarize"},on:["rod"]},
  {t:"Glutamate ลดลง",c:"หลั่ง glutamate <b>น้อยลง</b>",op:{g1:.15,g2:.15,g3:.15,na:.2}},
  {t:"Bipolar → ganglion → optic nerve",c:"<b>Bipolar</b> (1st order) depolarize แบบ graded → <b>ganglion</b> (2nd order) ยิง <b>action potential</b> → axon รวมเป็น optic nerve · rod ไวแสง (night) · cone ให้สีและความคมชัด (fovea)",go:["s1","s2","s3"],txt:{vb:"graded depol.",vg:"AP"},on:["gan"]}
 ]},
path:{t:"มินิเกม: ตัดตรงไหน ลานสายตาหายแบบไหน",h:300,
 e:[
  ["c","eL",130,36,22,{c:"blue",f:"color-mix(in srgb,#2F62AE 10%,#fff)"}],["c","eR",310,36,22,{c:"blue",f:"color-mix(in srgb,#2F62AE 10%,#fff)"}],
  ["t","teL",70,36,"ตาซ้าย",{s:13,c:"blue",w:700}],["t","teR",370,36,"ตาขวา",{s:13,c:"blue",w:700}],
  ["p","fLt","M118,56 L150,176",{c:"blue",sw:3}],["p","fLn","M142,56 L220,116 L290,176",{c:"red",sw:3}],
  ["p","fRt","M322,56 L290,176",{c:"blue",sw:3}],["p","fRn","M298,56 L220,116 L150,176",{c:"red",sw:3}],
  ["b","lgL",150,190,"LGB",{c:"gray",fs:13}],["b","lgR",290,190,"LGB",{c:"gray",fs:13}],
  ["t","tch",220,138,"chiasm",{s:12.5,c:"gray"}],
  ["r","x1",286,68,26,12,{f:"ink",rx:3,hid:1}],["r","x2",206,104,28,12,{f:"ink",rx:3,hid:1}],["r","x3",254,148,28,12,{f:"ink",rx:3,hid:1}],
  ["t","fv",220,226,"ลานสายตา (มองจากผู้ป่วย)",{s:12.5,c:"gray"}],
  ["c","vL",150,264,26,{f:"#fff",c:"blue"}],["c","vR",290,264,26,{f:"#fff",c:"blue"}],
  ["p","vLl",half(150,264,26,-1),{f:"#fff",c:0}],["p","vLr",half(150,264,26,1),{f:"#fff",c:0}],
  ["p","vRl",half(290,264,26,-1),{f:"#fff",c:0}],["p","vRr",half(290,264,26,1),{f:"#fff",c:0}],
  ["t","tvL",100,264,"ซ้าย",{s:12.5,c:"gray"}],["t","tvR",340,264,"ขวา",{s:12.5,c:"gray"}]
 ],
 s:[],
 sl:{l:"เลือกตำแหน่ง lesion",min:0,max:3,v:0,fmt:v=>["ไม่มี","Rt optic nerve","Optic chiasm","Rt optic tract"][v],
  f:(v,S)=>{["x1","x2","x3"].forEach((x,k)=>S.set(x,{hid:k+1!==v}));
   const off={vLl:0,vLr:0,vRl:0,vRr:0};if(v===1){off.vRl=1;off.vRr=1;}if(v===2){off.vLl=1;off.vRr=1;}if(v===3){off.vLl=1;off.vRl=1;}
   for(const k in off)S.attr(k,{fill:off[k]?"#24292F":"#fff"});
   const dim={fLt:0,fLn:0,fRt:0,fRn:0};if(v===1){dim.fRt=1;dim.fRn=1;}if(v===2){dim.fLn=1;dim.fRn=1;}if(v===3){dim.fRt=1;dim.fLn=1;}
   for(const k in dim)S.set(k,{op:dim[k]?.18:1});
   return ["Fiber จาก <b>nasal retina</b> (สีแดง) ข้ามที่ chiasm · fiber จาก <b>temporal retina</b> (สีน้ำเงิน) ไม่ข้าม · ลองเลื่อนเลือกจุดที่ถูกตัด",
    "<b>Rt optic nerve</b> ขาด → <b>ตาขวาบอด</b>ทั้งตา",
    "<b>Optic chiasm</b> ถูกกด (เช่น pituitary tumor) → fiber ที่ข้ามคือจาก nasal retina ซึ่งรับ <b>temporal field</b> → <b>bitemporal hemianopia</b>",
    "<b>Rt optic tract</b> → เสียลานสายตาซีกซ้ายของทั้งสองตา = <b>Lt homonymous hemianopia</b> · lesion หลัง chiasm = homonymous ฝั่งตรงข้าม"][v];}}},
refl:{t:"Light reflex · มินิเกมเปิดไฟ",h:246,
 e:[
  ["c","iL",120,52,32,{f:"#6E8FAF",nos:1}],["c","pL",120,52,14,{f:"ink",nos:1}],["c","iR",320,52,32,{f:"#6E8FAF",nos:1}],["c","pR",320,52,14,{f:"ink",nos:1}],
  ["t","tL",48,52,"ตาซ้าย",{s:13,c:"gray"}],["t","tR",388,70,"ตาขวา",{s:13,c:"gray"}],
  ["b","lt",410,22,"แสง",{c:"amber",fs:13,h:26}],["a","al","lt","iR",{c:"amber"}],
  ["b","pre",220,148,"Pretectal · SC",{c:"purple",fs:14}],["b","ew",220,214,"Edinger-Westphal",{c:"teal",fs:14}],
  ["a","a1","iR","pre",{c:"amber",l:"CN II",lo:[16,0]}],["a","a2","pre","ew",{c:"purple"}],
  ["a","a3","ew","iL",{c:"teal",b:-40,l:"CN III",lo:[-44,0]}],["a","a4","ew","iR",{c:"teal",b:40}]
 ],
 s:[
  {t:"แสงเข้าตาขวา",c:"Afferent ทาง <b>CN II</b>",go:["al","a1"],on:["iR"]},
  {t:"Pretectal / superior colliculus",c:"ส่งสัญญาณไป Edinger-Westphal <b>ทั้งสองข้าง</b>",go:["a2"],on:["pre"]},
  {t:"Edinger-Westphal → CN III",c:"Parasympathetic efferent ทาง <b>CN III</b> ไปทั้งสองตา",go:["a3","a4"],on:["ew"]},
  {t:"Direct + consensual",c:"Circular muscle (sphincter pupillae) หด → ม่านตาหดทั้งข้างที่ส่องไฟ (<b>direct</b>) และอีกข้าง (<b>consensual</b>) · ⚠ CN III ถูกกด: early sign = รูม่านตา<b>ข้างเดียวกันขยาย</b>",on:["pL","pR"],pulse:["pL","pR"]}
 ],
 sl:{l:"ความสว่าง",min:0,max:10,v:3,fmt:v=>v<3?"มืด":v>7?"สว่างจ้า":"ปกติ",
  f:(v,S)=>{const r=22-1.6*v;S.attr("pL",{r});S.attr("pR",{r});
   return v<3?"ที่มืด: sympathetic (radial m., α1) เด่น → <b>mydriasis</b> รับแสงมากขึ้น":v>7?"แสงจ้า: light reflex → <b>miosis</b> ทั้งสองตา (direct + consensual)":"ปรับรูม่านตาอัตโนมัติเหมือนรูรับแสงของกล้อง";}}},
dz:{t:"มินิเกม: ภาพตกตรงไหน",h:232,
 e:[
  ["p","glob","M140,60 C190,30 330,40 330,130 C330,220 190,230 140,200",{c:"#9AA3AE",sw:2}],
  ["p","lens","M140,74 C158,74 158,186 140,186 C122,186 122,74 140,74 Z",{f:"color-mix(in srgb,#2F62AE 10%,#fff)",c:"blue",sw:1.6}],
  ["p","ret","M330,60 L330,200",{c:"red",sw:4}],["t","tret",372,214,"Retina",{s:13,c:"red",w:700}],
  ["p","ry",rays(330),{c:"amber",sw:2}],["c","fp",330,130,6,{f:"amber",nos:1}],
  ["t","nm",220,20,"",{s:17,c:"a",w:800}]
 ],
 s:[],
 sl:{l:"สายตาสั้น ←→ สายตายาว",min:-2,max:2,v:0,fmt:v=>["Myopia","Myopia","ปกติ","Hyperopia","Hyperopia"][v+2],
  f:(v,S)=>{const fx=330+v*34;S.attr("ry",{d:rays(fx)});S.attr("fp",{cx:fx});S.set("nm",{txt:v<0?"Myopia (สายตาสั้น)":v>0?"Hyperopia (สายตายาว)":"ภาพตกบน retina พอดี"});
   return v<0?"Cornea/lens <b>โค้งมาก</b> หรือ<b>กระบอกตายาว</b> → ภาพตก<b>ก่อน retina</b> มองไกลไม่ชัด (ข้อมูลเสริม: แก้ด้วยเลนส์เว้า)":
    v>0?"Cornea/lens <b>โค้งน้อย</b> หรือ<b>กระบอกตาสั้น</b> → ภาพตก<b>หลัง retina</b> มองใกล้ไม่ชัด (ข้อมูลเสริม: แก้ด้วยเลนส์นูน)":
    "ภาพตกบน retina พอดี · <b>Presbyopia</b> = lens เสื่อม ยืดหยุ่นน้อยลง มองใกล้ไม่ชัด · <b>Astigmatism</b> = cornea โค้งไม่สม่ำเสมอ ภาพตกหลายจุด";}}}
};})();
