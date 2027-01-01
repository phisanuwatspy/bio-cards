/* ตัวละครประจำบท (A&P, Orchem, Biochem) และศัตรู · ช่องภาพ 120×120 */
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
/* ศัตรู: ภาพ foe/<รหัสโรค>.webp พื้นใส 720×660 วางในกรอบ 240×220 · โหลดภาพไม่ได้ ใช้ตัววาดเดิมจาก bodies.js แทน */
const BK='stroke="#22333b" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
const EF=`<g><ellipse cx="92" cy="105" rx="17" ry="20" fill="#fff" ${BK}/><ellipse cx="148" cy="105" rx="17" ry="20" fill="#fff" ${BK}/><circle cx="96" cy="110" r="8" fill="${I}"/><circle cx="144" cy="110" r="8" fill="${I}"/><path d="M74 80L108 93M166 80L132 93M95 150Q120 134 145 150" fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round"/></g>`;
/* บอตคู่ดวล: หุ่นตัวเดียวกัน ต่างสีและของบนหัวตามระดับ (ต้นกล้า, หมวกบัณฑิต, มงกุฎ) */
const HAT=[``,`<path d="M120 44V22" fill="none" ${BK}/><path d="M120 24Q98 22 96 4Q118 4 120 24ZM120 24Q142 22 144 4Q122 4 120 24Z" fill="#7ccf5a" ${BK}/>`,
`<path d="M60 26L120 4L180 26L120 48Z" fill="#22333b" ${BK}/><path d="M172 28V56" fill="none" stroke="#ffc44d" stroke-width="6" stroke-linecap="round"/><circle cx="172" cy="60" r="7" fill="#ffc44d" ${BK}/>`,
`<path d="M82 44L76 8L102 26L120 2L138 26L164 8L158 44Z" fill="#ffc44d" ${BK}/>`];
const bot=(l,col)=>`<path d="M76 164Q26 156 26 192M164 164Q214 156 214 192" fill="none" stroke="#22333b" stroke-width="15" stroke-linecap="round"/><path d="M76 164Q26 156 26 192M164 164Q214 156 214 192" fill="none" stroke="#dfe9e6" stroke-width="6" stroke-linecap="round"/><rect x="72" y="142" width="96" height="68" rx="20" fill="${col}" ${BK}/><rect x="98" y="158" width="44" height="30" rx="7" fill="#fff6e4" ${BK}/><path d="M104 174H112L117 165L124 182L129 174H136" fill="none" stroke="#f2553d" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><rect x="30" y="76" width="22" height="38" rx="9" fill="#dfe9e6" ${BK}/><rect x="188" y="76" width="22" height="38" rx="9" fill="#dfe9e6" ${BK}/><rect x="46" y="44" width="148" height="102" rx="32" fill="${col}" ${BK}/><rect x="64" y="64" width="112" height="62" rx="20" fill="#22333b"/><g fill="none" stroke="#9ff3df" stroke-width="8" stroke-linecap="round">${l===3?'<path d="M82 82L104 90M158 82L136 90"/>':''}${l===1?'<path d="M84 92V94M156 92V94" stroke-width="15"/>':l===2?'<path d="M80 94Q90 80 100 94M140 94Q150 80 160 94"/>':'<path d="M92 98V99M148 98V99" stroke-width="13"/>'}<path d="${l===1?'M112 110Q120 104 128 110':'M106 108Q120 120 134 108'}" stroke-width="6"/></g>${HAT[l]}`;
/* Safari ไม่แจ้งเมื่อ <image> ใน SVG โหลดไม่ได้ จึงโหลดด้วย Image() คู่กัน พลาดเมื่อไรก็สลับเป็นตัววาด */
const FI={},load=f=>{if(FI[f.k])return;const i=FI[f.k]=new Image();i.onerror=()=>{delete FI[f.k];document.querySelectorAll(`image[href="foe/${f.k}.webp"]`).forEach(e=>{e.outerHTML=window.BODY[f.b](f.c)+EF})};i.src=`foe/${f.k}.webp`};
return {bot,topic:A,load,foe:f=>{load(f);return `<image href="foe/${f.k}.webp" width="240" height="220"/>`},drug:s=>`<g transform="translate(60 112) scale(.66)">${s}</g>`};
})();

/* ---------- ปกเกม ---------- ฉาก 1000×900 หลายชั้น (บอส, แสง, พื้น, ทีมสองฝั่ง, ประกายไฟ) วางซ้อนกันใน .stage แสงทั้งฉากมาจากการ์ดที่ (606,418) */
{const N='#171019',S=(w=7)=>`stroke="${N}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`,P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,
 O=(d,f,w)=>P(d,f,S(w)),C=(x,y,r,f,x2='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${x2}/>`,G=(id,a,v=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${v?0:1}" y2="${v?1:0}">${a.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`,
 limb=(d,w,f)=>`<path d="${d}" fill="none" ${S(w+13)}/><path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
/* หนวดเรียวปลาย: จุดบนเส้นโค้ง ความหนาต้นกับปลาย ด้านที่โดนแสง (1 หรือ -1) */
const tent=(p,a,b,f,li,su,sd=1)=>{const q=[];for(let i=0;i<p.length-1;i++){const [A,B,D,E]=[p[i-1]||p[i],p[i],p[i+1],p[i+2]||p[i+1]];for(let t=0;t<.99;t+=.1)q.push([0,1].map(k=>.5*(2*B[k]+(D[k]-A[k])*t+(2*A[k]-5*B[k]+4*D[k]-E[k])*t*t+(3*B[k]-A[k]-3*D[k]+E[k])*t*t*t)))}q.push(p[p.length-1]);
  const at=(i,m)=>{const o=q[Math.max(0,i-1)],n=q[Math.min(q.length-1,i+1)],x=n[0]-o[0],y=n[1]-o[1],l=Math.hypot(x,y)||1,w=(a+(b-a)*Math.pow(i/(q.length-1),.8))*m;return [q[i][0]-y/l*w,q[i][1]+x/l*w,w]},
  poly=(m,n)=>'M'+[...q.map((_,i)=>at(i,m)),...q.map((_,i)=>at(q.length-1-i,n))].map(z=>z[0].toFixed(1)+' '+z[1].toFixed(1)).join('L')+'Z';
  return O(poly(1,-1),f,9)+P(poly(sd,sd*.62),li)+q.map((_,i)=>i%3===1&&i<q.length-3?(z=>`<circle cx="${z[0].toFixed(1)}" cy="${z[1].toFixed(1)}" r="${Math.max(3,Math.abs(z[2])*.62).toFixed(1)}" fill="${su}" stroke="${N}" stroke-width="3"/>`)(at(i,sd*.28)):'').join('')};
const eye=`<path d="M318 214L470 292C462 340 424 360 384 346C342 332 316 280 318 214Z" fill="${N}"/><path d="M332 238L456 300C446 332 418 346 390 335C358 322 338 286 332 238Z" fill="url(#cE)"/><path d="M398 278C414 290 416 316 404 332C390 320 386 296 398 278Z" fill="${N}"/><path d="M296 176L486 272L478 296L306 214Z" fill="#2a0d1f" ${S(6)}/>`;
const spikes=[-172,-150,-128,-106,-84,-62,-40,-18,4].map(a=>{const r=a*Math.PI/180,[c,s]=[Math.cos(r),Math.sin(r)],L=a%4?64:84,f=n=>`${(560+c*(292+n)).toFixed(0)} ${(262+s*(270+n)).toFixed(0)}`,[x,y]=f(L).split(' ');return `<path d="M${f(-30)}L${f(L)}" ${S(34)}/><path d="M${f(-30)}L${f(L)}" stroke="#7d1d35" stroke-width="20" stroke-linecap="round"/>`+C(x,y,27,'#a92a3c',S(8))+C(+x+(560-x)*.03,+y+9,11,'#ff7a4d')}).join('');
const head='M560 -14C742 -14 858 112 850 282C845 398 772 486 700 540L420 540C348 486 275 398 270 282C262 112 378 -14 560 -14Z';
const boss=`<defs>${G('cB',[[0,'#3b0f2a'],[.45,'#74193a'],[1,'#e0482f']])}${G('cE',[[0,'#fff7c2'],[.55,'#ffd23f'],[1,'#ff7b1c']])}${G('cM',[[0,'#3a0a14'],[1,'#ff6a2b']])}${G('cT',[[0,'#8d2140'],[1,'#4a1230']])}${G('cK',[[0,'#5a1735'],[1,'#2b0c22']])}<clipPath id="cH"><path d="${head}"/></clipPath></defs>
${tent([[420,430],[250,470],[90,400],[10,240],[70,70],[190,40],[236,120],[160,150]],58,3,'url(#cK)','#8b2342','#a83a4e',-1)}${tent([[700,430],[880,470],[1010,380],[1070,220],[1010,60],[900,40],[862,120],[930,150]],58,3,'url(#cK)','#8b2342','#a83a4e',1)}
${spikes}${O(head,'url(#cB)',11)}<g clip-path="url(#cH)"><path d="M250 -30H560C380 40 330 180 352 320C364 420 420 500 470 560H250Z" fill="#23081c" opacity=".38"/><g fill="#23081c" opacity=".3"><ellipse cx="470" cy="70" rx="44" ry="28"/><ellipse cx="640" cy="50" rx="30" ry="18"/><ellipse cx="720" cy="140" rx="40" ry="30"/><ellipse cx="560" cy="150" rx="20" ry="14"/></g><path d="M420 545C470 480 540 452 606 452C690 452 770 420 852 300V560H420Z" fill="#ffb14a" opacity=".28"/></g>
${eye}<g transform="translate(1120 0) scale(-1 1)">${eye}</g><path d="M392 424L440 398L474 430L516 396L560 432L604 396L646 430L680 398L728 424C716 500 640 540 560 540C480 540 404 500 392 424Z" fill="url(#cM)" ${S(9)}/><path d="M440 516L462 482L486 530L520 494L548 538L582 496L616 532L650 484L676 518" fill="#ffe9c4" ${S(6)}/>`;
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
const glow=`<defs>${G('cG',[[0,'#24605f'],[.12,'#123f46'],[1,'#071f27']])}<radialGradient id="cL"><stop offset="0" stop-color="#fffbe0"/><stop offset=".22" stop-color="#ffe58f" stop-opacity=".9"/><stop offset=".5" stop-color="#ffb14a" stop-opacity=".22"/><stop offset="1" stop-color="#ff8a3d" stop-opacity="0"/></radialGradient></defs>${C(606,418,230,'url(#cL)')}<path d="M606 240L622 372L700 330L650 402L790 418L650 434L700 508L622 464L606 600L590 464L512 508L562 434L422 418L562 402L512 330L590 372Z" fill="#fffbe0" opacity=".9"/>`,ground=`${P('M-2400 860C-900 850 -300 838 60 800C260 776 330 790 520 786C700 782 800 790 960 812C1150 834 1350 846 1700 856V1800H-2400Z','url(#cG)',S(9))}<path d="M330 795C420 789 470 791 540 790C700 786 790 794 900 808" fill="none" stroke="#ffd98a" stroke-width="7" stroke-linecap="round" opacity=".75"/>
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
