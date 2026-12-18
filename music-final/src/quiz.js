const STARRE=/กระจับปี่|ฉิ่ง|ชั้น|Harpsichord|Quartet|Quintet|Octet|คันชัก|Euphonium|Oboe|Bassoon|English horn|Cor anglais/;
const TOP=['ศิลปะ','ดนตรีไทย','เครื่องดนตรีสากล','วงดนตรีสากล','ประวัติดนตรีตะวันตก'];
const ALLOC={'ศิลปะ':12,'ดนตรีไทย':10,'เครื่องดนตรีสากล':14,'วงดนตรีสากล':14,'ประวัติดนตรีตะวันตก':10};
const hid=s=>{let x=0;for(const c of s)x=(x*31+c.codePointAt(0))|0;return (x>>>0).toString(36)};
Q.forEach(q=>{q.star=STARRE.test(q.slice(1,7).join(' '));q.id=hid(q[1]+'|'+q[2]+'|'+(q[7]||''))});
const QS=Q.filter(q=>q.star),QBY=Object.fromEntries(Q.map(q=>[q.id,q]));
const LS={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
let M=LS.get('mf_m',{});
const mark=(q,ok)=>{M[q.id]=ok?1:0;LS.set('mf_m',M)};
const mastered=()=>Q.filter(q=>M[q.id]===1).length;
const qPic=q=>q[7]?`<div class="pic qpic">${svgOf(q[7])}</div>`:'';
const W=$('#qwrap');let tick=null;
const top0=()=>{const y=W.getBoundingClientRect().top+scrollY-(parseInt(getComputedStyle(document.documentElement).getPropertyValue('--hdr'))||100);if(scrollY>y)window.scrollTo({top:y})};
const fmt=ms=>{ms=Math.max(0,ms);const s=Math.ceil(ms/1000);return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};
const pctCls=p=>p>=85?'':p>=70?'mid':'lo';
function readyState(){const m=mastered(),H=LS.get('mf_h',[]),best=H.length?Math.max(...H.slice(0,3).map(h=>h.s/h.n*100)):0;
  if(m>=90&&best>=85)return['y','พร้อมสอบแล้ว'];if(m>=70||best>=70)return['m','ใกล้พร้อม · ทวนข้อที่ยังไม่แม่น'];return['n','ยังต้องฝึกเพิ่ม']}

/* ---------- home ---------- */
function qHome(){clearInterval(tick);
  const ex=LS.get('mf_ex',null);
  if(ex&&ex.end<=Date.now())return exFinish(ex,true);
  const m=mastered(),H=LS.get('mf_h',[]),last=H[0],rs=readyState(),weak=Q.filter(q=>M[q.id]!==1),picN=Q.filter(q=>q[7]).length;
  W.innerHTML=`
  <div class="card"><h2>ความพร้อมสอบ</h2>
    <p class="sub" style="margin-bottom:6px">ตอบถูกครั้งล่าสุด <b>${m}/${Q.length}</b> ข้อ${last?` · สอบจริงล่าสุด <b>${last.s}/${last.n}</b> (${Math.round(last.s/last.n*100)}%)`:''}</p>
    <div class="bar" style="height:10px"><i style="width:${m/Q.length*100}%"></i></div>
    <div class="sub" style="margin:0">เป้าหมาย: ตอบถูก ≥ 90 ข้อ และสอบจริงได้ ≥ 85%</div>
    <span class="ready ${rs[0]}">${rs[1]}</span></div>
  ${ex?`<div class="card hl center"><b>มีข้อสอบที่ทำค้างไว้</b><div class="sub">ตอบแล้ว ${ex.ans.filter(a=>a!==null).length}/${ex.ids.length} · เหลือเวลา ${fmt(ex.end-Date.now())}</div><button class="btn dark" id="exResume">ทำต่อ</button> <button class="btn" id="exDrop">ทิ้งข้อสอบนี้</button></div>`:''}
  <div class="card"><h2>เทคนิคทำข้อสอบปรนัย · จากสไลด์</h2><div class="grid g2">
    <div class="tile"><b>1 จับคำหลัก</b>ชื่อยุค · กิริยาเล่น · สีเสียง</div><div class="tile"><b>2 ระบุหมวด</b>ศิลปะ / ดนตรีไทย / ตะวันตก</div>
    <div class="tile"><b>3 ตัดตัวลวง</b>คำตอบที่ผิดบริบทหรือคนละกลุ่ม</div><div class="tile"><b>4 ตรวจเหตุผล</b>ตอบได้ว่า "เพราะอะไร"</div></div></div>
  <div class="card"><span class="star">โหมดสอบจริง</span><h2>สอบจริง 60 ข้อ · จับเวลา</h2>
    <p class="sub">สุ่มตามสัดส่วนข้อสอบ · ไม่เฉลยระหว่างทำ · ย้อนกลับแก้ได้ · ตรวจทีเดียวตอนส่ง · 1 ข้อ = 0.5 คะแนน</p>
    <div class="lbl">สัดส่วนข้อสอบ</div><div class="row">${TOP.map(t=>`<span class="chip">${t} ${ALLOC[t]}</span>`).join('')}</div>
    <div class="lbl mt">เวลา</div><div class="row" id="exTime">${[30,45,60].map(x=>`<button class="btn ${x===60?'on':''}" data-m="${x}">${x} นาที</button>`).join('')}</div>
    <div class="center mt"><button class="btn dark" id="exStart" style="font-size:17px;padding:10px 24px">เริ่มสอบ</button></div></div>
  <div class="card"><h2>ฝึกทำ · เฉลยทันที</h2><p class="sub">คลังข้อสอบ ${Q.length} ข้อ · ★ = จุดเน้น</p>
    <div class="row">
      <button class="btn dark" data-p="r20">สุ่ม 20 ข้อ</button>
      <button class="btn" data-p="all">ทั้งหมด ${Q.length} ข้อ</button>
      <button class="btn" data-p="star" style="border-color:var(--acc2)">★ ข้อเน้น ${QS.length}</button>
      <button class="btn" data-p="weak" ${weak.length?'':'disabled'}>ยังไม่แม่น ${weak.length}</button>
      <button class="btn" data-p="pic">ข้อสอบดูรูป ${picN}</button>
    </div>
    <div class="lbl mt">ฝึกตามบท</div>
    <div class="row">${TOP.map((t,i)=>`<button class="btn" data-t="${i}">${t} · ${Q.filter(q=>q[0]===t).length}</button>`).join('')}</div></div>
  ${H.length?`<div class="card"><h2>ประวัติการสอบจริง</h2>${H.slice(0,6).map(x=>{const p=Math.round(x.s/x.n*100);return `<div class="tbar"><span>${x.d}</span><span class="t"><i class="${pctCls(p)}" style="width:${p}%"></i></span><b>${x.s}/${x.n}</b></div>`}).join('')}</div>`:''}`;
  let min=60;
  $$('#exTime .btn').forEach(b=>b.onclick=()=>{min=+b.dataset.m;$$('#exTime .btn').forEach(x=>x.classList.toggle('on',x===b))});
  $('#exStart').onclick=()=>{if(ex){const md=modal(`<b>มีข้อสอบที่ทำค้างไว้</b><p>เริ่มชุดใหม่จะลบชุดเดิม</p><div class="row" style="justify-content:flex-end"><button class="btn" data-close>ยกเลิก</button><button class="btn dark" id="okNew">เริ่มใหม่</button></div>`);md.querySelector('#okNew').onclick=()=>{md.remove();exNew(min)}}else exNew(min)};
  if(ex){$('#exResume').onclick=()=>exRender(ex);$('#exDrop').onclick=()=>{LS.del('mf_ex');qHome()}}
  $$('[data-p]').forEach(b=>b.onclick=()=>{const k=b.dataset.p;pStart(k==='r20'?shuffle(Q).slice(0,20):k==='all'?Q:k==='star'?QS:k==='weak'?weak:Q.filter(q=>q[7]))});
  $$('#qwrap [data-t]').forEach(b=>b.onclick=()=>pStart(Q.filter(q=>q[0]===TOP[+b.dataset.t])));
}

/* ---------- practice (instant feedback) ---------- */
let ps=[],pIdx=0,pScore=0,pWrong=[];
function pStart(list){clearInterval(tick);ps=shuffle(list).map(q=>({q,o:shuffle(q.slice(2,6))}));pIdx=0;pScore=0;pWrong=[];pRender()}
function pRender(){if(pIdx>=ps.length)return pEnd();const {q,o}=ps[pIdx];
  W.innerHTML=`<div class="card"><div class="row" style="justify-content:space-between;align-items:center"><div class="qtopic">${q.star?'<span class="qstar">★ เน้น</span> · ':''}${q[0]} · ข้อ ${pIdx+1}/${ps.length} · ถูก ${pScore}</div><button class="btn" id="pQuit" style="padding:3px 10px;font-size:13px">ออก</button></div>
  <div class="bar"><i style="width:${pIdx/ps.length*100}%"></i></div>${qPic(q)}<div class="qtext">${q[1]}</div>
  <div class="choices">${o.map((c,i)=>`<button class="choice" data-i="${i}">${'กขคง'[i]}. ${c}</button>`).join('')}</div><div id="qExp"></div></div>`;
  $('#pQuit').onclick=qHome;top0();
  $$('.choice').forEach(c=>c.onclick=()=>{const ok=o[+c.dataset.i]===q[2];mark(q,ok);if(ok)pScore++;else pWrong.push(q);
    $$('.choice').forEach(x=>{x.disabled=true;if(o[+x.dataset.i]===q[2])x.classList.add('good')});if(!ok)c.classList.add('badc');
    $('#qExp').innerHTML=`<div class="exp"><b>${ok?'ถูกต้อง':'ยังไม่ถูก · คำตอบคือ '+q[2]}</b><br>${q[6]}</div><div class="center mt"><button class="btn dark" id="qNext">${pIdx+1<ps.length?'ข้อถัดไป':'ดูคะแนน'}</button></div>`;
    $('#qNext').onclick=()=>{pIdx++;pRender()}})}
function pEnd(){const p=Math.round(pScore/ps.length*100);
  W.innerHTML=`<div class="card"><div class="center lbl">ฝึกทำ · คะแนน</div><div class="score">${pScore}/${ps.length}</div><div class="center sub">${p}%</div>
  <div class="row" style="justify-content:center">${pWrong.length?'<button class="btn dark" id="pRe">ทำข้อที่ผิดอีกรอบ</button>':''}<button class="btn" id="pBack">กลับหน้าข้อสอบ</button></div>
  ${pWrong.length?'<h2 class="mt">ข้อที่ผิด</h2>'+pWrong.map(w=>`<div class="rev">${qPic(w)}${w[1]}<br><span class="ans">${w[2]}</span><div class="sub" style="margin:2px 0 0">${w[6]}</div></div>`).join(''):'<p class="center mt">ถูกทุกข้อ</p>'}</div>`;
  if(pWrong.length)$('#pRe').onclick=()=>pStart(pWrong.slice());$('#pBack').onclick=qHome;top0()}

/* ---------- real exam ---------- */
function exNew(min){const ids=[];TOP.forEach(t=>ids.push(...shuffle(Q.filter(q=>q[0]===t)).slice(0,ALLOC[t]).map(q=>q.id)));
  const now=Date.now(),ex={ids,opts:ids.map(id=>shuffle(QBY[id].slice(2,6))),ans:ids.map(()=>null),flag:ids.map(()=>0),cur:0,start:now,end:now+min*60000,min};
  LS.set('mf_ex',ex);exRender(ex)}
function exSave(ex){LS.set('mf_ex',ex)}
function exRender(ex){clearInterval(tick);
  const i=ex.cur,q=QBY[ex.ids[i]],o=ex.opts[i],n=ex.ids.length,done=ex.ans.filter(a=>a!==null).length;
  W.innerHTML=`<div class="card exbar"><span class="timer" id="exT">${fmt(ex.end-Date.now())}</span><span style="font-size:14px;color:var(--mute)">ตอบแล้ว ${done}/${n}</span><span style="flex:1"></span><button class="btn" id="exGrid">ภาพรวม</button><button class="btn dark" id="exSub">ส่ง</button></div>
  <div class="card"><div class="qtopic">${q[0]} · ข้อ ${i+1}/${n}</div><div class="bar"><i style="width:${done/n*100}%"></i></div>
  ${qPic(q)}<div class="qtext">${i+1}. ${q[1]}</div>
  <div class="choices">${o.map((c,j)=>`<button class="choice ${ex.ans[i]===j?'sel':''}" data-j="${j}">${'กขคง'[j]}. ${c}</button>`).join('')}</div>
  <div class="row mt" style="justify-content:space-between"><button class="btn" id="exPrev" ${i?'':'disabled'}>‹ ก่อนหน้า</button><button class="btn ${ex.flag[i]?'on':''}" id="exFlag">${ex.flag[i]?'★ ทำเครื่องหมายแล้ว':'☆ ทำเครื่องหมาย'}</button><button class="btn dark" id="exNext">${i<n-1?'ถัดไป ›':'ดูภาพรวม'}</button></div></div>`;
  const go=j=>{ex.cur=j;exSave(ex);exRender(ex)};
  $$('#qwrap .choice').forEach(c=>c.onclick=()=>{const first=ex.ans[i]===null;ex.ans[i]=+c.dataset.j;exSave(ex);
    $$('#qwrap .choice').forEach(x=>x.classList.toggle('sel',x===c));
    if(first&&i<n-1)setTimeout(()=>{if(ex.cur===i)go(i+1)},320);else exRender(ex)});
  $('#exPrev').onclick=()=>go(i-1);$('#exNext').onclick=()=>i<n-1?go(i+1):exGrid(ex);
  $('#exFlag').onclick=()=>{ex.flag[i]=ex.flag[i]?0:1;exSave(ex);exRender(ex)};
  $('#exGrid').onclick=()=>exGrid(ex);$('#exSub').onclick=()=>exConfirm(ex);
  const t=$('#exT');tick=setInterval(()=>{const left=ex.end-Date.now();t.textContent=fmt(left);t.classList.toggle('low',left<5*60000);if(left<=0){clearInterval(tick);exFinish(ex,true)}},1000);
  top0()}
function exGrid(ex){const n=ex.ids.length,done=ex.ans.filter(a=>a!==null).length;
  const md=modal(`<button class="x" data-close aria-label="ปิด">✕</button><b>ภาพรวมข้อสอบ</b><div class="sub" style="margin:0">ตอบแล้ว ${done}/${n} · ทำเครื่องหมาย ${ex.flag.filter(Boolean).length} ข้อ</div>
  <div class="qgrid">${ex.ids.map((_,j)=>`<button class="qc ${ex.ans[j]!==null?'a':''} ${ex.flag[j]?'f':''} ${j===ex.cur?'cur':''}" data-j="${j}">${j+1}</button>`).join('')}</div>
  <div class="legend2"><span><i style="background:#E9E1D3"></i>ตอบแล้ว</span><span><i style="background:#fff"></i>ยังไม่ตอบ</span><span><i style="box-shadow:inset 0 0 0 2px var(--acc2)"></i>ทำเครื่องหมาย</span></div>
  <div class="row mt" style="justify-content:flex-end"><button class="btn" data-close>ทำต่อ</button><button class="btn dark" id="gSub">ส่งข้อสอบ</button></div>`);
  md.querySelectorAll('.qc').forEach(b=>b.onclick=()=>{md.remove();ex.cur=+b.dataset.j;exSave(ex);exRender(ex)});
  md.querySelector('#gSub').onclick=()=>{md.remove();exConfirm(ex)}}
function exConfirm(ex){const left=ex.ans.filter(a=>a===null).length,fl=ex.flag.filter(Boolean).length;
  const md=modal(`<b>ส่งข้อสอบ?</b><p>${left?`ยังไม่ได้ตอบ <b style="color:var(--bad)">${left} ข้อ</b> · `:'ตอบครบทุกข้อแล้ว · '}${fl?`ทำเครื่องหมายไว้ ${fl} ข้อ · `:''}เหลือเวลา ${fmt(ex.end-Date.now())}</p><div class="row" style="justify-content:flex-end"><button class="btn" data-close>กลับไปทำต่อ</button><button class="btn dark" id="okSub">ส่งเลย</button></div>`);
  md.querySelector('#okSub').onclick=()=>{md.remove();exFinish(ex,false)}}
function exFinish(ex,timeUp){clearInterval(tick);LS.del('mf_ex');
  const n=ex.ids.length,res=ex.ids.map((id,i)=>{const q=QBY[id],a=ex.ans[i],ok=a!==null&&ex.opts[i][a]===q[2];if(q)mark(q,ok);return{q,o:ex.opts[i],a,ok,f:ex.flag[i]}});
  const s=res.filter(r=>r.ok).length,used=Math.min(ex.end,Date.now())-ex.start,d=new Date();
  const H=LS.get('mf_h',[]);H.unshift({d:`${d.getDate()}/${d.getMonth()+1} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`,s,n});LS.set('mf_h',H.slice(0,20));
  exResult({res,s,n,used,timeUp,min:ex.min})}
function exResult(R){const {res,s,n,used,timeUp}=R,p=Math.round(s/n*100);
  const v=p>=85?['y','พร้อมสอบ · รักษาระดับนี้ไว้']:p>=70?['m','ใกล้แล้ว · ทวนข้อที่ผิดแล้วสอบอีกรอบ']:['n','ยังไม่พร้อม · ฝึกตามบทที่คะแนนต่ำก่อน'];
  const bars=TOP.map(t=>{const r=res.filter(x=>x.q[0]===t),k=r.filter(x=>x.ok).length,pp=r.length?Math.round(k/r.length*100):0;return `<div class="tbar"><span>${t}</span><span class="t"><i class="${pctCls(pp)}" style="width:${pp}%"></i></span><b>${k}/${r.length}</b></div>`}).join('');
  const wr=res.filter(r=>!r.ok).map(r=>r.q);
  W.innerHTML=`<div class="card">${timeUp?'<div class="verdict" style="background:#F6DDD8">หมดเวลา · ระบบส่งข้อสอบให้อัตโนมัติ</div>':''}
  <div class="center lbl">ผลสอบจริง</div><div class="score">${s}/${n}</div>
  <div class="center" style="font-size:18px;font-weight:700">${(s/2).toFixed(1)} / ${n/2} คะแนน · ${p}%</div>
  <div class="center sub">ใช้เวลา ${fmt(used)} นาที</div>
  <div class="verdict ready ${v[0]}" style="display:block">${v[1]}</div>
  <h2 class="mt">คะแนนรายบท</h2>${bars}
  <h2 class="mt">ภาพรวมรายข้อ</h2><div class="qgrid">${res.map((r,j)=>`<button class="qc ${r.ok?'ok':r.a===null?'skip':'no'}" data-j="${j}">${j+1}</button>`).join('')}</div>
  <div class="legend2"><span><i style="background:#E3EEDB"></i>ถูก</span><span><i style="background:#F6DDD8"></i>ผิด</span><span><i style="border:1px dashed var(--bad)"></i>ไม่ได้ตอบ</span></div>
  <div class="row mt" style="justify-content:center">${wr.length?'<button class="btn dark" id="rWrong">ฝึกข้อที่ผิด</button>':''}<button class="btn" id="rAll">ดูเฉลยทั้งหมด</button><button class="btn" id="rNew">สอบใหม่</button><button class="btn" id="rHome">หน้าข้อสอบ</button></div></div>
  <div id="revWrap"></div>`;
  const rev=(only)=>{const list=res.map((r,j)=>[r,j]).filter(([r])=>!only||!r.ok);
    $('#revWrap').innerHTML=`<div class="card"><h2>${only?'เฉลยข้อที่ผิด':'เฉลยทั้งหมด'}</h2>${list.map(([r,j])=>`<div class="rev" id="rv${j}">${qPic(r.q)}<b>${j+1}.</b> ${r.q[1]}<br>${r.ok?`<span class="ans">✓ ${r.q[2]}</span>`:`<span class="you">✗ ${r.a===null?'ไม่ได้ตอบ':r.o[r.a]}</span> · <span class="ans">ตอบ ${r.q[2]}</span>`}<div class="sub" style="margin:2px 0 0">${r.q[6]}</div></div>`).join('')}</div>`};
  if(wr.length){$('#rWrong').onclick=()=>pStart(wr);rev(true)}
  $('#rAll').onclick=()=>{rev(false);$('#revWrap').scrollIntoView({behavior:'smooth'})};
  $('#rNew').onclick=()=>exNew(R.min||60);$('#rHome').onclick=qHome;
  $$('#qwrap .qgrid .qc').forEach(b=>b.onclick=()=>{if(!document.getElementById('rv'+b.dataset.j))rev(false);const el=document.getElementById('rv'+b.dataset.j);if(el)el.scrollIntoView({behavior:'smooth',block:'center'})});
  top0()}
qHome();
