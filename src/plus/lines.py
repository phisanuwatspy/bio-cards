"""ติดตั้ง lines-1.js (แสดงข้อความโดยไม่ใช้จุดกลาง) ในทุกหน้าของทั้ง 8 วิชา · รันซ้ำได้"""
import os,re,glob,shutil
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
rd=lambda p:open(p,encoding='utf-8',newline='').read()
def wr(p,s): open(p,'w',encoding='utf-8',newline='').write(s)
for a in ['ap','ap-mid2','ap-final1','ap-final2','orchem','orchem-final','biochem','biochem-final']:
    d=f'{R}/{a}/';shutil.copy(R+'/src/plus/lines-1.js',d+'lines-1.js');c=0;no=[]
    for p in glob.glob(d+'**/*.html',recursive=True):
        s=rd(p)
        if 'lines-1.js' in s: continue
        up='../'*os.path.relpath(p,d).count('/')
        t=re.sub(r'(<meta charset=[^>]*>)',lambda m:m[1]+f'<script src="{up}lines-1.js"></script>',s,count=1,flags=re.I)
        if t==s: no.append(os.path.relpath(p,R));continue
        wr(p,t);c+=1
    s=rd(d+'sw.js')
    if 'lines-1.js' not in s: wr(d+'sw.js',re.sub(r'(const FILES *= *\[)',r'\1"lines-1.js", ',s,count=1))
    print(a,c,'หน้า','ไม่ได้ใส่:' if no else '',*no)
