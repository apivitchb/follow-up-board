"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { markContactDoneAction } from "@/actions/contacts";
import type {
  Contact,
  ContactStatus,
  DashboardSummary,
} from "@/lib/contact-types";

interface DashboardClientProps {
  initialSummary: DashboardSummary;
  initialFollowUps: Contact[];
  todayDateLabel: string;
}

const STATUS_BADGE_STYLES: Record<ContactStatus, string> = {
  รายการใหม่:
    "bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container",
  กำลังคุย: "bg-warning-container text-on-warning-container",
  ปิดงาน: "bg-success-container text-on-success-container",
};

export function DashboardClient({
  initialSummary,
  initialFollowUps,
  todayDateLabel,
}: DashboardClientProps) {
  const [followUps, setFollowUps] = useState<Contact[]>(initialFollowUps);
  const [summary, setSummary] = useState<DashboardSummary>(initialSummary);
  const [pendingId, setPendingId] = useState<number | null>(null);

  useEffect(() => {
    setFollowUps(initialFollowUps);
  }, [initialFollowUps]);

  useEffect(() => {
    setSummary(initialSummary);
  }, [initialSummary]);

  async function handleMarkDone(contact: Contact) {
    if (pendingId !== null) return;
    setPendingId(contact.id);

    try {
      const result = await markContactDoneAction(contact.id);
      if (!result.ok) return;

      setFollowUps((prev) => prev.filter((item) => item.id !== contact.id));
      setSummary((prev) => ({
        ...prev,
        newCount:
          contact.status === "รายการใหม่"
            ? Math.max(0, prev.newCount - 1)
            : prev.newCount,
        inTalksCount:
          contact.status === "กำลังคุย"
            ? Math.max(0, prev.inTalksCount - 1)
            : prev.inTalksCount,
        closedCount: prev.closedCount + 1,
      }));
    } finally {
      setPendingId(null);
    }
  }

  function formatChannelDisplay(contact: Contact): string {
    if (contact.channel === "Email" && contact.email) {
      return contact.email;
    }
    if (contact.channel === "โทรศัพท์" && contact.phone) {
      return contact.phone;
    }
    if (contact.email) {
      return `${contact.channel} (${contact.email})`;
    }
    if (contact.phone) {
      return `${contact.channel} (${contact.phone})`;
    }
    return contact.channel;
  }

  return (
    <>
      {/* Top Header */}
      <header className="h-16 px-gutter-lg md:px-gutter-xl border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low flex items-center justify-between gap-gutter-md sticky top-0 z-10">
        <div className="flex items-center gap-gutter-md">
          <h1 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            แดชบอร์ดภาพรวม
          </h1>
        </div>
        <div className="flex items-center gap-gutter-sm">
          <Link
            href="/contacts?new=1"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-default bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary transition-opacity duration-[120ms] ease-state-change"
          >
            <span
              className="material-symbols-outlined text-title-lg"
              aria-hidden="true"
            >
              person_add
            </span>
            <span className="font-label text-label-lg">เพิ่มผู้ติดต่อ</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-gutter-lg md:p-gutter-xl max-w-7xl w-full mx-auto flex flex-col gap-section">
        {/* Section 1: Status Summary Cards */}
        <section
          aria-labelledby="summary-heading"
          className="flex flex-col gap-gutter-md"
        >
          <div className="flex items-baseline justify-between gap-gutter-md">
            <h2
              id="summary-heading"
              className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface"
            >
              สรุปจำนวนตามสถานะ
            </h2>
            <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              อัปเดตล่าสุด {todayDateLabel}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
            {/* Total Contacts */}
            <article className="h-full flex flex-col justify-between gap-gutter-sm p-gutter-lg rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
              <header className="flex items-center justify-between gap-gutter-sm">
                <h3 className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  รายชื่อทั้งหมด
                </h3>
                <span
                  className="material-symbols-outlined text-title-lg text-light-primary dark:text-dark-primary"
                  aria-hidden="true"
                >
                  group
                </span>
              </header>
              <div className="flex items-baseline gap-gutter-sm">
                <p className="font-headline text-display-lg tabular-nums text-light-on-surface dark:text-dark-on-surface">
                  {summary.total}
                </p>
                <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  รายชื่อ
                </span>
              </div>
            </article>

            {/* New Contacts */}
            <article className="h-full flex flex-col justify-between gap-gutter-sm p-gutter-lg rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
              <header className="flex items-center justify-between gap-gutter-sm">
                <h3 className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  รายการใหม่
                </h3>
                <span
                  className="material-symbols-outlined text-title-lg text-light-primary dark:text-dark-primary"
                  aria-hidden="true"
                >
                  notifications_active
                </span>
              </header>
              <div className="flex items-baseline gap-gutter-sm">
                <p className="font-headline text-display-lg tabular-nums text-light-primary dark:text-dark-primary">
                  {summary.newCount}
                </p>
                <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  รายชื่อ
                </span>
              </div>
            </article>

            {/* In Talks */}
            <article className="h-full flex flex-col justify-between gap-gutter-sm p-gutter-lg rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
              <header className="flex items-center justify-between gap-gutter-sm">
                <h3 className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  กำลังคุย
                </h3>
                <span
                  className="material-symbols-outlined text-title-lg text-warning"
                  aria-hidden="true"
                >
                  hourglass_top
                </span>
              </header>
              <div className="flex items-baseline gap-gutter-sm">
                <p className="font-headline text-display-lg tabular-nums text-light-on-surface dark:text-dark-on-surface">
                  {summary.inTalksCount}
                </p>
                <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  รายชื่อ
                </span>
              </div>
            </article>

            {/* Closed */}
            <article className="h-full flex flex-col justify-between gap-gutter-sm p-gutter-lg rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
              <header className="flex items-center justify-between gap-gutter-sm">
                <h3 className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  ปิดงาน
                </h3>
                <span
                  className="material-symbols-outlined text-title-lg text-success"
                  aria-hidden="true"
                >
                  check_circle
                </span>
              </header>
              <div className="flex items-baseline gap-gutter-sm">
                <p className="font-headline text-display-lg tabular-nums text-light-on-surface dark:text-dark-on-surface">
                  {summary.closedCount}
                </p>
                <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  รายชื่อ
                </span>
              </div>
            </article>
          </div>
        </section>

        {/* Section 2: Today's Follow-up List */}
        <section
          aria-labelledby="today-heading"
          className="flex flex-col gap-gutter-md"
        >
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <h2
                id="today-heading"
                className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface"
              >
                รายการที่ต้องติดตามวันนี้
              </h2>
              <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-label text-label-sm tabular-nums">
                {followUps.length} รายการ
              </span>
            </div>
            <Link
              href="/contacts"
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline"
            >
              <span>ดูรายชื่อทั้งหมด</span>
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </Link>
          </div>

          {/* Today's Follow-up Table */}
          <div className="w-full rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-light-surface-container dark:bg-dark-surface-container border-b border-light-outline-variant dark:border-dark-outline-variant">
                <tr>
                  <th
                    scope="col"
                    className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant"
                  >
                    ชื่อผู้ติดต่อ
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant"
                  >
                    ช่องทางติดต่อ
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant"
                  >
                    สถานะ
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant"
                  >
                    หมายเหตุ
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-lg py-gutter-md text-right font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant"
                  >
                    จัดการ
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
                {followUps.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-gutter-lg py-gutter-xl text-center font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant"
                    >
                      ไม่มีรายการที่ต้องติดตามเพิ่มเติมสำหรับวันนี้
                    </td>
                  </tr>
                ) : (
                  followUps.map((contact) => (
                    <tr
                      key={contact.id}
                      className="hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors duration-[120ms] ease-state-change"
                    >
                      <td className="px-gutter-lg py-gutter-md">
                        <div className="flex flex-col gap-gutter-xs">
                          <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                            {contact.name}
                          </span>
                          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            {contact.company || "-"}
                          </span>
                        </div>
                      </td>
                      <td className="px-gutter-lg py-gutter-md font-label text-label-sm tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {formatChannelDisplay(contact)}
                      </td>
                      <td className="px-gutter-lg py-gutter-md">
                        <span
                          className={`inline-flex items-center px-gutter-sm py-gutter-xs rounded-full font-label text-label-md whitespace-nowrap ${STATUS_BADGE_STYLES[contact.status]}`}
                        >
                          {contact.status}
                        </span>
                      </td>
                      <td className="px-gutter-lg py-gutter-md font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
                        {contact.note || "-"}
                      </td>
                      <td className="px-gutter-lg py-gutter-md text-right">
                        <div className="inline-flex items-center justify-end gap-gutter-xs">
                          <button
                            type="button"
                            disabled={pendingId === contact.id}
                            onClick={() => handleMarkDone(contact)}
                            title="ทำเครื่องหมายว่าปิดงาน"
                            aria-label="ทำเครื่องหมายว่าปิดงาน"
                            className="inline-flex items-center justify-center p-gutter-sm rounded-default text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high hover:text-success disabled:opacity-50 transition-colors duration-[120ms] ease-state-change cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-title-lg">
                              check_circle
                            </span>
                          </button>
                          <Link
                            href={`/contacts?edit=${contact.id}`}
                            aria-label="แก้ไขข้อมูล"
                            className="inline-flex items-center justify-center p-gutter-sm rounded-default text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-[120ms] ease-state-change"
                          >
                            <span className="material-symbols-outlined text-title-lg">
                              edit
                            </span>
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </>
  );
}
