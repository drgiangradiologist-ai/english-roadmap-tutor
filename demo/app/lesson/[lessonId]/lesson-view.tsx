"use client";
import Link from "next/link";
import { LessonView } from "@/components/lesson/LessonView";
import { EmptyState } from "@/components/ui";
import { lessonStates } from "@/lib/progress/unlock";
import { lessons, units, vocab } from "@demo/lib/store";
import { WithProfile } from "@demo/lib/WithProfile";

export function DemoLesson({ lessonId }: { lessonId: string }) {
  return (
    <WithProfile>
      {(profile, { progress }) => {
        const lesson = lessons.find((l) => l.id === lessonId);
        const unit = units.find((u) => u.id === lesson?.unit_id);
        const state = lessonStates(profile, units, lessons, progress).get(lessonId) ?? "locked";
        if (!lesson || !unit || state === "locked") {
          return <EmptyState icon="🔒" title={lesson ? "Bài này chưa được mở khoá." : "Không tìm thấy bài."}><Link href="/roadmap" className="btn-primary">Về lộ trình</Link></EmptyState>;
        }
        return <LessonView profile={profile} unit={unit} lesson={lesson} lessons={lessons} vocab={vocab} completed={state === "completed"} />;
      }}
    </WithProfile>
  );
}
