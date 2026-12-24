import { z } from "zod";
import type { ProgressMap } from "./srs";

/** Daily pace presets: a range of new words per day for busy and for standard schedules. */
export const PACES = [
  { id: "busy", label: "Lịch bận", options: [5, 6, 7, 8], initial: 8 },
  { id: "standard", label: "Tiêu chuẩn", options: [10, 11, 12, 13, 14, 15], initial: 10 },
] as const;
export const DEFAULT_NEW_PER_DAY = 8;

const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
export const FlashcardStateSchema = z.object({
  settings: z.object({ newPerDay: z.number().int().min(1).max(50), accent: z.enum(["BrE", "AmE"]) }),
  progress: z.record(
    z.string(),
    z.object({ id: z.string(), stage: z.number().int().min(0), last: z.enum(["again", "known"]), nextReviewDate: day, introducedOn: day, reviewedOn: day }),
  ),
});
export interface FlashcardState {
  settings: { newPerDay: number; accent: "BrE" | "AmE" };
  progress: ProgressMap;
}

/** Where progress lives. The static demo keeps it inside its own state so backup and restore cover it. */
export interface FlashcardStore {
  load(): FlashcardState;
  /** Throws when the browser refuses to store data. */
  save(state: FlashcardState): void;
}

export const emptyFlashcards = (accent: "BrE" | "AmE" = "AmE"): FlashcardState => ({ settings: { newPerDay: DEFAULT_NEW_PER_DAY, accent }, progress: {} });

const KEY = "ert-flashcards-v1";
/** Default store, one localStorage key of its own (used by the full app). */
export const browserStore: FlashcardStore = {
  load() {
    try {
      const parsed = FlashcardStateSchema.safeParse(JSON.parse(localStorage.getItem(KEY) ?? "null"));
      return parsed.success ? parsed.data : emptyFlashcards();
    } catch {
      return emptyFlashcards();
    }
  },
  save(state) {
    localStorage.setItem(KEY, JSON.stringify(state));
  },
};
