import type { PronExample, PronLesson, PronPack, PronTopic } from "@/lib/pronunciation/types";
import { connectedLessons } from "./lessons-connected";
import { moreConnectedLessons } from "./lessons-connected-more";
import { soundLessons } from "./lessons-sounds";
import { moreSoundLessons } from "./lessons-sounds-more";
import { wordLessons } from "./lessons-words";
import { moreWordLessons } from "./lessons-words-more";
import { medicalImagingPack } from "./packs/medical-imaging";
import { coreTopics } from "./topics";

export { sounds } from "./sounds";

/** Add a new field of work here; its topics and lessons then show up in tier 5. */
export const pronPacks: PronPack[] = [medicalImagingPack];

export const pronTopics: PronTopic[] = [...coreTopics, ...pronPacks.flatMap((p) => p.topics)];
const studyOrder = new Map(pronTopics.map((t, i) => [t.id, i]));
/** In study order, whichever file a lesson lives in; an id without a topic would sort last. */
export const pronLessons: PronLesson[] = [...soundLessons, ...moreSoundLessons, ...wordLessons, ...moreWordLessons, ...connectedLessons, ...moreConnectedLessons, ...pronPacks.flatMap((p) => p.lessons)].sort(
  (a, b) => (studyOrder.get(a.id) ?? Infinity) - (studyOrder.get(b.id) ?? Infinity),
);

const lessonById = new Map(pronLessons.map((l) => [l.id, l]));
const topicById = new Map(pronTopics.map((t) => [t.id, t]));
export const getPronLesson = (id: string) => lessonById.get(id);
export const getPronTopic = (id: string) => topicById.get(id);
export const getPronTopicBySlug = (slug: string) => pronTopics.find((t) => t.slug === slug);

/** Every lesson example doubles as a flip card. */
export const pronCards: PronExample[] = pronLessons.flatMap((l) => l.examples);
