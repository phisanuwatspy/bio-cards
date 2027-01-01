# Bio Cards · Slide 07–12

เกมจับคู่และ Flash cards จากคลังข้อสอบ Slide 07–13

เปิดใช้งาน: https://phisanuwatspy.github.io/bio-cards/

## Drug Quiz

คลังยาและข้อสอบสุ่มจากฐานข้อมูลยา (pilot 46 ตัว, 7 หมวด)

เปิดใช้งาน: https://phisanuwatspy.github.io/bio-cards/drug-quiz/

- ฐานข้อมูล: `drug-quiz/src/drugs.json`
- เพิ่มยาใหม่: ใส่ยาใน `drugs` แล้วเพิ่ม id ลงใน tag ของ `adr` / `use` / `ci` ที่เกี่ยวข้อง (`yes` = เกี่ยวข้องชัด, `maybe` = เกี่ยวข้องบ้าง จะไม่ถูกใช้เป็นตัวเลือกหลอก)
- Build: `python3 drug-quiz/src/build.py` (ตรวจข้อมูลแล้วสร้าง `drug-quiz/index.html`)

## v7 — ชีววิทยาอย่างเดียว
- หน้าแรก: แตะ "ทบทวนวันนี้" ครั้งเดียว ระบบเลือกการ์ดที่ใกล้ลืม (spaced repetition) + การ์ดใหม่ให้เอง
- เลือกเอง: ชีววิทยา (Slide 07–13) → ทวนเร็ว / Flash cards / จับคู่
- ข้อมูลยาถูกปิดไว้ (`INCLUDE_DRUGS = False` ใน `src/build5.py`)
- สร้างใหม่: `python3 src/build5.py` (template `src/template6.html`, ข้อมูลยา `src/drug_items.py` จาก `drug-quiz/src/drugs.json`)

## ดนตรี Final

สื่อการสอนแอนิเมชัน 5 บท + ข้อสอบจำลอง (★ = จุดเน้น)

เปิดใช้งาน: https://phisanuwatspy.github.io/bio-cards/music-final/

- ไฟล์ต้นฉบับอยู่ใน `music-final/src/`: `page.html` (CSS + หน้าเว็บ) · `inst.js` (ภาพเครื่องดนตรี 41 ชิ้น) · `data.js` (คลังข้อสอบ 145 ข้อ รวมเนื้อหาสไลด์สรุปเข้ม) · `app.js` (บทเรียน) · `quiz.js` (ฝึกทำ + สอบจริง 60 ข้อจับเวลา)
- Build: `python3 music-final/src/build.py` แล้ว bump `VERSION` ใน `music-final/sw.js`

## Drug Detective

เกมนักสืบแกะ stem ชื่อยา (66 stem, ~200 ยา) + Time-Attack 20 ข้อ / 10 นาที / ผิดได้ไม่เกิน 2 พร้อมบันทึกสถิติ

เปิดใช้งาน: https://phisanuwatspy.github.io/bio-cards/drug-detective/

- แก้ข้อมูลที่ `drug-detective/src/stems.js` (ui ที่ `src/template.html`)
- Build: `python3 drug-detective/src/build.py "V.29 พ.ย."` (ตรวจข้อมูลแล้วสร้าง `drug-detective/index.html`) แล้ว bump `VERSION` ใน `drug-detective/sw.js`

## Season Plan

ปฏิทินแผน 90 วัน (29 พ.ย. 2026 → 27 ก.พ. 2027) แตะวันเพื่อดูตารางของวันนั้น

เปิดใช้งาน: https://phisanuwatspy.github.io/bio-cards/season-plan/

- แก้ข้อมูลที่ `season-plan/index.html` (ไฟล์เดียว: วันสอบ `EXAM`, วันอ่าน `READ`, โน้ต `NOTE`)
- ติดตั้งเป็นแอปได้ (Add to Home Screen) · แก้แล้ว bump `VERSION` ใน `season-plan/sw.js`

## Generative AI 01–04

Study Hub 4 บท (Domain 1–4) · ดู · Explore · Tutor · แผนที่ (TPAT1 · Mind map · Cognitive map) · สอบ · ข้อสอบจริงครบ 43 ข้อ

เปิดใช้งาน: https://phisanuwatspy.github.io/bio-cards/gen-ai/

- เนื้อหาบทเรียน: `gen-ai/cNN-1.js` · ข้อสอบจริง: `gen-ai/cNN-add1.js` – `cNN-add3.js`
- ข้อสอบโหมดใหม่ (รูปแบบข้อสอบจริง): ข้อมูล `gen-ai/real-bank-1.js` · engine `gen-ai/rx-kit-2.js` (มีลิสต์คำเฉลย) · สอบรวม `gen-ai/exam.html`
- ป้ายเวอร์ชัน: `VER` ใน `gen-ai/ap-kit-13.js` และ `.ver` ใน `gen-ai/index.html`
- ติดตั้งเป็นแอปได้ (Add to Home Screen) · แก้แล้ว bump `VERSION` ใน `gen-ai/sw.js`

## ติวคำนวณเคมีทั่วไป

โจทย์คำนวณ 8 บท 411 ข้อ (ปริมาณสารสัมพันธ์ · แก๊ส · ของเหลวและสารละลาย · คอลลิเกทีฟ · จลศาสตร์ · สมดุล · กรด-เบส · เคมีไฟฟ้า) ตรวจคำตอบ คำใบ้ เฉลยทีละขั้น และภาพที่มาของสูตร

เปิดใช้งาน: https://phisanuwatspy.github.io/bio-cards/chem-calc/

- แก้ที่ `chem-calc/index.html` (ไฟล์เดียว: generator `G`/`G2`, โจทย์ `*_P`, ภาพ `WHY`/`WHY2`)
- ป้ายเวอร์ชัน: `.ver` ใน `chem-calc/index.html`
- ติดตั้งเป็นแอปได้ (Add to Home Screen) · แก้แล้ว bump `VERSION` ใน `chem-calc/sw.js`

## Biochem 1–5 · เรียนครบในที่เดียว

ชีวเคมี บท 1–5 (Intro · Carbohydrate · Lipid · Amino acid & Protein · Enzyme) · 5 แท็บ ดู · Explore · Tutor · แผนที่ (TPAT1 · Mind map · Cognitive map) · สอบ (สอบจริง · ฝึกทำ · กริ๊ง) · ⭐ จุดที่ออกข้อเขียน

เปิดใช้งาน: https://phisanuwatspy.github.io/bio-cards/biochem/

- หน้าบท: `biochem/learn/sNN.html` · ข้อสอบ `biochem/learn/xk2-bank-sNN.js` · engine `biochem/learn/exam-kit-8.js`
- แผนที่: `biochem/maptab.html` · `biochem/map/pN.html` · Mind map `biochem/mm-data-1.js` · Cognitive map `biochem/cog-data-1.js`
- ป้ายเวอร์ชัน: `.ver` ใน `biochem/index.html` และ `.pver` ในหน้าบท
- ติดตั้งเป็นแอปได้ (Add to Home Screen) · แก้แล้ว bump `VERSION` ใน `biochem/sw.js`
- ▶ ดู พร้อมเสียงพากย์: `biochem/watch.html` + `biochem/cine-3.js` · คิวเวลา `biochem/narr-1.js` · เสียง `biochem/voice/*.mp3` (PyThaiTTS เสียง Paradee, Apache-2.0) · แก้บทที่ `src/narration/biochem.txt` · คำอ่าน `src/narration/say.py` · สร้างใหม่ `python src/narration/build.py biochem`

## A&P 01–09 · เรียนครบในที่เดียว

Anatomy & Physiology บท 1–9 (Homeostasis · Cell Structure · Membrane Transport · Cell Signaling · Membrane Potential · Action Potential · Synapse & NMJ · Nervous System Anatomy · Cerebral Circulation & CSF) · 5 แท็บ ดู · Explore · Tutor · แผนที่ (TPAT1 · Mind map · Cognitive map) · สอบ (สอบจริง · ฝึกทำ · กริ๊ง) · ⭐ จุดที่อาจารย์ใบ้

เปิดใช้งาน: https://phisanuwatspy.github.io/bio-cards/ap/

- หน้าบท: `ap/cNN-x12.html` · เนื้อหา+ข้อสอบ `ap/cNN-2.js` (บท 06: `cNN-3.js`) + `ap/cNN-add2.js` · engine `ap/ap-kit-12.js` · `ap/ap-4.css` · `ap/exam-kit-9.js` (กริ๊ง + ประวัติสอบย้อนหลัง)
- แผนที่: `ap/maptab.html` · `ap/map/pN.html` · Mind map 3 ระดับ `ap/mm-data-ap-*.js` · Cognitive map `ap/cog-data-*.js`
- ∞ It all connected (หัวข้อสุดท้ายใน Explore): ข้อมูล `ap/connect-data-ap-1.js` · engine `ap/connect-1.js` (เหมือน biochem)
- ▶ Animation 2 หัวข้อแรกของ Explore ทุกบท: ข้อมูล `ap/anim-data-ap-1..3.js` · engine `ap/anim-kit-1.js`
- ★ สรุปกันตาย (หัวข้อสุดท้าย): `ap/cram-data-ap-1.js` · `ap/cram-3.js` · กล่อง หัวข้อนี้บอกอะไร: `ap/intro-data-ap-1.js`
- ป้ายเวอร์ชัน: `.ver` ใน `ap/index.html` และ `VER` ใน `ap/ap-kit-12.js`
- ติดตั้งเป็นแอปได้ (Add to Home Screen) · แก้แล้ว bump `VERSION` ใน `ap/sw.js`
- ▶ ดู พร้อมเสียงพากย์: `ap/watch.html` + `ap/cine-3.js` · คิวเวลา `ap/narr-1.js` · เสียง `ap/voice/*.mp3` (PyThaiTTS เสียง Paradee, Apache-2.0) · แก้บทที่ `src/narration/ap.txt` · คำอ่าน `src/narration/say.py` · สร้างใหม่ `python src/narration/build.py ap`

## Orchem 01–07 · เรียนครบในที่เดียว

Organic Chemistry บท 01–08 (Intro · Nomenclature · Reactions · Alkanes · Alkenes · Alkynes · Aromatics · สรุปรวม) · 5 แท็บ ดู · Explore (+ ∞ It all connected) · Tutor · แผนที่ (TPAT1 · Mind map · Cognitive map) · สอบ (สอบจริง · ฝึกทำ · กริ๊ง · ดูประวัติย้อนหลัง) · เปิดดูสไลด์ต้นฉบับ (`docs.html`)

เปิดใช้งาน: https://phisanuwatspy.github.io/bio-cards/orchem/

- หน้าบท: `orchem/learn/sNN.html` · ข้อสอบ `orchem/learn/xk2-bank-sNN.js` · engine `orchem/learn/exam-kit-10.js`
- It all connected: `orchem/learn/connect-data-1.js` · renderer `orchem/learn/connect-1.js`
- แผนที่: `orchem/maptab.html` · `orchem/map/pN.html` · Mind map `orchem/mm-data-1.js` · Cognitive map `orchem/cog-data-*.js`
- ป้ายเวอร์ชัน: ใน `orchem/index.html`
- ติดตั้งเป็นแอปได้ (Add to Home Screen) · แก้แล้ว bump `VERSION` ใน `orchem/sw.js`
- ▶ ดู พร้อมเสียงพากย์: `orchem/watch.html` + `orchem/cine-3.js` · คิวเวลา `orchem/narr-1.js` · เสียง `orchem/voice/*.mp3` (PyThaiTTS เสียง Paradee, Apache-2.0) · แก้บทที่ `src/narration/orchem.txt` · คำอ่าน `src/narration/say.py` · สร้างใหม่ `python src/narration/build.py orchem`

## Orchem Mid (เลิกใช้แล้ว)

`orchem-mid/` รวมเข้ากับ `orchem/` แล้ว (Dec 2026) · เหลือแค่หน้าพาไป `../orchem/` ที่คัดลอกความคืบหน้าที่บันทึกไว้ (ขึ้นต้น `ocmid:`) ไปให้ Orchem ถ้า Orchem ยังไม่มีค่านั้น และ `sw.js` ที่ลบตัวเองกับ cache `ocmid-`

## Orchem Final 08–13 · เรียนครบในที่เดียว

แอปแยกสำหรับสอบ Final: Organic Chemistry บท 08–13 (Stereoisomers · Alkyl halides · Alcohols · Aldehydes & Ketones · Carboxylic acids · Amines)

เปิดใช้งาน: https://phisanuwatspy.github.io/bio-cards/orchem-final/

- หน้าบท: `orchem-final/learn/s09–s14.html` (= บท 08–13) · ข้อสอบ `orchem-final/learn/xk2-bank-sNN.js` · engine `exam-kit-10.js` · โมเลกุล/แอนิเมชัน `orgo-kit-3.js`
- It all connected: `orchem-final/learn/connect-data-2.js` · Mind map `orchem-final/mm-data-2.js` · Cognitive map `orchem-final/cog-data-3.js`
- ป้ายเวอร์ชัน: ใน `orchem-final/index.html`
- ติดตั้งเป็นแอปได้ (Add to Home Screen) · แก้แล้ว bump `VERSION` ใน `orchem-final/sw.js` (cache prefix `ocf-`)
- ▶ ดู พร้อมเสียงพากย์: `orchem-final/watch.html` + `orchem-final/cine-3.js` · คิวเวลา `orchem-final/narr-1.js` · เสียง `orchem-final/voice/*.mp3` (PyThaiTTS เสียง Paradee, Apache-2.0) · แก้บทที่ `src/narration/orchem-final.txt` · คำอ่าน `src/narration/say.py` · สร้างใหม่ `python src/narration/build.py orchem-final`

## Genbio Lab · เรียนครบในที่เดียว

ปฏิบัติการชีววิทยาทั่วไป บท 01 · 04 · 05 · 06 · 07 · 08 (Microscope · Diffusion & Osmosis · Enzyme · Photosynthesis · Cellular respiration · Genetic material) · 5 แท็บ ดู · Explore (+ ∞ It all connected) · Tutor · แผนที่ (TPAT1 · Mind map · Cognitive map) · สอบ (สอบจริง · ฝึกทำ · กริ๊ง) · บทละ 80 ข้อ

เปิดใช้งาน: https://phisanuwatspy.github.io/bio-cards/genbio-lab/

- หน้าบท: `genbio-lab/cNN-x1.html` · เนื้อหา `genbio-lab/cNN-1.js` · ข้อสอบ `genbio-lab/cNN-b1.js` · engine `genbio-lab/gb-kit-1.js` · `genbio-lab/gb-1.css` · `genbio-lab/exam-kit-8.js`
- แผนที่: `genbio-lab/maptab.html` · `genbio-lab/map/pN.html` · Mind map `genbio-lab/mm-data-gb1.js` · Cognitive map `genbio-lab/cog-data-gb1.js`
- ป้ายเวอร์ชัน: `.ver` ใน `genbio-lab/index.html` และ `VER` ใน `genbio-lab/gb-kit-1.js`
- ติดตั้งเป็นแอปได้ (Add to Home Screen) · แก้แล้ว bump `VERSION` ใน `genbio-lab/sw.js`

## Biochem Final 6–14 · เรียนครบในที่เดียว

ชีวเคมี Final บท 6–14 (Nucleic acid · DNA/RNA/Protein synthesis + Operon · Metabolism · CHO · Lipid · Amino acid · Nucleotide metabolism · Nutrition) · 5 แท็บ ดู · Explore · Tutor · Mind map · สอบ (สอบจริง · ฝึกทำ · กริ๊ง) · ⭐ ตามแนวข้อสอบปลายภาค

เปิดใช้งาน: https://phisanuwatspy.github.io/bio-cards/biochem-final/

- หน้าบท: `biochem-final/learn/bfNN.html` · เนื้อหา `bfNN-1.js` · ข้อสอบ `bank-bfNN-1.js` · engine `bf-kit-1.js` · `bf-1.css` · `exam-kit-8.js`
- It all connected: `biochem-final/learn/connect-data-bf-1.js` · Mind map `biochem-final/mm-data-bf-1.js`
- ▶ ดู พร้อมเสียงพากย์: `biochem-final/watch.html` + `biochem-final/cine-3.js` · คิวเวลา `biochem-final/narr-1.js` · เสียง `biochem-final/voice/*.mp3` (PyThaiTTS เสียง Paradee, Apache-2.0) · แก้บทที่ `src/narration/biochem-final.txt` · คำอ่าน `src/narration/say.py` · สร้างใหม่ `python src/narration/build.py biochem-final`
- ป้ายเวอร์ชัน: `.ver` ใน `biochem-final/index.html` และ `BF_VER` ในหน้าบท
- ติดตั้งเป็นแอปได้ (Add to Home Screen) · แก้แล้ว bump `VERSION` ใน `biochem-final/sw.js`

## A&P Mid 2 · 10–19 · เรียนครบในที่เดียว

Anatomy & Physiology Mid 2 บท 10–19 (ประสาทอัตโนมัติ · reflex · การนอน · cortex · limbic · sensory · motor · หู · กลิ่นและรส · ตา) · 4 แท็บ ดู · Explore · Tutor · สอบ

เปิดใช้งาน: https://phisanuwatspy.github.io/bio-cards/ap-mid2/

- ▶ ดู พร้อมเสียงพากย์: `ap-mid2/watch.html` + `ap-mid2/cine-3.js` · คิวเวลา `ap-mid2/narr-1.js` · เสียง `ap-mid2/voice/*.mp3` (PyThaiTTS เสียง Paradee, Apache-2.0) · แก้บทที่ `src/narration/ap-mid2.txt` · คำอ่าน `src/narration/say.py` · สร้างใหม่ `python src/narration/build.py ap-mid2`
- แก้แล้ว bump `VERSION` ใน `ap-mid2/sw.js`

## A&P Final 1 · 20–25 · เรียนครบในที่เดียว

Anatomy & Physiology Final 1 · Endocrine บท 20–25 (Endocrine intro · Hypothalamus & Pituitary · Thyroid · Adrenal · Pancreas & Energy · Ca²⁺ & Other glands) · 5 แท็บ ดู · Explore · Tutor · แผนที่ (TPAT1 · Mind map · Cognitive map) · สอบ (สอบจริง · ฝึกทำ · กริ๊ง)

เปิดใช้งาน: https://phisanuwatspy.github.io/bio-cards/ap-final1/

- หน้าบท: `ap-final1/cNN-x1.html` · เนื้อหา + ข้อสอบ + It all connected + สรุปกันตาย `ap-final1/cNN-1.js` · engine `ap-final1/apf-kit-1.js` · `gen-1.js` · `ap-3.css` · `exam-kit-9.js`
- แผนที่: `ap-final1/maptab.html` · `ap-final1/map/pN.html` (p0 = แผนที่รวม 6 บท) · Mind map `ap-final1/mm-data-f-1.js` · Cognitive map `ap-final1/cog-data-f-1.js` · ดู `ap-final1/watch.html`
- ป้ายเวอร์ชัน: `.ver` ใน `ap-final1/index.html` และ `VER` ใน `ap-final1/apf-kit-1.js`
- ติดตั้งเป็นแอปได้ (Add to Home Screen) · แก้แล้ว bump `VERSION` ใน `ap-final1/sw.js`
- ▶ ดู พร้อมเสียงพากย์: `ap-final1/watch.html` + `ap-final1/cine-3.js` · คิวเวลา `ap-final1/narr-1.js` · เสียง `ap-final1/voice/*.mp3` (PyThaiTTS เสียง Paradee, Apache-2.0) · แก้บทที่ `src/narration/ap-final1.txt` · คำอ่าน `src/narration/say.py` · สร้างใหม่ `python src/narration/build.py ap-final1`

## A&P Final 2 · 26–29 · เรียนครบในที่เดียว

Anatomy & Physiology Final 2 · บท 26–29 (Skeletal · Joints · Muscle · Blood & Coagulation) · 7 แท็บ ดู (โหมดหนังสั้น + เสียงบรรยาย) · Explore · Tutor · แผนที่ (TPAT1 · Mind map · Cognitive map) · สอบ (สอบจริง · ฝึกทำ · กริ๊ง) · Sim · Boss · ระบบ XP / เลเวล / streak / badge

เปิดใช้งาน: https://phisanuwatspy.github.io/bio-cards/ap-final2/

- หน้าบท: `ap-final2/cNN-x3.html` · เนื้อหา + ข้อสอบ `ap-final2/cNN-1.js` · engine `ap-final2/ap2-kit-2.js` · `gen-3.js` · animation ใน Explore `anim-kit-3.js` + `anim-f2-1.js` (บท 26–27) · `anim-f2-2.js` (บท 28–29) · `ap-3.css` · `exam-kit-10.js`
- แผนที่: `ap-final2/maptab.html` · `ap-final2/map/pN.html` (p0 = แผนที่รวม 4 บท) · Mind map `mm-data-f2-1.js` · Cognitive map `cog-data-f2-1.js` · ดู `watch.html` + `cine-4.js` (คิวเวลา `narr-f2-3.js` · ไฟล์เสียง `voice/*.mp3` สร้างด้วย PyThaiTTS เสียง Paradee, Apache-2.0)
- Active recall: `recall-1.js` (ระบบกลาง `RC.ask` · `RC.put` · `RC.cloze` · `RC.tell`) + `recall-f2-1.js` (คำถามก่อนเปิดขั้นใน animation · ท้ายฉากหนัง · ก่อนทดลองใน Sim) · ข้อที่พลาดถามซ้ำ 1 · 3 · 7 วันใน `review.html` (`#review`)
- เสียงถามท้ายฉาก `voice/q-*.mp3` และเฉลย `voice/a-*.mp3` · อัดเฉพาะส่วนนี้ `python src/narration/build.py ap-final2 q- a-`
- Simulator `ap-final2/sim.html?c=cNN` · Boss fight `ap-final2/boss.html?c=cNN`
- ป้ายเวอร์ชัน: `.ver` ใน `ap-final2/index.html`, `sim.html`, `boss.html` และ `VER` ใน `ap-final2/ap2-kit-2.js`
- ติดตั้งเป็นแอปได้ (Add to Home Screen) · แก้แล้ว bump `VERSION` ใน `ap-final2/sw.js`
- แก้บทพากย์: `src/narration/ap-final2.txt` · คำอ่าน `src/narration/say.py` + `terms_msk.py` (กระดูก/กล้ามเนื้อ/เลือด) · อัดใหม่ `python src/narration/build.py ap-final2` · ตรวจเสียง `python src/narration/check.py ap-final2`


## DRUG CITY · 01–16 · เรียนครบในที่เดียว
เปิดใช้งาน: https://phisanuwatspy.github.io/bio-cards/drug-city/
- เนื้อหาย่อและแปลจาก DRUG CITY Animated ทีละหมวด (หมวดละ 20 ตัว): MSK · Infection · Psychiatry · Endocrine · Respiratory · Cardiovascular · GI · Reproductive · Steroids · Neurology · Eye · Emergency · Urology · Nutrition · Dermatology · Oncology · 7 แท็บ: ดู · Explore · Tutor · แผนที่ · สอบ · Sim · Boss
- หน้าหมวด: `drug-city/cNN-x1.html` · เนื้อหา + ข้อสอบ `cNN-1.js` · การ์ดยา `cNN-drugs-1.js` · ตัวละครยา `cNN-art-1.js` · engine `dc-kit-*.js` · `gen-3.js` · animation `anim-cNN-1.js`
- แผนที่: `drug-city/maptab.html` · TPAT1 `map/pN.html` · Mind map `mm-data-dc-*.js` · Cognitive map `cog-data-dc-*.js`
- ป้ายเวอร์ชัน: `.ver` ใน `index.html`, `sim.html`, `boss.html` และ `VER` ใน `dc-kit-*.js` · แก้แล้ว bump `VERSION` ใน `drug-city/sw.js`

## Drug Stems 01–08 (slide-study-hub)

hub 8 บทที่สร้างจาก Drug Detective (66 stem) + ข้อมูลเสริมเภสัชวิทยา · 7 แท็บ (ดู · Explore · Tutor · แผนที่ · สอบ · Sim · Boss) พร้อม XP/level · active recall ทุกแท็บ (ทายก่อนเปิด · ทบทวนวันนี้ 1·3·7 วัน) · แท็บดูมีเสียงพากย์อัดไว้

เปิดใช้งาน: https://phisanuwatspy.github.io/bio-cards/drug-hub/

- engine เดียวกับ A&P Final 2: `gen-3.js` · `anim-kit-3.js` · `dh-kit-2.js` · `exam-kit-13.js` · `recall-1.js` + `review.html` · `cine-4.js` · `hub-plus-1.*` · `lines-1.js` · skin `skin-*.css` · คีย์ localStorage ขึ้นต้น `dh-` บท `d01`–`d08`
- ต้นฉบับและตัวสร้าง: `src/drughub/` (ข้อมูล stem, บท, ตัวสร้างหน้า, คำถามดึงความจำ `tools/recall_gen.py` → `recall-dh-1.js`, บทพากย์ `tools/narr_gen.py` → `src/narration/drug-hub.txt` แล้วอัดด้วย `src/narration/build.py drug-hub`)
- ป้ายเวอร์ชันและเลขกันแคช: `src/drughub/stamp.py time` (site → dist) แล้วคัดลอก dist ลง `drug-hub/` (สคริปต์อ้าง path `/home/claude/dh` และใช้หน้าแม่แบบจาก `ap-final2/`; เสียงอยู่ที่ `drug-hub/voice/` ที่เดียว ให้คัดลอกเข้า `site/voice` ก่อนรัน)

## Dive · เภสัช 6 วิชา · 141 บท

A&P · Biochem & Genetics · Micro & Immuno · Pharmacology · Pharmacognosy · Pharm. Analysis · แท็บ ดู (เสียงพากย์อัดไว้) · Explore · Tutor · ทวน · แผนที่ · สอบ · Boss (+ Sim ในบางบท) · เรียนแบบ active recall พร้อมแผนรายวันและสอบรวม

เปิดใช้งาน: https://phisanuwatspy.github.io/bio-cards/dive/

- `dive/` สร้างอัตโนมัติ ห้ามแก้ตรง ๆ: `python3 src/dive/gh.py <โฟลเดอร์ out>` (ใส่ป้ายเวอร์ชัน, `sw.js` VERSION, manifest และแยกคะแนนจากแอปอื่นด้วยคีย์ `dive:`)
- แก้เฉพาะหน้าแรก แถบเมนู หรือหน้าทวน: แก้ `src/dive/build/src/` (`hub.html`, `recall.html`, `core.js`, `mem.js`) แล้วรัน `python3 src/dive/shell.py` ซึ่ง bump `sw.js` ให้ด้วย
- ความจำก้อนเดียว: `mem.js` อ่านกล่อง `<pre>rc` ของ DRUG CITY และ 8 วิชา แล้วเขียนผลกลับกล่องเดิม ถ้าแก้ `put()` ใน `recall-1.js` ต้องแก้ `mark()` ใน `mem.js` ให้ตรงกัน (เทสต์จะฟ้อง)
- เมนูร่างกาย: `body.js` จับคู่อวัยวะกับบทและยา ส่วน `h/body.json` สร้างจาก `drug-city/cNN-drugs-1.js` ทุกครั้งที่รัน `shell.py` เทสต์ `osascript -l JavaScript src/dive/test/body.test.js`
- กลางคืนในหน้าบท: `src/skin/night-page-1.js` กลับสีหน้าใน iframe แล้วคืนสีให้รูปกับจอที่มืดอยู่แล้ว ถ้าเพิ่มจอมืดแบบใหม่ในหน้าบท ให้ใส่ `data-dark` ที่กล่องนั้น
- หน้าตาเดียวกันทุกหน้ารวมวิชา: แก้ `src/skin/hub-one-1.css` แล้วรัน `python3 src/skin/one.py` (คัดลอกลงทุกแอป เปลี่ยนเลขกันแคช และ bump `sw.js`) ค่าแสงหน้าจอใช้คีย์เดียวกันทั้งเว็บ `dive:dive-theme`
- เทสต์ตรรกะ: `osascript -l JavaScript src/dive/test/core.test.js` และ `osascript -l JavaScript src/dive/test/mem.test.js`
- ต้นฉบับบทที่เขียนใหม่: `src/dive/build/` (`t/` ความสัมพันธ์ · `q/` ข้อสอบ · `src/` หน้าเว็บ) · บทพากย์และตัวอัดเสียง `src/dive/narration/` + คำอ่าน `src/narration/sayx.py`
- ติดตั้งเป็นแอปได้ (Add to Home Screen)

## วันนี้ (ทบทวนรวม 8 วิชา)

รวมข้อที่ถึงกำหนดทบทวนของทั้ง 8 วิชา ถามคละวิชาตามเวลาที่มี (5, 15, 30 นาที) ผลที่ตอบกลับไปขึ้นในวิชานั้นด้วย

เปิดใช้งาน: https://phisanuwatspy.github.io/bio-cards/today/

- ข้อมูลบทและชื่อ key สร้างด้วย `python3 src/today/build.py` (รันใหม่เมื่อเพิ่มบทหรือเปลี่ยนชื่อไฟล์คลังข้อสอบ)
- ป้ายเวอร์ชัน: `python3 src/skin/release.py` รวมหน้านี้แล้ว

## แผนที่ยาในร่างกาย

ร่างกาย 3 มิติ 299 ตัวยา กดเข้าออกจากอวัยวะถึงระดับอะตอม · ทายยา · อ๋อ! · ดูยาเดินทาง · ข้อมูลใช้สอบ · ไทย/EN · โหมดมืด/สว่าง · เสียงพากย์ทุกหน้า

เปิดใช้งาน: https://phisanuwatspy.github.io/bio-cards/drug-map/

- ไฟล์ต้นฉบับ: `src/drug-map/` (หน้าเว็บ `src.html` · `holo.css` · `holo.js` · เสียง `voice.js` · คิวเวลา `cues*.json`)
- Build: `python3 ghbuild.py "27 ธ.ค."` (ต้องมีโฟลเดอร์ `voice/` จาก `drug-map/voice/` อยู่ข้างสคริปต์)
- ข้อมูลใช้สอบ: `drug-map/exam-1.json` (ไทย มาจาก DRUG CITY) · `drug-map/exam-en-1.json` (อังกฤษ)
- เสียงเก็บไว้ในเครื่องเมื่อเคยฟังแล้ว · แก้ไฟล์เสียงต้องเปลี่ยนชื่อไฟล์
- เสียงไทย: PyThaiTTS (Paradee, Apache-2.0) · เสียงอังกฤษ: Kokoro v1.0 (af_heart, Apache-2.0)

## ศึกการ์ดเภสัช

เปิดใช้งาน: https://phisanuwatspy.github.io/bio-cards/card-game/

เกมจัดสำรับสู้บอส 730 การ์ด (ยา 320, A&P 233, Orchem 80, Biochem 97) ตอบคำถามบนการ์ดถูกจึงออกฤทธิ์ ยาและ A&P เป็นตัวละคร ส่วน Orchem และ Biochem เป็นเวท ทุกใบมีความสามารถไม่ซ้ำกัน คำถาม 6,229 ข้อจากคลังเดิมของทุกวิชา

- โหมดดวลกับบอต: บอตใช้โค้ดกติกาชุดเดียวกับเราผ่าน `flip()` ใน `game.js` ปรับความเก่งที่ `BOTS` (acc ตอบถูก, sm เลือกใบดี, lz หยุดก่อน ATP หมด)
- โหมดสู้กับเพื่อน (`RUN.pv`): เครื่องเดียวกันสลับฝั่งด้วย `swapR()` ส่วนคนละเครื่องใช้ capability `room` ของ claude.ai ส่งสถานะผ่าน presence ส่วนบน GitHub Pages ใช้ `relay()` ที่หน้าตาเหมือนกัน ส่งข้อมูลเข้ารหัสผ่านตัวกลาง MQTT สาธารณะ (`HUBS`) ด้วยลิงก์ `?room=รหัส` ทดสอบสองเครื่องจำลองที่ `/src/card-game/duo.html` แล้ว `await duo(3,.7)`
- หน้าเกม: `card-game/` (`game.js`, `style.css`, `art.js` ตัวละครประจำบท, `bodies.js` ศัตรู)
- ข้อมูลการ์ด `card-game/*.json` สร้างอัตโนมัติ ห้ามแก้ตรง ๆ: `python3 src/card-game/build.py` (รันใหม่เมื่อแก้คลังข้อสอบ)
- ความสามารถรายใบ: แก้ที่ `src/card-game/ab-{drug,ap,orchem,biochem}.txt` (ชื่อการ์ด|ชื่อความสามารถ|ATP|โค้ด) แล้วรัน `build.py` ซึ่งจะหยุดถ้าความสามารถซ้ำ ความหมายโค้ดอยู่ที่ `T` ใน `game.js` ส่วนงบพลังอยู่ที่ `src/card-game/abil.py`
- variant ใบละ 3 (รหัสใบหลักต่อด้วย `_1` ถึง `_3`): `src/card-game/var.py` สร้าง `card-game/var.json` ตอนรัน `build.py` แก้เนื้อหาที่ `var-fact.txt` (หัวข้อย่อยของวิชาหลัก), `var-th.txt` (ธีมความสามารถ), `var-q.txt` (โจทย์เขียนเอง) และ `var-swap.txt` (ตัวลวงของข้อ "ข้อใดถูก")
- ทดสอบความสามารถครบทุกใบ: วาง `src/card-game/test.js` ในคอนโซล แล้ว `await cardTest()` แบ่งส่วนได้ด้วย `cardTest(0,4)`
- บอตเล่นเองเพื่อหาบั๊กและดูความยาก: วาง `src/card-game/bot.js` ในคอนโซล แล้ว `await bot(6,.75,3)` หรือดวล `await bot(6,.75,'d2')`
- ความคืบหน้า: localStorage `card-game-1` และบน claude.ai เก็บใน db ส่วนตัวของผู้เล่นด้วย
