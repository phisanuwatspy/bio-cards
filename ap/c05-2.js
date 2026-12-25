window.CH={id:"c05",no:"05",accent:"#C2364B",
title:"Resting Membrane Potential",
sub:"Membrane potential · Nernst equation · GHK · กลไกการเกิด RMP · Donnan equilibrium · electrogenic pump · hyper/depolarization",
lessons:[
{t:"Membrane potential คืออะไร",s:"สไลด์ 211–214",
pts:["<b>Membrane potential (Eₘ)</b> = ความต่างศักย์ไฟฟ้าระหว่าง 2 ข้างของ membrane (ภายใน cell <b>เทียบกับ</b> ภายนอก)",
"<b>Resting membrane potential (RMP)</b> = ศักย์ของ cell membrane ขณะพัก (ไม่ถูกกระตุ้น) · ปกติ <b>ติดลบเสมอ</b> (ใน cell เป็นลบ) เช่น −70 mV ใน neuron",
"วัดด้วย microelectrode ใน cell เทียบกับนอก cell ต่อ voltmeter",
"เกิดเพราะ membrane เป็น selective permeability → มี concentration gradient + electrical gradient = electrochemical gradient",
"กลไก 4 อย่าง: (1) concentration ต่างกันของ permeant ion 1 ชนิด (2) มากกว่า 1 ชนิด (3) <b>Donnan equilibrium</b> (4) <b>Electrogenic pump</b>"],
an:{t:"เปรียบเทียบ",b:"cell เหมือน <b>แบตเตอรี่</b>: ข้างในขั้วลบ ข้างนอกขั้วบวก พร้อมปล่อยไฟเมื่อถูกกระตุ้น"},
q:[{q:"RMP ของ neuron ปกติมีค่าประมาณเท่าใด",o:["−70 mV","+70 mV","0 mV","+30 mV"],a:0,e:"RMP ติดลบเสมอ ประมาณ −70 mV"}]},
{t:"Nernst equation",s:"สไลด์ 216–219",
pts:["ถ้า membrane ให้ ion ผ่านได้ชนิดเดียว: X⁺ แพร่ตาม concentration gradient → อีกฝั่งเป็นบวกมากขึ้น → เกิด electrical gradient ต้านการไหล",
"ที่ <b>equilibrium</b>: concentration gradient = electrical gradient → <b>net flux = 0</b> · ศักย์ ณ จุดนั้นเรียก <b>equilibrium potential</b> หรือ <b>Nernst potential</b> ของ ion นั้น",
"<b>Eₓ = −(RT/zF) · ln([X]ᵢₙ/[X]ₒᵤₜ)</b> · R = 8.314 · T = เคลวิน (273.16 + °C) · F = 9.648 × 10⁴ C/mol · z = valency (มีเครื่องหมาย)",
"ที่ 37 °C: <b>Eₓ = −(61.5/z) · log([X]ᵢₙ/[X]ₒᵤₜ)</b> (mV)",
"ตัวอย่าง K⁺ in 150 / out 3 mM → −61.5 log 50 = <b>−104.5 mV</b> · Na⁺ in 15 / out 150 → <b>+61.5 mV</b> · Cl⁻ (z = −1) in 20 / out 40 → <b>−18.5 mV</b>"],
an:{t:"จำง่าย ๆ",b:"เช็กเครื่องหมายเร็ว ๆ: ion บวกที่ <b>ข้างในเยอะ</b> → E ติดลบ (K⁺) · ion บวกที่ <b>ข้างนอกเยอะ</b> → E บวก (Na⁺) · ion ลบกลับด้าน"},
star:["#27 ให้สมการ Nernst มา ให้คำนวณ E (ระวังเครื่องหมาย + / −)"],
q:[{q:"[K⁺]ᵢₙ = 140 mM, [K⁺]ₒᵤₜ = 14 mM ที่ 37 °C E_K เท่ากับเท่าใด",o:["−61.5 mV","+61.5 mV","−123 mV","−6.15 mV"],a:0,e:"−61.5 × log(10) = −61.5 mV"},
{q:"ion ชนิดใดมี equilibrium potential เป็นบวกใน cell ทั่วไป",o:["Na⁺","K⁺","Cl⁻ (ที่ in 20/out 40)","ไม่มี"],a:0,e:"Na⁺ นอก cell มากกว่า → E_Na บวก"}]},
{t:"หลาย ion: GHK & ทิศการเคลื่อนที่",s:"สไลด์ 220–222",
fig:`<svg viewBox="0 0 640 200" role="img" aria-label="Equilibrium potentials"><line x1="80" y1="10" x2="80" y2="190" stroke="#6B5E52"/><g font-size="13"><line x1="80" y1="30" x2="600" y2="30" stroke="#C2364B" stroke-dasharray="6 5"/><text x="20" y="34">+61.5</text><text x="610" y="34" fill="#C2364B" text-anchor="end">E_Na</text><line x1="80" y1="70" x2="600" y2="70" stroke="#999" stroke-dasharray="2 4"/><text x="20" y="74">0</text><line x1="80" y1="92" x2="600" y2="92" stroke="#16735F" stroke-dasharray="6 5"/><text x="20" y="96">−18.5</text><text x="610" y="96" fill="#16735F" text-anchor="end">E_Cl</text><line x1="80" y1="155" x2="600" y2="155" stroke="#2A2118" stroke-width="3"/><text x="20" y="159">−84.6</text><text x="610" y="150" text-anchor="end" font-weight="600">Eₘ</text><line x1="80" y1="178" x2="600" y2="178" stroke="#2F6DB0" stroke-dasharray="6 5"/><text x="14" y="182">−104.5</text><text x="610" y="192" fill="#2F6DB0" text-anchor="end">E_K</text></g></svg>`,
pts:["ถ้า membrane ให้หลาย ion ผ่าน (K⁺, Na⁺, Cl⁻) ใช้ <b>Goldman-Hodgkin-Katz (GHK)</b>: Eₘ = −(RT/F) ln[(P_K[K⁺]ᵢ + P_Na[Na⁺]ᵢ + P_Cl[Cl⁻]ₒ)/(P_K[K⁺]ₒ + P_Na[Na⁺]ₒ + P_Cl[Cl⁻]ᵢ)]",
"Eₘ จะใกล้ E ของ ion ที่มี <b>permeability สูงสุด</b>",
"ion จะเคลื่อนที่เพื่อให้ Eₘ เข้าใกล้ E ของตัวเอง · เมื่อ Eₘ = E ของ ion นั้น ion จะ <b>หยุดเคลื่อนที่</b> (reversal potential)",
"ตัวอย่างตาราง (Eₘ = −84.6 mV): E_Na +61.5 → <b>Na⁺ เคลื่อนเข้า cell</b> · E_K −104.5 → <b>K⁺ เคลื่อนออกจาก cell</b> · E_Cl −18.5 (บวกกว่า Eₘ) → <b>Cl⁻ เคลื่อนออกจาก cell</b>",
"Eₘ < E_Na → negative current (+ve วิ่งเข้า) · Eₘ > E_K → positive current (+ve วิ่งออก) · Eₘ < E_Cl → negative current (−ve วิ่งออก)"],
an:{t:"เปรียบเทียบ",b:"แต่ละ ion เหมือน <b>คนดึงเชือก</b> ดึง Eₘ เข้าหาค่า E ของตัวเอง · ใครประตูเปิดกว้าง (permeability สูง) ดึงแรงสุด"},
star:["#28 ให้ตาราง concentration/permeability/E มา ถามว่า ion ใดเคลื่อนเข้า หรือออกจาก cell"],
q:[{q:"ถ้า Eₘ = −84.6 mV และ E_Na = +61.5 mV Na⁺ จะเคลื่อนอย่างไร",o:["เข้า cell","ออกจาก cell","ไม่เคลื่อนที่","เข้า-ออกเท่ากัน"],a:0,e:"Na⁺ ถูกดึงให้ Eₘ เข้าใกล้ +61.5 → เข้า cell"}]},
{t:"กลไกการเกิด RMP",s:"สไลด์ 226–231; nerve สไลด์ 28",
pts:["(1) <b>Transmembrane ionic gradient</b>: K⁺ ใน cell สูง, Na⁺/Cl⁻ นอก cell สูง, protein anion (Prot⁻) อยู่ใน cell",
"(2) ขณะพัก membrane มี <b>permeability ต่อ K⁺ สูงที่สุด</b> → K⁺ แพร่ออก ทิ้ง Prot⁻ ไว้ → ใน cell ลบ → electrical gradient ต้าน K⁺ → สมดุลที่ K⁺ influx = efflux = <b>E_K</b>",
"ถ้า RMP ขึ้นกับ permeability ของ K⁺ อย่างเดียว RMP จะ = E_K · จริง ๆ E_Na ≈ +55, E_Cl ≈ −66, E_K ≈ −75.5 mV → RMP −70 mV <b>ใกล้ E_K และ E_Cl</b> → RMP เกิดจากการกระจายของ K⁺ และ Cl⁻ · ขณะพัก permeability ต่อ Na⁺ น้อยมาก",
"(3) <b>Na⁺/K⁺ ATPase</b> ขน 3 Na⁺ ออก / 2 K⁺ เข้า → ประจุบวกออกมากกว่าเข้า 1 ตัวต่อรอบ → ใน cell ลบขึ้น",
"<b>Hyperkalemia</b> (K⁺ นอก cell ↑) → gradient ของ K⁺ ลด → RMP ลบน้อยลง = <b>depolarization</b> · <b>Hypokalemia</b> (K⁺ นอก ↓) → RMP ลบมากขึ้น = <b>hyperpolarization</b>"],
an:{t:"เปรียบเทียบ",b:"K⁺ = <b>ลูกโป่งที่รั่วออก</b>ตลอด (leak channel) ทิ้งประจุลบไว้ข้างใน · Na⁺/K⁺ pump = <b>คนเติมลม</b>ไม่ให้แฟบ"},
star:["#31 ภาวะ <b>hyperkalemia</b> ทำให้ RMP เปลี่ยนเป็นอย่างไร → <b>depolarization</b>"],
q:[{q:"ขณะพัก membrane ของ neuron มี permeability ต่อ ion ใดสูงสุด",o:["K⁺","Na⁺","Ca²⁺","Protein anion"],a:0,e:"K⁺ permeability สูงสุด → RMP ใกล้ E_K"},
{q:"ภาวะ hypokalemia ทำให้ RMP เป็นอย่างไร",o:["ลบมากขึ้น (hyperpolarization)","ลบน้อยลง (depolarization)","ไม่เปลี่ยน","กลายเป็นบวก"],a:0,e:"K⁺ out ↓ → K⁺ gradient มากขึ้น → E_K ลบมากขึ้น"}]},
{t:"Donnan equilibrium",s:"สไลด์ 223–224",
pts:["เกิดเมื่อมี <b>impermeant ion</b> (เช่น protein anion P⁻) อยู่ด้านใดด้านหนึ่งของ membrane",
"Cl⁻ เคลื่อนที่ตาม <b>concentration gradient</b> → K⁺ เคลื่อนตาม Cl⁻ ตาม <b>electrical gradient</b>",
"ที่ equilibrium: ไม่มี electrochemical gradient ของ K⁺ และ Cl⁻ · <b>electroneutrality</b> (แต่ละฝั่งประจุบวก = ลบ) · <b>[K⁺]₁[Cl⁻]₁ = [K⁺]₂[Cl⁻]₂</b>",
"ฝั่งที่มี P⁻ (ใน cell) จะมี <b>K⁺ มากกว่า</b> และ Cl⁻ น้อยกว่าอีกฝั่ง · มี particle รวมมากกว่า → <b>osmotic: น้ำเคลื่อนเข้า cell</b>"],
an:{t:"เปรียบเทียบ",b:"P⁻ = <b>คนที่ออกจากห้องไม่ได้</b> → ต้องดึง K⁺ มาจับคู่ไว้ฝั่งตัวเองมากขึ้น ห้องนั้นจึงคนแน่นกว่า (น้ำตามเข้า)"},
star:["#29 Donnan: ข้อใดถูก → เช่น <b>K⁺ ใน cell มากกว่านอก cell</b>"],
q:[{q:"ที่ Donnan equilibrium ข้อใดถูก",o:["[K⁺]₁[Cl⁻]₁ = [K⁺]₂[Cl⁻]₂","[K⁺] สองฝั่งเท่ากันเสมอ","ฝั่งที่มี P⁻ มี Cl⁻ มากกว่า","น้ำเคลื่อนออกจากฝั่งที่มี P⁻"],a:0,e:"Product rule + electroneutrality"}]},
{t:"Electrogenic pump & hyper/depolarization",s:"สไลด์ 225, 232",
pts:["<b>Na⁺/K⁺ ATPase</b> = electrogenic pump: pump <b>3 Na⁺ ออก</b> และ <b>2 K⁺ เข้า</b> → ทำให้ membrane potential <b>เป็นลบ</b> (ลบเพิ่มขึ้นทุกครั้งที่ทำงาน)",
"<b>Hyperpolarization</b> = ความต่างศักย์เพิ่มขึ้น (ลบมากขึ้น) เช่น K⁺ channel เปิด → K⁺ ออก: −70 → −90 mV",
"<b>Depolarization</b> = ความต่างศักย์ลดลง (ลบน้อยลง) เช่น Na⁺ channel เปิด → Na⁺ เข้า: −70 → −50 mV"],
an:{t:"จำง่าย ๆ",b:"<b>Hyper</b> = “ลบเกินพิกัด” · <b>De</b>polarization = “ลดขั้ว” เข้าหา 0"},
star:["#30 Electrogenic pump: ข้อใดถูก → 3 Na⁺ ออก / 2 K⁺ เข้า ทำให้ภายในเป็นลบ"],
q:[{q:"การเปิด K⁺ channel ทำให้ membrane potential เปลี่ยนแบบใด",o:["Hyperpolarization","Depolarization","Overshoot","ไม่เปลี่ยน"],a:0,e:"K⁺ ออก → ลบมากขึ้น"}]}
],
lab(host){
  const {$,$$}=AP;
  host.innerHTML=`<div class="lab-h"><h2>ลองเล่น: เครื่องคิด Nernst และ RMP</h2><p>ปรับ concentration แล้วดู E ของแต่ละ ion และลองเพิ่ม K⁺ นอก cell ดูว่า RMP เปลี่ยนอย่างไร</p></div>
  <div class="card" id="ne"><h3 style="font-size:19px;margin-bottom:10px">1 · Nernst calculator (37 °C)</h3></div>
  <div class="card" id="gk"><h3 style="font-size:19px;margin-bottom:10px">2 · K⁺ นอก cell กับ RMP (GHK)</h3></div>
  <div class="card" id="dr"><h3 style="font-size:19px;margin-bottom:10px">3 · ion เคลื่อนเข้าหรือออก (Eₘ = −84.6 mV)</h3></div>`;
  const N=$("#ne",host);
  N.insertAdjacentHTML("beforeend",`<div id="ion" style="margin-bottom:10px"></div><div class="grid2"><label class="sl">[X] ใน cell <b><span id="iv"></span> mM</b><input type="range" id="ii" min="1" max="200"></label><label class="sl">[X] นอก cell <b><span id="ov"></span> mM</b><input type="range" id="oo" min="1" max="200"></label></div><div class="say" style="margin-top:12px" aria-live="polite"><b id="eq"></b><span id="ex"></span></div>`);
  const P={K:{z:1,i:150,o:3},Na:{z:1,i:15,o:150},Cl:{z:-1,i:20,o:40},Ca:{z:2,i:0.0001,o:2}};let ion="K";
  const calc=()=>{const p=P[ion],i=+$("#ii",N).value,o=+$("#oo",N).value;$("#iv",N).textContent=i;$("#ov",N).textContent=o;const E=-61.5/p.z*Math.log10(i/o);
    $("#eq",N).textContent=`E_${ion} = ${E>0?"+":""}${E.toFixed(1)} mV`;
    $("#ex",N).innerHTML=`= −(61.5/${p.z>0?p.z:"("+p.z+")"}) × log(${i}/${o}) = −(${(61.5/p.z).toFixed(1)}) × ${Math.log10(i/o).toFixed(3)}<br><span class="muted">${E<0?"ข้างในเป็นลบเมื่อสมดุล":"ข้างในเป็นบวกเมื่อสมดุล"}</span>`;};
  AP.seg($("#ion",N),[{k:"K",l:"K⁺"},{k:"Na",l:"Na⁺"},{k:"Cl",l:"Cl⁻"}],k=>{ion=k;$("#ii",N).value=P[k].i;$("#oo",N).value=P[k].o;calc();});
  $("#ii",N).oninput=calc;$("#oo",N).oninput=calc;
  const G=$("#gk",host);
  G.insertAdjacentHTML("beforeend",`<label class="sl">[K⁺] นอก cell <b><span id="kv"></span> mM</b><input type="range" id="ko" min="1" max="12" step="0.5" value="4"></label><div class="stage" style="margin-top:12px"><svg viewBox="0 0 600 150" id="gS"></svg></div><p class="muted" id="gT" style="margin-top:8px"></p>`);
  const ghk=()=>{const ko=+$("#ko",G).value;$("#kv",G).textContent=ko;const num=1*ko+.04*145+.45*10,den=1*140+.04*15+.45*110,E=61.5*Math.log10(num/den),EK=-61.5*Math.log10(140/ko);const X=v=>40+(v+110)*520/120;
    $("#gS",G).innerHTML=`<line x1="40" y1="70" x2="560" y2="70" stroke="#D8CFC4" stroke-width="10" stroke-linecap="round"/>${[-110,-90,-70,-50,-30,-10].map(v=>`<text x="${X(v)}" y="104" font-size="12" text-anchor="middle" fill="#6B5E52">${v}</text>`).join("")}<circle cx="${X(-69)}" cy="70" r="6" fill="#999"/><text x="${X(-69)}" y="50" font-size="11" text-anchor="middle" fill="#6B5E52">ปกติ</text><circle cx="${X(E)}" cy="70" r="11" fill="#C2364B"/><text x="${X(E)}" y="132" font-size="14" text-anchor="middle" font-weight="600" fill="#C2364B">RMP ${E.toFixed(0)} mV</text><path d="M${X(EK)} 58v24" stroke="#2F6DB0" stroke-width="3"/><text x="${X(EK)}" y="40" font-size="12" text-anchor="middle" fill="#2F6DB0">E_K ${EK.toFixed(0)}</text>`;
    $("#gT",G).innerHTML=ko>5.5?"<b>Hyperkalemia</b> → RMP ลบน้อยลง = depolarization":ko<3.5?"<b>Hypokalemia</b> → RMP ลบมากขึ้น = hyperpolarization":"ระดับปกติ (3.5–5 mM)";};
  $("#ko",G).oninput=ghk;ghk();
  AP.classify($("#dr",host),[{t:"Na⁺ (E_Na = +61.5 mV)",k:"in",e:"E_Na บวกกว่า Eₘ มาก → Na⁺ เข้า"},{t:"K⁺ (E_K = −104.5 mV)",k:"out",e:"E_K ลบกว่า Eₘ → K⁺ ออก"},{t:"Cl⁻ (E_Cl = −18.5 mV)",k:"out",e:"ตามสไลด์: E_Cl บวกกว่า Eₘ → Cl⁻ เคลื่อนออกจาก cell"}],[{k:"in",l:"เข้า cell"},{k:"out",l:"ออกจาก cell"}],"ion เคลื่อนเพื่อดึง Eₘ เข้าหาค่า E ของตัวเอง");
}};
window.HLK={en:["membrane potential","resting membrane potential","RMP","equilibrium potential","Nernst","GHK","Donnan","electrogenic","hyperkalemia","hypokalemia","depolarization","hyperpolarization","permeability"],th:[]};
window.XK_BANK=[
{"sec":"Membrane potential","q":"ข้อใดถูกต้องเกี่ยวกับ resting membrane potential","o":["ภายใน cell เป็นลบเมื่อเทียบกับภายนอก cell","ภายใน cell เป็นบวกเมื่อเทียบกับภายนอก cell","ภายใน cell มีศักย์เท่ากับภายนอก cell","ภายใน cell เป็นลบเพราะ Na⁺ เข้า cell ขณะพัก"],"a":0,"e":"RMP ของทุก cell ติดลบเสมอ","s":"สไลด์ 213","t":"rec"},
{"sec":"Membrane potential","q":"ข้อใดไม่ใช่กลไกการเกิด membrane potential","o":["Exocytosis ของ vesicle","ความต่าง concentration ของ permeant ion","Donnan equilibrium","Electrogenic pump"],"a":0,"e":"4 กลไก: 1 ion, >1 ion, Donnan, electrogenic pump","s":"สไลด์ 215","t":"ana"},
{"sec":"Nernst","q":"Equilibrium (Nernst) potential คือศักย์ที่ทำให้เกิดภาวะใด","o":["แรงจาก concentration เท่ากับแรงไฟฟ้า จึงไม่มี net flux","concentration ของ ion ทั้งสองฝั่งเท่ากัน จึงไม่มี net flux","ion เข้าและออกจนประจุสองฝั่งเท่ากัน จึงไม่มีศักย์","Pump ขน ion สวนกับการรั่วพอดี จึงไม่มี net flux"],"a":0,"e":"At equilibrium: concentration grad = electrical grad → flux = 0","s":"สไลด์ 216","t":"rec"},
{"sec":"Nernst","q":"ที่ 37 °C [K⁺]ᵢₙ = 150 mM และ [K⁺]ₒᵤₜ = 3 mM ค่า E_K เท่ากับเท่าใด (log 50 = 1.7)","o":["−104.5 mV","+104.5 mV","−61.5 mV","−36.2 mV"],"a":0,"e":"⭐ อาจารย์ใบ้ (#27) · −61.5 × 1.7 = −104.5 mV","s":"สไลด์ 219, 221","t":"app"},
{"sec":"Nernst","q":"ที่ 37 °C [Na⁺]ᵢₙ = 15 mM และ [Na⁺]ₒᵤₜ = 150 mM ค่า E_Na เท่ากับเท่าใด","o":["+61.5 mV","−61.5 mV","+104.5 mV","−104.5 mV"],"a":0,"e":"−61.5 × log(0.1) = +61.5 mV","s":"สไลด์ 221","t":"app"},
{"sec":"Nernst","q":"ที่ 37 °C [Cl⁻]ᵢₙ = 20 mM และ [Cl⁻]ₒᵤₜ = 40 mM ค่า E_Cl เท่ากับเท่าใด (log 0.5 = −0.301)","o":["−18.5 mV","+18.5 mV","−37 mV","−61.5 mV"],"a":0,"e":"z = −1 → E = +61.5 × log(0.5) = −18.5 mV","s":"สไลด์ 221","t":"app"},
{"sec":"Nernst","q":"[Ca²⁺]ᵢₙ = 0.0001 mM และ [Ca²⁺]ₒᵤₜ = 1 mM ที่ 37 °C ค่า E_Ca ประมาณเท่าใด","o":["+123 mV","−123 mV","+246 mV","+61.5 mV"],"a":0,"e":"−(61.5/2) × log(10⁻⁴) = −30.75 × (−4) = +123 mV","s":"สไลด์ 219","t":"app"},
{"sec":"Nernst","q":"ในสมการ Nernst ค่า z หมายถึงอะไร","o":["Valency ของ ion","concentration ของ ion","Permeability ของ ion","Faraday constant"],"a":0,"e":"Zₓ = valency of X (รวมเครื่องหมาย + หรือ −)","s":"สไลด์ 218","t":"rec"},
{"sec":"Nernst","q":"ถ้า [K⁺]ₒᵤₜ เพิ่มขึ้น 10 เท่า ค่า E_K จะเปลี่ยนไปอย่างไร (37 °C)","o":["ลบน้อยลง 61.5 mV","ลบมากขึ้น 61.5 mV","ลบน้อยลง 18.5 mV","ลบมากขึ้น 6.15 mV"],"a":0,"e":"log ratio ลดลง 1 → E_K เพิ่มขึ้น 61.5 mV","s":"สไลด์ 219","t":"ana"},
{"sec":"Multiple ions","q":"จากตาราง Eₘ = −84.6 mV, E_Na = +61.5, E_K = −104.5, E_Cl = −18.5 mV ion ใดเคลื่อนที่เข้า cell","o":["Na⁺","K⁺","Cl⁻","Na⁺ และ Cl⁻"],"a":0,"e":"⭐ อาจารย์ใบ้ (#28) · E_Na บวกกว่า Eₘ → Na⁺ เข้า; K⁺ และ Cl⁻ ออก","s":"สไลด์ 221","t":"app"},
{"sec":"Multiple ions","q":"จากตารางเดียวกัน (Eₘ = −84.6 mV) K⁺ จะเคลื่อนที่อย่างไร","o":["ออกจาก cell เพราะ Eₘ บวกกว่า E_K","เข้า cell เพราะ Eₘ บวกกว่า E_K","ออกจาก cell เพราะ Eₘ ลบกว่า E_K","เข้า cell เพราะ Eₘ ลบกว่า E_K"],"a":0,"e":"Eₘ > E_K → positive current (+ve วิ่งออก)","s":"สไลด์ 221–222","t":"app"},
{"sec":"Multiple ions","q":"Reversal potential คืออะไร","o":["Eₘ ที่ทำให้ ion นั้นหยุดหรือกลับทิศ ซึ่งเท่ากับ E ของ ion","Eₘ ที่ผลรวมกระแสของทุก ion เป็นศูนย์ขณะพัก","Eₘ ที่ voltage-gated channel ของ ion นั้นเปิด","Eₘ สูงสุดที่ทำได้ขณะเกิด action potential"],"a":0,"e":"Reversal potential = E ของ ion นั้น","s":"สไลด์ 222","t":"rec"},
{"sec":"Multiple ions","q":"สมการใดใช้คำนวณ Eₘ เมื่อ membrane ให้หลาย ion ผ่าน","o":["Goldman-Hodgkin-Katz","Nernst","Fick’s first law","Van’t Hoff"],"a":0,"e":"GHK ใช้ permeability ของแต่ละ ion","s":"สไลด์ 220, 230","t":"rec"},
{"sec":"Multiple ions","q":"Eₘ จะมีค่าใกล้ equilibrium potential ของ ion ใด","o":["ion ที่ membrane มี permeability สูงที่สุด","ion ที่มี concentration gradient สูงที่สุด","ion ที่มี concentration ใน cell สูงที่สุด","ion ที่ Na⁺/K⁺ pump ขนส่งมากที่สุด"],"a":0,"e":"ตาม GHK น้ำหนักตาม permeability","s":"สไลด์ 220–221","t":"ana"},
{"sec":"RMP","q":"เหตุใด RMP ของ neuron จึงใกล้เคียง E_K","o":["ขณะพัก membrane มี permeability ต่อ K⁺ สูงที่สุด","ขณะพัก Na⁺/K⁺ pump ขน K⁺ เข้า cell มากที่สุด","ขณะพัก concentration ของ K⁺ สองฝั่งเท่ากัน","ขณะพัก membrane มี permeability ต่อ Na⁺ สูงที่สุด"],"a":0,"e":"K⁺ แพร่ออกได้มากที่สุดขณะพัก","s":"สไลด์ 226–227","t":"ana"},
{"sec":"RMP","q":"เมื่อ K⁺ แพร่ออกจาก cell ขณะพัก จะเกิดอะไรขึ้น","o":["เกิด electrical gradient ด้านในเป็นลบ ต้านการไหลออกของ K⁺","เกิด electrical gradient ด้านในเป็นบวก ต้านการไหลออกของ K⁺","เกิด electrical gradient ด้านในเป็นลบ เร่งการไหลออกของ K⁺","เกิด concentration gradient ใหม่ ดึง K⁺ กลับจนสองฝั่งเท่ากัน"],"a":0,"e":"K⁺ ออก ทิ้ง Prot⁻ ไว้ → electrical gradient ต้าน K⁺","s":"สไลด์ 227","t":"rec"},
{"sec":"RMP","q":"E_Na = +55, E_Cl = −66, E_K = −75.5 และ RMP = −70 mV ข้อสรุปใดถูก","o":["RMP เกิดจาก K⁺ และ Cl⁻ และขณะพัก permeability ต่อ Na⁺ น้อยมาก","RMP เกิดจาก K⁺ และ Na⁺ และขณะพัก permeability ต่อ Cl⁻ น้อยมาก","RMP เกิดจาก Na⁺ และ Cl⁻ และขณะพัก permeability ต่อ K⁺ น้อยมาก","RMP เกิดจาก K⁺ และ Cl⁻ และขณะพัก permeability ต่อ Na⁺ สูงมาก"],"a":0,"e":"RMP −70 อยู่ใกล้ E_Cl (−66) และ E_K (−75.5) แต่ห่าง E_Na (+55) มาก → ขณะพัก Na⁺ แทบไม่ผ่าน","s":"สไลด์ 229","t":"ana"},
{"sec":"RMP","q":"ผู้ป่วยภาวะ hyperkalemia (K⁺ นอก cell สูง) RMP จะเปลี่ยนไปอย่างไร","o":["Depolarization (ลบน้อยลง)","Hyperpolarization (ลบมากขึ้น)","Repolarization (กลับสู่ค่าเดิม)","ไม่เปลี่ยน (gradient เท่าเดิม)"],"a":0,"e":"⭐ อาจารย์ใบ้ (#31) · K⁺ นอกสูง → gradient น้อยลง K⁺ ออกน้อย → ข้างในลบน้อยลง → หัวใจเสี่ยงเต้นผิดจังหวะ","s":"สไลด์ 230, 232","t":"app"},
{"sec":"RMP","q":"ภาวะ hypokalemia ทำให้ RMP เปลี่ยนอย่างไร","o":["ลบมากขึ้น (hyperpolarization)","ลบน้อยลง (depolarization)","ลบน้อยลง (hyperpolarization)","ลบมากขึ้น (depolarization)"],"a":0,"e":"K⁺ นอกต่ำ → gradient มากขึ้น K⁺ ออกมาก → ลบมากขึ้น → กระตุ้นยาก กล้ามเนื้ออ่อนแรง","s":"สไลด์ 230","t":"app"},
{"sec":"Donnan","q":"Donnan equilibrium เกิดขึ้นเมื่อใด","o":["มี impermeant ion อยู่ด้านใดด้านหนึ่งของ membrane","มี permeant ion เพียงชนิดเดียวใน 2 ด้านของ membrane","มี pump ขนส่ง ion ไปด้านใดด้านหนึ่งของ membrane","มี permeant ion เท่ากันทั้งสองด้านของ membrane"],"a":0,"e":"Equilibrium ในภาวะที่มี impermeant ion ด้านหนึ่ง","s":"สไลด์ 223","t":"rec"},
{"sec":"Donnan","q":"ข้อใดถูกต้องเกี่ยวกับ Donnan equilibrium","o":["K⁺ ใน cell มากกว่านอก cell","Cl⁻ ใน cell มากกว่านอก cell","K⁺ ใน cell เท่ากับนอก cell","น้ำเคลื่อนออกจาก cell"],"a":0,"e":"⭐ อาจารย์ใบ้ (#29) · [K]₁[Cl]₁ = [K]₂[Cl]₂ · น้ำเคลื่อนเข้า cell","s":"สไลด์ 223–224","t":"ana"},
{"sec":"Donnan","q":"ใน Donnan equilibrium K⁺ เคลื่อนที่ตาม Cl⁻ ด้วยแรงใด","o":["Electrical gradient","Concentration gradient ของ K⁺","Osmotic gradient","Primary active transport"],"a":0,"e":"Cl⁻ ตาม conc. grad · K⁺ ตาม Cl⁻ ด้วย electrical grad","s":"สไลด์ 223","t":"rec"},
{"sec":"Donnan","q":"ฝั่งหนึ่งมี K⁺ = 12, Cl⁻ = 3 อีกฝั่งมี K⁺ = 6 ที่ Donnan equilibrium Cl⁻ ฝั่งที่สองเท่ากับเท่าใด","o":["6","1.5","9","24"],"a":0,"e":"Donnan: K × Cl สองฝั่งเท่ากัน → 12 × 3 = 36 = 6 × Cl⁻ → Cl⁻ = 6","s":"สไลด์ 224","t":"app"},
{"sec":"Electrogenic pump","q":"ข้อใดถูกต้องเกี่ยวกับ electrogenic pump","o":["Pump 3 Na⁺ ออก 2 K⁺ เข้า ทำให้ภายในเป็นลบ","Pump 2 Na⁺ ออก 3 K⁺ เข้า ทำให้ภายในเป็นลบ","Pump 3 Na⁺ เข้า 2 K⁺ ออก ทำให้ภายในเป็นบวก","Pump 3 Na⁺ ออก 2 K⁺ เข้า ทำให้ภายในเป็นบวก"],"a":0,"e":"⭐ อาจารย์ใบ้ (#30) · ออก + 3 เข้า + 2 → เสียประจุบวกสุทธิ 1 → ข้างในเป็นลบ","s":"สไลด์ 225","t":"rec"},
{"sec":"Electrogenic pump","q":"ถ้ายับยั้ง Na⁺/K⁺ ATPase เป็นเวลานาน จะเกิดผลใดต่อ RMP","o":["ค่อย ๆ depolarize เพราะ gradient ของ Na⁺ และ K⁺ ลดลง","ค่อย ๆ hyperpolarize เพราะ K⁺ สะสมใน cell เพิ่มขึ้น","คงเดิม เพราะ RMP เกิดจากการแพร่ของ K⁺ อย่างเดียว","ค่อย ๆ hyperpolarize เพราะ Na⁺ ไม่ถูกปั๊มออก"],"a":0,"e":"Pump รักษา gradient และทำให้ภายในลบ","s":"สไลด์ 225, 231","t":"ana"},
{"sec":"Hyper/Depolarization","q":"Hyperpolarization หมายถึงข้อใด","o":["ศักย์ภายในลบมากขึ้น เช่น −70 → −90 mV","ศักย์ภายในลบน้อยลง เช่น −70 → −50 mV","ศักย์ภายในกลับทิศ เช่น −70 → +30 mV","ศักย์กลับสู่ RMP เช่น +30 → −70 mV"],"a":0,"e":"Hyperpolarization เช่น K⁺ channel เปิด K⁺ ออก","s":"สไลด์ 232","t":"rec"},
{"sec":"Hyper/Depolarization","q":"การเปิด Na⁺ channel ทำให้เกิดผลใด","o":["Na⁺ เข้า cell → depolarization","Na⁺ เข้า cell → hyperpolarization","Na⁺ ออกจาก cell → hyperpolarization","Na⁺ ออกจาก cell → depolarization"],"a":0,"e":"Na⁺ นอกมากกว่าใน และข้างในเป็นลบ → ไหลเข้า → ลบน้อยลง = depolarization · K⁺ ออก = hyperpolarization","s":"สไลด์ 232","t":"rec"},
{"sec":"Hyper/Depolarization","q":"สาร X เปิด Cl⁻ channel ใน cell ที่ E_Cl ลบกว่า RMP ผลที่คาดว่าจะเกิดคือ","o":["Hyperpolarization","Depolarization","Repolarization","Overshoot"],"a":0,"e":"Eₘ ถูกดึงเข้าหา E_Cl ที่ลบกว่า → ลบมากขึ้น","s":"สไลด์ 222","t":"ana"},
{"sec":"Nernst","q":"ค่า 61.5 ในสมการ Nernst แบบ log ได้มาจาก temperature ใด","o":["37 °C","25 °C","20 °C","0 °C"],"a":0,"e":"At 37 °C, 2.303RT/F ≈ 61.5 mV","s":"สไลด์ 219","t":"rec"},
{"sec":"RMP","q":"Na⁺/K⁺ ATPase ทำงานอย่างไรต่อประจุใน cell ต่อ 1 รอบ","o":["ประจุบวกใน cell ลดลงสุทธิ 1","ประจุบวกใน cell เพิ่มขึ้นสุทธิ 1","ประจุบวกใน cell ลดลงสุทธิ 3","ประจุบวกใน cell ลดลงสุทธิ 5"],"a":0,"e":"3 Na⁺ ออก 2 K⁺ เข้า → +1 ออกสุทธิ","s":"สไลด์ 231","t":"ana"}
];
