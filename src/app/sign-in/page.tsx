import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SignInForm } from "@/components/SignInForm";
import { getOptionalSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "เข้าสู่ระบบ — Follow-up Board",
  description: "เข้าสู่ระบบ Follow-up Board ด้วยอีเมลและรหัสผ่าน",
};

async function SignInContent() {
  const session = await getOptionalSession();
  if (session?.user) {
    redirect("/dashboard");
  }

  return <SignInForm />;
}

export default function SignInPage() {
  return (
    <Suspense
      fallback={
        <main className="flex-1 min-h-screen flex items-center justify-center p-gutter-lg bg-light-surface dark:bg-dark-surface">
          <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            กำลังโหลด...
          </span>
        </main>
      }
    >
      <SignInContent />
    </Suspense>
  );
}
