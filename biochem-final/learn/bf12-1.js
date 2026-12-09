window.CH={id:"bf12",no:"12",title:"Amino acid metabolism",h1:"<span>Amino acid</span> metabolism",
sub:"การย่อยโปรตีน · deamination · ขนส่ง NH₃ · urea cycle · การสลาย 5 กลุ่ม · glucogenic/ketogenic · การสังเคราะห์ · สารชีวภาพจาก amino acid · โรค",
src:"Week 12 · เมทาบอลิซึมของกรดอะมิโนและโปรตีน",pages:42,accent:"#1D5F5A",
topics:[
{id:"dig",t:"บทบาท & การย่อย",h:"บทบาทของ amino acid และการย่อยโปรตีน",lede:"⭐ ข้อ 48–58: สร้างอะไรบ้าง · สารที่ใช้สังเคราะห์/ผลจากการย่อยสลาย · โรค",b:[
 {k:"cards",h:"บทบาท",s:"2",items:[["Protein monomer","หน่วยย่อยของโปรตีน"],["Energy metabolites","ให้พลังงาน"],["สารตั้งต้น","สร้าง glucose และ fatty acid"],["Biological compounds","Heme, GSH, histamine, nucleotide"]]},
 {k:"flow",h:"การกระตุ้น zymogen",s:"3–4",nodes:[["Pepsinogen → Pepsin","H⁺ (HCl)","กระเพาะ: HCl ทำ acid denaturation และเปลี่ยน pepsinogen → pepsin · pepsin = primary proteolytic enzyme","3–4"],["Trypsinogen → Trypsin","enterokinase","ลำไส้เล็ก: enterokinase ตัด trypsinogen → trypsin + hexapeptide","4"],["Chymotrypsinogen → Chymotrypsin","trypsin","trypsin กระตุ้น chymotrypsinogen → chymotrypsin + 2 dipeptide","4"],["Peptide → amino acid","aminopeptidase","ลำไส้เล็กย่อยต่อจนเป็น amino acid · ดูดซึมได้ทั้งในรูป di-, tripeptide","3, 11"]]},
 {k:"table",h:"จุดตัดของเอนไซม์",s:"4",quiz:true,head:["Enzyme","ตัดที่"],rows:[["Trypsin","Lys, Arg (ด้าน C)"],["Chymotrypsin","Phe, Trp, Tyr (ด้าน C)"],["Pepsin","Phe, Trp, Tyr (ด้าน N), Leu, Glu, Gln"],["Carboxypeptidase","ปลาย C"],["Aminopeptidase","ปลาย N"]]},
 {k:"ana",t:"Trypsin ชอบ <b>บวก</b> (Lys, Arg มีประจุบวก) · Chymotrypsin ชอบ <b>วงแหวนใหญ่</b> (Phe, Trp, Tyr aromatic) เหมือนกรรไกรที่ตัดได้เฉพาะกระดาษบางสี [ข้อมูลเสริม]"}
]},
{id:"deam",t:"Deamination",h:"การกำจัดหมู่อะมิโน (Deamination)",b:[
 {k:"flow",h:"วิธีกำจัดหมู่อะมิโน",s:"6–10",num:false,nodes:[
  ["1. Transamination","aminotransferase + PLP (B6)","ย้าย α-amino จาก amino acid ไปให้ α-keto acid (ส่วนใหญ่คือ <b>α-ketoglutarate</b> → glutamate) · เกิดใน cytoplasm","6"],
  ["2. Oxidative deamination","glutamate dehydrogenase","glutamate → α-KG + <b>NH₃</b> · ใช้ NAD⁺ หรือ NADP⁺ · ใน mitochondria · ยับยั้ง: GTP, ATP · กระตุ้น: GDP, ADP","8","NH₃","hot"],
  ["Amino acid oxidase","D-amino acid · FAD","D-amino acid + FAD + H₂O → keto acid + NH₃ + FADH₂","9"],
  ["Ser / Thr dehydratase","PLP","ดึงน้ำและกำจัดหมู่อะมิโนของ Ser, Thr","9"],
  ["Glutaminase / Asparaginase","+ H₂O","Gln/Asn + H₂O → Glu/Asp + NH₃","10"]]},
 {k:"table",h:"Aminotransferase ที่สำคัญ",s:"6",quiz:true,head:["เอนไซม์","ปฏิกิริยา"],rows:[["Aspartate aminotransferase (AST)","Aspartate + α-KG ⇌ Oxaloacetate + Glutamate"],["Alanine aminotransferase (ALT)","Alanine + α-KG ⇌ Pyruvate + Glutamate"]]},
 {k:"warn",t:"Transamination <b>ไม่ได้</b>ปล่อย NH₃ แค่ย้ายหมู่อะมิโนไปรวมที่ glutamate · NH₃ อิสระเกิดที่ glutamate dehydrogenase (oxidative deamination)",s:"6, 8"},
 {k:"ana",t:"Transamination = ส่งพัสดุ (–NH₂) จากหลายบ้านมารวมที่ไปรษณีย์ glutamate · oxidative deamination = เปิดกล่องเอา NH₃ ออกไปทิ้ง (urea cycle) [ข้อมูลเสริม]"}
]},
{id:"nh3",t:"ขนส่ง NH₃",h:"การกำจัดและขนส่งแอมโมเนีย",b:[
 {k:"cards",s:"12–13",items:[["จากกล้ามเนื้อ → ตับ","ในรูป <b>Alanine</b> (glucose–alanine cycle)"],["จากกล้ามเนื้อและเนื้อเยื่อ → ตับ","ในรูป <b>Glutamine</b> · glutamine synthetase: Glu + NH₃ + ATP → Gln + ADP + Pi"],["ที่ตับ","glutaminase (ใน mitochondria): Gln + H₂O → Glu + NH₄⁺ → urea"]]},
 {k:"sort",h:"สัตว์นี้ขับ N ในรูปใด",s:"15",bins:["NH₃ (ammoniotelic)","Uric acid (uricotelic)","Urea (ureotelic)"],items:[["ปลา สัตว์น้ำ",0,"ขับ NH₃ ทางเหงือก"],["นก",1,"uric acid"],["สัตว์เลื้อยคลาน",1,"uric acid"],["มนุษย์",2,"urea cycle ในตับ ขับทางปัสสาวะ"],["สัตว์มีกระดูกสันหลังบนบกส่วนใหญ่",2,"ureotelic"]]}
]},
{id:"urea",t:"Urea cycle ⭐",h:"Urea cycle",lede:"เริ่มใน mitochondria ของเซลล์ตับ แล้วต่อใน cytoplasm",b:[
 {k:"flow",h:"6 ขั้นตอน",s:"17–18",cycle:"ornithine กลับเข้า mitochondria",nodes:[
  ["NH₄⁺ + HCO₃⁻ → Carbamoyl phosphate","carbamoyl phosphate synthetase I","ใช้ 2 ATP · ใน mitochondrial matrix","17","−2 ATP · mito","hot"],
  ["+ Ornithine → Citrulline","ornithine transcarbamoylase","ใน mitochondria","17"],
  ["Citrulline ออกสู่ cytoplasm","",""+"citrulline ถูกส่งออกนอก mitochondria","17"],
  ["Citrulline + Aspartate → Argininosuccinate","argininosuccinate synthetase","ต้องใช้ ATP (→ AMP + PPi) · Asp ให้ N ตัวที่ 2","17","−ATP","hot"],
  ["Argininosuccinate → Fumarate + Arginine","argininosuccinate lyase","fumarate → malate → OAA → gluconeogenesis","18"],
  ["Arginine → Urea + Ornithine","arginase","แยก –NH₂ 2 หมู่และ C สุดท้ายเป็น urea · ornithine กลับ mitochondria","18","Urea","gain"]]},
 {k:"note",h:"สมการรวม",s:"16",t:"NH₄⁺ + HCO₃⁻ + Asp + 3ATP → Urea + Fumarate + 2ADP + 2Pi + AMP + PPi"},
 {k:"cards",h:"OAA ที่ได้ (จาก fumarate) ไปได้ 4 ทาง",s:"18",items:[["1","transamination → aspartate"],["2","gluconeogenesis → glucose"],["3","+ acetyl CoA → citrate"],["4","→ pyruvate"]]},
 {k:"ana",t:"Urea cycle = สายพานรีไซเคิล: ornithine เป็นถาดที่วนกลับมา · ใส่ carbamoyl phosphate (N ตัวที่ 1) และ aspartate (N ตัวที่ 2) · สุดสายตัด urea ออกไปทิ้ง [ข้อมูลเสริม]"}
]},
{id:"deg",t:"การสลาย 5 กลุ่ม",h:"Amino acid สลายได้สารตัวกลางอะไร",lede:"⭐ ผลจากการย่อยสลาย",b:[
 {k:"table",s:"19–21",quiz:true,head:["กลุ่ม","Amino acid","ได้เป็น"],rows:[["1","Asp, Asn","Oxaloacetate"],["2","Val, Ile, Met, (Thr)","Succinyl-CoA"],["3","Ala, Ser, Gly, Trp, Cys, (Thr)","Pyruvate"],["4","Lys, Trp, Phe, Tyr, Leu","Acetyl-CoA (acetoacetyl-CoA)"],["5","Glu, Gln, Pro, Arg, His","α-Ketoglutarate"]]},
 {k:"sort",h:"Amino acid นี้สลายได้อะไร",bins:["OAA","Succinyl-CoA","Pyruvate","Acetyl-CoA","α-KG"],items:[["Aspartate",0,"กลุ่ม 1"],["Valine",1,"กลุ่ม 2"],["Alanine",2,"กลุ่ม 3 (transamination)"],["Leucine",3,"กลุ่ม 4 · ketogenic ล้วน"],["Glutamate",4,"กลุ่ม 5"],["Methionine",1,"กลุ่ม 2"],["Histidine",4,"กลุ่ม 5"],["Serine",2,"กลุ่ม 3"]]},
 {k:"cards",h:"Coenzyme สำคัญ",s:"22",items:[["Tetrahydrofolate (THF)","ขน one-carbon unit หลายระดับ oxidation"],["S-Adenosylmethionine (SAM)","ตัวให้หมู่ methyl หลัก"]]}
]},
{id:"gk",t:"Glucogenic vs Ketogenic",h:"Glucogenic vs Ketogenic amino acids",b:[
 {k:"table",s:"23",head:["กลุ่ม","สลายได้","นำไปสร้าง"],rows:[["Glucogenic","Pyruvate, α-KG, succinyl-CoA, fumarate, OAA","Glucose"],["Ketogenic","Acetyl CoA, acetoacetate","Fatty acids, ketone bodies"]]},
 {k:"sort",h:"จัดกลุ่ม",bins:["Ketogenic ล้วน","ทั้งสองแบบ","Glucogenic"],items:[["Leucine",0,"Leu และ Lys เป็น purely ketogenic"],["Lysine",0,"purely ketogenic"],["Phenylalanine",1,"Trp, Phe, Tyr, Thr, Ile"],["Tyrosine",1,"both"],["Isoleucine",1,"both"],["Tryptophan",1,"both"],["Threonine",1,"both (ตามสไลด์)"],["Alanine",2,"→ pyruvate"],["Aspartate",2,"→ OAA"],["Glutamate",2,"→ α-KG"]]},
 {k:"ana",t:"จำ ketogenic ล้วน = “<b>L</b>eu & <b>L</b>ys = <b>LL</b> = Lipid-Like” (กลายเป็นไขมัน/ketone เท่านั้น) [ข้อมูลเสริม]"}
]},
{id:"syn",t:"การสังเคราะห์",h:"การสังเคราะห์ amino acid",b:[
 {k:"cards",s:"24",items:[["Nonessential","ร่างกายสร้างได้"],["Essential","สร้างไม่ได้ ต้องได้จากอาหาร (* ในตาราง) · Arg จำเป็นในสัตว์วัยเยาว์"]]},
 {k:"table",h:"6 ตระกูลตามสารตั้งต้น",s:"25",quiz:true,head:["สารตั้งต้น","Amino acid (* = essential)"],rows:[["Pyruvate","Ala, Val*, Leu*"],["Oxaloacetate","Asp, Asn, Thr*, Ile*, Lys, Met*"],["α-Ketoglutarate","Glu, Gln, Pro, Arg*"],["Ribose-5-P","His*"],["3-Phosphoglycerate","Ser, Gly, Cys"],["PEP + erythrose-4-P","Phe*, Tyr, Trp*"]]},
 {k:"note",h:"การควบคุม",s:"28",t:"<b>Feedback inhibition</b>: ผลิตภัณฑ์สุดท้ายยับยั้งปฏิกิริยาแรกที่ไม่ผันกลับ (committed step) · ในวิถีแตกแขนงก็ยับยั้งแบบแยกสาขา"}
]},
{id:"bio",t:"สารชีวภาพ",h:"สารชีวภาพที่สร้างจาก amino acid",lede:"⭐ amino acid ใช้สร้างอะไรบ้าง",b:[
 {k:"match",h:"จับคู่สาร ← amino acid ต้นทาง",pairs:[["GABA","Glu"],["Dopamine, NE, epinephrine","Tyr"],["Serotonin","Trp"],["Histamine","His"],["Thyroxine (T3, T4)","Tyr"],["Melanin","Tyr"],["Auxin (plant hormone)","Trp"],["Spermidine, spermine","Orn + Met"]]},
 {k:"table",s:"31–40",head:["กลุ่ม","สาร","จาก"],rows:[["Biological amine (decarboxylation)","GABA · dopamine, NE, epinephrine · serotonin · histamine","Glu · Tyr · Trp · His"],["Polyamine (DNA packaging)","Spermidine, spermine","Orn + Met"],["Hormone","Auxin · thyroxine (T3, T4)","Trp · Tyr"],["อื่นๆ","Glutathione (Glu-Cys-Gly) เป็นตัวรีดิวซ์: GSH + ROOH → GSSG","Glu, Cys, Gly"],["อื่นๆ","Melanin (เม็ดสี)","Tyr"],["อื่นๆ","Heme (Hb, Mb, chlorophyll, redox enzymes) · nucleotide","amino acid [ข้อมูลเสริม: heme จาก Gly + succinyl-CoA]"]]},
 {k:"ana",t:"Tyrosine = แม่ครัวใหญ่: ทำได้ทั้ง dopamine/NE/epinephrine (สารสื่อประสาท), thyroxine (ฮอร์โมน) และ melanin (เม็ดสี) · ถ้าขาด tyrosinase → ผิวเผือก [ข้อมูลเสริม]"}
]},
{id:"dis",t:"โรค",h:"โรคจาก amino acid catabolism",b:[
 {k:"table",s:"41–42",quiz:true,head:["โรค","เอนไซม์ที่ขาด","ลักษณะ"],rows:[["Albinism (ผิวเผือก)","Tyrosinase","สร้าง melanin ไม่ได้ · ผิว ผม ขาว · ไวต่อแสง · ม่านตาสีอ่อน"],["Phenylketonuria (PKU)","Phenylalanine hydroxylase","Phe สะสม → ทำลายสมอง พัฒนาการช้า · ผิวผมสีอ่อน · ปัสสาวะกลิ่นอับ (musty)"],["Maple syrup urine disease (MSUD)","เอนไซม์สลาย Leu, Ile, Val (branched-chain)","ปัสสาวะกลิ่นหวานคล้ายน้ำเชื่อมเมเปิล · ทารก อันตรายถึงชีวิต"],["Alkaptonuria (AKU)","Homogentisate 1,2-dioxygenase","HGA สะสม (ochronosis) · ปัสสาวะดำเมื่อทิ้งไว้ · ข้ออักเสบ"]]},
 {k:"match",h:"จับคู่อาการ → โรค",pairs:[["ปัสสาวะกลิ่นน้ำเชื่อม","MSUD"],["ปัสสาวะดำเมื่อตั้งทิ้งไว้","Alkaptonuria"],["ปัสสาวะกลิ่นอับ พัฒนาการช้า","PKU"],["ผิวขาวซีด ไวต่อแสงแดด","Albinism"]]}
]}
],
lessons:[
{t:"การย่อยโปรตีน",s:"2–4",pts:["กระเพาะ: HCl → pepsinogen → pepsin (primary proteolytic enzyme)","ลำไส้: enterokinase → trypsin → กระตุ้น chymotrypsin","Trypsin ตัดหลัง Lys, Arg · Chymotrypsin ตัดหลัง Phe, Trp, Tyr","Carboxypeptidase ปลาย C · Aminopeptidase ปลาย N"],q:{q:"เอนไซม์ใดเปลี่ยน trypsinogen เป็น trypsin",o:["Enterokinase","Pepsin","Chymotrypsin","Aminopeptidase"],a:0,e:"enterokinase"}},
{t:"Transamination",s:"6",pts:["Aminotransferase ต้องใช้ PLP (B6)","ย้าย α-amino → α-ketoglutarate → glutamate","AST: Asp + α-KG ⇌ OAA + Glu","ALT: Ala + α-KG ⇌ pyruvate + Glu"],q:{q:"ALT เปลี่ยน alanine เป็นสารใด",o:["Pyruvate","Oxaloacetate","α-Ketoglutarate","Fumarate"],a:0,e:"Ala + α-KG → pyruvate + Glu"}},
{t:"Oxidative deamination",s:"8–10",pts:["Glutamate dehydrogenase (mitochondria) → α-KG + NH₃","ใช้ NAD⁺/NADP⁺ · ยับยั้ง GTP, ATP · กระตุ้น GDP, ADP","D-amino acid oxidase (FAD) · Ser/Thr dehydratase (PLP)","Glutaminase, asparaginase → NH₃"],q:{q:"สารใดกระตุ้น glutamate dehydrogenase",o:["ADP และ GDP","ATP และ GTP","NADPH","Urea"],a:0,e:"พลังงานต่ำ → เร่งสลาย"}},
{t:"ขนส่ง NH₃",s:"12–15",pts:["กล้ามเนื้อ → ตับ ในรูป alanine (glucose–alanine cycle)","เนื้อเยื่อ → ตับ ในรูป glutamine (glutamine synthetase ใช้ ATP)","ปลา: NH₃ · นก/สัตว์เลื้อยคลาน: uric acid · mammals: urea"],q:{q:"นกขับไนโตรเจนในรูปใด",o:["Uric acid","Urea","NH₃","Creatinine"],a:0,e:"uricotelic"}},
{t:"Urea cycle ⭐",s:"16–18",star:"urea cycle เป็นหัวข้อหลักของ met. amino",pts:["CPS I (mito, 2 ATP) → carbamoyl phosphate","+ ornithine → citrulline (OTC) → ออก cytoplasm","+ Asp → argininosuccinate (ใช้ ATP)","→ fumarate + arginine (lyase)","Arginase → urea + ornithine","รวม: NH₄⁺ + HCO₃⁻ + Asp + 3ATP → urea + fumarate"],q:{q:"เอนไซม์ใดปล่อย urea ออกมา",o:["Arginase","Argininosuccinate lyase","Carbamoyl phosphate synthetase I","Ornithine transcarbamoylase"],a:0,e:"arginine → urea + ornithine"}},
{t:"การสลาย 5 กลุ่ม",s:"19–21",pts:["Asp, Asn → OAA","Val, Ile, Met, (Thr) → succinyl-CoA","Ala, Ser, Gly, Trp, Cys, (Thr) → pyruvate","Lys, Trp, Phe, Tyr, Leu → acetyl-CoA","Glu, Gln, Pro, Arg, His → α-KG"],q:{q:"Valine สลายได้สารใด",o:["Succinyl-CoA","Pyruvate","Oxaloacetate","α-Ketoglutarate"],a:0,e:"กลุ่ม 2"}},
{t:"Glucogenic vs Ketogenic",s:"23",pts:["Glucogenic: → pyruvate, α-KG, succinyl-CoA, fumarate, OAA → glucose","Ketogenic: → acetyl CoA, acetoacetate → FA, ketone","Ketogenic ล้วน: Leu, Lys","ทั้งสองแบบ: Trp, Phe, Tyr, Thr, Ile"],q:{q:"amino acid ใดเป็น ketogenic อย่างเดียว",o:["Lysine","Phenylalanine","Alanine","Isoleucine"],a:0,e:"Leu & Lys"}},
{t:"การสังเคราะห์",s:"24–28",pts:["Pyruvate → Ala, Val*, Leu*","OAA → Asp, Asn, Thr*, Ile*, Lys, Met*","α-KG → Glu, Gln, Pro, Arg*","R5P → His* · 3-PG → Ser, Gly, Cys · PEP + E4P → Phe*, Tyr, Trp*","ควบคุมด้วย feedback inhibition ที่ committed step"],q:{q:"Serine สร้างจากสารใด",o:["3-Phosphoglycerate","Pyruvate","Ribose-5-P","Oxaloacetate"],a:0,e:"3-PG → Ser, Gly, Cys"}},
{t:"สารชีวภาพ",s:"31–40",star:"amino acid สร้างอะไรบ้าง",pts:["Decarboxylation: GABA (Glu) · dopamine, NE, epinephrine (Tyr) · serotonin (Trp) · histamine (His)","Polyamine: spermidine, spermine (Orn + Met)","Hormone: auxin (Trp) · thyroxine (Tyr)","Glutathione (Glu-Cys-Gly) · melanin (Tyr) · heme"],q:{q:"Serotonin สร้างจาก amino acid ใด",o:["Tryptophan","Tyrosine","Histidine","Glutamate"],a:0,e:"Trp → serotonin"}},
{t:"โรค",s:"41–42",pts:["Albinism: tyrosinase","PKU: phenylalanine hydroxylase · musty odor","MSUD: สลาย Leu, Ile, Val ไม่ได้ · กลิ่นน้ำเชื่อม","Alkaptonuria: homogentisate 1,2-dioxygenase · ปัสสาวะดำ"],q:{q:"PKU เกิดจากการขาดเอนไซม์ใด",o:["Phenylalanine hydroxylase","Tyrosinase","Homogentisate 1,2-dioxygenase","Arginase"],a:0,e:"Phe สะสม"}}
]};
window.HLK={en:["pepsin","trypsin","chymotrypsin","enterokinase","aminopeptidase","carboxypeptidase","transamination","aminotransferase","PLP","AST","ALT","oxidative deamination","glutamate dehydrogenase","glutamine synthetase","urea cycle","carbamoyl phosphate","ornithine","citrulline","argininosuccinate","arginase","glucogenic","ketogenic","SAM","THF","GABA","serotonin","histamine","dopamine","glutathione","melanin","phenylketonuria","PKU","MSUD","alkaptonuria","albinism"],th:[]};
