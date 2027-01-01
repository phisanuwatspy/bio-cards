// คอนโซลของหน้าเกม (localhost): เช็กการ์ดประจำด่านครบทุกโรค ทั้งตอนเน้นวิชาและตอนปิดบท  await gload(); locTest()  · bad ต้องว่าง
window.gload=async()=>{const src=await (await fetch('/card-game/game.js?t='+Date.now())).text(),k=src.lastIndexOf('boot();link();');
 (0,eval)(src.slice(0,k)+`window.G={S,CARDS,LK:()=>LK,CH,get CHS(){return CH},fits,harms,pool,LV,newFight,deckOf,local,lcAns,trip,battle,start,paint,win,reward,finish,treat,preT,lc,trap,CHAR,own,how,boot,save,saveRun,get R(){return RUN},set R(v){RUN=v}};`+src.slice(k).replace('link();',''));
 await new Promise(r=>setTimeout(r,1500));return Object.keys(G.CARDS).length};
window.locTest=(N=40)=>{const C=G.CARDS,S=G.S,bad={},t=(n,c)=>{if(!c)bad[n]=(bad[n]||0)+1},cnt={},keep=JSON.stringify([S.off,S.focus,S.miss]);let runs=0;const short={};
 const ch=i=>C[i].s==='drug'||C[i].s==='ap';
 for(const f of G.LK().f)for(const focus of ['','drug','ap','biochem','orchem'])for(const off of [0,1,2])for(let r=0;r<(off||focus?6:N);r++){
  S.focus=focus;S.off=[];S.miss={};
  if(off===1)S.off=[...new Set(f.y.map(i=>C[i].c))];
  if(off===2){const cs=G.CHS.filter(c=>c.s==='drug').map(c=>c.c),k=cs[r%cs.length];S.off=[...cs.filter(c=>c!==k),...G.CHS.filter(c=>c.s==='ap').map(c=>c.c).slice(r%3+1)]}
  if(off===1&&G.CHS.filter(c=>c.s==='drug').every(c=>S.off.includes(c.c)))S.off.pop();
  G.start();const R=G.R;
  if(r%3===1)for(const i of R.deck.slice(0,3))S.miss[C[i].q[0][0]]=i;
  const g=r%2?G.pool().filter(c=>!R.deck.includes(c.i))[r%50]:null;if(g){R.deck.push(g.i);R.got.push(g.i)}
  R.foes=[f];R.st=0;R.n=1;R.ls=r%4===3?f.y.slice(0,3):[];const base=R.deck.slice(),d=G.deckOf(),l=R.loc,y=l.filter(i=>C[i].s==='drug'&&G.fits(C[i],f)),x=l.filter(i=>G.harms(C[i],f)),o=l.filter(i=>C[i].s!=='drug');runs++;
  const id=f.k+(focus?' เน้น'+focus:'')+(off?' ปิด'+off:'');
  t(id+' สำรับหลักเปลี่ยน',JSON.stringify(base)===JSON.stringify(R.deck));t(id+' จำนวนใบ '+d.length+'/'+base.length,d.length===base.length);t(id+' ซ้ำ',new Set(d).size===d.length);
  t(id+' ใบประจำด่านไม่อยู่ครบ',l.every(i=>d.includes(i)));t(id+' มือแรกมีไม่ถึง 2',d.slice(0,5).filter(i=>l.includes(i)).length>=Math.min(2,l.length));t(id+' รางวัลหาย',R.got.every(i=>d.includes(i)));
  t(id+' ตัวละครเปลี่ยนจำนวน',d.filter(ch).length===base.filter(ch).length);t(id+' ปิดบทไว้แต่ยังหยิบ',l.every(i=>!S.off.includes(C[i].c)));t(id+' ความรู้ไม่ตรงโรค',o.every(i=>G.fits(C[i],f)));t(id+' ยาหนึ่งตัวเป็นทั้งสองอย่าง',!y.some(i=>x.includes(i)));
  t(id+' ไม่มีเหตุผล',x.every(i=>f.w[i]));
  if(!off){t(id+' ไม่ครบ 2+1+1: '+[y.length,o.length,x.length],y.length===2&&o.length===1&&x.length===1)}else{const k=id+' '+[y.length,o.length,x.length];short[k]=(short[k]||0)+1}
  if(!focus&&!off){const k=f.k;cnt[k]=cnt[k]||new Set();o.forEach(i=>cnt[k].add(C[i].n))}
 }
 [S.off,S.focus,S.miss]=JSON.parse(keep);G.R=null;G.save();G.saveRun();return JSON.stringify({runs,bad,short:Object.entries(short).slice(0,60),org:Object.fromEntries(Object.entries(cnt).map(([k,v])=>[k,[...v].join('; ')]))})};
