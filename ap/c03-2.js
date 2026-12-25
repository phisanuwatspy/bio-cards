window.CH={id:"c03",no:"03",accent:"#2F6DB0",
title:"Membrane Transport",
sub:"Diffusion · osmosis & tonicity · channels & transporters · active transport · kinetics (Km, Vmax, inhibitors) · GLUT",
lessons:[
{t:"Selective permeability",s:"สไลด์ 88–93",
pts:["Membrane เป็น <b>selective permeability</b> (semi-permeable) → สารต่างชนิดผ่านได้ไม่เท่ากัน → เกิด <b>concentration gradient</b> + <b>electrical gradient</b> = <b>electrochemical gradient</b>",
"Δμₓ = RT ln([X]ᵢ/[X]ₒ) + zₓFVₘ (ส่วนแรก = concentration · ส่วนหลัง = ไฟฟ้า)",
"<b>ผ่านได้ (permeable)</b>: gases (CO₂, N₂, O₂), small uncharged polar เช่น <b>ethanol</b> · H₂O, urea ผ่านได้เล็กน้อย",
"<b>ผ่านไม่ได้ (impermeable)</b>: large uncharged polar (glucose, fructose) · ions (K⁺, Mg²⁺, Ca²⁺, Cl⁻, HCO₃⁻) · charged polar (amino acids, ATP, glucose-6-phosphate, proteins, nucleic acids)",
"กลไก: simple diffusion · facilitated diffusion (carrier / channel เช่น aquaporin) · active transport (Na⁺/K⁺ pump)"],
an:{t:"เปรียบเทียบ",b:"Lipid bilayer = <b>ม่านน้ำมัน</b>: ของเล็ก ไม่มีประจุ ละลายใน lipid ได้ ทะลุผ่าน · ของใหญ่หรือมีประจุ ต้องใช้ “ประตู” (protein)"},
q:[{q:"สารใดผ่าน lipid bilayer ได้เองโดยไม่ต้องอาศัย protein",o:["O₂","Glucose","Na⁺","Amino acid"],a:0,e:"Gases และ small uncharged molecules ผ่านได้"}]},
{t:"Simple diffusion & Fick’s law",s:"สไลด์ 94–98",
pts:["<b>Passive transport</b> = ตาม concentration/electrical gradient · <b>Active transport</b> = สวน gradient ใช้พลังงาน (ATP)",
"Simple diffusion: เคลื่อนผ่าน lipid bilayer โดยละลายใน lipid · จากเข้มข้นมาก → น้อย จนถึง equilibrium · passive และ <b>not specific</b>",
"คุณสมบัติสารที่แพร่ได้: <b>ขนาดเล็ก · ไม่มีประจุ · lipophilic</b>",
"<b>Fick’s first law</b>: J = −DA·ΔC/ΔX → อัตราแพร่ <b>แปรผันตรง</b> กับ D, พื้นที่ (A), ความต่าง concentration (ΔC) และ <b>แปรผกผัน</b> กับระยะทาง/ความหนา membrane (ΔX)",
"D = kT/6πrη → molecule ใหญ่ (r มาก) หรือตัวกลางหนืด (η มาก) แพร่ช้าลง",
"ปัจจัย: lipid solubility · molecular size · surface area · concentration gradient · membrane thickness · composition of lipid layer"],
an:{t:"จำง่าย ๆ",b:"แพร่เร็ว = <b>ทางกว้าง (A) + ลาดชัน (ΔC) + กำแพงบาง (ΔX)</b>"},
star:["#6 สารใดแพร่ผ่าน lipid bilayer ได้ (มีตัวเลือกหลายสาร) → <b>C₂H₅OH (ethanol)</b>: เล็ก ไม่มีประจุ ละลายใน lipid","#7 ตาม Fick’s law อัตราการแพร่แปรผกผันกับอะไร → <b>ความหนาของ membrane</b>"],
q:[{q:"ถ้า membrane หนาขึ้น 2 เท่า (ปัจจัยอื่นคงที่) อัตราการแพร่จะเป็นอย่างไร",o:["ลดลงครึ่งหนึ่ง","เพิ่มขึ้น 2 เท่า","ไม่เปลี่ยนแปลง","เพิ่มขึ้น 4 เท่า"],a:0,e:"J ∝ 1/ΔX"}]},
{t:"Osmosis & tonicity",s:"สไลด์ 99–103",
fig:`<svg viewBox="0 0 640 150" role="img" aria-label="tonicity"><g text-anchor="middle" font-size="14"><g transform="translate(90 70)"><path d="M-34 0l10-26 14 12 12-22 10 22 14-10 6 24-10 22-14-6-12 18-12-18-16 8z" fill="#C2364B"/><text y="62">Hypertonic → crenated</text></g><g transform="translate(320 70)"><ellipse rx="40" ry="34" fill="#C2364B"/><ellipse rx="16" ry="13" fill="#E87C8C"/><text y="62">Isotonic → normal</text></g><g transform="translate(550 70)"><circle r="44" fill="#C2364B"/><text y="70">Hypotonic → swollen / lysed</text></g></g></svg>`,
pts:["<b>Osmosis</b> = การแพร่ของ <b>น้ำ</b> ผ่าน selectively permeable membrane (solute ผ่านไม่ได้ แต่น้ำผ่านได้)",
"<b>Osmotic pressure</b> = แรงที่ต้องใช้เพื่อป้องกัน osmosis · van’t Hoff: <b>π = nCRT</b> · แปรผันตาม osmolarity",
"<b>Osmolarity</b> (mOsm/L) = mmol/L × จำนวน particle ที่แตกตัว → glucose 1 mmol/L = <b>1 mOsm/L</b> · NaCl 1 mmol/L = <b>2 mOsm/L</b>",
"น้ำเคลื่อนจาก osmolarity <b>ต่ำ → สูง</b> · osmosis เกิดเมื่อ solute ผ่าน membrane ไม่ได้อย่างอิสระ · <b>urea</b> ผ่าน membrane ได้ จึงนับใน osmolarity แต่ไม่ทำให้เกิด osmosis",
"<b>Tonicity</b> = ความต่าง osmolarity ในกับนอก cell ที่ทำให้ปริมาตร cell เปลี่ยน · plasma ≈ <b>300 mOsm/L</b>",
"Hypertonic → น้ำออก cell เหี่ยว (crenated) · Isotonic → ปกติ · Hypotonic → น้ำเข้า บวม (swollen) จนแตก (lysed)"],
an:{t:"จำง่าย ๆ",b:"<b>น้ำวิ่งตามเกลือ</b> — ฝั่งไหนเค็มกว่า น้ำไหลไปฝั่งนั้น"},
star:["#8 ใส่ cell ใน NaCl 150 mM (= 300 mOsm/L เท่า plasma) → <b>isotonic cell ไม่เปลี่ยนแปลง</b>"],
q:[{q:"NaCl 0.9% ≈ 150 mM มี osmolarity ประมาณเท่าใด",o:["300 mOsm/L","150 mOsm/L","450 mOsm/L","75 mOsm/L"],a:0,e:"150 × 2 particle = 300 mOsm/L"},
{q:"วาง RBC ในน้ำกลั่น จะเกิดอะไร",o:["บวมและแตก (lysed)","เหี่ยว (crenated)","รูปร่างปกติ","ไม่มีน้ำเคลื่อนที่"],a:0,e:"น้ำกลั่น = hypotonic → น้ำเข้า cell"}]},
{t:"Channels & transporters",s:"สไลด์ 104–113, 126",
pts:["<b>Facilitated transport</b> = ต้องใช้ membrane protein ช่วย · คุณสมบัติ: <b>specificity, saturation, competition</b> (กราฟอิ่มตัว ต่างจาก simple diffusion ที่เป็นเส้นตรง)",
"<b>Channels</b>: passive · ion แต่ละชนิดมี channel เฉพาะ (K⁺, Cl⁻, Na⁺, Ca²⁺) · เปิดตลอดหรือมี gating: voltage-gated, ligand-gated (เช่น ACh ที่ nicotinic receptor), cyclic nucleotide-gated, phosphorylation-gated, stress-activated",
"<b>Transporters (carrier proteins)</b>: จับ (bind) สารแล้ว <b>เปลี่ยนรูปร่าง (conformational change)</b> · ขนสารพวก glucose, amino acid · มี specificity, competition, saturation",
"แบบของ transporter: <b>Uniport</b> · <b>Symport</b> (co-transporter: Na⁺-glucose, Na⁺-K⁺-2Cl⁻) · <b>Antiport</b> (exchanger: Na⁺-H⁺, Cl⁻-HCO₃⁻)",
"เปรียบเทียบ: Pore (water channel AQP1) เปิดตลอด · Channel (shaker K⁺) เปิดเป็นช่วง ~10⁶–10⁸ ions/s · Carrier (GLUT1) ไม่เคยเปิดทะลุ ขนทีละ cycle 200–50,000 /s"],
an:{t:"เปรียบเทียบ",b:"Channel = <b>ประตูเลื่อน</b> (เปิดแล้วไหลผ่านเร็ว) · Transporter = <b>ประตูหมุน</b> (ต้องจับแล้วหมุนพาเข้าไปทีละรอบ ช้ากว่า)"},
star:["#9 protein ชนิดใดต้องจับ substrate แล้วเปลี่ยนรูปร่างเพื่อพาสารผ่าน → <b>Transporter</b>"],
q:[{q:"Na⁺-H⁺ exchanger เป็น transporter แบบใด",o:["Antiport","Symport","Uniport","Channel"],a:0,e:"Exchanger = antiport (ขนคนละทิศ)"}]},
{t:"Active transport",s:"สไลด์ 114–119",
fig:`<svg viewBox="0 0 640 190" role="img" aria-label="Intestinal glucose absorption"><rect x="200" y="20" width="240" height="150" rx="16" fill="#EAF1FA" stroke="#2F6DB0" stroke-width="2"/><text x="320" y="100" text-anchor="middle" font-size="14" fill="#2F6DB0">Intestinal epithelium</text><text x="100" y="40" text-anchor="middle" font-size="14">Lumen (apical)</text><text x="540" y="40" text-anchor="middle" font-size="14">Blood (basolateral)</text><g font-size="13"><circle cx="200" cy="70" r="14" fill="#16735F"/><text x="200" y="74" text-anchor="middle" fill="#fff">S</text><text x="120" y="75" text-anchor="middle">Na⁺ + glucose →</text><text x="230" y="140">SGLT1 = secondary</text><circle cx="440" cy="70" r="14" fill="#C2364B"/><text x="440" y="74" text-anchor="middle" fill="#fff">P</text><text x="540" y="75" text-anchor="middle">← 2K⁺ · 3Na⁺ →</text><text x="330" y="160">Na⁺/K⁺ ATPase = primary</text><circle cx="440" cy="125" r="14" fill="#6B8FC8"/><text x="440" y="129" text-anchor="middle" fill="#fff">G</text><text x="545" y="130" text-anchor="middle">glucose → (GLUT2)</text></g></svg>`,
pts:["ขนส่ง <b>สวน electrochemical gradient</b> · ใช้พลังงาน (ประมาณ <b>40% ของ cellular ATP</b>) · carrier = pump · มี specificity, saturation, competition",
"<b>Primary (direct)</b>: ใช้ ATP โดยตรง เช่น <b>Na⁺/K⁺ ATPase</b> ขน <b>3 Na⁺ ออก แลก 2 K⁺ เข้า</b> → รักษา Na⁺ ต่ำ/K⁺ สูงใน cell และ osmotic pressure (cell ไม่เหี่ยว/บวม)",
"Na⁺/K⁺ ATPase ทำงานลดลงเมื่อ: ขาด ATP · K⁺ นอก cell = 0 · Na⁺ ใน cell = 0 · มีสารยับยั้ง เช่น <b>digitalis</b> · temperature ลดลง",
"<b>Secondary (indirect)</b>: ใช้ gradient ของสารหนึ่ง (มักเป็น Na⁺ ที่ pump สร้างไว้) เป็นแรงผลักสารอีกชนิด เช่น glucose, amino acid transporter ที่ intestine และ kidney (antiporter / symporter)",
"การดูดซึม glucose ที่ intestine: glucose เข้า cell ทาง <b>Na⁺-glucose cotransporter (SGLT1) = secondary active</b> → Na⁺ ถูกปั๊มออกด้าน basolateral โดย <b>Na⁺/K⁺ pump = primary active</b> → glucose ออกสู่เลือดแบบ facilitated (carrier)"],
an:{t:"เปรียบเทียบ",b:"Pump = <b>ปั๊มน้ำขึ้นแท็งก์</b> (ใช้ไฟ = primary) · symporter = <b>กังหันน้ำ</b> ที่หมุนจากน้ำไหลลง แล้วยกของอื่นขึ้นไปด้วย (secondary)"},
star:["#10–11 แผนภาพ intestinal glucose absorption: glucose เข้า cell = <b>secondary active transport</b> · Na⁺ ออกจาก cell = <b>primary active transport</b>"],
q:[{q:"Digitalis ยับยั้ง Na⁺/K⁺ ATPase จะทำให้ Na⁺ ใน cell เป็นอย่างไร",o:["เพิ่มขึ้น","ลดลง","ไม่เปลี่ยน","เป็นศูนย์"],a:0,e:"Pump ไม่ขน Na⁺ ออก → Na⁺ สะสมใน cell"},
{q:"Glucose เข้าสู่ intestinal cell ผ่าน SGLT1 ด้วยกลไกใด",o:["Secondary active transport","Primary active transport","Simple diffusion","Pinocytosis"],a:0,e:"อาศัย Na⁺ gradient = secondary active"}]},
{t:"Endo-/exocytosis & transepithelial",s:"สไลด์ 120–126",
pts:["<b>Endocytosis</b>: phagocytosis (“กิน”, มี pseudopods, lysosome ย่อย) · pinocytosis (“ดื่ม”, nonselective) · <b>receptor-mediated</b> (specific เช่น LDL uptake) ผ่าน clathrin-coated pit หรือ caveolae (lipid raft, caveolin)",
"<b>Exocytosis</b>: vesicle เคลื่อนมาที่ผิว cell docking & fusion กับ plasma membrane ด้วย <b>SNAPs & SNARE proteins</b> แล้วปล่อยสารออก",
"<b>Transepithelial</b>: epithelium มี tight junction, zona adherens, desmosome, gap junction, basal lamina · มี <b>polarity</b>: apical (mucosal) และ basolateral (serosal) · Na⁺/K⁺ ATPase อยู่ด้าน <b>basolateral</b>",
"Vectorial transport = absorption/reabsorption หรือ secretion · <b>Transcellular</b> = ผ่าน cell (facilitated/active) · <b>Paracellular</b> = แพร่ผ่าน tight junction ระหว่าง cell",
"แรงขับ: transepithelial concentration gradient และ transepithelial potential (ถ้า molecule มีประจุ)",
"Transepithelial <b>water movement</b>: transcellular ผ่าน <b>aquaporins</b> · paracellular ผ่าน tight junction ด้วย osmotic pressure · “solvent drag” = น้ำลาก molecule เล็กไปด้วย"],
an:{t:"เปรียบเทียบ",b:"Transcellular = <b>เดินผ่านตัวบ้าน</b> (ต้องมีประตู) · Paracellular = <b>เดินลอดรั้วระหว่างบ้าน</b> (tight junction)"},
star:["#12 น้ำเคลื่อนผ่าน epithelium ได้ 2 ทาง → <b>transcellular ผ่าน aquaporins</b> และ <b>paracellular ผ่าน tight junction</b>"],
q:[{q:"การนำ LDL เข้า cell อย่างจำเพาะเกิดด้วยกลไกใด",o:["Receptor-mediated endocytosis","Pinocytosis","Phagocytosis","Exocytosis"],a:0,e:"Receptor-mediated endocytosis e.g. LDL uptake"}]},
{t:"Kinetics: Km, Vmax & inhibitors",s:"สไลด์ 128–142",
pts:["<b>Vmax</b> = transport activity สูงสุด (ขึ้นกับจำนวน transporter) · <b>Km</b> = concentration ของ substrate ที่ให้ความเร็ว <b>½ Vmax</b> = บอก affinity",
"<b>High Km = low affinity</b> · <b>Low Km = high affinity</b>",
"ตัวอย่าง: Drug A ผ่าน transporter X (Km 10 µg/mL) และ Y (Km 500 µg/mL) · ระดับยาปกติ 5–10 µg/mL → ยาไปทาง <b>transporter X</b>",
"Vmax กับจำนวน transporter: insulin → upregulation ของ GLUT4 บนเยื่อหุ้ม → <b>Vmax ↑</b> · GLP-2 เพิ่ม SGLT1 ใน jejunum → Vmax ↑",
"<b>Competitive antagonist</b>: จับ site เดียวกับ substrate (“bind only” หรือ “bind & transport”) → <b>Km ↑, Vmax เท่าเดิม</b> · แก้ได้ด้วยการเพิ่ม substrate (reversible)",
"<b>Non-competitive antagonist</b>: จับ site อื่น ไม่ถูกขนส่ง → <b>Km เท่าเดิม, Vmax ↓</b> · เพิ่ม substrate ก็แก้ไม่ได้",
"<b>Ki</b> = inhibition constant · high Ki = affinity ของ inhibitor ต่ำ · Ki ∝ IC₅₀ · ถ้า inhibitor เป็น competitive ที่ถูกขนส่งได้ → Ki ≈ Km ของมัน (เช่น Ki 90 µM → Km ~90 µM)"],
an:{t:"เปรียบเทียบ",b:"Competitive = <b>แย่งที่นั่ง</b> (คนมาเยอะพอ ชนะได้ → Vmax เท่าเดิม) · Non-competitive = <b>ถอดเก้าอี้ออก</b> (คนมาเท่าไรก็นั่งได้น้อยลง → Vmax ลด)"},
star:["#13 ให้กราฟมา ให้หาค่า <b>Km</b> → อ่านค่า substrate ที่ความเร็ว = ½ Vmax","#14 กราฟ non-competitive: <b>Km ไม่เปลี่ยน, Vmax ลด, จับคนละตำแหน่ง</b>"],
q:[{q:"Inhibitor ทำให้ Km เพิ่มขึ้นแต่ Vmax เท่าเดิม เป็น inhibitor ชนิดใด",o:["Competitive","Non-competitive","Uncompetitive","Irreversible"],a:0,e:"Competitive: Km ↑ Vmax unchanged"},
{q:"Transporter ใดมี affinity ต่อสารสูงกว่า",o:["Km = 10 µg/mL","Km = 500 µg/mL","เท่ากัน","บอกไม่ได้จาก Km"],a:0,e:"Low Km = high affinity"}]},
{t:"Glucose transporters (GLUT)",s:"สไลด์ 143",
pts:["<b>GLUT1</b>: พบทั่วไป, <b>BBB</b> · low Km",
"<b>GLUT2</b>: <b>β cells</b> (sensor สำหรับการหลั่ง insulin), small intestine, liver, kidney · <b>high Km, high capacity</b>",
"<b>GLUT3</b>: <b>neurons, placenta, testes</b> · <b>low Km, high capacity</b> (affinity สูง ใช้ glucose ได้แม้ระดับต่ำ)",
"<b>GLUT4</b>: adipose, skeletal muscle · <b>insulin sensitive</b> (insulin dependent)",
"<b>GLUT5</b>: small intestine · <b>fructose</b> transport · GLUT6–9 ยังมีชนิดอื่นอีก"],
an:{t:"จำง่าย ๆ",b:"เลขคี่ 1–3 เน้น brain (1 = BBB, 3 = neuron) · 2 = pancreas/liver “sensor” · 4 = insulin · 5 = fructose"},
star:["#15 ออก <b>GLUT3</b> → neurons, placenta, testes · low Km, high capacity"],
q:[{q:"GLUT ชนิดใดตอบสนองต่อ insulin",o:["GLUT4","GLUT1","GLUT3","GLUT5"],a:0,e:"GLUT4 = insulin sensitive (adipose, skeletal muscle)"}]}
],
lab(host){
  const {$,$$}=AP;
  host.innerHTML=`<div class="lab-h"><h2>ลองเล่น: สารผ่าน membrane อย่างไร</h2><p>ปรับ concentration นอก cell ดูรูปร่าง RBC และลองใส่ inhibitor ในกราฟ Km/Vmax</p></div>
  <div class="card" id="rbc"><h3 style="font-size:19px;margin-bottom:10px">1 · Tonicity กับ RBC</h3></div>
  <div class="card" id="kin"><h3 style="font-size:19px;margin-bottom:10px">2 · กราฟ Km / Vmax และ inhibitor</h3></div>
  <div class="card" id="pass"><h3 style="font-size:19px;margin-bottom:10px">3 · ผ่าน lipid bilayer ได้เองไหม</h3></div>
  <div class="card" id="pt"><h3 style="font-size:19px;margin-bottom:10px">4 · Primary หรือ secondary active</h3></div>`;
  const R=$("#rbc",host);
  R.insertAdjacentHTML("beforeend",`<div class="seg" id="sol" role="group" style="margin-bottom:10px"><button type="button" aria-pressed="true" data-s="nacl">NaCl</button><button type="button" aria-pressed="false" data-s="glu">Glucose</button></div>
  <label class="sl">concentration ของสารละลาย <b><span id="cv"></span> mM → <span id="ov"></span> mOsm/L</b><input type="range" id="c" min="0" max="300" value="150" step="5"></label>
  <div class="grid2" style="margin-top:12px"><div class="stage"><svg viewBox="0 0 300 200" id="cellS"></svg></div><div class="say" aria-live="polite"><b id="tt"></b><span id="td"></span></div></div>`);
  let sol="nacl";
  const draw=()=>{const c=+$("#c",R).value,f=sol==="nacl"?2:1,o=c*f;$("#cv",R).textContent=c;$("#ov",R).textContent=o;
    const r=Math.max(.55,Math.min(1.45,300/Math.max(o,120)));let svg,t,d;
    if(o<250){const rr=46*Math.min(r,1.35);svg=`<circle cx="150" cy="100" r="${rr}" fill="#C2364B"/>${o<150?`<g stroke="#C2364B" stroke-width="4">${[0,1,2,3,4,5,6,7].map(k=>{const a=k*Math.PI/4;return `<line x1="${150+Math.cos(a)*(rr+6)}" y1="${100+Math.sin(a)*(rr+6)}" x2="${150+Math.cos(a)*(rr+18)}" y2="${100+Math.sin(a)*(rr+18)}"/>`}).join("")}</g>`:""}`;t="Hypotonic";d=o<150?"น้ำเข้า cell มากจน cell <b>แตก (lysed)</b>":"น้ำเข้า cell → <b>บวม (swollen)</b>";}
    else if(o<=350){svg=`<ellipse cx="150" cy="100" rx="62" ry="52" fill="#C2364B"/><ellipse cx="150" cy="100" rx="24" ry="20" fill="#E87C8C"/>`;t="Isotonic (≈ 300 mOsm/L)";d="ไม่มี net water movement → cell <b>ปกติ</b>";}
    else{const pts=[];for(let k=0;k<16;k++){const a=k*Math.PI/8,rad=(k%2?34:52)*Math.max(.7,300/o*1.1);pts.push((150+Math.cos(a)*rad).toFixed(1)+","+(100+Math.sin(a)*rad).toFixed(1));}svg=`<polygon points="${pts.join(" ")}" fill="#C2364B"/>`;t="Hypertonic";d="น้ำออกจาก cell → cell <b>เหี่ยว (crenated)</b>";}
    $("#cellS",R).innerHTML=svg;$("#tt",R).textContent=t;$("#td",R).innerHTML=d+`<br><span class="muted">${sol==="nacl"?"NaCl แตกตัว 2 particle":"Glucose ไม่แตกตัว 1 particle"} · osmolarity = ${c} × ${f} = ${o}</span>`;};
  $$("#sol button",R).forEach(b=>b.onclick=()=>{sol=b.dataset.s;$$("#sol button",R).forEach(x=>x.setAttribute("aria-pressed",String(x===b)));draw();});
  $("#c",R).oninput=draw;draw();
  // kinetics
  const KN=$("#kin",host);
  KN.insertAdjacentHTML("beforeend",`<div id="inh"></div><div class="stage" style="margin-top:10px"><svg viewBox="0 0 600 300" id="kS"></svg></div><dl class="kv" id="kK" style="margin-top:10px"></dl>`);
  const plot=(mode)=>{const Vm=100,Km=100;let V2=Vm,K2=Km;if(mode==="c"){K2=210}else if(mode==="n"){V2=55}
    const X=s=>60+s*520/500,Y=v=>260-v*2.2;const curve=(V,K,col,dash)=>{let d="";for(let s=0;s<=500;s+=5){d+=(s?"L":"M")+X(s).toFixed(1)+" "+Y(V*s/(K+s)).toFixed(1)}return `<path d="${d}" fill="none" stroke="${col}" stroke-width="3" ${dash?'stroke-dasharray="7 6"':""}/>`};
    let g=`<line x1="60" y1="260" x2="590" y2="260" stroke="#6B5E52"/><line x1="60" y1="20" x2="60" y2="260" stroke="#6B5E52"/><text x="320" y="292" text-anchor="middle" font-size="13">[Drug A] (µg/mL)</text><text x="20" y="140" font-size="13" transform="rotate(-90 20 140)" text-anchor="middle">Transport rate</text>`;
    g+=`<line x1="60" y1="${Y(Vm)}" x2="590" y2="${Y(Vm)}" stroke="#9AB6DA" stroke-dasharray="4 4"/><text x="70" y="${Y(Vm)-6}" font-size="12" fill="#2F6DB0">Vmax</text>`;
    g+=curve(Vm,Km,"#2F6DB0");
    g+=`<line x1="${X(Km)}" y1="${Y(50)}" x2="${X(Km)}" y2="260" stroke="#2F6DB0" stroke-dasharray="3 4"/><line x1="60" y1="${Y(50)}" x2="${X(Km)}" y2="${Y(50)}" stroke="#2F6DB0" stroke-dasharray="3 4"/><text x="${X(Km)}" y="276" text-anchor="middle" font-size="12" fill="#2F6DB0">Km 100</text><text x="64" y="${Y(50)-5}" font-size="12" fill="#2F6DB0">½Vmax</text>`;
    if(mode!=="none"){g+=curve(V2,K2,"#C2364B",1);g+=`<line x1="${X(K2)}" y1="${Y(V2/2)}" x2="${X(K2)}" y2="260" stroke="#C2364B" stroke-dasharray="3 4"/><text x="${X(K2)}" y="${mode==="n"?248:276}" text-anchor="middle" font-size="12" fill="#C2364B">Km ${K2}</text>`;}
    $("#kS",KN).innerHTML=g;
    $("#kK",KN).innerHTML=mode==="none"?`<dt>Km</dt><dd>100 = ค่า [S] ที่ได้ ½ Vmax</dd><dt>อ่านกราฟ</dt><dd>ลากจาก ½Vmax ลงแกน x</dd>`:mode==="c"?`<dt>Competitive</dt><dd>จับ site เดียวกับ substrate</dd><dt>Km</dt><dd>เพิ่มขึ้น (100 → 210)</dd><dt>Vmax</dt><dd>เท่าเดิม · เพิ่ม substrate ชนะได้</dd>`:`<dt>Non-competitive</dt><dd>จับคนละ site · ไม่ถูกขนส่ง</dd><dt>Km</dt><dd>ไม่เปลี่ยน (100)</dd><dt>Vmax</dt><dd>ลดลง · เพิ่ม substrate แก้ไม่ได้</dd>`;};
  AP.seg($("#inh",KN),[{k:"none",l:"ไม่มี inhibitor"},{k:"c",l:"+ Competitive"},{k:"n",l:"+ Non-competitive"}],plot);
  AP.classify($("#pass",host),[{t:"O₂, CO₂",k:"y"},{t:"Ethanol (C₂H₅OH)",k:"y",e:"เล็ก ไม่มีประจุ ละลายใน lipid"},{t:"Steroid hormone (lipophilic)",k:"y"},{t:"Glucose",k:"n",e:"Large uncharged polar → ต้องใช้ GLUT"},{t:"Na⁺, K⁺",k:"n",e:"Ion มีประจุ → ต้องใช้ channel/transporter"},{t:"Amino acids",k:"n"},{t:"ATP",k:"n"}],[{k:"y",l:"ผ่านได้เอง"},{k:"n",l:"ต้องใช้ protein"}]);
  AP.classify($("#pt",host),[{t:"Na⁺/K⁺ ATPase",k:"p"},{t:"H⁺ pump ของ lysosome",k:"p"},{t:"SGLT1 (Na⁺-glucose cotransporter)",k:"s"},{t:"Na⁺-H⁺ exchanger",k:"s"},{t:"Na⁺/Ca²⁺ exchanger",k:"s"}],[{k:"p",l:"Primary (ใช้ ATP ตรง)"},{k:"s",l:"Secondary (ใช้ Na⁺ gradient)"}]);
}};
window.HLK={en:["electrochemical gradient","simple diffusion","Fick","osmosis","osmolarity","isotonic","hypertonic","hypotonic","facilitated","transporter","symport","antiport","uniport","Na⁺/K⁺ ATPase","secondary active","primary active","Km","Vmax","competitive","non-competitive","GLUT4","GLUT3","aquaporins","paracellular","transcellular"],th:[]};
window.XK_BANK=[
{"sec":"Simple diffusion","q":"สารใดต่อไปนี้แพร่ผ่าน lipid bilayer ได้โดยตรง","o":["C₂H₅OH","C₆H₁₂O₆","K⁺","Glucose-6-phosphate"],"a":0,"e":"⭐ อาจารย์ใบ้ (#6) · ethanol เล็ก ไม่มีประจุ lipophilic","s":"สไลด์ 92, 96","t":"rec"},
{"sec":"Simple diffusion","q":"ตาม Fick’s first law อัตราการแพร่แปรผกผันกับปัจจัยใด","o":["ความหนาของ membrane (ΔX)","พื้นที่ผิว (A)","ความต่าง concentration (ΔC)","Diffusion coefficient (D)"],"a":0,"e":"⭐ อาจารย์ใบ้ (#7) · J = −DA·ΔC/ΔX","s":"สไลด์ 98","t":"rec"},
{"sec":"Simple diffusion","q":"ข้อใดเป็นคุณสมบัติของ simple diffusion","o":["Passive และไม่จำเพาะ (not specific)","Passive แต่จำเพาะ (specific)","Passive และมีการอิ่มตัว (saturation)","ไม่จำเพาะ แต่ใช้ ATP โดยตรง"],"a":0,"e":"Simple diffusion: passive, not specific, ไม่อิ่มตัว","s":"สไลด์ 96","t":"rec"},
{"sec":"Simple diffusion","q":"ถ้าพื้นที่ผิวเพิ่ม 2 เท่า และ membrane หนาขึ้น 2 เท่า อัตราการแพร่จะเป็นอย่างไร","o":["เท่าเดิม","เพิ่ม 4 เท่า","ลดลงครึ่งหนึ่ง","เพิ่ม 2 เท่า"],"a":0,"e":"J แปรผันตาม A และผกผันกับความหนา → 2 ÷ 2 = 1 จึงหักล้างกัน · ถ้าหนาเท่าเดิมจึงจะเพิ่ม 2 เท่า","s":"สไลด์ 98","t":"app"},
{"sec":"Simple diffusion","q":"molecule ที่มีรัศมี (r) ใหญ่ขึ้นจะแพร่ได้ช้าลงเพราะเหตุใด","o":["Diffusion coefficient ลดลง","ความหนาของ membrane เพิ่มขึ้น","Concentration gradient ลดลง","Viscosity ของตัวกลางลดลง"],"a":0,"e":"D = kT/6πrη → r อยู่ข้างล่าง ใหญ่ขึ้น D จึงลด · ขนาดของสารไม่ได้เปลี่ยน membrane หรือ gradient","s":"สไลด์ 98","t":"ana"},
{"sec":"Permeability","q":"สารกลุ่มใดผ่าน lipid bilayer ไม่ได้ (impermeable)","o":["Amino acids, ATP, proteins","CO₂, O₂, steroid","Ethanol, urea, H₂O","Steroid, N₂, ethanol"],"a":0,"e":"Charged polar molecules impermeable","s":"สไลด์ 92","t":"rec"},
{"sec":"Osmosis","q":"Glucose 10 mmol/L และ NaCl 10 mmol/L มี osmolarity เท่าใดตามลำดับ","o":["10 และ 20 mOsm/L","10 และ 10 mOsm/L","20 และ 10 mOsm/L","20 และ 20 mOsm/L"],"a":0,"e":"Glucose ไม่แตกตัว · NaCl → 2 particle","s":"สไลด์ 101","t":"app"},
{"sec":"Osmosis","q":"Solution A มี osmolarity มากกว่า solution B น้ำจะเคลื่อนที่อย่างไร","o":["จาก B ไป A","จาก A ไป B","จาก B ไป A แล้วหยุดเมื่อปริมาตรเท่ากัน","สองทางเท่ากันจึงไม่มี net flux"],"a":0,"e":"น้ำเคลื่อนจาก osmolarity ต่ำ → สูง","s":"สไลด์ 102","t":"app"},
{"sec":"Osmosis","q":"เหตุใด urea จึงไม่ทำให้เกิด osmosis แม้จะนับใน osmolarity","o":["Urea ผ่าน membrane ได้อย่างอิสระ","Urea ผ่าน membrane ไม่ได้","Urea แตกตัวเป็น 2 particle","Urea มีประจุจึงถูกผลักออก"],"a":0,"e":"Osmosis เกิดเมื่อ solute ผ่าน membrane ไม่ได้","s":"สไลด์ 102","t":"ana"},
{"sec":"Tonicity","q":"ใส่ cell เม็ดเลือดแดงในสารละลาย NaCl 150 mM จะเกิดอะไรขึ้น (plasma ≈ 300 mOsm/L)","o":["cell ไม่เปลี่ยนแปลง","cell บวมเล็กน้อย","cell เหี่ยวเล็กน้อย","cell บวมจนแตก"],"a":0,"e":"⭐ อาจารย์ใบ้ (#8) · 150 × 2 = 300 mOsm/L = isotonic","s":"สไลด์ 103","t":"app"},
{"sec":"Tonicity","q":"วาง RBC ในสารละลาย NaCl 300 mM จะเกิดอะไรขึ้น","o":["cell เหี่ยว (crenated)","cell บวมแต่ไม่แตก","cell ไม่เปลี่ยนแปลง","cell แตก (lysed)"],"a":0,"e":"300 × 2 = 600 mOsm/L → hypertonic → น้ำออก","s":"สไลด์ 103","t":"app"},
{"sec":"Tonicity","q":"Van’t Hoff’s law ใช้คำนวณค่าใด","o":["Osmotic pressure","Equilibrium potential","Diffusion coefficient","Tonicity ของสารละลาย"],"a":0,"e":"π = nCRT ใช้หาแรงดันจากจำนวนอนุภาค · E ของ ion ใช้ Nernst · ข้อมูลเสริม: D ใช้ Stokes–Einstein","s":"สไลด์ 100","t":"rec"},
{"sec":"Facilitated transport","q":"ข้อใดเป็นคุณสมบัติของ facilitated transport ที่ไม่พบใน simple diffusion","o":["Saturation","ไม่ใช้ ATP","ไปตาม concentration gradient","หยุดเมื่อถึงสมดุล"],"a":0,"e":"Specificity, saturation, competition","s":"สไลด์ 104","t":"ana"},
{"sec":"Channels","q":"Channel ที่เปิดเมื่อ acetylcholine มาจับ คือ channel ประเภทใด","o":["Ligand-gated channel","Voltage-gated channel","Mechanical-gated channel","Phosphorylation-gated channel"],"a":0,"e":"Nicotinic ACh receptor = ligand-gated Na⁺ channel","s":"สไลด์ 107–108","t":"rec"},
{"sec":"Transporters","q":"Membrane protein ชนิดใดต้องจับกับ substrate แล้วเปลี่ยนรูปร่างเพื่อพาสารผ่าน membrane","o":["Transporter","Channel","Pore","Gap junction"],"a":0,"e":"⭐ อาจารย์ใบ้ (#9) · bind → conformational change","s":"สไลด์ 112","t":"rec"},
{"sec":"Transporters","q":"Na⁺-K⁺-2Cl⁻ cotransporter จัดเป็น transporter แบบใด","o":["Symport","Antiport","Uniport","Primary pump"],"a":0,"e":"ขนทุกตัวไปทางเดียวกัน = symport","s":"สไลด์ 113","t":"rec"},
{"sec":"Transporters","q":"ข้อใดเรียงอัตราการขนส่งต่อวินาทีจากมากไปน้อยได้ถูกต้อง","o":["Pore > Channel > Carrier","Channel > Pore > Carrier","Pore > Carrier > Channel","Channel > Carrier > Pore"],"a":0,"e":"Pore ≤2×10⁹ · channel 10⁶–10⁸ · carrier 200–50,000","s":"สไลด์ 126","t":"ana"},
{"sec":"Active transport","q":"Na⁺/K⁺ ATPase ขนส่ง ion อย่างไร","o":["3 Na⁺ ออก แลก 2 K⁺ เข้า","2 Na⁺ ออก แลก 3 K⁺ เข้า","3 Na⁺ เข้า แลก 2 K⁺ ออก","3 Na⁺ ออก แลก 3 K⁺ เข้า"],"a":0,"e":"ออก 3 Na⁺ เข้า 2 K⁺ ต่อ 1 ATP → ประจุบวกออกมากกว่า ข้างในจึงเป็นลบ (electrogenic)","s":"สไลด์ 116","t":"rec"},
{"sec":"Active transport","q":"ข้อใดไม่ทำให้การทำงานของ Na⁺/K⁺ ATPase ลดลง","o":["Na⁺ ใน cell เพิ่มขึ้น","K⁺ นอก cell = 0","Na⁺ ใน cell = 0","ได้รับ digitalis"],"a":0,"e":"ลดลงเมื่อ ขาด ATP, K⁺ out = 0, Na⁺ in = 0, digitalis, temperature ต่ำ","s":"สไลด์ 117","t":"ana"},
{"sec":"Active transport","q":"ในการดูดซึม glucose ที่ intestine การขนส่ง glucose เข้า cell ผ่าน Na⁺-glucose cotransporter และการขนส่ง Na⁺ ออกจาก cell ด้าน basolateral เป็นกลไกใดตามลำดับ","o":["Secondary active และ primary active","Primary active และ secondary active","Secondary active และ facilitated diffusion","Facilitated diffusion และ primary active"],"a":0,"e":"⭐ อาจารย์ใบ้ (#10–11) · SGLT ใช้แรง Na⁺ ที่ไหลเข้า = secondary · pump ใช้ ATP ตรงเพื่อไล่ Na⁺ ออก = primary","s":"สไลด์ 119","t":"app"},
{"sec":"Active transport","q":"Active transport ใช้ ATP ประมาณกี่ % ของ ATP ทั้งหมดใน cell","o":["40%","10%","25%","60%"],"a":0,"e":"ราว 40% ของ ATP ในเซลล์ใช้กับ active transport ส่วนใหญ่ให้ Na⁺/K⁺ ATPase เพื่อรักษา gradient","s":"สไลด์ 114","t":"rec"},
{"sec":"Endocytosis","q":"Phagocytosis ต่างจาก pinocytosis อย่างไร","o":["มีการยื่น pseudopods และใช้ lysosome ย่อย","มีการสร้าง vesicle และไม่ต้องใช้พลังงาน","มีการดื่มของเหลวนอก cell เข้าเป็น vesicle เล็ก","มี clathrin-coated pit และจำเพาะผ่าน receptor"],"a":0,"e":"Phagocytosis: pseudopods + lysosome digestion","s":"สไลด์ 120","t":"ana"},
{"sec":"Exocytosis","q":"Protein ใดสำคัญต่อ docking และ fusion ของ vesicle ใน exocytosis","o":["SNAPs และ SNARE proteins","Clathrin และ adaptin","SNAREs และ caveolin","Clathrin และ dynamin"],"a":0,"e":"Mechanism: docking & fusion via SNAPs/SNAREs","s":"สไลด์ 122","t":"rec"},
{"sec":"Transepithelial","q":"Na⁺/K⁺ ATPase ของ epithelial cell อยู่ด้านใด","o":["Basolateral membrane","Apical membrane","ทั้ง apical และ basolateral เท่ากัน","Brush border membrane"],"a":0,"e":"Na⁺/K⁺ ATPase located on the basolateral membrane","s":"สไลด์ 124","t":"rec"},
{"sec":"Transepithelial","q":"น้ำเคลื่อนผ่าน epithelium ได้ทางใดบ้าง","o":["Transcellular ผ่าน aquaporins และ paracellular ผ่าน tight junction","Transcellular ผ่าน tight junction และ paracellular ผ่าน aquaporins","Transcellular ผ่าน aquaporins และ paracellular ผ่าน gap junction","Transcellular ผ่าน Na⁺/K⁺ pump และ paracellular ผ่าน tight junction"],"a":0,"e":"⭐ อาจารย์ใบ้ (#12) · Trans = ทะลุเซลล์ ใช้ aquaporin · Para = ข้าง ๆ เซลล์ ผ่าน tight junction · gap junction เชื่อมเซลล์กับเซลล์","s":"สไลด์ 125","t":"rec"},
{"sec":"Kinetics","q":"จากกราฟ transport rate กับ substrate concentration ค่า Km อ่านได้จากข้อใด","o":["concentration ของ substrate ที่ให้ความเร็วเท่ากับ ½ Vmax","concentration ของ substrate ที่ให้ความเร็วเท่ากับ Vmax","ความเร็วของการขนส่งเมื่อ substrate เท่ากับ ½ Vmax","concentration ของ substrate ครึ่งหนึ่งของจุดที่อิ่มตัว"],"a":0,"e":"⭐ อาจารย์ใบ้ (#13) · Km = [S] at ½ Vmax","s":"สไลด์ 129","t":"rec"},
{"sec":"Kinetics","q":"Drug A ผ่าน transporter X (Km 10 µg/mL) และ Y (Km 500 µg/mL) ถ้าระดับยาในเลือด 5–10 µg/mL ยาจะผ่าน transporter ใดเป็นหลัก","o":["Transporter X เพราะ affinity สูงกว่า","Transporter Y เพราะ affinity สูงกว่า","Transporter Y เพราะยังไม่อิ่มตัว","Transporter X เพราะ Vmax สูงกว่า"],"a":0,"e":"Km ต่ำ = จับแน่น → ที่ 5–10 µg/mL ใกล้ Km ของ X แล้ว แต่ Y ต้องการถึง 500 จึงแทบไม่ทำงาน","s":"สไลด์ 131–132","t":"app"},
{"sec":"Kinetics","q":"Insulin เพิ่มการขนส่ง glucose เข้าสู่ adipocyte ผ่าน GLUT4 โดยกลไกใด","o":["เพิ่มจำนวน GLUT4 บนเยื่อหุ้ม ทำให้ Vmax เพิ่ม","เพิ่มจำนวน GLUT4 บนเยื่อหุ้ม ทำให้ Km ลด","เพิ่ม affinity ของ GLUT4 ทำให้ Km ลด","เพิ่มความเร็วต่อ GLUT4 หนึ่งตัว ทำให้ Vmax เพิ่ม"],"a":0,"e":"Upregulation of GLUT4 → ↑ Vmax","s":"สไลด์ 133","t":"ana"},
{"sec":"Inhibitors","q":"จากกราฟ: เมื่อเติม inhibitor Km ไม่เปลี่ยน แต่ Vmax ลดลงตามปริมาณ inhibitor ข้อใดถูก","o":["เป็น non-competitive antagonist ที่จับคนละตำแหน่งกับ substrate","เป็น competitive antagonist ที่จับตำแหน่งเดียวกับ substrate","เป็น non-competitive antagonist ที่แก้ได้ด้วยการเพิ่ม substrate","เป็น competitive antagonist ที่จับคนละตำแหน่งกับ substrate"],"a":0,"e":"⭐ อาจารย์ใบ้ (#14) · non-competitive: Km same, Vmax ↓, irreversible by substrate","s":"สไลด์ 136, 140","t":"ana"},
{"sec":"Inhibitors","q":"ถ้า Drug A ยับยั้ง transporter OAT1 แบบ competitive ด้วย Ki = 90 µM และ Drug A ขนส่งผ่าน OAT1 ได้ Km ของ Drug A น่าจะประมาณเท่าใด","o":["~90 µM","~45 µM","~180 µM","~900 µM"],"a":0,"e":"Competitive & transportable → Ki ≈ Km","s":"สไลด์ 142","t":"app"},
{"sec":"GLUT","q":"GLUT ชนิดใดพบที่ neurons, placenta และ testes มี low Km และ high capacity","o":["GLUT3","GLUT1","GLUT2","GLUT4"],"a":0,"e":"⭐ อาจารย์ใบ้ (#15) · Neuron ต้องได้ glucose แม้ในเลือดต่ำ → GLUT3 Km ต่ำ · GLUT2 = ตับ/ตับอ่อน · GLUT4 = รอ insulin","s":"สไลด์ 143","t":"rec"},
{"sec":"GLUT","q":"GLUT ชนิดใดทำหน้าที่เป็น glucose sensor ใน β cells ของ pancreas","o":["GLUT2","GLUT1","GLUT3","GLUT4"],"a":0,"e":"GLUT2 high Km high capacity – β cells, intestine","s":"สไลด์ 143","t":"rec"}
];
