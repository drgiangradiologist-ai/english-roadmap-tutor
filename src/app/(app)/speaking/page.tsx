import { SpeakingView } from "@/components/practice/SpeakingView";
import { loadCurriculum, loadLearner } from "@/lib/data";
import { openLessons } from "@/lib/progress/unlock";

export default async function SpeakingPage({ searchParams }: PageProps<"/speaking">) {
  const { lesson } = await searchParams;
  const { supabase, user, profile } = await loadLearner();
  const { units, lessons, progress } = await loadCurriculum(supabase, user.id);
  return <SpeakingView profile={profile} units={units} lessons={openLessons(profile, units, lessons, progress)} lessonId={typeof lesson === "string" ? lesson : undefined} />;
}
