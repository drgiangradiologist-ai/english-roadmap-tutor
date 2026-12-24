"use client";

/** Toggle pill used by filter rows. */
export function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return <button type="button" aria-pressed={on} onClick={onClick} className={`min-h-10 whitespace-nowrap rounded-full border-2 px-3.5 text-sm font-semibold transition ${on ? "border-brand-600 bg-brand-600 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-brand-200"}`}>{children}</button>;
}
