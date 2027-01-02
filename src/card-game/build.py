"""เกมการ์ด: รวมคลังข้อสอบทุกวิชาเป็นการ์ด -> card-game/{ap,orchem,biochem,drug}.json + art.json
รันซ้ำได้: python3 src/card-game/build.py"""
import json,os,re,subprocess,random,html,collections
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));O=R+'/card-game/';os.makedirs(O,exist_ok=True)
D=json.loads(subprocess.run(['osascript','-l','JavaScript',R+'/src/card-game/dump.js',R],capture_output=True,text=True,check=True).stdout)
assert not [x for x in D if 'err' in x],[x for x in D if 'err' in x]
def h(s,n=5):
    v=5381
    for c in s: v=((v<<5)+v^ord(c))&0xffffffff
    o=''
    while v: o='0123456789abcdefghijklmnopqrstuvwxyz'[v%36]+o;v//=36
    return o.rjust(7,'0')[-n:]
tag=lambda s:html.unescape(re.sub(r'</?(b|i|u|em|strong|span|sub|sup|br|small)\b[^>]*>','',str(s))).replace('**','').strip()
def inl(s):   # ข้อความบรรทัดเดียว: จุดกลางเป็นจุลภาค
    s=tag(s);return re.sub(r'\s+·\s+','; ' if ', ' in s else ', ',s)
def lines(s): # ข้อเท็จจริงหลายข้อ: บรรทัดละข้อ
    return [x.strip() for x in re.split(r'\s+·\s+',tag(s)) if x.strip() and not re.fullmatch(r'ข้อมูลเสริม|เชื่อมกับหมวด \d+',x.strip())]
LV={'rec':0,'ana':1,'app':1}
seen=set()
def Q(q,o,e,t):
    q=inl(q);o=[inl(x) for x in o];i=h(q+'|'+o[0],6)
    if i in seen or len(set(o))!=4: return None
    seen.add(i);return [i,LV.get(t,0),q,o,'\n'.join(lines(e))]
def secs(ch,name,bank,pre):
    g=collections.OrderedDict()
    for b in bank:
        assert b['a']==0
        if re.search('ภาพจุลทรรศน์|ภาพตัดขวาง|ในภาพ|จากภาพ|จากรูป',b['q']): continue
        x=Q(b['q'],b['o'],b['e'],b['t'])
        if x: g.setdefault(inl(b['sec']),[]).append(x)
    big={k:v for k,v in g.items() if len(v)>=4 and k!='Conclusions'};rest=[x for k,v in g.items() if k not in big for x in v]
    if len(rest)>=4 or not big: big['ภาพรวม '+name if name not in big else name]=big.get(name,[])+rest
    elif rest: max(big.values(),key=len).extend(rest)
    return [{'i':ch+h(k,4),'c':ch,'n':k+': '+name if k in('พื้นฐาน','Disease','AP','Composition','Processing','Types') else k,'q':v} for k,v in big.items()]
out={'ap':[],'orchem':[],'biochem':[],'drug':[]};CH=[]
G={'ap':('ap','A&P 01–09'),'ap-mid2':('ap','A&P 10–19'),'ap-final1':('ap','A&P 20–25'),'ap-final2':('ap','A&P 26–29'),'orchem':('orchem','Orchem 01–07'),'orchem-final':('orchem','Orchem 08–13'),'biochem':('biochem','Biochem 1–5'),'biochem-final':('biochem','Biochem 6–14')}
WD=[l.split('|') for l in open(R+'/src/card-game/var-drug.txt',encoding='utf-8').read().splitlines() if l and l[0]!='#']
# หน้าตาตัวละครยา: src/card-game/drug-art.txt
LOOK=dict(l.split('|',1) for l in open(R+'/src/card-game/drug-art.txt',encoding='utf-8').read().splitlines() if l and l[0]!='#');art={}
for x in D:
    if x['app']!='drug':
        s,g=G[x['app']];n=re.sub(r'\D','',x['id']);ch={'ap':'a','orchem':'o','biochem':'b'}[s]+n
        cs=secs(ch,x['t'],x['bank'],ch);out[s]+=cs;CH.append({'c':ch,'s':s,'g':g,'n':str(x['n']),'t':x['t']})
    else:
        n=x['id'][1:];ch='d'+n;L=x['drugs']['l'];t=inl(re.sub(r'\s*\(.*','',x['t']));CH.append({'c':ch,'s':'drug','g':'DRUG CITY','n':n,'t':t})
        qs=[[] for _ in L]
        for b in x['bank']:
            m=re.search(r'\b\d\d\b',b['s'])
            y=m and 0<int(m[0])<=len(L) and Q(b['q'],b['o'],b['e'],b['t'])
            if y: qs[int(m[0])-1].append(y)
        rnd=random.Random(ch);n0=len(out['drug'])
        tok=lambda s:set(re.findall(r'[a-z0-9α-ωก-๙]{3,}',tag(s).lower()))
        for k,d in enumerate(L):
            assert WD[n0+k][1]==d['n'],(WD[n0+k][1],d['n'])
            others=[z for z in L if z['n']!=d['n']];rnd.shuffle(others)
            cls=[];used=set(tok(d['c']))
            for z in others:
                w=tok(z['c'])
                if not(w&used): cls.append(inl(z['c']));used|=w
            if len(cls)>=3:
                y=Q(f"{d['n']} จัดอยู่ในกลุ่มยาใดตรงที่สุด",[d['c']]+cls[:3],f"{d['n']}: {inl(d['c'])} · {d['m']}",'rec')
                if y: y[3]=[y[3][0]]+WD[n0+k][2].split('~');qs[k].append(y)   # กลุ่มยาลวงเขียนมือใน var-drug.txt
            br=lines(d.get('b',''))
            if br and re.match(r'[A-Z]',br[0]) and br[0].lower()!=d['n'].lower():
                bad=[z['n'] for z in others if not(set(lines(z.get('b','')))&set(br))][:3]
                y=Q(f"ชื่อการค้า {br[0]} คือยาตัวใด",[d['n']]+bad,f"{br[0]} = {d['n']} · {inl(d['c'])}",'rec')
                if y:   # ถามกลับด้าน: ชื่อการค้าของยาตัวนี้ ตัวลวงคือชื่อการค้าของยาที่ใกล้กันในบทเดียวกัน
                    gn=lambda z:re.search(r'[A-Za-z]{2,}',z['n'])[0].lower();b1=lambda z:next((w for w in lines(z.get('b','')) if re.match(r'[A-Z]',w) and w.lower()!=z['n'].lower()),'')
                    w=[];cand=sorted(others,key=lambda z:-len(tok(z['c'])&tok(d['c'])))
                    for z in cand+[z for a in D if a['app']=='drug' for z in a['drugs']['l']]:
                        v=b1(z)
                        if v and v not in lines(d.get('b','')) and v not in w and gn(z)!=gn(d) and not(set(lines(z.get('b','')))&set(br)): w.append(v)
                        if len(w)==3: break
                    y[2]=f"ชื่อการค้าของ {d['n']} คือข้อใด";y[3]=[br[0]]+w;y[4]=f"{d['n']} = {', '.join(br[:3])}\n{inl(d['c'])}";qs[k].append(y)
            assert qs[k],d['n']
            info=[[lab,lines(d[f])] for f,lab in (('m','กลไก'),('u','ใช้เมื่อ'),('a','ผลข้างเคียง'),('ci','ห้ามหรือระวัง'),('d','ขนาดยา'),('nm','ที่มาของชื่อ')) if d.get(f)]
            i=ch+h(d['k'],4);out['drug'].append({'i':i,'c':ch,'n':d['n'],'k':inl(d['c']),'f':info,'q':qs[k]});art[i]=LOOK[i[len(ch):]]
# A&P 30–43 จากคลังเดียวกันของ Dive
m={t['id']:t for t in json.load(open(R+'/dive/race.json'))['t']};r=json.load(open(R+'/dive/race1.json'))['q']
for k in range(1,15):
    t=m['sy%02d'%k];ch='a%d'%(29+k);CH.append({'c':ch,'s':'ap','g':'A&P 30–43','n':str(29+k),'t':t['t']})
    q=[y for y in (Q(z[2],z[3],z[4],'rec') for z in r if z[1]==t['id']) if y]
    half=(len(q)+1)//2;hs=lines(t['h'])
    out['ap'].append({'i':ch+'main','c':ch,'n':t['t'],'q':q})
# คำอธิบายที่เขียนเพิ่มให้ข้อยาที่เฉลยเดิมมีแค่คำสำคัญ: why.txt บรรทัดละข้อ "รหัส บรรทัด1|บรรทัด2"
W=dict(l.split(' ',1) for l in open(R+'/src/card-game/why.txt',encoding='utf-8').read().splitlines() if l)
for c in out['drug']:
    for q in c['q']:
        if q[0] in W: q[4]=W.pop(q[0]).replace('|','\n')
assert not W,('why.txt มีรหัสที่ไม่พบ',list(W))
# ข้อของใบหลักที่เดาได้จากชื่อการ์ดหรือความยาวตัวเลือก: main-opt.txt แทนโจทย์ ตัวเลือก และคำอธิบาย รหัสคงเดิม
W={a[0]:a for a in(l.split('|') for l in open(R+'/src/card-game/main-opt.txt',encoding='utf-8').read().splitlines() if l and l[0]!='#')}
for v in out.values():
    for c in v:
        for q in c['q']:
            if q[0] in W: _,s,o,e=W.pop(q[0]);q[2]=s or q[2];q[3]=o.split('~');q[4]=e.replace('¦','\n') if e else q[4]
            assert len(q[3])==4==len(set(q[3])),q
assert not W,('main-opt.txt มีรหัสที่ไม่พบ',list(W)[:9])
# คำอธิบายชุดล่าสุด ทับของเดิม: exp-q.txt "รหัส|บรรทัด1¦บรรทัด2" (ใบหลักกับข้อชนิด 4 ใน var.py) · exp-drug.txt "รหัสยา|กลไกถึงการใช้|ผลข้างเคียง|ข้อห้าม|ขนาด" · exp-fact.txt "รหัสการ์ด|เหตุผล 3 ช่อง" ใช้ใน var.py
def tab(f,n):
    T={}
    for l in open(R+'/src/card-game/'+f,encoding='utf-8').read().splitlines():
        if l and l[0]!='#': a=l.split('|');assert len(a)==n and a[0] not in T,(f,l);T[a[0]]=a[1:]
    return T
EQ={k:v[0].replace('¦','\n') for k,v in tab('exp-q.txt',2).items()};ED=tab('exp-drug.txt',5)
for v in out.values():
    for c in v:
        for q in c['q']: q[4]=EQ.pop(q[0],q[4])
        if c['i'] in ED: c['y']=ED.pop(c['i'])
assert not ED,('exp-drug.txt มีรหัสที่ไม่พบ',list(ED)[:9])
assert all(v.count('|')==8 for v in art.values()) and len({*LOOK.values()})==len({*art.values()}),'drug-art.txt ไม่ครบหรือมีรหัสเกิน'
import sys;sys.path.insert(0,R+'/src/card-game');import abil
for k,v in out.items(): abil.add(v,k)
import link,fx;TH=link.add(out,'-v' in sys.argv);TH['v']=fx.add(out)
dup=abil.check(out);assert not dup,'\n'.join(map(str,dup))
ids=[c['i'] for v in out.values() for c in v];assert len(ids)==len(set(ids))
import var;var.EQ=EQ;var.EF=tab('exp-fact.txt',4);var.EO={(l.split('|')[0],int(l.split('|')[1])):l.split('|')[2:] for l in open(R+'/src/card-game/exp-opt.txt',encoding='utf-8').read().splitlines() if l and l[0]!='#'};VR,_=var.add(out,h,seen,CH);assert not EQ,('exp-q.txt มีรหัสที่ไม่พบ',list(EQ)[:9]);assert not var.EO,('exp-opt.txt มีรหัสที่ไม่พบ',list(var.EO)[:9]);assert not var.EF,('exp-fact.txt มีรหัสที่ไม่พบ',list(var.EF)[:9])
def w(f,a): open(O+f,'w',encoding='utf-8').write('[\n'+',\n'.join(json.dumps(x,ensure_ascii=False,separators=(',',':')) for x in a)+'\n]\n')
for k,v in out.items(): w(k+'.json',v);print(k,len(v),'การ์ด',sum(len(c['q']) for c in v),'ข้อ',os.path.getsize(O+k+'.json')//1024,'KB','น้อยสุด',min(len(c['q']) for c in v))
w('art.json',[[k,v] for k,v in art.items()]);w('chapters.json',CH);open(O+'links.json','w',encoding='utf-8').write(json.dumps(TH,ensure_ascii=False,separators=(',',':')));print(len(CH),'บท')
VR['l']={}  # คำอธิบายสั้นของคำที่เป็นตัวเลือก จาก exp-lex.txt
for l in open(R+'/src/card-game/exp-lex.txt',encoding='utf-8').read().splitlines():
    if l and l[0]!='#':
        k,v=l.split('|')
        for x in k.split('='): assert x not in VR['l'],('exp-lex.txt ซ้ำ',x);VR['l'][x]=v
open(O+'var.json','w',encoding='utf-8').write(json.dumps(VR,ensure_ascii=False,separators=(',',':')));print('variant',sum(map(len,VR['v'].values())),'ใบ',sum(len(x[6]) for v in VR['v'].values() for x in v),'ข้อ')
allt=json.dumps(out,ensure_ascii=False);print('จุดกลางที่เหลือ',allt.count(' · '),'แท็ก',collections.Counter(re.findall(r'</?[a-zA-Z]+[^>]{0,20}>',allt)).most_common(8))
print(max((len(c['n']),c['n']) for v in out.values() for c in v))
