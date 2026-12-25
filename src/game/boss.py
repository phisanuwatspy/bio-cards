"""สร้าง boss.html ของแต่ละวิชาจากโครงของ ap-final2/boss.html"""
import re,json,os,sys
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'
from conf import APPS
from chap import CH,BANK
base=open(R+'ap-final2/boss.html',encoding='utf-8').read();bod=open(R+'src/game/bodies.js',encoding='utf-8').read()
def one(s,a,b): assert s.count(a)==1,(s.count(a),a[:80]);return s.replace(a,b)
for app in (sys.argv[1:] or APPS):
    C=APPS[app];ch=CH[app];s=base;d0=next(iter(ch))
    s=re.sub(r'<title>.*?</title>',f'<title>{C["nm"].replace("&","&amp;")} · Boss Battle</title>',s)
    s=one(s,'<script>window.__noKit=true;</script>','<script>window.__noKit=true;window.AP=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>"":window.AP,apply:()=>window.AP});</script>')
    s=re.sub(r'\(q\.get\("c"\)\|\|"c26"\)',f'(q.get("c")||"{d0}")',s)
    data={i:dict(no=v[0],c=v[2],n=v[3],t=v[4],b=v[5],f=BANK[app](i)) for i,v in ch.items()}
    s=re.sub(r'const ACC=\{.*?\};',lambda m:'const CHS='+json.dumps(data,ensure_ascii=False)+',CX=CHS[CID]||CHS["'+d0+'"],ACC={[CID]:CX.c};',s,count=1)
    i=s.index('const BOSS={');j=s.index('const B=BOSS[CID]||BOSS.c26;');s=s[:i]+bod+'const B={n:CX.n,t:CX.t,svg:BODY[CX.b](CX.c)};'+s[j+len('const B=BOSS[CID]||BOSS.c26;'):]
    s=one(s,'"BOSS · บท "+CID.slice(1)','"BOSS · บท "+CX.no')
    i=s.index('const s=document.createElement("script");');j=s.index('\n',i)
    err=re.search(r's\.onerror=\(\)=>\{(.*?)\};document',s[i:j])[1]
    s=s[:i]+'const bad=()=>{'+err+'};(function nx(k){if(k>=CX.f.length){if(window.BANK&&!window.XK_BANK)window.XK_BANK=window.BANK.map(b=>({sec:b[0],t:b[1],q:b[2],o:b[3],a:b[6]==null?0:b[6],fixed:b[6]!=null,e:b[4],s:b[5]?"สไลด์ "+b[5]:""}));return init();}const s=document.createElement("script");s.src=CX.f[k];s.onload=()=>nx(k+1);s.onerror=bad;document.body.appendChild(s);})(0);'+s[j:]
    s=s.replace('"ap2-seen-"','"'+C['k']+'seen-"').replace('"ap2-',f'"{C["g"]}-')
    # ข้อสอบเคมีมีตัวยก/สัญลักษณ์เป็น HTML บางข้อ: ถอดแท็กก่อนแสดง
    s=one(s,'const esc=t=>String(t).replace(','const esc=t=>String(t).replace(/<\\/?(b|i|u|em|strong|sub|sup|br)\\b[^>]*>/gi,"").replace(')
    assert s.count('ord:shuffle([0,1,2,3])')==2;s=s.replace('ord:shuffle([0,1,2,3])','ord:x.fixed?[0,1,2,3]:shuffle([0,1,2,3])')
    assert 'ap2' not in s and 'c26' not in s,re.findall(r'.{40}(?:ap2|c26).{20}',s)[:3]
    open(R+app+'/boss.html','w',encoding='utf-8').write(s);print(app,len(ch),len(s))
