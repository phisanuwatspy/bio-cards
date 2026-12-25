/* Cognitive-map scenes · A&P Mid 2 · บท 10–19 (โครงเดียวกับ ap-final1/cog-data-f-1.js) */
window.COG=window.COG||{};
COG.c10=[
{t:"palace",n:"ไปรษณีย์ประสาท",s:"สไลด์ 7–23",why:"ชีวิตของ NT เป็นลำดับ 5 ขั้น จึงเดินตามจดหมาย 1 ฉบับ",intro:"ตามจดหมายจากโต๊ะเขียนถึงถังขยะ",stops:[
 ["printer","โต๊ะเขียนจดหมาย","คนงานเขียนจดหมายจากวัตถุดิบที่ขนเข้ามา","Synthesis: NT เล็กสร้างใน cytoplasm · peptide สร้างที่ RER/ribosome"],
 ["box","กล่องเก็บซอง","ปั๊มจดหมายเข้าลังจนแน่น","Storage: transport protein ปั๊มเข้า vesicle"],
 ["bolt","กริ่งไฟฟ้า","ฟ้าแลบแล้วประตูแคลเซียมเปิดผลัวะ","Release: AP → voltage-gated Ca²⁺ channel → Ca²⁺ เข้า → exocytosis (SNARE)"],
 ["door","ประตูบ้านผู้รับ","บางบ้านเปิดประตูทันที บางบ้านกดกริ่งส่งต่อเป็นทอด","Action: ionotropic = channel · metabotropic = cAMP, IP₃, DAG"],
 ["trash","ถังรีไซเคิล","จดหมายถูกเก็บกลับ ถูกฉีก หรือปลิวหาย","Termination: reuptake · enzyme · diffusion"]]},
{t:"canvas",n:"Sympathetic vs Parasympathetic",s:"สไลด์ 74–118",why:"เป็นคู่ตรงข้าม จึงวางบนผัง 4 มุมที่ตำแหน่งคงที่",q:[
 [["Preganglionic","ACh → N2 ทั้งสองระบบ"],["Post sympathetic","NE → α / β"],["Post parasympathetic","ACh → muscarinic"]],
 [["Pupil","sym ขยาย · para หด"],["Heart","sym β1 เร็ว · para M2 ช้า"],["GI","para เพิ่ม · sym ลด"]],
 [["ต่อมเหงื่อ","sympathetic แต่ใช้ ACh"],["Adrenal medulla","หลั่ง E, NE เข้าเลือด"],["Enteric NS","ทำงานเองได้"]],
 [["Atropine","ปิด muscarinic"],["Curare","ปิด nicotinic ที่ NMJ"],["α2 autoreceptor","ลดการหลั่ง NE"]]]}];
COG.c11=[
{t:"palace",n:"ห้องตรวจเข่า",s:"สไลด์ 18–24",why:"Stretch reflex เป็นวงจรสั้น เดินตามสัญญาณรอบเดียวจบ",intro:"ค้อนเคาะ 1 ครั้ง แล้ววิ่งตามสัญญาณ",stops:[
 ["gavel","ค้อนเคาะเอ็น","ค้อนเคาะแล้วสปริงในกล้ามเนื้อยืดออก","กล้ามเนื้อถูกยืด → muscle spindle"],
 ["road","ทางด่วน Ia","รถเร็วคันเดียววิ่งไม่แวะ","Ia afferent fiber → spinal cord"],
 ["bridge","สะพานเดียว","ข้ามสะพานเดียวแล้วถึงเลย","Monosynaptic → α motor neuron"],
 ["run","ขาเตะ","นักวิ่งเตะขาออกไปทันที","กล้ามเนื้อมัดเดิมหดตัว (ipsilateral)"],
 ["mute","ยามปิดเสียง","ยามสั่งให้มัดตรงข้ามเงียบ","Renshaw cell หลั่ง glycine → มัดตรงข้ามคลาย"]]},
{t:"canvas",n:"UMN vs LMN",s:"สไลด์ 25–45",why:"ต้องแยกให้ได้ว่ารอยโรคอยู่ตรงไหน จึงวางคู่กัน",q:[
 [["UMN","1st order ไม่ออกจาก CNS"],["LMN","2nd order ออกไปถึงกล้ามเนื้อ"],["ปกติ","UMN คุม reflex ไว้"]],
 [["UMN lesion","spasticity · hyperreflexia"],["LMN lesion","flaccid · hyporeflexia"],["Clonus","พบใน UMN lesion"]],
 [["Spindle","ความยาว · Ia · ขนานกับกล้ามเนื้อ"],["GTO","tension · Ib · อยู่ที่ tendon"]],
 [["Spinal shock","แรกไม่มี reflex แล้วกลับมาไวเกิน"],["Strychnine","ยับยั้ง glycine ของ Renshaw cell"]]]}];
COG.c12=[
{t:"palace",n:"บันไดลงห้องนอน",s:"สไลด์ 25–31",why:"ระยะการนอนเรียงจากตื้นไปลึก จึงจำเป็นบันได",intro:"เดินลงบันไดทีละขั้น แล้วโผล่ที่โรงหนัง",stops:[
 ["sun","ระเบียงหน้าบ้าน","นั่งหลับตาอาบแดดสบาย ๆ","ตื่นแบบผ่อนคลาย = alpha 8–13 Hz"],
 ["ladder","บันไดขั้นแรก","คลื่นเริ่มยืดช้าลง","Stage 1: alpha ช้าลง ~5 นาที"],
 ["gear","ห้องปั่นด้าย","แกนปั่นด้ายหมุนเป็นช่วง ๆ","Stage 2: sleep spindle + K complex"],
 ["valley","หุบเขาลึก","คลื่นยักษ์ช้า ๆ มีคนงานซ่อมบ้าน","Stage 3 theta · stage 4 delta · หลั่ง growth hormone"],
 ["film","โรงหนัง","จอฉายเร็ว ตากลอก แต่ตัวขยับไม่ได้","REM: EEG เหมือนตื่น · ฝัน · ไม่มี muscle tone"]]},
{t:"canvas",n:"ฝั่งตื่น vs ฝั่งหลับ",s:"สไลด์ 32–43",why:"Flip-flop มีสองฝั่งที่ยับยั้งกัน",q:[
 [["ฝั่งตื่น","ACh · NE · 5-HT · DA · histamine · orexin"],["ฝั่งหลับ","VLPO: GABA + galanin"]],
 [["Orexin","จาก lateral hypothalamus"],["NE","locus coeruleus"],["5-HT","raphe nuclei"]],
 [["ACh neuron","ทำงานทั้งตอนตื่นและ REM"],["Monoamine","หยุดใน REM"]],
 [["Narcolepsy","เข้า REM ฉับพลัน"],["RAS เสีย","coma"],["REM behavior disorder","ยังมี muscle tone ตอนฝัน"]]]}];
COG.c13=[
{t:"palace",n:"สถานีวิทยุภาษา",s:"สไลด์ 35–42",why:"ฟังแล้วพูดตามเป็นเส้นทางเรียงลำดับ",intro:"เสียงหนึ่งคำเดินทางผ่านสถานีจนออกอากาศ",stops:[
 ["ear","เสารับสัญญาณ","หูยักษ์รับเสียง","Area 41, 42 primary auditory"],
 ["brain","ห้องแปล","ล่ามฟังแล้วเข้าใจ","Wernicke area 22 = เข้าใจภาษา"],
 ["bridge","สะพานโค้ง","พนักงานวิ่งส่งบทข้ามสะพาน","ทางเชื่อม Wernicke–Broca · เสียแล้วเกิด conduction aphasia"],
 ["mic","ห้องเรียบเรียง","ผู้ประกาศเตรียมคำ","Broca 44, 45 = word formation"],
 ["users","ปากของสถานี","ลำโพงขยับออกเสียง","Motor area 4 → อวัยวะช่วยพูด"]]},
{t:"canvas",n:"Aphasia และ amnesia",s:"สไลด์ 35–56",why:"อาการบอกตำแหน่งที่เสีย จึงวางคู่ตำแหน่ง",q:[
 [["Declarative","hippocampus · medial temporal lobe"],["Skill · habit","striatum"],["Emotional conditioning","amygdala"]],
 [["Fluent aphasia","Wernicke เสีย"],["Non-fluent aphasia","Broca เสีย"],["Conduction aphasia","ทางเชื่อมเสีย"]],
 [["Short-term","1–2 นาที"],["Consolidation","rehearsal · REM sleep"]],
 [["Anterograde","จำเรื่องใหม่ไม่ได้"],["Retrograde","เรียกความจำเก่าไม่ได้"]]]}];
COG.c14=[
{t:"world",n:"ศูนย์ควบคุมอาคาร Hypo",s:"สไลด์ 13–30",why:"Nucleus เล็ก ๆ มองไม่เห็น จึงให้เป็นเจ้าหน้าที่ประจำห้อง",setting:"อาคารนี้มีห้องควบคุมอุณหภูมิ โรงอาหาร และห้องอารมณ์ แต่ละห้องมีเจ้าหน้าที่คนเดียว",places:[
 ["thermo","ห้องแอร์","อุณหภูมิ",[["Preoptic area","คนเปิดแอร์","สั่ง vasodilation และ sweating"],["Posterior hypothalamus","คนจุดเตา","สั่ง shivering และ vasoconstriction"]]],
 ["home","โรงอาหาร","ความหิว",[["Lateral hypothalamus","คนตีระฆังเรียกกิน","feeding center · ทำลายแล้วไม่กิน"],["Ventromedial nucleus","คนปิดครัว","satiety center · ทำลายแล้วอ้วน"]]],
 ["drop","ห้องน้ำและคลอด","posterior pituitary",[["Supraoptic nucleus","คนเฝ้ามิเตอร์น้ำ","osmoreceptor → ADH"],["Paraventricular nucleus","พยาบาลห้องคลอด","oxytocin → มดลูกบีบ"]]]]},
{t:"canvas",n:"Reward vs Punishment",s:"สไลด์ 27–44",why:"พฤติกรรมมีสองขั้ว จึงจำเป็นคู่",q:[
 [["Hippocampus","ความจำ · ส่งทาง fornix"],["Amygdala","fear, aggression"],["Papez circuit","วงจรของอารมณ์"]],
 [["Reward","MFB · nucleus accumbens · septum"],["Punishment","periventricular nucleus"]],
 [["Lateral hypo กระตุ้นอ่อน","reward"],["Lateral hypo กระตุ้นแรง","rage"]],
 [["ติดเชื้อ","cytokine → set point สูง → หนาวสั่น"],["Depression","hippocampus atrophy"]]]}];
COG.c15=[
{t:"palace",n:"รถไฟ fine touch",s:"สไลด์ 38–49",why:"เป็นเส้นทาง 3 neuron ที่ต้องจำจุดไขว้",intro:"ขึ้นรถไฟจากปลายนิ้วถึง cortex",stops:[
 ["station","สถานีปลายนิ้ว","ผู้โดยสารแตะบัตรเบา ๆ","Fine touch ใช้ Aβ fiber"],
 ["train","ชานชาลาข้างเดิม","รถวิ่งขึ้นตรง ๆ ไม่เปลี่ยนฝั่ง","Dorsal column ข้างเดิม · 1st neuron ที่ DRG"],
 ["road","แยกสลับราง","ถึง medulla รถสลับไปอีกฝั่ง","Dorsal column nuclei → decussation ที่ medulla"],
 ["building","ชุมทางใหญ่","ทุกสายแวะที่นี่ก่อนเข้าเมือง","VPL ของ thalamus · 3rd neuron"],
 ["flag","ปลายทาง","ปักธงหมายเลข 3 1 2","Primary somatosensory area 3, 1, 2"]]},
{t:"canvas",n:"DCML vs Spinothalamic",s:"สไลด์ 23–68",why:"สองทางไขว้คนละที่ รอยโรคจึงเสียคนละข้าง",q:[
 [["DCML ไขว้ที่","medulla"],["Spinothalamic ไขว้ที่","spinal cord"],["Fiber ของ pain","Aδ เร็ว · C ช้า"]],
 [["DCML","fine touch · vibration · proprioception"],["Lateral spinothalamic","pain · temperature"],["Merkel · Ruffini","slowly adapting"]],
 [["Receptor potential","graded ไม่เป็น all-or-none"],["Meissner · Pacinian","rapidly adapting"]],
 [["ตัดครึ่งซีก","fine touch เสียข้างเดิม · pain เสียข้างตรงข้าม"],["Neuropathic pain","burning · tingling"]]]}];
COG.c16=[
{t:"palace",n:"สายสั่งการจากยอดเขา",s:"สไลด์ 11–17",why:"Corticospinal tract ลงทีละชั้น จึงเดินลงเขา",intro:"ถือคำสั่งจากยอดเขาไปถึงกล้ามเนื้อ",stops:[
 ["crown","ยอดเขา","แม่ทัพเขียนคำสั่ง","Area 4, 6 · pyramidal cell"],
 ["tunnel","อุโมงค์แคบ","ทุกคนต้องเบียดผ่านทางเดียว","Internal capsule"],
 ["bridge","สะพานกลางเขา","ข้ามสะพานลงมา","Cerebral peduncle → pons"],
 ["road","สามแยกพีระมิด","แปดในสิบคนข้ามไปอีกฝั่ง","Pyramid (medulla): 80% ไขว้เป็น lateral corticospinal"],
 ["run","ค่ายทหาร","ทหารออกวิ่งทันที","α motor neuron → skeletal muscle"]]},
{t:"canvas",n:"Basal ganglia vs Cerebellum",s:"สไลด์ 23–67",why:"สองระบบช่วยปรับการเคลื่อนไหวคนละแบบ",q:[
 [["Striatum","caudate + putamen"],["Direct (D1)","เปิด thalamus"],["Indirect (D2)","ปิด thalamus"]],
 [["Basal ganglia","automatic movement · tone"],["Cerebellum","ประสานและแก้ overshoot"],["Purkinje cell","GABA ยับยั้ง deep nuclei"]],
 [["DA","กระตุ้น direct ยับยั้ง indirect"],["Climbing fiber","จาก inferior olive"],["Mossy fiber","จาก pons"]],
 [["Parkinson","DA ต่ำ · resting tremor · rigidity"],["Subthalamic เสีย","hemiballismus"],["Cerebellum เสีย","ไม่ประสาน แต่ไม่ paralysis"]]]}];
COG.c17=[
{t:"palace",n:"เดินตามคลื่นเสียง",s:"สไลด์ 9–15",why:"เสียงเดินทางเป็นลำดับจากหูถึงสมอง",intro:"เกาะคลื่นเสียงเข้าไปในหู",stops:[
 ["ear","ประตูหู","คลื่นตีกลองหนังบาง","แก้วหูสั่น"],
 ["tool","ห้องช่างสามคน","ค้อน ทั่ง โกลน ช่วยกันขยายแรง","Ossicles → oval window · รวมขยาย 22 เท่า"],
 ["river","แม่น้ำก้นหอย","คลื่นสูงแตกที่ปากน้ำ คลื่นต่ำไปถึงปลายน้ำ","เสียงสูง = base · เสียงต่ำ = apex"],
 ["gate","ประตูขนนก","ขนเอนแล้วประตูโพแทสเซียมเปิด","Stereocilia เอน → K⁺ influx → depolarization"],
 ["phone","ชุมสาย","ต่อสายผ่าน 3 ชุมสายถึงปลายทาง","Cochlear nuclei → inferior colliculus → medial geniculate → 41, 42"]]},
{t:"canvas",n:"Conductive vs Sensorineural",s:"สไลด์ 16–30",why:"แปลผลส้อมเสียงต้องเทียบสองชนิดพร้อมกัน",q:[
 [["Conductive","เสียงผ่านหูชั้นนอก/กลางไม่ได้"],["Sensorineural","hair cell หรือ nerve เสีย"]],
 [["Weber · conductive","ดังข้างที่เสีย"],["Weber · sensorineural","ดังข้างที่ดี"],["Rinne ปกติ","AC > BC"]],
 [["Utricle · saccule","linear acceleration"],["Semicircular canals","การหมุนศีรษะ"]],
 [["Rinne ลบ","conductive loss (BC > AC)"],["VOR","ตาเคลื่อนสวนทิศศีรษะ"]]]}];
COG.c18=[
{t:"palace",n:"ร้านกาแฟหอม",s:"สไลด์ 2–8",why:"การรับกลิ่นเป็นลำดับจากโมเลกุลถึงความจำ",intro:"ตามกลิ่นกาแฟจากแก้วถึงความทรงจำ",stops:[
 ["wind","ไอกาแฟลอย","โมเลกุลปลิวเข้าจมูกติดเมือก","Odorant ระเหยละลายใน mucus"],
 ["key","กุญแจหน้าร้าน","กุญแจตรงดอกจึงเปิดไฟได้","Receptor → Golf → adenylyl cyclase → cAMP"],
 ["bolt","ไฟติด","ประตูแคลเซียมกับโซเดียมเปิด","Na⁺/Ca²⁺ influx → depolarization"],
 ["tunnel","รูตะแกรง","สายไฟลอดตะแกรงขึ้นชั้นบน","CN I ผ่าน cribriform plate → olfactory bulb"],
 ["heart","ห้องความทรงจำ","นึกถึงบ้านทันที","Mitral cell → uncus, entorhinal → hippocampal formation"]]},
{t:"canvas",n:"5 รส 2 กลไก",s:"สไลด์ 9–16",why:"แยกรสตามชนิด receptor ช่วยลดการจำ",q:[
 [["Ion channel","salty · sour"],["G protein","sweet · bitter · umami"]],
 [["Sweet","gustducin → cAMP"],["Bitter","Gαq → IP₃ → Ca²⁺ จาก ER"],["Umami","mGluR4"]],
 [["Taste cell","epithelial cell ไม่ใช่ neuron"],["Olfactory neuron","bipolar neuron จริง"]],
 [["Anosmia","cribriform plate หัก"],["CN ของรส","VII · IX · X"]]]}];
COG.c19=[
{t:"palace",n:"แสงเดินทาง",s:"สไลด์ 15–30",why:"แสงและสัญญาณเดินเป็นลำดับ",intro:"ขี่ลำแสงเข้าไปในตา",stops:[
 ["door","กระจกหน้า","แสงผ่านกระจกโค้ง","Cornea → aqueous humor"],
 ["circle","แว่นขยายยืดได้","แว่นพองเมื่อมองใกล้","Lens นูนเมื่อ ciliary muscle หด"],
 ["film","จอรับภาพ","แสงตกแล้วไฟกลับหรี่ลง","Rod/cone hyperpolarization"],
 ["road","สี่แยกไขว้","คนฝั่งจมูกข้ามถนน","Optic chiasm: nasal retina ข้ามฝั่ง"],
 ["station","ชุมทางสุดท้าย","คัดแยกแล้วส่งขึ้นจอใหญ่","LGB → area 17"]]},
{t:"canvas",n:"Rod vs Cone และสายตา",s:"สไลด์ 19–42",why:"เป็นคู่เปรียบเทียบที่ออกสอบบ่อย",q:[
 [["Rod","rhodopsin · ไวแสง · ไม่เห็นสี"],["Cone","3 ชนิด · สีและความคม"],["Fovea","มี cone มาก ไม่มี rod"]],
 [["Myopia","ภาพตกหน้า retina · เลนส์เว้า"],["Hyperopia","ภาพตกหลัง retina · เลนส์นูน"],["Presbyopia","lens ยืดหยุ่นน้อย"]],
 [["Optic disc","blind spot"],["Light reflex","direct + consensual"]],
 [["กด optic chiasm","bitemporal hemianopia"],["Glaucoma","IOP สูงกด optic nerve"],["Night blindness","ขาดวิตามินเอ"]]]}];
