import { notFound } from "next/navigation";
import { PronLessonView } from "@/components/pronunciation/PronLessonView";
import { getPronLesson, getPronTopicBySlug, pronTopics } from "@/content/pronunciation";

export function generateStaticParams() {
  return pronTopics.filter((t) => getPronLesson(t.id)).map((t) => ({ slug: t.slug }));
}

export default async function PronunciationLessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const topic = getPronTopicBySlug((await params).slug);
  if (!topic || !getPronLesson(topic.id)) notFound();
  return <PronLessonView key={topic.id} lessonId={topic.id} />;
}
