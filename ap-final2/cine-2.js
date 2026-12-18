/* โหมดหนังสั้น v2 · narrator (Thai TTS, written script NARR + Thai pronunciation SAYTH, best-voice pick, voice/speed panel) + subtitles + letterbox + SFX
   listens to window 'scene' / 'playstate'; window.__cineHold(adv) keeps a scene until its narration ends */
(function(){
"use strict";
const stage=document.getElementById('stage');if(!stage)return;
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let cfg=Object.assign({film:true,voice:false,sfx:true,rate:0.95,vname:''},LS.get('ap2-cine',{}));
const css=`
.cine-bar{position:absolute;left:0;right:0;height:0;background:#000;z-index:6;transition:height .7s cubic-bezier(.6,0,.2,1);pointer-events:none}
.cine-bar.t{top:0}.cine-bar.b{bottom:0}
.film .cine-bar{height:7.5%}
.cine-sub{position:absolute;left:50%;bottom:9.5%;transform:translateX(-50%);z-index:7;max-width:86%;text-align:center;font:500 clamp(13px,2.1vw,19px)/1.45 var(--body,'IBM Plex Sans Thai',sans-serif);color:#fff;text-shadow:0 2px 6px #000,0 0 2px #000;background:rgba(5,8,22,.55);padding:6px 14px;border-radius:10px;opacity:0;transition:opacity .35s;pointer-events:none}
.cine-sub.on{opacity:1}
.cine-sub.out{position:relative;left:auto;bottom:auto;transform:none;max-width:none;margin:8px 0 0;min-height:3.1em;display:flex;align-items:center;justify-content:center;text-shadow:none;background:#0b1030;border:1px solid #2a3566;border-radius:12px;font-size:15px;opacity:.35}
.cine-sub.out.on{opacity:1}
.subout{flex-direction:column;align-items:stretch!important}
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
.cine-set{position:fixed;inset:0;z-index:50;display:none;place-items:center;background:rgba(3,6,18,.55)}
.cine-set.on{display:grid}
.cine-set>div{width:min(420px,92vw);max-height:86vh;overflow:auto;background:#141a36;color:#eef1ff;border:1px solid #2a3566;border-radius:18px;padding:18px;font:15px/1.5 var(--body,'IBM Plex Sans Thai Looped',sans-serif);box-shadow:0 30px 80px -20px #000}
.cine-set h3{margin:0 0 10px;font:600 17px/1.3 var(--display,sans-serif)}
.cine-set label{display:block;font-size:13px;color:#aab4d8;margin:12px 0 6px}
.cine-set select{width:100%;min-height:44px;border-radius:12px;border:1px solid #2a3566;background:#0d1230;color:#eef1ff;font:16px inherit;padding:0 10px}
.cine-set .sp{display:flex;gap:6px;flex-wrap:wrap}
.cine-set .sp button,.cine-set .act button{all:unset;cursor:pointer;min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #2a3566;background:#0d1230;display:inline-grid;place-items:center;font-size:15px}
.cine-set .sp button[aria-pressed=true]{background:#ffcf4a;color:#141a36;border-color:#ffcf4a}
.cine-set .act{display:flex;gap:8px;justify-content:flex-end;margin-top:16px}
.cine-set .act button.pri{background:#ffcf4a;color:#141a36;border-color:#ffcf4a;font-weight:600}
.cine-set .tip{margin-top:12px;font-size:13px;color:#aab4d8;background:#0d1230;border-radius:12px;padding:10px 12px}
.cine-set .tip b{color:#ffcf4a}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const bt=document.createElement('div');bt.className='cine-bar t';const bb=document.createElement('div');bb.className='cine-bar b';
const sub=document.createElement('div');sub.className='cine-sub';sub.setAttribute('aria-live','polite');
const ttl=document.createElement('div');ttl.className='cine-title';ttl.innerHTML='<div><small></small><b></b></div>';
const ctl=document.createElement('div');ctl.className='cine-ctl';
ctl.innerHTML='<button type="button" data-k="film" title="โหมดหนังสั้น (letterbox + ซับ)" aria-label="โหมดหนังสั้น">🎬</button><button type="button" data-k="voice" title="เสียงบรรยายภาษาไทย" aria-label="เสียงบรรยาย">🔊</button><button type="button" data-k="sfx" title="เสียงประกอบ" aria-label="เสียงประกอบ">✨</button><button type="button" data-k="set" title="ตั้งค่าเสียงบรรยาย" aria-label="ตั้งค่าเสียงบรรยาย">⚙</button>';
const toast=document.createElement('div');toast.className='cine-toast';
[bt,bb,sub,ttl,toast].forEach(e=>stage.appendChild(e));
function placeSub(){const wr=stage.parentNode,narrow=(wr.getBoundingClientRect().width||innerWidth)<620;wr.classList.toggle('subout',narrow);if(narrow&&sub.parentNode===stage){wr.insertBefore(sub,stage.nextSibling);sub.classList.add('out');}else if(!narrow&&sub.parentNode!==stage){stage.appendChild(sub);sub.classList.remove('out');}}
placeSub();addEventListener('resize',placeSub);
const row=document.querySelector('.controls .row');if(row){ctl.classList.add('in');const dots=row.querySelector('.dots');row.insertBefore(ctl,dots||null);}else stage.appendChild(ctl);
let tt=0;function note(m){toast.textContent=m;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),3200);}
function paint(){document.documentElement.classList.toggle('film',!!cfg.film);ctl.querySelectorAll('button').forEach(b=>{if(b.dataset.k!=='set')b.setAttribute('aria-pressed',String(!!cfg[b.dataset.k]))});}
paint();
/* ---------- sound ---------- */
let AC=null;function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC;}
function whoosh(){const a=ac();if(!a||!cfg.sfx)return;const n=a.sampleRate*.6,buf=a.createBuffer(1,n,a.sampleRate),d=buf.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,1.6);
  const s=a.createBufferSource();s.buffer=buf;const f=a.createBiquadFilter();f.type='bandpass';f.Q.value=1.2;f.frequency.setValueAtTime(400,a.currentTime);f.frequency.exponentialRampToValueAtTime(2600,a.currentTime+.45);
  const g=a.createGain();g.gain.setValueAtTime(0,a.currentTime);g.gain.linearRampToValueAtTime(.16,a.currentTime+.08);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+.6);s.connect(f).connect(g).connect(a.destination);s.start();}
function chime(){const a=ac();if(!a||!cfg.sfx)return;[[660,0],[990,.09],[1320,.18]].forEach(([fr,t])=>{const o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=fr;const t0=a.currentTime+t+.25;g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.07,t0+.02);g.gain.exponentialRampToValueAtTime(.001,t0+1.1);o.connect(g).connect(a.destination);o.start(t0);o.stop(t0+1.2);});}
/* ---------- speech ---------- */
const SY=window.speechSynthesis;let voice=null,thv=[],set=null;
const score=v=>{const n=v.name||'';let p=0;if(/Natural|Online|Premwadee|Niwat/i.test(n))p+=6;if(/Enhanced|Premium|ปรับปรุง|พรีเมียม/i.test(n))p+=5;if(/Narisa/i.test(n))p+=3;if(/Google/i.test(n))p+=3;if(/Kanya/i.test(n))p+=2;if(/Pattara/i.test(n))p+=1;if(v.localService)p+=.5;return p;};
function pickVoice(){if(!SY)return;thv=SY.getVoices().filter(v=>/^th/i.test(v.lang)).sort((x,y)=>score(y)-score(x));voice=thv.find(v=>v.name===cfg.vname)||thv[0]||null;fillSet();}
if(SY){pickVoice();SY.onvoiceschanged=pickVoice;setTimeout(pickVoice,800);}
const DICT=[[/Ca²⁺/g,'แคลเซียม'],[/Na⁺/g,'โซเดียม'],[/K⁺/g,'โพแทสเซียม'],[/H⁺/g,'ไฮโดรเจนไอออน'],[/Cl⁻/g,'คลอไรด์'],[/HCO₃⁻/g,'ไบคาร์บอเนต'],[/CO₂/g,'คาร์บอนไดออกไซด์'],[/O₂/g,'ออกซิเจน'],[/Fe²⁺/g,'เหล็กเฟอรัส'],[/Fe³⁺/g,'เหล็กเฟอริก'],[/µm/g,' ไมโครเมตร'],[/mL\/kg/g,' มิลลิลิตรต่อกิโลกรัม'],[/ ms\b/g,' มิลลิวินาที'],[/→/g,' แล้ว '],[/⊣/g,' ยับยั้ง '],[/↑/g,' เพิ่มขึ้น'],[/↓/g,' ลดลง'],[/≠/g,' ไม่ใช่ '],[/⭐/g,''],[/·/g,' '],[/\//g,' หรือ '],[/–/g,' ถึง '],[/~/g,'ประมาณ '],[/%/g,' เปอร์เซ็นต์'],[/α/g,'แอลฟา'],[/β/g,'บีตา'],[/γ/g,'แกมมา'],[/δ/g,'เดลตา'],[/₂/g,' สอง'],[/<[^>]+>/g,''],[/—/g,' ']];
const esc=w=>w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const PR=Object.entries(window.SAYTH||{}).sort((x,y)=>y[0].length-x[0].length).map(([k,v])=>[new RegExp('(^|[^A-Za-z])'+esc(k)+'(?![A-Za-z])',k.length>2?'gi':'g'),v]);
const say=t=>{let s=String(t);PR.forEach(([r,v])=>{s=s.replace(r,(m,p)=>p+' '+v+' ');});return DICT.reduce((x,[a,b])=>x.replace(a,b),s).replace(/\s+/g,' ').trim();};
window.__say=say;
const plain=t=>String(t).replace(/<[^>]+>/g,'');
let lines=[],li=0,timer=0,curS=null,playing=true,speakId=0,done=true,pending=null,keep=0,blocked=false;
function runSubsOnly(){clearTimeout(timer);showLine(li);const dur=Math.max(2200,lines[li]?lines[li].length*70:0);timer=setTimeout(()=>{if(!playing||!blocked)return;li++;if(li<lines.length)runSubsOnly();else sub.classList.remove('on');},dur);}
addEventListener('pointerdown',()=>{if(blocked&&talking()){blocked=false;stopAll();speakLine();}},true);
function lineList(s){const N=window.NARR||{};const k=s.key||(s.cover?'cover'+(s.lec||''):'');if(k&&N[k])return N[k].slice();return [s.title+' — '+s.sub,...(s.facts||[]).map(([a,b])=>a+' : '+b)].map(plain);}
const talking=()=>cfg.voice&&SY&&voice&&!blocked;
window.__cineDur=s=>{if(!cfg.voice&&!cfg.film)return 0;const L=lineList(s);const chars=L.join('').length;return talking()?Math.round(chars*62/cfg.rate+L.length*380+1500):Math.round(L.length*2600+1200);};
window.__cineHold=adv=>{if(!talking()||done)return false;pending=adv;return true;};
function finish(my){done=true;clearInterval(keep);setTimeout(()=>{if(my!==speakId)return;sub.classList.remove('on');if(pending&&playing){const p=pending;pending=null;p();}},900);}
function showLine(i){if(i>=lines.length){sub.classList.remove('on');return;}sub.textContent=lines[i];sub.classList.add('on');}
function stopAll(){clearTimeout(timer);clearInterval(keep);speakId++;pending=null;if(SY)try{SY.cancel()}catch(e){}}
function runSubs(){clearTimeout(timer);if(!cfg.film&&!cfg.voice){sub.classList.remove('on');return;}
  if(talking()){speakLine();return;}
  showLine(li);const dur=Math.max(2200,lines[li]?lines[li].length*70:0);timer=setTimeout(()=>{if(!playing)return;li++;if(li<lines.length)runSubs();else sub.classList.remove('on');},dur);}
function speakLine(){const my=++speakId;done=false;showLine(li);if(li>=lines.length){finish(my);return;}
  const u=new SpeechSynthesisUtterance(say(lines[li]));u.voice=voice;u.lang=voice.lang||'th-TH';u.rate=cfg.rate;u.pitch=1;u.volume=1;
  const next=()=>{if(my!==speakId)return;li++;if(li<lines.length){timer=setTimeout(()=>{if(my===speakId&&playing)speakLine();},/[?!]$/.test(lines[li-1])?650:420);}else finish(my);};
  u.onend=next;u.onerror=ev=>{if(ev&&(ev.error==='interrupted'||ev.error==='canceled'))return;if(ev&&ev.error==='not-allowed'){blocked=true;done=true;note('แตะที่ภาพหนึ่งครั้งเพื่อเปิดเสียงบรรยาย');runSubsOnly();return;}next();};
  clearInterval(keep);if(voice&&!voice.localService)keep=setInterval(()=>{try{if(SY.speaking&&!SY.paused){SY.pause();SY.resume();}}catch(e){}},9000);
  try{SY.speak(u)}catch(e){next();}}
addEventListener('scene',e=>{const {s}=e.detail;curS=s;stopAll();lines=lineList(s);li=0;done=!talking();playing=e.detail.playing!==false;
  if(cfg.film){ttl.style.setProperty('--tc',s.color||'#ffcf4a');ttl.querySelector('small').textContent=s.tag||'';ttl.querySelector('b').textContent=s.title||'';ttl.classList.remove('show');void ttl.offsetWidth;ttl.classList.add('show');}
  whoosh();if(s.cover||/เริ่ม|จบ/.test(s.tag||''))chime();
  if(playing)timer=setTimeout(runSubs,cfg.film?1300:200);});
addEventListener('playstate',e=>{playing=!!e.detail;if(!SY)return;try{if(playing){if(SY.paused)SY.resume();else if(talking()&&curS&&!SY.speaking&&!done)speakLine();}else SY.pause();}catch(err){}});
/* ---------- settings panel ---------- */
set=document.createElement('div');set.className='cine-set';set.setAttribute('role','dialog');set.setAttribute('aria-label','ตั้งค่าเสียงบรรยาย');
set.innerHTML='<div><h3>ตั้งค่าเสียงบรรยาย</h3><label for="cvs">เสียง (เรียงจากเสียงที่ฟังเป็นธรรมชาติที่สุด)</label><select id="cvs"></select><label>ความเร็ว</label><div class="sp">'+[[0.85,'ช้า'],[0.95,'ปกติ'],[1.05,'เร็ว'],[1.15,'เร็วมาก']].map(([r,l])=>'<button type="button" data-r="'+r+'">'+l+'</button>').join('')+'</div><div class="tip" id="ctip"></div><div class="act"><button type="button" data-a="test">▶ ทดลองเสียง</button><button type="button" class="pri" data-a="ok">เสร็จ</button></div></div>';
document.body.appendChild(set);
function fillSet(){if(!set)return;const sel=set.querySelector('#cvs');if(!sel)return;sel.innerHTML=thv.length?thv.map(v=>'<option value="'+v.name.replace(/"/g,'&quot;')+'"'+(voice&&v.name===voice.name?' selected':'')+'>'+v.name+(score(v)>=5?' ★':'')+'</option>').join(''):'<option>ไม่พบเสียงภาษาไทยในเครื่องนี้</option>';
  set.querySelectorAll('[data-r]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.r===cfg.rate)));
  const ua=navigator.userAgent,ios=/iPhone|iPad|Macintosh/.test(ua)&&'ontouchend' in document,and=/Android/.test(ua),best=voice&&score(voice)>=5;
  set.querySelector('#ctip').innerHTML=best?'★ ใช้เสียงคุณภาพสูงอยู่แล้ว · ปรับความเร็วได้ด้านบน':'อยากได้เสียงที่เป็นธรรมชาติกว่านี้: '+(ios?'<b>iPhone/iPad</b>: Settings › Accessibility › Spoken Content › Voices › Thai › ดาวน์โหลด <b>Narisa (Enhanced)</b> แล้วเลือกที่นี่ · ต้องปิดโหมดเงียบ':and?'<b>Android</b>: Settings › Text-to-speech › Google › ติดตั้งข้อมูลเสียง <b>ภาษาไทย</b> แล้วเปิดหน้านี้ใหม่':'<b>คอมพิวเตอร์</b>: เปิดด้วย <b>Microsoft Edge</b> แล้วเลือกเสียง <b>Premwadee Online (Natural)</b> ซึ่งฟังเป็นธรรมชาติที่สุด');}
set.addEventListener('click',e=>{e.stopPropagation();if(e.target===set){set.classList.remove('on');return;}const r=e.target.closest('[data-r]');if(r){cfg.rate=+r.dataset.r;LS.set('ap2-cine',cfg);fillSet();}
  const a=e.target.closest('[data-a]');if(!a)return;if(a.dataset.a==='ok'){set.classList.remove('on');return;}
  if(a.dataset.a==='test'&&SY&&voice){try{SY.cancel()}catch(err){}const u=new SpeechSynthesisUtterance(say('สวัสดีครับ วันนี้มาดู osteoblast กับ sarcomere กัน'));u.voice=voice;u.lang=voice.lang;u.rate=cfg.rate;SY.speak(u);}});
set.querySelector('#cvs').addEventListener('change',e=>{cfg.vname=e.target.value;LS.set('ap2-cine',cfg);voice=thv.find(v=>v.name===cfg.vname)||voice;fillSet();});
addEventListener('keydown',e=>{if(e.key==='Escape')set.classList.remove('on');});
ctl.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;
  if(k==='set'){pickVoice();set.classList.add('on');if(window.__pause)window.__pause();return;}
  cfg[k]=!cfg[k];LS.set('ap2-cine',cfg);paint();ac();
  if(k==='voice'){if(cfg.voice&&(!SY||!voice)){note(SY?'อุปกรณ์นี้ยังไม่มีเสียงภาษาไทย · กด ⚙ ดูวิธีติดตั้ง':'เบราว์เซอร์นี้ไม่รองรับเสียงบรรยาย');}else if(cfg.voice){note('เปิดเสียงบรรยายแล้ว · ภาพจะรอจนพูดจบ · กด ⚙ เลือกเสียง/ความเร็ว');stopAll();li=0;speakLine();}else{stopAll();done=true;sub.classList.remove('on');}}
  if(k==='film'&&!cfg.film&&!cfg.voice)sub.classList.remove('on');
  if(k==='sfx'&&cfg.sfx)chime();});
addEventListener('pagehide',stopAll);
if(window.__curScene)setTimeout(()=>dispatchEvent(new CustomEvent('scene',{detail:window.__curScene})),50);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&SY)try{SY.pause()}catch(e){}});
})();
