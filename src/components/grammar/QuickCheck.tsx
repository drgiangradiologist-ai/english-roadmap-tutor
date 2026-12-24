"use client";
import { useState } from "react";
import { isAnswered, isCorrect, rightAnswer, type QuickAnswer } from "@/lib/grammar/progress";
import type { GrammarLesson, GrammarProgressRow } from "@/lib/grammar/types";
import { postGrammar } from "./useGrammarProgress";

interface Result {
  row: GrammarProgressRow;
  score: number;
  passed: boolean;
  mistakes: number;
}

export function QuickCheck({ lesson, onSaved }: { lesson: GrammarLesson; onSaved: (row: GrammarProgressRow) => void }) {
  const qs = lesson.quickChecks;
  const [answers, setAnswers] = useState<QuickAnswer[]>(() => qs.map(() => null));
  const [checked, setChecked] = useState<boolean[]>(() => qs.map(() => false));
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState(false);
  const [saving, setSaving] = useState(false);

  async function submit(final: QuickAnswer[]) {
    setSaving(true);
    setError(false);
    const res = await postGrammar<Result>({ action: "quick_check", topicId: lesson.id, answers: final });
    setSaving(false);
    if (!res) return setError(true);
    setResult(res);
    onSaved(res.row);
  }

  function check(i: number, value: QuickAnswer) {
    if (checked[i] || !isAnswered(value)) return;
    const nextAnswers = answers.map((a, k) => (k === i ? value : a));
    const nextChecked = checked.map((c, k) => c || k === i);
    setAnswers(nextAnswers);
    setChecked(nextChecked);
    if (nextChecked.every(Boolean)) void submit(nextAnswers);
  }

  function restart() {
    setAnswers(qs.map(() => null));
    setChecked(qs.map(() => false));
    setResult(null);
    setError(false);
  }

  const doneCount = checked.filter(Boolean).length;
  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">Trả lời từng câu để xem giải thích ngay. Đã làm {doneCount}/{qs.length}.</p>
      <ol className="space-y-4">
        {qs.map((q, i) => {
          const right = checked[i] && isCorrect(q, answers[i]);
          const value = answers[i];
          return (
            <li key={i} className="space-y-2 rounded-2xl border-2 border-slate-200 p-3">
              <p className="font-semibold">{i + 1}. {q.prompt}</p>
              {q.type === "choice" ? (
                <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                  {q.options.map((o, j) => {
                    const style = !checked[i] ? "border-slate-200 bg-white hover:border-brand-400" : j === q.answerIndex ? "border-emerald-500 bg-emerald-50" : value === j ? "border-rose-400 bg-rose-50" : "border-slate-200 bg-white opacity-60";
                    return <button key={j} type="button" disabled={checked[i]} onClick={() => check(i, j)} className={`min-h-11 rounded-2xl border-2 px-4 py-2 text-left font-medium transition ${style}`}>{o}</button>;
                  })}
                </div>
              ) : (
                <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); check(i, value); }}>
                  <input className="input" aria-label={`Đáp án câu ${i + 1}`} autoCapitalize="none" autoCorrect="off" autoComplete="off" spellCheck={false} maxLength={200} placeholder={q.hint ?? "Điền vào chỗ trống"} disabled={checked[i]} value={typeof value === "string" ? value : ""} onChange={(e) => setAnswers((a) => a.map((x, k) => (k === i ? e.target.value : x)))} />
                  <button className="btn-ghost whitespace-nowrap" disabled={checked[i] || !isAnswered(value)}>Kiểm tra</button>
                </form>
              )}
              {checked[i] && (
                <p role="status" className={`animate-rise rounded-2xl p-3 text-sm ${right ? "bg-emerald-50 text-emerald-900" : "bg-rose-50 text-rose-900"}`}>
                  <strong>{right ? "✅ Đúng." : `❌ Chưa đúng. Đáp án: ${rightAnswer(q)}.`}</strong> {q.explanation}
                </p>
              )}
            </li>
          );
        })}
      </ol>
      {saving && <p className="text-sm text-slate-600">Đang lưu kết quả…</p>}
      {error && (
        <div role="alert" className="flex flex-wrap items-center gap-3 text-sm text-rose-700">
          <span>Chưa lưu được kết quả.</span>
          <button className="btn-ghost" onClick={() => void submit(answers)}>Lưu lại</button>
        </div>
      )}
      {result && (
        <div role="status" className={`flex animate-pop flex-wrap items-center justify-between gap-3 rounded-2xl p-4 ${result.passed ? "bg-mint" : "bg-lemon"}`}>
          <div>
            <p className="font-bold">{Math.round(result.score * qs.length)}/{qs.length} câu đúng. {result.passed ? "Bài được ghi là “Đã nắm”." : "Bài được ghi là “Đang ôn”."}</p>
            <p className="text-sm text-slate-700">{result.mistakes > 0 ? `Đã đưa ${result.mistakes} câu sai vào Sổ lỗi và thẻ ôn tập.` : "Không có câu nào sai."}{!result.passed && " Cần đúng từ 70% để tính là đã nắm."}</p>
          </div>
          <button className="btn-ghost" onClick={restart}>Làm lại</button>
        </div>
      )}
    </div>
  );
}
