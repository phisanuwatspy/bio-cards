(window.AND=window.AND||{}).c18={
olf:{t:"กลิ่น 1 โมเลกุล เดินทางเข้าสมอง",h:256,
 e:[
  ["t","tair",20,22,"อากาศในจมูก",{s:13,a:"start",c:"gray"}],
  ["r","muc",14,46,412,26,{f:"color-mix(in srgb,#A35A10 14%,#fff)",rx:8}],["t","tmu",420,59,"Mucus",{s:13,a:"end",c:"amber",w:700}],
  ["c","od",70,24,8,{f:"pink",nos:1}],
  ["b","rn",132,108,"Olfactory neuron",{c:"blue",fs:14}],
  ["b","g",300,108,"Golf → AC",{c:"purple",fs:14,hid:1}],["b","cp",300,152,"cAMP ↑ → Na⁺/Ca²⁺ เข้า",{c:"purple",fs:13.5,hid:1}],
  ["a","k1","rn","g",{c:"purple",hid:1}],["a","k2","g","cp",{c:"purple",hid:1}],
  ["p","crib","M14,180 L426,180",{c:"#9AA3AE",sw:2,d:1}],["t","tcr",20,172,"cribriform plate",{s:12,a:"start",c:"gray"}],
  ["b","mi",132,226,"Mitral cell",{c:"teal",fs:14}],["b","lim",330,226,"Uncus · entorhinal",{c:"red",fs:14}],
  ["a","a1","rn","mi",{c:"blue",l:"CN I",lo:[26,4]}],["a","a2","mi","lim",{c:"teal",l:"tract",lo:[0,-4]}]
 ],
 s:[
  {t:"ละลายใน mucus",c:"โมเลกุลกลิ่นต้องละลายใน <b>mucus</b> ที่สร้างจาก <b>Bowman's gland</b> ก่อน",mv:{od:[0,36]},on:["muc"]},
  {t:"จับ receptor",c:"จับ receptor บน cilia ของ <b>olfactory neuron</b> (bipolar neuron = 1st order)",mv:{od:[50,62]},on:["rn"]},
  {t:"Golf → adenylyl cyclase → cAMP",c:"Receptor เป็น GPCR ใช้ <b>Golf</b> กระตุ้น adenylyl cyclase → <b>cAMP ↑</b>",show:["g","k1"],go:["k1"],on:["g"]},
  {t:"Depolarization",c:"cAMP เปิด channel → <b>Na⁺/Ca²⁺ influx</b> → depolarization → AP",show:["cp","k2"],go:["k2"],on:["cp"]},
  {t:"ลอดผ่าน cribriform plate",c:"Axon (CN I) ผ่าน <b>cribriform plate ของ ethmoid</b> ไป synapse กับ <b>mitral cell</b> ใน glomerulus · plate แตกจากอุบัติเหตุ = <b>anosmia</b>",go:["a1"],on:["mi","crib"]},
  {t:"เข้า limbic โดยไม่ผ่าน thalamus",c:"Olfactory tract → <b>uncus, entorhinal, limen insulae</b> → hippocampal formation · เกิด visceral response เช่นน้ำลายไหล · กลิ่นจึงปลุกความทรงจำได้แรง",go:["a2"],on:["lim"]}
 ]},
gus:{t:"5 รส 5 กลไก แต่จบที่เดียวกัน",h:262,
 e:[
  ["r","cell",104,40,232,150,{f:"color-mix(in srgb,#2E7D4F 8%,#fff)",c:"green",rx:26}],["t","tcell",340,30,"Taste cell",{s:13,a:"end",c:"green",w:700}],
  ["b","inp",56,24,"Sweet",{c:"pink",fs:15}],
  ["t","m1",220,78,"",{s:14.5,w:700,c:"purple"}],["t","m2",220,108,"",{s:14.5,w:700,c:"purple"}],["t","m3",220,138,"",{s:14,c:"gray"}],
  ["b","ca",220,172,"Ca²⁺ ↑ → depolarize",{c:"amber",fs:14}],
  ["a","ain","inp",[150,60],{c:"pink"}],
  ["b","nv",120,234,"CN VII · IX · X",{c:"blue",fs:14}],["b","ins",340,234,"NTS → VPM → insula",{c:"red",fs:13.5}],
  ["a","o1","ca","nv",{c:"amber"}],["a","o2","nv","ins",{c:"blue"}]
 ],
 s:[
  {t:"Sweet",c:"<b>Gustducin (Gs)</b> → adenylyl cyclase → <b>cAMP ↑</b> → ปิด K⁺ channel → Ca²⁺ influx",go:["ain"],on:["inp"],txt:{inp:"Sweet",m1:"Gustducin (Gs) → AC",m2:"cAMP ↑ → ปิด K⁺",m3:"Ca²⁺ influx"}},
  {t:"Salty และ Sour",c:"ใช้ <b>Na⁺ selective channel</b> (ตามสไลด์) → depolarization → Ca²⁺ influx",go:["ain"],txt:{inp:"Salty · Sour",m1:"Na⁺ selective channel",m2:"Na⁺ เข้า",m3:"Ca²⁺ influx"}},
  {t:"Bitter",c:"<b>Gαq → PLC → IP₃ ↑</b> ปล่อย Ca²⁺ จาก ER และ block K⁺ channel",go:["ain"],txt:{inp:"Bitter",m1:"Gαq → PLC → IP₃ ↑",m2:"Ca²⁺ จาก ER",m3:"+ block K⁺"}},
  {t:"Umami",c:"<b>mGluR4</b> และ ionotropic glutamate receptor → Na⁺ influx",go:["ain"],txt:{inp:"Umami",m1:"mGluR4 +",m2:"ionotropic Glu-R",m3:"Na⁺ influx"}},
  {t:"เส้นทางขึ้นสมอง",c:"Taste cell (modified epithelial cell สร้างใหม่ได้) → <b>CN VII, IX, X</b> → nucleus tractus solitarius → <b>VPM</b> ของ thalamus → <b>insula</b> (gustatory cortex)",go:["o1","o2"],on:["ca","nv","ins"],txt:{inp:"ทุกรส",m1:"",m2:"",m3:""}}
 ]}
};
