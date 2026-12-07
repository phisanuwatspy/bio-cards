/* ∞ It all connected — A&P 01–09 (facts from each chapter's own slides; links: tN = Tutor บทย่อย N+1) */
window.CXD={
c01:{
 title:"cell อยู่รอดได้เพราะร่างกายคุม internal environment ด้วย feedback",
 map:[
  [["Anatomy = โครงสร้าง","t0"],["Physiology = หน้าที่","t0"],["Chemical → Organism","t1"]],
  [["TBW 60%","t2"],["ICF 40% · ECF 20%","t2"],["Plasma โดนก่อน","t2"]],
  [["Sensor → Control center → Effector","t4"],["Negative feedback","t5"],["Positive feedback","t6"]]
 ],
 steps:[
  {f:"Physiology ศึกษา<b>หน้าที่</b>ของ cell เนื้อเยื่อ อวัยวะ และระบบ · ร่างกายจัดเป็น 6 ระดับ Chemical → Cellular → Tissue → Organ → System → Organism",go:[["t0","Anatomy vs Physiology"],["t1","Organization"]],src:"สไลด์ 4–11",why:"ทุกระบบทำงานเพื่อให้ cell อยู่รอด"},
  {f:"cell อยู่ในน้ำ: <b>TBW = 60%</b> ของ body weight · ICF 40% · ECF 20% (IF 15% + plasma 5%) · แต่ละช่องแยกด้วย semi-permeable membrane",go:[["t2","Body water compartments"]],src:"สไลด์ 12–15",why:"สิ่งแวดล้อมภายนอกกระทบ plasma ก่อน"},
  {f:"Plasma ⇔ ECF ⇔ ICF · ร่างกายจึงต้องคุมตัวแปรใน plasma เช่น BP · volume · osmolarity · pH · O₂ · CO₂ · K⁺ · Na⁺ · Ca²⁺ (Claude Bernard: รักษา internal environment ของ cell)",go:[["t2","Body water compartments"]],src:"สไลด์ 12–15",why:"การคุมตัวแปรให้อยู่ใน physiological range คือ homeostasis"},
  {f:"<b>Homeostasis</b> = คุม physiological variables ให้อยู่ใน range (steady state) · คุมไม่ได้ → เกิดโรคหรือตาย · ใช้ Nervous system (เร็ว) และ Endocrine system (ช้าแต่นาน)",go:[["t3","Homeostasis"]],src:"สไลด์ 16–20",why:"ต้องมีวงจรที่วัดและสั่งแก้"},
  {f:"Feedback loop: <b>sensor</b> วัดตัวแปร → afferent → <b>control center</b> เทียบกับ set point ได้ error signal → efferent → <b>effector</b> ทำให้ตัวแปรเปลี่ยน",go:[["t4","Feedback loop"]],src:"สไลด์ 21–25",why:"ทิศที่ effector ปรับ แบ่งเป็น 2 แบบ"},
  {f:"<b>Negative feedback</b> ปรับไปทิศตรงข้าม ใช้มากที่สุด · อากาศหนาว → body temp ↓ → vasoconstriction ของ skin blood vessel · curling up · shivering → temp กลับ 37 °C",go:[["t5","Negative feedback"]],src:"สไลด์ 24–27",why:"บางเหตุการณ์ต้องเร่งให้จบ ไม่ใช่ให้กลับที่เดิม"},
  {f:"<b>Positive feedback</b> เปลี่ยนไปทางเดิมมากขึ้นจนเหตุการณ์จบ · blood clot (platelet ปล่อย Thromboxane A₂ ดึง platelet เพิ่ม) · childbirth (stretch → oxytocin → contraction ↑)",go:[["t6","Positive feedback"]],src:"สไลด์ 28–31"}
 ],
 aha:"ทุกระบบในร่างกายมีงานเดียวกัน คือรักษาน้ำและสารรอบ cell ให้คงที่ · <b>negative feedback</b> ดึงกลับสู่ set point ส่วน <b>positive feedback</b> เร่งจนเหตุการณ์จบ"
},
c02:{
 title:"cell membrane คุมสิ่งที่เข้าออก · organelles แบ่งงานกันสร้าง ขนส่ง และใช้พลังงาน",
 map:[
  [["Phospholipid bilayer","t1"],["Membrane proteins 6 หน้าที่","t2"],["Fluid mosaic","t1"]],
  [["Nucleus · DNA","t3"],["Ribosome · rough ER","t3"],["Golgi","t4"],["Lysosome · secretion","t4"]],
  [["Mitochondria · ATP","t4"],["Cytoskeleton","t5"],["Kinesin / Dynein","t5"]]
 ],
 steps:[
  {f:"cell = cell membrane + nucleus + cytoplasm (cytosol + organelles) · organelle มีทั้งแบบ<b>มีเยื่อหุ้ม</b> (mitochondria, ER, Golgi, lysosome, peroxisome) และ<b>ไม่มี</b> (ribosome, cytoskeleton)",go:[["t0","Composition of the cell"]],src:"สไลด์ 37–39",why:"ด่านแรกคือ membrane"},
  {f:"Cell membrane หนา 75 nm เป็น <b>phospholipid bilayer</b> (75%) + cholesterol (20%) ทำให้แข็งขึ้น + glycolipid (5%) ใช้จดจำ cell · fluid mosaic: lipid และ protein ไหลได้",go:[["t1","Cell membrane & lipids"]],src:"สไลด์ 40–48",why:"lipid กั้นสารส่วนใหญ่ จึงต้องมี protein ทำงานแทน"},
  {f:"Membrane proteins ทำ 6 หน้าที่: <b>channel · transporter · receptor</b> · cell identity marker · cell adhesion · membrane enzyme",go:[["t2","Membrane proteins"]],src:"สไลด์ 46–55",why:"protein เหล่านี้ต้องถูกสร้างจากคำสั่งใน DNA"},
  {f:"<b>Nucleus</b> เก็บ chromatin (DNA + histone) ทำ transcription · nucleolus สร้าง rRNA ไปประกอบเป็น ribosome · outer nuclear membrane ต่อกับ rough ER",go:[["t3","Nucleus & Ribosome"]],src:"สไลด์ 56–64",why:"ribosome จึงไปสร้าง protein ต่อ"},
  {f:"protein ที่จะส่งออกหรือฝังเยื่อหุ้ม สร้างบน <b>rough ER</b> (signal sequence + SRP นำ ribosome ไป ER) · smooth ER สร้าง lipid",go:[["t3","Nucleus & Ribosome"],["t4","Membranous organelles"]],src:"สไลด์ 56–71",why:"protein ที่ได้ต้องถูกแต่งและส่งต่อ"},
  {f:"<b>Golgi</b> รับจาก ER ด้าน cis → modify · package · distribute ออกด้าน trans · สร้าง lysosome (pH 5.0 ย่อยสิ่งแปลกปลอม) · หลั่งแบบ constitutive หรือ regulated",go:[["t4","Membranous organelles"]],src:"สไลด์ 59–71",why:"งานทั้งหมดนี้ใช้ ATP"},
  {f:"<b>Mitochondria</b> (double membrane · cristae) สร้าง ATP · cell ที่ใช้ ATP มากมี mitochondria มาก",go:[["t4","Membranous organelles"]],src:"สไลด์ 59–71",why:"ของต้องถูกขนไปถูกที่ใน cell"},
  {f:"<b>Cytoskeleton</b> คงรูปร่างและเป็นราง · microtubule (α/β-tubulin) ให้ <b>kinesin</b> ขน (−) → (+) และ <b>dynein</b> ขน (+) → (−) · actin ค้ำ microvilli และช่วยเคลื่อนที่",go:[["t5","Cytoskeleton"]],src:"สไลด์ 72–84"}
 ],
 aha:"cell ทำงานเหมือนโรงงาน: <b>DNA</b> สั่ง → <b>ribosome/rough ER</b> สร้าง protein → <b>Golgi</b> แต่งและส่ง → <b>membrane protein</b> คุมการเข้าออก · <b>mitochondria</b> จ่าย ATP · <b>cytoskeleton</b> เป็นรางขนของ"
},
c03:{
 title:"สารผ่าน membrane ได้อย่างไร ขึ้นกับว่าสารเป็นแบบไหน และมี protein ช่วยหรือไม่",
 map:[
  [["Selective permeability","t0"],["Simple diffusion · Fick","t1"],["Osmosis · tonicity","t2"]],
  [["Channel / Transporter","t3"],["Primary active · Na⁺/K⁺ pump","t4"],["Secondary active · SGLT1","t4"]],
  [["Km · Vmax · inhibitor","t6"],["GLUT 1–5","t7"],["Transepithelial · vesicle","t5"]]
 ],
 steps:[
  {f:"Membrane เป็น <b>selective permeability</b> → เกิด electrochemical gradient · gas และโมเลกุลเล็กไม่มีประจุผ่านได้ · glucose · ion · amino acid ผ่านเองไม่ได้",go:[["t0","Selective permeability"]],src:"สไลด์ 88–93",why:"สารที่ผ่านได้เองใช้ simple diffusion"},
  {f:"<b>Simple diffusion</b>: ละลายใน lipid · เข้มข้นมาก → น้อย · Fick: J = −DA·ΔC/ΔX → แปรผันตรงกับ A และ ΔC · แปรผกผันกับความหนา membrane",go:[["t1","Simple diffusion & Fick"]],src:"สไลด์ 94–98",why:"น้ำเองก็แพร่ตาม gradient ของมัน"},
  {f:"<b>Osmosis</b> น้ำไปทาง osmolarity สูง · tonicity นับเฉพาะ solute ที่ผ่านไม่ได้ · hypertonic → cell เหี่ยว · hypotonic → บวมจนแตก · plasma ≈ 300 mOsm/L",go:[["t2","Osmosis & tonicity"]],src:"สไลด์ 99–103",why:"สารที่ผ่านเองไม่ได้ ต้องใช้ protein"},
  {f:"Facilitated transport: <b>channel</b> (เปิดเป็นช่องให้ ion) และ <b>transporter</b> (จับสารแล้วเปลี่ยน conformation) · มี specificity · saturation · competition",go:[["t3","Channels & transporters"]],src:"สไลด์ 104–113",why:"ถ้าต้องขนสวน gradient ต้องใช้พลังงาน"},
  {f:"<b>Primary active</b>: Na⁺/K⁺ ATPase ใช้ ATP ขน 3 Na⁺ ออก 2 K⁺ เข้า → Na⁺ ใน cell ต่ำ",go:[["t4","Active transport"]],src:"สไลด์ 114–119",why:"gradient ของ Na⁺ นี้ใช้ขนสารอื่นต่อได้"},
  {f:"<b>Secondary active</b>: ใช้ gradient ของ Na⁺ ลากสารอื่น เช่น glucose เข้า cell ลำไส้ทาง SGLT1 → Na⁺ ถูก pump ออกด้าน basolateral → glucose ออกสู่เลือดแบบ facilitated",go:[["t4","Active transport"],["t5","Transepithelial"]],src:"สไลด์ 114–126",why:"ความเร็วของ transporter วัดได้ด้วย Km และ Vmax"},
  {f:"<b>Km</b> = substrate ที่ให้ ½ Vmax (Km ต่ำ = affinity สูง) · <b>Vmax</b> ขึ้นกับจำนวน transporter · competitive: Km ↑ Vmax เท่าเดิม · non-competitive: Km เท่าเดิม Vmax ↓",go:[["t6","Kinetics"]],src:"สไลด์ 128–142",why:"แต่ละเนื้อเยื่อจึงเลือก transporter ที่ Km เหมาะกับงาน"},
  {f:"<b>GLUT</b>: GLUT1 ทั่วไป/BBB · GLUT2 β cell & liver (high Km) · GLUT3 neuron (low Km) · GLUT4 muscle/adipose (insulin) · GLUT5 fructose",go:[["t7","GLUT"]],src:"สไลด์ 143"}
 ],
 aha:"ดูสารก่อน: <b>เล็ก ไม่มีประจุ ละลาย lipid</b> → แพร่เอง · <b>ion/โมเลกุลใหญ่</b> → ต้องใช้ channel หรือ transporter · <b>สวน gradient</b> → ใช้ ATP (primary) หรือยืมแรงจาก Na⁺ (secondary)"
},
c04:{
 title:"ligand นอก cell เปลี่ยนเป็นการทำงานใน cell ได้ผ่าน receptor 4 แบบ",
 map:[
  [["Ligand · agonist/antagonist","t0"],["Receptor 4 แบบ","t1"]],
  [["Ion channel (เร็วสุด)","t2"],["GPCR · 7 TM","t3"],["Gs → cAMP → PKA","t4"],["Gq → IP₃ · DAG · Ca²⁺","t5"]],
  [["RTK → Ras → MAPK","t6"],["JAK-STAT · guanylyl cyclase","t6"],["Nuclear receptor → gene","t7"]]
 ],
 steps:[
  {f:"Ligand (hormone · NT · drug) จับ receptor จำเพาะ → intracellular signaling → biological action · <b>agonist</b> จับแล้วเกิดผล · <b>antagonist</b> จับแต่ไม่เกิดผล",go:[["t0","Cell communication & ligands"]],src:"สไลด์ 145–148",why:"ผลจะเร็วหรือช้าขึ้นกับชนิด receptor"},
  {f:"Receptor 4 แบบ: ion channel · GPCR · enzyme-linked อยู่บน membrane · <b>nuclear receptor</b> อยู่ใน cell (ligand ต้องละลาย lipid) · short onset vs long onset (gene transcription)",go:[["t1","Receptor types"]],src:"สไลด์ 149–153",why:"แบบที่เร็วที่สุดคือเปิด channel ทันที"},
  {f:"<b>Ligand-gated ion channel</b>: ligand จับแล้ว channel เปิด ion ไหลทันที · nicotinic ACh (Na⁺) · NMDA (Ca²⁺/Na⁺) · GABA-A (Cl⁻)",go:[["t2","Ligand-gated ion channels"]],src:"สไลด์ 154–157",why:"ถ้าต้องขยายสัญญาณ ใช้ G protein"},
  {f:"<b>GPCR</b> (7 transmembrane) → G protein ปล่อย GDP รับ GTP → Gα-GTP แยกจาก βγ ไปกระตุ้น effector · Gαs / Gαi / Gαq ไปคนละทาง",go:[["t3","GPCR & G protein cycle"]],src:"สไลด์ 158–168",why:"Gαs ทำให้เกิด second messenger ตัวแรก"},
  {f:"<b>Gαs → adenylyl cyclase → cAMP → PKA</b> → phosphorylate target · PDE สลาย cAMP (caffeine/theophylline ยับยั้ง PDE → cAMP ↑) · Gαi ทำตรงข้าม",go:[["t4","cAMP & PKA"]],src:"สไลด์ 169–177",why:"Gαq ใช้อีกเส้นทาง"},
  {f:"<b>Gαq → PLC</b> ตัด PIP₂ → IP₃ + DAG · IP₃ เปิด Ca²⁺ channel ที่ ER → Ca²⁺ ↑ · DAG + Ca²⁺ กระตุ้น PKC · Ca²⁺ จับ calmodulin / troponin C",go:[["t5","IP₃, DAG & Ca²⁺"]],src:"สไลด์ 178–188",why:"growth factor ใช้ receptor ที่เป็น enzyme เอง"},
  {f:"<b>RTK</b> (insulin · EGF): dimerize → autophosphorylation → Grb2/SOS → Ras → MAP kinase cascade · JAK-STAT ใช้ kinase ที่เกาะอยู่ · ANP/NO → guanylyl cyclase → cGMP",go:[["t6","Enzyme-linked receptors"]],src:"สไลด์ 190–203",why:"ligand ที่ละลาย lipid ข้ามไปถึง nucleus ได้เลย"},
  {f:"<b>Nuclear receptor</b> = transcription factor ทำงานเป็น dimer · ligand: steroid · thyroid hormone · vitamin D · retinoid → เพิ่ม/ลด transcription → ผลช้าแต่นาน",go:[["t7","Nuclear receptors"]],src:"สไลด์ 204–210"}
 ],
 aha:"ยิ่งสัญญาณต้องผ่านหลายต่อ ผลยิ่งช้าแต่ขยายได้มาก: <b>ion channel</b> (เร็วสุด) → <b>GPCR + second messenger</b> → <b>enzyme-linked</b> → <b>nuclear receptor</b> (เปลี่ยน gene ผลอยู่นาน)"
},
c05:{
 title:"RMP เป็นลบ เพราะ K⁺ รั่วออกได้มากที่สุด และ pump ช่วยดันให้ลบขึ้นอีก",
 map:[
  [["Membrane potential","t0"],["Nernst (1 ion)","t1"],["GHK (หลาย ion)","t2"]],
  [["K⁺ leak · Prot⁻","t3"],["Donnan equilibrium","t4"],["Electrogenic pump","t5"]],
  [["Hyperkalemia → depolarize","t3"],["Hyper/Depolarization","t5"]]
 ],
 steps:[
  {f:"<b>Membrane potential</b> = ศักย์ใน cell เทียบนอก cell · RMP ขณะพักติดลบเสมอ · เกิดจาก selective permeability → electrochemical gradient",go:[["t0","Membrane potential คืออะไร"]],src:"สไลด์ 211–214",why:"ถ้าผ่านได้ ion เดียว คำนวณได้ด้วย Nernst"},
  {f:"<b>Nernst</b>: ion แพร่จน concentration gradient = electrical gradient · Eₓ = −(61.5/z)·log([X]ᵢₙ/[X]ₒᵤₜ) ที่ 37 °C · เช่น K⁺ 150/3 → −104.5 mV",go:[["t1","Nernst equation"]],src:"สไลด์ 216–219",why:"แต่ membrane จริงให้ผ่านหลาย ion"},
  {f:"<b>GHK</b> รวมหลาย ion ตาม permeability → Eₘ ใกล้ E ของ ion ที่ permeability สูงสุด · ion จะเคลื่อนให้ Eₘ เข้าใกล้ E ของตัวเอง",go:[["t2","GHK & ทิศการเคลื่อนที่"]],src:"สไลด์ 220–222",why:"ขณะพัก ion ที่ผ่านได้มากที่สุดคือ K⁺"},
  {f:"K⁺ ใน cell สูง · ขณะพัก <b>permeability ต่อ K⁺ สูงสุด</b> → K⁺ แพร่ออก ทิ้ง protein anion (Prot⁻) ไว้ → ใน cell ลบ · RMP ≈ −70 mV ใกล้ E_K",go:[["t3","กลไกการเกิด RMP"]],src:"สไลด์ 226–231",why:"Prot⁻ ที่ออกไม่ได้ยังทำให้ ion กระจายไม่เท่ากันด้วย"},
  {f:"<b>Donnan equilibrium</b>: impermeant P⁻ อยู่ใน cell → Cl⁻ และ K⁺ กระจายจนสมดุล · ฝั่งที่มี P⁻ มี K⁺ มากกว่า Cl⁻ น้อยกว่า",go:[["t4","Donnan equilibrium"]],src:"สไลด์ 223–224",why:"สุดท้าย pump ทำให้ลบเพิ่ม"},
  {f:"Na⁺/K⁺ ATPase = <b>electrogenic pump</b> ขน 3 Na⁺ ออก 2 K⁺ เข้า → บวกออกมากกว่า 1 ต่อรอบ → ใน cell ลบขึ้นเล็กน้อย และรักษา gradient ไว้",go:[["t5","Electrogenic pump"]],src:"สไลด์ 225",why:"เมื่อ K⁺ นอก cell เปลี่ยน RMP ก็เปลี่ยน"},
  {f:"Hyperkalemia → K⁺ gradient ลด → RMP ลบน้อยลง = <b>depolarization</b> · K⁺ channel เปิด → −70 → −90 = <b>hyperpolarization</b> · Na⁺ channel เปิด → −70 → −50",go:[["t3","กลไกการเกิด RMP"],["t5","Hyper/depolarization"]],src:"สไลด์ 225–232"}
 ],
 aha:"RMP ≈ <b>E_K</b> เพราะขณะพัก K⁺ ผ่านได้มากที่สุด · <b>Prot⁻</b> อยู่ใน cell ทำให้ลบ · <b>pump 3:2</b> ดันให้ลบขึ้นอีกและรักษา gradient · จะเปลี่ยน RMP ต้องเปลี่ยน permeability หรือ concentration"
},
c06:{
 title:"Action potential เกิดจาก Na⁺ channel เปิดก่อน K⁺ channel ตามมา แล้ววิ่งไปตาม axon",
 map:[
  [["Neuron · myelin","t0"],["Threshold · all-or-none","t1"]],
  [["Na⁺ เข้า = depolarization","t2"],["K⁺ ออก = repolarization","t2"],["Refractory period","t3"]],
  [["Local current","t4"],["Saltatory conduction","t4"],["Fiber types Aα → C","t5"]]
 ],
 steps:[
  {f:"Neuron: dendrite → soma → <b>axon hillock</b> (จุดเกิด AP แรก) → axon หุ้มด้วย myelin เป็นปล้อง รอยต่อ = node of Ranvier",go:[["t0","Nervous tissue & neuron"]],src:"สไลด์ 3–6",why:"AP เริ่มเมื่อถูกกระตุ้นถึง threshold"},
  {f:"RMP −70 mV → กระตุ้นถึง <b>threshold ≈ −55 mV</b> → เกิด AP · single nerve เป็นไปตาม <b>all-or-none</b> · subthreshold เกิดแค่ local response",go:[["t1","Action potential & stimuli"]],src:"สไลด์ 10–24",why:"ที่ threshold Na⁺ channel เปิดเป็นทอด ๆ"},
  {f:"<b>Depolarization</b>: activation gate ของ voltage-gated Na⁺ channel (fast) เปิด → Na⁺ วิ่งเข้า → ใน cell เป็นบวก (overshoot)",go:[["t2","Na⁺ & K⁺ channels"]],src:"สไลด์ 28–38",why:"จากนั้นต้องปิด Na⁺ และปล่อย K⁺ ออก"},
  {f:"<b>Repolarization</b>: inactivation gate ของ Na⁺ channel ปิด · K⁺ channel (slow) เปิด → K⁺ ออก · ปิดช้าจึงเกิด <b>undershoot</b> ต่ำกว่า RMP",go:[["t2","Na⁺ & K⁺ channels"]],src:"สไลด์ 28–38",why:"ระหว่างนี้ Na⁺ channel ยังพร้อมเปิดใหม่ไม่ได้"},
  {f:"<b>Absolute refractory</b>: กระตุ้นแรงแค่ไหนก็ไม่เกิด AP · <b>relative</b>: ต้อง suprathreshold และ AP เล็กกว่าปกติ · กลไก = Na⁺ channel inactivation",go:[["t3","Refractory period"]],src:"สไลด์ 25–27, 33",why:"refractory ทำให้ AP วิ่งไปทางเดียว"},
  {f:"<b>Local current</b> ทำให้บริเวณข้างเคียงถึง threshold · ด้านหลังยัง refractory → AP เคลื่อนทิศเดียว ขนาดคงที่ตลอดทาง",go:[["t4","Propagation"]],src:"สไลด์ 39–46",why:"myelin ทำให้วิ่งเร็วขึ้นมาก"},
  {f:"Myelin ลด capacitance เพิ่ม resistance → <b>saltatory conduction</b> กระโดดตาม node of Ranvier · เส้นใหญ่ + myelin เร็วสุด: Aα 70–120 m/s · C (ไม่มี myelin) 0.5–2 m/s",go:[["t4","Propagation"],["t5","Fiber types"]],src:"สไลด์ 39–51"}
 ],
 aha:"AP = <b>Na⁺ เข้า</b> (ขึ้น) → <b>K⁺ ออก</b> (ลง) → undershoot · <b>refractory</b> กันไม่ให้วิ่งย้อน · <b>myelin</b> ให้กระโดดข้าม node จึงเร็ว"
},
c07:{
 title:"AP ข้าม synapse ได้ด้วย Ca²⁺ และ neurotransmitter แล้วถูกรวมที่ axon hillock",
 map:[
  [["Electrical vs chemical synapse","t0"],["AP → Ca²⁺ → exocytosis","t1"]],
  [["Ionotropic / metabotropic","t2"],["EPSP · IPSP · summation","t3"],["PSP ≠ AP","t4"]],
  [["Pre-/post-synaptic inhibition","t5"],["NMJ · ACh · EPP","t6"],["Myasthenia gravis","t6"]]
 ],
 steps:[
  {f:"Synapse 2 แบบ: <b>electrical</b> (gap junction · เร็ว · ไม่มี delay) และ <b>chemical</b> (ใช้ neurotransmitter ไปจับ receptor)",go:[["t0","Synapse: ชนิดและตำแหน่ง"]],src:"สไลด์ 54–61",why:"chemical synapse ต้องแปลงไฟฟ้าเป็นสารเคมี"},
  {f:"AP ถึง pre-synaptic terminal → voltage-gated <b>Ca²⁺ channel</b> เปิด → Ca²⁺ เข้า → vesicle exocytosis (SNARE · synaptotagmin) · ปริมาณ NT ∝ Ca²⁺",go:[["t1","การถ่ายทอดด้วย NT"]],src:"สไลด์ 62–71",why:"NT แพร่ไปจับ receptor ฝั่ง post"},
  {f:"Receptor ฝั่ง post: <b>ionotropic</b> = ligand-gated channel เปิดทันที · <b>metabotropic</b> = GPCR ผ่าน second messenger",go:[["t2","Ionotropic vs metabotropic"]],src:"สไลด์ 72–75",why:"ion ที่ไหลกำหนดว่าเป็น EPSP หรือ IPSP"},
  {f:"บวกเข้า (Na⁺, Ca²⁺) → <b>EPSP</b> · K⁺ ออกหรือ Cl⁻ เข้า → <b>IPSP</b> · EPSP ครั้งเดียวเล็กเกินไป ต้อง spatial / temporal <b>summation</b>",go:[["t3","EPSP, IPSP & summation"]],src:"สไลด์ 76–84",why:"ผลรวมต้องไปถึงจุดที่มี Na⁺ channel"},
  {f:"PSP เป็น graded signal ไม่มี threshold · แพร่เป็น local current ไป <b>axon hillock</b> (initial segment มี voltage-gated Na⁺ channel) ถ้าถึง threshold → AP",go:[["t3","Summation"],["t4","PSP vs AP"]],src:"สไลด์ 76–86",why:"synapse อื่นปรับผลรวมนี้ได้"},
  {f:"<b>Post-synaptic inhibition</b> = IPSP ตรงที่ post · <b>pre-synaptic inhibition</b> (axo-axonic) ลด NT ที่ terminal · facilitation (serotonin ปิด K⁺ channel) เพิ่ม Ca²⁺ และ NT",go:[["t5","Synaptic inhibition"]],src:"สไลด์ 87–92",why:"synapse ระหว่าง nerve กับ muscle ทำงานแบบเดียวกัน"},
  {f:"<b>NMJ</b>: ACh จับ nicotinic (N1) → Na⁺ เข้า → end plate potential (มีแต่แบบกระตุ้น) · myasthenia gravis = antibody ต่อ nicotinic receptor · Lambert-Eaton = ต่อ Ca²⁺ channel",go:[["t6","NMJ"]],src:"สไลด์ 93–103"}
 ],
 aha:"ทางเดินของสัญญาณ: <b>AP</b> → <b>Ca²⁺ เข้า</b> → <b>NT หลั่ง</b> → <b>PSP</b> → <b>summation ที่ axon hillock</b> → AP ใหม่ · ยาและโรคที่ synapse ออกฤทธิ์ที่จุดใดจุดหนึ่งในเส้นทางนี้"
},
c08:{
 title:"Sensory เข้า → integrate ใน CNS → motor ออก · แต่ละส่วนของ brain ทำงานคนละขั้น",
 map:[
  [["Sensory → Integrative → Motor","t0"],["CNS / PNS","t0"],["Meninges","t1"]],
  [["Cerebrum · lobes","t3"],["Basal ganglia","t4"],["Diencephalon","t5"],["Brainstem","t6"],["Cerebellum","t7"]],
  [["Spinal cord","t8"],["12 cranial + 31 spinal nerves","t9"]]
 ],
 steps:[
  {f:"Nervous system ทำ 3 งาน: <b>sensory</b> (afferent) → <b>integrative</b> → <b>motor</b> (efferent) · CNS = brain + spinal cord · PNS = 12 คู่ cranial + 31 คู่ spinal nerves + ganglia",go:[["t0","Organization"]],src:"สไลด์ 3–9",why:"CNS ถูกห่อด้วย meninges"},
  {f:"Meninges: <b>dura</b> (หนา มี dural venous sinus) → <b>arachnoid</b> → subarachnoid space บรรจุ CSF → <b>pia</b> แนบผิว brain",go:[["t1","Meninges"]],src:"สไลด์ 10–14",why:"ข้างในคือ brain 4 ส่วน"},
  {f:"<b>Cerebrum</b>: frontal (precentral gyrus = motor · Broca) · parietal (postcentral = somatosensory) · temporal (auditory · Wernicke) · occipital (visual)",go:[["t2","Cerebrum"],["t3","Lobes & cortical areas"]],src:"สไลด์ 16–29",why:"คำสั่งเคลื่อนไหวถูกปรับก่อนออก"},
  {f:"<b>Basal ganglia</b> (striatum = caudate + putamen · globus pallidus) ปรับการเคลื่อนไหว → thalamus → cortex · โรค Parkinson's · Huntington's",go:[["t4","Basal ganglia"]],src:"สไลด์ 30–36",why:"สัญญาณผ่าน diencephalon"},
  {f:"<b>Thalamus</b> = relay ของ motor-sensory · <b>hypothalamus</b> คุม homeostasis (temperature · หิว · กระหาย) · epithalamus มี pineal gland",go:[["t5","Diencephalon"]],src:"สไลด์ 37–39",why:"ทางขึ้นลงทั้งหมดผ่าน brainstem"},
  {f:"<b>Brainstem</b> (midbrain · pons · medulla) ให้ CN III–XII · tract ขึ้นลง · corticospinal ไขว้ที่ pyramid · medulla มีศูนย์ respiratory · cardiovascular · vomiting",go:[["t6","Brainstem"]],src:"สไลด์ 40–56",why:"cerebellum ช่วยให้การเคลื่อนไหวราบรื่น"},
  {f:"<b>Cerebellum</b> รับข้อมูลจาก motor cortex และ spinal cord → ปรับการเคลื่อนไหวให้แม่นยำ · flocculonodular lobe = ทรงตัว · เสียหาย → ataxia",go:[["t7","Cerebellum"]],src:"สไลด์ 57–64",why:"สุดท้ายสัญญาณลงสู่ spinal cord"},
  {f:"<b>Spinal cord</b> 31 segments · dorsal horn รับ sensory · ventral horn ส่ง motor · conus medullaris L1–L2 → lumbar puncture L3–L4 · spinal nerve = mixed nerve เลี้ยงตาม dermatome",go:[["t8","Spinal cord"],["t9","PNS"]],src:"สไลด์ 65–75"}
 ],
 aha:"ไล่ตามทางสัญญาณ: <b>spinal/cranial nerve</b> รับเข้า → <b>thalamus</b> ส่งต่อ → <b>cortex</b> ตัดสินใจ → <b>basal ganglia + cerebellum</b> ปรับ → <b>brainstem → spinal cord</b> → muscle"
},
c09:{
 title:"brain ต้องการเลือดสม่ำเสมอ จึงมีทั้งระบบส่งเลือด ระบบคุม และด่านกั้นสาร",
 map:[
  [["2% น้ำหนัก · 15–17% CO","t0"],["ICA + Vertebral","t1"],["Circle of Willis","t1"]],
  [["Venous sinus → IJV","t2"],["Autoregulation","t3"]],
  [["BBB","t4"],["CVOs (ไม่มี BBB)","t5"],["Ventricles · CSF","t6"]]
 ],
 steps:[
  {f:"brain หนัก <b>2%</b> ของร่างกายแต่รับเลือด <b>15–17%</b> ของ cardiac output และใช้ O₂ 25% · ขาด O₂ 3–5 นาที brain cell อาจตาย",go:[["t0","brain ต้องการเลือดแค่ไหน"]],src:"สไลด์ 4",why:"จึงต้องมีเลือดเข้า 2 ระบบ"},
  {f:"<b>ICA</b> (anterior: MCA · ACA) + <b>vertebral → basilar</b> (posterior: PCA) เชื่อมกันเป็น <b>Circle of Willis</b> = collateral circulation",go:[["t1","Circle of Willis"]],src:"สไลด์ 5–11",why:"เลือดต้องระบายกลับด้วย"},
  {f:"Vein ของ brain ไม่มี valve · ระบายผ่าน dural venous sinus: sagittal → confluence → transverse → sigmoid → <b>internal jugular vein</b>",go:[["t2","Venous drainage"]],src:"สไลด์ 12–15",why:"แม้ BP เปลี่ยน เลือดไป brain ต้องคงที่"},
  {f:"<b>Autoregulation</b>: MAP 60–180 mmHg → CBF คงที่ (myogenic) · PCO₂ สูง หรือ PO₂ ต่ำ → vasodilation → CBF ↑ · บริเวณที่ทำงานมากได้เลือดมาก",go:[["t3","Cerebral autoregulation"]],src:"สไลด์ 18–21",why:"เลือดมาถึงแล้ว ต้องคัดว่าสารใดเข้า brain ได้"},
  {f:"<b>BBB</b> = endothelial cell ของ continuous capillary + tight junction + astrocyte · lipid soluble เล็กแพร่ผ่านได้ · glucose ใช้ carrier",go:[["t4","Blood-brain barrier"]],src:"สไลด์ 22–25",why:"แต่บางจุด brain ต้องสัมผัสเลือดโดยตรง"},
  {f:"<b>CVOs</b> ไม่มี BBB (fenestrated) ให้ brain ตรวจเลือด · area postrema = vomiting · OVLT = osmolality · subfornical organ = ดื่มน้ำ",go:[["t5","Circumventricular organs"]],src:"สไลด์ 26–28",why:"brain ยังลอยอยู่ใน CSF ที่มีด่านของตัวเอง"},
  {f:"<b>CSF</b> สร้างจาก choroid plexus · lateral v. → foramen of Monro → 3rd v. → cerebral aqueduct → 4th v. → subarachnoid space → arachnoid villi · ให้ brain ลอยตัวและรักษา homeostasis",go:[["t6","Ventricles & CSF"]],src:"สไลด์ 29–35"}
 ],
 aha:"brain ปลอดภัยได้ด้วย 3 ชั้น: <b>Circle of Willis</b> สำรองเส้นทางเลือด · <b>autoregulation</b> คุมปริมาณให้คงที่ · <b>BBB + CSF</b> คัดสารและรองรับแรงกระแทก"
}
};
