import { Suspense } from "react";
import type { Metadata } from "next";
import { DashboardClient } from "@/components/DashboardClient";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/session";
import {
  formatThaiShortDate,
  getTodayBangkokISO,
  toContactDTO,
  type DashboardSummary,
} from "@/lib/contact-types";

export const metadata: Metadata = {
  title: "แดชบอร์ด — Follow-up Board",
  description: "สรุปจำนวนผู้ติดต่อตามสถานะและรายการที่ต้องติดตามวันนี้",
};

async function DashboardContent() {
  const session = await requireSession();

  const rows = await prisma.contact.findMany({
    where: {
      userId: session.user.id,
    },
    orderBy: [{ followUpDate: "asc" }, { createdAt: "desc" }],
  });

  const contacts = rows.map(toContactDTO);
  const todayISO = getTodayBangkokISO();
  const todayDateLabel = formatThaiShortDate(todayISO);

  const summary: DashboardSummary = {
    total: contacts.length,
    newCount: contacts.filter((c) => c.status === "รายการใหม่").length,
    inTalksCount: contacts.filter((c) => c.status === "กำลังคุย").length,
    closedCount: contacts.filter((c) => c.status === "ปิดงาน").length,
  };

  const todayFollowUps = contacts.filter(
    (c) => c.followUpDate === todayISO && c.status !== "ปิดงาน"
  );

  return (
    <DashboardClient
      initialSummary={summary}
      initialFollowUps={todayFollowUps}
      todayISO={todayISO}
      todayDateLabel={todayDateLabel}
    />
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <>
          <header className="h-16 px-gutter-lg md:px-gutter-xl border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low flex items-center justify-between gap-gutter-md sticky top-0 z-10">
            <h1 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              แดชบอร์ดภาพรวม
            </h1>
          </header>
          <main className="flex-1 p-gutter-lg md:p-gutter-xl max-w-7xl w-full mx-auto">
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              กำลังโหลดข้อมูล...
            </p>
          </main>
        </>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}
