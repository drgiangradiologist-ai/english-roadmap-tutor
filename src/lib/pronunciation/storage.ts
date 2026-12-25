import { z } from "zod";
import type { Accent } from "../curriculum/types";
import { FlashcardStateSchema } from "../flashcards/storage";
import { ANNOTATED } from "./marks";

export const RATES = [0.6, 0.8, 1] as const;
export const PASS_SCORE = 0.7;

const LessonRecordSchema = z.object({
  best_score: z.number().min(0).max(1).nullable(),
  /** Ticked lines of the self-check list, by position. */
  checks: z.array(z.number().int().min(0)),
  note: z.string().max(2000),
});
export type LessonRecord = z.infer<typeof LessonRecordSchema>;

export const PronunciationStateSchema = z.object({
  settings: z.object({
    accent: z.enum(["AmE", "BrE"]),
    rate: z.number().min(0.5).max(1.5),
    layers: z.object({ ipa: z.boolean(), stress: z.boolean(), linking: z.boolean(), intonation: z.boolean() }),
  }),
  lessons: z.record(z.string(), LessonRecordSchema),
  /** Same shape and schedule as the vocabulary flashcards. */
  cards: FlashcardStateSchema.shape.progress,
});
export type PronunciationState = z.infer<typeof PronunciationStateSchema>;

export interface PronunciationStore {
  load(): PronunciationState;
  /** Throws when the browser refuses to store data. */
  save(state: PronunciationState): void;
}

export const emptyPronunciation = (accent: Accent = "AmE"): PronunciationState => ({ settings: { accent, rate: 0.8, layers: { ...ANNOTATED } }, lessons: {}, cards: {} });
export const EMPTY_RECORD: LessonRecord = { best_score: null, checks: [], note: "" };

export type PronStatus = "new" | "learning" | "mastered";
export function statusOf(r: LessonRecord | undefined): PronStatus {
  if (!r) return "new";
  return (r.best_score ?? 0) >= PASS_SCORE ? "mastered" : "learning";
}

const KEY = "ert-pronunciation-v1";
/** Default store, one localStorage key of its own (used by the full app). */
export const browserStore: PronunciationStore = {
  load() {
    try {
      const parsed = PronunciationStateSchema.safeParse(JSON.parse(localStorage.getItem(KEY) ?? "null"));
      return parsed.success ? parsed.data : emptyPronunciation();
    } catch {
      return emptyPronunciation();
    }
  },
  save(state) {
    localStorage.setItem(KEY, JSON.stringify(state));
  },
};
