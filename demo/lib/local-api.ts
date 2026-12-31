"use client";
import { enforcePronunciationLimits, enforceTutorLimits } from "@/lib/ai/schemas";
import { mockPronunciation, mockTutorTurn, writingChecklist } from "@/lib/ai/mock";
import { STAGE_ORDER } from "@/lib/curriculum/levels";
import { alignWords, wordAccuracy } from "@/lib/curriculum/text-diff";
import { gradeLesson, PART_LABEL } from "@/lib/curriculum/lesson-parts";
import type { Skill } from "@/lib/curriculum/types";
import { toOriginalIndex } from "@/lib/placement/questions";
import { scorePlacement } from "@/lib/placement/scoring";
import { computeSkillMastery } from "@/lib/progress/unlock";
import { reviewCard, type ReviewGrade } from "@/lib/srs/sm2";
import { getGrammarLesson } from "@/content/grammar";
import { applyScore, applyStatus, gradeQuickCheck } from "@/lib/grammar/progress";
import { mockGrammarTurn } from "@/lib/grammar/tutor";
import type { GrammarProgressRow } from "@/lib/grammar/types";
import { mistakeCorrection } from "@/lib/practice/questions";
import { buildOverview } from "@/lib/today/overview";
import { addCard, lessons, load, recordErrors, save, units, vocab } from "./store";

/* eslint-disable @typescript-eslint/no-explicit-any */
type Handler = (body: any) => unknown;

const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json" } });

const handlers: Record<string, Handler> = {
  "/api/tts": () => ({ provider: "browser" }),

  "/api/overview": () => {
    const { profile, progress, cards, errors, grammar = [] } = load();
    return buildOverview({ profile, units, lessons, progress, cards, errors, grammar });
  },

  "/api/placement": (body) => {
    const state = load();
    // The demo has no AI grader, so the writing section is reported as "not evaluated".
    const choices = (body.choices ?? []).map((c: any) => ({ ...c, choice_index: toOriginalIndex(c.item_id, c.choice_index, body.seed) }));
    const placement = scorePlacement(choices, []);
    const firstUnit = units.filter((u) => u.stage === placement.stage && !u.domain).sort((a, b) => a.order_index - b.order_index)[0];
    state.profile = {
      user_id: "demo",
      ...body.profile,
      stage: placement.stage,
      level: placement.level,
      current_unit_id: firstUnit?.id ?? null,
      placement_result: placement,
      placement_completed_at: new Date().toISOString(),
      skill_mastery: state.profile?.skill_mastery ?? { listening: 0, speaking: 0, reading: 0, writing: 0 },
    };
    save(state);
    return { placement, current_unit_id: firstUnit?.id ?? null };
  },

  "/api/tutor": (body) => {
    const state = load();
    const lesson = lessons.find((l) => l.id === body.lessonId);
    const grammar = body.grammarId ? getGrammarLesson(body.grammarId) : undefined;
    const message: string = body.message ?? "";
    const turn = enforceTutorLimits(grammar ? mockGrammarTurn(message, grammar) : mockTutorTurn(message, lesson?.objective ?? "luyện tập tự do"));
    recordErrors(state, turn.corrections, body.mode === "roleplay" ? "speaking" : "tutor");
    save(state);
    return { fallback: false, turn, model: "demo" };
  },

  "/api/grammar": (body) => {
    const state = load();
    const rows = (state.grammar ??= []);
    if (body.action === "list") return { progress: rows };
    const lesson = getGrammarLesson(body.topicId);
    if (!lesson) return json({ error: "lesson_not_available" }, 409);
    if (body.action === "practice_mistake") {
      const mistake = mistakeCorrection(lesson, body.index);
      if (!mistake) return json({ error: "mistake_not_found" }, 404);
      recordErrors(state, [mistake], "grammar");
      save(state);
      return { mistakes: 1 };
    }
    const prev = rows.find((r) => r.topic_id === lesson.id);
    const now = new Date().toISOString();
    const store = (row: GrammarProgressRow) => {
      state.grammar = [...rows.filter((r) => r.topic_id !== lesson.id), row];
    };
    if (body.action === "set_status") {
      const row = applyStatus(prev, lesson.id, body.status, now);
      store(row);
      save(state);
      return { row };
    }
    const grade = gradeQuickCheck(lesson, body.answers ?? []);
    if (!grade.ok) return json({ error: "incomplete" }, 422);
    const row = applyScore(prev, lesson.id, grade.score, now);
    store(row);
    recordErrors(state, grade.mistakes, "grammar");
    save(state);
    return { row, score: grade.score, passed: grade.passed, mistakes: grade.mistakes.length };
  },

  "/api/writing": (body) => {
    const lesson = lessons.find((l) => l.id === body.lessonId);
    const task = lesson?.content.writing_task;
    if (!task) return json({ error: "lesson_has_no_writing_task" }, 400);
    const words = String(body.text ?? "").split(/\s+/).filter(Boolean).length;
    const minimum = Math.ceil(task.min_words * 0.6);
    if (words < minimum) return json({ error: "attempt_too_short", message: `Hãy viết ít nhất ${minimum} từ trước khi nhờ chấm — mình sẽ không viết thay bạn.` }, 422);
    const check = writingChecklist(body.text, task.min_words);
    const state = load();
    recordErrors(state, check.corrections, "writing");
    save(state);
    return { fallback: false, check, score: check.score };
  },

  "/api/pronunciation": (body) => {
    const diff = alignWords(body.target, body.transcript ?? "");
    const accuracy = wordAccuracy(body.target, body.transcript ?? "");
    const feedback = enforcePronunciationLimits(mockPronunciation(diff));
    const state = load();
    recordErrors(state, feedback.issues.map((i) => ({ error_type: "pronunciation" as const, original: i.heard_as ? `${i.word} (nghe thành "${i.heard_as}")` : i.word, correction: i.word, explanation: i.tip, rule: "pronunciation focus" })), "speaking");
    save(state);
    return { fallback: false, accuracy, diff, feedback };
  },

  "/api/srs/review": (body) => {
    const state = load();
    const card = state.cards.find((c) => c.id === body.cardId);
    if (!card) return json({ error: "card_not_found" }, 404);
    const next = reviewCard(card, body.grade as ReviewGrade);
    Object.assign(card, { ...next, due_at: next.due_at.toISOString() });
    if (card.card_type === "error" && next.repetitions >= 3) {
      const e = state.errors.find((x) => x.id === card.ref);
      if (e) e.resolved = true;
    }
    save(state);
    return { due_at: card.due_at, interval_days: next.interval_days };
  },

  "/api/progress": (body) => {
    const state = load();
    const lesson = lessons.find((l) => l.id === body.lessonId);
    if (!lesson) return json({ error: "lesson_not_found" }, 404);
    const existing = state.progress.find((p) => p.lesson_id === lesson.id);
    if (body.action === "start") {
      if (!existing) state.progress.push({ user_id: "demo", lesson_id: lesson.id, status: "in_progress", score: null, skill_scores: {}, attempts: 1, completed_at: null });
      for (const v of vocab.filter((x) => x.lesson_id === lesson.id)) {
        addCard(state, { card_type: "vocab", ref: v.id, front: v.headword, back: `${v.meaning_vi}${v.ipa_bre ? `\nBrE ${v.ipa_bre} · AmE ${v.ipa_ame}` : ""}\n${v.example_en}` });
      }
      save(state);
      return { status: "in_progress" };
    }
    const grade = gradeLesson(lesson, body);
    if (!grade.ok) return json({ error: "incomplete", missing: grade.missing, message: `Bạn còn phải làm: ${grade.missing.map((p) => PART_LABEL[p]).join(", ")}.` }, 422);
    const { score, skill_scores, passed, skipped } = grade;
    const wasCompleted = existing?.status === "completed";
    const merged = { ...(existing?.skill_scores ?? {}) };
    for (const [k, v] of Object.entries(skill_scores) as [Skill, number][]) merged[k] = Math.max(merged[k] ?? 0, v);
    const row = {
      user_id: "demo",
      lesson_id: lesson.id,
      status: passed || wasCompleted ? ("completed" as const) : ("in_progress" as const),
      score: score === null ? (existing?.score ?? null) : Math.max(existing?.score ?? 0, score),
      skill_scores: merged,
      attempts: existing?.attempts ?? 1,
      completed_at: passed ? new Date().toISOString() : (existing?.completed_at ?? null),
    };
    state.progress = [...state.progress.filter((p) => p.lesson_id !== lesson.id), row];
    if (!passed) {
      save(state);
      return { status: row.status, passed, score, skill_scores, skipped };
    }
    if (state.profile) {
      state.profile.skill_mastery = computeSkillMastery(lessons, units, state.progress);
      const unitDone = lessons.filter((l) => l.unit_id === lesson.unit_id).every((l) => state.progress.some((p) => p.lesson_id === l.id && p.status === "completed"));
      if (unitDone && state.profile.current_unit_id === lesson.unit_id) {
        const ordered = units.filter((u) => !u.domain || state.profile!.domains.includes(u.domain)).sort((a, b) => STAGE_ORDER.indexOf(a.stage) - STAGE_ORDER.indexOf(b.stage) || a.order_index - b.order_index);
        const idx = ordered.findIndex((u) => u.id === lesson.unit_id);
        if (idx >= 0 && idx + 1 < ordered.length) state.profile.current_unit_id = ordered[idx + 1].id;
      }
    }
    save(state);
    return { status: "completed", passed, score, skill_scores, skipped };
  },
};

let installed = false;
/** Routes every `/api/*` fetch to the in-browser handlers above. */
export function installLocalApi() {
  if (installed || typeof window === "undefined") return;
  installed = true;
  const original = window.fetch.bind(window);
  window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.pathname : input.url;
    const path = url.startsWith("http") ? new URL(url).pathname : url.split("?")[0];
    const handler = handlers[path];
    if (!handler) return original(input, init);
    let body: unknown = {};
    try {
      body = init?.body ? JSON.parse(String(init.body)) : {};
    } catch {}
    try {
      const out = handler(body);
      return out instanceof Response ? out : json(out);
    } catch {
      // The only thing a handler does that can fail is saving: storage is full or blocked.
      return json({ error: "storage_failed", message: "Trình duyệt không cho lưu dữ liệu. Hãy giải phóng bộ nhớ hoặc tắt chế độ ẩn danh, rồi thử lại." }, 507);
    }
  };
}
