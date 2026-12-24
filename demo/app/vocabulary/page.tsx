"use client";
import { VocabFlashcards } from "@/components/flashcards/VocabFlashcards";
import { demoFlashcardStore } from "@demo/lib/store";

export default function VocabularyPage() {
  return <VocabFlashcards store={demoFlashcardStore} />;
}
