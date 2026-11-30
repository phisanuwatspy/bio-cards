/* บท 03 · ข้อสอบจริงชุด 2 (เฉลยข้อ 22, 32, 33, 40) */
(function(){
const {t,tag}=RQ;const D="Domain 3";
const pre=(h,x)=>'<pre class="xpre"><b>'+h+'</b>'+x+'</pre>';
const TQ=[t("Zero-shot","ไม่มีตัวอย่าง"),t("Few-shot","มีตัวอย่าง"),t("Chain-of-thought","คิดทีละขั้น"),t("Prompt chaining","ต่องานเป็นทอด")];
const tqQ=(en,th,a,why)=>({sec:"Techniques",t:"rec",s:"ข้อสอบจริง 3.3.i (จับคู่)",fixed:true,
  q:tag("3.3.i",D)+t("Which prompting technique matches this description? "+en,"ข้อสอบจริงเป็นแบบลากจับคู่ · "+th),o:TQ,a,e:why});
const DD=["self-consistency","generate knowledge","chain-of-thought","few-shot"];
const real=[
{sec:"Audience",t:"ana",s:"ข้อสอบจริง 2.2.vi",fig:pre("Prompt","explanation of photosynthesis"),
 q:tag("2.2.vi","Domain 2")+t("You would like to create an explanation of photosynthesis for a primary school classroom. The results are too complex for a young audience. How can you refine your result so that it is appropriate for a primary school-aged audience?","ผลลัพธ์ซับซ้อนเกินไปสำหรับเด็กวัยประถม ควรปรับอย่างไร"),
 o:[t("Avoid complex language and give concrete examples.","หลีกเลี่ยงภาษาที่ซับซ้อนและยกตัวอย่างที่เป็นรูปธรรม"),t("Make it simpler.","ทำให้ง่ายขึ้น"),t("Give a shorter explanation.","อธิบายให้สั้นลง"),t("Rewrite for a target audience of young children.","เขียนใหม่สำหรับเด็กเล็ก")],a:0,
 e:"• prompt ที่ได้ผล<b>ระบุวิธีปรับให้ชัด</b>: เลี่ยงภาษาซับซ้อน + ยกตัวอย่างรูปธรรม<br>• “ง่ายขึ้น” และ “สั้นลง” <b>กว้างเกินไป</b> · “เด็กเล็ก” <b>ไม่ตรงกับกลุ่มเด็กวัยประถม</b>"},
{sec:"Audience",t:"app",s:"ข้อสอบจริง 2.2.vi",
 q:tag("2.2.vi","Domain 2")+t("You are explaining technical security principles to a non-technical audience and want generative AI to transform a recent security vulnerability scan report into a presentation appropriate for that audience. Which prompt should you use?","ต้องแปลงรายงานสแกนช่องโหว่เป็นงานนำเสนอสำหรับผู้ฟังที่ไม่มีพื้นฐานเทคนิค ควรใช้ prompt ใด"),
 o:[t("Rewrite the report in simpler language and include visual aids and examples.","เขียนใหม่ด้วยภาษาง่าย พร้อมภาพประกอบและตัวอย่าง"),t("Provide a detailed critical analysis of the security scan report.","วิเคราะห์อย่างละเอียดเชิงวิพากษ์"),t("Expand the technical details of the security scan report.","ขยายรายละเอียดเชิงเทคนิค"),t("Summarize the key points of the report.","สรุปประเด็นสำคัญ")],a:0,
 e:"• ผู้ฟังไม่มีพื้นฐาน → <b>ภาษาง่าย + ภาพ + ตัวอย่าง</b><br>• สรุปอย่างเดียวยังคงศัพท์เทคนิคไว้"},
{sec:"Techniques",t:"rec",s:"ข้อสอบจริง 3.3.i (dropdown)",fixed:true,
 q:tag("3.3.i",D)+t("Asking the model the same reasoning question several times and choosing the most common answer is called ___.","ถามคำถามเชิงเหตุผลเดิมหลายครั้งแล้วเลือกคำตอบที่ได้บ่อยที่สุด เรียกว่า ___"),o:DD,a:0,
 e:"• <b>Self-consistency</b> สุ่มคำตอบหลายเส้นทางแล้วเลือกที่ตรงกันมากที่สุด"},
{sec:"Techniques",t:"rec",s:"ข้อสอบจริง 3.3.i (dropdown)",fixed:true,
 q:tag("3.3.i",D)+t("Asking the model to first list relevant facts about a topic, then use them to answer, is called ___.","ให้โมเดลระบุข้อเท็จจริงที่เกี่ยวข้องก่อน แล้วนำมาใช้ตอบ เรียกว่า ___"),o:DD,a:1,
 e:"• <b>Generate knowledge</b> ให้สร้างความรู้พื้นฐานก่อนแล้วจึงตอบ"},
tqQ("\"Asking for a task with no examples provided.\"","สั่งงานโดยไม่ให้ตัวอย่าง",0,"• ไม่มีตัวอย่าง = <b>Zero-shot</b>"),
tqQ("\"Including several example input-output pairs in the prompt.\"","ใส่ตัวอย่างคู่ input–output หลายคู่",1,"• มีตัวอย่าง = <b>Few-shot</b>"),
tqQ("\"Asking the model to reason through the problem step by step.\"","ให้โมเดลคิดแก้ปัญหาทีละขั้น",2,"• คิดเป็นขั้น = <b>Chain-of-thought</b>"),
tqQ("\"Using the output of one prompt as the input for the next.\"","นำผลลัพธ์ของ prompt หนึ่งเป็น input ของ prompt ถัดไป",3,"• ต่องานเป็นทอด ๆ = <b>Prompt chaining</b>")
];
window.XK_BANK.push(...real);
const L=CH.lessons,tq=r=>({q:(r.fig||"")+r.q,o:r.o,a:r.a,e:r.e.replace(/<br>/g," ")});
L[4].q.push(tq(real[0]),tq(real[1]));L[2].q.push(tq(real[2]),tq(real[3]));
RQ.labTop(host=>{
  RQ.card(host,{code:"3.3.i",dom:D,title:"จับคู่เทคนิค prompt กับคำอธิบาย",
    lead:"Move each prompting technique to its description.",leadTh:"เลือกเทคนิคให้ตรงกับคำอธิบาย",
    items:[{t:"Asking for a task with no examples provided.",th:"ไม่ให้ตัวอย่าง",k:"z"},
      {t:"Including several example input-output pairs in the prompt.",th:"ใส่ตัวอย่างหลายคู่",k:"f"},
      {t:"Asking the model to reason through the problem step by step.",th:"คิดทีละขั้น",k:"c"},
      {t:"Using the output of one prompt as the input for the next.",th:"output → input ถัดไป",k:"ch"},
      {t:"Asking the same reasoning question several times and choosing the most common answer.",th:"ถามหลายรอบ เลือกคำตอบที่ซ้ำมากสุด",k:"s"},
      {t:"Asking the model to first list relevant facts, then use them to answer.",th:"ลิสต์ facts ก่อนตอบ",k:"g"}],
    cats:[{k:"z",l:"Zero-shot"},{k:"f",l:"Few-shot"},{k:"c",l:"Chain-of-thought"},{k:"ch",l:"Prompt chaining"},{k:"s",l:"Self-consistency"},{k:"g",l:"Generate knowledge"}]});
});
})();
