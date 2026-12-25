const fs=require('fs'),P=require('path'),O=__dirname+'/out/h/';const walk=(d,b='')=>fs.readdirSync(d+'/'+b,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(d,b+e.name+'/'):[b+e.name]);
let warn=0;for(const k of fs.readdirSync(O)){if(k==='x'||!fs.statSync(O+k).isDirectory())continue;const D=O+k+'/',used=new Set();
 walk(D).filter(f=>/\.html$/.test(f)).forEach(f=>{const dir=P.dirname(D+f);let h=fs.readFileSync(D+f,'utf8');
  h=h.replace(/<script([^>]*?)\ssrc="([^":]+)"([^>]*)><\/script>/g,(m,a,s,b)=>{const p=P.join(dir,s.split('?')[0]);if(!fs.existsSync(p)){console.log('?',k,f,s);warn++;return m;}if(/defer|async|module/.test(a+b)){console.log('defer',k,f,s);return m;}used.add(p);return '<script'+a+b+'>'+fs.readFileSync(p,'utf8').replace(/<\/script/g,'<\\/script').replace(/<!--/g,'<\\!--')+'\n</script>';});
  h=h.replace(/<link rel="stylesheet" href="([^":]+)"[^>]*>/g,(m,s)=>{const p=P.join(dir,s.split('?')[0]);if(!fs.existsSync(p)){console.log('?css',k,f,s);return m;}used.add(p);return '<style>'+fs.readFileSync(p,'utf8')+'</style>';});fs.writeFileSync(D+f,h);});
 used.forEach(p=>{const n=P.basename(p);if((k==='dc'||k==='ap4'||k==='n')&&/^c\d\d-1\.js$/.test(n))return;fs.unlinkSync(p);});
 const L=walk(D);L.filter(f=>/\.(js|css)$/.test(f)&&!/^c\d\d-1\.js$/.test(f)).forEach(f=>console.log('ไม่ถูกใช้',k,f));}
/* rec.js ใช้ร่วมกันไฟล์เดียว */
{let n=0;walk(O).filter(f=>/\.html$/.test(f)&&!/(map|mind|cog|boss|sim|recall)[^/]*\.html$|\/map\//.test(f)).forEach(f=>{let h=fs.readFileSync(O+f,'utf8');const s='<script src="'+'../'.repeat(f.split('/').length-1)+'rec.js"></script>';const i=h.lastIndexOf('</body>');h=i<0?h+s:h.slice(0,i)+s+h.slice(i);fs.writeFileSync(O+f,h);n++;});console.log('rec',n);}
console.log(walk(O).length);
