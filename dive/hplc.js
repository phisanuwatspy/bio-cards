/* วิชาที่ 6: เภสัชวิเคราะห์ · HPLC · ความรู้มาตรฐาน
   โมเลกุลแต่ละตัวสลับเข้าออก stationary phase แบบสุ่ม เวลาที่ออกจึงกระจายเป็นพีคเอง ไม่ได้วาดพีคไว้ */
{
const DATA = {
  stations: [
    { id: 1, t: 'ทำไมถึงออกไม่พร้อมกัน', en: 'Retention', q: 'สารที่ชอบ stationary phase มากกว่า จะออกจาก column เมื่อไร', o: ['ออกทีหลัง', 'ออกก่อน', 'ออกพร้อมกัน'], re: ['ถูก เพราะมัวแต่แวะ', 'ยังไม่ใช่ ดูว่าตัวไหนแวะเกาะบ่อยกว่า'],
      steps: ['Column อัดด้วยเม็ด **stationary phase** มี **mobile phase** ไหลผ่านตลอด', 'โมเลกุลสลับไป **แวะเกาะ** แล้ว**ไหลต่อ** ตลอดทาง', 'ตัวที่ชอบเม็ดมากกว่า แวะนานกว่า จึง**ออกทีหลัง**', '**t₀** คือเวลาของตัวที่ไม่เกาะเลย · **tR** คือเวลาที่พีคของสารนั้นออก'],
      an: 'เหมือนเดินห้างกับเพื่อน คนที่แวะทุกร้านถึงทางออกช้ากว่า', keep: 'เกาะมาก = ออกช้า · t₀ คือตัวที่ไม่เกาะ' },
    { id: 2, t: 'ตัวเลขที่บอกว่าแวะนานแค่ไหน', en: 'Retention factor (k)', q: 'สารออกที่ 6 นาที และ t₀ = 2 นาที ค่า k เท่ากับเท่าใด', o: ['2', '3', '6'], re: ['ถูก (6 − 2)/2 = 2', 'ยังไม่ใช่ ลบ t₀ ก่อนแล้วค่อยหาร'],
      steps: ['**k = (tR − t₀) / t₀** คือเวลาที่อยู่กับเม็ดเทียบกับเวลาที่ไหลไปเฉยๆ', 'k = 0 แปลว่า**ไม่เกาะเลย** ออกพร้อม t₀ · k = 2 แปลว่าอยู่กับเม็ดนานเป็น 2 เท่าของเวลาที่ไหล', 'ช่วงที่ใช้ได้ดีคือ **k ประมาณ 1–10** · ต่ำไปออกเร็วจนชนกัน สูงไปพีคเตี้ยและเสียเวลา', 'k ไม่ขึ้นกับความยาว column หรืออัตราการไหล จึงใช้เทียบกันข้ามเครื่องได้'],
      an: 'k คือจำนวนเท่าของเวลาที่ไปนั่งแช่ในร้าน เทียบกับเวลาที่เดิน', keep: 'k = (tR − t₀)/t₀ · เล็งไว้ที่ 1–10' },
    { id: 3, t: 'แยกขาดหรือยัง', en: 'Resolution (Rs)', q: 'ค่า Rs เท่าใดจึงถือว่าแยกถึง baseline', o: ['1.5', '0.5', '1.0'], re: ['ถูก เป็นเกณฑ์มาตรฐาน', 'ยังไม่ใช่ ดูว่าพีคสองอันแตะกันตรงไหน'],
      steps: ['**Rs** เทียบระยะห่างของยอดพีคกับความกว้างของพีค', '**Rs = 2(tR₂ − tR₁) / (W₁ + W₂)** เมื่อ W คือความกว้างที่ฐาน', '**Rs < 1** ยังซ้อนกัน · **Rs = 1.5** แยกถึง **baseline** ใช้วัดปริมาณได้', 'เพิ่ม Rs ได้ 3 ทาง · เพิ่ม **N** (ประสิทธิภาพ) · เพิ่ม **α** (เลือกจำเพาะ) · ปรับ **k** ให้เหมาะ'],
      an: 'เหมือนลายมือสองคนที่เขียนทับกัน ต้องห่างพอถึงจะอ่านออกทีละตัว', keep: 'Rs 1.5 = baseline · ปรับได้ที่ N, α, k' },
    { id: 4, t: 'เม็ดเล็กลง พีคคมขึ้น', en: 'Efficiency (N)', q: 'ใช้เม็ด stationary phase ที่เล็กลง พีคจะเป็นอย่างไร', o: ['แคบและสูงขึ้น', 'กว้างและเตี้ยลง', 'ไม่เปลี่ยน'], re: ['ถูก N สูงขึ้น', 'ยังไม่ใช่ ดูรูปร่างพีคตอนเปลี่ยนขนาดเม็ด'],
      steps: ['**N** คือจำนวน theoretical plate ยิ่งมากพีคยิ่ง**แคบ** · **N = 16(tR/W)²**', '**H = L / N** ยิ่ง H น้อยยิ่งดี · H ประมาณ 2–3 เท่าของขนาดเม็ด', 'เม็ด**เล็กลง**ทางเดินสม่ำเสมอขึ้น N สูงขึ้น แต่**แรงดันสูงขึ้น**มาก', 'เพิ่มความยาว column เป็น 2 เท่า N เพิ่ม 2 เท่า แต่ Rs เพิ่มแค่ **√2** และใช้เวลานานขึ้น 2 เท่า'],
      an: 'เหมือนกรองกาแฟ ผงละเอียดกรองได้ใสกว่า แต่น้ำไหลยากกว่า', x: 'แบบจำลองตั้ง N ไว้ต่ำกว่าของจริงราว 10 เท่า พีคจึงซ้อนกันให้เห็น · column จริง 15 cm เม็ด 5 µm ได้ N ราว 10,000', keep: 'เม็ดเล็ก = N สูง พีคแคบ แต่แรงดันสูง' },
    { id: 5, t: 'ปุ่มที่ใช้บ่อยที่สุด', en: 'Reversed phase และ %organic', q: 'ใน reversed phase เพิ่ม acetonitrile ในตัวพา สารจะออกเมื่อไร', o: ['เร็วขึ้น', 'ช้าลง', 'เท่าเดิม'], re: ['ถูก ตัวพาชอบสารมากขึ้น', 'ยังไม่ใช่ ดูว่าโมเลกุลยังอยากเกาะเม็ดไหม'],
      steps: ['**Reversed phase** · เม็ดไม่ชอบน้ำ (C18) · ตัวพาเป็นน้ำผสม organic จึงใช้กับยาส่วนใหญ่', 'สารที่**ไม่ชอบน้ำ**เกาะ C18 แน่น ออกช้า · สารที่ชอบน้ำออกก่อน', 'เพิ่ม **%organic** ตัวพาแย่งสารจากเม็ด k ลด **ออกเร็วขึ้น**', 'หลักคร่าวๆ · เพิ่ม organic **10%** ทำให้ k ลดราว **ครึ่งหนึ่ง** · เร็วเกินก็แยกไม่ขาด'],
      an: 'เหมือนเพิ่มน้ำยาล้างจาน คราบมันหลุดจากจานเร็วขึ้น', keep: 'Reversed phase: organic มาก = ออกเร็ว k ลด' },
    { id: 6, t: 'อ่านพีคให้เป็นตัวเลข', en: 'Quantitation', q: 'ใช้อะไรบอกปริมาณสารในตัวอย่าง', o: ['พื้นที่ใต้พีค', 'เวลาที่พีคออก', 'ความกว้างพีค'], re: ['ถูก ใช้ peak area', 'ยังไม่ใช่ ดูว่าอะไรโตตามความเข้มข้น'],
      steps: ['**tR บอกว่าเป็นสารอะไร** (qualitative) · **peak area บอกว่ามีเท่าไร** (quantitative)', 'ทำ **calibration curve** จากสารมาตรฐานหลายความเข้มข้น แล้วอ่านของตัวอย่างเทียบ', 'พีคที่**หางลาก (tailing)** ทำให้ area เพี้ยน · ดูที่ **tailing factor** ควรไม่เกิน 2', '**System suitability** ตรวจก่อนวิเคราะห์จริง · N, Rs, tailing และ **%RSD** ของการฉีดซ้ำ'],
      an: 'ตำแหน่งพีคคือชื่อคน พื้นที่พีคคือจำนวนคน', x: 'เกณฑ์ที่ใช้จริงเป็นไปตาม USP หรือเภสัชตำรับที่อ้างอิง', keep: 'tR = ตัวไหน · area = เท่าไร · ตรวจ system suitability ก่อน' },
  ],
  teach: [
    { n: 'ทำไมพีคแยกกัน', q: 'อธิบายว่าทำไมสารสองตัวถึงออกจาก column คนละเวลา', pts: [['two', 'มี stationary phase กับ mobile phase', 'col'], ['part', 'โมเลกุลสลับเกาะเม็ดกับไหลไปกับตัวพา', 'mol'], ['aff', 'ตัวที่ชอบ stationary phase มากกว่าแวะนานกว่า', 'bead'], ['late', 'ตัวที่แวะนานกว่าจึงออกทีหลัง', 'mol'], ['k', 'วัดด้วย k = (tR − t₀)/t₀', 'col']] },
    { n: 'แยกไม่ขาด แก้ยังไง', q: 'พีคสองอันซ้อนกัน Rs ได้แค่ 0.8 มีทางแก้อะไรบ้าง และแต่ละทางแลกกับอะไร', pts: [['org', 'ลด %organic ให้ k เพิ่มขึ้น', 'mob'], ['time', 'แต่ทำให้ใช้เวลานานขึ้นและพีคเตี้ยลง', 'mol'], ['part', 'ใช้เม็ดเล็กลงเพื่อเพิ่ม N', 'bead'], ['press', 'แต่แรงดันจะสูงขึ้น', 'pump'], ['len', 'เพิ่มความยาว column ก็เพิ่ม N แต่ Rs เพิ่มแค่รากที่สอง', 'col'], ['sel', 'เปลี่ยน column หรือตัวพาเพื่อเพิ่ม α ได้ผลมากที่สุด', 'bead']] },
  ],
  bank: [
    [1, 'ใน HPLC t₀ หมายถึงอะไร', ['เวลาของสารที่ไม่เกาะ stationary phase', 'เวลาของพีคแรกที่ออกมาเสมอไม่ว่าสารใด', 'เวลาที่ใช้ล้าง column จนสะอาดทั้งระบบ', 'เวลาที่ปั๊มเริ่มเดินเครื่องจนแรงดันคงที่'], 'เรียกว่า void time หรือ dead time'],
    [1, 'สารที่มี affinity ต่อ stationary phase สูงกว่าจะเป็นอย่างไร', ['ออกจาก column ช้ากว่า', 'ออกจาก column เร็วกว่า', 'ไม่ออกจาก column เลย', 'ให้พีคสูงกว่าเสมอ'], 'ใช้เวลาอยู่กับ stationary phase นานกว่า'],
    [1, 'Mobile phase ทำหน้าที่ใด', ['พาสารเคลื่อนผ่าน column', 'ดูดซับสารเอาไว้กับที่', 'วัดปริมาณสารที่ออกมา', 'เพิ่มแรงดันให้กับปั๊ม'], 'สารจะเคลื่อนเฉพาะช่วงที่อยู่ใน mobile phase'],
    [2, 'สูตรของ retention factor คือข้อใด', ['k = (tR − t₀)/t₀', 'k = tR/t₀', 'k = t₀/tR', 'k = (tR + t₀)/t₀'], 'บอกว่าอยู่กับ stationary phase นานเป็นกี่เท่าของเวลาที่ไหล'],
    [2, 'สารออกที่ 9 นาที และ t₀ = 1.5 นาที ค่า k เท่ากับเท่าใด', ['5', '6', '4.5', '7.5'], '(9 − 1.5)/1.5 = 5'],
    [2, 'ค่า k ที่เหมาะสมสำหรับการวิเคราะห์โดยทั่วไปคือช่วงใด', ['1–10', '0–0.5', '20–50', 'มากกว่า 100'], 'ต่ำไปแยกไม่ขาด สูงไปพีคเตี้ยและเสียเวลา'],
    [2, 'สารที่มี k = 0 หมายความว่าอย่างไร', ['ไม่เกาะ stationary phase เลย', 'เกาะ stationary phase แน่นมาก', 'ออกจาก column ช้าที่สุด', 'ให้พีคที่กว้างที่สุด'], 'ออกพร้อมกับ t₀'],
    [3, 'Rs เท่าใดถือว่าแยกถึง baseline', ['1.5', '0.5', '1.0', '0.75'], 'Rs 1.0 ยังซ้อนกันเล็กน้อย'],
    [3, 'สูตรของ resolution คือข้อใด', ['Rs = 2(tR₂ − tR₁)/(W₁ + W₂)', 'Rs = (tR₂ − tR₁)/(W₁ + W₂)', 'Rs = (W₁ + W₂)/(tR₂ − tR₁)', 'Rs = 2(tR₂ + tR₁)/(W₁ − W₂)'], 'เทียบระยะห่างกับความกว้างพีค'],
    [3, 'ข้อใดไม่ใช่วิธีเพิ่ม resolution', ['เพิ่มอัตราการไหลให้สูงมาก', 'เพิ่มค่า N ของ column', 'เพิ่มค่า α ของระบบ', 'ปรับค่า k ให้เหมาะสม'], 'ไหลเร็วเกินทำให้ N ลดและ Rs แย่ลง'],
    [3, 'วิธีใดมักเพิ่ม resolution ได้มากที่สุดเมื่อพีคใกล้กันมาก', ['เปลี่ยน selectivity หรือค่า α', 'เพิ่มความยาว column 2 เท่า', 'ลดอัตราการไหลลงเล็กน้อย', 'เพิ่มปริมาตรที่ฉีดเข้าไป'], 'เปลี่ยน column หรือองค์ประกอบ mobile phase'],
    [4, 'N (theoretical plate) บอกอะไร', ['ประสิทธิภาพ ยิ่งมากพีคยิ่งแคบ', 'ความจำเพาะในการแยกของ column', 'ความเข้มข้นของสารในตัวอย่าง', 'แรงดันที่ปั๊มต้องใช้ทั้งหมด'], 'N = 16(tR/W)²'],
    [4, 'ความสัมพันธ์ระหว่าง H, L และ N คือข้อใด', ['H = L/N', 'H = N/L', 'H = L × N', 'H = N²/L'], 'H คือ height equivalent to a theoretical plate'],
    [4, 'ใช้ particle ขนาดเล็กลง ผลที่ตามมาคือข้อใด', ['N สูงขึ้น แต่แรงดันสูงขึ้น', 'N ต่ำลง และแรงดันต่ำลง', 'N สูงขึ้น และแรงดันต่ำลง', 'ไม่มีผลต่อทั้ง N และแรงดัน'], 'เป็นที่มาของ UHPLC ที่ใช้เม็ดต่ำกว่า 2 µm'],
    [4, 'เพิ่มความยาว column เป็น 2 เท่า resolution จะเพิ่มกี่เท่า', ['√2 เท่า', '2 เท่า', '4 เท่า', 'ไม่เพิ่ม'], 'Rs แปรผันกับ √N'],
    [5, 'ใน reversed phase HPLC stationary phase มีสมบัติใด', ['ไม่ชอบน้ำ เช่น C18', 'มีขั้วสูง เช่น silica', 'มีประจุบวก', 'เป็นของเหลว'], 'ส่วน mobile phase มีขั้วมากกว่า'],
    [5, 'เพิ่ม %organic ใน mobile phase ของ reversed phase จะเกิดอะไรขึ้น', ['k ลดลง สารออกเร็วขึ้น', 'k เพิ่มขึ้น สารออกช้าลง', 'k ไม่เปลี่ยน', 'N เพิ่มขึ้นเสมอ'], 'ตัวพาแย่งสารออกจาก C18 ได้ดีขึ้น'],
    [5, 'เพิ่ม organic modifier ประมาณ 10% ค่า k จะเปลี่ยนไปอย่างไรโดยประมาณ', ['ลดลงราวครึ่งหนึ่ง', 'เพิ่มขึ้นสองเท่า', 'ลดลงสิบเท่า', 'ไม่เปลี่ยน'], 'เป็นหลักคร่าวๆ ในการปรับวิธี'],
    [5, 'สารที่ไม่ชอบน้ำมากในระบบ reversed phase จะเป็นอย่างไร', ['ออกช้า เพราะเกาะ C18 แน่น', 'ออกเร็วที่สุดในบรรดาสารทั้งหมด', 'ไม่ผ่าน column ออกมาเลย', 'ให้พีคที่แคบที่สุดเสมอ'], 'ต้องใช้ organic สูงขึ้นจึงจะชะออกมา'],
    [6, 'ใช้อะไรบอกปริมาณของสารใน HPLC', ['พื้นที่ใต้พีค', 'เวลาที่พีคออก', 'ความกว้างของพีค', 'จำนวน theoretical plate'], 'เทียบกับ calibration curve ของสารมาตรฐาน'],
    [6, 'tR ใช้บอกอะไร', ['ชนิดของสาร', 'ปริมาณของสาร', 'ความบริสุทธิ์ของตัวทำละลาย', 'แรงดันของระบบ'], 'เทียบกับสารมาตรฐานในสภาวะเดียวกัน'],
    [6, 'Tailing factor ที่ยอมรับได้ในงานทั่วไปคือเท่าใด', ['ไม่เกิน 2', 'ไม่เกิน 0.5', 'ไม่เกิน 10', 'ไม่เกิน 0.1'], 'พีคที่หางลากทำให้การวัดพื้นที่คลาดเคลื่อน'],
    [6, 'ข้อใดเป็นพารามิเตอร์ของ system suitability', ['N, Rs, tailing factor และ %RSD', 'pH ของน้ำกลั่นที่ใช้เท่านั้น', 'ความยาวของสายไฟที่ต่อเครื่อง', 'ยี่ห้อของปั๊มที่ติดตั้งอยู่'], 'ตรวจก่อนเริ่มวิเคราะห์ตัวอย่างจริง'],
  ],
};
const T0 = 1.2, ANA = [['A', '#5fe3b2', .8], ['B', '#ffb545', 1.25], ['C', '#ff7fa0', 2.6]];
DIVE.def('hplc', { subject: 'Pharmaceutical Analysis', th: 'เภสัชวิเคราะห์', topic: 'ข้างใน HPLC column', head: 'Pharmaceutical Analysis · HPLC', key: 'dive-hplc-v1', doc: 'dive-hplc', data: DATA,
  lead: { h: 'เข้าไปยืนข้างในเส้นทางที่ยาวิ่งผ่าน', p: 'โมเลกุลแต่ละตัวในโลกนี้ตัดสินใจเกาะหรือไหลเอง คุณจะเห็นว่าตัวไหนแวะบ่อย และพีคของมันขึ้นตอนไหน', b: 'ดำลงไปใน column' }, say: [['t₀', 'ที ศูนย์'], ['tR', 'ที อาร์'], ['Rs', 'อาร์ เอส'], ['µm', 'ไมโครเมตร'], ['%RSD', 'เปอร์เซ็นต์ อาร์ เอส ดี'], ['α', 'แอลฟา']],
  build() {
    const { T, rnd, clamp, mix, rim, std, swarm, part, lin, still } = E, scene = new T.Scene(); scene.fog = new T.FogExp2('#101828', .01); E.lights(scene, '#dce8ff', '#3a3550', '#9fc0ff'); scene.add(E.backdrop('#44608f', '#2a2f4a', '#3f5a80')); const sn = E.snow(380, [30, 16, 20], '#cfe0ff', '#a8b8e8'); scene.add(sn);
    const BASE = { dp: 5, L: 15, org: 45, flow: 1, run: 0, t: 0, done: 0 }, S = { ...BASE }; let t = 0; const o = new T.Object3D(), up = new T.Vector3();
    const X0 = -13, X1 = 13, tube = new T.Mesh(new T.CylinderGeometry(4.6, 4.6, 26, 48, 1, true), rim('#cfe4f5', { a: .85, p: 1.8, b: .03 })); tube.rotation.z = Math.PI / 2; scene.add(tube);
    const steel = std('#c2cbd4', { metalness: .75, roughness: .28, emissive: '#6a7a8a', emissiveIntensity: .12 }); for (const x of [X0 - .9, X1 + .9]) { const c = new T.Mesh(new T.CylinderGeometry(5.3, 5.3, 1.8, 40), steel); c.rotation.z = Math.PI / 2; c.position.x = x; scene.add(c); const p = new T.Mesh(new T.CylinderGeometry(.9, .9, 5, 24), steel); p.rotation.z = Math.PI / 2; p.position.x = x + Math.sign(x) * 3; scene.add(p); const f = new T.Mesh(new T.TorusGeometry(4.3, .35, 10, 40), std('#8fa0b4', { metalness: .6, roughness: .4 })); f.rotation.y = Math.PI / 2; f.position.x = x - Math.sign(x) * .3; scene.add(f); }
    const bm = std('#efe8da', { roughness: .55, emissive: '#b8a894', emissiveIntensity: .06 }), beads = new T.InstancedMesh(new T.IcosahedronGeometry(1, 2), bm, 2600), c18 = std('#8f7fd8', { emissive: '#7a68d0', emissiveIntensity: .3 }), fuzz = new T.InstancedMesh(new T.CylinderGeometry(.03, .02, .5, 4), c18, 9000); beads.frustumCulled = fuzz.frustumCulled = false; scene.add(beads, fuzz);
    const B = []; let sd = 7; const rr = (a, b) => { sd = (sd * 16807) % 2147483647; return a + sd / 2147483647 * (b - a); };
    const pack = () => { B.length = 0; const r = .5 + S.dp * .085, n = Math.min(1500, Math.round(2000 / (r * r * r) / 9)); for (let i = 0, g = 0; i < n && g < 9000; g++) { const a = rr(0, 6.28), rad = Math.sqrt(Math.random()) * (4.2 - r), p = [rr(X0, X1), Math.cos(a) * rad, Math.sin(a) * rad * .8 - .4]; if (B.some(q => Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) < (q[3] + r) * .95)) continue; B.push([...p, r * rr(.86, 1.1), rr(0, 6), rr(0, 6)]); i++; }
      let c = 0, f = 0; for (const q of B) { o.position.set(q[0], q[1], q[2]); o.rotation.set(q[4], q[5], 0); o.scale.setScalar(q[3]); o.updateMatrix(); beads.setMatrixAt(c++, o.matrix); const nf = Math.min(9, Math.round(q[3] * 9)); for (let k = 0; k < nf && f < 9000; k++) { const y = 1 - 2 * (k + .5) / nf, rd = Math.sqrt(1 - y * y), a = k * 2.4; up.set(Math.cos(a) * rd, y, Math.sin(a) * rd); o.position.copy(up).multiplyScalar(q[3] * 1.12).add(new T.Vector3(q[0], q[1], q[2])); o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), up); o.scale.setScalar(q[3] * 1.1); o.updateMatrix(); fuzz.setMatrixAt(f++, o.matrix); } } beads.count = c; fuzz.count = f; beads.instanceMatrix.needsUpdate = fuzz.instanceMatrix.needsUpdate = true; };
    const sw = ANA.map(([n, c]) => swarm(scene, 150, new T.IcosahedronGeometry(1, 1), c, n, .42, { emissiveIntensity: .55 })), mol = [], out = [[], [], []], solv = swarm(scene, 300, new T.SphereGeometry(1, 8, 6), '#9fd0ff', null, 1, { emissiveIntensity: .35, transparent: true, opacity: .55 }), sv = [...Array(260)].map(() => ({ p: new T.Vector3(rnd(X0 - 2, X1 + 2), rnd(-4, 4), rnd(-4, 2.4)), s: rnd(.8, 1.3) }));
    const t0sim = () => (X1 - X0) / vel(), tmin = () => S.t * T0 / t0sim();
    const kOf = i => ANA[i][2] * Math.pow(10, (45 - S.org) / 10 * .55), vel = () => 2.6 * S.flow * 15 / S.L;
    const inject = () => { mol.length = 0; out.forEach(a => a.length = 0); S.t = 0; S.run = 1; S.done = 0; ANA.forEach((a, i) => { for (let j = 0; j < 46; j++) mol.push({ i, x: X0 - rnd(0, .8), y: rnd(-3.4, 3.4), z: rnd(-3.4, 1.8), st: 0, w: rnd(.02, .3), o: 0, v: new T.Vector3() }); }); };
    const W = { scene, S, BASE, T0, ANA, kOf, out, VIEW: { all: [0, 0, 32, 17], intro: [0, 0, 30, 16], macro: [0, 0, 70, 44], mid: [0, 0, 15, 10], inlet: [X0 + 2, 0, 13, 9], outlet: [X1 - 2, .2, 13, 9] },
      LAB: { bead: ['stationary phase (C18)', v => { v.set(-6.2, 4.9, 0); }, 0, '#c8bcff'], mob: ['mobile phase', v => { v.set(5.4, 5.1, 0); }, 0, '#9fd0ff'], inj: ['ฉีดตัวอย่าง', v => { v.set(X0 - 2.4, 2.6, 0); }], det: ['detector', v => { v.set(X1 + 2.6, 2.6, 0); }], A: ['สาร A', v => { const m = mol.find(q => q.i === 0 && !q.st); if (!m) return false; v.set(m.x, m.y + .9, m.z); }, 0, ANA[0][1]], C: ['สาร C', v => { const m = mol.find(q => q.i === 2 && !q.st); if (!m) return false; v.set(m.x, m.y + .9, m.z); }, 0, ANA[2][1]] },
      parts: { col: part([tube.material, steel]), bead: part([bm, c18]), mol: part(sw.map(s => s.m)), mob: part([solv.m]), pump: part([steel]) },
      set(q) { const old = S.dp; Object.assign(S, q); if (S.dp !== old) pack(); }, inject, reset(q = {}) { Object.assign(S, BASE, q); pack(); mol.length = 0; out.forEach(a => a.length = 0); E.lit(); },
      peaks: () => ANA.map((a, i) => ({ n: a[0], c: a[1], tR: T0 * (1 + kOf(i)), w: 4 * T0 * (1 + kOf(i)) / Math.sqrt(W.N) })), tmin, get N() { return Math.round(S.L * 1000 / (2.6 * S.dp) * (1 / (.6 + .4 * S.flow))); }, get press() { return Math.round(S.L / 15 * S.flow * 2200 / (S.dp * S.dp / 25)); },
      Rs: (i, j) => { const p = W.peaks(); return 2 * (p[j].tR - p[i].tR) / (p[i].w + p[j].w); },
      step(dt) {
        t += dt; if (S.run) dt *= 1.35; if (!still) sn.rotation.y = Math.sin(t * .02) * .1; const v = vel(), run = S.run ? 1 : 0; if (run) S.t += dt * (15 / S.L) * 0 + dt;
        solv.begin(); for (const q of sv) { if (run) { q.p.x += v * q.s * dt; if (q.p.x > X1 + 2) q.p.x = X0 - 2; } solv.add(q.p, .12); } solv.end();
        sw.forEach(s => s.begin()); let live = 0;
        for (const m of mol) { if (m.x > X1 + 4.5) continue; live++;
          if (run) { const k = kOf(m.i), pOn = clamp(k / (1 + k), 0, .97); m.w -= dt * (1 + S.flow); if (m.w <= 0) { m.w = rnd(.02, .14); m.st = Math.random() < pOn ? 1 : 0; if (m.st) { let bd = 1e9, bq = null; for (const q of B) { const d = Math.hypot(q[0] - m.x, q[1] - m.y, q[2] - m.z); if (d < bd) { bd = d; bq = q; } } if (bq && bd < 3.2) { up.set(m.x - bq[0], m.y - bq[1], m.z - bq[2]).normalize().multiplyScalar(bq[3] * 1.2); m.tx = bq[0] + up.x; m.ty = bq[1] + up.y; m.tz = bq[2] + up.z; } else m.st = 0; } }
            if (m.st) { m.x = mix(m.x, m.tx, 1 - Math.exp(-dt * 8)); m.y = mix(m.y, m.ty, 1 - Math.exp(-dt * 8)); m.z = mix(m.z, m.tz, 1 - Math.exp(-dt * 8)); } else { m.x += v * dt * (1 + rnd(-.12, .12)); m.y += rnd(-1, 1) * dt * .9; m.z += rnd(-1, 1) * dt * .9; const r = Math.hypot(m.y, m.z + .4); if (r > 3.9) { m.y *= 3.9 / r; m.z = (m.z + .4) * 3.9 / r - .4; } }
            if (m.x > X1 && !m.o) { m.o = 1; out[m.i].push(tmin()); if (out.reduce((a, b) => a + b.length, 0) >= mol.length) { S.done = 1; S.run = 0; } else if (out.reduce((a, b) => a + b.length, 0) >= mol.length * .93) S.done = 1; } }
          sw[m.i].add(up.set(m.x, m.y, m.z), .42 * (m.x > X1 ? clamp(1 - (m.x - X1) / 4, 0, 1) : 1));
        } sw.forEach(s => s.end()); if (run && !live) { S.run = 0; S.done = 1; }
      } }; W.reset(); return W;
  },
  make(W, ui) {
    const { el, seg, btn, row, slider, nf, drill, shuf } = ui, S = W.S, V = v => E.view(v), L = l => E.labels(l), A = ['bead', 'mob', 'inj', 'det']; let show = 'chrom', mark = null;
    const run = o => { if (o) W.set(o); W.inject(); };
    const SC = {
      1: { set() { W.reset(); V('all'); L(A); }, run: [() => V('mid'), () => { V('all'); run(); }, null, null], end() { V('all'); run(); } },
      2: { set() { W.reset(); V('all'); L(A); run(); }, run: [null, () => { if (!S.run && !S.done) run(); }, () => run({ org: 60 }), () => run({ org: 45 })], end() { run({ org: 20 }); } },
      3: { set() { W.reset({ org: 55 }); V('all'); L(A); run(); }, run: [null, null, () => run({ org: 36 }), null], end() { run({ org: 60 }); } },
      4: { set() { W.reset({ dp: 10 }); V('mid'); L(['bead']); run(); }, run: [null, () => { V('all'); L(A); }, () => { run({ dp: 3 }); V('mid'); L(['bead']); }, () => { V('all'); L(A); }], end() { run({ dp: 5 }); V('all'); L(A); } },
      5: { set() { W.reset({ org: 30 }); V('all'); L([...A, 'A', 'C']); run(); }, run: [null, null, () => run({ org: 65 }), () => run({ org: 45 })], end() { run({ org: 25 }); } },
      6: { set() { W.reset(); V('outlet'); L(['det']); run(); }, run: [null, () => { show = 'cal'; }, () => { show = 'chrom'; V('all'); L(A); }, null], end() { show = 'chrom'; V('all'); L(A); run(); } },
    };
    const sO = () => slider({ k: 'org', label: '%organic ใน mobile phase', min: 10, max: 80, step: 1, fmt: v => Math.round(v) + '%', c: 'var(--Cl)' }), sD = () => slider({ k: 'dp', label: 'ขนาดเม็ด', min: 1.7, max: 10, step: .1, fmt: v => nf(v) + ' µm', c: '#b9a2ff' }), sL = () => slider({ k: 'L', label: 'ความยาว column', min: 5, max: 30, step: 1, fmt: v => Math.round(v) + ' cm' }), go = () => btn('ฉีดตัวอย่าง', () => W.inject());
    const PLAY = {
      1: ['ฉีดเอง', 'ภารกิจ: ฉีดแล้วดูจนออกครบทั้ง 3 ตัว', (b, ok) => { b.append(row(go(), btn('ตามสาร A', () => { V('mid'); L(['A', 'C']); }, 1), btn('ดูทั้ง column', () => { V('all'); L(A); }, 1))); ui.live = () => { if (S.done) ok('ตัวที่เกาะแน่นกว่าออกทีหลัง'); }; }],
      2: ['เล็ง k ให้เข้าช่วง', 'ภารกิจ: ทำให้ k ของสาร C อยู่ระหว่าง 1 ถึง 10', (b, ok) => { b.append(sO(), row(go())); ui.live = () => { const k = W.kOf(2); if (k > 1 && k < 10) ok('ช่วงนี้พีคคมและไม่เสียเวลา'); }; b.append(drill(() => { const t0 = shuf([1, 1.2, 1.5, 2])[0], k = shuf([2, 3, 4, 5, 6])[0], tR = +(t0 * (1 + k)).toFixed(2); return { q: `t₀ = ${t0} นาที สารออกที่ ${tR} นาที ค่า k เท่ากับเท่าใด`, ans: k, tol: .06, ph: 'เช่น 2.5', steps: [`k = (tR − t₀)/t₀`, `= (${tR} − ${t0}) / ${t0} = ${+(tR - t0).toFixed(2)} / ${t0}`, `= <b>${k}</b>`] }; }, () => ok('คำนวณถูก'))); }],
      3: ['แยก A กับ B ให้ขาด', 'ภารกิจ: ทำให้ Rs ของ A กับ B ถึง 1.5', (b, ok) => { b.append(sO(), sD(), row(go())); ui.live = () => { if (W.Rs(0, 1) >= 1.5) ok('ได้ baseline separation แล้ว'); }; }],
      4: ['เปลี่ยนขนาดเม็ด', 'ภารกิจ: ทำให้ N เกิน 3,000 แล้วดูแรงดัน', (b, ok) => { b.append(sD(), sL(), slider({ k: 'flow', label: 'อัตราการไหล', min: .3, max: 2, step: .1, fmt: v => nf(v) + ' mL/min', c: 'var(--Na)' }), row(go())); ui.live = () => { if (W.N > 3000) ok(`N = ${W.N.toLocaleString('en-US')} แต่แรงดันขึ้นไปที่ ${W.press.toLocaleString('en-US')} psi`); }; }],
      5: ['ปุ่ม %organic', 'ภารกิจ: ทำให้ทั้ง 3 ตัวออกภายใน 6 นาที แต่ยังแยกได้', (b, ok) => { b.append(sO(), row(go())); ui.live = () => { const p = W.peaks(); if (p[2].tR < 6 && W.Rs(0, 1) > 1.5 && W.Rs(1, 2) > 1.5) ok('เร็วและยังแยกขาด คือจุดที่ต้องการในวิธีจริง'); }; }],
      6: ['อ่านพื้นที่พีค', 'ภารกิจ: หาความเข้มข้นจาก calibration curve', (b, ok) => { b.append(seg(['Chromatogram', 'Calibration curve'], i => { show = i ? 'cal' : 'chrom'; })); b.append(drill(() => { const sl = shuf([25000, 40000, 50000])[0], c = shuf([2, 4, 5, 8, 10])[0], area = sl * c; return { q: `Calibration curve ได้ area = ${sl.toLocaleString('en-US')} × C (C เป็น µg/mL) ตัวอย่างวัด area ได้ ${area.toLocaleString('en-US')} ความเข้มข้นเท่าใด`, ans: c, tol: .05, ph: 'µg/mL', steps: [`C = area / slope`, `= ${area.toLocaleString('en-US')} / ${sl.toLocaleString('en-US')}`, `= <b>${c} µg/mL</b>`] }; }, () => ok('นี่คือวิธีอ่านปริมาณจากพีค'))); }],
    };
    const cols = a => `<div class="c">${a.map(q => `<div><span>${q[0]}</span><b>${q[1]}</b></div>`).join('')}</div>`;
    return { SC, PLAY, calm() { show = 'chrom'; mark = null; }, rest() { W.reset(); V('all'); L(A); W.inject(); },
      strip: {
        read() { const p = W.peaks(); if (S.run) return { label: 'เวลา', value: nf(W.tmin()), unit: 'นาที', note: `ออกแล้ว ${W.out.reduce((a, b) => a + b.length, 0)} โมเลกุล` }; if (ui.st === 4) return { label: 'N', value: W.N.toLocaleString('en-US'), unit: 'plates', note: `แรงดันราว ${W.press.toLocaleString('en-US')} psi` }; if (ui.st === 2) return { label: 'k ของสาร C', value: nf(W.kOf(2)), unit: '', note: `tR ${nf(p[2].tR)} นาที` }; return { label: 'Rs (A กับ B)', value: nf(W.Rs(0, 1)), unit: '', note: W.Rs(0, 1) >= 1.5 ? 'แยกถึง baseline' : 'ยังซ้อนกัน' }; },
        table() { if (show !== 'cal') return ''; return cols([['tR บอก', 'เป็นสารอะไร'], ['Peak area บอก', 'มีปริมาณเท่าไร'], ['ตรวจก่อนใช้', 'N · Rs · tailing · %RSD']]); },
        draw(svg, plot) {
          if (show === 'cal') return plot(svg, { left: 44, x: [0, 12], y: [0, 620], yt: [[0, '0'], [300, '300k'], [600, '600k']], xt: [[0, '0'], [2, '2'], [4, '4'], [6, '6'], [8, '8'], [10, '10'], [12, 'µg/mL']], xl: '', curves: [{ f: x => x * 50, c: '#ffb545', w: 2.6 }], pts: [2, 4, 6, 10].map(x => ({ x, y: x * 50, r: 4.5, c: '#ffb545' })).concat([{ x: 7, y: 350, r: 6, c: '#5fe3b2', t: 'ตัวอย่าง', tc: '#5fe3b2' }]) });
          // พีควาดจาก tR และ N ของแบบจำลอง จึงตรงกับค่า Rs ที่แสดง และขึ้นมาทีละช่วงตามเวลาที่ผ่านไป
          const ps = W.peaks(), mx = Math.max(6, ps[2].tR * 1.5), now = S.done ? mx : S.t ? W.tmin() : 0;
          const cur = (a, c, i) => { const m = ps[i].tR, h = ps[i].w / 4, P = [[0, 0]]; for (let j = 1; j <= 320; j++) { const x = j / 320 * mx; if (x > now) break; P.push([x, 46 * Math.exp(-(((x - m) / h) ** 2) / 2) / (h * 2.507)]); } if (P.length < 2) P.push([mx, 0]); return { pts: P, c, w: 2.4, fill: 1 }; };
          const C = W.out.map((a, i) => cur(a, ANA[i][1], i)), yM = Math.max(...ps.map(p => 46 * 4 / (p.w * 2.507))) * 1.25;
          plot(svg, { x: [0, mx], y: [0, yM], yt: [], xt: [0, .2, .4, .6, .8, 1].map(f => [f * mx, (f * mx).toFixed(mx > 9 ? 0 : 1) + (f === 1 ? ' นาที' : '')]), left: 14, xl: '', yl: 'สัญญาณ', curves: C, vl: [{ x: T0, c: '#8a7b76' }, ...(S.run ? [{ x: W.tmin(), c: '#fff' }] : [])], pts: C.map((q, i) => now > ps[i].tR + ps[i].w / 3 ? { x: ps[i].tR, y: Math.max(...q.pts.map(p => p[1])) + yM * .07, r: 0, t: ps[i].n, tc: ps[i].c } : null).filter(Boolean) });
        },
      },
      dim: s => ({ col: s(1), bead: (s(4) + s(5)) / 2, mol: (s(2) + s(3)) / 2, mob: s(5), pump: s(6) }),
      demo(s, d) { if (!d) { W.reset({ org: 45 }); V(s === 4 ? 'mid' : 'all'); L(s === 4 ? ['bead'] : A); W.inject(); return; } if (s === 4) W.set({ dp: 3 }); if (s === 5) run({ org: 70 }); if (s === 3) run({ org: 34 }); if (s === 6) show = 'cal'; },
      lab: { labels: A, views: ['all', 'mid', 'inlet', 'outlet'], wait: 2000, ph: 'เช่น พีคซ้อนกัน แก้ยังไง', ex: ['พีค A กับ B ซ้อนกัน ควรแก้ยังไง', 'อยากให้เร็วขึ้นแต่ยังแยกได้', 'เปลี่ยนไปใช้เม็ด 1.8 µm จะเกิดอะไรขึ้น'], buttons: [['ฉีดตัวอย่าง', () => W.inject()]], reset() { W.reset(); V('all'); W.inject(); }, after: () => W.inject(), rules: 'ทุกครั้งที่ปรับค่า แบบจำลองฉีดตัวอย่างใหม่ให้เอง N ในแบบจำลองต่ำกว่า column จริงราว 10 เท่าโดยตั้งใจ เพื่อให้เห็นพีคซ้อนกัน ถ้าพูดถึง N ให้บอกข้อนี้ด้วย',
        params: [{ k: 'org', label: '%organic', min: 10, max: 80, step: 1, fmt: v => Math.round(v) + '%', c: 'var(--Cl)', desc: 'สัดส่วน organic ใน mobile phase 10–80' }, { k: 'dp', label: 'ขนาดเม็ด', min: 1.7, max: 10, step: .1, fmt: v => nf(v) + ' µm', c: '#b9a2ff', desc: 'particle size µm' }, { k: 'L', label: 'ความยาว column', min: 5, max: 30, step: 1, fmt: v => Math.round(v) + ' cm' }, { k: 'flow', label: 'อัตราการไหล', min: .3, max: 2, step: .1, fmt: v => nf(v) + ' mL/min', c: 'var(--Na)' }],
        state: () => { const p = W.peaks(); return { tR_min: p.map(x => +x.tR.toFixed(2)), k: ANA.map((a, i) => +W.kOf(i).toFixed(2)), Rs_A_B: +W.Rs(0, 1).toFixed(2), Rs_B_C: +W.Rs(1, 2).toFixed(2), N: W.N, pressure_psi: W.press, percent_organic: S.org, particle_um: S.dp, column_cm: S.L, flow_mL_min: S.flow }; }, note: 'ค่า N แรงดัน และ k เป็นแบบจำลองเพื่อให้เห็นแนวโน้ม ไม่ใช่ค่าจากเครื่องจริง' } };
  },
});
}
