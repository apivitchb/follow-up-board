"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { TODAY_DATE_LABEL } from "@/data/mockDashboard";

const NAV_ITEMS = [
  {
    href: "/dashboard",
    label: "แดชบอร์ด",
    icon: "dashboard",
  },
  {
    href: "/contacts",
    label: "รายชื่อผู้ติดต่อ",
    icon: "contacts",
  },
] as const;

const AUTH_ROUTES = ["/sign-in", "/sign-up"];

export function Sidebar() {
  const pathname = usePathname();

  if (AUTH_ROUTES.includes(pathname)) {
    return null;
  }

  return (
    <aside className="hidden md:flex w-64 shrink-0 min-h-screen flex-col justify-between bg-light-surface-container-low dark:bg-dark-surface-container-low border-r border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg">
      <div className="flex flex-col gap-gutter-xl">
        {/* Brand */}
        <Link
          href="/dashboard"
          className="flex items-center gap-gutter-sm px-gutter-sm"
        >
          <div className="w-9 h-9 rounded-default bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center shrink-0">
            <span
              className="material-symbols-outlined text-title-lg"
              aria-hidden="true"
            >
              radar
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
              Follow-up Board
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              CONTACT CRM
            </span>
          </div>
        </Link>

        {/* Primary Navigation */}
        <nav aria-label="เมนูหลัก" className="flex flex-col gap-gutter-xs">
          {NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={
                  isActive
                    ? "flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-default bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container transition-colors duration-[120ms] ease-state-change"
                    : "flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-default text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-[120ms] ease-state-change"
                }
              >
                <span
                  className="material-symbols-outlined text-title-lg"
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                <span className="font-label text-label-lg">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Today's Follow-up Cycle Card */}
      <div className="p-gutter-md rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs">
        <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          รอบติดตามวันนี้
        </span>
        <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
          {TODAY_DATE_LABEL}
        </span>
      </div>
    </aside>
  );
}
