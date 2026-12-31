"use client";
import { createContext, useCallback, useContext, useMemo } from "react";
import type { CardProgress } from "@/lib/flashcards/srs";
import { browserStore as flashcardStore, type FlashcardState, type FlashcardStore } from "@/lib/flashcards/storage";
import { browserStore as pronunciationStore, EMPTY_RECORD, type LessonRecord, type PronunciationState, type PronunciationStore } from "@/lib/pronunciation/storage";
import { useStoredState } from "./useStoredState";

/** Flashcard progress and settings. */
function useFlashcardStore(store: FlashcardStore) {
  const { state, saveFailed, update } = useStoredState(store);
  const setSettings = useCallback((patch: Partial<FlashcardState["settings"]>) => update((s) => ({ ...s, settings: { ...s.settings, ...patch } })), [update]);
  const putCard = useCallback((card: CardProgress) => update((s) => ({ ...s, progress: { ...s.progress, [card.id]: card } })), [update]);
  return useMemo(() => ({ state, saveFailed, setSettings, putCard }), [state, saveFailed, setSettings, putCard]);
}

/** Pronunciation progress and settings. */
function usePronunciationStore(store: PronunciationStore) {
  const { state, saveFailed, update } = useStoredState(store);
  const setSettings = useCallback((patch: Partial<PronunciationState["settings"]>) => update((s) => ({ ...s, settings: { ...s.settings, ...patch } })), [update]);
  const patchLesson = useCallback((id: string, change: (r: LessonRecord) => LessonRecord) => update((s) => ({ ...s, lessons: { ...s.lessons, [id]: change(s.lessons[id] ?? EMPTY_RECORD) } })), [update]);
  const putCard = useCallback((card: CardProgress) => update((s) => ({ ...s, cards: { ...s.cards, [card.id]: card } })), [update]);
  return useMemo(() => ({ state, saveFailed, setSettings, patchLesson, putCard }), [state, saveFailed, setSettings, patchLesson, putCard]);
}

interface Stores {
  flashcards: ReturnType<typeof useFlashcardStore>;
  pronunciation: ReturnType<typeof usePronunciationStore>;
}
const StoresContext = createContext<Stores | null>(null);

/**
 * Holds the learner's saved progress for every page, in the layout: moving between pages neither reads it again
 * nor loses what the browser refused to store. The static demo passes its own stores.
 */
export function StoresProvider({ flashcards = flashcardStore, pronunciation = pronunciationStore, children }: { flashcards?: FlashcardStore; pronunciation?: PronunciationStore; children: React.ReactNode }) {
  const f = useFlashcardStore(flashcards);
  const p = usePronunciationStore(pronunciation);
  return <StoresContext value={useMemo(() => ({ flashcards: f, pronunciation: p }), [f, p])}>{children}</StoresContext>;
}

function useStores(): Stores {
  const stores = useContext(StoresContext);
  if (!stores) throw new Error("StoresProvider is missing from the layout");
  return stores;
}
export const useFlashcards = () => useStores().flashcards;
export const usePronunciation = () => useStores().pronunciation;
