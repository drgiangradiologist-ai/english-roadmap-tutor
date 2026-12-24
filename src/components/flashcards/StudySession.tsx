"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Accent } from "@/lib/curriculum/types";
import { gradeCurrent, isFinished, isLocked, move, shuffleRest, startSession } from "@/lib/flashcards/session";
import { toDay, type CardGrade, type CardProgress, type ProgressMap } from "@/lib/flashcards/srs";
import type { VocabCard } from "@/lib/flashcards/types";
import { Flashcard } from "./Flashcard";
import { useSpeech } from "./useSpeech";

export interface StudySessionProps {
  title: string;
  /** Read once, when the session starts. */
  deck: VocabCard[];
  progress: ProgressMap;
  accent: Accent;
  onAccent: (a: Accent) => void;
  onGrade: (card: CardProgress) => void;
  onExit: () => void;
}

export function StudySession({ title, deck, progress, accent, onAccent, onGrade, onExit }: StudySessionProps) {
  const [session, setSession] = useState(() => startSession(deck.map((c) => c.id)));
  const [flipped, setFlipped] = useState(false);
  const { speak, stop, supported, missingVoice } = useSpeech(accent);
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  // Start with the card right under the header, so it fits a small phone together with the answer buttons.
  useEffect(() => root.current?.scrollIntoView(), []);

  const finished = isFinished(session);
  const entry = session.entries[session.index];
  const card = entry && deck.find((c) => c.id === entry.id);
  const locked = isLocked(session);

  const goTo = useCallback(
    (next: typeof session) => {
      stop();
      setSession(next);
      setFlipped(false);
    },
    [stop],
  );
  const flip = useCallback(() => {
    setFlipped((f) => !f);
    // The side that turns away becomes inert and would drop keyboard focus.
    stage.current?.focus({ preventScroll: true });
  }, []);
  const grade = useCallback(
    (g: CardGrade) => {
      if (finished || locked) return;
      const r = gradeCurrent(session, progress, g, toDay(new Date()));
      if (r.card) onGrade(r.card);
      goTo(r.session);
    },
    [finished, locked, session, progress, onGrade, goTo],
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!card || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement;
      if (target.closest("input, select, textarea")) return;
      const run = (fn: () => void) => {
        e.preventDefault();
        fn();
      };
      if (e.key === " " || e.key === "Enter") {
        // A focused button or link keeps its own Space and Enter.
        if (!target.closest("button, a")) run(flip);
      } else if (e.key === "1" || e.key === "ArrowLeft") run(() => grade("again"));
      else if (e.key === "2" || e.key === "ArrowRight") run(() => grade("known"));
      else if (e.key.toLowerCase() === "a") run(() => speak(card.word));
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [card, flip, grade, speak]);

  if (finished) {
    const ids = [...new Set(session.entries.map((e) => e.id))];
    const relearned = ids.filter((id) => session.entries.some((e) => e.id === id && e.grade === "again")).length;
    return (
      <div className="card mx-auto max-w-xl animate-pop space-y-3 text-center">
        <p aria-hidden className="text-5xl">🎉</p>
        <h1 className="text-2xl font-extrabold">Xong phiên học!</h1>
        <p role="status" className="text-slate-700">
          Bạn đã thuộc {ids.length} thẻ{relearned > 0 && `, trong đó ${relearned} thẻ phải ôn lại trong phiên`}. Lịch ôn kế tiếp đã được lưu.
        </p>
        <button className="btn-primary" onClick={onExit}>Về màn hình tổng quan</button>
      </div>
    );
  }
  if (!card) return null;

  const keepFocus = (e: React.MouseEvent) => e.preventDefault();
  const total = session.entries.length;
  return (
    <div ref={root} className="mx-auto max-w-xl scroll-mt-20 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <button className="btn-ghost px-4 py-1.5 text-sm" aria-label="Về tổng quan" onClick={onExit}>←<span className="hidden sm:inline">Tổng quan</span></button>
        <h1 className="truncate text-base font-bold">{title}</h1>
        <button className="btn-ghost px-4 py-1.5 text-sm" onMouseDown={keepFocus} onClick={() => setSession((s) => shuffleRest(s))} aria-label="Xáo trộn các thẻ còn lại" title="Xáo trộn các thẻ còn lại">🔀<span className="hidden sm:inline">Xáo trộn</span></button>
      </div>

      <div ref={stage} tabIndex={-1} aria-label={`Thẻ ${session.index + 1} trên ${total}`} role="group" className="rounded-3xl outline-none">
        <Flashcard key={`${session.index}-${entry.id}`} card={card} flipped={flipped} onFlip={flip} accent={accent} onAccent={onAccent} onSpeak={speak} canSpeak={supported} />
      </div>

      {!supported && <p role="alert" className="text-center text-sm text-rose-700">Trình duyệt này không hỗ trợ đọc phát âm. Hãy thử Chrome, Edge hoặc Safari.</p>}
      {missingVoice && <p className="text-center text-sm text-slate-600">Máy chưa cài giọng {accent === "AmE" ? "en-US" : "en-GB"}, nên giọng đọc có thể không đúng vùng bạn chọn.</p>}

      {/* On phones the two answers stay in reach above the tab bar, however tall the card is. */}
      <div className="sticky bottom-[calc(5rem+env(safe-area-inset-bottom))] z-10 grid grid-cols-2 gap-3 md:static">
        <button disabled={locked} onMouseDown={keepFocus} onClick={() => grade("again")} className="btn min-h-13 whitespace-nowrap px-2 bg-amber-100 text-amber-950 shadow-md hover:brightness-95">↺ Cần ôn lại</button>
        <button disabled={locked} onMouseDown={keepFocus} onClick={() => grade("known")} className="btn-primary min-h-13 whitespace-nowrap px-2">✓ Đã thuộc</button>
      </div>
      <div className="flex items-center justify-between gap-2">
        <button className="btn-ghost px-4 py-1.5 text-sm" disabled={session.index === 0} onMouseDown={keepFocus} onClick={() => goTo(move(session, -1))}>‹ Trước</button>
        <span className="text-center">
          <span className="block font-bold tabular-nums">{session.index + 1} / {total}</span>
          {entry.grade && <span className="text-sm text-slate-600">Đã chọn: {entry.grade === "known" ? "Đã thuộc" : "Cần ôn lại"}</span>}
        </span>
        <button className="btn-ghost px-4 py-1.5 text-sm" disabled={session.index >= total - 1} onMouseDown={keepFocus} onClick={() => goTo(move(session, 1))}>Sau ›</button>
      </div>
      <div className="h-2 rounded-full bg-brand-100"><div className="h-2 rounded-full bg-brand-500 transition-all duration-500" style={{ width: `${(session.entries.filter((e) => e.grade).length / total) * 100}%` }} /></div>
      <p className="hidden text-center text-sm text-slate-600 md:block">Phím tắt: Space hoặc Enter lật thẻ · 1 hoặc ← cần ôn lại · 2 hoặc → đã thuộc · A nghe phát âm</p>
    </div>
  );
}
