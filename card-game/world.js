/* โลกของเกม: ฉากในร่างกายที่วาดสดหลังสนามรบ แต่ละโรคสู้กันในอวัยวะที่โรคนั้นอยู่จริง
   ฉากบอกอาการของโรค ยิ่งศัตรูเลือดน้อย อวัยวะยิ่งกลับเป็นปกติ (หลอดเลือดคลายตัว หลอดลมเปิด หมอกจาง)
   WORLD.mount(ที่วาง, คีย์โรค, {beat, stop, eye}) แล้ว set({ill 0-1, hp 0-1, chg, combo, turn}) กับ fx(ชื่อเสียง) */
window.WORLD=(()=>{
const TAU=Math.PI*2,hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),cs=(c,a=1)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`,lp=(a,b,t)=>a+(b-a)*t,lc=(a,b,t)=>a.map((v,i)=>lp(v,b[i],t)),cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,rd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
const W1=[255,255,255],INK=[14,26,34];
/* ---------- ข้อมูลของแต่ละที่ ---------- */
/* n ที่ไหน d เกิดอะไรขึ้นที่นี่ p จุดบนแผนที่ร่างกาย say: เปิดตัว ชาร์จ ใกล้แพ้ แพ้ */
const ORG={
 germ:{n:'แผลติดเชื้อที่แขน',d:'แบคทีเรียแบ่งตัวเร็ว เม็ดเลือดขาวกำลังเข้ามาล้อม',p:[53,176],say:['ยาตัวเดิมของแก ฉันจำได้หมดแล้ว','แบ่งตัวเพิ่มอีกรอบ!','เป็นไปได้ยังไง ฉันดื้อยาแล้วนี่','โดนยาถูกตัวเข้าแล้ว']},
 mood:{n:'สมองส่วนอารมณ์',d:'สารสื่อประสาทเสียสมดุล สัญญาณระหว่างเซลล์จึงแผ่วลง',p:[100,34],say:['หมอกหนาแบบนี้ ไม่มีใครเห็นทางหรอก','หมอกจะหนาขึ้นอีก!','มีแสงลอดเข้ามาแล้ว','หมอกจาง ฟ้าเปิดแล้ว']},
 pain:{n:'ข้อเข่า',d:'เยื่อบุข้ออักเสบ น้ำในข้อเพิ่มขึ้น ข้อจึงบวม แดง และร้อน',p:[82,318],say:['ขยับเมื่อไร ก็เจ็บเมื่อนั้น','ไฟกำลังลามทั้งข้อ!','ไฟเริ่มมอดแล้ว','ข้อเย็นลงแล้ว']},
 stone:{n:'ไต',d:'กรดยูริกในเลือดสูงจนตกผลึกเป็นเข็ม เกาะได้ทั้งในไตและข้อ',p:[84,170],say:['ผลึกของฉันแหลมกว่าที่คิดนะ','ตกผลึกเพิ่มอีก!','ผลึกเริ่มละลายแล้ว','ละลายหมดแล้ว']},
 cancer:{n:'เซลล์ที่กลายพันธุ์',d:'จุดตรวจของวงจรเซลล์เสีย เซลล์จึงแบ่งตัวไม่ยอมหยุด',p:[90,150],say:['ตัดหัวหนึ่ง ฉันงอกใหม่อีกสองหัว','แบ่งตัว แบ่งตัว แบ่งตัว!','ทำไมแบ่งตัวไม่ได้แล้ว','วงจรเซลล์หยุดลงแล้ว']},
 fit:{n:'เปลือกสมอง',d:'เซลล์ประสาทกลุ่มหนึ่งยิงสัญญาณพร้อมกันผิดจังหวะ',p:[104,28],say:['ไฟช็อตทั้งสมองเลยดีไหม','ยิงสัญญาณพร้อมกันทุกเซลล์!','กระแสไฟเริ่มสงบ','คลื่นสมองกลับมาปกติแล้ว']},
 eye:{n:'ลูกตา',d:'น้ำในลูกตาระบายออกไม่ทัน ความดันจึงกดเส้นประสาทตา',p:[108,42],say:['ฉันจะบีบขอบภาพเข้ามาทีละนิด','เพิ่มความดันอีก!','น้ำระบายออกไปแล้ว','มองเห็นชัดแล้ว']},
 bp:{n:'หลอดเลือดแดง',d:'หลอดเลือดหดแคบ หัวใจต้องดันเลือดแรงขึ้นทุกจังหวะ',p:[136,168],say:['ผนังของฉันแข็งเหมือนหิน','ความดันกำลังพุ่ง!','ผนังเริ่มคลายตัวแล้ว','ความดันกลับมาปกติแล้ว']},
 lung:{n:'หลอดลม',d:'กล้ามเนื้อเรียบหดเกร็ง เยื่อบุบวม ลมจึงผ่านได้ทีละนิด',p:[82,120],say:['หายใจเข้าสิ ถ้าทำได้','บีบให้แคบลงอีก!','ลมเริ่มผ่านได้แล้ว','หลอดลมเปิดโล่งแล้ว']},
 sugar:{n:'กระแสเลือด',d:'น้ำตาลเข้าเซลล์ไม่ได้ จึงคั่งอยู่ในเลือด',p:[114,156],say:['หวานไว้ก่อน อย่างอื่นค่อยว่ากัน','เติมน้ำตาลอีก!','น้ำตาลกำลังเข้าเซลล์','น้ำตาลกลับมาปกติแล้ว']},
 acid:{n:'หลอดอาหารส่วนปลาย',d:'หูรูดหลวม กรดจากกระเพาะจึงย้อนขึ้นมากัดเยื่อบุ',p:[103,136],say:['แสบหน่อยนะ','กรดระลอกใหญ่กำลังมา!','กรดเริ่มจางแล้ว','หายแสบร้อนแล้ว']},
 skin:{n:'ชั้นผิวหนัง',d:'ภูมิคุ้มกันปลุกให้ผิวอักเสบ หนังจึงแดง คัน และหนาขึ้น',p:[147,176],say:['ยิ่งเกา ฉันยิ่งหนา','คันให้ทั่วตัวไปเลย!','ผื่นเริ่มยุบแล้ว','ผิวกลับมาเรียบแล้ว']},
 pale:{n:'ไขกระดูก',d:'วัตถุดิบสร้างเม็ดเลือดแดงไม่พอ เลือดจึงพาออกซิเจนได้น้อยลง',p:[112,214],say:['เหนื่อยแล้วใช่ไหม พักเถอะ','ดูดสีแดงไปให้หมด!','เม็ดเลือดแดงเริ่มกลับมา','เลือดกลับมาแดงแล้ว']},
 hf:{n:'หัวใจห้องล่างซ้าย',d:'กล้ามเนื้อหัวใจบีบตัวอ่อนแรง เลือดจึงคั่งย้อนกลับไปที่ปอด',p:[108,116],say:['หัวใจดวงนี้ต้องเต้นตามจังหวะของฉัน','บีบครั้งเดียวให้หมดแรง!','หัวใจกลับมาเต้นแรงแล้ว','จังหวะนี้ไม่ใช่ของฉันอีกแล้ว']},
 sepsis:{n:'กระแสเลือดทั่วร่าง',d:'เชื้อเข้ากระแสเลือด หลอดเลือดขยายทั้งตัวจนความดันตก',p:[100,140],say:['เลือดไปถึงไหน ฉันก็ไปถึงนั่น','ทุกหนวดพร้อมแล้ว!','หนวดของฉันหดลงแล้ว','กระแสเลือดสะอาดแล้ว']}};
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
 germ:{f:tissue,s:['#6f7a2a','#26300f','#d3f07a'],h:['#c9786c','#5e2a2c','#ffd9c4'],ps:[['rod',26,'i'],['wbc',7],['mote',8]]},
 night:{f:night,s:['#1a6468','#0a3036','#ffdf9a'],h:['#1a6468','#0a3036','#ffdf9a'],ps:[['mote',30]]}};
for(const k in SP){SP[k].s=SP[k].s.map(hx);SP[k].h=SP[k].h.map(hx);if(SP[k].pool)SP[k].pool=hx(SP[k].pool)}

/* ---------- ภาพของสิ่งที่ลอยอยู่ วาดครั้งเดียวแล้วใช้ซ้ำ ---------- */
const SPR={};
function spr(k){if(SPR[k])return SPR[k];const c=document.createElement('canvas');c.width=c.height=288;const g=c.getContext('2d');g.scale(3,3);g.translate(48,48);
  const el=(x,y,a,b,f,r=0)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()},rg=(x,y,r,a,b)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,a);q.addColorStop(1,b);return q};
  if(k==='rbc'){el(0,0,42,34,'#d8343c');el(0,3,42,31,'#b3202c');el(0,0,38,29,'#e2444a');el(0,1,20,14,'#a81c28');el(0,3,17,10,'#bd2a34');el(-18,-15,9,4,'rgba(255,220,210,.6)',-.5)}
  else if(k==='wbc'){g.fillStyle='#e9e6ff';g.beginPath();for(let i=0;i<=40;i++){const a=i/40*TAU,r=38+4*Math.sin(a*7);g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.fill();el(0,0,33,33,'#d6d0f7');el(-9,-5,13,11,'#8f7fd6');el(9,5,13,10,'#8f7fd6');el(5,-10,9,8,'#9d8fe0');el(-18,-20,7,4,'rgba(255,255,255,.8)',-.6)}
  else if(k==='rod'){g.strokeStyle='rgba(190,230,110,.75)';g.lineWidth=3;for(const y of [-8,2,11]){g.beginPath();g.moveTo(24,y);g.bezierCurveTo(33,y-9,37,y+9,46,y-2);g.stroke()}g.fillStyle='#6fae2f';g.beginPath();g.roundRect(-40,-17,66,34,17);g.fill();g.fillStyle='#9bd84a';g.beginPath();g.roundRect(-37,-15,60,24,12);g.fill();el(-18,-7,10,3.5,'rgba(255,255,255,.65)');el(-20,3,3,3,'#4c8020');el(-2,2,3,3,'#4c8020');el(12,4,3,3,'#4c8020')}
  else if(k==='cube'){const q=(p,f)=>{g.fillStyle=f;g.beginPath();p.forEach(([x,y])=>g.lineTo(x,y));g.closePath();g.fill()};q([[0,-34],[32,-17],[0,0],[-32,-17]],'#fff8e8');q([[-32,-17],[0,0],[0,36],[-32,18]],'#ffd58c');q([[32,-17],[0,0],[0,36],[32,18]],'#f3b45c');el(-12,-18,5,2,'#fff');el(9,-20,4,2,'#fff')}
  else if(k==='shard'){const q=(p,f)=>{g.fillStyle=f;g.beginPath();p.forEach(([x,y])=>g.lineTo(x,y));g.closePath();g.fill()};q([[0,-44],[10,-8],[0,44],[-10,-8]],'#8fe6f7');q([[0,-44],[10,-8],[0,44]],'#4fb8d2');q([[0,-44],[-3,-10],[0,20]],'#e8fbff')}
  else if(k==='bub'){el(0,0,36,36,'rgba(255,255,255,.14)');g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=4;g.beginPath();g.arc(0,0,34,0,TAU);g.stroke();el(-13,-14,8,5,'rgba(255,255,255,.85)',-.7)}
  else if(k==='flake'){g.fillStyle='rgba(255,226,205,.85)';g.beginPath();[[-30,-4],[-10,-18],[16,-14],[32,2],[12,16],[-16,12]].forEach(([x,y])=>g.lineTo(x,y));g.closePath();g.fill();g.fillStyle='rgba(214,150,126,.6)';g.beginPath();[[-30,-4],[12,16],[-16,12]].forEach(([x,y])=>g.lineTo(x,y));g.closePath();g.fill()}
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
    g.fillStyle=cs(lc(dead?[92,98,40]:lc(c[0],c[2],.16+.14*f),c[1],cl(y/H*.75)));blob(g,x,y,6,a=>s*.99*(1+.05*Math.sin(a*2+f*9)));g.fill();g.fillStyle=cs(c[1],dead?.25:.5);g.beginPath();g.arc(x+f*5,y-f*5,s*.24,0,TAU);g.fill()}
  glow(g,w.cx,w.cy,R*(.5+.05*w.pu),c[2],.42)}
/* ห้องยายามดึก: แสงโคมกับฝุ่น ชั้นวางยาอยู่ในภาพ SVG ของเกม */
function night(w){const {g,W,H,R,t}=w;g.clearRect(0,0,W,H);const bot=w.turn?1:0;w.lamp=lp(w.lamp===undefined?bot:w.lamp,bot,cl(w.dt*3));const col=lc([255,214,140],[150,130,255],w.lamp),x=W*lp(.38,.68,w.lamp)+w.sx;g.save();g.globalCompositeOperation='lighter';
  const q=g.createLinearGradient(x,0,x,H*.8);q.addColorStop(0,cs(col,.12+.012*Math.sin(t*1.7)));q.addColorStop(1,cs(col,0));g.fillStyle=q;for(const k of [.3,.42,.54,.66]){g.beginPath();g.moveTo(x-R*k*.14,-10);g.lineTo(x+R*k*.14,-10);g.lineTo(x+R*k,H*.8);g.lineTo(x-R*k,H*.8);g.fill()}glow(g,x,0,R*.4,col,.4);g.restore()}

/* ---------- สิ่งที่ลอยอยู่ ---------- */
const TUBE=new Set([tube,heart,cave]);
function seed(w){w.P=[];for(const [k,n,dep] of w.o.ps){const m=Math.round(n*cl(w.W*w.H/420000,.7,1.5));for(let i=0;i<m;i++)w.P.push({k,dep,q:i/m,a:rd(TAU),r:rd(.12,.92),z:rd(.14,1),x:rd(),y:rd(),s:rd(.7,1.3),o:rd(TAU),v:rd(-1,1)})}
  if([nerve,cell].includes(w.o.f)){const N=w.o.f===cell?12:13;w.nd=[];for(let i=0;i<N;i++){const cN=3;w.nd.push({i,x:((i%cN)+.5+rd(-.3,.3))/cN*1.16-.08,y:(Math.floor(i/cN)+.4+rd(-.3,.3))/Math.ceil(N/cN)*.82,z:rd(),a:rd(TAU)})}
    w.ed=[];for(let i=0;i<N;i++){const near=w.nd.map((m,j)=>[Math.hypot(m.x-w.nd[i].x,(m.y-w.nd[i].y)*1.4),j]).filter(e=>e[1]!==i).sort((a,b)=>a[0]-b[0]).slice(0,3);for(const [,j] of near)if(!w.ed.some(e=>e.a===j&&e.b===i))w.ed.push({a:i,b:j,k:rd(-.7,.7),r:rd(),v:rd(.25,.6)})}}
  if(w.o.f===marrow){w.nd=[];const s=w.R*.27,nx=Math.ceil(w.W/s)+1,ny=Math.ceil(w.H/(s*.86))+1;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)w.nd.push({x:(i+(j&1?.5:0)+rd(-.1,.1))*s/w.W,y:(j+rd(-.1,.1))*s*.86/w.H,z:rd(),a:rd(TAU),r:.27*rd(.36,.45)})}
  if(w.o.f===cave){w.nd=[];for(let i=0;i<13;i++)w.nd.push({a:i/13*TAU+rd(-.18,.18),r:rd(.5,.8),s:rd(.12,.24),z:rd(.5,1.3)})}}
function parts(w){const {g,W,H,R,dt}=w,T=TUBE.has(w.o.f),sp=(w.o.v||.05)*(.6+1.5*w.pu)*(1+w.rush*7)*(w.suck>0?-2.2:1);
  for(const p of w.P){const den=p.dep==='i'?w.ill:p.dep==='w'?.15+.85*(1-w.ill):1;if(p.q>=den)continue;p.o+=dt*p.v*.9;let x,y,s;
    if(T&&p.k!=='mote'){p.z-=dt*sp*p.z*2.1*p.s;if(p.z<.13){p.z=1;p.a=rd(TAU);p.r=rd(.12,.92)}if(p.z>1)p.z=.15;const k=.13/p.z,nr=1-Math.max(0,w.o.nar||0)*w.ill*cl((p.z-.16)*2.4);x=w.cx+Math.cos(p.a)*p.r*R*1.05*k*nr;y=w.cy+Math.sin(p.a)*p.r*R*1.05*k*nr;s=R*.20*k*p.s}
    else{const up=p.k==='ember'||p.k==='bub'?-.09:p.k==='flake'?.05:p.k==='mote'?-.012:.012;p.y+=dt*(up*p.s+(w.heal>0?-.16:0));p.x+=dt*.012*p.v+Math.sin(w.t*.7+p.o)*.0006;if(p.y<-.06){p.y=p.k==='mote'||p.k==='ember'||p.k==='bub'?.75:1.05;p.x=rd()}if(p.y>1.06){p.y=-.05;p.x=rd()}if(p.x<-.08)p.x=1.07;if(p.x>1.08)p.x=-.07;x=p.x*W+w.sx*(.5+p.s);y=p.y*H+w.sy*(.5+p.s);s=R*(p.k==='mote'?.012:p.k==='ember'?.045:p.k==='wbc'?.085:p.k==='rod'?.055:.042)*p.s}
    if(x<-s||x>W+s||y<-s||y>H+s)continue;const nb=w.er?.1+.9*cl((Math.hypot(x-w.cx,(y-w.cy)*1.15)-s*.55-w.er*.72)/(w.er*.6)):1;g.globalAlpha=(p.k==='mote'?.35+.35*Math.sin(w.t*1.4+p.a):T?cl(1.25-p.z):.92)*nb;g.save();g.translate(x,y);g.rotate(p.k==='mote'||p.k==='bub'?0:p.o);if(p.k==='rbc')g.scale(1,.62+.38*Math.abs(Math.sin(w.t*.8*p.v+p.a)));g.drawImage(spr(p.k),-s,-s,s*2,s*2);g.restore()}g.globalAlpha=1}
/* คลื่นกระแทก แสงวาบ และประกายตอนหายป่วย */
function waves(w){const {g,dt,R}=w;w.wv=w.wv.filter(v=>(v.t+=dt)<v.d);for(const v of w.wv){const q=v.t/v.d,r=R*(.06+v.r*Math.sqrt(q));g.strokeStyle=cs(v.c,(1-q)*.6);g.lineWidth=(1-q)*v.w+1;g.beginPath();g.arc(v.x,v.y,r,0,TAU);g.stroke()}
  if(w.fl>.01){g.fillStyle=cs(w.flc,w.fl);g.fillRect(0,0,w.W,w.H);w.fl=Math.max(0,w.fl-dt*1.9)}
  if(w.heal>0){w.heal-=dt;for(let i=0;i<22;i++){const s=(w.t*.42+i*.37)%1;glow(g,((i*.618)%1)*w.W+Math.sin(w.t*2+i)*14,w.H*(1-s*1.05),R*.05,[255,244,190],Math.min(1,w.heal)*Math.sin(s*Math.PI)*.9)}}}

/* ---------- วงจร ---------- */
let w=null;const still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,tilt={x:0,y:0};
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){tilt.x=e.clientX/innerWidth-.5;tilt.y=e.clientY/innerHeight-.5}},{passive:true});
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
