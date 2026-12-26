# Dive UI Round 1 Implementation Plan

**Goal:** หน้าแรกปุ่มเดียว การ์ดบอกความจำ แท็บ 3 กลุ่ม และโหมดกลางคืน
**Architecture:** แก้ต้นฉบับ `src/dive/build/src/{hub,recall}.html` ตรรกะล้วนอยู่ใน `core.js` แล้ว `src/dive/shell.py` สร้าง `dive/index.html`, `dive/h/recall.html`, `dive/h/core.js`, `dive/sw.js`
**Spec:** docs/superpowers/specs/2026-12-26-dive-ui-round1-design.md
**Execution:** ทำเองใน session นี้

## Review Focus
- ผู้ใช้ใหม่ที่ไม่มีข้อมูลเลย
- เรียนครบทุกบทและไม่มีใบถึงกำหนด
- กำลังสอบอยู่ ต้องสลับกลุ่มแท็บไม่ได้
- บทที่ไม่มีบางแท็บ (ไม่มี Sim)
- เปิดค้างข้าม 19:00

## Tasks
- [x] 1 `shell.py`: สร้างจากต้นฉบับที่ยังไม่แก้ ต้องได้ไฟล์เดิมทุกไบต์
- [x] 2 `core.js`: `isNight(mode,hour)`, `memOf(srs,day)`, `memText(m)`, `nextOf(T,plan,last,done)` ทดสอบด้วย `osascript -l JavaScript src/dive/test/core.test.js`
- [x] 3 หน้าแรกและ `#today` และหน้าทวน `?go=1` ที่ต่อไปบทถัดไป
- [x] 4 การ์ดบท
- [x] 5 แท็บ 3 กลุ่ม
- [x] 6 โหมดกลางคืน
- [x] 7 ตรวจในเบราว์เซอร์ 375 และ 1280 สว่างและมืด, bump `sw.js`, README
