"""สร้าง sim.html + sim-kit-1.js + sim-data-1.js ของแต่ละวิชา"""
import re,json,os,sys,shutil
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'
from conf import APPS
from chap import CH
base=open(R+'ap-final2/sim.html',encoding='utf-8').read()
CSS='''.stage{aspect-ratio:640/420}.stage svg text{font-family:"IBM Plex Sans Thai Looped",system-ui,sans-serif}
.sl{grid-template-columns:minmax(96px,132px) minmax(0,1fr) auto}.sl output{min-width:46px}.pk{margin:10px 0 2px}.pk>b{display:block;font-size:14px;margin-bottom:6px}
.stage .big{display:none}#seg{display:none}
'''
def one(s,a,b): assert s.count(a)==1,(s.count(a),a[:80]);return s.replace(a,b)
for app in (sys.argv[1:] or APPS):
    p=f'{R}src/game/sims/{app}.js'
    if not os.path.exists(p): continue
    C=APPS[app];ch=CH[app];s=base;d0=next(iter(ch))
    s=re.sub(r'<title>.*?</title>',f'<title>{C["nm"].replace("&","&amp;")} · Sim Lab</title>',s)
    s=one(s,'</style>',CSS+'</style>')
    s=re.sub(r'\(q\.get\("c"\)\|\|"c26"\)',f'(q.get("c")||"{d0}")',s)
    acc={i:v[2] for i,v in ch.items()}
    s=re.sub(r'const ACC=\{.*?\};',lambda m:'const ACC='+json.dumps(acc)+';',s,count=1)
    s=s.replace('||"#9A5B12"','||"'+acc[d0]+'"')
    i=s.index('/* ================= SIMS ================= */');j=s.index('const sims=SIMS[CID]||SIMS.c26;')
    s=s[:i]+'const SIMS={};Object.keys(window.SIMS).forEach(k=>SIMS[k]=[window.SIMS[k]].map(x=>({id:x.id,name:x.name,sub:x.sub,missions:x.missions.map(m=>m[0]),mount(){const st=window.simMount(x,{$,fb,why,complete});loop(dt=>st(dt));}})));\n'+s[j:]
    s=one(s,'const sims=SIMS[CID]||SIMS.c26;',f'const sims=SIMS[CID]||SIMS["{d0}"];')
    s=re.sub(r'const TT=\{.*?\};',lambda m:'const TT='+json.dumps({i:f'บท {v[0]} · {v[1]}' for i,v in ch.items()},ensure_ascii=False)+';',s,count=1)
    s=one(s,'<script>\n(function(){','<script src="sim-kit-1.js"></script>\n<script src="sim-data-1.js"></script>\n<script>\n(function(){')
    s=s.replace('"ap2-seen-"','"'+C['k']+'seen-"').replace('"ap2-',f'"{C["g"]}-')
    # XP ขึ้นทันทีในแถบบน
    s=one(s,'LS.set("%s-xplog",ev.slice(-400));'%C['g'],'LS.set("%s-xplog",ev.slice(-400));if(parent!==window&&parent.__xpRefresh)parent.__xpRefresh();'%C['g'])
    assert 'ap2' not in s and 'c26' not in s,re.findall(r'.{40}(?:ap2|c26).{20}',s)[:3]
    open(R+app+'/sim.html','w',encoding='utf-8').write(s)
    shutil.copy(R+'src/game/sim-kit.js',R+app+'/sim-kit-1.js');shutil.copy(p,R+app+'/sim-data-1.js');shutil.copy(R+'src/skin/skin-sim-1.css',R+app+'/')
    print(app,len(s))
