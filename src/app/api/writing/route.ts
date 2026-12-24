import { NextResponse } from "next/server";
import { z } from "zod";
import { authedJson, jsonError } from "@/lib/api";
import { aiMode, callStructured } from "@/lib/ai/client";
import { loadLearnerContext, renderLearnerState } from "@/lib/ai/context";
import { writingChecklist } from "@/lib/ai/mock";
import { WRITING_SYSTEM_PROMPT } from "@/lib/ai/prompts";
import { WritingFeedbackSchema, enforceWritingLimits } from "@/lib/ai/schemas";
import { saveCorrections } from "@/lib/ai/vault";
import { STAGE_CONFIG } from "@/lib/curriculum/levels";
import { env } from "@/lib/env";

const BodySchema = z.object({
  lessonId: z.string().max(100),
  text: z.string().trim().min(1).max(4000),
});

export async function POST(req: Request) {
  const auth = await authedJson(req, BodySchema);
  if ("response" in auth) return auth.response;
  const { supabase, user, body } = auth;

  const ctx = await loadLearnerContext(supabase, user.id, body.lessonId);
  if (!ctx) return jsonError(409, "onboarding_required");
  const task = ctx.lesson?.content.writing_task;
  if (!task) return jsonError(400, "lesson_has_no_writing_task");

  // Guardrail: the learner must genuinely attempt the task before we rewrite anything.
  const words = body.text.split(/\s+/).filter(Boolean).length;
  const minimum = Math.ceil(task.min_words * 0.6);
  if (words < minimum) {
    return jsonError(422, "attempt_too_short", { words, minimum, message: `Hãy viết ít nhất ${minimum} từ trước khi nhờ chấm — mình sẽ không viết thay bạn.` });
  }

  // Without a model we can only check form (length, sentences, linkers, repetition) — never fake scores or rewrites.
  if (aiMode() === "mock") {
    const check = writingChecklist(body.text, task.min_words);
    await saveCorrections(supabase, user.id, check.corrections, "writing", body.lessonId);
    return NextResponse.json({ fallback: false, check, score: check.score, model: "mock" });
  }

  const e = env();
  const userContent = [
    renderLearnerState(ctx),
    `TARGET LEVEL: ${STAGE_CONFIG[ctx.stage].levels.join("–")}`,
    `TASK: ${task.prompt}`,
    `CRITERIA:\n${task.criteria.map((c) => `- ${c}`).join("\n")}`,
    `LEARNER TEXT (${words} words):\n<<<\n${body.text}\n>>>`,
  ].join("\n\n");

  const result = await callStructured({
    feature: "writing",
    model: e.AI_MODEL_MAIN,
    system: WRITING_SYSTEM_PROMPT,
    userContent,
    schema: WritingFeedbackSchema,
    effort: "medium",
    maxTokens: 8000,
    supabase,
    userId: user.id,
    lessonId: body.lessonId,
    mock: () => {
      throw new Error("mock mode is handled above");
    },
    summarize: (f) => `writing ${words}w; scores ${Object.values(f.scores).join("/")}`,
  });

  if (!result.ok) {
    if (result.reason === "rate_limited") return jsonError(429, "rate_limited", { retryAfterSeconds: result.retryAfterSeconds });
    return NextResponse.json({ fallback: true, message: result.message });
  }

  const feedback = enforceWritingLimits(result.data);
  await saveCorrections(supabase, user.id, feedback.corrections, "writing", body.lessonId);
  const s = feedback.scores;
  const score01 = Math.round(((s.task_achievement + s.coherence + s.vocabulary + s.grammar) / 20) * 100) / 100;
  return NextResponse.json({ fallback: false, feedback, score: score01, model: result.model });
}
