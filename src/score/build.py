#!/usr/bin/env python3
"""สร้าง score-1.js: แยกคะแนนของ Orchem / Orchem Final / Biochem ออกจาก Bio 07–13 และ Dive
ทุกแอปบน github.io ใช้ localStorage ร่วมกัน เดิม Orchem เก็บที่ xk-s07-hist ซึ่งชนกับ Bio
จำแนกแต่ละครั้งที่สอบด้วย hash ของ 30 ตัวแรกของโจทย์ (ประวัติเก็บไว้ใน r.q[k][2]) รวมโจทย์รุ่นเก่าจาก git
ใช้: python3 src/score/build.py [path ของ repo bio-slides-]"""
import re,subprocess,sys,os,json
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'));BIO=sys.argv[1] if len(sys.argv)>1 else os.path.join(R,'../bio-slides-')
def git(repo,*a): return subprocess.run(['git','-C',repo,*a],capture_output=True).stdout.decode('utf-8','ignore')
def h(s):
    x=5381
    for u in memoryview(s.encode('utf-16-le')).cast('H'): x=((x*33)^u)&0xffffffff
    d='0123456789abcdefghijklmnopqrstuvwxyz';o=''
    while x: x,r=divmod(x,36);o=d[r]+o
    return o or '0'
def key(q):
    s=re.sub('<[^>]+>','',q).encode('utf-16-le')[:60];return s.decode('utf-16-le','surrogatepass')
def keys(repo,pat):
    S=set()
    files={f for f in git(repo,'log','--format=','--name-only').split('\n') if re.fullmatch(pat,f)}
    for f in files:
        blobs=set()
        for c in git(repo,'log','--format=%H','--',f).split():
            b=git(repo,'rev-parse',f'{c}:{f}').strip()
            if re.fullmatch('[0-9a-f]{40}',b): blobs.add(b)
        for b in blobs:
            for m in re.finditer(r'[{,\s]"?q"?\s*:\s*("(?:[^"\\]|\\.)*")',git(repo,'cat-file','blob',b)):
                try: S.add(h(key(json.loads(m[1]))))
                except Exception: pass
    return S
oc=keys(R,r'orchem/learn/(xk2-bank-s\d+\.js|s\d+\.html)');of=keys(R,r'orchem-final/learn/(xk2-bank-s\d+\.js|s\d+\.html)')
bc=keys(R,r'(biochem|dive/h/bc)/learn/(xk2-bank-s\d+\.js|s\d+\.html)');bi=keys(BIO,r'learn/(xk2-bank-s\d+\.js|s\d+\.html)')
JS=open(os.path.join(R,'src/score/score-1.src.js'),encoding='utf-8').read()
ids=lambda a,b:[f's{i:02}' for i in range(a,b)]
C={'orchem':dict(pre='oc-',to='xk-oc-',ids=ids(1,9),sh=ids(1,6)+['s07','s08'],own=oc,oth=bc|bi,cog='oc-cog-',mark='bc-last'),
 'orchem-final':dict(pre='ocf-',to='xk-ocf-',ids=ids(9,15),sh=ids(9,14),own=of,oth=bi,cog='',mark=''),
 'biochem':dict(pre='',to='',ids=ids(1,6),sh=ids(1,6),own=bc,oth=oc,cog='bc-cog-',mark='ocg-xplog')}
for a,c in C.items():
    o,x=c['own'],c['oth'];both=o&x;c=dict(c,app=a,own=' '.join(sorted(o-both)),oth=' '.join(sorted(x-both)))
    s=JS.replace('/*CFG*/{}',json.dumps(c,separators=(',',':')));open(os.path.join(R,a,'score-1.js'),'w',encoding='utf-8').write(s);print(a,len(o),len(x),'both',len(both),len(s))
