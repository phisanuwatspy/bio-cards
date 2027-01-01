"""ศัตรูในโหมดลุยด่านคือโรค: ยาที่ตรงโรคดูจาก "ใช้เมื่อ" ยาที่ผิดโรคดูจาก "ห้ามหรือระวัง" ในข้อมูลยาเดิม
คีย์ ชื่อ ตัว สี ลักษณะ คำอธิบาย สาย(ใช้กับ A&P และเวท) regexใช้เมื่อ ยาที่เพิ่ม regexห้าม ยาผิดโรคที่เพิ่ม ยาที่ตัดออก"""
V=('virus','ตอบผิดแล้วเสียเลือด 3');G=('fog','ตัวเลือกถูกบัง ต้องนึกคำตอบก่อน');U=('grow','โจมตีแรงขึ้นทุกเทิร์น');A=('armor','เริ่มศึกพร้อมเกราะ');H=('heal','ตอบผิดแล้วมันฟื้นเลือด 5');B=('boss','แรงขึ้นทุกเทิร์น ตอบผิดแล้วเสียเลือด 3')
F=[
('germ','เชื้อดื้อยา','virus','#7ccf5a',V,'germ','','%abx','','%steroid',''),
('mood','หมอกซึมเศร้า','ghost','#a9b8ff',G,'nt','[Dd]epress|ซึมเศร้า|GAD|[Pp]anic|OCD','','ซึมเศร้า|[Dd]epress|ฆ่าตัวตาย','d05:Montelukast;d10:Levetiracetam;d07:Metoclopramide',''),
('pain','ข้ออักเสบลุกเป็นไฟ','flame','#ff8a3d',U,'pain','','%nsaid;d01:Paracetamol,Tramadol,Morphine,Prednisolone,Methotrexate,Hydroxychloroquine,Sulfasalazine,Leflunomide;d09:Triamcinolone,Betamethasone,Prednisolone','','d02:Ciprofloxacin,Levofloxacin;d08:Letrozole',''),
('stone','ผลึกเกาต์และนิ่ว','crystal','#6fd3e8',A,'acid','[Gg]out|นิ่ว|uric','','[Gg]out|uric','d06:Aspirin,Furosemide,Chlorthalidone','d06:Hydrochlorothiazide'),
('cancer','เซลล์มะเร็งแบ่งตัว','hydra','#58c08a',H,'dna','','d16:Cyclophosphamide,Ifosfamide,Cisplatin,Carboplatin,Oxaliplatin,Doxorubicin,Epirubicin,Daunorubicin,Paclitaxel,Docetaxel,Vincristine,Vinblastine,Etoposide,Irinotecan,5-FU,Capecitabine,Gemcitabine,Methotrexate,Imatinib,Trastuzumab;d08:Letrozole;d09:Mitotane','มะเร็ง','',''),
('fit','สมองลัดวงจร','brain','#ff9db0',G,'volt','ชัก(?!นำ)|[Ee]pilep|[Ee]clampsia','','ชัก|[Ee]pilep|[Ss]eizure','',''),
('eye','ต้อหินตาเดียว','eye','#ffd24d',V,'eye','[Gg]laucoma|ocular hypertension|กันความดันตา','d11:Pilocarpine','ต้อหิน|[Gg]laucoma|มุมปิด|มุมตาแคบ|มุมแคบ','d11:Prednisolone',''),
('bp','โกเลมความดันสูง','golem','#c9a27a',A,'heart','ความดันสูง|^ความดัน(?!ตก|ต่ำ|ใน)','d06:Metoprolol','ความดันสูง|ความดันคุมไม่ได้|[Hh]ypertension','d12:Norepinephrine,Epinephrine,Vasopressin,Dopamine;%nsaid','d08:Ergometrine'),
('lung','หอบหืดตัวตีบ','ghost','#8fd6c8',U,'lung','หอบ|COPD|[Aa]sthma','','หอบ|[Aa]sthma|COPD','%nsbb;d01:Morphine','d01:Morphine'),
('sugar','ก้อนน้ำตาลล้น','crystal','#ffb25e',H,'sugar','','%antidm','','%steroid;d12:Dextrose',''),
('acid','กรดไหลย้อน','flame','#b7d94c',V,'gut','GERD|แผลกระเพาะ|แผลลำไส้เล็ก|แสบร้อนกลางอก|อาหารไม่ย่อย|Zollinger','','แผลในกระเพาะ|แผลกระเพาะ|GI bleed|หลอดอาหาร|[Pp]eptic|PUD|GERD','%nsaid;d06:Aspirin',''),
('skin','ผื่นคันหนังหนา','golem','#e59a86',U,'skin','[Ee]czema|[Pp]soriasis|สิว|ผื่น|[Dd]ermatitis|rosacea|หิด|กลาก|เกลื้อน','','สิว|rosacea|[Pp]soriasis','d10:Lamotrigine,Carbamazepine;d01:Allopurinol','d08:Combined'),
('pale','โลหิตจางซีดเซียว','ghost','#f3d9d0',H,'blood','anemia|โลหิตจาง|ขาดเหล็ก','%iron','โลหิตจาง|anemia|กดไขกระดูก|ไขกระดูก','%chemo','')]
BOSS=[
('hf','ไททันหัวใจล้มเหลว','titan','#f2553d',B,'heart','HF|heart failure|หัวใจล้มเหลว','','[Hh]eart failure|HF|หัวใจวาย|หัวใจล้มเหลว','%nsaid;%nondhp;d04:Pioglitazone',''),
('sepsis','คราเคนติดเชื้อในเลือด','kraken','#9a7bf0',B,'germ blood','[Ss]epsis|[Ss]eptic|[Mm]eningitis|vasodilatory shock','%abx','','%acei;%arb;%dhp;%b1sel','d11:Tobramycin,Erythromycin,Fluoroquinolone;d15:Clindamycin,Erythromycin;d02:Fluconazole')]
# การ์ดความรู้ประจำอวัยวะ: A&P และเวทที่พูดถึงที่นั้นหรือกลไกของโรคนั้นตรง ๆ (บท ชื่อการ์ด)
ORG={k:[x.strip() for x in l.split(';')] for k,l in (r.split('=',1) for r in """
germ=a29 White blood cells;a29 Immunity;a30 Tissue & Skin;b07 Mutation & repair;b07 Operon
mood=a14 Limbic;a14 Limbic structures;a14 Emotion;a10 Serotonin;a10 Catecholamine;a10 NT cycle;a07 Synapse;a07 Transmission;b12 สารชีวภาพ
pain=a27 โครงสร้าง synovial joint;a27 Synovial joint 6 แบบ;a27 ข้อต่อสำคัญและ osteoarthritis;a27 Cartilage 3 ชนิด;a15 Pain;a25 Eicosanoids;a23 Cortisol
stone=a39 Kidney Filtration;a40 Renal Tubule;a41 Acid–Base;b13 สลาย purine;b13 สังเคราะห์ purine
cancer=a02 Nucleus;a02 Microtubules;b06 DNA;b07 DNA replication;b07 Mutation & repair;b07 การควบคุมยีน;b13 NDP, NTP, dNTP;b13 สังเคราะห์ pyrimidine
fit=a12 Epilepsy;a12 EEG;a13 Cortex layers;a10 Amino acid NT;a06 AP: Action Potential;a06 Refractory;a07 PSP;a08 Lobes
eye=a19 Eye structure;a19 Aqueous;a19 Retina;a19 Visual field;a19 Eye disease;a10 ANS effects
bp=a33 Blood Pressure;a32 Cardiac Output;a23 Aldosterone และ RAAS;a28 Smooth muscle;a23 α/β receptor และผล;a25 EPO, renin, ANP;a10 ANS effects;b14 เกลือแร่ & น้ำ
lung=a34 Lung Mechanics;a35 Gas Exchange;a28 Smooth muscle;a23 α/β receptor และผล;a25 Eicosanoids;a04 cAMP;a10 ANS effects
sugar=a24 Islet of Langerhans;a24 Blood glucose;a24 การหลั่ง insulin;a24 Incretin;a24 Insulin actions;a24 Glucagon และ fed vs fast;b09 Glycolysis;b09 Gluconeogenesis;b09 Glycogen;b11 Ketone bodies
acid=a36 GI Motility;a37 Digestion;a25 Pineal, thymus, GI;b01 pH & ทฤษฎีกรด-เบส;o01 กรด–เบส
skin=a30 Tissue & Skin;a15 Fine touch;a15 Temperature;a29 Immunity;a29 White blood cells;a23 Cortisol
pale=a29 Hemopoiesis;a29 RBC และ hemoglobin;a29 องค์ประกอบและหน้าที่;a25 EPO, renin, ANP;a26 ชนิดกระดูกและ long bone;b14 วิตามินละลายน้ำ;b14 เกลือแร่ & น้ำ
hf=a31 Heart & ECG;a32 Cardiac Output;a33 Blood Pressure;a28 Cardiac muscle และตารางเทียบ;a23 Aldosterone และ RAAS;a25 EPO, renin, ANP;a23 α/β receptor และผล
sepsis=a29 White blood cells;a29 Immunity;a29 Coagulation cascade;a33 Blood Pressure;a32 Cardiac Output;a35 Gas Exchange
""".strip().splitlines())}
# เหตุผลที่ยานั้นไม่เหมาะกับโรคนี้ ใช้เฉลยหลังจบด่าน: ชื่อยาหรือกลุ่มยา (regex) > เหตุผล บรรทัดแรกที่ตรงชนะ ทุกใบใน "ยาผิดโรค" ต้องมีครบ
WHY={k:[tuple(x.split('>',1)) for x in v.strip().splitlines()] for k,v in {
'germ':"""orticosteroid|Glucocorticoid>กดภูมิคุ้มกัน ร่างกายจึงสู้เชื้อได้น้อยลง""",
'mood':"""^Montelukast>มีคำเตือนเรื่องผลต่ออารมณ์ เช่น ซึมเศร้าและความคิดฆ่าตัวตาย
^Levetiracetam>ทำให้หงุดหงิด อารมณ์แปรปรวน หรือซึมเศร้าได้
^Metoclopramide>บล็อก D₂ ในสมอง ทำให้ซึมเศร้าได้""",
'pain':"""Fluoroquinolone>ทำให้ปวดข้อ เอ็นอักเสบ หรือเอ็นขาดได้
^Letrozole>ลด estrogen ทำให้ปวดข้อและข้อฝืดได้บ่อย""",
'stone':"""^Aspirin>ขนาดต่ำทำให้ไตขับกรดยูริกได้น้อยลง
[Tt]hiazide|Loop>แย่งขับกับกรดยูริกที่ไต กรดยูริกในเลือดจึงสูงขึ้น""",
'cancer':"""^Pioglitazone>สัมพันธ์กับมะเร็งกระเพาะปัสสาวะ
^Teriparatide>กระตุ้นการสร้างกระดูก จึงห้ามในคนที่มีมะเร็งกระดูกหรือเคยฉายรังสีที่กระดูก
^Testosterone>มะเร็งต่อมลูกหมากโตตามฮอร์โมนเพศชาย
^Levonorgestrel|^Medroxy|^Combined>มะเร็งเต้านมบางชนิดโตตามฮอร์โมนเพศหญิง""",
'fit':"""^Tramadol|^Bupropion|^Metoclopramide>ทำให้สมองชักง่ายขึ้น (ลด seizure threshold)
^Theophylline>บล็อก adenosine receptor สมองจึงถูกกระตุ้นง่ายขึ้น
^Flumazenil>แย่งที่ BZD บน GABA-A ฤทธิ์กันชักจึงหายไปทันที""",
'eye':"""^Prednisolone>steroid ทำให้น้ำในลูกตาระบายออกยากขึ้น ใช้นานแล้วความดันตาขึ้น
^Phenylephrine>กระตุ้น α₁ ที่ม่านตา ม่านตาขยาย มุมตาที่แคบอยู่แล้วจึงปิดได้
^Duloxetine>เพิ่ม NE และ 5-HT ม่านตาขยายได้ ความดันตาจึงขึ้นในคนมุมตาแคบ
^Lorazepam|^Alprazolam>ข้อมูลยาห้ามใช้ในต้อหินมุมปิดเฉียบพลัน
^Levodopa>ข้อมูลยาห้ามใช้ในต้อหินมุมแคบ
.>ต้าน ACh ทำให้ม่านตาขยาย มุมตาแคบลง น้ำในลูกตาจึงระบายไม่ออก""",
'bp':"""^Venlafaxine>เพิ่ม NE ความดันจึงขึ้นได้ตามขนาดยา
^Fludrocortisone>เก็บ Na⁺ และน้ำเหมือน aldosterone ความดันจึงขึ้น
^Mirabegron>กระตุ้น β₃ ที่กระเพาะปัสสาวะ แต่ทำให้ความดันขึ้นได้ด้วย
^Cabergoline|^Bromocriptine>ข้อมูลยาห้ามใช้เมื่อความดันสูงที่คุมไม่ได้
NSAID|COX-2>ลด prostaglandin ที่ไต ทำให้คั่งน้ำและเกลือ ความดันจึงขึ้น
^Norepi|^Epi|^Vasopressin|^Dopamine|^Phenylephrine|^Ergometrine|^Sumatriptan>หดหลอดเลือด ความดันจึงยิ่งสูงขึ้น""",
'lung':"""^Aspirin>ยับยั้ง COX ทำให้เกิด leukotriene มากขึ้น หลอดลมจึงหดในคนที่ไวต่อยา
^Bisoprolol>เลือก β₁ แต่ขนาดสูงยังไปบล็อก β₂ ที่หลอดลมได้
^Carvedilol|^Propranolol|^Timolol>บล็อก β₂ ที่หลอดลมด้วย หลอดลมจึงหดตัว
^Carboprost>เป็น PGF₂α กล้ามเนื้อเรียบของหลอดลมจึงหดด้วย
^Adenosine>ทำให้หลอดลมหดเกร็งในคนเป็นหอบหืดได้
^Morphine>กดการหายใจ และกระตุ้นการหลั่ง histamine""",
'sugar':"""^Dextrose>เป็นน้ำตาลโดยตรง ใช้ตอนน้ำตาลในเลือดต่ำ
orticosteroid|Glucocorticoid>เพิ่มการสร้างน้ำตาลที่ตับ และทำให้ดื้อ insulin""",
'acid':"""^Alendronate>ระคายเยื่อบุหลอดอาหารโดยตรง
^Theophylline>คลายหูรูดหลอดอาหาร กรดจึงย้อนง่ายขึ้น
^Carbocisteine>ลดความเหนียวของเมือก รวมถึงเมือกที่เคลือบกระเพาะ
^Donepezil>เพิ่ม ACh กรดจึงหลั่งมากขึ้น
NSAID|COX>ลด prostaglandin ที่ปกป้องเยื่อบุทางเดินอาหาร เสี่ยงแผลและเลือดออก""",
'skin':""".>เสี่ยงผื่นแพ้ยารุนแรง SJS/TEN""",
'pale':"""^Carbamazepine>กดไขกระดูกได้ พบน้อยแต่รุนแรง
.>ทำลายเซลล์ที่แบ่งตัวเร็ว รวมถึงเซลล์ต้นกำเนิดเม็ดเลือดในไขกระดูก""",
'hf':"""^Pioglitazone>ทำให้คั่งน้ำ หัวใจที่บีบอ่อนอยู่แล้วจึงรับไม่ไหว
^Diltiazem|^Verapamil>ลดแรงบีบของหัวใจ
^Desmopressin>ทำให้ไตเก็บน้ำ น้ำจึงคั่งและ Na⁺ ในเลือดต่ำลง
^Fludrocortisone>เก็บ Na⁺ และน้ำเหมือน aldosterone น้ำจึงยิ่งคั่ง
^Propranolol|^Timolol>ลดแรงบีบของหัวใจ อาการที่กำลังกำเริบจึงแย่ลงได้
^Mannitol>ดึงน้ำเข้าหลอดเลือดก่อน ปริมาตรเลือดเพิ่มขึ้นทันที หัวใจจึงรับไม่ไหว
^Doxazosin>งานวิจัย ALLHAT พบหัวใจล้มเหลวมากกว่ากลุ่มที่ใช้ chlorthalidone
^Doxorubicin|^Daunorubicin>เป็นพิษสะสมต่อกล้ามเนื้อหัวใจ
^Trastuzumab>บล็อก HER2 ที่กล้ามเนื้อหัวใจด้วย แรงบีบจึงลดลงได้
NSAID|COX-2>ลด prostaglandin ที่ไต ทำให้คั่งน้ำและเกลือ""",
'sepsis':"""ACE|ARB>ลดฤทธิ์ angiotensin II หลอดเลือดยิ่งขยาย ความดันที่ตกอยู่จึงยิ่งต่ำ
CCB>ขยายหลอดเลือด ความดันที่ตกอยู่จึงยิ่งต่ำ
blocker>ลดอัตราเต้นและแรงบีบของหัวใจ ความดันที่ตกอยู่จึงยิ่งต่ำ"""}.items()}
