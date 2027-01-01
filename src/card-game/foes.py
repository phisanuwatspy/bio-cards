"""ศัตรูในโหมดลุยด่านคือโรคจริงที่นักศึกษาเภสัชต้องรู้ ร่างโกรธ (เลือดต่ำกว่าครึ่ง) คือภาวะแทรกซ้อนของโรคนั้น
k คีย์ (ห้ามเปลี่ยน เซฟของผู้เล่นและไฟล์ภาพผูกกับคีย์นี้) · n ชื่อโรค · al ฉายา · b ตัว · c สี · s 1 คือบอสใหญ่ ตอบผิดเสียเลือด 3 เสมอ · t สาย (ใช้กับ A&P และเวท)
tr d ความสามารถร่างปกติ · rt rn rd ความสามารถร่างโกรธกับชื่อภาวะแทรกซ้อน · {k} ในข้อความคือชื่อกลุ่มยาที่หยุดความสามารถได้ (kl) ตัวยาอยู่ใน kc
use regex จากช่อง "ใช้เมื่อ" · plus ยาที่เพิ่ม · cut ยาที่ตัดออก · ci regex จาก "ห้ามหรือระวัง" · no ยาผิดโรคที่เพิ่ม · xcut ตัดออกจากยาผิดโรค
g เรื่องที่ต้องรู้ 3 ข้อ โชว์หลังจบด่าน · กติกาของแต่ละความสามารถอยู่ใน game.js ค้นคำว่า AIL"""
F=[
dict(k='germ',n='ปอดอักเสบติดเชื้อ',al='แฝดเชื้อปอดแฉะ',b='virus',c='#5c9e5a',t='germ lung',
 tr='caps',d='เชื้อแบ่งตัว ทุก 3 เทิร์นได้แคปซูลกัน 8',rt='fail',rn='ปอดอักเสบรุนแรง',rd='หายใจล้มเหลว ตอบผิดแล้วเสียเลือด 5',
 plus='d02:Amoxicillin,Penicillin,Amoxicillin-clavulanate,Ceftriaxone,Cefepime,Meropenem,Azithromycin,Clarithromycin,Doxycycline,Levofloxacin',
 no='d02:Ciprofloxacin,Gentamicin,Metronidazole,Cloxacillin;d05:Codeine;d01:Morphine',
 g=['เชื้อหลักคือ S. pneumoniae ประเมินความรุนแรงด้วย CURB-65','คนไข้นอกที่แข็งแรงดี: amoxicillin ขนาดสูงหรือ doxycycline','Ciprofloxacin ฤทธิ์ต่อ S. pneumoniae อ่อน ถ้าจะใช้กลุ่มนี้ให้เลือก levofloxacin']),
dict(k='mood',n='โรคซึมเศร้า',al='เมฆฝนเกาะหัว',b='ghost',c='#a9b8ff',t='nt',
 tr='fog',d='หมอกหนา ตัวเลือกถูกบัง ต้องนึกคำตอบก่อน',rt='slow',rn='ซึมเศร้าที่ดื้อต่อการรักษา',rd='ยาต้องใช้เวลา ยาที่เพิ่งลงสนามยังไม่ตีในเทิร์นนั้น',
 use='[Dd]epress|ซึมเศร้า',plus='%ssri;%snri;d03:Bupropion,Mirtazapine,Amitriptyline',cut='d03:Alprazolam;d10:Pregabalin,Lamotrigine',
 ci='ซึมเศร้า|[Dd]epress|ฆ่าตัวตาย',no='d05:Montelukast;d10:Levetiracetam;d07:Metoclopramide;d01:Tramadol',
 g=['SSRI เป็นตัวแรก เริ่มเห็นผลใน 2–4 สัปดาห์ เต็มที่ราว 6–8 สัปดาห์','อาการดีแล้วต้องกินต่ออย่างน้อย 6 เดือน และห้ามหยุดทันที','อายุต่ำกว่า 25 ปีต้องติดตามความคิดทำร้ายตัวเองช่วงเริ่มยา ระวัง serotonin syndrome เมื่อใช้กับ tramadol']),
dict(k='pain',n='ข้ออักเสบรูมาตอยด์',al='ถุงมือข้อบวมไฟ',b='flame',c='#ff8a3d',t='pain',
 tr='twin',d='อักเสบสองข้าง ตี 2 ตัวพร้อมกัน แรงขึ้นทุกเทิร์น',rt='pannus',rn='ข้อผิดรูปถาวร',rd='กัดข้อ ทีมเราแรงลด 1 ทุกเทิร์น จนกว่าจะใช้ {k}',
 kl='DMARDs',kc='d01:Methotrexate,Hydroxychloroquine,Sulfasalazine,Leflunomide',
 plus='%nsaid;d01:Methotrexate,Hydroxychloroquine,Sulfasalazine,Leflunomide,Prednisolone;d09:Prednisolone,Prednisone,Methylprednisolone,Triamcinolone;d14:Folic acid',
 no='d02:Ciprofloxacin,Levofloxacin,TMP-SMX;d08:Letrozole',
 g=['Methotrexate เป็นตัวแรก กินสัปดาห์ละครั้ง คู่กับ folic acid ห้ามในคนท้อง','Hydroxychloroquine ต้องตรวจจอตา ส่วน leflunomide และ methotrexate ต้องดูค่าตับ','NSAIDs และ steroid แค่ลดอาการระหว่างรอ DMARDs ออกฤทธิ์']),
dict(k='stone',n='โรคเกาต์',al='เม่นผลึกยูริก',b='crystal',c='#6fd3e8',t='acid',
 tr='needle',d='เกราะผลึก 10 ตัวที่ตีโดนเข็มทิ่ม 1',rt='tophi',rn='Tophi และนิ่วกรดยูริก',rd='ก้อน tophi งอก ได้เกราะ 6 ทุกเทิร์น จนกว่าจะใช้ {k}',
 kl='ยาลดกรดยูริก',kc='d01:Allopurinol,Febuxostat',
 use='[Gg]out|uric',plus='d01:Colchicine,Allopurinol,Febuxostat,Prednisolone,Naproxen,Indomethacin,Etoricoxib;d06:Losartan;d13:Potassium citrate',cut='d06:Hydrochlorothiazide;d13:Tamsulosin,Tamsulosin (นิ่ว);d14:Calcium citrate',
 ci='[Gg]out|uric',no='d06:Aspirin,Furosemide,Chlorthalidone,Hydrochlorothiazide',
 g=['ตอนปวดเฉียบพลัน: colchicine ขนาดต่ำ, NSAIDs หรือ steroid ถ้ากินยาลดกรดยูริกอยู่แล้วไม่ต้องหยุด','ก่อนเริ่ม allopurinol ในคนไทยควรตรวจ HLA-B*58:01 กัน SJS/TEN','เป้าหมายกรดยูริกต่ำกว่า 6 mg/dL เริ่มขนาดต่ำแล้วค่อยเพิ่ม พร้อมยากันกำเริบ 3–6 เดือน']),
dict(k='fit',n='โรคลมชัก',al='สมองลัดวงจร',b='brain',c='#ff9db0',t='volt',
 tr='twitch',d='กระตุก ทุกเทิร์นสุ่ม 1 ตัวของเราให้ตีไม่ได้',rt='status',rn='Status epilepticus',rd='ชักไม่หยุด เราใช้การ์ดทุกใบ มันตี 2 จนกว่าจะใช้ {k}',
 kl='benzodiazepine',kc='d03:Lorazepam',
 use='ชัก(?!นำ)|[Ee]pilep',cut='d12:Magnesium sulfate;d14:Vitamin B6',ci='ชัก|[Ee]pilep|[Ss]eizure',no='d02:Meropenem',
 g=['Carbamazepine ต้องตรวจ HLA-B*15:02 ก่อน เพราะคนไทยมียีนนี้บ่อยและเสี่ยง SJS/TEN','Valproate ทำให้ทารกพิการ เลี่ยงในหญิงวัยเจริญพันธุ์','Phenytoin เป็น zero-order เพิ่มขนาดนิดเดียวระดับยาอาจพุ่ง ห้ามหยุดยากันชักเอง']),
dict(k='eye',n='ต้อหิน',al='ต้อหินตาเดียว',b='eye',c='#ffd24d',t='eye',
 tr='narrow',d='ลานสายตาแคบ เห็นการ์ดในมือทีละ 3 ใบ',rt='rush',rn='มุมตาปิดเฉียบพลัน',rd='ตามัวเร็ว เวลาตอบเหลือ 15 วินาที จนกว่าจะใช้ {k}',
 kl='ยาลดความดันตาที่ออกฤทธิ์เร็ว',kc='%aqueous;d11:Mannitol,Pilocarpine',
 use='[Gg]laucoma|ocular hypertension|กันความดันตา',plus='d11:Pilocarpine',ci='ต้อหิน|[Gg]laucoma|มุมปิด|มุมตาแคบ|มุมแคบ',no='d11:Prednisolone;d10:Topiramate',
 g=['Prostaglandin analog เช่น latanoprost เป็นตัวแรก หยอดวันละครั้งก่อนนอน แต่ออกฤทธิ์ช้า','Timolol หยอดตาห้ามในคนเป็นหอบหืด กดหัวตาหลังหยอดเพื่อลดการดูดซึม','หยอดสองขวดห่างกันอย่างน้อย 5 นาที']),
dict(k='bp',n='ความดันโลหิตสูง',al='โกเลมหม้อแรงดัน',b='golem',c='#d9433b',t='heart',
 tr='hush',d='เพชฌฆาตเงียบ 2 เทิร์นแรกไม่บอกว่าจะทำอะไร',rt='sweep',rn='Hypertensive emergency',rd='อวัยวะเสียหายพร้อมกัน ตีทีมเราทุกตัว',
 use='ความดันสูง|^ความดัน(?!ตก|ต่ำ|ใน)',plus='d06:Metoprolol',cut='d08:Ergometrine',ci='ความดันสูง|ความดันคุมไม่ได้|[Hh]ypertension',no='d12:Norepinephrine,Epinephrine,Vasopressin,Dopamine;%nsaid',
 g=['เป้าหมายทั่วไปต่ำกว่า 130/80 mmHg ถ้าทนได้','ยากลุ่มแรก: ACEI หรือ ARB, CCB กลุ่ม DHP และ thiazide ไม่ใช้ ACEI คู่กับ ARB','ห้าม ACEI และ ARB ในคนท้อง ไอแห้งจาก ACEI ให้เปลี่ยนเป็น ARB']),
dict(k='lung',n='หอบหืด',al='หลอดลมหดเกร็ง',b='ghost',c='#3fa79b',t='lung',
 tr='tight',d='หลอดลมตีบ แรงขึ้นทุกเทิร์น จนกว่าจะใช้ {k}',rt='gasp',rn='Status asthmaticus',rd='ออกซิเจนต่ำ ATP หายไป 1 ทุกเทิร์น จนกว่าจะใช้ {k}',
 kl='ยาขยายหลอดลม',kc='%b2;d05:Ipratropium,Tiotropium,Theophylline',
 use='หอบ|[Aa]sthma',plus='%b2;d05:Ipratropium,Tiotropium,Theophylline,Budesonide,Fluticasone,Beclomethasone,Montelukast,Zafirlukast,Prednisolone',cut='d05:Carbocisteine,Epinephrine;d01:Morphine',ci='หอบ|[Aa]sthma',no='%nsbb;d06:Aspirin;d01:Morphine',
 g=['ทุกคนต้องได้ ICS ไม่ใช้ยาขยายหลอดลมออกฤทธิ์สั้น (SABA) ตัวเดียว','ยาบรรเทาที่แนะนำเป็นอันดับแรกคือ ICS-formoterol','บ้วนปากทุกครั้งหลังพ่น ICS กันเชื้อราในปาก']),
dict(k='sugar',n='เบาหวานชนิดที่ 2',al='ก้อนน้ำตาลล้น',b='crystal',c='#e39a3b',t='sugar',
 tr='resist',d='ดื้อ insulin การ์ดใบแรกของแต่ละเทิร์นแรงลดลง 30%',rt='syrup',rn='HHS น้ำตาลสูงวิกฤต',rd='เลือดข้นและขาดน้ำ ตอบผิดแล้วมันฟื้นเลือด 3',
 plus='%antidm',no='%steroid;d12:Dextrose;d03:Olanzapine',
 g=['มีโรคหัวใจล้มเหลวหรือไตเสื่อม ให้เลือก SGLT2 inhibitor หรือ GLP-1 RA โดยไม่ต้องรอค่า A1C','Metformin ห้ามเมื่อ eGFR ต่ำกว่า 30 เพราะเสี่ยง lactic acidosis','Sulfonylurea และ insulin ทำให้น้ำตาลต่ำ แก้ด้วยน้ำตาล 15 g แล้ววัดซ้ำใน 15 นาที']),
dict(k='acid',n='กรดไหลย้อน',al='กระเพาะพ่นกรด',b='flame',c='#b7d94c',t='gut',
 tr='splash',d='กรดกระเด็น ตัวแรกที่ตีในแต่ละเทิร์นเสียเลือด 3',rt='erode',rn='หลอดอาหารอักเสบเป็นแผล',rd='กรดกัดทะลุเกราะของเรา จนกว่าจะใช้ {k}',
 kl='PPI',kc='%ppi',
 plus='%ppi;d07:Famotidine,Aluminum,Magnesium;d14:Calcium carbonate',ci='หลอดอาหาร|GERD',no='%nsaid;d06:Aspirin,Nifedipine;d04:Alendronate;d05:Theophylline;d13:Oxybutynin;d02:Doxycycline;d14:Potassium chloride',
 g=['PPI กินก่อนอาหารเช้า 30–60 นาที นาน 8 สัปดาห์','สัญญาณเตือน: กลืนลำบาก น้ำหนักลด ซีด ถ่ายดำ ต้องส่งพบแพทย์','ลดน้ำหนัก ไม่นอนหลังกินข้าว 3 ชั่วโมง และยกหัวเตียงสูง']),
dict(k='skin',n='สะเก็ดเงิน',al='นิ่มเกล็ดเงิน',b='golem',c='#e59a86',t='skin',
 tr='scale',d='ผิวหนาเร็ว เกราะงอก 3 ทุกเทิร์น',rt='burst',rn='Erythroderma แดงทั้งตัว',rd='เกล็ดระเบิด ไม่มีเกราะแล้ว แต่ตีทีมเราทุกตัว',
 use='[Pp]soriasis|สะเก็ดเงิน',plus='d15:Calcipotriol,Calcipotriol-betamethasone,Tazarotene,Betamethasone,Clobetasol,Mometasone,Triamcinolone,Hydrocortisone,Tacrolimus;d01:Methotrexate',
 no='d03:Lithium;d10:Propranolol;d06:Atenolol;d01:Hydroxychloroquine,Indomethacin,Prednisolone;d09:Prednisolone,Prednisone,Dexamethasone',
 g=['ยาทาหลัก: steroid คู่กับ calcipotriol ใช้ steroid อ่อนที่หน้าและข้อพับ','เลี่ยง steroid แบบกิน เพราะหยุดแล้วเห่อรุนแรงกว่าเดิม','Lithium, β-blocker และยากลุ่มต้านมาลาเรียทำให้กำเริบได้']),
dict(k='pale',n='โลหิตจางจากขาดธาตุเหล็ก',al='ผีเม็ดเลือดซีด',b='ghost',c='#f3d9d0',t='blood',
 tr='drain',d='ดูดเลือด ตีเราได้เท่าไร ฟื้นเลือดครึ่งหนึ่ง',rt='faint',rn='ซีดรุนแรง หัวใจทำงานหนัก',rd='ออกซิเจนไม่พอ ATP หายไป 1 ทุกเทิร์น จนกว่าจะใช้ {k}',
 kl='ธาตุเหล็ก',kc='%iron',
 plus='%iron;d14:Vitamin C',no='d14:Calcium carbonate;%ppi;d07:Famotidine,Aluminum,Magnesium;d06:Aspirin;d01:Ibuprofen,Diclofenac;d02:Doxycycline',
 g=['กินตอนท้องว่างกับ vitamin C วันละครั้งหรือวันเว้นวัน อุจจาระดำเป็นเรื่องปกติ','ห่างจากนม ชา แคลเซียม และยาลดกรดอย่างน้อย 2 ชั่วโมง','Hb ปกติแล้วกินต่ออีกราว 3 เดือนเพื่อเติม ferritin และต้องแยกธาลัสซีเมียก่อน']),
dict(k='acs',n='หลอดเลือดหัวใจตีบเฉียบพลัน',al='ก้อนไขมันอุดหัวใจ',b='golem',c='#e0a93c',t='heart blood',
 tr='plaque',d='ก้อนไขมันโตเงียบ เกราะหนาขึ้นทุกเทิร์นจนถึง 6',rt='stemi',rn='STEMI ลิ่มเลือดอุดสนิท',rd='ต้องตีให้เสียเลือด 40% ภายใน 3 เทิร์น ไม่อย่างนั้นโดนท่าใหญ่ทุกตัว',
 plus='d06:Aspirin,Atorvastatin,Metoprolol,Bisoprolol,Ramipril,Enalapril,Lisinopril,Valsartan',
 no='%nsaid;d10:Sumatriptan;d13:Sildenafil,Tadalafil;d08:Ergometrine;d04:Levothyroxine',
 g=['เคี้ยว aspirin ทันทีถ้าไม่มีข้อห้าม แล้วใช้คู่กับ P2Y12 inhibitor อย่างน้อย 12 เดือนถ้าไม่เสี่ยงเลือดออก','ให้ statin ขนาดสูงทุกคน ไม่ต้องรอผล LDL','ห้าม nitrate ถ้าเพิ่งใช้ sildenafil ใน 24 ชั่วโมง หรือ tadalafil ใน 48 ชั่วโมง']),
dict(k='graves',n='ไทรอยด์เป็นพิษ',al='ผีเสื้อไทรอยด์คลั่ง',b='ghost',c='#d6568f',t='horm',
 tr='rapid',d='เผาผลาญเร็ว ทุกเทิร์นที่ 3 ตี 2 ครั้ง',rt='surge',rn='Thyroid storm',rd='พายุไทรอยด์ เวลาตอบเหลือ 20 วินาที จนกว่าจะใช้ {k}',
 kl='ยาต้านไทรอยด์หรือ propranolol',kc='d04:Methimazole,Carbimazole;d10:Propranolol',
 plus='d04:Methimazole,Carbimazole;d10:Propranolol;d06:Atenolol,Metoprolol;d09:Hydrocortisone;d12:Hydrocortisone',
 no='d04:Levothyroxine;d12:Amiodarone,Salbutamol;d05:Salbutamol,Terbutaline',
 g=['Methimazole เป็นตัวแรก ส่วน PTU ใช้ในไตรมาสแรกของการตั้งครรภ์และ thyroid storm','ไข้ เจ็บคอ แผลในปาก ให้หยุดยาและตรวจเม็ดเลือดขาวทันที เพราะอาจเป็น agranulocytosis','Propranolol คุมใจสั่นและมือสั่นระหว่างรอยาต้านไทรอยด์ออกฤทธิ์']),
dict(k='bone',n='กระดูกพรุน',al='ยักษ์กระดูกพรุน',b='golem',c='#b9a77d',t='bone',
 tr='gnaw',d='ทุกครั้งที่โดนตี osteoclast แทะเกราะของเรา 1',rt='frail',rn='กระดูกหักจากแรงเบา',rd='สะโพกหัก ทุกเทิร์นสุ่ม 1 ตัวของเราให้ตีไม่ได้ จนกว่าจะใช้ {k}',
 kl='alendronate หรือ teriparatide',kc='d04:Alendronate,Teriparatide',
 plus='d04:Alendronate,Teriparatide;d14:Calcium carbonate,Calcium citrate,Vitamin D3',
 no='d01:Prednisolone;d09:Prednisolone,Prednisone,Dexamethasone;d08:Letrozole,Medroxyprogesterone;d10:Phenytoin,Carbamazepine;d04:Pioglitazone',
 g=['วินิจฉัยเมื่อ T-score เท่ากับหรือต่ำกว่า −2.5 หรือมีกระดูกหักจากแรงกระแทกเบา','Alendronate กินตอนท้องว่างกับน้ำเปล่า แล้วห้ามนอนอย่างน้อย 30 นาที','ใช้ steroid นาน 3 เดือนขึ้นไป ต้องประเมินกระดูกทุกคน']),
dict(k='copd',n='ปอดอุดกั้นเรื้อรัง',al='ปล่องควันปอดโป่ง',b='ghost',c='#77808f',t='lung',
 tr='trap',d='ลมค้างในปอด เทิร์นไหนเสียเลือดไม่ถึง 8 มันเก็บแรง 3 ไว้ปล่อยในท่าใหญ่',rt='smoke',rn='กำเริบเฉียบพลัน CO₂ คั่ง',rd='ควันหนา ทุกเทิร์นตัวเลือกถูกบังจนกว่าจะตอบถูก 1 ข้อ',
 plus='%b2;d05:Tiotropium,Ipratropium,Theophylline,Carbocisteine,Prednisolone,Methylprednisolone,Budesonide,Fluticasone;d09:Prednisolone;d02:Azithromycin',
 no='%nsbb;%opioid;%benzo',xcut='d01:Tramadol',
 g=['ยาหลักคือยาขยายหลอดลมออกฤทธิ์ยาว: LAMA และ LABA','เพิ่ม ICS เมื่อกำเริบบ่อยและ eosinophil สูง โดยเฉพาะตั้งแต่ 300 ขึ้นไป แต่ ICS เพิ่มความเสี่ยงปอดอักเสบ','เลิกบุหรี่ได้ผลที่สุด ตอนกำเริบให้ออกซิเจนเป้าหมาย SpO₂ 88–92%']),
dict(k='ana',n='แพ้รุนแรงเฉียบพลัน',al='แมสต์เซลล์ระเบิด',b='virus',c='#8d63c9',t='germ',
 tr='hista',d='หลั่ง histamine ตอบผิดแล้วทีมเราทุกตัวเสียเลือด 2',rt='anaph',rn='Anaphylactic shock',rd='นับถอยหลัง 3 เทิร์นแล้วโดนท่าใหญ่ทุกตัว จนกว่าจะใช้ {k}',
 kl='epinephrine',kc='d05:Epinephrine;d12:Epinephrine',
 plus='d05:Epinephrine,Salbutamol,Methylprednisolone;d12:Epinephrine,Salbutamol,Norepinephrine,Hydrocortisone;d09:Hydrocortisone,Methylprednisolone',
 no='%nsbb;%acei;d02:Penicillin,Amoxicillin;d01:Ibuprofen,Diclofenac,Morphine',
 g=['Epinephrine ฉีดเข้ากล้ามต้นขาด้านนอกทันที 0.01 mg/kg สูงสุด 0.5 mg ในผู้ใหญ่ ซ้ำได้ทุก 5–15 นาที','ยาแก้แพ้และ steroid เป็นยาเสริม ห้ามใช้แทน epinephrine','คนที่ใช้ β-blocker อาจไม่ตอบสนองต่อ epinephrine ให้ใช้ glucagon']),
dict(k='tb',n='วัณโรคปอด',al='อัศวินเกราะขี้ผึ้ง',b='golem',c='#b5523b',t='germ lung',
 tr='wax',d='เกราะขี้ผึ้ง ตีเข้าครึ่งเดียว จนกว่าจะตอบถูกติดกัน 3 ข้อ ตอบผิดเริ่มนับใหม่',rt='mdr',rn='วัณโรคดื้อยาหลายขนาน',rd='เชื้อดื้อยา การ์ดที่เคยใช้กับมันแล้ว ใช้ซ้ำแรงเหลือครึ่งเดียว',
 plus='d02:Isoniazid,Levofloxacin;d14:Vitamin B6',
 no='d07:Aluminum;d08:Combined;d01:Methotrexate,Leflunomide;d02:Amoxicillin,Cephalexin',
 g=['สูตรมาตรฐาน 2HRZE/4HR: isoniazid (H), rifampicin (R), pyrazinamide (Z), ethambutol (E) 2 เดือน แล้วต่อ H กับ R อีก 4 เดือน','พิษเด่น: R ปัสสาวะสีส้มและเร่ง CYP, H ชาปลายมือเท้าจึงให้คู่ vitamin B6, Z กรดยูริกสูง, E ตามัวแยกสีไม่ได้','H, R และ Z เป็นพิษต่อตับ กินยาไม่ครบทำให้เชื้อดื้อยา']),
dict(k='hp',n='แผลในกระเพาะจากเชื้อ H. pylori',al='เกลียวเจาะกระเพาะ',b='virus',c='#c2577a',t='gut germ',
 tr='urea',d='เมฆแอมโมเนีย กันการโจมตีครั้งแรกของเราทุกเทิร์น',rt='bleed',rn='แผลเลือดออก',rd='เลือดออกในกระเพาะ เราเสียเลือด 3 ทุกเทิร์น จนกว่าจะใช้ {k}',
 kl='PPI',kc='%ppi',
 plus='%ppi;d02:Metronidazole,Amoxicillin,Clarithromycin,Levofloxacin;d07:Sucralfate',
 no='%nsaid;d06:Aspirin;d04:Alendronate;d09:Prednisolone,Dexamethasone',
 g=['สาเหตุหลักคือเชื้อ H. pylori และยากลุ่ม NSAIDs','เมื่อไม่รู้ผลดื้อยา ใช้ PPI, bismuth, tetracycline และ metronidazole นาน 14 วัน ใช้ clarithromycin เมื่อรู้ว่าเชื้อยังไวเท่านั้น','Metronidazole ห้ามดื่มเหล้า ส่วน bismuth ทำให้ลิ้นและอุจจาระดำ']),
dict(k='uc',n='ลำไส้ใหญ่อักเสบเรื้อรัง',al='งูลำไส้อักเสบ',b='flame',c='#d9694f',t='gut pain',
 tr='burn',d='อักเสบต่อเนื่อง โดนตีแล้วแสบสะสมถึง 3 เสียเลือดเท่านั้นทุกเทิร์น ใช้ยาตรงโรคหายแสบ',rt='mega',rn='Toxic megacolon',rd='ลำไส้พองใกล้แตก เลือดมันเหลือไม่ถึง 1 ใน 4 เมื่อไร เทิร์นนั้นระเบิดใส่เราทุกตัว',
 plus='d07:Mesalazine;d01:Sulfasalazine,Prednisolone;d09:Prednisolone,Hydrocortisone,Methylprednisolone,Budesonide;d14:Folic acid',
 no='d01:Ibuprofen,Naproxen,Diclofenac;d07:Loperamide;d02:Clindamycin;d01:Morphine',
 g=['Mesalazine เป็นตัวแรกในโรคระดับน้อยถึงปานกลาง ใช้แบบกินคู่กับแบบสวนได้ผลดีกว่ากินอย่างเดียว','Steroid ใช้คุมตอนกำเริบ ไม่ใช้คุมโรคระยะยาว','Sulfasalazine ขวางการดูดซึม folate ให้เสริม folic acid']),
dict(k='pd',n='พาร์กินสัน',al='หุ่นไขลานฝืด',b='golem',c='#5f7f8c',t='nt brain',
 tr='stiff',d='ตัวแข็งเกร็ง ได้เกราะ 6 ทุกเทิร์น แต่โจมตีได้เทิร์นเว้นเทิร์น',rt='onoff',rn='On-off และ dyskinesia',rd='เทิร์นคี่ตี 2 ครั้ง เทิร์นคู่แข็งเป็นน้ำแข็ง ตีไม่เข้า จนกว่าจะใช้ {k}',
 kl='entacapone หรือ selegiline',kc='d10:Entacapone,Selegiline',
 plus='d10:Levodopa,Pramipexole,Selegiline,Entacapone;d08:Bromocriptine;d07:Domperidone',
 no='d03:Haloperidol,Risperidone,Olanzapine;d07:Metoclopramide',
 g=['Levodopa ให้คู่ carbidopa เพื่อกันถูกเปลี่ยนนอกสมอง กินห่างอาหารโปรตีนสูง','ห้าม metoclopramide แก้คลื่นไส้ ให้เลือก domperidone','ยาหมดฤทธิ์ก่อนมื้อถัดไป (wearing-off) แก้ด้วยแบ่งมื้อถี่ขึ้น หรือเพิ่ม entacapone หรือ MAO-B inhibitor']),
dict(k='mig',n='ไมเกรน',al='ค้อนทุบครึ่งหัว',b='brain',c='#7a4fa3',t='pain brain',
 tr='aura',d='แสงวาบบังตัวเลือก 1 ข้อทุกครั้ง ถ้าข้อที่เห็นไม่มีข้อไหนถูก คำตอบอยู่ใต้แสง',rt='moh',rn='ปวดหัวจากใช้ยาเกิน',rd='ยิ่งใช้ยาบ่อยยิ่งปวด ใช้การ์ดเดิมซ้ำ มันแรงขึ้น 2',
 plus='d10:Sumatriptan,Propranolol,Topiramate,Amitriptyline,Valproate;d01:Paracetamol,Ibuprofen,Naproxen;d07:Metoclopramide;d03:Amitriptyline,Valproate',
 no='d08:Combined,Ethinylestradiol,Ergometrine;%opioid',
 g=['Triptan กินทันทีที่เริ่มปวด ห้ามในคนเป็นโรคหัวใจขาดเลือด','ปวดบ่อยให้ใช้ยาป้องกัน เช่น propranolol, topiramate, amitriptyline','คนที่มี aura ห้ามยาคุมฮอร์โมนรวม เพราะเสี่ยง stroke']),
dict(k='bd',n='ไบโพลาร์',al='สองหน้าสุริยันจันทรา',b='flame',c='#e2913a',t='nt brain',
 tr='polar',d='สลับขั้ว เทิร์นคี่ตีแรง เทิร์นคู่ฟื้นเลือด 4',rt='mania',rn='Mania เฉียบพลัน',rd='หยุดไม่อยู่ ตี 3 ครั้งทุกเทิร์น แต่ไม่ระวังตัว โดนเราตีเจ็บขึ้น 30%',
 plus='d03:Lithium,Valproate,Quetiapine,Olanzapine,Risperidone,Aripiprazole;d10:Lamotrigine,Carbamazepine,Valproate',
 no='d03:Venlafaxine,Amitriptyline;d10:Amitriptyline;d01:Ibuprofen,Naproxen,Diclofenac,Prednisolone;d06:Hydrochlorothiazide,Chlorthalidone,Enalapril',
 g=['Lithium ระดับคุมโรค 0.6–1.0 mEq/L เกิน 1.5 เริ่มเป็นพิษ','NSAIDs, thiazide และ ACEI ทำให้ระดับ lithium สูงขึ้น ต้องกินน้ำและเกลือให้คงที่','ใช้ยาต้านเศร้าตัวเดียวอาจพลิกเป็น mania ส่วน lamotrigine ต้องเพิ่มขนาดช้ากัน SJS']),
dict(k='sz',n='จิตเภท',al='วิทยุเสียงหลอน',b='golem',c='#3d7d8f',t='nt brain',
 tr='voice',d='เสียงหลอนกระซิบให้เลือก 1 ข้อ ส่วนใหญ่เป็นข้อผิด ตอบผิดตามเสียง เสียเลือด 4',rt='static',rn='กำเริบหลังหยุดยา',rd='คลื่นรบกวน ใช้การ์ดใบแรกของเทิร์นแล้ว ใบที่เหลือในมือถูกสลับใหม่หมด จนกว่าจะใช้ {k}',
 kl='ยาต้านโรคจิต',kc='d03:Haloperidol,Risperidone,Olanzapine,Quetiapine,Aripiprazole',
 plus='d03:Haloperidol,Risperidone,Olanzapine,Quetiapine,Aripiprazole,Lorazepam',
 no='d10:Levodopa,Pramipexole;d03:Bupropion;d08:Bromocriptine;d04:Cabergoline',
 g=['ยาบล็อก D₂: haloperidol และ risperidone เด่นเรื่อง EPS ส่วน olanzapine เด่นเรื่องน้ำหนักและน้ำตาล','ไข้สูง ตัวแข็ง สับสน ให้นึกถึง NMS หยุดยาทันที','ดื้อยา 2 ตัวขึ้นไปใช้ clozapine และต้องตรวจเม็ดเลือดขาว']),
dict(k='ckd',n='ไตวายเรื้อรัง',al='โกเลมไตกรองตัน',b='golem',c='#9a4b3f',t='water',
 tr='waste',d='ของเสียคั่ง ใช้การ์ดเกิน 2 ใบในเทิร์นเดียว ใบที่เกินทำให้ทีมเสียเลือดใบละ 1',rt='hyperk',rn='Hyperkalemia',rd='โพแทสเซียมสูง หัวใจใกล้หยุด เราตีเข้าครึ่งเดียว จนกว่าจะใช้ {k}',
 kl='calcium gluconate',kc='d12:Calcium gluconate',
 plus='%acei;%arb;d04:Dapagliflozin,Empagliflozin,Canagliflozin,Cinacalcet;d06:Furosemide;d14:Calcium carbonate,Vitamin D3;d12:Calcium gluconate,Insulin-dextrose,Salbutamol,Sodium bicarbonate',
 no='d01:Ibuprofen,Naproxen,Diclofenac;d02:Gentamicin;d14:Potassium chloride,Magnesium oxide;d13:Potassium citrate;d07:Magnesium,Aluminum',
 g=['นิยาม: eGFR ต่ำกว่า 60 หรือมีความเสียหายของไต นานเกิน 3 เดือน','ACEI หรือ ARB คู่กับ SGLT2 inhibitor ชะลอไตเสื่อม','โพแทสเซียมสูงและคลื่นหัวใจเปลี่ยน: ให้ calcium gluconate ก่อนเพื่อปกป้องหัวใจ แล้วตามด้วย insulin กับ dextrose']),
dict(k='uti',n='กระเพาะปัสสาวะอักเสบ',al='อีโคไลปีนท่อ',b='virus',c='#c98a2e',t='germ water',
 tr='climb',d='ปีนท่อขึ้นไต เทิร์นไหนเสียเลือดไม่ถึง 8 มันขึ้น 1 ขั้น ครบ 3 ขั้นโดนท่าใหญ่ทุกตัว',rt='pyelo',rn='กรวยไตอักเสบ',rd='ไข้หนาวสั่น ตี 2 ครั้งทุกเทิร์น โดนแล้วแสบสะสมถึง 3 ใช้ยาตรงโรคหายแสบ',
 plus='d02:TMP-SMX,Ciprofloxacin,Levofloxacin,Ceftriaxone,Cephalexin,Amoxicillin-clavulanate,Gentamicin',
 no='d02:Azithromycin,Clarithromycin,Clindamycin,Cloxacillin,Metronidazole,Amoxicillin',
 g=['เชื้อหลักคือ E. coli ตัวเลือกแรกคือ nitrofurantoin, fosfomycin หรือ TMP-SMX ตามความไวของเชื้อในพื้นที่','มีไข้ หนาวสั่น ปวดเอว ให้นึกถึงกรวยไตอักเสบและส่งพบแพทย์','พบเชื้อแต่ไม่มีอาการไม่ต้องรักษา ยกเว้นคนท้องหรือก่อนผ่าตัดทางเดินปัสสาวะ']),
dict(k='bph',n='ต่อมลูกหมากโต',al='วอลนัตบีบท่อ',b='golem',c='#8c6a3f',t='sex water',
 tr='squeeze',d='บีบท่อปัสสาวะ เราจั่วการ์ดได้น้อยลง 1 ใบทุกเทิร์น',rt='retain',rn='ปัสสาวะไม่ออกเฉียบพลัน',rd='อุดตันสนิท จั่วได้เทิร์นละ 3 ใบ จนกว่าจะใช้ {k}',
 kl='α₁-blocker',kc='d13:Tamsulosin,Silodosin,Alfuzosin,Doxazosin,Terazosin',
 plus='d13:Tamsulosin,Silodosin,Alfuzosin,Doxazosin,Terazosin,Finasteride,Dutasteride,Tadalafil;d08:Finasteride,Dutasteride',
 no='d13:Oxybutynin,Tolterodine;d03:Amitriptyline;d10:Amitriptyline;d11:Phenylephrine;d08:Testosterone',
 g=['α₁-blocker เห็นผลในไม่กี่วัน แต่ไม่ลดขนาดต่อม ระวังหน้ามืดตอนลุก','5α-reductase inhibitor ต้องรอราว 6 เดือน และทำให้ค่า PSA ลดลงครึ่งหนึ่ง','เลี่ยงยาแก้แพ้รุ่นแรก ยาแก้คัดจมูกชนิดกิน และ anticholinergic']),
dict(k='hf',n='หัวใจล้มเหลว',al='ไททันหัวใจล้า',b='titan',c='#b8344a',t='heart',s=1,
 tr='pool',d='น้ำคั่ง ทุกเทิร์นฟื้นเลือด 3 และแรงขึ้น 1 ตอบผิดเสียเลือด 3',rt='drown',rn='น้ำท่วมปอดเฉียบพลัน',rd='คลื่นน้ำซัด ทุกตัวเสียเลือด 2 ทุกเทิร์น จนกว่าจะใช้ {k}',
 kl='loop diuretic',kc='d06:Furosemide',
 use='HF|heart failure|หัวใจล้มเหลว',plus='d06:Losartan',cut='d14:CoQ10',ci='[Hh]eart failure|HF|หัวใจวาย|หัวใจล้มเหลว',no='%nsaid;%nondhp;d04:Pioglitazone',
 g=['ยา 4 เสาหลักที่ลดการตาย: ARNI หรือ ACEI หรือ ARB, β-blocker, MRA และ SGLT2 inhibitor','β-blocker ที่มีหลักฐาน: bisoprolol, carvedilol และ metoprolol succinate เริ่มขนาดต่ำตอนไม่มีน้ำเกิน','Furosemide ลดบวมได้ แต่ไม่ลดการตาย ให้คนไข้ชั่งน้ำหนักทุกวัน']),
dict(k='sepsis',n='ติดเชื้อในกระแสเลือด',al='คราเคนติดเชื้อในเลือด',b='kraken',c='#9a7bf0',t='germ blood',s=1,
 tr='arms',d='เชื้อลาม แรงขึ้นทุกเทิร์น เทิร์นคู่ตีตัวหลังสุด ตอบผิดเสียเลือด 3',rt='shock',rn='Septic shock',rd='ความดันตก ทุกตัวเสียเลือดสูงสุด 2 ทุกเทิร์น จนกว่าจะใช้ {k}',
 kl='ยาเพิ่มความดัน',kc='d12:Norepinephrine,Vasopressin,Epinephrine;d05:Epinephrine',
 plus='d02:Meropenem,Ceftriaxone,Cefepime,Gentamicin,Metronidazole;d12:Norepinephrine,Vasopressin,Epinephrine,Hydrocortisone;d05:Epinephrine;d09:Hydrocortisone',
 no='%acei;%arb;%dhp;%b1sel;d04:Metformin;d12:Dopamine',
 g=['สงสัยติดเชื้อและมี shock ให้ยาฆ่าเชื้อแบบครอบคลุมกว้างภายใน 1 ชั่วโมง','Norepinephrine เป็นยาเพิ่มความดันตัวแรก เป้าหมาย MAP ประมาณ 65 mmHg','ยังต้องพึ่งยาเพิ่มความดันอยู่ ให้พิจารณา hydrocortisone']),
dict(k='cancer',n='มะเร็งเต้านม',al='ราชินีเซลล์แบ่งตัว',b='hydra',c='#58c08a',t='dna',s=1,
 tr='split',d='แบ่งตัวทุกเทิร์น ลูกน้องเพิ่มแรงตัวละ 2 ตอบถูกกำจัดได้ ตอบผิดเสียเลือด 3',rt='meta',rn='ระยะแพร่กระจาย',rd='ลูกน้อง 4 ตัวบังไว้ ตีเข้าครึ่งเดียว ตอบถูกกำจัดได้ทีละตัว',
 plus='d16:Cyclophosphamide,Doxorubicin,Epirubicin,Paclitaxel,Docetaxel,5-FU,Capecitabine,Gemcitabine,Carboplatin,Cisplatin,Trastuzumab;d08:Letrozole;d07:Ondansetron',
 no='d08:Combined,Ethinylestradiol,Medroxyprogesterone,Levonorgestrel,Norethisterone,Drospirenone',
 g=['ดูตัวรับก่อนเลือกยา: ER บวกใช้ยาต้านฮอร์โมน HER2 บวกใช้ trastuzumab ไม่มีทั้งหมดใช้เคมีบำบัดเป็นหลัก','Doxorubicin และ trastuzumab เป็นพิษต่อหัวใจ ต้องตรวจการบีบตัวของหัวใจ','Letrozole ใช้ในวัยหมดประจำเดือน และทำให้กระดูกบาง'])]
# การ์ดความรู้ประจำอวัยวะ: A&P และเวทที่พูดถึงที่นั้นหรือกลไกของโรคนั้นตรง ๆ (บท ชื่อการ์ด)
ORG={k:[x.strip() for x in l.split(';')] for k,l in (r.split('=',1) for r in """
germ=a35 Gas Exchange;a34 Lung Mechanics;a29 White blood cells;a29 Immunity
mood=a14 Limbic;a14 Limbic structures;a14 Emotion;a10 Serotonin;a10 Catecholamine;a10 NT cycle;a07 Synapse;a07 Transmission;b12 สารชีวภาพ
pain=a27 โครงสร้าง synovial joint;a27 Synovial joint 6 แบบ;a27 ข้อต่อสำคัญและ osteoarthritis;a27 Cartilage 3 ชนิด;a15 Pain;a25 Eicosanoids;a23 Cortisol
stone=a27 ข้อต่อสำคัญและ osteoarthritis;a39 Kidney Filtration;a40 Renal Tubule;a41 Acid–Base;b13 สลาย purine;b13 สังเคราะห์ purine
cancer=a02 Nucleus;a02 Microtubules;b06 DNA;b07 DNA replication;b07 Mutation & repair;b07 การควบคุมยีน;b13 NDP, NTP, dNTP;b13 สังเคราะห์ pyrimidine
fit=a12 Epilepsy;a12 EEG;a13 Cortex layers;a10 Amino acid NT;a06 AP: Action Potential;a06 Refractory;a07 PSP;a08 Lobes
eye=a19 Eye structure;a19 Aqueous;a19 Retina;a19 Visual field;a19 Eye disease
bp=a33 Blood Pressure;a32 Cardiac Output;a23 Aldosterone และ RAAS;a28 Smooth muscle;a23 α/β receptor และผล;a25 EPO, renin, ANP;b14 เกลือแร่ & น้ำ
lung=a34 Lung Mechanics;a35 Gas Exchange;a28 Smooth muscle;a23 α/β receptor และผล;a25 Eicosanoids;a04 cAMP
sugar=a24 Islet of Langerhans;a24 Blood glucose;a24 การหลั่ง insulin;a24 Incretin;a24 Insulin actions;a24 Glucagon และ fed vs fast;b09 Glycolysis;b09 Gluconeogenesis;b09 Glycogen;b11 Ketone bodies
acid=a36 GI Motility;a37 Digestion;a25 Pineal, thymus, GI;b01 pH & ทฤษฎีกรด-เบส;o01 กรด–เบส
skin=a30 Tissue & Skin;a15 Fine touch;a15 Temperature;a29 Immunity;a29 White blood cells;a23 Cortisol
pale=a29 Hemopoiesis;a29 RBC และ hemoglobin;a29 องค์ประกอบและหน้าที่;a25 EPO, renin, ANP;a26 ชนิดกระดูกและ long bone;b14 วิตามินละลายน้ำ;b14 เกลือแร่ & น้ำ
hf=a31 Heart & ECG;a32 Cardiac Output;a33 Blood Pressure;a28 Cardiac muscle และตารางเทียบ;a23 Aldosterone และ RAAS;a25 EPO, renin, ANP;a23 α/β receptor และผล
sepsis=a29 White blood cells;a29 Immunity;a29 Coagulation cascade;a33 Blood Pressure;a32 Cardiac Output;a35 Gas Exchange
acs=a31 Heart & ECG;a32 Cardiac Output;a29 Vascular spasm และ platelet plug;a29 Coagulation cascade;a29 Fibrinolysis, anticoagulant, ยา, lab;a28 Cardiac muscle และตารางเทียบ;b11 TAG, PL, Cholesterol;b03 ปฏิกิริยา, Lipoprotein, การทดสอบ
graves=a22 Follicle และ thyroid hormone;a22 การสร้าง T3/T4;a22 TSH action และ iodine;a22 การขนส่งและ TBG;a22 กลไกออกฤทธิ์และ deiodination;a22 การควบคุมการหลั่ง;a22 ผลทางสรีรวิทยา;a22 Thyroid dysfunction;a23 α/β receptor และผล
bone=a26 Bone cells และ bone matrix;a26 Osteon, compact vs spongy;a26 การโตและการซ่อมกระดูกหัก;a26 Remodeling และ hormone;a25 Calcium และ phosphate;a25 Bone remodeling และ PTH;a25 Calcitriol;a25 Calcitonin และโรค parathyroid;b14 วิตามินละลายไขมัน
copd=a34 Lung Mechanics;a35 Gas Exchange;a28 Smooth muscle;a41 Acid–Base;a23 α/β receptor และผล;a10 ACh
ana=a29 Immunity;a29 White blood cells;a33 Blood Pressure;a28 Smooth muscle;a23 α/β receptor และผล;a23 Catecholamines;a04 GPCR
tb=a34 Lung Mechanics;a35 Gas Exchange;a29 Immunity;a29 White blood cells;a38 Liver & Bile;b14 วิตามินละลายน้ำ
hp=a36 GI Motility;a37 Digestion;a25 Pineal, thymus, GI;a25 Eicosanoids;a29 Immunity;b01 pH & ทฤษฎีกรด-เบส
uc=a36 GI Motility;a37 Digestion;a29 Immunity;a29 White blood cells;a25 Eicosanoids;a23 Cortisol;b14 วิตามินละลายน้ำ
pd=a16 Basal ganglia;a16 BG disorders;a08 Basal ganglia;a10 Catecholamine;a10 ACh;a10 NT cycle;a09 BBB
mig=a15 Pain;a10 Serotonin;a09 Blood supply;a09 Autoregulation;a08 Meninges;a08 Lobes;a25 Eicosanoids
bd=a14 Limbic;a14 Emotion;a14 Behavior;a10 Serotonin;a10 Catecholamine;a12 Sleep-wake;a04 GPCR;a04 Ca²⁺
sz=a14 Limbic;a14 Behavior;a10 Catecholamine;a10 Serotonin;a10 NT cycle;a07 Synapse;a13 Cortex layers;a21 Prolactin
ckd=a39 Kidney Filtration;a40 Renal Tubule;a41 Acid–Base;a25 EPO, renin, ANP;a25 Calcium และ phosphate;a25 Calcitriol;a05 RMP;b14 เกลือแร่ & น้ำ
uti=a39 Kidney Filtration;a40 Renal Tubule;a29 Immunity;a29 White blood cells
bph=a42 Male Reproduction;a10 ANS effects;a10 ANS structure;a28 Smooth muscle;a39 Kidney Filtration;a23 α/β receptor และผล
""".strip().splitlines())}
# เหตุผลที่ยานั้นไม่เหมาะกับโรคนี้ ใช้เฉลยหลังจบด่าน: ชื่อยาหรือกลุ่มยา (regex) > เหตุผล บรรทัดแรกที่ตรงชนะ ทุกใบใน "ยาผิดโรค" ต้องมีครบ
WHY={k:[tuple(x.split('>',1)) for x in v.strip().splitlines()] for k,v in {
'germ':"""^Ciprofloxacin>ฤทธิ์ต่อ S. pneumoniae อ่อน ถ้าจะใช้กลุ่มนี้ให้เลือก levofloxacin
^Gentamicin>เข้าเนื้อปอดได้ไม่ดี และไม่ครอบคลุม S. pneumoniae
^Metronidazole>ครอบคลุมแค่เชื้อไม่ใช้ออกซิเจน ไม่ครอบคลุมเชื้อหลักของปอดอักเสบ
^Cloxacillin>เน้นเชื้อ S. aureus ไม่ใช่ตัวเลือกสำหรับเชื้อหลักของปอดอักเสบ
^Codeine>กดการไอ เสมหะจึงคั่งในปอด
^Morphine>กดการหายใจ ออกซิเจนยิ่งต่ำ""",
'mood':"""^Montelukast>มีคำเตือนเรื่องผลต่ออารมณ์ เช่น ซึมเศร้าและความคิดฆ่าตัวตาย
^Levetiracetam>ทำให้หงุดหงิด อารมณ์แปรปรวน หรือซึมเศร้าได้
^Metoclopramide>บล็อก D₂ ในสมอง ทำให้ซึมเศร้าได้
^Tramadol>ใช้ร่วมกับ SSRI หรือ SNRI เสี่ยง serotonin syndrome และชัก""",
'pain':"""Fluoroquinolone>ทำให้ปวดข้อ เอ็นอักเสบ หรือเอ็นขาดได้
^Letrozole>ลด estrogen ทำให้ปวดข้อและข้อฝืดได้บ่อย
^TMP-SMX>ใช้กับ methotrexate แล้วขวาง folate ซ้ำกัน กดไขกระดูกรุนแรง""",
'stone':"""^Aspirin>ขนาดต่ำทำให้ไตขับกรดยูริกได้น้อยลง
[Tt]hiazide|Loop>แย่งขับกับกรดยูริกที่ไต กรดยูริกในเลือดจึงสูงขึ้น""",
'cancer':"""estrogen|^Combined>estrogen กระตุ้นมะเร็งเต้านมที่มีตัวรับฮอร์โมน
.>ฮอร์โมนเพศหญิงกลุ่ม progestin กระตุ้นมะเร็งเต้านมที่มีตัวรับฮอร์โมนได้""",
'fit':"""^Tramadol|^Bupropion|^Metoclopramide>ทำให้สมองชักง่ายขึ้น (ลด seizure threshold)
^Theophylline>บล็อก adenosine receptor สมองจึงถูกกระตุ้นง่ายขึ้น
^Flumazenil>แย่งที่ BZD บน GABA-A ฤทธิ์กันชักจึงหายไปทันที
^Meropenem>ทำให้ระดับ valproate ในเลือดลดฮวบ จนคุมชักไม่อยู่""",
'eye':"""^Prednisolone>steroid ทำให้น้ำในลูกตาระบายออกยากขึ้น ใช้นานแล้วความดันตาขึ้น
^Phenylephrine>กระตุ้น α₁ ที่ม่านตา ม่านตาขยาย มุมตาที่แคบอยู่แล้วจึงปิดได้
^Duloxetine>เพิ่ม NE และ 5-HT ม่านตาขยายได้ ความดันตาจึงขึ้นในคนมุมตาแคบ
^Lorazepam|^Alprazolam>ข้อมูลยาห้ามใช้ในต้อหินมุมปิดเฉียบพลัน
^Levodopa>ข้อมูลยาห้ามใช้ในต้อหินมุมแคบ
^Topiramate>ทำให้ ciliary body บวม ดันมุมตาปิดเฉียบพลันได้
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
^Olanzapine>ทำให้น้ำหนักขึ้นและดื้อ insulin มากขึ้น
orticosteroid|Glucocorticoid>เพิ่มการสร้างน้ำตาลที่ตับ และทำให้ดื้อ insulin""",
'acid':"""^Alendronate>ระคายเยื่อบุหลอดอาหารโดยตรง
^Theophylline>คลายหูรูดหลอดอาหาร กรดจึงย้อนง่ายขึ้น
^Nifedipine>คลายกล้ามเนื้อเรียบของหูรูดหลอดอาหาร กรดจึงย้อนง่ายขึ้น
^Oxybutynin>ต้าน ACh หูรูดคลายและกระเพาะบีบตัวช้า กรดจึงย้อนง่ายขึ้น
^Doxycycline|^Potassium>เม็ดยาค้างในหลอดอาหารแล้วกัดจนเป็นแผลได้
NSAID|COX>ลด prostaglandin ที่ปกป้องเยื่อบุทางเดินอาหาร เสี่ยงแผลและเลือดออก""",
'skin':"""^Lithium>กระตุ้นเม็ดเลือดขาวและเซลล์ผิวหนัง ทำให้กำเริบได้
blocker>β-blocker ทำให้สะเก็ดเงินกำเริบได้
^Hydroxychloroquine>ยากลุ่มต้านมาลาเรียทำให้กำเริบได้
^Indomethacin>เพิ่ม leukotriene ทำให้กำเริบได้ในบางคน
.>ถ้าใช้ steroid แบบกิน พอหยุดยาแล้วเห่อรุนแรงกว่าเดิมได้""",
'pale':"""^Calcium|ntacid>จับธาตุเหล็กในลำไส้ ดูดซึมได้น้อยลง ต้องกินห่างกันอย่างน้อย 2 ชั่วโมง
PPI|pump|H₂>ลดกรดในกระเพาะ ธาตุเหล็กจึงละลายและดูดซึมได้น้อยลง
^Doxycycline>จับกับธาตุเหล็ก ดูดซึมได้น้อยลงทั้งคู่
.>ทำให้เลือดออกในทางเดินอาหารได้ จึงยิ่งเสียธาตุเหล็ก""",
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
blocker>ลดอัตราเต้นและแรงบีบของหัวใจ ความดันที่ตกอยู่จึงยิ่งต่ำ
^Metformin>เนื้อเยื่อขาดออกซิเจนอยู่แล้ว เสี่ยง lactic acidosis
^Dopamine>ทำให้หัวใจเต้นผิดจังหวะมากกว่า norepinephrine จึงไม่ใช่ตัวแรก""",
'acs':"""^Sumatriptan>กระตุ้น 5-HT₁B ที่หลอดเลือดหัวใจ หลอดเลือดจึงหดเกร็ง
^Ergometrine>ทำให้หลอดเลือดหัวใจหดเกร็ง
^Sildenafil|^Tadalafil>ใช้ร่วมกับ nitrate แล้วความดันตกรุนแรง และห้ามใช้เมื่อหัวใจเพิ่งขาดเลือด
^Levothyroxine>เร่งให้หัวใจเต้นเร็วและใช้ออกซิเจนมากขึ้น
NSAID|COX-2>เพิ่มความเสี่ยงหัวใจขาดเลือดซ้ำ ควรหยุดทันทีที่สงสัย ACS""",
'graves':"""^Levothyroxine>เพิ่มฮอร์โมนไทรอยด์ที่เกินอยู่แล้ว
^Amiodarone>มีไอโอดีนสูงมาก ทำให้ไทรอยด์เป็นพิษได้เอง
^Salbutamol|^Terbutaline>กระตุ้น β หัวใจที่เต้นเร็วอยู่แล้วจึงยิ่งเร็วขึ้น""",
'bone':"""^Letrozole>ลด estrogen กระดูกจึงบางลงเร็ว
^Medroxy>กด estrogen ใช้นานแล้วมวลกระดูกลดลง
^Phenytoin|^Carbamazepine>เร่งเอนไซม์ตับให้ทำลาย vitamin D เร็วขึ้น ดูดซึม calcium ได้น้อยลง
^Pioglitazone>ทำให้สร้างเซลล์ไขมันแทนเซลล์สร้างกระดูก กระดูกหักง่ายขึ้นโดยเฉพาะผู้หญิง
orticosteroid|Glucocorticoid>ลดการสร้างกระดูกและลดการดูดซึม calcium""",
'copd':"""^Carvedilol|^Propranolol|^Timolol>บล็อก β₂ หลอดลมจึงหด ถ้าจำเป็นให้ใช้ตัวที่เลือก β₁
^Codeine>กดการไอและการหายใจ เสมหะจึงคั่ง
^Morphine>กดการหายใจ CO₂ ยิ่งคั่ง ใช้ขนาดต่ำได้เฉพาะเพื่อลดหอบในการดูแลแบบประคับประคอง
^Lorazepam|^Alprazolam>กดการหายใจ CO₂ ยิ่งคั่ง""",
'ana':"""^Carvedilol|^Propranolol|^Timolol>บล็อก β ทำให้ epinephrine ออกฤทธิ์ได้ไม่เต็มที่
ACE>ทำให้ bradykinin คั่ง เกิด angioedema ได้ และทำให้อาการแพ้รุนแรงขึ้น
^Penicillin|^Amoxicillin>เป็นยาที่กระตุ้นการแพ้รุนแรงได้บ่อย
^Morphine>กระตุ้น mast cell ให้ปล่อย histamine ได้โดยตรง
NSAID>เป็นยาที่กระตุ้นการแพ้รุนแรงได้บ่อย""",
'tb':"""^Aluminum>จับยาในลำไส้ ทำให้ isoniazid ดูดซึมได้น้อยลง ต้องกินห่างกัน
^Combined>rifampicin ในสูตรวัณโรคเร่งเอนไซม์ตับ ยาคุมจึงไม่ได้ผล
^Methotrexate|^Leflunomide>กดภูมิคุ้มกัน เชื้อแฝงกำเริบได้ และเป็นพิษต่อตับซ้ำกับยาวัณโรค
^Amoxicillin|^Cephalexin>เชื้อวัณโรคสร้าง β-lactamase และผนังเป็นไขมันหนา ยาจึงไม่ได้ผล""",
'hp':"""^Celecoxib|^Etoricoxib>ระคายกระเพาะน้อยกว่า NSAIDs ตัวอื่น แต่แผลที่มีอยู่แล้วยังหายช้าลงและเลือดออกได้
^Alendronate>ระคายเยื่อบุทางเดินอาหารส่วนบนโดยตรง
^Prednisolone|^Dexamethasone>ทำให้แผลหายช้า และเพิ่มความเสี่ยงเลือดออกเมื่อใช้คู่กับ NSAIDs
^Aspirin>ลด prostaglandin ที่ปกป้องกระเพาะ และกดเกล็ดเลือด เลือดจึงออกง่าย
.>ลด prostaglandin ที่ปกป้องเยื่อบุกระเพาะ แผลจึงแย่ลงและเลือดออกได้""",
'uc':"""^Loperamide>ลำไส้หยุดบีบตัว ตอนโรครุนแรงเสี่ยง toxic megacolon
^Morphine>ลดการบีบตัวของลำไส้ ตอนโรครุนแรงเสี่ยง toxic megacolon
^Clindamycin>เสี่ยงติดเชื้อ C. difficile ซ้ำ อาการจะยิ่งหนัก
.>ลด prostaglandin ที่ปกป้องเยื่อบุลำไส้ กระตุ้นให้โรคกำเริบได้""",
'pd':"""^Metoclopramide>ผ่านเข้าสมองไปบล็อก D₂ อาการจึงแย่ลง แก้คลื่นไส้ให้เลือก domperidone
.>บล็อก D₂ ในสมองที่ขาด dopamine อยู่แล้ว ตัวจึงยิ่งแข็ง""",
'mig':"""^Ergometrine>หดหลอดเลือดแรง ห้ามใช้ห่างจาก triptan ไม่ถึง 24 ชั่วโมง
^Combined|^Ethinyl>estrogen ในคนที่ปวดแบบมี aura เพิ่มความเสี่ยง stroke
.>ใช้บ่อยแล้วกลายเป็นปวดหัวจากใช้ยาเกิน ไม่ใช่ตัวเลือกแรก""",
'bd':"""^Venlafaxine|^Amitriptyline>ใช้ยาต้านเศร้าตัวเดียวอาจพลิกเป็น mania
^Prednisolone>steroid กระตุ้นให้เกิด mania ได้
^Enalapril>ลดการขับ lithium ทางไต ระดับยาจึงสูงจนเป็นพิษได้
[Tt]hiazide|^Chlorthalidone>ไตดูด lithium กลับพร้อม Na⁺ มากขึ้น ระดับยาจึงสูงจนเป็นพิษได้
.>ลดการขับ lithium ทางไต ระดับยาจึงสูงจนเป็นพิษได้""",
'sz':"""^Levodopa|^Bupropion>เพิ่ม dopamine อาการหลอนและหลงผิดจึงกำเริบได้
.>กระตุ้น D₂ โดยตรง ทำให้ประสาทหลอนได้""",
'ckd':"""^Gentamicin>เป็นพิษต่อท่อไต และไตที่เสื่อมขับยาออกได้ช้า
^Potassium>ไตขับโพแทสเซียมไม่ทัน ระดับในเลือดจึงสูงจนหัวใจเต้นผิดจังหวะ
^Magnesium>ไตขับแมกนีเซียมไม่ทัน จึงคั่งจนกดประสาทและการหายใจได้
^Aluminum>อะลูมิเนียมคั่ง ใช้นานแล้วสะสมในกระดูกและสมอง
.>ลด prostaglandin ที่ขยายหลอดเลือดเข้าไต เลือดไปเลี้ยงไตจึงลดลง""",
'uti':"""^Azithromycin|^Clarithromycin>ระดับยาในปัสสาวะไม่พอ และ E. coli มักดื้อ
^Clindamycin>ไม่ครอบคลุมเชื้อแกรมลบอย่าง E. coli
^Cloxacillin>เน้นเชื้อ S. aureus ไม่ครอบคลุม E. coli
^Metronidazole>ครอบคลุมแค่เชื้อไม่ใช้ออกซิเจนกับโปรโตซัว
^Amoxicillin>E. coli ดื้อสูง เพราะสร้าง β-lactamase""",
'bph':"""^Oxybutynin|^Tolterodine>ต้าน ACh กระเพาะปัสสาวะบีบตัวอ่อน ปัสสาวะจึงค้าง
^Amitriptyline>มีฤทธิ์ต้าน ACh ปัสสาวะจึงยิ่งออกยาก
^Phenylephrine>กระตุ้น α₁ ที่คอกระเพาะปัสสาวะ ท่อจึงตีบลง
^Testosterone>เปลี่ยนเป็น DHT กระตุ้นให้ต่อมโตขึ้นได้"""}.items()}
