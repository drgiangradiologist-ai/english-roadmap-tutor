import type { ReviewGrade } from "../srs/sm2";
import { applyGrade, shuffle, type CardProgress, type Day, type ProgressMap } from "./srs";

export interface SessionEntry {
  id: string;
  grade?: ReviewGrade;
  /** Progress before this entry was graded, so a wrong tap can be corrected. */
  before?: CardProgress | null;
}
export interface Session {
  entries: SessionEntry[];
  /** Equal to entries.length when every card has been graded. */
  index: number;
}

export const startSession = (ids: string[]): Session => ({ entries: ids.map((id) => ({ id })), index: 0 });
export const isFinished = (s: Session) => s.index >= s.entries.length;

export function move(s: Session, step: -1 | 1): Session {
  return { ...s, index: Math.min(Math.max(s.index + step, 0), s.entries.length - 1) };
}

function nextIndex(entries: SessionEntry[], from: number): number {
  const after = entries.findIndex((e, i) => i > from && !e.grade);
  if (after >= 0) return after;
  const skipped = entries.findIndex((e) => !e.grade);
  return skipped >= 0 ? skipped : entries.length;
}

/** A graded entry is final once the same card has been graded again later in the session. */
export function isLocked(s: Session): boolean {
  const e = s.entries[s.index];
  return !!e?.grade && s.entries.some((x, i) => i > s.index && x.id === e.id && !!x.grade);
}

/**
 * Grades the current entry and moves to the next ungraded one.
 * "again" also puts the card at the end of the queue. Grading an entry a second time replaces the first grade.
 */
export function gradeCurrent(s: Session, progress: ProgressMap, grade: ReviewGrade, today: Day): { session: Session; card: CardProgress | null } {
  const e = s.entries[s.index];
  if (!e || isLocked(s)) return { session: s, card: null };
  if (e.grade === grade) return { session: { ...s, index: nextIndex(s.entries, s.index) }, card: null };
  const before = e.grade ? (e.before ?? null) : (progress[e.id] ?? null);
  let entries = s.entries.map((x, i) => (i === s.index ? { id: e.id, grade, before } : x));
  if (grade === "again") entries.push({ id: e.id });
  else if (e.grade === "again") entries = entries.filter((x, i) => i <= s.index || x.id !== e.id);
  return { session: { entries, index: nextIndex(entries, s.index) }, card: applyGrade(before, e.id, grade, today) };
}

/** Shuffles the ungraded cards after the current one. */
export function shuffleRest(s: Session, random?: () => number): Session {
  const slots = s.entries.map((e, i) => (i > s.index && !e.grade ? i : -1)).filter((i) => i >= 0);
  const mixed = shuffle(slots.map((i) => s.entries[i]), random);
  const entries = [...s.entries];
  slots.forEach((slot, k) => (entries[slot] = mixed[k]));
  return { ...s, entries };
}
