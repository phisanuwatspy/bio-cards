"""คัดลอกธีมลงแต่ละแอป + ใส่ลิงก์ในหน้า + เพิ่มใน sw.js · รันซ้ำได้"""
import glob,os,re,shutil
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
APPS=['ap','ap-mid2','ap-final1','orchem','orchem-final','biochem','biochem-final','ap-final2']
HUB={a:'skin-hub-f2-1.css' for a in APPS}  # ทุกวิชาใช้หน้าแรกแบบเกมแล้ว
for a in APPS:
    d=f'{R}/{a}/'
    pages=[p for pat in ('c[0-9]*-x*.html','learn/*.html','cog.html','mind.html','maptab.html','cram.html','docs.html','sim.html') for p in sorted(glob.glob(d+pat))]
    for p,css in [(d+'index.html',HUB.get(a,'skin-hub-1.css'))]+[(p,'skin-page-1.css') for p in pages]+[(p,'skin-sim-1.css') for p in pages if p.endswith('sim.html')]:
        s=open(p,encoding='utf-8',newline='').read()
        if css in s: continue
        rel='../' if '/learn/' in p else ''
        assert '</head>' in s,p
        s=s.replace('</head>',f'<link rel="stylesheet" href="{rel}{css}">\n</head>',1)
        open(p,'w',encoding='utf-8',newline='').write(s)
    for c in (HUB.get(a,'skin-hub-1.css'),'skin-page-1.css')+('skin-sim-1.css',): shutil.copy(f'{R}/src/skin/{c}',d+c)
    print(a,len(pages)+1,'pages')
    # sw.js: เก็บให้ครบทุกไฟล์ที่หน้าเว็บใช้ (ยกเว้นเสียงและตัว sw เอง)
    old=d+'skin-hub-1.css'
    if os.path.exists(old): os.remove(old)
    p=d+'sw.js';s=open(p,encoding='utf-8',newline='').read();m=re.search(r'const FILES *= *\[(.*?)\]',s,re.S)
    L=[x for x in re.findall(r'"([^"]+)"',m[1]) if x=='./' or os.path.exists(d+x)]
    L+=[f for f in sorted(os.path.relpath(f,d) for f in glob.glob(d+'**/*',recursive=True) if os.path.isfile(f)) if f not in L and re.search(r'\.(html|js|css|png|webmanifest|svg|json|woff2)$',f) and f!='sw.js']
    s=s[:m.start()]+'const FILES=['+', '.join(f'"{x}"' for x in L)+']'+s[m.end():];open(p,'w',encoding='utf-8',newline='').write(s);print('  sw',len(L))
