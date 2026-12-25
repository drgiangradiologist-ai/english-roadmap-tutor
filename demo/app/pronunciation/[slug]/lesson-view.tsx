"use client";
import { PronLessonView } from "@/components/pronunciation/PronLessonView";
import { demoPronunciationStore } from "@demo/lib/store";

export function DemoPronLesson({ lessonId }: { lessonId: string }) {
  return <PronLessonView key={lessonId} lessonId={lessonId} store={demoPronunciationStore} />;
}
