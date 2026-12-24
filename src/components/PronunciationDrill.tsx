"use client";
import { useEffect, useState } from "react";
import { isOpenPrompt } from "@/lib/curriculum/lesson-parts";
import type { PronunciationFeedback } from "@/lib/ai/schemas";
import type { DiffOp } from "@/lib/curriculum/text-diff";
import { playTts, type Accent } from "./AudioButton";
import { DiffView } from "./DiffView";
import { useSpeechRecognition } from "./useSpeechRecognition";

const SPEEDS = [0.6, 0.75, 0.9, 1.0];

interface Result {
  accuracy: number;
  diff: DiffOp[];
  feedback?: PronunciationFeedback;
  message?: string;
}

export function PronunciationDrill({ target, lessonId, accent, compact = false, onScore, onMicUnavailable }: { target: string; lessonId: string | null; accent: Accent; compact?: boolean; onScore?: (accuracy: number) => void; onMicUnavailable?: () => void }) {
  const [speed, setSpeed] = useState(0.9);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const sr = useSpeechRecognition(accent === "BrE" ? "en-GB" : "en-US");
  // Open prompts (fill-in, "Tell me…", "Paraphrase: …") are answered in the tutor, not scored for pronunciation.
  const isPlaceholder = isOpenPrompt(target);
  const unavailable = sr.ready && (!sr.supported || sr.micDenied);
  useEffect(() => {
    if (unavailable && !isPlaceholder) onMicUnavailable?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unavailable, isPlaceholder]);

  async function check(transcript: string) {
    setBusy(true);
    try {
      const res = await fetch("/api/pronunciation", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ lessonId, target, transcript, confidence: sr.confidence }),
      });
      if (res.status === 429) {
        setResult({ accuracy: 0, diff: [], message: "Bạn đang luyện hơi nhanh — nghỉ 1 phút rồi thử lại nhé." });
        return;
      }
      const json = (await res.json()) as Result;
      setResult(json);
      if (json.diff.length > 0) onScore?.(json.accuracy);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={`space-y-2 rounded-2xl border border-slate-200 ${compact ? "p-3" : "p-4"}`}>
      <p className={compact ? "text-sm font-medium" : "text-lg font-medium"}>{target}</p>
      {isPlaceholder ? (
        <p className="text-sm text-slate-600">Câu mở — hãy trả lời trong khung AI Tutor (chế độ Đóng vai) thay vì chấm phát âm.</p>
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <button className="btn-ghost px-2 py-1" onClick={() => playTts(target, accent, speed)}>🔊 Nghe mẫu</button>
            <span className="text-slate-600">Tốc độ shadowing:</span>
            {SPEEDS.map((s) => (
              <button key={s} onClick={() => setSpeed(s)} className={`rounded px-2 py-0.5 ${speed === s ? "bg-brand-600 text-white" : "bg-slate-100"}`}>{s}×</button>
            ))}
          </div>
          {sr.supported ? (
            <div className="flex flex-wrap items-center gap-2">
              {sr.listening ? (
                <button className="btn-primary bg-rose-600 hover:bg-rose-700" onClick={sr.stop}>⏹ Dừng</button>
              ) : (
                <button className="btn-primary" onClick={sr.start} disabled={busy}>🎙 Nói</button>
              )}
              {sr.transcript && !sr.listening && (
                <button className="btn-ghost" disabled={busy} onClick={() => check(sr.transcript)}>{busy ? "Đang so khớp…" : "Kiểm tra độ nhận diện"}</button>
              )}
              {sr.transcript && <span className="text-sm text-slate-600">Máy nghe được: “{sr.transcript}”</span>}
            </div>
          ) : (
            <p className="text-sm text-amber-800">Trình duyệt này chưa hỗ trợ nhận diện giọng nói (hãy dùng Chrome hoặc Edge). Bạn vẫn có thể nghe mẫu và nói theo.</p>
          )}
          {sr.error && <p className="text-sm text-rose-700">{sr.error}</p>}
          {result && (
            <div className="space-y-2 rounded-xl bg-brand-50/60 p-2">
              {result.diff.length > 0 && <DiffView diff={result.diff} />}
              {result.diff.length > 0 && <p className="text-sm text-slate-600">Máy nhận ra đúng {Math.round(result.accuracy * 100)}% số từ. Đây là độ nhận diện của trình duyệt, không phải điểm phát âm của giáo viên.</p>}
              {result.feedback && (
                <>
                  <p className="text-sm">{result.feedback.summary}</p>
                  <ul className="space-y-1 text-sm">
                    {result.feedback.issues.map((i, k) => (
                      <li key={k}><strong>{i.word}</strong>{i.heard_as && <> (nghe thành “{i.heard_as}”)</>}: {i.tip}</li>
                    ))}
                  </ul>
                  <p className="text-sm"><strong>Việc tiếp theo:</strong> {result.feedback.next_task.instruction}</p>
                </>
              )}
              {result.message && <p className="text-sm text-amber-800">{result.message}</p>}
            </div>
          )}
        </>
      )}
    </div>
  );
}
