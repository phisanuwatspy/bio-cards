/* world-find-1 · "หาให้เจอ": แตะหาคำตอบในฉาก · ต้นฉบับ: src/world/
   FIND.open(บท,ฉาก) เล่นฉากเดียว · FIND.quick() สุ่ม 5 จุดจากทุกบท · FIND.home() แต่งหน้าแรก
   ข้อ = [สิ่งที่ให้หา, คำตอบ, คำอธิบาย, [สีของชิ้นส่วน], ขอบเขต(x,y,f)?]  รู้ว่าแตะโดนไหมจากสีพิกเซล จึงใช้ได้กับภาพที่ขยับ
   f = ตำแหน่งแนวตั้ง 0–1 ของภาพ · ผิด/ขอดูเฉลย → เข้าชุดทบทวน (RC.put) */
(function(){
"use strict";
const B1="EBD8B4",CT="BFDDE9",ax=Math.abs,hy=Math.hypot,T1=(x,y,f)=>f<.333,T2=(x,y,f)=>f>=.333&&f<.667,T3=(x,y,f)=>f>=.667;
const Q={
c26:[
 [[.52,1.02],["กระดูกที่ป้องกันสมอง","Skull","กะโหลกหุ้มสมองไว้ทั้งก้อน",["F3E0BC"],(x,y)=>y<-.72],["กระดูกที่ป้องกันหัวใจและปอด","Rib cage","ซี่โครงโอบรอบช่องอก",["F3E0BC"],(x,y)=>y>-.62&&y<-.2&&ax(x)<.21],["long bone ที่ต้นขา","Femur","กระดูกยาวที่ใช้เป็นตัวอย่างของบทนี้",["F3E0BC"],(x,y)=>y>.11&&y<.42&&ax(x)>.06&&ax(x)<.2]],
 [[.5,1.05],["โพรงที่เก็บ yellow marrow ในผู้ใหญ่","Medullary cavity","โพรงยาวกลาง diaphysis",["E8A73C"]],["ส่วนปลายของ long bone","Epiphysis","ข้างในเป็น spongy bone",["F3E0BC","BB945F"],(x,y)=>ax(y)>.64],["ลำตัวของ long bone","Diaphysis","ผนังเป็น compact bone หนา",["F3E0BC"],(x,y)=>ax(y)<.5]],
 [[1.5,1.2],["หน่วยวงรอบที่เรียงกันแน่นใน compact bone","Osteon","แต่ละวงคือ osteon ที่ถูกตัดขวาง",["F3E0BC","DDBB85"]],["ช่องกลางที่หลอดเลือดและเส้นประสาทผ่าน","Central canal","เรียกอีกชื่อว่า Haversian canal",["3A1D1A"]]],
 [[1.04,1.04],["ช่องที่มีหลอดเลือดและเส้นประสาทของ osteon","Central canal","ส่งเลือดเลี้ยงทั้ง osteon",["3A1D1A","D9453F","4F79D8","F2C94C"]],["ช่องเล็กที่ osteocyte อาศัยอยู่","Lacuna","กระจายอยู่ระหว่าง lamellae",["5B3E1E","8FD6E8"]],["แผ่นเนื้อกระดูกที่ซ้อนเป็นวง","Lamellae","ซ้อนรอบ central canal เหมือนวงปีไม้",["F3E0BC","DDBB85"]]],
 [[1.7,1.1],["ศูนย์สั่งการที่เก็บ DNA ของเซลล์","Nucleus","osteocyte เป็นเซลล์ที่ยังมีชีวิตในกระดูก",["3B6FB5"]],["แขนที่ยื่นไปคุยกับเซลล์ข้างเคียง","Cell process","ยื่นไปตาม canaliculi",["8FD6E8"],(x,y)=>x*x/.6+y*y/.1>1.2],["เนื้อแข็งที่ล้อมเซลล์ไว้","Bone matrix","collagen ให้ความเหนียว hydroxyapatite ให้ความแข็ง",["DDBB85"]]]],
c27:[
 [[.52,1.02],["ข้อที่ขยับได้มากที่สุด","Shoulder","คล่องมาก จึงหลุดง่ายกว่าข้ออื่น",["FFCF4A"],(x,y)=>y<-.5&&ax(x)>.15],["ข้อ ball and socket ที่ขา","Hip","เบ้าลึก จึงมั่นคงกว่าไหล่",["FFCF4A"],(x,y)=>ax(y)<.12&&ax(x)>.08&&ax(x)<.24],["ข้อที่มี meniscus รองรับแรง","Knee","มี meniscus และ cruciate ligament ช่วย",["FFCF4A"],(x,y)=>y>.33&&y<.53]],
 [[1.3,1.2],["cartilage ที่หุ้มปลายกระดูกในข้อ","Hyaline cartilage","ผิวเรียบ ลดแรงเสียดทาน",null,T1],["cartilage ที่อยู่ในใบหูและ epiglottis","Elastic cartilage","มี elastin fiber มาก งอแล้วคืนรูป",null,T2],["cartilage ที่รับแรงกดในหมอนรองกระดูก","Fibrocartilage","collagen หนาแน่น ทนแรงกดและแรงกระแทก",null,T3]],
 [[1.22,1],["รอยต่อระหว่าง frontal กับ parietal","Coronal suture","ภาพนี้มองจากด้านบน หน้าผากอยู่ทางซ้าย",["7B5426"],(x,y)=>x<-.3&&(ax(y)>.06||x<-.45)],["รอยต่อระหว่าง parietal สองข้าง","Sagittal suture","วิ่งตามแนวกลางศีรษะ",["7B5426"],(x,y)=>x>-.43&&x<.53&&ax(y)<.08],["รอยต่อที่ติดกับ occipital","Lambdoid suture","อยู่ด้านหลัง รูปคล้ายตัว V",["7B5426"],(x)=>x>.55]],
 [[1.12,1.1],["แผ่นที่รับแรงกดระหว่างกระดูกสันหลัง","Intervertebral disc","เป็น fibrocartilage",[CT,"7FB2C9","5E9FC0"]],["ส่วนของกระดูกสันหลังที่รับน้ำหนัก","Vertebral body","ก้อนใหญ่ด้านหน้า",[B1]],["เส้นประสาทที่วิ่งในช่องหลัง vertebral body","Spinal cord","vertebra ช่วยป้องกันไว้",["F0D27A","C79A3A"]]],
 [[1,.95],["ของเหลวที่หล่อลื่นข้อ","Synovial fluid","ลดแรงเสียดทานและเลี้ยง cartilage",["F3D98B"]],["เยื่อที่สร้าง synovial fluid","Synovial membrane","บุด้านในของ capsule",["E58B84"]],["ผิวลื่นที่หุ้มปลายกระดูก","Articular cartilage","เป็น hyaline cartilage",[CT]],["เปลือกนอกที่ห่อข้อไว้","Articular capsule","ยึดกระดูกสองท่อนเข้าด้วยกัน",["E9E2D2"]]],
 [[1.35,1.2],["หัวกลมที่หมุนอยู่ในเบ้า","Femoral head","ส่วน ball ของข้อสะโพก",[B1],(x,y)=>hy(x,y)<.47],["เบ้าที่รับหัวกระดูก","Acetabulum","ส่วน socket อยู่บน pelvis",["8B6A3E",CT],(x,y)=>hy(x,y)>.49],["กระดูกเชิงกราน","Pelvis","ยึดเบ้าของข้อสะโพก",["D3B584"]]],
 [[1.05,1.05],["แผ่นรองรูปเสี้ยวที่รับแรงกระแทก","Meniscus","เป็น fibrocartilage",["6FB0CC"]],["ligament ที่ไขว้กันกลางข้อ","Cruciate ligament","กันกระดูกเลื่อนไปหน้าและหลัง",["D9CDB4","F3EBDB"]],["ligament ที่ขนาบด้านข้างเข่า","Collateral ligament","กันเข่าเบี่ยงออกด้านข้าง",["E9E2D2"]]]],
c28:[
 [[1.3,1.2],["กล้ามเนื้อที่สั่งให้ขยับได้ตามใจ","Skeletal muscle","มีลาย และมีหลาย nucleus อยู่ริมเซลล์",null,T1],["กล้ามเนื้อที่มีแค่ในหัวใจ","Cardiac muscle","มีลาย แตกแขนง และมี intercalated disc",null,T2],["กล้ามเนื้อที่ไม่มีลาย","Smooth muscle","ไม่มี sarcomere จึงมองไม่เห็นลาย",null,T3]],
 [[1.55,1],["filament ที่มีหัวยื่นออกไปจับ actin","Thick filament","ทำจาก myosin",["E8656B","F29A98"]],["filament ที่มี troponin อยู่บนสาย","Thin filament","ทำจาก actin, tropomyosin และ troponin",["7FC4E8"]],["เส้นที่เป็นขอบของ sarcomere","Z line","sarcomere หนึ่งหน่วยคือจาก Z ถึง Z",["F5D06B"]]],
 [[1,1.05],["ถุงที่เก็บ ACh ไว้รอปล่อย","Synaptic vesicle","Ca²⁺ เข้าปลายประสาทแล้วถุงจึงปล่อย ACh",["FFF3D2","2E9E7E","A9771A"]],["ตัวรับที่ ACh มาจับ","Nicotinic ACh receptor","อยู่บนสันของ motor end plate",["6B4FC0"]],["ช่องว่างที่ ACh ต้องแพร่ข้าม","Synaptic cleft","มี acetylcholinesterase คอยสลาย ACh",null,(x,y)=>y>.17&&y<.33&&ax(x)<.8]],
 [[1.25,1],["ท่อที่พา action potential ลงลึกใน fiber","T-tubule","เยื่อเซลล์ที่บุ๋มลงไปข้างใน",["9ED7EE","2C6F93"]],["ถุงที่เก็บและปล่อย Ca²⁺","Sarcoplasmic reticulum","ปล่อย Ca²⁺ ผ่าน ryanodine receptor",["C9B3EC","B79BE0","6C4A9E","F2B632"]],["ส่วนที่หดตัวเมื่อได้รับ Ca²⁺","Myofibril","Ca²⁺ จับ troponin C แล้วเริ่มหด",["B4504D","893336"]]],
 [[1.6,1],["ส่วนที่หดสั้นและออกแรง","Muscle belly","แรงมากขึ้นเมื่อเรียก motor unit เพิ่ม",["CE544E","8E2A2C"]],["ส่วนที่ส่งแรงจากกล้ามเนื้อไปกระดูก","Tendon","เป็น connective tissue เหนียว",["E9E2D2"]],["กระดูกที่ถูกดึงให้ยกขึ้น","ปลายแขน","กล้ามเนื้อหดแล้วดึงกระดูกหมุนรอบข้อศอก",[B1],(x)=>x>.72]],
 [[1.3,1.2],["fiber ที่ทนล้า มี mitochondria มาก","Slow oxidative fiber","สีแดงเข้มเพราะ myoglobin มาก",["A5343C","5C1220"]],["fiber ที่เร็วแต่ล้าง่าย","Fast glycolytic fiber","สีซีดเพราะ myoglobin น้อย",["F0BDB0"]],["หลอดเลือดฝอยที่ส่ง O₂ ให้ fiber","Capillary","fiber ที่ใช้ O₂ มากต้องมี capillary มาก",["D5433F"]]],
 [[1.2,1],["ศูนย์สั่งการที่มีอันเดียวกลางเซลล์","Nucleus","smooth muscle มี nucleus เดียวต่อเซลล์",["5B3F92"]],["ตัวเซลล์รูปกระสวย","Smooth muscle cell","หดได้นานโดยใช้พลังงานน้อย",["E09A8E","D98B80"]]],
 [[1.2,1],["รอยต่อที่ส่งไฟฟ้าถึงเซลล์ถัดไป","Intercalated disc","มี gap junction เซลล์จึงบีบพร้อมกัน",["5A1420"]],["ลายที่เกิดจาก sarcomere","Striation","cardiac มีลายเหมือน skeletal",["AC4642"]],["ศูนย์สั่งการที่อยู่กลางเซลล์","Nucleus","cardiac มักมี 1 nucleus อยู่กลางเซลล์",["5B3F92"]]]],
c29:[
 [[1.3,1.1],["เซลล์ที่ขน O₂ และไม่มี nucleus","Red blood cell","ข้างในเต็มไปด้วย hemoglobin",["D5433F","B22F31"]],["รอยบุ๋มที่เพิ่มพื้นที่ผิวของเซลล์","ส่วนเว้ากลาง RBC","รูป biconcave ช่วยแลกแก๊สและยืดหยุ่น",["B22F31"]]],
 [[1,1.15],["ชั้นที่เป็นน้ำและโปรตีน","Plasma","ราว 55% ของเลือด",["F1CB62"]],["ชั้นบางที่มี WBC และ platelet","Buffy coat","น้อยกว่า 1% ของเลือด",["F7F1E6"]],["ชั้นที่ใช้วัด hematocrit","Red blood cells","หนักที่สุด จึงตกลงก้นหลอด",["A91F2B"]]],
 [[1.15,1],["โปรตีนที่มีมากที่สุด คอยดึงน้ำไว้ในหลอดเลือด","Albumin","ตับเป็นผู้สร้าง",["D9782F"]],["โปรตีนรูป Y ที่ช่วยป้องกันเชื้อ","Gamma globulin","คือ antibody",["3E63B8"]],["โปรตีนที่จะกลายเป็นเส้นใยตอนเลือดแข็งตัว","Fibrinogen","thrombin เปลี่ยนให้เป็น fibrin",["8E4BA5","7A3E8E"]]],
 [[1.3,1.1],["เซลล์ยักษ์ที่แตกตัวเป็น platelet","Megakaryocyte","platelet คือชิ้นส่วนของเซลล์นี้",["DDA9C6","6A4A9C"]],["เซลล์ต้นกำเนิดของเม็ดเลือดทุกชนิด","Hematopoietic stem cell","ในภาพคือเซลล์ม่วงเข้มที่ nucleus ใหญ่",["C7B3E6","46307E"]],["เซลล์แดงที่ไม่มี nucleus แล้ว","Red blood cell","พร้อมออกไปในกระแสเลือด",["D5433F","B22F31"]]],
 [[1.35,1.2],["ป้ายที่บอกว่าเป็นหมู่ A","Antigen A","เป็นน้ำตาลบนผิว RBC",["FFD45A"]],["antibody ที่จะจับกับเลือดหมู่ B","Anti-B","คนหมู่ A มี anti-B อยู่ใน plasma",["8FC0FF"]]],
 [[1.45,1.25],["WBC ที่มีมากที่สุด","Neutrophil","nucleus หลายกลีบ เก็บกินแบคทีเรีย",["EBD6E6","5B3F92"]],["WBC ที่สร้างภูมิคุ้มกันแบบจำเพาะ","Lymphocyte","nucleus กลมใหญ่เกือบเต็มเซลล์",["A9C3EC","4E3A94"]],["WBC ที่ใหญ่ที่สุด","Monocyte","เข้าเนื้อเยื่อแล้วกลายเป็น macrophage",["BFC7DE","66489A"]],["WBC ที่ช่วยสู้พยาธิ","Eosinophil","granule สีแดง nucleus สองกลีบ",["F4CFC4","E2553F","5A3A7E"]],["WBC ที่ปล่อย histamine และ heparin","Basophil","granule สีเข้มจนบัง nucleus",["D9CFEA","33246B","7D68B5"]]],
 [[1.35,1.1],["โปรตีนรูป Y ที่จำเชื้อได้","Antibody","plasma cell เป็นผู้สร้าง",["FFD45A"]],["ส่วนบนผิวเชื้อที่ antibody มาจับ","Antigen","จับกันแบบจำเพาะ",["C9F09A"]],["เชื้อที่กำลังถูกล้อม","Bacteria","ถูกจับแล้ว phagocyte กินได้ง่ายขึ้น",["5FA548","2F6A25","D9F2C0"]]],
 [[1.35,1.1],["ชิ้นส่วนเซลล์ที่มาอุดรอยแตก","Platelet","เกาะแล้วเรียก platelet ตัวอื่นมาเพิ่ม",["C9A7E8","8A62BC","7D55AE"]],["เยื่อบุที่ปกติกันไม่ให้ platelet เกาะ","Endothelium","ฉีกขาดเมื่อไร ห้ามเลือดก็เริ่ม",["F3A79B","5B3F92"]],["ชั้นที่มี collagen ให้ platelet เกาะ","Collagen ใต้ endothelium","โผล่ออกมาเมื่อผนังหลอดเลือดแตก",["E8B9A6","C98D78"]]],
 [[1.35,1.1],["เส้นใยที่สานเป็นตาข่าย","Fibrin","thrombin สร้างจาก fibrinogen",["F8E9C6","A98647"]],["เซลล์ที่ติดอยู่ในตาข่าย","Red blood cell","ทำให้ลิ่มเลือดเป็นสีแดง",["D5433F","B22F31"]],["ชิ้นส่วนเซลล์ที่ช่วยยึดตาข่าย","Platelet","เป็นพื้นผิวให้ clotting factor ทำงานด้วย",["C9A7E8","8A62BC","7D55AE"]]],
 [[1.35,1.1],["เอนไซม์ที่ตัดเส้นใย","Plasmin","เปลี่ยนมาจาก plasminogen",["59D6A8","13785A"]],["เส้นใยที่กำลังถูกสลาย","Fibrin","ถูกตัดแล้วลิ่มเลือดจะค่อยๆ หาย",["F8E9C6","A98647"]]]]};

const LS={get(k,d){try{const v=localStorage.getItem("ap2-"+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("ap2-"+k,JSON.stringify(v))}catch(e){}}};
const day=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5)},$=(s,r)=>(r||document).querySelector(s);
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const red=()=>matchMedia("(prefers-reduced-motion: reduce)").matches||localStorage.getItem("ap2-hp-motion")==="0";
const got=()=>LS.get("fg",{}),count=id=>{const g=got();return Q[id].filter((q,i)=>g[id+"-"+i]).length},name=(id,i)=>WORLD.W[id].s[i].n;

/* ---------- ภาพ ---------- */
function draw(c,id,i,k){const w=c.clientWidth,h=c.clientHeight,[X,Y]=Q[id][i][0],s=Math.min(w/2/X,h/2/Y);WORLD.still(c,id,i,{k,s});return s;}
const rgb=h=>[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4),16)];
/* แผนที่พิกเซลของชิ้นส่วน: 1 = ใช่ */
function mask(D,W,H,q,s,d){const cs=q[3]&&q[3].map(rgb),r=q[4],m=new Uint8Array(W*H);let n=0;for(let y=0,p=0;y<H;y++)for(let x=0;x<W;x++,p++){if(cs){const o=p*4,a=D[o],b=D[o+1],c=D[o+2];let ok=0;for(const e of cs)if(Math.abs(a-e[0])<5&&Math.abs(b-e[1])<5&&Math.abs(c-e[2])<5){ok=1;break;}if(!ok)continue;}
  if(r&&!r((x-W/2)/d/s,(y-H/2)/d/s,y/H))continue;m[p]=1;n++;}return {m,n};}
const near=(M,W,H,x,y,R)=>{for(let b=Math.max(0,y-R|0);b<=Math.min(H-1,y+R);b++)for(let a=Math.max(0,x-R|0);a<=Math.min(W-1,x+R);a++)if(M[b*W+a]&&(a-x)**2+(b-y)**2<=R*R)return true;return false;};

/* ---------- เสียงสั้นตอนตอบ ---------- */
let ac=null;const snd=()=>LS.get("fg-snd",1);
function tone(fs,v,len){if(!snd())return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();fs.forEach((f,i)=>{const t=ac.currentTime+i*.07,o=ac.createOscillator(),g=ac.createGain();o.type="triangle";o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0005,t+len);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+len+.02);});}catch(e){}}

/* ---------- หน้าจอเกม ---------- */
const IC={x:'<path d="M6 6l12 12M18 6 6 18"/>',on:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',off:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5"/>',aim:'<circle cx="12" cy="12" r="7"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>'},svg=k=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+IC[k]+'</svg>';
const CSS=`#fg{position:fixed;inset:0;z-index:300;display:grid;grid-template-rows:auto auto minmax(0,1fr) auto;gap:12px;padding:calc(var(--st,env(safe-area-inset-top,0px)) + 12px) 16px calc(env(safe-area-inset-bottom,0px) + 14px);background:radial-gradient(120% 70% at 50% 0,#22336E,#0A1130 70%);color:#fff;font-family:"IBM Plex Sans Thai Looped",sans-serif}
#fg[hidden]{display:none}#fg>*{width:100%;max-width:760px;margin-inline:auto;min-width:0}#fg button{font:inherit;cursor:pointer;border:0;color:inherit}#fg button:focus-visible,.fg-go:focus-visible{outline:3px solid #FFCF4A;outline-offset:2px}
#fg svg,.fg-go svg,.wd-play svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}
.fg-h{display:flex;align-items:center;gap:10px}.fg-h button{display:grid;place-items:center;width:44px;height:44px;border-radius:14px;background:rgba(255,255,255,.12);flex:none}
.fg-p{display:flex;gap:6px;flex:1}.fg-p i{flex:1;height:8px;border-radius:4px;background:rgba(255,255,255,.2)}.fg-p i.fy{background:#FFCF4A}.fg-p i.fn{background:#8FA0CC}.fg-p i.fw{background:#fff}
.fg-c{min-width:64px;text-align:center;font-weight:700;color:#FFCF4A;font-size:16px}.fg-c.pop{animation:fgp .35s cubic-bezier(.2,1.6,.4,1)}@keyframes fgp{from{transform:scale(1.25)}}
.fg-q{display:grid;gap:2px}.fg-q small{font-size:14px;color:#C3CFEE}.fg-q b{font-size:22px;line-height:1.4;text-wrap:balance}
.fg-s{position:relative;border-radius:22px;overflow:hidden;box-shadow:0 0 0 2px rgba(255,255,255,.16);touch-action:manipulation;cursor:crosshair}.fg-s canvas{position:absolute;inset:0;width:100%;height:100%}.fg-s .fx{pointer-events:none}.fg-s.fn{animation:fgs .3s}@keyframes fgs{25%{transform:translateX(-7px)}60%{transform:translateX(6px)}}
.fg-s.fy{box-shadow:0 0 0 3px #FFCF4A}
.fg-f{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:center;min-height:104px}.fg-f p{margin:0;font-size:16px;line-height:1.5;color:#DCE4F8}.fg-f p b{display:block;font-size:19px;color:#fff}.fg-f p b.g{color:#FFCF4A}
.fg-b{display:grid;gap:8px}#fg .fg-b button{min-height:48px;padding:0 20px;border-radius:15px;background:rgba(255,255,255,.14);font-weight:600;white-space:nowrap}#fg .fg-b .pri{background:#FFCF4A;color:#1B2140;font-weight:700}
@media (max-height:520px){#fg{grid-template-columns:minmax(0,1fr) minmax(0,1.5fr);grid-template-rows:auto minmax(0,1fr) auto;column-gap:16px}.fg-h{grid-column:1}.fg-q{grid-column:1;align-content:center}.fg-s{grid-column:2;grid-row:1/4}.fg-f{grid-column:1;min-height:0;grid-template-columns:1fr}.fg-b{display:flex}.fg-q b{font-size:19px}#fg .fg-b button{padding:0 14px}}
@media (prefers-reduced-motion:reduce){.fg-c.pop,.fg-s.fn{animation:none}}
.fg-go{all:unset;box-sizing:border-box;position:relative;display:block;width:100%;height:112px;border-radius:22px;overflow:hidden;cursor:pointer;color:#fff;background:#0A1130;margin:0}.fg-go canvas{position:absolute;inset:0;width:100%;height:100%}.fg-go::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(7,11,32,.94),rgba(7,11,32,.8) 55%,rgba(7,11,32,.08) 88%)}
.fg-go>span{position:absolute;z-index:1;left:18px;top:50%;transform:translateY(-50%);right:88px;display:grid;gap:2px;font-size:14px;line-height:1.45;color:#D3DCF2}.fg-go b{font-size:20px;color:#fff}.fg-go>i{position:absolute;z-index:1;right:18px;top:50%;margin-top:-26px;width:52px;height:52px;border-radius:50%;display:grid;place-items:center;background:#FFCF4A;color:#1B2140;transition:transform .2s}.fg-go:hover>i{transform:scale(1.08)}.fg-go:active{transform:scale(.985)}
#home .card .ring{position:relative}#home .card .ring canvas{position:absolute;inset:6px;width:calc(100% - 12px);height:calc(100% - 12px);border-radius:50%;z-index:1}`;
let el=null,run=null,raf=0,last=0,fx=[];
function dom(){const s=document.createElement("style");s.textContent=CSS;document.head.appendChild(s);el=document.createElement("div");el.id="fg";el.hidden=true;el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");el.setAttribute("aria-label","หาให้เจอ");
  el.innerHTML='<div class="fg-h"><button type="button" class="fg-x" aria-label="ปิด">'+svg("x")+'</button><div class="fg-p"></div><div class="fg-c"></div><button type="button" class="fg-m"></button></div><div class="fg-q"><small></small><b></b></div><div class="fg-s"><canvas class="sc"></canvas><canvas class="fx"></canvas></div><div class="fg-f"><p aria-live="polite"></p><div class="fg-b"></div></div>';
  document.body.appendChild(el);$(".fg-x",el).onclick=close;$(".fg-m",el).onclick=()=>{LS.set("fg-snd",snd()?0:1);mute();};mute();$(".fg-s",el).addEventListener("pointerdown",tap);
  addEventListener("keydown",e=>{if(el.hidden)return;e.stopImmediatePropagation();if(e.key==="Escape")close();},true);addEventListener("hashchange",close);}
const mute=()=>{const b=$(".fg-m",el),t=snd()?"ปิดเสียง":"เปิดเสียง";b.innerHTML=svg(snd()?"on":"off");b.setAttribute("aria-label",t);b.title=t;};
const items=(id,i)=>Q[id][i].slice(1).map((q,n)=>({id,i,q,key:id+"-"+i+"-"+n}));
function open(id,i){start(mix(items(id,i)).slice(0,4),{id,i});}
function quick(){const all=mix(Object.keys(Q).flatMap(id=>Q[id].flatMap((s,i)=>items(id,i)))),L=[],used=new Set();for(const it of all){const k=it.id+it.i;if(!used.has(k)){used.add(k);L.push(it);if(L.length===5)break;}}start(L,{quick:1});}
function start(L,src){if(!el)dom();run={L,src,n:0,combo:0,best:0,xp:0,first:0,res:[]};el.hidden=false;$(".fg-c",el).textContent="";["home","study"].forEach(k=>{const e=document.getElementById(k);if(e)e.inert=true;});document.documentElement.style.overflow="hidden";ask();$(".fg-x",el).focus({preventScroll:true});cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);}
function close(){if(!el||el.hidden)return;el.hidden=true;run=null;cancelAnimationFrame(raf);["home","study"].forEach(k=>{const e=document.getElementById(k);if(e)e.inert=false;});document.documentElement.style.overflow="";home();}
const bar=()=>{$(".fg-p",el).innerHTML=run.L.map((x,i)=>'<i class="'+(run.res[i]!=null?(run.res[i]?"fy":"fn"):i===run.n?"fw":"")+'"></i>').join("");};
function btn(L){const b=$(".fg-b",el);b.innerHTML="";L.forEach(([t,f,p])=>{const e=document.createElement("button");e.type="button";e.textContent=t;if(p)e.className="pri";e.onclick=f;b.appendChild(e);});}
const say=h=>{$(".fg-f p",el).innerHTML=h;};
function ask(){const it=run.it=run.L[run.n];run.spot=null;run.miss=0;run.t0=performance.now();fx=[];bar();$(".fg-s",el).classList.remove("fy");$(".fg-q small",el).textContent="แตะในภาพ "+name(it.id,it.i);$(".fg-q b",el).textContent=it.q[0];say("");btn([["ดูเฉลย",()=>done(false)]]);last=0;}
function tap(e){if(!run)return;if(run.spot){if(!run.end&&performance.now()-run.t1>500)next();return;}const c=$(".sc",el),r=c.getBoundingClientRect(),W=c.width,H=c.height,d=W/r.width,x=(e.clientX-r.left)*d,y=(e.clientY-r.top)*d,D=c.getContext("2d").getImageData(0,0,W,H).data,it=run.it;
  const M=mask(D,W,H,it.q,run.s,d);if(near(M.m,W,H,x,y,(M.n<W*H*.004?22:e.pointerType==="mouse"?8:14)*d)){run.at=[x/d,y/d];done(true,M);return;}
  run.miss++;run.combo=0;$(".fg-c",el).textContent="";tone([196],.12,.18);const s=$(".fg-s",el);s.classList.remove("fn");void s.offsetWidth;s.classList.add("fn");
  if(run.miss>1){done(false,M);return;}
  const o=Q[it.id][it.i].slice(1).find(q=>q!==it.q&&near(mask(D,W,H,q,run.s,d).m,W,H,x,y,3*d));say((o?"<b>ตรงนั้นคือ "+o[1]+"</b>":"<b>ยังไม่ใช่ตรงนั้น</b>")+"ลองได้อีก 1 ครั้ง");}
function done(ok,M){const it=run.it,c=$(".sc",el),W=c.width,H=c.height,d=W/c.clientWidth;M=M||mask(c.getContext("2d").getImageData(0,0,W,H).data,W,H,it.q,run.s,d);spot(c,M,d);run.t1=performance.now();const first=ok&&!run.miss;run.res[run.n]=first;
  let pt=0;if(ok){run.combo++;run.best=Math.max(run.best,run.combo);if(first)run.first++;const dq=LS.get("fgq",{});if(dq[it.key]!==day()){pt=(first?5:2)+Math.min(5,run.combo-1);dq[it.key]=day();LS.set("fgq",dq);run.xp+=pt;}
    const b=[523,587,659,784,880][Math.min(4,run.combo-1)];tone([b,b*1.26,b*1.5],.13,.3);try{navigator.vibrate&&navigator.vibrate(18)}catch(e){}$(".fg-s",el).classList.add("fy");if(run.combo>1){const k=$(".fg-c",el);k.textContent="ติดกัน "+run.combo;k.classList.remove("pop");void k.offsetWidth;k.classList.add("pop");}
    if(!red()&&run.at)for(let i=0;i<30;i++){const a=Math.random()*6.28,v=70+Math.random()*190;fx.push({x:run.at[0],y:run.at[1],vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,r:2+Math.random()*4,c:["#FFCF4A","#fff","#8FD6FF"][i%3],t:0});}
    if(pt)fx.push({x:run.at[0],y:run.at[1]-14,vx:0,vy:-46,tx:"+"+pt+" XP",t:0});}
  else{run.combo=0;$(".fg-c",el).textContent="";}
  if(window.RC)RC.put({q:it.q[0]+" คืออะไร",a:it.q[1]+": "+it.q[2],c:it.id},first?"ok":"no");
  bar();say('<b class="'+(ok?"g":"")+'">'+(ok?"":"คำตอบคือ ")+it.q[1]+"</b>"+it.q[2]);btn([[run.n+1<run.L.length?"ต่อไป":"ดูผล",next,1]]);$(".fg-b button",el).focus({preventScroll:true});}
/* หรี่ภาพ แล้วให้ชิ้นส่วนที่ถูกสว่างมีขอบทอง */
function spot(c,M,d){const W=c.width,H=c.height,mk=()=>{const e=document.createElement("canvas");e.width=W;e.height=H;return e;},a=mk(),ag=a.getContext("2d"),I=ag.createImageData(W,H);for(let p=0;p<M.m.length;p++)if(M.m[p])I.data[p*4+3]=255;ag.putImageData(I,0,0);
  const gold=mk(),gg=gold.getContext("2d"),w=3*d;for(let i=0;i<12;i++)gg.drawImage(a,Math.cos(i/12*6.283)*w,Math.sin(i/12*6.283)*w);gg.globalCompositeOperation="source-in";gg.fillStyle="#FFCF4A";gg.fillRect(0,0,W,H);
  const part=mk(),pg=part.getContext("2d");pg.drawImage(a,0,0);pg.globalCompositeOperation="source-in";pg.drawImage(c,0,0);const dim=mk(),dg=dim.getContext("2d");dg.drawImage(c,0,0);dg.fillStyle="rgba(6,9,28,.66)";dg.fillRect(0,0,W,H);run.spot={dim,gold,part,n:M.n};}
function next(){if(!run||!run.spot)return;run.at=null;run.n++;if(run.n<run.L.length){ask();return;}end();}
function end(){run.end=1;run.spot=null;fx=[];const s=run.src,all=run.first===run.L.length,g=got();$(".fg-s",el).classList.toggle("fy",all);if(!s.quick){const k=s.id+"-"+s.i;g[k]=Math.max(g[k]||0,all?2:1);LS.set("fg",g);}
  if(run.xp){const ev=LS.get("xplog",[]);ev.push({t:Date.now(),k:"find",c:s.id||run.it.id,x:run.xp});LS.set("xplog",ev.slice(-400));try{window.__xpRefresh&&__xpRefresh()}catch(e){}}
  tone(all?[523,659,784,1047]:[523,659],.13,.35);if(all&&!red()){const c=$(".sc",el);for(let i=0;i<60;i++)fx.push({x:c.clientWidth*Math.random(),y:-10-Math.random()*60,vx:(Math.random()-.5)*50,vy:60+Math.random()*120,r:2+Math.random()*4,c:["#FFCF4A","#fff","#8FD6FF","#FF9DB5"][i%4],t:-.6});}
  $(".fg-q small",el).textContent=s.quick?"สุ่มจาก 4 บท":name(s.id,s.i);$(".fg-q b",el).textContent=all?"เจอครบในครั้งแรกทุกจุด":s.quick?"จบรอบแล้ว":"เก็บภาพนี้แล้ว";
  say("<b>เจอในครั้งแรก "+run.first+" / "+run.L.length+"</b>"+(run.xp?"ได้ "+run.xp+" XP":run.res.some(x=>!x)?"จุดที่พลาดจะกลับมาในชุดทบทวน":"วันนี้รับ XP จากจุดเหล่านี้แล้ว")+(s.quick?"":", เก็บภาพบทนี้ได้ "+count(s.id)+" / "+Q[s.id].length));
  let nx=null;if(!s.quick)for(let j=1;j<Q[s.id].length;j++){const i=(s.i+j)%Q[s.id].length;if(!g[s.id+"-"+i]){nx=i;break;}}
  btn([s.quick?["อีกรอบ",quick,1]:nx!=null?["ภาพต่อไป",()=>open(s.id,nx),1]:["สุ่มทุกบท",quick,1],[s.quick?"กลับ":"กลับไปเรียน",close]]);}
function loop(t){if(!run)return;raf=requestAnimationFrame(loop);const c=$(".sc",el),f=$(".fx",el),w=c.clientWidth,h=c.clientHeight,k=red()?1.2:t/1000,dt=Math.min(.05,(t-(loop.p||t))/1000);loop.p=t;
  if(run.spot){const g=c.getContext("2d"),a=Math.min(1,(t-run.t1)/220);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(run.spot.dim,0,0);g.globalAlpha=red()?1:a*(.72+Math.sin(t/260)*.28);g.drawImage(run.spot.gold,0,0);g.globalAlpha=1;g.drawImage(run.spot.part,0,0);}
  else if(t-last>33){last=t;run.s=draw(c,run.it.id,run.it.i,k);}
  const d=Math.min(2,devicePixelRatio||1);if(f.width!==Math.round(w*d)||f.height!==Math.round(h*d)){f.width=Math.round(w*d);f.height=Math.round(h*d);}const g=f.getContext("2d");g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);
  fx=fx.filter(p=>p.t<.9);for(const p of fx){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;g.globalAlpha=Math.max(0,Math.min(1,1-p.t/.9));if(p.tx){g.font='700 22px "IBM Plex Sans Thai Looped",sans-serif';g.textAlign="center";g.lineWidth=5;g.strokeStyle="#0A1130";g.fillStyle="#FFCF4A";const x=Math.max(44,Math.min(w-44,p.x)),y=Math.max(28,p.y);g.strokeText(p.tx,x,y);g.fillText(p.tx,x,y);}else{p.vy+=260*dt;g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fill();}}g.globalAlpha=1;}

/* ---------- หน้าแรก ---------- */
const COV={c26:3,c27:6,c28:2,c29:0};let hr=0,hl=0;
function home(){const H=document.getElementById("home"),G=document.getElementById("grid");if(!H||H.hidden||!G)return;if(!el)dom();
  [...G.querySelectorAll(".card:not(.map)")].forEach((c,n)=>{const id=Object.keys(COV)[n],r=$(".ring",c),m=$(".meta",c);if(!$("canvas",r)){const v=document.createElement("canvas");v.dataset.id=id;v.setAttribute("aria-hidden","true");r.appendChild(v);}let s=$(".fg-n",c);if(!s&&m){s=document.createElement("span");s.className="fg-n";m.appendChild(s);}if(s)s.textContent="เก็บภาพ "+count(id)+" / "+Q[id].length;});
  if(!$("#fgq")){const b=document.createElement("button");b.type="button";b.id="fgq";b.className="fg-go";b.innerHTML='<canvas aria-hidden="true"></canvas><span><b>หาให้เจอ</b>สุ่ม 5 จุดจาก 4 บท แตะให้ถูกที่</span><i>'+svg("aim")+'</i>';b.onclick=quick;const g=G.closest("section")||G;let at=G.previousElementSibling||G;at.parentNode.insertBefore(b,at);}
  cancelAnimationFrame(hr);hr=requestAnimationFrame(hloop);}
function hloop(t){const H=document.getElementById("home");if(H.hidden||document.hidden||run)return;const st=red();if(st||t-hl>50){hl=t;const k=st?1.2:t/1000;H.querySelectorAll(".ring canvas").forEach(c=>{const r=c.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const id=c.dataset.id,i=COV[id],s=c.clientWidth/2/[.95,.95,.98,.8][Object.keys(COV).indexOf(id)];WORLD.still(c,id,i,{k,s});});const q=$("#fgq canvas");if(q&&q.clientWidth)WORLD.still(q,"c29",5,{k,s:62,cx:q.clientWidth*.7});}
  if(!st)hr=requestAnimationFrame(hloop);}
document.addEventListener("visibilitychange",()=>{if(!document.hidden){home();if(run)raf=requestAnimationFrame(loop);}});
window.FIND={open,quick,home,close,Q,mask,draw,dbg:()=>run};
})();
