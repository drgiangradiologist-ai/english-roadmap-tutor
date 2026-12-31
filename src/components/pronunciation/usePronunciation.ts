"use client";
import { useCallback } from "react";
import type { CardProgress } from "@/lib/flashcards/srs";
import { EMPTY_RECORD, type LessonRecord, type PronunciationState, type PronunciationStore } from "@/lib/pronunciation/storage";
import { useStoredState } from "../useStoredState";

/** Pronunciation progress and settings. */
export function usePronunciation(store: PronunciationStore) {
  const { state, saveFailed, update } = useStoredState(store);
  const setSettings = useCallback((patch: Partial<PronunciationState["settings"]>) => update((s) => ({ ...s, settings: { ...s.settings, ...patch } })), [update]);
  const patchLesson = useCallback((id: string, change: (r: LessonRecord) => LessonRecord) => update((s) => ({ ...s, lessons: { ...s.lessons, [id]: change(s.lessons[id] ?? EMPTY_RECORD) } })), [update]);
  const putCard = useCallback((card: CardProgress) => update((s) => ({ ...s, cards: { ...s.cards, [card.id]: card } })), [update]);
  return { state, saveFailed, setSettings, patchLesson, putCard };
}
