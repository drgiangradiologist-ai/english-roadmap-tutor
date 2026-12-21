import { lessons } from "@/content/seed-data";
import { LessonView } from "./lesson-view";

export function generateStaticParams() {
  return lessons.map((l) => ({ lessonId: l.id }));
}

export default async function LessonPage({ params }: { params: Promise<{ lessonId: string }> }) {
  const { lessonId } = await params;
  return <LessonView lessonId={lessonId} />;
}
