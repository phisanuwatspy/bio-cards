window.CH={id:"bf07",no:"7",title:"DNA · RNA · Protein synthesis",h1:"<span>DNA · RNA · Protein</span> synthesis",
sub:"Central dogma · DNA replication · mutation & repair · transcription · translation · การควบคุมยีนและ operon",
src:"Week 6-7 · กรดนิวคลีอิก / การสังเคราะห์ DNA RNA และโปรตีน",pages:79,accent:"#13606E",
topics:[
{id:"dogma",t:"Central dogma",h:"Central dogma: ทางไหลของข้อมูลพันธุกรรม",lede:"DNA → RNA → Protein · มีเส้นทางย้อนกลับในไวรัสบางชนิด",b:[
 {k:"flow",h:"5 เส้นทาง",s:"28",nodes:[
  ["DNA replication","DNA → DNA","จำลอง DNA ก่อนเซลล์แบ่งตัว","28"],
  ["Transcription","DNA → RNA","ถอดรหัส DNA เป็น RNA","28"],
  ["Translation","RNA → Protein","แปลรหัส mRNA เป็น polypeptide ที่ ribosome","28"],
  ["Reverse transcription","RNA → DNA","ใช้ <b>reverse transcriptase</b> ในไวรัส (retrovirus) ได้ cDNA","28, 50"],
  ["RNA replication","RNA → RNA","ใช้ <b>RNA replicase</b> · bacteriophage / RNA virus","28, 51"]]},
 {k:"note",h:"Reverse transcription & RNA replication",s:"50–51",t:"<b>Reverse transcription</b>: สังเคราะห์ DNA จาก RNA template ด้วย reverse transcriptase (RT) ได้ <b>complementary DNA (cDNA)</b> · RNA tumor virus สร้าง cDNA แล้ว integrate เข้า DNA ของ host · retrovirus มี RNA เป็นสารพันธุกรรม<br><b>RNA replication</b>: สังเคราะห์ RNA จาก RNA template ด้วย <b>RNA replicase</b> พบใน bacteriophage / RNA virus"},
 {k:"ana",t:"DNA = ตำราต้นฉบับในห้องสมุด (ห้ามยืมออก) · mRNA = สำเนาถ่ายเอกสารที่พกไปครัว · ribosome = พ่อครัวที่อ่านสูตร (codon) แล้วหยิบวัตถุดิบ (amino acid) จาก tRNA มาปรุงเป็นอาหาร (protein) [ข้อมูลเสริม]"}
]},
{id:"rep",t:"DNA replication",h:"DNA replication: จำลองแบบ semiconservative",lede:"⭐ ข้อ 7–12: การสังเคราะห์ใช้อะไรบ้าง · enzyme ที่เกี่ยวข้อง",b:[
 {k:"star",t:"ออกสอบ “DNA, RNA ใช้อะไรในการสังเคราะห์” และ “enzyme ที่เกี่ยวข้อง”"},
 {k:"cards",h:"สิ่งที่ต้องใช้สร้าง DNA",s:"31",items:[
  ["DNA polymerase + Mg²⁺","เอนไซม์สร้าง DNA · Mg²⁺ = cofactor"],["DNA template","สายเดิมเป็นแม่แบบ"],["RNA primer","จุดเริ่มต้นให้ DNA polymerase ต่อ"],["dNTPs","dATP · dTTP · dGTP · dCTP"],["ทิศ 5′ → 3′ เสมอ","เติม nucleotide ที่ปลาย 3′-OH"]]},
 {k:"note",h:"Semiconservative",s:"29–30",t:"1958 Meselson & Stahl ศึกษาใน E. coli พบว่า DNA ลูกแต่ละโมเลกุลมี <b>สายเดิม 1 สาย + สายใหม่ 1 สาย</b> → semiconservative replication"},
 {k:"table",h:"DNA polymerase ของ E. coli",s:"33–35",quiz:true,head:["เอนไซม์","กิจกรรม","หน้าที่หลัก"],rows:[
  ["DNA pol I","3 แบบ: polymerase · 3′→5′ exo · 5′→3′ exo","ซ่อมแซม DNA และ<b>กำจัด RNA primer</b>"],
  ["DNA pol II","2 แบบ: polymerase · 3′→5′ exo","ซ่อมแซม DNA"],
  ["DNA pol III","2 แบบ: polymerase · 3′→5′ exo","<b>สร้าง DNA สายใหม่</b>"]]},
 {k:"cards",h:"กิจกรรมของ nuclease",s:"35",items:[
  ["3′→5′ exonuclease","ตัด nucleotide ทีละตัวจากปลาย 3′ · เอาตัวที่เข้าคู่ผิดออก = <b>proofreading</b>"],
  ["5′→3′ exonuclease","ตัดจากปลาย 5′ ทีละหน่วยหรือหลายหน่วย · ตัด RNA primer & ซ่อม = <b>excision-repair</b>"]]},
 {k:"flow",h:"ขั้นตอน replication",s:"36–39",nodes:[
  ["DnaA จับ oriC","initiation","DnaA จับจุดเริ่มต้น (oriC) ทำให้เกลียวเปิด","36"],
  ["Helicase (DnaB)","คลายเกลียว","แยกสาย DNA → replication fork","36"],
  ["DNA gyrase","topoisomerase II","คลายเกลียวที่เป็นปม (supercoil) เหนือ replication fork","36"],
  ["SSB","single-strand binding protein","จับ DNA สายเดี่ยว ไม่ให้กลับไปเป็นเกลียวคู่","36"],
  ["Primase","สร้าง RNA primer","RNA สายสั้น 10–60 nucleotide · สร้างในทิศ 5′→3′","36"],
  ["DNA pol III","leading + lagging","leading strand สร้างต่อเนื่อง · lagging strand สร้างเป็น <b>Okazaki fragments</b> (~1,000–2,000 nt) ร่วมกับ primosome (primase + helicase)","37–38"],
  ["DNA pol I","ตัด primer","5′→3′ exonuclease ตัด ribonucleotide ของ primer และเติม dNTP เข้าที่ช่องว่าง","38"],
  ["DNA ligase","เชื่อมรอยต่อ","เชื่อมช่องว่างระหว่าง DNA สายสั้น","38"],
  ["Termination","E. coli DNA เป็นวงปิด","replication fork สองทางมาพบกัน = สิ้นสุด","39","จบ","gain"]]},
 {k:"match",h:"จับคู่ enzyme กับงาน",pairs:[["Helicase","แยกสาย DNA เกิด replication fork"],["DNA gyrase","คลาย supercoil เหนือ fork"],["SSB","กันสายเดี่ยวกลับมาจับกัน"],["Primase","สร้าง RNA primer"],["DNA ligase","เชื่อม Okazaki fragments"],["DNA pol III","สร้างสายใหม่"]]},
 {k:"table",h:"DNA polymerase ของ eukaryote",s:"40",head:["ชนิด","หน้าที่"],rows:[["α และ δ","สร้าง DNA สายใหม่"],["β","ซ่อมแซม DNA"],["γ","สร้าง DNA ใน mitochondria"],["ε","(มีในรายชื่อบนสไลด์)"]]},
 {k:"ana",t:"Lagging strand เหมือนทาสีถอยหลังบนทางเดินที่ค่อยๆ เปิดทีละช่วง: ต้องเริ่มใหม่ทีละท่อน (Okazaki fragment) แล้วค่อยเอาเทปกาว (ligase) ต่อ [ข้อมูลเสริม]"}
]},
{id:"mut",t:"Mutation & repair",h:"DNA damage · mutation · repair",b:[
 {k:"list",h:"สาเหตุความเสียหายของ DNA",s:"41",items:["แรงกล → บิด งอ หัก","X-rays, γ-rays, ionized radicals","Activated oxygen","UV light → <b>thymine dimer</b>","Intercalation, cross-link จากสารแปลกปลอม (สารเคมี, ยา)","ความผิดพลาดของ replication","DNA สลายเอง (สูญเสียเบส)"]},
 {k:"sort",h:"จำแนก base substitution",q:"การเปลี่ยนเบสนี้เป็นแบบใด",bins:["Transition","Transversion"],items:[["A → G",0,"purine → purine"],["C → T",0,"pyrimidine → pyrimidine"],["A → T",1,"purine → pyrimidine"],["G → C",1,"purine → pyrimidine"],["T → C",0,"pyrimidine → pyrimidine"],["C → A",1,"pyrimidine → purine"]]},
 {k:"table",h:"Gene mutation",s:"42–43",quiz:true,head:["ชนิด","ผล"],rows:[
  ["Missense","base substitution → codon แปลเป็น amino acid อื่น → โปรตีนผิดปกติ"],
  ["Nonsense","codon กลายเป็น <b>stop codon</b> → polypeptide สั้นลง (truncated)"],
  ["Silent","ยังได้ amino acid เดิม เช่น AAA (Lys) → AAG (Lys)"],
  ["Frameshift","deletion / insertion → กรอบการอ่านเลื่อน"]]},
 {k:"note",h:"DNA repair",s:"44",t:"ตัวอย่าง: <b>nucleotide-excision repair</b> และ <b>base-excision repair</b> (ตัดส่วนเสียออกแล้วเติมใหม่)"}
]},
{id:"tx",t:"Transcription",h:"Transcription: DNA → RNA",lede:"⭐ ข้อเขียน: การสังเคราะห์ transcription / translation",b:[
 {k:"cards",h:"สิ่งที่ต้องใช้",s:"45",items:[["RNA polymerase + Mg²⁺","เอนไซม์สร้าง RNA"],["DNA template","ใช้ DNA สายเดียวเป็นแม่แบบ"],["NTPs","ATP · UTP · GTP · CTP"],["ทิศ 5′ → 3′","<b>ไม่ต้องใช้ primer</b>"]]},
 {k:"table",h:"สองสายของ DNA",s:"45",head:["สาย","ชื่ออื่น","ลักษณะ"],rows:[["Template strand","non-coding / antisense","เป็นแม่แบบให้ RNA polymerase"],["Non-template strand","coding / sense","ลำดับเบสเหมือน RNA ที่สร้าง แต่ U แทน T"]]},
 {k:"table",h:"RNA polymerase",s:"47",quiz:true,head:["เซลล์","ชนิด","สร้าง RNA ใด"],rows:[["E. coli","1 ชนิด · holoenzyme α₂ββ′ωσ","ทุกชนิด"],["Eukaryote","RNA pol I","rRNA (5.8S, 18S, 28S)"],["Eukaryote","RNA pol II","mRNA"],["Eukaryote","RNA pol III","tRNA, rRNA (5S)"]]},
 {k:"flow",h:"3 ขั้นตอน",s:"47–49",v:false,nodes:[
  ["Initiation","จับ promoter","RNA polymerase holoenzyme จับ promoter · E. coli: TATA (Pribnow box) · eukaryote: TATA (Goldberg-Hogness box)","47"],
  ["Elongation","สร้างสาย","RNA polymerase เคลื่อนบน template ทิศ 3′→5′ · RNA ยาวออกทิศ 5′→3′ (เติมที่ปลาย 3′)","48"],
  ["Termination","หยุด","ρ-dependent: โปรตีน ρ จับ RNA ทำให้หยุด · ρ-independent: hairpin loop GC สูง ตามด้วย U 4–8 ตัว","49","2 แบบ"]]},
 {k:"calc",type:"dna",h:"ลอง: DNA template → mRNA → protein"},
 {k:"ana",t:"Promoter = ป้ายรถเมล์ที่ RNA polymerase ต้องมาจอด (TATA box) ถ้ามีรถจอดขวาง (repressor ที่ operator) ก็ออกรถไม่ได้ [ข้อมูลเสริม]"}
]},
{id:"tl",t:"Translation",h:"Translation: mRNA → Protein",b:[
 {k:"flow",h:"3 ขั้นตอนที่ ribosome",s:"53–55",nodes:[
  ["Initiation","small subunit + mRNA","small subunit จับ mRNA · aminoacyl-tRNA ตัวแรกเข้าที่ <b>P site</b> ตรง codon AUG · large subunit มาประกบ · ใช้พลังงาน <b>GTP</b>","53"],
  ["Elongation: เข้า A site","aminoacyl-tRNA ตัวถัดไป","aminoacyl-tRNA ใหม่เข้าจับที่ <b>A site</b>","53"],
  ["สร้าง peptide bond","P → A","tRNA ที่ P site ส่งสาย polypeptide มาต่อกับ amino acid ของ tRNA ที่ A site ด้วย peptide bond","53"],
  ["Translocation","เลื่อน 1 codon","ribosome เลื่อนไป 1 codon · A เดิม → P · P เดิม → E · tRNA ว่างออกจาก E site","54"],
  ["Termination","stop codon ที่ A site","release factors (RFs) จับ stop codon → peptidyl transferase เติม H₂O ที่ carboxyl end → polypeptide หลุด","55","จบ","gain"]]},
 {k:"mcq",items:[
  {q:"mRNA 5′-AUG GCA UGG UAA-3′ จะได้กรดอะมิโนกี่ตัว",o:["3","4","2","1"],a:0,e:"AUG (Met) GCA (Ala) UGG (Trp) แล้วหยุดที่ UAA",s:"17, 56"},
  {q:"aminoacyl-tRNA ตัวแรก (Met) เข้าที่ไซต์ใด",o:["P site","A site","E site","Operator"],a:0,e:"ตัวแรกเข้า P site ตรง AUG ตัวต่อไปเข้า A site",s:"53"}]},
 {k:"warn",t:"ตัวแรกเข้าที่ <b>P site</b> ส่วนตัวถัดไปทุกตัวเข้าที่ <b>A site</b> — จุดสับสนบ่อย",s:"53"}
]},
{id:"reg",t:"การควบคุมยีน",h:"การควบคุมการทำงานของยีน",b:[
 {k:"table",h:"3 ระดับ",s:"61",head:["ระดับ","วิธี"],rows:[["เอนไซม์/โปรตีน","Activation & Inhibition"],["ยีน","Induction & Repression"],["เซลล์ & อวัยวะ","กระตุ้นด้วย hormone"]]},
 {k:"cards",s:"62",items:[["Gene expression","ยีนทำงานจนสร้างโปรตีน ผ่าน transcription และ translation → ควบคุมได้ 2 ระดับ: transcriptional & translational control","62"],["Constitutive gene","สร้างผลผลิตตลอดเวลา","62"],["Inducible gene","สร้างเมื่อร่างกายต้องการ","62"]]}
]},
{id:"op",t:"Operon ⭐",h:"Operon: lac & trp",lede:"⭐ ข้อ 13–15 และข้อเขียน 3 คะแนน: lac operon เมื่อสภาวะปกติ vs มี repressor",b:[
 {k:"star",t:"ข้อเขียน: อธิบายการทำงานของ lac operon ในสภาวะปกติ และเมื่อ repressor เข้ามาเกี่ยวข้อง"},
 {k:"cards",h:"ส่วนประกอบ operon",s:"63",items:[["Structural genes","สร้างเอนไซม์"],["Regulatory gene (i)","สร้าง <b>repressor</b>"],["Promoter (P)","ที่ RNA polymerase จับ"],["Operator (O)","ที่ repressor จับ"]]},
 {k:"table",h:"2 แบบของการควบคุม",s:"64–65",quiz:true,head:["","Induction control","Repression control"],rows:[["ตัวอย่าง","lac operon","trp operon"],["ชนิด","Catabolic (ย่อยสลาย lactose)","Anabolic (สร้าง tryptophan)"],["Repressor","จับ O ได้เอง → ปิด · <b>inducer</b> ดึงออก → เปิด","จับ O ไม่ได้เอง ต้องมี <b>co-repressor</b>"],["สารควบคุม","allolactose (inducer)","tryptophan (co-repressor)"]]},
 {k:"calc",type:"operon",h:"ลองเปิด–ปิด operon"},
 {k:"table",h:"ยีนของ lac operon",s:"69",head:["ยีน","เอนไซม์","หน้าที่"],rows:[["lacZ","β-galactosidase","ตัด lactose → glucose + galactose"],["lacY","galactoside permease","pump lactose เข้าเซลล์"],["lacA","galactoside transacetylase","ช่วยในการตัด lactose"]]},
 {k:"flow",h:"lac operon: 4 สถานการณ์",s:"70–74",num:false,nodes:[
  ["Glucose มี · lactose ไม่มี","ปิด","lacI สร้าง repressor จับ operator → RNA pol จับ promoter ไม่ได้ → ไม่มี transcription → ไม่มีเอนไซม์ 3 ชนิด","70","OFF","hot"],
  ["Glucose หมด · lactose มี","เปิดเต็มที่","allolactose (inducer) + repressor → complex หลุดจาก O · glucose ต่ำ → cAMP สูง → CAP-cAMP จับ promoter ช่วย RNA pol → transcription มาก","71–74","ON","gain"],
  ["Glucose มี · lactose มี","เปิดน้อย","repressor หลุดแล้ว แต่ glucose สูง → cAMP ต่ำ → CAP หลุดจาก promoter (catabolite repression) [ข้อมูลเสริม: การผสมสองเงื่อนไข]","74"],
  ["Glucose หมด · lactose ไม่มี","ปิด","repressor ยังจับ O แม้ CAP-cAMP จะพร้อม","70, 74","OFF","hot"]]},
 {k:"flow",h:"trp operon",s:"75–79",num:false,nodes:[
  ["ส่วนประกอบ","trpR · trpP · trpO","regulatory sequences trpR, trpP, trpO · structural genes 5 ตัว trpE D C B A · leader (trpL) + attenuator อยู่ระหว่าง P/O กับ trpE","75"],
  ["Trp ต่ำ → เปิด","operator ว่าง","aporepressor monomer (inactive) ไม่จับ trpO → RNA pol จับ trpP → transcription → enzymes สร้าง tryptophan","76","ON","gain"],
  ["Trp สูง → ปิด","co-repressor","tryptophan จับ aporepressor (อย่างละ 2 หน่วย) → dimer = repressor จับ operator → ไม่มี transcription","77","OFF","hot"],
  ["Attenuation (trp สูง)","2 hairpins","ribosome หยุดที่ stop codon ของ leader แล้วหลุด → attenuator ทำ 2 hairpins → RNA pol หยุดก่อนถึง trpE (premature termination)","78–79"],
  ["Attenuation (trp ต่ำ)","1 hairpin","ribosome ชะงักที่ leader → ทำ 1 hairpin (anti-terminator) → RNA pol ผ่านตลอด operon","78"]]},
 {k:"ana",t:"lac operon = ไฟอัตโนมัติในห้องครัว: <b>repressor</b> คือสวิตช์ปิดค้างไว้ · <b>lactose (allolactose)</b> มาถึงเหมือนมีคนเดินเข้าครัว ไฟเลยติด · <b>CAP-cAMP</b> คือปุ่มเร่งความสว่าง กดเฉพาะตอนอาหารหลัก (glucose) หมด [ข้อมูลเสริม]"}
]}
],
lessons:[
{t:"Central dogma",s:"28",pts:["1 DNA replication · 2 Transcription · 3 Translation","4 Reverse transcription (reverse transcriptase → cDNA, retrovirus)","5 RNA replication (RNA replicase, RNA virus)"],q:{q:"เอนไซม์ที่ retrovirus ใช้สร้าง DNA จาก RNA คือ",o:["Reverse transcriptase","RNA replicase","DNA ligase","Primase"],a:0,e:"RT ได้ cDNA"}},
{t:"สิ่งที่ใช้สร้าง DNA",s:"29–31",star:"DNA, RNA ใช้อะไรในการสังเคราะห์",pts:["DNA polymerase + Mg²⁺ · DNA template · <b>RNA primer</b> · dATP dTTP dGTP dCTP","สร้าง 5′→3′ เสมอ","Semiconservative (Meselson & Stahl 1958)"],q:{q:"ข้อใดจำเป็นต่อ DNA replication แต่<b>ไม่</b>จำเป็นต่อ transcription",o:["RNA primer","Mg²⁺","DNA template","ทิศทาง 5′→3′"],a:0,e:"RNA polymerase ไม่ต้องใช้ primer"}},
{t:"DNA polymerase I, II, III",s:"33–35",pts:["pol I: 3 กิจกรรม → ซ่อม + ตัด RNA primer","pol II: polymerase + 3′→5′ exo → ซ่อม","pol III: polymerase + 3′→5′ exo → สร้างสายใหม่","3′→5′ exo = proofreading · 5′→3′ exo = excision-repair"],q:{q:"DNA polymerase ใดมี 5′→3′ exonuclease ใช้ตัด RNA primer",o:["DNA pol I","DNA pol II","DNA pol III","RNA polymerase"],a:0,e:"pol I มีครบ 3 กิจกรรม"}},
{t:"ขั้นตอน replication",s:"36–39",pts:["Initiation: DnaA จับ oriC · Helicase แยกสาย → replication fork","Elongation: gyrase คลาย supercoil · SSB · primase สร้าง primer · pol III","Leading ต่อเนื่อง · Lagging เป็น Okazaki fragments → pol I ตัด primer → ligase เชื่อม","Termination: E. coli DNA วงปิด fork มาพบกัน"],q:{q:"เอนไซม์ที่เชื่อม Okazaki fragments คือ",o:["DNA ligase","Helicase","Primase","DNA gyrase"],a:0,e:"ligase เชื่อมช่องว่าง"}},
{t:"Eukaryotic DNA polymerase",s:"40",pts:["α & δ สร้างสายใหม่","β ซ่อมแซม","γ สร้าง DNA ใน mitochondria"],q:{q:"DNA polymerase ใดทำงานใน mitochondria",o:["γ","α","β","δ"],a:0,e:"pol γ"}},
{t:"Mutation",s:"41–43",pts:["UV → thymine dimer","Transition: purine↔purine / pyrimidine↔pyrimidine · Transversion: purine↔pyrimidine","Frameshift: insertion / deletion","Missense · Nonsense (→ stop) · Silent (AAA→AAG ยังเป็น Lys)"],q:{q:"การเปลี่ยน codon UAC (Tyr) เป็น UAA เป็น mutation แบบใด",o:["Nonsense","Missense","Silent","Transition ที่ไม่มีผล"],a:0,e:"UAA = stop codon"}},
{t:"Transcription",s:"45–49",star:"ข้อเขียน transcription/translation",pts:["RNA polymerase + Mg²⁺ · DNA template · ATP UTP GTP CTP · 5′→3′ · ไม่ใช้ primer","Template = non-coding/antisense · coding strand เหมือน RNA (U แทน T)","Eukaryote: pol I rRNA · pol II mRNA · pol III tRNA, 5S","Promoter TATA (Pribnow / Goldberg-Hogness)","Termination: ρ-dependent / ρ-independent (hairpin GC + U 4–8)"],q:{q:"RNA polymerase ใดของ eukaryote สร้าง mRNA",o:["RNA pol II","RNA pol I","RNA pol III","DNA pol α"],a:0,e:"pol II → mRNA"}},
{t:"Translation",s:"52–55",pts:["Initiation: small subunit + mRNA · Met-tRNA ที่ P site (AUG) · large subunit · GTP","Elongation: aa-tRNA เข้า A site → peptide bond → ribosome เลื่อน 1 codon (A→P, P→E)","Termination: stop codon → release factors → peptidyl transferase เติม H₂O → polypeptide หลุด"],q:{q:"เมื่อถึง stop codon สิ่งใดเข้าจับที่ A site",o:["Release factor","tRNA ตัวใหม่","Repressor","Primase"],a:0,e:"RFs จับ stop codon"}},
{t:"การอ่านรหัส",s:"17, 59–60",pts:["DNA template 3′→5′ → mRNA 5′→3′ (A→U, T→A, G→C, C→G)","อ่านจาก AUG ทีละ 3 เบส จนเจอ stop","ตัวอย่างสไลด์: 3′-TAC AGC CGC TAG AAC CAG CGT CAC TCT ATT GCC-5′ → Met-Ser-Ala-Ile-Leu-Val-Ala-Val-Arg = 9 ตัว"],q:{q:"DNA template 3′-TAC GGA ATT-5′ ได้ mRNA ใด",o:["5′-AUG CCU UAA-3′","5′-UAC GGA AUU-3′","5′-ATG CCT TAA-3′","3′-AUG CCU UAA-5′"],a:0,e:"จับคู่แล้วใช้ U แทน T"}},
{t:"การควบคุมยีน",s:"61–62",pts:["3 ระดับ: เอนไซม์ (activation/inhibition) · ยีน (induction/repression) · เซลล์/อวัยวะ (hormone)","Constitutive gene สร้างตลอด · Inducible gene สร้างเมื่อต้องการ"],q:{q:"Induction และ Repression เป็นการควบคุมระดับใด",o:["ระดับยีน","ระดับเอนไซม์","ระดับฮอร์โมน","ระดับ ribosome"],a:0,e:"ระดับการทำงานของยีน"}},
{t:"Operon",s:"63–65",pts:["Structural genes · regulatory gene (i) สร้าง repressor · Promoter (RNA pol จับ) · Operator (repressor จับ)","Induction control: lac (catabolic) · Repression control: trp (anabolic)","Repressor = allosteric protein: แบบจับ O เอง / แบบต้องมี co-repressor"],q:{q:"Repressor จับที่บริเวณใดของ operon",o:["Operator","Promoter","Structural gene","Regulatory gene"],a:0,e:"repressor จับ operator"}},
{t:"lac operon ⭐",s:"69–74",star:"ข้อเขียน 3 คะแนน: lac operon ปกติ vs มี repressor",pts:["lacZ β-galactosidase · lacY permease · lacA transacetylase","ไม่มี lactose: repressor (lacI) จับ O → ไม่มี transcription","มี lactose: allolactose (inducer) จับ repressor → หลุดจาก O → transcription","Glucose ต่ำ → cAMP สูง → CAP-cAMP จับ promoter → เสริม (positive control)","Glucose สูง → cAMP ต่ำ → catabolite repression"],q:{q:"สารใดเป็น inducer ของ lac operon",o:["Allolactose","Glucose","cAMP","Tryptophan"],a:0,e:"allolactose + repressor → complex หลุดจาก operator"}},
{t:"trp operon",s:"75–79",pts:["trpR, trpP, trpO · structural trpE D C B A · leader trpL + attenuator","Trp ต่ำ: aporepressor inactive → transcription","Trp สูง: trp = co-repressor จับ aporepressor (2 หน่วย) → จับ O → ปิด","Attenuation: trp สูง → 2 hairpins → premature termination"],q:{q:"ในภาวะ tryptophan สูง tryptophan ทำหน้าที่ใด",o:["Co-repressor","Inducer","Activator ของ RNA pol","Structural gene product ที่ต้องสร้างเพิ่ม"],a:0,e:"trp จับ aporepressor เป็น repressor"}}
]};
window.HLK={en:["semiconservative","DNA polymerase","RNA primer","primase","helicase","DNA gyrase","SSB","Okazaki fragments","DNA ligase","proofreading","exonuclease","transition","transversion","frameshift","missense","nonsense","silent","RNA polymerase","promoter","operator","repressor","inducer","co-repressor","allolactose","CAP-cAMP","attenuation","release factors","reverse transcriptase","cDNA","template strand","coding strand"],th:[]};
