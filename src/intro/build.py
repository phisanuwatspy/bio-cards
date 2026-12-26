"""กล่อง "หัวข้อนี้บอกอะไร / นึกภาพแบบนี้ / เชื่อมกับ" ของ Orchem และ Biochem · รันซ้ำได้ · python3 src/intro/build.py
เขียน learn/intro-data-1.js ใน 4 แอป  รูปแบบ: หัวข้อ = [ใจความ, ภาพเปรียบเทียบ, เชื่อมกับ]
Orchem: ภาพเปรียบเทียบใช้ข้อความ an ที่มีอยู่แล้วในหน้าบทเรียน (ค่าในไฟล์นี้เป็น 0)"""
import json, os, re
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OC = """
s01 base|C สร้างได้ 4 พันธะและต่อกันเองได้ จึงมีสารอินทรีย์มากมาย|4 พันธะนี้เป็นแบบไหนได้บ้าง ดูต่อในหัวข้อ Orbital & Hybridization
s01 bond|ยิ่ง ΔEN มาก พันธะยิ่งมีขั้ว ขั้วบอกว่าตรงไหนของโมเลกุลขาดหรือเกิน e⁻|ใช้หาจุดที่ nucleophile กับ electrophile เข้าทำปฏิกิริยา ในบท Reactions
s01 hyb|ชนิด hybrid (sp³, sp², sp) กำหนดรูปร่างและมุมพันธะของ C|sp³ คือ alkane, sp² คือ alkene, sp คือ alkyne ในบทถัดๆ ไป
s01 pol|จะเทียบจุดเดือดหรือการละลาย ให้ดูก่อนว่าโมเลกุลยึดกันด้วยแรงแบบไหน|ใช้อธิบายสมบัติกายภาพของ alkane, alkene และ alkyne ทุกบท
s01 ab|Brønsted ดูที่ H⁺ ส่วน Lewis ดูที่คู่ e⁻|Lewis base คือ nucleophile และ Lewis acid คือ electrophile ในบท Reactions
s01 str|นับจำนวน C ที่ต่ออยู่รอบๆ ก็บอกได้ว่า C นั้นเป็น 1°, 2°, 3° หรือ 4°|ใช้บอกความเสถียรของ carbocation: 3° > 2° > 1°
s01 fc|FC = V − (N + ½B) บอกว่าอะตอมไหนในโมเลกุลมีประจุ|ใช้เช็กประจุทุกขั้นตอนเมื่อเขียนกลไกปฏิกิริยา
s02 cls|ดูชนิดธาตุ ชนิดพันธะ และรูปโซ่ ก็จัดสารเข้ากลุ่มได้|แต่ละกลุ่มแยกเป็นบทของตัวเอง: Alkanes, Alkenes, Alkynes, Aromatics
s02 fg|หมู่ฟังก์ชันคือส่วนที่ทำปฏิกิริยา เห็นหมู่ก็เดาสมบัติของสารได้|ใช้เลือกโซ่หลักและคำลงท้ายชื่อ ในหัวข้อกฎการตั้งชื่อ IUPAC
s02 nm|ชื่อสามัญต้องจำ แต่ชื่อ IUPAC อ่านแล้ววาดโครงสร้างได้เลย|วิธีตั้งชื่อทีละขั้นอยู่ในหัวข้อถัดไป
s02 rule|ทำตามลำดับเดิมทุกครั้ง: โซ่หลัก → นับเลข → ระบุหมู่ → เรียงตัวอักษร|ใช้กฎเดียวกันนี้เรียกชื่อสารในทุกบทต่อจากนี้
s02 bz|2 หมู่บนวงบอกตำแหน่งด้วย o, m, p ถ้า 3 หมู่ขึ้นไปต้องใช้ตัวเลข|ตำแหน่ง o, m, p กลับมาอีกครั้งในหัวข้อผลของหมู่แทนที่ บท Aromatics
s03 brk|e⁻ แบ่งคนละตัวได้ radical ถ้าฝ่ายเดียวเอาไปทั้งคู่ได้ไอออน|ชิ้นส่วนที่ได้คือ intermediate ในหัวข้อถัดไป
s03 int|Intermediate มีอยู่จริงช่วงสั้นๆ แต่ transition state เป็นแค่จุดพลังงานสูงสุด|ความเสถียรของ carbocation อธิบายกฎ Markovnikov ในบท Alkenes
s03 typ|ดูว่าอะตอมถูกแทนที่ เพิ่มเข้า หลุดออก หรือย้ายที่ ก็บอกประเภทปฏิกิริยาได้|alkane เด่นเรื่อง substitution ส่วน alkene และ alkyne เด่นเรื่อง addition
s03 rg|Nucleophile ให้คู่ e⁻ ส่วน electrophile รับคู่ e⁻|คือ Lewis base กับ Lewis acid จากบทแรก
s03 mech|ลูกศรในกลไกเริ่มจากที่มี e⁻ แล้วชี้ไปหาที่ขาด e⁻ เสมอ|กลไก CH₂=CH₂ + HBr คือตัวอย่างของ electrophilic addition ในบท Alkenes
s04 st|C ทุกตัวของ alkane เป็น sp³ มีแต่พันธะเดี่ยว โซ่จึงเป็น zig-zag|พันธะเดี่ยวหมุนได้ จึงเกิด conformation ในหัวข้อถัดๆ ไป
s04 iso|สูตรโมเลกุลเดียวกันต่อ C ได้หลายแบบ แต่ละแบบเป็นสารคนละตัว|ชนิดของ C และ H (1°, 2°, 3°) ใช้ต่อในปฏิกิริยา halogenation
s04 conf|หมุนพันธะเดี่ยวแล้วพลังงานเปลี่ยน แบบที่หมู่อยู่ห่างกันเสถียรที่สุด|พันธะคู่หมุนแบบนี้ไม่ได้ จึงเกิด cis–trans ในบท Alkenes
s04 phy|โซ่ยิ่งยาวจุดเดือดยิ่งสูง แต่ถ้ามีกิ่งจุดเดือดจะลดลง|เหตุผลคือแรง van der Waals จากบทแรก
s04 rx|Alkane เฉื่อย ทำปฏิกิริยาได้หลักๆ 2 แบบ คือเผาไหม้ กับ halogenation|ใช้ radical จาก homolytic cleavage ในบท Reactions
s05 st|C=C คือ σ 1 พันธะ กับ π 1 พันธะ แบนราบและหมุนไม่ได้|หมุนไม่ได้จึงเกิด cis–trans ในหัวข้อถัดไป
s05 iso|หมู่เหมือนกันบอกได้ด้วย cis, trans แต่ถ้าหมู่ต่างกันหมดให้จัด priority แล้วใช้ E, Z|การจัด priority ด้วยเลขอะตอมใช้อีกครั้งกับ R, S ในบท Stereoisomers ของ Orchem Final
s05 phy|สมบัติกายภาพเหมือน alkane แต่ cis กับ trans ไม่เท่ากัน|ความต่างจริงของ alkene อยู่ที่ปฏิกิริยาของ π ในหัวข้อถัดไป
s05 add|H⁺ เข้าก่อนในตำแหน่งที่ทำให้ได้ carbocation เสถียรกว่า แล้ว X⁻ จึงตามเข้าไป|Alkyne ก็เติมแบบเดียวกัน แต่เติมได้ 2 ครั้ง
s05 ox|เปลี่ยน reagent แล้ว product เปลี่ยน แม้เริ่มจาก alkene ตัวเดิม|HBr + ROOR ผ่าน radical จากหัวข้อการแตกพันธะ
s06 st|C≡C คือ σ 1 พันธะ กับ π 2 พันธะ เป็นเส้นตรง 180°|มี π 2 พันธะ จึงเติมได้ 2 ครั้งในหัวข้อ Addition
s06 phy|คล้าย alkane และ alkene แต่ alkyne ที่ C≡C อยู่ปลายโซ่มี H ที่เป็นกรดอ่อน|H ตัวนี้ใช้สร้าง acetylide ในหัวข้อสุดท้ายของบท
s06 add|เติมรอบแรกได้ alkene เติมรอบสองได้สารอิ่มตัว ถ้าเติมน้ำจะจบที่ ketone หรือ aldehyde|ใช้กฎ Markovnikov เดียวกับบท Alkenes
s06 red|Lindlar ให้ cis, Na ใน NH₃ ให้ trans, ส่วน H₂ + Pt เติมจนเป็น alkane|cis และ trans คือเรื่องเดียวกับในบท Alkenes
s06 acid|เบสแรงดึง H ที่ปลาย C≡C ออก ได้ acetylide ไปต่อโซ่ C ให้ยาวขึ้น|ใช้ได้ดีกับ CH₃X และ 1° R–X เหตุผลอยู่ในหัวข้อ SN2 ของ Orchem Final
s07 aro|จะเป็น aromatic ต้องเป็นวง แบนราบ มี p orbital ครบทุกอะตอม และมี π e⁻ 4n + 2 ตัว|ความเป็น aromatic คือเหตุผลที่ benzene เลือก substitution แทน addition
s07 nm|ชื่อเฉพาะอย่าง toluene, phenol, aniline ต้องจำ เพราะใช้เป็นชื่อหลักได้|ต่อจากหัวข้อ Benzene & อนุพันธ์ ในบท Nomenclature
s07 bond|π e⁻ 6 ตัวกระจายทั่ววง ทำให้ benzene เสถียรเป็นพิเศษ|เมฆ π เหนือและใต้วงคือจุดที่ electrophile เข้าหา ในหัวข้อถัดไป
s07 eas|Electrophile เข้าเกาะวงก่อน แล้ว H⁺ หลุดออก วงจึงกลับมาเป็น aromatic|ทั้ง 5 ปฏิกิริยาในหัวข้อถัดไปใช้กลไกเดียวกันนี้
s07 rx|กลไกเหมือนกันหมด ต่างที่ reagent ซึ่งใช้สร้าง electrophile แต่ละตัว|หมู่ที่เติมเข้าไปจะกำหนดตำแหน่งของหมู่ถัดไป ในหัวข้อผลของหมู่แทนที่
s07 sub|หมู่ให้ e⁻ ทำให้เร็วขึ้นและเข้า o, p ส่วนหมู่ดึง e⁻ ทำให้ช้าลง ส่วนใหญ่เข้า meta|halogen เป็นข้อยกเว้น: ช้าลงแต่ยังเข้า o, p
s08 cmp|พันธะเดี่ยว คู่ สาม ทำให้รูปร่าง การหมุน และความว่องไวต่างกัน|รวมเรื่องจากบท Alkanes, Alkenes และ Alkynes
s08 iso|Isomer เป็นสารคนละตัว แต่ conformation เป็นสารเดิมที่หมุนพันธะไปคนละมุม|ทบทวนจากหัวข้อ Conformation ในบท Alkanes
s08 rxe|Alkane ต้องมีแสงหรือความร้อนจึงทำปฏิกิริยา ส่วน alkene เกิด addition ได้ง่ายกว่า|ใช้กฎ Markovnikov ทาย product ของ alkene
s08 rxy|Alkyne เติมได้ 2 รอบ และ H ที่ปลาย C≡C เป็นกรดอ่อน|ทบทวนจากหัวข้อ Addition และ Acetylide ในบท Alkynes
s08 brk|นับ valence e⁻ รอบ C: 6 คือ carbocation, 7 คือ radical, 8 คือ carbanion|intermediate พวกนี้อยู่กลางทางของกลไกแบบหลายขั้น
s08 typ|ดูว่าโมเลกุลเปลี่ยนอะไร แล้วดูว่า reagent ให้หรือรับ e⁻|ใช้ร่วมกับตารางปฏิกิริยาของ alkene, alkyne และ benzene
s08 mech|ลูกศรเต็มหัวคือ e⁻ 1 คู่ ลูกศรหัวเดียวคือ e⁻ 1 ตัว|OH⁻ + CH₃Br ขั้นตอนเดียว คือ SN2 ในบท Alkyl halides ของ Orchem Final
s09 iso|ถามก่อนว่าอะตอมต่อกันลำดับเดียวกันไหม ต่างลำดับคือ constitutional ลำดับเดียวกันคือ stereo|สายที่ต่อเหมือนกันแต่จัดต่างกันใน 3 มิติ คือเรื่องที่เหลือทั้งบท
s09 chi|หา C ที่ต่อกับหมู่ต่างกัน 4 หมู่ ก็หาจุดที่ทำให้โมเลกุล chiral ได้|C นี้คือจุดที่ต้องบอกว่าเป็น R หรือ S
s09 draw|เส้นนอนใน Fischer ยื่นเข้าหาเรา เส้นตั้งชี้ไปด้านหลัง|ต้องอ่านภาพเป็นก่อน จึงจะบอก R, S ได้ถูกในหัวข้อถัดไป
s09 rs|จัดลำดับ 4 หมู่ หันตัวต่ำสุดไปด้านหลัง แล้วดูว่า 1 → 2 → 3 หมุนไปทางไหน|R, S ไม่ได้บอกว่าหมุนแสงไปทาง + หรือ − ซึ่งต้องวัดจริง
s09 opt|Enantiomer หมุนแสงเท่ากันแต่คนละทิศ ผสมกันเท่าๆ กันจึงหักล้างเป็นศูนย์|SN1 ให้ทั้ง 2 แบบปนกัน ดูเหตุผลในบท Alkyl halides
s09 multi|กลับทุก center คือ enantiomer กลับแค่บาง center คือ diastereomer|meso มีหลาย center แต่ achiral เพราะมีระนาบสมมาตร
s10 str|X ดึง e⁻ ทำให้ C ที่ต่ออยู่เป็น δ⁺ จึงถูก nucleophile เข้าหา|จุด δ⁺ นี้คือที่เริ่มของ SN1 และ SN2 ในหัวข้อถัดไป
s10 sn2|เข้าทางด้านหลังพร้อมกับที่ X⁻ หลุด จบในขั้นเดียว ยิ่งโล่งยิ่งเร็ว|configuration กลับข้าง (inversion) ใช้ความรู้ R, S จากบท Stereoisomers
s10 sn1|X⁻ หลุดก่อนได้ carbocation จึงขึ้นกับ R–X อย่างเดียว และ 3° เร็วที่สุด|Nu⁻ เข้าได้ 2 ด้าน จึงได้ทั้ง 2 configuration ปนกัน
s10 elim|เบสดึง β-H แล้ว X หลุด ได้ C=C|E2 คู่กับ SN2 ส่วน E1 คู่กับ SN1 เทียบกันในหัวข้อถัดไป
s10 comp|ดูชนิด R–X ก่อน: 1° มักแทนที่ 3° มักขจัด 2° ขึ้นกับสภาวะ|ใช้หลักเดียวกันกับ alcohol ในบทถัดไป
s10 etc|Mg เปลี่ยน C ของ R–X จาก δ⁺ เป็น δ⁻ กลายเป็นตัวต่อโซ่ C|Grignard เติมเข้า C=O ในบท Aldehydes & Ketones
s11 str|เปลี่ยน H ของน้ำ 1 ตัวได้ alcohol หรือ phenol เปลี่ยน 2 ตัวได้ ether|มี O–H หรือไม่มี คือเหตุผลของสมบัติในหัวข้อถัดไป
s11 phys|มี O–H จึงมี H-bond จุดเดือดสูง และโซ่สั้นละลายน้ำได้ดี|Amine ก็มี H-bond แต่อ่อนกว่า ดูในบท Amines
s11 acid|ยิ่งไอออนลบที่ได้เสถียร กรดยิ่งแรง phenol จึงแรงกว่า alcohol|กรดคาร์บอกซิลิกแรงกว่าทั้งคู่ ด้วยเหตุผลเดียวกัน
s11 dehy|กรดเปลี่ยน –OH เป็น –OH₂⁺ ที่หลุดง่าย แล้วได้ alkene โดย 3° ง่ายที่สุด|คือ E1 และ E2 จากบท Alkyl halides
s11 sub|–OH หลุดเองไม่ได้ ต้องให้กรดช่วยก่อน แล้ว X⁻ จึงเข้าแทน|3° ผ่าน SN1 จึงขุ่นทันทีใน Lucas test
s11 ox|นับ H บน C ที่ถือ –OH: 1° ได้ aldehyde หรือกรด, 2° ได้ ketone, 3° ไม่เกิด|product พวกนี้คือตัวหลักของบท Aldehydes & Ketones
s11 eth|Ether ไม่มี O–H จึงเดือดต่ำและเฉื่อย เหมาะเป็นตัวทำละลาย|ใช้เป็นตัวทำละลายตอนเตรียม Grignard ในบท Alkyl halides
s12 str|C ของ C=O เป็น δ⁺ และแบนราบ จึงเป็นจุดที่ nucleophile เข้าหา|ทุกปฏิกิริยาในหัวข้อถัดไปเริ่มจาก C ตัวนี้
s12 add|Nu⁻ เข้าที่ C แล้ว O รับ e⁻ ไป จากนั้น O รับ H⁺ กลายเป็น –OH|เติม ROH แล้วได้ hemiacetal และ acetal
s12 cn|H⁻ ให้ alcohol โซ่เท่าเดิม ส่วน R⁻ และ CN⁻ ต่อ C เพิ่ม|Grignard เตรียมจาก R–X ในบท Alkyl halides
s12 nh|1° amine ให้ imine (C=N) ส่วน 2° amine ให้ enamine (C=C–N)|ชนิด 1° และ 2° ของ amine อยู่ในบท Amines
s12 ox|Aldehyde ถูก oxidize ง่าย แต่ ketone ไม่ จึงใช้ Tollens และ Fehling แยกได้|oxidize แล้วได้กรดคาร์บอกซิลิก ซึ่งเป็นบทถัดไป
s12 alpha|H ที่ C ข้าง C=O ถูกเบสดึงได้ เกิด enolate ที่เป็น nucleophile|enolate ไปเติมเข้า C=O อีกโมเลกุล คือ aldol
s13 nm|ทุกตัวมี R–C=O เหมือนกัน ต่างกันที่หมู่ซึ่งต่ออยู่กับ C=O|หมู่ที่ต่ออยู่กำหนดความว่องไว ในหัวข้อ Acid halide & anhydride
s13 phys|ประจุลบของ carboxylate กระจายบน O 2 ตัว และกรดจับคู่กันด้วย H-bond 2 พันธะ|ประจุที่กระจายคือเหตุผลที่กรดนี้แรงกว่า alcohol
s13 acid|หมู่ดึง e⁻ ยิ่งใกล้ –COOH ยิ่งทำให้กรดแรงขึ้น|ปล่อย CO₂ เมื่อเจอ NaHCO₃ ใช้แยกจาก alcohol และ phenol ทั่วไปได้
s13 nas|Nu เข้าก่อน แล้วหมู่เดิมหลุดออก C=O จึงกลับมาเหมือนเดิม|aldehyde และ ketone ไม่มีหมู่ที่หลุดง่าย จึงจบแค่ addition
s13 der|เปลี่ยนจากตัวว่องไวไปตัวเฉื่อยได้ แต่ย้อนกลับตรงๆ ไม่ได้|ใช้ acyl halide หรือ anhydride เตรียม ester และ amide
s13 est|Ester แตกได้ทั้งในกรดและเบส ส่วน amide ต้องต้มกับกรดหรือเบส|amide คือพันธะเดียวกับ peptide bond ในโปรตีน
s14 cls|นับจำนวนหมู่ที่ต่อกับ N ไม่ใช่กับ C ก็ได้ 1°, 2°, 3°|ต่างจาก alcohol และ alkyl halide ที่นับจาก C
s14 phys|มี N–H จึงมี H-bond แต่อ่อนกว่า O–H และ 3° ไม่มี N–H เลย|เทียบกับ alcohol ในบท Alcohol, Phenol, Ether
s14 base|Lone pair ของ N ยิ่งว่าง เบสยิ่งแรง: alkylamine > aniline > amide|resonance ที่ดึง lone pair ไป คือเรื่องเดียวกับ amide ในบท Carboxylic acids
s14 rx|Lone pair ทำได้ 2 หน้าที่: รับ H⁺ เป็นเบส หรือเข้าหา C เป็น nucleophile|acylation ให้ amide จากบท Carboxylic acids
s14 hno2|Amine แต่ละชนิดให้ผลกับ HNO₂ ไม่เหมือนกัน จึงใช้แยกชนิดได้|diazonium จาก aromatic 1° amine นำไปเปลี่ยนเป็นสารอื่นต่อได้
"""
# เชื่อมกับ (และใจความบางข้อ) ที่ต้องอ้างบทในแอปนี้เอง
LK = {"s01": {"water": "Lipid ไม่ละลายน้ำ จึงเรียงเป็นเยื่อหุ้ม cell ในบท Lipid", "ph": "ใช้ต่อทันทีในหัวข้อ Buffer และกับประจุของ amino acid", "buffer": "H₂CO₃ กับ HCO₃⁻ เป็น buffer หลักในเลือด", "isomer": "น้ำตาลและ amino acid เป็น isomer แบบนี้ทั้งคู่", "config": "น้ำตาลส่วนใหญ่เป็น D ส่วน amino acid ในโปรตีนเป็น L"},
 "s02": {"basic": "Glucose คือจุดเริ่มของ glycolysis ใน Biochem Final", "iso": "Enzyme จำรูปร่างน้ำตาลได้ ดูในบท Enzyme", "deriv": "ตับใช้ glucuronic acid จับกับยาเพื่อขับออก", "di": "ขาด lactase แล้วย่อย lactose ไม่ได้ จึงท้องอืด", "poly": "Starch และ glycogen เป็น α ส่วน cellulose เป็น β", "test": "น้ำตาลที่ให้ผลกับ Benedict ต้องเป็น reducing sugar"},
 "s03": {"basic": "Lipid เป็นทั้งเยื่อหุ้ม cell พลังงานสำรอง และ hormone", "fa": "กรดไขมันคือชิ้นส่วนของ glyceride และ phospholipid", "memb": "หลักการมีขั้วและไม่มีขั้ว มาจากหัวข้อน้ำ ในบท Intro", "ster": "Cholesterol เป็นสารตั้งต้นของ steroid hormone", "react": "LDL และ HDL กลับมาอีกในบท Lipid metabolism ของ Biochem Final"},
 "s04": {"charge": "ใช้หลัก pH และ pKa จากบท Intro", "pep": "การต่อกันนี้เกิดที่ ribosome ในขั้น translation", "struct": "Hemoglobin มี 4 หน่วยย่อย จึงเป็นระดับที่ 4", "denat": "Alcohol ฆ่าเชื้อได้เพราะทำให้โปรตีนเสียสภาพ"},
 "s05": {"class": "ปฏิกิริยาแบบเดียวกันนี้พบอีกในบท Metabolism ของ Biochem Final", "coenz": "วิตามิน B หลายตัวเป็น coenzyme ดูต่อในบท Nutrition ของ Biochem Final"},
 "bf06": {"nt": "ATP เป็นตัวหลักของบท Metabolism", "dna": "Replication ในบท DNA, RNA, Protein synthesis", "rna": "Translation ในบทถัดไป", "det": "การแยกด้วย gel ใช้ประจุลบของ phosphate จากหัวข้อสมบัติ"},
 "bf07": {"dogma": "Retrovirus ย้อนทางจาก RNA เป็น DNA ด้วย reverse transcriptase", "rep": "เกิดก่อนแบ่ง cell เพื่อให้ cell ลูกได้ DNA ครบ", "mut": "Mutation ที่ซ่อมไม่ทันสะสมแล้วนำไปสู่มะเร็งได้", "tx": "mRNA ที่ได้ใช้ต่อใน Translation", "op": "เป็นตัวอย่างของการควบคุมยีนจากหัวข้อก่อนหน้า"},
 "bf08": {"cat": "ร่างกายสลับ 2 ด้านนี้ตามช่วงอิ่มและช่วงอด", "phos": "ETC ในบท CHO metabolism ผลิต ATP ได้มากที่สุด", "reg": "ตัวควบคุมแบบ allosteric จากบท Enzyme"},
 "bf09": {"dig": "Glucose ดูดซึมที่ลำไส้เล็กพร้อม Na⁺ ผ่าน SGLT1", "gng": "ทำงานช่วงอดอาหาร สวนทางกับ glycolysis", "ps": "ทำงานกลับทางกับการหายใจของ cell", "dis": "หลักเดียวกันใช้กับโรคในบท Lipid และ Amino acid metabolism"},
 "bf11": {"dig": "ขนส่งต่อในเลือดด้วย lipoprotein"},
 "bf12": {"dig": "Protease หลั่งเป็น zymogen ก่อน จึงไม่ย่อยตัวเอง", "syn": "กลุ่ม essential ต้องได้จากอาหาร ดูในบท Nutrition"},
 "bf13": {"imp": "โครงสร้างของ nucleotide อยู่ในบท Nucleic acid", "pur": "Uric acid ตกผลึกในข้อ ทำให้เป็นเกาต์", "drug": "ยาปิดขั้นที่เรียนมาในหัวข้อการสังเคราะห์และการสลาย"}}
GO = {"s02": {"basic": "คาร์โบไฮเดรตคือสารที่มีหมู่ OH หลายหมู่ กับหมู่ aldehyde หรือ ketone"}}
FN = """window.IXB=(s,x,c)=>{if(!x||s.querySelector(".ix"))return;const d=document.createElement("div");d.className="ix";d.setAttribute("role","note");if(c)d.style.setProperty("--ix",c);
d.innerHTML=["หัวข้อนี้บอกอะไร","นึกภาพแบบนี้","เชื่อมกับ"].map((l,i)=>`<div><b>${l}</b><span>${x[i]}</span></div>`).join("");const h=s.querySelector(".vh");l=h&&h.querySelector(".lede");l?l.after(d):h?h.append(d):s.prepend(d)};
"""
def wr(p, D): open(p, "w", encoding="utf-8").write("/* สร้างจาก src/intro/build.py */\nwindow.IXD=" + json.dumps(D, ensure_ascii=False, indent=0, separators=(",", ":")) + ";\n" + FN)
O = {}
for l in OC.strip().split("\n"):
    k, g, n = l.split("|"); c, i = k.split(); O.setdefault(c, {})[i] = [g, 0, n]
wr(f"{R}/orchem/learn/intro-data-1.js", {c: O[c] for c in O if c <= "s08"}); wr(f"{R}/orchem-final/learn/intro-data-1.js", {c: O[c] for c in O if c > "s08"})
for a, d, cs in (("biochem", "bc", "s01 s02 s03 s04 s05"), ("biochem-final", "bf", "bf06 bf07 bf08 bf09 bf11 bf12 bf13 bf14")):
    D = {}
    for c in cs.split():
        s = open(f"{R}/dive/h/{d}/learn/{c}.html", encoding="utf-8").read(); m = re.search(r"IXD ?=\s*", s); x = json.JSONDecoder().raw_decode(s[m.end():])[0]
        for t, v in LK.get(c, {}).items(): assert t in x, (c, t); x[t][2] = v
        for t, v in GO.get(c, {}).items(): x[t][0] = v
        D[c] = x
    wr(f"{R}/{a}/learn/intro-data-1.js", D)
print({c: len(v) for c, v in O.items()}, sum(map(len, O.values())))
