import type { GrammarReview } from "@/content/grammar/sources";

/** Says how far a lesson or cheat sheet was compared with reference pages, and what those pages did not cover. */
export function ReviewNote({ review, id, compact = false }: { review: GrammarReview; id: string; compact?: boolean }) {
  const checked = review.status === "checked";
  return (
    <section aria-labelledby={`nguon-${id}`} className={compact ? "space-y-2" : "card space-y-3"}>
      <div className="flex flex-wrap items-center gap-2">
        {compact ? <h3 id={`nguon-${id}`} className="text-sm font-semibold">Nguồn đối chiếu</h3> : <h2 id={`nguon-${id}`} className="font-semibold">Nguồn đối chiếu</h2>}
        <span className={`chip px-2 py-0.5 text-xs ${checked ? "bg-mint text-emerald-900" : "bg-lemon text-amber-950"}`}>{checked ? "✓ Đã đối chiếu quy tắc chính" : "◐ Đối chiếu một phần"}</span>
      </div>
      <ul className="list-disc space-y-1 pl-5 text-sm">
        {review.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer" className="text-brand-700 underline">{s.title}</a></li>)}
      </ul>
      {review.unconfirmed.length > 0 && (
        <div className="text-sm text-slate-700">
          <p className="font-semibold">Chưa tìm thấy trong các nguồn trên:</p>
          <ul className="list-disc pl-5">{review.unconfirmed.map((u) => <li key={u}>{u}</li>)}</ul>
        </div>
      )}
      {!compact && <p className="text-sm text-slate-600">Ví dụ và phần lưu ý Vietlish do Claude soạn, không lấy từ các nguồn này.</p>}
    </section>
  );
}
