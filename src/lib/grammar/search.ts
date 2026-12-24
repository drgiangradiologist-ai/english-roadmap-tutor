import type { GrammarLesson, GrammarStatus, GrammarTopic, Tier } from "./types";

/** Lower-case without Vietnamese diacritics, so "dao ngu" finds "Đảo ngữ". */
export function fold(s: string): string {
  return s.toLowerCase().replace(/đ/g, "d").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’‘]/g, "'").replace(/[–—-]/g, " ").replace(/\s+/g, " ").trim();
}

/** Titles, summary, keywords and (when the lesson exists) its form patterns and usage titles. */
export function searchText(t: GrammarTopic, lesson?: GrammarLesson): string {
  const extra = lesson ? [...lesson.forms.flatMap((f) => [f.title, ...f.rows.map((r) => r.pattern)]), ...lesson.usages.map((u) => u.title), ...lesson.contrasts.flatMap((c) => [c.a.label, c.b.label])] : [];
  return fold([t.title, t.title_vi, t.summary, ...t.keywords, ...extra].join(" | "));
}

export interface GrammarFilter {
  tier: Tier | null;
  status: GrammarStatus | null;
  query: string;
}

/** Every word of the query must appear at the start of a word in the topic's text. */
export function filterTopics(topics: GrammarTopic[], lessonOf: (id: string) => GrammarLesson | undefined, statusOf: (id: string) => GrammarStatus, f: GrammarFilter): GrammarTopic[] {
  const words = fold(f.query).split(" ").filter(Boolean);
  return topics.filter((t) => {
    if (f.tier && t.tier !== f.tier) return false;
    if (f.status && statusOf(t.id) !== f.status) return false;
    if (!words.length) return true;
    const tokens = searchText(t, lessonOf(t.id)).split(/[^a-z0-9']+/);
    return words.every((w) => tokens.some((x) => x.startsWith(w.replace(/[^a-z0-9']/g, ""))));
  });
}
