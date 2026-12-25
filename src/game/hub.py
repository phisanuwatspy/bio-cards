"""สร้าง index.html แบบเกมของ 7 วิชา จากโครงของ ap-final2/index.html (XP · level · ภารกิจ · เหรียญ · Sim · Boss)
รัน: python3 src/game/hub.py [แอป ...] แล้วตามด้วย src/skin/release.py"""
import re,sys,os,html
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'
from conf import APPS
base=open(R+'ap-final2/index.html',encoding='utf-8').read()
def sub1(s,a,b):
    assert s.count(a)==1,(s.count(a),a[:90]); return s.replace(a,b)
def between(s,a,b,new):
    i=s.index(a);j=s.index(b,i);return s[:i]+new+s[j:]
def js(t): return t.replace('\\','\\\\').replace("'","\\'")
for app in (sys.argv[1:] or APPS):
    C=APPS[app];p=R+app+'/index.html';old=open(p,encoding='utf-8').read();s=base
    if 'id="stats"' in old: old=os.popen(f'cd {R} && git show 7ba2abb:{app}/index.html').read()
    g=lambda rx:re.search(rx,old)
    # head: คงข้อมูลเดิมของแอป
    for rx in (r'<meta name="apple-mobile-web-app-title"[^>]*>',r'<link rel="apple-touch-icon"[^>]*>',r'<link rel="icon"[^>]*>',r'<link rel="manifest"[^>]*>',r'<title>.*?</title>'):
        s=re.sub(rx,lambda m:g(rx)[0],s,count=1)
    m=g(r'<meta name="claude:search"[^>]*>');s=re.sub(r'<meta name="claude:search"[^>]*>\n',lambda _:m[0]+'\n' if m else '',s)
    s=re.sub(r'(name="theme-color" content=)"[^"]*"',rf'\1"{C["deep"]}"',s)
    # สี
    root=g(r':root\{([\s\S]*?)--st:')[1].rstrip()
    s=re.sub(r':root\{[\s\S]*?--st:',lambda m:':root{'+root+' --night:'+C['deep']+'; --dk:'+C.get('dk','74%')+'; --gold:#FFCF4A;\n  --st:',s,count=1)
    s=s.replace('.menu{position:absolute;','.menu{max-height:min(74vh,620px);overflow:auto;position:absolute;',1)
    s=s.replace('</style>\n<link',(C.get('css','')+'\n</style>\n<link'),1)
    if 'min-width:30px;width:auto' in old: s=s.replace('flex:none;width:30px;height:30px;border-radius:10px;','flex:none;min-width:30px;padding:0 5px;white-space:nowrap;height:30px;border-radius:10px;',1).replace('.card .no{width:44px;','.card .no{min-width:44px;padding:0 9px;',1)
    # หัวหน้าแรก
    s=re.sub(r'<div class="kick">.*?</div>',lambda m:f'<div class="kick">{C["kick"]}</div>',s)
    s=re.sub(r'<h1>.*?</h1>',lambda m:f'<h1>{C["h1"]}</h1>',s,count=1)
    s=re.sub(r'<p class="lead">.*?</p>',lambda m:f'<p class="lead">{C["lead"]}</p>',s)
    s=re.sub(r'<p class="tip">.*?</p>',lambda m:f'<p class="tip">กดเลข 1–7 บนคีย์บอร์ดเพื่อสลับโหมด · ความคืบหน้าและ XP เก็บในอุปกรณ์นี้ · {C["tip"]}</p>'+C.get('after',''),s)
    s=re.sub(r'(id="ovt" hidden>).*?<',lambda m:m[1]+C['ovt']+'<',s)
    if 'id="docOv"' in old: s=sub1(s,'<div class="toast" id="toast" hidden></div>','<div class="toast" id="toast" hidden></div>\n<div id="docOv" hidden><iframe id="docFr" title="เอกสาร"></iframe></div>')
    # บท + อีโมจิ
    T=g(r'const T=(\[[\s\S]*?\n?\]);')[1]
    ids=re.findall(r'"?id"?:\s*"(\w+)"',T);assert len(ids)==len(C['emo']),(app,ids)
    it=iter(zip(ids,C['emo']))
    lec='"lec"' in T or 'lec:' in T
    n=[0]
    def addE(m):
        n[0]+=1;return m[0]+f',e:"{C["emo"][n[0]-1]}"'+('' if lec else f',lec:{n[0]}')
    T=re.sub(r'"?id"?:\s*"\w+"',addE,T)
    s=re.sub(r'const T=\[[\s\S]*?\n\];',lambda m:'const T='+T+';',s,count=1)
    N=len(ids)
    # ที่เก็บข้อมูลเดิม
    s=s.replace('ls.get("ap2-tab-"+id);if(m==="mind")m="map";',f'ls.get("{C["k"]}tab-"+id);if(m==="mind")m="map";')
    s=s.replace('"ap2-seen-"',f'"{C["k"]}seen-"').replace('"ap2-tab-"',f'"{C["k"]}tab-"').replace('"ap2-last"',f'"{C["k"]}last"')
    s=s.replace('J("xk-"+id+"-hist",[])',f'J("xk-"+{C.get("xid","id")}+"-hist",[])')
    s=s.replace('Object.keys(J("ap2-kt1-"+t.id,{})||{}).length',C['ticks'])
    s=s.replace('Object.keys(J("ap2-"+t.id+"-done",{})||{}).length',C['done'])
    s=s.replace('"ap2-map-sub"',f'"{C["map"]}"')
    s=s.replace('"ap2-',f'"{C["g"]}-')
    assert 'ap2-' not in s.split('<body>')[1],re.findall(r'.{30}ap2-.{30}',s.split('<body>')[1])
    if C.get('mig'): s=sub1(s,'const byId=id=>',C['mig']+'\nconst byId=id=>')
    # ชื่อระดับ · เหรียญ
    a,b,c,d=C['title'];s=re.sub(r'const TITLE=lv=>.*?;\n',lambda m:f'const TITLE=lv=>lv>=12?"{a}":lv>=8?"{b}":lv>=5?"{c}":lv>=3?"{d}":"นักศึกษาฝึกหัด";\n',s,count=1)
    s=sub1(s,'"ชนะบอสครบ 4",g.wins>=4',f'"ชนะบอสครบ {N}",g.wins>={N}')
    if not C.get('hasTicks',True): s=sub1(s,'["📌","Cram Master","ติ๊กสรุปกันตาย 100 ข้อ",g.ticks>=100]','["📚","Tutor Pro","จบบทเรียน Tutor 10 หัวข้อ",g.tutor>=10]')
    else: s=sub1(s,'["🩸","First Blood"','["📝","First Exam"')
    s=s.replace('["🩸","First Blood"','["📝","First Exam"')
    # การ์ดแผนที่รวม + การ์ดเสริม
    s=re.sub(r'<b class="t">แผนที่รวม 4 บท</b><span class="th">.*?</span>',lambda m:f'<b class="t">{C["ovt"]}</b><span class="th">{C["ovs"]}</span>',s)
    if C.get('cards'): s=sub1(s,'  g.appendChild(m);\n','  g.appendChild(m);\n'+C['cards'])
    # เส้นทาง
    s=re.sub(r'const FILE=.*\n',lambda m:C['file']+'\n',s)
    s=re.sub(r'function srcFor\(k,t\)\{.*\n',lambda m:C['src']+'\n',s)
    rx=g(r'm=(/\^\(.*?/)\.exec')[1];s=sub1(s,r'/^(c\d\d)-(\w+)$/',rx)
    s=re.sub(r'f\.src="map/p0\.html\?v=1";',lambda m:C['over'],s)
    for l,r_ in ((r'document\.title="แผนที่รวม · A&P Final 2"',f'document.title="{C["ovt"]} · {C["nm"]}"'),(r'document\.title="A&P Final 2 · เรียนครบในที่เดียว"',f'document.title="{C["nm"]} · เรียนครบในที่เดียว"')): s,k=re.subn(l,lambda m:r_,s);assert k==1
    if C.get('mapname'): s=s.replace('["map","แผนที่"]',f'["map","{C["mapname"]}"]')
    ex=C.get('extra','')
    if 'window.__doc=' in old:
        i=old.index('window.__doc=');j=old.index('window.__show=',i);ex+=old[i:j]
    s=sub1(s,'/* ---------- routing ---------- */',ex+'\n/* ---------- routing ---------- */')
    if C.get('route'): s=sub1(s,'  else if(h==="overview")showOverview();',C['route']+'\n  else if(h==="overview")showOverview();')
    if C.get('show'): s=re.sub(r'window\.__show=.*\n',lambda m:C['show']+'\n',s)
    sw=re.findall(r'<script>if\((?:"service|location).*</script>',old)[-1]
    s=re.sub(r'<script>if\("serviceWorker".*</script>',lambda m:sw,s)
    assert 'Final 2' not in s or app=='ap-final2',re.findall(r'.{40}Final 2.{20}',s)
    open(p,'w',encoding='utf-8').write(s);print(app,N,len(s))
