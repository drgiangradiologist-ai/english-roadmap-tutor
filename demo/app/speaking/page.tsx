"use client";
import { SpeakingView } from "@/components/practice/SpeakingView";
import { openLessons } from "@/lib/progress/unlock";
import { lessons, units } from "@demo/lib/store";
import { WithProfile } from "@demo/lib/WithProfile";

export default function SpeakingPage() {
  return <WithProfile>{(profile, { progress }) => <SpeakingView profile={profile} units={units} lessons={openLessons(profile, units, lessons, progress)} />}</WithProfile>;
}
