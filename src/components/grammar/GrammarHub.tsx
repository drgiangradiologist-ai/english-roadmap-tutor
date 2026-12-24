"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { getGrammarLesson, grammarLessons, grammarTopics } from "@/content/grammar";
import { filterTopics } from "@/lib/grammar/search";
import { GRAMMAR_STATUSES, STATUS_LABEL, THEMES, THEME_LABEL, TIERS, TIER_CONFIG, type GrammarStatus, type GrammarTopic, type Tier } from "@/lib/grammar/types";
import { LevelBadge, StatusBadge } from "./badges";
import { useGrammarProgress } from "./useGrammarProgress";

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return <button type="button" aria-pressed={on} onClick={onClick} className={`min-h-10 whitespace-nowrap rounded-full border-2 px-3.5 text-sm font-semibold transition ${on ? "border-brand-600 bg-brand-600 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-brand-200"}`}>{children}</button>;
}

function TopicCard({ topic, status, score }: { topic: GrammarTopic; status: GrammarStatus; score: number | null }) {
  const ready = !!getGrammarLesson(topic.id);
  const body = (
    <>
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-bold">{topic.title_vi} <LevelBadge level={topic.level} /></h3>
        {ready ? <StatusBadge status={status} /> : <span className="chip whitespace-nowrap bg-slate-100 px-2 py-0.5 text-xs text-slate-700">Sắp có</span>}
      </div>
      <p className="text-sm font-semibold text-brand-700">{topic.title}</p>
      <p className="mt-1 text-sm text-slate-700">{topic.summary}</p>
      {score !== null && <p className="mt-1 text-sm text-slate-600">Quick Check cao nhất: {Math.round(score * 100)}%</p>}
    </>
  );
  return ready ? (
    <Link href={`/grammar/${topic.slug}`} className="block h-full rounded-2xl border-2 border-brand-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-500 hover:shadow-md">{body}</Link>
  ) : (
    <div className="h-full rounded-2xl border-2 border-dashed border-slate-200 bg-white/60 p-4">{body}</div>
  );
}

export function GrammarHub() {
  const { rows, state, statusOf } = useGrammarProgress();
  const [tier, setTier] = useState<Tier | null>(null);
  const [status, setStatus] = useState<GrammarStatus | null>(null);
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"level" | "theme">("level");

  // Topics that already have a lesson come first; study order is kept otherwise.
  const found = useMemo(() => filterTopics(grammarTopics, getGrammarLesson, statusOf, { tier, status, query }).sort((a, b) => Number(!!getGrammarLesson(b.id)) - Number(!!getGrammarLesson(a.id))), [tier, status, query, statusOf]);
  const groups =
    view === "level"
      ? TIERS.map((t) => ({ key: t, title: `${TIER_CONFIG[t].label} · ${TIER_CONFIG[t].label_vi}`, bg: TIER_CONFIG[t].bg, sheet: TIER_CONFIG[t].slug as string | null, topics: found.filter((x) => x.tier === t) }))
      : THEMES.map((t) => ({ key: t, title: THEME_LABEL[t], bg: "bg-white", sheet: null, topics: found.filter((x) => x.theme === t) }));
  const mastered = grammarLessons.filter((l) => statusOf(l.id) === "mastered").length;

  return (
    <div className="space-y-6">
      <section className="card space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-3xl font-extrabold">Ngữ pháp A1–C1</h1>
            <p className="text-slate-700">Học theo cấp độ hoặc tra cứu theo chủ điểm. {grammarLessons.length}/{grammarTopics.length} chủ điểm đã có bài học.</p>
          </div>
          <Link href={`/grammar/cheat-sheets/${TIER_CONFIG.A1_A2.slug}`} className="btn-ghost">📋 Cheat sheet</Link>
        </div>
        <div>
          <div className="flex justify-between text-sm"><span>Đã nắm</span><span>{mastered}/{grammarLessons.length} bài</span></div>
          <div className="h-2.5 rounded-full bg-brand-100"><div className="h-2.5 rounded-full bg-brand-500 transition-all duration-700" style={{ width: `${(mastered / grammarLessons.length) * 100}%` }} /></div>
        </div>
        {state === "error" && <p role="alert" className="text-sm text-rose-700">Chưa tải được tiến độ ngữ pháp. Bạn vẫn đọc bài được, hãy tải lại trang để thử lại.</p>}
        <input type="search" className="input" aria-label="Tìm chủ điểm ngữ pháp" placeholder="Tìm: if, bị động, have + V3, đảo ngữ…" value={query} onChange={(e) => setQuery(e.target.value)} />
        <div className="space-y-2">
          <div role="group" aria-label="Lọc theo tầng" className="flex flex-wrap gap-2">
            <Chip on={!tier} onClick={() => setTier(null)}>Mọi tầng</Chip>
            {TIERS.map((t) => <Chip key={t} on={tier === t} onClick={() => setTier(t)}>{TIER_CONFIG[t].label}</Chip>)}
          </div>
          <div role="group" aria-label="Lọc theo trạng thái" className="flex flex-wrap gap-2">
            <Chip on={!status} onClick={() => setStatus(null)}>Mọi trạng thái</Chip>
            {GRAMMAR_STATUSES.map((s) => <Chip key={s} on={status === s} onClick={() => setStatus(s)}>{STATUS_LABEL[s]}</Chip>)}
          </div>
          <div role="group" aria-label="Cách sắp xếp" className="flex flex-wrap gap-2">
            <Chip on={view === "level"} onClick={() => setView("level")}>Theo cấp độ</Chip>
            <Chip on={view === "theme"} onClick={() => setView("theme")}>Theo chủ điểm</Chip>
          </div>
        </div>
      </section>

      <p role="status" className="sr-only">{found.length} chủ điểm</p>
      {found.length === 0 && (
        <div className="card space-y-3 text-center">
          <p>Không có chủ điểm nào khớp với bộ lọc.</p>
          <button className="btn-ghost" onClick={() => { setTier(null); setStatus(null); setQuery(""); }}>Xoá bộ lọc</button>
        </div>
      )}
      {groups.filter((g) => g.topics.length > 0).map((g) => (
        <section key={g.key} className={`card space-y-3 ${g.bg}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold">{g.title}</h2>
            {g.sheet && <Link href={`/grammar/cheat-sheets/${g.sheet}`} className="text-sm font-semibold text-brand-700 underline">Cheat sheet tầng này</Link>}
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {g.topics.map((t) => <li key={t.id}><TopicCard topic={t} status={statusOf(t.id)} score={rows[t.id]?.best_score ?? null} /></li>)}
          </ul>
        </section>
      ))}
    </div>
  );
}
