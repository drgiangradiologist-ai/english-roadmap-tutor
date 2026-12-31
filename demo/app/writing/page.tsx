"use client";
import { WritingView } from "@/components/practice/WritingView";
import { openLessons } from "@/lib/progress/unlock";
import { lessons, units } from "@demo/lib/store";
import { WithProfile } from "@demo/lib/WithProfile";

export default function WritingPage() {
  return <WithProfile>{(profile, { progress }) => <WritingView profile={profile} lessons={openLessons(profile, units, lessons, progress)} note="Bản demo chấm theo quy tắc nên nhận xét còn đơn giản." />}</WithProfile>;
}
