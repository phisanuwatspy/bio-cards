/* Orgo kit 3 · step animations (2D SVG) + 3D molecule viewer for Orchem 01–08 learn pages. Exposes window.OK */
(function(){
"use strict";
/* ---------- SVG helpers ---------- */
const at=(k,v)=>v==null||v===''?'':` ${k}="${v}"`;
const common=o=>at('data-s',o.s)+at('data-h',o.h)+at('data-g',o.g)+at('id',o.id);
function T(x,y,t,o={}){return `<text x="${x}" y="${y}" class="t ${o.c||''}"${at('font-size',o.fs)}${common(o)}>${t}</text>`}
function EQ(x,y,t,o={}){return T(x,y,t,{...o,c:'eq '+(o.c||'')})}
function L(x1,y1,x2,y2,o={}){return `<line x1="${r(x1)}" y1="${r(y1)}" x2="${r(x2)}" y2="${r(y2)}" class="bd ${o.c||''}"${common(o)}/>`}
function B2(x1,y1,x2,y2,o={}){const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy),nx=-dy/l*3.8,ny=dx/l*3.8;
  return `<g${common(o)}>${L(x1+nx,y1+ny,x2+nx,y2+ny,{c:o.c})}${L(x1-nx,y1-ny,x2-nx,y2-ny,{c:o.c})}</g>`}
function B3(x1,y1,x2,y2,o={}){const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy),nx=-dy/l*6,ny=dx/l*6;
  return `<g${common(o)}>${L(x1+nx,y1+ny,x2+nx,y2+ny)}${L(x1,y1,x2,y2,{h:o.hm})}${L(x1-nx,y1-ny,x2-nx,y2-ny)}</g>`}
function A(x1,y1,cx,cy,x2,y2,o={}){return `<path d="M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}" class="arw" pathLength="1" marker-end="url(#${o.fish?'fh':'ah'})"${common(o)}/>`}
function RX(x1,y1,x2,y2,o={}){return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="rxn" marker-end="url(#rx)"${common(o)}/>`}
function D(x,y,o={}){return `<circle cx="${x}" cy="${y}" r="3.2" class="e ${o.c||''}"${common(o)}/>`}
function R(x,y,w,h,o={}){return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" class="${o.c||'ob'}"${common(o)}/>`}
function N(x,y,t,o={}){return `<g class="node"${common(o)}><circle cx="${x}" cy="${y}" r="17"/>${T(x,y,t,{c:'sm'})}</g>`}
function G(inner,o={}){return `<g${at('class',o.c)}${common(o)}${at('style',o.style)}>${inner}</g>`}
function P(d,o={}){return `<path d="${d}" class="${o.c||'bd'}"${common(o)}/>`}
function E(cx,cy,rx,ry,o={}){return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" class="${o.c||'lobe'}"${common(o)}/>`}
const r=v=>Math.round(v*10)/10;
const pt=(cx,cy,rad,deg)=>[r(cx+rad*Math.cos(deg*Math.PI/180)),r(cy-rad*Math.sin(deg*Math.PI/180))];
const R_=t=>`<tspan class="r">${t}</tspan>`, AC=t=>`<tspan class="a">${t}</tspan>`;


const CH=null;
/* ---------- Animations ---------- */
const AN={ch1:[],ch2:[],ch3:[],ch4:[],ch5:[],ch6:[],ch7:[],ch8:[]};

/* ch1-a: hybridization */
AN.ch1.push({title:'Hybridization: ทำไม C สร้าง 4 พันธะได้',vb:'0 0 640 290',
 draw(){let s='';
  s+=`<line x1="30" y1="266" x2="30" y2="44" class="rxn" marker-end="url(#ax)"/>`+T(30,30,'E',{c:'lab'});
  s+=T(150,24,'C (Z = 6)',{c:'lab b'});
  s+=R(70,214,38,36)+T(89,232,'↑↓')+T(89,268,'1s',{c:'lab'});
  s+=R(70,148,38,36)+T(89,166,'↑↓',{s:'=0'})+T(89,166,'↑',{s:'1'})+T(89,202,'2s',{c:'lab'});
  s+=R(130,92,38,36)+R(168,92,38,36)+R(206,92,38,36)+T(187,146,'2p',{c:'lab'});
  s+=T(149,110,'↑')+T(187,110,'↑')+T(225,110,'↑',{s:'1',c:'acc'});
  s+=A(110,168,175,176,222,133,{s:'=1'});
  s+=T(470,150,'unpaired e⁻ = 2 → ได้แค่ 2 พันธะ ✗',{c:'sm bad',s:'=0'});
  s+=T(470,150,'4 unpaired แต่ s ≠ p ✗',{c:'sm bad',s:'=1'});
  s+=RX(262,150,308,150,{s:'2'})+T(285,132,'ผสม',{c:'lab',s:'2'});
  // sp3
  let g='';[325,363,401,439].forEach(x=>g+=R(x,132,38,36)+T(x+19,150,'↑'));
  s+=G(g+T(401,190,'sp³ × 4',{c:'b'})+T(401,212,'25% s · 75% p',{c:'lab'}),{s:'=2'});
  // sp2
  g='';[325,363,401].forEach(x=>g+=R(x,132,38,36)+T(x+19,150,'↑'));
  g+=R(440,80,38,36)+T(459,98,'↑',{c:'acc'})+T(459,64,'p (ไว้ทำ π)',{c:'lab'});
  s+=G(g+T(382,190,'sp² × 3',{c:'b'})+T(382,212,'33% s',{c:'lab'}),{s:'=3'});
  // sp
  g='';[325,363].forEach(x=>g+=R(x,132,38,36)+T(x+19,150,'↑'));
  g+=R(420,80,38,36)+R(458,80,38,36)+T(439,98,'↑',{c:'acc'})+T(477,98,'↑',{c:'acc'})+T(458,64,'2 p (ไว้ทำ 2π)',{c:'lab'});
  s+=G(g+T(363,190,'sp × 2',{c:'b'})+T(363,212,'50% s',{c:'lab'}),{s:'=4'});
  // shapes
  const cx=572,cy=138;
  const shape=(angs,lab1,lab2,lab3,spec)=>{let q='';angs.forEach(a=>{const[x,y]=pt(cx,cy,44,a);q+=L(cx,cy,x,y)+`<circle cx="${x}" cy="${y}" r="6" class="ball"/>`});
   q+=`<circle cx="${cx}" cy="${cy}" r="8" class="ballA"/>`;
   return G(q+T(cx,220,lab1,{c:'b acc'})+T(cx,242,lab2,{c:'lab'})+T(cx,262,lab3,{c:'lab'}),{s:spec})};
  s+=shape([90,205,335,250],'109.5°','tetrahedral','เช่น CH₄','=2');
  s+=shape([90,210,330],'120°','trigonal planar','เช่น C₂H₄','=3');
  s+=shape([0,180],'180°','linear','เช่น C₂H₂','=4');
  return s;},
 steps:[
  {c:'<b>Ground state</b> (สถานะพื้น) 1s² 2s² 2p² มี unpaired e⁻ แค่ 2 ตัว ถ้าเป็นแบบนี้ C จะสร้างได้แค่ 2 พันธะ แต่ความจริง C สร้าง 4 พันธะ'},
  {c:'<b>Excited state</b> (สถานะกระตุ้น): e⁻ 1 ตัวจาก 2s กระโดดไป 2pz → มี unpaired e⁻ 4 ตัว แต่ 1 ตัวอยู่ใน s อีก 3 ตัวอยู่ใน p พันธะจะไม่เท่ากัน ซึ่งขัดกับ CH₄ ที่ 4 พันธะเหมือนกันหมด'},
  {c:'<b>sp³</b>: 1s + 3p ผสมเป็น 4 orbital ใหม่ที่เท่ากัน → tetrahedral 109.5° · C ที่มีแต่พันธะเดี่ยว (alkane) เป็น sp³'},
  {c:'<b>sp²</b>: 1s + 2p → 3 sp² (trigonal planar 120°) และเหลือ p 1 อันไว้ทำ π bond → C ใน C=C (alkene)'},
  {c:'<b>sp</b>: 1s + 1p → 2 sp (linear 180°) และเหลือ p 2 อันไว้ทำ 2 π bonds → C ใน C≡C (alkyne)'}
 ]});

/* ch1-b: formal charge */
AN.ch1.push({title:'Formal charge ของ O ใน H₂O, H₃O⁺, HO⁻',vb:'0 0 640 270',
 draw(){let s='';
  s+=T(320,26,'FC = V − (N + ½B)',{c:'big'});
  s+=T(320,54,'V = valence e⁻ ของอะตอมเดี่ยว · N = e⁻ ใน lone pair · B = e⁻ ในพันธะ',{c:'lab'});
  // H2O
  s+=L(110,130,64,166)+L(110,130,156,166)+T(110,130,'O',{c:'b'})+T(60,170,'H')+T(160,170,'H');
  s+=D(92,110)+D(100,103)+D(120,103)+D(128,110);
  s+=T(110,212,'H₂O',{c:'lab b'})+T(110,240,'6 − (4 + 2) = 0',{c:'b okc',s:'1'});
  // H3O+
  let g=L(320,130,272,130)+L(320,130,368,130)+L(320,130,320,174)+T(320,130,'O',{c:'b'})+T(264,130,'H')+T(376,130,'H')+T(320,180,'H')+D(314,108)+D(326,108)+T(346,106,'+',{c:'b red'});
  s+=G(g+T(320,212,'H₃O⁺',{c:'lab b'}),{s:'2'})+T(320,240,'6 − (2 + 3) = +1',{c:'b red',s:'2'});
  // HO-
  g=L(530,130,482,130)+T(530,130,'O',{c:'b'})+T(474,130,'H')+D(524,108)+D(536,108)+D(524,152)+D(536,152)+D(552,124)+D(552,136)+T(558,104,'−',{c:'b red'});
  s+=G(g+T(530,212,'HO⁻',{c:'lab b'}),{s:'3'})+T(530,240,'6 − (6 + 1) = −1',{c:'b red',s:'3'});
  return s;},
 steps:[
  {c:'Formal charge (ประจุฟอร์มอล) คือ “บัญชี e⁻” ของอะตอมในโมเลกุล: e⁻ ใน lone pair นับเป็นของตัวเองทั้งหมด ส่วน e⁻ ในพันธะแบ่งคนละครึ่ง'},
  {c:'H₂O: O มี V = 6, lone pair 2 คู่ (N = 4), 2 พันธะ (B = 4) → 6 − (4 + 2) = <b>0</b>'},
  {c:'H₃O⁺: O มี 3 พันธะ (B = 6), lone pair 1 คู่ (N = 2) → 6 − (2 + 3) = <b>+1</b>'},
  {c:'HO⁻: O มี 1 พันธะ (B = 2), lone pair 3 คู่ (N = 6) → 6 − (6 + 1) = <b>−1</b>'},
  {c:'ทางลัด: O ปกติ = 2 พันธะ + 2 lone pair · พันธะ<b>มากกว่า</b>ปกติ → <b>+</b> · พันธะ<b>น้อยกว่า</b>ปกติ → <b>−</b> (N ปกติ 3 พันธะ, C ปกติ 4 พันธะ)'}
 ]});

/* ch2-a: naming */
AN.ch2.push({title:'ตั้งชื่อ IUPAC ทีละขั้น: 4-ethyl-3-methylheptane',vb:'0 0 640 300',
 draw(){let s='';const xs=[80,160,240,320,400,480,560],y=150;
  for(let i=0;i<6;i++)s+=L(xs[i],y,xs[i+1],y);
  s+=L(240,y,240,85)+L(320,y,320,215)+L(320,215,390,250);
  xs.forEach((x,i)=>{s+=N(x,y,'C',{h:'1'});s+=T(x-18,y+30,String(i+1),{c:'sm acc b',s:'2'})});
  s+=N(240,85,'C',{g:'3'})+N(320,215,'C',{g:'3'})+N(390,250,'C',{g:'3'});
  s+=T(266,85,'3-methyl',{c:'sm okc start b',s:'3'})+T(414,250,'4-ethyl',{c:'sm okc start b',s:'3'});
  s+=T(320,30,'โซ่หลัก 7 C → heptane',{c:'big',s:'=1'});
  s+=T(320,30,'นับจากซ้าย: substituent อยู่ที่ 3 และ 4',{c:'big',s:'=2'});
  s+=T(320,30,'หมู่แทนที่: 3-methyl, 4-ethyl',{c:'big',s:'=3'});
  s+=T(320,30,'4-ethyl-3-methylheptane',{c:'big acc',s:'4'});
  return s;},
 steps:[
  {c:'ขั้นที่ 1: หา <b>parent chain</b> (โซ่หลัก) = โซ่ C ที่ยาวที่สุด (ถ้ามี functional group โซ่หลักต้องมีหมู่นั้นอยู่ด้วย)'},
  {c:'โซ่ยาวที่สุดมี 7 C → prefix <b>hept-</b> · มีแต่พันธะเดี่ยว → suffix <b>-ane</b> = heptane (ทางที่เลี้ยวลงไปทาง ethyl ได้แค่ 6 C)'},
  {c:'ขั้นที่ 2: นับเลขจากปลายที่ใกล้ substituent ที่สุด → ได้ตำแหน่ง 3 และ 4 (ถ้านับจากขวาจะได้ 4 และ 5 ซึ่งมากกว่า)'},
  {c:'ขั้นที่ 3: ตั้งชื่อหมู่แทนที่ alkane ตัด -ane เติม -yl → CH₃– = <b>methyl</b> · CH₃CH₂– = <b>ethyl</b>'},
  {c:'ขั้นที่ 4: เรียงหมู่ตามตัวอักษร (e มาก่อน m) ไม่สนเลขตำแหน่ง → <b>4-ethyl-3-methylheptane</b>'}
 ]});

/* ch2-b: o/m/p */
AN.ch2.push({title:'Benzene 2 หมู่แทนที่: ortho, meta, para',vb:'0 0 640 290',
 draw(){let s='';const cx=430,cy=150,R0=68;const v=[90,30,-30,-90,-150,150].map(a=>pt(cx,cy,R0,a));
  s+=`<polygon points="${v.map(p=>p.join(',')).join(' ')}" class="bd"/>`+`<circle cx="${cx}" cy="${cy}" r="34" class="bd"/>`;
  v.forEach((p,i)=>{const[nx,ny]=pt(cx,cy,52,[90,30,-30,-90,-150,150][i]);s+=T(nx,ny,String(i+1),{c:'lab'})});
  const sub=(i,lab,o)=>{const a=[90,30,-30,-90,-150,150][i];const[x1,y1]=pt(cx,cy,R0,a),[x2,y2]=pt(cx,cy,100,a),[lx,ly]=pt(cx,cy,116,a);return G(L(x1,y1,x2,y2)+T(lx,ly,lab,{c:'b '+(o.c||'')}),o)};
  s+=sub(0,'X',{});
  s+=sub(1,'Y',{s:'=1',c:'acc'})+sub(2,'Y',{s:'=2',c:'acc'})+sub(3,'Y',{s:'=3',c:'acc'});
  s+=T(40,95,'ortho (o-) = 1,2',{c:'start',h:'=1'})+T(40,145,'meta (m-) = 1,3',{c:'start',h:'=2'})+T(40,195,'para (p-) = 1,4',{c:'start',h:'=3'});
  return s;},
 steps:[
  {c:'Benzene ที่มี 2 หมู่แทนที่: ให้หมู่หลัก (X) เป็นตำแหน่ง 1 แล้วดูว่าอีกหมู่ (Y) อยู่ตรงไหน'},
  {c:'<b>ortho (o-)</b> = อยู่ติดกัน = ตำแหน่ง 1,2'},
  {c:'<b>meta (m-)</b> = เว้น 1 ตำแหน่ง = 1,3'},
  {c:'<b>para (p-)</b> = ตรงข้ามกัน = 1,4 · ถ้า 2 หมู่ต่างกันและไม่มีชื่อสามัญ ให้เรียงตามตัวอักษร เช่น 1-bromo-2-chlorobenzene (b มาก่อน c → Br = ตำแหน่ง 1)'}
 ]});

/* ch3-a: cleavage */
AN.ch3.push({title:'Bond cleavage: Homolytic vs Heterolytic',vb:'0 0 640 280',
 draw(){let s='';const y1=86,y2=206;
  [y1,y2].forEach(y=>{s+=T(80,y,'A',{c:'big'})+T(180,y,'B',{c:'big'})+D(124,y)+D(136,y)});
  s+=T(130,y1-50,'Homolytic',{c:'lab b',s:'1'})+T(130,y2-50,'Heterolytic',{c:'lab b',s:'2'});
  s+=A(126,y1-8,108,y1-36,88,y1-20,{fish:1,s:'1'})+A(134,y1-8,152,y1-36,172,y1-20,{fish:1,s:'1'});
  s+=G(RX(232,y1,300,y1)+T(370,y1,'A•',{c:'big red'})+T(420,y1,'+')+T(470,y1,'•B',{c:'big red'}),{s:'1'});
  s+=A(130,y2+9,156,y2+42,178,y2+18,{s:'2'});
  s+=G(RX(232,y2,300,y2)+T(370,y2,'A⁺',{c:'big'})+T(420,y2,'+')+T(470,y2,':B⁻',{c:'big'}),{s:'2'});
  s+=T(575,y1,'radical',{c:'sm acc b',s:'3'})+T(575,y1+22,'reaction',{c:'lab',s:'3'});
  s+=T(575,y2,'cation + anion',{c:'sm acc b',s:'3'})+T(575,y2+22,'ionic (polar)',{c:'lab',s:'3'});
  return s;},
 steps:[
  {c:'พันธะ A–B มี e⁻ 1 คู่ (2 ตัว) แชร์กันอยู่ · พันธะแตกได้ 2 แบบ'},
  {c:'<b>Homolytic cleavage</b> (แตกแบบสมมาตร): แต่ละอะตอมได้ e⁻ ไป 1 ตัว → ได้ <b>radical</b> 2 ตัว · ลูกศรหัวเดียว (fishhook) = e⁻ 1 ตัว · มักต้องใช้แสง (hν) หรือความร้อน'},
  {c:'<b>Heterolytic cleavage</b> (แตกแบบไม่สมมาตร): อะตอมที่ EN สูงกว่า (B) เอา e⁻ ไปทั้งคู่ → ได้ cation (A⁺) และ anion (B⁻) · ลูกศรหัวเต็ม = e⁻ 1 คู่'},
  {c:'สรุป: homolytic → <b>radical reaction</b> · heterolytic → <b>ionic / polar reaction</b>'}
 ]});

/* ch3-b: intermediates */
AN.ch3.push({title:'Reactive intermediates ของคาร์บอน',vb:'0 0 640 310',
 draw(){let s='';const y=115;
  const planar=(x,lab,dot)=>{let q=E(x,y-30,10,20,{c:dot?'lobe':'lobe empty'})+E(x,y+30,10,20,{c:dot?'lobe':'lobe empty'});
   [[180],[30],[-30]].forEach(([a])=>{const[ex,ey]=pt(x,y,46,a),[lx,ly]=pt(x,y,60,a);q+=L(x,y,ex,ey)+T(lx,ly,'R',{c:'lab'})});
   if(dot)q+=D(x,y-34,{c:'r'});return q+T(x,y,lab,{c:'b'})};
  const pyr=(x,lab,angs)=>{let q='';angs.forEach(a=>{const[ex,ey]=pt(x,y,46,a),[lx,ly]=pt(x,y,60,a);q+=L(x,y,ex,ey)+T(lx,ly,'R',{c:'lab'})});
   return q+D(x-6,y-22)+D(x+6,y-22)+T(x,y,lab,{c:'b'})};
  const labs=(x,a,b,c)=>T(x,200,a,{c:'b'})+T(x,222,b,{c:'lab'})+T(x,244,c,{c:'lab'});
  s+=G(planar(80,'C⁺',false)+labs(80,'carbocation','6e⁻ · sp²','electrophile'),{s:'0',h:'=0'});
  s+=G(planar(240,'C•',true)+labs(240,'radical','7e⁻ · sp²','ไม่มีประจุ · ไวมาก'),{s:'1',h:'=1'});
  s+=G(pyr(400,'C⁻',[210,330,270])+labs(400,'carbanion','8e⁻ · sp³','nucleophile'),{s:'2',h:'=2'});
  s+=G(pyr(560,'C',[210,330])+labs(560,'carbene','6e⁻ · 2 พันธะ','ไวมาก (ขาด e⁻)'),{s:'3',h:'=3'});
  s+=G(L(20,264,300,264,{c:'mute'})+T(160,288,'เสถียร: 3° > 2° > 1° > CH₃',{c:'sm b acc'})+L(330,264,470,264,{c:'mute'})+T(400,288,'CH₃⁻ > 1° > 2° > 3°',{c:'sm b acc'}),{s:'4'});
  return s;},
 steps:[
  {c:'<b>Carbocation</b> (C⁺): 3 พันธะ e⁻ วงนอก 6 ตัว (ขาด) · sp² แบนราบ 120° · p orbital ว่าง → เป็น <b>electrophile</b> แรง'},
  {c:'<b>Carbon radical</b> (C•): 3 พันธะ 7 e⁻ · sp² เหมือน carbocation แต่ p orbital มี e⁻ 1 ตัว · ไม่มีประจุ แต่ไวต่อปฏิกิริยามาก'},
  {c:'<b>Carbanion</b> (C⁻): 3 พันธะ + lone pair 1 คู่ = 8 e⁻ · sp³ ทรง trigonal pyramid → เป็น <b>nucleophile</b> แรง'},
  {c:'<b>Carbene</b>: C มีแค่ 2 พันธะ 6 e⁻ ไม่มีประจุ → ขาด e⁻ ไวต่อปฏิกิริยามาก'},
  {c:'ความเสถียร: carbocation และ radical → <b>3° > 2° > 1° > methyl</b> (หมู่ alkyl ช่วยจ่าย e⁻) · carbanion เรียงกลับกัน เพราะ alkyl ดัน e⁻ เข้าไปเพิ่มภาระให้ประจุลบ'}
 ]});

/* ch3-c: SN2 concerted */
AN.ch3.push({title:'Concerted mechanism: OH⁻ + CH₃Br → CH₃OH + Br⁻',vb:'0 0 640 280',
 draw(){let s='';
  let g=T(80,150,'HO⁻',{c:'big'})+D(110,142)+D(110,158)+L(260,150,260,104)+L(260,150,260,196)+L(260,150,226,172)+T(260,96,'H')+T(260,204,'H')+T(218,178,'H');
  g+=L(260,150,345,150)+T(260,150,'C',{c:'b'})+T(284,128,'δ+',{c:'lab'})+T(362,150,'Br',{c:'b'})+T(362,124,'δ−',{c:'lab'});
  s+=G(g,{s:'0-1'});
  s+=A(114,144,176,92,244,140,{s:'=1'})+A(305,156,330,190,356,166,{s:'=1'});
  g=`<path d="M112 70 h-12 v160 h12" class="bd"/><path d="M500 70 h12 v160 h-12" class="bd"/>`+T(528,70,'‡',{c:'b'});
  g+=T(148,150,'HO',{c:'b'})+L(168,150,285,150,{c:'dash'})+L(315,150,438,150,{c:'dash'})+T(300,150,'C',{c:'b'})+T(460,150,'Br',{c:'b'});
  g+=L(300,150,300,104)+L(300,150,300,196)+L(300,150,272,176)+T(300,96,'H')+T(300,204,'H')+T(264,182,'H')+T(148,122,'δ−',{c:'lab'})+T(460,122,'δ−',{c:'lab'});
  s+=G(g,{s:'=2'});
  g=T(122,150,'HO',{c:'b'})+L(142,150,220,150)+T(232,150,'C',{c:'b'})+L(232,150,232,104)+L(232,150,232,196)+L(232,150,266,172)+T(232,96,'H')+T(232,204,'H')+T(276,178,'H');
  g+=T(360,150,'+',{c:'big'})+T(440,150,'Br⁻',{c:'big'});
  s+=G(g,{s:'3'});
  return s;},
 steps:[
  {c:'OH⁻ (nucleophile มี e⁻ เหลือ) เจอ CH₃–Br · Br มี EN สูงกว่า C → C เป็น δ+'},
  {c:'ลูกศร 2 อันเกิด<b>พร้อมกัน</b>: lone pair ของ O โจมตี C จาก<b>ด้านหลัง</b> (backside) ขณะเดียวกัน e⁻ ของพันธะ C–Br ย้ายไปอยู่กับ Br'},
  {c:'<b>Transition state</b> [ ]‡: พันธะ O···C กำลังเกิด C···Br กำลังแตก (เส้นประ) · พลังงานสูงสุด แยกเป็นสารออกมาไม่ได้'},
  {c:'ได้ CH₃OH + Br⁻ · H ทั้ง 3 พลิกไปอีกด้านเหมือนร่มโดนลมตีกลับ · เกิดในขั้นตอนเดียว = <b>concerted</b> ไม่มี intermediate · จัดเป็น <b>nucleophilic substitution</b>'}
 ]});

/* ch4-a: radical chlorination */
AN.ch4.push({title:'Radical chain: Chlorination ของ methane',vb:'0 0 640 340',
 draw(){let s='';const X=180;
  s+=T(320,36,'CH₄ + Cl₂  →  CH₃Cl + HCl   (hν)',{c:'big'});
  const row=(y,lab,eq,spec)=>G(T(24,y,lab,{c:'lab b start'})+EQ(X,y,eq),{s:spec,h:'='+spec});
  s+=row(100,'Initiation',`Cl–Cl  →  ${R_('Cl•')} + ${R_('•Cl')}`,'1');
  s+=row(155,'Propagation 1',`${R_('Cl•')} + H–CH₃  →  H–Cl + ${R_('•CH₃')}`,'2');
  s+=row(210,'Propagation 2',`${R_('•CH₃')} + Cl–Cl  →  ${AC('CH₃–Cl')} + ${R_('Cl•')}`,'3');
  s+=A(418,204,470,183,422,166,{s:'3'})+T(500,183,'chain',{c:'lab b',s:'3'});
  s+=G(T(24,262,'Termination',{c:'lab b start'})+EQ(X,262,`${R_('Cl•')} + ${R_('•Cl')}  →  Cl₂`)+EQ(X,292,`${R_('•CH₃')} + ${R_('•Cl')}  →  CH₃Cl`)+EQ(X,322,`${R_('•CH₃')} + ${R_('•CH₃')}  →  CH₃CH₃`),{s:'4',h:'=4'});
  return s;},
 steps:[
  {c:'ปฏิกิริยารวม: halogenation ของ alkane ต้องมี<b>แสง (hν)</b> หรือความร้อน · เป็น <b>radical substitution</b> (H ถูกแทนที่ด้วย Cl)'},
  {c:'<b>Initiation</b> (ขั้นเริ่มต้น): แสงทำให้ Cl–Cl แตกแบบ homolytic → Cl• 2 ตัว'},
  {c:'<b>Propagation 1</b>: Cl• ดึง H จาก CH₄ → HCl + methyl radical (•CH₃)'},
  {c:'<b>Propagation 2</b>: •CH₃ ดึง Cl จาก Cl₂ → CH₃Cl (product) + Cl• ตัวใหม่ ซึ่งวนกลับไปทำ propagation 1 ต่อ → <b>chain reaction</b>'},
  {c:'<b>Termination</b> (ขั้นสิ้นสุด): radical 2 ตัวจับคู่กัน → ไม่มี radical ใหม่ ปฏิกิริยาจึงหยุด'}
 ]});

/* ch4-b: Newman */
AN.ch4.push({title:'Conformation ของ ethane (Newman projection)',vb:'0 0 640 290',
 draw(){let s='';const cx=170,cy=140;let back='';
  [30,150,270].forEach((d,i)=>{const[x1,y1]=pt(cx,cy,48,d),[x2,y2]=pt(cx,cy,84,d),[bx,by]=pt(cx,cy,93,d);back+=L(x1,y1,x2,y2)+`<circle cx="${bx}" cy="${by}" r="9" class="ball ${i==0?'ballA':''}"/>`});
  s+=`<circle cx="${cx}" cy="${cy}" r="48" class="ncirc"/>`+`<g id="nwBack" class="mv" style="transform-origin:${cx}px ${cy}px">${back}</g>`;
  [90,210,330].forEach((d,i)=>{const[x2,y2]=pt(cx,cy,84,d),[bx,by]=pt(cx,cy,93,d);s+=L(cx,cy,x2,y2)+`<circle cx="${bx}" cy="${by}" r="9" class="ball ${i==0?'ballB':''}"/>`});
  s+=`<circle cx="${cx}" cy="${cy}" r="4" class="e"/>`+T(cx,268,'จุดกลาง = C หน้า · วงกลม = C หลัง',{c:'lab'});
  // energy plot
  const x0=345,y0=215;let d='';for(let f=0;f<=180;f+=3){const x=x0+f*1.4,y=y0-85*(1-Math.cos(3*f*Math.PI/180))/2;d+=(f?'L':'M')+r(x)+' '+r(y)+' '}
  s+=`<line x1="335" y1="230" x2="612" y2="230" class="rxn" marker-end="url(#ax)"/><line x1="335" y1="230" x2="335" y2="96" class="rxn" marker-end="url(#ax)"/>`;
  s+=T(335,84,'E',{c:'lab'})+T(474,272,'มุมที่หมุน (0° → 180°)',{c:'lab'});
  s+=`<path d="${d}" class="curve"/>`;
  s+=T(345,246,'staggered',{c:'lab'})+T(513,246,'staggered',{c:'lab'})+T(429,114,'eclipsed',{c:'lab'})+T(597,114,'eclipsed',{c:'lab'});
  s+=`<circle id="nwMark" r="7" class="mark mv" cx="0" cy="0"/>`;
  s+=T(474,165,'ต่าง ~12 kJ/mol',{c:'sm red b',s:'=1'});
  return s;},
 steps:[
  {c:'<b>Newman projection</b>: มองตามแนวแกนพันธะ C–C · <b>Staggered</b>: พันธะ C–H ของ C หน้าและหลังเหลื่อมกัน อยู่ห่างกันที่สุด → พลังงานต่ำ <b>เสถียรที่สุด</b>',set:{nwBack:'rotate(0deg)',nwMark:'translate(345px,215px)'}},
  {c:'หมุนรอบพันธะเดี่ยว (σ หมุนได้อิสระ) 60° → <b>Eclipsed</b>: พันธะหน้าและหลังทับกัน e⁻ ผลักกัน → พลังงานสูง <b>เสถียรน้อยที่สุด</b>',set:{nwBack:'rotate(-55deg)',nwMark:'translate(429px,130px)'}},
  {c:'หมุนต่ออีก 60° → กลับมา staggered · รูปแบบต่างๆ ที่ได้จากการหมุนรอบพันธะเดี่ยวเรียกว่า <b>conformation</b> (conformer)',set:{nwBack:'rotate(-120deg)',nwMark:'translate(513px,215px)'}}
 ]});

/* ch5-a: Markovnikov */
AN.ch5.push({title:'Electrophilic addition ของ HBr (Markovnikov)',vb:'0 0 640 280',
 draw(){let s='';
  const me=(x,y)=>L(x,y,x-44,y-34)+L(x,y,x-44,y+34)+T(x-60,y-42,'H₃C')+T(x-60,y+42,'H₃C');
  let g=me(180,150)+B2(192,150,252,150)+T(180,150,'C',{c:'b'})+T(276,150,'CH₂');
  g+=L(392,90,446,90)+T(380,90,'H',{c:'b'})+T(462,90,'Br',{c:'b'})+T(380,66,'δ+',{c:'lab'})+T(462,66,'δ−',{c:'lab'});
  s+=G(g,{s:'0-1'});
  s+=A(222,143,292,72,366,88,{s:'=1'})+A(420,84,440,58,458,74,{s:'=1'});
  g=me(180,150)+L(192,150,254,150)+T(180,150,'C⁺',{c:'b red'})+T(278,150,'CH₃')+T(278,176,'H ใหม่',{c:'lab acc'})+T(180,230,'3° carbocation',{c:'sm b acc'})+T(440,150,'Br⁻',{c:'big'});
  s+=G(g,{s:'2-3'});
  s+=G(T(520,60,'ถ้า H ไปลง C กลาง',{c:'lab'})+T(520,82,'→ 1° carbocation ✗',{c:'lab bad'}),{s:'=2'});
  s+=A(420,138,318,82,196,136,{s:'=3'});
  g=me(180,150)+L(192,150,254,150)+L(180,138,180,100)+T(180,150,'C',{c:'b'})+T(278,150,'CH₃')+T(180,86,'Br',{c:'b acc'});
  g+=T(330,248,'2-bromo-2-methylpropane · major (94%)',{c:'sm b acc'})+T(470,110,'Markovnikov:',{c:'lab b'})+T(470,132,'H ลง C ที่มี H มากกว่า',{c:'lab'});
  s+=G(g,{s:'4'});
  return s;},
 steps:[
  {c:'2-methylpropene + HBr · พันธะ π ของ C=C มี e⁻ หนาแน่น (e⁻ rich) · H ใน H–Br เป็น δ+ (electrophile)'},
  {c:'ขั้นที่ 1: e⁻ จากพันธะ π ไปจับ H⁺ พร้อมกับ e⁻ ของพันธะ H–Br ย้ายไปที่ Br → ได้ Br⁻'},
  {c:'H ไปลง C ที่มี H มากกว่า (CH₂) → ได้ <b>3° carbocation</b> ที่เสถียรที่สุด · ถ้าไปลงอีกฝั่งจะได้ 1° carbocation ซึ่งไม่เสถียร'},
  {c:'ขั้นที่ 2: Br⁻ (nucleophile) ใช้ lone pair เข้าจับ C⁺'},
  {c:'ได้ 2-bromo-2-methylpropane เป็น major product · <b>Markovnikov rule</b>: H⁺ ไป C ที่มี alkyl น้อยกว่า X⁻ ไป C ที่มี alkyl มากกว่า · เป็น <b>electrophilic addition</b> ผ่าน carbocation'}
 ]});

/* ch5-b: anti-Markovnikov */
AN.ch5.push({title:'HBr + peroxide (ROOR): Anti-Markovnikov',vb:'0 0 640 300',
 draw(){let s='';const X=165;
  s+=T(320,30,'CH₂=CHCH₂CH₃ + HBr',{c:'big'});
  s+=T(320,60,'ไม่มี ROOR → 2-bromobutane · มี ROOR → 1-bromobutane',{c:'sm b acc'});
  const row=(y,lab,eq,spec)=>G(T(24,y,lab,{c:'lab b start'})+EQ(X,y,eq),{s:spec,h:'='+spec});
  s+=row(112,'Initiation',`RO–OR  →  2 ${R_('RO•')}`,'1');
  s+=row(162,'Propagation 1',`${R_('RO•')} + H–Br  →  RO–H + ${R_('Br•')}`,'2');
  s+=row(212,'Propagation 2',`${R_('Br•')} + CH₂=CH–C₂H₅  →  BrCH₂–${R_('•CH')}–C₂H₅`,'3');
  s+=T(548,238,'2° radical ✓',{c:'sm b okc',s:'3'});
  s+=row(272,'Propagation 3',`BrCH₂${R_('•CH')}C₂H₅ + HBr → ${AC('BrCH₂CH₂C₂H₅')} + ${R_('Br•')}`,'4');
  return s;},
 steps:[
  {c:'ถ้ามี <b>peroxide (ROOR)</b> กลไกเปลี่ยนจาก carbocation เป็น <b>radical</b> → Br ไปลง C ปลาย ได้ผลกลับข้างกับ Markovnikov · peroxide effect ใช้กับ <b>HBr</b>'},
  {c:'<b>Initiation</b>: พันธะ O–O อ่อน แตกแบบ homolytic ด้วยแสงหรือความร้อน → RO• (alkoxyl radical)'},
  {c:'RO• ดึง H จาก HBr → ได้ <b>Br•</b> ซึ่งตอนนี้เป็น electrophile (ต้องการ e⁻ อีก 1 ตัวให้ครบ octet)'},
  {c:'Br• เข้าจับ C ปลาย (CH₂) ใช้ e⁻ 1 ตัวจากพันธะ π → radical ไปอยู่ที่ C ตัวที่ 2 = <b>2° radical</b> ซึ่งเสถียรกว่า 1° radical'},
  {c:'radical ดึง H จาก HBr → ได้ <b>1-bromobutane</b> + Br• ตัวใหม่ วนต่อเป็น chain'}
 ]});

/* ch5-c: E/Z */
AN.ch5.push({title:'ระบบ E,Z: 1-bromo-1-chloro-2-fluoroethene',vb:'0 0 640 280',
 draw(){let s='';
  s+=L(270,150,222,102)+L(270,150,222,198)+L(370,150,418,102)+L(370,150,418,198)+B2(282,150,358,150)+T(270,150,'C',{c:'b'})+T(370,150,'C',{c:'b'});
  s+=T(208,88,'Br',{c:'big',h:'1'})+T(208,212,'Cl',{c:'big'})+T(150,88,'Z = 35',{c:'lab',s:'1'})+T(150,212,'Z = 17',{c:'lab',s:'1'});
  s+=`<g id="ezF" class="mv">${T(432,88,'F',{c:'big',h:'2'})+T(492,88,'Z = 9',{c:'lab',s:'2'})}</g>`;
  s+=`<g id="ezH" class="mv">${T(432,212,'H',{c:'big'})+T(492,212,'Z = 1',{c:'lab',s:'2'})}</g>`;
  s+=P('M222 70 Q320 26 418 70',{c:'zline',s:'=3'})+T(320,256,'Z (zusammen = ข้างเดียวกัน)',{c:'big acc',s:'=3'});
  s+=P('M226 98 L414 202',{c:'zline',s:'4'})+T(320,256,'E (entgegen = ตรงข้าม)',{c:'big acc',s:'4'});
  return s;},
 steps:[
  {c:'C แต่ละตัวของพันธะคู่มี 2 หมู่ที่ต่างกัน และทั้ง 4 หมู่ไม่ซ้ำกันเลย → บอก cis/trans ไม่ได้ ต้องใช้ระบบ <b>E,Z</b>',set:{ezF:'translate(0px,0px)',ezH:'translate(0px,0px)'}},
  {c:'Rule 1: เทียบ <b>atomic number</b> ของอะตอมที่ต่อกับ C โดยตรง · C ซ้าย: Br (35) > Cl (17) → Br มี priority สูงกว่า'},
  {c:'C ขวา: F (9) > H (1) → F มี priority สูงกว่า'},
  {c:'หมู่ priority สูง (Br และ F) อยู่<b>ข้างเดียวกัน</b> → <b>Z</b>-1-bromo-1-chloro-2-fluoroethene'},
  {c:'ถ้าสลับ F กับ H → หมู่ priority สูงอยู่<b>คนละข้าง</b> → <b>E</b>-isomer',set:{ezF:'translate(0px,124px)',ezH:'translate(0px,-124px)'}}
 ]});

/* ch6-a: triple bond + s character */
AN.ch6.push({title:'Triple bond และ % s character',vb:'0 0 640 290',
 draw(){let s='';let g='';
  g+=E(310,140,96,52,{c:'cloud',s:'=3'});
  g+=E(310,108,64,15,{s:'2'})+E(310,172,64,15,{s:'2'})+E(310,140,78,34,{c:'ring',s:'2'});
  g+=L(124,140,226,140,{h:'=1'})+B3(254,140,366,140,{hm:'=1'})+L(394,140,496,140,{h:'=1'});
  g+=T(110,140,'H',{c:'big'})+T(240,140,'C',{c:'big'})+T(380,140,'C',{c:'big'})+T(510,140,'H',{c:'big'});
  g+=T(310,226,'H–C–C = 180° · linear',{c:'lab',s:'=0'});
  g+=T(176,118,'σ (sp–s)',{c:'lab b acc',s:'=1'})+T(310,112,'σ (sp–sp)',{c:'lab b acc',s:'=1'})+T(446,118,'σ (sp–s)',{c:'lab b acc',s:'=1'});
  g+=T(410,94,'π₁',{c:'b acc',s:'=2'})+T(310,196,'π₂ (หน้า–หลัง)',{c:'lab b acc',s:'=2'});
  g+=T(310,226,'e⁻ rich → ทำปฏิกิริยากับ electrophile',{c:'sm b red',s:'=3'});
  s+=G(g,{s:'0-3'});
  g=T(320,22,'% s character ของ C–H',{c:'lab b'});
  [[160,25,'sp³ · ethane','pKa ≈ 50'],[320,33,'sp² · ethene','pKa ≈ 44'],[480,50,'sp · ethyne','pKa ≈ 25']].forEach(([x,p,a,b],i)=>{const h=p*3.6;g+=`<rect x="${x-34}" y="${240-h}" width="68" height="${h}" rx="4" class="bar ${i==2?'top':''}"/>`+T(x,240-h-14,p+'%',{c:'b'})+T(x,258,a,{c:'sm'})+T(x,279,b,{c:'lab'})});
  s+=G(g,{s:'4'});
  return s;},
 steps:[
  {c:'Ethyne (HC≡CH): C เป็น <b>sp</b> → โมเลกุลเป็นเส้นตรง มุม 180°'},
  {c:'<b>σ bonds</b> (ซ้อนหัวชนหัว แข็งแรง): C–H มาจาก sp–s · C–C มาจาก sp–sp'},
  {c:'<b>2 π bonds</b> จาก p–p ซ้อนด้านข้าง 2 ชุด (บน–ล่าง และ หน้า–หลัง) · triple bond = 1σ + 2π'},
  {c:'π 2 ชุดรวมเป็นเมฆ e⁻ ทรงกระบอกรอบแกนโมเลกุล → alkyne เป็นโมเลกุล e⁻ rich ทำ <b>electrophilic addition</b> ได้เหมือน alkene'},
  {c:'% s มาก → e⁻ อยู่ใกล้นิวเคลียส → C มี EN สูงขึ้น (sp > sp² > sp³) · H ของ ethyne จึงเป็นกรด<b>แรงที่สุด</b>ในสามตัวนี้ (แต่ยังเป็นกรดอ่อนมาก) · pKa ยิ่งน้อย = กรดยิ่งแรง'}
 ]});

/* ch6-b: hydration keto-enol */
AN.ch6.push({title:'Hydration ของ alkyne: enol → ketone',vb:'0 0 640 280',
 draw(){let s='';
  s+=G(T(170,140,'H₃C',{c:'big'})+L(194,140,248,140)+T(262,140,'C',{c:'big'})+B3(276,140,346,140)+T(360,140,'C',{c:'big'})+L(374,140,424,140)+T(438,140,'H',{c:'big'})+T(540,140,'+ H₂O',{c:'big'})+T(540,168,'H₂SO₄ (HgSO₄)',{c:'lab'}),{s:'=0'});
  let g=T(206,150,'H₃C',{c:'big'})+L(230,150,288,150)+T(300,150,'C',{c:'big'})+B2(314,150,370,150)+T(392,150,'CH₂',{c:'big'})+L(300,138,300,98)+T(300,86,'O',{c:'big'})+L(312,80,336,68)+T(346,62,'H',{c:'big'})+T(300,214,'enol (ene + ol)',{c:'sm b'});
  s+=G(g,{s:'1-2'});
  s+=T(452,96,'H⁺',{c:'big red',s:'=2'})+A(346,144,384,104,436,98,{s:'=2'})+A(326,76,346,106,310,114,{s:'=2'});
  g=T(206,150,'H₃C',{c:'big'})+L(230,150,288,150)+T(300,150,'C',{c:'big'})+L(312,150,370,150)+T(392,150,'CH₃',{c:'big'})+B2(300,138,300,98)+T(300,86,'O',{c:'big acc'})+T(300,214,'acetone (keto) · เสถียรกว่า',{c:'sm b acc'})+T(320,250,'enol ⇌ keto (tautomers) · สมดุลเอียงไปทาง keto',{c:'lab'});
  s+=G(g,{s:'3'});
  return s;},
 steps:[
  {c:'Propyne + H₂O มีกรดเป็น catalyst · ตาม Markovnikov: H ไปลง C ปลาย OH ไปลง C กลาง'},
  {c:'ได้ <b>enol</b> = ene (C=C) + ol (OH ติดกับ C ที่เป็น sp²) · enol ไม่เสถียร'},
  {c:'<b>Tautomerization</b>: π ของ C=C รับ H⁺ ที่ C ปลาย และ O–H ปล่อย H⁺ ให้ e⁻ คู่นั้นสร้าง C=O · มีแค่ H กับพันธะคู่ที่ย้ายตำแหน่ง'},
  {c:'ได้ <b>ketone</b> (acetone) · keto กับ enol เป็น <b>tautomers</b> ที่สมดุลกัน แต่ keto เสถียรกว่ามาก จึงเป็น product หลัก'}
 ]});

/* ch6-c: hydrogenation picker */
AN.ch6.push({title:'Hydrogenation ของ alkyne: เลือก reagent',vb:'0 0 640 290',chips:['4-octyne','H₂ / Pd','H₂ / Lindlar','Na / NH₃(l)'],
 draw(){let s='';
  s+=T(140,62,'C₃H₇',{c:'big'})+L(168,62,226,62)+T(240,62,'C',{c:'big'})+B3(254,62,346,62)+T(360,62,'C',{c:'big'})+L(374,62,432,62)+T(460,62,'C₃H₇',{c:'big'});
  s+=RX(300,92,300,146,{s:'1'});
  s+=T(318,118,'H₂, Pd/Pt/Ni',{c:'sm b red start',s:'=1'})+T(318,118,'H₂, Lindlar catalyst',{c:'sm b red start',s:'=2'})+T(318,118,'Na หรือ Li / NH₃(l)',{c:'sm b red start',s:'=3'});
  s+=G(T(300,198,'CH₃(CH₂)₆CH₃',{c:'big'})+T(300,236,'octane (alkane) · เติม H₂ 2 โมล',{c:'sm b acc'}),{s:'=1'});
  const alk=(trans)=>{let q=B2(266,200,334,200)+T(254,200,'C',{c:'big'})+T(346,200,'C',{c:'big'})+L(248,190,214,170)+T(190,160,'C₃H₇',{c:'big'})+L(248,210,222,232)+T(212,244,'H',{c:'big'});
    q+=trans?L(352,210,386,232)+T(412,244,'C₃H₇',{c:'big'})+L(352,190,378,170)+T(388,158,'H',{c:'big'}):L(352,190,386,170)+T(412,160,'C₃H₇',{c:'big'})+L(352,210,378,232)+T(388,244,'H',{c:'big'});return q};
  s+=G(alk(false)+T(300,276,'cis-4-octene · syn-addition',{c:'sm b acc'}),{s:'=2'});
  s+=G(alk(true)+T(300,276,'trans-4-octene · anti-addition',{c:'sm b acc'}),{s:'=3'});
  return s;},
 steps:[
  {c:'4-octyne (internal alkyne, C₃H₇ = propyl) · กดเลือก reagent เพื่อดู product'},
  {c:'H₂ + Pd, Pt หรือ Ni: เติม H₂ จนสุด (2 เท่า) → <b>alkane</b> (octane)'},
  {c:'<b>Lindlar catalyst</b> (Pd ที่ถูกลดความว่องไว) หยุดที่ alkene · H 2 ตัวเข้าข้างเดียวกัน (syn) → <b>cis-alkene</b>'},
  {c:'<b>Na หรือ Li ใน NH₃ เหลว</b>: H เข้าคนละข้าง (anti) → <b>trans-alkene</b>'}
 ]});

/* ch6-d: acetylide */
AN.ch6.push({title:'Acetylide anion: ต่อโซ่คาร์บอน',vb:'0 0 640 250',
 draw(){let s='';const X=150;
  s+=G(T(24,46,'Step 1',{c:'lab b start'})+EQ(X,46,`CH₃C≡C–H + NaNH₂  →  ${R_('CH₃C≡C:⁻')} Na⁺ + NH₃`)+T(X,76,'terminal alkyne เสีย H⁺ ให้เบสแรง → acetylide anion',{c:'lab start'}),{h:'=0'});
  s+=G(T(24,130,'Step 2',{c:'lab b start'})+EQ(X,130,`${R_('CH₃C≡C:⁻')} + CH₃–Br  →  ${AC('CH₃C≡C–CH₃')} + Br⁻`)+T(X,160,'acetylide (Nu⁻) แทนที่ Br · ใช้ CH₃X หรือ 1° alkyl halide',{c:'lab start'}),{s:'1',h:'=1'});
  s+=T(320,220,'propyne (3 C) → 2-butyne (4 C)',{c:'big acc',s:'2'});
  return s;},
 steps:[
  {c:'Terminal alkyne (H ติดกับ C sp) เป็นกรดอ่อน เมื่อเจอเบสแรงอย่าง <b>NaNH₂</b> (sodium amide) จะเสีย H⁺ → <b>acetylide anion</b>'},
  {c:'Acetylide มี lone pair บน C ที่มีประจุลบ → เป็น <b>nucleophile</b> แรง เข้าแทนที่ halogen ใน alkyl halide (alkylation)'},
  {c:'ผลลัพธ์: โซ่คาร์บอนยาวขึ้น · เป็นวิธีสังเคราะห์ internal alkyne จาก terminal alkyne'}
 ]});


/* ---------- helpers for rings (kit 2) ---------- */
function VX(cx,cy,R,n,rot){const a=[];for(let k=0;k<n;k++)a.push(pt(cx,cy,R,rot-360/n*k));return a}
/* polygon ring: lab={k:'N'} vertex labels, dbl=[edge k = v[k]→v[k+1]], circ=aromatic circle */
function RING(cx,cy,R,n,o={}){const rot=o.rot==null?90:o.rot,v=VX(cx,cy,R,n,rot);let s='';
  for(let k=0;k<n;k++){const a=v[k],b=v[(k+1)%n];s+=L(a[0],a[1],b[0],b[1]);
    if((o.dbl||[]).includes(k)){const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=cx-mx,dy=cy-my,dl=Math.hypot(dx,dy),ox=dx/dl*9,oy=dy/dl*9,sh=.18;
      s+=L(a[0]+(b[0]-a[0])*sh+ox,a[1]+(b[1]-a[1])*sh+oy,b[0]-(b[0]-a[0])*sh+ox,b[1]-(b[1]-a[1])*sh+oy)}}
  if(o.circ)s+=`<circle cx="${cx}" cy="${cy}" r="${r(R*.55)}" class="bd"/>`;
  Object.entries(o.lab||{}).forEach(([k,t])=>{const p=v[+k];s+=T(p[0],p[1],t,{c:'b'})});
  return G(s,o)}
/* substituent on vertex k of a 6-ring */
function SUB(cx,cy,R,k,t,o={}){const ang=90-60*k,a=pt(cx,cy,R,ang),b=pt(cx,cy,R+30,ang),c=pt(cx,cy,R+(o.far||52),ang);
  return G(L(a[0],a[1],b[0],b[1])+T(c[0],c[1],t,{c:o.c||'b'}),o)}

/* ch7-a: Hückel picker */
AN.ch7.push({title:'Hückel’s rule: aromatic หรือไม่',vb:'0 0 640 290',chips:['benzene','pyridine','pyrrole','cyclobutadiene','cyclooctatetraene'],
 draw(){let s='';const X=170,Y=148;
  s+=RING(X,Y,74,6,{dbl:[0,2,4],s:'=0'});
  s+=RING(X,Y,74,6,{dbl:[0,2,4],lab:{3:'N'},s:'=1'})+T(X,Y+106,'••  lone pair ใน sp²',{c:'sm b red',s:'=1'});
  s+=RING(X,Y+6,70,5,{dbl:[1,3],rot:-90,lab:{0:'N–H'},s:'=2'})+T(X,Y+110,'lone pair ของ N อยู่ใน p',{c:'sm b red',s:'=2'});
  s+=RING(X,Y,64,4,{dbl:[0,2],rot:45,s:'=3'});
  s+=RING(X,Y,78,8,{dbl:[0,2,4,6],rot:112.5,s:'=4'});
  const box=(i,a,b,c,ok)=>G(T(330,70,a,{c:'big start'})+T(330,124,b,{c:'start'})+T(330,178,c,{c:'big start '+(ok?'okc':'bad')}),{s:'='+i});
  s+=box(0,'π e⁻ = 6 (3 คู่ · เลขคี่)','4n + 2 = 6  →  n = 1','✓ aromatic',1);
  s+=box(1,'π e⁻ = 6 (C=C 3 พันธะ)','lone pair ใน sp² ไม่นับ · n = 1','✓ aromatic',1);
  s+=box(2,'π e⁻ = 4 + 2 = 6','C=C 2 พันธะ + lone pair · n = 1','✓ aromatic',1);
  s+=box(3,'π e⁻ = 4 (2 คู่ · เลขคู่)','4n + 2 = 4  →  n = ½','✗ not aromatic',0);
  s+=box(4,'π e⁻ = 8 (4 คู่ · เลขคู่)','4n + 2 = 8  →  n = 3/2','✗ not aromatic',0);
  s+=T(330,236,'เงื่อนไข: cyclic · planar · ทุกอะตอมมี p orbital',{c:'lab start'});
  return s;},
 steps:[
  {c:'<b>Benzene</b>: π e⁻ 6 ตัว (3 คู่) → 4n + 2 = 6 ได้ n = 1 เป็นจำนวนเต็ม → <b>aromatic</b>'},
  {c:'<b>Pyridine</b>: lone pair ของ N อยู่ใน <b>sp² orbital</b> ตั้งฉากกับ p orbital จึงไม่นับ · π e⁻ = 6 → aromatic'},
  {c:'<b>Pyrrole</b>: lone pair ของ N อยู่ใน <b>p orbital</b> จึงนับรวม · 4 + 2 = 6 → aromatic'},
  {c:'<b>Cyclobutadiene</b>: π e⁻ 4 ตัว (2 คู่ เลขคู่) → n = ½ ไม่เป็นจำนวนเต็ม → <b>not aromatic</b>'},
  {c:'<b>Cyclooctatetraene</b>: π e⁻ 8 ตัว (4 คู่ เลขคู่) → n = 3/2 → <b>not aromatic</b>'}
 ]});

/* ch7-b: EAS mechanism */
AN.ch7.push({title:'Electrophilic aromatic substitution ทีละขั้น',vb:'0 0 640 300',
 draw(){let s='';
  s+=G(RING(110,140,52,6,{circ:1})+T(196,140,'+ Y⁺',{c:'big red'})+T(110,230,'benzene = Nu',{c:'sm b'})+T(206,180,'E⁺',{c:'sm b red'}),{s:'0-3'});
  s+=A(126,104,170,78,192,124,{s:'=0'});
  s+=RX(236,140,262,140,{s:'1'})+T(249,116,'slow',{c:'lab',s:'1'});
  const v=VX(340,150,52,6,90);
  let g=L(v[0][0],v[0][1],v[1][0],v[1][1])+L(v[1][0],v[1][1],v[2][0],v[2][1])+L(v[2][0],v[2][1],v[3][0],v[3][1])+L(v[3][0],v[3][1],v[4][0],v[4][1])+L(v[4][0],v[4][1],v[5][0],v[5][1])+L(v[5][0],v[5][1],v[0][0],v[0][1]);
  g+=L(v[2][0]-7,v[2][1]-4,v[3][0],v[3][1]-11)+L(v[4][0]+7,v[4][1]-4,v[5][0]+7,v[5][1]+4);
  g+=T(v[1][0]-16,v[1][1]+4,'+',{c:'big red'});
  g+=L(v[0][0],v[0][1],v[0][0]-26,v[0][1]-34,{id:'hB'})+T(v[0][0]-34,v[0][1]-46,'H',{c:'b',id:'hT'})+L(v[0][0],v[0][1],v[0][0]+26,v[0][1]-34)+T(v[0][0]+36,v[0][1]-46,'Y',{c:'b acc'});
  s+=G(g,{s:'1-3'});
  s+=T(340,238,'carbocation (resonance 3 แบบ)',{c:'sm b',s:'1-3'});
  s+=T(236,44,':B',{c:'b',s:'=2'})+A(252,40,276,22,296,40,{s:'=2'});
  s+=RX(416,140,442,140,{s:'3'})+T(429,116,'fast',{c:'lab',s:'3'});
  s+=G(RING(530,150,52,6,{circ:1})+SUB(530,150,52,0,'Y',{c:'b acc',far:46})+T(530,238,'+ HB⁺ · aromatic อีกครั้ง',{c:'sm b acc'}),{s:'3'});
  s+=T(320,280,'สมการรวม: C₆H₅–H + Y⁺ → C₆H₅–Y + H⁺',{c:'lab',s:'3'});
  return s;},
 steps:[
  {c:'π e⁻ เหนือ–ใต้วงทำให้ benzene เป็น <b>nucleophile</b> · e⁻ คู่หนึ่งจากวงเข้าหา <b>electrophile (Y⁺)</b>'},
  {c:'<b>ขั้นที่ 1 (slow)</b>: ได้ <b>carbocation intermediate</b> ที่ C หนึ่งตัวกลายเป็น sp³ (มี H และ Y) · ประจุบวกกระจายได้ 3 ตำแหน่งด้วย resonance · วงเสีย aromaticity ชั่วคราว'},
  {c:'<b>ขั้นที่ 2 (fast)</b>: base (:B) ดึง <b>H⁺</b> ออกจาก C ตัวเดียวกับที่ Y เพิ่งต่อ · e⁻ ของพันธะ C–H ไหลกลับเข้าวง'},
  {c:'ได้วง <b>aromatic</b> คืน · เป็น <b>substitution</b> (Y แทน H) ไม่ใช่ addition เพราะ product ที่ยัง aromatic เสถียรกว่า'}
 ]});

/* ch7-c: 5 reactions picker */
AN.ch7.push({title:'5 ปฏิกิริยาของ benzene: เลือกดู reagent',vb:'0 0 640 300',chips:['Halogenation','Nitration','Sulfonation','FC acylation','FC alkylation'],
 draw(){let s='';
  s+=RING(110,130,50,6,{circ:1});
  s+=RX(196,130,392,130);
  const R=[['Br₂ / FeBr₃','Br','Br₂ + FeBr₃ → Br–Br⁺–FeBr₃⁻','E⁺ = Br⁺ · ได้ bromobenzene + HBr'],
   ['HNO₃ / H₂SO₄','NO₂','HNO₃ + H₂SO₄ → ⁺NO₂ + H₂O + HSO₄⁻','E⁺ = nitronium ion · ได้ nitrobenzene'],
   ['SO₃ / H₂SO₄ (fuming)','SO₃H','2 H₂SO₄ ⇌ ⁺SO₃H + H₂O + HSO₄⁻','E⁺ = ⁺SO₃H · ได้ benzenesulfonic acid · ย้อนกลับได้'],
   ['RCOCl / AlCl₃','COR','RCOCl + AlCl₃ → R–C≡O⁺ + AlCl₄⁻','E⁺ = acylium ion · ได้ ketone (C₆H₅COR)'],
   ['RCl / AlCl₃','R','RCl + AlCl₃ → R⁺ + AlCl₄⁻','E⁺ = R⁺ · ได้ alkylbenzene (C₆H₅R) + HCl']];
  R.forEach(([rg,sub,gen,res],i)=>{s+=G(T(294,108,rg,{c:'sm b red'})+RING(480,130,50,6,{circ:1})+SUB(480,130,50,0,sub,{c:'b acc',far:46})+
    T(320,234,gen,{c:'sm'})+T(320,268,res,{c:'sm b acc'}),{s:'='+i})});
  return s;},
 steps:[
  {c:'<b>Halogenation</b>: ต้องมี Lewis acid (FeBr₃ หรือ FeCl₃) รับ e⁻ คู่จาก Br₂ ทำให้ Br ปลายอีกด้านเป็น E⁺'},
  {c:'<b>Nitration</b>: H₂SO₄ เป็น catalyst ให้ H⁺ แก่ HNO₃ จนหลุด H₂O ได้ <b>nitronium ion (⁺NO₂)</b>'},
  {c:'<b>Sulfonation</b>: ใช้ fuming H₂SO₄ (SO₃ ใน H₂SO₄) หรือ H₂SO₄ เข้มข้น · ปฏิกิริยาย้อนกลับได้ (⇌)'},
  {c:'<b>Friedel–Crafts acylation</b>: acyl chloride หรือ acid anhydride + AlCl₃ ได้ <b>acylium ion</b> · ติดหมู่ acyl (R–C=O) ลงวง'},
  {c:'<b>Friedel–Crafts alkylation</b>: RCl + AlCl₃ ได้ <b>R⁺</b> · ติดหมู่ alkyl ลงวง'}
 ]});

/* ch7-d: substituent director */
AN.ch7.push({title:'หมู่แทนที่เดิมชี้ตำแหน่งหมู่ใหม่',vb:'0 0 640 300',chips:['–OH','–CH₃','–Cl','–NO₂','–CHO'],
 draw(){let s='';const X=150,Y=160,Rr=56;
  s+=RING(X,Y,Rr,6,{circ:1});
  const pos=VX(X,Y,Rr+24,6,90),nm=['','o','m','p','m','o'];
  [1,2,3,4,5].forEach(k=>s+=T(pos[k][0],pos[k][1],nm[k],{c:'lab'}));
  const D=[['–OH',[1,5,3],'o/p-directing activator','ให้ e⁻ (resonance) · เร็วกว่า benzene','nitration เร็ว ×1000','ortho 50% · para 50% · meta 0%'],
   ['–CH₃',[1,5,3],'o/p-directing activator','ให้ e⁻ (inductive) · เร็วกว่า benzene','toluene + HNO₃ → o + p','o/p attack ได้ 3° carbocation'],
   ['–Cl',[1,5,3],'o/p-directing deactivator','inductive ดึง e⁻ > resonance ให้ e⁻','nitration ช้า ×0.033','ช้าลง แต่ยังเข้า o, p'],
   ['–NO₂',[2,4],'meta-directing deactivator','ดึง e⁻ · ช้ากว่า benzene มาก','nitration ช้า ×6×10⁻⁸','o/p attack ได้ C⁺ ติดหมู่ดึง e⁻'],
   ['–CHO',[2,4],'meta-directing deactivator','ดึง e⁻ · ช้ากว่า benzene','ortho 19% · meta 72% · para 9%','product หลักเป็น meta']];
  D.forEach(([g,ks,a,b,c,d],i)=>{let q=SUB(X,Y,Rr,0,g,{c:'b acc',far:48});
    ks.forEach(k=>{const p=VX(X,Y,Rr+24,6,90)[k];q+=`<circle cx="${p[0]}" cy="${p[1]}" r="15" class="lobe"/>`+T(p[0],p[1],nm[k],{c:'b acc'})});
    q+=T(300,70,a,{c:'big start'})+T(300,120,b,{c:'start'})+T(300,170,c,{c:'start'})+T(300,220,d,{c:'start sm b acc'});
    s+=G(q,{s:'='+i})});
  s+=T(300,270,'วงกลมสีส้ม = ตำแหน่งที่หมู่ใหม่เข้าเป็นส่วนใหญ่',{c:'lab start'});
  return s;},
 steps:[
  {c:'<b>–OH</b> ให้ e⁻ ด้วย resonance → วงว่องไวขึ้นมาก · arenium ion จาก o/p attack เสถียรเพราะเกิด <b>oxonium ion</b>'},
  {c:'<b>–CH₃</b> ให้ e⁻ ด้วย inductive → เร็วขึ้น · o/p attack มีแบบที่เป็น <b>3° carbocation</b> จึงเสถียรกว่า meta'},
  {c:'<b>Halogen</b> เป็นข้อยกเว้น: ดึง e⁻ (inductive) มากกว่าให้ (resonance) → ช้าลง แต่ยังชี้ <b>ortho/para</b>'},
  {c:'<b>–NO₂</b> ดึง e⁻ แรง → ช้ามาก · o/p attack ทำให้ C⁺ อยู่ติดหมู่ดึง e⁻ ไม่เสถียร จึงไปทาง <b>meta</b>'},
  {c:'<b>–CHO</b> ดึง e⁻ → meta-director · ตัวอย่างในเอกสาร: meta 72%'}
 ]});

/* ch8-a: compare hydrocarbons */
AN.ch8.push({title:'เทียบ alkane · alkene · alkyne',vb:'0 0 640 290',chips:['Alkane','Alkene','Alkyne'],
 draw(){let s='';const cx=150,cy=130;
  const mol=(o)=>{let q=T(cx-50,cy,'C',{c:'big'})+T(cx+50,cy,'C',{c:'big'});
    q+=o===1?L(cx-36,cy,cx+36,cy):o===2?B2(cx-36,cy,cx+36,cy):B3(cx-36,cy,cx+36,cy);
    const ang=o===1?[[150,'H'],[210,'H'],[270,'H']]:o===2?[[140,'H'],[220,'H']]:[[180,'H']];
    ang.forEach(([a,t])=>{const p=pt(cx-50,cy,16,a),e=pt(cx-50,cy,52,a),f=pt(cx-50,cy,66,a);q+=L(p[0],p[1],e[0],e[1])+T(f[0],f[1],t)});
    ang.forEach(([a,t])=>{const b=180-a,p=pt(cx+50,cy,16,b),e=pt(cx+50,cy,52,b),f=pt(cx+50,cy,66,b);q+=L(p[0],p[1],e[0],e[1])+T(f[0],f[1],t)});
    return q};
  const D=[[1,'CₙH₂ₙ₊₂','sp³ · 109.5° · tetrahedral','σ ล้วน (sp³–sp³, sp³–s)','ทำปฏิกิริยายาก · combustion · halogenation'],
   [2,'CₙH₂ₙ','sp² · 120° · แบนราบ','C=C = 1σ + 1π · หมุนไม่ได้','addition (Markovnikov)'],
   [3,'CₙH₂ₙ₋₂','sp · 180° · linear','C≡C = 1σ + 2π · bp สูงสุด','addition 2 ครั้ง · terminal เป็นกรดอ่อน']];
  D.forEach(([o,f,h,b,r],i)=>{s+=G(mol(o)+T(cx,cy+92,f,{c:'big acc'})+T(320,70,h,{c:'big start'})+T(320,120,b,{c:'start'})+T(320,170,r,{c:'start sm b acc'}),{s:'='+i})});
  s+=T(320,236,'ทั้ง 3: nonpolar · van der Waals · เบากว่าน้ำ',{c:'lab start'});
  return s;},
 steps:[
  {c:'<b>Alkane</b>: พันธะเดี่ยวล้วน C เป็น sp³ · พันธะแข็งแรงและขั้วอ่อน จึงทำปฏิกิริยายาก ต้องใช้ความร้อนหรือแสง'},
  {c:'<b>Alkene</b>: C=C ประกอบด้วย σ (sp²–sp²) + π (p–p) · π ทำให้ e⁻ rich เกิด <b>electrophilic addition</b> ง่าย'},
  {c:'<b>Alkyne</b>: C≡C = 1σ + 2π · เติมได้ 2 ครั้ง · H ของ terminal alkyne เป็นกรดอ่อน (sp > sp² > sp³)'}
 ]});

/* ch8-b: reaction types */
AN.ch8.push({title:'ประเภทปฏิกิริยา: เลือกดูรูปแบบ',vb:'0 0 640 260',chips:['Substitution','Addition','Elimination','Oxidation','Reduction','Rearrangement'],
 draw(){let s='';
  const D=[['A–B + C–D  →  A–C + B–D','R–Cl + OH⁻ → R–OH + Cl⁻','แลกเปลี่ยนส่วนของโมเลกุล · ด้วย Nu⁻, E⁺ หรือ radical'],
   ['C=C + X–Y  →  X–C–C–Y','cyclohexene + HCl → chlorocyclohexane','ไม่อิ่มตัว → อิ่มตัว (สร้างพันธะ σ)'],
   ['X–C–C–Y  →  C=C + X–Y','OH⁻ + CH₃CH₂Br (Δ) → CH₂=CH₂ + H₂O + Br⁻','กำจัดโมเลกุลเล็ก → ไม่อิ่มตัว (สร้างพันธะ π)'],
   ['RCH₃ → RCH₂OH → RCHO → RCOOH','เพิ่ม O หรือ ลด H','oxidizing agent: KMnO₄ · K₂Cr₂O₇ · O₃'],
   ['RCOOH → RCHO → RCH₂OH → RCH₃','ลด O หรือ เพิ่ม H','reducing agent: LiAlH₄ · NaBH₄ · H₂/Pt, Pd, Ni'],
   ['โครง C ย้ายที่ภายในโมเลกุล','diol + H⁺ → ketone ที่โครงเปลี่ยน + H₂O','อาศัยความร้อน แสง หรือตัวเร่ง']];
  D.forEach(([a,b,c],i)=>{s+=G(T(320,70,a,{c:'big'})+T(320,134,b,{c:'acc b'})+T(320,196,c,{c:'lab'}),{s:'='+i})});
  return s;},
 steps:[
  {c:'<b>Substitution</b>: แลกเปลี่ยนส่วนของ 2 โมเลกุล · Nu⁻ แทน X⁻ ใน alkyl halide · E⁺ แทน H บนวง benzene · radical ใน halogenation ของ alkane'},
  {c:'<b>Addition</b>: เติมเข้าพันธะคู่หรือสาม · alkene และ alkyne'},
  {c:'<b>Elimination</b>: ขจัด HX (dehydrohalogenation) หรือ H₂O (dehydration ด้วย H⁺ หรือ Al₂O₃ + Δ)'},
  {c:'<b>Oxidation</b>: oxidation state สูงขึ้น · ตัวที่ทำให้เกิดเรียกว่า ตัวออกซิไดซ์'},
  {c:'<b>Reduction</b>: oxidation state ต่ำลง · ตัวที่ทำให้เกิดเรียกว่า ตัวรีดิวซ์'},
  {c:'<b>Rearrangement</b>: ย้ายหมู่เล็กๆ ภายในโมเลกุล · ส่วน <b>polymerization</b> คือ monomer จำนวนมากต่อกัน เช่น PVC, nylon 6,6'}
 ]});

/* ch8-c: bond breaking & intermediates */
AN.ch8.push({title:'การแตกพันธะ → intermediate ชนิดไหน',vb:'0 0 640 300',
 draw(){let s='';
  s+=G(T(320,50,'A',{c:'big'})+T(344,50,':',{c:'big'})+T(368,50,'B',{c:'big'}),{s:'0-2'});
  s+=G(A(342,36,332,10,322,30,{fish:1})+A(346,36,356,10,368,30,{fish:1})+T(160,120,'Homolytic (สมมาตร)',{c:'b start'})+T(160,152,'A• + B•  →  radical',{c:'start acc b'})+T(160,184,'แต่ละอะตอมได้ e⁻ 1 ตัว · ลูกศรหัวเดียว',{c:'lab start'}),{s:'=1'});
  s+=G(A(344,36,358,10,368,30)+T(160,120,'Heterolytic (ไม่สมมาตร)',{c:'b start'})+T(160,152,'A⁺ + B⁻  →  cation + anion',{c:'start acc b'})+T(160,184,'อะตอม EN สูงได้ e⁻ ทั้งคู่ · ลูกศรเต็มหัว',{c:'lab start'}),{s:'=2'});
  s+=T(320,96,'ความเสถียรของ intermediate',{c:'b',s:'3'});
  const lad=(y,lab,arr)=>T(96,y,lab,{c:'b start'})+T(340,y,arr,{c:'start'});
  s+=G(lad(140,'carbocation (6 e⁻)','3° > 2° > 1° > methyl')+lad(186,'carbon radical (7 e⁻)','3° > 2° > 1° > methyl')+lad(232,'carbanion (lone pair)','methyl > 1° > 2° > 3°')+T(320,276,'C⁺, C• ชอบหมู่ alkyl ช่วยจ่าย e⁻ · C⁻ กลับกัน',{c:'lab'}),{s:'3'});
  return s;},
 steps:[
  {c:'พันธะ A:B มี e⁻ 1 คู่ · แตกได้ 2 แบบ'},
  {c:'<b>Homolytic cleavage</b>: e⁻ แยกไปอยู่อะตอมละ 1 ตัว ได้ <b>radical</b> · เกิดใน radical reaction (เช่น Cl₂ + แสง)'},
  {c:'<b>Heterolytic cleavage</b>: อะตอมที่มี EN สูงกว่าได้ e⁻ ทั้งคู่ ได้ <b>cation + anion</b> · เกิดใน polar reaction'},
  {c:'<b>Carbocation</b> และ <b>carbon radical</b>: 3° เสถียรที่สุด · <b>carbanion</b>: กลับกัน methyl เสถียรที่สุด · intermediate ที่เสถียรกว่าเกิดได้ง่ายกว่า'}
 ]});


function inRange(spec,i){spec=String(spec);if(spec[0]==='=')return i===+spec.slice(1);if(spec.includes('-')){const[a,b]=spec.split('-').map(Number);return i>=a&&i<=b}return i>=+spec}
/* ---------- 3D molecule engine (canvas 2D, no library) ---------- */
const v3={a:(p,q)=>[p[0]+q[0],p[1]+q[1],p[2]+q[2]],s:(p,q)=>[p[0]-q[0],p[1]-q[1],p[2]-q[2]],m:(p,k)=>[p[0]*k,p[1]*k,p[2]*k],d:(p,q)=>p[0]*q[0]+p[1]*q[1]+p[2]*q[2],
  c:(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]],l:p=>Math.hypot(p[0],p[1],p[2]),n:p=>{const l=Math.hypot(p[0],p[1],p[2])||1;return[p[0]/l,p[1]/l,p[2]/l]}};
function rotv(v,ax,ang){ax=v3.n(ax);const c=Math.cos(ang),s=Math.sin(ang);return v3.a(v3.a(v3.m(v,c),v3.m(v3.c(ax,v),s)),v3.m(ax,v3.d(ax,v)*(1-c)))}
function perp(a){const t=Math.abs(a[0])<.9?[1,0,0]:[0,1,0];return v3.n(v3.c(a,t))}
const BLEN={'C-H':1.09,'C-C':1.54,'C=C':1.34,'C#C':1.2,'C-O':1.43,'C=O':1.23,'H-O':.96,'H-N':1.01,'C-N':1.47,'C-Cl':1.77,'Br-C':1.94,'C-F':1.35,'Cl-Cl':1.99,'Cl-H':1.27,'Br-H':1.41};
function blen(e1,e2,o){const s=o===2?'=':o===3?'#':'-';const k=[e1,e2].sort();return BLEN[k[0]+s+k[1]]||BLEN[k[0]+'-'+k[1]]||1.5}
const TET=109.4712*Math.PI/180;
class Mol{
  constructor(){this.A=[];this.B=[];this.LP=[];this.P=[];this.ANG=[];this.ringC=null;this.view=null}
  add(el,p,o={}){this.A.push(Object.assign({el,p,ch:0},o));return this.A.length-1}
  bond(i,j,o=1,x={}){this.B.push(Object.assign({i,j,o},x))}
  grow(i,el,dir,o=1,x={}){const p=v3.a(this.A[i].p,v3.m(v3.n(dir),x.len||blen(this.A[i].el,el,o)));const j=this.add(el,p,x);this.bond(i,j,o,{ts:x.ts});return j}
  nb(i){return this.B.filter(b=>b.i===i||b.j===i).map(b=>({k:b.i===i?b.j:b.i,o:b.o}))}
  dir(i,k){return v3.n(v3.s(this.A[k].p,this.A[i].p))}
  tet(i,ref){return this.newDirs(i,this.nb(i).map(x=>this.dir(i,x.k)),'sp3',ref).dirs}
  refPerp(i,a,ref){
    let r=ref;
    if(!r){const j=this.nb(i)[0].k;const oth=this.nb(j).filter(x=>x.k!==i);if(oth.length)r=v3.m(this.dir(j,oth[0].k),-1)}
    if(r){r=v3.s(r,v3.m(a,v3.d(r,a)));if(v3.l(r)>1e-3)return v3.n(r)}
    return perp(a);
  }
  refNormal(i,a){
    const at=this.A[i];if(at.pnHint)return v3.n(at.pnHint);
    const j=this.nb(i)[0].k,J=this.A[j];if(J.pn)return J.pn;
    const oth=this.nb(j).filter(x=>x.k!==i);if(oth.length>=2)return v3.n(v3.c(this.dir(j,oth[0].k),this.dir(j,oth[1].k)));
    let z=[0,0,1];z=v3.s(z,v3.m(a,v3.d(z,a)));return v3.l(z)>1e-3?v3.n(z):perp(a);
  }
  newDirs(i,dirs,hyb,ref){
    const k=dirs.length;
    if(hyb==='sp3'){
      if(k===0)return{dirs:[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]].map(v3.n)};
      if(k===1){const a=dirs[0],r=this.refPerp(i,a,ref),out=[];for(let q=0;q<3;q++){const az=rotv(r,a,q*2*Math.PI/3);out.push(v3.n(v3.a(v3.m(a,Math.cos(TET)),v3.m(az,Math.sin(TET)))))}return{dirs:out}}
      if(k===2){const[a,b]=dirs,u=v3.n(v3.m(v3.a(a,b),-1)),w=v3.n(v3.c(a,b)),h=TET/2;return{dirs:[v3.n(v3.a(v3.m(u,Math.cos(h)),v3.m(w,Math.sin(h)))),v3.n(v3.a(v3.m(u,Math.cos(h)),v3.m(w,-Math.sin(h))))]}}
      if(k===3)return{dirs:[v3.n(v3.m(v3.a(v3.a(dirs[0],dirs[1]),dirs[2]),-1))]};
      return{dirs:[]};
    }
    if(hyb==='sp2'){
      if(k===0)return{dirs:[[0,1,0],[-.866,-.5,0],[.866,-.5,0]],pn:[0,0,1]};
      if(k===1){const a=dirs[0],n=this.refNormal(i,a);return{dirs:[rotv(a,n,2*Math.PI/3),rotv(a,n,-2*Math.PI/3)],pn:n}}
      const n=v3.n(v3.c(dirs[0],dirs[1]));
      return{dirs:k===2?[v3.n(v3.m(v3.a(dirs[0],dirs[1]),-1))]:[],pn:n};
    }
    if(k===0)return{dirs:[[1,0,0],[-1,0,0]],pa:[[0,1,0],[0,0,1]]};
    const a=dirs[0],p1=perp(a);return{dirs:k===1?[v3.m(a,-1)]:[],pa:[p1,v3.c(a,p1)]};
  }
  fill(){
    const n0=this.A.length;
    for(let i=0;i<n0;i++){
      const at=this.A[i];if(at.el==='H'||at.fixed)continue;
      const nb=this.nb(i),osum=nb.reduce((s,x)=>s+x.o,0),dirs=nb.map(x=>this.dir(i,x.k)),ch=at.ch||0;
      let h=0,lp=0,pk=null;
      if(at.el==='C'){if(at.rad){h=3-osum;pk='half'}else if(at.carbene){h=2-osum;lp=1;pk='empty'}else if(ch>0){h=3-osum;pk='empty'}else if(ch<0){h=3-osum;lp=1}else h=4-osum}
      else if(at.el==='N'){h=3-osum+ch;lp=1-ch}else if(at.el==='O'){h=2-osum+ch;lp=2-ch}else if(['F','Cl','Br','I'].includes(at.el)){h=1-osum+ch;lp=3-ch}
      if(at.h!=null)h=at.h;if(at.lp!=null)lp=at.lp;h=Math.max(0,Math.round(h));lp=Math.max(0,lp);
      const maxo=Math.max(0,...nb.map(x=>x.o)),ndb=nb.filter(x=>x.o===2).length,groups=nb.length+h+lp;
      let hyb=maxo===3||ndb>=2?'sp':maxo>=1.5?'sp2':groups>=4?'sp3':groups===3?'sp2':groups===2?'sp':'sp3';
      at.hyb=hyb;
      const nd=this.newDirs(i,dirs,hyb);
      if(nd.pn)at.pn=nd.pn;if(nd.pa)at.pa=nd.pa;
      const nds=nd.dirs.slice();
      for(let q=0;q<h&&nds.length;q++)this.grow(i,'H',nds.shift());
      for(let q=0;q<lp&&nds.length;q++)this.LP.push({i,d:nds.shift()});
      if(pk&&at.pn)this.P.push({i,ax:at.pn,k:pk});
      if(maxo===1.5&&at.pn)this.P.push({i,ax:at.pn,k:'arom'});
      if(at.ang){const nn=this.nb(i).map(x=>x.k);if(nn.length>=2)this.ANG.push([nn[0],i,nn[1]])}
    }
    return this;
  }
  Hs(i){return this.nb(i).map(x=>x.k).filter(k=>this.A[k].el==='H')}
}
function zig(M,n,lab){const dx=1.258,dy=.889,ids=[];for(let k=0;k<n;k++)ids.push(M.add('C',[k*dx-(n-1)*dx/2,(k%2?dy:0)-dy/2,0],lab?{lab:'C'+(k+1)}:{}));for(let k=0;k<n-1;k++)M.bond(ids[k],ids[k+1]);return ids}
function benz(subs={}){const M=new Mol(),R=1.39,ids=[];for(let k=0;k<6;k++){const a=(90-60*k)*Math.PI/180;ids.push(M.add('C',[R*Math.cos(a),R*Math.sin(a),0],{lab:subs.num?String(k+1):undefined}))}
  for(let k=0;k<6;k++)M.bond(ids[k],ids[(k+1)%6],1.5);M.ringC=[0,0,0];
  Object.entries(subs).forEach(([k,el])=>{if(k==='num')return;const p=M.A[ids[+k]].p;M.grow(ids[+k],el,p,1,el==='C'?{len:1.51}:{})});
  return M.fill()}
function haloethene(E){const M=new Mol(),c1=M.add('C',[-.67,0,0],{ang:1}),c2=M.add('C',[.67,0,0]);M.bond(c1,c2,2);
  M.grow(c1,'Br',[-.5,.866,0]);M.grow(c1,'Cl',[-.5,-.866,0]);M.grow(c2,'F',E?[.5,-.866,0]:[.5,.866,0]);return M.fill()}
function butene2(cis){const M=new Mol(),c2=M.add('C',[-.67,0,0],{ang:1}),c3=M.add('C',[.67,0,0]);M.bond(c2,c3,2);M.grow(c2,'C',[-.5,.866,0]);M.grow(c3,'C',cis?[.5,.866,0]:[.5,-.866,0]);return M.fill()}
function octene4(cis){const M=new Mol(),c4=M.add('C',[-.67,0,0]),c5=M.add('C',[.67,0,0]);M.bond(c4,c5,2);
  const c3=M.grow(c4,'C',[-.5,.866,0]),c6=M.grow(c5,'C',cis?[.5,.866,0]:[.5,-.866,0]);
  const c2=M.grow(c3,'C',M.tet(c3)[0]),c7=M.grow(c6,'C',M.tet(c6)[0]);M.grow(c2,'C',M.tet(c2)[0]);M.grow(c7,'C',M.tet(c7)[0]);return M.fill()}
function cyclohex(t){const M=new Mol(),R=1.457,h=.25,b=.33,ids=[];
  for(let i=0;i<6;i++){const a=i*Math.PI/3,z=h*Math.cos(Math.PI*t)*(i%2?-1:1)+b*Math.sin(Math.PI*t)*Math.cos(2*Math.PI*i/3);ids.push(M.add('C',[R*Math.cos(a),z,R*Math.sin(a)]))}
  for(let i=0;i<6;i++)M.bond(ids[i],ids[(i+1)%6]);M.fill();
  ids.forEach(c=>{const hs=M.Hs(c);if(hs.length<2)return;const dy=hs.map(k=>Math.abs(M.dir(c,k)[1]));const ax=dy[0]>dy[1]?0:1;M.A[hs[ax]].col='ax';M.A[hs[1-ax]].col='eq'});
  M.ANG.push([ids[5],ids[0],ids[1]]);M.view={rx:.42,ry:.3};return M}

function ring6(els){const M=new Mol(),R=1.39,ids=[];for(let k=0;k<6;k++){const a=(90-60*k)*Math.PI/180;ids.push(M.add(els[k]||'C',[R*Math.cos(a),R*Math.sin(a),0]))}
  for(let k=0;k<6;k++)M.bond(ids[k],ids[(k+1)%6],1.5);M.ringC=[0,0,0];return{M,ids}}
function pyrrole(){const M=new Mol(),R=1.16,ids=[];for(let k=0;k<5;k++){const a=(-90-72*k)*Math.PI/180;ids.push(M.add(k?'C':'N',[R*Math.cos(a),R*Math.sin(a),0],k?{}:{h:1,lp:0}))}
  for(let k=0;k<5;k++)M.bond(ids[k],ids[(k+1)%5],1.5);M.ringC=[0,0,0];return M.fill()}
function benzSub2(kind){const{M,ids}=ring6([]);const p=M.A[ids[0]].p,d=v3.n(p);
  if(kind==='no2'){const n=M.grow(ids[0],'N',d,1,{ch:1,len:1.47});M.grow(n,'O',rotv(d,[0,0,1],Math.PI/3),2,{len:1.22});M.grow(n,'O',rotv(d,[0,0,1],-Math.PI/3),1,{ch:-1,len:1.22})}
  else if(kind==='cho'){const c=M.grow(ids[0],'C',d,1,{len:1.48});M.grow(c,'O',rotv(d,[0,0,1],Math.PI/3),2)}
  return M.fill()}
const MOLS={
 methane:{t:'Methane',f:'CH₄',d:'C เป็น sp³ · tetrahedral · มุม 109.5° · lobe สีส้ม = sp³ orbital',b(){const M=new Mol();M.add('C',[0,0,0],{ang:1,shy:1});return M.fill()}},
 ethene:{t:'Ethene',f:'C₂H₄',d:'C เป็น sp² · อะตอมทั้ง 6 อยู่ในระนาบเดียว · เมฆ π อยู่บน–ล่างระนาบ',b(){const M=new Mol(),a=M.add('C',[-.67,0,0],{ang:1,shy:1}),b=M.add('C',[.67,0,0],{shy:1});M.bond(a,b,2);return M.fill()}},
 ethyne:{t:'Ethyne',f:'C₂H₂',d:'C เป็น sp · เส้นตรง 180° · π 2 ชุดตั้งฉากกันเป็นเมฆทรงกระบอก',b(){const M=new Mol(),a=M.add('C',[-.6,0,0],{ang:1,shy:1}),b=M.add('C',[.6,0,0],{shy:1});M.bond(a,b,3);return M.fill()}},
 water:{t:'Water',f:'H₂O',d:'O เป็น sp³ มี lone pair 2 คู่ · lone pair ดันให้มุม H–O–H แคบลงเหลือ ~104.5°',b(){const M=new Mol(),o=M.add('O',[0,0,0],{h:0,lp:2,ang:1});M.add('H',[.759,-.587,0]);M.add('H',[-.759,-.587,0]);M.bond(o,1);M.bond(o,2);return M.fill()}},
 hydronium:{t:'Hydronium ion',f:'H₃O⁺',d:'O มี 3 พันธะ + lone pair 1 คู่ → formal charge +1 · ทรง trigonal pyramid',b(){const M=new Mol();M.add('O',[0,0,0],{ch:1,ang:1});return M.fill()}},
 hydroxide:{t:'Hydroxide ion',f:'HO⁻',d:'O มี 1 พันธะ + lone pair 3 คู่ → formal charge −1',b(){const M=new Mol();M.add('O',[0,0,0],{ch:-1});return M.fill()}},
 ammonia:{t:'Ammonia',f:'NH₃',d:'N เป็น sp³ มี lone pair 1 คู่ (Lewis base) · ทรง trigonal pyramid',b(){const M=new Mol();M.add('N',[0,0,0],{ang:1});return M.fill()}},
 ammonium:{t:'Ammonium ion',f:'NH₄⁺',d:'N มี 4 พันธะ ไม่มี lone pair → formal charge +1 · tetrahedral',b(){const M=new Mol();M.add('N',[0,0,0],{ch:1,ang:1});return M.fill()}},
 heptane:{t:'4-Ethyl-3-methylheptane',f:'C₁₀H₂₂',d:'โซ่หลัก 7 C (ติดเลข C1–C7) · methyl ที่ C3 · ethyl ที่ C4 · โซ่ alkane เป็น zig-zag',b(){const M=new Mol(),ids=zig(M,7,1);M.grow(ids[2],'C',M.tet(ids[2])[0]);const e1=M.grow(ids[3],'C',M.tet(ids[3])[1]);M.grow(e1,'C',M.tet(e1)[0]);return M.fill()}},
 benzene:{t:'Benzene',f:'C₆H₆',d:'C ทุกตัวเป็น sp² · วงแบนราบ · p orbital 6 อันซ้อนกันเป็นวง (aromatic)',b(){return benz({num:1})}},
 toluene:{t:'Toluene',f:'C₆H₅CH₃',d:'benzene + methyl 1 หมู่',b(){return benz({0:'C'})}},
 clbenz:{t:'Chlorobenzene',f:'C₆H₅Cl',d:'ให้หมู่ Cl เป็นตำแหน่ง 1',b(){return benz({0:'Cl',num:1})}},
 odcb:{t:'o-Dichlorobenzene',f:'1,2-C₆H₄Cl₂',d:'ortho = ตำแหน่ง 1,2 (ติดกัน)',b(){return benz({0:'Cl',1:'Cl',num:1})}},
 mdcb:{t:'m-Dichlorobenzene',f:'1,3-C₆H₄Cl₂',d:'meta = ตำแหน่ง 1,3 (เว้น 1)',b(){return benz({0:'Cl',2:'Cl',num:1})}},
 pdcb:{t:'p-Dichlorobenzene',f:'1,4-C₆H₄Cl₂',d:'para = ตำแหน่ง 1,4 (ตรงข้าม)',b(){return benz({0:'Cl',3:'Cl',num:1})}},
 cl2:{t:'Chlorine',f:'Cl₂',d:'พันธะ Cl–Cl แตกแบบ homolytic ด้วยแสง → Cl• 2 ตัว',b(){const M=new Mol(),a=M.add('Cl',[-.995,0,0]),b=M.add('Cl',[.995,0,0]);M.bond(a,b);return M.fill()}},
 hcl:{t:'Hydrogen chloride',f:'HCl',d:'Cl มี EN สูงกว่า → แตกแบบ heterolytic ได้ H⁺ + Cl⁻',b(){const M=new Mol(),a=M.add('H',[-.635,0,0]),b=M.add('Cl',[.635,0,0]);M.bond(a,b);return M.fill()}},
 ch3p:{t:'Methyl carbocation',f:'CH₃⁺',d:'sp² แบนราบ 120° · p orbital ว่าง (เส้นประ) → electrophile',b(){const M=new Mol();M.add('C',[0,0,0],{ch:1,ang:1});return M.fill()}},
 ch3r:{t:'Methyl radical',f:'•CH₃',d:'sp² แบนราบ · p orbital มี e⁻ 1 ตัว (จุดสีน้ำเงิน)',b(){const M=new Mol();M.add('C',[0,0,0],{rad:1,ang:1});return M.fill()}},
 ch3m:{t:'Methyl carbanion',f:'CH₃⁻',d:'sp³ trigonal pyramid · lone pair 1 คู่ → nucleophile',b(){const M=new Mol();M.add('C',[0,0,0],{ch:-1,ang:1});return M.fill()}},
 carbene:{t:'Carbene',f:':CH₂',d:'C มี 2 พันธะ + lone pair 1 คู่ + p orbital ว่าง · มี e⁻ แค่ 6 ตัว',b(){const M=new Mol();M.add('C',[0,0,0],{carbene:1,ang:1});return M.fill()}},
 tbu:{t:'tert-Butyl carbocation',f:'(CH₃)₃C⁺',d:'3° carbocation · หมู่ CH₃ 3 หมู่รอบ C⁺ ช่วยจ่าย e⁻ → เสถียรที่สุด',b(){const M=new Mol(),c=M.add('C',[0,0,0],{ch:1,ang:1});[[0,1,0],[-.866,-.5,0],[.866,-.5,0]].forEach(d=>M.grow(c,'C',d,1,{len:1.48}));return M.fill()}},
 sn2a:{t:'OH⁻ + CH₃Br',f:'ก่อนเกิดปฏิกิริยา',d:'OH⁻ เข้าหา C จากด้านตรงข้ามกับ Br (backside attack)',b(){const M=new Mol(),c=M.add('C',[0,0,0]);M.grow(c,'Br',[1,0,0]);const o=M.add('O',[-3.1,0,0],{ch:-1,h:0});const h=M.add('H',[-3.7,.75,0]);M.bond(o,h);M.view={rx:.25,ry:-.5};return M.fill()}},
 sn2ts:{t:'Transition state',f:'[HO···CH₃···Br]‡',d:'พันธะ O···C กำลังเกิด C···Br กำลังแตก (เส้นประ) · H 3 ตัวอยู่ในระนาบเดียว',b(){const M=new Mol(),c=M.add('C',[0,0,0],{fixed:1});[90,210,330].forEach(a=>{const r=a*Math.PI/180;const h=M.add('H',[0,1.09*Math.cos(r),1.09*Math.sin(r)]);M.bond(c,h)});
   const o=M.add('O',[-2.05,0,0],{h:0,lp:3,lab:'O'});const ho=M.add('H',[-2.65,.75,0]);M.bond(o,ho);M.bond(o,c,1,{ts:1});const br=M.add('Br',[2.4,0,0]);M.bond(c,br,1,{ts:1});M.view={rx:.25,ry:-.5};return M.fill()}},
 sn2b:{t:'CH₃OH + Br⁻',f:'หลังเกิดปฏิกิริยา',d:'H ทั้ง 3 พลิกไปอีกด้าน (inversion) · Br⁻ หลุดออกไป',b(){const M=new Mol(),c=M.add('C',[0,0,0]);M.grow(c,'O',[-1,0,0]);M.add('Br',[3.1,0,0],{ch:-1});M.view={rx:.25,ry:-.5};return M.fill()}},
 ch3cl:{t:'Chloromethane',f:'CH₃Cl',d:'product ของ chlorination ของ methane',b(){const M=new Mol(),c=M.add('C',[0,0,0],{ang:1});M.grow(c,'Cl',[0,1,0]);return M.fill()}},
 ethane:{t:'Ethane',f:'C₂H₆',d:'ลากแถบเลื่อนเพื่อหมุนรอบพันธะ C–C · H สีเขียวน้ำทะเล = ของ C หน้า · สีม่วง = ของ C หลัง',rotor:M=>({i:0,j:1,fa:M.Hs(0)[0],ba:M.Hs(1)[0]}),rname:d=>{const m=((d%120)+120)%120;return m<15||m>105?'eclipsed (ไม่เสถียร)':Math.abs(m-60)<15?'staggered (เสถียร)':''},b(){const M=new Mol(),a=M.add('C',[-.77,0,0]),b=M.add('C',[.77,0,0]);M.bond(a,b);M.fill();M.view={rx:.1,ry:-1.25};return M}},
 butane:{t:'Butane',f:'C₄H₁₀',d:'หมุนรอบพันธะ C2–C3 · ดูมุมระหว่าง CH₃ ทั้งสอง (anti / gauche / eclipsed)',rotor:M=>({i:1,j:2,fa:0,ba:3}),rname:d=>{d=((d%360)+360)%360;const n=x=>Math.abs(d-x)<15;return n(180)?'anti (เสถียรที่สุด)':n(60)||n(300)?'gauche':n(120)||n(240)?'eclipsed':n(0)||n(360)?'fully eclipsed (ไม่เสถียรที่สุด)':''},b(){const M=new Mol();zig(M,4,1);return M.fill()}},
 cyclohexane:{t:'Cyclohexane',f:'C₆H₁₂',d:'ลากแถบเลื่อนเพื่อ ring flip · H สีม่วง = axial · สีเขียวน้ำทะเล = equatorial',flip:1,b(p){return cyclohex(p.t||0)}},
 octane:{t:'Octane',f:'C₈H₁₈',d:'product จาก 4-octyne + H₂/Pd · alkane โซ่ zig-zag',b(){const M=new Mol();zig(M,8);return M.fill()}},
 mpropene:{t:'2-Methylpropene',f:'(CH₃)₂C=CH₂',d:'C=C ตรงกลางเป็น sp² · H⁺ จะลง CH₂ (C ที่มี H มากกว่า)',b(){const M=new Mol(),c=M.add('C',[0,0,0],{ang:1});M.grow(c,'C',[1,0,0],2);M.grow(c,'C',[-.5,.866,0]);M.grow(c,'C',[-.5,-.866,0]);return M.fill()}},
 tbubr:{t:'2-Bromo-2-methylpropane',f:'(CH₃)₃CBr',d:'major product (Markovnikov) · C กลางกลับเป็น sp³',b(){const M=new Mol(),c=M.add('C',[0,0,0],{ang:1});M.grow(c,'Br',[0,1,0]);M.tet(c).forEach(d=>M.grow(c,'C',d));return M.fill()}},
 butene1:{t:'1-Butene',f:'CH₂=CHCH₂CH₃',d:'terminal alkene · ใช้ใน peroxide effect',b(){const M=new Mol(),c2=M.add('C',[0,0,0]);M.grow(c2,'C',[-1,0,0],2);const c3=M.grow(c2,'C',[.5,.866,0]);M.grow(c3,'C',M.tet(c3)[0]);return M.fill()}},
 secrad:{t:'2° radical',f:'BrCH₂–•CH–C₂H₅',d:'Br• ลง C ปลาย → radical อยู่ที่ C2 (sp², p มี e⁻ 1 ตัว)',b(){const M=new Mol(),c2=M.add('C',[0,0,0],{rad:1});const c1=M.grow(c2,'C',[-1,0,0],1,{len:1.5});const c3=M.grow(c2,'C',[.5,.866,0],1,{len:1.5});M.grow(c1,'Br',M.tet(c1)[0]);M.grow(c3,'C',M.tet(c3)[0]);return M.fill()}},
 brbutane:{t:'1-Bromobutane',f:'CH₃CH₂CH₂CH₂Br',d:'product แบบ anti-Markovnikov',b(){const M=new Mol(),ids=zig(M,4);M.grow(ids[0],'Br',M.tet(ids[0])[0]);return M.fill()}},
 cis2butene:{t:'cis-2-Butene',f:'CH₃CH=CHCH₃',d:'CH₃ ทั้งสองอยู่ข้างเดียวกันของ C=C',b(){return butene2(1)}},
 trans2butene:{t:'trans-2-Butene',f:'CH₃CH=CHCH₃',d:'CH₃ อยู่คนละข้างของ C=C',b(){return butene2(0)}},
 zhalo:{t:'Z-1-Bromo-1-chloro-2-fluoroethene',f:'BrClC=CHF',d:'Br และ F (priority สูง) อยู่ข้างเดียวกัน → Z',b(){return haloethene(0)}},
 ehalo:{t:'E-1-Bromo-1-chloro-2-fluoroethene',f:'BrClC=CHF',d:'Br และ F อยู่คนละข้าง → E',b(){return haloethene(1)}},
 propyne:{t:'Propyne',f:'CH₃C≡CH',d:'terminal alkyne · H บน C sp เป็นกรดอ่อน',b(){const M=new Mol(),c2=M.add('C',[0,0,0],{ang:1});M.grow(c2,'C',[-1,0,0],3);M.grow(c2,'C',[1,0,0],1,{len:1.46});return M.fill()}},
 propynide:{t:'Propynide (acetylide anion)',f:'CH₃C≡C⁻',d:'lone pair อยู่บน C sp (50% s) → nucleophile แรง',b(){const M=new Mol(),c2=M.add('C',[0,0,0]);M.grow(c2,'C',[-1,0,0],3,{ch:-1});M.grow(c2,'C',[1,0,0],1,{len:1.46});return M.fill()}},
 butyne2:{t:'2-Butyne',f:'CH₃C≡CCH₃',d:'internal alkyne · 4 C เรียงเป็นเส้นตรง',b(){const M=new Mol(),a=M.add('C',[-.6,0,0]),b=M.add('C',[.6,0,0]);M.bond(a,b,3);M.grow(a,'C',[-1,0,0],1,{len:1.46});M.grow(b,'C',[1,0,0],1,{len:1.46});return M.fill()}},
 enol:{t:'Enol (prop-1-en-2-ol)',f:'CH₂=C(OH)CH₃',d:'OH ติดกับ C sp² · ไม่เสถียร tautomerize เป็น ketone',b(){const M=new Mol(),c=M.add('C',[0,0,0],{ang:1});M.grow(c,'C',[-1,0,0],2);M.grow(c,'C',[.5,.866,0]);M.grow(c,'O',[.5,-.866,0],1,{len:1.36});return M.fill()}},
 acetone:{t:'Acetone (propanone)',f:'CH₃COCH₃',d:'C=O เป็น sp² · O มี lone pair 2 คู่',b(){const M=new Mol(),c=M.add('C',[0,0,0],{ang:1});M.grow(c,'O',[0,1,0],2);M.grow(c,'C',[-.866,-.5,0]);M.grow(c,'C',[.866,-.5,0]);return M.fill()}},
 octyne4:{t:'4-Octyne',f:'C₃H₇C≡CC₃H₇',d:'internal alkyne · C4≡C5 และ C ที่ติดอยู่เรียงเป็นเส้นตรง',b(){const M=new Mol(),a=M.add('C',[-.6,0,0]),b=M.add('C',[.6,0,0]);M.bond(a,b,3);const c3=M.grow(a,'C',[-1,0,0],1,{len:1.46}),c6=M.grow(b,'C',[1,0,0],1,{len:1.46});
   const c2=M.grow(c3,'C',M.tet(c3,[0,1,0])[0]),c7=M.grow(c6,'C',M.tet(c6,[0,-1,0])[0]);M.grow(c2,'C',M.tet(c2)[0]);M.grow(c7,'C',M.tet(c7)[0]);return M.fill()}},
 cisoctene:{t:'cis-4-Octene',f:'C₃H₇CH=CHC₃H₇',d:'H 2 ตัวเข้าข้างเดียวกัน (syn) จาก Lindlar',b(){return octene4(1)}},
 transoctene:{t:'trans-4-Octene',f:'C₃H₇CH=CHC₃H₇',d:'H เข้าคนละข้าง (anti) จาก Na/NH₃',b(){return octene4(0)}},
 phenol:{t:'Phenol',f:'C₆H₅OH',d:'–OH ให้ e⁻ แก่วงด้วย resonance · o/p-directing activator',b(){return benz({0:'O'})}},
 aniline:{t:'Aniline',f:'C₆H₅NH₂',d:'–NH₂ ให้ e⁻ แก่วง · o/p-directing activator',b(){return benz({0:'N'})}},
 brbenz:{t:'Bromobenzene',f:'C₆H₅Br',d:'product ของ bromination (Br₂ / FeBr₃)',b(){return benz({0:'Br'})}},
 nitrobenz:{t:'Nitrobenzene',f:'C₆H₅NO₂',d:'product ของ nitration · –NO₂ เป็น meta-directing deactivator',b(){return benzSub2('no2')}},
 benzald:{t:'Benzaldehyde',f:'C₆H₅CHO',d:'–CHO ดึง e⁻ · meta-director',b(){return benzSub2('cho')}},
 pyridine:{t:'Pyridine',f:'C₅H₅N',d:'N เป็น sp² · lone pair อยู่ใน sp² orbital ในระนาบวง (ไม่นับเป็น π e⁻) · π e⁻ = 6',b(){return ring6(['C','C','C','N','C','C']).M.fill()}},
 pyrrole:{t:'Pyrrole',f:'C₄H₄NH',d:'lone pair ของ N อยู่ใน p orbital ร่วมวง π · π e⁻ = 6',b(){return pyrrole()}}
};
const GALLERY=[
 ['บท 1 บทนำ',['methane','ethene','ethyne','water','hydronium','hydroxide','ammonia','ammonium']],
 ['บท 2 Nomenclature',['heptane','benzene','toluene','odcb','mdcb','pdcb']],
 ['บท 3 Reactions',['ch3p','ch3r','ch3m','carbene','tbu','cl2','hcl','sn2a','sn2ts','sn2b']],
 ['บท 4 Alkanes',['ethane','butane','cyclohexane','ch3cl','octane']],
 ['บท 5 Alkenes',['mpropene','tbubr','butene1','secrad','brbutane','cis2butene','trans2butene','zhalo','ehalo']],
 ['บท 6 Alkynes',['propyne','propynide','butyne2','enol','acetone','octyne4','cisoctene','transoctene']],
 ['บท 7 Aromatics',['benzene','pyridine','pyrrole','toluene','phenol','aniline','brbenz','nitrobenz','benzald','clbenz']]];

const ECOL={C:['#57514c','#9a918a'],H:['#f4f0ea','#ece6de'],O:['#d4412c','#e8604a'],N:['#3c63c5','#6a8ce6'],Cl:['#3f9f4b','#52b660'],Br:['#9b3a22','#c25a3a'],F:['#93c95a','#a5d870']};
const RBS={H:.2,C:.3,N:.29,O:.29,F:.27,Cl:.35,Br:.4},RVDW={H:1.1,C:1.7,N:1.55,O:1.52,F:1.47,Cl:1.75,Br:1.85};
function rgb(hex){hex=hex.trim();if(hex[0]!=='#')return[128,128,128];if(hex.length===4)hex='#'+hex[1]+hex[1]+hex[2]+hex[2]+hex[3]+hex[3];const n=parseInt(hex.slice(1),16);return[n>>16,n>>8&255,n&255]}
function mix(c,t,p){return c.map((v,i)=>Math.round(v+(t[i]-v)*p))}
const css=(c,a=1)=>`rgba(${c[0]},${c[1]},${c[2]},${a})`;
const mMul=(A,B)=>{const C=Array(9).fill(0);for(let r=0;r<3;r++)for(let c=0;c<3;c++)for(let k=0;k<3;k++)C[r*3+c]+=A[r*3+k]*B[k*3+c];return C};
const mApp=(m,v)=>[m[0]*v[0]+m[1]*v[1]+m[2]*v[2],m[3]*v[0]+m[4]*v[1]+m[5]*v[2],m[6]*v[0]+m[7]*v[1]+m[8]*v[2]];
const rX=a=>[1,0,0,0,Math.cos(a),-Math.sin(a),0,Math.sin(a),Math.cos(a)],rY=a=>[Math.cos(a),0,Math.sin(a),0,1,0,-Math.sin(a),0,Math.cos(a)];
function dihedral(p0,p1,p2,p3){const b0=v3.s(p0,p1),b1=v3.n(v3.s(p2,p1)),b2=v3.s(p3,p2);const v=v3.s(b0,v3.m(b1,v3.d(b0,b1))),w=v3.s(b2,v3.m(b1,v3.d(b2,b1)));const x=v3.d(v,w),y=v3.d(v3.c(b1,v),w);return(Math.atan2(y,x)*180/Math.PI+360)%360}
const SUP={1:'⁺','-1':'⁻'};
let V3ID=0;
function Viewer(host){
  const id='v3-'+(++V3ID);
  const S={mode:'bs',orb:true,lab:true,ang:true,spin:false,R:null,zoom:1,name:null,par:{}};
  host.innerHTML=`<div class="v3bar"><div class="vseg" role="group" aria-label="รูปแบบโมเดล"><button type="button" data-v="bs" aria-pressed="true">Ball-and-stick</button><button type="button" data-v="sf" aria-pressed="false">Space-filling</button></div>
    <button type="button" data-v="orb" aria-pressed="true">Orbital / lone pair</button><button type="button" data-v="lab" aria-pressed="true">ชื่ออะตอม</button><button type="button" data-v="ang" aria-pressed="true">มุมพันธะ</button><button type="button" data-v="spin" aria-pressed="false">หมุนอัตโนมัติ</button><button type="button" data-v="reset">รีเซ็ตมุมมอง</button></div>
    <div class="v3stage"><canvas tabindex="0" role="img"></canvas><span class="v3hint">ลากเพื่อหมุน · scroll หรือ pinch เพื่อซูม · ดับเบิลคลิกเพื่อรีเซ็ต</span></div>
    <div class="v3ctl"></div><p class="v3info"></p>`;
  const cv=host.querySelector('canvas'),ctx=cv.getContext('2d'),stage=host.querySelector('.v3stage'),ctl=host.querySelector('.v3ctl'),info=host.querySelector('.v3info');
  let W=0,H=0,dpr=1,raf=0,M=null,def=null,rot=null,alive=true;
  function size(){if(!cv.isConnected){destroy();return}const r=stage.getBoundingClientRect();if(!r.width)return;dpr=Math.min(2,window.devicePixelRatio||1);W=r.width;H=r.height;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);draw()}
  const ro=new ResizeObserver(size);ro.observe(stage);
  function resetView(){const v=(M&&M.view)||def.view||{};S.R=mMul(rX(v.rx??.32),rY(v.ry??-.42));S.zoom=1}
  function build(){
    M=def.b(S.par);rot=null;
    if(def.rotor){rot=def.rotor(M);M.A[rot.fa].col='A';M.A[rot.ba].col='B';
      const side=new Set([rot.j]),st=[rot.j];while(st.length){const x=st.pop();M.nb(x).forEach(n=>{if(n.k!==rot.i&&!side.has(n.k)){side.add(n.k);st.push(n.k)}})}
      rot.base=dihedral(M.A[rot.fa].p,M.A[rot.i].p,M.A[rot.j].p,M.A[rot.ba].p);
      const phi=((S.par.phi||0))*Math.PI/180,ax=v3.n(v3.s(M.A[rot.j].p,M.A[rot.i].p)),o=M.A[rot.j].p;
      if(phi){side.forEach(k=>{if(k===rot.j)return;const a=M.A[k];a.p=v3.a(o,rotv(v3.s(a.p,o),ax,phi));if(a.pn)a.pn=rotv(a.pn,ax,phi)});
        M.LP.forEach(l=>{if(side.has(l.i))l.d=rotv(l.d,ax,phi)});M.P.forEach(q=>{if(side.has(q.i))q.ax=rotv(q.ax,ax,phi)})}
    }
    let c=[0,0,0];M.A.forEach(a=>c=v3.a(c,a.p));M.cen=v3.m(c,1/M.A.length);M.rad=Math.max(1.2,...M.A.map(a=>v3.l(v3.s(a.p,M.cen))+(RBS[a.el]||.3)));
  }
  function readout(){
    if(rot){const d=dihedral(M.A[rot.fa].p,M.A[rot.i].p,M.A[rot.j].p,M.A[rot.ba].p);const out=ctl.querySelector('.v3read');if(out)out.textContent=`dihedral ${Math.round(d)}°${def.rname(d)?' · '+def.rname(d):''}`}
    if(def.flip){const t=S.par.t||0;const out=ctl.querySelector('.v3read');if(out)out.textContent=t<.12?'chair (เสถียร)':t>.88?'chair อีกแบบ (axial ↔ equatorial สลับกัน)':Math.abs(t-.5)<.1?'boat (ไม่เสถียร)':'กำลังพลิก…'}
  }
  function buildCtl(){
    ctl.innerHTML='';
    if(def.rotor)ctl.innerHTML=`<label for="${id}-r">หมุนพันธะ ${def===MOLS.butane?'C2–C3':'C–C'}</label><input type="range" id="${id}-r" min="0" max="360" step="1" value="${Math.round(((S.par.phi||0)%360+360)%360)}"><span class="v3read"></span>`;
    if(def.flip)ctl.innerHTML=`<label for="${id}-f">Ring flip</label><input type="range" id="${id}-f" min="0" max="100" step="1" value="${Math.round((S.par.t||0)*100)}"><span class="v3read"></span>`;
    const r=ctl.querySelector('input');
    if(r)r.addEventListener('input',()=>{if(def.rotor)S.par.phi=+r.value;else S.par.t=r.value/100;build();readout();draw()});
    ctl.hidden=!r;readout();
  }
  function load(name,par={}){
    const nd=MOLS[name];if(!nd)return;const changed=nd!==def;def=nd;S.name=name;
    S.par=Object.assign({},changed?{}:S.par,par);
    if(par.dih!=null&&def.rotor){S.par.phi=0;build();S.par.phi=par.dih-rot.base}
    build();if(changed||!S.R)resetView();buildCtl();
    info.innerHTML=`<b>${def.t}</b> · ${def.f}<span>${def.d}</span>`;cv.setAttribute('aria-label',`โมเดล 3D ของ ${def.t}`);draw();
  }
  function draw(){
    if(!alive||!M||!W)return;
    const cs=getComputedStyle(document.documentElement),acc=rgb(cs.getPropertyValue('--acc')),arr=rgb(cs.getPropertyValue('--arr')),ink=rgb(cs.getPropertyValue('--ink')),panel=rgb(cs.getPropertyValue('--panel')),axc=rgb(cs.getPropertyValue('--ax')),eqc=rgb(cs.getPropertyValue('--eq')),dark=(panel[0]+panel[1]+panel[2])<300;
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
    const R=S.R,cen=M.cen,D=(M.rad+2)*3.4,s=Math.min(W,H*1.15)/(2*(M.rad+.3))*S.zoom;
    const Q=M.A.map(a=>mApp(R,v3.s(a.p,cen)));
    const P=q=>{const k=D/(D-q[2]);return{x:W/2+q[0]*s*k,y:H/2-q[1]*s*k,k}};
    const ecol=a=>a.col==='A'||a.col==='eq'?eqc:a.col==='B'||a.col==='ax'?axc:rgb((ECOL[a.el]||ECOL.C)[dark?1:0]);
    const items=[];const sf=S.mode==='sf';
    const rad=a=>(sf?(RVDW[a.el]||1.6)*.92:(RBS[a.el]||.3));
    M.A.forEach((a,i)=>{const q=Q[i];items.push({z:q[2]+rad(a)*.7,f:()=>sphere(a,q)})});
    if(!sf){
      M.B.forEach(b=>{const A=M.A[b.i],B=M.A[b.j],qa=Q[b.i],qb=Q[b.j],bv=v3.s(qb,qa);let segs=[];
        const wS=.12,wM=.075;
        if(b.o===1||b.ts)segs=[{o:[0,0,0],w:b.ts?.06:wS,dash:b.ts}];
        else{let off;
          if(b.o===2){const pn=A.pn||B.pn;off=pn?v3.c(v3.n(bv),mApp(R,pn)):v3.c(bv,[0,0,1])}
          else if(b.o===1.5&&M.ringC){const rc=mApp(R,v3.s(M.ringC,cen)),mid=v3.m(v3.a(qa,qb),.5);off=v3.s(rc,mid);off=v3.s(off,v3.m(v3.n(bv),v3.d(off,v3.n(bv))))}
          else off=v3.c(bv,[0,0,1]);
          if(v3.l(off)<1e-4)off=perp(v3.n(bv));off=v3.n(off);
          if(b.o===2)segs=[{o:v3.m(off,.1),w:wM},{o:v3.m(off,-.1),w:wM}];
          else if(b.o===3)segs=[{o:[0,0,0],w:wM},{o:v3.m(off,.14),w:wM},{o:v3.m(off,-.14),w:wM}];
          else segs=[{o:v3.m(off,-.06),w:wM*1.2},{o:v3.m(off,.16),w:wM*.8,dash:1}];
        }
        segs.forEach(sg=>{const p1=v3.a(qa,sg.o),p2=v3.a(qb,sg.o),pm=v3.m(v3.a(p1,p2),.5);
          items.push({z:(p1[2]+pm[2])/2,f:()=>stick(p1,pm,ecol(A),sg.w,sg.dash)});items.push({z:(p2[2]+pm[2])/2,f:()=>stick(p2,pm,ecol(B),sg.w,sg.dash)})});
      });
      if(S.orb){
        M.LP.forEach(l=>{const q=Q[l.i],d=mApp(R,l.d),c=v3.a(q,v3.m(d,.52));items.push({z:c[2],f:()=>{lobe(c,d,.34,.21,arr,.2,.55);const pp=v3.n(v3.c(d,[0,0,1]));[.07,-.07].forEach(t=>dot(v3.a(c,v3.m(pp,t)),arr))}})});
        M.P.forEach(o=>{const q=Q[o.i],ax=mApp(R,o.ax);[1,-1].forEach(sg=>{const c=v3.a(q,v3.m(ax,.5*sg));items.push({z:c[2],f:()=>{
          if(o.k==='empty')lobe(c,ax,.42,.22,acc,.05,.8,true);else lobe(c,ax,.42,.22,acc,o.k==='arom'?.18:.26,.6);
          if(o.k==='half'&&sg===1)dot(v3.a(c,v3.m(ax,.08)),arr,3.6)}})})});
        M.B.forEach(b=>{if(b.o!==2&&b.o!==3)return;const A=M.A[b.i],qa=Q[b.i],qb=Q[b.j],bv=v3.n(v3.s(qb,qa)),mid=v3.m(v3.a(qa,qb),.5),L=v3.l(v3.s(qb,qa));
          let axes=[];if(b.o===2){const pn=A.pn||M.A[b.j].pn;if(pn)axes=[mApp(R,pn)]}else{const w=world=>world;const bw=v3.n(v3.s(M.A[b.j].p,A.p)),p1=perp(bw);axes=[mApp(R,p1),mApp(R,v3.c(bw,p1))]}
          axes.forEach(ax=>[1,-1].forEach(sg=>{const c=v3.a(mid,v3.m(ax,.42*sg));items.push({z:c[2],f:()=>lobe(c,bv,L/2+.12,.19,acc,.2,.55)})}))});
        M.A.forEach((a,i)=>{if(!a.shy)return;const q=Q[i];M.nb(i).forEach(n=>{const d=v3.n(v3.s(Q[n.k],q)),c=v3.a(q,v3.m(d,.46));items.push({z:c[2],f:()=>lobe(c,d,.36,.17,acc,.16,.45)})})});
      }
    }
    items.sort((x,y)=>x.z-y.z).forEach(it=>it.f());
    if(S.ang&&!sf)M.ANG.forEach(([ia,iv,ib])=>arc(Q[ia],Q[iv],Q[ib],M.A[ia].p,M.A[iv].p,M.A[ib].p));
    function sphere(a,q){const p=P(q),r=Math.max(2,rad(a)*s*p.k),c=ecol(a);
      const g=ctx.createRadialGradient(p.x-r*.35,p.y-r*.38,r*.08,p.x,p.y,r);g.addColorStop(0,css(mix(c,[255,255,255],.6)));g.addColorStop(.5,css(c));g.addColorStop(1,css(mix(c,[0,0,0],.42)));
      ctx.beginPath();ctx.arc(p.x,p.y,r,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();ctx.lineWidth=.8;ctx.strokeStyle='rgba(0,0,0,.28)';ctx.stroke();
      if(S.lab&&(a.el!=='H'||r>7)){const txt=(a.lab||a.el)+(a.ch?SUP[a.ch]||'':'')+(a.rad?'•':'');const fs=Math.max(9,Math.min(16,r*(a.el==='H'?.95:.82)));
        ctx.font=`600 ${fs}px ${cs.getPropertyValue('--font')}`;ctx.textAlign='center';ctx.textBaseline='middle';const lum=c[0]*.3+c[1]*.59+c[2]*.11;ctx.fillStyle=lum>150?'#2e241b':'#fff';ctx.fillText(txt,p.x,p.y+.5)}}
    function stick(p1,p2,c,w,dash){const a=P(p1),b=P(p2),lw=Math.max(1.2,w*s*(a.k+b.k)/2);
      ctx.save();if(dash)ctx.setLineDash([lw*1.4,lw*1.2]);ctx.lineCap=dash?'butt':'round';
      ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle=css(mix(c,[0,0,0],.38));ctx.lineWidth=lw;ctx.stroke();
      ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle=css(mix(c,[255,255,255],.25));ctx.lineWidth=lw*.45;ctx.stroke();ctx.restore()}
    function lobe(c3,ax,half,w,col,fa,sa,dashed){const c=P(c3),e=P(v3.a(c3,v3.m(ax,half))),vx=e.x-c.x,vy=e.y-c.y,bw=w*s*c.k,a=Math.max(Math.hypot(vx,vy),bw);
      ctx.save();ctx.beginPath();ctx.ellipse(c.x,c.y,a,bw,Math.atan2(vy,vx),0,Math.PI*2);ctx.fillStyle=css(col,fa);ctx.fill();if(dashed)ctx.setLineDash([4,3]);ctx.lineWidth=1.2;ctx.strokeStyle=css(col,sa);ctx.stroke();ctx.restore()}
    function dot(q,col,r=2.6){const p=P(q);ctx.beginPath();ctx.arc(p.x,p.y,r,0,Math.PI*2);ctx.fillStyle=css(col);ctx.fill()}
    function arc(qa,qv,qb,wa,wv,wb){const u1=v3.n(v3.s(qa,qv)),u2=v3.n(v3.s(qb,qv));let th=Math.acos(Math.max(-1,Math.min(1,v3.d(u1,u2))));let n=v3.c(u1,u2);if(v3.l(n)<1e-3)n=v3.c(u1,[0,0,1]);if(v3.l(n)<1e-3)n=perp(u1);n=v3.n(n);
      ctx.save();ctx.beginPath();for(let t=0;t<=24;t++){const p=P(v3.a(qv,v3.m(rotv(u1,n,th*t/24),.52)));t?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y)}ctx.strokeStyle=css(acc);ctx.lineWidth=2;ctx.stroke();
      const deg=Math.acos(Math.max(-1,Math.min(1,v3.d(v3.n(v3.s(wa,wv)),v3.n(v3.s(wb,wv))))))*180/Math.PI;const txt=(Math.round(deg*10)/10).toFixed(1).replace('.0','')+'°';
      const lp=P(v3.a(qv,v3.m(rotv(u1,n,th/2),.98)));ctx.font=`700 13px ${cs.getPropertyValue('--font')}`;const tw=ctx.measureText(txt).width;
      ctx.fillStyle=css(panel,.92);ctx.strokeStyle=css(acc);ctx.lineWidth=1.2;ctx.beginPath();ctx.roundRect?ctx.roundRect(lp.x-tw/2-6,lp.y-10,tw+12,20,6):ctx.rect(lp.x-tw/2-6,lp.y-10,tw+12,20);ctx.fill();ctx.stroke();
      ctx.fillStyle=css(ink);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,lp.x,lp.y+.5);ctx.restore()}
  }
  function loop(){raf=0;if(!alive||!S.spin)return;if(!cv.isConnected){destroy();return}S.R=mMul(rY(.008),S.R);draw();raf=requestAnimationFrame(loop)}
  const pts=new Map();let pinch=null;
  const pd=()=>{const[a,b]=[...pts.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
  cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pts.size===2)pinch={d:pd(),z:S.zoom}});
  cv.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;const pr=pts.get(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pts.size===1){S.R=mMul(mMul(rY((e.clientX-pr.x)*.01),rX((e.clientY-pr.y)*.01)),S.R);draw()}
    else if(pts.size===2&&pinch){S.zoom=Math.max(.4,Math.min(4,pinch.z*pd()/pinch.d));draw()}});
  const up=e=>{pts.delete(e.pointerId);if(pts.size<2)pinch=null};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',e=>{e.preventDefault();S.zoom=Math.max(.4,Math.min(4,S.zoom*Math.exp(-e.deltaY*.0015)));draw()},{passive:false});
  cv.addEventListener('dblclick',()=>{resetView();draw()});
  cv.addEventListener('keydown',e=>{const k={ArrowLeft:[0,-.15],ArrowRight:[0,.15],ArrowUp:[-.15,0],ArrowDown:[.15,0]}[e.key];if(k){e.preventDefault();e.stopPropagation();S.R=mMul(mMul(rY(k[1]),rX(k[0])),S.R);draw()}if(e.key==='+'||e.key==='='){S.zoom=Math.min(4,S.zoom*1.15);draw()}if(e.key==='-'){S.zoom=Math.max(.4,S.zoom/1.15);draw()}});
  ctl.addEventListener('keydown',e=>e.stopPropagation());
  host.querySelector('.v3bar').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();const v=b.dataset.v;
    if(v==='bs'||v==='sf'){S.mode=v;host.querySelectorAll('.vseg button').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.v===v)))}
    else if(v==='reset'){resetView()}
    else{S[v]=!S[v];b.setAttribute('aria-pressed',String(S[v]));if(v==='spin'&&S.spin&&!raf)raf=requestAnimationFrame(loop)}
    draw()});
  function destroy(){if(!alive)return;alive=false;ro.disconnect();if(raf)cancelAnimationFrame(raf)}
  return{load,destroy,get name(){return S.name}};
}
/* 3D molecule for each animation step */
const M3D={ch1:[['methane','methane','methane','ethene','ethyne'],['water','water','hydronium','hydroxide','water']],
 ch2:[['heptane'],['clbenz','odcb','mdcb','pdcb']],
 ch3:[['cl2','cl2','hcl','hcl'],['ch3p','ch3r','ch3m','carbene','tbu'],['sn2a','sn2a','sn2ts','sn2b']],
 ch4:[['methane','cl2','ch3r','ch3cl','ethane'],[{n:'ethane',dih:60},{n:'ethane',dih:0},{n:'ethane',dih:300}]],
 ch5:[['mpropene','mpropene','tbu','tbu','tbubr'],['butene1','butene1','butene1','secrad','brbutane'],['zhalo','zhalo','zhalo','zhalo','ehalo']],
 ch6:[['ethyne'],['propyne','enol','enol','acetone'],['octyne4','octane','cisoctene','transoctene'],['propyne','propynide','butyne2']],
 ch7:[null,null,null,['phenol','toluene','clbenz','nitrobenz','benzald']],
 ch8:[['methane','ethene','ethyne'],null,['cl2','cl2','hcl','tbu']]};
Object.entries(M3D).forEach(([ch,list])=>list.forEach((m,i)=>{if(AN[ch][i]&&m)AN[ch][i].m3d=m}));
/* ===== Orgo kit 3 · Final chapters (ch9–ch14) ===== */
['ch9','ch10','ch11','ch12','ch13','ch14'].forEach(k=>{if(!AN[k])AN[k]=[]});
function TDIR(th){const r=th*Math.PI/180;return[.943*Math.cos(r),.943*Math.sin(r),.333]}
function chiralC(g,sMode){const M=new Mol(),c=M.add('C',[0,0,0],{ang:1});
  const ang=sMode?[90,-150,-30]:[90,-30,-150];
  g.slice(0,3).forEach((x,i)=>SUBST(M,c,x,TDIR(ang[i])));SUBST(M,c,g[3],[0,0,-1]);return M.fill()}
function SUBST(M,c,x,d){
  if(x==='H')return M.grow(c,'H',d);
  if(x==='Br'||x==='Cl'||x==='F'||x==='I')return M.grow(c,x,d);
  if(x==='OH')return M.grow(c,'O',d,1,{len:1.43});
  if(x==='NH2')return M.grow(c,'N',d,1,{len:1.47});
  if(x==='CH3')return M.grow(c,'C',d,1,{len:1.53});
  if(x==='Et'){const e=M.grow(c,'C',d,1,{len:1.53});M.grow(e,'C',M.tet(e)[0]);return e}
  if(x==='COOH'){const k=M.grow(c,'C',d,1,{len:1.52});const nd=M.newDirs(k,[M.dir(k,c)],'sp2').dirs;M.grow(k,'O',nd[0],2);M.grow(k,'O',nd[1],1,{len:1.36});return k}
  return M.grow(c,'C',d)}
function chainO(n,el,o){const M=new Mol(),ids=zig(M,n);const i=ids[n-1];M.grow(i,el,M.tet(i)[0],1,o||{});return M}
Object.assign(MOLS,{
 ethanol:{t:'Ethanol',f:'CH₃CH₂OH',d:'C₂H₆O แบบ alcohol · O เป็น sp³ มี lone pair 2 คู่ · สร้าง H-bond ได้',b(){return chainO(2,'O',{len:1.43}).fill()}},
 dme:{t:'Dimethyl ether',f:'CH₃OCH₃',d:'C₂H₆O แบบ ether · สูตรเดียวกับ ethanol แต่หมู่ฟังก์ชันต่างกัน (functional-group isomer)',b(){const M=new Mol(),o=M.add('O',[0,0,0],{ang:1});M.grow(o,'C',[-.81,-.59,0],1,{len:1.42});M.grow(o,'C',[.81,-.59,0],1,{len:1.42});return M.fill()}},
 lacticR:{t:'(R)-Lactic acid',f:'CH₃CH(OH)COOH',d:'C2 ต่อ OH (1) · COOH (2) · CH₃ (3) · H (4) · H ชี้ไปด้านหลัง → 1→2→3 ตามเข็ม = R',b(){return chiralC(['OH','COOH','CH3','H'])}},
 lacticS:{t:'(S)-Lactic acid',f:'CH₃CH(OH)COOH',d:'ภาพในกระจกของ (R) · 1→2→3 ทวนเข็ม = S',b(){return chiralC(['OH','COOH','CH3','H'],1)}},
 bromobutR:{t:'(R)-2-Bromobutane',f:'CH₃CHBrCH₂CH₃',d:'Br (1) · C₂H₅ (2) · CH₃ (3) · H (4) อยู่ด้านหลัง → ตามเข็ม = R',b(){return chiralC(['Br','Et','CH3','H'])}},
 bromobutS:{t:'(S)-2-Bromobutane',f:'CH₃CHBrCH₂CH₃',d:'enantiomer ของ (R) · ซ้อนทับกันไม่ได้',b(){return chiralC(['Br','Et','CH3','H'],1)}}
});
/* wedge helpers */
function WG(x1,y1,x2,y2,o={}){const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy),nx=-dy/l*6,ny=dx/l*6;return `<path d="M${x1} ${y1} L${r(x2+nx)} ${r(y2+ny)} L${r(x2-nx)} ${r(y2-ny)} Z" style="fill:var(--ink)"${common(o)}/>`}
function HW(x1,y1,x2,y2,o={}){let s='';for(let k=1;k<=6;k++){const t=k/6,x=x1+(x2-x1)*t,y=y1+(y2-y1)*t,dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy),w=6*t,nx=-dy/l*w,ny=dx/l*w;s+=`<line x1="${r(x-nx)}" y1="${r(y-ny)}" x2="${r(x+nx)}" y2="${r(y+ny)}" class="bd" style="stroke-width:1.8"/>`}return G(s,o)}
function STAR(cx,cy,o={}){
  /* Br top, CH3 lower-left (plain), C2H5 lower-right wedge, H upper-left hatched; o.m mirrors */
  const m=o.m?-1:1,X=dx=>cx+m*dx;
  let s=L(cx,cy,cx,cy-74)+L(cx,cy,X(-74),cy+40)+WG(cx,cy,X(64),cy+56)+HW(cx,cy,X(-62),cy-36);
  s+=T(cx,cy-92,'Br',{c:'b',h:o.hb})+T(X(-98),cy+52,'CH₃',{c:'b',h:o.hm})+T(X(90),cy+74,'C₂H₅',{c:'b',h:o.he})+T(X(-80),cy-50,'H',{c:'b',h:o.hh});
  s+=T(X(18),cy-16,'C*',{c:'sm b acc'});return G(s,o)}
/* ch9-a chirality */
AN.ch9.push({title:'2-Bromobutane กับภาพในกระจก',vb:'0 0 640 300',
 draw(){let s='';
  s+=STAR(170,150,{hb:'0',hm:'0',he:'0',hh:'0'});
  s+=`<line x1="320" y1="40" x2="320" y2="270" class="zline" data-s="1"/>`+T(320,286,'กระจก',{c:'lab',s:'1'});
  s+=STAR(470,150,{m:1,s:'1'});
  s+=T(170,268,'C2 ต่อ 4 หมู่ต่างกัน = C*',{c:'sm b acc',s:'=0'});
  s+=T(470,268,'หมุนอย่างไรก็ซ้อนไม่ได้',{c:'sm b red',s:'=2'});
  s+=T(170,268,'chiral · มี enantiomer 2 แบบ',{c:'sm b okc',s:'2-3'});
  s+=T(470,268,'ถ้า C2 มี CH₃ ซ้ำ → มีระนาบสมมาตร → achiral',{c:'sm b',s:'=3'});
  return s},
 steps:[
  {c:'C2 ของ 2-bromobutane ต่อกับ <b>Br · C₂H₅ · CH₃ · H</b> ไม่ซ้ำกันเลย → เป็น <b>asymmetric carbon (C*)</b> · wedge ทึบ = ยื่นหาเรา · wedge ขีด = ชี้ไปหลัง'},
  {c:'วาง<b>กระจก</b>ไว้ตรงกลาง ภาพในกระจกคือหมู่เดิมทุกหมู่แต่สลับซ้าย–ขวา'},
  {c:'ลองหมุนภาพขวาทุกทิศ ก็วางทับภาพซ้ายให้ตรงทุกหมู่ไม่ได้ → <b>nonsuperimposable mirror image</b> = <b>chiral</b> · 2 ตัวนี้เป็น <b>enantiomer</b> กัน'},
  {c:'ถ้า C ต่อหมู่ซ้ำ 2 หมู่ (เช่น 2-bromo-2-methylbutane มี CH₃ 2 หมู่) จะมี<b>ระนาบสมมาตร</b> ภาพในกระจกซ้อนได้ → <b>achiral</b>'}]});
/* ch9-b R/S */
AN.ch9.push({title:'หา R/S ทีละขั้น: 2-bromobutane',vb:'0 0 640 300',
 draw(){let s='';
  s+=STAR(190,160,{hb:'=1',he:'=1',hm:'=1',hh:'=2'});
  s+=T(214,58,'1',{c:'big acc',s:'1'})+T(326,240,'2',{c:'big acc',s:'1'})+T(52,214,'3',{c:'big acc',s:'1'})+T(84,98,'4',{c:'big red',s:'1'});
  s+=`<path d="M206 72 Q330 96 300 206" class="arw" pathLength="1" marker-end="url(#ah)" data-s="3"/>`+`<path d="M262 252 Q170 286 108 226" class="arw" pathLength="1" marker-end="url(#ah)" data-s="3"/>`;
  s+=T(450,70,'Br > C₂H₅ > CH₃ > H',{c:'b',s:'1'})+T(450,100,'เลขอะตอม: Br 35 · C 6 · H 1',{c:'lab',s:'1'});
  s+=T(450,150,'H อยู่ wedge ขีด = หลัง ✓',{c:'b okc',s:'2'});
  s+=T(450,200,'1 → 2 → 3 ตามเข็ม',{c:'b',s:'3'});
  s+=T(450,250,'(R)-2-bromobutane',{c:'big acc',s:'4'});
  return s},
 steps:[
  {c:'เริ่มจาก C* ของ 2-bromobutane ที่วาดแบบ perspective'},
  {c:'<b>ขั้น 1</b> จัด priority จากเลขอะตอมของอะตอมที่ต่อตรง: Br (1) · C₂H₅ ชนะ CH₃ เพราะอะตอมถัดไปเป็น (C,H,H) เทียบ (H,H,H) → (2) · CH₃ (3) · H (4)'},
  {c:'<b>ขั้น 2</b> หมู่ลำดับ 4 ต้องชี้<b>ออกห่าง</b>ผู้ดู · ที่นี่ H อยู่บน wedge ขีดแล้ว อ่านได้เลย'},
  {c:'<b>ขั้น 3</b> ลากลูกศร 1 → 2 → 3 (ข้าม H ไป) · ลูกศรหมุน<b>ตามเข็มนาฬิกา</b>'},
  {c:'ตามเข็ม = <b>R</b> (rectus) · ภาพในกระจกจะทวนเข็ม = <b>S</b> · ถ้า H ชี้เข้าหาเรา ต้องกลับคำตอบ'}]});
/* ch9-c 2^n */
AN.ch9.push({title:'C* 2 ตัว → 2² = 4 stereoisomer',vb:'0 0 640 300',chips:['(2R,3R)','(2S,3S)','(2R,3S)','(2S,3R)'],
 draw(){let s='';const P=[[150,80],[490,80],[150,220],[490,220]],lab=['2R,3R','2S,3S','2R,3S','2S,3R'];
  s+=`<line x1="210" y1="80" x2="430" y2="80" class="bd" style="stroke:var(--acc)"/><line x1="210" y1="220" x2="430" y2="220" class="bd" style="stroke:var(--acc)"/>`;
  s+=`<line x1="150" y1="104" x2="150" y2="196" class="bd dash"/><line x1="490" y1="104" x2="490" y2="196" class="bd dash"/><line x1="200" y1="100" x2="440" y2="200" class="bd dash"/><line x1="440" y1="100" x2="200" y2="200" class="bd dash"/>`;
  s+=T(320,62,'enantiomer',{c:'sm b acc'})+T(320,240,'enantiomer',{c:'sm b acc'})+T(320,150,'diastereomer',{c:'sm b'});
  P.forEach(([x,y],i)=>{s+=G(`<rect x="${x-58}" y="${y-22}" width="116" height="44" rx="12" class="ob"/>`+T(x,y,lab[i],{c:'b'}),{h:'='+i})});
  s+=T(320,284,'ตรงข้ามทุกจุด = enantiomer · เหมือนบางจุด = diastereomer',{c:'lab'});
  return s},
 steps:[
  {c:'<b>(2R,3R)</b>: enantiomer คือ (2S,3S) ที่กลับทั้ง 2 ตำแหน่ง · กับ (2R,3S) และ (2S,3R) เป็น <b>diastereomer</b>'},
  {c:'<b>(2S,3S)</b>: ภาพในกระจกของ (2R,3R) · ต่างจาก (2R,3S) ที่ C2 ตำแหน่งเดียว → diastereomer'},
  {c:'<b>(2R,3S)</b>: enantiomer คือ (2S,3R) · ถ้าโมเลกุลมี<b>ระนาบสมมาตร</b> สองตัวนี้จะเป็นตัวเดียวกัน = <b>meso</b>'},
  {c:'<b>(2S,3R)</b>: สรุป n = 2 → มากสุด 4 แบบ = enantiomer 2 คู่ · ที่เหลือจับคู่กันเป็น diastereomer (สมบัติกายภาพต่างกัน)'}]});
[['bromobutR','bromobutR','bromobutS','bromobutS'],['bromobutR','bromobutR','bromobutR','bromobutR','bromobutS'],null].forEach((m,i)=>{if(AN.ch9[i]&&m)AN.ch9[i].m3d=m});

/* ch10: alkyl halides */
AN.ch10.push(Object.assign({},AN.ch3[2],{title:'SN2: Nu⁻ เข้าด้านหลัง ขั้นตอนเดียว'}));
function TBU(cx,cy,o={}){/* (CH3)3C– with C at cx,cy, three methyls left/up/down */
  return G(L(cx,cy,cx-62,cy)+L(cx,cy,cx-30,cy-50)+L(cx,cy,cx-30,cy+50)+T(cx-88,cy,'CH₃',{c:'sm'})+T(cx-44,cy-66,'CH₃',{c:'sm'})+T(cx-44,cy+66,'CH₃',{c:'sm'})+T(cx,cy,'C',{c:'b'}),o)}
AN.ch10.push({title:'SN1: X หลุดก่อน → C⁺ แบน → Nu เข้าได้ 2 ด้าน',vb:'0 0 640 300',
 draw(){let s='';
  s+=TBU(170,150,{s:'0-1'})+L(186,150,262,150,{s:'=0'})+T(284,150,'Br',{c:'b',s:'=0'})+A(220,160,240,196,272,168,{s:'=0'});
  s+=T(194,128,'+',{c:'big red',s:'1'})+T(300,150,'Br⁻',{c:'b',s:'1'})+T(170,262,'carbocation แบนราบ (sp²)',{c:'sm b acc',s:'=1'});
  s+=TBU(450,150,{s:'2'})+T(474,128,'+',{c:'big red',s:'=2'});
  s+=T(450,46,'H₂O',{c:'b',s:'=2'})+T(450,254,'H₂O',{c:'b',s:'=2'})+A(450,62,470,96,456,126,{s:'=2'})+A(450,238,470,204,456,174,{s:'=2'});
  s+=L(462,150,540,150,{s:'3'})+T(568,150,'OH',{c:'b',s:'3'})+T(450,262,'(CH₃)₃C–OH',{c:'sm b okc',s:'3'});
  s+=T(300,30,'rate = k [R–X]',{c:'b acc',s:'3'});
  return s},
 steps:[
  {c:'3° R–X เช่น (CH₃)₃C–Br · ขั้นแรก <b>Br⁻ หลุดออกเอง</b> (ขั้นช้า) ไม่ต้องรอ Nu'},
  {c:'ได้ <b>carbocation</b> (CH₃)₃C⁺ ที่เป็น sp² <b>แบนราบ</b> · หมู่ CH₃ 3 หมู่ช่วยให้เสถียร · protic solvent ช่วยประคอง C⁺ และ Br⁻'},
  {c:'Nu (เช่น H₂O) เข้าหา C⁺ ได้<b>ทั้งด้านบนและด้านล่าง</b> เพราะแบนราบ'},
  {c:'ได้ alcohol · rate ขึ้นกับ <b>[R–X] อย่างเดียว</b> = unimolecular (SN1) · ลำดับ 3° > 2° > 1° > CH₃'}]});
AN.ch10.push({title:'E2: base ดึง β-H พร้อมกับที่ Br หลุด',vb:'0 0 640 300',
 draw(){let s='';
  /* Cβ at 240, Cα at 340 */
  s+=G(L(240,150,340,150)+T(240,150,'C',{c:'b'})+T(340,150,'C',{c:'b'})+T(240,178,'β',{c:'lab'})+T(340,178,'α',{c:'lab'})+L(240,150,240,92)+T(240,80,'H',{c:'b',h:'1'})+L(340,150,340,214)+T(340,230,'Br',{c:'b',h:'1'})+L(240,150,196,180)+L(340,150,384,120),{s:'0-1'});
  s+=T(110,60,'EtO⁻',{c:'b',s:'0-1'})+A(138,66,180,56,228,76,{s:'=1'})+A(256,138,290,120,316,140,{s:'=1'})+A(346,166,376,190,350,208,{s:'=1'});
  s+=G(B2(250,150,330,150)+T(240,150,'C',{c:'b'})+T(340,150,'C',{c:'b'})+L(240,150,196,180)+L(340,150,384,120),{s:'2'});
  s+=T(110,60,'EtOH',{c:'b',s:'2'})+T(460,230,'+ Br⁻',{c:'b',s:'2'})+T(300,40,'alkene',{c:'big okc',s:'2'});
  s+=T(300,270,'ขั้นเดียว · rate = k[R–X][base]',{c:'sm b acc',s:'3'});
  return s},
 steps:[
  {c:'R–X มี <b>α-C</b> (ต่อ Br) และ <b>β-C</b> (ข้างเคียง มี H) · base แรง เช่น EtO⁻ (NaOEt/EtOH)'},
  {c:'ลูกศร 3 อันเกิด<b>พร้อมกัน</b>: base ดึง β-H · e⁻ ของ C–H ย้ายมาเป็นพันธะ π · e⁻ ของ C–Br ไปอยู่กับ Br'},
  {c:'ได้ <b>alkene</b> + EtOH + Br⁻ = <b>dehydrohalogenation (1,2-elimination)</b>'},
  {c:'เกิดขั้นตอนเดียว ขึ้นกับทั้ง R–X และ base = <b>E2</b> · ถ้า Br หลุดก่อนได้ C⁺ แล้วค่อยเสีย H⁺ จะเป็น <b>E1</b>'}]});
AN.ch10.push({title:'R–X + NaOEt/EtOH: แทนที่หรือขจัด',vb:'0 0 640 280',chips:['1° CH₃CH₂Br','2° (CH₃)₂CHBr','3° (CH₃)₃CBr'],
 draw(){let s='';const D=[[90,10,'SN2'],[21,79,'SN2'],[9,91,'SN1']];
  D.forEach(([a,b,k],i)=>{const g=T(150,90,k,{c:'b start'})+`<rect x="230" y="72" width="${a*3.4}" height="36" rx="8" class="bar"/>`+T(240+a*3.4,90,a+'%',{c:'b start'})
   +T(150,170,'E2',{c:'b start'})+`<rect x="230" y="152" width="${b*3.4}" height="36" rx="8" class="bar top"/>`+T(240+b*3.4,170,b+'%',{c:'b start'});
   s+=G(g,{s:'='+i})});
  s+=T(320,240,'แทนที่ (บาร์อ่อน) · ขจัด (บาร์เข้ม)',{c:'lab'});
  return s},
 steps:[
  {c:'<b>1° R–X</b>: C โล่ง Nu⁻ เข้าถึงง่าย → <b>แทนที่ > ขจัด</b> (SN2 90% · E2 10%)'},
  {c:'<b>2° R–X</b>: เริ่มแออัด base หันไปดึง β-H แทน → <b>ขจัด > แทนที่</b> (SN2 21% · E2 79%)'},
  {c:'<b>3° R–X</b>: SN2 ไม่ได้เลย (steric) → <b>E2 91%</b> และ SN1 เล็กน้อย 9% · อุณหภูมิสูงยิ่งเอื้อ elimination'}]});
[null,['tbubr','tbu','tbu','tbu'],null,null].forEach((m,i)=>{if(AN.ch10[i]&&m)AN.ch10[i].m3d=m});

/* ch11: alcohols */
Object.assign(MOLS,{
 tbuoh:{t:'2-Methyl-2-propanol',f:'(CH₃)₃COH',d:'3° alcohol · C ที่ถือ OH ไม่มี H จึงไม่ถูก oxidize',b(){const M=new Mol(),c=M.add('C',[0,0,0],{ang:1});M.grow(c,'O',[0,1,0],1,{len:1.43});const d=M.tet(c);d.forEach(x=>M.grow(c,'C',x,1,{len:1.53}));return M.fill()}},
 et2o:{t:'Diethyl ether',f:'CH₃CH₂OCH₂CH₃',d:'symmetrical ether · O ไม่มี H จึงไม่สร้าง H-bond กันเอง',b(){const M=new Mol(),o=M.add('O',[0,0,0],{ang:1}),a=M.grow(o,'C',[-.81,-.59,0],1,{len:1.42}),b=M.grow(o,'C',[.81,-.59,0],1,{len:1.42});M.grow(a,'C',M.tet(a,[0,1,0])[0]);M.grow(b,'C',M.tet(b,[0,1,0])[0]);return M.fill()}}
});
AN.ch11.push({title:'กรดหรือไม่: Na · NaOH กับ alcohol และ phenol',vb:'0 0 640 280',chips:['ethanol + Na','phenol + NaOH','ethanol + NaOH'],
 draw(){let s='';
  s+=G(EQ(40,90,'CH₃CH₂O–H  +  Na')+EQ(40,150,'→  CH₃CH₂O⁻ Na⁺  +  ½ H₂ ↑')+T(320,220,'alcohol ให้ H⁺ แก่โลหะ Na ได้ (กรดอ่อน)',{c:'b okc'}),{s:'=0'});
  s+=G(EQ(40,90,'C₆H₅O–H  +  NaOH')+EQ(40,150,'→  C₆H₅O⁻ Na⁺  +  H₂O')+T(320,220,'phenol กรดพอ ได้เกลือละลายน้ำ',{c:'b okc'}),{s:'=1'});
  s+=G(EQ(40,90,'CH₃CH₂O–H  +  NaOH')+EQ(40,150,'→  ✗ ไม่เกิดปฏิกิริยาแบบ phenol')+T(320,220,'alcohol กรดอ่อนกว่า phenol',{c:'b bad'}),{s:'=2'});
  return s},
 steps:[{c:'<b>ethanol + Na</b> → sodium ethoxide + H₂ · ใช้ทดสอบความเป็นกรดของ alcohol'},{c:'<b>phenol + NaOH</b> → sodium phenoxide (ละลายน้ำ) + H₂O · phenol เป็นกรดแรงกว่า alcohol'},{c:'<b>ethanol + NaOH</b>: alcohol เป็นกรดอ่อนกว่า phenol จึงไม่ทำปฏิกิริยาแบบนี้ · ใช้ NaOH แยก phenol ออกจาก alcohol ได้'}]});
AN.ch11.push({title:'Dehydration ของ 3° alcohol (E1)',vb:'0 0 640 300',
 draw(){let s='';
  s+=TBU(170,150,{s:'0-1'})+L(186,150,250,150,{s:'0-1'})+T(272,150,'OH',{c:'b',s:'=0'})+T(282,150,'OH₂⁺',{c:'b red',s:'=1'})+T(380,90,'H⁺',{c:'b',s:'=0'})+A(366,100,330,120,292,138,{s:'=0'})+A(226,160,240,196,270,170,{s:'=1'});
  s+=TBU(170,150,{s:'=2'})+T(194,128,'+',{c:'big red',s:'=2'})+T(330,150,'H₂O',{c:'b',s:'2'});
  s+=G(B2(400,150,480,150)+T(390,150,'C',{c:'b'})+T(490,150,'C',{c:'b'})+L(400,150,370,110)+L(400,150,370,190)+T(354,96,'CH₃',{c:'sm'})+T(354,204,'CH₃',{c:'sm'})+T(520,130,'H',{c:'sm'})+T(520,170,'H',{c:'sm'}),{s:'3'});
  s+=T(450,240,'2-methylpropene + H⁺',{c:'sm b okc',s:'3'})+T(320,30,'3° > 2° > 1°',{c:'b acc',s:'3'});
  return s},
 steps:[{c:'(CH₃)₃C–OH · –OH เป็น leaving group ที่<b>แย่</b> · กรด (H₂SO₄ หรือ H₃PO₄) จึงให้ H⁺ แก่ O'},{c:'ได้ <b>–OH₂⁺</b> (oxonium) ที่หลุดออกเป็น<b>น้ำ</b>ได้ง่าย'},{c:'ได้ <b>3° carbocation</b> ที่เสถียร (ขั้นนี้ทำให้ 3° ง่ายที่สุด)'},{c:'เสีย H⁺ จาก C ข้างเคียง ได้ <b>alkene</b> และคืน H⁺ (catalyst) · 3°, 2° เป็น <b>E1</b> · 1° ต้อง 180 °C และเป็น E2'}]});
AN.ch11.push({title:'Oxidation: นับ H บน C ที่ถือ OH',vb:'0 0 640 280',chips:['1° alcohol','2° alcohol','3° alcohol'],
 draw(){let s='';
  const C=(x,y,h,r1,r2)=>L(x,y,x,y-50)+T(x,y-62,'OH',{c:'b'})+T(x,y,'C',{c:'b'})+L(x,y,x-50,y)+T(x-70,y,r1,{c:'sm'})+L(x,y,x+50,y)+T(x+70,y,r2,{c:'sm'})+L(x,y,x,y+40)+T(x,y+56,h,{c:'b acc'});
  s+=G(C(130,150,'H','R','H')+T(360,90,'→ aldehyde (PCC)',{c:'b start'})+T(360,150,'→ carboxylic acid (KMnO₄, chromic acid)',{c:'b start'})+T(360,210,'H 2 ตัว ถอดได้ 2 รอบ',{c:'sm start okc b'}),{s:'=0'});
  s+=G(C(130,150,'H','R','R′')+T(360,120,'→ ketone',{c:'b start'})+T(360,180,'H 1 ตัว ถอดได้ 1 รอบ',{c:'sm start okc b'}),{s:'=1'});
  s+=G(C(130,150,'R″','R','R′')+T(360,120,'→ ไม่เกิดปฏิกิริยา',{c:'b start bad'})+T(360,180,'ไม่มี H บน C–OH',{c:'sm start b'}),{s:'=2'});
  return s},
 steps:[{c:'<b>1°</b>: C ที่ถือ OH มี H 2 ตัว · PCC (อ่อน) หยุดที่ aldehyde · KMnO₄ / Na₂Cr₂O₇–H₂SO₄ (แรง) ไปถึง carboxylic acid'},{c:'<b>2°</b>: มี H 1 ตัว → ketone'},{c:'<b>3°</b>: ไม่มี H → ไม่ถูก oxidize เช่น 2-methyl-2-propanol + K₂Cr₂O₇/H₂SO₄'}]});
[null,['tbuoh','tbuoh','tbu','mpropene'],null].forEach((m,i)=>{if(AN.ch11[i]&&m)AN.ch11[i].m3d=m});

/* ch12: aldehydes & ketones */
Object.assign(MOLS,{
 formald:{t:'Formaldehyde',f:'HCHO',d:'C=O ต่อ H 2 ตัว · C และ O เป็น sp² · ไม่มี α-H',b(){const M=new Mol(),c=M.add('C',[0,0,0],{ang:1});M.grow(c,'O',[0,1,0],2);return M.fill()}},
 acetald:{t:'Acetaldehyde',f:'CH₃CHO',d:'aldehyde · C=O แบนราบ 120° · CH₃ มี α-H 3 ตัว',b(){const M=new Mol(),c=M.add('C',[0,0,0],{ang:1});M.grow(c,'O',[0,1,0],2);M.grow(c,'C',[-.866,-.5,0]);return M.fill()}}
});
AN.ch12.push({title:'Nucleophilic addition ที่ C=O',vb:'0 0 640 300',
 draw(){let s='';
  /* planar carbonyl */
  s+=G(B2(250,150,250,80)+T(250,64,'O',{c:'b'})+T(250,150,'C',{c:'b'})+L(250,150,190,186)+L(250,150,310,186)+T(176,198,'R',{c:'b'})+T(324,198,'R′',{c:'b'})+T(276,128,'δ+',{c:'lab',s:'0'})+T(276,72,'δ−',{c:'lab',s:'0'}),{s:'0-1'});
  s+=T(250,272,'sp² · แบน 120°',{c:'sm b acc',s:'=0'});
  s+=T(110,150,'Nu⁻',{c:'big',s:'=1'})+A(138,150,186,140,236,150,{s:'=1'})+A(256,112,290,96,262,80,{s:'=1'});
  s+=G(L(420,150,420,90)+T(420,74,'O⁻',{c:'b red'})+T(420,150,'C',{c:'b'})+L(420,150,368,184)+L(420,150,472,184)+T(354,196,'R',{c:'b'})+T(486,196,'R′',{c:'b'})+L(420,150,420,214)+T(420,232,'Nu',{c:'b acc'}),{s:'=2'});
  s+=T(420,272,'alkoxide · sp³ · 109.5°',{c:'sm b acc',s:'=2'});
  s+=G(L(420,150,420,90)+T(420,74,'OH',{c:'b okc'})+T(420,150,'C',{c:'b'})+L(420,150,368,184)+L(420,150,472,184)+T(354,196,'R',{c:'b'})+T(486,196,'R′',{c:'b'})+L(420,150,420,214)+T(420,232,'Nu',{c:'b acc'}),{s:'3'});
  s+=T(540,74,'+ H⁺',{c:'b',s:'3'})+T(420,272,'alcohol',{c:'sm b okc',s:'3'});
  return s},
 steps:[{c:'C=O: C และ O เป็น <b>sp²</b> แบนราบ · O ดึง e⁻ → <b>C δ⁺</b> (E⁺) · O δ⁻'},{c:'Nu⁻ เข้าโจมตี C · e⁻ ของพันธะ π ย้ายขึ้นไปอยู่ที่ O'},{c:'ได้ <b>alkoxide</b> · C เปลี่ยนเป็น <b>sp³ tetrahedral 109.5°</b>'},{c:'protonate O⁻ ด้วยน้ำหรือกรด ได้ <b>alcohol</b> · ถ้า Nu = H⁻ คือ reduction · Nu = R⁻ (Grignard) ได้ alcohol C ยาวขึ้น · Nu = CN⁻ ได้ cyanohydrin'}]});
AN.ch12.push({title:'ผลการทดสอบ aldehyde vs ketone',vb:'0 0 640 280',chips:['Tollens','Fehling / Benedict','Iodoform'],
 draw(){let s='';
  const tube=(x,fill,lab,res,ok)=>G(`<path d="M${x-26} 60 v130 a26 26 0 0 0 52 0 v-130" class="bd"/><path d="M${x-24} 150 v40 a24 24 0 0 0 48 0 v-40 z" style="fill:${fill};opacity:.9"/>`+T(x,40,lab,{c:'sm b'})+T(x,246,res,{c:'sm b '+(ok?'okc':'bad')}));
  s+=G(tube(130,'#B8BCC4','acetaldehyde','กระจกเงิน ✓',1)+tube(320,'#EEF2F7','acetone','ใส ✗',0)+tube(510,'#B8BCC4','benzaldehyde','กระจกเงิน ✓',1),{s:'=0'});
  s+=G(tube(130,'#B5462E','acetaldehyde','แดงอิฐ ✓',1)+tube(320,'#5B8FD6','acetone','ฟ้า ✗',0)+tube(510,'#5B8FD6','benzaldehyde','ฟ้า ✗ (aromatic)',0),{s:'=1'});
  s+=G(tube(130,'#E9C24A','acetaldehyde','เหลือง ✓',1)+tube(320,'#E9C24A','acetone','เหลือง ✓',1)+tube(510,'#F3EBDD','3-pentanone','ไม่มีตะกอน ✗',0),{s:'=2'});
  return s},
 steps:[{c:'<b>Tollens</b> = Ag(NH₃)₂OH · aldehyde ถูก oxidize เป็นกรด Ag⁺ ถูก reduce เป็นเงินเคลือบหลอด (<b>กระจกเงิน</b>) · ketone ไม่เกิด'},{c:'<b>Fehling</b> (Cu²⁺ tartrate) / <b>Benedict</b> (Cu²⁺ citrate) → ตะกอน<b>แดงอิฐ</b> กับ <b>aliphatic</b> aldehyde เท่านั้น · aromatic aldehyde (benzaldehyde) ให้ผลลบ'},{c:'<b>Iodoform</b> = I₂/NaOH · ดูหมู่ <b>CH₃CO–</b> (methyl ketone · acetaldehyde ก็มี) → CHI₃ ตะกอน<b>เหลือง</b> · 3-pentanone ไม่มี CH₃CO–'}]});
AN.ch12.push({title:'Aldol: acetaldehyde 2 โมเลกุลใน NaOH',vb:'0 0 640 300',
 draw(){let s='';
  s+=G(EQ(30,70,'H–CH₂–CHO')+T(70,46,'α-H',{c:'sm red b'})+T(200,70,'+ OH⁻',{c:'b'}),{s:'=0'});
  s+=G(EQ(30,70,'⁻CH₂–CHO')+T(120,104,'enolate (Nu⁻)',{c:'sm b acc'}),{s:'1-2'});
  s+=G(EQ(330,70,'CH₃–CHO')+T(400,104,'C=O ของอีกโมเลกุล',{c:'sm b'}),{s:'1-2'})+A(150,64,250,20,372,60,{s:'=2'});
  s+=G(EQ(120,170,'CH₃–CH(OH)–CH₂–CHO')+T(320,214,'3-hydroxybutanal · β-hydroxy aldehyde = aldol',{c:'sm b okc'}),{s:'3'});
  s+=G(EQ(120,260,'CH₃–CH=CH–CHO  + H₂O')+T(520,260,'α,β-unsaturated',{c:'sm b acc'}),{s:'4'});
  return s},
 steps:[{c:'acetaldehyde มี <b>α-H</b> ที่เป็นกรดพอ · OH⁻ ดึง α-H ออก'},{c:'ได้ <b>enolate ion</b> (ประจุลบกระจายไป O ด้วย resonance) ทำหน้าที่เป็น <b>Nu⁻</b>'},{c:'enolate เข้าเติมที่ C=O ของ acetaldehyde อีกโมเลกุล (nucleophilic addition)'},{c:'ได้ <b>3-hydroxybutanal</b> = aldehyde + alcohol = <b>aldol</b> (β-hydroxy aldehyde)'},{c:'aldol <b>ขจัดน้ำ</b>ได้ง่าย → <b>α,β-unsaturated aldehyde</b> (conjugated)'}]});
[['acetald','acetald','acetald','acetald'],null,['acetald','enol','acetald','acetald','acetald']].forEach((m,i)=>{if(AN.ch12[i]&&m)AN.ch12[i].m3d=m});

/* ch13: carboxylic acids & derivatives */
function ACYL(X,o){const M=new Mol(),c=M.add('C',[0,0,0],{ang:1});M.grow(c,'O',[0,1,0],2);M.grow(c,'C',[-.866,-.5,0]);o(M,c);return M.fill()}
Object.assign(MOLS,{
 aceticacid:{t:'Acetic acid',f:'CH₃COOH',d:'หมู่ carboxyl = C=O + OH · C เป็น sp²',b(){return ACYL(0,(M,c)=>M.grow(c,'O',[.866,-.5,0],1,{len:1.36}))}},
 acetate:{t:'Acetate ion',f:'CH₃COO⁻',d:'ประจุลบกระจายบน O ทั้ง 2 (resonance) · พันธะ C–O 2 พันธะยาวเท่ากันจริง',b(){return ACYL(0,(M,c)=>M.grow(c,'O',[.866,-.5,0],1,{len:1.27,ch:-1}))}},
 acetylcl:{t:'Acetyl chloride',f:'CH₃COCl',d:'acyl halide · Cl⁻ เป็น leaving group ดีที่สุด → ว่องไวที่สุด',b(){return ACYL(0,(M,c)=>M.grow(c,'Cl',[.866,-.5,0]))}},
 ethylacetate:{t:'Ethyl acetate',f:'CH₃COOCH₂CH₃',d:'ester · หมู่ ethyl อยู่บน O',b(){return ACYL(0,(M,c)=>{const o=M.grow(c,'O',[.866,-.5,0],1,{len:1.34});const e=M.grow(o,'C',[1.7,.2,0]);M.grow(e,'C',M.tet(e)[0])})}},
 acetamide:{t:'Acetamide',f:'CH₃CONH₂',d:'1° amide · N แบ่ง lone pair ให้ C=O (resonance) → ว่องไวน้อยที่สุด',b(){return ACYL(0,(M,c)=>M.grow(c,'N',[.866,-.5,0],1,{len:1.34,h:2,lp:1}))}}
});
AN.ch13.push({title:'ทำไม RCOOH เป็นกรดแรงกว่า ROH',vb:'0 0 640 280',
 draw(){let s='';
  const AC=(x,y,top,bot,o)=>G(B2(x,y,x+60,y-40,{})+L(x,y,x+60,y+40)+L(x,y,x-60,y)+T(x-84,y,'CH₃',{c:'sm'})+T(x+78,y-50,top,{c:'b'})+T(x+78,y+50,bot,{c:'b'})+T(x,y,'C',{c:'b'}),o);
  s+=AC(130,140,'O','O–H',{s:'=0'});
  s+=AC(130,140,'O','O⁻',{s:'1'})+T(230,40,'− H⁺',{c:'b red',s:'=1'});
  s+=G(B2(400,140,460,180)+L(400,140,460,100)+L(400,140,340,140)+T(316,140,'CH₃',{c:'sm'})+T(478,90,'O⁻',{c:'b'})+T(478,190,'O',{c:'b'})+T(400,140,'C',{c:'b'}),{s:'2'})+T(290,140,'↔',{c:'big acc',s:'2'});
  s+=T(320,250,'ประจุลบกระจายบน O 2 ตัวเท่ากัน → เสถียร → กรดแรง',{c:'sm b okc',s:'3'});
  return s},
 steps:[{c:'carboxylic acid มีหมู่ <b>–COOH</b> = C=O + OH'},{c:'ปล่อย H⁺ ได้ <b>carboxylate ion</b> RCOO⁻'},{c:'ประจุลบ<b>สลับไปมา</b>ระหว่าง O 2 ตัว = resonance 2 รูปที่<b>เท่ากัน</b>'},{c:'conjugate base เสถียร → ปล่อย H⁺ ง่าย → <b>แรงกว่า alcohol</b> ที่ประจุลบของ RO⁻ อยู่บน O ตัวเดียว · หมู่ดึง e⁻ (Cl) ยิ่งช่วยกระจายประจุ'}]});
AN.ch13.push({title:'Nucleophilic acyl substitution: เติม → ขจัด',vb:'0 0 640 300',
 draw(){let s='';
  s+=G(B2(200,150,200,84)+T(200,68,'O',{c:'b'})+T(200,150,'C',{c:'b'})+L(200,150,146,182)+T(130,194,'R',{c:'b'})+L(200,150,262,182)+T(282,194,'Y',{c:'b acc'}),{s:'0-1'});
  s+=T(70,150,'Nu⁻',{c:'big',s:'=1'})+A(96,150,150,140,186,150,{s:'=1'});
  s+=G(L(380,150,380,90)+T(380,74,'O⁻',{c:'b red'})+T(380,150,'C',{c:'b'})+L(380,150,326,182)+T(310,194,'R',{c:'b'})+L(380,150,436,182)+T(452,194,'Y',{c:'b acc'})+L(380,150,380,212)+T(380,230,'Nu',{c:'b'}),{s:'=2'});
  s+=T(380,268,'tetrahedral intermediate',{c:'sm b acc',s:'=2'});
  s+=G(B2(520,150,520,84)+T(520,68,'O',{c:'b'})+T(520,150,'C',{c:'b'})+L(520,150,466,182)+T(450,194,'R',{c:'b'})+L(520,150,582,182)+T(600,194,'Nu',{c:'b okc'}),{s:'3'})+T(520,250,'+ Y⁻',{c:'b acc',s:'3'});
  s+=T(320,30,'Y⁻: Cl⁻ > RCOO⁻ > RO⁻ ≈ HO⁻ > NH₂⁻ (หลุดยากขึ้น)',{c:'sm b',s:'4'});
  return s},
 steps:[{c:'อนุพันธ์ R–CO–Y มี <b>leaving group Y</b> (Cl, OCOR, OR, OH, NH₂)'},{c:'Nu เติมที่ C δ⁺ (เหมือน aldehyde)'},{c:'ได้ <b>tetrahedral intermediate</b> · O⁻ กำลังจะดัน e⁻ กลับลงมา'},{c:'C=O กลับคืน และ <b>Y⁻ หลุด</b> ออก = substitution (ต่างจาก aldehyde/ketone ที่ไม่มี Y)'},{c:'Y⁻ ยิ่งหลุดง่าย ยิ่งว่องไว → <b>acyl halide > anhydride > ester ≈ acid > amide</b>'}]});
AN.ch13.push({title:'Saponification: ester + NaOH',vb:'0 0 640 280',
 draw(){let s='';
  s+=G(EQ(30,70,'CH₃–CO–OCH₂CH₃  +  OH⁻'),{s:'0-1'})+A(250,62,220,30,120,58,{s:'=1'});
  s+=G(EQ(30,140,'CH₃–C(O⁻)(OH)–OCH₂CH₃')+T(450,140,'tetrahedral',{c:'sm b acc start'}),{s:'2'});
  s+=G(EQ(30,200,'CH₃COOH  +  ⁻OCH₂CH₃  →  CH₃COO⁻  +  CH₃CH₂OH'),{s:'3'});
  s+=T(320,256,'ไขมัน + NaOH → เกลือ Na ของกรดไขมัน = สบู่',{c:'sm b okc',s:'4'});
  return s},
 steps:[{c:'ester + OH⁻ (เบส) ในน้ำ'},{c:'OH⁻ เติมที่ C=O ของ ester'},{c:'ได้ tetrahedral intermediate'},{c:'⁻OCH₂CH₃ หลุด แล้วดึง H⁺ จากกรดทันที → <b>carboxylate</b> + ethanol (ขั้นนี้ไปข้างหน้าอย่างเดียว)'},{c:'<b>saponification</b> (sapo = สบู่) · ไขมัน/น้ำมัน + NaOH หรือ KOH → <b>สบู่</b>'}]});
[['aceticacid','acetate','acetate','acetate'],['acetylcl','acetylcl','acetylcl','acetylcl','acetamide'],['ethylacetate','ethylacetate','ethylacetate','acetate','acetate']].forEach((m,i)=>{if(AN.ch13[i]&&m)AN.ch13[i].m3d=m});

/* ch14: amines */
function AMN(n,o={}){const M=new Mol(),N=M.add('N',[0,0,0],Object.assign({ang:1},o));const d=M.newDirs(N,[],'sp3').dirs;for(let k=0;k<n;k++)M.grow(N,'C',d[k],1,{len:1.47});return M.fill()}
Object.assign(MOLS,{
 mea:{t:'Methylamine',f:'CH₃NH₂',d:'1° amine · N sp³ มี lone pair 1 คู่ (เบส) · N–H 2 พันธะ',b(){return AMN(1)}},
 dma:{t:'Dimethylamine',f:'(CH₃)₂NH',d:'2° amine · N–H 1 พันธะ',b(){return AMN(2)}},
 tma:{t:'Trimethylamine',f:'(CH₃)₃N',d:'3° amine · ไม่มี N–H จึงไม่มี H-bond กันเอง แต่ยังมี lone pair',b(){return AMN(3)}},
 tmam:{t:'Tetramethylammonium ion',f:'(CH₃)₄N⁺',d:'quaternary ammonium · N ต่อ 4 หมู่ ไม่มี lone pair · ประจุ +1',b(){return AMN(4,{ch:1})}}
});
AN.ch14.push({title:'lone pair ว่างแค่ไหน = เบสแรงแค่ไหน',vb:'0 0 640 280',chips:['CH₃NH₂','aniline','acetamide'],
 draw(){let s='';
  s+=G(T(160,140,'CH₃–N̈H₂',{c:'big'})+T(160,190,'lone pair ว่าง',{c:'sm b okc'})+T(440,110,'เบสแรง',{c:'big okc'})+T(440,160,'CH₃ ให้ e⁻ (inductive)',{c:'sm'}),{s:'=0'});
  s+=G(RING(150,140,60,6,{dbl:[0,2,4]})+L(150,80,150,40)+T(150,26,'N̈H₂',{c:'b'})+A(170,36,212,60,190,92)+T(440,110,'เบสอ่อนกว่า',{c:'big'})+T(440,160,'lone pair เข้า resonance กับวง',{c:'sm'}),{s:'=1'});
  s+=G(T(160,140,'CH₃–C(=O)–N̈H₂',{c:'big'})+A(200,120,180,90,150,112)+T(440,110,'ไม่เป็นเบส',{c:'big bad'})+T(440,160,'lone pair ไปอยู่กับ C=O',{c:'sm'}),{s:'=2'});
  s+=T(320,250,'alkylamine > aniline >> amide',{c:'b acc'});
  return s},
 steps:[{c:'<b>alkylamine</b>: lone pair บน N ว่างเต็มที่ · หมู่ R ให้ e⁻ ยิ่งช่วย → <b>เบสแรง</b>กว่า NH₃ และแรงกว่า alcohol มาก'},{c:'<b>aniline</b>: lone pair ถูกดึงเข้าไป resonance กับวง aromatic (5 รูป) · e⁻ ที่ N ลดลง → <b>เบสอ่อนกว่า</b>'},{c:'<b>amide</b>: lone pair ถูกใช้ร่วมกับ C=O → <b>แทบไม่เป็นเบส</b> และเป็น Nu ที่แย่'}]});
AN.ch14.push({title:'HNO₂ (NaNO₂ + HCl, 0–5 °C) กับ amine',vb:'0 0 640 280',chips:['1° aliphatic','1° aromatic','2° amine','3° aromatic'],
 draw(){let s='';
  const row=(i,a,b,c)=>G(EQ(30,90,a)+EQ(30,150,b)+T(320,220,c,{c:'b acc'}),{s:'='+i});
  s+=row(0,'CH₃CH₂NH₂ + HNO₂','→ [CH₃CH₂N₂⁺] → CH₃CH₂⁺ + N₂ ↑','ฟองก๊าซ N₂ · ได้ของผสม R–X, ROH, alkene');
  s+=row(1,'C₆H₅NH₂ + HNO₂ (0–5 °C)','→ C₆H₅N₂⁺ Cl⁻ (arenediazonium)','เสถียรที่ 0–10 °C · + phenol → azo (para)');
  s+=row(2,'(CH₃)₂NH + HNO₂','→ (CH₃)₂N–N=O','N-nitrosoamine · ของเหลวสีเหลืองไม่ละลายน้ำ');
  s+=row(3,'C₆H₅N(CH₃)₂ + HNO₂','→ p-ON–C₆H₄–N(CH₃)₂','–NO เข้าที่ตำแหน่ง para ของวง');
  return s},
 steps:[{c:'<b>1° aliphatic</b>: ได้ alkyldiazonium ที่<b>ไม่เสถียร</b>แม้เย็น สลายเป็น C⁺ + <b>ก๊าซ N₂</b>'},{c:'<b>1° aromatic</b>: ได้ <b>arenediazonium salt</b> ที่เสถียรที่ 0–10 °C · แทนที่ –N₂⁺ ด้วย Nu⁻ หรือ coupling กับ phenol/arylamine ได้ <b>azo compound</b>'},{c:'<b>2° amine</b> (aliphatic หรือ aromatic): ได้ <b>N-nitrosoamine</b> สีเหลือง'},{c:'<b>3° aromatic</b>: ⁺N=O เข้าที่วงตำแหน่ง <b>para</b> ได้ p-nitroso · (3° aliphatic → N-nitrosoamine + aldehyde/ketone)'}]});
[['mea','aniline','acetamide'],null].forEach((m,i)=>{if(AN.ch14[i]&&m)AN.ch14[i].m3d=m});
/* ===== Orgo kit 3 · extra step animations so every Final Explore topic has one (V.26 ธ.ค. 00:08) ===== */
function BOX(x,y,w,h,t1,t2,o={}){return G(`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="12" class="${o.c||'ob'}"/>`+(t2?T(x,y-11,t1,{c:'sm b'})+T(x,y+12,t2,{c:'lab',fs:13}):T(x,y,t1,{c:'sm b'})),o)}
function TUBE(cx,top,o={}){/* test tube 48 wide × 170 tall; o.liq colour, o.lv liquid top, o.lay2 {col,lv} top layer, o.ppt colour, o.mirror, o.cloud */
  const w=24,h=170,b=top+h-24;let s='';
  const liq=(lv,col,op)=>`<path d="M${cx-w+2} ${lv} V${b} A${w-2} ${w-2} 0 0 0 ${cx+w-2} ${b} V${lv} Z" style="fill:${col};opacity:${op||.85}"/>`;
  if(o.liq)s+=liq(o.lv||top+70,o.liq,o.op);
  if(o.lay2)s+=`<rect x="${cx-w+2}" y="${o.lay2.lv}" width="${2*w-4}" height="${(o.lv||top+70)-o.lay2.lv}" style="fill:${o.lay2.col};opacity:.85"/>`;
  if(o.cloud)s+=liq(o.lv||top+70,'#F4F1EA',.78)+`<path d="M${cx-w+2} ${(o.lv||top+70)+6} V${b} A${w-2} ${w-2} 0 0 0 ${cx+w-2} ${b} V${(o.lv||top+70)+6} Z" style="fill:url(#okfog)"/>`;
  if(o.ppt)s+=`<path d="M${cx-w+3} ${b-4} A${w-3} ${w-3} 0 0 0 ${cx+w-3} ${b-4} Q${cx} ${b-14} ${cx-w+3} ${b-4} Z" style="fill:${o.ppt}"/>`;
  if(o.mirror)s+=`<path d="M${cx-w+1} ${(o.lv||top+70)-4} V${b} A${w-1} ${w-1} 0 0 0 ${cx+w-1} ${b} V${(o.lv||top+70)-4}" style="fill:none;stroke:#9AA3AE;stroke-width:5;opacity:.95"/>`;
  s+=`<path d="M${cx-w} ${top} V${b} A${w} ${w} 0 0 0 ${cx+w} ${b} V${top}" class="bd" style="stroke-width:2.6"/><line x1="${cx-w-6}" y1="${top}" x2="${cx+w+6}" y2="${top}" class="bd"/>`;
  if(o.bub)for(let k=0;k<6;k++){const x=cx-14+(k*6)%28,dl=(k*.35).toFixed(2),y0=b+8-(k%3)*6;s+=`<circle cx="${x}" cy="${y0}" r="${2.4+(k%3)}" style="fill:#fff;stroke:#7d8a96;stroke-width:1.2"><animate attributeName="cy" values="${y0};${(o.lv||top+70)+4}" dur="1.6s" begin="${dl}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0" dur="1.6s" begin="${dl}s" repeatCount="indefinite"/></circle>`}
  return G(s,o)}
function BAR(x,base,hgt,lab,o={}){return G(`<rect x="${x-34}" y="${base-hgt}" width="68" height="${hgt}" rx="6" class="bar${o.top?' top':''}"/>`+T(x,base+20,lab,{c:'sm b'}),o)}
(function(){const fog=document.createElementNS('http://www.w3.org/2000/svg','svg');fog.setAttribute('width','0');fog.setAttribute('height','0');fog.style.position='absolute';
  fog.innerHTML='<defs><linearGradient id="okfog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E4DED3" stop-opacity=".2"/><stop offset="1" stop-color="#BDB3A3" stop-opacity=".9"/></linearGradient></defs>';
  const add=()=>document.body&&!document.getElementById('okfogsvg')&&(fog.id='okfogsvg',document.body.appendChild(fog));if(document.body)add();else document.addEventListener('DOMContentLoaded',add)})();

/* ---------- ch9 · Stereo ---------- */
AN.ch9.push({title:'แผนผัง isomer: ต่อกันต่างกันหรือเปล่า?',vb:'0 0 640 300',
 draw(){let s='';
  s+=BOX(320,36,250,46,'Isomer','สูตรโมเลกุลเดียวกัน');
  s+=L(260,59,150,104,{s:'1'})+L(380,59,470,104,{s:'2'});
  s+=BOX(150,128,230,48,'Constitutional','อะตอมต่อกันคนละลำดับ',{s:'1',h:'=1'})+T(150,180,'CH₃CH₂OH  vs  CH₃OCH₃',{c:'sm',s:'1'})+T(150,204,'skeleton · positional · functional',{c:'lab',fs:13,s:'1'});
  s+=BOX(470,128,250,48,'Stereoisomer','ต่อเหมือนกัน ต่างแค่ 3 มิติ',{s:'2',h:'=2'});
  s+=L(470,152,345,212,{s:'3'})+L(470,152,470,212,{s:'3'})+L(470,152,590,212,{s:'3'});
  s+=BOX(345,234,108,40,'cis–trans','',{s:'3'})+BOX(470,234,116,40,'enantiomer','',{s:'3',h:'=3'})+BOX(590,234,100,40,'diastereo','',{s:'3'});
  s+=G(`<rect x="34" y="228" width="232" height="50" rx="12" class="ob" style="stroke-dasharray:5 4"/>`+T(150,244,'Conformer: หมุนพันธะเดี่ยว',{c:'sm b'})+T(150,266,'เปลี่ยนกันเองได้ → ไม่ใช่ configurational',{c:'lab',fs:12.5}),{s:'4'});
  return s},
 steps:[
  {c:'<b>Isomer</b> = สารที่มี<b>สูตรโมเลกุลเดียวกัน</b> แต่เป็นคนละสาร · ถามต่อว่า "อะตอมต่อกันลำดับเดียวกันไหม?"'},
  {c:'ต่อ<b>คนละลำดับ</b> = <b>constitutional isomer</b> เช่น C₂H₆O เป็นได้ทั้ง ethanol และ dimethyl ether'},
  {c:'ต่อ<b>ลำดับเดียวกัน</b> แต่จัดเรียงใน 3 มิติต่างกัน = <b>stereoisomer</b>'},
  {c:'stereoisomer แบ่งเป็น <b>cis–trans</b> (บท alkene/วง) · <b>enantiomer</b> (ภาพในกระจก) · <b>diastereomer</b> (ไม่ใช่ภาพในกระจก)'},
  {c:'<b>Conformer</b> แค่หมุนรอบพันธะเดี่ยวก็เปลี่ยนกันได้ แยกออกจากกันไม่ได้ · ส่วน configurational isomer ต้อง<b>สลายพันธะ</b>ถึงจะเปลี่ยนกัน'}]});
AN.ch9.push({title:'Perspective → Fischer projection: lactic acid',vb:'0 0 640 300',
 draw(){let s='';const cx=170,cy=150;
  s+=HW(cx,cy,cx,cy-74)+HW(cx,cy,cx,cy+74)+WG(cx,cy,cx-80,cy)+WG(cx,cy,cx+80,cy);
  s+=T(cx,cy-94,'COOH',{c:'b',h:'=3'})+T(cx,cy+94,'CH₃',{c:'b',h:'=3'})+T(cx-104,cy,'H',{c:'b',h:'=2'})+T(cx+106,cy,'OH',{c:'b',h:'=2'})+T(cx+16,cy-16,'C*',{c:'sm b acc'});
  s+=T(cx,284,'perspective',{c:'lab'});
  s+=RX(300,150,360,150,{s:'1'});
  const fx=490;
  s+=G(L(fx-74,cy,fx+74,cy,{h:'=2'})+L(fx,cy-74,fx,cy+74,{h:'=3'})+T(fx,cy-94,'COOH',{c:'b',h:'=3'})+T(fx,cy+94,'CH₃',{c:'b',h:'=3'})+T(fx-96,cy,'H',{c:'b',h:'=2'})+T(fx+98,cy,'OH',{c:'b',h:'=2'})+T(fx,284,'Fischer',{c:'lab'}),{s:'1'});
  s+=T(fx+34,cy+26,'C*',{c:'sm b acc',s:'=1'});
  s+=T(fx,36,'เส้นนอน = ยื่นหาเรา',{c:'sm b acc',s:'=2'})+T(fx,36,'เส้นตั้ง = ชี้ไปหลัง',{c:'sm b acc',s:'=3'});
  s+=T(fx,36,'1 OH → 2 COOH → 3 CH₃',{c:'sm b',s:'4'})+A(fx+74,cy-18,fx+70,cy-70,fx+22,cy-76,{s:'4'})+A(fx-22,cy-76,fx-80,cy-6,fx-22,cy+76,{s:'4'});
  s+=T(330,268,'ทวนเข็ม แต่ H อยู่เส้นนอน → กลับ = (R)',{c:'sm b red',s:'5'});
  return s},
 steps:[
  {c:'C* ของ lactic acid วาดแบบ <b>perspective</b>: wedge ทึบ (H, OH) ยื่นหาเรา · wedge ขีด (COOH, CH₃) ชี้ไปด้านหลัง'},
  {c:'กดให้แบนเป็น <b>Fischer projection</b>: เขียนเป็นกากบาท · <b>จุดตัด = C*</b> (ไม่ต้องเขียน C)'},
  {c:'<b>เส้นนอน</b> = หมู่ที่<b>ยื่นเข้าหาผู้ดู</b> (เหมือนกางแขนกอดเรา)'},
  {c:'<b>เส้นตั้ง</b> = หมู่ที่<b>ชี้ไปด้านหลัง</b> · วางโซ่หลักแนวตั้ง ให้ <b>C-1 อยู่บน</b>'},
  {c:'อ่าน R/S: priority OH (1) > COOH (2) > CH₃ (3) > H (4) · ลาก 1 → 2 → 3 ได้<b>ทวนเข็ม</b>'},
  {c:'แต่ H (ลำดับ 4) อยู่<b>เส้นนอน</b> = ชี้เข้าหาเรา → ต้อง<b>กลับคำตอบ</b> · ทวนเข็มจึงกลายเป็น <b>R</b>'}]});
AN.ch9.push({title:'Polarimeter: enantiomer หมุนแสงคนละทิศ',vb:'0 0 640 300',chips:['achiral','(+) dextro','(−) levo','racemic (±)'],
 draw(){let s='';const y=130;
  s+=`<circle cx="52" cy="${y}" r="20" style="fill:#F6D36B;stroke:var(--ink);stroke-width:1.6"/>`+T(52,y+40,'แสง',{c:'lab'});
  [0,45,90,135].forEach(d=>{const[a,b]=pt(122,y,24,d),[c,e]=pt(122,y,24,d+180);s+=L(a,b,c,e,{c:'mute'})});
  s+=`<rect x="160" y="${y-44}" width="14" height="88" rx="4" class="ob"/>`+T(167,y+62,'polarizer',{c:'lab',fs:13});
  s+=L(210,y-26,210,y+26,{c:'hl'});
  s+=`<rect x="250" y="${y-30}" width="170" height="60" rx="14" class="ob" style="fill:var(--hl)"/>`+T(335,y,'สารในหลอด',{c:'sm b'})+T(335,y+52,'l (dm) · c (g/mL)',{c:'lab',fs:13});
  s+=`<circle cx="520" cy="${y}" r="46" class="ob"/>`+L(520,y-52,520,y+52,{c:'mute dash'});
  s+=`<g data-k="pl" class="mv" style="transform-box:view-box;transform-origin:520px ${y}px">${L(520,y-44,520,y+44,{c:'hl'})}</g>`;
  s+=T(520,y+70,'มองตามลำแสง',{c:'lab',fs:13});
  s+=T(320,236,'α = 0° · optically inactive',{c:'b',s:'=0'})+T(320,236,'หมุนตามเข็ม: α = +  (d)',{c:'b okc',s:'=1'})+T(320,236,'หมุนทวนเข็ม: α = −  (l)',{c:'b red',s:'=2'})+T(320,236,'(+) กับ (−) 1 : 1 หักล้างกัน → α = 0°',{c:'b',s:'=3'});
  s+=T(320,274,'[α] = α / (l × c)',{c:'sm b acc'});
  return s},
 steps:[
  {c:'แสงผ่าน <b>polarizer</b> เหลือระนาบเดียว · ถ้าสารใน tube เป็น <b>achiral</b> ระนาบไม่หมุน → <b>optically inactive</b>',set:{pl:'rotate(0deg)'}},
  {c:'enantiomer ตัวหนึ่งหมุนระนาบ<b>ตามเข็ม</b> = <b>dextrorotatory (+)</b> หรือ d · ค่าที่ได้คือ observed rotation α',set:{pl:'rotate(38deg)'}},
  {c:'อีกตัวหมุน<b>เท่ากันแต่ทวนเข็ม</b> = <b>levorotatory (−)</b> หรือ l · <b>(+)/(−) ไม่เกี่ยวกับ R/S</b> ต้องวัดเอง',set:{pl:'rotate(-38deg)'}},
  {c:'<b>racemic mixture (±)</b> = (+) กับ (−) อย่างละครึ่ง หักล้างกันหมด → inactive · <b>[α] = α / (l × c)</b> ใช้เทียบสารต่างหลอดกัน',set:{pl:'rotate(0deg)'}}]});

/* ---------- ch10 · Alkyl halides ---------- */
AN.ch10.push({title:'R–X ในน้ำ: ไม่ละลาย และจม',vb:'0 0 640 300',
 draw(){let s='';
  s+=G(T(90,70,'C',{c:'big'})+L(106,70,170,70)+T(190,70,'Br',{c:'big'})+T(90,40,'δ⁺',{c:'b red'})+T(190,40,'δ⁻',{c:'b red'})+A(100,100,140,118,182,100)+T(140,136,'C–X มีขั้ว',{c:'sm b'}),{s:'0'});
  const W=(x,y)=>T(x,y,'H₂O',{c:'sm'});
  s+=G(W(70,200)+W(150,182)+W(110,252)+W(190,240)+L(92,196,128,186,{c:'dash mute'})+L(126,246,140,196,{c:'dash mute'})+L(170,190,180,226,{c:'dash mute'})+T(130,282,'น้ำจับกันด้วย H-bond',{c:'lab',fs:13}),{s:'1'});
  s+=T(330,150,'R–X แทรก H-bond ของน้ำไม่ได้',{c:'sm b',s:'2'})+T(330,176,'→ แยกเป็น 2 ชั้น',{c:'sm b acc',s:'2'});
  s+=TUBE(500,60,{liq:'#F3D9A8',lv:178,lay2:{col:'#CFE3F2',lv:110},s:'2'});
  s+=T(560,138,'น้ำ',{c:'sm b start',s:'2'})+T(560,206,'CH₂Cl₂',{c:'sm b start',s:'3'})+T(560,228,'X ≥ 2 → จม',{c:'lab start',fs:13,s:'3'});
  return s},
 steps:[
  {c:'พันธะ C–X <b>มีขั้ว</b> (C δ⁺ · X δ⁻) · แรงระหว่างโมเลกุล = Van der Waals + dipole–dipole'},
  {c:'โมเลกุลน้ำยึดกันแน่นด้วย <b>H-bond</b>'},
  {c:'R–X <b>สร้าง H-bond กับน้ำไม่ได้</b> → <b>ไม่ละลายน้ำ</b> แยกเป็น 2 ชั้น · แต่ละลายใน organic solvent ขั้วต่ำ'},
  {c:'R–X หนาแน่นกว่า alkane MW ใกล้กัน · ถ้ามี <b>X ≥ 2 อะตอม</b> เช่น CH₂Cl₂ จะ<b>หนาแน่นกว่าน้ำ → อยู่ชั้นล่าง</b>'}]});
AN.ch10.push({title:'R–X เตรียมจากอะไร และเปลี่ยนเป็นอะไรได้',vb:'0 0 640 280',chips:['ROH + HX','Grignard','Reduction','ต่อบท 11'],
 draw(){let s='';
  const row=(i,a,rg,b,note)=>G(T(120,120,a,{c:'big'})+RX(230,120,400,120)+T(315,96,rg,{c:'sm b acc'})+T(510,120,b,{c:'big okc'})+T(320,200,note,{c:'sm b'}),{s:'='+i});
  s+=row(0,'(CH₃)₃C–OH','HBr','(CH₃)₃C–Br','alcohol + HCl / HBr / HI · 3° เร็วที่สุด');
  s+=row(1,'CH₃CH₂–Br','Mg · ether','CH₃CH₂–MgBr','Grignard reagent · ต้องแห้ง ห้ามมีน้ำ');
  s+=row(2,'CH₃CH₂–Br','Zn · HCl','CH₃CH₃','reduction: X ถูกแทนด้วย H');
  s+=row(3,'R–MgBr','C=O','alcohol','Grignard เติมที่ C=O ได้ alcohol (ดูบท 11)');
  return s},
 steps:[{c:'<b>เตรียม R–X</b> จาก alcohol + HX · 3° alcohol เร็วที่สุด (ผ่าน C⁺) · 1° และ 2° ต้องให้ความร้อนมากกว่า'},
  {c:'<b>Grignard</b>: R–X + Mg ใน <b>ether</b> → R–MgX · C ที่ต่อ Mg มีประจุลบบางส่วน จึงเป็น Nu แรง'},
  {c:'<b>Reduction</b>: R–X + Zn, HCl → R–H (ได้ alkane)'},
  {c:'R–MgX เติมเข้า C=O ของ aldehyde/ketone แล้วได้ <b>alcohol</b> ที่โซ่ยาวขึ้น · รายละเอียดอยู่ในบท 11'}]});

/* ---------- ch11 · Alcohols ---------- */
AN.ch11.push({title:'นับ C ที่ติดกับ C–OH: 1° · 2° · 3°',vb:'0 0 640 280',chips:['ethanol','2-propanol','t-butanol','phenol','ether'],
 draw(){let s='';const Cs=(x,y,n)=>`<circle cx="${x}" cy="${y}" r="20" style="fill:var(--hl);stroke:var(--acc);stroke-width:2"/>`+T(x,y,'C',{c:'b'})+T(x+26,y-24,n,{c:'sm b acc'});
  s+=G(T(200,130,'CH₃',{c:'big'})+L(226,130,286,130)+Cs(310,130,'')+L(332,130,392,130)+T(414,130,'OH',{c:'big red'})+T(310,96,'H₂',{c:'sm'})+T(320,220,'C–OH ติด C 1 ตัว → 1° alcohol',{c:'b acc'}),{s:'=0'});
  s+=G(T(200,130,'CH₃',{c:'big'})+L(226,130,286,130)+Cs(310,130,'')+L(334,130,394,130)+T(420,130,'CH₃',{c:'big'})+L(310,152,310,198)+T(310,214,'OH',{c:'big red'})+T(320,256,'ติด C 2 ตัว → 2° alcohol',{c:'b acc'}),{s:'=1'});
  s+=G(`<circle cx="320" cy="130" r="20" style="fill:var(--hl);stroke:var(--acc);stroke-width:2"/>`+TBU(320,130)+L(336,130,396,130)+T(420,130,'OH',{c:'big red'})+T(320,256,'ติด C 3 ตัว → 3° alcohol',{c:'b acc'}),{s:'=2'});
  const hex=(cx,cy,r0)=>{let d='';for(let k=0;k<6;k++){const[x,y]=pt(cx,cy,r0,90+60*k);d+=(k?'L':'M')+x+' '+y}return P(d+'Z')+`<circle cx="${cx}" cy="${cy}" r="${r0*.55}" class="bd"/>`};
  s+=G(hex(280,140,52)+L(325,114,380,90)+T(404,84,'OH',{c:'big red'})+T(320,250,'OH บน C sp² ของวง = phenol (ไม่ใช่ alcohol)',{c:'b acc'}),{s:'=3'});
  s+=G(T(230,130,'CH₃',{c:'big'})+L(256,130,300,130)+T(320,130,'O',{c:'big red'})+L(340,130,384,130)+T(410,130,'CH₃',{c:'big'})+T(320,220,'ไม่มี O–H · R–O–R′ = ether',{c:'b acc'}),{s:'=4'});
  return s},
 steps:[{c:'<b>1°</b>: C ที่ถือ –OH ต่อกับ C อื่น <b>1 ตัว</b> · ethanol CH₃CH₂OH'},
  {c:'<b>2°</b>: C ที่ถือ –OH ต่อกับ C อื่น <b>2 ตัว</b> · 2-propanol (isopropyl alcohol)'},
  {c:'<b>3°</b>: ต่อกับ C อื่น <b>3 ตัว</b> · t-butanol (CH₃)₃COH · ไม่มี H บน C–OH เลย (สำคัญตอน oxidation)'},
  {c:'<b>Phenol</b>: –OH ติดวง aromatic (C sp²) · เป็นกรดแรงกว่า alcohol'},
  {c:'<b>Ether</b>: O อยู่ระหว่าง C 2 ตัว ไม่มี O–H · ชื่อ common: dimethyl ether · IUPAC: methoxymethane'}]});
AN.ch11.push({title:'H-bond: ทำไม alcohol เดือดสูงกว่า ether',vb:'0 0 640 300',
 draw(){let s='';
  const et=(x,y)=>T(x-34,y,'Et',{c:'sm b'})+L(x-20,y,x-6,y)+T(x+6,y,'O',{c:'b red'})+L(x+16,y+6,x+28,y+16)+T(x+36,y+24,'H',{c:'b'});
  s+=G(et(90,70)+et(150,140)+et(90,210),{s:'0'});
  s+=G(L(126,94,148,128,{c:'dash hl'})+L(186,164,104,200,{c:'dash hl'}),{s:'1'})+T(170,262,'O–H ··· O  H-bond',{c:'sm b acc',s:'1'});
  const ee=(x,y)=>T(x-30,y,'CH₃',{c:'sm'})+L(x-14,y,x-4,y)+T(x+6,y,'O',{c:'b red'})+L(x+16,y,x+26,y)+T(x+42,y,'CH₃',{c:'sm'});
  s+=G(ee(330,70)+ee(330,140)+ee(330,210)+T(334,262,'ไม่มี H บน O',{c:'sm b',s:'2'}),{s:'2'});
  s+=G(T(312,104,'H₂O',{c:'sm b okc'})+L(320,96,336,82,{c:'dash hl'}),{s:'3'});
  s+=G(BAR(470,250,150,'alcohol',{top:1})+BAR(540,250,90,'ether')+BAR(610,250,55,'alkane')+T(540,56,'bp (MW เท่ากัน)',{c:'sm b'}),{s:'4'});
  return s},
 steps:[{c:'ethanol มี <b>O–H</b> · O ดึง e⁻ แรง H จึงเป็น δ⁺'},
  {c:'H ของโมเลกุลหนึ่งดึงดูด O ของอีกโมเลกุล = <b>H-bond</b> · ต้องใช้พลังงานมากกว่าจะแยกเป็นไอ → <b>bp สูง</b> และละลายน้ำได้ดี'},
  {c:'dimethyl ether สูตรเดียวกัน (C₂H₆O) แต่<b>ไม่มี H บน O</b> → H-bond กันเองไม่ได้'},
  {c:'แต่ O ของ ether <b>รับ H-bond จากน้ำได้</b> → ether ตัวเล็กละลายน้ำได้พอควร'},
  {c:'สรุป bp ที่ MW ใกล้กัน: <b>alcohol > ether > alkane</b> · alcohol ยังสูงกว่า alkene และ R–X ด้วย'}]});
AN.ch11.push({title:'Lucas test (HCl + ZnCl₂): ขุ่นเร็วแค่ไหน',vb:'0 0 640 300',chips:['3° alcohol','2° alcohol','1° alcohol'],
 draw(){let s='';
  const X=[150,320,490],lab=['3°','2°','1°'],res=['ขุ่นทันที','5–10 นาที','> 15 นาที'];
  X.forEach((x,i)=>{s+=TUBE(x,50,{liq:'#EEF3F6',lv:120});s+=T(x,30,lab[i]+' alcohol',{c:'sm b',h:'='+i})});
  s+=TUBE(150,50,{cloud:1,lv:120,s:'0'})+TUBE(320,50,{cloud:1,lv:120,s:'1'});
  X.forEach((x,i)=>s+=T(x,262,res[i],{c:'sm b '+(i<2?'okc':'bad'),s:''+i}));
  s+=T(490,150,'ยังใส',{c:'sm b',s:'2'});
  return s},
 steps:[{c:'เติม Lucas reagent (HCl + ZnCl₂) · <b>3° alcohol</b> เกิด SN1 ผ่าน C⁺ ที่เสถียร → R–Cl ไม่ละลาย → <b>ขุ่นทันที</b>'},
  {c:'<b>2° alcohol</b> ขุ่นภายใน <b>5–10 นาที</b> (C⁺ เสถียรน้อยกว่า)'},
  {c:'<b>1° alcohol</b> ไม่ขุ่นที่อุณหภูมิห้อง (> 15 นาที หรือต้องให้ความร้อน) · ใช้แยกชนิด alcohol ได้'}]});
AN.ch11.push({title:'Ether เฉื่อย จึงเป็น solvent ที่ดี',vb:'0 0 640 300',
 draw(){let s='';
  s+=G(T(150,60,'CH₃CH₂–O–CH₂CH₃',{c:'big'})+T(150,92,'diethyl ether · ไม่มี O–H',{c:'lab'}),{s:'0'});
  s+=G(T(150,150,'+ Na',{c:'b'})+T(150,178,'✗ ไม่มีฟอง H₂',{c:'sm b bad'})+T(460,150,'ethanol + Na',{c:'b'})+T(460,178,'✓ ได้ H₂ + C₂H₅O⁻Na⁺',{c:'sm b okc'}),{s:'1'});
  s+=G(T(150,230,'+ KMnO₄ / LiAlH₄',{c:'b'})+T(150,258,'✗ ไม่ถูก oxidize / reduce',{c:'sm b bad'}),{s:'2'});
  const thf=(cx,cy)=>{let d='';for(let k=0;k<5;k++){const[x,y]=pt(cx,cy,34,90+72*k);d+=(k?'L':'M')+x+' '+y}const[ox,oy]=pt(cx,cy,34,90);return P(d+'Z')+`<circle cx="${ox}" cy="${oy}" r="12" style="fill:var(--panel)"/>`+T(ox,oy,'O',{c:'b red'})};
  s+=G(thf(460,240)+T(540,240,'THF',{c:'b acc start'}),{s:'3'});
  return s},
 steps:[{c:'ether: O อยู่ระหว่าง C 2 ตัว <b>ไม่มี H บน O</b>'},
  {c:'ไม่มี H ที่เป็นกรด → <b>ไม่ทำปฏิกิริยากับ Na</b> (alcohol ทำปฏิกิริยาได้ H₂)'},
  {c:'ไม่ทำปฏิกิริยากับ <b>oxidizing / reducing agent</b> และกรดเบสที่ไม่ร้อน'},
  {c:'เพราะเฉื่อยและละลายสารอินทรีย์ได้ดี จึงใช้เป็น <b>solvent</b>: diethyl ether · <b>THF</b> (tetrahydrofuran) · เป็น solvent ของ Grignard ด้วย'}]});

/* ---------- ch12 · Aldehydes & Ketones ---------- */
AN.ch12.push({title:'C=O มีขั้ว: ใครโจมตีตรงไหน',vb:'0 0 640 300',
 draw(){let s='';const cx=300,cy=150;
  s+=L(cx-60,cy-40,cx,cy)+L(cx-60,cy+40,cx,cy)+T(cx-82,cy-50,'R',{c:'b'})+T(cx-82,cy+50,'R′',{c:'b'})+B2(cx+4,cy,cx+76,cy)+T(cx,cy,'C',{c:'big'})+T(cx+96,cy,'O',{c:'big red'});
  s+=T(cx-2,cy-34,'δ⁺',{c:'b red',s:'1'})+T(cx+96,cy-34,'δ⁻',{c:'b red',s:'1'});
  s+=T(110,190,'Nu⁻',{c:'big acc',s:'2'})+A(132,180,200,200,276,166,{s:'2'})+T(160,240,'C = Lewis acid',{c:'sm b',s:'2'});
  s+=T(500,70,'H⁺ / E⁺',{c:'big acc',s:'3'})+A(478,84,440,110,412,138,{s:'3'})+T(500,230,'O = Lewis base',{c:'sm b',s:'3'});
  s+=G(`<rect x="0" y="0" width="640" height="300" style="fill:var(--panel)"/>`+BAR(180,240,160,'alcohol',{top:1})+BAR(320,240,105,'C=O')+BAR(460,240,60,'alkane')+T(320,42,'bp (MW ใกล้กัน): dipole แต่ไม่มี H-bond กันเอง',{c:'sm b'}),{s:'4'});
  return s},
 steps:[{c:'carbonyl C เป็น sp² · มุม 120° · พันธะ <b>C=O</b>'},
  {c:'O ดึง e⁻ แรงกว่า → <b>C δ⁺ · O δ⁻</b> (มีขั้ว)'},
  {c:'<b>Nu⁻</b> วิ่งเข้าหา <b>C</b> ที่ขาด e⁻ → C ทำหน้าที่เป็น Lewis acid'},
  {c:'<b>H⁺ หรือ E⁺</b> จับที่ <b>O</b> ที่มี lone pair → O ทำหน้าที่เป็น Lewis base'},
  {c:'bp: <b>alcohol > aldehyde/ketone > alkane</b> · C=O มี dipole แต่ไม่มี O–H จึง H-bond กันเองไม่ได้ · O รับ H-bond จากน้ำได้ ตัวเล็กจึงละลายน้ำ'}]});
AN.ch12.push({title:'CH₃CHO + reagent: ได้อะไร',vb:'0 0 640 280',chips:['HCN','NaBH₄','CH₃MgBr','NaHSO₃'],
 draw(){let s='';
  s+=T(100,110,'CH₃CHO',{c:'big'})+T(100,140,'acetaldehyde',{c:'lab'});
  const row=(i,rg,p,nm,note)=>G(RX(180,110,330,110)+T(255,86,rg,{c:'sm b acc'})+T(470,110,p,{c:'big okc'})+T(470,142,nm,{c:'sm b'})+T(320,214,note,{c:'sm'}),{s:'='+i});
  s+=row(0,'HCN','CH₃CH(OH)CN','cyanohydrin','CN⁻ เข้าที่ C · O รับ H⁺ → มีทั้ง –OH และ –CN บน C เดียวกัน');
  s+=row(1,'NaBH₄ / LiAlH₄','CH₃CH₂OH','1° alcohol','H⁻ เข้าที่ C · aldehyde → 1° · ketone → 2° alcohol');
  s+=row(2,'1) CH₃MgBr  2) H₃O⁺','CH₃CH(OH)CH₃','2° alcohol','HCHO → 1° · aldehyde อื่น → 2° · ketone → 3° alcohol');
  s+=row(3,'NaHSO₃','CH₃CH(OH)SO₃⁻Na⁺','bisulfite adduct','ละลายน้ำ → ใช้แยก aldehyde/ketone · เติม Na₂CO₃ + ร้อน ได้คืน');
  return s},
 steps:[{c:'<b>+ HCN</b> → <b>cyanohydrin</b> · Nu = CN⁻'},
  {c:'<b>Hydride</b> (NaBH₄, LiAlH₄) หรือ H₂/Ni → aldehyde ได้ <b>1° alcohol</b> · ketone ได้ <b>2° alcohol</b>'},
  {c:'<b>Grignard</b> R–MgX ตามด้วย H₃O⁺ → alcohol ที่<b>โซ่ยาวขึ้น</b> · HCHO → 1° · aldehyde → 2° · ketone → 3°'},
  {c:'<b>+ NaHSO₃</b> → bisulfite adduct ที่<b>ละลายน้ำ</b> จึงแยกออกจากสารอื่นได้ แล้วค่อยเติมเบส + ความร้อนเอาคืน'}]});
AN.ch12.push({title:'C=O + amine: imine หรือ enamine',vb:'0 0 640 300',
 draw(){let s='';
  s+=G(T(110,80,'(CH₃)₂C=O',{c:'big'})+T(250,80,'+  H₂N–R',{c:'big acc'}),{s:'0-1'});
  s+=A(230,100,190,130,150,100,{s:'=1'})+T(320,150,'N (lone pair) เข้าที่ C',{c:'sm b',s:'=1'});
  s+=G(T(140,80,'(CH₃)₂C(OH)–NHR',{c:'big'})+T(140,112,'carbinolamine',{c:'lab'}),{s:'2'});
  s+=G(RX(280,80,380,80)+T(330,58,'– H₂O',{c:'sm b red'})+T(500,80,'(CH₃)₂C=N–R',{c:'big okc'})+T(500,112,'imine (1° amine)',{c:'sm b'}),{s:'3'});
  s+=G(T(140,200,'+ R₂NH (2°)',{c:'b acc'})+RX(250,200,350,200)+T(300,178,'– H₂O',{c:'sm b red'})+T(490,200,'CH₂=C(CH₃)–NR₂',{c:'big okc'})+T(490,232,'enamine: N ไม่มี H → เสีย H จาก α-C',{c:'sm b'}),{s:'4'});
  s+=T(320,276,'NH₂OH → oxime · NH₂NH₂ → hydrazone · 2,4-DNP → 2,4-dinitrophenylhydrazone',{c:'lab',fs:13,s:'5'});
  return s},
 steps:[{c:'ketone + <b>1° amine</b> (H₂N–R) · N มี lone pair เป็น Nu'},
  {c:'N เข้าที่ <b>C ของ C=O</b> (nucleophilic addition)'},
  {c:'ได้ <b>carbinolamine</b> ที่มีทั้ง –OH และ –NHR บน C เดียวกัน'},
  {c:'เสียน้ำ (–H₂O) → <b>imine</b> (C=N–R) · N ยังมี H ให้เสียได้'},
  {c:'ถ้าเป็น <b>2° amine</b> (R₂NH): หลังเติมแล้ว N ไม่มี H เหลือ → เสีย H จาก <b>α-C</b> แทน → <b>enamine</b> (C=C–NR₂)'},
  {c:'อนุพันธ์ของ NH₃ ทำแบบเดียวกัน: <b>NH₂OH → oxime</b> · NH₂NH₂ → hydrazone · 2,4-DNP → 2,4-dinitrophenylhydrazone · semicarbazide → semicarbazone'}]});

/* ---------- ch13 · Carboxylic acids & derivatives ---------- */
AN.ch13.push({title:'อ่านชื่อ ester และ amide',vb:'0 0 640 300',
 draw(){let s='';
  s+=G(T(150,100,'CH₃–C',{c:'big'})+B2(180,82,180,40)+T(180,28,'O',{c:'big red'})+T(226,100,'–O–',{c:'big red'}),{h:'=1',s:'0'});
  s+=G(T(310,100,'CH₂CH₃',{c:'big'}),{h:'=2',s:'0'});
  s+=T(165,150,'มาจาก acetic acid → acetate',{c:'sm b acc',s:'1'})+T(330,150,'หมู่บน O = ethyl',{c:'sm b acc',s:'2'});
  s+=T(500,100,'ethyl acetate',{c:'big okc',s:'3'})+T(500,130,'(หมู่บน O ก่อน + -ate)',{c:'lab',s:'3'});
  s+=G(T(150,224,'CH₃–C(=O)–N(CH₂CH₃)₂',{c:'big'})+RX(330,224,380,224)+T(500,224,'N,N-diethylacetamide',{c:'b okc'})+T(320,270,'-ic acid → -amide · หมู่บน N ใส่ N- · amide วง = lactam · ester วง = lactone',{c:'lab',fs:13}),{s:'4'});
  return s},
 steps:[{c:'ester = RCO–O–R′ แบ่งเป็น 2 ส่วนที่ O'},
  {c:'ส่วน acyl มาจากกรด: acetic acid → เปลี่ยน -ic acid เป็น <b>-ate</b> = acetate'},
  {c:'ส่วนที่ต่อกับ O คือหมู่ alkyl R′ = <b>ethyl</b>'},
  {c:'อ่าน<b>หมู่บน O ก่อน</b> แล้วตามด้วยชื่อกรด: <b>ethyl acetate</b> (ไม่ใช่ acetyl ethane)'},
  {c:'amide: -ic acid → <b>-amide</b> · หมู่บน N เขียน <b>N-</b> นำหน้า เช่น N,N-diethylacetamide'}]});
AN.ch13.push({title:'NaHCO₃ บอกความเป็นกรด',vb:'0 0 640 300',chips:['CH₃COOH','phenol','ethanol','Cl ช่วยดึง e⁻'],
 draw(){let s='';
  s+=TUBE(130,50,{liq:'#EAF1F5',lv:110,bub:1,s:'=0'})+TUBE(130,50,{liq:'#EAF1F5',lv:110,s:'1-2'});
  s+=T(130,30,'+ NaHCO₃',{c:'sm b',s:'0-2'});
  s+=G(T(400,90,'CH₃COOH + NaHCO₃',{c:'b'})+T(400,124,'→ CH₃COO⁻Na⁺ + CO₂ ↑ + H₂O',{c:'sm b okc'})+T(400,170,'ฟองก๊าซ CO₂ ✓',{c:'big okc'}),{s:'=0'});
  s+=G(T(400,90,'phenol + NaHCO₃',{c:'b'})+T(400,170,'ไม่มีฟอง ✗',{c:'big bad'})+T(400,206,'phenol กรดไม่พอ (ข้อมูลเสริม)',{c:'lab'}),{s:'=1'});
  s+=G(T(400,90,'ethanol + NaHCO₃',{c:'b'})+T(400,170,'ไม่มีฟอง ✗',{c:'big bad'})+T(400,206,'alcohol เป็นกรดอ่อนมาก',{c:'lab'}),{s:'=2'});
  s+=G(T(200,110,'CH₃–COO⁻',{c:'big'})+T(200,150,'กรดอ่อนกว่า',{c:'sm b'})+T(450,110,'Cl–CH₂–COO⁻',{c:'big'})+A(452,80,420,56,394,84)+T(450,150,'Cl ดึง e⁻ → ไอออนเสถียร → กรดแรงกว่า',{c:'sm b okc'})+T(320,230,'หมู่ดึง e⁻ ยิ่งใกล้ C=O ยิ่งเพิ่มความเป็นกรด (Ka มากขึ้น)',{c:'sm'}),{s:'=3'});
  return s},
 steps:[{c:'<b>carboxylic acid</b> + NaHCO₃ → เกลือ + <b>CO₂ (ฟอง)</b> + น้ำ · ใช้ทดสอบหมู่ –COOH'},
  {c:'<b>phenol</b> เป็นกรดแรงกว่า alcohol แต่<b>อ่อนเกินกว่า</b>จะไล่ CO₂ จาก NaHCO₃ (ข้อมูลเสริม)'},
  {c:'<b>alcohol</b> ไม่ให้ฟอง'},
  {c:'<b>Substituent effect</b>: Cl (ดึง e⁻) ใกล้ C=O ช่วยกระจายประจุลบของ carboxylate → <b>กรดแรงขึ้น</b>'}]});
AN.ch13.push({title:'บันไดความว่องไว: ลงได้ ขึ้นไม่ได้',vb:'0 0 640 300',
 draw(){let s='';const st=[['acyl chloride','RCOCl',60],['anhydride','(RCO)₂O',120],['ester ≈ acid','RCOOR′',180],['amide','RCONH₂',240]];
  st.forEach(([n,f,y],i)=>{const x=110+i*120;s+=G(`<rect x="${x-70}" y="${y-24}" width="140" height="48" rx="10" class="ob"/>`+T(x,y-9,n,{c:'sm b'})+T(x,y+12,f,{c:'lab',fs:13}),{h:'='+i})});
  s+=T(110,102,'ว่องไวสุด',{c:'sm b red'})+T(590,240,'เสถียรสุด',{c:'sm b okc'});
  s+=A(182,58,262,56,282,92,{s:'1'})+A(182,50,392,34,404,152,{s:'1'})+A(182,42,540,26,526,212,{s:'1'});
  s+=A(302,116,376,112,388,152,{s:'2'})+A(302,124,488,116,504,212,{s:'2'});
  s+=T(420,284,'+ H₂O → acid · + ROH → ester · + NH₃ → amide',{c:'sm b',s:'3'});
  return s},
 steps:[{c:'ลำดับความว่องไว: <b>acyl halide > anhydride > ester ≈ acid > amide</b> · leaving group ดีสุดคือ Cl⁻'},
  {c:'<b>acyl chloride</b> แปลงลงเป็นได้ทุกตัว: + carboxylate → anhydride · + ROH → ester · + NH₃ → amide'},
  {c:'<b>anhydride</b> + alcohol → ester · + amine → amide'},
  {c:'ชื่อปฏิกิริยา: <b>hydrolysis</b> (+ น้ำ → กรด) · <b>alcoholysis</b> (→ ester) · <b>aminolysis</b> (→ amide) · amide อยู่ล่างสุด ไม่ทำปฏิกิริยากับน้ำหรือ alcohol'}]});

/* ---------- ch14 · Amines ---------- */
AN.ch14.push({title:'นับหมู่บน N: 1° · 2° · 3° · 4°',vb:'0 0 640 280',chips:['1°','2°','3°','4°','กับดัก'],
 draw(){let s='';const n=(i,txt,note)=>G(T(320,110,txt,{c:'big'})+T(320,200,note,{c:'b acc'}),{s:'='+i});
  s+=n(0,'CH₃–NH₂','N ต่อ C 1 หมู่ → 1° amine (methylamine)');
  s+=n(1,'CH₃–NH–CH₃','N ต่อ C 2 หมู่ → 2° (dimethylamine)');
  s+=n(2,'(CH₃)₃N','N ต่อ C 3 หมู่ → 3° (trimethylamine)');
  s+=n(3,'(CH₃)₄N⁺ Cl⁻','N 4 หมู่ ไม่มี H → quaternary ammonium salt');
  s+=G(T(320,110,'(CH₃)₃C–NH₂',{c:'big'})+T(320,170,'C เป็น 3° แต่ N ต่อ C แค่ 1 หมู่',{c:'sm b'})+T(320,206,'→ 1° amine (ต่างจาก alcohol!)',{c:'b red'}),{s:'=4'});
  return s},
 steps:[{c:'<b>1°</b> RNH₂ · นับจำนวนหมู่ C ที่ต่อกับ <b>N</b>'},{c:'<b>2°</b> R₂NH'},{c:'<b>3°</b> R₃N · ไม่มี H บน N'},{c:'<b>4°</b> = N มี 4 พันธะและประจุ + ไม่มี H → quaternary ammonium salt · ชื่อ: tetramethylammonium chloride'},
  {c:'กับดัก: t-butylamine มี C ที่เป็น 3° แต่<b>นับที่ N</b> → เป็น <b>1° amine</b> · alcohol นับที่ C ที่ถือ OH'}]});
AN.ch14.push({title:'H บน N = H-bond ที่ให้ได้',vb:'0 0 640 300',chips:['1° · 2 H','2° · 1 H','3° · 0 H','เทียบ bp'],
 draw(){let s='';
  const am=(i,hs,lab)=>{let g=T(200,130,'N',{c:'big red'})+L(184,140,140,170)+T(124,184,'R',{c:'b'});
    const pos=[[260,100],[260,170]];pos.forEach(([x,y],k)=>{if(k<hs){g+=L(216,130,x-12,y)+T(x,y,'H',{c:'b'})+L(x+12,y,x+60,y,{c:'dash hl'})+T(x+82,y,'O',{c:'sm b'})}else{g+=L(216,130,x-14,y)+T(x,y,'R',{c:'b'})}});
    g+=T(330,250,lab,{c:'b acc'});return G(g,{s:'='+i})};
  s+=am(0,2,'ให้ H-bond ได้ 2 จุด');
  s+=am(1,1,'ให้ H-bond ได้ 1 จุด');
  s+=am(2,0,'3° ให้ H-bond ไม่ได้ · แต่ lone pair รับ H จากน้ำได้');
  s+=G(`<rect x="0" y="0" width="640" height="300" style="fill:var(--panel)"/>`+BAR(150,240,170,'alcohol',{top:1})+BAR(260,240,120,'amine')+BAR(370,240,70,'ether')+T(260,40,'bp (MW เท่ากัน)',{c:'sm b'})+T(520,120,'1° > 2° > 3°',{c:'big acc'})+T(520,156,'เมื่อ MW เท่ากัน',{c:'lab'}),{s:'=3'});
  return s},
 steps:[{c:'<b>1° amine</b> มี H บน N <b>2 ตัว</b> → ให้ H-bond ได้มากสุด'},{c:'<b>2° amine</b> มี H บน N 1 ตัว'},
  {c:'<b>3° amine</b> ไม่มี H บน N → ไม่มี H-bond กันเอง · แต่ทุกชนิด<b>รับ</b> H-bond จากน้ำได้ด้วย lone pair จึงละลายน้ำ'},
  {c:'bp: <b>alcohol > amine > ether</b> (N–H อ่อนกว่า O–H) · ในกลุ่ม amine: <b>1° > 2° > 3°</b>'}]});
AN.ch14.push({title:'Hinsberg test: แยก 1° · 2° · 3° amine',vb:'0 0 640 300',chips:['1° amine','2° amine','3° amine'],
 draw(){let s='';
  s+=T(320,30,'+ C₆H₅SO₂Cl (benzenesulfonyl chloride) + NaOH(aq)',{c:'sm b'});
  s+=TUBE(130,60,{liq:'#EEF3F6',lv:130,s:'=0'})+TUBE(130,60,{liq:'#EEF3F6',lv:130,ppt:'#E8E0CE',s:'=1'})+TUBE(130,60,{liq:'#EEF3F6',lv:130,lay2:{col:'#F2E3B8',lv:104},s:'=2'});
  const r=(i,a,b,c)=>G(T(400,100,a,{c:'b'})+T(400,140,b,{c:'sm b '+(i<2?'okc':'bad')})+T(400,190,c,{c:'sm'}),{s:'='+i});
  s+=r(0,'RNH₂ → C₆H₅SO₂NHR','sulfonamide ละลายในเบส ✓','สารละลายใส (N ยังมี H ที่เป็นกรด)');
  s+=r(1,'R₂NH → C₆H₅SO₂NR₂','sulfonamide ไม่ละลาย','เห็นตะกอน / ชั้นแยก (N ไม่มี H แล้ว)');
  s+=r(2,'R₃N + C₆H₅SO₂Cl','✗ ไม่เกิดปฏิกิริยา','ไม่มี H บน N · amine ยังแยกชั้นอยู่');
  return s},
 steps:[{c:'<b>1°</b>: ได้ sulfonamide ที่ N ยังมี H 1 ตัว (เป็นกรด) → <b>ละลายในสารละลายเบส</b>'},
  {c:'<b>2°</b>: ได้ sulfonamide ที่ N ไม่มี H → <b>ไม่ละลาย</b> เห็นแยกออกมา'},
  {c:'<b>3°</b>: ไม่มี H บน N → <b>ไม่เกิดปฏิกิริยา</b> (เหมือน acylation ที่ 3° ไม่เกิด)'}]});





function buildAnim(a,O){O=O||{};let st=null;
  const el=document.createElement('div');el.className='anim init';
  const n=a.steps.length;
  const ctrl=a.chips
    ? a.chips.map((c,i)=>`<button type="button" class="chip" data-i="${i}" aria-pressed="false">${c}</button>`).join('')
    : `<button type="button" class="prev" aria-label="ย้อนกลับ">← ย้อน</button><div class="dots">${'<i></i>'.repeat(n)}</div><button type="button" class="next pri">ถัดไป →</button><span class="sp"></span><button type="button" class="reset">เริ่มใหม่</button>`;
  el.innerHTML=`<div class="ahead"><h4>${a.title}</h4><div class="aright"><span class="cnt"></span>${a.m3d?'<button type="button" class="v3tog" aria-pressed="false">ดูแบบ 3D</button>':''}</div></div>
   <div class="v3host" hidden></div><div class="stagewrap"><svg class="stage" viewBox="${a.vb}" role="img" aria-label="${a.title.replace(/<[^>]+>/g,'')}">${a.draw().replace(/ id="/g,' data-k="')}</svg></div>
   <p class="cap" aria-live="polite"></p><div class="ctrl">${ctrl}</div>`;
  const svg=el.querySelector('svg'),cap=el.querySelector('.cap'),cnt=el.querySelector('.cnt');
  const vis=[...svg.querySelectorAll('[data-s]')],hls=[...svg.querySelectorAll('[data-h]')],g2=[...svg.querySelectorAll('[data-g]')];
  const setIds=new Set();a.steps.forEach(s=>s.set&&Object.keys(s.set).forEach(k=>setIds.add(k)));
  let cur=0,V=null;const host3=el.querySelector('.v3host'),sw=el.querySelector('.stagewrap');
  const want=()=>{const m=a.m3d[Math.min(cur,a.m3d.length-1)];return typeof m==='string'?{n:m}:m};
  function tog3(){const tb=el.querySelector('.v3tog');if(!V){host3.hidden=false;sw.hidden=true;V=Viewer(host3);const w=want();V.load(w.n,w)}else{V.destroy();V=null;host3.hidden=true;host3.innerHTML='';sw.hidden=false}
    tb.setAttribute('aria-pressed',String(!!V));tb.textContent=V?'กลับไปแบบ 2D':'ดูแบบ 3D'}
  function go(i){
    cur=Math.max(0,Math.min(n-1,i));
    vis.forEach(e=>e.classList.toggle('off',!inRange(e.dataset.s,cur)));
    hls.forEach(e=>e.classList.toggle('hl',inRange(e.dataset.h,cur)));
    g2.forEach(e=>e.classList.toggle('hl2',inRange(e.dataset.g,cur)));
    setIds.forEach(id=>{let v='';for(let k=cur;k>=0;k--){const st=a.steps[k].set;if(st&&st[id]!=null){v=st[id];break}}const t=svg.querySelector(`[data-k="${id}"]`);if(t)t.style.transform=v});
    cap.innerHTML=a.steps[cur].c;if(V){const w=want();V.load(w.n,w)}
    cnt.textContent=a.chips?'':`ขั้น ${cur+1}/${n}`;
    if(a.chips){el.querySelectorAll('.chip').forEach((b,k)=>b.setAttribute('aria-pressed',String(k===cur)))}
    else{el.querySelectorAll('.dots i').forEach((d,k)=>d.classList.toggle('on',k<=cur));el.querySelector('.prev').disabled=cur===0;el.querySelector('.next').disabled=cur===n-1}
  }
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.classList.contains('v3tog')){tog3();return}if(b.closest('.v3host')||b.closest('.rc'))return;if(b.classList.contains('next'))st.next();else if(b.classList.contains('prev'))st.prev();else if(b.classList.contains('reset'))st.reset();else if(b.classList.contains('chip'))go(+b.dataset.i)});
  el.tabIndex=-1;
  el.addEventListener('keydown',e=>{if(!st||e.target.closest&&e.target.closest('.v3host,.rc'))return;if(e.key==='ArrowRight'){st.next();e.preventDefault()}if(e.key==='ArrowLeft'&&cur){st.prev();e.preventDefault()}});
  if(window.RCS){if(!a.chips)st=RCS.step({root:el,cap,hide:[sw,el.querySelector('.ctrl')],n,cur:()=>cur,go:i=>go(i),ask:O.ask,caps:a.steps.map(s=>s.c),t:a.title});else if(O.ask&&O.ask.sl)RCS.predict(el.querySelector('.ctrl'),el.querySelector('.ctrl'),O.ask.sl);}
  go(0);requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.remove('init')));
  return el;
}


const CSS=`.anim{background:var(--panel);border:1px solid var(--line);box-shadow:0 1px 2px rgba(60,40,20,.06);border-radius:14px;padding:14px 16px 16px;margin-bottom:18px}
.ahead{display:flex;justify-content:space-between;gap:12px;align-items:baseline}
.ahead h4{margin:0;font-size:17px;font-weight:600;text-wrap:balance}
.cnt{color:var(--mute);font-size:14px;font-variant-numeric:tabular-nums;white-space:nowrap}
.stagewrap{margin:8px 0 6px;overflow-x:auto}
svg.stage{display:block;width:100%;height:auto;max-height:400px;min-width:520px}
.cap{min-height:3.4em;margin:6px 0 10px;font-size:16px}
.ctrl{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.ctrl button{font:inherit;font-size:15px;border:1px solid var(--line);background:var(--bg);color:var(--ink);padding:6px 14px;border-radius:10px;cursor:pointer}
.ctrl button:hover:not(:disabled){border-color:var(--acc)}
.ctrl button:disabled{opacity:.4;cursor:default}
.ctrl button.pri{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.ctrl button.chip[aria-pressed="true"]{background:var(--acc);color:var(--on);border-color:var(--acc)}
.dots{display:flex;gap:6px;margin:0 4px}
.dots i{width:9px;height:9px;border-radius:50%;background:var(--line);display:block}
.dots i.on{background:var(--acc)}
.ctrl .sp{flex:1}
/* svg */
.stage text{font-family:var(--font)}
.t{font-size:19px;fill:var(--ink);text-anchor:middle;dominant-baseline:central;paint-order:stroke;stroke:var(--panel);stroke-width:6px;stroke-linejoin:round;font-weight:500}
.t.lab{font-size:15px;fill:var(--mute);font-weight:500}
.t.b{font-weight:700}
.t.big{font-size:22px;font-weight:700}
.t.acc{fill:var(--acc)}
.t.red{fill:var(--arr)}
.t.bad{fill:var(--bad)}
.t.okc{fill:var(--ok)}
.t.sm{font-size:15px}
.t.start{text-anchor:start}
.t.eq{font-size:17px;text-anchor:start}
.t tspan.r{fill:var(--arr);font-weight:700}
.t tspan.a{fill:var(--acc);font-weight:700}
.t.hl,.hl .t{fill:var(--acc);font-weight:700}
.bd{stroke:var(--ink);stroke-width:2.3;stroke-linecap:round;fill:none}
.bd.dash{stroke-dasharray:5 5}
.bd.mute{stroke:var(--mute);stroke-width:1.4}
.hl .bd,.bd.hl{stroke:var(--acc);stroke-width:3.6}
.e{fill:var(--ink)}
.e.r{fill:var(--arr)}
.ob{fill:var(--panel);stroke:var(--ink);stroke-width:1.5}
.lobe{fill:var(--hl);stroke:var(--acc);stroke-width:1.5}
.lobe.empty{fill:none;stroke-dasharray:4 3}
.cloud{fill:var(--hl);opacity:.75}
.ring{fill:none;stroke:var(--acc);stroke-width:1.6;stroke-dasharray:5 4}
.node circle{fill:var(--panel);stroke:var(--ink);stroke-width:1.6;transition:fill .35s,stroke .35s}
.node.hl circle{fill:var(--hl);stroke:var(--acc);stroke-width:2.4}
.node.hl2 circle{fill:var(--hl2);stroke:var(--ok);stroke-width:2.4}
.node.hl2 .t{fill:var(--ok);font-weight:700}
.arw{fill:none;stroke:var(--arr);stroke-width:2.2;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:0}
.arw:not(.off){animation:draw .8s ease-out both}
@keyframes draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
.rxn{stroke:var(--ink);stroke-width:2;fill:none}
.mk{fill:var(--arr)} .mk2{fill:var(--ink)} .mk3{fill:var(--acc)}
.zline{fill:none;stroke:var(--acc);stroke-width:2.2;stroke-dasharray:6 5}
.ball{fill:var(--mute);stroke:var(--panel);stroke-width:2}
.ballA{fill:var(--eq)} .ballB{fill:var(--ax)}
.ncirc{fill:none;stroke:var(--ink);stroke-width:2.3}
.curve{fill:none;stroke:var(--acc);stroke-width:2.6}
.mark{fill:var(--arr);stroke:var(--panel);stroke-width:2.5}
.bar{fill:var(--hl);stroke:var(--acc);stroke-width:1.5}
.bar.top{fill:var(--acc)}
[data-s],[data-h],[data-g]{transition:opacity .45s ease}
.off{opacity:0;pointer-events:none}
.mv{transition:transform .9s cubic-bezier(.45,.05,.2,1)}
.init *{transition:none!important;animation:none!important}
.aright{display:flex;align-items:center;gap:10px}
.v3tog{font:inherit;font-size:14px;font-weight:600;border:1.5px solid var(--acc);color:var(--acc);background:var(--panel);border-radius:999px;padding:3px 12px;cursor:pointer;white-space:nowrap}
.v3tog[aria-pressed="true"]{background:var(--acc);color:var(--on)}
.v3host{margin:8px 0 6px}
.v3bar{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}
.v3bar button{font:inherit;font-size:13.5px;border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:8px;padding:4px 10px;cursor:pointer}
.v3bar button[aria-pressed="true"]{border-color:var(--acc);background:var(--acc);color:var(--on)}
.vseg{display:inline-flex;border:1px solid var(--line);border-radius:9px;overflow:hidden}
.vseg button{border:0;border-radius:0}
.v3stage{position:relative;height:360px;border-radius:12px;background:radial-gradient(ellipse at 50% 40%,var(--panel),var(--bg));border:1px solid var(--line);overflow:hidden}
.gview .v3stage{height:440px}
@media (max-width:640px){.v3stage{height:300px}.gview .v3stage{height:340px}}
.v3stage canvas{width:100%;height:100%;display:block;touch-action:none;cursor:grab}
.v3stage canvas:active{cursor:grabbing}
.v3stage canvas:focus-visible{outline:2px solid var(--acc);outline-offset:-2px}
.v3hint{position:absolute;left:10px;bottom:8px;font-size:12.5px;color:var(--mute);pointer-events:none;background:color-mix(in srgb,var(--panel) 80%,transparent);padding:1px 8px;border-radius:6px}
.v3ctl{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:8px;font-size:15px}
.v3ctl[hidden]{display:none}
.v3ctl input[type=range]{flex:1;min-width:160px;accent-color:var(--acc)}
.v3read{font-weight:600;color:var(--acc);min-width:180px}
.v3info{margin:8px 0 0;font-size:15px}.v3info span{display:block;color:var(--mute)}
`;
const st=document.createElement('style');st.id='orgo-kit-css';st.textContent=CSS;document.head.appendChild(st);
const MK=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="mk"/></marker><marker id="fh" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L1.5,5.6 z" class="mk"/></marker><marker id="rx" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="mk2"/></marker><marker id="ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="mk2"/></marker></defs></svg>`;
function mountDefs(){if(!document.getElementById('ok-defs')){const d=document.createElement('div');d.id='ok-defs';d.innerHTML=MK;document.body.appendChild(d.firstChild)}}
window.OK={AN,MOLS,GALLERY,Viewer,buildAnim:a=>{mountDefs();return buildAnim(a)},anim:(ch,i)=>{mountDefs();return buildAnim(AN[ch][i],{ask:(((window.RQ||{}).ok||{})[ch]||[])[i]})},viewer:h=>{mountDefs();return Viewer(h)}};
})();
