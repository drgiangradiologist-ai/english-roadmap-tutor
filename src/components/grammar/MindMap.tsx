import type { GrammarLesson } from "@/lib/grammar/types";

const TONES = ["bg-mint", "bg-peach", "bg-sky", "bg-lemon", "bg-rosy", "bg-lilac"];

/** Root idea on the left (top on phones) with its branches connected to it. */
export function MindMap({ data }: { data: NonNullable<GrammarLesson["bigPicture"]["diagram"]> }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center">
      <p className="rounded-2xl bg-brand-600 px-4 py-3 text-center font-bold text-white sm:max-w-44">{data.root}</p>
      <span aria-hidden className="ml-5 h-3 border-l-[3px] border-brand-200 sm:ml-0 sm:h-0 sm:w-5 sm:border-l-0 sm:border-t-[3px]" />
      <ul className="ml-5 flex-1 border-l-[3px] border-brand-200 sm:ml-0">
        {data.branches.map((b, i) => (
          <li key={b.label} className="flex items-center py-1">
            <span aria-hidden className="w-4 shrink-0 border-t-[3px] border-brand-200" />
            <span className={`flex-1 rounded-2xl px-3 py-2 ${TONES[i % TONES.length]}`}>
              <strong className="block">{b.label}</strong>
              <span className="text-sm text-slate-700">{b.note}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
