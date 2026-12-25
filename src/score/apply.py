#!/usr/bin/env python3
"""ต่อ score-1.js เข้ากับ 3 วิชา (รันซ้ำได้)"""
import os,re,glob
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'))+'/'
rd=lambda p:open(R+p,encoding='utf-8',newline='').read()
def wr(p,s): open(R+p,'w',encoding='utf-8',newline='').write(s)
def tag(p,src):
    s=rd(p)
    if 'score-1.js' in s: return
    i=s.index('<script');wr(p,s[:i]+f'<script src="{src}"></script>\n'+s[i:])
for a in('orchem','orchem-final'):
    old,new=f'{a}/learn/exam-kit-11.js',f'{a}/learn/exam-kit-12.js'
    if os.path.exists(R+old):
        s=rd(old);assert s.count('K="xk-"+opt.id+"-"')==1
        wr(new,s.replace('K="xk-"+opt.id+"-"','K="xk-"+(window.XK_PRE||"")+opt.id+"-"'));os.remove(R+old)
    for p in glob.glob(R+a+'/**/*.html',recursive=True)+[R+a+'/sw.js']:
        p=p[len(R):];s=rd(p);t=s.replace('exam-kit-11.js','exam-kit-12.js')
        if t!=s: wr(p,t)
    s=rd(a+'/index.html');pre={'orchem':'oc-','orchem-final':'ocf-'}[a]
    s=s.replace('const hist=id=>J("xk-"+id+"-hist"',f'const hist=id=>J("xk-{pre}"+id+"-hist"');assert f'"xk-{pre}"+id' in s;wr(a+'/index.html',s)
    for p in glob.glob(R+a+'/learn/s*.html'): tag(p[len(R):],'../score-1.js')
for p in('orchem/index.html','orchem/sim.html','orchem/boss.html'):
    s=rd(p)
    for x in('seen-','tab-','last'): s=s.replace('"app-'+x,'"ocg-'+x)
    wr(p,s)
for a,k in(('orchem','oc-cog-'),('biochem','bc-cog-')):
    s=rd(a+'/cog.html').replace('"cog-"+cid',f'"{k}"+cid');wr(a+'/cog.html',s)
s=rd('biochem/index.html')
if 'SCORE_CLASH' not in s:
    o='T.forEach(t=>{cp("app-tab-"+t.id';assert s.count(o)==1 and s.count('cp("app-last","bc-last")')==1
    i=s.index(o);j=s.index('cp("ap-map-sub"',i);wr('biochem/index.html',s[:i]+'if(!window.SCORE_CLASH){'+s[i:j]+'}'+s[j:])
for a in('orchem','orchem-final','biochem'):
    tag(a+'/index.html','score-1.js')
    s=rd(a+'/sw.js')
    if 'score-1.js' not in s: wr(a+'/sw.js',re.sub(r'(FILES *= *\[)',r'\1"score-1.js", ',s,count=1))
