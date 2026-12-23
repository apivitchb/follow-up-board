import { Suspense } from "react";
import type { Metadata } from "next";
import { ContactsClient } from "@/components/ContactsClient";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/session";
import { getTodayBangkokISO, toContactDTO } from "@/lib/contact-types";

export const metadata: Metadata = {
  title: "รายชื่อผู้ติดต่อ — Follow-up Board",
  description: "จัดการรายชื่อผู้ติดต่อ สถานะ และวันติดตามสำหรับ Follow-up Board",
};

interface ContactsPageProps {
  searchParams: Promise<{
    new?: string;
    edit?: string;
  }>;
}

async function ContactsContent({ searchParams }: ContactsPageProps) {
  const session = await requireSession();
  const params = await searchParams;

  const rows = await prisma.contact.findMany({
    where: {
      userId: session.user.id,
    },
    orderBy: [{ followUpDate: "asc" }, { createdAt: "desc" }],
  });

  const contacts = rows.map(toContactDTO);
  const todayISO = getTodayBangkokISO();
  const initialOpenAdd = params.new === "1";
  const parsedEditId = params.edit ? Number(params.edit) : NaN;
  const initialEditId = Number.isNaN(parsedEditId) ? null : parsedEditId;

  return (
    <ContactsClient
      initialContacts={contacts}
      todayISO={todayISO}
      initialOpenAdd={initialOpenAdd}
      initialEditId={initialEditId}
    />
  );
}

export default function ContactsPage({ searchParams }: ContactsPageProps) {
  return (
    <Suspense
      fallback={
        <>
          <header className="h-16 px-gutter-lg md:px-gutter-xl border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low flex items-center justify-between gap-gutter-md sticky top-0 z-10">
            <h1 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              รายชื่อผู้ติดต่อ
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
      <ContactsContent searchParams={searchParams} />
    </Suspense>
  );
}
