/* บท 01 · ข้อสอบจริง Domain 1 · Generative AI Methods and Methodologies */
(function(){
const {t,tag}=RQ;RQ.dropReplaced();
const D="Domain 1";
const real=[
{sec:"AI types",t:"rec",s:"ข้อสอบจริง 1.1.i",
 q:tag("1.1.i",D)+t("Which statement best describes how Generative AI differs from predictive AI?","ข้อใดอธิบายได้ดีที่สุดว่า Generative AI ต่างจาก Predictive AI อย่างไร"),
 o:[t("Generative AI creates new content such as text or images based on patterns learned from training data.","สร้างเนื้อหาใหม่ เช่น ข้อความหรือภาพ จากรูปแบบที่เรียนรู้จากข้อมูลฝึก"),
    t("Generative AI forecasts future outcomes from historical data.","พยากรณ์ผลลัพธ์ในอนาคตจากข้อมูลในอดีต"),
    t("Generative AI retrieves existing web pages that match a keyword.","ดึงหน้าเว็บที่มีอยู่แล้วซึ่งตรงกับคำค้น"),
    t("Generative AI only sorts existing data into predefined categories.","จัดข้อมูลที่มีอยู่เข้าหมวดหมู่ที่กำหนดไว้เท่านั้น")],a:0,
 e:"• <b>Generative AI</b> สร้างเนื้อหาใหม่<br>• พยากรณ์อนาคต = <b>Predictive</b> · จัดหมวด = <b>Discriminative</b> · ดึงหน้าเว็บ = <b>search engine</b>"},
{sec:"Models & tools",t:"rec",s:"ข้อสอบจริง 1.2.i",
 q:tag("1.2.i",D)+t("Which two are examples of text (large language) models? Choose two.","ข้อใดสองข้อเป็นโมเดลข้อความ (large language model) · เลือก 2 ข้อ"),
 o:["DALL-E","Anthropic Claude","Adobe Firefly","Meta LLaMA"],a:[1,3],
 e:"• Text models: OpenAI GPT · Google Gemini · <b>Anthropic Claude</b> · <b>Meta LLaMA</b><br>• Image models: DALL-E · Adobe Firefly"},
{sec:"How AI learns",t:"ana",s:"ข้อสอบจริง 1.2.ii–v",
 q:tag("1.2.ii–v",D)+t("Which statements about how Generative AI models are trained are TRUE? Select all that apply.","ข้อความใดเกี่ยวกับการฝึกโมเดล Generative AI เป็นจริง · เลือกทุกข้อที่ถูก (ข้อสอบจริงเป็นแบบ True/False)"),
 o:[t("LLMs need a large amount of training data to perform effectively.","LLM ต้องใช้ข้อมูลฝึกจำนวนมากจึงทำงานได้ดี"),
    t("Because LLMs are trained on huge datasets, their output contains no opinions or points of view.","เพราะฝึกด้วยข้อมูลมหาศาล ผลลัพธ์จึงไม่มีความเห็นหรือมุมมองใด ๆ"),
    t("Image models are trained on images paired with descriptive text.","โมเดลภาพฝึกด้วยภาพที่จับคู่กับข้อความอธิบาย"),
    t("Training a large model uses little energy and runs well on an ordinary laptop.","การฝึกโมเดลใหญ่ใช้พลังงานน้อยและทำบนโน้ตบุ๊กทั่วไปได้")],a:[0,2],fixed:true,
 e:"• True: ข้อมูลฝึกมาก · โมเดลภาพเรียนจาก<b>คู่ภาพ–ข้อความ</b><br>• False: ข้อมูลจากคนจำนวนมากจึง<b>มีความเห็นปะปน</b> · การฝึกใช้ <b>GPU + พลังงานมาก</b>"},
{sec:"Multimodal",t:"ana",s:"ข้อสอบจริง 1.3.i",
 q:tag("1.3.i",D)+t("Which scenario uses more than one type of input to produce an output?","สถานการณ์ใดใช้ input มากกว่าหนึ่งประเภทเพื่อสร้างผลลัพธ์"),
 o:[t("Uploading a photo of a whiteboard and typing a request to turn it into meeting notes.","อัปโหลดภาพถ่ายไวต์บอร์ด แล้วพิมพ์ขอให้สรุปเป็นบันทึกการประชุม"),
    t("Typing a description and receiving an image.","พิมพ์คำบรรยายแล้วได้ภาพ"),
    t("Recording a voice memo and saving it as an audio file.","อัดเสียงบันทึกแล้วบันทึกเป็นไฟล์เสียง"),
    t("Typing a question and receiving a text answer.","พิมพ์คำถามแล้วได้คำตอบเป็นข้อความ")],a:0,
 e:"• <b>ภาพ + ข้อความ</b> เป็น input = multimodal<br>• พิมพ์อย่างเดียว = input ชนิดเดียว · อัดเสียงเก็บเป็นไฟล์ = ไม่ได้ใช้ Generative AI"},
{sec:"Choosing tools",t:"app",s:"ข้อสอบจริง 1.5.ii",
 q:tag("1.5.ii",D)+t("A government agency will use AI to summarize documents that contain citizens' personal information. Which consideration is most important when selecting the tool?","หน่วยงานรัฐจะใช้ AI สรุปเอกสารที่มีข้อมูลส่วนบุคคลของประชาชน ข้อพิจารณาใดสำคัญที่สุดในการเลือกเครื่องมือ"),
 o:[t("Data privacy and security, including whether inputs are used for training.","ความเป็นส่วนตัวและความปลอดภัยของข้อมูล รวมถึงข้อมูลที่ป้อนถูกนำไปฝึกโมเดลหรือไม่"),
    t("How many image styles the tool offers.","เครื่องมือมีสไตล์ภาพให้เลือกกี่แบบ"),
    t("Whether the interface supports dark mode.","หน้าจอรองรับโหมดมืดหรือไม่"),
    t("Whether the tool is the newest on the market.","เครื่องมือใหม่ล่าสุดในตลาดหรือไม่")],a:0,
 e:"• เกณฑ์มีหลายข้อ แต่เมื่อมี<b>ข้อมูลส่วนบุคคล</b> → <b>privacy และ security</b> มาก่อน"},
{sec:"Choosing tools",t:"ana",s:"ข้อสอบจริง 1.6.v–vii",
 q:tag("1.6.v–vii",D)+t("Your team wrote a step-by-step AI guide last year. Several menus and features in it no longer exist. Which limitation of Generative AI does this reflect?","ทีมเขียนคู่มือใช้ AI ไว้เมื่อปีที่แล้ว ตอนนี้เมนูและฟีเจอร์หลายอย่างไม่มีแล้ว สะท้อนข้อจำกัดใด"),
 o:[t("Rapid changes might make previous work obsolete.","การเปลี่ยนแปลงที่รวดเร็วอาจทำให้งานเดิมล้าสมัย"),
    t("AI models cannot read documents.","โมเดล AI อ่านเอกสารไม่ได้"),
    t("Generative AI requires a style guide.","Generative AI ต้องมี style guide"),
    t("AI output is always biased.","ผลลัพธ์ของ AI มีอคติเสมอ")],a:0,
 e:"• เครื่องมือ AI <b>อัปเดตถี่</b> คู่มือจึง<b>ล้าสมัยเร็ว</b> (1.6.vii) ควรทบทวนเป็นระยะ"}
];
window.XK_BANK.push(...real);
/* Tutor: add the single-answer ones to the matching lesson */
const L=CH.lessons,pick=s=>real.find(r=>r.s===s);
const tq=r=>({q:r.q,o:r.o,a:r.a,e:r.e.replace(/<br>/g," ")});
L[0].q.push(tq(pick("ข้อสอบจริง 1.1.i")));L[1].q.push(tq(pick("ข้อสอบจริง 1.3.i")));
L[5].q.push(tq(pick("ข้อสอบจริง 1.5.ii")),tq(pick("ข้อสอบจริง 1.6.v–vii")));
/* Explore: real-format cards */
RQ.labTop(host=>{
  RQ.card(host,{code:"1.2.ii–v",dom:D,title:"True หรือ False: โมเดล AI ฝึกอย่างไร",
    lead:"For each statement about how Generative AI models are trained, select True or False.",leadTh:"เลือก True หรือ False สำหรับแต่ละข้อความ",
    items:[{t:"LLMs need a large amount of training data to perform effectively.",th:"LLM ต้องใช้ข้อมูลฝึกจำนวนมาก",k:"t",e:"ข้อมูลฝึกมหาศาล"},
      {t:"Because LLMs are trained on huge datasets, their output contains no opinions or points of view.",th:"ผลลัพธ์ไม่มีความเห็นใด ๆ",k:"f",e:"ข้อมูลจากคนจำนวนมาก → ความเห็นปะปน"},
      {t:"Image models are trained on images paired with descriptive text.",th:"โมเดลภาพฝึกด้วยคู่ภาพ–ข้อความ",k:"t",e:"image–text pairs"},
      {t:"Training a large model uses little energy and runs well on an ordinary laptop.",th:"ใช้พลังงานน้อย ทำบนโน้ตบุ๊กได้",k:"f",e:"ต้องใช้ GPU + พลังงานมาก"}],
    cats:[{k:"t",l:"True"},{k:"f",l:"False"}]});
  RQ.card(host,{code:"1.2.i",dom:D,title:"โมเดลข้อความ หรือ โมเดลภาพ",
    lead:"Sort each model: text (large language) model or image model.",leadTh:"ข้อสอบจริงถามให้เลือก text model 2 ตัว ลองแยกให้ครบทุกตัว",
    items:[{t:"Anthropic Claude",k:"x"},{t:"Meta LLaMA",k:"x"},{t:"DALL-E",k:"i"},{t:"Adobe Firefly",k:"i"},{t:"OpenAI GPT",k:"x"},{t:"Google Gemini",k:"x"}],
    cats:[{k:"x",l:"Text model"},{k:"i",l:"Image model"}]});
});
})();
