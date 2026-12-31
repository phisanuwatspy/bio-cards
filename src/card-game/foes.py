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
