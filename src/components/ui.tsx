import Link from "next/link";

/** Share of something finished. `value` is 0..1. */
export function ProgressBar({ label, value, text }: { label: string; value: number; text: string }) {
  const percent = Math.round(Math.min(1, Math.max(0, value)) * 100);
  return (
    <div>
      <div className="flex justify-between gap-2 text-sm"><span>{label}</span><span className="tabular-nums">{text}</span></div>
      <div role="progressbar" aria-label={label} aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} aria-valuetext={text} className="h-2.5 overflow-hidden rounded-full bg-brand-100"><div className="h-full rounded-full bg-brand-500 transition-all duration-700" style={{ width: `${percent}%` }} /></div>
    </div>
  );
}

/** Grey blocks in the shape of the page while its data is on the way. */
export function Skeleton({ cards = 3 }: { cards?: number }) {
  return (
    <div role="status" className="space-y-6">
      <span className="sr-only">Đang tải…</span>
      <div className="card h-44 animate-pulse bg-slate-100" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: cards }, (_, i) => <div key={i} className="card h-32 animate-pulse bg-slate-100" />)}</div>
    </div>
  );
}

/** Nothing to show: says why, and what to do next. */
export function EmptyState({ icon, title, children }: { icon: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="card mx-auto max-w-md space-y-3 text-center">
      <p aria-hidden className="text-4xl">{icon}</p>
      <p className="font-bold">{title}</p>
      {children}
    </div>
  );
}

export function LoadError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-rose-50 p-3 text-sm text-rose-900">
      <span>{message}</span>
      <button type="button" className="btn-ghost" onClick={onRetry}>Thử lại</button>
    </div>
  );
}

export function SaveWarning({ show }: { show: boolean }) {
  return show ? <p role="alert" className="rounded-2xl bg-rose-50 p-3 text-sm text-rose-900">Trình duyệt không cho lưu dữ liệu, nên tiến độ sẽ mất khi bạn đóng trang này.</p> : null;
}

/** Card of a lesson in the grammar and pronunciation hubs. */
export function LessonCard({ href, title, subtitle, badge, children }: { href: string; title: React.ReactNode; subtitle: string; badge: React.ReactNode; children: React.ReactNode }) {
  return (
    <Link href={href} className="block h-full rounded-2xl border-2 border-brand-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-500 hover:shadow-md">
      <div className="flex items-start justify-between gap-2"><h3 className="font-bold">{title}</h3>{badge}</div>
      <p lang="en" className="text-sm font-semibold text-brand-700">{subtitle}</p>
      <div className="mt-1 space-y-1 text-sm text-slate-700">{children}</div>
    </Link>
  );
}

/** Look of an answer option: before answering, the right one, the wrong choice, and the rest. */
export function optionClass(answered: boolean, right: boolean, chosen: boolean): string {
  const base = "min-h-11 rounded-2xl border-2 px-4 py-2 text-left font-medium transition";
  if (!answered) return `${base} border-slate-200 bg-white hover:border-brand-400`;
  if (right) return `${base} border-emerald-500 bg-emerald-50`;
  return `${base} ${chosen ? "border-rose-400 bg-rose-50" : "border-slate-200 bg-white opacity-60"}`;
}

/** Verdict and explanation under an answered question. */
export function Feedback({ right, answer, children }: { right: boolean; answer: string; children: React.ReactNode }) {
  return (
    <div role="status" className={`animate-rise rounded-2xl p-3 text-sm ${right ? "bg-emerald-50 text-emerald-900" : "bg-rose-50 text-rose-900"}`}>
      <strong>{right ? "✅ Đúng." : `❌ Chưa đúng. Đáp án: ${answer}`}</strong> {children}
    </div>
  );
}
