import { buildRoadmap } from "@/lib/progress/unlock";
import { lessons, units, type DemoState } from "./store";

export function openLessons(state: DemoState) {
  const p = state.profile!;
  const roadmap = buildRoadmap(p.stage!, units, lessons, state.progress, p.domains);
  const ids = new Set(roadmap.flatMap((s) => s.units.flatMap((u) => u.lessons)).filter((l) => l.state !== "locked").map((l) => l.id));
  return lessons.filter((l) => ids.has(l.id));
}
