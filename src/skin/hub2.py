"""ปรับหน้าแรก/หน้าเรียนรอบ 2 (ธ.ค. 2026): การ์ดวงแหวน · เรียนต่อ · ไอคอนโหมดดู · พาเลตเดียวกัน · รันซ้ำได้"""
import re,os,shutil
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
APPS=['ap','ap-mid2','ap-final1','orchem','orchem-final','biochem','biochem-final','ap-final2']
rd=lambda p:open(p,encoding='utf-8',newline='').read()
def wr(p,s): open(p,'w',encoding='utf-8',newline='').write(s)
def one(s,a,b,w):
    assert s.count(a)==1,(w,s.count(a),a[:60]); return s.replace(a,b)
S=lambda d:'<svg viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>'
IC={'🎬':S('<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="M8 5v14M16 5v14M3.5 9.5H8M3.5 14.5H8M16 9.5h4.500M16 14.5h4.500"/>')+'<span class="lb">หนังสั้น</span>',
 '🔊':S('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11"/>')+'<span class="lb">เสียงพากย์</span>',
 '✨':S('<path d="M9 17.500V6l10-2v11.500"/><circle cx="6.500" cy="17.500" r="2.500"/><circle cx="16.500" cy="15.500" r="2.500"/>')+'<span class="lb">เอฟเฟกต์</span>',
 '<b style="font:700 18px/1 sans-serif">?</b>':S('<circle cx="12" cy="12" r="8.500"/><path d="M9.700 9.700a2.400 2.400 0 1 1 3.500 2.100c-.8.450-1.200.9-1.200 1.700M12 16.300v.01"/>')+'<span class="lb">คำถาม</span>'}
for a in APPS:
    d=f'{R}/{a}/'
    for c in ('skin-hub-f2-1','skin-page-1','skin-sim-1','skin-dark-1'): shutil.copy(f'{R}/src/skin/{c}.css',d)
    p=d+'index.html';s=rd(p);pal=''.join(f'--{k}:{re.search("--"+k+":([^;]+);",s)[1]};' for k in ('bg','surface','ink','muted','line','soft'))
    if 'class="now"' not in s:
        s=re.sub(r'(<p class="lead">)(.*?)</p>',lambda m:m[1]+m[2].split(' · ')[0]+'</p>',s,count=1)
        star=re.search(r'⭐ = [^<"]+',rd(p).split('class="lead"')[1][:900]); star=star[0].strip() if star else ''
        m=re.search(r'<button type="button" class="resume" id="resume" hidden></button>\s*<button type="button" class="resume rev" id="rev"></button>\s*<div class="grid" id="grid"></div>',s);assert m,a
        s=s.replace(m[0],'<div class="now"><button type="button" class="resume" id="resume"></button><button type="button" class="resume rev" id="rev"></button></div>\n    <div class="sec-h"><h2>บทเรียน</h2><span id="cnt"></span></div>\n    <div class="grid" id="grid"></div>'+(f'\n    <p class="tip">{star}</p>' if star else ''))
        s=one(s,'<h3>🎯 ภารกิจวันนี้</h3>','<h3>ภารกิจวันนี้<span id="qn"></span></h3>',a)
        s=one(s,'<h3>🏅 เหรียญ</h3>','<h3>เหรียญ<span id="bn"></span></h3>',a)
        i=s.index("el.innerHTML='<div class=\"top\"><span class=\"no\">'+t.no");j=s.index("</i></div>';",i)+len("</i></div>';")
        s=s[:i]+'''el.title='เปิดแล้ว '+n+'/'+TABS.length+' โหมด';
    el.innerHTML='<span class="ring" style="--p:'+Math.round(n/TABS.length*100)+'"><i aria-hidden="true">'+t.e+'</i></span>'+
      '<span class="tx"><span class="k">บท '+t.no+'</span><b class="t">'+t.sh+(t.st?'\u00a0⭐':'')+'</b><span class="th">'+t.th+'</span>'+
      (n||b!=null||bo.stars?'<span class="meta"><span>'+(b!=null?'สอบ <b>'+b+'%</b>':'ยังไม่สอบ')+'</span><span>Boss <span class="st">'+("★".repeat(bo.stars||0)+"☆".repeat(3-(bo.stars||0)))+'</span></span>'+(ms?'<span>Sim <b>'+ms+'</b></span>':'')+'</span>':'')+'</span>'+CHV;'''+s[j:]
        i=s.index("  m.innerHTML='<div class=\"top\">");j=s.index("\n",i);old=s[i:j]
        t=re.search(r'<b class="t">(.*?)</b><span class="th">(.*?)</span>',old)
        s=s[:i]+"  m.innerHTML='<span class=\"ring\"><i>'+ico(\"map\")+'</i></span><span class=\"tx\"><b class=\"t\">"+t[1]+"</b><span class=\"th\">"+t[2]+"</span></span>'+CHV;"+s[j:]
        s=one(s,'function renderHome(){','const CHV=\'<svg class="i ch" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>\';\nfunction renderHome(){',a)
        s=one(s,'  }else r.hidden=true;','''  }else{const t=T[0];r.hidden=false;r.style.setProperty("--c","var("+t.c+")");
    r.innerHTML='<span class="no">'+t.no+'</span><span class="tx"><small>เริ่มที่บทแรก</small><b>'+t.sh+'</b></span><span class="go"><svg class="i" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>';r.onclick=()=>go(t.id,TABS[0][0]);}
  $("cnt").textContent="เริ่มแล้ว "+T.filter(t=>TABS.some(x=>seen(t.id)[x[0]])).length+" / "+T.length+" บท";''',a)
        s=one(s,'  $("xpchip").innerHTML=','  $("qn").textContent=Q.filter(x=>x[0]).length+" / "+Q.length;$("bn").textContent=BD.filter(x=>x[3]).length+" / "+BD.length;\n  $("xpchip").innerHTML=',a)
        s=one(s,'function heroFx(){const cv=$("fx");if(!cv)return;','function heroFx(){const cv=$("fx");if(!cv||getComputedStyle(cv).display==="none")return;',a)
        wr(p,s)
    # ดู: ไอคอน + ชื่อปุ่ม
    p=d+'cine-4.js';s=rd(p)
    if 'class="lb"' not in s:
        for k,v in IC.items(): s=one(s,'>'+k+'</button>','>'+re.sub(r'(\.\d)00\b',r'\1',v)+'</button>',a)
        s=one(s,"else b.textContent=cfg.spd+'×'","else b.innerHTML=cfg.spd+'×<span class=\"lb\">ความเร็ว</span>'",a);wr(p,s)
    # ลิงก์ธีม + พาเลตเดียวกับหน้าแรก
    for f in ('watch.html','boss.html'):
        s=rd(d+f)
        if 'skin-dark-1.css' not in s: wr(d+f,s.replace('</head>','<link rel="stylesheet" href="skin-dark-1.css">\n</head>',1))
    for f in ('sim.html','review.html'):
        s=rd(d+f)
        if 'id="pal"' not in s: wr(d+f,s.replace('</head>',f'<style id="pal">:root{{{pal}}}</style>\n</head>',1))
    p=d+'sw.js';s=rd(p)
    if 'skin-dark-1.css' not in s: wr(p,re.sub(r'(const FILES *= *\[)',r'\1"skin-dark-1.css", ',s,count=1))
    print(a,pal)
