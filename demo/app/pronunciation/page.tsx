"use client";
import { PronHub } from "@/components/pronunciation/PronHub";
import { demoPronunciationStore } from "@demo/lib/store";

export default function PronunciationPage() {
  return <PronHub store={demoPronunciationStore} />;
}
