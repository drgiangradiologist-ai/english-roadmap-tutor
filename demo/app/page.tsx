"use client";
import Link from "next/link";
import { STAGE_CONFIG, STAGE_ORDER } from "@/lib/curriculum/levels";
import { reset } from "@demo/lib/store";
import { useDemoState } from "@demo/lib/useDemoState";

export default function Home() {
  const [state, refresh] = useDemoState();
  const started = !!state?.profile;
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-10 py-8">
      <section className="space-y-4">
        <p className="chip bg-brand-100 text-brand-700">A1 → C2 · có lộ trình · có kiểm soát</p>
        <h1 className="text-4xl font-bold tracking-tight">English Roadmap Tutor</h1>
        <p className="max-w-2xl text-lg text-slate-600">
          Học theo lộ trình CEFR chuẩn hoá, luyện nghe–nói–đọc–viết với trợ lý chỉ sửa tối đa 3 lỗi quan trọng nhất mỗi lượt, rồi ôn lại đúng lúc bằng SRS và sổ lỗi cá nhân.
        </p>
        <div className="flex flex-wrap gap-3">
          {started ? (
            <>
              <Link href="/roadmap" className="btn-primary">Tiếp tục học ({state?.profile?.level})</Link>
              <button className="btn-ghost" onClick={() => { reset(); refresh(); }}>Xoá dữ liệu demo</button>
            </>
          ) : (
            <Link href="/onboarding" className="btn-primary">Bắt đầu – làm bài xếp lớp</Link>
          )}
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
      <p className="text-xs text-slate-500">Mẹo: phần nói dùng nhận diện giọng nói của trình duyệt, chạy tốt nhất trên Chrome hoặc Edge.</p>
    </div>
  );
}
