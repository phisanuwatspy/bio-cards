window.CH={id:"c06",no:"06",accent:"#B25A12",
title:"Physiology of Nerve Cells · Action Potential",
sub:"Neuron & glia · excitability · all-or-none · threshold · refractory period · กลไก Na⁺/K⁺ channel · การนำ nerve impulse · compound action potential · fiber types",
lessons:[
{t:"Nervous tissue & neuron",s:"สไลด์ 3–6",
pts:["<b>Neuron</b>: dendrite · soma (cell body) · axon · ส่วนเริ่มต้นของ axon = <b>axon hillock</b> (initial segment จุดเกิด AP แรก)",
"<b>Myelin sheath</b> = ชั้น lipid หุ้ม axon สร้างโดย <b>Schwann cell</b> (PNS) / oligodendroglia (CNS) · หุ้มเป็นปล้อง รอยต่อ = <b>node of Ranvier</b>",
"nerve impulse เกิดที่ cell membrane ประสาท และเดินทางจาก <b>dendrite → axon</b> เสมอ",
"<b>Glia cells</b>: astrocyte (blood brain barrier) · microglia (phagocytic) · oligodendroglia (myelin ใน CNS) · ependymal cells (secrete CSF)",
"คุณสมบัติของ neuron: <b>Excitability</b> (ไวต่อการกระตุ้น) · <b>Conductivity</b> (ส่งกระแสไปตามความยาว) · <b>Accommodation</b> (ปรับตัวจนไวต่อการกระตุ้นลดลง)"],
an:{t:"เปรียบเทียบ",b:"Neuron = <b>สายไฟ</b>: dendrite = ปลั๊กรับไฟ · soma = กล่องควบคุม · axon = สายยาว · myelin = ฉนวนหุ้มสาย"},
q:[{q:"Glia ชนิดใดสร้าง myelin ใน CNS",o:["Oligodendroglia","Astrocyte","Microglia","Ependymal cell"],a:0,e:"CNS = oligodendroglia · PNS = Schwann cell"}]},
{t:"Action potential & stimuli",s:"สไลด์ 10–24",
pts:["<b>Action potential (AP)</b> = การเปลี่ยนแปลงศักย์ไฟฟ้าของเยื่อหุ้มเมื่อถูกกระตุ้น · ลักษณะ: <b>all-or-none</b>, มี <b>threshold potential</b>, มี <b>overshoot</b> (ต่างจาก local response)",
"RMP −70 mV → <b>threshold ≈ −55 mV</b> → peak (overshoot) บวก → repolarization → hyperpolarization",
"<b>Latent period</b> = เวลาตั้งแต่กระตุ้นจนเห็น AP · <b>Conduction velocity = ระยะทางระหว่างขั้วกระตุ้นถึงขั้วบันทึก ÷ latent period</b>",
"Single nerve (1 cell) เป็นไปตาม <b>all-or-none law</b>: threshold stimuli → เกิด AP · subthreshold → เกิดแค่ <b>local response</b> · suprathreshold → AP <b>ขนาดไม่เพิ่ม</b>",
"Compound nerve (มัด) <b>ไม่เป็นไปตาม all-or-none</b> เพราะแต่ละเส้นมี threshold ต่างกัน: threshold → submaximal → maximal (AP ใหญ่สุด) → supramaximal (ไม่ใหญ่ขึ้นอีก)",
"<b>Rheobase</b> = ความแรงต่ำสุดที่ทำให้เกิด AP (ใช้เวลานานพอ) · <b>Chronaxie</b> = ระยะเวลาสั้นสุดที่ใช้กระตุ้นด้วยความแรง <b>2 เท่าของ rheobase</b> แล้วเกิด AP · กระตุ้นสั้น → ต้องแรงมาก",
"<b>Accommodation</b>: ตัวกระตุ้นมาตรฐานคือ square wave · ถ้าค่อย ๆ เพิ่ม (sinusoidal wave) จะไม่เกิด AP เพราะ Na⁺ channel inactivation",
"การบันทึกนอก cell ด้วย 2 ขั้ว ได้ <b>biphasic action potential</b>"],
an:{t:"เปรียบเทียบ",b:"All-or-none = <b>กดชักโครก</b>: กดเบาไม่ไหล กดถึงจุดก็ไหลเต็มที่ กดแรงกว่านั้นก็ไหลเท่าเดิม"},
q:[{q:"การกระตุ้น neuron 1 cell ด้วย suprathreshold stimuli จะได้ AP อย่างไร",o:["ขนาดเท่ากับเมื่อใช้ threshold stimuli","ขนาดใหญ่ขึ้นตามความแรง","ไม่เกิด AP","เกิดแค่ local response"],a:0,e:"All-or-none: ไม่ทำให้ขนาด AP เพิ่ม"},
{q:"Chronaxie คืออะไร",o:["เวลาสั้นที่สุดที่ใช้กระตุ้นด้วยความแรง 2 เท่าของ rheobase แล้วเกิด AP","ความแรงต่ำสุดที่ทำให้เกิด AP","ช่วงที่กระตุ้นอย่างไรก็ไม่เกิด AP","เวลาตั้งแต่กระตุ้นจนเห็น AP"],a:0,e:"Rheobase = ความแรง · chronaxie = เวลา"}]},
{t:"กลไกการเกิด AP: Na⁺ & K⁺ channels",s:"สไลด์ 28–38",
fig:`<svg viewBox="0 0 640 220" role="img" aria-label="action potential phases"><line x1="40" y1="160" x2="620" y2="160" stroke="#D8CFC4"/><text x="8" y="164" font-size="12">−70</text><line x1="40" y1="130" x2="620" y2="130" stroke="#D8CFC4" stroke-dasharray="4 4"/><text x="8" y="134" font-size="12">−55</text><line x1="40" y1="70" x2="620" y2="70" stroke="#D8CFC4" stroke-dasharray="2 4"/><text x="20" y="74" font-size="12">0</text><path d="M40 160H150Q170 160 175 130Q185 40 200 30Q215 40 235 150Q245 185 270 178Q330 168 620 160" fill="none" stroke="#B25A12" stroke-width="4"/><g font-size="13"><text x="120" y="80">depolarization</text><text x="230" y="70">repolarization</text><text x="280" y="200">hyperpolarization</text><text x="320" y="125" fill="#6B5E52">threshold</text></g></svg>`,
pts:["ขณะพัก (ระยะ 1): voltage-gated Na⁺ และ K⁺ channel <b>ปิด</b> · Na⁺ channel มี 2 gate: <b>activation (m) gate</b> ปิด, <b>inactivation (h) gate</b> เปิด",
"Threshold (ระยะ 2): ตัวกระตุ้นทำให้ Na⁺ channel บางส่วนเปิด → ถ้า Na⁺ เข้ามากพอถึง threshold → Na⁺ gate เปิดมากขึ้น (positive feedback) → เกิด AP",
"Depolarization (ระยะ 3): <b>voltage-gated Na⁺ channel = fast channel</b> activation gate เปิด → Na⁺ วิ่งเข้าอย่างรวดเร็ว → ใน cell เป็นบวก = <b>overshoot</b>",
"Repolarization (ระยะ 4): <b>inactivation gate ของ Na⁺ channel ปิด</b> · <b>voltage-gated K⁺ channel = slow channel</b> เปิด → K⁺ ออก → ภายในลบขึ้น",
"Undershoot / hyperpolarization (ระยะ 5): K⁺ channel ปิดช้า → K⁺ ยังออกต่อ → ต่ำกว่า RMP → จากนั้น Na⁺/K⁺ pump ช่วยคืนสู่สภาวะปกติ",
"Equilibrium potential ของ K⁺ (E_K) ประมาณ −80 ถึง −90 mV · RMP −70 ถึง −80 mV ใกล้ E_K"],
an:{t:"จำง่าย ๆ",b:"<b>Na⁺ = นักวิ่งเร็ว เข้าก่อน</b> (ขึ้น) · <b>K⁺ = เต่า ออกทีหลังและออกเกิน</b> (ลง + ลงเกิน)"},
q:[{q:"ช่วง repolarization เกิดจากอะไร",o:["Na⁺ inactivation gate ปิด และ K⁺ channel เปิดให้ K⁺ ออก","Na⁺ activation gate เปิด","K⁺ เข้า cell","Ca²⁺ ออกจาก cell"],a:0,e:"Na⁺ หยุดเข้า + K⁺ ออก"}]},
{t:"Refractory period",s:"สไลด์ 25–27, 33",
pts:["<b>Refractory period</b> = ช่วงที่กระตุ้นแล้วไม่สามารถทำให้เกิด AP ได้ตามปกติ (อยู่หลังการกระตุ้นครั้งแรก)",
"<b>Absolute refractory period</b>: กระตุ้นแรงแค่ไหนก็ <b>ไม่เกิด AP</b> เลย",
"<b>Relative refractory period</b>: เกิด AP ได้ถ้าใช้ <b>suprathreshold stimuli</b> และ AP ที่ได้มี <b>ขนาดเล็กกว่าปกติ</b>",
"กลไก: <b>Na⁺ channel inactivation</b> (inactivation gate ปิดและยังไม่พร้อมเปิดใหม่) · Na⁺ channel inactivation ยังเป็นกลไกของ accommodation",
"Excitability หลัง AP: local response → period of latent addition → refractory → supernormal → subnormal period"],
an:{t:"เปรียบเทียบ",b:"เหมือน <b>แฟลชกล้อง</b>: ยิงแล้วต้องรอชาร์จ · ช่วงแรกกดไม่ติดเลย (absolute) · ช่วงหลังกดแรง ๆ ติดแต่แสงอ่อน (relative)"},
q:[{q:"ในช่วง relative refractory period ข้อใดถูก",o:["ต้องใช้ suprathreshold stimuli และ AP มีขนาดเล็กลง","ไม่สามารถเกิด AP ได้เลย","ใช้ subthreshold ก็เกิด AP","AP มีขนาดใหญ่กว่าปกติ"],a:0,e:"Relative: suprathreshold + AP เล็กกว่าปกติ"}]},
{t:"Propagation & conduction velocity",s:"สไลด์ 39–46",
pts:["<b>Local current / eddy current</b> (electrotonic conduction) = การแพร่ของความต่างศักย์ไปยังบริเวณข้างเคียง → ถ้าถึง threshold บริเวณนั้นเกิด AP ขึ้นต่อ",
"ตำแหน่งที่เพิ่งเกิด AP จะอยู่ใน <b>refractory period</b> → AP จึงเคลื่อน <b>ทิศเดียว</b> (ออกจาก axon hillock)",
"Local response จะลดลงตามระยะทาง · แต่ AP มีขนาดคงที่ตลอดทาง (เวลาที่ใช้มากขึ้นตามระยะ)",
"ปัจจัยกำหนดความเร็ว: <b>membrane capacitance</b> (ความสามารถเก็บประจุ) ↓ → เร็วขึ้น · <b>membrane resistance</b> ↑ → เร็วขึ้น · <b>longitudinal resistance</b> ↓ (axon ใหญ่) → เร็วขึ้น",
"<b>Myelinated fiber</b>: myelin ลด capacitance เพิ่ม membrane resistance → <b>saltatory conduction</b> กระโดดตาม node of Ranvier ซึ่งมี <b>voltage-gated Na⁺ channel หนาแน่น</b> → เร็วกว่า unmyelinated มาก"],
an:{t:"เปรียบเทียบ",b:"Saltatory = <b>รถไฟด่วนจอดเฉพาะสถานี (node)</b> · unmyelinated = รถเมล์จอดทุกป้าย"},
q:[{q:"ปัจจัยใดทำให้การนำ nerve impulse เร็วขึ้น",o:["มี myelin และ axon ขนาดใหญ่","Membrane capacitance สูง","Membrane resistance ต่ำ","Longitudinal resistance สูง"],a:0,e:"Myelin ↓C ↑Rm · ขนาดใหญ่ ↓longitudinal resistance"}]},
{t:"Compound AP & fiber types",s:"สไลด์ 47–51",
pts:["<b>Compound action potential</b>: เส้นใยแต่ละเส้นในมัดนำกระแสด้วยความเร็วไม่เท่ากัน → ถึงขั้วบันทึกไม่พร้อมกัน → เห็นหลาย peak (α, β, γ, δ)",
"<b>Aα</b>: proprioception, somatic motor · 12–20 µm · <b>70–120 m/s</b> (เร็วสุด)",
"<b>Aβ</b>: touch, pressure, motor · 5–12 µm · 30–70 m/s · <b>Aγ</b>: motor to muscle spindles · 3–6 µm · 15–30 m/s",
"<b>Aδ</b>: pain, cold, touch · 2–5 µm · 12–30 m/s · <b>B</b>: preganglionic autonomic · <3 µm · 3–15 m/s",
"<b>C (unmyelinated)</b>: dorsal root – pain, temperature, some mechanoreceptor, reflex · 0.4–1.2 µm · <b>0.5–2 m/s</b> (ช้าสุด) · sympathetic postganglionic 0.7–2.3 m/s",
"ระบบตัวเลข (sensory): Ia muscle spindle (annulo-spiral) & Ib golgi tendon organ = Aα · II = Aβ · III = Aδ · IV = C"],
an:{t:"จำง่าย ๆ",b:"เรียงจากใหญ่-เร็ว → เล็ก-ช้า: <b>α β γ δ B C</b> · fast pain เร็ว = Aδ · slow pain ช้า = C"},
q:[{q:"เส้นใยประสาทชนิดใดนำกระแสได้ช้าที่สุด",o:["C fiber","Aα fiber","Aβ fiber","Aδ fiber"],a:0,e:"C = unmyelinated 0.5–2 m/s"}]},
{t:"Axonal transport, degeneration & regeneration",s:"สไลด์ 51–53",
pts:["<b>Axonal transport</b> ผ่าน microtubule: <b>orthograde</b> (cell body → axon) ใช้ <b>kinesin</b> · <b>retrograde</b> (axon → cell body) ใช้ <b>dynein</b>",
"<b>Nerve degeneration</b> (neuron ไม่แบ่งตัว): degeneration of synaptic terminal · <b>Wallerian degeneration</b> (axon ส่วนปลายต่อรอยตัดเสื่อม) · myelin degradation · scavenging of debris (microglia ใน CNS, macrophage ใน PNS) · <b>chromatolysis</b> (Nissl/rER ใน cell body กระจาย) · retrograde และ anterograde transneuronal degeneration",
"<b>Nerve regeneration</b> เกิดใน <b>peripheral nervous system</b> · ถ้า <b>cell body ไม่ถูกทำลาย</b> จะงอก axon ใหม่ได้ และไป synapse กับอวัยวะปลายทาง (skeletal muscle · smooth muscle · gland)"],
an:{t:"เปรียบเทียบ",b:"Cell body = <b>ต้นไม้</b> · axon = กิ่ง: ตัดกิ่งงอกใหม่ได้ (PNS) ถ้าลำต้นยังอยู่"},
q:[{q:"การงอกใหม่ของ axon เกิดได้ในกรณีใด",o:["เกิดใน PNS และ cell body ไม่ถูกทำลาย","เกิดใน CNS ได้ทุกกรณี","เมื่อ cell body ถูกทำลาย","เกิดเฉพาะใน dendrite"],a:0,e:"Regeneration ใน peripheral nervous system ถ้า cell body ยังอยู่"}]}
],
lab(host){
  const {$,$$}=AP;
  host.innerHTML=`<div class="lab-h"><h2>ลองเล่น: กระตุ้น nerve</h2><p>ปรับความแรงและระยะห่างของการกระตุ้นครั้งที่ 2 ดู all-or-none และ refractory period</p></div>
  <div class="card" id="sim"><div class="grid3"><label class="sl">ความแรง S1 <b><span id="s1v"></span> × threshold</b><input type="range" id="s1" min="0.3" max="2" step="0.1" value="1.2"></label><label class="sl">S2 ห่างจาก S1 <b><span id="dtv"></span> ms</b><input type="range" id="dt" min="0.5" max="8" step="0.5" value="6"></label><label class="sl">ความแรง S2 <b><span id="s2v"></span> × threshold</b><input type="range" id="s2" min="0" max="3" step="0.1" value="1.2"></label></div>
  <div class="stage" style="margin-top:12px"><svg viewBox="0 0 640 240" id="apS"></svg></div><div class="say" style="margin-top:10px" aria-live="polite"><b id="apT"></b><span id="apD"></span></div></div>
  <div class="card" id="gate"><h3 style="font-size:19px;margin-bottom:10px">5 ระยะของ channel</h3><div class="stage"><svg viewBox="0 0 640 170" id="gtS"></svg></div></div>
  <div class="card" id="race"><h3 style="font-size:19px;margin-bottom:10px">Saltatory vs continuous conduction</h3><div class="stage"><svg viewBox="0 0 640 170" id="rS"></svg></div><div class="row" style="margin-top:10px"><button type="button" class="btn pri" id="go">ปล่อยกระแส</button><span class="muted">myelinated กระโดดตาม node of Ranvier</span></div></div>`;
  const S=$("#apS",host),X=t=>40+t*580/10,Y=v=>200-(v+90)*180/140;
  const apShape=(t,peak)=>{if(t<0)return -70;if(t<.3)return -70+t/.3*15;if(t<.7)return -55+(t-.3)/.4*(peak+55);if(t<1.8)return peak-(t-.7)/1.1*(peak+82);if(t<4)return -82+(t-1.8)/2.2*12;return -70;};
  const local=(t,a)=>t<0?-70:-70+a*14*(t/.6)*Math.exp(1-t/.6);
  const draw=()=>{const s1=+$("#s1",host).value,dt=+$("#dt",host).value,s2=+$("#s2",host).value;$("#s1v",host).textContent=s1;$("#dtv",host).textContent=dt;$("#s2v",host).textContent=s2;
    const t1=1,t2=1+dt;let ap1=s1>=1,msg=[],T="",two="";
    let req=1,peak2=40;const since=dt;
    if(ap1){if(since<2){req=Infinity}else if(since<4.5){req=1+ (4.5-since)/2.5*1.2;peak2=40-(4.5-since)/2.5*45}}
    const ap2=s2>=req&&s2>0;
    let d="";for(let t=0;t<=10;t+=.05){let v=-70;
      if(ap1){v=apShape(t-t1,40)}else{v=local(t-t1,s1)}
      if(t>=t2){if(ap2){v=Math.max(v, apShape(t-t2,peak2))}else if(s2>0){v+= (local(t-t2,ap1&&since<4.5?s2*.4:Math.min(s2,.95))+70)}}
      d+=(t?"L":"M")+X(t).toFixed(1)+" "+Y(Math.max(-90,Math.min(50,v))).toFixed(1);}
    S.innerHTML=`<line x1="40" y1="${Y(-70)}" x2="620" y2="${Y(-70)}" stroke="#D8CFC4"/><line x1="40" y1="${Y(-55)}" x2="620" y2="${Y(-55)}" stroke="#D8CFC4" stroke-dasharray="5 5"/><text x="4" y="${Y(-55)+4}" font-size="11">−55</text><text x="4" y="${Y(-70)+4}" font-size="11">−70</text><line x1="40" y1="${Y(0)}" x2="620" y2="${Y(0)}" stroke="#EEE" /><text x="18" y="${Y(0)+4}" font-size="11">0</text>
    ${ap1?`<rect x="${X(t1+.3)}" y="10" width="${X(t1+2)-X(t1+.3)}" height="190" fill="#B25A12" opacity=".08"/><rect x="${X(t1+2)}" y="10" width="${X(t1+4.5)-X(t1+2)}" height="190" fill="#B25A12" opacity=".04"/><text x="${X(t1+.4)}" y="24" font-size="11" fill="#B25A12">absolute</text><text x="${X(t1+2.1)}" y="24" font-size="11" fill="#B25A12">relative</text>`:""}
    <path d="${d}" fill="none" stroke="#B25A12" stroke-width="3"/><g fill="#2A2118" font-size="12"><path d="M${X(t1)} 228v-14" stroke="#2A2118" stroke-width="2"/><text x="${X(t1)}" y="233" text-anchor="middle">S1</text>${s2>0?`<path d="M${X(t2)} 228v-14" stroke="#2A2118" stroke-width="2"/><text x="${X(t2)}" y="233" text-anchor="middle">S2</text>`:""}</g>`;
    T=ap1?"S1 ≥ threshold → เกิด AP":"S1 < threshold → แค่ local response";
    if(s2>0){if(!ap1)two=s2>=1?"S2 เกิด AP ได้ตามปกติ":"S2 ก็ยังเป็น local response";else if(since<2)two="S2 อยู่ใน <b>absolute refractory period</b> → ไม่เกิด AP ไม่ว่าแรงแค่ไหน";else if(since<4.5)two=ap2?"S2 อยู่ใน <b>relative refractory</b> → ใช้ suprathreshold เกิด AP แต่ <b>เล็กกว่าปกติ</b>":`S2 อยู่ใน <b>relative refractory</b> → ต้องแรงอย่างน้อย ~${req.toFixed(1)}× threshold`;else two=ap2?"พ้น refractory แล้ว → AP ขนาดปกติ":"S2 < threshold → ไม่เกิด AP";}
    $("#apT",host).textContent=T;$("#apD",host).innerHTML=(s1>1&&ap1?"ความแรงเกิน threshold ไม่ทำให้ AP ใหญ่ขึ้น (all-or-none) · ":"")+two;};
  ["s1","dt","s2"].forEach(id=>$("#"+id,host).oninput=draw);draw();
  // gates
  const G=$("#gtS",host);
  const ch=(x,act,block,label)=>`<g transform="translate(${x} 0)"><rect x="0" y="40" width="16" height="70" fill="#B7A08A"/><rect x="44" y="40" width="16" height="70" fill="#B7A08A"/>${act?"":`<rect x="16" y="44" width="28" height="10" fill="#B25A12"/>`}${block?`<circle cx="30" cy="102" r="10" fill="#C2364B"/>`:`<line x1="60" y1="108" x2="72" y2="124" stroke="#C2364B" stroke-width="2"/><circle cx="74" cy="130" r="9" fill="#C2364B"/>`}<text x="30" y="32" text-anchor="middle" font-size="12">${label}</text></g>`;
  const kch=(x,open)=>`<g transform="translate(${x} 0)"><rect x="0" y="40" width="16" height="70" fill="#9FB3CF"/><rect x="44" y="40" width="16" height="70" fill="#9FB3CF"/>${open?"":`<rect x="16" y="94" width="28" height="10" fill="#2F6DB0"/>`}<text x="30" y="32" text-anchor="middle" font-size="12">K⁺ ch.</text></g>`;
  const ACT=[0,1,1,1,0],BLK=[0,0,0,1,1],KO=[0,0,0,1,1],MV=["−70","−55","+40","+40 → −70","< −70"];
  AP.steps($("#gate",host),[
    {t:"1 · Resting",b:"Na⁺ และ K⁺ voltage-gated channel ปิด · Na⁺ activation gate (แถบส้ม) ปิด / inactivation gate (ลูกแดง) เปิดรออยู่"},
    {t:"2 · Threshold",b:"ตัวกระตุ้นเปิด Na⁺ channel บางส่วน → Na⁺ เข้า จนถึง threshold → gate เปิดมากขึ้น"},
    {t:"3 · Depolarization",b:"Na⁺ activation gate เปิด (fast) → Na⁺ เข้า → ภายในเป็นบวก (overshoot) · K⁺ ยังปิด"},
    {t:"4 · Repolarization",b:"Na⁺ <b>inactivation gate ปิด</b> (ลูกแดงอุดช่อง) · K⁺ channel (slow) เปิด → K⁺ ออก → ภายในลบขึ้น = absolute refractory"},
    {t:"5 · Undershoot",b:"Na⁺ ปิดทั้ง activation และ inactivation gate · K⁺ ยังเปิด (ปิดช้า) → ต่ำกว่า RMP → Na⁺/K⁺ pump คืนสู่ปกติ"}
  ],i=>{G.innerHTML=`<rect x="0" y="40" width="640" height="70" fill="#F3ECE2"/><text x="8" y="30" font-size="12" fill="#6B5E52">นอก cell</text><text x="8" y="158" font-size="12" fill="#6B5E52">ใน cell</text>${ch(170,ACT[i],BLK[i],"Na⁺ ch.")}${kch(400,KO[i])}${ACT[i]&&!BLK[i]?`<text x="200" y="${i===2?158:152}" text-anchor="middle" font-size="13" fill="#B25A12">${i===2?"Na⁺ ↓ เข้าเร็ว":"Na⁺ เข้าบางส่วน"}</text>`:""}${KO[i]?`<text x="430" y="152" text-anchor="middle" font-size="13" fill="#2F6DB0">K⁺ ↑ ออก</text>`:""}<text x="570" y="82" text-anchor="middle" font-size="18" font-weight="600" fill="${i===2?"#B25A12":"#2A2118"}">${MV[i]}</text><text x="570" y="102" text-anchor="middle" font-size="11" fill="#6B5E52">mV</text>`;});
  // race
  const R=$("#rS",host);const nodes=[80,180,280,380,480,580];
  R.innerHTML=`<text x="10" y="40" font-size="13">Myelinated</text><rect x="40" y="50" width="580" height="16" rx="8" fill="#F0E2D2"/>${nodes.slice(0,-1).map((n,i)=>`<rect x="${n+8}" y="44" width="${84}" height="28" rx="12" fill="#E9D4B8"/>`).join("")}<circle id="d1" cx="40" cy="58" r="9" fill="#B25A12"/><text x="10" y="115" font-size="13">Unmyelinated</text><rect x="40" y="125" width="580" height="16" rx="8" fill="#F0E2D2"/><circle id="d2" cx="40" cy="133" r="9" fill="#2F6DB0"/>`;
  let raf=0;$("#go",host).onclick=()=>{cancelAnimationFrame(raf);const t0=performance.now();const step=now=>{const t=(now-t0)/1000;const k=Math.min(5,Math.floor(t/0.25));$("#d1",R).setAttribute("cx",k>=5?620:nodes[k]-0);$("#d2",R).setAttribute("cx",Math.min(620,40+t*120));if(t<5)raf=requestAnimationFrame(step);};raf=requestAnimationFrame(step);};
}};
window.HLK={en:["action potential","all-or-none","threshold","local response","overshoot","latent period","conduction velocity","rheobase","chronaxie","accommodation","absolute refractory","relative refractory","saltatory conduction","node of Ranvier","compound action potential","Wallerian degeneration","chromatolysis","kinesin","dynein"],th:[]};
window.XK_BANK=[
{"sec":"Nervous tissue","q":"Glia ชนิดใดเกี่ยวข้องกับ blood brain barrier","o":["Astrocyte","Microglia","Ependymal cell","Schwann cell"],"a":0,"e":"Astrocyte: BBB · microglia: phagocytic · ependymal: CSF","s":"สไลด์ 3","t":"rec"},
{"sec":"Nervous tissue","q":"บริเวณใดของ neuron เป็นจุดที่เกิด action potential เป็นแห่งแรก","o":["Axon hillock","Dendrite","Cell body (soma)","Axon terminal"],"a":0,"e":"Axon hillock = first action potential","s":"สไลด์ 5","t":"rec"},
{"sec":"Properties","q":"ความสามารถของ neuron ในการปรับตัวให้ไวต่อการกระตุ้นลดลง เรียกว่าอะไร","o":["Accommodation","Excitability","Refractoriness","Subnormal period"],"a":0,"e":"กระตุ้นช้า ๆ ค้างไว้ → Na⁺ channel ค่อย ๆ inactivate → threshold สูงขึ้น = accommodation · Excitability คือความไวโดยรวม","s":"สไลด์ 6","t":"rec"},
{"sec":"Properties","q":"เหตุใดตัวกระตุ้นไฟฟ้าแบบค่อย ๆ เพิ่ม (sinusoidal wave) จึงไม่ทำให้เกิด AP","o":["เกิด accommodation จาก Na⁺ channel inactivation","เกิด accommodation จาก K⁺ channel inactivation","เกิด refractory period จาก Na⁺ channel ที่ยังเปิดอยู่","เกิด hyperpolarization จาก Cl⁻ channel ที่เปิด"],"a":0,"e":"ค่อย ๆ กระตุ้น → Na⁺ channel inactivation → accommodation","s":"สไลด์ 12, 33","t":"ana"},
{"sec":"AP","q":"ข้อใดเป็นลักษณะของ action potential แต่ไม่พบใน local response","o":["All-or-none และมี overshoot","Graded และมี summation","มี summation แต่ไม่มี threshold","ขนาดลดลงตามระยะทางที่นำไป"],"a":0,"e":"AP: all-or-none, threshold, overshoot","s":"สไลด์ 16, 43","t":"ana"},
{"sec":"AP","q":"Latent period หมายถึงอะไร","o":["ระยะเวลาตั้งแต่กระตุ้นจนเห็น action potential","ระยะเวลาตั้งแต่เริ่ม depolarization จนถึง overshoot","ระยะเวลาตั้งแต่เกิด AP จนกระตุ้นซ้ำได้อีกครั้ง","ระยะเวลาของตัวกระตุ้นที่สั้นที่สุดที่ทำให้เกิด AP"],"a":0,"e":"Latent = เวลาที่รอจาก stimulus จนเห็น AP เพราะสัญญาณต้องเดินทางมาถึงขั้ววัด · ช่วงที่กระตุ้นซ้ำไม่ได้ = refractory","s":"สไลด์ 17","t":"rec"},
{"sec":"AP","q":"ขั้วกระตุ้นและขั้วบันทึกห่างกัน 6 cm และ latent period = 1 ms ความเร็วในการนำ nerve impulse เท่ากับเท่าใด","o":["60 m/s","6 m/s","0.06 m/s","16.7 m/s"],"a":0,"e":"0.06 m / 0.001 s = 60 m/s","s":"สไลด์ 17","t":"app"},
{"sec":"Stimuli","q":"การกระตุ้น neuron เพียง 1 cell ด้วย subthreshold stimuli จะเกิดอะไร","o":["เกิดเพียง local response","เกิด AP ที่มีขนาดเล็กลง","เกิด AP ขนาดปกติแต่ช้าลง","ไม่เกิดการเปลี่ยนศักย์ใด ๆ"],"a":0,"e":"Subthreshold → local response","s":"สไลด์ 20","t":"rec"},
{"sec":"Stimuli","q":"เหตุใดการกระตุ้นมัด nerve (compound nerve) จึงไม่เป็นไปตาม all-or-none law","o":["nerve แต่ละเส้นในมัดมี threshold ไม่เท่ากัน","nerve แต่ละเส้นในมัดมี AP ขนาดแปรตามตัวกระตุ้น","nerve แต่ละเส้นในมัดมี refractory period ไม่เท่ากัน","nerve แต่ละเส้นในมัดเกิด local response แทน AP"],"a":0,"e":"Different thresholds → graded response","s":"สไลด์ 21","t":"ana"},
{"sec":"Stimuli","q":"ตัวกระตุ้นที่มีความแรงน้อยที่สุดที่ทำให้เกิด AP ของมัดประสาทที่มี amplitude สูงสุด คือข้อใด","o":["Maximal stimuli","Supramaximal stimuli","Threshold stimuli","Submaximal stimuli"],"a":0,"e":"Maximal = แรงน้อยที่สุดที่ให้ amplitude สูงสุด","s":"สไลด์ 23","t":"rec"},
{"sec":"Stimuli","q":"Rheobase หมายถึงอะไร","o":["ความแรงของตัวกระตุ้นที่ต่ำที่สุดที่สามารถกระตุ้นให้เกิด AP","ความแรงของตัวกระตุ้นที่ต่ำที่สุดที่ให้ amplitude สูงสุด","ระยะเวลาสั้นที่สุดที่กระตุ้นด้วยความแรง 2 เท่าแล้วเกิด AP","ระยะเวลาสั้นที่สุดที่กระตุ้นด้วยความแรงต่ำสุดแล้วเกิด AP"],"a":0,"e":"Rheobase = ความแรงต่ำสุดที่กระตุ้นได้ · Chronaxie = เวลาสั้นสุดเมื่อใช้ความแรง 2 เท่าของ rheobase","s":"สไลด์ 24","t":"rec"},
{"sec":"Stimuli","q":"จาก strength-duration curve ถ้าลดระยะเวลาการกระตุ้นให้สั้นลง ต้องเปลี่ยนความแรงอย่างไรจึงเกิด AP","o":["เพิ่มความแรง","ลดความแรง","คงความแรงเดิมไว้","ลดแล้วเพิ่มความถี่"],"a":0,"e":"Short duration → high intensity","s":"สไลด์ 24","t":"app"},
{"sec":"Mechanism","q":"ช่วง depolarization ของ nerve AP เกิดจากอะไร","o":["Voltage-gated Na⁺ channel เปิด Na⁺ เข้า cell","Voltage-gated Na⁺ channel เปิด Na⁺ ออกจาก cell","Voltage-gated K⁺ channel เปิด K⁺ เข้า cell","Voltage-gated Ca²⁺ channel เปิด Ca²⁺ เข้า cell"],"a":0,"e":"Na⁺ channel activation gate เปิด","s":"สไลด์ 30, 36","t":"rec"},
{"sec":"Mechanism","q":"Voltage-gated K⁺ channel มีลักษณะใด","o":["เปิดช้าและปิดช้า ทำให้เกิด hyperpolarization","เปิดเร็วและปิดเร็ว ทำให้เกิด depolarization","เปิดช้าแต่ปิดเร็ว ทำให้เกิด overshoot","เปิดเร็วแต่ปิดช้า ทำให้เกิด accommodation"],"a":0,"e":"K⁺ channel slow → repolarization + hyperpolarization","s":"สไลด์ 31","t":"rec"},
{"sec":"Mechanism","q":"ระยะ undershoot (ระยะที่ 5) เกิดขึ้นเพราะอะไร","o":["K⁺ channel ยังเปิดอยู่ ทำให้ K⁺ ออกต่อ","Na⁺ channel ยังเปิดอยู่ ทำให้ Na⁺ เข้าต่อ","K⁺ channel ปิดเร็ว ทำให้ K⁺ ค้างใน cell","Cl⁻ channel ยังเปิดอยู่ ทำให้ Cl⁻ เข้าต่อ"],"a":0,"e":"K⁺ gate ปิดช้า → K⁺ ออกเกิน → ลบกว่า RMP ชั่วคราว = undershoot · Na⁺ channel ปิดไปแล้วตั้งแต่ยอด","s":"สไลด์ 38","t":"ana"},
{"sec":"Mechanism","q":"ในระยะ resting state ข้อใดถูกต้อง","o":["Voltage-gated Na⁺ และ K⁺ channel ปิด","Voltage-gated Na⁺ channel เปิด K⁺ channel ปิด","Voltage-gated Na⁺ channel ปิด K⁺ channel เปิด","Voltage-gated Na⁺ channel ถูก inactivate"],"a":0,"e":"ระยะที่ 1 channel ปิดทั้งคู่ (inactivation gate ของ Na⁺ เปิด)","s":"สไลด์ 34","t":"rec"},
{"sec":"Refractory","q":"ช่วง absolute refractory period เกิดจากกลไกใด","o":["Na⁺ channel inactivation","K⁺ channel ที่ยังเปิดอยู่","Na⁺ channel activation","Cl⁻ channel ที่เปิดค้าง"],"a":0,"e":"Na⁺ channel ปิดด้วย inactivation gate → เปิดใหม่ไม่ได้จนกว่าจะ reset · K⁺ ที่ยังเปิด = relative refractory","s":"สไลด์ 33","t":"rec"},
{"sec":"Refractory","q":"ข้อใดถูกต้องเกี่ยวกับ absolute refractory period","o":["กระตุ้นแรงเท่าใดก็ไม่สามารถเกิด AP ได้","เกิด AP ได้ถ้าใช้ suprathreshold stimuli","เกิด AP ได้แต่มีขนาดเล็กกว่าปกติ","เกิด AP ได้ง่ายกว่าปกติเพราะใกล้ threshold"],"a":0,"e":"Absolute = Na⁺ channel inactivate หมด แรงแค่ไหนก็ไม่ได้ · Relative = แรงกว่าปกติจึงได้","s":"สไลด์ 25","t":"rec"},
{"sec":"Refractory","q":"Refractory period มีความสำคัญต่อการนำ nerve impulse อย่างไร","o":["ทำให้ AP เคลื่อนไปทิศทางเดียว ไม่ย้อนกลับ","ทำให้ AP เคลื่อนได้สองทิศทางจากจุดกระตุ้น","ทำให้ AP รวมกันได้เมื่อกระตุ้นถี่ขึ้น","ทำให้ AP เคลื่อนเร็วขึ้นเมื่อ axon ยาวขึ้น"],"a":0,"e":"บริเวณที่เพิ่งเกิด AP อยู่ใน refractory","s":"สไลด์ 40–41","t":"ana"},
{"sec":"Propagation","q":"การแพร่ของความต่างศักย์ไปยังบริเวณข้างเคียงจนเกิด AP ต่อไปเรียกว่าอะไร","o":["Local current","Saltatory conduction","Action potential summation","Latent addition"],"a":0,"e":"Na⁺ ที่เข้ามาไหลไปข้าง ๆ ทำให้ถึง threshold → AP ต่อไปเรื่อย ๆ = local current · กระโดดข้าม node = saltatory","s":"สไลด์ 39","t":"rec"},
{"sec":"Propagation","q":"ปัจจัยใดทำให้ความเร็วการนำ nerve impulse “ลดลง”","o":["Membrane capacitance สูง","Membrane resistance สูง","Axon มีขนาดใหญ่","มี myelin หุ้ม"],"a":0,"e":"Capacitance สูง = ต้องเติมประจุมากก่อนถึง threshold → ช้า · Myelin ลด capacitance และเพิ่ม resistance จึงเร็ว","s":"สไลด์ 42","t":"ana"},
{"sec":"Propagation","q":"Saltatory conduction เร็วกว่าเพราะ node of Ranvier มีลักษณะใด","o":["มี voltage-gated Na⁺ channel อยู่หนาแน่น","มี voltage-gated K⁺ channel อยู่หนาแน่นกว่า Na⁺ channel","มี membrane capacitance สูงกว่าส่วนที่มี myelin หุ้ม","มี Na⁺/K⁺ pump อยู่หนาแน่นแทน voltage-gated channel"],"a":0,"e":"Node of Ranvier มี voltage-gated Na⁺ channel หนาแน่น","s":"สไลด์ 44–45","t":"rec"},
{"sec":"Propagation","q":"Myelin ช่วยเพิ่มความเร็วโดยเปลี่ยนคุณสมบัติของ membrane อย่างไร","o":["ลด membrane capacitance และเพิ่ม membrane resistance","เพิ่ม membrane capacitance และลด membrane resistance","ลดทั้ง membrane capacitance และ membrane resistance","เพิ่มทั้ง membrane capacitance และ membrane resistance"],"a":0,"e":"Myelin: capacitance ลด, membrane resistance เพิ่ม","s":"สไลด์ 45","t":"ana"},
{"sec":"Propagation","q":"เมื่อบันทึกห่างจากจุดกระตุ้นมากขึ้น ข้อใดถูก","o":["Local response ลดลงตามระยะ แต่ AP มีขนาดเท่าเดิม","AP ลดลงตามระยะ แต่ local response มีขนาดเท่าเดิม","Local response และ AP ลดลงตามระยะเหมือนกัน","Local response และ AP มีขนาดเท่าเดิมทุกระยะ"],"a":0,"e":"Response to stimuli – distance","s":"สไลด์ 43","t":"ana"},
{"sec":"Compound AP","q":"Compound action potential มีหลาย peak เพราะเหตุใด","o":["เส้นใยในมัดนำกระแสเร็วไม่เท่ากัน จึงมาถึงขั้วบันทึกไม่พร้อมกัน","เส้นใยในมัดมี threshold ไม่เท่ากัน จึงเกิด AP ซ้ำหลายครั้ง","เส้นใยในมัดนำกระแสเร็วเท่ากัน แต่มี amplitude ไม่เท่ากัน","เส้นใยในมัดมี refractory period ยาว จึงเกิด AP สลับกัน"],"a":0,"e":"Compound action potential","s":"สไลด์ 47","t":"ana"},
{"sec":"Fiber types","q":"เส้นใยประสาทชนิดใดนำความรู้สึก proprioception และ somatic motor ด้วยความเร็วสูงสุด","o":["Aα","Aβ","Aδ","C"],"a":0,"e":"Aα ใหญ่และ myelin หนาสุด → เร็วสุด 70–120 m/s · Aβ = touch · Aδ = pain เร็ว · C = ช้าสุด","s":"สไลด์ 49","t":"rec"},
{"sec":"Fiber types","q":"เส้นใยใดนำความรู้สึก pain และ temperature และไม่มี myelin","o":["C fiber","Aδ fiber","Aβ fiber","B fiber"],"a":0,"e":"C เล็กและไม่มี myelin → ช้า 0.5–2 m/s ปวดตื้อ ๆ · Aδ มี myelin บาง ปวดแปลบ","s":"สไลด์ 49","t":"rec"},
{"sec":"Fiber types","q":"Preganglionic autonomic fiber จัดเป็นเส้นใยชนิดใด","o":["B","Aγ","C","Aα"],"a":0,"e":"B: preganglionic autonomic <3 µm, 3–15 m/s","s":"สไลด์ 49","t":"rec"},
{"sec":"Degeneration","q":"การเสื่อมของ axon ส่วนที่อยู่ปลายต่อรอยตัดเรียกว่าอะไร","o":["Wallerian degeneration","Chromatolysis","Retrograde degeneration","Transneuronal degeneration"],"a":0,"e":"ปลายที่ขาดจาก cell body ขาดสารอาหาร → เสื่อม = Wallerian · cell body บวม Nissl หาย = chromatolysis","s":"สไลด์ 52","t":"rec"},
{"sec":"Degeneration","q":"Chromatolysis คืออะไร","o":["การเปลี่ยนแปลงใน cell body ที่ Nissl body กระจายตัว","การเปลี่ยนแปลงใน axon ส่วนปลายที่ myelin สลายตัว","การเปลี่ยนแปลงใน cell body ที่ Nissl body รวมตัวแน่น","การเปลี่ยนแปลงที่ปลาย axon ซึ่งงอก growth cone"],"a":0,"e":"Chromatolysis: cell body, rER","s":"สไลด์ 52","t":"rec"},
{"sec":"Axonal transport","q":"การขนส่ง vesicle จากปลาย axon กลับเข้าสู่ cell body (retrograde) ใช้ motor protein ใด","o":["Dynein","Kinesin","Myosin","Tubulin"],"a":0,"e":"Dynein พากลับเข้า cell body · Kinesin พาออกไปปลาย · ข้อมูลเสริม: rabies virus ใช้ทาง retrograde นี้","s":"สไลด์ 51","t":"rec"}
];
