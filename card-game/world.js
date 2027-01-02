/* โลกของเกม: ฉากในร่างกายที่วาดสดหลังสนามรบ แต่ละโรคสู้กันในอวัยวะที่โรคนั้นอยู่จริง
   ฉากบอกอาการของโรค ยิ่งศัตรูเลือดน้อย อวัยวะยิ่งกลับเป็นปกติ (หลอดเลือดคลายตัว หลอดลมเปิด หมอกจาง)
   WORLD.mount(ที่วาง, คีย์โรค, {beat, stop, eye}) แล้ว set({ill 0-1, hp 0-1, chg, combo, turn}) กับ fx(ชื่อเสียง) */
window.WORLD=(()=>{
const TAU=Math.PI*2,hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),cs=(c,a=1)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`,lp=(a,b,t)=>a+(b-a)*t,lc=(a,b,t)=>a.map((v,i)=>lp(v,b[i],t)),cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,rd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
const W1=[255,255,255],INK=[14,26,34];
/* ---------- ข้อมูลของแต่ละที่ ---------- */
/* n ที่ไหน d เกิดอะไรขึ้นที่นี่ p จุดบนแผนที่ร่างกาย say: เปิดตัว ชาร์จ ใกล้แพ้ แพ้ */
const ORG={
 germ:{n:'ถุงลมปอด',d:'เชื้อ S. pneumoniae ทำให้ถุงลมเต็มไปด้วยหนอง ออกซิเจนจึงผ่านได้น้อยลง',p:[124,124],say:['ถุงลมนี้ฉันเติมหนองให้เต็มเอง','แบ่งตัวเพิ่มอีกรอบ!','เป็นไปได้ยังไง แคปซูลของฉันแตกแล้ว','ถุงลมกลับมาโล่งแล้ว']},
 mood:{n:'สมองส่วนอารมณ์',d:'สารสื่อประสาทเสียสมดุล สัญญาณระหว่างเซลล์จึงแผ่วลง',p:[100,34],say:['หมอกหนาแบบนี้ ไม่มีใครเห็นทางหรอก','หมอกจะหนาขึ้นอีก!','มีแสงลอดเข้ามาแล้ว','หมอกจาง ฟ้าเปิดแล้ว']},
 pain:{n:'ข้อเข่า',d:'ภูมิคุ้มกันโจมตีเยื่อบุข้อทั้งสองข้าง ข้อจึงบวม ร้อน และฝืดตอนเช้า',p:[82,318],say:['ขยับเมื่อไร ก็เจ็บเมื่อนั้น','ไฟกำลังลามทั้งข้อ!','ไฟเริ่มมอดแล้ว','ข้อเย็นลงแล้ว']},
 stone:{n:'ไต',d:'กรดยูริกในเลือดสูงจนตกผลึกเป็นเข็ม เกาะได้ทั้งในไตและข้อ',p:[84,170],say:['ผลึกของฉันแหลมกว่าที่คิดนะ','ตกผลึกเพิ่มอีก!','ผลึกเริ่มละลายแล้ว','ละลายหมดแล้ว']},
 cancer:{n:'เซลล์เต้านมที่กลายพันธุ์',d:'จุดตรวจของวงจรเซลล์เสีย เซลล์จึงแบ่งตัวไม่ยอมหยุด',p:[80,138],say:['ตัดหัวหนึ่ง ฉันงอกใหม่อีกสองหัว','แบ่งตัว แบ่งตัว แบ่งตัว!','ทำไมแบ่งตัวไม่ได้แล้ว','วงจรเซลล์หยุดลงแล้ว']},
 fit:{n:'เปลือกสมอง',d:'เซลล์ประสาทกลุ่มหนึ่งยิงสัญญาณพร้อมกันผิดจังหวะ',p:[104,28],say:['ไฟช็อตทั้งสมองเลยดีไหม','ยิงสัญญาณพร้อมกันทุกเซลล์!','กระแสไฟเริ่มสงบ','คลื่นสมองกลับมาปกติแล้ว']},
 eye:{n:'ลูกตา',d:'น้ำในลูกตาระบายออกไม่ทัน ความดันจึงกดเส้นประสาทตา',p:[108,42],say:['ฉันจะบีบขอบภาพเข้ามาทีละนิด','เพิ่มความดันอีก!','น้ำระบายออกไปแล้ว','มองเห็นชัดแล้ว']},
 bp:{n:'หลอดเลือดแดง',d:'หลอดเลือดหดแคบ หัวใจต้องดันเลือดแรงขึ้นทุกจังหวะ',p:[136,168],say:['ผนังของฉันแข็งเหมือนหิน','ความดันกำลังพุ่ง!','ผนังเริ่มคลายตัวแล้ว','ความดันกลับมาปกติแล้ว']},
 lung:{n:'หลอดลม',d:'กล้ามเนื้อเรียบหดเกร็ง เยื่อบุบวม ลมจึงผ่านได้ทีละนิด',p:[82,120],say:['หายใจเข้าสิ ถ้าทำได้','บีบให้แคบลงอีก!','ลมเริ่มผ่านได้แล้ว','หลอดลมเปิดโล่งแล้ว']},
 sugar:{n:'กระแสเลือด',d:'น้ำตาลเข้าเซลล์ไม่ได้ จึงคั่งอยู่ในเลือด',p:[114,156],say:['หวานไว้ก่อน อย่างอื่นค่อยว่ากัน','เติมน้ำตาลอีก!','น้ำตาลกำลังเข้าเซลล์','น้ำตาลกลับมาปกติแล้ว']},
 acid:{n:'หลอดอาหารส่วนปลาย',d:'หูรูดหลวม กรดจากกระเพาะจึงย้อนขึ้นมากัดเยื่อบุ',p:[103,136],say:['แสบหน่อยนะ','กรดระลอกใหญ่กำลังมา!','กรดเริ่มจางแล้ว','หายแสบร้อนแล้ว']},
 skin:{n:'ชั้นผิวหนัง',d:'T cell เร่งให้เซลล์ผิวแบ่งตัวเร็วเกินไป ผิวจึงหนาเป็นปื้นและมีเกล็ดเงิน',p:[147,176],say:['ยิ่งเกา ฉันยิ่งหนา','คันให้ทั่วตัวไปเลย!','ผื่นเริ่มยุบแล้ว','ผิวกลับมาเรียบแล้ว']},
 pale:{n:'ไขกระดูก',d:'ธาตุเหล็กไม่พอสร้าง hemoglobin เม็ดเลือดแดงจึงเล็กและซีด พาออกซิเจนได้น้อยลง',p:[112,214],say:['เหนื่อยแล้วใช่ไหม พักเถอะ','ดูดสีแดงไปให้หมด!','เม็ดเลือดแดงเริ่มกลับมา','เลือดกลับมาแดงแล้ว']},
 hf:{n:'หัวใจห้องล่างซ้าย',d:'กล้ามเนื้อหัวใจบีบตัวอ่อนแรง เลือดจึงคั่งย้อนกลับไปที่ปอด',p:[108,116],say:['หัวใจดวงนี้ต้องเต้นตามจังหวะของฉัน','บีบครั้งเดียวให้หมดแรง!','หัวใจกลับมาเต้นแรงแล้ว','จังหวะนี้ไม่ใช่ของฉันอีกแล้ว']},
 sepsis:{n:'กระแสเลือดทั่วร่าง',d:'เชื้อเข้ากระแสเลือด หลอดเลือดขยายทั้งตัวจนความดันตก',p:[100,140],say:['เลือดไปถึงไหน ฉันก็ไปถึงนั่น','ทุกหนวดพร้อมแล้ว!','หนวดของฉันหดลงแล้ว','กระแสเลือดสะอาดแล้ว']},
 acs:{n:'หลอดเลือดหัวใจ',d:'คราบไขมันในผนังหลอดเลือดแตก เกล็ดเลือดมาเกาะจนเลือดไปเลี้ยงกล้ามเนื้อหัวใจไม่พอ',p:[118,106],say:['ฉันพอกอยู่ตรงนี้มานาน ไม่มีใครรู้','เปลือกไขมันกำลังจะแตก!','เลือดไหลผ่านฉันไปแล้ว','หลอดเลือดเปิดโล่งแล้ว']},
 graves:{n:'ต่อมไทรอยด์',d:'แอนติบอดีกระตุ้นตัวรับ TSH ตลอดเวลา ต่อมจึงสร้างฮอร์โมนออกมาไม่หยุด',p:[100,74],say:['เร็วเข้า เร็วกว่านี้อีก!','เร่งเครื่องให้สุด!','ทำไมช้าลงแบบนี้','ร่างกายได้พักแล้ว']},
 bone:{n:'คอกระดูกต้นขา',d:'osteoclast สลายกระดูกเร็วกว่าที่ osteoblast สร้างทัน เนื้อกระดูกจึงบางเป็นรู',p:[72,232],say:['แตะเบา ๆ ก็หักแล้ว','กัดกินเข้าไปอีก!','กระดูกเริ่มแน่นขึ้นแล้ว','กระดูกกลับมาแข็งแรงแล้ว']},
 copd:{n:'ถุงลมที่โป่งพอง',d:'ควันบุหรี่ทำลายผนังถุงลม ลมจึงค้างอยู่ข้างใน หายใจออกไม่หมด',p:[128,142],say:['ลมเข้ามาได้ แต่ออกไปไม่ได้หรอก','อัดควันเข้าไปอีก!','ลมเริ่มระบายออกแล้ว','ควันจางลงแล้ว']},
 ana:{n:'หลอดเลือดฝอยทั่วร่าง',d:'mast cell ปล่อย histamine หลอดเลือดจึงขยายและรั่ว ความดันตก หลอดลมบวม',p:[66,196],say:['แค่นิดเดียวก็พอให้ฉันระเบิดได้','ปล่อย histamine ให้หมด!','หลอดเลือดกลับมาหดตัวแล้ว','หายใจโล่งแล้ว']},
 tb:{n:'ปอดกลีบบน',d:'เม็ดเลือดขาวล้อมเชื้อวัณโรคไว้เป็นก้อน granuloma ตรงกลางเนื้อเยื่อตายยุ่ยเหมือนเนยแข็ง',p:[76,108],say:['ฉันหลับรอในนี้ได้เป็นสิบปี','กินยาไม่ครบใช่ไหม ดีเลย!','เปลือกขี้ผึ้งของฉันละลาย','ปอดสะอาดแล้ว']},
 hp:{n:'กระเพาะอาหารส่วนปลาย',d:'เชื้อสร้าง urease เปลี่ยน urea เป็นแอมโมเนียมาคลุมตัวกันกรด แล้วเจาะชั้นเมือกจนเป็นแผล',p:[108,152],say:['กรดทำอะไรฉันไม่ได้หรอก','เจาะให้ทะลุเลย!','ฟองของฉันแตกแล้ว','แผลในกระเพาะหายแล้ว']},
 uc:{n:'ลำไส้ใหญ่ส่วนปลาย',d:'ภูมิคุ้มกันโจมตีเยื่อบุลำไส้ใหญ่ต่อเนื่องจากไส้ตรงขึ้นไป จึงถ่ายเป็นมูกเลือด',p:[118,196],say:['เข้าห้องน้ำรอบที่เท่าไรแล้ว','พองให้สุด แล้วแตกไปเลย!','ไฟในลำไส้เริ่มดับแล้ว','เยื่อบุลำไส้กลับมาเรียบแล้ว']},
 pd:{n:'substantia nigra',d:'เซลล์ที่สร้าง dopamine ตายไปเรื่อย ๆ วงจรควบคุมการเคลื่อนไหวจึงฝืด มือสั่น ตัวแข็ง เดินช้า',p:[100,38],say:['ขยับ ไม่ ค่อย ออก','เปิด ปิด เปิด ปิด!','เฟืองเริ่มหมุนลื่นแล้ว','ขยับได้ตามใจแล้ว']},
 mig:{n:'หลอดเลือดเยื่อหุ้มสมอง',d:'เส้นประสาทสมองคู่ที่ 5 ปล่อย CGRP หลอดเลือดเยื่อหุ้มสมองขยายและอักเสบ จึงปวดตุบ ๆ ข้างเดียว',p:[114,26],say:['ปิดไฟเดี๋ยวนี้','ทุบซ้ำตรงเดิมอีกที!','เสียงค้อนเบาลงแล้ว','หัวโล่งแล้ว']},
 bd:{n:'วงจรควบคุมอารมณ์',d:'สัญญาณในสมองส่วนอารมณ์แกว่งขึ้นลงเกินปกติ เป็นช่วงคึกสุดขีดสลับกับซึมเศร้า',p:[94,36],say:['วันนี้ฉันทำได้ทุกอย่าง','ไม่ต้องนอน ลุยต่อ!','ทั้งสองฝั่งเริ่มนิ่งแล้ว','อารมณ์กลับมาสมดุลแล้ว']},
 sz:{n:'ทางเดิน dopamine',d:'ทาง mesolimbic มี dopamine ทำงานมากเกิน จึงได้ยินเสียงแว่วและหลงผิด',p:[106,34],say:['ได้ยินไหม มีคนพูดถึงเธอ','เปิดเสียงให้ดังสุด!','เสียงเริ่มเบาลงแล้ว','เหลือแต่เสียงจริงแล้ว']},
 ckd:{n:'หน่วยไตที่เป็นแผล',d:'หน่วยไตเสียไปทีละน้อย ของเสีย น้ำ และโพแทสเซียมจึงคั่งอยู่ในเลือด',p:[116,170],say:['ตัวกรองตันหมดแล้ว','โพแทสเซียมมาเต็มเลย!','ของเสียเริ่มไหลออกแล้ว','ไตได้พักแล้ว']},
 uti:{n:'กระเพาะปัสสาวะ',d:'E. coli ใช้ขนเกาะผนังท่อปัสสาวะ แล้วปีนขึ้นมาที่กระเพาะปัสสาวะ ถ้าปล่อยไว้จะขึ้นถึงไต',p:[100,206],say:['ขั้นแรกผ่านแล้ว ไปต่อ','ถึงไตแล้ว จุดไฟเลย!','ตะขอของฉันหลุดแล้ว','ปัสสาวะใสสะอาดแล้ว']},
 bph:{n:'ต่อมลูกหมาก',d:'ต่อมที่โตขึ้นบีบท่อปัสสาวะตรงกลาง ปัสสาวะจึงไม่พุ่งและต้องลุกกลางคืนหลายรอบ',p:[100,218],say:['คืนนี้ลุกกี่รอบดี','บีบให้สนิทไปเลย!','ท่อเริ่มคลายแล้ว','คืนนี้ได้หลับยาวแล้ว']}};
/* f ฉาก s สีตอนป่วย h สีตอนหาย (ผนังใกล้ ผนังไกล แสงปลายทาง) ps สิ่งที่ลอยอยู่ [ชนิด จำนวน ขึ้นกับ i ป่วย w หาย] a เสียงพื้นหลัง */
const SP={
 bp:{f:tube,s:['#8a2430','#2c070f','#e8745a'],h:['#c2474d','#6d1822','#ffd9b8'],nar:.5,v:.20,ps:[['rbc',30]]},
 sugar:{f:tube,s:['#8d3a22','#35120c','#ffb055'],h:['#b9403f','#64161f','#ffd9b8'],nar:0,v:.13,ps:[['rbc',18],['cube',22,'i']]},
 sepsis:{f:tube,s:['#4a2470','#160a2c','#c06bff'],h:['#b23c46','#5c1520','#ffd9b8'],nar:-.12,v:.26,ps:[['rbc',16],['rod',20,'i'],['wbc',5]]},
 lung:{f:tube,s:['#8a4a58','#2a0f1c','#8fb7b4'],h:['#d58a90','#7a3b4a','#e6fbff'],nar:.62,v:.10,ribs:1,ps:[['mote',26],['bub',10,'i']]},
 acid:{f:tube,s:['#8e4a26','#2b1a0a','#cfe04a'],h:['#cf7f6a','#6b2d26','#ffe3c0'],nar:.1,v:.07,folds:.09,pool:'#b7d94c',ps:[['bub',26,'i'],['mote',8]]},
 hf:{f:heart,s:['#8a2233','#2a0811','#c4444a'],h:['#cc3f42','#5e111c','#ffc9a0'],nar:0,v:0,ps:[['rbc',26]]},
 stone:{f:cave,s:['#6d2f3c','#1d0b16','#7fdcf0'],h:['#b05a58','#4d1c26','#ffe0c0'],nar:.12,v:.05,ps:[['shard',16,'i'],['mote',14]]},
 mood:{f:nerve,s:['#2a2f5c','#10122c','#8f9be0'],h:['#5a4a9c','#1f1b4a','#ffd98a'],ps:[['mote',22]]},
 fit:{f:nerve,s:['#4a1f52','#160a22','#ffe36b'],h:['#4b4796','#1b1a44','#9fd0ff'],ps:[['mote',18]]},
 pain:{f:joint,s:['#7a2318','#25090a','#ff8a3d'],h:['#3f6f80','#12303a','#cfeef2'],ps:[['ember',30,'i'],['mote',10]]},
 cancer:{f:cell,s:['#1d5a48','#08241f','#7df0b0'],h:['#2a6f86','#0c2c3a','#c9f1ff'],ps:[['mote',20],['bub',8]]},
 eye:{f:eye,s:['#8a5a14','#120a06','#ffdf80'],h:['#3b7f96','#0c2630','#ffffff'],ps:[['mote',24]]},
 skin:{f:skin,s:['#b9483c','#5a1a1c','#ffb199'],h:['#dca284','#8a4a40','#ffe9d2'],ps:[['flake',20,'i'],['mote',8]]},
 pale:{f:marrow,s:['#8f7a68','#3c2c28','#e8d6c8'],h:['#c4484a','#5a1720','#ffd9a8'],ps:[['rbc',26,'w'],['mote',10]]},
 germ:{f:tissue,s:['#6f7a2a','#26300f','#d3f07a'],h:['#c9786c','#5e2a2c','#ffd9c4'],ps:[['dip',26,'i'],['wbc',7],['mote',8]]},
 acs:{f:tube,s:['#a5702a','#3a0d12','#ffcf7a'],h:['#c2474d','#6d1822','#ffd9b8'],nar:.66,v:.11,ps:[['rbc',22],['plt',16,'i']]},
 graves:{f:tissue,dd:[142,34,72],s:['#b23a5f','#3d0d2c','#ffb36b'],h:['#c9786c','#5e2a2c','#ffd9c4'],ps:[['bub',16],['ember',20,'i'],['mote',8]]},
 bone:{f:marrow,s:['#8d7d60','#2e2619','#efe0b8'],h:['#c98f5e','#5e2f22','#ffe9c4'],ps:[['flake',14,'i'],['rbc',14,'w'],['mote',10]]},
 copd:{f:tube,s:['#50545f','#131419','#8c929e'],h:['#d58a90','#7a3b4a','#e6fbff'],nar:.42,v:.06,ribs:1,ps:[['mote',34],['ember',10,'i'],['bub',8,'i']]},
 ana:{f:tissue,dd:[66,36,112],s:['#6b46a8','#1c0f38','#ff9ec0'],h:['#c9786c','#5e2a2c','#ffd9c4'],ps:[['gran',26,'i'],['wbc',5],['mote',8]]},
 tb:{f:tissue,dd:[206,178,104],s:['#8a4636','#2b100e','#f0d9a0'],h:['#c9786c','#5e2a2c','#ffd9c4'],ps:[['rod',16,'i'],['wbc',8],['mote',10]]},
 hp:{f:tube,s:['#a3475f','#2f0d1c','#ffb3c4'],h:['#d98a80','#6f3030','#ffe3c0'],nar:.06,v:.05,folds:.1,pool:'#d9a24c',ps:[['bub',24,'i'],['rod',8,'i'],['mote',8]]},
 uc:{f:tube,s:['#a8402f','#2e0c0c','#ff9a6b'],h:['#d9938a','#74383a','#ffe3d0'],nar:.24,v:.06,folds:.11,ps:[['ember',16,'i'],['wbc',8,'i'],['mote',10]]},
 pd:{f:nerve,s:['#2c424c','#0c171c','#d9b25a'],h:['#3f5f9c','#161f48','#ffd98a'],ps:[['mote',20]]},
 mig:{f:tube,s:['#5b3a86','#190d2e','#7de8dc'],h:['#b0566c','#57203a','#ffd9e6'],nar:.16,v:.16,ps:[['rbc',18],['mote',14]]},
 bd:{f:nerve,s:['#4a3a6e','#15102c','#ffb04a'],h:['#4a5a9c','#1a2048','#ffe0a0'],ps:[['mote',18],['ember',10,'i']]},
 sz:{f:nerve,s:['#1f4f5c','#071a22','#ff7ac0'],h:['#3a6a9c','#14284a','#bfe9ff'],ps:[['mote',22]]},
 ckd:{f:tissue,dd:[74,58,50],s:['#7a3a30','#25100e','#d9b98a'],h:['#c46a58','#5a2622','#ffe0c0'],ps:[['shard',8,'i'],['bub',12,'i'],['mote',10]]},
 uti:{f:tube,s:['#a0702c','#32190a','#ffe08a'],h:['#d99a7a','#74402f','#fff0c8'],nar:.08,v:.06,folds:.05,pool:'#e2bd48',ps:[['rod',18,'i'],['bub',12]]},
 bph:{f:tube,s:['#8a6238','#28170b','#bfe3f0'],h:['#c98f6a','#63382a','#e6f7ff'],nar:.7,v:.05,ps:[['bub',16],['mote',10]]},
 night:{f:night,s:['#1a6468','#0a3036','#ffdf9a'],h:['#1a6468','#0a3036','#ffdf9a'],ps:[['mote',30]]}};
for(const k in SP){SP[k].s=SP[k].s.map(hx);SP[k].h=SP[k].h.map(hx);if(SP[k].pool)SP[k].pool=hx(SP[k].pool)}

/* ---------- ภาพของสิ่งที่ลอยอยู่ วาดครั้งเดียวแล้วใช้ซ้ำ ---------- */
const SPR={};
function spr(k){if(SPR[k])return SPR[k];const c=document.createElement('canvas');c.width=c.height=288;const g=c.getContext('2d');g.scale(3,3);g.translate(48,48);
  const el=(x,y,a,b,f,r=0)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()},rg=(x,y,r,a,b)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,a);q.addColorStop(1,b);return q};
  if(k==='rbc'){el(0,0,42,34,'#d8343c');el(0,3,42,31,'#b3202c');el(0,0,38,29,'#e2444a');el(0,1,20,14,'#a81c28');el(0,3,17,10,'#bd2a34');el(-18,-15,9,4,'rgba(255,220,210,.6)',-.5)}
  else if(k==='wbc'){g.fillStyle='#e9e6ff';g.beginPath();for(let i=0;i<=40;i++){const a=i/40*TAU,r=38+4*Math.sin(a*7);g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.fill();el(0,0,33,33,'#d6d0f7');el(-9,-5,13,11,'#8f7fd6');el(9,5,13,10,'#8f7fd6');el(5,-10,9,8,'#9d8fe0');el(-18,-20,7,4,'rgba(255,255,255,.8)',-.6)}
  else if(k==='dip'){el(0,0,46,26,'rgba(214,245,190,.34)');for(const x of [-17,17]){el(x,0,19,15,'#5d9b2c');el(x-1,-2,16,12,'#9bd84a');el(x-5,-6,6,3,'rgba(255,255,255,.7)')}}
  else if(k==='rod'){g.strokeStyle='rgba(190,230,110,.75)';g.lineWidth=3;for(const y of [-8,2,11]){g.beginPath();g.moveTo(24,y);g.bezierCurveTo(33,y-9,37,y+9,46,y-2);g.stroke()}g.fillStyle='#6fae2f';g.beginPath();g.roundRect(-40,-17,66,34,17);g.fill();g.fillStyle='#9bd84a';g.beginPath();g.roundRect(-37,-15,60,24,12);g.fill();el(-18,-7,10,3.5,'rgba(255,255,255,.65)');el(-20,3,3,3,'#4c8020');el(-2,2,3,3,'#4c8020');el(12,4,3,3,'#4c8020')}
  else if(k==='cube'){const q=(p,f)=>{g.fillStyle=f;g.beginPath();p.forEach(([x,y])=>g.lineTo(x,y));g.closePath();g.fill()};q([[0,-34],[32,-17],[0,0],[-32,-17]],'#fff8e8');q([[-32,-17],[0,0],[0,36],[-32,18]],'#ffd58c');q([[32,-17],[0,0],[0,36],[32,18]],'#f3b45c');el(-12,-18,5,2,'#fff');el(9,-20,4,2,'#fff')}
  else if(k==='shard'){const q=(p,f)=>{g.fillStyle=f;g.beginPath();p.forEach(([x,y])=>g.lineTo(x,y));g.closePath();g.fill()};q([[0,-44],[10,-8],[0,44],[-10,-8]],'#8fe6f7');q([[0,-44],[10,-8],[0,44]],'#4fb8d2');q([[0,-44],[-3,-10],[0,20]],'#e8fbff')}
  else if(k==='bub'){el(0,0,36,36,'rgba(255,255,255,.14)');g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=4;g.beginPath();g.arc(0,0,34,0,TAU);g.stroke();el(-13,-14,8,5,'rgba(255,255,255,.85)',-.7)}
  else if(k==='flake'){g.fillStyle='rgba(255,226,205,.85)';g.beginPath();[[-30,-4],[-10,-18],[16,-14],[32,2],[12,16],[-16,12]].forEach(([x,y])=>g.lineTo(x,y));g.closePath();g.fill();g.fillStyle='rgba(214,150,126,.6)';g.beginPath();[[-30,-4],[12,16],[-16,12]].forEach(([x,y])=>g.lineTo(x,y));g.closePath();g.fill()}
  else if(k==='plt'){g.fillStyle='#8a6fc4';g.beginPath();for(let i=0;i<18;i++){const a=i/18*TAU,r=i%2?26:42;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath();g.fill();el(0,0,27,27,'#cdb8ee');el(0,2,14,13,'#a98fdb');el(-9,-11,7,4,'rgba(255,255,255,.8)',-.6)}
  else if(k==='gran'){el(0,0,30,30,'#5b2f96');el(-1,-2,26,26,'#8d5fd0');el(-9,-11,9,6,'rgba(255,255,255,.75)',-.6)}
  else if(k==='ember'){g.fillStyle=rg(0,0,44,'rgba(255,236,150,1)','rgba(255,110,30,0)');g.fillRect(-48,-48,96,96)}
  else{g.fillStyle=rg(0,0,40,'rgba(255,255,255,.9)','rgba(255,255,255,0)');g.fillRect(-48,-48,96,96)}
  return SPR[k]=c}

/* ---------- เครื่องมือวาด ---------- */
/* เส้นปิดโค้งมนรอบจุดศูนย์กลาง f(มุม) คือรัศมี */
function blob(g,x,y,n,f){const p=[];for(let i=0;i<n;i++){const a=i/n*TAU,r=f(a);p.push([x+Math.cos(a)*r,y+Math.sin(a)*r])}g.beginPath();for(let i=0;i<=n;i++){const a=p[i%n],b=p[(i+1)%n],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];i?g.quadraticCurveTo(a[0],a[1],m[0],m[1]):g.moveTo(m[0],m[1])}g.closePath()}
const glow=(g,x,y,r,c,a)=>{const q=g.createRadialGradient(x,y,0,x,y,Math.max(1,r));q.addColorStop(0,cs(c,a));q.addColorStop(.45,cs(c,a*.38));q.addColorStop(1,cs(c,0));g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)};
const vert=(w,a,b)=>{const q=w.g.createLinearGradient(0,0,0,w.H);q.addColorStop(0,cs(a));q.addColorStop(1,cs(b));w.g.fillStyle=q;w.g.fillRect(0,0,w.W,w.H)};

/* ---------- ฉาก ---------- */
/* อุโมงค์: หลอดเลือด หลอดลม หลอดอาหาร วงแหวนเคลื่อนเข้าหาเรา nar คือความตีบตอนป่วย */
function tube(w){const {g,W,H,o,c}=w,R=w.R,n=13,fr=w.tv%1,b0=Math.floor(w.tv);g.fillStyle=cs(c[0]);g.fillRect(0,0,W,H);
  for(let i=0;i<n;i++){const z=.13+.87*((i+1-fr)/n),k=.13/z,id=i+b0,d=Math.pow((i+1-fr)/n,.62),nr=1-o.nar*w.ill*cl((z-.16)*2.4),r=R*1.5*k*nr*(1+w.pu*(.05+.05*(1-w.ill))),s=id%2?1:.9,x=w.cx+w.sx*(1-d)*.9,y=w.cy+w.sy*(1-d)*.9;
    const col=lc(c[0],c[1],d).map(v=>v*s);g.fillStyle=cs(col);
    blob(g,x,y,26,a=>r*(1+.045*Math.sin(3*a+id*1.7)+.03*Math.sin(5*a-id*2.3+w.t*.4)+(o.folds||0)*Math.cos(9*a+Math.sin(id*.35))));g.fill();
    g.strokeStyle=cs(lc(col,c[2],.45),.10+.16*(1-d));g.lineWidth=Math.max(1,26*k);g.stroke();
    if(o.ribs&&id%2){g.strokeStyle=cs(lc(col,[240,226,214],.5),.42*(1-d*.6));g.lineWidth=Math.max(2,64*k);g.lineCap='round';g.beginPath();g.arc(x,y,r*.985,-Math.PI*1.22,Math.PI*.22);g.stroke()}}
  glow(g,w.cx,w.cy,R*(.34+.05*w.pu)*(1-o.nar*w.ill*.55),c[2],.62);
  if(o.pool)pool(w)}
/* กรดที่ก้นหลอดอาหาร ยิ่งป่วยยิ่งท่วม */
function pool(w){const {g,W,H,o}=w,y0=H*lp(1.02,.50,w.ill);for(const [k,a,q] of [[1,.35,14],[1.7,.5,0]]){g.fillStyle=cs(lc(o.pool,INK,k===1?.1:.35),a);g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+24;x+=24)g.lineTo(x,y0-q+Math.sin(x*.018*k+w.t*1.3*k)*9+Math.sin(x*.041+w.t*2)*4);g.lineTo(W,H);g.fill()}}
/* หัวใจห้องล่าง: ผนังบีบตามจังหวะ ลิ้นเปิดปิด มีเส้นเอ็นยึดกับกล้ามเนื้อ */
function heart(w){const {g,W,H,c,R}=w,am=.05+.13*(1-w.ill),sq=1-w.pu*am;g.fillStyle=cs(c[0]);g.fillRect(0,0,W,H);
  for(let i=0;i<8;i++){const d=(i+1)/8,r=R*1.25*Math.pow(1-d*.80,1.15)*sq,col=lc(c[0],c[1],Math.pow(d,.7)).map(v=>v*(i%2?1:.88));g.fillStyle=cs(col);blob(g,w.cx+w.sx*(1-d),w.cy+w.sy*(1-d)+H*.05*(1-d),30,a=>r*(1+.07*Math.sin(7*a+i*2.1)+.05*Math.sin(4*a-i)));g.fill();g.strokeStyle=cs(lc(col,c[2],.4),.22);g.lineWidth=8*(1-d)+1.5;g.stroke()}
  glow(g,w.cx,w.cy,R*.36,c[2],.55);
  const op=.25+.75*(1-w.pu),L=R*.17;
  for(const s of [-1,1]){const px=w.cx+s*W*.30+w.sx*.6,py=w.cy+R*.52*sq+w.sy*.6,tx=w.cx+s*L*op*.55,ty=w.cy+L*.75;
    g.strokeStyle=cs([255,232,208],.2);g.lineWidth=2.2;for(let k=0;k<5;k++){g.beginPath();g.moveTo(tx+s*k*L*.10,ty-k*L*.12);g.quadraticCurveTo((tx+px)/2+s*14,(ty+py)/2-6,px+s*(k-2)*7,py);g.stroke()}
    g.fillStyle=cs(lc(c[0],[0,0,0],.18));g.beginPath();g.moveTo(px-R*.12,H);g.quadraticCurveTo(px-R*.07,py+R*.04,px-12,py-4);g.quadraticCurveTo(px,py-14,px+12,py-4);g.quadraticCurveTo(px+R*.07,py+R*.04,px+R*.12,H);g.fill();
    g.fillStyle=cs(lc(c[0],c[2],.3),.5);g.beginPath();g.moveTo(w.cx+s*L*1.25,w.cy-L*.3);g.bezierCurveTo(w.cx+s*L*(1.5+.2*op),w.cy+L*.1,w.cx+s*L*(1.1+.2*op),w.cy+L*.7,tx,ty);g.bezierCurveTo(w.cx+s*L*.3*op,w.cy+L*.2,w.cx+s*L*.7,w.cy-L*.9,w.cx+s*L*1.25,w.cy-L*.3);g.closePath();g.fill()}}
/* โพรงไต มีผลึกงอกจากผนัง */
function cave(w){tube(w);const {g,R}=w,q=.3+.7*w.ill;for(const m of w.nd){const a=m.a,r=R*m.r,x=w.cx+Math.cos(a)*r+w.sx*m.z,y=w.cy+Math.sin(a)*r*.9+w.sy*m.z;g.save();g.translate(x,y);g.rotate(a+Math.PI/2+Math.PI);
    for(let k=-2;k<=2;k++){const h=R*m.s*q*(1-Math.abs(k)*.2),v=R*.017*(1.2-Math.abs(k)*.15);g.save();g.rotate(k*.26);g.fillStyle=cs(lc([79,184,210],w.c[0],.25*(1-w.ill)),.95);g.beginPath();g.moveTo(-v,h*.3);g.lineTo(-v,-h*.7);g.lineTo(0,-h);g.lineTo(v,-h*.7);g.lineTo(v,h*.3);g.fill();g.fillStyle='rgba(222,250,255,.75)';g.beginPath();g.moveTo(-v,h*.3);g.lineTo(-v,-h*.7);g.lineTo(0,-h);g.lineTo(-v*.1,h*.3);g.fill();g.restore()}
    g.restore();const tw=Math.pow(Math.max(0,Math.sin(w.t*1.6+m.a*5)),12);if(tw>.05)glow(g,x-Math.cos(a)*R*m.s*q,y-Math.sin(a)*R*m.s*q,R*.09,W1,tw*.8)}}
/* เซลล์ประสาทต่อกัน สัญญาณวิ่งตามแขน ชัก: ทุกเส้นสว่างพร้อมกัน ซึมเศร้า: สัญญาณน้อยและมีหมอกบัง */
function nerve(w){const {g,W,H,c,R}=w;vert(w,c[0],c[1]);glow(g,w.cx,w.cy,R*.55,c[2],.28);const fit=w.k==='fit',P=w.nd.map(m=>[m.x*W+w.sx*m.z*1.3+Math.sin(w.t*.5+m.a)*4,m.y*H+w.sy*m.z*1.3+Math.cos(w.t*.4+m.a)*4]);
  if(fit){w.zap=Math.max(0,w.zap-w.dt*3.2);if(Math.random()<w.dt*(.25+1.5*w.ill)*(w.chg?2:1))w.zap=1}
  const base=lc(c[0],[210,190,255],.38);
  for(const e of w.ed){const A=P[e.a],B=P[e.b],mx=(A[0]+B[0])/2+e.k*60,my=(A[1]+B[1])/2-e.k*50,z=w.nd[e.a].z;g.lineCap='round';g.strokeStyle=cs(base,.28+.3*z);g.lineWidth=3+7*z;g.beginPath();g.moveTo(...A);g.quadraticCurveTo(mx,my,...B);g.stroke();
    if(w.zap>.02){g.strokeStyle=cs(c[2],w.zap*(.35+.4*z));g.lineWidth=2+4*z;g.stroke()}
    const go=fit?1:.25+.75*(1-w.ill);if(e.r<go){const s=(w.t*e.v+e.r*7)%1,u=1-s,x=u*u*A[0]+2*u*s*mx+s*s*B[0],y=u*u*A[1]+2*u*s*my+s*s*B[1];glow(g,x,y,14+18*z,lc(c[2],W1,.35),.95)}}
  w.nd.forEach((m,i)=>{const [x,y]=P[i],r=R*(.028+.034*m.z);g.fillStyle=cs(base,.55+.4*m.z);blob(g,x,y,16,a=>r*(1+.42*Math.pow(Math.max(0,Math.cos(a*3+m.a)),3)));g.fill();g.fillStyle=cs(lc(base,W1,.35),.8);g.beginPath();g.arc(x,y,r*.42,0,TAU);g.fill();if(w.zap>.02)glow(g,x,y,r*3.2,c[2],w.zap*.7)});
  if(!fit)for(let i=0;i<6;i++){const x=((i*.23+w.t*.012*(1+i%3))%1.4-.2)*W,y=H*(.12+.085*i)+Math.sin(w.t*.3+i)*12;g.save();g.translate(x,y);g.scale(1,.42);glow(g,0,0,R*.44,[190,198,235],.62*w.ill);g.restore()}}
/* ข้อเข่า: ปลายกระดูกสองท่อน กระดูกอ่อน และน้ำในข้อ */
function joint(w){const {g,W,H,c,R}=w;vert(w,c[0],c[1]);const X=w.cx+w.sx*.5,Y=Math.max(w.cy,H*.2)+w.sy*.5,s=Math.min(W*.62,R*.62),gp=s*(.13+.05*w.ill),bone=lc([238,214,186],c[0],.18),dk=lc(bone,c[0],.4),car=lc([190,226,236],[255,170,130],w.ill*.7);
  glow(g,X,Y+gp*.3,s*1.5,c[2],.55+.2*w.pu*w.ill);
  const con=(f,o)=>{g.fillStyle=f;g.beginPath();g.moveTo(X-s*.42,-30);g.bezierCurveTo(X-s*.42,Y-s*.75,X-s*.98-o,Y-s*.62,X-s*.92-o,Y-s*.25);g.bezierCurveTo(X-s*.9-o,Y+o,X-s*.2,Y+s*.05+o,X-s*.1,Y-s*.17+o);g.quadraticCurveTo(X,Y-s*.25+o,X+s*.1,Y-s*.17+o);g.bezierCurveTo(X+s*.2,Y+s*.05+o,X+s*.9+o,Y+o,X+s*.92+o,Y-s*.25);g.bezierCurveTo(X+s*.98+o,Y-s*.62,X+s*.42,Y-s*.75,X+s*.42,-30);g.closePath();g.fill()};
  con(cs(car),s*.035);con(cs(bone),0);
  g.fillStyle=cs(dk,.5);for(const [x,y,r] of [[-.55,-.36,.06],[.5,-.42,.07],[-.2,-.62,.045],[.22,-.36,.04],[.66,-.22,.035]]){g.beginPath();g.ellipse(X+x*s,Y+y*s,r*s,r*s*.7,.4,0,TAU);g.fill()}
  const T=Y+gp+s*.07,tib=(f,o)=>{g.fillStyle=f;g.beginPath();g.moveTo(X-s*.95-o,T+s*.10);g.quadraticCurveTo(X-s*.9,T-o,X-s*.45,T+s*.04-o);g.quadraticCurveTo(X-s*.1,T+s*.06-o,X,T-s*.05-o);g.quadraticCurveTo(X+s*.1,T+s*.06-o,X+s*.45,T+s*.04-o);g.quadraticCurveTo(X+s*.9,T-o,X+s*.95+o,T+s*.10);g.bezierCurveTo(X+s*.9,T+s*.5,X+s*.45,T+s*.5,X+s*.42,H+30);g.lineTo(X-s*.42,H+30);g.bezierCurveTo(X-s*.45,T+s*.5,X-s*.9,T+s*.5,X-s*.95-o,T+s*.10);g.fill()};
  if(w.ill>.02)for(let i=0;i<9;i++){const x=X+(i/8-.5)*s*1.9,h=s*(.16+.12*Math.sin(w.t*6+i*2.1)+.05*Math.sin(w.t*11+i))*w.ill;g.fillStyle=cs(i%2?[255,150,60]:[255,206,92],.5);g.beginPath();g.moveTo(x-s*.1,Y+gp*1.5);g.quadraticCurveTo(x-s*.05,Y+gp*.8-h*.5,x+Math.sin(w.t*5+i)*6,Y+gp*.8-h);g.quadraticCurveTo(x+s*.05,Y+gp*.8-h*.5,x+s*.1,Y+gp*1.5);g.fill()}
  tib(cs(car),s*.035);tib(cs(bone),0);}
/* ในเซลล์: นิวเคลียสกับสาย DNA ไมโทคอนเดรีย และเซลล์ที่กำลังแบ่งตัว */
function cell(w){const {g,W,H,c,R,t}=w;vert(w,c[0],c[1]);const X=w.cx+w.sx*.35,Y=w.cy+w.sy*.35,r=R*.36;
  for(const m of w.nd){const x=m.x*W+w.sx*m.z*1.2,y=m.y*H+w.sy*m.z*1.2+Math.sin(t*.6+m.a)*8,q=R*(.05+.05*m.z);
    if(m.i%2){g.save();g.translate(x,y);g.rotate(m.a+Math.sin(t*.3+m.a)*.2);g.fillStyle=cs(lc([232,140,96],c[0],.25),.85);g.beginPath();g.ellipse(0,0,q*1.5,q*.75,0,0,TAU);g.fill();g.strokeStyle=cs([255,214,170],.7);g.lineWidth=q*.12;g.beginPath();for(let k=-4;k<=4;k++)g.lineTo(k*q*.28,(k%2?-1:1)*q*.42);g.stroke();g.restore()}
    else{const s=w.ill*(.5-.5*Math.cos((t*(.35+.25*w.ill)+m.a)%TAU)),d=q*s*1.15,al=.35+.5*w.ill;g.fillStyle=cs(lc([88,192,138],c[0],.2),al);for(const e of [-1,1]){g.beginPath();g.arc(x+e*d,y,q*(1-.16*s),0,TAU);g.fill()}g.fillStyle=cs([24,84,60],al);for(const e of [-1,1]){g.beginPath();g.arc(x+e*d,y,q*.42,0,TAU);g.fill()}}}
  glow(g,X,Y,r*1.9,c[2],.35);g.fillStyle=cs(lc(c[0],[120,90,200],.5),.9);blob(g,X,Y,22,a=>r*(1+.03*Math.sin(4*a+t)+.02*Math.sin(7*a-t*.7)+.03*w.pu));g.fill();g.strokeStyle=cs(lc(c[2],[190,170,255],.5),.55);g.lineWidth=R*.012;g.setLineDash([R*.05,R*.02]);g.stroke();g.setLineDash([]);
  g.save();g.clip();for(const [oy,rot] of [[-.25,.35],[.35,-.3]]){g.save();g.translate(X,Y+oy*r);g.rotate(rot);for(let k=0;k<26;k++){const x=(k/25-.5)*r*2.6,a=k*.62+t*.9,y1=Math.sin(a)*r*.17,cz=Math.cos(a);g.strokeStyle=cs([220,210,255],.35);g.lineWidth=2;g.beginPath();g.moveTo(x,y1);g.lineTo(x,-y1);g.stroke();for(const [y,z,q] of [[y1,cz,[255,196,110]],[-y1,-cz,[140,220,255]]]){g.fillStyle=cs(q,.55+.4*z);g.beginPath();g.arc(x,y,r*(.035+.012*z),0,TAU);g.fill()}}g.restore()}g.restore()}
/* ในลูกตา: ม่านตามองจากข้างใน ขอบภาพมืดเข้ามาตามความดัน */
function eye(w){const {g,W,H,c,R,t}=w;g.fillStyle=cs(lc(c[1],[60,20,16],.4));g.fillRect(0,0,W,H);const X=w.cx+w.sx*.4,Y=w.cy+w.sy*.4,r1=R*(.17+.025*Math.sin(t*.5)+.02*w.pu),r2=R*.78;
  const q=g.createRadialGradient(X,Y,r1,X,Y,r2);q.addColorStop(0,cs(lc(c[0],c[2],.35)));q.addColorStop(.35,cs(c[0]));q.addColorStop(.8,cs(lc(c[0],c[1],.5)));q.addColorStop(1,cs(c[1]));g.fillStyle=q;g.beginPath();g.arc(X,Y,r2,0,TAU);g.fill();
  for(let i=0;i<72;i++){const a=i/72*TAU+Math.sin(i*7)*.03,e=r2*(.72+.24*Math.abs(Math.sin(i*3.7))),b=r1*(1.03+.1*Math.abs(Math.sin(i*5.1)));g.strokeStyle=cs(i%3?lc(c[0],W1,.32):c[1],i%3?.32:.4);g.lineWidth=R*(i%3?.007:.011);g.beginPath();g.moveTo(X+Math.cos(a)*b,Y+Math.sin(a)*b);g.quadraticCurveTo(X+Math.cos(a+.05)*(b+e)/2,Y+Math.sin(a+.05)*(b+e)/2,X+Math.cos(a)*e,Y+Math.sin(a)*e);g.stroke()}
  g.fillStyle=cs(lc(c[2],W1,.4));g.beginPath();g.arc(X,Y,r1,0,TAU);g.fill();glow(g,X,Y,R*.6,c[2],.6);
  g.strokeStyle='rgba(255,255,255,.16)';g.lineWidth=R*.02;g.beginPath();g.ellipse(X,Y,R*.42,R*.38,.2,-2.6,-1.1);g.stroke();
  const v=lp(1.25,.62,w.ill),d=g.createRadialGradient(X,Y,R*v*.35,X,Y,R*v);d.addColorStop(0,'rgba(6,3,2,0)');d.addColorStop(1,`rgba(6,3,2,${.9*cl(w.ill*1.3)})`);g.fillStyle=d;g.fillRect(0,0,W,H)}
/* ผิวหนังตัดขวาง: หนังกำพร้า หนังแท้ รากขน หลอดเลือดฝอย ตอนป่วยหนังหนาและแดง */
function skin(w){const {g,W,H,c,t}=w,th=1+.55*w.ill,q=g.createLinearGradient(0,0,0,H*.3);q.addColorStop(0,cs(lc(c[2],W1,.35)));q.addColorStop(1,cs(c[2]));g.fillStyle=q;g.fillRect(0,0,W,H);
  const wv=(y,a,f,p,col)=>{g.fillStyle=cs(col);g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+20;x+=20)g.lineTo(x,y+Math.sin(x*f+p)*a+Math.sin(x*f*2.3+p*2)*a*.4);g.lineTo(W+20,H);g.fill()},y0=H*.13+w.sy*.3,A=H*.05*th,B=H*.085*th;
  wv(y0,5,.016,1+w.sx*.01,lc(c[2],c[0],.45));wv(y0+A*.45,4,.02,2,lc(c[2],c[0],.62));wv(y0+A,6,.018,.5,c[0]);wv(y0+A+B,16,.045,1.2,lc(c[0],c[1],.42));wv(y0+A+B+H*.2,14,.012,t*.05,lc(c[0],c[1],.8));
  for(let i=0;i<W/46;i++){const x=i*46+((i*37)%17),y=y0+A+B*.45+Math.sin(i*2.1)*B*.2;g.fillStyle=cs(lc(c[0],W1,.18),.5);g.beginPath();g.ellipse(x,y,15,10,0,0,TAU);g.fill();g.fillStyle=cs(c[1],.55);g.beginPath();g.arc(x,y,4,0,TAU);g.fill()}
  for(let i=0;i<Math.ceil(W/90);i++){const x=i*90+30+w.sx*.5,y=y0+A+B+H*.05,h=H*.05*(1+.35*w.ill)*(1+.1*w.pu);g.strokeStyle=cs(lc([230,60,60],[190,50,60],1-w.ill),.8);g.lineWidth=4+4*w.ill+2*w.pu;g.lineCap='round';g.beginPath();g.moveTo(x-13,y+H*.14);g.bezierCurveTo(x-18,y-h,x+18,y-h,x+13,y+H*.14);g.stroke()}
  for(const [f,s] of [[.12,1],[.62,.85],[.93,1.1]]){const x=f*W+w.sx,b=y0+A+B+H*.17*s;g.fillStyle=cs(lc(c[0],c[1],.3));g.beginPath();g.ellipse(x,b,17*s,24*s,-.25,0,TAU);g.fill();g.strokeStyle=cs(lc(c[0],c[1],.3));g.lineWidth=20*s;g.beginPath();g.moveTo(x,b);g.lineTo(x+26*s,y0+A*.3);g.stroke();g.strokeStyle='#3a2320';g.lineWidth=8*s;g.beginPath();g.moveTo(x,b+4);g.quadraticCurveTo(x+22*s,y0+A*.4,x+50*s+Math.sin(t*.8+f*9)*7,-24);g.stroke()}}
/* ไขกระดูก: โครงกระดูกโปร่ง โพรงข้างในสร้างเม็ดเลือด */
function marrow(w){const {g,W,H,c,R,t}=w,bone=lc([232,206,172],c[1],.12);vert(w,bone,lc(bone,c[1],.62));
  for(const m of w.nd){const p=.3+m.z*.5,x=m.x*W+w.sx*p,y=m.y*H+w.sy*p,r=R*m.r,f=a=>r*(1+.16*Math.sin(2*a+m.a)+.1*Math.sin(3*a-m.a*2)),dk=cl(y/H);
    g.fillStyle=cs(lc(bone,c[1],.5+.3*dk));blob(g,x,y,14,f);g.fill();g.fillStyle=cs(lc(c[0],c[1],.18+.75*dk));blob(g,x+R*.008,y+R*.014,14,a=>f(a)*.93);g.fill();
    /* เซลล์ต้นกำเนิดในโพรง ตอนป่วยมีน้อย */
    for(let k=0;k<6;k++)if(k/6<.25+.75*(1-w.ill)){const a=m.a+k*1.05+t*.05,q=r*(.25+.42*((k*.618)%1)),z=r*.13;g.fillStyle=cs(lc([255,226,210],c[0],.25),.75);g.beginPath();g.arc(x+Math.cos(a)*q,y+Math.sin(a)*q,z,0,TAU);g.fill();g.fillStyle=cs(k%2?[126,60,140]:[176,40,60],.85);g.beginPath();g.arc(x+Math.cos(a)*q,y+Math.sin(a)*q,z*.6,0,TAU);g.fill()}}
  glow(g,w.cx,w.cy,R*(.42+.04*w.pu),c[2],.4)}
/* เนื้อเยื่อติดเชื้อ: แผ่นเซลล์เรียงกัน */
function tissue(w){const {g,W,H,c,R,t}=w;vert(w,c[0],c[1]);const s=R*.11,hy=s*1.5,hxw=s*1.74;for(let j=-1;j*hy<H*.75+s;j++)for(let i=-1;i*hxw<W+hxw;i++){const n=Math.sin(i*12.9+j*78.2)*43758.5,f=n-Math.floor(n),x=(i+(j&1?.5:0))*hxw+w.sx*.5+Math.sin(t*.5+f*9)*2,y=j*hy+w.sy*.5+Math.cos(t*.4+f*7)*2,dead=f<w.ill*.45;
    g.fillStyle=cs(lc(dead?w.o.dd||[92,98,40]:lc(c[0],c[2],.16+.14*f),c[1],cl(y/H*.75)));blob(g,x,y,6,a=>s*.99*(1+.05*Math.sin(a*2+f*9)));g.fill();g.fillStyle=cs(c[1],dead?.25:.5);g.beginPath();g.arc(x+f*5,y-f*5,s*.24,0,TAU);g.fill()}
  glow(g,w.cx,w.cy,R*(.5+.05*w.pu),c[2],.42)}
/* ห้องยายามดึก: แสงโคมกับฝุ่น ชั้นวางยาอยู่ในภาพ SVG ของเกม */
function night(w){const {g,W,H,R,t}=w;g.clearRect(0,0,W,H);const bot=w.turn?1:0;w.lamp=lp(w.lamp===undefined?bot:w.lamp,bot,cl(w.dt*3));const col=lc([255,214,140],[150,130,255],w.lamp),x=W*lp(.38,.68,w.lamp)+w.sx;g.save();g.globalCompositeOperation='lighter';
  const q=g.createLinearGradient(x,0,x,H*.8);q.addColorStop(0,cs(col,.12+.012*Math.sin(t*1.7)));q.addColorStop(1,cs(col,0));g.fillStyle=q;for(const k of [.3,.42,.54,.66]){g.beginPath();g.moveTo(x-R*k*.14,-10);g.lineTo(x+R*k*.14,-10);g.lineTo(x+R*k,H*.8);g.lineTo(x-R*k,H*.8);g.fill()}glow(g,x,0,R*.4,col,.4);g.restore()}

/* ---------- สิ่งที่ลอยอยู่ ---------- */
const TUBE=new Set([tube,heart,cave]);
function seed(w){w.P=[];for(const [k,n,dep] of w.o.ps){const m=Math.round(n*cl(w.W*w.H/420000,1.1,1.5));for(let i=0;i<m;i++)w.P.push({k,dep,q:i/m,a:rd(TAU),r:rd(.12,.92),z:rd(.14,1),x:rd(),y:rd(),s:rd(.7,1.3),o:rd(TAU),v:rd(-1,1)})}
  if([nerve,cell].includes(w.o.f)){const N=w.o.f===cell?12:13;w.nd=[];for(let i=0;i<N;i++){const cN=3;w.nd.push({i,x:((i%cN)+.5+rd(-.3,.3))/cN*1.16-.08,y:(Math.floor(i/cN)+.4+rd(-.3,.3))/Math.ceil(N/cN)*.82,z:rd(),a:rd(TAU)})}
    w.ed=[];for(let i=0;i<N;i++){const near=w.nd.map((m,j)=>[Math.hypot(m.x-w.nd[i].x,(m.y-w.nd[i].y)*1.4),j]).filter(e=>e[1]!==i).sort((a,b)=>a[0]-b[0]).slice(0,3);for(const [,j] of near)if(!w.ed.some(e=>e.a===j&&e.b===i))w.ed.push({a:i,b:j,k:rd(-.7,.7),r:rd(),v:rd(.25,.6)})}}
  if(w.o.f===marrow){w.nd=[];const s=w.R*.27,nx=Math.ceil(w.W/s)+1,ny=Math.ceil(w.H/(s*.86))+1;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)w.nd.push({x:(i+(j&1?.5:0)+rd(-.1,.1))*s/w.W,y:(j+rd(-.1,.1))*s*.86/w.H,z:rd(),a:rd(TAU),r:.27*rd(.36,.45)})}
  if(w.o.f===cave){w.nd=[];for(let i=0;i<13;i++)w.nd.push({a:i/13*TAU+rd(-.18,.18),r:rd(.5,.8),s:rd(.12,.24),z:rd(.5,1.3)})}}
function parts(w){const {g,W,H,R,dt}=w,T=TUBE.has(w.o.f),sp=(w.o.v||.05)*(.6+1.5*w.pu)*(1+w.rush*7)*(w.suck>0?-2.2:1);
  for(const p of w.P){const den=p.dep==='i'?w.ill:p.dep==='w'?.15+.85*(1-w.ill):1;if(p.q>=den)continue;p.o+=dt*p.v*.9;let x,y,s;
    if(T&&p.k!=='mote'){p.z-=dt*sp*p.z*2.1*p.s;if(p.z<.13){p.z=1;p.a=rd(TAU);p.r=rd(.12,.92)}if(p.z>1)p.z=.15;const k=.13/p.z,nr=1-Math.max(0,w.o.nar||0)*w.ill*cl((p.z-.16)*2.4);x=w.cx+Math.cos(p.a)*p.r*R*1.05*k*nr;y=w.cy+Math.sin(p.a)*p.r*R*1.05*k*nr;s=R*.20*k*p.s}
    else{const up=p.k==='ember'||p.k==='bub'?-.09:p.k==='flake'?.05:p.k==='mote'?-.012:.012;p.y+=dt*(up*p.s+(w.heal>0?-.16:0));p.x+=dt*.012*p.v+Math.sin(w.t*.7+p.o)*.0006;if(p.y<-.06){p.y=p.k==='mote'||p.k==='ember'||p.k==='bub'?.75:1.05;p.x=rd()}if(p.y>1.06){p.y=-.05;p.x=rd()}if(p.x<-.08)p.x=1.07;if(p.x>1.08)p.x=-.07;x=p.x*W+w.sx*(.5+p.s);y=p.y*H+w.sy*(.5+p.s);s=R*(p.k==='mote'?.012:p.k==='ember'?.045:p.k==='wbc'?.085:p.k==='rod'||p.k==='dip'?.055:.042)*p.s}
    if(x<-s||x>W+s||y<-s||y>H+s)continue;const nb=w.er?.1+.9*cl((Math.hypot(x-w.cx,(y-w.cy)*1.15)-s*.55-w.er*.72)/(w.er*.6)):1;g.globalAlpha=(p.k==='mote'?.35+.35*Math.sin(w.t*1.4+p.a):T?cl(1.25-p.z):.92)*nb;g.save();g.translate(x,y);g.rotate(p.k==='mote'||p.k==='bub'?0:p.o);if(p.k==='rbc')g.scale(1,.62+.38*Math.abs(Math.sin(w.t*.8*p.v+p.a)));g.drawImage(spr(p.k),-s,-s,s*2,s*2);g.restore()}g.globalAlpha=1}
/* คลื่นกระแทก แสงวาบ และประกายตอนหายป่วย */
function waves(w){const {g,dt,R}=w;w.wv=w.wv.filter(v=>(v.t+=dt)<v.d);for(const v of w.wv){const q=v.t/v.d,r=R*(.06+v.r*Math.sqrt(q));g.strokeStyle=cs(v.c,(1-q)*.6);g.lineWidth=(1-q)*v.w+1;g.beginPath();g.arc(v.x,v.y,r,0,TAU);g.stroke()}
  if(w.fl>.01){let f=cs(w.flc,w.fl);
    /* โหมดดวลผืนนี้เล็กกว่าจอ ไล่จางก่อนถึงขอบ ไม่ให้เห็นเป็นกรอบ */
    if(w.duel){const l=g.createRadialGradient(0,0,0,0,0,1);l.addColorStop(0,f);l.addColorStop(.5,cs(w.flc,w.fl*.6));l.addColorStop(1,cs(w.flc,0));g.save();g.translate(w.W/2,w.H/2);g.scale(w.W/2,w.H/2);g.fillStyle=l;g.beginPath();g.arc(0,0,1,0,TAU);g.fill();g.restore()}else{g.fillStyle=f;g.fillRect(0,0,w.W,w.H)}w.fl=Math.max(0,w.fl-dt*1.9)}
  if(w.heal>0){w.heal-=dt;for(let i=0;i<22;i++){const s=(w.t*.42+i*.37)%1;glow(g,((i*.618)%1)*w.W+Math.sin(w.t*2+i)*14,w.H*(1-s*1.05),R*.05,[255,244,190],Math.min(1,w.heal)*Math.sin(s*Math.PI)*.9)}}}

/* ---------- วงจร ---------- */
let w=null;const still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,tilt={x:0,y:0};
/* ฉากเอียงตามเมาส์ และตามจุดที่แตะบนมือถือ */
for(const n of ['pointermove','pointerdown'])addEventListener(n,e=>{tilt.x=e.clientX/innerWidth-.5;tilt.y=e.clientY/innerHeight-.5},{passive:true});
addEventListener('deviceorientation',e=>{if(e.gamma!=null){tilt.x=cl(e.gamma/40,-.5,.5);tilt.y=cl(((e.beta||0)-45)/60,-.5,.5)}},{passive:true});
/* วาดฉากคมใกล้เคียงจอจริง ไม่เกินราว 3 ล้านจุด เครื่องช้าลดลงเอง (LQ) การ์ดกับปุ่มจึงยังลื่น · er ครึ่งความสูงของบอส ใช้เว้นที่ว่างหลังตัวบอส */
let LQ=1;
function size(){const r=w.el.getBoundingClientRect();if(!r.width)return;const d=Math.min(devicePixelRatio||1,2,Math.sqrt(3e6/(r.width*r.height)))*LQ;w.W=r.width;w.H=r.height;w.R=Math.hypot(w.W,w.H)*.56;w.cv.width=Math.round(w.W*d);w.cv.height=Math.round(w.H*d);w.d=d;const e=w.opt.eye&&w.opt.eye(),q=e&&e.getBoundingClientRect();w.cx=q&&q.height>40?q.left-r.left+q.width/2:w.W*.5;w.cy=q&&q.height>40?q.top-r.top+q.height*.55:w.H*.22;w.er=!w.duel&&q&&q.height>40?q.height*.5:0}
function step(dt){w.dt=dt;w.t+=dt;const e=cl(dt*(w.heal>0?2.4:1.1));w.ill=lp(w.ill,w.illT,e);w.c=w.o.s.map((v,i)=>lc(v,w.o.h[i],1-w.ill));w.rush=Math.max(0,w.rush-dt*.9);w.suck=Math.max(0,w.suck-dt);w.wob=Math.max(0,w.wob-dt*26);
  const bpm=w.duel?46:64+44*(1-w.hp)+(w.chg?22:0);w.ph+=dt*bpm/60;if(w.ph>=1){w.ph%=1;if(w.opt.beat)w.opt.beat(60/bpm)}w.pu=Math.exp(-w.ph*8)+.55*(w.ph>.3?Math.exp(-(w.ph-.3)*9):0);
  w.tv+=dt*(w.o.v||0)*(.55+1.5*w.pu)*(1+w.rush*7)*(w.suck>0?-1.6:1)*3+0;if(w.tv<0)w.tv+=1000;
  const L=Math.min(w.W,w.H)*.07,ax=tilt.x*2+Math.sin(w.t*.31)*.35,ay=tilt.y*2+Math.cos(w.t*.23)*.3;w.sx=lp(w.sx,-ax*L,cl(dt*3))+Math.sin(w.t*61)*w.wob;w.sy=lp(w.sy,-ay*L,cl(dt*3))+Math.cos(w.t*53)*w.wob;
  w.g.setTransform(w.d,0,0,w.d,0,0);w.o.f(w);parts(w);waves(w)}
function loop(now){if(!w)return;if(!w.cv.isConnected){const s=w.opt.stop;w=null;if(s)s();return}requestAnimationFrame(loop);if(now-w.last<(w.opt.slow&&w.opt.slow()?60:30))return;const gap=now-w.last,dt=cl(gap/1000,0,.08);w.last=now;if(gap<400&&!(w.opt.slow&&w.opt.slow())){w.av=lp(w.av,gap,.06);if(w.av>46&&LQ>.45){LQ*=.75;w.av=34;size()}}try{step(dt)}catch(e){console.error(e);w=null}}
const FX={hit:()=>{ring(.35,.45,10);w.wob=Math.max(w.wob,3)},big:()=>{ring(.9,.7,26);w.wob=11;flash([255,240,210],.22)},ok:()=>ring(.6,.6,12,[190,255,205],1),fast:()=>{ring(.8,.6,16,[255,226,120],1);flash([255,226,120],.16)},no:()=>flash([10,6,20],.35),chg:()=>{w.suck=1.1;flash([255,190,60],.14)},brk:()=>{ring(1.1,.8,30,[170,255,200]);w.wob=9;flash([190,255,214],.3)},ult:()=>{w.rush=1.1;flash([255,206,90],.4)},fate:()=>flash([70,0,0],.45),card:()=>ring(.3,.5,7,[255,246,228],1)};
/* b 1 คือคลื่นออกจากฝั่งผู้เล่นด้านล่าง */
const ring=(r,d,lw,c=[255,236,200],b)=>w.wv.push({x:b?w.W*.5:w.cx,y:b?w.H*.62:w.cy,t:0,d,r,w:lw,c}),flash=(c,a)=>{if(still())return;w.fl=Math.max(w.fl,a);w.flc=c};
addEventListener('resize',()=>{if(w)size()});
return {ORG,has:k=>!!ORG[k],
  mount(el,k,opt={}){const o=SP[k]||SP.night,cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');el.replaceChildren(cv);const run=!!w;w={el,cv,g:cv.getContext('2d'),k,o,opt,duel:o===SP.night,W:1,H:1,R:1,cx:0,cy:0,d:1,t:rd(50),dt:0,ph:.4,pu:0,tv:rd(20),ill:1,illT:1,hp:1,chg:0,turn:0,sx:0,sy:0,rush:0,suck:0,wob:0,wv:[],fl:0,flc:W1,heal:0,zap:0,nd:[],ed:[],last:0,av:34,...opt.st};w.ill=w.illT;size();seed(w);
    if(still()){step(.01);const c=w;const iv=setInterval(()=>{if(w!==c||!cv.isConnected){clearInterval(iv);if(w===c){w=null;if(opt.stop)opt.stop()}return}w.ill=w.illT;step(.01)},1200);return}
    if(!run)requestAnimationFrame(loop)},
  set(s){if(!w)return;if(s.ill!==undefined)w.illT=cl(s.ill);if(s.hp!==undefined)w.hp=cl(s.hp);if('chg' in s)w.chg=s.chg?1:0;if('turn' in s)w.turn=s.turn?1:0},
  fx(n){if(w&&FX[n]&&!still())FX[n]()},
  arrive(){if(w){w.rush=1.6;flash(lc(w.c?w.c[2]:W1,W1,.3),.5)}},
  cure(){if(w){w.illT=0;w.heal=2.2;w.chg=0;flash([255,250,225],.55);ring(1.5,1.4,34,[255,246,200])}},
  get now(){return w}};
})();
/* แผนที่ร่างกาย ks คือคีย์โรคของทุกด่าน at คือด่านที่กำลังไป ด่านก่อนหน้าขึ้นเครื่องหมายหายแล้ว */
WORLD.body=(ks,at)=>{const P=ks.map(k=>WORLD.ORG[k].p),fin=at>=P.length,d=P.slice(0,at+1).map((p,i)=>i?`Q${(P[i-1][0]+p[0])/2+(i%2?22:-22)} ${(P[i-1][1]+p[1])/2} ${p[0]} ${p[1]}`:`M${p[0]} ${p[1]}`).join(''),
  last=fin?'':at?`M${P[at-1][0]} ${P[at-1][1]}Q${(P[at-1][0]+P[at][0])/2+(at%2?22:-22)} ${(P[at-1][1]+P[at][1])/2} ${P[at][0]} ${P[at][1]}`:`M100 -14Q${P[0][0]>100?78:122} ${P[0][1]/2} ${P[0][0]} ${P[0][1]}`;
  const B='M100 8C84 8 77 20 78 34C79 47 85 56 91 61L90 74C82 82 62 82 55 94C47 110 47 138 44 160C42 178 38 194 34 208C32 216 40 220 44 213C52 198 57 180 61 164L67 132C70 150 71 168 68 186C64 206 66 230 69 254C72 280 73 300 73 320C73 344 77 366 79 386C80 396 74 400 78 403C84 406 93 404 93 397C95 372 96 346 96 322L99 246L100 238L101 246L104 322C104 346 105 372 107 397C107 404 116 406 122 403C126 400 120 396 121 386C123 366 127 344 127 320C127 300 128 280 131 254C134 230 136 206 132 186C129 168 130 150 133 132L139 164C143 180 148 198 156 213C160 220 168 216 166 208C162 194 158 178 156 160C153 138 153 110 145 94C138 82 118 82 110 74L109 61C115 56 121 47 122 34C123 20 116 8 100 8Z';
  return `<svg class="bdy" viewBox="0 -16 200 432" aria-hidden="true"><defs><linearGradient id="bg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f9aa0"/><stop offset="1" stop-color="#0f4a55"/></linearGradient></defs>
  <path d="${B}" fill="#5fe0df" opacity=".16" stroke="#5fe0df" stroke-width="12" stroke-linejoin="round"/><path d="${B}" fill="url(#bg1)" stroke="#9df3ee" stroke-width="2"/>
  <g fill="none" stroke="#9df3ee" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M86 30C84 18 94 14 100 18C106 14 116 18 114 30C116 38 106 42 100 38C94 42 84 38 86 30ZM100 18V38"/><path d="M96 88C84 90 76 108 76 128C76 136 90 134 95 128ZM104 88C116 90 124 108 124 128C124 136 114 136 110 132"/><path d="M100 66V132"/><path d="M74 146C86 138 108 140 118 146C112 156 92 158 74 154Z"/><path d="M84 162C78 164 78 178 84 180C89 178 88 172 86 171C88 170 89 164 84 162ZM116 162C122 164 122 178 116 180C111 178 112 172 114 171C112 170 111 164 116 162Z"/><path d="M80 188C92 180 108 180 120 188C122 204 112 210 100 210C88 210 78 204 80 188Z"/><path d="M84 224V306M116 224V306M84 328V388M116 328V388M78 316A6 6 0 1 0 90 316A6 6 0 1 0 78 316M110 316A6 6 0 1 0 122 316A6 6 0 1 0 110 316"/></g>
  <g class="hrt"><path d="M104 108C108 102 118 106 114 114C112 120 106 124 104 126C100 122 96 118 97 112C98 106 102 105 104 108Z" fill="#ff7a6b" opacity=".85"/></g>
  ${at?`<path d="${d}" fill="none" stroke="#ffd65c" stroke-opacity=".35" stroke-width="2.5" stroke-dasharray="2 6" stroke-linecap="round"/>`:''}${fin?'':`<path class="trk" pathLength="1" d="${last}" fill="none" stroke="#ffd65c" stroke-width="3.5" stroke-linecap="round"/>`}
  ${P.map((p,i)=>`<g class="${i===at?'cur':''}"><circle cx="${p[0]}" cy="${p[1]}" r="${i===at?8:6}" fill="${i<at?'#57c98a':i===at?'#f2553d':'#17343d'}" stroke="${i>at?'#9df3ee':'#fff6e4'}" stroke-width="2.2"/>${i<at?`<path d="M${p[0]-2.8} ${p[1]}l2 2.4l3.6-4.4" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`:i>at?`<text x="${p[0]}" y="${p[1]+2.8}" text-anchor="middle" font-size="8" font-weight="600" fill="#d9fffb">?</text>`:''}</g>`).join('')}
  ${fin?'':`<circle class="png" cx="${P[at][0]}" cy="${P[at][1]}" r="9" fill="none" stroke="#ff8d6b" stroke-width="2.5"/>`}</svg>`};

/* ---------- เอฟเฟกต์การต่อสู้ ---------- */
/* ผืนใสทับสนามรบ วาดเฉพาะตอนมีอะไรขยับ ว่างแล้วหยุดเอง · ชิ้นทึบมีเส้นขอบเข้มแบบการ์ด แสงใช้โหมดบวก จึงเห็นชัดทั้งฉากมืดและสว่าง
   ทุกคำสั่งรับ id หรือ element เป็นตำแหน่ง · P คือทุกชิ้นที่กำลังเล่น {k ชนิด, t เวลา (ติดลบ = ยังไม่เริ่ม), d อายุ} */
WORLD.vfx=(()=>{
const TAU=Math.PI*2,INK='#16242b',WH=[255,255,255],rd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,css=(c,a=1)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`,mixc=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),out=q=>1-(1-q)**3;
/* สีตามวิชาของการ์ด และสีตามตัวโรค */
const KC={drug:[255,112,88],ap:[84,168,255],biochem:[255,196,50],orchem:[168,112,255]},
  BC={germ:[112,205,80],mood:[150,130,240],pain:[255,140,50],stone:[120,205,255],cancer:[120,210,70],fit:[255,130,185],eye:[250,205,110],bp:[235,60,60],lung:[140,200,240],sugar:[250,190,80],acid:[180,225,60],skin:[250,140,150],pale:[235,70,70],hf:[240,60,70],sepsis:[165,90,230],acs:[255,190,70],graves:[255,110,150],bone:[225,205,150],copd:[165,175,195],ana:[190,120,255],tb:[240,190,120],hp:[245,125,165],uc:[255,140,105],pd:[150,200,220],mig:[185,135,255],bd:[255,185,80],sz:[255,120,195],ckd:[200,130,255],uti:[245,195,85],bph:[150,215,245]};
let cv=null,g,host,W=0,H=0,U=1,P=[],on=0,last=0,av=16,bs=16.7,wk=4,au=[],nh=0,lt=0,fT=0,run=0,src=KC.drug;
const MAXP=560,still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,G={};
/* จุดแสงนุ่ม วาดครั้งเดียวต่อสี */
function dotS(c){const k=c.map(v=>v>>4).join();if(G[k])return G[k];const s=document.createElement('canvas');s.width=s.height=64;const x=s.getContext('2d'),q=x.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.22,css(mixc(c,WH,.45),.95));q.addColorStop(.5,css(c,.42));q.addColorStop(1,css(c,0));x.fillStyle=q;x.fillRect(0,0,64,64);return G[k]=s}
/* เครื่องวาดไม่ทันจริงเท่านั้นจึงลดจำนวน  bs คือจังหวะปกติของจอ มือถือที่ประหยัดแบตวาด 30 ภาพต่อวินาทีเป็นปกติ ไม่นับว่าช้า  wk คือเวลาที่ใช้วาดต่อภาพ */
const busy=k=>av>bs*k||wk>13,beat=g=>{bs=cl(bs+(Math.min(g,50)-bs)*.12,16.7,34)};
const add=o=>{if(P.length<MAXP||o.must)P.push({t:0,...o});go()},many=(n,f)=>{n=Math.round(n*(busy(1.6)?.5:1));for(let i=0;i<n;i++)add(f(i,n))};
const poly=p=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath()};
const hexa=(x,y,r,a=0)=>Array.from({length:6},(_,i)=>[x+Math.cos(a+i*TAU/6)*r,y+Math.sin(a+i*TAU/6)*r]);
function zig(a,b,j){const n=Math.max(4,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/(26*U))),nx=-(b[1]-a[1]),ny=b[0]-a[0],l=Math.hypot(nx,ny)||1,p=[a];for(let i=1;i<n;i++){const t=i/n,o=rd(-j,j)*Math.sin(t*Math.PI);p.push([a[0]+(b[0]-a[0])*t+nx/l*o,a[1]+(b[1]-a[1])*t+ny/l*o])}p.push(b);return p}
const stroke=(p,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
const lit=f=>{g.globalCompositeOperation='lighter';f();g.globalCompositeOperation='source-over'};
/* ---------- ภาพประจำการ์ด ---------- */
/* ภาพในกรอบ -50..50 คือ สี|ชิ้น;ชิ้น   ชิ้น = รหัส:เส้น   รหัส c สีหลัก l อ่อน d เข้ม w ขาว k หมึก y r n b a สีตรง ตัวใหญ่มีขอบเข้ม
   -x เส้นบาง =x เส้นมีขอบ %x ท่ออ้วน   @x,y,r วงกลม  *n,R,r ดาว n แฉก  ^n,r,x,y รูปหลายเหลี่ยม */
const PAL={r:[242,72,62],o:[255,140,50],y:[255,200,60],g:[86,196,106],l:[176,226,70],t:[54,196,186],s:[126,208,255],b:[72,146,246],p:[160,108,250],k:[255,138,178],w:[250,246,236],n:[168,102,60],a:[150,166,182],m:[176,58,58],c:[250,232,196],f:[255,206,170]},
DROP='C:M0-46C14-20 32-6 32 14A32 32 0 0 1-32 14C-32-6-14-20 0-46Z;-w:M-17 12A18 18 0 0 0-4 28',
OBJ={blood:'r|'+DROP,drop:'b|'+DROP,acid:'l|'+DROP,milk:'w|'+DROP,oil:'y|'+DROP,tear:'s|'+DROP,
mucus:'l|C:M-44 8C-48-16-22-38 0-34C26-40 48-14 42 10C40 26 30 20 26 30C22 46 10 44 8 30C4 22-6 22-10 32C-14 44-28 40-26 26C-36 26-42 20-44 8Z;w:@-16,-12,7;w:@4,-18,4',
rbc:'r|C:@0,0,42;d:@0,0,19;-l:M-29-10A31 31 0 0 1-8-30',
wbc:'w|C:M-10-42C10-50 22-40 30-32C46-26 46-8 42 4C46 22 32 34 18 38C4 50-16 46-26 36C-44 30-48 10-42-4C-46-24-28-40-10-42Z;p:@-12,-10,14;p:@13,0,14;p:@-4,16,12',
plt:'y|C:M0-46L10-18L40-28L23 0L44 20L13 17L0 46L-13 17L-44 20L-23 0L-40-28L-10-18Z;w:@-6,-5,6',
clot:'m|=r:M-42-26L40 30M-42 26L42-24M-8-46L6 46M-46 2L46 6;C:@-10,-6,15;C:@17,13,12',
heart:'r|C:M0 42C-60 4-44-42-17-38C-6-36 0-26 0-22C0-26 6-36 17-38C44-42 60 4 0 42Z;-w:M-29-12A14 14 0 0 1-17-25',
vessel:'r|C:@0,0,46;D:@0,0,29;c:@-9,6,9;c:@11,-7,8',
brain:'k|C:M-3-36C-22-47-39-32-37-20C-51-12-49 10-37 14C-35 32-14 39-3 28Z;C:M3-36C22-47 39-32 37-20C51-12 49 10 37 14C35 32 14 39 3 28Z;-d:M-36-8C-27-12-20-6-22 3M-23-28C-15-26-11-19-16-13M-28 18C-20 12-13 16-14 23M36-8C27-12 20-6 22 3M23-28C15-26 11-19 16-13M28 18C20 12 13 16 14 23',
neuron:'p|=c:M0 0L-34-30M0 0L-42 4M0 0L-20 38M0 0L34 30M0 0L14-42M34 30L46 22M34 30L35 46;C:@0,0,19;w:@-5,-5,6',
bolt:'y|C:M10-48L-30 9H-5L-12 48L32-13H5Z',
ves:'o|C:@0,0,42;w:@-13,-13,8;w:@14,-13,8;w:@0,4,8;w:@-17,17,7;w:@17,17,7',
moon:'y|C:M10-45A45 45 0 1 0 42 26A37 37 0 0 1 10-45Z;w:@-18,4,5;w:@-4,24,4',
smile:'y|C:@0,0,44;k:@-15,-10,6;k:@15,-10,6;-k:M-21 9Q0 36 21 9',
eye:'b|W:M-48 0Q0-48 48 0Q0 48-48 0Z;c:@0,0,21;k:@0,0,10;w:@7,-8,5',
pupil:'n|C:@0,0,46;-d:M0-44V-26M0 44V26M-44 0H-26M44 0H26M-31-31L-18-18M31-31L18-18M-31 31L-18 18M31 31L18 18;k:@0,0,21;w:@8,-9,6',
ear:'f|C:M-20 20C-36-10-24-46 6-46C36-46 42-14 27 4C16 18 20 40-2 45C-18 47-16 32-20 20Z;-n:M-6 4C-14-16-4-31 8-28C22-26 20-8 10-2C2 4 7 16 0 25',
nose:'f|C:M-7-44C3-47 9-42 9-30C11-10 33 6 31 24C29 39 13 34 0 39C-13 34-29 39-31 24C-33 6-9-10-7-44Z;k:@-12,25,6;k:@12,25,6',
tongue:'r|C:M-31-38H31V10C31 34 17 46 0 46C-17 46-31 34-31 10Z;-d:M0-28V20',
hand:'f|C:M-20 45C-32 30-42 12-45 0C-46-12-34-14-29-3L-25 6V-30C-25-42-12-42-12-30V-8V-38C-12-50 3-50 3-38V-8V-34C3-46 17-46 17-34V-4V-22C17-34 31-34 31-22V14C31 32 21 45 21 45Z',
spine:'c|C:M-42-42L-16-46H16L42-42L18-20H-18Z;C:M-42-9L-16-13H16L42-9L18 13H-18Z;C:M-42 24L-16 20H16L42 24L18 46H-18Z',
skin:'f|L:M-46-34H46V-12H-46Z;C:M-46-12H46V14H-46Z;K:M-46 14H46V38H-46Z;r:M-46 15H46V37H-46Z;-k:M12-34V-47M-16-34V-45',
lung:'k|=d:M0-46V-16;C:M-6-18C-34-32-48 10-43 37C-36 46-11 39-6 26Z;C:M6-18C34-32 48 10 43 37C36 46 11 39 6 26Z;-w:M-17 0C-26 6-29 16-29 25M17 0C26 6 29 16 29 25',
air:'s|=c:M-44-12H14C36-12 32-42 12-35M-34 6H28C48 6 43 33 26 28M-44 24H-2C13 24 10 45-4 42',
bub:'s|C:@0,0,40;w:@-14,-15,9;-w:M10 28A30 30 0 0 0 28 9',
stomach:'k|C:M-20-46H-3V-22C10-36 42-30 44-2C46 31 15 45-12 39C-25 37-31 31-45 35V19C-31 17-23 8-22-6Z;-d:M30-8C33 12 18 25 2 26',
gut:'o|%c:M-34-34H26A11 11 0 0 1 26-12H-26A11 11 0 0 0-26 11H26A11 11 0 0 1 26 34H-34',
liver:'m|C:M-47-10C-45-36-10-38 20-32C45-28 51-14 45-4C31 15 9 13-6 32C-20 46-47 32-47-10Z;-l:M-35-10C-30-21-16-25-4-23',
kidney:'m|C:M8-46C38-46 46-18 42 4C38 34 18 48 2 44C-15 40-13 23-3 12C7 4 3-6-7-12C-19-23-13-46 8-46Z;-l:M21-31C34-20 33 5 25 20',
bladder:'y|C:M0-42C36-42 46-10 33 14C25 29 12 31 9 35V47H-9V35C-12 31-25 29-33 14C-46-10-36-42 0-42Z;-w:M-23-8C-23-21-14-27-6-29',
stone:'s|C:M0-48L26-14L15 44H-15L-26-14Z;l:M0-46L-24-14L-14 42L-4-14Z;-d:M-24-14H24M5-14L0-44M5-14L12 42',
salt:'w|C:M0-42L38-21V21L0 42L-38 21V-21Z;a:M0 0L36-20V20L0 40Z;-k:M0 0V40M0 0L36-20M0 0L-36-20',
snow:'s|=c:M0-45V45M-39-23L39 23M-39 23L39-23M-11-38L0-27L11-38M-11 38L0 27L11 38',
thermo:'r|W:M-12-34A12 12 0 0 1 12-34V8A22 22 0 1 1-12 8Z;c:@0,26,14;c:M-5-16H5V24H-5Z',
bone:'c|C:M-26-9C-24-27-46-29-44-12C-54-4-50 14-40 12C-38 27-22 23-26 9H26C22 23 46 29 44 12C54 4 50-14 40-12C38-27 22-23 26-9Z',
muscle:'r|W:M-50-5L-32-9V9L-50 5ZM50-5L32-9V9L50 5Z;C:M-39 0C-24-33 24-33 39 0C24 33-24 33-39 0Z;-d:M-17-18V18M0-21V21M17-18V18',
joint:'c|C:M-21-48H21V-27C36-22 31-3 0-5C-31-3-36-22-21-27Z;C:M-21 48H21V27C36 22 31 5 0 7C-31 5-36 22-21 27Z;-b:M-27 1H27',
thy:'m|C:M-7 6C-10-14-20-43-36-37C-51-28-47 20-31 35C-18 43-8 31-6 19H6C8 31 18 43 31 35C47 20 51-28 36-37C20-43 10-14 7 6Z;-l:M-35-22C-39-8-36 8-30 18',
womb:'k|C:M-15-10C-27-23-45-20-47-34C-34-46-16-36 0-36C16-36 34-46 47-34C45-20 27-23 15-10C17 8 11 18 9 42H-9C-11 18-17 8-15-10Z;-d:M0-19V16',
egg:'o|L:@0,0,45;C:@0,0,28;w:@-9,-9,7',
sperm:'w|=c:M4 0C16-13 25 13 48-5;C:M-47 0C-41-22-12-19 5 0C-12 19-41 22-47 0Z',
adren:'o|C:M0-40C15-38 46 10 48 28C31 40 13 19 0 23C-13 19-31 40-48 28C-46 10-15-38 0-40Z;-d:M-22 12C-13 0-6-9 0-20C6-9 13 0 22 12',
panc:'o|C:M-47 6C-47-24-22-28-10-17C10-28 34-32 49-17C47 1 24 3 8 11C-4 32-43 38-47 6Z;l:@-25,3,7;l:@-6,-3,7;l:@15,-9,6',
fat:'y|C:@0,0,44;l:@5,4,31;d:@-32,-19,8',
cell:'t|C:@0,0,46;D:@8,4,18;w:@-21,-17,7;w:@-19,19,5',
mito:'o|C:M-48 0C-48-36 48-36 48 0C48 36-48 36-48 0Z;-w:M-34 6C-31-18-24-18-22 2C-20 20-12 20-10 2C-8-18 0-18 2 2C4 20 12 20 14 2C16-18 25-16 33 4',
lock:'y|=a:M-18-6V-22A18 18 0 0 1 18-22V-6;C:M-31-9H31V42H-31Z;k:@0,11,8;k:M-4 12H4V30H-4Z',
key:'y|C:M-48 0A20 20 0 0 1-10-7H46V7H40V22H27V7H17V17H6V7H-10A20 20 0 0 1-48 0Z;k:@-29,0,8',
shield:'b|C:M0-46C14-35 28-31 41-31C43 10 27 35 0 48C-27 35-43 10-41-31C-28-31-14-35 0-46Z;l:M0-35C-10-28-20-24-31-22C-31 8-19 26 0 36Z',
gear:'a|C:*10,47,35;W:@0,0,15',clock:'r|C:@0,0,45;W:@0,0,33;-k:M0-22V0L15 10',
pill:'r|W:M-27-19H27A19 19 0 0 1 27 19H-27A19 19 0 0 1-27-19Z;c:M-27-16H0V16H-27A16 16 0 0 1-27-16Z;w:M-28-11H-8V-6H-28Z',
needle:'t|=a:M28 0H50;W:M-26-15H30V15H-26Z;c:M-10-12H27V12H-10Z;=a:M-26 0H-44;C:M-50-14H-42V14H-50Z',
tube:'t|W:M-24-32H24L17 30H-17Z;C:M-11 30H11V46H-11Z;c:M-20-14H20L18 6H-18Z;C:M-28-44H28V-32H-28Z',
patch:'f|C:M-36-17H36A17 17 0 0 1 36 17H-36A17 17 0 0 1-36-17Z;w:M-16-15H16V15H-16Z;n:@-7,-5,3;n:@7,-5,3;n:@-7,6,3;n:@7,6,3',
brick:'o|C:M-47-25H47V25H-47Z;-k:M-47 0H47M0-25V0M-23 0V25M23 0V25',
sponge:'y|C:M-43-27H43V27H-43Z;d:@-24,-8,7;d:@0,9,8;d:@24,-10,7;d:@27,14,5;d:@-22,16,5',
scis:'r|=a:M-26-44L18 20M26-44L-18 20;C:@-24,30,16;C:@24,30,16;w:@-24,30,7;w:@24,30,7',
flask:'t|W:M-13-46H13V-18L42 34C44 42 39 47 31 47H-31C-39 47-44 42-42 34L-13-18Z;c:M-21 4H21L37 35C38 41 36 43 31 43H-31C-36 43-38 41-37 35Z;w:@-7,24,6;w:@11,32,5',
flame:'o|C:M2-50C10-27 37-14 35 14C33 37 16 48 0 48C-18 48-35 35-33 12C-32-4-18-8-16-25C-6-20-2-33 2-50Z;y:M2-8C8 4 19 10 17 24C15 35 8 41 0 41C-10 41-17 33-16 22C-15 12-2 8 2-8Z',
sun:'y|C:*12,49,33;o:@0,0,24;y:@0,0,19',leaf:'g|C:M-38 38C-50-20-6-49 46-46C50 4 22 48-26 34Z;-d:M-42 44C-20 10 0-8 26-26',star:'y|C:*5,48,22',
bomb:'a|=n:M18-22C22-42 32-44 40-36;D:@-4,10,37;w:@-18,-3,8;o:@41,-36,9',
scale:'y|=c:M0-40V36M-34-27H34M-20 42H20;C:M-50 4H-18A16 16 0 0 1-50 4Z;C:M18 4H50A16 16 0 0 1 18 4Z;-k:M-34-27L-48 4M-34-27L-20 4M34-27L20 4M34-27L48 4',
book:'b|C:M-46-33H-4L0-29L4-33H46V33H4L0 37L-4 33H-46Z;w:M-39-26H-4V26H-39ZM4-26H39V26H4Z;-a:M-31-12H-12M-31 2H-12M12-12H31M12 2H31',
feather:'w|C:M-40 42C-34 4-6-42 44-46C42-6 10 27-26 28Z;-a:M-44 46L24-26',
flower:'k|C:@0,-25,17;C:@24,-8,17;C:@15,21,17;C:@-15,21,17;C:@-24,-8,17;y:@0,0,14',
bact:'g|=d:M-32 10C-44 18-38 32-48 38M32 10C46 14 40 30 48 36;C:M-25-22H25A22 22 0 0 1 25 20H-25A22 22 0 0 1-25-22Z;k:@-9,-5,5;k:@11,-5,5;-k:M-6 8Q1 3 8 8',
cocci:'p|C:@-20,-15,19;C:@15,-20,19;C:@32,12,15;C:@-30,20,15;C:@2,16,20;w:@-4,9,5;w:@-26,-21,5;w:@10,-27,5',
virus:'g|=c:M0-47V47M-47 0H47M-33-33L33 33M-33 33L33-33;C:@0,0,29;d:@-9,-7,7;d:@10,6,8;d:@-4,13,4',
fungus:'o|W:M-13 0H13L17 42H-17Z;C:M-46 5C-46-56 46-56 46 5Z;w:@-21,-17,8;w:@8,-28,8;w:@27,-9,6',
mite:'n|-k:M-20-16L-43-31M-24 0H-47M-20 16L-43 31M20-16L43-31M24 0H47M20 16L43 31;C:M0-37C27-37 33 33 0 40C-33 33-27-37 0-37Z;w:@-9,-18,6;w:@9,-18,6',
tumor:'p|C:*9,49,36;k:@-13,-6,6;k:@13,-6,6;-k:M-16-18L-6-13M16-18L6-13M-13 16Q0 6 13 16',
dna:'s|=c:M-20-47C36-20-36 20 20 47;=r:M20-47C-36-20 36 20-20 47;-w:M-9-36H9M-9 36H9M-11-11H11M-11 11H11',
ribo:'p|C:M-37-5C-37-48 37-48 37-5C37 2-37 2-37-5Z;L:M-29 6H29C34 39-34 39-29 6Z',
bead:'o|C:@0,0,36;w:@-12,-12,9',prot:'g|%c:M-36-30C-8-52 2-10-20 0C-42 16-6 40 6 16C16-10 42-10 38 14C36 34 22 38 14 38',
enz:'g|C:M2 0L39-24A46 46 0 1 0 39 24Z;k:@-2,-25,6;w:@-22,14,6',
glu:'y|C:^6,45,0,0;-d:M-22 13V-13L0-26M0 27L22 14;R:@25,-15,11',
benz:'p|C:^6,46,0,0;W:@0,0,24;c:@0,0,15',
orb:'p|C:M0 0C-32-20-32-49 0-49C32-49 32-20 0 0Z;B:M0 0C-32 20-32 49 0 49C32 49 32 20 0 0Z',
dbl:'b|=c:M-30-9H30M-30 10H30;C:@-35,0,15;C:@35,0,15',tri:'r|=c:M-30-16H30M-30 0H30M-30 16H30;C:@-36,0,14;C:@36,0,14',
zig:'t|=c:M-46 15L-27-14L-8 15L11-14L30 15L47-10',chair:'t|=c:M-44 14L-20-16L18-3L44-20L20 15L-18 3Z',
rad:'r|C:*8,48,27;k:@0,0,10',soap:'k|C:M-42-6H42V34H-42Z;-w:M-30 6H14;W:@-24,-22,12;W:@2,-30,15;W:@27,-20,10',
stero:'y|C:^6,18,-31,13;C:^6,18,0,13;C:^6,18,15.500,-14;C:^5,16,41,-15',
lipo:'y|L:@0,0,46;C:@0,0,28;d:@0,-37,5;d:@37,0,5;d:@0,37,5;d:@-37,0,5;d:@26,-26,5;d:@-26,26,5;d:@26,26,5;d:@-26,-26,5',
plip:'o|=y:M-9-10C-17 10-2 20-9 46M9-10C17 10 2 20 9 46;C:@0,-25,21;w:@-7,-31,5',
tubu:'g|C:@-37,-9,11;L:@-18,-9,11;C:@0,-9,11;L:@18,-9,11;C:@37,-9,11;L:@-37,10,11;C:@-18,10,11;L:@0,10,11;C:@18,10,11;L:@37,10,11',
apple:'r|C:M0-20C-12-35-44-26-42 4C-40 35-18 47 0 40C18 47 40 35 42 4C44-26 12-35 0-20Z;=n:M0-20C0-35 6-42 12-46;w:@-20,-4,7',
bread:'n|C:M-41-4C-56-31-20-44 0-37C20-44 56-31 41-4V37H-41Z;c:M-33-6C-44-26-18-36 0-29C18-36 44-26 33-6V29H-33Z',
meat:'r|C:M-35-27C-6-50 46-31 44 0C42 31 4 46-20 37C-48 31-52-8-35-27Z;W:@9,-4,13;l:@-20,8,7',
fish:'b|C:M-48 0C-29-32 12-32 26-5L48-25V25L26 5C12 32-29 32-48 0Z;k:@-27,-6,6;-d:M-10-13Q0 0-10 13',
glass:'y|W:M-32-42H32L23 46H-23Z;c:M-26-18H26L20 41H-20Z;w:@-6,2,6;w:@8,18,5',
hammer:'a|%n:M0-8V42;C:M-38-40H30L40-26L30-11H-38Z',coil:'g|=c:M0-48V-38C31-38 31-26 0-26C-31-26-31-14 0-14C31-14 31-2 0-2C-31-2-31 10 0 10C31 10 31 22 0 22C-31 22-31 34 0 34V48',
arrow:'y|C:M-42 32C-42-14-10-31 10-31V-47L48-20L10 7V-10C-6-10-18 0-18 32Z',
snd:'y|=c:M-32-12A18 18 0 0 1-32 12M-14-24A34 34 0 0 1-14 24M6-36A50 50 0 0 1 6 36',
eeg:'t|=c:M-47 0C-41-28-35-28-29 0C-23 28-19 28-13 0C-7-40-1-40 5 0C11 32 15 32 21 0C27-22 31-22 37 0H47',
ecg:'g|=c:M-47 4H-27L-19-8L-11 4H-7L0-42L8 36L14 4H24L32-8L40 4H47'};/*OBJ*/
/* path ย่อ -> Path2D */
function pth(d){const p=new Path2D(),m=/^([@*^])([\d.,-]+)$/.exec(d);if(!m){p.addPath(new Path2D(d));return p}const a=m[2].split(',').map(Number);if(m[1]==='@')p.arc(a[0],a[1],a[2],0,TAU);else{const n=a[0],s=m[1]==='*',N=s?n*2:n;for(let i=0;i<N;i++){const t=i/N*TAU-TAU/4,r=s&&i&1?a[2]:a[1];p.lineTo((s?0:a[2])+Math.cos(t)*r,(s?0:a[3])+Math.sin(t)*r)}p.closePath()}return p}
const IM=new Map(),HC='rogtsbpky',hc=s=>{let h=0;for(const c of s)h=h*31+c.codePointAt(0)>>>0;return PAL[HC[h%HC.length]]};
/* ภาพของคำหนึ่งคำ {im,c,z}: ภาพวาด หรือเหรียญตัวหนังสือ · เก็บไว้ไม่เกิน 90 ภาพ */
function ob(w){let r=IM.get(w);if(r)return r;let n=w,c=null;const m=/^(.+)#([a-z])$/.exec(w);if(m&&PAL[m[2]]){n=m[1];c=PAL[m[2]]}
  const s=document.createElement('canvas'),x=s.getContext('2d');s.width=s.height=144;x.translate(72,72);x.scale(1.28,1.28);x.lineJoin=x.lineCap='round';
  if(n[0]==='='){const t=n.slice(1);c=c||hc(t);let f=40;x.font=`600 ${f}px Mitr,sans-serif`;const tw=x.measureText(t).width;if(tw>72){f*=72/tw;x.font=`600 ${f}px Mitr,sans-serif`}const lg=tw>58,p=new Path2D();
    if(lg)p.roundRect(-50,-27,100,54,27);else p.arc(0,0,42,0,TAU);x.strokeStyle=INK;x.lineWidth=9;x.stroke(p);x.fillStyle=css(c);x.fill(p);const i=new Path2D();if(lg)i.roundRect(-44,-21,88,42,21);else i.arc(0,0,34,0,TAU);x.fillStyle='#fff8ea';x.fill(i);x.fillStyle=INK;x.textAlign='center';x.textBaseline='middle';x.fillText(t,0,f*.07)}
  else{const [k,b]=(OBJ[n]||OBJ.star).split('|');c=c||PAL[k];const C=q=>q==='c'?c:q==='l'?mixc(c,WH,.5):q==='d'?mixc(c,[20,20,40],.42):q==='k'?[22,36,43]:q==='w'?WH:PAL[q]||c;
    for(const t of b.split(';')){const i=t.indexOf(':'),q=t.slice(0,i),p=pth(t.slice(i+1)),l=q.slice(-1),u=l.toLowerCase();
      if(q.length>1){const w=q[0]==='-'?5:q[0]==='='?8:17;if(q[0]!=='-'){x.strokeStyle=INK;x.lineWidth=w+9;x.stroke(p)}x.strokeStyle=css(C(u));x.lineWidth=w;x.stroke(p)}
      else{if(l!==u){x.strokeStyle=INK;x.lineWidth=8;x.stroke(p)}x.fillStyle=css(C(u));x.fill(p)}}}
  if(IM.size>90)IM.delete(IM.keys().next().value);r={im:s,c,n};IM.set(w,r);return r}
/* ---------- ชนิดของชิ้น ---------- */
/* ภาพที่มีหัว: มุมที่ต้องหมุนให้หัวนำ */
const HD={needle:Math.PI,tube:-TAU/4,sperm:Math.PI,fish:Math.PI,key:0,arrow:0,blood:TAU/4,drop:TAU/4,acid:TAU/4,milk:TAU/4,oil:TAU/4,tear:TAU/4,hammer:0};
const io=q=>q<.5?2*q*q:1-2*(1-q)**2,bk=q=>1+2.7*(q-1)**3+1.7*(q-1)**2,sg=(q,a,b)=>cl((q-a)/(b-a)),fa=(q,a=.1,b=.82)=>Math.min(cl(q/a),cl((1-q)/(1-b)));
const DR={
  nil(){},
  /* ไอหมอก */
  puf(o,q,dt){o.x+=o.vx*dt;o.y+=o.vy*dt;const s=o.s*(.7+.6*q);g.globalAlpha=fa(q,.25,.5)*.42;g.drawImage(dotS(o.c),o.x-s*1.6,o.y-s*1.6,s*3.2,s*3.2)},
  /* ภาพประจำการ์ด เดินตามสูตร f คืน [x,y,ขนาด,หมุน,ความทึบ,กว้าง,สูง] หน่วยเป็นเท่าของรัศมีฉาก · h ครึ่งซ้ายหรือขวา */
  ob(o,q){const [x,y,s,r=0,a=1,sx=1,sy=1]=o.f(q);if(a<.02||s<.01)return;const i=ob(o.w),z=s*o.R*1.36,t=o.w[0]==='=';g.save();g.globalAlpha=cl(a);g.translate(o.x+x*o.R,o.y+y*o.R);if(r&&(!t||o.h))g.rotate(r);g.scale(t?Math.abs(sx):sx,t?Math.abs(sy):sy);if(o.h)g.drawImage(i.im,o.h<0?0:72,0,72,144,o.h<0?-z:0,-z,z,z*2);else g.drawImage(i.im,-z,-z,z*2,z*2);g.restore()},
  /* พื้นมืดจางหลังฉาก ให้ภาพอ่านออกบนตัวบอส */
  bg(o,q){const a=Math.min(1,q*9,(1-q)*5)*.5,l=g.createRadialGradient(o.x,o.y,0,o.x,o.y,o.r);l.addColorStop(0,`rgba(16,28,38,${a})`);l.addColorStop(.62,`rgba(16,28,38,${a*.72})`);l.addColorStop(1,'rgba(16,28,38,0)');g.fillStyle=l;g.beginPath();g.arc(o.x,o.y,o.r,0,TAU);g.fill()},
  /* กากบาททับ */
  xx(o,q){const z=o.r*(q<.2?2.4-1.4*out(q/.2):1),a=Math.min(1,q*10,(1-q)*5)*(1-.5*sg(q,.3,.55));g.save();g.globalAlpha=a;g.translate(o.x,o.y);g.rotate(-.08);g.lineCap='round';for(const [c,w] of [[INK,.34],['#f0402f',.2],['#ff9a86',.05]]){g.strokeStyle=c;g.lineWidth=z*w;g.beginPath();g.moveTo(-z*.72,-z*.72);g.lineTo(z*.72,z*.72);g.moveTo(z*.72,-z*.72);g.lineTo(-z*.72,z*.72);g.stroke()}g.restore()},
  /* ช่องผ่านเยื่อหุ้มเซลล์ บานซ้ายขวาเปิดปิดได้ */
  gt(o,q){const R=o.R,p=o.op(q)*R,w=R*.34,h=R*.44,a=Math.min(1,q*9,(1-q)*6);g.save();g.globalAlpha=a;g.translate(o.x,o.y);g.lineJoin='round';for(const s of [-1,1]){for(let i=0;i<3;i++){const X=s*(p+w+R*(.13+i*.2));for(const y of [-1,1]){g.beginPath();g.arc(X,y*h*.3,R*.085,0,TAU);g.strokeStyle=INK;g.lineWidth=R*.05;g.stroke();g.fillStyle='#ffc65a';g.fill()}}
    g.beginPath();g.roundRect(s<0?-p-w:p,-h/2,w,h,R*.11);g.strokeStyle=INK;g.lineWidth=R*.07;g.stroke();g.fillStyle=css(o.c);g.fill();g.beginPath();g.roundRect((s<0?-p-w:p)+w*.22,-h*.34,w*.2,h*.68,R*.04);g.fillStyle=css(mixc(o.c,WH,.55));g.fill()}g.restore()},
  /* เส้นเชื่อมลูกโซ่ มีแสงวิ่งไปตามสาย */
  ln(o,q){const n=o.p.length-1,h=cl(q/.55)*n,a=Math.min(1,(1-q)*6),P=[];for(let i=0;i<=n;i++){if(i<=h)P.push(o.p[i]);else{const f=h-i+1,m=o.p[i-1],k=o.p[i];if(f>0)P.push([m[0]+(k[0]-m[0])*f,m[1]+(k[1]-m[1])*f]);break}}if(P.length<2)return;g.lineCap=g.lineJoin='round';stroke(P,`rgba(22,36,43,${a})`,o.w*2);stroke(P,css(mixc(o.c,WH,.45),a),o.w);const z=cl((q-.5)/.3)*n,i=Math.min(n-1,z|0),f=z-i;if(q>.5&&q<.82){const X=o.p[i][0]+(o.p[i+1][0]-o.p[i][0])*f,Y=o.p[i][1]+(o.p[i+1][1]-o.p[i][1])*f,s=o.w*5;lit(()=>g.drawImage(dotS(o.c),X-s,Y-s,s*2,s*2))}},
  /* แถบแสงกวาด */
  sb(o,q){const x=o.x+(io(q)*2.6-1.3)*o.R,w=o.R*.34,h=o.R*1.35,a=Math.min(1,q*8,(1-q)*8),l=g.createLinearGradient(x-w,0,x+w,0);l.addColorStop(0,css(o.c,0));l.addColorStop(.42,css(o.c,.5*a));l.addColorStop(.5,css(WH,.95*a));l.addColorStop(.58,css(o.c,.5*a));l.addColorStop(1,css(o.c,0));g.fillStyle=l;g.fillRect(x-w,o.y-h,w*2,h*2)},
  /* ทางวนมีหัวลูกศร */
  tr(o,q){const r=o.R*o.rr,a=Math.min(1,q*8,(1-q)*6),t=o.sp*q;g.save();g.globalAlpha=a;g.translate(o.x,o.y);g.rotate(t);g.lineCap='round';for(let i=0;i<o.n;i++){const A=i/o.n*TAU+.34,B=(i+1)/o.n*TAU-.34;for(const [c,w] of [[INK,.13],[css(mixc(o.c,WH,.35)),.065]]){g.strokeStyle=g.fillStyle=c;g.lineWidth=o.R*w;g.beginPath();g.arc(0,0,r,A,B);g.stroke();const z=o.R*(c===INK?.17:.11);g.save();g.translate(Math.cos(B)*r,Math.sin(B)*r);g.rotate(B+TAU/4);poly([[z*1.25,0],[-z*.5,-z],[-z*.5,z]]);g.fill();g.restore()}}g.restore()},
  /* เกลียวคู่หมุน */
  hx(o,q){const R=o.R,a=Math.min(1,q*7,(1-q)*6),n=13,f=i=>o.t*4.4+i*.62,A=[],B=[];g.save();g.globalAlpha=a;g.translate(o.x,o.y);g.lineCap=g.lineJoin='round';for(let i=0;i<=n;i++){const y=(i/n*2.5-1.25)*R,x=Math.cos(f(i))*.5*R;A.push([x,y]);B.push([-x,y])}for(let i=0;i<=n;i++){const p=[A[i],B[i]];stroke(p,INK,R*.085);const m=[0,A[i][1]];stroke([A[i],m],i&1?'#ffd257':'#7ee08a',R*.045);stroke([m,B[i]],i&1?'#8fb8ff':'#ff8f7a',R*.045)}for(const [p,c] of [[A,css(o.c)],[B,css(mixc(o.c,[240,80,80],.7))]]){stroke(p,INK,R*.16);stroke(p,c,R*.09)}g.restore()},
  /* เส้นกระจก */
  mr(o,q){const h=o.R*1.15*out(cl(q*4)),a=Math.min(1,(1-q)*5);g.save();g.globalAlpha=a;g.setLineDash([o.R*.13,o.R*.09]);stroke([[o.x,o.y-h],[o.x,o.y+h]],INK,o.R*.08);stroke([[o.x,o.y-h],[o.x,o.y+h]],'#dff4ff',o.R*.035);g.restore()},
  /* จุดแสงลอย */
  dot(o,q,dt){o.vx*=1-dt*(o.dr||0);o.vy=o.vy*(1-dt*(o.dr||0))+(o.gy||0)*dt;if(o.to){const k=dt*(3+q*16);o.x+=(o.to.x-o.x)*k;o.y+=(o.to.y-o.y)*k}o.x+=o.vx*dt;o.y+=o.vy*dt;const s=o.s*(o.grow?q:1-q*q)*2;g.globalAlpha=cl(Math.min(1,q*8)*(1-q)*1.8);lit(()=>g.drawImage(dotS(o.c),o.x-s,o.y-s,s*2,s*2))},
  /* ประกายไฟพุ่ง ลากหาง */
  spk(o,q,dt){o.vx*=1-dt*3.2;o.vy=o.vy*(1-dt*3.2)+(o.gy||500)*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;g.lineCap='round';const a=1-q,p=[[o.x-o.vx*.045,o.y-o.vy*.045],[o.x,o.y]];stroke(p,css(o.c,a),o.s*(1-q*.6)+2);stroke(p,css(mixc(o.c,WH,.8),a),o.s*(1-q*.6)*.5)},
  /* เศษแตกมีขอบเข้ม */
  shd(o,q,dt){o.vy+=900*dt*U;o.vx*=1-dt*.9;o.x+=o.vx*dt;o.y+=o.vy*dt;o.r+=o.vr*dt;const s=o.s*(1-q**3);g.save();g.translate(o.x,o.y);g.rotate(o.r);g.scale(s,s);poly(o.p);g.fillStyle=css(o.c);g.strokeStyle=INK;g.lineWidth=.34;g.lineJoin='round';g.stroke();g.fill();g.restore()},
  ring(o,q){const r=o.r*out(q),w=o.w*(1-q);if(w<.4)return;g.beginPath();g.ellipse(o.x,o.y,r,r*(o.f||1),0,0,TAU);g.strokeStyle=css(o.c,(1-q)*.85);g.lineWidth=w*2;g.stroke();g.strokeStyle=css(WH,(1-q)*.9);g.lineWidth=w*.7;g.stroke()},
  /* รอยฟัน โค้งหัวท้ายแหลม กวาดเข้าแล้วหางตามออก */
  sl(o,q){const h=out(cl(q/.3)),t=cl((q-.28)/.72)**1.6,n=14,L=o.l,A=[],B=[];if(h-t<.02)return;for(let i=0;i<=n;i++){const u=t+(h-t)*i/n,x=(u-.5)*L,y=-Math.sin(u*Math.PI)*L*.16,w=Math.sin(i/n*Math.PI)**.8*o.w*(1-q*.5);A.push([x,y-w]);B.unshift([x,y+w*.45])}
    g.save();g.translate(o.x,o.y);g.rotate(o.a);g.lineJoin='round';poly([...A,...B]);g.strokeStyle=INK;g.lineWidth=7*U;g.stroke();g.strokeStyle=css(o.c);g.lineWidth=3.4*U;g.stroke();g.fillStyle=css(mixc(o.c,WH,.86));g.fill();g.restore()},
  /* สายฟ้า เปลี่ยนรูปทุก 45 มิลลิวินาที */
  bolt(o,q){if(!o.p||o.t-o.pt>.045){o.p=zig(o.a,o.b,o.j);o.pt=o.t;o.br=rd()<.7?(()=>{const m=o.p[1+Math.floor(rd(o.p.length-2))];return zig(m,[m[0]+rd(-90,90)*U,m[1]+rd(-80,80)*U],o.j*.5)})():null}const a=1-q*q;g.lineCap=g.lineJoin='round';for(const [p,k] of [[o.p,1],[o.br,.5]])if(p){stroke(p,css(mixc(o.c,[0,0,0],.45),a*.55),o.w*3.2*k);stroke(p,css(o.c,a),o.w*1.7*k);stroke(p,css(WH,a),o.w*.7*k)}},
  /* ลำแสง */
  beam(o,q){const w=o.w*Math.sin(Math.min(1,q*1.15)*Math.PI)**.6,h=out(cl(q/.3)),b=[o.a[0]+(o.b[0]-o.a[0])*h,o.a[1]+(o.b[1]-o.a[1])*h];g.lineCap='round';stroke([o.a,b],css(mixc(o.c,[0,0,0],.35),.4),w*1.5);stroke([o.a,b],css(o.c,.9),w);stroke([o.a,b],css(WH,.95),w*.45)},
  /* เส้นระเบิดแบบมังงะรอบจุดกระทบ */
  ray(o,q){const a=(1-q)*.9,r0=o.r*(.34+.5*out(q)),r1=o.r*(.9+.7*out(q));g.fillStyle=css(o.c||WH,a);for(const [an,w,l] of o.p){g.beginPath();g.moveTo(o.x+Math.cos(an-w*.4)*r0,o.y+Math.sin(an-w*.4)*r0);g.lineTo(o.x+Math.cos(an)*r1*l,o.y+Math.sin(an)*r1*l);g.lineTo(o.x+Math.cos(an+w*.4)*r0,o.y+Math.sin(an+w*.4)*r0);g.fill()}},
  /* เส้นความเร็วทั้งจอ พุ่งเข้าหาเป้า */
  spd(o,q){const R=Math.hypot(W,H),a=Math.sin(Math.min(1,q)*Math.PI)*.5;g.fillStyle=css(o.c,a);for(let i=0;i<46;i++){const an=rd(TAU),r0=R*rd(.24,.5),w=rd(.004,.016);g.beginPath();g.moveTo(o.x+Math.cos(an)*r0,o.y+Math.sin(an)*r0);g.lineTo(o.x+Math.cos(an-w)*R,o.y+Math.sin(an-w)*R);g.lineTo(o.x+Math.cos(an+w)*R,o.y+Math.sin(an+w)*R);g.fill()}},
  fl(o,q){g.fillStyle=css(o.c,o.a*(1-q)**1.6);g.fillRect(0,0,W,H)},
  /* โล่หกเหลี่ยม */
  hex(o,q){const s=q<.16?1.35-.35*out(q/.16):1,a=q<.6?1:1-(q-.6)/.4;g.save();g.globalAlpha=a;g.lineJoin='round';const p=hexa(o.x,o.y,o.r*s,Math.PI/6);poly(p);g.fillStyle=css(o.c,.2);g.fill();g.save();g.clip();const n=o.r*.3,sw=(q*2.4-.5)*o.r*2;g.lineWidth=1.6*U;for(let i=-4;i<5;i++)for(let j=-4;j<5;j++){const x=o.x+(i+(j&1)*.5)*n*1.74,y=o.y+j*n*1.5,f=cl(1-Math.abs(x-o.x+o.r-sw)/(o.r*.6));g.strokeStyle=css(mixc(o.c,WH,f*.8),.2+.8*f);poly(hexa(x,y,n*.96,Math.PI/6));g.stroke()}g.restore();poly(p);g.strokeStyle=INK;g.lineWidth=8*U;g.stroke();g.strokeStyle=css(mixc(o.c,WH,.35));g.lineWidth=4.4*U;g.stroke();g.restore()},
  /* วงเวท: orchem วงเบนซีน biochem วงจร ATP */
  gly(o,q){const s=o.r*(q<.3?out(q/.3):1+(q-.3)*.18),a=q<.7?1:1-(q-.7)/.3,r=o.t*2.4;g.save();g.globalAlpha=a;g.translate(o.x,o.y);const S=(f,w)=>{for(const [c,k] of [[INK,2.3],[css(o.c),1],[css(WH,.85),.36]]){g.strokeStyle=c;g.lineWidth=w*k*U;f()}},ci=R=>()=>{g.beginPath();g.arc(0,0,R,0,TAU);g.stroke()};
    S(ci(s),3.4);if(o.sub!=='orchem')S(ci(s*.8),1.8);g.save();g.rotate(r);if(o.sub==='orchem'){S(()=>{poly(hexa(0,0,s*.66));g.stroke()},4);S(ci(s*.4),3);S(()=>{for(const [x,y] of hexa(0,0,s*.66)){g.beginPath();g.arc(x,y,s*.07,0,TAU);g.stroke()}},2.6)}else{S(()=>{for(let i=0;i<2;i++){poly([0,1,2].map(j=>[Math.cos((j+i*.5)*TAU/3)*s*.79,Math.sin((j+i*.5)*TAU/3)*s*.79]));g.stroke()}},2.6)}g.restore();
    g.rotate(-r*1.5);S(()=>{g.setLineDash([s*.16,s*.1]);g.beginPath();g.arc(0,0,s*.9,0,TAU);g.stroke();g.setLineDash([])},2.2);g.restore()},
  /* ลูกพลังพุ่งไปหาเป้า: แคปซูล (ยา) คลื่นชีพจร (A&P) ลูกกลม (เวท) ทิ้งหางไว้ตามทาง */
  prj(o,q,dt){const px=o.x??o.a[0],py=o.y??o.a[1],e=q*q*(1.6-.6*q),x=o.a[0]+(o.b[0]-o.a[0])*e+Math.sin(q*Math.PI)*(o.cx||0),y=o.a[1]+(o.b[1]-o.a[1])*e+Math.sin(q*Math.PI)*(o.cy||0),an=Math.atan2(y-(o.y??o.a[1]),x-(o.x??o.a[0]));o.x=x;o.y=y;const s=o.s;/* หางแสงปล่อยตามเวลา จอ 30 หรือ 60 ภาพต่อวินาทีจึงหนาเท่ากัน */for(o.n=(o.n||0)+dt*(o.w&&o.lo?60:120);o.n>=1;o.n--){const f=rd();add({k:'dot',d:rd(.16,.34),x:x-(x-px)*f+rd(-s,s)*.4,y:y-(y-py)*f+rd(-s,s)*.4,vx:0,vy:0,s:s*rd(.5,1),c:o.c})}
    lit(()=>g.drawImage(dotS(o.c),x-s*2.6,y-s*2.6,s*5.2,s*5.2));if(o.w){const z=s*1.9,i=ob(o.w);g.save();g.translate(x,y);if(o.w[0]!=='=')g.rotate(i.n in HD?an+HD[i.n]:q*5);g.drawImage(i.im,-z,-z,z*2,z*2);g.restore();return}
    g.save();g.translate(x,y);g.rotate(an);g.lineJoin='round';g.strokeStyle=INK;g.lineWidth=4*U;
    if(o.sub==='drug'){g.beginPath();g.roundRect(-s*1.3,-s*.62,s*2.6,s*1.24,s*.62);g.stroke();g.fillStyle='#fff6e4';g.fill();g.beginPath();g.roundRect(0,-s*.62,s*1.3,s*1.24,[0,s*.62,s*.62,0]);g.fillStyle=css(o.c);g.fill()}
    else if(o.sub==='ap'){const p=[[-1.9,0],[-1,0],[-.55,-1],[0,1.1],[.5,-.7],[.85,0],[1.7,0]].map(([a,b])=>[a*s,b*s]);g.lineCap='round';stroke(p,INK,s*.85);stroke(p,css(o.c),s*.5);stroke(p,'#fff',s*.18)}
    else{g.beginPath();g.arc(0,0,s*.72,0,TAU);g.stroke();g.fillStyle=css(mixc(o.c,WH,.6));g.fill()}g.restore()},
  /* ภาพบอสแตกเป็นชิ้นสามเหลี่ยม: นิ่งสั่นก่อน hd วินาที แล้วกระจาย */
  tile(o,q,dt){const go_=o.t-o.hd;let x=o.x,y=o.y;if(go_>0){o.vy+=700*dt*U;o.x+=o.vx*dt;o.y+=o.vy*dt;o.r+=o.vr*dt;x=o.x;y=o.y}else{x+=rd(-2.4,2.4)*U;y+=rd(-2.4,2.4)*U}const f=cl(go_/(o.d-o.hd)),s=1-f*f*.75;g.save();g.globalAlpha=1-f**3;g.translate(x,y);g.rotate(o.r);g.scale(s,s);g.beginPath();o.p.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.closePath();g.save();g.clip();g.drawImage(o.im,o.sx,o.sy,o.sw,o.sh,-o.w/2,-o.h/2,o.w,o.h);const fw=go_<0?cl(o.t/o.hd)*.8:cl(.8-f*3);if(fw>.02){g.globalAlpha*=fw;g.drawImage(o.wi,o.sx,o.sy,o.sw,o.sh,-o.w/2,-o.h/2,o.w,o.h)}g.restore();if(o.full&&go_>-.12){g.strokeStyle=css(WH,cl(.9-f*2.2));g.lineWidth=1.6*U;g.stroke()}g.restore()},
  pls(o,q,dt){o.y+=o.vy*dt;const s=o.s*(q<.2?q*5:1),w=s*.36;g.save();g.globalAlpha=q<.6?1:1-(q-.6)/.4;g.translate(o.x+Math.sin(o.t*4+o.o)*5*U,o.y);g.beginPath();for(const [a,b] of [[-w,-s],[w,-s],[w,-w],[s,-w],[s,w],[w,w],[w,s],[-w,s],[-w,w],[-s,w],[-s,-w],[-w,-w]])g.lineTo(a,b);g.closePath();g.strokeStyle=INK;g.lineWidth=3.4*U;g.lineJoin='round';g.stroke();g.fillStyle=css(o.c);g.fill();g.restore()},
  bub(o,q,dt){o.y+=o.vy*dt;const s=o.s*(q<.25?q*4:1);g.save();g.globalAlpha=q<.75?1:1-(q-.75)*4;g.beginPath();g.arc(o.x+Math.sin(o.t*5+o.o)*6*U,o.y,s,0,TAU);g.fillStyle=css(o.c,.9);g.fill();g.strokeStyle=INK;g.lineWidth=3*U;g.stroke();g.beginPath();g.arc(o.x+Math.sin(o.t*5+o.o)*6*U-s*.3,o.y-s*.35,s*.22,0,TAU);g.fillStyle='#fff';g.fill();g.restore()},
  /* ลูกศรขึ้นหรือลง */
  arr(o,q,dt){o.y+=o.vy*dt;const s=o.s,u=o.vy<0?1:-1;g.save();g.globalAlpha=Math.sin(Math.min(1,q)*Math.PI)**.6;g.translate(o.x,o.y);g.scale(1,u);poly([[0,-s],[s*.9,s*.1],[s*.36,s*.1],[s*.36,s],[-s*.36,s],[-s*.36,s*.1],[-s*.9,s*.1]]);g.lineJoin='round';g.strokeStyle=INK;g.lineWidth=3.4*U;g.stroke();g.fillStyle=css(o.c);g.fill();g.restore()},
  /* เสาแสงตอนลงสนาม */
  pil(o,q){const w=o.w*(q<.25?out(q*4):1-(q-.25)/.75*.9);g.globalAlpha=1-q*q;const l=g.createLinearGradient(o.x-w/2,0,o.x+w/2,0);for(const [t,c,a] of [[0,o.c,0],[.22,o.c,.55],[.38,mixc(o.c,WH,.6),.9],[.5,WH,.98],[.62,mixc(o.c,WH,.6),.9],[.78,o.c,.55],[1,o.c,0]])l.addColorStop(t,css(c,a));g.fillStyle=l;g.fillRect(o.x-w/2,o.y-o.h,w,o.h);g.beginPath();g.ellipse(o.x,o.y,w/2,w*.13,0,0,Math.PI);g.fill()}};
/* ---------- วงจร ---------- */
function size(){if(!cv)return;const r=host.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5,Math.sqrt(1.8e6/Math.max(1,r.width*r.height)));W=r.width;H=r.height;U=cl(Math.min(Math.sqrt(W*H)/620,H/520),.62,1.3);cv.width=Math.round(W*d);cv.height=Math.round(H*d);g=cv.getContext('2d');g.setTransform(d,0,0,d,0,0)}
function at(e){if(typeof e==='string')e=document.getElementById(e);if(!e||!cv)return null;let r=e.getBoundingClientRect();if(r.width<4){e=e.closest('.who');if(!e)return null;r=e.getBoundingClientRect()}const h=host.getBoundingClientRect();return {x:r.left-h.left+r.width/2,y:r.top-h.top+r.height/2,w:r.width,h:r.height}}
/* ภาพบอสเป็นกรอบกว้าง ตัวจริงเล็กกว่า ใช้ด้านที่สั้นกว่าเป็นขนาดตัว */
const bd=e=>{const a=at(e);if(!a)return null;a.r=Math.min(a.w,a.h)*.5;return a};
function go(){if(!on&&cv){on=1;last=performance.now();const id=++run;requestAnimationFrame(t=>frame(t,id))}}
function frame(now,id){if(id!==run)return;if(!cv||!cv.isConnected){on=0;P=[];return}const gap=now-last,dt=cl(gap/1000,0,.05);last=now;av+=(Math.min(gap,100)-av)*.05;if(P.length<25)beat(gap);const w0=performance.now();g.clearRect(0,0,W,H);
  const go_=au.filter(a=>!a.stop());for(const a of go_)aura(a,dt,now);const L=P;P=[];for(const o of L){o.t+=dt;if(o.t<0){P.push(o);continue}const q=o.t/o.d;if(q>=1){if(o.end)try{o.end()}catch(e){}continue}g.globalAlpha=1;try{DR[o.k](o,q,dt)}catch(e){console.error(e);continue}P.push(o)}g.globalAlpha=1;wk+=(performance.now()-w0-wk)*.08;
  if(P.length||go_.length)requestAnimationFrame(t=>frame(t,id));else{on=0;g.clearRect(0,0,W,H)}}
/* ออร่ารอบบอสตลอดเวลา: โกรธมีสะเก็ดไฟกับสายฟ้า ชาร์จดูดแสงเข้าตัว Lv. สูงมีแสงทองลอย */
function aura(a,dt,now){if(!a.b||now-a.bt>500){a.b=bd(a.e);a.bt=now;a.tg=a.b&&a.b.w>a.b.h*2}const b=a.b;if(!b||busy(2.04))return;
  /* ป้ายชื่อแบนกว้าง (โหมดดวล): แสงลอยจากขอบบน ไม่บังตัวเลข */
  if(a.tg){const c=a.chg?[255,186,60]:[255,92,44];a.n=(a.n||0)+dt*(a.chg&&a.rage?34:20);while(a.n>1){a.n--;const d=a.chg&&(!a.rage||rd()<.5)?c:[255,92,44];add({k:'dot',d:rd(.5,1),x:b.x+rd(-.5,.5)*b.w,y:b.y-b.h*.46,vx:rd(-8,8)*U,vy:-rd(26,80)*U,s:rd(3,7)*U,c:d})}return}
  if(a.rage){a.n=(a.n||0)+dt*24;while(a.n>1){a.n--;const s=rd()<.5?-1:1;add({k:'dot',d:rd(.7,1.4),x:b.x+s*b.r*rd(.35,1.1),y:b.y+b.r*rd(-.1,.95),vx:s*rd(4,22)*U,vy:-rd(60,150)*U,s:rd(3,7.5)*U,c:rd()<.35?a.c:[255,100,34]})}
    a.z=(a.z??.6)-dt;if(a.z<0){a.z=rd(.7,1.7);const t=rd(TAU),p=[b.x+Math.cos(t)*b.r*.75,b.y+Math.sin(t)*b.r*.6],u=t+rd(.5,1.1);add({k:'bolt',d:.22,a:p,b:[b.x+Math.cos(u)*b.r*1.12,b.y+Math.sin(u)*b.r*.85],j:16*U,w:2.2*U,c:[255,110,50]})}}
  if(a.chg){a.m=(a.m||0)+dt*30;while(a.m>1){a.m--;const t=rd(TAU),r=b.r*rd(1.3,2);add({k:'dot',d:rd(.45,.75),x:b.x+Math.cos(t)*r,y:b.y+Math.sin(t)*r,vx:0,vy:0,to:b,s:rd(4,9)*U,c:[255,186,60]})}}
  if(a.lv>=5){a.l=(a.l||0)+dt*(2+a.lv);while(a.l>1){a.l--;const t=rd(TAU);add({k:'dot',d:rd(1,1.8),x:b.x+Math.cos(t)*b.r*rd(.75,1.1),y:b.y+Math.sin(t)*b.r*rd(.5,.95),vx:0,vy:-rd(18,46)*U,s:rd(2.5,6)*U,c:a.lv>=10?[255,80,200]:[255,206,80]})}}}
/* ---------- ส่วนประกอบ ---------- */
const SHP=[[[-.9,-.5],[.3,-.9],[.9,.4],[-.2,.8]],[[-.8,.5],[0,-.95],[.85,.6]],[[-.6,-.8],[.8,-.5],[.5,.8],[-.9,.3]]];
const sparks=(b,n,c,v=620,s=5)=>many(n,()=>{const t=rd(TAU),k=rd(.35,1)*v*U;return{k:'spk',d:rd(.28,.6),x:b.x,y:b.y,vx:Math.cos(t)*k,vy:Math.sin(t)*k-120*U,s:rd(.5,1)*s*U,c}}),
  shards=(b,n,c,v=420,s=10)=>many(n,i=>{const t=rd(TAU),k=rd(.4,1)*v*U;return{k:'shd',d:rd(.5,.95),x:b.x+Math.cos(t)*10*U,y:b.y+Math.sin(t)*10*U,vx:Math.cos(t)*k,vy:Math.sin(t)*k-190*U,r:rd(TAU),vr:rd(-12,12),s:rd(.5,1)*s*U,p:SHP[i%3],c:mixc(c,rd()<.4?WH:c,.45)}}),
  ring=(b,r,w,c,d=.45,t=0,f)=>add({k:'ring',d,t:-t,x:b.x,y:b.y,r:r*U,w:w*U,c,f}),
  rays=(b,r,n=16,c,d=.32,t=0)=>add({k:'ray',d,t:-t,x:b.x,y:b.y,r,c,p:Array.from({length:n},(_,i)=>[(i+rd(-.3,.3))/n*TAU,rd(.05,.16),rd(.65,1.15)])}),
  slash=(b,l,w,a,c,t=0,d=.34)=>add({k:'sl',d,t:-t,x:b.x,y:b.y,l:l*U,w:w*U,a,c});
/* ---------- ท่าประจำการ์ด ---------- */
/* x: A ของที่เคลื่อนไหว B ของที่เป้าหมาย D เวลาทั้งฉาก n(จำนวน) o วาดของ mid ของตรงกลาง at ทำเมื่อถึงเวลา rg วงแหวน sp ประกาย */
const DIE=/^(bact|cocci|virus|fungus|tumor|mite|stone|bub|clot)/,DOCK=/^(pill|key|lock|glass|=Ab|=product|=50S)/,SWAY=/^(snow|feather|leaf|moon|flower)/;
const ACT={
  rain(x){x.mid(x.B,.44,q=>[0,.14+Math.sin(q*30)*.012]);const n=x.n(13);for(let i=0;i<n;i++){const X=((i*.618)%1*2-1)*1.08,e=rd(-.1,.72),s=x.as*rd(.8,1.12),r=rd(-.5,.5),w=SWAY.test(x.A),t=i/n*x.D*.5;x.o(x.A,t,x.D*(w?.5:.38),q=>[X+(w?Math.sin(q*7+i)*.12:0),-1.6+(1.6+e)*(w?q:q*q),s,r+(w?q*2:0),fa(q,.12,.9)],{end:()=>x.sp(X,e,2,160)})}},
  jet(x){const k=/^(needle|tube)/.test(x.A),n=k?Math.min(3,x.n(3)):x.n(11),d=x.dir,hx=.1*d;x.mid(x.B,.46,q=>[hx+(q>.2&&q<.75?Math.sin(q*90)*.03:0),.05]);for(let i=0;i<n;i++){const t=.06*x.D+i/n*x.D*.5,y0=rd(.1,.8),y1=rd(-.22,.22),s=(k?.4:x.as)*rd(.9,1.1),a=Math.atan2(y1-y0,1.9*d),h=x.hd(x.A,a);x.o(x.A,t,x.D*.26,q=>{const e=q<.8?(q/.8)**1.5:1;return[(-1.9+1.8*e)*d+hx,y0+(y1-y0)*e-Math.sin(e*3.14)*.16,s,h??q*5,fa(q,.1,.84)]},{end:()=>{x.sp(hx-.1*d,y1,k?6:3,260);if(k)x.rg(hx,y1,.5,4)}})}},
  orb(x){x.mid(x.B,.42,q=>[0,0,1+.12*sg(q,.66,.72)-.12*sg(q,.72,.82)]);const n=Math.max(3,x.n(6));for(let i=0;i<n;i++)x.o(x.A,0,x.D,q=>{const a=i/n*TAU+q*7.5,r=(1.35-.55*io(sg(q,.3,.68)))*(q<.15?out(q/.15):1),z=Math.sin(a);return[Math.cos(a)*r,z*r*.42,x.as*(1+z*.24),0,fa(q,.1,.88)*(.78+.22*z)]});x.at(.68,()=>{x.rg(0,0,1,6);x.sp(0,0,8,260)})},
  burst(x){const k=DIE.test(x.B);x.mid(x.B,.46,q=>q<.3?[Math.sin(q*110)*.05*(q/.3),0,1+q*.7]:[0,0,k?0:1.28-.34*out(sg(q,.3,.5))]);x.at(.3,()=>{x.rg(0,0,1.25,9);if(k)shards(x.p(0,0),9,ob(x.B).c,420,10);x.sp(0,0,12,520)});const n=x.n(13);for(let i=0;i<n;i++){const a=(i+rd(-.25,.25))/n*TAU,r=rd(.95,1.5),s=x.as*rd(.8,1.15),v=rd(-4,4);x.o(x.A,x.D*.3,x.D*rd(.5,.68),q=>{const e=out(q);return[Math.cos(a)*r*e,Math.sin(a)*r*e*.85+q*q*.5,s*(q<.2?q*5:1),v*q,cl((1-q)*3.4)]})}},
  rise(x){x.mid(x.B,.44,q=>[0,.22,1+Math.sin(q*18)*.04]);const n=x.n(11);for(let i=0;i<n;i++){const X=((i*.618)%1*2-1)*.85,s=x.as*rd(.8,1.15),e=rd(1.1,1.55);x.o(x.A,i/n*x.D*.48,x.D*.5,q=>[X*(.5+.5*q)+Math.sin(q*8+i)*.07,.35-e*out(q),s*(q<.25?q*4:1),0,fa(q,.15,.7)])}},
  wave(x){x.mid(x.B,.42,q=>[0,0,1+.16*Math.max(0,Math.sin(q*21))]);const n=Math.max(5,x.n(10));for(let i=0;i<n;i++)x.o(x.A,i*x.D*.034,x.D*.64,q=>{const X=-1.7+3.4*q;return[X,Math.sin(X*4.2)*.46,x.as*.95,0,fa(q,.1,.9)]});x.rg(0,0,1,5,.3);x.rg(0,0,1.2,5,.55)},
  chain(x){const n=Math.max(4,Math.round(x.n(6))),p=Array.from({length:n+1},(_,i)=>{const u=i/n;return[(-1.35+2.15*u)*x.dir,(i===n?-.05:(i&1?-.2:.24))]});add({k:'ln',must:1,t:-x.t0,d:x.D,p:p.map(([a,b])=>{const z=x.p(a,b);return[z.x,z.y]}),w:.07*x.R,c:x.c});for(let i=0;i<n;i++)x.o(x.A,x.D*.5*i/n,x.D*(1-.5*i/n),q=>[p[i][0],p[i][1],x.as*1.05*(q<.2?bk(q/.2):1),0,cl((1-q)*7)]);x.o(x.B,x.D*.5,x.D*.5,q=>[p[n][0],p[n][1],.44*(q<.25?bk(q*4):1+.1*Math.sin(q*20)*(1-q)),0,cl((1-q)*4)]);x.at(.55,()=>x.rg(p[n][0],p[n][1],.8,6))},
  grow(x){const n=Math.max(5,x.n(9));x.mid(x.B,.42,q=>[0,0,1+.1*sg(q,.6,.68)-.1*sg(q,.68,.8)]);for(let i=0;i<n;i++){const a=i/n*TAU-TAU/4,t=x.D*(.06+.46*i/n);x.o(x.A,t,x.D-t,q=>{const k=q<.3?bk(q/.3):1,r=.5+.34*Math.min(1,q*4)-.05*Math.sin(q*9);return[Math.cos(a)*r,Math.sin(a)*r,x.as*1.16*k,x.sp1?a+TAU/4:0,cl((1-q)*6)]})}x.at(.62,()=>{x.rg(0,0,1.15,7);x.sp(0,0,8,300)})},
  suck(x){const d=x.dir;x.mid(x.B,.46,q=>[Math.sin(q*70)*.015,.08,1-.2*sg(q,.15,.75)]);const X=1.35*d,Y=-1;for(let i=0;i<3;i++)x.rg(X,Y,.42,5,.12+i*.2);const n=x.n(13);for(let i=0;i<n;i++){const a=rd(TAU),r=rd(.05,.34),s=x.as*rd(.8,1.1),v=rd(-.35,.35);x.o(x.A,i/n*x.D*.5,x.D*.42,q=>{const e=q*q*(1.5-.5*q),x0=Math.cos(a)*r,y0=Math.sin(a)*r;return[x0+(X-x0)*e+Math.sin(e*3.14)*v,y0+(Y-y0)*e+Math.sin(e*3.14)*(.24+v),s*(q<.2?q*5:1-.7*sg(q,.6,1)),x.hd(x.A,Math.atan2(Y,X))??q*4,fa(q,.1,.9)]})}},
  slam(x){const d=x.dir,hm=x.A.startsWith('hammer'),nd=x.A.startsWith('needle');x.mid(x.B,.42,q=>{const k=sg(q,.24,.28)*(1-sg(q,.3,.55));return[0,.3+.1*k,1,0,1+.35*k,1-.5*k]});x.o(x.A,0,x.D,q=>{const e=q<.25?(q/.25)**2.4:1,b=q>.25&&q<.5?Math.sin((q-.25)*12.5)*.1:0;return[hm?-.5*d*e:0,-2.1+1.82*e-b,.56,nd?-TAU/4:hm?-1.1+1.5*e:(1-e)*.4,cl((1-q)*6)]});x.at(.25,()=>{x.rg(0,.35,1.5,12,0,.4);rays(x.p(0,.1),x.R*1.3,16,mixc(x.c,WH,.5));shards(x.p(0,.3),8,x.c,420,9);x.sp(0,.2,12,560)})},
  seal(x){x.mid(x.B,.48,q=>q>.34?[Math.sin(q*80)*.03*(1-sg(q,.34,.55)),0,1-.08*sg(q,.34,.4)]:[0,0,1]);x.o(x.A,0,x.D,q=>{const e=io(sg(q,.04,.3)),f=sg(q,.36,.85);return[-x.dir*(1.7-1.06*e+f*.5),-.5+.2*e+f*f*.95,.33,-f*2,cl((1-f)*2.2)*cl(q*12)]});add({k:'xx',must:1,t:-(x.t0+x.D*.32),d:x.D*.68,x:x.p(0,0).x,y:x.p(0,0).y,r:x.R*.78});if(x.B[0]==='=')x.o(x.B,x.D*.52,x.D*.48,q=>[0,0,.44,0,cl(q*6)*cl((1-q)*3)]);x.at(.35,()=>{x.rg(0,0,1.05,9,0,1,[240,70,50]);x.sp(0,0,10,420)})},
  cut(x){x.o(x.A,0,x.D*.3,q=>[q>.6?Math.sin(q*90)*.03:0,0,.54*(q<.5?bk(q*2):1)]);const a=-.5;x.at(.27,()=>{slash(x.p(0,0),x.R*2.5/U,11,-TAU/4+.28,x.c);x.sp(0,0,12,520)});for(const h of [-1,1])x.o(x.A,x.D*.3,x.D*.62,q=>[h*(.06+.72*out(q)),q*q*.75,.54,h*q*.9,cl((1-q)*2.6)],{h});x.o(x.B,x.D*.4,x.D*.6,q=>[0,-.05,.4*(q<.25?bk(q*4):1),0,cl((1-q)*5)]);x.at(.44,()=>x.rg(0,0,.9,6))},
  twin(x){x.mid(x.B,.32,q=>[0,0,1+.25*sg(q,.56,.62)-.15*sg(q,.62,.8)]);const b=x.p(0,0);add({k:'mr',must:1,t:-(x.t0+x.D*.1),d:x.D*.5,x:b.x,y:b.y,R:x.R});for(const h of [-1,1])x.o(x.A,0,x.D,q=>{const e=bk(sg(q,.06,.36)),z=io(sg(q,.5,.62))*.16;return[h*(2-1.06*e-z),Math.sin(q*9)*.03,.42,0,cl(q*10)*cl((1-q)*6),h]});x.at(.58,()=>{x.rg(0,0,1.2,7);x.sp(0,0,10,360)})},
  beat(x){const B=q=>{const p=(q*2.6)%1;return Math.max(0,1-Math.abs(p-.12)/.12)+.55*Math.max(0,1-Math.abs(p-.36)/.1)};x.mid(x.A,.52,q=>[0,0,1+.24*B(q)*(q<.9)]);const n=Math.max(3,x.n(5));for(const k of [0,1]){const t=(.12+k)/2.6;x.at(t,()=>{x.rg(0,0,1.25,8);x.sp(0,0,5,300)});for(let i=0;i<n;i++){const a=(i+k*.5)/n*TAU-TAU/4;x.o(x.B,x.D*t,x.D*.5,q=>{const r=.35+1*out(q);return[Math.cos(a)*r,Math.sin(a)*r*.86,x.bs*(q<.2?q*5:1),0,cl((1-q)*2.8)]})}}},
  gate(x){const b=x.p(0,-.12);x.mid(x.B,.4,q=>[0,.68,1+.1*Math.max(0,Math.sin(q*24))*(q>.35&&q<.85)]);const n=x.n(11);for(let i=0;i<n;i++){const X=((i*.618)%1*2-1)*.6,e=rd(-.16,.16),s=x.as*.92,t=x.D*(.1+.5*i/n);x.o(x.A,t,x.D*.36,q=>{const k=sg(q,0,.45),y=-1.5+2.05*q;return[X*(1-out(k))+e*sg(q,.6,1),y,s,x.hd(x.A,TAU/4)??0,fa(q,.15,.88)]})}add({k:'gt',must:1,t:-x.t0,d:x.D,x:b.x,y:b.y,R:x.R,c:ob(x.B).c,op:q=>.03+.25*bk(sg(q,.08,.24))-.25*sg(q,.86,.95)});x.at(.16,()=>x.rg(0,-.12,.8,6))},
  shut(x){const b=x.p(0,-.02);x.mid(x.B,.4,q=>[0,.72,1-.06*sg(q,.2,.3)]);const n=x.n(9);for(let i=0;i<n;i++){const X=((i*.618)%1*2-1)*.55,o=Math.sign(X||1)*rd(.5,1.1),t=x.D*(.12+.42*i/n),r=rd(-3,3);x.o(x.A,t,x.D*.42,q=>q<.42?[X*(1-.5*q),-1.5+1.17*(q/.42)**1.6,x.as,0,cl(q*10)]:[X*.79+o*out(sg(q,.42,1)),-.33-Math.sin(sg(q,.42,1)*3.14)*.5,x.as,r*sg(q,.42,1),cl((1-q)*3)])}add({k:'gt',must:1,t:-x.t0,d:x.D,x:b.x,y:b.y,R:x.R,c:mixc(ob(x.B).c,[120,130,140],.35),op:q=>.24*(1-sg(q,.12,.17))});x.at(.17,()=>{x.rg(0,0,1.1,9);x.sp(0,0,12,460)});add({k:'xx',must:1,t:-(x.t0+x.D*.3),d:x.D*.6,x:b.x,y:b.y,r:x.R*.26})},
  key(x){const d=x.dir;x.mid(x.B,.46,q=>[.46*d,.04,1+.2*sg(q,.34,.4)-.14*sg(q,.4,.55)+(q>.5?.04*Math.sin(q*32):0)]);x.o(x.A,0,x.D,q=>{const e=bk(sg(q,.05,.35));return[-d*(1.95-1.5*e),-.75+.72*e,.4*(1+.12*sg(q,.34,.4)-.12*sg(q,.4,.5)),(x.hd(x.A,d>0?0:Math.PI)??0)+(1-e)*-.9,cl(q*10)*cl((1-q)*6)]});x.at(.35,()=>{x.rg(0,0,1,9);rays(x.p(0,0),x.R*1.15,14,mixc(x.c,WH,.5));x.sp(0,0,12,460)});x.rg(.46*d,0,1.25,6,.52);x.rg(.46*d,0,1.4,5,.68)},
  block(x){const d=x.dir,k=DOCK.test(x.A),w=k?x.A:x.sub==='drug'?'pill':'lock';x.mid(x.B,.46,q=>[.42*d,0,1]);x.o(w,0,x.D,q=>{const e=bk(sg(q,.03,.24)),h=q>.3&&q<.8?Math.sin(q*60)*.02:0;return[-d*(1.75-1.42*e)+h,0,.34,k&&x.hd(w,d>0?0:Math.PI)||0,cl(q*12)*cl((1-q)*6)]});x.at(.24,()=>{x.rg(-.1*d,0,.9,8);x.sp(-.2*d,0,8,360)});const n=k?0:Math.max(3,x.n(6));for(let i=0;i<n;i++){const t=x.D*(.2+.34*i/n),y=rd(-.9,.9),v=rd(-1,1),r=rd(-5,5);x.o(x.A,t,x.D*.42,q=>q<.45?[-d*(1.95-1.08*(q/.45)),y*(1-q/.45*.85),x.as,0,cl(q*9)]:[-d*(.87+.95*out(sg(q,.45,1))),y*.15+v*sg(q,.45,1),x.as,r*(q-.45),cl((1-q)*3.4)])}if(k)x.at(.45,()=>add({k:'hex',must:1,d:x.D*.45,x:x.p(0,0).x,y:x.p(0,0).y,r:x.R*.9,c:x.c}))},
  swap(x){const b=x.p(0,0),th=q=>Math.PI*bk(sg(q,.24,.62));add({k:'tr',must:1,t:-x.t0,d:x.D,x:b.x,y:b.y,R:x.R,rr:1.02,n:2,sp:3.6,c:mixc(x.c,ob(x.B).c,.5)});for(const [w,o] of [[x.A,Math.PI],[x.B,0]])x.o(w,0,x.D,q=>{const a=o+th(q),k=q<.16?bk(q/.16):1;return[Math.cos(a)*.56,Math.sin(a)*.5,(w[0]==='='?.42:.44)*k*(1+.14*Math.sin(a)),0,cl((1-q)*6)]});x.at(.56,()=>{x.sp(-.56,0,6,300);x.sp(.56,0,6,300);x.rg(0,0,1.2,6)})},
  loop(x){const b=x.p(0,0),c=x.B[0]!=='=',n=c?5:6;if(c)x.mid(x.B,.42,q=>[0,0,1+.07*Math.sin(q*24)]);add({k:'tr',must:1,t:-x.t0,d:x.D,x:b.x,y:b.y,R:x.R,rr:.92,n,sp:5.6,c:x.c});for(let i=0;i<n;i++){const w=c||!(i&1)?x.A:x.B;x.o(w,i*.02,x.D-i*.02,q=>{const a=i/n*TAU+q*5.6;return[Math.cos(a)*.92,Math.sin(a)*.92,x.as*1.16*(q<.18?bk(q/.18):1),0,cl((1-q)*6)]})}},
  helix(x){const b=x.p(0,0);add({k:'hx',must:1,t:-x.t0,d:x.D,x:b.x,y:b.y,R:x.R,c:x.A==='dna'?PAL.s:x.c});const n=Math.max(3,x.n(5));for(let i=0;i<n;i++)x.o(x.A,0,x.D,q=>{const u=(i/n+q*.55)%1,a=q*x.D*4.4+u*8;return[Math.cos(a)*.56,-1.2+2.4*u,x.as*(1+.25*Math.sin(a)),0,fa(u,.1,.9)*fa(q,.12,.86)*(.75+.25*Math.sin(a))]});x.o(x.B,x.D*.22,x.D*.78,q=>[0,0,.4*(q<.25?bk(q*4):1),0,cl((1-q)*5)]);x.at(.3,()=>{x.rg(0,0,1,7);x.sp(0,0,8,300)})},
  fog(x){x.mid(x.B,.44);const z=x.p(0,0);many(x.lv>1?14:8,i=>({k:'puf',t:-(x.t0+i*.03),d:x.D*.85,x:z.x+rd(-1.3,.5)*x.R*x.dir,y:z.y+rd(-.7,.7)*x.R,vx:rd(.3,.9)*x.R*x.dir,vy:rd(-.2,.1)*x.R,s:x.R*rd(.4,.7),c:x.c}));const n=x.n(8);for(let i=0;i<n;i++){const y=rd(-.75,.75),s=x.as*rd(.8,1.1);x.o(x.A,i/n*x.D*.35,x.D*.62,q=>[(-1.5+2.7*out(q)*(.6+.4*(i%3)/2))*x.dir,y+Math.sin(q*7+i)*.14,s,Math.sin(q*5+i)*.3,fa(q,.15,.7)])}},
  flame(x){x.mid(x.B,.44,q=>[Math.sin(q*60)*.012,0,1+Math.sin(q*40)*.03]);const n=x.n(11);for(let i=0;i<n;i++){const X=((i*.618)%1*2-1)*.72,s=rd(.2,.32),f=i;x.o('flame',i/n*x.D*.36,x.D*.52,q=>[X*(1-.35*q),.55-.75*q-Math.abs(X)*.1,s*(q<.2?q*5:1-.5*q)*(1+.14*Math.sin(q*50+f)),Math.sin(q*18+f)*.12,fa(q,.1,.6)])}const z=x.p(0,.5);many(x.lv>1?20:10,()=>({k:'dot',t:-(x.t0+rd(x.D*.6)),d:rd(.5,.9),x:z.x+rd(-.8,.8)*x.R,y:z.y,vx:0,vy:-rd(1,2.2)*x.R,s:rd(4,9)*U,c:[255,rd(90,200),40]}));if(x.A!=='flame'){const m=Math.max(3,x.n(6));for(let i=0;i<m;i++){const X=((i*.618)%1*2-1);x.o(x.A,x.D*(.1+.4*i/m),x.D*.48,q=>[X*(.55+.4*q),.2-1.45*out(q),x.as*(q<.2?q*5:1),0,fa(q,.1,.72)])}}},
  wall(x){x.mid(x.B,.36,q=>[0,-.66]);const f=x.A.startsWith('plip'),n=f?(x.lv>1?8:6):(x.lv>1?5:4),s=f?.24:.24,W=f?2.5/n:.56;for(let j=0;j<2;j++)for(let i=0;i<n;i++){const X=(i-(n-1)/2)*W+(f?0:(j?.14:-.14)),Y=f?(j?.5:.04):(j?.46:.16),t=x.D*(.04+.34*((j?n-1-i:i)+j*n*.35)/n);x.o(x.A,t,x.D-t,q=>{const e=bk(sg(q,0,.24));return[X,Y+(j?1:-1)*1.2*(1-e),s,0,cl(q*9)*cl((1-q)*6),1,f&&j?-1:1]})}x.at(.62,()=>{x.rg(0,.28,1.5,8,0,.4);x.sp(0,.28,10,360)})},
  clump(x){x.mid(x.B,.38,q=>[0,0,1+.26*sg(q,.52,.57)-.22*sg(q,.57,.75)]);const n=Math.max(5,x.n(10));for(let i=0;i<n;i++){const a=i/n*TAU+rd(-.2,.2),t=rd(x.D*.14),e=rd(.42,.6);x.o(x.A,t,x.D-t,q=>{const k=io(sg(q,0,.5)),z=sg(q,.5,.56)*(1-sg(q,.56,.72));return[Math.cos(a+k*1.5)*(1.6-(1.6-e)*k-z*.1),Math.sin(a+k*1.5)*(1.6-(1.6-e)*k-z*.1)*.92,x.as*1.1,k*1.5,cl(q*8)*cl((1-q)*6)]})}x.at(.55,()=>{x.rg(0,0,1.15,9);x.sp(0,0,10,380)})},
  scan(x){const b=x.p(0,0),s=q=>sg(q,.2,.6);x.o(x.A,0,x.D*.72,q=>[0,0,.52*(q<.2?bk(q*5):1),0,cl((1-q)*3)]);add({k:'sb',must:1,t:-(x.t0+x.D*.16),d:x.D*.48,x:b.x,y:b.y,R:x.R,c:x.c});x.o(x.B,x.D*.42,x.D*.58,q=>[0,0,.5*(q<.3?bk(q/.3):1),0,cl(q*6)*cl((1-q)*5)]);x.at(.46,()=>{x.rg(0,0,1.15,7);x.sp(0,0,12,340)})}};/*ACT*/
/* เล่นฉากของการ์ดที่จุด b รัศมี R · v คือ 'ท่า ของ ของที่เป้าหมาย' · lv 2 เต็ม 1 ย่อ · หลายใบพร้อมกันเล่นไล่กัน */
let SQ=[],srw='',srT=0;const spec=v=>{const [a,A,B]=(v||'').split(' ');return ACT[a]?{a,A,B:B||A}:null},arm=v=>{const z=spec(v);if(z){srw=z.A;srT=performance.now()}return z};
function play(b,R,v,lv,t0=0,sub,dir=1){const z=spec(v);if(!z)return;const now=performance.now();SQ=SQ.filter(t=>now-t<420);const k=SQ.length;if(k>4)return;SQ.push(now);t0+=k*.14;if(k&&lv<2)b={...b,x:b.x+(k&1?1:-1)*R*.5*Math.ceil(k/2)};
  const D=lv>1?1.5:1.12,A=z.A,x={...z,R,D,lv,t0,sub,dir,c:ob(A).c,as:A[0]==='='?(lv>1?.27:.34):(lv>1?.23:.28),bs:z.B[0]==='='?.28:.23,sp1:/^(brick|patch|feather)/.test(A),n:n=>Math.max(2,Math.round(n*(lv>1?1:.6)*(busy(1.6)?.6:1))),p:(X,Y)=>({x:b.x+X*R,y:b.y+Y*R}),hd:(w,a)=>{const n=w.replace(/#.$/,'');return w[0]==='='?0:n in HD?a+HD[n]:null}};
  x.o=(w,t,d,f,m)=>add({k:'ob',must:1,w,t:-(t0+t),d,x:b.x,y:b.y,R,f,...m});x.mid=(w,s,f)=>x.o(w,0,D,q=>{const [X=0,Y=0,z=1,r=0,sx=1,sy=1]=f?f(q):[];return[X,Y,s*z*(q<.14?bk(q/.14):1),r,cl((1-q)*6),sx,sy]});
  x.at=(q,f)=>add({k:'nil',must:1,t:-(t0+q*D),d:1e-3,end:f});x.rg=(X,Y,r,w,t=0,f,c)=>{const o=x.p(X,Y);ring(o,r*R/U,w,c||x.c,.42,t0+t*D,f)};x.sp=(X,Y,n,v)=>{const o=x.p(X,Y);many(lv>1?n:n*.6,()=>{const t=rd(TAU),k=rd(.4,1)*v*U;return{k:'dot',d:rd(.3,.6),x:o.x,y:o.y,vx:Math.cos(t)*k,vy:Math.sin(t)*k,dr:2,s:rd(4,9)*U,c:x.c}})};
  add({k:'bg',must:1,t:-t0,d:D,x:b.x,y:b.y,r:R*1.75});ACT[z.a](x)}
/* แสงวาบทั้งจอ: จางและเว้นห่างกันอย่างน้อยครึ่งวินาที ไม่ให้กะพริบถี่ */
const flash=(c,a)=>{const n=performance.now();if(n-fT<500)return;fT=n;add({k:'fl',d:.3,c,a:Math.min(.34,a)})};
const E={
  /* โดนตี: ยิ่งแรงรอยฟันยิ่งมาก · หลายครั้งติดกันในเสี้ยววินาทีลดจำนวนลง */
  hit(e,n,k){const b=bd(e);if(!b)return;const t=performance.now();nh=t-lt<90?nh+1:0;lt=t;const o={x:b.x+rd(-.3,.3)*b.r,y:b.y+rd(-.2,.3)*b.r},c=BC[k]||KC.ap;if(nh>3)return sparks(o,5,src);
    const a=rd(-.9,-.3),L=cl(b.r*1.7/U,150,330);slash(o,L,n>9?15:11,a,src);if(n>9)slash(o,L*1.05,15,a+rd(1.3,1.8),src,.07);if(n>17){slash(o,L*1.2,17,a+rd(.5,.8),src,.14);rays(o,b.r*1.5,20,null,.34,.05);flash(WH,.26)}
    ring(o,90+n*4,4+n*.2,src,.36);sparks(o,8+Math.min(16,n),src);shards(o,4+Math.min(14,n*.7),c);
    /* ชิ้นของการ์ดที่ตีกระเด็นออกจากจุดกระทบ */
    if(srw&&t-srT<1100){const w=srw,R=70*U;many(3+Math.min(5,n*.4),()=>{const a=rd(TAU),r=rd(1,2),s=rd(.2,.32),v=rd(-5,5);return{k:'ob',w,d:rd(.5,.8),x:o.x,y:o.y,R,f:q=>{const e=out(q);return[Math.cos(a)*r*e,Math.sin(a)*r*e-.5*e+1.3*q*q,s,v*q,cl((1-q)*2.6)]}}})}},
  /* ศัตรูตีเรา: กรงเล็บสามรอย */
  claw(e,n,k){const b=bd(e);if(!b)return;const c=BC[k]||[240,70,60],r=cl(b.r*1.5/U,90,190);for(const i of [-1,0,1])slash({x:b.x+i*r*.24*U,y:b.y+Math.abs(i)*6*U},r*(i?1.1:1.35),n>9?10:7.5,-1.15+i*.05,mixc(c,[255,40,30],.5),.03*(i+1),.38);sparks(b,7+Math.min(10,n),[255,110,70],480,4);ring(b,60+n*2,6,[255,90,60]);if(n>11){rays(b,b.r*1.8,14,[255,210,190]);flash([255,40,30],.2)}},
  /* ตัวละครพุ่งใส่ศัตรู */
  shoot(a,b,s,v,ms=190){const p=bd(a),q=bd(b);if(!p||!q)return;src=KC[s]||src;const z=arm(v);for(let i=0;i<(z?3:1);i++)add({k:'prj',must:1,t:-i*.035,d:ms/1000,a:[p.x,p.y],b:[q.x+(i?rd(-.3,.3)*q.r:0),q.y+(i?rd(-.3,.3)*q.r:0)],cx:(i-1)*(z?34:0)*U,cy:(-34-i*16)*U,s:(z?i?9:14:13)*U,c:z?ob(z.A).c:src,sub:s,w:z&&z.A,lo:i})},
  /* เวท: วงเวทกลางสนาม แล้วปล่อยพลังใส่เป้า ไปถึงพอดีตอนเวทออกฤทธิ์ */
  magic(b,s,v){const t=bd(b),f=at(host.querySelector('.field'));if(!t||!f)return;src=KC[s]||src;const o={x:f.x,y:f.y},c=src,z=arm(v);add({k:'gly',must:1,d:.72,x:o.x,y:o.y,r:96*U,c,sub:s});many(16,()=>{const a=rd(TAU),r=rd(120,210)*U;return{k:'dot',t:-rd(.12),d:.34,x:o.x+Math.cos(a)*r,y:o.y+Math.sin(a)*r,vx:0,vy:0,to:o,s:rd(5,10)*U,c}});
    if(z){for(let i=0;i<4;i++)add({k:'prj',must:1,t:-.26-i*.035,d:.24,a:[o.x,o.y],b:[t.x+rd(-.2,.2)*t.r,t.y+rd(-.2,.2)*t.r],cx:(i-1.5)*70*U,cy:(i-1.5)*-40*U,s:14*U,c:ob(z.A).c,w:z.A,lo:1});setTimeout(()=>{if(cv&&cv.isConnected){srT=performance.now();E.scene(b,v,2,0,s)}},430)}else if(s==='orchem')for(let i=0;i<3;i++)add({k:'bolt',t:-.34-i*.03,d:.3,a:[o.x,o.y],b:[t.x+rd(-.25,.25)*t.r,t.y+rd(-.25,.25)*t.r],j:(20+i*14)*U,w:(4.4-i)*U,c});else for(let i=0;i<3;i++)add({k:'prj',t:-.28-i*.035,d:.24,a:[o.x,o.y],b:[t.x,t.y],cx:(i-1)*70*U,cy:(i-1)*-60*U,s:12*U,c});ring(o,150,9,c,.4,.32)},
  /* ลงสนาม */
  /* ฉากประจำการ์ดที่ e */
  scene(e,v,lv=1,t=0,s,from){const b=at(e);if(!b)return;const m=Math.min(b.w,b.h)*.5,R=lv>1?cl(m*.86,84*U,156*U):cl(Math.min(b.w*.6,b.h*.8),50*U,92*U),f=from&&at(from);play({x:cl(b.x,R*.7,W-R*.7),y:cl(b.y,R*.9,H-R*.9)},R,v,lv,t,s,f&&f.x>b.x?-1:1)},
  /* ความสามารถของตัวละครทำงานใส่ b */
  abi(a,b,v,s){const p=bd(a),q=bd(b),z=arm(v);if(!p||!q||!z)return;src=KC[s]||src;for(let i=0;i<3;i++)add({k:'prj',must:1,t:-i*.05,d:.24,a:[p.x,p.y],b:[q.x,q.y],cx:(i-1)*46*U,cy:(i-1)*-40*U,s:11*U,c:ob(z.A).c,w:z.A,lo:1});E.scene(b,v,1,.22,s,a)},
  summon(e,s,v){const b=at(e);if(!b)return;if(v){const z=spec(v);if(z)E.scene(e,v,1,.16,s)}const c=src=KC[s]||src,f={x:b.x,y:b.y+b.h*.46};add({k:'pil',d:.5,x:b.x,y:f.y,w:b.w*1.05,h:b.h*1.9,c});ring(f,b.w*.95/U,8,c,.5,.12,.34);ring(f,b.w*.65/U,5,WH,.4,.2,.34);many(14,()=>({k:'dot',t:-rd(.25),d:rd(.5,.9),x:b.x+rd(-.5,.5)*b.w,y:f.y,vx:0,vy:-rd(70,220)*U,s:rd(3,7)*U,c}))},
  heal(e){const b=at(e);if(!b)return;const w=Math.min(b.w,190*U);many(7,()=>({k:'pls',t:-rd(.3),d:rd(.7,1.05),x:b.x+rd(-.5,.5)*w,y:b.y+rd(.1,.5)*b.h,vy:-rd(60,120)*U,s:rd(6,11)*U,o:rd(6),c:[96,220,140]}));many(9,()=>({k:'dot',t:-rd(.3),d:rd(.6,1),x:b.x+rd(-.6,.6)*w,y:b.y+rd(.5)*b.h,vx:0,vy:-rd(50,130)*U,s:rd(4,8)*U,c:[130,255,170]}))},
  shd(e){const b=bd(e);if(!b)return;add({k:'hex',d:.8,x:b.x,y:b.y,r:cl(Math.max(b.r,b.w*.3)*1.15,46*U,150*U),c:[90,180,255]});ring(b,110,6,[150,210,255],.45,.1)},
  blk(e){const b=bd(e);if(!b)return;add({k:'hex',d:.42,x:b.x,y:b.y,r:cl(b.r*1.1,40*U,120*U),c:[200,225,240]});sparks(b,12,[190,225,255],520,4);ring(b,90,7,WH)},
  poi(e){const b=bd(e);if(!b)return;many(11,()=>({k:'bub',t:-rd(.4),d:rd(.6,1.1),x:b.x+rd(-.8,.8)*b.r,y:b.y+rd(0,.8)*b.r,vy:-rd(50,130)*U,s:rd(6,14)*U,o:rd(6),c:rd()<.5?[190,245,70]:[188,104,255]}))},
  pow(e){const b=at(e);if(!b)return;const w=Math.min(b.w,160*U);many(5,i=>({k:'arr',t:-i*.06,d:.6,x:b.x+(i-2)*w*.2,y:b.y+b.h*.3,vy:-rd(120,190)*U,s:rd(9,14)*U,c:[255,196,50]}));ring({x:b.x,y:b.y+b.h*.4},80,6,[255,206,90],.4,0,.34)},
  dn(e){const b=at(e);if(!b)return;const w=Math.min(b.w,160*U);many(5,i=>({k:'arr',t:-i*.06,d:.6,x:b.x+(i-2)*w*.2,y:b.y-b.h*.25,vy:rd(90,150)*U,s:rd(9,13)*U,c:[160,110,230]}))},
  stp(e){const b=bd(e);if(!b)return;const c=[130,215,255];many(12,i=>{const t=i/12*TAU;return{k:'shd',d:rd(.7,1),x:b.x+Math.cos(t)*b.r*.7,y:b.y+Math.sin(t)*b.r*.6,vx:Math.cos(t)*60*U,vy:Math.sin(t)*60*U-90*U,r:t,vr:rd(-3,3),s:rd(9,17)*U,p:SHP[1],c:mixc(c,WH,rd(.6))}});ring(b,150,9,c);for(let i=0;i<3;i++)add({k:'bolt',t:-i*.05,d:.28,a:[b.x-b.r,b.y+rd(-.5,.5)*b.r],b:[b.x+b.r,b.y+rd(-.5,.5)*b.r],j:24*U,w:3*U,c})},
  /* ตอบถูกติดกัน: เปลวไฟลุกจากขอบล่าง ยิ่งติดยิ่งสูง */
  fire(n){const k=Math.min(8,n);many(14+k*6,()=>({k:'dot',t:-rd(.3),d:rd(.5,1.05),x:rd(W),y:H+6,vx:rd(-20,20)*U,vy:-rd(160,260+k*60)*U,s:rd(7,11+k*1.6)*U,c:mixc([255,90,30],[255,210,70],rd())}))},
  /* บอสปรากฏตัว */
  arrive(e,k){const b=bd(e);if(!b)return;const c=BC[k]||KC.ap,f={x:b.x,y:b.y+b.r*.85};ring(f,b.r*1.9/U,13,c,.7,0,.32);ring(f,b.r*1.3/U,8,WH,.55,.1,.32);rays(b,b.r*1.5,22,mixc(c,WH,.55),.4);shards(f,12,c,460,9)},
  /* เปิดดวล: พลังสองฝ่ายพุ่งมาชนกันกลางสนาม แล้ว VS กระแทกลงมา */
  vs(a,b){const p=bd(a),q=bd(b),f=at(host.querySelector('.field'));if(!p||!q||!f)return;const m={x:f.x,y:f.y},R=110*U,A=[86,170,255],B=[255,84,60];for(const [o,c,s] of [[p,A,1],[q,B,-1]]){ring(o,90,8,c,.5);for(let i=0;i<9;i++)add({k:'prj',must:1,t:-.12-i*.03,d:.34,a:[o.x,o.y],b:[m.x,m.y],cx:rd(-90,90)*U,cy:rd(-50,50)*U,s:rd(9,15)*U,c});add({k:'beam',must:1,t:-.3,d:.75,a:[o.x,o.y],b:[m.x,m.y],w:20*U,c})}
    add({k:'bg',must:1,t:-.3,d:1.5,x:m.x,y:m.y,r:R*2.1});add({k:'ob',must:1,w:'=VS#r',t:-.42,d:1.35,x:m.x,y:m.y,R,f:q=>{const e=cl(q/.16);return[q>.16&&q<.4?Math.sin(q*120)*.05*(1-q/.4):0,0,3.2-2.5*e**2+.06*Math.sin(q*16),0,cl(e*1.5)*cl((1-q)*6)]}});
    add({k:'nil',must:1,t:-.62,d:1e-3,end(){rays(m,R*2.2,28,WH,.55);ring(m,250,18,A,.6);ring(m,190,14,B,.6,.08);sparks(m,16,A,820,6);sparks(m,16,B,820,6);shards(m,14,[255,206,80],640,11);flash(WH,.28);for(let i=0;i<4;i++){const t=(i+.5)/4*TAU;add({k:'bolt',t:-rd(.2),d:.36,a:[m.x,m.y],b:[m.x+Math.cos(t)*R*2,m.y+Math.sin(t)*R*1.5],j:24*U,w:4*U,c:i&1?A:B})}}})},
  /* เริ่มเทิร์นของฝ่ายนั้น: แสงรวมเข้าตัว */
  ready(e,foe){const b=at(e);if(!b)return;const c=foe?[255,110,70]:[90,180,255],r=Math.min(b.w*.5,120*U);many(16,()=>{const t=rd(TAU),k=rd(1,1.7)*r;return{k:'dot',t:-rd(.25),d:rd(.4,.6),x:b.x+Math.cos(t)*k,y:b.y+Math.sin(t)*k*.8,vx:0,vy:0,to:b,s:rd(5,10)*U,c}});ring(b,r*1.1/U,7,c,.5,.42,Math.min(1,b.h/b.w*1.5))},
  /* ฝ่ายหนึ่งแพ้: เกราะแตก แสงพุ่งขึ้น */
  ko(e,c=[255,90,60]){const b=bd(e);if(!b)return;const r=Math.max(b.r,80*U);flash(WH,.3);rays(b,r*2.2,26,mixc(c,WH,.6),.6);for(let i=0;i<3;i++)ring(b,(r*(1.5+i*.55))/U,16-i*3,i&1?WH:c,.6,i*.12);shards(b,26,c,760,14);sparks(b,24,c,900,6);for(let i=0;i<5;i++){const t=(i+rd(.6))/5*TAU;add({k:'bolt',t:-rd(.3),d:.34,a:[b.x,b.y],b:[b.x+Math.cos(t)*r*1.9,b.y+Math.sin(t)*r*1.4],j:22*U,w:4*U,c})}add({k:'pil',must:1,t:-.18,d:.9,x:b.x,y:b.y+r*.6,w:r*1.3,h:Math.min(H*.8,r*5),c});many(26,()=>({k:'dot',t:-rd(.5),d:rd(.8,1.5),x:b.x+rd(-1,1)*r,y:b.y+rd(-.5,.6)*r,vx:0,vy:-rd(80,260)*U,s:rd(4,10)*U,c:mixc(c,[255,236,170],rd())}))},
  /* ฝ่ายชนะ: พลุสีทอง */
  cheer(e){const b=at(e);if(!b)return;const C=[[255,206,80],[96,220,140],[90,180,255],[255,120,150]];for(let i=0;i<4;i++){const o={x:cl(b.x+rd(-.5,.5)*Math.max(b.w,260*U),40*U,W-40*U),y:b.y-rd(70,190)*U};add({k:'nil',must:1,t:-.25-i*.2,d:1e-3,end(){ring(o,80,7,C[i]);sparks(o,18,C[i],520,5)}})}},
  /* แปลงเป็นร่างโกรธ */
  rage(e,k){const b=bd(e);if(!b)return;const c=[255,84,36];flash([255,90,40],.3);rays(b,b.r*1.9,26,mixc(c,WH,.4),.55);ring(b,b.r*2/U,18,c,.65);ring(b,b.r*1.4/U,10,WH,.5,.12);for(let i=0;i<7;i++){const t=(i+rd(.6))/7*TAU;add({k:'bolt',t:-rd(.25),d:.34,a:[b.x+Math.cos(t)*b.r*.4,b.y+Math.sin(t)*b.r*.4],b:[b.x+Math.cos(t)*b.r*1.7,b.y+Math.sin(t)*b.r*1.5],j:22*U,w:4*U,c})}shards(b,18,c,620,12);many(22,()=>({k:'dot',t:-rd(.4),d:rd(.7,1.3),x:b.x+rd(-1,1)*b.r,y:b.y+b.r*rd(.2,1),vx:0,vy:-rd(120,320)*U,s:rd(5,11)*U,c}))},
  /* ขัดท่าสำเร็จ: เกราะพลังแตก */
  brk(e){const b=bd(e);if(!b)return;const c=[130,245,180];rays(b,b.r*1.8,24,mixc(c,WH,.5),.5);ring(b,b.r*1.9/U,15,c,.6);shards(b,22,c,640,13);sparks(b,18,c,760,6)},
  /* ท่าไม้ตาย: ลำแสงจากทีมทุกตัวรวมที่ศัตรู ครั้งสุดท้ายแรงสุด */
  storm(from,e,n,end,vs=[]){const b=bd(e);if(!b)return;const s=from.map(x=>at(x)).filter(Boolean);src=[255,196,50];add({k:'spd',must:1,d:end?.6:.34,x:b.x,y:b.y,c:WH});for(const p of s.length?s:[{x:W/2,y:H}])add({k:'beam',must:1,d:end?.5:.3,a:[p.x,p.y],b:[b.x+rd(-.2,.2)*b.r,b.y+rd(-.2,.2)*b.r],w:(end?30:17)*U,c:mixc(src,[255,110,50],rd(.5))});
    /* ของประจำตัวละครแต่ละใบพุ่งไปกับลำแสง */
    s.forEach((p,i)=>{const z=spec(vs[i]);if(z)for(let j=0;j<(end?4:2);j++)add({k:'prj',must:1,t:-j*.05,d:.26,a:[p.x,p.y],b:[b.x+rd(-.4,.4)*b.r,b.y+rd(-.4,.4)*b.r],cx:rd(-60,60)*U,cy:rd(-40,20)*U,s:13*U,c:ob(z.A).c,w:z.A,lo:1})});if(vs[n%(vs.length||1)])arm(vs[n%vs.length]);
    if(end){add({k:'pil',must:1,t:-.1,d:.75,x:b.x,y:b.y+b.r*.8,w:b.r*2.1,h:b.y+b.r*.8+60,c:src});rays(b,b.r*2.1,30,null,.5,.12);ring(b,b.r*2.4/U,22,src,.7,.12);shards(b,16,src,760,13);flash([255,236,180],.34)}},
  /* บอสแตกสลาย: im คือภาพที่โหลดแล้ว r คือตำแหน่งภาพบนจอ คืน true ถ้าเล่นได้ */
  shatter(el,im,k){const a=at(el),c=BC[k]||KC.ap;if(!a||!im||!im.naturalWidth)return false;const nx=8,ny=6,w=a.w/nx,h=a.h/ny,hd=.3,z=Math.min(1.5,im.naturalWidth/a.w),[A,B]=[0,1].map(()=>{const c=document.createElement('canvas');c.width=Math.ceil(a.w*z);c.height=Math.ceil(a.h*z);c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c}),sw=A.width/nx,sh=A.height/ny,x2=B.getContext('2d');x2.globalCompositeOperation='source-in';x2.fillStyle='#fff';x2.fillRect(0,0,B.width,B.height);
    /* ชิ้นที่ไม่มีเนื้อภาพไม่ต้องวาด ชิ้นที่เต็มเท่านั้นมีขอบขาว */
    let D=null;try{D=A.getContext('2d').getImageData(0,0,A.width,A.height).data}catch(e){}const solid=(i,j,p)=>{if(!D)return 1;let n=0,k=0;for(let a=.08;a<1;a+=.21)for(let b=.08;b<1-a;b+=.21){const u=1-a-b,m=p[0][0]*u+p[1][0]*a+p[2][0]*b+.5,q=p[0][1]*u+p[1][1]*a+p[2][1]*b+.5;k++;if(D[(Math.min(A.height-1,((j+q)*sh)|0)*A.width+Math.min(A.width-1,((i+m)*sw)|0))*4+3]>90)n++}return n/k};
    for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=a.x-a.w/2+(i+.5)*w,y=a.y-a.h/2+(j+.5)*h,f=(i+j)&1;for(const s of [0,1]){const t=Math.atan2(y-a.y,x-a.x)+rd(-.35,.35),v=rd(140,520)*U,p=f?(s?[[-.5,-.5],[.5,-.5],[.5,.5]]:[[-.5,-.5],[.5,.5],[-.5,.5]]):(s?[[-.5,-.5],[.5,-.5],[-.5,.5]]:[[.5,-.5],[.5,.5],[-.5,.5]]),so=solid(i,j,p);if(!so)continue;P.push({k:'tile',t:0,d:hd+rd(.75,1.25),hd,im:A,wi:B,full:so>.8,sx:i*sw,sy:j*sh,sw,sh,w:w+1,h:h+1,p:p.map(([m,n])=>[m*(w+1),n*(h+1)]),x,y,r:0,vr:rd(-7,7),vx:Math.cos(t)*v,vy:Math.sin(t)*v-160*U})}}
    const b={x:a.x,y:a.y,r:Math.min(a.w,a.h)*.5};rays(b,b.r*2.3,18,mixc(c,WH,.75),.75,.06);ring(b,b.r*2.3/U,20,c,.8,hd);ring(b,b.r*1.6/U,12,WH,.6,hd+.08);setTimeout(()=>{if(cv&&cv.isConnected){flash(WH,.34);sparks(b,26,c,900,6);many(34,()=>({k:'dot',t:-rd(.5),d:rd(.9,1.7),x:b.x+rd(-1,1)*b.r,y:b.y+rd(-.6,.9)*b.r,vx:rd(-30,30)*U,vy:-rd(50,210)*U,s:rd(4,10)*U,c:mixc(c,[255,240,180],.6)}))}},hd*1000);go();return true}};
addEventListener('resize',()=>{if(cv&&cv.isConnected){size();au.forEach(a=>a.b=null)}});
/* mount ผืนใหม่ทุกครั้งที่วาดสนาม · aura ตั้งสถานะบอส stop คืน true ตอนต้องพัก เช่น กำลังตอบคำถาม · ปิดภาพเคลื่อนไหวในเครื่องไว้ ไม่เล่นอะไรเลย */
const api={mount(h){P=[];au=[];on=0;cv=null;SQ=[];srw='';if(still())return;host=h;cv=document.createElement('canvas');cv.className='vfx';cv.setAttribute('aria-hidden','true');h.append(cv);size();
    /* จับจังหวะจอตอนยังไม่มี effect */
    const c=cv;let n=0,l=0;setTimeout(()=>requestAnimationFrame(function f(t){if(l&&P.length<25)beat(t-l);l=t;if(cv===c&&++n<40)requestAnimationFrame(f)}),700)},
  aura(...l){if(!cv)return;au=l.filter(o=>o&&(o.rage||o.chg||o.lv>=5)).map(o=>({...au.find(a=>a.e===o.e),...o,c:BC[o.k]||o.c||KC.ap}));if(au.length)go()},get n(){return P.length},get av(){return av},get W(){return [W,H]}};
for(const k in E)api[k]=(...a)=>cv&&cv.isConnected?E[k](...a):false;
return api})();
