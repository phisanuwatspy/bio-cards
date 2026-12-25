/* jsc src/game/simtest.js -- <app>… : ทุกภารกิจต้องไม่ผ่านตั้งแต่เริ่ม และผ่านได้ด้วยค่าทดสอบ */
var window=this,bad=0;
load("src/game/sim-kit.js");
for(const app of arguments){window.SIMS={};load("src/game/sims/"+app+".js");const ids=Object.keys(SIMS);let n=0;
 for(const id of ids){const sp=SIMS[id],h=SIMH,err=m=>{bad++;print("✗ "+app+" "+id+" "+m)};
  const fresh=()=>{const s={t:0};sp.ctl.forEach(c=>s[c.k]=c.v);return s;};
  const run=(s,sec,m)=>{let o,held=0,ok=false;for(let i=0;i<sec*30;i++){s.t+=1/30;o=sp.calc?sp.calc(s,1/30,h)||{}:{};if(m){if(m[1](s,o)){held+=1/30;if(held>=(m[3]||.6)){ok=true;break;}}else held=0;}if(i%15===0){const v=sp.view(h,s,o)+JSON.stringify(sp.pills(s,o));if(/NaN|undefined|Infinity/.test(v))return err("ค่าผิดในภาพ: "+v.match(/.{30}(NaN|undefined|Infinity).{10}/)[0]);}}return ok;};
  try{
   if(sp.ctl.some(c=>c.k==="t"))err("ห้ามใช้ชื่อปุ่ม t");
   if(sp.missions.length!==3)err("missions "+sp.missions.length);
   sp.missions.forEach((m,i)=>{const s=fresh();if(run(s,6,m))err("ภารกิจ "+(i+1)+" ผ่านเองตั้งแต่เริ่ม");
    const q=fresh();run(q,1);for(const seq of [].concat(m[2]))for(const k in seq){if(k==="_w"){run(q,seq[k]);continue;}const c=sp.ctl.find(c=>c.k===k);if(!c){err("ไม่มีปุ่ม "+k);continue;}
      const v=seq[k];if(c.y==="r"&&(v<c.a||v>c.b))err("ค่าเกินช่วง "+k);if(c.y==="k"&&!(v in c.o))err("ตัวเลือก "+k+"="+v);
      if(c.y==="b")for(let j=0;j<v;j++){q[k]++;if(sp.on)sp.on(q,k);run(q,.3);}else{q[k]=v;if(sp.on)sp.on(q,k);}}
    if(!run(q,25,m))err("ภารกิจ "+(i+1)+" ผ่านไม่ได้: "+JSON.stringify(q,(k,v)=>Array.isArray(v)&&v.length>9?undefined:v).slice(0,260));else n++;});
   /* กวาดค่าปุ่มทั้งหมด */
   sp.ctl.forEach(c=>{const V=c.y==="r"?[c.a,c.b]:c.y==="k"?Object.keys(c.o):c.y==="g"?[true,false]:[1];V.forEach(v=>{const s=fresh();s[c.k]=v;if(sp.on)sp.on(s,c.k);run(s,3);});});
  }catch(e){err("error "+e+" "+(e.line||""));}}
 print(app+": "+ids.length+" sim · ภารกิจผ่าน "+n);}
print(bad?"พบปัญหา "+bad:"ผ่านทั้งหมด");
