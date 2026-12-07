window.CH={id:"c07",no:"07",accent:"#16735F",
title:"Synapse &amp; Neuromuscular Junction",
sub:"Electrical vs chemical synapse · การหลั่ง neurotransmitter · EPSP/IPSP & summation · PSP vs AP · synaptic inhibition · NMJ · myasthenia gravis",
lessons:[
{t:"Synapse: ชนิดและตำแหน่ง",s:"สไลด์ 54–61",
pts:["<b>Synapse</b> = บริเวณที่ neuron 2 ตัวติดต่อกัน: <b>pre-synaptic terminal</b> · <b>synaptic cleft</b> · <b>post-synaptic membrane</b> (อาจเป็น neuron, muscle หรือ gland)",
"<b>Convergence</b> = หลาย cell ส่งเข้าหา cell เดียว · <b>Divergence</b> = cell เดียวส่งไปหลาย cell",
"ตำแหน่ง: <b>axo-dendritic</b> (axospinous, shaft) · <b>axo-somatic</b> · <b>axo-axonic</b>",
"<b>Electrical synapse</b>: cleft แคบ เป็น <b>gap junction</b> → local current/ion ผ่านจาก pre ไป post ได้โดยตรง · เร็ว <b>ไม่มี synaptic delay</b>",
"<b>Chemical synapse</b>: อาศัย <b>neurotransmitter</b> หลั่งไปจับ receptor บน post-synaptic membrane → เปลี่ยนแปลงทางไฟฟ้า · <b>มี synaptic delay</b>"],
an:{t:"เปรียบเทียบ",b:"Electrical = <b>เดินผ่านประตูเชื่อมห้อง</b> (ทันที) · Chemical = <b>ส่งจดหมาย</b> ข้ามถนน (ช้ากว่า แต่ปรับแต่งข้อความได้)"},
q:[{q:"Synapse ชนิดใดไม่มี synaptic delay",o:["Electrical synapse","Chemical synapse","Neuromuscular junction","Axo-axonic chemical synapse"],a:0,e:"Electrical synapse ผ่าน gap junction"}]},
{t:"การถ่ายทอดสัญญาณด้วย neurotransmitter",s:"สไลด์ 62–71",
pts:["(1) AP มาถึง pre-synaptic terminal → กระตุ้น <b>voltage-gated Ca²⁺ channel</b>",
"(2) <b>Ca²⁺ ไหลเข้า cell</b> → <b>exocytosis</b> ของ vesicle ที่บรรจุ neurotransmitter (ใช้พลังงาน) · ปริมาณ NT ∝ Ca²⁺",
"(3) Recycling ของ vesicle เปล่า · (4) NT แพร่ใน synaptic cleft ไปยัง post-synaptic membrane",
"(5) จับ receptor บน post-synaptic membrane · (6) ion channel เปิด ion ไหลเข้า-ออก → post-synaptic potential (PSP)",
"การสร้าง NT: peptide NT สร้างใน cell body (ER → Golgi) แล้วขนผ่าน microtubule (fast axonal transport) · non-peptide NT สร้างที่ nerve terminal แล้วนำเข้า vesicle",
"Protein บน vesicle: synaptobrevin (VAMP), <b>synaptotagmin (Ca²⁺ sensor)</b>, synaptophysin, synapsin I, Rab3 · Exocytosis ใช้ <b>SNAPs–SNAREs complex</b> → Ca²⁺ trigger fusion → recycle SNAP-SNARE → endocytosis (recycle membrane)"],
an:{t:"จำง่าย ๆ",b:"<b>Ca²⁺ = กุญแจปลดล็อก vesicle</b> · ไม่มี Ca²⁺ เข้า = ไม่มีการหลั่ง NT"},
q:[{q:"ion ใดไหลเข้า pre-synaptic terminal แล้วกระตุ้น exocytosis",o:["Ca²⁺","Na⁺","K⁺","Cl⁻"],a:0,e:"Voltage-gated Ca²⁺ channel"}]},
{t:"Ionotropic vs metabotropic & การหลั่ง",s:"สไลด์ 72–75",
pts:["<b>Ionotropic effect</b> (ผลโดยตรง): receptor เป็น <b>ligand-gated ion channel</b> เมื่อจับ NT → channel เปิด เช่น <b>nicotinic ACh receptor</b>",
"<b>Metabotropic effect</b> (ผลโดยอ้อม): receptor ไม่ใช่ ion channel (GPCR) → กระตุ้น second messenger แล้วจึงเปิด channel ตามมา เช่น muscarinic receptor (M1 → PLC; ที่ heart → เปิด K⁺ channel → hyperpolarization → HR ลด)",
"<b>Spontaneous release</b>: vesicle fuse แบบสุ่ม (ไม่ได้เกิดจากการกระตุ้น) → <b>miniature PSP</b> · <b>quantum</b> = สารที่หลั่งจาก 1 vesicle",
"<b>Evoked (quantal) release</b>: เกิดเมื่อ Ca²⁺ channel เปิดและ Ca²⁺ เข้า · Ca²⁺ channel ไม่มี inactivation (เปิดตราบเท่าที่ membrane ถูก depolarized) · ปริมาณ NT ขึ้นกับ Ca²⁺ ใน cell"],
an:{t:"เปรียบเทียบ",b:"Ionotropic = <b>ประตูอัตโนมัติ</b> เปิดทันที · Metabotropic = <b>แจ้งยามไปเปิดประตู</b> (ช้ากว่า แต่ขยายผลได้)"},
q:[{q:"Muscarinic receptor จัดเป็นแบบใด",o:["Metabotropic (G protein)","Ionotropic","Electrical synapse","Gap junction"],a:0,e:"Muscarinic = GPCR → second messenger"}]},
{t:"PSP: EPSP, IPSP & summation",s:"สไลด์ 76–84",
pts:["ถ้าประจุบวกไหลเข้า (Na⁺, Ca²⁺) → <b>depolarization</b> · ถ้า K⁺ ไหลออก หรือ Cl⁻ ไหลเข้า → <b>hyperpolarization</b> · การเปลี่ยนแปลงนี้ = <b>post-synaptic potential (PSP)</b> เป็นได้ทั้งบวกและลบ",
"<b>EPSP</b> (excitatory) = PSP ที่ทำให้ depolarize · EPSP ครั้งเดียว <b>เล็กเกินไป</b> ที่จะแพร่ไปถึง threshold → ต้อง <b>summation</b>",
"<b>Spatial summation</b> = รวม EPSP จากหลาย synaptic terminal พร้อมกัน · <b>Temporal summation</b> = รวม EPSP จากการกระตุ้นซ้ำ ๆ ถี่ ๆ",
"<b>IPSP</b> (inhibitory) = PSP ที่ทำให้ hyperpolarize · summation ได้เหมือน EPSP · EPSP กับ IPSP <b>หักล้างกันได้</b> · ถ้าผลรวมถึง threshold จึงเกิด AP",
"PSP แพร่เป็น local current ไปถึง <b>axon hillock</b> (บริเวณแรกที่มี voltage-gated Na⁺ channel = initial segment) ถ้าถึง threshold เกิด AP",
"Dendrite ใหญ่ → นำเร็ว → EPSP ที่ไปถึง axon hillock ใหญ่กว่า · dendrite เล็ก/ไกล → EPSP ลดลงมาก"],
an:{t:"เปรียบเทียบ",b:"Axon hillock = <b>ห้องประชุมโหวต</b>: EPSP = เสียงเห็นด้วย · IPSP = เสียงคัดค้าน · ได้คะแนนถึงเกณฑ์ (threshold) จึง “ผ่าน” = ยิง AP"},
q:[{q:"การรวม EPSP จาก synaptic terminal หลายอันในเวลาเดียวกันเรียกว่า",o:["Spatial summation","Temporal summation","Presynaptic facilitation","Accommodation"],a:0,e:"Spatial = หลายตำแหน่ง · temporal = ซ้ำ ๆ ที่เดิม"}]},
{t:"PSP vs Action potential",s:"สไลด์ 85–86",
pts:["PSP <b>ไม่มี threshold</b> เพราะ post-synaptic terminal ไม่มี voltage-gated Na⁺ channel → depolarize ได้ไม่จำกัด",
"PSP เป็น <b>graded signal</b> (ไม่ all-or-none) ขนาดไม่ต้องเท่ากันทุกครั้ง · มี <b>summation</b> · เกิดเฉพาะที่ post-synaptic terminal · เป็น local response แพร่ไปข้างเคียงแบบ electrotonic",
"เทียบ: AP amplitude 100–110 mV, 0.5–5 ms, ไปได้ตลอด nerve, depolarize ถึง ~+40 mV, ไม่ summation, signal = depolarization, <b>มี refractory</b> · PSP 100 µV–10 mV, 5–20 ms, ไปได้ 1–2 mm, ~0 mV, summation ได้, depolarization หรือ hyperpolarization, <b>ไม่มี refractory</b>"],
an:{t:"จำง่าย ๆ",b:"PSP = <b>หรี่ไฟ (dimmer)</b> ปรับระดับได้ · AP = <b>สวิตช์เปิด-ปิด</b>"},
q:[{q:"ข้อใดเป็นลักษณะของ PSP",o:["เป็น graded signal และรวมกันได้ (summation)","เป็น all-or-none","มี refractory period","นำไปได้ตลอดความยาว axon โดยไม่ลดลง"],a:0,e:"PSP graded, summation, no refractory"}]},
{t:"Synaptic inhibition & facilitation",s:"สไลด์ 87–92",
pts:["<b>Post-synaptic inhibition (direct)</b>: pre-synaptic neuron เป็น inhibitory neuron หลั่ง NT ชนิดยับยั้ง → post-synaptic neuron เกิด <b>IPSP</b> · ตัวอย่าง: reflex arc ใน spinal cord (reciprocal innervation: interneuron หลั่ง <b>glycine</b> ยับยั้ง motor neuron ของ muscle antagonist)",
"<b>Pre-synaptic inhibition (indirect)</b>: inhibitory neuron synapse ที่ <b>axon terminal</b> (axo-axonic) ทำให้ terminal นั้นหลั่ง NT กระตุ้นน้อยลง → neuron ตัวสุดท้ายรับสัญญาณกระตุ้นลดลง",
"<b>Pre-synaptic facilitation</b>: facilitator neuron หลั่ง <b>serotonin</b> → ปิด K⁺ channel → pre-synaptic terminal depolarize นานกว่าปกติ → Ca²⁺ เข้ามาก → หลั่ง NT มาก → <b>EPSP ใหญ่ขึ้น</b>"],
an:{t:"เปรียบเทียบ",b:"Post-synaptic inhibition = <b>ปิดหูผู้ฟัง</b> · Pre-synaptic inhibition = <b>ลดเสียงไมค์ของผู้พูด</b> · facilitation = <b>เพิ่มเสียงไมค์</b>"},
q:[{q:"Pre-synaptic inhibition เกิดที่ synapse แบบใด",o:["Axo-axonic","Axo-somatic","Axo-dendritic","Gap junction"],a:0,e:"Inhibitory neuron synapse ที่ axon terminal"}]},
{t:"Neuromuscular junction (NMJ)",s:"สไลด์ 93–103",
pts:["NMJ = synapse ระหว่าง <b>motor neuron</b> กับ <b>skeletal muscle cell</b> · pre-synaptic = synaptic bouton · post-synaptic = <b>motor end plate</b> · vesicle บรรจุ <b>acetylcholine (ACh)</b>",
"ACh จับ <b>nicotinic receptor (N1)</b> = ligand-gated Na⁺ channel → Na⁺ เข้า → <b>End plate potential (EPP)</b> · EPP มีแต่ชนิดกระตุ้น (ไม่มีชนิดยับยั้ง ต่างจาก PSP) และ summation ได้ → skeletal muscle หดตัว",
"Nicotinic receptor: 5 subunit · <b>N1 (muscle)</b> และ <b>N2 (ganglion)</b> · กระตุ้นด้วย ACh, nicotine · ยับยั้งด้วย <b>d-tubocurarine</b> (และ α-bungarotoxin)",
"Toxins: tetrodotoxin/saxitoxin → block Na⁺ channel · ω-conotoxin → Ca²⁺ channel · dendrotoxin → K⁺ channel · <b>botulinum, tetanus toxin</b> → ยับยั้ง ACh release · physostigmine, DFP → ยับยั้ง acetylcholinesterase",
"<b>Myasthenia gravis</b>: <b>autoimmune</b> สร้าง antibody ต่อ nicotinic receptor → receptor ถูก endocytosis → <b>receptor ที่ motor end plate ลดลง</b> · อ่อนแรงโดยเฉพาะ muscle เล็กบนใบหน้า ptosis (ptosis) diplopia (diplopia) เคี้ยว/dysphagia รุนแรงถึงหายใจไม่ได้",
"<b>Lambert-Eaton myasthenic syndrome</b>: antibody ต่อ <b>voltage-gated Ca²⁺ channel</b> ที่ pre-synaptic → Ca²⁺ เข้าน้อย → ACh หลั่งลดลง",
"smooth muscle/heart: nerve อัตโนมัติวิ่งตาม cell และโป่งเป็นลูกปัด <b>varicosities</b> → หลั่ง NT พร้อม ๆ กัน muscle หดตัวพร้อมกัน"],
an:{t:"จำง่าย ๆ",b:"Myasthenia gravis = <b>ปัญหาที่ “ผู้รับ” (receptor)</b> · Lambert-Eaton = <b>ปัญหาที่ “ผู้ส่ง” (Ca²⁺ channel)</b>"},
q:[{q:"Myasthenia gravis เกิดจากอะไร",o:["Antibody ต่อ nicotinic receptor ที่ motor end plate","Antibody ต่อ voltage-gated Ca²⁺ channel","ขาด acetylcholinesterase","Botulinum toxin"],a:0,e:"Autoimmune → nicotinic receptor ลดลง"},
{q:"EPP ต่างจาก PSP อย่างไร",o:["EPP มีเฉพาะชนิดกระตุ้น ไม่มีชนิดยับยั้ง","EPP ไม่มี summation","EPP เกิดจาก K⁺ ออก","EPP เป็น all-or-none"],a:0,e:"EPP excitatory only, summation ได้"}]}
],
lab(host){
  const {$,$$}=AP;
  host.innerHTML=`<div class="lab-h"><h2>ลองเล่น: ส่งสัญญาณข้าม synapse</h2><p>กดทีละขั้นดู chemical synapse แล้วลองยิง EPSP/IPSP ให้ axon hillock ถึง threshold</p></div>
  <div class="card" id="syn"><h3 style="font-size:19px;margin-bottom:10px">1 · Chemical synapse ทีละขั้น</h3><div class="stage"><svg viewBox="0 0 640 260" id="sS"></svg></div></div>
  <div class="card" id="sum"><h3 style="font-size:19px;margin-bottom:10px">2 · Summation ที่ axon hillock</h3><div class="row" id="sb"></div><div class="stage" style="margin-top:10px"><svg viewBox="0 0 640 220" id="pS"></svg></div><p class="muted" id="pT" style="margin-top:8px"></p></div>
  <div class="card" id="tx"><h3 style="font-size:19px;margin-bottom:10px">3 · สาร/โรค กับตำแหน่งที่ออกฤทธิ์ที่ NMJ</h3></div>`;
  const S=$("#sS",host);
  const draw=i=>{const ves=[[270,70],[310,60],[290,100],[340,95],[250,110]];
    S.innerHTML=`<path d="M220 10h200v110q0 40-40 50h-120q-40-10-40-50z" fill="#F5E6B8" stroke="#C9A23C" stroke-width="3"/><text x="320" y="30" text-anchor="middle" font-size="13">Pre-synaptic terminal</text>
    <g><rect x="228" y="120" width="16" height="30" rx="4" fill="${i>=1?"#16735F":"#9BB"}"/><text x="200" y="140" text-anchor="end" font-size="12">Ca²⁺ channel</text>${i>=1?`<text x="${i>=2?200:236}" y="${i>=2?112:170}" text-anchor="middle" font-size="12" fill="#16735F">${i>=2?"Ca²⁺ เข้า":"Ca²⁺"}</text>`:""}</g>
    ${ves.map(([x,y],k)=>{const fuse=i>=2&&k<2;return `<circle cx="${fuse?x+(k?10:-10):x}" cy="${fuse?158:y}" r="13" fill="#fff" stroke="#C9A23C" stroke-width="2"/>${[0,1,2].map(j=>`<circle cx="${(fuse?x+(k?10:-10):x)-5+j*5}" cy="${(fuse?158:y)+((j%2)?3:-3)}" r="2.6" fill="#16735F"/>`).join("")}`}).join("")}
    ${i>=3?[0,1,2,3,4,5,6,7].map(k=>`<circle cx="${270+k*12}" cy="${178+(k%3)*6+(i>=4?14:0)}" r="3" fill="#16735F"/>`).join(""):""}
    <rect x="160" y="210" width="320" height="40" rx="10" fill="#CDE8DC"/><text x="320" y="245" text-anchor="middle" font-size="13">Post-synaptic membrane</text>
    ${[0,1,2].map(k=>`<rect x="${255+k*45}" y="196" width="22" height="22" rx="5" fill="${i>=4?"#16735F":"#7FB7A2"}"/>`).join("")}
    ${i>=5?`<text x="560" y="230" text-anchor="middle" font-size="14" font-weight="600" fill="#16735F">PSP</text><text x="560" y="200" text-anchor="middle" font-size="12">Na⁺ เข้า</text>`:""}
    ${i===0?`<text x="560" y="60" text-anchor="middle" font-size="14" fill="#B25A12">AP →</text>`:""}${i===6?`<text x="480" y="190" font-size="12" fill="#6B5E52">reuptake / enzyme ย่อย NT</text>`:""}`;};
  AP.steps($("#syn",host),[{t:"AP มาถึง",b:"Action potential วิ่งมาถึง pre-synaptic terminal"},{t:"Ca²⁺ channel เปิด",b:"Depolarization เปิด voltage-gated Ca²⁺ channel"},{t:"Ca²⁺ → exocytosis",b:"Ca²⁺ ไหลเข้า จับ synaptotagmin → vesicle fuse ด้วย SNARE"},{t:"NT ในช่อง cleft",b:"Neurotransmitter แพร่ข้าม synaptic cleft (synaptic delay)"},{t:"จับ receptor",b:"NT จับ receptor (เช่น ligand-gated channel)"},{t:"เกิด PSP",b:"Channel เปิด ion ไหล → post-synaptic potential"},{t:"หยุดสัญญาณ",b:"NT ถูกเก็บกลับ (reuptake pump) หรือถูกย่อย · vesicle recycle"}],draw);
  // summation
  let events=[];const P=$("#pS",host);
  const plot=()=>{const now=performance.now();events=events.filter(e=>now-e.t<4000);const X=t=>20+t*600/4000,Y=v=>190-(v+80)*150/60;
    let d="",fired=false,fireAt=0;for(let k=0;k<=200;k++){const t=now-4000+k*20;let v=-70;events.forEach(e=>{const dt=(t-e.t)/1000;if(dt>=0)v+=e.a*(dt/.12)*Math.exp(1-dt/.12);});if(v>=-55&&!fired){fired=true;fireAt=k}d+=(k?"L":"M")+X(k*20).toFixed(1)+" "+Y(Math.max(-80,Math.min(-20,v))).toFixed(1);}
    P.innerHTML=`<line x1="20" y1="${Y(-55)}" x2="620" y2="${Y(-55)}" stroke="#C2364B" stroke-dasharray="6 5"/><text x="620" y="${Y(-55)-6}" text-anchor="end" font-size="12" fill="#C2364B">threshold −55</text><line x1="20" y1="${Y(-70)}" x2="620" y2="${Y(-70)}" stroke="#D8CFC4"/><text x="24" y="${Y(-70)+16}" font-size="12">−70</text><path d="${d}" fill="none" stroke="#16735F" stroke-width="3"/>${fired?`<text x="${X(fireAt*20)}" y="24" font-size="14" font-weight="600" fill="#C2364B" text-anchor="middle">AP!</text>`:""}`;
    $("#pT",host).innerHTML=fired?"ผลรวมถึง threshold → axon hillock ยิง <b>action potential</b>":"EPSP เดี่ยวเล็กเกินไป — ลองกดหลายปุ่มพร้อมกัน (spatial) หรือกดซ้ำเร็ว ๆ (temporal) · IPSP หักล้าง EPSP";
    if(events.length)requestAnimationFrame(plot);};
  [{l:"EPSP จาก A",a:6},{l:"EPSP จาก B",a:6},{l:"IPSP จาก C",a:-7}].forEach(o=>{const b=document.createElement("button");b.type="button";b.className="btn"+(o.a>0?"":"");b.textContent=o.l;b.onclick=()=>{const was=events.length;events.push({t:performance.now(),a:o.a});if(!was)requestAnimationFrame(plot);};$("#sb",host).appendChild(b);});
  plot();
  AP.classify($("#tx",host),[{t:"Botulinum toxin",k:"rel",e:"ยับยั้งการหลั่ง ACh"},{t:"Lambert-Eaton syndrome",k:"rel",e:"Antibody ต่อ Ca²⁺ channel → ACh หลั่งลดลง"},{t:"d-Tubocurarine",k:"rec",e:"ยับยั้ง nicotinic receptor"},{t:"Myasthenia gravis",k:"rec",e:"Antibody ต่อ nicotinic receptor"},{t:"Physostigmine",k:"ache",e:"ยับยั้ง acetylcholinesterase → ACh ค้างนานขึ้น"},{t:"Tetrodotoxin",k:"na",e:"Block voltage-gated Na⁺ channel"}],[{k:"na",l:"Na⁺ channel (นำ AP)"},{k:"rel",l:"การหลั่ง ACh"},{k:"rec",l:"Nicotinic receptor"},{k:"ache",l:"AChE"}]);
}};
window.HLK={en:["synapse","synaptic cleft","gap junction","synaptic delay","neurotransmitter","exocytosis","synaptotagmin","SNARE","ionotropic","metabotropic","EPSP","IPSP","spatial summation","temporal summation","axon hillock","miniature","quantum","motor end plate","End plate potential","nicotinic","Myasthenia gravis","Lambert-Eaton","varicosities"],th:[]};
window.XK_BANK=[
{"sec":"Synapse","q":"ข้อใดเป็นลักษณะของ electrical synapse","o":["Synaptic cleft แคบเป็น gap junction และไม่มี synaptic delay","อาศัย neurotransmitter","มี synaptic delay","ต้องมี receptor บน post-synaptic membrane"],"a":0,"e":"Electrical synapse: gap junction, fast, no delay","s":"สไลด์ 59–60","t":"rec"},
{"sec":"Synapse","q":"การที่ neuron หลายตัวส่งสัญญาณมายัง neuron ตัวเดียว เรียกว่าอะไร","o":["Convergence","Divergence","Summation","Facilitation"],"a":0,"e":"Convergence","s":"สไลด์ 54–55","t":"rec"},
{"sec":"Synapse","q":"Synapse ระหว่าง axon terminal กับ cell body ของ neuron อีกตัวเรียกว่าอะไร","o":["Axo-somatic synapse","Axo-dendritic synapse","Axo-axonic synapse","Electrical synapse"],"a":0,"e":"Axo-somatic","s":"สไลด์ 57–58","t":"rec"},
{"sec":"Transmission","q":"เมื่อ AP มาถึง pre-synaptic terminal ช่อง ion ใดเปิดเป็นอันดับแรกเพื่อให้เกิดการหลั่ง NT","o":["Voltage-gated Ca²⁺ channel","Ligand-gated Na⁺ channel","Voltage-gated K⁺ channel","Cl⁻ channel"],"a":0,"e":"AP → voltage-gated Ca²⁺ channel → Ca²⁺ เข้า → exocytosis","s":"สไลด์ 63","t":"rec"},
{"sec":"Transmission","q":"ถ้าลด Ca²⁺ นอก cell ลง จะเกิดผลอย่างไรต่อการหลั่ง NT","o":["หลั่งลดลง","หลั่งเพิ่มขึ้น","ไม่เปลี่ยน","หลั่งต่อเนื่องไม่หยุด"],"a":0,"e":"ปริมาณการหลั่งขึ้นกับ Ca²⁺","s":"สไลด์ 63, 75","t":"app"},
{"sec":"Transmission","q":"Protein ใดบน synaptic vesicle ทำหน้าที่เป็น Ca²⁺ sensor กระตุ้น fusion","o":["Synaptotagmin","Synaptophysin","Clathrin","Tubulin"],"a":0,"e":"Entry of Ca²⁺ and binding to synaptotagmin triggers fusion","s":"สไลด์ 69–71","t":"rec"},
{"sec":"Transmission","q":"Peptide neurotransmitter ถูกสร้างที่ใด","o":["Cell body แล้วขนส่งไปปลาย axon","Synaptic cleft","Post-synaptic membrane","Axon terminal เท่านั้น"],"a":0,"e":"Vesicle and peptide NT precursors synthesized in cell body","s":"สไลด์ 66","t":"rec"},
{"sec":"Ionotropic/Metabotropic","q":"Ionotropic effect หมายถึงข้อใด","o":["Receptor เป็น ligand-gated ion channel ที่เปิดเมื่อจับ NT","Receptor กระตุ้น G protein และ second messenger","Receptor อยู่ใน nucleus และควบคุม transcription","NT ถูกเก็บกลับเข้า pre-synaptic terminal"],"a":0,"e":"Ionotropic (ผลโดยตรง) เช่น nicotinic","s":"สไลด์ 72","t":"rec"},
{"sec":"Ionotropic/Metabotropic","q":"ACh ทำให้ heart เต้นช้าลงผ่าน muscarinic receptor โดยกลไกใด","o":["G protein เปิด K⁺ channel → hyperpolarization","เปิด Na⁺ channel โดยตรง → depolarization","เปิด Ca²⁺ channel → depolarization","ยับยั้ง acetylcholinesterase → ACh ค้าง"],"a":0,"e":"Muscarinic → G protein → inward rectifier K⁺ → hyperpolarization → HR ↓","s":"สไลด์ 73–74","t":"app"},
{"sec":"Release","q":"Miniature post-synaptic potential เกิดจากอะไร","o":["Spontaneous release ของ vesicle แบบสุ่ม","Evoked release เมื่อ AP มาถึง terminal","Summation ของ EPSP หลายครั้ง","การเปิด Na⁺ channel ที่ axon hillock"],"a":0,"e":"Spontaneous release → miniature PSP","s":"สไลด์ 75","t":"rec"},
{"sec":"Release","q":"Quantum หมายถึงอะไร","o":["ปริมาณ neurotransmitter จาก 1 vesicle","จำนวน receptor บนเยื่อหุ้ม post-synaptic","ปริมาณ Ca²⁺ ที่เข้า cell ต่อ 1 AP","ขนาดของ EPSP ทั้งหมดที่รวมกัน"],"a":0,"e":"Quantum = สารจาก 1 vesicle","s":"สไลด์ 75","t":"rec"},
{"sec":"PSP","q":"NT ที่เปิด Cl⁻ channel ให้ Cl⁻ ไหลเข้า cell จะทำให้เกิดอะไร","o":["IPSP (hyperpolarization)","EPSP (depolarization)","Action potential ทันที","End plate potential"],"a":0,"e":"Cl⁻ เข้า → hyperpolarization","s":"สไลด์ 76, 79","t":"app"},
{"sec":"PSP","q":"เหตุใด EPSP เพียงครั้งเดียวมักไม่ทำให้เกิด AP","o":["มีขนาดเล็กเกินกว่าจะทำให้ axon hillock ถึง threshold","EPSP ทำให้เยื่อหุ้มเกิด hyperpolarization","EPSP เกิดขึ้นในช่วง refractory period เสมอ","EPSP ไม่มีการไหลเข้าของ ion บวก"],"a":0,"e":"EPSP 1 ครั้งน้อยเกินไป ต้องมี summation","s":"สไลด์ 78","t":"ana"},
{"sec":"PSP","q":"Temporal summation คืออะไร","o":["การรวม EPSP ที่เกิดจากการกระตุ้นซ้ำ ๆ หลายครั้ง","การรวม EPSP จากหลาย synaptic terminal พร้อมกัน","การหักล้างระหว่าง EPSP และ IPSP","การเกิด AP 2 ครั้งติดกัน"],"a":0,"e":"Temporal = ซ้ำ ๆ · spatial = หลายจุดพร้อมกัน","s":"สไลด์ 78","t":"rec"},
{"sec":"PSP","q":"Post-synaptic neuron ได้รับ EPSP และ IPSP พร้อมกัน ผลจะเป็นอย่างไร","o":["หักล้างกัน ถ้าผลรวมถึง threshold จึงเกิด AP","เกิด AP เสมอเพราะ EPSP ชนะ IPSP","ไม่เกิดอะไรเสมอเพราะ IPSP ชนะ EPSP","เกิดเฉพาะ IPSP เพราะเกิดก่อน EPSP"],"a":0,"e":"EPSP และ IPSP หักลบกันได้","s":"สไลด์ 79","t":"ana"},
{"sec":"PSP","q":"บริเวณใดเป็น initial segment ของการเกิด AP ใน post-synaptic neuron","o":["Axon hillock","Dendritic spine","Soma ทุกตำแหน่ง","Synaptic cleft"],"a":0,"e":"บริเวณแรกที่มี voltage-gated Na⁺ channel","s":"สไลด์ 81","t":"rec"},
{"sec":"PSP","q":"Synapse ที่ dendrite ขนาดใหญ่ใกล้ soma จะส่งผลต่อ EPSP ที่ axon hillock อย่างไร","o":["EPSP ที่ไปถึงใหญ่กว่า เพราะนำได้เร็วและลดลงน้อย","EPSP ที่ไปถึงเล็กกว่า เพราะกระจายตัวมาก","ไม่มีผล เพราะ EPSP มีขนาดคงที่เสมอ","เปลี่ยนเป็น IPSP เมื่อเข้าใกล้ soma"],"a":0,"e":"Larger dendrite, faster conduction, larger EPSP","s":"สไลด์ 84","t":"ana"},
{"sec":"PSP vs AP","q":"ข้อใดเป็นลักษณะของ PSP ที่ต่างจาก AP","o":["ไม่มี threshold และไม่มี refractory period","เป็นแบบ all-or-none เสมอ","Depolarize ได้ถึงประมาณ +40 mV","นำไปได้ตลอดความยาว nerve ไม่ลดลง"],"a":0,"e":"PSP: no threshold, graded, summation, no refractory","s":"สไลด์ 85–86","t":"ana"},
{"sec":"PSP vs AP","q":"เหตุใด PSP จึงไม่มี threshold","o":["Post-synaptic terminal ไม่มี voltage-gated Na⁺ channel","Post-synaptic terminal มี K⁺ channel จำนวนมาก","Neurotransmitter จับ receptor ได้ไม่แน่น","PSP เกิดที่ axon hillock เท่านั้น"],"a":0,"e":"ไม่มี voltage-gated Na⁺ channel → depolarize ได้ไม่จำกัด","s":"สไลด์ 85","t":"ana"},
{"sec":"PSP vs AP","q":"Amplitude ของ synaptic potential อยู่ในช่วงใด","o":["100 µV – 10 mV","100–110 mV","0.5–5 mV เท่านั้น","+40 mV"],"a":0,"e":"AP 100–110 mV · PSP 100 µV – 10 mV","s":"สไลด์ 86","t":"rec"},
{"sec":"Inhibition","q":"ใน reflex arc ของ spinal cord interneuron ที่หลั่ง glycine ยับยั้ง motor neuron ของ muscle antagonist เป็นตัวอย่างของข้อใด","o":["Post-synaptic inhibition","Pre-synaptic inhibition","Pre-synaptic facilitation","Electrical synapse"],"a":0,"e":"Reciprocal innervation (direct inhibition)","s":"สไลด์ 87–88","t":"app"},
{"sec":"Inhibition","q":"Pre-synaptic inhibition ทำให้เกิดผลใด","o":["Axon terminal ที่ถูกยับยั้งหลั่ง NT ชนิดกระตุ้นน้อยลง","Post-synaptic neuron เกิด IPSP โดยตรง","EPSP ใหญ่ขึ้น","Ca²⁺ เข้า terminal มากขึ้น"],"a":0,"e":"Indirect inhibition ที่ axo-axonic synapse","s":"สไลด์ 89","t":"ana"},
{"sec":"Facilitation","q":"ใน pre-synaptic facilitation serotonin ทำให้ EPSP ใหญ่ขึ้นโดยกลไกใด","o":["ปิด K⁺ channel ทำให้ Ca²⁺ เข้ามากและหลั่ง NT มาก","เปิด Cl⁻ channel ทำให้ terminal hyperpolarize","ยับยั้ง Ca²⁺ channel ทำให้หลั่ง NT น้อยลง","กระตุ้น enzyme ย่อย NT ใน synaptic cleft"],"a":0,"e":"Close K⁺ channel → ↑Ca²⁺ → ↑exocytosis","s":"สไลด์ 91–92","t":"ana"},
{"sec":"NMJ","q":"Receptor บน motor end plate ที่ ACh ไปจับคือข้อใด","o":["Nicotinic receptor (N1) ซึ่งเป็น ligand-gated Na⁺ channel","Muscarinic receptor (M2) ซึ่งเป็น GPCR","Nicotinic receptor (N2) ที่ autonomic ganglion","GABA-A receptor ซึ่งเป็น Cl⁻ channel"],"a":0,"e":"N1 (muscle)","s":"สไลด์ 96–97","t":"rec"},
{"sec":"NMJ","q":"ข้อใดถูกต้องเกี่ยวกับ end plate potential (EPP)","o":["มีเฉพาะชนิดกระตุ้นและเกิด summation ได้","มีทั้งชนิดกระตุ้นและยับยั้ง","เกิดจาก Cl⁻ ไหลเข้า","ไม่ทำให้ muscle หดตัว"],"a":0,"e":"EPP: excitatory only, summation","s":"สไลด์ 96","t":"rec"},
{"sec":"NMJ","q":"สารใดยับยั้ง nicotinic receptor ที่ NMJ ทำให้ muscle คลายตัว","o":["d-Tubocurarine","Physostigmine","Nicotine","Acetylcholine"],"a":0,"e":"d-tubocurarine blocks nicotinic receptor","s":"สไลด์ 97–98","t":"rec"},
{"sec":"NMJ","q":"Botulinum toxin ทำให้ muscle อ่อนแรงโดยกลไกใด","o":["ยับยั้งการหลั่ง ACh จาก pre-synaptic terminal","ยับยั้ง acetylcholinesterase ใน synaptic cleft","จับและ block nicotinic receptor ที่ end plate","Block voltage-gated Na⁺ channel ของ axon"],"a":0,"e":"Tetanus/botulinum toxin block ACh release","s":"สไลด์ 98","t":"app"},
{"sec":"NMJ","q":"Physostigmine มีผลอย่างไรที่ NMJ","o":["ยับยั้ง acetylcholinesterase ทำให้ ACh อยู่นานขึ้น","ยับยั้งการหลั่ง ACh จาก pre-synaptic terminal","Block nicotinic receptor ที่ motor end plate","Block voltage-gated Ca²⁺ channel ที่ terminal"],"a":0,"e":"AChE inhibitor","s":"สไลด์ 98","t":"app"},
{"sec":"Disease","q":"Myasthenia gravis มีพยาธิสภาพตามข้อใด","o":["Antibody ต่อ nicotinic receptor ทำให้ receptor ลดลง","Antibody ต่อ voltage-gated Ca²⁺ channel ที่ terminal","ขาด ACh ใน vesicle จากการสังเคราะห์ผิดปกติ","Toxin block voltage-gated Na⁺ channel ของ axon"],"a":0,"e":"Receptor ถูก endocytosis และลดลง","s":"สไลด์ 99–100","t":"rec"},
{"sec":"Disease","q":"ผู้ป่วย ptosis · diplopia อ่อนแรงเมื่อใช้งาน muscle เล็ก ๆ บนใบหน้า ควรนึกถึงโรคใด","o":["Myasthenia gravis","Parkinson’s disease","Hydrocephalus","Hyperkalemia"],"a":0,"e":"Ptosis, diplopia = MG","s":"สไลด์ 99, 101","t":"app"},
{"sec":"Disease","q":"Lambert-Eaton myasthenic syndrome ต่างจาก myasthenia gravis อย่างไร","o":["Antibody ต่อ voltage-gated Ca²⁺ channel ทำให้ ACh หลั่งลดลง","Antibody ต่อ nicotinic receptor ทำให้ receptor ลดลง","ขาด acetylcholinesterase ทำให้ ACh ค้างใน cleft","Toxin block Na⁺ channel ทำให้ AP ไม่เกิด"],"a":0,"e":"LEMS = pre-synaptic Ca²⁺ channel","s":"สไลด์ 102","t":"ana"},
{"sec":"Autonomic","q":"Varicosities คืออะไร","o":["ส่วนโป่งคล้ายลูกปัดของปลายประสาทอัตโนมัติที่หลั่ง NT","ส่วนปลายของ motor neuron ที่สร้าง motor end plate","รอยต่อระหว่าง myelin ที่มี Na⁺ channel หนาแน่น","ส่วนยื่นของ dendrite ที่รับ synapse กระตุ้น"],"a":0,"e":"Nerve ending ที่ smooth muscle และ heart","s":"สไลด์ 103","t":"rec"}
];
