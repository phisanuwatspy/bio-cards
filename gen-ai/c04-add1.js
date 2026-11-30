/* บท 04 · ข้อสอบจริง Domain 4 · Ethics, Law, and Societal Impact (+ 3.5 hallucination) */
(function(){
const {t,tag}=RQ;RQ.dropReplaced();
const D="Domain 4";
const ST=[t("Data collection","การเก็บข้อมูล"),t("Data labeling","การติดป้ายข้อมูล"),t("Model training","การฝึกโมเดล"),t("Deployment","การนำไปใช้งาน")];
const mlQ=(en,th,a,why)=>({sec:"ML lifecycle",t:"app",s:"ข้อสอบจริง 4.1.i",fixed:true,
  q:tag("4.1.i",D)+t("CompanyPro develops autonomous vehicles that use generative AI to navigate. In which stage does this bias occur? "+en,"ข้อสอบจริงเป็นแบบลากเรียงขั้น 1–4 · "+th),o:ST,a,e:why});
const real=[
{sec:"Fact-checking",t:"app",s:"ข้อสอบจริง 3.5",
 q:tag("3.5","Domain 3")+t("An AI-generated report cites a study with an author and year, but you cannot find the study anywhere. What should you do?","รายงานที่ AI สร้างอ้างงานวิจัยพร้อมชื่อผู้เขียนและปี แต่หาไม่พบที่ใดเลย ควรทำอย่างไร"),
 o:[t("Treat it as a possible hallucination and remove or replace it with a verified source.","ถือว่าอาจเป็น hallucination แล้วลบออกหรือแทนด้วยแหล่งที่ตรวจสอบแล้ว"),
    t("Keep the citation because the AI included specific details.","เก็บไว้เพราะ AI ให้รายละเอียดเจาะจง"),
    t("Change the year so it looks more recent.","เปลี่ยนปีให้ดูใหม่ขึ้น"),
    t("Ask the AI whether it is sure, and keep it if it says yes.","ถาม AI ว่าแน่ใจไหม ถ้าตอบว่าแน่ใจก็เก็บไว้")],a:0,
 e:"• AI สร้างอ้างอิงที่ดูสมจริงแต่ไม่มีอยู่จริงได้ (<b>hallucination</b>)<br>• คำยืนยันของ AI ไม่ใช่หลักฐาน ต้องตรวจกับแหล่งจริง"},
mlQ("\"Cameras and sensors record video and sound only in the daytime.\"","กล้องและเซนเซอร์บันทึกเฉพาะตอนกลางวัน",0,"• เก็บข้อมูลไม่ครบตั้งแต่ต้น = <b>Data collection</b> (ขั้น 1)"),
mlQ("\"Only stop sign and traffic light images are tokenized.\"","แปลงเป็น token เฉพาะภาพป้ายหยุดและไฟจราจร",1,"• ติดป้าย/token เฉพาะบางวัตถุ = <b>Data labeling</b> (ขั้น 2)"),
mlQ("\"The data includes pedestrians weighted at different values based on height.\"","ให้น้ำหนักคนเดินถนนต่างกันตามส่วนสูง",2,"• ให้น้ำหนักระหว่างเรียนรู้ = <b>Model training</b> (ขั้น 3)"),
mlQ("\"The vehicles are only tested in your city but sold everywhere.\"","ทดสอบเฉพาะในเมืองของคุณ แต่ขายทุกที่",3,"• ใช้เกินขอบเขตที่ทดสอบ = <b>Deployment</b> (ขั้น 4)"),
{sec:"Accountability",t:"rec",s:"ข้อสอบจริง 4.4.i–ii",
 q:tag("4.4.i–ii",D)+t("Which two statements identify the risks associated with Generative AI and its use? Choose two.","ข้อความใดสองข้อระบุความเสี่ยงของ Generative AI และการใช้งานได้ถูกต้อง · เลือก 2 ข้อ"),
 o:[t("Generative AI works well without human oversight to ensure that content it generates is correct.","ทำงานได้ดีโดยไม่ต้องมีมนุษย์กำกับดูแล"),
    t("You are responsible for the content that you create with Generative AI.","คุณต้องรับผิดชอบเนื้อหาที่สร้างด้วย Generative AI"),
    t("Generative AI can easily identify and block harmful content even without human intervention.","ระบุและกันเนื้อหาอันตรายได้ง่ายแม้ไม่มีมนุษย์"),
    t("Creating harmful content with generative AI could lead to civil or criminal actions against you.","สร้างเนื้อหาอันตรายอาจถูกดำเนินคดีแพ่งหรืออาญา")],a:[1,3],fixed:true,
 e:"• ตาม 4.4: <b>ผู้ใช้รับผิดชอบสิ่งที่สร้าง</b> และเนื้อหาอันตราย<b>อาจนำไปสู่คดีแพ่งหรืออาญา</b><br>• AI ต้องมีมนุษย์กำกับดูแลเสมอ"},
{sec:"Accountability",t:"app",s:"ข้อสอบจริง 4.4.i–ii",
 q:tag("4.4.i–ii",D)+t("An employee publishes an AI-generated summary with incorrect figures, and the agency receives complaints. Who is responsible for the error?","พนักงานเผยแพร่สรุปที่ AI สร้างซึ่งมีตัวเลขผิด และได้รับข้อร้องเรียน ใครรับผิดชอบ"),
 o:[t("The person who published it, because human oversight is required.","ผู้เผยแพร่ เพราะต้องมีมนุษย์ตรวจสอบก่อนเสมอ"),
    t("No one, because AI errors are expected.","ไม่มีใคร เพราะ AI ผิดพลาดเป็นเรื่องปกติ"),
    t("The company that trained the model.","บริษัทที่ฝึกโมเดล"),
    t("The AI tool.","เครื่องมือ AI")],a:0,
 e:"• ต้องมี<b>มนุษย์กำกับดูแล</b>ไม่ให้ข้อมูลผิดแพร่จนเสียหายทางการเงินหรือกฎหมาย<br>• <b>ผู้ใช้รับผิดชอบสิ่งที่ตนสร้างและเผยแพร่</b>"},
{sec:"Society & jobs",t:"ana",s:"ข้อสอบจริง 4.5.i–ii",
 q:tag("4.5.i–ii",D)+t("Your class lists scenarios of AI's impact on society. Which scenarios are POSITIVE? Select all that apply.","ชั้นเรียนรวบรวมสถานการณ์ผลของ AI ข้อใดเป็นผลเชิงบวก · เลือกทุกข้อที่ใช่ (ข้อสอบจริงเป็นแบบ Positive/Negative)"),
 o:[t("Sara and her best friend Jane got into a disagreement at school. Sara went home and used AI to learn more about Jane's point of view.","ใช้ AI ทำความเข้าใจมุมมองของเพื่อน"),
    t("In a political race, a candidate uses a deep fake of the opponent saying things the opponent did not say.","ผู้สมัครใช้ deepfake ให้คู่แข่งพูดสิ่งที่ไม่ได้พูด"),
    t("Sara uses a Generative AI tool to look at trending topics to generate a list of possible blog post ideas.","ใช้ AI ดูหัวข้อมาแรงเพื่อหาไอเดียบล็อก")],a:[0,2],fixed:true,
 e:"• ใช้ AI <b>ทำความเข้าใจผู้อื่น</b> และ<b>ระดมไอเดีย</b> = ผลบวก<br>• <b>deepfake</b> ชักจูงความเห็นสาธารณะ = ผลลบ"},
{sec:"Society & jobs",t:"rec",s:"ข้อสอบจริง 4.5.ii",
 q:tag("4.5.ii",D)+t("Which statement reflects the positive view of Generative AI's impact on jobs described in the exam objectives?","ข้อใดสะท้อนมุมมองเชิงบวกต่อผลของ Generative AI ต่อการจ้างงาน ตาม Exam Objectives"),
 o:[t("AI will create jobs, but they will be different jobs.","AI จะสร้างงาน แต่เป็นงานรูปแบบใหม่"),
    t("AI will replace all human workers.","AI จะแทนที่แรงงานมนุษย์ทั้งหมด"),
    t("AI removes the need for human contact at work.","ไม่ต้องมีการติดต่อระหว่างคนในที่ทำงาน"),
    t("AI will have no effect on any job.","AI ไม่มีผลต่องานใดเลย")],a:0,
 e:"• 4.5.ii: AI <b>สร้างงานใหม่ที่แตกต่างไปจากเดิม</b><br>• กลัวแย่งงาน = ผลลบ · AI <b>ไม่ได้แทนที่การติดต่อระหว่างคน</b>"}
];
window.XK_BANK.push(...real);
const L=CH.lessons,tq=r=>({q:r.q,o:r.o,a:r.a,e:r.e.replace(/<br>/g," ")});
L[1].q.push(tq(real[0]));L[4].q.push(tq(real[6]));L[6].q.push(tq(real[8]));
RQ.labTop(host=>{
  RQ.card(host,{code:"4.5.i–ii",dom:D,title:"Positive หรือ Negative",
    lead:"Your class creates a list of scenarios. For each scenario, select Positive or Negative.",leadTh:"เลือกว่าแต่ละสถานการณ์เป็นผลเชิงบวกหรือเชิงลบ",
    items:[{t:"Sara used AI to learn more about her friend Jane's point of view after a disagreement.",th:"ใช้ AI ทำความเข้าใจมุมมองของเพื่อน",k:"p",e:"ทำความเข้าใจผู้อื่น"},
      {t:"A candidate uses a deep fake of the opponent saying things the opponent did not say.",th:"deepfake คู่แข่งทางการเมือง",k:"n",e:"ชักจูงความเห็นสาธารณะ"},
      {t:"Sara uses a Generative AI tool to look at trending topics to generate blog post ideas.",th:"หาไอเดียเขียนบล็อก",k:"p",e:"ระดมไอเดีย"}],
    cats:[{k:"p",l:"Positive"},{k:"n",l:"Negative"}]});
  RQ.card(host,{code:"4.1.i",dom:D,title:"Bias นี้อยู่ขั้นไหน (เรียงขั้น 1 → 4)",
    lead:"CompanyPro develops autonomous vehicles. Identify the stage where each bias occurs.",leadTh:"รถยนต์ไร้คนขับของ CompanyPro ระบุขั้นตอนที่เกิดอคติ",
    items:[{t:"Cameras and sensors record video and sound only in the daytime.",th:"บันทึกเฉพาะกลางวัน",k:"c"},
      {t:"Only stop sign and traffic light images are tokenized.",th:"token เฉพาะป้ายหยุดและไฟจราจร",k:"l"},
      {t:"The data includes pedestrians weighted at different values based on height.",th:"น้ำหนักตามส่วนสูงคนเดินถนน",k:"t"},
      {t:"The vehicles are only tested in your city but sold everywhere.",th:"ทดสอบเมืองเดียว ขายทุกที่",k:"d"}],
    cats:[{k:"c",l:"1 Collection"},{k:"l",l:"2 Labeling"},{k:"t",l:"3 Training"},{k:"d",l:"4 Deployment"}]});
});
})();
