import Link from "next/link";
import { loadCurriculum, loadLearner } from "@/lib/data";
import { buildRoadmap } from "@/lib/progress/unlock";
import { WritingCoach } from "@/components/WritingCoach";

export default async function WritingPage({ searchParams }: PageProps<"/writing">) {
  const sp = await searchParams;
  const { supabase, user, profile } = await loadLearner();
  const { units, lessons, progress } = await loadCurriculum(supabase, user.id);
  const roadmap = buildRoadmap(profile.stage!, units, lessons, progress, profile.domains);
  const openIds = new Set(roadmap.flatMap((s) => s.units.flatMap((u) => u.lessons)).filter((l) => l.state !== "locked").map((l) => l.id));

  const tasks = lessons.filter((l) => openIds.has(l.id) && l.content.writing_task);
  const selected = tasks.find((l) => l.id === sp.lesson) ?? tasks.find((l) => l.unit_id === profile.current_unit_id) ?? tasks[0];

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Writing Coach</h1>
        <p className="text-sm text-slate-600">Chấm theo tiêu chí của bài, sửa tối đa 3 lỗi trọng tâm, kèm 2 bản viết lại (tự nhiên & trang trọng). Lỗi được lưu vào Sổ lỗi.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {tasks.map((l) => (
          <Link key={l.id} href={`/writing?lesson=${l.id}`} className={l.id === selected?.id ? "btn-primary px-3 py-1" : "btn-ghost px-3 py-1"}>{l.title}</Link>
        ))}
      </div>
      {selected?.content.writing_task ? (
        <WritingCoach key={selected.id} lessonId={selected.id} task={selected.content.writing_task} />
      ) : (
        <p className="text-sm text-slate-500">Chưa có bài viết nào được mở khoá.</p>
      )}
    </div>
  );
}
