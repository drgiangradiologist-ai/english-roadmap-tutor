import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { env } from "../env";

export interface RateLimitResult {
  allowed: boolean;
  retryAfterSeconds?: number;
  reason?: "per_minute" | "per_day";
}

/**
 * Per-user AI rate limit backed by session_logs (works on serverless without Redis).
 * Counts every AI call this user made in the last minute / 24 hours.
 */
export async function checkRateLimit(supabase: SupabaseClient, userId: string): Promise<RateLimitResult> {
  const { RATE_LIMIT_PER_MINUTE, RATE_LIMIT_PER_DAY } = env();
  const now = Date.now();
  const minuteAgo = new Date(now - 60_000).toISOString();
  const dayAgo = new Date(now - 86_400_000).toISOString();

  const [minute, day] = await Promise.all([
    supabase.from("session_logs").select("id", { count: "exact", head: true }).eq("user_id", userId).neq("status", "rate_limited").gte("created_at", minuteAgo),
    supabase.from("session_logs").select("id", { count: "exact", head: true }).eq("user_id", userId).neq("status", "rate_limited").gte("created_at", dayAgo),
  ]);

  if ((minute.count ?? 0) >= RATE_LIMIT_PER_MINUTE) return { allowed: false, retryAfterSeconds: 60, reason: "per_minute" };
  if ((day.count ?? 0) >= RATE_LIMIT_PER_DAY) return { allowed: false, retryAfterSeconds: 3600, reason: "per_day" };
  return { allowed: true };
}
