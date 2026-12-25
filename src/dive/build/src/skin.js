/* ธีมกลางของ Dive: พื้นเดียว สีเดียวตามบท กรอบน้อยลง ใช้กับทุกหน้าใน h/ (โหลดใน <head>) */
(function(){
const D=document,R=D.documentElement,P=location.pathname;
let c="";try{let w=window;while(w!==w.parent&&!w.HUBT)w=w.parent;const m=/^#([a-z]{2}\d\d)-/.exec(w.location.hash),t=m&&(w.HUBT||[]).find(x=>x.id===m[1]);if(t)c=t.c;}catch(e){}
if(!c)return;
const dark=/\/(watch|boss)[^/]*\.html$/.test(P),bi=/\/h\/bi\//.test(P);
{const k=D.createElement("script");k.src=(D.currentScript&&D.currentScript.src||"").replace(/skin\.js.*$/,"ktx.js");(D.head||R).appendChild(k);}
R.classList.add("dv",dark?"dv-n":"dv-l");if(bi)R.classList.add("dv-bi");
const T=`html.dv{--cc:${c}}
html.dv-l:root,html.dv-l body{--bg:#F5F7FB!important;--surface:#fff!important;--sunk:#EDF1F7!important;--soft:#EDF1F7!important;--ink:#0F1B2D!important;--muted:#52607A!important;--line:#E3E8F0!important;--a:var(--cc)!important;--brand:var(--cc)!important;--a2:color-mix(in srgb,var(--cc) 9%,#fff)!important;--a3:color-mix(in srgb,var(--cc) 22%,#fff)!important;
 --sh-bg:#F5F7FB!important;--sh-panel:#fff!important;--sh-line:#E3E8F0!important;--sh-fg:#0F1B2D!important;--sh-muted:#52607A!important;--sh-accent:var(--cc)!important;--seg-on:var(--cc)!important;--seg-bg:#EDF1F7!important;--seg-line:transparent!important}
html.dv-bi:root,html.dv-bi body{--accent:var(--cc)!important;--accent-ink:#fff!important}
.dv-bi body :is(#panel-tutor,#panel-exam,#pane-tutor,#pane-exam){--accent:var(--cc)!important}
.dv-bi body :is(#panel-lab,#panel-tutor,#panel-exam,#pane-lab,#pane-tutor,#pane-exam,#labView){--accent-ink:#fff!important;--bg:#F5F7FB!important;--bg2:#EDF1F7!important;--panel:#fff!important;--panel2:#EDF1F7!important;--surface:#fff!important;--card:#fff!important;--soft:#EDF1F7!important;--line:#E3E8F0!important;--muted:#52607A!important}
.dv-bi body #panel-lab,.dv-bi body .pane,.dv-bi body>.panel{background:#F5F7FB!important}
.dv-bi body .lesson-link{border-color:transparent!important;border-radius:14px}.dv-bi body .lesson-link:is([aria-current],.on,.cur){background:#fff!important;box-shadow:var(--el)}
.dv-l body .kt{--ink:#0F1B2D!important;--muted:#52607A!important;--line:#E3E8F0!important}
html.dv-l:not(.dv-bi):root{--hema:var(--cc)!important}html.dv-l .an{--ana:var(--cc)!important}.dv-l body .an-try{border:0;border-radius:16px;background:var(--tint)}
.dv .cine-toast{top:auto!important;bottom:12px;right:12px}
html.dv-l .xk,html.dv-l .an,html.dv-l .kt,html.dv-l .cx{--a:var(--cc)!important}
html.dv-l,html.dv-l body{background:#F5F7FB!important}
.dv-l{--el:0 0 0 1px rgba(15,27,45,.045),0 1px 2px rgba(15,27,45,.05),0 14px 32px -22px rgba(15,27,45,.34);--tint:color-mix(in srgb,var(--cc) 8%,#fff);--deep:color-mix(in srgb,var(--cc) 84%,#0A1428)}
/* หัวหน้า: เหลือเท่าที่ต้องรู้ */
.dv-l body :is(.mswitch,.prefs,.gd-switch){display:none!important}.dv-l{--mono:"IBM Plex Sans Thai Looped",sans-serif;--font-mono:"IBM Plex Sans Thai Looped",sans-serif}.dv-bi body{font-family:"IBM Plex Sans Thai Looped","IBM Plex Sans Thai",sans-serif}.dv-l body :is(.ver,#ver){font:500 11.5px/1.4 "IBM Plex Sans Thai Looped",sans-serif!important;color:var(--muted)!important;letter-spacing:0}
.dv-l body .srcline{font-size:12.5px;color:var(--muted);opacity:.85}
/* ชิปหัวข้อ */
.dv-l body .subnav{gap:8px;padding:4px 2px 8px}.dv-l body .tabs.hk-stk,.dv-l body nav.rail.hk-stk,.dv-l body nav.nav.hk-stk{background:color-mix(in srgb,#F5F7FB 86%,transparent)!important;backdrop-filter:blur(14px) saturate(1.4);-webkit-backdrop-filter:blur(14px) saturate(1.4);border-color:transparent!important}
.dv-l body .chip,.dv-l body nav.rail .wrap>a,.dv-l body nav.nav .wrap>a,.dv-l body .rail>a{border:0!important;background:#fff;color:color-mix(in srgb,var(--ink) 84%,#fff);box-shadow:var(--el);border-radius:12px!important;transition:background .18s,color .18s}
.dv-l body .chip b,.dv-l body .chip .an,.dv-l body .rail a b{color:var(--cc)}
.dv-l body .chip:hover:not([aria-selected=true]){background:var(--tint)}
.dv-l body .chip:is([aria-selected=true],[aria-current],.on),.dv-l body nav.rail .wrap>a.on,.dv-l body nav.nav .wrap>a.on,.dv-l body .rail>a.on,.dv-l body .rail>a[aria-current]{background:var(--cc)!important;color:#fff!important;box-shadow:0 10px 20px -12px var(--cc)}
.dv-l body .chip:is([aria-selected=true],[aria-current],.on) :is(b,.an),.dv-l body nav a.on *,.dv-l body .rail a[aria-current] *{color:#fff!important}.dv-l body .rail>.ind{display:none!important}
/* การ์ด: เงานุ่มแทนเส้นกรอบ การ์ดซ้อนไม่มีกรอบซ้ำ */
.dv-l body :is(.card,.player,.scope,.panel,.starbox,.warnbox,.hero-stage,.xk-card,.xk-pick,.quad,.rci,.ckq,.note,.eqn,.stinfo){border-color:transparent!important;box-shadow:var(--el);border-radius:22px}
.dv-l body>div.panel,.dv-l body>.panel{box-shadow:none;border-radius:0;background:none}
.dv-l body :is(.card,.player,.scope,.panel) :is(.card,.scope,.panel,.anm-ana,.rci,.ckq,.xk-pick){box-shadow:none;border:0!important;background:#F5F7FB;border-radius:16px}
.dv-l body :is(.note,.eqn,.xk-pick){border-radius:18px}.dv-l body .stage:not(#stage){border-color:transparent;box-shadow:var(--el);border-radius:20px}
.dv-l body .tbl,.dv-l body table.cmp{border-color:transparent!important;box-shadow:var(--el);border-radius:18px;overflow:hidden}
/* กล่องนำ: ใจความเด่นบรรทัดแรก อีกสองช่องเป็นคู่ */
.dv-l body :is(.ix,.ixb){display:grid!important;grid-template-columns:1fr 1fr;gap:12px;border:0!important;border-radius:0;background:none!important;padding:0;margin:14px 0 22px;overflow:visible;box-shadow:none}
.dv-l body :is(.ix,.ixb)>*{--k:var(--cc);display:flex!important;flex-direction:column;align-items:stretch!important;justify-content:flex-start;gap:0!important;border:1.5px solid color-mix(in srgb,var(--k) 34%,#fff)!important;border-radius:16px;padding:0!important;margin:0;background:#fff!important;overflow:hidden;min-width:0}
.dv-l body :is(.ix,.ixb)>*:first-child{grid-column:1/-1}.dv-l body :is(.ix,.ixb)>*:nth-child(2){--k:#9A5B12}.dv-l body :is(.ix,.ixb)>*:nth-child(3){--k:#0E7280}
.dv-l body :is(.ix,.ixb)>*>:first-child{display:flex;align-items:center;gap:8px;width:auto;box-sizing:border-box;font-size:15px;font-weight:700;line-height:1.5;letter-spacing:0;color:color-mix(in srgb,var(--k) 86%,#000)!important;background:color-mix(in srgb,var(--k) 12%,#fff);margin:0;padding:8px 16px}
.dv-l body :is(.ix,.ixb)>*>:first-child::before{content:"";flex:none;width:19px;height:19px;background:currentColor;-webkit-mask:var(--ig) center/contain no-repeat;mask:var(--ig) center/contain no-repeat}
.dv-l body :is(.ix,.ixb)>*:nth-child(1){--ig:url("data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2024%2024%22%20fill=%22none%22%20stroke=%22%23000%22%20stroke-width=%222%22%20stroke-linecap=%22round%22%20stroke-linejoin=%22round%22%3E%3Ccircle%20cx=%2212%22%20cy=%2212%22%20r=%229%22/%3E%3Ccircle%20cx=%2212%22%20cy=%2212%22%20r=%224.5%22/%3E%3Ccircle%20cx=%2212%22%20cy=%2212%22%20r=%22.6%22/%3E%3C/svg%3E")}.dv-l body :is(.ix,.ixb)>*:nth-child(2){--ig:url("data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2024%2024%22%20fill=%22none%22%20stroke=%22%23000%22%20stroke-width=%222%22%20stroke-linecap=%22round%22%20stroke-linejoin=%22round%22%3E%3Cpath%20d=%22M9%2018h6M10%2021h4M12%203a6%206%200%200%200-3.6%2010.8c.7.6%201.100%201.300%201.100%202.200h5c0-.9.4-1.600%201.100-2.200A6%206%200%200%200%2012%203z%22/%3E%3C/svg%3E")}.dv-l body :is(.ix,.ixb)>*:nth-child(3){--ig:url("data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2024%2024%22%20fill=%22none%22%20stroke=%22%23000%22%20stroke-width=%222%22%20stroke-linecap=%22round%22%20stroke-linejoin=%22round%22%3E%3Cpath%20d=%22M10%2014a4%204%200%200%200%205.700%200l3-3a4%204%200%200%200-5.700-5.700l-1%201M14%2010a4%204%200%200%200-5.700%200l-3%203a4%204%200%200%200%205.700%205.700l1-1%22/%3E%3C/svg%3E")}
.dv-l body :is(.ix,.ixb)>*>:last-child{display:block;font-size:16px;line-height:1.7;margin:0;padding:12px 16px 14px;color:#0F1B2D}
.dv-l body :is(.ix,.ixb)>*:first-child>:first-child{background:var(--k);color:#fff!important}.dv-l body :is(.ix,.ixb)>*:first-child>:last-child{font-size:19px;line-height:1.6;font-weight:600;padding:14px 16px 16px}
@media(max-width:640px){.dv-l body :is(.ix,.ixb){grid-template-columns:1fr;gap:10px}.dv-l body :is(.ix,.ixb)>*:first-child>:last-child{font-size:17px}}
/* จอภาพเคลื่อนไหว */
.dv-l body .an-stage{background:radial-gradient(120% 90% at 12% 0,#1B4F86 0,transparent 55%),linear-gradient(180deg,#0E2B52,#08152F);border-radius:20px;box-shadow:0 22px 40px -28px #08152F}
.dv-l body :is(.an-cap,.anm-cap){border:0!important;border-radius:16px;background:#F5F7FB;font-size:16px}
.dv-l body .anm-st{border:0!important;border-radius:18px;background:#F5F7FB}
.dv-l body .anm-dots button{border:0!important;background:#fff;box-shadow:var(--el);color:var(--ink)}.dv-l body .anm-dots button:is(.on,[aria-current=true]){background:var(--cc);color:#fff}
.dv-l body .an-dots i{border:0!important;background:color-mix(in srgb,var(--cc) 20%,#fff);width:8px;height:8px;min-width:0;padding:0;border-radius:9px;transition:width .2s}.dv-l body .an-dots i.on{background:var(--cc);width:22px}
.dv-l body :is(.an-hd .tg,.anm-tag){background:var(--tint)!important;color:color-mix(in srgb,var(--cc) 88%,#000)!important}
/* ปุ่ม */
.dv-l body :is(.btn,.anm-b,.xk-btn,.iconbtn,.zbtn):not(.pri):not(.primary):not(.xk-pri){border-color:transparent!important;background:#fff;box-shadow:var(--el);color:var(--ink)}
.dv-l body :is(.btn,.anm-b,.xk-btn,.nx){border-radius:14px!important}
.dv-l body :is(.btn.pri,.btn.primary,.anm-b.pri,.xk-pri,.nx){background:var(--cc)!important;border-color:transparent!important;color:#fff!important;box-shadow:0 12px 22px -14px var(--cc)}
.dv-l body :is(.btn,.anm-b,.xk-btn):hover:not(:disabled):not(.pri):not(.primary):not(.xk-pri){background:var(--tint)}
.dv-l body :is(.lpager,.pager,.pgnav,.pg-foot){border-color:transparent!important}
.dv-l body .cx{--cxa:var(--cc)!important}.dv-l body .xk,.dv-l body .xk *{font-variant-numeric:tabular-nums}
/* คำตอบ */
.dv-l body :is(.opts button,.choices button,.ckq button,.xk-c,.cq .os button){border:1.5px solid var(--line);border-radius:14px;background:#fff;padding:12px 15px;transition:background .15s,border-color .15s}
.dv-l body :is(.opts button,.choices button,.ckq button,.xk-c):hover:not(:disabled):not(.ok):not(.ng){border-color:color-mix(in srgb,var(--cc) 55%,#fff);background:var(--tint)}
.dv-l body :is(.opts button.ok,.choices button.ok,.ckq button.ok){border-color:var(--ok);background:var(--ok-soft)}.dv-l body :is(.opts button.ng,.choices button.ng,.ckq button.ng){border-color:var(--bad);background:var(--bad-soft)}
.dv-l body .rci.ok{background:var(--ok-soft,#DCF2E7)!important}.dv-l body .rci.no{background:var(--bad-soft,#FBE0E1)!important}
.dv-l body .xk-pick[aria-pressed=true],.dv-l body .xk-pick.on,.dv-l body .xk-pick[aria-checked=true]{background:var(--tint)!important;box-shadow:0 0 0 2px var(--cc)}
/* Tutor */
.dv-l body .bubble{border:0;border-radius:6px 18px 18px 18px;background:var(--tint);padding:15px 18px}
.dv-l body .av{background:var(--cc)!important}
.dv-l body aside.index button{border-color:transparent;border-radius:14px}.dv-l body aside.index button[aria-current=true]{border-color:transparent;background:#fff;box-shadow:var(--el)}
.dv-l body .chcards button,.dv-l body a.chcard{border:0;border-radius:18px;background:#F5F7FB;box-shadow:none;transition:background .18s}.dv-l body .chcards button:hover{background:var(--tint)}
.dv-l body .phead,.dv-l body .pfoot{border-color:#EDF1F7}
/* ไฮไลต์คำ: ขีดใต้นุ่ม อ่านต่อเนื่อง */
.dv-l body mark.hk{background:linear-gradient(#FFE79A,#FFE79A) center/100% 86% no-repeat;border-radius:0;padding:0 .1em;margin:0 .03em;-webkit-box-decoration-break:clone;box-decoration-break:clone}
/* แผนที่ */
.dv-l body .seg,.dv-l body .mode{border-color:transparent;background:#E9EEF6;border-radius:14px;padding:4px}.dv-l body :is(.seg,.mode) button{border-radius:11px}
/* ฉากเปิดบทมีชื่ออยู่แล้ว ไม่ต้องมีป้ายชื่อทับซ้ำ */
.dv-cov .cine-title{display:none!important}
.dv-l body .player a.chcard b,.dv-l body a.chcard .n{color:var(--cc)}
.dv-l body .nx *{color:#fff!important}.dv-l body .eb{line-height:1.6;margin-bottom:2px}.dv-l body h1{line-height:1.35}
/* หน้ามืด: ดู · Boss · Sim */
html.dv-n:root{--bg:#071026!important;--panel:#0E1D3F!important;--line:#1E3260!important;--bg1:#071026!important;--bg2:#123263!important}
.dv-n body{background:radial-gradient(90% 60% at 15% 0,#12396B 0,transparent 60%),#071026!important}
@media(prefers-reduced-motion:reduce){.dv *{transition-duration:.01ms!important}}`;
addEventListener('scene',e=>{const t=e.detail&&e.detail.s;R.classList.toggle('dv-cov',!!(t&&(t.cover||/^บท /.test(t.title||''))));},true);
const s=D.createElement("style");s.id="dvskin";s.textContent=T;
/* ต้องอยู่ท้ายสุดของ head เพื่อชนะสไตล์ที่หน้าใส่เพิ่มภายหลัง */
const put=()=>(D.head||R).appendChild(s);put();D.addEventListener("DOMContentLoaded",put);addEventListener("load",put);
})();
