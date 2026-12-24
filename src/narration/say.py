"""แปลงข้อความซับ -> ข้อความให้เสียง Paradee อ่าน (ซับบนจอไม่เปลี่ยน)"""
import re
D = {}
for ln in """
absolute แอบโซลูท|ACh เอซีเอช|ACTH เอซีทีเอช|acyl เอซิล|acetylide อะเซทิไลด์|acromegaly อะโครเมกาลี|alcohol แอลกอฮอล์|alcoholysis แอลกอฮอไลซิส
aldehyde แอลดีไฮด์|aldohexose แอลโดเฮกโซส|aldosterone แอลโดสเตอโรน|alkane แอลเคน|alkene แอลคีน|alkyne แอลไคน์|alkyl แอลคิล|alkoxide แอลคอกไซด์|alkylamine แอลคิลเอมีน
amide เอไมด์|amine เอมีน|amino อะมิโน|aminolysis อะมิโนไลซิส|ammonia แอมโมเนีย|ammonium แอมโมเนียม|amphiphilic แอมฟิฟิลิก|amygdala อะมิกดาลา|amylopectin อะไมโลเพกทิน|amylose อะไมโลส
angiotensin แองจิโอเทนซิน|anhydride แอนไฮไดรด์|aniline แอนิลีน|anion แอนไอออน|apoenzyme อะโพเอนไซม์|arachnoid อะแร็กนอยด์|subarachnoid ซับอะแร็กนอยด์|area แอเรีย|aromatic อะโรมาติก|autoimmune ออโตอิมมูน
beta เบต้า|benzene เบนซีน|bilayer ไบเลเยอร์|blood บลัด|bodies บอดี้|body บอดี้|bromide โบรไมด์|bromopropane โบรโมโพรเพน|buffer บัฟเฟอร์|butane บิวเทน|baroreceptor แบโรรีเซปเตอร์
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

IPA = {k: " ".join(".".join(map(syl, w.split("."))) for w in v.split("_")) for k, v in L.items()}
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

def parts(t):
    """[(ข้อความ | None, หน่วยเสียง | None)]"""
    out, i = [], 0
    for m in RX.finditer(t):
        out.append((norm(t[i:m.start()]), None))
        out.append((None, IPA[m[1]]) if m[1] in IPA else (D[m[1]], None)); i = m.end()
    out.append((norm(t[i:]), None))
    return [p for p in out if p[0] or p[1]]

def phonemes(m, t):
    return " ".join(p or m._text_to_phonemes(x) for x, p in parts(t))
