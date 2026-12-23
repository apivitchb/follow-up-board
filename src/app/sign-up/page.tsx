import type { Metadata } from "next";
import { SignUpForm } from "@/components/SignUpForm";

export const metadata: Metadata = {
  title: "สมัครสมาชิก — Follow-up Board",
  description: "สมัครสมาชิก Follow-up Board ด้วยอีเมลและรหัสผ่าน",
};

export default function SignUpPage() {
  return <SignUpForm />;
}
