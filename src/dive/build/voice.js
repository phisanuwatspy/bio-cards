/* ใส่เสียงพากย์ที่อัดแล้ว (จาก /home/claude/nr/w) ลงใน 4 ชุดที่เดิมใช้เสียงเครื่อง */
const fs=require('fs'),O=__dirname+'/out/h/',N='/home/claude/nr/w/',C=JSON.parse(fs.readFileSync(N+'cues.json','utf8'));
const rep=(s,a,b)=>{const t=s.replace(a,()=>b);if(t===s)throw new Error('ไม่พบ '+String(a).slice(0,80));return t;};
const pack=(hub,keys,name,max)=>{const o={};let i=0,buf=[],sz=0;const D=O+hub+'/',nm=()=>name+(max?i:'');const fl=()=>{if(sz)fs.writeFileSync(D+nm()+'.bin.mp3',Buffer.concat(buf));buf=[];sz=0;i++;};
 keys.forEach(k=>{const b=fs.readFileSync(N+'a/'+hub+'__'+k+'.mp3');if(max&&sz&&sz+b.length>max)fl();o[k]={...C[hub+'/'+k],b:[nm(),sz,b.length]};buf.push(b);sz+=b.length;});fl();return o;};
const cine=pre=>{let c=fs.readFileSync(__dirname+'/src/cine-v.js','utf8').replace(/ap2-cine/g,pre);
 c=rep(c,"const f='voice/'+k+'.mp3';const p=fetch(f).then(r=>{if(!r.ok)throw new Error(r.status);return r.blob()})","const vb=N[k].b,f=vb[0]+'.bin.mp3';const p=(VP[f]=VP[f]||fetch(f).then(r=>{if(!r.ok)throw new Error(r.status);return r.arrayBuffer()}).catch(e=>{delete VP[f];throw e})).then(b=>b.slice(vb[1],vb[1]+vb[2]))");
 c=rep(c,".catch(()=>new URL(f,location.href).href)","");return rep(c,"const blobs=new Map();","const blobs=new Map(),VP={};");};
const SYNC=`window.__syncScene=ms=>{if(reduce||!progA||!playing)return;const c=progA.currentTime;if(c==null||Math.abs(c-ms)<180||(progA.playState==='finished'&&c<=ms))return;
  anims.concat(progA).forEach(a=>{try{const e=a.effect.getComputedTiming().endTime;if(e===Infinity||(a.playState==='finished'&&e<=ms)||(c>ms&&a!==progA&&a.effect.getTiming().delay<=a.currentTime))return;a.currentTime=Math.min(ms,e)}catch(x){}});};
`;
const GEN=/window\.NARR=\{\};SC\.forEach\([\s\S]*?\n[\s\S]*?\}\);\n/;
/* x : คิว+เสียงแยกรายบท */
{const D=O+'x/',ids=[...new Set(Object.keys(C).filter(k=>k.startsWith('x/')).map(k=>k.slice(2).split('_')[0]))],G={};
 ids.forEach(id=>{const ks=Object.keys(C).filter(k=>k.startsWith('x/'+id+'_')).map(k=>k.slice(2)),o=pack('x',ks,'v-'+id),q={};for(const k in o)q[k.slice(id.length+1)]=o[k];G[id]=q;});
 const pre={};ids.forEach(id=>(pre[id.slice(0,2)]=pre[id.slice(0,2)]||{})[id]=G[id]);for(const p in pre)fs.writeFileSync(D+'nr-'+p+'.js','window.NRX='+JSON.stringify(pre[p])+';');
 let w=fs.readFileSync(D+'watch.html','utf8');w=rep(w,GEN,"window.NARR=window.NRX[CID]||{};\n");w=rep(w,'<script src="x-gen.js"></script>',`<script src="x-gen.js"></script><script>document.write('<script src="nr-'+CID.slice(0,2)+'.js"><\\/script>')</script>`);
 w=rep(w,'window.__replayScene=',SYNC+'window.__replayScene=');fs.writeFileSync(D+'watch.html',w);fs.writeFileSync(D+'cine-4.js',cine('dx-cine'));}
/* n : A&P 30–33 */
{const D=O+'n/',ks=Object.keys(C).filter(k=>k.startsWith('n/')).map(k=>k.slice(2)),o=pack('n',ks,'v',1.25e6);let w=fs.readFileSync(D+'watch.html','utf8');w=rep(w,GEN,'window.NARR='+JSON.stringify(o)+';\n');w=rep(w,'window.__replayScene=',SYNC+'window.__replayScene=');fs.writeFileSync(D+'watch.html',w);fs.writeFileSync(D+'cine-4.js',cine('ap3-cine'));}
/* dc, bi : engine รุ่นเก่า เติมจุดต่อเสียง */
for(const h of ['dc','bi']){const D=O+h+'/',ks=Object.keys(C).filter(k=>k.startsWith(h+'/')).map(k=>k.slice(h.length+1)),o=pack(h,ks,'v',1.25e6);let w=fs.readFileSync(D+'watch.html','utf8');
 {const F=w.indexOf('new URLSearchParams(location.search)',w.indexOf('const SC=['));if(F<0)throw new Error('lec '+h);const i=w.lastIndexOf('\n',F);w=w.slice(0,i)+"\nSC.forEach((s,i)=>{s.key='s'+i});window.NARR="+JSON.stringify(o)+';'+w.slice(i);}
 w=rep(w,/s\.play\(H\);\s*/,"const n0=anims.length;s.play(H);try{window.__cineStretch&&window.__cineStretch(s,anims.slice(n0))}catch(e){}\n");
 if(h==='bi'){w=rep(w,"{duration:s.dur,fill:'forwards'}","{duration:Math.max(s.dur,(window.__cineDur&&window.__cineDur(s))||0),fill:'forwards'}");w=rep(w,/\n(\s*)count\.textContent=/,"\n  try{window.dispatchEvent(new CustomEvent('scene',{detail:{i,s,n:SC.length,playing,nx:SC[i+1]&&SC[i+1].key}}))}catch(e){}\n  count.textContent=");}
 else{w=rep(w,"{detail:{i,s,n:SC.length,playing}}","{detail:{i,s,n:SC.length,playing,nx:SC[i+1]&&SC[i+1].key}}");}
 w=rep(w,"onfinish=()=>{if(!playing)return;if(cur<SC.length-1)show(cur+1);else{playing=false;setPlayIcon()}}","onfinish=()=>{if(!playing)return;const adv=()=>{if(!playing)return;if(cur<SC.length-1)show(cur+1);else{playing=false;setPlayIcon()}};if(window.__cineHold&&window.__cineHold(adv))return;adv();}");
 w=rep(w,"if(progA&&progA.playState==='finished'){show(cur<SC.length-1?cur+1:0);return}","if(progA&&progA.playState==='finished'){const adv=()=>show(cur<SC.length-1?cur+1:0);if(window.__cineHold&&window.__cineHold(adv))return;adv();return}");
 if(h==='bi')w=rep(w,"playing=p;setPlayIcon();","playing=p;setPlayIcon();try{window.dispatchEvent(new CustomEvent('playstate',{detail:p}))}catch(e){}");
 w=rep(w,"window.__pause=()=>",(h==='bi'||h==='dc'?SYNC:'')+"window.__replayScene=()=>{fit();show(cur,1)};window.__pause=()=>");
 w=rep(w,"h=wrap.clientHeight;","h=wrap.clientHeight-(window.__subH?window.__subH():0);");w=rep(w,"ah=(rot?W:H)*.97-64;","ah=(rot?W:H)*.97-64-(window.__subH?window.__subH():0);");
 const tag='<script src="cine-4.js"></script>';if(h==='dc')w=rep(w,/<script src="cine-2\.js[^"]*"><\/script>/,tag);else w=rep(w,/<\/body>/,tag+'\n</body>');
 fs.writeFileSync(D+'cine-4.js',cine(h==='dc'?'dcity-cine2':'bio-cine'));fs.existsSync(D+'cine-2.js')&&fs.unlinkSync(D+'cine-2.js');
 fs.writeFileSync(D+'watch.html',w);}
const sz=fs.readdirSync(O).flatMap(h=>{try{return fs.readdirSync(O+h).filter(f=>/bin\.mp3$/.test(f)).map(f=>fs.statSync(O+h+'/'+f).size)}catch(e){return []}});console.log('เสียง',sz.length,'ไฟล์',(sz.reduce((a,b)=>a+b,0)/1e6).toFixed(1)+'MB');
