import { z } from "zod";
import { LEVELS } from "../curriculum/types";
import { stripMarks } from "./marks";

/** Pronunciation module (A1–C1), General American first. Field names in snake_case follow the content spec. */
export const PRON_TIERS = ["foundations", "segmentals", "word", "connected", "practice"] as const;
export type PronTier = (typeof PRON_TIERS)[number];
export const PRON_TIER_CONFIG: Record<PronTier, { n: number; label: string; label_vi: string; bg: string }> = {
  foundations: { n: 1, label: "Foundations", label_vi: "Nền tảng & quy ước", bg: "bg-mint" },
  segmentals: { n: 2, label: "Segmentals", label_vi: "Âm đơn", bg: "bg-sky" },
  word: { n: 3, label: "Word level", label_vi: "Cấp từ", bg: "bg-lemon" },
  connected: { n: 4, label: "Connected speech & prosody", label_vi: "Cấp câu & nhịp điệu", bg: "bg-peach" },
  practice: { n: 5, label: "Drills & domain packs", label_vi: "Thực hành & chuyên ngành", bg: "bg-lilac" },
};

export const PronLevelSchema = z.enum(LEVELS).exclude(["C2"]);
export type PronLevel = z.infer<typeof PronLevelSchema>;
export const PRON_LEVELS = PronLevelSchema.options;

const text = z.string().min(1);
const slug = z.string().regex(/^[a-z0-9-]+$/);

/** One example. Feeds the example list, the flip card and the audio player alike. */
export const PronExampleSchema = z
  .strictObject({
    /** Unique in the whole module and stable: saved flashcard progress points at it. */
    id: slug,
    /** Plain spelling. Never contains phonetic signs. */
    word_or_phrase: text,
    /** Broad General American transcription of the clear, careful reading. */
    ipa_ga: z.string().regex(/^\/[^/]+\/$/, "ipa_ga phải nằm giữa hai dấu /"),
    /** Narrow transcription of the natural reading, or null when it is the same. */
    ipa_ga_natural: z.string().regex(/^\[[^\]]+\]$/, "ipa_ga_natural phải nằm giữa [ ]").nullable(),
    /** Only when Received Pronunciation differs enough to confuse; otherwise null. */
    ipa_rp_note: text.nullable(),
    /** Marked spelling; see marks.ts for the signs. */
    stress_or_linking_mark: text,
    vn_pitfall: text,
    context_note: text,
    meaning_vi: text,
    /** How `ipa_ga` was checked. Phrases are compared word by word; the natural form is never covered by it. */
    ipa_source: z.enum(["oxford", "oxford-bre", "cmu", "unverified"]),
    /** Read this instead of word_or_phrase when the spelling alone is ambiguous (record, live). */
    tts_text: text.optional(),
  })
  .refine((e) => stripMarks(e.stress_or_linking_mark) === e.word_or_phrase, { error: "stress_or_linking_mark bỏ hết ký hiệu phải trùng word_or_phrase", path: ["stress_or_linking_mark"] });
export type PronExample = z.infer<typeof PronExampleSchema>;

export const ArticulationSchema = z.strictObject({ lips: text, tongue: text, airflow: text });
export const SOUND_KINDS = ["vowel", "r-vowel", "diphthong", "consonant"] as const;
/** One sound of the reference chart. */
export const PronSoundSchema = z.strictObject({
  symbol: text,
  kind: z.enum(SOUND_KINDS),
  voiced: z.boolean(),
  articulation: ArticulationSchema,
  example: PronExampleSchema,
});
export type PronSound = z.infer<typeof PronSoundSchema>;

export const MinimalPairSchema = z.strictObject({ id: slug, contrast: text, a: PronExampleSchema, b: PronExampleSchema });
export type MinimalPair = z.infer<typeof MinimalPairSchema>;

export const PronDrillSchema = z
  .strictObject({
    id: slug,
    /** "listen" plays audio_text first; "read" shows the question only. */
    kind: z.enum(["listen", "read"]),
    prompt_vi: text,
    audio_text: text.optional(),
    options: z.array(text).min(2).max(4),
    answer_index: z.number().int().min(0),
    explain_vi: text,
  })
  .refine((d) => d.answer_index < d.options.length, { error: "answer_index vượt số lựa chọn" })
  .refine((d) => (d.kind === "listen") === !!d.audio_text, { error: "Bài nghe cần audio_text, bài đọc thì không" });
export type PronDrill = z.infer<typeof PronDrillSchema>;

/** What the catalogue knows about every topic, including those whose lesson is not written yet. */
export const PronTopicSchema = z.strictObject({
  /** Stable forever: saved progress points at it. */
  id: z.string().regex(/^p-[a-z0-9-]+$/),
  slug,
  tier: z.enum(PRON_TIERS),
  level: PronLevelSchema,
  title: text,
  title_vi: text,
  /** What the learner can do afterwards. */
  outcome: text,
  /** The mistake of Vietnamese learners to fix first. */
  priority_error: text,
  /** Set for lessons of a domain pack, e.g. "medical". */
  domain: text.optional(),
});
export type PronTopic = z.infer<typeof PronTopicSchema>;

export const PronLessonSchema = z.strictObject({
  /** Same id as the topic. */
  id: z.string().regex(/^p-[a-z0-9-]+$/),
  intro_vi: text,
  /** Symbols from sounds.ts whose mouth position is shown in this lesson. "all" shows the whole chart. */
  sounds: z.union([z.literal("all"), z.array(text)]),
  rules: z.array(z.strictObject({ title: text, detail_vi: text })).min(2),
  registers: z.strictObject({ clear_vi: text, natural_vi: text }),
  examples: z.array(PronExampleSchema).min(4),
  minimal_pairs: z.array(MinimalPairSchema),
  drills: z.array(PronDrillSchema).min(3),
  /** Ids of examples to shadow. Pauses come from the | signs of their marked spelling. */
  shadowing: z.array(slug).min(2),
  self_check: z.array(text).min(3).max(6),
  sources: z.array(z.strictObject({ title: text, url: z.url() })).min(1),
});
export type PronLesson = z.infer<typeof PronLessonSchema>;

/** A set of lessons for one field of work. Register it in content/pronunciation/index.ts. */
export const PronPackSchema = z.strictObject({ id: slug, label_vi: text, topics: z.array(PronTopicSchema).min(1), lessons: z.array(PronLessonSchema) });
export type PronPack = z.infer<typeof PronPackSchema>;
