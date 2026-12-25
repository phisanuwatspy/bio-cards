/* ★ สรุปกันตาย renderer v2 (colour-coded groups) · KTR.render(el, data, {accent, key})
   data = {g:[[groupTitle, [[cue, answer(html), slide, star?], ...]], ...]} */
(function(){
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
  const set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
  /* group colours: text colour ≥ 4.5:1 on white and on its own tint */
  const PAL=[["#1D5FA8","#E8F0FA"],["#8A5A00","#FBF1DC"],["#A8342C","#FBE8E6"],["#6B3FA8","#F1EAFA"],["#1E6B3A","#E5F4EA"],["#0F6470","#E2F3F5"]];
  function css(){
    if(document.getElementById("ktcss2"))return;
    const st=document.createElement("style");st.id="ktcss2";st.textContent=`
.ktw{--ka:#1F6F6B;padding:4px 0 8px;max-width:820px;margin:0 auto}
.ktw .kt-top{display:flex;gap:12px;align-items:center;margin-bottom:6px}
.ktw .kt-star{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font-size:22px;color:#fff;background:var(--ka)}
.ktw .kt-h3{font-size:22px;margin:0;font-weight:700;line-height:1.3}
.ktw .kt-s{color:var(--muted,#4F5E5C);font-size:14px;margin:4px 0 12px;line-height:1.55}
.ktw .kt-toc{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}
.ktw .kt-toc a{font-size:13px;font-weight:600;text-decoration:none;padding:4px 10px;border-radius:999px;color:var(--gc);background:var(--gt);border:1px solid color-mix(in srgb,var(--gc) 35%,transparent)}
.ktw .kt-bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:6px;position:sticky;top:0;z-index:2;background:var(--bg,#F3F7F6);padding:6px 0}
.ktw .kt-btn{min-height:40px;padding:6px 14px;border-radius:12px;border:1px solid var(--line,#D3E0DD);background:var(--surface,#fff);font:inherit;font-size:14px;color:inherit;cursor:pointer}
.ktw .kt-btn[aria-pressed="true"]{background:var(--ka);border-color:var(--ka);color:#fff}
.ktw .kt-n{margin-left:auto;font-size:14px;color:var(--muted,#4F5E5C)}
.ktw .kt-grp{margin:16px 0 0;border-radius:16px;border:1.5px solid color-mix(in srgb,var(--gc) 40%,transparent);background:var(--surface,#fff);overflow:hidden;scroll-margin-top:60px}
.ktw .kt-gh{display:flex;align-items:center;gap:10px;padding:10px 14px;background:var(--gt);border-bottom:1.5px solid color-mix(in srgb,var(--gc) 40%,transparent)}
.ktw .kt-gn{flex:none;width:30px;height:30px;border-radius:9px;display:grid;place-items:center;background:var(--gc);color:#fff;font-weight:700;font-size:15px}
.ktw .kt-g{margin:0;font-size:17px;font-weight:700;color:var(--gc);line-height:1.35;flex:1;min-width:0}
.ktw .kt-gc{flex:none;font-size:13px;font-weight:600;color:var(--gc)}
.ktw .kt-l{list-style:none;margin:0;padding:0 14px}
.ktw .kt-i{display:flex;gap:10px;align-items:flex-start;padding:11px 0 11px 10px;border-bottom:1px dashed var(--line,#D3E0DD);border-left:3px solid var(--gc);margin:8px 0}
.ktw .kt-i:last-child{border-bottom:0}
.ktw .kt-t{flex:1;min-width:0;line-height:1.6}
.ktw .kt-q{display:block;font-size:15.5px;font-weight:700;color:var(--gc)}
.ktw .kt-q .kt-hint{display:inline-block;margin-left:6px;font-size:12px;font-weight:600;color:#5A4300;background:#FFF1C2;border-radius:6px;padding:1px 6px;vertical-align:1px}
.ktw .kt-a{display:block;font-size:15px;color:var(--ink,#1C2A29);overflow-wrap:anywhere}
.ktw .kt-a b{color:var(--gc)}
.ktw .kt-p{display:block;font-size:12px;color:var(--muted,#4F5E5C);margin-top:2px}
.ktw .kt-c{flex:none;width:40px;height:40px;border-radius:50%;border:1.5px solid var(--line,#D3E0DD);background:var(--surface,#fff);color:var(--muted,#4F5E5C);font-size:17px;cursor:pointer}
.ktw .kt-i.ok .kt-c{background:var(--gc);border-color:var(--gc);color:#fff}
.ktw .kt-i.ok .kt-q{opacity:.75}
.ktw.hide .kt-t{cursor:pointer}
.ktw .kt-ph{display:none}
.ktw.hide .kt-i:not(.open) .kt-a{display:none}
.ktw.hide .kt-i:not(.open) .kt-ph{display:block;margin-top:4px;padding:6px 10px;border-radius:8px;background:var(--gt);color:var(--gc);font-size:13px;font-weight:600}`;
    document.head.appendChild(st);
  }
  function render(el,D,o){
    css();o=o||{};const K=o.key||"kt";
    let ok={};try{ok=JSON.parse(get(K)||"{}")}catch(e){}
    let hide=get(K+"-h")!=="0",n=0;
    const col=gi=>PAL[gi%PAL.length];
    const toc=D.g.map(([gt],gi)=>`<a href="#" data-g="${gi}" style="--gc:${col(gi)[0]};--gt:${col(gi)[1]}">${gi+1} · ${esc(gt)}</a>`).join("");
    const body=D.g.map(([gt,arr],gi)=>{const [c,t]=col(gi);const ids=[];
      const lis=arr.map(([q,a,p,star])=>{const id=n++;ids.push(id);
        return `<li class="kt-i${ok[id]?" ok":""}" data-i="${id}"><div class="kt-t"><b class="kt-q">${esc(q)}${star?'<span class="kt-hint">⭐ ข้อเขียน</span>':""}</b><span class="kt-a">${a}</span><span class="kt-ph">แตะเพื่อดูคำตอบ</span><small class="kt-p">${esc(p)}</small></div><button type="button" class="kt-c" aria-label="จำได้แล้ว" aria-pressed="${!!ok[id]}">✓</button></li>`}).join("");
      return `<section class="kt-grp" data-g="${gi}" data-ids="${ids.join(",")}" style="--gc:${c};--gt:${t}"><div class="kt-gh"><span class="kt-gn">${gi+1}</span><h4 class="kt-g">${esc(gt)}</h4><span class="kt-gc"></span></div><ul class="kt-l">${lis}</ul></section>`}).join("");
    const w=document.createElement("div");w.className="ktw";if(o.accent)w.style.setProperty("--ka",o.accent);
    w.innerHTML=`<div class="kt-top"><span class="kt-star">★</span><div><h3 class="kt-h3">สรุปกันตาย</h3></div></div><p class="kt-s">จุดที่น่าจะออกสอบ แบ่งสีตามหัวข้อ · ⭐ ข้อเขียน = จุดที่เคยออก/แนวข้อเขียน · กด ✓ ข้อที่จำได้แล้ว</p><nav class="kt-toc">${toc}</nav><div class="kt-bar"><button type="button" class="kt-btn kt-hb"></button><button type="button" class="kt-btn kt-rb">ล้าง ✓</button><span class="kt-n"></span></div>${body}`;
    el.innerHTML="";el.appendChild(w);
    const $=s=>w.querySelector(s),$$=s=>[...w.querySelectorAll(s)];
    const sync=()=>{w.classList.toggle("hide",hide);$(".kt-hb").textContent=hide?"แสดงคำตอบทั้งหมด":"ซ่อนคำตอบ (ทดสอบตัวเอง)";$(".kt-hb").setAttribute("aria-pressed",String(hide));
      $(".kt-n").textContent=`จำได้ ${Object.keys(ok).filter(k=>ok[k]).length} / ${n}`;
      $$(".kt-grp").forEach(g=>{const ids=g.dataset.ids.split(",");g.querySelector(".kt-gc").textContent=`${ids.filter(i=>ok[i]).length}/${ids.length}`;});};
    sync();
    w.addEventListener("click",e=>{
      const tl=e.target.closest(".kt-toc a");if(tl){e.preventDefault();w.querySelector(`.kt-grp[data-g="${tl.dataset.g}"]`).scrollIntoView({behavior:"smooth",block:"start"});return;}
      if(e.target.closest(".kt-hb")){hide=!hide;set(K+"-h",hide?"1":"0");$$(".kt-i.open").forEach(x=>x.classList.remove("open"));sync();return;}
      if(e.target.closest(".kt-rb")){ok={};set(K,"{}");$$(".kt-i").forEach(x=>{x.classList.remove("ok");x.querySelector(".kt-c").setAttribute("aria-pressed","false")});sync();return;}
      const li=e.target.closest(".kt-i");if(!li)return;
      if(e.target.closest(".kt-c")){const i=li.dataset.i;ok[i]=!ok[i];if(!ok[i])delete ok[i];set(K,JSON.stringify(ok));li.classList.toggle("ok",!!ok[i]);li.querySelector(".kt-c").setAttribute("aria-pressed",String(!!ok[i]));sync();return;}
      if(hide&&e.target.closest(".kt-t"))li.classList.toggle("open");
    });
  }
  window.KTR={render};
})();
