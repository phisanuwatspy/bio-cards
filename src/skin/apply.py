"""คัดลอกธีมลงแต่ละแอป + ใส่ลิงก์ในหน้า + เพิ่มใน sw.js · รันซ้ำได้"""
import glob,os,re,shutil
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
APPS=['ap','ap-mid2','ap-final1','orchem','orchem-final','biochem','biochem-final','ap-final2']
HUB={'ap-final2':'skin-hub-f2-1.css'}  # แอปที่หน้าแรกต่างจากชุดอื่น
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
    for c in (HUB.get(a,'skin-hub-1.css'),'skin-page-1.css')+(('skin-sim-1.css',) if a=='ap-final2' else ()): shutil.copy(f'{R}/src/skin/{c}',d+c)
    print(a,len(pages)+1,'pages')
