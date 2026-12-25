/* สรุปกันตาย renderer v2 · colour per group · KTR.render(el, data, {accent, key}) */
(function(){
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
  const set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
  function css(){
    if(document.getElementById("ktcss"))return;
    const st=document.createElement("style");st.id="ktcss";st.textContent=`
.ktw{--ka:#B85A2E;padding:4px 0 8px}
.ktw .kt-h3{font-size:20px;margin:0 0 4px;font-weight:700}
.ktw .kt-s{color:var(--muted,#5E4E40);font-size:14px;margin:0 0 12px;line-height:1.5}
.ktw .kt-bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:4px}
.ktw .kt-btn{min-height:40px;padding:6px 14px;border-radius:12px;border:1px solid var(--line,#DCCDB9);background:var(--surface,#FFFDF9);font:inherit;font-size:14px;color:inherit;cursor:pointer}
.ktw .kt-btn[aria-pressed="true"]{background:var(--ka);border-color:var(--ka);color:#fff}
.ktw .kt-n{margin-left:auto;font-size:14px;color:var(--muted,#5E4E40)}
.ktw .kt-toc{display:flex;gap:8px;overflow-x:auto;padding:4px 0 6px;margin:6px 0 2px;scrollbar-width:none}
.ktw .kt-toc::-webkit-scrollbar{display:none}
.ktw .kt-tc{flex:none;display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:4px 12px 4px 6px;border-radius:999px;border:1.5px solid var(--gc);background:color-mix(in srgb,var(--gc) 9%,#fff);color:var(--gc);font:inherit;font-size:14px;font-weight:600;cursor:pointer;white-space:nowrap}
.ktw .kt-tc i{font-style:normal;width:24px;height:24px;border-radius:50%;background:var(--gc);color:#fff;display:grid;place-items:center;font-size:13px}
.ktw .kt-sec{margin-top:16px;border-radius:14px;border:1px solid color-mix(in srgb,var(--gc) 28%,#fff);background:color-mix(in srgb,var(--gc) 4%,#fff);overflow:hidden;scroll-margin-top:80px}
.ktw .kt-g{display:flex;align-items:center;gap:10px;margin:0;padding:10px 14px;background:color-mix(in srgb,var(--gc) 13%,#fff);border-left:6px solid var(--gc);color:var(--gc);font-size:17px;font-weight:700;line-height:1.35}
.ktw .kt-g i{font-style:normal;flex:none;width:28px;height:28px;border-radius:50%;background:var(--gc);color:#fff;display:grid;place-items:center;font-size:14px}
.ktw .kt-g span{flex:1;min-width:0}
.ktw .kt-g small{flex:none;font-size:13px;font-weight:600;opacity:.85}
.ktw .kt-sec .kt-l{padding:2px 14px 4px}
.ktw .kt-l{list-style:none;margin:0;padding:0}
.ktw .kt-i{display:flex;gap:10px;align-items:flex-start;padding:10px 0;border-bottom:1px dashed var(--line,#DCCDB9)}
.ktw .kt-i:last-child{border-bottom:0}
.ktw .kt-t{flex:1;min-width:0;line-height:1.55}
.ktw .kt-q{display:block;font-size:15px}
.ktw .kt-a{display:block;font-size:15px;color:var(--ink,#2A2420);overflow-wrap:anywhere}
.ktw .kt-a b{color:var(--gc,var(--ka))}
.ktw .kt-i{border-left:3px solid color-mix(in srgb,var(--gc) 45%,#fff);padding-left:10px;margin-left:-4px}
.ktw .kt-i.ok .kt-c{background:var(--ok,#3E6B2A)}
.ktw .kt-p{display:block;font-size:12px;color:var(--muted,#5E4E40);margin-top:2px}
.ktw .kt-c{flex:none;width:40px;height:40px;border-radius:50%;border:1.5px solid var(--line,#DCCDB9);background:var(--surface,#FFFDF9);color:var(--muted,#5E4E40);font-size:17px;cursor:pointer}
.ktw .kt-i.ok .kt-c{background:var(--ok,#3E6B2A);border-color:var(--ok,#3E6B2A);color:#fff}
.ktw .kt-i.ok .kt-q{color:var(--muted,#5E4E40)}
.ktw.hide .kt-t{cursor:pointer}
.ktw .kt-ph{display:none}
.ktw.hide .kt-i:not(.open) .kt-a{display:none}
.ktw.hide .kt-i:not(.open) .kt-ph{display:block;margin-top:4px;padding:6px 10px;border-radius:8px;background:var(--sunk,#EFE6D8);color:var(--muted,#5E4E40);font-size:13px}`;
    document.head.appendChild(st);
  }
  const PAL=["#B23A2B","#256558","#3D6AA8","#7E5600","#7A52B3","#4D6618","#A3365F","#6B4A2E"];
  function render(el,D,o){
    css();o=o||{};const K=o.key||"kt";
    let ok={};try{ok=JSON.parse(get(K)||"{}")}catch(e){}
    let hide=get(K+"-h")!=="0",n=0;
    const toc=`<div class="kt-toc" role="list">${D.g.map(([gt],gi)=>`<button type="button" class="kt-tc" data-go="${gi}" style="--gc:${PAL[gi%PAL.length]}"><i>${gi+1}</i>${esc(gt)}</button>`).join("")}</div>`;
    const body=toc+D.g.map(([gt,arr],gi)=>`<section class="kt-sec" data-g="${gi}" style="--gc:${PAL[gi%PAL.length]}"><h4 class="kt-g"><i>${gi+1}</i><span>${esc(gt)}</span><small>${arr.length} ข้อ</small></h4><ul class="kt-l">${arr.map(([q,a,p])=>{const id=n++;
      return `<li class="kt-i${ok[id]?" ok":""}" data-i="${id}"><div class="kt-t"><b class="kt-q">${esc(q)}</b><span class="kt-a">${a}</span><span class="kt-ph">แตะเพื่อดูคำตอบ</span><small class="kt-p">${esc(p)}</small></div><button type="button" class="kt-c" aria-label="จำได้แล้ว" aria-pressed="${!!ok[id]}">✓</button></li>`}).join("")}</ul></section>`).join("");
    const w=document.createElement("div");w.className="ktw";if(o.accent)w.style.setProperty("--ka",o.accent);
    w.innerHTML=`<h3 class="kt-h3">สรุปกันตาย</h3><p class="kt-s">จุดที่น่าจะออกสอบ · คัดจากจุดที่สไลด์ย้ำ กล่อง ⚠ และบทสรุปรวม · กด ✓ ข้อที่จำได้แล้ว</p><div class="kt-bar"><button type="button" class="kt-btn kt-hb"></button><button type="button" class="kt-btn kt-rb">ล้าง ✓</button><span class="kt-n"></span></div>${body}`;
    el.innerHTML="";el.appendChild(w);
    const $=s=>w.querySelector(s),$$=s=>[...w.querySelectorAll(s)];
    const sync=()=>{w.classList.toggle("hide",hide);$(".kt-hb").textContent=hide?"แสดงคำตอบทั้งหมด":"ซ่อนคำตอบ (ทดสอบตัวเอง)";$(".kt-hb").setAttribute("aria-pressed",String(hide));
      $(".kt-n").textContent=`จำได้ ${Object.keys(ok).filter(k=>ok[k]).length} / ${n}`;};
    sync();
    w.addEventListener("click",e=>{
      const tc=e.target.closest(".kt-tc");if(tc){const s=w.querySelector(`.kt-sec[data-g="${tc.dataset.go}"]`);if(s)s.scrollIntoView({behavior:"smooth",block:"start"});return;}
      if(e.target.closest(".kt-hb")){hide=!hide;set(K+"-h",hide?"1":"0");$$(".kt-i.open").forEach(x=>x.classList.remove("open"));sync();return;}
      if(e.target.closest(".kt-rb")){ok={};set(K,"{}");$$(".kt-i").forEach(x=>{x.classList.remove("ok");x.querySelector(".kt-c").setAttribute("aria-pressed","false")});sync();return;}
      const li=e.target.closest(".kt-i");if(!li)return;
      if(e.target.closest(".kt-c")){const i=li.dataset.i;ok[i]=!ok[i];if(!ok[i])delete ok[i];set(K,JSON.stringify(ok));li.classList.toggle("ok",!!ok[i]);li.querySelector(".kt-c").setAttribute("aria-pressed",String(!!ok[i]));sync();return;}
      if(hide&&e.target.closest(".kt-t"))li.classList.toggle("open");
    });
  }
  window.KTR={render};
})();
