import type { Metadata } from "next";
import { SignInForm } from "@/components/SignInForm";

export const metadata: Metadata = {
  title: "เข้าสู่ระบบ — Follow-up Board",
  description: "เข้าสู่ระบบ Follow-up Board ด้วยอีเมลและรหัสผ่าน",
};

export default function SignInPage() {
  return <SignInForm />;
}
