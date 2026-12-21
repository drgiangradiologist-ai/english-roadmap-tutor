"use client";
import { enforcePronunciationLimits, enforceTutorLimits, enforceWritingLimits } from "@/lib/ai/schemas";
import { mockPronunciation, mockTutorTurn, mockWritingFeedback } from "@/lib/ai/mock";
import { STAGE_ORDER } from "@/lib/curriculum/levels";
import { alignWords, wordAccuracy } from "@/lib/curriculum/text-diff";
import type { Skill } from "@/lib/curriculum/types";
import { PLACEMENT_ITEMS, type OpenItem } from "@/lib/placement/questions";
import { heuristicOpenGrade, scorePlacement } from "@/lib/placement/scoring";
import { computeSkillMastery } from "@/lib/progress/unlock";
import { reviewCard, type ReviewGrade } from "@/lib/srs/sm2";
import { addCard, lessons, load, recordErrors, save, units, vocab } from "./store";

/* eslint-disable @typescript-eslint/no-explicit-any */
type Handler = (body: any) => unknown;

const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json" } });
const round = (n: number) => Math.round(n * 1000) / 1000;

const handlers: Record<string, Handler> = {
  "/api/tts": () => ({ provider: "browser" }),

  "/api/placement": (body) => {
    const state = load();
    const open = PLACEMENT_ITEMS.filter((i): i is OpenItem => i.section === "translation").map((item) =>
      heuristicOpenGrade(item.id, body.open?.find((o: any) => o.item_id === item.id)?.text ?? "", item.min_words, item.reference),
    );
    const placement = scorePlacement(body.choices ?? [], open);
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
    const turn = enforceTutorLimits(mockTutorTurn(body.message ?? "", lesson?.objective ?? "luyện tập tự do"));
    turn.reply = turn.reply.replace("(Chế độ demo — chưa kết nối AI.)", "(Bản demo: chấm theo quy tắc, chưa có AI thật.)");
    recordErrors(state, turn.corrections, body.mode === "roleplay" ? "speaking" : "tutor");
    save(state);
    return { fallback: false, turn, model: "demo" };
  },

  "/api/writing": (body) => {
    const lesson = lessons.find((l) => l.id === body.lessonId);
    const task = lesson?.content.writing_task;
    if (!task) return json({ error: "lesson_has_no_writing_task" }, 400);
    const words = String(body.text ?? "").split(/\s+/).filter(Boolean).length;
    const minimum = Math.ceil(task.min_words * 0.6);
    if (words < minimum) return json({ error: "attempt_too_short", message: `Hãy viết ít nhất ${minimum} từ trước khi nhờ chấm — mình sẽ không viết thay bạn.` }, 422);
    const feedback = enforceWritingLimits(mockWritingFeedback(body.text, task.min_words));
    const state = load();
    recordErrors(state, feedback.corrections, "writing");
    save(state);
    const s = feedback.scores;
    return { fallback: false, feedback, score: Math.round(((s.task_achievement + s.coherence + s.vocabulary + s.grammar) / 20) * 100) / 100 };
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
    const skill_scores: Partial<Record<Skill, number>> = {};
    const qs = lesson.content.comprehension ?? [];
    if (qs.length && body.comprehension_answers?.length) skill_scores[lesson.kind === "listening" ? "listening" : "reading"] = round(qs.filter((q, i) => body.comprehension_answers[i] === q.answer_index).length / qs.length);
    const dict = lesson.content.dictation ?? [];
    if (dict.length && body.dictation?.length) skill_scores.listening = round(dict.reduce((s, t, i) => s + wordAccuracy(t, body.dictation[i] ?? ""), 0) / dict.length);
    if (typeof body.writing_score === "number") skill_scores.writing = round(body.writing_score);
    if (typeof body.speaking_score === "number") skill_scores.speaking = round(body.speaking_score);
    const values = Object.values(skill_scores);
    if (!values.length) return json({ error: "no_evidence", message: "Hãy làm ít nhất một bài tập trong học liệu trước khi hoàn thành bài." }, 422);
    const score = round(values.reduce((a, b) => a + b, 0) / values.length);
    const merged = { ...(existing?.skill_scores ?? {}) };
    for (const [k, v] of Object.entries(skill_scores) as [Skill, number][]) merged[k] = Math.max(merged[k] ?? 0, v);
    const row = { user_id: "demo", lesson_id: lesson.id, status: "completed" as const, score: Math.max(existing?.score ?? 0, score), skill_scores: merged, attempts: existing?.attempts ?? 1, completed_at: new Date().toISOString() };
    state.progress = [...state.progress.filter((p) => p.lesson_id !== lesson.id), row];
    if (state.profile) {
      state.profile.skill_mastery = computeSkillMastery(lessons, units, state.progress);
      const unitDone = lessons.filter((l) => l.unit_id === lesson.unit_id).every((l) => state.progress.some((p) => p.lesson_id === l.id && p.status === "completed"));
      if (unitDone && state.profile.current_unit_id === lesson.unit_id) {
        const ordered = units.filter((u) => !u.domain).sort((a, b) => STAGE_ORDER.indexOf(a.stage) - STAGE_ORDER.indexOf(b.stage) || a.order_index - b.order_index);
        const idx = ordered.findIndex((u) => u.id === lesson.unit_id);
        if (idx >= 0 && idx + 1 < ordered.length) state.profile.current_unit_id = ordered[idx + 1].id;
      }
    }
    save(state);
    return { status: "completed", score, skill_scores };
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
    const out = handler(body);
    return out instanceof Response ? out : json(out);
  };
}
