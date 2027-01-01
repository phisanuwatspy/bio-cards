"""ความสัมพันธ์ของการ์ด อ่าน link.txt กับ foes.py: เติม c['t']=[สาย] ให้การ์ด แล้วคืนข้อมูลสำหรับ links.json
 t สาย [คีย์,ชื่อ,โจมตี,เลือด] · r ความสัมพันธ์ [ชนิด,[การ์ด A],[การ์ด B],เหตุผล] ชนิด + เสริม, - ต้าน, ! ตีกัน, x ทั้งต้านและตีกัน · f โรค บอสมี b:1 (y ตรงโรค n ผิดโรค)"""
import os,re,collections
import foes
H=os.path.dirname(os.path.abspath(__file__))+'/'
def add(out,show=False):
    C=[c for v in out.values() for c in v];by=collections.defaultdict(list);N={c['i']:c for c in C}
    for c in C: by[c['c']].append(c)
    T=[];ch='';base=[];used=set();G={};R=[]
    def sel(s):
        r=[]
        for part in s.split(';'):
            part=part.strip()
            if not part: continue
            if part[0]=='%': assert part[1:] in G,('ไม่มีกลุ่ม',part);r+=G[part[1:]];continue
            b,ns=part.split(':')
            for n in ns.split(','):
                n=n.strip();m=[c for c in by[b] if c['n']==n] or [c for c in by[b] if c['n'].startswith(n)];assert m,('ไม่พบ',b,n);r+=[c['i'] for c in m]
        return list(dict.fromkeys(r))
    for l in open(H+'link.txt',encoding='utf-8').read().splitlines():
        if not l or l[0]=='#': continue
        a=l.split('|')
        if l[0]=='=': T.append([a[0][1:],a[1],*map(int,a[2].split())])
        elif l[0]=='@':
            ch=a[0][1:];assert ch in by and ch not in used,l;used.add(ch);base=a[1].split()
            for c in by[ch]: c['t']=base
        elif l[0]=='%': g,s=l[1:].split('=',1);G[g]=sel(s)
        elif l[0] in '&-!x~' and (' & ' in l or ' > ' in l):
            x,y=re.split(r' [&>] ',a[0][1:]);x,y=sel(x),sel(y);w=a[1];assert w and len(a)==2,l
            k={'&':'+','~':'-'}.get(l[0],l[0]);R.append([k,x,y,w])
            if l[0]=='~': R.append(['-',y,x,w])
        else:
            m=[c for c in by[ch] if re.search(a[0],c['n'])];assert m,('ไม่พบการ์ด',ch,l)
            for c in m: c['t']=list(dict.fromkeys(base+a[1][1:].split() if a[1][0]=='+' else a[1].split()))
    assert used==set(by),set(by)-used;keys={t[0] for t in T}
    for c in C: assert c['t'] and set(c['t'])<=keys,(c['n'],c['t'])
    # คู่เดียวกันต้องไม่ทั้งเสริมและต้านหรือตีกัน
    P=collections.defaultdict(list)
    for k,x,y,w in R:
        for i in x:
            for j in y:
                if i!=j: P[frozenset((i,j))].append((k,w))
    bad=[([N[i]['n'] for i in p],v) for p,v in P.items() if len({'+' if k=='+' else '-' for k,_ in v})>1];assert not bad,bad[:12]
    cnt=collections.Counter(k for v in P.values() for k in {k for k,_ in v})
    ch_=lambda c:c['i'][0] in 'da';any_={i for p in P for i in p};print('คู่',dict(cnt),'การ์ดที่มีความสัมพันธ์เฉพาะ',len(any_),'จาก',len(C))
    D=[]
    def one(q):
        ch,n=q.split(' ',1);m=[c['i'] for s in ('ap','biochem','orchem') for c in out[s] if c['c']==ch and c['n'].replace('⭐','').strip()==n]
        assert len(m)==1,(q,m);return m[0]
    for z0 in foes.F:
        G_=z0.get;k=z0['k']
        def by_f(lab,rx): return [x['i'] for x in out['drug'] if rx and any(re.search(rx,z) for q,l in x['f'] if q==lab for z in l)]
        pick=lambda f:sel(G_(f)) if G_(f) else []
        cu=set(pick('cut'));y=[i for i in dict.fromkeys(by_f('ใช้เมื่อ',G_('use'))+pick('plus')) if i not in cu]
        xc=set(pick('xcut'));no=[i for i in dict.fromkeys(by_f('ห้ามหรือระวัง',G_('ci'))+pick('no')) if i not in y and i not in xc]
        assert not set(pick('no'))&set(y),('ยาผิดโรคซ้ำกับยาตรงโรค',k,[N[i]['n'] for i in set(pick('no'))&set(y)])
        kc=pick('kc');assert not kc or set(kc)<=set(y),('ยาหยุดความสามารถต้องตรงโรค',k,[N[i]['n'] for i in kc if i not in y])
        assert ('{k}' in z0['d']+z0['rd'])==bool(kc),('ข้อความกับยาหยุดความสามารถไม่ตรงกัน',k);assert len(z0['g'])==3
        z={f:z0[f] for f in ('k','n','al','b','c','tr','d','rt','rn','rd','kl','g','s') if f in z0};z.update(t=z0['t'].split(),y=y,x=no);assert set(z['t'])<=keys
        if kc: z['kc']=kc
        # o การ์ดความรู้ประจำอวัยวะ · w เหตุผลที่ยานั้นไม่เหมาะ ไว้เฉลยหลังจบด่าน
        z['o']=[one(q) for q in foes.ORG[k]];z['w']={}
        for i in no:
            m=[v for rx,v in foes.WHY[k] if re.search(rx,N[i]['n']) or re.search(rx,N[i]['k'])];assert m,('ไม่มีเหตุผล',k,N[i]['n'],N[i]['k']);z['w'][i]=m[0]
        D.append(z)
        if show: print('\n##',z['n'],len(y),len(no),'\n+',', '.join(N[i]['n'] for i in y),'\n-',', '.join(N[i]['n']+' > '+z['w'][i] for i in no))
    return {'t':T,'r':R,'f':D}
