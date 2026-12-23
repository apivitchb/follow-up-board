# Project Agent Rules

## 1. ก่อนเริ่มงาน (Read On-Demand)
- อ่าน `docs/spec.md` เสมอ และยึดตามกฎในนั้นอย่างเคร่งครัด (รวมถึงแสดงเวอร์ชัน Package รอผู้ใช้ approve ก่อนติดตั้ง และไม่รัน `npm run build` เว้นแต่ผู้ใช้สั่ง)
- อ่าน `docs/step.md` เฉพาะ **3 Check-point ล่าสุด**
- อ่านไฟล์เฉพาะทางเมื่อเกี่ยวข้องกับงานเท่านั้น:
  - งาน UI / Frontend → `docs/design.md`
  - งาน Database / Prisma → `docs/skills/prisma.md` (`npx prisma db push` + `npx prisma generate` เท่านั้น ห้าม `migrate dev`)
  - งาน Authentication → `docs/features/auth.md`
  - งานฟีเจอร์เฉพาะหน้า → `docs/features/<feature>.md`

## 2. ระหว่างทำงาน
- ทำเฉพาะงานที่สั่ง ห้ามเพิ่ม Feature / Logic / UI นอกเหนือคำสั่ง ห้ามแก้ส่วนที่ไม่เกี่ยวข้อง และถามก่อนหากข้อมูลไม่พอ

## 3. จบแต่ละ Session (Review → Log → Commit)
- สรุปงาน → ถามผู้ใช้ก่อนว่า **`review ok ไหม`** (ห้าม commit ทันที)
- ถ้า **ไม่ ok** → แก้ไขตามสั่ง → ขอ review ใหม่ (หากเคยบันทึก Check-point ของรอบนี้ไว้แล้ว ให้แก้ไขที่อันเดิม)
- ถ้า **`review ok`** → เพิ่ม Check-point ใหม่แบบกระชับต่อท้าย `docs/step.md` (หมายเลข, วันที่/เวลา, สรุป, Created, Modified; ห้ามลบของเดิม) → `git add` & `git commit` ด้วยข้อความ `type: checkpoint N - <สรุป>`
- ตรวจว่าไม่มีความลับหรือ API Key หลุดเข้า commit (ต้องอยู่ใน `.gitignore`) และ **ห้าม `git push`** เว้นแต่ผู้ใช้สั่งโดยตรง
