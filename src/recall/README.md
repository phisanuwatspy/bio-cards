# คำถามดึงความจำ (active recall)
- `<app>.txt` คำถามของแต่ละวิชา → `python3 src/recall/build.py [app …]` สร้าง `<app>/recall-<ย่อ>-1.js`
- `python3 src/recall/voice.py [app …]` เติมบทพูดคำถามท้ายฉากลง `src/narration/<app>.txt` แล้วอัดด้วย `build.py <app> q- a-` ใน `src/narration`
- `recall-step-1.js` ต้นฉบับตัวต่อคำถามเข้ากับแอนิเมชัน Tutor และด่านท้ายหัวข้อ (คัดลอกไปทุกแอป)
