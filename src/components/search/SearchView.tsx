"use client";
import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import { getGrammarLesson, grammarTopics } from "@/content/grammar";
import { getPronLesson, pronTopics } from "@/content/pronunciation";
import { vocabB2 } from "@/content/vocab-b2";
import { toDay } from "@/lib/flashcards/srs";
import { GROUP_CONFIG, GROUPS, TOPIC_LABEL } from "@/lib/flashcards/types";
import { statusOf as pronStatusOf } from "@/lib/pronunciation/storage";
import { buildIndex, KINDS, search, STATUSES, type Kind, type SearchFilter, type SearchItem, type Status } from "@/lib/search";
import { b2Item, type StudyItem } from "@/lib/srs/queue";
import { AudioButton } from "../audio/AudioButton";
import { Chip } from "../Chip";
import { useGrammarProgress } from "../grammar/useGrammarProgress";
import { useFlashcards, usePronunciation } from "../StoresProvider";
import { StudyRun } from "../study/StudyRun";
import { EmptyState, Skeleton } from "../ui";
import { useSessionState } from "../useSessionState";

const KIND_LABEL: Record<Kind, string> = { vocab: "Từ vựng", grammar: "Ngữ pháp", pron: "Phát âm" };
const STATUS_LABEL: Record<Status, string> = { new: "Chưa học", due: "Cần ôn", known: "Đã thuộc" };
const STATUS_STYLE: Record<Status, string> = { new: "bg-slate-100 text-slate-700", due: "bg-amber-100 text-amber-900", known: "bg-emerald-100 text-emerald-900" };
const EMPTY: SearchFilter = { query: "", kind: null, level: null, status: null, group: null };
const STEP = 30;

function Result({ item }: { item: SearchItem }) {
  const badges = (
    <span className="flex shrink-0 gap-1">
      <span className="chip bg-brand-50 px-2 py-0.5 text-xs text-brand-800">{KIND_LABEL[item.kind]} · {item.level}</span>
      <span className={`chip px-2 py-0.5 text-xs ${STATUS_STYLE[item.status]}`}>{STATUS_LABEL[item.status]}</span>
    </span>
  );
  if (item.kind !== "vocab") {
    return (
      <Link href={`/${item.kind === "grammar" ? "grammar" : "pronunciation"}/${item.topic.slug}`} className="card block p-4 transition hover:-translate-y-0.5">
        <span className="flex flex-wrap items-start justify-between gap-2"><strong>{item.topic.title_vi}</strong>{badges}</span>
        <span className="block text-sm text-slate-700">{item.kind === "grammar" ? item.topic.summary : item.topic.outcome}</span>
      </Link>
    );
  }
  const c = item.card;
  return (
    <details className="card p-4">
      <summary className="cursor-pointer list-none">
        <span className="flex flex-wrap items-start justify-between gap-2">
          <span><strong lang="en" className="text-lg">{c.word}</strong> <span className="ipa text-slate-600">{c.ipa_us}</span></span>
          {badges}
        </span>
        <span className="block text-slate-700">{c.meaning_vi}</span>
      </summary>
      <div className="mt-3 space-y-2 border-t border-slate-200 pt-3">
        <p className="text-sm text-slate-600">{GROUP_CONFIG[c.group].label_vi} · {TOPIC_LABEL[c.topic]}</p>
        <p><span lang="en" className="font-semibold">{c.example}</span><br />{c.example_vi}</p>
        {!!c.collocations?.length && <p lang="en" className="text-slate-700">{c.collocations.join(" · ")}</p>}
        {c.note && <p className="rounded-2xl bg-lemon px-3 py-2 text-sm text-amber-950">{c.note}</p>}
        <p className="flex flex-wrap gap-2">
          <AudioButton text={c.word} accent="AmE" label="US" />
          <AudioButton text={c.word} accent="BrE" label="UK" />
          {c.grammar.map((g) => {
            const t = grammarTopics.find((x) => x.id === g);
            return t && <Link key={g} href={`/grammar/${t.slug}`} className="chip border-2 border-brand-200 bg-white text-brand-700 hover:bg-brand-50">{t.title_vi}</Link>;
          })}
        </p>
      </div>
    </details>
  );
}

/** One search over words, grammar and pronunciation. */
export function SearchView() {
  const f = useFlashcards().state;
  const p = usePronunciation().state;
  const { state, statusOf } = useGrammarProgress();
  const [filter, set] = useSessionState<SearchFilter>("search", EMPTY);
  const [limit, setLimit] = useState(STEP);
  const [run, setRun] = useState<StudyItem[] | null>(null);
  const index = useMemo(() => f && p && buildIndex({ cards: vocabB2, progress: f.progress, topics: grammarTopics, lessonOf: getGrammarLesson, grammarStatus: statusOf, pronTopics, pronLessonOf: getPronLesson, pronStatus: (id) => pronStatusOf(p.lessons[id]), today: toDay(new Date()) }), [f, p, statusOf]);
  // Typing stays quick while the list is worked out.
  const wanted = useDeferredValue(filter);
  const found = useMemo(() => (index ? search(index, wanted) : []), [index, wanted]);

  if (!index) return <Skeleton cards={0} />;
  if (run) return <StudyRun title="Thẻ tìm được" items={run} onExit={() => setRun(null)} />;
  const change = (patch: Partial<SearchFilter>) => {
    setLimit(STEP);
    set(patch);
  };
  const cards = found.flatMap((x) => (x.kind === "vocab" ? [b2Item(x.card)] : []));
  const levels = [...new Set(index.map((x) => x.level))].sort();
  return (
    <div className="space-y-4">
      <section className="card space-y-3">
        <h1 className="text-3xl font-extrabold">Tìm kiếm</h1>
        <input type="search" autoFocus className="input" aria-label="Từ khoá" placeholder="rào cản, barrier, /θ/, bị động, nối âm…" value={filter.query} onChange={(e) => change({ query: e.target.value })} />
        <div role="group" aria-label="Loại nội dung" className="flex flex-wrap gap-2">
          <Chip on={!filter.kind} onClick={() => change({ kind: null, group: null })}>Tất cả</Chip>
          {KINDS.map((k) => <Chip key={k} on={filter.kind === k} onClick={() => change({ kind: k, group: null })}>{KIND_LABEL[k]}</Chip>)}
        </div>
        <div className="flex flex-wrap gap-3">
          <Select label="Trình độ" value={filter.level} options={levels.map((l) => [l, l])} onChange={(level) => change({ level })} />
          <Select label="Trạng thái" value={filter.status} options={STATUSES.map((s) => [s, STATUS_LABEL[s]])} onChange={(status) => change({ status: status as Status | null })} />
          {filter.kind === "vocab" && <Select label="Từ loại" value={filter.group} options={GROUPS.map((g) => [g, GROUP_CONFIG[g].label_vi])} onChange={(group) => change({ group })} />}
        </div>
        {state === "error" && <p role="alert" className="text-sm text-rose-700">Chưa tải được tiến độ ngữ pháp, nên trạng thái của các bài ngữ pháp có thể chưa đúng.</p>}
      </section>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p role="status" className="text-slate-700">{found.length} kết quả</p>
        {cards.length > 0 && filter.query.trim() !== "" && <button type="button" className="btn-ghost" onClick={() => setRun(cards)}>Học {cards.length} thẻ từ tìm được</button>}
      </div>
      {found.length ? (
        <>
          <ul className="space-y-2">{found.slice(0, limit).map((x) => <li key={x.id}><Result item={x} /></li>)}</ul>
          {found.length > limit && <button type="button" className="btn-ghost" onClick={() => setLimit(limit + STEP)}>Hiện thêm ({found.length - limit})</button>}
        </>
      ) : (
        <EmptyState icon="🔎" title="Không tìm thấy gì.">
          <p className="text-sm text-slate-600">Thử từ ngắn hơn, bỏ bớt bộ lọc, hoặc gõ không dấu.</p>
          <button type="button" className="btn-ghost" onClick={() => change(EMPTY)}>Xoá bộ lọc</button>
        </EmptyState>
      )}
    </div>
  );
}

function Select({ label, value, options, onChange }: { label: string; value: string | null; options: string[][]; onChange: (v: string | null) => void }) {
  return (
    <label className="flex items-center gap-2 text-sm font-semibold">
      {label}
      <select className="input w-auto px-3 py-2 font-normal" value={value ?? ""} onChange={(e) => onChange(e.target.value || null)}>
        <option value="">Tất cả</option>
        {options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
      </select>
    </label>
  );
}
