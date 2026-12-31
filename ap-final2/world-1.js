/* world-1 · โลกของบทเรียน: ฉากประจำหัวข้อ บอกว่าอยู่ส่วนไหนของร่างกาย (บท 26 วาดในไฟล์นี้ บท 27–29 อยู่ใน world-scenes-1.js) · ต้นฉบับ: src/world/
   ไม่มีภาพเปิด ไม่มีซูมคั่น: เปลี่ยนหัวข้อแล้วฉากเปลี่ยนทันที ไม่บังและไม่หน่วงการใช้งาน
   WORLD.init({J,ls,cur,tab,frames,locked,pre})  ผูกกับหน้ารวม
   ภาพทุกชั้นเป็นภาพร่างช่วยจำตำแหน่ง ไม่ใช่ภาพตามสัดส่วนจริง */
(function(){
"use strict";
const TAU=Math.PI*2,cl=(x,a,b)=>x<a?a:x>b?b:x,sm=(x,a,b)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)},lerp=(a,b,t)=>a+(b-a)*t;
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const PAL={
  dark:{bg:"#0A1130",bg2:"#1B2A5E",b1:"#F3E0BC",b2:"#DDBB85",b3:"#A87A40",b4:"#5B3E1E",line:"rgba(74,46,18,.55)",mar:"#E8A73C",hole:"#3A1D1A",lit:"#FFCF4A",dust:"#FFE7B8",fluid:"#17384A",cell:"#8FD6E8",nuc:"#3B6FB5",body:"rgba(140,170,255,.13)"},
  light:{bg:"#F2F5FA",bg2:"#E3EAF6",b1:"#E8D3AC",b2:"#D8BB8A",b3:"#B58B52",b4:"#8A6433",line:"rgba(110,74,32,.38)",mar:"#E9B65C",hole:"#8C5A4C",lit:"#C98A12",dust:"#C9A468",fluid:"#A9CBD6",cell:"#5FAFC6",nuc:"#2F62AE",body:"rgba(60,90,160,.10)"}};

/* ---------- ภาพแต่ละชั้น: หน่วยท้องถิ่น จุดกลาง (0,0) ขอบราว 1 ---------- */
const P=(f)=>{const p=new Path2D();f(p);return p};
const FEM=P(p=>{ // femur: head ซ้ายบน, trochanter ขวาบน, condyles ล่าง
  p.moveTo(-.075,-.5);p.bezierCurveTo(-.09,-.62,-.16,-.68,-.22,-.72);p.bezierCurveTo(-.36,-.72,-.38,-.95,-.23,-.96);p.bezierCurveTo(-.11,-.96,-.09,-.86,-.06,-.8);
  p.bezierCurveTo(0,-.8,.03,-.92,.11,-.9);p.bezierCurveTo(.2,-.86,.17,-.7,.12,-.56);p.bezierCurveTo(.1,-.3,.1,.3,.12,.52);p.bezierCurveTo(.15,.66,.24,.72,.24,.83);
  p.bezierCurveTo(.23,.97,.06,.98,.02,.89);p.bezierCurveTo(-.03,.98,-.22,.97,-.23,.83);p.bezierCurveTo(-.23,.72,-.13,.66,-.1,.52);p.bezierCurveTo(-.08,.3,-.08,-.3,-.075,-.5);p.closePath();});
const CAV=P(p=>{p.moveTo(-.028,-.44);p.bezierCurveTo(-.032,-.2,-.032,.2,-.04,.45);p.bezierCurveTo(-.02,.52,.03,.52,.05,.45);p.bezierCurveTo(.04,.2,.04,-.2,.052,-.44);p.bezierCurveTo(.04,-.52,-.02,-.52,-.028,-.44);});
const TRAB=P(p=>{seed=11;const blob=(cx,cy,rx,ry,n)=>{for(let i=0;i<n;i++){const a=rnd()*TAU,r=Math.sqrt(rnd()),x=cx+Math.cos(a)*r*rx,y=cy+Math.sin(a)*r*ry,s=.012+rnd()*.016;p.moveTo(x+s,y);p.ellipse(x,y,s,s*(.6+rnd()*.5),rnd()*3,0,TAU);}};blob(-.22,-.84,.1,.09,38);blob(.08,-.74,.07,.12,30);blob(-.05,-.66,.08,.08,18);blob(0,.74,.15,.13,70);});
const HEX=(()=>{const o=[];seed=5;const d=.92;for(let r=-5;r<=5;r++)for(let c=-6;c<=6;c++){const x=(c+(r&1?.5:0))*d,y=r*d*.866,c0=!r&&!c;if(Math.hypot(x,y)<4.6)o.push({x:x+(c0?0:(rnd()-.5)*.1),y:y+(c0?0:(rnd()-.5)*.1),r:c0?.44:.38+rnd()*.07,a:rnd()*3,q:c0?1:.93+rnd()*.12});}return o})();
const RING=[1,.86,.72,.58,.44,.31],CANAL=.19,LR=[.86,.72,.58,.44];
const LAC=(()=>{const o=[];seed=21;LR.forEach((r,k)=>{const n=[13,11,8,6][k];for(let i=0;i<n;i++)o.push({a:-.62+i/n*TAU+(i?(rnd()-.5)*.14:0),r,k,m:k===1&&!i});});return o})();
const FA=-.62,F3=[Math.cos(FA)*.72,Math.sin(FA)*.72];
const CANA=P(p=>{seed=31;for(let i=0;i<150;i++){const a=i/150*TAU,b=(rnd()-.5)*.09;let r=CANAL+.015;const e=.9+rnd()*.07;p.moveTo(Math.cos(a)*r,Math.sin(a)*r);for(let k=1;k<=6;k++){const q=lerp(r,e,k/6),z=a+Math.sin(k*1.7+i)*.022+b*k/6;p.lineTo(Math.cos(z)*q,Math.sin(z)*q);}}});
const FIB=P(p=>{seed=41;for(let i=-34;i<=34;i++){const y=i*.13+(rnd()-.5)*.05;p.moveTo(-4.5,y);for(let x=-4.5;x<4.5;x+=.9)p.quadraticCurveTo(x+.45,y+(rnd()-.5)*.09,x+.9,y+(rnd()-.5)*.02);}});
const ARMS=(()=>{const o=[];seed=52;for(let i=0;i<16;i++){const a=i/16*TAU+(rnd()-.5)*.18,c=Math.cos(a),s=Math.sin(a),x0=c*.5,y0=s*.2,L=1.5+rnd()*2.6,q=[];for(let k=0;k<=5;k++){const t=k/5;q.push([x0+c*L*t+(k?(rnd()-.5)*.16:0),y0+s*L*t*1.05+(k?(rnd()-.5)*.16:0)]);}o.push(q);}return o})();
const wire=(g,q)=>{g.moveTo(q[0][0],q[0][1]);for(let i=1;i<q.length-1;i++)g.quadraticCurveTo(q[i][0],q[i][1],(q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2);g.lineTo(q[q.length-1][0],q[q.length-1][1]);};

const FC=[-.125,.215],FS=.215;   // ตำแหน่งและขนาด femur บนโครงกระดูก
function L0(g,c,t,o){const lit=o.lit||[],B=i=>lit[i]?c.lit:c.b1,ln=(w,i,f)=>{g.beginPath();f();g.lineWidth=w;g.strokeStyle=B(i);g.stroke();};
  g.lineCap=g.lineJoin="round";
  g.strokeStyle=c.body;g.fillStyle=c.body;g.beginPath();g.ellipse(0,-.83,.105,.135,0,0,TAU);g.fill(); // เงาร่างกาย
  g.beginPath();g.moveTo(-.05,-.7);g.bezierCurveTo(-.08,-.62,-.25,-.64,-.28,-.54);g.bezierCurveTo(-.33,-.3,-.38,-.05,-.43,.12);g.lineTo(-.36,.14);g.bezierCurveTo(-.3,-.05,-.25,-.2,-.22,-.36);g.bezierCurveTo(-.19,-.18,-.2,-.08,-.23,.03);g.bezierCurveTo(-.24,.35,-.2,.6,-.17,.93);g.lineTo(-.06,.93);g.bezierCurveTo(-.05,.6,-.03,.35,0,.12);g.bezierCurveTo(.03,.35,.05,.6,.06,.93);g.lineTo(.17,.93);g.bezierCurveTo(.2,.6,.24,.35,.23,.03);g.bezierCurveTo(.2,-.08,.19,-.18,.22,-.36);g.bezierCurveTo(.25,-.2,.3,-.05,.36,.14);g.lineTo(.43,.12);g.bezierCurveTo(.38,-.05,.33,-.3,.28,-.54);g.bezierCurveTo(.25,-.64,.08,-.62,.05,-.7);g.closePath();g.fill();
  g.fillStyle=B(0);g.beginPath();g.ellipse(0,-.855,.076,.088,0,0,TAU);g.fill();g.beginPath();g.moveTo(-.05,-.8);g.quadraticCurveTo(-.045,-.735,0,-.728);g.quadraticCurveTo(.045,-.735,.05,-.8);g.fill(); // skull
  g.fillStyle=c.bg;g.beginPath();g.ellipse(-.029,-.845,.017,.019,0,0,TAU);g.ellipse(.029,-.845,.017,.019,0,0,TAU);g.fill();g.beginPath();g.moveTo(0,-.822);g.lineTo(-.01,-.8);g.lineTo(.01,-.8);g.fill();
  for(let i=0;i<22;i++){const y=-.705+i*.0335,w=.017+i*.0009;g.fillStyle=B(1);g.beginPath();g.ellipse(0,y,w,.0125,0,0,TAU);g.fill();} // spine
  for(let s=-1;s<2;s+=2){for(let i=0;i<8;i++){const y=-.58+i*.04,w=[.1,.13,.15,.16,.165,.162,.15,.125][i];ln(.0115,1,()=>{g.moveTo(s*.012,y-.012);g.bezierCurveTo(s*w,y-.045,s*w*1.25,y+.03,s*(i<6?.03:.085),y+.058);});}
    ln(.014,1,()=>{g.moveTo(s*.018,-.615);g.quadraticCurveTo(s*.12,-.655,s*.215,-.62);});
    g.lineCap="round";
    ln(.026,2,()=>{g.moveTo(s*.232,-.585);g.lineTo(s*.283,-.29);});ln(.014,2,()=>{g.moveTo(s*.292,-.262);g.lineTo(s*.35,-.015);});ln(.014,2,()=>{g.moveTo(s*.27,-.262);g.lineTo(s*.328,-.008);});
    for(let k=0;k<4;k++)ln(.0085,2,()=>{g.moveTo(s*(.338+k*.009),.012);g.lineTo(s*(.352+k*.018),.09+(k%3?.012:0));});
    g.fillStyle=B(3);g.beginPath();g.moveTo(s*.012,.03);g.bezierCurveTo(s*.06,-.05,s*.17,-.075,s*.175,-.02);g.bezierCurveTo(s*.17,.04,s*.11,.05,s*.09,.1);g.bezierCurveTo(s*.05,.115,s*.02,.1,s*.012,.03);g.fill();
    g.save();g.translate(s*-FC[0],FC[1]);g.scale(-s*FS,FS);g.fillStyle=B(3);g.fill(FEM);if(s<0&&t>.02){g.globalAlpha*=sm(t,.02,.3);g.fillStyle=c.lit;g.fill(FEM);}g.restore();
    ln(.024,4,()=>{g.moveTo(s*.118,.46);g.lineTo(s*.108,.825);});ln(.011,4,()=>{g.moveTo(s*.145,.475);g.lineTo(s*.135,.82);});
    g.fillStyle=B(4);g.beginPath();g.ellipse(s*.12,.428,.018,.018,0,0,TAU);g.fill();ln(.022,4,()=>{g.moveTo(s*.112,.86);g.lineTo(s*.165,.9);});}
  ln(.016,1,()=>{g.moveTo(0,-.6);g.lineTo(0,-.42);});}
function L1(g,c){g.fillStyle=c.b1;g.fill(FEM);g.lineWidth=.008;g.strokeStyle=c.b3;g.stroke(FEM);
  g.fillStyle=c.b3;g.globalAlpha*=.75;g.fill(TRAB);g.globalAlpha/=.75;g.fillStyle=c.mar;g.fill(CAV);g.lineWidth=.006;g.strokeStyle=c.b3;g.stroke(CAV);
  g.lineWidth=.0035;g.strokeStyle=c.line;g.beginPath();for(const x of[-.062,-.05,.066,.078,.09]){g.moveTo(x,-.42);g.lineTo(x*1.03,.42);}g.stroke();}
function osteon(g,c,r,det){for(let i=0;i<RING.length;i++){g.beginPath();g.arc(0,0,r*RING[i],0,TAU);g.fillStyle=i%2?c.b2:c.b1;g.fill();if(det||!i){g.lineWidth=r*(i?.008:.026);g.strokeStyle=i?c.line:c.b3;g.stroke();}}
  g.beginPath();g.arc(0,0,r*CANAL,0,TAU);g.fillStyle=c.hole;g.fill();}
function L2(g,c){g.fillStyle=c.b3;g.fillRect(-6,-6,12,12);g.lineWidth=.012;g.strokeStyle=c.line;g.beginPath();for(let i=-20;i<20;i++){g.moveTo(-5,i*.24);g.quadraticCurveTo(0,i*.24+.3,5,i*.24);}g.stroke();
  for(const o of HEX){g.save();g.translate(o.x,o.y);g.rotate(o.a);g.scale(1,o.q);osteon(g,c,o.r,true);
    g.fillStyle=c.b4;g.beginPath();for(let k=0;k<LAC.length;k+=2){const l=LAC[k],x=Math.cos(l.a)*l.r*o.r,y=Math.sin(l.a)*l.r*o.r;g.moveTo(x,y);g.ellipse(x,y,.013,.006,l.a+Math.PI/2,0,TAU);}g.fill();g.restore();}}
function L3(g,c,t){osteon(g,c,1,true);g.lineWidth=.0045;g.strokeStyle=c.line;g.stroke(CANA);
  g.fillStyle="#D9453F";g.beginPath();g.arc(-.055,-.03,.068,0,TAU);g.fill();g.fillStyle="#4F79D8";g.beginPath();g.arc(.072,.03,.06,0,TAU);g.fill();g.fillStyle="#F2C94C";g.beginPath();g.arc(-.01,.1,.032,0,TAU);g.fill();
  for(const l of LAC){g.save();g.translate(Math.cos(l.a)*l.r,Math.sin(l.a)*l.r);g.rotate(l.a+Math.PI/2);g.fillStyle=c.b4;g.beginPath();g.ellipse(0,0,.05,.021,0,0,TAU);g.fill();g.fillStyle=c.cell;g.beginPath();g.ellipse(0,0,.034,.012,0,0,TAU);g.fill();g.restore();}}
function L4(g,c,t,o){const k=o.k||0;g.fillStyle=c.b2;g.fillRect(-6,-6,12,12);g.lineWidth=.02;g.strokeStyle=c.line;g.globalAlpha*=.6;g.stroke(FIB);g.globalAlpha/=.6;
  g.lineCap="round";const w=1+Math.sin(k*1.1)*.03;
  g.beginPath();ARMS.forEach(q=>wire(g,q));g.lineWidth=.1;g.strokeStyle=c.fluid;g.stroke();
  g.fillStyle=c.fluid;g.beginPath();g.ellipse(0,0,.93,.42,0,0,TAU);g.fill();g.lineWidth=.02;g.strokeStyle=c.b3;g.stroke();
  g.beginPath();ARMS.forEach(q=>wire(g,q));g.lineWidth=.046;g.strokeStyle=c.cell;g.stroke();
  g.save();g.scale(w,1/w);g.fillStyle=c.cell;g.beginPath();g.ellipse(0,0,.74,.29,0,0,TAU);g.fill();g.fillStyle=c.nuc;g.beginPath();g.ellipse(-.06,0,.25,.17,0,0,TAU);g.fill();g.fillStyle="rgba(255,255,255,.35)";g.beginPath();g.arc(-.1,-.04,.05,0,TAU);g.fill();g.restore();}

/* ชั้น: [วาด, จุดที่จะซูมเข้า, ขนาดของชั้นถัดไปเมื่อเทียบกับชั้นนี้, มุมหมุนของชั้น] */
const LV=[[L0,FC,FS,0],[L1,[.078,.02],.02,0],[L2,[0,0],.44,0],[L3,F3,.055,0],[L4,[0,0],1,FA+Math.PI/2]];
const NAME=[["Skeletal system","โครงร่างทั้งร่างกาย"],["Long bone","กระดูกยาว เช่น femur"],["Compact bone","เนื้อกระดูกแน่น ชั้นนอกของกระดูก"],["Osteon","lamellae ซ้อนเป็นวงรอบ central canal"],["Osteocyte","เซลล์กระดูกที่อยู่ใน lacuna"]];
const W={c26:{lab:[0,4,3,1,1,1,3,0,0],tutor:[0,4,3,1,1,1,3],s:NAME.map(n=>({n:n[0],th:n[1]}))}};
Object.assign(W,window.WDS||{});   // หัวข้อไหนอยู่ชั้นไหน

const DUST=(()=>{seed=77;return [...Array(46)].map(()=>[rnd()*2-1,rnd()*2-1,rnd(),rnd()])})();
function paint(cv,z,o){const g=cv.getContext("2d"),d=Math.min(cv.id==="wd"?1.5:2,window.devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
  if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d);}
  const c=o.pal,k=o.k||0;g.setTransform(d,0,0,d,0,0);g.globalAlpha=1;const G=g.createRadialGradient(w/2,h*.45,0,w/2,h*.45,Math.max(w,h)*.7);G.addColorStop(0,c.bg2);G.addColorStop(1,c.bg);g.fillStyle=G;g.fillRect(0,0,w,h);
  const base=o.base||Math.min(w*.78,h*.46),cx=o.cx==null?w/2:o.cx;
  for(let i=0;i<LV.length;i++){const t=z-i;if(t<-.62||t>1.45)continue;const [f,F,r,rot]=LV[i];let s,x=0,y=0;
    if(t>=0||!i){const e=Math.pow(r,-t),q=r===1?0:(1-Math.pow(r,t))/(1-r);s=base*e;x=-F[0]*q*s;y=-F[1]*q*s;}
    else{const [,Fp,rp]=LV[i-1],tp=t+1,e=Math.pow(rp,-tp),q=(1-Math.pow(rp,tp))/(1-rp);s=base*e*rp;x=(Fp[0]-Fp[0]*q)*base*e;y=(Fp[1]-Fp[1]*q)*base*e;}
    let a=t<0&&i?sm(t,-.62,-.3):1;if(t>1)a*=1-sm(t,1.05,1.45);if(!i)a*=1-sm(t,.8,1.1);if(a<=.01)continue;
    g.save();g.translate(cx+x+Math.sin(k*.31)*4,h/2+y+Math.cos(k*.23)*4);g.scale(s,s);
    if(i&&t<0){const cr=lerp(1,4.6,sm(t,-.42,-.02));if(cr<4.5){g.beginPath();g.arc(0,0,cr,0,TAU);g.globalAlpha=a*.8*(1-sm(cr,2,4.4));g.lineWidth=.03;g.strokeStyle=c.lit;g.stroke();g.clip();}}
    g.globalAlpha=a;if(rot)g.rotate(rot*(i===4?1-sm(t,-.5,0)*.86:1));f(g,c,t,o);g.restore();}
  const e=Math.pow(3,(z%1+1)%1);g.fillStyle=c.dust;for(const p of DUST){const m=(p[2]+k*.006*(p[3]+.3)+z*.9)%1,q=.15+m*1.1;g.globalAlpha=Math.sin(m*Math.PI)*.5;g.beginPath();g.arc(w/2+p[0]*w*q,h/2+p[1]*h*q,.7+p[3]*1.9*q,0,TAU);g.fill();}
  g.globalAlpha=1;if(o.vig){const V=g.createRadialGradient(w/2,h/2,Math.min(w,h)*.35,w/2,h/2,Math.max(w,h)*.72);V.addColorStop(0,"rgba(6,9,28,0)");V.addColorStop(1,"rgba(6,9,28,.72)");g.fillStyle=V;g.fillRect(0,0,w,h);}}

/* แผนที่ชิ้นส่วน: วาดฉากซ้ำแบบขาวดำ ชิ้นที่ g.tag ตรง = ขาว สีโปร่งไม่บัง */
function tagMask(cv,q,o,tag){const c=document.createElement("canvas"),P=CanvasRenderingContext2D.prototype,g=c.getContext("2d",{willReadFrequently:true}),F=Object.getOwnPropertyDescriptor(P,"fillStyle"),R=Object.getOwnPropertyDescriptor(P,"strokeStyle"),want=tag.split(" ");c.width=cv.width;c.height=cv.height;let fv="#000",sv="#000";g.tag="";
  Object.defineProperty(g,"fillStyle",{get:()=>fv,set:v=>{fv=v}});Object.defineProperty(g,"strokeStyle",{get:()=>sv,set:v=>{sv=v}});const gh=v=>typeof v==="string"&&/^rgba\(.*,\s*0?\.[0-4]\d*\)$/.test(v);
  for(const m of["fill","fillRect","fillText","stroke"])g[m]=(...a)=>{const f=m[0]==="f";if(gh(f?fv:sv))return;(f?F:R).set.call(g,want.includes(g.tag)?"#fff":"#000");P[m].apply(g,a);};
  scene(cv,q,o,g);return P.getImageData.call(g,0,0,c.width,c.height).data;}
/* ฉากเดี่ยว */
/* o.deco = ภาพประกอบเล็กๆ: ไม่เขียนข้อความในกล่อง เพราะอ่านไม่ออกหรือโดนปุ่มบัง */
function scene(cv,q,o,g0){const g=g0||cv.getContext("2d");g.deco=o.deco;const d=Math.min(2,window.devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
  if(!g0&&(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d))){cv.width=Math.round(w*d);cv.height=Math.round(h*d);}g.tag="";
  const c=o.pal,s=o.base,x0=o.x0||0;g.setTransform(d,0,0,d,0,0);g.globalAlpha=1;const G=g.createLinearGradient(0,0,0,h);G.addColorStop(0,c.bg2);G.addColorStop(1,c.bg);g.fillStyle=G;g.fillRect(0,0,w,h);
  g.save();g.beginPath();g.rect(x0,0,w-x0,h);g.clip();g.translate(o.cx,h/2);g.scale(s,s);g.lineCap="butt";g.lineJoin="round";q.f(g,c,o.k,{x0:(x0-o.cx)/s,x1:(w-o.cx)/s,y0:-h/2/s,y1:h/2/s},{L0});g.restore();}

/* ---------- เสียงคลอ: สังเคราะห์ในเครื่อง ปิดไว้ก่อน ---------- */
const SND={on:false,ac:null,out:null,
  make(){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const ac=SND.ac=new A(),out=SND.out=ac.createGain();out.gain.value=0;const lp=ac.createBiquadFilter();lp.type="lowpass";lp.frequency.value=420;lp.connect(out);out.connect(ac.destination);
    [[65.4,.3],[98,.2],[130.8,.13],[164.8,.07]].forEach(([f,v],i)=>{const o=ac.createOscillator(),g=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain();o.type=i?"sine":"triangle";o.frequency.value=f;o.detune.value=i*3-4;g.gain.value=v;l.frequency.value=.05+i*.023;lg.gain.value=v*.5;l.connect(lg);lg.connect(g.gain);o.connect(g);g.connect(lp);o.start();l.start();});
    const n=ac.sampleRate*4,b=ac.createBuffer(1,n,ac.sampleRate),D=b.getChannelData(0);let x=0;for(let i=0;i<n;i++){x=(x+(Math.random()*2-1)*.02)/1.02;D[i]=x*2.4;}for(let i=0;i<4000;i++)D[n-1-i]=lerp(D[n-1-i],D[0],1-i/4000);const s=ac.createBufferSource(),sg=ac.createGain();s.buffer=b;s.loop=true;sg.gain.value=.22;s.connect(sg);sg.connect(lp);s.start();},
  set(v){SND.on=v;H.ls.set(H.pre+"wd-snd",v?"1":"0");SND.tick();btns();},
  tick(){const vh=window.__VH&&window.__VH.a,ok=SND.on&&!document.hidden&&W[H.cur()]&&/^(lab|tutor|map)$/.test(H.tab())&&!H.locked()&&!(vh&&!vh.paused);
    if(ok&&!SND.ac&&(!navigator.userActivation||navigator.userActivation.hasBeenActive))SND.make();if(!SND.ac)return;if(ok&&SND.ac.state==="suspended")SND.ac.resume().catch(()=>{});
    SND.out.gain.setTargetAtTime(ok?.16:0,SND.ac.currentTime,ok?.9:.25);}};
const SP='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/>',ON=SP+'<path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>',OFF=SP+'<path d="m16 9.5 5 5M21 9.5l-5 5"/></svg>';
const BT=new Set();
function mkBtn(doc){const b=doc.createElement("button");b.type="button";b.className="wd-snd";b.onclick=e=>{e.stopPropagation();SND.set(!SND.on);};BT.add(b);return b;}
function mkPlay(doc){const b=doc.createElement("button");b.type="button";b.className="wd-play";b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/></svg>เล่น';b.setAttribute("aria-label","เล่นหาให้เจอในภาพนี้");b.onclick=e=>{e.stopPropagation();play();};return b;}
const play=()=>{if(window.FIND&&cid&&!H.locked())FIND.open(cid,lvl);};
function btns(){BT.forEach(b=>{if(!b.isConnected&&b.dataset.w){BT.delete(b);return;}b.dataset.w=1;b.innerHTML=SND.on?ON:OFF;const t=SND.on?"ปิดเสียงคลอ":"เปิดเสียงคลอ";b.setAttribute("aria-label",t);b.title=t;b.setAttribute("aria-pressed",String(SND.on));});}

/* ---------- เวที ---------- */
let H=null,am,rul,cid=null,lvl=0,zNow=0,raf=0,last=0,mar=0,strip=null;
const red=()=>matchMedia("(prefers-reduced-motion: reduce)").matches||H.ls.get(H.pre+"hp-motion")==="0";
const dark=()=>document.documentElement.classList.contains("nt");
const CSS=`#wda{position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none;opacity:0;transition:opacity .5s}#wda.on{opacity:.8}
.wd-rul{position:absolute;z-index:4;left:0;top:18px;display:grid;gap:2px;justify-items:start;padding-left:12px;font-size:13px;line-height:1.35;color:var(--ink)}
.wd-rul[hidden]{display:none}.wd-rul>span{position:relative;padding:5px 7px 5px 19px;border-radius:9px;background:color-mix(in srgb,var(--surface) 88%,transparent);color:var(--muted);max-width:104px}
.wd-rul>span::before{content:"";position:absolute;left:7px;top:11px;width:6px;height:6px;border-radius:50%;background:currentColor;opacity:.55}
.wd-rul>span.on{color:var(--ink);font-weight:700}.wd-rul>span.on::before{background:var(--c);opacity:1;transform:scale(1.5)}
.nt .wd-rul>span.on::before{background:#F2C56B}
.wd-snd{display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:14px;cursor:pointer;background:var(--surface);color:var(--ink)}.wd-play{display:flex;align-items:center;gap:6px;min-height:44px;padding:0 13px 0 10px;border:0;border-radius:14px;background:#FFCF4A;color:#1B2140;font:700 15px/1 "IBM Plex Sans Thai Looped",sans-serif;cursor:pointer}.wd-rul .wd-play{margin-top:8px}.wd-rul .wd-snd{margin-top:6px;box-shadow:0 0 0 1px var(--line)}
.wd-snd svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
@media(max-width:1040px) and (min-height:521px){#study.wd-min .tabs{transform:translateY(110%)}#study .tabs{transition:transform .3s cubic-bezier(.22,1,.36,1)}#study.wd-min main{margin-bottom:0}}`;
const SCSS=`.wd-st{position:relative;height:112px;overflow:hidden;background:#0A1130;color:#fff;font-family:"IBM Plex Sans Thai Looped",sans-serif;border-radius:20px;margin:10px 0 8px}.wd-st canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.wd-st::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(7,11,32,.92) 0%,rgba(7,11,32,.8) 56%,rgba(7,11,32,.06) 88%)}
.wd-st div{position:absolute;z-index:1;left:18px;right:96px;top:50%;transform:translateY(-50%);display:grid;gap:1px;text-shadow:0 0 5px #070B20,0 0 5px #070B20,0 1px 2px #070B20}.wd-st small{font-size:13px;line-height:1.4;color:#D3DCF2}.wd-st b{font-size:21px;line-height:1.25;color:#fff}
.wd-st{cursor:pointer}.wd-play svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}.wd-st .wd-play{position:absolute;z-index:1;right:10px;top:9px;display:flex;align-items:center;gap:6px;height:44px;padding:0 13px 0 10px;border:0;border-radius:14px;background:#FFCF4A;color:#1B2140;font:700 15px/1 "IBM Plex Sans Thai Looped",sans-serif;cursor:pointer}.wd-st .wd-snd{position:absolute;z-index:1;right:10px;bottom:9px;display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:14px;background:rgba(12,18,48,.72);color:#fff;cursor:pointer}.wd-st .wd-snd svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
html.hub-exam .wd-st{display:none}html.wd-on .ver{top:auto!important;position:static!important;display:block;text-align:right;padding:0 16px 4px}`;
function dom(){const s=document.createElement("style");s.textContent=CSS;document.head.appendChild(s);
  am=document.createElement("canvas");am.id="wda";am.setAttribute("aria-hidden","true");
  rul=document.createElement("div");rul.className="wd-rul";rul.hidden=true;rul.append(mkPlay(document),mkBtn(document));document.getElementById("stage").append(am,rul);
  addEventListener("resize",()=>{look();if(!raf)kick();});addEventListener("night",kick);document.addEventListener("visibilitychange",()=>{SND.tick();kick();});
  ["pointerdown","keydown"].forEach(t=>addEventListener(t,()=>setTimeout(SND.tick,0),true));
  setInterval(()=>{look();SND.tick();},400);btns();}

/* แท็บและหัวข้อตอนนี้ → ชั้นของโลก */
function level(id,tab){const w=W[id];if(!w)return null;const v=w[tab];if(v==null)return null;if(!Array.isArray(v))return v;
  try{const d=H.frames().learn.contentDocument,q=tab==="lab"?[...d.querySelectorAll("#labNav button")].findIndex(b=>b.getAttribute("aria-selected")==="true"):[...d.querySelectorAll("#tutorView aside [data-k],#tutorView aside [data-i]")].filter(b=>b.dataset.k!=="home").findIndex(b=>b.getAttribute("aria-current")==="true");return v[q]==null?0:v[q];}catch(e){return 0}}
function look(){const id=H.cur(),tab=H.tab(),on=!!W[id]&&(tab==="lab"||tab==="tutor");let d=null;
  if(on)try{const f=H.frames().learn;d=f&&!f.classList.contains("ld")?f.contentDocument:null;}catch(e){}
  const wr=d&&d.querySelector(".wrap");mar=wr?Math.floor(wr.getBoundingClientRect().left):0;const wide=mar>=116,st=document.getElementById("study");
  if(!on||!wide)st.classList.toggle("wd-min",on&&st.classList.contains("wd-min"));
  const l=on?level(id,tab):null;if(l!=null&&(l!==lvl||id!==cid)){lvl=l;if(id!==cid){cid=id;rul.querySelectorAll("span").forEach(e=>e.remove());rul.insertAdjacentHTML("afterbegin",W[id].s.map(q=>"<span>"+q.n+"</span>").join(""));if(strip)strip.l=-1;}[am,strip&&strip.c].forEach(c=>{if(c&&c.animate&&!red())c.animate([{opacity:.15},{}],{duration:220});});kick();}
  rul.hidden=!(wr&&wide);if(!rul.hidden)[...rul.querySelectorAll("span")].forEach((e,i)=>e.classList.toggle("on",i===lvl));
  if(wr&&!wide)put(d,wr);else if(strip&&strip.d.documentElement){strip.e.remove();try{strip.d.documentElement.classList.remove("wd-on")}catch(e){}strip=null;}
  if(strip&&cid&&strip.l!==lvl){strip.l=lvl;strip.e.querySelector("b").textContent=W[cid].s[lvl].n;strip.e.querySelector("small:last-of-type").textContent=W[cid].s[lvl].th;}
  am.classList.toggle("on",!!wr&&wide);if(wr&&wide)am.style.maskImage=am.style.webkitMaskImage=`linear-gradient(90deg,transparent calc(100% - ${mar-14}px),#000 calc(100% - ${mar-60}px))`;
  if(d&&!d.__wdS){d.__wdS=1;let y0=0;d.defaultView.addEventListener("scroll",()=>{const y=d.defaultView.scrollY,ed=d.documentElement.scrollHeight-d.defaultView.innerHeight;if(Math.abs(y-y0)<10)return;const t=H.tab();st.classList.toggle("wd-min",(t==="lab"||t==="tutor")&&!!W[H.cur()]&&y>y0&&y>140&&y<ed-90);y0=y;},{passive:true});}
  if((wr||strip)&&!raf)kick();}
function put(d,wr){if(strip&&strip.d===d&&strip.e.isConnected)return;if(!d.getElementById("wdS")){const s=d.createElement("style");s.id="wdS";s.dataset.dark="";s.textContent=SCSS;d.head.appendChild(s);}
  const e=d.createElement("div");e.className="wd-st";e.dataset.dark="";e.innerHTML='<canvas aria-hidden="true"></canvas><div><small>ตอนนี้อยู่ที่</small><b></b><small></small></div>';e.append(mkPlay(d),mkBtn(d));e.onclick=play;d.body.insertBefore(e,d.body.firstChild);d.documentElement.classList.add("wd-on");strip={d,e,c:e.querySelector("canvas"),l:-1};btns();}

/* ---------- วนวาด ---------- */
function kick(){cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);}
function loop(t){raf=0;if(document.hidden)return;const k=t/1000;
  const amb=am.classList.contains("on"),sv=strip&&strip.e.isConnected&&strip.d.defaultView&&!strip.d.documentElement.classList.contains("hub-exam")&&strip.d.defaultView.scrollY<130&&/^(lab|tutor)$/.test(H.tab()||"");
  if(!amb&&!strip)return;const still=red();
  if(t-last>33||still){last=t;zNow=lvl;const kk=still?0:k;
    const q=cid&&W[cid].s[lvl];if(q&&q.f){if(amb)scene(am,q,{pal:dark()?PAL.dark:PAL.light,k:kk,x0:am.clientWidth-mar,cx:am.clientWidth-mar*.48,base:mar*q.m,deco:1});if(sv){const w=strip.c.clientWidth;scene(strip.c,q,{pal:PAL.dark,k:kk,cx:w*.72,base:q.b,deco:1});}}
    else{if(amb)paint(am,zNow+(still?0:Math.sin(k*.12)*.05),{pal:dark()?PAL.dark:PAL.light,k:kk,lit:steps(H.cur()),cx:am.clientWidth-mar*.5,base:mar*(zNow<1?lerp(1.12,.8,cl(zNow,0,1)):.8)});
    if(sv){const c=strip.c,w=c.clientWidth;paint(c,zNow+(still?0:Math.sin(k*.12)*.05),{pal:PAL.dark,k:kk,lit:steps(H.cur()),cx:w*.7,base:zNow<1?lerp(165,60,cl(zNow,0,1)):60});}}}
  if(!still)raf=requestAnimationFrame(loop);}
const steps=id=>{if(!id)return[];const s=window.HP.state(id);return["watch","lab","tutor","exam","boss"].map(k=>s[k].d);};

window.WORLD={init(h){H=h;SND.on=H.ls.get(H.pre+"wd-snd")==="1";dom();},
  dbg:()=>({lvl,zNow,mar,snd:SND.ac&&SND.ac.state,gain:SND.out&&SND.out.gain.value,on:SND.on}),paint,scene,PAL,W,get pre(){return H.pre},
  tagMask(c,id,i,o,tag){return tagMask(c,W[id].s[i],{pal:PAL.dark,k:o.k,cx:c.clientWidth/2,base:o.s},tag);},
  still(c,id,i,o){const q=W[id].s[i],cx=o.cx==null?c.clientWidth/2:o.cx;if(q.f)scene(c,q,{pal:PAL.dark,k:o.k,cx,base:o.s,deco:o.deco});else paint(c,i,{pal:PAL.dark,k:o.k,cx,base:o.s,lit:[]});}};
})();
