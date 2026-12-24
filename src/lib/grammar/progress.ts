import type { Correction } from "../ai/schemas";
import { PASS_MARK } from "../curriculum/lesson-parts";
import { normalizeWords } from "../curriculum/text-diff";
import type { GrammarLesson, GrammarProgressRow, GrammarStatus, QuickCheck } from "./types";

/** Option index for multiple choice, typed text for fill-in. */
export type QuickAnswer = number | string | null;

const norm = (s: string) => normalizeWords(s).join(" ");

export function isAnswered(a: QuickAnswer | undefined): a is number | string {
  return typeof a === "number" || (typeof a === "string" && norm(a) !== "");
}

export function isCorrect(q: QuickCheck, a: QuickAnswer | undefined): boolean {
  if (!isAnswered(a)) return false;
  if (q.type === "choice") return a === q.answerIndex;
  return typeof a === "string" && q.answers.some((x) => norm(x) === norm(a));
}

export function rightAnswer(q: QuickCheck): string {
  return q.type === "choice" ? q.options[q.answerIndex] : q.answers[0];
}

const inSentence = (prompt: string, value: string) => (prompt.includes("___") ? prompt.replace("___", value) : value);

export type QuickCheckResult = { ok: false } | { ok: true; score: number; passed: boolean; mistakes: Correction[] };

/** Grades a finished quick check. Wrong answers come back as grammar corrections for the error vault. */
export function gradeQuickCheck(lesson: Pick<GrammarLesson, "title" | "quickChecks">, answers: QuickAnswer[]): QuickCheckResult {
  const qs = lesson.quickChecks;
  if (answers.length !== qs.length || !answers.every(isAnswered)) return { ok: false };
  const mistakes: Correction[] = [];
  qs.forEach((q, i) => {
    if (isCorrect(q, answers[i])) return;
    const a = answers[i];
    const given = q.type === "choice" ? q.options[a as number] : String(a).trim();
    if (given === undefined) return;
    mistakes.push({
      error_type: "grammar",
      original: inSentence(q.prompt, given),
      correction: inSentence(q.prompt, rightAnswer(q)),
      explanation: q.explanation,
      rule: lesson.title,
    });
  });
  const right = qs.filter((q, i) => isCorrect(q, answers[i])).length;
  const score = Math.round((right / qs.length) * 1000) / 1000;
  return { ok: true, score, passed: score >= PASS_MARK, mistakes };
}

const blank = (topic_id: string): Omit<GrammarProgressRow, "updated_at"> => ({ topic_id, status: "new", best_score: null, last_score: null, attempts: 0 });

/** Passing marks the topic as mastered; a later failed attempt sends it back to review, the best score is kept. */
export function applyScore(prev: GrammarProgressRow | undefined, topicId: string, score: number, now: string): GrammarProgressRow {
  const p = prev ?? blank(topicId);
  return {
    ...p,
    topic_id: topicId,
    status: score >= PASS_MARK ? "mastered" : "reviewing",
    best_score: Math.max(p.best_score ?? 0, score),
    last_score: score,
    attempts: p.attempts + 1,
    updated_at: now,
  };
}

export function applyStatus(prev: GrammarProgressRow | undefined, topicId: string, status: GrammarStatus, now: string): GrammarProgressRow {
  return { ...(prev ?? blank(topicId)), topic_id: topicId, status, updated_at: now };
}
