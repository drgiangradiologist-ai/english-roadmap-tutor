import { Suspense } from "react";
import { LoginForm } from "./login-form";

async function LoginBody({ searchParams }: { searchParams: PageProps<"/login">["searchParams"] }) {
  const params = await searchParams;
  const next = typeof params.next === "string" && params.next.startsWith("/") && !params.next.startsWith("//") ? params.next : "/onboarding";
  const error = typeof params.error === "string" ? params.error : null;
  return (
    <>
      {error && <p className="rounded-lg bg-red-50 p-2 text-sm text-red-700">Liên kết không hợp lệ hoặc đã hết hạn. Hãy thử lại.</p>}
      <LoginForm next={next} />
    </>
  );
}

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-5 py-14">
      <div className="card space-y-4">
        <h1 className="text-2xl font-bold">Đăng nhập</h1>
        <p className="text-sm text-slate-600">Nhập email, chúng tôi sẽ gửi liên kết đăng nhập. Không cần mật khẩu.</p>
        <Suspense fallback={null}>
          <LoginBody searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}
