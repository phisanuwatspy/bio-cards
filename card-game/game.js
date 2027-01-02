/* ศึกการ์ดเภสัช · ข้อมูลสร้างจาก src/card-game/build.py
   การ์ด {i:รหัส,c:บท,s:วิชา,n:ชื่อ,k:กลุ่มยา,f:[[หัวข้อ,[ข้อ]]],q:[[รหัส,ระดับ 0|1,โจทย์,[ถูก,ลวง×3],เหตุผล]],
          a:{n:ชื่อความสามารถ,c:ATP,x:[[จังหวะ,[[ผล,ค่า]]]],k:พลังโจมตี,h:เลือด}} ตัวละครมี k,h ส่วนเวทไม่มี (เขียนที่ src/card-game/ab-*.txt)
   variant ใบละ 3 (var.json สร้างจาก src/card-game/var.py) รหัสเป็น รหัสใบหลัก_1 ถึง _3 · ใช้บท สาย คู่ และภาพร่วมกับใบหลัก แต่มีความสามารถกับโจทย์ของตัวเอง
   เซฟ: S.ok[การ์ด]="รหัสข้อ.รหัสข้อ" ข้อที่เคยตอบถูก · S.miss[รหัสข้อ]=การ์ด ข้อที่ยังค้าง */
{
const REL='2 ม.ค. 22:07'; // วันของรุ่นนี้ stamp.py เขียนให้เอง วันไหนมีหลายรุ่นจะมีเวลาต่อท้าย
const $=i=>document.getElementById(i),app=$('app'),sheet=$('sheet');
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const br=s=>esc(s).replace(/\n/g,'<br>');
const rnd=n=>Math.floor(Math.random()*n),mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const SUB={drug:{n:'ยา',a:null},ap:{n:'A&P',a:'a31'},orchem:{n:'Orchem',a:'o07'},biochem:{n:'Biochem',a:'b08'}};
const CHAR=s=>s==='drug'||s==='ap',KIND=c=>CHAR(c.s)?'ตัวละคร':'เวท';
const SK=Object.keys(SUB);
let CARDS={},BYQ={},CH=[],CHM={},ART_D={},ready=false;

/* ---------- เซฟ ---------- */
const KEY='card-game-1',LS={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const fresh=()=>({v:1,ok:{},miss:{},wins:0,runs:0,best:0,hero:'',off:[],focus:'',len:3,mode:'run',bl:1,dw:0,fm:'l',pk:[],n1:'',n2:'',h2:'',snd:1,bs:{},at:0});
let S=Object.assign(fresh(),LS.get(KEY)||{}),RUN=LS.get(KEY+'-run'),cloud=null,ct=0,busy=false,again=false;
function save(){S.at=Date.now();LS.set(KEY,S);if(cloud){clearTimeout(ct);ct=setTimeout(push,2500)}}
async function push(){if(busy){again=true;return}busy=true;try{await cloud.set({json:JSON.stringify(S)})}catch(e){}busy=false;if(again){again=false;push()}}
let SV=JSON.stringify(RUN);const saveRun=()=>{SV=JSON.stringify(RUN);LS.set(KEY+'-run',RUN)};
function merge(o){ /* รวมความคืบหน้าจากอีกเครื่อง: ข้อที่ตอบถูกรวมกัน ที่เหลือใช้ของที่ใหม่กว่า */
  const ok={...o.ok};for(const k in S.ok)ok[k]=[...new Set(((ok[k]||'')+'.'+S.ok[k]).split('.').filter(Boolean))].join('.');
  const n=(o.at||0)>S.at?{...fresh(),...o}:S;
  /* บอสแต่ละตัว [เจอกี่ครั้ง, ชนะกี่ครั้ง, 1 ครั้งล่าสุดยังไม่ชนะ] */
  const bs={};for(const k of new Set([...Object.keys(S.bs||{}),...Object.keys(o.bs||{})])){const a=(S.bs||{})[k]||[0,0,0],b=(o.bs||{})[k]||[0,0,0];bs[k]=[Math.max(a[0],b[0]),Math.max(a[1],b[1]),((n.bs||{})[k]||a[0]&&a||b)[2]]}
  S={...n,ok,bs,wins:Math.max(S.wins,o.wins||0),runs:Math.max(S.runs,o.runs||0),best:Math.max(S.best,o.best||0),dw:Math.max(S.dw||0,o.dw||0)};LS.set(KEY,S);
}
async function link(){try{if(!window.claude||!claude.use)return;const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
  const d=db.doc('data/users/'+id+'/save'),s=await d.get();
  if(s.exists)merge(JSON.parse(s.data().json));if(s.metadata&&s.metadata.fromCache)return;
  cloud=d;if(Object.keys(S.ok).length)push();if(ready&&app.firstChild&&app.firstChild.dataset.p==='home')home()}catch(e){}}

/* ---------- การ์ด ---------- */
/* rt รหัสใบหลักของการ์ด (ความสัมพันธ์ โรค และภาพ อ้างใบหลักเสมอ) · rid แบบเดียวกันแต่รับรหัส */
const rt=c=>c.b||c.i,rid=i=>(CARDS[i]&&CARDS[i].b)||i;
const TH={},RL={};let LK=null;
function setLK(l){LK=l;l.t.forEach(([k,n,a,h])=>TH[k]={n,b:[a,h]});const put=(i,j,k,w)=>{if(i===j)return;const m=RL[i]=RL[i]||{},o=m[j];m[j]=[!o||o[0]===k?k:o[0]==='+'||k==='+'?o[0]:'x',o?o[1]:w]};
  l.r.forEach(([k,A,B,w])=>A.forEach(i=>B.forEach(j=>{put(i,j,k,w);if(k==='+')put(j,i,k,w)})));FOES.length=BOSS.length=0;l.f.forEach(f=>(f.s?BOSS:FOES).push(f))}
const okq=c=>(S.ok[c.i]||'').split('.').filter(Boolean),own=c=>c.i in S.ok;
const star=c=>{const n=okq(c).filter(x=>BYQ[x]===c.i).length,m=c.q.length;return !n?0:n>=m?3:n>=m/2?2:1};
const pic=c=>c.s==='drug'?ART.drug(ART_D[rt(c)]||''):ART.topic[c.c]||ART.topic[SUB[c.s].a];
/* MUG = ตัดเฉพาะหน้าตัวละครยาสำหรับรูปวงกลมเล็ก */
const MUG='24 7 72 72';
const svg=(s,v='-3 -3 126 126')=>`<svg viewBox="${v}" aria-hidden="true">${s}</svg>`;
/* ความสามารถ: [คำเต็ม, คำย่อบนการ์ด] · n คือตัวเลขหลังคูณพลังแล้ว */
const T={dm:[n=>`โจมตี ${n}`,n=>`ตี ${n}`],bk:[n=>`ได้เกราะ ${n}`,n=>`เกราะ ${n}`],he:[n=>`ฟื้นเลือดเรา ${n}`,n=>`เลือด +${n}`],
 ha:[n=>`ฟื้นเลือดตัวละครทุกตัว ${n}`,n=>`ฮีลทีม ${n}`],hf:[n=>`ฟื้นเลือดตัวละครที่บาดเจ็บสุด ${n}`,n=>`ฮีล ${n}`],dr:[n=>`จั่ว ${n} ใบ`,n=>`จั่ว ${n}`],at:[n=>`ได้ ATP ${n}`,n=>`ATP +${n}`],
 po:[n=>`ใส่พิษ ${n}`,n=>`พิษ ${n}`],wk:[n=>`ลดการโจมตีครั้งถัดไปของศัตรู ${n}`,n=>`ลดแรง ${n}`],st:[()=>'ศัตรูหยุด 1 เทิร์น',()=>'หยุดศัตรู'],vu:[n=>`ศัตรูเจ็บเพิ่ม 50% นาน ${n} เทิร์น`,n=>`เปราะ ${n}`],
 ak:[()=>'ทำลายเกราะศัตรู',()=>'พังเกราะ'],bf:[n=>`ตัวละครทุกตัวโจมตี +${n}`,n=>`ทีมแรง +${n}`],bh:[n=>`ตัวละครทุกตัวเลือดสูงสุด +${n}`,n=>`ทีมอึด +${n}`],b1:[n=>`ตัวละครที่แรงสุดโจมตี +${n}`,n=>`ตัวเด่น +${n}`],
 nx:[n=>`ใบถัดไปแรง ×${1+n/10}`,n=>`ใบต่อไป ×${1+n/10}`],hi:[n=>`โจทย์ถัดไปตัดตัวลวง ${n} ข้อ`,n=>`ตัดลวง ${n}`],di:[n=>`ใบถัดไปถูกลง ${n} ATP`,n=>`ลดค่า ${n}`],
 da:[n=>`โจมตี ${n} ต่อตัวละคร 1 ตัวในสนาม`,n=>`ตี ${n}×ตัว`],dc:[n=>`โจมตี ${n} ต่อข้อที่ตอบถูกติดกัน`,n=>`ตี ${n}×คอมโบ`],dh:[n=>`โจมตี ${n} ต่อการ์ด 1 ใบในมือ`,n=>`ตี ${n}×มือ`],ex:[n=>`โจมตี ${n} ถ้าศัตรูเหลือเลือดไม่ถึงครึ่ง ไม่งั้นโจมตีครึ่งเดียว`,n=>`ปิดฉาก ${n}`],
 si:[()=>'ปิดความสามารถศัตรูจนจบด่าน',()=>'ปิดสกิล'],rv:[()=>'ชุบตัวละครที่ล้มล่าสุด ถ้าไม่มีให้ฟื้นเลือดเรา 5',()=>'ชุบชีวิต'],mx:[n=>`คูณพิษที่มีอยู่ ${n} เท่า`,n=>`พิษ ×${n}`],px:[n=>`โจมตี ${n} ต่อพิษ 1 หน่วย`,n=>`ตี ${n}×พิษ`],
 rl:[()=>'ตัวละครทุกตัวโจมตีทันที',()=>'สั่งตีทันที'],tt:[()=>'ความสามารถจบเทิร์นของทุกตัวทำงานทันที',()=>'กดซ้ำสกิล'],rd:[n=>`เปลี่ยนการ์ดในมือทั้งหมด แล้วโจมตี ${n}`,n=>`เปลี่ยนมือ ตี ${n}`],th:[n=>`ตัวละครทุกตัวได้หนาม ${n}`,n=>`ทีมหนาม ${n}`],
 cl:[()=>`${inD()?'ล้างพิษและสถานะแย่ของเรา ':'ล้างพิษ '}ฟื้นเลือดเรา 2`,()=>'ล้างพิษ เลือด +2'],
 gd:[()=>'ยืนกันด้านหน้า',()=>'ตัวกัน'],ar:[n=>`เจ็บน้อยลงครั้งละ ${n}`,n=>`ลดเจ็บ ${n}`],au:[n=>`เพื่อนในสนามโจมตี +${n}`,n=>`เพื่อน +${n}`],pi:[()=>'โจมตีทะลุเกราะ',()=>'เจาะเกราะ'],im:[()=>'ไม่โดนท่ากวาด',()=>'หลบกวาด'],pz:[n=>`โจมตีแล้วใส่พิษ ${n}`,n=>`ดาบพิษ ${n}`],
 gr:[n=>`โจมตี +${n} ทุกเทิร์น`,n=>`โตขึ้น ${n}`],rg:[n=>`ฟื้นเลือดตัวเอง ${n} ทุกเทิร์น`,n=>`ฟื้นเอง ${n}`],by:[()=>'กันการโดนตีครั้งแรก',()=>'กันครั้งแรก']};
const TP={th:[n=>`ใครตีต้องเจ็บ ${n}`,n=>`หนาม ${n}`]};
/* ข้อเสียของ variant ผลข้างเคียง กับโบนัสของ variant ข้อบ่งใช้ */
Object.assign(T,{lo:[n=>`แลกกับเราเสียเลือด ${n}`,n=>`เราเลือด −${n}`],na:[n=>`แลกกับเทิร์นหน้าเราได้ ATP น้อยลง ${n}`,n=>`ATP หน้า −${n}`],nd:[n=>`แลกกับเทิร์นหน้าเราจั่วน้อยลง ${n} ใบ`,n=>`จั่วหน้า −${n}`],fi:[()=>'ถ้าตรงโรค โบนัสเป็นสองเท่า',()=>'โรค ×2']});
const TR={s:['เมื่อลงสนาม',''],t:['ทุกจบเทิร์น','จบเทิร์น '],d:['เมื่อล้ม','ล้ม '],r:['เมื่อตอบข้ออื่นถูก','ถูก '],w:['เมื่อตอบผิด','ผิด '],h:['เมื่อถูกตี','โดนตี '],p:['',''],c:['','']};
/* พลัง: ตัวเลขที่คูณได้โตตามดาว ข้อยาก คอมโบ แก้มือ และตัวเร่ง ส่วนผลแบบนับครั้งคงที่ */
const SC=new Set(['dm','bk','he','ha','hf','da','dc','dh','ex','rd']),val=(k,n,m)=>SC.has(k)?Math.max(1,Math.round(n*m)):n;
/* fl: ตอนนี้กำลังคิดแทนบอต (สลับมุมมองด้วย flip) */
let fl=0;
const TD={st:['ตัวละครฝ่ายตรงข้ามไม่ตี 1 เทิร์น','หยุดศัตรู'],si:['ปิดความสามารถทีมตรงข้ามที่อยู่ในสนาม','ปิดสกิล'],im:['เวทและความสามารถตีไม่โดน','หลบเวท'],fi:['โจมตี +1','แรง +1']};
const inD=()=>RUN&&RUN.duel&&app.firstChild&&app.firstChild.dataset.p==='bat';
const base=c=>fl||(inD()&&RUN.pv)?1:1+star(c)*.1,wd=(t,k)=>(t==='p'&&TP[k])||(TD[k]&&inD()&&TD[k].map(x=>()=>x))||T[k];
const abT=(c,m=base(c))=>c.a.x.map(([t,l])=>`<p>${TR[t][0]&&!(t==='s'&&/lo|na|nd/.test(l[0][0]))?`<i>${TR[t][0]}</i> `:''}${l.map(([k,n])=>wd(t,k)[0](val(k,n,m))).join(', ')}</p>`).join('');
const abS=(c,m=base(c),x=c.a.x)=>x.map(([t,l])=>TR[t][1]+l.map(([k,n])=>wd(t,k)[1](val(k,n,m))).join(', ')).join(', ');
const stat=(c,m=base(c))=>({k:Math.max(1,Math.round(c.a.k*m)),h:Math.round(c.a.h*m)});
const ATK=n=>`<span class="ak"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 1l5 7 8-3 0 9 7 6-7 6 0 9-8-3-5 7-5-7-8 3 0-9-7-6 7-6 0-9 8 3z" fill="#f2553d" stroke="#fff6e4" stroke-width="2.5" stroke-linejoin="round"/></svg><b>${n}</b></span>`;
const HP=n=>`<span class="hl"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 37C4 25 2 18 2 13 2 6 7 3 11.500 3 15 3 18 5 20 8c2-3 5-5 8.500-5C33 3 38 6 38 13c0 5-2 12-18 24z" fill="#1c7f4d" stroke="#fff6e4" stroke-width="2.5" stroke-linejoin="round"/></svg><b>${n}</b></span>`;
/* ชื่อใต้ตัวละครในสนาม: ชื่อยาวขึ้นสองบรรทัดตัวเล็กลง ไม่ตัดท้าย */
/* ชื่อยาวพอดีช่องเสมอ: --l คือจำนวนตัวอักษรของคำที่ยาวที่สุด ให้ CSS ย่อตัวอักษรตาม */
const PRE=/\b(Hydroxy|Hydrochloro|Medroxy|Methyl|Cyclo|Beclo|Trimetho|Dextro|Hypothalamus|Photo|Chemo|Spino|Neuro|Glyco|Tubero|Para|Hyper|Hypo|Dehydro|Mammillo|Electro|Fibro|Carboxy|Phospho|Amino)(?=[a-z]{8})/g,wl=n=>Math.max(6,...n.split(/[\s\/\u200b\u00ad-]+/).filter(w=>!/[\u0e00-\u0e7f]/.test(w)).map(w=>w.length)),
  nmu=n=>{n=n.replace(' (DMPA)','');const t=n.replace(/\//g,'/\u200b').replace(PRE,(m,_,i)=>n.slice(i).match(/^[A-Za-z]+/)[0].length>14?m+'\u00ad':m);return `<b class="nme${n.length>(/[ -]/.test(n)?10:12)?' nl':''}"><span style="--l:${wl(t)}">${esc(t)}</span></b>`};
/* การ์ดภาพใหม่: ยาที่มีภาพวาดใน gold/<ชื่อ>-1.webp พื้นใส เห็นได้เลยในกรอบเงิน ใบที่ครบ 3 ดาวเป็นการ์ดทอง ของคู่แข่งเป็นกรอบทองเสมอ · [กว้าง,สูง,กลางหน้า x,y,รัศมีหัว,ค่าเฉพาะวงกลมเล็กถ้าต่างกัน] หน่วยพิกเซลของภาพ · เปลี่ยนภาพให้เปลี่ยนเลขท้ายชื่อไฟล์ */
const GD={augmentin:[735,600,440,172,98,[329,125,62]],amoxicillin:[670,659,395,177,58],cloxacillin:[690,700,327,140,62,0,675],penicillin:[610,414,296,105,76,[296,62,105],412],febuxostat:[420,440,237,104,58,0,369],allopurinol:[416,499,262,134,48,0,419],sulfasalazine:[485,277,330,57,50,0,275],leflunomide:[534,383,324,75,46,0,350],colchicine:[392,412,209,80,42,0,381],hydroxychloroquine:[447,630,231,92,48,0,559],methotrexate:[819,442,429,90,55,0,440],prednisolone:[790,428,338,71,44,0,402],morphine:[438,646,190,88,46,0,642],tramadol:[445,767,242,83,48],etoricoxib:[712,470,262,116,50,0,359],celecoxib:[533,442,275,82,60,0,440],meloxicam:[408,547,296,95,48,0,543],piroxicam:[690,560,335,66,46,0,489],indomethacin:[690,792,393,142,50,0,715],diclofenac:[429,680,153,87,46],
  fluoxetine:[632,960,316,202,90,0,916],ibuprofen:[662,960,342,133,98,0,912],paracetamol:[510,960,255,142,96,0,912],naproxen:[581,960,304,167,88,[322,162,83],915],sertraline:[554,960,333,128,103,0,914],glargine:[683,960,345,195,113,0,912],salbutamol:[636,960,334,188,95,[314,178,90],914],budefor:[658,960,347,266,93,[355,304,137],913],montelukast:[582,960,326,250,76,[275,252,64]],azithromycin:[601,960,297,253,92,[268,255,88],915],ceftriaxone:[603,960,327,298,98,[250,355,84],915],levofloxacin:[662,960,324,132,98,[279,125,92],912],meropenem:[672,960,330,265,100,[325,275,76]],epinephrine:[580,960,297,241,103,[301,267,97],914],omeprazole:[632,960,318,101,79,[339,95,77],913],famotidine:[450,960,224,245,104,[228,455,76],915],levetiracetam:[639,960,314,168,105,0,912],phenytoin:[493,960,189,336,81,[118,366,79],914],valproate:[705,960,359,142,98,[332,130,93],910],
  amitriptyline:[643,960,355,122,98,[355,125,98],913],calcipotriol:[657,960,345,218,120,[365,165,95],912],clobetasol:[627,960,330,165,98,[375,160,85],862],latanoprost:[650,960,325,200,110,[325,250,80],915],acetazolamide:[601,960,300,225,98,[180,260,85],916],ferrous:[595,960,297,185,105,[290,165,92],914],folic:[615,960,320,215,100,[290,225,88],916],b12:[525,960,262,175,100,[262,180,95],914],doxorubicin:[652,960,330,175,100,[355,200,88],915],paclitaxel:[526,960,263,185,105,[263,235,82],915],trastuzumab:[584,960,292,190,105,[290,330,80],915],ketoprofen:[575,960,285,200,108,[265,300,80],915],cefepime:[647,960,325,228,112,[380,145,78]],cephalexin:[705,960,352,178,103,[350,115,90],910],clarithromycin:[593,960,297,165,95,[325,152,90],913],ciprofloxacin:[618,960,310,213,118,[325,165,92],914],metronidazole:[737,960,368,190,108,[365,225,92]],doxycycline:[616,960,300,180,95,[260,165,85],912],
  gentamicin:[653,960,355,170,100,[318,165,72],914],clindamycin:[583,960,291,556,128,[291,775,88],-1],tmpsmx:[726,960,350,190,115,[347,170,148],909],fluconazole:[648,960,350,178,104,[368,165,88]],oseltamivir:[600,960,300,170,100,[325,165,85],913],isoniazid:[616,960,335,265,104,[350,195,85],915],escitalopram:[671,960,385,175,104,[360,115,85],910],fluvoxamine:[548,960,273,172,100,[275,115,82],913],paroxetine:[627,960,313,190,111,[318,270,90],913],duloxetine:[671,960,338,203,118,[340,130,85],911],venlafaxine:[677,960,345,190,111,[350,135,92],912],bupropion:[647,960,318,200,111,[198,265,92],914],mirtazapine:[651,960,335,190,111,[395,245,88],910],olanzapine:[778,960,420,205,115,[385,210,115]],aripiprazole:[697,960,348,195,118,[345,125,85],911],haloperidol:[566,960,283,185,104,[290,250,100],914],risperidone:[622,960,305,200,111,[310,215,95],913],quetiapine:[699,960,350,200,118,[352,110,85],930],lithium:[664,960,332,210,118,[333,230,90],912],lorazepam:[633,960,320,190,111,[340,155,105],912],alprazolam:[629,960,305,190,112,[190,172,100]],naltrexone:[592,960,300,277,160,[300,108,78],912],canagliflozin:[627,960,313,198,116,[310,115,78],912],dapagliflozin:[644,960,322,202,118,[400,135,88],912],sitagliptin:[688,960,344,212,124,[345,100,76],910],vildagliptin:[603,960,305,190,112,[325,115,84],914],pioglitazone:[615,960,308,194,114,[325,325,85],915],levothyroxine:[657,960,329,208,122,[310,165,82],912],methimazole:[675,960,338,240,140,[365,130,88],909],carbimazole:[605,960,303,205,112,[350,225,86]],reginsulin:[661,960,330,225,130,[325,110,76],912],aspart:[682,960,345,215,124,[465,145,92]],alendronate:[539,960,315,193,112,[282,185,100],914],teriparatide:[622,960,311,198,115,[310,175,76],913],cinacalcet:[587,960,295,192,112,[210,140,98],913],octreotide:[660,960,330,211,122,[337,125,80],912],cabergoline:[585,960,292,186,108,[325,185,82],914],gliclazide:[653,960,326,209,121,[275,135,92],912],glimepiride:[634,960,317,202,117,[318,300,88],913],terbutaline:[616,960,300,230,115,[300,318,72],915],salmeterol:[617,960,310,187,106,[285,165,95],913],formoterol:[665,960,330,215,120,[268,265,72],913],ipratropium:[644,960,330,205,115,[352,114,76],911],budesonide:[688,960,355,220,125,[362,125,80],912],fluticasone:[638,960,320,205,115,[292,150,98],913],beclomethasone:[655,960,320,192,109,[345,125,86],912],methylprednisolone:[649,960,335,215,118,[205,228,66],914],theophylline:[602,960,310,210,112,[300,292,76],914],codeine:[547,960,290,180,98,[285,175,95],913],dextromethorphan:[594,960,300,200,112,[325,125,84],911],ambroxol:[705,960,355,226,128,[350,125,84]],aspirinlow:[627,960,313,205,115,[316,205,80],913],atorvastatin:[646,960,320,205,116,[228,190,92]],hctz:[682,960,345,214,122,[365,120,80],911],chlorthalidone:[600,960,300,200,110,[285,215,86],914],lisinopril:[626,960,315,225,115,[290,235,82],914],ramipril:[655,960,330,200,112,[334,240,74],913],valsartan:[610,960,270,165,92,[318,92,62]],telmisartan:[598,960,300,190,108,[300,165,66],913],atenolol:[445,960,222,172,97,[235,147,100],913],metoprolol:[570,960,300,185,104,[290,105,72],913],carvedilol:[677,960,338,215,122,[340,125,60]],nifedipine:[706,960,355,225,128,[365,245,78],874],loperamide:[734,960,360,216,122,[333,155,92]],racecadotril:[669,960,345,212,120,[369,150,84],912],bisacodyl:[630,960,315,198,112,[321,168,66]],senna:[635,960,317,198,112,[331,185,80]],lactulose:[640,960,320,200,113,[305,205,92],913],macrogol:[646,960,322,200,114,[320,172,86],913],mesalazine:[642,960,321,200,114,[291,158,84]],ethinylestradiol:[602,960,301,192,109,[334,290,80],915],levonorgestrel:[634,960,317,203,113,[317,268,80],913],norethisterone:[676,960,330,200,114,[266,145,98],911],dmpa:[613,960,310,198,110,[312,200,98],914],drospirenone:[631,960,315,196,112,[309,228,66],929],coc:[728,960,364,222,126,[377,155,150],908],ulipristal:[592,960,296,200,108,[317,325,80],914],clomiphene:[613,960,306,196,109,[222,175,88],913],letrozole:[667,960,333,206,118,[334,150,86],912],hcg:[627,960,313,200,112,[205,312,90],915],follitropin:[553,960,277,185,103,[316,165,90],912],testosterone:[631,960,315,198,112,[327,265,96],914],finasteride:[760,960,379,205,116,[379,138,98]],
  dutasteride:[673,960,338,203,116,[338,133,71],913],desmopressin:[517,960,241,196,112,[238,142,86],913],oxytocin:[680,960,351,203,116,[351,148,96],912],ergometrine:[637,960,282,200,114,[278,175,98],914],carboprost:[693,960,346,206,118,[346,113,72],911],bromocriptine:[563,960,280,210,120,[280,398,66],914],hydrocortisone:[605,960,302,200,114,[302,261,56],922],prednisone:[656,960,321,203,116,[321,131,71],913],dexamethasone:[553,960,277,200,114,[277,180,67],915],betamethasone:[651,960,337,203,116,[337,156,72],912],deflazacort:[426,960,222,206,118,[222,405,65],914],triamcinolone:[628,960,360,203,116,[360,263,67],913],fludrocortisone:[623,960,354,206,118,[354,281,68]],ciclesonide:[603,960,325,200,114,[325,85,68]],mometasone:[645,960,338,203,116,[338,178,71],913],mifepristone:[653,960,399,206,118,[396,140,86],913],levodopa:[666,960,340,206,118,[258,406,69],913],pramipexole:[540,960,287,196,112,[303,282,64],915],selegiline:[670,960,320,206,118,[328,201,86],911],entacapone:[717,960,358,210,120,[368,271,73],907],sumatriptan:[668,960,333,203,116,[333,128,74],912],propranolol:[602,960,312,203,116,[245,189,75],915],gabapentin:[590,960,292,200,114,[261,244,75],915],pregabalin:[644,960,313,206,118,[297,189,86],913],carbamazepine:[618,960,296,210,120,[261,291,72],915],oxcarbazepine:[639,960,331,203,116,[340,183,56],895],lamotrigine:[587,960,316,200,114,[260,136,75]],topiramate:[627,960,320,203,116,[299,164,80],912],brivaracetam:[641,960,323,287,164,[182,811,87]],travoprost:[666,960,344,203,116,[340,142,71],913],bimatoprost:[610,960,287,210,120,[315,272,67],914],dorzolamide:[584,960,289,200,114,[261,214,78],914],brinzolamide:[616,960,324,200,114,[357,118,74],912],brimonidine:[626,960,309,210,120,[268,283,66],913],apraclonidine:[514,960,254,196,112,[141,167,70],912],pilocarpine:[644,960,321,203,116,[321,204,78],913],sodiumbicarbonate:[697,960,352,206,118,[366,127,97],911],tamsulosin:[659,960,347,206,118,[386,134,107]],silodosin:[637,960,331,203,116,[331,132,90],912],alfuzosin:[648,960,318,203,116,[318,129,92],913],doxazosin:[822,960,412,234,134,[412,188,100],902],terazosin:[671,960,334,206,118,[401,148,91],912],sildenafil:[673,960,336,206,118,[336,131,85],913],tadalafil:[610,960,305,203,116,[290,215,77],914],oxybutynin:[662,960,333,206,118,[385,186,114],910],solifenacin:[479,960,238,192,110,[238,132,89],913],tolterodine:[631,960,325,203,116,[294,171,94],912],fesoterodine:[631,960,330,210,120,[330,290,73]],mirabegron:[644,960,321,203,116,[321,144,99],912],vibegron:[618,960,311,200,114,[275,116,89],912],potassiumcitrate:[602,960,316,200,114,[327,140,94],928],vitamina:[651,960,323,203,116,[303,241,81],914],vitamind3:[617,960,305,203,116,[318,216,85],914],vitamine:[597,960,301,200,114,[301,165,88],912],vitamink1:[671,960,333,206,118,[333,131,94],911],vitaminb1:[663,960,339,206,118,[420,143,96],911],vitaminb6:[665,960,336,210,120,[336,273,102],911],vitaminc:[601,960,334,203,116,[423,264,87],914],calciumcarbonate:[628,960,324,206,118,[342,319,95],914],mannitol:[636,960,310,203,116,[183,161,80],912],tropicamide:[599,960,339,203,116,[375,212,92],913],cyclopentolate:[622,960,309,200,114,[309,230,124],913],phenylephrine:[634,960,313,203,116,[313,227,66],915],tobramycin:[622,960,322,203,116,[322,130,75],913],ketorolaceye:[601,960,310,203,116,[310,231,80],913],dopamine:[641,960,361,206,118,[468,269,75],914],vasopressin:[612,960,304,203,116,[240,216,71],915],atropine:[615,960,287,203,116,[287,218,80],914],adenosine:[631,960,320,203,116,[303,170,77],912],amiodarone:[615,960,312,203,116,[336,114,82],912],lidocaine:[575,960,289,200,114,[277,170,81],913],magnesiumsulfate:[630,960,328,203,116,[328,195,86],913],naloxone:[677,960,312,203,116,[278,118,81],912],flumazenil:[679,960,325,206,118,[247,133,80],912],acetylcysteine:[656,960,312,206,118,[312,174,78],912],fomepizole:[587,960,286,200,114,[286,180,78],913],ethanol:[626,960,298,210,120,[271,209,82]],dextrose:[635,960,346,203,116,[366,179,80],913],calciumgluconate:[591,960,336,203,116,[391,199,75],915],amlodipine:[594,960,312,206,118,[312,114,93],912],diltiazem:[672,960,297,210,120,[253,190,87],913],verapamil:[635,960,315,206,118,[343,86,94],912],esomeprazole:[453,960,238,206,118,[238,201,86],915],pantoprazole:[635,960,308,210,120,[308,155,103],912],rabeprazole:[663,960,296,210,120,[269,146,105],912],aluminumhydroxide:[653,960,340,214,122,[340,133,114],912],magnesiumhydroxide:[665,960,346,206,118,[383,175,92]],sucralfate:[639,960,336,210,120,[368,184,102],913],misoprostol:[591,960,305,224,128,[329,293,71],915],metoclopramide:[658,960,282,206,118,[282,135,101],911],domperidone:[648,960,270,228,130,[231,316,76],913],erythromycin:[674,960,348,206,118,[370,126,90],913],ondansetron:[685,960,342,206,118,[342,126,100],912],mitotane:[667,960,370,206,118,[405,122,92],913],donepezil:[658,960,333,206,118,[333,154,95],912],memantine:[695,960,347,203,116,[347,94,86],911],timolol:[652,960,351,210,120,[351,141,106],912],norepinephrine:[634,960,320,210,120,[309,189,85],915],alprostadil:[685,960,348,220,126,[348,226,85],912],calciumcitrate:[701,960,347,206,118,[347,123,100],911],magnesiumoxide:[581,960,333,234,134,[374,355,93],915],potassiumchloride:[618,960,321,210,120,[321,122,111],913],ferrousfumarate:[638,960,321,231,132,[309,331,85],914],ironpolysaccharide:[601,960,288,210,120,[288,205,101],914],zincsulfate:[617,960,341,214,122,[372,151,127],912],omega3:[574,960,312,220,126,[357,234,93],914],probiotics:[615,960,322,217,124,[322,178,126],912],coq10:[623,960,313,210,120,[328,143,117],912],tacrolimusointment:[696,960,333,210,120,[295,103,116],907],pimecrolimus:[686,960,316,214,122,[271,136,127],912],calcipotriolbeta:[729,960,363,228,130,[377,141,176],909],tazarotene:[626,960,325,210,120,[325,160,106],913],adapalene:[480,960,301,217,124,[321,117,107],913],tretinoin:[655,960,329,228,130,[329,278,102],913],benzoylperoxide:[628,960,299,214,122,[299,184,121],914],ivermectincream:[612,960,304,214,122,[334,120,95],912],permethrin:[720,960,396,214,122,[459,196,102]],ketoconazoletopical:[618,960,288,228,130,[262,207,100],913],terbinafine:[700,960,352,210,120,[350,135,97],911],cyclophosphamide:[634,960,315,206,118,[315,111,94],912],ifosfamide:[597,960,311,210,120,[319,215,90],913],cisplatin:[581,960,335,206,118,[320,161,86],915],carboplatin:[615,960,319,206,118,[315,109,94],912],oxaliplatin:[648,960,315,210,120,[315,155,96],914],epirubicin:[577,960,335,210,120,[361,167,95],914],daunorubicin:[649,960,319,210,120,[335,203,90],914],docetaxel:[626,960,335,210,120,[394,224,85],915],vincristine:[633,960,318,210,120,[310,120,91],912],vinblastine:[683,960,352,224,128,[289,121,101]],etoposide:[641,960,305,220,126,[243,230,96],913],irinotecan:[613,960,270,224,128,[360,176,97],913],fluorouracil:[561,960,215,217,124,[98,191,88],915],capecitabine:[663,960,339,214,122,[333,202,90],913],gemcitabine:[613,960,318,210,120,[334,146,92],913],imatinib:[650,960,343,214,122,[419,238,91],912],metformin:[678,960,359,220,126,[329,131,97],912],empagliflozin:[650,960,344,217,124,[336,262,87],914],tiotropium:[656,960,343,220,126,[333,182,97],913],zafirlukast:[676,960,339,217,124,[388,143,94],912],carbocisteine:[666,960,336,217,124,[346,147,98],911],furosemide:[655,960,331,220,126,[339,252,88],914],spironolactone:[672,960,357,217,124,[355,154,101],911],enalapril:[609,960,322,224,128,[311,376,97],913],losartan:[623,960,301,214,122,[261,117,92],912],bisoprolol:[626,960,314,214,122,[337,117,91],912]},
  GI={d02wpfq:'augmentin',d02vlb2:'amoxicillin',d020525:'cloxacillin',d0272ah:'penicillin',d01gono:'febuxostat',d0175co:'allopurinol',d015xxb:'sulfasalazine',d01znh3:'leflunomide',d01ydja:'colchicine',d015ltr:'hydroxychloroquine',d015jr8:'methotrexate',d01236d:'prednisolone',d05236d:'prednisolone',d09236d:'prednisolone',d01mhbj:'morphine',d01i549:'tramadol',d01ofcv:'etoricoxib',d01wv11:'celecoxib',d01d1zk:'meloxicam',d01kjxb:'piroxicam',d01cqoo:'indomethacin',d0169vr:'diclofenac',
  d03z072:'fluoxetine',d01d1zv:'ibuprofen',d01nc1m:'paracetamol',d01zhuc:'naproxen',d03q4o8:'sertraline',d04bcl4:'glargine',d05f9qv:'salbutamol',d12f9qv:'salbutamol',d057eqo:'budefor',d05bub0:'montelukast',d02gwgm:'azithromycin',d029kpj:'ceftriaxone',d02y09h:'levofloxacin',d0266f7:'meropenem',d05r34q:'epinephrine',d12r34q:'epinephrine',d073mot:'omeprazole',d07lh4r:'famotidine',d10ezin:'levetiracetam',d109y7n:'phenytoin',d03eef7:'valproate',d10eef7:'valproate',
  d03sbbw:'amitriptyline',d10sbbw:'amitriptyline',d15pb9u:'calcipotriol',d09rep3:'clobetasol',d15rep3:'clobetasol',d110lzq:'latanoprost',d11r1l6:'acetazolamide',d14og4l:'ferrous',d14whai:'folic',d14366o:'b12',d16b1o1:'doxorubicin',d16xkye:'paclitaxel',d168olt:'trastuzumab',d017s1c:'ketoprofen',d027ck1:'cefepime',d024hos:'cephalexin',d0265e9:'clarithromycin',d02epr6:'ciprofloxacin',d02zp44:'metronidazole',d15tj6d:'metronidazole',d02rzbj:'doxycycline',
  d02ejdo:'gentamicin',d02p2ko:'clindamycin',d15e4cc:'clindamycin',d02h4iy:'tmpsmx',d029e1x:'fluconazole',d02byh8:'oseltamivir',d025ma2:'isoniazid',d037g2p:'escitalopram',d031kqd:'fluvoxamine',d03b2pu:'paroxetine',d0367a4:'duloxetine',d1067a4:'duloxetine',d03hmnc:'venlafaxine',d03zv47:'bupropion',d03zvlb:'mirtazapine',d038l34:'olanzapine',d03vik9:'aripiprazole',d033rvq:'haloperidol',d03s9cz:'risperidone',d03evhm:'quetiapine',d036ytt:'lithium',d03pimu:'lorazepam',d033vxa:'alprazolam',d03zoih:'naltrexone',d04za6q:'canagliflozin',d0472vf:'dapagliflozin',d04m88b:'sitagliptin',d0424ia:'vildagliptin',d041z5m:'pioglitazone',d049zx3:'levothyroxine',d04vlc8:'methimazole',d04orda:'carbimazole',d049pre:'reginsulin',d127xk9:'reginsulin',d04fsyo:'aspart',d04dq10:'alendronate',d040d5d:'teriparatide',d04an3w:'cinacalcet',d041uop:'octreotide',d04j12s:'cabergoline',d04rmsb:'gliclazide',d046ppo:'glimepiride',d05g25m:'terbutaline',d05nwr7:'salmeterol',d05lflo:'formoterol',d05au87:'ipratropium',d059ofd:'budesonide',d099ofd:'budesonide',d057u4y:'fluticasone',d097u4y:'fluticasone',d05k3cw:'beclomethasone',d09k3cw:'beclomethasone',d05u3dz:'methylprednisolone',d09u3dz:'methylprednisolone',d05p3tc:'theophylline',d05g0ga:'codeine',d055cd0:'dextromethorphan',d05nm5p:'ambroxol',d06q9uv:'aspirinlow',d06xb5b:'atorvastatin',d060y2o:'hctz',d060odj:'chlorthalidone',d063axo:'lisinopril',d06pqtx:'ramipril',d06pbc5:'valsartan',d06ronb:'telmisartan',d06f0kb:'atenolol',d06n8dw:'metoprolol',d06uykk:'carvedilol',d060tem:'nifedipine',d07bzxh:'loperamide',d07p5mi:'racecadotril',d07uqbl:'bisacodyl',d07fxwy:'senna',d07qnrz:'lactulose',d07gdlf:'macrogol',d07xdhm:'mesalazine',d08eh0x:'ethinylestradiol',d08ejko:'levonorgestrel',d083dvd:'levonorgestrel',d08coqa:'norethisterone',d08ptda:'dmpa',d08kwtn:'drospirenone',d085kyy:'coc',d08lqj8:'ulipristal',d08ba2f:'clomiphene',d08q0l5:'letrozole',d085lt5:'hcg',d08ettn:'follitropin',d08qt8o:'testosterone',d08e6u5:'finasteride',d13e6u5:'finasteride',
  d08o789:'dutasteride',d13o789:'dutasteride',d08vonp:'desmopressin',d13vonp:'desmopressin',d08l9hw:'oxytocin',d08xqfq:'ergometrine',d083icy:'carboprost',d08uzty:'bromocriptine',d097v3t:'hydrocortisone',d127v3t:'hydrocortisone',d09g0fd:'hydrocortisone',d15g0fd:'hydrocortisone',d09tswm:'prednisone',d090kgv:'dexamethasone',d09lvv9:'betamethasone',d095k70:'betamethasone',d155k70:'betamethasone',d09d7z2:'deflazacort',d09zgg5:'triamcinolone',d15zgg5:'triamcinolone',d09yvef:'fludrocortisone',d09bxen:'ciclesonide',d098rsd:'mometasone',d158rsd:'mometasone',d09dt3e:'mifepristone',d108ggf:'levodopa',d103be1:'pramipexole',d100usa:'selegiline',d10ocb1:'entacapone',d106wbv:'sumatriptan',d10cqxx:'propranolol',d10nuh4:'gabapentin',d100jws:'pregabalin',d10folz:'carbamazepine',d102h0s:'oxcarbazepine',d101twg:'lamotrigine',d10ervt:'topiramate',d10r3ae:'brivaracetam',d11ixpt:'travoprost',d11613n:'bimatoprost',d11yhj5:'dorzolamide',d11921b:'brinzolamide',d11yvpb:'brimonidine',d11z3qe:'apraclonidine',d11iqbh:'pilocarpine',d12tipp:'sodiumbicarbonate',d139z64:'tamsulosin',d130n2o:'tamsulosin',d13du2r:'silodosin',d13lvei:'alfuzosin',d13y2dy:'doxazosin',d13os7a:'terazosin',d13jcim:'sildenafil',d13k4ij:'tadalafil',d13d720:'oxybutynin',d130rw4:'solifenacin',d133mt4:'tolterodine',d130ho0:'fesoterodine',d13hfkx:'mirabegron',d134ikp:'vibegron',d13l165:'potassiumcitrate',d148n74:'vitamina',d14t7om:'vitamind3',d148n78:'vitamine',d14t7rf:'vitamink1',d14t7mq:'vitaminb1',d14t7mt:'vitaminb6',d148n76:'vitaminc',d146bob:'calciumcarbonate',d11ga47:'mannitol',d11bxci:'tropicamide',d11e0eb:'cyclopentolate',d119bta:'phenylephrine',d115vgf:'tobramycin',d11gcw6:'ketorolaceye',d12nylo:'dopamine',d12j05q:'vasopressin',d12f133:'atropine',d11bom1:'atropine',d12ui2d:'adenosine',d12v6jg:'amiodarone',d12sbvv:'lidocaine',d1247d3:'magnesiumsulfate',d12l3th:'naloxone',d12zdky:'flumazenil',d125nft:'acetylcysteine',d12ou01:'fomepizole',d12amvg:'ethanol',d126c06:'dextrose',d1251hw:'calciumgluconate',d06z1md:'amlodipine',d060kx6:'diltiazem',d06th98:'verapamil',d07rz57:'esomeprazole',d07shha:'pantoprazole',d074oge:'rabeprazole',d07rywg:'aluminumhydroxide',d07oafr:'magnesiumhydroxide',d07qycp:'sucralfate',d07jxck:'misoprostol',d07jx1s:'metoclopramide',d0725rh:'domperidone',d07uc6y:'erythromycin',d11f27d:'erythromycin',d15kbjy:'erythromycin',d07atry:'ondansetron',d09qmas:'mitotane',d10kopb:'donepezil',d10vck9:'memantine',d1141rp:'timolol',d123zgp:'norepinephrine',d13qggy:'alprostadil',d147kqs:'calciumcitrate',d145jhc:'magnesiumoxide',d145rkx:'potassiumchloride',d14ax0k:'ferrousfumarate',d14d4gj:'ironpolysaccharide',d14hndn:'zincsulfate',d14jk3b:'omega3',d14qwwi:'probiotics',d14cyu1:'coq10',d15s5gj:'tacrolimusointment',d15vfl0:'pimecrolimus',d15hmi4:'calcipotriolbeta',d15wouk:'tazarotene',d153evm:'adapalene',d152md9:'tretinoin',d155kgo:'benzoylperoxide',d16ssd3:'methotrexate',d136d5a:'acetylcysteine',d11uaqi:'prednisolone',d11vyl3:'levofloxacin',d15qfbm:'ivermectincream',d15bpz7:'permethrin',d15y05g:'ketoconazoletopical',d15vjdy:'terbinafine',d16mciv:'cyclophosphamide',d161rjo:'ifosfamide',d16rx6a:'cisplatin',d16y452:'carboplatin',d16qt7c:'oxaliplatin',d16hasx:'epirubicin',d16oeik:'daunorubicin',d16raks:'docetaxel',d16y1ux:'vincristine',d16vrz2:'vinblastine',d16axdr:'etoposide',d16x2nf:'irinotecan',d165h5v:'fluorouracil',d166iod:'capecitabine',d16id05:'gemcitabine',d16ot3s:'imatinib',d04mlvs:'metformin',d04euo6:'empagliflozin',d05bb8f:'tiotropium',d0583yv:'zafirlukast',d05s4cy:'carbocisteine',d06lrmg:'furosemide',d0662lp:'spironolactone',d0962lp:'spironolactone',d063b6t:'enalapril',d067h3x:'losartan',d06yl80:'bisoprolol'},GX=new Set();
/* ภาพที่ตัดใหม่ใช้ไฟล์ -2 เบราว์เซอร์จะได้ไม่หยิบภาพเก่าที่จำไว้ */
const G2=new Set('augmentin colchicine indomethacin prednisolone allopurinol piroxicam cloxacillin hydroxychloroquine febuxostat etoricoxib'.split(' '));
const gart=c=>c.s==='drug'&&GI[rt(c)]||'',art=c=>!!gart(c)&&!GX.has(gart(c)),gold=c=>art(c)&&star(c)===3,frm=(c,en)=>art(c)?(en?RUN&&RUN.pv==='l'?gold(c):1:gold(c))?'gold ':'silv ':'',gsrc=c=>`gold/${gart(c)}-${G2.has(gart(c))?2:1}.webp`,gleft=c=>c.q.length-okq(c).filter(x=>BYQ[x]===c.i).length;
/* face: ภาพในช่องการ์ด (ทองซูมช่วงหัวกับอก) · full: ภาพใหญ่เต็มตัว · โหลดภาพไม่ได้ก็กลับไปใช้ตัวละครเดิม */
const face=(c,v)=>{if(!art(c))return svg(pic(c),v);const d=GD[gart(c)],[w,h]=d,mg=v===MUG,[x,y,r]=mg&&d[5]||d.slice(2),k=mg?2.9:5.4,t=mg?1.45:1.75;return `<svg class="gp" viewBox="${[x-k*r/2,y-t*r,k*r,k*r].map(n=>n.toFixed(1)).join(' ')}" aria-hidden="true"><image href="${gsrc(c)}" data-g="${c.i}" width="${w}" height="${h}"/></svg>`},
  full=c=>art(c)?`<img class="gp" src="${gsrc(c)}" data-g="${c.i}" alt="">`:svg(pic(c)),
  /* ภาพเต็มตัวในกรอบโปรไฟล์: GD ช่องที่ 7 คือแถวที่ขาหยุดในภาพเดิม กรอบจบตรงนั้นพอดี ไม่มีค่า = มีเท้าครบ, -1 = ห้อยหัว */
  port=c=>{if(!art(c))return svg(pic(c));const [w,h,,,,,e]=GD[gart(c)],t=e<0?0:-h*.04,b=e>0?e:h*(e<0?1.03:1.02);return `<svg class="gp" viewBox="0 ${t.toFixed(1)} ${w} ${(b-t).toFixed(1)}" aria-hidden="true"><image href="${gsrc(c)}" data-g="${c.i}" width="${w}" height="${h}"/></svg>`},
  /* สัดส่วนกรอบตามภาพจริง จะได้เห็นเต็มตัว ขอบที่ภาพเดิมตัดไว้จะชนกรอบพอดี */
  portR=c=>{if(!art(c))return 1;const v=port(c).match(/viewBox="([^"]+)"/)[1].split(' ');return +(v[2]/v[3]).toFixed(4)};
document.addEventListener('error',e=>{const c=e.target.dataset&&CARDS[e.target.dataset.g];if(!c)return;GX.add(gart(c));const b=e.target.closest('.gfig');if(b)b.remove();else e.target.closest('.gp').outerHTML=svg(pic(c))},true);
const stars=c=>`<span class="stars" aria-label="ความชำนาญ ${star(c)} จาก 3 ดาว">${[1,2,3].map(i=>`<i class="${i<=star(c)?'on':''}"></i>`).join('')}</span>`;
/* การ์ดสองประเภท: ตัวละครกรอบกระดาษมีพลังโจมตีกับเลือด เวทกรอบเข้มช่องภาพกลม · o.hide ซ่อนความสามารถตอนถามคำถาม */
function card(c,o={}){const t=o.tag||'div',wd=o.hide?'':o.w===0?'':c.a.w||'',ch=CHAR(c.s),m=o.m||base(c),s=ch&&stat(c,m),tg=o.re?'แก้มือ':o.lv?'ข้อยาก':'',w=Math.max(...c.n.split(/[\s,–-]+/).map(w=>w.replace(/[\u0e31\u0e34-\u0e3a\u0e47-\u0e4e]/g,'').length));
  return `<${t} class="card s-${c.s} ${ch?'k-ch':'k-sp'} ${c.b?'va v'+c.v+' ':''}${frm(c,o.en)}${o.en?'foe ':''}${wd?'wd ':''}${o.cls||''}" ${o.at||''} ${o.k!=null?`style="--k:${o.k}"`:''}><span class="cost">${o.c!=null?o.c:c.a.c}</span>${tg?`<span class="tg">${tg}</span>`:stars(c)}<span class="pic">${face(c)}${c.b&&ch?`<span class="vb">${esc(c.vt)}</span>`:''}</span>${ch?ATK(s.k)+HP(s.h):`<span class="band">${c.b?`<i>${esc(c.vt)}</i>`:'เวท'}</span>`}<b class="nme" style="--z:${Math.min(1,12.5/w).toFixed(2)}"><span>${esc(c.n)}</span></b><span class="fx">${wd?`<b>${esc(wd)}</b>`:''}<span>${o.hide?'ตอบถูกแล้วออกฤทธิ์':abS(c,m)}</span></span></${t}>`}
/* ชื่อความสามารถใบ้คำตอบ จึงบอกเมื่อตอบถูกแล้ว 1 ข้อ (h) */
const abBox=(c,h)=>`<div class="ab"><b>${h?esc(c.a.n):'ความสามารถ'}</b>${abT(c)}</div>`;
/* pool มีแต่ใบหลัก ส่วนจะออกเป็นใบหลักหรือ variant ให้ vary เลือกตอนเข้าสำรับ สำรับหนึ่งจึงมีเรื่องเดียวกันได้แบบเดียว */
/* บทที่ปิดไว้ (S.off) กับวิชาที่เน้น (S.focus) มีผลเฉพาะดวลกับบอต · all คือทุกบท */
const pool=(s,all)=>Object.values(CARDS).filter(c=>!c.b&&(!s||c.s===s)&&(all||!S.off.includes(c.c)));
/* ใบที่มีข้อค้างแก้มือมาก่อน แล้วใบหลักที่ยังไม่มี แล้ว variant ที่ยังไม่มี · bot สุ่มล้วน */
function vary(i,bot){const c=CARDS[i],v=c&&c.vs;if(!v)return i;const a=[i,...v];if(bot)return Math.random()<.35?i:v[rnd(3)];const m=new Set(Object.values(S.miss)),k=a.filter(j=>m.has(j));if(k.length)return k[rnd(k.length)];
  if(Math.random()<(own(c)?.25:.5))return i;const u=v.filter(j=>!(j in S.ok));return (u.length?u:v)[rnd((u.length?u:v).length)]}
/* โจทย์ของ variant เก็บแบบย่อใน var.json (ดูชนิด 0–6 ใน src/card-game/var.py) แตกเป็นข้อเต็มตอนใช้ใบนั้นครั้งแรก
   F ข้อเท็จจริง [ชื่อ, ข้อความ, จุดเริ่ม, ความยาวที่ถูกแทน, ลวง 3 แบบ] ตัวลวงคือข้อความเดิมที่เปลี่ยนเฉพาะช่วงนั้น จึงเดาจากรูปประโยคไม่ได้
   c.m ของยา [กลไกจริง, กลไกลวง 3, ข้อบ่งใช้ที่ผิด, S:ผลข้างเคียงหรือ C:วิธีใช้ที่ผิด] */
const VT=['กลไก','ข้อบ่งใช้','ผลข้างเคียง'],VL=['กลไก','ใช้เมื่อ','ผลข้างเคียง','ห้ามหรือระวัง','ขนาดยา','ที่มาของชื่อ'],
  VQ=[n=>`กลไกของ ${n} คือข้อใด`,n=>`${n} ใช้เมื่อใด`,n=>`ผลข้างเคียงของ ${n} คือข้อใด`,n=>`${n} ห้ามใช้หรือต้องระวังในกรณีใด`,n=>`ขนาดและวิธีใช้ของ ${n} คือข้อใด`],VS=[0,1,2,4],VN=['กลไก','ใช้เมื่อ','ผลข้างเคียง','การใช้'],
  brief=r=>{let o=r[0]||'';for(const x of r.slice(1)){if(o.length+2+x.length>80)break;o+=', '+x}return o};
/* ลวงที่เปลี่ยนทั้งข้อความ: เทียบทีละคำแล้วบอกเฉพาะช่วงที่ต่าง · ถ้าไม่เหลือคำร่วมเลย ใช้โน้ตที่เขียนไว้ (F[k][8] จาก exp-opt.txt) */
function dif(a,b){const A=a.split(' '),B=b.split(' '),n=A.length,m=B.length,L=[...Array(n+1)].map(()=>Array(m+1).fill(0)),o=[],t=(l,i,j)=>l.slice(i,j).join(' ').replace(/^[,;→+=\s]+|[,;→+=\s]+$/g,''),sm=l=>[...l].sort().join();for(let i=n;i--;)for(let j=m;j--;)L[i][j]=A[i]===B[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
  for(let i=0,j=0;i<n||j<m;){const x=i,y=j;while((i<n||j<m)&&!(i<n&&j<m&&A[i]===B[j]))if(j>=m||i<n&&L[i+1][j]>=L[i][j+1])i++;else j++;if(i>x||j>y){const q=o[o.length-1];if(q&&x-q[1]<2)q[1]=i,q[3]=j;else o.push([x,i,y,j])}else i++,j++}
  const P=o.map(([x,i,y,j])=>[t(A,x,i),t(B,y,j)]),W=([x,y])=>`“${y}” ที่ถูกคือ “${x}”`;if(P.length===2&&P[0][0]&&P[0][1]&&P[0][0]===P[1][1]&&P[0][1]===P[1][0])return `สลับกันระหว่าง “${P[0][0]}” กับ “${P[0][1]}”`;
  if(P.length<3&&P.every(p=>p[0]&&p[1]))return 'ผิดตรง '+P.map(W).join(' และ ');if(sm(A)===sm(B))return 'คำเดียวกันแต่เรียงสลับกัน';
  if(P.length===1)return P[0][1]?`ผิดตรงที่มี “${P[0][1]}”`:`ขาด “${P[0][0]}”`;const z=o[o.length-1],w=[t(A,o[0][0],z[1]),t(B,o[0][2],z[3])];return w[1].length<b.length*.75&&w[0]&&w[1]?'ผิดตรง '+W(w):'ผิดหลายจุด เช่น '+(P.find(p=>p[0]&&p[1])?W(P.find(p=>p[0]&&p[1])):`“${P.find(p=>p[1])[1]}”`)}
function vq(r,c,F,D){const [t,id,lv,a,...z]=r,T=k=>F[k][0]+': '+F[k][1],W=(k,j)=>F[k][1].slice(0,F[k][2])+F[k][4+j]+F[k][1].slice(F[k][2]+F[k][3]),q=(s,o,e,nt)=>[id,lv,s,o,[].concat(e).filter(Boolean).join('\n'),1,nt||[]],bad=(k,j)=>{const f=F[k];return f[2]||f[3]<f[1].length?`ผิดตรง “${f[4+j]}”`:f[8]&&f[8][j]||dif(f[1],f[4+j])},Y=a=>c.y?c.y[YI[a]]:'',
    own=l=>c.f.find(y=>y[0]===VL[l])[1],row=(k,l)=>{const x=D[k].f.find(y=>y[0]===VL[l]);return x?x[1]:[]},one=k=>q(`ข้อใดถูกเกี่ยวกับ ${F[k][0]}`,[F[k][1],W(k,0),W(k,1),W(k,2)],[T(k),F[k][7]],['',bad(k,0),bad(k,1),bad(k,2)]);
  const mixq=l=>q('ข้อใดถูก',[T(a),...l.map(([k,j])=>F[k][0]+': '+W(k,j))],F[a][7]||T(a),['',...l.map(([k])=>'ที่ถูกคือ '+F[k][1])]);
  if(t===0&&z.length)return mixq(z);
  if(t===0||t===3)return one(c.x);
  if(t===1){if(!z[0])return mixq(z.slice(1));const [n,d,p,l,...w]=F[a];return q(`“${n}: ${d.slice(0,p)}____${d.slice(p+l)}” เติมด้วยข้อใด`,[d.slice(p,p+l),...w.slice(0,3)],[T(a),F[a][7]])}
  if(t===2)return q('ข้อใดผิด',[F[a][0]+': '+W(a,z[0]),...z.slice(1).map(T)],[`ผิดตรง “${F[a][4+z[0]]}” ที่ถูกคือ “${F[a][1].slice(F[a][2],F[a][2]+F[a][3])}”`,T(a),F[a][7]],['',...z.slice(1).map(k=>'ข้อนี้พูดถูก '+(F[k][7]||''))]);
  if(t===4)return [id,lv,a,z[0],z[1]||(c.d?c.n+': '+c.d:'')];
  if(t===5){if(!a)return q(VQ[0](c.n),c.m.slice(0,4),[c.n+': '+c.k,Y(0)||brief(own(0))]);const m=c.n.toLowerCase().match(/[a-z]{4,}/g)||[],o=own(a).filter(x=>a>3||!m.some(w=>x.toLowerCase().includes(w)));return q(VQ[a](c.n),[brief(o.length?o:own(a)),...z.map(k=>typeof k==='string'?k:brief(row(k,a)))],[c.n+': '+c.k,Y(a),typeof z[0]==='string'?'ข้ออื่นเป็นยาเดียวกัน แต่ตัวเลขขนาดยาผิด':''],['',...z.map(k=>typeof k==='string'?'':`เป็นของ ${D[k].n} (${D[k].k})`)])}
  const bn=a===1&&(w=>{const t=own(3).join(' ');for(let i=0;i+7<=w.length;i++)if(t.includes(w.slice(i,i+7)))return 1;return 0})(c.m[4]);
  return q(`ข้อใดผิดเกี่ยวกับ ${c.n}`,[VN[a]+': '+(a?a>1?c.m[5].slice(2):c.m[4]:c.m[z[0]]),...[0,1,2,3].filter(k=>k!==a).map((k,n)=>VN[k]+': '+(k?own(VS[k])[z[n+1]]:c.m[0]))],
    ['ที่ถูกคือ '+VN[a]+': '+(a?brief(own(VS[a])):c.m[0]),a>2||bn?'ห้ามหรือระวัง: '+brief(own(3)):'',Y(VS[a]),(a>2||bn)&&Y(3)],['','ข้อนี้พูดถูก','ข้อนี้พูดถูก','ข้อนี้พูดถูก'])}
/* เหตุผลประจำตัวเลือก nt[k]: ข้อ variant คิดมาแล้วใน q[6] ส่วนข้ออื่นเปิดจาก LEX คำที่เกมรู้จัก (ชื่อในการ์ดวิชาหลัก ชื่อยา ชื่อการค้า กลุ่มยา)
   c.y ของยา [กลไกถึงการใช้, ผลข้างเคียง, ข้อห้าม, ขนาด] จาก exp-drug.txt · F[k][7] เหตุผลของข้อเท็จจริง จาก exp-fact.txt */
const YI=[0,0,1,2,3],LEX=new Map,nz=s=>s.replace(/\s*\([^)]*\)/g,'').trim().toLowerCase(),
  lexOf=s=>{const a=LEX.get(nz(s)),b=!a&&s.includes(', ')&&LEX.get(nz(s.split(', ')[0]));return a||(b&&b.startsWith('ชื่อการค้า')?b:'')},notes=q=>q[6]||q[3].map((o,k)=>{const x=lexOf(o);return x&&!q[4].includes(x)&&nz(x)!==nz(o)?x:''});
function setLex(D,F,X){const put=(k,v)=>{k=nz(k);if(k&&!LEX.has(k))LEX.set(k,v)},K={};
  for(const c of D){put(c.n,'เป็น '+c.k);(K[c.k]=K[c.k]||new Set).add(c.n);for(const q of c.q){const l=q[4].split('\n')[0];if(l.startsWith(c.n+' = '))for(const b of l.slice(c.n.length+3).split(','))put(b,`ชื่อการค้าของ ${c.n} (${c.k})`)}}
  for(const k in K)put(k,'กลุ่มนี้เช่น '+[...K[k]].slice(0,3).join(', '));for(const f of F)put(f[0],f[1]);for(const k in X)put(k,X[k])}
/* D รายการยาตามลำดับในไฟล์ N การ์ดวิชาหลักตามลำดับในไฟล์ (ข้อเท็จจริงใบละ 3 เรียงตามนี้) */
function setV(o,D,N){const x=s=>s.split(';').map(p=>{const [t,...l]=p.split(' ');return [t,l.map(e=>[e.slice(0,2),+e.slice(2)])]}),F=o.f;
  const put=(c,k,m)=>{const R=o.v[c.i];if(!R)return;c.vs=R.map((r,n)=>{const v={i:c.i+'_'+(n+1),b:c.i,bn:c.n,v:n+1,vt:k<0?VT[n]:c.n,s:c.s,c:c.c,t:c.t,k:c.k,f:c.f,y:c.y,m,x:k+n,n:k<0?c.n:F[k+n][0],d:k<0?'':F[k+n][1],a:{n:r[0],w:r[1],c:r[2],x:x(r[3]),k:r[4],h:r[5]}};
    Object.defineProperty(v,'q',{configurable:true,get(){const q=r[6].map(z=>vq(z,v,F,D));Object.defineProperty(v,'q',{value:q});return q}});CARDS[v.i]=v;r[6].forEach(z=>BYQ[z[1]]=v.i);return v.i})};
  setLex(D,F,o.l);D.forEach((c,n)=>put(c,-1,o.m[n]));N.forEach((c,n)=>put(c,n*3))}
/* เลือกคำถาม: ข้อที่ค้าง > ข้อที่ยังไม่เคยถูก > ข้อเก่า */
function ask(c,used){const ok=okq(c),q=mix(c.q);const f=a=>a.filter(x=>!used.has(x[0]));
  return (f(q.filter(x=>S.miss[x[0]]))[0]||f(q.filter(x=>!ok.includes(x[0])))[0]||f(q)[0]||q[0])[0]}
const qOf=id=>CARDS[BYQ[id]].q.find(x=>x[0]===id);
let toastT;function toast(s){$('toast').textContent=s;$('toast').classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>$('toast').classList.remove('on'),2200)}
function show(h){sheet.hidden=true;app.innerHTML=h;const p=app.firstChild;if(p.scrollTo)p.scrollTo(0,0);if(AC&&S.snd)mus()}
const on=(id,f)=>{const e=$(id);if(e)e.onclick=f};
const hero=()=>CARDS[S.hero]||Object.values(CARDS).find(c=>c.n==='Paracetamol');

/* เอฟเฟกต์ภาพของสนามอยู่ใน world.js (WORLD.vfx) · vx(ชื่อ, ...) ไม่มีหรือพังก็เล่นต่อได้ */
const vx=(n,...a)=>{try{return WD&&WD.vfx?WD.vfx[n](...a):false}catch(e){console.error(e);return false}},fk=()=>RUN.duel?'':RUN.foes[RUN.st].k,
  /* ฉากประจำการ์ด 'ท่า ของ ของที่เป้าหมาย' เขียนไว้ใน src/card-game/fx.txt */
  fxv=i=>LK&&LK.v&&LK.v[rid(i)]||'';
/* ---------- เสียงและแรงกระแทก ---------- */
/* เสียงสร้างสดทั้งหมด ไม่มีไฟล์ · เบราว์เซอร์ยอมให้มีเสียงหลังแตะครั้งแรกเท่านั้น */
let AC=null,OUT=null,sfT={};const WD=window.WORLD||null;
/* Safari บน Mac จำช่องส่งเสียงของแท็บไว้ตามอัตราเสียง แล้วหยิบช่องเดิมมาใช้แม้โหลดหน้าใหม่ ถ้าช่องนั้นเสีย เกมจะเล่นอยู่แต่เงียบสนิท
   จึงขออัตราที่แท็บนี้ยังไม่เคยใช้ทุกครั้ง จะได้ช่องใหม่ และทิ้งช่องเก่าเมื่อกลับมาหลังหายไปเกินหนึ่งนาทีหรือเปิดลำโพงใหม่ */
const MSF=!!navigator.audioSession&&!navigator.maxTouchPoints,srate=()=>{let n;try{n=+sessionStorage.cgr||0;sessionStorage.cgr=(n+1)%400}catch(e){n=rnd(400)}return{sampleRate:48000-n}};
let HT=0,RNW=0;
function renew(){const c=AC;RNW=0;if(!c||!MSF)return;ambOff();AC=OUT=NZ=MB=RV=null;setTimeout(()=>{try{c.close().catch(()=>{})}catch(e){}},500)}
/* playback: iPhone ที่เปิดสวิตช์เงียบอยู่ก็ยังได้ยิน (Safari 16.4 ขึ้นไป) */
function audio(){if(!S.snd)return null;try{if(navigator.audioSession&&navigator.audioSession.type!=='playback')navigator.audioSession.type='playback'}catch(e){}try{if(!AC){const K=window.AudioContext||window.webkitAudioContext;if(!K)return null;AC=MSF?new K(srate()):new K();OUT=bus(AC)}if(AC.state!=='running'&&AC.state!=='closed'){const r=AC.resume();if(r&&r.catch)r.catch(()=>{})}}catch(e){return null}return AC}
/* เอฟเฟกต์ดังกว่าเพลงชัดเจน ตัวคุมยอดเสียงกันเสียงแตกตอนหลายเสียงซ้อนกัน */
const bus=c=>{const g=c.createGain(),k=c.createDynamicsCompressor();g.gain.value=.6;for(const [n,v] of [['threshold',-12],['knee',8],['ratio',10],['attack',.002],['release',.12]])k[n].value=v;g.connect(k);k.connect(c.destination);return g};
/* แตะครั้งแรกที่ไหนก็ได้ เพลงเริ่ม · iPhone พักเสียงตอนสลับแอป จึงปลุกใหม่ทุกครั้งที่แตะหรือกลับมา */
const wake=e=>{const t=e.target&&e.target.closest?e.target.closest('button'):null;if(!S.snd||(t&&t.matches('#vol,#snd')))return;if(RNW)renew();audio();if(!AB)mus();if(e.type==='click'&&t&&!t.closest('.opts'))sfx('tap')};
for(const e of ['pointerdown','touchend','click','keydown'])document.addEventListener(e,wake,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden){HT=Date.now();return}if(HT&&Date.now()-HT>6e4)RNW=1;if(AC)audio()});
/* ton(ความถี่, เริ่ม, นาน, ชนิดคลื่น, ดัง, ความถี่ปลายทาง) nz คือเสียงซ่า at = เวลาที่ค่อย ๆ ดังขึ้น ไม่ใส่จะเริ่มดังทันที */
const kit=(c,o)=>({ton(f,t,d,w='triangle',v=.3,f2){const s=c.createOscillator(),g=c.createGain(),a=c.currentTime+t;s.type=w;s.frequency.setValueAtTime(f,a);if(f2)s.frequency.exponentialRampToValueAtTime(f2,a+d);g.gain.setValueAtTime(.0001,a);g.gain.exponentialRampToValueAtTime(v,a+.012);g.gain.exponentialRampToValueAtTime(.0001,a+d);s.connect(g);g.connect(o);s.start(a);s.stop(a+d+.03)},
  nz(t,d,v=.3,fc=1200,fc2,at){const n=Math.ceil(c.sampleRate*d),b=c.createBuffer(1,n,c.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*(1-i/n)*(at?Math.min(1,i/at/c.sampleRate):1);const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),a=c.currentTime+t;f.type='lowpass';f.frequency.setValueAtTime(fc,a);if(fc2)f.frequency.exponentialRampToValueAtTime(fc2,a+d);g.gain.value=v;s.buffer=b;s.connect(f);f.connect(g);g.connect(o);s.start(a)}});
const SFX={tap:k=>k.ton(740,0,.09,'sine',.5,560),dive:k=>{k.nz(0,1.1,.7,240,3200);k.ton(330,0,1,'sine',.35,58)},card:k=>k.nz(0,.12,.9,2600,700),hit:k=>{k.nz(0,.14,1.15,1700,300);k.ton(170,0,.17,'sine',1.05,55)},big:k=>{k.nz(0,.34,.8,1100,120);k.ton(130,0,.4,'sine',.8,34)},
  /* ผลของการ์ด: ฟื้นเลือด เกราะ กันได้ พิษ แรงขึ้น หยุด ลงสนาม อ่อนลง ล้ม ยาตรงโรค ยาที่ไม่ควรใช้ */
  heal:k=>[587,880,1175].forEach((f,i)=>k.ton(f,i*.07,.3,'sine',.29)),shd:k=>{k.ton(1480,0,.34,'triangle',.4);k.ton(2217,.015,.26,'sine',.24);k.nz(0,.05,.8,5200,1800)},blk:k=>{k.nz(0,.08,1.4,4200,900);k.ton(620,0,.1,'square',.28,380)},
  poi:k=>[170,230,310].forEach((f,i)=>k.ton(f,i*.085,.13,'sine',.48,f*1.9)),pow:k=>{k.ton(294,0,.24,'sawtooth',.23,588);k.ton(440,.08,.22,'triangle',.5,880)},stp:k=>{k.ton(1568,0,.4,'sine',.36,392);k.nz(0,.22,.4,6000,1500)},
  land:k=>{k.ton(240,0,.16,'sine',1.1,82);k.nz(0,.07,.85,1800,500)},dn:k=>{k.ton(392,0,.22,'triangle',.5,262);k.ton(294,.1,.26,'triangle',.45,185)},fall:k=>{k.ton(440,0,.42,'triangle',.64,98);k.nz(.1,.2,.5,900,200)},fit:k=>[1047,1568,2093].forEach((f,i)=>k.ton(f,i*.06,.34,'triangle',.3)),bad:k=>{k.ton(208,0,.34,'square',.3,196);k.ton(220,0,.34,'square',.3,185)},
  /* ตอบถูกติดกันยิ่งมาก เสียงยิ่งสูง */
  ok:(k,n)=>{const p=2**(Math.min(n||1,8)/12);[523,659,784].forEach((f,i)=>k.ton(f*p,i*.07,.26,'triangle',.5))},fast:k=>[784,988,1175,1568].forEach((f,i)=>k.ton(f,i*.05,.26,'triangle',.46)),
  no:k=>{k.ton(233,0,.2,'sawtooth',.38,196);k.ton(175,.16,.34,'sawtooth',.38,116)},tick:k=>k.ton(1150,0,.07,'square',.62),
  chg:k=>{k.ton(70,0,.9,'sawtooth',.4,310);k.nz(0,.9,.3,300,2400)},brk:k=>{k.nz(0,.3,.7,5200,500);[1319,988,1760].forEach((f,i)=>k.ton(f,i*.05,.32,'triangle',.24));k.ton(120,0,.3,'sine',.6,40)},
  /* ตัวละครพุ่ง ลำแสง บอสแตก */
  whs:k=>k.nz(0,.17,.5,900,3600),beam:k=>{k.ton(1760,0,.34,'sawtooth',.16,220);k.nz(0,.3,.5,5200,700)},shat:k=>{k.ton(90,0,.3,'sawtooth',.3,260);k.nz(.3,.5,1,7000,500);[2637,2093,3136,1760,2349].forEach((f,i)=>k.ton(f,.3+i*.06,.4,'triangle',.2));k.ton(120,.3,.6,'sine',.9,32)},
  ult:k=>{k.nz(0,.5,.3,300,5000);k.ton(110,0,.5,'sawtooth',.2,440);[392,523,659,784].forEach(f=>k.ton(f,.5,.8,'triangle',.22));k.ton(65,.5,.7,'sine',.4,45)},
  fate:k=>[0,.24,.95,1.19].forEach((t,i)=>k.ton(i%2?58:72,t,.22,'sine',.9,38)),boss:k=>{[82,87].forEach(f=>k.ton(f,0,1.2,'sawtooth',.18));k.ton(41,0,1.2,'sine',.6);k.nz(0,.5,.3,400,80)},
  win:k=>[523,659,784,1047,784,1047].forEach((f,i)=>k.ton(f,[0,.12,.24,.36,.54,.66][i],i>4?.7:.22,'triangle',.4)),lose:k=>[392,349,311,233].forEach((f,i)=>k.ton(f,i*.2,.4,'triangle',.42))};
/* ---------- เพลงและเสียงบรรยากาศ ---------- */
/* AT เสียงของอวัยวะ: ชนิดตัวกรอง ความถี่ ความคม ความดัง จังหวะขึ้นลงต่อวินาที ลึกแค่ไหน เสียงแทรก */
const AT={flow:['lowpass',420,.8,.5,.9,.55,''],air:['bandpass',900,.7,.8,.24,.92,''],gut:['lowpass',260,1.5,.5,.35,.5,'bub'],nrv:['bandpass',1900,2,.08,.13,.6,''],calm:['bandpass',600,.6,.3,.09,.8,'drop'],fire:['lowpass',620,.7,.4,.5,.4,''],wet:['lowpass',480,1,.32,.17,.6,'drop'],room:['lowpass',150,.8,.2,.07,.3,'']},
  /* EP เสียงระนาดไม้ของแต่ละที่: เสียงแทรกสูงกี่เท่า ดังแค่ไหน โน้ตยาวกี่วินาที คีย์ขยับกี่ครึ่งเสียง */
  EP={flow:[4,.2,.7,0],air:[3,.14,.95,2],gut:[2,.3,.5,-5],nrv:[5.4,.16,.6,2],calm:[3,.18,1.1,-5],fire:[2,.34,.6,0],wet:[4,.14,.85,-2],room:[4,.24,.6,-5],menu:[4,.2,.75,0]},
  AK={bp:'flow',sugar:'flow',sepsis:'flow',hf:'flow',pale:'flow',acs:'flow',ana:'flow',graves:'fire',bone:'calm',copd:'air',lung:'air',skin:'air',tb:'air',hp:'gut',uc:'gut',pd:'nrv',mig:'nrv',sz:'nrv',bd:'calm',ckd:'wet',uti:'wet',bph:'wet',acid:'gut',fit:'nrv',mood:'calm',pain:'fire',stone:'wet',cancer:'wet',eye:'wet',germ:'wet'},
  /* คอร์ดแจ๊สนุ่มแบบ lofi: เสียงเบส แล้วโน้ตสี่ตัวของเปียโนไฟฟ้า (เลขโน้ต MIDI) ไม่มีโน้ตไหนชนทำนองครึ่งเสียง · run ศึกทั่วไป boss ด่านบอส menu หน้าอื่น ๆ 24 ห้อง */
  ACH=(()=>{const C=[48,55,57,62,64],A=[45,55,60,64,67],F=[41,57,60,62,67],G=[43,53,57,59,62],E=[40,55,59,62,64],a=[C,A,F,G,C,A,G,C];return{run:[C,A,F,G],boss:[A,F,C,G],menu:[...a,...a,F,G,E,A,F,G,C,G]}})(),
  /* ทำนอง ห้องละ 8 ครึ่งจังหวะ 0 คือปล่อยให้โน้ตก่อนหน้าก้องต่อ · MEL หน้าแรก ระนาด 16 ห้อง แล้วผิวปาก 8 ห้อง · MEB ในศึก 16 ห้องแล้วพัก 8 ใช้ได้ทั้งคอร์ด run และ boss */
  MEL=[79,0,76,0,72,74,76,0, 79,0,76,0,72,0,69,0, 81,0,77,0,74,76,77,0, 79,0,74,0,0,74,76,77, 79,0,76,0,72,74,76,0, 79,0,81,0,84,0,81,0, 79,0,77,0,74,0,71,0, 72,0,0,67,72,0,0,0,
    79,0,76,76,72,74,76,0, 79,0,76,0,72,0,69,0, 81,0,77,0,74,76,77,81, 83,0,79,0,0,74,76,77, 79,0,76,0,72,74,76,0, 79,0,81,0,84,0,88,0, 86,0,83,0,79,0,83,0, 84,0,0,79,84,0,0,0,
    81,0,0,84,0,0,81,0, 79,0,0,83,0,0,79,0, 76,0,0,79,0,0,83,0, 84,0,0,0,81,0,0,0, 81,0,0,84,0,0,81,0, 79,0,0,83,0,0,74,0, 76,0,74,0,72,0,74,0, 79,0,0,0,0,74,76,77],
  MEB=[76,0,76,79,0,76,72,0, 81,0,81,84,0,81,76,0, 84,0,81,84,0,81,72,0, 79,0,74,0,79,81,83,0, 76,0,76,79,0,76,72,0, 81,0,81,84,0,88,84,0, 84,0,81,0,84,0,81,0, 83,0,79,0,74,0,0,0,
    0,0,72,0,76,0,79,0, 76,0,0,0,0,0,0,0, 0,0,72,0,76,0,81,0, 79,0,0,0,74,0,0,0, 0,0,72,0,76,0,79,0, 84,0,0,81,0,0,76,0, 84,0,0,81,0,0,84,0, 83,0,79,0,86,0,0,0],
  ARP=[[1,0,3,2,0,4,3,0],[1,3,0,2,4,0,3,2],[2,0,1,3,0,2,4,0],[1,2,3,4,0,3,2,0]],hz=m=>440*2**((m-69)/12);
let AB=null,NZ=null,MB=null,RV=null;
/* เพลงที่เข้ากับหน้าที่เปิดอยู่ หน้ารับการ์ดกับหน้าส่งเครื่องเล่นเพลงของศึกต่อ */
function mus(){const p=app.firstChild&&app.firstChild.dataset?app.firstChild.dataset.p:'',in_=p==='bat'||p==='pass'||p==='rw';if(in_&&p!=='bat'&&AB&&AB.k!=='menu')return;ambOn(in_&&RUN?wkey()||'night':'menu')}
/* รูปลำโพง: มีคลื่น = มีเสียงอยู่ กากบาท = เงียบ ใช้ทั้งหน้าแรกและในศึก */
const spk=(e,on)=>{e.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9z" fill="currentColor"/>${on?'<path d="M16 8.5c1.8 2 1.8 5 0 7M18.5 6c3.3 3.5 3.3 8.5 0 12"':'<path d="M16.5 9.5l5 5M21.5 9.5l-5 5"'} fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;e.setAttribute('aria-label',on?'ปิดเสียง':'เปิดเสียง')},
  vol=()=>{const e=$('vol');if(e)spk(e,S.snd&&AB)};
function ambOff(){const a=AB;AB=null;vol();if(!a)return;clearInterval(a.iv);try{a.o.gain.cancelScheduledValues(a.c.currentTime);a.o.gain.setTargetAtTime(0,a.c.currentTime,.25)}catch(e){}setTimeout(()=>{try{a.s.stop();a.l.stop();a.x.forEach(n=>n.stop());a.o.disconnect()}catch(e){}},1500)}
function ambOn(k){if(AB&&AB.k===k)return;ambOff();const c=audio();if(!c)return;try{
  /* เสียงซ่าทุ้มยาว 4 วินาที วนต่อกันได้ไม่สะดุด: ท้ายที่เกินมาค่อย ๆ กลืนเข้ากับต้น */
  if(!NZ){const r=c.sampleRate,n=r*4,m=r>>2,b=c.createBuffer(1,n,r),x=b.getChannelData(0),y=new Float32Array(n+m);let v=0;for(let i=0;i<n+m;i++){v=(v+.04*(Math.random()*2-1))/1.02;y[i]=v*6}for(let i=0;i<n;i++)x[i]=i<m?y[i]*i/m+y[n+i]*(1-i/m):y[i];NZ=b}
  const mn=k==='menu',[ty,fc,q,v,rt,dp,ex]=AT[AK[k]||'room'],ep=EP[mn?k:AK[k]||'room'],o=c.createGain(),s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),l=c.createOscillator(),lg=c.createGain(),bd=c.createGain(),lp=c.createBiquadFilter();
  /* เพลงมีตัวคุมยอดเสียงของตัวเอง แยกจาก SFX เสียงตีจึงยังหนักเท่าเดิม */
  if(!MB){MB=c.createDynamicsCompressor();for(const [n,v] of [['threshold',-12],['knee',10],['ratio',8],['attack',.004],['release',.16]])MB[n].value=v;MB.connect(c.destination);
    /* เสียงก้องของห้อง 2.4 วินาที สร้างจากเสียงซ่าที่ค่อย ๆ หายและค่อย ๆ ทุ้ม */
    const r=c.sampleRate,n=Math.ceil(r*2.4),b=c.createBuffer(2,n,r),w=c.createGain();for(let h=0;h<2;h++){const x=b.getChannelData(h);let v=0;for(let i=0;i<n;i++){const u=i/n;v+=(Math.random()*2-1-v)*(.5-.38*u);x[i]=v*(1-u)**3}}RV=c.createConvolver();RV.buffer=b;w.gain.value=.26;RV.connect(w);w.connect(MB)}
  o.gain.value=0;o.connect(MB);o.connect(RV);s.buffer=NZ;s.loop=true;f.type=ty;f.frequency.value=fc;f.Q.value=q;g.gain.value=v*(1-dp/2);l.frequency.value=rt;lg.gain.value=v*dp/2;l.connect(lg);lg.connect(g.gain);s.connect(f);f.connect(g);g.connect(bd);bd.gain.value=mn?0:.12;bd.connect(o);s.start();l.start();lp.type='lowpass';lp.frequency.value=2800;lp.connect(o);
  /* ความเป็น lofi: ระดับเสียงแกว่งเบา ๆ เหมือนเทป กลองทุ้ม และคอร์ดยุบลงนิดทุกครั้งที่กลองใหญ่ลง */
  const ww=c.createOscillator(),wob=c.createGain(),dk=c.createGain(),dr=c.createBiquadFilter(),hh=c.createBiquadFilter();ww.frequency.value=.55;wob.gain.value=7;ww.connect(wob);ww.start();dk.connect(lp);dr.type='lowpass';dr.frequency.value=3600;dr.connect(o);hh.type='highpass';hh.frequency.value=4200;hh.connect(o);
  const kd=kit(c,dr),kh=kit(c,hh),kt=kit(c,o),me=AB={x:[ww],c,o,s,l,kt,k,nt:0,st:0,ar:rnd(4),ch:null,tr:0,iv:0};
  /* คอร์ดยาวลอยอยู่ข้างหลัง ค่อย ๆ ดังแล้วค่อย ๆ หาย ซ้อนกับห้องถัดไป */
  const pad=(ch,t,d)=>{for(let i=1;i<5;i++)for(const u of [-6,6]){const w=c.createOscillator(),e=c.createGain();w.type='triangle';w.frequency.value=hz(ch[i]+me.tr);w.detune.value=u;wob.connect(w.detune);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(.005,t+d*.4);e.gain.linearRampToValueAtTime(0,t+d*1.25);w.connect(e);e.connect(lp);w.start(t);w.stop(t+d*1.25+.05)}};
  /* ดีดหนึ่งเสียง: ขึ้นเร็วแล้วจางเร็ว เวลาและน้ำหนักเหลื่อมกันนิดเดียวเหมือนคนเล่น */
  const pl=(f,t,v,l,w,to=lp)=>{const x=c.createOscillator(),e=c.createGain();x.type=w;x.frequency.value=f;wob.connect(x.detune);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v,t+.007);e.gain.setTargetAtTime(0,t+.007,l/3.2);x.connect(e);e.connect(to);x.start(t);x.stop(t+l*1.9)},
    key=(m,t,v,l)=>{t+=.008+Math.random()*.016;v*=.86+Math.random()*.24;const f=hz(m+me.tr);pl(f,t,v,l,'triangle');pl(f*ep[0],t,v*ep[1],l*.3,'sine')},
    bas=(m,t,v,l)=>{m+=me.tr;while(m<40)m+=12;pl(hz(m),t,v,l,'triangle')},
    /* เปียโนไฟฟ้า: ตัวเสียงกลม มีเสียงแก้วใสแวบเดียวตอนกด */
    rho=(ch,t,v,l)=>{for(let j=1;j<5;j++){const f=hz(ch[j]+me.tr),a=t+j*.011+Math.random()*.006;pl(f,a,v,l,'sine',dk);pl(f*2,a,v*.26,l*.55,'sine',dk);pl(f*7,a,v*.05,.14,'sine',dk)}},
    kick=(t,T,v)=>{kd.ton(112,T,.17,'sine',v,44);dk.gain.setTargetAtTime(.6,t,.012);dk.gain.setTargetAtTime(1,t+.1,.1)},
    /* ผิวปาก: เสียงยาวเท่าช่องว่างก่อนโน้ตถัดไป สั่นเบา ๆ */
    wsl=(m,t,v,l)=>{const x=c.createOscillator(),e=c.createGain(),y=c.createOscillator(),z=c.createGain();x.frequency.setValueAtTime(hz(m+me.tr)*.97,t);x.frequency.exponentialRampToValueAtTime(hz(m+me.tr),t+.05);y.frequency.value=5.6;z.gain.value=hz(m)*.006;y.connect(z);z.connect(x.frequency);wob.connect(x.detune);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v,t+.035);e.gain.setValueAtTime(v,t+l*.75);e.gain.linearRampToValueAtTime(0,t+l);x.connect(e);e.connect(lp);x.start(t);y.start(t);x.stop(t+l+.02);y.stop(t+l+.02)};
  /* ทีละครึ่งจังหวะ แบบสวิง: เปียโนไฟฟ้า เบส กลองบูมแบปเบา ๆ แล้วทำนองระนาด · ตอนตอบคำถามเหลือคอร์ด เบส กับเคาะเบา ๆ จะได้คิดออก · ศัตรูใกล้แพ้ เพลงขยับคีย์สูงขึ้น */
  const play_=(n,t0,d)=>{const b=!mn&&RUN&&RUN.b,i=n%8,br=n>>3,t=t0+(i%2?d*.28:0),T=t-c.currentTime,qs=!sheet.hidden&&!mn,fo=b&&!RUN.duel&&b.hp>0,cg=fo&&b.int&&b.int.t==='charge',bs=fo&&RUN.foes[RUN.st].s;
    if(!i||!me.ch){const set=mn?ACH.menu:bs?ACH.boss:ACH.run;me.ch=set[br%set.length];me.tr=ep[3]+(b&&b.hp*2<b.max?2:0);pad(me.ch,t,d*8);if(!(br%4))me.ar=rnd(4)}
    const ch=me.ch,R=ch[0],od=br%2;
    if(!i){rho(ch,t,.042,d*5);bas(R,t,.13,d*2.6)}
    if(qs){if(i%4===2)kd.nz(T,.05,.03,1800);return}
    if(i===3){rho(ch,t,.03,d*2);bas(R,t,.1,d*1.4)}else if(i===5)bas(R>44?R-5:R+7,t,.11,d*1.6);else if(od&&i===7)bas(R+12,t,.06,d*.8);if(od&&i===6)rho(ch,t,.02,d*1.5);
    if(!i||i===5||(od&&i===3)||(bs&&i===7)||(cg&&!(i%2)))kick(t,T,i?.15:.2);
    /* ฉาบค่อย ๆ ดังขึ้นเหมือนเขย่าลูกแซ็ก ถ้าเริ่มดังทันทีจะฟังคล้ายไฟช็อต */
    if(i%4===2){kd.nz(T+.012,.14,.1,2600);kd.ton(195,T+.012,.07,'triangle',.05,150)}kh.nz(T,i%2?.075:.06,(i%2?.034:.024)*(.85+Math.random()*.3),7000,0,.02);if(br%8===7&&i>5)kd.nz(T+d*.5,.07,.05,2200);
    if(cg)key(R+12+i,t,.045,.3);
    const x=br%24,k2=n%192,L=mn?MEL:MEB,m=L[k2]||0,a=ARP[me.ar][i];
    if(m&&mn&&x>15){let g=1;while(g<8&&!L[(k2+g)%192])g++;wsl(m,t+.015,.048,d*g*.92)}else if(m){key(m,t,.095,ep[2]*1.3);if(x>7&&x<16)key(m+12,t,.014,.4)}
    if(a&&!mn&&x>15)key(ch[a]+12,t,.035,ep[2])};
  me.iv=setInterval(()=>{if(AB!==me||c.state!=='running')return;const t=c.currentTime,b=RUN&&RUN.b,bs=!mn&&b&&!RUN.duel&&RUN.foes[RUN.st]&&RUN.foes[RUN.st].s,d=30/(mn?88:!AK[k]?90:bs?104:96);o.gain.setTargetAtTime(document.hidden?0:mn?.3:sheet.hidden?.26:.21,t,.25);if(document.hidden){me.nt=0;return}
    if(me.nt<t){me.nt=t+.06}while(me.nt<t+.55){play_(me.st++,me.nt,d);me.nt+=d}
    if(!ex||mn||Math.random()>.05)return;if(ex==='drop')kt.ton(700+rnd(900),0,.32,'sine',.07,420);else if(ex==='bub')for(let i=0;i<3;i++)kt.ton(180+rnd(160),i*.09,.11,'sine',.14,380+rnd(200));},180);vol()}catch(e){AB=null}}
/* เสียงหัวใจเต้นตามจังหวะเดียวกับฉาก ดังขึ้นตอนบอส ตอนศัตรูชาร์จ และตอนเลือดเราเหลือน้อย */
function thump(d){const a=AB,b=RUN&&RUN.b;if(!a||!b||a.c.state!=='running'||document.hidden)return;const f=RUN.foes[RUN.st],v=RUN.hp<=MX()*.3?.6:!RUN.duel&&(f.s||(b.int&&b.int.t==='charge'))?.38:AK[a.k]==='flow'?.16:0;if(v)try{a.kt.ton(110,0,.15,'sine',v,50);a.kt.ton(88,d*.3,.17,'sine',v*.7,44)}catch(e){}}
function sfx(n,x){const t=performance.now();if(t-(sfT[n]||-99)<70)return;sfT[n]=t;if(WD)WD.fx(n);const c=audio();if(c&&c.state!=='closed')try{SFX[n](kit(c,OUT),x)}catch(e){}}
const buzz=ms=>{if(S.snd&&navigator.vibrate&&(!navigator.userActivation||navigator.userActivation.hasBeenActive))try{navigator.vibrate(ms)}catch(e){}};
function quake(){const e=app.querySelector('.field');if(!e)return;e.classList.remove('quake');void e.offsetWidth;e.classList.add('quake');setTimeout(()=>e.classList.remove('quake'),460);sfx('big');buzz(60)}
/* ป้ายใหญ่กลางสนาม แสดงแล้วหายเอง */
function ban(t,x,k,ms=1500){const f=app.querySelector('.field');if(!f)return;const o=f.querySelector('.ban');if(o)o.remove();const d=document.createElement('div');d.className='ban '+(k||'');d.innerHTML=`<b>${esc(t)}</b>${x?`<span>${esc(x)}</span>`:''}`;f.append(d);setTimeout(()=>d.remove(),ms)}
/* ฉากคั่นเต็มจอ แตะเพื่อข้าม */
function cut(k,t,x,pic,ms){return new Promise(r=>{const f=app.querySelector('.bat');if(!f)return r();const e=document.createElement('button');e.className='cut '+k;e.innerHTML=`<span class="cb"><i>${pic}</i><span><b>${esc(t)}</b><em>${esc(x)}</em></span></span>`;f.append(e);let d=0;const go=()=>{if(!d){d=1;e.remove();r()}};e.onclick=go;setTimeout(go,ms)})}

/* ---------- โปรไฟล์ ---------- */
/* รูปโปรไฟล์เลือกได้จากยาที่มีภาพวาดใหญ่ทุกตัว ไม่ต้องสะสมก่อน · เก็บเป็น S.hero จึงขึ้นในศึก ท่าไม้ตาย ผลการเล่น และฝั่งเพื่อนด้วย · เพื่อนเครื่องเดียวกันใช้ S.h2 */
const PFS=()=>{const n=new Set();return Object.values(CARDS).filter(c=>!c.b&&art(c)&&!n.has(gart(c))&&n.add(gart(c)))},h2=()=>CARDS[S.h2]||(PFH&&PFH!==hero()?PFH:PFH=mix(PFS().filter(c=>gart(c)!==gart(hero())))[0]||mix(pool('drug',1))[0]);let PFH=null;
const pfb=(c,id,l)=>`<button type="button" class="pfa" id="${id}" aria-label="${l}"><i class="mug">${face(c,MUG)}</i></button>`;
function profile(c,done,nm){const sy=n=>esc(n.replace(/^(Hydroxy|Hydrochloro|Medroxy|Methyl|Dextro|Beclo|Ethinyl|Levonor|Norethi|Indo|Sulfa|Metho|Predni|Cyclo)(?=\w{5})/,'$1\u00ad').replace('/','/\u200b')),back=document.activeElement&&document.activeElement.id,l=PFS();
  sheet.innerHTML=`<div class="ask det pfd" role="dialog" aria-modal="true" aria-label="เลือกโปรไฟล์"><h2>เลือกโปรไฟล์</h2><div class="pfx" id="px"></div>${nm===undefined?'':`<label class="pfn">ชื่อ<input id="pn" maxlength="14" autocomplete="off" value="${esc(nm)}" placeholder="ตั้งชื่อเล่น"></label>`}<div class="pfg" role="group" aria-label="รูปโปรไฟล์">${l.map(x=>`<button data-h="${x.i}"><i>${face(x,MUG)}</i><span style="--l:${wl(sy(x.n))}">${sy(x.n)}</span></button>`).join('')}</div><div class="row"><button class="btn hot" id="ps">ใช้โปรไฟล์นี้</button><button class="btn" id="cl">ปิด</button></div></div>`;
  const pv=()=>{$('px').innerHTML=`<i style="--r:${portR(c)}">${port(c)}</i><p><b>${sy(c.n)}</b>${esc(c.k||'')}</p>`;sheet.querySelectorAll('[data-h]').forEach(b=>{const x=CARDS[b.dataset.h];b.setAttribute('aria-pressed',x===c||!!gart(c)&&gart(x)===gart(c))})},close=()=>{sheet.hidden=true;const e=back&&$(back);if(e)e.focus({preventScroll:true})};
  pv();sheet.hidden=false;sheet.scrollTop=0;sheet.onclick=e=>{if(e.target===sheet)close()};on('cl',close);
  sheet.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{c=CARDS[b.dataset.h];pv();sheet.scrollTo({top:0,behavior:'smooth'})});
  on('ps',()=>{const n=$('pn');done(c,n?nick(n.value,''):'');close()});$('cl').focus({preventScroll:true})}

/* ---------- หน้าแรก ---------- */
/* มุมบนของปก: เลขรุ่น ปุ่มเสียง และปุ่มเต็มจอเฉพาะเครื่องที่ทำได้ */
const CNR=()=>`<p class="ver">V.${REL}</p><div class="cnr"><button class="fsb spk" id="vol" aria-label="เปิดเสียง"></button>${document.fullscreenEnabled?'<button class="fsb" id="full">เต็มจอ</button>':''}</div>`,fsl=()=>{const e=$('full');if(e)e.textContent=document.fullscreenElement?'ออกจากเต็มจอ':'เต็มจอ'};document.addEventListener('fullscreenchange',fsl);
function home(){
  const own_=Object.keys(S.ok).filter(k=>CARDS[k]).length,tot=Object.keys(CARDS).length,q=Object.values(CARDS).reduce((a,c)=>a+okq(c).length,0);
  /* ปกวาดครั้งเดียว เปลี่ยนโหมดแล้ววาดใหม่เฉพาะปุ่ม ภาพจึงไม่กะพริบ */
  if(!app.firstChild||app.firstChild.dataset.p!=='home')show(`<div class="cover" data-p="home">${ART.scene}${CNR()}<div class="cvu"><h1 aria-label="ศึกการ์ดเภสัช">${ART.logo}</h1><div class="pan"></div></div></div>`);
  sheet.hidden=true;app.querySelector('.pan').innerHTML=`<button class="pfc" id="pf" aria-label="เลือกโปรไฟล์ ตอนนี้ใช้ ${esc(hero().n)}"><i class="mug">${face(hero(),MUG)}</i><span><b>${esc(S.n1||hero().n)}</b><small>เลือกโปรไฟล์</small></span></button><p class="lead">ตอบถูก การ์ดจึงออกฤทธิ์ ${S.mode==='duel'?'แจกการ์ดจากบทที่เลือกไว้':S.mode==='friend'?'สุ่มแจกจากการ์ดทั้งหมดในเกม':'ได้การ์ดที่เกี่ยวกับโรคที่กำลังสู้'}</p>
  <div class="mode" role="group" aria-label="โหมด">${[['run','ลุยด่าน','การ์ดตามโรค'],['duel','ดวลกับบอต','เลือกบทได้'],['friend','สู้กับเพื่อน','สุ่มทุกใบ']].map(([k,t,d])=>`<button data-m="${k}" aria-pressed="${S.mode===k}">${t}<small>${d}</small></button>`).join('')}</div>
  <div class="seg" role="group" aria-label="${S.mode==='friend'?'วิธีเล่นกับเพื่อน':S.mode==='duel'?'ความเก่งของบอต':'ความยาวของรอบ'}">${S.mode==='friend'?[['l','เครื่องเดียวกัน','ผลัดกันเล่น'],['o','คนละเครื่อง',LINK?'ส่งลิงก์ให้เพื่อน':'เปิดพร้อมกันบน claude.ai']].map(([k,t,d])=>`<button data-fm="${k}" aria-pressed="${S.fm===k}">${t}<small>${d}</small></button>`).join(''):S.mode==='duel'?[1,2,3].map(n=>`<button data-bl="${n}" aria-pressed="${S.bl===n}">${BOTS[n].l}<small>ตอบถูกราว ${Math.round(BOTS[n].acc*100)}%</small></button>`).join(''):[[1,'1 ด่าน'],[3,'3 ด่าน'],[5,'5 ด่าน']].map(([n,t])=>`<button data-len="${n}" aria-pressed="${S.len===n}">${t}</button>`).join('')+`<button id="stg">เลือกด่าน<small>${pkd().length?`เลือกไว้ ${pkd().length}`:'ตอนนี้สุ่มให้'}</small></button>`}</div>
  <div class="act">${RUN?`<button class="btn hot" id="cont">${RUN.duel?'ดวลต่อ':`เล่นต่อ ด่าน ${RUN.st+1}`}</button><button class="btn pap" id="new">เริ่มรอบใหม่</button>`:`<button class="btn hot" id="new">เริ่มเล่น</button>`}</div><div class="act sm">${S.mode==='duel'?'<button class="btn" id="deck">เลือกบท</button>':''}<button class="btn" id="book">สมุดการ์ด</button><button class="btn" id="hw">วิธีเล่น</button></div>
  <div class="nums"><span><b>${own_}</b>จาก ${tot.toLocaleString()} การ์ดที่สะสมได้</span><span><b>${q.toLocaleString()}</b>ข้อที่เคยตอบถูก</span><span><b>${Object.keys(S.miss).length}</b>ข้อรอแก้มือ</span><span><b>${S.wins}</b>รอบที่ชนะ</span><span><b>${S.dw||0}</b>ครั้งที่ชนะบอต</span></div>`;
  app.querySelectorAll('[data-len]').forEach(b=>b.onclick=()=>{S.len=+b.dataset.len;save();home();app.querySelector(`[data-len="${S.len}"]`).focus()});
  for(const [a,k,f] of [['m','mode',String],['bl','bl',Number],['fm','fm',String]])app.querySelectorAll(`[data-${a}]`).forEach(b=>b.onclick=()=>{const v=b.dataset[a];S[k]=f(v);save();home();app.querySelector(`[data-${a}="${v}"]`).focus()});
  fsl();vol();on('vol',()=>{if(S.snd&&AB){S.snd=0;ambOff()}else{S.snd=1;renew();mus();sfx('ok')}save();vol()});on('full',()=>{const r=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen({navigationUI:'hide'});if(r&&r.catch)r.catch(()=>toast('เบราว์เซอร์นี้เปิดเต็มจอไม่ได้'))});
  on('pf',()=>profile(hero(),(c,n)=>{S.hero=c.i;S.n1=n;save();home();toast('เปลี่ยนโปรไฟล์แล้ว')},S.n1||''));on('cont',()=>RUN.pick?reward():RUN.hold?pass():battle());on('new',start);on('stg',()=>stgs());on('deck',deck);on('book',()=>book());on('hw',()=>how());fresher();
}

/* ---------- เลือกด่าน ---------- */
/* S.pk คีย์โรคตามลำดับด่านที่ผู้เล่นเลือก ช่องที่ไม่ได้เลือกเกมสุ่มให้ */
const ALLF=()=>[...FOES,...BOSS],pkd=(n=S.len)=>[...new Set(Array.isArray(S.pk)?S.pk:[])].map(k=>ALLF().find(f=>f.k===k)).filter(Boolean).slice(0,n);
/* โรคของทุกด่าน: ที่เลือกไว้มาก่อน ที่เหลือสุ่ม ช่องสุดท้ายที่ว่างเป็นบอส */
function lineup(n){const f=pkd(n),add=(l,m)=>{for(const x of foesFor(l))if(f.length<m&&!f.includes(x))f.push(x)};if(n>1&&f.length<n){add(FOES,n-1);add(BOSS,n)}add(FOES,n);return f}
function stgs(){
  const pg=app.firstChild&&app.firstChild.dataset.p==='stg'?app.firstChild:null,y=pg?pg.scrollTop:0,p=pkd(),n=S.len,pic_=f=>svg(ART.foe(f),'0 0 240 220');
  show(`<div class="page" data-p="stg"><div class="in"><div class="top"><h1>เลือกด่าน</h1><button class="btn" id="bk">กลับ</button></div>
  <p>แตะโรคที่อยากสู้ตามลำดับด่าน<br>แตะซ้ำเพื่อเอาออก</p>
  <div class="seg" role="group" aria-label="ความยาวของรอบ">${[1,3,5].map(x=>`<button data-len="${x}" aria-pressed="${n===x}">${x} ด่าน</button>`).join('')}</div>
  <div class="sts">${['ยังสู้ไม่ชนะ','ยังไม่เคยสู้','ชนะแล้ว'].map((h,g)=>{const l=ALLF().filter(f=>bsG(f)===g);return l.length?`<h2>${h}</h2>`+l.map(f=>{const i=p.indexOf(f),o=WD&&WD.ORG[f.k],a=bsOf(f);return `<button data-k="${f.k}" aria-pressed="${i>=0}">${i<0?'':`<i>${n>1?i+1:'✓'}</i>`}${pic_(f)}<span><b>${esc(f.n)}</b>${o?`<em>${esc(o.n)}</em>`:''}<small>${f.s?'บอสใหญ่<br>':''}${abTx(f,f.d)}</small>${a[0]?`<u>Lv.${lvOf(f)} เจอ ${a[0]} ครั้ง</u>`:''}</span></button>`}).join(''):''}).join('')}</div>
  <div class="bar_"><div class="sls">${Array.from({length:n},(_,i)=>{const f=p[i],t=n>1?`ด่าน ${i+1}`:'ด่านเดียว';return f?`<button data-x="${f.k}" aria-label="${t} ${esc(f.n)} แตะเพื่อเอาออก">${pic_(f)}<small>${t}</small></button>`:`<span><b>?</b><small>${t}</small></span>`}).join('')}</div>
  <p>${p.length===n?'เลือกครบแล้ว':p.length?'ช่อง ? เกมสุ่มให้':'ยังไม่เลือก เกมสุ่มให้ทุกด่าน'}${n>1?'<br>ด่านท้ายศัตรูเลือดเยอะขึ้น':''}</p><button class="btn hot" id="go">${RUN?'เริ่มรอบใหม่':'เริ่มเล่น'}</button></div></div></div>`);
  app.firstChild.scrollTop=y;const set=(l,q)=>{S.pk=l;save();stgs();const e=app.querySelector(q);if(e)e.focus({preventScroll:true})},ks=p.map(f=>f.k);
  on('bk',home);on('go',()=>{S.mode='run';start()});
  app.querySelectorAll('[data-len]').forEach(b=>b.onclick=()=>{S.len=+b.dataset.len;set(S.pk,`[data-len="${S.len}"]`)});
  app.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>set(ks.filter(k=>k!==b.dataset.x),`[data-k="${b.dataset.x}"]`));
  app.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k,q=`[data-k="${k}"]`;if(ks.includes(k))return set(ks.filter(x=>x!==k),q);if(n===1)return set([k],q);if(ks.length>=n)return toast(`ครบ ${n} ด่านแล้ว เอาออกก่อน 1 ด่าน`);set([...ks,k],q)});
}

/* ---------- เลือกบท ---------- */
function deck(){
  const y=app.firstChild&&app.firstChild.dataset.p==='deck'?app.firstChild.scrollTop:0;
  show(`<div class="page" data-p="deck"><div class="in"><div class="top"><h1>เลือกบทที่จะดวลกับบอต</h1><button class="btn hot" id="bk">เสร็จแล้ว</button></div>
  <div class="sub"><h3 style="--c:var(--paper)">เน้นวิชาไหนเป็นพิเศษ</h3><div class="seg">${['',...SK].map(s=>`<button data-f="${s}" aria-pressed="${S.focus===s}">${s?esc(SUB[s].n):'เท่ากัน'}</button>`).join('')}</div></div>
  ${SK.map(s=>{const g={};CH.filter(c=>c.s===s).forEach(c=>(g[c.g]=g[c.g]||[]).push(c));
    return `<section class="sub" style="--c:var(--${s});${s==='biochem'?'--ci:var(--ink)':''}"><h3>${esc(SUB[s].n)}<small>${CHAR(s)?'ตัวละคร':'เวท'} ${pool(s).flatMap(fam).length.toLocaleString()} การ์ด</small></h3>${Object.entries(g).map(([n,a])=>`<div class="grp"><button data-g="${esc(n)}">${esc(n)}: ${a.every(c=>!S.off.includes(c.c))?'ปิดทั้งชุด':'เปิดทั้งชุด'}</button><div class="chs">${a.map(c=>`<button data-c="${c.c}" aria-pressed="${!S.off.includes(c.c)}">${esc(c.n)} ${esc(c.t)}</button>`).join('')}</div></div>`).join('')}</section>`}).join('')}</div></div>`);
  app.firstChild.scrollTop=y;
  const set=(ids,off)=>{const n=off?[...new Set([...S.off,...ids])]:S.off.filter(x=>!ids.includes(x));
    if(SK.some(s=>CH.filter(c=>c.s===s).every(c=>n.includes(c.c))))return toast('ต้องเปิดไว้อย่างน้อยวิชาละ 1 บท');S.off=n;save();deck()};
  on('bk',home);app.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{S.focus=b.dataset.f;save();deck()});
  app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>set([b.dataset.c],!S.off.includes(b.dataset.c)));
  app.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{const a=CH.filter(c=>c.g===b.dataset.g).map(c=>c.c);set(a,a.every(x=>!S.off.includes(x)))});
}

/* ---------- สมุดการ์ด ---------- */
let BK={s:'drug',c:'d01',n:24};
/* ใบหลักกับ variant ของมันอยู่แถวเดียวกัน */
const fam=c=>[c,...(c.vs||[]).map(i=>CARDS[i])];
function book(){
  const chs=CH.filter(c=>c.s===BK.s);if(!chs.some(c=>c.c===BK.c)&&BK.c!=='all'&&!(BK.c==='gold'&&BK.s==='drug'))BK.c=chs[0].c;
  const B=Object.values(CARDS).filter(c=>!c.b&&c.s===BK.s),l=B.filter(c=>BK.c==='all'?fam(c).some(own):BK.c==='gold'?gart(c):c.c===BK.c),cn=(f,g)=>B.filter(x=>x.c===f).flatMap(fam).filter(g).length,y=app.firstChild&&app.firstChild.dataset.p==='book'&&BK.k===BK.s+BK.c?app.firstChild.scrollTop:0;if(BK.k!==BK.s+BK.c){BK.k=BK.s+BK.c;BK.n=24}
  show(`<div class="page" data-p="book"><div class="in"><div class="top"><h1>สมุดการ์ด</h1><button class="btn" id="bk">กลับ</button></div>
  <p class="bkp">แต่ละกลุ่มคือใบหลักกับ variant 3 ใบของเรื่องนั้น</p>
  <div class="seg">${SK.map(s=>`<button data-s="${s}" aria-pressed="${BK.s===s}">${esc(SUB[s].n)}<small>${CHAR(s)?'ตัวละคร':'เวท'}</small></button>`).join('')}</div>
  <select class="slc" id="bch" aria-label="เลือกบท"><option value="all">เฉพาะการ์ดที่สะสมแล้ว</option>${BK.s==='drug'?`<option value="gold">ยาที่มีภาพวาดใหญ่ (ทองแล้ว ${B.filter(gart).flatMap(fam).filter(gold).length}/${B.filter(gart).flatMap(fam).length})</option>`:''}${chs.map(c=>`<option value="${c.c}" ${BK.c===c.c?'selected':''}>${esc(c.n)} ${esc(c.t)} (${cn(c.c,own)}/${cn(c.c,()=>1)})</option>`).join('')}</select>
  ${l.length?l.slice(0,BK.n).map(b=>`<div class="fam" role="group" aria-label="${esc(b.n)}">${fam(b).map(c=>card(c,{tag:'button',at:`data-i="${c.i}"`,cls:own(c)?'':'lock'})).join('')}</div>`).join('')+(l.length>BK.n?`<button class="btn more" id="mo">แสดงอีก ${Math.min(24,l.length-BK.n)} เรื่อง</button>`:''):`<p style="margin-top:24px">ยังไม่มีการ์ดวิชานี้ ตอบถูกในศึกแล้วการ์ดจะมาอยู่ที่นี่</p>`}</div></div>`);
  app.firstChild.scrollTop=y;on('bk',home);on('mo',()=>{const n=BK.n;BK.n+=24;book();const e=app.querySelectorAll('.fam')[n];if(e)e.querySelector('button').focus({preventScroll:true})});if(/^(all|gold)$/.test(BK.c))$('bch').value=BK.c;$('bch').onchange=e=>{BK.c=e.target.value;book()};
  app.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{BK.s=b.dataset.s;BK.c='';book()});
  app.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>detail(CARDS[b.dataset.i],b));
}
/* ความสัมพันธ์ทั้งหมดของใบนี้ รวมเป็นกลุ่มตามเหตุผล */
function kinBox(c,has){const nm=l=>{const n=[...new Set(l.filter(i=>i!==rt(c)).map(i=>CARDS[i].n))];return esc(n.slice(0,5).join(', '))+(n.length>5?` และอีก ${n.length-5} ใบ`:'')},o={g:[],e:[],w:[],v:[]};
  for(const [k,A,B,w] of LK.r){const a=A.includes(rt(c)),b=B.includes(rt(c));if(!a&&!b)continue;const t=l=>{const n=nm(l);return n?`<p>${n}${has?`<small>${esc(w)}</small>`:''}</p>`:''};
    if(k==='+')o.g.push(t(a?B:A));else{if(a)(k==='!'?o.w:o.e).push(t(B));if(b)o.v.push(t(A))}}
  const sec=(h,l,x='')=>l.join('')?`<div class="rl ${x}"><b>${h}</b>${l.join('')}</div>`:'',ds=(f,h,x)=>{const l=has&&c.s==='drug'?LK.f.filter(d=>f(c,d)).map(d=>d.n):[];return l.length?`<div class="rl ${x}"><b>${h}</b><p>${esc(l.join(', '))}</p></div>`:''};
  return ds(fits,'เก่งกับโรค','g')+ds(harms,'ไม่เหมาะกับโรค','w')+sec(`เสริมกับ (${bfT(PB)})`,o.g,'g')+sec(`ต้าน (${bfT(NB)})`,o.e,'e')+sec('ตีกัน ทำให้ใบนี้ของทีมเราอ่อนลง',o.w,'w')+sec('อ่อนลงเมื่อเจอ',o.v,'w')+`<div class="rl"><b>สาย</b><p>${c.t.map(t=>`${esc(TH[t].n)} ${bfT(TH[t].b)}`).join('<br>')}</p></div>`}
function detail(c,back){
  const ok=okq(c),ch=CHM[c.c],has=own(c),M=CARDS[rt(c)],fm=fam(M);
  sheet.innerHTML=`<div class="ask det" role="dialog" aria-modal="true" aria-label="${esc(c.n)}"><div class="hd">${card(c,{cls:has?'':'lock'})}<div><h2>${esc(c.n)}</h2><p>${c.b?c.s==='drug'?`Variant ${c.v} ${esc(c.vt)}`:`Variant ${c.v} ของ ${esc(c.bn)}`:has||!c.k?esc(c.k||''):'ตอบถูก 1 ข้อแล้วจะบอกกลุ่มยา'}</p><p style="color:var(--soft)">${esc(SUB[c.s].n)} บท ${esc(ch.n)} ${esc(ch.t)}</p></div></div>
  ${fm.length>1?`<div class="seg vsg" role="group" aria-label="แบบของการ์ดนี้">${fm.map(x=>`<button data-v="${x.i}" aria-pressed="${x===c}">${x.b?'Variant '+x.v:'ใบหลัก'}<small>${esc(x.b?x.s==='drug'?x.vt:x.n:own(x)?'สะสมแล้ว':'ยังไม่มี')}</small></button>`).join('')}</div>`:''}
  ${art(c)?`<div class="gfig ${gold(c)?'':'lk'}"><img src="${gsrc(c)}" data-g="${c.i}" alt=""><p>${gold(c)?`<b>การ์ดทอง</b>ตอบถูกครบทุกข้อของใบนี้แล้ว`:`<b>การ์ดเงิน</b>ตอบถูกอีก ${gleft(c)} ข้อ ใบนี้จะเปลี่ยนเป็นการ์ดทอง`}</p></div>`:''}
  <p class="kd">${KIND(c)} ใช้ ${c.a.c} ATP${c.a.k?` โจมตี ${stat(c).k} เลือด ${stat(c).h}`:''}</p>${abBox(c,has)}${c.d?`<div class="vf"><b>${esc(c.a.w)}</b><p>${has?`${esc(c.n)}: ${esc(c.d)}`:'ตอบคำถามของใบนี้ถูก 1 ข้อ แล้วจะบอกว่าทำไมใบนี้ทำแบบนี้'}</p></div>`:''}${kinBox(c,has)}
  ${c.f?(has?`<dl>${c.f.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${b.map(esc).join('<br>')}</dd>`).join('')}<dt>รูปร่างมาจาก</dt><dd>${ART.why(ART_D[rt(c)]).map(([a,b])=>`${esc(a)}: ${esc(b)}`).join('<br>')}</dd></dl>`:'<p>ตอบคำถามของยาตัวนี้ถูก 1 ข้อ แล้วข้อมูลยาจะเปิด</p>'):''}
  <h3>ความรู้ที่ปลดล็อกแล้ว ${ok.length} จาก ${c.q.length}</h3>${c.q.filter(q=>ok.includes(q[0])).map(q=>`<div class="fact">${esc(q[2])}<b>${esc(q[3][0])}</b>${br(q[4])}</div>`).join('')}${ok.length<c.q.length?`<div class="fact x">อีก ${c.q.length-ok.length} ข้อรอให้ตอบ</div>`:''}
  <div class="row"><button class="btn hot" id="tr">ฝึกการ์ดนี้</button>${c.s==='drug'&&(has||art(c))?`<button class="btn pap" id="hr">${hero()===M?'เป็นโปรไฟล์อยู่':'ตั้งเป็นโปรไฟล์'}</button>`:''}<button class="btn" id="cl">ปิด</button></div></div>`;
  sheet.hidden=false;sheet.scrollTop=0;const close=()=>{sheet.hidden=true;if(back&&back.isConnected)back.focus()};
  sheet.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{detail(CARDS[b.dataset.v],back);const e=sheet.querySelector(`[data-v="${b.dataset.v}"]`);if(e)e.focus({preventScroll:true})});
  on('cl',close);sheet.onclick=e=>{if(e.target===sheet)close()};on('hr',()=>{S.hero=rt(c);save();toast('ใช้ '+c.n+' เป็นโปรไฟล์แล้ว');detail(c,back)});
  on('tr',async()=>{sheet.onclick=null;const used=new Set();for(let k=0;k<c.q.length;k++){const id=ask(c,used);used.add(id);const r=await question(c,id,{end:true});if(r===null)break}book();detail(c)});
  $('cl').focus({preventScroll:true});
}

/* ---------- ศัตรู ---------- */
const FOES=[],BOSS=[]; /* โรคจาก links.json */
/* บอตสามระดับ: acc โอกาสตอบถูก, sm โอกาสเลือกใบที่ดีที่สุด, lz โอกาสหยุดเล่นทั้งที่ ATP เหลือ */
const BOTS=[null,{n:'บอตมือใหม่',l:'ง่าย',c:'#7cc6b0',acc:.45,sm:.1,lz:.4},{n:'บอตเพื่อนร่วมรุ่น',l:'กลาง',c:'#ffc44d',acc:.6,sm:.4,lz:.25},{n:'บอตท็อปเซค',l:'เก่ง',c:'#b79bff',acc:.8,sm:.8,lz:.05}];
const LV={1:[[56,8]],3:[[28,5],[50,8],[84,10]],5:[[28,5],[44,8],[60,9],[80,10],[118,12]]};
/* ยิ่งเจอบ่อยยิ่งเก่ง: เจอครั้งที่เท่าไรก็ระดับนั้น สูงสุด LMAX · เลือดเพิ่มระดับละ HUP โจมตีเพิ่มระดับละ AUP ของค่าเดิม ปัดขึ้น
   นับว่าเจอแล้วเมื่อใช้การ์ดใบแรกในศึกนั้น กดเข้าไปดูเฉยๆ ไม่นับ */
const LMAX=10,HUP=.09,AUP=.05;
const bsOf=f=>(S.bs=S.bs||{})[f.k]||[0,0,0],lvOf=f=>Math.min(LMAX,bsOf(f)[0]+1);
const metB=()=>{const b=RUN.b,f=RUN.foes[RUN.st];if(RUN.duel||!f.k||b.mt)return;b.mt=1;const a=bsOf(f);S.bs[f.k]=[a[0]+1,a[1],1];save()};
const wonB=()=>{if(RUN.duel||!RUN.foes[RUN.st].k)return;metB();const f=RUN.foes[RUN.st],a=bsOf(f);S.bs[f.k]=[a[0],a[1]+1,0];save()};
/* กลุ่มในหน้าเลือกด่าน: 0 ครั้งล่าสุดยังไม่ชนะหรือสู้ค้างอยู่ 1 ยังไม่เคยสู้ 2 ชนะแล้ว */
const bsG=f=>{const a=bsOf(f);return a[2]||(RUN&&!RUN.duel&&RUN.foes[RUN.st].k===f.k)?0:a[1]?2:1};
const MAX=50,DHP=40,MX=()=>RUN.duel?DHP:MAX;

/* ---------- เริ่มรอบ ---------- */
/* แจกการ์ดต่างกันตามโหมด: ดวลบอต build() จากบทที่เลือกไว้ · ลุยด่าน cases() จากโรคของด่าน · สู้กับเพื่อน every() สุ่มจากทุกใบ */
/* ดวลบอต 12 ใบ ของเราหยิบใบที่ค้างแก้มือก่อน ของบอตสุ่มจากบทเดียวกับที่เราเปิดไว้ */
let DK1=[];
function build(bot){
  const base={drug:4,ap:3,biochem:3,orchem:2};if(S.focus){base[S.focus]+=3;for(const s of SK)if(s!==S.focus&&base[s]>2)base[s]--}
  /* เลือกสายของรอบนี้สองสาย ราวครึ่งสำรับมาจากสายนั้นและคู่พิเศษของมัน บัฟจึงเกิดได้จริง ที่เหลือสุ่มทั่วไป */
  const dr=mix(pool('drug')),sd=dr.slice(0,2),ts=new Set(sd.map(c=>c.t[rnd(c.t.length)])),zs=new Set(sd.flatMap(c=>[c.i,...Object.keys(RL[c.i]||{}).filter(i=>RL[c.i][i][0]==='+')]));
  /* สำรับของอีกฝ่าย: ใส่ใบที่ต้านกันกับสำรับแรกไว้บ้าง จะได้มีจังหวะเนิฟกัน */
  const cs=new Set();if(bot)for(const i of DK1)for(const j in RL[i]||{})if('-x'.includes(RL[i][j][0]))cs.add(j);if(bot)for(const j in RL)for(const i of DK1)if(RL[j][i]&&'-x'.includes(RL[j][i][0]))cs.add(j);
  const lean=(p,n)=>{const v=p.filter(c=>cs.has(c.i)).slice(0,1),a=p.filter(c=>zs.has(c.i)&&!v.includes(c)),k=p.filter(c=>!zs.has(c.i)&&!v.includes(c)&&c.t.some(t=>ts.has(t))),t=[...v,...a,...k].slice(0,n);return [...t,...p.filter(c=>!t.includes(c))]};
  const d=[];for(const s of SK){const p=lean(mix(pool(s)),Math.ceil(base[s]/2)),m=new Set(bot?[]:Object.values(S.miss).map(rid)),u=new Set(),N=base[s];
    const add=(l,n)=>{for(const c of l)if(u.size<n)u.add(c)};
    /* ยาที่มีภาพใหม่ออกบ่อย: ราวครึ่งของยาในสำรับเรา และเกินครึ่งในสำรับอีกฝ่าย ชื่อไม่ซ้ำกัน · ใบค้างแก้มือยังมาก่อน */
    if(s==='drug'){const k=bot?Math.ceil(N*.6):Math.floor(N/2),nm=new Set(),a=p.filter(c=>art(c)&&!nm.has(c.n)&&nm.add(c.n));add([...p.filter(c=>m.has(c.i)).slice(0,2),...p],N-Math.min(k,a.length));add(a.filter(c=>![...u].some(x=>x.n===c.n)),N)}
    add([...p.filter(c=>m.has(c.i)).slice(0,2),...p.filter(c=>!m.has(c.i))],N);d.push(...[...u].map(c=>c.i))}
  if(!bot)DK1=d;return d.map(i=>vary(i,bot))}
/* โรคที่ยังไม่ชนะมาก่อน ที่เหลือสุ่ม */
const foesFor=l=>l.map(f=>[Math.random()+(bsG(f)<2?9:0),f]).sort((x,y)=>y[0]-x[0]).map(x=>x[1]);
/* สู้กับเพื่อน: สุ่มจากการ์ดทุกใบที่มีทั้งใบหลักและ variant ทุกใบมีโอกาสเท่ากัน เรื่องเดียวกันไม่ออกซ้ำในสำรับ */
function every(n=12){const o=[],nm=new Set();for(const c of mix(Object.values(CARDS))){const k=rid(c.i),t=CARDS[k].n;if(nm.has(k)||nm.has(t))continue;nm.add(k).add(t);o.push(c.i);if(o.length===n)break}return o}
/* ลุยด่าน: ทั้งสำรับ 12 ใบเกี่ยวกับโรคของด่าน f
   ยาของโรคนี้ไม่เกิน 6 (มียากลุ่มที่หยุดความสามารถได้เสมอ) ยาที่ไม่ควรใช้ 1 ความรู้ของอวัยวะนี้ 3 เวทที่โยงกับโรคหรือกับยาของโรค 2
   ไม่พอใช้ความรู้ที่เหลือ แล้ว variant ของเรื่องเดิมในสำรับ · ใบที่ค้างแก้มือมาก่อน ใบที่เจอในด่านก่อนไว้ท้ายสุด */
const spells=f=>{const o=new Set(),a=[...f.y,...(f.o||[])];for(const c of Object.values(CARDS))if(!c.b&&!CHAR(c.s)&&(c.s==='biochem'&&fits(c,f)||a.some(i=>RL[i]&&RL[i][c.i]||RL[c.i]&&RL[c.i][i])))o.add(c.i);return [...o]};
function cases(f,got=[]){const ms=new Set(Object.values(S.miss).map(rid)),sn=new Set(RUN&&RUN.ls||[]),nm=new Set(),d=[],kn=(f.o||[]).filter(i=>CARDS[i]),sp=kn.filter(i=>!CHAR(CARDS[i].s)),
  rank=i=>(ms.has(i)?-6:0)+(sn.has(i)?3:0)+(art(CARDS[i])?-.5:0)+Math.random()*1.4,
  put=i=>{d.push(i);nm.add(rid(i)).add(CARDS[rid(i)].n)},
  take=(l,n)=>{for(const i of [...new Set(l)].filter(i=>CARDS[i]).map(i=>[rank(i),i]).sort((x,y)=>x[0]-y[0]).map(x=>x[1])){if(n<1||d.length>11)break;if(nm.has(i)||nm.has(CARDS[i].n))continue;put(vary(i));n--}return n};
  got.forEach(put);const y=n=>n-d.filter(i=>f.y.includes(rid(i))).length;
  if(f.kc&&!d.some(i=>f.kc.includes(rid(i))))take(f.kc,1);take(f.x,1);take(f.y,y(6));take(kn.filter(i=>CHAR(CARDS[i].s)),3);take(sp,2);take(spells(f),2-d.filter(i=>!CHAR(CARDS[i].s)).length);take(kn,12);
  /* ยาและความรู้ของโรคนี้หมดแล้ว: อีกแบบของเรื่องเดิม ซึ่งมีความสามารถกับโจทย์ของตัวเอง */
  for(const i of mix(d.map(rid).filter(i=>!f.x.includes(i)))){if(d.length>11)break;const v=mix(fam(CARDS[i]).map(c=>c.i)).find(j=>!d.includes(j));if(v)d.push(v)}
  return d}
/* โหลดภาพวาดของทุกใบในสำรับไว้ก่อน การ์ดจะได้ไม่ขึ้นมาเป็นช่องว่าง */
const warm=l=>(l.forEach(i=>{const c=CARDS[i];if(c&&art(c))new Image().src=gsrc(c)}),l);
/* ลุยด่าน: จัดสำรับใหม่ทุกด่าน ยาตรงโรค 2 ใบกับการ์ดภาพใหม่ 1 ใบอยู่ในมือแรก · RUN.loc คือยาทุกใบในสำรับ ให้ผู้เล่นคิดเองว่าใบไหนใช้ได้ เฉลยหลังจบด่าน */
function deckOf(){let d=RUN.deck;if(RUN.duel||!RUN.foes[RUN.st].y)RUN.loc=[];else{const f=RUN.foes[RUN.st];d=RUN.deck=cases(f,RUN.got.slice(-1).filter(i=>CARDS[i]&&[...f.y,...(f.o||[]),...spells(f)].includes(rid(i))));RUN.loc=d.filter(i=>CARDS[i].s==='drug');RUN.ls=d.map(rid)}
  const a=mix(RUN.loc.filter(i=>!harms(CARDS[i],RUN.foes[RUN.st]))).slice(0,2),ar=mix(d).find(i=>art(CARDS[i])&&!a.includes(i)&&!RUN.loc.includes(i))||!a.some(i=>art(CARDS[i]))&&mix(d).find(i=>art(CARDS[i])&&!a.includes(i));if(ar)a.push(ar);const z=mix(d.filter(i=>!a.includes(i)));return [...mix([...a,...z.slice(0,5-a.length)]),...z.slice(5-a.length)]}
function start(){
  if(S.mode==='friend')return S.fm==='o'?lobby():names();
  const duel=S.mode==='duel'?S.bl:0,n=duel?1:S.len;const dk=duel?build(0):[];let f;if(duel)f=[{n:BOTS[duel].n,tr:'',d:`ตอบถูกราว ${Math.round(BOTS[duel].acc*100)}%`}];else f=lineup(n);
  RUN={v:2,n,st:0,hp:duel?DHP:MAX,deck:dk,foes:f,sn:[],used:[],right:0,all:0,miss:[],got:[],b:null,pick:null};
  if(duel)Object.assign(RUN,{duel,bd:build(1),br:0,ba:0});S.runs++;save();newFight();battle();
}
/* ศึก b: team ตัวละครในสนาม [{i,k,h,m,p พลัง,by,th,q}] · nat/ndr ATP กับการ์ดที่ยกไปเทิร์นหน้า · im เทิร์นที่ศัตรูต้านการหยุด */
function newFight(hold){const f=RUN.foes[RUN.st],lv=RUN.duel?1:lvOf(f),[h0,a0]=RUN.duel?[DHP,0]:LV[RUN.n][RUN.st],hp=Math.round(h0*(1+HUP*(lv-1))),atk=Math.ceil(a0*(1+AUP*(lv-1))-.01);
  RUN.b={lv,hp,max:hp,atk,blk:f.tr==='needle'?10:0,my:0,turn:0,combo:0,cat:1,di:0,hi:0,atp:3,nat:0,ndr:0,po:0,wk:0,vu:0,stun:0,im:0,sil:0,fall:null,team:[],draw:warm(deckOf()).map(i=>mk(i)),hand:[],disc:[],int:null,ug:RUN.b?RUN.b.ug|0:0,cb:0,nb:0};
  /* ดวล: et ทีมบอต, e กองกับ ATP ของบอต, m.. สถานะที่ติดฝั่งเรา */
  if(RUN.duel){const e={hand:[],draw:[],disc:[],atp:0,cat:1,combo:0,di:0,hi:0,nat:0,ndr:0,fall:null,ug:0};Object.assign(RUN.b,{et:[],e,mpo:0,mwk:0,mvu:0,mst:0,mim:0});e.draw=mix(warm(RUN.bd)).map(mkb)}
  if(hold)RUN.b.int={t:'duel',n:0};else turn()}
/* สลับฝั่ง: ให้โค้ดชุดเดียวกันเล่นแทนบอตได้ บอตจึงใช้กติกาเดียวกับเราทุกข้อ */
function swap(){const b=RUN.b,e=b.e;fl^=1;[RUN.hp,b.hp]=[b.hp,RUN.hp];
  for(const [x,y] of [['my','blk'],['team','et'],['mpo','po'],['mwk','wk'],['mvu','vu'],['mst','stun'],['mim','im']])[b[x],b[y]]=[b[y],b[x]];
  for(const k in e)[b[k],e[k]]=[e[k],b[k]]}
const flip=f=>{swap();try{return f()}finally{swap()}};
const mkb=i=>({i,q:CARDS[i].q[rnd(CARDS[i].q.length)][0],re:0});
/* AIL ความสามารถของโรค (ข้อมูลอยู่ใน foes.py) ร่างปกติ tr ร่างโกรธ rt · KYD คือความสามารถที่หยุดได้เมื่อใช้ยาถูกกลุ่ม ใช้แล้วหยุดทั้งศึก
   ต้นเทิร์น ail(): caps แคปซูล, scale เกราะงอก, tophi ก้อน, pool น้ำคั่ง, twitch กระตุก, split ลูกน้อง, drown คลื่นน้ำ, shock เลือดสูงสุดลด, pannus แรงลด, gasp faint ATP ลด, plaque เกราะหนาขึ้นทุกเทิร์น, frail ตีไม่ได้ 1 ตัว, trap ลมค้าง (เก็บแรงถ้าเทิร์นก่อนเสียเลือดไม่ถึง LOW)
   stemi anaph นับถอยหลัง b.cd 3 เทิร์นแล้วกวาดด้วยท่าใหญ่ หยุดได้เมื่อตีครบ goal() หรือใช้ยา {k}
   climb ปีนขึ้นถ้าเทิร์นก่อนเสียเลือดไม่ถึง LOW ครบ 3 ขั้นโดนท่าใหญ่ · burn pyelo แสบสะสม b.bu เสียเลือดทุกต้นเทิร์น ยาตรงโรคล้างได้ · bleed เราเสียเลือด 3 · stiff เกราะ 6 · onoff เทิร์นคู่ตีไม่เข้า (b.fz) · polar เทิร์นคู่ฟื้นเลือด 4 · squeeze retain จั่วน้อยลง
   ลำดับท่าพิเศษ: stiff polar ตี ชาร์จ ท่าใหญ่ พัก · onoff mania pyelo ตีหลายครั้งทุกครั้งที่ตี (MULTI) · mega เลือดไม่ถึง 1 ใน 4 ระเบิด 1 ครั้ง (b.mg) · เราตีเข้าครึ่งเดียว: wax (ยังตอบถูกติดกันไม่ถึง 3) hyperk · mania โดนแรงขึ้น · urea กันครั้งแรกของเทิร์น (b.ux)
   ตอนเล่นการ์ด: aura บังตัวเลือก 1 ข้อ, voice เสียงหลอนชี้ 1 ข้อ, mdr ใบที่เคยใช้แรงครึ่งเดียว, moh ใช้ใบเดิมซ้ำมันแรงขึ้น, waste ใบที่ 3 ขึ้นไปทีมเสียเลือด, static สลับมือหลังใบแรก, fog, smoke, resist, fail, hista, syrup, rush, surge, slow, status, meta · ตอนทีมเราตี: needle, splash, gnaw · ตอนมันตี: hush, arms, twin, rapid, tight, drain, sweep, burst, erode · narrow เห็นการ์ดทีละ 3 ใบ */
const CLK=/^(stemi|anaph)$/,LOW=8,MULTI={rapid:[.7,2],onoff:[.8,2],mania:[.5,3],pyelo:[.6,2]},BURN=/^(burn|pyelo)$/,goal=()=>Math.ceil(RUN.b.max*.4);
const KYD=/^(tight|gasp|faint|drown|shock|erode|status|tophi|pannus|rush|surge|frail|anaph|bleed|onoff|static|hyperk|retain)$/,ragd=()=>{const b=RUN.b;return !RUN.duel&&b.hp*2<b.max};
const abil=()=>{const f=RUN.foes[RUN.st];return (ragd()&&f.rt?f.rt:f.tr)||''},trait=()=>{const b=RUN.b,t=RUN.duel||b.sil?'':abil();return b.kd&&KYD.test(t)?'':t};
/* ยาที่หยุดความสามารถได้: ถ้าปิดบทไว้จนสำรับไม่มียากลุ่มนั้น ใช้ยาตรงโรคตัวไหนก็ได้ ไม่มียาเลยใช้การ์ดความรู้ที่ตรงโรค */
const ksOf=()=>{const b=RUN.b,f=RUN.foes[RUN.st];if(!b.ks){const d=[...new Set([...RUN.deck,...(RUN.loc||[])])].map(i=>CARDS[i]).filter(Boolean);b.ks=d.some(c=>(f.kc||[]).includes(rt(c)))?1:d.some(c=>c.s==='drug'&&fits(c,f))?2:3}return b.ks};
const isKey=c=>{const f=RUN.foes[RUN.st];if(RUN.duel||!f.kc)return false;const k=ksOf();return k===1?f.kc.includes(rt(c)):fits(c,f)&&(k===3||c.s==='drug')};
const kName=()=>[RUN.foes[RUN.st].kl,'ยาที่ตรงโรค','การ์ดที่ตรงโรค'][ksOf()-1];
const abTx=(f,x)=>esc(x.replace('{k}',f.kl||''));
/* ข้อความใต้ชื่อโรคระหว่างสู้ */
const ailT=()=>{const b=RUN.b,f=RUN.foes[RUN.st],r=ragd()&&f.rt,h=r?`<b>${esc(f.rn)}</b> `:'';return h+(b.kd&&KYD.test(abil())?`คุมไว้ได้แล้วด้วย${esc(kName())}`:esc((r?f.rd:f.d).replace('{k}',kName())))};
/* เข้าร่างโกรธครั้งแรกของศึก */
function enrage(){const b=RUN.b,f=RUN.foes[RUN.st],R=RUN;if(!ragd()||b.rx||b.hp<=0||!f.rt)return;b.rx=1;if(f.rt==='meta')b.mn=4;if(f.rt==='burst')b.blk=0;if(CLK.test(f.rt)){b.cd=3;b.dm=0}setTimeout(()=>{if(RUN===R&&R.b===b&&b.hp>0&&$('fs'))ban(f.rn,'โรคเข้าขั้นรุนแรง','rn',2300)},900)}
const both=f=>{for(const u of RUN.b.team.slice())f(u)};
function ail(f){const b=RUN.b,t=b.turn,up=n=>{b.blk+=n;pop('foe','เกราะ +'+n)};
  if(f==='caps'&&t%3===1)up(8);else if(f==='scale')up(3);else if(f==='plaque')up(Math.min(6,t));
  else if(f==='trap'&&t>1&&b.lo&&(b.air|0)<4){b.air=(b.air|0)+1;pop('foe','ลมค้าง +3')}
  else if(CLK.test(f)&&!b.dg){if(b.cd>0)b.cd--;else{b.cd=3;b.dm=0}}
 else if(f==='tophi'||f==='stiff')up(6);
  else if(f==='onoff'){if(t%2===0)b.fz=t}
  else if(f==='polar'){if(t%2===0){const h=Math.min(4,b.max-b.hp);b.hp+=h;if(h)pop('foe','+'+h)}}
  else if(f==='bleed')hurt(3);else if(BURN.test(f)){if(b.bu)hurt(b.bu)}
  else if(f==='climb'){if(t>1&&b.lo){b.cl=(b.cl|0)+1;pop('foe','ปีนขึ้น 1 ขั้น')}}
  else if(f==='pool'&&t>1){const h=Math.min(3,b.max-b.hp);b.hp+=h;b.atk++;if(h)pop('foe','+'+h)}
  else if(f==='arms'&&t>1)b.atk++;
  else if((f==='twitch'||f==='frail')&&b.team.length>1)b.team[rnd(b.team.length)].tw=t;
  else if(f==='split'&&(b.mn|0)<4){b.mn=(b.mn|0)+1;pop('foe','แบ่งตัว!')}
  else if(f==='gasp'||f==='faint')b.atp=Math.max(1,b.atp-1);
  else if(f==='drown'){both(u=>wound(u,2));hurt(2)}
  else if(f==='shock'){if(!b.team.length)hurt(2);both(u=>{u.m=Math.max(1,u.m-2);u.h=Math.min(u.h,u.m);pop(uid(u),'เลือดสูงสุด −2')})}
  else if(f==='pannus')both(u=>{if(u.k>1){u.k--;pop(uid(u),'แรง −1')}})}
/* เลือดที่ศัตรูเสียในเทิร์นนี้ (trap) และตั้งแต่เริ่มนับถอยหลัง (stemi) · calm ยกเลิกท่าใหญ่จากการนับถอยหลัง */
const calm=()=>{const b=RUN.b;if(b.int&&b.int.cd)b.int={t:'atk',n:b.atk}};
function took(n,tr){const b=RUN.b;if(RUN.duel||n<=0)return;b.dt=(b.dt|0)+n;if(tr==='stemi'&&!b.dg){b.dm=(b.dm|0)+n;if(b.dm>=goal()){b.dg=1;calm();if(b.hp>0)ban('เปิดหลอดเลือดได้แล้ว','ศัตรูหยุดนับถอยหลัง','bk')}}
  if(!b.mg&&b.hp>0&&b.hp*4<b.max&&trait()==='mega'){b.mg=1;b.cb=0;b.int={t:'area',n:Math.round(b.atk*BIG*.7),big:1};ban('ลำไส้กำลังจะแตก','โดนท่าใหญ่ทุกตัวในเทิร์นนี้','rn')}
  if(tr==='gnaw'&&b.my>0){b.my--;pop('me','เกราะ −1')}}
/* พลังที่จะโดนจริง ลูกน้องมะเร็งช่วยตี */
const hitN=()=>{const b=RUN.b,i=b.int;return Math.max(0,i.n+(i.t==='atk'&&trait()==='split'?(b.mn|0)*2:0)-b.wk)},hitting=t=>t==='atk'||t==='area'||t==='two';
function mk(i){if(fl||RUN.gu)return mkb(i);const c=CARDS[i],u=new Set(RUN.used),q=ask(c,u);RUN.used.push(q);if(RUN.used.length>400)RUN.used.splice(0,200);return {i,q,re:0}}
function draw(n){const b=RUN.b;while(n-->0&&b.hand.length<7&&b.draw.length)b.hand.push(b.draw.shift())}
function deal(){const b=RUN.b;b.atp=Math.max(1,3+b.nat);b.nat=0;b.my=0;b.cat=1;
  const nz=trait(),nd=Math.max(2,5+b.ndr-(nz==='squeeze'?1:nz==='retain'?2:0));if(b.draw.length<nd){b.draw.push(...mix(b.disc).map(x=>x.re?x:mk(x.i)));b.disc=[]}
  draw(nd);b.ndr=0;
  /* สนามว่างต้องมีตัวละครในมือเสมอ */
  const isC=x=>CHAR(CARDS[x.i].s);
  if(!b.team.length&&b.hand.length&&!b.hand.some(isC)){const k=b.draw.findIndex(isC);if(k>=0){const t=b.hand.pop();b.hand.push(b.draw[k]);b.draw[k]=t}}}
function turn(){const b=RUN.b,f=trait();b.turn++;act=0;b.pl=0;deal();b.lo=(b.dt|0)<LOW?1:0;b.dt=0;if(!RUN.duel)ail(f);
  const alt=f==='stiff'||f==='polar',g=f==='tight'||f==='twin'?b.turn-1:alt?Math.round(b.atk*.3):0,m6=b.turn%6,k=f==='rapid'?m6%3?[0,1,2,0,3,0][m6]:5:f==='onoff'?b.turn%2?5:7:MULTI[f]?5:alt?[7,1,3,0][b.turn%4]:b.turn%4,wide=f==='sweep'||f==='burst',T=wide?'area':f==='twin'?'two':'atk',z=n=>Math.max(1,Math.round(n*(wide?.7:f==='twin'?.6:1)));
  b.cb=!RUN.duel&&k===3?2:0;
  const ar=f==='trap'&&k===0&&!b.nb?(b.air|0)*3:0;if(ar)b.air=0;
  b.int=RUN.duel?{t:'duel',n:0}:k===5?{t:'atk',n:Math.max(1,Math.round(b.atk*MULTI[f][0])),x:MULTI[f][1]}:k===7?{t:'rest',n:0}:k===3?{t:'charge',n:0}:k===0&&!b.nb?{t:T,n:z(Math.round(b.atk*BIG)+g)+ar,big:1}:k===2&&!wide?(f==='needle'||f==='scale'?{t:'def',n:8}:{t:'area',n:Math.round(b.atk*.55)+(g>>1)}):{t:T,n:z(b.atk+g+rnd(3)-1)};b.nb=0;
  if(CLK.test(f)&&!b.dg&&b.cd===0){b.int={t:'area',n:Math.round(b.atk*BIG*.7),big:1,cd:1};b.cb=0;b.nb=k===3?1:0}
  if(f==='climb'&&(b.cl|0)>2){b.cl=0;b.int={t:'area',n:Math.round(b.atk*BIG*.7),big:1};b.cb=0;b.nb=k===3?1:0}
  saveRun()}
/* ท่าไม้ตาย: ตอบถูกได้ 1 ขีด ตอบไวได้ 2 ครบ UG ขีดใช้ได้ · ขัดท่าใหญ่: ตอบถูก 2 ข้อในเทิร์นที่ศัตรูชาร์จ ยาตรงโรคนับเป็น 2 */
const UG=10,BIG=2.2,QK=1.3,FATE=12,gain=n=>{const b=RUN.b;b.ug=Math.min(UG,(b.ug|0)+n)};
function crack(n){const b=RUN.b;if(!b.int||b.int.t!=='charge'||!(b.cb>0))return false;b.cb=Math.max(0,b.cb-n);if(b.cb)return false;b.int={t:'broke',n:0};b.nb=1;b.vu+=1;anim('fs','hit');vx('brk','fs');sfx('brk');return true}
/* โจทย์ทบทวนจากรอบนี้: ข้อที่ยังค้างก่อน แล้วข้อที่เคยเจอ เลี่ยงข้อที่เพิ่งตอบและข้อที่ทบทวนไปแล้ว */
function again_(n){const sn=RUN.sn||[],last=sn[sn.length-1],ru=RUN.ru=RUN.ru||[],ms=mix(RUN.miss.filter(q=>RUN.gu||S.miss[q])),old=mix(sn.filter(q=>q!==last)),l=[...new Set([...ms.slice(0,n>1?2:1),...old.filter(q=>!ru.includes(q)),...old,last,...mix(RUN.deck).map(i=>CARDS[i].q[0][0])])].filter(q=>BYQ[q]).slice(0,n);ru.push(...l);return mix(l)}
/* ---------- สนามรบ ---------- */
/* act: 0 เราเล่น, 1 บอตเล่น, 2 กำลังตีหรือศัตรูขยับ */
const EN=()=>RUN.pv?esc(RUN.en):'บอต',FACE=v=>RUN.pv?v[0]==='2'?face(CARDS[RUN.eh],MUG):full(CARDS[RUN.eh]):svg(ART.bot(RUN.duel,BOTS[RUN.duel].c),v);
/* NT ผลของการ์ดใบล่าสุด ขึ้นตรงแถบข้อความกลางจอหลังปิดคำถาม กล่องเฉลยจึงมีแต่ความรู้ */
let NT=null;const note=(t,x,k)=>{NT={t,x,k}};
let sel=-1,peek=-1,rep=0,lock=false,act=0;
const SHELF=`<svg class="shelf" viewBox="0 0 1000 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="#0f4c53"><rect x="-600" y="128" width="2200" height="12"/><rect x="-600" y="262" width="2200" height="12"/></g><g fill="#2a7a7d" opacity=".55">${Array.from({length:44},(_,i)=>{const x=-590+i*50,h=[62,84,48,74,56][i%5],w=[34,26,38,30,24][i%5],y=i%2?128:262;return `<rect x="${x}" y="${y-h}" width="${w}" height="${h}" rx="7"/><rect x="${x+w*.2}" y="${y-h-11}" width="${w*.6}" height="14" rx="4"/><rect x="${x+4}" y="${y-h*.62}" width="${w-8}" height="${h*.34}" fill="#bfe0d2" opacity=".5"/>`}).join('')}</g><rect x="-600" y="352" width="2200" height="60" fill="#0a3639"/><rect x="-600" y="344" width="2200" height="10" fill="#2a7a7d"/></svg>`;
/* โหลดภาพศัตรูของรอบนี้ไว้ก่อน เปลี่ยนด่านแล้วจะได้ขึ้นทันที */
const preF=()=>{if(!RUN.duel){RUN.foes.slice(RUN.st).forEach(f=>ART.load(f));ART.load(RUN.foes[RUN.st],1).addEventListener('load',()=>rageUp())}};
/* ภาพศัตรูชิดขอบล่างเสมอ เท้าจึงไม่ลอยจากป้ายชื่อ */
const foeS=x=>svg(x,'0 0 240 220').replace('<svg','<svg preserveAspectRatio="xMidYMax meet"');
/* เลือดต่ำกว่าครึ่ง ศัตรูเปลี่ยนเป็นร่างโกรธ ฟื้นเลือดเกินครึ่งก็กลับร่างเดิม ตอนเลือดหมดคงร่างไว้ */
const rageUp=()=>{const e=$('fs');if(!RUN||!RUN.b||RUN.duel||!e||RUN.b.hp<=0)return;const b=RUN.b,f=RUN.foes[RUN.st];const r=b.hp*2<b.max?ART.rage(f):'';if(!!r===!!e.dataset.r)return;e.dataset.r=r?1:'';e.innerHTML=foeS(r||ART.foe(f));e.closest('.spr').classList.toggle('rg',!!r);if(!r||b.rg)return;b.rg=1;saveRun();anim('fs','rgi');vx('rage','fs',f.k);quake();sfx('boss');setTimeout(()=>{if($('fs')===e)pop('foe','โกรธแล้ว!')},450)};
function battle(){preF();NT=null;sel=-1;peek=-1;lock=!!RUN.wt;act=RUN.wt?1:0;busyR=false;const f=RUN.foes[RUN.st],D=RUN.duel,wk=wkey(),wl=wk?'<div class="wld" id="wld"></div>':'';
  show(`<div class="bat ${wk&&!D?'inb':''}" data-p="bat">${D?'':wl}<div class="hud"><button class="ib" id="out">พักไว้</button><div class="way" aria-label="${D?`ดวลกับ${EN()}`:`ด่าน ${RUN.st+1} จาก ${RUN.n}`}">${D?`<b>${RUN.pv==='l'?`ตาของ ${esc(RUN.nm)}`:RUN.pv?`ดวลกับ ${EN()}`:'ดวลกับบอต'}</b>`:Array.from({length:RUN.n},(_,i)=>`<i class="${i<RUN.st?'on':i===RUN.st?'now':''}"></i>`).join('')}</div><button class="ib sd" id="snd"></button><button class="ib" id="how">วิธีเล่น</button></div>
  <div class="field ${D?'duel':''}">${wk&&!D?'':SHELF}${D?wl:''}<div class="who" id="foe"><div class="say" id="fi"></div><div class="spr"><div class="bob"><div id="fs" style="height:100%">${D?FACE('0 0 240 220'):foeS(ART.foe(f))}</div></div></div><div class="tag" id="ft"></div></div>
  ${D?`<div class="team" id="foes">${[0,1,2].map(i=>`<div class="slot" id="v${i}"><div class="ui"></div></div>`).join('')}</div>`:''}
  <div class="team" id="team">${[0,1,2].map(i=>`<div class="slot" id="u${i}"><div class="ui"></div></div>`).join('')}</div>
  <div class="who" id="me"><div class="tag" id="mt"></div></div></div>
  <div class="ctl" id="ctl"></div><div class="hand" id="hand"></div></div>`);
  /* พักระหว่างบอตเล่นหรือกำลังตี: กลับไปจุดที่บันทึกล่าสุด */
  on('out',()=>{if(act){RUN=JSON.parse(SV);act=0}home()});on('how',()=>how());const sb=()=>spk($('snd'),S.snd);sb();on('snd',()=>{S.snd=S.snd?0:1;save();sb();if(S.snd){renew();mus();sfx('ok')}else ambOff()});
  vx('mount',app.firstChild);paint();if(wk){WD.mount($('wld'),wk,{beat:thump,eye:()=>$('fs'),slow:()=>!sheet.hidden});wset()}
  const rules=()=>{const k=RUN.pv?'sf':'sd',sn=S.seen;if(sn!==4||(D&&!S[k])){S.seen=4;const fst=sn!==2&&sn!==3||(D&&!S[k]);if(D)S[k]=1;save();how(fst?0:sn-1)}};
  /* ปิดเกมไปตอนเลือดหมด กลับมาตอบโจทย์ชี้ชะตาข้อเดิม */
  if(RUN.hp<=0&&!RUN.pv){lock=true;lose(1);return}
  if(D){rules();clash()}else opening(f).then(ok=>{if(ok)rules()});
  if(RUN.pv==='o'){Q=[];away=false;if(LINK&&RUN.rm)enterRoom(RUN.rm.code,!!RUN.rm.host);announce();tick()}}
/* เปิดดวลครั้งแรกของศึก: พลังสองฝ่ายชนกัน รอจนปิดหน้าวิธีเล่นก่อน · ตาต่อ ๆ ไปของเครื่องเดียวกันมีแสงรวมเข้าตัวคนที่ถึงตา */
function clash(){const R=RUN,go=()=>{if(RUN!==R||!$('hand'))return;if(!sheet.hidden)return setTimeout(go,300);if(R.vz)return vx('ready','mt');R.vz=1;saveRun();vx('vs','mt','fs');sfx('ult');setTimeout(()=>{if(RUN===R&&$('hand')){sfx('brk');quake()}},620)};setTimeout(go,120)}
/* ---------- โลกในร่างกาย ---------- */
/* ฉากและแผนที่อยู่ใน world.js · wkey คีย์ฉากของศึกนี้ ว่างถ้าโหลดฉากไม่ได้หรือเป็นรอบเก่าที่ไม่มีคีย์โรค */
const wkey=()=>!WD?'':RUN.duel?'night':WD.has(RUN.foes[RUN.st].k)?RUN.foes[RUN.st].k:'';
/* ยิ่งศัตรูเลือดน้อย ฉากยิ่งกลับเป็นปกติ */
function wset(){if(!WD||!RUN||!RUN.b)return;const b=RUN.b;WD.set({ill:RUN.duel?1:b.hp/b.max,hp:RUN.hp/MX(),chg:!RUN.duel&&!b.stun&&b.int&&b.int.t==='charge',turn:act===1});if(WD.vfx){const stop=()=>!sheet.hidden||!!app.querySelector('.trp,.cut');
  /* ดวล: เลือดต่ำกว่าครึ่งมีสะเก็ดไฟ ท่าไม้ตายพร้อมมีแสงทอง เห็นทั้งสองฝ่าย */
  if(RUN.duel)WD.vfx.aura(...[['fs',b.hp,b.max,b.e.ug,[255,90,60]],['mt',RUN.hp,MX(),b.ug,[90,180,255]]].map(([e,h,m,u,c])=>h>0&&{e,c,rage:h*2<m,chg:(u|0)>=UG,lv:1,stop}));
  else WD.vfx.aura(b.hp<=0?null:{e:'fs',k:fk(),rage:b.hp*2<b.max&&!!($('fs')&&$('fs').dataset.r),chg:!b.stun&&b.int&&b.int.t==='charge',lv:b.lv||1,stop})}}
/* โรคพูด: 0 เปิดตัว 1 ชาร์จ 2 ใกล้แพ้ */
function quip(n){const p=$('foe'),k=!RUN.duel&&wkey();if(!p||!k)return;const o=p.querySelector('.tlk'),d=document.createElement('div');if(o)o.remove();d.className='tlk';d.textContent=WD.ORG[k].say[n];d.style.setProperty('--th',$('ft').offsetHeight+'px');p.append(d);setTimeout(()=>d.remove(),3200)}
/* เดินทางไปอวัยวะของด่านนี้บนแผนที่ร่างกาย แตะเพื่อเข้าไปทันที */
const trap=()=>(RUN.loc||[]).some(i=>harms(CARDS[i],RUN.foes[RUN.st]));
/* บอกตอนเปิดศึกว่าตัวนี้เก่งขึ้นแค่ไหนเพราะเจอกันมาแล้วกี่ครั้ง */
const lvTx=()=>{const b=RUN.b,n=bsOf(RUN.foes[RUN.st])[0]+(b.mt?0:1),h=LV[RUN.n][RUN.st][0];return b.lv>1?`<b class="sh lv">Lv.${b.lv}</b><small>เจอกันครั้งที่ ${n}<br>เลือด ${b.max} จากเดิม ${h}</small>`:''};
function trip(f){return new Promise(r=>{const B=app.querySelector('.bat'),o=WD.ORG[f.k],ls=RUN.n>1&&RUN.st===RUN.n-1,e=document.createElement('button');e.className='trp'+(ls?' bs':'');
  e.innerHTML=`<span class="tb" style="--x:${o.p[0]/2}%;--y:${(o.p[1]+16)/4.32}%">${WD.body(RUN.foes.map(x=>x.k),RUN.st)}</span><span class="tt"><i>${ls?'ด่านสุดท้าย':RUN.n>1?`ด่าน ${RUN.st+1} จาก ${RUN.n}`:'เข้าสู่ร่างกายคนไข้'}</i><b>${esc(o.n)}</b><em>${esc(o.d)}</em><span class="tf">${svg(ART.foe(f),'0 0 240 220')}<span>${esc(f.n)} ${lvTx()}${f.al?`<u>ฉายา ${esc(f.al)}</u>`:''}</span></span>${RUN.loc.length?`<span class="lc"><i>การ์ดใหม่ของด่านนี้</i>${RUN.loc.map(i=>`<b class="s-${CARDS[i].s}">${esc(CARDS[i].n)}</b>`).join('')}</span>`:''}<small>${trap()?'มียาที่ไม่ควรใช้กับโรคนี้ปนอยู่ 1 ใบ<br>':''}แตะเพื่อเข้าไป</small></span>`;
  B.append(e);e.focus({preventScroll:true});sfx(ls?'boss':'chg');let d=0;const go=()=>{if(d)return;d=1;if(!e.isConnected)return r();e.classList.add('go');sfx('dive');WD.arrive();setTimeout(()=>{e.remove();r()},850)};e.onclick=go;setTimeout(go,RUN.loc.length?11e3:5200)})}
/* เปิดศึก: เดินทาง แล้วโรคพูดเปิดตัว คืน true ถ้ายังอยู่ในศึกเดิม */
async function opening(f){const R=RUN,st=RUN.st,b=RUN.b,ls=RUN.n>1&&st===RUN.n-1;if(RUN.tv!==st+1){const go=b.turn===1&&wkey()&&RUN.foes.every(x=>WD.has(x.k));RUN.tv=st+1;if(ls&&!go&&!RUN.bi&&sheet.hidden){RUN.bi=1;saveRun();sfx('boss');cut('foe','ด่านสุดท้าย',f.n,svg(ART.foe(f),'0 0 240 220'),1900)}
    if(go){RUN.bi=ls?1:RUN.bi;saveRun();await trip(f);if(RUN!==R||!$('hand')||RUN.st!==st)return false;quip(0);vx('arrive','fs',f.k)}}return true}
const front=()=>{const t=RUN.b.team;return t.find(u=>pas(u,'gd'))||t[0]};
const pas=(u,k)=>{if(u.sil)return 0;for(const [t,l] of CARDS[u.i].a.x)if(t==='p')for(const e of l)if(e[0]===k)return e[1];return 0};
const atk=u=>u.k+(RUN.duel?pas(u,'fi'):0)+RUN.b.team.reduce((a,v)=>a+(v===u?0:pas(v,'au')),0);
const cost=c=>Math.max(0,c.a.c-RUN.b.di);
/* พลังตอนใช้: ดาว × ข้อยาก × คอมโบ × แก้มือ × ตัวเร่ง */
const usedC=c=>(RUN.b.kn||[]).some(i=>rt(CARDS[i])===rt(c)),power=x=>(!RUN.duel&&(trait()==='resist'&&!RUN.b.pl?.7:trait()==='mdr'&&usedC(CARDS[x.i])?.5:1))*base(CARDS[x.i])*(qOf(x.q)[1]?1.3:1)*(1+Math.min(RUN.b.combo,5)*.1)*(x.re?1.5:1)*RUN.b.cat;
/* ยาประจำด่านที่ยังไม่ได้ใช้ในด่านนี้ */
const lc=c=>c.s==='drug'&&(RUN.loc||[]).includes(c.i)&&!(RUN.b.kn||[]).includes(c.i);
/* ก่อนเล่น: บอกว่าจะเสริมหรือเนิฟใครในสนาม ส่วนตรงโรคหรือไม่ บอกเฉพาะยาที่เคยตอบถูกแล้ว ใบใหม่ให้คิดเอง */
function preT(c,tm){const l=planB(c,tm),g=(q,me)=>l.filter(x=>x.q===q&&!!x.me===!!me),p=(k,t)=>`<p class="${k}">${t}</p>`,o=[],f=RUN.foes[RUN.st];
  const up=[...g('+'),...g('t')];if(up.length)o.push(p('kn',`<i>เสริม</i> ${up.map(x=>`${esc(x.d.n)} ${bfT(x.b)}`).join(', ')}`));
  if(g('-').length)o.push(p('ne',`<i>เนิฟ</i> ${esc(nmL(g('-')))} ${bfT(NB)}`));if(g('!').length)o.push(p('wn',`ตีกัน ทำให้ ${esc(nmL(g('!')))} ${bfT(NB)}`));
  const v=[...g('-',1),...g('!',1)];if(v.length)o.push(p('wn',`ใบนี้จะอ่อนลงเพราะ ${esc(nmL(v))}`));
  if(!RUN.duel&&trait()==='resist'&&!RUN.b.pl)o.push(p('wn','ดื้อ insulin ใบแรกของเทิร์นแรงลดลง 30%'));
  if(!RUN.duel){const z=trait();if(z==='mdr'&&usedC(c))o.push(p('wn','เชื้อดื้อการ์ดนี้แล้ว แรงเหลือครึ่งเดียว'));else if(z==='moh'&&usedC(c))o.push(p('wn','เคยใช้แล้ว ใช้ซ้ำศัตรูจะแรงขึ้น 2'));else if(z==='waste'&&(RUN.b.pl|0)>1)o.push(p('wn','เกิน 2 ใบแล้ว ทีมจะเสียเลือด 1'))}
  if(lc(c))o.push(p('lq','ยาของด่านนี้ เหมาะกับโรคนี้ไหม'));else if(!RUN.duel&&own(c)&&c.s==='drug'){if(fits(c,f))o.push(p('kn','<i>ตรงโรค</i> ใช้กับศัตรูตัวนี้ได้ผลดี'));else if(harms(c,f))o.push(p('wn','ไม่เหมาะกับโรคนี้ ศัตรูจะแรงขึ้น'))}
  return o.join('')}
/* คำสั้นของยา (ลดปวด ฆ่าเชื้อ …) เห็นได้ก่อนตอบ ยกเว้นโจทย์ถามกลุ่มยาหรือข้อบ่งใช้ หรือคำตอบมีคำนั้น */
const HNT={};
function hint(c,id){if(id in HNT)return HNT[id];const w=c.a.w;if(!w)return HNT[id]='';const q=qOf(id),a=q[3][0];let y=/กลุ่มยา|กลุ่มใด|ใช้(รักษา|เมื่อ|ใน|เพื่อ|กับ|ทำ|บรรเทา|ป้องกัน)|ข้อบ่งใช้|รักษา|ประโยชน์|ผลใด|ออกฤทธิ์อย่างไร/.test(q[2]);
  for(let k=0;k+4<=w.length&&!y;k++)y=a.includes(w.slice(k,k+4));return HNT[id]=y?'':w}
const gauge=n=>{n=Math.min(UG,n|0);return `<div class="ug ${n>=UG?'full':''}" role="img" aria-label="ท่าไม้ตาย ${n} จาก ${UG} ขีด"><span>${n>=UG?'ท่าไม้ตายพร้อม':'ท่าไม้ตาย'}</span>${Array.from({length:UG},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</div>`};
function paint(){if(fl)return flip(paint);const b=RUN.b,f=RUN.foes[RUN.st],i=b.int,D=RUN.duel,H=RUN.pv?CARDS[RUN.hr]:hero();if(!$('hand'))return;
  const chip=(n,t,c)=>n?`<span class="sh ${c||''}">${t}</span>`:'';
  $('mt').innerHTML=`<div class="nm"><i class="mug">${face(H,MUG)}</i><span>${esc(RUN.pv?RUN.nm:S.n1||H.n)}</span>${chip(b.my,'เกราะ '+b.my)}${chip(b.mpo,'พิษ '+b.mpo,'po')}${chip(b.mvu,'เปราะ '+b.mvu,'vu')}${chip(b.mwk,'แรงลด '+b.mwk,'vu')}${chip(b.mst,'ทีมขยับไม่ได้','vu')}${chip(!D&&BURN.test(trait())&&b.bu|0,'แสบ '+b.bu,'po')}<span>${RUN.hp}/${MX()}</span></div><div class="bar"><i style="width:${RUN.hp/MX()*100}%"></i></div>${gauge(b.ug)}`;app.firstChild.classList.toggle('low',RUN.hp<=MX()*.3);
  $('ft').innerHTML=`<div class="nm">${D?`<i class="mug">${FACE('20 0 200 200')}</i>`:''}<span>${esc(f.n)}</span>${chip(b.lv>1,'Lv.'+b.lv,'lv')}${chip(b.blk,'เกราะ '+b.blk)}${chip(b.po,'พิษ '+b.po,'po')}${chip(b.vu,'เปราะ '+b.vu,'vu')}${chip(!D&&/^(split|meta)$/.test(trait())&&b.mn|0,'ลูกน้อง '+b.mn,'mn')}${chip(!D&&trait()==='trap'&&b.air|0,'ลมค้าง '+(b.air|0)*3,'mn')}${D?'':({wax:b.combo<3&&chip(1,`ถูกอีก ${3-b.combo} ข้อติด`,'mn'),urea:b.ux!==b.turn&&chip(1,'โล่แอมโมเนีย','mn'),climb:chip(1,`ปีน ${b.cl|0}/3`,'mn'),onoff:b.fz===b.turn&&chip(1,'น้ำแข็ง','mn')})[trait()]||''}${chip(!D&&CLK.test(trait())&&!b.dg,(trait()==='stemi'?`ตีอีก ${goal()-(b.dm|0)} `:'')+(b.cd?`${trait()==='stemi'?'ใน':'อีก'} ${b.cd} เทิร์น`:'เทิร์นนี้'),'mn')}<span>${b.hp}/${b.max}</span></div><div class="bar"><i style="width:${b.hp/b.max*100}%"></i></div>${D?gauge(b.e.ug):''}<p>${b.sil?'ความสามารถถูกปิดแล้ว':D?duelMsg():ailT()}</p>`;
  const hit=D?0:hitN(),hs=!D&&b.turn<3&&trait()==='hush';
  $('fi').className='say'+(b.stun?'':hs?'':hitting(i.t)?i.big?' at bg':' at':i.t==='charge'?' cg':'');rageUp();$('fs').classList.toggle('chg',!D&&!b.stun&&i.t==='charge');$('fi').innerHTML=D?esc(duelMsg()):b.stun?'ขยับไม่ได้ 1 เทิร์น':i.t==='rest'?abil()==='polar'?'ขั้วซึมเศร้า<span class="cl"> เทิร์นนี้ไม่โจมตี</span>':'ตัวแข็ง<span class="cl"> เทิร์นนี้ไม่โจมตี</span>':i.t==='broke'?'เสียหลัก<span class="cl"> ใช้ท่าใหญ่ไม่ได้</span>':hs?'ไม่มีอาการ<span class="cx"> เดาไม่ได้ว่าจะทำอะไร</span>':i.t==='atk'?`${i.big?'ท่าใหญ่! ':'จะ'}${!D&&trait()==='arms'&&b.turn%2===0&&b.team.length>1?'ตีตัวหลัง':i.x?`ตี ${i.x} ครั้ง ครั้งละ`:'โจมตี'} ${hit}`:i.t==='two'?`${i.big?'ท่าใหญ่! ตี':'จะตี'} 2 ตัว ตัวละ ${hit}`:i.t==='area'?`${i.big?'ท่าใหญ่! กวาด':'จะกวาด'}ทุกตัว ${hit}`:i.t==='def'?`จะตั้งเกราะ ${i.n}`:b.cb>0?`<span class="cx">ชาร์จท่าใหญ่ </span><span class="cl">ตอบถูกอีก ${b.cb} ข้อเพื่อขัด</span><span class="cs">ถูกอีก ${b.cb} ข้อ ขัดได้</span>`:'ชาร์จท่าใหญ่';
  const s=b.hand[sel],c=s&&CARDS[s.i],full=c&&CHAR(c.s)&&b.team.length===3,fr=front();if(full&&rep>2)rep=0;
  for(let k=0;k<3;k++){const u=b.team[k],e=$('u'+k).firstChild,C=u&&CARDS[u.i];
    e.innerHTML=u?`<button class="unit s-${C.s} ${C.b?`va v${C.v} `:''}${frm(C)}${full&&k===rep?'out':''} ${k===peek?'pk':''} ${c&&!(full&&k===rep)?mark1(c,u,0):''}" data-u="${k}" data-c="${u.i}" aria-label="${esc(C.n)} โจมตี ${atk(u)} เลือด ${u.h}"><span class="up">${face(C)}</span>${ATK(atk(u))}${HP(u.h)}${nmu(C.n)}${full&&k===rep?'<em>เลือกไว้</em>':!D&&u.tw===b.turn?`<em class="tw">${abil()==='slow'?'รอยาออกฤทธิ์':abil()==='frail'?'กระดูกหัก':'กระตุกอยู่'}</em>`:u===fr?'<em>ด่านหน้า</em>':''}</button>`:'<div class="emp">ว่าง</div>'}
  if(D){const ef=flip(front);for(let k=0;k<3;k++){const u=b.et[k],C=u&&CARDS[u.i],a=u&&flip(()=>atk(u));
    $('v'+k).firstChild.innerHTML=u?`<button class="unit s-${C.s} ${C.b?`va v${C.v} `:''}${frm(C,1)}foe ${k+3===peek?'pk':''} ${c?mark1(c,u,1):''}" data-u="${k+3}" data-c="${u.i}" aria-label="ของ${EN()} ${esc(C.n)} โจมตี ${a} เลือด ${u.h}"><span class="up">${face(C)}</span>${ATK(a)}${HP(u.h)}${nmu(C.n)}${u===ef?'<em>ด่านหน้า</em>':''}</button>`:'<div class="emp">ว่าง</div>'}
    $('foes').querySelectorAll('[data-u]').forEach(e=>e.onclick=()=>{if(lock&&!(RUN.wt&&!busyR))return;const k=+e.dataset.u;peek=k===peek?-1:k;sel=-1;paint();const z=$('v'+(k-3)).querySelector('button');if(z)z.focus({preventScroll:true})})}
  $('team').querySelectorAll('[data-u]').forEach(e=>e.onclick=()=>{if(lock&&!(RUN.wt&&!busyR))return;const k=+e.dataset.u;if(full){rep=k}else{peek=k===peek?-1:k;sel=-1}paint();const z=$('u'+k).querySelector('button');if(z)z.focus({preventScroll:true})});
  const pu=peek>2?b.et&&b.et[peek-3]:b.team[peek],pc=pu&&CARDS[pu.i],m=s&&power(s),pa=pu&&(peek>2?flip(()=>atk(pu)):atk(pu));
  /* ชื่อความสามารถมักใบ้คำตอบ จึงเผยหลังตอบถูกแล้วเท่านั้น */
  const msg=s?`<b>${esc(c.n)}${hint(c,s.q)?`: ${esc(hint(c,s.q))}`:''}</b><div class="abt">${abT(c,m)}</div>${preT(c,b.team)}${full?`<p class="kn"><i>เสริมทีม</i> ${esc(CARDS[b.team[rep].i].n)} ${bfT(aid(c,m))}</p><p class="fu">สนามเต็ม แตะเพื่อนตัวอื่นเพื่อเปลี่ยนตัว</p>`:''}`
    :pu?`<b>${peek>2?esc(pc.n):esc(pc.a.n)}</b><p>${peek>2?'ของ'+EN():esc(pc.n)} โจมตี ${pa} เลือด ${pu.h}/${pu.m}</p>${pu.sil?'<p>ความสามารถถูกปิด</p>':abT(pc,pu.p)}`
    :act===1?`<p>${RUN.pv?`รอ ${EN()} เล่น`:'ตาของบอต'}</p>`
    :`${NT?`<b>${esc(NT.t)}</b><strong>${esc(NT.x)}</strong>${(NT.l||[]).map(([a,w])=>`<em>${esc(a)}${w?`<small>${esc(w)}</small>`:''}</em>`).join('')}`:''}<p>${[b.cat>1?`ใบถัดไปแรง ×${b.cat}`:'',b.di?`ใบถัดไปถูกลง ${b.di} ATP`:'',b.hi?`โจทย์ถัดไปตัดตัวลวง ${b.hi} ข้อ`:'',b.combo>1?`ตอบถูกติดกัน ${b.combo} ข้อ แรงขึ้น ${Math.min(b.combo,5)*10}%`:''].filter(Boolean).join('<br>')||(NT?'':!D&&b.turn===1&&(RUN.loc||[]).length?`การ์ดทุกใบเกี่ยวกับ${esc(RUN.foes[RUN.st].n)}${trap()?'<br>แต่มียาที่ไม่ควรใช้ปนอยู่ 1 ตัว':''}`:'แตะการ์ดหรือตัวละครเพื่อดูความสามารถ')}</p>`,nt=NT&&!s&&!pu&&act!==1;
  $('ctl').innerHTML=`<div class="atp" aria-label="ATP ${b.atp}"><span>ATP</span>${b.atp>6?`<strong>${b.atp}</strong>`:Array.from({length:Math.max(3,b.atp)},(_,k)=>`<i class="${k<b.atp?'on':''}"></i>`).join('')}</div><div class="msg ${full?'fd ':''}${s?'tip hc':pu?'tip':nt?'nt '+NT.k:''}" ${nt?'role="status"':''}>${msg}</div>${full?`<div class="two">${[['rp','pap','แทนที่'],['use','hot','เสริมทีม']].map(([i,k,t])=>`<button class="btn ${k}" id="${i}" aria-label="${t} ${esc(CARDS[b.team[rep].i].n)} ใช้ ${cost(c)} ATP" ${cost(c)>b.atp?'disabled':''}>${t}</button>`).join('')}</div>`:s?`<button class="btn hot" id="use" ${cost(c)>b.atp?'disabled':''}>ใช้ ${cost(c)} ATP</button>`:(b.ug|0)>=UG&&!act?`<div class="two"><button class="btn hot ul" id="ult">ท่าไม้ตาย</button><button class="btn pap" id="end">จบเทิร์น</button></div>`:`<button class="btn pap" id="end">จบเทิร์น</button>`}`;
  const n=b.hand.length,see=D?9:sees();$('hand').style.setProperty('--n',n);$('hand').toggleAttribute('data-few',n<4);
  $('hand').innerHTML=b.hand.map((x,k)=>{const C=CARDS[x.i],w=cost(C);return card(C,{lv:qOf(x.q)[1],re:x.re,m:power(x),c:w,tag:'button',k:k-(n-1)/2,w:hint(C,x.q)?1:0,cls:k>=see?'hid ':(k===sel?'sel ':'')+(w>b.atp?'dim ':'')+mark(C),at:k>=see?'disabled aria-label="การ์ดนอกลานสายตา"':`data-k="${k}" aria-label="${KIND(C)} ${esc(C.n)} ใช้ ${w} ATP ${esc(abS(C,power(x)))}"`})}).join('');
  $('hand').querySelectorAll('[data-k]').forEach(e=>e.onclick=()=>{if(lock)return;const k=+e.dataset.k;if(k===sel&&!$('use').disabled)return play(full?1:0);sel=k===sel?-1:k;peek=-1;
    if(sel>=0)rep=b.team.reduce((a,u,j)=>u.h<b.team[a].h?j:a,0);paint();const z=$('hand').children[k];if(z)z.focus({preventScroll:true})});
  on('use',()=>play(full?1:0));on('rp',()=>play(0));on('end',endTurn);on('ult',ult);if(act&&$('end'))$('end').disabled=true;wset();
  if(!D&&b.hp>0){if(b.hp<=b.max*.3&&!b.sl){b.sl=1;quip(2)}else if(i.t==='charge'&&b.sc!==b.turn){b.sc=b.turn;quip(1)}}autoE()}
/* ATP หมด: จบเทิร์นเองหลังให้เวลาอ่านผลของใบล่าสุด แถบบนปุ่มบอกว่าเหลืออีกเท่าไร กดปุ่มเพื่อจบทันทีก็ได้
   รอผู้เล่นถ้าท่าไม้ตายพร้อม มีใบที่ใช้ 0 ATP หรือกำลังแตะดูการ์ด */
let ATM=0;const spent=()=>{const b=RUN&&RUN.b;return !!b&&!!$('end')&&!lock&&!act&&!RUN.wt&&b.atp<=0&&(b.ug|0)<UG&&b.hp>0&&RUN.hp>0&&sel<0&&peek<0&&!b.hand.slice(0,sees()).some(x=>cost(CARDS[x.i])<=0)},sees=()=>trait()==='narrow'?3:9;
function autoE(){clearTimeout(ATM);const e=$('end');if(!e)return;e.classList.remove('au');if(!spent())return;const t=1800+600*Math.min(3,NT&&NT.l?NT.l.length:0);
  void e.offsetWidth;e.style.setProperty('--t',t+'ms');e.classList.add('au');ATM=setTimeout(()=>{if(!spent())return;if(!sheet.hidden||document.hidden)return autoE();endTurn(1)},t)}
const duelMsg=()=>{const b=RUN.b;if(RUN.pv==='o'&&away)return 'หลุดการเชื่อมต่อ รอกลับมา';if(act===1)return 'กำลังเลือกการ์ด';if(b.stun)return 'ทีมขยับไม่ได้ 1 เทิร์น';const n=flip(()=>b.team.reduce((a,u)=>a+atk(u),0));return n?`เทิร์นหน้าทีมจะตีรวม ${Math.max(0,n-b.wk)}`:RUN.pv?'ยังไม่มีตัวละครในสนาม':'ตาคุณแล้ว'};
const side=w=>!fl?w:w==='me'?'foe':w==='foe'?'me':w==='mt'?'fs':w==='fs'?'mt':w;
/* เสียงตามตัวหนังสือที่ลอยขึ้น หลายตัวพร้อมกันดังครั้งเดียว */
const PSF=[[/^(\+|ล้าง)/,'heal'],[/^เกราะ/,'shd'],[/^(กัน|ต้าน)/,'blk'],[/^พิษ/,'poi'],[/−/,'dn'],[/^แรง/,'pow'],[/^เลือด/,'heal'],[/^(หยุด|ขยับ)/,'stp']];
function pop(w,t){w=side(w);const e=$(w);if(!e)return;const sf=PSF.find(x=>x[0].test(t));if(sf){sfx(sf[1]);vx(sf[1],w==='foe'?'fs':w==='me'?'mt':w)}const d=document.createElement('div'),n=e.querySelectorAll(':scope>.pop').length,hn=/^-(\d+)$/.exec(t);d.className='pop '+(hn?+hn[1]>17?'xl':+hn[1]>9?'lg':'':sf?'p-'+sf[1]:'');d.textContent=t;d.style.marginLeft=[0,46,-46,80,-80][n%5]+'px';e.append(d);setTimeout(()=>d.remove(),1000)}
function anim(id,cl){id=side(id);const e=$(id);if(!e)return;e.classList.remove(cl);void e.getBoundingClientRect();e.classList.add(cl);if(cl==='hit')sfx('hit');if(cl==='go'&&id!=='fs'&&id!=='mt')dash(e,id);if(cl==='in'){const c=CARDS[uci(e)];vx('summon',e,c?c.s:'drug',c&&fxv(c.i))}if(cl!=='die')setTimeout(()=>e.classList.remove(cl),520)}
/* ตัวละครปล่อยพลังใส่ด่านหน้าของอีกฝั่ง ไม่มีด่านหน้าก็ใส่ตัวศัตรู */
const uci=e=>{const u=e&&e.querySelector('.unit');return u?u.dataset.c:''};
const dash=(e,id)=>{const c=CARDS[uci(e)],b=id[0]==='v',q=RUN.duel&&app.querySelector((b?'#team':'#foes')+' .unit');sfx('whs');vx('shoot',e,q?app.querySelector((b?'#team':'#foes')+' .unit:has(em)')||q:b?'mt':'fs',c?c.s:'drug',c&&fxv(c.i))};
const uid=u=>(fl?'v':'u')+RUN.b.team.indexOf(u);
/* ตีฝ่ายตรงข้าม: ในโหมดดวลด่านหน้ารับแทน ส่วนเกินทะลุถึงตัวผู้เล่น · by คือตัวละครที่ตี (เวทและความสามารถไม่มี) */
function hitFoe(n,pi,by){const b=RUN.b;if(n<=0||b.hp<=0)return;const z0=trait();if(z0==='onoff'&&b.fz===b.turn)return pop('foe','น้ำแข็งกันไว้');if(z0==='urea'&&b.ux!==b.turn){b.ux=b.turn;return pop('foe','แอมโมเนียกันไว้')}
  if(z0==='mania')n=Math.round(n*1.3);if(b.vu)n=Math.round(n*1.5);const a=pi?0:Math.min(b.blk,n);b.blk-=a;n-=a;if(!n)return pop('foe','กันได้');
  if(RUN.duel){n=flip(()=>{const l=by?b.team:b.team.filter(u=>!pas(u,'im')),t=l.find(u=>pas(u,'gd'))||l[0];return t?wound(t,n,by):n});if(!n)return}
  if(!RUN.duel&&(b.mn|0)>0&&trait()==='meta'||z0==='hyperk'||z0==='wax'&&b.combo<3)n=Math.ceil(n/2);const tr=trait();b.hp=Math.max(0,b.hp-n);enrage();took(n,tr);pop('foe','-'+n);anim('fs','hit');vx('hit',side('fs'),n,fk());if(n>9)quake()}
function hurt(n){if(n<=0)return;RUN.hp=Math.max(0,RUN.hp-n);pop('me','-'+n);anim('mt','hit');vx('claw',side('mt'),n,fk());if(n>7)quake()}
function shield(n){if(!RUN.duel&&trait()==='erode')return n;const b=RUN.b,a=Math.min(b.my,n);b.my-=a;return n-a}
/* ตัวละครรับดาเมจ คืนส่วนที่ทะลุไปถึงเรา */
function wound(u,n,by){const b=RUN.b;if(n<=0)return 0;const th=(RUN.duel&&!by)||u.sil?0:pas(u,'th')+(u.th||0),back=()=>{if(!th)return;if(by)flip(()=>{if(RUN.b.team.includes(by))wound(by,th)});else hitFoe(th)};
  if(u.by){u.by=0;pop(uid(u),'กันได้');back();return 0}
  n=Math.max(0,n-pas(u,'ar'));const over=Math.max(0,n-u.h);u.h=Math.max(0,u.h-n);pop(uid(u),n?'-'+n:'กันได้');anim(uid(u),'hit');if(n)vx(RUN.duel?'hit':'claw',uid(u),n,fk());back();if(!b.team.includes(u))return over;
  if(u.h<=0){b.team.splice(b.team.indexOf(u),1);b.disc.push({i:u.i,q:u.q,re:0});b.fall=u.i;sfx('fall');fire(u,'d')}else fire(u,'h');return over}
function strike(n,t){n=shield(n);const u=RUN.b.team.includes(t)?t:front();if(!u)return n?hurt(n):pop('me','กันได้');const o=wound(u,n);if(o)hurt(o)}
function sweep(n){for(const u of RUN.b.team.slice())if(!pas(u,'im'))wound(u,n);n=shield(n);if(n)hurt(n)}
const BAD=/^(dm|da|dc|dh|ex|px|rd|po|wk|st|vu|ak|si|mx)$/,front2=id=>{const e=$(id[0]==='v'?'team':'foes');return e&&(e.querySelector('.unit:has(em)')||e.querySelector('.unit'))};
/* ความสามารถของตัวละครเล่นฉากของการ์ดใบนั้น: มีผลกับศัตรูก็ไปเกิดที่ศัตรู มีผลกับฝ่ายเราเกิดที่ตัวเอง · ตอนลงสนาม (s) มีฉากของตัวเองแล้ว */
const show1=(u,t,l)=>{const c=CARDS[u.i],id=uid(u),me=$(id)?id:side('mt'),bad=l.some(([k])=>BAD.test(k));if(bad)vx('abi',me,RUN.duel&&l.some(([k])=>k[0]==='d'&&BAD.test(k))&&front2(id)||side('fs'),fxv(c.i),c.s);else if(t!=='s')vx('scene',me,fxv(c.i),1,0,c.s)};
const fire=(u,t)=>{if(!u.sil)for(const [k,l] of CARDS[u.i].a.x)if(k===t){show1(u,t,l);run(l,u.p)}};
const all=t=>RUN.b.team.slice().forEach(u=>{if(RUN.b.team.includes(u))fire(u,t)});
/* เป้าที่โรคจะตี: ตีสองตัว หรือข้ามไปตีตัวหลังสุด · ช่องว่างคือเรา */
const aims=()=>{const t=RUN.b.team,f=front(),x=trait();return RUN.b.int.t==='two'?[f,t.find(u=>u!==f)]:x==='arms'&&RUN.b.turn%2===0&&t.length>1?[t.filter(u=>u!==f).pop()]:[f]};
const swing=u=>{const b=RUN.b,n=atk(u),r=Math.min(b.mwk||0,n);if(r)b.mwk-=r;hitFoe(n-r,pas(u,'pi'),RUN.duel?u:null);const z=pas(u,'pz');if(z)RUN.b.po+=z};
let deep=0;
function run(l,m,o={}){const b=RUN.b,tm=b.team,up=(u,n)=>{u.h=Math.min(u.m,u.h+n);pop(uid(u),'+'+n)};if(deep>6)return;deep++;
  for(const [k,n0] of l){const n=val(k,n0,m);
    if(k==='dm')hitFoe(n);else if(k==='cl'){if(RUN.duel)b.mpo=b.mvu=b.mwk=b.mst=0;b.bu=0;RUN.hp=Math.min(MX(),RUN.hp+2);pop('me','ล้างพิษ +2')}else if(k==='bk'){b.my+=n;pop('me','เกราะ +'+n)}else if(k==='he'){RUN.hp=Math.min(MX(),RUN.hp+n);pop('me','+'+n)}
    else if(k==='ha')tm.forEach(u=>up(u,n));else if(k==='hf'){const u=tm.slice().sort((x,y)=>(y.m-y.h)-(x.m-x.h))[0];if(u)up(u,n)}
    else if(k==='dr'){if(act!==fl)b.ndr+=n;else draw(n)}else if(k==='at'){if(act!==fl)b.nat+=n;else b.atp+=n}
    else if(k==='po'){b.po+=n;pop('foe','พิษ +'+n)}else if(k==='wk')b.wk+=n;else if(k==='st'){if(b.im>=b.turn){pop('foe','ต้านทาน')}else{b.stun=1;b.im=b.turn+(RUN.pv?2:1);pop('foe','หยุด!')}}
    else if(k==='lo'){RUN.hp=Math.max(1,RUN.hp-n);pop('me','-'+n)}else if(k==='na'){b.nat-=n;pop('me','ATP หน้า −'+n)}else if(k==='nd'){b.ndr-=n;pop('me','จั่วหน้า −'+n)}
    else if(k==='vu')b.vu+=n;else if(k==='ak')b.blk=0;else if(k==='bf')tm.forEach(u=>u.k+=n);else if(k==='bh')tm.forEach(u=>{u.m+=n;up(u,n)});
    else if(k==='b1'){const u=tm.slice().sort((x,y)=>y.k-x.k)[0];if(u){u.k+=n;pop(uid(u),'แรง +'+n)}}
    else if(k==='nx')b.cat=1+n/10;else if(k==='hi')b.hi=Math.min(2,b.hi+n);else if(k==='di')b.di+=n;
    else if(k==='da')hitFoe(n*tm.length);else if(k==='dc')hitFoe(n*Math.max(1,b.combo));else if(k==='dh')hitFoe(n*b.hand.length);else if(k==='ex')hitFoe(b.hp*2<b.max?n:Math.round(n/2));
    else if(k==='si'){if(RUN.duel)b.et.forEach(u=>{u.sil=1;u.by=0});else b.sil=1;pop('foe','ปิดสกิล')}else if(k==='mx')b.po*=n;else if(k==='px')hitFoe(n*b.po);
    else if(k==='rl')tm.slice().forEach(swing);else if(k==='tt')all('t');else if(k==='th')tm.forEach(u=>u.th=(u.th||0)+n);
    else if(k==='rd'){const h=b.hand.length;b.disc.push(...b.hand);b.hand=[];if(b.draw.length<h){b.draw.push(...mix(b.disc).map(x=>x.re?x:mk(x.i)));b.disc=[]}draw(h);hitFoe(n)}
    else if(k==='rv'){const i=b.fall;if(i&&tm.length<3){for(const p of [b.disc,b.draw,b.hand]){const j=p.findIndex(x=>x.i===i);if(j>=0){p.splice(j,1);break}}const s=stat(CARDS[i],base(CARDS[i]));tm.push({i,q:CARDS[i].q[0][0],k:s.k,h:Math.ceil(s.h/2),m:s.h,p:base(CARDS[i]),by:0});b.fall=null}else{RUN.hp=Math.min(MX(),RUN.hp+5);pop('me','+5')}}}
  deep--}
/* ตัวละครลงสนาม: สนามเต็มให้แทนตัวที่เลือกไว้ */
function enter(x,m,r){const b=RUN.b,c=CARDS[x.i],s=stat(c,m),u={i:x.i,q:x.q,k:s.k,h:s.h,m:s.h,p:m,by:0};u.by=pas(u,'by');
  if(b.team.length>=3){const o=b.team[r]||b.team[0];b.disc.push({i:o.i,q:o.q,re:0});b.team[b.team.indexOf(o)]=u}else b.team.push(u);paint();anim(uid(u),'in');sfx('land');return u}
/* ความสัมพันธ์ของการ์ด RL[A][B]=[ชนิด,เหตุผล]: + เสริมกัน, - A ต้าน B ฝั่งตรงข้าม, ! A ทำให้ B ในทีมเดียวกันอ่อนลง (ยาตีกัน), x ทั้งสองแบบ
   ไม่มีความสัมพันธ์เฉพาะแต่อยู่สายเดียวกัน ได้บัฟเล็กตามสาย · ลงก่อนหรือหลังให้ผลเหมือนกัน */
const same=(a,b)=>a.t.find(t=>b.t.includes(t)),rel=(a,b,k)=>{const r=RL[rt(a)]&&RL[rt(a)][rt(b)];return r&&k.includes(r[0])?r:null};
const PB=[2,4],NB=[-2,-3],sg=n=>n>0?'+'+n:'−'+-n,bfT=([k,h])=>[k?`โจมตี ${sg(k)}`:'',h?`เลือด ${sg(h)}`:''].filter(Boolean).join(' ');
/* แผนผลของการ์ด c ต่อสนาม ใช้ทั้งตอนแสดงก่อนเล่นและตอนออกฤทธิ์จริง · q ชนิด, me=1 คือใบ c เองเป็นฝ่ายอ่อนลง */
function plan(c,tm,et){const l=[];let r;
  for(const u of tm){const d=CARDS[u.i];if(rt(d)===rt(c))continue;
    if(r=rel(c,d,'!x'))l.push({q:'!',u,d,b:NB,w:r[1]});else if(r=rel(d,c,'!x'))l.push({q:'!',me:1,d,b:NB,w:r[1]});
    else if(r=rel(c,d,'+'))l.push({q:'+',u,d,b:PB,w:r[1]});else if(r=same(c,d))l.push({q:'t',u,d,b:TH[r].b,t:r})}
  for(const u of et||[]){const d=CARDS[u.i];if(r=rel(c,d,'-x'))l.push({q:'-',u,d,b:NB,w:r[1]});if(r=rel(d,c,'-x'))l.push({q:'-',me:1,d,b:NB,w:r[1]})}
  return l}
const planB=(c,tm=RUN.b.team)=>plan(c,tm,RUN.duel?RUN.b.et:null);
const give=(u,[k,h])=>{u.k=Math.max(1,u.k+k);u.m=Math.max(1,u.m+h);u.h=Math.max(1,Math.min(u.m,u.h+h));pop(uid(u),[k?'แรง '+sg(k):'',h?'เลือด '+sg(h):''].filter(Boolean).join(' '));anim(uid(u),k<0?'hit':'kin')};
/* คืนรายการผล ให้ผู้เรียกแสดงข้อความ · เวทที่โดนต้านเหลือพลังครึ่งเดียว (ดู weak) */
function boost(c,me){const l=planB(c,RUN.b.team.filter(u=>u!==me));
  for(const x of l)if(!x.me)x.q==='-'?flip(()=>give(x.u,x.b)):give(x.u,x.b);
  if(me){const g=l.find(x=>x.q==='+')||l.find(x=>x.q==='t');if(g)give(me,g.b);if(l.some(x=>x.me))give(me,NB)}return l}
/* อีกฝ่ายเนิฟทีมเรา หรือโดนทีมเราต้าน: บอกสั้น ๆ ว่าเพราะอะไร */
const tell=(c,l)=>{const a=l.filter(x=>x.q==='-');if(a.length)toast(a[0].me?`${a[0].d.n} ของเราต้าน ${c.n}`:`${c.n} ต้าน ${nmL(a.filter(x=>!x.me))} ของเรา`)};
const weak=l=>l.some(x=>x.me)?.5:1;
/* เสริมทีม (ใช้ตอนสนามเต็ม): เพื่อนตัวที่เลือกได้พลังครึ่งหนึ่งของใบนี้ ถ้าโดนต้านหรือตีกันเหลือครึ่งของครึ่ง แล้วใบนี้กลับเข้ากอง
   ความสามารถเมื่อลงสนามกับบัฟคู่ยังทำงาน (ผู้เรียกสั่ง boost กับ onE ต่อ) ส่วนความสามารถแบบอื่นต้องยืนในสนามจึงไม่ทำงาน */
const aid=(c,m,l=planB(c))=>{const s=stat(c,m*weak(l));return [Math.max(1,Math.round(s.k/2)),Math.max(1,Math.round(s.h/2))]},isE=([t])=>t==='s',onE=(c,m)=>c.a.x.filter(isE).forEach(([,l])=>run(l,m));
function lend(x,m,r){const b=RUN.b,c=CARDS[x.i],u=b.team[r]||b.team[0],g=aid(c,m);b.disc.push({i:x.i,q:x.q,re:0});give(u,g);paint();vx('scene',uid(u),fxv(c.i),1,0,c.s);return [u,g]}
/* กรอบสี: เขียวเสริมหรือเนิฟศัตรูได้ แดงตีกันหรือโดนต้าน */
const mark=c=>{const l=planB(c);return l.some(x=>x.q==='!'||x.me)?'bad ':l.length?'kin ':''},mark1=(c,u,foe)=>{const l=foe?plan(c,[],[u]):plan(c,[u]);return !l.length?'':foe?(l.some(x=>!x.me)?'ner':'bad'):l[0].q==='!'?'bad':'kin'};
const nmL=l=>[...new Set(l.map(x=>x.d.n))].join(', ');
/* ข้อความหลังออกฤทธิ์: บอกสิ่งที่เกิดและเหตุผล เอาเรื่องเฉพาะก่อน เรื่องสายทีหลัง */
function boostT(l,c){const o=[],f=(q,me)=>l.filter(x=>x.q===q&&!!x.me===!!me),ad=(a,t)=>{if(a.length)o.push([t(a),a[0].w])};
  ad(f('-'),a=>`ต้าน ${nmL(a)} ${bfT(NB)}`);ad(f('-',1),a=>`โดน ${nmL(a)} ต้าน ใบนี้อ่อนลง`);ad(f('!'),a=>`ตีกัน ทำให้ ${nmL(a)} ${bfT(NB)}`);ad(f('!',1),a=>`ตีกันกับ ${nmL(a)} ใบนี้อ่อนลง`);ad(f('+'),a=>`เสริม ${nmL(a)} ${bfT(PB)}`);
  const t=f('t');if(!o.length&&t.length)o.push([`สาย${TH[t[0].t].n} เสริม ${nmL(t)} ${bfT(t[0].b)}`]);return o.slice(0,2)}
/* โรค: ยาดูจากข้อบ่งใช้และข้อห้ามจริง ส่วน A&P กับเวทดูจากสายความรู้ */
const fits=(c,f)=>!!f.y&&(c.s==='drug'?f.y.includes(rt(c)):!!f.o&&f.o.includes(rt(c))||c.t.some(t=>f.t.includes(t))),harms=(c,f)=>!!f.x&&f.x.includes(rt(c)),dbl=c=>c.a.x.some(([t,l])=>t==='p'&&l.some(e=>e[0]==='fi'))?2:1;
function treat(c,m){const b=RUN.b,f=RUN.foes[RUN.st];if(RUN.duel||!f.y)return null;(b.kn=b.kn||[]).push(c.i);const lo=n=>{b.atk=Math.max(2,b.atk+n);if(b.int&&hitting(b.int.t))b.int.n=Math.max(1,b.int.n+n)};
  if(fits(c,f)){const D=c.s==='drug',n=Math.round((D?5:3)*m*dbl(c));hitFoe(n);if(D){lo(-1);sfx('fit')}return [D?`ตรงโรค โจมตีเพิ่ม ${n} และ${f.n}แรงลดลง 1`:`ความรู้ตรงโรค โจมตีเพิ่ม ${n}`]}
  if(harms(c,f)){lo(1);sfx('bad');return [`ไม่เหมาะกับโรคนี้ ${f.n}แรงขึ้น 1`,(f.w||{})[rt(c)]]}return null}
/* sp 1 คือเสริมทีม ใช้ได้เฉพาะตัวละครตอนสนามเต็ม */
async function play(sp){
  if(lock||sel<0)return;const b=RUN.b,x=b.hand[sel],c=CARDS[x.i],w=cost(c);if(w>b.atp)return;lock=true;sp=sp===1&&CHAR(c.s)&&b.team.length>2;
  const f=RUN.foes[RUN.st],R=RUN,r=rep,hi=b.hi,tr=trait();const old=tr==='moh'&&usedC(c);let m=power(x);sfx('card');b.hand.splice(sel,1);sel=-1;b.atp-=w;b.di=0;b.hi=0;
  /* จ่าย ATP และเก็บใบนี้เป็น "ยังไม่ตอบ" ไว้ก่อน ปิดหน้าไปกลางคันก็เล่นต่อได้ */
  b.draw.splice(Math.min(2,b.draw.length),0,x);saveRun();
  metB();b.pl=(b.pl|0)+1;const bad=tr==='fail'?5:!RUN.duel&&f.s?3:0;
  const good=await question(c,x.q,{fog:tr==='fog'||tr==='smoke'&&b.ok!==b.turn,re:x.re,hi,sec:tr==='rush'?RSEC:tr==='surge'?SSEC:0,aura:tr==='aura',voice:tr==='voice'}),lied=!good&&tr==='voice'&&ansV;
  if(RUN!==R||!$('hand'))return;
  const qk=good&&ansQ;if(qk)m*=QK;(RUN.sn=RUN.sn||[]).push(x.q);
  if(good)note(c.a.n,abS(c,m),'s-'+c.s);else note('การ์ดไม่ออกฤทธิ์',[bad?'เสียเลือด '+bad:tr==='syrup'?f.n+'ฟื้นเลือด 3':tr==='hista'?'ทีมเสียเลือดตัวละ 2':lied?'เชื่อเสียงหลอน เสียเลือด 4':'','ใบนี้จะกลับมาให้แก้มือ'].filter(Boolean).join(', '),'n');b.draw.splice(b.draw.indexOf(x),1);RUN.all++;const ev={i:x.i,q:x.q,a:ansA,m:+m.toFixed(4),r:sp?r+3:r};
  if(good){b.ok=b.turn;RUN.right++;b.combo++;b.cat=1;RUN.mc=Math.max(RUN.mc|0,b.combo);gain(qk?2:1);const was=b.team.slice(),bk=!RUN.duel&&crack(fits(c,f)&&c.s==='drug'?2:1),ky=!b.kd&&isKey(c);
    if(!RUN.duel&&(b.mn|0)>0){const k=Math.min(b.mn,fits(c,f)&&c.s==='drug'?2:1);b.mn-=k;pop('foe','ลูกน้อง −'+k)}if(ky){b.kd=1;calm();if(abil()==='frail')both(u=>{u.tw=0})}
    if(b.combo>2)vx('fire',b.combo);if(bk||qk||b.combo>2)ban(bk?'ขัดท่าสำเร็จ':qk?'ตอบไว':`ถูก ${b.combo} ข้อติด`,bk?'ศัตรูเสียหลักและเปราะ':qk?'แรงขึ้น 30%':`แรงขึ้น ${Math.min(b.combo-1,5)*10}%`,bk?'bk':qk?'qk':'');
    if(sp){const [u,g]=lend(x,m,r),e=c.a.x.filter(isE);NT.x=`เสริม ${CARDS[u.i].n} ${bfT(g)}`;await wait(300);if(RUN!==R||!$('hand'))return;const l=boost(c);NT.l=[e.length?[abS(c,m,e)]:null,treat(c,m),...boostT(l,c)].filter(Boolean);onE(c,m)}
    else if(CHAR(c.s)){const u=enter(x,m,r);if(c.s==='drug'&&trait()==='slow'){u.tw=b.turn;paint()}await wait(300);if(RUN!==R||!$('hand'))return;const l=boost(c,u);NT.l=[treat(c,m),...boostT(l,c)].filter(Boolean);fire(u,'s')}
    else{b.disc.push({i:x.i,q:x.q,re:0});cast(c);await wait(520);if(RUN!==R||!$('hand'))return;const l=boost(c);NT.l=[treat(c,m),...boostT(l,c)].filter(Boolean);run(c.a.x[0][1],m*weak(l))}
    if(ky){NT.l=[[`${kName()}คุมโรคไว้ได้แล้ว`,KYD.test(abil())?'':'ร่างโกรธจะใช้ความสามารถไม่ได้'],...(NT.l||[])];sfx('fit')}if(old){b.atk+=2;if(b.int&&hitting(b.int.t))b.int.n+=2;pop('foe','แรง +2');NT.l=[...(NT.l||[]),['ใช้ใบเดิมซ้ำ ศัตรูแรงขึ้น 2','ใช้ยาแก้ปวดบ่อยเกินไปทำให้ปวดหัวเรื้อรัง']]}if(b.bu&&c.s==='drug'&&fits(c,f)){b.bu=0;pop('me','หายแสบ')}was.forEach(u=>{if(b.team.includes(u))fire(u,'r')});
  }else{b.combo=0;b.cat=1;x.re=1;b.draw.splice(Math.min(2,b.draw.length),0,x);if(!RUN.miss.includes(x.q))RUN.miss.push(x.q);
    if(bad)hurt(bad);if(tr==='syrup'){b.hp=Math.min(b.max,b.hp+3);pop('foe','+3')}if(tr==='hista')b.team.length?both(u=>wound(u,2)):hurt(2);if(lied)hurt(4);all('w')}
  if(tr==='status'&&trait()==='status'&&b.hp>0){pop('foe','กระตุก!');strike(2)}
  if(tr==='waste'&&trait()==='waste'&&b.pl>2&&b.hp>0){pop('me','ของเสียคั่ง');b.team.length?both(u=>wound(u,1)):hurt(1)}
  if(tr==='static'&&trait()==='static'&&b.pl===1&&b.hand.length&&b.hp>0){const h=b.hand.length;b.disc.push(...b.hand);b.hand=[];if(b.draw.length<h){b.draw.push(...mix(b.disc).map(y=>y.re?y:mk(y.i)));b.disc=[]}draw(h);pop('me','การ์ดถูกสลับ')}
  if(RUN.pv==='o')pub(ev);paint();saveRun();
  if(b.hp<=0)return win();if(RUN.hp<=0)return lose(0);
  await wait(350);if(RUN===R&&$('mt')){lock=false;autoE()}
}
/* ท่าไม้ตาย: ทบทวน 3 ข้อจากรอบนี้แบบเร็ว ถูกกี่ข้อทีมตีเท่านั้นครั้ง ถูกครบครั้งสุดท้ายแรงสองเท่า */
async function ult(){const b=RUN.b,R=RUN,H=RUN.pv?CARDS[RUN.hr]:hero(),gone=()=>RUN!==R||!$('hand');if(lock||act||(b.ug|0)<UG)return;lock=true;sel=peek=-1;b.ug=0;saveRun();paint();sfx('ult');buzz(40);
  await cut('me','ท่าไม้ตาย',H.n,full(H),1500);if(gone())return;let n=0;const l=again_(3);
  for(let k=0;k<l.length;k++){const q=l[k],ok=await question(CARDS[BYQ[q]],q,{sec:RSEC,rush:[k,l.length,n]});if(gone())return;RUN.all++;if(ok){n++;RUN.right++}else if(!RUN.miss.includes(q))RUN.miss.push(q)}
  if(!RUN.duel&&(b.mn|0)>0)b.mn=Math.max(0,b.mn-n);if(n&&!RUN.duel&&crack(n))ban('ขัดท่าสำเร็จ','ศัตรูเสียหลักและเปราะ','bk');
  const d=await storm(n,0,gone);if(d===null)return;note('ท่าไม้ตาย',n?`ตอบถูก ${n} จาก ${l.length} ข้อ ทีมตีรวม ${d}`:'พลาดทุกข้อ ทีมไม่ได้ตี',n?'s-drug':'n');
  if(RUN.pv==='o')pub({u:1,n});paint();saveRun();if(b.hp<=0)return win();if(RUN.hp<=0)return lose(0);
  await wait(300);if(!gone()){lock=false;paint()}}
/* ทีมรุมตี n ครั้ง คืนพลังรวม หรือ null ถ้าออกจากหน้านี้ไปแล้ว */
async function storm(n,bot,gone){const b=RUN.b,P=f=>bot?flip(f):f(),d=P(()=>(RUN.duel?2:3)+Math.round(b.team.reduce((a,u)=>a+atk(u),0)/(RUN.duel?4:3)));let s=0;
  for(let i=0;i<n;i++){if(P(()=>b.hp<=0))break;const w=i>1?d*2:d;s+=w;P(()=>{vx('storm',b.team.map(uid),side('fs'),i,i>1,b.team.map(u=>fxv(u.i)));b.team.forEach(u=>{const e=$(uid(u));if(e){e.classList.remove('go');void e.offsetWidth;e.classList.add('go');setTimeout(()=>e.classList.remove('go'),520)}});hitFoe(w)});sfx('beam');if(i>1)quake();paint();await wait(i>1?520:340);if(gone())return null}return s}
/* อีกฝ่ายใช้ท่าไม้ตาย */
async function ultB(n,face,gone){sfx('ult');await cut('foe',`${RUN.pv?RUN.en:'บอต'}ใช้ท่าไม้ตาย`,`ตอบถูก ${n} จาก 3 ข้อ`,face,2100);if(gone())return null;return storm(n,1,gone)}
function cast(c){const d=document.createElement('div');d.className='cast s-'+c.s;d.innerHTML=svg(pic(c));const f=app.querySelector('.field');if(!f)return;
  /* เวทที่มีผลกับศัตรูพุ่งใส่ศัตรู ที่เหลือพุ่งเข้าฝ่ายที่ใช้ */
  const bad=c.a.x[0][1].some(([k])=>BAD.test(k)),t=(act===1)===bad?'mt':'fs',q=$(t),a=f.getBoundingClientRect(),b=(q&&q.offsetWidth?q:$(t==='fs'?'foe':'me')).getBoundingClientRect();
  d.style.setProperty('--tx',Math.round(b.left+b.width/2-a.left-a.width/2)+'px');d.style.setProperty('--ty',Math.round(b.top+b.height/2-a.top-a.height*.45)+'px');f.append(d);vx('magic',t,c.s,fxv(c.i));sfx('whs');setTimeout(()=>d.remove(),650)}
/* ช่วงตี: ทีมของฝ่ายที่จบเทิร์นตีทีละตัว แล้วพิษบนฝ่ายตรงข้ามทำงาน คืน false ถ้าออกจากหน้านี้ไปแล้ว */
async function assault(bot,gone){const b=RUN.b,P=f=>bot?flip(f):f(),over=()=>b.hp<=0||RUN.hp<=0;
  if(P(()=>{const s=b.mst;b.mst=0;return s})){P(()=>pop('me','ขยับไม่ได้'));await wait(400);if(gone())return false}
  else for(const u of P(()=>b.team.slice())){if(over())break;if(!P(()=>b.team.includes(u)))continue;if(!RUN.duel&&u.tw===b.turn){pop(uid(u),'ไม่ได้ตี');await wait(260);if(gone())return false;continue}P(()=>anim(uid(u),'go'));await wait(170);if(gone())return false;
    P(()=>{swing(u);if(!RUN.duel&&b.hp>0&&b.team.includes(u)){const t=trait();if(t==='needle')wound(u,1);else if(t==='splash'&&b.sp!==b.turn){b.sp=b.turn;wound(u,3)}}if(!b.team.includes(u))return;fire(u,'t');u.k+=pas(u,'gr');const h=pas(u,'rg');if(h)u.h=Math.min(u.m,u.h+h)});paint();await wait(230);if(gone())return false}
  if(!over()&&P(()=>{b.mwk=0;const n=b.po;if(n){const tr=trait();b.hp=Math.max(0,b.hp-n);enrage();took(n,tr==='gnaw'?'':tr);pop('foe','พิษ -'+n);b.po--}if(b.vu)b.vu--;return n})){paint();await wait(300);if(gone())return false}
  paint();return true}
/* k 1 คือจบเอง: คงผลของใบล่าสุดไว้ให้อ่านต่อจนทีมเราตีเสร็จ */
async function endTurn(k){if(lock)return;if(k!==1)NT=null;lock=true;act=2;sel=peek=-1;const b=RUN.b,R=RUN,gone=()=>RUN!==R||!$('hand');b.disc.push(...b.hand);b.hand=[];paint();await wait(200);if(gone())return;
  if(!await assault(0,gone))return;NT=null;const i=b.int; // อ่านหลังทีมเราตี เพราะระหว่างนั้นท่าของศัตรูเปลี่ยนได้
  if(RUN.pv==='o'){RUN.wt=1;pub(null,1)}
  if(b.hp<=0)return win();if(RUN.hp<=0)return lose(1);
  if(RUN.pv==='l'){swapR();turn();RUN.hold=1;saveRun();return pass()}
  if(RUN.pv){act=1;saveRun();paint();vx('ready','fs',1);return tick()}
  if(RUN.duel){if(!await botTurn(gone))return}
  else{b.blk=0;
    if(b.stun){b.stun=0;pop('foe','ขยับไม่ได้')}
    else if(hitting(i.t)){const n=hitN(),hit1=u=>u||!b.team.length?strike(n,u):hurt(shield(n)),vit=()=>RUN.hp+b.team.reduce((a,u)=>a+u.h,0),v0=vit();b.wk=0;anim('fs','go');await wait(240);if(gone())return;if(!n)pop('foe','หมดแรง');else if(i.t==='area')sweep(n);else{aims().forEach(hit1);for(let h=1;h<(i.x|0)&&RUN.hp>0&&b.hp>0;h++){paint();await wait(i.x>2?260:380);if(gone())return;anim('fs','go');await wait(240);if(gone())return;aims().forEach(hit1)}}if(BURN.test(trait())&&vit()<v0&&(b.bu|0)<3){b.bu=(b.bu|0)+1;pop('me','แสบ +1')}const dr=trait()==='drain'?Math.ceil(Math.max(0,v0-vit())/2):0;if(dr&&b.hp>0){b.hp=Math.min(b.max,b.hp+dr);pop('foe','+'+dr)}}else if(i.t==='def'){b.blk+=i.n;pop('foe','+'+i.n)}else if(i.t==='broke')pop('foe','เสียหลัก');else if(i.t==='rest')pop('foe',abil()==='polar'?'พักอยู่':'ขยับไม่ออก');else{pop('foe','ชาร์จ!');sfx('chg')}}
  if(b.hp<=0){paint();return win()}
  if(RUN.hp>0){turn();if(RUN.duel)vx('ready','mt')}else saveRun();
  paint();if($('end'))$('end').disabled=true;await wait(RUN.duel?300:600);if(gone())return;if(b.hp<=0&&!RUN.duel)return win();if(RUN.hp<=0)return lose(1);lock=false;paint()}

/* ---------- บอต ---------- */
/* ให้คะแนนการ์ดจากมุมของบอต (เรียกใน flip) */
function worth(x,sp){const b=RUN.b,c=CARDS[x.i],m=power(x),t=b.team.length,need=DHP-RUN.hp;let v=0;if(sp==null&&t>2&&CHAR(c.s))return Math.max(worth(x,0),worth(x,1));
  const W={dm:1,bk:Math.min(1,.4+b.et.length*.2),he:need>4?1:.1,ha:t*.5,hf:b.team.some(u=>u.m-u.h>2)?.7:.1,dr:2.5,at:2.5,po:1.7,wk:b.et.length?.9:.1,st:b.et.length*3,vu:3,ak:b.blk?2:0,bf:t*1.6,bh:t*1.4,b1:t?1.6:0,nx:b.atp>1?.5:.1,hi:1,di:b.atp>1?1.5:.3,da:t,dc:Math.max(1,b.combo),dh:b.hand.length-1,ex:b.hp*2<DHP?1:.5,si:b.et.length*2.2,rv:b.fall&&t<3?7:2,mx:b.po,px:b.po,rl:b.team.reduce((a,u)=>a+atk(u),0),tt:t*1.5,rd:1,th:t*1.5,cl:1.5+b.mpo*2+b.mvu*3+b.mwk,lo:RUN.hp<10?-3:-1,na:-3,nd:-1.5,fi:1};
  for(const [g,l] of sp?c.a.x.filter(isE):c.a.x)for(const [k,n] of l)v+=(W[k]||1.5)*val(k,n,m)*({s:1,c:1,p:1,t:2,r:1.5,w:.6,h:1.3,d:.5}[g]);
  if(sp){const [k,h]=aid(c,m);v+=k*1.8+h*.8}
  else if(CHAR(c.s)){const s=stat(c,m);v+=s.k*1.8+s.h*.8;if(t<3)v+=10-t*3;else v-=Math.min(...b.team.map(u=>u.k*1.8+u.h*.8))+4}
  for(const l of planB(c))v+=(l.b[0]*1.8+l.b[1]*.6)*(l.q==='-'&&!l.me?-1:1);
  return v/(cost(c)+.6)}
const pickB=sm=>{const b=RUN.b,l=b.hand.filter(x=>cost(CARDS[x.i])<=b.atp).map(x=>[worth(x),x]).filter(y=>y[0]>0).sort((p,q)=>q[0]-p[0]);return l.length?(Math.random()<sm?l[0]:l[rnd(l.length)])[1]:null};
/* แถบโชว์ใบที่บอตเล่น พร้อมโจทย์และคำตอบของมัน แตะเพื่อข้าม */
function showB(h,ms){return new Promise(r=>{const f=app.querySelector('.bat');if(!f)return r();let e=$('bt');if(!e){e=document.createElement('button');e.id='bt';f.append(e)}e.innerHTML=h;let d=0;const go=()=>{if(!d){d=1;r()}};e.onclick=go;setTimeout(go,ms)})}
/* อีกฝ่ายเสริมทีม ใช้ทั้งบอตและภาพตาของเพื่อน */
async function lendB(x,c,m,r){const R=RUN,[u]=flip(()=>lend(x,m,r));toast(`${c.n} เสริม ${CARDS[u.i].n}`);await wait(300);if(RUN===R&&$('hand'))flip(()=>{tell(c,boost(c));onE(c,m)})}
async function botTurn(gone){const b=RUN.b,L=BOTS[RUN.duel];act=1;flip(deal);paint();vx('ready','fs',1);await wait(500);if(gone())return false;
  if((b.e.ug|0)>=UG){b.e.ug=0;let n=0;for(let i=0;i<3;i++)if(Math.random()<L.acc)n++;RUN.ba+=3;RUN.br+=n;if(await ultB(n,FACE('20 0 200 200'),gone)===null)return false;paint();if(b.hp<=0||RUN.hp<=0)return true}
  for(let n=0;n<8;n++){const x=n&&Math.random()<L.lz?null:flip(()=>pickB(L.sm));if(!x)break;const c=CARDS[x.i],q=qOf(x.q);
    const [m,p,h,sp]=flip(()=>{const sp=CHAR(c.s)&&b.team.length>2&&worth(x,1)>worth(x,0),m=power(x),p=Math.min(.97,L.acc-(q[1]?.08:0)+(x.re?.2:0)+b.hi*.12),h=card(c,{en:1,lv:q[1],re:x.re,m,c:cost(c)});b.hand.splice(b.hand.indexOf(x),1);b.atp-=cost(c);b.di=0;b.hi=0;b.cat=1;return [m,p,h,sp]});
    const good=Math.random()<p,a=q[3][good?0:1+rnd(q[3].length-1)];RUN.ba++;if(good)RUN.br++;paint();
    await showB(`${h}<span class="bq"><em>${esc(L.n)}ใช้${KIND(c)}</em><strong>${esc(q[2])}</strong><span class="an ${good?'y':'n'}"><b>${good?'ตอบถูก':'ตอบผิด'}</b> ${esc(a)}</span>${good?'':`<span class="an y"><b>เฉลย</b> ${esc(q[3][0])}</span>`}<small>แตะเพื่อไปต่อ</small></span>`,good?3800:5200);
    if(gone())return false;const e=$('bt');if(e)e.remove();
    if(good){const was=flip(()=>{b.combo++;gain(1);return b.team.slice()});
      if(sp){await lendB(x,c,m,flip(()=>b.team.reduce((a,v,j)=>v.h+v.k*2>b.team[a].h+b.team[a].k*2?j:a,0)));if(gone())return false}
      else if(CHAR(c.s)){const u=flip(()=>enter(x,m,b.team.reduce((a,v,j)=>v.h+v.k*2<b.team[a].h+b.team[a].k*2?j:a,0)));await wait(300);if(gone())return false;flip(()=>{tell(c,boost(c,u));fire(u,'s')})}
      else{flip(()=>b.disc.push({i:x.i,q:x.q,re:0}));cast(c);await wait(520);if(gone())return false;flip(()=>{const l=boost(c);tell(c,l);run(c.a.x[0][1],m*weak(l))})}
      flip(()=>was.forEach(u=>{if(b.team.includes(u))fire(u,'r')}))}
    else flip(()=>{b.combo=0;x.re=1;b.draw.splice(Math.min(2,b.draw.length),0,x);all('w')});
    paint();await wait(450);if(gone())return false;if(b.hp<=0||RUN.hp<=0)return true}
  act=2;flip(()=>{b.disc.push(...b.hand);b.hand=[]});paint();return assault(1,gone)}

/* ---------- สู้กับเพื่อน ---------- */
/* RUN.pv 'l' เครื่องเดียวกัน (คนที่ถึงตาอยู่ฝั่งล่างเสมอ) 'o' คนละเครื่อง
   nm,hr ชื่อกับตัวนำทีมของฝั่งล่าง en,eh ของฝั่งบน · gu ฝั่งล่างเป็นแขก (ไม่บันทึกความคืบหน้าลงเครื่องนี้) */
const nick=(s,d)=>(typeof s==='string'?s.trim().slice(0,14):'')||d;
function swapR(){swap();fl^=1;for(const [x,y] of [['nm','en'],['hr','eh'],['gu','eg'],['right','br'],['all','ba'],['miss','bm'],['sn','bs'],['deck','bd']])[RUN[x],RUN[y]]=[RUN[y],RUN[x]];RUN.foes[0].n=RUN.en}
function versus(o){RUN={v:2,n:1,st:0,hp:DHP,duel:1,foes:[{n:o.en,tr:'',d:''}],sn:[],bs:[],used:[],right:0,all:0,miss:[],br:0,ba:0,bm:[],got:[],b:null,pick:null,gu:0,eg:0,...o};S.runs++;save();newFight(1)}
function names(){
  show(`<div class="page" data-p="names"><div class="in mid"><h1>สู้กับเพื่อน</h1><p>ผลัดกันเล่นบนเครื่องนี้ จบเทิร์นแล้วส่งเครื่องให้เพื่อน</p>
  <form class="frm" id="nf"><div class="pfr">${pfb(hero(),'p1','เลือกโปรไฟล์ของคุณ')}<label>คุณ<input id="n1" maxlength="14" autocomplete="off" value="${esc(S.n1||'')}" placeholder="ผู้เล่น 1"></label></div><div class="pfr">${pfb(h2(),'p2','เลือกโปรไฟล์ของเพื่อน')}<label>เพื่อน<input id="n2" maxlength="14" autocomplete="off" value="${esc(S.n2||'')}" placeholder="ผู้เล่น 2"></label></div>
  <p>แตะรูปเพื่อเลือกโปรไฟล์</p>
  <p>ความคืบหน้าและการ์ดที่สะสมบันทึกเฉพาะข้อที่คุณตอบ</p><div class="act" style="justify-content:center"><button class="btn hot">เริ่มดวล</button><button class="btn" type="button" id="bk">กลับ</button></div></form></div></div>`);
  const kp=()=>{S.n1=nick($('n1').value,'');S.n2=nick($('n2').value,'')},pk=(id,c,k)=>on(id,()=>profile(c(),x=>{kp();S[k]=x.i;save();names()}));pk('p1',hero,'hero');pk('p2',h2,'h2');
  on('bk',home);$('nf').onsubmit=e=>{e.preventDefault();kp();const h=hero();
    versus({pv:'l',deck:every(),bd:every(),nm:S.n1||'ผู้เล่น 1',en:S.n2||'ผู้เล่น 2',hr:h.i,eh:h2().i,eg:1});
    if(rnd(2))swapR();RUN.b.e.nat=1;turn();RUN.hold=1;saveRun();pass()}}
/* หน้าส่งเครื่อง: กันไม่ให้เห็นมือของอีกฝ่าย */
function pass(){const b=RUN.b;act=0;show(`<div class="page" data-p="pass"><div class="in mid"><span class="fh">${full(CARDS[RUN.hr])}</span><h1>ตาของ ${esc(RUN.nm)}</h1><p>${b.turn===1?'ได้เริ่มก่อน ส่วนอีกฝ่ายได้ ATP เพิ่ม 1 ในเทิร์นแรก':`ส่งเครื่องให้ ${esc(RUN.nm)}`}<br>${esc(RUN.nm)} เหลือเลือด ${RUN.hp}<br>${esc(RUN.en)} เหลือเลือด ${b.hp}</p><div class="act" style="justify-content:center"><button class="btn hot" id="go">เริ่มเทิร์น</button><button class="btn" id="hm">พักไว้</button></div></div></div>`);
  on('go',()=>{RUN.hold=0;saveRun();battle()});on('hm',home);$('go').focus({preventScroll:true})}

/* คนละเครื่อง: ใช้ room ของ claude.ai ทุกอย่างอยู่ใน presence ของแต่ละคน
   n ชื่อ h ตัวนำทีม lob อยู่ห้องรอ inv{to,id,dk} คำท้า g{id,sd,s,st,ev,t} สถานะล่าสุดที่ฝั่งนี้เป็นคนเล่น (s ลำดับ, t=1 ส่งตาแล้ว)
   ข้อมูลจากเครื่องอื่นเชื่อไม่ได้ ต้องผ่าน dec() ก่อนใช้เสมอ */
let room=null,net=0,inv=null,Q=[],pumping=false,away=false,awT=0,ansA=0;
/* ห้องแบบลิงก์ (นอก claude.ai): หน้าตาเหมือน room ของ claude.ai แต่ส่งผ่านตัวกลาง MQTT สาธารณะสองเจ้าพร้อมกัน (เจ้าหนึ่งล่มก็ยังเล่นได้)
   ทุกข้อความเข้ารหัส AES-GCM ด้วยกุญแจจากรหัสในลิงก์ ตัวกลางเห็นแค่ข้อมูลที่อ่านไม่ออก · ส่งสถานะเต็มซ้ำทุก 4 วินาที ข้อความหายจึงไม่เป็นไร */
const LINK=!(window.claude&&claude.use),CDN='https://cdn.jsdelivr.net/npm/',SS={get(k){try{return sessionStorage.getItem(k)}catch(e){return null}},set(k,v){try{sessionStorage.setItem(k,v)}catch(e){}}};
const okC=c=>/^[a-z2-9]{16}$/.test(c||'')?c:'',code=n=>{const a=crypto.getRandomValues(new Uint32Array(n));return [...a].map(x=>'abcdefghjkmnpqrstuvwxyz23456789'[x%31]).join('')};
let JOIN='',rm=null,nerr='';try{JOIN=okC(new URLSearchParams(location.search).get('room'))}catch(e){}
const LIB={};const lib=(u,h)=>LIB[u]||(LIB[u]=new Promise((r,j)=>{const s=document.createElement('script');s.src=CDN+u;s.integrity='sha256-'+h;s.crossOrigin='anonymous';s.onload=r;s.onerror=()=>{delete LIB[u];s.remove();j(Error(u))};document.head.append(s)}));
const HUBS=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'];
/* MQTT 3.1.1 เท่าที่ใช้: ต่อ ติดตามหัวข้อเดียว ส่งแบบ QoS 0 */
function hub(url,topic,got,chg){
  let ws=null,ok=false,dead=false,back=1000,rx=0,buf=new Uint8Array(0);const te=new TextEncoder(),str=t=>{const b=te.encode(t);return [b.length>>8,b.length&255,...b]};
  const tx=(h,b)=>{if(!ws||ws.readyState!==1)return;const l=[];let n=b.length;do{l.push((n&127)|(n>127?128:0));n>>=7}while(n);const u=new Uint8Array(1+l.length+b.length);u[0]=h;u.set(l,1);u.set(b,1+l.length);ws.send(u)};
  const take1=()=>{let n=0,k=1,sh=0;for(;;k++){if(k>=buf.length)return false;n|=(buf[k]&127)<<sh;sh+=7;if(!(buf[k]&128))break;if(sh>21){ws.close();return false}}k++;if(n>32768){ws.close();return false}if(buf.length<k+n)return false;
    const t=buf[0]>>4,b=buf.slice(k,k+n);buf=buf.slice(k+n);
    if(t===2){if(b[1])ws.close();else tx(0x82,[0,1,...str(topic),0])}else if(t===9){ok=true;back=1000;chg()}else if(t===3)got(b.slice(2+(b[0]<<8|b[1])));return true};
  const open=()=>{if(dead)return;buf=new Uint8Array(0);let w;try{w=ws=new WebSocket(url,'mqtt')}catch(e){return}w.binaryType='arraybuffer';rx=Date.now();
    w.onopen=()=>tx(0x10,[...str('MQTT'),4,2,0,40,...str('bc'+code(18))]);
    w.onmessage=e=>{if(w!==ws)return;rx=Date.now();const d=new Uint8Array(e.data),u=new Uint8Array(buf.length+d.length);u.set(buf);u.set(d,buf.length);buf=u;while(buf.length>1&&take1());};
    w.onclose=()=>{if(w!==ws)return;ws=null;ok=false;chg();if(!dead)setTimeout(open,back);back=Math.min(back*2,8000)}};
  const iv=setInterval(()=>{if(!ws)return;if(Date.now()-rx>45000){const w=ws;w.onclose();w.close()}else if(ok)tx(0xc0,[])},15000);open();
  return {get ok(){return ok},pub:u=>{if(ok)tx(0x30,[...str(topic),...u])},close(){dead=true;clearInterval(iv);if(ws)ws.close()}}}
function relay(cd,host){
  let me=SS.get('card-me');if(!/^\w{12}$/.test(me||''))SS.set('card-me',me=code(12));
  const cs=new Map(),t0=Date.now();let pr={},cb=null,dead=false,hs=[],key=null,st=0,q=0;
  const emit=()=>{if(cb&&!dead)cb()},up=()=>hs.some(h=>h.ok);
  const status=()=>{if(dead)return;const n=up()?1:0;nerr=n?(!host&&!cs.size&&Date.now()-t0>7000?'none':''):Date.now()-t0>9000?'net':'';net=n;emit()};
  const flush=async()=>{q=0;if(dead||!key||!up())return;st=Math.max(st+1,Date.now());const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(JSON.stringify({f:me,h:host?1:0,t:st,p:pr})))),u=new Uint8Array(12+c.length);u.set(iv);u.set(c,12);hs.forEach(h=>h.pub(u))};
  const send=()=>{if(!q)q=setTimeout(flush,30)};
  const got=async u=>{let m;try{m=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(0,12)},key,u.slice(12))))}catch(e){return}
    if(dead||!m||typeof m.f!=='string'||!/^\w{12}$/.test(m.f)||m.f===me||!Number.isFinite(m.t)||!!m.h===!!host||!m.p||typeof m.p!=='object'||Array.isArray(m.p))return;
    const o=cs.get(m.f);if(o&&m.t<=o.t)return;if(!o&&cs.size>=6)return;const j=JSON.stringify(m.p),same=o&&o.j===j;cs.set(m.f,{t:m.t,at:Date.now(),j,p:same?o.p:m.p});if(!o){send();status()}else if(!same)emit()};
  const beat=()=>{if(dead)return;for(const [k,o] of [...cs])if(Date.now()-o.at>14000)cs.delete(k);send();status()},iv=setInterval(beat,4000);
  document.addEventListener('visibilitychange',beat);
  (async()=>{try{const h=async s=>new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s+cd)));key=await crypto.subtle.importKey('raw',await h('bio-card key '),'AES-GCM',false,['encrypt','decrypt']);const tp='bio-cards/duel/'+[...(await h('bio-card topic ')).slice(0,16)].map(x=>x.toString(16).padStart(2,'0')).join('');if(!dead)hs=HUBS.map(u=>hub(u,tp,got,()=>{send();status()}))}catch(e){net=2;nerr='old';clearInterval(iv);emit()}})();
  return {code:cd,host,peers:()=>[{peer:me,sameTab:true,isMe:true,kind:'viewer',presence:pr},...[...cs].map(([k,o])=>({peer:k,sameTab:false,isMe:false,kind:'viewer',presence:o.p}))],
    onPeers(f){cb=f;emit()},async presence(p){pr={...pr};for(const k in p)if(p[k]===null)delete pr[k];else pr[k]=p[k];send()},
    close(){dead=true;clearInterval(iv);document.removeEventListener('visibilitychange',beat);hs.forEach(h=>h.close())}}}
/* เข้าห้องรหัสเดิมหรือสร้างใหม่ */
function enterRoom(cd,host){if(room&&room.code===cd)return;if(room&&room.close)room.close();rm={code:cd,host};if(host)SS.set('card-room',cd);net=0;nerr='';room=relay(cd,host);room.onPeers(tick)}
const urlOf=()=>location.origin+location.pathname.replace(/index\.html$/,'')+'?room='+rm.code;
async function qr(){const e=$('qr');if(!e)return;try{await lib('qrcode-generator@1.4.4/qrcode.js','GK45n4EYK8nekW6cd7GV3yDMWNby1VpisIWimfG/F4A=');const q=qrcode(0,'M');q.addData(urlOf());q.make();const n=q.getModuleCount();let d='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+=`M${x} ${y}h1v1h-1z`;
  if(e.isConnected)e.innerHTML=`<svg viewBox="-3 -3 ${n+6} ${n+6}" role="img" aria-label="QR ของลิงก์ห้อง" shape-rendering="crispEdges"><path d="${d}" fill="#22333b"/></svg>`}catch(x){e.hidden=true}}

const say=p=>{if(room)room.presence(p).catch(()=>{})};
const peers=()=>room?room.peers().filter(p=>!p.sameTab&&p.kind==='viewer'):[],mine=()=>{const p=room&&room.peers().find(p=>p.sameTab);return p&&p.peer};
const G=p=>{const g=p.presence.g;return g&&typeof g==='object'&&Number.isInteger(g.s)?g:null};
const opp=()=>peers().filter(p=>{const g=G(p);return g&&g.id===RUN.id&&g.sd===1-RUN.sd}).sort((a,b)=>G(b).s-G(a).s)[0];
const announce=()=>{if(RUN&&RUN.pv==='o')say({n:RUN.nm,g:RUN.last||{id:RUN.id,sd:RUN.sd,s:0}})};
async function meet(){if(LINK)return;try{room=await claude.use('room');if(!room){net=2;return tick()}net=1;room.onPeers(tick,()=>{room=null;net=2;tick()});if(ready)announce()}catch(e){room=null;net=2}tick()}
const NK=['blk','my','turn','combo','cat','di','hi','atp','nat','ndr','po','wk','vu','stun','im','mpo','mwk','mvu','mst','mim'],EK=['atp','cat','combo','di','hi','nat','ndr'];
const eL=a=>a.map(x=>x.i+'.'+x.q+(x.re?'!':'')).join(' '),eU=a=>a.map(u=>[u.i,u.q,u.k,u.h,u.m,+u.p.toFixed(4),u.by?1:0,u.th||0,u.sil?1:0]);
function enc(){const b=RUN.b,e=b.e;return {h:[RUN.hp,b.hp],n:NK.map(k=>+b[k]||0),m:EK.map(k=>+e[k]||0),f:[b.fall||'',e.fall||''],t:[eU(b.team),eU(b.et)],l:[b.draw,b.hand,b.disc,e.draw,e.hand,e.disc].map(eL),r:[RUN.right,RUN.all],u:[b.ug|0,e.ug|0]}}
function dec(s){try{
  const no=()=>{throw 0},N=(v,x=99999)=>typeof v==='number'&&v>=0&&v<=x?v:no(),A=(a,n)=>Array.isArray(a)&&a.length===n?a:no(),I=(i,q)=>typeof i==='string'&&Object.hasOwn(CARDS,i)&&(q===undefined||BYQ[q]===i)?i:no();
  const L=t=>typeof t!=='string'?no():!t?[]:t.split(' ').slice(0,40).map(w=>{const re=w.endsWith('!')?1:0,[i,q]=(re?w.slice(0,-1):w).split('.');return {i:I(i,q),q,re}});
  const U=a=>Array.isArray(a)&&a.length<=3?a.map(u=>(A(u,9),CHAR(CARDS[I(u[0],u[1])].s)||no(),{i:u[0],q:u[1],k:N(u[2]),h:N(u[3])||no(),m:N(u[4]),p:N(u[5],99),by:N(u[6],1),th:N(u[7]),sil:N(u[8],1)})):no();
  const l=A(s.l,6).map(L),o=(ks,a)=>Object.fromEntries(ks.map((k,i)=>[k,k==='nat'||k==='ndr'?N(A(a,ks.length)[i]+50)-50:N(A(a,ks.length)[i])])),f=A(s.f,2).map(i=>i?I(i):null),ug=s.u===undefined?[0,0]:A(s.u,2).map(v=>N(v,UG));
  return {hp:N(A(s.h,2)[0],DHP),fh:N(s.h[1],DHP),r:A(s.r,2).map(v=>N(v)),b:{...o(NK,s.n),ug:ug[0],fall:f[0],team:U(A(s.t,2)[0]),et:U(s.t[1]),draw:l[0],hand:l[1],disc:l[2],e:{...o(EK,s.m),ug:ug[1],fall:f[1],draw:l[3],hand:l[4],disc:l[5]}}}
}catch(e){return null}}
/* รับสถานะที่ผ่าน dec แล้ว (มุมของผู้ส่ง) มาเป็นมุมของเรา */
function take(d){Object.assign(RUN.b,d.b,{hp:d.fh});RUN.hp=d.hp;swap();fl^=1;[RUN.br,RUN.ba]=d.r}
function pub(ev,t){RUN.s++;RUN.last={id:RUN.id,sd:RUN.sd,s:RUN.s,st:enc(),ev:ev||null,t:t?1:0};announce()}
/* ห้องรอ */
function lobby(){inv=null;if(LINK)JOIN?enterRoom(JOIN,false):enterRoom(rm&&rm.host?rm.code:okC(SS.get('card-room'))||code(16),true);const H=LINK&&room.host;const h=()=>hero().i;
  show(`<div class="page" data-p="lob"><div class="in mid"><h1>สู้กับเพื่อน</h1><p>${H?'ส่งลิงก์นี้ให้เพื่อน เพื่อนกดแล้วเล่นได้เลย ไม่ต้องล็อกอิน':LINK?'ใส่ชื่อแล้วกดเริ่มดวล':'เพื่อนที่เปิดห้องนี้อยู่จะขึ้นด้านล่าง'}</p>${H?`<div class="inv"><div id="qr"></div><div><input id="ln" readonly aria-label="ลิงก์ห้อง" value="${esc(urlOf())}"><div class="act">${navigator.share?'<button class="btn hot" id="sh">ส่งลิงก์</button>':''}<button class="btn ${navigator.share?'':'hot'}" id="cp">คัดลอกลิงก์</button></div><p>เปิดหน้านี้ค้างไว้จนเพื่อนเข้ามา</p></div></div>`:''}<div class="frm"><div class="pfr">${pfb(hero(),'p1','เลือกโปรไฟล์ของคุณ')}<label>ชื่อที่เพื่อนจะเห็น<input id="n1" maxlength="14" autocomplete="off" value="${esc(S.n1||'')}" placeholder="ตั้งชื่อเล่น"></label></div></div><div class="lob" id="pl" role="status"></div>${LINK?'':'<p>ถ้าเพื่อนไม่มีบัญชี claude.ai <a href="https://phisanuwatspy.github.io/bio-cards/card-game/" target="_blank" rel="noopener">เล่นแบบส่งลิงก์</a></p>'}<div class="act" style="justify-content:center"><button class="btn" id="bk">กลับ</button>${LINK&&!H?'<button class="btn" id="own">สร้างห้องเอง</button>':''}</div></div></div>`);
  say({n:S.n1||'เพื่อน',h:h(),lob:1,inv:null});on('p1',()=>profile(hero(),x=>{S.hero=x.i;save();say({h:x.i});const e=$('p1');if(e)e.innerHTML=`<i class="mug">${face(x,MUG)}</i>`}));on('bk',()=>{leave();if(LINK){room.close();room=null}home()});
  on('own',()=>{JOIN='';rm=null;try{history.replaceState(null,'',location.pathname)}catch(e){}lobby()});on('sh',()=>navigator.share({title:'ศึกการ์ดเภสัช',text:'มาดวลการ์ดกัน',url:urlOf()}).catch(()=>{}));
  on('cp',async()=>{try{await navigator.clipboard.writeText(urlOf())}catch(e){$('ln').select();document.execCommand('copy')}toast('คัดลอกลิงก์แล้ว')});qr();$('n1').oninput=e=>{S.n1=nick(e.target.value,'');save();say({n:S.n1||'เพื่อน'})};lobL()}
const leave=()=>{inv=null;say({lob:null,inv:null})};
const callsMe=p=>{const i=p.presence.inv;return i&&typeof i==='object'&&i.to===mine()&&typeof i.id==='string'&&/^\w{6,20}$/.test(i.id)&&Array.isArray(i.dk)&&i.dk.length>0&&i.dk.length<=20&&i.dk.every(c=>typeof c==='string'&&Object.hasOwn(CARDS,c))?i:null};
const headOf=p=>{const c=typeof p.presence.h==='string'&&Object.hasOwn(CARDS,p.presence.h)&&CARDS[p.presence.h];return c&&c.s==='drug'?c:CARDS[Object.keys(CARDS).find(i=>CARDS[i].n==='Paracetamol')]};
function lobL(){const e=$('pl');if(!e)return;const l=peers().filter(p=>p.presence.lob===1),h=LINK&&!l.length?`<p>${net===2?'เบราว์เซอร์นี้เล่นคนละเครื่องไม่ได้':nerr==='net'?'ต่ออินเทอร์เน็ตไม่ได้ กำลังลองใหม่':nerr==='none'?'ยังไม่เจอห้องของเพื่อน ให้เพื่อนเปิดหน้าห้องค้างไว้ กำลังลองใหม่':!net?'กำลังเชื่อมต่อ':room&&room.host?'รอเพื่อนเปิดลิงก์':'รอเพื่อนกลับมาที่ห้อง'}</p>`:net===2?`<p>เล่นคนละเครื่องได้เมื่อเปิดเกมนี้บน claude.ai โดยล็อกอินแล้ว และเจ้าของเกมเชิญเข้ามา</p><button class="btn hot" id="loc">เล่นเครื่องเดียวกันแทน</button>`:!net?'<p>กำลังเชื่อมต่อ</p>'
    :!l.length?'<p>ยังไม่มีเพื่อนในห้อง ให้เพื่อนเปิดเกมนี้ แล้วเลือก สู้กับเพื่อน และ คนละเครื่อง</p>'
    :l.map(p=>{const n=esc(nick(p.presence.n,'เพื่อน')),c=callsMe(p),w=inv&&inv.to===p.peer;return `<div class="pr"><i class="mug">${face(headOf(p),MUG)}</i><b>${n}</b><span>${c?(LINK?'พร้อมดวลแล้ว':'ท้าคุณดวล'):w?'รอเพื่อนกดรับ':p.isMe?'อีกหน้าต่างของคุณ':''}</span><button class="btn ${c||!w?'hot':''}" ${LINK&&!c?'hidden':''} data-pr="${esc(p.peer)}">${c?(LINK?'เริ่มดวล':'รับคำท้า'):w?'ยกเลิก':'ท้าดวล'}</button></div>`}).join('');
  if(e._h===h)return;e._h=h;e.innerHTML=h;on('loc',()=>{S.fm='l';save();names()});
  e.querySelectorAll('[data-pr]').forEach(b=>b.onclick=()=>{const p=peers().find(p=>p.peer===b.dataset.pr);if(!p)return;const c=callsMe(p);if(c)return accept(p,c);
    inv=inv&&inv.to===p.peer?null:{to:p.peer,id:code(12),dk:every()};say({inv});lobL()})}
/* คนรับคำท้าเป็นคนแจกการ์ด คนท้าได้เริ่มก่อน */
function accept(p,c){inv=null;versus({pv:'o',rm,id:c.id,sd:1,s:0,wt:1,deck:every(),bd:c.dk.slice(),nm:S.n1||'เพื่อน',en:nick(p.presence.n,'เพื่อน'),hr:hero().i,eh:headOf(p).i});RUN.b.nat=1;Q=[];pub(null,1);say({lob:null,inv:null});saveRun();battle()}
function joined(p,g){const d=dec(g.st),v=inv;if(!d)return;leave();versus({pv:'o',rm,id:v.id,sd:0,s:g.s,wt:0,deck:v.dk,bd:v.dk,nm:S.n1||'เพื่อน',en:nick(p.presence.n,'เพื่อน'),hr:hero().i,eh:headOf(p).i});take(d);RUN.bd=[...RUN.b.e.draw].map(x=>x.i);Q=[];turn();announce();battle();toast('เพื่อนรับคำท้าแล้ว คุณเริ่มก่อน')}
/* มีคนเข้าออกหรือสถานะเปลี่ยน */
function tick(){if(!ready)return;
  if($('pl')){if(LINK&&room.host&&!inv){const p=peers().find(p=>p.presence.lob===1);if(p){inv={to:p.peer,id:code(12),dk:every()};say({inv})}}
    if(inv){const p=peers().find(p=>p.peer===inv.to),g=p&&G(p);if(g&&g.id===inv.id&&g.st)return joined(p,g);if(!p||(p.presence.lob!==1&&!g)){inv=null;say({inv:null})}
      else{const c=callsMe(p);if(c&&!LINK&&mine()<p.peer)return accept(p,c)}}
    return lobL()}
  if(!RUN||RUN.pv!=='o'||!$('hand'))return;collect();
  const a=!opp();if(a!==away){clearTimeout(awT);awT=setTimeout(()=>{if(!RUN||RUN.pv!=='o'||!$('hand'))return;const n=!opp();if(n!==away){away=n;paint()}},a?3000:0)}
  pump()}
function collect(){const p=opp(),g=p&&G(p);if(g&&g.st&&g.s>RUN.s&&(!Q.length||g.s>Q[Q.length-1].s))Q.push(g)}
/* เล่นภาพตาของเพื่อนซ้ำบนเครื่องเรา แล้วทับด้วยสถานะจริงที่เพื่อนส่งมา */
async function pump(){if(pumping||!Q.length||!RUN||!RUN.wt||!$('hand'))return;pumping=true;const R=RUN,gone=()=>RUN!==R||!$('hand');let go=true;
  try{const g=Q.shift(),d=g.s>RUN.s&&dec(g.st);
    if(d){const v=g.ev,c=v&&typeof v==='object'&&typeof v.i==='string'&&Object.hasOwn(CARDS,v.i)&&BYQ[v.q]===v.i&&[0,1,2,3,LATE].includes(v.a)&&(v.a===LATE||v.a<qOf(v.q)[3].length)&&v.m>0&&v.m<99&&CARDS[v.i],uv=v&&typeof v==='object'&&v.u===1&&[0,1,2,3].includes(v.n);peek=-1;
      try{if(g.s===RUN.s+1&&(c||uv||g.t)){busyR=true;if(c)await echo(c,v,gone);else if(uv)await ultB(v.n,full(CARDS[RUN.eh]),gone);else{act=2;await assault(1,gone)}}}catch(e){console.error(e)}
      if(gone())return;act=1;take(d);RUN.s=g.s;busyR=false;
      const over=RUN.hp<=0?-1:RUN.b.hp<=0?1:0;if(over){RUN.wt=0;saveRun();paint();go=false;return over<0?lose():win()}
      if(g.t){RUN.wt=0;turn();lock=false;saveRun();paint();vx('ready','mt');toast('ตาคุณแล้ว')}else{saveRun();paint()}}
  }finally{busyR=false;pumping=false;if(go&&Q.length)setTimeout(pump,0)}}
let busyR=false;
async function echo(c,v,gone){const q=qOf(v.q),ok=v.a===0,b=RUN.b,m=v.m;
  await showB(`${card(c,{lv:q[1],m})}<span class="bq"><em>${esc(RUN.en)}ใช้${KIND(c)}</em><strong>${esc(q[2])}</strong><span class="an ${ok?'y':'n'}"><b>${ok?'ตอบถูก':'ตอบผิด'}</b> ${v.a===LATE?'หมดเวลา':esc(q[3][v.a])}</span>${ok?'':`<span class="an y"><b>เฉลย</b> ${esc(q[3][0])}</span>`}<small>แตะเพื่อไปต่อ</small></span>`,Q.length?1500:ok?3800:5200);
  if(gone())return;const e=$('bt');if(e)e.remove();
  /* r 0-2 ช่องที่ลงแทน 3-5 เพื่อนที่เสริม */
  if(!ok)flip(()=>all('w'));else if([3,4,5].includes(v.r)&&CHAR(c.s)&&b.et.length){await lendB({i:v.i,q:v.q},c,m,v.r-3);if(gone())return}
  else if(CHAR(c.s)){const u=flip(()=>enter({i:v.i,q:v.q},m,[0,1,2].includes(v.r)?v.r:0));await wait(300);if(gone())return;flip(()=>{tell(c,boost(c,u));fire(u,'s')})}
  else{cast(c);await wait(520);if(gone())return;flip(()=>{const l=boost(c);tell(c,l);run(c.a.x[0][1],m*weak(l))})}
  paint();await wait(450)}

/* ---------- คำถาม ---------- */
/* แถวข้อมูลยาที่ช่วยอธิบายข้อนี้: ต้องมีคำตรงกับคำตอบ ถ้าไม่มี ให้ดูชนิดคำถามเฉพาะข้อที่ถามถึงยาตัวนี้ ไม่เข้าข่ายเลยก็ไม่แสดง */
function factOf(c,q){if(!c.f)return null;const tk=s=>new Set((s.toLowerCase().match(/[a-zα-ω][a-z0-9α-ω₀-₉⁺]{2,}|[0-9][0-9.,–]*|[ก-๙]{4,}/g)||[]).filter(x=>!/^(mg|the|and|ครั้ง|วันละ|วันละครั้ง|\d)$/.test(x))),n=c.n.toLowerCase().split(/[\s(/]/)[0],a=tk(q[3][0]);a.delete(n);
  const hit=c.f.map(([h,l])=>[[...tk(l.join(' '))].filter(x=>a.has(x)).length,h,l]).sort((x,y)=>y[0]-x[0])[0];if(hit[0])return hit.slice(1);
  if(!(q[2]+q[3][0]).toLowerCase().includes(n))return null;
  const K=[['กลไก',/เหตุใด|ทำไม|กลไก|receptor|ยับยั้ง|จับ|ออกฤทธิ์/i],['ขนาดยา',/ขนาด/],['ห้ามหรือระวัง',/ห้าม/],['ผลข้างเคียง',/ข้างเคียง/]],g=K.find(k=>k[1].test(q[2]));return g?c.f.find(f=>f[0]===g[0]):null}
/* กล่องเฉลย: คำตอบตัวใหญ่ > เหตุผล > ข้อมูลยา */
function key1(c,q,pick){const nt=notes(q),ad=q[5]?'':lexOf(q[3][0]),w=q[4].split('\n').filter(x=>x&&x!==q[3][0]),f0=q[5]?null:factOf(c,q),fl2=f0?f0[1].filter(x=>!w.includes(x)):[],yi=f0&&c.y?['กลไก','ผลข้างเคียง','ห้ามหรือระวัง','ขนาดยา'].indexOf(f0[0]==='ใช้เมื่อ'?'กลไก':f0[0]):-1,yl=yi<0?'':c.y[yi],f=fl2.length||yl?[f0[0],[...fl2,yl].filter(Boolean)]:null,li=l=>l.length>1?`<ul>${l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:esc(l[0]);
  return `<b class="hd1">${pick===LATE?'หมดเวลา':pick?'ยังไม่ใช่':'ถูกต้อง'}</b><div class="key"><span>คำตอบ</span><strong>${esc(q[3][0])}</strong></div>${q[3][pick]&&pick?`<div class="you"><span>คุณเลือก</span> ${esc(q[3][pick])}${nt[pick]?`<em>${esc(nt[pick])}</em>`:''}</div>`:''}
  <dl>${ad&&!q[4].includes(ad)&&!(ad.startsWith('กลุ่มนี้เช่น')&&q[4].includes(q[3][0]))&&w.push(q[3][0]+': '+ad),w.length?`<dt>${q[4].length<=16?'คำสำคัญ':'อธิบาย'}</dt><dd>${li(w)}</dd>`:''}${f?`<dt>${esc(f[0])}<small>${esc(c.n)}</small></dt><dd>${li(f[1])}</dd>`:''}</dl>`}
/* เวลาต่อข้อ (วินาที) นับจากเวลาจริง สลับแอปไปแล้วเวลายังเดิน · ตอบไม่ทันนับเป็นผิด ส่งเป็นคำตอบหมายเลข LATE */
const TSEC=30,RSEC=15,SSEC=20,LATE=4;
/* ตอบไว: เวลาที่ให้ยาวตามความยาวโจทย์กับตัวเลือก ข้อยาวจึงไม่เสียเปรียบ · ansQ บอกว่าข้อล่าสุดตอบไวไหม */
let ansQ=false,ansV=false;const quick=(q,fog)=>Math.min(16,Math.max(7,4+(q[2]+q[3].join('')).length/16))+(fog?4:0);
function question(c,id,o={}){return new Promise(res=>{
  const q=qOf(id),nq=q[3].length,op=mix([0,...mix([1,2,3].slice(0,nq-1)).slice(Math.min(o.hi||0,nq-2))]),TS=o.sec||TSEC,QS=o.rush||o.end||o.fate?0:Math.min(quick(q,o.fog),o.sec?TS*.6:99);let done=false,tk=0;ansQ=ansV=false;
  /* aura แสงวาบบังตัวเลือก 1 ข้อจนกว่าจะตอบ · voice เสียงหลอนชี้ 1 ข้อ ถูกจริงแค่ราว 1 ใน 4 */
  const au=o.aura?op[rnd(op.length)]:-1,vo=o.voice?rnd(4)?op.filter(k=>k)[rnd(op.length-1)]:0:-1;
  sheet.onclick=null;
  sheet.innerHTML=`<div class="ask ${o.rush?'rush':''} ${o.fate?'fate':''}" role="dialog" aria-modal="true" aria-label="คำถามของการ์ด">${card(c,{lv:q[1],re:o.re,hide:true})}<div><div class="tm" id="tm" role="timer"><span>เหลือเวลา <b>${TS}</b> วินาที</span><i><u></u>${QS?`<s style="left:${(1-QS/TS)*100}%"></s>`:''}</i>${QS?'<em>ตอบไว</em>':''}</div>${o.rush?`<p class="rs">ทบทวนเร็ว ข้อ ${o.rush[0]+1} จาก ${o.rush[1]}</p>`:o.fate?'<p class="rs">โจทย์ชี้ชะตา</p>':''}<p class="meta">${esc(c.n)}, ${c.b?(c.s==='drug'?'variant ':'variant ของ ')+esc(c.vt)+', ':''}${esc(SUB[c.s].n)} บท ${esc(CHM[c.c].n)} ${esc(CHM[c.c].t)}</p><h2>${esc(q[2])}</h2>
  ${o.fog?`<div class="fog" id="fog"><p>หมอกบังตัวเลือกไว้ นึกคำตอบในใจก่อน</p><button class="btn hot" id="ff">นึกออกแล้ว ดูตัวเลือก</button></div>`:''}
  <div class="opts" id="op" ${o.fog?'hidden':''}>${op.map((k,i)=>`<button data-a="${k}" ${k===au?'class="aur"':''}><i>${i+1}</i><span>${k===au?'แสงวาบบังข้อนี้อยู่':esc(q[3][k])}</span>${k===vo?'<em class="wsp">เสียงหลอน: ข้อนี้แหละ</em>':''}</button>`).join('')}</div><div id="wy"></div>${o.end?'<div class="row"><button class="btn" id="qt">หยุดฝึก</button></div>':''}</div></div>`;
  sheet.hidden=false;sheet.scrollTop=0;
  const bs=[...sheet.querySelectorAll('[data-a]')],fin=v=>{clearInterval(iv);document.removeEventListener('keydown',key);sheet.hidden=true;res(v)};
  const open=()=>{$('fog').hidden=true;$('op').hidden=false;bs[0].focus({preventScroll:true})};
  const pick=b=>{if(done)return;done=true;clearInterval(iv);$('tm').classList.add('off');const ok=!!b&&b.dataset.a==='0';ansQ=ok&&QS>0&&TS*1000-(end-Date.now())<=QS*1000;ansV=!!b&&+b.dataset.a===vo;const ab=sheet.querySelector('.aur');if(ab){ab.classList.remove('aur');ab.querySelector('span').textContent=q[3][au]}sfx(!ok?'no':ansQ?'fast':'ok',RUN&&RUN.b&&!o.end?RUN.b.combo+1:1);if(!ok)buzz(90);bs.forEach(x=>{x.disabled=true;if(x.dataset.a==='0')x.classList.add('y')});if(b&&!ok)b.classList.add('n');const nt=notes(q);bs.forEach(x=>{const t=+x.dataset.a&&nt[x.dataset.a];if(t)x.querySelector('span').insertAdjacentHTML('beforeend',`<small>${esc(t)}</small>`)});
    ansA=b?+b.dataset.a:LATE;const l=okq(c),g0=gold(c);if(!o.end&&RUN&&RUN.gu);else if(ok){if(!l.includes(id))l.push(id);S.ok[c.i]=l.join('.');delete S.miss[id]}else S.miss[id]=c.i;save();const gt=!g0&&gold(c);if(gt){sfx('brk');sheet.querySelector('.card').outerHTML=card(c,{lv:q[1],re:o.re,hide:true})}
    /* ทบทวนเร็วแล้วถูก: ไปข้อถัดไปเอง ถ้าผิดต้องได้อ่านเฉลยก่อน */
    if(o.rush&&ok){if(gt)toast(`ได้การ์ดทอง ${c.n}`);setTimeout(()=>fin(true),900);return}
    $('wy').innerHTML=`${gt?`<div class="gfig new"><img src="${gsrc(c)}" data-g="${c.i}" alt=""><p><b>ได้การ์ดทอง</b>ตอบถูกครบ ${c.q.length} ข้อของ ${esc(c.n)} แล้ว</p></div>`:''}<div class="why ${ok?'y':'n'}" role="status">${key1(c,q,ok?0:ansA)}</div><button class="btn ${ok?'hot':''}" id="nx">ไปต่อ</button>`;
    on('nx',()=>fin(ok));$('nx').focus({preventScroll:true});$('nx').scrollIntoView({block:'nearest'})};
  bs.forEach(b=>b.onclick=()=>pick(b));on('ff',open);on('qt',()=>fin(null));
  const key=e=>{if(bs[e.key-1]&&!$('op').hidden)pick(bs[e.key-1])};document.addEventListener('keydown',key);
  const end=Date.now()+TS*1000,tm=$('tm'),iv=setInterval(()=>{if(!tm.isConnected||sheet.hidden){clearInterval(iv);document.removeEventListener('keydown',key);return}
    const ms=Math.max(0,end-Date.now()),n=Math.ceil(ms/1000);tm.querySelector('b').textContent=n;tm.querySelector('u').style.transform=`scaleX(${ms/TS/1000})`;tm.classList.toggle('hot',n<=TS/3);tm.classList.toggle('qk',QS>0&&TS*1000-ms<=QS*1000);if(n<=5&&n!==tk&&ms){tk=n;sfx('tick')}
    if(!ms){if(o.fog)open();pick(null)}},200);
  (o.fog?$('ff'):bs[0]).focus({preventScroll:true});bs[0].blur();
})}
/* คนที่เคยเล่นแล้วเห็นเฉพาะกติกาใหม่: nw 1 ท่าไม้ตายกับ variant · nw 2 เฉพาะ variant */
function how(nw){const NV=`<dt>Variant</dt><dd>การ์ดทุกเรื่องมีใบหลักกับ variant อีก 3 ใบ แต่ละใบมีความสามารถและโจทย์ของตัวเอง<br>ยา: กลไก ข้อบ่งใช้ และผลข้างเคียง<br>วิชาหลัก: เจาะหัวข้อย่อยของเรื่องนั้น ใบละหัวข้อ<br>Variant ข้อบ่งใช้ได้โบนัสตรงโรคสองเท่า ส่วนผลข้างเคียงแรงกว่าแต่มีข้อแลก<br>คู่เสริม คู่ต้าน และโรคที่รักษาเหมือนใบหลัก ดูครบทั้งสี่ใบได้ในสมุดการ์ด</dd>`,N=`<dt>ตอบไว</dt><dd>ตอบถูกก่อนแถบเวลาสีทองหมด การ์ดแรงขึ้น 30%<br>ข้อที่ยาวกว่าได้แถบทองนานกว่า</dd>
  <dt>ท่าไม้ตาย</dt><dd>ตอบถูกได้ 1 ขีด ตอบไวได้ 2 ขีด ครบ ${UG} ขีดกดใช้ได้ ไม่เสีย ATP<br>จะได้ทบทวน 3 ข้อที่เคยเจอในรอบนี้ ข้อละ ${RSEC} วินาที<br>ถูกกี่ข้อทีมตีเท่านั้นครั้ง ถูกครบครั้งสุดท้ายแรงสองเท่า${RUN&&RUN.duel?'<br>อีกฝ่ายก็ใช้ได้เหมือนกัน':''}</dd>
  ${RUN&&RUN.duel?'':`<dt>ขัดท่าใหญ่</dt><dd>ตอนศัตรูชาร์จ ตอบถูก 2 ข้อในเทิร์นนั้นเพื่อขัดท่า ยาที่ตรงโรคนับเป็น 2 ข้อ<br>ขัดได้ ศัตรูเสียหลักและเจ็บเพิ่ม 50%<br>ขัดไม่ได้ เทิร์นหน้าโดนท่าใหญ่</dd>`}
  ${RUN&&RUN.pv?'':`<dt>โจทย์ชี้ชะตา</dt><dd>เลือดหมดครั้งแรกของรอบ ได้แก้มือ 1 ข้อจากข้อที่พลาด<br>ตอบถูกลุกขึ้นสู้ต่อ เลือด ${FATE}</dd>`}`;
  sheet.innerHTML=`<div class="ask det" role="dialog" aria-modal="true" aria-label="${nw?'กติกาใหม่':'วิธีเล่น'}"><h2>${nw?'กติกาใหม่':'วิธีเล่น'}</h2>
  <dl style="margin-top:14px">${nw?(nw===1?N:'')+NV:`${RUN&&RUN.pv?`<dt>สู้กับเพื่อน</dt><dd>ทั้งสองฝ่ายมีสำรับ ATP และสนาม 3 ตัวเท่ากัน เลือดคนละ ${DHP}<br>คนที่เริ่มทีหลังได้ ATP เพิ่ม 1 ในเทิร์นแรก<br>ต้องตีด่านหน้าของเพื่อนก่อน ส่วนที่เกินจึงทะลุถึงตัวเพื่อน<br>ดาวความชำนาญไม่เพิ่มพลังในโหมดนี้ จะได้สู้กันอย่างเท่าเทียม<br>${RUN.pv==='l'?'จบเทิร์นแล้วส่งเครื่องให้เพื่อน':'ตอนเพื่อนเล่น คุณจะเห็นโจทย์และคำตอบของเพื่อน<br>ถ้าใครหลุด เปิดเกมใหม่แล้วกดดวลต่อได้'}</dd>`:RUN&&RUN.duel?`<dt>ดวลกับบอต</dt><dd>บอตมีสำรับ ATP และสนาม 3 ตัวเหมือนเรา เลือด ${DHP} เท่ากัน เราเริ่มก่อน<br>บอตต้องตอบคำถามเหมือนกัน ตอบผิดการ์ดก็ไม่ออกฤทธิ์<br>ต้องตีด่านหน้าของบอตก่อน ส่วนที่เกินจึงทะลุถึงตัวบอต<br>แตะตัวละครของบอตเพื่อดูความสามารถ</dd>`:""}<dt>ใช้การ์ด</dt><dd>แตะการ์ดหนึ่งครั้งเพื่อดูความสามารถ แตะซ้ำหรือกดปุ่มใช้เพื่อเปิดคำถาม<br>ตอบถูกการ์ดจึงออกฤทธิ์</dd>
  ${N}
  <dt>การ์ดเงินกับการ์ดทอง</dt><dd>ยา ${new Set(Object.values(GI)).size} ตัวมีภาพวาดใหญ่ เริ่มเป็นการ์ดเงิน<br>ใบไหนตอบถูกครบทุกข้อจนได้ 3 ดาว ใบนั้นเปลี่ยนเป็นการ์ดทอง<br>ดูรายชื่อได้ในสมุดการ์ด เลือก “ยาที่มีภาพวาดใหญ่”</dd>
  <dt>โปรไฟล์</dt><dd>แตะรูปที่หน้าแรกเพื่อเปลี่ยนรูปกับชื่อ รูปนี้จะขึ้นข้างแถบเลือดและตอนใช้ท่าไม้ตาย</dd>
  <dt>เวลา</dt><dd>ข้อละ ${TSEC} วินาที หมดเวลานับว่าตอบผิด</dd>
  <dt>ตัวละคร</dt><dd>ยาและ A&P กรอบสีครีม มีพลังโจมตีและเลือด<br>ยืนในสนามได้ 3 ตัว ตีศัตรูเองทุกจบเทิร์น<br>ตัวที่อยู่ด่านหน้ารับดาเมจแทนเรา ส่วนที่เกินทะลุมาถึงเรา</dd>
  <dt>สนามเต็ม</dt><dd>แตะเลือกเพื่อนในสนาม 1 ตัว แล้วเลือกปุ่ม<br>เสริมทีม: เพื่อนได้พลังโจมตีและเลือดครึ่งหนึ่งของใบนี้ ความสามารถเมื่อลงสนามกับบัฟคู่ยังทำงาน แล้วการ์ดกลับเข้ากอง<br>แทนที่: ใบนี้ลงสนามแทน ตัวเดิมกลับเข้ากอง</dd>
  <dt>เวท</dt><dd>Orchem และ Biochem กรอบเข้มภาพกลม ออกฤทธิ์ทันทีครั้งเดียว</dd>
  <dt>เสริมกัน</dt><dd>การ์ดที่ใช้ร่วมกันจริงหรือช่วยกันตามกลไก เช่น Levodopa กับ Entacapone ได้${bfT(PB)}<br>ใบอื่นที่อยู่สายเดียวกันได้บัฟเล็ก</dd>
  <dt>ต้าน</dt><dd>การ์ดที่ยับยั้งกันจริงจะเนิฟอีกฝ่าย ${bfT(NB)} เช่น Naloxone เนิฟ Morphine<br>ใช้กับการ์ดของฝ่ายตรงข้ามในโหมดดวล เวทที่โดนต้านเหลือพลังครึ่งเดียว</dd>
  ${NV}
  ${RUN?'':'<dt>เลือกด่าน</dt><dd>ในโหมดลุยด่าน กดเลือกด่านที่หน้าแรก แล้วแตะโรคตามลำดับที่อยากสู้<br>ด่านที่ไม่ได้เลือก เกมสุ่มให้ โดยหยิบโรคที่ยังสู้ไม่ชนะก่อน</dd>'}
  ${RUN&&RUN.duel?'':`<dt>ยิ่งเจอบ่อยยิ่งเก่ง</dt><dd>เจอโรคเดิมอีกครั้ง มันขึ้นทีละ 1 Lv. เลือดเยอะขึ้นและโจมตีแรงขึ้น สูงสุด Lv.${LMAX}<br>นับตั้งแต่ใช้การ์ดใบแรกในศึกนั้น จะชนะ แพ้ หรือสู้ไม่จบก็นับ</dd>`}
  ${RUN&&RUN.duel?'':'<dt>ฉากหลัง</dt><dd>สู้กันในอวัยวะที่โรคนั้นเกิดจริง<br>ยิ่งศัตรูเลือดน้อย อวัยวะยิ่งกลับเป็นปกติ</dd>'}
  <dt>ยาตีกัน</dt><dd>การ์ดในทีมเดียวกันที่ไม่ควรใช้ด้วยกันจะอ่อนลง เช่น แคลเซียมกับ ciprofloxacin</dd>
  <dt>สีขอบการ์ดในมือ</dt><dd>เขียว: เสริมทีมหรือเนิฟศัตรูได้<br>แดง: จะตีกันหรือโดนต้าน</dd>
  <dt>ศัตรูคือโรค</dt><dd>ในโหมดลุยด่าน ยาที่รักษาโรคนั้นโจมตีเพิ่มและทำให้โรคอ่อนแรงลง ยาที่ห้ามใช้ทำให้โรคแรงขึ้น<br>ความสามารถของ boss มาจากกลไกของโรค เลือดต่ำกว่าครึ่งจะกลายเป็นภาวะแทรกซ้อน<br>ถ้าข้อความบอกว่า "จนกว่าจะใช้" ยากลุ่มไหน ใช้ยากลุ่มนั้น 1 ใบ ความสามารถจะหยุดทั้งศึก<br>บอสใหญ่คือหัวใจล้มเหลว ติดเชื้อในกระแสเลือด และมะเร็งเต้านม ตอบผิดแล้วเสียเลือด 3 ทุกครั้ง<br>คิดจากชื่อยาก่อนใช้ ยาที่เคยตอบถูกแล้วจะมีป้ายบอก</dd>
  <dt>เกมแจกการ์ดยังไง</dt><dd>${[['ลุยด่าน: ทุกใบเกี่ยวกับโรคที่กำลังสู้ มีทั้งยาของโรคนั้น ความรู้ของอวัยวะนั้น และยาที่ไม่ควรใช้ 1 ตัว<br>เกมไม่บอกว่ายาใบไหนไม่ควรใช้ เฉลยให้หลังจบด่าน',!(RUN&&RUN.duel)],['ดวลกับบอต: แจกจากบทที่เลือกไว้ กดเลือกบทได้ที่หน้าแรกตอนอยู่ในโหมดนี้',!RUN||RUN.duel&&!RUN.pv],['สู้กับเพื่อน: สุ่มจากการ์ดทั้งหมดในเกม ทุกใบมีโอกาสออกเท่ากัน',!RUN||RUN.pv]].filter(x=>x[1]).map(x=>x[0]).join('<br>')}</dd>
  <dt>ความสามารถมาจากอะไร</dt><dd>โจมตีและพิษ: ฆ่าเชื้อ ทำลายเซลล์ หรือปฏิกิริยาเคมี<br>ลดแรงศัตรู: ลดปวด ลดอักเสบ หรือยับยั้งกลไกของโรค<br>เกราะและตัวกัน: ปกป้อง เคลือบ หรือเก็บน้ำและเกลือ<br>ฟื้นเลือด: เติมสิ่งที่ขาด ซ่อมแซม หรือขยายหลอดลม<br>แรงขึ้น: กระตุ้นตัวรับ<br>พังเกราะ: ขับออก ละลาย หรือเปิดทางระบาย<br>จบเทิร์น: ออกฤทธิ์ยาว<br>เมื่อล้ม: ส่วนใหญ่เป็น prodrug ที่ต้องถูกเปลี่ยนก่อน</dd>
  <dt>ภาพตอนใช้การ์ด</dt><dd>แต่ละใบมีภาพของตัวเอง แสดงสิ่งที่การ์ดนั้นทำจริง<br>เช่น Furosemide ดูดน้ำออกจากไต Amlodipine ปิดช่อง Ca²⁺ ที่หลอดเลือด<br>กากบาทคือยับยั้ง แม่กุญแจหรือเม็ดยาที่เสียบอยู่คือปิดตัวรับ</dd>
  <dt>สถานะศัตรู</dt><dd>พิษ: เสียเลือดเท่าจำนวนพิษทุกจบเทิร์น แล้วพิษลดลง 1<br>เปราะ: เจ็บเพิ่ม 50%<br>กวาด: โดนตัวละครทุกตัวและเรา</dd>
  <dt>ATP</dt><dd>มี 3 ต่อเทิร์น เลขมุมซ้ายบนคือจำนวนที่ใช้<br>ใช้หมดแล้วจบเทิร์นให้เอง แต่จะรอก่อนถ้าท่าไม้ตายพร้อม หรือมีใบที่ใช้ 0 ATP</dd>
  <dt>แรงขึ้นเมื่อไร</dt><dd>ข้อยาก แรงขึ้น 30%<br>ตอบถูกติดกัน ข้อละ 10% สูงสุด 50%<br>แก้มือข้อที่เคยผิด 50%<br>ดาวความชำนาญ ดวงละ 10%</dd>
  <dt>ตอบผิด</dt><dd>การ์ดไม่ออกฤทธิ์ และกลับเข้ากองใกล้ ๆ ให้แก้มือ</dd>`}</dl>
  <div class="row"><button class="btn hot" id="cl">เข้าใจแล้ว</button></div></div>`;sheet.hidden=false;sheet.scrollTop=0;sheet.onclick=null;on('cl',()=>{sheet.hidden=true});$('cl').focus({preventScroll:true})}

/* ---------- จบศึก ---------- */
/* บอสแตกเป็นเสี่ยง เล่นไม่ได้ก็ล้มแบบเดิม */
function shat(){const t=app.querySelector('.tlk');if(t)t.remove();const e=$('fs'),f=RUN.foes[RUN.st],g=e&&e.querySelector('image'),b=e&&e.closest('.spr');if(g&&!RUN.duel&&vx('shatter',g,ART.load(f,!!e.dataset.r),f.k)){e.style.visibility='hidden';b.classList.remove('rg');sfx('shat')}else{anim('fs','die');if(RUN.duel){vx('ko','fs');vx('cheer','mt');sfx('shat')}}}
async function win(){wonB();shat();quake();$('fi').style.visibility='hidden';const R=RUN,wk=!RUN.duel&&wkey(),T=wk?2300:RUN.duel?1700:900;if(wk){const o=WD.ORG[wk];WD.cure();ban(o.say[3],RUN.st===RUN.n-1?'คนไข้หายป่วยแล้ว':'ผ่านด่าน '+(RUN.st+1),'bk hl',2300)}
  if(RUN.st===RUN.n-1){await wait(T);if(RUN!==R)return;return finish(true)}
  RUN.st++;RUN.hp=Math.min(MAX,RUN.hp+15);/* รางวัล 3 ใบเกี่ยวกับโรคของด่านถัดไป: ยา 2 ความรู้หรือเวท 1 ใบที่ยังไม่มีมาก่อน */
  const g=RUN.foes[RUN.st],nm=new Set(),of=(l,n)=>mix([...new Set(l)].filter(i=>CARDS[i])).sort((a,b)=>(own(CARDS[a])?1:0)-(own(CARDS[b])?1:0)).filter(i=>!nm.has(CARDS[i].n)&&nm.add(CARDS[i].n)).slice(0,n);
  RUN.pick=mix([...of(g.y,2),...of([...(g.o||[]),...spells(g)],1)]).map(i=>vary(i));saveRun();await wait(T);if(RUN===R&&$('hand'))reward()}
/* เฉลยการ์ดประจำด่าน: ใบไหนตรงโรค ใบไหนไม่ควรใช้ เพราะอะไร */
/* เรื่องที่ต้องรู้ของโรค โชว์หลังจบด่านทั้งแพ้และชนะ */
const knowT=f=>f.g?`<section class="tell kw"><h2>เรื่องที่ต้องรู้: ${esc(f.n)}</h2><ul>${f.g.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p>ร่างโกรธคือ ${esc(f.rn)}</p></section>`:'';
function lcAns(f,l){l=(l||[]).map(i=>CARDS[i]).filter(Boolean);if(!f.y)return'';if(!l.length)return knowT(f);const w=c=>harms(c,f)?2:c.s==='drug'?0:1,W=['ตรงโรค','ความรู้ของที่นี่','ไม่ควรใช้'];
  return `<section class="tell"><h2>เฉลยการ์ดของด่าน${esc(f.n)}</h2>${l.slice().sort((a,b)=>w(a)-w(b)).map(c=>`<div class="w${w(c)}"><i>${W[w(c)]}</i><b>${esc(c.n)}</b><span>${w(c)===2?esc((f.w||{})[rt(c)]||''):w(c)?c.n===CHM[c.c].t?'':esc(CHM[c.c].t):c.k||''}</span></div>`).join('')}</section>${knowT(f)}`}
function reward(){show(`<div class="page" data-p="rw"><div class="in mid"><h1>ผ่านด่าน ${RUN.st}</h1>${lcAns(RUN.foes[RUN.st-1],RUN.loc)}<p>ฟื้นเลือด 15 แล้วเลือกการ์ด 1 ใบไว้ใช้ในด่านต่อไป</p><div class="pick">${RUN.pick.map(i=>{const c=CARDS[i];return `<button class="opt" data-i="${i}">${card(c)}<span class="ot"><em>${KIND(c)} ${esc(SUB[c.s].n)}</em>${abBox(c,own(c))}</span></button>`}).join('')}</div><p>ด่านต่อไป: ${RUN.foes[RUN.st].n}<br>${WD&&WD.has(RUN.foes[RUN.st].k)?`รออยู่ที่${WD.ORG[RUN.foes[RUN.st].k].n}<br>`:''}${RUN.foes[RUN.st].d}</p></div></div>`);
  app.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const i=b.dataset.i;RUN.got.push(i);if(!(i in S.ok))S.ok[i]='';save();RUN.pick=null;newFight();battle()})}
/* เลือดหมดครั้งแรกของรอบ: ได้โจทย์ชี้ชะตา 1 ข้อจากข้อที่พลาดในรอบนี้ ตอบถูกแล้วสู้ต่อ · nt 1 คือเริ่มเทิร์นใหม่ให้ */
async function lose(nt){const R=RUN,gone=()=>RUN!==R||!$('hand');saveRun();const end=R.lc||R.pv;if(end&&$('mt')){vx('ko','mt',[90,160,255]);sfx('shat');if(R.duel)vx('cheer','fs')}await wait(end?1500:700);if(RUN!==R)return;if(end)return finish(false);if(gone())return;
  const q=R.lq=R.lq&&BYQ[R.lq]?R.lq:again_(1)[0];saveRun();sfx('fate');await cut('fate','โจทย์ชี้ชะตา',`ตอบถูกแล้วลุกขึ้นสู้ต่อ เลือดกลับมา ${FATE}`,full(hero()),2400);if(gone())return;
  const ok=await question(CARDS[BYQ[q]],q,{fate:1});if(gone())return;R.lc=1;R.all++;if(ok)R.right++;else if(!R.miss.includes(q))R.miss.push(q);if(!ok)return finish(false);
  R.hp=FATE;act=0;pop('me','+'+FATE);ban('ลุกขึ้นสู้ต่อ',`เลือดกลับมา ${FATE}`,'bk');sfx('brk');note('รอดแล้ว','โจทย์ชี้ชะตาใช้ได้รอบละครั้งเดียว','s-ap');if(nt)turn();else saveRun();paint();await wait(350);if(!gone()){lock=false;paint()}}
function finish(w){if(!RUN)return;const r=RUN,pc=r.all?Math.round(r.right/r.all*100):0;if(r.pv){sfx(w||r.pv==='l'?'win':'lose');save();RUN=null;saveRun();return endV(r,w)}sfx(w?'win':'lose');if(w){if(r.duel)S.dw=(S.dw||0)+1;else S.wins++;S.best=Math.max(S.best,pc)}save();RUN=null;saveRun();
  show(`<div class="page"><div class="in mid"><div class="fin"><span class="fh">${full(hero())}</span>${w&&!r.duel&&WD&&r.foes.every(x=>WD.has(x.k))?WD.body(r.foes.map(x=>x.k),r.n):''}</div><h1>${w?'ชนะแล้ว':'แพ้รอบนี้'}</h1><p>${w?`ปราบ${r.foes[r.n-1].n}สำเร็จ`:`${r.foes[r.st].n}ยังเหลือเลือด ${r.b.hp}`}<br>${r.duel||!r.foes[r.st].k?'':`${(r.b.lv||1)<LMAX?'เจอกันครั้งหน้าจะเก่งขึ้นเป็น Lv.'+lvOf(r.foes[r.st]):'ตัวนี้เก่งสุดที่ Lv.'+LMAX+' แล้ว'}<br>`}${r.duel?'เรา':''}ตอบถูก ${r.right} จาก ${r.all} ข้อ (${pc}%)${r.mc>2?`<br>ถูกติดกันสูงสุด ${r.mc} ข้อ`:''}${r.duel&&r.ba?`<br>บอตตอบถูก ${r.br} จาก ${r.ba} ข้อ (${Math.round(r.br/r.ba*100)}%)`:''}</p>
  <div class="act" style="justify-content:center"><button class="btn hot" id="ag">${r.duel?'ดวลอีกครั้ง':'เล่นอีกรอบ'}</button><button class="btn" id="hm">หน้าแรก</button></div>
  ${r.duel?'':lcAns(r.foes[r.st],r.loc)}${r.miss.length?`<h2 style="margin-top:20px">ข้อที่พลาดในรอบนี้</h2><p>ข้อที่ยังแก้มือไม่ได้จะถูกหยิบมาใส่สำรับรอบหน้าก่อน</p><div class="miss">${r.miss.map(id=>{const q=qOf(id);return `<div>${esc(q[2])}<b>${esc(q[3][0])}</b>${br(q[4])}</div>`}).join('')}</div>`:''}</div></div>`);
  on('ag',()=>{S.mode=r.duel?'duel':'run';start()});on('hm',home)}

function endV(r,w){const L=r.pv==='l',pc=(a,b)=>`ตอบถูก ${a} จาก ${b} ข้อ (${b?Math.round(a/b*100):0}%)`,ms=[...new Set([...r.miss,...(L?r.bm:[])])];
  show(`<div class="page"><div class="in mid"><svg viewBox="-3 -3 126 126" width="170" height="170" aria-hidden="true">${pic(CARDS[!L||w?r.hr:r.eh])}</svg><h1>${L?esc(w?r.nm:r.en)+' ชนะ':w?'ชนะแล้ว':'แพ้รอบนี้'}</h1><p>${esc(r.nm)} ${pc(r.right,r.all)}<br>${esc(r.en)} ${pc(r.br,r.ba)}</p>
  <div class="act" style="justify-content:center"><button class="btn hot" id="ag">ดวลอีกครั้ง</button><button class="btn" id="hm">หน้าแรก</button></div>
  ${ms.length?`<h2 style="margin-top:20px">${L?'ข้อที่พลาดทั้งสองคน':'ข้อที่พลาดในรอบนี้'}</h2><div class="miss">${ms.map(id=>{const q=qOf(id);return `<div>${esc(q[2])}<b>${esc(q[3][0])}</b>${br(q[4])}</div>`}).join('')}</div>`:''}</div></div>`);
  on('ag',()=>{S.mode='friend';S.fm=r.pv;start()});on('hm',home)}

/* ---------- โหลด ---------- */
/* รุ่นของเกมมาจาก ?v= ใน index.html: ถ้าบนเว็บใหม่กว่าให้โหลดหน้าใหม่เอง (รุ่นละครั้ง กันวนซ้ำ) */
const VER=((document.querySelector('script[src*="game.js?v="]')||{}).src||'').split('?v=')[1]||'';
let NV=0;
async function newer(q){if(!VER)return false;NV=Date.now();try{const c=new AbortController(),t=setTimeout(()=>c.abort(),2500),h=await (await fetch(location.pathname,{cache:'no-cache',signal:c.signal})).text();clearTimeout(t);
  const v=(/game\.js\?v=(\w+)/.exec(h)||[])[1];if(!v||v===VER||sessionStorage.getItem('sukcard-v')===v||(q&&!idle()))return false;sessionStorage.setItem('sukcard-v',v);location.reload();return true}catch(e){return false}}
/* แท็บที่เปิดค้างไว้อาจไม่เคยถูกซ่อนเลย จึงเช็กทุกนาทีและทุกครั้งที่กลับหน้าแรกด้วย · โหลดใหม่เฉพาะตอนอยู่หน้าแรก ไม่ขัดกลางศึก */
const idle=()=>!document.hidden&&!!$('new')&&sheet.hidden,fresher=()=>{if(idle()&&Date.now()-NV>2e4)newer(1)};
document.addEventListener('visibilitychange',fresher);setInterval(fresher,6e4);
async function boot(){
  show(`<div class="cover" data-p="home">${ART.scene}${CNR()}<div class="cvu"><h1 aria-label="ศึกการ์ดเภสัช">${ART.logo}</h1><div class="pan"><p id="lt">กำลังแจกการ์ด</p><div class="load"><i id="lb"></i></div></div></div></div>`);
  if(await newer())return;
  try{const fs=['chapters','art',...SK,'var','links'];let n=0;
    const g=await Promise.all(fs.map(async f=>{let r;for(let k=0;;k++)try{r=await fetch(f+'.json'+(VER&&'?v='+VER));break}catch(e){if(k>1)throw e;await new Promise(z=>setTimeout(z,700))}if(!r.ok)throw Error(f);const j=await r.json();$('lb').style.width=(++n/fs.length*100)+'%';return j}));
    CH=g[0];setLK(g[g.length-1]);CH.forEach(c=>CHM[c.c]=c);ART_D=Object.fromEntries(g[1]);SK.forEach((s,i)=>g[i+2].forEach(c=>{c.s=s;c.n=c.n.replace(/\s*⭐/g,'');CARDS[c.i]=c;c.q.forEach(q=>BYQ[q[0]]=c.i)}));setV(g[g.length-2],g[2],[...g[3],...g[4],...g[5]]);
    /* ข้อมูลเปลี่ยนรุ่น: ตัดสิ่งที่ไม่มีแล้วออกจากคิวแก้มือ และทิ้งรอบที่อ้างถึงการ์ดที่หายไป */
    for(const k in S.miss)if(!BYQ[k])delete S.miss[k];
    if(RUN&&(RUN.v!==2||!RUN.b||[...RUN.b.team,...(RUN.b.et||[])].some(u=>!CARDS[u.i])||(RUN.duel&&[...RUN.bd.map(i=>CARDS[i]&&CARDS[i].q[0][0]),...RUN.b.e.hand.map(x=>x.q),...RUN.b.e.draw.map(x=>x.q),...RUN.b.e.disc.map(x=>x.q)].some(q=>!BYQ[q]))||RUN.deck.some(i=>!CARDS[i])||[...RUN.b.hand,...RUN.b.draw,...RUN.b.disc].some(x=>!BYQ[x.q])||RUN.miss.some(q=>!BYQ[q])))RUN=null;
    if(RUN&&!RUN.duel){RUN.foes=RUN.foes.map(f=>LK.f.find(z=>z.k===f.k)||f);RUN.loc=(RUN.loc||[]).filter(i=>CARDS[i])}
    if(RUN&&RUN.hp<=0&&(RUN.lc||RUN.pv||RUN.b.hp<=0))RUN=null;
    ready=true;if(LINK&&RUN&&RUN.rm&&okC(RUN.rm.code)){if(!JOIN||JOIN===RUN.rm.code)enterRoom(RUN.rm.code,!!RUN.rm.host)}announce();if(JOIN&&LINK){S.mode='friend';S.fm='o';if(RUN&&RUN.rm&&RUN.rm.code===JOIN)battle();else lobby()}else home();
  }catch(e){show(`<div class="page"><div class="in mid"><h1>โหลดการ์ดไม่สำเร็จ</h1><p>ตรวจอินเทอร์เน็ตแล้วลองใหม่</p><button class="btn hot" id="rt">ลองใหม่</button></div></div>`);on('rt',boot);console.error(e)}
}
boot();link();meet();
}
