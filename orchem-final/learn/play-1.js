/* Orchem Final · Explore play cards: ลากเรียงลำดับ (order) · ลากใส่กล่อง (bins) · หลอดทดลองจำลอง (tube) */
(function(){
"use strict";
const T0="#EEF3F6";
const D={
s09:{
 chi:[{k:"bins",h:"ลากใส่กล่อง: chiral หรือ achiral",sub:"ลากโมเลกุลไปวางในกล่อง หรือแตะโมเลกุลแล้วแตะกล่อง",bins:["chiral","achiral"],items:[
  ["lactic acid","chiral","C2 ต่อ H, OH, CH₃, COOH ต่างกันครบ 4 หมู่"],
  ["2-bromobutane","chiral","C2 ต่อ H, Br, CH₃, C₂H₅"],
  ["propanoic acid","achiral","ไม่มี C ที่ต่อ 4 หมู่ต่างกัน"],
  ["2-bromo-2-methylbutane","achiral","C2 มี CH₃ ซ้ำ 2 หมู่"],
  ["meso-2,3-dibromobutane","achiral","มี C* แต่มีระนาบสมมาตร"],
  ["(2R,3R)-2,3-dibromobutane","chiral","ไม่มีระนาบสมมาตร ซ้อนกับภาพในกระจกไม่ได้"]]}],
 rs:[{k:"order",h:"ลากเรียง priority (CIP) จากมากไปน้อย",sub:"จับแถบ ≡ ลากขึ้นลง หรือใช้ปุ่ม ▲▼ แล้วกดตรวจ",items:["–Br","–OH","–NH₂","–CH₃","–H"],why:"ดูเลขอะตอมของอะตอมที่ต่อตรง: Br 35 > O 8 > N 7 > C 6 > H 1"}]},
s10:{
 comp:[{k:"bins",h:"ลากใส่กล่อง: SN1 · SN2 · E2",sub:"ลากการ์ดไปกล่องที่ใช่ หรือแตะการ์ดแล้วแตะกล่อง",bins:["SN1","SN2","E2"],items:[
  ["CH₃Br + OH⁻","SN2","CH₃ เกะกะน้อยสุด Nu เข้าด้านหลังได้ง่าย"],
  ["(CH₃)₃CBr ใน H₂O อุณหภูมิต่ำ","SN1","3° + Nu อ่อน + protic solvent → ผ่าน C⁺"],
  ["(CH₃)₃CBr + NaOEt","E2","3° + เบสแก่ → E2 91%"],
  ["2-bromopropane + NaOEt","E2","2° + เบสแก่ → E2 79%"],
  ["CH₃CH₂Br + NaOEt","SN2","1° → แทนที่ชนะ SN2 90%"],
  ["rate = k[R–X]","SN1","ขั้นช้าคือ X หลุดเอง"],
  ["inversion of configuration","SN2","backside attack"],
  ["Nu เข้าได้ทั้ง 2 ด้าน","SN1","C⁺ แบนราบ sp²"],
  ["ได้ alkene","E2","base ดึง β-H พร้อม X หลุด"]]}]},
s11:{
 acid:[{k:"order",h:"ลากเรียงความเป็นกรด จากมากไปน้อย",sub:"จับแถบ ≡ ลากขึ้นลง หรือใช้ปุ่ม ▲▼ แล้วกดตรวจ",items:["phenol","CH₃OH","CH₃CH₂OH (1°)","(CH₃)₂CHOH (2°)","(CH₃)₃COH (3°)"],why:"phenol กรดแรงสุด · ใน alcohol: CH₃OH > 1° > 2° > 3° เพราะหมู่ alkyl ให้ e⁻ ทำให้ alkoxide ไม่เสถียร"}],
 sub:[{k:"tube",h:"🧪 หลอดทดลองจำลอง: alcohol · phenol",sub:"เลือกสาร เลือก reagent แล้วกด เติม",
  samples:["t-butanol (3°)","2-propanol (2°)","ethanol (1°)","phenol"],
  reagents:["Lucas (HCl + ZnCl₂)","Na","NaOH(aq)","K₂Cr₂O₇ / H⁺"],
  res:{
   "0|0":{fx:"cloud",t:"ขุ่นทันที ✓",w:"3° เกิด SN1 เร็ว ได้ R–Cl ที่ไม่ละลายน้ำ"},
   "1|0":{fx:"cloud",slow:1,t:"ขุ่นใน 5–10 นาที",w:"2° ช้ากว่า 3°"},
   "2|0":{fx:"none",t:"ไม่ขุ่น (> 15 นาที)",w:"1° แทบไม่เกิดที่อุณหภูมิห้อง"},
   "3|0":{fx:"none",t:"ไม่ขุ่น",w:"Lucas test ใช้แยก alcohol 1° · 2° · 3°"},
   "0|1":{fx:"bub",t:"ฟองก๊าซ H₂ ✓",w:"ROH + Na → RO⁻Na⁺ + H₂"},
   "1|1":{fx:"bub",t:"ฟองก๊าซ H₂ ✓",w:"alcohol เป็นกรดอ่อน ให้ H⁺ กับ Na ได้"},
   "2|1":{fx:"bub",t:"ฟองก๊าซ H₂ ✓",w:"ได้ sodium ethoxide + H₂"},
   "3|1":{fx:"bub",t:"ฟองก๊าซ H₂ ✓",w:"phenol เป็นกรดแรงกว่า alcohol"},
   "0|2":{fx:"none",t:"ไม่เกิดเกลือ",w:"alcohol กรดอ่อนเกินไปสำหรับ NaOH"},
   "1|2":{fx:"none",t:"ไม่เกิดเกลือ",w:"alcohol กรดอ่อนเกินไปสำหรับ NaOH"},
   "2|2":{fx:"none",t:"ไม่เกิดเกลือ",w:"alcohol กรดอ่อนเกินไปสำหรับ NaOH"},
   "3|2":{fx:"clear",t:"ละลายเป็น sodium phenoxide ✓",w:"phenol + NaOH → เกลือที่ละลายน้ำ · ใช้แยก phenol ออกจาก alcohol"},
   "0|3":{fx:"col",col:"#F0A640",t:"ไม่เปลี่ยนสี ✗",w:"3° ไม่มี H บน C–OH จึงไม่ถูก oxidize"},
   "1|3":{fx:"col",col:"#5E9E6E",t:"ส้ม → เขียว ✓ ได้ ketone",w:"2° alcohol → ketone",x:1},
   "2|3":{fx:"col",col:"#5E9E6E",t:"ส้ม → เขียว ✓ ได้ acid",w:"1° alcohol + oxidant แรง → carboxylic acid",x:1},
   "3|3":{fx:"col",col:"#6B4A2E",t:"ได้ quinone",w:"phenol + oxidant → quinone",x:1}},
  start:{3:"#F0A640"}}]},
s12:{
 cn:[{k:"bins",h:"ลากใส่กล่อง: ได้ alcohol ชนิดไหน",sub:"ลากปฏิกิริยาไปกล่องผลิตภัณฑ์ หรือแตะแล้วแตะกล่อง",bins:["1° alcohol","2° alcohol","3° alcohol"],items:[
  ["HCHO + RMgX","1° alcohol","formaldehyde + Grignard → 1°"],
  ["CH₃CHO + RMgX","2° alcohol","aldehyde อื่น + Grignard → 2°"],
  ["acetone + RMgX","3° alcohol","ketone + Grignard → 3°"],
  ["benzaldehyde + RMgX","2° alcohol","aldehyde + Grignard → 2°"],
  ["CH₃CHO + NaBH₄","1° alcohol","aldehyde + hydride → 1°"],
  ["acetone + NaBH₄","2° alcohol","ketone + hydride → 2°"]]}],
 ox:[{k:"tube",h:"🧪 หลอดทดลองจำลอง: aldehyde vs ketone",sub:"เลือกสาร เลือก reagent แล้วกด เติม",
  samples:["acetaldehyde","benzaldehyde","acetone","3-pentanone","ethanol"],
  reagents:["Tollens","Fehling","I₂ / NaOH"],
  res:{
   "0|0":{fx:"mirror",t:"กระจกเงิน ✓",w:"aldehyde ถูก oxidize · Ag⁺ → Ag"},
   "1|0":{fx:"mirror",t:"กระจกเงิน ✓",w:"aldehyde ทุกตัวให้ Tollens บวก"},
   "2|0":{fx:"none",t:"ไม่เปลี่ยน ✗",w:"ketone ไม่ถูก oxidize"},
   "3|0":{fx:"none",t:"ไม่เปลี่ยน ✗",w:"ketone ไม่ถูก oxidize"},
   "4|0":{fx:"none",t:"ไม่เปลี่ยน ✗",w:"Tollens ใช้ทดสอบ aldehyde"},
   "0|1":{fx:"ppt",ppt:"#B5462E",col:"#8FB3DE",t:"ตะกอนแดงอิฐ ✓",w:"aliphatic aldehyde · Cu²⁺ → Cu₂O"},
   "1|1":{fx:"none",t:"ยังฟ้า ✗",w:"aromatic aldehyde ไม่ให้ Fehling"},
   "2|1":{fx:"none",t:"ยังฟ้า ✗",w:"ketone ไม่ให้"},
   "3|1":{fx:"none",t:"ยังฟ้า ✗",w:"ketone ไม่ให้"},
   "4|1":{fx:"none",t:"ยังฟ้า ✗",w:"alcohol ไม่ให้"},
   "0|2":{fx:"ppt",ppt:"#E9C24A",t:"ตะกอนเหลือง CHI₃ ✓",w:"มี CH₃CO–"},
   "1|2":{fx:"none",t:"ไม่มีตะกอน ✗",w:"ไม่มี CH₃CO–"},
   "2|2":{fx:"ppt",ppt:"#E9C24A",t:"ตะกอนเหลือง CHI₃ ✓",w:"acetone = methyl ketone"},
   "3|2":{fx:"none",t:"ไม่มีตะกอน ✗",w:"CH₃CH₂CO– ไม่ใช่ methyl ketone"},
   "4|2":{fx:"ppt",ppt:"#E9C24A",t:"ตะกอนเหลือง CHI₃ ✓",w:"มี CH₃CH(OH)– ถูก oxidize เป็น CH₃CO– ก่อน"}},
  start:{1:"#8FB3DE"}}]},
s13:{
 der:[{k:"order",h:"ลากเรียงความว่องไว จากมากไปน้อย",sub:"จับแถบ ≡ ลากขึ้นลง หรือใช้ปุ่ม ▲▼ แล้วกดตรวจ",items:["acyl chloride","anhydride","ester","amide"],why:"leaving group ดีสุดคือ Cl⁻ · amide เสถียรสุดเพราะ resonance ของ N"}]},
s14:{
 cls:[{k:"bins",h:"ลากใส่กล่อง: 1° · 2° · 3° · 4°",sub:"นับหมู่ C ที่ต่อกับ N · ลากหรือแตะแล้วแตะกล่อง",bins:["1°","2°","3°","4°"],items:[
  ["CH₃NH₂","1°","N ต่อ C 1 หมู่"],
  ["(CH₃)₃C–NH₂","1°","C เป็น 3° แต่ N ต่อ C แค่ 1 หมู่"],
  ["aniline C₆H₅NH₂","1°","N ต่อวง 1 หมู่"],
  ["CH₃NHCH₂CH₃","2°","N ต่อ C 2 หมู่"],
  ["(CH₃)₃N","3°","N ต่อ C 3 หมู่"],
  ["C₆H₅N(CH₃)₂","3°","N ต่อวง 1 + CH₃ 2"],
  ["(CH₃)₄N⁺ Cl⁻","4°","N 4 หมู่ ไม่มี H = quaternary ammonium salt"]]}],
 hno2:[{k:"tube",h:"🧪 หลอดทดลองจำลอง: amine",sub:"เลือก amine เลือก reagent แล้วกด เติม",
  samples:["ethylamine (1°)","aniline (1° aromatic)","dimethylamine (2°)","N,N-dimethylaniline (3°)"],
  reagents:["HNO₂ (NaNO₂ + HCl, 0–5 °C)","Hinsberg (C₆H₅SO₂Cl + NaOH)"],
  res:{
   "0|0":{fx:"bub",t:"ฟองก๊าซ N₂ ✓",w:"alkyldiazonium ไม่เสถียร สลายเป็น N₂ + ของผสม"},
   "1|0":{fx:"clear",t:"ใส · ได้ arenediazonium",w:"เสถียรที่ 0–10 °C · ใช้ทำ azo dye ต่อได้"},
   "2|0":{fx:"layer",lay:"#F2D36B",t:"ชั้นน้ำมันสีเหลือง",w:"N-nitrosoamine ไม่ละลายน้ำ"},
   "3|0":{fx:"none",t:"–NO เข้าที่ para ของวง",w:"3° aromatic → p-nitroso compound"},
   "0|1":{fx:"clear",t:"ละลาย ✓ (1°)",w:"sulfonamide มี H บน N ที่เป็นกรด จึงละลายในเบส"},
   "1|1":{fx:"clear",t:"ละลาย ✓ (1°)",w:"aniline ก็เป็น 1° amine"},
   "2|1":{fx:"ppt",ppt:"#E8E0CE",t:"ตะกอน / ไม่ละลาย (2°)",w:"sulfonamide ไม่มี H บน N"},
   "3|1":{fx:"layer",lay:"#F2E3B8",t:"ไม่เกิดปฏิกิริยา (3°)",w:"ไม่มี H บน N · amine แยกชั้นอยู่"}}}]}
};

const css=`.pl-order{list-style:none;margin:6px 0 0;padding:0;display:grid;gap:8px}
.pl-order li{display:flex;align-items:center;gap:10px;background:var(--surface,#fff);border:1.5px solid var(--line);border-radius:12px;padding:8px 10px;touch-action:none;user-select:none;-webkit-user-select:none;transition:border-color .2s,background .2s}
.pl-order li.drag{box-shadow:0 8px 22px rgba(60,40,20,.18);border-color:var(--acc);position:relative;z-index:3}
.pl-order li .hd{cursor:grab;color:var(--muted);font-size:20px;line-height:1;padding:4px 6px}
.pl-order li .nm{flex:1;font-weight:600;overflow-wrap:anywhere}
.pl-order li .no{font:700 13px/1 var(--font-mono,monospace);color:var(--acc);min-width:20px}
.pl-order li button{font:inherit;font-size:14px;border:1px solid var(--line);background:var(--bg);border-radius:8px;width:34px;height:34px;cursor:pointer;color:var(--ink)}
.pl-order li.ok{border-color:var(--ok);background:var(--ok-soft)}.pl-order li.ng{border-color:var(--bad);background:var(--bad-soft)}
.pl-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;align-items:center}
.pl-row .pri,.pl-btn{font:600 15px/1 var(--font-body,inherit);border:1.5px solid var(--acc);border-radius:999px;padding:10px 16px;cursor:pointer;min-height:42px;background:var(--surface,#fff);color:var(--acc)}
.pl-row .pri{background:var(--acc);color:#fff}
.pl-msg{margin:10px 0 0;font-size:15px;line-height:1.6}
.pl-pool{display:flex;flex-wrap:wrap;gap:8px;min-height:46px;padding:8px;border:1.5px dashed var(--line);border-radius:12px;margin-top:6px}
.pl-chip{font:600 15px/1.3 var(--font-body,inherit);background:var(--surface,#fff);border:1.5px solid var(--line);border-radius:10px;padding:8px 12px;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;color:var(--ink);text-align:left}
.pl-chip.sel{border-color:var(--acc);box-shadow:0 0 0 3px color-mix(in srgb,var(--acc) 25%,transparent)}
.pl-chip.ng{animation:plshake .45s;border-color:var(--bad)}
.pl-chip.ok{border-color:var(--ok);background:var(--ok-soft);cursor:default}
@keyframes plshake{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}
.pl-bins{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-top:12px}
.pl-bin{border:2px solid var(--line);border-radius:14px;padding:8px;min-height:110px;background:color-mix(in srgb,var(--acc) 4%,var(--surface,#fff));transition:border-color .15s,background .15s}
.pl-bin h4{margin:0 0 6px;font-size:16px;color:var(--acc)}
.pl-bin.over{border-color:var(--acc);background:color-mix(in srgb,var(--acc) 12%,var(--surface,#fff))}
.pl-bin .pl-chip{display:block;width:100%;margin-top:6px;font-size:14px}
.pl-ghost{position:fixed;z-index:999;pointer-events:none;opacity:.92;transform:translate(-50%,-50%) rotate(-2deg);box-shadow:0 10px 24px rgba(60,40,20,.25)}
.pl-tube{display:grid;grid-template-columns:minmax(0,1fr) 160px;gap:14px;align-items:start}
@media(max-width:560px){.pl-tube{grid-template-columns:1fr}}
.pl-tube h5{margin:10px 0 6px;font-size:14px;color:var(--muted)}
.pl-seg{display:flex;flex-wrap:wrap;gap:6px}
.pl-seg button{font:inherit;font-size:14.5px;border:1.5px solid var(--line);background:var(--surface,#fff);color:var(--ink);border-radius:999px;padding:7px 12px;cursor:pointer;min-height:38px}
.pl-seg button[aria-pressed="true"]{background:var(--acc);border-color:var(--acc);color:#fff}
.pl-seg button.done::after{content:" ✓";opacity:.7}
.pl-tv{text-align:center}.pl-tv svg{width:150px;height:auto;display:block;margin:0 auto}
.pl-tv .liq{transition:fill .9s ease}.pl-tv .fade{transition:opacity .9s ease}
.pl-res{font-weight:700;margin:6px 0 2px}.pl-why{font-size:14.5px;color:var(--muted);margin:0}
.pl-x{font-size:12px;font-weight:600;color:#7A5A00;background:#FFF3D1;border-radius:6px;padding:1px 6px;margin-left:4px}
.pl-cnt{font-size:13px;color:var(--muted);margin-top:8px}`;
function addCss(){if(document.getElementById("pl-css"))return;const s=document.createElement("style");s.id="pl-css";s.textContent=css;document.head.appendChild(s)}
const shuffle=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[b[i],b[j]]=[b[j],b[i]]}return b};

function order(el,p){
  const ul=document.createElement("ol");ul.className="pl-order";
  const row=t=>{const li=document.createElement("li");li.dataset.v=t;li.innerHTML=`<span class="hd" aria-hidden="true">≡</span><span class="no"></span><span class="nm"></span><button type="button" class="up" aria-label="เลื่อนขึ้น">▲</button><button type="button" class="dn" aria-label="เลื่อนลง">▼</button>`;li.querySelector(".nm").textContent=t;return li};
  const msg=document.createElement("p");msg.className="pl-msg";
  const num=()=>[...ul.children].forEach((li,i)=>li.querySelector(".no").textContent=i+1);
  const clear=()=>{[...ul.children].forEach(li=>li.classList.remove("ok","ng"));msg.textContent=""};
  function deal(){ul.innerHTML="";let o;do{o=shuffle(p.items)}while(o.join()===p.items.join());o.forEach(t=>ul.appendChild(row(t)));num();clear()}
  ul.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const li=b.closest("li");
    if(b.classList.contains("up")&&li.previousElementSibling)ul.insertBefore(li,li.previousElementSibling);
    if(b.classList.contains("dn")&&li.nextElementSibling)ul.insertBefore(li.nextElementSibling,li);num();clear()});
  let drag=null;
  ul.addEventListener("pointerdown",e=>{if(e.target.closest("button"))return;const li=e.target.closest("li");if(!li)return;
    drag={li,y:e.clientY};li.classList.add("drag");li.setPointerCapture(e.pointerId);clear();e.preventDefault()});
  ul.addEventListener("pointermove",e=>{if(!drag)return;const li=drag.li;let dy=e.clientY-drag.y;
    const prev=li.previousElementSibling,next=li.nextElementSibling;
    if(next&&dy>next.offsetHeight/2+4){ul.insertBefore(next,li);drag.y+=next.offsetHeight+8;dy=e.clientY-drag.y}
    else if(prev&&dy<-(prev.offsetHeight/2+4)){ul.insertBefore(li,prev);drag.y-=prev.offsetHeight+8;dy=e.clientY-drag.y}
    li.style.transform=`translateY(${dy}px)`;num()});
  const end=()=>{if(!drag)return;drag.li.classList.remove("drag");drag.li.style.transform="";drag=null;num()};
  ul.addEventListener("pointerup",end);ul.addEventListener("pointercancel",end);
  const bar=document.createElement("div");bar.className="pl-row";
  bar.innerHTML=`<button type="button" class="pri">ตรวจคำตอบ</button><button type="button" class="pl-btn">สุ่มใหม่</button>`;
  bar.querySelector(".pri").onclick=()=>{let ok=0;[...ul.children].forEach((li,i)=>{const r=li.dataset.v===p.items[i];li.classList.toggle("ok",r);li.classList.toggle("ng",!r);ok+=r});
    msg.innerHTML=ok===p.items.length?`<b style="color:var(--ok)">ถูกทั้งหมด ✓</b> ${p.why}`:`<b style="color:var(--bad)">ถูก ${ok}/${p.items.length}</b> · ลองสลับแถวสีแดงแล้วตรวจอีกครั้ง`};
  bar.querySelector(".pl-btn").onclick=deal;
  el.append(ul,bar,msg);deal();
}

function bins(el,p){
  const pool=document.createElement("div");pool.className="pl-pool";
  const grid=document.createElement("div");grid.className="pl-bins";
  grid.innerHTML=p.bins.map(b=>`<div class="pl-bin" data-b="${b}"><h4>${b}</h4></div>`).join("");
  const msg=document.createElement("p");msg.className="pl-msg";
  const bar=document.createElement("div");bar.className="pl-row";bar.innerHTML=`<button type="button" class="pl-btn">เริ่มใหม่</button>`;
  let sel=null,ok=0,tries=0;
  function deal(){pool.innerHTML="";grid.querySelectorAll(".pl-chip").forEach(c=>c.remove());ok=0;tries=0;sel=null;msg.textContent=`วางให้ครบ ${p.items.length} ใบ`;
    shuffle(p.items).forEach(it=>{const c=document.createElement("button");c.type="button";c.className="pl-chip";c.textContent=it[0];c._it=it;pool.appendChild(c)})}
  function drop(c,bin){if(!bin)return;tries++;const it=c._it;
    if(it[1]===bin.dataset.b){c.classList.remove("sel");c.classList.add("ok");c.disabled=true;bin.appendChild(c);ok++;
      msg.innerHTML=`<b style="color:var(--ok)">✓ ${it[0]}</b> → ${it[1]} · ${it[2]}`+(ok===p.items.length?` <br><b>ครบแล้ว!</b> วางผิด ${tries-ok} ครั้ง`:"")}
    else{c.classList.remove("ng");void c.offsetWidth;c.classList.add("ng");msg.innerHTML=`<b style="color:var(--bad)">✗ ยังไม่ใช่ ${bin.dataset.b}</b> · ลองคิดใหม่`}
    sel=null;pool.querySelectorAll(".sel").forEach(x=>x.classList.remove("sel"))}
  let g=null;
  pool.addEventListener("pointerdown",e=>{const c=e.target.closest(".pl-chip");if(!c||c.disabled)return;
    g={c,x:e.clientX,y:e.clientY,moved:false,gh:null};c.setPointerCapture(e.pointerId)});
  pool.addEventListener("pointermove",e=>{if(!g)return;if(!g.moved&&Math.hypot(e.clientX-g.x,e.clientY-g.y)<8)return;
    if(!g.moved){g.moved=true;g.gh=g.c.cloneNode(true);g.gh.classList.add("pl-ghost");document.body.appendChild(g.gh);g.c.style.opacity=".35"}
    g.gh.style.left=e.clientX+"px";g.gh.style.top=e.clientY+"px";
    const b=document.elementFromPoint(e.clientX,e.clientY);grid.querySelectorAll(".pl-bin").forEach(x=>x.classList.toggle("over",!!b&&x.contains(b)))});
  const up=e=>{if(!g)return;const {c,moved,gh}=g;g=null;c.style.opacity="";grid.querySelectorAll(".over").forEach(x=>x.classList.remove("over"));
    if(moved){gh.remove();const b=document.elementFromPoint(e.clientX,e.clientY);drop(c,b&&b.closest(".pl-bin"))}
    else{const was=c.classList.contains("sel");pool.querySelectorAll(".sel").forEach(x=>x.classList.remove("sel"));if(!was){c.classList.add("sel");sel=c;msg.textContent="แตะกล่องที่ใช่"}else sel=null}};
  pool.addEventListener("pointerup",up);pool.addEventListener("pointercancel",e=>{if(g&&g.gh)g.gh.remove();if(g)g.c.style.opacity="";g=null});
  grid.addEventListener("click",e=>{const b=e.target.closest(".pl-bin");if(b&&sel)drop(sel,b)});
  bar.querySelector(".pl-btn").onclick=deal;
  el.append(pool,grid,bar,msg);deal();
}

function tube(el,p){
  let si=0,ri=0;const seen=new Set();
  el.innerHTML=`<div class="pl-tube"><div><h5>สาร</h5><div class="pl-seg pl-s"></div><h5>Reagent</h5><div class="pl-seg pl-r"></div>
   <div class="pl-row"><button type="button" class="pri">เติม</button><button type="button" class="pl-btn">ล้างหลอด</button></div>
   <p class="pl-res" aria-live="polite"></p><p class="pl-why"></p><p class="pl-cnt"></p></div><div class="pl-tv"></div></div>`;
  const S=el.querySelector(".pl-s"),R=el.querySelector(".pl-r"),tv=el.querySelector(".pl-tv"),res=el.querySelector(".pl-res"),why=el.querySelector(".pl-why"),cnt=el.querySelector(".pl-cnt");
  S.innerHTML=p.samples.map((s,i)=>`<button type="button" data-i="${i}">${s}</button>`).join("");
  R.innerHTML=p.reagents.map((s,i)=>`<button type="button" data-i="${i}">${s}</button>`).join("");
  const total=p.samples.length*p.reagents.length;
  const base=()=>(p.start&&p.start[ri])||T0;
  function draw(){const b=150;tv.innerHTML=`<svg viewBox="0 0 120 220" aria-hidden="true">
    <path class="liq" d="M38 110 V${b+20} A22 22 0 0 0 82 ${b+20} V110 Z" style="fill:${base()};opacity:.9"/>
    <rect class="fade lay" x="38" y="92" width="44" height="18" style="fill:#F2D36B;opacity:0"/>
    <path class="fade cloud" d="M38 112 V${b+20} A22 22 0 0 0 82 ${b+20} V112 Z" style="fill:#D9D2C4;opacity:0"/>
    <path class="fade mir" d="M37 106 V${b+20} A23 23 0 0 0 83 ${b+20} V106" style="fill:none;stroke:#9AA3AE;stroke-width:6;opacity:0"/>
    <path class="fade ppt" d="M40 ${b+30} A20 20 0 0 0 80 ${b+30} Q60 ${b+16} 40 ${b+30} Z" style="fill:#B5462E;opacity:0"/>
    <g class="bubs"></g>
    <path d="M36 30 V${b+20} A24 24 0 0 0 84 ${b+20} V30" class="bd" style="fill:none;stroke:var(--ink);stroke-width:2.6"/><line x1="30" y1="30" x2="90" y2="30" style="stroke:var(--ink);stroke-width:2.6"/></svg>`;res.textContent="";why.textContent=""}
  function mark(){S.querySelectorAll("button").forEach((b,i)=>{b.setAttribute("aria-pressed",String(i===si))});R.querySelectorAll("button").forEach((b,i)=>{b.setAttribute("aria-pressed",String(i===ri));b.classList.toggle("done",seen.has(si+"|"+i))});
    cnt.textContent=`ลองแล้ว ${seen.size}/${total} คู่`}
  function pour(){const r=p.res[si+"|"+ri];if(!r)return;draw();const svg=tv.querySelector("svg"),$=q=>svg.querySelector(q);
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      if(r.col)$(".liq").style.fill=r.col;
      if(r.fx==="cloud"){$(".cloud").style.transitionDuration=r.slow?"2.6s":".6s";$(".cloud").style.opacity=.9}
      if(r.fx==="ppt"){$(".ppt").style.fill=r.ppt;$(".ppt").style.opacity=1}
      if(r.fx==="mirror")$(".mir").style.opacity=1;
      if(r.fx==="layer"){$(".lay").style.fill=r.lay||"#F2D36B";$(".lay").style.opacity=.9}
      if(r.fx==="clear")$(".liq").style.fill="#F7FAFC";
      if(r.fx==="bub"){let h="";for(let k=0;k<7;k++){const x=46+(k*5)%28,dl=(k*.3).toFixed(2);h+=`<circle cx="${x}" cy="170" r="${2.5+(k%3)}" style="fill:#fff;stroke:#7d8a96;stroke-width:1.2"><animate attributeName="cy" values="172;112" dur="1.5s" begin="${dl}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0" dur="1.5s" begin="${dl}s" repeatCount="indefinite"/></circle>`}$(".bubs").innerHTML=h}
    }));
    res.innerHTML=`${p.samples[si]} + ${p.reagents[ri]}: <span style="color:${/✗|ไม่/.test(r.t)?"var(--bad)":"var(--ok)"}">${r.t}</span>${r.x?'<span class="pl-x">ข้อมูลเสริม</span>':""}`;why.textContent=r.w;
    seen.add(si+"|"+ri);mark()}
  S.onclick=e=>{const b=e.target.closest("button");if(!b)return;si=+b.dataset.i;draw();mark()};
  R.onclick=e=>{const b=e.target.closest("button");if(!b)return;ri=+b.dataset.i;draw();mark()};
  el.querySelector(".pri").onclick=pour;el.querySelector(".pl-btn").onclick=()=>{draw();mark()};
  draw();mark();
}
window.PLAY={data:D,get:(pid,sid)=>((D[pid]||{})[sid])||[],mount(el,p){addCss();if(p.k==="order")order(el,p);else if(p.k==="bins")bins(el,p);else tube(el,p)}};
})();
