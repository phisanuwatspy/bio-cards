"""โหมดจัดหมวดเร็วในหน้า Sim: อ่าน <app>.txt -> <app>/sort-data-1.js + คัดลอก sort-1.js
รูปแบบ: ## บท | คำถาม / @ หมวด | กฎของหมวด | ที่มา / - คำ | เหตุผล / + คำ | เหตุผล (ตัวอย่างเสริม)   build.py [แอป ...]"""
import os,re,sys,json,shutil
H=os.path.dirname(os.path.abspath(__file__));R=os.path.abspath(H+'/../../..')
APPS=sys.argv[1:] or ['ap','ap-mid2','ap-final1','ap-final2','orchem','orchem-final','biochem','biochem-final']
bad=0
def err(*a):
    global bad;bad+=1;print('!',*a)
def load(a):
    D={};c=None
    for n,l in enumerate(open(f'{H}/{a}.txt',encoding='utf-8'),1):
        l=l.strip()
        if not l: continue
        f=[x.strip() for x in l[l.index(' ')+1:].split(' | ')];k=l[:l.index(' ')]
        if ' · ' in l: err(a,n,'มีจุดกลาง')
        if k=='##': c=D[f[0]]={'q':f[1],'g':[],'i':[]}
        elif k=='@':
            if len(f)!=3: err(a,n,'หมวดต้องมี 3 ช่อง',l)
            c['g'].append(f)
        elif k in '-+':
            if len(f)!=2: err(a,n,'คำต้องมี 2 ช่อง',l)
            c['i'].append([f[0],len(c['g'])-1,f[1]]+([1] if k=='+' else []))
        else: err(a,n,'อ่านไม่ออก',l)
    return D
if __name__=='__main__':
    tot=0
    for a in APPS:
        D=load(a)
        for ch,d in D.items():
            n=len(d['g']);T=[x[0] for x in d['i']];tot+=len(T)
            if not 4<=n<=7: err(a,ch,'จำนวนหมวด',n)
            if len(set(T))!=len(T): err(a,ch,'คำซ้ำ')
            if len(T)<14: err(a,ch,'คำน้อย',len(T))
            for k,g in enumerate(d['g']):
                if sum(x[1]==k for x in d['i'])<2: err(a,ch,g[0],'มีคำไม่ถึง 2')
                if len(g[0])>34: err(a,ch,'ชื่อหมวดยาว',g[0])
                w={x.lower() for x in re.findall(r"[A-Za-zα-ωΑ-Ω₀-₉0-9+°]{2,}",g[0])}
                w-={'cell','type','system'}
                for x in d['i']:
                    if x[1]==k and w&{y.lower() for y in re.findall(r"[A-Za-zα-ωΑ-Ω₀-₉0-9+°]{2,}",x[0])}: err(a,ch,'คำใบ้ชื่อหมวด:',g[0],'<-',x[0])
        open(f'{R}/{a}/sort-data-1.js','w',encoding='utf-8').write('window.SORTD='+json.dumps(D,ensure_ascii=False,separators=(',',':'))+';\n')
        shutil.copy(f'{H}/sort-1.js',f'{R}/{a}/sort-1.js')
        print(a,len(D),'บท',sum(len(d['i']) for d in D.values()),'คำ')
    print('รวม',tot,'ปัญหา',bad)
