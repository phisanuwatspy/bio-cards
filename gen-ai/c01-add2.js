/* บท 01 · ข้อสอบจริงชุด 2 (เฉลยข้อ 21, 26, 31, 34, 39) */
(function(){
const {t,tag}=RQ;const D="Domain 1";
const AT=[t("Discriminative AI","AI เชิงจำแนก"),t("Generative AI","AI สร้างเนื้อหา"),t("Predictive AI","AI เชิงพยากรณ์"),t("Analytical AI","AI เชิงวิเคราะห์")];
const atQ=(en,th,a,why)=>({sec:"AI types",t:"rec",s:"ข้อสอบจริง 1.1.i (จับคู่)",fixed:true,
  q:tag("1.1.i",D)+t("Which type of AI matches this description? "+en,"ข้อสอบจริงเป็นแบบลากจับคู่ · "+th),o:AT,a,e:why});
const real=[
{sec:"How AI learns",t:"rec",s:"ข้อสอบจริง 1.2",
 q:tag("1.2",D)+t("Which two options correctly identify attributes of Generative AI? Choose two.","ตัวเลือกใดสองข้อระบุคุณลักษณะของ Generative AI ได้ถูกต้อง · เลือก 2 ข้อ"),
 o:[t("Generative AI uses prediction to make percentage-based choices for each word in the response as it is generating the response.","ใช้การทำนายเลือกแต่ละคำตามค่าเปอร์เซ็นต์ระหว่างสร้างคำตอบ"),
    t("A model can be retrained so that it produces responses that are better aligned to the intended purpose.","ฝึกโมเดลซ้ำได้ ให้คำตอบตรงวัตถุประสงค์มากขึ้น"),
    t("The model establishes an A/B branching tree that allows search algorithms to use logarithmic reduction of choices.","สร้างต้นไม้แตกกิ่ง A/B ให้อัลกอริทึมค้นหาลดตัวเลือกแบบลอการิทึม"),
    t("Generative AI differentiates choices based on algorithms that read and review weighted criteria that are established and never changed.","แยกตัวเลือกด้วยเกณฑ์ถ่วงน้ำหนักที่กำหนดไว้และไม่เปลี่ยน")],a:[0,1],fixed:true,
 e:"• LLM สร้างข้อความโดย<b>ทำนายคำถัดไปตามความน่าจะเป็น</b>ทีละ token<br>• <b>ฝึกซ้ำหรือปรับแต่ง</b>ให้ตรงงานได้ · ไม่ได้ใช้เกณฑ์ตายตัวหรือต้นไม้ค้นหา"},
{sec:"Models & tools",t:"app",s:"ข้อสอบจริง 1.5.i",
 q:tag("1.5.i",D)+t("A staff member with no design training needs to make a social media post that uses the agency's brand templates, with AI help for text and images. Which tool is the best fit?","เจ้าหน้าที่ไม่มีพื้นฐานการออกแบบ ต้องทำโพสต์โซเชียลด้วยเทมเพลตแบรนด์ โดยใช้ AI ช่วยทำข้อความและภาพ เครื่องมือใดเหมาะที่สุด"),
 o:["Canva","Microsoft Azure AI Studio","MetaGPT",t("Stable Diffusion running on a local server","Stable Diffusion ที่ติดตั้งบนเซิร์ฟเวอร์ของหน่วยงาน")],a:0,
 e:"• <b>Canva</b> (หรือ Adobe Express) มีเทมเพลต ชุดแบรนด์ และ AI ในตัว ใช้ง่าย<br>• Azure AI Studio = นักพัฒนา · MetaGPT = เฟรมเวิร์กหลายเอเจนต์ · Stable Diffusion บนเซิร์ฟเวอร์ต้องติดตั้งเอง"},
{sec:"Custom assistants",t:"app",s:"ข้อสอบจริง 1.4.i",
 q:tag("1.4.i",D)+t("Your HR team answers the same policy questions every day. They want an AI assistant that always follows the same instructions and uses the staff handbook, without retyping a long prompt each time. What should they create?","ทีม HR ตอบคำถามระเบียบเดิมทุกวัน ต้องการผู้ช่วย AI ที่ทำตามคำสั่งชุดเดิมและใช้คู่มือพนักงาน โดยไม่ต้องพิมพ์ prompt ยาวซ้ำ ควรสร้างอะไร"),
 o:[t("A custom assistant, such as a Custom GPT or Google Gem, with saved instructions and the handbook attached.","ผู้ช่วยแบบกำหนดเองที่บันทึกคำสั่งและแนบคู่มือไว้"),
    t("A search engine bookmark for the HR website.","บุ๊กมาร์กเว็บไซต์ HR"),
    t("A shared document that lists frequently used prompts.","เอกสารรวม prompt ที่ใช้บ่อย"),
    t("A new foundation model trained from scratch.","โมเดลพื้นฐานใหม่ที่ฝึกตั้งแต่ศูนย์")],a:0,
 e:"• <b>Custom GPT · Google Gems · Microsoft Copilots</b> บันทึกคำสั่งและไฟล์อ้างอิงไว้ได้<br>• ไม่ต้องฝึกโมเดลใหม่ซึ่งใช้ทรัพยากรมหาศาล"},
{sec:"AI types",t:"app",s:"ข้อสอบจริง 1.1.i",
 q:tag("1.1.i",D)+t("You are studying a series of data and want to estimate the average temperature of the earth in the year 2200. Which type of AI is best suited to this?","ต้องการประมาณอุณหภูมิเฉลี่ยของโลกในปี 2200 จากชุดข้อมูล AI ประเภทใดเหมาะที่สุด"),
 o:[t("Predictive AI","AI เชิงพยากรณ์"),t("Diffusion AI","AI แบบ Diffusion"),t("Discriminative AI","AI เชิงจำแนก"),t("Variational Autoencoder (VAE) AI","AI แบบ VAE")],a:0,
 e:"• ประมาณค่าในอนาคตจากข้อมูลอดีต = <b>Predictive AI</b><br>• Diffusion และ VAE = โมเดลสร้างเนื้อหา · Discriminative = จำแนกประเภท"},
atQ("\"Classifies an email as spam or not spam.\"","จำแนกอีเมลว่าเป็นสแปมหรือไม่",0,"• แยกแยะ/จัดประเภท = <b>Discriminative AI</b>"),
atQ("\"Writes a first draft of a project proposal.\"","เขียนร่างแรกของข้อเสนอโครงการ",1,"• สร้างของใหม่ = <b>Generative AI</b>"),
atQ("\"Estimates next month's electricity demand from past usage.\"","ประมาณความต้องการไฟฟ้าเดือนหน้าจากการใช้งานในอดีต",2,"• พยากรณ์อนาคต = <b>Predictive AI</b>"),
atQ("\"Examines survey results to find patterns and insights.\"","วิเคราะห์ผลแบบสำรวจเพื่อหารูปแบบและข้อค้นพบ",3,"• วิเคราะห์ข้อมูลที่มีอยู่หา insight = <b>Analytical AI</b>")
];
window.XK_BANK.push(...real);
const L=CH.lessons,tq=r=>({q:r.q,o:r.o,a:r.a,e:r.e.replace(/<br>/g," ")});
L[0].q.push(tq(real[3]));L[3].q.push(tq(real[1]));L[4].q.push(tq(real[2]));
RQ.labTop(host=>{
  RQ.card(host,{code:"1.1.i",dom:D,title:"จับคู่ประเภท AI กับคำอธิบาย",
    lead:"Move each type of AI to its description.",leadTh:"เลือกประเภท AI ให้ตรงกับคำอธิบาย",
    items:[{t:"Classifies an email as spam or not spam.",th:"จำแนกอีเมลสแปม",k:"d"},
      {t:"Writes a first draft of a project proposal.",th:"เขียนร่างข้อเสนอโครงการ",k:"g"},
      {t:"Estimates next month's electricity demand from past usage.",th:"ประมาณความต้องการไฟฟ้าเดือนหน้า",k:"p"},
      {t:"Examines survey results to find patterns and insights.",th:"วิเคราะห์ผลแบบสำรวจ",k:"a"}],
    cats:[{k:"d",l:"Discriminative"},{k:"g",l:"Generative"},{k:"p",l:"Predictive"},{k:"a",l:"Analytical"}]});
});
})();
