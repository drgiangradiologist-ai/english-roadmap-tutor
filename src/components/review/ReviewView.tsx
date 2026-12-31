"use client";
import Link from "next/link";
import { useState } from "react";
import type { StudyItem } from "@/lib/srs/queue";
import { SESSION_SIZE } from "@/lib/srs/queue";
import { Chip } from "../Chip";
import { StudyRun } from "../study/StudyRun";
import { useStudy } from "../study/useStudy";
import { LoadError, Skeleton } from "../ui";
import { useSessionState } from "../useSessionState";
import { ErrorVault } from "./ErrorVault";

const SOURCES = ["all", "b2", "lesson", "error", "pron"] as const;
type Source = (typeof SOURCES)[number];
const SOURCE_LABEL: Record<Source, string> = { all: "Tất cả", b2: "Từ vựng B2", lesson: "Từ trong bài", error: "Lỗi của bạn", pron: "Phát âm" };
const sourceOf = (x: StudyItem): Source => (x.kind !== "srs" ? x.kind : x.card.card_type === "error" ? "error" : "lesson");

/** One queue for every card of the app, and the list of mistakes. */
export function ReviewView() {
  const { overview, queue } = useStudy();
  const [run, setRun] = useState<StudyItem[] | null>(null);
  const [{ source }, set] = useSessionState<{ source: Source }>("review", { source: "all" });

  if (run) return <StudyRun title="Ôn tập" items={run} onExit={() => { setRun(null); void overview.reload(); }} />;
  if (!queue) return <Skeleton cards={2} />;
  const all = [...queue.due, ...queue.fresh];
  const items = source === "all" ? all : all.filter((x) => sourceOf(x) === source);
  return (
    <div className="space-y-6">
      <section className="card space-y-4">
        <div>
          <h1 className="text-3xl font-extrabold">Ôn tập</h1>
          <p className="text-slate-700">Thẻ từ mọi phần của ứng dụng nằm chung một hàng chờ, thẻ quên và thẻ quá hạn đứng trước.</p>
        </div>
        {overview.error && <LoadError message={`Chưa tải được thẻ của bài học và sổ lỗi. ${overview.error}`} onRetry={() => void overview.reload()} />}
        {all.length > 0 ? (
          <>
            <div role="group" aria-label="Lọc theo nguồn thẻ" className="flex flex-wrap gap-2">
              {SOURCES.map((s) => {
                const n = s === "all" ? all.length : all.filter((x) => sourceOf(x) === s).length;
                return n > 0 || s === source ? <Chip key={s} on={source === s} onClick={() => set({ source: s })}>{SOURCE_LABEL[s]} ({n})</Chip> : null;
              })}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" className="btn-primary min-h-14 px-7 text-lg" disabled={!items.length} onClick={() => setRun(items)}>Ôn {items.length} thẻ</button>
              <p className="text-sm text-slate-600">{items.filter((x) => queue.due.includes(x)).length} thẻ đến hạn, {items.filter((x) => queue.fresh.includes(x)).length} từ mới{items.length > SESSION_SIZE && `. Mỗi lượt ${SESSION_SIZE} thẻ`}.</p>
            </div>
          </>
        ) : (
          <div role="status" className="space-y-3 rounded-2xl bg-mint p-4 text-emerald-900">
            <p className="font-semibold">Không còn thẻ nào cho hôm nay.</p>
            <div className="flex flex-wrap gap-2">
              <Link href="/practice" className="btn-ghost">Luyện tổng hợp</Link>
              <Link href="/vocabulary" className="btn-ghost">Học thêm từ B2</Link>
            </div>
          </div>
        )}
        {queue.waiting > 0 && <p className="text-sm text-slate-600">{queue.waiting} từ mới trong bài học được chia sang những ngày sau, để mỗi ngày không quá tải.</p>}
      </section>
      <ErrorVault errors={overview.data?.errors ?? []} />
    </div>
  );
}
