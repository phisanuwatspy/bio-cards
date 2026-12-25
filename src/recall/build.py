"""สร้าง <app>/recall-<ย่อ>-1.js จาก src/recall/<app>.txt
รูปแบบ:  ## บท   # หัวข้อ   "i คำถาม | คำตอบถูก | ลวง | ลวง" (i = ขั้นของแอนิเมชัน เริ่ม 0)
         * คำถามก่อนเลื่อนแถบ   = หัวข้อ section,section (ด่านท้ายหัวข้อ)   % หัวข้อ i (แอนิเมชันของ OrgoKit ตามลำดับ)
         ## film แล้ว @ฉาก คำถาม | คำตอบ (ใช้พากย์ด้วย: / = หยุดหายใจ, {เห็น=อ่าน})
         ## sim แล้ว & รหัส ภารกิจ | คำถาม | ถูก | ลวง | ลวง | อธิบาย
ใช้: python3 src/recall/build.py [app …]"""
import re,sys,json,os
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'
SHORT={'ap':'ap','ap-mid2':'apm','ap-final1':'apf','orchem':'oc','orchem-final':'ocf','biochem':'bc','biochem-final':'bf','drug-city':'dc'}
vis=lambda t:re.sub(r'\s+',' ',re.sub(r'\{([^=}]*)=[^}]*\}',r'\1',t).replace(' / ',' ')).strip()
def build(app):
    Q={'anim':{},'slide':{},'gate':{},'ok':{},'film':{},'sim':{}};ch=tp=None;warn=[];n=0;ok=False
    for no,l in enumerate(open(R+f'src/recall/{app}.txt',encoding='utf8'),1):
        l=l.strip()
        if not l: continue
        P=[x.strip() for x in l.split(' | ')]
        def item(p,tag):
            nonlocal n
            assert len(p)==4,(app,no,l);q,o=p[0],p[1:]
            if len(set(o))<3: warn.append(f'{no} ตัวเลือกซ้ำ {l}')
            if len(o[0])>max(map(len,o[1:]))+6: warn.append(f'{no} คำตอบถูกยาวเด่น {l}')
            if len(o[0])>2 and re.search(r'(?<![A-Za-z])'+re.escape(o[0])+r'(?![A-Za-z])',q): warn.append(f'{no} คำตอบอยู่ในคำถาม {l}')
            n+=1;return [q,o]
        if l.startswith('## '): ch=l[3:];tp=None;ok=False
        elif l.startswith('# '): tp=l[2:].strip();ok=False
        elif l.startswith('% '): tp=int(l[2:]);ok=True
        elif l[0]=='*': 
            it=item([P[0][1:].strip()]+P[1:],'s')
            if ok: Q['ok'].setdefault(ch,{})[tp]={'sl':it}
            else: Q['slide'].setdefault(ch,{})[tp]=it
        elif l.startswith('= '):
            a,b=l[2:].split(' ',1);Q['gate'].setdefault(ch,{})[a]=[x.strip() for x in b.split(',')]
        elif l[0]=='@': k,q=P[0][1:].split(' ',1);Q['film'][k]=[vis(q),vis(P[1])]
        elif l[0]=='&': _,i,m=P[0].split();Q['sim'][i]={'q':P[1],'o':P[2:5],'m':int(m),'e':P[5]}
        else:
            i,q=P[0].split(' ',1);d=Q['ok' if ok else 'anim'].setdefault(ch,{}).setdefault(tp,[]);i=int(i)
            while len(d)<i: d.append(None)
            assert len(d)==i,(app,no,l);d.append(item([q]+P[1:],'a'))
    def arr(d): return [d.get(i) for i in range(max(d)+1)]
    Q['ok']={k:arr(v) for k,v in Q['ok'].items()}
    if app in('ap','biochem-final'): Q['anim']={k:arr({int(a):b for a,b in v.items()}) for k,v in Q['anim'].items()}
    if app=='ap': Q['gate']={k:arr({int(a):b for a,b in v.items()}) for k,v in Q['gate'].items()}
    T=re.findall(r'\{"?id"?: ?"(\w+)"[^}]*?[,{ ]"?lec"?: ?(\d+)',open(R+app+'/index.html',encoding='utf8').read());ids=[None]*(max(int(b) for _,b in T)+1)
    for a,b in T: ids[int(b)]=a
    if app=='biochem-final': ids=[None]+[a for a in ids if a]   # โหมดดูของวิชานี้นับบทเป็น 1–8
    Q['ids']=ids;Q={k:v for k,v in Q.items() if v}
    s='/* คำถามดึงความจำ · สร้างจาก src/recall/'+app+'.txt */\nwindow.RQ='+json.dumps(Q,ensure_ascii=False,separators=(',',':'))+';\n'
    for p in (R+app+'/',): open(p+f'recall-{SHORT[app]}-1.js','w',encoding='utf8').write(s)
    print(app,'ข้อ',n,'film',len(Q.get('film',{})),'sim',len(Q.get('sim',{})),'ids',ids);[print('  !',w) for w in warn]
for a in sys.argv[1:] or [a for a in SHORT if os.path.exists(R+f'src/recall/{a}.txt')]: build(a)
