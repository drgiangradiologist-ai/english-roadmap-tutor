"use client";
import { RoadmapView } from "@/components/roadmap/RoadmapView";
import { lessons, units } from "@demo/lib/store";
import { WithProfile } from "@demo/lib/WithProfile";

export default function RoadmapPage() {
  return <WithProfile>{(profile, { progress }) => <RoadmapView profile={profile} units={units} lessons={lessons} progress={progress} />}</WithProfile>;
}
