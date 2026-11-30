window.CH={id:"c04",no:"04",
title:"Limitations, Ethics &amp; Law",
sub:"ข้อจำกัดของ Generative AI · hallucination และการตรวจข้อเท็จจริง · ML lifecycle กับ bias · privacy · ความรับผิดชอบ · สิทธิบัตร · ผลต่อสังคมและงาน",
lessons:[
{t:"ข้อจำกัดของ Generative AI",s:"Cheat sheet §4 · เฉลยข้อ 36",
pts:["ผลลัพธ์ <b>เชื่อถือไม่ได้ทั้งหมด</b>: มี <b>bias</b> · <b>ข้อมูลผิด (misinformation)</b> · <b>hallucination</b>",
"ต้องใช้ <b>พลังประมวลผล</b> และ <b>อินเทอร์เน็ต</b>",
"บทสนทนา <b>อาจถูกใช้ฝึกโมเดล</b>",
"<b>ไม่มีมาตรฐานกลาง</b> · ผลลัพธ์ <b>ไม่คงเส้นคงวา</b> (ถามซ้ำได้ไม่เหมือนเดิม) · <b>เปลี่ยนเร็ว</b>"],
an:{t:"เปรียบเทียบ",b:"Generative AI = <b>นักศึกษาฝึกงานที่เก่งและพูดคล่อง</b> แต่บางทีมั่นใจในเรื่องที่ผิด และตอบคำถามเดิมไม่เหมือนกันทุกครั้ง — <b>เภสัชต้องเซ็นตรวจก่อนจ่ายเสมอ</b>"},
star:["ข้อจำกัดที่ออกสอบบ่อย: <b>Hallucinations</b> และ <b>Data privacy &amp; training</b>"],
q:[{q:"ข้อใดเป็นข้อจำกัดของ Generative AI",o:["ถามซ้ำแล้วได้ผลลัพธ์ไม่คงเส้นคงวา","ไม่ต้องใช้พลังประมวลผลเลย","ผลลัพธ์ถูกต้อง 100% เสมอ","มีมาตรฐานกลางที่ทุกเครื่องมือใช้เหมือนกัน"],a:0,e:"ผลลัพธ์ไม่คงเส้นคงวาเป็นข้อจำกัดหนึ่ง"}]},
{t:"Hallucination · ตรวจข้อเท็จจริง",s:"Cheat sheet §4 · เฉลยข้อ 4, 23, 25",
pts:["<b>Hallucination</b> = AI สร้าง <b>ข้อมูลเท็จหรือแหล่งอ้างอิงปลอม</b> ที่ <b>ดูสมจริงและน่าเชื่อถือมาก</b>",
"<b>คำยืนยันของ AI เองไม่ใช่หลักฐาน</b> (ถาม AI ว่า “อ้างอิงนี้มีจริงไหม” ไม่นับ)",
"ต้องตรวจกับ <b>แหล่งภายนอกที่อิสระและเชื่อถือได้</b>: ฐานข้อมูลวิชาการ · search engine · หนังสือประวัติศาสตร์",
"<b>ห้ามใช้ AI ตัวเดิมหรือตัวอื่นตรวจแทน</b> เพราะก็มี hallucination ได้",
"พบอ้างอิงที่ไม่มีอยู่จริง → <b>ตัดทิ้ง</b> แล้วหา <b>แหล่งจริงที่ตรวจสอบได้</b> มาแทน"],
an:{t:"เทียบกับร้านยา",b:"มีคนบอกว่า “ยานี้มีงานวิจัยรับรอง” — เภสัชไม่ถามคนพูดซ้ำว่าจริงไหม แต่ <b>ไปเปิด PubMed / ตำรา</b> ดูเอง"},
star:["เจออ้างอิงปลอม → ตัดทิ้ง + หาแหล่งจริง · ตรวจกับแหล่งภายนอก <b>ห้ามใช้ AI อีกตัว</b>"],
q:[{q:"วิธีใดตรวจข้อเท็จจริงจาก AI ได้น่าเชื่อถือที่สุด",o:["ตรวจกับฐานข้อมูลวิชาการหรือหนังสือ","ถาม AI ตัวเดิมว่าแน่ใจหรือไม่","ถาม AI อีกตัวหนึ่งให้ช่วยยืนยัน","เชื่อเพราะคำตอบดูมั่นใจมาก"],a:0,e:"ใช้แหล่งภายนอกที่อิสระ"}]},
{t:"ML lifecycle กับ bias",s:"Cheat sheet §3 · เฉลยข้อ 6",
fig:`<svg viewBox="0 0 640 120" role="img" aria-label="4 ขั้นของ ML lifecycle"><g font-size="14" text-anchor="middle"><rect x="6" y="30" width="140" height="54" rx="12" fill="#F7E8EE" stroke="#A83A5E"/><text x="76" y="54" font-weight="700" fill="#A83A5E">1 Collection</text><text x="76" y="74" fill="#1B2535">เก็บข้อมูล</text><rect x="168" y="30" width="140" height="54" rx="12" fill="#F7E8EE" stroke="#A83A5E"/><text x="238" y="54" font-weight="700" fill="#A83A5E">2 Labeling</text><text x="238" y="74" fill="#1B2535">ติดป้าย</text><rect x="330" y="30" width="140" height="54" rx="12" fill="#F7E8EE" stroke="#A83A5E"/><text x="400" y="54" font-weight="700" fill="#A83A5E">3 Training</text><text x="400" y="74" fill="#1B2535">ให้น้ำหนัก</text><rect x="492" y="30" width="140" height="54" rx="12" fill="#F7E8EE" stroke="#A83A5E"/><text x="562" y="54" font-weight="700" fill="#A83A5E">4 Deployment</text><text x="562" y="74" fill="#1B2535">ใช้งานจริง</text></g><g stroke="#A83A5E" stroke-width="2"><path d="M148 57h16M310 57h16M472 57h16"/></g></svg>`,
pts:["<b>1 · Data collection</b>: เก็บข้อมูลไม่ครบ เช่น เซนเซอร์เก็บ <b>เฉพาะตอนกลางวัน</b>",
"<b>2 · Data labeling</b>: ติดป้ายกำกับ / <b>tokenizing เฉพาะบางวัตถุ</b> เช่น ป้ายจราจรบางประเภท",
"<b>3 · Model training</b>: ปรับ <b>น้ำหนัก (weighting)</b> ต่างกัน เช่น ให้น้ำหนักตาม <b>ส่วนสูงของคนเดินเท้า</b>",
"<b>4 · Deployment</b>: <b>ทดสอบเมืองเดียว</b> แต่นำไปใช้จริง <b>ทุกพื้นที่</b>"],
an:{t:"เทียบกับการทดลองยา",b:"Collection = <b>เก็บอาสาสมัครแค่ผู้ชาย</b> · Labeling = <b>บันทึกผลข้างเคียงแค่บางชนิด</b> · Training = <b>ให้น้ำหนักผลบางกลุ่มมากเกิน</b> · Deployment = <b>ทดลองในไทย แต่ขายทั่วโลกทันที</b>"},
star:["ระวังโจทย์จับคู่ความผิดพลาด/อคติของข้อมูลเข้ากับ 4 ขั้น: กลางวันอย่างเดียว · ติดป้ายบางวัตถุ · น้ำหนักส่วนสูง · ทดสอบเมืองเดียว"],
q:[{q:"ทดสอบรถไร้คนขับในเมืองเดียว แต่ขายใช้ทั่วประเทศ เป็น bias ที่ขั้นใด",o:["Deployment","Data collection","Data labeling","Model training"],a:0,e:"นำไปใช้เกินขอบเขตที่ทดสอบ = deployment"},
{q:"ให้น้ำหนักความสูงของคนเดินเท้าต่างกันระหว่างเรียนรู้ เป็นขั้นใด",o:["Model training","Data collection","Deployment","Data labeling"],a:0,e:"weighting ระหว่างเรียนรู้ = model training"}]},
{t:"Privacy · ข้อมูลถูกใช้ฝึกโมเดล",s:"Cheat sheet §4 · เฉลยข้อ 30",
pts:["บทสนทนาและเนื้อหาที่มนุษย์สร้าง <b>อาจถูกนำไปใช้ฝึกโมเดลโดยอัตโนมัติ</b> (model training)",
"ป้องกันข้อมูลลับ: เข้าไป <b>ตั้งค่าความเป็นส่วนตัว</b> แล้ว <b>opt out of model training</b> (objective 4.3.v)",
"ต้อง <b>ตรวจการตั้งค่าของแต่ละเครื่องมือเอง</b> — แต่ละเจ้าไม่เหมือนกัน"],
an:{t:"จำง่าย ๆ",b:"เหมือนกรอกแบบสอบถามที่ร้านยา: ถ้าไม่ <b>ติ๊กช่อง “ไม่ยินยอมให้นำข้อมูลไปใช้”</b> ข้อมูลอาจถูกนำไปใช้ต่อ"},
q:[{q:"ต้องการไม่ให้ข้อมูลลับของบริษัทถูกใช้ฝึกโมเดล ควรทำอย่างไร",o:["ตั้งค่า opt out of model training","ลบประวัติแชตหลังใช้เสร็จเท่านั้น","ใช้ AI เฉพาะตอนกลางคืน","เปลี่ยนภาษาที่ใช้พิมพ์ prompt"],a:0,e:"opt out (4.3.v) และตรวจการตั้งค่าเอง"}]},
{t:"ใครรับผิดชอบ · หมิ่นประมาท",s:"Cheat sheet §4 · เฉลยข้อ 8, 18, 29",
pts:["<b>มนุษย์ผู้ใช้ / ผู้เผยแพร่ (human publisher/user)</b> รับผิดชอบทางกฎหมายและจริยธรรมต่อสิ่งที่ตนสร้างและเผยแพร่ — <b>ไม่ใช่</b> ตัว AI หรือบริษัทผู้พัฒนา (objective 4.4)",
"AI ต้องมี <b>มนุษย์กำกับดูแล (human oversight)</b> เสมอ เพื่อไม่ให้ข้อมูลผิดแพร่ออกไปจนเกิด <b>ความเสียหายทางการเงินหรือกฎหมาย</b>",
"เผยแพร่ <b>เนื้อหาเท็จที่ทำให้ผู้อื่นเสียชื่อเสียง</b> = <b>หมิ่นประมาท (defamation)</b> แม้จะใช้ AI ทำ",
"สร้าง <b>เนื้อหาอันตราย</b> หรือ <b>deepfake ของบุคคลจริง</b> → อาจนำไปสู่ <b>คดีแพ่งหรืออาญา</b>"],
an:{t:"เทียบกับร้านยา",b:"เครื่องนับเม็ดยานับผิด แต่ <b>เภสัชเป็นคนเซ็นจ่ายยา</b> — ความรับผิดชอบอยู่ที่คนเซ็น ไม่ใช่เครื่อง"},
star:["ผู้รับผิดชอบ = <b>มนุษย์ผู้ใช้/ผู้เผยแพร่</b> ไม่ใช่ AI หรือบริษัทผู้พัฒนา"],
q:[{q:"ใช้ AI เขียนบทความเท็จทำให้คนอื่นเสียชื่อเสียงแล้วโพสต์ ใครต้องรับผิดชอบ",o:["ผู้ใช้ที่เผยแพร่","ตัว AI","บริษัทผู้พัฒนา AI เท่านั้น","ไม่มีใครต้องรับผิดชอบ"],a:0,e:"ผู้ใช้รับผิดชอบสิ่งที่ตนสร้างและเผยแพร่"}]},
{t:"สิทธิบัตรกับ AI",s:"Cheat sheet §4 · เฉลยข้อ 37",
pts:["กรณีศาลฎีกา UK: <b>AI เป็นผู้ประดิษฐ์ (sole inventor) ไม่ได้</b>",
"ขอสิทธิบัตรได้เมื่อ <b>มนุษย์เป็นผู้คิดค้นหลัก</b> และใช้ AI เป็นแค่ <b>เครื่องมือช่วยแก้ความคลาดเคลื่อนในแบบที่ออกแบบเอง</b> (correct inaccuracies in your existing design)",
"ถ้าให้ <b>AI คิดหรือออกแบบผลิตภัณฑ์ใหม่ให้</b> → AI เป็นผู้ประดิษฐ์หลัก → <b>ศาลไม่รับ</b>"],
an:{t:"เปรียบเทียบ",b:"คุณ <b>คิดสูตรยาเอง</b> แล้วใช้เครื่องคิดเลขช่วยเช็กตัวเลข = สูตรเป็นของคุณ · ถ้า <b>ให้เครื่องคิดสูตรทั้งหมด</b> = ไม่ใช่ผลงานคุณ"},
q:[{q:"กรณีใดยื่นจดสิทธิบัตรได้",o:["ใช้ AI แก้จุดคลาดเคลื่อนในแบบที่เราออกแบบเอง","ให้ AI ออกแบบผลิตภัณฑ์ใหม่ทั้งหมด","ให้ AI คิดไอเดียสิ่งประดิษฐ์","ให้ AI สร้างแบบแปลนตั้งแต่ต้น"],a:0,e:"มนุษย์ต้องเป็นผู้คิดค้นหลัก"}]},
{t:"ผลต่อสังคม · งาน · การศึกษา",s:"Cheat sheet §4 · เฉลยข้อ 1, 10, 27",
pts:["<b>ผลบวก</b>: ใช้ AI <b>ทำความเข้าใจผู้อื่น</b> และ <b>ระดมไอเดีย</b>",
"<b>ผลลบ</b>: ใช้ <b>deepfake</b> เพื่อ <b>ชักจูงความเห็นสาธารณะ</b>",
"Objective 4.5.ii: AI <b>สร้างงานใหม่ที่แตกต่างไปจากเดิม</b> (transform and create new jobs) — ไม่ได้ทำลายงานทั้งหมด",
"<b>ความกลัวว่า AI จะแย่งงาน</b> = ผลกระทบด้านลบ · AI <b>ไม่ได้แทนที่การติดต่อระหว่างคน</b>",
"ในการศึกษา: <b>การส่งงานที่ไม่ได้ทำเองเกิดขึ้นจริง</b> · การลดตำแหน่งครู <b>ยังเป็นความกังวล</b> · แต่ AI <b>ไม่ได้ทำให้งานคุณภาพต่ำลงเสมอไป</b>"],
an:{t:"เทียบกับวงการยา",b:"ตู้จ่ายยาอัตโนมัติไม่ได้ทำให้เภสัชหายไป แต่ <b>ย้ายงานเภสัชไปเน้นให้คำปรึกษา</b> และเกิดงานใหม่ เช่น ดูแลระบบยา"},
q:[{q:"ข้อใดตรงกับ objective 4.5.ii เรื่องผลต่องาน",o:["AI สร้างงานใหม่ที่แตกต่างไปจากเดิม","AI จะแทนที่งานของมนุษย์ทั้งหมด","AI แทนที่การติดต่อระหว่างคน","AI ไม่มีผลต่องานเลย"],a:0,e:"transform and create new jobs"}]}
],
lab(host){
  const {$,$$}=AP;
  host.innerHTML=`<div class="lab-h"><h2>ลองเล่น: ใช้ AI อย่างรับผิดชอบ</h2><p>จับ bias ใน ML lifecycle เดินตามขั้นตรวจอ้างอิงปลอม แล้วตัดสินว่าจดสิทธิบัตรได้ไหม</p></div>
  <div class="card" id="ml"><h3 style="font-size:19px;margin-bottom:10px">1 · Bias นี้เกิดที่ขั้นไหน</h3></div>
  <div class="card" id="fc"><h3 style="font-size:19px;margin-bottom:10px">2 · เจออ้างอิงน่าสงสัย ทำอย่างไร</h3><div class="stage"><svg viewBox="0 0 680 230" id="fcS"></svg></div></div>
  <div class="card" id="pt"><h3 style="font-size:19px;margin-bottom:10px">3 · จดสิทธิบัตรได้ไหม</h3></div>
  <div class="card" id="im"><h3 style="font-size:19px;margin-bottom:10px">4 · ผลบวก หรือ ผลลบ</h3></div>`;
  AP.classify($("#ml",host),[
    {t:"เซนเซอร์เก็บภาพถนนเฉพาะตอนกลางวัน",k:"c",e:"ข้อมูลไม่ครบตั้งแต่ตอนเก็บ"},
    {t:"ติดป้ายกำกับให้ป้ายจราจรแค่บางประเภท",k:"l",e:"tokenizing / labeling เฉพาะบางวัตถุ"},
    {t:"ให้น้ำหนักความสูงของคนเดินเท้าระหว่างเรียนรู้",k:"t",e:"weighting ระหว่าง training"},
    {t:"ทดสอบระบบในเมืองเดียว แต่ขายใช้ทุกพื้นที่",k:"d",e:"ใช้เกินขอบเขตที่ทดสอบ"}],
    [{k:"c",l:"Collection"},{k:"l",l:"Labeling"},{k:"t",l:"Training"},{k:"d",l:"Deployment"}],"เลือกขั้นของ ML lifecycle");
  const S=$("#fcS",host);
  const BX=[["AI ให้อ้างอิง","บทความที่ดูน่าเชื่อ",20],["ห้ามเชื่อคำยืนยันของ AI","ถาม AI ซ้ำ ≠ หลักฐาน",185],["ค้นแหล่งภายนอก","academic database · search",350],["ไม่มีจริง → ตัดทิ้ง","หาแหล่งจริงแทน",515]];
  const draw=i=>{let g=`<defs><marker id="fa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#5D6B80"/></marker></defs>`;
    BX.forEach((b,k)=>{const on=k<=i,cur=k===i;g+=`<rect x="${b[2]}" y="40" width="148" height="78" rx="12" fill="${cur?"#F7E8EE":"#fff"}" stroke="${on?"#A83A5E":"#DCE3EE"}" stroke-width="2"/><text x="${b[2]+74}" y="72" text-anchor="middle" font-size="14" font-weight="700" fill="${on?"#A83A5E":"#9AA5B5"}">${b[0]}</text><text x="${b[2]+74}" y="96" text-anchor="middle" font-size="12.5" fill="${on?"#1B2535":"#9AA5B5"}">${b[1]}</text>`;if(k<3)g+=`<path d="M${b[2]+150} 79h12" stroke="#5D6B80" stroke-width="2" marker-end="url(#fa)"/>`;});
    g+=`<text x="340" y="170" text-anchor="middle" font-size="15" fill="#1B2535">${["Hallucination = ข้อมูล/อ้างอิงปลอมที่ดูสมจริงมาก","AI ตัวเดิมหรือตัวอื่นก็อาจผิดซ้ำได้","ใช้แหล่งที่อิสระและเชื่อถือได้","ผู้ใช้รับผิดชอบสิ่งที่เผยแพร่"][i]}</text>`;S.innerHTML=g;};
  AP.steps($("#fc",host),[
    {t:"AI ให้แหล่งอ้างอิง",b:"ชื่อบทความ ผู้แต่ง ปี ครบถ้วน ดูน่าเชื่อถือมาก"},
    {t:"อย่าถาม AI ว่าจริงไหม",b:"คำยืนยันของ AI เองไม่ใช่หลักฐาน และ AI อีกตัวก็มี hallucination ได้"},
    {t:"ตรวจกับแหล่งภายนอก",b:"ฐานข้อมูลวิชาการ · search engine · หนังสือ"},
    {t:"ไม่พบจริง → ตัดทิ้ง",b:"แล้วหาแหล่งจริงที่ตรวจสอบได้มาแทน ก่อนเผยแพร่"}],draw);
  AP.classify($("#pt",host),[
    {t:"ออกแบบเครื่องมือเอง แล้วใช้ AI แก้จุดคลาดเคลื่อนในแบบ",k:"y",e:"มนุษย์เป็นผู้คิดค้นหลัก AI เป็นแค่เครื่องมือ"},
    {t:"ให้ AI ออกแบบผลิตภัณฑ์ใหม่ทั้งหมด",k:"n",e:"AI เป็นผู้ประดิษฐ์หลัก"},
    {t:"ให้ AI คิดไอเดียสิ่งประดิษฐ์ใหม่ แล้วยื่นในชื่อเรา",k:"n",e:"แนวคิดไม่ใช่ของมนุษย์"},
    {t:"ให้ AI สร้างแบบแปลนสินค้าใหม่ตั้งแต่ต้น",k:"n",e:"AI ออกแบบ = ศาลไม่รับ"}],
    [{k:"y",l:"ได้ ✓"},{k:"n",l:"ไม่ได้ ✗"}],"ตามแนวคำพิพากษาศาลฎีกา UK");
  AP.classify($("#im",host),[
    {t:"ใช้ AI ช่วยทำความเข้าใจมุมมองของผู้อื่น",k:"p"},
    {t:"ใช้ AI ระดมไอเดียสำหรับโครงการ",k:"p"},
    {t:"ใช้ deepfake ชักจูงความเห็นสาธารณะ",k:"n"},
    {t:"นักเรียนส่งงานที่ AI ทำให้โดยไม่ได้ทำเอง",k:"n"},
    {t:"เกิดอาชีพใหม่ที่ทำงานร่วมกับ AI",k:"p",e:"objective 4.5.ii"}],
    [{k:"p",l:"ผลบวก"},{k:"n",l:"ผลลบ"}],"ผลของ AI ต่อสังคม");
}};
window.HLK={en:["hallucination","Hallucinations","bias","opt out","Data collection","Data labeling","Model training","Deployment","defamation","deepfake","human oversight","sole inventor"],th:["หมิ่นประมาท","ผู้ประดิษฐ์","ผู้เผยแพร่"]};
window.XK_BANK=[
{"sec":"Limitations","q":"Which statement describes a limitation of generative AI?","o":["Its output can be inconsistent when the same prompt is repeated","It always gives the same answer to the same prompt","It works without any computing power or internet","There is one global standard that every AI tool follows"],"a":0,"e":"• ข้อจำกัด: เชื่อถือไม่ได้ทั้งหมด · bias · ข้อมูลผิด · hallucination · ต้องใช้พลังประมวลผล/อินเทอร์เน็ต · บทสนทนาอาจถูกใช้ฝึก · ไม่มีมาตรฐานกลาง · ไม่คงเส้นคงวา · เปลี่ยนเร็ว","s":"เฉลยข้อ 36","t":"rec"},
{"sec":"Limitations","q":"Which is NOT a limitation of generative AI listed in the objectives?","o":["It guarantees that every answer is correct","It may contain bias and misinformation","It may hallucinate","Its conversations may be used to train models"],"a":0,"e":"• AI ไม่รับประกันความถูกต้อง ตัวเลือกอื่นเป็นข้อจำกัดจริง","s":"เฉลยข้อ 36","t":"ana"},
{"sec":"Fact-checking","q":"An AI tool gives a research citation that looks real. When asked, the AI says the source exists. What should you do?","o":["Search for the source yourself in a reliable database before using it","Trust it because the AI confirmed the source","Ask the AI to confirm a second time","Keep the citation because it has an author and a year"],"a":0,"e":"• AI สร้างอ้างอิงที่ดูสมจริงแต่ไม่มีจริงได้ (hallucination)\n• คำยืนยันของ AI ไม่ใช่หลักฐาน ต้องตรวจกับแหล่งจริง","s":"เฉลยข้อ 4","t":"app"},
{"sec":"Fact-checking","q":"Which is the best way to verify a historical fact produced by AI?","o":["Check a web search or a history book","Ask the same AI to repeat its answer","Ask a different AI chatbot","Accept it if it sounds confident"],"a":0,"e":"• ตรวจกับแหล่งภายนอกที่เชื่อถือได้\n• AI ตัวเดิมหรือตัวอื่นอาจผิดซ้ำได้","s":"Cheat sheet §4 · เฉลยข้อ 23","t":"rec"},
{"sec":"Fact-checking","q":"A student wants to verify facts in an AI-written essay. Which source counts as real verification?","o":["An academic journal database","A second AI model","The same AI asked in a new chat","An AI summary of the essay"],"a":0,"e":"• ฐานข้อมูลวิชาการเชื่อถือได้\n• AI ตัวอื่นก็มี hallucination จึงไม่นับเป็นการยืนยัน","s":"เฉลยข้อ 25","t":"rec"},
{"sec":"Fact-checking","q":"You find that a reference in an AI draft does not exist. What is the correct action?","o":["Remove it and replace it with a real, verifiable source","Keep it but change the year","Ask the AI to rewrite the same reference","Leave it because readers will not check"],"a":0,"e":"• อ้างอิงที่ไม่มีจริง → ตัดทิ้ง แล้วหาแหล่งจริงที่ตรวจสอบได้","s":"Cheat sheet §4","t":"app"},
{"sec":"ML lifecycle","q":"A self-driving system was trained with sensor data collected only during the day. In which ML lifecycle stage did the bias occur?","o":["Data collection","Data labeling","Model training","Deployment"],"a":0,"e":"• เก็บข้อมูลเฉพาะกลางวัน = data collection","s":"Cheat sheet §3 · เฉลยข้อ 6","t":"app"},
{"sec":"ML lifecycle","q":"Only some types of traffic signs were tagged (tokenized) in the training images. Which stage is affected?","o":["Data labeling","Data collection","Model training","Deployment"],"a":0,"e":"• ติดป้าย/token เฉพาะบางวัตถุ = data labeling","s":"Cheat sheet §3 · เฉลยข้อ 6","t":"app"},
{"sec":"ML lifecycle","q":"During learning, the model gave different weights to pedestrians based on their height. Which stage is this?","o":["Model training","Data labeling","Deployment","Data collection"],"a":0,"e":"• ให้น้ำหนักต่างกันตามส่วนสูง = model training","s":"Cheat sheet §3 · เฉลยข้อ 6","t":"app"},
{"sec":"ML lifecycle","q":"A system was tested in one city but released for use everywhere. Which stage introduced the problem?","o":["Deployment","Model training","Data labeling","Data collection"],"a":0,"e":"• ทดสอบเมืองเดียวแต่ใช้ทุกที่ = deployment","s":"Cheat sheet §3 · เฉลยข้อ 6","t":"app"},
{"sec":"Privacy","q":"How can a company help keep its confidential content out of an AI tool's training data?","o":["Check the tool's privacy settings and opt out of model training","Assume no AI tool ever trains on user content","Only use the tool on weekends","Write prompts in capital letters"],"a":0,"e":"• เนื้อหาอาจถูกใช้ฝึกโมเดลเว้นแต่ opt out (4.3.v)\n• ต้องตรวจการตั้งค่าของแต่ละเครื่องมือเอง","s":"Cheat sheet §4 · เฉลยข้อ 30","t":"app"},
{"sec":"Accountability","q":"Who is legally and ethically responsible for content created with AI and then published?","o":["The person who created and published it","The AI model itself","The AI developer only","No one, because AI wrote it"],"a":0,"e":"• ผู้ใช้/ผู้เผยแพร่รับผิดชอบสิ่งที่สร้าง (4.4)\n• เนื้อหาอันตรายอาจนำไปสู่คดีแพ่งหรืออาญา","s":"Cheat sheet §4 · เฉลยข้อ 8","t":"rec"},
{"sec":"Accountability","q":"Why should a business keep human oversight on AI-generated reports before sending them to clients?","o":["To stop false information causing financial or legal harm","Because AI cannot write in full, correct sentences","Because clients always prefer handwritten reports","To make every report longer and more detailed"],"a":0,"e":"• มนุษย์ต้องกำกับดูแลเพื่อไม่ให้ข้อมูลผิดแพร่จนเกิดความเสียหายทางการเงินหรือกฎหมาย","s":"เฉลยข้อ 18","t":"ana"},
{"sec":"Accountability","q":"A user posts an AI-written article containing false claims that damage a real person's reputation. What is this?","o":["Defamation, and the user is responsible","Acceptable, because AI wrote the article","The AI company's sole responsibility","A copyright issue only"],"a":0,"e":"• เผยแพร่เนื้อหาเท็จทำให้ผู้อื่นเสียชื่อเสียง = หมิ่นประมาท\n• ผู้ใช้รับผิดชอบแม้ใช้ AI ทำ","s":"เฉลยข้อ 29","t":"app"},
{"sec":"Patent law","q":"Under the UK Supreme Court ruling, which use of AI still allows you to apply for a patent?","o":["Using AI to correct inaccuracies in a design you created yourself","Asking AI to design a completely new product","Asking AI to come up with the invention idea","Asking AI to create the product blueprint from scratch"],"a":0,"e":"• มนุษย์เป็นผู้คิดค้นหลัก AI เป็นแค่เครื่องมือ → ขอสิทธิบัตรได้\n• AI คิด/ออกแบบเอง = AI เป็นผู้ประดิษฐ์ ศาลไม่รับ","s":"Cheat sheet §4 · เฉลยข้อ 37","t":"app"},
{"sec":"Patent law","q":"Can an AI system be listed as the sole inventor on a patent according to the UK Supreme Court case?","o":["No, the inventor must be a human","Yes, if the AI designed the whole product","Yes, if the AI company agrees","Only for software patents"],"a":0,"e":"• AI เป็น sole inventor ไม่ได้","s":"Cheat sheet §4","t":"rec"},
{"sec":"Society & jobs","q":"Which pair shows one positive and one negative use of AI?","o":["Positive: brainstorming ideas · Negative: deepfakes to sway public opinion","Positive: deepfakes for elections · Negative: understanding others","Positive: spreading rumours · Negative: brainstorming ideas","Positive: fake reviews · Negative: translating lessons"],"a":0,"e":"• ผลบวก: ทำความเข้าใจผู้อื่น ระดมไอเดีย\n• ผลลบ: deepfake ชักจูงความเห็นสาธารณะ","s":"เฉลยข้อ 1","t":"rec"},
{"sec":"Society & jobs","q":"According to objective 4.5.ii, how does AI affect jobs?","o":["It transforms work and creates new, different jobs","It will replace every human job","It replaces all contact between people","It has no effect on employment"],"a":0,"e":"• AI สร้างงานใหม่ที่ต่างจากเดิม\n• ความกลัวแย่งงาน = ผลลบ · AI ไม่แทนที่การติดต่อระหว่างคน","s":"Cheat sheet §4 · เฉลยข้อ 10","t":"rec"},
{"sec":"Society & jobs","q":"Which statement about AI in education is accurate?","o":["Students submitting work they did not do themselves is a real concern","AI always lowers the quality of student work","Concerns about fewer teaching positions have disappeared","AI makes plagiarism impossible"],"a":0,"e":"• การส่งงานที่ไม่ได้ทำเองเกิดขึ้นจริง\n• การลดตำแหน่งครูยังเป็นความกังวล · AI ไม่ได้ทำให้งานแย่ลงเสมอไป","s":"เฉลยข้อ 27","t":"ana"}
];
