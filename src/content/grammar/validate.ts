import { CheatSheetSchema, GrammarLessonSchema, GrammarTopicSchema, TIERS, TIER_CONFIG } from "../../lib/grammar/types";
import { cheatSheets, grammarLessons, grammarTopics } from ".";

/** Returns human-readable problems; empty means the grammar content is consistent. */
export function validateGrammar(): string[] {
  const problems: string[] = [];
  const ids = new Set(grammarTopics.map((t) => t.id));
  if (ids.size !== grammarTopics.length) problems.push("duplicate topic id");
  if (new Set(grammarTopics.map((t) => t.slug)).size !== grammarTopics.length) problems.push("duplicate topic slug");
  // "cheat-sheets" is a route next to the lesson slugs.
  if (grammarTopics.some((t) => t.slug === "cheat-sheets")) problems.push("slug cheat-sheets is reserved");

  for (const t of grammarTopics) {
    const r = GrammarTopicSchema.safeParse(t);
    if (!r.success) problems.push(`${t.id}: ${r.error.issues[0]?.message}`);
    if (!TIER_CONFIG[t.tier].levels.includes(t.level)) problems.push(`${t.id}: level ${t.level} is outside tier ${t.tier}`);
    for (const rel of t.relatedIds) if (!ids.has(rel) || rel === t.id) problems.push(`${t.id}: bad related id ${rel}`);
  }

  for (const l of grammarLessons) {
    const r = GrammarLessonSchema.safeParse(l);
    if (!r.success) problems.push(`${l.id}: ${r.error.issues.map((i) => `${i.path.join(".")} ${i.message}`).join("; ")}`);
    if ((l.theme === "tenses" || l.id === "g-conditionals") && !l.timelines.length) problems.push(`${l.id}: tense lessons need a timeline`);
    for (const t of l.timelines) for (const m of t.marks) if (m.kind !== "point" && (m.to === undefined || m.to <= m.from)) problems.push(`${l.id}: timeline mark "${m.label}" needs to > from`);
    for (const q of l.quickChecks) {
      if (q.type === "choice" && (q.answerIndex >= q.options.length || new Set(q.options).size !== q.options.length)) problems.push(`${l.id}: bad options for "${q.prompt}"`);
    }
    if (!l.vietlishWarnings.some((v) => v.vietlish)) problems.push(`${l.id}: needs at least one Vietlish note`);
  }

  for (const tier of TIERS) {
    if (!grammarLessons.some((l) => l.tier === tier)) problems.push(`no lesson in tier ${tier}`);
    if (!cheatSheets.some((c) => c.scope === tier)) problems.push(`no cheat sheet for tier ${tier}`);
  }
  for (const c of cheatSheets) {
    const r = CheatSheetSchema.safeParse(c);
    if (!r.success) problems.push(`sheet ${c.id}: ${r.error.issues[0]?.message}`);
    if (c.rows.some((row) => row.length !== c.columns.length)) problems.push(`sheet ${c.id}: a row does not match its columns`);
  }
  return problems;
}
