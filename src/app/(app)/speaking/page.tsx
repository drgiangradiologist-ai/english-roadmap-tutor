import Link from "next/link";
import { loadCurriculum, loadLearner } from "@/lib/data";
import { buildRoadmap } from "@/lib/progress/unlock";
import { PronunciationDrill } from "@/components/PronunciationDrill";
import { TutorPane } from "@/components/TutorPane";

export default async function SpeakingPage({ searchParams }: PageProps<"/speaking">) {
  const sp = await searchParams;
  const { supabase, user, profile } = await loadLearner();
  const { units, lessons, progress } = await loadCurriculum(supabase, user.id);
  const roadmap = buildRoadmap(profile.stage!, units, lessons, progress, profile.domains);
  const openIds = new Set(roadmap.flatMap((s) => s.units.flatMap((u) => u.lessons)).filter((l) => l.state !== "locked").map((l) => l.id));

  const candidates = lessons.filter((l) => openIds.has(l.id) && (l.content.speaking_prompts?.length || l.content.roleplay || l.content.minimal_pairs?.length));
  const preferred = candidates.find((l) => l.unit_id === profile.current_unit_id);
  const selected = candidates.find((l) => l.id === sp.lesson) ?? preferred ?? candidates[0];
  const unit = selected ? units.find((u) => u.id === selected.unit_id) : undefined;

  const drills = selected
    ? [
        ...(selected.content.speaking_prompts ?? []),
        ...(selected.content.minimal_pairs ?? []).map((p) => `${p.a}, ${p.b}`),
      ]
    : [];

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Speaking & Pronunciation Lab</h1>
        <p className="text-sm text-slate-600">Ghi âm bằng nhận diện giọng nói của trình duyệt — âm thanh không được tải lên hay lưu trữ. Chỉ phần chữ nhận diện được gửi để chấm.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {candidates.map((l) => (
          <Link key={l.id} href={`/speaking?lesson=${l.id}`} className={l.id === selected?.id ? "btn-primary px-3 py-1" : "btn-ghost px-3 py-1"}>{l.title}</Link>
        ))}
      </div>
      {selected && unit ? (
        <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
          <div className="space-y-3">
            <h2 className="font-semibold">Shadowing & phát âm</h2>
            {drills.length ? drills.map((d, i) => <PronunciationDrill key={`${selected.id}-${i}`} target={d} lessonId={selected.id} accent={profile.accent} />) : <p className="text-sm text-slate-500">Bài này chỉ có phần đóng vai.</p>}
          </div>
          <TutorPane lessonId={selected.id} hasRoleplay={!!selected.content.roleplay} roleplayGoal={selected.content.roleplay?.learner_goal ?? null} stage={unit.stage} />
        </div>
      ) : (
        <p className="text-sm text-slate-500">Chưa có bài nói nào được mở khoá.</p>
      )}
    </div>
  );
}
