/* Real exam questions (20 ข้อจาก Exam Practice) · shared helpers
   - drops the made-up questions that the real ones replace (ทั้งหมด · ข้อสอบจริงครบ 43 ข้อ)
   - window.RQ.t(en,th) → English with a Thai line under it
   - window.RQ.card(host,o) → "ฝึกแบบข้อสอบจริง" card at the top of Explore */
(function(){
const T=(en,th)=>en+(th?'<span class="xth">'+th+'</span>':'');
const tag=(code,dom)=>'<span class="rq-tag"><b>ข้อสอบจริง</b> '+code+(dom?' · '+dom:'')+'</span>';
function dropReplaced(){ /* all 43 real questions are in: the made-up practice questions are no longer needed */
  window.XK_BANK=[];
}
function card(host,o){ /* o:{code,dom,title,lead,leadTh,fig,items:[{t,th,k,e}],cats:[{k,l}],note} */
  const box=document.createElement("div");box.className="card rq-card";
  box.innerHTML=`<div class="rq-head">${tag(o.code,o.dom)}</div><h3 style="font-size:19px;margin:8px 0 6px">${o.title}</h3>
   <p class="rq-lead">${o.lead}${o.leadTh?'<span class="xth">'+o.leadTh+'</span>':''}</p>${o.fig?'<div class="rq-fig">'+o.fig+'</div>':''}<div class="rq-body"></div>`;
  host.appendChild(box);
  AP.classify(box.querySelector(".rq-body"),o.items.map(i=>({t:T(i.t,i.th),k:i.k,e:i.e})),o.cats,o.note||"ตอบให้ครบทุกข้อ");
  return box;
}
function labTop(fn){ /* run fn(host) to add real-exam cards above the existing Explore content */
  const C=window.CH;if(!C)return;const orig=C.lab;
  C.lab=function(host){orig.call(C,host);const wrap=document.createElement("section");wrap.className="rq-wrap";
    const have=host.querySelector(".rq-wrap");if(have){fn(have);return;}
    wrap.innerHTML='<div class="lab-h"><h2>🎯 ฝึกแบบข้อสอบจริง</h2><p>รูปแบบเดียวกับข้อสอบจริง (Yes/No · จับคู่ · True/False) แตะคำตอบแล้วดูเฉลยทันที</p></div>';
    const h=host.querySelector(".lab-h");host.insertBefore(wrap,h);fn(wrap);};
}
const css=document.createElement("style");css.textContent=`
.xth{display:block;font-size:.84em;font-weight:400;color:#5f6b7e;margin-top:2px;line-height:1.5}
.xk .xk-c .xth{font-size:13.5px}
.rq-tag{display:inline-flex;align-items:center;gap:6px;padding:4px 11px;border-radius:999px;background:#FFF1D6;color:#8A5300;font-size:13px;font-weight:500;border:1px solid #F3D38E}
.rq-tag b{font-weight:700}
.xk-q .rq-tag,.q .rq-tag{margin-bottom:8px}
.rq-wrap{margin-bottom:26px;padding-bottom:6px;border-bottom:2px dashed color-mix(in srgb,var(--a) 30%,#fff)}
.rq-card{border:1.5px solid #F3D38E;background:linear-gradient(180deg,#FFFBF2,#fff 140px)}
.rq-lead{font-size:16px;line-height:1.6}
.rq-fig,.xk-fig{overflow:auto}
.rq-fig img,.xk-fig img{max-width:100%;max-height:300px;display:block;margin:6px auto;border-radius:10px;border:1px solid #DCE3EE;background:#fff}
pre.xpre{white-space:pre-wrap;font:500 14px/1.55 "IBM Plex Mono",ui-monospace,monospace;background:#F4F2FA;border:1px solid #E1DCEF;border-radius:12px;padding:10px 12px;margin:6px 0;color:#1B2535;text-align:left}
pre.xpre b{display:block;font:600 12.5px var(--font-body,inherit);color:#5f6b7e;margin-bottom:2px}`;
document.head.appendChild(css);
window.RQ={t:T,tag,dropReplaced,card,labTop};
})();
