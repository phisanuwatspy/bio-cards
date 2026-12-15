/* Cognitive-map scenes · A&P Final 2 · บท 26–29
   palace: stops [icon, place, vivid image, fact]
   canvas: q = 4 quadrants (↖ โครงสร้าง·กลไก ↗ หน้าที่·ตัวอย่าง ↙ จุดสังเกต·ข้อยกเว้น ↘ ข้อควรระวัง·ถ้าผิดปกติ) each [[cue, answer],…]
   world: setting, places [icon, place, role, [[character, persona, action],…]] */
window.COG=window.COG||{};
COG.c26=[
{t:"world",n:"เมืองก่อสร้างกระดูก",s:"สไลด์ 13–17, 79–87",why:"remodeling เป็นกลไกที่มองไม่เห็น จึงให้ตัวละครแสดงบทบาทแทนเซลล์และ hormone",setting:"เมืองที่ไม่เคยหยุดก่อสร้าง มีธนาคาร Ca²⁺ อยู่กลางเมือง",places:[
 ["factory","ไซต์ก่อสร้าง (periosteum/endosteum)","ที่สร้างกระดูกใหม่",[["Osteoblast","ช่างปูนหนุ่ม","เทปูน osteoid แล้วฝังตัวเองในกำแพงจนกลายเป็น osteocyte"],["Calcitonin","เจ้าหน้าที่ฝากเงิน","เห็น Ca²⁺ ในเลือดเกิน ก็สั่งให้ช่างสร้างเพิ่มและหยุดทีมรื้อ"]]],
 ["home","บ้านในกำแพง (lacunae)","ที่อยู่ของผู้ดูแล",[["Osteocyte","ผู้ใหญ่บ้านเกษียณ","โทรหาเพื่อนบ้านทางสายโทรศัพท์ canaliculi เมื่อกำแพงต้องซ่อม"]]],
 ["tool","ทีมรื้อถอน (ruffled border)","ที่สลายกระดูก",[["Osteoclast","ยักษ์หลายหัวจาก monocyte","พ่นกรด HCl pH 4 และ acid phosphatase ใส่กำแพง"],["PTH","พนักงานถอนเงิน","Ca²⁺ ต่ำเมื่อไร สั่งทีมรื้อทำงานและให้ไตเก็บ Ca²⁺ คืน"]]],
 ["sun","ด่านศุลกากรลำไส้ (duodenum)","ที่นำ Ca²⁺ เข้าเมือง",[["Calcitriol","เจ้าหน้าที่ศุลกากรจากแสงแดด","เปิดประตูให้ Ca²⁺ และ phosphate เข้า"]]]]},
{t:"palace",n:"เส้นทางซ่อมกระดูกหัก",s:"สไลด์ 72–74",why:"fracture repair เป็นลำดับขั้นตามเวลา จึงเดินเป็นจุด ๆ",intro:"เดินจากจุดเกิดเหตุจนถนนกลับมาเรียบ",stops:[
 ["warn","จุดเกิดเหตุ","รถชน ถนนแตก มีน้ำแดงทะลักเป็นแอ่ง","Stage 1: hematoma, blood clot, อักเสบ บวม ปวด"],
 ["pipe","ท่อน้ำใหม่","คนงานเดินท่อเล็ก ๆ เข้ามาในแอ่ง ตามด้วยรถเก็บขยะ","Capillaries เข้า hematoma · macrophage เก็บกวาด"],
 ["tool","แผ่นปะชั่วคราว","ช่างเอายางมะตอยนิ่ม ๆ มาปิดรอยแตก","Fibrocartilaginous callus จาก fibroblast/chondroblast"],
 ["building","คอนกรีตหยาบ","6–8 สัปดาห์ ยางมะตอยถูกแทนด้วยปูนฟองน้ำ","Bony callus (spongy bone)"],
 ["road","ถนนเรียบ","หลายเดือนต่อมา รถบดขัดผิวจนเรียบเหมือนเดิม","Remodeling: osteoclast รื้อ osteoblast สร้าง compact bone"]]},
{t:"canvas",n:"Intramembranous vs Endochondral",s:"สไลด์ 53–66",why:"สองกระบวนการต้องเปรียบเทียบเป็นคู่ จึงวางบนผืนผ้าใบ 4 มุม",q:[
 [["ต้นแบบ intramembranous","mesenchyme (fibrous membrane)"],["ต้นแบบ endochondral","hyaline cartilage model"]],
 [["ได้กระดูก intramembranous","skull, face, clavicle, pelvis, scapula"],["ได้กระดูก endochondral","long bones เกือบทุกชิ้น"]],
 [["Primary center","diaphysis ก่อนคลอด"],["Secondary center","epiphysis หลังคลอด"]],
 [["ถ้า plate ปิด","ไม่ยาวขึ้นอีก เห็น epiphyseal line"],["Estrogen","ปิด plate เร็วกว่า androgen"]]]}
];
COG.c27=[
{t:"canvas",n:"3 ตระกูลข้อต่อ",s:"สไลด์ 7–21",why:"การจำแนกมีหลายแกน จึงแบ่งพื้นที่ให้แต่ละมุมมีความหมายตายตัว",q:[
 [["Fibrous","connective tissue · ไม่มี joint cavity"],["Cartilaginous","fibrocartilage / hyaline"],["Synovial","cavity + synovial fluid + capsule"]],
 [["Fibrous ตัวอย่าง","suture, gomphosis, syndesmosis"],["Cartilaginous ตัวอย่าง","pubic symphysis, epiphyseal plate"],["Synovial ตัวอย่าง","elbow, knee, hip, TMJ"]],
 [["Syndesmosis","fibrous แต่ขยับได้เล็กน้อย"],["Planar","สไลด์จัดเป็น amphiarthrosis"]],
 [["Mobile มาก","มั่นคงน้อย เช่น shoulder หลุดง่าย"],["Osteoarthritis","cartilage loss · joint space แคบ"]]]},
{t:"palace",n:"สวนสนุกข้อต่อ 6 เครื่องเล่น",s:"สไลด์ 22–34",why:"synovial 6 แบบจำง่ายเมื่อผูกกับเครื่องเล่นที่ขยับแบบเดียวกัน",intro:"เดินรอบสวนสนุก แต่ละเครื่องเล่นขยับเหมือนข้อต่อหนึ่งแบบ",stops:[
 ["box","สไลเดอร์แผ่นกระเบื้อง","แผ่นกระเบื้องไถลไปมาบนพื้นเรียบแต่หมุนไม่ได้","Planar: gliding · carpals, tarsals"],
 ["door","ประตูบานพับยักษ์","ประตูเปิด-ปิดได้ทางเดียว","Hinge: flexion/extension · elbow, knee"],
 ["gear","ม้าหมุนหมุดกลาง","หมุดกลมหมุนอยู่ในห่วง","Pivot: rotation · atlantoaxial, radioulnar"],
 ["circle","ไข่ในถ้วย","ไข่โยกหน้า-หลังและซ้าย-ขวาแต่หมุนไม่ได้","Condyloid: biaxial · MCP, atlantooccipital"],
 ["anchor","ม้าโยกอาน","คนนั่งอานม้าโยกได้สองทิศและแตะปลายนิ้ว","Saddle: opposition · CMC นิ้วโป้ง"],
 ["rocket","จอยสติ๊กยักษ์","คันโยกหมุนได้ทุกทิศ","Ball & socket: multiaxial · hip, shoulder"]]}
];
COG.c28=[
{t:"palace",n:"จากสวิตช์ถึงการชักเย่อ",s:"สไลด์ 42–57",why:"การหดตัวเป็นลำดับเหตุการณ์ยาว จึงเดินตามเส้นทางสัญญาณ",intro:"ตามสัญญาณ 1 ครั้งจากไขสันหลังจนกล้ามเนื้อคลาย",stops:[
 ["bolt","สายไฟ motor neuron","ประกายไฟวิ่งถึงปลายสาย ประตู Ca²⁺ เปิด","AP ถึงปลายประสาท → Ca²⁺ เข้า synaptic knob"],
 ["mail","ตู้จดหมาย","ซองจดหมาย ACh ถูกโยนข้ามคู","ACh exocytosis → จับ nicotinic → EPP"],
 ["tunnel","อุโมงค์ T-tubule","ไฟวิ่งลงอุโมงค์ไปกดสวิตช์ DHP","AP ลง T-tubule → DHP receptor"],
 ["valve","ประตูเขื่อน","ryanodine เปิด น้ำ Ca²⁺ ทะลักจากอ่าง SR","Ca²⁺ ออกจาก SR"],
 ["key","ผ้าคลุมเบาะ","Ca²⁺ ดึงผ้าคลุม tropomyosin ออกจากที่นั่งบน actin","Ca²⁺ + Tn-C → tropomyosin เลื่อน"],
 ["users","ทีมชักเย่อ","หัว myosin จับเชือก ดึง ปล่อยมือด้วย ATP แล้วจับใหม่","Cross-bridge cycle · power stroke"],
 ["pump","ปั๊มดูดน้ำกลับ","ปั๊มดูด Ca²⁺ กลับอ่าง ภารโรงเก็บจดหมาย","Ca²⁺-ATPase + AChE → relaxation"]]},
{t:"canvas",n:"Skeletal · smooth · cardiac",s:"สไลด์ 107–146",why:"3 ชนิดต้องเทียบหลายมิติพร้อมกัน",q:[
 [["Ca²⁺ sensor skeletal/cardiac","troponin-C"],["Ca²⁺ sensor smooth","calmodulin → MLCK"],["Cardiac EC coupling","Ca²⁺-induced Ca²⁺ release"]],
 [["Skeletal","voluntary · somatic · ล้าง่าย"],["Smooth","involuntary · ANS · ทนล้า"],["Cardiac","involuntary · pacemaker · ไม่ล้า"]],
 [["Smooth ไม่มี","troponin, sarcomere, T-tubule"],["Cardiac","dyad ที่ Z-line ไม่ใช่ triad"]],
 [["Cardiac tetanus","ไม่เกิด เพราะ refractory ~250 ms"],["β2 ใน smooth","คลาย แต่ α1 ที่หลอดเลือดหด"]]]},
{t:"world",n:"โรงไฟฟ้ากล้ามเนื้อ",s:"สไลด์ 90–98",why:"แหล่งพลังงานเป็นระบบที่มองไม่เห็น จึงให้ตัวละครแทนเครื่องปั่นไฟ",setting:"สนามกีฬาที่ต้องจ่ายไฟให้ทั้งนักวิ่ง sprint และมาราธอน",places:[
 ["battery","ห้องแบตสำรอง","จ่ายไฟทันที",[["Creatine phosphate","พาวเวอร์แบงก์","จ่าย ATP ทันทีแต่หมดใน ~15 วินาที"]]],
 ["flame","ห้องเครื่องปั่นไฟเล็ก","จ่ายไฟระยะสั้น",[["Glycolysis","เครื่องปั่นไฟควันดำ","ได้ 2 ATP ต่อ glucose และพ่นควัน lactic acid 30–60 วินาที"]]],
 ["factory","โรงไฟฟ้าใหญ่","จ่ายไฟทั้งวัน",[["Aerobic respiration","โรงไฟฟ้าใช้ O₂","ได้ 36 ATP ต่อ glucose นานหลายชั่วโมง"],["Myoglobin","ถังเก็บ O₂ สีแดง","เก็บ O₂ ไว้ในกล้ามเนื้อ"]]],
 ["run","สนามวิ่ง","ผู้ใช้ไฟ",[["Type I","นักวิ่งมาราธอนเสื้อแดง","หดช้า ล้าช้า mitochondria เยอะ"],["Type IIb","นักวิ่ง 100 ม. เสื้อขาว","หดเร็ว ล้าเร็ว ใช้ glycogen"]]]]}
];
COG.c29=[
{t:"palace",n:"เส้นทางห้ามเลือด",s:"สไลด์ 91–103",why:"hemostasis ถึง fibrinolysis เป็นลำดับต่อเนื่อง จึงเดินตามจุดซ่อมท่อแตก",intro:"ท่อประปา (หลอดเลือด) แตก เดินตามทีมซ่อมจนท่อกลับมาใส",stops:[
 ["valve","วาล์วบีบท่อ","ทันทีที่ท่อแตก ท่อหดตัวเองให้น้ำไหลน้อยลง","Vascular spasm: pain receptor + serotonin"],
 ["magnet","เทปกาวสองหน้า","vWF ติดผนังท่อที่แตก platelet แปะตาม","Collagen + vWF + GPIb → adhesion"],
 ["bell","เสียงตะโกนเรียกเพื่อน","platelet ตะโกน ADP และ TXA2 เพื่อนมาสุม","Activation · positive feedback · GPIIb–IIIa + fibrinogen"],
 ["road","ทางลัดกับทางหลวง","สองทางวิ่งมาบรรจบที่วงเวียน X","Extrinsic (III → VII) และ intrinsic (XII → XI → IX → VIII) → X"],
 ["gear","โรงงานถักตาข่าย","prothrombin activator เปิดเครื่อง thrombin ถัก fibrin","Prothrombin → thrombin → fibrinogen → fibrin → XIII"],
 ["scissors","ทีมเก็บกวาด","tPA สั่ง plasmin ตัดตาข่ายเมื่อซ่อมเสร็จ","Fibrinolysis: plasminogen → plasmin → FDP"]]},
{t:"world",n:"ตลาดหมู่เลือด",s:"สไลด์ 52–57",why:"ปฏิกิริยา antigen–antibody จำง่ายเมื่อเป็นป้ายชื่อกับตำรวจ",setting:"ตลาดที่ทุกคนติดป้ายชื่อน้ำตาลบนเสื้อ และตำรวจในเมืองจับคนที่ป้ายไม่ตรง",places:[
 ["user","บ้านกรุ๊ป A","ป้าย A",[["Antigen A","ป้ายน้ำตาล N-acetylgalactosamine","ติดบนฐาน H"],["Anti-B","ตำรวจประจำบ้าน","จับคนที่ติดป้าย B"]]],
 ["users","บ้านกรุ๊ป O","ฐานเปล่า",[["Antigen H","ฐานป้ายไม่มีน้ำตาล","ใครก็รับได้ = universal donor"],["Anti-A + anti-B","ตำรวจ 2 นาย","รับได้แค่กรุ๊ป O"]]],
 ["ghost","บ้าน Bombay","ไม่มีแม้ฐานป้าย",[["hh","คนไม่มี antigen H","มีตำรวจจับทุกป้ายรวม H จึงรับได้แค่ Bombay"]]],
 ["heart","โรงพยาบาลแม่และเด็ก","Rh",[["แม่ Rh⁻","แม่ที่ไม่มีป้าย D","ครรภ์แรกสร้างตำรวจ anti-D"],["Anti-D (IgG)","ตำรวจที่ลอดรกได้","ครรภ์ถัดไปไปจับ RBC ลูก Rh⁺ → HDN"]]]]},
{t:"canvas",n:"ยาต้านการแข็งตัว",s:"สไลด์ 104–112",why:"ยาแต่ละตัวกดคนละจุด จึงวางเป็นผังเปรียบเทียบ",q:[
 [["Warfarin","ยับยั้ง vit K reductase → II, VII, IX, X"],["Heparin","+AT III → thrombin, Xa"],["Dabigatran / -xaban","thrombin / Xa"]],
 [["Aspirin","antiplatelet · COX-1 → TXA2 ↓"],["Clopidogrel","ADP receptor"],["Abciximab","GPIIb/IIIa"]],
 [["Antiplatelet ≠ anticoagulant","⭐ aspirin ไม่ใช่ anticoagulant"],["PT/INR","ใช้ติดตาม warfarin"]],
 [["INR สูง","เลือดออกง่าย"],["Fibrinolysis","tPA → plasmin สลาย fibrin"]]]}
];
