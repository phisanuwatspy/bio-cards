/* world-kit-1 · ชุดวาดภาพกลางของฉาก "หาให้เจอ" · ต้นฉบับ: src/world/
   g.tag="ชื่อ" ก่อนวาด = บอกว่าสิ่งที่วาดต่อไปคือชิ้นส่วนไหน เกมใช้ชื่อนี้หาตำแหน่งที่ถูก (ไม่ต้องพึ่งสี)
   SC(บท,{lab,tutor,cv},[[ชื่อ,คำอธิบาย,[ครึ่งกว้าง,ครึ่งสูง],f(g,c,k,v,h),[[สิ่งที่ให้หา,คำตอบ,คำอธิบาย,tag],…]],…]) */
window.WDS=window.WDS||{};
window.WDK=(()=>{"use strict";
const T=Math.PI*2,S=Math.sin,C=Math.cos,h2=(i,j,q)=>{const s=S(i*127.1+j*311.7+(q||0)*74.7)*43758.5453;return s-Math.floor(s)};
const fs=(g,f,s,w)=>{if(f){g.fillStyle=f;g.fill();}if(s){g.lineWidth=w||.02;g.strokeStyle=s;g.stroke();}};
const el=(g,x,y,a,b,f,s,w,r)=>{g.beginPath();g.ellipse(x,y,a,b,r||0,0,T);fs(g,f,s,w);};
const box=(g,x0,y0,x1,y1,f)=>{g.fillStyle=f;g.fillRect(x0,y0,x1-x0,y1-y0);};
const ln=(g,p,s,w,f,z)=>{g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);if(z)g.closePath();g.lineCap=g.lineJoin="round";fs(g,f,s,w);};
const cv=(g,p,s,w,f,z)=>{const n=p.length/2,X=i=>p[(i%n)*2],Y=i=>p[(i%n)*2+1];g.beginPath();if(z){g.moveTo((X(n-1)+X(0))/2,(Y(n-1)+Y(0))/2);for(let i=0;i<n;i++)g.quadraticCurveTo(X(i),Y(i),(X(i)+X(i+1))/2,(Y(i)+Y(i+1))/2);g.closePath();}
  else{g.moveTo(p[0],p[1]);for(let i=1;i<n-1;i++)g.quadraticCurveTo(X(i),Y(i),i===n-2?X(n-1):(X(i)+X(i+1))/2,i===n-2?Y(n-1):(Y(i)+Y(i+1))/2);if(n===2)g.lineTo(p[2],p[3]);}g.lineCap=g.lineJoin="round";fs(g,f,s,w);};
const rr=(g,x,y,w,h,r,f,s,lw)=>{g.beginPath();g.roundRect(x-w/2,y-h/2,w,h,Math.min(r,w/2,h/2));fs(g,f,s,lw);};
const sub=s=>String(s).replace(/_(\d|\+|-)/g,(m,d)=>d==="+"?"₊":d==="-"?"₋":"₀₁₂₃₄₅₆₇₈₉"[d]).replace(/\^(\d|\+|-)/g,(m,d)=>({"+":"⁺","-":"⁻"}[d]||"⁰¹²³⁴⁵⁶⁷⁸⁹"[d]));
const tx=(g,s,x,y,z,f)=>{g.save();g.translate(x,y);g.scale(z/40,z/40);g.font='700 40px "IBM Plex Sans Thai Looped",sans-serif';g.textAlign="center";g.textBaseline="middle";g.fillStyle=f||"#fff";g.fillText(sub(s),0,2);g.restore();};
const qp=(x0,y0,x1,y1,b,t)=>{const mx=(x0+x1)/2-(y1-y0)*b,my=(y0+y1)/2+(x1-x0)*b,u=1-t;return[u*u*x0+2*u*t*mx+t*t*x1,u*u*y0+2*u*t*my+t*t*y1]};
const ar=(g,x0,y0,x1,y1,c,w,b)=>{b=b||0;w=w||.04;const L=Math.hypot(x1-x0,y1-y0),e=Math.max(.5,1-w*2.6/L),[a,d]=qp(x0,y0,x1,y1,b,e),A=Math.atan2(y1-d,x1-a);g.beginPath();g.moveTo(x0,y0);for(let i=1;i<=12;i++){const q=qp(x0,y0,x1,y1,b,e*i/12);g.lineTo(q[0],q[1]);}g.lineCap="round";fs(g,0,c,w);
  g.beginPath();g.moveTo(x1,y1);g.lineTo(x1-C(A-.5)*w*4,y1-S(A-.5)*w*4);g.lineTo(x1-C(A+.5)*w*4,y1-S(A+.5)*w*4);g.closePath();fs(g,c);};
const fl=(g,x0,y0,x1,y1,k,n,r,c,b,sp)=>{for(let i=0;i<n;i++){const q=qp(x0,y0,x1,y1,b||0,(i/n+k*(sp||.12))%1);el(g,q[0],q[1],r,r,c);}};
const ball=(g,x,y,r,f,s)=>{el(g,x,y,r,r,f,s||"rgba(8,14,40,.55)",r*.1);el(g,x-r*.3,y-r*.34,r*.3,r*.22,"rgba(255,255,255,.35)",0,0,-.5);};
const pill=(g,s,x,y,f,z,t,w)=>{z=z||.11;rr(g,x,y,w||Math.max(z*1.9,sub(s).length*z*.6+z*.9),z*1.75,z*.6,f,"rgba(8,14,40,.5)",z*.09);if(!g.deco)tx(g,s,x,y,z,t||"#fff");};
/* สมองด้านข้าง หันซ้าย · tag: frontal parietal temporal occipital cbl stem */
const BO=[-1.02,.02,-1,-.32,-.74,-.66,-.28,-.84,.22,-.84,.68,-.64,.98,-.26,1.02,.1,.84,.3,.5,.34,.24,.44,-.14,.5,-.5,.42,-.64,.24,-.86,.22];
const lobe=(g,t,p,f)=>{g.tag=t;ln(g,p,0,0,f,1);};
const brain=(g,o)=>{o=o||{};const q=o.c||["#F0B7A4","#F3D08A","#A9CFA0","#A5B9EC"];g.tag="stem";ln(g,[.08,.3,.36,.3,.34,.98,.18,.98],"#8C6A48",.02,"#D9B98C",1);g.tag="cbl";el(g,.62,.5,.36,.25,"#D79FC0","#8A4F72",.02);for(let i=-3;i<4;i++)cv(g,[.3,.5+i*.05,.62,.5+i*.075,.95,.5+i*.05],"rgba(110,50,90,.45)",.014);
  g.save();cv(g,BO,0,0,0,1);g.clip();lobe(g,"frontal",[-2,-2,.1,-2,.06,-.6,-.12,.06,-.75,.24,-2,.4],q[0]);lobe(g,"parietal",[.1,-2,.8,-2,.72,-.6,.58,.04,.3,-.02,-.12,.06,.06,-.6],q[1]);lobe(g,"occipital",[.8,-2,2,-2,2,1,.5,1,.58,.04,.72,-.6],q[3]);lobe(g,"temporal",[-.75,.24,-.12,.06,.3,-.02,.58,.04,.5,1,-2,1,-2,.4],q[2]);
  if(o.in)o.in(g);g.tag=g.tag||"";const w="rgba(90,45,40,.38)";for(const p of [[-.9,-.2,-.7,-.3,-.6,-.12,-.4,-.2],[-.7,-.5,-.5,-.4,-.4,-.55,-.2,-.42],[-.45,-.75,-.3,-.62,-.15,-.7],[.3,-.7,.4,-.5,.3,-.36,.45,-.2],[.2,-.4,.28,-.25,.18,-.12],[.75,-.3,.85,-.12,.75,.05],[-.4,.3,-.1,.24,.2,.3,.45,.2],[-.6,.02,-.4,.05,-.3,-.05]])cv(g,p,w,.022);cv(g,[.08,-.9,.02,-.5,-.1,-.2,-.12,.06],"rgba(80,35,35,.7)",.03);cv(g,[-.75,.24,-.3,.12,.3,-.02],"rgba(80,35,35,.7)",.03);g.restore();g.tag="";cv(g,BO,"#7A4238",.03,0,1);};
/* สมองผ่ากลาง หันซ้าย · tag: ctx cc thal hypo pit pin mid pons med cord cbl */
const mids=(g,v,o)=>{o=o||{};g.tag="cord";ln(g,[.13,.86,.33,.86,.32,v.y1+.2,.18,v.y1+.2],0,0,"#E3CB9B",1);g.tag="ctx";cv(g,[-1.04,.08,-1,-.4,-.62,-.78,0,-.92,.62,-.78,1,-.36,1.04,.1,.76,.28,.36,.16,-.1,.16,-.5,.28,-.86,.26],"#8A5648",.028,"#EDBFAE",1);for(const p of [[-.85,-.2,-.6,-.35,-.62,-.55],[-.35,-.6,-.2,-.7,0,-.58,.2,-.7],[.5,-.6,.55,-.4,.75,-.35],[.7,0,.82,-.08,.9,.05],[-.8,.08,-.65,.02,-.62,.14]])cv(g,p,"rgba(110,55,45,.4)",.022);
  g.tag="cc";cv(g,[-.42,.04,-.56,-.12,-.4,-.36,0,-.44,.38,-.34,.5,-.14,.4,-.06],"#FFF3DF",.12);g.tag="cbl";el(g,.56,.52,.32,.26,"#D79FC0","#8A4F72",.022);for(let i=0;i<5;i++){const a=-1+i*.5;ln(g,[.36,.5,.36+C(a)*.42,.5+S(a)*.2],"#FBE9F2",.02);}
  g.tag="thal";el(g,.06,-.1,.26,.15,"#E98F6E","#8F4630",.02);g.tag="pin";el(g,.42,.06,.055,.045,"#9AD07A","#4F7A35",.012);g.tag="mid";cv(g,[.04,.08,.28,.06,.34,.26,.06,.3],"#7C6A3A",.018,"#E8D27A",1);g.tag="med";cv(g,[.06,.55,.32,.55,.34,.92,.12,.94],"#7C5A3A",.018,"#D9A45F",1);g.tag="pons";el(g,.08,.45,.2,.18,"#F0B45A","#8A5A1E",.02);
  g.tag="hypo";el(g,-.16,.14,.14,.1,"#6FC0B4","#2C6E66",.02);g.tag="pit";ln(g,[-.22,.2,-.28,.33],"#4F88C4",.04);el(g,-.29,.38,.095,.075,"#6FA6DE","#2E5C94",.018);g.tag="";if(o.in)o.in(g);};
/* ไขสันหลังตัดขวาง ด้านหลังอยู่บน · tag: dc lcst stt dh vh drg vr */
const cord=(g,o)=>{o=o||{};for(const s of [-1,1]){g.tag="vr";cv(g,[s*.35,.5,s*.8,.62,s*1.2,.3,s*1.7,.2],"#E58B6A",.09);g.tag="dr";cv(g,[s*.4,-.45,s*.8,-.6,s*1.2,-.3,s*1.7,0],"#7FB2E8",.09);g.tag="drg";el(g,s*1.08,-.42,.2,.13,"#A9CBF2","#3E6FA8",.02,s*.35);for(let i=0;i<4;i++)el(g,s*(1.0+i*.055),-.45+(i%2)*.06,.026,.026,"#3E6FA8");}
  g.tag="wm";el(g,0,0,.95,.72,"#F4E6C8","#A98A56",.03);g.tag="dc";ln(g,[-.24,-.2,-.3,-.66,0,-.72,.3,-.66,.24,-.2,0,-.1],0,0,"#A9CBF2",1);for(const s of [-1,1]){g.tag="lcst";el(g,s*.64,-.12,.15,.17,"#F0A48C");g.tag="stt";el(g,s*.55,.38,.17,.1,"#B6D89A",0,0,-s*.7);}
  for(const s of [-1,1]){g.tag="dh";cv(g,[s*.06,-.06,s*.24,-.3,s*.36,-.6,s*.48,-.52,s*.42,-.2,s*.3,.02],0,0,"#C08F9A",1);g.tag="vh";cv(g,[s*.04,-.02,s*.3,0,s*.44,.22,s*.42,.46,s*.22,.46,s*.14,.16],0,0,"#A56A7C",1);}g.tag="cc0";box(g,-.16,-.06,.16,.08,"#B27C8A");el(g,0,.01,.035,.035,"#5B3040");g.tag="";ln(g,[0,.2,0,.71],"#A98A56",.03);if(o.in)o.in(g);};
/* neuron แนวนอน · tag: den soma nuc ah mye ran term */
const neuron=(g,k)=>{g.tag="den";for(const p of [[-1.15,-.05,-1.4,-.3,-1.62,-.28],[-1.3,-.2,-1.35,-.42,-1.5,-.56],[-1.1,-.1,-1.15,-.4,-1.02,-.6],[-1.2,.1,-1.45,.2,-1.66,.12],[-1.15,.1,-1.25,.4,-1.48,.52],[-1.05,.1,-1.02,.36,-.9,.56]])cv(g,p,"#8FB6EE",.075);g.tag="axon";ln(g,[-.8,0,1.15,0],"#8FB6EE",.085);g.tag="soma";cv(g,[-1.38,0,-1.25,-.27,-.95,-.24,-.74,-.05,-.74,.05,-.95,.24,-1.25,.27],"#3C62A8",.022,"#8FB6EE",1);g.tag="nuc";el(g,-1.1,0,.12,.12,"#3C62A8");el(g,-1.1,0,.04,.04,"#DCE8FC");
  g.tag="ah";cv(g,[-.86,-.13,-.7,-.05,-.58,-.045,-.58,.045,-.7,.05,-.86,.13],0,0,"#FFCF4A",1);for(let i=0;i<4;i++){const x=-.33+i*.43;g.tag="mye";rr(g,x,0,.34,.2,.09,"#F5E9CF","#B79A62",.018);ln(g,[x-.1,-.05,x+.1,-.05],"#D9C493",.014);if(i<3){g.tag="ran";el(g,x+.215,0,.04,.055,"#E5674F");}}
  g.tag="term";for(const y of [-.36,-.12,.12,.36]){cv(g,[1.14,0,1.3,y*.7,1.46,y],"#8FB6EE",.045);el(g,1.5,y,.075,.075,"#5FC6A5","#1F6E56",.015);}g.tag="";};
/* synapse บน→ล่าง · tag: ves mito cleft rec term post enz ca */
const syn=(g,v,k,o)=>{o=o||{};const A=o.c||["#EBCB86","#A77B2C","#C9786F"];g.tag="cleft";box(g,v.x0,.2,v.x1,.5,"#223A72");g.tag="term";cv(g,[-.16,v.y0-.2,-.16,-.8,-.3,-.55,-.86,-.3,-.9,.02,-.72,.22,0,.24,.72,.22,.9,.02,.86,-.3,.3,-.55,.16,-.8,.16,v.y0-.2],A[1],.03,A[0]);
  g.tag="mito";rr(g,.42,-.22,.36,.17,.09,"#B8644C","#7A3524",.018,.3);cv(g,[.29,-.22,.35,-.27,.4,-.18,.46,-.27,.52,-.19],"#F0B49C",.018);g.tag="ves";for(let i=0;i<11;i++){const x=-.62+(i%6)*.22+(i>5?.1:0),y=i>5?-.1:.08;el(g,x,y,.075,.075,"#FFF3D2","#A9771A",.016);el(g,x,y,.032,.032,o.nt||"#2E9E7E");}
  g.tag="cleft";for(let i=0;i<14;i++){const t=(h2(i,2)+k*.15)%1;el(g,-.65+h2(i,1)*1.3,.26+t*.2,.02,.02,o.nt||"#45D3A6");}g.tag="post";box(g,v.x0,.52,v.x1,v.y1+.1,A[2]);box(g,v.x0,.5,v.x1,.55,"#F0C3B8");
  g.tag="rec";for(let i=0;i<6;i++){const x=-.7+i*.28;for(const s of [-1,1])rr(g,x+s*.04,.53,.055,.17,.025,"#6B4FC0","#3E2A86",.01);}if(o.enz){g.tag="enz";for(let i=0;i<5;i++)el(g,-.56+i*.28,.47,.05,.04,"#F2705E","#8E2A1E",.012);}g.tag="";};
/* เยื่อหุ้มเซลล์แนวนอน · tag "mem" */
const mem=(g,v,y,h,o)=>{o=o||{};h=h||.13;const d=o.d||.105;g.tag=o.tt||"tail";box(g,v.x0,y-h*.78,v.x1,y+h*.78,"#F5DE9E");for(let x=Math.floor(v.x0/d)*d;x<v.x1+d;x+=d)for(const s of [-1,1]){for(const q of [-.022,.022])ln(g,[x+q,y+s*h*.74,x+q*1.4,y+s*h*.08],"#C9A24A",.013);}g.tag=o.th||"head";for(let x=Math.floor(v.x0/d)*d;x<v.x1+d;x+=d)for(const s of [-1,1])el(g,x,y+s*h,d*.43,d*.43,o.c||"#E98F6E","#9C4B30",.01);g.tag="";};
const chan=(g,x,y,h,f,o)=>{const p=o==null?.05:o,w=.13;for(const s of [-1,1])rr(g,x+s*(p+w/2),y,w,h*2,.06,f,"rgba(8,14,40,.55)",.016);};
const tm7=(g,x,y,h,f)=>{for(let i=0;i<7;i++)rr(g,x-.21+i*.07,y,.06,h*2,.03,i%2?f:f,"rgba(8,14,40,.5)",.012);cv(g,[x-.21,y-h,x-.2,y-h-.1,x-.1,y-h-.1,x-.07,y-h],f,.025);cv(g,[x+.21,y+h,x+.24,y+h+.12,x+.1,y+h+.16],f,.025);};
/* โมเลกุล: "C 0 0 tag;O 1 0" · พันธะ "0-1 1=2,tag 2#3 4>5 6|7" */
const EC={C:"#7F8DA8",H:"#EEF2FA",O:"#E4574C",N:"#4A7DE0",S:"#E8C23A",P:"#EE8A35",F:"#4DB368",R:"#B98BE0",X:"#4DB368",Cl:"#4DB368",Br:"#B0603A",I:"#7A4FA8",Mg:"#3FA7A0",Na:"#9A7BE0",K:"#9A7BE0",Nu:"#3FA7A0",E:"#EE8A35",Fe:"#C96A2C",Cr:"#EE8A35",Al:"#3FA7A0"};
const ecol=e=>EC[(e.match(/^(Cl|Br|Mg|Na|Nu|Fe|Cr|Al)/)||[e[0]])[0]]||"#7F8DA8";
const mol=(g,a,b,o)=>{o=o||{};const s=o.s||.3,X=o.x||0,Y=o.y||0,A=a.split(";").map(q=>{const p=q.trim().split(/\s+/);return{e:p[0],x:X+p[1]*s,y:Y+p[2]*s,t:p[3]||""}}),R=o.r||.34;
  (b||"").trim().split(/\s+/).filter(Boolean).forEach(q=>{const m=q.match(/^(\d+)([-=#:>|])(\d+)(?:,(\w+))?$/),p=A[m[1]],r=A[m[3]],L=Math.hypot(r.x-p.x,r.y-p.y),nx=-(r.y-p.y)/L,ny=(r.x-p.x)/L,c=o.bc||"#AEBBD2";g.tag=m[4]||(p.t===r.t?p.t:"");const go=(d,w)=>ln(g,[p.x+nx*d,p.y+ny*d,r.x+nx*d,r.y+ny*d],c,w||s*.13);
    if(m[2]==="-")go(0);else if(m[2]==="="){go(s*.1);go(-s*.1);}else if(m[2]==="#"){go(s*.17);go(0);go(-s*.17);}else if(m[2]==="|"){g.save();g.setLineDash([s*.14,s*.17]);ln(g,[p.x,p.y,r.x,r.y],"#FFD45A",s*.1);g.restore();}
    else if(m[2]===":"){go(0);const mx=(o.cx||X),my=(o.cy||Y),f=.8;ln(g,[mx+(p.x-mx)*f,my+(p.y-my)*f,mx+(r.x-mx)*f,my+(r.y-my)*f],c,s*.1);}else{ln(g,[p.x,p.y,r.x+nx*s*.2,r.y+ny*s*.2,r.x-nx*s*.2,r.y-ny*s*.2],0,0,c,1);}});
  A.forEach(p=>{if(p.e===".")return;g.tag=p.t;const f=ecol(p.e),q=sub(p.e.replace(/(\d)/g,"_$1").replace(/\+$/,"^+").replace(/-$/,"^-")),r=(p.e==="H"?R*.78:p.e.length>2?R*1.22:R)*s/.3*.3;ball(g,p.x,p.y,r*1.0,f);tx(g,q,p.x,p.y,r*(q.length>3?.62:q.length>2?.78:1.05),/^(H|S)/.test(p.e)?"#1B2140":"#fff");});g.tag="";};
const hex=(x,y,r,e,t)=>[0,1,2,3,4,5].map(i=>(e||"C")+" "+(x+S(i*T/6)*r).toFixed(3)+" "+(y-C(i*T/6)*r).toFixed(3)+" "+(t||"")).join(";");
const BZ="0=1 1-2 2=3 3-4 4=5 5-0";
/* ผังวิถี: N=[id,ชื่อ,x,y,สี,tag] E=[จาก,ถึง,tag,โค้ง,ป้าย,สี] */
const path=(g,N,E,k,o)=>{o=o||{};const M={},z=o.z||.105;N.forEach(n=>M[n[0]]=n);const edge=(p,q,b)=>{const at=(n,m)=>{const w=Math.max(z*1.9,sub(n[1]).length*z*.6+z*.9)/2+.035,h=z*.95+.03,dx=m[0]-n[2],dy=m[1]-n[3],t=Math.min(w/Math.max(1e-6,ax(dx)),h/Math.max(1e-6,ax(dy)));return[n[2]+dx*Math.min(t,.45),n[3]+dy*Math.min(t,.45)]},ax=Math.abs,c1=qp(p[2],p[3],q[2],q[3],b,.25),c2=qp(p[2],p[3],q[2],q[3],b,.75);return[...at(p,b?c1:[q[2],q[3]]),...at(q,b?c2:[p[2],p[3]])]};
  E.forEach(e=>{const p=M[e[0]],q=M[e[1]],b=e[3]||0,[x0,y0,x1,y1]=edge(p,q,b);g.tag=e[2]||"";ar(g,x0,y0,x1,y1,e[5]||"#9FB2DA",.032,b);fl(g,x0,y0,x1,y1,k,2,.024,"#FFE9A8",b,.22);if(e[4]&&!g.deco){const m=qp(x0,y0,x1,y1,b,.5);pill(g,e[4],m[0],m[1],"#22336E",z*.86,"#FFE9A8");}});
  N.forEach(n=>{g.tag=n[5]||"";pill(g,n[1],n[2],n[3],n[4]||"#3E63B8",z);});g.tag="";};
const rbc=(g,x,y,r,a,q)=>{q=q||1;el(g,x,y,r,r*q,"#D5433F","#9E2228",r*.09,a);el(g,x,y,r*.5,r*.5*q,"#B22F31",0,0,a);};
const cell=(g,x,y,a,b,f,s,n)=>{el(g,x,y,a,b,f,s,.022);el(g,x,y,Math.min(a,b)*.42,Math.min(a,b)*.38,n||"#5B3F92");};
const axes=(g,x0,y0,x1,y1)=>{g.tag="";ar(g,x0,y1,x0,y0,"#C3CFEE",.022);ar(g,x0,y1,x1,y1,"#C3CFEE",.022);};
const graph=(g,f,x0,x1,s,w,n)=>{const p=[];n=n||60;for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n;p.push(x,f(x));}ln(g,p,s,w||.045);};
const cells=(g,x0,x1,y,w,h,f,s,n)=>{for(let x=x0;x<x1-.01;x+=w){rr(g,x+w/2,y,w*.96,h,.05,f,s,.018);el(g,x+w/2,y+h*.12,w*.17,h*.17,n||"#5B3F92");}};
/* เงาร่างกาย + อวัยวะ · tag = ชื่ออวัยวะ */
const ORG={brain:g=>{cv(g,[-.1,-.84,-.09,-.94,.02,-.97,.1,-.92,.1,-.82,0,-.79],"#7A4238",.012,"#F0B7A4",1);cv(g,[-.06,-.88,0,-.92,.02,-.85,.07,-.88],"rgba(90,40,40,.5)",.012);},hypot:g=>el(g,0,-.83,.035,.025,"#6FC0B4","#2C6E66",.01),pitu:g=>el(g,0,-.79,.045,.04,"#6FA6DE","#2E5C94",.01),pineal:g=>el(g,.05,-.86,.042,.038,"#9AD07A","#4F7A35",.01),
thyroid:g=>{for(const s of[-1,1])el(g,s*.045,-.635,.038,.06,"#F2705E","#8E2A1E",.01,s*.2);box(g,-.03,-.63,.03,-.6,"#F2705E");},para:g=>{for(const s of[-1,1])for(const y of[-.665,-.605])el(g,s*.05,y,.027,.025,"#FFD45A","#8A5E10",.006);},thymus:g=>{for(const s of[-1,1])el(g,s*.04,-.5,.04,.07,"#C9B3EC","#6C4A9E",.01);},
lung:g=>{for(const s of[-1,1])cv(g,[s*.05,-.5,s*.11,-.57,s*.2,-.42,s*.2,-.24,s*.07,-.26],"#9C4B5A",.012,"#F0A9B0",1);},heart:g=>{cv(g,[.02,-.42,.08,-.46,.13,-.38,.06,-.25,-.03,-.34,-.03,-.44],"#7E1B1F",.012,"#D9453F",1);},liver:g=>cv(g,[-.19,-.2,-.02,-.23,.1,-.18,-.02,-.12,-.1,-.05,-.19,-.08],"#5A2418",.012,"#A8553A",1),stomach:g=>cv(g,[.05,-.2,.13,-.2,.16,-.1,.08,-.02,.02,-.05,.07,-.1],"#8C4B2C",.012,"#F0B27A",1),
panc:g=>cv(g,[-.06,-.02,.02,-.05,.13,-.05,.12,-.01,0,.02],"#8A6A10",.01,"#F2D25A",1),adren:g=>{for(const s of[-1,1])cv(g,[s*.06,-.02,s*.12,-.1,s*.175,-.02],"#8A5E10",.01,"#FFB03A",1);},kidney:g=>{for(const s of[-1,1])el(g,s*.12,.03,.042,.065,"#B8443C","#5E1518",.012,s*.15);},gut:g=>{cv(g,[-.12,.12,-.12,.05,.12,.05,.12,.12,.1,.24,-.1,.24],"#8C4B2C",.012,"#F3C6A5",1);for(let i=0;i<3;i++)cv(g,[-.08,.1+i*.045,0,.13+i*.045,.08,.1+i*.045],"#B4714E",.014);},gonad:g=>{for(const s of[-1,1])el(g,s*.06,.29,.032,.025,"#F29AC0","#8A2F5A",.01);},
muscle:g=>{for(const s of[-1,1])el(g,s*.13,.45,.045,.15,"#C9524C","#7E2A2C",.012,s*-.05);},fat:g=>{for(const s of[-1,1])el(g,s*.19,.13,.035,.08,"#FFE9A8","#B08A2C",.01);},bone:g=>{for(const s of[-1,1])for(const p of[[.28,-.5,.33,-.17],[.345,-.12,.39,.12]]){ln(g,[s*p[0],p[1],s*p[2],p[3]],"#F3E0BC",.04);for(const q of[0,2])el(g,s*p[q],p[q+1],.034,.026,"#F3E0BC");}},eye:g=>{for(const s of[-1,1]){el(g,s*.05,-.83,.036,.024,"#fff");el(g,s*.05,-.83,.015,.015,"#1B2140");}},skin:g=>{}};
const body=(g,L)=>{g.tag="";g.save();g.scale(1.42,1.42);g.translate(0,.3);el(g,0,-.85,.115,.145,"#3A5296");cv(g,[0,-.72,-.06,-.68,-.2,-.63,-.29,-.55,-.34,-.3,-.44,.1,-.41,.17,-.35,.12,-.26,-.22,-.22,-.34,-.2,-.1,-.24,.1,-.22,.45,-.18,.94,-.07,.95,-.04,.5,0,.26,.04,.5,.07,.95,.18,.94,.22,.45,.24,.1,.2,-.1,.22,-.34,.26,-.22,.35,.12,.41,.17,.44,.1,.34,-.3,.29,-.55,.2,-.63,.06,-.68],0,0,"#3A5296",1);L.forEach(o=>{g.tag=o;ORG[o](g);});g.tag="";g.restore();};
/* การ์ดโมเลกุล หลอดทดลอง กลีบ orbital · ทั้งชิ้นใช้ tag เดียว */
const at=(A,t)=>A.split(";").map(q=>{q=q.trim();return q.split(/\s+/).length<4?q+" "+t:q;}).join(";");
const card=(g,t,x,y,w,h,A,B,s,f)=>{g.tag=t;rr(g,x,y,w,h,.07,f||"#24356E","#5A70B4",.016);if(A)mol(g,at(A,t),B,{s:s||.2,x,y});g.tag="";};
const tube=(g,t,x,y,w,h,f,p)=>{g.tag=t;rr(g,x,y,w,h,w*.45,"#33457F","#C3CFEE",.02);rr(g,x,y+h*.17,w*.86,h*.62,w*.38,f);if(p)el(g,x,y+h*.34,w*.38,h*.12,p);g.tag="";};
const orb=(g,x,y,L,a,f,w)=>el(g,x+C(a)*L/2,y+S(a)*L/2,L/2,L*(w||.24),f,"rgba(255,255,255,.55)",.012,a);
return{at,card,tube,orb,T,S,C,h2,body,ORG,el,box,ln,cv,rr,tx,ar,fl,ball,pill,brain,mids,cord,neuron,syn,mem,chan,tm7,mol,hex,BZ,path,rbc,cell,axes,graph,cells,qp,sub};
})();
window.SC=(id,m,L)=>{WDS[id]={lab:m.lab,tutor:m.tutor,cv:m.cv||0,s:L.map(q=>({n:q[0],th:q[1],z:q[2],f:q[3],q:q[4],b:q[5]||Math.min(62/q[2][1],150/q[2][0])*1.12,m:.62/q[2][0]}))};};
