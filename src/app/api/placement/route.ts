import { NextResponse } from "next/server";
import { z } from "zod";
import { authedJson, jsonError } from "@/lib/api";
import { aiMode, callStructured } from "@/lib/ai/client";
import { PLACEMENT_SYSTEM_PROMPT } from "@/lib/ai/prompts";
import { PlacementGradeSchema } from "@/lib/ai/schemas";
import { env } from "@/lib/env";
import { PLACEMENT_ITEMS, publicPlacementItems, toOriginalIndex, type OpenItem } from "@/lib/placement/questions";
import { scorePlacement, type OpenGrade } from "@/lib/placement/scoring";
import { requireUser } from "@/lib/supabase/server";

export async function GET() {
  const { user } = await requireUser();
  if (!user) return jsonError(401, "unauthorized");
  return NextResponse.json({ items: publicPlacementItems() });
}

const BodySchema = z.object({
  profile: z.object({
    goal: z.enum(["general", "work", "academic", "travel", "exam"]),
    daily_minutes: z.number().int().min(5).max(180),
    accent: z.enum(["BrE", "AmE"]),
    domains: z.array(z.enum(["medical", "work", "academic"])).max(3),
  }),
  choices: z.array(z.object({ item_id: z.string().max(10), choice_index: z.number().int().min(0).max(10).nullable(), time_ms: z.number().int().min(0).max(600000).optional() })).max(50),
  open: z.array(z.object({ item_id: z.string().max(10), text: z.string().max(1000) })).max(10),
  /** Seed the browser used to shuffle answer options. */
  seed: z.string().max(64).optional(),
});

export async function POST(req: Request) {
  const auth = await authedJson(req, BodySchema);
  if ("response" in auth) return auth.response;
  const { supabase, user, body } = auth;

  const openItems = PLACEMENT_ITEMS.filter((i): i is OpenItem => i.section === "translation");
  const answered = openItems.map((item) => ({ item, text: body.open.find((o) => o.item_id === item.id)?.text.trim() ?? "" }));

  // Writing is only scored by the AI grader. Without it the section is reported as "not evaluated".
  let openGrades: OpenGrade[] = [];
  const nonEmpty = answered.filter((a) => a.text.length > 0);
  if (nonEmpty.length > 0 && aiMode() === "anthropic") {
    const userContent = nonEmpty
      .map(({ item, text }) => `ITEM ${item.id} (target ${item.level})\nPROMPT: ${item.prompt}${item.reference ? `\nREFERENCE: ${item.reference}` : ""}\nANSWER: <<<${text}>>>`)
      .join("\n\n");
    const result = await callStructured({
      feature: "placement",
      model: env().AI_MODEL_LIGHT,
      system: PLACEMENT_SYSTEM_PROMPT,
      userContent,
      schema: PlacementGradeSchema,
      effort: "low",
      maxTokens: 1500,
      supabase,
      userId: user.id,
      mock: () => ({ grades: [] }),
      summarize: (r) => `placement graded ${r.grades.length} open items`,
    });
    if (result.ok) {
      const known = new Set(nonEmpty.map((a) => a.item.id));
      openGrades = result.data.grades.filter((g) => known.has(g.item_id));
    }
    // On fallback/rate limit the writing section stays "not evaluated".
  }

  const choices = body.choices.map((c) => ({ ...c, choice_index: toOriginalIndex(c.item_id, c.choice_index, body.seed) }));
  const placement = scorePlacement(choices, openGrades);

  const { data: firstUnit } = await supabase
    .from("units")
    .select("id")
    .eq("stage", placement.stage)
    .is("domain", null)
    .order("order_index")
    .limit(1)
    .maybeSingle();

  const { error } = await supabase.from("learner_profiles").upsert({
    user_id: user.id,
    goal: body.profile.goal,
    daily_minutes: body.profile.daily_minutes,
    accent: body.profile.accent,
    domains: body.profile.domains,
    stage: placement.stage,
    level: placement.level,
    current_unit_id: firstUnit?.id ?? null,
    placement_result: placement,
    placement_completed_at: new Date().toISOString(),
  });
  if (error) return jsonError(500, "profile_save_failed");

  return NextResponse.json({ placement, current_unit_id: firstUnit?.id ?? null });
}
