// bot(รอบ, ความแม่น, โหมด, 1 = สนามเต็มแล้วแทนที่ ไม่ใส่ = เสริมทีม)
// วางในคอนโซลของหน้าเกม (localhost): บอตเล่นเองเพื่อหาบั๊กและดูความยาก · len: 1 3 5 หรือ 'd1' 'd2' 'd3' ดวลกับบอตในเกม
window.bot=async(rounds,acc,len,rp)=>{let lent=0;const st=window.setTimeout;const T0=window.__st||st;window.__st=T0;window.setTimeout=(f,ms)=>T0(f,Math.min(ms/60,20));
 const z=ms=>new Promise(r=>T0(r,ms)),$=i=>document.getElementById(i),R=[];const errs=[];onerror=(m)=>{errs.push(m)};onunhandledrejection=e=>errs.push(String(e.reason&&e.reason.stack||e.reason));
 for(let n=0;n<rounds;n++){if($('hm'))$('hm').click();if($('out'))$('out').click();const du=/^d/.test(len);document.querySelector(`[data-m="${du?'duel':'run'}"]`).click();document.querySelector(du?`[data-bl="${len[1]}"]`:`[data-len="${len}"]`).click();$('new').click();let q=0,turns=0,idle=0;
  for(let k=0;k<3000;k++){await z(4);const sh=$('sheet');
   if(!sh.hidden){if($('cl')){$('cl').click();continue}if($('ff')&&$('op').hidden)$('ff').click();if($('nx')){$('nx').click();continue}const o=[...sh.querySelectorAll('[data-a]')];if(o.length){q++;(Math.random()<acc?o.find(x=>x.dataset.a==='0'):o.find(x=>x.dataset.a!=='0')).click()}continue}
   if($('ag'))break;const p=document.querySelector('.pick [data-i]');if(p){p.click();continue}
   if(!$('hand'))continue;/* การ์ดต้องเต็มช่องในสนาม และการ์ดในมือต้องไม่ล้นจอ */
   for(const e of document.querySelectorAll('.slot .unit'))if(e.offsetWidth<e.closest('.slot').offsetWidth*.9)errs.push('การ์ดในสนามถูกบีบ '+e.offsetWidth);
   for(const e of document.querySelectorAll('.hand .card')){const r=e.getBoundingClientRect();if(r.width&&(r.left<-1||r.right>innerWidth+1))errs.push('การ์ดในมือล้นจอ '+Math.round(r.left)+' '+Math.round(r.right))}
  if($('bt')){$('bt').click();continue}const u=rp&&$('rp')||$('use');if(u&&!u.disabled){if($('rp'))lent++;u.click();continue}
   const c=[...document.querySelectorAll('.hand .card:not(.dim):not(.sel)')],tm=document.querySelectorAll('.unit').length;
   const at=/(โจมตี|กวาดทุกตัว) (\d+)/.exec($('fi').textContent),pri=e=>{const l=e.getAttribute('aria-label'),ch=e.classList.contains('k-ch');if(/ATP \+|จั่ว|ใบต่อไป/.test(l)&&!ch)return 0;if(ch)return tm<3?1:5;if(/เกราะ|หยุด|ลดแรง/.test(l))return at&&at[2]>7?1.5:3;return 2};
   if(c.length){c.sort((a,b)=>pri(a)-pri(b))[0].click();idle=0}else if($('end')&&!$('end').disabled){$('end').click();turns++}else if(++idle>500){errs.push('ค้าง '+$('app').innerText.slice(0,200));break}}
  R.push([document.querySelector('h1')&&document.querySelector('h1').textContent,q,turns])}
 window.setTimeout=T0;const w=R.filter(r=>r[0]==='ชนะแล้ว');return {acc,len,win:w.length+'/'+R.length,q:Math.round(R.reduce((a,r)=>a+r[1],0)/R.length),turns:Math.round(R.reduce((a,r)=>a+r[2],0)/R.length),full:lent,odd:R.filter(r=>!/ชนะ|แพ้/.test(r[0])),errs:errs.slice(0,3)}};
