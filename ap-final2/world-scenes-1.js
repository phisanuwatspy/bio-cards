/* world-scenes-1 · ฉากประจำหัวข้อของบท 27–29 · ต้นฉบับ: src/world/
   ฉาก = {n:ชื่อ, th:คำอธิบายสั้น, f(g,c,k,v,h), b:ขนาดในแถบมือถือ(px), m:ขนาดในขอบจอเทียบความกว้างขอบ}
   k = เวลา (0 = ภาพนิ่ง) · v = ขอบเขตที่มองเห็น {x0,x1,y0,y1} · ภาพร่างช่วยจำ ไม่ใช่สัดส่วนจริง */
(function(){
"use strict";
const T=Math.PI*2,S=Math.sin,C=Math.cos,h2=(i,j,q)=>{const s=S(i*127.1+j*311.7+(q||0)*74.7)*43758.5453;return s-Math.floor(s)};
const B1="#EBD8B4",B2="#D3B584",B3="#A27C47",CT="#BFDDE9",CT2="#7FB2C9",LIG="#E9E2D2",RED="#D5433F",RED2="#9E2228",PUR="#5B3F92";
const el=(g,x,y,a,b,r,f)=>{g.beginPath();g.ellipse(x,y,a,b,r||0,0,T);if(f){g.fillStyle=f;g.fill();}};
const st=(g,c,w)=>{g.lineWidth=w;g.strokeStyle=c;g.stroke();};
const box=(g,x0,y0,x1,y1,f)=>{g.fillStyle=f;g.fillRect(x0,y0,x1-x0,y1-y0);};
const clip=(g,r,f)=>{g.save();g.beginPath();g.rect(r.x0,r.y0,r.x1-r.x0,r.y1-r.y0);g.clip();f(r);g.restore();};
const thirds=(v,F)=>{const H=(v.y1-v.y0)/3;return g=>F.forEach((f,i)=>{const y=v.y0+H*i;clip(g,{x0:v.x0,x1:v.x1,y0:y,y1:y+H,m:y+H/2},r=>f(g,r));if(i){box(g,v.x0,y-.015,v.x1,y+.015,"rgba(10,17,48,.75)");}});};
const grid=(v,d,f)=>{for(let j=Math.floor(v.y0/d)-1;j<=v.y1/d+1;j++)for(let i=Math.floor(v.x0/d)-1;i<=v.x1/d+1;i++)f(i*d+(j&1?d/2:0),j*d,i,j);};
const rbc=(g,x,y,r,a,q)=>{q=q||1;el(g,x,y,r,r*q,a,RED);st(g,RED2,r*.09);el(g,x,y,r*.5,r*.5*q,a,"#B22F31");};
const plate=(g,x,y,r,a)=>{g.beginPath();for(let i=0;i<=14;i++){const t=a+i/14*T,q=r*(i%2?1.25:.8);g.lineTo(x+C(t)*q,y+S(t)*q);}g.closePath();g.fillStyle="#C9A7E8";g.fill();st(g,"#7D55AE",r*.13);el(g,x,y,r*.3,r*.3,0,"#8A62BC");};
const Y=(g,x,y,a,s,col)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);g.lineCap="round";g.beginPath();g.moveTo(0,1);g.lineTo(0,.1);g.moveTo(0,.1);g.lineTo(-.55,-.7);g.moveTo(0,.1);g.lineTo(.55,-.7);st(g,col,.26);g.restore();};
const zig=(g,p,n,a)=>{g.beginPath();for(let i=0;i<=n;i++){const t=i/n,[x,y]=p(t),[x2,y2]=p(Math.min(1,t+.01)),[x1,y1]=p(Math.max(0,t-.01)),L=Math.hypot(x2-x1,y2-y1)||1,o=(i%2?1:-1)*a*(.6+h2(i,n)*.7);g.lineTo(x-(y2-y1)/L*o,y+(x2-x1)/L*o);}};

/* ===== บท 27 ===== */
const chon=(g,x,y,s,a)=>{el(g,x,y,.13*s,.1*s,a,"#F2FAFD");el(g,x,y,.09*s,.065*s,a,"#5C93BD");el(g,x,y,.034*s,.034*s,0,"#274C77");};
function cart(g,c,k,v){thirds(v,[
  (g,r)=>{box(g,r.x0,r.y0,r.x1,r.y1,CT);grid(r,.46,(x,y,i,j)=>{x+=h2(i,j)*.16;y+=h2(i,j,1)*.14;el(g,x+.07,y,.25,.16,0,"rgba(110,165,195,.28)");chon(g,x,y,.8,h2(i,j,2));chon(g,x+.15,y+.02,.8,-.4);});},
  (g,r)=>{box(g,r.x0,r.y0,r.x1,r.y1,"#E9DDB9");g.beginPath();grid(r,.17,(x,y,i,j)=>{const a=h2(i,j,3)*T;g.moveTo(x-C(a)*.17,y-S(a)*.17);g.quadraticCurveTo(x+h2(i,j)*.1,y,x+C(a+.5)*.17,y+S(a+.5)*.17);});st(g,"#7A4F2A",.016);grid(r,.5,(x,y,i,j)=>chon(g,x+h2(i,j)*.14,y+h2(i,j,1)*.1,.95,h2(i,j)*3));},
  (g,r)=>{box(g,r.x0,r.y0,r.x1,r.y1,"#E7C9BD");for(let y=r.y0-.1;y<r.y1+.1;y+=.085){g.beginPath();g.moveTo(r.x0,y);for(let x=r.x0;x<r.x1;x+=.2)g.lineTo(x+.2,y+S((x+.2)*4+y*1.3)*.03);st(g,"#BC7C6C",.034);}grid(r,.56,(x,y,i,j)=>{for(let q=0;q<3;q++)chon(g,x+q*.17,y+S((x+q*.17)*4+y*1.3)*.03,.62,0);});}])(g);}
const JO=[[.232,-.6],[.288,-.276],[.337,0],[.158,.015],[.12,.428],[.11,.84]];
function body(g,c,k,v,h){h.L0(g,c,0,{lit:[]});const p=1+S(k*1.6)*.1;for(const s of[-1,1])for(const [x,y] of JO){el(g,s*x,y,.036*p,.036*p,0,"rgba(255,207,74,.3)");el(g,s*x,y,.021,.021,0,c.lit);}for(let i=0;i<5;i++)el(g,0,-.4+i*.085,.012,.012,0,c.lit);}
function sut(g){el(g,0,0,1.12,.86,0,B1);st(g,B3,.03);const q=[t=>[-.36-S(t*Math.PI)*.12,-.8+t*1.6],t=>[-.47+t*1.02,S(t*9)*.012],t=>[.55+t*.3,-t*.56],t=>[.55+t*.3,t*.56]];q.forEach((p,i)=>{zig(g,p,[44,30,20,20][i],.035);g.lineJoin="round";st(g,"rgba(255,248,230,.75)",.05);st(g,"#7B5426",.018);});}
function disc(g,c,k,v){const d=.66;box(g,.2,v.y0,.36,v.y1,"#F0D27A");box(g,.26,v.y0,.275,v.y1,"#C79A3A");for(let j=Math.floor(v.y0/d)-1;j<=v.y1/d+1;j++){const y=j*d+.33;
  g.beginPath();g.moveTo(.36,y-.1);g.bezierCurveTo(.6,y-.14,.8,y,1.05,y+.16);g.bezierCurveTo(1.08,y+.3,.9,y+.3,.78,y+.22);g.bezierCurveTo(.6,y+.12,.5,y+.14,.36,y+.12);g.closePath();g.fillStyle=B2;g.fill();st(g,B3,.018);
  g.beginPath();g.moveTo(-.78,y-.22);g.quadraticCurveTo(-.31,y-.18,.17,y-.22);g.quadraticCurveTo(.09,y,.17,y+.22);g.quadraticCurveTo(-.31,y+.18,-.78,y+.22);g.quadraticCurveTo(-.68,y,-.78,y-.22);g.fillStyle=B1;g.fill();st(g,B3,.022);
  const b=1+S(k*.9)*.03;el(g,-.31,y+.33,.51*b,.105,0,CT);st(g,CT2,.02);el(g,-.31,y+.33,.38,.07,0);st(g,CT2,.012);el(g,-.27,y+.33,.19*b,.055,0,"#5E9FC0");}}
function syn(g,c,k,v){const o=S(k*.8)*.012;for(const s of[-1,1]){g.beginPath();g.moveTo(s*.42,-.62);g.bezierCurveTo(s*.98,-.42,s*.98,.42,s*.42,.62);st(g,LIG,.1);g.beginPath();g.moveTo(s*.46,-.5);g.bezierCurveTo(s*.86,-.34,s*.86,.34,s*.46,.5);st(g,"#E58B84",.05);}
  g.beginPath();g.moveTo(-.46,-.46);g.bezierCurveTo(-.84,-.3,-.84,.3,-.46,.46);g.lineTo(.46,.46);g.bezierCurveTo(.84,.3,.84,-.3,.46,-.46);g.closePath();g.fillStyle="#F3D98B";g.fill();
  const end=s=>{g.beginPath();g.moveTo(-.34,s*9);g.lineTo(-.34,s*.9);g.bezierCurveTo(-.36,s*.7,-.6,s*.6,-.58,s*.34);if(s<0)g.bezierCurveTo(-.54,-.06,.54,-.06,.58,-.34);else g.bezierCurveTo(-.4,.2,.4,.2,.58,.34);g.bezierCurveTo(.6,s*.6,.36,s*.7,.34,s*.9);g.lineTo(.34,s*9);g.closePath();};
  g.save();g.translate(0,.07-o);end(-1);g.fillStyle=B1;g.fill();st(g,B3,.02);g.save();g.clip();g.beginPath();g.moveTo(-.6,-.34);g.bezierCurveTo(-.54,-.06,.54,-.06,.6,-.34);st(g,CT,.17);g.restore();g.restore();
  g.save();g.translate(0,o-.13);end(1);g.fillStyle=B1;g.fill();st(g,B3,.02);g.save();g.clip();g.beginPath();g.moveTo(-.6,.34);g.bezierCurveTo(-.4,.2,.4,.2,.6,.34);st(g,CT,.17);g.restore();g.restore();}
function hip(g,c,k){g.beginPath();g.moveTo(.62,-.42);g.bezierCurveTo(.5,-.95,.1,-1.25,-.5,-1.45);g.bezierCurveTo(-1.3,-1.5,-1.25,-.6,-.95,-.2);g.bezierCurveTo(-.9,.2,-.95,.7,-.62,.86);g.bezierCurveTo(-.35,.9,-.35,.6,-.28,.5);g.closePath();g.fillStyle=B2;g.fill();st(g,B3,.025);
  el(g,0,0,.62,.62,0,"#8B6A3E");g.beginPath();g.arc(0,0,.57,2.0,5.75);st(g,CT,.1);
  g.save();g.rotate(S(k*.5)*.16);g.beginPath();g.moveTo(.2,-.36);g.bezierCurveTo(.55,-.2,.75,-.3,.98,-.16);g.bezierCurveTo(1.18,0,1.1,.4,1.0,.7);g.lineTo(.96,9);g.lineTo(.5,9);g.lineTo(.52,.85);g.bezierCurveTo(.48,.55,.25,.5,.02,.4);g.closePath();g.fillStyle=B1;g.fill();st(g,B3,.022);el(g,0,0,.46,.46,0,B1);el(g,0,0,.46,.46,0);st(g,CT,.075);el(g,-.13,-.14,.14,.1,-.6,"rgba(255,255,255,.45)");g.restore();}
function knee(g,c,k){const bone=(p,f)=>{g.beginPath();p();g.closePath();g.fillStyle=f||B1;g.fill();st(g,B3,.022);};
  bone(()=>{g.moveTo(.66,.42);g.bezierCurveTo(.86,.36,.9,.56,.82,.7);g.lineTo(.8,9);g.lineTo(.62,9);g.lineTo(.64,.7);},B2);
  for(const s of[-1,1]){g.beginPath();g.moveTo(s*.66,-.5);g.quadraticCurveTo(s*.86,.02,s*.7,.56);st(g,LIG,.075);}
  for(const [a,b,q] of[[-.13,.15,"#D9CDB4"],[.13,-.15,"#F3EBDB"]]){g.beginPath();g.moveTo(a,-.32);g.lineTo(b,.24);st(g,q,.1);}
  bone(()=>{g.moveTo(-.28,-9);g.lineTo(-.28,-1.05);g.bezierCurveTo(-.32,-.8,-.7,-.7,-.7,-.38);g.bezierCurveTo(-.7,-.02,-.22,0,-.15,-.26);g.quadraticCurveTo(0,-.42,.15,-.26);g.bezierCurveTo(.22,0,.7,-.02,.7,-.38);g.bezierCurveTo(.7,-.7,.32,-.8,.28,-1.05);g.lineTo(.28,-9);});
  bone(()=>{g.moveTo(-.7,.18);g.quadraticCurveTo(-.4,.24,-.1,.2);g.lineTo(0,.12);g.lineTo(.1,.2);g.quadraticCurveTo(.4,.24,.7,.18);g.bezierCurveTo(.72,.5,.36,.6,.3,.95);g.lineTo(.27,9);g.lineTo(-.27,9);g.lineTo(-.3,.95);g.bezierCurveTo(-.36,.6,-.72,.5,-.7,.18);});
  for(const s of[-1,1]){g.beginPath();g.ellipse(s*.42,-.36,.27,.28,0,.25,Math.PI-.25);st(g,CT,.06);
    for(const [a,b] of[[.72,.46],[.15,.33]]){g.beginPath();g.moveTo(s*a,-.13);g.lineTo(s*a,.17);g.quadraticCurveTo(s*(a+b)/2,.16,s*b,.09);g.quadraticCurveTo(s*(a+b)/2,.04,s*a,-.13);g.fillStyle="#6FB0CC";g.fill();}}}

/* ===== บท 28 ===== */
const nuc=(g,x,y,a,b,r)=>{el(g,x,y,a,b,r||0,PUR);el(g,x-a*.25,y-b*.2,a*.25,b*.25,0,"rgba(255,255,255,.3)");};
const strip=(g,r,f,a)=>{g.beginPath();for(let x=Math.floor(r.x0/.085)*.085;x<r.x1;x+=.085){g.moveTo(x,r.y0);g.lineTo(x+(a||0),r.y1);}st(g,f,.032);};
const skel=(g,r)=>{box(g,r.x0,r.y0,r.x1,r.y1,"#DB7F76");strip(g,r,"#A9443F");const n=Math.max(2,Math.round((r.y1-r.y0)/.34)),H=(r.y1-r.y0)/n;for(let j=0;j<=n;j++){const y=r.y0+j*H;box(g,r.x0,y-.02,r.x1,y+.02,"#F6DDD6");for(let x=Math.floor(r.x0/.7)*.7;x<r.x1;x+=.7)nuc(g,x+h2(j,x*10|0)*.4,y+.055,.085,.026);}};
const card=(g,r)=>{box(g,r.x0,r.y0,r.x1,r.y1,"#D06A63");strip(g,r,"rgba(150,48,46,.62)");const n=Math.max(2,Math.round((r.y1-r.y0)/.34)),H=(r.y1-r.y0)/n,L=1.05;for(let j=0;j<=n;j++){const y=r.y0+j*H,o=(j%2)*.52;for(let x=Math.floor(r.x0/L)*L-L;x<r.x1+L;x+=L){g.beginPath();g.moveTo(x+o-.36,y);g.quadraticCurveTo(x+o,y-.075,x+o+.36,y+.01);g.quadraticCurveTo(x+o,y+.075,x+o-.36,y);g.fillStyle="#F6DDD6";g.fill();
    if(j<n){const X=x+o+.5,q=H/4;g.beginPath();g.moveTo(X,y+.01);g.lineTo(X,y+q);g.lineTo(X+.05,y+q);g.lineTo(X+.05,y+q*2);g.lineTo(X-.02,y+q*2);g.lineTo(X-.02,y+q*3);g.lineTo(X+.04,y+q*3);g.lineTo(X+.04,y+H-.01);st(g,"#5A1420",.032);nuc(g,x+o,y+H/2,.095,.052);}}}};
const smoo=(g,r)=>{box(g,r.x0,r.y0,r.x1,r.y1,"#F3D3CB");const H=.15,L=1.3;for(let j=0;j<=(r.y1-r.y0)/H+1;j++){const y=r.y0+j*H,o=(j%2)*L/2+h2(j,3)*.1;for(let x=Math.floor(r.x0/L)*L-L;x<r.x1+L;x+=L){g.beginPath();g.moveTo(x+o-.66,y);g.bezierCurveTo(x+o-.2,y-.1,x+o+.2,y-.1,x+o+.66,y);g.bezierCurveTo(x+o+.2,y+.1,x+o-.2,y+.1,x+o-.66,y);g.fillStyle=j%3?"#E09A8E":"#D98B80";g.fill();st(g,"#B4655C",.01);nuc(g,x+o,y,.12,.026);}}};
function sarc(g,c,k,v){const a=(1-C(k*.9))/2,L=1.62-a*.42,tk=.45,tn=.52,d=.3;box(g,v.x0,v.y0,v.x1,v.y1,"#2A1838");g.lineCap="round";
  for(let i=Math.floor(v.x0/L)-1;i<=v.x1/L+1;i++){const z=i*L+L/2,m=i*L;box(g,m-tk,v.y0,m+tk,v.y1,"rgba(230,120,120,.16)");
    for(let j=Math.floor(v.y0/d);j<=v.y1/d+1;j++){const y=j*d,t=y+d/2;g.beginPath();g.moveTo(z-tn,t);g.lineTo(z+tn,t);st(g,"#7FC4E8",.035);g.beginPath();g.moveTo(m-tk,y);g.lineTo(m+tk,y);st(g,"#E8656B",.075);
      g.beginPath();for(let q=.14;q<tk;q+=.09)for(const s of[-1,1])for(const u of[-1,1]){g.moveTo(m+s*q,y);g.lineTo(m+s*(q+.035-a*.03),y+u*.095);}st(g,"#F29A98",.022);}
    g.beginPath();for(let y=Math.floor(v.y0/.15)*.15,n=0;y<v.y1+.15;y+=.15,n++)g.lineTo(z+(n%2?.025:-.025),y);st(g,"#F5D06B",.045);g.beginPath();g.moveTo(m,v.y0);g.lineTo(m,v.y1);st(g,"rgba(255,235,220,.5)",.018);}}
function nmj(g,c,k,v){g.beginPath();g.moveTo(v.x0,9);g.lineTo(v.x0,.32);for(let x=Math.floor(v.x0/.24)*.24;x<v.x1+.24;x+=.24){if(Math.abs(x+.12)<.8){g.lineTo(x+.03,.32);g.bezierCurveTo(x+.08,.34,x+.06,.62,x+.12,.62);g.bezierCurveTo(x+.18,.62,x+.16,.34,x+.21,.32);}else g.lineTo(x+.24,.32);}g.lineTo(v.x1+.3,9);g.closePath();g.fillStyle="#C9625C";g.fill();st(g,"#F2B5A8",.03);
  g.save();g.beginPath();g.rect(v.x0,.78,v.x1-v.x0,9);g.clip();strip(g,{x0:v.x0,x1:v.x1,y0:.78,y1:v.y1},"rgba(130,36,40,.55)");g.restore();
  g.beginPath();g.moveTo(-.13,-9);g.lineTo(-.13,-.85);g.bezierCurveTo(-.16,-.6,-.8,-.6,-.82,-.16);g.bezierCurveTo(-.82,.14,-.6,.17,0,.17);g.bezierCurveTo(.6,.17,.82,.14,.82,-.16);g.bezierCurveTo(.8,-.6,.16,-.6,.13,-.85);g.lineTo(.13,-9);g.closePath();g.fillStyle="#F0CF7E";g.fill();st(g,"#B58628",.03);
  for(const s of[-1,1])for(let y=-1.15;y>v.y0-1;y-=.62){g.beginPath();g.roundRect(s*.13+(s<0?-.13:0),y-.56,.13,.54,.06);g.fillStyle="#E8EEF8";g.fill();st(g,"#8FA3C8",.014);}
  el(g,.3,-.3,.17,.075,.3,"#C46A4A");g.beginPath();g.moveTo(.18,-.33);g.lineTo(.25,-.26);g.lineTo(.3,-.35);g.lineTo(.36,-.25);g.lineTo(.42,-.28);st(g,"#7A3118",.016);
  for(let i=0;i<17;i++){const x=-.66+(i%9)*.16,y=-.02-(i/9|0)*.15+h2(i,1)*.06;if(i>8&&x>.05)continue;el(g,x,y,.058,.058,0,"#FFF3D2");st(g,"#A9771A",.014);el(g,x,y,.022,.022,0,"#2E9E7E");}
  for(let i=0;i<20;i++){const p=(h2(i,5)+k*.35)%1;el(g,-.68+h2(i,2)*1.36,.18+p*.13,.017,.017,0,"#45D3A6");}
  for(let x=-.72;x<=.73;x+=.24){box(g,x-.04,.27,x-.01,.36,"#6B4FC0");box(g,x+.01,.27,x+.04,.36,"#6B4FC0");}}
function triad(g,c,k,v){box(g,v.x0,v.y0,v.x1,v.y1,"#B4504D");strip(g,v,"rgba(95,22,32,.5)");const D=2.3;for(let i=Math.floor(v.x0/D)-1;i<=v.x1/D+1;i++){const X=i*D;
  for(let y=Math.floor(v.y0/.26)*.26;y<v.y1+.3;y+=.26)for(const s of[-1,1]){g.beginPath();g.moveTo(X+s*.3,y);g.bezierCurveTo(X+s*.6,y+.16,X+s*.85,y-.14,X+s*D/2,y+.04);st(g,"#6C4A9E",.105);st(g,"#B79BE0",.07);}
  for(const s of[-1,1]){box(g,X+s*.28-.135,v.y0,X+s*.28+.135,v.y1,"#6C4A9E");box(g,X+s*.28-.115,v.y0,X+s*.28+.115,v.y1,"#C9B3EC");for(let y=Math.floor(v.y0/.12)*.12;y<v.y1;y+=.12)el(g,X+s*.28+(h2(y*100|0,s)-.5)*.13,y,.02,.02,0,"#F2B632");}
  box(g,X-.1,v.y0,X+.1,v.y1,"#2C6F93");box(g,X-.075,v.y0,X+.075,v.y1,"#9ED7EE");
  for(let q=0,n=Math.ceil((v.y1-v.y0)*9);q<n;q++){const p=(h2(q,i,4)+k*.12)%1,s=q%2?1:-1;g.globalAlpha=1-p;el(g,X+s*(.42+p*.65),v.y0+h2(q,i)*(v.y1-v.y0),.026,.026,0,"#FFD45A");}g.globalAlpha=1;}}
function arm(g,c,k){const a=(1-C(k*1.1))/2,th=-.35-a*1.05;g.lineCap="round";const bone=(x0,y0,x1,y1,w)=>{g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);st(g,B3,w+.03);st(g,B1,w);};
  const ex=.55,ey=.42,L=1.25,fx=ex+C(th)*L,fy=ey+S(th)*L;bone(-1.05,.42,ex,ey,.15);el(g,-1.08,.38,.17,.17,0,B1);st(g,B3,.018);
  bone(ex,ey,fx,fy,.12);el(g,ex,ey,.13,.13,0,B1);st(g,B3,.018);
  const ix=ex+C(th)*.3,iy=ey+S(th)*.3,sx=-1.0,sy=.2,mx=(sx+ix)/2,my=(sy+iy)/2,len=Math.hypot(ix-sx,iy-sy),an=Math.atan2(iy-sy,ix-sx);
  g.save();g.translate(mx,my);g.rotate(an);g.beginPath();g.moveTo(-len/2,0);g.lineTo(len/2,0);st(g,LIG,.075);const hw=len*.38,W=.21/(hw*1.55);const m=(q)=>{g.moveTo(-hw,0);g.bezierCurveTo(-hw*.45,-W*q*1.5,hw*.45,-W*q*1.5,hw,0);};g.beginPath();m(1);g.bezierCurveTo(hw*.45,W*.95,-hw*.45,W*.95,-hw,0);g.fillStyle="#CE544E";g.fill();st(g,"#8E2A2C",.022);g.beginPath();[.66,.33,0,-.33].forEach(m);st(g,"rgba(255,220,210,.45)",.014);g.restore();}
function fasc(g,c,k,v){box(g,v.x0,v.y0,v.x1,v.y1,"#F4E3D6");grid(v,.44,(x,y,i,j)=>{y*=.88;const q=h2(i,j),t=q<.36?0:q<.6?1:2,r=[.185,.21,.232][t],n=7;g.beginPath();for(let e=0;e<n;e++){const a=e/n*T+q,w=r*(.94+h2(i,j,e+3)*.14);g.lineTo(x+C(a)*w,y+S(a)*w);}g.closePath();g.lineJoin="round";g.fillStyle=["#A5343C","#D0716A","#F0BDB0"][t];g.fill();st(g,["#6E1B26","#9A443F","#C98A7C"][t],.018);
    if(t<2)for(let e=0;e<(t?5:12);e++)el(g,x+(h2(i,j,e+20)-.5)*.24,y+(h2(i,j,e+40)-.5)*.24,.014,.014,0,"#5C1220");nuc(g,x+C(q*T)*r*.86,y+S(q*T)*r*.86,.035,.016,q*T+1.57);el(g,x+.22,y+.12,.026,.026,0,RED);});}

/* ===== บท 29 ===== */
function tube(g,c,k,v){const H=Math.min(6,(v.y1-v.y0)*.84),w=Math.min(.34,H*.16),t=-H/2,b=H/2;g.save();g.beginPath();g.moveTo(-w,t);g.lineTo(-w,b-w);g.arc(0,b-w,w,Math.PI,0,true);g.lineTo(w,t);g.closePath();g.save();g.clip();box(g,-w,t,w,b,"rgba(210,225,255,.22)");const y0=t+H*.07,F=b-y0;box(g,-w,y0,w,b,"#F1CB62");box(g,-w,y0+F*.548,w,y0+F*.56,"#F7F1E6");box(g,-w,y0+F*.56,w,b,"#A91F2B");box(g,-w*.72,t,-w*.44,b,"rgba(255,255,255,.28)");
  g.restore();st(g,"#C9D6F2",.03);g.beginPath();g.roundRect(-w-.06,t-.05,w*2+.12,.08,.04);g.fillStyle="#C9D6F2";g.fill();g.restore();}
function plas(g,c,k,v){box(g,v.x0,v.y0,v.x1,v.y1,"#E7BE5B");const d=(i,j)=>[S(k*.3+h2(i,j)*6)*.05,C(k*.26+h2(j,i)*6)*.05];
  grid(v,.3,(x,y,i,j)=>{const [a,b]=d(i,j);el(g,x+h2(i,j)*.2+a,y+h2(i,j,1)*.2+b,.014,.014,0,"#fff");const q=h2(i,j,7);x+=a;y+=b;if(q<.58){el(g,x,y,.085,.058,q*9,"#D9782F");st(g,"#99470F",.013);}else if(q<.8)Y(g,x,y,q*30,.1,"#3E63B8");else if(q<.93){const t=q*40;g.beginPath();g.moveTo(x-C(t)*.15,y-S(t)*.15);g.lineTo(x+C(t)*.15,y+S(t)*.15);st(g,"#7A3E8E",.022);for(const e of[-1,0,1])el(g,x+C(t)*.15*e,y+S(t)*.15*e,.036,.036,0,"#8E4BA5");}});}
function marrow(g,c,k,v){box(g,v.x0,v.y0,v.x1,v.y1,"#7E2532");grid(v,.27,(x,y,i,j)=>{x+=(h2(i,j)-.5)*.08;y+=(h2(i,j,1)-.5)*.08;const q=h2(i,j,6);if(q<.34)rbc(g,x,y,.082,q*9,.9);else if(q<.6){el(g,x,y,.115,.11,0,"#D98AA0");el(g,x,y,.075,.072,0,PUR);}else if(q<.82){el(g,x,y,.12,.12,0,"#E9C8DC");for(const e of[-1,0,1])el(g,x+e*.045,y+(e?.02:-.02),.038,.034,0,PUR);}else{el(g,x,y,.13,.13,0,"#C7B3E6");el(g,x,y,.095,.095,0,"#46307E");el(g,x+.02,y-.02,.025,.025,0,"#C7B3E6");}});
  grid(v,1.5,(x,y,i,j)=>{const q=h2(i,j,9);x+=.55;y+=.3;if(q<.62){el(g,x,y,.27,.25,0,"#F6E7C4");st(g,"#D3B377",.022);}else{g.beginPath();for(let e=0;e<=10;e++)g.lineTo(x+C(e/10*T)*(.27+(e%2)*.04),y+S(e/10*T)*(.25+(e%2)*.04));g.fillStyle="#DDA9C6";g.fill();for(let e=0;e<5;e++)el(g,x+C(e*1.25)*.1,y+S(e*1.25)*.09,.085,.075,e,PUR);}});}
function flow(g,c,k,v){box(g,v.x0,v.y0,v.x1,v.y1,"#4A101C");for(const [D,r,sp,al] of[[.62,.2,.07,.45],[.74,.3,.13,1]]){const o=k*sp,n=Math.floor(o/D);g.globalAlpha=al;for(let j=Math.floor(v.y0/D)-1;j<=v.y1/D+1;j++)for(let i=Math.floor(v.x0/D)-2;i<=v.x1/D+1;i++){const a=i-n,q=h2(a,j,D*10|0);rbc(g,i*D+(o-n*D)+(j&1?D/2:0)+q*.12,j*D+(h2(a,j,2)-.5)*.2,r,q*3+S(k*.3+q*6)*.2,.42+h2(a,j,4)*.55);}}g.globalAlpha=1;}
function abo(g,c,k,v){box(g,v.x0,v.y0,v.x1,v.y1,"#6B4A1E");const D=2.25,cell=(X,Z)=>{const r=.52;for(let i=0;i<16;i++){const a=i/16*T+S(k*.2)*.05;g.beginPath();g.moveTo(X+C(a)*r,Z+S(a)*r);g.lineTo(X+C(a)*(r+.1),Z+S(a)*(r+.1));st(g,"#F6E7C4",.022);el(g,X+C(a)*(r+.13),Z+S(a)*(r+.13),.048,.048,0,"#FFD45A");}rbc(g,X,Z,r,0,1);};
  grid(v,D,(x,y)=>cell(x,y));grid(v,D,(x,y,i,j)=>{for(let e=0;e<5;e++){const a=e*1.26+.4,X=x+C(a)*1.0+S(k*.4+e)*.03,Z=y+S(a)*.98;Y(g,X,Z,a*2+i,.13,"#8FC0FF");}});}
function wcell(g,x,y,t){const [r,cy,gr]=[[.36,"#EBD6E6","#C79BC0"],[.29,"#A9C3EC",0],[.44,"#BFC7DE",0],[.37,"#F4CFC4","#E2553F"],[.35,"#D9CFEA","#33246B"]][t];el(g,x,y,r,r,0,cy);st(g,"rgba(70,50,110,.55)",.016);
  if(gr&&t!==4)for(let e=0;e<34;e++){const a=e*2.4,q=Math.sqrt((e+.5)/34)*r*.9;el(g,x+C(a)*q,y+S(a)*q,t===3?.034:.012,t===3?.034:.012,0,gr);}
  if(t===0){g.beginPath();[[-.17,-.08],[-.07,.1],[.08,.09],[.17,-.09]].forEach(p=>g.lineTo(x+p[0],y+p[1]));st(g,PUR,.035);[[-.17,-.08],[-.07,.1],[.08,.09],[.17,-.09]].forEach(p=>el(g,x+p[0],y+p[1],.082,.07,p[0]*4,PUR));}
  else if(t===1)el(g,x+.015,y,.235,.235,0,PUR);
  else if(t===2){g.beginPath();g.arc(x-.02,y+.07,.17,Math.PI*1.02,Math.PI*2.05);g.lineCap="round";st(g,PUR,.2);}
  else if(t===3){g.beginPath();g.moveTo(x-.13,y-.03);g.lineTo(x+.13,y-.03);st(g,PUR,.045);el(g,x-.14,y-.03,.11,.13,.2,PUR);el(g,x+.14,y-.03,.11,.13,-.2,PUR);}
  else{el(g,x-.07,y,.13,.15,.4,"#7D68B5");el(g,x+.09,y+.03,.12,.13,-.4,"#7D68B5");for(let e=0;e<24;e++){const a=e*2.4,q=Math.sqrt((e+.5)/24)*r*.88;el(g,x+C(a)*q,y+S(a)*q,.036,.036,0,gr);}}}
function wbc(g,c,k,v){box(g,v.x0,v.y0,v.x1,v.y1,"#F0DDBF");const D=1.0,a=S(k*.25)*.03;grid(v,.5,(x,y,i,j)=>rbc(g,x+.25,y+.25,.16,h2(i,j)*3,.8+h2(j,i)*.2));grid(v,D,(x,y,i,j)=>wcell(g,x+a,y,(((i+j*2)%5)+5)%5));}
function anti(g,c,k,v){box(g,v.x0,v.y0,v.x1,v.y1,"#17384A");grid(v,2.5,(X,Z,i,j)=>{g.save();g.translate(X,Z);g.rotate(-.3+S(k*.3+i)*.05);const n=16;for(let e=0;e<n;e++){const a=e/n*T,x=C(a)*.62,y=S(a)*.33,na=Math.atan2(y/.11,x/.38);g.beginPath();g.moveTo(x,y);g.lineTo(x+C(na)*.09,y+S(na)*.09);st(g,"#C9F09A",.035);if(e%2)Y(g,x+C(na)*.24,y+S(na)*.24,na-Math.PI/2,.15,"#FFD45A");}
    el(g,0,0,.62,.33,0,"#5FA548");st(g,"#2F6A25",.035);g.beginPath();for(let e=0;e<9;e++)g.lineTo(-.34+e*.085,(e%2?.07:-.07));g.lineJoin="round";st(g,"#D9F2C0",.028);g.restore();});grid(v,.9,(x,y,i,j)=>{if(h2(i,j,8)<.5)Y(g,x+.4,y+.45+S(k*.4+i)*.03,h2(i,j)*T,.11,"rgba(255,212,90,.55)");});}
function plug(g,c,k,v){box(g,v.x0,v.y0,v.x1,v.y1,"#6E1822");const W=.42;const o=k*.12,D=.62,n=Math.floor(o/D);for(let j=Math.floor(v.y0/.46)-1;j*.46<.05;j++)for(let i=Math.floor(v.x0/D)-2;i<=v.x1/D+1;i++){const q=h2(i-n,j,3);rbc(g,i*D+o-n*D+(j&1?.3:0),j*.46-.14,.17,q*3,.5+q*.4);}
  box(g,v.x0,W,v.x1,v.y1,"#E8B9A6");for(let y=W+.2;y<v.y1+.1;y+=.12){g.beginPath();g.moveTo(v.x0,y);for(let x=v.x0;x<v.x1;x+=.25)g.quadraticCurveTo(x+.125,y+(h2(x*9|0,y*9|0)-.5)*.14,x+.25,y);st(g,"#C98D78",.03);}
  for(let x=Math.floor(v.x0/.5)*.5;x<v.x1;x+=.5){if(x>-.75&&x<.5)continue;g.beginPath();g.roundRect(x+.01,W-.07,.48,.15,.07);g.fillStyle="#F3A79B";g.fill();st(g,"#B4544A",.014);el(g,x+.25,W,.08,.03,0,PUR);}
  g.beginPath();g.moveTo(-.52,W-.04);g.quadraticCurveTo(-.36,W+.42,0,W+.42);g.quadraticCurveTo(.36,W+.42,.52,W-.04);g.closePath();g.fillStyle="#8A2430";g.fill();
  [[-.36,.42],[-.2,.62],[0,.7],[.2,.62],[.36,.42],[-.13,.44],[.1,.46],[-.25,.26],[-.02,.25],[.22,.26],[-.1,.08],[.1,.09]].forEach(([x,y],i)=>plate(g,x,y+S(k*.8+i)*.006,.105,i));for(let i=0;i<4;i++){const p=(h2(i,2)+k*.08)%1;plate(g,-1.3+p*1.15,-.45+p*.5+h2(i,4)*.12,.075,k*.4+i);}}
const mesh=cut=>function(g,c,k,v){box(g,v.x0,v.y0,v.x1,v.y1,"#4A101C");grid(v,.56,(x,y,i,j)=>rbc(g,x+h2(i,j)*.16,y+h2(i,j,1)*.12,.235,h2(i,j)*3+(cut?S(k*.4+i)*.1:0),.6+h2(j,i)*.35));
  const D=.62,pt=(i,j)=>[i*D+(j&1?D/2:0)+(h2(i,j,11)-.5)*.34,j*D+(h2(i,j,12)-.5)*.34];g.lineCap="round";const br=[];for(let w=0;w<2;w++){g.beginPath();for(let j=Math.floor(v.y0/D)-1;j<=v.y1/D+1;j++)for(let i=Math.floor(v.x0/D)-1;i<=v.x1/D+1;i++){const a=pt(i,j);for(const [e,f] of[[1,0],[0,1],[j&1?1:-1,1]]){const b=pt(i+e,j+f),q=h2(i*3+e,j*3+f,13);if(cut&&q<.62){const s=.22+q*.25;g.moveTo(a[0],a[1]);g.lineTo(a[0]+(b[0]-a[0])*s,a[1]+(b[1]-a[1])*s);if(q<.3&&!w)br.push([a[0]+(b[0]-a[0])*(s+.12),a[1]+(b[1]-a[1])*(s+.12)]);}else{g.moveTo(a[0],a[1]);g.quadraticCurveTo((a[0]+b[0])/2+(q-.5)*.12,(a[1]+b[1])/2+(q-.5)*.12,b[0],b[1]);}}}st(g,w?"#F8E9C6":"#A98647",w?.032:.056);}
  if(cut)br.forEach(([x,y],i)=>{const p=1+S(k*2+i)*.12;el(g,x,y,.062*p,.062*p,0,"#59D6A8");st(g,"#13785A",.016);});else grid(v,1.24,(x,y,i,j)=>plate(g,...pt(Math.round(x/D),Math.round(y/D)),.1,i));};

const o=(n,th,f,b,m)=>({n,th,f,b,m});
window.WDS={
 c27:{s:[o("Joints","ข้อต่อทั่วร่างกาย",body,150,1.05),o("Cartilage","บนลงล่าง: hyaline, elastic, fibro",cart,60,.8),o("Suture","รอยต่อกระดูกกะโหลก มองจากด้านบน",sut,58,.42),o("Intervertebral disc","fibrocartilage คั่นระหว่าง vertebra",disc,60,.46),o("Synovial joint","มีโพรงข้อและ synovial fluid",syn,58,.5),o("Hip joint","ball and socket ขยับได้หลายทิศ",hip,52,.44),o("Knee joint","มี meniscus และ cruciate ligament",knee,58,.5)],lab:[1,0,2,3,4,5,6,0,0],tutor:[1,0,2,3,4,5,6]},
 c28:{s:[o("Muscle tissue","บนลงล่าง: skeletal, cardiac, smooth",(g,c,k,v)=>thirds(v,[skel,card,smoo])(g),60,.8),o("Sarcomere","จาก Z line ถึง Z line",sarc,56,.62),o("Neuromuscular junction","axon terminal ปล่อย ACh",nmj,56,.52),o("Triad","T-tubule ขนาบด้วย SR ปล่อย Ca²⁺",triad,60,.7),o("Whole muscle","แรงรวมของทั้งมัด",arm,58,.42),o("Muscle fascicle","หน้าตัด: fiber แต่ละชนิดปนกัน",fasc,60,.8),o("Smooth muscle","cell รูปกระสวย ไม่มีลาย",(g,c,k,v)=>smoo(g,v),70,.8),o("Cardiac muscle","เชื่อมกันด้วย intercalated disc",(g,c,k,v)=>card(g,v),70,.8)],lab:[0,1,2,3,4,5,2,6,7,0,0],tutor:[0,1,2,3,4,5,2,6,7]},
 c29:{s:[o("Red blood cells","จาน biconcave ไม่มี nucleus",flow,60,.7),o("Blood layers","บนลงล่าง: plasma, buffy coat, RBC",tube,60,.6),o("Plasma","albumin, globulin และ fibrinogen",plas,72,.8),o("Red bone marrow","แหล่งสร้างเม็ดเลือด",marrow,66,.8),o("RBC หมู่ A","มี antigen A บนผิว และ anti-B ใน plasma",abo,60,.5),o("White blood cells","5 ชนิด ต่างกันที่ granule และ nucleus",wbc,60,.6),o("Antibody","จับ antigen บนผิวเชื้อ",anti,60,.55),o("Platelet plug","platelet เกาะ collagen ตรงรอยแตก",plug,58,.5),o("Fibrin mesh","เส้นใย fibrin จับเม็ดเลือดไว้",mesh(false),62,.7),o("Fibrinolysis","plasmin (จุดเขียว) ตัด fibrin",mesh(true),62,.7)],lab:[1,2,3,0,4,5,6,7,8,9,0,0],tutor:[1,2,3,0,4,5,6,7,8,9]}};
})();
