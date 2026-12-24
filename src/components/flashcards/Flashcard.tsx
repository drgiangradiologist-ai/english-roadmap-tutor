"use client";
import type { Accent } from "@/lib/curriculum/types";
import { GROUP_CONFIG, type VocabCard } from "@/lib/flashcards/types";
import { IpaStatus } from "../IpaStatus";
import { ACCENT_LABEL, AccentToggle } from "./AccentToggle";
import { Picture } from "./Picture";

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
      className="toy-btn tone-fill whitespace-nowrap"
    >
      <span aria-hidden className="text-xl">🔊</span> {label}
    </button>
  );
}

const FACE = "toy-card col-start-1 row-start-1 min-h-92 p-3 backface-hidden sm:p-4";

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
  const emoji = card.emoji ?? group.icon;
  const top = (
    <div className="flex items-center justify-between gap-2">
      <span className="chip tone-bg text-slate-900">{group.label}</span>
      <AccentToggle accent={accent} onChange={onAccent} />
    </div>
  );
  return (
    <div className="animate-pop cursor-pointer perspective-distant select-none" onClick={onFlip} data-testid="flashcard">
      <div className={`grid transition-transform duration-550 ease-[cubic-bezier(.3,.9,.4,1)] transform-3d ${flipped ? "rotate-y-180" : ""}`}>
        <div className={`${FACE} grid grid-rows-[auto_1fr] gap-3 short:gap-2 md:grid-cols-2 md:grid-rows-1 md:gap-5`} inert={flipped} data-face="front">
          <div className="tone-panel grid h-36 short:h-20 place-items-center overflow-hidden rounded-3xl p-2 sm:h-52 md:h-full">
            <Picture emoji={emoji} image={card.image} className="h-28 w-28 short:h-18 short:w-18 sm:h-44 sm:w-44 md:h-52 md:w-52" />
          </div>
          <div className="flex flex-col gap-3 px-1 short:gap-2">
            {top}
            <div className="my-auto space-y-1 text-center">
              <h2 lang="en" className={`font-extrabold wrap-break-word ${card.word.length > 13 ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl"}`}>{card.word}</h2>
              {card.pattern && <p lang="en" className="tone-ink font-bold">{card.pattern}</p>}
              <p className="flex flex-wrap items-center justify-center gap-x-2">
                <span className="ipa text-xl text-slate-700">{accent === "AmE" ? card.ipa_us : card.ipa_uk}</span>
                <IpaStatus source={card.ipa_source ?? "unverified"} />
              </p>
            </div>
            <div className="flex justify-center"><ListenButton text={card.word} label={`Nghe (${ACCENT_LABEL[accent]})`} disabled={!canSpeak} onSpeak={onSpeak} /></div>
            <p className="pb-1 text-center text-sm font-semibold text-slate-600">Chạm vào thẻ để xem nghĩa</p>
          </div>
        </div>

        <div className={`${FACE} flex rotate-y-180 flex-col gap-3`} inert={!flipped} data-face="back">
          {top}
          <div className="tone-panel flex items-center gap-3 rounded-3xl px-4 py-2.5">
            <Picture emoji={emoji} className="h-14 w-14 shrink-0 sm:h-16 sm:w-16" textClass="text-5xl" />
            <div className="min-w-0">
              <p className="text-2xl leading-tight font-extrabold sm:text-3xl">{card.meaning_vi}</p>
              <p lang="en" className="tone-ink font-bold">{card.word}</p>
            </div>
          </div>
          <div className="my-auto flex flex-col items-center gap-3 px-2 short:my-0 text-center">
            <p lang="en" className="text-xl font-bold sm:text-2xl">{card.example}</p>
            <ListenButton text={card.example} label={`Nghe cả câu (${ACCENT_LABEL[accent]})`} disabled={!canSpeak} onSpeak={onSpeak} />
          </div>
          <div className="grid gap-3 px-1 pb-1 sm:grid-cols-2">
            {!!card.collocations?.length && (
              <div>
                <h3 className="mb-1 text-sm font-bold text-slate-600">Hay đi cùng</h3>
                <ul lang="en">{card.collocations.map((c) => <li key={c} className="font-semibold">{c}</li>)}</ul>
              </div>
            )}
            {!!card.family?.length && (
              <div>
                <h3 className="mb-1 text-sm font-bold text-slate-600">Word family</h3>
                <ul lang="en" className="flex flex-wrap gap-1.5">
                  {card.family.map((f) => {
                    const [pos, ...word] = f.split(" ");
                    return <li key={f} className="chip tone-bg text-slate-900"><em className="mr-1 font-normal">{pos}</em>{word.join(" ")}</li>;
                  })}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
