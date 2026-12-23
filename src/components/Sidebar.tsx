"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { formatThaiShortDate, getTodayBangkokISO } from "@/lib/contact-types";
import { authClient } from "@/lib/auth-client";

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

const subscribeNoop = () => () => {};
const getClientTodayLabel = () => formatThaiShortDate(getTodayBangkokISO());
const getServerTodayLabel = () => "\u00A0";

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const todayLabel = useSyncExternalStore(
    subscribeNoop,
    getClientTodayLabel,
    getServerTodayLabel
  );

  if (AUTH_ROUTES.includes(pathname)) {
    return null;
  }

  async function handleSignOut() {
    setIsSigningOut(true);
    try {
      await authClient.signOut();
      router.push("/sign-in");
      router.refresh();
    } finally {
      setIsSigningOut(false);
    }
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

      {/* Bottom Section: Today's Follow-up Cycle & Logged-in User Bar */}
      <div className="flex flex-col gap-gutter-sm">
        <div className="p-gutter-md rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            รอบติดตามวันนี้
          </span>
          <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
            {todayLabel}
          </span>
        </div>

        {session?.user && (
          <div className="p-gutter-md rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm min-w-0">
              <div className="w-8 h-8 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container flex items-center justify-center shrink-0">
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  person
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface truncate">
                  {session.user.name}
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                  {session.user.email}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSignOut}
              disabled={isSigningOut}
              className="w-full inline-flex items-center justify-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-default bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-error-container dark:hover:bg-dark-error-container hover:text-light-on-error-container dark:hover:text-dark-on-error-container hover:border-transparent disabled:opacity-50 transition-colors duration-[120ms] ease-state-change cursor-pointer"
            >
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                logout
              </span>
              <span className="font-label text-label-md">
                {isSigningOut ? "กำลังออกจากระบบ..." : "ออกจากระบบ"}
              </span>
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
