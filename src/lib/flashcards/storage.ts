import { z } from "zod";
import { localStore, readRecord, type Read, type Store } from "../storage";
import type { CardProgress, ProgressMap } from "./srs";

/** Daily pace presets: a range of new words per day for busy and for standard schedules. */
export const PACES = [
  { id: "busy", label: "Lịch bận", options: [5, 6, 7, 8], initial: 8 },
  { id: "standard", label: "Tiêu chuẩn", options: [10, 11, 12, 13, 14, 15], initial: 10 },
] as const;
const DEFAULT_NEW_PER_DAY = 8;

const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
/** Fields added later are optional: progress saved before them stays valid. */
export const CardProgressSchema: z.ZodType<CardProgress> = z.object({
  id: z.string(),
  stage: z.number().int().min(0),
  last: z.enum(["again", "known"]),
  nextReviewDate: day,
  introducedOn: day,
  reviewedOn: day,
  interval: z.number().min(0).max(3650).optional(),
  ease: z.number().min(1).max(5).optional(),
  lapses: z.number().int().min(0).optional(),
});
const SettingsSchema = z.object({ newPerDay: z.number().int().min(1).max(50), accent: z.enum(["BrE", "AmE"]) });
export const FlashcardStateSchema = z.object({ settings: SettingsSchema, progress: z.record(z.string(), CardProgressSchema) });

export interface FlashcardState {
  settings: { newPerDay: number; accent: "BrE" | "AmE" };
  progress: ProgressMap;
}
export type FlashcardStore = Store<FlashcardState>;

export const emptyFlashcards = (accent: "BrE" | "AmE" = "AmE"): FlashcardState => ({ settings: { newPerDay: DEFAULT_NEW_PER_DAY, accent }, progress: {} });

export function readFlashcards(raw: unknown, accent?: "BrE" | "AmE"): Read<FlashcardState> {
  const saved = (raw ?? {}) as Partial<FlashcardState>;
  const settings = SettingsSchema.safeParse(saved.settings);
  const progress = readRecord(saved.progress, CardProgressSchema);
  return { state: { settings: settings.success ? settings.data : emptyFlashcards(accent).settings, progress: progress.value }, dropped: progress.dropped };
}

export const browserStore: FlashcardStore = localStore("ert-flashcards-v1", readFlashcards);
