"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export function SignUpForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    if (password !== confirmPassword) {
      setErrorMessage("รหัสผ่านและยืนยันรหัสผ่านไม่ตรงกัน");
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await authClient.signUp.email({
        name: name.trim(),
        email: email.trim(),
        password,
      });

      if (error) {
        setErrorMessage(error.message || "ไม่สามารถสมัครสมาชิกได้ กรุณาตรวจสอบข้อมูล");
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setErrorMessage("ไม่สามารถเชื่อมต่อระบบได้ กรุณาลองใหม่อีกครั้ง");
    } finally {
      setIsSubmitting(false);
    }
  }

  const inputClassName =
    "w-full px-gutter-md py-gutter-sm rounded-default bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant border border-light-outline-variant dark:border-dark-outline-variant focus:outline-none focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary font-body text-body-md transition-colors duration-[120ms] ease-state-change";

  return (
    <main className="flex-1 min-h-screen flex items-center justify-center p-gutter-lg bg-light-surface dark:bg-dark-surface">
      <div className="w-full max-w-md flex flex-col gap-gutter-lg">
        {/* Brand Header */}
        <div className="flex flex-col items-center gap-gutter-sm text-center">
          <div className="w-11 h-11 rounded-default bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center">
            <span
              className="material-symbols-outlined text-headline-md"
              aria-hidden="true"
            >
              radar
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              สมัครสมาชิก
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              สร้างบัญชี Follow-up Board เพื่อเริ่มติดตามรายชื่อผู้ติดต่อ
            </p>
          </div>
        </div>

        {/* Form Card */}
        <form
          onSubmit={handleSubmit}
          className="p-gutter-lg md:p-gutter-xl rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md"
        >
          {errorMessage && (
            <div
              role="alert"
              className="p-gutter-md rounded-default bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container flex items-center gap-gutter-sm font-body text-body-md"
            >
              <span
                className="material-symbols-outlined text-title-lg shrink-0"
                aria-hidden="true"
              >
                error
              </span>
              <span>{errorMessage}</span>
            </div>
          )}

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              ชื่อผู้ใช้
            </span>
            <input
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="เช่น ธนวัฒน์ ศิริวัฒน์"
              className={inputClassName}
            />
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              อีเมล
            </span>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className={inputClassName}
            />
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              รหัสผ่าน
            </span>
            <input
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="อย่างน้อย 8 ตัวอักษร"
              className={inputClassName}
            />
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              ยืนยันรหัสผ่าน
            </span>
            <input
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="กรอกรหัสผ่านอีกครั้ง"
              className={inputClassName}
            />
          </label>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-gutter-xs w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-default bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-90 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary transition-opacity duration-[120ms] ease-state-change cursor-pointer"
          >
            <span className="font-label text-label-lg">
              {isSubmitting ? "กำลังสมัครสมาชิก..." : "สมัครสมาชิก"}
            </span>
          </button>

          <p className="pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant text-center font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            มีบัญชีอยู่แล้ว?{" "}
            <Link
              href="/sign-in"
              className="font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline"
            >
              เข้าสู่ระบบ
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
}
