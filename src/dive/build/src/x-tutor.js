/* Tutor แบบดึงความจำ: เดาก่อน → อ่านแบบซ่อนคำ → ตอบ (ข้อผิดวนกลับ) → สอนกลับ */
let FL={a:null,s:[]};
function flow(){if(FL.a===ans)return FL.s;const l=L[cur],q=l.q||[],s=[];if(q.length)s.push({k:"pre",q:q[0]});s.push({k:"pts"});q.slice(1).forEach(x=>s.push({k:"q",q:x}));s.push({k:"say"});FL={a:ans,s};return s;}
function renderStep(){
  const l=L[cur],F=flow(),tp=(C.topics||[])[cur]||{ix:["",""],rel:[]};si=Math.min(si,F.length-1);const st=F[si];
  if(!st.ord&&st.q)st.ord=shuffle(st.q.o.map((_,k)=>k));let body="";
  if(st.k==="pts")body=`<div class="tutorline"><div class="av" aria-hidden="true">✦</div><div class="bubble"><p>${l.an?`<b>${l.an.t}</b> ${l.an.b}`:"อ่านแล้วนึกคำที่ซ่อนไว้"}</p></div></div><ul class="pts">${(l.pts||[]).map(p=>`<li>${p}</li>`).join("")}</ul>`;
  else if(st.k==="say")body=`<div class="tutorline"><div class="av" aria-hidden="true">✦</div><div class="bubble"><b>สลับกัน คุณเป็นติวเตอร์</b><p>อธิบาย “${l.t}” ให้เพื่อนที่ไม่เคยเรียนฟัง 2–3 ประโยค</p></div></div>
    <div class="rcsay"><textarea id="sayT" rows="4" aria-label="คำอธิบายของฉัน" placeholder="พิมพ์ หรือพูดออกเสียงก็ได้" style="box-sizing:border-box;width:100%;border:1.5px solid var(--line);border-radius:12px;padding:10px 12px;font:inherit;background:#fff;color:inherit">${esc(st.v||"")}</textarea>${st.open?`<div class="why" style="margin-top:10px"><b>ควรมีเรื่องเหล่านี้</b><p style="margin:4px 0">${esc(tp.ix[0])}</p><ul style="margin:0;padding-left:20px">${(tp.rel||[]).map(r=>`<li>${esc(r[0])} ${XG.SY[r[1]]} ${esc(r[2])}${r[4]?" · "+esc(r[4]):""}</li>`).join("")}</ul></div><div class="row" style="margin-top:10px;gap:8px"><button type="button" class="btn" data-say="0">ยังอธิบายไม่ครบ</button><button type="button" class="btn pri" data-say="2">อธิบายได้</button></div>${st.r!=null?`<p class="muted" style="margin:8px 0 0">${st.r?"ผ่านแล้ว จะถามอีกครั้งพรุ่งนี้":"เก็บเข้าคิวทวนแล้ว"}</p>`:""}`:`<div class="row" style="margin-top:10px"><button type="button" class="btn pri" id="sayB">เทียบกับเฉลย</button></div>`}</div>`;
  else{const q=st.q;body=`<div class="tutorline"><div class="av" aria-hidden="true">?</div><div class="bubble"><b>${st.k==="pre"?"ลองเดาก่อนเรียน ผิดได้":st.re?"ข้อนี้เคยพลาด ลองอีกครั้ง":"ตอบจากความจำ"}</b><p>${q.q}</p></div></div>
    <div class="opts">${st.ord.map((k,j)=>`<button type="button" data-o="${k}"${st.p!=null?" disabled":""} class="${st.p!=null?(k===q.a?"ok":k===st.p?"ng":""):""}"><span class="L">${"กขคง"[j]||j+1}</span><span>${q.o[k]}</span></button>`).join("")}</div>
    ${st.p!=null?`<div class="why">${st.p===q.a?"<b style='color:var(--ok)'>ถูกต้อง</b> · ":st.k==="pre"?"<b style='color:var(--bad)'>ยังไม่ใช่</b> ตอนอ่านให้หาว่าทำไม · ":"<b style='color:var(--bad)'>ยังไม่ใช่</b> ข้อนี้จะกลับมาถามอีก · "}${q.e||q.o[q.a]}</div>`:""}`;}
  const n=F.length,last=si===n-1,wait=st.q&&st.p==null;
  $("#tMain").innerHTML=`<div class="player"><div class="phead"><span class="k">บทย่อย ${cur+1} · ขั้น ${si+1}/${n}</span><h3>${l.t}</h3><div class="pbar"><i style="width:${(si+1)/n*100}%"></i></div></div>
  <div class="pbody">${body}</div>
  <div class="pfoot"><button class="btn" type="button" id="tPrev"${si===0&&cur===0?" disabled":""}>← ย้อน</button><button class="btn pri" type="button" id="tNext"${wait?' aria-disabled="true" style="opacity:.55"':""}>${wait?"เลือกคำตอบก่อน":last?(cur===L.length-1?"ไปทำข้อสอบ →":"บทย่อยถัดไป →"):"ถัดไป →"}</button></div></div>`;
  $$(".opts button",tv).forEach(b=>b.onclick=()=>{st.p=+b.dataset.o;const ok=st.p===st.q.a;if(window.RC)RC.mark(st.q.q,st.q.o[st.q.a]+(st.q.e?" · "+st.q.e:""),ok?2:0);if(!ok&&st.k!=="pre"&&!(st.re>1))F.splice(Math.min(si+3,F.length-1),0,{k:"q",q:st.q,re:(st.re||0)+1});renderTutor();});
  const sb=$("#sayB");if(sb)sb.onclick=()=>{st.v=$("#sayT").value;st.open=1;done[cur]=1;saveDone();renderTutor();};
  $$("[data-say]",tv).forEach(b=>b.onclick=()=>{st.v=$("#sayT").value;st.r=+b.dataset.say;if(window.RC)RC.mark("อธิบาย “"+l.t+"” ให้คนอื่นเข้าใจ",tp.ix[0]+" · "+(tp.rel||[]).slice(0,4).map(r=>r[0]+" "+XG.SY[r[1]]+" "+r[2]).join(" · "),st.r);renderTutor();});
  $("#tPrev").onclick=()=>{if(si>0)si--;else if(cur>0){cur--;si=0;ans={};ls.set(K+"les",cur);}renderTutor();topOf();};
  $("#tNext").onclick=()=>{if(st.q&&st.p==null)return;if(si<F.length-1){si++;renderTutor();topOf();return;}
    done[cur]=1;saveDone();if(cur<L.length-1){cur++;si=0;ans={};ls.set(K+"les",cur);renderTutor();topOf();}else{renderTutor();mode("exam");scrollTo({top:0});}};
  if(window.HLK_RUN)window.HLK_RUN($("#tMain"));
}
