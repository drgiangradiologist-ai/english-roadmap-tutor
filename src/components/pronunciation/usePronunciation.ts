"use client";
import { useCallback, useEffect, useState } from "react";
import type { CardProgress } from "@/lib/flashcards/srs";
import { EMPTY_RECORD, type LessonRecord, type PronunciationState, type PronunciationStore } from "@/lib/pronunciation/storage";

/** Pronunciation progress and settings. `state` is null until the browser storage has been read. */
export function usePronunciation(store: PronunciationStore) {
  const [state, setState] = useState<PronunciationState | null>(null);
  const [saveFailed, setSaveFailed] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only available after mount
    setState(store.load());
  }, [store]);

  const update = useCallback(
    (change: (s: PronunciationState) => PronunciationState) => {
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
  const setSettings = useCallback((patch: Partial<PronunciationState["settings"]>) => update((s) => ({ ...s, settings: { ...s.settings, ...patch } })), [update]);
  const patchLesson = useCallback((id: string, change: (r: LessonRecord) => LessonRecord) => update((s) => ({ ...s, lessons: { ...s.lessons, [id]: change(s.lessons[id] ?? EMPTY_RECORD) } })), [update]);
  const putCard = useCallback((card: CardProgress) => update((s) => ({ ...s, cards: { ...s.cards, [card.id]: card } })), [update]);
  return { state, saveFailed, setSettings, patchLesson, putCard };
}
