import { PASS_MARK } from "../curriculum/lesson-parts";
import { STAGE_CONFIG, STAGE_ORDER, stageIndex } from "../curriculum/levels";
import type { LearnerProfileRow, LessonRow, ProgressRow, Skill, Stage, UnitRow } from "../curriculum/types";
import { SKILLS } from "../curriculum/types";

/** Share of a stage's lessons that must be passed to unlock the next stage. */
export const STAGE_UNLOCK_RATIO = 0.8;

export type LessonState = "locked" | "available" | "in_progress" | "completed";

export interface RoadmapLesson extends Pick<LessonRow, "id" | "title" | "kind" | "order_index" | "est_minutes" | "primary_skill"> {
  state: LessonState;
  score: number | null;
}
export interface RoadmapUnit extends Pick<UnitRow, "id" | "title" | "title_vi" | "description" | "domain"> {
  lessons: RoadmapLesson[];
  completedRatio: number;
}
export interface RoadmapStage {
  stage: Stage;
  label_vi: string;
  unlocked: boolean;
  completedRatio: number;
  units: RoadmapUnit[];
}

function passed(p: ProgressRow | undefined): boolean {
  return !!p && p.status === "completed" && (p.score ?? 0) >= PASS_MARK;
}

/**
 * Builds the roadmap tree with lock state.
 * Rules:
 *  - Stages up to the placement stage are unlocked (earlier ones stay open for review).
 *  - A later stage unlocks once ≥80% of the previous stage's lessons are passed.
 *  - Inside an unlocked unit, lesson N+1 unlocks when lesson N is completed.
 */
export function buildRoadmap(
  startStage: Stage,
  units: UnitRow[],
  lessons: LessonRow[],
  progress: ProgressRow[],
  enabledDomains: string[] = [],
): RoadmapStage[] {
  const byLesson = new Map(progress.map((p) => [p.lesson_id, p]));
  const visibleUnits = units.filter((u) => !u.domain || enabledDomains.includes(u.domain));
  const result: RoadmapStage[] = [];
  let previousStagePassedRatio = 1;

  for (const stage of STAGE_ORDER) {
    const stageUnits = visibleUnits.filter((u) => u.stage === stage).sort((a, b) => a.order_index - b.order_index);
    // A stage the learner has already worked in stays open, so adding new lessons never re-locks saved progress.
    const touched = stageUnits.some((u) => lessons.some((l) => l.unit_id === u.id && byLesson.has(l.id)));
    const unlocked = stageIndex(stage) <= stageIndex(startStage) || previousStagePassedRatio >= STAGE_UNLOCK_RATIO || touched;

    let stageLessonCount = 0;
    let stagePassed = 0;
    const roadmapUnits: RoadmapUnit[] = stageUnits.map((u) => {
      const unitLessons = lessons.filter((l) => l.unit_id === u.id).sort((a, b) => a.order_index - b.order_index);
      let prevCompleted = true;
      const rl: RoadmapLesson[] = unitLessons.map((l) => {
        const p = byLesson.get(l.id);
        let state: LessonState;
        if (!unlocked) state = "locked";
        else if (p?.status === "completed") state = "completed";
        else if (p?.status === "in_progress") state = "in_progress";
        else state = prevCompleted ? "available" : "locked";
        prevCompleted = p?.status === "completed";
        stageLessonCount += 1;
        if (passed(p)) stagePassed += 1;
        return { id: l.id, title: l.title, kind: l.kind, order_index: l.order_index, est_minutes: l.est_minutes, primary_skill: l.primary_skill, state, score: p?.score ?? null };
      });
      const done = rl.filter((x) => x.state === "completed").length;
      return { id: u.id, title: u.title, title_vi: u.title_vi, description: u.description, domain: u.domain, lessons: rl, completedRatio: rl.length ? done / rl.length : 0 };
    });

    const ratio = stageLessonCount ? stagePassed / stageLessonCount : 0;
    result.push({ stage, label_vi: STAGE_CONFIG[stage].label_vi, unlocked, completedRatio: ratio, units: roadmapUnits });
    previousStagePassedRatio = ratio;
  }
  return result;
}

/** Lock state of every lesson the learner can see, by lesson id. */
export function lessonStates(profile: LearnerProfileRow, units: UnitRow[], lessons: LessonRow[], progress: ProgressRow[]): Map<string, LessonState> {
  const roadmap = buildRoadmap(profile.stage!, units, lessons, progress, profile.domains);
  return new Map(roadmap.flatMap((s) => s.units.flatMap((u) => u.lessons.map((l) => [l.id, l.state] as const))));
}

/** Lessons the learner may open. */
export function openLessons(profile: LearnerProfileRow, units: UnitRow[], lessons: LessonRow[], progress: ProgressRow[]): LessonRow[] {
  const states = lessonStates(profile, units, lessons, progress);
  return lessons.filter((l) => (states.get(l.id) ?? "locked") !== "locked");
}

/** Continue from the earliest available lesson at or above the learner's start stage. */
export function nextLessonFrom(roadmap: RoadmapStage[], startStage: Stage): RoadmapLesson | null {
  const inProgress = roadmap.flatMap((s) => s.units.flatMap((u) => u.lessons)).find((l) => l.state === "in_progress");
  if (inProgress) return inProgress;
  for (const s of roadmap) {
    if (stageIndex(s.stage) < stageIndex(startStage)) continue;
    for (const u of s.units) {
      const l = u.lessons.find((x) => x.state === "available");
      if (l) return l;
    }
  }
  return null;
}

/**
 * Skill mastery 0..100 per skill: average of skill scores across completed lessons,
 * where each lesson's contribution is weighted by its stage's skill weights.
 */
export function computeSkillMastery(
  lessons: LessonRow[],
  units: UnitRow[],
  progress: ProgressRow[],
): Record<Skill, number> {
  const unitById = new Map(units.map((u) => [u.id, u]));
  const lessonById = new Map(lessons.map((l) => [l.id, l]));
  const acc: Record<Skill, { sum: number; weight: number }> = {
    listening: { sum: 0, weight: 0 },
    speaking: { sum: 0, weight: 0 },
    reading: { sum: 0, weight: 0 },
    writing: { sum: 0, weight: 0 },
  };
  for (const p of progress) {
    if (p.status !== "completed") continue;
    const lesson = lessonById.get(p.lesson_id);
    const unit = lesson ? unitById.get(lesson.unit_id) : undefined;
    if (!lesson || !unit) continue;
    for (const skill of SKILLS) {
      const s = p.skill_scores?.[skill];
      if (typeof s !== "number") continue;
      const w = unit.skill_weights[skill];
      acc[skill].sum += s * w;
      acc[skill].weight += w;
    }
  }
  const out = {} as Record<Skill, number>;
  for (const skill of SKILLS) out[skill] = acc[skill].weight ? Math.round((acc[skill].sum / acc[skill].weight) * 100) : 0;
  return out;
}
