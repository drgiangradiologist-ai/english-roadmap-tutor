import "server-only";
import { NextResponse } from "next/server";
import type { z } from "zod";
import { requireUser } from "./supabase/server";

export function jsonError(status: number, error: string, extra: Record<string, unknown> = {}) {
  return NextResponse.json({ error, ...extra }, { status });
}

/** Authenticates the learner and validates the JSON body. Every API route starts here. */
export async function authedJson<T>(req: Request, schema: z.ZodType<T>) {
  const { supabase, user } = await requireUser();
  if (!user) return { response: jsonError(401, "unauthorized") } as const;
  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return { response: jsonError(400, "invalid_json") } as const;
  }
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return { response: jsonError(400, "invalid_body", { issues: parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`) }) } as const;
  }
  return { supabase, user, body: parsed.data } as const;
}
