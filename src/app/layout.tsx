import { Suspense } from "react";
import type { Metadata } from "next";
import {
  Alata,
  Instrument_Sans,
  Noto_Sans_Thai,
  Spline_Sans_Mono,
} from "next/font/google";
import { Sidebar } from "@/components/Sidebar";
import "./globals.css";

const alata = Alata({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-alata",
});

const instrumentSans = Instrument_Sans({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-instrument-sans",
});

const notoSansThai = Noto_Sans_Thai({
  weight: ["400", "500", "600"],
  subsets: ["thai", "latin"],
  variable: "--font-noto-sans-thai",
});

const splineSansMono = Spline_Sans_Mono({
  weight: "500",
  subsets: ["latin"],
  variable: "--font-spline-sans-mono",
});

export const metadata: Metadata = {
  title: "Follow-up Board",
  description: "Web Application สำหรับจัดการรายชื่อผู้ติดต่อ สถานะ และวันติดตาม",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="th"
      className={`dark ${alata.variable} ${instrumentSans.variable} ${notoSansThai.variable} ${splineSansMono.variable} h-full antialiased`}
    >
      <head>
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body antialiased">
        <div className="min-h-screen flex bg-light-surface dark:bg-dark-surface">
          <Suspense fallback={null}>
            <Sidebar />
          </Suspense>
          <div className="flex-1 flex flex-col min-w-0">{children}</div>
        </div>
      </body>
    </html>
  );
}
