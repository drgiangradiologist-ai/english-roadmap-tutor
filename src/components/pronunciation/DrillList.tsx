"use client";
import { useState } from "react";
import { PASS_MARK } from "@/lib/curriculum/lesson-parts";
import type { PronDrill } from "@/lib/pronunciation/types";
import { Feedback, optionClass } from "../ui";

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
                {d.options.map((o, j) => <button key={j} type="button" disabled={chosen !== null} onClick={() => choose(i, j)} className={optionClass(chosen !== null, j === d.answer_index, j === chosen)}>{o}</button>)}
              </div>
              {chosen !== null && <Feedback right={chosen === d.answer_index} answer={`${d.options[d.answer_index]}.`}>{d.explain_vi}</Feedback>}
            </li>
          );
        })}
      </ol>
      {done && (
        <div role="status" className={`flex animate-pop flex-wrap items-center justify-between gap-3 rounded-2xl p-4 ${right / drills.length >= PASS_MARK ? "bg-mint" : "bg-lemon"}`}>
          <p className="font-bold">{right}/{drills.length} câu đúng. {right / drills.length >= PASS_MARK ? "Bài được ghi là “Đã nắm”." : "Cần đúng từ 70% để tính là đã nắm."}</p>
          <button type="button" className="btn-ghost" onClick={() => setAnswers(drills.map(() => null))}>Làm lại</button>
        </div>
      )}
    </div>
  );
}
