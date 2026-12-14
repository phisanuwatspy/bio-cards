/* ★ สรุปกันตาย v4 — colour-coded topic groups (solid colour header, icon, per-group ✓ progress),
   colour type tags, jump chips, hide-answers self-test, ✓ per item.
   CRAM.render(el, D, {accent, key, pre})       D = {g:[{t, ic, i:[[tag, cue, answerHTML, src], …]}, …]}
   CRAM.renderAll(el, [{id,no,title,color,D}], {pre})   combined page: chapter banners → groups
   ✓ ids are "group|cue" and keys are <pre><chapter>, so ticks are shared between the two views. */
(function(){
  var GC=['#2F62AE','#0F766E','#7A4FB0','#A35A10','#2E7D4F','#B03A6A','#3D5A80','#8A6A0A'];
  var TG={n:'นิยาม',m:'กลไก/ลำดับ',c:'เปรียบเทียบ',f:'ตัวเลข/สูตร',d:'ยา/ประยุกต์',x:'ระวัง'};
  var CSS=`
.kt{--a:#283E73;--at:color-mix(in srgb,var(--a) 80%,#000);--ink:#1B2535;--muted:#5D6B80;--line:#DCE3EE;--sunk:#EEF2F8;--ok:#1C8F61;--bad:#C9343A;
  max-width:880px;margin:0 auto;padding:4px 0 10px;text-align:left;line-height:1.55;color:var(--ink)}
.kt *{box-sizing:border-box}
.kt-h{display:flex;gap:14px;align-items:center;margin-bottom:4px}
.kt-star{flex:none;width:46px;height:46px;border-radius:14px;display:grid;place-items:center;font-size:22px;color:#fff;background:linear-gradient(135deg,var(--a),color-mix(in srgb,var(--a) 60%,#E0A100))}
.kt-e{display:block;font-size:13px;font-weight:600;color:var(--at)}
.kt-h h2{margin:2px 0 0;font-size:clamp(21px,3.4vw,26px);line-height:1.3;font-weight:700;color:var(--ink)}
.kt-s{color:var(--muted);font-size:14px;margin:6px 0 12px}
.kt-bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:10px}
.kt-btn{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;min-height:40px;padding:8px 15px;border-radius:12px;border:1.5px solid var(--line);background:#fff;font-weight:600;font-size:14.5px;color:var(--ink)}
.kt-btn[aria-pressed=true]{background:var(--a);border-color:var(--a);color:#fff}
.kt-btn:focus-visible,.kt-nav button:focus-visible,.kt-gh:focus-visible,.kt-c:focus-visible,.kt-t:focus-visible{outline:2px solid var(--a);outline-offset:2px}
.kt-n{margin-left:auto;font-size:14px;font-weight:600;color:var(--muted)}
.kt-prog{height:7px;border-radius:99px;background:var(--sunk);overflow:hidden;margin:0 0 12px}
.kt-prog i{display:block;height:100%;width:0;background:var(--ok);border-radius:inherit;transition:width .3s}
.kt-nav{display:flex;gap:6px;overflow-x:auto;padding:2px 0 8px;margin-bottom:4px;scrollbar-width:none;width:0;min-width:100%}
.kt-nav::-webkit-scrollbar{display:none}
.kt-nav button{--gc:var(--a);flex:none;display:inline-flex;align-items:center;gap:6px;border:1.5px solid color-mix(in srgb,var(--gc) 40%,#fff);background:color-mix(in srgb,var(--gc) 9%,#fff);color:color-mix(in srgb,var(--gc) 82%,#000);border-radius:999px;padding:6px 12px 6px 6px;font:inherit;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap}
.kt-nav button b{display:grid;place-items:center;min-width:22px;height:22px;padding:0 5px;border-radius:999px;background:var(--gc);color:#fff;font-size:12px}
.kt-nav button.x{--gc:var(--bad)}
.kt-leg{display:flex;flex-wrap:wrap;gap:6px 10px;font-size:12px;color:var(--muted);margin:2px 0 4px;align-items:center}
.kt-grp{--gc:var(--a);--gt:color-mix(in srgb,var(--gc) 82%,#000);margin-top:14px;border:1.5px solid color-mix(in srgb,var(--gc) 35%,var(--line));border-radius:16px;overflow:hidden;scroll-margin-top:70px;background:#fff;box-shadow:0 10px 24px -20px color-mix(in srgb,var(--gc) 80%,#000)}
.kt-gh{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:10px;width:100%;padding:11px 14px;cursor:pointer;color:#fff;
  background:linear-gradient(100deg,var(--gc),color-mix(in srgb,var(--gc) 78%,#000))}
.kt-gh .no{flex:none;width:30px;height:30px;border-radius:10px;background:#fff;color:var(--gt);font-size:14px;font-weight:700;display:grid;place-items:center}
.kt-gh .ic{flex:none;font-size:18px;line-height:1}
.kt-gh .tt{flex:1;min-width:0;font-weight:700;font-size:16.5px;line-height:1.35}
.kt-gh .ct{flex:none;font-size:12.5px;font-weight:600;padding:2px 9px;border-radius:999px;background:rgba(255,255,255,.2);white-space:nowrap}
.kt-gh .ar{flex:none;transition:transform .2s;opacity:.9}
.kt-grp.fold .kt-gh .ar{transform:rotate(-90deg)}
.kt-grp.fold .kt-l{display:none}
.kt-grp.x{--gc:var(--bad)}
.kt-l{list-style:none;margin:0;padding:2px 14px;background:linear-gradient(180deg,color-mix(in srgb,var(--gc) 5%,#fff),#fff 60px)}
.kt-i{display:flex;gap:10px;align-items:flex-start;padding:10px 0;border-bottom:1px dashed var(--line)}
.kt-i:last-child{border-bottom:0}
.kt-t{flex:1;min-width:0;overflow-wrap:anywhere;padding-left:10px;border-left:3px solid color-mix(in srgb,var(--gc) 45%,#fff)}
.kt-q{display:block;font-size:15px;font-weight:700}
.kt-a{display:block;font-size:15px;color:var(--ink);margin-top:2px}
.kt-a b{color:var(--gt)}
.kt-p{display:block;font-size:12px;color:var(--muted);margin-top:2px}
.kt-c{flex:none;width:40px;height:40px;border-radius:50%;border:1.5px solid color-mix(in srgb,var(--gc) 35%,var(--line));background:#fff;color:color-mix(in srgb,var(--gc) 55%,#fff);font-size:17px;font-weight:700;cursor:pointer;display:grid;place-items:center;padding:0}
.kt-i.ok .kt-c{background:var(--ok);border-color:var(--ok);color:#fff}
.kt-i.ok .kt-q{color:var(--muted)}
.kt-i.ok .kt-t{border-left-color:var(--ok)}
.kt-ph{display:none}
.kt.hide .kt-t{cursor:pointer}
.kt.hide .kt-i:not(.open) .kt-a{display:none}
.kt.hide .kt-i:not(.open) .kt-ph{display:block;margin-top:4px;padding:6px 10px;border-radius:8px;background:color-mix(in srgb,var(--gc) 8%,#fff);color:var(--muted);font-size:13px}
.kt .tg{display:inline-block;font-size:11.5px;font-weight:600;padding:1px 7px;border-radius:6px;margin-right:6px;vertical-align:1px}
.kt .tg.n{background:#E3EEF3;color:#1F5670}.kt .tg.m{background:#F3E7DF;color:#7A3F22}.kt .tg.d{background:#DCF2E7;color:#14704B}
.kt .tg.c{background:#ECE7F6;color:#553D8F}.kt .tg.f{background:#FDF0D9;color:#8A5200}.kt .tg.x{background:#FBE0E1;color:#A82A30}
.kt-foot{margin:14px 0 0;font-size:12.5px;color:var(--muted)}
/* combined page */
.kt-ch{--cc:var(--a);margin-top:26px;scroll-margin-top:64px}
.kt-cb{display:flex;align-items:center;gap:12px;padding:14px 16px;border-radius:18px;color:#fff;background:linear-gradient(120deg,var(--cc),color-mix(in srgb,var(--cc) 70%,#000));box-shadow:0 16px 30px -22px var(--cc)}
.kt-cb .cn{flex:none;display:grid;place-items:center;width:46px;height:46px;border-radius:14px;background:#fff;color:color-mix(in srgb,var(--cc) 85%,#000);font-weight:700;font-size:17px}
.kt-cb .cx{flex:1;min-width:0}
.kt-cb .cx small{display:block;font-size:12.5px;opacity:.9}
.kt-cb .cx b{display:block;font-size:18px;line-height:1.3}
.kt-cb .cp{flex:none;text-align:right;font-size:12.5px;font-weight:600}
.kt-cb .cp i{display:block;width:76px;height:6px;border-radius:99px;background:rgba(255,255,255,.28);margin-top:5px;overflow:hidden}
.kt-cb .cp i s{display:block;height:100%;width:0;background:#fff;text-decoration:none;transition:width .3s}
.kt-ch .kt-sub{display:flex;gap:6px;overflow-x:auto;padding:8px 0 0;scrollbar-width:none;width:0;min-width:100%}
.kt-ch .kt-sub::-webkit-scrollbar{display:none}
.kt-chips{display:flex;gap:6px;overflow-x:auto;padding:2px 0 8px;scrollbar-width:none;width:0;min-width:100%}
.kt-chips::-webkit-scrollbar{display:none}
.kt-chips button{--cc:var(--a);flex:none;display:inline-flex;align-items:center;gap:7px;border:0;border-radius:12px;padding:7px 12px 7px 7px;font:inherit;font-size:13.5px;font-weight:600;cursor:pointer;white-space:nowrap;color:#fff;background:var(--cc)}
.kt-chips button b{display:grid;place-items:center;width:24px;height:24px;border-radius:8px;background:#fff;color:color-mix(in srgb,var(--cc) 85%,#000);font-size:12px}
.kt-chips button:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
@media (max-width:480px){.kt-l{padding:2px 10px}.kt-q,.kt-a{font-size:14.5px}.kt-gh .tt{font-size:15px}.kt-gh .ct{display:none}.kt-cb .cx b{font-size:16px}.kt-cb .cp i{width:56px}}
`;
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  var LS={get:function(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
  function addCss(){if(document.getElementById('kt4-css'))return;var s=document.createElement('style');s.id='kt4-css';s.textContent=CSS;document.head.appendChild(s)}
  function isX(g){return g.i.every(function(x){return x[0]==='x'})}
  function gcol(g,gi){return isX(g)?'':' style="--gc:'+(g.c||GC[gi%GC.length])+'"'}
  function navHtml(D,pfx){return D.g.map(function(g,gi){return '<button type="button" data-gj="'+pfx+gi+'"'+(isX(g)?' class="x"':gcol(g,gi))+'><b>'+(isX(g)?'!':gi+1)+'</b>'+(g.ic?g.ic+' ':'')+esc(g.t.replace(/^⚠\s*/,''))+'</button>'}).join('')}
  function groupsHtml(D,ok,fold,pfx,used){
    return D.g.map(function(g,gi){var x=isX(g);g.i.forEach(function(it){if(used)used[it[0]]=1});
      return '<div class="kt-grp'+(x?' x':'')+(fold[gi]?' fold':'')+'" data-g="'+pfx+gi+'" data-gi="'+gi+'" role="group"'+gcol(g,gi)+'><button type="button" class="kt-gh" aria-expanded="'+!fold[gi]+'"><span class="no">'+(x?'!':gi+1)+'</span>'+(g.ic?'<span class="ic" aria-hidden="true">'+g.ic+'</span>':'')+'<span class="tt">'+esc(g.t.replace(/^⚠\s*/,''))+'</span><span class="ct" data-gc></span><span class="ar" aria-hidden="true">▾</span></button><ul class="kt-l">'+
        g.i.map(function(it){var id=esc(g.t+'|'+it[1]);
          return '<li class="kt-i'+(ok[id]?' ok':'')+'" data-i="'+id+'"><div class="kt-t" tabindex="0"><span class="kt-q"><span class="tg '+it[0]+'">'+(TG[it[0]]||'')+'</span>'+esc(it[1])+'</span><span class="kt-a">'+it[2]+'</span><span class="kt-ph">แตะเพื่อดูคำตอบ</span>'+(it[3]?'<small class="kt-p">'+esc(it[3])+'</small>':'')+'</div><button type="button" class="kt-c" aria-label="จำได้แล้ว" aria-pressed="'+!!ok[id]+'">✓</button></li>'}).join('')+'</ul></div>'}).join('')}
  function legend(used){return '<div class="kt-leg"><span>ป้ายประเภท:</span>'+Object.keys(TG).filter(function(t){return used[t]}).map(function(t){return '<span class="tg '+t+'">'+TG[t]+'</span>'}).join('')+'</div>'}
  /* shared behaviour for one root holding one or many chapters ("units") */
  function wire(root,units,hideKey){
    var hide=!!LS.get(hideKey),todo=false;
    function q(s){return root.querySelector(s)}
    function unitOf(el){var c=el.closest('[data-unit]');return units[c?+c.getAttribute('data-unit'):0]}
    function sync(){root.classList.toggle('hide',hide);var hb=q('[data-k=hide]');hb.textContent=hide?'แสดงคำตอบทั้งหมด':'ซ่อนคำตอบ (ทดสอบตัวเอง)';hb.setAttribute('aria-pressed',String(hide));
      var all=[].slice.call(root.querySelectorAll('.kt-i')),c=all.filter(function(x){return x.classList.contains('ok')}).length;
      q('.kt-n').textContent='จำได้ '+c+' / '+all.length;q('.kt-prog i').style.width=(all.length?c/all.length*100:0)+'%';
      all.forEach(function(x){x.hidden=todo&&x.classList.contains('ok')});
      [].forEach.call(root.querySelectorAll('.kt-grp'),function(g){g.hidden=todo&&!g.querySelector('.kt-i:not([hidden])');
        var it=g.querySelectorAll('.kt-i'),k=g.querySelectorAll('.kt-i.ok').length;g.querySelector('[data-gc]').textContent='✓ '+k+'/'+it.length});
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
    o=o||{};addCss();var pre=o.pre||'apm-kt4-',K=pre+(o.key||'x');
    var U={K:K,ok:LS.get(K)||{},fold:LS.get(K+'-fold')||{}},used={};
    var body=groupsHtml(D,U.ok,U.fold,'',used);
    el.innerHTML='<aside class="kt" aria-label="สรุปกันตาย"'+(o.accent?' style="--a:'+o.accent+'"':'')+'>'+
      '<header class="kt-h"><span class="kt-star" aria-hidden="true">★</span><div><span class="kt-e">ก่อนสอบ · อ่าน 15 นาที</span><h2>สรุปกันตาย</h2></div></header>'+
      '<p class="kt-s">แยกเป็นหัวข้อ แต่ละหัวข้อมีสีของตัวเอง · แตะ ✓ ข้อที่จำได้ · กดแถบสีเพื่อพับ/กาง</p>'+BAR+
      '<div class="kt-nav" role="navigation" aria-label="หัวข้อ">'+navHtml(D,'')+'</div>'+legend(used)+
      '<div data-unit="0">'+body+'</div><p class="kt-foot">คัดจากชีทและคลังข้อสอบของบทนี้ เป็นจุดที่ออกบ่อย ไม่ใช่ข้อสอบจริง</p></aside>';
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
