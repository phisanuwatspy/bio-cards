// osascript -l JavaScript src/card-game/dump.js <root> : ดึงคลังข้อสอบของทุกวิชาออกมาเป็น JSON
ObjC.import('Foundation');
function rd(p){const s=$.NSString.stringWithContentsOfFileEncodingError(p,4,null);if(s.isNil())throw Error('no '+p);return s.js}
function run(a){const R=a[0]+'/',out=[];
 const w={};Function('window',rd(R+'today/data-1.js'))(w);
 for(const S of w.SUBJ)for(const id in S.ch){const c=S.ch[id],x={XK_BANK:[]};if(S.a==='biochem-final')c.f=['learn/bank-'+id+'-1.js'];
  for(const f of c.f){try{Function('window','document','XK_BANK',rd(R+S.a+'/'+f))(x,{},x.XK_BANK)}catch(e){out.push({err:S.a+'/'+f+' '+e})}}
  out.push({app:S.a,id,n:c.n,t:c.t,bank:x.BANK?x.BANK.map(r=>({sec:r[0],t:r[1],q:r[2],o:r[3],a:0,e:r[4],s:r[5]})):x.XK_BANK})}
 for(let i=1;i<=16;i++){const n='c'+String(i).padStart(2,'0'),x={};for(const f of ['-1.js','-drugs-1.js','-art-1.js'])Function('window','DRG','DART',rd(R+'drug-city/'+n+f))(x,x.DRG=x.DRG||{},x.DART=x.DART||{});
  out.push({app:'drug',id:n,t:x.CH&&x.CH.title,bank:x.XK_BANK,drugs:x.DRG[n],art:x.DART})}
 return JSON.stringify(out)}
