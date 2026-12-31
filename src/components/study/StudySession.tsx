"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Accent } from "@/lib/curriculum/types";
import { gradeCurrent, isFinished, isLocked, move, shuffleRest, startSession, type SessionEntry } from "@/lib/flashcards/session";
import { applyGrade, daysBetween, toDay, type CardProgress, type Day, type ProgressMap } from "@/lib/flashcards/srs";
import type { StudyItem } from "@/lib/srs/queue";
import { GRADES, reviewCard, type ReviewGrade } from "@/lib/srs/sm2";
import { useSpeech } from "../audio/useSpeech";
import { facesOf } from "./faces";
import { FlipCard } from "./FlipCard";
import { RuleSheet } from "./RuleSheet";
import { useFocusMode } from "./useFocusMode";

const GRADE: Record<ReviewGrade, { label: string; cls: string; dot: string }> = {
  again: { label: "Quên", cls: "bg-[#b3261e]", dot: "bg-[#d9534a]" },
  hard: { label: "Khó", cls: "bg-[#8a4600]", dot: "bg-[#e39a3b]" },
  good: { label: "Nhớ", cls: "bg-[#1c6b36]", dot: "bg-[#2f9e57]" },
  easy: { label: "Dễ", cls: "bg-[#0a5890]", dot: "bg-[#3c94d1]" },
};
const gap = (days: number) => (days <= 0 ? "lát nữa" : days < 31 ? `${days} ngày` : `${Math.round(days / 30)} tháng`);

export interface StudySessionProps {
  title: string;
  /** Read once, when the session starts. */
  items: StudyItem[];
  /** Saved progress of the B2 and pronunciation cards. */
  progress: ProgressMap;
  accent: Accent;
  onAccent: (a: Accent) => void;
  rate?: number;
  /** Saves an answer. `next` is null for server cards, whose schedule the server works out. Resolves to a message when saving failed. */
  onGrade: (item: StudyItem, grade: ReviewGrade, next: CardProgress | null) => void | Promise<string | null>;
  onExit: () => void;
  /** Cards left for another round. */
  more?: { count: number; onMore: () => void };
}

/** One study session for every kind of card: recall, flip, then grade. Cards answered "Quên" come back before the end. */
export function StudySession({ title, items, progress, accent, onAccent, rate, onGrade, onExit, more }: StudySessionProps) {
  const [session, setSession] = useState(() => startSession(items.map((c) => c.id)));
  const [flipped, setFlipped] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rule, setRule] = useState<string | null>(null);
  const [focus, toggleFocus] = useFocusMode();
  const { speak, stop, supported, missingVoice } = useSpeech(accent, rate);
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  // Braces matter: newer Chrome returns a Promise here, and React would call it as a cleanup function.
  useEffect(() => { root.current?.scrollIntoView(); }, []);

  const today = toDay(new Date());
  const finished = isFinished(session);
  const entry = session.entries[session.index];
  const item = entry && items.find((c) => c.id === entry.id);
  // A server card is scheduled by its first answer; seeing it again in this session is practice only.
  const scheduled = item?.kind === "srs" && session.entries.some((e) => e.id === item.id && e.grade);
  const locked = isLocked(session) || (item?.kind === "srs" && !!entry.grade);

  const goTo = useCallback(
    (next: typeof session) => {
      stop();
      setError(null);
      setFlipped(false);
      setSession(next);
      // The next card is read from the top, also on a phone where the last one was scrolled.
      root.current?.scrollIntoView();
    },
    [stop],
  );
  const flip = useCallback(() => {
    setFlipped((f) => !f);
    // The side that turns away becomes inert and would drop keyboard focus.
    stage.current?.focus({ preventScroll: true });
  }, []);
  const grade = useCallback(
    async (g: ReviewGrade) => {
      if (!item || locked || saving) return;
      const r = gradeCurrent(session, progress, g, toDay(new Date()));
      if (r.card && !scheduled) {
        const result = onGrade(item, g, item.kind === "srs" ? null : r.card);
        if (result instanceof Promise) {
          setSaving(true);
          const message = await result;
          setSaving(false);
          if (message) return setError(message);
        }
      }
      goTo(r.session);
    },
    [item, locked, saving, scheduled, session, progress, onGrade, goTo],
  );

  const say = useCallback(
    (text: string, as?: Accent) => {
      speak(text, undefined, as);
      if (as) onAccent(as);
    },
    [speak, onAccent],
  );
  const faces = item && facesOf(item, { accent, canSpeak: supported, onSpeak: say, onRule: setRule });
  const spoken = faces?.say[flipped ? "back" : "front"] ?? null;

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (rule || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement;
      if (target.closest("input, select, textarea, dialog")) return;
      const run = (fn: () => void) => {
        e.preventDefault();
        fn();
      };
      if (e.key === "Escape") return run(onExit);
      if (!item) return;
      const n = GRADES["1234".indexOf(e.key)];
      if (e.key === " " || e.key === "Enter") {
        // A focused button or link keeps its own Space and Enter.
        if (!target.closest("button, a")) run(flip);
      } else if (n) {
        if (flipped) run(() => void grade(n));
      } else if (e.key === "ArrowLeft") run(() => goTo(move(session, -1)));
      else if (e.key === "ArrowRight") run(() => goTo(move(session, 1)));
      else if (/^[ar]$/i.test(e.key) && spoken) run(() => speak(spoken));
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [rule, item, flipped, session, spoken, flip, grade, goTo, speak, onExit]);

  if (finished) return <Summary items={items} entries={session.entries} onExit={onExit} more={more} />;
  if (!item || !faces) return null;

  const keepFocus = (e: React.MouseEvent) => e.preventDefault();
  const total = session.entries.length;
  const step = "btn-ghost px-3";
  return (
    <div ref={root} className="mx-auto flex max-w-2xl scroll-mt-20 flex-col gap-3 [[data-focus]_&]:scroll-mt-3">
      <h1 className="sr-only">{title}</h1>
      <div className="flex items-center gap-2">
        <button type="button" className={step} aria-label="Kết thúc phiên" onClick={onExit}>✕</button>
        <button type="button" className={step} aria-label="Thẻ trước" disabled={session.index === 0} onMouseDown={keepFocus} onClick={() => goTo(move(session, -1))}>‹</button>
        <div className="min-w-0 flex-1">
          <p className="text-center text-sm font-bold tabular-nums">{session.index + 1} / {total}</p>
          <Dots entries={session.entries} index={session.index} />
        </div>
        <button type="button" className={step} aria-label="Thẻ sau" disabled={session.index >= total - 1} onMouseDown={keepFocus} onClick={() => goTo(move(session, 1))}>›</button>
      </div>

      <div ref={stage} tabIndex={-1} aria-label={`Thẻ ${session.index + 1} trên ${total}`} role="group" className="rounded-4xl outline-none">
        <FlipCard key={`${session.index}-${entry.id}`} tone={faces.tone} flipped={flipped} onFlip={flip} front={faces.front} back={faces.back} />
      </div>

      {!supported && <p role="alert" className="text-center text-sm text-rose-700">Trình duyệt này không đọc được âm thanh. Hãy thử Chrome, Edge hoặc Safari.</p>}
      {missingVoice && <p className="text-center text-sm text-slate-600">Máy chưa cài giọng {accent === "AmE" ? "Mỹ" : "Anh"}, nên giọng đọc có thể không đúng vùng bạn chọn.</p>}

      {/* Stays in reach on a phone, however tall the card is. */}
      <div className="study-bar sticky z-10 -mx-4 space-y-2 bg-(--page-bg)/95 px-4 pt-2 pb-2 backdrop-blur-sm md:mx-0 md:px-0">
        {error && <p role="alert" className="rounded-2xl bg-rose-50 p-3 text-sm text-rose-900">{error}</p>}
        {!flipped ? (
          <button type="button" className="btn-primary min-h-14 w-full text-lg" onMouseDown={keepFocus} onClick={flip}>Lật thẻ</button>
        ) : (
          <div role="group" aria-label="Bạn nhớ tới mức nào?" className="grid grid-cols-4 gap-2">
            {GRADES.map((g) => (
              <button key={g} type="button" disabled={locked || saving} aria-pressed={entry.grade === g} onMouseDown={keepFocus} onClick={() => void grade(g)} className={`btn min-h-14 flex-col gap-0 px-1 leading-tight text-white aria-pressed:ring-4 aria-pressed:ring-brand-400 ${GRADE[g].cls}`}>
                {GRADE[g].label}
                <span className="text-xs font-normal">{gap(preview(item, entry, progress, g, today, scheduled))}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
        <button type="button" className={`${step} text-sm`} onMouseDown={keepFocus} onClick={() => setSession((s) => shuffleRest(s))}>🔀 Xáo trộn phần còn lại</button>
        <button type="button" className={`${step} text-sm`} onMouseDown={keepFocus} onClick={toggleFocus} aria-pressed={focus}>⛶ Chế độ tập trung: {focus ? "Bật" : "Tắt"}</button>
        <p className="hidden w-full text-center text-slate-600 md:block">Space lật · 1–4 chấm · ← → đổi thẻ · A nghe · Esc thoát</p>
      </div>
      {rule && <RuleSheet topicId={rule} onClose={() => setRule(null)} />}
    </div>
  );
}

/** Days until the card comes back after each answer. */
function preview(item: StudyItem, entry: SessionEntry, progress: ProgressMap, g: ReviewGrade, today: Day, scheduled: boolean): number {
  if (g === "again") return 0;
  if (item.kind === "srs") return scheduled ? 1 : reviewCard(item.card, g).interval_days;
  const before = entry.grade ? (entry.before ?? null) : (progress[item.id] ?? null);
  return daysBetween(today, applyGrade(before, item.id, g, today).nextReviewDate);
}

/** One segment per card; long decks use a plain bar, where segments would be too thin to see. */
function Dots({ entries, index }: { entries: SessionEntry[]; index: number }) {
  if (entries.length > 25) return <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-brand-100"><div className="h-full rounded-full bg-brand-500 transition-all duration-500" style={{ width: `${(entries.filter((e) => e.grade).length / entries.length) * 100}%` }} /></div>;
  return (
    <div aria-hidden className="mt-1 flex gap-1">
      {entries.map((e, i) => <i key={i} className={`h-2.5 flex-1 rounded-full transition-colors ${e.grade ? GRADE[e.grade].dot : "bg-brand-100"} ${i === index ? "ring-2 ring-brand-600" : ""}`} />)}
    </div>
  );
}

const nameOf = (x: StudyItem) => (x.kind === "b2" ? x.card.word : x.kind === "pron" ? x.card.word_or_phrase : x.card.front);

function Summary({ items, entries, onExit, more }: { items: StudyItem[]; entries: SessionEntry[] } & Pick<StudySessionProps, "onExit" | "more">) {
  const forgotten = items.filter((x) => entries.some((e) => e.id === x.id && e.grade === "again"));
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => box.current?.focus(), []);
  return (
    <div ref={box} tabIndex={-1} className="card mx-auto max-w-xl animate-pop space-y-4 text-center outline-none">
      <h1 className="text-2xl font-extrabold">Xong {items.length} thẻ</h1>
      <p role="status" className="text-slate-700">{forgotten.length ? `Bạn nhớ ngay ${items.length - forgotten.length} thẻ. Lịch ôn kế tiếp đã được lưu.` : "Bạn nhớ hết ngay từ lần đầu. Lịch ôn kế tiếp đã được lưu."}</p>
      {forgotten.length > 0 && (
        <div className="space-y-2">
          <p className="font-semibold">Cần để ý thêm</p>
          <ul lang="en" className="flex flex-wrap justify-center gap-2">{forgotten.map((x) => <li key={x.id} className="chip bg-rosy text-rose-900">{nameOf(x)}</li>)}</ul>
        </div>
      )}
      <div className="flex flex-wrap justify-center gap-2">
        {more && more.count > 0 && <button type="button" className="btn-primary" onClick={more.onMore}>Ôn tiếp ({more.count} thẻ)</button>}
        <button type="button" className={more && more.count > 0 ? "btn-ghost" : "btn-primary"} onClick={onExit}>Xong</button>
      </div>
    </div>
  );
}
