"use client";
import { useState } from "react";
import type { WritingCheck } from "@/lib/ai/mock";
import type { WritingFeedback } from "@/lib/ai/schemas";
import { CorrectionList } from "./CorrectionList";

const CRITERIA_VI: Record<keyof WritingFeedback["scores"], string> = {
  task_achievement: "Hoàn thành yêu cầu",
  coherence: "Mạch lạc",
  vocabulary: "Từ vựng",
  grammar: "Ngữ pháp",
};

export function WritingCoach({ lessonId, task, onScore }: { lessonId: string; task: { prompt: string; min_words: number; criteria: string[] }; onScore?: (score: number) => void }) {
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<WritingFeedback | null>(null);
  const [check, setCheck] = useState<WritingCheck | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [view, setView] = useState<"natural" | "formal">("natural");
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  async function submit() {
    setBusy(true);
    setMessage(null);
    try {
      const res = await fetch("/api/writing", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ lessonId, text }) });
      const json = await res.json();
      if (res.status === 422) setMessage(json.message);
      else if (res.status === 429) setMessage(`Bạn đã dùng hết lượt chấm tạm thời. Thử lại sau ${json.retryAfterSeconds ?? 60} giây.`);
      else if (json.fallback) setMessage(json.message);
      else {
        // AI mode returns rubric feedback + rewrites; demo/mock mode returns a form checklist only.
        setFeedback(json.feedback ?? null);
        setCheck(json.check ?? null);
        onScore?.(json.score);
      }
    } catch {
      setMessage("Mất kết nối, bài viết vẫn còn trong khung — hãy gửi lại.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="card space-y-3">
      <h3 className="font-semibold">Writing Coach</h3>
      <p className="text-sm">{task.prompt}</p>
      <ul className="flex flex-wrap gap-1">{task.criteria.map((c) => <li key={c} className="chip bg-slate-100 text-slate-600">{c}</li>)}</ul>
      <textarea className="input min-h-40" value={text} onChange={(e) => setText(e.target.value)} maxLength={4000} placeholder="Tự viết trước — Coach chỉ chấm và gợi ý sau khi bạn đã thử." />
      <div className="flex items-center justify-between text-sm">
        <span className={words < task.min_words ? "text-slate-600" : "text-green-700"}>{words}/{task.min_words} từ</span>
        <button className="btn-primary" disabled={busy || words === 0} onClick={submit}>{busy ? "Đang chấm…" : "Chấm bài"}</button>
      </div>
      {message && <p className="rounded-xl bg-amber-50 p-2 text-sm text-amber-900">{message}</p>}
      {check && (
        <div className="space-y-3">
          <ul className="space-y-1.5">
            {check.checklist.map((c) => (
              <li key={c.id} className={`flex items-start gap-2 rounded-2xl p-2 text-sm ${c.ok ? "bg-green-50 text-green-900" : "bg-rose-50 text-rose-900"}`}>
                <span aria-hidden>{c.ok ? "✅" : "⬜"}</span>
                <span><strong>{c.label}</strong> · {c.detail}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm text-slate-700">{check.summary}</p>
          <CorrectionList corrections={check.corrections} />
          <p className="rounded-xl border border-brand-100 p-2 text-sm"><strong>Việc tiếp theo:</strong> {check.next_task.instruction}</p>
          {check.corrections.length > 0 && <p className="text-sm text-slate-600">Các lỗi trên đã được lưu vào Sổ lỗi và sẽ quay lại trong phần Ôn tập.</p>}
        </div>
      )}
      {feedback && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {(Object.keys(CRITERIA_VI) as (keyof WritingFeedback["scores"])[]).map((k) => (
              <div key={k} className="rounded-2xl bg-brand-50/60 p-2 text-sm">
                <p className="text-slate-600">{CRITERIA_VI[k]}</p>
                <p className="text-lg font-semibold">{feedback.scores[k]}/5</p>
              </div>
            ))}
          </div>
          <p className="text-sm">{feedback.summary}</p>
          <CorrectionList corrections={feedback.corrections} />
          <div className="space-y-2">
            <div className="flex gap-1 text-sm">
              <button className={view === "natural" ? "btn-primary px-2 py-1" : "btn-ghost px-2 py-1"} onClick={() => setView("natural")}>Bản tự nhiên</button>
              <button className={view === "formal" ? "btn-primary px-2 py-1" : "btn-ghost px-2 py-1"} onClick={() => setView("formal")}>Bản trang trọng</button>
            </div>
            <p className="whitespace-pre-wrap rounded-2xl border border-slate-200 p-3 text-sm">{view === "natural" ? feedback.rewrite_natural : feedback.rewrite_formal}</p>
          </div>
          <p className="rounded-xl border border-brand-100 p-2 text-sm"><strong>Việc tiếp theo:</strong> {feedback.next_task.instruction}</p>
          <p className="text-sm text-slate-600">Các lỗi trên đã được lưu vào Sổ lỗi và sẽ quay lại trong phần Ôn tập.</p>
        </div>
      )}
    </section>
  );
}
