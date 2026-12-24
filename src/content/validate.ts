import { LessonContentSchema, SkillWeightsSchema } from "../lib/curriculum/types";
import { STAGE_ORDER } from "../lib/curriculum/levels";
import { lessons, units, vocab } from "./seed-data";

const IPA_PATTERN = /^\/[^/\s][^/]*\/$/;

/** Returns a list of human-readable problems; empty means the seed is consistent. */
export function validateSeed(): string[] {
  const problems: string[] = [];
  const unitIds = new Set(units.map((u) => u.id));
  const lessonIds = new Set(lessons.map((l) => l.id));

  for (const stage of STAGE_ORDER) {
    if (!units.some((u) => u.stage === stage)) problems.push(`no unit for stage ${stage}`);
  }

  for (const u of units) {
    const w = SkillWeightsSchema.safeParse(u.skill_weights);
    if (!w.success) problems.push(`unit ${u.id}: ${w.error.issues[0]?.message}`);
  }

  for (const l of lessons) {
    if (!unitIds.has(l.unit_id)) problems.push(`lesson ${l.id}: unknown unit ${l.unit_id}`);
    const c = LessonContentSchema.safeParse(l.content);
    if (!c.success) problems.push(`lesson ${l.id}: ${c.error.issues.map((i) => `${i.path.join(".")} ${i.message}`).join("; ")}`);
    for (const q of l.content.comprehension ?? []) {
      if (q.answer_index >= q.options.length) problems.push(`lesson ${l.id}: answer_index out of range for "${q.question}"`);
    }
    for (const q of l.content.listen_choose ?? []) {
      if (q.answer_index >= q.options.length) problems.push(`lesson ${l.id}: listen_choose answer out of range for "${q.audio_text}"`);
      if (q.options[q.answer_index]?.toLowerCase() !== q.audio_text.toLowerCase() && !q.options[q.answer_index]?.includes("-")) problems.push(`lesson ${l.id}: listen_choose answer "${q.options[q.answer_index]}" does not match audio "${q.audio_text}"`);
      if (q.ipa && q.ipa.length !== q.options.length) problems.push(`lesson ${l.id}: listen_choose ipa count mismatch for "${q.audio_text}"`);
    }
    for (const p of l.content.minimal_pairs ?? []) {
      if (!IPA_PATTERN.test(p.ipa_a) || !IPA_PATTERN.test(p.ipa_b)) problems.push(`lesson ${l.id}: malformed IPA in pair ${p.a}/${p.b}`);
    }
  }

  const seen = new Set<string>();
  for (const v of vocab) {
    const key = `${v.unit_id}|${v.headword}|${v.pos}`;
    if (seen.has(key)) problems.push(`duplicate vocab ${key}`);
    seen.add(key);
    if (!unitIds.has(v.unit_id)) problems.push(`vocab ${v.headword}: unknown unit ${v.unit_id}`);
    if (v.lesson_id && !lessonIds.has(v.lesson_id)) problems.push(`vocab ${v.headword}: unknown lesson ${v.lesson_id}`);
    for (const ipa of [v.ipa_bre, v.ipa_ame]) {
      if (ipa !== null && !IPA_PATTERN.test(ipa)) problems.push(`vocab ${v.headword}: malformed IPA ${ipa}`);
    }
    if ((v.ipa_bre === null) !== (v.ipa_ame === null)) problems.push(`vocab ${v.headword}: give both BrE and AmE IPA or neither`);
  }

  return problems;
}
