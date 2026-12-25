"use client";
import Link from "next/link";
import { useState } from "react";
import { getPronLesson, pronCards, pronLessons, pronPacks, pronTopics } from "@/content/pronunciation";
import { isDue, toDay } from "@/lib/flashcards/srs";
import { browserStore, statusOf, type PronunciationStore, type PronStatus } from "@/lib/pronunciation/storage";
import { PRON_LEVELS, PRON_TIER_CONFIG, PRON_TIERS, type PronExample, type PronLevel, type PronTopic } from "@/lib/pronunciation/types";
import { Chip } from "../Chip";
import { useSpeech } from "../flashcards/useSpeech";
import { LevelBadge } from "../grammar/badges";
import { PronDeck } from "./PronDeck";
import { PronStatusBadge, SaveWarning } from "./PronStatusBadge";
import { usePronunciation } from "./usePronunciation";

function TopicCard({ topic, status }: { topic: PronTopic; status: PronStatus }) {
  const ready = !!getPronLesson(topic.id);
  const pack = topic.domain && pronPacks.find((p) => p.topics.includes(topic));
  const body = (
    <>
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-bold">{topic.title_vi} <LevelBadge level={topic.level} /></h3>
        {ready ? <PronStatusBadge status={status} /> : <span className="chip whitespace-nowrap bg-slate-100 px-2 py-0.5 text-xs text-slate-700">Sắp có</span>}
      </div>
      <p className="text-sm font-semibold text-brand-700">{topic.title}</p>
      <p className="mt-1 text-sm text-slate-700">{topic.outcome}</p>
      {pack && <p className="mt-2"><span className="chip bg-rosy px-2 py-0.5 text-xs text-rose-900">🩻 {pack.label_vi}</span></p>}
    </>
  );
  return ready ? (
    <Link href={`/pronunciation/${topic.slug}`} className="block h-full rounded-2xl border-2 border-brand-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-500 hover:shadow-md">{body}</Link>
  ) : (
    <div className="h-full rounded-2xl border-2 border-dashed border-slate-200 bg-white/60 p-4">{body}</div>
  );
}

export function PronHub({ store = browserStore }: { store?: PronunciationStore }) {
  const { state, saveFailed, putCard } = usePronunciation(store);
  const [level, setLevel] = useState<PronLevel | null>(null);
  const [deck, setDeck] = useState<PronExample[] | null>(null);
  const { speak, stop, supported } = useSpeech(state?.settings.accent ?? "AmE", state?.settings.rate);

  if (!state) return <p className="text-slate-600">Đang tải…</p>;
  if (deck) return <PronDeck cards={deck} progress={state.cards} onGrade={putCard} onSpeak={(t) => speak(t)} canSpeak={supported} onExit={() => { stop(); setDeck(null); }} />;

  const due = pronCards.filter((c) => isDue(state.cards[c.id], toDay(new Date())));
  const mastered = pronLessons.filter((l) => statusOf(state.lessons[l.id]) === "mastered").length;
  return (
    <div className="space-y-6">
      <section className="card space-y-4">
        <div>
          <h1 className="text-3xl font-extrabold">Phát âm A1–C1</h1>
          <p className="text-slate-700">Mục tiêu là nói rõ, dễ hiểu, không phải bắt chước giọng bản xứ. Chuẩn chính: giọng Mỹ, có ghi chú giọng Anh khi dễ nhầm.</p>
        </div>
        <SaveWarning show={saveFailed} />
        <div>
          <div className="flex justify-between text-sm"><span>Đã nắm</span><span>{mastered}/{pronLessons.length} bài</span></div>
          <div className="h-2.5 rounded-full bg-brand-100"><div className="h-2.5 rounded-full bg-brand-500 transition-all duration-700" style={{ width: `${(mastered / pronLessons.length) * 100}%` }} /></div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" className="btn-primary" disabled={!due.length} onClick={() => setDeck(due)}>🃏 Ôn thẻ đến hạn ({due.length})</button>
          {!due.length && <span className="text-sm text-slate-600">Thẻ xuất hiện ở đây sau khi bạn ôn thẻ lật trong một bài.</span>}
        </div>
        <div role="group" aria-label="Lọc theo trình độ" className="flex flex-wrap gap-2">
          <Chip on={!level} onClick={() => setLevel(null)}>Mọi trình độ</Chip>
          {PRON_LEVELS.map((l) => <Chip key={l} on={level === l} onClick={() => setLevel(l)}>{l}</Chip>)}
        </div>
      </section>
      {PRON_TIERS.map((t) => {
        const tier = PRON_TIER_CONFIG[t];
        const topics = pronTopics.filter((x) => x.tier === t && (!level || x.level === level));
        if (!topics.length) return null;
        return (
          <section key={t} className={`card space-y-3 ${tier.bg}`}>
            <h2 className="text-xl font-bold">Tầng {tier.n} · {tier.label_vi}</h2>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{topics.map((x) => <li key={x.id}><TopicCard topic={x} status={statusOf(state.lessons[x.id])} /></li>)}</ul>
          </section>
        );
      })}
    </div>
  );
}
