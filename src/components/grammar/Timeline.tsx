import type { Timeline as TimelineData } from "@/lib/grammar/types";

type Mark = TimelineData["marks"][number];
const FILL: Record<Mark["tone"], string> = { main: "bg-brand-500", second: "bg-amber-600", result: "bg-emerald-600" };
const LINE: Record<Mark["tone"], string> = { main: "border-brand-500", second: "border-amber-600", result: "border-emerald-600" };

function MarkShape({ mark }: { mark: Mark }) {
  const to = mark.to ?? mark.from;
  if (mark.kind === "span") {
    return <span className={`absolute top-1/2 h-3.5 -translate-y-1/2 rounded-full ${mark.unreal ? `border-2 border-dashed ${LINE[mark.tone]}` : FILL[mark.tone]}`} style={{ left: `${mark.from}%`, width: `${to - mark.from}%` }} />;
  }
  const count = mark.kind === "repeat" ? 6 : 1;
  return Array.from({ length: count }, (_, i) => {
    const x = count === 1 ? mark.from : mark.from + ((to - mark.from) * i) / (count - 1);
    return <span key={i} className={`absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full ${mark.unreal ? `border-[3px] border-dashed bg-white ${LINE[mark.tone]}` : FILL[mark.tone]}`} style={{ left: `${x}%` }} />;
  });
}

/** Time axis with one lane per event. Labels sit in a numbered legend so nothing collides on a phone. */
export function Timeline({ data }: { data: TimelineData }) {
  const unreal = data.marks.some((m) => m.unreal);
  return (
    <figure className="space-y-2 rounded-2xl border-2 border-slate-200 bg-white p-3">
      <figcaption>
        <p className="font-semibold">{data.title}</p>
        <p className="text-sm italic text-slate-700">{data.example}</p>
      </figcaption>
      <div aria-hidden className="flex gap-2">
        <div className="flex flex-col">
          {data.marks.map((_, i) => <span key={i} className="flex h-7 items-center text-xs font-bold text-slate-600">{i + 1}</span>)}
        </div>
        <div className="relative mr-2 flex-1">
          <span className="absolute top-0 bottom-0 border-l-2 border-dashed border-rose-400" style={{ left: `${data.now}%` }} />
          {data.marks.map((m, i) => <div key={i} className="relative h-7"><MarkShape mark={m} /></div>)}
          <div className="relative mt-1 h-0.5 bg-slate-600"><span className="absolute -right-1 -top-[5px] border-y-[6px] border-l-[9px] border-y-transparent border-l-slate-600" /></div>
          <div className="relative h-5 text-xs font-semibold text-slate-600">
            <span className="absolute left-0">Quá khứ</span>
            <span className="absolute -translate-x-1/2 text-rose-700" style={{ left: `${data.now}%` }}>Hiện tại</span>
            <span className="absolute right-0">Tương lai</span>
          </div>
        </div>
      </div>
      <ol className="space-y-0.5 text-sm">
        {data.marks.map((m, i) => (
          <li key={i} className="flex items-start gap-2">
            <span aria-hidden className={`mt-1.5 h-3 w-3 shrink-0 rounded-full ${m.unreal ? `border-2 border-dashed ${LINE[m.tone]}` : FILL[m.tone]}`} />
            <span><strong>{i + 1}.</strong> {m.label}</span>
          </li>
        ))}
      </ol>
      {unreal && <p className="text-xs text-slate-600">Nét đứt: không có thật, chỉ là giả định.</p>}
      {data.note && <p className="text-sm text-slate-600">{data.note}</p>}
    </figure>
  );
}
