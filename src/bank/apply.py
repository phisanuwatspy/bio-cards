#!/usr/bin/env python3
"""ตัวเลือกข้อสอบแบบต้องแม่นจริง: src/bank/<app>.txt → เขียนทับตัวเลือกในคลังของแอป (รันซ้ำได้)
รูปแบบ   @c01            บท
         12| ลวง | ลวง | ลวง          แทนตัวลวงทั้ง 3 ของข้อที่ 12 (นับจาก 0)
         12| ลวง | ลวง | ลวง |= ถูก   แก้ถ้อยคำของข้อถูกด้วย
         12q| โจทย์ใหม่   ·   12e| เหตุผลใหม่
ใช้: python3 src/bank/apply.py <app> …   (เพิ่ม --check เพื่อตรวจอย่างเดียว)"""
import re,sys,json,glob,os
R=os.path.dirname(os.path.abspath(__file__))+'/../../'
def files(a,c):
    if a.startswith('ap'): return sorted(glob.glob(R+f'{a}/{c}-[0-9]*.js'))+sorted(glob.glob(R+f'{a}/{c}-add*.js'))
    return glob.glob(R+f'{a}/learn/bank-{c}-1.js') if a=='biochem-final' else glob.glob(R+f'{a}/learn/xk2-bank-{c}.js')
STR=r'"(?:[^"\\\n]|\\.)*"|\'(?:[^\'\\\n]|\\.)*\'|`(?:[^`\\]|\\.)*`'
def dec(t):
    if t[0]=='"':
        try:return json.loads(t)
        except Exception:pass
    b=t[1:-1];b=re.sub(r'\\u([0-9a-fA-F]{4})',lambda m:chr(int(m[1],16)),b);return re.sub(r'\\(.)',lambda m:{'n':'\n','t':'\t'}.get(m[1],m[1]),b)
ITEM=re.compile(r'(?P<q>'+STR+r')\s*,\s*(?:"?o"?\s*:\s*)?\[\s*(?P<a>'+STR+r')\s*,\s*(?P<b>'+STR+r')\s*,\s*(?P<c>'+STR+r')\s*,\s*(?P<d>'+STR+r')\s*,?\s*\]\s*,\s*(?:"?a"?\s*:\s*0\s*,\s*)?(?:"?e"?\s*:\s*)?(?P<e>'+STR+')?')
def bank(a,c):
    out=[]
    for f in files(a,c):
        s=open(f,encoding='utf8').read();k=max(s.find('XK_BANK'),0) if 'XK_BANK' in s else (0 if 'BANK' in s else None)
        if k is None: continue
        for m in ITEM.finditer(s,k): out.append((f,m,[dec(m[x]) for x in 'abcd'],dec(m['q']),dec(m['e'] or '""')))
    return out
plain=lambda t:re.sub(r'<[^>]+>','',t).strip()
norm=lambda t:re.sub(r'[\s·]+','',plain(t)).lower()
def warn(q,o):
    w=[];L=[len(plain(x)) for x in o]
    if len({norm(x) for x in o})<4: w.append('ตัวเลือกซ้ำ')
    if L[0]>max(L[1:])*1.2 and L[0]-max(L[1:])>4: w.append('ถูกยาวเด่น')
    if L[0]*1.8<min(L[1:]) and min(L[1:])-L[0]>8: w.append('ถูกสั้นเด่น')
    for ch in '(→·=':
        if ch in o[0] and not any(ch in x for x in o[1:]): w.append('ข้อถูกมี '+ch+' ข้อเดียว')
    if not re.search('ไม่ใช่|ไม่ถูก|ผิด|ยกเว้น|ไม่ได้|ไม่จัด',q):
        n=sum(bool(re.search('เท่านั้น|เสมอ|ทั้งหมด|ทุกชนิด|ไม่มีเลย|เลย$',x)) for x in o[1:])
        if n>=1 and not re.search('เท่านั้น|เสมอ|ทั้งหมด|ทุกชนิด',o[0]): w.append('ลวงใช้คำสุดโต่ง')
    return w
def main():
    A=[x for x in sys.argv[1:] if x[0]!='-'];chk='--check' in sys.argv
    for a in A:
        D={};c=None;p=R+f'src/bank/{a}.txt'
        for no,l in enumerate(open(p,encoding='utf8') if os.path.exists(p) else [],1):
            l=l.strip()
            if not l or l[0]=='#': continue
            if l[0]=='@': c=l[1:].strip();D.setdefault(c,{});continue
            m=re.match(r'(\d+)([qe]?)\|(.*)$',l);assert m,(a,no,l);i=int(m[1])
            if m[2]: D[c].setdefault(i,{})[m[2]]=m[3].strip();continue
            P=[x.strip() for x in re.split(r'\s*\|\s*(?!\|)',m[3])];r=None
            if P[-1].startswith('='): r=P.pop()[1:].strip()
            assert len(P)==3 and all(P),(a,no,l);x=D[c].setdefault(i,{});x['d']=P
            if r: x['r']=r
        n=tot=lo=0;Wn=0
        for c in sorted({re.match(r'(?:xk2-)?(?:bank-)?([a-z]+\d+)',os.path.basename(f))[1] for f in (glob.glob(R+f'{a}/c[0-9][0-9]-*.js') if a.startswith('ap') else glob.glob(R+f'{a}/learn/*bank-*.js'))}):
            B=bank(a,c);E=D.get(c,{});assert not E or max(E)<len(B),(a,c,'เลขข้อเกิน',max(E),len(B));ed={}
            for i,(f,m,o,q,e) in enumerate(B):
                x=E.get(i,{});o2=[x.get('r',o[0])]+x.get('d',o[1:]);q2=x.get('q',q)
                if o2[0]!=o[0]: x.setdefault('e',e.replace(o[0],o2[0]))
                for k,new,old in list(zip('abcd',o2,o))+[('q',q2,q),('e',x.get('e',e),e)]:
                    if new!=old: ed.setdefault(f,[]).append((m.start(k),m.end(k),json.dumps(new,ensure_ascii=False)))
                n+=bool(x);tot+=1;L=[len(plain(z)) for z in o2];lo+=L[0]>max(L[1:])
                w=warn(q2,o2)
                if w and '-v' in sys.argv: Wn+=1;print(f'  {a}.{c} {i} {"✎" if x else ""} {" · ".join(w)} :: {plain(q2)[:50]} :: '+' | '.join(map(plain,o2)))
                elif w: Wn+=1
            if not chk:
                for f,L in ed.items():
                    s=open(f,encoding='utf8').read()
                    for i,j,t in sorted(L,reverse=True): s=s[:i]+t+s[j:]
                    open(f,'w',encoding='utf8').write(s)
        print(a,'ข้อ',tot,'แก้',n,f'ข้อถูกยาวสุด {lo*100//max(tot,1)}%','เตือน',Wn)
if __name__=='__main__': main()
