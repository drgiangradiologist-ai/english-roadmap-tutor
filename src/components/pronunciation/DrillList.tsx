"use client";
import { useState } from "react";
import { PASS_SCORE } from "@/lib/pronunciation/storage";
import type { PronDrill } from "@/lib/pronunciation/types";

export function DrillList({ drills, onSpeak, canSpeak, onScore }: { drills: PronDrill[]; onSpeak: (t: string) => void; canSpeak: boolean; onScore: (score: number) => void }) {
  const [answers, setAnswers] = useState<(number | null)[]>(() => drills.map(() => null));
  const right = drills.filter((d, i) => answers[i] === d.answer_index).length;
  const done = answers.every((a) => a !== null);

  function choose(i: number, option: number) {
    if (answers[i] !== null) return;
    const next = answers.map((a, k) => (k === i ? option : a));
    setAnswers(next);
    if (next.every((a) => a !== null)) onScore(drills.filter((d, k) => next[k] === d.answer_index).length / drills.length);
  }

  return (
    <div className="space-y-4">
      <ol className="space-y-3">
        {drills.map((d, i) => {
          const chosen = answers[i];
          return (
            <li key={d.id} className="space-y-2 rounded-2xl border-2 border-slate-200 p-3">
              <p className="font-semibold">{i + 1}. {d.prompt_vi}</p>
              {d.audio_text && (canSpeak ? <button type="button" className="btn-ghost" onClick={() => onSpeak(d.audio_text!)}>🔊 Nghe</button> : <p className="text-sm text-amber-800">Trình duyệt này không đọc được âm thanh. Từ cần nghe: <span lang="en">{d.audio_text}</span></p>)}
              <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                {d.options.map((o, j) => {
                  const style = chosen === null ? "border-slate-200 bg-white hover:border-brand-400" : j === d.answer_index ? "border-emerald-500 bg-emerald-50" : j === chosen ? "border-rose-400 bg-rose-50" : "border-slate-200 bg-white opacity-60";
                  return <button key={j} type="button" disabled={chosen !== null} onClick={() => choose(i, j)} className={`min-h-11 rounded-2xl border-2 px-4 py-2 text-left font-medium transition ${style}`}>{o}</button>;
                })}
              </div>
              {chosen !== null && (
                <p role="status" className={`animate-rise rounded-2xl p-3 text-sm ${chosen === d.answer_index ? "bg-emerald-50 text-emerald-900" : "bg-rose-50 text-rose-900"}`}>
                  <strong>{chosen === d.answer_index ? "✅ Đúng." : `❌ Chưa đúng. Đáp án: ${d.options[d.answer_index]}.`}</strong> {d.explain_vi}
                </p>
              )}
            </li>
          );
        })}
      </ol>
      {done && (
        <div role="status" className={`flex animate-pop flex-wrap items-center justify-between gap-3 rounded-2xl p-4 ${right / drills.length >= PASS_SCORE ? "bg-mint" : "bg-lemon"}`}>
          <p className="font-bold">{right}/{drills.length} câu đúng. {right / drills.length >= PASS_SCORE ? "Bài được ghi là “Đã nắm”." : "Cần đúng từ 70% để tính là đã nắm."}</p>
          <button type="button" className="btn-ghost" onClick={() => setAnswers(drills.map(() => null))}>Làm lại</button>
        </div>
      )}
    </div>
  );
}
