# Follow-up board Application

Web Application สำหรับจัดการรายชื่อผู้ติดต่อ สถานะ และวันติดตาม

## Tech Stack
- Next.js
- Typescript
- Prisma โดยใช้ PG Adapter และ Client ด้วย
- Supabase PostgreSQL
- Better Auth
- Vitest : ใช้ UI ด้วย

## Set-up rules
- ใช้ Package Version Stable ล่าสุด
- Do not use Beta, Canary or Experimental version of package
- หากจำเป็นต้องเพิ่ม Package ให้ตรวจสอบความเข้ากันได้กับ Next.js ก่อนเพิ่ม
- แสดงเวอร์ชั่นที่จะ Package ที่จะลงก่อนและรอให้ approve เสมอ

## Working rules
- ทำงานเฉพาะงานที่ได้รับคำสั่งในแต่ละครั้ง
- ห้ามเพิ่ม Feature, Logic หรือ UI ที่ไม่ได้ระบุ
- ห้ามแก้ไขส่วนที่ไม่เกี่ยวข้องกับงานเดิมที่มีอยู่
- หากข้อมูลไม่เพียงพอหรือจำเป็นต้องขยายขอบเขต ให้ถามก่อนทำ
- ไม่ต้อง npm run build ทดสอบ

## Access
- จะเข้าดูหน้าภายในได้ จะต้องเป็น User ที่ log in อยู่
- ผู้ใช้ที่ดู เพิ่ม แก้ไข และลบได้เฉพาะข้อมูลของ contact ตัวเอง