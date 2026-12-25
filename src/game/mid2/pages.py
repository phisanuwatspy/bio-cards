"""maptab · mind · cog ของ ap-mid2 จาก ap-final1"""
import re,json,os,subprocess,shutil
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))+'/'
A=R+'ap-final1/';B=R+'ap-mid2/'
h=open(B+'index.html',encoding='utf-8').read()
T=json.loads(re.sub(r',e:"[^"]*",lec:(\d+),',r',"lec":\1,',re.search(r'const T=(\[.*?\]);',h,re.S)[1]))
COL={t['id']:re.search(r'--%s:(#\w+)'%t['id'],h)[1] for t in T}
SR=re.search(r'const SRCF=(\{.*?\});',open(B+'apm-kit-1.js',encoding='utf-8').read())[1]
js=lambda o:json.dumps(o,ensure_ascii=False)
def one(s,a,b,n=1):
    assert a in s,a; return s.replace(a,b)
def sub(s,p,r):
    s2,n=re.subn(p,lambda m:r,s,flags=re.S);assert n,p;return s2
BR=re.search(r'--brand:(#\w+)',h)[1]
def common(s):
    s=s.replace('#30407A',BR).replace('"c20"','"c10"').replace('apf-','apm-');return s
m=open(A+'maptab.html',encoding='utf-8').read()
m=sub(m,r'const PAL=\{.*?\};','const PAL=%s;'%js(COL));m=one(m,'q.get("lec")||c.slice(1)','q.get("lec")||c.slice(1)-9');m=common(m)
open(B+'maptab.html','w',encoding='utf-8').write(m)
s=open(A+'mind.html',encoding='utf-8').read()
s=sub(s,r'const CHS=\[\[.*?\]\];','const CHS=%s;'%js([[t['id'],t['no'],t['sh'],COL[t['id']]] for t in T]));s=sub(s,r'const SRCF=\{.*?\};','const SRCF=%s;'%SR)
s=one(s,'รวม 6 บท','รวม 10 บท');s=one(s,'mm-data-f-1.js','mm-data-m-1.js');s=one(s,'root:"Endocrine · A&P Final 1",sub:"บท 20–25 · 6 บท"','root:"Nervous system · A&P Mid 2",sub:"บท 10–19 · 10 บท"');s=s.replace('A&P Final 1','A&P Mid 2');s=common(s)
open(B+'mind.html','w',encoding='utf-8').write(s)
g=open(A+'cog.html',encoding='utf-8').read()
g=sub(g,r'const CHS=\{.*?\};','const CHS=%s;'%js({t['id']:[t['no'],t['sh'],COL[t['id']]] for t in T}));g=sub(g,r'const SRCF=\{.*?\};','const SRCF=%s;'%SR)
g=one(g,'cog-data-f-1.js','cog-data-m-1.js').replace('A&P Final 1','A&P Mid 2');g=common(g)
open(B+'cog.html','w',encoding='utf-8').write(g)
shutil.copy(R+'src/game/mid2/cog-data-m-1.js',B)
J='/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc'
d=subprocess.run([J,'src/game/mid2/mind.js'],cwd=R,capture_output=True,text=True).stdout;assert 'MM.c19' in d,d[:300]
open(B+'mm-data-m-1.js','w',encoding='utf-8').write(d)
for f in('maptab.html','mind.html','cog.html'):
    x=open(B+f,encoding='utf-8').read();print(f,'เหลือค่าเก่า:',re.findall(r'.{12}(?:c2[0-5]"|Endocrin|Final 1|apf).{12}',x))
