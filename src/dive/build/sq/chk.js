const fs=require('fs'),D={},stem=JSON.parse(fs.readFileSync(__dirname+'/stem.json','utf8'));let k=null;const bad=[];
for(const f of ['a','b','c','d'])fs.readFileSync(__dirname+'/'+f+'.txt','utf8').split('\n').filter(Boolean).forEach(l=>{
 if(l[0]==='='){const [id,q]=l.slice(1).split('|');k=D[id]={q,c:[]};return;}
 if(l[0]==='@'){const [a,b]=l.slice(1).split('.'),s=stem[a][+b];if(!s)throw new Error(l);k.c.push({n:s.short.replace(' · ละลายลิ่ม',''),w:s.ms,s:s.s,m:s.m,p:s.pre?1:0,i:s.ex.slice(0,4),v:s.nov.slice(0,2),x:s.trap||''});return;}
 const p=l.split('|');if(p.length!==3)throw new Error(l);k.c.push({n:p[0].replace(/ · (.+)$/,' ($1)'),w:p[1],i:p[2].split(/;\s*/)});});
for(const id in D){const s=new Map();if(D[id].c.length<3||D[id].c.length>10)bad.push(id+' หมวด '+D[id].c.length);D[id].c.forEach(c=>c.i.concat(c.v||[]).forEach(i=>{const x=i.toLowerCase();if(s.has(x))bad.push(id+' ซ้ำ '+i+': '+s.get(x)+' / '+c.n);s.set(x,c.n);
  const words=c.n.toLowerCase().split(/[^a-z0-9ก-๙₀-₉]+/).filter(w=>w.length>4);if(words.some(w=>x.includes(w)))bad.push(id+' เฉลยในตัว '+i+' ← '+c.n);if(!i)bad.push(id+' ว่าง');}));}
module.exports=D;if(require.main===module){console.log(Object.keys(D).length,Object.values(D).reduce((a,d)=>a+d.c.reduce((b,c)=>b+c.i.length+(c.v||[]).length,0),0));console.log(bad.join('\n'));}
