"""ค่าของแต่ละวิชาสำหรับ hub.py · boss · sim"""
LEAD='ดูหนังสั้นมีเสียงบรรยาย · Explore · Tutor · {m} · สอบ · ลองเล่น Sim แล้วไปปราบ Boss เก็บ XP'
def src(learn,watch,mp): return 'function srcFor(k,t){return k==="learn"?'+learn+':k==="watch"?"watch.html?v='+str(watch)+'&lec="+t.lec:k==="sim"?"sim.html?v=1&c="+t.id:k==="boss"?"boss.html?v=1&c="+t.id:'+mp+';}'
MT='"maptab.html?v=1&c="+t.id+"&lec="+t.lec'
LF='"learn/"+t.id+".html?v=1"'
CNT='Object.keys(J({},{{}})||{{}}).length'
def cnt(k): return CNT.format(k)
NUM='(+t.id.slice(1))'
DOC='#docOv{position:fixed;inset:0;z-index:55;background:var(--bg)}#docOv iframe{border:0;width:100%;height:100%;display:block}'
CHEMT=("ปรมาจารย์เคมีอินทรีย์","นักสังเคราะห์","นักวาดกลไก","ผู้ช่วยแล็บเคมี")
BIOT=("ปรมาจารย์ชีวเคมี","นักวิจัยเอนไซม์","นักถอดรหัส pathway","ผู้ช่วยแล็บชีวเคมี")
APT=("ปรมาจารย์ A&P","นักสรีรวิทยา","นักกายวิภาค","ผู้ช่วยแล็บ")
DOCCARD='''  {const dc=document.createElement("button");dc.type="button";dc.className="card map";dc.style.setProperty("--k",T.length+1);
  dc.innerHTML='<div class="top"><span class="no" style="--c:var(--brand)"><svg class="i" viewBox="0 0 24 24"><path d="M6 3.5h8l4 4v13H6z"/><path d="M14 3.5v4h4M9 12h6M9 15.5h6"/></svg></span><span class="emo" aria-hidden="true">📄</span></div><div><b class="t">เอกสาร 9 ไฟล์</b><span class="th">อ่าน PDF · ดาวน์โหลดได้</span></div>';
  dc.onclick=()=>window.__doc();tilt(dc);g.appendChild(dc);}
'''
CRAMCARD='''  {const q=document.createElement("button");q.type="button";q.className="card map";q.style.setProperty("--k",T.length+1);q.style.setProperty("--c","#9A3C16");
  q.innerHTML='<div class="top"><span class="no">⚡</span><span class="emo" aria-hidden="true">📌</span></div><div><b class="t">สรุปกันตาย 8 บท</b><span class="th">1 หน้าจอต่อบท · สีแยกบท · ⭐ ออกสอบแน่</span></div>';
  q.onclick=()=>{location.hash="cram";};tilt(q);g.appendChild(q);}
'''
XS='''
    <details class="xs"><summary>⭐ โครงสร้างข้อสอบ Final (จากแนวข้อสอบปลายภาค)</summary>
      <div class="xsb"><p><b>ปรนัย 80 ข้อ</b> · <b>เขียน 20 คะแนน</b> · 3 ชั่วโมง</p>
      <ul><li>ข้อ 1–6 สมบัติ DNA RNA · 7–12 การสังเคราะห์ · 13–15 operon <span>(บท 6–7)</span></li>
      <li>ข้อ 16–24 metabolism บท 8 <span>(บท 8)</span></li><li>ข้อ 25–37 met. CHO — ออกเยอะสุด <span>(บท 9–10)</span></li>
      <li>ข้อ 38–47 met. lipid <span>(บท 11)</span></li><li>ข้อ 48–58 met. amino <span>(บท 12)</span></li>
      <li>ข้อ 59–67 met. nucleotide <span>(บท 13)</span></li><li>ข้อ 68–80 nutrition <span>(บท 14)</span></li></ul>
      <p><b>ข้อเขียน:</b> lac operon (ปกติ vs มี repressor) · met. CHO · met. nucleic · met. lipid · transcription/translation · nutrition (บรรยาย) — ข้อละ 3 คะแนน</p></div></details>'''
XSC='.xs{background:var(--surface);border:1px solid var(--line);border-radius:22px;padding:0 18px}.xs summary{cursor:pointer;padding:15px 0;font-weight:600;list-style:none}.xs summary::-webkit-details-marker{display:none}.xs summary::after{content:"▾";float:right;color:var(--muted)}.xs[open] summary::after{content:"▴"}.xsb{display:grid;gap:8px;padding:0 0 14px;font-size:14.5px}.xsb p{margin:0}.xsb ul{margin:0;padding-left:20px;display:grid;gap:3px}.xsb span{color:var(--muted)}'
SHOWCRAM='''function showCram(){dropFrames();cur=null;tab=null;home.hidden=true;study.hidden=false;openMenu(false);cancelAnimationFrame(fxRaf);
  chapBtn.style.display="none";tabsEl.style.display="none";$("ovt").hidden=false;$("ovt").textContent="สรุปกันตาย 8 บท";
  const f=document.createElement("iframe");f.className="ld";f.title="สรุปกันตาย";f.addEventListener("load",()=>{f.classList.remove("ld");loading.hidden=true;});
  f.src="cram.html?r=2";stage.appendChild(f);frames.over=f;loading.hidden=false;document.title="สรุปกันตาย · Biochem Final";}
'''
SHOWMAP='window.__show=i=>{if(i==null)location.hash="home";else if(T[i])go(T[i].id,"map");};'
# เดิม orchem กับ biochem ใช้ชื่อที่เก็บข้อมูลเดียวกันบน github.io: แยกของ biochem ออก (คัดลอกค่าเดิมครั้งเดียว)
MIGBC='''(function(){if(ls.get("bcg-mig"))return;const cp=(a,b)=>{const v=ls.get(a);if(v!=null&&ls.get(b)==null)ls.set(b,v)};T.forEach(t=>{cp("app-tab-"+t.id,"bc-tab-"+t.id);cp("app-seen-"+t.id,"bc-seen-"+t.id);cp("xk-"+t.id+"-hist","xk-bc"+t.id.slice(1)+"-hist");});cp("app-last","bc-last");cp("ap-map-sub","bc-map-sub");ls.set("bcg-mig","1");})();'''
APPS={
'ap':dict(nm='A&P 01–09',g='anp',k='app-',map='ap-map-sub',deep='#152B4E',kick='Anatomy &amp; Physiology · 01–09',h1='Cell · Signal · Potential · <em>Brain</em>',
  lead='บท 01–09 ครบในที่เดียว · '+LEAD.format(m='แผนที่')+' · ⭐ = มีจุดที่อาจารย์ใบ้ว่าออกสอบ',tip='กดการ์ดบทเพื่อเริ่มเรียน',ovt='แผนที่รวม 9 บท',ovs='เห็นเส้นเชื่อมข้ามบททั้งหมด · TPAT1',
  emo='💧🔬🚪📡🔋⚡🔗🧠🩸',ticks=cnt('"bio-kt3-ap-kt3-"+t.id'),done=cnt('"ap-"+t.id+"-done"'),title=APT,
  file='const FILE=id=>id+"-x12.html";',src=src('FILE(t.id)+"?v=1"',4,MT),over='f.src="map/p0.html?v=3";'),
'ap-mid2':dict(nm='A&P Mid2',g='apmg',k='apm-',map='apm-map-sub',deep='#16223F',kick='Anatomy &amp; Physiology · Mid 2',h1='Reflex · Sleep · Sense · <em>Move</em>',
  lead='บท 10–19 ครบในที่เดียว · '+LEAD.format(m='แผนที่'),tip='ท้าย Explore ทุกบทมี ∞ It all connected และ ★ สรุปกันตาย',ovt='Mind map รวม 10 บท',ovs='เห็นภาพรวมทุกบทในหน้าเดียว',
  emo='🧪🦵💤🧠🎭🖐️🏃👂👃👁️',ticks=cnt('"apm-kt4-"+t.id'),done=cnt('"apm-"+t.id+"-done"'),title=APT,
  file='const FILE=id=>id+"-x5.html";',src=src('FILE(t.id)+"?v=1"',1,MT),over='f.src="mind.html?r=1&c=c10&v=all";',extra='window.__open=id=>{if(byId(id))go(id,"lab");};\n',route='  else if(h==="cram")location.replace("#home");'),
'ap-final1':dict(nm='A&P Final 1',g='apfg',k='apf-',map='apf-map-sub',deep='#1A2347',kick='Anatomy &amp; Physiology · Final 1',h1='Hormone · Gland · <em>Feedback</em>',
  lead='Endocrine บท 20–25 ครบในที่เดียว · '+LEAD.format(m='แผนที่'),tip='ท้าย Explore ทุกบทมี ∞ It all connected และ ★ สรุปกันตาย',ovt='แผนที่รวม 6 บท',ovs='เห็นเส้นเชื่อมข้ามบททั้งหมด · TPAT1',
  emo='📨🎛️🦋🏔️🍬🦴',ticks=cnt('"apf-kt1-"+t.id'),done=cnt('"apf-"+t.id+"-done"'),title=("ปรมาจารย์ hormone","นักต่อมไร้ท่อ","นักสรีรวิทยา","ผู้ช่วยแล็บ"),
  file='const FILE=id=>id+"-x1.html";',src=src('FILE(t.id)+"?v=1"',3,MT),over='f.src="map/p0.html?v=1";'),
'orchem':dict(dk='62%',nm='Orchem 01–07',g='ocg',k='app-',map='oc-map-sub',deep='#4A2413',kick='Organic Chemistry · 01–07',h1='Bond · Reaction · <em>Benzene</em>',
  lead='บท 01–07 และสรุปรวม ครบในที่เดียว · '+LEAD.format(m='แผนที่'),tip='เอกสารประกอบเปิดได้จากการ์ดสุดท้าย',ovt='แผนที่รวม',ovs='เส้นเชื่อมข้ามบท · TPAT1',css=DOC,cards=DOCCARD,
  emo='⚛️🏷️🔀⛽🧷🔥⬡🎯'.replace('⚛️🏷️','⚛️🏷️'),ticks=cnt('"oc0"+'+NUM+'+"-kt2"'),done='Object.keys((J("oc0"+'+NUM+'+"-tutor",{})||{}).done||{}).length',title=CHEMT,
  file='',src=src(LF,4,MT),over='f.src="map/p0.html";',show=SHOWMAP),
'orchem-final':dict(dk='62%',nm='Orchem Final',g='ocfg',k='ocf-',map='ocf-map-sub',deep='#4A2413',kick='Organic Chemistry · Final',h1='Chiral · C–X · C=O · <em>Amine</em>',
  lead='บท 08–13 ครบในที่เดียว · '+LEAD.format(m='แผนที่'),tip='กดการ์ดบทเพื่อเริ่มเรียน',ovt='แผนที่รวม',ovs='เส้นเชื่อมข้ามบท · TPAT1',css=DOC,
  emo='🪞💥🍷🍋🧼🐟',ticks='0',hasTicks=False,done='Object.keys((J("oc0"+('+NUM+'-1)+"-tutor",{})||{}).done||{}).length',title=CHEMT,
  file='',src=src(LF,5,MT),over='f.src="map/p0.html";',show=SHOWMAP),
'biochem':dict(nm='Biochem 1–5',g='bcg',k='bc-',xid='"bc"+id.slice(1)',map='bc-map-sub',deep='#0E3735',kick='Biochemistry · 1–5',h1='Sugar · Fat · Protein · <em>Enzyme</em>',
  lead='บท 1–5 ครบในที่เดียว · '+LEAD.format(m='แผนที่')+' · ⭐ = มีจุดที่ออกข้อเขียน',tip='กดการ์ดบทเพื่อเริ่มเรียน',ovt='แผนที่รวม 5 บท',ovs='เห็นเส้นเชื่อมข้ามบททั้งหมด',mig=MIGBC,
  emo='💧🍞🧈🥚🔑',ticks=cnt('"bc0"+'+NUM+'+"-kt2"'),done='Object.keys((J("bc"+'+NUM+'+"-tutor",{})||{}).done||{}).length',title=BIOT,
  file='',src=src(LF,4,MT),over='f.src="map/p0.html?v=2";',show='window.__show=i=>{if(i==null)location.hash="home";else if(T[i]){ls.set("bc-map-sub","tpat");go(T[i].id,"map");}};'),
'biochem-final':dict(nm='Biochem Final',g='bfg',k='bf-app-',map='bf-map-sub',mapname='Mind map',deep='#0E3735',kick='Biochemistry · Final',h1='DNA · Energy · Metabolism · <em>Nutrition</em>',
  lead='บท 6–14 ครบในที่เดียว · '+LEAD.format(m='Mind map')+' · ⭐ = มีจุดที่ออกข้อเขียน',tip='กดการ์ดบทเพื่อเริ่มเรียน',ovt='Mind map รวม 8 บท',ovs='เห็นภาพรวมทุกบทในหน้าเดียว',css=XSC,after=XS,cards=CRAMCARD,
  emo='🧬🏭🔥🍚🥑🥩🧩🥗',ticks='0',hasTicks=False,done='(J("bf-"+t.id+"-tdone",[])||[]).length',title=BIOT,
  file='',src=src(LF,1,'"mind.html?v=1&c="+t.id'),over='$("ovt").textContent="Mind map รวม 8 บท";f.src="mind.html?r=1&c=bf06&v=all";',extra=SHOWCRAM,route='  else if(h==="cram")showCram();',
  show='window.__show=i=>{if(i==null)location.hash="home";else if(T[i])go(T[i].id,"watch");};'),
}
import re as _r
for a in APPS.values(): a['emo']=[x for x in _r.findall(r'[^\ufe0f\u200d]\ufe0f?',a['emo'])]
