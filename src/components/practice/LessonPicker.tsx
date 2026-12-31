"use client";
import { useState } from "react";
import type { LessonRow } from "@/lib/curriculum/types";
import { Chip } from "../Chip";

/** Chooses one of several lessons: the one asked for, else one of the unit being studied, else the first. */
export function useLessonPick(lessons: LessonRow[], currentUnitId: string | null, wanted?: string) {
  const [pick, setPick] = useState(wanted);
  const selected = lessons.find((l) => l.id === pick) ?? lessons.find((l) => l.unit_id === currentUnitId) ?? lessons.at(0);
  const picker = (
    <div role="group" aria-label="Chọn bài" className="flex flex-wrap gap-2">
      {lessons.map((l) => <Chip key={l.id} on={l.id === selected?.id} onClick={() => setPick(l.id)}>{l.title}</Chip>)}
    </div>
  );
  return { selected, picker };
}
