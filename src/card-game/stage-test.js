// คอนโซลของหน้าเกม (localhost): เช็กการ์ดประจำด่านครบทุกโรค ทั้งตอนเน้นวิชาและตอนปิดบท  await gload(); locTest()  · bad ต้องว่าง
window.gload=async()=>{const src=await (await fetch('/card-game/game.js?t='+Date.now())).text(),k=src.lastIndexOf('boot();link();');
 (0,eval)(src.slice(0,k)+`window.G={get S(){return S},enter,lend,cast,fire,anim,hitFoe,hurt,flip,show1,echo,lendB,turn,swapR,pass,lose,versus,storm,clash,fxv,CARDS,LK:()=>LK,CH,get CHS(){return CH},fits,harms,pool,LV,newFight,deckOf,local,lcAns,trip,battle,start,paint,win,reward,finish,treat,preT,lc,trap,CHAR,own,how,boot,save,saveRun,merge,lineup,lvOf,bsOf,bsG,metB,wonB,ALLF,set S(v){S=v},get R(){return RUN},set R(v){RUN=v}};`+src.slice(k).replace('link();',''));
 await new Promise(r=>setTimeout(r,1500));return Object.keys(G.CARDS).length};
window.locTest=(N=40,pt=0,np=1)=>{const C=G.CARDS,bi=i=>C[i].b||i,S=G.S,bad={},t=(n,c)=>{if(!c)bad[n]=(bad[n]||0)+1},cnt={},keep=JSON.stringify([S.off,S.focus,S.miss]);S.mode='run';let runs=0;const short={};
 const ch=i=>C[i].s==='drug'||C[i].s==='ap';
 for(const f of G.LK().f.filter((f,i)=>i%np===pt))for(const focus of ['','drug','ap','biochem','orchem'])for(const off of [0,1,2])for(let r=0;r<(off||focus?6:N);r++){
  S.focus=focus;S.off=[];S.miss={};
  if(off===1)S.off=[...new Set(f.y.map(i=>C[i].c))];
  if(off===2){const cs=G.CHS.filter(c=>c.s==='drug').map(c=>c.c),k=cs[r%cs.length];S.off=[...cs.filter(c=>c!==k),...G.CHS.filter(c=>c.s==='ap').map(c=>c.c).slice(r%3+1)]}
  if(off===1&&G.CHS.filter(c=>c.s==='drug').every(c=>S.off.includes(c.c)))S.off.pop();
  G.start();const R=G.R;
  if(r%3===1)for(const i of R.deck.slice(0,3))S.miss[C[i].q[0][0]]=i;
  const g=r%2?G.pool().filter(c=>!R.deck.map(bi).includes(c.i))[r%50]:null;if(g){R.deck.push(g.i);R.got.push(g.i)}
  R.foes=[f];R.st=0;R.n=1;R.ls=r%4===3?f.y.slice(0,3):[];const base=R.deck.slice(),d=G.deckOf(),l=R.loc,y=l.filter(i=>C[i].s==='drug'&&G.fits(C[i],f)),x=l.filter(i=>G.harms(C[i],f)),o=l.filter(i=>C[i].s!=='drug');runs++;
  const id=f.k+(focus?' เน้น'+focus:'')+(off?' ปิด'+off:'');
  t(id+' สำรับหลักเปลี่ยน',JSON.stringify(base)===JSON.stringify(R.deck));t(id+' จำนวนใบ '+d.length+'/'+base.length,d.length===base.length);t(id+' ซ้ำ',new Set(d.map(bi)).size===d.length);
  t(id+' ใบประจำด่านไม่อยู่ครบ',l.every(i=>d.includes(i)));t(id+' มือแรกมีไม่ถึง 2',d.slice(0,5).filter(i=>l.includes(i)).length>=Math.min(2,l.length));t(id+' รางวัลหาย',R.got.every(i=>d.includes(i)));
  t(id+' ตัวละครเปลี่ยนจำนวน',d.filter(ch).length===base.filter(ch).length);t(id+' ปิดบทไว้แต่ยังหยิบ',l.every(i=>!S.off.includes(C[i].c)));t(id+' ความรู้ไม่ตรงโรค',o.every(i=>G.fits(C[i],f)));t(id+' ยาหนึ่งตัวเป็นทั้งสองอย่าง',!y.some(i=>x.includes(i)));
  t(id+' ไม่มีเหตุผล',x.every(i=>f.w[bi(i)]));
  if(!off){t(id+' ไม่ครบ 2+1+1: '+[y.length,o.length,x.length],y.length===2&&o.length===1&&x.length===1)}else{const k=id+' '+[y.length,o.length,x.length];short[k]=(short[k]||0)+1}
  if(!focus&&!off){const k=f.k;cnt[k]=cnt[k]||new Set();o.forEach(i=>cnt[k].add(C[i].n))}
 }
 [S.off,S.focus,S.miss]=JSON.parse(keep);G.R=null;G.save();G.saveRun();return JSON.stringify({runs,bad,short:Object.entries(short).slice(0,60),org:Object.fromEntries(Object.entries(cnt).map(([k,v])=>[k,[...v].join('; ')]))})};

// บอสเก่งขึ้นตามครั้งที่เจอ และลำดับตัวที่ยังไม่ชนะ  await gload(); lvTest()  · ต้องได้ [] (ใช้เซฟทดสอบเท่านั้น จะเขียนทับความคืบหน้าของบอส)
window.lvTest=()=>{const bad=[],t=(n,c)=>{if(!c)bad.push(n)},S=()=>G.S,K=G.ALLF(),hf=K.find(f=>f.k==='hf');S().mode='run';S().len=1;S().pk=['hf'];S().bs={};
 const go=()=>{G.R=null;G.start();return G.R.b},b=go();t('ครั้งแรก Lv.1',b.lv===1&&b.max===56&&b.atk===8);t('เปิดดูเฉยๆ ไม่นับ',!G.bsOf(hf)[0]);
 G.metB();G.metB();t('นับครั้งเดียวต่อศึก',G.bsOf(hf)[0]===1);G.R=JSON.parse(JSON.stringify(G.R));G.metB();t('เล่นต่อจากที่พักไว้ไม่นับซ้ำ',G.bsOf(hf)[0]===1);t('ยังไม่ชนะอยู่กลุ่มแรก',G.bsG(hf)===0);
 let p=G.R.b;for(let i=2;i<=12;i++){const q=go();t('แรงขึ้นทุกครั้ง '+i,i>10?q.max===p.max&&q.atk===p.atk&&q.lv===10:q.lv===i&&q.max>p.max&&q.atk>=p.atk);G.metB();p=q}
 G.wonB();G.R=null;t('ชนะแล้วอยู่กลุ่มท้าย',G.bsG(hf)===2&&G.bsOf(hf).join()==='12,1,0');t('ไม่เคยเจออยู่กลุ่มกลาง',G.bsG(K[0])===1);
 S().pk=[];S().bs=Object.fromEntries(K.filter(f=>!['germ','eye','sepsis'].includes(f.k)).map(f=>[f.k,[1,1,0]]));
 for(let i=0;i<40;i++){const l=G.lineup(Object.keys(G.CARDS).slice(0,12),3).map(f=>f.k);t('สุ่มตัวที่ยังไม่ชนะก่อน '+l,['germ','eye'].every(k=>l.slice(0,2).includes(k))&&l[2]==='sepsis')}
 S().bs={hf:[3,1,1],eye:[1,0,1]};const at=S().at;G.merge({at:at+5,ok:{},bs:{hf:[2,2,0],pain:[1,1,0]}});t('รวมสองเครื่อง',JSON.stringify(Object.entries(S().bs).sort())===JSON.stringify([['eye',[1,0,1]],['hf',[3,2,0]],['pain',[1,1,0]]]));
 G.merge({at:at+9,ok:{}});t('รวมกับเซฟเก่าที่ไม่มีข้อมูลบอส',S().bs.hf.join()==='3,2,0');S().mode='duel';const d=go();t('ดวลไม่มีระดับ',d.lv===1&&d.max===40);G.metB();t('ดวลไม่นับ',S().bs.hf[0]===3);G.R=null;S().mode='run';S().bs={};return [...new Set(bad)]};
