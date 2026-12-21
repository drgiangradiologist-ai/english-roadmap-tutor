import type { DiffOp } from "@/lib/curriculum/text-diff";

export function DiffView({ diff }: { diff: DiffOp[] }) {
  return (
    <p className="flex flex-wrap gap-1 text-sm leading-7">
      {diff.map((d, i) => {
        if (d.op === "match") return <span key={i} className="rounded bg-green-50 px-1 text-green-800">{d.target}</span>;
        if (d.op === "substitute")
          return (
            <span key={i} className="rounded bg-amber-50 px-1 text-amber-900" title={`Nghe thành: ${d.actual}`}>
              {d.target} <s className="text-amber-600">{d.actual}</s>
            </span>
          );
        if (d.op === "missing") return <span key={i} className="rounded bg-red-50 px-1 text-red-700 underline decoration-dotted" title="Thiếu">{d.target}</span>;
        return <span key={i} className="rounded bg-slate-100 px-1 text-slate-500 line-through" title="Thừa">{d.actual}</span>;
      })}
    </p>
  );
}
