"""ชุดข้อสอบกลาง 1 ไฟล์ ใช้ร่วม 8 วิชา · แก้ที่ src/exam/exam-kit-13.js แล้วรัน: python3 src/exam/build.py"""
import os,shutil
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
for a in ['ap','ap-mid2','ap-final1','ap-final2','orchem/learn','orchem-final/learn','biochem/learn','biochem-final/learn']:
    shutil.copy(f'{R}/src/exam/exam-kit-13.js',f'{R}/{a}/exam-kit-13.js')
print('exam-kit-13.js → 8 วิชา')
