"""ตรวจโจทย์ทุกข้อที่ผู้เล่นเห็นจริง: python3 src/card-game/quiz.py [คำที่อยากดูตัวอย่าง]
ต้องผ่าน: ตัวเลือกครบ 4 และไม่ซ้ำ รหัสไม่ซ้ำ ไม่มีช่องว่างเปล่า  รายงาน: ชื่อการ์ดโผล่ในเฉลยข้อเดียว เฉลยยาวโดด สัดส่วนที่เฉลยยาวหรือสั้นที่สุด (สุ่ม = 25%)"""
import json,re,os,sys,subprocess,collections
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
def load(): return json.loads(subprocess.run(['osascript','-l','JavaScript',R+'/src/card-game/quiz.js',R],capture_output=True,text=True,check=True).stdout)
norm=lambda s:re.sub(r'[^a-z0-9ก-๙α-ω]','',s.lower())
def flags(q):
    f='';n=norm(q[2]);o=[norm(x) for x in q[5]];w=[norm(x) for x in re.split(r'[\s/,()–:+-]+',q[2]) if len(norm(x))>2]
    hit=lambda x:bool(n and n in x or len(x)>3 and x in n or any(y in x for y in w))
    if hit(o[0]) and not any(map(hit,o[1:])): f+='L'
    l=[len(x) for x in q[5]]
    if l[0]>1.35*max(l[1:]) and l[0]-max(l[1:])>8: f+='G'
    if l[0]<.5*min(l[1:]) and min(l[1:])-l[0]>12: f+='S'
    return f
if __name__=='__main__':
    Q=load();bad=[q for q in Q if len(q[5])!=4 or len(set(q[5]))!=4 or not all(isinstance(x,str) and x.strip() and 'undefined' not in x for x in [q[4],*q[5]])];ids=collections.Counter(q[0] for q in Q)
    C=collections.Counter(q[3] for q in Q);F=collections.defaultdict(collections.Counter)
    for q in Q:
        l=[len(x) for x in q[5]];c=F[q[3]]
        for f in flags(q): c[f]+=1
        c['max']+=(l[0]==max(l))/l.count(max(l));c['min']+=(l[0]==min(l))/l.count(min(l))
    print(len(Q),'ข้อ เสีย',len(bad),bad[:3],'รหัสซ้ำ',[i for i,n in ids.items() if n>1][:5])
    for k in sorted(C): c=F[k];print(f"{k:14}{C[k]:5} ชื่อรั่ว {c['L']:4} ยาวโดด {c['G']:4} สั้นโดด {c['S']:4} เฉลยยาวสุด {100*c['max']/C[k]:3.0f}% สั้นสุด {100*c['min']/C[k]:3.0f}%")
    sys.exit(bool(bad) or len(ids)!=len(Q))
