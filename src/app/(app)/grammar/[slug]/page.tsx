import { notFound } from "next/navigation";
import { GrammarLessonView } from "@/components/grammar/GrammarLessonView";
import { getGrammarLessonBySlug, grammarLessons } from "@/content/grammar";

export function generateStaticParams() {
  return grammarLessons.map((l) => ({ slug: l.slug }));
}

export default async function GrammarLessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const lesson = getGrammarLessonBySlug((await params).slug);
  if (!lesson) notFound();
  return <GrammarLessonView key={lesson.id} lessonId={lesson.id} />;
}
