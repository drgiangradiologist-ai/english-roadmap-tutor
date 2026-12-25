"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { chunksOf, stripMarks, type Layers } from "@/lib/pronunciation/marks";
import type { PronExample } from "@/lib/pronunciation/types";
import { AnnotatedText } from "./AnnotatedText";
import { IpaLines } from "./ExampleCard";
import { useRecorder } from "./useRecorder";

interface Props {
  items: PronExample[];
  layers: Layers;
  rate: number;
  speak: (text: string, onDone?: () => void) => void;
  stop: () => void;
  canSpeak: boolean;
}

/** Time to repeat a thought group: grows with its length and with slower speed. */
const gapFor = (text: string, rate: number) => (900 + text.length * 75) / rate;

/** Listen in thought groups with a gap to repeat after each one, then record and compare. */
export function ShadowingPanel({ items, layers, rate, speak, stop, canSpeak }: Props) {
  const [index, setIndex] = useState(0);
  /** Chunk being read or repeated; null when idle. */
  const [step, setStep] = useState<{ chunk: number; phase: "listen" | "repeat" } | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const recorder = useRecorder();
  const item = items[index];
  const chunks = chunksOf(item.stress_or_linking_mark);

  const halt = useCallback(() => {
    window.clearTimeout(timer.current);
    stop();
    setStep(null);
  }, [stop]);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  function run(chunk: number) {
    if (chunk >= chunks.length) return setStep(null);
    const text = stripMarks(chunks[chunk]);
    setStep({ chunk, phase: "listen" });
    speak(text, () => {
      setStep({ chunk, phase: "repeat" });
      timer.current = window.setTimeout(() => run(chunk + 1), gapFor(text, rate));
    });
  }
  function choose(i: number) {
    halt();
    recorder.clear();
    setIndex(i);
  }

  const recording = recorder.state === "recording";
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className="btn-ghost" disabled={index === 0 || recording} onClick={() => choose(index - 1)}>← Trước</button>
        <span className="text-sm font-semibold text-slate-600">Câu {index + 1}/{items.length}</span>
        <button type="button" className="btn-ghost" disabled={index === items.length - 1 || recording} onClick={() => choose(index + 1)}>Sau →</button>
      </div>
      <div className="space-y-3 rounded-2xl bg-brand-50 p-4">
        <p className="flex flex-wrap items-center gap-x-1 gap-y-2 text-xl font-medium">
          {chunks.map((c, i) => (
            <span key={i} className={`rounded-xl px-1.5 py-1 transition ${step?.chunk === i ? (step.phase === "listen" ? "bg-lemon ring-2 ring-amber-300" : "bg-mint ring-2 ring-emerald-500") : ""}`}>
              <AnnotatedText mark={c} layers={layers} />
              {layers.intonation && i < chunks.length - 1 && <span aria-hidden className="ml-2 font-bold text-rose-700">|</span>}
            </span>
          ))}
        </p>
        <p className="text-sm text-slate-600">{item.meaning_vi}</p>
        {layers.ipa && <IpaLines example={item} />}
        <p role="status" className="min-h-6 text-sm font-semibold text-brand-700">{step ? (step.phase === "listen" ? "🔊 Nghe…" : "🗣️ Lặp lại ngay bây giờ") : ""}</p>
        <div className="flex flex-wrap gap-2">
          {step ? <button type="button" className="btn-primary" onClick={halt}>⏹ Dừng</button> : <button type="button" className="btn-primary" disabled={!canSpeak || recording} onClick={() => run(0)}>▶ Nghe từng cụm và lặp lại</button>}
          <button type="button" className="btn-ghost" disabled={!canSpeak || recording} onClick={() => { halt(); speak(item.tts_text ?? item.word_or_phrase); }}>🔊 Cả câu</button>
          {recording ? (
            <button type="button" className="btn-primary bg-rose-600 hover:bg-rose-700" onClick={recorder.stop}>⏹ Dừng ghi</button>
          ) : (
            <button type="button" className="btn-ghost" disabled={recorder.state === "asking"} onClick={() => { halt(); void recorder.start(); }}>🎙 Ghi âm giọng tôi</button>
          )}
        </div>
        {recorder.url && (
          <div className="space-y-1">
            <p className="text-sm font-semibold">Bản ghi của bạn (nghe xen kẽ với mẫu):</p>
            <audio controls src={recorder.url} className="w-full" />
          </div>
        )}
        {recorder.state === "error" && <p role="alert" className="text-sm text-rose-700">Không dùng được micro. Hãy cấp quyền micro cho trang, hoặc luyện theo mà không ghi âm.</p>}
        <p className="text-sm text-slate-600">🔒 Bản ghi chỉ nằm trong trang này và mất khi bạn đổi câu hoặc rời bài.</p>
      </div>
    </div>
  );
}
