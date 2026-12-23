import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SignUpForm } from "@/components/SignUpForm";
import { getOptionalSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "สมัครสมาชิก — Follow-up Board",
  description: "สมัครสมาชิก Follow-up Board ด้วยอีเมลและรหัสผ่าน",
};

async function SignUpContent() {
  const session = await getOptionalSession();
  if (session?.user) {
    redirect("/dashboard");
  }

  return <SignUpForm />;
}

export default function SignUpPage() {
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
      <SignUpContent />
    </Suspense>
  );
}
