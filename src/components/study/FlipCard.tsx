"use client";
import type { Tone } from "@/lib/flashcards/types";

const FACE = "toy-card col-start-1 row-start-1 flex min-h-80 min-w-0 flex-col gap-3 p-4 backface-hidden short:min-h-64 sm:min-h-96 sm:p-6";

/**
 * Two-sided card. A click anywhere flips it; buttons on it must stop the click from reaching the card.
 * Both faces share one grid cell, so the card is as tall as its longer side. The hidden side is inert.
 */
export function FlipCard({ flipped, onFlip, front, back, tone }: { flipped: boolean; onFlip: () => void; front: React.ReactNode; back: React.ReactNode; tone: Tone }) {
  return (
    <div data-tone={tone} className="animate-pop cursor-pointer perspective-distant select-none" onClick={onFlip} data-testid="flashcard">
      <div className={`grid transition-transform duration-450 ease-[cubic-bezier(.3,.9,.4,1)] transform-3d ${flipped ? "rotate-y-180" : ""}`}>
        <div className={FACE} inert={flipped} data-face="front">{front}</div>
        <div className={`${FACE} rotate-y-180`} inert={!flipped} data-face="back">{back}</div>
      </div>
    </div>
  );
}

/** A button that lives on the card: its click never flips it, and a mouse click does not take the keyboard focus. */
export function CardButton({ onClick, className, ...rest }: Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> & { onClick: () => void }) {
  return (
    <button
      type="button"
      onMouseDown={(e) => e.preventDefault()}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={className}
      {...rest}
    />
  );
}
