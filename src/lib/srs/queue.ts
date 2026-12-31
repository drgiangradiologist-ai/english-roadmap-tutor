import { B2_LESSON_OVERLAP } from "@/content/links";
import { freshCards, isDue, toDay, type Day, type ProgressMap } from "../flashcards/srs";
import type { VocabCard } from "../flashcards/types";
import type { PronExample } from "../pronunciation/types";
import type { SrsState } from "./sm2";

/** A card kept by the server: a word of a roadmap lesson, or a mistake to correct. */
export interface DeckCard extends SrsState {
  id: string;
  card_type: "vocab" | "error";
  front: string;
  back: string;
  due_at: string;
}

/** Any card a study session can show. */
export type StudyItem = { kind: "b2"; id: string; card: VocabCard } | { kind: "pron"; id: string; card: PronExample } | { kind: "srs"; id: string; card: DeckCard };

export const b2Item = (card: VocabCard): StudyItem => ({ kind: "b2", id: card.id, card });
export const pronItem = (card: PronExample): StudyItem => ({ kind: "pron", id: card.id, card });
export const srsItem = (card: DeckCard): StudyItem => ({ kind: "srs", id: card.id, card });

/** More than this in one sitting tires the learner without helping memory; the rest waits behind a button. */
export const SESSION_SIZE = 20;

const word = (s: string) => s.trim().toLowerCase();
/** A lesson word that has never been answered. Opening a lesson creates all of its cards at once. */
const isFresh = (c: DeckCard) => c.card_type === "vocab" && c.repetitions === 0 && c.lapses === 0;
/** The day a server card was last answered, worked out from its schedule. */
const reviewedOn = (c: DeckCard): Day | null => (c.interval_days > 0 ? toDay(new Date(Date.parse(c.due_at) - c.interval_days * 86_400_000)) : null);

export interface QueueInput {
  b2Cards: VocabCard[];
  b2Progress: ProgressMap;
  pronCards: PronExample[];
  pronProgress: ProgressMap;
  srsCards: DeckCard[];
  newPerDay: number;
  /** False keeps new B2 words out, for learners who are not at that level and have not opened the deck. */
  offerB2: boolean;
  today: Day;
}
export interface Queue {
  /** To review today, most urgent first, the sources mixed. */
  due: StudyItem[];
  /** Words to meet for the first time today, within the daily limit. */
  fresh: StudyItem[];
  /** Lesson words still waiting for a later day. */
  waiting: number;
}

/** Takes one from each list in turn: mixed practice is remembered better than blocks. */
function interleave<T>(lists: T[][]): T[] {
  const out: T[] = [];
  for (let i = 0; lists.some((l) => i < l.length); i++) for (const l of lists) if (i < l.length) out.push(l[i]);
  return out;
}

/** Everything to study today, from the three places that keep cards. */
export function buildQueue({ b2Cards, b2Progress, pronCards, pronProgress, srsCards, newPerDay, offerB2, today }: QueueInput): Queue {
  // A word with the same meaning in both places is reviewed once: on the B2 card once that one has been started, else on the lesson card.
  const same = (w: string) => B2_LESSON_OVERLAP[word(w)] === "same";
  const startedB2 = new Set(b2Cards.filter((c) => b2Progress[c.id] && same(c.word)).map((c) => word(c.word)));
  const server = srsCards.filter((c) => c.card_type === "error" || !startedB2.has(word(c.front)));
  const lessonWords = new Set(server.filter((c) => c.card_type === "vocab" && same(c.front)).map((c) => word(c.front)));

  const byDue = (p: ProgressMap) => (a: { id: string }, b: { id: string }) => Number(p[b.id].last === "again") - Number(p[a.id].last === "again") || p[a.id].nextReviewDate.localeCompare(p[b.id].nextReviewDate);
  const serverDue = server.filter((c) => !isFresh(c) && toDay(new Date(c.due_at)) <= today).sort((a, b) => a.due_at.localeCompare(b.due_at));
  const due = interleave<StudyItem>([
    serverDue.filter((c) => c.card_type === "error").map(srsItem),
    b2Cards.filter((c) => isDue(b2Progress[c.id], today)).sort(byDue(b2Progress)).map(b2Item),
    serverDue.filter((c) => c.card_type === "vocab").map(srsItem),
    pronCards.filter((c) => isDue(pronProgress[c.id], today)).sort(byDue(pronProgress)).map(pronItem),
  ]);

  const metToday = Object.values(b2Progress).filter((p) => p.introducedOn === today).length + server.filter((c) => c.card_type === "vocab" && c.repetitions + c.lapses === 1 && reviewedOn(c) === today).length;
  const left = Math.max(0, newPerDay - metToday);
  const freshServer = server.filter(isFresh).sort((a, b) => a.due_at.localeCompare(b.due_at));
  const fresh: StudyItem[] = freshServer.slice(0, left).map(srsItem);
  if (offerB2) fresh.push(...freshCards(b2Cards.filter((c) => !lessonWords.has(word(c.word))), b2Progress, left - fresh.length).map(b2Item));
  return { due, fresh, waiting: freshServer.length - Math.min(freshServer.length, left) };
}
