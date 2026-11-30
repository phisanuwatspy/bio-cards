/* บท 04 · ข้อสอบจริงชุด 2 (เฉลยข้อ 23, 25, 27, 29, 30, 36, 37) */
(function(){
const {t,tag}=RQ;const D="Domain 4";
const real=[
{sec:"Fact-checking",t:"app",s:"ข้อสอบจริง 3.5.i",
 q:tag("3.5.i","Domain 3")+t("You ask a generative AI chatbot to list the key events from the U.S. Civil War along with their dates. What are two good ways of checking that the facts are correct? Choose two.","ขอให้แชตบอตระบุเหตุการณ์สำคัญในสงครามกลางเมืองอเมริกาพร้อมวันที่ วิธีที่ดีสองข้อในการตรวจคืออะไร · เลือก 2 ข้อ"),
 o:[t("Check the dates in a history book about the U.S. Civil War.","ตรวจวันที่ในหนังสือประวัติศาสตร์"),
    t("Ask a different chatbot to give you the information and compare the outputs.","ถามแชตบอตตัวอื่นแล้วเทียบผล"),
    t("Look up the events in Google Search and check the dates are the same.","ค้นใน Google Search แล้วตรวจว่าวันที่ตรงกัน"),
    t("Rerun the AI request, because generative AI has a random element, then check the dates are the same.","ถาม AI ซ้ำ เพราะมีความสุ่ม แล้วตรวจว่าวันที่ตรงกัน"),
    t("Ask your best friend what they think.","ถามเพื่อนสนิทว่าคิดอย่างไร")],a:[0,2],fixed:true,
 e:"• ตรวจกับ<b>แหล่งภายนอกที่เชื่อถือได้</b> เช่น หนังสือประวัติศาสตร์ หรือการค้นเว็บ<br>• AI ตัวเดิมหรือตัวอื่นอาจผิดซ้ำได้"},
{sec:"Fact-checking",t:"ana",s:"ข้อสอบจริง 3.5.i",
 q:tag("3.5.i","Domain 3")+t("You are using AI to look up history facts for a World History study guide and need to verify the accuracy of the output. Which methods reliably verify the accuracy? Select all that apply.","ใช้ AI หาข้อเท็จจริงทำสรุปอ่านสอบ วิธีใดตรวจความถูกต้องได้อย่างน่าเชื่อถือ · เลือกทุกข้อที่ใช่ (ข้อสอบจริงเป็นแบบ Yes/No)"),
 o:[t("Do a search on the internet to verify the facts from academic resources.","ค้นอินเทอร์เน็ตเพื่อตรวจจากแหล่งวิชาการ"),
    t("Reference a reliable historical database to verify the facts.","ตรวจกับฐานข้อมูลประวัติศาสตร์ที่เชื่อถือได้"),
    t("Use another AI platform to verify the facts.","ใช้แพลตฟอร์ม AI อื่นตรวจ")],a:[0,1],fixed:true,
 e:"• ตรวจกับ<b>แหล่งวิชาการหรือฐานข้อมูลที่เชื่อถือได้</b><br>• AI ตัวอื่นก็อาจมี hallucination จึงไม่นับเป็นการยืนยัน"},
{sec:"Society & jobs",t:"ana",s:"ข้อสอบจริง 4.5.i",
 q:tag("4.5.i",D)+t("Which impacts of Generative AI in education have actually been realized (not a concern that has not happened, or a myth)? Select all that apply.","ผลของ Generative AI ต่อการศึกษาข้อใดเกิดขึ้นจริง (ไม่ใช่ความกังวลที่ยังไม่เกิด หรือความเชื่อผิด) · ข้อสอบจริงเป็นแบบ Yes/No"),
 o:[t("Students use Generative AI to submit work that is not their own.","นักเรียนใช้ AI ทำงานที่ไม่ใช่ของตนแล้วส่ง"),
    t("Effective full-time teaching positions have been eliminated or significantly reduced.","ตำแหน่งครูประจำถูกยกเลิกหรือลดลงมาก"),
    t("Students exposed to generative AI produce lower quality work.","นักเรียนที่ใช้ AI ทำงานคุณภาพต่ำลง")],a:[0],fixed:true,
 e:"• การส่งงานที่ไม่ได้ทำเอง<b>เกิดขึ้นจริง</b> (Yes)<br>• การลดตำแหน่งครูยังเป็น<b>ความกังวล</b> · AI <b>ไม่ได้ทำให้งานคุณภาพต่ำลงเสมอไป</b> (No)"},
{sec:"Accountability",t:"app",s:"ข้อสอบจริง 4.2.ii",
 q:tag("4.2.ii",D)+t("Sam created a Generative AI image that depicted Taylor doing illegal activities, shared it with the caption \"Look what Taylor is doing!\" and it went viral. Is this legal?","Sam ใช้ AI สร้างภาพ Taylor ทำสิ่งผิดกฎหมาย แล้วแชร์พร้อมข้อความ “ดูสิ่งที่ Taylor ทำสิ!” จนแพร่กระจาย การกระทำนี้ถูกกฎหมายหรือไม่"),
 o:[t("No, this is considered defamation, and that is illegal.","ไม่ถูก ถือเป็นการหมิ่นประมาท ซึ่งผิดกฎหมาย"),
    t("Yes, because Sam didn't use a real picture of Taylor.","ถูก เพราะไม่ได้ใช้ภาพจริง"),
    t("Yes, because Sam didn't create the image, Gen-AI did.","ถูก เพราะ AI เป็นผู้สร้างภาพ"),
    t("No, because Gen-AI doesn't follow copyright laws.","ไม่ถูก เพราะ AI ไม่ทำตามกฎหมายลิขสิทธิ์")],a:0,
 e:"• เผยแพร่เนื้อหาเท็จที่ทำให้ผู้อื่นเสียชื่อเสียง = <b>หมิ่นประมาท</b><br>• <b>ผู้ใช้รับผิดชอบสิ่งที่ตนสร้าง</b> แม้จะใช้ AI ทำ"},
{sec:"Privacy",t:"app",s:"ข้อสอบจริง 4.3.v",
 q:tag("4.3.v",D)+t("You want to reduce the chance that your conversations with an AI chatbot are used to train future models. What should you do?","ต้องการลดโอกาสที่บทสนทนาจะถูกนำไปฝึกโมเดล ควรทำอย่างไร"),
 o:[t("Review the tool's privacy settings and opt out of training where available.","ตรวจการตั้งค่าความเป็นส่วนตัวและ opt out ถ้ามี"),t("Write prompts in a different language.","เขียน prompt เป็นภาษาอื่น"),t("Delete the browser history.","ลบประวัติเบราว์เซอร์"),t("Use shorter prompts.","ใช้ prompt ที่สั้นลง")],a:0,
 e:"• เนื้อหาอาจถูกใช้ฝึกโมเดล<b>เว้นแต่จะ opt out</b> (4.3.v)<br>• ต้องตรวจการตั้งค่าของแต่ละเครื่องมือเอง"},
{sec:"Limitations",t:"rec",s:"ข้อสอบจริง 1.6.i–iv",
 q:tag("1.6.i–iv","Domain 1")+t("Which two statements describe limitations of Generative AI? Choose two.","ข้อความใดสองข้ออธิบายข้อจำกัดของ Generative AI · เลือก 2 ข้อ"),
 o:[t("Conversations may be used for training unless you change privacy settings.","บทสนทนาอาจถูกนำไปฝึกโมเดล หากไม่ตั้งค่าความเป็นส่วนตัว"),
    t("It needs no processing power or data access to run.","ไม่ต้องใช้พลังประมวลผลหรือการเข้าถึงข้อมูล"),
    t("Output can include hallucinations that sound correct but are false.","ผลลัพธ์อาจมี hallucination ที่ฟังดูถูกแต่ผิด"),
    t("It always cites the exact source of every fact.","อ้างอิงแหล่งที่มาได้ถูกต้องเสมอ")],a:[0,2],fixed:true,
 e:"• ข้อจำกัด: เชื่อถือไม่ได้ทั้งหมด มี<b>อคติ ข้อมูลผิด hallucination</b> · ต้องใช้พลังประมวลผลและอินเทอร์เน็ต · <b>บทสนทนาอาจถูกใช้ฝึกโมเดล</b> · ไม่มีมาตรฐานกลาง · ไม่คงเส้นคงวา · เปลี่ยนเร็ว"},
{sec:"Patent law",t:"app",s:"ข้อสอบจริง 4.2.i",
 q:tag("4.2.i",D)+t("The UK Supreme Court has ruled that AI cannot be the sole inventor for patent applications. Which use of Generative AI would allow you to apply for a patent?","ศาลฎีกาสหราชอาณาจักรตัดสินว่า AI เป็นผู้ประดิษฐ์เพียงผู้เดียวไม่ได้ การใช้ AI แบบใดยังขอสิทธิบัตรได้"),
 o:[t("Using AI to correct inaccuracies in your existing design.","ใช้ AI แก้ความคลาดเคลื่อนในแบบที่คุณมีอยู่"),
    t("Using AI to generate plans for a product using a blank template for how that plan should be written.","ใช้ AI สร้างแบบผลิตภัณฑ์จากเทมเพลตเปล่า"),
    t("Using AI to generate plans for a new product that has not been produced.","ใช้ AI สร้างแบบสินค้าใหม่ที่ยังไม่เคยผลิต"),
    t("Using AI to redesign an existing product to produce a new product.","ใช้ AI ออกแบบสินค้าเดิมใหม่เป็นสินค้าใหม่")],a:0,
 e:"• ใช้ AI <b>แก้ความคลาดเคลื่อนในแบบที่คุณออกแบบเอง</b> → แนวคิดยังเป็นของมนุษย์ ขอสิทธิบัตรได้<br>• อีก 3 ข้อให้ AI เป็นผู้คิดหรือสร้างแบบ → AI เป็นผู้ประดิษฐ์หลัก ศาลไม่รับ"}
];
window.XK_BANK.push(...real);
const L=CH.lessons,tq=r=>({q:r.q,o:r.o,a:r.a,e:r.e.replace(/<br>/g," ")});
L[3].q.push(tq(real[4]));L[4].q.push(tq(real[3]));L[5].q.push(tq(real[6]));
RQ.labTop(host=>{
  RQ.card(host,{code:"3.5.i",dom:"Domain 3",title:"วิธีไหนตรวจข้อเท็จจริงได้จริง",
    lead:"You are using AI to look up history facts for a study guide. Select Yes if it reliably verifies the accuracy.",leadTh:"เลือก Yes ถ้าวิธีนั้นตรวจความถูกต้องได้อย่างน่าเชื่อถือ",
    items:[{t:"Do a search on the internet to verify the facts from academic resources.",th:"ค้นแหล่งวิชาการ",k:"y",e:"แหล่งภายนอกที่เชื่อถือได้"},
      {t:"Reference a reliable historical database to verify the facts.",th:"ฐานข้อมูลประวัติศาสตร์",k:"y",e:"แหล่งภายนอกที่เชื่อถือได้"},
      {t:"Use another AI platform to verify the facts.",th:"ใช้ AI อีกตัว",k:"n",e:"AI ตัวอื่นก็ hallucinate ได้"},
      {t:"Rerun the AI request and check the dates are the same.",th:"ถาม AI ซ้ำ",k:"n",e:"ตอบซ้ำได้ก็ยังผิดได้"}],
    cats:[{k:"y",l:"Yes"},{k:"n",l:"No"}]});
  RQ.card(host,{code:"4.5.i",dom:D,title:"AI กับการศึกษา: เกิดจริง หรือ ยังไม่จริง",
    lead:"Select Yes if that impact has relevance to the education space or No if it is a concern that has not been realized or is a falsehood/myth.",leadTh:"Yes = เกิดขึ้นจริง · No = ความกังวลที่ยังไม่เกิด หรือความเชื่อผิด",
    items:[{t:"Students use Generative AI to submit work that is not their own.",th:"ส่งงานที่ไม่ได้ทำเอง",k:"y",e:"เกิดขึ้นจริง"},
      {t:"Effective full-time teaching positions have been eliminated or significantly reduced.",th:"ตำแหน่งครูลดลงมาก",k:"n",e:"ยังเป็นความกังวล"},
      {t:"Students exposed to generative AI produce lower quality work.",th:"งานคุณภาพต่ำลง",k:"n",e:"ไม่จริงเสมอไป"}],
    cats:[{k:"y",l:"Yes"},{k:"n",l:"No"}]});
});
})();
