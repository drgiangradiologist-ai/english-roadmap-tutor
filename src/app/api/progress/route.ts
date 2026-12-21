import { NextResponse } from "next/server";
import { z } from "zod";
import { authedJson, jsonError } from "@/lib/api";
import { STAGE_ORDER } from "@/lib/curriculum/levels";
import { wordAccuracy } from "@/lib/curriculum/text-diff";
import type { LearnerProfileRow, LessonRow, ProgressRow, Skill, UnitRow, VocabRow } from "@/lib/curriculum/types";
import { computeSkillMastery } from "@/lib/progress/unlock";

const BodySchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("start"), lessonId: z.string().max(100) }),
  z.object({
    action: z.literal("complete"),
    lessonId: z.string().max(100),
    comprehension_answers: z.array(z.number().int().min(0).max(10).nullable()).max(20).optional(),
    dictation: z.array(z.string().max(500)).max(20).optional(),
    /** From /api/writing (0..1). Self-study app: trusted but clamped. */
    writing_score: z.number().min(0).max(1).optional(),
    /** Mean word accuracy from the Speaking Lab (0..1). */
    speaking_score: z.number().min(0).max(1).optional(),
  }),
]);

export async function POST(req: Request) {
  const auth = await authedJson(req, BodySchema);
  if ("response" in auth) return auth.response;
  const { supabase, user, body } = auth;

  const { data: lesson } = await supabase.from("lessons").select("*").eq("id", body.lessonId).maybeSingle<LessonRow>();
  if (!lesson) return jsonError(404, "lesson_not_found");

  const { data: existing } = await supabase.from("user_progress").select("*").eq("user_id", user.id).eq("lesson_id", lesson.id).maybeSingle<ProgressRow>();

  if (body.action === "start") {
    if (existing?.status !== "completed") {
      await supabase.from("user_progress").upsert({ user_id: user.id, lesson_id: lesson.id, status: "in_progress", attempts: (existing?.attempts ?? 0) + 1 });
    }
    // Lesson vocabulary enters the SRS deck as soon as the learner meets it.
    const { data: vocab } = await supabase.from("vocab_items").select("id, headword, pos, ipa_bre, ipa_ame, meaning_vi, example_en").eq("lesson_id", lesson.id);
    if (vocab?.length) {
      await supabase.from("srs_cards").upsert(
        (vocab as VocabRow[]).map((v) => ({
          user_id: user.id,
          card_type: "vocab",
          vocab_item_id: v.id,
          front: v.headword,
          back: `${v.meaning_vi}${v.ipa_bre ? `\nBrE ${v.ipa_bre} · AmE ${v.ipa_ame}` : ""}\n${v.example_en}`,
        })),
        { onConflict: "user_id,vocab_item_id", ignoreDuplicates: true },
      );
    }
    return NextResponse.json({ status: "in_progress" });
  }

  // ---- complete: grade the evidence on the server
  const skill_scores: Partial<Record<Skill, number>> = {};
  const questions = lesson.content.comprehension ?? [];
  if (questions.length && body.comprehension_answers?.length) {
    const correct = questions.filter((q, i) => body.comprehension_answers?.[i] === q.answer_index).length;
    skill_scores[lesson.kind === "listening" ? "listening" : "reading"] = round(correct / questions.length);
  }
  const dictation = lesson.content.dictation ?? [];
  if (dictation.length && body.dictation?.length) {
    const acc = dictation.reduce((s, target, i) => s + wordAccuracy(target, body.dictation?.[i] ?? ""), 0) / dictation.length;
    skill_scores.listening = round(acc);
  }
  if (typeof body.writing_score === "number") skill_scores.writing = round(body.writing_score);
  if (typeof body.speaking_score === "number") skill_scores.speaking = round(body.speaking_score);

  const values = Object.values(skill_scores);
  if (values.length === 0) return jsonError(422, "no_evidence", { message: "Hãy làm ít nhất một bài tập trong học liệu trước khi hoàn thành bài." });
  const score = round(values.reduce((a, b) => a + b, 0) / values.length);
  // Keep the best attempt's per-skill scores.
  const merged = { ...(existing?.skill_scores ?? {}) };
  for (const [k, v] of Object.entries(skill_scores) as [Skill, number][]) merged[k] = Math.max(merged[k] ?? 0, v);
  const bestScore = Math.max(existing?.score ?? 0, score);

  await supabase.from("user_progress").upsert({
    user_id: user.id,
    lesson_id: lesson.id,
    status: "completed",
    score: bestScore,
    skill_scores: merged,
    attempts: Math.max(1, existing?.attempts ?? 1),
    completed_at: new Date().toISOString(),
  });

  // Recompute mastery and advance current unit when the unit is finished.
  const [{ data: units }, { data: lessons }, { data: progress }, { data: profile }] = await Promise.all([
    supabase.from("units").select("*"),
    supabase.from("lessons").select("*"),
    supabase.from("user_progress").select("*").eq("user_id", user.id),
    supabase.from("learner_profiles").select("*").eq("user_id", user.id).maybeSingle<LearnerProfileRow>(),
  ]);
  const allUnits = (units ?? []) as UnitRow[];
  const allLessons = (lessons ?? []) as LessonRow[];
  const allProgress = (progress ?? []) as ProgressRow[];
  const mastery = computeSkillMastery(allLessons, allUnits, allProgress);

  let current_unit_id = profile?.current_unit_id ?? lesson.unit_id;
  const unitLessons = allLessons.filter((l) => l.unit_id === lesson.unit_id);
  const unitDone = unitLessons.every((l) => allProgress.some((p) => p.lesson_id === l.id && p.status === "completed"));
  if (unitDone && current_unit_id === lesson.unit_id) {
    const ordered = allUnits
      .filter((u) => !u.domain || profile?.domains.includes(u.domain))
      .sort((a, b) => STAGE_ORDER.indexOf(a.stage) - STAGE_ORDER.indexOf(b.stage) || a.order_index - b.order_index);
    const idx = ordered.findIndex((u) => u.id === lesson.unit_id);
    if (idx >= 0 && idx + 1 < ordered.length) current_unit_id = ordered[idx + 1].id;
  }
  await supabase.from("learner_profiles").update({ skill_mastery: mastery, current_unit_id }).eq("user_id", user.id);

  return NextResponse.json({ status: "completed", score, skill_scores, mastery, current_unit_id });
}

function round(n: number) {
  return Math.round(n * 1000) / 1000;
}
