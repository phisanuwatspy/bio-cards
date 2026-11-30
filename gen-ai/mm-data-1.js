window.MM=window.MM||{};
MM.c01={root:"AI Types & Tools",b:[
["AI 4 ประเภท",0,[["Generative","สร้างเนื้อหาใหม่ · project proposal"],["Predictive","พยากรณ์จาก historical data · ยอดขายเดือนหน้า"],["Discriminative","จำแนก · spam / not spam"],["Analytical","หา patterns · survey insights"],["ตัวลวง","Diffusion · VAE = generative · ดึงเว็บ = search engine"]]],
["Multimodal",1,[["ภาพ + ข้อความ","input หลายชนิดรวมกัน"],["input เดียว","ข้อความอย่างเดียว ≠ multimodal"]]],
["LLM เรียนรู้",2,[["Next token","ทำนายตามความน่าจะเป็นทีละ token"],["ไม่ใช่กฎตายตัว","ไม่ใช่ search tree · fine-tune ได้"],["Training data","งานเขียนคนจำนวนมาก → ความเห็นปะปน"],["Image model","เรียนจากคู่ภาพ–ข้อความ"],["GPU · พลังงาน","ใช้ปริมาณมากตอนฝึก"]]],
["โมเดล · เครื่องมือ",3,[["Text models","GPT · Gemini · Claude · LLaMA"],["Image models","DALL-E · Adobe Firefly"],["Adobe Express","stylized fonts · ตั้งเวลาโพสต์"],["Canva","slides · marketing · ใช้ง่าย"],["Azure AI Studio","เชื่อม AI หลายตัว · นักพัฒนา"]]],
["Custom assistants",4,[["Custom GPT · Gems · Copilots","เก็บคำสั่ง + ไฟล์ถาวร"],["คำถามซ้ำ","เช่น HR + staff handbook"],["ไม่ต้อง retrain","ไม่ต้องฝึกโมเดลใหม่"]]],
["เลือกเครื่องมือ",5,[["ข้อมูลส่วนบุคคล","privacy · security มาก่อน"],["อัปเดตถี่","คู่มือล้าสมัยเร็ว (1.6.vii)"]]]]};
MM.c02={root:"Content Transformation",b:[
["แปลง 4 แบบ",0,[["Reformatting","ย่อหน้า → ตาราง/bullet"],["Proofreading","grammar · spelling · ไม่แก้เนื้อหา"],["Personalizing","ปรับให้บุคคล/ผู้เรียน"],["Translating","เปลี่ยนภาษา"],["2.2 เพิ่ม","visualization · เปลี่ยนสื่อ"]]],
["เลือก output",1,[["รายงานอ่านเอง","สรุปตัวเลขรายไตรมาส"],["ตัวลวง","ภาพ · ใบปลิว · ไฟล์เสียง"],["โค้ด","Write code + ระบุแพลตฟอร์ม"]]],
["สรุป · กราฟ",2,[["สรุปประชุม","ข้อมูล · มติ · action items"],["Line chart","ข้อมูลตามเวลา"],["Pie chart","ไม่แสดงเวลา"],["แนบตัวอย่าง","AI ทำตามรูปแบบได้ตรง"]]],
["งานภาพ",3,[["Exploring","ลองหลายสไตล์ เทียบกัน"],["Transforming","แก้ภาพเดิม · ลบพื้นหลัง"],["Describing","alt text เพื่อการเข้าถึง"],["มาสคอตวง","เล่นดนตรี / วาทยกร ไม่ใช่ผู้ชม"]]],
["วิดีโอ",4,[["ระบุให้ชัด","ตัวละคร · บทที่ให้มา · เวลา"],["ตัวลวง","เสียงอ่านอย่างเดียว · ไม่ใช่บทที่ให้มา"]]]]};
MM.c03={root:"Prompt Engineering",b:[
["Prompt ที่ดี",0,[["Purpose","เขียนเพื่ออะไร"],["Audience","ให้ใคร"],["Length","ยาวเท่าไร"],["Constraints","เน้นเรื่องใด"],["Context","AI ไม่รู้บริบท ต้องบอก (3.1.iv)"]]],
["Shot · chain",1,[["Zero-shot","ไม่มีตัวอย่าง"],["Few-shot","มีคู่ input–output"],["Chain-of-thought","คิดทีละขั้น"],["Prompt chaining","output → input ถัดไป"]]],
["เหตุผล",2,[["Self-consistency","ถามหลายรอบ เลือกที่ตรงกันมากสุด"],["Generate knowledge","ลิสต์ facts ก่อนตอบ"]]],
["Input เพิ่ม (3.2)",3,[["ตัวอย่าง","few-shot"],["Glossary","งานแปล"],["Template · เอกสาร","ทำตามรูปแบบ"],["เธรดเดิม","บทสนทนาก่อนหน้า"]]],
["ปรับตามผู้ฟัง",4,[["Non-technical","ภาษาง่าย + ภาพ + ตัวอย่าง"],["เด็กประถม","avoid complex language + concrete examples"],["ตัวลวง","simpler / shorter กว้างเกินไป"]]],
["ไม่ลำเอียง",5,[["เป็นกลาง","key findings · significant insights"],["แหล่งอิสระ","third-party research"],["ห้าม","as stated by the utility company"]]]]};
MM.c04={root:"Limitations, Ethics & Law",b:[
["ข้อจำกัด",0,[["เชื่อถือไม่ได้ทั้งหมด","bias · ข้อมูลผิด · hallucination"],["ทรัพยากร","พลังประมวลผล · อินเทอร์เน็ต"],["ไม่คงเส้นคงวา","ไม่มีมาตรฐานกลาง · เปลี่ยนเร็ว"]]],
["Hallucination",1,[["อ้างอิงปลอม","ดูสมจริงมาก"],["AI ยืนยันเอง","ไม่ใช่หลักฐาน"],["ตรวจภายนอก","วิชาการ · search · หนังสือ"],["ไม่มีจริง","ตัดทิ้ง + หาแหล่งจริง"]]],
["ML lifecycle",2,[["Collection","กลางวันอย่างเดียว"],["Labeling","ติดป้ายบางวัตถุ"],["Training","น้ำหนักตามส่วนสูง"],["Deployment","ทดสอบเมืองเดียว ใช้ทุกที่"]]],
["Privacy",3,[["ถูกใช้ฝึก","บทสนทนาอาจถูกใช้ฝึกโมเดล"],["Opt out","ตั้งค่าแต่ละเครื่องมือ (4.3.v)"]]],
["ความรับผิดชอบ",4,[["ผู้ใช้รับผิด","ไม่ใช่ AI หรือผู้พัฒนา (4.4)"],["Human oversight","กันข้อมูลผิดแพร่"],["Defamation","เนื้อหาเท็จ · deepfake → แพ่ง/อาญา"]]],
["สิทธิบัตร",5,[["AI ≠ inventor","ศาลฎีกา UK"],["ขอได้","มนุษย์คิด AI ช่วยแก้แบบ"]]],
["สังคม · งาน",6,[["ผลบวก","เข้าใจผู้อื่น · ระดมไอเดีย"],["ผลลบ","deepfake ชักจูงความเห็น"],["งานใหม่","4.5.ii · ไม่แทนการติดต่อระหว่างคน"],["การศึกษา","ส่งงานที่ไม่ได้ทำเองเกิดจริง"]]]]};
