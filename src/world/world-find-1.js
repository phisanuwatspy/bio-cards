/* world-find-1 · "หาให้เจอ": แตะหาคำตอบในฉาก · ต้นฉบับ: src/world/
   FIND.open(บท,ฉาก) เล่นฉากเดียว · FIND.quick() สุ่ม 5 จุดจากทุกบท · FIND.home() แต่งหน้าแรก
   ข้อ = [สิ่งที่ให้หา, คำตอบ, คำอธิบาย, [สีของชิ้นส่วน], ขอบเขต(x,y,f)?]  รู้ว่าแตะโดนไหมจากสีพิกเซล จึงใช้ได้กับภาพที่ขยับ
   f = ตำแหน่งแนวตั้ง 0–1 ของภาพ · ผิด/ขอดูเฉลย → เข้าชุดทบทวน (RC.put) */
(function(){
"use strict";
const Q=window.WDQ||{};for(const id in window.WDS||{}){const w=WDS[id];if(w.s[0]&&w.s[0].q)Q[id]=w.s.map(q=>[q.z,...q.q]);}const NB=Object.keys(Q).length;

const LS={get(k,d){try{const v=localStorage.getItem(WORLD.pre+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(WORLD.pre+k,JSON.stringify(v))}catch(e){}}};
const day=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5)},$=(s,r)=>(r||document).querySelector(s);
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const red=()=>matchMedia("(prefers-reduced-motion: reduce)").matches||localStorage.getItem(WORLD.pre+"hp-motion")==="0";
const got=()=>LS.get("fg",{}),count=id=>{const g=got();return Q[id].filter((q,i)=>g[id+"-"+i]).length},name=(id,i)=>WORLD.W[id].s[i].n;

/* ---------- ภาพ ---------- */
function draw(c,id,i,k){const w=c.clientWidth,h=c.clientHeight,[X,Y]=Q[id][i][0],s=Math.min(w/2/X,h/2/Y);WORLD.still(c,id,i,{k,s});return s;}
const rgb=h=>[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4),16)];
/* แผนที่พิกเซลของชิ้นส่วน: 1 = ใช่ */
function mask(D,W,H,q,s,d,src){if(typeof q[3]==="string"){const t=WORLD.tagMask(src.c,src.id,src.i,{k:src.k,s},q[3]),m=new Uint8Array(W*H);let n=0;for(let p=0;p<m.length;p++)if(t[p*4]>127){m[p]=1;n++;}return{m,n};}const cs=q[3]&&q[3].map(rgb),r=q[4],m=new Uint8Array(W*H);let n=0;for(let y=0,p=0;y<H;y++)for(let x=0;x<W;x++,p++){if(cs){const o=p*4,a=D[o],b=D[o+1],c=D[o+2];let ok=0;for(const e of cs)if(Math.abs(a-e[0])<5&&Math.abs(b-e[1])<5&&Math.abs(c-e[2])<5){ok=1;break;}if(!ok)continue;}
  if(r&&!r((x-W/2)/d/s,(y-H/2)/d/s,y/H))continue;m[p]=1;n++;}return {m,n};}
const near=(M,W,H,x,y,R)=>{for(let b=Math.max(0,y-R|0);b<=Math.min(H-1,y+R);b++)for(let a=Math.max(0,x-R|0);a<=Math.min(W-1,x+R);a++)if(M[b*W+a]&&(a-x)**2+(b-y)**2<=R*R)return true;return false;};

/* ---------- เสียงสั้นตอนตอบ ---------- */
let ac=null;const snd=()=>LS.get("fg-snd",1);
function tone(fs,v,len){if(!snd())return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();fs.forEach((f,i)=>{const t=ac.currentTime+i*.07,o=ac.createOscillator(),g=ac.createGain();o.type="triangle";o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0005,t+len);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+len+.02);});}catch(e){}}

/* ---------- หน้าจอเกม ---------- */
const IC={x:'<path d="M6 6l12 12M18 6 6 18"/>',on:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',off:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5"/>',aim:'<circle cx="12" cy="12" r="7"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>'},svg=k=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+IC[k]+'</svg>';
const CSS=`#fg{position:fixed;inset:0;z-index:300;display:grid;grid-template-rows:auto auto minmax(0,1fr) auto;gap:12px;padding:calc(var(--st,env(safe-area-inset-top,0px)) + 12px) 16px calc(env(safe-area-inset-bottom,0px) + 14px);background:radial-gradient(120% 70% at 50% 0,#22336E,#0A1130 70%);color:#fff;font-family:"IBM Plex Sans Thai Looped",sans-serif}
#fg[hidden]{display:none}#fg>*{width:100%;max-width:760px;margin-inline:auto;min-width:0}#fg button{font:inherit;cursor:pointer;border:0;color:inherit}#fg button:focus-visible,.fg-go:focus-visible{outline:3px solid #FFCF4A;outline-offset:2px}
#fg svg,.fg-go svg,.wd-play svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}
.fg-h{display:flex;align-items:center;gap:10px}.fg-h button{display:grid;place-items:center;width:44px;height:44px;border-radius:14px;background:rgba(255,255,255,.12);flex:none}
.fg-p{display:flex;gap:6px;flex:1}.fg-p i{flex:1;height:8px;border-radius:4px;background:rgba(255,255,255,.2)}.fg-p i.fy{background:#FFCF4A}.fg-p i.fn{background:#8FA0CC}.fg-p i.fw{background:#fff}
.fg-c{min-width:64px;text-align:center;font-weight:700;color:#FFCF4A;font-size:16px}.fg-c.pop{animation:fgp .35s cubic-bezier(.2,1.6,.4,1)}@keyframes fgp{from{transform:scale(1.25)}}
.fg-q{display:grid;gap:2px}.fg-q small{font-size:14px;color:#C3CFEE}.fg-q b{font-size:22px;line-height:1.4;text-wrap:balance}
.fg-s{position:relative;border-radius:22px;overflow:hidden;box-shadow:0 0 0 2px rgba(255,255,255,.16);touch-action:manipulation;cursor:crosshair}.fg-s canvas{position:absolute;inset:0;width:100%;height:100%}.fg-s .fx{pointer-events:none}.fg-s.fn{animation:fgs .3s}@keyframes fgs{25%{transform:translateX(-7px)}60%{transform:translateX(6px)}}
.fg-s.fy{box-shadow:0 0 0 3px #FFCF4A}
.fg-f{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:center;min-height:104px}.fg-f p{margin:0;font-size:16px;line-height:1.5;color:#DCE4F8}.fg-f p b{display:block;font-size:19px;color:#fff}.fg-f p b.g{color:#FFCF4A}
.fg-b{display:grid;gap:8px}#fg .fg-b button{min-height:48px;padding:0 20px;border-radius:15px;background:rgba(255,255,255,.14);font-weight:600;white-space:nowrap}#fg .fg-b .pri{background:#FFCF4A;color:#1B2140;font-weight:700}
@media (max-height:520px){#fg{grid-template-columns:minmax(0,1fr) minmax(0,1.5fr);grid-template-rows:auto minmax(0,1fr) auto;column-gap:16px}.fg-h{grid-column:1}.fg-q{grid-column:1;align-content:center}.fg-s{grid-column:2;grid-row:1/4}.fg-f{grid-column:1;min-height:0;grid-template-columns:1fr}.fg-b{display:flex}.fg-q b{font-size:19px}#fg .fg-b button{padding:0 14px}}
@media (prefers-reduced-motion:reduce){.fg-c.pop,.fg-s.fn{animation:none}}
.fg-go{all:unset;box-sizing:border-box;position:relative;display:block;width:100%;height:112px;border-radius:22px;overflow:hidden;cursor:pointer;color:#fff;background:#0A1130;margin:0}.fg-go canvas{position:absolute;inset:0;width:100%;height:100%}.fg-go::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(7,11,32,.94),rgba(7,11,32,.8) 55%,rgba(7,11,32,.08) 88%)}
.fg-go>span{position:absolute;z-index:1;left:18px;top:50%;transform:translateY(-50%);right:88px;display:grid;gap:2px;font-size:14px;line-height:1.45;color:#D3DCF2}.fg-go b{font-size:20px;color:#fff}.fg-go>i{position:absolute;z-index:1;right:18px;top:50%;margin-top:-26px;width:52px;height:52px;border-radius:50%;display:grid;place-items:center;background:#FFCF4A;color:#1B2140;transition:transform .2s}.fg-go:hover>i{transform:scale(1.08)}.fg-go:active{transform:scale(.985)}
#home .card .ring{position:relative}#home .card .ring canvas{position:absolute;inset:6px;width:calc(100% - 12px);height:calc(100% - 12px);border-radius:50%;z-index:1}`;
let el=null,run=null,raf=0,last=0,fx=[];
function dom(){const s=document.createElement("style");s.textContent=CSS;document.head.appendChild(s);el=document.createElement("div");el.id="fg";el.hidden=true;el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");el.setAttribute("aria-label","หาให้เจอ");
  el.innerHTML='<div class="fg-h"><button type="button" class="fg-x" aria-label="ปิด">'+svg("x")+'</button><div class="fg-p"></div><div class="fg-c"></div><button type="button" class="fg-m"></button></div><div class="fg-q"><small></small><b></b></div><div class="fg-s"><canvas class="sc"></canvas><canvas class="fx"></canvas></div><div class="fg-f"><p aria-live="polite"></p><div class="fg-b"></div></div>';
  document.body.appendChild(el);$(".fg-x",el).onclick=close;$(".fg-m",el).onclick=()=>{LS.set("fg-snd",snd()?0:1);mute();};mute();$(".fg-s",el).addEventListener("pointerdown",tap);
  addEventListener("keydown",e=>{if(el.hidden)return;e.stopImmediatePropagation();if(e.key==="Escape")close();},true);addEventListener("hashchange",close);}
const mute=()=>{const b=$(".fg-m",el),t=snd()?"ปิดเสียง":"เปิดเสียง";b.innerHTML=svg(snd()?"on":"off");b.setAttribute("aria-label",t);b.title=t;};
const items=(id,i)=>Q[id][i].slice(1).map((q,n)=>({id,i,q,key:id+"-"+i+"-"+n}));
function open(id,i){start(mix(items(id,i)).slice(0,4),{id,i});}
function quick(){const all=mix(Object.keys(Q).flatMap(id=>Q[id].flatMap((s,i)=>items(id,i)))),L=[],used=new Set();for(const it of all){const k=it.id+it.i;if(!used.has(k)){used.add(k);L.push(it);if(L.length===5)break;}}start(L,{quick:1});}
function start(L,src){if(!el)dom();run={L,src,n:0,combo:0,best:0,xp:0,first:0,res:[]};el.hidden=false;$(".fg-c",el).textContent="";["home","study"].forEach(k=>{const e=document.getElementById(k);if(e)e.inert=true;});document.documentElement.style.overflow="hidden";ask();$(".fg-x",el).focus({preventScroll:true});cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);}
function close(){if(!el||el.hidden)return;el.hidden=true;run=null;cancelAnimationFrame(raf);["home","study"].forEach(k=>{const e=document.getElementById(k);if(e)e.inert=false;});document.documentElement.style.overflow="";home();}
const bar=()=>{$(".fg-p",el).innerHTML=run.L.map((x,i)=>'<i class="'+(run.res[i]!=null?(run.res[i]?"fy":"fn"):i===run.n?"fw":"")+'"></i>').join("");};
function btn(L){const b=$(".fg-b",el);b.innerHTML="";L.forEach(([t,f,p])=>{const e=document.createElement("button");e.type="button";e.textContent=t;if(p)e.className="pri";e.onclick=f;b.appendChild(e);});}
const say=h=>{$(".fg-f p",el).innerHTML=h;};
function ask(){const it=run.it=run.L[run.n];run.spot=null;run.miss=0;run.t0=performance.now();fx=[];bar();$(".fg-s",el).classList.remove("fy");$(".fg-q small",el).textContent="แตะในภาพ "+name(it.id,it.i);$(".fg-q b",el).textContent=it.q[0];say("");btn([["ดูเฉลย",()=>done(false)]]);last=0;}
function tap(e){if(!run)return;if(run.spot){if(!run.end&&performance.now()-run.t1>500)next();return;}const c=$(".sc",el),r=c.getBoundingClientRect(),W=c.width,H=c.height,d=W/r.width,x=(e.clientX-r.left)*d,y=(e.clientY-r.top)*d,D=c.getContext("2d").getImageData(0,0,W,H).data,it=run.it;
  const src={c,id:it.id,i:it.i,k:run.k},M=mask(D,W,H,it.q,run.s,d,src);/* เผื่อระยะนิ้วให้ แต่ถ้าแตะโดนชิ้นอื่นตรงๆ ถือว่าเลือกชิ้นนั้น (ยกเว้นพื้นหลังที่ใหญ่กว่ามาก) */
  const other=()=>!near(M.m,W,H,x,y,1.5*d)&&Q[it.id][it.i].slice(1).some(q=>{if(q===it.q||q[1]===it.q[1])return false;const m=mask(D,W,H,q,run.s,d,src);return m.n<M.n*6&&near(m.m,W,H,x,y,1);});
  if(near(M.m,W,H,x,y,(M.n<W*H*.004?22:e.pointerType==="mouse"?8:14)*d)&&!other()){run.at=[x/d,y/d];done(true,M);return;}
  run.miss++;run.combo=0;$(".fg-c",el).textContent="";tone([196],.12,.18);const s=$(".fg-s",el);s.classList.remove("fn");void s.offsetWidth;s.classList.add("fn");
  if(run.miss>1){done(false,M);return;}
  const o=Q[it.id][it.i].slice(1).find(q=>q!==it.q&&near(mask(D,W,H,q,run.s,d,src).m,W,H,x,y,3*d));say((o?"<b>ตรงนั้นคือ "+o[1]+"</b>":"<b>ยังไม่ใช่ตรงนั้น</b>")+"ลองได้อีก 1 ครั้ง");}
function done(ok,M){const it=run.it,c=$(".sc",el),W=c.width,H=c.height,d=W/c.clientWidth;M=M||mask(c.getContext("2d").getImageData(0,0,W,H).data,W,H,it.q,run.s,d,{c,id:it.id,i:it.i,k:run.k});spot(c,M,d);run.t1=performance.now();const first=ok&&!run.miss;run.res[run.n]=first;
  let pt=0;if(ok){run.combo++;run.best=Math.max(run.best,run.combo);if(first)run.first++;const dq=LS.get("fgq",{});if(dq[it.key]!==day()){pt=(first?5:2)+Math.min(5,run.combo-1);dq[it.key]=day();LS.set("fgq",dq);run.xp+=pt;}
    const b=[523,587,659,784,880][Math.min(4,run.combo-1)];tone([b,b*1.26,b*1.5],.13,.3);try{navigator.vibrate&&navigator.vibrate(18)}catch(e){}$(".fg-s",el).classList.add("fy");if(run.combo>1){const k=$(".fg-c",el);k.textContent="ติดกัน "+run.combo;k.classList.remove("pop");void k.offsetWidth;k.classList.add("pop");}
    if(!red()&&run.at)for(let i=0;i<30;i++){const a=Math.random()*6.28,v=70+Math.random()*190;fx.push({x:run.at[0],y:run.at[1],vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,r:2+Math.random()*4,c:["#FFCF4A","#fff","#8FD6FF"][i%3],t:0});}
    if(pt)fx.push({x:run.at[0],y:run.at[1]-14,vx:0,vy:-46,tx:"+"+pt+" XP",t:0});}
  else{run.combo=0;$(".fg-c",el).textContent="";}
  if(window.RC)RC.put({q:it.q[0]+" คืออะไร",a:it.q[1]+": "+it.q[2],c:it.id},first?"ok":"no");
  bar();say('<b class="'+(ok?"g":"")+'">'+(ok?"":"คำตอบคือ ")+it.q[1]+"</b>"+it.q[2]);btn([[run.n+1<run.L.length?"ต่อไป":"ดูผล",next,1]]);$(".fg-b button",el).focus({preventScroll:true});}
/* หรี่ภาพ แล้วให้ชิ้นส่วนที่ถูกสว่างมีขอบทอง */
function spot(c,M,d){const W=c.width,H=c.height,mk=()=>{const e=document.createElement("canvas");e.width=W;e.height=H;return e;},a=mk(),ag=a.getContext("2d"),I=ag.createImageData(W,H);for(let p=0;p<M.m.length;p++)if(M.m[p])I.data[p*4+3]=255;ag.putImageData(I,0,0);
  const gold=mk(),gg=gold.getContext("2d"),w=3*d;for(let i=0;i<12;i++)gg.drawImage(a,Math.cos(i/12*6.283)*w,Math.sin(i/12*6.283)*w);gg.globalCompositeOperation="source-in";gg.fillStyle="#FFCF4A";gg.fillRect(0,0,W,H);
  const part=mk(),pg=part.getContext("2d");pg.drawImage(a,0,0);pg.globalCompositeOperation="source-in";pg.drawImage(c,0,0);const dim=mk(),dg=dim.getContext("2d");dg.drawImage(c,0,0);dg.fillStyle="rgba(6,9,28,.66)";dg.fillRect(0,0,W,H);run.spot={dim,gold,part,n:M.n};}
function next(){if(!run||!run.spot)return;run.at=null;run.n++;if(run.n<run.L.length){ask();return;}end();}
function end(){run.end=1;run.spot=null;fx=[];const s=run.src,all=run.first===run.L.length,g=got();$(".fg-s",el).classList.toggle("fy",all);if(!s.quick){const k=s.id+"-"+s.i;g[k]=Math.max(g[k]||0,all?2:1);LS.set("fg",g);}
  if(run.xp){const ev=LS.get("xplog",[]);ev.push({t:Date.now(),k:"find",c:s.id||run.it.id,x:run.xp});LS.set("xplog",ev.slice(-400));try{window.__xpRefresh&&__xpRefresh()}catch(e){}}
  tone(all?[523,659,784,1047]:[523,659],.13,.35);if(all&&!red()){const c=$(".sc",el);for(let i=0;i<60;i++)fx.push({x:c.clientWidth*Math.random(),y:-10-Math.random()*60,vx:(Math.random()-.5)*50,vy:60+Math.random()*120,r:2+Math.random()*4,c:["#FFCF4A","#fff","#8FD6FF","#FF9DB5"][i%4],t:-.6});}
  $(".fg-q small",el).textContent=s.quick?"สุ่มจาก "+NB+" บท":name(s.id,s.i);$(".fg-q b",el).textContent=all?"เจอครบในครั้งแรกทุกจุด":s.quick?"จบรอบแล้ว":"เก็บภาพนี้แล้ว";
  say("<b>เจอในครั้งแรก "+run.first+" / "+run.L.length+"</b>"+(run.xp?"ได้ "+run.xp+" XP":run.res.some(x=>!x)?"จุดที่พลาดจะกลับมาในชุดทบทวน":"วันนี้รับ XP จากจุดเหล่านี้แล้ว")+(s.quick?"":", เก็บภาพบทนี้ได้ "+count(s.id)+" / "+Q[s.id].length));
  let nx=null;if(!s.quick)for(let j=1;j<Q[s.id].length;j++){const i=(s.i+j)%Q[s.id].length;if(!g[s.id+"-"+i]){nx=i;break;}}
  btn([s.quick?["อีกรอบ",quick,1]:nx!=null?["ภาพต่อไป",()=>open(s.id,nx),1]:["สุ่มทุกบท",quick,1],[s.quick?"กลับ":"กลับไปเรียน",close]]);}
function loop(t){if(!run)return;raf=requestAnimationFrame(loop);const c=$(".sc",el),f=$(".fx",el),w=c.clientWidth,h=c.clientHeight,k=red()?1.2:t/1000,dt=Math.min(.05,(t-(loop.p||t))/1000);loop.p=t;
  if(run.spot){const g=c.getContext("2d"),a=Math.min(1,(t-run.t1)/220);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(run.spot.dim,0,0);g.globalAlpha=red()?1:a*(.72+Math.sin(t/260)*.28);g.drawImage(run.spot.gold,0,0);g.globalAlpha=1;g.drawImage(run.spot.part,0,0);}
  else if(t-last>33){last=t;run.k=k;run.s=draw(c,run.it.id,run.it.i,k);}
  const d=Math.min(2,devicePixelRatio||1);if(f.width!==Math.round(w*d)||f.height!==Math.round(h*d)){f.width=Math.round(w*d);f.height=Math.round(h*d);}const g=f.getContext("2d");g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);
  fx=fx.filter(p=>p.t<.9);for(const p of fx){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;g.globalAlpha=Math.max(0,Math.min(1,1-p.t/.9));if(p.tx){g.font='700 22px "IBM Plex Sans Thai Looped",sans-serif';g.textAlign="center";g.lineWidth=5;g.strokeStyle="#0A1130";g.fillStyle="#FFCF4A";const x=Math.max(44,Math.min(w-44,p.x)),y=Math.max(28,p.y);g.strokeText(p.tx,x,y);g.fillText(p.tx,x,y);}else{p.vy+=260*dt;g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fill();}}g.globalAlpha=1;}

/* ---------- หน้าแรก ---------- */
const COV=window.WDC||{};for(const id in Q)if(!COV[id]){const i=WDS[id].cv||0,z=Q[id][i][0];COV[id]=[i,Math.min(...z)*.98];}const IDS=Object.keys(Q),GO=[IDS[IDS.length-1],0];if(window.WDC)GO[1]=5;let hr=0,hl=0;
function home(){const H=document.getElementById("home"),G=document.getElementById("grid");if(!H||H.hidden||!G)return;if(!el)dom();
  [...G.querySelectorAll(".card:not(.map)")].forEach((c,n)=>{const id=IDS[n];if(!id)return;const r=$(".ring",c),m=$(".meta",c);if(!$("canvas",r)){const v=document.createElement("canvas");v.dataset.id=id;v.setAttribute("aria-hidden","true");r.appendChild(v);}let s=$(".fg-n",c);if(!s&&m){s=document.createElement("span");s.className="fg-n";m.appendChild(s);}if(s)s.textContent="เก็บภาพ "+count(id)+" / "+Q[id].length;});
  if(!$("#fgq")){const b=document.createElement("button");b.type="button";b.id="fgq";b.className="fg-go";b.innerHTML='<canvas aria-hidden="true"></canvas><span><b>หาให้เจอ</b>สุ่ม 5 จุดจาก '+NB+' บท แตะให้ถูกที่</span><i>'+svg("aim")+'</i>';b.onclick=quick;const g=G.closest("section")||G;let at=G.previousElementSibling||G;at.parentNode.insertBefore(b,at);}
  cancelAnimationFrame(hr);hr=requestAnimationFrame(hloop);}
function hloop(t){const H=document.getElementById("home");if(H.hidden||document.hidden||run)return;const st=red();if(st||t-hl>50){hl=t;const k=st?1.2:t/1000;H.querySelectorAll(".ring canvas").forEach(c=>{const r=c.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const id=c.dataset.id,[i,z]=COV[id],s=c.clientWidth/2/z;WORLD.still(c,id,i,{k,s,deco:1});});const q=$("#fgq canvas");if(q&&q.clientWidth){const z=Q[GO[0]][GO[1]][0];WORLD.still(q,GO[0],GO[1],{k,s:window.WDC?62:Math.min(60/z[1],150/z[0])*1.15,cx:q.clientWidth*.7,deco:1});};}
  if(!st)hr=requestAnimationFrame(hloop);}
document.addEventListener("visibilitychange",()=>{if(!document.hidden){home();if(run)raf=requestAnimationFrame(loop);}});
window.FIND={open,quick,home,close,Q,mask,near,draw,dbg:()=>run};
})();
