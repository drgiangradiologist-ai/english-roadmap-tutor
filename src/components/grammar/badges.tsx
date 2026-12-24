import { STATUS_LABEL, type GrammarLevel, type GrammarStatus, type Register } from "@/lib/grammar/types";

const LEVEL_STYLE: Record<GrammarLevel, string> = {
  A1: "bg-emerald-100 text-emerald-900",
  A2: "bg-emerald-100 text-emerald-900",
  B1: "bg-sky-100 text-sky-900",
  B2: "bg-sky-100 text-sky-900",
  C1: "bg-brand-100 text-brand-800",
};
export function LevelBadge({ level }: { level: GrammarLevel }) {
  return <span title={`Trình độ CEFR ${level}`} className={`inline-block whitespace-nowrap rounded-lg px-1.5 py-0.5 align-middle text-xs font-bold ${LEVEL_STYLE[level]}`}>[{level}]</span>;
}

const REGISTER_STYLE: Record<Register, string> = {
  Spoken: "bg-peach text-amber-950",
  Written: "bg-sky text-sky-950",
  Academic: "bg-lilac text-brand-800",
  Neutral: "bg-slate-100 text-slate-700",
};
export function RegisterBadge({ register }: { register: Register }) {
  return <span className={`chip px-2 py-0.5 text-xs ${REGISTER_STYLE[register]}`}>{register}</span>;
}

const STATUS_STYLE: Record<GrammarStatus, string> = {
  new: "bg-slate-100 text-slate-700",
  reviewing: "bg-amber-100 text-amber-900",
  mastered: "bg-emerald-100 text-emerald-900",
};
const STATUS_ICON: Record<GrammarStatus, string> = { new: "○", reviewing: "◐", mastered: "✓" };
export function StatusBadge({ status }: { status: GrammarStatus }) {
  return <span className={`chip whitespace-nowrap px-2 py-0.5 text-xs ${STATUS_STYLE[status]}`}><span aria-hidden className="mr-1">{STATUS_ICON[status]}</span>{STATUS_LABEL[status]}</span>;
}
