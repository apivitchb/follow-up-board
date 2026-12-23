# Follow-up Board

Web Application สำหรับจัดการรายชื่อผู้ติดต่อ สถานะการคุย และวันนัดติดตาม (Follow-up) แบบแยกข้อมูลตามบัญชีผู้ใช้แต่ละคน

- **Live Demo (Production):** https://follow-up-board-vert.vercel.app

---

## Tech Stack & เครื่องมือที่ใช้

| เครื่องมือ | เวอร์ชันหลัก | ทำหน้าที่อะไร (อธิบายเข้าใจง่าย) |
| --- | --- | --- |
| **Next.js (App Router)** | `16.5.3` | เฟรมเวิร์กหลักสำหรับสร้างทั้งหน้าเว็บ (Frontend) และฝั่งเซิร์ฟเวอร์/API (Backend) ในโปรเจกต์เดียว |
| **React** | `19.3.1` | ไลบรารีสร้าง UI และจัดการ state บนหน้าเว็บ |
| **TypeScript** | `^5` | เพิ่มการตรวจชนิดข้อมูล (Type) ช่วยกันพลาดก่อนรันจริง |
| **Tailwind CSS** | `4.3.3` | เครื่องมือจัดสไตล์ UI ตาม Design Tokens ของโปรเจกต์ (`docs/design.md`) |
| **Supabase (PostgreSQL)** | Cloud DB | ฐานข้อมูล PostgreSQL บนคลาวด์ สำหรับเก็บข้อมูลผู้ใช้และรายชื่อผู้ติดต่อ |
| **Prisma ORM + PG Adapter** | `7.10.1` | ตัวกลางคุยกับฐานข้อมูล PostgreSQL ด้วยโค้ด TypeScript (`@prisma/client`, `@prisma/adapter-pg`, `pg`) |
| **Better Auth** | `1.7.31` | ระบบสมาชิก สมัครสมาชิก (Sign-up), เข้าสู่ระบบ (Sign-in), ออกจากระบบ (Sign-out) และจัดการ Session |
| **Vitest + Vitest UI** | `5.1.2` | เครื่องมือเขียนและรัน Unit Test พร้อมหน้าเว็บสำหรับดูผลการทดสอบ |
| **ESLint** | `^10` | ตัวตรวจคุณภาพโค้ดและหาจุดผิดพลาดเบื้องต้น |
| **Google Stitch** | MCP | ใช้ดึงดีไซน์ UI (Dashboard และ Contacts List) มาแปลงเป็นโค้ด Next.js |
| **Vercel** | Hosting | แพลตฟอร์มนำเว็บขึ้นออนไลน์ เชื่อมกับ GitHub เพื่อ Deploy อัตโนมัติทุกครั้งที่ `git push` |

---

## หน้าเว็บ (Routes) และสิทธิ์การเข้าถึง (Access Control)

| เส้นทาง | คำอธิบาย | สิทธิ์การเข้าถึง |
| --- | --- | --- |
| `/` | หน้าแรก — Redirect อัตโนมัติไป `/dashboard` (ถ้า Log-in แล้ว) หรือ `/sign-in` (ถ้ายังไม่ Log-in) | สาธารณะ |
| `/sign-in` | หน้าเข้าสู่ระบบด้วย Email และ Password | เฉพาะยังไม่ Log-in (ถ้า Log-in แล้วจะพาไป `/dashboard`) |
| `/sign-up` | หน้าสมัครสมาชิก (ชื่อ, Email, Password, ยืนยันรหัสผ่าน) | เฉพาะยังไม่ Log-in (ถ้า Log-in แล้วจะพาไป `/dashboard`) |
| `/dashboard` | สรุปจำนวนผู้ติดต่อตามสถานะ + ตารางรายการที่ต้องติดตามวันนี้ พร้อมเปิด Modal เพิ่ม/แก้ไข/ปิดงานได้ทันที | ต้อง Log-in |
| `/contacts` | จัดการรายชื่อผู้ติดต่อทั้งหมด (ค้นหา, กรองตามสถานะ/ช่องทาง, เพิ่ม, แก้ไข, ลบ) | ต้อง Log-in |
| `/api/auth/[...all]` | API Route ของ Better Auth สำหรับจัดการ Sign-up, Sign-in, Sign-out และ Session | API ภายใน |
| `/products` | หน้าตัวอย่างสำหรับทดลองเขียนและรัน Unit Test (`calculateTotal`) | สาธารณะ |

> **การป้องกันสิทธิ์ 3 ชั้น**
> 1. **`src/proxy.ts`** — ตรวจ Session Cookie ก่อนเข้าหน้า `/dashboard` และ `/contacts` (convention ใหม่ของ Next.js 16 แทน `middleware.ts`)
> 2. **`src/lib/session.ts`** — ฟังก์ชัน `requireSession()` ตรวจสอบ Session จริงกับฐานข้อมูลฝั่ง Server
> 3. **`src/actions/contacts.ts` & `src/lib/contacts.ts`** — บังคับกรอง `where: { userId }` ทุกคำสั่ง ดู/เพิ่ม/แก้ไข/ลบ ได้เฉพาะข้อมูลของตัวเองเท่านั้น

---

## โครงสร้างโปรเจกต์

```text
project05-followup-board/
├── docs/                          # เอกสารข้อกำหนดและประวัติโปรเจกต์
│   ├── spec.md                    # Tech stack, กฎการติดตั้ง package, ขอบเขต และ Access rules
│   ├── design.md                  # Design system (สี, ฟอนต์, spacing, radius, motion)
│   ├── step.md                    # ประวัติ Check-point การทำงานแต่ละรอบ
│   ├── features/
│   │   ├── auth.md                # ข้อกำหนดหน้า Authentication (/sign-in, /sign-up)
│   │   └── contacts.md            # ข้อกำหนดหน้า Contacts (/contacts)
│   └── skills/
│       └── prisma.md              # กฎการใช้งาน Prisma (ใช้ db push + generate เท่านั้น)
├── prisma/
│   └── schema.prisma              # โครงสร้างตารางฐานข้อมูล (User, Contact, Session, Account, Verification)
├── prisma7.config.ts              # ไฟล์ตั้งค่า Prisma CLI เวอร์ชัน 7 (โหลด DATABASE_URL จาก .env)
├── src/
│   ├── proxy.ts                   # Route Guard ตรวจ cookie ก่อนเข้าหน้าภายใน (Next.js 16)
│   ├── actions/
│   │   ├── contacts.ts            # Server Actions: เพิ่ม / แก้ไข / ลบ / ปิดงาน Contact
│   │   └── contacts.test.ts       # Unit Test ของ Server Actions
│   ├── app/                       # Next.js App Router (แต่ละโฟลเดอร์คือ 1 หน้าเว็บ)
│   │   ├── layout.tsx             # Layout หลัก (โหลดฟอนต์, Dark mode, Sidebar)
│   │   ├── globals.css            # Design Tokens สำหรับ Tailwind CSS v4
│   │   ├── page.tsx               # หน้าแรก (/) redirect ตามสถานะ Log-in
│   │   ├── sign-in/page.tsx       # หน้าเข้าสู่ระบบ
│   │   ├── sign-up/page.tsx       # หน้าสมัครสมาชิก
│   │   ├── dashboard/page.tsx     # หน้า Dashboard
│   │   ├── contacts/page.tsx      # หน้าจัดการรายชื่อผู้ติดต่อ
│   │   ├── products/              # หน้าตัวอย่างทดสอบ Vitest
│   │   └── api/auth/[...all]/     # API Endpoint ของ Better Auth
│   ├── components/                # UI Components ที่ใช้ซ้ำได้
│   │   ├── Sidebar.tsx            # เมนูด้านซ้าย + แถบชื่อผู้ใช้ + ปุ่มออกจากระบบ
│   │   ├── DashboardClient.tsx    # ส่วนโต้ตอบหน้า /dashboard
│   │   ├── ContactsClient.tsx     # ตาราง ค้นหา กรอง และปุ่มจัดการหน้า /contacts
│   │   ├── ContactFormModal.tsx   # Modal ฟอร์มเพิ่ม/แก้ไขผู้ติดต่อ (ใช้ร่วมกันทั้ง Dashboard และ Contacts)
│   │   ├── SignInForm.tsx         # ฟอร์มเข้าสู่ระบบ
│   │   └── SignUpForm.tsx         # ฟอร์มสมัครสมาชิก (พร้อมตรวจสอบ Confirm Password)
│   ├── lib/                       # โค้ดช่วยเหลือและตัวเชื่อมต่อบริการต่างๆ
│   │   ├── prisma.ts              # Prisma Client singleton + PG Adapter
│   │   ├── auth.ts                # Better Auth ฝั่ง Server
│   │   ├── auth-client.ts         # Better Auth ฝั่ง Client (useSession, signIn, signUp, signOut)
│   │   ├── session.ts             # Helper ตรวจ session บน Server Component
│   │   ├── contacts.ts            # DAL ดึงรายการ Contact ของผู้ใช้ (listContactsForUser)
│   │   ├── contacts.test.ts       # Unit Test ของการดึงรายการ Contact
│   │   ├── contact-types.ts       # Types, ค่าตัวเลือก, ฟังก์ชันแปลงวันที่ไทย และ normalize ค่า
│   │   └── contact-types.test.ts  # Unit Test ของ helpers
│   └── generated/prisma/          # โค้ด Prisma Client ที่ถูกสร้างอัตโนมัติ (อยู่ใน .gitignore)
├── vitest.config.mts              # ไฟล์ตั้งค่า Vitest และ path alias (@/*)
├── next.config.ts                 # ไฟล์ตั้งค่า Next.js (cacheComponents, partialPrefetching)
├── AGENTS.md / GEMINI.md          # กฎการทำงานของ AI Agent ประจำโปรเจกต์
└── package.json                   # รายการ dependencies และ scripts
```

---

## โครงสร้างฐานข้อมูล (Database Schema)

ใช้ **PostgreSQL บน Supabase** จัดการตารางผ่าน `prisma/schema.prisma`:

| ตาราง (Table) | หน้าที่ | ฟิลด์สำคัญ |
| --- | --- | --- |
| **`user`** | ข้อมูลบัญชีผู้ใช้ | `id`, `name`, `email` (unique), `emailVerified`, `image`, `createdAt`, `updatedAt` |
| **`contact`** | ข้อมูลรายชื่อผู้ติดต่อ (ผูกกับ `user`) | `id`, `name`, `company`, `email`, `phone`, `channel`, `interest`, `status` (`รายการใหม่` / `กำลังคุย` / `ปิดงาน`), `followUpDate`, `note`, `userId` (FK → `user.id`, Cascade Delete) |
| **`session`** | สถานะการล็อกอินที่ยังใช้งานอยู่ (1 แถวต่อการ Log-in 1 ครั้ง) | `id`, `token` (unique), `expiresAt`, `ipAddress`, `userAgent`, `userId` |
| **`account`** | ข้อมูลการยืนยันตัวตน (เช่น รหัสผ่านที่ hash แล้วของ Better Auth) | `id`, `accountId`, `providerId`, `userId`, `password` |
| **`verification`** | ตารางสำหรับเก็บ token ยืนยันตัวตนของ Better Auth | `id`, `identifier`, `value`, `expiresAt` |

### ความสัมพันธ์หลัก
- `User` **1 : N** `Contact` — ผู้ใช้ 1 คนมีได้หลายรายชื่อผู้ติดต่อ และเห็น/แก้ไข/ลบได้เฉพาะของตัวเอง
- `User` **1 : N** `Session` — ผู้ใช้ 1 คนล็อกอินพร้อมกันหลายอุปกรณ์/เบราว์เซอร์ได้ (กด `ออกจากระบบ` จะลบแถว session ของเครื่องนั้นออก)
- `User` **1 : N** `Account` — เก็บข้อมูลการล็อกอินด้วย Email/Password

### คำสั่ง Prisma ที่ใช้ในโปรเจกต์นี้
ตามกฎใน `docs/skills/prisma.md`:
```bash
npx prisma db push      # ซิงค์โครงสร้างตารางใน schema.prisma ไปยัง Supabase (ห้ามใช้ migrate dev)
npx prisma generate     # สร้าง Prisma Client ใหม่ทุกครั้งหลังแก้ schema
```

---

## Environment Variables (`.env`)

สร้างไฟล์ `.env` ที่ root ของโปรเจกต์ (ไฟล์นี้ถูก ignore ใน `.gitignore` **ห้าม commit ขึ้น GitHub**):

```env
DATABASE_URL="postgresql://<USER>:<PASSWORD>@<HOST>:5432/postgres"
BETTER_AUTH_SECRET="<RANDOM_SECRET_KEY>"
BETTER_AUTH_URL="http://localhost:3000"
```

- **`DATABASE_URL`**: Connection String ของ Supabase PostgreSQL *(หากรหัสผ่านมีอักขระพิเศษ เช่น `/`, `^`, `@` ต้อง URL-encode ก่อน)*
- **`BETTER_AUTH_SECRET`**: คีย์สุ่มสำหรับเข้ารหัส Session/Cookie ของ Better Auth
- **`BETTER_AUTH_URL`**: URL ของเว็บ (ในเครื่องใช้ `http://localhost:3000`, บน Vercel ใช้โดเมนหลักจริง เช่น `https://follow-up-board-vert.vercel.app`)
- **`BETTER_AUTH_TRUSTED_ORIGINS`** *(Optional บน Production)*: ใส่เพิ่มได้หากต้องการอนุญาต Preview URL หลายโดเมน เช่น `https://follow-up-board-*.vercel.app`

---

## การเริ่มต้นใช้งานในเครื่อง (Getting Started)

```bash
# 1. ติดตั้ง dependencies (จะมี postinstall รัน prisma generate ให้อัตโนมัติ)
npm install

# 2. ตั้งค่าไฟล์ .env ตามหัวข้อด้านบน

# 3. ซิงค์ตารางฐานข้อมูลและสร้าง Prisma Client
npx prisma db push
npx prisma generate

# 4. รันเซิร์ฟเวอร์สำหรับพัฒนา
npm run dev
```

เปิดเบราว์เซอร์ไปที่ [http://localhost:3000](http://localhost:3000)

---

## คำสั่งทดสอบและตรวจสอบคุณภาพโค้ด (Scripts)

```bash
npm run dev          # รันเซิร์ฟเวอร์พัฒนา (http://localhost:3000)
npm run build        # Build สำหรับ Production
npm run lint         # ตรวจคุณภาพโค้ดด้วย ESLint
npx tsc --noEmit     # ตรวจชนิดข้อมูล TypeScript ทั้งโปรเจกต์
npm run test         # รัน Unit Test ด้วย Vitest (CLI)
npm run test:ui      # รัน Unit Test พร้อมหน้าเว็บ Vitest UI
```

> **ทิปสำหรับ `npm run test:ui` (Vitest 5):** ระบบความปลอดภัยของ Vitest 5 ต้องเปิดผ่าน URL ที่มี **`?token=...`** ซึ่งพิมพ์อยู่ใน Terminal เช่น
> `http://localhost:51204/__vitest__/?token=...`
> หากเปิดเฉพาะ `http://localhost:51204/__vitest__/` เปล่าๆ จะขึ้นข้อความให้เปิดลิงก์ที่มี token

---

## การ Deploy บน Vercel

โปรเจกต์นี้เชื่อมกับ GitHub (`main` branch) บน Vercel แล้ว ทุกครั้งที่ `git push` ขึ้น `main` Vercel จะ Build และอัปเดตโดเมนหลักให้อัตโนมัติ

- **Build Command:** `npx prisma generate && next build`
- **Environment Variables บน Vercel:** ตั้งค่า `DATABASE_URL`, `BETTER_AUTH_SECRET`, และ `BETTER_AUTH_URL` ให้ตรงกับโดเมนหลักของโปรเจกต์ (ไม่ใส่เครื่องหมาย `"..."` ครอบค่า)
- **เกี่ยวกับลิงก์แบบสุ่ม (Preview URL) vs โดเมนหลัก:** Vercel จะสร้างลิงก์เฉพาะเวอร์ชันที่มีรหัสสุ่มทุกครั้งที่ Deploy เพื่อใช้ตรวจสอบและ Rollback ย้อนกลับได้ทันที ส่วนโดเมนหลัก (`https://follow-up-board-vert.vercel.app`) จะชี้ไปยังเวอร์ชันล่าสุดที่ Build ผ่านเสมอ

*(หากมีการแก้ `prisma/schema.prisma` อย่าลืมรัน `npx prisma db push` ในเครื่อง และหากเพิ่มตัวแปรใหม่ใน `.env` อย่าลืมเพิ่มบน Vercel ด้วย)*

---

## การทำงานร่วมกับ AI Agent

โปรเจกต์นี้ใช้ไฟล์ **`GEMINI.md`** และ **`AGENTS.md`** เป็นกฎกลางให้ AI Agent ปฏิบัติตาม:
- **อ่านเอกสารแบบ On-demand** เพื่อลด input tokens (`docs/spec.md` + 3 Check-point ล่าสุดใน `docs/step.md` + ไฟล์เฉพาะงานที่เกี่ยวข้อง)
- **ถามก่อนติดตั้ง package ใหม่** พร้อมแสดงเวอร์ชัน Stable ที่จะลงรอให้ approve เสมอ
- **Review → Log → Commit** ทุกครั้งที่จบแต่ละ session (ถาม `review ok ไหม` → บันทึก Check-point ลง `docs/step.md` → `git commit` โดยไม่ `git push` เว้นแต่ได้รับคำสั่ง)
