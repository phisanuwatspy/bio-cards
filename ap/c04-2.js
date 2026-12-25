window.CH={id:"c04",no:"04",accent:"#7A47C2",
title:"Cell Signaling",
sub:"Receptors · GPCR & G proteins · cAMP / IP₃-DAG-Ca²⁺ · enzyme-linked receptors (RTK, JAK-STAT, guanylyl cyclase) · nuclear receptors",
lessons:[
{t:"Cell communication & ligands",s:"สไลด์ 145–148",
pts:["รูปแบบการสื่อสาร: <b>contact dependent</b> · <b>paracrine</b> (เฉพาะที่) · <b>neurocrine / synaptic</b> · <b>endocrine</b> (hormone ทางเลือด) · <b>autocrine</b> (กลับมาที่ตัวเอง)",
"Direct communication ผ่าน <b>gap junctions</b> (connexons) ให้ ion และ solute เล็กผ่านไป cell ข้างเคียง",
"Receptor: ligand จำเพาะจับ receptor จำเพาะ → intracellular signaling → biological action · มี specificity, competition, saturation",
"Ligand ภายใน (endogenous): hormones, neurotransmitters · ภายนอก (exogenous): drugs",
"<b>Agonist</b> = จับ receptor <b>และ</b> ทำให้เกิดผล (binding + response) มีทั้ง endogenous และ exogenous · <b>Antagonist</b> = จับแต่ไม่เกิดผล (binding + no response) เป็น exogenous เท่านั้น"],
an:{t:"เปรียบเทียบ",b:"Agonist = <b>กุญแจที่ไขได้</b> · Antagonist = <b>กุญแจปลอมที่เสียบได้แต่ไม่หมุน</b> และขวางกุญแจจริง"},
q:[{q:"ยาที่จับ receptor แต่ไม่ทำให้เกิดผลทางชีวภาพเรียกว่าอะไร",o:["Antagonist","Agonist","Second messenger","Ligand-gated channel"],a:0,e:"Antagonist = binding + no response"}]},
{t:"Receptor types & signal transduction",s:"สไลด์ 149–153, 174",
pts:["<b>Membrane receptors</b>: (1) <b>ion channel</b> เช่น nicotinic ACh receptor (2) <b>G protein-coupled receptor</b> (3) <b>enzyme-linked</b>: receptor tyrosine kinase (RTK), tyrosine kinase-associated receptor, guanylyl cyclase",
"<b>Nuclear receptors</b>: อยู่ใน cell ligand ต้องละลายใน lipid ได้",
"Signal transduction: <b>primary messenger</b> = ligand นอก cell · <b>second messenger</b> = cAMP, cGMP, Ca²⁺, IP₃, DAG (สร้างใน cell) · <b>signaling cascade</b> = protein/enzyme ทำงานต่อเป็นทอด ๆ",
"Biological action: <b>short onset</b> = เปิด/ปิด channel, นำ transporter ขึ้นเยื่อหุ้ม, muscle หดตัว, หลั่ง NT · <b>long onset</b> = กระตุ้น transcription ของ gene (เช่น steroid, BDNF → สร้าง protein ใหม่)"],
an:{t:"เปรียบเทียบ",b:"Short onset = <b>เปิดไฟ</b> (ติดทันที) · Long onset = <b>สร้างหลอดไฟใหม่</b> (ต้องสั่งผลิต = transcription)"},
star:["#21 ข้อใดเป็น <b>long onset</b> / <b>short onset</b> → การกระตุ้น gene transcription = long onset · การเปิด channel = short onset"],
q:[{q:"ข้อใดเป็น biological action แบบ long onset",o:["กระตุ้น transcription ของ gene","เปิด ion channel","muscle หดตัว","Exocytosis ของ neurotransmitter"],a:0,e:"Long onset: ⊕ transcription of specific genes"}]},
{t:"Ligand-gated ion channels",s:"สไลด์ 154–157",
pts:["หรือ <b>ionotropic receptors</b>: ligand จับ site ด้านนอก → channel เปิด → ion เคลื่อนตาม electrochemical gradient (เร็วที่สุด)",
"<b>Nicotinic ACh receptor</b>: 5 subunits <b>α, β, γ, δ = 2:1:1:1</b> · เป็น Na⁺ channel",
"<b>NMDA receptor</b>: glutamate + glycine · ให้ Ca²⁺/Na⁺ เข้า · มี Mg²⁺ binding site",
"<b>GABA-A receptor</b>: Cl⁻ channel · มี benzodiazepine binding site"],
an:{t:"จำง่าย ๆ",b:"Nicotinic มี α สองตัว → ต้องมี ACh 2 molecule จับ α ทั้งสอง channel จึงเปิด"},
q:[{q:"GABA-A receptor เป็น channel ของ ion ใด",o:["Cl⁻","Na⁺","Ca²⁺","K⁺"],a:0,e:"GABA-A = ligand-gated Cl⁻ channel"}]},
{t:"GPCR & G protein cycle",s:"สไลด์ 158–168",
pts:["GPCR: ligand = peptide hormone, neurotransmitter, chemical · มี <b>7 transmembrane domains</b> · ด้านในจับ G protein",
"G protein = GTP-binding protein ที่มี <b>GTPase activity</b> · 3 subunits: <b>α, β, γ</b>",
"ลำดับ: ligand จับ receptor → G protein จับกับ receptor → <b>GDP หลุด GTP มาแทนที่</b> → <b>Gα-GTP แยกจาก βγ</b> → Gα กระตุ้น/ยับยั้ง enzyme → GTPase เปลี่ยน GTP → GDP → Gα กลับไปรวมกับ βγ",
"<b>Gαs</b> กระตุ้น adenylyl cyclase (AC) → cAMP ↑ (β-adrenergic, glucagon) · <b>Gαi</b> ยับยั้ง AC → cAMP ↓ (α₂-adrenergic, muscarinic)",
"<b>Gαq</b> กระตุ้น <b>phospholipase C</b> → IP₃, DAG (α₁-adrenergic) · <b>Gαolf</b> = olfactory (AC ↑) · <b>Gαt</b> (transducin) กระตุ้น cGMP phosphodiesterase → cGMP ↓ (rhodopsin) · G₁₂/₁₃ คุม cytoskeleton"],
an:{t:"เปรียบเทียบ",b:"Gα = <b>สวิตช์ที่ใช้ GTP เป็นถ่าน</b>: ใส่ GTP = ON วิ่งไปเปิดเครื่อง (enzyme) · GTPase ถ่านหมด (GDP) = OFF กลับเข้าที่"},
star:["#17 GPCR: ข้อใดถูก","#18 ข้อใดเป็นกระบวนการที่เกิดขึ้นเมื่อ ligand จับ GPCR → <b>GDP หลุดและ GTP มาแทนที่</b> บน Gα"],
q:[{q:"Gαi มีผลอย่างไร",o:["ยับยั้ง adenylyl cyclase → cAMP ลด","กระตุ้น phospholipase C","กระตุ้น adenylyl cyclase","กระตุ้น cGMP phosphodiesterase"],a:0,e:"Gαi = inhibitory ต่อ AC"},
{q:"GPCR มีกี่ transmembrane domains",o:["7","1","4","12"],a:0,e:"Seven transmembrane domains"}]},
{t:"cAMP & PKA",s:"สไลด์ 164, 169–177",
fig:`<svg viewBox="0 0 640 140" role="img" aria-label="cAMP pathway"><g font-size="14" text-anchor="middle"><rect x="10" y="50" width="90" height="40" rx="10" fill="#EFE7FA" stroke="#7A47C2"/><text x="55" y="75">Gαs</text><rect x="130" y="50" width="120" height="40" rx="10" fill="#EFE7FA" stroke="#7A47C2"/><text x="190" y="75">Adenylyl cyclase</text><text x="290" y="40">ATP→</text><rect x="275" y="50" width="80" height="40" rx="20" fill="#7A47C2"/><text x="315" y="75" fill="#fff">cAMP</text><rect x="390" y="50" width="90" height="40" rx="10" fill="#EFE7FA" stroke="#7A47C2"/><text x="435" y="75">PKA</text><rect x="510" y="50" width="120" height="40" rx="10" fill="#fff" stroke="#6B5E52"/><text x="570" y="75">Response</text><rect x="235" y="105" width="160" height="30" rx="8" fill="#FBE0E1" stroke="#C9343A"/><text x="315" y="125" font-size="13">PDE: cAMP → 5′-AMP</text><text x="470" y="128" font-size="12" fill="#C9343A">✕ caffeine, theophylline</text></g><g stroke="#2A2118" stroke-width="2"><path d="M100 70h28M250 70h23M355 70h33M480 70h28"/><path d="M315 90v13"/></g></svg>`,
pts:["<b>Adenylyl cyclase</b> เปลี่ยน ATP → <b>cAMP</b> · cAMP กระตุ้น <b>protein kinase A (PKA)</b> → phosphorylate target protein → response",
"<b>Phosphodiesterase (PDE)</b> เปลี่ยน cAMP → 5′-AMP (ไม่มีฤทธิ์) · <b>theophylline, caffeine</b> ยับยั้ง PDE → cAMP ↑",
"ผลของการเพิ่ม cAMP: heart (β₁ receptor) เต้นแรงขึ้น · bronchi ขยาย (β₂ receptor)",
"<b>Protein phosphatase</b> = ตัด phosphate ออก (dephosphorylate) · สภาพ phosphorylated ↔ unphosphorylated กำหนดการทำงานของ target protein",
"cAMP เกี่ยวกับ gene transcription: adrenaline → Gαs → cAMP → PKA เข้า nucleus → phosphorylate <b>CREB</b> → transcription · ได้ทั้ง short และ long action",
"ตัวอย่าง hormone ที่ใช้ cAMP: TSH, ACTH, LH, adrenaline (glycogen breakdown, HR↑), PTH, glucagon, vasopressin (water reabsorption)"],
an:{t:"เปรียบเทียบ",b:"cAMP = <b>เสียงสัญญาณเตือน</b> · PDE = <b>คนปิดเสียง</b> · caffeine = คนแอบซ่อนปุ่มปิด → เสียงดังนานขึ้น (cAMP ค้าง)"},
star:["#20 ยาที่ยับยั้ง phosphodiesterase มีผลอย่างไร → <b>cAMP เพิ่มขึ้น</b>"],
q:[{q:"Caffeine ทำให้ cAMP ใน cell เพิ่มขึ้นผ่านกลไกใด",o:["ยับยั้ง phosphodiesterase","กระตุ้น Gαi","ยับยั้ง adenylyl cyclase","กระตุ้น protein phosphatase"],a:0,e:"PDE inhibitor → cAMP ไม่ถูกทำลาย"}]},
{t:"IP₃, DAG & Ca²⁺",s:"สไลด์ 165–166, 178–188",
pts:["<b>Gαq → phospholipase C (PLC)</b> เปลี่ยน PIP₂ (phosphoinositol 4,5-bisphosphate) → <b>DAG</b> + <b>IP₃</b>",
"<b>IP₃</b> จับ IP₃ receptor ที่ <b>ER</b> → เปิด Ca²⁺ channel → Ca²⁺ ใน cell ↑ · <b>DAG + Ca²⁺</b> → กระตุ้น <b>protein kinase C (PKC)</b>",
"Ca²⁺ ใน cell ขณะพัก ต่ำมาก (<10⁻⁷ M) เทียบกับนอก cell/ใน ER (~10⁻³ M) · เมื่อถูกกระตุ้นเพิ่ม 10–20 เท่า",
"Ca²⁺ binding proteins: <b>troponin C</b> → muscle contraction · <b>calmodulin</b> → CaM kinase (เช่น myosin light-chain kinase → smooth muscle contraction; phosphorylase kinase → glycogen breakdown) · calcineurin",
"<b>การกำจัด Ca²⁺</b>: (1) Na⁺/Ca²⁺ exchanger บน plasma membrane (2) Ca²⁺ pump บน plasma membrane (3) Ca²⁺ pump บน ER และ mitochondria (4) Ca²⁺ binding molecules → ข้อ 1–2 = นำ Ca²⁺ <b>ออกนอก cell</b>",
"<b>Smell (Gαolf)</b>: AC → cAMP → cAMP-gated cation channel → Na⁺ เข้า → depolarization",
"<b>Vision (Gαt)</b>: มืด = cGMP สูง, cGMP-gated Na⁺ channel เปิด → depolarized · แสง → rhodopsin → Gαt → PDE → cGMP ↓ → channel ปิด → <b>hyperpolarization</b> (มี signal amplification สูงมาก)",
"Desensitization ของ GPCR: receptor sequestration, down-regulation, inactivation, inactivation of signaling protein, production of inhibitory protein"],
an:{t:"จำง่าย ๆ",b:"q = PLC: “<b>Q</b>ueue ของ <b>P</b>” → IP₃ ปล่อย Ca จาก ER + DAG ไปเปิด PKC"},
star:["#19 ข้อใด <b>ไม่ใช่</b> หน้าที่ของ Gαq (Gαq → PLC → IP₃ + DAG; ไม่ได้ไปกระตุ้น adenylyl cyclase)","#22 ข้อใดนำ Ca²⁺ ออกนอก cell → <b>Na⁺/Ca²⁺ exchanger และ Ca²⁺ pump บน plasma membrane</b> (pump ที่ ER/mitochondria และ binding molecules ไม่ได้นำออกนอก cell)"],
q:[{q:"IP₃ ทำให้ Ca²⁺ ใน cell เพิ่มขึ้นโดย",o:["จับ IP₃ receptor บน ER ให้ปล่อย Ca²⁺","กระตุ้น Ca²⁺ pump บน plasma membrane","จับ calmodulin","กระตุ้น Na⁺/Ca²⁺ exchanger"],a:0,e:"IP₃ → IP₃R on ER → Ca²⁺ release"},
{q:"เมื่อแสงตกกระทบ rod cell จะเกิดอะไร",o:["cGMP ลด channel ปิด เกิด hyperpolarization","cGMP เพิ่ม channel เปิด เกิด depolarization","cAMP เพิ่ม Na⁺ เข้า","IP₃ เพิ่ม Ca²⁺ ออกจาก ER"],a:0,e:"Gαt → PDE → ↓cGMP → hyperpolarization"}]},
{t:"Enzyme-linked receptors",s:"สไลด์ 190–203",
pts:["<b>Receptor tyrosine kinase (RTK)</b>: ผ่าน membrane ชุดเดียว ส่วนใน cytoplasm มีฤทธิ์ tyrosine kinase · เช่น <b>EGF, FGF, NGF, insulin, IGF-1</b>",
"Ligand จับ → <b>receptor dimerization</b> → <b>autotransphosphorylation</b> ที่ tyrosine → เป็น docking site ให้ Grb2, PI3-kinase, PLCγ, Src และทำให้ kinase active มากขึ้น",
"<b>Ras pathway</b>: Grb2 (adaptor) + SOS (Ras GEF) → Ras (small G protein) GDP → GTP → <b>MAP kinase cascade</b> (MAPKKK → MAPKK → MAPK) → เปลี่ยน protein activity / gene expression",
"<b>Tyrosine kinase-associated receptor</b> (JAK-STAT): receptor ไม่มี kinase เอง ใช้ <b>JAK</b> (tyrosine kinase) · ligand: cytokines, growth hormone, prolactin, interferon-α/β/γ, erythropoietin · STAT ถูก phosphorylate → dimer → เข้า nucleus → transcription",
"<b>Receptor guanylyl cyclase</b>: GTP → <b>cGMP</b> · ligand <b>ANP, BNP</b> → cGMP → PKG → vasodilation และขับ Na⁺/น้ำทาง kidney",
"<b>Soluble guanylyl cyclase</b>: ligand = <b>nitric oxide (NO)</b> (สร้างจาก arginine โดย NOS ใน endothelium เมื่อ ACh กระตุ้น) → NO แพร่ไป smooth muscle → <b>cGMP ↑</b> → relaxation"],
an:{t:"เปรียบเทียบ",b:"RTK = <b>คู่หูจับมือแล้วต่างคนติดแสตมป์ (phosphate) ให้กัน</b> · JAK-STAT = receptor ไม่มีมือ ต้องจ้าง JAK มาติดแสตมป์แทน"},
star:["#23 insulin receptor เป็นชนิดใด → <b>Receptor tyrosine kinase</b>","#24 Ras กระตุ้นต่อไปที่ → <b>MAP kinase</b>","#25 ใน tyrosine kinase-associated receptor ใครเป็น tyrosine kinase → <b>JAK</b>","#26 ผลของ nitric oxide → <b>เพิ่ม cGMP</b>"],
q:[{q:"Growth hormone ส่งสัญญาณผ่านกลไกใด",o:["JAK-STAT pathway","Gαs-cAMP","Nuclear receptor","Ligand-gated ion channel"],a:0,e:"GH, prolactin, cytokines, interferons → JAK-STAT"},
{q:"ANP ทำให้เกิด vasodilation ผ่าน second messenger ใด",o:["cGMP","cAMP","IP₃","DAG"],a:0,e:"Receptor guanylyl cyclase → cGMP"}]},
{t:"Nuclear receptors",s:"สไลด์ 151, 204–210",
pts:["Nuclear receptor = <b>transcription factor</b> ที่ถูกกระตุ้นเมื่อ ligand จับ → จับ DNA sequence จำเพาะ → เพิ่ม/ลด transcription",
"ทำงานเป็น <b>dimer</b> · ligand = <b>small hydrophobic (lipid soluble)</b> แพร่ผ่าน membrane ได้: steroid hormones, thyroid hormones, retinoids, vitamin D · มี orphan receptor (ยังไม่รู้ ligand)",
"Homodimer: GR/GR, MR/MR, PR/PR, ER/ER, AR/AR · Heterodimer กับ <b>RXR</b>: VDR, THR, RAR, FXR, LXR, PPAR",
"<b>Inactive receptor</b>: จับกับ inhibitory protein (เช่น hsp90) → ligand ทำให้ปล่อย → active เช่น <b>glucocorticoid receptor</b> · <b>Active receptor</b>: ligand จับแล้วกระตุ้น เช่น <b>thyroid receptor</b>",
"ผลของ hydrophobic ligand <b>อยู่นานกว่า</b> hydrophilic membrane ligand · มี primary response และ delayed secondary response"],
an:{t:"เปรียบเทียบ",b:"Nuclear receptor = <b>ผู้จัดการที่ลงไปสั่งโรงงาน (DNA) เอง</b> ทำงานเป็นคู่ (dimer) ช้าแต่ผลอยู่นาน"},
star:["#16 Nuclear receptor มีลักษณะอย่างไร → <b>เป็น transcriptional factor และทำงานเป็น dimer</b>"],
q:[{q:"Ligand ของ nuclear receptor มีคุณสมบัติอย่างไร",o:["Small hydrophobic molecule แพร่ผ่าน membrane ได้","Peptide hormone ขนาดใหญ่","Ion ที่มีประจุ","Neurotransmitter ที่ละลายน้ำ"],a:0,e:"Steroid, thyroid hormone, retinoids, vitamin D"}]}
],
lab(host){
  const {$,$$}=AP;
  host.innerHTML=`<div class="lab-h"><h2>ลองเล่น: G protein cycle</h2><p>เลือกชนิด Gα แล้วกดทีละขั้นดูว่า GDP/GTP สลับกันอย่างไร และได้ second messenger อะไร</p></div>
  <div class="card" id="gp"><div id="gsel" style="margin-bottom:10px"></div><div class="stage"><svg viewBox="0 0 680 300" id="gS"></svg></div></div>
  <div class="card" id="rx"><h3 style="font-size:19px;margin-bottom:10px">ยาหรือ ligand นี้ใช้ receptor แบบไหน</h3></div>
  <div class="card" id="ca"><h3 style="font-size:19px;margin-bottom:10px">Ca²⁺ ไปไหน</h3></div>`;
  const V={s:{n:"Gαs",ef:"Adenylyl cyclase",act:"กระตุ้น",out:"cAMP ↑",k:"PKA",ex:"β-adrenergic, glucagon"},i:{n:"Gαi",ef:"Adenylyl cyclase",act:"ยับยั้ง",out:"cAMP ↓",k:"PKA ↓",ex:"α₂-adrenergic, muscarinic"},q:{n:"Gαq",ef:"Phospholipase C",act:"กระตุ้น",out:"IP₃ + DAG",k:"Ca²⁺ จาก ER + PKC",ex:"α₁-adrenergic"}};
  let v="s",step=0;const S=$("#gS",host);
  const draw=()=>{const g=V[v],i=step;const on=i>=3&&i<6;const ax=on?430:250,ay=on?205:215;
    S.innerHTML=`<rect x="0" y="120" width="680" height="56" fill="#F3ECE2"/><text x="10" y="114" font-size="13" fill="#6B5E52">นอก cell</text><text x="10" y="196" font-size="13" fill="#6B5E52">ใน cell</text>
    <g><rect x="150" y="96" width="70" height="104" rx="14" fill="#B79BE0"/><text x="185" y="152" text-anchor="middle" font-size="13" fill="#fff">GPCR</text><text x="185" y="168" text-anchor="middle" font-size="11" fill="#fff">7 TM</text></g>
    ${i>=1?`<circle cx="185" cy="80" r="22" fill="#E2A33C"/><text x="185" y="84" text-anchor="middle" font-size="11">ligand</text>`:`<circle cx="120" cy="40" r="22" fill="#E2A33C"/><text x="120" y="44" text-anchor="middle" font-size="11">ligand</text>`}
    <g><ellipse cx="${on?300:285}" cy="232" rx="26" ry="20" fill="#9FB9E0"/><text x="${on?300:285}" y="237" text-anchor="middle" font-size="13">βγ</text></g>
    <g><ellipse cx="${ax}" cy="${ay}" rx="34" ry="24" fill="#7A47C2"/><text x="${ax}" y="${ay-2}" text-anchor="middle" font-size="13" fill="#fff">${g.n}</text><text x="${ax}" y="${ay+14}" text-anchor="middle" font-size="11" fill="#fff">${i>=2&&i<6?"GTP":"GDP"}</text></g>
    ${i===2?`<text x="250" y="265" text-anchor="middle" font-size="12" fill="#C9343A">GDP หลุด → GTP เข้า</text>`:""}
    <g><rect x="470" y="128" width="130" height="64" rx="14" fill="${i>=4&&i<6?(v==="i"?"#FBE0E1":"#DCF2E7"):"#E9E2F6"}" stroke="#7A47C2"/><text x="535" y="157" text-anchor="middle" font-size="13">${g.ef}</text><text x="535" y="175" text-anchor="middle" font-size="12" fill="#6B5E52">effector</text></g>
    ${i>=4&&i<6?`<text x="535" y="236" text-anchor="middle" font-size="16" font-weight="600" fill="#7A47C2">${g.out}</text>`:""}
    ${i===5?`<text x="535" y="262" text-anchor="middle" font-size="13">→ ${g.k}</text>`:""}
    ${i===6?`<text x="360" y="270" text-anchor="middle" font-size="12" fill="#6B5E52">GTPase: GTP → GDP แล้ว Gα กลับมารวม βγ</text>`:""}`;};
  AP.seg($("#gsel",host),[{k:"s",l:"Gαs"},{k:"i",l:"Gαi"},{k:"q",l:"Gαq"}],k=>{v=k;draw();});
  const L=()=>[{t:"พัก",b:"Gα จับ <b>GDP</b> และรวมกับ βγ (inactive)"},{t:"Ligand จับ GPCR",b:"receptor เปลี่ยนรูปร่าง (ตัวอย่าง "+V[v].ex+")"},{t:"แลก GDP เป็น GTP",b:"G protein จับ receptor → <b>GDP หลุด GTP มาแทน</b>"},{t:"Gα-GTP แยกตัว",b:"Gα-GTP แยกออกจาก βγ"},{t:"Gα คุม effector",b:V[v].n+" <b>"+V[v].act+"</b> "+V[v].ef+" → "+V[v].out},{t:"Second messenger ทำงาน",b:V[v].out+" → "+V[v].k},{t:"ปิดสวิตช์",b:"GTPase ใน Gα เปลี่ยน GTP → GDP → กลับรวม βγ"}];
  const go=AP.steps($("#gp",host),L(),i=>{step=i;draw();});
  $$("#gsel button",host).forEach(b=>b.addEventListener("click",()=>{const box=$("#gp",host);box.querySelectorAll(".say,.row").forEach(e=>e.remove());AP.steps(box,L(),i=>{step=i;draw();});}));
  AP.classify($("#rx",host),[{t:"Insulin",k:"rtk"},{t:"EGF, NGF",k:"rtk"},{t:"Growth hormone, prolactin",k:"jak"},{t:"Interferon-γ",k:"jak"},{t:"Adrenaline ที่ β receptor",k:"gpcr"},{t:"Glucagon",k:"gpcr"},{t:"Cortisol (glucocorticoid)",k:"nuc"},{t:"Thyroid hormone",k:"nuc"},{t:"ACh ที่ nicotinic receptor",k:"ion"},{t:"ANP",k:"gc"}],
    [{k:"ion",l:"Ion channel"},{k:"gpcr",l:"GPCR"},{k:"rtk",l:"RTK"},{k:"jak",l:"JAK-STAT"},{k:"gc",l:"Guanylyl cyclase"},{k:"nuc",l:"Nuclear"}]);
  AP.classify($("#ca",host),[{t:"Na⁺/Ca²⁺ exchanger บน plasma membrane",k:"o"},{t:"Ca²⁺ pump บน plasma membrane",k:"o"},{t:"Ca²⁺ pump บน ER (SERCA)",k:"s"},{t:"Ca²⁺ ถูก mitochondria ดึงเข้า",k:"s"},{t:"จับกับ Ca²⁺ binding molecules",k:"s"}],[{k:"o",l:"ออกนอก cell"},{k:"s",l:"เก็บไว้ใน cell"}],"Calcium elimination: ข้อใดนำ Ca²⁺ ออกนอก cell");
}};
window.HLK={en:["agonist","antagonist","GPCR","G protein","adenylyl cyclase","cAMP","PKA","phosphodiesterase","phospholipase C","IP₃","DAG","PKC","calmodulin","tyrosine kinase","Ras","MAP kinase","JAK","STAT","guanylyl cyclase","cGMP","nitric oxide","nuclear receptor","dimer","transcription factor"],th:[]};
window.XK_BANK=[
{"sec":"Communication","q":"การสื่อสารที่ hormone ถูกหลั่งเข้ากระแสเลือดไปออกฤทธิ์ที่อวัยวะไกล ๆ คือข้อใด","o":["Endocrine","Paracrine","Neurocrine","Autocrine"],"a":0,"e":"Endocrine through circulatory system","s":"สไลด์ 145–146","t":"rec"},
{"sec":"Communication","q":"Direct communication ระหว่าง cell ข้างเคียงเกิดผ่านโครงสร้างใด","o":["Gap junction","Tight junction","Desmosome","Synaptic cleft"],"a":0,"e":"Direct communication through gap junctions","s":"สไลด์ 146","t":"rec"},
{"sec":"Agonist/Antagonist","q":"ข้อใดถูกต้องเกี่ยวกับ antagonist","o":["จับ receptor ได้แต่ไม่ทำให้เกิดผล และเป็น exogenous เท่านั้น","จับ receptor ได้แต่ไม่ทำให้เกิดผล และเป็น endogenous เท่านั้น","จับ receptor แล้วเกิดผลเหมือน agonist แต่เป็น exogenous เท่านั้น","ไม่จับ receptor แต่ลดผลของ agonist และเป็น exogenous เท่านั้น"],"a":0,"e":"Antagonist: binding + no response, exogenous only","s":"สไลด์ 148","t":"rec"},
{"sec":"Receptor types","q":"ข้อใดไม่ใช่ second messenger","o":["Acetylcholine","Cyclic GMP","Inositol triphosphate","Diacylglycerol"],"a":0,"e":"ACh = primary messenger (ligand)","s":"สไลด์ 152","t":"ana"},
{"sec":"Receptor types","q":"ข้อใดเป็น biological action แบบ long onset","o":["Steroid กระตุ้น transcription ของ gene","cAMP กระตุ้นการสลาย glycogen","ACh กระตุ้นการเปิด ion channel","Ca²⁺ กระตุ้นการหลั่ง neurotransmitter"],"a":0,"e":"⭐ อาจารย์ใบ้ (#21) · gene transcription = long onset","s":"สไลด์ 153, 174","t":"ana"},
{"sec":"Ligand-gated","q":"Nicotinic ACh receptor ประกอบด้วย subunit ในอัตราส่วนใด","o":["α:β:γ:δ = 2:1:1:1","α:β:γ:δ = 1:2:1:1","α:β:γ:δ = 2:2:1:1","α:β:γ:δ = 1:1:1:2"],"a":0,"e":"5 subunit = α 2 + β, γ, δ อย่างละ 1 · ACh จับที่ α จึงต้องใช้ ACh 2 โมเลกุลจึงเปิด","s":"สไลด์ 155","t":"rec"},
{"sec":"GPCR","q":"ข้อใดถูกต้องเกี่ยวกับ GPCR","o":["มี 7 transmembrane domains และจับ G protein ด้านใน cell","มี 7 transmembrane domains และจับ G protein ด้านนอก cell","มี 5 transmembrane domains และจับ G protein ด้านใน cell","มี 7 transmembrane domains และมีฤทธิ์ tyrosine kinase ด้านใน"],"a":0,"e":"⭐ อาจารย์ใบ้ (#17) · 7 รอบทะลุ membrane และ G protein อยู่ฝั่ง cytoplasm · มี tyrosine kinase ในตัว = RTK","s":"สไลด์ 158","t":"rec"},
{"sec":"GPCR","q":"เมื่อ ligand จับกับ GPCR ข้อใดเป็นกระบวนการที่เกิดขึ้นที่ Gα","o":["GDP หลุดออกและ GTP เข้ามาจับแทน","GTP หลุดออกและ GDP เข้ามาจับแทน","GDP ถูกเติม phosphate กลายเป็น GTP","GTP ถูกตัดเป็น GDP แล้วรวมกับ βγ"],"a":0,"e":"⭐ อาจารย์ใบ้ (#18) · GDP ออก GTP เข้า = เปิด → Gα แยกจาก βγ · GTP ถูกตัดเป็น GDP = ปิด","s":"สไลด์ 162","t":"rec"},
{"sec":"GPCR","q":"G protein กลับสู่สภาวะ inactive ได้อย่างไร","o":["GTPase activity ใน Gα เปลี่ยน GTP เป็น GDP","GTPase activity ใน Gβγ เปลี่ยน GTP เป็น GDP","GEF ทำให้ Gα ปล่อย GDP แล้วจับ GTP","Phosphodiesterase เปลี่ยน GTP เป็น GMP"],"a":0,"e":"G protein มี GTPase activity","s":"สไลด์ 159, 161","t":"ana"},
{"sec":"Gα subunits","q":"ข้อใดไม่ใช่หน้าที่ของ Gαq","o":["กระตุ้น adenylyl cyclase ให้สร้าง cAMP","กระตุ้น phospholipase C ให้ตัด PIP₂","ทำให้ IP₃ และ DAG เพิ่มขึ้น","ทำให้ Ca²⁺ ถูกปล่อยจาก ER"],"a":0,"e":"⭐ อาจารย์ใบ้ (#19) · Gαq → PLC → IP₃ + DAG; การเพิ่ม cAMP เป็นของ Gαs","s":"สไลด์ 165","t":"ana"},
{"sec":"Gα subunits","q":"Muscarinic ACh receptor ที่ heart และ α₂-adrenergic receptor จับกับ G protein ชนิดใด","o":["Gαi","Gαs","Gαq","Gαo"],"a":0,"e":"M2 และ α₂ → Gαi → cAMP ลด → หัวใจช้าลง/หลั่ง NE น้อยลง · β → Gαs · α₁, M1, M3 → Gαq","s":"สไลด์ 168","t":"rec"},
{"sec":"Gα subunits","q":"α₁-adrenergic receptor ทำงานผ่าน second messenger ใด","o":["IP₃ และ DAG","cAMP ที่เพิ่มขึ้น","cAMP ที่ลดลง","cGMP ที่เพิ่มขึ้น"],"a":0,"e":"α₁ → Gαq → PLC ตัด PIP₂ เป็น IP₃ (ปล่อย Ca²⁺) + DAG (เปิด PKC) · cAMP เป็นของ β และ α₂","s":"สไลด์ 168","t":"rec"},
{"sec":"cAMP","q":"ยาที่ยับยั้ง phosphodiesterase จะมีผลอย่างไรต่อ cell","o":["cAMP เพิ่มขึ้น","cAMP ลดลง","ATP เพิ่มขึ้น","5′-AMP เพิ่มขึ้น"],"a":0,"e":"⭐ อาจารย์ใบ้ (#20) · PDE เปลี่ยน cAMP → 5′-AMP","s":"สไลด์ 170, 172","t":"app"},
{"sec":"cAMP","q":"Theophylline ช่วยผู้ป่วยหอบหืดเพราะเหตุใด","o":["ยับยั้ง PDE ทำให้ cAMP สูงขึ้น bronchi ขยาย","กระตุ้น PDE ทำให้ cAMP สูงขึ้น bronchi ขยาย","ยับยั้ง PDE ทำให้ cAMP ลดลง bronchi ขยาย","กระตุ้น β₂ receptor ทำให้ cAMP สูงขึ้น bronchi ขยาย"],"a":0,"e":"PDE ทำลาย cAMP → ยับยั้ง PDE cAMP จึงค้างสูง → bronchi คลาย · ข้อมูลเสริม: กระตุ้น β₂ เป็นกลไกของ salbutamol","s":"สไลด์ 172","t":"app"},
{"sec":"cAMP","q":"cAMP กระตุ้น enzyme ใดโดยตรง","o":["Protein kinase A","Protein kinase C","Protein kinase G","CaM kinase"],"a":0,"e":"cAMP-dependent protein kinase = PKA","s":"สไลด์ 170","t":"rec"},
{"sec":"cAMP","q":"Protein phosphatase ทำหน้าที่ใด","o":["ตัด phosphate ออกจาก target protein","เติม phosphate ให้ target protein","ตัด phosphate ออกจาก cAMP","ย้าย phosphate จาก ATP ไป target protein"],"a":0,"e":"Phosphatase dephosphorylates","s":"สไลด์ 176","t":"rec"},
{"sec":"IP₃/DAG","q":"DAG ร่วมกับ Ca²⁺ กระตุ้น enzyme ใด","o":["Protein kinase C","Protein kinase A","Protein kinase G","CaM kinase"],"a":0,"e":"DAG อยู่ใน membrane + Ca²⁺ จาก IP₃ → PKC · PKA ใช้ cAMP · PKG ใช้ cGMP · CaM kinase ใช้ Ca²⁺–calmodulin","s":"สไลด์ 165, 179","t":"rec"},
{"sec":"Ca²⁺","q":"ข้อใดเป็นกลไกนำ Ca²⁺ ออกนอก cell","o":["Na⁺/Ca²⁺ exchanger และ Ca²⁺ pump บน plasma membrane","Ca²⁺ pump บน ER และ Ca²⁺ pump บน plasma membrane","Na⁺/Ca²⁺ exchanger บน plasma membrane และ Ca²⁺ pump บน ER","Ca²⁺ pump บน plasma membrane และการเก็บใน mitochondria"],"a":0,"e":"⭐ อาจารย์ใบ้ (#22) · ข้อ 1–2 บน plasma membrane เท่านั้นที่นำออกนอก cell","s":"สไลด์ 183","t":"ana"},
{"sec":"Ca²⁺","q":"Ca²⁺ จับกับ protein ใดแล้วทำให้ skeletal muscle หดตัว","o":["Troponin C","Calmodulin","Troponin T","Tropomyosin"],"a":0,"e":"Ca²⁺ + troponin C → muscle contraction","s":"สไลด์ 179","t":"rec"},
{"sec":"Sensory","q":"เมื่อแสงกระตุ้น rhodopsin ใน rod cell จะเกิดผลใด","o":["Gαt กระตุ้น PDE → cGMP ลด → channel ปิด → hyperpolarization","Gαt กระตุ้น PDE → cGMP ลด → channel เปิด → depolarization","Gαt ยับยั้ง PDE → cGMP เพิ่ม → channel เปิด → depolarization","Gαt กระตุ้น AC → cAMP เพิ่ม → channel ปิด → hyperpolarization"],"a":0,"e":"แสง → rhodopsin → Gαt → PDE ตัด cGMP → cation channel ปิด → hyperpolarize · เซลล์รับแสงทำงานตรงข้ามกับ neuron ทั่วไป","s":"สไลด์ 185–186","t":"app"},
{"sec":"Sensory","q":"Olfactory receptor ทำให้ neuron depolarize ได้อย่างไร","o":["Gαolf → AC → cAMP เปิด cation channel ให้ Na⁺ เข้า","Gαolf → AC → cAMP เปิด cation channel ให้ K⁺ ออก","Gαolf → PDE → cGMP ลด cation channel ปิด","Gαolf → PLC → IP₃ เปิด cation channel ให้ Na⁺ เข้า"],"a":0,"e":"กลิ่น → Gαolf → AC → cAMP เปิด channel → Na⁺ เข้า → depolarize · การเห็นใช้ cGMP และปิด channel แทน","s":"สไลด์ 184","t":"rec"},
{"sec":"RTK","q":"Insulin receptor จัดเป็น receptor ชนิดใด","o":["Receptor tyrosine kinase","Tyrosine kinase-associated receptor","G protein-coupled receptor","Receptor serine/threonine kinase"],"a":0,"e":"⭐ อาจารย์ใบ้ (#23) · Insulin receptor มี tyrosine kinase ในตัว · ถ้าต้องยืม JAK = tyrosine kinase-associated","s":"สไลด์ 191","t":"rec"},
{"sec":"RTK","q":"ข้อใดเกิดขึ้นเป็นลำดับแรกหลัง ligand จับ RTK","o":["Receptor dimerization แล้ว autotransphosphorylation","Autotransphosphorylation แล้ว receptor dimerization","Grb2 จับ phosphotyrosine แล้ว SOS กระตุ้น Ras","Receptor dimerization แล้ว JAK phosphorylate receptor"],"a":0,"e":"Ligand → dimerization → autophosphorylation at tyrosine","s":"สไลด์ 192","t":"rec"},
{"sec":"RTK","q":"RTK กระตุ้น Ras ผ่าน Grb2 และ SOS จากนั้น Ras จะกระตุ้นต่อที่ใด","o":["MAP kinase cascade","JAK-STAT cascade","Phospholipase C","Protein kinase A"],"a":0,"e":"⭐ อาจารย์ใบ้ (#24) · Ras → MAP kinase","s":"สไลด์ 194–196","t":"rec"},
{"sec":"RTK","q":"SOS ทำหน้าที่ใดใน Ras pathway","o":["เป็น GEF ให้ Ras ปล่อย GDP และจับ GTP","เป็น GAP ให้ Ras สลาย GTP เป็น GDP","เป็น adaptor ที่จับ phosphotyrosine","เป็น GEF ให้ Ras ปล่อย GTP และจับ GDP"],"a":0,"e":"Ras GEF (SOS); Grb2 = adaptor","s":"สไลด์ 194","t":"ana"},
{"sec":"JAK-STAT","q":"ใน tyrosine kinase-associated receptor (เช่น receptor ของ growth hormone) ส่วนใดเป็น tyrosine kinase","o":["JAK","STAT","Grb2","Receptor เอง"],"a":0,"e":"⭐ อาจารย์ใบ้ (#25) · Receptor นี้ไม่มี kinase ในตัว จึงใช้ JAK ที่เกาะอยู่ → เติม phosphate ให้ STAT → ไปที่ nucleus","s":"สไลด์ 197–200","t":"rec"},
{"sec":"Guanylyl cyclase","q":"Nitric oxide ทำให้ smooth muscle ของ blood vessel คลายตัวผ่านกลไกใด","o":["กระตุ้น soluble guanylyl cyclase ทำให้ cGMP เพิ่มขึ้น","กระตุ้น receptor guanylyl cyclase ทำให้ cGMP เพิ่มขึ้น","กระตุ้น soluble guanylyl cyclase ทำให้ cGMP ลดลง","ยับยั้ง phosphodiesterase ทำให้ cGMP เพิ่มขึ้น"],"a":0,"e":"⭐ อาจารย์ใบ้ (#26) · NO ผ่าน membrane ไปหา soluble GC ใน cytoplasm → cGMP สูง → คลายตัว · Receptor GC เป็นของ ANP","s":"สไลด์ 202–203","t":"app"},
{"sec":"Guanylyl cyclase","q":"ANP และ BNP มีผลอย่างไร","o":["Vasodilation และเพิ่มการขับ Na⁺ และน้ำทาง kidney","Vasodilation และลดการขับ Na⁺ และน้ำทาง kidney","Vasoconstriction และเพิ่มการขับ Na⁺ และน้ำทาง kidney","Vasoconstriction และลดการขับ Na⁺ และน้ำทาง kidney"],"a":0,"e":"ANP/BNP หลั่งเมื่อหัวใจถูกยืด → receptor GC → cGMP → หลอดเลือดขยาย + ขับ Na⁺ และน้ำ → BP ลด","s":"สไลด์ 201","t":"rec"},
{"sec":"Nuclear receptor","q":"ข้อใดเป็นลักษณะของ nuclear receptor","o":["เป็น transcription factor และทำงานเป็น dimer","เป็น transcription factor และทำงานเป็น tetramer","เป็น tyrosine kinase และทำงานเป็น dimer","เป็น second messenger และทำงานใน nucleus"],"a":0,"e":"⭐ อาจารย์ใบ้ (#16) · Hormone ที่ละลายไขมันเข้าไปจับ → จับคู่เป็น dimer → เกาะ DNA เปิดยีน · ผลช้าแต่อยู่นาน","s":"สไลด์ 151, 204","t":"rec"},
{"sec":"Nuclear receptor","q":"Glucocorticoid receptor ในสภาวะ inactive เป็นอย่างไร","o":["จับกับ inhibitory protein และถูกปล่อยเมื่อ ligand จับ","จับกับ inhibitory protein และถูกปล่อยเมื่อถูก phosphorylate","จับกับ RXR บน DNA และทำงานเมื่อ ligand จับ","จับกับ DNA แบบ homodimer รอ ligand มาจับ"],"a":0,"e":"Inactive receptor bound to inhibitory protein (e.g. hsp90)","s":"สไลด์ 208–209","t":"ana"},
{"sec":"Nuclear receptor","q":"Receptor ใดจับเป็น heterodimer กับ RXR","o":["Vitamin D receptor (VDR)","Glucocorticoid receptor (GR)","Mineralocorticoid receptor (MR)","Androgen receptor (AR)"],"a":0,"e":"VDR, THR, RAR, FXR, LXR, PPAR /RXR","s":"สไลด์ 206","t":"rec"}
];
