# Project Check-points (`step.md`)

ไฟล์นี้ใช้บันทึกประวัติการทำงานในแต่ละรอบ (Check-point) ว่ามีการสร้างหรือแก้ไขอะไรบ้างในโปรเจกต์

---

## Check-point 1 — Initial Next.js Project Setup & Agent Rules
- **Date:** 2026-12-23 15:10
- **Summary:** สร้างโครงสร้างเริ่มต้นของ Next.js project (TypeScript, App Router, Tailwind CSS, ESLint) ใน root directory ตาม `docs/spec.md` พร้อมสร้างไฟล์กฎการทำงาน `GEMINI.md` และไฟล์บันทึกประวัติ `docs/step.md`

### Created
- **Next.js Initial Structure (Root):**
  - `package.json` & `package-lock.json` — ตั้งค่า dependencies เวอร์ชัน Stable ล่าสุด (`next@16.5.3`, `react@19.3.1`, `react-dom@19.3.1`, `tailwindcss@4.3.3`, `typescript@^5`, `eslint@^10`, `eslint-config-next@16.5.3`)
  - `tsconfig.json` & `next-env.d.ts` — การตั้งค่า TypeScript
  - `next.config.ts` — การตั้งค่า Next.js
  - `eslint.config.mjs` — การตั้งค่า ESLint
  - `src/` — โครงสร้างโฟลเดอร์เริ่มต้นของ App Router (`src/app/`)
  - `public/` — โฟลเดอร์ static assets เริ่มต้น
  - `.gitignore`, `README.md`, `AGENTS.md` — ไฟล์มาตรฐานจาก `create-next-app`
- **`GEMINI.md`** — ไฟล์กำหนดกฎการทำงานให้ Agent อ่านไฟล์ทั้งหมดใน `docs/` เสมอก่อนทำงาน และบันทึก Check-point description ลงใน `docs/step.md` เสมอหลังทำงานเสร็จ
- **`docs/step.md`** — ไฟล์บันทึกประวัติ Check-point ของโปรเจกต์

### Modified
- ไม่มี (ไม่ได้แก้ไข `docs/spec.md` และ `docs/design.md`)

### Notes
- ไม่มีการเพิ่ม Feature, Logic หรือ UI นอกเหนือจากโครงสร้างเริ่มต้นของ Next.js ตามกฎใน `docs/spec.md`
- ไม่ได้รัน `npm run build` ทดสอบ ตามกฎใน `docs/spec.md`

---

## Check-point 2 — Connect Stitch MCP Server
- **Date:** 2026-12-23 15:56
- **Summary:** ตั้งค่าการเชื่อมต่อ Google Stitch MCP server (`https://stitch.googleapis.com/mcp`) ด้วย API Key ใน global MCP configuration ของ Antigravity

### Created
- ไม่มี

### Modified
- `C:\Users\MSI_GS65\.gemini\config\mcp_config.json` — เพิ่มการตั้งค่า MCP server `stitch` แบบ Streamable HTTP พร้อม header `X-Goog-Api-Key` (ไม่บันทึกค่า API Key ลงในไฟล์นี้เพื่อความปลอดภัย)
- `docs/step.md` — เพิ่มบันทึก Check-point 2

---

## Check-point 3 — Move Stitch MCP to Project-Scoped Local Plugin
- **Date:** 2026-12-23 15:59
- **Summary:** ย้ายการเชื่อมต่อ Stitch MCP จากระดับ Global มาเป็น Local Workspace Plugin เฉพาะโปรเจกต์นี้ พร้อมเพิ่มไฟล์ config ที่มี API Key ลงใน `.gitignore` และลบการตั้งค่าออกจาก Global config

### Created
- `.agents/plugins/stitch-local/plugin.json` — Manifest สำหรับ local workspace plugin เฉพาะโปรเจกต์นี้
- `.agents/plugins/stitch-local/mcp_config.json` — การตั้งค่า `stitch` MCP server สำหรับโปรเจกต์นี้ (ถูก ignore ใน `.gitignore`)

### Modified
- `.gitignore` — เพิ่ม `.agents/plugins/stitch-local/mcp_config.json` เพื่อป้องกันการ commit API Key
- `C:\Users\MSI_GS65\.gemini\config\mcp_config.json` — ลบการตั้งค่า `stitch` MCP ออกจาก global config
- `docs/step.md` — เพิ่มบันทึก Check-point 3

---

## Check-point 4 — Add Git Commit Rule to GEMINI.md
- **Date:** 2026-12-23 16:06
- **Summary:** เพิ่มกฎข้อ 3 ใน `GEMINI.md` ให้ทำการ `git commit` ทุกครั้งหลังจบแต่ละ session / รอบการทำงาน

### Created
- ไม่มี

### Modified
- `GEMINI.md` — เพิ่มหัวข้อ `3. Git Commit ทุกครั้งที่จบแต่ละ Session (Always Git Commit)`
- `docs/step.md` — เพิ่มบันทึก Check-point 4

---

## Check-point 5 — Create /dashboard Page & Sidebar Navigation from Stitch Design
- **Date:** 2026-12-23 16:28
- **Summary:** ดึง Design จาก Google Stitch (`Follow-up Board SaaS CRM / Dashboard — Follow-up Board`) ผ่าน Stitch MCP และสร้างหน้า `/dashboard` พร้อม Sidebar Navigation โดยใช้ Mock Data (ยังไม่เชื่อม Database หรือ Authentication)

### Created
- `src/data/mockDashboard.ts` — TypeScript types และ Mock Data สำหรับการ์ดสรุปสถานะและรายการที่ต้องติดตามวันนี้
- `src/components/Sidebar.tsx` — Persistent Left Sidebar Navigation พร้อมลิงก์ไปหน้า `/dashboard` และ `/contacts` และสถานะ active ตามเส้นทางปัจจุบัน
- `src/components/DashboardClient.tsx` — UI หลักของหน้า Dashboard (Top Header, ปุ่มเพิ่มผู้ติดต่อ, การ์ดสรุปจำนวนตามสถานะ 4 ใบ, ตารางรายการที่ต้องติดตามวันนี้ พร้อมฟังก์ชันทำเครื่องหมายว่าสำเร็จแบบ local state)
- `src/app/dashboard/page.tsx` — หน้า `/dashboard` สำหรับ Next.js App Router

### Modified
- `src/app/globals.css` — เพิ่ม Design Tokens (สี Light/Dark, Semantic Status, Spacing, Border Radius, Typography, Motion) ตาม `docs/design.md` และ Stitch config
- `src/app/layout.tsx` — ตั้งค่าฟอนต์ (`Alata`, `Instrument Sans`, `Noto Sans Thai`, `Spline Sans Mono`), Material Symbols Outlined, Dark Mode และเชื่อมต่อ `Sidebar` ในโครงสร้าง layout หลัก
- `docs/step.md` — เพิ่มบันทึก Check-point 5

---

## Check-point 6 — Update Review, Check-point Logging & Git Commit Rules
- **Date:** 2026-12-23 16:34
- **Summary:** ปรับกฎข้อ 2 และข้อ 3 ใน `GEMINI.md` ให้ขอความเห็นชอบจากผู้ใช้ (`review ok ไหม`) ก่อนบันทึก Check-point ลง `docs/step.md` และก่อนทำ `git commit` ทุกครั้งหลังจบแต่ละ session

### Created
- ไม่มี

### Modified
- `GEMINI.md` — ปรับกฎข้อ 2 และข้อ 3 ให้ถาม `review ok ไหม` ก่อนเสมอ เมื่อผู้ใช้ตอบ `review ok` จึงบันทึก Check-point ลง `docs/step.md` แล้ว `git commit` (และหากมีการแก้ไขเพิ่มใน session เดิมที่เคยเขียน Check-point ไว้แล้ว ให้แก้ที่ Check-point เดิม)
- `docs/step.md` — เพิ่มบันทึก Check-point 6

---

## Check-point 7 — Create /contacts Page with CRUD & Mock Data from Stitch Design
- **Date:** 2026-12-23 17:03
- **Summary:** สร้างหน้า `/contacts` ตามข้อกำหนดใน `docs/features/contacts.md` และดีไซน์หน้า Contacts List จาก Stitch MCP รองรับการดูรายการ ค้นหา กรองตามสถานะ/ช่องทาง เพิ่ม แก้ไข และลบผู้ติดต่อ โดยใช้ Mock Data

### Created
- `src/data/mockContacts.ts` — TypeScript types, สถานะ (`รายการใหม่`, `กำลังคุย`, `ปิดงาน`), ช่องทางการติดต่อ, ฟังก์ชันแปลงวันที่ไทยแบบสั้น และ Mock Data ผู้ติดต่อ 8 รายการครบทั้ง 9 ฟิลด์
- `src/components/ContactFormModal.tsx` — Modal ฟอร์มสำหรับเพิ่มและแก้ไขข้อมูลผู้ติดต่อครบทั้ง 9 ฟิลด์
- `src/components/ContactsClient.tsx` — UI หลักของหน้า `/contacts` พร้อมแถบค้นหา, ตัวกรองสถานะ/ช่องทาง, ตารางแสดงข้อมูลผู้ติดต่อ, Empty state และ Confirmation modal สำหรับการลบ
- `src/app/contacts/page.tsx` — หน้า `/contacts` สำหรับ Next.js App Router

### Modified
- `docs/step.md` — เพิ่มบันทึก Check-point 7

---

## Check-point 8 — Install Prisma, PG Adapter, Client & pg Packages
- **Date:** 2026-12-23 17:21
- **Summary:** ติดตั้ง package สำหรับ Prisma, PG Adapter, Prisma Client และ PostgreSQL driver (`pg`) เวอร์ชัน Stable ที่เข้ากันได้ตาม `docs/spec.md`

### Created
- ไม่มี

### Modified
- `docs/spec.md` — อัปเดต Tech Stack เพิ่ม Prisma (PG Adapter + Client) และ Supabase PostgreSQL
- `package.json` & `package-lock.json` — เพิ่ม dependencies (`@prisma/client@^7.10.1`, `@prisma/adapter-pg@^7.10.1`, `pg@^8.23.1`) และ devDependencies (`prisma@^7.10.1`, `@types/pg@^8.23.1`)
- `docs/step.md` — เพิ่มบันทึก Check-point 8

---

## Check-point 9 — Add Prisma Rules & Package Approval Rule to GEMINI.md
- **Date:** 2026-12-23 17:53
- **Summary:** เพิ่มกฎการทำงานกับ Prisma (`docs/skills/prisma.md`) และซิงค์กฎการแสดงเวอร์ชัน Package ก่อนติดตั้งลงใน `GEMINI.md`

### Created
- `docs/skills/prisma.md` — กฎการทำงานกับ Prisma Schema (`npx prisma db push`, ห้าม `migrate dev`, และ `npx prisma generate` เสมอ)

### Modified
- `docs/spec.md` — เพิ่มกฎให้แสดงเวอร์ชัน Package ที่จะลงก่อนและรอ approve เสมอ
- `GEMINI.md` — เพิ่มการอ้างอิง `docs/skills/prisma.md`, กฎ Prisma Schema และซิงค์กฎการแสดงเวอร์ชัน Package
- `docs/step.md` — เพิ่มบันทึก Check-point 9

---

## Check-point 10 — Test Prisma & Supabase Connection with User Model
- **Date:** 2026-12-23 17:56
- **Summary:** ทดสอบการทำงานของ Prisma และการเชื่อมต่อ Supabase PostgreSQL โดยสร้าง `model User` แล้วรัน `npx prisma db push` และ `npx prisma generate` ตามกฎใน `docs/skills/prisma.md`

### Created
- ไม่มี (`src/generated/prisma` ถูก ignore ไว้ใน `.gitignore`)

### Modified
- `prisma/schema.prisma` — เพิ่ม `model User` (`id`, `email`, `name`, `createdAt`, `updatedAt`)
- `docs/step.md` — เพิ่มบันทึก Check-point 10

---

## Check-point 11 — Optimize GEMINI.md & AGENTS.md for Lower Context Tokens
- **Date:** 2026-12-23 18:04
- **Summary:** ปรับโครงสร้าง `GEMINI.md` และ `AGENTS.md` เป็นแบบกระชับและอ่านไฟล์แบบ On-demand เพื่อลด input tokens โดยคงกฎทั้งหมดเหมือนเดิม
- **Created:** ไม่มี
- **Modified:** `GEMINI.md`, `AGENTS.md`, `docs/step.md`

---

## Check-point 12 — Add Better Auth Authentication (/sign-in, /sign-up) with Supabase PostgreSQL
- **Date:** 2026-12-23 18:33
- **Summary:** ติดตั้ง `better-auth@1.7.31` เชื่อมต่อ Supabase PostgreSQL ผ่าน Prisma (`@prisma/adapter-pg`), ซิงค์ตาราง auth ด้วย `prisma db push` + `prisma generate`, และสร้างหน้า `/sign-in` และ `/sign-up` (พร้อมยืนยันรหัสผ่าน) ตาม `docs/features/auth.md` และ `docs/design.md`
- **Created:** `docs/features/auth.md`, `src/lib/prisma.ts`, `src/lib/auth.ts`, `src/lib/auth-client.ts`, `src/app/api/auth/[...all]/route.ts`, `src/components/SignInForm.tsx`, `src/components/SignUpForm.tsx`, `src/app/sign-in/page.tsx`, `src/app/sign-up/page.tsx`
- **Modified:** `GEMINI.md`, `package.json`, `package-lock.json`, `prisma/schema.prisma`, `src/components/Sidebar.tsx`, `docs/step.md`

---

## Check-point 13 — Add Logged-in User Bar & Sign-out Button in Sidebar
- **Date:** 2026-12-23 19:19
- **Summary:** เพิ่มแถบแสดงชื่อผู้ใช้เมื่อ Log-in และปุ่มออกจากระบบ (Log-out แล้วพากลับไปหน้า `/sign-in`) ใน `Sidebar`
- **Created:** ไม่มี
- **Modified:** `src/components/Sidebar.tsx`, `docs/step.md`

---

## Check-point 14 — Implement Route Access Protection & Per-User Supabase Contact CRUD
- **Date:** 2026-12-23 19:38
- **Summary:** จัดการสิทธิ์การเข้าถึงตาม `docs/spec.md` (บังคับ Log-in ก่อนเข้าหน้าภายในด้วย Next.js 16 `proxy.ts` + server session guards, ตั้งค่า `<Suspense>` รองรับ `cacheComponents`), สร้างตาราง `Contact` ผูก `userId` กับ `User` บน Supabase (`prisma db push` + `prisma generate`), และเชื่อมต่อ `/contacts` กับ `/dashboard` เข้ากับข้อมูลจริงของแต่ละผู้ใช้แทน Mock Data
- **Created:** `src/proxy.ts`, `src/lib/session.ts`, `src/lib/contact-types.ts`, `src/actions/contacts.ts`
- **Modified:** `docs/spec.md`, `prisma/schema.prisma`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/sign-in/page.tsx`, `src/app/sign-up/page.tsx`, `src/app/dashboard/page.tsx`, `src/app/contacts/page.tsx`, `src/components/Sidebar.tsx`, `src/components/DashboardClient.tsx`, `src/components/ContactsClient.tsx`, `src/components/ContactFormModal.tsx`, `docs/step.md` (และลบ `src/data/mockContacts.ts`, `src/data/mockDashboard.ts`)

---

## Check-point 15 — Seed 6 Sample Contacts for Test User on Supabase
- **Date:** 2026-12-23 19:43
- **Summary:** เพิ่มข้อมูลตัวอย่างผู้ติดต่อ 6 รายชื่อบน Supabase ผูกกับบัญชีผู้ใช้ `test` (`test@hotmail.com`) เพื่อแสดงผลสรุปสถานะและรายการที่ต้องติดตามวันนี้บน `/dashboard` และ `/contacts`
- **Created:** ไม่มี
- **Modified:** `docs/step.md`

---

## Check-point 16 — Open Add/Edit Contact Modal Directly on /dashboard
- **Date:** 2026-12-23 20:11
- **Summary:** ปรับปุ่ม `เพิ่มผู้ติดต่อ` และปุ่ม `edit` บนหน้า `/dashboard` ให้เปิด `ContactFormModal` และบันทึกลง Supabase PostgreSQL ผ่าน Server Actions โดยตรงโดยไม่ต้องย้ายไปหน้า `/contacts`
- **Created:** ไม่มี
- **Modified:** `src/app/dashboard/page.tsx`, `src/components/DashboardClient.tsx`, `docs/step.md`

---

## Check-point 17 — Install & Configure Vitest with Vitest UI
- **Date:** 2026-12-23 20:29
- **Summary:** ติดตั้ง `vitest@^5.1.2`, `@vitest/ui@^5.1.2`, และ `@types/node@^24.19.5` ตาม `docs/spec.md` พร้อมสร้าง `vitest.config.mts` และเพิ่ม scripts `test` / `test:ui` ใน `package.json`
- **Created:** `vitest.config.mts`
- **Modified:** `docs/spec.md`, `package.json`, `package-lock.json`, `docs/step.md`

---

## Check-point 18 — Resolve All ESLint Errors & Warnings
- **Date:** 2026-12-23 20:32
- **Summary:** แก้ไข ESLint `react-hooks/set-state-in-effect` ใน `Sidebar.tsx`, `ContactsClient.tsx`, `DashboardClient.tsx` และปรับ `<link>` ฟอนต์ไอคอนใน `layout.tsx` จน `npm run lint` ผ่าน 0 errors, 0 warnings
- **Created:** ไม่มี
- **Modified:** `src/app/layout.tsx`, `src/components/Sidebar.tsx`, `src/components/ContactsClient.tsx`, `src/components/DashboardClient.tsx`, `docs/step.md`

---

## Check-point 19 — Add Contacts Unit Tests & Extract listContactsForUser
- **Date:** 2026-12-23 21:08
- **Summary:** แยกฟังก์ชันดึงรายการผู้ติดต่อ `listContactsForUser` ออกมาเป็น DAL กลางเพื่อทดสอบการดูรายการ Contact ด้วย Vitest พร้อมเพิ่ม Unit Tests ครบทั้ง helpers, การดึงรายการ และ server actions (25 tests ใหม่, รวมผ่าน 26/26), และเพิ่ม `--open` ให้ script `test:ui`
- **Created:** `src/lib/contacts.ts`, `src/lib/contacts.test.ts`, `src/lib/contact-types.test.ts`, `src/actions/contacts.test.ts`
- **Modified:** `src/app/contacts/page.tsx`, `src/app/dashboard/page.tsx`, `package.json`, `docs/step.md`

---

## Check-point 20 — Rewrite README.md with Full Project Documentation
- **Date:** 2026-12-23 22:04
- **Summary:** อัปเดต `README.md` เป็นภาษาไทยอธิบายโครงสร้างโปรเจกต์, Tech Stack, Routes & Access Control, โครงสร้างฐานข้อมูล, Environment Variables, Scripts/Vitest UI, การ Deploy บน Vercel และแนวทางการทำงานร่วมกับ AI Agent
- **Created:** ไม่มี
- **Modified:** `README.md`, `docs/step.md`
