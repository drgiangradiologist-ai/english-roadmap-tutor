import type { VocabCard } from "./types";
import { GROUPS } from "./types";

/** Days until the next review after each successive "Đã thuộc". The last step repeats. */
export const INTERVALS = [1, 3, 7, 14, 30] as const;

export type CardGrade = "again" | "known";
/** Calendar day in the learner's own time zone, "YYYY-MM-DD" (sorts as text). */
export type Day = string;

export interface CardProgress {
  id: string;
  /** How many interval steps have been passed (0 = back at the start). */
  stage: number;
  last: CardGrade;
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

export function applyGrade(prev: CardProgress | null, id: string, grade: CardGrade, today: Day): CardProgress {
  const introducedOn = prev?.introducedOn ?? today;
  if (grade === "again") return { id, stage: 0, last: "again", nextReviewDate: today, introducedOn, reviewedOn: today };
  // Practising a known card before it is due does not push the schedule further away.
  if (prev?.last === "known" && prev.nextReviewDate > today) return { ...prev, reviewedOn: today };
  const step = prev?.stage ?? 0;
  const interval = INTERVALS[Math.min(step, INTERVALS.length - 1)];
  return { id, stage: Math.min(step + 1, INTERVALS.length), last: "known", nextReviewDate: addDays(today, interval), introducedOn, reviewedOn: today };
}

export const FILTERS = ["all", "due", "known", "new"] as const;
export type Filter = (typeof FILTERS)[number];

export const isDue = (p: CardProgress | undefined, today: Day) => !!p && p.nextReviewDate <= today;
export const isKnown = (p: CardProgress | undefined) => p?.last === "known";

export function filterCards(cards: VocabCard[], progress: ProgressMap, filter: Filter, today: Day): VocabCard[] {
  if (filter === "due") return cards.filter((c) => isDue(progress[c.id], today)).sort(byUrgency(progress));
  if (filter === "known") return cards.filter((c) => isKnown(progress[c.id]));
  if (filter === "new") return cards.filter((c) => !progress[c.id]);
  return cards;
}

/** Cards marked "Cần ôn lại" first, then the ones that have waited longest. */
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

/** Today's deck: everything due, then new cards up to the daily limit, taken from the groups in turn. */
export function dailyDeck(cards: VocabCard[], progress: ProgressMap, newPerDay: number, today: Day): VocabCard[] {
  const queues = GROUPS.map((g) => cards.filter((c) => c.group === g && !progress[c.id]));
  const fresh: VocabCard[] = [];
  for (let i = 0; queues.some((q) => i < q.length); i++) for (const q of queues) if (q[i]) fresh.push(q[i]);
  return [...filterCards(cards, progress, "due", today), ...fresh.slice(0, newLeftToday(progress, newPerDay, today))];
}

export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
