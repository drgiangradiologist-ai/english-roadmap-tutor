"use client";
import Link from "next/link";
import { STAGE_CONFIG, STAGE_ORDER } from "@/lib/curriculum/levels";
import { useDemoState } from "@demo/lib/useDemoState";
import { DataTools } from "./DataTools";

export default function Home() {
  const [state, refresh] = useDemoState();
  const hasData = !!state && (!!state.profile || state.progress.length > 0 || state.cards.length > 0 || !!state.grammar?.length || !!state.flashcards || !!state.pronunciation);
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-10 py-8">
      <section className="space-y-4">
        <p className="chip bg-brand-100 text-brand-700">A1 → C2 · có lộ trình · có kiểm soát</p>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">English Roadmap Tutor</h1>
        <p className="max-w-2xl text-lg text-slate-600">
          Học theo lộ trình CEFR chuẩn hoá, luyện nghe–nói–đọc–viết với trợ lý chỉ sửa tối đa 3 lỗi quan trọng nhất mỗi lượt, rồi ôn lại đúng lúc bằng SRS và sổ lỗi cá nhân.
        </p>
        <div className="flex flex-wrap gap-3">
          {hasData ? (
            <Link href="/today" className="btn-primary min-h-14 px-8 text-lg">Học tiếp ngay</Link>
          ) : (
            <>
              <Link href="/onboarding" className="btn-primary">Bắt đầu – làm bài xếp lớp</Link>
              <Link href="/today" className="btn-ghost">Học luôn, xếp lớp sau</Link>
            </>
          )}
        </div>
      </section>
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STAGE_ORDER.map((s) => {
          const c = STAGE_CONFIG[s];
          return (
            <div key={s} className={`card animate-rise ${({ A1_A2: "bg-mint", B1: "bg-sky", B2: "bg-peach", C1_C2: "bg-lilac" } as const)[s]}`}>
              <p className="text-sm font-bold text-brand-700">{c.levels.join("–")}</p>
              <h2 className="text-lg font-bold">{c.label_vi}</h2>
              <p className="mt-2 text-sm text-slate-700">{c.focus.slice(0, 3).join(", ")}…</p>
            </div>
          );
        })}
      </section>
      {state && <DataTools hasData={hasData} onChange={refresh} />}
      <p className="text-sm text-slate-600">Mẹo: phần nói dùng nhận diện giọng nói của trình duyệt, chạy tốt nhất trên Chrome hoặc Edge.</p>
    </div>
  );
}
