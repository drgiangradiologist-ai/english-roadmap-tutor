import { z } from "zod";

export const STAGES = ["A1_A2", "B1", "B2", "C1_C2"] as const;
export type Stage = (typeof STAGES)[number];

export const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
export type Level = (typeof LEVELS)[number];

export const SKILLS = ["listening", "speaking", "reading", "writing"] as const;
export type Skill = (typeof SKILLS)[number];
export const SKILL_LABEL: Record<Skill, string> = { listening: "Nghe", speaking: "Nói", reading: "Đọc", writing: "Viết" };

export const ERROR_TYPES = ["pronunciation", "grammar", "collocation", "spelling"] as const;
export type ErrorType = (typeof ERROR_TYPES)[number];

export const LESSON_KINDS = ["ipa", "vocab", "grammar", "reading", "listening", "speaking", "writing"] as const;
export type LessonKind = (typeof LESSON_KINDS)[number];

export type Accent = "BrE" | "AmE";

export const SkillWeightsSchema = z
  .object({
    listening: z.number().int().min(0).max(100),
    speaking: z.number().int().min(0).max(100),
    reading: z.number().int().min(0).max(100),
    writing: z.number().int().min(0).max(100),
  })
  .refine((w) => w.listening + w.speaking + w.reading + w.writing === 100, {
    message: "skill weights must sum to 100",
  });
export type SkillWeights = z.infer<typeof SkillWeightsSchema>;

export const IpaSoundSchema = z.object({
  symbol: z.string().min(1),
  group: z.enum(["short_vowel", "long_vowel", "r_vowel", "diphthong", "consonant"]),
  example: z.string().min(1),
  example_ipa: z.string().regex(/^\/[^/]+\/$/),
  tip_vi: z.string(),
  /** Short note on British RP where it differs from the General American default. */
  rp: z.string().optional(),
});
export type IpaSound = z.infer<typeof IpaSoundSchema>;

/** Payload stored in lessons.content (jsonb). Every field is optional so lessons stay small. */
export const LessonContentSchema = z.object({
  input: z
    .object({
      text: z.string().min(1),
      translation_vi: z.string().optional(),
      context: z.string().optional(),
    })
    .optional(),
  grammar_points: z
    .array(
      z.object({
        rule: z.string(),
        explanation_vi: z.string(),
        examples: z.array(z.string()).min(1),
      }),
    )
    .optional(),
  minimal_pairs: z
    .array(
      z.object({
        a: z.string(),
        b: z.string(),
        ipa_a: z.string(),
        ipa_b: z.string(),
        tip_vi: z.string(),
      }),
    )
    .optional(),
  dictation: z.array(z.string().min(1)).optional(),
  /** Sound chart (symbol, example word, tip) for IPA lessons. */
  ipa_chart: z.array(IpaSoundSchema).optional(),
  /** "Listen, then pick the word you heard" (e.g. ship vs sheep). The audio is the TTS of audio_text. */
  listen_choose: z
    .array(
      z.object({
        audio_text: z.string().min(1),
        options: z.array(z.string()).min(2).max(5),
        answer_index: z.number().int().min(0),
        ipa: z.array(z.string()).optional(),
      }),
    )
    .optional(),
  comprehension: z
    .array(
      z.object({
        question: z.string(),
        options: z.array(z.string()).min(2).max(5),
        answer_index: z.number().int().min(0),
      }),
    )
    .optional(),
  speaking_prompts: z.array(z.string()).optional(),
  roleplay: z.object({ scenario: z.string(), tutor_role: z.string(), learner_goal: z.string() }).optional(),
  writing_task: z
    .object({
      prompt: z.string(),
      min_words: z.number().int().min(10),
      criteria: z.array(z.string()).min(1),
    })
    .optional(),
  /** Pronunciation variants worth flagging explicitly to the learner. */
  accent_notes: z.array(z.string()).optional(),
});
export type LessonContent = z.infer<typeof LessonContentSchema>;

export interface UnitRow {
  id: string;
  stage: Stage;
  order_index: number;
  title: string;
  title_vi: string;
  description: string;
  skill_weights: SkillWeights;
  domain: string | null;
}

export interface LessonRow {
  id: string;
  unit_id: string;
  order_index: number;
  kind: LessonKind;
  title: string;
  objective: string;
  primary_skill: Skill;
  content: LessonContent;
  est_minutes: number;
}

export interface VocabRow {
  id: string;
  unit_id: string;
  lesson_id: string | null;
  headword: string;
  pos: string;
  ipa_bre: string | null;
  ipa_ame: string | null;
  meaning_vi: string;
  example_en: string;
  example_vi: string | null;
  cefr: Level;
  domain: string | null;
  /** "oxford" | "oxford-bre" | "unverified" (or a free-text note on older rows). */
  ipa_source: string;
  /** Common collocations, e.g. "chest radiograph; plain radiograph". */
  collocation?: string | null;
}

export interface LearnerProfileRow {
  user_id: string;
  goal: string;
  daily_minutes: number;
  accent: Accent;
  domains: string[];
  stage: Stage | null;
  level: Level | null;
  current_unit_id: string | null;
  placement_result: unknown;
  placement_completed_at: string | null;
  skill_mastery: Record<Skill, number>;
}

export interface ProgressRow {
  user_id: string;
  lesson_id: string;
  status: "available" | "in_progress" | "completed";
  score: number | null;
  skill_scores: Partial<Record<Skill, number>>;
  attempts: number;
  completed_at: string | null;
}
