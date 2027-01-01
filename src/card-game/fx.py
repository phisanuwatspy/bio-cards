"""เอฟเฟกต์เฉพาะใบ: อ่าน fx.txt คืน {รหัสการ์ด:'ท่า ของ ของที่เป้าหมาย'} ไว้ใน links.json ช่อง v
ตรวจ: ครบทุกใบ ลำดับตรงกับ ab-*.txt ท่าและภาพมีจริงใน world.js · ดูตารางทั้งหมด: python3 src/card-game/fx.py"""
import os,re,json,collections
H=os.path.dirname(os.path.abspath(__file__))+'/'
def vocab():
    s=open(H+'../../card-game/world.js',encoding='utf-8').read()
    o=s[s.index('\nOBJ={'):s.index('/*OBJ*/')];a=s[s.index('const ACT={'):s.index('/*ACT*/')]
    return set(re.findall(r"(?:^|[,{])\s*(\w+):'",o)),set(re.findall(r"^\s*(\w+)\(x\)",a,re.M))
def add(out):
    rows=collections.defaultdict(list);ch='';V={};ob,ac=vocab()
    for l in open(H+'fx.txt',encoding='utf-8').read().splitlines():
        if not l or l[0]=='#': continue
        if l[0]=='@': ch=l[1:];continue
        p,z=l.split('|');rows[ch].append((p,z))
    by=collections.defaultdict(list)
    for v in out.values():
        for c in v: by[c['c']].append(c)
    assert set(rows)==set(by),set(rows)^set(by)
    for k,cs in by.items():
        assert len(cs)==len(rows[k]),(k,len(cs),len(rows[k]))
        for c,(p,z) in zip(cs,rows[k]):
            assert p.lower() in c['n'].lower(),(k,p,c['n']);a,*o=z.split(' ');assert a in ac and 1<=len(o)<=2,(c['n'],z)
            for x in o: assert x[0]=='=' or re.sub(r'#[a-z]$','',x) in ob,('ไม่มีภาพ',c['n'],x)
            V[c['i']]=z
    return V
if __name__=='__main__':
    O=H+'../../card-game/';out={s:json.load(open(O+s+'.json',encoding='utf-8')) for s in('drug','ap','orchem','biochem')};V=add(out)
    for v in out.values():
        for c in v: print(c['i'],c['n'],'|',c['a']['n'],'|',V[c['i']])
    n=collections.Counter(V.values());print('การ์ด',len(V),'ไม่ซ้ำ',len(n),'ซ้ำ',[(k,z) for k,z in n.items() if z>1])
