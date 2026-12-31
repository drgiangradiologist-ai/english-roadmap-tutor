"use client";
import { useMemo } from "react";
import { pronCards } from "@/content/pronunciation";
import { vocabB2 } from "@/content/vocab-b2";
import { toDay } from "@/lib/flashcards/srs";
import { buildQueue } from "@/lib/srs/queue";
import { useFlashcards, usePronunciation } from "../StoresProvider";
import { useOverview } from "../today/useOverview";

/** All the learner's progress, and the cards to study today. `queue` is null until everything has been read. */
export function useStudy() {
  const flashcards = useFlashcards();
  const pronunciation = usePronunciation();
  const overview = useOverview();
  const { data, error } = overview;
  const f = flashcards.state;
  const p = pronunciation.state;
  const queue = useMemo(() => {
    // When the server cannot be reached, the cards kept in the browser can still be studied.
    if (!f || !p || (!data && !error)) return null;
    const stage = data?.profile?.stage;
    return buildQueue({
      b2Cards: vocabB2,
      b2Progress: f.progress,
      pronCards,
      pronProgress: p.cards,
      srsCards: data?.cards ?? [],
      newPerDay: f.settings.newPerDay,
      offerB2: Object.keys(f.progress).length > 0 || stage === "B2" || stage === "C1_C2",
      today: toDay(new Date()),
    });
  }, [f, p, data, error]);
  return { flashcards, pronunciation, overview, queue };
}
