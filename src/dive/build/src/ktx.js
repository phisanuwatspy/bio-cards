/* คำตอบสั้นใน "สรุปกันตาย": 1 บรรทัด = 1 เรื่อง แทนการคั่นด้วยจุด · ใช้ร่วมกับกล่องนำ คำอธิบายข้อสอบ และการ์ดทวน */
(function(){
const M=__MAP__;
const nm=t=>String(t).replace(/⭐(#[\d–-]+)?/g,"").replace(/\s+/g,"");
/* แยกเฉพาะจุดที่คั่นคนละเรื่อง ไม่แตะจุดในวงเล็บและเครื่องหมายคูณ */
const cut=s=>{const o=[];let d=0,b=0,tg=0;for(let i=0;i<s.length;i++){const c=s[i];if(c==="<")tg=1;else if(c===">")tg=0;if(tg)continue;if("([".includes(c))d++;else if(")]".includes(c))d=Math.max(0,d-1);else if(!d&&s.startsWith(" · ",i)&&!/^(log|ln|√)/.test(s.slice(i+3).replace(/<[^>]+>/g,""))){o.push(s.slice(b,i));b=i+3;i+=2;}}o.push(s.slice(b));return o.map(x=>x.trim()).filter(Boolean);};
const lines=s=>{const L=cut(s);const m=/^(ผิด|ถูก): ?(.+)$/.exec(L[0]||"");if(m&&L.length>1)L.splice(0,1,m[1],m[2]);return L;};
const row=l=>{const m=/^([^:<]{0,40}[^:<\s]): (.+)$/.exec(l);return m?`<i>${m[1]}</i> ${m[2]}`:l;};
const html=L=>L.map(l=>`<span class="kl">${row(l)}</span>`).join("");
window.KTX={lines,html,find:(q,a)=>M[nm(q)+"|"+nm(a)]};
const CSS=`.kls{display:grid;gap:3px;margin-top:6px}.kls .kl{display:block;position:relative;padding-left:18px;line-height:1.6}.kls .kl::before{content:"";position:absolute;left:3px;top:.68em;width:6px;height:6px;border-radius:50%;background:var(--gc,var(--cc,#52607A));opacity:.75}
.kls .kl i{font-style:normal;font-weight:700;color:#0F1B2D}.kls .kl i::after{content:":"}.kls b,.kls mark{font-weight:inherit!important;color:inherit!important;background:none!important;padding:0!important;margin:0!important}
.kt-how{display:grid;gap:2px;margin:-6px 0 14px;padding:10px 14px;border-radius:12px;background:#fff;border:1px solid #E3E8F0;font-size:14.5px;color:#33415C;line-height:1.6}.kt-how b{color:#0F1B2D}
.kbr{display:block;height:.3em}`;
const D=document,st=D.createElement("style");st.textContent=CSS;(D.head||D.documentElement).appendChild(st);
const SEL=".xk-why,.cx-f,.ix>*>:last-child,.ixb>*>:last-child";
function brk(e){const w=D.createTreeWalker(e,4),N=[];let n,d=0;while(n=w.nextNode())N.push(n);N.forEach(n=>{if(n.parentElement.closest("small,.src,.hk-src,button,i,svg")){return;}const s=n.nodeValue,f=D.createDocumentFragment();let b=0,hit=0;for(let i=0;i<s.length;i++){const c=s[i];if("([".includes(c))d++;else if(")]".includes(c))d=Math.max(0,d-1);else if(!d&&s.startsWith(" · ",i)&&!/^(log|ln|√|สไลด์|หน้า )/.test(s.slice(i+3))){f.append(s.slice(b,i));const k=D.createElement("span");k.className="kbr";f.append(k);b=i+3;i+=2;hit=1;}}if(hit){f.append(s.slice(b));n.replaceWith(f);}});}
function run(){
 D.querySelectorAll(".kt-a:not([data-kl])").forEach(a=>{a.dataset.kl=1;const q=a.parentElement.querySelector(".kt-q"),tg=q&&q.querySelector(".tg");const cue=q?[...q.childNodes].filter(x=>x!==tg).map(x=>x.textContent).join(""):"";
  const h=a.innerHTML.replace(/<\/?(b|strong|mark)\b[^>]*>/g,"");let L=M[nm(cue)+"|"+nm(a.textContent)];if(L){L=L.slice();if(L[0][0]==="#"){const t=L.shift().slice(1);[...q.childNodes].forEach(x=>x!==tg&&x.remove());q.append(t);}}else L=lines(h);
  if(L.length>1){a.classList.add("kls");a.innerHTML=html(L);}else if(L[0]&&L[0]!==h.trim())a.textContent=L[0];});
 D.querySelectorAll(".kt").forEach(k=>{if(k.querySelector(".kt-how"))return;const h=k.querySelector(".kt-bar");if(!h)return;const p=D.createElement("div");p.className="kt-how";p.innerHTML="<span><b>1 บรรทัด</b> = 1 เรื่องที่ต้องจำ</span><span><b>ตัวสี</b> = คำสำคัญในประโยคนั้น</span>";h.before(p);const c=k.querySelector(".kt-a b");if(c)p.lastChild.firstChild.style.color=getComputedStyle(c).color;});
 D.querySelectorAll(SEL).forEach(e=>{if(e.dataset.kl===e.textContent.length+"")return;brk(e);if(e.closest(".ix,.ixb")){const w=D.createTreeWalker(e,4);let n;while(n=w.nextNode())if(n.data.includes(" · "))n.data=n.data.replace(/ · /g,", ");}e.dataset.kl=e.textContent.length;});
 D.querySelectorAll("iframe[title]").forEach(f=>{f.setAttribute("aria-label",f.title);f.removeAttribute("title");});
}
let t=0;const go=()=>{if(!t)t=setTimeout(()=>{t=0;run();},0);};
const on=()=>{run();new MutationObserver(go).observe(D.body,{childList:true,subtree:true});};D.body?on():D.addEventListener("DOMContentLoaded",on);
})();
