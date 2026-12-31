#!/usr/bin/env python3
"""ใส่ฉากและเกมหาให้เจอเข้า hub: python3 src/world/install.py ap [ap-mid2 …]  (รันซ้ำได้ แล้วค่อยรัน src/skin/release.py)"""
import re,sys,shutil,time,os
W=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(os.path.dirname(W));V=time.strftime('%d%m%H%M')
for a in sys.argv[1:]:
    data=['world-scenes-1.js','world-quiz-f2-1.js'] if a=='ap-final2' else ['world-kit-1.js',f'world-{a}-1.js']
    F=[*data,'world-1.js','world-find-1.js']
    for f in F: shutil.copy(f'{W}/{f}',f'{R}/{a}/{f}')
    p=f'{R}/{a}/index.html';s=open(p,encoding='utf-8',newline='').read()
    s=re.sub(r'\n?<script src="world-[a-z0-9-]+\.js[^>]*></script>','',s).replace('<script src="recall-1.js?v=1"></script>','')
    tags=''.join(f'<script src="{f}?v={V}"></script>' for f in [*data,'world-1.js'])+f'<script src="recall-1.js?v=1"></script><script src="world-find-1.js?v={V}"></script>'
    k='<script src="voice-host-1.js?v=1"></script>';assert s.count(k)==1,a;s=s.replace(k,k+tags)
    if 'FIND.home()' not in s: k='revCard();HP.home();';assert s.count(k)==1,a;s=s.replace(k,k+'if(window.FIND)FIND.home();')
    if 'WORLD.init' not in s:
        pre=re.search(r'HP\.init\(\{[^\n]*?pre:"([^"]+)"',s)[1];k='HP.init({';assert s.count(k)==1,a
        s=s.replace(k,f'WORLD.init({{J,ls,pre:"{pre}",cur:()=>cur,tab:()=>tab,frames:()=>frames,locked:()=>examLock}});\n'+k)
    open(p,'w',encoding='utf-8',newline='').write(s)
    p=f'{R}/{a}/sw.js';s=open(p,encoding='utf-8',newline='').read();s=re.sub(r'"world-[a-z0-9-]+\.js", ?|, ?"world-[a-z0-9-]+\.js"','',s)
    k='"voice-host-1.js"';assert s.count(k)==1,a;s=s.replace(k,k+''.join(f',"{f}"' for f in F))
    if '"recall-1.js"' not in s: s=s.replace(k,k+',"recall-1.js"')
    open(p,'w',encoding='utf-8',newline='').write(s);print(a,'ok')
