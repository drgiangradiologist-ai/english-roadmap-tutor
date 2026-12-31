import { z } from "zod";
import { PASS_MARK } from "../curriculum/lesson-parts";
import type { Accent } from "../curriculum/types";
import type { ProgressMap } from "../flashcards/srs";
import { CardProgressSchema } from "../flashcards/storage";
import { localStore, readRecord, type Read, type Store } from "../storage";
import { ANNOTATED } from "./marks";

export const RATES = [0.6, 0.8, 1] as const;

const LessonRecordSchema = z.object({
  best_score: z.number().min(0).max(1).nullable(),
  /** Ticked lines of the self-check list, by position. */
  checks: z.array(z.number().int().min(0)),
  note: z.string().max(2000),
  /** Day of the last finished drill. Missing on records saved before 2026-12-31. */
  practiced_on: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
});
export type LessonRecord = z.infer<typeof LessonRecordSchema>;

const SettingsSchema = z.object({
  accent: z.enum(["AmE", "BrE"]),
  rate: z.number().min(0.5).max(1.5),
  layers: z.object({ ipa: z.boolean(), stress: z.boolean(), linking: z.boolean(), intonation: z.boolean() }),
});
export const PronunciationStateSchema = z.object({
  settings: SettingsSchema,
  lessons: z.record(z.string(), LessonRecordSchema),
  /** Same shape and schedule as the vocabulary flashcards. */
  cards: z.record(z.string(), CardProgressSchema),
});
export interface PronunciationState {
  settings: z.infer<typeof SettingsSchema>;
  lessons: Record<string, LessonRecord>;
  cards: ProgressMap;
}
export type PronunciationStore = Store<PronunciationState>;

export const emptyPronunciation = (accent: Accent = "AmE"): PronunciationState => ({ settings: { accent, rate: 0.8, layers: { ...ANNOTATED } }, lessons: {}, cards: {} });
export const EMPTY_RECORD: LessonRecord = { best_score: null, checks: [], note: "" };

export type PronStatus = "new" | "learning" | "mastered";
export function statusOf(r: LessonRecord | undefined): PronStatus {
  if (!r) return "new";
  return (r.best_score ?? 0) >= PASS_MARK ? "mastered" : "learning";
}

export function readPronunciation(raw: unknown): Read<PronunciationState> {
  const saved = (raw ?? {}) as Partial<PronunciationState>;
  const settings = SettingsSchema.safeParse(saved.settings);
  const lessons = readRecord(saved.lessons, LessonRecordSchema);
  const cards = readRecord(saved.cards, CardProgressSchema);
  return { state: { settings: settings.success ? settings.data : emptyPronunciation().settings, lessons: lessons.value, cards: cards.value }, dropped: lessons.dropped + cards.dropped };
}

export const browserStore: PronunciationStore = localStore("ert-pronunciation-v1", readPronunciation);
