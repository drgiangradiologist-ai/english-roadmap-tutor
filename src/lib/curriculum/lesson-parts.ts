import { wordAccuracy } from "./text-diff";
import type { LessonRow, Skill } from "./types";

export const PASS_MARK = 0.7;

export type LessonPart = "comprehension" | "dictation" | "speaking" | "writing" | "listen_choose";

export const PART_LABEL: Record<LessonPart, string> = {
  comprehension: "Câu hỏi đọc/nghe hiểu",
  dictation: "Nghe chép chính tả",
  speaking: "Luyện nói",
  writing: "Bài viết",
  listen_choose: "Nghe rồi chọn từ",
};

/** Open prompts (fill-in, "Tell me…", "Paraphrase: …") are answered in the tutor, not checked by speech recognition. */
export function isOpenPrompt(prompt: string): boolean {
  return prompt.includes("___") || /^(tell me|paraphrase:|describe|explain)/i.test(prompt.trim());
}

export function scorablePrompts(lesson: Pick<LessonRow, "content">): string[] {
  return (lesson.content.speaking_prompts ?? []).filter((p) => !isOpenPrompt(p));
}

/** The exercise parts a learner must finish before the lesson can count as completed. */
export function requiredParts(lesson: Pick<LessonRow, "content">): LessonPart[] {
  const c = lesson.content;
  const parts: LessonPart[] = [];
  if (c.listen_choose?.length) parts.push("listen_choose");
  if (c.comprehension?.length) parts.push("comprehension");
  if (c.dictation?.length) parts.push("dictation");
  if (scorablePrompts(lesson).length) parts.push("speaking");
  if (c.writing_task) parts.push("writing");
  return parts;
}

export interface LessonEvidence {
  listen_choose_answers?: (number | null)[];
  comprehension_answers?: (number | null)[];
  dictation?: string[];
  writing_score?: number;
  /** Speech-recognition word accuracy per scorable prompt (0..1); null = not attempted. */
  speaking_scores?: (number | null)[];
  /** Learner could not use a microphone; the speaking part is skipped and recorded as such. */
  speaking_skipped?: boolean;
}

export type LessonGrade =
  | { ok: false; missing: LessonPart[] }
  /** score is null when every graded part was skipped (nothing to score); such a lesson counts as done, marked skipped. */
  | { ok: true; score: number | null; passed: boolean; skill_scores: Partial<Record<Skill, number>>; skipped: LessonPart[] };

const round = (n: number) => Math.round(n * 1000) / 1000;

/** Server-side (and demo) grading of a lesson from the learner's evidence. Deterministic. */
export function gradeLesson(lesson: Pick<LessonRow, "kind" | "content">, ev: LessonEvidence): LessonGrade {
  const c = lesson.content;
  const missing: LessonPart[] = [];
  const skipped: LessonPart[] = [];
  const parts = requiredParts(lesson);
  const listening: number[] = [];
  const skill_scores: Partial<Record<Skill, number>> = {};

  if (parts.includes("listen_choose")) {
    const qs = c.listen_choose!;
    const a = ev.listen_choose_answers ?? [];
    if (a.length < qs.length || a.some((x) => x === null || x === undefined)) missing.push("listen_choose");
    else listening.push(qs.filter((q, i) => a[i] === q.answer_index).length / qs.length);
  }
  if (parts.includes("comprehension")) {
    const qs = c.comprehension!;
    const a = ev.comprehension_answers ?? [];
    if (a.length < qs.length || a.some((x) => x === null || x === undefined)) missing.push("comprehension");
    else {
      const s = qs.filter((q, i) => a[i] === q.answer_index).length / qs.length;
      if (lesson.kind === "listening") listening.push(s);
      else skill_scores.reading = round(s);
    }
  }
  if (parts.includes("dictation")) {
    const ds = c.dictation!;
    const a = ev.dictation ?? [];
    if (a.length < ds.length || a.some((x) => !x || !x.trim())) missing.push("dictation");
    else listening.push(ds.reduce((s, t, i) => s + wordAccuracy(t, a[i]), 0) / ds.length);
  }
  if (parts.includes("speaking")) {
    const n = scorablePrompts(lesson).length;
    const s = ev.speaking_scores ?? [];
    const done = s.filter((x): x is number => typeof x === "number");
    if (ev.speaking_skipped) skipped.push("speaking");
    else if (done.length < n) missing.push("speaking");
    else skill_scores.speaking = round(done.reduce((a, b) => a + b, 0) / done.length);
  }
  if (parts.includes("writing")) {
    if (typeof ev.writing_score !== "number") missing.push("writing");
    else skill_scores.writing = round(ev.writing_score);
  }

  if (missing.length) return { ok: false, missing };
  if (listening.length) skill_scores.listening = round(listening.reduce((a, b) => a + b, 0) / listening.length);
  const values = Object.values(skill_scores);
  // Nothing gradable: a reading-only lesson, or every part skipped (speaking-only lesson without a microphone).
  if (!values.length) return { ok: true, score: null, passed: true, skill_scores, skipped };
  const score = round(values.reduce((a, b) => a + b, 0) / values.length);
  return { ok: true, score, passed: score >= PASS_MARK, skill_scores, skipped };
}
