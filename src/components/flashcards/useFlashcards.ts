"use client";
import { useCallback } from "react";
import type { CardProgress } from "@/lib/flashcards/srs";
import type { FlashcardState, FlashcardStore } from "@/lib/flashcards/storage";
import { useStoredState } from "../useStoredState";

/** Flashcard progress and settings. */
export function useFlashcards(store: FlashcardStore) {
  const { state, saveFailed, update } = useStoredState(store);
  const setSettings = useCallback((patch: Partial<FlashcardState["settings"]>) => update((s) => ({ ...s, settings: { ...s.settings, ...patch } })), [update]);
  const putCard = useCallback((card: CardProgress) => update((s) => ({ ...s, progress: { ...s.progress, [card.id]: card } })), [update]);
  return { state, saveFailed, setSettings, putCard };
}
