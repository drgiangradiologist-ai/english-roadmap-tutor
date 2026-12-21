import Link from "next/link";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { STAGE_CONFIG, STAGE_ORDER } from "@/lib/curriculum/levels";
import { requireUser } from "@/lib/supabase/server";

/** Signed-in learners skip the landing page. Runs per request inside Suspense. */
async function SignedInRedirect() {
  const { supabase, user } = await requireUser();
  if (user) {
    const { data: profile } = await supabase.from("learner_profiles").select("placement_completed_at").eq("user_id", user.id).maybeSingle();
    redirect(profile?.placement_completed_at ? "/roadmap" : "/onboarding");
  }
  return null;
}

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-10 px-5 py-14">
      <Suspense fallback={null}>
        <SignedInRedirect />
      </Suspense>
      <section className="space-y-4">
        <p className="chip bg-brand-100 text-brand-700">A1 → C2 · có lộ trình · có kiểm soát</p>
        <h1 className="text-4xl font-bold tracking-tight">English Roadmap Tutor</h1>
        <p className="max-w-2xl text-lg text-slate-600">
          Học theo lộ trình CEFR chuẩn hoá, luyện nghe–nói–đọc–viết với trợ lý AI chỉ sửa 2–3 lỗi quan trọng nhất mỗi lượt, rồi ôn lại đúng lúc bằng SRS và sổ lỗi cá nhân.
        </p>
        <div className="flex gap-3">
          <Link href="/login" className="btn-primary">Bắt đầu – làm bài xếp lớp</Link>
        </div>
      </section>
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STAGE_ORDER.map((s) => {
          const c = STAGE_CONFIG[s];
          return (
            <div key={s} className="card">
              <p className="text-xs font-semibold text-brand-600">{c.levels.join("–")}</p>
              <h2 className="font-semibold">{c.label_vi}</h2>
              <p className="mt-2 text-sm text-slate-600">{c.focus.slice(0, 3).join(", ")}…</p>
            </div>
          );
        })}
      </section>
    </main>
  );
}
