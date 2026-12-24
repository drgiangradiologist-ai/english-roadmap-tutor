import { NextResponse } from "next/server";
import { z } from "zod";
import { authedJson, jsonError } from "@/lib/api";
import { callStructured } from "@/lib/ai/client";
import { loadLearnerContext, renderLearnerState, renderLessonData, tutorModelFor } from "@/lib/ai/context";
import { mockTutorTurn } from "@/lib/ai/mock";
import { ROLEPLAY_ADDENDUM, TUTOR_SYSTEM_PROMPT } from "@/lib/ai/prompts";
import { TutorTurnSchema, enforceTutorLimits } from "@/lib/ai/schemas";
import { saveCorrections } from "@/lib/ai/vault";
import { env } from "@/lib/env";
import { getGrammarLesson } from "@/content/grammar";
import { mockGrammarTurn, renderGrammarContext, stageOfGrammarLevel } from "@/lib/grammar/tutor";

const MAX_HISTORY_TURNS = 6;

const BodySchema = z.object({
  lessonId: z.string().max(100).nullable().optional(),
  /** Set when the learner asks from a grammar lesson. */
  grammarId: z.string().max(100).nullable().optional(),
  mode: z.enum(["lesson", "roleplay"]).default("lesson"),
  message: z.string().trim().min(1).max(1000),
  history: z
    .array(z.object({ role: z.enum(["learner", "tutor"]), content: z.string().max(1200) }))
    .max(20)
    .default([]),
});

export async function POST(req: Request) {
  const auth = await authedJson(req, BodySchema);
  if ("response" in auth) return auth.response;
  const { supabase, user, body } = auth;

  const ctx = await loadLearnerContext(supabase, user.id, body.lessonId);
  if (!ctx) return jsonError(409, "onboarding_required");

  const grammar = body.grammarId ? getGrammarLesson(body.grammarId) : undefined;
  if (body.grammarId && !grammar) return jsonError(404, "grammar_lesson_not_found");
  // Explanations follow the level of the grammar lesson, not the roadmap unit.
  if (grammar) ctx.stage = stageOfGrammarLevel(grammar.level);

  const e = env();
  const model = tutorModelFor(ctx.stage, { light: e.AI_MODEL_LIGHT, main: e.AI_MODEL_MAIN });
  const roleplay = body.mode === "roleplay" ? ctx.lesson?.content.roleplay : undefined;

  // Only the last few turns travel to the model; older context lives in the state summary.
  const recent = body.history.slice(-MAX_HISTORY_TURNS).map((t) => `${t.role === "learner" ? "LEARNER" : "TUTOR"}: ${t.content}`).join("\n");

  const userContent = [
    renderLearnerState(ctx),
    grammar ? renderGrammarContext(grammar) : renderLessonData(ctx),
    roleplay ? `ROLEPLAY: scenario="${roleplay.scenario}"; you are ${roleplay.tutor_role}; learner goal: ${roleplay.learner_goal}\n${ROLEPLAY_ADDENDUM}` : "",
    recent ? `RECENT TURNS:\n${recent}` : "",
    `LEARNER MESSAGE:\n<<<\n${body.message}\n>>>`,
  ]
    .filter(Boolean)
    .join("\n\n");

  const result = await callStructured({
    feature: "tutor",
    model,
    system: TUTOR_SYSTEM_PROMPT,
    userContent,
    schema: TutorTurnSchema,
    effort: "low",
    maxTokens: 4000,
    supabase,
    userId: user.id,
    lessonId: ctx.lesson?.id ?? null,
    mock: () => grammar ? mockGrammarTurn(body.message, grammar) : mockTutorTurn(body.message, ctx.lesson?.objective ?? "luyện tập tự do"),
    summarize: (t) => `${t.corrections.length} corrections; next: ${t.next_task.instruction}`,
  });

  if (!result.ok) {
    if (result.reason === "rate_limited") return jsonError(429, "rate_limited", { retryAfterSeconds: result.retryAfterSeconds });
    return NextResponse.json({ fallback: true, reply: result.message });
  }

  const turn = enforceTutorLimits(result.data);
  await saveCorrections(supabase, user.id, turn.corrections, body.mode === "roleplay" ? "speaking" : "tutor", ctx.lesson?.id ?? null);
  return NextResponse.json({ fallback: false, turn, model: result.model });
}
