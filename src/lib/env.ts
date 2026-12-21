import "server-only";
import { z } from "zod";

/**
 * Server-only configuration. Importing this file from a Client Component fails the build,
 * which keeps API keys out of the browser bundle.
 */
const EnvSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1).optional(),

  AI_PROVIDER: z.enum(["anthropic", "mock"]).default("anthropic"),
  ANTHROPIC_API_KEY: z.string().optional(),
  /** Main model: writing coach, B2+ tutor turns. */
  AI_MODEL_MAIN: z.string().default("claude-opus-5-5"),
  /** Light model: classification, basic corrections, placement grading, pronunciation tips, A1–B1 tutor turns. */
  AI_MODEL_LIGHT: z.string().default("claude-haiku-5-5"),
  AI_TIMEOUT_MS: z.coerce.number().int().min(2000).max(120000).default(25000),

  RATE_LIMIT_PER_MINUTE: z.coerce.number().int().min(1).default(10),
  RATE_LIMIT_PER_DAY: z.coerce.number().int().min(1).default(200),

  TTS_PROVIDER: z.enum(["browser", "google"]).default("browser"),
  GOOGLE_TTS_API_KEY: z.string().optional(),
});

export type Env = z.infer<typeof EnvSchema>;

let cached: Env | null = null;
export function env(): Env {
  if (!cached) cached = EnvSchema.parse(process.env);
  return cached;
}
