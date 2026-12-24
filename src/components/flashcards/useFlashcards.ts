"use client";
import { useCallback, useEffect, useState } from "react";
import type { CardProgress } from "@/lib/flashcards/srs";
import type { FlashcardState, FlashcardStore } from "@/lib/flashcards/storage";

/** Flashcard progress and settings. `state` is null until the browser storage has been read. */
export function useFlashcards(store: FlashcardStore) {
  const [state, setState] = useState<FlashcardState | null>(null);
  const [saveFailed, setSaveFailed] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only available after mount
    setState(store.load());
  }, [store]);

  const update = useCallback(
    (change: (s: FlashcardState) => FlashcardState) => {
      // Start from what is stored now, so a second open tab is not overwritten. If storing fails, keep going in memory.
      const next = change(saveFailed && state ? state : store.load());
      setState(next);
      try {
        store.save(next);
      } catch {
        setSaveFailed(true);
      }
    },
    [store, state, saveFailed],
  );
  const setSettings = useCallback((patch: Partial<FlashcardState["settings"]>) => update((s) => ({ ...s, settings: { ...s.settings, ...patch } })), [update]);
  const putCard = useCallback((card: CardProgress) => update((s) => ({ ...s, progress: { ...s.progress, [card.id]: card } })), [update]);
  return { state, saveFailed, setSettings, putCard };
}
