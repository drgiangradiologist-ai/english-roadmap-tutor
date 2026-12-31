import { RoadmapView } from "@/components/roadmap/RoadmapView";
import { loadCurriculum, loadLearner } from "@/lib/data";

export default async function RoadmapPage() {
  const { supabase, user, profile } = await loadLearner();
  return <RoadmapView profile={profile} {...await loadCurriculum(supabase, user.id)} />;
}
