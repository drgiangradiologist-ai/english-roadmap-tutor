/**
 * SM-2 spaced repetition (SuperMemo 2) with a 4-button UI mapping.
 * Pure functions: no I/O, easy to test.
 */
export type ReviewGrade = "again" | "hard" | "good" | "easy";

export interface SrsState {
  ease_factor: number;
  interval_days: number;
  repetitions: number;
  lapses: number;
}

export interface SrsResult extends SrsState {
  due_at: Date;
}

const QUALITY: Record<ReviewGrade, number> = { again: 1, hard: 3, good: 4, easy: 5 };
const MIN_EASE = 1.3;
const MAX_INTERVAL_DAYS = 365;

export function reviewCard(state: SrsState, grade: ReviewGrade, now: Date = new Date()): SrsResult {
  const q = QUALITY[grade];
  let { ease_factor, interval_days, repetitions, lapses } = state;

  if (q < 3) {
    // Lapse: relearn tomorrow (10 minutes would need intra-day queues; keep MVP simple).
    repetitions = 0;
    interval_days = 1;
    lapses += 1;
  } else {
    repetitions += 1;
    if (repetitions === 1) interval_days = 1;
    else if (repetitions === 2) interval_days = grade === "easy" ? 4 : 3;
    else interval_days = Math.round(interval_days * ease_factor * (grade === "hard" ? 0.8 : grade === "easy" ? 1.3 : 1));
  }

  ease_factor = ease_factor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  ease_factor = Math.max(MIN_EASE, Math.round(ease_factor * 100) / 100);
  interval_days = Math.min(MAX_INTERVAL_DAYS, Math.max(1, interval_days));

  const due_at = new Date(now.getTime() + interval_days * 24 * 60 * 60 * 1000);
  return { ease_factor, interval_days, repetitions, lapses, due_at };
}

export const NEW_CARD_STATE: SrsState = { ease_factor: 2.5, interval_days: 0, repetitions: 0, lapses: 0 };
