# Project Agent Rules

## 1. อ่านไฟล์ใน `docs/` เสมอ (Always Read `docs/`)
- ทุกครั้งก่อนเริ่มทำงานในโปรเจกต์นี้ **ต้องอ่านไฟล์ทั้งหมดในโฟลเดอร์ `docs/` เสมอ** ได้แก่:
  - `docs/spec.md` — ข้อกำหนดโปรเจกต์, Tech Stack, Set-up rules และ Working rules
  - `docs/design.md` — Design System, สี, Typography, Layout และแนวทาง UI
  - `docs/step.md` — ประวัติ Check-point ของงานที่ทำไปแล้วทั้งหมด
  - `docs/skills/prisma.md` — กฎการทำงานกับ Prisma และ Database Schema
- ยึดถือและปฏิบัติตามกฎใน `docs/spec.md` อย่างเคร่งครัดทุกครั้ง:
  - ทำงานเฉพาะงานที่ได้รับคำสั่งในแต่ละครั้ง
  - ห้ามเพิ่ม Feature, Logic หรือ UI ที่ไม่ได้ระบุ
  - ห้ามแก้ไขส่วนที่ไม่เกี่ยวข้องกับงานเดิมที่มีอยู่
  - หากข้อมูลไม่เพียงพอหรือจำเป็นต้องขยายขอบเขต ให้ถามก่อนทำ
  - ใช้ Package เวอร์ชัน Stable ล่าสุดเท่านั้น (ห้ามใช้ Beta, Canary หรือ Experimental), ตรวจสอบความเข้ากันได้กับ Next.js ก่อนเพิ่ม และ**แสดงเวอร์ชันของ Package ที่จะลงก่อนและรอให้ผู้ใช้ approve เสมอ**
  - ไม่ต้องรัน `npm run build` ทดสอบ (เว้นแต่ผู้ใช้สั่งโดยตรง)
- ยึดถือและปฏิบัติตามกฎใน `docs/skills/prisma.md` ทุกครั้งเมื่อปรับเปลี่ยน Database Schema:
  - ใช้ `npx prisma db push` เท่านั้น (ห้ามใช้ `npx prisma migrate dev`)
  - รัน `npx prisma generate` เสมอ

## 2. บันทึก Check-point ใน `docs/step.md` เสมอ (Always Log Check-points)
- ทุกครั้งที่ทำงานเสร็จในแต่ละ session และผู้ใช้ตอบ **`review ok`** แล้ว **ต้องเพิ่มรายละเอียด Check-point ใหม่ต่อท้ายในไฟล์ `docs/step.md` ก่อนทำการ `git commit` เสมอ** (ห้ามลบ Check-point เดิม)
- หากมีการแก้ไขเพิ่มเติมภายใน session เดิมที่เคยบันทึก Check-point ไว้แล้ว ให้แก้ไขที่ Check-point เดิมของ session นั้น (ไม่สร้างหมายเลข Check-point ใหม่)
- ในแต่ละ Check-point ต้องระบุข้อมูลต่อไปนี้ให้ชัดเจน:
  - หมายเลข Check-point และวันที่/เวลา
  - สรุปงานที่ทำในรอบนั้น
  - **Created:** รายการไฟล์หรือโฟลเดอร์ที่สร้างใหม่พร้อมคำอธิบายสั้นๆ
  - **Modified:** รายการไฟล์ที่แก้ไขพร้อมรายละเอียดว่าแก้อะไร (ถ้าไม่มีให้ระบุว่าไม่มี)

## 3. ขอ Review ก่อนบันทึก Check-point และ Git Commit (Review Before Logging & Commit)
- ทุกครั้งที่ทำงานเสร็จในแต่ละ session **ห้ามเพิ่งทำการ `git commit` ทันที** ให้สรุปงานและ**ถามผู้ใช้ก่อนว่า `review ok ไหม`**
- หากผู้ใช้ตอบ **`review ok`** → ให้บันทึก Check-point ลงใน `docs/step.md` แล้วทำการ `git add` และ `git commit` การเปลี่ยนแปลงทั้งหมดของรอบนั้นได้เลยทันที
- หากผู้ใช้ตอบ **ไม่ ok** → ให้รอรับคำสั่งแก้ไขเพิ่มเติมในส่วนของ session นั้น เมื่อแก้ไขเสร็จให้ขอ review ใหม่อีกครั้ง (หากเคยเขียน Check-point ของ session นั้นไว้แล้ว ให้แก้ไขใน Check-point เดิม)
- ตั้งชื่อ commit message ให้สื่อความหมายชัดเจน (เช่น `chore: checkpoint N - <สรุปงาน>`)
- ตรวจสอบให้แน่ใจว่าไม่มีไฟล์ความลับหรือ API Key หลุดเข้าไปใน commit (ต้องถูก ignore ไว้ใน `.gitignore`)
- **ไม่ต้อง `git push`** เว้นแต่ผู้ใช้จะสั่งโดยตรง
