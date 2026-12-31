import { Suspense } from "react";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/supabase/server";
import { AppNav, AppNavBar } from "@/components/AppNav";
import { SignOutButton } from "@/components/SignOutButton";
import { StoresProvider } from "@/components/StoresProvider";
import { Skeleton } from "@/components/ui";

/** Auth check streams inside Suspense so the shell (header/nav) can be prerendered. */
async function AuthGate({ children }: { children: React.ReactNode }) {
  const { user } = await requireUser();
  if (!user) redirect("/login");
  return <>{children}</>;
}

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Suspense fallback={<AppNavBar homeHref="/today" right={<SignOutButton />} pathname="" />}>
        <AppNav homeHref="/today" right={<SignOutButton />} />
      </Suspense>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-6 pb-28 md:pb-10">
        <Suspense fallback={<Skeleton />}>
          <AuthGate><StoresProvider>{children}</StoresProvider></AuthGate>
        </Suspense>
      </main>
    </div>
  );
}
