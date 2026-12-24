import Link from "next/link";
import { cheatSheets } from "@/content/grammar";
import { sheetReviews } from "@/content/grammar/sources";
import { TIERS, TIER_CONFIG, type CheatSheet } from "@/lib/grammar/types";
import { ReviewNote } from "./ReviewNote";

export const CHEAT_SHEET_TABS: { slug: string; scope: CheatSheet["scope"]; label: string }[] = [
  ...TIERS.map((t) => ({ slug: TIER_CONFIG[t].slug, scope: t, label: `Tầng ${TIER_CONFIG[t].label}` })),
  { slug: "tong-hop", scope: "ALL", label: "Tổng hợp cả module" },
];

export function CheatSheetView({ slug }: { slug: string }) {
  const tab = CHEAT_SHEET_TABS.find((t) => t.slug === slug) ?? CHEAT_SHEET_TABS[0];
  return (
    <div className="space-y-4">
      <div>
        <Link href="/grammar" className="text-sm text-slate-600 hover:underline">← Ngữ pháp</Link>
        <h1 className="text-3xl font-extrabold">Cheat sheet</h1>
      </div>
      <nav aria-label="Chọn cheat sheet" className="flex flex-wrap gap-2">
        {CHEAT_SHEET_TABS.map((t) => (
          <Link key={t.slug} href={`/grammar/cheat-sheets/${t.slug}`} aria-current={t.slug === tab.slug ? "page" : undefined} className={`rounded-full border-2 px-4 py-2 text-sm font-semibold transition ${t.slug === tab.slug ? "border-brand-600 bg-brand-600 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-brand-200"}`}>{t.label}</Link>
        ))}
      </nav>
      {cheatSheets.filter((c) => c.scope === tab.scope).map((c) => (
        <section key={c.id} className="card space-y-3">
          <h2 className="text-xl font-bold">{c.title}</h2>
          {c.note && <p className="text-sm text-slate-600">{c.note}</p>}
          <div tabIndex={0} role="region" aria-label={c.title} className="overflow-x-auto rounded-2xl border-2 border-slate-200">
            <table className={`w-full text-left text-sm ${c.columns.length > 3 ? "min-w-[36rem]" : ""}`}>
              <thead className="bg-brand-50"><tr>{c.columns.map((h) => <th key={h} scope="col" className="px-3 py-2 font-bold">{h}</th>)}</tr></thead>
              <tbody className="divide-y-2 divide-slate-100">
                {c.rows.map((r) => (
                  <tr key={r[0]} className="align-top">{r.map((x, i) => (i === 0 ? <th key={i} scope="row" className="px-3 py-2 font-semibold text-brand-800">{x}</th> : <td key={i} className="px-3 py-2">{x}</td>))}</tr>
                ))}
              </tbody>
            </table>
          </div>
          <ReviewNote compact id={c.id} review={sheetReviews[c.id]} />
        </section>
      ))}
    </div>
  );
}
