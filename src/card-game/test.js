// คอนโซลของหน้าเกม (localhost): ใช้ความสามารถทุกใบจริง 2,920 ใบในสนามจำลอง แล้วเทียบกับสถานะที่ควรได้  await cardTest()
window.cardTest=async(pt=0,np=1)=>{const part=(x,i)=>i%np===pt;let Z0='',Z1='';const src=await (await fetch('/card-game/game.js?t='+Date.now())).text();
 localStorage['card-game-1']=JSON.stringify({...JSON.parse(localStorage['card-game-1']||'{}'),mode:'run'});const k=src.lastIndexOf('boot();link();');(0,eval)(src.slice(0,k)+`window.G={CARDS,run,enter,fire,all,strike,sweep,swing,turn,power,stat,base,abT,abS,CHAR,boot,start,atk,pas,get RUN(){return RUN},set RUN(v){RUN=v},flip,hitFoe,worth,cost,crack,again_,gain,UG,BYQ,set act(v){act=v}};`+src.slice(k).replace('link();',''));
 for(let k=0;k<300&&Object.keys(G.CARDS).length<2000;k++)await new Promise(r=>setTimeout(r,100));await new Promise(r=>setTimeout(r,400));const bad=[],t=(n,c)=>{if(!c)bad.push(n)};
 const num=()=>{const b=G.RUN.b,l=[G.RUN.hp,b.hp,b.my,b.atp,b.po,b.wk,b.vu,b.cat,b.di,b.nat+9,b.ndr+9,...b.team.flatMap(u=>[u.k,u.h,u.m])];return l.every(Number.isFinite)&&l.every(x=>x>=0)};
 const set=()=>{if(Z0)G.RUN=JSON.parse(Z0);else{G.start();Z0=JSON.stringify(G.RUN);document.getElementById('app').innerHTML=''}const b=G.RUN.b;/* ปิดความสามารถ boss ที่สุ่มได้ ไม่งั้นเกราะแอมโมเนียหรือน้ำแข็งจะกันการ์ดจนดูเหมือนไม่มีผล */const f=G.RUN.foes[G.RUN.st];f.tr=f.rt='';b.hp=b.max=500;G.RUN.hp=30;b.po=2;b.blk=0;b.my=0;b.sil=0;return b};
 const C=Object.values(G.CARDS),P=C.filter(c=>G.CHAR(c.s)),mk=c=>({i:c.i,q:c.q[0][0],re:0});let n=0;
 const tm=[],lap=async k=>{tm.push([k,Math.round(performance.now())]);window.__p=tm;await new Promise(r=>setTimeout(r,0));};await lap('a');for(const c of C.filter(part)){const b=set();G.enter(mk(P[0]),1,0);const snap=()=>JSON.stringify([G.RUN.hp,b.hp,b.my,b.atp,b.po,b.wk,b.vu,b.cat,b.di,b.hi,b.sil,b.stun,b.nat,b.ndr,b.blk,b.team,b.hand.map(x=>x.q)]);
  try{b.blk=3;b.team[0].h=1;t(c.n+' ข้อความว่าง',G.abT(c)&&!/undefined|NaN/.test(G.abT(c)+G.abS(c)));
   if(G.CHAR(c.s)){const u=G.enter(mk(c),1,0);for(const [k] of c.a.x){if(k==='p')continue;u.h=Math.max(1,u.h-1);const s=snap();G.fire(u,k);if(s===snap())bad.push(c.n+' ไม่มีผล '+k)}G.swing(u);G.strike(9);G.strike(9);G.sweep(9)}
   else{const s=snap();G.run(c.a.x[0][1],1);if(s===snap()&&!/^(อัล|กา)/.test(c.n))bad.push(c.n+' ไม่มีผล '+JSON.stringify(c.a.x))}
   t(c.n+' ตัวเลขเพี้ยน',num());n++}catch(e){bad.push(c.n+' '+e)}}
 /* กติกาหลัก */
 const by=(k,tr='p')=>P.find(c=>c.a.x.some(([t,l])=>t===tr&&l.some(e=>e[0]===k)));
 let b=set();G.strike(10);t('ไม่มีตัวละคร เราโดนเต็ม',G.RUN.hp===20);
 b=set();b.my=4;G.strike(10);t('เกราะกันก่อน',G.RUN.hp===24);
 b=set();const pl=P.find(c=>c.a.x.every(([t])=>t==='s'));let u=G.enter(mk(pl),1,0);u.h=3;G.strike(10);t('ส่วนเกินทะลุถึงเรา',G.RUN.hp===23&&!b.team.length&&b.fall===pl.i);
 b=set();G.enter(mk(pl),1,0);u=G.enter(mk(by('gd')),1,0);u.by=0;const h=u.h;G.strike(1);t('ตัวกันรับแทน',u.h===h-1||G.pas(u,'ar'));
 b=set();u=G.enter(mk(by('by')),1,0);G.strike(5);t('กันครั้งแรก',u.h===u.m&&G.RUN.hp===30);
 b=set();b.vu=1;G.run([['dm',10]],1);t('เปราะ ×1.5',b.hp===485);
 b=set();b.blk=5;G.run([['dm',8]],1);t('เกราะศัตรู',b.hp===497);
 b=set();G.run([['st',1]],1);b.stun=0;G.run([['st',1]],1);t('หยุดซ้ำไม่ได้',b.stun===0);
 b=set();for(let i=0;i<3;i++)G.enter(mk(P[i]),1,0);G.enter(mk(P[5]),1,1);t('สนามเต็มแทนช่องที่เลือก',b.team.length===3&&b.team[1].i===P[5].i);
 /* ขัดท่าใหญ่ แถบท่าไม้ตาย และโจทย์ทบทวน */
 b=set();b.int={t:'charge',n:0};b.cb=2;b.vu=0;t('ขัดท่า: ข้อแรกยังไม่พอ',!G.crack(1)&&b.cb===1&&b.int.t==='charge');t('ขัดท่า: ครบสองข้อ',G.crack(1)&&b.int.t==='broke'&&b.vu===1&&b.nb===1);t('ขัดท่า: ขัดซ้ำไม่ได้',!G.crack(2)&&b.vu===1);
 b.int={t:'atk',n:9};b.cb=2;t('ขัดท่า: ไม่ได้ชาร์จก็ขัดไม่ได้',!G.crack(2)&&b.int.t==='atk');
 b.ug=G.UG-1;G.gain(2);t('แถบท่าไม้ตายไม่เกินเต็ม',b.ug===G.UG);
 {const qs=C.slice(0,8).map(c=>c.q[0][0]);G.RUN.sn=qs.slice();G.RUN.miss=[qs[0]];G.RUN.gu=1;G.RUN.ru=[];const l=G.again_(3);t('โจทย์ทบทวน 3 ข้อไม่ซ้ำ',l.length===3&&new Set(l).size===3&&l.every(q=>G.BYQ[q]));t('โจทย์ทบทวนมีข้อที่พลาด',l.includes(qs[0]));t('โจทย์ทบทวนมาจากรอบนี้',l.every(q=>qs.includes(q)));t('โจทย์ทบทวนเลี่ยงข้อที่เพิ่งตอบ',!l.includes(qs[7]));G.RUN.sn=[];G.RUN.miss=[];t('ยังไม่เคยตอบก็มีโจทย์ให้',G.again_(3).length===3)}
 /* ดวล: ทุกใบใช้ได้ทั้งสองฝั่ง และสลับฝั่งแล้วสถานะต้องกลับที่เดิม */
 const S0=JSON.parse(localStorage['card-game-1']);localStorage['card-game-1']=JSON.stringify({...S0,mode:'duel',bl:3});let nd=0;
 (0,eval)(src.slice(0,k)+`window.G={CARDS,RL,get LK(){return LK},boost,planB,treat,fits,harms,give,lend,aid,onE,weak,run,enter,fire,all,swing,stat,CHAR,boot,start,atk,pas,flip,worth,enc,dec,get RUN(){return RUN},set RUN(v){RUN=v}};`+src.slice(k).replace('link();',''));for(let k=0;k<300&&Object.keys(G.CARDS).length<2000;k++)await new Promise(r=>setTimeout(r,100));await new Promise(r=>setTimeout(r,400));
 const C2=Object.values(G.CARDS),P2=C2.filter(c=>G.CHAR(c.s)),pl2=P2.find(c=>c.i===pl.i),dset=()=>{if(Z1)G.RUN=JSON.parse(Z1);else{G.start();Z1=JSON.stringify(G.RUN);document.getElementById('app').innerHTML=''}const b=G.RUN.b;b.hp=b.max=40;G.RUN.hp=30;b.hand=[];b.e.hand=[];G.enter(mk(pl2),1,0);G.flip(()=>G.enter(mk(pl2),1,0));return b};
 await lap('b');for(const c of C2.filter(part))for(const bot of [0,1]){const b=dset(),d=f=>bot?G.flip(f):f();try{const v=d(()=>G.worth({...mk(c)}));if(!Number.isFinite(v))bad.push('ดวล '+c.n+' คะแนนเพี้ยน');
   if(G.CHAR(c.s)){const u=d(()=>G.enter(mk(c),1,0));for(const [t] of c.a.x)if(t!=='p')d(()=>G.fire(u,t));for(let i=0;i<3;i++)d(()=>b.team.includes(u)&&G.swing(u));G.flip(()=>{});for(let i=0;i<3;i++)d(()=>G.flip(()=>b.team[0]&&G.swing(b.team[0])))}else d(()=>G.run(c.a.x[0][1],1));
   const l=[G.RUN.hp,b.hp,b.my,b.blk,b.po,b.mpo,b.wk,b.mwk,b.vu,b.mvu,...b.team.flatMap(u=>[u.k,u.h]),...b.et.flatMap(u=>[u.k,u.h])];if(!l.every(x=>Number.isFinite(x)&&x>=0)||b.team.length>3||b.et.length>3||[...b.team,...b.et].some(u=>u.h<=0))bad.push('ดวล '+c.n+' สถานะเพี้ยน '+l);nd++}catch(e){bad.push('ดวล '+c.n+' '+e)}}
 {const b=dset(),e=b.et[0],h=e.h;G.run([['dm',h+4]],1);t('ดวล: ส่วนเกินทะลุ',b.hp===36&&!b.et.length&&b.e.fall===pl2.i);G.flip(()=>G.run([['dm',5]],1));t('ดวล: บอตตีทีมเราก่อน',b.team[0]?b.team[0].h===b.team[0].m-5&&G.RUN.hp===30:true);
  const s1=JSON.stringify(G.RUN);G.flip(()=>{});t('ดวล: สลับแล้วกลับที่เดิม',s1===JSON.stringify(G.RUN));G.flip(()=>G.run([['po',3],['wk',2],['st',1]],1));t('ดวล: สถานะติดฝั่งเรา',b.mpo===3&&b.mwk===2&&b.mst===1&&b.po===0);
  const g=dset();const gi=P2.find(c=>c.a.x.some(([t,l])=>t==='p'&&l.some(e=>e[0]==='th')));G.flip(()=>{g.team=[];G.enter(mk(gi),1,0).by=0});const me=g.team[0],n=G.flip(()=>G.pas(g.team[0],'th'));g.et[0].h=g.et[0].m=50;const mh=me.h=20;G.swing(me);t('ดวล: หนามโดนตัวที่ตี',me.h===mh-n)}
 {const b=dset();b.ug=7;b.e.ug=3;G.flip(()=>t('ดวล: แถบท่าไม้ตายสลับฝั่ง',b.ug===3&&b.e.ug===7));t('ดวล: แถบกลับที่เดิม',b.ug===7&&b.e.ug===3);const s=G.enc(),d=G.dec(JSON.parse(JSON.stringify(s)));t('ดวล: ส่งแถบไปอีกเครื่อง',d.b.ug===7&&d.b.e.ug===3);delete s.u;t('ดวล: รับสถานะแบบเก่าได้',G.dec(s).b.ug===0)}
 /* ความสัมพันธ์: ทุกคู่ที่เป็นตัวละครทั้งสองใบ เล่น A แล้ว B ต้องแข็งขึ้นหรืออ่อนลงตามชนิด ทั้งฝั่งเราและฝั่งบอต */
 await lap('c');let nr=0;const D=G.CARDS;for(const i in G.RL)for(const j in G.RL[i]){const [k]=G.RL[i][j],A=D[i],B=D[j];if(!G.CHAR(B.s))continue;for(const bot of [0,1]){const d=f=>bot?G.flip(f):f(),b=dset();b.team=[];b.et=[];
   const near=k==='+'||k==='!'||k==='x',far=k==='-'||k==='x';
   for(const foe of [0,1]){if(foe?!far:!near)continue;b.team=[];b.et=[];d(()=>foe?G.flip(()=>G.enter(mk(B),1,0)):G.enter(mk(B),1,0));const u=(bot?!foe:foe)?b.et[0]:b.team[0],[k0,m0]=[u.k,u.m];
    const l=d(()=>G.boost(A,G.CHAR(A.s)?G.enter(mk(A),1,0):null));nr++;const w=k==='+'?[k0+2,m0+4]:[Math.max(1,k0-2),Math.max(1,m0-3)];
    if(u.k!==w[0]||u.m!==w[1]||u.h<1||u.h>u.m||!l.length)bad.push(`คู่ ${k} ${A.n} → ${B.n} ได้ ${u.k}/${u.m} ควรได้ ${w}`)}}}
 /* เสริมทีม: เพื่อนที่เลือกได้พลังครึ่งหนึ่ง สนามยังเป็น 3 ตัวเดิม การ์ดเข้ากองทิ้ง อีกฝั่งไม่เปลี่ยน แล้วบัฟคู่กับความสามารถเมื่อลงสนามต้องไม่ทำให้ตัวเลขเพี้ยน */
 let nl=0;const H2=C2.filter(c=>G.CHAR(c.s));await lap('d');for(const c of H2.filter(part))for(const bot of [0,1]){const d=f=>bot?G.flip(f):f(),b=dset();b.team=[];b.et=[];const T=H2.filter(x=>x!==c).slice(nl%50,nl%50+3);d(()=>{T.forEach(x=>G.enter(mk(x),1,0))});const tm=bot?b.et:b.team,ds=bot?b.e.disc:b.disc,o=JSON.stringify(bot?b.team:b.et),r=nl%3,[k,m]=[tm[r].k,tm[r].m],s=G.stat(c,1);
  try{const g=d(()=>G.lend(mk(c),1,r)[1]),half=d(()=>G.planB(c).some(x=>x.me))?.5:1,S=G.stat(c,half);if(g[0]!==Math.max(1,Math.round(S.k/2))||g[1]!==Math.max(1,Math.round(S.h/2))||tm[r].k!==k+g[0]||tm[r].m!==m+g[1]||tm.length!==3||tm.some((u,i)=>u.i!==T[i].i)||ds[ds.length-1].i!==c.i||JSON.stringify(bot?b.team:b.et)!==o)bad.push('เสริมทีม '+c.n+' '+JSON.stringify([bot,g,k,m,tm[r].k,tm[r].m]));
   d(()=>{G.boost(c);G.onE(c,1)});if([...b.team,...b.et].some(u=>![u.k,u.h,u.m].every(Number.isFinite)||u.k<1||u.h>u.m))bad.push('เสริมทีมแล้วเพี้ยน '+c.n);nl++}catch(e){bad.push('เสริมทีม '+c.n+' '+e)}}
 /* โรค: ยาตรงโรคตีเพิ่ม โรคอ่อนลง ยาผิดโรคทำให้แรงขึ้น */
 localStorage['card-game-1']=JSON.stringify({...S0,mode:'run'});G.RUN=null;await lap('e');let nf=0;
 for(const f of G.LK.f)for(const c of C2){if(G.CARDS[c.i].s!=='drug'||!(G.fits(c,f)||G.harms(c,f)))continue;const R={hp:30,st:0,foes:[f],b:{team:[],hp:90,max:99,blk:0,atk:6,vu:0,po:0,int:{t:'atk',n:6}}};G.RUN=R;G.treat(c,1);nf++;
   if(G.fits(c,f)&&G.harms(c,f))bad.push(f.n+' ทั้งตรงและผิด '+c.n);const hx=c.a.x.some(([t,l])=>t==='p'&&l.some(e=>e[0]==='fi'))?80:85;if(G.fits(c,f)?!(R.b.hp===hx&&R.b.atk===5&&R.b.int.n===5):!(R.b.hp===90&&R.b.atk===7&&R.b.int.n===7))bad.push('โรค '+f.n+' '+c.n+' '+JSON.stringify(R.b))}
 G.RUN=null;localStorage['card-game-1']=JSON.stringify(S0);localStorage.removeItem('card-game-1-run');return {ผ่าน:n,ดวล:nd,คู่:nr,โรค:nf,เสริมทีม:nl,พบ:bad.length,bad:bad.slice(0,25)}};
