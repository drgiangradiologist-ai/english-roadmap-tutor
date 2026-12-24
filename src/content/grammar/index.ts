import type { GrammarLesson, GrammarLessonInput, GrammarTopic } from "../../lib/grammar/types";
import { advancedLessons } from "./lessons-advanced";
import { advancedMoreLessons } from "./lessons-advanced-more";
import { foundationLessons } from "./lessons-foundation";
import { foundationSentenceLessons } from "./lessons-foundation-sentences";
import { foundationVerbLessons } from "./lessons-foundation-verbs";
import { intermediateLessons } from "./lessons-intermediate";
import { intermediateMoreLessons } from "./lessons-intermediate-more";
import { grammarTopics } from "./topics";

export { cheatSheets } from "./cheat-sheets";
export { grammarTopics } from "./topics";

const topicById = new Map(grammarTopics.map((t) => [t.id, t]));

export const lessonInputs: GrammarLessonInput[] = [...foundationLessons, ...foundationSentenceLessons, ...foundationVerbLessons, ...intermediateLessons, ...intermediateMoreLessons, ...advancedLessons, ...advancedMoreLessons];

/** Fills authoring defaults without shipping Zod to the browser; tests/grammar.test.ts checks the result against the schema. */
function build(l: GrammarLessonInput): GrammarLesson {
  const topic = topicById.get(l.id);
  if (!topic) throw new Error(`grammar lesson ${l.id} has no topic`);
  return {
    ...topic,
    ...l,
    timelines: (l.timelines ?? []).map((t) => ({ ...t, now: t.now ?? 60, marks: t.marks.map((m) => ({ ...m, tone: m.tone ?? "main", unreal: m.unreal ?? false })) })),
    exceptions: l.exceptions.map((e) => ({ ...e, examTrap: e.examTrap ?? false })),
  };
}

const lessonById = new Map(lessonInputs.map((l) => [l.id, build(l)]));

/** Finished lessons in catalogue (study) order. */
export const grammarLessons: GrammarLesson[] = grammarTopics.flatMap((t) => lessonById.get(t.id) ?? []);

export const getGrammarTopic = (id: string): GrammarTopic | undefined => topicById.get(id);
export const getGrammarLesson = (id: string): GrammarLesson | undefined => lessonById.get(id);
export const getGrammarLessonBySlug = (slug: string): GrammarLesson | undefined => grammarLessons.find((l) => l.slug === slug);
