/* โหมดหนังสั้น v1 · narrator (Thai TTS) + subtitles + letterbox + sound effects for watch.html
   listens to window 'scene' / 'playstate' events; window.__cineDur(s) lengthens a scene while narrating */
(function(){
"use strict";
const stage=document.getElementById('stage');if(!stage)return;
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let cfg=LS.get('dcity-cine',{film:true,voice:false,sfx:true});
const css=`
.cine-bar{position:absolute;left:0;right:0;height:0;background:#000;z-index:6;transition:height .7s cubic-bezier(.6,0,.2,1);pointer-events:none}
.cine-bar.t{top:0}.cine-bar.b{bottom:0}
.film .cine-bar{height:7.5%}
.cine-sub{position:absolute;left:50%;bottom:9.5%;transform:translateX(-50%);z-index:7;max-width:86%;text-align:center;font:500 clamp(13px,2.1vw,19px)/1.45 var(--body,'IBM Plex Sans Thai',sans-serif);color:#fff;text-shadow:0 2px 6px #000,0 0 2px #000;background:rgba(5,8,22,.55);padding:6px 14px;border-radius:10px;opacity:0;transition:opacity .35s;pointer-events:none}
.cine-sub.on{opacity:1}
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
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const bt=document.createElement('div');bt.className='cine-bar t';const bb=document.createElement('div');bb.className='cine-bar b';
const sub=document.createElement('div');sub.className='cine-sub';sub.setAttribute('aria-live','polite');
const ttl=document.createElement('div');ttl.className='cine-title';ttl.innerHTML='<div><small></small><b></b></div>';
const ctl=document.createElement('div');ctl.className='cine-ctl';
ctl.innerHTML='<button type="button" data-k="film" title="โหมดหนังสั้น (letterbox + ซับ)" aria-label="โหมดหนังสั้น">🎬</button><button type="button" data-k="voice" title="เสียงบรรยายภาษาไทย" aria-label="เสียงบรรยาย">🔊</button><button type="button" data-k="sfx" title="เสียงประกอบ" aria-label="เสียงประกอบ">✨</button><button type="button" data-act="set" title="ตั้งค่าเสียงพากษ์" aria-label="ตั้งค่าเสียงพากษ์">⚙️</button>';
const toast=document.createElement('div');toast.className='cine-toast';
[bt,bb,sub,ttl,toast].forEach(e=>stage.appendChild(e));
const row=document.querySelector('.controls .row');if(row){ctl.classList.add('in');const dots=row.querySelector('.dots');row.insertBefore(ctl,dots||null);}else stage.appendChild(ctl);
let tt=0;function note(m){toast.textContent=m;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),3200);}
function paint(){document.documentElement.classList.toggle('film',!!cfg.film);ctl.querySelectorAll('button[data-k]').forEach(b=>b.setAttribute('aria-pressed',String(!!cfg[b.dataset.k])));}
paint();
/* ---------- sound ---------- */
let AC=null;function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC;}
function whoosh(){const a=ac();if(!a||!cfg.sfx)return;const n=a.sampleRate*.6,buf=a.createBuffer(1,n,a.sampleRate),d=buf.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,1.6);
  const s=a.createBufferSource();s.buffer=buf;const f=a.createBiquadFilter();f.type='bandpass';f.Q.value=1.2;f.frequency.setValueAtTime(400,a.currentTime);f.frequency.exponentialRampToValueAtTime(2600,a.currentTime+.45);
  const g=a.createGain();g.gain.setValueAtTime(0,a.currentTime);g.gain.linearRampToValueAtTime(.16,a.currentTime+.08);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+.6);s.connect(f).connect(g).connect(a.destination);s.start();}
function chime(){const a=ac();if(!a||!cfg.sfx)return;[[660,0],[990,.09],[1320,.18]].forEach(([fr,t])=>{const o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=fr;const t0=a.currentTime+t+.25;g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.07,t0+.02);g.gain.exponentialRampToValueAtTime(.001,t0+1.1);o.connect(g).connect(a.destination);o.start(t0);o.stop(t0+1.2);});}
/* ---------- speech ---------- */
const SY=window.speechSynthesis;let voice=null;
function vScore(v){let s=0;const n=v.name||'';if(/premium|enhanced|neural|natural|online|ปรับปรุง|พรีเมียม/i.test(n))s+=4;if(/google|microsoft/i.test(n))s+=2;if(/compact|eloquence/i.test(n))s-=3;if(v.localService===false)s+=1;return s;}
function thVoices(){return SY?SY.getVoices().filter(v=>/^th/i.test(v.lang)):[];}
function pickVoice(){if(!SY)return;const vs=thVoices().sort((a,b)=>vScore(b)-vScore(a));voice=(cfg.vname&&vs.find(v=>v.name===cfg.vname))||vs[0]||null;if(typeof fillVoices==='function')fillVoices();}
if(SY){pickVoice();SY.onvoiceschanged=pickVoice;}
const DICT=[[/5-HT₃/g,'ไฟว์เอชทีสาม'],[/H₁/g,'เอชวัน'],[/H₂/g,'เอชทู'],[/Mg²⁺/g,'แมกนีเซียม'],[/Zn²⁺/g,'สังกะสี'],[/PO₄³⁻/g,'ฟอสเฟต'],[/mg\/m²/g,' มิลลิกรัมต่อตารางเมตร'],[/mg\/kg/g,' มิลลิกรัมต่อกิโลกรัม'],[/mmol\/h/g,' มิลลิโมลต่อชั่วโมง'],[/mg\/dL/g,' มิลลิกรัมต่อเดซิลิตร'],[/µmol\/L/g,' ไมโครโมลต่อลิตร'],[/\/µL/g,' ต่อไมโครลิตร'],[/\/(วัน|สัปดาห์|ครั้ง|ชั่วโมง|เดือน)/g,' ต่อ$1'],[/(\d)\s?mg\b/g,'$1 มิลลิกรัม'],[/(\d)\s?µg\b/g,'$1 ไมโครกรัม'],[/(\d)\s?mmol\b/g,'$1 มิลลิโมล'],[/(\d)\s?mL\b/g,'$1 มิลลิลิตร'],[/(\d)\s?IU\b/g,'$1 ยูนิต'],[/(\d)\s?g\b/g,'$1 กรัม'],[/(\d)\s?L\b/g,'$1 ลิตร'],[/(\d)\s?h\b/g,'$1 ชั่วโมง'],[/(\d),(\d{3})/g,'$1$2'],[/≥/g,' ตั้งแต่ '],[/≤/g,' ไม่เกิน '],[/ < /g,' น้อยกว่า '],[/ > /g,' มากกว่า '],[/×\s?(\d[\d–\-]*)\s?(วัน|สัปดาห์|เดือน|ปี)/g,' นาน $1 $2'],[/×/g,' คูณ '],[/ \+ (?=\d)/g,' บวก '],[/ \+ /g,' และ '],[/[◇◆]/g,', '],[/Ca²⁺/g,'แคลเซียม'],[/Na⁺/g,'โซเดียม'],[/K⁺/g,'โพแทสเซียม'],[/H⁺/g,'ไฮโดรเจนไอออน'],[/Cl⁻/g,'คลอไรด์'],[/HCO₃⁻/g,'ไบคาร์บอเนต'],[/CO₂/g,'คาร์บอนไดออกไซด์'],[/O₂/g,'ออกซิเจน'],[/Fe²⁺/g,'เฟอรัส'],[/Fe³⁺/g,'เฟอริก'],[/µm/g,' ไมโครเมตร'],[/mL\/kg/g,' มิลลิลิตรต่อกิโลกรัม'],[/ ms\b/g,' มิลลิวินาที'],[/→/g,' แล้ว '],[/⊣/g,' ยับยั้ง '],[/↑/g,' เพิ่มขึ้น'],[/↓/g,' ลดลง'],[/≠/g,' ไม่ใช่ '],[/⭐/g,''],[/·/g,', '],[/\//g,' หรือ '],[/–/g,' ถึง '],[/~/g,'ประมาณ '],[/%/g,' เปอร์เซ็นต์'],[/α/g,'แอลฟา'],[/β/g,'บีตา'],[/γ/g,'แกมมา'],[/δ/g,'เดลตา'],[/₂/g,' สอง'],[/<[^>]+>/g,''],[/[²³⁺⁻]/g,'']];
const clean=t=>DICT.reduce((s,[a,b])=>s.replace(a,b),String(t)).replace(/\s+/g,' ').trim();
const plain=t=>String(t).replace(/<[^>]+>/g,'');
let lines=[],li=0,timer=0,curS=null,playing=true,speakId=0;
function lineList(s){return [s.title+' — '+s.sub,...(s.facts||[]).map(([a,b])=>a+' : '+b)].map(plain);}
window.__cineDur=s=>{if(!cfg.voice&&!cfg.film)return 0;const L=lineList(s);const chars=L.join('').length;return cfg.voice?Math.round((chars*95+L.length*450)/(cfg.rate||1)+1800):Math.round(L.length*2600+1200);};
function showLine(i){if(i>=lines.length){sub.classList.remove('on');return;}sub.textContent=lines[i];sub.classList.add('on');}
function stopAll(){clearTimeout(timer);speakId++;if(SY)try{SY.cancel()}catch(e){}}
function runSubs(){clearTimeout(timer);if(!cfg.film&&!cfg.voice){sub.classList.remove('on');return;}
  if(cfg.voice&&SY&&voice){speakLine();return;}
  showLine(li);const dur=Math.max(2200,lines[li]?lines[li].length*70:0);timer=setTimeout(()=>{if(!playing)return;li++;if(li<lines.length)runSubs();else sub.classList.remove('on');},dur);}
function speakLine(){const my=++speakId;showLine(li);if(li>=lines.length)return;const u=new SpeechSynthesisUtterance(clean(lines[li]));u.voice=voice;u.lang=voice.lang;u.rate=cfg.rate||1;u.pitch=1;
  u.onend=()=>{if(my!==speakId||!playing)return;li++;if(li<lines.length)setTimeout(()=>{if(my===speakId)speakLine()},250);else setTimeout(()=>sub.classList.remove('on'),600);};
  try{SY.speak(u)}catch(e){}}
addEventListener('scene',e=>{const {s}=e.detail;curS=s;stopAll();lines=lineList(s);li=0;playing=e.detail.playing!==false;
  if(cfg.film){ttl.style.setProperty('--tc',s.color||'#ffcf4a');ttl.querySelector('small').textContent=s.tag||'';ttl.querySelector('b').textContent=s.title||'';ttl.classList.remove('show');void ttl.offsetWidth;ttl.classList.add('show');}
  whoosh();if(s.cover||/เริ่ม|จบ/.test(s.tag||''))chime();
  if(playing)timer=setTimeout(runSubs,cfg.film?1500:200);});
addEventListener('playstate',e=>{playing=!!e.detail;if(!SY)return;try{if(playing){if(SY.paused)SY.resume();else if(cfg.voice&&curS&&!SY.speaking)runSubs();}else SY.pause();}catch(err){}});
ctl.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(!b)return;if(b.dataset.act==='set'){togglePanel();return;}const k=b.dataset.k;cfg[k]=!cfg[k];LS.set('dcity-cine',cfg);paint();ac();
  if(k==='voice'){if(cfg.voice&&(!SY||!voice)){note(SY?'อุปกรณ์นี้ยังไม่มีเสียงภาษาไทย · iPhone/iPad: Settings › Accessibility › Spoken Content › Voices › Thai':'เบราว์เซอร์นี้ไม่รองรับเสียงบรรยาย');}else if(cfg.voice){note('เปิดเสียงบรรยายแล้ว · iPhone ต้องปิดโหมดเงียบ');stopAll();li=0;speakLine();}else{stopAll();sub.classList.remove('on');}}
  if(k==='film'&&!cfg.film&&!cfg.voice)sub.classList.remove('on');
  if(k==='sfx'&&cfg.sfx)chime();});
addEventListener('pagehide',stopAll);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&SY)try{SY.pause()}catch(e){}});

/* ---------- voice settings panel ---------- */
const pcss=`.cine-vp{box-sizing:border-box;position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 16px);transform:translateX(-50%);z-index:60;width:min(380px,calc(100vw - 24px));background:#101a33;color:#e8eef7;border:1px solid rgba(255,255,255,.18);border-radius:18px;padding:16px;box-shadow:0 20px 60px -20px #000;font-size:14px;line-height:1.5}
.cine-vp[hidden]{display:none}.cine-vp h4{margin:0 0 10px;font-size:15px}.cine-vp label{display:block;margin:10px 0 4px;color:#b9c4dd;font-size:13px}
.cine-vp select,.cine-vp input[type=range]{width:100%;box-sizing:border-box}.cine-vp select{font:inherit;padding:8px;border-radius:10px;background:#1b2550;color:#fff;border:1px solid rgba(255,255,255,.2)}
.cine-vp .vr{display:flex;gap:8px;margin-top:12px}.cine-vp .vr button{all:unset;cursor:pointer;flex:1;text-align:center;padding:9px;border-radius:12px;background:#ffcf4a;color:#141a36;font-weight:700}.cine-vp .vr button.g{background:rgba(255,255,255,.12);color:#fff}
.cine-vp .tip{margin-top:12px;padding:10px;border-radius:12px;background:rgba(255,255,255,.06);font-size:12.5px;color:#cdd3f5}.cine-vp .tip b{color:#ffcf4a}`;
const ps=document.createElement('style');ps.textContent=pcss;document.head.appendChild(ps);
const vp=document.createElement('div');vp.className='cine-vp';vp.hidden=true;vp.setAttribute('role','dialog');vp.setAttribute('aria-label','ตั้งค่าเสียงพากษ์');
vp.innerHTML=`<h4>⚙️ ตั้งค่าเสียงพากษ์</h4><label for="cvVoice">เสียงภาษาไทย</label><select id="cvVoice"></select>
<label for="cvRate">ความเร็ว <output id="cvRateO"></output></label><input id="cvRate" type="range" min="0.7" max="1.3" step="0.05">
<div class="vr"><button type="button" id="cvTest">▶ ทดลองฟัง</button><button type="button" class="g" id="cvClose">ปิด</button></div>
<div class="tip">เสียงมาจากเครื่องของคุณเอง ถ้ายังฟังเหมือนหุ่นยนต์ ให้ดาวน์โหลดเสียงคุณภาพสูงก่อน<br><b>iPhone/iPad</b>: Settings › Accessibility › Spoken Content › Voices › Thai › ดาวน์โหลดเสียงแบบ “Enhanced” หรือ “Premium”<br><b>Android</b>: Settings › Text-to-speech › Google › Install voice data › ไทย<br>แล้วปิดเปิดแอปใหม่ เลือกเสียงในช่องด้านบน</div>`;
document.body.appendChild(vp);
var vSel=vp.querySelector('#cvVoice'),vRate=vp.querySelector('#cvRate'),vRateO=vp.querySelector('#cvRateO');
function fillVoices(){if(!vSel)return;const vs=thVoices().sort((a,b)=>vScore(b)-vScore(a));
  vSel.innerHTML='<option value="">อัตโนมัติ (เลือกเสียงที่ดีที่สุด)</option>'+vs.map(v=>`<option value="${v.name.replace(/"/g,'&quot;')}">${v.name}${vScore(v)>=3?' ★':''}</option>`).join('');
  vSel.value=cfg.vname&&vs.some(v=>v.name===cfg.vname)?cfg.vname:'';if(!vs.length)vSel.innerHTML='<option value="">เครื่องนี้ยังไม่มีเสียงภาษาไทย</option>';}
function showRate(){vRate.value=cfg.rate||1;vRateO.textContent='× '+Number(cfg.rate||1).toFixed(2);}
function togglePanel(){vp.hidden=!vp.hidden;if(!vp.hidden){fillVoices();showRate();}}
vSel.onchange=()=>{cfg.vname=vSel.value||'';LS.set('dcity-cine',cfg);pickVoice();};
vRate.oninput=()=>{cfg.rate=+vRate.value;LS.set('dcity-cine',cfg);showRate();};
vp.querySelector('#cvTest').onclick=()=>{if(!SY||!voice){note('เครื่องนี้ยังไม่มีเสียงภาษาไทย');return;}try{SY.cancel();const u=new SpeechSynthesisUtterance(clean('Cisplatin ขนาด 75 mg/m² · ระวังไต หู และ K⁺ ต่ำ'));u.voice=voice;u.lang=voice.lang;u.rate=cfg.rate||1;SY.speak(u);}catch(e){}};
vp.querySelector('#cvClose').onclick=()=>{vp.hidden=true;};
fillVoices();
})();
