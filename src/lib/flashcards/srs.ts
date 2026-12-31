import { NEW_CARD_STATE, reviewCard, type ReviewGrade, type SrsState } from "../srs/sm2";
import type { VocabCard } from "./types";
import { GROUPS } from "./types";

/** Gaps of the schedule used before 2026-12-31. Cards saved then have no `interval`, so it is read from their stage. */
const OLD_INTERVALS = [1, 3, 7, 14, 30] as const;

/** Calendar day in the learner's own time zone, "YYYY-MM-DD" (sorts as text). */
export type Day = string;

export interface CardProgress {
  id: string;
  /** Successful reviews in a row (0 = back at the start). */
  stage: number;
  /** Whether the last answer was a success. Kept to two values so that a tab with the previous version can still read it. */
  last: "again" | "known";
  nextReviewDate: Day;
  introducedOn: Day;
  reviewedOn: Day;
  /** Days between the last two reviews, SM-2 ease and times forgotten. Missing on progress saved before 2026-12-31. */
  interval?: number;
  ease?: number;
  lapses?: number;
}
export type ProgressMap = Record<string, CardProgress>;

const pad = (n: number) => String(n).padStart(2, "0");
export const toDay = (d: Date): Day => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export function addDays(day: Day, n: number): Day {
  const [y, m, d] = day.split("-").map(Number);
  return toDay(new Date(y, m - 1, d + n));
}

/** Days from one calendar day to another. */
export const daysBetween = (from: Day, to: Day) => Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000);

/** The card in the terms of the SM-2 scheduler. */
function toSrsState(p: CardProgress | null): SrsState {
  if (!p) return NEW_CARD_STATE;
  return { ease_factor: p.ease ?? NEW_CARD_STATE.ease_factor, interval_days: p.interval ?? OLD_INTERVALS[Math.min(p.stage, OLD_INTERVALS.length) - 1] ?? 0, repetitions: p.stage, lapses: p.lapses ?? 0 };
}

export function applyGrade(prev: CardProgress | null, id: string, grade: ReviewGrade, today: Day): CardProgress {
  const state = toSrsState(prev);
  const introducedOn = prev?.introducedOn ?? today;
  if (grade === "again") {
    // Only a card that was known has been forgotten. A new card, or one still being relearned, is not made harder.
    const { ease_factor, lapses } = prev?.last === "known" ? reviewCard(state, "again") : state;
    return { id, stage: 0, last: "again", nextReviewDate: today, introducedOn, reviewedOn: today, interval: 0, ease: ease_factor, lapses };
  }
  // Practising a known card before it is due does not push the schedule further away.
  if (prev?.last === "known" && prev.nextReviewDate > today) return { ...prev, reviewedOn: today };
  const next = reviewCard(state, grade);
  return { id, stage: next.repetitions, last: "known", nextReviewDate: addDays(today, next.interval_days), introducedOn, reviewedOn: today, interval: next.interval_days, ease: next.ease_factor, lapses: next.lapses };
}

/** Forgotten after it was known, or graded "hard" often enough to lower its ease. Stops counting once it is remembered for a month. */
export const isHard = (p: CardProgress | undefined) => !!p && ((p.lapses ?? 0) > 0 || (p.ease ?? 2.5) < 2.2) && (p.interval ?? 0) < 30;

export const FILTERS = ["all", "due", "known", "hard", "new"] as const;
export type Filter = (typeof FILTERS)[number];

export const isDue = (p: CardProgress | undefined, today: Day) => !!p && p.nextReviewDate <= today;
export const isKnown = (p: CardProgress | undefined) => p?.last === "known";

export function filterCards(cards: VocabCard[], progress: ProgressMap, filter: Filter, today: Day): VocabCard[] {
  if (filter === "due") return cards.filter((c) => isDue(progress[c.id], today)).sort(byUrgency(progress));
  if (filter === "known") return cards.filter((c) => isKnown(progress[c.id]));
  if (filter === "hard") return cards.filter((c) => isHard(progress[c.id]));
  if (filter === "new") return cards.filter((c) => !progress[c.id]);
  return cards;
}

/** Cards answered "Quên" first, then the ones that have waited longest. */
function byUrgency(progress: ProgressMap) {
  return (a: VocabCard, b: VocabCard) => {
    const [p, q] = [progress[a.id], progress[b.id]];
    return Number(q.last === "again") - Number(p.last === "again") || p.nextReviewDate.localeCompare(q.nextReviewDate);
  };
}

export function stats(cards: VocabCard[], progress: ProgressMap, today: Day) {
  return {
    total: cards.length,
    known: cards.filter((c) => isKnown(progress[c.id])).length,
    due: cards.filter((c) => isDue(progress[c.id], today)).length,
    fresh: cards.filter((c) => !progress[c.id]).length,
  };
}

/** New cards still allowed today, counted over all groups. */
export function newLeftToday(progress: ProgressMap, newPerDay: number, today: Day): number {
  return Math.max(0, newPerDay - Object.values(progress).filter((p) => p.introducedOn === today).length);
}

/** Words not studied yet, taken from the groups in turn. */
export function freshCards(cards: VocabCard[], progress: ProgressMap, limit: number): VocabCard[] {
  const queues = GROUPS.map((g) => cards.filter((c) => c.group === g && !progress[c.id]));
  const fresh: VocabCard[] = [];
  for (let i = 0; queues.some((q) => i < q.length); i++) for (const q of queues) if (q[i]) fresh.push(q[i]);
  return fresh.slice(0, limit);
}

/** Today's deck: everything due, then new cards up to the daily limit. */
export function dailyDeck(cards: VocabCard[], progress: ProgressMap, newPerDay: number, today: Day): VocabCard[] {
  return [...filterCards(cards, progress, "due", today), ...freshCards(cards, progress, newLeftToday(progress, newPerDay, today))];
}

export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
