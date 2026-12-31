import { NextResponse } from "next/server";
import { z } from "zod";
import { getGrammarLesson } from "@/content/grammar";
import { saveCorrections } from "@/lib/ai/vault";
import { authedJson, jsonError } from "@/lib/api";
import { applyScore, applyStatus, gradeQuickCheck } from "@/lib/grammar/progress";
import { GRAMMAR_STATUSES, type GrammarProgressRow } from "@/lib/grammar/types";
import { mistakeCorrection } from "@/lib/practice/questions";

const BodySchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("list") }),
  z.object({ action: z.literal("set_status"), topicId: z.string().max(100), status: z.enum(GRAMMAR_STATUSES) }),
  z.object({
    action: z.literal("quick_check"),
    topicId: z.string().max(100),
    /** Option index (multiple choice) or typed text (fill-in). */
    answers: z.array(z.union([z.number().int().min(0).max(10), z.string().max(200), z.null()])).max(5),
  }),
  /** A sentence of the lesson's list of common mistakes that the learner could not correct. */
  z.object({ action: z.literal("practice_mistake"), topicId: z.string().max(100), index: z.number().int().min(0).max(50) }),
]);

const COLUMNS = "topic_id, status, best_score, last_score, attempts, updated_at";

export async function POST(req: Request) {
  const auth = await authedJson(req, BodySchema);
  if ("response" in auth) return auth.response;
  const { supabase, user, body } = auth;

  if (body.action === "list") {
    const { data, error } = await supabase.from("grammar_progress").select(COLUMNS).eq("user_id", user.id);
    if (error) return jsonError(500, "load_failed");
    return NextResponse.json({ progress: data ?? [] });
  }

  const lesson = getGrammarLesson(body.topicId);
  if (!lesson) return jsonError(404, "grammar_lesson_not_found");

  if (body.action === "practice_mistake") {
    const mistake = mistakeCorrection(lesson, body.index);
    if (!mistake) return jsonError(404, "mistake_not_found");
    const saved = await saveCorrections(supabase, user.id, [mistake], "grammar", null);
    return saved.length ? NextResponse.json({ mistakes: 1 }) : jsonError(500, "save_failed");
  }

  const { data: prev, error: readError } = await supabase.from("grammar_progress").select(COLUMNS).eq("user_id", user.id).eq("topic_id", lesson.id).maybeSingle<GrammarProgressRow>();
  if (readError) return jsonError(500, "load_failed");
  const now = new Date().toISOString();

  if (body.action === "set_status") {
    const row = applyStatus(prev ?? undefined, lesson.id, body.status, now);
    const { error } = await supabase.from("grammar_progress").upsert({ ...row, user_id: user.id });
    if (error) return jsonError(500, "save_failed");
    return NextResponse.json({ row });
  }

  // Graded again on the server; mistakes go to the error vault and come back as review cards.
  const grade = gradeQuickCheck(lesson, body.answers);
  if (!grade.ok) return jsonError(422, "incomplete");
  const row = applyScore(prev ?? undefined, lesson.id, grade.score, now);
  const { error } = await supabase.from("grammar_progress").upsert({ ...row, user_id: user.id });
  if (error) return jsonError(500, "save_failed");
  const saved = await saveCorrections(supabase, user.id, grade.mistakes, "grammar", null);
  return NextResponse.json({ row, score: grade.score, passed: grade.passed, mistakes: saved.length });
}
