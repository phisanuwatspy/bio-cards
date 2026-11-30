/* บท 02 · ข้อสอบจริง Domain 2 · Basic Prompt Engineering */
(function(){
const {t,tag}=RQ;RQ.dropReplaced();
const D="Domain 2";
const FIG='<img src="fig-profit.png" alt="Company Net Profit Trend Over a Year · scatter plot รายสัปดาห์ แบ่งสี Q1–Q4 พร้อมเส้นแนวโน้มลดลง">';
const TR=[t("Reformatting","จัดรูปแบบใหม่"),t("Editing and proofreading","แก้ไขและพิสูจน์อักษร"),t("Personalizing for comprehension","ปรับให้เข้าใจง่ายตามผู้อ่าน"),t("Translating","แปลภาษา")];
const trQ=(en,th,a,why)=>({sec:"Transformations",t:"rec",s:"ข้อสอบจริง 2.2.i–vi",fixed:true,
  q:tag("2.2.i–vi",D)+t("Which content transformation matches this prompt? "+en,"ข้อสอบจริงเป็นแบบลากจับคู่ · "+th),o:TR,a,e:why});
const real=[
{sec:"Right output",t:"app",s:"ข้อสอบจริง 2.1.iii",
 q:tag("2.1.iii",D)+t("You want to learn how to create an app that runs on iOS and Android with three pages named Home, About and Contact. You will copy the AI-generated code into a development tool and deploy it. Which prompt(s) should you use? Select all that apply.","อยากสร้างแอป iOS และ Android มี 3 หน้า Home, About, Contact โดยให้ AI เขียนโค้ดแล้วนำไปวางในเครื่องมือพัฒนา ควรใช้ prompt ใด · เลือกทุกข้อที่ใช่ (ข้อสอบจริงเป็นแบบ Yes/No)"),
 o:[t("Write code for an app with three screens named Home, About, and Contact. The app should run on Android and iOS.","เขียนโค้ดแอป 3 หน้าจอ ให้ทำงานบน Android และ iOS"),
    t("Create an app with three screens: Home, About, and Contact.","สร้างแอปที่มี 3 หน้าจอ"),
    t("Show me how Android and iOS apps with three screens (Home, About, Contact) will look on my devices.","แสดงให้ดูว่าแอปจะหน้าตาอย่างไรบนอุปกรณ์")],a:[0],
 e:"• ต้องการ<b>โค้ด</b>ไปวาง → ต้องสั่ง <b>“Write code”</b> และระบุ<b>แพลตฟอร์ม</b><br>• “Create an app” ไม่ระบุแพลตฟอร์มและไม่ขอโค้ด · “Show me how … will look” ได้ภาพตัวอย่าง"},
{sec:"Transformations",t:"app",s:"ข้อสอบจริง 2.2.ii",
 q:tag("2.2.ii",D)+t("Nicole wrote an argumentative essay for her high school English class. She is satisfied with the content, but she is not sure if the writing mechanics are correct. She uploaded her essay to a Generative AI tool. Which prompt could she use to help edit her assignment?","Nicole พอใจเนื้อหาเรียงความแล้ว แต่ไม่แน่ใจหลักการเขียน ควรใช้ prompt ใดช่วยแก้งาน"),
 o:[t("Analyze the uploaded document. Provide recommendations for grammar, punctuation, spelling and capitalization.","เสนอแนะเรื่องไวยากรณ์ วรรคตอน การสะกด ตัวพิมพ์ใหญ่"),
    t("Create an essay with appropriate conventions in the style of a high school student.","เขียนเรียงความใหม่ในสไตล์นักเรียนมัธยม"),
    t("Analyze the uploaded document. Provide recommendations for content and alignment to the argumentative task.","เสนอแนะเรื่องเนื้อหาและความสอดคล้องกับโจทย์"),
    t("Create an argumentative essay that will earn a high score in English class.","เขียนเรียงความที่จะได้คะแนนสูง")],a:0,
 e:"• พอใจเนื้อหาแล้ว → <b>proofreading</b> (grammar · punctuation · spelling · capitalization)<br>• แนะนำเรื่องเนื้อหา = ไม่ตรงสิ่งที่เธอต้องการ · ให้ AI เขียนใหม่ ไม่ใช่การแก้งานของเธอ"},
{sec:"Right output",t:"app",s:"ข้อสอบจริง 2.2.iv",fig:FIG,
 q:tag("2.2.iv",D)+t("This scatter plot shows the net profits by week of your retail store. You need to convert the data into a report that you can read out during the end-of-year sales floor meeting. Which prompt(s) would write the needed report? Select all that apply.","ต้องแปลงข้อมูลในกราฟเป็นรายงานไว้อ่านในการประชุมปลายปี prompt ใดจะเขียนรายงานที่ต้องการ · เลือกทุกข้อที่ใช่ (ข้อสอบจริงเป็นแบบ Yes/No)"),
 o:[t("Reformat the weekly net profit data into a quarterly report summarizing the total and average net profit for each quarter.","จัดเป็นรายงานรายไตรมาส สรุปกำไรรวมและกำไรเฉลี่ย"),
    t("Translate the scatter plot data into a visual representation of the company's annual revenue.","แปลงเป็นภาพแสดงรายได้ประจำปี"),
    t("Design a promotional flyer highlighting the company's best-performing weeks based on net profit data.","ออกแบบใบปลิวโปรโมตสัปดาห์ที่ดีที่สุด"),
    t("Develop an audio narration that explains the key trends and patterns observed in the net profit data over the year.","ทำคำบรรยายเสียงอธิบายแนวโน้ม")],a:[0],
 e:"• ต้องการ<b>รายงานข้อความ</b>ที่คุณ<b>อ่านออกเสียงเอง</b> → มีข้อเดียวคือรายงานรายไตรมาส (ตรงกับกราฟที่แบ่ง Q1–Q4)<br>• ภาพ (และเป็น<b>รายได้</b> ไม่ใช่กำไร) · ใบปลิว · <b>ไฟล์เสียง</b> = เปลี่ยนสื่อเป็นประเภทอื่น ไม่ใช่รายงานที่คุณจะอ่าน"},
trQ("\"Convert this paragraph into a table with columns for date, task, and owner.\"","“แปลงย่อหน้านี้เป็นตารางที่มีคอลัมน์ วันที่ งาน และผู้รับผิดชอบ”",0,"• เปลี่ยนรูปแบบ (ย่อหน้า → ตาราง) = <b>Reformatting</b>"),
trQ("\"Correct the grammar and spelling without changing the meaning.\"","“แก้ไวยากรณ์และการสะกดโดยไม่เปลี่ยนความหมาย”",1,"• แก้ภาษา ไม่แก้เนื้อหา = <b>Editing and proofreading</b>"),
trQ("\"Rewrite this explanation so a ten-year-old can understand it.\"","“เขียนคำอธิบายนี้ใหม่ให้เด็กอายุสิบขวบเข้าใจ”",2,"• ปรับให้เหมาะกับผู้อ่าน = <b>Personalizing for comprehension</b>"),
trQ("\"Render this announcement in Thai using a formal tone.\"","“แปลประกาศนี้เป็นภาษาไทยด้วยน้ำเสียงทางการ”",3,"• เปลี่ยนภาษา = <b>Translating</b>")
];
window.XK_BANK.push(...real);
const L=CH.lessons,tq=r=>({q:r.q,o:r.o,a:r.a,e:r.e.replace(/<br>/g," ")});
L[0].q.push(tq(real[1]));
RQ.labTop(host=>{
  RQ.card(host,{code:"2.2.iv",dom:D,title:"Prompt ไหนได้รายงานไว้อ่านในที่ประชุม",fig:FIG,
    lead:"You need to convert the data given in the graph into a report that you can read out during the end-of-year sales floor meeting. For each prompt, select Yes or No.",leadTh:"ต้องการรายงานไว้อ่านเองในที่ประชุม เลือก Yes ถ้า prompt จะเขียนรายงานนั้น",
    items:[{t:"Translate the scatter plot data into a visual representation of the company's annual revenue.",th:"แปลงเป็นภาพแสดงรายได้ประจำปี",k:"n",e:"ได้ภาพ และเป็นรายได้ ไม่ใช่กำไร"},
      {t:"Design a promotional flyer highlighting the company's best-performing weeks based on net profit data.",th:"ออกแบบใบปลิวโปรโมต",k:"n",e:"ได้ใบปลิว"},
      {t:"Develop an audio narration that explains the key trends and patterns observed in the net profit data over the year.",th:"ทำคำบรรยายเสียง",k:"n",e:"ได้ไฟล์เสียง = เปลี่ยนสื่อ ไม่ใช่รายงานที่คุณจะอ่านเอง (จุดที่พลาดบ่อย)"},
      {t:"Reformat the weekly net profit data into a quarterly report summarizing the total and average net profit for each quarter.",th:"รายงานรายไตรมาส",k:"y",e:"ได้รายงานข้อความตรงกับกราฟ Q1–Q4"}],
    cats:[{k:"y",l:"Yes"},{k:"n",l:"No"}]});
  RQ.card(host,{code:"2.1.iii",dom:D,title:"Prompt ไหนได้โค้ดไปวางใช้จริง",
    lead:"You plan to use generative AI to generate code for an iOS and Android app (Home, About, Contact), then paste it into a development tool. Select Yes if you should use that prompt.",leadTh:"ให้ AI เขียนโค้ดไปวางในเครื่องมือพัฒนา",
    items:[{t:"Create an app with three screens: Home, About, and Contact.",th:"สร้างแอป 3 หน้าจอ",k:"n",e:"ไม่ขอโค้ด ไม่ระบุแพลตฟอร์ม"},
      {t:"Show me how Android and iOS apps with three screens (Home, About, Contact) will look on my devices.",th:"แสดงหน้าตาแอป",k:"n",e:"ได้ภาพตัวอย่าง ไม่ใช่โค้ด"},
      {t:"Write code for an app with three screens named Home, About, and Contact. The app should run on Android and iOS.",th:"เขียนโค้ด + ระบุแพลตฟอร์ม",k:"y",e:"Write code + แพลตฟอร์ม"}],
    cats:[{k:"y",l:"Yes"},{k:"n",l:"No"}]});
  RQ.card(host,{code:"2.2.i–vi",dom:D,title:"จับคู่ prompt กับการแปลงเนื้อหา",
    lead:"Move each content transformation to the matching prompt.",leadTh:"เลือกประเภทการแปลงให้ตรงกับ prompt",
    items:[{t:"\"Convert this paragraph into a table with columns for date, task, and owner.\"",th:"แปลงย่อหน้าเป็นตาราง",k:"rf"},
      {t:"\"Correct the grammar and spelling without changing the meaning.\"",th:"แก้ไวยากรณ์และการสะกด",k:"pr"},
      {t:"\"Rewrite this explanation so a ten-year-old can understand it.\"",th:"เขียนใหม่ให้เด็กสิบขวบเข้าใจ",k:"ps"},
      {t:"\"Render this announcement in Thai using a formal tone.\"",th:"แปลเป็นภาษาไทยแบบทางการ",k:"tl"}],
    cats:[{k:"rf",l:"Reformatting"},{k:"pr",l:"Proofreading"},{k:"ps",l:"Personalizing"},{k:"tl",l:"Translating"}]});
});
})();
