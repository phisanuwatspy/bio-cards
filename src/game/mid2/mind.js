/* jsc: สร้าง mm-data จากหัวข้อ Explore + สรุปกันตาย ของแต่ละบท */
var window=this,OUT={};const cl=t=>String(t||"").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();
for(let n=10;n<20;n++){const id="c"+n;window.CRD=undefined;window.CH=undefined;load("ap-mid2/"+id+"-1.js");const C=window.CH,used={};
 const rng=s=>{const o=new Set();(cl(s).match(/\d+(?:[–-]\d+)?/g)||[]).forEach(x=>{const p=x.split(/[–-]/).map(Number);for(let i=p[0];i<=(p[1]||p[0]);i++)o.add(i)});return o;};
 const T=C.topics.map(t=>{const g=[],add=(name,L)=>{L=L.filter(x=>x[0]&&x[1]);for(let i=0;i<L.length;i+=6)if(L.length)g.push([name+(i?" (ต่อ)":""),L.slice(i,i+6)]);};
  t.b.forEach(b=>{const nm=cl(b.t);if(b.k==="tbl")add(nm,b.r.map(r=>[cl(r[0]),r.length>2&&b.h&&b.h.length===r.length&&r.length===3&&cl(b.h[1]).length<16&&!/^(ผล|ตำแหน่ง|พบ|หน้าที่)/.test(b.h[1])?cl(b.h[1])+": "+cl(r[1])+" · "+cl(b.h[2])+": "+cl(r[2]):r.slice(1).map(cl).filter(Boolean).join(" · ")]));
   else if(b.k==="tap"||b.k==="flow")add(nm.replace(/^ดูทีละขั้น$/,"ลำดับ"),b.s.map(r=>[cl(r[0]),cl(r[1])]));
   else if(b.k==="sort")add(nm.replace(/^เรียง/,"ลำดับ"),b.s.map((x,i)=>["ขั้น "+(i+1),cl(x)]));
   else if(b.k==="cls")add(nm,b.c.map(c=>[cl(c[1]),b.s.filter(x=>x[1]===c[0]).map(x=>cl(x[0])).join(" · ")]));
   else if(b.k==="warn"||b.k==="an")add(b.k==="warn"?"ข้อควรรู้":"จำง่าย",[[b.k==="warn"?"ระวัง":"นึกภาพ",cl(b.b)]]);});
  return {t:cl(t.t),s:cl(t.src).replace(/^ที่มา: ?/,""),g,r:rng(t.src)};});
 const all=T.map(t=>JSON.stringify(t.g)).join("");
 (window.CRD&&(window.CRD[id]||window.CRD).g||[]).forEach(G=>G.i.forEach(r=>{const cue=cl(r[1]),ans=cl(r[2]);if(!cue||all.includes(cue+'","'))return;const s=rng(r[3]);let best=null,bv=0;T.forEach(t=>{let v=0;s.forEach(x=>{if(t.r.has(x))v++});if(v>bv){bv=v;best=t}});if(!best)return;(best.x=best.x||[]).push([cue,ans]);}));
 OUT[id]={root:C.title,b:T.map(t=>{if(t.x){for(let i=0;i<t.x.length;i+=6)t.g.push(["ต้องจำ"+(i?" (ต่อ)":""),t.x.slice(i,i+6)]);}return [t.t,t.s,t.g];})};
}
let s="/* Mind map data · A&P Mid 2 (บท 10–19) · สร้างจากเนื้อหาในบทด้วย src/game/mid2/mind.js */\nwindow.MM=window.MM||{};\n";for(const k in OUT)s+="MM."+k+"="+JSON.stringify(OUT[k])+";\n";
if(typeof arguments!=="undefined"&&arguments[0]==="stat"){for(const k in OUT){let L=0,mx=0,mt="";OUT[k].b.forEach(b=>b[2].forEach(g=>g[1].forEach(l=>{L++;if(l[1].length>mx){mx=l[1].length;mt=l[1]}})));print(k,OUT[k].b.length+" หัวข้อ",L+" ใบ","ยาวสุด "+mx,mt.slice(0,150));}}else print(s);
