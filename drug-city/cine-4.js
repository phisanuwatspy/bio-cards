/* โหมดหนังสั้น v4 · จบฉากแล้วหยุดถาม (RQ.film + RC) · เสียงพากย์ที่อัดไว้ (voice/<scene>.mp3 + คิวเวลาใน NARR) + ซับตรงกับเสียง + ไฮไลต์แถวการ์ด + letterbox + SFX
   ฟัง event 'scene' / 'playstate' · __cineDur = ความยาวฉาก · __cineHold(adv) = รอพากย์จบก่อนเปลี่ยนฉาก · __cineRows(key) = เวลาที่แถวในภาพโผล่ */
(function(){
"use strict";
const stage=document.getElementById('stage');if(!stage)return;
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let cfg=Object.assign({film:true,voice:true,sfx:true,ask:true},LS.get('dcity-cine4',{}));const RATES=[1,1.15,1.3,.85];if(!RATES.includes(cfg.spd))cfg.spd=1;
const css=`
.cine-bar{position:absolute;left:0;right:0;height:0;background:#000;z-index:6;transition:height .7s cubic-bezier(.6,0,.2,1);pointer-events:none}
.cine-bar.t{top:0}.cine-bar.b{bottom:0}
.film .cine-bar.in{height:7.5%}
.cine-sub{position:absolute;left:50%;bottom:9.5%;transform:translateX(-50%);z-index:7;max-width:86%;text-align:center;font:500 clamp(13px,2.1vw,19px)/1.45 var(--body,'IBM Plex Sans Thai',sans-serif);color:#fff;text-shadow:0 2px 6px #000,0 0 2px #000;background:rgba(5,8,22,.55);padding:6px 14px;border-radius:10px;opacity:0;transition:opacity .35s;pointer-events:none}
.cine-sub.on{opacity:1}
.cine-sub.out{position:relative;left:auto;bottom:auto;transform:none;box-sizing:border-box;width:100%;max-width:820px;margin:10px auto 0;height:64px;flex:none;display:grid;place-items:center;text-shadow:none;background:#0b1030;border:1px solid #2a3566;border-radius:12px;padding:4px 14px;font-size:clamp(15px,1.7vw,19px);line-height:1.4;opacity:1}
@media (max-width:600px){.cine-sub.out{height:78px}}
.cine-sub.out p{margin:0;opacity:0;transition:opacity .25s}.cine-sub.out.on p{opacity:1}
.subout{display:flex;flex-direction:column;align-items:center!important;justify-content:center}
.cine-title{position:absolute;inset:0;z-index:8;display:grid;place-items:center;pointer-events:none;opacity:0}
.cine-title div{text-align:center;color:#fff;text-shadow:0 4px 18px rgba(0,0,0,.6)}
.cine-title small{display:block;font:600 clamp(11px,1.5vw,14px)/1 var(--display,sans-serif);letter-spacing:.32em;text-transform:uppercase;color:var(--tc,#ffcf4a);margin-bottom:10px}
.cine-title b{display:block;font:500 clamp(24px,5vw,48px)/1.15 var(--display,sans-serif)}
.cine-title.show{animation:ctitle 2.1s cubic-bezier(.2,.8,.2,1) both}
@keyframes ctitle{0%{opacity:0;transform:scale(1.08);filter:blur(6px)}18%{opacity:1;transform:scale(1);filter:none}75%{opacity:1}100%{opacity:0;transform:scale(.98)}}
.cine-ctl{position:absolute;top:10px;right:10px;z-index:9;display:flex;gap:6px}
.cine-ctl button{all:unset;cursor:pointer;display:grid;place-items:center;width:38px;height:38px;border-radius:12px;background:rgba(10,14,36,.62);color:#fff;border:1px solid rgba(255,255,255,.18);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);font-size:17px;transition:background .2s,transform .15s}
.cine-ctl button:hover{background:rgba(10,14,36,.85)}.cine-ctl button:active{transform:scale(.92)}
.cine-ctl button[aria-pressed=true]{background:#ffcf4a;color:#141a36;border-color:#ffcf4a}
.cine-ctl button:focus-visible{outline:2px solid #ffcf4a;outline-offset:2px}
.cine-ctl.in{position:static;margin-left:4px}
.cine-ctl.in button{width:44px;height:44px;border-radius:999px;background:var(--panel,#172048);border-color:var(--line,#2a3566)}
.cine-ctl.in button[aria-pressed=true]{background:#ffcf4a;color:#141a36;border-color:#ffcf4a}
.cine-toast{position:absolute;top:56px;right:10px;z-index:9;max-width:260px;font:13px/1.45 var(--body,sans-serif);color:#fff;background:rgba(10,14,36,.85);padding:8px 12px;border-radius:10px;opacity:0;transition:opacity .3s;pointer-events:none}
.cine-toast.on{opacity:1}
.film .stage{box-shadow:0 0 0 1px #000 inset,0 30px 80px -30px #000}
.cine-sub span{opacity:.5;transition:opacity .2s}.cine-sub span.sp{opacity:1}
.facts .f{transition:background .3s,box-shadow .3s;border-radius:8px}
.facts .f{position:relative}.facts .f.now{background:rgba(255,255,255,.07);box-shadow:0 0 0 7px rgba(255,255,255,.07)}.facts .f.now::before{content:'';position:absolute;left:-12px;top:0;bottom:0;width:4px;border-radius:4px;background:var(--c,#ffcf4a)}
.cine-ask{position:absolute;inset:0;z-index:12;display:grid;align-content:safe center;justify-items:center;overflow:auto;padding:14px 18px;background:#0A0E24;cursor:default;text-align:left}
.cine-ask>.rc{width:min(100%,580px);font-size:18px}.cine-ask .rc-q{font-size:22px}.cine-ask .rc-h{font-size:16px}
.asking .facts{filter:blur(8px);pointer-events:none;user-select:none;-webkit-user-select:none}
@media (max-width:900px){.cine-ask{padding:8px 12px}.cine-ask .rc{gap:7px;font-size:14.5px;line-height:1.45}.cine-ask .rc-q{font-size:15.5px}.cine-ask .rc-h{font-size:13.5px}.cine-ask .rc-a{padding:8px 12px}.cine-ask .rc button{padding:6px 12px}}
.cine-ctl button.spd{font:600 13px/1 var(--display,sans-serif)}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const bt=document.createElement('div');bt.className='cine-bar t';const bb=document.createElement('div');bb.className='cine-bar b';
const sub=document.createElement('div');sub.className='cine-sub';sub.setAttribute('aria-live','polite');
const ttl=document.createElement('div');ttl.className='cine-title';ttl.innerHTML='<div><small></small><b></b></div>';
const ctl=document.createElement('div');ctl.className='cine-ctl';
ctl.innerHTML='<button type="button" data-k="film" title="โหมดหนังสั้น (letterbox + ซับ)" aria-label="โหมดหนังสั้น"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="M8 5v14M16 5v14M3.5 9.5H8M3.5 14.5H8M16 9.5h4.500M16 14.5h4.5"/></svg><span class="lb">หนังสั้น</span></button><button type="button" data-k="voice" title="เสียงพากย์" aria-label="เสียงพากย์"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.5 9.500z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.500a7.5 7.5 0 0 1 0 11"/></svg><span class="lb">เสียงพากย์</span></button><button type="button" data-k="sfx" title="เสียงประกอบ" aria-label="เสียงประกอบ"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 17.500V6l10-2v11.5"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="15.5" r="2.5"/></svg><span class="lb">เอฟเฟกต์</span></button><button type="button" data-k="ask" title="หยุดถามท้ายฉาก" aria-label="หยุดถามท้ายฉาก"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M9.7 9.700a2.4 2.4 0 1 1 3.5 2.100c-.8.450-1.2.9-1.2 1.700M12 16.300v.01"/></svg><span class="lb">คำถาม</span></button><button type="button" class="spd" data-k="spd" title="ความเร็วเสียงพากย์" aria-label="ความเร็วเสียงพากย์"></button>';
const toast=document.createElement('div');toast.className='cine-toast';
[bt,bb,sub,ttl,toast].forEach(e=>stage.appendChild(e));
/* ซับอยู่ใต้ภาพเสมอ ไม่บังตัวหนังสือในภาพ (เต็มจอก็อยู่ใต้ภาพ) */
function placeSub(){const wr=stage.parentNode;if(sub.parentNode!==wr||sub.previousSibling!==stage)wr.insertBefore(sub,stage.nextSibling);
  document.querySelectorAll('.subout').forEach(e=>{if(e!==wr)e.classList.remove('subout')});wr.classList.add('subout');sub.classList.add('out');}
placeSub();new MutationObserver(()=>{if(sub.parentNode!==stage.parentNode)placeSub()}).observe(document.body,{childList:true,subtree:true});
window.__subH=()=>sub.offsetHeight+10;
const row=document.querySelector('.controls .row');if(row){ctl.classList.add('in');const dots=row.querySelector('.dots');row.insertBefore(ctl,dots||null);}else stage.appendChild(ctl);
let barT=0,tt=0;function note(m,stay){toast.textContent=m;toast.classList.add('on');clearTimeout(tt);if(!stay)tt=setTimeout(()=>toast.classList.remove('on'),3200);}
function paint(){document.documentElement.classList.toggle('film',!!cfg.film);ctl.querySelectorAll('button').forEach(b=>{if(b.dataset.k!=='spd')b.setAttribute('aria-pressed',String(!!cfg[b.dataset.k]));else b.innerHTML=cfg.spd+'×<span class="lb">ความเร็ว</span>'});}
paint();
/* ---------- sound ---------- */
let AC=null;function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC;}
function whoosh(){const a=ac();if(!a||!cfg.sfx)return;const n=a.sampleRate*.6,buf=a.createBuffer(1,n,a.sampleRate),d=buf.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,1.6);
  const s=a.createBufferSource();s.buffer=buf;const f=a.createBiquadFilter();f.type='bandpass';f.Q.value=1.2;f.frequency.setValueAtTime(400,a.currentTime);f.frequency.exponentialRampToValueAtTime(2600,a.currentTime+.45);
  const g=a.createGain();g.gain.setValueAtTime(0,a.currentTime);g.gain.linearRampToValueAtTime(.16,a.currentTime+.08);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+.6);s.connect(f).connect(g).connect(a.destination);s.start();}
function chime(){const a=ac();if(!a||!cfg.sfx)return;[[660,0],[990,.09],[1320,.18]].forEach(([fr,t])=>{const o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=fr;const t0=a.currentTime+t+.25;g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.07,t0+.02);g.gain.exponentialRampToValueAtTime(.001,t0+1.1);o.connect(g).connect(a.destination);o.start(t0);o.stop(t0+1.2);});}
/* ---------- เสียงพากย์ ---------- */
const N=window.NARR||{},LEAD=1.1;                     // วินาทีที่เว้นไว้ให้ชื่อฉากขึ้นก่อน
/* voice-host */const VH=window.__VH,ME={},AL=new AbortController();VH.own=ME;const aud=VH.a;   // ตัวเล่นของ hub ใช้ร่วมกันทุกบท ไม่ถูกล็อกใหม่
const blobs=new Map(),packs=new Map();
function pack(f){if(!packs.has(f)){packs.set(f,fetch(f).then(r=>{if(!r.ok)throw new Error(r.status);return r.blob()}));packs.get(f).catch(()=>packs.delete(f));if(packs.size>3)packs.delete(packs.keys().next().value);}return packs.get(f);}
function load(k){if(!k||!N[k])return Promise.reject(new Error('no voice'));
  if(!blobs.has(k)){const m=/^([qa])-(.+)$/.exec(k),base=m?m[2]:k,z=(window.VPK||{})[base],i=m?(m[1]==='q'?1:2):0,f='voice/'+(z?base:k)+'.mp3';
    /* ไฟล์เดียวต่อฉาก = ฉาก + คำถาม + เฉลย · ตัดด้วยขนาดไบต์จาก VPK (ตัดไม่ได้ค่อยเปิดตรงด้วยช่วงเวลา) */
    const secs=x=>(N[x]||{}).d||0,t0=i>0?secs(base)+(i>1?secs('q-'+base):0):0;
    const p=pack(f).then(b=>{if(z){const o=z.slice(0,i).reduce((x,y)=>x+y,0);b=b.slice(o,o+z[i]);}return URL.createObjectURL(new Blob([b],{type:'audio/mpeg'}))}).catch(()=>new URL(f,location.href).href+(z?`#t=${t0},${t0+secs(k)}`:''));blobs.set(k,p);
    if(blobs.size>4){const o=blobs.keys().next().value;const q=blobs.get(o);blobs.delete(o);q.then(u=>setTimeout(()=>{if(aud.src!==u)URL.revokeObjectURL(u)},1000),()=>{});}}
  return blobs.get(k);}
/* นาฬิกาของฉาก: ใช้เวลาของไฟล์เสียง ถ้าไม่มีเสียงใช้เวลาจริง */
let key='',cue=null,playing=true,sid=0,raf=0,mode='',vt=0,last=0,done=true,pending=null,blocked=false,lead=0,curL=-2,curP=-1,eatClick=false;
const spd=()=>cfg.voice?cfg.spd:1;let spd0=1;   // ความเร็วตอนเริ่มฉาก (เวลาแถวในภาพคิดจากค่านี้)
const keyOf=s=>s&&s.key||'';
window.__cineDur=s=>{const c=N[keyOf(s)];if(!c||(!cfg.voice&&!cfg.film))return 0;return Math.round((c.d/spd()+LEAD+.7)*1000);};
window.__cineRows=k=>{const c=N[k];if(!c||!c.r||(!cfg.voice&&!cfg.film))return null;return c.r.map(t=>Math.max(200,Math.round((LEAD+t/spd()-.15)*1000)));};
window.__cineHold=adv=>{if(done||!cue)return askEnd(adv);pending=adv;return true;};
/* จบฉาก: ปิดภาพและการ์ด ให้นึกคำตอบเองก่อน แล้วค่อยไปฉากต่อไป */
let asked=-1,box=null;
let sn=0;function speak(k){const n=++sn;if(!cfg.voice||blocked||!N[k])return;const my=sid;load(k).then(u=>{if(my!==sid||!box||n!==sn)return;aud.src=u;aud.defaultPlaybackRate=aud.playbackRate=cfg.spd;return aud.play();}).catch(()=>{});}
function closeAsk(){if(box){box.remove();box=null;}document.documentElement.classList.remove('asking');}
function askEnd(adv){if(box)return true;const q=((window.RQ||{}).film||{})[key];if(!cfg.ask||!q||!window.RC||asked===sid)return false;
  asked=sid;mode='ask';paintSub(-1);box=document.createElement('div');box.className='cine-ask';box.onclick=e=>e.stopPropagation();stage.appendChild(box);document.documentElement.classList.add('asking');
  RC.ask(box,{q:q[0],a:q[1],c:'c'+key.slice(1,3)},{dark:1,k:'หยุดนึกก่อนไปต่อ',next:'ฉากต่อไป →',reveal(){document.documentElement.classList.remove('asking');speak('a-'+key);}},()=>{try{aud.pause()}catch(e){}closeAsk();if(playing)adv();else{const b=document.getElementById('play');b&&b.click();}});
  speak('q-'+key);return true;}
const leave=p=>{if(!askEnd(p))p();};
/* ยืดจังหวะภาพให้ยาวเท่าเสียง (เลื่อนเวลาเริ่ม ไม่ทำให้ท่าทางช้าลง) */
window.__cineStretch=(s,list)=>{const c=N[keyOf(s)];if(!c||(!cfg.voice&&!cfg.film))return;let m=0;const fin=[];
  list.forEach(a=>{if(a.__fix)return;const t=a.effect.getTiming();if(t.iterations!==Infinity)m=Math.max(m,t.delay);fin.push([a,t.delay]);});
  if(m<1500)return;const k=Math.min(4,Math.max(1,(c.d/spd()*.8+LEAD)*1000/m));if(k<1.05)return;
  fin.forEach(([a,d])=>{if(d>900)a.effect.updateTiming({delay:900+(d-900)*k});});};
function paintSub(i){if(i===curL)return;curL=i;curP=-1;const L=cue&&cue.l[i];
  document.querySelectorAll('.facts .f').forEach((f,j)=>f.classList.toggle('now',!!L&&L[0]===j));
  if(!L){sub.classList.remove('on');return;}
  sub.innerHTML='<p></p>';L[2].forEach((p,j)=>{const e=document.createElement('span');e.textContent=(j?' ':'')+p[1];sub.firstChild.appendChild(e);});sub.classList.add('on');}
function at(t){if(!cue)return;let i=-1;for(let j=0;j<cue.l.length;j++)if(t>=cue.l[j][1]-.05)i=j;paintSub(i);
  if(i>=0){const P=cue.l[i][2];let p=0;for(let j=0;j<P.length;j++)if(t>=P[j][0]-.05)p=j;if(p!==curP){curP=p;[...sub.querySelectorAll('span')].forEach((e,j)=>e.classList.toggle('sp',j<=p));}}}
function finish(){done=true;const my=sid;setTimeout(()=>{if(my!==sid)return;paintSub(-1);if(pending&&playing){const p=pending;pending=null;leave(p);}},450);}
function tick(ts){raf=requestAnimationFrame(tick);const dt=Math.min(.25,(ts-last)/1000);last=ts;if(!playing||!cue||done)return;
  if(lead>0){lead-=dt;if(lead<=0)begin();return;}
  if(mode==='wait'||mode==='audio')window.__syncScene&&window.__syncScene((LEAD+(mode==='audio'?aud.currentTime:vt)/spd0)*1000);
  if(mode==='audio'){at(aud.currentTime);stall(dt);}else if(mode==='clock'){vt+=dt;at(vt);if(vt>=cue.d)finish();}}
function begin(){const my=sid;if(!cfg.voice||blocked){mode='clock';return;}
  mode='wait';load(key).then(u=>{if(my!==sid||mode!=='wait')return;if(aud.src!==u)aud.src=u;aud.defaultPlaybackRate=aud.playbackRate=cfg.spd;try{aud.currentTime=vt}catch(e){}
    if(!playing){mode='hold';return;}
    return aud.play().then(()=>{if(my!==sid){return;}mode='audio';if(!playing)aud.pause();});})
  .catch(e=>{if(my!==sid)return;if(e&&e.name==='AbortError'){if(playing)setTimeout(()=>{if(my===sid&&mode==='wait')begin()},150);return;}
    if(e&&e.name==='NotAllowedError'){blocked=true;note('แตะที่ภาพหนึ่งครั้งเพื่อเปิดเสียงพากย์',1);}else note('โหลดเสียงพากย์ไม่ได้ · แสดงเฉพาะซับ');
    mode='clock';});}
aud.addEventListener('ended',()=>{if(VH.own===ME&&mode==='audio'&&!done&&aud.ended){at(cue.d);finish();}},{signal:AL.signal});
/* ระบบหยุดเสียงเอง (สายเข้า ถอดหูฟัง แอปอื่นแย่งเสียง): เพิ่งเริ่มฉากให้ลองเล่นต่อ 1 ครั้ง ไม่งั้นหยุดภาพตาม จะได้ไม่เล่นต่อแบบไม่มีเสียง */
let tries=0,still=0,seen=-1;
function halt(){note('เสียงถูกหยุด กดเล่นเพื่อฟังต่อ',1);if(window.__pause)window.__pause();}
function outside(){const my=sid;setTimeout(()=>{if(VH.own!==ME||my!==sid||mode!=='audio'||done||aud.ended)return;
  if(playing&&aud.paused){if(aud.currentTime<1.5&&!tries++)aud.play().catch(halt);else halt();}
  else if(!playing&&!aud.paused){const b=document.getElementById('play');if(b)b.click();}},300);}
aud.addEventListener('pause',outside,{signal:AL.signal});aud.addEventListener('play',outside,{signal:AL.signal});
/* เสียงค้าง (บอกว่าเล่นอยู่แต่เวลาไม่เดิน 3 วินาที): โหลดใหม่จากจุดเดิม 1 ครั้ง */
function stall(dt){if(aud.paused||aud.ended||aud.currentTime!==seen){seen=aud.currentTime;still=0;return;}
  still+=dt;if(still<3)return;still=0;if(tries>1){halt();return;}tries=2;vt=aud.currentTime;blobs.delete(key);try{aud.pause()}catch(e){}begin();}
function reset(){sid++;tries=0;still=0;seen=-1;pending=null;mode='';vt=0;curL=-2;curP=-1;try{aud.pause()}catch(e){}}
addEventListener('scene',e=>{const {s,nx}=e.detail;closeAsk();reset();key=keyOf(s);cue=N[key]||null;playing=e.detail.playing!==false;paintSub(-1);
  done=!cue||(!cfg.voice&&!cfg.film);lead=LEAD;spd0=spd();
  clearTimeout(barT);[bt,bb].forEach(x=>x.classList.toggle('in',!!cfg.film&&!/^cover/.test(key)));barT=setTimeout(()=>[bt,bb].forEach(x=>x.classList.remove('in')),2000); /* แถบดำขึ้นเฉพาะตอนโชว์ชื่อฉาก ไม่บังตัวหนังสือขอบภาพ */
  if(cfg.film&&!/^cover/.test(key)){ttl.style.setProperty('--tc',s.color||'#ffcf4a');ttl.querySelector('small').textContent=s.tag||'';ttl.querySelector('b').textContent=s.title||'';ttl.classList.remove('show');void ttl.offsetWidth;ttl.classList.add('show');}else ttl.classList.remove('show');
  whoosh();if(!cfg.voice&&(s.cover||/เริ่ม|จบ/.test(s.tag||'')))chime();
  if(cfg.voice&&cue){load(key).catch(()=>{});if(nx)setTimeout(()=>{if(cfg.voice)load(nx).catch(()=>{})},3000);}});
addEventListener('playstate',e=>{playing=!!e.detail;if(!cue||done){return;}
  if(!playing){if(mode==='audio')aud.pause();}
  else if(mode==='hold')begin();
  else if(mode==='audio'){toast.classList.remove('on');const my=sid;aud.play().catch(e=>{if(my!==sid||(e&&e.name==='AbortError'))return;vt=aud.currentTime;mode='clock';if(e&&e.name==='NotAllowedError'){blocked=true;note('แตะที่ภาพหนึ่งครั้งเพื่อเปิดเสียงพากย์',1);}});}});
/* แตะครั้งแรกหลังเบราว์เซอร์บล็อกเสียง: เปิดเสียงต่อจากจุดเดิม ไม่ใช่หยุดภาพ */
addEventListener('pointerdown',e=>{if(!blocked||!cfg.voice)return;if(e.target.closest&&e.target.closest('.cine-ctl'))return;blocked=false;toast.classList.remove('on');
  if(stage.contains(e.target)&&!box)eatClick=true;},true);
addEventListener('click',e=>{if(eatClick){eatClick=false;e.stopPropagation();e.preventDefault();if(cue&&!done&&mode==='clock')begin();}
  else if(cfg.voice&&!blocked&&cue&&!done&&mode==='clock'&&playing&&stage.contains(e.target)===false&&!(e.target.closest&&e.target.closest('.cine-ctl')))begin();},true);
ctl.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;ac();
  if(k==='spd'){cfg.spd=RATES[(RATES.indexOf(cfg.spd)+1)%RATES.length];LS.set('dcity-cine4',cfg);paint();aud.defaultPlaybackRate=aud.playbackRate=cfg.spd;return;}
  cfg[k]=!cfg[k];LS.set('dcity-cine4',cfg);paint();
  if(k==='voice'&&box){blocked=false;if(cfg.voice)speak('q-'+key);else try{aud.pause()}catch(e){}return;}
  if(k==='voice'){blocked=false;if(cfg.voice){note('เปิดเสียงพากย์แล้ว · iPhone ต้องปิดโหมดเงียบ');if(cue&&(done||mode==='clock')){if(done){done=false;vt=0;curL=-2;}lead=0;begin();}}
    else if(mode==='audio'||mode==='wait'){vt=mode==='audio'?aud.currentTime:vt;try{aud.pause()}catch(err){}mode='clock';if(!cfg.film){done=true;paintSub(-1);if(pending&&playing){const p=pending;pending=null;leave(p);}}}}
  if(k==='film'&&!cfg.film&&!cfg.voice){done=true;paintSub(-1);}
  if(k==='ask')note(cfg.ask?'จบฉากแล้วจะหยุดถาม 1 ข้อ':'ปิดคำถามท้ายฉากแล้ว');
  if(k==='sfx'&&cfg.sfx)chime();});
addEventListener('pagehide',e=>{if(VH.own===ME)try{aud.pause()}catch(x){}if(!e.persisted)AL.abort();});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&window.__pause)window.__pause();});
window.__cineDbg=()=>({key,mode,t:mode==='audio'?aud.currentTime:vt,line:curL,ph:curP,done,blocked,lead,paused:aud.paused});
raf=requestAnimationFrame(t=>{last=t;tick(t)});
if(window.__replayScene)setTimeout(window.__replayScene,30);
})();
