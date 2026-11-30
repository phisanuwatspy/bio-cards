window.CH={id:"c03",no:"03",
title:"Prompt Engineering",
sub:"องค์ประกอบ prompt ที่ดี · Zero-shot / Few-shot / Chain-of-thought / Prompt chaining / Self-consistency / Generate knowledge · ปรับตามผู้ฟัง · เลี่ยงอคติ",
lessons:[
{t:"Prompt ที่ดีมีอะไรบ้าง",s:"Cheat sheet §2 · เฉลยข้อ 5, 19",
pts:["Prompt ต้องอยู่ใน <b>ระดับความเฉพาะเจาะจงที่เหมาะสม</b>: บอก <b>เขียนเพื่ออะไร (purpose)</b> · <b>ให้ใคร (audience)</b> · <b>ยาวเท่าไร (length)</b> · <b>เน้นเรื่องใด / ข้อจำกัด (constraints)</b>",
"<b>Context</b> (objective 3.1.iv): AI <b>ไม่รู้บริบทของผู้ใช้</b> ต้องให้ข้อมูลเอง เช่น เวลาว่าง และข้อจำกัดทางร่างกาย ก่อนขอแผนออกกำลังกาย",
"<b>สั่งใหม่โดยไม่เพิ่มข้อมูล</b> → ได้ผล <b>เหมือนเดิม</b>",
"สูตรจำ: <b>P-A-L-C + Context</b> = Purpose · Audience · Length · Constraints + บริบทของเรา"],
an:{t:"เปรียบเทียบ",b:"Prompt = <b>ใบสั่งยา</b>: ต้องมี <b>ชื่อยา (purpose) · ผู้ป่วย (audience) · ขนาด/ระยะเวลา (length) · ข้อห้าม (constraints)</b> และ <b>ประวัติแพ้ยา (context)</b> ขาดอย่างไหน เภสัชจ่ายไม่ตรง"},
star:["หลักเลือก prompt ที่ดีในห้องสอบ: มี <b>Purpose · Audience · Length · Specific constraints</b>"],
q:[{q:"AI ให้แผนออกกำลังกายที่ไม่ตรงกับเวลาว่างของเรา ควรทำอย่างไร",o:["เพิ่มข้อมูลเวลาว่างและข้อจำกัดทางร่างกายใน prompt","กดสร้างคำตอบใหม่โดยไม่แก้ prompt เลย","สั่งให้ AI ตอบสั้นลงกว่าเดิม","เปลี่ยนไปใช้ image model แทน"],a:0,e:"AI ไม่รู้บริบท ต้องเพิ่ม context (3.1.iv)"}]},
{t:"Zero-shot · Few-shot · Chain-of-thought · Prompt chaining",s:"Cheat sheet §2 · เฉลยข้อ 12, 40",
fig:`<svg viewBox="0 0 640 170" role="img" aria-label="เทียบ zero-shot few-shot"><g font-size="14"><rect x="10" y="12" width="300" height="146" rx="12" fill="#F2EEFA" stroke="#6748AE"/><text x="24" y="38" font-weight="700" fill="#6748AE">Zero-shot</text><text x="24" y="66" fill="#1B2535">Q: red 2 + blue 1 = ?</text><text x="24" y="134" fill="#5D6B80">ไม่มีตัวอย่าง ถามเลย</text><rect x="330" y="12" width="300" height="146" rx="12" fill="#fff" stroke="#6748AE"/><text x="344" y="38" font-weight="700" fill="#6748AE">Few-shot</text><text x="344" y="66" fill="#1B2535">Q: red 1 + blue 1 = ?</text><text x="344" y="88" fill="#1B2535">A: purple   ← ตัวอย่าง</text><text x="344" y="110" fill="#1B2535">Q: red 2 + blue 1 = ?</text><text x="344" y="134" fill="#5D6B80">มีคู่ถาม–ตอบเป็นแบบให้ทำตาม</text></g></svg>`,
pts:["<b>Zero-shot</b> = สั่งตรง ๆ <b>ไม่มีตัวอย่าง</b>",
"<b>Few-shot</b> = ใส่ <b>ตัวอย่างคู่ input–output</b> (ถาม–ตอบ) ลงใน prompt ให้ AI ทำตามรูปแบบ",
"<b>Chain-of-thought</b> = สั่งให้ <b>คิดทีละขั้น</b> แสดงเหตุผลเป็นลำดับ (reason step by step)",
"<b>Prompt chaining</b> = เอา <b>output ของ prompt แรก</b> ไปเป็น <b>input ของ prompt ถัดไป</b> ต่องานเป็นทอด ๆ",
"เช็กเร็ว: มีตัวอย่างไหม? → few-shot · ขอให้คิดเป็นขั้นไหม? → CoT · ใช้ผลรอบก่อนต่อไหม? → chaining"],
an:{t:"สอนน้องทำการบ้าน",b:"ยื่นโจทย์ให้เลย = <b>zero-shot</b> · ทำให้ดู 1–2 ข้อก่อน = <b>few-shot</b> · บอกให้เขียนวิธีทำทุกบรรทัด = <b>chain-of-thought</b> · ข้อ 1 ได้คำตอบแล้วเอาไปใช้ข้อ 2 = <b>prompt chaining</b>"},
star:["พาร์ท prompt engineering <b>ออกสอบเยอะที่สุด</b> — ทั้งจับคู่คำนิยามและเลือก prompt ตามสถานการณ์"],
q:[{q:"Prompt ที่มีคู่ถาม–ตอบตัวอย่าง 1 คู่ ก่อนถามคำถามจริง คือเทคนิคใด",o:["Few-shot","Zero-shot","Chain-of-thought","Self-consistency"],a:0,e:"มีตัวอย่าง input–output = few-shot"},
{q:"ใช้ผลลัพธ์จาก prompt แรกเป็นข้อมูลตั้งต้นของ prompt ถัดไป คือข้อใด",o:["Prompt chaining","Few-shot","Zero-shot","Generate knowledge"],a:0,e:"ต่องานเป็นทอด ๆ = prompt chaining"}]},
{t:"Self-consistency · Generate knowledge",s:"Cheat sheet §2 · เฉลยข้อ 32",
pts:["<b>Self-consistency</b> = ถามคำถามเชิงเหตุผลเดิม <b>ซ้ำหลายรอบ</b> (หลายเส้นทางคิด) แล้ว <b>เลือกคำตอบที่ตรงกันมากที่สุด</b> (most common answer)",
"<b>Generate knowledge</b> = ให้โมเดล <b>ลิสต์ข้อเท็จจริงที่เกี่ยวข้องก่อน</b> (relevant facts / ความรู้พื้นฐาน) แล้วค่อยใช้ข้อมูลนั้นสรุปตอบ",
"ทั้งสองแบบช่วยให้คำตอบเชิงเหตุผลน่าเชื่อถือขึ้น แต่ <b>ยังต้องตรวจสอบ</b> กับแหล่งจริง"],
an:{t:"เปรียบเทียบ",b:"Self-consistency = <b>ถามเภสัช 5 คน แล้วเชื่อคำตอบที่คนส่วนใหญ่ตอบตรงกัน</b> · Generate knowledge = <b>เปิดตำราจดข้อมูลยาก่อน แล้วค่อยตอบคำถาม</b>"},
q:[{q:"ถามคำถามเดิมหลายรอบแล้วเลือกคำตอบที่ตรงกันมากที่สุด คือเทคนิคใด",o:["Self-consistency","Generate knowledge","Few-shot","Prompt chaining"],a:0,e:"most common answer = self-consistency"}]},
{t:"Input เพิ่มเติมที่ช่วยให้ตรงขึ้น",s:"เฉลยข้อ 17, 24",
pts:["Objective 3.2: ใส่ input เพิ่มได้หลายแบบ",
"<b>ตัวอย่าง</b> (few-shot) · <b>อภิธานศัพท์ (glossary)</b> สำหรับงานแปล · <b>เทมเพลต</b> · <b>เอกสารประกอบการค้นคว้า</b> · <b>บทสนทนาก่อนหน้าในเธรดเดียวกัน</b>",
"แนบ <b>ตัวอย่างรูปแบบ</b> ที่อยากได้ → AI ทำตามได้ตรงกว่าการบรรยายด้วยคำพูด"],
an:{t:"จำง่าย ๆ",b:"เหมือนส่งงานให้ร้านพิมพ์: แนบ <b>ไฟล์ตัวอย่าง + คำศัพท์ห้ามเปลี่ยน + แบบฟอร์ม</b> ไปด้วย ร้านจะทำออกมาตรงใจ"},
q:[{q:"แปลเอกสารที่มีศัพท์เฉพาะของบริษัท ควรแนบ input ใดเพิ่ม",o:["Glossary อภิธานศัพท์","ภาพโลโก้บริษัท","ไฟล์เสียง","ไม่ต้องแนบอะไร"],a:0,e:"glossary ช่วยให้แปลศัพท์เฉพาะถูก (3.2)"}]},
{t:"ปรับ prompt ให้เหมาะกับผู้ฟัง",s:"Cheat sheet §2 · เฉลยข้อ 22, 33",
pts:["ผู้ฟัง <b>ไม่มีพื้นฐานเทคนิค</b> (non-technical) + งานนำเสนอ → prompt ต้องสั่ง <b>ใช้ภาษาง่าย (simpler language) พร้อมภาพประกอบและตัวอย่าง (visual aids and examples)</b>",
"การ <b>สรุปอย่างเดียว</b> ยังคงศัพท์เทคนิคไว้ → ไม่พอ",
"เด็ก <b>วัยประถม</b>: “<b>Avoid complex language and give concrete examples</b>” ดีที่สุด",
"ตัวลวง: “make it simpler” / “shorter” <b>กว้างเกินไป</b> · “young children” <b>ไม่ตรงกลุ่ม</b> เด็กวัยประถม",
"Prompt ที่ได้ผล = <b>ระบุวิธีปรับให้ชัด</b> ไม่ใช่แค่บอกให้ “ดีขึ้น”"],
an:{t:"เทียบกับการให้คำปรึกษายา",b:"อธิบายยาให้ <b>เภสัชด้วยกัน</b> ใช้ศัพท์ได้ · อธิบายให้ <b>คุณยาย</b> ต้องใช้คำง่าย + ให้ดูเม็ดยาจริง + ยกตัวอย่าง “กินหลังข้าวเช้า”"},
star:["รายงานเทคนิค → ผู้ฟัง non-technical: เลือก prompt ที่มี <b>simpler language + visual aids + examples</b>"],
q:[{q:"ต้องอธิบายรายงานความปลอดภัยไซเบอร์ให้พนักงานที่ไม่มีพื้นฐานเทคนิค prompt ใดดีที่สุด",o:["ใช้ภาษาง่าย พร้อมภาพประกอบและตัวอย่าง","สรุปรายงานให้สั้นลงอย่างเดียว","ใส่ศัพท์เทคนิคให้ครบทุกคำ","บอก AI ว่าทำให้ดีขึ้น"],a:0,e:"non-technical → simple language + visuals + examples"}]},
{t:"Prompt ที่ไม่ลำเอียง",s:"Cheat sheet §2 · เฉลยข้อ 42",
pts:["ต้องการ <b>unbiased summary</b> → ใช้คำเป็นกลาง เช่น <b>key findings</b>, <b>significant insights</b>",
"หรืออ้างอิง <b>งานวิจัยอิสระของบุคคลที่สาม (independent 3rd-party research)</b>",
"<b>ห้ามเลือก</b> prompt ที่อ้างอิงมุมมองของ <b>ฝ่ายที่มีส่วนได้เสียฝ่ายเดียว</b> เช่น “<b>as stated by the utility company</b>” → สรุปออกมามีอคติ"],
an:{t:"จำง่าย ๆ",b:"ถามว่ายาไหนดีที่สุด แล้วอ้าง <b>แค่โบรชัวร์ของบริษัทยาเจ้าของยา</b> = ลำเอียง · ต้องดู <b>งานวิจัยอิสระ</b> ด้วย"},
q:[{q:"Prompt ใดน่าจะได้สรุปที่ลำเอียงที่สุด",o:["Summarize the benefits as stated by the utility company","Summarize the key findings","Summarize significant insights from independent research","List the main findings neutrally"],a:0,e:"อ้างฝ่ายที่มีส่วนได้เสียฝ่ายเดียว = biased"}]}
],
lab(host){
  const {$,$$,esc}=AP;
  host.innerHTML=`<div class="lab-h"><h2>ลองเล่น: เขียน prompt ให้คม</h2><p>ประกอบ prompt ทีละส่วน แยกเทคนิค แล้วจับ prompt ที่ลำเอียง</p></div>
  <div class="card" id="pb"><h3 style="font-size:19px;margin-bottom:10px">1 · ประกอบ prompt ทีละส่วน</h3>
   <p class="muted" style="font-size:14.5px;margin-bottom:10px">แตะเพื่อเพิ่ม/ลบส่วนประกอบ ดูว่า prompt ชัดขึ้นอย่างไร</p>
   <div class="row" id="pbB" style="gap:8px;flex-wrap:wrap"></div>
   <div class="stage" style="margin-top:12px;padding:14px 16px;font-size:16px;line-height:1.65" id="pbT"></div>
   <div style="margin-top:10px;height:10px;border-radius:6px;background:#E6E1F2;overflow:hidden"><i id="pbM" style="display:block;height:100%;width:0;background:var(--a);transition:width .3s"></i></div>
   <p id="pbS" style="font-size:14px;margin-top:6px"></p></div>
  <div class="card" id="tq"><h3 style="font-size:19px;margin-bottom:10px">2 · Prompt นี้ใช้เทคนิคอะไร</h3></div>
  <div class="card" id="bi"><h3 style="font-size:19px;margin-bottom:10px">3 · เป็นกลาง หรือ ลำเอียง</h3></div>`;
  const PARTS=[["p","Purpose","Write a one-page handout explaining how to take antibiotics correctly"],["a","Audience","for elderly patients with no medical background"],["l","Length","in about 150 words"],["c","Constraints","use simple language, one example, and bullet points"],["x","Context","Our pharmacy serves a rural community; most patients take 3–5 medicines a day."]];
  const on=new Set(["p"]);const B=$("#pbB",host);
  B.innerHTML=PARTS.map(p=>`<button type="button" class="btn" data-k="${p[0]}" aria-pressed="false" style="min-height:40px;padding:6px 14px">${p[1]}</button>`).join("");
  const upd=()=>{$$("button",B).forEach(b=>{const o=on.has(b.dataset.k);b.setAttribute("aria-pressed",o);b.style.background=o?"var(--a)":"";b.style.color=o?"#fff":"";b.style.borderColor=o?"var(--a)":"";});
    const txt=PARTS.filter(p=>on.has(p[0])).map(p=>`<span style="background:color-mix(in srgb,var(--a) 10%,#fff);border-radius:6px;padding:1px 4px">${esc(p[2])}</span>`).join(" ");
    $("#pbT",host).innerHTML=txt||'<span class="muted">ยังไม่มี prompt</span>';
    const n=on.size;$("#pbM",host).style.width=(n/5*100)+"%";
    $("#pbS",host).innerHTML=n<=1?"กว้างเกินไป: AI ต้องเดาเองว่าเขียนให้ใคร ยาวแค่ไหน":n<4?"ดีขึ้น: ยังขาด "+PARTS.filter(p=>!on.has(p[0])).map(p=>"<b>"+p[1]+"</b>").join(" · "):n<5?"เกือบครบ: เพิ่ม "+PARTS.filter(p=>!on.has(p[0])).map(p=>"<b>"+p[1]+"</b>").join(" ")+" อีกนิด":"ครบ: Purpose · Audience · Length · Constraints + Context";};
  $$("button",B).forEach(b=>b.onclick=()=>{const k=b.dataset.k;on.has(k)?on.delete(k):on.add(k);upd();});upd();
  AP.classify($("#tq",host),[
    {t:"“Summarize this article.” (ไม่มีตัวอย่าง)",k:"z",e:"สั่งตรง ๆ ไม่มีตัวอย่าง"},
    {t:"“Q: red 1 + blue 1? A: purple. Q: red 2 + blue 1? A: …”",k:"f",e:"มีคู่ถาม–ตอบตัวอย่าง"},
    {t:"“Solve this dosage problem and explain each step.”",k:"c",e:"ให้คิดทีละขั้น"},
    {t:"“Use the outline you just wrote to draft section 1.”",k:"ch",e:"output รอบก่อน → input รอบนี้"},
    {t:"ถามโจทย์คิดเลขเดิม 5 รอบ แล้วเลือกคำตอบที่ซ้ำกันมากที่สุด",k:"s",e:"most common answer"},
    {t:"“First list the relevant facts about vitamin D, then answer the question.”",k:"g",e:"สร้างความรู้พื้นฐานก่อนตอบ"}],
    [{k:"z",l:"Zero-shot"},{k:"f",l:"Few-shot"},{k:"c",l:"Chain-of-thought"},{k:"ch",l:"Prompt chaining"},{k:"s",l:"Self-consistency"},{k:"g",l:"Generate knowledge"}],"เลือกเทคนิคให้แต่ละ prompt");
  AP.classify($("#bi",host),[
    {t:"Summarize the key findings of the report",k:"n",e:"คำเป็นกลาง"},
    {t:"Summarize significant insights from independent third-party research",k:"n",e:"แหล่งอิสระ"},
    {t:"Summarize the benefits of the new dam as stated by the utility company",k:"b",e:"อ้างฝ่ายที่มีส่วนได้เสียฝ่ายเดียว"},
    {t:"Explain why the company's product is the best choice",k:"b",e:"ตั้งธงไว้ก่อน"}],
    [{k:"n",l:"เป็นกลาง"},{k:"b",l:"ลำเอียง"}],"เลือกว่า prompt ไหนให้สรุปที่ไม่ลำเอียง");
}};
window.HLK={en:["Zero-shot","Few-shot","Chain-of-thought","Prompt chaining","Self-consistency","Generate knowledge","Purpose","Audience","Length","Context","glossary","template","key findings","independent"],th:["ภาษาง่าย","ภาพประกอบ"]};
window.XK_BANK=[
{"sec":"Prompt elements","q":"Which prompt is written at an appropriate level of specificity?","o":["Write a 200-word welcome email for new pharmacy interns that focuses on safety rules","Write an email to the new interns about the pharmacy","Write something about pharmacy safety for anyone to read","Write a very good email that everyone in the team will like"],"a":0,"e":"• prompt ที่ดีบอก purpose · audience · length · focus\n• ตัวเลือกอื่นกว้างเกินไป","s":"เฉลยข้อ 5","t":"ana"},
{"sec":"Prompt elements","q":"An AI tool gives a workout plan that ignores the user's schedule and injury. What should the user do next?","o":["Add their free time and physical limitations to the prompt","Regenerate the same prompt until it changes","Ask the AI to make the plan shorter","Switch to an image-generation tool"],"a":0,"e":"• AI ไม่รู้บริบท ต้องให้ context (3.1.iv)\n• สั่งใหม่โดยไม่เพิ่มข้อมูล ได้ผลเหมือนเดิม","s":"เฉลยข้อ 19","t":"app"},
{"sec":"Prompt elements","q":"Which set lists the elements of an effective prompt?","o":["Purpose, audience, length and specific constraints","Font, colour, logo and background","Model size, GPU type and energy use","Price, brand and download speed"],"a":0,"e":"• องค์ประกอบที่ต้องมี: Purpose · Audience · Length · Specific constraints","s":"Cheat sheet §2","t":"rec"},
{"sec":"Techniques","q":"A prompt contains one example question with its answer, then asks a new question in the same format. Which technique is used?","o":["Few-shot","Zero-shot","Chain-of-thought","Self-consistency"],"a":0,"e":"• ใส่ตัวอย่างคู่ถาม–ตอบให้ทำตามรูปแบบ = few-shot\n• Self-consistency = ถามหลายรอบแล้วเลือกคำตอบที่ตรงกันมากที่สุด","s":"เฉลยข้อ 12","t":"rec"},
{"sec":"Techniques","q":"\"Translate this sentence into French.\" — no examples are given. Which technique is this?","o":["Zero-shot","Few-shot","Prompt chaining","Generate knowledge"],"a":0,"e":"• สั่งตรง ๆ ไม่มีตัวอย่าง = zero-shot","s":"Cheat sheet §2 · เฉลยข้อ 40","t":"rec"},
{"sec":"Techniques","q":"Which prompt uses chain-of-thought prompting?","o":["Calculate the total dose and explain your reasoning step by step","Calculate the total dose","Here is one solved example; now solve this one","Use the answer from the last prompt as your input"],"a":0,"e":"• ให้คิด/แสดงเหตุผลทีละขั้น = chain-of-thought","s":"เฉลยข้อ 40","t":"rec"},
{"sec":"Techniques","q":"A writer asks AI for an outline, then pastes that outline into a second prompt to draft the first section. Which technique is this?","o":["Prompt chaining","Few-shot","Self-consistency","Zero-shot"],"a":0,"e":"• output ของ prompt แรก → input ของ prompt ถัดไป = prompt chaining","s":"Cheat sheet §2 · เฉลยข้อ 40","t":"app"},
{"sec":"Techniques","q":"Q: equal parts red and blue? A: purple. Q: two parts red and one part blue? A: … Which type of prompt is this?","o":["Few-shot","Chain-of-thought","Self-consistency","Zero-shot"],"a":0,"e":"• มีคู่ถาม–ตอบตัวอย่าง 1 คู่ก่อนคำถามจริง = few-shot\n• ไม่ได้ให้คิดทีละขั้น และไม่ได้ถามหลายรอบ","s":"แบบฝึก 3.3.i","t":"ana"},
{"sec":"Techniques","q":"A user asks the same reasoning question several times and keeps the answer that appears most often. Which technique is this?","o":["Self-consistency","Generate knowledge","Prompt chaining","Zero-shot"],"a":0,"e":"• ถามซ้ำหลายเส้นทางแล้วเลือกคำตอบที่ตรงกันมากที่สุด = self-consistency","s":"เฉลยข้อ 32","t":"rec"},
{"sec":"Techniques","q":"\"First list the relevant facts about how vaccines work, then use them to answer the question.\" Which technique is this?","o":["Generate knowledge","Self-consistency","Few-shot","Prompt chaining"],"a":0,"e":"• ให้สร้างความรู้พื้นฐานก่อนแล้วจึงตอบ = generate knowledge","s":"Cheat sheet §2 · เฉลยข้อ 32","t":"rec"},
{"sec":"Additional inputs","q":"Which is NOT one of the additional inputs listed in objective 3.2?","o":["A random image unrelated to the task","Examples of the desired output","A glossary for translation","Earlier conversation in the same thread"],"a":0,"e":"• input เพิ่มตาม 3.2: ตัวอย่าง · glossary · template · เอกสารค้นคว้า · บทสนทนาก่อนหน้าในเธรด","s":"เฉลยข้อ 17","t":"ana"},
{"sec":"Additional inputs","q":"A translator must keep company-specific terms consistent. Which extra input helps most?","o":["A glossary of the company's terms","A longer list of adjectives","A photo of the office","A request to answer faster"],"a":0,"e":"• glossary สำหรับงานแปล (3.2)","s":"เฉลยข้อ 17","t":"app"},
{"sec":"Audience","q":"You must present a technical security report to a non-technical audience. Which prompt is best?","o":["Rewrite it in simpler language with visual aids and examples for the slides","Summarize the report so the presentation is shorter","Add more technical detail so the report looks complete","Translate the report into another language for the slides"],"a":0,"e":"• ผู้ฟังไม่มีพื้นฐาน → ภาษาง่าย + ภาพ + ตัวอย่าง\n• สรุปอย่างเดียวยังคงศัพท์เทคนิค","s":"Cheat sheet §2 · เฉลยข้อ 33","t":"app"},
{"sec":"Audience","q":"An AI explanation of photosynthesis is too hard for primary-school students. Which follow-up prompt is most effective?","o":["Avoid complex language and give concrete examples","Make it simpler for the students","Make the whole explanation shorter","Rewrite the explanation for young children"],"a":0,"e":"• ระบุวิธีปรับให้ชัด: เลี่ยงภาษาซับซ้อน + ตัวอย่างรูปธรรม\n• simpler / shorter กว้างเกินไป · young children ไม่ตรงวัยประถม","s":"เฉลยข้อ 22","t":"ana"},
{"sec":"Bias","q":"You want an unbiased summary of a report about a new power plant. Which prompt should you AVOID?","o":["Summarize the benefits as stated by the utility company","Summarize the key findings of the report","Summarize significant insights from the report","Summarize independent third-party research on the plant"],"a":0,"e":"• อ้างฝ่ายที่มีส่วนได้เสียแหล่งเดียว → สรุปมีอคติ\n• key findings / independent research เป็นกลางกว่า","s":"Cheat sheet §2 · เฉลยข้อ 42","t":"app"},
{"sec":"Bias","q":"Which wording makes a summary prompt more neutral?","o":["Key findings from independent third-party research","The company's own view of its success","Reasons the product is the best","Arguments from one side only"],"a":0,"e":"• คำเป็นกลาง (key findings) + แหล่งอิสระ = unbiased","s":"Cheat sheet §2","t":"rec"}
];
