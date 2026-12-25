"""สร้าง ap-mid2/map/p1–p10.html จาก maps.txt (โครงจาก ap-final1/map/p1.html)"""
import re,json,os,subprocess,shutil
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))+'/'
JSC='/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc'
D=os.path.dirname(os.path.abspath(__file__))+'/'
base=open(R+'ap-final1/map/p1.html',encoding='utf-8').read()
X={1:160,2:490,3:820};Y={1:95,2:245,3:395,4:545}
REL={'>':('cause','→'),'x>':('inhib','⊣'),'=':('pair','═'),'o':('part','◇')};CODE={'cause':0,'part':1,'inhib':2,'pair':3}
js=lambda o:json.dumps(o,ensure_ascii=False)
def pb(cid):
    code='''var window=this;load("%sap-mid2/%s-1.js");var S={},out=[];XK_BANK.forEach(b=>{if(b.fixed||/[<]/.test(b.q+b.o.join())||b.q.length>78||Math.max.apply(null,b.o.map(x=>x.length))>34||/ไม่ใช่|ยกเว้น|ถูกทุกข้อ|ข้อใดผิด/.test(b.q))return;(S[b.sec]=S[b.sec]||[]).push(b)});var K=Object.keys(S),i=0;while(out.length<5&&i<40){var l=S[K[i%%K.length]],b=l&&l[Math.floor(i/K.length)*3];if(b)out.push([b.q,b.o,b.a,(b.e||"").replace(/<[^>]+>/g,"").replace(/^คำตอบที่ถูก: /,"").slice(0,90)]);i++}print(JSON.stringify(out))'''%(R,cid)
    return json.loads(subprocess.run([JSC,'-e',code],capture_output=True,text=True).stdout)
os.makedirs(R+'ap-mid2/map',exist_ok=True)
txt=open(D+'maps.txt',encoding='utf-8').read();i0=base.index('/*META');i1=base.index('function b1(){');i2=base.index('/* ---------- player ---------- */');a=base.index('const PA=[');b=base.index("const KEY=['ก'")
bad=0
for n,ch in enumerate(re.split(r'^@',txt,flags=re.M)[1:],1):
    L=ch.strip().split('\n');cid,ttl,h1,*nr=L[0].split('|');scenes=[];fn='';pairs=[]
    for k,sc in enumerate(re.split(r'^#',"\n".join(L[1:]),flags=re.M)[1:],1):
        q=sc.strip().split('\n');tab,kick=q[0].split('|');N={};code=[];steps=[]
        for s,row in enumerate(q[1:],1):
            t,p,e=row.split('|',2);chain=[];d=0
            def node(tok):
                global bad
                m=re.match(r'(\d\d)(?: (.+))?$',tok.strip());assert m,(cid,tok)
                pos,lab=m.groups()
                if lab:
                    assert pos not in N,(cid,tab,tok,'ซ้ำ');l,_,sub=lab.partition('|');N[pos]=l
                    o={'s':s}
                    if sub:o['sub']=sub
                    nonlocal_d[0]+=200
                    if nonlocal_d[0]>200:o['d']=nonlocal_d[0]-200
                    if s==1 and len(N)==1:o['kind']='key'
                    code.append(f'  N("n{pos}",{X[int(pos[1])]},{Y[int(pos[0])]},{js(l)},{js(o)});')
                assert pos in N,(cid,tab,tok,'ไม่มี node')
                return pos
            nonlocal_d=[0]
            for ed in e.split(' ; '):
                m=re.match(r'(.+?) (x>|>|=|o) (.+?)(?: : (.+))?$',ed.strip());assert m,(cid,ed)
                A=node(m[1]);r=REL[m[2]];B=node(m[3]);lab=m[4] or ''
                # เส้นผ่ากล่องกลางแถว/คอลัมน์
                (r1,c1),(r2,c2)=map(lambda z:(int(z[0]),int(z[1])),(A,B))
                opt={'d':300}
                E=(A,B,r[0],lab,s,opt);code.append(E)
                chain+=(['◆'] if chain else [])+[N[A],r[1],N[B]]
                pairs.append((N[A],N[B],r[0],p,k))
            steps.append({'t':t,'p':p,'c':chain})
        out=[]
        for z in code:
            if isinstance(z,str): out.append(z);continue
            A,B,r,lab,s,opt=z;(r1,c1),(r2,c2)=[(int(q[0]),int(q[1])) for q in (A,B)]
            dr,dc=r2-r1,c2-c1;mid=[]
            from math import gcd
            g=gcd(abs(dr),abs(dc))
            for u in range(1,g): mid.append(f'{r1+dr//g*u}{c1+dc//g*u}')
            if any(m in N for m in mid): opt['bend']=110 if c1!=3 else -110;print('  โค้งหลบ',cid,tab,A,B)
            out.append(f'  E("n{A}","n{B}","{r}",{js(lab)},{s},{js(opt)});')
        fn+=f'function b{k}(){{\n'+'\n'.join(out)+'\n}\n';scenes.append(f' {{tab:{js(tab)},kick:{js(kick)},build:b{k},steps:{js(steps)}}},')
    # PA: กระจายชนิดและฉาก
    PA=[];used=set()
    for want in ('cause','part','inhib','pair','cause','pair','inhib'):
        c=[p for p in pairs if p[2]==want and p[0]+p[1] not in used];c.sort(key=lambda p:sum(1 for q in PA if q[4]==p[4]))
        if not c: c=[p for p in pairs if p[2]=='cause' and p[0]+p[1] not in used]
        p=c[0];used.add(p[0]+p[1]);PA.append(p)
    pa=[([p[1],p[0]] if p[2]=='part' else [p[0],p[1]])+[CODE[p[2]],p[3]] for p in PA]
    x,y=nr[0].split('~');pa.insert(4,[x,y,4,'ไม่เกี่ยวกันโดยตรง'])
    no=cid[1:];s=base[:i0]+f'/*META title={ttl}|eyebrow=บท {no} · A&P Mid 2|h1={h1}*/\n'+base[base.index('\n',i0)+1:i1]+fn+'\nconst CH=[\n'+'\n'.join(scenes)+"\n {tab:'แบบฝึก TPAT1',kick:'5 · แบบฝึก',quiz:true}\n];\n\n"+base[i2:a]+'const PA='+js(pa)+';\nconst PB='+js(pb(cid))+';\n'+base[b:]
    s=re.sub(r'จากต่อมถึง cell เป้าหมาย',h1,s);s=re.sub(r'บท 20 · [^<|"]*',f'บท {no} · {ttl}',s);s=s.replace('Endocrine Intro',ttl)
    assert 'Endocrin' not in s.replace('Endocrin','Endocrin',0) or cid,cid
    left=re.findall(r'.{30}(?:Endocrine|c20|apf).{30}',s)
    if left: print(cid,left[:4])
    open(R+f'ap-mid2/map/p{n}.html','w',encoding='utf-8').write(s)
    print(cid,len(scenes),'ฉาก',len(pairs),'ความสัมพันธ์')
shutil.copy(R+'ap-final1/map/theme-2.css',R+'ap-mid2/map/theme-2.css')
