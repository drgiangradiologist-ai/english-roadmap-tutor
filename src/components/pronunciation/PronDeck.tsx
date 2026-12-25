"use client";
import { useEffect, useRef, useState } from "react";
import { gradeCurrent, isFinished, startSession } from "@/lib/flashcards/session";
import { toDay, type CardGrade, type CardProgress, type ProgressMap } from "@/lib/flashcards/srs";
import { ANNOTATED, CLEAN } from "@/lib/pronunciation/marks";
import type { PronExample } from "@/lib/pronunciation/types";
import { AnnotatedText } from "./AnnotatedText";
import { IpaLines, SpeakButton } from "./ExampleCard";

const FACE = "toy-card col-start-1 row-start-1 flex min-h-80 flex-col gap-3 p-5 backface-hidden";

/** Flip cards: the clean spelling in front, the full annotation behind. Same schedule as the vocabulary cards (1, 3, 7, 14, 30 days). */
export function PronDeck({ cards, progress, onGrade, onSpeak, canSpeak, onExit }: { cards: PronExample[]; progress: ProgressMap; onGrade: (c: CardProgress) => void; onSpeak: (t: string) => void; canSpeak: boolean; onExit: () => void }) {
  const [session, setSession] = useState(() => startSession(cards.map((c) => c.id)));
  const [flipped, setFlipped] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => root.current?.focus(), []);

  const card = isFinished(session) ? undefined : cards.find((c) => c.id === session.entries[session.index]?.id);
  if (!card)
    return (
      <div ref={root} tabIndex={-1} className="card space-y-3 bg-mint text-center outline-none">
        <p role="status" className="text-xl font-bold">Xong {cards.length} thẻ.</p>
        <button type="button" className="btn-primary" onClick={onExit}>Quay lại</button>
      </div>
    );

  function grade(g: CardGrade) {
    const r = gradeCurrent(session, progress, g, toDay(new Date()));
    if (r.card) onGrade(r.card);
    setSession(r.session);
    setFlipped(false);
  }
  const flip = () => setFlipped((f) => !f);
  const say = card.tts_text ?? card.word_or_phrase;

  return (
    <div ref={root} tabIndex={-1} data-tone="lilac" className="mx-auto max-w-xl space-y-4 outline-none">
      <div className="flex items-center justify-between"><button type="button" className="btn-ghost" onClick={onExit}>← Thoát</button><span className="text-sm font-semibold text-slate-600">Thẻ {session.index + 1}/{session.entries.length}</span></div>
      <div key={session.index} className="animate-pop perspective-distant">
        <div className={`grid transition-transform duration-550 transform-3d ${flipped ? "rotate-y-180" : ""}`}>
          <div className={`${FACE} items-center justify-center text-center`} inert={flipped}>
            <p className="text-3xl font-extrabold"><AnnotatedText mark={card.stress_or_linking_mark} layers={CLEAN} /></p>
            <p className="text-slate-600">Nói to trước, rồi lật thẻ để so.</p>
            <button type="button" className="btn-primary" onClick={flip}>Lật thẻ</button>
          </div>
          <div className={`${FACE} rotate-y-180`} inert={!flipped}>
            <div className="flex items-start justify-between gap-2">
              <div><p className="text-2xl font-semibold"><AnnotatedText mark={card.stress_or_linking_mark} layers={ANNOTATED} /></p><p className="text-sm text-slate-600">{card.meaning_vi}</p></div>
              <SpeakButton text={say} onSpeak={onSpeak} disabled={!canSpeak} />
            </div>
            <IpaLines example={card} />
            <p className="rounded-xl bg-rosy px-3 py-2 text-sm text-rose-900"><strong>Dễ sai:</strong> {card.vn_pitfall}</p>
            <p className="text-sm text-slate-700"><strong>Ngữ cảnh:</strong> {card.context_note}</p>
            <button type="button" className="mt-auto self-center text-sm font-semibold text-brand-700 underline" onClick={flip}>Lật lại</button>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <button type="button" className="toy-btn bg-rosy text-rose-900" disabled={!flipped} onClick={() => grade("again")}>Cần ôn lại</button>
        <button type="button" className="toy-btn bg-mint text-emerald-900" disabled={!flipped} onClick={() => grade("known")}>Nói đúng rồi</button>
      </div>
    </div>
  );
}
