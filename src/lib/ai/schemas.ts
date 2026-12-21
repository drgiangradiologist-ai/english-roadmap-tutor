import { z } from "zod";
import { ERROR_TYPES, LEVELS } from "../curriculum/types";

/**
 * Schemas for every AI response that touches the database.
 * The model is constrained to these shapes via structured outputs, and the server
 * validates again with Zod before anything is written. Guardrail limits (max 3
 * corrections, exactly 1 next task) are enforced in code by `enforceTutorLimits`,
 * not only by the prompt.
 */

export const CorrectionSchema = z.object({
  error_type: z.enum(ERROR_TYPES),
  original: z.string().describe("The learner's exact wrong fragment"),
  correction: z.string().describe("The corrected fragment"),
  explanation: z.string().describe("One short sentence, in the language required by the policy"),
  rule: z.string().describe("Short rule name, e.g. 'present simple 3rd person -s'"),
});
export type Correction = z.infer<typeof CorrectionSchema>;

export const NextTaskSchema = z.object({
  type: z.enum(["speak", "write", "listen", "read", "review", "answer"]),
  instruction: z.string().describe("Exactly one concrete task for the learner's next turn"),
});

export const SrsSuggestionSchema = z.object({
  front: z.string(),
  back: z.string(),
});

export const TutorTurnSchema = z.object({
  reply: z.string().describe("Short tutor message, markdown allowed, max ~120 words"),
  corrections: z.array(CorrectionSchema).describe("At most 3 high-impact errors from the learner's last message"),
  next_task: NextTaskSchema,
  learner_attempted: z.boolean().describe("True if the learner actually attempted the current task in their last message"),
  srs_suggestions: z.array(SrsSuggestionSchema).describe("0–3 flashcards worth reviewing later"),
  accent_note: z.string().nullable().describe("Only if a BrE/AmE difference matters for this turn, else null"),
});
export type TutorTurn = z.infer<typeof TutorTurnSchema>;

export const WritingFeedbackSchema = z.object({
  scores: z.object({
    task_achievement: z.number().min(0).max(5),
    coherence: z.number().min(0).max(5),
    vocabulary: z.number().min(0).max(5),
    grammar: z.number().min(0).max(5),
  }),
  summary: z.string().describe("2–3 sentences: one strength, one priority to improve"),
  corrections: z.array(CorrectionSchema).describe("At most 3 focus errors"),
  rewrite_natural: z.string().describe("The learner's text rewritten naturally, same ideas, same approximate length"),
  rewrite_formal: z.string().describe("The learner's text rewritten in a formal register, same ideas"),
  next_task: NextTaskSchema,
});
export type WritingFeedback = z.infer<typeof WritingFeedbackSchema>;

export const PronunciationFeedbackSchema = z.object({
  summary: z.string(),
  issues: z
    .array(
      z.object({
        word: z.string(),
        heard_as: z.string().nullable(),
        tip: z.string().describe("Articulation tip; quote IPA only if it was provided in the input"),
      }),
    )
    .describe("At most 3 focus words"),
  next_task: NextTaskSchema,
});
export type PronunciationFeedback = z.infer<typeof PronunciationFeedbackSchema>;

export const PlacementGradeSchema = z.object({
  grades: z.array(
    z.object({
      item_id: z.string(),
      score: z.number().min(0).max(1),
      estimated_level: z.enum(LEVELS).nullable(),
    }),
  ),
});
export type PlacementGrade = z.infer<typeof PlacementGradeSchema>;

export const MAX_CORRECTIONS = 3;
export const MAX_SRS_SUGGESTIONS = 3;

/** Hard guardrails applied after validation, whatever the model returned. */
export function enforceTutorLimits(turn: TutorTurn): TutorTurn {
  return {
    ...turn,
    corrections: dedupeCorrections(turn.corrections).slice(0, MAX_CORRECTIONS),
    srs_suggestions: turn.srs_suggestions.slice(0, MAX_SRS_SUGGESTIONS),
  };
}

export function enforceWritingLimits(fb: WritingFeedback): WritingFeedback {
  return { ...fb, corrections: dedupeCorrections(fb.corrections).slice(0, MAX_CORRECTIONS) };
}

export function enforcePronunciationLimits(fb: PronunciationFeedback): PronunciationFeedback {
  return { ...fb, issues: fb.issues.slice(0, MAX_CORRECTIONS) };
}

function dedupeCorrections(list: Correction[]): Correction[] {
  const seen = new Set<string>();
  return list.filter((c) => {
    const key = `${c.error_type}|${c.original.trim().toLowerCase()}|${c.correction.trim().toLowerCase()}`;
    if (seen.has(key) || c.original.trim() === "" || c.original.trim().toLowerCase() === c.correction.trim().toLowerCase()) return false;
    seen.add(key);
    return true;
  });
}
