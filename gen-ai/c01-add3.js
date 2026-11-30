/* บท 01 · ข้อสอบจริงชุด 3 (เฉลยข้อ 43 · 1.5.i จับคู่เครื่องมือ) */
(function(){
const {t,tag}=RQ;const D="Domain 1";
const TL=["Adobe Express","ChatGPT","Canva","Azure AI Studio"];
const tlQ=(en,th,a,why)=>({sec:"Models & tools",t:"rec",s:"ข้อสอบจริง 1.5.i (จับคู่)",fixed:true,
  q:tag("1.5.i",D)+t("Which AI tool performs this task? "+en,"ข้อสอบจริงเป็นแบบลากจับคู่ · "+th),o:TL,a,e:why});
const real=[
tlQ("\"Allows you to generate images and stylized fonts and incorporate them into social media posts that can be pre-scheduled for publication.\"","สร้างภาพและตัวอักษรแบบมีสไตล์ ใส่ในโพสต์โซเชียลที่ตั้งเวลาเผยแพร่ล่วงหน้าได้",0,"• ภาพ · ฟอนต์ (Firefly) · ตั้งเวลาโพสต์ = <b>Adobe Express</b>"),
tlQ("\"Capable of engaging in dialogue, answering questions and providing information.\"","สนทนา ตอบคำถาม และให้ข้อมูลได้",1,"• สนทนาโต้ตอบ = <b>ChatGPT</b>"),
tlQ("\"Used for creating designs, presentations and marketing materials.\"","ใช้สร้างงานออกแบบ งานนำเสนอ และสื่อการตลาด",2,"• ออกแบบ · สไลด์ · สื่อการตลาด = <b>Canva</b>"),
tlQ("\"Allows you to interconnect a series of AIs to perform a business task.\"","เชื่อม AI หลายตัวเข้าด้วยกันเพื่อทำงานทางธุรกิจ",3,"• เชื่อมโมเดลและบริการ AI หลายตัวเป็นระบบเดียว = <b>Azure AI Studio</b>")
];
window.XK_BANK.push(...real);
RQ.labTop(host=>{
  RQ.card(host,{code:"1.5.i",dom:D,title:"จับคู่เครื่องมือ AI กับงาน",
    lead:"Match the correct AI tool with the specific task that it performs.",leadTh:"เลือกเครื่องมือให้ตรงกับงาน",
    items:[{t:"Allows you to generate images and stylized fonts and incorporate them into social media posts that can be pre-scheduled for publication.",th:"ภาพ · ฟอนต์ · ตั้งเวลาโพสต์",k:"ax"},
      {t:"Capable of engaging in dialogue, answering questions and providing information.",th:"สนทนา ตอบคำถาม",k:"cg"},
      {t:"Used for creating designs, presentations and marketing materials.",th:"ออกแบบ · นำเสนอ · การตลาด",k:"cv"},
      {t:"Allows you to interconnect a series of AIs to perform a business task.",th:"เชื่อม AI หลายตัว",k:"az"}],
    cats:[{k:"ax",l:"Adobe Express"},{k:"cg",l:"ChatGPT"},{k:"cv",l:"Canva"},{k:"az",l:"Azure AI Studio"}]});
});
})();
