/* ★ สรุปกันตาย v3 — layout of the Genbio Lab hub: group jump chips, colour-coded type tags,
   numbered foldable group cards (traps in red), ✓ per item, hide-answers self-test.
   CRAM.render(el, D, {accent, key})  ·  D = {g:[{t, i:[[tag, cue, answerHTML, src], …]}, …]}
   auto-renders every <div data-crs="sNN" data-cr-accent="#…"> */
(function(){
  var GC=['#2F62AE','#0F766E','#6B4FA0','#9A5B12','#2E7D4F','#B03A6A','#3D5A80'];
  var TG={n:'นิยาม',m:'กลไก/ลำดับ',c:'เปรียบเทียบ',f:'ตัวเลข/สูตร',d:'ยา/ประยุกต์',x:'ระวัง'};
  var CSS=`
.kt{--a:#8B4A2B;--a2:color-mix(in srgb,var(--a) 10%,#fff);--at:color-mix(in srgb,var(--a) 78%,#000);--ink:#2A2118;--muted:#6B5E52;--line:#E6DDD1;--sunk:#F3ECE2;--ok:#1C8F61;--bad:#C9343A;--bad2:#FBE0E1;
  max-width:860px;margin:0 auto;padding:4px 0 10px;text-align:left;line-height:1.55;color:var(--ink)}
.kt *{box-sizing:border-box}
.kt-h{display:flex;gap:14px;align-items:center;margin-bottom:4px}
.kt-star{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font-size:21px;color:#fff;background:var(--a)}
.kt-e{display:block;font-size:13px;font-weight:600;color:var(--at)}
.kt-h h2{margin:2px 0 0;font-size:clamp(20px,3.4vw,25px);line-height:1.3;font-weight:700;color:var(--ink)}
.kt-s{color:var(--muted);font-size:14px;margin:6px 0 12px}
.kt-bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:10px}
.kt-btn{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;min-height:40px;padding:8px 16px;border-radius:12px;border:1.5px solid var(--line);background:#fff;font-weight:600;font-size:14.5px;color:var(--ink)}
.kt-btn[aria-pressed=true]{background:var(--a);border-color:var(--a);color:#fff}
.kt-btn:focus-visible,.kt-nav button:focus-visible,.kt-gh:focus-visible,.kt-c:focus-visible,.kt-t:focus-visible{outline:2px solid var(--a);outline-offset:2px}
.kt-n{margin-left:auto;font-size:14px;font-weight:600;color:var(--muted)}
.kt-prog{height:6px;border-radius:99px;background:var(--sunk);overflow:hidden;margin:0 0 12px}
.kt-prog i{display:block;height:100%;width:0;background:var(--ok);border-radius:inherit;transition:width .3s}
.kt-nav{display:flex;gap:6px;overflow-x:auto;padding:2px 0 8px;margin-bottom:4px;scrollbar-width:none;width:0;min-width:100%}
.kt-nav::-webkit-scrollbar{display:none}
.kt-nav button{flex:none;border:1px solid var(--line);background:#fff;color:var(--ink);border-radius:999px;padding:6px 12px;font:inherit;font-size:13px;cursor:pointer;white-space:nowrap}
.kt-nav button{--gc:var(--a)}.kt-nav button b{color:color-mix(in srgb,var(--gc) 80%,#000);margin-right:4px}
.kt-nav button.x{--gc:var(--bad)}
.kt-nav button{border-color:color-mix(in srgb,var(--gc) 35%,var(--line))}
.kt-leg{display:flex;flex-wrap:wrap;gap:6px 10px;font-size:12px;color:var(--muted);margin:2px 0 4px;align-items:center}
.kt-grp{--gc:var(--a);--gt:color-mix(in srgb,var(--gc) 80%,#000);margin-top:14px;border:1px solid color-mix(in srgb,var(--gc) 30%,var(--line));border-left:5px solid var(--gc);border-radius:14px;overflow:hidden;scroll-margin-top:70px;background:#fff}
.kt-gh{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:10px;width:100%;background:color-mix(in srgb,var(--gc) 11%,#fff);padding:11px 14px;cursor:pointer;color:var(--ink)}
.kt-gh .no{flex:none;width:26px;height:26px;border-radius:50%;background:var(--gc);color:#fff;font-size:13px;font-weight:700;display:grid;place-items:center}
.kt-gh .tt{flex:1;min-width:0;font-weight:700;font-size:16px;color:var(--gt)}
.kt-gh .ct{flex:none;font-size:12.5px;color:var(--muted)}
.kt-gh .ar{flex:none;transition:transform .2s;color:var(--muted)}
.kt-grp.fold .kt-gh .ar{transform:rotate(-90deg)}
.kt-grp.fold .kt-l{display:none}
.kt-grp.x{--gc:var(--bad)}
.kt-l{list-style:none;margin:0;padding:0 14px}
.kt-i{display:flex;gap:10px;align-items:flex-start;padding:10px 0;border-bottom:1px dashed var(--line)}
.kt-i:last-child{border-bottom:0}
.kt-t{flex:1;min-width:0;overflow-wrap:anywhere}
.kt-q{display:block;font-size:15px;font-weight:700}
.kt-a{display:block;font-size:15px;color:var(--ink);margin-top:2px}
.kt-a b{color:var(--gt)}
.kt-p{display:block;font-size:12px;color:var(--muted);margin-top:2px}
.kt-c{flex:none;width:40px;height:40px;border-radius:50%;border:1.5px solid var(--line);background:#fff;color:#B8AC9F;font-size:17px;cursor:pointer;display:grid;place-items:center;padding:0}
.kt-i.ok .kt-c{background:var(--ok);border-color:var(--ok);color:#fff}
.kt-i.ok .kt-q{color:var(--muted)}
.kt-ph{display:none}
.kt.hide .kt-t{cursor:pointer}
.kt.hide .kt-i:not(.open) .kt-a{display:none}
.kt.hide .kt-i:not(.open) .kt-ph{display:block;margin-top:4px;padding:6px 10px;border-radius:8px;background:var(--sunk);color:var(--muted);font-size:13px}
.kt .tg{display:inline-block;font-size:11.5px;font-weight:600;padding:1px 7px;border-radius:6px;margin-right:6px;vertical-align:1px}
.kt .tg.n{background:#E3EEF3;color:#1F5670}.kt .tg.m{background:#F3E7DF;color:#7A3F22}.kt .tg.d{background:#DCF2E7;color:#14704B}
.kt .tg.c{background:#ECE7F6;color:#553D8F}.kt .tg.f{background:#FDF0D9;color:#8A5200}.kt .tg.x{background:#FBE0E1;color:#A82A30}
.kt-foot{margin:14px 0 0;font-size:12.5px;color:var(--muted)}
@media (max-width:480px){.kt-l{padding:0 12px}.kt-q,.kt-a{font-size:14.5px}.kt-gh .tt{font-size:15px}}
`;
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  var LS={get:function(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
  function addCss(){if(document.getElementById('kt-css'))return;var s=document.createElement('style');s.id='kt-css';s.textContent=CSS;document.head.appendChild(s)}
  function render(el,D,o){
    o=o||{};addCss();var K='bio-kt3-'+(o.key||'x');
    var ok=LS.get(K)||{},fold=LS.get(K+'-fold')||{},hide=LS.get(K+'-hide')==null?true:!!LS.get(K+'-hide'),n=0,used={};
    D.g.forEach(function(g){g.i.forEach(function(x){used[x[0]]=1})});
    var isX=function(g){return g.i.every(function(x){return x[0]==='x'})};
    var nav=D.g.map(function(g,gi){return '<button type="button" data-gj="'+gi+'"'+(isX(g)?' class="x"':' style="--gc:'+GC[gi%GC.length]+'"')+'><b>'+(isX(g)?'!':gi+1)+'</b>'+esc(g.t.replace(/^⚠\s*/,''))+'</button>'}).join('');
    var body=D.g.map(function(g,gi){var x=isX(g);
      return '<div class="kt-grp'+(x?' x':'')+(fold[gi]?' fold':'')+'" data-g="'+gi+'" role="group"'+(x?'':' style="--gc:'+GC[gi%GC.length]+'"')+'><button type="button" class="kt-gh" aria-expanded="'+!fold[gi]+'"><span class="no">'+(x?'!':gi+1)+'</span><span class="tt">'+esc(g.t.replace(/^⚠\s*/,''))+'</span><span class="ct">'+g.i.length+' ข้อ</span><span class="ar" aria-hidden="true">▾</span></button><ul class="kt-l">'+
        g.i.map(function(it){n++;var id=esc(g.t+'|'+it[1]);
          return '<li class="kt-i'+(ok[id]?' ok':'')+'" data-i="'+id+'"><div class="kt-t" tabindex="0"><span class="kt-q"><span class="tg '+it[0]+'">'+(TG[it[0]]||'')+'</span>'+esc(it[1])+'</span><span class="kt-a">'+it[2]+'</span><span class="kt-ph">แตะเพื่อดูคำตอบ</span>'+(it[3]?'<small class="kt-p">'+esc(it[3])+'</small>':'')+'</div><button type="button" class="kt-c" aria-label="จำได้แล้ว" aria-pressed="'+!!ok[id]+'">✓</button></li>'}).join('')+'</ul></div>'}).join('');
    el.innerHTML='<aside class="kt'+(hide?' hide':'')+'" aria-label="สรุปกันตาย"'+(o.accent?' style="--a:'+o.accent+'"':'')+'>'+
      '<header class="kt-h"><span class="kt-star" aria-hidden="true">★</span><div><span class="kt-e">ก่อนสอบ · อ่าน 15 นาที</span><h2>สรุปกันตาย</h2></div></header>'+
      '<p class="kt-s">จุดที่ชีทเน้นและข้อสอบในแอปถามบ่อย · แตะ ✓ ข้อที่จำได้ · กดหัวกลุ่มเพื่อพับ/กาง</p>'+
      '<div class="kt-bar"><button type="button" class="kt-btn" data-k="hide"></button><button type="button" class="kt-btn" data-k="todo" aria-pressed="false">เฉพาะที่ยังไม่ได้</button><button type="button" class="kt-btn" data-k="reset">ล้าง ✓</button><span class="kt-n" aria-live="polite"></span></div>'+
      '<div class="kt-prog"><i></i></div>'+
      '<div class="kt-nav" role="navigation" aria-label="กลุ่ม">'+nav+'</div>'+
      '<div class="kt-leg"><span>ป้ายประเภท:</span>'+Object.keys(TG).filter(function(t){return used[t]}).map(function(t){return '<span class="tg '+t+'">'+TG[t]+'</span>'}).join('')+'</div>'+
      body+'<p class="kt-foot">คัดจากชีทและคลังข้อสอบของบทนี้ เป็นจุดที่ออกบ่อย ไม่ใช่ข้อสอบจริง</p></aside>';
    var root=el.querySelector('.kt'),items=[].slice.call(root.querySelectorAll('.kt-i')),todo=false;
    function q(s){return root.querySelector(s)}
    function sync(){root.classList.toggle('hide',hide);var hb=q('[data-k=hide]');hb.textContent=hide?'แสดงคำตอบทั้งหมด':'ซ่อนคำตอบ (ทดสอบตัวเอง)';hb.setAttribute('aria-pressed',String(hide));
      var c=items.filter(function(x){return x.classList.contains('ok')}).length;q('.kt-n').textContent='จำได้ '+c+' / '+n;q('.kt-prog i').style.width=(n?c/n*100:0)+'%';
      items.forEach(function(x){x.hidden=todo&&x.classList.contains('ok')});
      [].forEach.call(root.querySelectorAll('.kt-grp'),function(g){g.hidden=todo&&!g.querySelector('.kt-i:not([hidden])')})}
    root.addEventListener('click',function(e){
      var nj=e.target.closest('[data-gj]');if(nj){var s=root.querySelector('.kt-grp[data-g="'+nj.getAttribute('data-gj')+'"]');if(s){if(s.classList.contains('fold')){s.classList.remove('fold');delete fold[s.getAttribute('data-g')];LS.set(K+'-fold',fold);s.querySelector('.kt-gh').setAttribute('aria-expanded','true')}try{s.scrollIntoView({behavior:'smooth',block:'start'})}catch(_){s.scrollIntoView()}}return}
      var gh=e.target.closest('.kt-gh');if(gh){var g=gh.parentNode,f=g.classList.toggle('fold');if(f)fold[g.getAttribute('data-g')]=1;else delete fold[g.getAttribute('data-g')];LS.set(K+'-fold',fold);gh.setAttribute('aria-expanded',String(!f));return}
      var b=e.target.closest('[data-k]');
      if(b){var k=b.getAttribute('data-k');
        if(k==='hide'){hide=!hide;LS.set(K+'-hide',hide);items.forEach(function(x){x.classList.remove('open')})}
        else if(k==='todo'){todo=!todo;b.setAttribute('aria-pressed',String(todo))}
        else if(k==='reset'){ok={};LS.set(K,ok);items.forEach(function(x){x.classList.remove('ok');x.querySelector('.kt-c').setAttribute('aria-pressed','false')})}
        sync();return}
      var li=e.target.closest('.kt-i');if(!li)return;
      if(e.target.closest('.kt-c')){var id=li.getAttribute('data-i'),on=!li.classList.contains('ok');li.classList.toggle('ok',on);li.querySelector('.kt-c').setAttribute('aria-pressed',String(on));if(on)ok[id]=1;else delete ok[id];LS.set(K,ok);sync();return}
      if(hide&&e.target.closest('.kt-t'))li.classList.toggle('open');
    });
    root.addEventListener('keydown',function(e){var t=e.target.closest('.kt-t');if(t&&hide&&(e.key==='Enter'||e.key===' ')){e.preventDefault();t.parentNode.classList.toggle('open')}});
    sync();
  }
  window.CRAM={render:render};
  function auto(){[].forEach.call(document.querySelectorAll('[data-crs]'),function(el){var k=el.getAttribute('data-crs'),D=window.CRD&&window.CRD[k];if(!D||el.firstChild)return;render(el,D,{accent:el.getAttribute('data-cr-accent'),key:k})})}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',auto);else auto();
})();
