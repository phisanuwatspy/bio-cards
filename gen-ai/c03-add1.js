/* บท 03 · ข้อสอบจริง Domain 3 · Prompt Refinement */
(function(){
const {t,tag}=RQ;RQ.dropReplaced();
const D="Domain 3";
const pre=(h,txt)=>'<pre class="xpre"><b>'+h+'</b>'+txt+'</pre>';
const IN=[t("Examples (few-shot)","ตัวอย่าง (few-shot)"),t("Glossary","อภิธานศัพท์"),t("Template","เทมเพลต"),t("Documents for research","เอกสารประกอบการค้นคว้า")];
const inQ=(en,th,a,why)=>({sec:"Additional inputs",t:"rec",s:"ข้อสอบจริง 3.2.i–v",fixed:true,
  q:tag("3.2.i–v",D)+t("Which additional input addresses this situation? "+en,"ข้อสอบจริงเป็นแบบลากจับคู่ · "+th),o:IN,a,e:why});
const real=[
{sec:"Prompt elements",t:"ana",s:"ข้อสอบจริง 3.1.i",fig:pre("Prompt","Write about AI."),
 q:tag("3.1.i",D)+t("A user enters the prompt above and receives a long, generic essay. How should the prompt be improved?","ใส่ prompt “เขียนเรื่อง AI” แล้วได้บทความยาวและกว้างเกินไป ควรปรับ prompt อย่างไร"),
 o:[t("Add the purpose, audience, length, and the specific aspect of AI to cover.","เพิ่มวัตถุประสงค์ กลุ่มผู้อ่าน ความยาว และประเด็นของ AI ที่ต้องการ"),
    t("Use all capital letters to show urgency.","พิมพ์ตัวใหญ่ทั้งหมดเพื่อแสดงความเร่งด่วน"),
    t("Repeat the same prompt until the output changes.","ส่ง prompt เดิมซ้ำจนกว่าผลจะเปลี่ยน"),
    t("Shorten it to a single word.","ย่อให้เหลือคำเดียว")],a:0,
 e:"• Prompt ต้อง<b>เฉพาะเจาะจงพอดี</b>: purpose · audience · length · ประเด็นที่เน้น"},
{sec:"Prompt elements",t:"app",s:"ข้อสอบจริง 3.1.iv",fig:pre("Prompt","Create a weekly workout schedule."),
 q:tag("3.1.iv",D)+t("Brianna uses the prompt above. The tool produces a schedule with exercises she is physically unable to do and during times she will be at work. How can Brianna improve the prompt to get the desired result?","ได้ตารางที่มีท่าที่ทำไม่ได้และอยู่ในเวลาทำงาน เธอควรปรับ prompt อย่างไร"),
 o:[t("Brianna should provide her schedule and physical limitations.","ให้ข้อมูลตารางเวลาและข้อจำกัดทางร่างกายของเธอ"),
    t("Brianna should try to use the schedule provided when she can.","ลองใช้ตารางที่ได้เท่าที่ทำได้"),
    t("Brianna should prompt AI to create another fitness schedule.","สั่ง AI ให้สร้างตารางใหม่"),
    t("Brianna should ask Generative AI for exercise and diet suggestions.","ขอคำแนะนำออกกำลังกายและอาหาร")],a:0,
 e:"• AI <b>ไม่รู้บริบท</b>ของผู้ใช้ ต้องให้<b>เวลาว่าง + ข้อจำกัดทางร่างกาย</b> (3.1.iv Context)<br>• สั่งใหม่โดยไม่เพิ่มข้อมูล ได้ผลเหมือนเดิม"},
{sec:"Techniques",t:"ana",s:"ข้อสอบจริง 3.3.i",
 fig:pre("Prompt","Q: Using Color Theory, what do the blends of equal parts true red and true blue generate?\nA: Color theory … show that equal parts of True Red and True Blue would generate a Purple color.\nQ: What does a blend of 2 parts red and 1 part blue equal?\nA: ...")+pre("Generative response","A: … blending 2 parts red and 1 part blue would result in a color that is more red-dominant … a red-violet or magenta color …"),
 q:tag("3.3.i",D)+t("Which type of prompt did you use?","คุณใช้ prompt ประเภทใด"),
 o:["Few-Shot","Chain-of-Thought","Self-Consistency","Zero-Shot"],a:0,
 e:"• มี<b>คู่ถาม–คำตอบตัวอย่าง</b> 1 คู่ก่อนคำถามจริง = <b>Few-shot</b><br>• Zero-shot ไม่มีตัวอย่าง · CoT ให้คิดทีละขั้น · Self-consistency ถามหลายรอบแล้วเลือกคำตอบที่ตรงกันมากสุด"},
inQ("\"You paste two product descriptions you like so new ones match their style.\"","วางคำอธิบายสินค้าที่ชอบ 2 ชิ้นให้ AI เขียนชิ้นใหม่แบบเดียวกัน",0,"• ให้ตัวอย่างไว้ทำตาม = <b>Examples (few-shot)</b>"),
inQ("\"You supply approved Thai terms for technical words before translation.\"","ให้รายการคำศัพท์ไทยที่รับรองแล้วก่อนแปล",1,"• คำศัพท์กำหนดไว้สำหรับแปล = <b>Glossary</b>"),
inQ("\"You provide a fixed report structure with headings to fill in.\"","ให้โครงรายงานที่มีหัวข้อกำหนดไว้แล้วให้ AI เติม",2,"• โครงสำเร็จรูปให้เติม = <b>Template</b>"),
inQ("\"You upload the annual report so answers are based on it.\"","อัปโหลดรายงานประจำปีให้ AI ตอบจากเอกสารนั้น",3,"• เอกสารอ้างอิงให้ตอบตาม = <b>Documents for research</b>")
];
window.XK_BANK.push(...real);
const L=CH.lessons,tq=r=>({q:(r.fig||"")+r.q,o:r.o,a:r.a,e:r.e.replace(/<br>/g," ")});
L[0].q.push(tq(real[0]),tq(real[1]));L[1].q.push(tq(real[2]));
RQ.labTop(host=>{
  RQ.card(host,{code:"3.2.i–v",dom:D,title:"จับคู่ input เพิ่มเติมกับสถานการณ์",
    lead:"Move each additional input to the situation it addresses.",leadTh:"เลือก input ที่ตรงกับแต่ละสถานการณ์ (ข้อสอบจริงให้คะแนนบางส่วนตามจำนวนที่ถูก)",
    items:[{t:"You paste two product descriptions you like so new ones match their style.",th:"วางตัวอย่างให้ทำตามสไตล์",k:"ex"},
      {t:"You supply approved Thai terms for technical words before translation.",th:"ให้คำศัพท์ที่รับรองก่อนแปล",k:"gl"},
      {t:"You provide a fixed report structure with headings to fill in.",th:"ให้โครงรายงานให้เติม",k:"tp"},
      {t:"You upload the annual report so answers are based on it.",th:"อัปโหลดเอกสารให้ตอบตาม",k:"dc"}],
    cats:[{k:"ex",l:"Examples (few-shot)"},{k:"gl",l:"Glossary"},{k:"tp",l:"Template"},{k:"dc",l:"Documents"}]});
});
})();
