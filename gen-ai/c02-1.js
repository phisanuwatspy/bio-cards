window.CH={id:"c02",no:"02",
title:"Content Transformation · Image &amp; Video",
sub:"แปลงเนื้อหา (reformat · proofread · personalize · translate) · เลือก output ให้ตรงงาน · prompt สำหรับภาพและวิดีโอ",
lessons:[
{t:"4 แบบของการแปลงเนื้อหา",s:"Cheat sheet §2 · เฉลยข้อ 16, 20",
pts:["<b>Reformatting</b> = เปลี่ยน <b>รูปแบบ</b> เช่น ย่อหน้า → ตาราง หรือ bullet points",
"<b>Editing / Proofreading</b> = ตรวจ <b>ไวยากรณ์ วรรคตอน การสะกด ตัวพิมพ์ใหญ่</b> (grammar, punctuation, spelling, capitalization) — เนื้อหาเดิมไม่เปลี่ยน",
"<b>Personalizing</b> = ปรับให้เหมาะกับ <b>ข้อจำกัดหรือโปรไฟล์ของคนเฉพาะ</b> เช่น แผนออกกำลังกายสำหรับผู้มีข้อจำกัดทางร่างกาย, ปรับบทเรียนให้เหมาะกับผู้เรียน",
"<b>Translating</b> = เปลี่ยน <b>ภาษา</b>",
"Objectives 2.2 ยังมี <b>visualization</b> (ทำเป็นกราฟ/ภาพ) และ <b>เปลี่ยนสื่อเป็นประเภทอื่น</b> (เช่น ข้อความ → เสียง)",
"ถ้าเจ้าของงาน <b>พอใจเนื้อหาแล้ว</b> แค่อยากให้ภาษาถูก → <b>proofreading</b> · การให้ AI <b>เขียนใหม่ทั้งหมด ไม่ใช่</b> การแก้งานของเธอ"],
an:{t:"เทียบกับฉลากยา",b:"Reformat = <b>ย้ายวิธีใช้ยาลงตาราง</b> · Proofread = <b>เช็กว่าสะกดชื่อยาถูก</b> · Personalize = <b>ปรับขนาดยาตามน้ำหนักคนไข้</b> · Translate = <b>ทำฉลากภาษาอังกฤษให้ชาวต่างชาติ</b>"},
star:["โจทย์ “เธอพอใจเนื้อหาแล้ว อยากให้ตรวจภาษา” = <b>Proofreading</b> ไม่ใช่ rewrite"],
q:[{q:"เปลี่ยนรายงานแบบย่อหน้าให้เป็นตาราง คือการแปลงแบบใด",o:["Reformatting","Proofreading","Personalizing","Translating"],a:0,e:"เปลี่ยนรูปแบบ = reformatting"},
{q:"ปรับแผนออกกำลังกายให้เหมาะกับคนที่มีข้อจำกัดทางร่างกาย คือข้อใด",o:["Personalizing","Reformatting","Translating","Proofreading"],a:0,e:"ปรับตามโปรไฟล์บุคคล = personalizing"}]},
{t:"เลือก output ให้ตรงสิ่งที่ต้องใช้",s:"เฉลยข้อ 7, 9",
pts:["อ่านโจทย์ให้ออกว่า <b>ปลายทางต้องการอะไร</b>: ข้อความ? ภาพ? เสียง? โค้ด?",
"ต้องการ <b>รายงานที่เป็นข้อความ ไว้อ่านเองในที่ประชุม</b> → เลือก prompt ที่ <b>เขียนรายงานสรุปตัวเลข</b> ให้ตรงข้อมูลในกราฟ (เช่น Q1–Q4)",
"ตัวลวง: prompt ที่ได้ <b>ภาพ</b> / <b>ใบปลิว</b> / <b>ไฟล์เสียง</b> = เปลี่ยนสื่อเป็นประเภทอื่น ไม่ใช่รายงานที่จะอ่าน · และระวังคำที่ไม่ตรงข้อมูล เช่น <b>รายได้ ≠ กำไร</b>",
"ต้องการ <b>โค้ดไปวางในเครื่องมือพัฒนา</b> → prompt ต้องสั่ง <b>“Write code”</b> และ <b>ระบุแพลตฟอร์ม</b>",
"ตัวลวง: ไม่ระบุแพลตฟอร์ม/ไม่ขอโค้ด หรือขอแค่ <b>ภาพตัวอย่าง</b>"],
an:{t:"จำง่าย ๆ",b:"เหมือนสั่งยา: หมอต้องการ <b>ยาน้ำสำหรับเด็ก</b> แต่เราจ่าย <b>ยาเม็ด</b> — ตัวยาถูกแต่ <b>รูปแบบผิด</b> ก็ใช้ไม่ได้"},
q:[{q:"ต้องการโค้ดไปวางในเครื่องมือพัฒนา prompt ควรมีอะไร",o:["สั่ง Write code และระบุแพลตฟอร์ม","ขอภาพตัวอย่างหน้าจอ","อธิบายไอเดียโดยไม่ระบุแพลตฟอร์ม","ขอไฟล์เสียงอธิบายโค้ด"],a:0,e:"ต้องขอโค้ดและบอกแพลตฟอร์ม"}]},
{t:"สรุปการประชุม · ทำกราฟ",s:"เฉลยข้อ 24, 28",
pts:["สรุปการประชุมที่ <b>ครบ</b> ต้องมี: <b>ข้อมูลสำคัญ</b> + <b>มติ (decisions)</b> + <b>งานที่ต้องติดตาม (action items)</b>",
"ตัวลวง: แค่ <b>ทบทวนวัตถุประสงค์</b> (ไม่ครอบคลุมเนื้อหา) หรือแค่ <b>จัดรูปแบบ</b> (ไม่ได้สรุป)",
"ข้อมูลที่ <b>เปลี่ยนแปลงต่อเนื่องตามเวลา</b> → <b>กราฟเส้น (line chart)</b> · <b>แผนภูมิวงกลม (pie chart) ไม่แสดงเวลา</b>",
"<b>แนบตัวอย่างรูปแบบ</b> (example / template) ช่วยให้ AI ทำตามได้ตรง (objective 3.2)"],
an:{t:"เปรียบเทียบ",b:"สรุปประชุม = <b>บันทึกส่งเวร</b>: เกิดอะไรขึ้น · ตกลงอะไร · ใครต้องทำอะไรต่อ ขาดข้อไหนเวรถัดไปทำงานไม่ได้"},
q:[{q:"แสดงยอดขายรายเดือนตลอดปีให้เห็นแนวโน้ม ควรใช้กราฟแบบใด",o:["Line chart","Pie chart","ไม่ต้องใช้กราฟ","ภาพโลโก้"],a:0,e:"การเปลี่ยนแปลงต่อเนื่องตามเวลา = line chart"}]},
{t:"Prompt สำหรับภาพ",s:"Cheat sheet §2 · เฉลยข้อ 35, 41",
pts:["<b>Exploring artistic ideas</b> = <b>ลองหลายสไตล์</b> เพื่อเปรียบเทียบ เช่น สีน้ำ ภาพแกะสลักไม้ โปสเตอร์นีออน",
"<b>Transforming an image</b> = <b>แก้ไขภาพที่มีอยู่</b> เช่น ลบพื้นหลังสินค้าแล้วเปลี่ยนเป็นสีขาว",
"<b>Describing image content</b> = ให้ AI <b>อ่านภาพแล้วบรรยาย</b> เช่น เขียน <b>alt text</b> อธิบายกราฟสำหรับผู้พิการทางสายตา (accessibility)",
"ปรับภาพมาสคอต (Bulldog) สำหรับงานคอนเสิร์ตวง: ต้องเป็น <b>นักแสดงในวง</b> — <b>เล่นเครื่องดนตรีในชุดวงโยธวาทิต</b> หรือ <b>เป็นวาทยกรถือไม้บาตอน</b>",
"ตัวลวง: <b>นั่งเป็นผู้ชม</b> (sitting in the audience) หรือ <b>ใส่ชุดนักเรียน</b> ไม่ได้สื่อว่าเป็นนักดนตรี"],
an:{t:"จำง่าย ๆ",b:"Exploring = <b>ลองชุดหลายแบบในห้องลองเสื้อ</b> · Transforming = <b>ส่งเสื้อตัวเดิมไปแก้</b> · Describing = <b>เล่าให้เพื่อนที่มองไม่เห็นฟังว่าเสื้อหน้าตาอย่างไร</b>"},
star:["แยก 3 งานภาพ: <b>Exploring</b> (หลายสไตล์) · <b>Transforming</b> (แก้ภาพเดิม) · <b>Describing</b> (alt text)"],
q:[{q:"ให้ AI เขียน alt text อธิบายกราฟสำหรับผู้พิการทางสายตา คืองานแบบใด",o:["Describing image content","Exploring artistic ideas","Transforming an image","Reformatting"],a:0,e:"อ่านภาพแล้วบรรยาย = describing"},
{q:"ลบพื้นหลังภาพสินค้าเป็นสีขาว คืองานแบบใด",o:["Transforming an image","Describing image content","Exploring artistic ideas","Translating"],a:0,e:"แก้ภาพที่มีอยู่ = transforming"}]},
{t:"Prompt สำหรับวิดีโอ",s:"Cheat sheet §2 · เฉลยข้อ 38",
pts:["เลือก prompt ที่ระบุ <b>เวลา</b> · <b>บทบาทตัวละคร</b> · <b>อ้างอิงสคริปต์ที่ให้มา</b> ชัดเจน",
"ตัวอย่างที่ดี: ลิงแอนิเมชัน (animated monkey) “… <b>explains a complex space concept from the given script</b>”",
"ตัวลวง: ได้แค่ <b>เสียงอ่าน</b> (text-to-speech) ไม่มี avatar แสดง · หรือเป็น <b>บทเรื่องลิง</b> ไม่ใช่บทที่ให้มา",
"ระวัง prompt ที่ใส่ <b>ศัพท์เทคนิคเยิ่นเย้อ</b> แต่ <b>ไม่ได้สั่งให้แสดงจริง</b> เช่น “using advanced text-to-speech software”"],
an:{t:"เปรียบเทียบ",b:"สั่งทำวิดีโอ = <b>สั่งนักแสดง</b>: ต้องบอกว่า <b>ใครเล่น · เล่นบทไหน · ยาวเท่าไร</b> ไม่ใช่บอกแค่ว่าใช้กล้องรุ่นอะไร"},
q:[{q:"Prompt วิดีโอข้อใดดีที่สุดเมื่อต้องการลิงแอนิเมชันเล่าเรื่องจากสคริปต์ที่ให้มา",o:["Animated monkey explains a space concept from the given script","Text-to-speech reads a script about monkeys","Use advanced animation technology","Make a picture of a monkey"],a:0,e:"ต้องมีตัวละคร + บทที่ให้มา"}]}
],
lab(host){
  const {$}=AP;
  host.innerHTML=`<div class="lab-h"><h2>ลองเล่น: แปลงเนื้อหาแบบไหน</h2><p>จับคู่งานกับประเภทการแปลง แยกงานภาพ 3 แบบ แล้วคัด prompt ที่ใช้ได้จริง</p></div>
  <div class="card" id="tr"><h3 style="font-size:19px;margin-bottom:10px">1 · งานนี้คือการแปลงแบบไหน</h3></div>
  <div class="card" id="im"><h3 style="font-size:19px;margin-bottom:10px">2 · งานภาพ 3 แบบ</h3></div>
  <div class="card" id="gp"><h3 style="font-size:19px;margin-bottom:10px">3 · Prompt นี้ใช้ได้ไหม</h3></div>`;
  AP.classify($("#tr",host),[
    {t:"เปลี่ยนย่อหน้ายาว ๆ เป็น bullet points",k:"rf",e:"เปลี่ยนรูปแบบ"},
    {t:"เช็กไวยากรณ์ วรรคตอน การสะกด ในจดหมายที่เขียนเสร็จแล้ว",k:"pr",e:"แก้ภาษา ไม่แก้เนื้อหา"},
    {t:"ปรับบทเรียนให้เหมาะกับผู้เรียนแต่ละคน",k:"ps",e:"ปรับให้เหมาะกับบุคคล"},
    {t:"แปลคู่มือจากภาษาไทยเป็นภาษาอังกฤษ",k:"tl",e:"เปลี่ยนภาษา"},
    {t:"เปลี่ยนตารางข้อมูลเป็นตาราง 2 คอลัมน์",k:"rf",e:"เปลี่ยนรูปแบบ"},
    {t:"แผนออกกำลังกายสำหรับผู้ที่มีข้อจำกัดทางร่างกาย",k:"ps",e:"ข้อจำกัดเฉพาะบุคคล"}],
    [{k:"rf",l:"Reformatting"},{k:"pr",l:"Proofreading"},{k:"ps",l:"Personalizing"},{k:"tl",l:"Translating"}],"เลือกประเภทการแปลง");
  AP.classify($("#im",host),[
    {t:"ลองทำโลโก้เป็นสีน้ำ ภาพแกะสลักไม้ และโปสเตอร์นีออน เพื่อเทียบกัน",k:"ex",e:"ลองหลายสไตล์"},
    {t:"ลบพื้นหลังภาพสินค้าแล้วเปลี่ยนเป็นสีขาว",k:"tf",e:"แก้ภาพที่มีอยู่"},
    {t:"เขียน alt text อธิบายกราฟสำหรับผู้พิการทางสายตา",k:"ds",e:"อ่านภาพแล้วบรรยาย"},
    {t:"เปลี่ยนมาสคอตให้ถือไม้บาตอนเป็นวาทยกร",k:"tf",e:"แก้ไขภาพมาสคอตเดิม"}],
    [{k:"ex",l:"Exploring"},{k:"tf",l:"Transforming"},{k:"ds",l:"Describing"}],"เลือกงานภาพ");
  AP.classify($("#gp",host),[
    {t:"Bulldog mascot playing a trumpet in a marching band uniform",k:"y",e:"เป็นนักแสดงในวง"},
    {t:"Bulldog mascot as a conductor holding a baton",k:"y",e:"วาทยกร = ส่วนหนึ่งของการแสดง"},
    {t:"Bulldog mascot sitting in the audience",k:"n",e:"ผู้ชม ไม่ใช่นักดนตรี"},
    {t:"Bulldog mascot wearing a school uniform",k:"n",e:"ไม่ได้สื่อว่าเล่นดนตรี"},
    {t:"Animated monkey explains a space concept from the given script, 60 seconds",k:"y",e:"มีตัวละคร บทที่ให้มา และเวลา"},
    {t:"Using advanced text-to-speech software to read a script about monkeys",k:"n",e:"ไม่มี avatar และไม่ใช่บทที่ให้มา"}],
    [{k:"y",l:"ใช้ได้ ✓"},{k:"n",l:"ไม่ตรงโจทย์ ✗"}],"โจทย์: มาสคอตงานคอนเสิร์ตวง และวิดีโอลิงเล่าเรื่องอวกาศจากสคริปต์");
}};
window.HLK={en:["Reformatting","Proofreading","Personalizing","Translating","alt text","line chart","pie chart","action items","Exploring artistic ideas","Transforming an image","Describing image content","Write code"],th:["มติ","ผู้พิการทางสายตา"]};
window.XK_BANK=[
{"sec":"Transformations","q":"A colleague is happy with the content of her report and asks AI only to check grammar, punctuation, spelling and capitalization. Which transformation is this?","o":["Proofreading","Rewriting the report","Reformatting","Personalizing"],"a":0,"e":"• พอใจเนื้อหาแล้ว แค่ตรวจภาษา = proofreading\n• การให้ AI เขียนใหม่ไม่ใช่การแก้งานของเธอ","s":"เฉลยข้อ 16","t":"app"},
{"sec":"Transformations","q":"Turning a long paragraph into a bulleted list is an example of which transformation?","o":["Reformatting","Translating","Proofreading","Personalizing"],"a":0,"e":"• เปลี่ยนรูปแบบ (ย่อหน้า → ตาราง/bullet) = reformatting","s":"Cheat sheet §2 · เฉลยข้อ 20","t":"rec"},
{"sec":"Transformations","q":"A trainer asks AI to adapt a workout plan for a client with physical limitations. Which transformation is this?","o":["Personalizing","Reformatting","Translating","Proofreading"],"a":0,"e":"• ปรับตามข้อจำกัด/โปรไฟล์ของคนเฉพาะ = personalizing","s":"Cheat sheet §2","t":"app"},
{"sec":"Transformations","q":"Which pairing of transformation and description is correct?","o":["Translating — changing the language","Reformatting — fixing spelling mistakes","Proofreading — adapting content for one learner","Personalizing — changing a paragraph into a table"],"a":0,"e":"• Reformatting = รูปแบบ · Proofreading = ภาษา · Personalizing = ปรับให้ผู้เรียน · Translating = เปลี่ยนภาษา","s":"เฉลยข้อ 20","t":"rec"},
{"sec":"Transformations","q":"Besides reformatting, proofreading, personalizing and translating, which other transformation is listed in objective 2.2?","o":["Converting content into a different media type","Deleting the original file after editing","Training a new model on the content","Encrypting the document with a password"],"a":0,"e":"• 2.2 ยังมี visualization และเปลี่ยนสื่อเป็นประเภทอื่น","s":"เฉลยข้อ 20","t":"rec"},
{"sec":"Right output","q":"You need a written report on quarterly profit (Q1–Q4) from a graph, which you will read aloud yourself at a meeting. Which prompt fits best?","o":["Write a short report summarizing the quarterly figures shown in this graph","Create an image that shows the company's revenue growth","Design a flyer announcing the quarterly results","Convert the graph into an audio file that narrates the numbers"],"a":0,"e":"• ต้องการข้อความไว้อ่านเอง → เขียนรายงานสรุปรายไตรมาส\n• ภาพ (และเป็นรายได้ ไม่ใช่กำไร) · ใบปลิว · ไฟล์เสียง = ไม่ใช่รายงานที่อ่าน","s":"เฉลยข้อ 7","t":"app"},
{"sec":"Right output","q":"A developer wants AI output to paste directly into a development tool. Which prompt is best?","o":["Write code for a login form for the specified platform","Describe a nice login form idea","Generate a sample image of a login screen","Explain what a login form is used for"],"a":0,"e":"• ต้องสั่ง Write code และระบุแพลตฟอร์ม\n• ไม่ขอโค้ด/ไม่ระบุแพลตฟอร์ม หรือขอภาพ = ใช้วางไม่ได้","s":"เฉลยข้อ 9","t":"app"},
{"sec":"Summaries & charts","q":"What must a complete meeting summary include?","o":["Key information, the decisions made and the action items to follow up","Only a review of the objectives set at the start of the meeting","Only cleaner formatting of the raw notes taken during the meeting","A full list of everyone who attended and their job titles"],"a":0,"e":"• ครบ = ข้อมูลสำคัญ + มติ + งานที่ต้องติดตาม\n• ทบทวนวัตถุประสงค์ไม่ครอบคลุม · จัดรูปแบบไม่ได้สรุป","s":"เฉลยข้อ 28","t":"rec"},
{"sec":"Summaries & charts","q":"You want AI to chart how a value changed continuously over twelve months, in your company's usual style. Which prompt works best?","o":["Make a line chart of the monthly values using the attached sample format","Make a pie chart of the monthly values using the attached sample format","Summarize the monthly values in one short sentence of text","Make a pie chart of the values and choose any style you like"],"a":0,"e":"• การเปลี่ยนแปลงต่อเนื่อง = line chart · แนบตัวอย่างรูปแบบ (3.2)\n• pie chart ไม่แสดงเวลา","s":"เฉลยข้อ 24","t":"ana"},
{"sec":"Image prompts","q":"A designer asks AI to show a logo as a watercolor, a woodcut and a neon poster to compare looks. Which image task is this?","o":["Exploring artistic ideas","Transforming an image","Describing image content","Reformatting"],"a":0,"e":"• ลองหลายสไตล์เพื่อเทียบ = exploring artistic ideas","s":"Cheat sheet §2 · เฉลยข้อ 35","t":"rec"},
{"sec":"Image prompts","q":"An online shop asks AI to remove the background of product photos and replace it with white. Which image task is this?","o":["Transforming an image","Exploring artistic ideas","Describing image content","Translating"],"a":0,"e":"• แก้ไขภาพที่มีอยู่ = transforming an image","s":"Cheat sheet §2 · เฉลยข้อ 35","t":"rec"},
{"sec":"Image prompts","q":"A teacher asks AI to write alt text that describes a chart for students who are blind. Which image task is this?","o":["Describing image content","Transforming an image","Exploring artistic ideas","Personalizing"],"a":0,"e":"• ให้ AI อ่านภาพแล้วบรรยาย (alt text เพื่อ accessibility) = describing","s":"Cheat sheet §2 · เฉลยข้อ 35","t":"rec"},
{"sec":"Image prompts","q":"A school's Bulldog mascot must appear as part of the band's concert. Which prompt fits best?","o":["The Bulldog mascot playing a trumpet in a marching band uniform","The Bulldog mascot sitting in the audience","The Bulldog mascot wearing a school uniform","The Bulldog mascot standing outside the concert hall"],"a":0,"e":"• มาสคอตต้องเป็นนักแสดงในวง (เล่นเครื่องดนตรี หรือวาทยกร)\n• ผู้ชม / ชุดนักเรียน ไม่สื่อว่าเป็นนักดนตรี","s":"เฉลยข้อ 41","t":"app"},
{"sec":"Image prompts","q":"Which other prompt would also show the Bulldog mascot as a performer in the band?","o":["The Bulldog mascot as a conductor holding a baton","The Bulldog mascot buying a concert ticket","The Bulldog mascot clapping from the front row","The Bulldog mascot reading the concert program"],"a":0,"e":"• วาทยกรถือไม้บาตอน = ส่วนหนึ่งของการแสดง","s":"Cheat sheet §2 · เฉลยข้อ 41","t":"ana"},
{"sec":"Video prompts","q":"You need a short video where an animated monkey explains a space concept using the script you provide. Which prompt is best?","o":["Create a 60-second video of an animated monkey explaining a complex space concept from the given script","Use advanced text-to-speech software to read aloud a short script about monkeys","Create an audio narration of a fun story about monkeys travelling in space","Write a brand-new script explaining how monkeys live in the rainforest"],"a":0,"e":"• ต้องมีตัวลิงแสดง + บทที่ให้มา + เวลา\n• เสียงอ่านอย่างเดียวไม่มี avatar และเป็นบทเรื่องลิง ไม่ใช่บทที่ให้มา","s":"Cheat sheet §2 · เฉลยข้อ 38","t":"app"},
{"sec":"Video prompts","q":"Which weakness makes a video prompt less effective?","o":["It lists technical terms but never says what the character should do","It clearly names the role the character plays in the video","It states exactly how long the finished video should be","It refers to the script that the user has provided"],"a":0,"e":"• ศัพท์เทคนิคเยิ่นเย้อแต่ไม่สั่งให้แสดงจริง = prompt อ่อน\n• ระบุบทบาท เวลา สคริปต์ = จุดแข็ง","s":"Cheat sheet §2","t":"ana"}
];
