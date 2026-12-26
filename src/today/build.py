"""หน้า "วันนี้" รวมทุกวิชา: ดึงรายชื่อบท สี ชื่อ key และคลังข้อสอบจากแต่ละวิชา -> today/data-1.js
และทำ today/recall-all-1.js จาก recall-1.js ตัวเดียวกับที่ทุกวิชาใช้ · รันซ้ำได้: python3 src/today/build.py"""
import json,os,re,shutil
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));O=R+'/today/'
rd=lambda p:open(R+'/'+p,encoding='utf-8').read()
APPS=[('ap','A&P 01–09'),('ap-mid2','A&P Mid 2'),('ap-final1','A&P Final 1'),('ap-final2','A&P Final 2'),('orchem','Orchem 01–07'),('orchem-final','Orchem Final'),('biochem','Biochem 1–5'),('biochem-final','Biochem Final')]
def one(r,s,f=0):
    m=re.search(r,s,f);assert m,r;return m[1]
out=[]
for a,name in APPS:
    h=rd(a+'/index.html');b=rd(a+'/boss.html')
    pre=one(r'HP\.init\(\{[^\n]*?pre:"([^"]+)"',h)
    t=h[h.index('const T=['):];t=t[:t.index('];')]
    ch={}
    for o in re.findall(r'\{[^{}]*\}',t):
        g=lambda k:one(r'"?\b'+k+r'"?\s*:\s*"([^"]*)"',o)
        ch[g('id')]={'n':g('no'),'t':g('sh').replace(' · ',', ')}
    if 'const CHS={"' in b:
        for k,v in json.JSONDecoder().raw_decode(b[b.index('const CHS={"')+10:])[0].items(): ch[k]['f']=[x.split('?')[0] for x in v['f']]
    else:
        for k in ch: ch[k]['f']=[k+'-1.js']
    for k,v in ch.items():
        for f in v['f']: assert os.path.exists(f'{R}/{a}/{f}'),(a,f)
    xk=one(r'\bxk:id=>([^,]+),tdone',h)   # เช่น "xk-oc-"+id+"-"
    xk=xk.replace('id.slice(1)','"#"');xk=''.join('*' if x=='id' else x.strip('"') for x in xk.split('+'))
    out.append({'a':a,'n':name,'pre':pre,'c':one(r'--brand:(#[0-9A-Fa-f]{6})',h),'last':one(r'\blast:"([^"]+)"',h),'seen':one(r'const seen=id=>J\("([^"]+)"',h),'xk':xk,'ch':ch})
    print(a,pre,out[-1]['c'],out[-1]['last'],out[-1]['seen'],xk,len(ch))
open(O+'data-1.js','w',encoding='utf-8').write('/* สร้างจาก src/today/build.py */\nwindow.SUBJ='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n')
s=rd('ap/recall-1.js')
def rep(x,y):
    global s
    assert s.count(x)==1,x;s=s.replace(x,y)
rep('(function(){\n"use strict";\nconst PRE=window.RC_PRE||"anp-",K=','window.RCF=function(PRE){\n"use strict";\nconst K=')
rep('window.RC={ask,','return {ask,')
i=s.rindex('})();');s=s[:i]+'};'+s[i+5:]
open(O+'recall-all-1.js','w',encoding='utf-8').write(s.lstrip())
shutil.copy(R+'/src/plus/lines-1.js',O+'lines-1.js')
