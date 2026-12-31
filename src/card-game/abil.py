"""ความสามารถเฉพาะใบ: อ่าน ab-*.txt แล้วเติม c['a']={n:ชื่อ,c:ATP,x:[[จังหวะ,[[ผล,ค่า],…]],…],k:โจมตี,h:เลือด} ให้การ์ด
ตรวจ: ลำดับตรงชื่อการ์ด, ชื่อความสามารถไม่ซ้ำ, ผลไม่ซ้ำกันในประเภทเดียวกัน · พลังโจมตีและเลือดคิดจากงบตาม ATP หักมูลค่าความสามารถ"""
import os,re,collections
H=os.path.dirname(os.path.abspath(__file__))+'/'
# มูลค่าต่อหน่วย (ลงสนามครั้งเดียว)
EFF={'dm':1,'bk':.8,'he':.9,'ha':1.8,'hf':.7,'dr':2.5,'at':3,'po':1.7,'wk':.9,'st':7,'vu':3,'ak':2,'bf':4,'bh':2,'b1':1.6,'nx':.6,'hi':1.4,'di':2,'da':2,'dc':2,'dh':1.6,'ex':.55,'si':5,'rv':6,'mx':2.5,'px':3,'rl':5,'tt':4,'rd':1.2,'cl':2,'th':2.5}
PAS={'gd':.5,'th':2,'ar':3.5,'au':5,'pi':1,'im':1,'pz':4,'gr':3.5,'rg':1.5,'by':3}
TR={'s':1,'t':2.3,'r':3,'w':1.2,'h':1.6,'d':.6}
BUD={1:9,2:17,3:26}
def parse(code,spell):
    out=[]
    for part in ([code] if spell else code.split(';')):
        tr,ef=('c',part.split()) if spell else (part.split()[0],part.split()[1:])
        l=[]
        for e in ef:
            k,n=(e[:2],int(e[2:] or 1));assert k in (PAS if tr=='p' else EFF),(code,e);l.append([k,n])
        assert l and (spell or tr=='p' or tr in TR),code;out.append([tr,l])
    return out
def add(cards,sub):
    rows=[]
    ch=''
    for l in open(H+f'ab-{sub}.txt',encoding='utf-8'):
        l=l.rstrip('\n')
        if l.startswith('@'): ch=l[1:]
        elif l and l[0]!='#': rows.append((ch,*l.split('|')))
    assert len(rows)==len(cards),(sub,len(rows),len(cards));spell=sub in('orchem','biochem')
    for (ch,pre,name,cost,code),c in zip(rows,cards):
        assert ch==c['c'] and pre.lower() in c['n'].lower(),(ch,pre,c['c'],c['n'])
        cost=int(cost);x=parse(code,spell);a={'n':name,'c':cost,'x':x}
        if spell:   # เวทที่อ่อนกว่างบ เติมตัวเลขทีละ 1 ให้ผลที่ปรับได้
            l=x[0][1];up=[e for e in l if e[0] in('dm','bk','he','hf','ha','rd')];j=0
            while up and sum(EFF[k]*n for k,n in l)<{1:5,2:11.5,3:18}[cost]: up[j%len(up)][1]+=1;j+=1
        else:
            v=sum((PAS[k] if t=='p' else EFF[k]*TR[t])*n for t,l in x for k,n in l);left=max(4,BUD[cost]-v)
            g=any(k=='gd' for t,l in x for k,n in l if t=='p')
            r=.22 if g else (.34,.44,.54)[sum(map(ord,c['i']))%3]   # ตัวกันเน้นเลือด ตัวอื่นเอียงต่างกันไป
            a['k']=max(1,round(left*r/1.9));a['h']=max(2,round(left-a['k']*1.9))
        c['a']=a
def check(out):
    n=collections.Counter(c['a']['n'] for v in out.values() for c in v);d=[k for k,z in n.items() if z>1]
    for g in (('drug','ap'),('orchem','biochem')):
        s=collections.defaultdict(list)
        for q in g:
            for c in out[q]: s[(str(sorted((t,sorted(map(tuple,l))) for t,l in c['a']['x'])))].append(c['n']+'/'+c['a']['n']+'/'+c['c'])
        for k,z in s.items():
            if len(z)>1: d.append((k,z))
    return d
