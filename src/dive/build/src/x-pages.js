/* หน้า ดู · แผนที่ (TPAT1 / Mind map / Cognitive map) · Boss ที่ใช้ข้อมูลชุดเดียวกัน เปิดด้วย ?c=<บท> */
module.exports=({rd,rep,J,R,O,VER,XT,XB,XS,XL,ID,GX,PAL,Q,find,HUB,cxd,deco,OPS,fs})=>{
const N=R+'f3/out/',W=(f,s)=>fs.writeFileSync(O+'h/x/'+f,s),dx=s=>s.replace(/ap3-/g,'dx-');
fs.mkdirSync(O+'h/x',{recursive:true});fs.copyFileSync(R+'dh/src/x-gen.js',O+'h/x/x-gen.js');fs.copyFileSync(N+'map/theme-2.css',O+'h/x/theme-2.css');
/* บท hub เดิมที่ขาดแผนที่: A&P 10–19, Biochem 06–14 */
const XM={1:{},2:{}},BK={1:{},2:{}},ACC={};
ID.t.forEach(t=>{const f=find(t);if(!f||XT[t.id])return;const H=HUB[f[0]],p=H.f(f[1]),u=H.u(p,f[1]);if(!u)return;const col=H.col[p]||PAL[(t.no-1)%8],k=t.s===1?1:2;
  const bk=u.boss?null:Object.values(Q[t.s].q).filter(x=>x[1]===t.id).map(x=>{const o=x[3].slice(),a=x[6]?x[6]-1:0;if(a)o.unshift(o.splice(a,1)[0]);return {sec:t.t,q:x[2],o,a:0,e:x[4]||'',t:/เท่าใด|ผู้ป่วย|เด็ก|คนไข้/.test(x[2])?'app':'rec'}});
  if(bk){const st=Math.max(1,bk.length/40),pick=[];for(let i=0;i<bk.length&&pick.length<40;i+=st)pick.push(bk[Math.floor(i)]);BK[k][t.id]={CH:{id:t.id},B:pick};ACC[t.id]=col;}
  const g=GX[t.id];if(g&&(f[0]==='ap2'||f[0]==='bf')){const tp=deco(g,g.T.map((x,i)=>({id:'x'+i})));XM[k][t.id]={CH:{id:t.id,no:String(t.no).padStart(2,'0'),title:t.t,sub:t.h,eb:ID.e[t.s-1],accent:col,topics:tp},B:pick(bk),X:cxd(g,tp),M:tp.map(x=>[x.t,'',[['ใจความ',[['แก่น',x.ix[0]],['ภาพจำ',x.ix[1]]]],['เหตุและผล',x.rel.map(q=>[q[0],OPS[q[1]]+' '+q[2]+(q[4]?' · '+q[4]:'')])]]])};ACC[t.id]=col;}});
function pick(b){return (b||[]).slice(0,8)}
for(const k in XM)if(Object.keys(XM[k]).length)W(`m${k}.js`,'window.XD='+J(XM[k])+';\n');for(const k in BK)W(`b${k}.js`,'window.XD='+J(BK[k])+';\n'+XL);
const isM=Object.fromEntries(Object.keys(XM).flatMap(k=>Object.keys(XM[k]).map(i=>[i,'m'+k])));
const SF=`(${J(isM)}[CID]||'s'+${XS})`,CIDJS=`var CID=(/[?&]c=([a-z]{2}\\d\\d)/.exec(location.search)||[])[1]||"mi01";`;
const LOAD=`<script>var CC=1;${CIDJS}document.write('<script src="'+${SF}+'.js"><\\/script>');</script><script src="x-gen.js"></script>`;
const noL=s=>s; const Sx=O+'h/x/';
/* กันไม่ให้ตัวโหลดของ s*.js ทับ const CH ของหน้าแผนที่ */
/* maptab */
let mt=dx(rd(N+'maptab.html'));mt=rep(mt,'<script>\n(function(){',LOAD+'<script>\n(function(){');mt=rep(mt,/const PAL=\{[^}]*\};/,'const PAL={};');mt=rep(mt,/const c=\([^\n]*\n/,'const c=CID;\n');mt=rep(mt,'PAL[c]||"#1E2A5A"','XD[CID].CH.accent');mt=rep(mt,'"map/p"+lec+".html?v=1"','"map.html?v=1&c="+c');W('maptab.html',mt);
/* TPAT1 */
let h=rd(N+'map/p4.html');const a=h.indexOf('let helix=null'),z=h.indexOf('/* ---------- player ---------- */');h=h.slice(0,a)+rd(R+'dh/src/x-map.js')+h.slice(z);
h=rep(h,/const PA=\[[\s\S]*?\]\];/,'const PA=mkPA();');h=rep(h,/const PB=\[[\s\S]*?\]\];/,`const PB=XD[CID].B.slice(0,5).map((q,i)=>{const o=q.o.slice(),r=(i*2+1)%4,c=o.splice(0,1)[0];o.splice(r,0,c);return [q.q,o,r,q.e||c]});`);
h=rep(h,/<title>[^<]*<\/title>/,'<title>แผนที่ TPAT1</title>');h=rep(h,/<p class="eyebrow">[^<]*<\/p>/,'<p class="eyebrow"></p>');h=rep(h,/<h1>[\s\S]*?<\/h1>/,'<h1></h1>');h=rep(h,/href="[^"]*theme-2\.css[^"]*"/,'href="theme-2.css"');h=rep(h,"<script>\nconst ICON=",LOAD+"<script>\nconst ICON=");W('map.html',h);
/* mind */
const ONE='[[CID,XD[CID].CH.no,XD[CID].CH.title,XD[CID].CH.accent]]';
let mi=dx(rd(N+'mind.html'));mi=rep(mi,'<script src="mm-data-1.js"></script>',LOAD+'<script>window.MM={};MM[CID]={root:XD[CID].CH.title,b:XD[CID].M};</script>');mi=rep(mi,/const CHS=\[\[[^\n]*\]\];/,`const CHS=${ONE};`);mi=rep(mi,/const SRCF=\{[^\n]*\};/,'const SRCF={};SRCF[CID]=XD[CID].CH.title;');mi=mi.replace(/"c30"/g,'CID');mi=rep(mi,'</style>','#vAll,#vCh{display:none!important}.seg{display:none!important}</style>');W('mind.html',mi);
/* cog: Memory Palace จากภาพเปรียบเทียบของแต่ละหัวข้อ */
const PLC=J([['home','หน้าบ้าน'],['door','ห้องรับแขก'],['flame','ห้องครัว'],['ladder','บันได'],['sun','ระเบียง'],['bell','ห้องนอน'],['key','ห้องเก็บของ']]);
let cg=dx(rd(N+'cog.html'));cg=rep(cg,'<script src="cog-data-1.js"></script>',LOAD+`<script>window.COG={};(function(){var P=${PLC},T=XD[CID].CH.topics;COG[CID]=[{s:'',t:'palace',n:'เดินในบ้านให้จำได้ '+T.length+' หัวข้อ',why:'วางภาพหนึ่งภาพไว้ในแต่ละห้อง แล้วเดินผ่านในใจ',intro:'เดินทีละห้อง',stops:T.map(function(t,i){return [P[i%7][0],P[i%7][1]+' · '+t.t,t.ix[1],t.ix[0]]})}].concat([{s:'',t:'canvas',n:'ผัง 4 มุม',why:'ดูว่าใครทำให้เกิด ใครยับยั้ง',q:(function(){var q=[[],[],[],[]];T.forEach(function(t){t.rel.forEach(function(r){q[{'<':0,'>':1,'=':2,'x':3}[r[1]]].push([r[0],r[2]+(r[4]?' · '+r[4]:'')])})});return q})()}])})();</script>`);
cg=rep(cg,/const CHS=\{[^\n]*\};/,'const CHS={};CHS[CID]=[XD[CID].CH.no,XD[CID].CH.title,XD[CID].CH.accent];');cg=rep(cg,/const SRCF=\{[^\n]*\};/,'const SRCF={};SRCF[CID]=XD[CID].CH.title;');cg=rep(cg,/const QH=\[\[[^\n]*\]\];/,"const QH=[['↖','ประกอบด้วย'],['↗','ทำให้เกิด'],['↙','จับคู่กัน'],['↘','ยับยั้ง']];");cg=cg.replace(/"c30"/g,'CID');cg=rep(cg,'+" · "+s.s;','+(s.s?" · "+s.s:"");');W('cog.html',cg);
/* watch */
let w=dx(rd(N+'watch.html'));const w0=w.indexOf('/* ================= 30 Tissue'),w1=w.indexOf('L.start={');if(w0<0||w1<0)throw new Error('watch');w=w.slice(0,w0)+rd(R+'dh/src/x-watch.js')+w.slice(w1);
w=rep(w,/const CHN=[^\n]*\n/,"const CHN=['เริ่ม',XD[CID].CH.title];const CHF=CHN;const LEC=[[0],[1],[99]];\n");w=rep(w,/const LN=[^\n]*\n/,"const LN=['เริ่ม',XD[CID].CH.no,'จบ'];const LS=['',XD[CID].CH.title,''];const LT=['',XD[CID].CH.sub,''];const LC=[Y,Y,Y];\n");
w=rep(w,"l=+q.get('lec');","l=1;");w=rep(w,'<title>A&amp;P 30–43 · ดู</title>','<title>ดู</title>');w=rep(w,'A&amp;P <b>Squad</b>','Dive');
const si=w.indexOf('<script>',w.indexOf('<body'));w=w.slice(0,si)+LOAD+w.slice(si);W('watch.html',w);let c4=dx(rd(N+'cine-4.js'));W('cine-4.js',c4);
/* boss */
Object.entries(XT).forEach(([k,v])=>ACC[k]=v.col);const BF=`(${J(Object.fromEntries(Object.keys(BK).flatMap(k=>Object.keys(BK[k]).map(i=>[i,'b'+k]))))}[CID]||'s'+${XS})`;
let bo=dx(rd(N+'boss.html'));bo=rep(bo,/const ACC=\{[^}]*\};/,`const ACC=${J(ACC)};`);const B0=bo.indexOf('const BOSS={'),B1=bo.indexOf('const B=BOSS[');
const BS=[['Quiz Golem','<path d="M40 60 Q120 0 200 60 V150 Q200 215 120 215 Q40 215 40 150Z" fill="COL" stroke="#141a36" stroke-width="5"/><path d="M20 110 h22 M198 110 h22" stroke="#141a36" stroke-width="16" stroke-linecap="round"/>'],['Memory Moth','<path d="M120 70 C60 0 0 60 40 120 C0 170 70 220 120 170 C170 220 240 170 200 120 C240 60 180 0 120 70Z" fill="COL" stroke="#141a36" stroke-width="5"/>'],['Riddle Crab','<ellipse cx="120" cy="120" rx="95" ry="80" fill="COL" stroke="#141a36" stroke-width="5"/><path d="M40 60 L15 25 M200 60 L225 25 M55 190 L35 215 M185 190 L205 215" stroke="#141a36" stroke-width="12" stroke-linecap="round"/>']];
bo=bo.slice(0,B0)+`const BOSS=(()=>{const S=${J(BS)},o={};Object.keys(ACC).forEach((k,i)=>{const b=S[i%3];o[k]={n:b[0],t:'ตอบให้ถูกเพื่อผ่านบทนี้',svg:b[1].replace('COL',ACC[k])}});return o})();\n`+bo.slice(B1);bo=bo.replace(/"c30"/,'"mi01"').replace(/BOSS\.c30/g,'BOSS.mi01');bo=rep(bo,'"BOSS · บท "+CID.slice(1)','"BOSS"');bo=rep(bo,/(class="ver">)[^<]*/,'$1'+VER);bo=rep(bo,'s.src=CID+"-1.js"','s.src='+BF+'+".js"');bo=rep(bo,/const q=new URLSearchParams\(location\.search\),CID=/,'const q=new URLSearchParams(location.search),CID=window.CID=');
/* บทที่ข้อสอบน้อยกว่า 12 ข้อ ปรับพลังบอสตามจำนวนข้อ */
bo=rep(bo,'const N=12,TL=20,MAXHP=N*14;','let N=12,TL=20,MAXHP=N*14;');bo=rep(bo,'function init(){const bank=(window.XK_BANK||[]).filter(x=>x.o&&x.o.length===4);','function init(){const bank=(window.XK_BANK||[]).filter(x=>x.o&&x.o.length===4);N=Math.min(12,bank.length);MAXHP=N*14;hp=MAXHP;');W('boss.html',bo);
return {hasB:new Set(Object.keys(BK).flatMap(k=>Object.keys(BK[k]))),hasM:new Set(Object.keys(isM))};};
