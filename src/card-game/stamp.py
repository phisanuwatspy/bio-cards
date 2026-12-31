"""ใส่เลขรุ่นท้ายชื่อไฟล์ใน card-game/index.html เบราว์เซอร์จะได้ไม่ใช้ไฟล์เก่าที่จำไว้
รันทุกครั้งก่อน commit ที่แก้ card-game/: python3 src/card-game/stamp.py
artifact บน claude.ai ใช้ index.html ชุดที่ไม่มีเลขรุ่น ไม่ต้องส่งไฟล์นี้ขึ้นไป"""
import hashlib,os,re
C=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/card-game/'
h=hashlib.sha256()
for f in sorted(os.listdir(C)):
    if f.endswith(('.js','.css','.json')): h.update(f.encode()+open(C+f,'rb').read())
v=h.hexdigest()[:8];p=C+'index.html';s=open(p,encoding='utf-8').read()
s,n=re.subn(r'((?:src|href)="(?:style\.css|bodies\.js|art\.js|game\.js))(?:\?v=\w+)?"',lambda m:f'{m[1]}?v={v}"',s);assert n==4,n
open(p,'w',encoding='utf-8').write(s);print('รุ่น',v)
