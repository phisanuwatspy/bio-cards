/* ★ สรุปกันตาย v7 — card per topic (tinted header, numbered circle), coloured type tags, keyword highlights, large ✓: thin colour rule per topic group, coloured dot jump links, muted type tags,
   colour type tags, jump chips, hide-answers self-test, ✓ per item.
   CRAM.render(el, D, {accent, key, pre})       D = {g:[{t, ic, i:[[tag, cue, answerHTML, src], …]}, …]}
   CRAM.renderAll(el, [{id,no,title,color,D}], {pre})   combined page: chapter banners → groups
   ✓ ids are "group|cue" and keys are <pre><chapter>, so ticks are shared between the two views. */
(function(){
  var GC=['#2F62AE','#0F766E','#7A4FB0','#A35A10','#2E7D4F','#B03A6A','#3D5A80','#8A6A0A'];
  var TG={n:'นิยาม',m:'กลไก/ลำดับ',c:'เปรียบเทียบ',f:'ตัวเลข/สูตร',d:'ยา/ประยุกต์',x:'ระวัง'};
  var CSS=`
.kt{--a:#283E73;--ink:#1F2430;--muted:#6E6A66;--line:#E7E2DC;--ok:#1C8F61;--bad:#C9343A;
  max-width:900px;margin:0 auto;padding:2px 0 8px;text-align:left;line-height:1.6;color:var(--ink)}
.kt *{box-sizing:border-box}
.kt-h{margin-bottom:2px}
.kt-e{display:block;font-size:14px;font-weight:600;color:var(--muted)}
.kt-h h2{margin:2px 0 0;font-size:clamp(24px,3.6vw,30px);line-height:1.3;font-weight:700;color:var(--ink)}
.kt-s{color:var(--muted);font-size:15px;margin:4px 0 14px}
.kt-bar{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;margin-bottom:8px}
.kt-btn{all:unset;box-sizing:border-box;cursor:pointer;min-height:38px;display:inline-flex;align-items:center;padding:4px 14px;border-radius:999px;border:1px solid var(--line);background:#fff;font-weight:600;font-size:15px;color:var(--ink)}
.kt-btn[aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:#fff}
.kt-btn:focus-visible,.kt-nav button:focus-visible,.kt-gh:focus-visible,.kt-c:focus-visible,.kt-t:focus-visible{outline:2px solid var(--a);outline-offset:2px;border-radius:8px}
.kt-n{margin-left:auto;font-size:15px;font-weight:600;color:var(--muted);font-variant-numeric:tabular-nums}
.kt-prog{height:4px;border-radius:99px;background:var(--line);overflow:hidden;margin:0 0 14px}
.kt-prog i{display:block;height:100%;width:0;background:var(--ok);transition:width .3s}
.kt-nav{display:flex;gap:6px;overflow-x:auto;padding:2px 0 10px;scrollbar-width:none;width:0;min-width:100%}
.kt-nav::-webkit-scrollbar{display:none}
.kt-nav button{--gc:var(--a);all:unset;flex:none;cursor:pointer;display:inline-flex;align-items:center;gap:7px;padding:5px 12px 5px 6px;border-radius:999px;border:1px solid var(--line);background:#fff;font-size:14px;font-weight:600;color:var(--ink);white-space:nowrap}
.kt-nav button b{display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:var(--gc);color:#fff;font-size:12px}
.kt-nav button.x{--gc:var(--bad)}
.kt-leg{display:none}
.kt-grp{--gc:var(--a);--gt:color-mix(in srgb,var(--gc) 82%,#000);margin-top:16px;border:1px solid var(--line);border-radius:18px;overflow:hidden;background:#fff;scroll-margin-top:70px}
.kt-gh{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:14px;width:100%;padding:14px 20px;cursor:pointer;background:color-mix(in srgb,var(--gc) 9%,#fff)}
.kt-gh .no{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:var(--gc);color:#fff;font-size:16px;font-weight:700}
.kt-gh .ic{display:none}
.kt-gh .tt{flex:1;min-width:0;font-weight:700;font-size:21px;line-height:1.35;color:var(--ink)}
.kt-gh .ct{flex:none;font-size:15px;color:var(--muted);font-variant-numeric:tabular-nums}
.kt-gh .ar{flex:none;color:var(--muted);font-size:12px;transition:transform .2s}
.kt-grp.fold .kt-gh .ar{transform:rotate(-90deg)}
.kt-grp.fold .kt-l{display:none}
.kt-grp.x{--gc:var(--bad)}
.kt-l{list-style:none;margin:0;padding:0 20px}
.kt-i{display:flex;gap:14px;align-items:center;padding:14px 0;border-bottom:1px dashed var(--line)}
.kt-i:last-child{border-bottom:0}
.kt-t{flex:1;min-width:0;overflow-wrap:anywhere}
.kt-q{display:block;font-size:18.5px;font-weight:700;color:var(--ink)}
.kt-a{display:block;font-size:18.5px;color:var(--ink);margin-top:4px}
.kt-a b{color:var(--gt);font-weight:700}
.kt-p{display:block;font-size:14px!important;color:var(--muted);margin-top:4px}
.kt-c{flex:none;width:52px;height:52px;border-radius:50%;border:1.5px solid var(--line);background:#fff;color:#8A847D;font-size:22px;cursor:pointer;display:grid;place-items:center;padding:0;transition:background .15s,border-color .15s}
.kt-c:hover{border-color:var(--ok);color:var(--ok)}
.kt-i.ok .kt-c{background:var(--ok);border-color:var(--ok);color:#fff}
.kt-i.ok .kt-q{color:var(--muted)}
.kt-ph{display:none}
.kt.hide .kt-t{cursor:pointer}
.kt.hide .kt-i:not(.open) .kt-a{display:none}
.kt.hide .kt-i:not(.open) .kt-ph{display:block;margin-top:4px;color:var(--muted);font-size:15px}
.kt .tg{display:inline-block;font-size:13px;font-weight:600;padding:1px 8px;border-radius:6px;margin-right:8px;vertical-align:2px}
.kt .tg.n{background:#E3EEF3;color:#1F5670}.kt .tg.m{background:#F3E7DF;color:#7A3F22}.kt .tg.d{background:#DCF2E7;color:#14704B}
.kt .tg.c{background:#ECE7F6;color:#553D8F}.kt .tg.f{background:#FDF0D9;color:#8A5200}.kt .tg.x{background:#FBE0E1;color:#A82A30}
.kt mark.hk{padding:1px 4px;border-radius:5px}
.kt .kt-p .hk-src,.kt .kt-p span{font-size:inherit!important;opacity:1!important;color:inherit!important}
.kt-foot{margin:18px 0 0;font-size:13.5px;color:var(--muted)}
.kt-ch{--cc:var(--a);margin-top:30px}
.kt-cb{display:flex;align-items:baseline;gap:10px;padding-bottom:6px;border-bottom:1px solid var(--line)}
.kt-cb .cn{font-weight:700;color:var(--cc)}
.kt-cb .cx{flex:1;min-width:0}.kt-cb .cx small{display:none}.kt-cb .cx b{font-size:17px}
.kt-cb .cp{font-size:12.5px;color:var(--muted)}.kt-cb .cp i{display:none}
.kt-chips{display:flex;gap:6px;overflow-x:auto;padding:2px 0 8px;scrollbar-width:none;width:0;min-width:100%}
.kt-chips button{all:unset;cursor:pointer;flex:none;font-size:13px;font-weight:600;color:var(--muted);white-space:nowrap}
@media (max-width:480px){.kt-gh{padding:12px 14px;gap:10px}.kt-l{padding:0 14px}.kt-q,.kt-a{font-size:17px}.kt-gh .tt{font-size:18.5px}.kt-gh .no{width:32px;height:32px;font-size:15px}.kt-c{width:44px;height:44px;font-size:19px}}
`;
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  var LS={get:function(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
  function addCss(){if(document.getElementById('kt7-css'))return;var s=document.createElement('style');s.id='kt7-css';s.textContent=CSS;document.head.appendChild(s)}
  function isX(g){return g.i.every(function(x){return x[0]==='x'})}
  function gcol(g,gi){return isX(g)?'':' style="--gc:'+(g.c||GC[gi%GC.length])+'"'}
  function navHtml(D,pfx){return D.g.map(function(g,gi){return '<button type="button" data-gj="'+pfx+gi+'"'+(isX(g)?' class="x"':gcol(g,gi))+'><b>'+(isX(g)?'!':gi+1)+'</b>'+esc(g.t.replace(/^⚠\s*/,''))+'</button>'}).join('')}
  function groupsHtml(D,ok,fold,pfx,used){
    return D.g.map(function(g,gi){var x=isX(g);g.i.forEach(function(it){if(used)used[it[0]]=1});
      return '<div class="kt-grp'+(x?' x':'')+(fold[gi]?' fold':'')+'" data-g="'+pfx+gi+'" data-gi="'+gi+'" role="group"'+gcol(g,gi)+'><button type="button" class="kt-gh" aria-expanded="'+!fold[gi]+'"><span class="no">'+(x?'!':gi+1)+'</span>'+(g.ic?'<span class="ic" aria-hidden="true">'+g.ic+'</span>':'')+'<span class="tt">'+esc(g.t.replace(/^⚠\s*/,''))+'</span><span class="ct" data-gc></span><span class="ar" aria-hidden="true">▾</span></button><ul class="kt-l">'+
        g.i.map(function(it){var id=esc(g.t+'|'+it[1]);
          return '<li class="kt-i'+(ok[id]?' ok':'')+'" data-i="'+id+'"><div class="kt-t" tabindex="0"><span class="kt-q"><span class="tg '+it[0]+'">'+(TG[it[0]]||'')+'</span>'+esc(it[1])+'</span><span class="kt-a">'+it[2]+'</span><span class="kt-ph">แตะเพื่อดูคำตอบ</span>'+(it[3]?'<span class="kt-p">'+esc(it[3])+'</span>':'')+'</div><button type="button" class="kt-c" aria-label="จำได้แล้ว" aria-pressed="'+!!ok[id]+'"><svg width="44%" height="44%" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 12.5 9.5 18 20 6"/></svg></button></li>'}).join('')+'</ul></div>'}).join('')}
  function legend(used){return '<div class="kt-leg"><span>ป้ายประเภท:</span>'+Object.keys(TG).filter(function(t){return used[t]}).map(function(t){return '<span class="tg '+t+'">'+TG[t]+'</span>'}).join('')+'</div>'}
  /* shared behaviour for one root holding one or many chapters ("units") */
  function wire(root,units,hideKey){
    var hide=LS.get(hideKey)==null?true:!!LS.get(hideKey),todo=false;
    function q(s){return root.querySelector(s)}
    function unitOf(el){var c=el.closest('[data-unit]');return units[c?+c.getAttribute('data-unit'):0]}
    function sync(){root.classList.toggle('hide',hide);var hb=q('[data-k=hide]');hb.textContent=hide?'แสดงคำตอบทั้งหมด':'ซ่อนคำตอบ (ทดสอบตัวเอง)';hb.setAttribute('aria-pressed',String(hide));
      var all=[].slice.call(root.querySelectorAll('.kt-i')),c=all.filter(function(x){return x.classList.contains('ok')}).length;
      q('.kt-n').textContent='จำได้ '+c+' / '+all.length;q('.kt-prog i').style.width=(all.length?c/all.length*100:0)+'%';
      all.forEach(function(x){x.hidden=todo&&x.classList.contains('ok')});
      [].forEach.call(root.querySelectorAll('.kt-grp'),function(g){g.hidden=todo&&!g.querySelector('.kt-i:not([hidden])');
        var it=g.querySelectorAll('.kt-i'),k=g.querySelectorAll('.kt-i.ok').length;g.querySelector('[data-gc]').textContent=(k?'✓ '+k+'/':'')+it.length+' ข้อ'});
      [].forEach.call(root.querySelectorAll('[data-unit]'),function(u){var it=u.querySelectorAll('.kt-i'),k=u.querySelectorAll('.kt-i.ok').length,p=u.querySelector('.cp');
        if(p){p.firstChild.textContent='จำได้ '+k+'/'+it.length;p.querySelector('s').style.width=(it.length?k/it.length*100:0)+'%'}})}
    root.addEventListener('click',function(e){
      var cj=e.target.closest('[data-cj]');if(cj){var c=root.querySelector('[data-unit="'+cj.getAttribute('data-cj')+'"]');if(c){try{c.scrollIntoView({behavior:'smooth',block:'start'})}catch(_){c.scrollIntoView()}}return}
      var nj=e.target.closest('[data-gj]');if(nj){var s=root.querySelector('.kt-grp[data-g="'+nj.getAttribute('data-gj')+'"]');if(s){var U=unitOf(s);if(s.classList.contains('fold')){s.classList.remove('fold');delete U.fold[s.getAttribute('data-gi')];LS.set(U.K+'-fold',U.fold);s.querySelector('.kt-gh').setAttribute('aria-expanded','true')}try{s.scrollIntoView({behavior:'smooth',block:'start'})}catch(_){s.scrollIntoView()}}return}
      var gh=e.target.closest('.kt-gh');if(gh){var g=gh.parentNode,U2=unitOf(g),f=g.classList.toggle('fold');if(f)U2.fold[g.getAttribute('data-gi')]=1;else delete U2.fold[g.getAttribute('data-gi')];LS.set(U2.K+'-fold',U2.fold);gh.setAttribute('aria-expanded',String(!f));return}
      var b=e.target.closest('[data-k]');
      if(b){var k=b.getAttribute('data-k');
        if(k==='hide'){hide=!hide;LS.set(hideKey,hide);[].forEach.call(root.querySelectorAll('.kt-i'),function(x){x.classList.remove('open')})}
        else if(k==='todo'){todo=!todo;b.setAttribute('aria-pressed',String(todo))}
        else if(k==='reset'){units.forEach(function(U){U.ok={};LS.set(U.K,U.ok)});[].forEach.call(root.querySelectorAll('.kt-i'),function(x){x.classList.remove('ok');x.querySelector('.kt-c').setAttribute('aria-pressed','false')})}
        sync();return}
      var li=e.target.closest('.kt-i');if(!li)return;
      if(e.target.closest('.kt-c')){var U3=unitOf(li),id=li.getAttribute('data-i'),on=!li.classList.contains('ok');li.classList.toggle('ok',on);li.querySelector('.kt-c').setAttribute('aria-pressed',String(on));if(on)U3.ok[id]=1;else delete U3.ok[id];LS.set(U3.K,U3.ok);sync();return}
      if(hide&&e.target.closest('.kt-t'))li.classList.toggle('open');
    });
    root.addEventListener('keydown',function(e){var t=e.target.closest('.kt-t');if(t&&hide&&(e.key==='Enter'||e.key===' ')){e.preventDefault();t.parentNode.classList.toggle('open')}});
    sync();
  }
  var BAR='<div class="kt-bar"><button type="button" class="kt-btn" data-k="hide"></button><button type="button" class="kt-btn" data-k="todo" aria-pressed="false">เฉพาะที่ยังไม่ได้</button><button type="button" class="kt-btn" data-k="reset">ล้าง ✓</button><span class="kt-n" aria-live="polite"></span></div><div class="kt-prog"><i></i></div>';
  function render(el,D,o){
    o=o||{};addCss();var pre=o.pre||'dcity-kt1-',K=pre+(o.key||'x');
    var U={K:K,ok:LS.get(K)||{},fold:LS.get(K+'-fold')||{}},used={};
    var body=groupsHtml(D,U.ok,U.fold,'',used);
    el.innerHTML='<div class="kt" role="region" aria-label="สรุปกันตาย"'+(o.accent?' style="--a:'+o.accent+'"':'')+'>'+
      '<header class="kt-h"><span class="kt-e">★ ก่อนสอบ · อ่าน 15 นาที</span><h2>สรุปกันตาย</h2></header>'+
      '<p class="kt-s">แตะ ✓ ข้อที่จำได้ · แตะชื่อหัวข้อเพื่อพับ/กาง</p>'+BAR+
      '<div class="kt-nav" role="navigation" aria-label="หัวข้อ">'+navHtml(D,'')+'</div>'+legend(used)+
      '<div data-unit="0">'+body+'</div><p class="kt-foot">คัดจากชีทและคลังข้อสอบของบทนี้ เป็นจุดที่ออกบ่อย ไม่ใช่ข้อสอบจริง</p></div>';
    wire(el.querySelector('.kt'),[U],pre+'hide');
  }
  function renderAll(el,list,o){
    o=o||{};addCss();var pre=o.pre||'apm-kt4-',used={},units=[];
    var chips='<div class="kt-chips" role="navigation" aria-label="บท">'+list.map(function(c,ci){return '<button type="button" data-cj="'+ci+'" style="--cc:'+c.color+'"><b>'+esc(c.no)+'</b>'+esc(c.short||c.title)+'</button>'}).join('')+'</div>';
    var secs=list.map(function(c,ci){var K=pre+c.id,U={K:K,ok:LS.get(K)||{},fold:LS.get(K+'-fold')||{}};units.push(U);
      return '<section class="kt-ch" data-unit="'+ci+'" style="--cc:'+c.color+'" aria-label="บท '+esc(c.no)+'"><div class="kt-cb"><span class="cn">'+esc(c.no)+'</span><span class="cx"><small>บท '+esc(c.no)+' · '+c.D.g.length+' หัวข้อ</small><b>'+esc(c.title)+'</b></span><span class="cp">จำได้ 0/0<i><s></s></i></span></div>'+
        '<div class="kt-sub">'+'<div class="kt-nav" style="padding:0">'+navHtml(c.D,ci+'-')+'</div></div>'+groupsHtml(c.D,U.ok,U.fold,ci+'-',used)+'</section>'}).join('');
    el.innerHTML='<aside class="kt" aria-label="สรุปกันตาย รวม">'+
      '<header class="kt-h"><span class="kt-star" aria-hidden="true">★</span><div><span class="kt-e">'+esc(o.eyebrow||'ก่อนสอบ')+'</span><h2>'+esc(o.title||'สรุปกันตาย รวมทุกบท')+'</h2></div></header>'+
      '<p class="kt-s">แต่ละบทมีสีประจำบท · ในบทแยกหัวข้อด้วยสีแถบ · ✓ ที่ติ๊กตรงนี้จะขึ้นในหน้า Explore ของบทนั้นด้วย</p>'+BAR+chips+legend(used)+secs+
      '<p class="kt-foot">คัดจากชีทและคลังข้อสอบของแต่ละบท เป็นจุดที่ออกบ่อย ไม่ใช่ข้อสอบจริง</p></aside>';
    wire(el.querySelector('.kt'),units,pre+'hide');
  }
  window.CRAM={render:render,renderAll:renderAll,GC:GC};
  function auto(){[].forEach.call(document.querySelectorAll('[data-crs]'),function(el){var k=el.getAttribute('data-crs'),D=window.CRD&&window.CRD[k];if(!D||el.firstChild)return;render(el,D,{accent:el.getAttribute('data-cr-accent'),key:k})})}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',auto);else auto();
})();
