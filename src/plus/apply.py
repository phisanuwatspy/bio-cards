"""ติดตั้ง hub-plus ใน index.html ของ 8 วิชา (รันซ้ำได้: ถ้าใส่แล้วจะแค่คัดลอกไฟล์ใหม่) · python3 src/plus/apply.py"""
import json,os,re,shutil
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TP=json.load(open(R+'/src/plus/topics.json',encoding='utf-8'))
EG={'ap':'Na⁺ channel','ap-mid2':'reflex','ap-final1':'insulin','ap-final2':'osteoclast','orchem':'hybridization','orchem-final':'SN2','biochem':'Km','biochem-final':'glycolysis'}
AP=[['สไลด์ 12','เลขหน้าในไฟล์สไลด์ของบทนั้น'],['⭐','จุดที่สไลด์หรืออาจารย์เน้นไว้']]
OC=[['ไฟล์ · หน้า','หน้าในไฟล์ PDF เอกสารประกอบการสอน แตะเพื่อเปิดดู'],['ข้อมูลเสริม','ไม่อยู่ในเอกสาร เพิ่มเพื่อให้เข้าใจง่ายขึ้น']]
SYM={'orchem':OC,'orchem-final':OC,'biochem':[['ข้อมูลเสริม','ไม่อยู่ในเอกสาร เพิ่มเพื่อให้เข้าใจง่ายขึ้น'],['⭐','จุดที่เอกสารเน้นไว้']],
     'biochem-final':[['ข้อมูลเสริม','ไม่อยู่ในสไลด์ เพิ่มให้เข้าใจง่ายขึ้น'],['⭐','ตรงกับแนวข้อสอบปลายภาค'],['สไลด์ 12','เลขหน้าในไฟล์ PDF ของบทนั้น']]}
for a in TP:
    for f in ('hub-plus-1.js','hub-plus-1.css'): shutil.copy(f'{R}/src/plus/{f}',f'{R}/{a}/{f}')
    p=f'{R}/{a}/index.html';s=open(p,encoding='utf-8',newline='').read()
    if 'HP.init(' in s: print(a,'คัดลอกไฟล์แล้ว');continue
    def rep(x,y,n=1):
        global s
        assert s.count(x)==n,(a,s.count(x),x[:80]);s=s.replace(x,y)
    def sub(r,y):
        global s
        s,n=re.subn(r,lambda m:y,s,count=1,flags=re.S);assert n==1,(a,r[:80])
    pre=re.search(r'J\("([\w-]+-)rc",',s)[1]
    boss=re.search(r'J\("([\w-]+-boss-)"',s)[1];sim=re.search(r'J\("([\w-]+-sim-)"',s)[1]
    last=re.search(r'parse\(ls\.get\("([\w-]+-last)"\)',s)[1]
    dn=re.search(r'const dn=(.+?);tutor',s)[1].replace('t.id','id')
    hk=re.search(r'const hist=id=>J\((.+?)"-hist"',s)[1]
    sub(r'(?<=</style>\n)(?=<link rel="stylesheet" href="skin-hub)','')
    s=re.sub(r'(<link rel="stylesheet" href="skin-hub-f2-1\.css[^>]*>)',r'\1\n<link rel="stylesheet" href="hub-plus-1.css">\n<script src="hub-plus-1.js"></script>',s,count=1)
    rep('<div class="sec-h"><h2>บทเรียน</h2>','<div class="hp-tools" id="hpTools"></div>\n    <div class="panel hp-start" id="hpStart" hidden></div>\n    <div class="sec-h"><h2>บทเรียน</h2>')
    rep('<div class="duo">','<div class="panel" id="hpWeak" hidden></div>\n    <div class="duo">')
    rep('    <span class="xpchip"','    <button type="button" class="ib hp-s" id="hpSearch" aria-label="ค้นหา" title="ค้นหา ( / )"><svg class="i" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg></button>\n    <span class="xpchip"')
    # คะแนนสูงสุดนับเฉพาะชุดเต็ม ไม่นับการฝึกเฉพาะหัวข้อ
    rep('const best=id=>{const h=hist(id);','const best=id=>{const h=hist(id).filter(x=>!x.x);')
    rep('xp+=Math.round((a.p||0)/2);if(a.p===100)perfect=true;','xp+=Math.round((a.p||0)/(a.x?10:2));if(a.p===100&&!a.x)perfect=true;')
    rep('"ทำข้อสอบในแท็บ สอบ 1 ชุด","+ตามคะแนน"','"ทำข้อสอบ 1 ชุด","ตามคะแนน"')
    rep('"+40 ขึ้นไป"','"+40 ขึ้นไป"')
    rep('.map(([d,t,x])=>`<div class="qrow ${d?"done":""}"><i>${d?"✓":""}</i><span>${t}</span><small>${x} XP</small></div>`)','.map(([d,t,x],i)=>`<button type="button" data-q="${i}" class="qrow ${d?"done":""}"><i>${d?"✓":""}</i><span>${t}</span><small>${x==="ตามคะแนน"?"XP ตามคะแนน":x+" XP"}</small></button>`)')
    # การ์ดบท
    rep("Math.round(n/TABS.length*100)","HP.pct(t.id)")
    s,n=re.subn(r"\n    el\.title='เปิดแล้ว '[^\n]*",'',s);assert n==1,a
    i=s.index("(n||b!=null||bo.stars?'<span class=\"meta\">");j=s.index("+'</span>'+CHV;",i)
    s=s[:i]+"HP.meta(t.id)"+s[j:]
    s,n=re.subn(r"b=best\(t\.id\),s=seen\(t\.id\),n=TABS\.filter\(x=>s\[x\[0\]\]\)\.length,bo=J\([^\n]*?\),ms=[^\n]*?;\n",'',s);
    if n!=1: s,n=re.subn(r"\n    const b=best\(t\.id\)[^\n]*",'',s);assert n==1,(a,'cardvars')
    else: s=s.replace("    const     const el=","    const el=").replace("    const \n","")
    rep('el.onclick=()=>go(t.id,lastTab(t.id));','el.onclick=()=>HP.open(t.id);')
    i=s.index('  let last=null;try{last=JSON.parse(ls.get("'+last+'")',s.index('function renderHome(){'));j=s.index('  $("cnt").textContent=',i)
    s=s[:i]+'  HP.resume();\n'+s[j:]
    s,n=re.subn(r'\$\("cnt"\)\.textContent="เริ่มแล้ว "\+[^\n]*?\.length\+" / "','$("cnt").textContent="เริ่มแล้ว "+T.filter(t=>HP.started(t.id)).length+" / "',s,count=1);assert n==1,(a,'cnt')
    rep('  revCard();\n','  revCard();HP.home();\n')
    # ทบทวน: ยังไม่มีข้อที่พลาด = ไม่ต้องแสดงการ์ดเปล่า
    rep('function revCard(){const s=rcStat(),b=$("rev");','function revCard(){const s=rcStat(),b=$("rev");b.hidden=!s.all;')
    rep("""b.innerHTML='<span class="no">'+s.due+'</span>""","""b.innerHTML='<span class="no">'+(s.due||'✓')+'</span>""")
    # แถบบน
    sub(r"(?<=renderGame\(g?\.?lv\);)$^",'') if False else None
    i=s.index('function renderGame(){');j=s.index('  return g;}',i);s=s[:j]+'  HP.tick();\n'+s[j:]
    rep('if(k==="learn")wireLearn(f);});','if(k==="learn")wireLearn(f);HP.frame(k,f,t.id);});')
    rep('  const was=examLock;examLock=lk&&LEARN[tab];','  if(!pendingMode)HP.sync(d,cur,tab);\n  const was=examLock;examLock=lk&&LEARN[tab];if(examLock&&!was)HP.closeNext();')
    rep('$("homeBtn").disabled=examLock;','$("homeBtn").disabled=$("hpSearch").disabled=examLock;')
    rep('function showHome(){','function showHome(){HP.closeNext();')
    n={c:[len(t['lab']),len(t['tut'])] for c,t in TP[a].items()}
    init=('HP.init({app:%s,pre:%s,T,TABS,J,ls,best,seen,go,toast,last:%s,rc:rcStat,n:%s,eg:%s,sym:%s,motion:%s,\n'
      '  xk:id=>%s"-",tdone:id=>%s,boss:id=>J("%s"+id,{})||{},sim:id=>Object.keys(J("%s"+id,{})||{}).length,\n'
      '  cur:()=>cur,frames:()=>frames,locked:()=>examLock,closeMenu:()=>openMenu(false),refresh:()=>{if(home.hidden)renderGame();else renderHome();}});\n')%(
      json.dumps(a),json.dumps(pre),json.dumps(last),json.dumps(n,separators=(',',':')),json.dumps(EG[a],ensure_ascii=False),json.dumps(SYM.get(a,AP),ensure_ascii=False,separators=(',',':')),'false' if a=='biochem-final' else 'true',hk,dn,boss,sim)
    k=s.rindex('\nroute();\n})();');s=s[:k+1]+init+s[k+1:]
    open(p,'w',encoding='utf-8',newline='').write(s)
    q=f'{R}/{a}/sw.js';w=open(q,encoding='utf-8',newline='').read()
    w,n=re.subn(r'(const FILES *= *\[)',r'\1"hub-plus-1.css", "hub-plus-1.js", "search-1.js", ',w,count=1);assert n==1
    # เสียงพากย์ที่เคยฟังแล้วเก็บแยก ไม่ถูกล้างเมื่ออัปเดตเวอร์ชัน
    w,n=re.subn(r'k *!== *VERSION','k!==VERSION&&!k.endsWith("voice")',w,count=1);assert n==1
    w,n=re.subn(r'caches\.open\(VERSION\)(\.then\(c *=> *c\.put\((r|req), *(cp|copy)\)\))',lambda m:'caches.open(/\\/voice\\//.test(%s.url)?PREFIX+"voice":VERSION)%s'%(m[2],m[1]),w,count=1);assert n==1,(a,'sw put')
    if 'PREFIX' not in re.sub(r'PREFIX\+"voice"','',w): w=re.sub(r'(const VERSION *= *"[^"]*";)',r'\1const PREFIX="bf-final-";',w,count=1)
    open(q,'w',encoding='utf-8',newline='').write(w)
    print(a,pre,boss,last,hk,'|',dn[:70])
