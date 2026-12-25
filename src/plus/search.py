"""สร้าง search-1.js (สารบัญ + เนื้อหาจาก Mind map) ของทั้ง 8 วิชา · python3 src/plus/search.py
   SD = {c:[[บท,[หัวข้อ Explore],[บทย่อย Tutor]],…], k:[[ลำดับบท,"l3"|"t2",คำ,ความหมาย],…]}"""
import json,os,re,subprocess,glob,tempfile
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
J='/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc'
TP=json.load(open(R+'/src/plus/topics.json',encoding='utf-8'))
ALIAS={('bf09','การย่อย'):'l0',('bf09','ชะตา pyruvate'):'l2',('bf09','ETC & ATP ⭐'):'l4',('bf09','Photosynthesis & glyoxylate'):'l9',('bf11','Glyoxylate'):'l4'}
nz=lambda t:re.sub(r'[^0-9a-zก-๙]+','',re.sub(r'<[^>]+>|^\d+(\.\d+)?\.?\s','',t).lower())
def mm(a):
    js='var window=this;'+''.join(f"load('{p}');" for p in sorted(glob.glob(f'{R}/{a}/mm-data*.js')))+'print(JSON.stringify(MM))'
    f=tempfile.NamedTemporaryFile('w',suffix='.js',delete=False);f.write(js);f.close()
    return json.loads(subprocess.run([J,f.name],capture_output=True,text=True).stdout)
for a,ch in TP.items():
    for t in ch.values(): t['tut']=[re.sub(r'^\d+(\.\d+)?\.? (?=\S)','',x) for x in t['tut']]
    M=mm(a);K=[];miss=[]
    for ci,(c,t) in enumerate(ch.items()):
        real=[x for x in t['lab'] if x not in('It all connected','สรุปกันตาย')]
        ln=[nz(x) for x in real];tn=[nz(x) for x in t['tut']]
        for bi,b in enumerate(M[c]['b']):
            n=nz(b[0]);g=None
            if isinstance(b[1],int): g=('l%d'%b[1]) if len(real)==len(t['tut']) else 't%d'%b[1]
            elif n in ln: g='l%d'%ln.index(n)
            elif n in tn: g='t%d'%tn.index(n)
            elif len(M[c]['b'])==len(real) and a!='ap': g='l%d'%bi
            elif len(M[c]['b'])==len(tn): g='t%d'%bi
            g=ALIAS.get((c,b[0]),g)
            if g is None: miss.append((c,b[0]));g='m0'
            for x in b[2]:
                rows=x[1] if isinstance(x[1],list) else [[x[0],x[1]]+x[2:]]
                for r in rows:
                    w=re.sub(r'<[^>]+>|⭐(#\d+)?','',str(r[0])).strip();d=re.sub(r'<[^>]+>|⭐(#\d+)?','',str(r[1] if len(r)>1 else '')).strip()
                    if isinstance(x[1],list) and len(w)<14: d=(d+' · ' if d else '')+re.sub(r'<[^>]+>','',x[0])
                    K.append([ci,g,w,d])
    D={'c':[[c,t['lab'],t['tut']] for c,t in ch.items()],'k':K}
    s='/* สารบัญค้นหา · สร้างจาก src/plus/search.py */\nwindow.SD='+json.dumps(D,ensure_ascii=False,separators=(',',':'))+';\n'
    open(f'{R}/{a}/search-1.js','w',encoding='utf-8').write(s)
    print(a,len(K),'รายการ',len(s.encode())//1024,'KB','ไม่พบหัวข้อ:',miss)
