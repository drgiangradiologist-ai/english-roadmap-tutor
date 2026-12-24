import type { Correction } from "@/lib/ai/schemas";

const TYPE_STYLE: Record<Correction["error_type"], string> = {
  grammar: "bg-violet-100 text-violet-800",
  collocation: "bg-sky-100 text-sky-800",
  spelling: "bg-amber-100 text-amber-800",
  pronunciation: "bg-rose-100 text-rose-800",
};

export function CorrectionList({ corrections }: { corrections: Correction[] }) {
  if (!corrections.length) return null;
  return (
    <ul className="space-y-2">
      {corrections.map((c, i) => (
        <li key={i} className="rounded-2xl border border-slate-200 bg-brand-50/60 p-2 text-sm">
          <span className={`chip mr-2 ${TYPE_STYLE[c.error_type]}`}>{c.error_type}</span>
          <s className="text-rose-700">{c.original}</s> → <strong className="text-green-700">{c.correction}</strong>
          <p className="mt-1 text-slate-600">{c.explanation}</p>
        </li>
      ))}
    </ul>
  );
}
