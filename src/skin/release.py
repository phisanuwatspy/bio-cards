"""ป้ายเวอร์ชันจากนาฬิกา (เวลาไทย) + เลขไฟล์กันแคช + เพิ่มธีมใน sw.js · รันครั้งเดียวต่อการอัปเดต: release.py [แอป ...]"""
import os,re,glob,datetime,sys
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
APPS=['ap','ap-mid2','ap-final1','orchem','orchem-final','biochem','biochem-final','ap-final2']
TODAY=not sys.argv[1:] or 'today' in sys.argv  # หน้า "วันนี้" รวมทุกวิชา
APPS=[a for a in sys.argv[1:] if a!='today'] if sys.argv[1:] else APPS
MON='ม.ค. ก.พ. มี.ค. เม.ย. พ.ค. มิ.ย. ก.ค. ส.ค. ก.ย. ต.ค. พ.ย. ธ.ค.'.split()
n=datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=7)))
DAY=f'V.{n.day} {MON[n.month-1]}';key=f'{n:%d%m%H%M}'
rd=lambda p:open(p,encoding='utf-8',newline='').read()
def wr(p,s): open(p,'w',encoding='utf-8',newline='').write(s)
# วันเดียวมีหลายรุ่นค่อยใส่เวลาต่อท้าย
lab=f'{DAY} {n:%H:%M}' if any(re.search(re.escape(DAY)+r'(?!\d)',rd(f'{R}/{a}/index.html')) for a in APPS) else DAY
for a in APPS:
    d=f'{R}/{a}/';c=0
    for p in glob.glob(d+'**/*.html',recursive=True)+glob.glob(d+'*.js')+glob.glob(d+'learn/*.js'):
        s=rd(p);t=re.sub(r'V\.\d{1,2} (?:'+'|'.join(map(re.escape,MON))+r')(?: \d\d:\d\d)?',lab,s)
        if t!=s: wr(p,t);c+=1
    p=d+'index.html';s=rd(p);i=s.index('function srcFor');j=s.index('\n',i);l=s[i:j]
    l=re.sub(r'(learn/"\+t\.id\+"\.html|maptab\.html|sim\.html|boss\.html|mind\.html|watch\.html)\?[vr]=[^"&]*',rf'\1?v={key}',l)
    l=re.sub(r'FILE\(t\.id\)(?:\+"\?v=\d+")?',f'FILE(t.id)+"?v={key}"',l)
    s=s[:i]+l+s[j:]
    s=re.sub(r'(skin-hub-[a-z0-9-]+\.css)(?:\?v=\d+)?"',rf'\1?v={key}"',s);s=re.sub(r'HP\.init\(\{(?:v:"\d+",)?',f'HP.init({{v:"{key}",',s);wr(p,s)
    if os.path.exists(d+'maptab.html'):
        s=rd(d+'maptab.html');wr(d+'maptab.html',re.sub(r'(mind|cog)\.html\?v=\d+',rf'\1.html?v={key}',s))
    for p in glob.glob(d+'**/*.html',recursive=True):
        s=rd(p);t=re.sub(r'(skin-(?:page|sim|dark)-1\.css|cine-4\.js|exam-kit-13\.js|ap-kit-13\.js|apm-kit-2\.js|apf-kit-2\.js|ap2-kit-2\.js|hub-plus-1\.(?:js|css)|lines-1\.js|sort-(?:data-)?1\.js)(?:\?v=\d+)?"',rf'\1?v={key}"',s)
        if t!=s: wr(p,t)
    for p in glob.glob(d+'**/*.html',recursive=True):  # คลังข้อสอบ: ชื่อไฟล์เดิม จึงต้องเปลี่ยนเลขกันแคช
        s=rd(p);t=re.sub(r'((?<![\w-])(?:(?:xk2-)?bank-[a-z]+\d+(?:-\d)?|c\d\d-(?:\d|add\d*))\.js)(?:\?v=\d+)?"',rf'\1?v={key}"',s)
        t=re.sub(r'(CID\+"-1\.js)(?:\?v=\d+)?"',rf'\1?v={key}"',t)
        if t!=s: wr(p,t)
    s=rd(d+'sw.js')
    s=re.sub(r'(VERSION *= *")([a-z]+\d?(?:-[a-z]+)*)-[^"]*"',rf'\1\2-{key}"',s,count=1)
    if 'skin-hub-' not in s:
        css=', '.join(f'"{os.path.basename(x)}"' for x in sorted(glob.glob(d+'skin-*.css')))
        s=re.sub(r'(const FILES *= *\[)',lambda m:m[1]+css+', ',s,count=1)
    wr(d+'sw.js',s);print(a,'labels in',c,'files',re.search(r'VERSION *= *"[^"]*"',s)[0],'ignoreSearch' in s,l[-150:])
if TODAY:
    p=f'{R}/today/index.html';s=rd(p)
    s=re.sub(r'V\.\d{1,2} (?:'+'|'.join(map(re.escape,MON))+r')(?: \d\d:\d\d)?',lab,s)
    wr(p,re.sub(r'((?:today-1\.(?:js|css)|data-1\.js|recall-all-1\.js|lines-1\.js))(?:\?v=\d+)?"',rf'\1?v={key}"',s))
    p=f'{R}/today/sw.js';wr(p,re.sub(r'(VERSION *= *")today-[^"]*"',rf'\1today-{key}"',rd(p),count=1));print('today')
print(lab)
