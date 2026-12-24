"use client";
import { useState } from "react";
import { ILLUSTRATIONS } from "@/content/vocab-b2/illustrations";
import type { Accent } from "@/lib/curriculum/types";
import { GROUP_CONFIG, type VocabCard } from "@/lib/flashcards/types";
import { IpaStatus } from "../IpaStatus";
import { ACCENT_LABEL, AccentToggle } from "./AccentToggle";

/** Photo from `image`; when there is none or it fails to load, a 3D picture (or the plain emoji) on a gradient. */
function Illustration({ card }: { card: VocabCard }) {
  const [failed, setFailed] = useState(false);
  const picture = card.emoji ? ILLUSTRATIONS[card.emoji] : undefined;
  const { gradient, icon } = GROUP_CONFIG[card.group];
  return (
    <div className={`grid h-32 w-full place-items-center overflow-hidden rounded-2xl bg-linear-to-br sm:h-52 ${gradient}`}>
      {card.image && !failed ? (
        // eslint-disable-next-line @next/next/no-img-element -- any https host may be used; next/image needs a fixed list
        <img src={card.image} alt="" className="h-full w-full object-cover" onError={() => setFailed(true)} />
      ) : picture ? (
        // eslint-disable-next-line @next/next/no-img-element -- small bundled file, already the right size
        <img src={picture.src} width={picture.width} height={picture.height} alt="" className="h-24 w-24 drop-shadow-lg sm:h-40 sm:w-40" />
      ) : (
        <span aria-hidden className="text-7xl sm:text-8xl">{card.emoji ?? icon}</span>
      )}
    </div>
  );
}

function ListenButton({ text, label, disabled, onSpeak }: { text: string; label: string; disabled: boolean; onSpeak: (t: string) => void }) {
  return (
    <button
      type="button"
      aria-label={`Nghe: ${text}`}
      disabled={disabled}
      onMouseDown={(e) => e.preventDefault()}
      onClick={(e) => {
        e.stopPropagation();
        onSpeak(text);
      }}
      className="inline-flex min-h-10 items-center gap-1 whitespace-nowrap rounded-full border-2 border-brand-100 bg-white px-3.5 text-sm font-semibold text-brand-700 transition hover:bg-brand-50 active:scale-95 disabled:opacity-50"
    >
      <span aria-hidden>🔊</span> {label}
    </button>
  );
}

const FACE = "card col-start-1 row-start-1 flex min-h-96 flex-col gap-3 backface-hidden";

export interface FlashcardProps {
  card: VocabCard;
  flipped: boolean;
  onFlip: () => void;
  accent: Accent;
  onAccent: (a: Accent) => void;
  onSpeak: (text: string) => void;
  canSpeak: boolean;
}

/**
 * Two-sided card. A click anywhere flips it; the buttons on it stop the click from reaching the card.
 * Both faces share one grid cell, so the card is as tall as its longer side. The hidden side is inert.
 */
export function Flashcard({ card, flipped, onFlip, accent, onAccent, onSpeak, canSpeak }: FlashcardProps) {
  const group = GROUP_CONFIG[card.group];
  const badge = <span className={`chip text-slate-900 ${group.bg}`}>{group.label}</span>;
  const flipButton = (label: string) => (
    <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={(e) => { e.stopPropagation(); onFlip(); }} className="mt-auto min-h-10 self-center text-sm font-semibold text-slate-600 underline-offset-4 hover:underline">
      {label}
    </button>
  );
  return (
    <div className="animate-pop cursor-pointer perspective-distant" onClick={onFlip} data-testid="flashcard">
      <div className={`grid transition-transform duration-500 ease-out transform-3d ${flipped ? "rotate-y-180" : ""}`}>
        <div className={FACE} inert={flipped} data-face="front">
          <div className="flex items-center justify-between gap-2">
            {badge}
            <AccentToggle accent={accent} onChange={onAccent} />
          </div>
          <Illustration card={card} />
          <div className="space-y-1 text-center">
            <h2 lang="en" className="text-3xl font-extrabold wrap-break-word sm:text-4xl">{card.word}</h2>
            {card.pattern && <p lang="en" className="text-sm font-semibold text-brand-700">{card.pattern}</p>}
            <p className="flex flex-wrap items-center justify-center gap-x-2">
              <span className="ipa text-lg text-slate-700">{accent === "AmE" ? card.ipa_us : card.ipa_uk}</span>
              <IpaStatus source={card.ipa_source ?? "unverified"} />
            </p>
          </div>
          <div className="flex justify-center">
            <ListenButton text={card.word} label={`Nghe (${ACCENT_LABEL[accent]})`} disabled={!canSpeak} onSpeak={onSpeak} />
          </div>
          {flipButton("Chạm để xem nghĩa")}
        </div>

        <div className={`${FACE} rotate-y-180`} inert={!flipped} data-face="back">
          <div className="flex items-center justify-between gap-2">
            {badge}
            <AccentToggle accent={accent} onChange={onAccent} />
          </div>
          <div>
            <p lang="en" className="text-sm font-bold text-brand-700">{card.word}</p>
            <p className="text-2xl font-extrabold">{card.meaning_vi}</p>
          </div>
          <div className="space-y-2 rounded-2xl bg-brand-50/60 p-3">
            <p lang="en" className="text-lg">{card.example}</p>
            <ListenButton text={card.example} label={`Nghe cả câu (${ACCENT_LABEL[accent]})`} disabled={!canSpeak} onSpeak={onSpeak} />
          </div>
          {!!card.collocations?.length && (
            <div>
              <h3 className="text-sm font-bold text-slate-600">Hay đi cùng</h3>
              <p lang="en" className="text-base">{card.collocations.join(" · ")}</p>
            </div>
          )}
          {!!card.family?.length && (
            <div>
              <h3 className="mb-1 text-sm font-bold text-slate-600">Word family</h3>
              <ul lang="en" className="flex flex-wrap gap-1.5">
                {card.family.map((f) => {
                  const [pos, ...word] = f.split(" ");
                  return <li key={f} className="chip bg-slate-100 text-slate-800"><em className="mr-1 font-normal">{pos}</em>{word.join(" ")}</li>;
                })}
              </ul>
            </div>
          )}
          {flipButton("Chạm để lật lại")}
        </div>
      </div>
    </div>
  );
}
