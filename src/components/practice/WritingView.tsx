"use client";
import Link from "next/link";
import type { LearnerProfileRow, LessonRow } from "@/lib/curriculum/types";
import { EmptyState } from "../ui";
import { WritingCoach } from "../WritingCoach";
import { useLessonPick } from "./LessonPicker";

/** `lessons` are the ones the learner may open. */
export function WritingView({ profile, lessons, lessonId, note }: { profile: LearnerProfileRow; lessons: LessonRow[]; lessonId?: string; note?: string }) {
  const { selected, picker } = useLessonPick(lessons.filter((l) => l.content.writing_task), profile.current_unit_id, lessonId);
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="space-y-2">
        <Link href="/practice" className="text-sm text-slate-600 hover:underline">← Luyện tập</Link>
        <h1 className="text-3xl font-extrabold">✍️ Luyện viết</h1>
        <p className="text-slate-700">Chấm theo tiêu chí của bài, sửa tối đa 3 lỗi trọng tâm, kèm 2 bản viết lại (tự nhiên và trang trọng). Lỗi được lưu vào Sổ lỗi. {note}</p>
      </div>
      {picker}
      {selected?.content.writing_task ? <WritingCoach key={selected.id} lessonId={selected.id} task={selected.content.writing_task} /> : <EmptyState icon="✍️" title="Chưa có bài viết nào được mở khoá."><Link href="/roadmap" className="btn-primary">Về lộ trình</Link></EmptyState>}
    </div>
  );
}
