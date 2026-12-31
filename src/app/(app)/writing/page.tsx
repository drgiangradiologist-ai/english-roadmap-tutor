import { WritingView } from "@/components/practice/WritingView";
import { loadCurriculum, loadLearner } from "@/lib/data";
import { openLessons } from "@/lib/progress/unlock";

export default async function WritingPage({ searchParams }: PageProps<"/writing">) {
  const { lesson } = await searchParams;
  const { supabase, user, profile } = await loadLearner();
  const { units, lessons, progress } = await loadCurriculum(supabase, user.id);
  return <WritingView profile={profile} lessons={openLessons(profile, units, lessons, progress)} lessonId={typeof lesson === "string" ? lesson : undefined} />;
}
