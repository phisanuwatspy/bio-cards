"""สายความรู้และคู่พิเศษ: อ่าน link.txt แล้วเติม c['t']=[สาย] และ c['z']=[[รหัสคู่, เหตุผล]] · คืนรายชื่อสายให้เขียนลง themes.json"""
import os,re,collections
H=os.path.dirname(os.path.abspath(__file__))+'/'
def add(out):
    C=[c for v in out.values() for c in v];by=collections.defaultdict(list)
    for c in C: by[c['c']].append(c)
    T=[];ch='';pr=[];used=set()
    for l in open(H+'link.txt',encoding='utf-8').read().splitlines():
        if not l or l[0]=='#': continue
        a=l.split('|')
        if l[0]=='=': T.append([a[0][1:],a[1],*map(int,a[2].split())])
        elif l[0]=='@':
            ch=a[0][1:];assert ch in by and ch not in used,l;used.add(ch)
            for c in by[ch]: c['t']=a[1].split()
            base=a[1].split();hit={}
        elif l[0]=='&': pr.append((a[0][1:].split(' & '),a[1]))
        else:
            m=[c for c in by[ch] if re.search(a[0],c['n'])];assert m,('ไม่พบการ์ด',ch,l)
            for c in m: c['t']=list(dict.fromkeys(base+a[1][1:].split() if a[1][0]=='+' else a[1].split()))
    assert used==set(by),set(by)-used;k={t[0] for t in T}
    for c in C: assert c['t'] and set(c['t'])<=k,(c['n'],c['t'])
    def find(s):
        b,n=s.split(':');m=[c for c in by[b] if c['n'].startswith(n)];assert m,('ไม่พบ',s);return m[0]
    seen=set()
    for (x,y),w in pr:
        x,y=find(x),find(y);p=frozenset((x['i'],y['i']));assert len(p)==2 and p not in seen,(x['n'],y['n']);seen.add(p)
        x.setdefault('z',[]).append([y['i'],w]);y.setdefault('z',[]).append([x['i'],w])
    ch_={'drug','ap'};n=collections.Counter(t for s in out for c in out[s] if s in ch_ for t in c['t']);print('ตัวละครต่อสาย',dict(n));print('คู่พิเศษ',len(seen))
    assert all(n[t]>=5 for t in k),[t for t in k if n[t]<5]
    return T
