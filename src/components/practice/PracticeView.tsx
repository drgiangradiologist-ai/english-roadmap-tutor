"use client";
import Link from "next/link";
import { useState } from "react";
import { grammarLessons, grammarTopics } from "@/content/grammar";
import { pronLessons } from "@/content/pronunciation";
import { vocabB2 } from "@/content/vocab-b2";
import { postApi } from "@/lib/client-api";
import { applyGrade, shuffle, toDay } from "@/lib/flashcards/srs";
import { clozeQuestions, correctQuestions, listenQuestions, PRACTICE_KINDS, ROUND, structureQuestions, type PracticeKind, type Question } from "@/lib/practice/questions";
import { useGrammarProgress } from "../grammar/useGrammarProgress";
import { useFlashcards, usePronunciation } from "../StoresProvider";
import { SaveWarning, Skeleton } from "../ui";
import { PracticeRun } from "./PracticeRun";

type Mode = PracticeKind | "mixed";
const MODE: Record<Mode, { icon: string; title: string; text: string; bg: string }> = {
  mixed: { icon: "🎲", title: "Trộn cả bốn dạng", text: "Từ vựng, ngữ pháp và nghe trong một lượt.", bg: "bg-lilac" },
  cloze: { icon: "✏️", title: "Điền từ theo ngữ cảnh", text: "Câu lấy từ thẻ B2, ưu tiên từ bạn sắp quên.", bg: "bg-sky" },
  correct: { icon: "🩹", title: "Sửa câu sai", text: "Những lỗi do nghĩ bằng tiếng Việt.", bg: "bg-rosy" },
  structure: { icon: "🔍", title: "Nhận ra cấu trúc", text: "Tìm điểm ngữ pháp trong câu của thẻ từ.", bg: "bg-lemon" },
  listen: { icon: "🎧", title: "Nghe và phân biệt", text: "Âm dễ lẫn, trọng âm, nối âm.", bg: "bg-mint" },
};
const SKILLS = [
  { href: "/speaking", icon: "🎙️", title: "Luyện nói", text: "Đọc theo câu mẫu, đóng vai." },
  { href: "/writing", icon: "✍️", title: "Luyện viết", text: "Viết đoạn văn và nhận góp ý." },
  { href: "/review", icon: "🔁", title: "Ôn tập và Sổ lỗi", text: "Thẻ đến hạn, lỗi hay lặp lại." },
];

/** Where words, grammar and sounds are used together. */
export function PracticeView() {
  const f = useFlashcards();
  const p = usePronunciation();
  const grammar = useGrammarProgress();
  const [run, setRun] = useState<{ mode: Mode; round: number; questions: Question[] } | null>(null);

  if (!f.state || !p.state || grammar.state === "loading") return <Skeleton cards={5} />;
  const { progress, settings } = f.state;
  const { lessons } = p.state;

  function start(mode: Mode) {
    const today = toDay(new Date());
    const topics = new Set(Object.values(grammar.rows).filter((r) => r.status !== "new").map((r) => r.topic_id));
    const build: Record<PracticeKind, (n: number) => Question[]> = {
      cloze: (n) => clozeQuestions(vocabB2, progress, today, n),
      correct: (n) => correctQuestions(grammarLessons, topics, n),
      structure: (n) => structureQuestions(vocabB2, grammarTopics, topics, n),
      listen: (n) => listenQuestions(pronLessons, new Set(Object.keys(lessons)), n),
    };
    const questions = mode === "mixed" ? shuffle(PRACTICE_KINDS.flatMap((k) => build[k](ROUND / PRACTICE_KINDS.length))) : build[mode](ROUND);
    setRun((r) => ({ mode, round: (r?.round ?? 0) + 1, questions }));
  }

  async function answer(q: Question, right: boolean): Promise<string | null> {
    if (right) return null;
    if (q.kind === "cloze") {
      // A word that was learned and is wrong here has been forgotten. A word never studied stays new.
      const card = progress[q.card.id];
      if (card) f.putCard(applyGrade(card, card.id, "again", toDay(new Date())));
    }
    if (q.kind === "correct") {
      const r = await postApi("/api/grammar", { action: "practice_mistake", topicId: q.topic.id, index: q.index });
      return r.ok ? null : r.message;
    }
    return null;
  }

  if (run) return <PracticeRun key={run.round} title={MODE[run.mode].title} questions={run.questions} accent={settings.accent} onAnswer={answer} onExit={() => setRun(null)} onAgain={() => start(run.mode)} />;
  return (
    <div className="space-y-6">
      <section className="card space-y-4">
        <div>
          <h1 className="text-3xl font-extrabold">Luyện tổng hợp</h1>
          <p className="text-slate-700">Dùng lại từ, ngữ pháp và âm đã học trong câu thật. Mỗi lượt {ROUND} câu.</p>
        </div>
        <SaveWarning show={f.saveFailed} />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {(["mixed", ...PRACTICE_KINDS] as const).map((m) => (
            <li key={m} className={m === "mixed" ? "sm:col-span-2 lg:col-span-1" : ""}>
              <button type="button" onClick={() => start(m)} className={`h-full w-full rounded-2xl border-2 border-transparent p-4 text-left transition hover:-translate-y-0.5 hover:border-brand-500 ${MODE[m].bg}`}>
                <span aria-hidden className="text-3xl">{MODE[m].icon}</span>
                <span className="mt-1 block font-bold">{MODE[m].title}</span>
                <span className="block text-sm text-slate-700">{MODE[m].text}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="use-it" className="space-y-3">
        <h2 id="use-it" className="text-xl font-bold">Nói, viết và ôn lại lỗi</h2>
        <ul className="grid gap-3 sm:grid-cols-3">
          {SKILLS.map((s) => (
            <li key={s.href}>
              <Link href={s.href} className="card block h-full p-4 transition hover:-translate-y-0.5">
                <span className="font-bold"><span aria-hidden>{s.icon}</span> {s.title}</span>
                <span className="block text-sm text-slate-600">{s.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
