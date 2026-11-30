window.CH={id:"c01",no:"01",
title:"AI Types &amp; Tools",
sub:"ประเภทของ AI (Generative · Predictive · Discriminative · Analytical · Multimodal) · LLM ทำงานอย่างไร · เลือกโมเดลและเครื่องมือให้ตรงงาน",
lessons:[
{t:"AI 4 ประเภทหลัก",s:"Cheat sheet §1 · เฉลยข้อ 3, 34, 39",
pts:["<b>Generative AI</b> = <b>สร้างเนื้อหาใหม่</b> ที่ไม่เคยมีมาก่อน (create new content) เช่น เขียน first draft ของ project proposal, สร้างภาพหรือข้อความใหม่จากรูปแบบที่เรียนรู้",
"<b>Predictive AI</b> = <b>พยากรณ์อนาคต</b> จาก historical data เช่น ยอดขายเดือนหน้า, ความต้องการใช้ไฟฟ้าเดือนหน้า, อุณหภูมิโลกปี 2200",
"<b>Discriminative AI</b> = <b>จำแนก / จัดหมวดหมู่</b> (classify, distinguish) เช่น แยกอีเมลเป็น spam / not spam",
"<b>Analytical AI</b> = <b>วิเคราะห์ข้อมูลที่มีอยู่</b> เพื่อหา patterns และ insights เช่น วิเคราะห์ survey results",
"ระวังตัวลวง: การดึงหน้าเว็บมาแสดง = <b>search engine</b> ไม่ใช่ Generative AI · <b>Diffusion</b> และ <b>VAE</b> เป็นโมเดลสร้างเนื้อหา (generative) ไม่ใช่ predictive"],
an:{t:"เทียบกับร้านยา",b:"Generative = <b>เภสัชเขียนฉลากยาใหม่</b> · Predictive = <b>คาดว่าเดือนหน้าต้องสั่งยาลดไข้กี่กล่อง</b> · Discriminative = <b>แยกใบสั่งยาจริง / ปลอม</b> · Analytical = <b>ดูยอดขายย้อนหลังว่ายาไหนขายคู่กัน</b>"},
star:["โจทย์มักให้อ่านสถานการณ์แล้วจับคู่ประเภท AI: ดู keyword <b>create / forecast / classify / find patterns</b>"],
q:[{q:"AI ที่ใช้ historical data คาดการณ์ยอดขายเดือนหน้าคือประเภทใด",o:["Predictive AI","Generative AI","Discriminative AI","Analytical AI"],a:0,e:"forecast / estimate future = Predictive AI"},
{q:"การแยกอีเมลว่าเป็น spam หรือไม่ เป็นงานของ AI ประเภทใด",o:["Discriminative AI","Predictive AI","Generative AI","Multimodal AI"],a:0,e:"classify / categorize = Discriminative AI"}]},
{t:"Multimodal AI",s:"Cheat sheet §1 · เฉลยข้อ 2",
pts:["<b>Multimodal AI</b> = รับ <b>input หลายประเภทรวมกัน</b> (combine multiple input types) เช่น อัปโหลด <b>ภาพ + พิมพ์ข้อความคำสั่ง</b> แล้วได้ข้อความตอบกลับ",
"ถ้า input มีแค่ข้อความอย่างเดียว = ไม่ใช่ multimodal (เป็น text-only)",
"เช็กง่าย ๆ: นับชนิดของ input — ถ้า ≥ 2 ชนิด (image, text, audio …) = multimodal",
"ตัวเลือกที่ไม่ได้ใช้ Generative AI เลย ตัดทิ้งก่อน"],
an:{t:"จำง่าย ๆ",b:"Multimodal = <b>ส่งรูปผื่นพร้อมพิมพ์อาการ</b> ให้เภสัชดู — ใช้ทั้งตาและหูรับข้อมูลพร้อมกัน"},
q:[{q:"ข้อใดเป็นการใช้ multimodal AI",o:["อัปโหลดภาพกราฟพร้อมพิมพ์คำถาม แล้วได้คำอธิบาย","พิมพ์คำถามแล้วได้คำตอบเป็นข้อความ","พิมพ์หัวข้อแล้วให้ AI เขียนบทความ","ค้นหาหน้าเว็บด้วย search engine"],a:0,e:"ภาพ + ข้อความ = input 2 ชนิด"}]},
{t:"LLM และโมเดลภาพเรียนรู้อย่างไร",s:"เฉลยข้อ 15, 21, 34",
fig:`<svg viewBox="0 0 640 150" role="img" aria-label="LLM ทำนาย token ถัดไป"><g font-size="15" text-anchor="middle"><rect x="10" y="20" width="96" height="40" rx="10" fill="#E8EFF8" stroke="#2B5A9A"/><text x="58" y="45">Take</text><rect x="114" y="20" width="96" height="40" rx="10" fill="#E8EFF8" stroke="#2B5A9A"/><text x="162" y="45">one</text><rect x="218" y="20" width="96" height="40" rx="10" fill="#E8EFF8" stroke="#2B5A9A"/><text x="266" y="45">tablet</text><rect x="322" y="20" width="96" height="40" rx="10" fill="#fff" stroke="#2B5A9A" stroke-dasharray="5 4"/><text x="370" y="45">?</text></g><g font-size="14"><rect x="440" y="16" width="150" height="20" rx="5" fill="#2B5A9A"/><text x="446" y="31" fill="#fff">daily</text><rect x="440" y="44" width="92" height="20" rx="5" fill="#7FA0CC"/><text x="446" y="59" fill="#fff">after</text><rect x="440" y="72" width="44" height="20" rx="5" fill="#B9CBE3"/><text x="492" y="87" fill="#1B2535">with</text></g><text x="320" y="128" text-anchor="middle" font-size="14" fill="#5D6B80">เลือก token ถัดไปตามความน่าจะเป็น (ตัวเลขเป็นตัวอย่างสมมติ)</text></svg>`,
pts:["<b>LLM</b> (Large Language Model) สร้างข้อความโดย <b>ทำนาย token ถัดไปตามความน่าจะเป็น ทีละ token</b>",
"ฝึกซ้ำหรือ <b>ปรับแต่ง (fine-tune)</b> ให้ตรงงานได้ — <b>ไม่ได้</b> ใช้เกณฑ์ตายตัว (fixed rules) หรือ search tree",
"Training data มหาศาลมาจาก <b>งานเขียนของคนจำนวนมาก</b> → มีความเห็นและมุมมองปะปน (เป็นที่มาของ bias)",
"โมเดลภาพ (image model) เรียนจาก <b>คู่ภาพ–ข้อความ</b> (image–text pairs)",
"การฝึกต้องใช้ <b>GPU ประสิทธิภาพสูง</b> และ <b>พลังงานจำนวนมาก</b>",
"<b>Diffusion</b> และ <b>VAE</b> = โมเดลสร้างเนื้อหา (generative models)"],
an:{t:"เปรียบเทียบ",b:"LLM เหมือน <b>คนที่อ่านฉลากยามาเป็นล้านใบ</b> พอเห็น “Take one tablet …” ก็เดาคำต่อไปได้ว่า “daily” — เดาจากความถี่ที่เคยเห็น ไม่ได้เปิดตำราเช็ก"},
q:[{q:"LLM สร้างข้อความด้วยวิธีใด",o:["ทำนาย token ถัดไปตามความน่าจะเป็น","ค้นหาคำตอบจาก search tree","ใช้กฎตายตัวที่มนุษย์เขียนไว้ทุกข้อ","คัดลอกประโยคจากฐานข้อมูลทั้งประโยค"],a:0,e:"next-token prediction ทีละ token"},
{q:"โมเดลสร้างภาพเรียนรู้จากข้อมูลแบบใด",o:["คู่ภาพ–ข้อความ","ตัวเลขยอดขายรายเดือน","เสียงพูดอย่างเดียว","กฎไวยากรณ์"],a:0,e:"image–text pairs"}]},
{t:"โมเดลและเครื่องมือยอดฮิต",s:"Cheat sheet §1 · เฉลยข้อ 11, 26, 43",
pts:["<b>Text models (LLMs)</b>: OpenAI GPT (ChatGPT), Google Gemini, Anthropic Claude, Meta LLaMA — เน้นสนทนา ตอบคำถาม ให้ข้อมูล",
"<b>Image models</b>: DALL-E, Adobe Firefly",
"<b>Adobe Express</b>: ภาพ + <b>stylized fonts / text effects</b> (Firefly) + <b>ตั้งเวลาโพสต์ social media ล่วงหน้า</b>",
"<b>Canva</b>: template, brand kit, AI ในตัว — งานกราฟิก <b>presentations</b> และ marketing materials · ใช้ง่ายสำหรับคนที่ไม่ใช่นักออกแบบ",
"<b>Azure AI Studio</b>: แพลตฟอร์มระดับองค์กรสำหรับ <b>นักพัฒนา</b> เชื่อม AI หลายตัว (interconnect a series of AIs) เป็นระบบเดียว",
"ตัวลวง: <b>MetaGPT</b> = framework หลาย agent · <b>Stable Diffusion บน server</b> ต้องติดตั้งและตั้งค่าเอง → ไม่เหมาะกับมือใหม่"],
an:{t:"จำง่าย ๆ",b:"Adobe Express = <b>ร้านทำป้ายที่มีคนโพสต์ให้ตามเวลา</b> · Canva = <b>ร้านถ่ายเอกสารที่มีแม่แบบพร้อม</b> · Azure AI Studio = <b>ห้องเครื่องที่ต่อสายหลายเครื่องเข้าด้วยกัน</b>"},
star:["Adobe Express ↔ stylized fonts + pre-scheduled posts · Azure AI Studio ↔ interconnect a series of AIs · Canva ↔ presentations / marketing"],
q:[{q:"ต้องการทำโพสต์ที่มีฟอนต์สไตล์พิเศษและตั้งเวลาโพสต์ล่วงหน้า ควรใช้เครื่องมือใด",o:["Adobe Express","Azure AI Studio","ChatGPT","MetaGPT"],a:0,e:"Adobe Express = stylized fonts + scheduled posts"},
{q:"ข้อใดเป็นโมเดลสร้างภาพ",o:["Adobe Firefly","Meta LLaMA","Anthropic Claude","Google Gemini"],a:0,e:"image models: DALL-E, Adobe Firefly"}]},
{t:"Custom assistants",s:"Cheat sheet §1 · เฉลยข้อ 31",
pts:["<b>Custom GPT</b>, <b>Google Gems</b>, <b>Microsoft Copilots</b> = แอปที่ปรับแต่งให้ทำงานเฉพาะ",
"<b>บันทึกคำสั่งถาวร + ไฟล์อ้างอิง</b> ไว้ได้ (เช่น staff handbook) ไม่ต้องพิมพ์ prompt ยาว ๆ ใหม่ทุกครั้ง",
"เหมาะกับงานที่ต้อง <b>ตอบคำถามเดิมซ้ำ ๆ</b> เช่น ทีม HR ตอบเรื่องนโยบายทุกวัน",
"<b>ไม่ต้องฝึกโมเดลใหม่</b> (retrain) ซึ่งใช้ทรัพยากรมหาศาล"],
an:{t:"เปรียบเทียบ",b:"Custom GPT = <b>ผู้ช่วยเภสัชที่ถือคู่มือร้านไว้ในมือตลอด</b> ถามเรื่องเดิมกี่ครั้งก็ตอบตามคู่มือ ไม่ต้องอธิบายใหม่ทุกวัน"},
q:[{q:"ทีม HR ต้องตอบคำถามเรื่องนโยบายซ้ำทุกวัน วิธีใดเหมาะที่สุด",o:["สร้าง custom GPT แนบ staff handbook","ฝึกโมเดลภาษาใหม่ตั้งแต่ต้น","พิมพ์ prompt ยาวใหม่ทุกครั้ง","ใช้ image model สร้างภาพนโยบาย"],a:0,e:"custom assistant เก็บคำสั่งและไฟล์ไว้ ไม่ต้อง retrain"}]},
{t:"เลือกเครื่องมือ · ตามให้ทัน",s:"เฉลยข้อ 13, 14",
pts:["เกณฑ์เลือกเครื่องมือ: วัตถุประสงค์ · ใช้ง่าย · ราคา · การอัปเดต · <b>privacy</b> · <b>security</b> · คุณภาพ · การปรับแต่ง",
"ถ้างานมี <b>ข้อมูลส่วนบุคคล</b> → <b>privacy และ security ต้องมาก่อน</b>",
"เครื่องมือ AI <b>อัปเดตถี่มาก</b> → งานหรือคู่มือที่ทำไว้ <b>ล้าสมัยเร็ว</b> (objective 1.6.vii)",
"ควร <b>วางแผนทบทวนเอกสารเป็นระยะ</b>"],
an:{t:"เทียบกับร้านยา",b:"เลือกโปรแกรมเก็บประวัติคนไข้ ต้องดู <b>ความปลอดภัยของข้อมูลก่อนราคา</b> — เหมือนตู้ยาควบคุมต้องมีกุญแจก่อนจะสวย"},
q:[{q:"งานที่มีข้อมูลส่วนบุคคลของลูกค้า ควรให้น้ำหนักเกณฑ์ใดก่อน",o:["Privacy และ security","ราคาถูกที่สุด","ความสวยของหน้าจอ","จำนวนฟีเจอร์"],a:0,e:"ข้อมูลส่วนบุคคล → privacy & security มาก่อน"}]}
],
lab(host){
  const {$,$$}=AP;
  host.innerHTML=`<div class="lab-h"><h2>ลองเล่น: AI แบบไหน ทำงานอะไร</h2><p>แยกประเภท AI จากสถานการณ์ ดู LLM ทายคำทีละ token แล้วจับคู่งานกับเครื่องมือ</p></div>
  <div class="card" id="ty"><h3 style="font-size:19px;margin-bottom:10px">1 · สถานการณ์นี้คือ AI ประเภทไหน</h3></div>
  <div class="card" id="tk"><h3 style="font-size:19px;margin-bottom:10px">2 · LLM ทายคำถัดไปทีละ token</h3><div class="stage"><svg viewBox="0 0 680 250" id="tkS"></svg></div></div>
  <div class="card" id="tl"><h3 style="font-size:19px;margin-bottom:10px">3 · งานนี้ใช้เครื่องมือไหน</h3></div>`;
  AP.classify($("#ty",host),[
    {t:"เขียน first draft ของ project proposal",k:"g",e:"create new content = Generative"},
    {t:"พยากรณ์อุณหภูมิโลกในปี 2200",k:"p",e:"forecast จาก historical data = Predictive"},
    {t:"คาดการณ์ความต้องการใช้ไฟฟ้าเดือนหน้าจากสถิติเดิม",k:"p",e:"estimate future = Predictive"},
    {t:"แยกอีเมลว่า spam หรือ not spam",k:"d",e:"classify = Discriminative"},
    {t:"วิเคราะห์ survey results หา insights",k:"a",e:"find patterns & insights = Analytical"},
    {t:"อัปโหลดรูป + พิมพ์คำสั่ง แล้วได้คำอธิบาย",k:"m",e:"image + text input = Multimodal"},
    {t:"สร้างภาพโลโก้ใหม่จากคำบรรยาย",k:"g",e:"สร้างของใหม่ = Generative"}],
    [{k:"g",l:"Generative"},{k:"p",l:"Predictive"},{k:"d",l:"Discriminative"},{k:"a",l:"Analytical"},{k:"m",l:"Multimodal"}],"เลือกประเภท AI ให้แต่ละสถานการณ์");
  const S=$("#tkS",host);
  const W=["Take","one","tablet","daily","after","meals"];
  const P=[null,null,null,[["daily",.62],["after",.25],["with",.13]],[["after",.55],["with",.30],["at",.15]],[["meals",.71],["food",.20],["lunch",.09]]];
  const draw=i=>{const n=Math.min(W.length,3+i);let g="";
    for(let k=0;k<n;k++){const x=20+k*108;g+=`<rect x="${x}" y="24" width="98" height="40" rx="10" fill="${k>=3&&k===n-1?"#2B5A9A":"#E8EFF8"}" stroke="#2B5A9A"/><text x="${x+49}" y="49" text-anchor="middle" font-size="15" fill="${k>=3&&k===n-1?"#fff":"#1B2535"}">${W[k]}</text>`;}
    const p=P[Math.min(n,5)]||null;
    if(i<3&&P[3+i]){const opts=P[3+i];opts.forEach((o,j)=>{const w=Math.round(o[1]*400);g+=`<rect x="160" y="${100+j*42}" width="${w}" height="30" rx="7" fill="${j?"#B9CBE3":"#2B5A9A"}"/><text x="150" y="${120+j*42}" text-anchor="end" font-size="15" fill="#1B2535">${o[0]}</text><text x="${168+w}" y="${120+j*42}" font-size="14" fill="#5D6B80">${Math.round(o[1]*100)}%</text>`;});}
    else g+=`<text x="340" y="150" text-anchor="middle" font-size="16" fill="#1B2535">ได้ประโยคครบ: ทำนายทีละ token ต่อกันไปเรื่อย ๆ</text>`;
    g+=`<text x="340" y="238" text-anchor="middle" font-size="13" fill="#5D6B80">ตัวเลข % เป็นตัวอย่างสมมติเพื่อให้เห็นภาพ</text>`;S.innerHTML=g;};
  AP.steps($("#tk",host),[
    {t:"ดูคำที่มีอยู่",b:"LLM อ่าน “Take one tablet” แล้วคำนวณความน่าจะเป็นของ token ถัดไป"},
    {t:"เลือก token ถัดไป",b:"เลือก “daily” ที่น่าจะเป็นสูงสุด แล้วคิดต่อจากประโยคใหม่"},
    {t:"ทำซ้ำ",b:"ต่อ “after” → “meals” ทีละ token · ไม่ได้ใช้กฎตายตัวหรือ search tree"},
    {t:"สรุป",b:"เพราะเลือกตามความน่าจะเป็น จึงตอบลื่นไหล แต่ <b>อาจผิดได้</b> (hallucination) ต้องตรวจเสมอ"}],draw);
  AP.classify($("#tl",host),[
    {t:"ทำโพสต์ฟอนต์สไตล์พิเศษ แล้วตั้งเวลาโพสต์ล่วงหน้า",k:"ax",e:"Adobe Express: stylized fonts + pre-scheduled posts"},
    {t:"ทำสไลด์นำเสนอและสื่อการตลาด โดยคนที่ไม่ใช่นักออกแบบ",k:"cv",e:"Canva: template · brand kit · presentations"},
    {t:"เชื่อมโมเดล AI หลายตัวเป็นระบบเดียวของบริษัท",k:"az",e:"Azure AI Studio: interconnect a series of AIs"},
    {t:"ตอบคำถามนโยบายซ้ำทุกวันจาก staff handbook",k:"cg",e:"Custom GPT / Gem: เก็บคำสั่งและไฟล์ไว้ถาวร"},
    {t:"สนทนาถาม-ตอบ ขอคำอธิบาย",k:"lm",e:"LLM chat เช่น ChatGPT, Claude"}],
    [{k:"ax",l:"Adobe Express"},{k:"cv",l:"Canva"},{k:"az",l:"Azure AI Studio"},{k:"cg",l:"Custom GPT"},{k:"lm",l:"LLM chat"}],"เลือกเครื่องมือให้แต่ละงาน");
}};
window.HLK={en:["Generative AI","Predictive AI","Discriminative AI","Analytical AI","Multimodal AI","LLM","token","Adobe Express","Canva","Azure AI Studio","Custom GPT","privacy","security","fine-tune","Diffusion","VAE"],th:["สร้างเนื้อหาใหม่","พยากรณ์","จำแนก"]};
window.XK_BANK=[
{"sec":"AI types","q":"A marketing team asks an AI tool to write the first draft of a new project proposal. Which type of AI is this?","o":["Generative AI","Predictive AI","Discriminative AI","Analytical AI"],"a":0,"e":"• สร้างเนื้อหาใหม่ (create new content) = Generative AI","s":"Cheat sheet §1","t":"rec"},
{"sec":"AI types","q":"A utility company uses past usage records to estimate next month's electricity demand. Which type of AI fits best?","o":["Predictive AI","Generative AI","Discriminative AI","Multimodal AI"],"a":0,"e":"• estimate future จาก historical data = Predictive AI","s":"Cheat sheet §1","t":"rec"},
{"sec":"AI types","q":"An email system sorts incoming messages into \"spam\" and \"not spam\". Which type of AI is being used?","o":["Discriminative AI","Generative AI","Predictive AI","Analytical AI"],"a":0,"e":"• classify / categorize = Discriminative AI","s":"Cheat sheet §1 · เฉลยข้อ 39","t":"rec"},
{"sec":"AI types","q":"A researcher wants AI to examine survey results and find patterns and insights. Which type of AI is this?","o":["Analytical AI","Generative AI","Predictive AI","Discriminative AI"],"a":0,"e":"• examine existing data → patterns & insights = Analytical AI","s":"Cheat sheet §1 · เฉลยข้อ 39","t":"rec"},
{"sec":"AI types","q":"Which statement correctly describes Generative AI?","o":["It creates new content that did not exist before","It forecasts future numbers such as next month's sales","It sorts items into predefined categories","It retrieves existing web pages that match a query"],"a":0,"e":"• Generative = สร้างใหม่ · Predictive = พยากรณ์ · Discriminative = จัดหมวด · ดึงหน้าเว็บ = search engine","s":"เฉลยข้อ 3","t":"rec"},
{"sec":"AI types","q":"A climate scientist uses decades of data to estimate global temperatures in the year 2200. Which AI approach is this?","o":["Predictive AI","Generative AI using diffusion","Variational autoencoder (VAE)","Discriminative AI"],"a":0,"e":"• ประมาณค่าในอนาคตจากข้อมูลอดีต = Predictive\n• Diffusion และ VAE = โมเดลสร้างเนื้อหา","s":"เฉลยข้อ 34","t":"app"},
{"sec":"Multimodal","q":"Which task is an example of multimodal AI?","o":["Uploading a chart photo plus a typed question, then getting a text answer","Typing a question about a chart and receiving a longer text answer","Typing a topic and receiving a written essay with headings","Searching the web for pages about charts and reading them"],"a":0,"e":"• input 2 ชนิด (image + text) = multimodal\n• ตัวเลือกอื่นมี input เดียว หรือไม่ใช่ Generative AI","s":"เฉลยข้อ 2","t":"ana"},
{"sec":"How AI learns","q":"How does a large language model (LLM) generate text?","o":["By predicting the next token based on probability, one token at a time","By following a fixed set of rules written for every sentence","By searching a decision tree for the single correct answer","By copying complete sentences from a stored database"],"a":0,"e":"• next-token prediction ตามความน่าจะเป็น\n• ไม่ได้ใช้กฎตายตัวหรือ search tree","s":"เฉลยข้อ 21","t":"rec"},
{"sec":"How AI learns","q":"Why can the output of a text model contain mixed opinions and viewpoints?","o":["Its training data comes from the writing of a very large number of people","It is trained only on one company's official documents","It searches social media live before every answer","It is programmed to give a random opinion each time"],"a":0,"e":"• training data มาจากงานเขียนของคนจำนวนมาก → ความเห็นปะปน","s":"เฉลยข้อ 15","t":"ana"},
{"sec":"How AI learns","q":"What do image-generation models learn from during training?","o":["Pairs of images and text descriptions","Spreadsheets of monthly sales figures","Audio recordings only","Grammar rules written by linguists"],"a":0,"e":"• image model เรียนจาก image–text pairs","s":"เฉลยข้อ 15","t":"rec"},
{"sec":"How AI learns","q":"Which resource requirement is true for training large AI models?","o":["High-performance GPUs and a large amount of energy","A single laptop CPU and a few hours","No hardware, because training runs in the browser","Only a small spreadsheet of examples"],"a":0,"e":"• การฝึกต้องใช้ GPU ประสิทธิภาพสูงและพลังงานจำนวนมาก","s":"เฉลยข้อ 15","t":"rec"},
{"sec":"Models & tools","q":"Which list contains only text (language) models named in the exam objectives?","o":["OpenAI GPT, Google Gemini, Anthropic Claude, Meta LLaMA","DALL-E, Adobe Firefly, Google Gemini, Meta LLaMA","Canva, Adobe Express, OpenAI GPT, DALL-E","Azure AI Studio, Adobe Firefly, Anthropic Claude, Canva"],"a":0,"e":"• text models: GPT, Gemini, Claude, LLaMA\n• image models: DALL-E, Adobe Firefly","s":"เฉลยข้อ 11","t":"rec"},
{"sec":"Models & tools","q":"A small business owner with no design skills needs social graphics using templates and a brand kit. Which tool is the best fit?","o":["Canva","Azure AI Studio","MetaGPT","Stable Diffusion installed on a server"],"a":0,"e":"• Canva (หรือ Adobe Express) มี template, brand kit, AI ในตัว ใช้ง่าย\n• Azure = นักพัฒนา · MetaGPT = multi-agent framework · Stable Diffusion บน server ต้องติดตั้งเอง","s":"เฉลยข้อ 26","t":"app"},
{"sec":"Models & tools","q":"A team needs stylized text effects for a poster and wants posts scheduled to social media in advance. Which tool matches?","o":["Adobe Express","ChatGPT","Azure AI Studio","Meta LLaMA"],"a":0,"e":"• Adobe Express: ภาพ, ฟอนต์ (Firefly), ตั้งเวลาโพสต์\n• ChatGPT = สนทนา · Azure = เชื่อมโมเดลหลายตัว","s":"เฉลยข้อ 43","t":"app"},
{"sec":"Models & tools","q":"A company wants to interconnect a series of AI models and services into one business system. Which platform is designed for this?","o":["Azure AI Studio","Canva","Adobe Express","DALL-E"],"a":0,"e":"• Azure AI Studio = แพลตฟอร์มองค์กร เชื่อม AI หลายตัวเป็นระบบเดียว","s":"Cheat sheet §1 · เฉลยข้อ 43","t":"rec"},
{"sec":"Custom assistants","q":"An HR team answers the same policy questions every day. What is the most efficient AI solution?","o":["Create a custom assistant such as a Custom GPT with the staff handbook attached","Train a brand-new language model from scratch on the handbook","Paste the full handbook into a long prompt every single time","Use an image model to turn every policy into a picture"],"a":0,"e":"• custom assistant เก็บคำสั่ง + ไฟล์อ้างอิงไว้ถาวร\n• ไม่ต้อง retrain ซึ่งใช้ทรัพยากรมหาศาล","s":"Cheat sheet §1 · เฉลยข้อ 31","t":"app"},
{"sec":"Custom assistants","q":"What do Custom GPTs, Google Gems and Microsoft Copilots have in common?","o":["They are customized apps that save instructions and reference files for a specific task","They require retraining the base model on your own private servers","They can only generate images and cannot work with text at all","They remove the need to review or check any of their output"],"a":0,"e":"• แอปปรับแต่งเฉพาะงาน บันทึกคำสั่งและไฟล์ไว้ · ไม่ต้องฝึกโมเดลใหม่","s":"เฉลยข้อ 31","t":"rec"},
{"sec":"Choosing tools","q":"You must choose an AI tool for a task that involves customers' personal data. Which criteria should come first?","o":["Privacy and security","Lowest price","Number of templates","How often the logo changes"],"a":0,"e":"• เกณฑ์มีหลายข้อ แต่เมื่อมีข้อมูลส่วนบุคคล privacy และ security ต้องมาก่อน","s":"เฉลยข้อ 13","t":"app"},
{"sec":"Choosing tools","q":"Your team wrote a step-by-step guide for an AI tool last year. What risk should you plan for?","o":["The guide may become outdated quickly because AI tools update frequently","The guide will stay accurate because AI tools rarely change","The guide can never be updated once published","The AI tool will refuse to work with old guides"],"a":0,"e":"• เครื่องมือ AI อัปเดตถี่ → คู่มือล้าสมัยเร็ว (1.6.vii) ควรทบทวนเป็นระยะ","s":"เฉลยข้อ 14","t":"ana"}
];
