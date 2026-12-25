"""แปลงข้อความซับ -> ข้อความให้เสียง Paradee อ่าน (ซับบนจอไม่เปลี่ยน)"""
import re
D = {}
for ln in """
absolute แอบโซลูท|ACh เอซีเอช|ACTH เอซีทีเอช|acyl เอซิล|acetylide อะเซทิไลด์|acromegaly อะโครเมกาลี|alcohol แอลกอฮอล์|alcoholysis แอลกอฮอไลซิส
aldehyde แอลดีไฮด์|aldohexose แอลโดเฮกโซส|aldosterone แอลโดสเตอโรน|alkane แอลเคน|alkene แอลคีน|alkyne แอลไคน์|alkyl แอลคิล|alkoxide แอลคอกไซด์|alkylamine แอลคิลเอมีน
amide เอไมด์|amine เอมีน|amino อะมิโน|aminolysis อะมิโนไลซิส|ammonia แอมโมเนีย|ammonium แอมโมเนียม|amphiphilic แอมฟิฟิลิก|amygdala อะมิกดาลา|amylopectin อะไมโลเพกทิน|amylose อะไมโลส
angiotensin แองจิโอเทนซิน|anhydride แอนไฮไดรด์|aniline แอนิลีน|anion แอนไอออน|apoenzyme อะโพเอนไซม์|arachnoid อะแร็กนอยด์|subarachnoid ซับอะแร็กนอยด์|area แอเรีย|aromatic อะโรมาติก|autoimmune ออโตอิมมูน
organelle ออแกเนลล์|millimolar มิลลิโมลาร์|inhibition อินฮิบิชัน|inhibitor อินฮิบิเตอร์|hearing เฮียริง|loss ลอส|photoreceptor โฟโตรีเซปเตอร์|elimination อีลิมิเนชัน|para พารา|beta เบต้า|benzene เบนซีน|bilayer ไบเลเยอร์|blood บลัด|bodies บอดี้|body บอดี้|bromide โบรไมด์|bromopropane โบรโมโพรเพน|buffer บัฟเฟอร์|butane บิวเทน|baroreceptor แบโรรีเซปเตอร์
caffeine คาเฟอีน|calcitonin แคลซิโทนิน|calcitriol แคลซิไทรออล|calmodulin แคลโมดูลิน|cAMP ไซคลิกเอเอ็มพี|cGMP ไซคลิกจีเอ็มพี|Ca²⁺ แคลเซียม|carbanion คาร์แบนไอออน|carbocation คาร์โบแคทไอออน|cation แคทไอออน
carbohydrate คาร์โบไฮเดรต|carbon คาร์บอน|carboxyl คาร์บอกซิล|carboxylate คาร์บอกซิเลต|carboxylic คาร์บอกซิลิก|CaSR ซีเอเอสอาร์|catecholamine แคทีโคลามีน|cellular เซลลูลาร์|cellulose เซลลูโลส|cell เซลล์
centriole เซนทริโอล|cerebellum ซีรีเบลลัม|cerebrum ซีรีบรัม|chiral ไครัล|chloride คลอไรด์|chlorine คลอรีน|cholesterol คอเลสเตอรอล|choroid คอรอยด์|chromatolysis โครมาโทไลซิส|chronaxie โครแนกซี|chylomicron ไคโลไมครอน
circle เซอร์เคิล|cis ซิส|CoA โคเอ|coenzyme โคเอนไซม์|COOH ซีโอโอเอช|cortisol คอร์ติซอล|covalent โคเวเลนต์|COX คอกซ์|LOX ล็อกซ์|cyanate ไซยาเนต|cyclase ไซเคลส|cyclobutadiene ไซโคลบิวทาไดอีน|cyclohexane ไซโคลเฮกเซน
cytokine ไซโตไคน์|cytology ไซโทโลจี|cytoskeleton ไซโตสเกเลตอน|competitive คอมเพททิทีฟ|non-competitive นอนคอมเพททิทีฟ|noncompetitive นอนคอมเพททิทีฟ|uncompetitive อันคอมเพททิทีฟ
depolarization ดีโพลาไรเซชัน|repolarization รีโพลาไรเซชัน|hyperpolarization ไฮเปอร์โพลาไรเซชัน|polarized โพลาไรซ์|hybridization ไฮบริไดเซชัน|DHEA ดีเอชอีเอ|diabetes ไดอะบีทีส|diazonium ไดอะโซเนียม|dimer ไดเมอร์
disulfide ไดซัลไฟด์|disease ดีซีส|DMSO ดีเอ็มเอสโอ|DMF ดีเอ็มเอฟ|dopamine โดพามีน|dura ดูรา|dwarfism ดวอร์ฟิซึม|dynein ไดนีน|down-regulation ดาวน์เรกูเลชัน|degeneration ดีเจเนอเรชัน
electron อิเล็กตรอน|electronegativity อิเล็กโตรเนกาติวิตี|electrophile อิเล็กโตรไฟล์|electrical อิเล็กทริคัล|eicosanoid ไอโคซานอยด์|enantiomer อีแนนทิโอเมอร์|enzyme เอนไซม์|endothelial เอนโดทีเลียล|epinephrine เอพิเนฟริน|norepinephrine นอร์เอพิเนฟริน
endoneurium เอนโดนิวเรียม|perineurium เพอรินิวเรียม|epineurium เอพินิวเรียม|EPSP อีพีเอสพี|IPSP ไอพีเอสพี|erythropoietin อีริโทรพอยอิติน|ester เอสเทอร์|ethane อีเทน|ethene อีทีน|ethyne อีไทน์|ethanol เอทานอล|ether อีเทอร์
eukaryote ยูคาริโอต|prokaryote โปรคาริโอต|Explore เอ็กซ์พลอร์|Fick’s ฟิกส์|Fischer ฟิชเชอร์|fourth โฟร์ท|third เทิร์ด|frontal ฟรอนทัล|fructose ฟรุกโตส|galactose กาแลกโตส|gastrin แกสตริน|gauche โกช|GHIH จีเอชไอเอช|gigantism ไจแกนทิซึม
glia เกลีย|microglia ไมโครเกลีย|glucagon กลูคากอน|glucocorticoid กลูโคคอร์ติคอยด์|glucose กลูโคส|GLUT กลูต|GLUT2 กลูตทู|GLUT4 กลูตโฟร์|glyceride กลีเซอไรด์|glycerol กลีเซอรอล|glycine ไกลซีน|glycogen ไกลโคเจน|glycolipid ไกลโคลิพิด|glycosidic ไกลโคซิดิก
Golgi กอลจิ|Graves’ เกรฟส์|gravis กราวิส|growth โกรท|Grignard กรีนยาร์|gray เกรย์|white ไวต์|HBr เอชบีอาร์|HDL เอชดีแอล|LDL แอลดีแอล|VLDL วีแอลดีแอล|HI เอชไอ|Herring เฮอร์ริง|helix เฮลิกซ์|hematoma ฮีมาโตมา|hemoglobin ฮีโมโกลบิน
Henderson-Hasselbalch เฮนเดอร์สัน_ฮัสเซลบาล์ค|heterolytic เฮเทอโรไลติก|homolytic โฮโมไลติก|homeostasis โฮมีโอสเตซิส|holoenzyme โฮโลเอนไซม์|hormone ฮอร์โมน|Hückel ฮุกเกิล|Hoff ฮอฟฟ์|van’t แวนต์
hydrocarbon ไฮโดรคาร์บอน|hydrocephalus ไฮโดรเซฟาลัส|hydrogen ไฮโดรเจน|hydrogenation ไฮโดรจิเนชัน|hydrolysis ไฮโดรไลซิส|hydrophilic ไฮโดรฟิลิก|hydrophobic ไฮโดรโฟบิก|hypothalamus ไฮโปทาลามัส|hyperkalemia ไฮเปอร์คาลีเมีย|hypokalemia ไฮโปคาลีเมีย
hyperthyroid ไฮเปอร์ไทรอยด์|hypothyroid ไฮโปไทรอยด์|hypo ไฮโป|thyroid ไทรอยด์|thyroglobulin ไทโรโกลบูลิน|insulin อินซูลิน|insipidus อินซิพิดัส|interstitial อินเตอร์สติเชียล|initiation อินิชิเอชัน|iodide ไอโอไดด์|iodine ไอโอดีน|iodoform ไอโอโดฟอร์ม
ion ไอออน|ionic ไอออนิก|ionotropic ไอโอโนโทรปิก|isomer ไอโซเมอร์|isotonic ไอโซโทนิก|IUPAC ไอยูแพ็ก|JAK แจ็ก|JAK-STAT แจ็กสแตต|kinase ไคเนส|kinesin ไคนีซิน|kcat เคแคต|Koshland คอชแลนด์|ketone คีโตน|Lambert-Eaton แลมเบิร์ต_อีตัน|law ลอว์
leukotriene ลิวโคไทรอีน|ligand ลิแกนด์|Lindlar ลินด์ลาร์|lipoprotein ไลโปโปรตีน|lysosome ไลโซโซม|macrophage แมคโครฟาจ|mater มาเทอร์|methane มีเทน|methyl เมทิล|methylpentane เมทิลเพนเทน|mitochondria ไมโทคอนเดรีย
microfilament ไมโครฟิลาเมนต์|microtubule ไมโครทูบูล|microscopic ไมโครสโคปิก|midbrain มิดเบรน|molecule โมเลกุล|mOsm มิลลิออสโมล|mM มิลลิโมลาร์|mV มิลลิโวลต์|motor มอเตอร์|myasthenia ไมแอสทีเนีย|myelin ไมอีลิน|muscarinic มัสคารินิก
NaCl โซเดียมคลอไรด์|NaOEt โซเดียมเอทอกไซด์|negative เนกาทีฟ|positive โพสิทีฟ|neurohypophysis นิวโรไฮโปไฟซิส|neuromuscular นิวโรมัสคิวลาร์|neuron นิวรอน|neurotransmitter นิวโรทรานสมิตเตอร์|Newman นิวแมน|nicotine นิโคติน|nicotinic นิโคตินิก
nitrile ไนไตรล์|nitro ไนโตร|nitrogen ไนโตรเจน|nitroso ไนโตรโซ|nitrosoamine ไนโตรโซเอมีน|nitrous ไนตรัส|NO เอ็นโอ|NSAID เอ็นเสด|nucleus นิวเคลียส|nucleolus นิวคลีโอลัส|nucleophile นิวคลีโอไฟล์|nigra ไนกรา|organ ออร์แกน|organism ออร์แกนิซึม|osmosis ออสโมซิส|osmolarity ออสโมลาริตี
OVLT โอวีแอลที|oxytocin ออกซิโทซิน|oxidize ออกซิไดซ์|oxidation ออกซิเดชัน|pancreas แพนเครียส|peptide เปปไทด์|peroxide เปอร์ออกไซด์|peroxidase เปอร์ออกซิเดส|peroxisome เปอร์ออกซิโซม|pent เพนต์|phenol ฟีนอล|phospholipid ฟอสโฟลิพิด|phospholipase ฟอสโฟไลเปส
pheochromocytoma ฟีโอโครโมไซโตมา|physiology ฟิซิออโลจี|pathophysiology พาโทฟิซิออโลจี|anatomy อะนาโตมี|physostigmine ไฟโซสติกมีน|pI พีไอ|pH พีเอช|pia เพีย|pKa พีเคเอ|pineal ไพเนียล|plasma พลาสมา|platelet เพลตเลต|platinum แพลทินัม|polar โพลาร์|nonpolar นอนโพลาร์|POMC พอมซี
potassium โพแทสเซียม|potential โพเทนเชียล|pre-synaptic พรีซินแนปติก|post-synaptic โพสต์ซินแนปติก|priority ไพรออริตี|propene โพรพีน|propagation โพรพาเกชัน|protein โปรตีน|pseudo-unipolar ซูโดยูนิโพลาร์|pyramid พีระมิด|quinone ควิโนน|racemic ราซีมิก
RANKL แรงก์แอล|Ranvier แรนเวียร์|reagent รีเอเจนต์|receptor รีเซปเตอร์|response เรสพอนส์|relative เรลาทีฟ|reverse รีเวิร์ส|rheobase รีโอเบส|ribosome ไรโบโซม|ribozyme ไรโบไซม์|rough รัฟ|salt ซอลต์|sugar ชูการ์|sex เซ็กซ์|Schwann ชวานน์
SDH เอสดีเอช|SDS เอสดีเอส|secretin ซีครีติน|serotonin เซโรโทนิน|SIADH เอสไอเอดีเอช|sodium โซเดียม|silver ซิลเวอร์|SON เอสโอเอ็น|spatial สเปเชียล|spinal สไปนัล|staggered สแตกเกอร์|stereoisomer สเตอริโอไอโซเมอร์|steroid สเตียรอยด์|striatum สไตรเอตัม
substantia ซับสแตนเชีย|sucrose ซูโครส|terpene เทอร์พีน|threshold เทรชโฮลด์|tight ไทต์|tissue ทิชชู|triglyceride ไตรกลีเซอไรด์|troponin โทรโปนิน|tubocurarine ทูโบคิวรารีน|tubulin ทูบูลิน|type ไทป์|tyrosine ไทโรซีน|tyrosine-kinase ไทโรซีนไคเนส
uniport ยูนิพอร์ต|urea ยูเรีย|vein เวน|vesicle เวซิเคิล|vitamin วิตามิน|Vmax วีแม็กซ์|Wallerian วอลเลอเรียน|Willis วิลลิส|Wolff-Chaikoff วูล์ฟ_ไชคอฟฟ์|Wöhler เวอเลอร์|zwitterion สวิตเตอร์ไอออน|bronchi บรองไค
H⁺ เอชบวก|OH⁻ โอเอชลบ|CN⁻ ซีเอ็นลบ|Br⁻ โบรไมด์|A⁻ เอลบ|sp³ เอสพีสาม|sp² เอสพีสอง|C=O ซีดับเบิลบอนด์โอ|C–C ซีซี|O–O โอโอ|GLP-1 จีแอลพีวัน|IGF-1 ไอจีเอฟวัน|DPP-4 ดีพีพีโฟร์|COX-1 คอกซ์วัน|COX-2 คอกซ์ทู|2-methylpentane ทูเมทิลเพนเทน|1-bromopropane วันโบรโมโพรเพน|2-bromopropane ทูโบรโมโพรเพน|cis-alkene ซิสแอลคีน|trans-alkene ทรานส์แอลคีน|anti-Markovnikov แอนไทมาร์คอฟนิคอฟ|Markovnikov มาร์คอฟนิคอฟ
Gαolf จีแอลฟาออล์ฟ|Gαs จีแอลฟาเอส|Gαi จีแอลฟาไอ|Gαq จีแอลฟาคิว|Gαt จีแอลฟาที|Gα จีแอลฟา|βγ เบต้าแกมมา|Aα เออัลฟา|Aβ เอเบต้า|Aδ เอเดลต้า
NMDA เอ็นเอ็มดีเอ|NADH เอ็นเอดีเอช|NADPH เอ็นเอดีพีเอช|NAD⁺ เอ็นเอดี|mRNA เอ็มอาร์เอ็นเอ|tRNA ทีอาร์เอ็นเอ|rRNA อาร์อาร์เอ็นเอ|dUMP ดียูเอ็มพี|FADH₂ เอฟเอดีเอชทู|TDEE ทีดีอีอี|MSUD เอ็มเอสยูดี|IP₃ ไอพีสาม|PGE₂ พีจีอีทู|CO₂ ซีโอทู|AChE เอซีเอชอี|VLPO วีแอลพีโอ|B12 บีสิบสอง|pathway พาธเวย์|hair แฮร์|TAG ทีเอจี|HMG-CoA เอชเอ็มจีโคเอ|UDP-glucose ยูดีพีกลูโคส|BPPV บีพีพีวี|D2 ดีทู|N1 เอ็นหนึ่ง|N2 เอ็นสอง|Ia วันเอ|Ib วันบี|CPS-I ซีพีเอสวัน
""".strip().splitlines():
    for it in ln.split("|"):
        a, b = it.split(" ", 1)
        D[a] = b.replace("_", " ").strip()
# คำที่ตัวแปลงเสียงอ่านเพี้ยน: เขียนเป็นพยางค์เอง (E=แอะ O=เอาะ x=เออะ U=อึ, ซ้ำตัว=เสียงยาว)
L = {}
for it in """
absolute Ep.soo.luut|acromegaly a.khroo.mee.kaa.lii|alcoholysis EEn.kO.hOO.lay.sit|aldohexose EEn.doo.hek.soot|aldosterone EEn.doo.sa.tee.roon|amphiphilic Em.fi.fi.lik|amygdala a.mik.daa.laa|amylopectin a.may.loo.phek.tin|amylose a.may.loot
angiotensin EEn.cii.oo.ten.sin|aniline E.ni.liin|Markovnikov maa.khOp.ni.khOp|anti-Markovnikov EEn.tii_maa.khOp.ni.khOp|subarachnoid sap.a.rEk.nOOy|blood blat|bromide broo.may|bromopropane broo.moo.phroo.pheen|1-bromopropane wan_broo.moo.phroo.pheen|2-bromopropane thuu_broo.moo.phroo.pheen
buffer bap.fxx|butane biw.theen|carbanion khaa.bEEn.ay.On|carbocation khaa.boo.khEt.ay.On|cation khEt.ay.On|carboxyl khaa.bOk.sin|carboxylate khaa.bOk.si.leet|carboxylic khaa.bOk.si.lik|calcitonin khEEn.si.thoo.nin|calcitriol khEEn.si.thray.On|calmodulin khEEn.moo.duu.lin
cerebrum sii.rii.bram|chromatolysis khroo.maa.thoo.lay.sit|chronaxie khroo.nEk.sii|cis sit|cis-alkene sit_EEn.khiin|COX khOk|COX-1 khOk_wan|COX-2 khOk_thuu|cyclase say.khleet|cyclobutadiene say.khloo.biw.taa.day.iin|cyclohexane say.khloo.hek.seen|cytoskeleton say.too.sa.kee.lee.tOn
competitive khOm.phet.thi.thip|non-competitive nOn.khOm.phet.thi.thip|noncompetitive nOn.khOm.phet.thi.thip|uncompetitive an.khOm.phet.thi.thip|diabetes day.a.bii.tiit|disease di.siit|dwarfism dwOO.fi.sUm|dynein day.niin
electronegativity i.lek.troo.nee.kaa.ti.wi.tii|electrophile i.lek.troo.fay|electrical i.lek.thri.khan|endothelial en.doo.thii.lian|ethane ii.theen|erythropoietin i.rii.throo.phOy.i.tin|eukaryote yuu.khaa.ri.oot|prokaryote proo.khaa.ri.oot|frontal frOn.than|fructose fruk.toot|gastrin kEt.trin|gauche koot
glucagon kluu.khaa.kOn|glucocorticoid kluu.khoo.khOO.ti.khOOy|GLUT kluut|GLUT2 kluut_thuu|GLUT4 kluut_foo|Golgi kOOn.ci|Graves’ kreep|gravis kraa.wit|growth kroot|Grignard kriin.yaa|Herring hEE.ring|heterolytic hee.thxx.roo.lay.tik|homeostasis hoo.mii.oo.sa.tee.sit|Henderson-Hasselbalch hen.dxx.san_hEt.sen.baak
hybridization hay.bri.day.see.chan|hydrolysis hay.droo.lay.sit|hydrophilic hay.droo.fi.lik|hydrophobic hay.droo.foo.bik|interstitial in.txx.sa.ti.chian|ionic ay.oo.nik|isotonic ay.soo.thoo.nik|eicosanoid ay.khoo.saa.nOOy|kcat khee_khEt|kinesin khay.nii.sin|Koshland khOt.lEEn|Lambert-Eaton lEm.bxxt_ii.tan|ligand li.kEEn
macrophage mEk.khroo.faat|mater maa.txx|2-methylpentane thuu_mee.thin.phen.theen|midbrain mit.breen|mOsm min.li.Ot.moon|mM min.li.moo.laa|mV min.li.woon|myasthenia may.at.thii.nia|myelin may.i.lin|muscarinic mat.khaa.ri.nik|positive phO.si.thip|neurohypophysis niw.roo.hay.poo.fay.sit|neurotransmitter niw.roo.thraan.sa.mit.txx|neuromuscular niw.roo.mat.khiw.laa
nicotinic ni.khoo.ti.nik|nitrile nay.tray|nitro nay.troo|nitroso nay.troo.soo|nitrosoamine nay.troo.soo.ee.miin|nigra nay.kraa|Nissl nit.sxn|organism OO.kaa.ni.sUm|osmolarity Ot.moo.laa.ri.tii|oxytocin Ok.si.too.sin|pancreas phEEn.khriat|peroxidase phxx.Ok.si.deet|phospholipid fOt.foo.li.phit|phospholipase fOt.foo.lay.peet
pheochromocytoma fii.oo.khroo.moo.say.too.maa|physostigmine fay.soo.sa.tik.miin|platelet phleet.let|potential phoo.ten.chian|pre-synaptic phrii.sin.nEp.tik|post-synaptic phoot.sin.nEp.tik|propene phroo.phiin|propagation phrOp.phaa.kee.chan|quinone khwi.noon|racemic raa.sii.mik|RANKL rEng.khee.EEn|Ranvier rEEn.wia
receptor rii.sep.txx|baroreceptor bEE.roo.rii.sep.txx|response rii.sa.phOOn|relative ree.laa.thip|reverse rii.wxxt|secretin sii.khrii.tin|spinal sa.pay.nan|staggered sa.tEk.kxx|striatum sa.tray.ee.tam|substantia sap.sa.tEEn.chia|terpene thxx.phiin|threshold threet.hoon|fourth fOOt|thyroglobulin thay.roo.kloo.buu.lin|troponin throo.phoo.nin
tubocurarine thuu.boo.khiw.raa.riin|tubulin thuu.buu.lin|tyrosine thay.roo.siin|vesicle wee.si.khxn|Wallerian wOO.lee.rian|Willis win.lit|Wolff-Chaikoff wuup_chay.khOp|zwitterion sa.wit.txx.ay.On|van’t wEEn|Hoff hOp|POMC phOm_sii
cofactor khoo.fEk.txx|communicating khO.miw.ni.khee.ting|endocrine en.doo.krin|exocrine ek.soo.krin|paracrine phaa.raa.krin|gradient kree.dian|induced in.diwt|irreversible i.ree.wxx.si.bxn|messenger mee.sen.cxx|mosaic moo.see.ik|parietal phaa.ray.i.than|pterion thee.rian|putamen phiw.taa.men|reducing rii.diw.sing|non-reducing nOn.rii.diw.sing|reduction rii.dak.chan
sagittal sEt.ci.than|substrate sap.sa.treet|sinus say.nat|tertiary thxx.chia.rii|valve waaw|valence wee.len|vessel wet.sen|Broca broo.khaa|epidural e.phi.diw.ran|intermediate in.txx.mii.diat|glyceride klii.sxx.ray|triglyceride tray.klii.sxx.ray|platinum phlEt.thi.nam|cellular sen.luu.laa|Br⁻ broo.may|Explore ek.sa.phlOO
absence Ep.sen|CAT-I khEt_wan|CAT-II khEt_thuu|type-V thay_fay|accumbens a.kham.ben|acetoacetate a.sii.too.a.sii.teet|acetone a.sii.toon|acetyl a.sii.thin|acetyl-CoA a.sii.thin_khoo_ee|malonyl-CoA maa.loo.nin_khoo_ee|propionyl-CoA phroo.phi.oo.nin_khoo_ee|acid E.sit|aciduria E.si.duu.ria|acyclovir ee.say.khloo.wia|adenosine a.dee.noo.siin|agarose a.kaa.root|alanine a.laa.niin
albinism EEn.bi.ni.sUm|alkaptonuria EEn.khEp.too.nuu.ria|allantoin a.lEn.too.in|allolactose EEn.loo.lEk.toot|allopurinol EEn.loo.phiw.ri.nOn|alpha EEn.faa|aminoglycoside a.mi.noo.klay.khoo.say|amnesia Em.nii.sia|AMPA Em.paa|anabolism a.naa.boo.li.sUm|anemia a.nii.mia|anterograde EEn.txx.roo.kreet|antiparallel EEn.tii.phaa.raa.lEEn|apraxia a.phrEk.sia|arcuate aa.khiw.eet|arginase aa.ci.neet
aspartate Et.paa.teet|atropine Et.troo.phiin|attenuation a.then.niw.ee.chan|autoreceptor OO.too.rii.sep.txx|Babinski baa.bin.sa.kii|biotin bay.oo.tin|canal kha.nEEn|capsule khEp.suun|carboxylase khaa.bOk.si.leet|carnitine khaa.ni.tiin|catabolism kha.thaa.boo.li.sUm|cerebral se.rii.bran|chiasm khay.EE.sUm|choline khoo.liin|chorea khoo.ria|ciliary si.lia.rii|citrate si.treet|citrulline si.troo.liin|climbing khlay.bing|clonidine khloo.ni.diin|clonus khloo.nat|coding khoo.ding
coeruleus see.ruu.lias|colliculus khOO.li.khiw.lat|column khOO.lam|coma khoo.maa|complex khOm.phlek|conductive khOn.dak.thip|cone khoon|Cori khoo.rii|cortex khOO.tek|corticobulbar khOO.ti.khoo.baw.baa|corticospinal khOO.ti.khoo.sa.pay.nan|cribriform khrip.ri.fOOm|crossed khrOt|cyanide say.a.nay|cycle say.khxn|cytosol say.too.sOn|deaminase dii.a.mi.neet|delta den.taa|deoxyribose dii.Ok.sii.ray.boot|depression dii.phret.chan|diphenylamine day.fii.nin.a.miin|DOPA doo.paa|L-dopa EEn.doo.paa|dysarthria dit.aa.thria
endolymph en.doo.lim|enkephalin en.khep.faa.lin|essential i.sen.chian|extensor ek.sa.then.sxx|Feulgen fOy.ken|folate foo.leet|folic foo.lik|forebrain foo.breen|fovea foo.wia|frameshift freem.chip|fusiform fiw.si.fOOm|GABA kaa.baa|galactosemia ka.lEk.too.sii.mia|galanin kaa.laa.nin|ganglion kEng.klian|ganglia kEng.klia|Gaucher koo.chee|glucogenic kluu.khoo.cee.nik|gluconeogenesis kluu.khoo.nii.oo.cee.ne.sit|glucosidase kluu.khoo.si.deet|glutamate kluu.taa.meet|glutamine kluu.taa.miin|glutathione kluu.taa.thay.oon|Golf kOOp|glycolysis klay.khOO.li.sit
gustducin kat.diw.sin|hairpin hEE.phin|helicase hee.li.kheet|herpes hxx.pit|Her’s hxx|hexokinase hek.soo.khay.neet|histamine hit.taa.miin|histidine hit.ti.diin|Huntington han.ting.tan|hydroxybutyrate hay.drOk.sii.biw.thi.reet|hyperchromism hay.pxx.khroo.mi.sUm|indirect in.day.rek|direct day.rek|inferior in.fii.ria|intolerance in.thOO.lxx.ran|iris ay.rit|ketogenic khii.too.cee.nik|Klüver-Bucy khluu.wxx_biw.sii|Krebs khrep|kwashiorkor khwaa.chi.OO.khOO|lac lEk|lacI lEk_ay|lactate lEk.teet|lens leen
Lesch-Nyhan let_nay.hEEn|leucine liw.siin|Leu liw|level lee.wxn|ligase lay.keet|linoleic li.noo.lee.ik|linolenic li.noo.lee.nik|lipase lay.peet|lobe loop|locus loo.khat|Lys lay|lysine lay.siin|marasmus maa.rEt.mat|Meissner may.nxx|melanin mee.laa.nin|Merkel mxx.khen|metabolism mee.thaa.boo.li.sUm|metabotropic mee.thaa.boo.throo.phik|methotrexate mee.thoo.threk.seet|missense mit.sen|mitral may.tran|modulation mOt.duu.lee.chan|mossy mOt.sii|narcolepsy naa.khoo.lep.sii|neostigmine nii.oo.sa.tik.miin|niacin nay.a.sin|Niemann-Pick nii.man_phik|nonsense nOn.sen|NREM nOn_reem|REM reem
nucleoside niw.khlii.oo.say|nucleotide niw.khlii.oo.tay|Okazaki oo.khaa.saa.kii|olfactory OOn.fEk.txx.rii|olive OO.lip|operator Op.pxx.ree.txx|operon Op.pxx.rOn|orbitofrontal OO.bi.too.frOn.than|orcinol OO.si.nOn|orexin oo.rek.sin|ornithine OO.ni.thiin|orotic oo.rOt.tik|osteomalacia Ot.tii.oo.maa.lee.chia|oval oo.wan|oxidase Ok.si.deet|oxidative Ok.si.dee.thip|Pacinian phaa.si.nian|palmitate phaan.mi.teet|pantothenic phEn.too.thee.nik|parasympathetic phaa.raa.sim.phaa.thee.tik|sympathetic sim.phaa.thee.tik|partial phaa.chian|peduncle phii.dang.khxn|pellagra phe.laa.kraa|pentose phen.toot|perception phxx.sep.chan|pernicious phxx.ni.chiat|phenylalanine fii.nin.a.laa.niin
phosphatase fOt.faa.theet|phosphatidic fOt.faa.ti.dik|phosphorylase fOt.foo.ri.leet|polyacrylamide phoo.lii.a.khri.laa.may|polymerase phoo.li.mxx.reet|posterior phOt.tii.ria|anterior EEn.tii.ria|inferior in.fii.ria|preoptic phrii.Op.tik|primase phray.meet|primer phray.mxx|promoter phroo.moo.txx|propranolol phroo.phraa.noo.lOn|psychomotor say.khoo.moo.txx|psychosis say.khoo.sit|phosphodiester fOt.foo.day.et.txx|purine phiw.riin|Purkinje phxx.kin.cii|pyrimidine phay.ri.mi.diin|pyruvate phay.ruu.weet|raphe raa.fee|reductase rii.dak.teet|referred rii.fxxt|reflex rii.flek|release rii.liit|repressor rii.phret.sxx|retina ree.ti.naa|ribose ray.boot|rickets rik.ket
Rinne rin.nee|RAS raat|root ruut|Rubisco ruu.bit.khoo|Ruffini rup.fii.nii|saccule sEk.khiwn|sacral see.khran|salbutamol sEEn.biw.taa.mOn|salvage sEEn.weet|SAM sEm|CAP khEp|CAM khEm|semicircular se.mii.sxx.khiw.laa|sensorineural sen.sOO.rii.niw.ran|silent say.len|sphingomyelinase sa.fing.koo.may.i.li.neet|spindle sa.pin.dxn|spinothalamic sa.pay.noo.tha.laa.mik|squalene sa.khwaa.liin|stage sa.teet|strychnine sa.trik.niin|subthalamic sap.tha.laa.mik|substance sap.sa.tEn|synthase sin.theet|taste theet|TATA thaa.taa|temporal them.phoo.ran|thalamus thaa.laa.mat|hippocampus hip.poo.khEm.pat|theta thee.taa|thymine thay.miin
thyroxine thay.rOk.siin|tranquilizer thraan.khwi.lay.sxx|transacetylase thraan.a.sii.thi.leet|transduction thraan.dak.chan|transition thraan.si.chan|transmission thraan.mit.chan|transversion thraan.wxx.chan|trimethoprim tray.mee.thoo.phrim|trp thrip|trypsin thrip.sin|tryptophan thrip.too.fEEn|tyrosinase thay.roo.si.neet|uncus ang.khat|uracil yuu.raa.sin|uric yuu.rik|utricle yuu.tri.khxn|Weber wee.bxx|window win.doo|withdrawal wit.drOO.wan|xanthine sEEn.thiin|dorsal dOO.san|basal bee.san|lateral lEt.txx.ran|dendrite den.dray|caudate khOO.deet|globus kloo.bat|pallidus phaa.li.dat|pons phOn|medulla mee.dan.laa|internal in.txx.nan|basilar bEt.si.laa|membrane mem.breen|cytosol say.too.sOn
pituitary phi.thuu.i.taa.rii|acyl ee.sin|Wernicke wxx.ni.kee|amino a.mi.noo|heme hiim|serotonin see.roo.thoo.nin|genesis cee.ne.sit|allosteric EEn.loo.sa.tee.rik|locus loo.khat|Schlemm sa.lem|direct day.rek|synapse say.nEp|Parkinson phaa.kin.san|lactose lEk.toot|lactase lEk.teet|Arg aa.ci.niin|Glu kluu|Gly klay|Cys sit|Ile ay.soo|Val waa.liin|Met mee.thay.oo.niin|arginine aa.ci.niin|epinephrine e.phi.nep.friin|norepinephrine nOO.e.phi.nep.friin|stretch sa.tret|tract thrEk|shock chOk|tendon then.dOn|channel chEEn.nen|system sit.txm
""".strip().replace("\n", "|").split("|"):
    a, b = it.split(" ", 1); L[a] = b
CONS = [("kh","kʰ"),("ph","pʰ"),("th","tʰ"),("ch","ʨʰ"),("ng","ŋ"),("c","ʨ"),("y","j")]
VOW = {"E":"ɛ","O":"ɔ","x":"ɤ","U":"ɯ"}

def syl(s):
    m = re.fullmatch(r"([^aeiouEOxU]*)([aeiouEOxU]+)([^aeiouEOxU]*)", s); assert m, s
    a, v, z = m.groups()
    def c(t):
        for x, y in CONS: t = t.replace(x, y)
        return t
    long = len(v) == 2
    vv = "".join(VOW.get(x, x) for x in v)
    if long and v[0] == v[1]: vv = VOW.get(v[0], v[0]) + "ː"
    stop = z[-1:] in ("p", "t", "k") and z != ""
    tone = "↑" if stop else ("↓" if not z and s in ("a", "sa") else "↑" if not long and not z else "→")
    return (c(a) or "ʔ") + vv + c(z) + tone

from terms_dc import DC          # DRUG CITY: ชื่อยาและศัพท์คลินิก (เติมเฉพาะคำที่ยังไม่มี)
for _k, _v in DC.items(): D.setdefault(_k, _v)
IPA = {k: " ".join(".".join(map(syl, w.split("."))) for w in v.split("_")) for k, v in L.items()}
from terms_msk import IPA as MSK
IPA.update({k: v for k, v in MSK.items() if k not in D and k not in IPA})   # คำเดิมไม่เปลี่ยน
ALL = {**D, **IPA}
RX = re.compile(r"(?<![A-Za-z0-9])(" + "|".join(sorted(map(re.escape, ALL), key=len, reverse=True)) + r")(?![A-Za-z0-9²³⁺⁻])")
G = {"α": "แอลฟา", "β": "เบต้า", "γ": "แกมมา", "δ": "เดลต้า", "π": "พาย", "σ": "ซิกมา"}

def norm(t):
    t = re.sub(r"(\d)\s*[–-]\s*(\d)", r"\1 ถึง \2", t)
    t = re.sub(r"(\d)°", r"\1 ดีกรี", t)
    t = t.replace("%", " เปอร์เซ็นต์").replace("4n + 2", "สี่เอ็น บวก สอง")
    for a, b in G.items():
        t = t.replace(a, f" {b} ")
    return re.sub(r"\s+", " ", t).strip()

shown = lambda t: re.sub(r"\{([^=}]*)=[^}]*\}", r"\1", t)    # ข้อความบนซับ
spoken = lambda t: re.sub(r"\{[^=}]*=([^}]*)\}", r"\1", t)   # ข้อความที่อ่าน

def parts(t):
    """[(ข้อความ | None, หน่วยเสียง | None)]"""
    out, i = [], 0
    for m in RX.finditer(t):
        out.append((norm(t[i:m.start()]), None))
        out.append((None, IPA[m[1]]) if m[1] in IPA else (D[m[1]], None)); i = m.end()
    out.append((norm(t[i:]), None))
    return [p for p in out if p[0] or p[1]]

def phonemes(m, t):
    return " ".join(p or m._text_to_phonemes(x) for x, p in parts(spoken(t)))
