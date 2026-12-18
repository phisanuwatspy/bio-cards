
(function(){
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

document.body.insertAdjacentHTML('afterbegin',DEFS);
const hdrSync=()=>{try{document.documentElement.style.setProperty('--hdr',(document.querySelector('header').offsetHeight+6)+'px')}catch(e){}};
hdrSync();addEventListener('resize',hdrSync);
$$('[data-ins]').forEach(el=>el.innerHTML=svgOf(el.dataset.ins));
const CATL={'ดีด':'เครื่องดีด','สี':'เครื่องสี','ตี':'เครื่องตี','เป่า':'เครื่องเป่า',S:'String · เครื่องสาย',W:'Woodwind · เครื่องลมไม้',B:'Brass · เครื่องลมทองเหลือง',K:'Keyboard · เครื่องลิ่มนิ้ว',P:'Percussion · เครื่องกระทบ'};
function modal(html){const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="mbox">${html}</div>`;m.onclick=e=>{if(e.target===m||e.target.closest('[data-close]'))m.remove()};document.body.appendChild(m);return m}
function openIns(k){const I=INS[k];modal(`<button class="x" data-close aria-label="ปิด">✕</button><div class="lbl">${CATL[I.cat]}</div><h3>${I.th}</h3><div class="pic play mt">${svgOf(k)}</div><div style="font-size:16px">${I.f}</div><div class="center mt"><button class="btn dark" data-close>ปิด</button></div>`)}
const icard=k=>`<button class="icard ${INS[k].star?'istar':''}" data-k="${k}"><div class="pic">${svgOf(k)}</div>${INS[k].th}<small>${CATL[INS[k].cat].split(' · ')[0]}</small></button>`;
document.addEventListener('click',e=>{const c=e.target.closest('.icard');if(c)openIns(c.dataset.k)});

/* ---------- tabs ---------- */
function show(t){
  $$('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));
  try{$(`#nav button[data-t="${t}"]`).scrollIntoView({inline:'center',block:'nearest'})}catch(e){}
  $$('section.lesson').forEach(s=>s.classList.toggle('on',s.id===t));
  if(t==='hist'){const tl=$('#tl');tl.classList.remove('go');requestAnimationFrame(()=>requestAnimationFrame(()=>tl.classList.add('go')));}
  if(t==='band')setBand(curBand);
  if(t!=='thai')stopChing();
  window.scrollTo({top:0});
  try{localStorage.setItem('mf_tab',t)}catch(e){}
}
$$('#nav button').forEach(b=>b.onclick=()=>show(b.dataset.t));

/* ---------- 1 art ---------- */
const ART=[
 {k:'จิตรกรรม',s:'Painting · ภาพเขียน ภาพวาด',d:'<b>จิตรกรรมไทยประเพณี</b><ul><li>เรื่องที่นิยม: พุทธประวัติ · ชาดก · วรรณคดี</li><li>ตัวอย่าง: ภาพรามเกียรติ์ วัดพระแก้ว · ใช้สัญลักษณ์สื่อคติ</li></ul><b>จิตรกรรมร่วมสมัย</b><ul><li>งานยุคใหม่ตามความคิดศิลปิน · ตั้งคำถามต่อสังคม</li></ul>'},
 {k:'ประติมากรรม',s:'Sculpture · งานปั้น แกะสลัก',d:'<b>นูนต่ำ · นูนสูง · ลอยตัว · ประกอบขึ้นรูป</b><ul><li>ลอยตัว ดูได้รอบทิศ เช่น พระวิษณุกรรม</li></ul>ดูแอนิเมชันด้านล่าง'},
 {k:'สถาปัตยกรรม',s:'Architecture · สิ่งก่อสร้าง',d:'<b>บ้าน · วัด · วัง</b><ul><li>สถาปัตยกรรมวัดสะท้อนศรัทธา อำนาจ และวัฒนธรรม</li></ul>'},
 {k:'วรรณกรรม',s:'Literature · งานเขียน',d:'<b>งานเขียน</b><ul><li>บทกวี · นวนิยาย · เรื่องสั้น · วรรณคดี</li></ul>'},
 {k:'นาฏศิลป์',s:'Dance · การร่ายรำ',d:'<b>นาฏศิลป์ = การร่ายรำ</b><ul><li>เช่น รำไทย · โขน</li></ul>'},
 {k:'คีตศิลป์ · ดนตรี',s:'Music · รับรู้ด้วยหู',d:'<b>คีตศิลป์ = ดนตรี</b><ul><li>ศิลปะที่รับรู้ด้วยหู</li></ul>'}
];
const ART2=[{k:'ประยุกต์ศิลป์',s:'Applied Arts · ประโยชน์ใช้สอย',d:'<b>เป้าหมาย: งาม + ใช้ได้</b><ul><li><b>มัณฑนศิลป์</b> ตกแต่ง · <b>อุตสาหกรรมศิลป์</b> ออกแบบผลิตภัณฑ์ · <b>พาณิชย์ศิลป์</b> โฆษณา บรรจุภัณฑ์ · <b>หัตถกรรม</b> งานฝีมือ</li><li>หัตถกรรมเชื่อมฝีมือกับวิถีชีวิต</li></ul>จำง่าย: แก้วกาแฟสวยๆ = สวย + ใช้ได้'},
 {k:'แขนงร่วมสมัย · สื่อใหม่',s:'New media',d:'<b>สื่อผสม · ศิลปะดิจิทัล · งานโต้ตอบ</b><ul><li>เทคโนโลยีเปลี่ยนวิธีสร้างและรับชม</li></ul>'}];
function mkTiles(el,arr){arr.forEach(a=>{const b=document.createElement('button');b.className='tile';b.innerHTML=`<b>${a.k}</b><small>${a.s}</small>`;b.onclick=()=>{$$('#art .tile').forEach(x=>x.classList.remove('on'));b.classList.add('on');$('#artDetail').innerHTML=`<div class="detail">${a.d}</div>`};el.appendChild(b)})}
mkTiles($('#artTiles'),ART);mkTiles($('#artTiles2'),ART2);
$('#artTiles').firstChild.click();

const REL=[
 {sx:.18,t:'<b>นูนต่ำ</b> · แกะ/ปั้นตื้น ยื่นจากพื้นเพียงเล็กน้อย · <b>มองได้ด้านเดียว</b><br>พบในภาพเล่าเรื่องพุทธประวัติ · จำง่าย: ลายบนเหรียญ'},
 {sx:.62,t:'<b>นูนสูง</b> · ยื่นเด่น แต่ยังติดพื้น · <b>มองได้ 3 ด้าน</b><br>พบในภาพเล่าเรื่องพุทธประวัติ'},
 {sx:0,t:'<b>ลอยตัว</b> · แยกจากพื้น · <b>มองได้รอบทิศ 360°</b><br>ตัวอย่าง: พระวิษณุกรรม · พิจารณามวล รูปทรง และพื้นที่รอบงาน'}
];
function setRel(i){
  $$('#reliefBtns .btn').forEach((b,j)=>b.classList.toggle('on',i===j));
  const bump=$('#bump'),free=$('#free');
  if(i<2){bump.style.opacity=1;bump.style.transform=`scaleX(${REL[i].sx})`;free.style.opacity=0;free.style.transform='translateX(-80px)';}
  else{bump.style.transform='scaleX(.01)';bump.style.opacity=0;free.style.opacity=1;free.style.transform='translateX(0)';}
  $('#eye').style.display=i<2?'':'none';
  $('#reliefTxt').innerHTML=REL[i].t;
}
$$('#reliefBtns .btn').forEach((b,i)=>b.onclick=()=>setRel(i));setRel(0);
$('#formulaBtn').onclick=()=>{const f=$('#formula');f.classList.remove('go');void f.offsetWidth;setTimeout(()=>f.classList.add('go'),30)};

/* ---------- 2 thai ---------- */
const THK=Object.keys(INS).filter(k=>['ดีด','สี','ตี','เป่า'].includes(INS[k].cat));
const thF=$('#thFilter');['ทั้งหมด','ดีด','สี','ตี','เป่า'].forEach((c,i)=>{const b=document.createElement('button');b.className='btn'+(i?'':' on');b.textContent=c;b.onclick=()=>{$$('#thFilter .btn').forEach(x=>x.classList.remove('on'));b.classList.add('on');$('#thGrid').innerHTML=THK.filter(k=>!i||INS[k].cat===c).map(icard).join('')};thF.appendChild(b)});
$('#thGrid').innerHTML=THK.map(icard).join('');
const CATN={S:'String',W:'Woodwind',B:'Brass',K:'Keyboard',P:'Percussion'};
function mkGame(pre,pool){let cur=null,streak=0,lock=false;const pic=$('#'+pre+'Pic'),nm=$('#'+pre+'Inst'),fb=$('#'+pre+'Fb'),bs=$$('#'+pre+'Btns .btn');
  const nameOf=c=>CATN[c]||c;
  function next(){let n;do{n=pool[Math.floor(Math.random()*pool.length)]}while(cur&&pool.length>1&&n[0]===cur[0]);cur=n;nm.textContent=n[0];
    if(pic){pic.classList.remove('play');pic.innerHTML=`<div class="nopic qmark">?</div>`}bs.forEach(b=>b.classList.remove('good','badc'));lock=false}
  bs.forEach(b=>b.onclick=()=>{if(lock)return;lock=true;const ok=b.dataset.a===cur[1];
    bs.forEach(x=>{if(x.dataset.a===cur[1])x.classList.add('good')});
    if(pic){pic.innerHTML=`<div class="reveal">${cur[2]?svgOf(cur[2]):'<div class="nopic">ไม่มีรูปในแอป · จำจากชื่อ</div>'}</div>`;pic.classList.add('play')}
    const fact=cur[2]?`<small>${INS[cur[2]].f}</small>`:(cur[3]?`<small>${cur[3]}</small>`:'');
    if(!ok){b.classList.add('badc');streak=0;fb.innerHTML=`${cur[0]} = <b>${nameOf(cur[1])}</b> · เริ่มนับใหม่${fact}`}
    else{streak++;fb.innerHTML=`ถูก ติดกัน ${streak} ข้อ${fact}`}
    setTimeout(next,ok?1500:2600)});
  next()}
mkGame('g',[...THK.map(k=>[INS[k].th,INS[k].cat,k]),['พิณอีสาน','ดีด',null,'เครื่องดีดพื้นบ้านอีสาน'],['ซึง','ดีด',null,'เครื่องดีดพื้นบ้านภาคเหนือ'],['ฉาบ','ตี',null,'กระทบให้เกิดเสียง'],['ระนาดทุ้ม','ตี',null,'คู่กับระนาดเอก'],['ฆ้องวงเล็ก','ตี',null,'คู่กับฆ้องวงใหญ่'],['กลองสะบัดชัย','ตี',null,'กลองของภาคเหนือ']]);

const bw=$('#beats');for(let i=0;i<8;i++){const d=document.createElement('div');d.className='beat';d.textContent=i%2?'ฉับ':'ฉิ่ง';bw.appendChild(d)}
let timer=null,bi=0,actx=null;
function snd(open){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const t=actx.currentTime,g=actx.createGain();g.connect(actx.destination);
  if(open){[2600,3900].forEach(f=>{const o=actx.createOscillator();o.type='sine';o.frequency.value=f;o.connect(g);o.start(t);o.stop(t+.7)});g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+.7)}
  else{const o=actx.createOscillator();o.type='square';o.frequency.value=1800;o.connect(g);g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+.06);o.start(t);o.stop(t+.07)}}catch(e){}}
function stopChing(){clearInterval(timer);timer=null;$$('.beat').forEach(x=>x.classList.remove('hot','c2'));$$('#rateBtns .btn').forEach(b=>{if(b.dataset.ms!=='0')b.classList.remove('on')})}
const RT={1200:'สามชั้น = ช้า · ช่องว่างระหว่างเสียงยาวที่สุด',600:'สองชั้น = ปานกลาง · เร็วขึ้นเท่าตัว',300:'ชั้นเดียว = เร็ว · เร็วที่สุด'};
$$('#rateBtns .btn').forEach(b=>b.onclick=()=>{stopChing();const ms=+b.dataset.ms;if(!ms){$('#rateTxt').textContent='หยุดแล้ว';return}
  b.classList.add('on');$('#rateTxt').textContent=RT[ms];bi=0;
  const tick=()=>{const bs=$$('.beat');bs.forEach(x=>x.classList.remove('hot','c2'));const cur=bs[bi%8];cur.classList.add('hot');if(bi%2)cur.classList.add('c2');snd(bi%2===0);bi++};
  tick();timer=setInterval(tick,ms)});

const ENS=[
 {n:'วงปี่พาทย์',k:'ranat',s:'เสียงดัง หนัก',i:[['ระนาดเอก','lead'],['ปี่ใน','lead'],['ฆ้องวงใหญ่'],['ระนาดทุ้ม'],['ตะโพน'],['กลองทัด'],['ฉิ่ง']],t:'ระนาดเอก / ปี่ ผู้นำวง · ใช้ในงานมงคลและอวมงคล · มีปี่พาทย์มอญ ปี่พาทย์นางหงส์'},
 {n:'วงเครื่องสาย',k:'sodueng',s:'เสียงเบา นุ่มนวล ละเอียด',i:[['ซอด้วง','lead'],['ขลุ่ย','lead'],['ซออู้'],['จะเข้'],['โทน-รำมะนา'],['ฉิ่ง']],t:'ซอด้วง / ขลุ่ย ผู้นำวง · ไม่ใช้ระนาดเอก เพราะเสียงดังและคม อาจกลบเครื่องสาย · ใช้ในงานมงคล'},
 {n:'วงมโหรี',k:'sosamsai',s:'เครื่องสาย + ปี่พาทย์',i:[['ซอสามสาย','lead'],['ซอด้วง'],['ซออู้'],['จะเข้'],['ระนาดเอก'],['ฆ้องวง'],['ขลุ่ย'],['ฉิ่ง']],t:'ซอสามสาย ผู้นำวง · สีเสียงหลากหลาย เหมาะกับการขับร้องและบรรเลง'}
];
ENS.forEach(e=>{const d=document.createElement('div');d.className='ens';d.innerHTML=`<b>${e.n}</b> <small style="color:var(--mute)">${e.s}</small><div class="pic play mt">${svgOf(e.k)}</div><div class="lbl" style="text-align:center">${INS[e.k].th}</div><div class="mt">${e.i.map(x=>`<span class="inst2" data-c="${x[1]||''}">${x[0]}</span>`).join('')}</div><div class="mt" style="font-size:14.5px">${e.t}</div><button class="btn mt">ใครนำวง?</button>`;
  d.querySelector('button').onclick=()=>d.querySelectorAll('.inst2').forEach(s=>{if(s.dataset.c)s.classList.toggle(s.dataset.c)});$('#ensWrap').appendChild(d)});

/* ---------- 3 instruments ---------- */
const FAM={
 S:{n:'String',th:'เครื่องสาย',g:[['★ สี · ใช้คันชัก','<mark>Violin</mark> · Viola · Cello · Double bass'],['ดีด','<mark>Harp · Lute · Banjo · Mandolin</mark> · Guitar · Ukulele']],tr:'★ ในสไลด์เน้น Banjo · Mandolin · Violin · Lute · Harp<br>ตัวอย่างข้อสอบ: Lute อยู่กลุ่มใด → String'},
 W:{n:'Woodwind',th:'เครื่องลมไม้',g:[['ไม่มีลิ้น','Flute · Piccolo · Recorder'],['ลิ้นเดี่ยว · Single reed','Clarinet · Saxophone'],['★ ลิ้นคู่ · Double reed','<u class="red">Oboe · Bassoon · English horn / Cor anglais</u>']],tr:'★ Oboe · Bassoon · English horn = ลิ้นคู่ · Cor anglais คือชื่อเดียวกับ English horn<br>Saxophone และ Flute ทำจากโลหะ แต่เป็น <b>Woodwind</b> — ดูที่วิธีทำให้เกิดเสียง ไม่ใช่วัสดุ'},
 B:{n:'Brass',th:'เครื่องลมทองเหลือง',g:[['เป่าผ่านปากเป่า · Mouthpiece','<u class="red">Euphonium ★</u> · <mark>Sousaphone</mark> · Bugle · Trombone · Trumpet · Cornet · Flugelhorn · Tuba · French horn']],tr:'★ Euphonium · Sousaphone = Brass · อย่าสับสนกับ Woodwind'},
 K:{n:'Keyboard',th:'เครื่องลิ่มนิ้ว',g:[['','<mark>Harpsichord ★</mark> · Clavichord · Organ · Piano · Accordion · Harmonica']],tr:'★ Harpsichord = Keyboard ยุค Baroque ใช้กลไก "ดีด" สาย · Piano ใช้ค้อน "ตี" สาย'},
 P:{n:'Percussion',th:'เครื่องกระทบ',g:[['มีระดับเสียง','<mark>Xylophone</mark> · Vibraphone · Marimba · Tubular bell · Timpani'],['ไม่มีระดับเสียง','<mark>Shaker</mark> · Tambourine · Conga · Bongo · Drumset']],tr:'★ ในสไลด์เน้น Shaker · Xylophone · Marimba มีลิ่มไม้ แต่ใช้ไม้ตี → Percussion'}
};
Object.keys(FAM).forEach((k,i)=>{const b=document.createElement('button');b.className='btn';b.dataset.f=k;b.innerHTML=`<span class="fam f${k}">${k}</span>${FAM[k].n}`;b.onclick=()=>{
  $$('#famBtns .btn').forEach(x=>x.classList.remove('on'));b.classList.add('on');const f=FAM[k];
  $('#famDetail').innerHTML=`<div class="detail"><b>${f.n} · ${f.th}</b>${f.g.map((g,j)=>`<div class="mt" style="animation:fade .4s ${j*.15}s both">${g[0]?`<div class="lbl">${g[0]}</div>`:''}${g[1]}</div>`).join('')}<div class="trap">${f.tr}</div><div class="igrid mt">${Object.keys(INS).filter(x=>INS[x].cat===k).map(icard).join('')}</div></div>`};
  $('#famBtns').appendChild(b);if(!i)setTimeout(()=>b.click())});

const WEXTRA=[['Lute','S','String แบบดีด · ตัวอย่างข้อสอบในสไลด์'],['Banjo','S','String แบบดีด · อยู่ในวง Jazz'],['Flugelhorn','B','Brass · ญาติของ Trumpet'],['Vibraphone','P','Percussion · ลิ่มโลหะใช้ไม้ตี'],['Shaker','P','Percussion · เขย่า'],['Tambourine','P','Percussion · แทมบูรีน'],['Conga','P','Percussion · กลองใช้มือตี'],['Clavichord','K','Keyboard ยุคเก่า'],['Viola','S','String แบบสี · ใหญ่กว่า Violin เล็กน้อย'],['Double bass','S','String แบบสี · ใหญ่สุด เสียงต่ำสุด'],['Mandolin','S','String แบบดีด'],['Ukulele','S','String แบบดีด'],
 ['Piccolo','W','Woodwind · Flute ขนาดเล็ก ไม่มีลิ้น'],['Recorder','W','Woodwind · ไม่มีลิ้น'],['Cornet','B','Brass · คล้าย Trumpet ตัวสั้น'],['Tuba','B','Brass · เสียงต่ำสุดของกลุ่ม'],['Bugle','B','Brass · แตรเดี่ยวไม่มีลูกสูบ'],
 ['Xylophone','P','Percussion · ลิ่มไม้ใช้ไม้ตี'],['Cymbal','P','Percussion · ฉาบสากล'],['Snare drum','P','Percussion · กลองสแนร์']];
mkGame('w',[...Object.keys(INS).filter(k=>CATN[INS[k].cat]).map(k=>[INS[k].th,INS[k].cat,k]),...WEXTRA.map(x=>[x[0],x[1],null,x[2]])]);
const CH={2:'Duo',3:'Trio',4:'Quartet',5:'Quintet',6:'Sextet',7:'Septet',8:'Octet',9:'Nonet'};
const CHN={5:'Quintet = 5 คน',8:'Octet = 8 คน · Woodwind Octet = เครื่องเป่าลมไม้ 8 ชิ้น',4:'String Quartet = Violin 2 + Viola 1 + Cello 1',2:'Chamber เริ่มที่ 2 คน',9:'Chamber สูงสุด 9 คน'};
for(let n=2;n<=9;n++){const b=document.createElement('button');b.className='btn';b.dataset.n=n;b.textContent=[4,5,8].includes(n)?n+'★':n;b.onclick=()=>{
  $$('#chBtns .btn').forEach(x=>x.classList.remove('on'));b.classList.add('on');
  $('#chDots').innerHTML=Array.from({length:n},(_,i)=>`<span class="cd" style="animation-delay:${i*.06}s"></span>`).join('');
  $('#chName').textContent=CH[n];$('#chNote').textContent=CHN[n]||''};$('#chBtns').appendChild(b);if(n===4)setTimeout(()=>b.click())}

/* ---------- 4 bands ---------- */
const COL={S:'var(--S)',W:'var(--W)',B:'var(--B)',K:'var(--K)',P:'var(--P)',R:'var(--R)'};
const rep=(f,n)=>Array(n).fill(f).map(x=>[x,x]);
const BANDS=[
 {n:'Chamber',ins:'2–9 คน · S, W, B, K, P',f:'ครึ่งวงกลม',g:'Classic / Pop',lay:'semi',d:[['S','S'],['S','S'],['W','W'],['K','K'],['P','P']]},
 {n:'Orchestra',ins:'S + W + B + P',f:'ครึ่งวงกลม',g:'Classic / Pop',lay:'semi',d:[...rep('S',6),...rep('W',3),...rep('B',3),...rep('P',2)]},
 {n:'Military',ins:'W + B + P',f:'แถวตอน',g:'March',lay:'col',d:[...rep('W',4),...rep('B',4),...rep('P',4)]},
 {n:'Brass Band',ins:'B + P',f:'แถวตอน',g:'March',lay:'col',d:[...rep('B',6),...rep('P',3)]},
 {n:'Jazz',ins:'Dr + Bs + Pn + Tp + Tb + Cl',f:'หน้ากระดาน',g:'Jazz',lay:'line',d:[['P','Dr'],['S','Bs'],['K','Pn'],['B','Tp'],['B','Tb'],['W','Cl']]},
 {n:'Combo Band',ins:'W + B + R',f:'หน้ากระดาน',g:'Jazz',lay:'line',d:[['W','W'],['B','B'],['R','R'],['R','R'],['R','R']]},
 {n:'Big Band',ins:'W + B + R',f:'แบ่ง 2 กลุ่ม: เครื่องเป่า | Rhythm',g:'Jazz',lay:'two',d:[...rep('W',5),...rep('B',6),...rep('R',4)]},
 {n:'Shadow',ins:'Gt + Bs + Kb + Dr',f:'หน้ากระดาน',g:'Pop',lay:'line',d:[['S','Gt'],['S','Gt'],['S','Bs'],['K','Kb'],['P','Dr']]},
 {n:'Popular',ins:'Sax + B + R',f:'หน้ากระดาน',g:'Pop',lay:'line',d:[['W','Sx'],['W','Sx'],['B','Tp'],['B','Tb'],['R','Gt'],['R','Bs'],['R','Pn'],['R','Dr']]}
];
const ABBR={Sx:'Saxophone',Dr:'Drum',Bs:'Bass',Pn:'Piano',Tp:'Trumpet',Tb:'Trombone',Cl:'Clarinet',Gt:'Guitar',Kb:'Keyboard',R:'Rhythm section'};
function layout(type,d){const n=d.length,p=[];
  if(type==='semi'){const R=n<8?[34]:[24,42];const tot=R.reduce((a,b)=>a+b,0);let left=n;
    R.forEach((r,ri)=>{const k=ri===R.length-1?left:Math.round(n*r/tot);left-=k;
      for(let i=0;i<k;i++){const th=Math.PI*(.1+.8*(k===1?.5:i/(k-1)));p.push([50-r*Math.cos(th),80-r*1.3*Math.sin(th)])}});}
  else if(type==='col'){const cols=3,rows=Math.ceil(n/cols);for(let i=0;i<n;i++){const c=i%cols,r=Math.floor(i/cols);p.push([34+c*16,16+r*(64/Math.max(rows-1,1))])}}
  else if(type==='line'){for(let i=0;i<n;i++)p.push([n===1?50:12+i*(76/(n-1)),55])}
  else{const wb=d.filter(x=>x[0]!=='R').length;let wi=0,ri=0;d.forEach(x=>{if(x[0]!=='R'){const c=wi%4,r=Math.floor(wi/4);p.push([10+c*10,25+r*18]);wi++}else{p.push([70+(ri%2)*12,35+Math.floor(ri/2)*22]);ri++}})}
  return p}
const stage=$('#stage');const dots=[];
for(let i=0;i<16;i++){const e=document.createElement('div');e.className='dot';e.style.left='50%';e.style.top='110%';e.style.opacity=0;stage.appendChild(e);dots.push(e)}
const cond=document.createElement('div');cond.className='dot';cond.style.background='var(--ink)';cond.textContent='C';cond.style.left='50%';cond.style.top='110%';cond.style.opacity=0;stage.appendChild(cond);
let curBand=0;
BANDS.forEach((b,i)=>{const x=document.createElement('button');x.className='btn';x.textContent=b.n;x.onclick=()=>setBand(i);$('#bandBtns').appendChild(x)});
function setBand(i){curBand=i;const b=BANDS[i];$$('#bandBtns .btn').forEach((x,j)=>x.classList.toggle('on',i===j));
  const pos=layout(b.lay,b.d);
  dots.forEach((e,j)=>{if(j<b.d.length){e.style.background=COL[b.d[j][0]];e.textContent=b.d[j][1];e.style.opacity=1;e.style.left=pos[j][0]+'%';e.style.top=pos[j][1]+'%';e.style.transitionDelay=(j*.03)+'s'}else{e.style.opacity=0;e.style.top='110%';e.style.left='50%'}});
  const semi=b.lay==='semi';cond.style.opacity=semi?1:0;cond.style.left='50%';cond.style.top=semi?'82%':'110%';
  $('#aud').textContent=b.lay==='col'?'↑ ทิศทางเดินขบวน':'ผู้ชม';
  $('#stLabel').textContent=b.f+(semi?' · C = Conductor':'');
  const fams=[...new Set(b.d.map(x=>x[0]))];
  const ab=[...new Set(b.d.map(x=>x[1]).filter(x=>ABBR[x]))];
  $('#legend').innerHTML=fams.map(f=>`<span><span class="fam f${f}">${f}</span></span>`).join('')+(ab.length?`<span style="color:var(--mute);align-self:center">${ab.map(a=>a+' = '+ABBR[a]).join(' · ')}</span>`:'');
  $('#bandInfo').innerHTML=`<div>เครื่องที่ใช้</div><div><b>${b.ins}</b></div><div>การจัดวง</div><div>${b.f}</div><div>แนวเพลง</div><div>${b.g}</div>`}

/* ---------- 5 history ---------- */
const ERA=[
 {n:'Baroque',k:'harpsi',y:'~1600–1750',l:['ลวดลายซับซ้อน','<mark>★ Harpsichord</mark> เป็นเครื่องหลัก','Antonio Lucio Vivaldi — The Four Seasons','Johann Pachelbel — Canon in D','Johann Sebastian Bach'],a:'จำง่าย: Baroque = ลวดลายวิจิตร ประดับเยอะ เหมือนโบสถ์ยุโรปเก่า'},
 {n:'Classic',k:'piano',y:'~1750–1820',l:['สมดุล ชัดเจน','เริ่มนิยมใช้ Piano','Mozart · Beethoven','ดนตรีครบสมบูรณ์','Form สำคัญ: Symphony','ยึดกรอบโครงสร้างและความสมดุล'],a:'จำง่าย: Classic = บ้านสมมาตร สร้างตามแปลนเป๊ะ · Beethoven = สะพานจาก Classic → Romantic'},
 {n:'Romantic',y:'~1820–1900',l:['อารมณ์และวงใหญ่','ให้ความสำคัญกับอารมณ์ ความรู้สึก','จินตนาการส่วนบุคคล'],a:'จำง่าย: Romantic = เขียนไดอารี่ระบายใจ'},
 {n:'Jazz',k:'drumset',y:'ศตวรรษที่ 20',l:['จังหวะ · การด้นสด Improvisation','Big Band'],a:'จำง่าย: Jazz = แจมสด ไม่มีโน้ตตายตัว'}
];
function setEra(i){$$('.node circle').forEach((c,j)=>c.setAttribute('r',i===j?16:12));const e=ERA[i];
  $('#eraDetail').innerHTML=`<div class="detail"><b>${e.n}</b> <small style="color:var(--mute)">${e.y}</small>${e.k?`<div class="pic play mt" style="max-width:340px">${svgOf(e.k)}</div><div class="lbl">${INS[e.k].th}</div>`:''}<ul>${e.l.map((x,j)=>`<li style="animation:fade .4s ${j*.12}s both">${x}</li>`).join('')}</ul><div class="tip">${e.a}</div></div>`}
$$('.node').forEach(n=>n.addEventListener('click',()=>setEra(+n.dataset.e)));setEra(0);

/* ---------- 6 quiz ---------- */
// [topic, question, correct, wrong1, wrong2, wrong3, explanation]
/*Q_HERE*/
/*QUIZ*/

/* ---------- quick-sort games: art · sculpture · bands · eras ---------- */
mkGame('a',[
 ['ภาพรามเกียรติ์ ระเบียงคด วัดพระแก้ว','จิตรกรรม',null,'จิตรกรรมไทยประเพณี · เรื่องจากวรรณคดี'],
 ['ภาพพุทธประวัติบนผนังโบสถ์','จิตรกรรม',null,'จิตรกรรมไทยประเพณี · เรื่องพุทธประวัติ'],
 ['ภาพชาดกบนผนังวิหาร','จิตรกรรม',null,'จิตรกรรมไทยประเพณี · เรื่องชาดก'],
 ['ภาพวาดสีน้ำมันของศิลปินยุคปัจจุบัน','จิตรกรรม',null,'จิตรกรรมร่วมสมัย'],
 ['รูปปั้นพระวิษณุกรรม','ประติมากรรม',null,'ประติมากรรมลอยตัว · ดูได้รอบด้าน'],
 ['ลายนูนบนเหรียญ','ประติมากรรม',null,'ประติมากรรมนูนต่ำ'],
 ['พระพุทธรูปตั้งบนแท่น','ประติมากรรม',null,'ประติมากรรมลอยตัว'],
 ['ภาพสลักนูนบนผนังปราสาทหิน','ประติมากรรม',null,'งานแกะสลักนูน = ประติมากรรม · ไม่ใช่จิตรกรรม'],
 ['บ้านทรงไทย','สถาปัตยกรรม',null,'สิ่งก่อสร้าง · บ้าน วัด วัง'],
 ['อุโบสถวัด','สถาปัตยกรรม',null,'ตัวอาคาร = สถาปัตยกรรม · ภาพบนผนัง = จิตรกรรม'],
 ['พระบรมมหาราชวัง','สถาปัตยกรรม',null,'วัง = สถาปัตยกรรม'],
 ['เจดีย์','สถาปัตยกรรม',null,'สิ่งก่อสร้างทางศาสนา'],
 ['บทกลอน','วรรณกรรม',null,'งานเขียน = วรรณกรรม'],
 ['นวนิยาย','วรรณกรรม',null,'งานเขียน = วรรณกรรม'],
 ['บทประพันธ์เรื่องรามเกียรติ์','วรรณกรรม',null,'กับดัก: ตัวหนังสือ = วรรณกรรม · ภาพวาด = จิตรกรรม'],
 ['เรื่องสั้น','วรรณกรรม',null,'งานเขียน = วรรณกรรม'],
 ['แก้วน้ำลวดลายสวย ใช้ดื่มได้','ประยุกต์ศิลป์',null,'สวย + ใช้งานได้'],
 ['โต๊ะไม้แกะลาย','ประยุกต์ศิลป์',null,'เฟอร์นิเจอร์ = ประยุกต์ศิลป์'],
 ['หม้อดินเผาลายสวย ใช้ใส่น้ำ','ประยุกต์ศิลป์',null,'เครื่องปั้นดินเผาใช้งาน'],
 ['บรรจุภัณฑ์สินค้า','ประยุกต์ศิลป์',null,'ออกแบบให้สวยและใช้งาน'],
 ['ผ้าทอลายสวย ตัดเป็นเสื้อ','ประยุกต์ศิลป์',null,'เสื้อผ้า = ประยุกต์ศิลป์'],
 ['การตกแต่งภายในห้อง','ประยุกต์ศิลป์',null,'มัณฑนศิลป์'],['โปสเตอร์โฆษณาสินค้า','ประยุกต์ศิลป์',null,'พาณิชย์ศิลป์'],['เครื่องจักสานไม้ไผ่','ประยุกต์ศิลป์',null,'หัตถกรรม · เชื่อมฝีมือกับวิถีชีวิต'],['การออกแบบเก้าอี้ผลิตในโรงงาน','ประยุกต์ศิลป์',null,'อุตสาหกรรมศิลป์'],
 ['รำไทย','นาฏศิลป์',null,'นาฏศิลป์ = การร่ายรำ'],['การแสดงโขน','นาฏศิลป์',null,'นาฏศิลป์ = การร่ายรำ'],['ฟ้อนเล็บ','นาฏศิลป์',null,'นาฏศิลป์ = การร่ายรำ'],
 ['การบรรเลงวงปี่พาทย์','คีตศิลป์',null,'คีตศิลป์ = ดนตรี รับรู้ด้วยหู'],['เพลงบุหลันลอยเลื่อน','คีตศิลป์',null,'คีตศิลป์ = ดนตรี'],['การขับร้องเพลงไทยเดิม','คีตศิลป์',null,'คีตศิลป์ = ดนตรี']]);
mkGame('r',[
 ['ลายบนเหรียญ','นูนต่ำ',null,'ยื่นจากพื้นเล็กน้อย ดูได้ด้านหน้า'],
 ['ลายแกะตื้นๆ บนแผ่นไม้','นูนต่ำ',null,'ยื่นนิดเดียว'],
 ['ตราสัญลักษณ์นูนบนแผ่นป้าย','นูนต่ำ',null,'ยื่นนิดเดียว ติดพื้น'],
 ['ภาพสลักยื่นออกจากผนังมาก แต่ยังติดผนัง','นูนสูง',null,'ยื่นเกินครึ่งรูปทรง แต่ยังติดพื้นหลัง'],
 ['หน้าบันวัดที่ลวดลายยื่นออกมามาก','นูนสูง',null,'ยื่นมาก ยังติดพื้น'],
 ['รูปปั้นพระวิษณุกรรม','ลอยตัว',null,'ดูได้รอบด้าน'],
 ['พระพุทธรูปตั้งบนแท่น','ลอยตัว',null,'ไม่ติดพื้นหลัง'],
 ['อนุสาวรีย์ที่เดินดูได้รอบ','ลอยตัว',null,'ดูได้ 360°']]);
mkGame('e',[
 ['Harpsichord','Baroque','harpsi'],['Antonio Lucio Vivaldi','Baroque',null,'The Four Seasons'],['The Four Seasons','Baroque',null,'ผลงานของ Vivaldi'],
 ['Canon in D','Baroque',null,'ผลงานของ Johann Pachelbel'],['Johann Pachelbel','Baroque',null,'Canon in D'],['Johann Sebastian Bach','Baroque',null,'ยุค Baroque'],
 ['เริ่มนิยมใช้ Piano','Classic','piano'],['Mozart','Classic',null,'ยุค Classic'],['Beethoven','Classic',null,'ตามสไลด์อยู่ยุค Classic'],
 ['Form Symphony','Classic',null,'form สำคัญของยุค Classic'],['ยึดกรอบโครงสร้างและความสมดุล','Classic',null,'จุดเด่นยุค Classic'],['ดนตรีครบสมบูรณ์','Classic',null,'ยุค Classic'],
 ['เน้นอารมณ์ ความรู้สึก','Romantic',null,'จุดเด่นยุค Romantic'],['จินตนาการส่วนบุคคล','Romantic',null,'จุดเด่นยุค Romantic'],['อารมณ์และวงใหญ่','Romantic',null,'Romantic'],
 ['ลวดลายซับซ้อน','Baroque',null,'Baroque'],['สมดุล ชัดเจน','Classic',null,'Classic'],
 ['การด้นสด Improvisation','Jazz','drumset','Jazz · Big Band'],['Big Band','Jazz',null,'Jazz = จังหวะ การด้นสด'],['เน้นจังหวะและการด้นสด','Jazz',null,'Jazz']]);
(function(){const ASK={ins:'เครื่องที่ใช้คืออะไร?',f:'จัดวงแบบไหน?',g:'เล่นแนวเพลงอะไร?'};
  const FORMS=['ครึ่งวงกลม','แถวตอน','หน้ากระดาน','แบ่ง 2 กลุ่ม'],GEN=['Classic / Pop','March','Jazz','Pop'];
  const fShort=f=>f.startsWith('แบ่ง 2')?'แบ่ง 2 กลุ่ม':f;const INSL=[...new Set(BANDS.map(b=>b.ins))];
  let cur=null,streak=0,lock=false;const nm=$('#bgInst'),ask=$('#bgAsk'),box=$('#bgBtns'),fb=$('#bgFb');
  function next(){let b;do{b=BANDS[Math.floor(Math.random()*BANDS.length)]}while(cur&&b===cur.b);
    const t=['ins','f','g'][Math.floor(Math.random()*3)],ans=t==='ins'?b.ins:t==='f'?fShort(b.f):b.g;
    const opts=t==='f'?FORMS:t==='g'?GEN:shuffle([ans,...shuffle(INSL.filter(x=>x!==ans)).slice(0,3)]);
    cur={b,t,ans};ask.textContent=ASK[t];nm.textContent=b.n;
    box.innerHTML=opts.map(o=>`<button class="btn" data-a="${o}">${o}</button>`).join('');lock=false;
    box.querySelectorAll('.btn').forEach(x=>x.onclick=()=>{if(lock)return;lock=true;const ok=x.dataset.a===cur.ans;
      box.querySelectorAll('.btn').forEach(y=>{if(y.dataset.a===cur.ans)y.classList.add('good')});
      const sum=`<small>${b.n} = ${b.ins} · ${b.f} · ${b.g}</small>`;
      if(!ok){x.classList.add('badc');streak=0;fb.innerHTML=`คำตอบ: <b>${cur.ans}</b> · เริ่มนับใหม่${sum}`}else{streak++;fb.innerHTML=`ถูก ติดกัน ${streak} ข้อ${sum}`}
      setTimeout(next,ok?1700:2800)})}
  next()})();

const STARS=[
 {t:'thai',id:'s-thai',p:'krajappi',h:'กระจับปี่ = ดีด',d:'ชื่อมี "ปี่" แต่ไม่ได้เป่า · ใช้ดีดสาย',x:'ซออู้ ซอด้วง ซอสามสาย = สี'},
 {t:'thai',id:'s-ching',p:'ching',h:'ฉิ่ง คุมอัตราจังหวะ',d:'สามชั้น = ช้า · สองชั้น = กลาง · ชั้นเดียว = เร็ว',x:'ชั้นยิ่งมาก ยิ่งช้า'},
 {t:'inst',id:'s-fam',h:'ดนตรีสากล ★★★',d:'5 กลุ่ม: String · Woodwind · Brass · Keyboard · Percussion',x:'S W B K P + R = Rhythm'},
 {t:'inst',id:'s-fam',f:'S',p:'violin',h:'เครื่องสาย String แบบสี',d:'Violin · Viola · Cello · Double bass ใช้คันชักสี',x:'แบบดีด: Guitar Harp Mandolin Ukulele'},
 {t:'inst',id:'s-fam',f:'K',p:'harpsi',h:'Harpsichord',d:'Keyboard ยุค Baroque · กลไก "ดีด" สาย',x:'Piano ใช้ค้อน "ตี" สาย → นิยมยุค Classic'},
 {t:'inst',id:'s-fam',f:'W',p:'oboe',h:'ลิ้นคู่ Double reed',d:'Oboe · Bassoon · English horn = Woodwind',x:'English horn ชื่อเรียกอีกชื่อ = Cor anglais',r:1},
 {t:'inst',id:'s-fam',f:'B',p:'euph',h:'Euphonium',d:'อยู่กลุ่ม Brass เป่าผ่าน Mouthpiece',x:'หน้าตาเหมือน Tuba ตัวเล็ก',r:1},
 {t:'inst',id:'s-chamber',n:4,h:'Quartet · Quintet · Octet',d:'Quartet 4 คน · Quintet 5 คน · Octet 8 คน',x:'String Quartet = Violin 2 + Viola 1 + Cello 1'},
 {t:'thai',id:'s-ens',p:'sosamsai',h:'ผู้นำวงไทย',d:'มโหรี → ซอสามสาย · เครื่องสาย → ซอด้วง/ขลุ่ย · ปี่พาทย์ → ระนาดเอก/ปี่',x:'มโหรี = เครื่องสาย + ปี่พาทย์'},
 {t:'inst',id:'s-fam',f:'S',p:'harp',h:'Lute · Banjo · Mandolin · Harp',d:'= String แบบดีด',x:'สไลด์ถามตรง: Lute อยู่กลุ่มใด → String'},
 {t:'inst',id:'s-fam',f:'P',p:'marimba',h:'Shaker · Xylophone',d:'= Percussion',x:'Marimba ก็ Percussion'},
 {t:'band',id:'stage',p:'drumset',h:'Guitar Bass Keyboard Drum = Shadow',d:'R = Rhythm · Big Band = W+B+R · Jazz/Big Band = ด้นสด',x:'Shadow ตัวอย่าง The Beatles'}
];
STARS.forEach((s,i)=>{const d=document.createElement('div');d.className='scard';d.style.animationDelay=(i*.07)+'s';
  d.innerHTML=`${s.p?`<div class="pic play">${svgOf(s.p)}</div>`:''}<span class="big">★ ${s.h}</span><span>${s.d}</span><span style="color:var(--mute);font-size:14.5px">${s.x}</span><button class="go">ไปที่บทเรียน ›</button>`;
  d.querySelector('.go').onclick=()=>{show(s.t);if(s.f)$(`#famBtns [data-f="${s.f}"]`).click();if(s.n)$(`#chBtns [data-n="${s.n}"]`).click();
    const el=document.getElementById(s.id)||document.body;setTimeout(()=>{const y=el.getBoundingClientRect().top+scrollY-110;window.scrollTo({top:y,behavior:'smooth'});el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')},60)};
  $('#starGrid').appendChild(d)});
$('#starQuiz').onclick=()=>{show('quiz');pStart(QS)};
(function cd(){const el=$('#cdown');if(!el)return;const ms=new Date('2026-12-19T13:30:00+07:00')-Date.now();
  el.textContent=ms>0?`อีก ${Math.floor(ms/3600000)} ชั่วโมง ${Math.floor(ms%3600000/60000)} นาที`:ms>-3*3600000?'กำลังสอบอยู่ · สู้ๆ':'สอบเสร็จแล้ว';setTimeout(cd,30000)})();
try{if('serviceWorker' in navigator&&/github\.io$/.test(location.hostname))navigator.serviceWorker.register('sw.js')}catch(e){}
let saved=null;try{saved=localStorage.getItem('mf_tab')}catch(e){}
if(saved&&document.getElementById(saved))show(saved);
})();
