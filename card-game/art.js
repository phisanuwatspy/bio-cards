/* ตัวละครประจำบท (A&P, Orchem, Biochem) และศัตรู ช่องภาพ 120×120 · ตัวละครยาอยู่ท้ายไฟล์ */
window.ART=(()=>{
const I='#22333b',K=`stroke="${I}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;
const p=(d,f='none',x='')=>`<path d="${d}" fill="${f}" ${K} ${x}/>`,c=(x,y,r,f,s=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${s?K:''}/>`,
e=(x,y,a,b,f,t='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${K} ${t}/>`,r=(x,y,w,h,q,f,t='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" ${K} ${t}/>`,
l=(d,w=3.5,s=I)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,
t=(x,y,s,z=16,f=I)=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="700" fill="${f}" text-anchor="middle" font-family="Mitr,sans-serif">${s}</text>`,
F=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="-8" cy="0" rx="3.6" ry="5" fill="${I}"/><ellipse cx="8" cy="0" rx="3.6" ry="5" fill="${I}"/><circle cx="-6.8" cy="-2" r="1.4" fill="#fff"/><circle cx="9.2" cy="-2" r="1.4" fill="#fff"/><path d="M-5 8Q0 14 5 8" fill="none" stroke="${I}" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="-14.5" cy="6" rx="3" ry="2" fill="#ff8f7a"/><ellipse cx="14.5" cy="6" rx="3" ry="2" fill="#ff8f7a"/></g>`;
const W='#fffaf0',R='#f2553d',P='#ffb3a3',Y='#ffcb3d',B='#5aaef2',L='#bfe0fb',V='#a48cf5',G='#7ccf8a',O='#ff9a4d',T='#f7d9b8',D='#8a5a44';
const kid='M66 22C96 18 106 46 102 68C98 94 78 106 62 98C48 90 62 78 58 66C54 54 40 52 42 38C44 27 54 23 66 22Z';
const brain='M60 24C68 12 90 14 94 30C110 34 114 54 104 66C108 84 92 96 78 90C70 100 50 100 42 90C28 96 12 84 16 66C6 54 10 34 26 30C30 14 52 12 60 24Z';
const heart='M60 104C22 80 10 58 16 40C22 20 48 18 60 38C72 18 98 20 104 40C110 58 98 80 60 104Z';
const thy='M60 58C52 30 32 14 22 26C10 42 16 84 34 96C46 100 54 84 60 76C66 84 74 100 86 96C104 84 110 42 98 26C88 14 68 30 60 58Z';
const bone='M34 44C18 46 14 26 28 24C30 10 50 14 46 30L92 76C108 72 112 92 98 94C96 110 76 104 80 90Z';
const hx='M60 14L100 37V83L60 106L20 83V37Z',drop='M60 10C78 40 98 54 98 76C98 98 80 110 60 110C40 110 22 98 22 76C22 54 42 40 60 10Z';
const A={
a01:r(56,24,8,72,3,Y)+r(36,94,48,10,5,O)+l('M18 34H102')+c(60,24,8,R)+p('M4 62L18 34L32 62Q18 80 4 62Z',B)+p('M88 62L102 34L116 62Q102 80 88 62Z',L)+F(60,62,.8),
a02:e(60,62,50,44,L)+c(78,50,17,V)+c(78,50,6,W)+l('M24 48Q34 40 42 48T58 46',3,R)+e(30,78,11,6,O,'transform="rotate(-20 30 78)"')+e(86,86,11,6,O,'transform="rotate(20 86 86)"')+F(56,74,.9),
a03:[14,30,90,106].map(x=>c(x,40,7,Y)+c(x,84,7,Y)+l(`M${x-3} 48V60M${x+3} 48V60M${x-3} 76V64M${x+3} 76V64`,2.5)).join('')+p('M42 28Q54 34 54 62T42 96H56Q60 62 56 28Z',B)+p('M78 28Q66 34 66 62T78 96H64Q60 62 64 28Z',B)+c(60,14,8,R)+c(60,108,8,R)+F(60,62,.75),
a04:p('M50 108V64L24 34L36 22L60 48L84 22L96 34L70 64V108Z',V)+c(60,22,13,Y)+l('M34 10L28 4M86 10L92 4M60 2V-2',3,R)+F(60,78,.8),
a05:r(20,30,80,62,12,Y)+r(48,18,24,13,4,O)+p('M20 62H100V80Q100 92 88 92H32Q20 92 20 80Z',G)+t(36,54,'+',22)+t(84,54,'−',22)+F(60,72),
a06:r(8,14,104,92,14,W)+l('M16 82H36L46 72L58 26L70 94L82 82H104',6,R)+l('M16 66H104',2,B)+F(88,42,.75),
a07:p('M46 4H74V22Q98 28 98 48Q98 62 60 62Q22 62 22 48Q22 28 46 22Z',B)+[36,52,68,84].map((x,i)=>c(x,48+(i%2?-3:3),5,Y)).join('')+[40,56,72].map(x=>c(x,74,3.5,Y)).join('')+p('M12 88Q24 82 36 88T60 88T84 88T108 88V112H12Z',P)+F(60,30,.8),
a08:e(60,60,52,44,T)+p('M60 40C44 24 30 28 32 44C34 56 46 56 48 62C40 74 34 88 44 90C54 90 56 76 60 74C64 76 66 90 76 90C86 88 80 74 72 62C74 56 86 56 88 44C90 28 76 24 60 40Z',V)+F(60,58,.8),
a09:p(brain,P)+l('M60 98V66M60 80L38 58M60 72L84 50M38 58L26 60M84 50L96 54',5,R)+F(60,44),
a10:p('M60 30L76 8L78 34L108 30L88 50L112 70L84 72L82 98L62 80L40 102L40 74L10 74L32 54L14 30L44 36Z',O)+c(60,56,22,Y)+F(60,54,.9),
a11:p('M52 50H66L72 112H46Z',T)+p('M14 24Q60 8 106 24V46Q60 62 14 46Z',R)+F(60,34),
a12:p('M78 10C44 10 20 36 24 68C28 98 62 114 92 96C62 92 48 72 52 48C54 30 64 18 78 10Z',Y)+t(84,46,'Z',26,B)+t(102,26,'z',18,B)+F(40,66,.75),
a13:p(brain,P)+l('M60 24V44M34 40Q44 44 40 54M86 40Q76 44 82 54M30 74Q42 70 46 80M90 74Q78 70 74 80',3)+F(60,60),
a14:p('M48 16Q60 4 72 16V66Q90 78 82 96Q60 120 38 96Q30 78 48 66Z',W)+p('M54 40H66V70Q80 80 74 92Q60 106 46 92Q40 80 54 70Z',R)+l('M72 26H82M72 38H82M72 50H82')+F(60,84,.8),
a15:p('M36 108V80L16 58Q12 46 24 48L36 58V24Q42 14 48 24V48V14Q54 4 60 14V48V18Q66 8 72 18V50V30Q78 20 84 30V78L78 108Z',T)+F(60,74),
a16:p('M34 10H66V58Q100 66 108 82Q112 98 104 98H24Q18 98 22 80Q36 50 34 10Z',B)+p('M18 98H110V108H18Z',W)+l('M66 40L56 42M70 54L60 58',3,W)+F(60,78,.9),
a17:p('M40 62C22 30 52 4 78 16C104 30 98 58 82 70C72 80 78 104 58 108C40 110 38 94 42 86',T)+l('M50 50C44 32 62 22 76 32C86 44 74 56 64 60Q58 70 66 76',4,R)+F(58,90,.7),
a18:p('M50 12Q60 6 70 12L76 56Q104 72 92 92Q82 104 60 98Q38 104 28 92Q16 72 44 56Z',T)+e(44,88,7,4,D)+e(76,88,7,4,D)+F(60,60,.9),
a19:p('M4 60Q60 4 116 60Q60 116 4 60Z',W)+c(60,60,26,B)+c(60,60,14,I)+c(67,53,5,W,0)+l('M20 36L12 26M44 22L40 10M76 22L80 10M100 36L108 26'),
a20:r(8,28,104,70,8,W)+p('M8 34L60 72L112 34Q110 28 104 28H16Q10 28 8 34Z',P)+c(60,72,14,R)+F(60,72,.65),
a21:p('M54 4H68L70 34H50Z',P)+p('M50 34Q30 36 24 60Q22 96 56 100Q98 100 98 66Q94 36 70 34Q60 42 50 34Z',O)+l('M68 38Q58 66 72 98')+F(46,66,.85),
a22:r(48,4,24,112,10,L)+l('M50 18H70M50 104H70',3,B)+p(thy,R)+F(60,62,.85),
a23:p(kid,D)+p('M46 26Q60 -4 98 20Q104 34 96 38Q72 14 46 26Z',Y)+F(80,58),
a24:p('M8 70Q8 46 32 48Q56 54 74 40Q104 22 112 40Q114 56 92 64Q70 72 60 86Q42 104 20 92Q8 84 8 70Z',Y)+[[86,46],[96,48],[24,82]].map(a=>c(a[0],a[1],4,O)).join('')+F(44,70),
a25:p(thy,P)+[[30,42],[90,42],[32,76],[88,76]].map(a=>c(a[0],a[1],8,Y)).join('')+t(60,24,'Ca²⁺',16)+F(60,66,.8),
a26:p(bone,W)+F(62,60,.9),
a27:p('M40 4H80V34Q92 40 84 54Q60 66 36 54Q28 40 40 34Z',W)+p('M40 116H80V88Q92 82 84 70Q60 60 36 70Q28 82 40 88Z',W)+l('M36 60Q60 72 84 60',6,B)+F(60,38,.85),
a28:p('M4 60Q30 20 60 20T116 60Q90 100 60 100T4 60Z',R)+l('M30 36V84M44 26V94M76 26V94M90 36V84',3,P)+F(60,60),
a29:e(60,62,50,42,R)+e(60,58,26,19,P)+F(60,58,.9),
a30:p('M10 40Q22 32 34 40T60 40T86 40T110 40V62H10Z',T)+r(10,60,100,28,2,P)+r(10,86,100,22,2,Y)+l('M82 84Q80 40 92 8',4,D)+F(48,74),
a31:p(heart,R)+l('M18 62H40L48 46L58 84L68 58L74 64H102',4,W)+F(60,42,.8),
a32:p(heart,R)+p('M48 36V6H62V32',B)+p('M66 32V10H80V26',P)+F(60,62),
a33:c(60,56,44,W)+l('M28 72A36 36 0 1 1 92 72',6,G)+l('M80 36A36 36 0 0 1 92 72',6,R)+l('M60 56L82 36',4,R)+c(60,56,5,I)+r(48,98,24,14,4,B)+F(60,78,.75),
a34:r(54,6,12,36,5,L)+p('M54 34Q22 26 14 74Q10 106 32 104Q54 98 54 76Z',P)+p('M66 34Q98 26 106 74Q110 106 88 104Q66 98 66 76Z',P)+F(60,66,.9),
a35:l('M60 4V40',9)+l('M60 4V40',4,L)+[[60,46,18],[34,62,20],[86,62,20],[46,88,20],[76,88,20]].map(a=>c(...a,P)).join('')+F(60,70)+c(18,22,6,B)+c(102,22,6,R),
a36:l('M20 22H92Q106 22 106 36T92 50H30Q16 50 16 64T30 78H92Q104 78 104 90T92 102H40',22)+l('M20 22H92Q106 22 106 36T92 50H30Q16 50 16 64T30 78H92Q104 78 104 90T92 102H40',15,P)+F(58,50,.8),
a37:p('M46 4H62V26Q84 16 98 34Q112 62 90 90Q66 112 38 98Q24 90 14 100L8 86Q22 72 38 76Q54 78 50 54Q46 40 46 28Z',P)+p('M52 72Q74 64 96 68Q90 88 72 96Q50 102 40 90Z',G)+F(78,48,.85),
a38:p('M6 52Q12 24 50 24Q104 22 114 44Q112 58 84 64Q62 82 38 92Q6 92 6 52Z',D)+p('M56 74Q72 72 72 90Q68 106 58 100Q50 90 56 74Z',G)+F(42,54),
a39:p(kid,R)+p('M50 58Q36 66 38 112',"none")+l('M58 56Q40 66 40 112',6,Y)+F(82,54),
a40:l('M24 14Q44 6 46 26T30 46Q44 58 44 80Q46 108 60 108T74 80V36Q76 14 92 20T100 40V110',16)+l('M24 14Q44 6 46 26T30 46Q44 58 44 80Q46 108 60 108T74 80V36Q76 14 92 20T100 40V110',9,Y)+F(60,72,.8),
a41:p('M50 8H70V42L102 98Q104 110 92 110H28Q16 110 18 98L50 42Z',W)+p('M38 66H82L102 98Q104 110 92 110H28Q16 110 18 98Z',O)+t(94,30,'H⁺',18,R)+F(60,86),
a42:p('M40 24Q70 6 84 34Q86 58 60 62Q34 62 30 44Q30 32 40 24Z',B)+l('M58 62Q78 72 58 84T62 112',6)+F(58,38),
a43:p('M44 34Q60 26 76 34L70 74Q66 86 66 108H54Q54 86 50 74Z',P)+l('M44 36Q24 14 14 38M76 36Q96 14 106 38',6)+e(16,50,10,13,Y)+e(104,50,10,13,Y)+F(60,54,.8),
o01:e(60,60,54,20,'none','transform="rotate(30 60 60)"')+e(60,60,54,20,'none','transform="rotate(-30 60 60)"')+c(60,60,24,V)+c(106,34,6,Y)+c(14,34,6,Y)+c(100,86,6,R)+F(60,58),
o02:p('M12 34H78L108 62L78 90H12Q6 90 6 84V40Q6 34 12 34Z',Y)+c(86,62,6,W)+l('M18 76L28 68L38 76L48 68L58 76',3)+F(42,52,.9),
o03:c(28,78,20,B)+c(92,78,20,R)+l('M30 50Q58 8 88 44',5)+p('M94 34L92 54L76 44Z',I)+F(28,77,.8)+F(92,77,.8),
o04:l('M8 76L30 48L54 76L78 48L104 76',11)+[[8,76],[30,48],[54,76],[78,48],[104,76]].map((a,i)=>c(a[0]+(i?0:4),a[1],12,i%2?V:Y)).join('')+F(54,75,.6),
o05:l('M36 54H84M36 68H84',6)+l('M22 48L10 26M22 74L10 98M98 48L110 26M98 74L110 98',5)+c(28,61,19,V)+c(92,61,19,V)+F(28,60,.8)+F(92,60,.8),
o06:l('M36 48H84M36 61H84M36 74H84',5)+l('M10 61H0M110 61H120',5)+c(26,61,19,R)+c(94,61,19,R)+F(26,60,.8)+F(94,60,.8),
o07:p(hx,Y)+l('M60 26L90 43M90 78L60 95M30 43V78',5)+F(60,58),
o08:p('M10 22Q36 12 60 26Q84 12 110 22V98Q84 88 60 102Q36 88 10 98Z',W)+l('M60 26V102')+p('M22 40L36 32L50 40V56L36 64L22 56Z',Y)+l('M74 40H98M74 52H98',3,V)+F(60,78),
o09:l('M60 6V114',3,V)+p('M50 96H26V70L10 54Q12 46 20 50L28 58V28Q34 20 40 28V54L44 34Q52 30 52 40Z',P)+p('M70 96H94V70L110 54Q108 46 100 50L92 58V28Q86 20 80 28V54L76 34Q68 30 68 40Z',L)+F(36,74,.6)+F(84,74,.6),
o10:l('M34 66H80',7)+c(30,66,22,V)+c(86,60,28,G)+t(86,46,'X',15)+F(30,65,.8)+F(86,64,.8),
o11:p('M48 6H72V30Q90 40 90 58V100Q90 110 80 110H40Q30 110 30 100V58Q30 40 48 30Z',L)+r(30,58,60,36,2,W)+t(60,74,'OH',17,R)+F(60,85,.6)+r(46,2,28,10,3,O),
o12:l('M54 60V34M66 60V34',6)+l('M48 76L18 98M72 76L102 98',6)+c(60,24,18,R)+c(60,72,20,V)+t(60,30,'O',17,W)+F(60,71,.8),
o13:p('M6 60Q26 22 60 22T114 60Q94 98 60 98T6 60Z',Y)+t(60,46,'COOH',17,'#a34716')+F(60,66),
o14:c(60,56,30,B)+l('M34 74L14 98M86 74L106 98M60 86V112',5)+c(14,98,9,W)+c(106,98,9,W)+c(60,110,8,W)+c(50,14,5,R)+c(70,14,5,R)+t(60,48,'N',17,W)+F(60,60,.9),
b01:l('M42 46L24 78M78 46L96 78',6)+c(60,40,30,B)+c(22,86,18,W)+c(98,86,18,W)+F(60,40),
b02:p('M30 28H72L104 60L84 96H34L12 62Z',Y)+c(74,28,13,R)+t(74,34,'O',14,W)+l('M30 28V10M12 62L2 50M34 96V112M84 96V112',4)+F(56,64),
b03:c(60,34,24,O)+l('M50 58Q38 70 48 82T42 112M70 58Q82 70 72 82T78 112',7)+l('M50 58Q38 70 48 82T42 112M70 58Q82 70 72 82T78 112',2.5,Y)+F(60,33),
b04:l('M14 84Q22 40 46 56T76 72T104 30',5)+[[14,84,V],[32,54,Y],[54,62,R],[78,72,B],[102,34,G]].map((a,i)=>c(a[0],a[1],i==2?18:13,a[2])).join('')+F(54,61,.75),
b05:p('M100 34A48 48 0 1 0 100 86L66 60Z',V)+p('M84 60L112 42V78Z',Y)+F(50,46,.9),
b06:l('M34 6C34 40 86 40 86 62S34 84 34 116',8,R)+l('M86 6C86 40 34 40 34 62S86 84 86 116',8,B)+l('M38 16H82M46 32H74M40 56H80M46 86H74M38 104H82',3)+F(60,60,.8),
b07:e(60,78,46,28,V)+e(60,42,34,24,B)+l('M0 62H120',7)+l('M0 62H120',3,Y)+F(60,82),
b08:c(60,60,50,Y)+c(60,60,39,O)+t(60,52,'ATP',24,W)+F(60,70,.9),
b09:l('M60 14A46 46 0 0 1 104 74M92 94A46 46 0 0 1 28 94M16 74A46 46 0 0 1 60 14',7,G)+p('M112 66L102 86L92 68Z',G)+p('M36 104L16 96L34 82Z',G)+p('M60 36L82 48V74L60 86L38 74V48Z',Y)+F(60,60,.8),
b11:p(drop,Y)+l('M38 74Q38 60 48 48',5,W)+F(62,76),
b12:c(60,60,46,'none')+[[60,14,B],[100,83,G],[20,83,V]].map(a=>c(a[0],a[1],14,a[2])).join('')+c(60,62,24,W)+t(60,19,'N',14,W)+F(60,61,.9),
b13:p('M8 32H52V48Q64 44 64 58T52 68V88H8Z',B)+p('M112 32H56V46Q70 42 70 58T56 70V88H112Z',R)+F(30,58,.75)+F(92,58,.75),
b14:p('M60 32Q84 14 102 36Q112 70 82 104Q70 110 60 102Q50 110 38 104Q8 70 18 36Q36 14 60 32Z',R)+l('M60 32Q58 16 66 6',5,D)+p('M66 18Q82 2 94 12Q84 26 66 18Z',G)+F(60,64)};
/* ศัตรู: ภาพ foe/<รหัสโรค>-3.webp ร่างโกรธ foe/rage-<รหัสโรค>-4.webp พื้นใส สัดส่วน 12:11 วางในกรอบ 240×220 · เปลี่ยนภาพเมื่อไรให้เปลี่ยนเลขท้ายชื่อ เครื่องผู้เล่นจะได้ไม่ค้างภาพเก่า · โหลดภาพไม่ได้ ใช้ตัววาดเดิมจาก bodies.js แทน */
const BK='stroke="#22333b" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
const EF=`<g><ellipse cx="92" cy="105" rx="17" ry="20" fill="#fff" ${BK}/><ellipse cx="148" cy="105" rx="17" ry="20" fill="#fff" ${BK}/><circle cx="96" cy="110" r="8" fill="${I}"/><circle cx="144" cy="110" r="8" fill="${I}"/><path d="M74 80L108 93M166 80L132 93M95 150Q120 134 145 150" fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round"/></g>`;
/* บอตคู่ดวล: หุ่นตัวเดียวกัน ต่างสีและของบนหัวตามระดับ (ต้นกล้า, หมวกบัณฑิต, มงกุฎ) */
const HAT=[``,`<path d="M120 44V22" fill="none" ${BK}/><path d="M120 24Q98 22 96 4Q118 4 120 24ZM120 24Q142 22 144 4Q122 4 120 24Z" fill="#7ccf5a" ${BK}/>`,
`<path d="M60 26L120 4L180 26L120 48Z" fill="#22333b" ${BK}/><path d="M172 28V56" fill="none" stroke="#ffc44d" stroke-width="6" stroke-linecap="round"/><circle cx="172" cy="60" r="7" fill="#ffc44d" ${BK}/>`,
`<path d="M82 44L76 8L102 26L120 2L138 26L164 8L158 44Z" fill="#ffc44d" ${BK}/>`];
const bot=(l,col)=>`<path d="M76 164Q26 156 26 192M164 164Q214 156 214 192" fill="none" stroke="#22333b" stroke-width="15" stroke-linecap="round"/><path d="M76 164Q26 156 26 192M164 164Q214 156 214 192" fill="none" stroke="#dfe9e6" stroke-width="6" stroke-linecap="round"/><rect x="72" y="142" width="96" height="68" rx="20" fill="${col}" ${BK}/><rect x="98" y="158" width="44" height="30" rx="7" fill="#fff6e4" ${BK}/><path d="M104 174H112L117 165L124 182L129 174H136" fill="none" stroke="#f2553d" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><rect x="30" y="76" width="22" height="38" rx="9" fill="#dfe9e6" ${BK}/><rect x="188" y="76" width="22" height="38" rx="9" fill="#dfe9e6" ${BK}/><rect x="46" y="44" width="148" height="102" rx="32" fill="${col}" ${BK}/><rect x="64" y="64" width="112" height="62" rx="20" fill="#22333b"/><g fill="none" stroke="#9ff3df" stroke-width="8" stroke-linecap="round">${l===3?'<path d="M82 82L104 90M158 82L136 90"/>':''}${l===1?'<path d="M84 92V94M156 92V94" stroke-width="15"/>':l===2?'<path d="M80 94Q90 80 100 94M140 94Q150 80 160 94"/>':'<path d="M92 98V99M148 98V99" stroke-width="13"/>'}<path d="${l===1?'M112 110Q120 104 128 110':'M106 108Q120 120 134 108'}" stroke-width="6"/></g>${HAT[l]}`;
/* Safari ไม่แจ้งเมื่อ <image> ใน SVG โหลดไม่ได้ จึงโหลดด้วย Image() คู่กัน พลาดเมื่อไรก็สลับเป็นตัววาด */
const FI={},NW=/^(bp|acs|hf|sugar|graves|bone|lung|copd|ana|germ|tb|hp|uc|pd|mig|bd|sz|ckd|uti|bph)$/,src=(f,r)=>{const n=NW.test(f.k)?1:0;return `foe/${r?`rage-${f.k}-${4+n}`:`${f.k}-${3+n}`}.webp`},load=(f,r)=>{const u=src(f,r);if(FI[u])return FI[u];const i=FI[u]=new Image();i.onerror=()=>{if(!r){delete FI[u];document.querySelectorAll(`image[href="${u}"]`).forEach(e=>{e.outerHTML=window.BODY[f.b](f.c)+EF})}};i.src=u;return i},
 /* ร่างโกรธ: ภาพครึ่งตัว ใหญ่กว่าร่างปกติ ขอบล่างซ่อนหลังป้ายชื่อ พร้อมใช้เมื่อโหลดเสร็จแล้วเท่านั้น */
 rage=f=>{load(f,1);const u=src(f,1);return FI[u].complete&&FI[u].naturalWidth?`<image href="${u}" x="-66" y="-26" width="372" height="248"/>`:''};
return {bot,topic:A,load,rage,foe:f=>{load(f);return `<image href="${src(f)}" width="240" height="220"/>`}};
})();

/* ---------- ปกเกม ---------- ฉาก 1000×900 หลายชั้น (บอส, แสง, พื้น, ทีมสองฝั่ง, ประกายไฟ) วางซ้อนกันใน .stage แสงทั้งฉากมาจากการ์ดที่ (606,418) */
{const N='#171019',S=(w=7)=>`stroke="${N}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`,P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,
 O=(d,f,w)=>P(d,f,S(w)),C=(x,y,r,f,x2='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${x2}/>`,G=(id,a,v=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${v?0:1}" y2="${v?1:0}">${a.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`,
 limb=(d,w,f)=>`<path d="${d}" fill="none" ${S(w+13)}/><path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
/* บอส: เชื้อดื้อยาใส่มงกุฎ วาดเป็นเส้นทั้งตัวเพื่อให้คมทุกขนาดจอ มงกุฎแยกกลุ่มเพราะจอแนวนอนต้องเลื่อนลงให้พ้นขอบบน */
const RG=(id,x,y,r,a)=>`<radialGradient id="${id}" cx="${x}" cy="${y}" r="${r}">${a.map(([o,c,q=1])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${q}"/>`).join('')}</radialGradient>`,
 L=(d,c,w,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const ball=(x,y,r)=>C(x,y,r,'url(#gB)',S(Math.max(6,r*.2)))+`<ellipse cx="${x-r*.3}" cy="${y-r*.42}" rx="${r*.34}" ry="${r*.2}" fill="#f4ffd0" opacity=".85" transform="rotate(-32 ${x-r*.3} ${y-r*.42})"/>`+L(`M${x+r*.62} ${y+r*.3}A${r*.7} ${r*.7} 0 0 1 ${x-r*.1} ${y+r*.68}`,'#a5e36a',r*.11,'opacity=".7"');
/* ก้านรับ: [มุม, ระยะปลาย, รัศมีลูก] */
const spike=[[-158,392,40],[-131,404,46],[-66,372,36],[-33,384,42],[-7,372,34],[176,396,42],[151,396,48],[118,352,34],[66,346,34]].map(([a,l,r])=>{const t=a*Math.PI/180,c=Math.cos(t),n=Math.sin(t),q=(d,o=0)=>`${(560+c*d*1.04-n*o).toFixed(1)} ${(277+n*d*.97+c*o).toFixed(1)}`,f=c>0?-1:1,w=r*.42,b=r*.66;
 return O(`M${q(235,-b)}Q${q(320,-w*.8)} ${q(l,-w)}L${q(l,w)}Q${q(320,w*.8)} ${q(235,b)}Z`,'#3f8f38',9)+L(`M${q(262,f*b*.42)}Q${q(325,f*w*.4)} ${q(l-r,f*w*.45)}`,'#a8e268',r*.2,'opacity=".9"')+ball(...q(l+r*.55).split(' ').map(Number),r)}).join('');
const wart=(x,y,r)=>`<ellipse cx="${x+r*.12}" cy="${y+r*.5}" rx="${r*1.12}" ry="${r*.8}" fill="#123f22" opacity=".5"/>`+ball(x,y,r),
 pit=(x,y,a,b,t)=>`<g transform="rotate(${t} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#1f5f2b" opacity=".62"/><ellipse cx="${x+a*.08}" cy="${y+b*.24}" rx="${a*.78}" ry="${b*.66}" fill="#3c8a38" opacity=".85"/>${L(`M${x-a*.8} ${y+b*.72}Q${x} ${y+b*1.35} ${x+a*.8} ${y+b*.72}`,'#c9f27e',4,'opacity=".6"')}</g>`;
const sockL='M392 200C378 268 404 346 478 358C548 368 596 336 614 306C560 290 470 250 392 200Z',sockR='M806 200C822 262 802 332 748 350C700 362 654 338 638 306C692 288 756 248 806 200Z',
 iris=(id,d,x,y,r,px)=>`<clipPath id="${id}"><path d="${d}"/></clipPath>${O(d,'#0f0a12',6)}<g clip-path="url(#${id})"><circle cx="${x}" cy="${y+8}" r="${r*2.1}" fill="url(#gE)"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#gI)"/><circle cx="${px}" cy="${y+2}" r="${r*.34}" fill="${N}"/><circle cx="${px-r*.3}" cy="${y-r*.28}" r="${r*.17}" fill="#fff"/></g>`,
 brow=(d,h)=>O(d,'url(#gW)',8)+L(h,'#efffb0',7,'opacity=".8"');
const crown=`<g class="crn">${O('M424 22L398 -112L470 -52L526 -168L588 -54L656 -116L634 22C570 42 486 42 424 22Z','url(#gC)',10)}${P('M424 22L398 -112L470 -52L526 -168L534 -152L484 -24L426 -62L444 28Z','#fff3b0','opacity=".5"')}${P('M634 22L656 -116L588 -54L575 -78L596 -20L628 -58L612 27Z','#a4560f','opacity=".45"')}${O('M420 -10C486 12 572 12 638 -10L634 26C570 46 486 46 424 26Z','url(#gD)',7)}${[[398,-120,15],[526,-178,19],[656,-124,15]].map(([x,y,r])=>C(x,y,r,'url(#gC)',S(8))+C(x-r*.3,y-r*.34,r*.3,'#fffbe0')).join('')}
${O('M528 -6L546 15L528 36L510 15Z','#f2553d',6)}${P('M528 -2L528 15L513 15Z','#ffc0ae')}${C(462,13,9,'#5aaef2',S(5))}${C(594,13,9,'#5aaef2',S(5))}</g>`;
const shield=`${O('M884 196C930 232 984 246 1030 240C1038 400 1000 516 892 578C784 530 742 424 748 262C800 262 850 236 884 196Z','url(#gS)',11)}${P('M884 196C930 232 984 246 1030 240C1038 400 1000 516 892 578L889 548C978 490 1006 400 1002 268C960 268 920 254 886 228Z','#39455c','opacity=".55"')}${O('M886 232C922 260 964 272 1000 270C1002 396 974 488 891 544C812 502 778 418 780 290C820 288 856 268 886 232Z','url(#gF)',6)}${P('M886 232C856 268 820 288 780 290C778 418 812 502 891 544Z','#fff','opacity=".1"')}
<g transform="rotate(-4 890 388)">${O('M866 318H914V364H960V412H914V458H866V412H820V364H866Z','#fff6e4',7)}${P('M914 322V364H956V372H906V322ZM914 412V454H870V446H906V412Z','#d9c7a0')}</g>${L('M768 284C766 380 782 448 826 502','#fff',8,'opacity=".75"')}${C(888,212,6,'#39455c')}`;
const boss=`<defs>${RG('gB',.34,.28,.85,[[0,'#e6ff9c'],[.3,'#9ad94e'],[.68,'#3f8f38'],[1,'#174a2a']])}${RG('gG',.36,.26,.82,[[0,'#d3f57c'],[.26,'#96d54a'],[.58,'#4c9d3a'],[.84,'#236b30'],[1,'#103f26']])}${RG('gE',.5,.5,.5,[[0,'#8e2b1f'],[.55,'#3a1016'],[1,'#0f0a12']])}${RG('gI',.42,.36,.7,[[0,'#ffffff'],[.6,'#f3ead6'],[1,'#c08a5a']])}${RG('gR',.5,.5,.5,[[0,'#ffe58f',.75],[1,'#ffb14a',0]])}${G('gW',[[0,'#c6f06a'],[.5,'#6fbb40'],[1,'#2f7a34']])}${G('gC',[[0,'#fff0a0'],[.45,'#ffc53a'],[1,'#d97a14']])}${G('gD',[[0,'#ffdf7a'],[1,'#c9690f']])}${G('gS',[[0,'#f4f7fb'],[.5,'#aab6c8'],[1,'#66738c']])}${G('gF',[[0,'#4f86c6'],[1,'#173a6b']])}<clipPath id="gH"><ellipse cx="560" cy="277" rx="292" ry="268"/></clipPath></defs>
${spike}<ellipse cx="560" cy="277" rx="292" ry="268" fill="url(#gG)" ${S(11)}/><g clip-path="url(#gH)">
${pit(360,150,46,28,-38)}${pit(402,82,24,14,-30)}${pit(690,86,40,22,24)}${pit(782,176,24,30,-20)}${pit(330,372,30,42,18)}${pit(430,470,46,24,20)}${pit(716,452,40,22,-22)}${pit(586,70,18,10,0)}${pit(300,262,16,24,10)}
<path d="M268 200C262 420 420 560 600 552C760 544 850 420 858 260C900 420 800 600 560 600C330 600 220 420 268 200Z" fill="#0d3524" opacity=".5"/><ellipse cx="606" cy="500" rx="250" ry="130" fill="url(#gR)"/>${L('M362 128C404 78 462 48 536 38','#f6ffd0',12,'opacity=".7"')}${L('M328 178L340 158','#f6ffd0',12,'opacity=".7"')}${L('M838 330C824 410 776 476 706 514','#d6f58a',8,'opacity=".7"')}</g><ellipse cx="560" cy="277" rx="292" ry="268" fill="none" ${S(11)}/>
${wart(338,226,22)}${wart(372,432,30)}${wart(770,408,20)}${wart(752,118,15)}
${L('M604 296C616 316 616 330 606 346','#1b5228',8)}${L('M640 298C632 316 634 328 642 342','#1b5228',7)}${iris('gL',sockL,512,292,42,528)}${iris('gM',sockR,712,292,36,700)}
${brow('M346 170C348 128 394 118 430 146C492 196 562 246 622 276C634 286 628 318 612 320C556 302 466 264 394 216C366 214 344 200 346 170Z','M368 158C384 138 408 146 430 164C484 206 540 242 598 274')}${brow('M856 168C850 128 810 124 784 150C742 196 690 240 632 276C622 286 626 318 642 320C698 300 762 258 812 212C838 208 860 196 856 168Z','M832 152C816 142 800 152 788 166C752 206 708 242 662 272')}
${L('M520 436C560 404 640 398 702 424','#0f2a18',13)}${L('M536 450C580 424 640 420 690 440','#a8e268',5,'opacity=".6"')}${L('M508 446L522 430M712 434L700 420','#0f2a18',9)}
<g transform="translate(140 66) scale(.88)">${shield}</g>${crown}`;
/* ทีมสี่วิชา: แคปซูล (ยา) หัวใจ (A&P) เบนซีน (Orchem) สายฟ้า ATP (Biochem) */
const look=(x,y,s,m='')=>`<g transform="translate(${x} ${y}) scale(${s})"><g fill="#fff" ${S(4)}><ellipse cx="-20" cy="0" rx="14" ry="17"/><ellipse cx="20" cy="0" rx="14" ry="17"/></g><g fill="${N}"><ellipse cx="-15" cy="1" rx="7" ry="10"/><ellipse cx="25" cy="1" rx="7" ry="10"/></g><circle cx="-12" cy="-4" r="3" fill="#fff"/><circle cx="28" cy="-4" r="3" fill="#fff"/><path d="M-40 -24L-6 -13M40 -24L6 -13" ${S(8)}/>${m||`<path d="M-9 26Q4 36 18 22" fill="none" ${S(5)}/>`}</g>`;
const cape=O('M452 560C390 566 340 610 250 590C290 630 270 660 212 676C290 706 380 716 470 760L520 600Z','#1f8a86',8)+P('M452 566C420 600 380 640 300 650C340 672 420 690 468 744L500 610Z','#0f5a5e');
const hero=`${limb('M478 726L466 784M542 726L560 784',22,'#f3e3c4')}${O('M436 804C436 780 452 772 474 774L490 804ZM536 804L540 774C566 770 590 780 592 804Z','#f5b81f',7)}
<g transform="rotate(5 510 620)"><rect x="432" y="470" width="156" height="276" rx="78" fill="#fff6e4" ${S(9)}/><path d="M432 604V548A78 78 0 0 1 588 548V604Z" fill="#f2553d" ${S(8)}/><path d="M437 604V548C437 514 456 490 480 480C462 520 458 600 470 736C448 722 437 700 437 668Z" fill="${N}" opacity=".2"/><path d="M562 508C574 524 578 544 577 566" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" opacity=".85"/><path d="M577 622V676C576 694 570 708 562 718" fill="none" stroke="#ffd98a" stroke-width="8" stroke-linecap="round"/>
<path d="M430 520C480 502 540 502 590 520V546C540 528 480 528 430 546Z" fill="#f5b81f" ${S(6)}/>${look(516,574,1)}<text x="510" y="694" font-family="Mitr,sans-serif" font-weight="600" font-size="66" text-anchor="middle" fill="#f2553d">Rx</text></g>
${O('M434 526C400 520 372 534 344 520C356 544 380 552 404 550C388 566 372 566 356 566C388 584 420 572 440 548Z','#f5b81f',6)}${limb('M440 634C408 646 398 676 424 700',22,'#f2553d')}${C(428,704,19,'#fff6e4',S(6))}${limb('M578 606C616 588 622 540 612 500',24,'#f2553d')}`;
const card=`<g transform="rotate(12 606 418)"><rect x="548" y="336" width="116" height="164" rx="16" fill="#fff6e4" ${S(8)}/><rect x="560" y="348" width="92" height="140" rx="9" fill="#ffcf4a"/><path d="M618 362L576 428H602L590 476L640 404H612Z" fill="#fff" stroke="#f2553d" stroke-width="7" stroke-linejoin="round"/></g>${C(612,500,21,'#fff6e4',S(6))}`;
const knight=`${limb('M716 744L706 788M768 744L782 788',18,'#dbe9f7')}${O('M680 806C680 784 696 778 714 780L728 806ZM764 806L768 780C790 778 806 786 808 806Z','#2f86d6',6)}
${limb('M690 690C664 676 654 650 660 626',18,'#ff8496')}<g transform="rotate(-24 652 610)"><path d="M652 480V520" ${S(6)}/><rect x="632" y="520" width="40" height="150" rx="9" fill="#e9f6ff" ${S(6)}/><path d="M636 580H668V662Q668 666 664 666H640Q636 666 636 662Z" fill="#5ee0c8"/><path d="M652 670V716M630 718H674" ${S(9)}/><path d="M622 520H682" ${S(10)}/></g>
${O('M742 776C664 726 640 682 654 644C668 608 722 606 742 646C762 606 818 608 830 646C842 684 820 728 742 776Z','#ff7d90',8)}${P('M742 768C672 722 650 682 662 648C666 636 676 628 686 626C668 668 690 724 742 768Z',N,'opacity=".18"')}${O('M650 650C648 606 690 584 742 584C794 584 836 606 834 650C812 632 788 640 742 640C696 640 672 632 650 650Z','#2f86d6',7)}${O('M742 586C736 556 752 536 790 532C776 548 780 566 764 586Z','#f2553d',6)}${look(738,676,.8)}
${O('M786 676L854 664C862 716 850 760 812 786C780 768 776 720 786 676Z','#1f63ad',7)}<path d="M796 722H810L816 702L826 746L834 722H848" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
const mage=`${limb('M282 748L276 788M326 748L334 788',16,'#d8ccff')}${O('M252 806C252 786 266 780 282 782L294 806ZM320 806L324 782C342 780 356 788 358 806Z','#4b3a9c',6)}
<path d="M226 800L206 566" ${S(20)}/><path d="M226 800L206 566" stroke="#b88452" stroke-width="9" stroke-linecap="round"/><path d="M204 552L170 520M204 552L244 524" ${S(9)}/>${C(204,548,20,'#f2553d',S(6))}${C(166,516,15,'#5aaef2',S(6))}${C(248,520,15,'#ffcf4a',S(6))}
${O('M304 632L368 668V740L304 776L240 740V668Z','#8565e6',8)}${P('M304 636L244 670V738L304 772C268 744 262 676 304 636Z',N,'opacity=".22"')}${C(304,706,44,'none','stroke="#cdbdff" stroke-width="6" stroke-dasharray="16 9"')}
${O('M230 666C262 646 346 646 378 666C360 650 350 630 344 606C338 578 356 556 380 552C340 530 296 546 280 584C272 610 262 640 230 666Z','#3a2c86',7)}${P('M268 640C296 632 326 632 348 640L354 652C326 646 288 646 258 652Z','#ffcf4a')}${look(306,700,.72)}${limb('M246 724C232 716 226 706 222 694',13,'#8565e6')}`;
const atp=`<g transform="translate(14 -14)">${limb('M930 676C956 672 966 654 962 632',12,'#ffcb3d')}${limb('M846 700C826 704 820 722 832 736',12,'#ffcb3d')}${O('M878 582H956L924 656H976L858 796L876 716H822Z','#ffcb3d',8)}${P('M884 590H912L858 708H832Z','#fff3bd')}${look(894,686,.66)}</g>`;
const pill=(x,y,r,a,b,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><rect x="-46" y="-20" width="92" height="40" rx="20" fill="${b}" ${S(7)}/><path d="M0 -20H-26A20 20 0 0 0 -26 20H0Z" fill="${a}" ${S(6)}/><path d="M-28 -9H28" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/></g>`;
/* ชั้นของทีม: แสงของการ์ด, พื้น, ฝั่งขวา (A&P Biochem), ฝั่งซ้าย (Orchem กับฮีโร่) แยกกันเพื่อให้จอคอมขยับไปยืนขนาบเมนูได้ */
const glow=`<defs>${G('cG',[[0,'#24605f'],[.12,'#123f46'],[1,'#071f27']])}<radialGradient id="cL"><stop offset="0" stop-color="#fffbe0"/><stop offset=".22" stop-color="#ffe58f" stop-opacity=".9"/><stop offset=".5" stop-color="#ffb14a" stop-opacity=".22"/><stop offset="1" stop-color="#ff8a3d" stop-opacity="0"/></radialGradient></defs>${C(606,418,178,'url(#cL)')}<path d="M606 292L620 376L684 344L646 404L764 418L646 432L684 494L620 460L606 566L592 460L528 494L566 432L448 418L566 404L528 344L592 376Z" fill="#fffbe0" opacity=".9"/>`,ground=`${P('M-2400 860C-900 850 -300 838 60 800C260 776 330 790 520 786C700 782 800 790 960 812C1150 834 1350 846 1700 856V1800H-2400Z','url(#cG)',S(9))}<path d="M330 795C420 789 470 791 540 790C700 786 790 794 900 808" fill="none" stroke="#ffd98a" stroke-width="7" stroke-linecap="round" opacity=".75"/>
${pill(120,832,-14,'#2f86d6','#fff6e4',.9)}${pill(986,846,18,'#f5b81f','#fff6e4',.9)}${C(34,866,20,'#fff6e4',S(6))}<path d="M22 866H46" ${S(4)}/>`,
 right=`<ellipse cx="746" cy="812" rx="90" ry="11" fill="${N}" opacity=".35"/><ellipse cx="892" cy="812" rx="52" ry="9" fill="${N}" opacity=".35"/>${atp}${knight}`,
 left=`<ellipse cx="300" cy="810" rx="80" ry="11" fill="${N}" opacity=".35"/><ellipse cx="516" cy="812" rx="112" ry="13" fill="${N}" opacity=".35"/>${cape}<g class="al mg">${mage}</g>${hero}${card}`;
const bits=[[150,560,30,'#f2553d','#fff6e4',.8],[916,492,-36,'#5aaef2','#fff6e4',.72],[176,322,-58,'#8565e6','#fff6e4',.66],[975,322,24,'#f5b81f','#fff6e4',.66]].map((a,i)=>`<g class="b${i}">${pill(...a)}</g>`).join('')+[[330,420,6],[470,250,5],[700,250,7],[860,420,5],[240,640,5],[706,590,5],[760,520,5],[430,470,4]].map(([x,y,r])=>`<path d="M${x} ${y-r*2.6}L${x+r*.7} ${y-r*.7}L${x+r*2.6} ${y}L${x+r*.7} ${y+r*.7}L${x} ${y+r*2.6}L${x-r*.7} ${y+r*.7}L${x-r*2.6} ${y}L${x-r*.7} ${y-r*.7}Z" fill="#fff3bd"/>`).join('');
const lay=(k,s)=>`<svg class="${k}" viewBox="0 0 1000 900">${s}</svg>`;
const rays=`<defs><radialGradient id="cR" gradientUnits="userSpaceOnUse" cx="606" cy="418" r="1300"><stop offset=".08" stop-color="#ffe58f" stop-opacity=".26"/><stop offset="1" stop-color="#ffe58f" stop-opacity="0"/></radialGradient></defs><path fill="url(#cR)" d="${[[12,5],[30,3],[49,9],[71,4],[96,7],[120,3],[139,9],[166,5],[189,4],[211,9],[234,3],[255,7],[279,4],[300,8],[325,3],[346,7]].map(([a,w])=>'M606 418'+[a,a+w].map(d=>`L${(606+1300*Math.cos(d*Math.PI/180)).toFixed(0)} ${(418+1300*Math.sin(d*Math.PI/180)).toFixed(0)}`).join('')+'Z').join('')}"/>`;
ART.scene=`<div class="cv" aria-hidden="true"><div class="stage"><i class="sky"></i>${lay('ly',rays)}${lay('ly boss',boss)}${lay('ly tl',glow)}${lay('ly',ground)}${lay('ly tr al',right)}${lay('ly tl',left)}${lay('ly bits',bits)}</div></div>`;
/* โลโก้ตัวอักษร: ซ้อนเงา ขอบหมึก ขอบครีม และสีทอง */
const word=(x,y,z,s,k)=>`<text x="${x}" y="${y}" font-size="${z}" ${k}>${s}</text>`,two=k=>word(20,196,186,'ศึกการ์ด',k)+word(196,410,226,'เภสัช',k);
ART.logo=`<svg class="logo" viewBox="0 0 870 520" aria-hidden="true"><defs>${G('lG',[[0,'#fffbe6'],[.5,'#ffdf7a'],[1,'#ff9f2e']])}</defs><g transform="translate(10 44) rotate(-4 400 240) skewX(-7)" font-family="Mitr,'IBM Plex Sans Thai Looped',sans-serif" font-weight="600" stroke-linejoin="round" paint-order="stroke"><path d="M-6 330L190 262L172 316L700 300L640 352L880 330L560 442L596 396L90 432L128 380Z" fill="#f2553d" stroke="${N}" stroke-width="14"/><g transform="translate(5 15)">${two(`fill="${N}" stroke="${N}" stroke-width="42"`)}</g>${two(`fill="${N}" stroke="${N}" stroke-width="38"`)}${two('fill="#f2553d" stroke="#f2553d" stroke-width="18"')}${two('fill="url(#lG)" stroke="#fffbe6" stroke-width="0"')}</g></svg>`}
/* ---------- ตัวละครยา ---------- วาดจากบรรทัดสั้นๆ ใน art.json (ต้นทาง src/card-game/drug-art.txt) ช่องภาพ 120×120
   วงแหวนและหมู่ฟังก์ชันมาจากโครงสร้างจริงของยา กลายเป็นเครื่องประดับผม ตราบนอก โล่ และของในมือ */
{const I='#22333b',W='#fffdf6',S=(w=2.6)=>`stroke="${I}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`,
 p=(d,f='none',w=2.6,x='')=>`<path d="${d}" fill="${f}" ${S(w)} ${x}/>`,q=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,
 l=(d,c=I,w=2.6,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`,
 c=(x,y,r,f,w=2.6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${w?S(w):''}/>`,e=(x,y,a,b,f,w=2.6,x2='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${w?S(w):''} ${x2}/>`,
 r=(x,y,w,h,a,f,s=2.6,x2='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${a}" fill="${f}" ${s?S(s):''} ${x2}/>`,
 g=(x,y,b,a=0,s=1)=>`<g transform="translate(${x} ${y})${a?` rotate(${a})`:''}${s!==1?` scale(${s})`:''}">${b}</g>`,
 SUB='₀₁₂₃₄₅₆₇₈₉',n1=x=>+x.toFixed(1),
 /* ตัวหนังสือบนของ: ย่อเองเมื่อยาว */
 t=(x,y,s,z=8,f=I,m=99)=>{const k=Math.min(1,m/tw(s,z));return `<text x="${x}" y="${n1(y+z*k*.36)}" font-size="${n1(z*k)}" font-weight="700" fill="${f}" text-anchor="middle" font-family="Mitr,sans-serif">${s}</text>`},
 tw=(s,z)=>[...String(s)].reduce((a,h)=>a+(/[il.,'1₂₃₄\u0e31\u0e34-\u0e3a\u0e47-\u0e4e]/.test(h)?(h>='₀'?.52:h>'\u0e00'?0:.42):/[MWm%]/.test(h)?.92:/[⁺⁻]/.test(h)?.56:/[A-Z]/.test(h)?.78:.62),0)*z,
 to=(x,y,s,z,m=99)=>t(x,y,s,z,I,m).replace('<text ','<text stroke="#fffdf6" stroke-width="3" stroke-linejoin="round" paint-order="stroke" '),
 hx=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),mix=(a,b,k)=>{const A=hx(a),B=hx(b);return '#'+A.map((v,i)=>Math.round(v*(1-k)+B[i]*k).toString(16).padStart(2,'0')).join('')},
 lum=s=>{const [a,b,d]=hx(s);return (a*.3+b*.59+d*.11)/255};
/* สี */
const COL={r:'#f2553d',o:'#ff9a4d',y:'#ffcb3d',g:'#58bf7a',t:'#2fb6a8',b:'#5aaef2',n:'#3d5a9e',v:'#a48cf5',p:'#ff9db5',w:'#fffdf6',k:'#45525e',s:'#c3d0dc',d:'#8a5a44',e:'#f4dcb6'},
 HAIR={k:'#3a3f4c',d:'#7a4a32',o:'#d9793a',y:'#f6c95a',r:'#d2483a',s:'#aab6c4',w:'#eef2f5',p:'#f48fb1',b:'#4f7fd6',g:'#4fa86a',v:'#8a6ad8',t:'#2f9d95'},SKIN=['#ffe3cb','#fbd2b0','#eab98e','#c98f63'],
 ATOM={Cl:'#7ddc8c',F:'#a6e8f5',Br:'#e09a5c',I:'#c79af0',S:'#ffd84f',O:'#ff8f7d',OH:'#ff8f7d',N:'#9cc4ff',NH:'#9cc4ff',P:'#ffb35c',Fe:'#d98a5b',Ca:'#e9e4d8',Mg:'#bfe6a8',K:'#c9b3ff',Na:'#ffe08a',Zn:'#cfd8e3',Al:'#d5dbe2',Pt:'#dfe6ee',Co:'#ff9fb8',Li:'#d9dde6'},
 atc=s=>{const k=String(s).replace(/[⁺⁻²³₂₃₄0-9+]/g,'');return ATOM[k]||(/^(NH|N)/.test(k)?ATOM.N:/^(O|CO|HO)/.test(k)?ATOM.O:/^S/.test(k)?ATOM.S:/^P/.test(k)?ATOM.P:/^CF/.test(k)?ATOM.F:W)};
/* ---------- วงแหวน ---------- "6a 0:5(N90) ~30:6a+Cl@0": เลข = จำนวนอะตอมในวง a = aromatic r = หมุนครึ่งมุม · "มุม:" ใช้ขอบร่วมกับวงก่อนหน้า "~มุม:" ต่อด้วยพันธะเดี่ยว
   (N90) = อะตอมในวงที่มุมนั้น · +OH@90 หมู่แทนที่ · =O@90 พันธะคู่ · +z3@0 สายโซ่ 3 พันธะ · มุม 0 = ขวา 90 = ลง */
const D=Math.PI/180,RC={},ring=(code,w,h,f,o={})=>{const key=[code,w,h,f,o.fs,o.x].join();if(RC[key])return RC[key];
 const R=[],L=[],T=[],near=(v,a,C)=>{let b=0,m=9;v.forEach((q,i)=>{let d=Math.abs(Math.atan2(q[1]-C[1],q[0]-C[0])-a*D)%(2*Math.PI);d=Math.min(d,2*Math.PI-d);if(d<m-1e-6)m=d,b=i});return b},
  poly=(n,C,a0)=>{const q=.5/Math.sin(Math.PI/n);return [...Array(n)].map((_,i)=>[C[0]+q*Math.cos(a0+i*2*Math.PI/n),C[1]+q*Math.sin(a0+i*2*Math.PI/n)])};
 for(const k of code.trim().split(/\s+/)){const m=k.match(/^(~)?(?:(-?\d+)(?:\^(\d+))?:)?(\d+)([ar]*)(.*)$/);if(!m)throw Error('วง '+k);const n=+m[4],ap=.5/Math.tan(Math.PI/n),rc=.5/Math.sin(Math.PI/n);let P,C;
  const pr=m[3]?R[m[3]-1]:R[R.length-1];
  if(!R.length){C=[0,0];P=poly(n,C,-Math.PI/2+(n===4?Math.PI/4:0)+(/r/.test(m[5])?Math.PI/n:0))}
  else if(m[1]){const v=pr.P[near(pr.P,+(m[2]||0),pr.C)],d=Math.atan2(v[1]-pr.C[1],v[0]-pr.C[0]),s=[v[0]+Math.cos(d)*.9,v[1]+Math.sin(d)*.9];L.push([v,s]);C=[s[0]+Math.cos(d)*rc,s[1]+Math.sin(d)*rc];P=poly(n,C,d+Math.PI)}
  else{const E=pr.P.map((v,i)=>{const u=pr.P[(i+1)%pr.P.length];return [(v[0]+u[0])/2,(v[1]+u[1])/2]}),i=near(E,+(m[2]||0),pr.C),d=Math.atan2(E[i][1]-pr.C[1],E[i][0]-pr.C[0]);C=[E[i][0]+Math.cos(d)*ap,E[i][1]+Math.sin(d)*ap];P=poly(n,C,d+Math.PI+Math.PI/n)}
  const q=R[R.push({P,C,ar:/a/.test(m[5]),ap})-1];
  const br=m[6].match(/!(\w+)@(-?\d+)@(-?\d+)/);if(br){const o=[C[0],C[1]-.1];for(const a of [br[2],br[3]])L.push([P[near(P,+a,C)],o,1]);T.push([o,br[1],1]);m[6]=m[6].replace(br[0],'')}
  const at=m[6].match(/\(([^)]*)\)/);if(at)for(const s of at[1].split(',')){const z=s.match(/^([A-Za-z⁺]+?)(-?\d+)$/);T.push([P[near(P,+z[2],C)],z[1],1])}
  for(const s of m[6].replace(/\([^)]*\)/,'').matchAll(/([+=])([^@]+)@(-?\d+)/g)){const v=P[near(P,+s[3],C)],d=Math.atan2(v[1]-C[1],v[0]-C[0]),u=[Math.cos(d),Math.sin(d)],z=s[2].match(/^z(\d)(.*)$/);
   if(z){let a=v;const N=+z[1],dx=Math.abs(u[0])<.35?u:[Math.sign(u[0])*.87,0],nx=[-dx[1],dx[0]];for(let i=1;i<=N;i++){const b=[v[0]+dx[0]*i*(dx===u?.87:1)+nx[0]*(i%2?-.5:0),v[1]+dx[1]*i*.87+(dx===u?nx[1]*(i%2?-.5:0):(i%2?-.5:0))];L.push([a,b]);a=b}if(z[2])T.push([a,z[2],0])}
   else{const b=[v[0]+u[0]*1.02,v[1]+u[1]*1.02],b2=[v[0]+u[0]*.72,v[1]+u[1]*.72];if(s[1]==='='){const k=[-u[1]*.13,u[0]*.13];for(const j of [1,-1])L.push([[v[0]+k[0]*j,v[1]+k[1]*j],[b2[0]+k[0]*j,b2[1]+k[1]*j]])}else L.push([v,b2]);T.push([b,s[2],0])}}}
 const X=[],Y=[],F0=o.fs||6.4;let fs=F0;const push=(a,m=0)=>{X.push([a[0],m]);Y.push([a[1],m])};R.forEach(q=>q.P.forEach(a=>push(a,.2)));L.forEach(a=>a.slice(0,2).forEach(b=>push(b,.16)));T.forEach(([a,s,i])=>push(a,i||s.length<3?.6:.34*Math.max(1.2,s.length)));
 let s=o.x||9;const ext=(A)=>{let lo=1e9,hi=-1e9;for(const [v,m] of A){lo=Math.min(lo,v*s-m*fs);hi=Math.max(hi,v*s+m*fs)}return [lo,hi]};for(let i=0;i<40;i++){fs=Math.min(F0,Math.max(3.9,s*1.08));const a=ext(X),b=ext(Y);if(a[1]-a[0]<=w&&b[1]-b[0]<=h)break;s*=.95}
 const a=ext(X),b=ext(Y),ox=(a[0]+a[1])/2,oy=(b[0]+b[1])/2,F=v=>n1(v[0]*s-ox)+' '+n1(v[1]*s-oy),sw=Math.max(1.5,Math.min(2.3,s*.26));
 const ln=q=>L.filter(a=>!!a[2]===q).map(a=>l('M'+F(a[0])+'L'+F(a[1]),I,sw)).join('');return RC[key]=ln(false)+R.map(q=>p('M'+q.P.map(F).join('L')+'Z',f,sw)+(q.P.length>11?(j=>p('M'+q.P.map(v=>F([q.C[0]+(v[0]-q.C[0])*j,q.C[1]+(v[1]-q.C[1])*j])).join('L')+'Z',W,sw)+t(...F(q.C).split(' ').map(Number),q.P.length,9.6))(.66):'')+(q.ar?c(...F(q.C).split(' '),n1(q.ap*s*.56),'none',sw*.72):'')).join('')+ln(true)+T.map(([a,x,i])=>{const [u,v]=F(a).split(' ').map(Number);return i||x.length<3?c(u,v,fs*.58,atc(x),sw*.8)+t(u,v,x,fs*(x.length>1?.72:.95)):to(u,v,x,fs)}).join('')};
/* ---------- ของในมือ ---------- มืออยู่ที่ (0,0) s = ด้าน (-1 ซ้าย 1 ขวา) a = ตัวหนังสือหรือวง m สีหลัก d สีเข้ม k สีอ่อน · [วาด, ชื่อไทย, 1 = บังมือ] */
const isR=a=>/^\d+[ar]*[\s(+=!]|^\d+[ar]*$|\s/.test(a)&&/^\d/.test(a)&&!/%|h$|°/.test(a),lab=(x,y,a,w,h,z,f,o)=>!a?'':isR(a)?g(x,y,ring(a,w,h,f||W,o)):t(x,y,a,z,I,w);
const HT='M0 9C-15 -2 -12 -13 -5 -12C-2 -12 0 -9 0 -7C0 -9 2 -12 5 -12C12 -13 15 -2 0 9Z',DR='M0 -14C6 -5 10 0 10 5A10 10 0 0 1 -10 5C-10 0 -6 -5 0 -14Z',
 IT={
 sword:[(a,s)=>g(0,0,p('M-4 -8H4V-38L0 -45L-4 -38Z','#e6eef5')+r(-8,-9,16,4.4,2,COL.y,2.2)+r(-2,-6,4,11,2,COL.d,2)+`<g transform="translate(0 -23) rotate(-90)">${t(0,0,a||'',7.4,'#b5361f',27)}</g>`,s*16),'ดาบ'],
 dagger:[(a,s)=>g(0,0,p('M-3.5 -7H3.5V-25L0 -31L-3.5 -25Z','#e6eef5',2.2)+r(-6.5,-8,13,3.6,1.8,COL.y,2)+r(-1.8,-5,3.6,9,1.8,COL.d,1.8),s*18),'มีดสั้น'],
 staff:[(a,s,m,d,k)=>l('M0 16V-18',I,5.4)+l('M0 16V-18',COL.d,2.6)+(isR(a)?g(0,-29,ring(a,31,25,k)):c(0,-28,10,atc(a))+t(0,-28,a,8.4,I,17)),'ไม้เท้า'],
 spear:[(a,s)=>g(0,0,l('M0 18V-26',I,5)+l('M0 18V-26',COL.d,2.3)+p('M0 -44L6 -30L0 -25L-6 -30Z','#e6eef5',2.2),s*10),'หอก'],
 shield:[(a,s,m,d,k)=>p('M0 -19Q8 -14 15 -15V1Q14 13 0 19Q-14 13 -15 1V-15Q-8 -14 0 -19Z',mix(m,'#ffffff',.25))+p('M0 -14Q6 -10.5 11 -11V1Q10 10 0 14Q-10 10 -11 1V-11Q-6 -10.5 0 -14Z',W,1.4)+lab(0,-.5,a,isR(a)?21:19,18,9.5,mix(m,'#ffffff',.55),{fs:5.4}),'โล่',1],
 orb:[(a)=>c(0,-13,10,atc(a))+l('M-5.5 -16.5Q-4 -19.5 -1 -20',W,1.8)+t(0,-12.6,a,a.length>2?7.6:9.5,I,16),'ลูกแก้ว'],
 flag:[(a,s,m,d,k)=>l('M0 14V-36',I,4.6)+l('M0 14V-36',COL.e,2)+p(`M${s*1.5} -36Q${s*11} -40 ${s*17} -34T${s*26} -34V-17Q${s*20} -14 ${s*14} -18T${s*1.5} -18Z`,k)+lab(s*13.5,-26.6,a,20,14,8,W),'ธง'],
 sign:[(a,s,m,d,k)=>l('M0 8V-12',I,4.6)+l('M0 8V-12',COL.e,2)+r(-15,-31,30,19,4,W)+lab(0,-21.5,a,25,15,8.6,k),'ป้าย'],
 book:[(a,s,m,d,k)=>p('M-15 -20Q-7 -24 0 -19Q7 -24 15 -20V-2Q7 -6 0 -1Q-7 -6 -15 -2Z',W)+l('M0 -19V-1',I,1.8)+lab(0,-12,a,25,13,8,k),'หนังสือ'],
 clock:[(a)=>{const y=a?-22:-14,w=a?Math.max(15,Math.min(25,tw(a,7)+6)):0;return c(0,y,11.4,W)+l(`M0 ${y-6.6}V${y}L4.6 ${y+2.6}`,I,2.2)+(a?r(-w/2,-14.4,w,9.6,4.6,COL.y,1.8)+t(0,-9.6,a,7,I,w-4):'')},'นาฬิกา'],
 key:[(a,s)=>g(0,0,c(0,2,6.4,COL.y)+c(0,2,2.2,W,1.6)+p('M-2.2 -4H2.2V-34H-2.2Z',COL.y,2.2)+p('M2.2 -33H8.5V-28.5H5.6V-25.5H8.5V-21H2.2Z',COL.y,2.2)+(a?`<g transform="translate(-7.5 -19) rotate(-90)">${to(0,-.6,a,7.2,31)}</g>`:''),s*14),'กุญแจ'],
 lock:[(a)=>g(0,-4,l('M-5.5 -14V-20A5.5 5.5 0 0 1 5.5 -20V-14',I,6)+l('M-5.5 -14V-20A5.5 5.5 0 0 1 5.5 -20V-14',COL.s,2.4)+r(-12,-15,24,15,4,COL.y)+t(0,-7.8,a||'●',a?8:6,I,20)),'แม่กุญแจ'],
 drip:[(a)=>r(-4,-32,8,7,2,COL.s,2)+r(-8.5,-26,17,26,5,W)+r(-7,-13,14,11.6,3,COL.b,0)+t(0,-17,a||'',7,I,14)+p('M-3.2 0H3.2L0 5Z',W,2),'ขวดหยอด',1],
 drop:[(a)=>g(0,-14,p(DR,COL.b)+l('M-5 4Q-5 8 -1.5 10',W,1.8)+t(0,4.6,a||'',8,I,15)),'หยดน้ำ'],
 blood:[(a)=>g(0,-14,p(DR,COL.r)+l('M-5 4Q-5 8 -1.5 10',W,1.8)+t(0,4.6,a||'',8,W,15)),'หยดเลือด'],
 eyedrop:[(a,s,m,d,k)=>g(0,-14,p('M-3 -14H3V-7H-3Z',W,2)+r(-5.5,-20,11,7,2.5,m,2)+p('M-8.5 -2Q-8.5 -7 -4 -7H4Q8.5 -7 8.5 -2V13Q8.5 16 5.5 16H-5.5Q-8.5 16 -8.5 13Z',W)+r(-7,0,14,10,1,k,0)+t(0,5,a||'',7.2,I,14),s*10),'ขวดยาหยอดตา',1],
 tube:[(a,s,m,d,k)=>g(0,-10,p('M-9 -17H9L6.5 11H-6.5Z',W)+p('M-9.6 -20H9.6V-15.5H-9.6Z',k,2)+r(-4.6,11,9.2,6,1.6,m,2.2)+t(0,-3,a||'',7.4,I,13),s*12),'หลอดครีม',1],
 inhaler:[(a,s,m,d,k)=>p(`M${-s*5} -28H${s*5}V-10H${-s*5}Z`,'#e6eef5')+p(`M${-s*7} -14H${s*7}V4H${s*15}V13H${-s*7}Z`,m)+t(0,-4.6,a||'',6.4,W,12),'เครื่องพ่นยา',1],
 iv:[(a)=>l('M0 -32V-28',I,2.4)+p('M-8.5 -28H8.5Q10.5 -28 10.5 -26V-9Q10.5 -5 5 -3H-5Q-10.5 -5 -10.5 -9V-26Q-10.5 -28 -8.5 -28Z',W)+q('M-9 -16H9V-9Q9 -6 4.6 -4.3H-4.6Q-9 -6 -9 -9Z','#a9dcf7')+t(0,-20.5,a||'IV',7.4,I,16)+l('M0 -3V12',I,2),'ถุงน้ำเกลือ'],
 syringe:[(a,s)=>g(0,0,l('M0 -30V-40',I,2)+r(-5,-30,10,26,2,W)+r(-4,-19,8,14,1,COL.p,0)+l('M0 -4V6M-5 6H5M-7 -4H7',I,2.4)+t(0,-23.5,a||'',5.6,I,8.6),s*18),'เข็มฉีดยา'],
 vial:[(a,s,m,d,k)=>r(-6.5,-27,13,6,2,m,2.2)+r(-9,-21,18,23,4,W)+r(-7.4,-8,14.8,8.4,2,k,0)+t(0,-12.6,a||'',7.2,I,15),'ขวดยา',1],
 jar:[(a,s,m,d,k)=>r(-9,-26,18,6,2.5,m,2.2)+p('M-10 -20H10V-3Q10 1 6 1H-6Q-10 1 -10 -3Z',W)+t(0,-10,a||'',7.6,I,17),'กระปุก',1],
 pill:[(a,s,m,d,k)=>g(0,-12,r(-6,-13,12,26,6,W)+p('M-6 0H6V7A6 6 0 0 1 -6 7Z',m)+t(0,-5,a||'',5.6,I,10),s*24),'แคปซูล'],
 tablet:[(a,s,m,d,k)=>e(0,-10,12,9,k)+l('M-7 -10H7',I,1.6)+t(0,-14,a||'',5.6,I,16),'เม็ดยา'],
 heart:[(a)=>g(0,-12,p(HT,COL.r)+(a?t(0,-3,a,8,W,16):l('M-7 -5Q-6 -9 -3.5 -9',W,1.8))),'หัวใจ'],
 brain:[()=>g(0,-12,p('M0 -9C2 -13 10 -13 11 -7C15 -5 15 1 12 4C12 8 7 10 4 8C2 11 -2 11 -4 8C-7 10 -12 8 -12 4C-15 1 -15 -5 -11 -7C-10 -13 -2 -13 0 -9Z',COL.p)+l('M0 -9V7M-8 -4Q-4 -4 -5 1M8 -4Q4 -4 5 1',I,1.6)),'สมอง'],
 bone:[(a,s)=>g(0,-12,p('M-5 -10A4 4 0 0 1 0 -12A4 4 0 0 1 5 -10A3.6 3.6 0 0 1 2.6 -5V5A3.6 3.6 0 0 1 5 10A4 4 0 0 1 0 12A4 4 0 0 1 -5 10A3.6 3.6 0 0 1 -2.6 5V-5A3.6 3.6 0 0 1 -5 -10Z',W),s*22,1.15),'กระดูก'],
 bladder:[(a,s,m,d,k)=>p('M-11 -18Q-13 -27 0 -27Q13 -27 11 -18Q10 -8 3 -5V2H-3V-5Q-10 -8 -11 -18Z',COL.p)+q('M-9.2 -15H9.2Q7.6 -9 2 -6.6H-2Q-7.6 -9 -9.2 -15Z',COL.y)+t(0,-20.6,a||'',6.6,I,16),'กระเพาะปัสสาวะ'],
 stomach:[()=>g(0,-12,p('M-3 -13H3V-7Q12 -11 13 0Q13 11 1 12Q-5 12 -9 10L-11 14L-14 11Q-12 5 -6 5Q0 5 -1 -1Q-3 -6 -3 -13Z',COL.p)),'กระเพาะ'],
 lung:[()=>g(0,-12,l('M0 -14V-4',I,5)+l('M0 -14V-4',COL.b,2)+p('M-2 -6Q-12 -10 -13 5Q-13 12 -7 11Q-2 10 -2 4Z',COL.p)+p('M2 -6Q12 -10 13 5Q13 12 7 11Q2 10 2 4Z',COL.p)),'ปอด'],
 liver:[(a)=>g(0,-11,p('M-14 -3Q-12 -10 0 -10Q13 -11 15 -4Q14 1 7 3Q2 9 -6 10Q-14 9 -14 -3Z','#b0604a')+t(-1,-1,a||'',6.6,W,18)),'ตับ'],
 kidney:[(a)=>g(0,-12,p('M3 -12C13 -13 15 2 11 8C8 13 -1 13 -4 8C-6 4 -1 2 -2 -1C-3 -4 -7 -5 -6 -8C-5 -11 -1 -12 3 -12Z','#b0604a')+t(5,-1,a||'',6,W,11)),'ไต'],
 eye:[(a,s,m)=>g(0,-12,p('M-14 0Q0 -15 14 0Q0 15 -14 0Z',W)+c(0,0,6.4,m,2)+c(0,0,2.8,I,0)+c(2,-2,1.4,W,0)),'ดวงตา'],
 womb:[()=>g(0,-12,p('M-3 11V4Q-8 0 -8 -5Q-13 -6 -14 -11Q-6 -11 0 -8Q6 -11 14 -11Q13 -6 8 -5Q8 0 3 4V11Z',COL.p)+c(-14,-8,3,COL.y,1.8)+c(14,-8,3,COL.y,1.8)),'มดลูก'],
 egg:[(a)=>c(0,-12,10.5,COL.y)+c(0,-12,4.6,COL.o,1.8)+l('M-6 -17Q-4 -19 -2 -19.5',W,1.6)+(a?t(0,2,a,6,I,18):''),'ไข่ตก'],
 gut:[()=>g(0,-12,l('M-8 9V-7Q-8 -10 -5 -10H5Q8 -10 8 -7V5Q8 9 3 8',I,9)+l('M-8 9V-7Q-8 -10 -5 -10H5Q8 -10 8 -7V5Q8 9 3 8',COL.p,4.6)),'ลำไส้'],
 thy:[()=>g(0,-12,p('M0 2C-2 -6 -9 -14 -12 -8C-15 2 -12 11 -7 11C-3 11 -2 6 0 5C2 6 3 11 7 11C12 11 15 2 12 -8C9 -14 2 -6 0 2Z',COL.r)),'ต่อม thyroid'],
 cell:[(a)=>g(0,-12,e(0,0,12,9,COL.r)+e(0,0,5.6,3.6,'#ffb3a3',1.6)+(a?t(0,13.5,a,6,I,20):'')),'เม็ดเลือดแดง'],
 plate:[()=>g(0,-12,p('M-11 2Q-13 -6 -5 -8Q2 -13 8 -7Q14 -2 9 5Q3 11 -4 8Q-10 8 -11 2Z','#ffd9a8')+c(-3,-1,1.8,COL.r,0)+c(3,-3,1.8,COL.r,0)+c(2,4,1.8,COL.r,0)),'เกล็ดเลือด'],
 virus:[(a,s,m)=>g(0,-12,[0,45,90,135,180,225,270,315].map(i=>l(`M0 0L${n1(Math.cos(i*D)*12)} ${n1(Math.sin(i*D)*12)}`,I,2.4)+c(n1(Math.cos(i*D)*12),n1(Math.sin(i*D)*12),1.9,COL.g,1.6)).join('')+c(0,0,8,COL.g)),'ไวรัส'],
 germ:[()=>g(0,-12,r(-11,-6,22,12,6,COL.g)+l('M-6 -6L-8 -11M1 -6V-11M7 -6L9 -11M-6 6L-8 11M1 6V11M7 6L9 11',I,2)+c(-3,-1,1.3,I,0)+c(3,-1,1.3,I,0)),'แบคทีเรีย'],
 worm:[()=>g(0,-10,l('M-11 6Q-6 -8 0 1T11 -5',I,8.4)+l('M-11 6Q-6 -8 0 1T11 -5',COL.p,4.2)+c(10.5,-5.6,1.2,I,0)),'พยาธิ'],
 mite:[()=>g(0,-11,l('M-7 -4L-13 -8M-8 1H-14M-7 5L-12 9M7 -4L13 -8M8 1H14M7 5L12 9',I,2.2)+e(0,0,8.4,7.6,'#d9a07a')+c(-2.6,-2,1.3,I,0)+c(2.6,-2,1.3,I,0)),'ตัวไร'],
 mush:[()=>g(0,-12,p('M-4 0H4L5 11H-5Z',W)+p('M-13 1Q-12 -12 0 -12Q12 -12 13 1Z',COL.o)+c(-5,-5,2.2,W,0)+c(4,-7,1.8,W,0)),'เชื้อรา'],
 sun:[()=>g(0,-13,[...Array(8)].map((_,i)=>l(`M${n1(Math.cos(i*45*D)*9.5)} ${n1(Math.sin(i*45*D)*9.5)}L${n1(Math.cos(i*45*D)*13.5)} ${n1(Math.sin(i*45*D)*13.5)}`,COL.o,3)).join('')+c(0,0,8,COL.y)),'พระอาทิตย์'],
 moon:[(a,s)=>g(0,-13,p('M4 -12A12 12 0 1 0 11 6A10 10 0 0 1 4 -12Z',COL.y)),'พระจันทร์'],
 leaf:[(a,s,m)=>g(0,-12,p('M-9 10Q-14 -10 11 -13Q14 9 -6 8Z',COL.g)+l('M-9 11Q-3 0 6 -7',I,1.8),s>0?0:-70),'ใบไม้'],
 flower:[(a,s,m,d,k)=>l('M0 12V-10',I,4)+l('M0 12V-10',COL.g,1.8)+[0,72,144,216,288].map(i=>g(0,-18,e(0,-6.4,4.4,6,a&&COL[a]||m,2),i)).join('')+c(0,-18,4,COL.y,2),'ดอกไม้'],
 poppy:[()=>l('M0 12V-10',I,4)+l('M0 12V-10',COL.g,1.8)+p('M0 -8Q-13 -8 -12 -19Q-6 -24 0 -20Q6 -24 12 -19Q13 -8 0 -8Z',COL.r)+c(0,-13,3.4,I,0),'ดอกฝิ่น'],
 berry:[()=>l('M0 -8L-6 -22M0 -8L7 -20',COL.g,2.4)+p('M-6 -22Q2 -28 8 -20Q0 -18 -6 -22Z',COL.g,2)+c(-4,-6,6,'#3b3552')+c(6,-7,6,'#3b3552')+c(-6,-8,1.3,W,0)+c(4,-9,1.3,W,0),'ลูก belladonna'],
 cup:[(a,s,m)=>p('M-10 -15H8V-4Q8 2 2 2H-4Q-10 2 -10 -4Z',W)+l('M8 -12Q15 -12 14 -7Q13 -3 8 -4',I,2.4)+q('M-8.4 -12H6.6V-9.6H-8.4Z',COL.d)+l('M-5 -19Q-7 -22 -4 -25M2 -19Q0 -22 3 -25',COL.s,2)+t(-1,-4.6,a||'',5.6,I,14),'ถ้วยชา',1],
 milk:[(a)=>p('M-8 -17L-4 -23H4L8 -17V2H-8Z',W)+q('M-6.7 -11H6.7V-2H-6.7Z',COL.b)+t(0,-6.4,a||'',6.4,W,12),'กล่องนม',1],
 glass:[(a)=>p('M-7 -20H7L5 2H-5Z','#dff3ff')+q('M-5.9 -12H5.9L4.3 .6H-4.3Z',COL.o)+t(0,-6,a||'',6,I,10),'แก้วน้ำ',1],
 wine:[()=>p('M-7 -26H7Q8 -13 0 -12Q-8 -13 -7 -26Z','#e9f6ff')+q('M-5.9 -20H5.9Q5 -14 0 -13.4Q-5 -14 -5.9 -20Z','#c9405a')+l('M0 -12V0M-5 1H5',I,2.4),'แก้วเหล้า'],
 apple:[()=>g(0,-11,p('M0 -7C-4 -11 -12 -8 -11 1C-10 9 -4 12 0 9C4 12 10 9 11 1C12 -8 4 -11 0 -7Z',COL.r)+l('M0 -7V-12',I,2)+p('M1 -10Q6 -15 9 -12Q6 -8 1 -10Z',COL.g,1.6)),'แอปเปิล'],
 orange:[(a)=>g(0,-12,c(0,0,11,a?COL[a]:COL.o)+c(0,0,8,W,0)+[0,60,120,180,240,300].map(i=>g(0,0,p('M0 -1.6L-3 -6.6Q0 -8 3 -6.6Z',a?COL[a]:COL.o,.1),i)).join('')),'ผลส้ม'],
 candy:[(a,s,m,d,k)=>l('M0 12V-8',I,3.6)+l('M0 12V-8',W,1.5)+g(0,-18,isR(a||'')?ring(a,25,23,k):ring('6(O-30)',24,22,k)),'อมยิ้มน้ำตาล'],
 fish:[()=>g(0,-11,p('M-13 -6L-6 0L-13 6Q-15 0 -13 -6Z',COL.b)+p('M-8 0Q0 -10 12 0Q0 10 -8 0Z',COL.b)+c(6,-1.4,1.4,I,0)),'ปลา'],
 shell:[()=>g(0,-11,p('M0 9L-13 -2Q-9 -12 0 -12Q9 -12 13 -2Z',W)+l('M0 8V-11M-1 8L-8 -8M1 8L8 -8',I,1.6)),'เปลือกหอย'],
 rock:[(a)=>g(0,-10,p('M-12 8L-10 -5L-2 -11L8 -8L13 3L10 8Z','#aab3bd')+l('M-2 -11L1 -2L10 -1M1 -2L-4 8',I,1.5)+t(0,2,a||'',7,I,18)),'ก้อนหิน'],
 stone:[()=>g(0,-11,p('M-10 6L-11 -3L-4 -10L6 -9L11 -1L8 8L-2 10Z','#c9a77a')+l('M-4 -10L-1 -2L8 0M-1 -2L-4 8',I,1.5)),'ก้อนนิ่ว'],
 crystal:[(a,s,m,d,k)=>g(0,-13,p('M0 -14L9 -5L6 11H-6L-9 -5Z',k)+l('M0 -14L-3 -4L-6 11M0 -14L3 -4L6 11M-9 -5L-3 -4H3L9 -5',I,1.3)+t(0,4,a||'',6,I,12)),'ผลึก'],
 bow:[(a,s,m)=>g(0,-11,p('M0 0L-13 -8Q-15 0 -13 8Z',COL.p)+p('M0 0L13 -8Q15 0 13 8Z',COL.p)+c(0,0,4,COL.r,2.2)),'โบ'],
 gift:[(a)=>r(-10,-15,20,16,2,COL.y)+q('M-2 -14H2V0H-2Z',COL.r)+r(-12,-19,24,6,2,COL.r,2.2)+l('M0 -19Q-9 -28 -8 -20M0 -19Q9 -28 8 -20',I,2.2),'กล่องของขวัญ',1],
 rope:[(a,s,m,d,k)=>g(0,-10,[-7,0,7].map(x=>l(`M${x} 12V-16`,I,6.4)+l(`M${x} 12V-16`,k,3)+l(`M${x-1.4} 8L${x+1.4} 5M${x-1.4} 1L${x+1.4} -2M${x-1.4} -6L${x+1.4} -9`,I,1.2)).join('')),'มัด microtubule'],
 anchor:[()=>g(0,-12,c(0,-9,3.4,'none',2.8)+l('M0 -5V10M-6 -1H6M-10 3Q-9 11 0 11Q9 11 10 3',I,3.4)),'สมอเรือ'],
 bell:[()=>g(0,-12,p('M-9 7Q-7 4 -7 -2Q-7 -11 0 -11Q7 -11 7 -2Q7 4 9 7Z',COL.y)+c(0,9.4,2.6,COL.o,2)),'กระดิ่ง'],
 torch:[()=>p('M-3.5 8L-5.5 -12H5.5L3.5 8Z',COL.d)+g(0,-21,p('M0 -14Q9 -4 7 4Q5 10 0 10Q-5 10 -7 4Q-8 -2 -3 -5Q-2 -9 0 -14Z',COL.o)+q('M0 -4Q4 1 3 5Q2 8 0 8Q-2 8 -3 5Q-3 1 0 -4Z',COL.y)),'คบไฟ'],
 bolt:[()=>g(0,-15,p('M3 -14L-8 3H-1L-4 15L8 -3H1Z',COL.y)),'สายฟ้า'],
 cut:[(a,s)=>g(0,-6,l('M-3 2L6 -24M3 2L-6 -24',I,5)+l('M-3 2L6 -24M3 2L-6 -24','#e6eef5',2)+c(-5,6,4.4,'none',3)+c(5,6,4.4,'none',3),s*12),'กรรไกร'],
 nocut:[()=>g(0,-15,c(0,0,12,W)+l('M-4 6L4 -7M4 6L-4 -7',I,2.2)+c(-5,7,2,'none',1.6)+c(5,7,2,'none',1.6)+l('M-8.4 -8.4L8.4 8.4',COL.r,3)+`<circle r="12" fill="none" stroke="${COL.r}" stroke-width="3"/>`),'ป้ายห้ามตัด'],
 ban:[(a)=>g(0,-17,c(0,0,13.4,W)+l('M-9 -9L9 9',COL.r,3)+`<circle r="12.2" fill="none" stroke="${COL.r}" stroke-width="2.8"/>`+to(0,0,a||'',9,22)),'ป้ายห้าม'],
 stop:[(a)=>l('M0 8V-10',I,4.6)+l('M0 8V-10',COL.s,2)+p('M-5 -33H5L12 -26V-16L5 -9H-5L-12 -16V-26Z',COL.r)+t(0,-21,a||'STOP',7.4,W,20),'ป้ายหยุด'],
 bomb:[(a)=>l('M4 -19Q8 -27 13 -24',COL.d,2.4)+p('M14 -28L15 -25L18 -25L16 -23L17 -20L14 -22L11 -20L12 -23L10 -25L13 -25Z',COL.y,1.4)+c(0,-9,11,'#4b5763')+r(-4,-22,8,5,1.5,'#4b5763',2.2)+t(0,-8.6,a||'',7.6,W,17),'ระเบิด'],
 sand:[()=>g(0,-14,p('M-7 -11H7Q7 -3 1.5 0Q7 3 7 11H-7Q-7 3 -1.5 0Q-7 -3 -7 -11Z',W)+q('M-5 10Q-4 5 0 4Q4 5 5 10Z',COL.y)+q('M-4 -5H4Q2 -2 0 -1Q-2 -2 -4 -5Z',COL.y)+r(-9,-14,18,4,1.5,COL.d,2)+r(-9,10,18,4,1.5,COL.d,2)),'นาฬิกาทราย'],
 hammer:[(a,s)=>g(0,0,l('M0 10V-24',I,5.4)+l('M0 10V-24',COL.d,2.6)+r(-11,-36,22,13,3,'#c3d0dc')+t(0,-29.5,a||'',7,I,19),s*12),'ค้อน'],
 wrench:[(a,s)=>g(0,0,p('M-3 8V-20Q-9 -24 -8 -32L-3.5 -28H3.5L8 -32Q9 -24 3 -20V8Q0 11 -3 8Z','#c3d0dc'),s*14),'ประแจ'],
 tap:[()=>g(0,-12,p('M-12 -3H4Q10 -3 10 3V6H4V3H-12Z','#c3d0dc')+r(-5,-11,4,8,1,'#c3d0dc',2)+r(-9,-14,12,4,2,COL.r,2)+q('M7 9Q10 13 7 15Q4 13 7 9Z',COL.b)+l('M7 8.6Q10.6 13 7 15.4Q3.4 13 7 8.6Z',I,1.4)),'ก๊อกน้ำ'],
 bat:[(a)=>r(-7,-22,14,24,3,W)+r(-3,-26,6,4,1,COL.s,2)+r(-5,-9,10,9,1,COL.g,0)+r(-5,-15,10,5,1,COL.y,0)+t(0,-10,a||'',6,I,12),'แบตเตอรี่',1],
 magnet:[()=>g(0,-12,l('M-7 10V-2A7 7 0 0 1 7 -2V10',I,9.6)+l('M-7 10V-2A7 7 0 0 1 7 -2V10',COL.r,5)+l('M-7 10V8M7 10V8',W,5)),'แม่เหล็ก'],
 star:[(a)=>g(0,-13,p('M0 -13L4 -4.4L13 -3.6L6 2.6L8.2 12L0 7L-8.2 12L-6 2.6L-13 -3.6L-4 -4.4Z',COL.y)+t(0,0,a||'',7,I,14)),'ดาว'],
 scale:[(a,s)=>g(0,-14,l('M0 -12V12M-6 12H6M-12 -9H12M-12 -9L-15 0M-12 -9L-9 0M12 -9L9 0M12 -9L15 0',I,2)+p('M-16 0H-8Q-8 5 -12 5Q-16 5 -16 0Z',COL.y,1.8)+p('M8 0H16Q16 5 12 5Q8 5 8 0Z',COL.y,1.8)),'ตาชั่ง'],
 chain:[(a,s,m,d,k)=>g(0,-13,[-9,0,9].map((y,i)=>e(0,y,i%2?3.4:5,6,'none',3.4)).join('')),'โซ่'],
 mirror:[(a,s,m,d,k)=>l('M0 10V-8',I,5.4)+l('M0 10V-8',COL.d,2.6)+e(0,-20,10,13,COL.y)+e(0,-20,7,10,'#dff3ff',1.6)+t(0,-20,a||'',9,I,12),'กระจก'],
 target:[()=>c(0,-13,12,W)+c(0,-13,7.6,COL.r,1.8)+c(0,-13,3,W,1.4),'เป้า'],
 gear:[(a)=>g(0,-13,[0,45,90,135,180,225,270,315].map(i=>g(0,0,r(-3,-13,6,6,1,'#c3d0dc',2),i)).join('')+c(0,0,9.4,'#c3d0dc')+c(0,0,3.4,W,1.8)+t(0,0,a||'',6,I,8)),'เฟือง'],
 glue:[(a)=>p('M-3 -27H3L5 -19H-5Z',COL.o,2.2)+r(-8,-19,16,21,3,W)+t(0,-8.6,a||'กาว',6.6,I,14),'ขวดกาว',1],
 bubble:[()=>c(-3,-12,8,'#cfeeff')+c(7,-20,4.6,'#cfeeff',2)+c(8,-7,3.4,'#cfeeff',1.8)+l('M-7 -15Q-6 -17 -4 -17.4',W,1.8),'ฟองอากาศ'],
 umb:[(a,s,m,d,k)=>l('M0 8Q0 13 5 11M0 8V-24',I,2.8)+p('M-16 -22Q-14 -38 0 -38Q14 -38 16 -22Q11 -26 8 -22Q4 -26 0 -22Q-4 -26 -8 -22Q-11 -26 -16 -22Z',m)+t(0,-30,a||'',7,W,20),'ร่ม'],
 broom:[(a,s)=>g(0,0,l('M0 14V-20',I,5)+l('M0 14V-20',COL.d,2.3)+p('M-4 -20H4L9 -37H-9Z',COL.y)+l('M-4 -34L-2 -23M0 -35V-23M4 -34L2 -23',I,1.4),s*12),'ไม้กวาด'],
 wall:[(a)=>g(0,-11,r(-13,-10,26,20,2,'#e8a07c')+l('M-13 -3H13M-13 4H13M-4 -10V-3M6 -3V4M-5 4V10M-7 -3V4M6 -10V-3M6 4V10',I,1.5)),'กำแพง'],
 gate:[(a)=>g(0,-12,r(-13,-12,26,25,3,COL.b)+r(-9.4,-8,18.8,21,7,W,2)+t(0,1.6,a||'',8,I,17)),'ประตู channel',1],
 feather:[(a,s)=>g(0,-10,p('M0 12Q-10 0 -4 -18Q8 -14 6 2Q4 8 0 12Z',W)+l('M0 14Q-1 0 -2 -12M-5 -2L-1 -3M4 -4L-1 0',I,1.6),s*20),'ขนนก'],
 dna:[()=>g(0,-13,l('M-6 -14Q-6 -7 0 -3.5T6 7V14',I,5)+l('M6 -14Q6 -7 0 -3.5T-6 7V14',I,5)+l('M-6 -14Q-6 -7 0 -3.5T6 7V14',COL.r,2.4)+l('M6 -14Q6 -7 0 -3.5T-6 7V14',COL.b,2.4)+l('M-4 -11H4M-4 9H4',I,1.6)),'สาย DNA'],
 ab:[(a,s,m)=>g(0,-12,l('M0 13V-1L-9 -13M0 -1L9 -13',I,8)+l('M0 13V-1L-9 -13M0 -1L9 -13',m,4)+l('M-9.6 -6L-12.6 -10M9.6 -6L12.6 -10',I,4.6)+l('M-9.6 -6L-12.6 -10M9.6 -6L12.6 -10',COL.y,2)),'antibody'],
 pillow:[()=>g(0,-10,p('M-13 -8Q0 -12 13 -8Q16 0 13 8Q0 11 -13 8Q-16 0 -13 -8Z',W)+t(0,0,'zZ',9,COL.b)),'หมอน'],
 mask:[()=>g(0,-12,p('M-12 -7Q0 -13 12 -7Q12 9 0 12Q-12 9 -12 -7Z','#dff3ff')+l('M-5 1H5M-5 5H5',I,1.6)),'หน้ากาก'],
 fork:[()=>l('M0 12V-16',I,5)+l('M0 12V-16','#c3d0dc',2.3)+p('M-7 -33V-22Q-7 -15 0 -15Q7 -15 7 -22V-33M0 -33V-20','none',2.8),'ส้อม'],
 donut:[()=>c(0,-12,11,COL.p)+c(0,-12,3.8,W,2)+l('M-6 -17L-4.6 -15.6M5 -18L3.6 -16.4M7 -8L5 -9M-7 -8L-5.4 -9.4',COL.r,1.8),'โดนัท'],
 candle:[()=>p('M-4 2V-16H4V2Z',W)+g(0,-22,p('M0 -8Q5 -1 3.6 2Q2 5 0 5Q-2 5 -3.6 2Q-5 -1 0 -8Z',COL.o,2)),'เทียน'],
 therm:[(a)=>r(-3.4,-36,6.8,28,3.4,W)+c(0,-5,6,COL.r)+l('M0 -6V-24',COL.r,2.8)+l('M4 -30H7M4 -24H7M4 -18H7',I,1.6),'ปรอทวัดไข้'],
 salt:[(a)=>p('M-7 -18H7L9 2H-9Z',W)+p('M-7 -18Q-7 -25 0 -25Q7 -25 7 -18Z','#c3d0dc')+c(-2.4,-21.5,.9,I,0)+c(2.4,-21.5,.9,I,0)+t(0,-7.4,a||'Na⁺',7.6,I,14),'ขวดเกลือ',1],
 bag:[(a,s,m,d,k)=>l('M-5 -15V-19Q-5 -24 0 -24Q5 -24 5 -19V-15',I,2.6)+r(-12,-16,24,18,4,m)+t(0,-7,a||'',7.6,W,20),'กระเป๋า',1],
 heli:[()=>g(0,-12,p('M-3 12L-5 -2H5L3 12Z','#d9c08a')+[...Array(3)].map((_,i)=>g(0,-5,e(0,-5,3.4,6.6,COL.y,1.8),i*60-60)).join('')),'ต้นไม้'],
 glove:[(a,s,m)=>g(0,-9,c(0,0,10.5,COL.r)+l('M-6 -6Q-4 -8 -1 -8',W,1.8)+t(0,1,a||'',8,W,17)),'นวมชกมวย',1],
 gun:[(a,s,m,d,k)=>g(0,-8,p(`M${-s*5} -5H${s*16}V1H${s*3}L${s*1} 9H${-s*5}Z`,k)+c(s*17,-2,2.6,COL.b,1.8)),'ปืนฉีดน้ำ',1],
 mic:[()=>l('M0 8V-14',I,5)+l('M0 8V-14','#c3d0dc',2.2)+c(0,-20,6.6,'#4b5763')+l('M-4 -22L4 -18M-4 -18L4 -22',COL.s,1.2),'ไมโครโฟน'],
 dumb:[()=>g(0,0,l('M-10 0H10',I,4.4)+r(-16,-8,6.5,16,2,'#4b5763',2.2)+r(9.5,-8,6.5,16,2,'#4b5763',2.2)),'ดัมเบล'],
 comb:[(a,s)=>g(0,-14,p('M-9 -5H9V2H-9Z',COL.o)+l('M-7 2V9M-3.5 2V9M0 2V9M3.5 2V9M7 2V9',I,2)),'หวี'],
 balloon:[(a,s,m,d,k)=>l('M0 2Q3 -4 0 -12',I,1.8)+e(0,-24,10.5,12,atc(a)===W?k:atc(a))+t(0,-24,a||'',9,I,17)+l('M-5.5 -29Q-4 -32.5 -1 -33',W,1.8),'ลูกโป่ง'],
 wand:[(a,s)=>g(0,0,l('M0 8V-20',I,4.6)+l('M0 8V-20',COL.d,2)+g(0,-27,p('M0 -9L2.8 -3L9 -2.5L4.2 1.8L5.7 8.4L0 5L-5.7 8.4L-4.2 1.8L-9 -2.5L-2.8 -3Z',COL.y,2)),s*12),'ไม้กายสิทธิ์']
 };
/* ---------- ผม ---------- พิกัดเทียบกลางหัว (0,0) รัศมี ~24 · [หลังหัว, หน้าหัว] */
const CAP='M-25 3C-28 -19 -13 -28 1 -27C18 -27 28 -17 25 4',HR={
 short:['',CAP+'C23 1 21 -4 18 -8C8 -3 -5 -4 -13 -10C-17 -5 -21 -1 -25 3Z'],
 side:['',CAP+'C23 -1 21 -6 17 -10C6 -1 -12 -3 -19 -1C-22 0 -24 2 -25 4Z'],
 spiky:['','M-25 4L-32 -6L-24 -9L-28 -22L-17 -19L-14 -32L-3 -24L8 -33L12 -22L25 -24L22 -11L31 -7L25 4C23 -1 21 -5 18 -8L10 -5L5 -12L-3 -5L-9 -12L-15 -5C-19 -5 -22 0 -25 4Z'],
 bob:['M-27 -4C-30 22 -24 26 -14 23H14C24 26 30 22 27 -4Z',CAP+'L27 17Q21 18 19 8C19 -2 18 -7 15 -11C6 -6 -7 -6 -15 -11C-18 -7 -19 -2 -19 8Q-21 18 -27 17Z'],
 long:['M-26 -6C-33 24 -32 42 -25 48Q-14 52 -12 40H12Q14 52 25 48C32 42 33 24 26 -6Z',CAP+'L26 16Q21 14 20 4C19 -4 17 -8 13 -12C7 -6 -2 -6 -9 -13C-14 -8 -20 -4 -20 4Q-21 14 -26 16Z'],
 twin:['M-20 -14C-44 -18 -46 16 -36 34C-30 30 -28 10 -18 2ZM20 -14C44 -18 46 16 36 34C30 30 28 10 18 2Z',CAP+'C23 -2 20 -7 16 -12C8 -6 2 -7 0 -14C-3 -7 -10 -6 -16 -12C-20 -7 -23 -2 -25 3Z'],
 pony:['M10 -22C30 -38 46 -18 40 4C37 18 34 24 28 28C30 12 30 0 18 -6Z',CAP+'C23 -3 20 -8 16 -12C4 -4 -12 -5 -19 -2C-22 -1 -24 1 -25 3Z'],
 tail:['M-10 -22C-30 -38 -46 -18 -40 4C-37 18 -34 24 -28 28C-30 12 -30 0 -18 -6Z',CAP+'C24 1 22 -1 19 -2C12 -5 -4 -4 -16 -12C-20 -8 -23 -3 -25 3Z'],
 curly:['','M-24 6C-33 3 -33 -9 -25 -11C-29 -21 -18 -28 -12 -23C-8 -33 6 -33 9 -24C17 -30 28 -21 24 -12C33 -9 33 3 24 6C22 1 21 -3 17 -5C13 -2 9 -3 7 -7C3 -3 -3 -3 -6 -7C-9 -3 -14 -2 -17 -5C-21 -3 -22 1 -24 6Z'],
 wavy:['M-26 -4C-35 10 -24 16 -32 28C-34 38 -22 42 -16 34H16C22 42 34 38 32 28C24 16 35 10 26 -4Z',CAP+'L27 13Q21 13 20 4C18 -4 15 -8 10 -12C2 -5 -12 -6 -18 -1Q-20 8 -27 13Z'],
 mohawk:['','M-9 -17C-13 -26 -12 -36 -4 -38L-2 -33L3 -39L5 -33L12 -36C13 -28 12 -22 9 -17C5 -14 -5 -14 -9 -17Z'],
 flame:['','M-25 4C-32 -10 -24 -20 -20 -30C-17 -24 -15 -22 -12 -22C-12 -30 -4 -36 3 -40C2 -32 6 -28 10 -25C13 -27 15 -30 15 -34C25 -24 30 -10 25 4C22 -2 20 -6 16 -9C10 -4 4 -6 1 -12C-3 -6 -10 -4 -16 -9C-20 -6 -22 -2 -25 4Z'],
 bowl:['',CAP+'L24 1Q0 -10 -24 1Z'],
 bun:['M-8 -25A9.5 9.5 0 1 1 8 -25Z',CAP+'C23 -2 21 -7 17 -12C8 -7 -8 -7 -17 -12C-21 -7 -23 -2 -25 3Z'],
 puffs:['M-34 -18A11 11 0 1 1 -16 -18ZM16 -18A11 11 0 1 1 34 -18Z',CAP+'C23 -2 21 -7 17 -12C8 -7 -8 -7 -17 -12C-21 -7 -23 -2 -25 3Z'],
 slick:['',CAP+'C23 -2 22 -7 20 -10C8 -14 -8 -14 -20 -10C-22 -7 -24 -2 -25 3Z'],
 braid:['M17 2C30 4 27 14 30 18C34 22 28 28 31 32C33 38 26 42 23 36C22 30 24 28 21 24C17 18 22 14 16 10Z',CAP+'C24 1 22 -1 19 -2C12 -5 -4 -4 -16 -12C-20 -8 -23 -3 -25 3Z'],
 bald:['',''],
 old:['M-27 2C-32 12 -24 14 -23 8ZM27 2C32 12 24 14 23 8Z','']};
/* ---------- หมวกและเครื่องประดับหัว ---------- */
const at2=(a,x,y,rr=7.2)=>c(x,y,rr,atc(a),2.2)+l(`M${x-rr*.5} ${y-rr*.35}Q${x-rr*.3} ${y-rr*.68} ${x} ${y-rr*.7}`,W,1.4)+t(x,y+.3,a,a.length>2?6.2:a.length>1?7.4:8.6,I,rr*1.6);
const HAT={
 pom:(a)=>{const [x,y=x]=a.split(',');return at2(x,-21,-19)+at2(y,21,-19)},pin:(a)=>at2(a,19,-19,7.4),pinl:(a)=>at2(a,-19,-19,7.4),top1:(a)=>at2(a,0,-29,7.6),
 cap:(a,m,d,k)=>p('M-24 -7C-25 -22 -13 -29 0 -29C13 -29 25 -22 24 -7Q0 -14 -24 -7Z',m)+p('M-23 -8Q0 -16 23 -8Q33 -5 33 0Q12 -8 -10 -6Z',k)+(a?t(0,-19,a,8.6,lum(m)>.6?I:W,22):''),
 beanie:(a,m,d,k)=>p('M-24 -7C-25 -24 -12 -31 0 -31C12 -31 25 -24 24 -7Z',m)+p('M-26 -12Q0 -18 26 -12V-4Q0 -10 -26 -4Z',k)+c(0,-32,5,k,2.2),
 helm:(a,m,d,k)=>p('M-26 2C-28 -20 -14 -30 0 -30C14 -30 28 -20 26 2L19 3C19 -5 17 -9 13 -11H-13C-17 -9 -19 -5 -19 3Z','#c3d0dc')+p('M-4 -30H4V-11H-4Z',m,2)+(a?c(0,-20,6,W,1.8)+t(0,-20,a,6.4,I,10):''),
 hard:(a,m,d,k)=>p('M-23 -9C-23 -23 -12 -29 0 -29C12 -29 23 -23 23 -9Z',COL.y)+r(-28,-12,56,6.4,3.2,COL.y)+p('M-4 -29H4V-12H-4Z',W,1.8)+(a?c(0,-20.5,7,W,1.8)+t(0,-20.5,a,7.6,I,12):''),
 wiz:(a,m,d,k)=>p('M-20 -13Q-9 -22 -3 -43Q8 -36 20 -13Z',m)+e(0,-12,30,6,m)+l('M-16 -17Q0 -12 16 -17',COL.y,3)+(a?t(2,-25,a,7.4,lum(m)>.6?I:W,14):q('M3 -31L4.4 -28L7.6 -27.6L5.2 -25.5L5.9 -22.4L3 -24L.1 -22.4L.8 -25.5L-1.6 -27.6L1.6 -28Z',COL.y)),
 sleep:(a,m,d,k)=>p('M-24 -7C-22 -24 -6 -34 12 -31C24 -29 33 -20 36 -8C27 -15 24 -14 24 -7Z',m)+p('M-26 -12Q0 -18 26 -12V-4Q0 -10 -26 -4Z',W)+c(36,-5,4.6,COL.y,2.2),
 nurse:(a)=>p('M-15 -18L-19 -31Q0 -37 19 -31L15 -18Q0 -23 -15 -18Z',W)+p('M-2 -31.5H2V-28.5H5V-24.5H2V-21.5H-2V-24.5H-5V-28.5H-2Z',COL.r,1.2),
 grad:(a,m,d)=>p('M-16 -14V-23H16V-14Q0 -20 -16 -14Z','#4b5763')+p('M0 -37L28 -27L0 -18L-28 -27Z','#4b5763')+l('M20 -28V-15',COL.y,2.4)+c(20,-13,2.6,COL.y,1.6),
 crown:(a)=>p('M-15 -19L-18 -35L-8 -27L0 -38L8 -27L18 -35L15 -19Q0 -24 -15 -19Z',COL.y)+(a?c(0,-24.5,6.2,W,1.8)+t(0,-24.5,a,7,I,11):c(0,-26,2.4,COL.r,1.4)),
 beret:(a,m,d,k)=>p('M-25 -12C-32 -28 -6 -36 12 -31C28 -27 28 -14 21 -12Q0 -19 -25 -12Z',m)+l('M4 -32L6 -37',I,3),
 band:(a,m,d,k)=>p('M-25 -5Q0 -17 25 -5L24 -11Q0 -23 -24 -11Z',m)+(a?(w=>r(-w/2,-20,w,11.4,5,W,1.9)+t(0,-14.2,a,7.8,I,w-4))(Math.max(12,Math.min(28,tw(a,7.8)+6))):''),
 tie:(a,m,d,k)=>p('M23 -10Q34 -14 40 -7L31 -7L37 1Q29 0 23 -7Z',m,2.2)+p('M-25 -5Q0 -17 25 -5L24 -11Q0 -23 -24 -11Z',m),
 gog:(a,m,d,k)=>l('M-24 -10Q0 -20 24 -10',I,5)+c(-9,-15,7.4,'#bfe9f7')+c(9,-15,7.4,'#bfe9f7')+l('M-12.5 -17Q-11 -20 -8.5 -20M5.5 -17Q7 -20 9.5 -20',W,1.6),
 halo:(a,m)=>e(0,-35,15,4.6,'none',6)+`<ellipse cx="0" cy="-35" rx="15" ry="4.6" fill="none" stroke="${COL.y}" stroke-width="3"/>`,
 horn:(a,m,d,k)=>p('M-19 -18Q-30 -24 -28 -37Q-20 -32 -11 -25Z',k)+p('M19 -18Q30 -24 28 -37Q20 -32 11 -25Z',k),
 ears:(a,m,d,k)=>p('M-23 -13L-23 -34L-6 -25Z',m)+p('M23 -13L23 -34L6 -25Z',m),
 bow:(a,m,d,k)=>g(-15,-22,p('M0 0L-11 -7Q-13 0 -11 7Z',m,2.2)+p('M0 0L11 -7Q13 0 11 7Z',m,2.2)+c(0,0,3.4,k,2),-22),
 flower:(a,m,d,k)=>g(17,-18,[0,72,144,216,288].map(i=>g(0,0,e(0,-6,4,5.4,a&&COL[a]||m,1.9),i)).join('')+c(0,0,3.6,COL.y,1.8)),
 leaf:(a,m)=>p('M0 -26Q-16 -28 -18 -40Q-4 -40 0 -26Z',COL.g)+p('M0 -26Q16 -28 18 -40Q4 -40 0 -26Z',COL.g),
 phones:(a,m,d,k)=>l('M-25 0C-28 -38 28 -38 25 0',I,6)+l('M-25 0C-28 -38 28 -38 25 0',k,2.6)+r(-31,-5,9,16,4,m)+r(22,-5,9,16,4,m),
 tophat:(a,m,d,k)=>r(-15,-41,30,24,3,'#4b5763')+r(-15,-25,30,6,0,m,2)+e(0,-17,24,4.6,'#4b5763'),
 chef:(a)=>p('M-16 -16V-25C-27 -27 -24 -41 -12 -38C-8 -46 8 -46 12 -38C24 -41 27 -27 16 -25V-16Q0 -21 -16 -16Z',W),
 straw:(a,m)=>p('M-15 -18Q-14 -34 0 -34Q14 -34 15 -18Z','#f3d48a')+e(0,-16,31,6.4,'#f3d48a')+l('M-15 -20Q0 -15 15 -20',m,3.6),
 fez:(a,m)=>p('M-13 -17L-10 -37H10L13 -17Q0 -22 -13 -17Z',m)+l('M0 -37Q14 -38 15 -26',COL.y,2.4),
 hood:(a,m,d,k)=>p('M-28 12C-36 -22 -16 -33 0 -33C16 -33 36 -22 28 12Q24 20 19 20C27 2 20 -15 0 -15C-20 -15 -27 2 -19 20Q-24 20 -28 12Z',m),
 mask:(a,m,d,k)=>p('M-24 7Q0 1 24 7Q22 21 10 22H-10Q-22 21 -24 7Z',m),
 shade:()=>p('M-20 0H-2Q-2 10 -11 10Q-20 10 -20 0ZM2 0H20Q20 10 11 10Q2 10 2 0Z','#2b3540')+l('M-24 0H24',I,2.8)+l('M-16 3L-12 7M6 3L10 7',W,1.3),
 specs:()=>`<g fill="#ffffff" fill-opacity=".35">${c(-9.5,4,7.6,'#ffffff55',2.1)+c(9.5,4,7.6,'#ffffff55',2.1)}</g>`+l('M-2 4H2M-17 3L-24 1M17 3L24 1',I,2.1),
 patch:(a,m)=>p('M4 -3H17Q18 9 10.5 10Q3 9 4 -3Z','#3b4650',2.2)+l('M4 -3L-20 -12M17 -3L24 -6',I,2.2),
 beard:(a,m,d,k)=>p('M-21 9Q-24 34 0 37Q24 34 21 9Q14 16 7 11Q0 15 -7 11Q-14 16 -21 9Z','#eef2f5')+l('M-4 17Q0 20 4 17',I,2),
 stache:()=>p('M0 11Q-5 7 -11 10Q-15 13 -18 10Q-15 18 -8 17Q-3 17 0 13Q3 17 8 17Q15 18 18 10Q15 13 11 10Q5 7 0 11Z',COL.d,1.8)};
/* ---------- ชุด ---------- T ลำตัว m สีหลัก a สีรอง · คืน {b หลังตัว, t ตัว, sl แขนเสื้อ, lg กางเกง, sh รองเท้า, hide ขาถูกชุดบัง} */
const T='M46 69Q60 62 74 69L77 92Q60 97 43 92Z',both=f=>f(1)+f(-1),X=(s,v)=>60+s*v,
 FIT={
 tee:(m,a,d)=>({t:p(T,m)+l('M53 66.5Q60 72 67 66.5',a,3)+l('M44 88.6Q60 93.4 76 88.6',a,2.4)}),
 knit:(m,a)=>({t:p(T,m)+l('M46.5 76Q60 80 73.5 76M45.5 83Q60 87 74.5 83',a,3.2)+l('M52 66.5Q60 72 68 66.5',I,1.8)}),
 hoodie:(m,a)=>({b:p('M42 66Q60 54 78 66Q80 76 60 77Q40 76 42 66Z',mix(m,'#22333b',.18)),t:p(T,m)+p('M50 83H70L73 92Q60 96 47 92Z',mix(m,'#ffffff',.22),1.8)+l('M56 69V76M64 69V76',W,1.9)}),
 coat:(m,a)=>({t:p(T,m)+both(s=>p(`M${X(s,14)} 69L${X(s,5)} 65.5L${X(s,3.4)} 96Q${X(s,12)} 99 ${X(s,20)} 96.5L${X(s,17)} 80Z`,W)+l(`M${X(s,5)} 66L${X(s,10)} 73L${X(s,4.6)} 77`,I,1.6)+l(`M${X(s,8)} 87H${X(s,13.5)}`,I,1.6)),sl:W}),
 robe:(m,a)=>({t:p('M46 69Q60 62 74 69L83 104Q60 111 37 104Z',m)+l('M60 86V107',I,1.5)+p('M44.5 82Q60 87 75.5 82L77 87.5Q60 92.5 43 87.5Z',a,2)+l('M52 66.5L60 77L68 66.5',a,3.4)+l('M39 100Q60 107 81 100',a,2.4),hide:1}),
 armor:(m,a)=>({t:p(T,'#dfe7ee')+l('M60 67V93',I,1.4)+p('M44 87Q60 92 76 87L77 92Q60 97 43 92Z',m,2)+both(s=>c(X(s,15),71,6.6,m)),sl:'#dfe7ee',lg:'#aab8c6',sh:m,arm:1}),
 suit:(m,a)=>({t:p(T,m)+p('M54 65.5L60 82L66 65.5Q60 63.5 54 65.5Z',W,1.8)+p('M58 68H62L63.4 79L60 83L56.6 79Z',a,1.5)+l('M54 66L50 74L57 79M66 66L70 74L63 79',I,1.5),lg:mix(m,'#22333b',.25)}),
 dress:(m,a)=>({t:p('M47 69Q60 62 73 69L71 80L85 102Q60 110 35 102L49 80Z',m)+l('M38.4 98.6Q60 105.6 81.6 98.6',a,3)+p('M48.6 78.6Q60 82 71.4 78.6V83.4Q60 87 48.6 83.4Z',a,1.9)+l('M53 66.6Q60 72 67 66.6',W,3),hide:1}),
 over:(m,a,d,ch)=>({t:p(T,a)+p('M49.5 77H70.5L76.6 91Q60 97 43.4 91Z',m)+l('M50.5 78L48.5 68M69.5 78L71.5 68',I,5)+l('M50.5 78L48.5 68M69.5 78L71.5 68',m,2.4)+(ch?'':r(55,82,10,7,2,mix(m,'#ffffff',.25),1.5)),sl:a,lg:m}),
 gi:(m,a)=>({t:p(T,W)+l('M50 66.5L66 88',m,4.4)+l('M70 66.5L55 86',m,4.4)+p('M44 84.5Q60 89 76 84.5L76.6 90Q60 94.6 43.4 90Z',a,2)+p('M58 88L53 99L57.5 99.5L60 91L63.5 98.5L67.5 97L62 88Z',a,1.8),sl:W,lg:W}),
 sport:(m,a)=>({t:p(T,m)+l('M49 69L46.5 90M71 69L73.5 90',W,3)+l('M53 66.5Q60 72 67 66.5',W,2.6),lg:mix(m,'#22333b',.3),short:1}),
 cape:(m,a)=>({b:p('M46 67Q24 84 28 104Q44 112 60 106Q76 112 92 104Q96 84 74 67Z',a),t:p(T,m)+p('M47 66Q60 75 73 66L74 71Q60 80 46 71Z',a,2)+c(60,74,3,COL.y,1.8)+l('M44 88.6Q60 93.4 76 88.6',a,2.4)}),
 split:(m,a)=>({t:p(T,m)+q('M60 65.2Q67 65.4 74 69L77 92Q69 94.6 60 94.9Z',a)+p(T,'none')+l('M60 67V72M60 89V94',W,1.6,'stroke-dasharray="3 3"'),sl:m,sr:a}),
 ninja:(m,a)=>({b:p('M70 66Q92 58 104 68L96 71L101 79Q86 76 70 72Z',a),t:p(T,m)+p('M44 66Q60 74 76 66L75 73Q60 80 45 73Z',a,2)+p('M44 85Q60 90 76 85L76.6 89.6Q60 94.6 43.4 89.6Z',a,2),lg:mix(m,'#22333b',.3)}),
 apron:(m,a)=>({t:p(T,m)+p('M51 73H69L73 95Q60 99 47 95Z',W,2)+l('M51 73L49 67.5M69 73L71 67.5',W,2.2)}),
 vest:(m,a)=>({t:p(T,W)+both(s=>p(`M${X(s,13)} 68.5L${X(s,7)} 66L${X(s,1.2)} 82V94.6Q${X(s,9)} 94.6 ${X(s,17)} 92Z`,m,2))+c(60,85,1,I,0)+c(60,90,1,I,0)+g(60,70.5,p('M0 0L-5 -3V3ZM0 0L5 -3V3Z',a,1.5)),sl:W}),
 space:(m,a)=>({b:r(44,66,32,24,5,'#c3d0dc'),t:p(T,'#f3f7fa')+r(52,76,16,10,3,a,2)+c(56.5,81,1.7,COL.r,0)+c(63,81,1.7,COL.g,0)+p('M49 65Q60 73 71 65L72 70Q60 78 48 70Z',m,2),sl:'#f3f7fa',lg:'#f3f7fa',sh:m}),
 wizard:(m,a)=>({b:p('M46 67Q26 86 30 106Q60 114 90 106Q94 86 74 67Z',mix(m,'#22333b',.3)),t:p('M46 69Q60 62 74 69L81 104Q60 110 39 104Z',m)+[[50,80],[70,92],[52,97],[67,77]].map(v=>q(`M${v[0]} ${v[1]-3}L${v[0]+1} ${v[1]-1}L${v[0]+3} ${v[1]}L${v[0]+1} ${v[1]+1}L${v[0]} ${v[1]+3}L${v[0]-1} ${v[1]+1}L${v[0]-3} ${v[1]}L${v[0]-1} ${v[1]-1}Z`,a)).join('')+l('M52 66.5L60 76L68 66.5',a,3.2),hide:1}),
 pj:(m,a)=>({t:p(T,m)+[49,55,65,71].map(x=>l(`M${x} 69V92`,a,1.8)).join('')+l('M60 68V94',I,1.3)+both(s=>p(`M60 70L${X(s,8)} 65L${X(s,7)} 73Z`,W,1.6))+[77,84,90].map(y=>c(62.4,y,.9,I,0)).join(''),lg:m}),
 rain:(m,a)=>({t:p('M46 69Q60 62 74 69L80 97Q60 103 40 97Z',COL.y)+l('M60 67V99',I,1.5)+[75,83,91].map(y=>c(63,y,1.3,I,0)).join('')+l('M43 93Q60 99 77 93',m,2.4),sl:COL.y,sh:m}),
 king:(m,a)=>({b:p('M46 67Q24 84 28 105Q60 114 92 105Q96 84 74 67Z',a),t:p(T,m)+p('M45 66Q60 76 75 66L77 73Q60 84 43 73Z',W)+[[50,71],[60,74.6],[70,71]].map(v=>c(v[0],v[1],1.1,I,0)).join('')+p('M44 86Q60 91 76 86L76.6 91Q60 96 43.4 91Z',COL.y,2)}),
 punk:(m,a)=>({t:p(T,'#45525e')+p('M54 65.5L57 94.6Q60 95 63 94.6L66 65.5Q60 63.5 54 65.5Z',m,1.8)+l('M50 75L53 74M70 75L67 74M49 82H53M71 82H67',COL.s,1.8),sl:'#45525e',lg:'#45525e'})};
/* ---------- สีหน้า ---------- */
const EY=(x,ic,y=4)=>e(x,y,3.7,5,I,0)+e(x,y+2,2.5,2.3,ic,0)+c(x-1.2,y-1.8,1.5,W,0)+c(x+1.3,y+1.8,.7,W,0),BR=(a,b)=>l(`M-14 ${a}L-5 ${b}M14 ${a}L5 ${b}`,I,2.4),
 FC={h:i=>EY(-9.4,i)+EY(9.4,i)+p('M-4.4 11Q0 12 4.4 11Q4 17 0 17Q-4 17 -4.4 11Z','#c0392b',1.7)+q('M-2.6 15.2Q0 13.8 2.6 15.2Q1.6 16.4 0 16.4Q-1.6 16.4 -2.6 15.2Z','#ff9db5'),
 c:i=>EY(-9.4,i)+EY(9.4,i)+l('M-4 12Q0 15.4 4 12',I,2.1),s:()=>l('M-13.4 5Q-9.4 0 -5.4 5M5.4 5Q9.4 0 13.4 5',I,2.5)+p('M-4.6 10.6Q0 12 4.6 10.6Q4 16.6 0 16.6Q-4 16.6 -4.6 10.6Z','#c0392b',1.7),
 a:i=>EY(-9.4,i,5)+EY(9.4,i,5)+BR(-4.4,-.4)+l('M-4 13.6Q0 11 4 13.6',I,2.2),g:i=>EY(-9.4,i,5)+EY(9.4,i,5)+BR(-4.4,-.6)+p('M-6 11.4Q0 13.4 6 11.4Q5 17.4 0 17.4Q-5 17.4 -6 11.4Z',W,1.8)+l('M-5 14.4H5M-1.8 12.6V17M1.8 12.6V17',I,1),
 z:()=>l('M-13.4 3Q-9.4 7 -5.4 3M5.4 3Q9.4 7 13.4 3',I,2.5)+e(0,13,2.2,2.6,'#c0392b',1.5),w:i=>EY(-9.4,i)+EY(9.4,i)+l('M-14 -3L-6 -5.4M14 -3L6 -5.4',I,2.2)+l('M-4.6 14Q-2.3 11.4 0 13.4T4.6 13',I,2.1),
 o:i=>c(-9.4,4,5.4,W,2)+c(9.4,4,5.4,W,2)+c(-9.4,4,2,I,0)+c(9.4,4,2,I,0)+e(0,14,2.9,3.4,'#c0392b',1.7),k:i=>EY(-9.4,i)+l('M5.4 5Q9.4 0 13.4 5',I,2.5)+p('M-4.4 11Q0 12 4.4 11Q4 17 0 17Q-4 17 -4.4 11Z','#c0392b',1.7),
 l:i=>EY(-9.4,i,5)+EY(9.4,i,5)+l('M-14 -.6L-5 .6M14 -.6L5 .6',I,2.8)+l('M-3.6 13Q2 15.4 5 11.6',I,2.1)};
/* ---------- แขน ---------- ท่า: [มือ x, y, ข้อศอก x, y] ของด้านซ้ายจอ ด้านขวากลับด้าน */
const PZ={d:[38,92,37,80],h:[22,84,32,86],u:[21,62,33,80],p:[42.5,88.5,26.5,84],w:[22,47,30,70],f:[51,84,38,88],o:[19,74,33,76],g:[33,82,35,84],b:[46,80,33,82]};
const arm=(z,s,sl)=>{const [hx2,hy,ex,ey]=PZ[z]||PZ.d,M=x=>s<0?x:120-x,d2=`M${M(48)} 72.5Q${M(ex)} ${ey} ${M(hx2)} ${hy}`;return {x:M(hx2),y:hy,a:l(d2,I,11)+l(d2,sl,6)}};
const seed=s=>{let h=7;for(const q of s)h=(h*31+q.charCodeAt(0))>>>0;return h};
/* บรรทัดยา: สีหลัก|สีเข้ม|ผม|หัว|ชุด|อก|มือซ้าย|มือขวา|หน้า */
const pc=s=>{const m=/^([^:#]*)(?::([^#]*))?(?:#(.*))?$/s.exec(s||'');return {k:m[1],a:m[2]||'',n:m[3]||''}};
const sp=s=>{const z=s.split('|');z.splice(2,0,'');return z},DC=new Map(),draw=s=>{if(!s)return '';if(DC.has(s))return DC.get(s);const z=sp(s);
 const [m,d]=z,k=mix(m,'#ffffff',.55),h=pc(z[3]),fit=pc(z[5]),sd=seed(s),sk=SKIN[h.a[1]!=null&&h.a[1]!==''?+h.a[1]:sd%100<34?0:sd%100<68?1:sd%100<88?2:3],hc=h.a[0]==='m'?m:h.a[0]==='c'?mix(d,'#ffffff',.12):HAIR[h.a[0]]||mix(d,'#ffffff',.12),
  fc=fit.a.split(','),cl=(s,o)=>!s?o:s==='m'?m:s==='l'?k:s==='c'?d:COL[s]||o,mm=cl(fc[1],m),F=(FIT[fit.k]||FIT.tee)(mm,cl(fc[0],k),d,z[6]),
  A=[6,7].map((i,j)=>{const s=j?1:-1,q0=/^(\w)(?:\.(.*))?$/s.exec(z[i+1]||'d')||[0,'d',''],it=pc(q0[2]),a=arm(q0[1],s,j&&F.sr||F.sl||mm),def=IT[it.k];return {s,a,it,def,z:q0[1]}}),
  hand=a=>c(a.a.x,a.a.y,5.2,sk,2.5),thing=a=>a.def?g(a.a.x,a.a.y,a.def[0](a.it.a,a.s,m,d,k)):'',lg=F.lg||mix(d,'#22333b',.25),sh=F.sh||mix(d,'#22333b',.45),
  leg=s=>{const x=X(s,7),y=F.hide?100:90;return l(`M${x} ${y}L${X(s,8.4)} 106`,I,11.4)+l(`M${x} ${y}L${X(s,8.4)} 106`,F.short?sk:lg,6.4)+(F.short?l(`M${x} 90L${X(s,7.5)} 96`,I,13)+l(`M${x} 90L${X(s,7.5)} 96`,lg,8):'')+p(`M${X(s,3)} 113.4Q${X(s,2.4)} 105.6 ${X(s,8.4)} 105.6Q${X(s,15.6)} 105.6 ${X(s,16)} 113.4Z`,sh,2.5)},
  hr=HR[h.k]||HR.short,hat=(z[4]||'').split(';').filter(Boolean),ch=pc(z[6]),hatS=hat.map(s=>{if(s[0]==='*'){const u=s.slice(1).split('#')[0];return g(0,-27,ring(u,54,25,mix(COL.y,'#ffffff',.35),{fs:6.6,x:8.4}))}const u=pc(s);return HAT[u.k]?HAT[u.k](u.a,m,d,k):''}).join(''),
  out=(F.b||'')+(hr[0]?g(60,44,p(hr[0],mix(hc,'#22333b',.16))):'')+leg(-1)+leg(1)+F.t+(ch.k||ch.a?(()=>{const v=z[6].split('#')[0];return isR(v)?g(60,81,ring(v,32,21,mix(COL.y,'#ffffff',.35),{fs:5.6,x:8})):(w=>r(60-w/2,74.6,w,11.6,5,W,1.9)+t(60,80.4,v,7.8,I,w-5))(Math.max(13,Math.min(27,tw(v,7.8)+6)))})():'')
   +A.map(a=>a.a.a).join('')
   +g(60,44,c(-24,5,4.2,sk,2.4)+c(24,5,4.2,sk,2.4)+e(0,0,24.6,22.6,sk)+e(-15.6,11.4,3.6,2.1,'#ff8f8f',0,'opacity=".55"')+e(15.6,11.4,3.6,2.1,'#ff8f8f',0,'opacity=".55"')+(FC[z[9]]||FC.c)(mix(m,'#ffffff',.25))+(hr[1]?p(hr[1],hc)+(h.k!=='mohawk'?l('M-13 -19.4Q-7 -23.4 1 -23.2',W,2,'opacity=".45"'):''):'')+hatS)
   +A.map(a=>a.def&&a.def[2]?hand(a)+thing(a):thing(a)+hand(a)).join('');
 DC.set(s,out);return out};
/* ที่มาของรูปร่าง: รวมคำอธิบายหลัง # ของแต่ละชิ้น */
const HN={pom:'จุกผมสองข้าง',pin:'กิ๊บติดผม',pinl:'กิ๊บติดผม',top1:'จุกบนหัว',wiz:'หมวกพ่อมด',sleep:'หมวกนอน',crown:'มงกุฎ',flower:'ดอกไม้ทัดผม',leaf:'ใบไม้บนหัว',hard:'หมวกนิรภัย',helm:'หมวกเหล็ก',band:'ผ้าคาดหัว',cap:'หมวก',nurse:'หมวกพยาบาล',halo:'วงแหวนเหนือหัว',horn:'เขา',ears:'หูแมว',bow:'โบ',grad:'หมวกบัณฑิต',shade:'แว่นดำ',specs:'แว่น',mask:'หน้ากาก',straw:'หมวกสาน',gog:'แว่นตากันลม',hood:'ฮู้ด',beret:'หมวกเบเรต์',tie:'ผ้าคาดหัว',chef:'หมวกพ่อครัว',fez:'หมวก',tophat:'หมวกทรงสูง',patch:'ผ้าปิดตา',phones:'หูฟัง',beanie:'หมวกไหมพรม',beard:'เครา',stache:'หนวด'};
const why=s=>{if(!s)return [];const z=sp(s),o=[],h=pc(z[3]),f=pc(z[5]);if(h.n)o.push(['ทรงผม',h.n]);for(const u of z[4].split(';')){const i=u.indexOf('#');if(i>0)o.push([u[0]==='*'?'วงบนหัว':HN[pc(u).k]||'บนหัว',u.slice(i+1)])}if(f.n)o.push(['ชุด',f.n]);const ci=(z[6]||'').indexOf('#');if(ci>=0)o.push(['ตราที่อก',z[6].slice(ci+1)]);for(const i of [7,8]){const u=pc((z[i]||'').replace(/^\w\.?/,''));if(u.n)o.push([(IT[u.k]||[0,'มือ'])[1],u.n])}return o};
Object.assign(ART,{drug:draw,why})}
