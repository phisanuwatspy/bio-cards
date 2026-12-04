/* RX · Real-exam style kit (Generative AI) · v2 adds ลิสต์คำเฉลย
   RX.mount({host, id, title, sub, pick:q=>bool})  — questions come from window.RB
   modes: practice (เฉลยทันทีหลังกดตรวจ) · exam (จับเวลา เฉลยตอนส่ง)
   storage: rx-<id>-cur (progress) · xk-<id>-hist (scores; the hub reads it) · rx-th (Thai on/off) */
(function(){
const LS={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const J=(k,d)=>{try{const v=JSON.parse(LS.get(k));return v==null?d:v}catch(e){return d}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const L="ABCDEFGH";
const KIND={mc:"เลือกตอบ",multi:"เลือก 2 ข้อ",matrix:"Yes/No · ตาราง",match:"ลากจับคู่",drop:"Dropdown"};

/* ---------- styles ---------- */
if(!document.getElementById("rx-font")){const l=document.createElement("link");l.id="rx-font";l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&display=swap";document.head.appendChild(l);}
const css=document.createElement("style");css.textContent=`
.rx{--ink:#1D1846;--mut:#6A6684;--line:#E1DEF0;--chip:#F4F3FA;--lav:#E7E4F6;--pur:#4B3FA6;--okb:#E4F1E7;--okl:#3D7A4C;--nob:#F7E6E2;--nol:#B4533B;--ptb:#F8F1D6;--ptl:#A8832A;
 font-family:"Figtree","IBM Plex Sans Thai Looped","IBM Plex Sans Thai",system-ui,sans-serif;color:var(--ink);max-width:880px;margin:0 auto;padding:4px 0 40px}
.rx *{box-sizing:border-box}
.rx button{font:inherit;color:inherit;cursor:pointer}
.rx .th{color:var(--mut);font-size:.86em;display:block;margin-top:3px;line-height:1.5}
.rx.noth .th,.rx.noth .rx-thbox{display:none!important}
.rx-bar{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:rgba(255,255,255,.94);backdrop-filter:blur(6px);border:1px solid var(--line);border-radius:16px;padding:8px 10px;margin-bottom:14px}
.rx-bar .cnt{font-weight:700;font-size:15px;white-space:nowrap}
.rx-bar .prog{flex:1 1 120px;height:6px;border-radius:4px;background:#ECEAF6;overflow:hidden;min-width:80px}
.rx-bar .prog i{display:block;height:100%;background:var(--pur);width:0;transition:width .3s}
.rx-bar .tm{font:600 15px "IBM Plex Mono",ui-monospace,monospace;padding:4px 10px;border-radius:10px;background:var(--chip);white-space:nowrap}
.rx-bar .tm.low{background:var(--nob);color:var(--nol)}
.rx-sbtn{border:1px solid var(--line);background:#fff;border-radius:10px;padding:6px 11px;font-size:14px;min-height:36px;white-space:nowrap}
.rx-sbtn:hover{border-color:var(--pur)}
.rx-card{background:#fff;border:1px solid var(--line);border-radius:20px;padding:22px 22px 20px}
.rx-chips{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}
.rx-chips span{border:1px solid #DAD6EE;background:var(--chip);border-radius:999px;padding:5px 13px;font-size:14px;color:#4E4A6B}
.rx-chips .code{font:500 14px "IBM Plex Mono",ui-monospace,monospace}
.rx-chips .mk{background:#FFF3D6;border-color:#F0D58C;color:#875A00}
.rx-q{font-size:19px;line-height:1.6;font-weight:500}
.rx-q pre.rx-code{white-space:pre-wrap;font:400 15px/1.6 "IBM Plex Mono",ui-monospace,monospace;background:var(--chip);border:1px solid var(--line);border-radius:12px;padding:12px 16px;margin:10px 0;color:var(--ink)}
.rx-q pre.rx-code b{display:block;font:600 13px "Figtree",sans-serif;color:var(--mut);margin-bottom:4px}
.rx-img{margin:12px 0 4px}.rx-img img{max-width:min(100%,520px);display:block;border:1px solid var(--line);border-radius:12px;background:#fff}
.rx-img figcaption{font-size:14px;color:var(--mut);margin-top:6px}
.rx-thbox{background:var(--lav);border-radius:16px;padding:14px 18px;margin:16px 0 18px;font-size:16px;line-height:1.7;color:#2B2750}
.rx-hint{font-size:14.5px;color:var(--mut);margin:0 0 10px}
.rx-opt{display:flex;gap:12px;align-items:flex-start;width:100%;text-align:left;background:#fff;border:1.5px solid var(--line);border-radius:14px;padding:14px 16px;margin:0 0 10px;font-size:17px;line-height:1.5;transition:border-color .15s,background .15s}
.rx-opt:hover:not([disabled]){border-color:#B6AEE4}
.rx-opt .lt{font:700 16px "IBM Plex Mono",ui-monospace,monospace;color:#5B52A0;min-width:26px;padding-top:1px}
.rx-opt .bx{flex:none;width:22px;height:22px;border:2px solid #A9A4C6;border-radius:5px;margin-top:2px;display:grid;place-items:center}
.rx-opt.sel{border-color:var(--pur);background:#F7F5FE}
.rx-opt.sel .bx{background:var(--pur);border-color:var(--pur)}
.rx-opt.sel .bx::after{content:"";width:6px;height:11px;border:solid #fff;border-width:0 2.5px 2.5px 0;transform:rotate(45deg) translate(-1px,-1px)}
.rx-opt.ok{background:var(--okb);border-color:var(--okl)}
.rx-opt.no{background:var(--nob);border-color:var(--nol)}
.rx-opt[disabled]{cursor:default}
.rx-mx{width:100%;border-collapse:collapse;font-size:16.5px}
.rx-mx th{font-weight:600;color:#4E4A6B;padding:10px 6px;width:96px;text-align:center;vertical-align:bottom}
.rx-mx th .th{font-weight:400}
.rx-mx td{border-top:1px solid var(--line);padding:12px 14px 12px 0;line-height:1.5}
.rx-mx td.c{text-align:center;padding:0;width:96px}
.rx-mx tr:last-child td{border-bottom:1px solid var(--line)}
.rx-rad{width:44px;height:44px;border:0;background:none;display:inline-grid;place-items:center;border-radius:50%}
.rx-rad i{width:26px;height:26px;border-radius:50%;border:2px solid #B9B5CF;display:block;position:relative;background:#fff}
.rx-rad.on i{background:#A79FD6;border-color:#A79FD6}
.rx-rad.on i::after{content:"";position:absolute;inset:8px;border-radius:50%;background:#fff;opacity:.85}
.rx-mx td.c.ok{background:var(--okb)}.rx-mx td.c.no{background:var(--nob)}
.rx-match{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.6fr);gap:18px;align-items:start}
.rx-pool{position:sticky;top:70px;background:var(--chip);border:1px dashed #C9C3E6;border-radius:14px;padding:10px;min-height:64px}
.rx-pool h4,.rx-ans h4{margin:0 0 8px;font-size:14px;color:var(--mut);font-weight:700}
.rx-chipx{display:block;width:100%;text-align:left;background:#fff;border:1.5px solid #CFCAE8;border-radius:12px;padding:10px 12px;margin-bottom:8px;font-size:16px;line-height:1.45;touch-action:none}
.rx-chipx.pick{border-color:var(--pur);box-shadow:0 0 0 3px rgba(75,63,166,.18)}
.rx-chipx[draggable=true]{cursor:grab}
.rx-slot{border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin-bottom:10px;background:#fff}
.rx-slot .pr{font-size:16.5px;line-height:1.5;margin-bottom:8px}
.rx-slot.side{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:12px;align-items:center}
.rx-slot.side .pr{margin:0;font-weight:600}
.rx-zone{min-height:52px;border:2px dashed #C9C3E6;border-radius:12px;display:flex;align-items:center;padding:8px 12px;color:var(--mut);font-size:14.5px;background:#FBFAFF;width:100%;text-align:left}
.rx-zone.hot{border-color:var(--pur);background:#F2EFFD}
.rx-zone.full{border:2px solid #CFCAE8;background:#fff;color:var(--ink);font-size:16px;line-height:1.45;display:block}
.rx-zone.ok{border-color:var(--okl);background:var(--okb)}.rx-zone.no{border-color:var(--nol);background:var(--nob)}
.rx-drop p{font-size:17.5px;line-height:2;margin:0 0 14px}
.rx-drop select{font:inherit;font-size:16px;padding:4px 30px 4px 10px;border:1.5px solid #CFCAE8;border-radius:9px;background:#fff;color:var(--ink);min-height:38px;max-width:100%}
.rx-drop select.ok{border-color:var(--okl);background:var(--okb)}.rx-drop select.no{border-color:var(--nol);background:var(--nob)}
.rx-fb{border:1.5px solid;border-radius:16px;padding:14px 18px;margin-top:18px;font-size:16px;line-height:1.65}
.rx-fb h5{margin:0 0 4px;font-size:18px}.rx-fb .an{font-weight:700;margin-bottom:4px}
.rx-fb.ok{background:var(--okb);border-color:var(--okl)}.rx-fb.no{background:var(--nob);border-color:var(--nol)}.rx-fb.pt{background:var(--ptb);border-color:var(--ptl)}
.rx-nav{display:flex;gap:10px;justify-content:space-between;align-items:center;margin-top:16px;flex-wrap:wrap}
.rx-btn{border:1.5px solid var(--line);background:#fff;border-radius:12px;padding:10px 18px;font-size:16px;font-weight:600;min-height:46px}
.rx-btn.pri{background:var(--pur);border-color:var(--pur);color:#fff}
.rx-btn.mk.on{background:#FFF3D6;border-color:#E9C46A;color:#7A5200}
.rx-btn[disabled]{opacity:.45;cursor:not-allowed}
.rx-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(44px,1fr));gap:8px;margin:12px 0}
.rx-grid button{height:44px;border-radius:10px;border:1.5px solid var(--line);background:#fff;font-weight:600;position:relative}
.rx-grid .ans{background:#EEEBFB;border-color:#B6AEE4}
.rx-grid .ok{background:var(--okb);border-color:var(--okl)}.rx-grid .no{background:var(--nob);border-color:var(--nol)}.rx-grid .pt{background:var(--ptb);border-color:var(--ptl)}
.rx-grid .mk::after{content:"";position:absolute;top:4px;right:4px;width:8px;height:8px;border-radius:50%;background:#E0A100}
.rx-grid .cur{outline:3px solid var(--pur);outline-offset:1px}
.rx-dlg{position:fixed;inset:0;background:rgba(20,16,50,.38);z-index:50;display:grid;place-items:center;padding:16px}
.rx-dlg>div{background:#fff;border-radius:20px;max-width:620px;width:100%;max-height:86vh;overflow:auto;padding:20px}
.rx-dlg h3{margin:0 0 4px;font-size:20px}
.rx-start h2{font-size:26px;margin:0 0 4px;line-height:1.3}
.rx-start .lead{color:var(--mut);margin:0 0 16px;font-size:15.5px}
.rx-modes{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px;margin:12px 0}
.rx-mode{text-align:left;border:1.5px solid var(--line);border-radius:16px;padding:16px;background:#fff}
.rx-mode.on{border-color:var(--pur);background:#F7F5FE;box-shadow:0 0 0 3px rgba(75,63,166,.12)}
.rx-mode b{display:block;font-size:18px;margin-bottom:4px}.rx-mode span{color:var(--mut);font-size:14.5px;line-height:1.5}
.rx-row{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:10px 0}
.rx-row label{font-size:15px;color:var(--mut)}
.rx-row select{font:inherit;font-size:15px;padding:6px 10px;border:1.5px solid var(--line);border-radius:10px;min-height:40px;background:#fff}
.rx-kinds{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 14px}.rx-kinds span{background:var(--chip);border:1px solid var(--line);border-radius:999px;padding:3px 10px;font-size:13.5px;color:#4E4A6B}
.rx-hist{font-size:14.5px;color:var(--mut);margin-top:12px}.rx-hist b{color:var(--ink)}
.rx-res .big{font-size:52px;font-weight:700;line-height:1;margin:6px 0}
.rx-dom{margin:8px 0}.rx-dom div{display:flex;justify-content:space-between;font-size:14.5px;margin-bottom:4px;gap:8px}
.rx-dom i{display:block;height:9px;border-radius:5px;background:#ECEAF6;overflow:hidden}.rx-dom i b{display:block;height:100%;background:var(--pur)}
.rx-list button{display:flex;gap:10px;width:100%;text-align:left;border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin-bottom:8px;background:#fff;align-items:center;font-size:15px}
.rx-list .st{flex:none;font-weight:700;min-width:64px;text-align:center;border-radius:8px;padding:3px 6px;font-size:13px}
.rx-list .st.ok{background:var(--okb);color:#25603A}.rx-list .st.no{background:var(--nob);color:#8E3A26}.rx-list .st.pt{background:var(--ptb);color:#7A5C10}
.rx-list .tx{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rx-lbtn{display:flex;gap:12px;align-items:center;width:100%;text-align:left;border:1.5px dashed #B6AEE4;background:#FBFAFF;border-radius:16px;padding:14px 16px;margin:4px 0 8px}
.rx-lbtn b{display:block;font-size:17px}.rx-lbtn span{color:var(--mut);font-size:14.5px}
.rx-lbar{position:sticky;top:0;z-index:5;display:flex;gap:8px;flex-wrap:wrap;align-items:center;background:rgba(255,255,255,.95);backdrop-filter:blur(6px);border:1px solid var(--line);border-radius:16px;padding:8px 10px;margin-bottom:12px}
.rx-lbar input{flex:1 1 160px;min-width:0;font:inherit;font-size:16px;border:1.5px solid var(--line);border-radius:10px;padding:7px 10px;min-height:38px}
.rx-sbtn.on{background:var(--pur);border-color:var(--pur);color:#fff}
.rx-dh{font-size:15px;font-weight:700;color:#4E4A6B;margin:18px 2px 8px}
.rx-li{background:#fff;border:1px solid var(--line);border-radius:16px;padding:12px 14px;margin-bottom:10px}
.rx-li .rx-chips{margin-bottom:6px}.rx-li .rx-chips span{font-size:12.5px;padding:2px 9px}
.rx-li .cue{font-size:15.5px;line-height:1.55;color:#3A365C}
.rx-li .cue q{font-family:"IBM Plex Mono",ui-monospace,monospace;font-size:14px;background:var(--chip);border-radius:6px;padding:0 5px;quotes:none}
.rx-li .ky{margin-top:8px;border-radius:12px;background:var(--okb);border:1px solid #BFDCC7;padding:8px 12px;font-size:16px;line-height:1.55}
.rx-li .ky div+div{margin-top:4px;padding-top:4px;border-top:1px dashed #BFDCC7}
.rx-li .ky .tag{display:inline-block;min-width:34px;font:700 13px "IBM Plex Mono",ui-monospace,monospace;color:#25603A;margin-right:6px}
.rx-li .ky .tag.n{color:#8E3A26}
.rx-li .ky .sm{color:var(--mut);font-size:14px}
.rx-li.hide .ky{filter:blur(6px);cursor:pointer;user-select:none}

.rx-li details{margin-top:6px;font-size:14.5px;color:#3A365C}.rx-li summary{cursor:pointer;color:var(--mut)}
.rx-toast{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);background:#1D1846;color:#fff;padding:10px 16px;border-radius:12px;font-size:15px;z-index:60}
@media(max-width:640px){.rx-card{padding:16px 14px}.rx-q{font-size:17.5px}.rx-opt{font-size:16px;padding:12px}
 .rx-match{grid-template-columns:1fr}.rx-pool{position:sticky;top:62px;z-index:3;max-height:42vh;overflow:auto}
 .rx-nav .rx-btn{flex:1 1 40%}.rx-nav [data-chk]{order:3;flex-basis:100%}
 .rx-slot.side{grid-template-columns:1fr}.rx-mx{font-size:15.5px}.rx-mx th,.rx-mx td.c{width:62px}.rx-rad{width:40px;height:40px}}
`;document.head.appendChild(css);

/* ---------- scoring ---------- */
function score(q,a){
  if(a==null)return 0;
  if(q.type==="mc")return a===q.a?1:0;
  if(q.type==="multi"){const s=[...a].sort().join(),t=[...q.a].sort().join();return s===t?1:0;}
  if(q.type==="matrix")return q.rows.filter((r,i)=>a[i]===r[2]).length/q.rows.length;
  if(q.type==="match")return q.slots.filter((s,i)=>a[i]===s[2]).length/q.slots.length;
  if(q.type==="drop")return q.stmts.filter((s,i)=>a[i]===s[3]).length/q.stmts.length;
  return 0;
}
function answered(q,a){
  if(a==null)return false;
  if(q.type==="mc")return true;
  if(q.type==="multi")return a.length===q.k;
  const n=q.type==="matrix"?q.rows.length:q.type==="match"?q.slots.length:q.stmts.length;
  return Object.keys(a).filter(k=>a[k]!=null).length>=n;
}
function keyLine(q){
  if(q.type==="mc")return L[q.a]+") "+q.o[q.a][0];
  if(q.type==="multi")return q.a.map(i=>L[i]+") "+q.o[i][0]).join(" · ");
  if(q.type==="matrix")return q.rows.map(r=>q.cols[r[2]][0]).join(" · ");
  if(q.type==="match")return q.slots.map((s,i)=>(q.side?s[0].replace(/^\d+\.\s*/,""):(i+1))+" → "+q.pool[s[2]][0]).join(" · ");
  if(q.type==="drop")return q.stmts.map(s=>q.opts[s[3]]).join(" · ");
}

window.RX={mount(o){
  const host=typeof o.host==="string"?document.querySelector(o.host):o.host;if(!host)return;
  const ALL=(window.RB||[]).filter(o.pick||(()=>true));
  const byN={};ALL.forEach(q=>byN[q.n]=q);
  const KEY="rx-"+o.id+"-cur",HK="xk-"+o.id+"-hist";
  let S=J(KEY,null);if(S&&!(S.order||[]).every(n=>byN[n]))S=null;
  const root=document.createElement("div");root.className="rx xk";host.innerHTML="";host.appendChild(root);
  let th=LS.get("rx-th")!=="0";root.classList.toggle("noth",!th);
  let pickChip=null,tick=0;
  const save=()=>LS.set(KEY,JSON.stringify(S));
  const lock=on=>{document.body.classList.toggle("xk-lock",!!on);};
  const toast=m=>{const t=document.createElement("div");t.className="rx-toast";t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2000);};
  const thBtn=()=>`<button type="button" class="rx-sbtn" data-th>${th?"ซ่อนคำแปล":"แสดงคำแปล"}</button>`;
  const wireTh=el=>el.querySelectorAll("[data-th]").forEach(b=>b.onclick=()=>{th=!th;LS.set("rx-th",th?"1":"0");root.classList.toggle("noth",!th);el.querySelectorAll("[data-th]").forEach(x=>x.textContent=th?"ซ่อนคำแปล":"แสดงคำแปล");});

  /* ---------- start ---------- */
  function start(){
    clearInterval(tick);lock(false);
    const kinds={};ALL.forEach(q=>{const k=q.type==="multi"?"multi":q.type;kinds[k]=(kinds[k]||0)+1;});
    const hist=J(HK,[]);let mode=LS.get("rx-mode")||"practice";
    const resume=S&&!S.done&&S.order&&S.order.length;
    root.innerHTML=`<div class="rx-card rx-start">
      <div class="rx-chips"><span class="code">ข้อสอบจริง</span><span>${esc(o.sub||"")}</span></div>
      <h2>${esc(o.title)}</h2>
      <p class="lead">${ALL.length} ข้อ · รูปแบบเดียวกับหน้าข้อสอบจริง (โจทย์ภาษาอังกฤษ + คำแปลไทย)</p>
      <div class="rx-kinds">${Object.entries(kinds).map(([k,v])=>`<span>${KIND[k]} ${v}</span>`).join("")}</div>
      ${resume?`<button type="button" class="rx-btn pri" data-resume style="width:100%;margin-bottom:12px">ทำต่อ · ข้อ ${S.i+1}/${S.order.length} (${S.mode==="exam"?"จำลองสอบ":"ฝึก"})</button>`:""}
      <div class="rx-modes">
        <button type="button" class="rx-mode${mode==="practice"?" on":""}" data-m="practice"><b>ฝึก</b><span>ตอบแล้วกด “ตรวจคำตอบ” เห็นเฉลยทันทีทีละข้อ</span></button>
        <button type="button" class="rx-mode${mode==="exam"?" on":""}" data-m="exam"><b>จำลองสอบ</b><span>จับเวลา · Mark for Review · เห็นเฉลยหลังส่งทั้งชุด</span></button></div>
      <div class="rx-row"><label>ลำดับข้อ</label><select data-ord><option value="seq">ตามลำดับ</option><option value="rnd">สุ่ม</option></select>
        <span data-tw><label>เวลา</label> <select data-tm><option value="1">1 นาที/ข้อ</option><option value="1.5">1.5 นาที/ข้อ</option><option value="2">2 นาที/ข้อ</option></select></span>${thBtn()}</div>
      <button type="button" class="rx-btn pri" data-go style="width:100%;margin-top:6px">${resume?"เริ่มชุดใหม่":"เริ่มทำ"}</button>
      <button type="button" class="rx-lbtn" data-list style="margin-top:12px"><span style="font-size:26px">📋</span><span><b>ลิสต์คำเฉลย</b><span>โจทย์สั้น ๆ + คำตอบจริงทุกข้อ ไว้ท่องเร็ว · ซ่อนคำตอบเพื่อทดสอบตัวเองได้</span></span></button>
      ${hist.length?`<div class="rx-hist">ครั้งก่อน: ${hist.slice(-5).reverse().map(h=>`<b>${h.p}%</b> <small>(${h.m==="exam"?"สอบ":"ฝึก"} ${new Date(h.t).toLocaleDateString("th-TH",{day:"numeric",month:"short"})})</small>`).join(" · ")} · สูงสุด <b>${Math.max(...hist.map(h=>h.p))}%</b></div>`:""}
    </div>`;
    const tw=root.querySelector("[data-tw]");const sync=()=>tw.style.display=mode==="exam"?"":"none";sync();
    root.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{mode=b.dataset.m;LS.set("rx-mode",mode);root.querySelectorAll("[data-m]").forEach(x=>x.classList.toggle("on",x===b));sync();});
    const ordSel=root.querySelector("[data-ord]");ordSel.value=LS.get("rx-ord")||"seq";
    const tmSel=root.querySelector("[data-tm]");tmSel.value=LS.get("rx-tm")||"1";
    wireTh(root);
    root.querySelector("[data-list]").onclick=()=>list();
    if(resume)root.querySelector("[data-resume]").onclick=()=>{if(S.mode==="exam")lock(true);show();};
    root.querySelector("[data-go]").onclick=()=>{
      LS.set("rx-ord",ordSel.value);LS.set("rx-tm",tmSel.value);
      let order=ALL.map(q=>q.n);if(ordSel.value==="rnd")order.sort(()=>Math.random()-.5);
      S={mode,order,i:0,ans:{},chk:{},mk:{},t0:Date.now(),dur:mode==="exam"?Math.round(order.length*parseFloat(tmSel.value)*60):0,done:false};
      save();if(mode==="exam")lock(true);show();
    };
  }

  /* ---------- question ---------- */
  function locked(n){return S.done||(S.mode==="practice"&&S.chk[n]);}
  function show(){
    clearInterval(tick);pickChip=null;
    const n=S.order[S.i],q=byN[n],a=S.ans[n],lk=locked(n),N=S.order.length,isEx=S.mode==="exam"&&!S.done;
    const done=S.order.filter(k=>answered(byN[k],S.ans[k])).length;
    root.innerHTML=`<div class="rx-bar"><span class="cnt">ข้อ ${S.i+1} / ${N}</span><span class="prog"><i style="width:${done/N*100}%"></i></span>
      ${isEx?'<span class="tm" data-tm>--:--</span>':""}<button type="button" class="rx-sbtn" data-grid>ภาพรวม</button>${thBtn()}<button type="button" class="rx-sbtn" data-quit>${S.done?"สรุปผล":"ออก"}</button></div>
     <div class="rx-card"><div class="rx-chips"><span class="code">${esc(q.code)}</span><span>Domain ${q.d} · ${esc(RB_DOM[q.d])}</span>${S.mk[n]?'<span class="mk">Marked for Review</span>':""}</div>
      <div class="rx-q">${q.en}</div><div class="rx-thbox">${q.th}</div><div data-ans></div><div data-fb></div></div>
     <div class="rx-nav"><button type="button" class="rx-btn" data-prev ${S.i?"":"disabled"}>ก่อนหน้า</button>
      ${S.done?"":`<button type="button" class="rx-btn mk${S.mk[n]?" on":""}" data-mk>Mark for Review</button>`}
      ${S.mode==="practice"&&!S.done&&!S.chk[n]?`<button type="button" class="rx-btn pri" data-chk>ตรวจคำตอบ</button>`:""}
      <button type="button" class="rx-btn${(S.mode==="practice"&&!S.chk[n]&&!S.done)?"":" pri"}" data-next>${S.i<N-1?"ถัดไป":(S.done?"สรุปผล":isEx?"ส่งคำตอบ":"ดูสรุป")}</button></div>`;
    wireTh(root);
    const A=root.querySelector("[data-ans]");
    const set=v=>{S.ans[n]=v;save();};
    const showFb=lk;
    if(q.type==="mc"||q.type==="multi"){
      const multi=q.type==="multi",cur=multi?(a||[]):a;
      A.innerHTML=(multi?`<p class="rx-hint">เลือก ${q.k} ข้อ · เลือกแล้ว <b data-c>${(a||[]).length}</b>/${q.k}</p>`:"")+q.o.map((op,i)=>{
        const sel=multi?cur.includes(i):cur===i;let cl=sel?" sel":"";
        if(showFb){const good=multi?q.a.includes(i):q.a===i;if(good)cl+=" ok";else if(sel)cl+=" no";}
        return `<button type="button" class="rx-opt${cl}" data-i="${i}" ${lk?"disabled":""}>${multi?'<span class="bx"></span>':""}<span class="lt">${L[i]})</span><span>${esc(op[0])}${op[1]?`<span class="th">${esc(op[1])}</span>`:""}</span></button>`;}).join("");
      if(!lk)A.querySelectorAll(".rx-opt").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;
        if(multi){let v=[...(S.ans[n]||[])];if(v.includes(i))v=v.filter(x=>x!==i);else{if(v.length>=q.k){toast("เลือกได้ "+q.k+" ข้อ · แตะข้อที่เลือกไว้เพื่อยกเลิกก่อน");return;}v.push(i);}set(v);
          A.querySelectorAll(".rx-opt").forEach(x=>x.classList.toggle("sel",v.includes(+x.dataset.i)));A.querySelector("[data-c]").textContent=v.length;}
        else{set(i);A.querySelectorAll(".rx-opt").forEach(x=>x.classList.toggle("sel",x===b));}
        bar();});
    }else if(q.type==="matrix"){
      const cur=a||{};
      A.innerHTML=`<table class="rx-mx"><thead><tr><th style="width:auto"></th>${q.cols.map(c=>`<th>${esc(c[0])}<span class="th">${esc(c[1])}</span></th>`).join("")}</tr></thead><tbody>${q.rows.map((r,ri)=>`<tr><td>${esc(r[0])}<span class="th">${esc(r[1])}</span></td>${q.cols.map((c,ci)=>{
        let cl="c";if(showFb){if(r[2]===ci)cl+=" ok";else if(cur[ri]===ci)cl+=" no";}
        return `<td class="${cl}"><button type="button" class="rx-rad${cur[ri]===ci?" on":""}" data-r="${ri}" data-c="${ci}" aria-label="${esc(c[0])}" ${lk?"disabled":""}><i></i></button></td>`;}).join("")}</tr>`).join("")}</tbody></table>`;
      if(!lk)A.querySelectorAll(".rx-rad").forEach(b=>b.onclick=()=>{const v={...(S.ans[n]||{})};v[b.dataset.r]=+b.dataset.c;set(v);
        A.querySelectorAll(`.rx-rad[data-r="${b.dataset.r}"]`).forEach(x=>x.classList.toggle("on",x===b));bar();});
    }else if(q.type==="drop"){
      const cur=a||{};
      A.innerHTML=`<div class="rx-drop">${q.stmts.map((s,i)=>{let cl="";if(showFb)cl=cur[i]===s[3]?"ok":"no";
        return `<p>${esc(s[0])} <select data-s="${i}" class="${cl}" ${lk?"disabled":""}><option value="">เลือก…</option>${q.opts.map((op,k)=>`<option value="${k}" ${cur[i]===k?"selected":""}>${esc(op)}</option>`).join("")}</select>${esc(s[1])}<span class="th">${esc(s[2])}</span></p>`;}).join("")}</div>`;
      if(!lk)A.querySelectorAll("select").forEach(sl=>sl.onchange=()=>{const v={...(S.ans[n]||{})};v[sl.dataset.s]=sl.value===""?null:+sl.value;set(v);bar();});
    }else if(q.type==="match"){
      renderMatch(q,n,A,lk,showFb);
    }
    if(showFb)fb(q,S.ans[n],root.querySelector("[data-fb]"));
    function bar(){const d=S.order.filter(k=>answered(byN[k],S.ans[k])).length;root.querySelector(".prog i").style.width=(d/N*100)+"%";}
    root.querySelector("[data-prev]").onclick=()=>{S.i--;save();show();};
    root.querySelector("[data-next]").onclick=()=>{if(S.i<N-1){S.i++;save();show();scrollTo({top:host.getBoundingClientRect().top+scrollY-8});}else if(S.done)result();else if(isEx)grid(true);else finish();};
    const ck=root.querySelector("[data-chk]");if(ck)ck.onclick=()=>{if(!answered(q,S.ans[n])){toast("ตอบให้ครบก่อนตรวจคำตอบ");return;}S.chk[n]=1;save();show();};
    const mk=root.querySelector("[data-mk]");if(mk)mk.onclick=()=>{S.mk[n]=!S.mk[n];save();show();};
    root.querySelector("[data-grid]").onclick=()=>grid(false);
    root.querySelector("[data-quit]").onclick=()=>{if(S.done){result();return;}save();clearInterval(tick);lock(false);start();};
    if(isEx)timer();
  }
  function renderMatch(q,n,A,lk,showFb){
    const cur={...(S.ans[n]||{})};
    const used=new Set(Object.values(cur).filter(v=>v!=null));
    A.innerHTML=`<p class="rx-hint">ลากหรือคลิกตัวเลือกด้านซ้าย แล้ววางในช่องคำตอบด้านขวา · คลิกช่องที่มีคำตอบเพื่อเอาออก</p>
     <div class="rx-match"><div class="rx-pool" data-pool><h4>ตัวเลือก</h4>${q.pool.map((p,i)=>used.has(i)?"":`<button type="button" class="rx-chipx" data-p="${i}" ${lk?"disabled":'draggable="true"'}>${esc(p[0])}${p[1]?`<span class="th">${esc(p[1])}</span>`:""}</button>`).join("")||'<span class="th">วางครบแล้ว</span>'}</div>
     <div class="rx-ans"><h4>${q.side?"ลำดับคำตอบ":"คำตอบ"}</h4>${q.slots.map((s,i)=>{const v=cur[i];let cl="rx-zone"+(v!=null?" full":"");if(showFb)cl+=v===s[2]?" ok":" no";
       return `<div class="rx-slot${q.side?" side":""}"><div class="pr">${esc(s[0])}<span class="th">${esc(s[1])}</span></div><button type="button" class="${cl}" data-z="${i}" ${lk?"disabled":""}>${v!=null?esc(q.pool[v][0])+(q.pool[v][1]?`<span class="th">${esc(q.pool[v][1])}</span>`:""):"วางคำตอบที่นี่"}</button></div>`;}).join("")}</div></div>`;
    if(lk)return;
    const put=(z,p)=>{const v={...(S.ans[n]||{})};Object.keys(v).forEach(k=>{if(v[k]===p)v[k]=null;});v[z]=p;S.ans[n]=v;save();renderMatch(q,n,A,lk,showFb);upd();};
    const upd=()=>{const d=S.order.filter(k=>answered(byN[k],S.ans[k])).length;const p=root.querySelector(".prog i");if(p)p.style.width=(d/S.order.length*100)+"%";};
    A.querySelectorAll("[data-p]").forEach(b=>{
      b.onclick=()=>{pickChip=pickChip===+b.dataset.p?null:+b.dataset.p;A.querySelectorAll("[data-p]").forEach(x=>x.classList.toggle("pick",+x.dataset.p===pickChip));};
      b.ondragstart=e=>{e.dataTransfer.setData("text/plain",b.dataset.p);e.dataTransfer.effectAllowed="move";};
    });
    A.querySelectorAll("[data-z]").forEach(z=>{
      z.onclick=()=>{const i=+z.dataset.z,v=(S.ans[n]||{})[i];
        if(pickChip!=null){const p=pickChip;pickChip=null;put(i,p);return;}
        if(v!=null){const w={...S.ans[n]};w[i]=null;S.ans[n]=w;save();renderMatch(q,n,A,lk,showFb);upd();}
        else toast("แตะตัวเลือกด้านซ้ายก่อน แล้วแตะช่องนี้");};
      z.ondragover=e=>{e.preventDefault();z.classList.add("hot");};z.ondragleave=()=>z.classList.remove("hot");
      z.ondrop=e=>{e.preventDefault();const p=e.dataTransfer.getData("text/plain");if(p!=="")put(+z.dataset.z,+p);};
    });
  }
  function fb(q,a,el){
    const s=score(q,a),p=Math.round(s*100);
    const cls=s===1?"ok":s===0?"no":"pt",title=s===1?"ถูกต้อง":s===0?"ยังไม่ถูก":`ได้บางส่วน (${p}%)`;
    el.innerHTML=`<div class="rx-fb ${cls}"><h5>${title}</h5>${s<1?`<div class="an">คำตอบ: ${esc(keyLine(q))}</div>`:""}<div>${q.e}</div></div>`;
  }
  function timer(){
    const el=root.querySelector("[data-tm]");
    const f=()=>{const left=Math.max(0,S.dur-Math.floor((Date.now()-S.t0)/1000));if(!el.isConnected){clearInterval(tick);return;}
      el.textContent=String(Math.floor(left/60)).padStart(2,"0")+":"+String(left%60).padStart(2,"0");el.classList.toggle("low",left<120);
      if(left<=0){clearInterval(tick);toast("หมดเวลา · ส่งคำตอบอัตโนมัติ");finish();}};
    f();tick=setInterval(f,1000);
  }
  function grid(submitAsk){
    const isEx=S.mode==="exam"&&!S.done;
    const un=S.order.filter(k=>!answered(byN[k],S.ans[k])).length,mk=S.order.filter(k=>S.mk[k]).length;
    const d=document.createElement("div");d.className="rx-dlg";
    d.innerHTML=`<div class="rx xk"><h3>ภาพรวม ${S.order.length} ข้อ</h3><p class="rx-hint">ยังไม่ตอบ ${un} · Mark for Review ${mk}${S.mode==="practice"?" · สีเขียว/แดง = ตรวจแล้ว":""}</p>
      <div class="rx-grid">${S.order.map((k,i)=>{const q=byN[k];let c="";
        if(S.done||(S.mode==="practice"&&S.chk[k])){const s=score(q,S.ans[k]);c=s===1?"ok":s===0?"no":"pt";}else if(answered(q,S.ans[k]))c="ans";
        return `<button type="button" class="${c}${S.mk[k]?" mk":""}${i===S.i?" cur":""}" data-j="${i}">${i+1}</button>`;}).join("")}</div>
      <div class="rx-nav"><button type="button" class="rx-btn" data-x>ปิด</button>${isEx||(!S.done)?`<button type="button" class="rx-btn pri" data-sub>${isEx?"ส่งคำตอบ":"ดูสรุป"}</button>`:""}</div></div>`;
    document.body.appendChild(d);
    d.onclick=e=>{if(e.target===d)d.remove();};
    d.querySelector("[data-x]").onclick=()=>d.remove();
    d.querySelectorAll("[data-j]").forEach(b=>b.onclick=()=>{S.i=+b.dataset.j;save();d.remove();show();});
    const sb=d.querySelector("[data-sub]");if(sb){if(submitAsk&&isEx)sb.textContent=un?`ส่งคำตอบ (ยังไม่ตอบ ${un} ข้อ)`:"ส่งคำตอบ";
      sb.onclick=()=>{d.remove();finish();};}
  }
  function finish(){
    clearInterval(tick);
    const tot=S.order.reduce((t,k)=>t+score(byN[k],S.ans[k]),0);
    const p=Math.round(tot/S.order.length*100);
    if(!S.done){S.done=true;S.end=Date.now();S.p=p;save();
      const h=J(HK,[]);h.push({p,t:Date.now(),m:S.mode,n:S.order.length});LS.set(HK,JSON.stringify(h.slice(-30)));}
    lock(false);result();
  }
  function result(){
    clearInterval(tick);lock(false);
    const doms={};S.order.forEach(k=>{const q=byN[k],s=score(q,S.ans[k]);const d=doms[q.d]||(doms[q.d]={s:0,n:0});d.s+=s;d.n++;});
    const tot=S.order.reduce((t,k)=>t+score(byN[k],S.ans[k]),0),p=Math.round(tot/S.order.length*100);
    const mins=Math.round(((S.end||Date.now())-S.t0)/60000);
    root.innerHTML=`<div class="rx-card rx-res"><div class="rx-chips"><span class="code">ผลสอบ</span><span>${S.mode==="exam"?"จำลองสอบ":"ฝึก"} · ${S.order.length} ข้อ · ใช้เวลา ${mins} นาที</span></div>
      <div class="big">${p}%</div><p class="rx-hint">ได้ ${Math.round(tot*10)/10} / ${S.order.length} คะแนน (ข้อจับคู่ · Yes/No · dropdown ได้คะแนนบางส่วน)</p>
      ${Object.keys(doms).sort().map(d=>{const x=doms[d],pp=Math.round(x.s/x.n*100);return `<div class="rx-dom"><div><span>Domain ${d} · ${esc(RB_DOM[d])}</span><b>${pp}%</b></div><i><b style="width:${pp}%"></b></i></div>`;}).join("")}
      <h4 style="margin:18px 0 8px">ทบทวนทีละข้อ</h4><div class="rx-list">${S.order.map((k,i)=>{const q=byN[k],s=score(q,S.ans[k]),c=s===1?"ok":s===0?"no":"pt";
        return `<button type="button" data-j="${i}"><span class="st ${c}">${s===1?"ถูก":s===0?"ผิด":Math.round(s*100)+"%"}</span><span class="tx"><b>${i+1}.</b> ${esc(q.code)} · ${esc(q.en.replace(/<[^>]+>/g," ").slice(0,90))}</span></button>`;}).join("")}</div>
      <div class="rx-nav"><button type="button" class="rx-btn" data-wrong>ทบทวนข้อที่ยังไม่เต็ม</button><button type="button" class="rx-btn pri" data-new>ทำชุดใหม่</button></div></div>`;
    root.querySelectorAll("[data-j]").forEach(b=>b.onclick=()=>{S.i=+b.dataset.j;save();show();});
    root.querySelector("[data-wrong]").onclick=()=>{const w=S.order.findIndex(k=>score(byN[k],S.ans[k])<1);if(w<0){toast("เต็มทุกข้อ 🎉");return;}S.i=w;save();show();};
    root.querySelector("[data-new]").onclick=()=>{S=null;LS.del(KEY);start();};
  }
  /* ---------- ลิสต์คำเฉลย ---------- */
  function cue(q){
    let t=q.en.replace(/<figure[\s\S]*?<\/figure>/g,"").replace(/<pre[^>]*>(?:<b>[^<]*<\/b>)?([\s\S]*?)<\/pre>/g,(m,x)=>" \u0001"+x.replace(/\n/g," ").trim()+"\u0002 ").replace(/<br>/g," ").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();
    t=t.replace(/Note: You will receive (?:partial )?credit for each correct (?:answer|selection)\./,"").trim();
    if(t.length>260)t=t.slice(0,250).replace(/\s\S*$/,"")+" …";
    return esc(t).replace(/\u0001([^\u0002]*)\u0002?/g,(m,x)=>"<q>"+(x.length>110?x.slice(0,105)+"…":x)+"</q>");
  }
  function keyHtml(q){
    const th=x=>x?`<span class="th">${esc(x)}</span>`:"";
    if(q.type==="mc")return `<div><span class="tag">${L[q.a]})</span>${esc(q.o[q.a][0])}${th(q.o[q.a][1])}</div>`;
    if(q.type==="multi")return q.a.map(i=>`<div><span class="tag">${L[i]})</span>${esc(q.o[i][0])}${th(q.o[i][1])}</div>`).join("");
    if(q.type==="matrix")return q.rows.map(r=>`<div><span class="tag${r[2]?" n":""}">${esc(q.cols[r[2]][0])}</span>${esc(r[0])}${th(r[1])}</div>`).join("");
    if(q.type==="match")return q.slots.map(s=>`<div><span class="sm">${esc(s[0])}</span><br>→ <b>${esc(q.pool[s[2]][0])}</b>${q.pool[s[2]][1]?` <span class="sm">· ${esc(q.pool[s[2]][1])}</span>`:""}</div>`).join("");
    if(q.type==="drop")return q.stmts.map(s=>`<div><span class="sm">${esc(s[0])}</span> <b>${esc(q.opts[s[3]])}</b>${esc(s[1])}</div>`).join("");
  }
  function list(){
    clearInterval(tick);lock(false);
    let hide=LS.get("rx-lhide")==="1",dom=0,qs="";
    const doms=[...new Set(ALL.map(q=>q.d))].sort();
    root.innerHTML=`<div class="rx-lbar"><button type="button" class="rx-sbtn" data-back>← กลับ</button><input type="search" placeholder="ค้นหา เช่น few-shot, Canva, 3.5" data-q>
      <button type="button" class="rx-sbtn${hide?" on":""}" data-hide>ซ่อนคำตอบ</button>${thBtn()}
      ${doms.length>1?`<span style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="rx-sbtn on" data-d="0">ทั้งหมด</button>${doms.map(d=>`<button type="button" class="rx-sbtn" data-d="${d}">D${d}</button>`).join("")}</span>`:""}</div>
      <p class="rx-hint" data-n></p><div data-l></div>`;
    wireTh(root);
    const box=root.querySelector("[data-l]");
    const draw=()=>{const f=qs.toLowerCase();let n=0,h="";
      doms.forEach(d=>{if(dom&&d!==dom)return;
        const items=ALL.filter(q=>q.d===d&&(!f||(q.code+" "+q.en+" "+q.th+" "+keyHtml(q)).toLowerCase().includes(f))).sort((a,b)=>a.code.localeCompare(b.code,undefined,{numeric:true})||a.n-b.n);
        if(!items.length)return;n+=items.length;
        h+=`<div class="rx-dh">Domain ${d} · ${esc(RB_DOM[d])} <span class="th" style="display:inline">(${items.length})</span></div>`+items.map(q=>`<div class="rx-li${hide?" hide":""}"><div class="rx-chips"><span class="code">${esc(q.code)}</span><span>${KIND[q.type]}</span></div>
          <div class="cue">${cue(q)}</div><div class="ky" style="position:relative">${keyHtml(q)}</div><details><summary>ทำไม</summary>${q.e}</details></div>`).join("");});
      box.innerHTML=h||'<p class="rx-hint">ไม่พบข้อที่ตรงกับคำค้น</p>';
      root.querySelector("[data-n]").textContent=n+" ข้อ · เรียงตามรหัสข้อ (objective)"+(hide?" · แตะกล่องเขียวเพื่อดูคำตอบ":"");
      box.querySelectorAll(".rx-li.hide .ky").forEach(k=>k.onclick=()=>k.parentElement.classList.remove("hide"));};
    draw();
    root.querySelector("[data-back]").onclick=()=>start();
    root.querySelector("[data-q]").oninput=e=>{qs=e.target.value.trim();draw();};
    root.querySelector("[data-hide]").onclick=e=>{hide=!hide;LS.set("rx-lhide",hide?"1":"0");e.target.classList.toggle("on",hide);draw();};
    root.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{dom=+b.dataset.d;root.querySelectorAll("[data-d]").forEach(x=>x.classList.toggle("on",x===b));draw();});
  }
  if(S&&S.done)result();else start();
}};
})();
