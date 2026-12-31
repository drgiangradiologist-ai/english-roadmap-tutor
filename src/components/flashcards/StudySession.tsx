"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Accent } from "@/lib/curriculum/types";
import { gradeCurrent, isFinished, isLocked, move, shuffleRest, startSession, type SessionEntry } from "@/lib/flashcards/session";
import { toDay, type CardGrade, type CardProgress, type ProgressMap } from "@/lib/flashcards/srs";
import { GROUP_CONFIG, type VocabCard } from "@/lib/flashcards/types";
import { Flashcard } from "./Flashcard";
import { Picture } from "./Picture";
import { Scenery } from "./Scenery";
import { useSpeech } from "../audio/useSpeech";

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
  // Braces matter: newer Chrome returns a Promise here, and React would call it as a cleanup function.
  useEffect(() => { root.current?.scrollIntoView(); }, []);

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
      <div data-tone="lilac">
        <Scenery tone="lilac" />
        <div className="toy-card mx-auto flex max-w-xl animate-pop flex-col items-center gap-3 p-6 text-center">
          <Picture emoji="🏆" className="h-32 w-32" />
          <h1 className="text-3xl font-extrabold">Giỏi lắm! Xong phiên học rồi</h1>
          <p role="status" className="text-lg text-slate-700">
            Bạn đã thuộc {ids.length} thẻ{relearned > 0 && `, trong đó ${relearned} thẻ phải ôn lại trong phiên`}. Lịch ôn kế tiếp đã được lưu.
          </p>
          <button className="toy-btn tone-fill" onClick={onExit}>Về màn hình tổng quan</button>
        </div>
      </div>
    );
  }
  if (!card) return null;

  const keepFocus = (e: React.MouseEvent) => e.preventDefault();
  const total = session.entries.length;
  const tone = GROUP_CONFIG[card.group].tone;
  const prev = () => goTo(move(session, -1));
  const next = () => goTo(move(session, 1));
  const atEnd = session.index >= total - 1;
  const side = "toy-btn hidden h-20 w-20 shrink-0 flex-col gap-0 bg-white px-0 text-sm text-slate-900 md:inline-flex";
  return (
    <div ref={root} data-tone={tone} className="mx-auto max-w-4xl scroll-mt-20 space-y-4">
      <Scenery tone={tone} />
      <h1 className="sr-only">{title}</h1>
      <div className="flex items-center gap-3">
        <button className="toy-btn bg-white px-4 text-slate-900" aria-label="Về tổng quan" onClick={onExit}>←<span className="hidden sm:inline">Tổng quan</span></button>
        <div className="min-w-0 flex-1">
          <p className="text-center text-lg leading-tight font-extrabold tabular-nums">{session.index + 1} / {total}</p>
          <ProgressDots entries={session.entries} index={session.index} />
        </div>
        <button className="toy-btn bg-white px-4 text-slate-900" onMouseDown={keepFocus} onClick={() => setSession((s) => shuffleRest(s))} aria-label="Xáo trộn các thẻ còn lại" title="Xáo trộn các thẻ còn lại">🔀<span className="hidden sm:inline">Xáo trộn</span></button>
      </div>

      <div className="flex items-center gap-5">
        <button className={side} disabled={session.index === 0} onMouseDown={keepFocus} onClick={prev}><span aria-hidden className="text-2xl leading-none">‹</span>Trước</button>
        <div ref={stage} tabIndex={-1} aria-label={`Thẻ ${session.index + 1} trên ${total}`} role="group" className="min-w-0 flex-1 rounded-4xl outline-none">
          <Flashcard key={`${session.index}-${entry.id}`} card={card} flipped={flipped} onFlip={flip} accent={accent} onAccent={onAccent} onSpeak={speak} canSpeak={supported} />
        </div>
        <button className={side} disabled={atEnd} onMouseDown={keepFocus} onClick={next}><span aria-hidden className="text-2xl leading-none">›</span>Sau</button>
      </div>

      {!supported && <p role="alert" className="rounded-2xl bg-white p-3 text-center text-sm text-rose-700">Trình duyệt này không hỗ trợ đọc phát âm. Hãy thử Chrome, Edge hoặc Safari.</p>}
      {missingVoice && <p className="rounded-2xl bg-white p-3 text-center text-sm text-slate-700">Máy chưa cài giọng {accent === "AmE" ? "en-US" : "en-GB"}, nên giọng đọc có thể không đúng vùng bạn chọn.</p>}

      {/* On phones the two answers stay in reach above the tab bar, however tall the card is. */}
      <div className="sticky bottom-[calc(5.25rem+env(safe-area-inset-bottom))] z-10 mx-auto grid max-w-xl grid-cols-2 gap-3 md:static">
        <button disabled={locked} aria-pressed={entry.grade === "again"} onMouseDown={keepFocus} onClick={() => grade("again")} className="toy-btn min-h-14 border-3 border-amber-600 bg-amber-100 px-2 text-lg whitespace-nowrap text-amber-950 aria-pressed:ring-4 aria-pressed:ring-amber-300"><span aria-hidden>↺</span>Cần ôn lại</button>
        <button disabled={locked} aria-pressed={entry.grade === "known"} onMouseDown={keepFocus} onClick={() => grade("known")} className="toy-btn min-h-14 border-3 border-[#1c7a3c] bg-[#1c7a3c] px-2 text-lg whitespace-nowrap text-white aria-pressed:ring-4 aria-pressed:ring-emerald-300"><span aria-hidden>✓</span>Đã thuộc</button>
      </div>
      <div className="flex items-center justify-center gap-3">
        <button className="toy-btn flex-1 bg-white px-3 text-slate-900 md:hidden" disabled={session.index === 0} onMouseDown={keepFocus} onClick={prev}>‹ Trước</button>
        <button className="toy-btn tone-fill px-4 whitespace-nowrap" onMouseDown={keepFocus} onClick={flip}><span aria-hidden>↻</span>Lật thẻ</button>
        <button className="toy-btn flex-1 bg-white px-3 text-slate-900 md:hidden" disabled={atEnd} onMouseDown={keepFocus} onClick={next}>Sau ›</button>
      </div>
      <p className="mx-auto hidden w-fit rounded-full bg-white/80 px-4 py-1 text-center text-sm text-slate-800 md:block">Phím tắt: Space hoặc Enter lật thẻ · 1 hoặc ← cần ôn lại · 2 hoặc → đã thuộc · A nghe phát âm</p>
    </div>
  );
}

const DOT = { known: "bg-[#1c7a3c] dark:bg-emerald-500", again: "bg-[#ffa726]", open: "bg-white" } as const;

/** One segment per card; long decks use a plain bar, where segments would be too thin to see. */
function ProgressDots({ entries, index }: { entries: SessionEntry[]; index: number }) {
  if (entries.length > 20) {
    return <div className="mt-1 h-3 overflow-hidden rounded-full bg-white"><div className="h-full rounded-full bg-[#1c7a3c] transition-all duration-500" style={{ width: `${(entries.filter((e) => e.grade).length / entries.length) * 100}%` }} /></div>;
  }
  return (
    <div aria-hidden className="mt-1 flex gap-1">
      {entries.map((e, i) => <i key={i} className={`h-3 flex-1 rounded-full transition-colors ${DOT[e.grade ?? "open"]} ${i === index ? "ring-3 ring-slate-900" : ""}`} />)}
    </div>
  );
}
