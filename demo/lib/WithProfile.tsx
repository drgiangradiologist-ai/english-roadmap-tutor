"use client";
import Link from "next/link";
import { EmptyState, Skeleton } from "@/components/ui";
import type { LearnerProfileRow } from "@/lib/curriculum/types";
import type { DemoState } from "./store";
import { useDemoState } from "./useDemoState";

/** Pages that need the placement result. Shows what to do when there is none. */
export function WithProfile({ children }: { children: (profile: LearnerProfileRow, state: DemoState) => React.ReactNode }) {
  const [state] = useDemoState();
  if (!state) return <Skeleton cards={4} />;
  if (!state.profile?.stage) {
    return (
      <EmptyState icon="🧭" title="Bạn chưa làm bài xếp lớp.">
        <p className="text-sm text-slate-600">Phần này cần biết trình độ của bạn. Ngữ pháp, Từ vựng, Phát âm và Luyện tập thì dùng được ngay.</p>
        <Link href="/onboarding" className="btn-primary">Làm bài xếp lớp</Link>
      </EmptyState>
    );
  }
  return children(state.profile, state);
}
