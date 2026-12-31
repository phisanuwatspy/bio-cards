/* ตรวจเกม "หาให้เจอ" ทุกข้อของวิชาที่เปิดอยู่: วางใน console แล้วรอ window.PT.done
   แตะกลางชิ้นที่ถูกจริง แล้วดูว่าระบบตัดสินถูก · คืนค่า localStorage เดิมทั้งหมด */
{const Z=new Map();let id=1;const ch=new MessageChannel(),L=[];ch.port1.onmessage=()=>{const i=L.shift(),f=Z.get(i);if(f){Z.delete(i);f(performance.now());}};window.requestAnimationFrame=f=>{Z.set(++id,f);L.push(id);ch.port2.postMessage(0);return id;};window.cancelAnimationFrame=i=>Z.delete(i);}
window.PT={done:0,n:0,bad:[],small:[],lay:[],amb:[]};(async()=>{const P=window.PT,Q=FIND.Q,keep=JSON.stringify(localStorage),fr=()=>new Promise(r=>requestAnimationFrame(()=>r()));
for(const id in Q)for(let i=0;i<Q[id].length;i++){const all=Q[id][i];for(let n=1;n<all.length;n++){P.n++;const key=id+" "+i+" "+n+" "+all[n][1];Q[id][i]=[all[0],all[n]];
 FIND.open(id,i);await fr();await fr();const r=FIND.dbg(),el=document.getElementById("fg"),c=el.querySelector(".sc"),W=c.width,H=c.height,d=W/c.clientWidth;
 const mk=q=>FIND.mask(c.getContext("2d").getImageData(0,0,W,H).data,W,H,q,r.s,d,{c,id,i,k:r.k}),mid=M=>{let sx=0,sy=0,m=0;for(let y=0;y<H;y+=2)for(let x=0;x<W;x+=2)if(M.m[y*W+x]){sx+=x;sy+=y;m++;}if(!m)return null;sx/=m;sy/=m;let b=null,bd=1e9;for(let y=0;y<H;y+=2)for(let x=0;x<W;x+=2)if(M.m[y*W+x]){const q=(x-sx)**2+(y-sy)**2;if(q<bd){bd=q;b=[x,y];}}return b;};
 const M=mk(all[n]),p=mid(M);if(!p){P.bad.push(key+" ไม่มีชิ้น");Q[id][i]=all;FIND.close();continue;}if(M.n/d/d<90)P.small.push(key+" "+Math.round(M.n/d/d)+"px");
 for(let j=1;j<all.length;j++)if(j!==n&&all[j][1]!==all[n][1]){const Mj=mk(all[j]),o=mid(Mj);if(o&&FIND.near(M.m,W,H,o[0],o[1],(M.n<W*H*.004?22:14)*d)&&(FIND.near(M.m,W,H,o[0],o[1],1.5*d)||Mj.n>=M.n*6))P.amb.push(key+" <- "+all[j][1]);}
 const b=c.getBoundingClientRect(),ev=t=>new PointerEvent(t,{bubbles:true,clientX:b.left+p[0]/d,clientY:b.top+p[1]/d,pointerType:"touch"});const tg=el.querySelector(".fg-s");tg.dispatchEvent(ev("pointerdown"));if(r.res[0]==null)tg.dispatchEvent(ev("pointerup"));
 if(r.res[0]!==true)P.bad.push(key+" ตัดสินผิด");await fr();
 if(el.scrollHeight>innerHeight+1||el.scrollWidth>innerWidth+1)P.lay.push(key+" ล้น");el.querySelectorAll(".fg-q b,.fg-f p,.fg-b button").forEach(e=>{const q=e.getBoundingClientRect();if(q.bottom>innerHeight+1||q.right>innerWidth+1||q.left<-1||e.scrollWidth>e.clientWidth+1)P.lay.push(key+" "+e.tagName+" "+Math.round(q.bottom));});
 Q[id][i]=all;FIND.close();}}
localStorage.clear();const K=JSON.parse(keep);for(const k in K)localStorage.setItem(k,K[k]);P.done=1;})().catch(e=>{window.PT.err=String(e)+(e.stack||"")});
