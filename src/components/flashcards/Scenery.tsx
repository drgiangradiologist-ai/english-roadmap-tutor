import type { Tone } from "@/lib/flashcards/types";

/** Tinted page background with rolling hills along the bottom. Decoration only. */
export function Scenery({ tone }: { tone: Tone }) {
  return (
    <div aria-hidden data-tone={tone} className="tone-bg pointer-events-none fixed inset-0 -z-10 m-0! overflow-hidden transition-colors duration-500">
      <svg viewBox="0 0 1200 320" preserveAspectRatio="none" className="tone-hill absolute inset-x-0 bottom-0 h-[36vh] w-full transition-colors duration-500">
        <path d="M0 190 C180 90 340 90 520 180 S900 270 1200 120 V320 H0Z" fill="currentColor" opacity=".45" />
        <path d="M0 260 C240 170 420 230 640 250 S1020 170 1200 230 V320 H0Z" fill="currentColor" />
      </svg>
      <svg viewBox="0 0 200 70" className="absolute top-[18vh] left-[4%] w-40 text-white opacity-70 dark:opacity-10"><Cloud /></svg>
      <svg viewBox="0 0 200 70" className="absolute top-[34vh] right-[5%] w-52 text-white opacity-60 dark:opacity-10"><Cloud /></svg>
    </div>
  );
}

function Cloud() {
  return <path fill="currentColor" d="M40 66a24 24 0 0 1 2-48 36 36 0 0 1 66-6 28 28 0 0 1 44 14 21 21 0 0 1 8 40Z" />;
}
