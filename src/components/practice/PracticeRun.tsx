"use client";
import { useEffect, useRef, useState } from "react";
import type { Accent } from "@/lib/curriculum/types";
import { alignWords } from "@/lib/curriculum/text-diff";
import { sameSentence, type Question } from "@/lib/practice/questions";
import { useSpeech } from "../audio/useSpeech";
import { DiffView } from "../DiffView";
import { RuleSheet } from "../study/RuleSheet";
import { useFocusMode } from "../study/useFocusMode";
import { Feedback, optionClass } from "../ui";

export interface PracticeRunProps {
  title: string;
  questions: Question[];
  accent: Accent;
  /** Called once per question. Resolves to a message when a mistake could not be saved. */
  onAnswer: (q: Question, right: boolean) => void | Promise<string | null>;
  onExit: () => void;
  onAgain: () => void;
}

/** A round of mixed questions, one at a time, with the reason after each answer. */
export function PracticeRun({ title, questions, accent, onAnswer, onExit, onAgain }: PracticeRunProps) {
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<boolean[]>([]);
  const [rule, setRule] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [focus, toggleFocus] = useFocusMode();
  const speech = useSpeech(accent);
  const root = useRef<HTMLDivElement>(null);
  const { stop } = speech;
  useEffect(() => { root.current?.scrollIntoView(); }, [index]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !(e.target as HTMLElement).closest("dialog")) onExit();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onExit]);

  const q = questions[index];
  const answered = results.length > index;
  const right = results.filter(Boolean).length;

  async function answer(ok: boolean) {
    setResults((r) => [...r, ok]);
    setError((await onAnswer(q, ok)) ?? null);
  }
  function next() {
    stop();
    setError(null);
    setIndex(index + 1);
  }

  if (!q) {
    return (
      <div ref={root} className="card mx-auto max-w-xl animate-pop space-y-4 text-center">
        <h1 className="text-2xl font-extrabold">{right}/{questions.length} câu đúng</h1>
        <p role="status" className="text-slate-700">{right === questions.length ? "Bạn làm đúng hết." : "Từ đã học mà điền sai sẽ quay lại hàng chờ hôm nay. Câu sửa chưa đúng nằm trong Sổ lỗi."}</p>
        <div className="flex flex-wrap justify-center gap-2">
          <button type="button" className="btn-primary" onClick={onAgain}>Lượt mới</button>
          <button type="button" className="btn-ghost" onClick={onExit}>Xong</button>
        </div>
      </div>
    );
  }
  return (
    <div ref={root} className="mx-auto flex max-w-2xl scroll-mt-20 flex-col gap-3 [[data-focus]_&]:scroll-mt-3">
      <h1 className="sr-only">{title}</h1>
      <div className="flex items-center gap-2">
        <button type="button" className="btn-ghost px-3" aria-label="Kết thúc lượt luyện" onClick={onExit}>✕</button>
        <div className="flex-1">
          <p className="text-center text-sm font-bold tabular-nums">{index + 1} / {questions.length}</p>
          <div aria-hidden className="mt-1 flex gap-1">{questions.map((x, i) => <i key={x.id} className={`h-2.5 flex-1 rounded-full ${i >= results.length ? "bg-brand-100" : results[i] ? "bg-[#2f9e57]" : "bg-[#d9534a]"} ${i === index ? "ring-2 ring-brand-600" : ""}`} />)}</div>
        </div>
        <button type="button" className="btn-ghost px-3" onClick={toggleFocus} aria-pressed={focus} aria-label="Chế độ tập trung" title={focus ? "Hiện lại menu" : "Ẩn menu để tập trung"}>{focus ? "🗗" : "⛶"}</button>
      </div>
      <section className="card space-y-4" data-kind={q.kind}>
        {q.kind === "correct" ? <Correct key={q.id} q={q} onAnswer={(ok) => void answer(ok)} /> : <Pick key={q.id} q={q} speech={speech} onAnswer={(ok) => void answer(ok)} />}
        {(q.kind === "correct" || q.kind === "structure") && answered && <button type="button" className="btn-ghost" onClick={() => setRule(q.topic.id)}>📐 Xem quy tắc: {q.topic.title_vi}</button>}
        {q.kind === "cloze" && answered && <button type="button" className="btn-ghost" onClick={() => setRule(q.card.grammar[0])}>📐 Ngữ pháp trong câu này</button>}
        {error && <p role="alert" className="text-sm text-rose-700">Chưa ghi được lỗi này vào Sổ lỗi. {error}</p>}
      </section>
      {answered && <button type="button" className="btn-primary min-h-14 text-lg" autoFocus onClick={next}>{index + 1 < questions.length ? "Câu tiếp" : "Xem kết quả"}</button>}
      {rule && <RuleSheet topicId={rule} onClose={() => setRule(null)} />}
    </div>
  );
}

type Of<K extends Question["kind"]> = Extract<Question, { kind: K }>;

const TASK = { cloze: "Chọn từ hợp nghĩa cả câu", structure: "Câu này dùng cấu trúc nào?", listen: "Nghe rồi chọn" } as const;

function Pick({ q, speech, onAnswer }: { q: Of<"cloze" | "structure" | "listen">; speech: ReturnType<typeof useSpeech>; onAnswer: (right: boolean) => void }) {
  const [chosen, setChosen] = useState<number | null>(null);
  const done = chosen !== null;
  function choose(i: number) {
    if (done) return;
    setChosen(i);
    onAnswer(i === q.answer);
  }
  // Digits choose an option, as they grade a flashcard.
  const pick = useRef(choose);
  useEffect(() => { pick.current = choose; });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const i = "1234".indexOf(e.key);
      if (i < 0 || i >= q.options.length || e.repeat || e.ctrlKey || e.metaKey || e.altKey || (e.target as HTMLElement).closest("input, select, textarea, dialog")) return;
      pick.current(i);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [q]);

  const listen = (text: string, label: string) => <button type="button" className="btn-ghost" disabled={!speech.supported} onClick={() => speech.speak(text)}>🔊 {label}</button>;
  return (
    <>
      <p className="text-sm font-semibold text-brand-700">{TASK[q.kind]}</p>
      {q.kind === "cloze" && (
        <div>
          <p lang="en" className="text-xl font-semibold">{q.parts.map((p, i) => (!p.target ? p.text : done ? <mark key={i} className="rounded-md bg-lemon px-1 text-amber-950">{p.text}</mark> : <span key={i} aria-label="chỗ trống" className="mx-0.5 inline-block w-20 border-b-4 border-dashed border-brand-400">&nbsp;</span>))}</p>
          <p className="mt-1 text-slate-700">{q.card.example_vi}</p>
        </div>
      )}
      {q.kind === "structure" && (
        <div>
          <p lang="en" className="text-xl font-semibold">{q.card.example}</p>
          {done && <p className="mt-1 text-slate-700">{q.card.example_vi}</p>}
        </div>
      )}
      {q.kind === "listen" && (
        <div className="space-y-3">
          <p className="text-lg font-semibold">{q.prompt}</p>
          {speech.supported ? listen(q.audio, "Nghe") : <p className="text-sm text-amber-800">Trình duyệt này không đọc được âm thanh. Từ cần nghe: <span lang="en">{q.audio}</span></p>}
        </div>
      )}
      <div className="grid gap-2 sm:grid-cols-2">
        {q.options.map((o, i) => <button key={i} type="button" lang={q.kind === "structure" ? "vi" : "en"} disabled={done} onClick={() => choose(i)} className={optionClass(done, i === q.answer, i === chosen)}>{o}</button>)}
      </div>
      {done && <Feedback right={chosen === q.answer} answer={`${q.options[q.answer]}.`}>{q.explain}</Feedback>}
      {done && q.kind !== "listen" && listen(q.card.example, "Nghe cả câu")}
    </>
  );
}

function Correct({ q, onAnswer }: { q: Of<"correct">; onAnswer: (right: boolean) => void }) {
  const [text, setText] = useState(q.wrong);
  const [state, setState] = useState<"write" | "compare" | "right" | "wrong">("write");
  function finish(right: boolean) {
    setState(right ? "right" : "wrong");
    onAnswer(right);
  }
  return (
    <>
      <p className="text-sm font-semibold text-brand-700">Câu này có một lỗi người Việt hay mắc. Sửa lại cho đúng.</p>
      <p lang="en" className="text-xl font-semibold">{q.wrong}</p>
      <form className="space-y-2" onSubmit={(e) => { e.preventDefault(); if (sameSentence(text, q.correct)) finish(true); else setState("compare"); }}>
        <textarea lang="en" className="input" rows={2} aria-label="Câu đã sửa" autoCapitalize="none" autoCorrect="off" spellCheck={false} maxLength={300} disabled={state !== "write"} value={text} onChange={(e) => setText(e.target.value)} />
        {state === "write" && <button className="btn-primary" disabled={!text.trim() || sameSentence(text, q.wrong)}>Kiểm tra</button>}
      </form>
      {state !== "write" && state !== "right" && (
        <div className="space-y-2 rounded-2xl bg-slate-50 p-3">
          <p>Câu mẫu: <strong lang="en" className="text-emerald-700">{q.correct}</strong></p>
          <DiffView diff={alignWords(q.correct, text)} />
        </div>
      )}
      {state === "compare" && (
        // There can be more than one good way to fix a sentence, so the learner decides.
        <div className="space-y-2">
          <p className="font-semibold">Câu của bạn khác câu mẫu. Bạn đã sửa đúng lỗi chính chưa?</p>
          <p className="text-sm text-slate-700">{q.explain}</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn-ghost" onClick={() => finish(true)}>Đã sửa đúng lỗi chính</button>
            <button type="button" className="btn-ghost" onClick={() => finish(false)}>Chưa, ghi vào Sổ lỗi</button>
          </div>
        </div>
      )}
      {state === "right" && <Feedback right answer="">{q.explain}</Feedback>}
      {state === "wrong" && <p role="status" className="rounded-2xl bg-rose-50 p-3 text-sm text-rose-900">{q.explain}</p>}
    </>
  );
}
