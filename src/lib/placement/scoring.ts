import { stageOfLevel } from "../curriculum/levels";
import type { Level, Stage } from "../curriculum/types";
import { LEVELS } from "../curriculum/types";
import { PLACEMENT_ITEMS, type ChoiceItem, type PlacementSection } from "./questions";

export interface ChoiceAnswer {
  item_id: string;
  choice_index: number | null;
  time_ms?: number;
}

export interface OpenGrade {
  item_id: string;
  /** 0..1 from the AI rubric or the heuristic fallback */
  score: number;
  estimated_level: Level | null;
}

export interface PlacementResult {
  level: Level;
  stage: Stage;
  sections: Record<PlacementSection, number>; // 0..1
  per_level: Partial<Record<Level, number>>; // objective accuracy per level 0..1
}

const LEVEL_PASS = 0.6;

export function scorePlacement(choices: ChoiceAnswer[], open: OpenGrade[]): PlacementResult {
  const byId = new Map(choices.map((c) => [c.item_id, c]));
  const items = PLACEMENT_ITEMS.filter((i): i is ChoiceItem => i.section !== "translation");

  const sectionTotals: Record<PlacementSection, { got: number; n: number }> = {
    vocab: { got: 0, n: 0 },
    listening: { got: 0, n: 0 },
    translation: { got: 0, n: 0 },
    reflex: { got: 0, n: 0 },
  };
  const levelTotals = new Map<Level, { got: number; n: number }>();

  for (const item of items) {
    const a = byId.get(item.id);
    const inTime = item.time_limit_ms === undefined || (a?.time_ms ?? Infinity) <= item.time_limit_ms;
    const correct = !!a && a.choice_index === item.answer_index && inTime ? 1 : 0;
    sectionTotals[item.section].got += correct;
    sectionTotals[item.section].n += 1;
    const lt = levelTotals.get(item.level) ?? { got: 0, n: 0 };
    lt.got += correct;
    lt.n += 1;
    levelTotals.set(item.level, lt);
  }

  for (const g of open) {
    sectionTotals.translation.got += clamp01(g.score);
    sectionTotals.translation.n += 1;
  }
  if (sectionTotals.translation.n === 0) sectionTotals.translation.n = 1;

  // Objective level: highest level such that it and every level below meet the pass mark.
  const per_level: Partial<Record<Level, number>> = {};
  let objectiveIdx = 0;
  let chainIntact = true;
  for (let i = 0; i < LEVELS.length; i++) {
    const lt = levelTotals.get(LEVELS[i]);
    if (!lt) continue;
    const acc = lt.got / lt.n;
    per_level[LEVELS[i]] = round(acc);
    if (chainIntact && acc >= LEVEL_PASS) objectiveIdx = i;
    else chainIntact = false;
  }

  // Productive evidence (writing) can move the estimate by at most one level either way.
  const writingLevels = open.map((g) => g.estimated_level).filter((l): l is Level => l !== null);
  let finalIdx = objectiveIdx;
  if (writingLevels.length) {
    const wIdx = Math.round(writingLevels.reduce((s, l) => s + LEVELS.indexOf(l), 0) / writingLevels.length);
    if (wIdx > objectiveIdx) finalIdx = objectiveIdx + 1;
    else if (wIdx < objectiveIdx) finalIdx = objectiveIdx - 1;
  }
  // If almost nothing is correct, start at A1.
  const totalCorrect = items.reduce((s, it) => s + (byId.get(it.id)?.choice_index === it.answer_index ? 1 : 0), 0);
  if (totalCorrect <= 2) finalIdx = 0;
  finalIdx = Math.max(0, Math.min(LEVELS.length - 1, finalIdx));

  const level = LEVELS[finalIdx];
  const sections = Object.fromEntries(
    Object.entries(sectionTotals).map(([k, v]) => [k, round(v.got / v.n)]),
  ) as Record<PlacementSection, number>;
  return { level, stage: stageOfLevel(level), sections, per_level };
}

/** Deterministic fallback when the AI grader is unavailable. Conservative by design. */
export function heuristicOpenGrade(item_id: string, text: string, minWords: number, reference?: string): OpenGrade {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return { item_id, score: 0, estimated_level: null };
  let score = Math.min(1, words.length / Math.max(minWords, 1)) * 0.5;
  if (/^[A-Z]/.test(text.trim())) score += 0.1;
  if (/[.!?]$/.test(text.trim())) score += 0.1;
  if (reference) {
    const ref = new Set(reference.toLowerCase().match(/[a-z']+/g) ?? []);
    const hits = words.filter((w) => ref.has(w.toLowerCase().replace(/[^a-z']/g, ""))).length;
    score += Math.min(0.3, (hits / Math.max(ref.size, 1)) * 0.3);
  }
  return { item_id, score: round(clamp01(score)), estimated_level: null };
}

function clamp01(n: number) {
  return Math.max(0, Math.min(1, n));
}
function round(n: number) {
  return Math.round(n * 100) / 100;
}
