import { toDay, type Day } from "../flashcards/srs";
import type { GrammarProgressRow, GrammarTopic } from "../grammar/types";
import { statusOf, type LessonRecord } from "../pronunciation/storage";
import type { PronTopic } from "../pronunciation/types";

export const TASKS = ["review", "grammar", "pronunciation", "roadmap"] as const;
export type TaskId = (typeof TASKS)[number];

/** A mastered topic comes back for a short check after this many days. */
const REFRESH_DAYS = 14;
const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];

const dayOf = (iso: string): Day => toDay(new Date(iso));

/** Where a learner starts in a list ordered by level: the first item at their level, or the start when there is no level yet. */
function fromLevel<T extends { level: string }>(topics: T[], level: string | null): T[] {
  const at = LEVELS.indexOf(level ?? "A1");
  const ahead = topics.filter((t) => LEVELS.indexOf(t.level) >= at);
  return [...ahead, ...topics.filter((t) => !ahead.includes(t)).reverse()];
}

export interface Pick<T> {
  topic: T;
  why: "again" | "new" | "refresh";
}

/**
 * The grammar topic of the day. First what still needs review, then the next new topic at the learner's level,
 * then the mastered topic seen longest ago.
 */
export function pickGrammar(topics: GrammarTopic[], rows: GrammarProgressRow[], level: string | null, today: Day): { pick: Pick<GrammarTopic> | null; done: boolean } {
  const row = new Map(rows.map((r) => [r.topic_id, r]));
  const oldest = (a: GrammarTopic, b: GrammarTopic) => row.get(a.id)!.updated_at.localeCompare(row.get(b.id)!.updated_at);
  const done = rows.some((r) => dayOf(r.updated_at) === today);
  const reviewing = topics.filter((t) => row.get(t.id)?.status === "reviewing" && dayOf(row.get(t.id)!.updated_at) < today).sort(oldest)[0];
  if (reviewing) return { pick: { topic: reviewing, why: "again" }, done };
  const mastered = topics.filter((t) => row.get(t.id)?.status === "mastered").sort(oldest);
  const stale = mastered.find((t) => Date.parse(today) - Date.parse(dayOf(row.get(t.id)!.updated_at)) >= REFRESH_DAYS * 86_400_000);
  const fresh = fromLevel(topics, level).find((t) => (row.get(t.id)?.status ?? "new") === "new");
  // Every other day belongs to an old topic when one is waiting, so nothing is learned once and left.
  if (stale && (!fresh || (Date.parse(today) / 86_400_000) % 2 === 0)) return { pick: { topic: stale, why: "refresh" }, done };
  if (fresh) return { pick: { topic: fresh, why: "new" }, done };
  return { pick: mastered[0] ? { topic: mastered[0], why: "refresh" } : null, done };
}

/** The pronunciation lesson of the day: one already begun, else the next new one at the learner's level, else the one practised longest ago. */
export function pickPronunciation(topics: PronTopic[], records: Record<string, LessonRecord>, level: string | null, today: Day): { pick: Pick<PronTopic> | null; done: boolean } {
  const done = Object.values(records).some((r) => r.practiced_on === today);
  const of = (s: string) => topics.filter((t) => statusOf(records[t.id]) === s);
  const last = (t: PronTopic) => records[t.id]?.practiced_on ?? "";
  const started = of("learning").find((t) => last(t) !== today);
  if (started) return { pick: { topic: started, why: "again" }, done };
  // Special-purpose packs are chosen by the learner, not by the plan.
  const fresh = fromLevel(of("new").filter((t) => !t.domain), level)[0];
  if (fresh) return { pick: { topic: fresh, why: "new" }, done };
  const old = of("mastered").sort((a, b) => last(a).localeCompare(last(b)))[0];
  return { pick: old ? { topic: old, why: "refresh" } : null, done };
}
