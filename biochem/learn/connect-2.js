/* ∞ It all connected — shared Explore topic: knowledge map + step-by-step causal story
   CX.render(el, D, {accent, href(id)})
   D = {title, sub, map:[[[label,id],...],...], steps:[{f, go:[[id,label],...], src, why}], aha} */
(function(){
  var CSS=`
.cx{--cxa:var(--cx,#6a4fb3);--cxt:color-mix(in srgb,var(--cxa) 78%,currentColor);--cxs:color-mix(in srgb,var(--cxa) 9%,transparent);--cxl:color-mix(in srgb,currentColor 14%,transparent);display:grid;gap:16px;max-width:820px;margin:0 auto;padding:4px 0 8px;line-height:1.65;text-align:left}
.cx *{box-sizing:border-box}
.cx-h{display:flex;gap:14px;align-items:center}
.cx-n{flex:0 0 auto;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;font-size:26px;font-weight:700;color:var(--cxt);background:var(--cxs);border:1.5px solid var(--cxa)}
.cx-e{display:block;font-size:13px;font-weight:600;letter-spacing:.04em;color:var(--cxt)}
.cx-h h2{margin:2px 0 0;font-size:clamp(20px,3.4vw,26px);line-height:1.35;font-weight:700}
.cx-sub{margin:0;font-size:15px;opacity:.8}
.cx-map{display:grid;gap:10px;border:1px solid var(--cxl);border-radius:16px;padding:14px 16px;background:var(--cxs)}
.cx-k{font-size:13px;font-weight:600;color:var(--cxt)}
.cx-map ol{margin:0;padding:0;list-style:none;display:grid;gap:10px}
.cx-map li{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.cx-map a{font-size:14px;font-weight:500;color:inherit;text-decoration:none;border:1px solid var(--cxl);border-radius:999px;padding:4px 12px;white-space:normal}
.cx-map a:hover{border-color:var(--cxa);color:var(--cxt)}
.cx-map i{font-style:normal;opacity:.55}
.cx-prog{display:flex;align-items:center;gap:10px;font-size:13px;font-weight:600;color:var(--cxt)}
.cx-bar{flex:1;height:6px;border-radius:99px;background:var(--cxl);overflow:hidden}
.cx-bar i{display:block;height:100%;width:0;background:var(--cxa);border-radius:inherit;transition:width .35s ease}
.cx-story{margin:0;padding:0;list-style:none;display:grid}
.cx-step{display:grid;grid-template-columns:24px minmax(0,1fr);gap:12px;position:relative;padding-bottom:16px}
.cx-step:not(:last-child)::after{content:"";position:absolute;left:11px;top:28px;bottom:2px;width:2px;background:var(--cxl)}
.cx-dot{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-size:12px;font-weight:700;color:var(--cxt);background:var(--cxs);border:2px solid var(--cxa);margin-top:6px}
.cx-body{display:grid;gap:6px;border:1px solid var(--cxl);border-radius:14px;padding:12px 14px;min-width:0}
.cx-f{margin:0;font-size:16px;font-weight:500;overflow-wrap:anywhere}
.cx-meta{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.cx-meta a{font-size:13px;font-weight:600;color:var(--cxt);background:var(--cxs);border-radius:999px;padding:2px 10px;text-decoration:none}
.cx-meta a:hover{text-decoration:underline}
.cx-src{font-size:12.5px;opacity:.78}
.cx-why{margin:0;font-size:14px;color:var(--cxt)}
.cx-step.cx-last .cx-why{display:none}
.cx-aha{border:1.5px solid var(--cxa);background:var(--cxs);border-radius:16px;padding:16px 18px;font-size:16.5px;line-height:1.75}
.cx-aha>b:first-child{font-size:20px;color:var(--cxt);margin-right:4px}
.cx-btns{display:flex;flex-wrap:wrap;gap:8px}
.cx-btn{font:inherit;font-size:15px;font-weight:600;cursor:pointer;border-radius:999px;padding:10px 20px;min-height:44px;border:1.5px solid var(--cxa);background:color-mix(in srgb,var(--cxa) 88%,#000);color:#fff}
.cx-btn.gh{background:transparent;color:var(--cxt);border-color:var(--cxl)}
.cx-btn:disabled{opacity:.4;cursor:default}
.cx-btn:focus-visible,.cx a:focus-visible{outline:2px solid var(--cxa);outline-offset:2px}
@media (prefers-reduced-motion:no-preference){.cx-step.cx-in,.cx-aha.cx-in{animation:cxpop .45s cubic-bezier(.2,.8,.2,1.15)}}
@keyframes cxpop{from{opacity:0;transform:translateY(8px) scale(.985)}to{opacity:1;transform:none}}
@media (max-width:480px){.cx-map{padding:12px}.cx-body{padding:11px 12px}.cx-f{font-size:15.5px}}
`;
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function addCss(){if(document.getElementById('cx-css'))return;var s=document.createElement('style');s.id='cx-css';s.textContent=CSS;document.head.appendChild(s)}
  function render(el,D,o){
    o=o||{};addCss();var href=o.href||function(id){return '#'+id};
    var lk=function(id,label){return '<a href="'+href(id)+'">'+esc(label)+'</a>'};
    var n=D.steps.length;
    var h='<div class="cx"'+(o.accent?' style="--cx:'+o.accent+'"':'')+'>'+
      '<header class="cx-h"><span class="cx-n" aria-hidden="true">∞</span><div><span class="cx-e">It all connected</span><h2>'+D.title+'</h2></div></header>'+
      '<p class="cx-sub">'+(D.sub||'กด "ต่อไป" ทีละขั้น แต่ละขั้นเป็นเหตุให้เกิดขั้นถัดไป ลองทายก่อนกดว่าขั้นต่อไปคืออะไร')+'</p>'+
      '<section class="cx-map" aria-label="แผนที่ความรู้"><span class="cx-k">แผนที่ความรู้ · ทั้งบทเชื่อมกันอย่างไร</span><ol>'+
      D.map.map(function(ch){return '<li>'+ch.map(function(x){return lk(x[1],x[0])}).join('<i aria-hidden="true">→</i>')+'</li>'}).join('')+'</ol></section>'+
      '<div class="cx-prog" aria-live="polite"><span class="cx-pt"></span><span class="cx-bar"><i></i></span></div>'+
      '<ol class="cx-story">'+D.steps.map(function(s,i){
        return '<li class="cx-step'+(i===n-1?' cx-last':'')+'"'+(i?' hidden':'')+'><span class="cx-dot" aria-hidden="true">'+(i+1)+'</span><div class="cx-body"><p class="cx-f">'+s.f+'</p>'+
          '<div class="cx-meta">'+(s.go||[]).map(function(g){return lk(g[0],'→ '+g[1])}).join('')+(s.src?'<span class="cx-src">'+esc(s.src)+'</span>':'')+'</div>'+
          (s.why?'<p class="cx-why">เพราะฉะนั้น… '+s.why+'</p>':'')+'</div></li>'}).join('')+'</ol>'+
      '<div class="cx-ask" hidden></div><div class="cx-aha" hidden><b>อ๋อ!</b> <span>'+D.aha+'</span></div>'+
      '<div class="cx-btns"><button type="button" class="cx-btn" data-cx="next">ต่อไป</button><button type="button" class="cx-btn gh" data-cx="all">ดูทั้งหมด</button><button type="button" class="cx-btn gh" data-cx="reset">เริ่มใหม่</button>'+(o.after||'')+'</div></div>';
    el.innerHTML=h;
    var root=el.querySelector('.cx'),steps=[].slice.call(root.querySelectorAll('.cx-step')),aha=root.querySelector('.cx-aha'),
        nb=root.querySelector('[data-cx=next]'),pt=root.querySelector('.cx-pt'),bar=root.querySelector('.cx-bar i'),shown=1;
    function upd(anim){
      steps.forEach(function(s,i){var on=i<shown;if(on&&s.hidden&&anim){s.classList.remove('cx-in');void s.offsetWidth;s.classList.add('cx-in')}s.hidden=!on});
      var done=shown>n;if(done&&aha.hidden&&anim){aha.classList.remove('cx-in');void aha.offsetWidth;aha.classList.add('cx-in')}aha.hidden=!done;
      var k=Math.min(shown,n);pt.textContent=done?'ครบ '+n+' ขั้น':'ขั้น '+k+' / '+n;bar.style.width=(done?100:k/n*100)+'%';
      nb.disabled=done;nb.textContent=shown===n?'สรุป อ๋อ!':'ต่อไป';
    }
    function into(t){if(!t||!t.scrollIntoView)return;var r=t.getBoundingClientRect();if(r.bottom>innerHeight-20||r.top<0)try{t.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}}
    root.addEventListener('click',function(e){var b=e.target.closest('[data-cx]');if(!b)return;var a=b.getAttribute('data-cx');
      if(a==='next'){var q=root.querySelector('.cx-ask'),adv=function(){q.hidden=true;q.innerHTML='';nb.hidden=false;shown=Math.min(n+1,shown+1);upd(true);into(shown>n?nb:steps[shown-1])};
        if(!window.RC||shown>=n){adv();return}
        var it=D.steps[shown],prev=D.steps[shown-1],pool=D.steps.slice(shown+1).concat(D.steps.slice(0,Math.max(0,shown-1))).map(function(s){return s.f});
        nb.hidden=true;q.hidden=false;RC.ask(q,{q:'แล้วอะไรเกิดต่อ'+(prev.why?' · '+prev.why:''),o:[it.f].concat(RC.shuffle(pool.slice(0,3)).slice(0,2)),c:o.c||''},{k:'ทายขั้น '+(shown+1)+' / '+n,quick:1},function(r){setTimeout(adv,r==='ok'?400:1200)});into(q);}
      else if(a==='all'){root.querySelector('.cx-ask').hidden=true;nb.hidden=false;shown=n+1;upd(true);into(aha);}
      else if(a==='reset'){root.querySelector('.cx-ask').hidden=true;nb.hidden=false;shown=1;upd(false);into(root);}
    });
    upd(false);
  }
  window.CX={render:render};
  function auto(){[].forEach.call(document.querySelectorAll('[data-cxs]'),function(el){var D=window.CXD&&window.CXD[el.getAttribute('data-cxs')];if(!D||el.firstChild)return;
    var pre=el.getAttribute('data-cx-pre')||'';render(el,D,{accent:el.getAttribute('data-cx-accent'),href:function(id){return '#'+pre+id},after:el.getAttribute('data-cx-after')||''})})}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',auto);else auto();
})();
