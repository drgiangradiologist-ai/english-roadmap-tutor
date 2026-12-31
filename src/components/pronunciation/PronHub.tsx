"use client";
import { useState } from "react";
import { PRON_FOCUS } from "@/content/links";
import { getPronTopic, pronCards, pronLessons, pronPacks } from "@/content/pronunciation";
import { isDue, toDay } from "@/lib/flashcards/srs";
import { statusOf, type PronStatus } from "@/lib/pronunciation/storage";
import { PRON_LEVELS, type PronLevel, type PronTopic } from "@/lib/pronunciation/types";
import { pronItem, type StudyItem } from "@/lib/srs/queue";
import { Chip } from "../Chip";
import { LevelBadge } from "../grammar/badges";
import { usePronunciation } from "../StoresProvider";
import { StudyRun } from "../study/StudyRun";
import { EmptyState, LessonCard, ProgressBar, SaveWarning, Skeleton } from "../ui";
import { useSessionState } from "../useSessionState";
import { PronStatusBadge } from "./PronStatusBadge";

const STATUSES: { id: PronStatus; label: string }[] = [
  { id: "new", label: "Chưa học" },
  { id: "learning", label: "Đang ôn" },
  { id: "mastered", label: "Đã nắm" },
];

function TopicCard({ topic, status }: { topic: PronTopic; status: PronStatus }) {
  const pack = topic.domain && pronPacks.find((p) => p.topics.includes(topic));
  return (
    <LessonCard href={`/pronunciation/${topic.slug}`} title={<>{topic.title_vi} <LevelBadge level={topic.level} /></>} subtitle={topic.title} badge={<PronStatusBadge status={status} />}>
      <p>{topic.outcome}</p>
      <p className="rounded-xl bg-rosy px-2.5 py-1.5 text-rose-900"><strong>Hay sai:</strong> {topic.priority_error}</p>
      {pack && <p><span className="chip bg-rosy px-2 py-0.5 text-xs text-rose-900">🩻 {pack.label_vi}</span></p>}
    </LessonCard>
  );
}

/** The pronunciation lab: lessons grouped by the skill they train, from single sounds to intonation. */
export function PronHub() {
  const { state, saveFailed } = usePronunciation();
  const [{ level, status }, set] = useSessionState<{ level: PronLevel | null; status: PronStatus | null }>("pronunciation", { level: null, status: null });
  const [run, setRun] = useState<StudyItem[] | null>(null);

  if (!state) return <Skeleton cards={6} />;
  if (run) return <StudyRun title="Ôn thẻ phát âm" items={run} onExit={() => setRun(null)} />;

  const today = toDay(new Date());
  const due = pronCards.filter((c) => isDue(state.cards[c.id], today));
  const mastered = pronLessons.filter((l) => statusOf(state.lessons[l.id]) === "mastered").length;
  const groups = PRON_FOCUS.map((g) => ({
    ...g,
    list: g.topics.map((id) => getPronTopic(id)!).filter((t) => (!level || t.level === level) && (!status || statusOf(state.lessons[t.id]) === status)),
  })).filter((g) => g.list.length);
  return (
    <div className="space-y-6">
      <section className="card space-y-4">
        <div>
          <h1 className="text-3xl font-extrabold">Phát âm A1–C1</h1>
          <p className="text-slate-700">Mục tiêu là nói rõ, dễ hiểu, không phải bắt chước giọng bản xứ. Chuẩn chính: giọng Mỹ, có ghi chú giọng Anh khi dễ nhầm.</p>
        </div>
        <SaveWarning show={saveFailed} />
        <ProgressBar label="Đã nắm" value={mastered / pronLessons.length} text={`${mastered}/${pronLessons.length} bài`} />
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" className="btn-primary" disabled={!due.length} onClick={() => setRun(due.map(pronItem))}>🃏 Ôn thẻ đến hạn ({due.length})</button>
          {!due.length && <span className="text-sm text-slate-600">Thẻ xuất hiện ở đây sau khi bạn ôn thẻ lật trong một bài.</span>}
        </div>
        <div className="space-y-2">
          <div role="group" aria-label="Lọc theo trình độ" className="flex flex-wrap gap-2">
            <Chip on={!level} onClick={() => set({ level: null })}>Mọi trình độ</Chip>
            {PRON_LEVELS.map((l) => <Chip key={l} on={level === l} onClick={() => set({ level: l })}>{l}</Chip>)}
          </div>
          <div role="group" aria-label="Lọc theo trạng thái" className="flex flex-wrap gap-2">
            <Chip on={!status} onClick={() => set({ status: null })}>Mọi trạng thái</Chip>
            {STATUSES.map((s) => <Chip key={s.id} on={status === s.id} onClick={() => set({ status: s.id })}>{s.label}</Chip>)}
          </div>
        </div>
      </section>
      {!groups.length && (
        <EmptyState icon="🔎" title="Không có bài nào khớp với bộ lọc.">
          <button type="button" className="btn-ghost" onClick={() => set({ level: null, status: null })}>Xoá bộ lọc</button>
        </EmptyState>
      )}
      {groups.map((g) => (
        <section key={g.id} className={`card space-y-3 ${g.bg}`}>
          <div>
            <h2 className="text-xl font-bold"><span aria-hidden>{g.icon}</span> {g.title}</h2>
            <p className="text-sm text-slate-700">{g.hint}</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{g.list.map((t) => <li key={t.id}><TopicCard topic={t} status={statusOf(state.lessons[t.id])} /></li>)}</ul>
        </section>
      ))}
    </div>
  );
}
