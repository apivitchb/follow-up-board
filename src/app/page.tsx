import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getOptionalSession } from "@/lib/session";

async function HomeRedirect() {
  const session = await getOptionalSession();
  if (session?.user) {
    redirect("/dashboard");
  }
  redirect("/sign-in");
  return null;
}

export default function HomePage() {
  return (
    <Suspense fallback={null}>
      <HomeRedirect />
    </Suspense>
  );
}
