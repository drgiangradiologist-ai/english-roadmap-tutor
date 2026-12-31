import type { ErrorType, LearnerProfileRow, LessonRow, Level, ProgressRow, Skill, Stage, UnitRow } from "../curriculum/types";
import type { GrammarProgressRow } from "../grammar/types";
import { buildRoadmap, nextLessonFrom, type RoadmapLesson } from "../progress/unlock";
import type { DeckCard } from "../srs/queue";

export interface VaultError {
  id: string;
  error_type: ErrorType;
  original: string;
  correction: string;
  explanation: string;
  rule: string | null;
  source: string;
  occurrences: number;
  last_seen_at: string;
  resolved: boolean;
}

/** What the server (or the demo's browser storage) knows about the learner. Answer of /api/overview. */
export interface Overview {
  /** Null until the placement test is done; everything else still works. */
  profile: { level: Level; stage: Stage; daily_minutes: number; skill_mastery: Record<Skill, number> } | null;
  cards: DeckCard[];
  errors: VaultError[];
  grammar: GrammarProgressRow[];
  roadmap: {
    next: Pick<RoadmapLesson, "id" | "title" | "est_minutes" | "state"> | null;
    done: number;
    total: number;
    /** Lessons finished so far, for "done today". */
    completed_at: string[];
  } | null;
}

export function buildOverview(x: { profile: LearnerProfileRow | null; units: UnitRow[]; lessons: LessonRow[]; progress: ProgressRow[]; cards: DeckCard[]; errors: VaultError[]; grammar: GrammarProgressRow[] }): Overview {
  const { profile: p, cards, errors, grammar } = x;
  if (!p?.stage || !p.level) return { profile: null, cards, errors, grammar, roadmap: null };
  const roadmap = buildRoadmap(p.stage, x.units, x.lessons, x.progress, p.domains);
  const all = roadmap.flatMap((s) => s.units.flatMap((u) => u.lessons));
  const next = nextLessonFrom(roadmap, p.stage);
  return {
    profile: { level: p.level, stage: p.stage, daily_minutes: p.daily_minutes, skill_mastery: p.skill_mastery },
    cards,
    errors,
    grammar,
    roadmap: {
      next: next && { id: next.id, title: next.title, est_minutes: next.est_minutes, state: next.state },
      done: all.filter((l) => l.state === "completed").length,
      total: all.length,
      completed_at: x.progress.flatMap((r) => r.completed_at ?? []),
    },
  };
}
