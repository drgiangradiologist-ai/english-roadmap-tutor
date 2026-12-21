import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { STAGE_CONFIG, languagePolicyText } from "../curriculum/levels";
import type { LearnerProfileRow, LessonRow, Stage, UnitRow, VocabRow } from "../curriculum/types";

export interface LearnerContext {
  profile: LearnerProfileRow;
  stage: Stage;
  lesson: LessonRow | null;
  unit: UnitRow | null;
  vocab: VocabRow[];
  recurringErrors: { error_type: string; original: string; correction: string; occurrences: number }[];
}

/** Loads only what the tutor needs: level, current unit/lesson, verified vocab, top recurring errors. */
export async function loadLearnerContext(supabase: SupabaseClient, userId: string, lessonId?: string | null): Promise<LearnerContext | null> {
  const { data: profile } = await supabase.from("learner_profiles").select("*").eq("user_id", userId).maybeSingle<LearnerProfileRow>();
  if (!profile) return null;

  let lesson: LessonRow | null = null;
  let unit: UnitRow | null = null;
  if (lessonId) {
    const { data } = await supabase.from("lessons").select("*").eq("id", lessonId).maybeSingle<LessonRow>();
    lesson = data ?? null;
  }
  const unitId = lesson?.unit_id ?? profile.current_unit_id;
  if (unitId) {
    const { data } = await supabase.from("units").select("*").eq("id", unitId).maybeSingle<UnitRow>();
    unit = data ?? null;
  }

  let vocab: VocabRow[] = [];
  if (unit) {
    const { data } = await supabase.from("vocab_items").select("*").eq("unit_id", unit.id);
    vocab = (data ?? []).filter((v: VocabRow) => !v.domain || profile.domains.includes(v.domain));
  }

  const { data: errors } = await supabase
    .from("error_vault")
    .select("error_type, original, correction, occurrences")
    .eq("user_id", userId)
    .eq("resolved", false)
    .order("occurrences", { ascending: false })
    .order("last_seen_at", { ascending: false })
    .limit(5);

  const stage: Stage = unit?.stage ?? profile.stage ?? "A1_A2";
  return { profile, stage, lesson, unit, vocab, recurringErrors: errors ?? [] };
}

/** Compact, deterministic state summary (keeps the context window — and cost — small). */
export function renderLearnerState(ctx: LearnerContext): string {
  const cfg = STAGE_CONFIG[ctx.stage];
  const lines = [
    `LEVEL: ${ctx.profile.level ?? cfg.levels[0]} (stage ${cfg.label})`,
    `LANGUAGE POLICY: ${languagePolicyText(ctx.stage)}`,
    `PREFERRED ACCENT: ${ctx.profile.accent} (still flag BrE/AmE differences when relevant)`,
    `CURRENT UNIT: ${ctx.unit ? `${ctx.unit.title} — ${ctx.unit.description}` : "none"}`,
  ];
  if (ctx.lesson) {
    lines.push(`CURRENT LESSON: ${ctx.lesson.title} (${ctx.lesson.kind})`, `OBJECTIVE: ${ctx.lesson.objective}`);
    const gp = ctx.lesson.content.grammar_points?.map((g) => `- ${g.rule}`).join("\n");
    if (gp) lines.push(`GRAMMAR FOCUS:\n${gp}`);
  }
  if (ctx.recurringErrors.length) {
    lines.push(
      "RECURRING ERRORS:\n" + ctx.recurringErrors.map((e) => `- [${e.error_type}] "${e.original}" → "${e.correction}" (x${e.occurrences})`).join("\n"),
    );
  } else {
    lines.push("RECURRING ERRORS: none yet");
  }
  return lines.join("\n");
}

/** Verified vocabulary with IPA — the only IPA the model may quote. */
export function renderLessonData(ctx: LearnerContext, maxItems = 15): string {
  const items = ctx.vocab
    .filter((v) => !ctx.lesson || v.lesson_id === ctx.lesson.id || v.lesson_id === null)
    .concat(ctx.vocab.filter((v) => ctx.lesson && v.lesson_id !== ctx.lesson.id))
    .slice(0, maxItems);
  const vocabLines = items.map((v) => {
    const ipa = v.ipa_bre && v.ipa_ame ? (v.ipa_bre === v.ipa_ame ? v.ipa_bre : `BrE ${v.ipa_bre} | AmE ${v.ipa_ame}`) : "no verified IPA";
    return `- ${v.headword} (${v.pos}) ${ipa} — ${v.meaning_vi}`;
  });
  const pairs = ctx.lesson?.content.minimal_pairs?.map((p) => `- ${p.a} ${p.ipa_a} vs ${p.b} ${p.ipa_b}`) ?? [];
  const notes = ctx.lesson?.content.accent_notes?.map((n) => `- ${n}`) ?? [];
  return [
    "LESSON DATA (verified):",
    vocabLines.length ? vocabLines.join("\n") : "- (no vocabulary for this lesson)",
    pairs.length ? `MINIMAL PAIRS:\n${pairs.join("\n")}` : "",
    notes.length ? `ACCENT NOTES:\n${notes.join("\n")}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

/** Light model for A1–B1 conversation turns, main model for B2+ nuance. */
export function tutorModelFor(stage: Stage, models: { light: string; main: string }): string {
  return stage === "A1_A2" || stage === "B1" ? models.light : models.main;
}
