/* บท 02 · ข้อสอบจริงชุด 2 (เฉลยข้อ 24, 28, 35, 38) */
(function(){
const {t,tag}=RQ;const D="Domain 2";
/* the cheat sheet said to avoid "with animation technology to make a monkey reading a script" — the real key marks it Yes */
window.XK_BANK=window.XK_BANK.filter(q=>!/technical terms but never says/.test(q.o.join(" ")));
const FIG='<img src="fig-pop.png" alt="Population of Spain and South Africa (2000–2005) · กราฟแท่ง มีเฉพาะปี 2000 2002 2004">';
const pre=(h,x)=>'<pre class="xpre"><b>'+h+'</b>'+x+'</pre>';
const IM=[t("Exploring artistic ideas","สำรวจไอเดียทางศิลปะ"),t("Transforming an image","แปลงภาพ"),t("Describing image content","อธิบายเนื้อหาในภาพ")];
const imQ=(en,th,a,why)=>({sec:"Image prompts",t:"rec",s:"ข้อสอบจริง 2.3.ii–iv",fixed:true,
  q:tag("2.3.ii–iv",D)+t("Which image task matches this prompt? "+en,"ข้อสอบจริงเป็นแบบลากจับคู่ · "+th),o:IM,a,e:why});
const MK=[t("Produce a 45-second video where a monkey in space explains a complex space concept from the given script.","ลิงในอวกาศอธิบายแนวคิดจากบทที่ให้มา"),
  t("Produce a 45-second video with animation technology to make a monkey reading a script in space.","ใช้เทคโนโลยีแอนิเมชันให้ลิงอ่านบทในอวกาศ"),
  t("Produce a 45-second video using advanced text-to-speech software to read a script about space with monkeys as astronauts.","ใช้ text-to-speech อ่านบทเรื่องอวกาศที่มีลิงเป็นนักบินอวกาศ")];
const real=[
{sec:"Summaries & charts",t:"ana",s:"ข้อสอบจริง 3.2.i",fig:pre("Prompt","Draw a graph that shows the population of Spain and South Africa each year between 2000 and 2005.")+FIG,
 q:tag("3.2.i","Domain 3")+t("The tool generates the graph shown. You want the graph to show a continuous change in population for both countries. Which additional prompt should you specify?","ต้องการให้กราฟแสดงการเปลี่ยนแปลงของประชากรทั้งสองประเทศอย่างต่อเนื่อง ควรระบุ prompt ใดเพิ่ม"),
 o:[t("Regenerate the existing data representation using the format in the attached line graph.","สร้างข้อมูลเดิมใหม่ตามรูปแบบกราฟเส้นที่แนบมา"),
    t("Regenerate the existing data representation using the format of a pie chart.","สร้างใหม่เป็นแผนภูมิวงกลม"),
    t("Using this new projection data for the population of Spain and South Africa, regenerate the graph.","ใช้ข้อมูลประมาณการชุดใหม่ สร้างกราฟใหม่"),
    t("Based on the trends in the data, predict how this bar graph would change in future years.","ทำนายว่ากราฟแท่งจะเปลี่ยนอย่างไรในอนาคต")],a:0,
 e:"• การเปลี่ยนแปลงต่อเนื่องแสดงด้วย<b>กราฟเส้น</b> และ<b>แนบตัวอย่างรูปแบบ</b>ช่วยให้ AI ทำตามได้ตรง (3.2)<br>• แผนภูมิวงกลมไม่แสดงเวลา"},
{sec:"Summaries & charts",t:"app",s:"ข้อสอบจริง 2.1.ii",
 q:tag("2.1.ii",D)+t("You just attended a meeting with your team and must create a summary capturing each key point, with all critical information included. Which two prompts should you use? Choose two.","ต้องทำสรุปประชุมที่ครอบคลุมทุกประเด็นสำคัญ ควรใช้ prompt ใดสองข้อ · เลือก 2 ข้อ"),
 o:[t("Extract only essential information and decisions from this meeting.","ดึงเฉพาะข้อมูลสำคัญและมติ"),
    t("List all action items and follow-up tasks from my last meeting.","ระบุงานที่ต้องทำและงานติดตามทั้งหมด"),
    t("Provide a brief review of the purpose of the meeting.","ทบทวนวัตถุประสงค์ของการประชุมสั้น ๆ"),
    t("Format this meeting transcript.","จัดรูปแบบบันทึกถ้อยคำการประชุม")],a:[0,1],fixed:true,
 e:"• สรุปที่ครบต้องมี<b>ข้อมูลสำคัญกับมติ</b> และ<b>งานที่ต้องติดตาม</b><br>• ทบทวนวัตถุประสงค์ไม่ครอบคลุมเนื้อหา · จัดรูปแบบไม่ได้สรุป"},
imQ("\"Show this temple scene as a watercolor, a woodcut, and a neon poster so I can compare.\"","แสดงภาพวัดเป็นสีน้ำ ภาพพิมพ์แกะไม้ และโปสเตอร์นีออนเพื่อเปรียบเทียบ",0,"• ลองหลายสไตล์ = <b>Exploring artistic ideas</b>"),
imQ("\"Remove the background from this product photo and replace it with plain white.\"","ลบพื้นหลังภาพสินค้าแล้วเปลี่ยนเป็นสีขาวล้วน",1,"• แก้ไขภาพที่มีอยู่ = <b>Transforming an image</b>"),
imQ("\"Write alt text for this chart so screen reader users understand it.\"","เขียน alt text ของกราฟให้ผู้ใช้โปรแกรมอ่านหน้าจอเข้าใจ",2,"• ให้ AI อ่านภาพแล้วบรรยาย = <b>Describing image content</b>"),
{sec:"Video prompts",t:"app",s:"ข้อสอบจริง 2.4.v",
 q:tag("2.4.v",D)+t("You need to create a video of an animated monkey avatar performing a provided script. Which prompts would help achieve your goal? Select all that apply.","ต้องการวิดีโอ avatar ลิงแอนิเมชันแสดงตามบทที่ให้มา prompt ใดช่วยได้ · เลือกทุกข้อที่ใช่ (ข้อสอบจริงเป็นแบบ Yes/No)"),
 o:MK,a:[0,1],fixed:true,
 e:"• เป้าหมายคือ<b>ลิงแอนิเมชันแสดงตามบทที่ให้มา</b> → สองข้อแรกมีทั้งตัวลิงและบท = Yes<br>• ข้อ 3 เป็นแค่<b>เสียงอ่าน</b> ไม่มี avatar และเป็น<b>บทเรื่องลิง</b> ไม่ใช่บทที่ให้มา = No"}
];
window.XK_BANK.push(...real);
/* fix the video lesson to match the real key */
const L=CH.lessons,tq=r=>({q:(r.fig||"")+r.q,o:r.o,a:r.a,e:r.e.replace(/<br>/g," ")});
const V=L[4];
V.pts=["เป้าหมาย: <b>ลิงแอนิเมชัน (avatar) แสดงตามบทที่ให้มา</b> → prompt ต้องมี <b>ตัวลิง</b> + <b>บทที่ให้มา</b> (ระบุเวลา เช่น 45 วินาที ก็ดี)",
 "✓ “a monkey in space <b>explains a complex space concept from the given script</b>” = ใช้ได้",
 "✓ “<b>with animation technology</b> to make a monkey reading a script in space” = <b>ใช้ได้</b> (ข้อสอบจริงเฉลย Yes เพราะมีทั้งลิงและบท)",
 "✗ “<b>advanced text-to-speech software</b> to read a script about space with monkeys as astronauts” = ได้แค่เสียงอ่าน ไม่มี avatar และเป็นบท<b>เรื่องลิง</b> ไม่ใช่บทที่ให้มา",
 "⚠ cheat sheet เดิมบอกให้เลี่ยงข้อ “animation technology …” แต่<b>เฉลยจริงเป็น Yes</b> ให้จำตามเฉลยจริง"];
V.an={t:"เปรียบเทียบ",b:"สั่งทำวิดีโอ = <b>สั่งนักแสดง</b>: ต้องมี<b>ตัวนักแสดง (ลิง)</b> และ<b>บทที่ให้มา</b> ถ้าได้แค่เสียงพากย์ ก็ไม่มีใครขึ้นเวที"};
V.q=[{q:tag("2.4.v",D)+t("Which prompt would NOT help create an animated monkey avatar performing the provided script?","prompt ใดไม่ช่วยให้ได้ลิงแอนิเมชันแสดงตามบทที่ให้มา"),o:[MK[2],MK[0],MK[1]],a:0,e:"เสียงอ่านอย่างเดียว ไม่มี avatar และไม่ใช่บทที่ให้มา · อีกสองข้อมีทั้งลิงและบท"}];
L[2].q.push(tq(real[0]));
RQ.labTop(host=>{
  RQ.card(host,{code:"2.4.v",dom:D,title:"Prompt ไหนได้ลิงแอนิเมชันแสดงตามบท",
    lead:"You need to create a video of an animated monkey avatar performing a provided script. Select Yes if the prompt would help achieve your goal.",leadTh:"เลือก Yes ถ้า prompt ช่วยให้ได้ลิงแอนิเมชันที่แสดงตามบทที่ให้มา",
    items:[{t:"Produce a 45-second video where a monkey in space explains a complex space concept from the given script.",th:"ลิงอธิบายจากบทที่ให้มา",k:"y",e:"มีลิง + บทที่ให้มา"},
      {t:"Produce a 45-second video with animation technology to make a monkey reading a script in space.",th:"แอนิเมชันให้ลิงอ่านบท",k:"y",e:"มีลิง + บท = Yes (ข้อนี้ cheat sheet เดิมเขียนผิด)"},
      {t:"Produce a 45-second video using advanced text-to-speech software to read a script about space with monkeys as astronauts.",th:"text-to-speech อ่านบทเรื่องลิง",k:"n",e:"เสียงอย่างเดียว ไม่มี avatar · ไม่ใช่บทที่ให้มา"}],
    cats:[{k:"y",l:"Yes"},{k:"n",l:"No"}]});
  RQ.card(host,{code:"2.3.ii–iv",dom:D,title:"จับคู่งานภาพกับ prompt",
    lead:"Move each image task to the matching prompt.",leadTh:"เลือกงานภาพให้ตรงกับ prompt",
    items:[{t:"\"Show this temple scene as a watercolor, a woodcut, and a neon poster so I can compare.\"",th:"สีน้ำ · แกะไม้ · นีออน",k:"ex"},
      {t:"\"Remove the background from this product photo and replace it with plain white.\"",th:"ลบพื้นหลังเป็นสีขาว",k:"tf"},
      {t:"\"Write alt text for this chart so screen reader users understand it.\"",th:"เขียน alt text",k:"ds"}],
    cats:[{k:"ex",l:"Exploring"},{k:"tf",l:"Transforming"},{k:"ds",l:"Describing"}]});
});
})();
