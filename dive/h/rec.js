/* ระบบดึงความจำ ใช้ร่วมกันทุกบท: ซ่อนคำใน Tutor · ถามก่อนออกจากหัวข้อใน Explore · ถามหลังจบฉากใน ดู · เก็บการ์ดไปทวนข้ามวัน */
window.RC=window.RC||(function(){
"use strict";
const ls={g(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},s(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const day=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5),IV=[1,3,7,14,30],K="dive-srs";
const strip=t=>String(t==null?"":t).replace(/<[^>]+>/g,"").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/\s+/g," ").trim();
const ch=()=>{try{const m=/^#([a-z]{2}\d\d)-/.exec(parent.location.hash);if(m)return m[1]}catch(e){}return window.CID||""};
const key=(c,q)=>c+"|"+strip(q).slice(0,70);
/* r: 0 ลืม · 1 เกือบ · 2 นึกออก */
function mark(q,a,r,c){c=c||ch();if(!c||!q||!a)return;const S=ls.g(K,{}),k=key(c,q),x=S[k]||{b:-1,n:0};x.c=c;x.q=strip(q).slice(0,260);x.a=strip(a).slice(0,420);x.n++;const t=day();
  if(r===0){x.b=0;x.d=t+1;x.l=(x.l||0)+1;}else if(r===1){x.b=0;x.d=t+1;}else{if(x.d==null||x.d<=t||x.b<0)x.b=Math.min(4,x.b+1);x.d=t+IV[x.b];}
  S[k]=x;const ks=Object.keys(S);if(ks.length>1400)ks.sort((p,q)=>S[q].d-S[p].d).slice(0,ks.length-1300).forEach(p=>delete S[p]);ls.s(K,S);try{parent.__rcRefresh&&parent.__rcRefresh()}catch(e){}}
const all=()=>ls.g(K,{}),due=c=>{const S=all(),t=day();return Object.values(S).filter(x=>x.d<=t&&(!c||x.c===c)).sort((a,b)=>a.b-b.b||a.d-b.d)};
return {ls,day,strip,ch,key,mark,all,due};
})();
(function(){
"use strict";
const RC=window.RC,ls=RC.ls,strip=RC.strip;if(window.RC_PAGE)return;
const $$=(s,r)=>[...(r||document).querySelectorAll(s)],esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const vis=e=>!!(e&&e.getClientRects().length);
const css=document.createElement("style");css.textContent=`
.rcm{cursor:pointer;border-radius:7px;background:repeating-linear-gradient(135deg,#e9dfcf 0 7px,#f3ecdf 7px 14px)!important;color:transparent!important;box-shadow:inset 0 0 0 1px #cdbda5;padding:1px 6px;-webkit-user-select:none;user-select:none}.rcm *{visibility:hidden!important}.rcm:focus-visible{outline:2px solid #2360ae;outline-offset:2px}
.rcd{border-radius:7px;background:#dff1e4!important;color:#17492b!important;padding:1px 5px}.rcd.f{background:#fde6e0!important;color:#8c2f1f!important}
.rcx{all:unset;box-sizing:border-box;cursor:pointer;margin:0 2px 0 4px;padding:1px 9px;border-radius:99px;border:1px solid #d8c3b6;font-size:12.5px;line-height:1.7;color:#8c3a24;background:#fff;white-space:nowrap}.rcx:focus-visible{outline:2px solid #2360ae}
.rcbar{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;margin:0 0 12px;padding:8px 12px;border-radius:12px;background:#f3ecdf;color:#4b3e31;font-size:14px;line-height:1.5}.rcbar span{flex:1 1 180px}.rcbar button{all:unset;box-sizing:border-box;cursor:pointer;padding:5px 12px;border-radius:10px;border:1px solid #cdbda5;background:#fff;font-weight:600;font-size:13.5px}.rcbar button:focus-visible{outline:2px solid #2360ae}
.rcov{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:14px;background:rgba(30,22,18,.55);overflow:auto;overscroll-behavior:contain;font-family:"IBM Plex Sans Thai Looped","IBM Plex Sans Thai",sans-serif}
.rcb{box-sizing:border-box;width:min(560px,100%);max-height:calc(100dvh - 28px);overflow:auto;background:#fffdf9;color:#2b2523;border-radius:20px;padding:18px 18px 16px;font-size:16px;line-height:1.6;box-shadow:0 24px 60px -20px rgba(0,0,0,.6)}
.rcb h3{margin:0 0 4px;font-size:20px;line-height:1.35;color:#2b2523}.rcb p{margin:0 0 10px;color:#695c54;font-size:15px}.rcb textarea{box-sizing:border-box;width:100%;min-height:74px;resize:vertical;border:1.5px solid #d9cbb8;border-radius:12px;padding:10px 12px;font:inherit;background:#fff;color:inherit}.rcb textarea:focus{outline:2px solid #2360ae;border-color:transparent}
.rcq{border:1px solid #e2d9cc;border-radius:14px;padding:11px 13px;margin:0 0 10px;background:#fff}.rcq b{display:block;font-size:16px;color:#2b2523}.rcq .a{margin-top:6px;padding-top:6px;border-top:1px dashed #d9cbb8;overflow-wrap:anywhere}
.rcr{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.rcr button{font:inherit;font-weight:600;font-size:15px;min-height:42px;padding:7px 15px;border-radius:12px;border:1.5px solid #d9cbb8;background:#fff;color:#2b2523;cursor:pointer;flex:1 1 auto}.rcr button.p{background:#7c3f25;border-color:#7c3f25;color:#fff}.rcr button.t{flex:0 0 auto;border-color:transparent;background:none;color:#695c54;font-weight:500;text-decoration:underline;text-underline-offset:3px}.rcr button.y{border-color:#7fbf95;background:#eaf7ee;color:#17492b}.rcr button.n{border-color:#e3b3a5;background:#fdf0ec;color:#8c2f1f}.rcr button:focus-visible{outline:2px solid #2360ae;outline-offset:2px}`;
document.head.appendChild(css);
const on=k=>ls.g("dive-rc-"+k,1)!==0;
let ov=null;function modal(html){close();ov=document.createElement("div");ov.className="rcov";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.innerHTML='<div class="rcb">'+html+'</div>';document.body.appendChild(ov);const f=ov.querySelector("textarea,button");if(f)try{f.focus({preventScroll:true})}catch(e){}return ov.firstChild;}
function close(){if(ov){ov.remove();ov=null;}}
document.addEventListener("keydown",e=>{if(ov){e.stopPropagation();if(e.key==="Escape"){const s=ov.querySelector("[data-skip]");if(s)s.click();}}},true);

/* ---------- 1 Tutor: ซ่อนคำสำคัญ ให้นึกก่อนแตะ ---------- */
const TV='#tutorView,[data-v="tutor"],#pane-tutor,#player.player';
function maskRoot(root){
  if(!vis(root))return;const body=root.querySelector(".pbody")||root.querySelector(".step")||root.querySelector("#tMain")||root;if(root.id==="pane-tutor"&&!body.matches(".step"))return;const bf=!!body.querySelector(".bubble li")&&!body.querySelector(".pts,.tutorline");
  if(!vis(body)||!bf&&body.querySelector(".opts,[data-o]")||body.dataset.rc)return;
  const bub=bf||body.matches(".step")?".nobub":".bubble";
  if(bf)$$(".bubble li",body).forEach(e=>{if(e.querySelector(".rcw"))return;const w=document.createTreeWalker(e,4);let t;while(t=w.nextNode()){const i=t.data.search(/(:| =| →) /);if(i<2||t.parentNode!==e)continue;const k=t.data.indexOf(" ",i+1)+1,r=document.createRange();r.setStart(t,k);r.setEndAfter(e.lastChild);const L=strip(r.toString()).length;if(L<2||L>70)break;const b=document.createElement("b");b.className="rcw";b.style.fontWeight="inherit";b.appendChild(r.extractContents());e.appendChild(b);break;}});
  const bl=$$("li,p",body).filter(e=>vis(e)&&!e.closest(bub)&&!e.closest("aside,button,.tutorline,.meta,.why,.ana,.rcbar,.index,.chcards,.rcsay,label")&&!e.querySelector("li,button,input,svg"));let n=0;const M=[];
  bl.forEach(e=>{if(n>=7)return;let t=bf?$$(".rcw",e):$$("b,strong",e).filter(x=>!x.closest("b b,strong b,.rcm"));if(!t.length)t=$$("mark",e);t=t.filter(x=>{const L=strip(x.textContent).length;return L>1&&L<(bf?72:46)});const L=strip(e.textContent).length;
    if(!t.length)return;const c=bf?t:t.length>1?t.slice(1).slice(0,2):L>2.2*strip(t[0].textContent).length&&L>24?[t[0]]:[];c.forEach(x=>{if(n<7){M.push([x,e]);n++;}});});
  if(!M.length)return;body.dataset.rc="1";
  const bar=document.createElement("div");bar.className="rcbar";bar.innerHTML='<span></span><button type="button"></button>';const host=(M[0][1].closest("ul,ol")||M[0][1]);host.parentNode.insertBefore(bar,host);
  const say=bar.querySelector("span"),bt=bar.querySelector("button");let left=0;
  const cue=(x,e)=>{const c=e.cloneNode(true);$$("[data-rci]",c).forEach(y=>{if(y.dataset.rci===x.dataset.rci)y.textContent=" ____ ";});$$(".rcx",c).forEach(y=>y.remove());return strip(c.textContent);};
  const paint=()=>{say.textContent=left?"นึกคำที่ซ่อนไว้ก่อน แล้วค่อยแตะ · เหลือ "+left+" คำ":"ครบแล้ว ปิดจอแล้วลองพูดทั้งหมดอีกรอบ";bt.textContent=left?"เฉลยทั้งหมด":"ซ่อนอีกครั้ง";};
  const open=(x,e,quiet)=>{if(!x.classList.contains("rcm"))return;x.classList.remove("rcm");x.classList.add("rcd");x.removeAttribute("role");x.removeAttribute("tabindex");x.removeAttribute("aria-label");left--;const q=cue(x,e),a=strip(x.textContent);
    if(!quiet){RC.mark(q,a,2);const f=document.createElement("button");f.type="button";f.className="rcx";f.textContent="นึกไม่ออก";f.onclick=v=>{v.stopPropagation();x.classList.add("f");RC.mark(q,a,0);f.remove();};x.after(f);}paint();};
  const hide=()=>{left=0;M.forEach(([x,e],i)=>{const nx=x.nextElementSibling;if(nx&&nx.classList.contains("rcx"))nx.remove();x.dataset.rci=i;x.classList.remove("rcd","f");x.classList.add("rcm");x.setAttribute("role","button");x.tabIndex=0;x.setAttribute("aria-label","คำที่ซ่อนไว้ แตะเพื่อดูเฉลย");x.onclick=()=>open(x,e);x.onkeydown=k=>{if(k.key==="Enter"||k.key===" "){k.preventDefault();open(x,e);}};left++;});paint();};
  bt.onclick=()=>{if(left)M.forEach(([x,e])=>open(x,e,1));else hide();};hide();
}
/* กดถัดไปทั้งที่ยังมีคำซ่อน = เฉลยให้เห็นก่อน 1 ครั้ง */
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("#tNext,#nextBtn");if(!b||b.dataset.rcok)return;const m=$$(".rcm").filter(vis);if(!m.length)return;e.preventDefault();e.stopImmediatePropagation();const bt=$$(".rcbar button").find(vis);if(bt)bt.click();const s=$$(".rcbar span").find(vis);if(s)s.textContent="นี่คือคำที่ยังไม่ได้นึก อ่านแล้วกดถัดไปได้เลย";},true);

/* ---------- 2 Explore: ก่อนไปหัวข้อถัดไป บอกให้ได้ว่าหัวข้อนี้พูดเรื่องอะไร ---------- */
const NEXT='.lpager [data-g="1"],.lpager [data-go],.pgnav a.pri,.pager [data-pg="1"],.pager [data-go]';
function ixNow(){const b=$$(".ix,.ixb").find(vis);if(!b)return null;const r=[...b.children].map(d=>{const l=d.querySelector("b,strong,dt,.k");return [l?strip(l.textContent):"",strip(d.textContent).slice(l?strip(l.textContent).length:0).trim()]}).filter(x=>x[1]);if(!r.length)return null;
  let h="";const hs=$$("h2,h3").filter(x=>vis(x)&&!x.closest("header,.hero,.anbox,.anm,.anim")),y=b.getBoundingClientRect().top;hs.forEach(x=>{if(x.getBoundingClientRect().top<=y+4)h=strip(x.textContent)});{const c=curChip();if(c)h=strip(c.textContent).replace(/^\d+/,'')}const nl=v=>v.replace(/^(หัวข้อนี้บอกอะไร|นึกภาพแบบนี้|เชื่อมกับ)\s*/,"");r.forEach(x=>{if(!x[0]){const m=x[1].match(/^(หัวข้อนี้บอกอะไร|นึกภาพแบบนี้|เชื่อมกับ)/);if(m)x[0]=m[1]}x[1]=nl(x[1])});return {t:h.replace(/^\d+\s*·\s*/,"")||"หัวข้อนี้",goal:r[0][1],pic:(r.find(x=>/นึกภาพ/.test(x[0]))||["",""])[1]};}
const cOn=x=>x.classList.contains("on")||x.classList.contains("active")||/true|page/.test(x.getAttribute("aria-selected")||x.getAttribute("aria-current")||x.getAttribute("aria-pressed")||"");
const curChip=()=>/\/bi\//.test(location.pathname)?$$("nav a,nav button").filter(vis).find(cOn):null;
const nextChip=e=>{if(!/\/bi\//.test(location.pathname)||!e.target.closest)return null;const a=e.target.closest("nav a,nav button");if(!a)return null;const L=$$("nav a,nav button").filter(x=>vis(x)&&x.closest("nav")===a.closest("nav")),i=L.findIndex(cOn);return i>=0&&L[i+1]===a?a:null;};
window.addEventListener("click",e=>{const b=nextChip(e)||(e.target.closest&&e.target.closest(NEXT));if(!b||b.dataset.rcok||!on("exit"))return;const x=ixNow();if(!x)return;const k="dive-rcx",S=ls.g(k,{}),id=RC.ch()+"|"+x.t.slice(0,40);if(S[id]===RC.day())return;
  e.preventDefault();e.stopImmediatePropagation();const go=()=>{S[id]=RC.day();const ks=Object.keys(S);if(ks.length>400)ks.forEach(q=>{if(S[q]<RC.day()-2)delete S[q]});ls.s(k,S);close();b.dataset.rcok=1;b.click();setTimeout(()=>{delete b.dataset.rcok},50);};
  const m=modal('<h3>ก่อนไปต่อ: '+esc(x.t)+'</h3><p>หัวข้อนี้บอกอะไร ลองพูดหรือพิมพ์ 1 ประโยค โดยไม่เลื่อนกลับไปดู</p><textarea aria-label="คำตอบของฉัน" placeholder="พิมพ์ หรือพูดในใจก็ได้"></textarea><div class="rcr"><button type="button" class="p" data-s>เทียบกับเฉลย</button><button type="button" class="t" data-skip>ข้าม</button></div>');
  m.querySelector("[data-skip]").onclick=go;m.querySelector("[data-s]").onclick=()=>{const v=m.querySelector("textarea").value.trim();m.innerHTML='<h3>'+esc(x.t)+'</h3>'+(v?'<div class="rcq"><small>ของฉัน</small><div>'+esc(v)+'</div></div>':'')+'<div class="rcq"><small>เฉลย</small><b>'+esc(x.goal)+'</b>'+(x.pic?'<div class="a">นึกภาพ: '+esc(x.pic)+'</div>':'')+'</div><p>ใจความตรงกันไหม</p><div class="rcr"><button type="button" class="n" data-r="0">ยังไม่ตรง เก็บไว้ทวน</button><button type="button" class="y" data-r="2">ตรง</button></div>';
    m.querySelectorAll("[data-r]").forEach(q=>q.onclick=()=>{RC.mark("หัวข้อ “"+x.t+"” บอกอะไร",x.goal+(x.pic?" · นึกภาพ: "+x.pic:""),+q.dataset.r);go();});m.querySelector(".y").focus();};
},true);

/* ---------- 3 ดู: จบฉากแล้วถามก่อนไปฉากต่อไป ---------- */
const FC=document.querySelector(".facts"),FH=FC&&(FC.closest(".card,.panel,.info")||FC).parentNode;
if(FC&&document.getElementById("play")){
  const read=()=>({t:strip((document.querySelector(".card h2,.panel h2,.info h2,h2")||{}).textContent),f:$$(".facts .f").map(x=>[strip((x.querySelector("dt")||{}).textContent),strip((x.querySelector("dd")||{}).textContent)]).filter(x=>x[0]&&x[1])});
  const cover=s=>!s.f.length||/^บทนี้มี/.test(s.f[0][0])||s.f.every(x=>/^ฉาก \d/.test(x[0]));
  let last=read(),asked={},tm=0,skip=0,armed=0;setTimeout(()=>armed=1,900);
  const tb=document.createElement("button");tb.type="button";tb.className="rcx";tb.style.cssText="padding:5px 12px;font-size:13px;margin:0";const pt=()=>{tb.textContent="ถามหลังจบฉาก: "+(on("film")?"เปิด":"ปิด");tb.setAttribute("aria-pressed",String(on("film")))};tb.onclick=()=>{ls.s("dive-rc-film",on("film")?0:1);pt()};pt();const row=document.querySelector(".controls .row")||document.querySelector(".controls");if(row)row.appendChild(tb);
  new MutationObserver(()=>{clearTimeout(tm);tm=setTimeout(()=>{const n=read();if(n.t===last.t)return;const p=last;last=n;if(!armed||!on("film")||cover(p)||asked[p.t])return;asked[p.t]=1;ask(p);},60);}).observe(FH,{childList:true,subtree:true,characterData:true});
  const qf=x=>{const m=x[0].match(/^(.+?)\s*(→|⊣|⊃|=|↔)\s*(.+)$/);return m?[m[1]+' '+m[2]+' ?',x[1].includes(m[3])?x[1]:m[3]+' · '+x[1]]:[x[0]+' ?',x[1]]};
  function ask(p){const pb=document.getElementById("play"),was=/หยุด/.test(pb.getAttribute("aria-label")||"");if(was)pb.click();const pool=p.f.filter(x=>!/^นึกภาพ/.test(x[0])&&x[1].length>2),q=pool.sort(()=>Math.random()-.5).slice(0,2);if(!q.length){if(was)pb.click();return;}
    const end=()=>{close();if(was){try{window.__replayScene?(window.__replayScene(),0):0}catch(e){}pb.click();}};
    const m=modal('<h3>'+esc(p.t)+'</h3><p>จากฉากที่แล้ว นึกคำตอบก่อน แล้วค่อยเปิด</p>'+q.map((x,i)=>'<div class="rcq" data-i="'+i+'"><b>'+esc(qf(x)[0])+'</b><div class="rcr"><button type="button" data-s>เปิดคำตอบ</button></div></div>').join("")+'<div class="rcr"><button type="button" class="p" data-go hidden>ไปฉากต่อไป</button><button type="button" class="t" data-skip>ข้าม</button></div>');let k=0;const fin=()=>{if(++k>=q.length){const g=m.querySelector("[data-go]");g.hidden=false;m.querySelector("[data-skip]").hidden=true;g.focus();}};
    m.querySelectorAll(".rcq").forEach(c=>{const x=q[+c.dataset.i];c.querySelector("[data-s]").onclick=()=>{c.innerHTML='<b>'+esc(x[0])+'</b><div class="a">'+esc(qf(x)[1])+'</div><div class="rcr"><button type="button" class="n" data-r="0">นึกไม่ออก</button><button type="button" class="y" data-r="2">นึกออก</button></div>';c.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{RC.mark(qf(x)[0]+" ("+p.t+")",qf(x)[1],+b.dataset.r);c.querySelector(".rcr").remove();fin();});};});
    m.querySelector("[data-go]").onclick=end;m.querySelector("[data-skip]").onclick=end;}
}
/* ---------- 4 สอบ: ข้อที่ผิดเข้าคิวทวน ---------- */
window.RCW=L=>L.forEach(([q,ok])=>{if(q&&!ok&&q.o){const a=Array.isArray(q.a)?q.a.map(i=>q.o[i]).join(" · "):q.o[q.a];RC.mark(q.q,a+(q.e?" · "+q.e:""),0);}});
if(document.querySelector(TV)||document.querySelector("#labView")){let t=0;const run=()=>{t=0;$$(TV).forEach(maskRoot)};new MutationObserver(()=>{if(!t)t=setTimeout(run,40)}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["hidden"]});run();}
})();
