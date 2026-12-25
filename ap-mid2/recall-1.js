/* recall-1 · ระบบดึงความจำ (active recall) ใช้ร่วมทุกแท็บ · เปลี่ยนแอป = แก้ RC_PRE
   RC.ask(host,item,opt,cb)   item={q,o:[ถูก,ลวง,…],e?} เลือกตอบ | {q,a,e?} นึกเอง แล้วเทียบเฉลย · opt={hold: นึกก่อนเห็นตัวเลือก, k: ป้าย, next: ข้อความปุ่ม}
   RC.put(item,'ok'|'no'|'skip')  ผิด/ไม่แน่ใจ → เก็บไว้ถามซ้ำ 1 · 3 · 7 วัน   ·   RC.due() ข้อที่ครบกำหนด   ·   RC.cloze(el) ปิดคำตัวหนาให้นึก   ·   RC.tell(host,{t,pts}) เล่ากลับ */
(function(){
"use strict";
const PRE=window.RC_PRE||"apmg-",K=PRE+"rc",GAP=[1,3,7];
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const day=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5)};
const strip=t=>String(t).replace(/<[^>]+>/g,"");
const id=it=>{const s=(it.c||"")+"|"+strip(it.q);let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h^s.charCodeAt(i))>>>0;return h.toString(36)};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const all=()=>LS.get(K,{});
function xp(n){LS.set(K+"xp",(LS.get(K+"xp",0)||0)+n);try{parent.__xpRefresh&&parent.__xpRefresh()}catch(e){}}
function put(it,r){const db=all(),k=id(it),t=day(),old=db[k];
  const st=LS.get(K+"day",{});if(st.d!==t){st.d=t;st.n=0;st.ok=0}st.n++;if(r==="ok")st.ok++;LS.set(K+"day",st);
  if(r==="ok"){if(!old||old.due>t)return;const b=old.b+1;if(b>=GAP.length){delete db[k];LS.set(K+"done",(LS.get(K+"done",0)||0)+1)}else db[k]=Object.assign(old,{b,due:t+GAP[b]})}
  else db[k]={q:it.q,o:it.o,a:it.a,e:it.e||"",c:it.c||"",s:it.s||"",b:0,due:t+GAP[0],n:(old?old.n:0)+1};
  LS.set(K,db);}
const due=()=>{const t=day();return Object.values(all()).filter(x=>x.due<=t)};
const stat=()=>{const t=day(),v=Object.values(all()),d=LS.get(K+"day",{});return {all:v.length,due:v.filter(x=>x.due<=t).length,next:v.length?Math.min(...v.map(x=>x.due))-t:null,today:d.d===t?d.n:0,done:LS.get(K+"done",0)||0,xp:LS.get(K+"xp",0)||0}};
const CSS=`
.rc{display:grid;gap:10px;font-size:16px;line-height:1.55;text-align:left;color:var(--ink,#1B2333)}
.rc *{box-sizing:border-box}
.rc-k{font-size:13px;font-weight:700;color:color-mix(in srgb,var(--a,#1E2A5A) 85%,#000)}
.rc-q{margin:0;font-size:17px;font-weight:600;line-height:1.5;overflow-wrap:anywhere}
.rc-h{margin:0;font-size:14.5px;color:var(--muted,#5B6577)}
.rc-o{display:grid;gap:8px}
.rc button{font:inherit;cursor:pointer;min-height:44px;border-radius:12px;border:1.5px solid var(--line,#DCE1EA);background:#fff;color:inherit;padding:9px 14px;text-align:left;line-height:1.4;overflow-wrap:anywhere}
.rc button:hover:not(:disabled){border-color:var(--a,#1E2A5A)}
.rc button:focus-visible,.rc textarea:focus-visible,.rcz:focus-visible{outline:3px solid color-mix(in srgb,var(--a,#1E2A5A) 45%,#fff);outline-offset:2px}
.rc button:disabled{cursor:default}
.rc button.ok{border-color:var(--ok,#1E7F4F);background:var(--ok-soft,#E3F4EA)}
.rc button.ng{border-color:var(--bad,#B3352E);background:var(--bad-soft,#FBE7E5)}
.rc-b{display:flex;flex-wrap:wrap;gap:8px}
.rc-b button{text-align:center;font-weight:600}
.rc button.pri{background:var(--a,#1E2A5A);border-color:var(--a,#1E2A5A);color:#fff}
.rc button.un{border-style:dashed;color:var(--muted,#5B6577);font-weight:600}
.rc-a{border-radius:12px;padding:12px 14px;background:color-mix(in srgb,var(--a,#1E2A5A) 8%,#fff);border:1px solid color-mix(in srgb,var(--a,#1E2A5A) 25%,#fff)}
.rc-a ul{margin:4px 0 0;padding-left:20px}
.rc-v{font-weight:700}.rc-v.y{color:var(--ok,#1E7F4F)}.rc-v.n{color:var(--bad,#B3352E)}
.rc textarea{font:inherit;width:100%;min-height:88px;border:1.5px solid var(--line,#DCE1EA);border-radius:12px;padding:10px 12px;background:#fff;color:inherit;resize:vertical}
.rc-l{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.rc-l label{display:grid;grid-template-columns:24px minmax(0,1fr);gap:10px;align-items:start;border:1.5px solid var(--line,#DCE1EA);border-radius:12px;padding:10px 12px;cursor:pointer;background:#fff}
.rc-l input{width:20px;height:20px;margin:2px 0 0;accent-color:var(--a,#1E2A5A)}
.rc-l label:has(:checked){border-color:var(--ok,#1E7F4F);background:var(--ok-soft,#E3F4EA)}
.rcz{all:unset;box-sizing:border-box;display:inline;cursor:pointer;border-radius:7px;padding:1px 8px;color:transparent;background:color-mix(in srgb,var(--a,#1E2A5A) 16%,#fff);box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--a,#1E2A5A) 34%,#fff);-webkit-box-decoration-break:clone;box-decoration-break:clone;user-select:none;-webkit-user-select:none}
.rcz *{color:transparent!important;background:none!important;box-shadow:none!important}
.rcz.open{color:color-mix(in srgb,var(--a,#1E2A5A) 85%,#000);font-weight:700;background:color-mix(in srgb,var(--a,#1E2A5A) 9%,#fff);box-shadow:none;cursor:auto;user-select:auto;-webkit-user-select:auto}
.rcz.open *{color:inherit!important}
.rc-dark{color:#EEF1FF}.rc-dark .rc-k{color:#FFCF4A}.rc-dark .rc-h{color:#B9C3E6}
.rc-dark button{background:#141B3E;border-color:#3A4680;color:#EEF1FF}.rc-dark button.pri{background:#FFCF4A;border-color:#FFCF4A;color:#141A36}.rc-dark button.un{color:#C9D2F0}
.rc-dark .rc-a{background:#141B3E;border-color:#3A4680}.rc-dark .rc-v.y{color:#6FE0A8}.rc-dark .rc-v.n{color:#FF9C94}
@media (max-width:480px){.rc-q{font-size:16px}}
`;
function css(){if(document.getElementById("rc-css"))return;const s=document.createElement("style");s.id="rc-css";s.textContent=CSS;document.head.appendChild(s)}
function ask(host,it,opt,cb){css();opt=opt||{};const d=document.createElement("div");d.className="rc"+(opt.dark?" rc-dark":"");d.setAttribute("aria-live","polite");host.innerHTML="";host.appendChild(d);
  const head=`${opt.k?`<span class="rc-k">${opt.k}</span>`:""}<p class="rc-q">${it.q}</p>`,nx=opt.next||"ไปต่อ →";
  const end=r=>{put(it,r);if(opt.xp!==false&&r==="ok")xp(2);return r};
  const on=(s,f)=>d.querySelectorAll(s).forEach(b=>b.onclick=e=>{e.stopPropagation();f(b)});
  if(it.o){const ord=shuffle(it.o.map((_,i)=>i));
    const show=()=>{d.innerHTML=head+`<div class="rc-o">${ord.map(i=>`<button type="button" data-i="${i}">${it.o[i]}</button>`).join("")}<button type="button" class="un" data-i="-1">ไม่แน่ใจ ขอดูเฉลย</button></div>`;
      on("[data-i]",b=>{const i=+b.dataset.i,r=i===0?"ok":i<0?"skip":"no";d.querySelectorAll("[data-i]").forEach(x=>{x.disabled=true;if(x.dataset.i==="0")x.classList.add("ok");else if(x===b&&i>0)x.classList.add("ng")});const u=d.querySelector(".un");if(u)u.remove();end(r);
        if(opt.quick){cb&&cb(r);return}
        const v=document.createElement("div");v.style.cssText="display:grid;gap:10px";v.innerHTML=`<div><span class="rc-v ${r==="ok"?"y":"n"}">${r==="ok"?"ถูกต้อง":r==="no"?"ยังไม่ใช่ · เก็บไว้ถามอีกพรุ่งนี้":"เก็บไว้ถามอีกพรุ่งนี้"}</span>${it.e?` · ${it.e}`:""}</div><div class="rc-b"><button type="button" class="pri" data-n>${nx}</button></div>`;d.appendChild(v);on("[data-n]",()=>cb&&cb(r));const n=d.querySelector("[data-n]");n.focus({preventScroll:true})})};
    if(opt.hold&&!/ข้อใด|ข้อไหน|ใดต่อไปนี้|ใดผิด|ใดถูก/.test(strip(it.q))){d.innerHTML=head+`<p class="rc-h">นึกคำตอบในใจให้ได้ก่อน แล้วค่อยเปิดตัวเลือก</p><div class="rc-b"><button type="button" class="pri" data-s>นึกแล้ว แสดงตัวเลือก</button></div>`;on("[data-s]",show)}else show();
  }else{
    d.innerHTML=head+`<p class="rc-h">${opt.hint||"ตอบในใจหรือพูดออกมาก่อน แล้วค่อยเปิดเฉลย"}</p><div class="rc-b"><button type="button" class="pri" data-r="1">นึกออกแล้ว ดูเฉลย</button><button type="button" class="un" data-r="0">ไม่แน่ใจ</button></div>`;
    on("[data-r]",b=>{const sure=b.dataset.r==="1";opt.reveal&&opt.reveal();
      d.innerHTML=head+`<div class="rc-a">${it.a}${it.e?`<div class="rc-h" style="margin-top:4px">${it.e}</div>`:""}</div>${sure?`<div class="rc-b"><button type="button" class="pri" data-g="ok">ตรงกับที่นึก</button><button type="button" data-g="no">ยังไม่ตรง</button></div>`:`<div class="rc-b"><button type="button" class="pri" data-g="skip">${nx}</button></div>`}`;
      on("[data-g]",x=>{end(x.dataset.g);cb&&cb(x.dataset.g)});const f=d.querySelector("[data-g]");f&&f.focus({preventScroll:true})});
  }
  return d;}
/* ปิดคำตัวหนาในประโยคให้นึกก่อน แตะเพื่อเปิด */
function cloze(el){css();const n=strip(el.innerHTML).length;let c=0;el.querySelectorAll("b").forEach(b=>{if(b.closest(".rcz")||b.classList.contains("h")||!b.textContent.trim()||b.textContent.length>n*.7)return;const s=document.createElement("span");s.className="rcz";s.tabIndex=0;s.setAttribute("role","button");s.setAttribute("aria-label","คำที่ซ่อนไว้ แตะเพื่อเปิด");s.innerHTML=b.innerHTML;b.replaceWith(s);c++;
    const o=()=>{s.classList.add("open");s.removeAttribute("role");s.removeAttribute("aria-label");el.dispatchEvent(new CustomEvent("rcz",{bubbles:true}))};s.onclick=e=>{e.stopPropagation();o()};s.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();o()}}});return c;}
const openAll=el=>el.querySelectorAll(".rcz:not(.open)").forEach(s=>{s.classList.add("open");s.removeAttribute("role");s.removeAttribute("aria-label")});
/* เล่ากลับด้วยคำของตัวเอง แล้วติ๊กว่าพูดถึงข้อไหนแล้ว */
function tell(host,o,cb){css();const d=document.createElement("div");d.className="rc";host.innerHTML="";host.appendChild(d);
  d.innerHTML=`<span class="rc-k">เล่ากลับ · ไม่ดูเนื้อหา</span><p class="rc-q">${o.t}</p><p class="rc-h">พูดออกมาหรือพิมพ์สั้น ๆ เหมือนสอนเพื่อน แล้วค่อยเทียบว่าขาดอะไร</p><textarea aria-label="เล่าด้วยคำของตัวเอง" placeholder="พิมพ์ที่นี่ หรือพูดออกเสียงแล้วกดเทียบได้เลย"></textarea><div class="rc-b"><button type="button" class="pri" data-c>เทียบกับเฉลย</button></div>`;
  d.querySelector("[data-c]").onclick=()=>{const n=o.pts.length;const b=d.querySelector(".rc-b");b.outerHTML=`<p class="rc-h">ติ๊กเฉพาะข้อที่คุณเล่าได้เองจริง ๆ</p><ul class="rc-l">${o.pts.map((p,i)=>`<li><label><input type="checkbox" data-i="${i}"><span>${p}</span></label></li>`).join("")}</ul><div class="rc-b"><button type="button" class="pri" data-f>เสร็จแล้ว</button></div>`;
    d.querySelector("[data-f]").onclick=()=>{const ok=d.querySelectorAll("input:checked").length,good=ok>=Math.ceil(n*.7);put({q:"เล่ากลับ: "+o.t,a:`<ul>${o.pts.map(p=>`<li>${p}</li>`).join("")}</ul>`,c:o.c,s:o.s},good?"ok":"no");if(ok)xp(good?6:2);
      d.querySelectorAll("input").forEach(x=>x.disabled=true);d.querySelector("[data-f]").parentNode.innerHTML=`<span class="rc-v ${good?"y":"n"}">เล่าได้ ${ok}/${n} ${good?"· ดีมาก":"· เก็บหัวข้อนี้ไว้ให้เล่าใหม่พรุ่งนี้"}</span>`;cb&&cb(ok,n)}};
}
window.RC={ask,put,due,all,stat,cloze,openAll,tell,shuffle,strip,xp,id,css,GAP};
})();
