"""ใส่เลขรุ่นท้ายชื่อไฟล์ใน card-game/index.html เบราว์เซอร์จะได้ไม่ใช้ไฟล์เก่าที่จำไว้
และใส่วันของรุ่น (เวลาไทย) ใน game.js ให้หน้าแรกแสดงเป็น V.26 ธ.ค. ถ้าวันนั้น commit ไปแล้วรุ่นหนึ่ง จะต่อเวลาให้เป็น V.26 ธ.ค. 14:30
ถ้าไม่มีอะไรเปลี่ยน เลขรุ่นก็ไม่เปลี่ยน
รันทุกครั้งก่อน commit ที่แก้ card-game/: python3 src/card-game/stamp.py
artifact บน claude.ai ใช้ index.html ชุดที่ไม่มีเลขรุ่น ไม่ต้องส่งไฟล์นี้ขึ้นไป แต่ต้องส่ง game.js ทุกครั้ง เลขรุ่นจะได้ตรงกับเว็บ"""
import hashlib,os,re,subprocess
from datetime import datetime,timedelta,timezone
C=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/card-game/'
rd=lambda f:open(C+f,encoding='utf-8').read()
REL=re.compile(r"^const REL='([^']*)'",re.M)
def label(d,last):
    day=f"{d.day} {'ม.ค. ก.พ. มี.ค. เม.ย. พ.ค. มิ.ย. ก.ค. ส.ค. ก.ย. ต.ค. พ.ย. ธ.ค.'.split()[d.month-1]}"
    return f'{day} {d:%H:%M}' if last.split()[:2]==day.split() else day
g=rd('game.js');assert len(REL.findall(g))==1
h=hashlib.sha256()
for f in sorted(os.listdir(C)):
    if f.endswith(('.js','.css','.json')): h.update(f.encode()+(REL.sub("const REL=''",g).encode() if f=='game.js' else open(C+f,'rb').read()))
v=h.hexdigest()[:8];s=rd('index.html');t=REL.search(g)[1]
if not t or f'game.js?v={v}"' not in s:
    last=REL.search(subprocess.run(['git','-C',C,'show','HEAD:./game.js'],capture_output=True,check=True).stdout.decode())
    t=label(datetime.now(timezone(timedelta(hours=7))),last[1] if last else '');open(C+'game.js','w',encoding='utf-8').write(REL.sub(f"const REL='{t}'",g))
s,n=re.subn(r'((?:src|href)="(?:style\.css|bodies\.js|art\.js|world\.js|game\.js))(?:\?v=\w+)?"',lambda m:f'{m[1]}?v={v}"',s);assert n==5,n
open(C+'index.html','w',encoding='utf-8').write(s);print('รุ่น',v,'V.'+t)
