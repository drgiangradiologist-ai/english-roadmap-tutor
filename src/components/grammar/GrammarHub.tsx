"use client";
import Link from "next/link";
import { useMemo } from "react";
import { getGrammarLesson, grammarLessons, grammarTopics } from "@/content/grammar";
import { PURPOSES } from "@/content/links";
import { filterTopics, type GrammarFilter } from "@/lib/grammar/search";
import { GRAMMAR_STATUSES, STATUS_LABEL, THEMES, THEME_LABEL, TIERS, TIER_CONFIG, type GrammarStatus, type GrammarTopic } from "@/lib/grammar/types";
import { Chip } from "../Chip";
import { EmptyState, LessonCard, ProgressBar } from "../ui";
import { useSessionState } from "../useSessionState";
import { LevelBadge, StatusBadge } from "./badges";
import { useGrammarProgress } from "./useGrammarProgress";

function TopicCard({ topic, status, score }: { topic: GrammarTopic; status: GrammarStatus; score: number | null }) {
  return (
    <LessonCard href={`/grammar/${topic.slug}`} title={<>{topic.title_vi} <LevelBadge level={topic.level} /></>} subtitle={topic.title} badge={<StatusBadge status={status} />}>
      <p>{topic.summary}</p>
      {score !== null && <p className="text-slate-600">Quick Check cao nhất: {Math.round(score * 100)}%</p>}
    </LessonCard>
  );
}

interface View extends GrammarFilter {
  by: "level" | "purpose" | "theme";
}

export function GrammarHub() {
  const { rows, state, statusOf } = useGrammarProgress();
  const [{ tier, status, query, by }, set] = useSessionState<View>("grammar", { tier: null, status: null, query: "", by: "level" });
  const found = useMemo(() => filterTopics(grammarTopics, getGrammarLesson, statusOf, { tier, status, query }), [tier, status, query, statusOf]);
  const groups =
    by === "level"
      ? TIERS.map((t) => ({ key: t, title: `${TIER_CONFIG[t].label} · ${TIER_CONFIG[t].label_vi}`, bg: TIER_CONFIG[t].bg, sheet: TIER_CONFIG[t].slug as string | null, topics: found.filter((x) => x.tier === t) }))
      : by === "purpose"
        ? PURPOSES.map((x) => ({ key: x.id, title: `${x.icon} ${x.title}`, bg: "bg-white", sheet: null, topics: found.filter((t) => (x.topics as readonly string[]).includes(t.id)) }))
        : THEMES.map((t) => ({ key: t, title: THEME_LABEL[t], bg: "bg-white", sheet: null, topics: found.filter((x) => x.theme === t) }));
  const mastered = grammarLessons.filter((l) => statusOf(l.id) === "mastered").length;

  return (
    <div className="space-y-6">
      <section className="card space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-3xl font-extrabold">Ngữ pháp A1–C1</h1>
            <p className="text-slate-700">{grammarTopics.length} chủ điểm. Học lần lượt theo cấp độ, hoặc chọn theo điều bạn muốn nói.</p>
          </div>
          <Link href={`/grammar/cheat-sheets/${TIER_CONFIG.A1_A2.slug}`} className="btn-ghost">📋 Cheat sheet</Link>
        </div>
        <ProgressBar label="Đã nắm" value={mastered / grammarLessons.length} text={`${mastered}/${grammarLessons.length} bài`} />
        {state === "error" && <p role="alert" className="text-sm text-rose-700">Chưa tải được tiến độ ngữ pháp. Bạn vẫn đọc bài được, hãy tải lại trang để thử lại.</p>}
        <input type="search" className="input" aria-label="Tìm chủ điểm ngữ pháp" placeholder="Tìm: if, bị động, have + V3, đảo ngữ…" value={query} onChange={(e) => set({ query: e.target.value })} />
        <div className="space-y-2">
          <div role="group" aria-label="Cách sắp xếp" className="flex flex-wrap gap-2">
            <Chip on={by === "level"} onClick={() => set({ by: "level" })}>Theo cấp độ</Chip>
            <Chip on={by === "purpose"} onClick={() => set({ by: "purpose" })}>Theo mục đích nói</Chip>
            <Chip on={by === "theme"} onClick={() => set({ by: "theme" })}>Theo chủ điểm</Chip>
          </div>
          <div className="flex flex-wrap gap-3">
            <label className="flex items-center gap-2 text-sm font-semibold">Tầng
              <select className="input w-auto px-3 py-2 font-normal" value={tier ?? ""} onChange={(e) => set({ tier: TIERS.find((t) => t === e.target.value) ?? null })}>
                <option value="">Mọi tầng</option>
                {TIERS.map((t) => <option key={t} value={t}>{TIER_CONFIG[t].label}</option>)}
              </select>
            </label>
            <label className="flex items-center gap-2 text-sm font-semibold">Trạng thái
              <select className="input w-auto px-3 py-2 font-normal" value={status ?? ""} onChange={(e) => set({ status: GRAMMAR_STATUSES.find((x) => x === e.target.value) ?? null })}>
                <option value="">Mọi trạng thái</option>
                {GRAMMAR_STATUSES.map((x) => <option key={x} value={x}>{STATUS_LABEL[x]}</option>)}
              </select>
            </label>
          </div>
        </div>
      </section>

      <p role="status" className="sr-only">{found.length} chủ điểm</p>
      {found.length === 0 && (
        <EmptyState icon="🔎" title="Không có chủ điểm nào khớp với bộ lọc.">
          <button type="button" className="btn-ghost" onClick={() => set({ tier: null, status: null, query: "" })}>Xoá bộ lọc</button>
        </EmptyState>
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
